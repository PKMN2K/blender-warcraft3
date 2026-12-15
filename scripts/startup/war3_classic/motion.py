# SPDX-License-Identifier: GPL-3.0-or-later
"""Convert Classic pivot-relative key tracks to Blender Actions and back."""
import math
import uuid
from bisect import bisect_right

import bpy
from mathutils import Matrix, Quaternion, Vector

NODE_GROUPS = ('Bones', 'Helpers', 'Attachments', 'EventObjects', 'Lights', 'ParticleEmitters',
               'ParticleEmitters2', 'RibbonEmitters', 'CollisionShapes')
TRACKS = {'Translation': 'location', 'Rotation': 'rotation_quaternion', 'Scaling': 'scale'}


def fps(scene):
    return scene.render.fps / scene.render.fps_base


def node_map(model):
    table = {}
    for group in NODE_GROUPS:
        for node in model.get(group, []):
            key = node.get('ObjectId')
            if key is None or not 0 <= key < 65536 or key in table:
                raise ValueError('Missing, duplicate or invalid node ID')
            table[key] = (group, node)
    for key, (_, node) in table.items():
        seen = {key}
        p = node.get('Parent')
        while p is not None and p in table:
            if p in seen:
                raise ValueError('Cycle in the Warcraft node hierarchy')
            seen.add(p)
            p = table[p][1].get('Parent')
    return table


def create_rig(context, collection, model, name, scale):
    table = node_map(model)
    data = bpy.data.armatures.new(name)
    rig = bpy.data.objects.new(name, data)
    collection.objects.link(rig)
    rig['wc3_id'] = uuid.uuid4().hex
    rig['wc3_scale'] = scale
    rig['wc3_name'] = name
    data.display_type = 'OCTAHEDRAL'
    rig.show_in_front = False
    context.view_layer.objects.active = rig
    rig.select_set(True)
    names = {}
    bpy.ops.object.mode_set(mode='EDIT')
    try:
        for key, (group, node) in sorted(table.items()):
            p = model['PivotPoints'][key] if key < len(model['PivotPoints']) else None
            p = Vector(p or node.get('PivotPoint') or (0, 0, 0))*scale
            eb = data.edit_bones.new(node['Name'] or f'Node {key}')
            eb.head, eb.tail = p, p + Vector((0, max(4.*scale, .001), 0))
            eb.roll = 0.
            eb.use_deform = group in ('Bones', 'Helpers')
            eb.use_inherit_rotation = not bool(node.get('Flags', 0) & 2)
            if node.get('Flags', 0) & 4:
                eb.inherit_scale = 'NONE'
            names[key] = eb.name
        for key, (_, node) in table.items():
            if node.get('Parent') in names:
                data.edit_bones[names[key]].parent = data.edit_bones[names[node['Parent']]]
    finally:
        bpy.ops.object.mode_set(mode='OBJECT')
    for key, (kind, node) in table.items():
        bone = data.bones[names[key]]
        bone['wc3_index'] = key
        bone['wc3_kind'] = kind
        bone['wc3_initial'] = bone.name
        bone['wc3_flags'] = node.get('Flags', 0)
        rig.pose.bones[bone.name].rotation_mode = 'QUATERNION'
    return rig, names


def _quat(v):
    q = Quaternion((v[3], *v[:3]))
    if q.magnitude < 1.e-8:
        return Quaternion()
    return q.normalized()


def _samples(track, field, start, end, rate, durations):
    # Isolate keys in each interval so adjacent sequences do not bleed into each other.
    gs = track.get('GlobalSeqId')
    duration = durations[gs] if gs is not None and 0 <= gs < len(durations) else 0
    lo, hi = (0, duration) if duration else (start, end)
    by_time = {k['Frame']: k for k in track.get('Keys', []) if lo <= k['Frame'] <= hi}
    if not by_time:
        return []
    times = sorted(by_time)
    mode = track.get('LineType', 1)
    def value(t):
        j = bisect_right(times, t)
        if j in (0, len(times)) or mode == 0:
            return by_time[times[max(j-1, 0)]]['Vector']
        a, b = by_time[times[j-1]], by_time[times[j]]
        u = (t-times[j-1])/(times[j]-times[j-1])
        v, w = a['Vector'], b['Vector']
        if field == 'Rotation':
            q = _quat(v).slerp(_quat(w), u)
            if mode >= 2 and 'OutTan' in a and 'InTan' in b:
                r = _quat(a['OutTan']).slerp(_quat(b['InTan']), u)
                q = q.slerp(r, 2*u*(1-u))
            return [q.x, q.y, q.z, q.w]
        if mode == 2:
            f = (2*u**3-3*u*u+1, u**3-2*u*u+u, u**3-u*u, 3*u*u-2*u**3)
        elif mode == 3:
            f = ((1-u)**3, 3*u*(1-u)**2, 3*(1-u)*u*u, u**3)
        else:
            return [(1-u)*x + u*y for x, y in zip(v, w)]
        return [sum(x*y for x, y in zip(f, z)) for z in zip(v, a['OutTan'], b['InTan'], w)]
    if duration or mode >= 2:
        length = end-start
        frames = math.ceil(length*rate/1000.)
        if frames > 120000:
            raise ValueError('Sequence too long to sample. Disable Import Actions.')
        stamps = {min(i*1000./rate, length) for i in range(frames+1)}
        if not duration:
            stamps.update(t-start for t in times)
        return [(1.+t*rate/1000., value(t % duration if duration else t+start)) for t in sorted(stamps)]
    return [(1.+(t-start)*rate/1000., by_time[t]['Vector']) for t in times]


