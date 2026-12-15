# SPDX-License-Identifier: GPL-3.0-or-later
"""Classic materials, local texture lookup and export sidecars."""
from pathlib import Path, PureWindowsPath
import re
import bpy
import numpy as np
from . import textures

FILTERS = ('None', 'Transparent', 'Blend', 'Additive', 'Add Alpha', 'Modulate', 'Modulate 2x')
EXTENSIONS = ('.blp', '.tga', '.png', '.dds', '.jpg', '.jpeg', '.bmp')


def scalar(value, default=0):
    if isinstance(value, dict):
        keys = value.get('Keys', [])
        return keys[0]['Vector'][0] if keys else default
    return value if value is not None else default


def resolve(root, model_dir, reference):
    # Never follow an embedded absolute path, drive letter or traversal segment.
    rel = PureWindowsPath(reference)
    if not rel.name or rel.anchor or '..' in rel.parts or ':' in reference:
        return None
    for base in dict.fromkeys([root, model_dir, model_dir/'Textures']):
        if not base:
            continue
        base = base.resolve()
        for parts in (rel.parts, (rel.name,)):
            cur = base
            try:
                for part in parts[:-1]:
                    if not cur.is_dir():
                        break
                    cur = next((f for f in cur.iterdir() if f.name.casefold() == part.casefold()), cur/part)
                    if not cur.resolve().is_relative_to(base):
                        break
                if not cur.is_dir() or not cur.resolve().is_relative_to(base):
                    continue
                files = {f.name.casefold(): f for f in cur.iterdir()}
                for suffix in dict.fromkeys([rel.suffix.lower(), *EXTENSIONS]):
                    if suffix not in EXTENSIONS:
                        continue
                    path = files.get((rel.stem + suffix).casefold())
                    if path and path.is_file() and path.resolve().is_relative_to(base):
                        return path
            except OSError:
                continue
    return None


def active_image_node(mat):
    if mat and mat.use_nodes:
        nodes = mat.node_tree.nodes
        target = next((n for n in nodes if n.type == 'TEX_IMAGE' and n.get('wc3_main')), None)
        if target:
            return target
        for n in nodes:
            if n.type == 'BSDF_PRINCIPLED':
                links = n.inputs['Base Color'].links
                if links and links[0].from_node.type == 'TEX_IMAGE':
                    return links[0].from_node
        if nodes.active and nodes.active.type == 'TEX_IMAGE':
            return nodes.active
        return next((n for n in nodes if n.type == 'TEX_IMAGE' and n.image), None)


def first_image(mat):
    n = active_image_node(mat)
    return n.image if n else None


