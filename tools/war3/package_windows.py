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
RELEASE = '0.1.0'
FOLDER = f'Blender-Warcraft3-{RELEASE}'
ADDON = f'Warcraft3-IO-{RELEASE}-Windows-x64.zip'
EXE = f'{FOLDER}-Windows-x64.zip'
BLENDER = ('https://download.blender.org/release/Blender4.5/blender-4.5.17-windows-x64.zip',
           '282b9bfc14065d6341c0d70d83992f80bde09d99e0099bff260c94bbec93803d')
NODE = ('https://nodejs.org/dist/v24.24.0/node-v24.24.0-win-x64.zip',
        '97cde0e6f2bfc44422cdb37ea507ca06f257b8bd70852ee532d44684e46561fc')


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
    with zipfile.ZipFile(runtime) as node:
        for filename in ['node.exe', 'LICENSE']:
            with node.open(runtime.stem + '/' + filename) as reader, \
                 z.open(root+'runtime/'+filename, 'w') as writer:
                shutil.copyfileobj(reader, writer, 1024*1024)


def build(cache, dist, test):
    cache.mkdir(parents=True, exist_ok=True)
    dist.mkdir(parents=True, exist_ok=True)
    runtime = verified(cache, NODE)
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
            with stock.open(item) as source, z.open(FOLDER+'/'+rel, 'w') as target:
                shutil.copyfileobj(source, target, 1024*1024)
        write_package(z, FOLDER+'/4.5/scripts/startup/war3_classic/', runtime)
        z.writestr(FOLDER+'/portable/', b'')
        z.writestr(FOLDER+'/START-HERE.txt', (
            'Blender for Warcraft III Classic  |  ' + RELEASE + '\r\n\r\n'
            'Extract the whole folder to a short, writable path. Start blender.exe.\r\n'
            'Use File > Import or File > Export, or press N and open the Warcraft III tab.\r\n'
            'Use Material Preview to see textures. Select the rig to export a whole model.\r\n'
            'Choose Write BLP1 or Write TGA to save changes to imported images.\r\n'
            'Choose Bake to include edited Actions. Keep your original files.\r\n'
            'No extra add-on or Node.js installation is needed.\r\n\r\n'
            'Unofficial release. Blender 4.5.17 LTS, original upstream executable with custom startup scripts.\r\n'
            'Source and guide: https://github.com/PKMN2K/blender-warcraft3\r\n'
            'This distribution includes Node.js 24.24.0 in 4.5/scripts/startup/war3_classic/runtime.\r\n'
            'Runtime and codec licenses are in the runtime and vendor directories.\r\n'))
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
    opts = parser.parse_args()
    build(opts.cache, opts.dist, opts.test)
