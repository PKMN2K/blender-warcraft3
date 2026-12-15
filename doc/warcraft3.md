# Blender for Warcraft III Classic

Version 0.2.1 is an independent Blender 4.5.17 LTS fork. Use it to create new Classic models and textures, edit loose assets and save binary MDX or text MDL files. The model target is **version 800**.

## Start on Windows x64

1. Extract **Blender-Warcraft3-0.2.1-Windows-x64.zip** to a short, writable folder such as `C:\Art`. Keep the entire folder together.
2. Launch **blender.exe** inside the extracted folder. The standard Blender splash screen is expected. The **Warcraft III** menu is enabled at startup.
3. Press **N** over the 3D View and select **Warcraft III**. The same file operations are in **File → Import** and **File → Export**. The Image Editor also has BLP1 and TGA commands in its **Image** menu.

The full package includes a portable settings folder, custom menus, startup modules and the compiled wc3codec.dll. It uses the official Blender executable. No game installation, Node.js or network connection is needed.

If you already run stock Blender 4.5 on Windows x64, you can instead choose **Edit → Preferences → Add-ons → Install from Disk** and select the smaller **Warcraft3-IO-0.2.1-Windows-x64.zip** intact. Enable **Warcraft III Classic** if needed. This option uses the File menus and sidebar. The dedicated top-bar menu comes with the portable build. Use one installation method per Blender installation.

## Make a new model

1. Model in Z-up space. With the default export scale, one Blender unit equals 100 game units. Apply geometry modifiers you want in the export. Keep any Armature modifier.
2. UV unwrap your mesh. For each material, use an Image Texture feeding the Principled BSDF base color. Alternatively, use **Import Texture**, select the mesh, choose the image and click **Use Texture on Mesh** in the sidebar. A plain base color produces a small solid-color bitmap on export.
3. Choose a **Filter** on the material. Use **None** for opaque, **Transparent** for cutouts or **Blend** for smooth alpha. A new material can have **Replaceable ID** 1 for team color or 2 for team glow. A value of 0 uses its ordinary texture.
4. Select the meshes in Object Mode. For a rigged model, select its armature to include all bound meshes. Export one armature per file. If you want only some geosets, select just those meshes.
5. Choose **Export MDX** for the binary model or **Export MDL** for the editable text format. Automatic export of a new model writes BLP1 textures beside the model. Pick **Write TGA** for full-color textures. Check the exported model in your target editor before replacing anything.

Static meshes receive a root bone. Each object is split by material and triangulated. UV seams and split normals become separate vertices. Vertex groups must match bone names. Classic matrix groups use equal weights. New unequal weights are approximated by the strongest four influences with equal weighting. Each geoset is limited to 65,535 output vertices and 256 distinct matrix groups.

### Add animations

Create an armature Action in the Dope Sheet, set its frame range and give it a game sequence name such as **Stand**. The active Action exports automatically on a new rig. For multiple sequences, make each Action active in turn and choose **Add Active Action** in the sidebar. Edit each clip name and loop flag there. **Remove from List** keeps the Action in the file. Choose **Bake Sequence List** to write all listed Actions. Consecutive new clips have a 100 ms separation. The exporter samples evaluated poses once per frame at the scene frame rate.

## Edit an existing model

Choose **Import MDX / MDL**, or drop the model into the 3D View. Use loose extracted files. To resolve a path such as `Textures\Unit.blp`, set **Texture Root** to the directory containing `Textures`. The importer also searches beside the model and in the local Textures directory. It accepts case differences and local image substitutes such as PNG. Missing images leave the game path in place.

Switch to **Material Preview**. Select an armature or bound mesh and click a sequence in the sidebar to set the Action and playback range. The **Stand** sequence is selected first if present. Save the .blend to retain the imported metadata, packed images and Actions.

| Goal | Export setting |
| --- | --- |
| Change geometry while retaining original animation tracks and texture paths | Leave **Automatic** selected |
| Save a changed image alongside the model | Choose **Write BLP1** or **Write TGA** under **Textures** |
| Use an existing game texture without copying files | Enter **Game Path** and choose **Keep Paths Only** |
| Write edited skeletal animation and clip labels | Choose **Bake Sequence List** |
| Export one assigned Action | Choose **Bake Active Action** |
| Rebuild a rig after deleting source nodes | Enable **Fresh Model** and choose the desired bake mode |

