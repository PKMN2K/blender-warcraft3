# SPDX-License-Identifier: GPL-3.0-or-later
"""Built-in Warcraft III Classic tools for Blender 4.5 LTS."""
from pathlib import Path
import traceback

import bpy
from bpy.props import (BoolProperty, CollectionProperty, EnumProperty, FloatProperty,
                       IntProperty, PointerProperty, StringProperty)
from bpy.types import Operator, Panel, FileHandler, OperatorFileListElement
from bpy_extras.io_utils import ImportHelper, ExportHelper, poll_file_object_drop

from . import codec, materials, motion, scene, textures, native

bl_info = {
    'name': 'Warcraft III Classic',
    'author': 'Blender Warcraft III contributors',
    'version': (0, 2, 1), 'blender': (4, 3, 0),
    'location': 'File > Import / Export, 3D View > Sidebar > Warcraft III',
    'description': 'Read and write Classic MDX, MDL, BLP1 and TGA files',
    'category': 'Import-Export',
}


def report_result(op, title, warnings):
    if warnings:
        for msg in warnings:
            print('Warcraft III |', msg)
        extra = f' (+{len(warnings)-1} more)' if len(warnings) > 1 else ''
        op.report({'WARNING'}, title + ' | ' + warnings[0] + extra)
    else:
        op.report({'INFO'}, title)
    return {'FINISHED'}


def report_error(op, ex):
    traceback.print_exc()
    op.report({'ERROR'}, str(ex)[:450])
    return {'CANCELLED'}


def paths(op):
    return [Path(op.directory)/f.name for f in op.files if f.name] or [Path(op.filepath)]


class IMPORT_SCENE_OT_wc3(Operator, ImportHelper):
    bl_idname = 'import_scene.wc3'
    bl_label = 'Import Warcraft III Classic'
    bl_description = 'Import version 800 geosets, materials, skeleton and sequences'
    bl_options = {'UNDO', 'PRESET'}
    filter_glob: StringProperty(default='*.mdx;*.mdl', options={'HIDDEN'})
    files: CollectionProperty(type=OperatorFileListElement, options={'HIDDEN', 'SKIP_SAVE'})
    directory: StringProperty(subtype='DIR_PATH', options={'HIDDEN', 'SKIP_SAVE'})
    scale: FloatProperty(name='Scale', default=.01, min=.00001, max=100., precision=5)
    root: StringProperty(name='Texture Root', subtype='DIR_PATH',
                         description='Optional base folder for game-relative texture paths')
    actions: BoolProperty(name='Import Actions', default=True,
                          description='Create one Blender Action per sequence and select Stand if present')

    def execute(self, context):
        warnings, count, clips = [], 0, 0
        root = Path(bpy.path.abspath(self.root)) if self.root else None
        for path in paths(self):
            try:
                rig, issues = scene.import_model(context, path, self.scale, root, self.actions)
                warnings.extend(issues)
                clips += len(motion.clips(rig))
                count += 1
            except Exception as ex:
                traceback.print_exc()
                warnings.append(f'{path.name} | {ex}')
        if not count:
            self.report({'ERROR'}, warnings[0] if warnings else 'Choose a model')
            return {'CANCELLED'}
        return report_result(self, f'Imported {count} model(s), {clips} Action(s)', warnings)


class IMPORT_IMAGE_OT_wc3(Operator, ImportHelper):
    bl_idname = 'import_image.wc3'
    bl_label = 'Import Warcraft III Texture'
    bl_description = 'Load and pack BLP1, TGA and common image files into the Image Editor'
    bl_options = {'UNDO'}
    filter_glob: StringProperty(default='*.blp;*.tga;*.png;*.jpg;*.jpeg;*.bmp;*.dds', options={'HIDDEN'})
    files: CollectionProperty(type=OperatorFileListElement, options={'HIDDEN', 'SKIP_SAVE'})
    directory: StringProperty(subtype='DIR_PATH', options={'HIDDEN', 'SKIP_SAVE'})

    def execute(self, context):
        count, warnings = 0, []
        for path in paths(self):
            try:
                img = textures.load_image(path)
                context.scene.wc3_image = img
                for area in context.screen.areas if context.screen else []:
                    if area.type == 'IMAGE_EDITOR' and not area.spaces.active.use_image_pin:
                        area.spaces.active.image = img
                count += 1
            except Exception as ex:
                warnings.append(f'{path.name} | {ex}')
        if not count:
            self.report({'ERROR'}, warnings[0] if warnings else 'Choose a texture')
            return {'CANCELLED'}
        return report_result(self, f'Packed {count} texture(s) in the blend file', warnings)


