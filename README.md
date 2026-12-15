# Blender for Warcraft III Classic

[User guide](doc/warcraft3.md) · [Windows builds](https://github.com/PKMN2K/blender-warcraft3/actions/workflows/warcraft3.yml) · [Import and export code](scripts/startup/war3_classic)

This standalone Blender 4.5.17 LTS fork creates and edits **Warcraft III Classic v800** models. Import and export binary **MDX**, text **MDL**, **BLP1** and **TGA** files. Build a new mesh, assign a texture, add animation sequences or edit an extracted model.

The source is based on [Blender 4.5.17](https://github.com/blender/blender/tree/2f5ec98689b864802c9e4535b91b2a978ec89820). Build with Python enabled to include the [in-process codec](extern/wc3/README.md). The Windows package needs no Node.js installation, npm packages or separate converter. In the **Warcraft III** menu, import MDX or MDL, select the rig and export either format. **Export BLP1** supports both indexed and JPEG color with mipmaps. The Image Editor also has BLP commands.

**Windows x64** — Open the latest successful Windows build, download its artifact and extract it. Extract the full **Blender-Warcraft3** ZIP inside and run **blender.exe**. Press **N** in the 3D View and select **Warcraft III**. The full package includes the native codec. The smaller **Warcraft3-IO** ZIP is an optional installation for stock Blender.

**Exporting edits** — Automatic export preserves imported animation tracks and texture references. Choose **Bake Sequence List** to include edited Actions and **Write BLP1** or **Write TGA** to save edited images. New models write textures automatically.

**Scope** — Experimental support for loose Classic files. In-game and World Editor behavior are unverified. Read the [format limits and build instructions](doc/warcraft3.md) before replacing existing files. The Windows distribution uses the matching official Blender executable with the customized menus, startup scripts and native codec.

---

<!--
Keep this document short & concise,
linking to external resources instead of including content in-line.
See 'release/text/readme.html' for the end user read-me.
-->

Blender
=======

Blender is the free and open source 3D creation suite.
It supports the entirety of the 3D pipeline—modeling, rigging, animation, simulation, rendering, compositing,
motion tracking and video editing.

![Blender screenshot](https://code.blender.org/wp-content/uploads/2018/12/springrg.jpg "Blender screenshot")

Project Pages
-------------

- [Main Website](http://www.blender.org)
- [Reference Manual](https://docs.blender.org/manual/en/latest/index.html)
- [User Community](https://www.blender.org/community/)

Development
-----------

- [Build Instructions](https://developer.blender.org/docs/handbook/building_blender/)
- [Code Review & Bug Tracker](https://projects.blender.org)
- [Developer Forum](https://devtalk.blender.org)
- [Developer Documentation](https://developer.blender.org/docs/)


License
-------

Blender as a whole is licensed under the GNU General Public License, Version 3.
Individual files may have a different but compatible license.

See [blender.org/about/license](https://www.blender.org/about/license) for details.
