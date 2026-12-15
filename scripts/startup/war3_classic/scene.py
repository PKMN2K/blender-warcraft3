# SPDX-License-Identifier: GPL-3.0-or-later
"""Import and export actual scene geometry. Source metadata preserves non-mesh tracks."""
from collections import defaultdict
import json
from pathlib import Path

import bpy
from mathutils import Matrix, Vector
import numpy as np

from . import codec, materials, motion


def rig_for(obj):
    if not obj:
        return None
    return obj if obj.type == 'ARMATURE' else obj.find_armature()


def _empty(name):
    fields = ('Sequences', 'GlobalSequences', 'Textures', 'Materials', 'Geosets', 'GeosetAnims',
              'Cameras', 'PivotPoints', 'TextureAnims', *motion.NODE_GROUPS)
    return dict(Version=800, Info=dict(Name=name, BlendTime=150), **{key: [] for key in fields})


def _metadata(model, rig):
    metadata = model.copy()
    metadata['Geosets'] = [{k: v for k, v in g.items() if k in
                           ('SelectionGroup', 'Unselectable', 'Anims', 'MinimumExtent',
                            'MaximumExtent', 'BoundsRadius', 'MaterialID')} for g in model['Geosets']]
    text = bpy.data.texts.new(rig.name + ' | Warcraft III.json')
    text.write(json.dumps(metadata, separators=(',', ':'), ensure_ascii=True, allow_nan=False))
    rig['wc3_metadata'] = text


def _read_geoset(index, group, collection, rig, names, mats, scale):
    name = f'{rig.name} | Geoset {index+1:02d}'
    vertices = np.asarray(group['Vertices'], dtype=np.float32).reshape(-1, 3)
    faces = np.asarray(group['Faces'], dtype=np.int32).reshape(-1, 3)
    if not np.isfinite(vertices).all():
        raise ValueError('Geoset has invalid vertex coordinates')
    mesh = bpy.data.meshes.new(name)
    obj = bpy.data.objects.new(name, mesh)
    collection.objects.link(obj)
    mesh.from_pydata((vertices * scale).tolist(), [], faces.tolist())
    mesh.update()
    obj.parent = rig
    obj['wc3_geoset'] = index
    obj['wc3_selection_group'] = int(group.get('SelectionGroup') or 0)
    obj['wc3_unselectable'] = bool(group.get('Unselectable'))
    mid = int(group.get('MaterialID') or 0)
    if 0 <= mid < len(mats):
        mesh.materials.append(mats[mid])
    for i, uv in enumerate(group['TVertices'][:8]):
        if len(uv) != 2*len(vertices):
            continue
        layer = mesh.uv_layers.new(name=f'UV{i}', do_init=False)
        coords = np.asarray(uv, dtype=np.float32).reshape(-1, 2)[faces.ravel()]
        coords[:, 1] = 1. - coords[:, 1]
        layer.data.foreach_set('uv', coords.ravel())
    if mesh.uv_layers:
        mesh.uv_layers.active_index = 0
    mesh.polygons.foreach_set('use_smooth', np.ones(len(faces), dtype=bool))
    if len(group['Normals']) == 3*len(vertices) and len(faces):
        normals = np.asarray(group['Normals'], dtype=np.float32).reshape(-1, 3)
        mesh.normals_split_custom_set_from_vertices(normals.tolist())
    assigned = defaultdict(list)
    for vertex, slot in enumerate(group['VertexGroup']):
        if vertex >= len(vertices) or slot >= len(group['Groups']):
            raise ValueError(f'Invalid matrix group on {name}')
        bones = [i for i in group['Groups'][slot] if i in names]
        for bone in bones:
            assigned[(bone, len(bones))].append(vertex)
    for (key, count), ids in assigned.items():
        vg = obj.vertex_groups.get(names[key]) or obj.vertex_groups.new(name=names[key])
        vg.add(ids, 1./count, 'REPLACE')
    mod = obj.modifiers.new('Warcraft III', 'ARMATURE')
    mod.object = rig
    return obj


def import_model(context, path, scale=.01, root=None, actions=True):
    path = Path(path)
    model = codec.load(path)
    motion.node_map(model)
    name = model['Info'].get('Name') or path.stem
    if context.mode != 'OBJECT':
        raise ValueError('Switch to Object Mode first')
    previous = context.view_layer.objects.active
    old = list(context.selected_objects)
    for o in old:
        o.select_set(False)
    warnings = []
    collection = bpy.data.collections.new(name)
    context.scene.collection.children.link(collection)
    try:
        rig, names = motion.create_rig(context, collection, model, name, scale)
        mats = materials.read_materials(model, rig, path.parent, root, warnings)
        for i, group in enumerate(model['Geosets']):
            _read_geoset(i, group, collection, rig, names, mats, scale)
        _metadata(model, rig)
        if actions:
            motion.read_clips(context.scene, rig, names, model, scale)
        first = next((materials.first_image(m) for m in mats if materials.first_image(m)), None)
        if first:
            context.scene.wc3_image = first
        context.view_layer.update()
        return rig, warnings
    except Exception:
        if context.mode != 'OBJECT':
            bpy.ops.object.mode_set(mode='OBJECT')
        for obj in list(collection.objects):
            bpy.data.objects.remove(obj, do_unlink=True)
        bpy.data.collections.remove(collection)
        for obj in old:
            obj.select_set(True)
        context.view_layer.objects.active = previous
        raise