class _ModelExport(ExportHelper):
    bl_options = {'PRESET'}
    selected: BoolProperty(name='Selection Only', default=True,
                           description='Select an armature to include every mesh bound to it')
    scale: FloatProperty(name='New Model Scale', default=100., min=.0001, max=100000.,
                         description='Game units per Blender unit. Imported rigs use their original scale')
    texture_mode: EnumProperty(name='Textures', default='AUTO', items=[
        ('AUTO', 'Automatic', 'Keep imported paths, write BLP1 for new models'),
        ('KEEP', 'Keep Paths Only', 'Retain texture references without saving image changes'),
        ('BLP', 'Write BLP1', 'Write local palette textures with alpha and mipmaps'),
        ('TGA', 'Write TGA', 'Write local 32-bit textures with alpha')])
    animation: EnumProperty(name='Animation', default='AUTO', items=[
        ('AUTO', 'Automatic', 'Preserve imported tracks. On a new rig bake the sequence list or active Action'),
        ('KEEP', 'Original Tracks / Rest', 'Keep original tracks on import or export a new static model'),
        ('ACTIVE', 'Bake Active Action', 'Export only the currently assigned Action as skeletal motion'),
        ('ALL', 'Bake Sequence List', 'Bake the rig sequence list or its active Action if the list is empty')])
    fresh: BoolProperty(name='Fresh Model', default=False,
                        description='Discard stored source metadata. Rebuild bones and one layer per material')

    def execute(self, context):
        path = Path(bpy.path.ensure_ext(self.filepath, self.filename_ext))
        try:
            model, assets, warnings = scene.export_model(
                context, path, self.selected, self.scale, self.texture_mode, self.animation, self.fresh)
            status = (f"{path.name} | {len(model['Geosets'])} geosets, "
                      f"{len(model['Sequences'])} sequences, {len(assets)} textures written")
            return report_result(self, status, warnings)
        except Exception as ex:
            return report_error(self, ex)


class EXPORT_SCENE_OT_wc3_mdx(Operator, _ModelExport):
    bl_idname = 'export_scene.wc3_mdx'
    bl_label = 'Export Classic MDX'
    bl_description = 'Write a binary version 800 model'
    filename_ext = '.mdx'
    filter_glob: StringProperty(default='*.mdx', options={'HIDDEN'})


class EXPORT_SCENE_OT_wc3_mdl(Operator, _ModelExport):
    bl_idname = 'export_scene.wc3_mdl'
    bl_label = 'Export Classic MDL'
    bl_description = 'Write a text version 800 model'
    filename_ext = '.mdl'
    filter_glob: StringProperty(default='*.mdl', options={'HIDDEN'})


class _TextureExport(ExportHelper):
    image_name: StringProperty(name='Image', options={'SKIP_SAVE'})
    mipmaps: BoolProperty(name='Generate Mipmaps', default=True)
    encoding: EnumProperty(name='BLP1 encoding', items=(
        ('PALETTE', 'Indexed', 'Up to 256 colors plus a separate alpha plane'),
        ('JPEG', 'JPEG', 'Compress blue, green, red and alpha independently')))
    quality: IntProperty(name='JPEG quality', default=92, min=1, max=100)

    def invoke(self, context, event):
        img = getattr(context.space_data, 'image', None) or context.scene.wc3_image
        if not img and context.object:
            img = materials.first_image(context.object.active_material)
        if img:
            self.image_name = img.name
            self.filepath = materials.clean_filename(Path(img.name).stem) + self.filename_ext
        return ExportHelper.invoke(self, context, event)

    def draw(self, context):
        self.layout.prop_search(self, 'image_name', bpy.data, 'images', icon='IMAGE_DATA')
        if self.filename_ext == '.blp':
            self.layout.prop(self, 'mipmaps')
            if native.binary_path().is_file():
                self.layout.prop(self, 'encoding')
                if self.encoding == 'JPEG':
                    self.layout.prop(self, 'quality')
            else:
                self.layout.label(text='BLP1  •  Indexed RGB + alpha')
            self.layout.label(text='Use power-of-two dimensions')

    def execute(self, context):
        img = bpy.data.images.get(self.image_name) if self.image_name else context.scene.wc3_image
        if not img:
            self.report({'ERROR'}, 'Select an image to export')
            return {'CANCELLED'}
        try:
            path = Path(bpy.path.ensure_ext(self.filepath, self.filename_ext))
            data = textures.encode(img, self.filename_ext[1:], self.mipmaps, self.encoding, self.quality)
            if self.filename_ext == '.blp':
                textures.decode_blp(data)
            codec.atomic(path, data)
            return report_result(self, f'Wrote {path.name} | {img.size[0]} × {img.size[1]}', [])
        except Exception as ex:
            return report_error(self, ex)