def read_materials(model, rig, folder, root, warnings):
    cache, assets, result = {}, {}, []
    for i, tex in enumerate(model['Textures']):
        ref = tex.get('Image', '')
        if tex.get('ReplaceableId') or not ref:
            continue
        path = resolve(root, folder, ref)
        if not path:
            warnings.append('Missing texture ' + ref)
            continue
        if path not in cache:
            try:
                cache[path] = textures.load_image(path)
                cache[path]['wc3_path'] = ref
            except (OSError, ValueError, RuntimeError) as ex:
                warnings.append(f'{path.name} | {ex}')
                continue
        assets[i] = cache[path]
        rig[f'wc3_tex_{i}'] = assets[i]

    for index, spec in enumerate(model['Materials']):
        layers = spec['Layers']
        mat = bpy.data.materials.new(f'{rig.name} | {index+1:02d}')
        mat['wc3_id'] = rig['wc3_id']
        mat['wc3_index'] = index
        mat.use_nodes = True
        result.append(mat)
        nodes, links = mat.node_tree.nodes, mat.node_tree.links
        bsdf = next(n for n in nodes if n.type == 'BSDF_PRINCIPLED')
        bsdf.inputs['Roughness'].default_value = .78
        bsdf.inputs['Specular IOR Level'].default_value = .15
        color, alpha, primary = None, None, None
        for layer_index, layer in enumerate(layers):
            tid = int(scalar(layer.get('TextureID'), -1))
            if not 0 <= tid < len(model['Textures']):
                continue
            tex = model['Textures'][tid]
            replaceable = int(tex.get('ReplaceableId') or 0)
            y = 320 - 400*layer_index
            if replaceable:
                node = nodes.new('ShaderNodeRGB')
                node.label = {1: 'Team color', 2: 'Team glow'}.get(replaceable, f'Replaceable {replaceable}')
                node.outputs[0].default_value = (.77, .02, .035, 1.) if replaceable in (1, 2) else (.3, .55, .2, 1.)
                src, opacity = node.outputs[0], None
            else:
                node = nodes.new('ShaderNodeTexImage')
                node.label = tex.get('Image', '') or f'Bitmap {tid}'
                node.image = assets.get(tid)
                node.extension = 'REPEAT' if tex.get('Flags', 0) & 3 else 'EXTEND'
                node['wc3_layer'] = layer_index
                node['wc3_tid'] = tid
                uv = nodes.new('ShaderNodeUVMap')
                uv.uv_map = f"UV{int(layer.get('CoordId') or 0)}"
                uv.location = (-1180, y)
                links.new(uv.outputs[0], node.inputs['Vector'])
                src, opacity = node.outputs['Color'], node.outputs['Alpha']
                primary = (node, layer, tex)
            node.location = (-920, y)
            mode = int(layer.get('FilterMode') or 0)
            if color is None or mode == 0:
                color = src
                alpha = opacity if mode in (1, 2, 3, 4) else None
            else:
                mix = nodes.new('ShaderNodeMixRGB')
                mix.location = (-600 + 175*(layer_index-1), y+250)
                mix.blend_type = {3: 'ADD', 4: 'ADD', 5: 'MULTIPLY', 6: 'MULTIPLY'}.get(mode, 'MIX')
                links.new(color, mix.inputs[1])
                links.new(src, mix.inputs[2])
                if opacity is not None and mode in (1, 2, 4):
                    links.new(opacity, mix.inputs[0])
                else:
                    mix.inputs[0].default_value = float(scalar(layer.get('Alpha'), 1.))
                color = mix.outputs[0]
        if color is not None:
            links.new(color, bsdf.inputs['Base Color'])
        if alpha is not None:
            links.new(alpha, bsdf.inputs['Alpha'])
            mat.surface_render_method = 'DITHERED'
        if primary:
            node, layer, tex = primary
            node['wc3_main'] = True
            nodes.active = node
            mat.wc3_path = tex.get('Image', '')
            mat.wc3_filter = str(int(layer.get('FilterMode') or 0))
            mat.wc3_two_sided = bool(layer.get('Shading', 0) & 16)
            mat.wc3_unshaded = bool(layer.get('Shading', 0) & 1)
            mat.use_backface_culling = not mat.wc3_two_sided
            mat.name = f'{index+1:02d} | {PureWindowsPath(mat.wc3_path).stem or mat.name}'
        elif layers:
            tid = int(scalar(layers[0].get('TextureID'), -1))
            if 0 <= tid < len(model['Textures']):
                mat.wc3_replaceable = model['Textures'][tid].get('ReplaceableId', 0)
    return result


def clean_filename(name):
    s = re.sub(r'[^0-9A-Za-z_-]+', '_', name).strip('_')[:63] or 'Texture'
    if re.fullmatch(r'(?i:con|prn|aux|nul|com[1-9]|lpt[1-9])', s):
        s = '_' + s
    return s