def _extent(points):
    xyz = np.asarray(points, dtype=np.float64).reshape(-1, 3)
    if not len(xyz):
        return dict(MinimumExtent=[0.]*3, MaximumExtent=[0.]*3, BoundsRadius=0.)
    lo, hi = xyz.min(axis=0), xyz.max(axis=0)
    return dict(MinimumExtent=lo.tolist(), MaximumExtent=hi.tolist(),
                BoundsRadius=float(np.linalg.norm(hi-lo)*.5))


def _union(bounds, extra):
    if not extra or not extra.get('MinimumExtent') or not extra.get('MaximumExtent'):
        return bounds
    value = _extent([bounds['MinimumExtent'], bounds['MaximumExtent'],
                     extra['MinimumExtent'], extra['MaximumExtent']])
    value['BoundsRadius'] = max(value['BoundsRadius'], extra.get('BoundsRadius') or 0)
    return value


def _group_for(obj, vertex, names, root, warnings):
    weights = [(g.weight, names[obj.vertex_groups[g.group].name]) for g in vertex.groups
               if g.weight > 1e-6 and g.group < len(obj.vertex_groups) and obj.vertex_groups[g.group].name in names]
    weights.sort(reverse=True)
    if not weights:
        return (names.get(obj.parent_bone, root) if obj.parent_type == 'BONE' else root,)
    if obj.get('wc3_geoset') is not None and abs(weights[0][0]-weights[-1][0]) < 1.e-5:
        return tuple(sorted(i for _, i in weights))
    if len(weights) > 4 or abs(weights[0][0]-weights[-1][0]) > 1.e-4:
        warnings.add('Classic uses up to four equally weighted bones per vertex for new weights')
    return tuple(sorted(i for _, i in weights[:4]))


def _to_geosets(obj, world_to_local, scale, names, root, writer, warnings):
    mesh = obj.data
    trans = world_to_local @ obj.matrix_world
    normal_matrix = trans.to_3x3().inverted_safe().transposed()
    flipped = trans.to_3x3().determinant() < 0
    mesh.calc_loop_triangles()
    parts = defaultdict(list)
    for tri in mesh.loop_triangles:
        parts[tri.material_index].append(tri)
    uv_maps = list(mesh.uv_layers)[:8]
    groups = {}
    for slot, triangles in sorted(parts.items()):
        material = obj.material_slots[slot].material if slot < len(obj.material_slots) else None
        g = dict(MaterialID=writer.assign(material), Vertices=[], Normals=[], Faces=[],
                 Groups=[], VertexGroup=[], TVertices=[[] for _ in range(max(len(uv_maps), 1))],
                 SelectionGroup=int(obj.get('wc3_selection_group', 0)),
                 Unselectable=bool(obj.get('wc3_unselectable', False)))
        rows, slots = {}, {}
        for tri in triangles:
            corners = list(tri.loops)
            if flipped:
                corners.reverse()
            for loop in corners:
                vi = mesh.loops[loop].vertex_index
                no = (normal_matrix @ mesh.corner_normals[loop].vector).normalized()
                uvs = tuple((float(m.data[loop].uv.x), 1.-m.data[loop].uv.y) for m in uv_maps) or ((0., 0.),)
                key = (vi, tuple(no), uvs)
                if key not in rows:
                    vertex = mesh.vertices[vi]
                    if vi not in groups:
                        groups[vi] = _group_for(obj, vertex, names, root, warnings)
                    bones = groups[vi]
                    if bones not in slots:
                        if len(slots) >= 256:
                            raise ValueError(f'{obj.name} exceeds 256 matrix groups. Split the mesh.')
                        slots[bones] = len(slots)
                        g['Groups'].append(list(bones))
                    rows[key] = len(rows)
                    g['Vertices'].extend((trans @ vertex.co)*scale)
                    g['Normals'].extend(no)
                    g['VertexGroup'].append(slots[bones])
                    for layer, uv in zip(g['TVertices'], uvs):
                        layer.extend(uv)
                g['Faces'].append(rows[key])
        if len(rows) > 65535:
            raise ValueError(f'{obj.name} exceeds 65,535 vertices after UV splits. Split the mesh.')
        g['TotalGroupsCount'] = sum(map(len, g['Groups']))
        g.update(_extent(g['Vertices']))
        yield g


def _selection(context, selected):
    items = list(context.selected_objects if selected else context.visible_objects)
    rigs = {rig_for(obj) for obj in items if obj.type in ('ARMATURE', 'MESH')}
    rigs.discard(None)
    if len(rigs) > 1:
        raise ValueError('Export one armature at a time')
    rig = next(iter(rigs), None)
    meshes = [o for o in items if o.type == 'MESH']
    if rig and rig in items:
        meshes = list(dict.fromkeys(meshes + [o for o in context.scene.objects
                                              if o.type == 'MESH' and rig_for(o) == rig]))
    if not meshes and not (rig and rig.get('wc3_metadata')):
        raise ValueError('Select a mesh or its armature in Object Mode')
    meshes.sort(key=lambda ob: (ob.get('wc3_geoset', 10**8), ob.name))
    return rig, meshes