def _add_curves(action, pb, field, samples, unit, step):
    path = pb.path_from_id(TRACKS[field])
    values = []
    prev = None
    for frame, data in samples:
        if field == 'Rotation':
            q = _quat(data)
            if prev is not None and prev.dot(q) < 0:
                q.negate()
            prev = q
            data = tuple(q)
        elif field == 'Translation':
            data = tuple(x*unit for x in data)
        values.append((frame, data))
    if not values:
        return
    for component in range(len(values[0][1])):
        curve = action.fcurves.new(path, index=component, action_group=pb.name)
        points = curve.keyframe_points
        points.add(len(values))
        points.foreach_set('co', [x for t, v in values for x in (t, v[component])])
        for point in points:
            point.interpolation = 'CONSTANT' if step else 'LINEAR'
        curve.update()


def set_clip(scene, rig, action):
    rig.animation_data_create().action = None
    for pb in rig.pose.bones:
        pb.matrix_basis = Matrix.Identity(4)
    rig.animation_data.action = action
    first, last = action.frame_range
    scene.frame_start = max(0, int(first))
    scene.frame_end = max(scene.frame_start+1, math.ceil(last-1.e-4))
    scene.frame_set(scene.frame_start)


def read_clips(scene, rig, names, model, scale):
    table = node_map(model)
    actions = []
    rate = fps(scene)
    for i, sequence in enumerate(model['Sequences']):
        lo, hi = sequence['Interval']
        if lo > hi:
            raise ValueError('Invalid animation interval')
        label = sequence['Name'] or f'Animation {i+1}'
        action = bpy.data.actions.new(rig.name + ' | ' + label)
        action.use_fake_user = True
        action['wc3_owner'] = rig['wc3_id']
        action['wc3_sequence'] = i
        action['wc3_label'] = label
        action['wc3_loop'] = not bool(sequence.get('NonLooping'))
        action.use_frame_range = True
        action.frame_start, action.frame_end = 1., max(1., 1.+(hi-lo)*rate/1000.)
        for key, (_, node) in table.items():
            for field in TRACKS:
                track = node.get(field)
                if not track:
                    continue
                samples = _samples(track, field, lo, hi, rate, model['GlobalSequences'])
                _add_curves(action, rig.pose.bones[names[key]], field, samples, scale, track.get('LineType') == 0)
        actions.append(action)
    if actions:
        stand = next((a for a in actions if a['wc3_label'].casefold() == 'stand'), actions[0])
        set_clip(scene, rig, stand)
    return actions


def clips(rig):
    if not rig or not rig.get('wc3_id'):
        return []
    return sorted((a for a in bpy.data.actions if a.get('wc3_owner') == rig['wc3_id']),
                  key=lambda a: (a.get('wc3_sequence', 0), a.name))


def _bone(name, index):
    return dict(Name=name, ObjectId=index, Flags=256, Parent=None, GeosetId=None, GeosetAnimId=None)


def write_rig(model, rig, factor):
    table = node_map(model)
    names = {}
    pivots = model['PivotPoints']
    next_id = max(table.keys(), default=-1)+1
    if rig:
        for bone in rig.data.bones:
            key = bone.get('wc3_index')
            if key not in table or key in names.values():
                key = next_id
                next_id += 1
                node = _bone(bone.name, key)
                model['Bones'].append(node)
                table[key] = ('Bones', node)
            else:
                node = table[key][1]
                if bone.name != bone.get('wc3_initial'):
                    node['Name'] = bone.name
                node['Flags'] = bone.get('wc3_flags', node['Flags'])
            while len(pivots) <= key:
                pivots.append([0., 0., 0.])
            pivots[key] = list(bone.head_local * factor)
            names[bone.name] = key
        for bone in rig.data.bones:
            table[names[bone.name]][1]['Parent'] = names[bone.parent.name] if bone.parent else None
        missing = set(table).difference(names.values())
        if missing:
            raise ValueError('An imported node was deleted. Restore it or export with Fresh Model enabled.')
    if not model['Bones']:
        model['Bones'].append(_bone('Bone_Root', next_id))
        while len(pivots) <= next_id:
            pivots.append([0., 0., 0.])
    return names, model['Bones'][0]['ObjectId']


