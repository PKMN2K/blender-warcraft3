# Blender for Warcraft III Classic

A standalone Blender 4.5.17 LTS source fork for Classic version 800 models. The built-in startup package adds MDX, MDL, BLP1 and TGA tools to **File → Import**, **File → Export** and the **Warcraft III** tab of the 3D View sidebar. You can start with an empty scene, a new mesh or an extracted model.

The source is based on [Blender 4.5.17](https://github.com/blender/blender/tree/2f5ec98689b864802c9e4535b91b2a978ec89820). Build with Python enabled to include the [in-process codec](extern/wc3/README.md). The Windows package needs no Node.js installation, npm packages or separate converter. In the **Warcraft III** menu, import MDX or MDL, select the rig and export either format. **Export BLP1** supports both indexed and JPEG color with mipmaps. The Image Editor also has BLP commands.

This is an unofficial, experimental fork. Keep original assets and test exports in your target editor. Reforged HD, MPQ and CASC are outside the scope of this build.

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