class EXPORT_IMAGE_OT_wc3_blp(Operator, _TextureExport):
    bl_idname = 'export_image.wc3_blp'
    bl_label = 'Export BLP1 Texture'
    bl_description = 'Write a Warcraft III BLP1 texture with an indexed palette or JPEG and optional mipmaps'
    filename_ext = '.blp'
    filter_glob: StringProperty(default='*.blp', options={'HIDDEN'})


class EXPORT_IMAGE_OT_wc3_tga(Operator, _TextureExport):
    bl_idname = 'export_image.wc3_tga'
    bl_label = 'Export TGA Texture'
    bl_description = 'Write a 32-bit true color texture'
    filename_ext = '.tga'
    filter_glob: StringProperty(default='*.tga', options={'HIDDEN'})


class WC3_OT_clip(Operator):
    bl_idname = 'wc3.clip'
    bl_label = 'Select Sequence'
    bl_description = 'Set this Action and match the playback range'
    bl_options = {'UNDO'}
    action: StringProperty()

    def execute(self, context):
        rig = scene.rig_for(context.object)
        action = bpy.data.actions.get(self.action)
        if not rig or not action:
            return {'CANCELLED'}
        motion.set_clip(context.scene, rig, action)
        return {'FINISHED'}


class TOPBAR_MT_wc3(bpy.types.Menu):
    bl_label = 'Warcraft III'

    def draw(self, context):
        layout = self.layout
        layout.operator_context = 'INVOKE_DEFAULT'
        layout.label(text='Import')
        _import_menu(self, context)
        layout.separator()
        layout.label(text='Export')
        _export_menu(self, context)
        layout.separator()
        layout.label(text='Classic v800', icon='ARMATURE_DATA')


class WC3_OT_sequence(Operator):
    bl_idname = 'wc3.sequence'
    bl_label = 'Edit Sequence List'
    bl_description = 'Add or remove the active Action in the export list. Does not delete keyframes'
    bl_options = {'UNDO'}
    remove: BoolProperty(default=False)

    def execute(self, context):
        rig = scene.rig_for(context.object)
        if not rig or not rig.animation_data or not rig.animation_data.action:
            self.report({'ERROR'}, 'Assign an Action to the armature first')
            return {'CANCELLED'}
        action = rig.animation_data.action
        if self.remove:
            if action not in motion.clips(rig):
                return {'CANCELLED'}
            for key in ('wc3_owner', 'wc3_sequence'):
                if key in action:
                    del action[key]
        else:
            import uuid
            if action.get('wc3_owner') and action.get('wc3_owner') != rig.get('wc3_id'):
                self.report({'ERROR'}, 'This Action is in another rig’s list. Make a separate Action first.')
                return {'CANCELLED'}
            if 'wc3_id' not in rig:
                rig['wc3_id'] = uuid.uuid4().hex
            if 'wc3_name' not in rig:
                rig['wc3_name'] = rig.name
            index = max([a.get('wc3_sequence', -1) for a in motion.clips(rig)] + [-1])+1
            action['wc3_sequence'] = index
            action['wc3_owner'] = rig['wc3_id']
            action['wc3_label'] = action.get('wc3_label', action.name)
            action['wc3_loop'] = bool(action.get('wc3_loop', True))
            action.use_fake_user = True
        return {'FINISHED'}


