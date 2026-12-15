# SPDX-License-Identifier: GPL-3.0-or-later
"""Run in a factory-startup Blender with the fork installed. Never opens user files."""
import base64
import math
from pathlib import Path
import struct
import sys
import tempfile

import bpy
import numpy as np
from mathutils import Quaternion, Vector

from war3_classic import codec, materials, motion, textures, native

HERE = Path(__file__).resolve().parent
OP = bpy.ops
ctx = bpy.context
assert bpy.app.background, 'Use a disposable background Blender process'


def done(result):
    assert result == {'FINISHED'}, result


def check_image(path, reference):
    image = textures.load_image(path)
    assert image.packed_file
    rgba = textures.image_pixels(image)
    dif = np.abs(rgba.astype(int)-reference)
    assert dif.max() <= 1, (path.name, dif.max(), rgba[0].tolist())


def image_tests(out):
    # A small four-channel JPEG generated from a constant BGRA swatch.
    jpg = base64.b64decode('/9j/7gAOQWRvYmUAZAAAAAAA/9sAQwABAQEBAQEBAQEBAQEBAQECAQEBAQECAQEBAgICAgICAgICAwMEAwMDAwMCAgMEAwMEBAQEBAIDBQUEBAUEBAQE/8AAFAgACAAIBEMRAE0RAFkRAEsRAP/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/aAA4EQwBNAFkASwAAPwD+Peviev6AK+mK/9k=')
    header = struct.pack('<4s39I', b'BLP1', 0, 8, 8, 8, 5, 0, 260, *[0]*15, len(jpg)-100, *[0]*15, 100)
    assert textures.decode_blp(header+jpg)[0, 0].tolist() == [192, 101, 31, 147]
    for depth, data, alphas in [(1, b'\x05', [255, 0, 255, 0]), (4, b'\x0f\x84', [255, 0, 68, 136])]:
        hdr = struct.pack('<4s38I', b'BLP1', 1, depth, 4, 1, 4, 0, 1180, *[0]*15, 4+len(data), *[0]*15)
        assert textures.decode_blp(hdr+bytes(1028)+data)[0, :, 3].tolist() == alphas
    colors = np.array([[[210, 70, 15, 255], [12, 99, 181, 128], [6, 7, 8, 30], [70, 81, 60, 240]],
                       [[65, 45, 220, 255], [13, 121, 51, 89], [61, 71, 88, 205], [4, 5, 6, 222]]], dtype='u1')
    panel = out/'Data'/'Textures'/'Panel.BLP'
    panel.parent.mkdir(parents=True, exist_ok=True)
    panel.write_bytes(textures.encode_blp(colors))
    assert list(struct.unpack_from('<4I', panel.read_bytes(), 92)) == [16, 4, 2, 0]
    done(OP.import_image.wc3(filepath=str(panel)))
    image = ctx.scene.wc3_image
    for ext in ('blp', 'tga'):
        path = out/('Pattern.'+ext)
        op = getattr(OP.export_image, 'wc3_'+ext)
        done(op(filepath=str(path), image_name=image.name))
        check_image(path, colors)
    if native.binary_path().is_file():
        # Exercise the native encoder and every level, including the 1x1 tail.
        jpg_out = out/'FourChannels.blp'
        done(OP.export_image.wc3_blp(filepath=str(jpg_out), image_name=image.name, encoding='JPEG', quality=99))
        payload = jpg_out.read_bytes()
        assert struct.unpack_from('<2I', payload, 4) == (0, 8)
        for i, expected in enumerate(textures._mips(colors)):
            level = textures.decode_blp(payload, i)
            assert level.shape == expected.shape and np.abs(level.astype(int) - expected).max() <= 5
        print('PASS | native four-channel JPEG BLP1 output with alpha and rectangular mipmaps')
    rng = np.random.default_rng(42)
    indexed = rng.integers(0, 256, (16, 16, 4), dtype=np.uint8)
    assert np.array_equal(indexed, textures.decode_blp(textures.encode_blp(indexed)))
    full = rng.integers(0, 256, (256, 128, 4), dtype=np.uint8)
    encoded = textures.encode_blp(full)
    returned = textures.decode_blp(encoded)
    assert np.array_equal(full[..., 3], returned[..., 3])
    assert np.abs(full.astype(int)-returned).mean() < 12
    for bad in [b'BLP2', encoded[:160], encoded[:2000]]:
        try:
            textures.decode_blp(bad)
            raise AssertionError('accepted a broken image')
        except ValueError:
            pass
    assert materials.resolve(out, out, r'..\Panel.blp') is None
    print('PASS | BLP1, shared JPEG header, 1/4/8-bit alpha, mipmaps, palette, TGA, orientation')