def _remap(model, indices):
    geoset_anims, changes = [], {}
    for i, anim in enumerate(model['GeosetAnims']):
        key = anim.get('GeosetId')
        for new in indices.get(key, []) if key is not None else [None]:
            changes.setdefault(i, len(geoset_anims))
            geoset_anims.append(dict(anim, GeosetId=new))
    model['GeosetAnims'] = geoset_anims
    for bone in model['Bones']:
        ids = indices.get(bone.get('GeosetId'), [])
        bone['GeosetId'] = ids[0] if len(ids) == 1 else None
        bone['GeosetAnimId'] = changes.get(bone.get('GeosetAnimId'))


def _normalize(model):
    for tex in model['Textures']:
        name = tex.get('Image', '')
        if len(name) >= 260 or max(map(ord, name), default=0) > 255 or any(c in name for c in '"\n\r\x00'):
            raise ValueError('Invalid texture path ' + name[:80])
        tex.setdefault('ReplaceableId', 0)
        tex.setdefault('Flags', 0)
    for mat in model['Materials']:
        for layer in mat['Layers']:
            if layer.get('Alpha') is None:
                layer['Alpha'] = 1.
            layer.setdefault('CoordId', 0)
            layer.setdefault('TVertexAnimId', None)
            layer.setdefault('Shading', 0)
            layer.setdefault('FilterMode', 0)
    records = [model['Info'], *model['Sequences'], *model['Cameras']]
    records.extend(n for group in motion.NODE_GROUPS for n in model[group])
    for item in records:
        n = item['Name']
        if any(ch in n for ch in '"\r\n\x00') or len(n) >= 80 or max(map(ord, n), default=0) > 255:
            raise ValueError(f'Use a Classic name under 80 Latin-1 characters without double quotes | {n[:70]}')


def export_model(context, path, selected=True, scale=100., texture_mode='AUTO', animation='AUTO', fresh=False):
    path = Path(path)
    if path.suffix.lower() not in ('.mdx', '.mdl'):
        raise ValueError('Choose a .mdx or .mdl filename')
    if context.mode != 'OBJECT':
        raise ValueError('Switch to Object Mode first')
    context.view_layer.update()
    rig, objects = _selection(context, selected)
    original = rig.get('wc3_metadata') if rig and not fresh else None
    warnings, hints = [], set()
    if original:
        model = json.loads(original.as_string())
        scale = 1. / rig['wc3_scale']
        model['Info']['Name'] = rig.get('wc3_name', model['Info']['Name'])
        if model['Geosets'] and not objects:
            raise ValueError('The armature has no bound meshes')
    else:
        model = _empty(rig.get('wc3_name', path.stem) if rig else path.stem)
    if texture_mode == 'AUTO':
        texture_mode = 'KEEP' if original else 'BLP'
    if animation == 'AUTO':
        animation = 'KEEP' if original else 'ALL'
    if original and animation == 'KEEP' and model['Sequences']:
        print('Warcraft III | Using original motion tracks. Choose Bake to include edited Actions.')
    if animation == 'KEEP' and not original and rig and rig.animation_data and rig.animation_data.action:
        hints.add('Exported the rest pose without animation')
    names, root = motion.write_rig(model, rig, scale)
    motion.bake(context, rig, model, names, scale, animation)
    geo, indices = model['Geosets'], defaultdict(list)
    model['Geosets'] = []
    writer = materials.Writer(model, rig, path.parent, texture_mode, bool(original), warnings)
    local = rig.matrix_world.inverted_safe() if rig else Matrix.Identity(4)
    for obj in objects:
        index = obj.get('wc3_geoset', -1)
        source = geo[index] if 0 <= index < len(geo) else {}
        for g in _to_geosets(obj, local, scale, names, root, writer, hints):
            bounds = _extent(g['Vertices'])
            anims = source.get('Anims', [])
            g['Anims'] = [_union(bounds, anims[j] if j < len(anims) else None)
                          for j in range(len(model['Sequences']))]
            if index >= 0:
                indices[index].append(len(model['Geosets']))
            model['Geosets'].append(g)
    if not model['Geosets'] and objects:
        raise ValueError('No triangles to export')
    _remap(model, indices)
    bounds = _extent([g[field] for g in model['Geosets'] for field in ('MinimumExtent', 'MaximumExtent')])
    model['Info'].update(_union(bounds, model['Info']))
    for seq in model['Sequences']:
        seq.update(_union(bounds, seq))
    sidecars = writer.sidecars()
    _normalize(model)
    data = codec.encode(model, path.suffix[1:].lower())
    # Encode and validate the entire set before writing anything.
    for target, payload in sidecars.items():
        codec.atomic(target, payload)
    codec.atomic(path, data)
    return model, sidecars, warnings + sorted(hints)
