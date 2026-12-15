# SPDX-License-Identifier: GPL-3.0-or-later
"""Rebuild the offline format library. Run with Node/npm and Python 3.10+."""
from pathlib import Path
from tempfile import TemporaryDirectory
import json
import shutil
import subprocess

OUT = Path(__file__).resolve().parents[2] / 'scripts/startup/war3_classic/vendor'


def generate(base):
    base = Path(base)
    OUT.mkdir(parents=True, exist_ok=True)
    dep = base / 'node_modules/war3-model'
    data = json.loads((dep / 'dist/es/war3-model.mjs.map').read_bytes())
    wanted = {'model.ts', 'renderer/util.ts', 'third_party/decoder.js', 'blp/blpimage.ts', 'blp/decode.ts'}
    wanted |= {f'{fmt}/{fn}.ts' for fmt in ['mdl', 'mdx'] for fn in ['parse', 'generate']}
    for url, source in zip(data['sources'], data['sourcesContent']):
        path = url.removeprefix('../../')
        if path not in wanted:
            continue
        wanted.remove(path)
        dst = base / 'src' / path
        dst.parent.mkdir(exist_ok=True, parents=True)
        if path == 'mdl/generate.ts':
            source = source.replace("generateGeosetArray('TVertices', geoset.TVertices[0], 2)",
                                    "geoset.TVertices.map(uv => generateGeosetArray('TVertices', uv, 2)).join('')")
        if path == 'third_party/decoder.js':
            # BLP1 JPEG stores BGRA directly. Pad the less common BGR variant to RGBA.
            source = source.replace('offset += numComponents;', 'offset += 4;')
            source = source.replace('var data = imageData.data;', '''var data = imageData.data;
            if (numComponents === 3) {
                for (var ai=3; ai<data.length; ai+=4) data[ai] = 255;
            } else if (numComponents !== 4) throw new Error("Expected BGR or BGRA JPEG");''')
        if path == 'renderer/util.ts':
            source = source[source.index('export const LAYER_TEXTURE_NAME_MAP'):]
        dst.write_text(source, encoding='utf8', newline='\n')
    if wanted:
        raise RuntimeError(wanted)
    (base/'src/io.ts').write_text("""
export {parse as parseMDL} from './mdl/parse';
export {generate as generateMDL} from './mdl/generate';
export {parse as parseMDX} from './mdx/parse';
export {generate as generateMDX} from './mdx/generate';
export {decode as decodeBLP, getImageData as decodeMip} from './blp/decode';
""", encoding='utf8')
    subprocess.run([shutil.which('node'), '-e', """
require('esbuild').buildSync({
  entryPoints:['src/io.ts'], platform:'node', target:'node18', bundle:true, format:'cjs',
  outfile:process.argv[1], legalComments:'inline',
  banner:{js:'// war3-model 4.0.1 (MIT, 4eb0da), JPEG decoder (Apache-2.0, notmasteryet).\\n// Bundled with UV and JPEG fixes by tools/war3/vendor.py. See adjacent licenses.'}
})""", str(OUT / 'formats.cjs')], cwd=base, check=True)
    shutil.copyfile(dep/'LICENSE', OUT/'war3-model-LICENSE.txt')


if __name__ == '__main__':
    with TemporaryDirectory() as temp:
        subprocess.run([shutil.which('npm'), 'install', '--no-audit', '--ignore-scripts',
                        'esbuild@0.27.4', 'war3-model@4.0.1'], check=True, cwd=temp)
        generate(temp)
