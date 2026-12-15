# SPDX-License-Identifier: GPL-3.0-or-later
"""Classic BLP1 texture IO. Arrays are top-down, straight-alpha RGBA bytes."""
from pathlib import Path
from struct import pack, unpack_from
import tempfile
import zlib

import numpy as np

from . import codec, native
import os


def decode_blp(data, level=0):
    if len(data) < 156 or data[:4] != b'BLP1':
        raise ValueError('Expected a Warcraft III BLP1 image')
    comp, depth, w, h, kind, mip, off = unpack_from('<7I', data, 4)
    if not 0 <= level < 16:
        raise ValueError('Invalid mip level')
    w, h = max(w >> level, 1) if w else 0, max(h >> level, 1) if h else 0
    off = unpack_from('<I', data, 28+4*level)[0]
    size = unpack_from('<I', data, 92+4*level)[0]
    if not (0 < w <= 4096 and 0 < h <= 4096 and 156 <= off < off+size <= len(data)):
        raise ValueError('Bad BLP dimensions or mip offsets')
    if comp == 0:
        if len(data) < 160 or 160 + unpack_from('<I', data, 156)[0] > off:
            raise ValueError('Bad BLP JPEG header')
        if native.binary_path().is_file():
            shared = unpack_from('<I', data, 156)[0]
            pixels = native.jpeg(data[160:160+shared] + data[off:off+size], w, h)
        elif not level:
            pixels = codec.run('jpeg', data)
        else:
            raise ValueError('Install the native codec to read additional JPEG levels')
        rgba = np.frombuffer(pixels, np.uint8).reshape(h, w, 4).copy()
        if depth == 0:
            rgba[:, :, 3] = 255
        return rgba
    n = w*h
    if comp != 1 or depth not in (0, 1, 4, 8) or off < 1180 or size < n + (n*depth+7)//8:
        raise ValueError('Invalid BLP1 palette or alpha plane')
    palette = np.frombuffer(data, np.uint8, 1024, 156).reshape(256, 4)[:, [2, 1, 0, 3]]
    indices = np.frombuffer(data, np.uint8, n, off)
    rgba = palette[indices]
    if depth == 0:
        rgba[:, 3] = 255
    elif depth == 8:
        rgba[:, 3] = np.frombuffer(data, np.uint8, n, off+n)
    else:
        stream = np.frombuffer(data, np.uint8, (n*depth+7)//8, off+n)
        mask = (1 << depth) - 1
        shifts = np.arange(0, 8, depth, dtype=np.uint8)
        rgba[:, 3] = ((stream[:, None] >> shifts).ravel()[:n] & mask) * (255 // mask)
    return rgba.reshape(h, w, 4)


def _mips(pixels):
    yield pixels
    h, w, _ = pixels.shape
    while h > 1 or w > 1:
        half_h, half_w = max(h//2, 1), max(w//2, 1)
        blocks = pixels.reshape(half_h, h//half_h, half_w, w//half_w, 4).astype(np.float32)
        alpha = blocks[..., 3:]
        weight = alpha.sum(axis=(1, 3))
        rgb = (blocks[..., :3] * alpha).sum(axis=(1, 3)) / np.maximum(weight, 1.)
        # Keep colors under fully transparent pixels for team-color masks.
        rgb = np.where(weight == 0, blocks[..., :3].mean(axis=(1, 3)), rgb)
        pixels = np.concatenate((rgb, alpha.mean(axis=(1, 3))), axis=2).round().astype(np.uint8)
        yield pixels
        h, w = half_h, half_w


def _quantize(rgb, top_size):
    """One shared palette. Use exact colors for small sets and weighted median cut otherwise."""
    flat = rgb.astype(np.uint32)
    code = (flat[:, 0] << 16) | (flat[:, 1] << 8) | flat[:, 2]
    colors, inv = np.unique(code, return_inverse=True)
    if len(colors) <= 256:
        pal = (colors[:, None] >> np.array([16, 8, 0], dtype=np.uint32)).astype(np.uint8)
        return pal, inv.ravel().astype(np.uint8)
    # A stock indexed texture can acquire hundreds of new shades when mipmaps
    # are generated. Protect its original base-level colors before quantizing.
    top, base_ids = np.unique(code[:top_size], return_inverse=True)
    if len(top) <= 256:
        shifts = np.array([16, 8, 0], dtype=np.uint32)
        pal = (top[:, None] >> shifts).astype(np.uint8)
        lower, lower_ids = np.unique(code[top_size:], return_inverse=True)
        lower = (lower[:, None] >> shifts).astype(np.uint8).astype(np.float32)
        nearest = np.zeros(len(lower), dtype=np.uint8)
        for i in range(0, len(lower), 1024):
            delta = lower[i:i+1024, None, :] - pal
            nearest[i:i+1024] = np.einsum('ijk,ijk->ij', delta, delta).argmin(axis=1)
        return pal, np.concatenate((base_ids.ravel().astype(np.uint8), nearest[lower_ids.ravel()]))
    # Bound the size of the working histogram for painted and photographic textures.
    code = ((flat[:, 0] >> 3) << 10) | ((flat[:, 1] >> 3) << 5) | (flat[:, 2] >> 3)
    counts = np.bincount(code, minlength=32768)
    cells = np.flatnonzero(counts)
    sums = np.stack([np.bincount(code, weights=c, minlength=32768) for c in rgb.T], axis=1)
    means = sums / counts.clip(min=1)[:, None]
    boxes = []
    def add(ix):
        extent = np.ptp(means[ix], axis=0) * [0.90, 1., 0.80]
        axis = extent.argmax()
        boxes.append((extent[axis] * np.sqrt(counts[ix].sum()), axis, ix))
    add(cells)
    while len(boxes) < min(len(cells), 256):
        idx = max(range(len(boxes)), key=lambda n: boxes[n][0])
        _, axis, ix = boxes.pop(idx)
        ix = ix[np.argsort(means[ix, axis], kind='stable')]
        cumulative = counts[ix].cumsum()
        split = min(len(ix)-1, np.searchsorted(cumulative, cumulative[-1]*0.5)+1)
        add(ix[:split])
        add(ix[split:])
    table = np.zeros(32768, dtype=np.uint8)
    palette = []
    for i, (_, _, ix) in enumerate(boxes):
        table[ix] = i
        palette.append(sums[ix].sum(axis=0) / counts[ix].sum())
    return np.rint(palette).astype(np.uint8), table[code]


def _jpeg_levels(levels, quality):
    h, w = levels[0].shape[:2]
    chunks = []
    for pixels in levels:
        ph, pw = pixels.shape[:2]
        chunks.append(native.jpeg(pixels[:, :, [2, 1, 0, 3]].tobytes(), pw, ph, quality))
    # The shared prefix must end before the first variable frame dimension.
    shared = min(624, len(os.path.commonprefix(chunks)), len(chunks[0])-2) if len(chunks)>1 else 2
    payload = bytearray(pack('<I', shared) + chunks[0][:shared])
    offsets, sizes = [0]*16, [0]*16
    for i, chunk in enumerate(chunks):
        offsets[i], sizes[i] = 156 + len(payload), len(chunk) - shared
        payload.extend(chunk[shared:])
    alpha = bool(np.any(levels[0][:, :, 3] != 255))
    return pack('<4s38I', b'BLP1', 0, 8 if alpha else 0, w, h, 4 if alpha else 5,
                int(len(chunks)>1), *offsets, *sizes) + payload


def encode_blp(pixels, mipmaps=True, encoding='PALETTE', quality=92):
    h, w = pixels.shape[:2]
    if any(d < 1 or d > 2048 or d & (d-1) for d in (w, h)):
        raise ValueError(f'BLP1 needs power-of-two dimensions up to 2048. Resize {w} x {h} first.')
    levels = list(_mips(pixels)) if mipmaps else [pixels]
    if encoding == 'JPEG':
        if not native.binary_path().is_file():
            raise ValueError('JPEG output requires the native build')
        return _jpeg_levels(levels, quality)
    rgb = np.concatenate([img[:, :, :3].reshape(-1, 3) for img in levels])
    palette, indices = _quantize(rgb, h*w)
    bgra = np.zeros((256, 4), np.uint8)
    bgra[:len(palette), :3] = palette[:, ::-1]
    alpha_bits = 8 if np.any(pixels[:, :, 3] != 255) else 0
    payload, offsets, sizes = bytearray(), [0]*16, [0]*16
    pos = 0
    for i, level in enumerate(levels):
        n = level.shape[0]*level.shape[1]
        offsets[i] = 1180 + len(payload)
        payload.extend(indices[pos:pos+n].tobytes())
        if alpha_bits:
            payload.extend(level[:, :, 3].tobytes())
        pos += n
        sizes[i] = n*(2 if alpha_bits else 1)
    header = pack('<4s38I', b'BLP1', 1, alpha_bits, w, h, 4 if alpha_bits else 5,
                  int(len(levels) > 1), *offsets, *sizes)
    return header + bgra.tobytes() + payload


def encode_tga(pixels):
    h, w = pixels.shape[:2]
    return pack('<BBB9xHHBB', 0, 0, 2, w, h, 32, 0x28) + pixels[:, :, [2, 1, 0, 3]].tobytes()


def _png(pixels):
    def chunk(tag, val):
        return pack('>I', len(val)) + tag + val + pack('>I', zlib.crc32(tag+val))
    h, w = pixels.shape[:2]
    scanlines = b''.join(b'\0'+row.tobytes() for row in pixels)
    return (b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', pack('>2I5B', w, h, 8, 6, 0, 0, 0)) +
            chunk(b'IDAT', zlib.compress(scanlines, 4)) + chunk(b'IEND', b''))


def load_image(path):
    import bpy
    path = Path(path)
    if path.suffix.lower() == '.blp':
        pixels = decode_blp(codec.read_file(path))
        with tempfile.TemporaryDirectory() as folder:
            tmp = Path(folder) / (path.stem+'.png')
            tmp.write_bytes(_png(pixels))
            image = bpy.data.images.load(str(tmp), check_existing=False)
            image.pack()
            image.filepath_raw = '//' + tmp.name
            image.name = path.name
    else:
        image = bpy.data.images.load(str(path), check_existing=False)
        if not image.size[0]:
            bpy.data.images.remove(image)
            raise ValueError(f'Cannot decode {path.name}')
        image.pack()
    image.use_fake_user = True
    image['wc3_path'] = path.name
    return image


def image_pixels(image):
    w, h = image.size
    if not w or not h or max(w, h) > 8192:
        raise ValueError('Select a loaded image up to 8192 pixels per side')
    data = np.empty(w*h*4, np.float32)
    image.pixels.foreach_get(data)
    data = data.reshape(h, w, 4)[::-1].copy()
    rgb, a = data[..., :3], data[..., 3:]
    if image.is_float and image.alpha_mode == 'PREMUL':
        np.divide(rgb, a, out=rgb, where=a > 1e-7)
    # Byte buffers already expose encoded values, while float images store scene-linear RGB.
    if image.is_float and not image.colorspace_settings.is_data:
        rgb[:] = np.where(rgb <= .0031308, rgb*12.92, 1.055*np.maximum(rgb, 0.)**(1/2.4)-.055)
    return (data.clip(0., 1.)*255).round().astype(np.uint8)


def encode(image, kind, mipmaps=True, encoding='PALETTE', quality=92):
    pix = image_pixels(image)
    if kind.lower() == 'blp':
        return encode_blp(pix, mipmaps, encoding, quality)
    if kind.lower() == 'tga':
        return encode_tga(pix)
    raise ValueError('Choose a .blp or .tga filename')