def solid(mat):
    color = list(mat.diffuse_color) if mat else [.8, .8, .8, 1.]
    if mat and mat.use_nodes:
        shader = next((n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        if shader:
            color = [*shader.inputs['Base Color'].default_value[:3], shader.inputs['Alpha'].default_value]
    rgba = np.clip(np.asarray(color), 0, 1)
    rgba[:3] = np.where(rgba[:3] <= .0031308, 12.92*rgba[:3], 1.055*rgba[:3]**(1/2.4)-.055)
    return np.tile(np.rint(255*rgba).astype(np.uint8), (4, 4, 1))


class Writer:
    def __init__(self, model, rig, folder, kind, imported, warnings):
        self.m = model
        self.kind = kind
        self.folder = folder
        self.warnings = warnings
        self.lookup = {}
        self.owner = rig.get('wc3_id') if rig and imported else None
        self.images = {}
        self.swatches = {}
        self.used = set()
        self.claimed = set()
        if self.owner:
            for i in range(len(model['Textures'])):
                img = rig.get(f'wc3_tex_{i}')
                if isinstance(img, bpy.types.Image):
                    self.images[i] = img

    def assign(self, mat):
        if mat in self.lookup:
            return self.lookup[mat]
        old = mat.get('wc3_index', -1) if mat and self.owner and mat.get('wc3_id') == self.owner else -1
        if 0 <= old < len(self.m['Materials']) and old not in self.claimed:
            idx = old
            self.claimed.add(old)
            spec = self.m['Materials'][old]
            for n in mat.node_tree.nodes if mat.use_nodes else []:
                if n.type != 'TEX_IMAGE' or 'wc3_layer' not in n:
                    continue
                layer = spec['Layers'][n['wc3_layer']]
                tid = n['wc3_tid']
                ref = self.m['Textures'][tid]['Image']
                primary = n.get('wc3_main')
                if primary:
                    layer['FilterMode'] = int(mat.wc3_filter)
                    layer['Shading'] = (layer.get('Shading', 0) & ~17) | (16*mat.wc3_two_sided) | int(mat.wc3_unshaded)
                # Create a distinct texture entry for a changed material sharing an old slot.
                if isinstance(layer.get('TextureID'), int) and (
                        (n.image and self.images.get(tid) != n.image) or
                        (primary and mat.wc3_path and mat.wc3_path != ref)):
                    self.m['Textures'].append(dict(self.m['Textures'][tid]))
                    tid = len(self.m['Textures'])-1
                    layer['TextureID'] = tid
                    if primary and mat.wc3_path:
                        self.m['Textures'][tid]['Image'] = mat.wc3_path.replace('/', '\\')
                if n.image:
                    self.images[tid] = n.image
        else:
            img = first_image(mat)
            repl = int(mat.wc3_replaceable) if mat else 0
            source = (mat.wc3_path if mat else '') or (img.get('wc3_path') if img else '')
            stem = PureWindowsPath(img.name).stem if img else (mat.name if mat else 'Default')
            if not source:
                source = clean_filename(stem) + ('.tga' if self.kind == 'TGA' else '.blp')
            tex = dict(Image='' if repl else source.replace('/', '\\'), ReplaceableId=repl, Flags=3)
            tid = len(self.m['Textures'])
            self.m['Textures'].append(tex)
            if not repl:
                if img:
                    self.images[tid] = img
                elif not mat or not mat.wc3_path:
                    self.swatches[tid] = solid(mat)
            layer = dict(Alpha=1., TextureID=tid, FilterMode=int(mat.wc3_filter) if mat else 0,
                         Shading=(16*mat.wc3_two_sided + int(mat.wc3_unshaded)) if mat else 16,
                         TVertexAnimId=None, CoordId=0)
            idx = len(self.m['Materials'])
            self.m['Materials'].append(dict(Layers=[layer], PriorityPlane=0, RenderMode=0))
        self.lookup[mat] = idx
        return idx

    def sidecars(self):
        if self.kind == 'KEEP':
            return {}
        pending = {}
        existing = {f.name.casefold() for f in self.folder.iterdir()} if self.folder.is_dir() else set()
        written = {}
        for i, tex in enumerate(self.m['Textures']):
            if tex.get('ReplaceableId'):
                continue
            image = self.images.get(i)
            if image is not None and image in written:
                tex['Image'] = written[image]
                continue
            if image is None and i not in self.swatches:
                self.warnings.append('Kept external reference ' + tex.get('Image', ''))
                continue
            name = clean_filename(PureWindowsPath(tex.get('Image', '')).stem)
            suffix = '.' + self.kind.lower()
            filename = name+suffix
            count = 1
            while filename.casefold() in existing:
                count += 1
                filename = f'{name}_{count}{suffix}'
            existing.add(filename.casefold())
            if image is not None:
                payload = textures.encode(image, self.kind)
                written[image] = filename
            else:
                payload = (textures.encode_blp if self.kind == 'BLP' else textures.encode_tga)(self.swatches[i])
            pending[self.folder / filename] = payload
            tex['Image'] = filename
        return pending
