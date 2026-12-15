# SPDX-License-Identifier: GPL-3.0-or-later
"""Offline codec bridge and safe single-file writes."""
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

from . import native

HERE = Path(__file__).resolve().parent
MAX_FILE = 64 * 1024 * 1024


def run(operation, data):
    node = HERE / 'runtime' / ('node.exe' if os.name == 'nt' else 'node')
    if not node.is_file():
        node = shutil.which('node')
        if not node:
            raise ValueError('Install Node.js 22 LTS or use the complete Windows package.')
    flags = getattr(subprocess, 'CREATE_NO_WINDOW', 0)
    env = {k: v for k, v in os.environ.items()
           if k.upper() not in ('NODE_OPTIONS', 'NODE_PATH', 'NODE_COMPILE_CACHE')}
    try:
        proc = subprocess.run([str(node), '--max-old-space-size=512', str(HERE / 'codec.cjs'), operation],
                              input=data, capture_output=True, timeout=45, creationflags=flags, env=env, cwd=HERE)
    except subprocess.TimeoutExpired:
        raise ValueError('Codec timed out. Check the file for damage or excessive size.') from None
    if proc.returncode:
        raise ValueError(proc.stderr.decode('utf8', 'replace')[:350] or 'Codec failed to read this file')
    return proc.stdout


def read_file(path):
    if path.stat().st_size > MAX_FILE:
        raise ValueError('Classic file exceeds the 64 MiB input limit')
    return path.read_bytes()


def load(path):
    data = read_file(path)
    if native.binary_path().is_file():
        return native.parse(data, data.startswith(b'MDLX'))
    return json.loads(run('read', data))


def encode(model, fmt):
    if native.binary_path().is_file():
        binary = fmt == 'mdx'
        data = native.serialize(model, binary)
        check = native.parse(data, binary)
        for field in ('Geosets', 'Bones', 'Materials', 'Textures', 'Sequences', 'PivotPoints'):
            if len(check[field]) != len(model[field]):
                raise ValueError('Export verification failed for ' + field)
        return data
    return run(fmt, json.dumps(model, allow_nan=False, separators=(',', ':')).encode())


def atomic(path, data):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = tempfile.NamedTemporaryFile(dir=path.parent, prefix='.wc3_', delete=False)
    try:
        with tmp:
            tmp.write(data)
        os.replace(tmp.name, path)
    finally:
        Path(tmp.name).unlink(missing_ok=True)