def imported(out):
    ctx.scene.render.fps = 30
    done(OP.import_scene.wc3(filepath=str(HERE/'swing.mdl'), root=str(out/'Data')))
    rig = ctx.object
    assert rig.type == 'ARMATURE'
    assert len(rig.data.bones) == 4
    obj = rig.children[0]
    assert len(obj.data.vertices) == 4
    assert len(obj.data.uv_layers) == 2
    assert abs(obj.vertex_groups['Hinge'].weight(3)-.5) < 1.e-6
    assert obj.active_material.wc3_filter == '2'
    assert materials.first_image(obj.active_material).packed_file
    clips = motion.clips(rig)
    assert len(clips) == 2
    assert ctx.scene.frame_end == 31
    ctx.scene.frame_set(31)
    assert abs(rig.pose.bones['Root'].location.z-.05) < 1.e-5
    done(OP.wc3.clip(action=clips[1].name))
    ctx.scene.frame_set(31)
    assert abs(rig.pose.bones['Hinge'].rotation_quaternion.angle-math.pi/2) < 1.e-5
    v = obj.evaluated_get(ctx.evaluated_depsgraph_get()).data.vertices[1].co
    assert (v-Vector((-.5, 1., 0))).length < 1.e-4, v
    # Test edited meshes and a .blend reopened after the texture has moved.
    obj.data.vertices[0].co.x = -.55
    obj.active_material.wc3_unshaded = True
    dest = out/'Panel.blend'
    done(OP.wm.save_as_mainfile(filepath=str(dest)))
    (out/'Data'/'Textures'/'Panel.BLP').unlink()
    done(OP.wm.open_mainfile(filepath=str(dest)))
    rig = bpy.context.object
    assert rig['wc3_tex_0'].packed_file
    assert len(motion.clips(rig)) == 2
    done(OP.export_scene.wc3_mdx(filepath=str(out/'Panel.mdx'), texture_mode='BLP'))
    m = codec.load(out/'Panel.mdx')
    assert len(m['Sequences']) == len(m['Bones']) == 2
    assert m['Bones'][1]['Parent'] == 0
    assert m['Attachments'][0]['Name'] == 'origin ref'
    assert len(m['CollisionShapes']) == 1
    assert len(m['Geosets'][0]['TVertices']) == 2
    assert m['Geosets'][0]['SelectionGroup'] == 3
    assert abs(min(m['Geosets'][0]['Vertices'])+55) < .001
    assert m['Materials'][0]['Layers'][1]['Shading'] == 17
    assert m['Textures'][1]['ReplaceableId'] == 1
    assert len(m['Bones'][1]['Rotation']['Keys']) == 2
    assert (out/m['Textures'][0]['Image']).is_file()
    done(OP.export_scene.wc3_mdl(filepath=str(out/'Edited.mdl'), animation='ALL', texture_mode='TGA'))
    a = codec.load(out/'Edited.mdl')
    assert len(a['Geosets'][0]['TVertices']) == 2
    assert len(a['Bones'][1]['Rotation']['Keys']) >= 30
    assert a['Sequences'][1]['Interval'] == [1200, 2200]
    assert abs(a['Bones'][1]['Rotation']['Keys'][-1]['Vector'][2] - .707107) < .001
    assert a['Bones'][0]['Translation']['Keys'][-1]['Vector'][2] == 5.
    assert bpy.context.scene.frame_current == 31
    done(OP.import_scene.wc3(filepath=str(out/'Panel.mdx')))
    assert bpy.context.object['wc3_tex_0'].packed_file
    done(OP.import_scene.wc3(filepath=str(out/'Edited.mdl'), actions=False))
    assert not motion.clips(bpy.context.object)
    print('PASS | actions, parent pivots, material layers, UV sets, geosets, preserved metadata, .blend reload')