class WC3_OT_assign_image(Operator):
    bl_idname = 'wc3.assign_image'
    bl_label = 'Use Texture on Mesh'
    bl_description = 'Set the main image of the current material or create a material for an untextured mesh'
    bl_options = {'UNDO'}

    @classmethod
    def poll(cls, context):
        return bool(context.object and context.object.type == 'MESH' and context.scene.wc3_image)

    def execute(self, context):
        obj, img = context.object, context.scene.wc3_image
        mat = obj.active_material
        if not mat:
            mat = bpy.data.materials.new(Path(img.name).stem)
            if obj.material_slots:
                obj.active_material = mat
            else:
                obj.data.materials.append(mat)
        mat.use_nodes = True
        node = materials.active_image_node(mat)
        if not node:
            if 'wc3_index' in mat:
                self.report({'ERROR'}, 'This is a replaceable material. Assign a new material first.')
                return {'CANCELLED'}
            tree = mat.node_tree
            shader = next((n for n in tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
            if not shader:
                self.report({'ERROR'}, 'Choose a Principled BSDF material or assign the Image Texture manually')
                return {'CANCELLED'}
            node = tree.nodes.new('ShaderNodeTexImage')
            node.location = shader.location.x-360, shader.location.y
            tree.links.new(node.outputs['Color'], shader.inputs['Base Color'])
            tree.nodes.active = node
        node.image = img
        ref = img.get('wc3_path') or img.name
        if Path(ref).suffix.casefold() not in ('.blp', '.tga'):
            ref = Path(ref).stem + '.blp'
        mat.wc3_path = ref
        mat.wc3_replaceable = 0
        return {'FINISHED'}


class WC3_PT_tools(Panel):
    bl_idname = 'WC3_PT_tools'
    bl_label = 'Warcraft III Classic'
    bl_space_type = 'VIEW_3D'
    bl_region_type = 'UI'
    bl_category = 'Warcraft III'

    def draw(self, context):
        layout = self.layout
        layout.operator('import_scene.wc3', text='Import MDX / MDL', icon='IMPORT')
        row = layout.row(align=True)
        row.operator('export_scene.wc3_mdx', text='Export MDX')
        row.operator('export_scene.wc3_mdl', text='Export MDL')
        rig = scene.rig_for(context.object)
        if rig:
            box = layout.box()
            if 'wc3_name' in rig:
                box.prop(rig, '["wc3_name"]', text='Model')
            active = rig.animation_data.action if rig.animation_data else None
            items = motion.clips(rig)
            if items:
                box.label(text='Sequences', icon='ACTION')
                col = box.column(align=True)
                for item in items:
                    op = col.operator('wc3.clip', text=item.get('wc3_label', item.name),
                                      icon='PLAY' if item == active else 'ACTION', depress=item == active)
                    op.action = item.name
            if active and active in items:
                box.prop(active, '["wc3_label"]', text='Clip name')
                box.prop(active, '["wc3_loop"]', text='Loop')
                box.operator('wc3.sequence', text='Remove from List', icon='REMOVE').remove = True
            elif active:
                box.operator('wc3.sequence', text='Add Active Action', icon='ADD').remove = False
            if items and rig.get('wc3_metadata'):
                box.label(text='Export edits with Bake Sequence List', icon='INFO')
        obj = context.object
        mat = obj.active_material if obj and obj.type == 'MESH' else None
        if mat:
            box = layout.box()
            box.label(text=mat.name, icon='MATERIAL')
            node = materials.active_image_node(mat)
            if node:
                box.template_ID(node, 'image', open='image.open')
            box.prop(mat, 'wc3_path')
            box.prop(mat, 'wc3_filter')
            box.prop(mat, 'wc3_two_sided')
            box.prop(mat, 'wc3_unshaded')
            if 'wc3_index' not in mat:
                box.prop(mat, 'wc3_replaceable')
        layout.separator()
        layout.operator('import_image.wc3', text='Import Texture', icon='IMAGE_DATA')
        layout.template_ID(context.scene, 'wc3_image', new='image.new', open='image.open')
        if obj and obj.type == 'MESH':
            layout.operator('wc3.assign_image', icon='MATERIAL')
        row = layout.row(align=True)
        row.operator('export_image.wc3_blp', text='Export BLP1')
        row.operator('export_image.wc3_tga', text='Export TGA')


class WC3_FH_model(FileHandler):
    bl_idname = 'WC3_FH_model'
    bl_label = 'Warcraft III Model'
    bl_import_operator = 'import_scene.wc3'
    bl_file_extensions = '.mdl;.mdx'

    @classmethod
    def poll_drop(cls, context):
        return poll_file_object_drop(context)


class WC3_FH_texture(FileHandler):
    bl_idname = 'WC3_FH_texture'
    bl_label = 'Warcraft III Texture'
    bl_import_operator = 'import_image.wc3'
    bl_file_extensions = '.blp'

    @classmethod
    def poll_drop(cls, context):
        return poll_file_object_drop(context)


def _image_menu(self, context):
    self.layout.separator()
    self.layout.operator('import_image.wc3', text='Open Warcraft III Texture')
    self.layout.operator('export_image.wc3_blp', text='Save a Copy as BLP1')
    self.layout.operator('export_image.wc3_tga', text='Save a Copy as TGA')


def _import_menu(self, context):
    self.layout.operator('import_scene.wc3', text='Warcraft III Classic (.mdx, .mdl)')
    self.layout.operator('import_image.wc3', text='Warcraft III Texture (.blp, .tga)')


def _export_menu(self, context):
    for suffix, label in [('mdx', 'Binary'), ('mdl', 'Text')]:
        self.layout.operator('export_scene.wc3_' + suffix, text=f'Warcraft III Classic {label} (.{suffix})')
    for suffix in ('blp', 'tga'):
        self.layout.operator('export_image.wc3_' + suffix, text=f'Warcraft III Texture (.{suffix})')


classes = (IMPORT_SCENE_OT_wc3, IMPORT_IMAGE_OT_wc3, EXPORT_SCENE_OT_wc3_mdx, EXPORT_SCENE_OT_wc3_mdl,
           EXPORT_IMAGE_OT_wc3_blp, EXPORT_IMAGE_OT_wc3_tga, WC3_OT_clip, WC3_OT_sequence, WC3_OT_assign_image,
           TOPBAR_MT_wc3, WC3_PT_tools, WC3_FH_model, WC3_FH_texture)


def register():
    for cls in classes:
        bpy.utils.register_class(cls)
    bpy.types.Scene.wc3_image = PointerProperty(type=bpy.types.Image, name='Warcraft texture')
    mat = bpy.types.Material
    mat.wc3_path = StringProperty(name='Game Path', description='Relative path in a map or extracted data tree')
    mat.wc3_filter = EnumProperty(name='Filter', items=[(str(i), f, f) for i, f in enumerate(materials.FILTERS)])
    mat.wc3_replaceable = IntProperty(name='Replaceable ID', min=0, max=255, default=0,
                                      description='0 uses image, 1 uses team color, 2 uses team glow')
    mat.wc3_unshaded = BoolProperty(name='Unshaded', default=False)
    mat.wc3_two_sided = BoolProperty(name='Two Sided', default=True)
    if not getattr(bpy.types.IMAGE_MT_image, 'wc3_builtin', False):
        bpy.types.IMAGE_MT_image.append(_image_menu)
    bpy.types.TOPBAR_MT_file_import.append(_import_menu)
    bpy.types.TOPBAR_MT_file_export.append(_export_menu)


def unregister():
    if not getattr(bpy.types.IMAGE_MT_image, 'wc3_builtin', False):
        bpy.types.IMAGE_MT_image.remove(_image_menu)
    bpy.types.TOPBAR_MT_file_export.remove(_export_menu)
    bpy.types.TOPBAR_MT_file_import.remove(_import_menu)
    for prop in ('wc3_path', 'wc3_filter', 'wc3_replaceable', 'wc3_unshaded', 'wc3_two_sided'):
        delattr(bpy.types.Material, prop)
    del bpy.types.Scene.wc3_image
    for cls in reversed(classes):
        bpy.utils.unregister_class(cls)
