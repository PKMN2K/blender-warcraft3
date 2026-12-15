# SPDX-License-Identifier: GPL-3.0-or-later
"""Build the portable Windows fork with the upstream executable and this tree's startup code."""
import argparse
import hashlib
from pathlib import Path
import shutil
import subprocess
import tempfile
from urllib.request import urlopen
import zipfile

SOURCE = Path(__file__).resolve().parents[2]
MODULE = SOURCE / 'scripts/startup/war3_classic'
RELEASE = '0.2.1'
FOLDER = f'Blender-Warcraft3-{RELEASE}'
ADDON = f'Warcraft3-IO-{RELEASE}-Windows-x64.zip'
EXE = f'{FOLDER}-Windows-x64.zip'
BLENDER = ('https://download.blender.org/release/Blender4.5/blender-4.5.17-windows-x64.zip',
           '282b9bfc14065d6341c0d70d83992f80bde09d99e0099bff260c94bbec93803d')
NATIVE = SOURCE / 'extern/wc3'
UI = ('4.5/scripts/startup/bl_ui/space_topbar.py', '4.5/scripts/startup/bl_ui/space_image.py')


def compile_codec(folder):
    subprocess.run(['cmake', '-S', str(NATIVE), '-B', str(folder), '-A', 'x64', '-T', 'ClangCL'], check=True)
    subprocess.run(['cmake', '--build', str(folder), '--config', 'Release', '--parallel', '4'], check=True)
    return folder / 'Release/wc3codec.dll'


def digest(path):
    sha = hashlib.sha256()
    with path.open('rb') as f:
        for chunk in iter(lambda: f.read(1024*1024), b''):
            sha.update(chunk)
    return sha.hexdigest()


def verified(cache, spec):
    url, sha = spec
    dest = cache / url.rsplit('/', 1)[1]
    if not dest.exists():
        print('Fetching', dest.name, flush=True)
        tmp = dest.with_suffix('.part')
        with urlopen(url, timeout=180) as remote, tmp.open('wb') as f:
            shutil.copyfileobj(remote, f, 1024*1024)
        if digest(tmp) != sha:
            raise ValueError(f'Unexpected checksum for {tmp.name}')
        tmp.replace(dest)
    elif digest(dest) != sha:
        raise ValueError(f'Unexpected checksum for {dest.name}')
    return dest


def write_package(z, root, runtime):
    for f in sorted(MODULE.rglob('*')):
        if f.is_file() and f.suffix in {'.py', '.cjs', '.txt'} and 'runtime' not in f.parts:
            z.write(f, root+f.relative_to(MODULE).as_posix())
    z.write(runtime, root + 'wc3codec.dll')
    z.write(NATIVE/'jpeg/README', root + 'vendor/IJG-README.txt')
    z.write(NATIVE/'quickjs/LICENSE', root + 'vendor/QuickJS-NG-LICENSE.txt')


def build(cache, dist, test, codec=None):
    cache.mkdir(parents=True, exist_ok=True)
    dist.mkdir(parents=True, exist_ok=True)
    runtime = codec or compile_codec(cache.resolve() / 'native-build')
    if not runtime.is_file() or runtime.read_bytes()[:2] != b'MZ':
        raise ValueError('Expected the compiled Windows wc3codec.dll')
    blender = verified(cache, BLENDER)
    with zipfile.ZipFile(dist/ADDON, 'w', zipfile.ZIP_DEFLATED, compresslevel=5) as z:
        write_package(z, 'war3_classic/', runtime)
    with zipfile.ZipFile(blender) as stock, \
         zipfile.ZipFile(dist/EXE, 'w', zipfile.ZIP_DEFLATED, compresslevel=5) as z:
        for item in stock.infolist():
            if item.is_dir():
                continue
            rel = item.filename.split('/', 1)[1]
            if rel.startswith('4.5/scripts/startup/war3_classic/'):
                continue
            if rel in UI:
                z.write(SOURCE/rel.split('/',1)[1], FOLDER+'/'+rel)
                continue
            with stock.open(item) as source, z.open(FOLDER+'/'+rel, 'w') as target:
                shutil.copyfileobj(source, target, 1024*1024)
        write_package(z, FOLDER+'/4.5/scripts/startup/war3_classic/', runtime)
        z.writestr(FOLDER+'/portable/', b'')
        z.writestr(FOLDER+'/START-HERE.txt', (
            'Blender for Warcraft III Classic  |  ' + RELEASE + '\r\n\r\n'
            'Extract the whole folder to a short, writable path. Start blender.exe.\r\n'
            'Use the Warcraft III menu or press N in the 3D View and open the Warcraft III tab.\r\n'
            'Use Material Preview to see textures. Select the rig to export a whole model.\r\n'
            'Choose Write BLP1 or Write TGA to save changes to imported images.\r\n'
            'Choose Bake to include edited Actions. Keep your original files.\r\n'
            'No extra add-on or Node.js installation is needed.\r\n\r\n'
            'Unofficial release. Blender 4.5.17 LTS, original upstream executable with built-in operators and a native I/O library.\r\n'
            'Source and guide: https://github.com/PKMN2K/blender-warcraft3\r\n'
            'Includes QuickJS-NG and war3-model. This software is based in part on the work of the Independent JPEG Group.\r\n'
            'Codec licenses are in 4.5/scripts/startup/war3_classic/vendor.\r\n'))
        if (SOURCE/'doc/warcraft3.md').exists():
            z.write(SOURCE/'doc/warcraft3.md', FOLDER+'/Warcraft-III-Guide.md')
    checksums = []
    for name in (EXE, ADDON):
        with zipfile.ZipFile(dist/name) as z:
            bad = z.testzip()
            if bad or len(set(z.namelist())) != len(z.namelist()):
                raise ValueError(f'Corrupt or duplicate entry in {name} | {bad}')
        checksums.append(digest(dist/name)+'  '+name)
    (dist/'SHA256SUMS.txt').write_text('\n'.join(checksums)+'\n', encoding='ascii')
    print(*checksums, sep='\n', flush=True)
    if test:
        with tempfile.TemporaryDirectory() as temp:
            with zipfile.ZipFile(dist/EXE) as package:
                package.extractall(temp)
            exe = Path(temp)/FOLDER/'blender.exe'
            subprocess.run([str(exe), '--factory-startup', '-b', '-t', '2', '--python-exit-code', '1',
                            '--python', str(SOURCE/'tests/war3/roundtrip.py')], check=True, timeout=300)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--cache', type=Path, default=Path('build/war3-cache'))
    parser.add_argument('--dist', type=Path, default=Path('build/war3-dist'))
    parser.add_argument('--test', action='store_true', help='Run the included Windows Blender in background mode')
    parser.add_argument('--codec', type=Path, help='Use an already compiled Windows x64 wc3codec.dll')
    opts = parser.parse_args()
    build(opts.cache, opts.dist, opts.test, opts.codec)
