# SPDX-License-Identifier: GPL-2.0-or-later
"""Call the in-process model and four-channel JPEG codecs."""
import base64
import ctypes as c
import json
from pathlib import Path
import re
import struct
import sys
from functools import lru_cache


class _Output(c.Structure):
    _fields_ = [('data', c.c_void_p), ('size', c.c_size_t), ('error', c.c_char * 512)]


@lru_cache(maxsize=1)
def binary_path():
    suffix = {'win32': 'dll', 'darwin': 'dylib'}.get(sys.platform, 'so')
    return Path(__file__).resolve().with_name('wc3codec.' + suffix)


@lru_cache(maxsize=1)
def library():
    lib = c.CDLL(str(binary_path()))
    ptr = c.POINTER(_Output)
    lib.wc_free.argtypes = [ptr]
    lib.wc_free.restype = None
    lib.wc_convert.argtypes = [c.c_int, c.c_char_p, c.c_size_t, ptr]
    lib.wc_jpeg_read.argtypes = [c.c_char_p, c.c_size_t, c.c_uint, c.c_uint, ptr]
    lib.wc_jpeg_write.argtypes = [c.c_char_p, c.c_size_t, c.c_uint, c.c_uint, c.c_int, ptr]
    return lib


def call(fn, *args):
    result = _Output()
    try:
        if not fn(*args, c.byref(result)):
            raise ValueError(result.error.decode('utf8', errors='replace'))
        return c.string_at(result.data, result.size)
    finally:
        library().wc_free(c.byref(result))


def jpeg(data, w, h, quality=None):
    if quality is None:
        return call(library().wc_jpeg_read, data, len(data), w, h)
    return call(library().wc_jpeg_write, data, len(data), w, h, quality)


def convert(mode, data):
    return call(library().wc_convert, mode, data, len(data))


def dumps(obj):
    return json.dumps(obj, ensure_ascii=False, allow_nan=False, separators=(',', ':'))


KNOWN = set('VERS MODL SEQS GLBS MTLS TEXS TXAN GEOS GEOA BONE LITE HELP ATCH PIVT PREM PRE2 RIBB CAMS EVTS CLID'.split())


def check_mdx(data):
    if data[:4] != b'MDLX':
        raise ValueError('Expected an MDLX file')
    pos, unknown, tags = 4, [], set()
    while pos < len(data):
        if pos + 8 > len(data):
            raise ValueError('Truncated MDX chunk header')
        tag, size = struct.unpack_from('<4sI', data, pos)
        end = pos + 8 + size
        if end > len(data):
            raise ValueError('Truncated MDX chunk ' + repr(tag))
        if tag == b'VERS' and (size != 4 or struct.unpack_from('<I', data, pos+8)[0] != 800):
            raise ValueError('Only Warcraft III Classic version 800 is supported')
        if tag.decode('latin1') not in KNOWN:
            unknown.append(base64.b64encode(data[pos:end]).decode('ascii'))
        tags.add(tag)
        pos = end
    if not {b'VERS', b'MODL'} <= tags:
        raise ValueError('Missing MDX version or model information')
    return unknown


def parse(data, binary):
    if binary:
        extra = check_mdx(data)
        model = json.loads(convert(0, data))
        if extra:
            model['_unknown_mdx'] = extra
    else:
        try:
            text = data.decode('utf-8-sig')
        except UnicodeDecodeError:
            text = data.decode('latin1')
        # Strip line comments only outside quoted names and texture paths.
        text = re.sub(r'"[^"\r\n]*"|//[^\r\n]*', lambda m: m[0] if m[0][0] == '"' else '', text)
        if not re.search(r'\bFormatVersion\s+800\b', text) or not re.search(r'\bModel\s+"', text):
            raise ValueError('Expected a version 800 Warcraft III Classic MDL')
        model = json.loads(convert(1, (text.strip() + '\n').encode('utf8')))
    model['Info']['Name'] = model['Info']['Name'].partition('\0')[0]
    model['Info'].setdefault('BlendTime', 150)
    for group in model['Geosets']:
        n = len(group['Vertices']) // 3
        if (len(group['Vertices']) != n * 3 or n > 65535 or len(group['Faces']) % 3 or
                any(i < 0 or i >= n for i in group['Faces'])):
            raise ValueError('Invalid Classic geoset size or triangle index')
    for mat in model['Materials']:
        for layer in mat['Layers']:
            for key, default in dict(TVertexAnimId=None, CoordId=0, Shading=0, FilterMode=0, Alpha=1).items():
                layer.setdefault(key, default)
    return model


def serialize(model, binary):
    if model.get('Version') != 800:
        raise ValueError('Classic output requires version 800')
    data = convert(2 if binary else 3, dumps(model).encode('utf8'))
    if binary:
        data += b''.join(base64.b64decode(x, validate=True) for x in model.get('_unknown_mdx', []))
        check_mdx(data)
    return data
