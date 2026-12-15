// SPDX-License-Identifier: GPL-3.0-or-later
// Binary data only crosses stdin/stdout. No model path, script or command is evaluated.
'use strict';
const fs = require('node:fs');
const io = require('./vendor/formats.cjs');
const buf = fs.readFileSync(0);
const binary = () => buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
const typed = (_, v) => ArrayBuffer.isView(v) ? Array.from(v) : v;
const revive = (k, v) => ['Color', 'AmbColor', 'FresnelColor'].includes(k) && Array.isArray(v)
    ? Float32Array.from(v) : v;

function classic(m) {
    if (m.Version !== 800) throw Error('Need a Warcraft III Classic version 800 file. Found ' + m.Version);
    if (!m.Info || !m.PivotPoints || !m.Geosets) throw Error('Missing model data');
    for (const g of m.Geosets) {
        if (g.Vertices.length % 3 || g.Vertices.length > 65535 * 3 || g.Faces.length % 3)
            throw Error('Invalid or oversize Classic geoset');
        for (const i of g.Faces) if (i >= g.Vertices.length / 3 || i < 0) throw Error('Invalid triangle index');
    }
    return m;
}

function read() {
    let m;
    if (buf.toString('ascii', 0, 4) === 'MDLX') {
        for (let i = 4; i < buf.length;) {
            if (i + 8 > buf.length) throw Error('Incomplete MDX header');
            let len = buf.readUInt32LE(i + 4);
            if (len > buf.length - i - 8) throw Error('Truncated MDX chunk');
            if (buf.toString('ascii', i, i+4) === 'VERS' && buf.readUInt32LE(i+8) !== 800)
                throw Error('Only Classic v800 MDX is supported');
            i += 8 + len;
        }
        m = io.parseMDX(binary());
    } else {
        const text = buf.toString('utf8');
        const mdl = (text.includes('\ufffd') ? buf.toString('latin1') : text).replace(/^\uFEFF/, '');
        if (!/\bFormatVersion\s+800\b/i.test(mdl)) throw Error('Expected Classic v800 MDL or MDX');
        m = io.parseMDL(mdl);
    }
    delete m.Nodes; // Duplicate references, rebuilt from the per-type lists.
    return Buffer.from(JSON.stringify(classic(m), typed));
}

function write(asText) {
    const m = classic(JSON.parse(buf.toString('utf8'), revive));
    const out = asText ? Buffer.from(io.generateMDL(m), 'utf8') : Buffer.from(io.generateMDX(m));
    const check = classic(asText ? io.parseMDL(out.toString('utf8')) :
        io.parseMDX(out.buffer.slice(out.byteOffset, out.byteOffset + out.byteLength)));
    for (const field of ['Geosets', 'Bones', 'Materials', 'Textures', 'Sequences', 'PivotPoints'])
        if (check[field].length !== m[field].length) throw Error('Failed export check for ' + field);
    return out;
}

try {
    let out;
    switch (process.argv[2]) {
        case 'read': out = read(); break;
        case 'mdx': case 'mdl': out = write(process.argv[2] === 'mdl'); break;
        case 'jpeg': {
            const blp = io.decodeBLP(binary());
            const im = io.decodeMip(blp, 0);
            if (im.width !== blp.width || im.height !== blp.height) throw Error('BLP dimension mismatch');
            out = Buffer.from(im.data);
            break;
        }
        default: throw Error('Unknown codec operation');
    }
    process.stdout.write(out);
} catch (err) {
    process.stderr.write(String(err.message || err).slice(0, 350));
    process.exitCode = 1;
}