def author(out):
    done(OP.wm.read_factory_settings(use_empty=True))
    done(OP.mesh.primitive_cube_add(size=2.))
    mesh = bpy.context.object
    done(OP.import_image.wc3(filepath=str(out/'Pattern.blp')))
    done(OP.wc3.assign_image())
    assert materials.first_image(mesh.active_material) == bpy.context.scene.wc3_image
    assert mesh.active_material.wc3_path == 'Pattern.blp'
    mesh.data.materials.clear()
    mesh.scale.x = -1.5
    for i in range(2):
        mat = bpy.data.materials.new('Blue' if not i else 'White')
        mat.diffuse_color = (.1, .2, .6, 1.) if not i else (1., 1., 1., 1.)
        mesh.data.materials.append(mat)
    mesh.data.polygons[0].material_index = 1
    done(OP.export_scene.wc3_mdl(filepath=str(out/'Cube.mdl')))
    fresh = codec.load(out/'Cube.mdl')
    assert len(fresh['Geosets']) == 2
    assert sum(len(g['Faces']) for g in fresh['Geosets']) == 36
    assert fresh['Info']['MaximumExtent'] == [150, 100, 100]
    assert len(fresh['Bones']) == 1
    assert all((out/tex['Image']).is_file() for tex in fresh['Textures'])
    done(OP.object.armature_add())
    rig = bpy.context.object
    rig.name = 'From scratch'
    mesh.parent = rig
    mesh.modifiers.new('Rig', 'ARMATURE').object = rig
    bone = rig.pose.bones[0]
    vg = mesh.vertex_groups.new(name=bone.name)
    vg.add(list(range(8)), 1., 'REPLACE')
    bone.rotation_mode = 'QUATERNION'
    bone.keyframe_insert('rotation_quaternion', frame=1)
    bone.rotation_quaternion = Quaternion((0, 1, 0), math.pi/3)
    bone.keyframe_insert('rotation_quaternion', frame=25)
    rig.animation_data.action.name = 'Spin'
    done(OP.export_scene.wc3_mdx(filepath=str(out/'Spin.mdx')))
    m = codec.load(out/'Spin.mdx')
    assert m['Sequences'][0]['Name'] == 'Spin'
    assert m['Sequences'][0]['Interval'] == [0, 1000]
    assert len(m['Bones'][0]['Rotation']['Keys']) == 25
    done(OP.wc3.sequence(remove=False))
    second = bpy.data.actions.new('Stand')
    rig.animation_data.action = second
    bone.rotation_quaternion = Quaternion()
    bone.keyframe_insert('rotation_quaternion', frame=1)
    bone.keyframe_insert('rotation_quaternion', frame=13)
    done(OP.wc3.sequence(remove=False))
    assert len(motion.clips(rig)) == 2
    done(OP.export_scene.wc3_mdl(filepath=str(out/'TwoActions.mdl')))
    exported = codec.load(out/'TwoActions.mdl')
    assert [seq['Name'] for seq in exported['Sequences']] == ['Spin', 'Stand']
    assert exported['Sequences'][1]['Interval'] == [1100, 1600]
    done(OP.wc3.sequence(remove=True))
    assert len(motion.clips(rig)) == 1 and second in list(bpy.data.actions)
    done(OP.import_scene.wc3(filepath=str(out/'Spin.mdx')))
    bpy.context.scene.frame_set(25)
    assert abs(bpy.context.object.pose.bones[0].rotation_quaternion.angle - math.pi/3) < .001
    print('PASS | new meshes, material splits, negative scale, simple armature, new Action, BLP1 sidecars')


def run(out):
    out.mkdir(exist_ok=True, parents=True)
    done(OP.wm.read_factory_settings(use_empty=True))
    image_tests(out)
    imported(out)
    author(out)
    print('WARCRAFT III CLASSIC TESTS PASSED', bpy.app.version_string, flush=True)


if __name__ == '__main__':
    if '--' in sys.argv:
        run(Path(sys.argv[sys.argv.index('--')+1]).resolve())
    else:
        with tempfile.TemporaryDirectory() as folder:
            run(Path(folder))