def _frames(action, scene):
    if action:
        lo, hi = action.frame_range
    else:
        lo, hi = scene.frame_start, scene.frame_end
    if hi - lo > 30000:
        raise ValueError('Choose a shorter Action (at most 30,000 frames)')
    return [lo+i for i in range(math.ceil(hi-lo))] + [hi]


def _compress(samples, identity):
    def close(x, y):
        return max(abs(a-b) for a, b in zip(x, y)) < .000001
    if not samples or all(close(s['Vector'], identity) for s in samples):
        return []
    if len(samples) < 3:
        return samples
    return [samples[0]] + [p for i, p in enumerate(samples[1:-1], 1)
                            if not (close(samples[i-1]['Vector'], p['Vector']) and
                                    close(samples[i+1]['Vector'], p['Vector']))] + [samples[-1]]


def bake(context, rig, model, names, factor, mode):
    """Sample evaluated deformation in rest space, including constraints and non-zero bone rolls."""
    scene = context.scene
    table = node_map(model)
    if not rig or mode == 'KEEP':
        return
    ad = rig.animation_data
    active = ad.action if ad else None
    batch = clips(rig) if mode == 'ALL' else []
    if not batch and active:
        batch = [active]
    if not batch:
        if mode == 'ACTIVE':
            raise ValueError('Choose an Action on the armature first')
        return
    previous = (scene.frame_current, scene.frame_subframe)
    basis = {b.name: b.matrix_basis.copy() for b in rig.pose.bones}
    rest_inv = {b.name: b.matrix_local.inverted_safe() for b in rig.data.bones}
    old_seqs = model['Sequences']
    sequences = []
    curves = {name: {k: [] for k in TRACKS} for name in names}
    ad = rig.animation_data_create()
    try:
        start = 0
        for act in batch:
            ad.action = None
            for pb in rig.pose.bones:
                pb.matrix_basis = Matrix.Identity(4)
            ad.action = act
            frames = _frames(act, scene)
            idx = act.get('wc3_sequence', -1)
            old = old_seqs[idx] if 0 <= idx < len(old_seqs) else {}
            if old and old['Interval'][0] >= start:
                start = old['Interval'][0]
            prev = {}
            temp = {name: {k: [] for k in TRACKS} for name in names}
            for frame in frames:
                integer = math.floor(frame)
                scene.frame_set(integer, subframe=frame-integer)
                time = start + round((frame-frames[0])*1000/fps(scene))
                pose = {p.name: p.matrix @ rest_inv[p.name] for p in rig.pose.bones}
                for bone in rig.data.bones:
                    name = bone.name
                    mat = pose[name]
                    if bone.parent:
                        mat = pose[bone.parent.name].inverted_safe() @ mat
                    pivot = bone.head_local
                    relative = Matrix.Translation(-pivot) @ mat @ Matrix.Translation(pivot)
                    t, q, s = relative.decompose()
                    if name in prev and prev[name].dot(q) < 0:
                        q.negate()
                    prev[name] = q
                    for key, vec in zip(TRACKS, (list(t*factor), [q.x, q.y, q.z, q.w], list(s))):
                        temp[name][key].append(dict(Frame=time, Vector=vec))
            for name, tracks in temp.items():
                for key, identity in zip(TRACKS, ([0]*3, [0, 0, 0, 1], [1]*3)):
                    curves[name][key].extend(_compress(tracks[key], identity))
            sequences.append(dict(old, Name=act.get('wc3_label', act.name),
                                  Interval=[start, max(start+1, time)],
                                  NonLooping=not act.get('wc3_loop', True),
                                  MoveSpeed=old.get('MoveSpeed', 0), Rarity=old.get('Rarity', 0)))
            start = sequences[-1]['Interval'][1]+100
        model['Sequences'] = sequences
        for name, tracks in curves.items():
            node = table[names[name]][1]
            for key, keys in tracks.items():
                node.pop(key, None)
                if keys:
                    node[key] = dict(Keys=keys, LineType=1, GlobalSeqId=None)
    finally:
        ad.action = None
        for pb in rig.pose.bones:
            pb.matrix_basis = basis[pb.name]
        ad.action = active
        scene.frame_set(previous[0], subframe=previous[1])