Sidecar textures are written in the output folder. Existing filenames get a numbered suffix to avoid overwriting artwork. Missing or replaceable textures stay as references. For a map import, give the textures the paths written in the exported model. Export to a clean folder when you want predictable names.

**Fresh Model** discards stored source effects, attachments, extra material layers and other original metadata. Use it on a copy. The ordinary exporter reads base mesh data, transforms, vertex groups and UVs. It does not evaluate geometry modifiers, procedural shaders, shape keys or object-level animation.

## Texture workflow

Use **Import Texture** to pack a BLP1 or TGA into the .blend. Select the image in the Image Editor, paint or edit it, and use **Image → Save a Copy as BLP1** or **Save a Copy as TGA**. You can also pick any loaded image in the texture export dialog, including artwork created from scratch.

- BLP1 import supports indexed data with 0, 1, 4 or 8 alpha bits and shared-header JPEG data. Import reads the top mip.
- By default BLP1 output is indexed with a shared 256-color RGB palette, optional 8-bit alpha and a mip chain down to 1 × 1. Existing base palettes of up to 256 colors keep their colors. Richer images are quantized. Use powers of two up to 2048 per side. For older clients, check their smaller texture limits.
- The standalone BLP1 exporter also offers **JPEG** with a quality slider and mipmaps. It compresses all four channels, including alpha. Prefer indexed output for sharp masks. Model sidecars use indexed BLP1.
- TGA output is 32-bit BGRA with straight alpha. Use TGA if color quantization is undesirable. BLP2 is outside this version.

## Compatibility and tests

The default imported-model path retains parsed Classic records for supported secondary layers, texture and geoset animations, cameras, lights, attachments, collision volumes, events, emitters and ribbons. These are stored in a JSON text block referenced by the rig. They do not all have editable Blender equivalents. Viewport materials, team colors, inheritance flags, global sequences and non-linear interpolation are approximations. Particle and ribbon playback and animated material effects are not simulated. Baking replaces skeletal tracks with sampled curves and does not retime other effect tracks. Check animation bounds for new motions that travel beyond the rest mesh.

This fork targets loose standard Classic files. It does not mount MPQ or CASC, accept Reforged HD models or promise byte-identical output. The native MDX-to-MDX path retains unknown top-level chunks and appends them at the end. Conversion to MDL drops them. Use short Latin-1 model and bone names and relative texture paths. Tests cover generated fixtures in Blender and independent format reads. In-game behavior and World Editor compatibility remain unverified.

## Source and build

This repository contains a source snapshot of Blender 4.5.17 from [2f5ec98689b8](https://github.com/blender/blender/commit/2f5ec98689b864802c9e4535b91b2a978ec89820). Build using the normal Blender instructions with Python enabled. The [native codec](../extern/wc3/README.md) and startup scripts install automatically. The codec uses only standard streams for file data and runs offline.

For development, build the native codec and install it beside `scripts/startup/war3_classic/__init__.py`. The script-only fallback requires Node.js and cannot write JPEG BLPs. Run the suite in a disposable background session.

```sh
blender --factory-startup -b --python-exit-code 1 --python tests/war3/roundtrip.py
```

On Windows with Visual Studio, ClangCL and CMake, `python tools/war3/package_windows.py --test` builds the codec and verifies the pinned Blender download, builds the portable and add-on ZIPs, checks both archives and runs the portable executable. The GitHub Windows workflow uploads the packages and SHA-256 file as one artifact. The portable and add-on ZIPs contain the same import and export implementation.

The bundled format reader and writer derives from [war3-model 4.0.1](https://github.com/4eb0da/war3-model) under MIT. Its JPEG decoder carries the Apache 2.0 license. The adjacent vendor directory includes both licenses. Run `python tools/war3/vendor.py` with Python 3.10+, Node and npm to rebuild the bundled codec. This project is unofficial and independent of Blizzard and the Blender Foundation.

The in-process codec includes QuickJS-NG. This software is based in part on the work of the Independent JPEG Group. See the [source and licensing notes](../extern/wc3/README.md).
