# Warcraft III Classic codec

Blender's startup tools use this shared library for MDX and MDL conversion and for four-channel JPEG in BLP1 files. The codec takes bytes and returns bytes. It never executes model content. The JavaScript reader and writer run inside a separate QuickJS context per conversion with no host I/O, a memory cap and an interrupt deadline. The Classic operators and scene mapping live in [war3_classic](../../scripts/startup/war3_classic).

## Building

The main Blender build with Python enabled installs the library automatically. To build only the codec on Linux, run these commands from the source root.

```sh
cmake -S extern/wc3 -B build/wc3 -DCMAKE_BUILD_TYPE=Release
cmake --build build/wc3 --parallel 4
```

Place the resulting wc3codec.so alongside the installed war3_classic package's __init__.py. On Windows x64 with Visual Studio, the C++ desktop workload, ClangCL and CMake installed, run the following command from the source root.

```powershell
python tools/war3/package_windows.py --test
```

This compiles wc3codec.dll, checks the Blender ZIP by SHA-256, builds a portable Blender folder and a smaller I/O package, and tests the extracted portable build. The upstream Blender executable is unchanged. The modified Blender interface modules, built-in startup code and compiled codec are included. The script-only development fallback still supports Node.js for model I/O if the native binary is absent. JPEG export requires the native build.

To run the tests in an installed build, use the matching Blender executable.

```sh
blender -b --factory-startup --python-exit-code 1 --python tests/war3/roundtrip.py
```

## Source and licensing

* [QuickJS-NG v0.15.1](https://github.com/quickjs-ng/quickjs/tree/fd0a0210b7be00957751871e7e01b8291268fc29) supplies the embedded reader runtime. The core sources and headers are under [quickjs](quickjs/LICENSE), with no OS module.
* The same bundled war3-model 4.0.1 reader and writer are used by the native and development paths. The [vendor tool](../../tools/war3/vendor.py) regenerates the codec source. The parser is MIT licensed. The bundled JPEG decoder is Apache-2.0 licensed. See the [notices](../../scripts/startup/war3_classic/vendor).
* This software is based in part on the work of the Independent JPEG Group. The [IJG 9f library sources](https://www.ijg.org/files/jpegsrc.v9f.tar.gz) in jpeg/ use jconfig.vc as jconfig.h. See the [complete original notice](jpeg/README). The bridge requests raw components to keep the BLP1 blue, green, red and alpha channels independent.
