// SPDX-License-Identifier: GPL-2.0-or-later
// The codec runs in a fresh, bounded context. Only these four data operations are exposed.
const {parseMDX, parseMDL, generateMDX, generateMDL} = module.exports;

function toJSON(model) {
    if (model.Version !== 800) throw Error('Expected Warcraft III Classic version 800');
    // Nodes is an alias table. The typed collections already contain every node.
    delete model.Nodes;
    return JSON.stringify(model, (_key, value) => {
        if (typeof value === 'number' && !Number.isFinite(value))
            throw Error('Non-finite value in model');
        return ArrayBuffer.isView(value) ? Array.from(value) : value;
    });
}
function fromJSON(input) {
    return JSON.parse(input, (key, value) => {
        if ((key === 'Color' || key === 'AmbColor' || key === 'FresnelColor') &&
            Array.isArray(value)) return new Float32Array(value);
        return value;
    });
}
globalThis.convert = (mode, input) => {
    switch (mode) {
        case 0: return toJSON(parseMDX(input));
        case 1: return toJSON(parseMDL(input));
        case 2: return generateMDX(fromJSON(input));
        case 3: return generateMDL(fromJSON(input));
        default: throw Error('Invalid model operation');
    }
};
