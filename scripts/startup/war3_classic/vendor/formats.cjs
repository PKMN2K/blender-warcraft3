// war3-model 4.0.1 (MIT, 4eb0da), JPEG decoder (Apache-2.0, notmasteryet).
// Bundled with UV and JPEG fixes by tools/war3/vendor.py. See adjacent licenses.
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/io.ts
var io_exports = {};
__export(io_exports, {
  decodeBLP: () => decode2,
  decodeMip: () => getImageData,
  generateMDL: () => generate,
  generateMDX: () => generate2,
  parseMDL: () => parse,
  parseMDX: () => parse2
});
module.exports = __toCommonJS(io_exports);

// src/model.ts
var FilterMode = /* @__PURE__ */ ((FilterMode2) => {
  FilterMode2[FilterMode2["None"] = 0] = "None";
  FilterMode2[FilterMode2["Transparent"] = 1] = "Transparent";
  FilterMode2[FilterMode2["Blend"] = 2] = "Blend";
  FilterMode2[FilterMode2["Additive"] = 3] = "Additive";
  FilterMode2[FilterMode2["AddAlpha"] = 4] = "AddAlpha";
  FilterMode2[FilterMode2["Modulate"] = 5] = "Modulate";
  FilterMode2[FilterMode2["Modulate2x"] = 6] = "Modulate2x";
  return FilterMode2;
})(FilterMode || {});
var LineType = /* @__PURE__ */ ((LineType2) => {
  LineType2[LineType2["DontInterp"] = 0] = "DontInterp";
  LineType2[LineType2["Linear"] = 1] = "Linear";
  LineType2[LineType2["Hermite"] = 2] = "Hermite";
  LineType2[LineType2["Bezier"] = 3] = "Bezier";
  return LineType2;
})(LineType || {});
var LayerShading = /* @__PURE__ */ ((LayerShading2) => {
  LayerShading2[LayerShading2["Unshaded"] = 1] = "Unshaded";
  LayerShading2[LayerShading2["SphereEnvMap"] = 2] = "SphereEnvMap";
  LayerShading2[LayerShading2["TwoSided"] = 16] = "TwoSided";
  LayerShading2[LayerShading2["Unfogged"] = 32] = "Unfogged";
  LayerShading2[LayerShading2["NoDepthTest"] = 64] = "NoDepthTest";
  LayerShading2[LayerShading2["NoDepthSet"] = 128] = "NoDepthSet";
  return LayerShading2;
})(LayerShading || {});
var MaterialRenderMode = /* @__PURE__ */ ((MaterialRenderMode2) => {
  MaterialRenderMode2[MaterialRenderMode2["ConstantColor"] = 1] = "ConstantColor";
  MaterialRenderMode2[MaterialRenderMode2["SortPrimsFarZ"] = 16] = "SortPrimsFarZ";
  MaterialRenderMode2[MaterialRenderMode2["FullResolution"] = 32] = "FullResolution";
  return MaterialRenderMode2;
})(MaterialRenderMode || {});
var GeosetAnimFlags = /* @__PURE__ */ ((GeosetAnimFlags2) => {
  GeosetAnimFlags2[GeosetAnimFlags2["DropShadow"] = 1] = "DropShadow";
  GeosetAnimFlags2[GeosetAnimFlags2["Color"] = 2] = "Color";
  return GeosetAnimFlags2;
})(GeosetAnimFlags || {});
var NodeFlags = /* @__PURE__ */ ((NodeFlags2) => {
  NodeFlags2[NodeFlags2["DontInheritTranslation"] = 1] = "DontInheritTranslation";
  NodeFlags2[NodeFlags2["DontInheritRotation"] = 2] = "DontInheritRotation";
  NodeFlags2[NodeFlags2["DontInheritScaling"] = 4] = "DontInheritScaling";
  NodeFlags2[NodeFlags2["Billboarded"] = 8] = "Billboarded";
  NodeFlags2[NodeFlags2["BillboardedLockX"] = 16] = "BillboardedLockX";
  NodeFlags2[NodeFlags2["BillboardedLockY"] = 32] = "BillboardedLockY";
  NodeFlags2[NodeFlags2["BillboardedLockZ"] = 64] = "BillboardedLockZ";
  NodeFlags2[NodeFlags2["CameraAnchored"] = 128] = "CameraAnchored";
  return NodeFlags2;
})(NodeFlags || {});
var NodeType = /* @__PURE__ */ ((NodeType2) => {
  NodeType2[NodeType2["Helper"] = 0] = "Helper";
  NodeType2[NodeType2["Bone"] = 256] = "Bone";
  NodeType2[NodeType2["Light"] = 512] = "Light";
  NodeType2[NodeType2["EventObject"] = 1024] = "EventObject";
  NodeType2[NodeType2["Attachment"] = 2048] = "Attachment";
  NodeType2[NodeType2["ParticleEmitter"] = 4096] = "ParticleEmitter";
  NodeType2[NodeType2["CollisionShape"] = 8192] = "CollisionShape";
  NodeType2[NodeType2["RibbonEmitter"] = 16384] = "RibbonEmitter";
  return NodeType2;
})(NodeType || {});
var ParticleEmitterFlags = /* @__PURE__ */ ((ParticleEmitterFlags2) => {
  ParticleEmitterFlags2[ParticleEmitterFlags2["EmitterUsesMDL"] = 32768] = "EmitterUsesMDL";
  ParticleEmitterFlags2[ParticleEmitterFlags2["EmitterUsesTGA"] = 65536] = "EmitterUsesTGA";
  return ParticleEmitterFlags2;
})(ParticleEmitterFlags || {});
var ParticleEmitter2Flags = /* @__PURE__ */ ((ParticleEmitter2Flags2) => {
  ParticleEmitter2Flags2[ParticleEmitter2Flags2["Unshaded"] = 32768] = "Unshaded";
  ParticleEmitter2Flags2[ParticleEmitter2Flags2["SortPrimsFarZ"] = 65536] = "SortPrimsFarZ";
  ParticleEmitter2Flags2[ParticleEmitter2Flags2["LineEmitter"] = 131072] = "LineEmitter";
  ParticleEmitter2Flags2[ParticleEmitter2Flags2["Unfogged"] = 262144] = "Unfogged";
  ParticleEmitter2Flags2[ParticleEmitter2Flags2["ModelSpace"] = 524288] = "ModelSpace";
  ParticleEmitter2Flags2[ParticleEmitter2Flags2["XYQuad"] = 1048576] = "XYQuad";
  return ParticleEmitter2Flags2;
})(ParticleEmitter2Flags || {});
var ParticleEmitter2FilterMode = /* @__PURE__ */ ((ParticleEmitter2FilterMode2) => {
  ParticleEmitter2FilterMode2[ParticleEmitter2FilterMode2["Blend"] = 0] = "Blend";
  ParticleEmitter2FilterMode2[ParticleEmitter2FilterMode2["Additive"] = 1] = "Additive";
  ParticleEmitter2FilterMode2[ParticleEmitter2FilterMode2["Modulate"] = 2] = "Modulate";
  ParticleEmitter2FilterMode2[ParticleEmitter2FilterMode2["Modulate2x"] = 3] = "Modulate2x";
  ParticleEmitter2FilterMode2[ParticleEmitter2FilterMode2["AlphaKey"] = 4] = "AlphaKey";
  return ParticleEmitter2FilterMode2;
})(ParticleEmitter2FilterMode || {});
var ParticleEmitter2FramesFlags = /* @__PURE__ */ ((ParticleEmitter2FramesFlags2) => {
  ParticleEmitter2FramesFlags2[ParticleEmitter2FramesFlags2["Head"] = 1] = "Head";
  ParticleEmitter2FramesFlags2[ParticleEmitter2FramesFlags2["Tail"] = 2] = "Tail";
  return ParticleEmitter2FramesFlags2;
})(ParticleEmitter2FramesFlags || {});
var LightType = /* @__PURE__ */ ((LightType2) => {
  LightType2[LightType2["Omnidirectional"] = 0] = "Omnidirectional";
  LightType2[LightType2["Directional"] = 1] = "Directional";
  LightType2[LightType2["Ambient"] = 2] = "Ambient";
  return LightType2;
})(LightType || {});

// src/renderer/util.ts
var LAYER_TEXTURE_NAME_MAP = {
  "TextureID": 0,
  "NormalTextureID": 1,
  "ORMTextureID": 2,
  "EmissiveTextureID": 3,
  "TeamColorTextureID": 4,
  "ReflectionsTextureID": 5
};
var LAYER_TEXTURE_ID_MAP = [
  "TextureID",
  "NormalTextureID",
  "ORMTextureID",
  "EmissiveTextureID",
  "TeamColorTextureID",
  "ReflectionsTextureID"
];

// src/mdl/parse.ts
var State = class {
  str;
  pos;
  constructor(str) {
    this.str = str;
    this.pos = 0;
  }
  char() {
    if (this.pos >= this.str.length) {
      throwError(this, "incorrect model data");
    }
    return this.str[this.pos];
  }
};
function throwError(state, str = "") {
  throw new Error(`SyntaxError, near ${state.pos}` + (str ? ", " + str : ""));
}
function parseComment(state) {
  if (state.char() === "/" && state.str[state.pos + 1] === "/") {
    state.pos += 2;
    while (state.pos < state.str.length && state.str[++state.pos] !== "\n") ;
    ++state.pos;
    return true;
  }
  return false;
}
var spaceRE = /\s/i;
function parseSpace(state) {
  while (state.pos < state.str.length && spaceRE.test(state.char())) {
    ++state.pos;
  }
}
var keywordFirstCharRE = /[a-z]/i;
var keywordOtherCharRE = /[a-z0-9]/i;
function parseKeyword(state) {
  if (!keywordFirstCharRE.test(state.char())) {
    return null;
  }
  let keyword2 = state.char();
  ++state.pos;
  while (keywordOtherCharRE.test(state.char())) {
    keyword2 += state.str[state.pos++];
  }
  parseSpace(state);
  return keyword2;
}
function parseSymbol(state, symbol) {
  if (state.char() === symbol) {
    ++state.pos;
    parseSpace(state);
  }
}
function strictParseSymbol(state, symbol) {
  if (state.char() !== symbol) {
    throwError(state, `extected ${symbol}`);
  }
  ++state.pos;
  parseSpace(state);
}
function parseString(state) {
  if (state.char() === '"') {
    const start = ++state.pos;
    while (state.char() !== '"') {
      ++state.pos;
    }
    ++state.pos;
    const res = state.str.substring(start, state.pos - 1);
    parseSpace(state);
    return res;
  }
  return null;
}
var numberFirstCharRE = /[-0-9]/;
var numberOtherCharRE = /[-+.0-9e]/i;
function parseNumber(state) {
  if (numberFirstCharRE.test(state.char())) {
    const start = state.pos;
    ++state.pos;
    while (numberOtherCharRE.test(state.char())) {
      ++state.pos;
    }
    const res = parseFloat(state.str.substring(start, state.pos));
    parseSpace(state);
    return res;
  }
  return null;
}
function parseArray(state, arr, pos) {
  if (state.char() !== "{") {
    return null;
  }
  if (!arr) {
    arr = [];
    pos = 0;
  }
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    const num = parseNumber(state);
    if (num === null) {
      throwError(state, "expected number");
    }
    arr[pos++] = num;
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  return arr;
}
function parseArrayCounted(state, arr, pos) {
  if (state.char() !== "{") {
    return 0;
  }
  const start = pos;
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    const num = parseNumber(state);
    if (num === null) {
      throwError(state, "expected number");
    }
    arr[pos++] = num;
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  return pos - start;
}
function parseArrayOrSingleItem(state, arr) {
  if (state.char() !== "{") {
    arr[0] = parseNumber(state);
    return arr;
  }
  let pos = 0;
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    const num = parseNumber(state);
    if (num === null) {
      throwError(state, "expected number");
    }
    arr[pos++] = num;
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  return arr;
}
function parseObject(state) {
  let prefix = null;
  const obj = {};
  if (state.char() !== "{") {
    prefix = parseString(state);
    if (prefix === null) {
      prefix = parseNumber(state);
    }
    if (prefix === null) {
      throwError(state, "expected string or number");
    }
  }
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    const keyword2 = parseKeyword(state);
    if (!keyword2) {
      throwError(state);
    }
    if (keyword2 === "Interval") {
      const array = new Uint32Array(2);
      obj[keyword2] = parseArray(state, array, 0);
    } else if (keyword2 === "MinimumExtent" || keyword2 === "MaximumExtent") {
      const array = new Float32Array(3);
      obj[keyword2] = parseArray(state, array, 0);
    } else {
      obj[keyword2] = parseArray(state) || parseString(state);
      if (obj[keyword2] === null) {
        obj[keyword2] = parseNumber(state);
      }
    }
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  return [prefix, obj];
}
function parseVersion(state, model) {
  const [_unused, obj] = parseObject(state);
  if (obj.FormatVersion) {
    model.Version = obj.FormatVersion;
  }
}
function parseModelInfo(state, model) {
  const [name, obj] = parseObject(state);
  model.Info = obj;
  model.Info.Name = name;
}
function parseSequences(state, model) {
  parseNumber(state);
  strictParseSymbol(state, "{");
  const res = [];
  while (state.char() !== "}") {
    parseKeyword(state);
    const [name, obj] = parseObject(state);
    obj.Name = name;
    obj.NonLooping = "NonLooping" in obj;
    obj.MoveSpeed = obj.MoveSpeed || 0;
    obj.Rarity = obj.Rarity || 0;
    res.push(obj);
  }
  strictParseSymbol(state, "}");
  model.Sequences = res;
}
function parseTextures(state, model) {
  const res = [];
  parseNumber(state);
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    parseKeyword(state);
    const [_unused, obj] = parseObject(state);
    obj.Flags = 0;
    if ("WrapWidth" in obj) {
      obj.Flags += 1 /* WrapWidth */;
      delete obj.WrapWidth;
    }
    if ("WrapHeight" in obj) {
      obj.Flags += 2 /* WrapHeight */;
      delete obj.WrapHeight;
    }
    res.push(obj);
  }
  strictParseSymbol(state, "}");
  model.Textures = res;
}
var animVectorSize = {
  [0 /* INT1 */]: 1,
  [1 /* FLOAT1 */]: 1,
  [2 /* FLOAT3 */]: 3,
  [3 /* FLOAT4 */]: 4
};
function parseAnimKeyframe(state, frame, type, lineType) {
  const res = {
    Frame: frame,
    Vector: null
  };
  const Vector = type === 0 /* INT1 */ ? Int32Array : Float32Array;
  const itemCount = animVectorSize[type];
  res.Vector = parseArrayOrSingleItem(state, new Vector(itemCount));
  strictParseSymbol(state, ",");
  if (lineType === 2 /* Hermite */ || lineType === 3 /* Bezier */) {
    parseKeyword(state);
    res.InTan = parseArrayOrSingleItem(state, new Vector(itemCount));
    strictParseSymbol(state, ",");
    parseKeyword(state);
    res.OutTan = parseArrayOrSingleItem(state, new Vector(itemCount));
    strictParseSymbol(state, ",");
  }
  return res;
}
function parseAnimVector(state, type) {
  const animVector = {
    LineType: 0 /* DontInterp */,
    GlobalSeqId: null,
    Keys: []
  };
  parseNumber(state);
  strictParseSymbol(state, "{");
  const lineType = parseKeyword(state);
  if (lineType === "DontInterp" || lineType === "Linear" || lineType === "Hermite" || lineType === "Bezier") {
    animVector.LineType = LineType[lineType];
  }
  strictParseSymbol(state, ",");
  while (state.char() !== "}") {
    const keyword2 = parseKeyword(state);
    if (keyword2 === "GlobalSeqId") {
      animVector[keyword2] = parseNumber(state);
      strictParseSymbol(state, ",");
    } else {
      const frame = parseNumber(state);
      if (frame === null) {
        throwError(state, "expected frame number or GlobalSeqId");
      }
      strictParseSymbol(state, ":");
      animVector.Keys.push(parseAnimKeyframe(state, frame, type, animVector.LineType));
    }
  }
  strictParseSymbol(state, "}");
  return animVector;
}
function parseLayer(state, model) {
  const res = {
    Alpha: null,
    TVertexAnimId: null,
    Shading: 0,
    CoordId: 0
  };
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    let keyword2 = parseKeyword(state);
    let isStatic = false;
    if (!keyword2) {
      throwError(state);
    }
    if (keyword2 === "static") {
      isStatic = true;
      keyword2 = parseKeyword(state);
    }
    if (!isStatic && (keyword2 === "TextureID" || model.Version >= 1100 && keyword2 in LAYER_TEXTURE_NAME_MAP)) {
      res[keyword2] = parseAnimVector(state, 0 /* INT1 */);
    } else if (!isStatic && keyword2 === "Alpha") {
      res[keyword2] = parseAnimVector(state, 1 /* FLOAT1 */);
    } else if (keyword2 === "Unshaded" || keyword2 === "SphereEnvMap" || keyword2 === "TwoSided" || keyword2 === "Unfogged" || keyword2 === "NoDepthTest" || keyword2 === "NoDepthSet") {
      res.Shading |= LayerShading[keyword2];
    } else if (keyword2 === "FilterMode") {
      const val = parseKeyword(state);
      if (val === "None" || val === "Transparent" || val === "Blend" || val === "Additive" || val === "AddAlpha" || val === "Modulate" || val === "Modulate2x") {
        res.FilterMode = FilterMode[val];
      }
    } else if (keyword2 === "TVertexAnimId") {
      res.TVertexAnimId = parseNumber(state);
    } else if (model.Version >= 900 && keyword2 === "EmissiveGain") {
      if (isStatic) {
        res[keyword2] = parseNumber(state);
      } else {
        res[keyword2] = parseAnimVector(state, 1 /* FLOAT1 */);
      }
    } else if (model.Version >= 1e3 && keyword2 === "FresnelColor") {
      if (isStatic) {
        const array = new Float32Array(3);
        res[keyword2] = parseArray(state, array, 0);
      } else {
        res[keyword2] = parseAnimVector(state, 2 /* FLOAT3 */);
      }
    } else if (model.Version >= 1e3 && (keyword2 === "FresnelOpacity" || keyword2 === "FresnelTeamColor")) {
      if (isStatic) {
        res[keyword2] = parseNumber(state);
      } else {
        res[keyword2] = parseAnimVector(state, 1 /* FLOAT1 */);
      }
    } else {
      let val = parseNumber(state);
      if (val === null) {
        val = parseKeyword(state);
      }
      res[keyword2] = val;
    }
    parseSymbol(state, ",");
    parseComment(state);
    parseSpace(state);
  }
  strictParseSymbol(state, "}");
  return res;
}
function parseMaterials(state, model) {
  const res = [];
  parseNumber(state);
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    const obj = {
      RenderMode: 0,
      Layers: []
    };
    parseKeyword(state);
    strictParseSymbol(state, "{");
    while (state.char() !== "}") {
      const keyword2 = parseKeyword(state);
      if (!keyword2) {
        throwError(state);
      }
      if (keyword2 === "Layer") {
        obj.Layers.push(parseLayer(state, model));
      } else if (keyword2 === "PriorityPlane" || keyword2 === "RenderMode") {
        obj[keyword2] = parseNumber(state);
      } else if (keyword2 === "ConstantColor" || keyword2 === "SortPrimsFarZ" || keyword2 === "FullResolution") {
        obj.RenderMode |= MaterialRenderMode[keyword2];
      } else if (model.Version >= 900 && model.Version <= 1100 && keyword2 === "Shader") {
        obj[keyword2] = parseString(state);
      } else {
        throw new Error("Unknown material property " + keyword2);
      }
      parseSymbol(state, ",");
    }
    strictParseSymbol(state, "}");
    res.push(obj);
  }
  strictParseSymbol(state, "}");
  model.Materials = res;
}
function parseGeosetPart(state, countPerObj, type) {
  const count = parseNumber(state);
  const arr = new (type === 1 /* FLOAT */ ? Float32Array : Uint8Array)(count * countPerObj);
  strictParseSymbol(state, "{");
  for (let index = 0; index < count; ++index) {
    parseArray(state, arr, index * countPerObj);
    strictParseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  return arr;
}
function parseGeoset(state, model) {
  const res = {
    Vertices: null,
    Normals: null,
    TVertices: [],
    VertexGroup: new Uint8Array(0),
    Faces: null,
    Groups: null,
    TotalGroupsCount: null,
    MinimumExtent: null,
    MaximumExtent: null,
    BoundsRadius: 0,
    Anims: [],
    MaterialID: null,
    SelectionGroup: null,
    Unselectable: false
  };
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    const keyword2 = parseKeyword(state);
    if (!keyword2) {
      throwError(state);
    }
    if (keyword2 === "Vertices" || keyword2 === "Normals" || keyword2 === "TVertices") {
      let countPerObj = 3;
      if (keyword2 === "TVertices") {
        countPerObj = 2;
      }
      const arr = parseGeosetPart(state, countPerObj, 1 /* FLOAT */);
      if (keyword2 === "TVertices") {
        res.TVertices.push(arr);
      } else {
        res[keyword2] = arr;
      }
    } else if (keyword2 === "VertexGroup") {
      res[keyword2] = new Uint8Array(res.Vertices.length / 3);
      parseArray(state, res[keyword2], 0);
    } else if (keyword2 === "Faces") {
      const groupCount = parseNumber(state);
      const indexCount = parseNumber(state);
      let pos = 0;
      res.Faces = new Uint16Array(indexCount);
      strictParseSymbol(state, "{");
      const keyword3 = parseKeyword(state);
      if (keyword3 !== "Triangles") {
        throwError(state, "unexpected faces type");
      }
      strictParseSymbol(state, "{");
      for (let g = 0; g < groupCount; ++g) {
        const count = parseArrayCounted(state, res.Faces, pos);
        if (!count) {
          throwError(state, "expected array");
        }
        pos += count;
        parseSymbol(state, ",");
      }
      if (pos !== indexCount || indexCount % 3 !== 0) {
        throwError(state, "mismatched faces array");
      }
      strictParseSymbol(state, "}");
      strictParseSymbol(state, "}");
    } else if (keyword2 === "Groups") {
      const groups = [];
      parseNumber(state);
      res.TotalGroupsCount = parseNumber(state);
      strictParseSymbol(state, "{");
      while (state.char() !== "}") {
        parseKeyword(state);
        groups.push(parseArray(state));
        parseSymbol(state, ",");
      }
      strictParseSymbol(state, "}");
      res.Groups = groups;
    } else if (keyword2 === "MinimumExtent" || keyword2 === "MaximumExtent") {
      const arr = new Float32Array(3);
      res[keyword2] = parseArray(state, arr, 0);
      strictParseSymbol(state, ",");
    } else if (keyword2 === "BoundsRadius" || keyword2 === "MaterialID" || keyword2 === "SelectionGroup") {
      res[keyword2] = parseNumber(state);
      strictParseSymbol(state, ",");
    } else if (keyword2 === "Anim") {
      const [_unused, obj] = parseObject(state);
      if (obj.Alpha === void 0) {
        obj.Alpha = 1;
      }
      res.Anims.push(obj);
    } else if (keyword2 === "Unselectable") {
      res.Unselectable = true;
      strictParseSymbol(state, ",");
    } else if (model.Version >= 900) {
      if (keyword2 === "LevelOfDetail") {
        res.LevelOfDetail = parseNumber(state);
        strictParseSymbol(state, ",");
      } else if (keyword2 === "Name") {
        res.Name = parseString(state);
        strictParseSymbol(state, ",");
      } else if (keyword2 === "Tangents") {
        res.Tangents = parseGeosetPart(state, 4, 1 /* FLOAT */);
      } else if (keyword2 === "SkinWeights") {
        res.SkinWeights = parseGeosetPart(state, 8, 0 /* INT */);
      }
    }
  }
  strictParseSymbol(state, "}");
  model.Geosets.push(res);
}
function parseGeosetAnim(state, model) {
  const res = {
    GeosetId: -1,
    Alpha: 1,
    Color: null,
    Flags: 0
  };
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    let keyword2 = parseKeyword(state);
    let isStatic = false;
    if (!keyword2) {
      throwError(state);
    }
    if (keyword2 === "static") {
      isStatic = true;
      keyword2 = parseKeyword(state);
    }
    if (keyword2 === "Alpha") {
      if (isStatic) {
        res.Alpha = parseNumber(state);
      } else {
        res.Alpha = parseAnimVector(state, 1 /* FLOAT1 */);
      }
    } else if (keyword2 === "Color") {
      if (isStatic) {
        const array = new Float32Array(3);
        res.Color = parseArray(state, array, 0);
        res.Color.reverse();
      } else {
        res.Color = parseAnimVector(state, 2 /* FLOAT3 */);
        for (const key of res.Color.Keys) {
          key.Vector.reverse();
          if (key.InTan) {
            key.InTan.reverse();
            key.OutTan.reverse();
          }
        }
      }
    } else if (keyword2 === "DropShadow") {
      res.Flags |= GeosetAnimFlags[keyword2];
    } else {
      res[keyword2] = parseNumber(state);
    }
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  model.GeosetAnims.push(res);
}
function parseNode(state, type, model) {
  const name = parseString(state);
  const node = {
    Name: name,
    ObjectId: null,
    Parent: null,
    PivotPoint: null,
    Flags: NodeType[type]
  };
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    const keyword2 = parseKeyword(state);
    if (!keyword2) {
      throwError(state);
    }
    if (keyword2 === "Translation" || keyword2 === "Rotation" || keyword2 === "Scaling" || keyword2 === "Visibility") {
      let vectorType = 2 /* FLOAT3 */;
      if (keyword2 === "Rotation") {
        vectorType = 3 /* FLOAT4 */;
      } else if (keyword2 === "Visibility") {
        vectorType = 1 /* FLOAT1 */;
      }
      node[keyword2] = parseAnimVector(state, vectorType);
    } else if (keyword2 === "BillboardedLockZ" || keyword2 === "BillboardedLockY" || keyword2 === "BillboardedLockX" || keyword2 === "Billboarded" || keyword2 === "CameraAnchored") {
      node.Flags |= NodeFlags[keyword2];
    } else if (keyword2 === "DontInherit") {
      strictParseSymbol(state, "{");
      const val = parseKeyword(state);
      if (val === "Translation") {
        node.Flags |= 1 /* DontInheritTranslation */;
      } else if (val === "Rotation") {
        node.Flags |= 2 /* DontInheritRotation */;
      } else if (val === "Scaling") {
        node.Flags |= 4 /* DontInheritScaling */;
      }
      strictParseSymbol(state, "}");
    } else if (keyword2 === "Path") {
      node[keyword2] = parseString(state);
    } else {
      let val = parseKeyword(state) || parseNumber(state);
      if (keyword2 === "GeosetId" && val === "Multiple" || keyword2 === "GeosetAnimId" && val === "None") {
        val = null;
      }
      node[keyword2] = val;
    }
    parseSymbol(state, ",");
    parseComment(state);
    parseSpace(state);
  }
  strictParseSymbol(state, "}");
  model.Nodes[node.ObjectId] = node;
  return node;
}
function parseBone(state, model) {
  const node = parseNode(state, "Bone", model);
  model.Bones.push(node);
}
function parseHelper(state, model) {
  const node = parseNode(state, "Helper", model);
  model.Helpers.push(node);
}
function parseAttachment(state, model) {
  const node = parseNode(state, "Attachment", model);
  model.Attachments.push(node);
}
function parsePivotPoints(state, model) {
  const count = parseNumber(state);
  const res = [];
  strictParseSymbol(state, "{");
  for (let i = 0; i < count; ++i) {
    res.push(parseArray(state, new Float32Array(3), 0));
    strictParseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  model.PivotPoints = res;
}
function parseEventObject(state, model) {
  const name = parseString(state);
  const res = {
    Name: name,
    ObjectId: null,
    Parent: null,
    PivotPoint: null,
    EventTrack: null,
    Flags: 1024 /* EventObject */
  };
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    const keyword2 = parseKeyword(state);
    if (!keyword2) {
      throwError(state);
    }
    if (keyword2 === "EventTrack") {
      const count = parseNumber(state);
      res.EventTrack = parseArray(state, new Uint32Array(count), 0);
    } else if (keyword2 === "Translation" || keyword2 === "Rotation" || keyword2 === "Scaling") {
      const type = keyword2 === "Rotation" ? 3 /* FLOAT4 */ : 2 /* FLOAT3 */;
      res[keyword2] = parseAnimVector(state, type);
    } else {
      res[keyword2] = parseNumber(state);
    }
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  model.EventObjects.push(res);
  model.Nodes[res.ObjectId] = res;
}
function parseCollisionShape(state, model) {
  const name = parseString(state);
  const res = {
    Name: name,
    ObjectId: null,
    Parent: null,
    PivotPoint: null,
    Shape: 0 /* Box */,
    Vertices: null,
    Flags: 8192 /* CollisionShape */
  };
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    const keyword2 = parseKeyword(state);
    if (!keyword2) {
      throwError(state);
    }
    if (keyword2 === "Sphere") {
      res.Shape = 2 /* Sphere */;
    } else if (keyword2 === "Box") {
      res.Shape = 0 /* Box */;
    } else if (keyword2 === "Vertices") {
      const count = parseNumber(state);
      const vertices = new Float32Array(count * 3);
      strictParseSymbol(state, "{");
      for (let i = 0; i < count; ++i) {
        parseArray(state, vertices, i * 3);
        strictParseSymbol(state, ",");
      }
      strictParseSymbol(state, "}");
      res.Vertices = vertices;
    } else if (keyword2 === "Translation" || keyword2 === "Rotation" || keyword2 === "Scaling") {
      const type = keyword2 === "Rotation" ? 3 /* FLOAT4 */ : 2 /* FLOAT3 */;
      res[keyword2] = parseAnimVector(state, type);
    } else {
      res[keyword2] = parseNumber(state);
    }
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  model.CollisionShapes.push(res);
  model.Nodes[res.ObjectId] = res;
}
function parseGlobalSequences(state, model) {
  const res = [];
  const count = parseNumber(state);
  strictParseSymbol(state, "{");
  for (let i = 0; i < count; ++i) {
    const keyword2 = parseKeyword(state);
    if (keyword2 === "Duration") {
      res.push(parseNumber(state));
    }
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  model.GlobalSequences = res;
}
function parseUnknownBlock(state) {
  let opened;
  while (state.char() !== void 0 && state.char() !== "{") {
    ++state.pos;
  }
  opened = 1;
  ++state.pos;
  while (state.char() !== void 0 && opened > 0) {
    if (state.char() === "{") {
      ++opened;
    } else if (state.char() === "}") {
      --opened;
    }
    ++state.pos;
  }
  parseSpace(state);
}
function parseParticleEmitter(state, model) {
  const res = {
    ObjectId: null,
    Parent: null,
    Name: null,
    Flags: 0
  };
  res.Name = parseString(state);
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    let keyword2 = parseKeyword(state);
    let isStatic = false;
    if (!keyword2) {
      throwError(state);
    }
    if (keyword2 === "static") {
      isStatic = true;
      keyword2 = parseKeyword(state);
    }
    if (keyword2 === "ObjectId" || keyword2 === "Parent") {
      res[keyword2] = parseNumber(state);
    } else if (keyword2 === "EmitterUsesMDL" || keyword2 === "EmitterUsesTGA") {
      res.Flags |= ParticleEmitterFlags[keyword2];
    } else if (!isStatic && (keyword2 === "Visibility" || keyword2 === "Translation" || keyword2 === "Rotation" || keyword2 === "Scaling" || keyword2 === "EmissionRate" || keyword2 === "Gravity" || keyword2 === "Longitude" || keyword2 === "Latitude")) {
      let type = 2 /* FLOAT3 */;
      if (keyword2 === "Visibility" || keyword2 === "EmissionRate" || keyword2 === "Gravity" || keyword2 === "Longitude" || keyword2 === "Latitude") {
        type = 1 /* FLOAT1 */;
      } else if (keyword2 === "Rotation") {
        type = 3 /* FLOAT4 */;
      }
      res[keyword2] = parseAnimVector(state, type);
    } else if (keyword2 === "Particle") {
      strictParseSymbol(state, "{");
      while (state.char() !== "}") {
        let keyword22 = parseKeyword(state);
        let isStatic2 = false;
        if (keyword22 === "static") {
          isStatic2 = true;
          keyword22 = parseKeyword(state);
        }
        if (!isStatic2 && (keyword22 === "LifeSpan" || keyword22 === "InitVelocity")) {
          res[keyword22] = parseAnimVector(state, 1 /* FLOAT1 */);
        } else if (keyword22 === "LifeSpan" || keyword22 === "InitVelocity") {
          res[keyword22] = parseNumber(state);
        } else if (keyword22 === "Path") {
          res.Path = parseString(state);
        }
        parseSymbol(state, ",");
      }
      strictParseSymbol(state, "}");
    } else {
      res[keyword2] = parseNumber(state);
    }
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  model.ParticleEmitters.push(res);
}
function parseParticleEmitter2(state, model) {
  const name = parseString(state);
  const res = {
    Name: name,
    ObjectId: null,
    Parent: null,
    PivotPoint: null,
    Flags: 4096 /* ParticleEmitter */,
    FrameFlags: 0
  };
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    let keyword2 = parseKeyword(state);
    let isStatic = false;
    if (!keyword2) {
      throwError(state);
    }
    if (keyword2 === "static") {
      isStatic = true;
      keyword2 = parseKeyword(state);
    }
    if (!isStatic && (keyword2 === "Speed" || keyword2 === "Latitude" || keyword2 === "Visibility" || keyword2 === "EmissionRate" || keyword2 === "Width" || keyword2 === "Length" || keyword2 === "Translation" || keyword2 === "Rotation" || keyword2 === "Scaling" || keyword2 === "Gravity" || keyword2 === "Variation")) {
      let type = 2 /* FLOAT3 */;
      switch (keyword2) {
        case "Rotation":
          type = 3 /* FLOAT4 */;
          break;
        case "Speed":
        case "Latitude":
        case "Visibility":
        case "EmissionRate":
        case "Width":
        case "Length":
        case "Gravity":
        case "Variation":
          type = 1 /* FLOAT1 */;
          break;
      }
      res[keyword2] = parseAnimVector(state, type);
    } else if (keyword2 === "Variation" || keyword2 === "Gravity" || keyword2 === "ReplaceableId" || keyword2 === "PriorityPlane") {
      res[keyword2] = parseNumber(state);
    } else if (keyword2 === "SortPrimsFarZ" || keyword2 === "Unshaded" || keyword2 === "LineEmitter" || keyword2 === "Unfogged" || keyword2 === "ModelSpace" || keyword2 === "XYQuad") {
      res.Flags |= ParticleEmitter2Flags[keyword2];
    } else if (keyword2 === "Both") {
      res.FrameFlags |= 1 /* Head */ | 2 /* Tail */;
    } else if (keyword2 === "Head" || keyword2 === "Tail") {
      res.FrameFlags |= ParticleEmitter2FramesFlags[keyword2];
    } else if (keyword2 === "Squirt") {
      res[keyword2] = true;
    } else if (keyword2 === "DontInherit") {
      strictParseSymbol(state, "{");
      const val = parseKeyword(state);
      if (val === "Translation") {
        res.Flags |= 1 /* DontInheritTranslation */;
      } else if (val === "Rotation") {
        res.Flags |= 2 /* DontInheritRotation */;
      } else if (val === "Scaling") {
        res.Flags |= 4 /* DontInheritScaling */;
      }
      strictParseSymbol(state, "}");
    } else if (keyword2 === "SegmentColor") {
      const colors = [];
      strictParseSymbol(state, "{");
      while (state.char() !== "}") {
        parseKeyword(state);
        const colorArr = new Float32Array(3);
        parseArray(state, colorArr, 0);
        const temp = colorArr[0];
        colorArr[0] = colorArr[2];
        colorArr[2] = temp;
        colors.push(colorArr);
        parseSymbol(state, ",");
      }
      strictParseSymbol(state, "}");
      res.SegmentColor = colors;
    } else if (keyword2 === "Alpha") {
      res.Alpha = new Uint8Array(3);
      parseArray(state, res.Alpha, 0);
    } else if (keyword2 === "ParticleScaling") {
      res[keyword2] = new Float32Array(3);
      parseArray(state, res[keyword2], 0);
    } else if (keyword2 === "LifeSpanUVAnim" || keyword2 === "DecayUVAnim" || keyword2 === "TailUVAnim" || keyword2 === "TailDecayUVAnim") {
      res[keyword2] = new Uint32Array(3);
      parseArray(state, res[keyword2], 0);
    } else if (keyword2 === "Transparent" || keyword2 === "Blend" || keyword2 === "Additive" || keyword2 === "AlphaKey" || keyword2 === "Modulate" || keyword2 === "Modulate2x") {
      res.FilterMode = ParticleEmitter2FilterMode[keyword2];
    } else {
      res[keyword2] = parseNumber(state);
    }
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  model.ParticleEmitters2.push(res);
  model.Nodes[res.ObjectId] = res;
}
function parseCamera(state, model) {
  const res = {
    Name: null,
    Position: null,
    FieldOfView: 0,
    NearClip: 0,
    FarClip: 0,
    TargetPosition: null
  };
  res.Name = parseString(state);
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    const keyword2 = parseKeyword(state);
    if (!keyword2) {
      throwError(state);
    }
    if (keyword2 === "Position") {
      res.Position = new Float32Array(3);
      parseArray(state, res.Position, 0);
    } else if (keyword2 === "FieldOfView" || keyword2 === "NearClip" || keyword2 === "FarClip") {
      res[keyword2] = parseNumber(state);
    } else if (keyword2 === "Target") {
      strictParseSymbol(state, "{");
      while (state.char() !== "}") {
        const keyword22 = parseKeyword(state);
        if (keyword22 === "Position") {
          res.TargetPosition = new Float32Array(3);
          parseArray(state, res.TargetPosition, 0);
        } else if (keyword22 === "Translation") {
          res.TargetTranslation = parseAnimVector(state, 2 /* FLOAT3 */);
        }
        parseSymbol(state, ",");
      }
      strictParseSymbol(state, "}");
    } else if (keyword2 === "Translation" || keyword2 === "Rotation") {
      res[keyword2] = parseAnimVector(
        state,
        keyword2 === "Rotation" ? 1 /* FLOAT1 */ : 2 /* FLOAT3 */
      );
    }
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  model.Cameras.push(res);
}
function parseLight(state, model) {
  const name = parseString(state);
  const res = {
    Name: name,
    ObjectId: null,
    Parent: null,
    PivotPoint: null,
    Flags: 512 /* Light */,
    LightType: 0
  };
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    let keyword2 = parseKeyword(state);
    let isStatic = false;
    if (!keyword2) {
      throwError(state);
    }
    if (keyword2 === "static") {
      isStatic = true;
      keyword2 = parseKeyword(state);
    }
    if (!isStatic && (keyword2 === "Visibility" || keyword2 === "Color" || keyword2 === "Intensity" || keyword2 === "AmbIntensity" || keyword2 === "AmbColor" || keyword2 === "Translation" || keyword2 === "Rotation" || keyword2 === "Scaling" || keyword2 === "AttenuationStart" || keyword2 === "AttenuationEnd")) {
      let type = 2 /* FLOAT3 */;
      switch (keyword2) {
        case "Rotation":
          type = 3 /* FLOAT4 */;
          break;
        case "Visibility":
        case "Intensity":
        case "AmbIntensity":
        case "AttenuationStart":
        case "AttenuationEnd":
          type = 1 /* FLOAT1 */;
          break;
      }
      res[keyword2] = parseAnimVector(state, type);
      if (keyword2 === "Color" || keyword2 === "AmbColor") {
        for (const key of res[keyword2].Keys) {
          key.Vector.reverse();
          if (key.InTan) {
            key.InTan.reverse();
            key.OutTan.reverse();
          }
        }
      }
    } else if (keyword2 === "Omnidirectional" || keyword2 === "Directional" || keyword2 === "Ambient") {
      res.LightType = LightType[keyword2];
    } else if (keyword2 === "Color" || keyword2 === "AmbColor") {
      const color = new Float32Array(3);
      parseArray(state, color, 0);
      const temp = color[0];
      color[0] = color[2];
      color[2] = temp;
      res[keyword2] = color;
    } else {
      res[keyword2] = parseNumber(state);
    }
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  model.Lights.push(res);
  model.Nodes[res.ObjectId] = res;
}
function parseTextureAnims(state, model) {
  const res = [];
  parseNumber(state);
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    const obj = {};
    parseKeyword(state);
    strictParseSymbol(state, "{");
    while (state.char() !== "}") {
      const keyword2 = parseKeyword(state);
      if (!keyword2) {
        throwError(state);
      }
      if (keyword2 === "Translation" || keyword2 === "Rotation" || keyword2 === "Scaling") {
        const type = keyword2 === "Rotation" ? 3 /* FLOAT4 */ : 2 /* FLOAT3 */;
        obj[keyword2] = parseAnimVector(state, type);
      } else {
        throw new Error("Unknown texture anim property " + keyword2);
      }
      parseSymbol(state, ",");
    }
    strictParseSymbol(state, "}");
    res.push(obj);
  }
  strictParseSymbol(state, "}");
  model.TextureAnims = res;
}
function parseRibbonEmitter(state, model) {
  const name = parseString(state);
  const res = {
    Name: name,
    ObjectId: null,
    Parent: null,
    PivotPoint: null,
    Flags: 16384 /* RibbonEmitter */,
    HeightAbove: null,
    HeightBelow: null,
    Alpha: null,
    Color: null,
    LifeSpan: null,
    TextureSlot: null,
    EmissionRate: null,
    Rows: null,
    Columns: null,
    MaterialID: 0,
    Gravity: null,
    Visibility: null
  };
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    let keyword2 = parseKeyword(state);
    let isStatic = false;
    if (!keyword2) {
      throwError(state);
    }
    if (keyword2 === "static") {
      isStatic = true;
      keyword2 = parseKeyword(state);
    }
    if (!isStatic && (keyword2 === "Visibility" || keyword2 === "HeightAbove" || keyword2 === "HeightBelow" || keyword2 === "Translation" || keyword2 === "Rotation" || keyword2 === "Scaling" || keyword2 === "Alpha" || keyword2 === "TextureSlot")) {
      let type = 2 /* FLOAT3 */;
      switch (keyword2) {
        case "Rotation":
          type = 3 /* FLOAT4 */;
          break;
        case "Visibility":
        case "HeightAbove":
        case "HeightBelow":
        case "Alpha":
          type = 1 /* FLOAT1 */;
          break;
        case "TextureSlot":
          type = 0 /* INT1 */;
          break;
      }
      res[keyword2] = parseAnimVector(state, type);
    } else if (keyword2 === "Color") {
      const color = new Float32Array(3);
      parseArray(state, color, 0);
      const temp = color[0];
      color[0] = color[2];
      color[2] = temp;
      res[keyword2] = color;
    } else {
      res[keyword2] = parseNumber(state);
    }
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  model.RibbonEmitters.push(res);
  model.Nodes[res.ObjectId] = res;
}
function parseFaceFX(state, model) {
  if (model.Version < 900) {
    throwError(state, "Unexpected model chunk FaceFX");
  }
  const name = parseString(state);
  const res = {
    Name: name,
    Path: ""
  };
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    const keyword2 = parseKeyword(state);
    if (!keyword2) {
      throwError(state);
    }
    if (keyword2 === "Path") {
      res.Path = parseString(state);
    }
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  model.FaceFX = model.FaceFX || [];
  model.FaceFX.push(res);
}
function parseBindPose(state, model) {
  if (model.Version < 900) {
    throwError(state, "Unexpected model chunk BindPose");
  }
  const res = {
    Matrices: []
  };
  strictParseSymbol(state, "{");
  parseKeyword(state);
  const count = parseNumber(state);
  strictParseSymbol(state, "{");
  for (let i = 0; i < count; ++i) {
    const matrix = new Float32Array(12);
    parseArray(state, matrix, 0);
    parseSymbol(state, ",");
    res.Matrices.push(matrix);
  }
  strictParseSymbol(state, "}");
  strictParseSymbol(state, "}");
  model.BindPoses = model.BindPoses || [];
  model.BindPoses.push(res);
}
function parseParticleEmitterPopcorn(state, model) {
  if (model.Version < 900) {
    throwError(state, "Unexpected model chunk ParticleEmitterPopcorn");
  }
  const name = parseString(state);
  const res = {
    Name: name,
    ObjectId: null,
    Parent: null,
    PivotPoint: null,
    Flags: 4096 /* ParticleEmitter */
  };
  strictParseSymbol(state, "{");
  while (state.char() !== "}") {
    let keyword2 = parseKeyword(state);
    let isStatic = false;
    if (!keyword2) {
      throwError(state);
    }
    if (keyword2 === "static") {
      isStatic = true;
      keyword2 = parseKeyword(state);
    }
    if (!isStatic && (keyword2 === "LifeSpan" || keyword2 === "EmissionRate" || keyword2 === "Speed" || keyword2 === "Color" || keyword2 === "Alpha" || keyword2 === "Visibility" || keyword2 === "Rotation" || keyword2 === "Scaling" || keyword2 === "Translation")) {
      let type = 2 /* FLOAT3 */;
      switch (keyword2) {
        case "LifeSpan":
        case "EmissionRate":
        case "Speed":
        case "Alpha":
        case "Visibility":
          type = 1 /* FLOAT1 */;
          break;
      }
      res[keyword2] = parseAnimVector(state, type);
    } else if (keyword2 === "LifeSpan" || keyword2 === "EmissionRate" || keyword2 === "Speed" || keyword2 === "Alpha") {
      res[keyword2] = parseNumber(state);
    } else if (keyword2 === "Color") {
      const array = new Float32Array(3);
      res[keyword2] = parseArray(state, array, 0);
    } else if (keyword2 === "ReplaceableId") {
      res[keyword2] = parseNumber(state);
    } else if (keyword2 === "Path" || keyword2 === "AnimVisibilityGuide") {
      res[keyword2] = parseString(state);
    } else if (keyword2 === "Unshaded" || keyword2 === "SortPrimsFarZ" || keyword2 === "Unfogged") {
      if (keyword2 === "Unshaded") {
        res.Flags |= 32768 /* Unshaded */;
      } else if (keyword2 === "Unfogged") {
        res.Flags |= 262144 /* Unfogged */;
      } else if (keyword2 === "SortPrimsFarZ") {
        res.Flags |= 65536 /* SortPrimsFarZ */;
      }
    } else {
      res[keyword2] = parseNumber(state);
    }
    parseSymbol(state, ",");
  }
  strictParseSymbol(state, "}");
  model.ParticleEmitterPopcorns = model.ParticleEmitterPopcorns || [];
  model.ParticleEmitterPopcorns.push(res);
  model.Nodes[res.ObjectId] = res;
}
var parsers = {
  Version: parseVersion,
  Model: parseModelInfo,
  Sequences: parseSequences,
  Textures: parseTextures,
  Materials: parseMaterials,
  Geoset: parseGeoset,
  GeosetAnim: parseGeosetAnim,
  Bone: parseBone,
  Helper: parseHelper,
  Attachment: parseAttachment,
  PivotPoints: parsePivotPoints,
  EventObject: parseEventObject,
  CollisionShape: parseCollisionShape,
  GlobalSequences: parseGlobalSequences,
  ParticleEmitter: parseParticleEmitter,
  ParticleEmitter2: parseParticleEmitter2,
  Camera: parseCamera,
  Light: parseLight,
  TextureAnims: parseTextureAnims,
  RibbonEmitter: parseRibbonEmitter,
  FaceFX: parseFaceFX,
  BindPose: parseBindPose,
  ParticleEmitterPopcorn: parseParticleEmitterPopcorn
};
function parse(str) {
  const state = new State(str);
  const model = {
    // default
    Version: 800,
    Info: {
      Name: "",
      MinimumExtent: null,
      MaximumExtent: null,
      BoundsRadius: 0,
      BlendTime: 150
    },
    Sequences: [],
    GlobalSequences: [],
    Textures: [],
    Materials: [],
    TextureAnims: [],
    Geosets: [],
    GeosetAnims: [],
    Bones: [],
    Helpers: [],
    Attachments: [],
    EventObjects: [],
    ParticleEmitters: [],
    ParticleEmitters2: [],
    Cameras: [],
    Lights: [],
    RibbonEmitters: [],
    CollisionShapes: [],
    PivotPoints: [],
    Nodes: []
  };
  while (state.pos < state.str.length) {
    while (parseComment(state)) ;
    const keyword2 = parseKeyword(state);
    if (keyword2) {
      if (keyword2 in parsers) {
        parsers[keyword2](state, model);
      } else {
        parseUnknownBlock(state);
      }
    } else {
      break;
    }
  }
  for (let i = 0; i < model.Nodes.length; ++i) {
    if (model.PivotPoints[i]) {
      model.Nodes[i].PivotPoint = model.PivotPoints[i];
    }
  }
  return model;
}

// src/mdl/generate.ts
var FLOAT_PRESICION = 6;
var EPSILON = 1e-6;
function isNotEmptyVec3(vec, val = 0) {
  return Math.abs(vec[0] - val) > EPSILON || Math.abs(vec[1] - val) > EPSILON || Math.abs(vec[2] - val) > EPSILON;
}
function generateTab(tabSize = 1) {
  if (tabSize === 0) {
    return "";
  }
  let res = "	";
  for (let i = 1; i < tabSize; ++i) {
    res += "	";
  }
  return res;
}
function generateWrappedString(val) {
  return `"${val}"`;
}
function generateWrappedStringOrNumber(val) {
  if (typeof val === "number") {
    return String(val);
  }
  return generateWrappedString(val);
}
function generateBlockStart(blockName, subInfo = null, tabSize = 0) {
  return generateTab(tabSize) + blockName + " " + (subInfo !== null ? generateWrappedStringOrNumber(subInfo) + " " : "") + "{\n";
}
function generateBlockEnd(tabSize = 0) {
  return generateTab(tabSize) + "}\n";
}
var trailingZeroRegExp = /(\..+?)0+$/;
var trailingZeroRegExp2 = /\.0+$/;
var negativeZeroRegExp = /^-0$/;
function generateNumber(val) {
  return val.toFixed(FLOAT_PRESICION).replace(trailingZeroRegExp, "$1").replace(trailingZeroRegExp2, "").replace(negativeZeroRegExp, "0");
}
function generateArray(arr, reverse = false) {
  let middle = "";
  if (reverse) {
    for (let i = arr.length - 1; i >= 0; --i) {
      if (i < arr.length - 1) {
        middle += ", ";
      }
      middle += generateNumber(arr[i]);
    }
  } else {
    for (let i = 0; i < arr.length; ++i) {
      if (i > 0) {
        middle += ", ";
      }
      middle += generateNumber(arr[i]);
    }
  }
  return "{ " + middle + " }";
}
function generateUIntArray(arr) {
  let middle = "";
  for (let i = 0; i < arr.length; ++i) {
    if (i > 0) {
      middle += ", ";
    }
    middle += String(arr[i]);
  }
  return "{ " + middle + " }";
}
function generateStatic(isStatic) {
  return isStatic ? "static " : "";
}
function generateProp(name, val, isStatic, tabSize = 1) {
  return `${generateTab(tabSize) + generateStatic(isStatic) + name} ${val},
`;
}
function generateIntProp(name, val, isStatic = null, tabSize = 1) {
  return generateProp(name, String(val), isStatic, tabSize);
}
function generateFloatProp(name, val, isStatic = null, tabSize = 1) {
  return generateProp(name, generateNumber(val), isStatic, tabSize);
}
function generateStringProp(name, val, isStatic = null, tabSize = 1) {
  return generateProp(name, val, isStatic, tabSize);
}
function generateWrappedStringProp(name, val, isStatic = null, tabSize = 1) {
  return generateProp(name, generateWrappedString(val), isStatic, tabSize);
}
function generateFloatArrayProp(name, val, isStatic = null, tabSize = 1) {
  return generateProp(name, generateArray(val), isStatic, tabSize);
}
function generateUIntArrayProp(name, val, isStatic = null, tabSize = 1) {
  return generateProp(name, generateUIntArray(val), isStatic, tabSize);
}
function generateBooleanProp(name, tabSize = 1) {
  return generateTab(tabSize) + name + ",\n";
}
function generateIntPropIfNotEmpty(name, val, defaultVal = 0, isStatic = null, tabSize = 1) {
  if (val !== defaultVal && val !== null && val !== void 0) {
    return generateIntProp(name, val, isStatic, tabSize);
  }
  return "";
}
function generateFloatPropIfNotEmpty(name, val, defaultVal = 0, isStatic = null, tabSize = 1) {
  if (Math.abs(val - defaultVal) > EPSILON) {
    return generateFloatProp(name, val, isStatic, tabSize);
  }
  return "";
}
function generateLineType(lineType) {
  switch (lineType) {
    case 0 /* DontInterp */:
      return "DontInterp";
    case 1 /* Linear */:
      return "Linear";
    case 3 /* Bezier */:
      return "Bezier";
    case 2 /* Hermite */:
      return "Hermite";
  }
  return "";
}
function generateAnimKeyFrame(key, tabSize = 2, reverse = false) {
  let res = generateTab(tabSize) + key.Frame + ": " + (key.Vector.length === 1 ? generateNumber(key.Vector[0]) : generateArray(key.Vector, reverse)) + ",\n";
  if (key.InTan) {
    res += generateTab(tabSize + 1) + "InTan " + (key.InTan.length === 1 ? generateNumber(key.InTan[0]) : generateArray(key.InTan, reverse)) + ",\n";
    res += generateTab(tabSize + 1) + "OutTan " + (key.OutTan.length === 1 ? generateNumber(key.OutTan[0]) : generateArray(key.OutTan, reverse)) + ",\n";
  }
  return res;
}
function generateAnimVectorProp(name, val, defaultVal = 0, tabSize = 1, reverse = false) {
  if (val === null || val === void 0) {
    return "";
  }
  if (typeof val === "number") {
    if (typeof defaultVal === "number" && Math.abs(val - defaultVal) < EPSILON) {
      return "";
    } else {
      return generateFloatProp(name, val, true, tabSize);
    }
  } else {
    return generateBlockStart(name, val.Keys.length, tabSize) + generateBooleanProp(generateLineType(val.LineType), tabSize + 1) + (val.GlobalSeqId !== null ? generateIntProp("GlobalSeqId", val.GlobalSeqId, null, tabSize + 1) : "") + val.Keys.map((key) => generateAnimKeyFrame(key, tabSize + 1, reverse)).join("") + generateBlockEnd(tabSize);
  }
}
function generateVersion(model) {
  return generateBlockStart("Version") + generateIntProp("FormatVersion", model.Version) + generateBlockEnd();
}
function generateModel(model) {
  return generateBlockStart("Model", model.Info.Name) + generateIntPropIfNotEmpty("NumGeosets", model.Geosets.length) + generateIntPropIfNotEmpty("NumGeosetAnims", model.GeosetAnims.length) + generateIntPropIfNotEmpty("NumHelpers", model.Helpers.length) + generateIntPropIfNotEmpty("NumBones", model.Bones.length) + (model.Lights.length ? generateIntPropIfNotEmpty("NumLights", model.Lights.length) : "") + generateIntPropIfNotEmpty("NumAttachments", model.Attachments.length) + generateIntPropIfNotEmpty("NumEvents", model.EventObjects.length) + generateIntPropIfNotEmpty("NumParticleEmitters", model.ParticleEmitters.length) + (model.ParticleEmitters2.length ? generateIntPropIfNotEmpty("NumParticleEmitters2", model.ParticleEmitters2.length) : "") + (model.RibbonEmitters.length ? generateIntPropIfNotEmpty("NumRibbonEmitters", model.RibbonEmitters.length) : "") + generateIntProp("BlendTime", model.Info.BlendTime) + generateFloatArrayProp("MinimumExtent", model.Info.MinimumExtent) + generateFloatArrayProp("MaximumExtent", model.Info.MaximumExtent) + generateFloatPropIfNotEmpty("BoundsRadius", model.Info.BoundsRadius) + generateBlockEnd();
}
function generateSequences(model) {
  return generateBlockStart("Sequences", model.Sequences.length) + model.Sequences.map(generateSequenceChunk).join("") + generateBlockEnd();
}
function generateSequenceChunk(sequence) {
  return generateBlockStart("Anim", sequence.Name, 1) + generateUIntArrayProp("Interval", sequence.Interval, null, 2) + generateFloatPropIfNotEmpty("Rarity", sequence.Rarity, 0, null, 2) + generateFloatPropIfNotEmpty("MoveSpeed", sequence.MoveSpeed, 0, null, 2) + (sequence.NonLooping ? generateBooleanProp("NonLooping", 2) : "") + generateFloatArrayProp("MinimumExtent", sequence.MinimumExtent, null, 2) + generateFloatArrayProp("MaximumExtent", sequence.MaximumExtent, null, 2) + generateFloatPropIfNotEmpty("BoundsRadius", sequence.BoundsRadius, 0, null, 2) + generateBlockEnd(1);
}
function generateGlobalSequences(model) {
  if (!model.GlobalSequences || !model.GlobalSequences.length) {
    return "";
  }
  return generateBlockStart("GlobalSequences", model.GlobalSequences.length) + model.GlobalSequences.map((duration) => generateIntProp("Duration", duration)).join("") + generateBlockEnd();
}
function generateTextures(model) {
  if (!model.Textures.length) {
    return "";
  }
  return generateBlockStart("Textures", model.Textures.length) + model.Textures.map(generateTextureChunk).join("") + generateBlockEnd();
}
function generateTextureChunk(texture) {
  return generateBlockStart("Bitmap", null, 1) + generateWrappedStringProp("Image", texture.Image, null, 2) + generateIntPropIfNotEmpty("ReplaceableId", texture.ReplaceableId, 0, null, 2) + (texture.Flags & 1 /* WrapWidth */ ? generateBooleanProp("WrapWidth", 2) : "") + (texture.Flags & 2 /* WrapHeight */ ? generateBooleanProp("WrapHeight", 2) : "") + generateBlockEnd(1);
}
function generateMaterials(model) {
  if (!model.Materials.length) {
    return "";
  }
  return generateBlockStart("Materials", model.Materials.length) + model.Materials.map((it) => generateMaterialChunk(model, it)).join("") + generateBlockEnd();
}
function generateMaterialChunk(model, material) {
  let shader = "";
  if (model.Version >= 900 && model.Version < 1100 && material.Shader) {
    shader = generateWrappedStringProp("Shader", material.Shader, false, 2);
  }
  return generateBlockStart("Material", null, 1) + (material.RenderMode & 1 /* ConstantColor */ ? generateBooleanProp("ConstantColor", 2) : "") + (material.RenderMode & 16 /* SortPrimsFarZ */ ? generateBooleanProp("SortPrimsFarZ", 2) : "") + (material.RenderMode & 32 /* FullResolution */ ? generateBooleanProp("FullResolution", 2) : "") + generateIntPropIfNotEmpty("PriorityPlane", material.PriorityPlane, 0, null, 2) + generateIntPropIfNotEmpty("RenderMode", material.RenderMode, 0, null, 2) + shader + material.Layers.map((it) => generateLayerChunk(model, it)).join("") + generateBlockEnd(1);
}
function generateFilterMode(filterMode) {
  switch (filterMode) {
    case 0 /* None */:
      return "None";
    case 1 /* Transparent */:
      return "Transparent";
    case 2 /* Blend */:
      return "Blend";
    case 3 /* Additive */:
      return "Additive";
    case 4 /* AddAlpha */:
      return "AddAlpha";
    case 5 /* Modulate */:
      return "Modulate";
    case 6 /* Modulate2x */:
      return "Modulate2x";
  }
  return "";
}
function generateLayerChunk(model, layer) {
  let middle = "";
  if (model.Version >= 900) {
    middle += layer.EmissiveGain !== void 0 ? generateAnimVectorProp("EmissiveGain", layer.EmissiveGain, 1, 3) : "";
    if (model.Version >= 1e3) {
      middle += layer.FresnelColor !== void 0 ? generateColorProp("FresnelColor", layer.FresnelColor, true, 3) : "";
      middle += layer.FresnelOpacity !== void 0 ? generateAnimVectorProp("FresnelOpacity", layer.FresnelOpacity, 0, 3) : "";
      middle += layer.FresnelTeamColor !== void 0 ? generateAnimVectorProp("FresnelTeamColor", layer.FresnelTeamColor, 0, 3) : "";
    }
  }
  if (model.Version >= 1100) {
    middle += generateIntProp("ShaderTypeId", layer.ShaderTypeId || 0, null, 3);
    LAYER_TEXTURE_ID_MAP.slice(1).forEach((name) => {
      const val = layer[name];
      if (val !== void 0) {
        middle += generateAnimVectorProp(name, val, null, 3);
      }
    });
  }
  return generateBlockStart("Layer", null, 2) + generateStringProp("FilterMode", generateFilterMode(layer.FilterMode), null, 3) + (layer.Alpha !== void 0 ? generateAnimVectorProp("Alpha", layer.Alpha, 1, 3) : "") + (layer.TextureID !== void 0 ? generateAnimVectorProp("TextureID", layer.TextureID, null, 3) : "") + (layer.Shading & 16 /* TwoSided */ ? generateBooleanProp("TwoSided", 3) : "") + (layer.Shading & 1 /* Unshaded */ ? generateBooleanProp("Unshaded", 3) : "") + (layer.Shading & 32 /* Unfogged */ ? generateBooleanProp("Unfogged", 3) : "") + (layer.Shading & 2 /* SphereEnvMap */ ? generateBooleanProp("SphereEnvMap", 3) : "") + (layer.Shading & 64 /* NoDepthTest */ ? generateBooleanProp("NoDepthTest", 3) : "") + (layer.Shading & 128 /* NoDepthSet */ ? generateBooleanProp("NoDepthSet", 3) : "") + generateIntPropIfNotEmpty("CoordId", layer.CoordId, 0, null, 3) + generateIntPropIfNotEmpty("TVertexAnimId", layer.TVertexAnimId, null, null, 3) + middle + generateBlockEnd(2);
}
function generateTextureAnims(model) {
  if (!model.TextureAnims.length) {
    return "";
  }
  return generateBlockStart("TextureAnims", model.TextureAnims.length) + model.TextureAnims.map(generateTextureAnimChunk).join("") + generateBlockEnd();
}
function generateTextureAnimChunk(textureAnim) {
  return generateBlockStart("TVertexAnim", null, 1) + (textureAnim.Translation ? generateAnimVectorProp("Translation", textureAnim.Translation, null, 2) : "") + (textureAnim.Rotation ? generateAnimVectorProp("Rotation", textureAnim.Rotation, null, 2) : "") + (textureAnim.Scaling ? generateAnimVectorProp("Scaling", textureAnim.Scaling, null, 2) : "") + generateBlockEnd(1);
}
function generateGeosets(model) {
  if (!model.Geosets.length) {
    return "";
  }
  return model.Geosets.map((it) => generateGeosetChunk(model, it)).join("");
}
function generateGeosetChunk(model, geoset) {
  let middle = "";
  if (model.Version >= 900) {
    middle += (geoset.LevelOfDetail !== void 0 ? generateIntProp("LevelOfDetail", geoset.LevelOfDetail) : "") + (geoset.Name ? generateWrappedStringProp("Name", geoset.Name) : "") + (geoset.Tangents ? generateGeosetArray("Tangents", geoset.Tangents, 4) : "") + (geoset.SkinWeights ? generateGeosetArray("SkinWeights", geoset.SkinWeights, 8) : "");
  }
  return generateBlockStart("Geoset") + generateGeosetArray("Vertices", geoset.Vertices, 3) + generateGeosetArray("Normals", geoset.Normals, 3) + geoset.TVertices.map((uv) => generateGeosetArray("TVertices", uv, 2)).join("") + generateGeosetVertexGroup(geoset.VertexGroup) + generateGeosetFaces(geoset.Faces) + generateGeosetGroups(geoset.Groups) + generateFloatArrayProp("MinimumExtent", geoset.MinimumExtent) + generateFloatArrayProp("MaximumExtent", geoset.MaximumExtent) + generateFloatPropIfNotEmpty("BoundsRadius", geoset.BoundsRadius) + generateGeosetAnimInfos(geoset.Anims) + generateIntProp("MaterialID", geoset.MaterialID) + generateIntProp("SelectionGroup", geoset.SelectionGroup) + (geoset.Unselectable ? generateBooleanProp("Unselectable") : "") + middle + generateBlockEnd();
}
function generateGeosetArray(name, arr, elemLength) {
  let middle = "";
  const elemCount = arr.length / elemLength;
  for (let i = 0; i < elemCount; ++i) {
    middle += generateTab(2) + generateArray(arr.slice(i * elemLength, (i + 1) * elemLength)) + ",\n";
  }
  return generateBlockStart(name, elemCount, 1) + middle + generateBlockEnd(1);
}
function generateGeosetVertexGroup(arr) {
  if (!arr.length) {
    return "";
  }
  let middle = "";
  for (let i = 0; i < arr.length; ++i) {
    middle += generateTab(2) + arr[i] + ",\n";
  }
  return generateBlockStart("VertexGroup", null, 1) + middle + generateBlockEnd(1);
}
function generateGeosetFaces(arr) {
  return generateBlockStart(`Faces 1 ${arr.length}`, null, 1) + generateBlockStart("Triangles", null, 2) + generateTab(3) + generateUIntArray(arr) + ",\n" + generateBlockEnd(2) + generateBlockEnd(1);
}
function generateGeosetGroups(groups) {
  let totalMatrices = 0;
  let middle = "";
  for (const group of groups) {
    totalMatrices += group.length;
    middle += generateTab(2) + "Matrices " + generateUIntArray(group) + ",\n";
  }
  return generateBlockStart(`Groups ${groups.length} ${totalMatrices}`, null, 1) + middle + generateBlockEnd(1);
}
function generateGeosetAnimInfos(anims) {
  if (!anims) {
    return "";
  }
  return anims.map(generateGeosetAnimInfoChunk).join("");
}
function generateGeosetAnimInfoChunk(anim) {
  return generateBlockStart("Anim", null, 1) + generateFloatArrayProp("MinimumExtent", anim.MinimumExtent, null, 2) + generateFloatArrayProp("MaximumExtent", anim.MaximumExtent, null, 2) + generateFloatPropIfNotEmpty("BoundsRadius", anim.BoundsRadius, 0, null, 2) + generateBlockEnd(1);
}
function generateGeosetAnims(model) {
  if (!model.GeosetAnims.length) {
    return "";
  }
  return model.GeosetAnims.map(generateGeosetAnimChunk).join("");
}
function generateColorProp(name, color, isStatic, tabSize = 1) {
  if (color) {
    if (color instanceof Float32Array) {
      if (!isStatic || isNotEmptyVec3(color, 1)) {
        let middle = "";
        for (let i = 2; i >= 0; --i) {
          if (i < 2) {
            middle += ", ";
          }
          middle += generateNumber(color[i]);
        }
        return `${generateTab(tabSize)}${isStatic ? "static " : ""}${name} { ${middle} },
`;
      }
    } else {
      return generateAnimVectorProp(name, color, null, tabSize, true);
    }
  }
  return "";
}
function generateGeosetAnimChunk(geosetAnim) {
  return generateBlockStart("GeosetAnim") + generateIntProp("GeosetId", geosetAnim.GeosetId) + generateAnimVectorProp("Alpha", geosetAnim.Alpha, 1) + generateColorProp("Color", geosetAnim.Color, true) + (geosetAnim.Flags & 1 /* DropShadow */ ? generateBooleanProp("DropShadow") : "") + generateBlockEnd();
}
function generateNodeProps(node) {
  return generateIntProp("ObjectId", node.ObjectId) + generateIntPropIfNotEmpty("Parent", node.Parent, null) + generateNodeDontInherit(node.Flags) + (node.Flags & 8 /* Billboarded */ ? generateBooleanProp("Billboarded") : "") + (node.Flags & 16 /* BillboardedLockX */ ? generateBooleanProp("BillboardedLockX") : "") + (node.Flags & 32 /* BillboardedLockY */ ? generateBooleanProp("BillboardedLockY") : "") + (node.Flags & 64 /* BillboardedLockZ */ ? generateBooleanProp("BillboardedLockZ") : "") + (node.Flags & 128 /* CameraAnchored */ ? generateBooleanProp("CameraAnchored") : "") + (node.Translation !== void 0 ? generateAnimVectorProp("Translation", node.Translation) : "") + (node.Rotation !== void 0 ? generateAnimVectorProp("Rotation", node.Rotation) : "") + (node.Scaling !== void 0 ? generateAnimVectorProp("Scaling", node.Scaling) : "");
}
function generateNodeDontInherit(flags) {
  const flagsStrs = [];
  if (flags & 1 /* DontInheritTranslation */) {
    flagsStrs.push("Translation");
  }
  if (flags & 2 /* DontInheritRotation */) {
    flagsStrs.push("Rotation");
  }
  if (flags & 4 /* DontInheritScaling */) {
    flagsStrs.push("Scaling");
  }
  if (!flagsStrs.length) {
    return "";
  }
  return generateTab(1) + "DontInherit { " + flagsStrs.join(", ") + " },\n";
}
function generateBones(model) {
  if (!model.Bones.length) {
    return "";
  }
  return model.Bones.map(generateBoneChunk).join("");
}
function generateBoneChunk(bone) {
  return generateBlockStart("Bone", bone.Name) + generateNodeProps(bone) + (bone.GeosetId !== null ? generateIntProp("GeosetId", bone.GeosetId) : generateStringProp("GeosetId", "Multiple")) + (bone.GeosetAnimId !== null ? generateIntProp("GeosetAnimId", bone.GeosetAnimId) : generateStringProp("GeosetAnimId", "None")) + generateBlockEnd();
}
function generateLights(model) {
  if (!model.Lights.length) {
    return "";
  }
  return model.Lights.map(generateLightChunk).join("");
}
function generateLightChunk(light) {
  return generateBlockStart("Light", light.Name) + generateNodeProps(light) + generateBooleanProp(generateLightType(light.LightType)) + generateAnimVectorProp("AttenuationStart", light.AttenuationStart) + generateAnimVectorProp("AttenuationEnd", light.AttenuationEnd) + generateColorProp("Color", light.Color, true) + generateAnimVectorProp("Intensity", light.Intensity, null) + generateColorProp("AmbColor", light.AmbColor, true) + generateAnimVectorProp("AmbIntensity", light.AmbIntensity, null) + generateAnimVectorProp("Visibility", light.Visibility, 1) + generateBlockEnd();
}
function generateLightType(lightType) {
  switch (lightType) {
    case 0 /* Omnidirectional */:
      return "Omnidirectional";
    case 1 /* Directional */:
      return "Directional";
    case 2 /* Ambient */:
      return "Ambient";
  }
  return "";
}
function generateHelpers(model) {
  return model.Helpers.map(generateHelperChunk).join("");
}
function generateHelperChunk(helper) {
  return generateBlockStart("Helper", helper.Name) + generateNodeProps(helper) + generateBlockEnd();
}
function generateAttachments(model) {
  return model.Attachments.map(generateAttachmentChunk).join("");
}
function generateAttachmentChunk(attachment) {
  return generateBlockStart("Attachment", attachment.Name) + generateNodeProps(attachment) + generateIntProp("AttachmentID", attachment.AttachmentID) + (attachment.Path ? generateWrappedStringProp("Path", attachment.Path) : "") + generateAnimVectorProp("Visibility", attachment.Visibility, 1) + generateBlockEnd();
}
function generatePivotPoints(model) {
  return generateBlockStart("PivotPoints", model.PivotPoints.length) + model.PivotPoints.map((point) => `${generateTab()}${generateArray(point)},
`).join("") + generateBlockEnd();
}
function generateParticleEmitters(model) {
  return model.ParticleEmitters.map(generateParticleEmitterChunk).join("");
}
function generateParticleEmitterChunk(emitter) {
  return generateBlockStart("ParticleEmitter", emitter.Name) + generateNodeProps(emitter) + (emitter.Flags & 32768 /* EmitterUsesMDL */ ? generateBooleanProp("EmitterUsesMDL") : "") + (emitter.Flags & 65536 /* EmitterUsesTGA */ ? generateBooleanProp("EmitterUsesTGA") : "") + generateAnimVectorProp("EmissionRate", emitter.EmissionRate) + generateAnimVectorProp("Gravity", emitter.Gravity) + generateAnimVectorProp("Longitude", emitter.Longitude) + generateAnimVectorProp("Latitude", emitter.Latitude) + generateAnimVectorProp("Visibility", emitter.Visibility) + generateBlockStart("Particle", null, 1) + generateAnimVectorProp("LifeSpan", emitter.LifeSpan, null, 2) + generateAnimVectorProp("InitVelocity", emitter.InitVelocity, null, 2) + generateWrappedStringProp("Path", emitter.Path, false, 2) + generateBlockEnd(1) + generateBlockEnd();
}
function generateParticleEmitters2(model) {
  return model.ParticleEmitters2.map(generateParticleEmitter2Chunk).join("");
}
function generateParticleEmitters2FilterMode(filterMode) {
  switch (filterMode) {
    case 0 /* Blend */:
      return "Blend";
    case 1 /* Additive */:
      return "Additive";
    case 2 /* Modulate */:
      return "Modulate";
    case 3 /* Modulate2x */:
      return "Modulate2x";
    case 4 /* AlphaKey */:
      return "AlphaKey";
  }
  return "";
}
function generateSegmentColor(colors) {
  return generateBlockStart("SegmentColor", null, 1) + colors.map((color) => generateColorProp("Color", color, false, 2)).join("") + generateTab() + "},\n";
}
function generateParticleEmitter2FrameFlags(frameFlags) {
  if (frameFlags & 1 /* Head */ && frameFlags & 2 /* Tail */) {
    return "Both";
  } else if (frameFlags & 1 /* Head */) {
    return "Head";
  } else if (frameFlags & 2 /* Tail */) {
    return "Tail";
  }
  return "";
}
function generateParticleEmitter2Chunk(particleEmitter2) {
  return generateBlockStart("ParticleEmitter2", particleEmitter2.Name) + generateNodeProps(particleEmitter2) + generateBooleanProp(generateParticleEmitters2FilterMode(particleEmitter2.FilterMode)) + generateAnimVectorProp("Speed", particleEmitter2.Speed, null) + generateAnimVectorProp("Variation", particleEmitter2.Variation, null) + generateAnimVectorProp("Latitude", particleEmitter2.Latitude, null) + generateAnimVectorProp("Gravity", particleEmitter2.Gravity, null) + generateAnimVectorProp("EmissionRate", particleEmitter2.EmissionRate, null) + generateAnimVectorProp("Width", particleEmitter2.Width, null) + generateAnimVectorProp("Length", particleEmitter2.Length, null) + generateAnimVectorProp("Visibility", particleEmitter2.Visibility, 1) + generateSegmentColor(particleEmitter2.SegmentColor) + generateUIntArrayProp("Alpha", particleEmitter2.Alpha) + generateFloatArrayProp("ParticleScaling", particleEmitter2.ParticleScaling) + generateFloatArrayProp("LifeSpanUVAnim", particleEmitter2.LifeSpanUVAnim) + generateFloatArrayProp("DecayUVAnim", particleEmitter2.DecayUVAnim) + generateFloatArrayProp("TailUVAnim", particleEmitter2.TailUVAnim) + generateFloatArrayProp("TailDecayUVAnim", particleEmitter2.TailDecayUVAnim) + generateIntPropIfNotEmpty("Rows", particleEmitter2.Rows, 0) + generateIntPropIfNotEmpty("Columns", particleEmitter2.Columns, 0) + generateIntProp("TextureID", particleEmitter2.TextureID) + generateIntPropIfNotEmpty("Time", particleEmitter2.Time, 0) + generateIntPropIfNotEmpty("LifeSpan", particleEmitter2.LifeSpan, 0) + generateIntPropIfNotEmpty("TailLength", particleEmitter2.TailLength, 0) + generateIntPropIfNotEmpty("PriorityPlane", particleEmitter2.PriorityPlane, 0) + generateIntPropIfNotEmpty("ReplaceableId", particleEmitter2.ReplaceableId, null) + (particleEmitter2.Flags & 65536 /* SortPrimsFarZ */ ? generateBooleanProp("SortPrimsFarZ") : "") + (particleEmitter2.Flags & 131072 /* LineEmitter */ ? generateBooleanProp("LineEmitter") : "") + (particleEmitter2.Flags & 524288 /* ModelSpace */ ? generateBooleanProp("ModelSpace") : "") + (particleEmitter2.Flags & 32768 /* Unshaded */ ? generateBooleanProp("Unshaded") : "") + (particleEmitter2.Flags & 262144 /* Unfogged */ ? generateBooleanProp("Unfogged") : "") + (particleEmitter2.Flags & 1048576 /* XYQuad */ ? generateBooleanProp("XYQuad") : "") + (particleEmitter2.Squirt ? generateBooleanProp("Squirt") : "") + generateBooleanProp(generateParticleEmitter2FrameFlags(particleEmitter2.FrameFlags)) + generateBlockEnd();
}
function generateRibbonEmitters(model) {
  return model.RibbonEmitters.map(generateRibbonEmitterChunk).join("");
}
function generateRibbonEmitterChunk(ribbonEmitter) {
  return generateBlockStart("RibbonEmitter", ribbonEmitter.Name) + generateNodeProps(ribbonEmitter) + generateAnimVectorProp("HeightAbove", ribbonEmitter.HeightAbove, null) + generateAnimVectorProp("HeightBelow", ribbonEmitter.HeightBelow, null) + generateAnimVectorProp("Alpha", ribbonEmitter.Alpha, null) + generateColorProp("Color", ribbonEmitter.Color, true) + generateAnimVectorProp("TextureSlot", ribbonEmitter.TextureSlot, null) + generateAnimVectorProp("Visibility", ribbonEmitter.Visibility, 1) + generateIntProp("EmissionRate", ribbonEmitter.EmissionRate) + generateIntProp("LifeSpan", ribbonEmitter.LifeSpan) + generateIntPropIfNotEmpty("Gravity", ribbonEmitter.Gravity, 0) + generateIntProp("Rows", ribbonEmitter.Rows) + generateIntProp("Columns", ribbonEmitter.Columns) + generateIntProp("MaterialID", ribbonEmitter.MaterialID) + generateBlockEnd();
}
function generateEventObjects(model) {
  return model.EventObjects.map(generateEventObjectChunk).join("");
}
function generateEventTrack(eventTrack) {
  let middle = "";
  for (let i = 0; i < eventTrack.length; ++i) {
    middle += generateTab(2) + eventTrack[i] + ",\n";
  }
  return generateBlockStart("EventTrack", eventTrack.length, 1) + middle + generateBlockEnd(1);
}
function generateEventObjectChunk(eventObject) {
  return generateBlockStart("EventObject", eventObject.Name) + generateNodeProps(eventObject) + generateEventTrack(eventObject.EventTrack) + generateBlockEnd();
}
function generateCameras(model) {
  return model.Cameras.map(generateCameraChunk).join("");
}
function generateCameraChunk(camera) {
  return generateBlockStart("Camera", camera.Name) + generateFloatProp("FieldOfView", camera.FieldOfView) + generateFloatProp("FarClip", camera.FarClip) + generateFloatProp("NearClip", camera.NearClip) + generateFloatArrayProp("Position", camera.Position) + generateAnimVectorProp("Translation", camera.Translation) + generateAnimVectorProp("Rotation", camera.Rotation) + generateBlockStart("Target", null, 1) + generateFloatArrayProp("Position", camera.TargetPosition, null, 2) + generateAnimVectorProp("Translation", camera.TargetTranslation, null, 2) + generateBlockEnd(1) + generateBlockEnd();
}
function generateCollisionShapes(model) {
  return model.CollisionShapes.map(generateCollisionShapeChunk).join("");
}
function generateCollisionShapeChunk(collisionShape) {
  let middle;
  if (collisionShape.Shape === 0 /* Box */) {
    middle = generateBooleanProp("Box");
    middle += generateBlockStart("Vertices", 2, 1) + generateTab(2) + generateArray(collisionShape.Vertices.slice(0, 3)) + ",\n" + generateTab(2) + generateArray(collisionShape.Vertices.slice(3, 6)) + ",\n" + generateBlockEnd(1);
  } else {
    middle = generateBooleanProp("Sphere");
    middle += generateBlockStart("Vertices", 1, 1) + generateTab(2) + generateArray(collisionShape.Vertices) + ",\n" + generateBlockEnd(1) + generateFloatProp("BoundsRadius", collisionShape.BoundsRadius);
  }
  return generateBlockStart("CollisionShape", collisionShape.Name) + generateNodeProps(collisionShape) + middle + generateBlockEnd();
}
function generateFaceFX(model) {
  if (model.Version < 900 || !model.FaceFX) {
    return "";
  }
  return model.FaceFX.map(generateFaceFXChunk).join("");
}
function generateFaceFXChunk(faceFX) {
  return generateBlockStart("FaceFX", faceFX.Name) + generateWrappedStringProp("Path", faceFX.Path) + generateBlockEnd();
}
function generateBindPose(model) {
  if (model.Version < 900 || !model.BindPoses) {
    return "";
  }
  return model.BindPoses.map(generateBindPoseChunk).join("");
}
function generateBindPoseChunk(bindPose) {
  const middle = generateBlockStart("Matrices", bindPose.Matrices.length, 1) + bindPose.Matrices.map((item) => {
    return generateTab(2) + generateArray(item) + ",";
  }).join("\n") + "\n" + generateBlockEnd(1);
  return generateBlockStart("BindPose") + middle + generateBlockEnd();
}
function generateParticleEmitterPopcorn(model) {
  if (model.Version < 900 || !model.ParticleEmitterPopcorns) {
    return "";
  }
  return model.ParticleEmitterPopcorns.map(generateParticleEmitterPopcornChunk).join("");
}
function generateParticleEmitterPopcornChunk(emitter) {
  return generateBlockStart("ParticleEmitterPopcorn", emitter.Name) + generateNodeProps(emitter) + (emitter.Flags & 32768 /* Unshaded */ ? generateBooleanProp("Unshaded") : "") + (emitter.Flags & 65536 /* SortPrimsFarZ */ ? generateBooleanProp("SortPrimsFarZ") : "") + (emitter.Flags & 262144 /* Unfogged */ ? generateBooleanProp("Unfogged") : "") + generateAnimVectorProp("LifeSpan", emitter.LifeSpan, null) + generateAnimVectorProp("EmissionRate", emitter.EmissionRate, 0) + generateAnimVectorProp("Speed", emitter.Speed, 0) + generateColorProp("Color", emitter.Color, true) + generateAnimVectorProp("Alpha", emitter.Alpha, 1) + generateIntPropIfNotEmpty("ReplaceableId", emitter.ReplaceableId, 0, null) + generateWrappedStringProp("Path", emitter.Path, false) + generateWrappedStringProp("AnimVisibilityGuide", emitter.AnimVisibilityGuide, false) + generateAnimVectorProp("Visibility", emitter.Visibility) + generateBlockEnd();
}
var generators = [
  generateVersion,
  generateModel,
  generateSequences,
  generateGlobalSequences,
  generateTextures,
  generateMaterials,
  generateTextureAnims,
  generateGeosets,
  generateGeosetAnims,
  generateBones,
  generateLights,
  generateHelpers,
  generateAttachments,
  generatePivotPoints,
  generateParticleEmitters,
  generateParticleEmitters2,
  generateRibbonEmitters,
  generateEventObjects,
  generateCameras,
  generateCollisionShapes,
  generateFaceFX,
  generateBindPose,
  generateParticleEmitterPopcorn
];
function generate(model) {
  let res = "";
  for (const generator of generators) {
    res += generator(model);
  }
  return res;
}

// src/mdx/parse.ts
var BIG_ENDIAN = true;
var NONE = -1;
var animVectorSize2 = {
  [0 /* INT1 */]: 1,
  [1 /* FLOAT1 */]: 1,
  [2 /* FLOAT3 */]: 3,
  [3 /* FLOAT4 */]: 4
};
var State2 = class {
  // pos in bytes
  pos;
  length;
  ab;
  view;
  uint;
  constructor(arrayBuffer) {
    this.ab = arrayBuffer;
    this.pos = 0;
    this.length = arrayBuffer.byteLength;
    this.view = new DataView(this.ab);
    this.uint = new Uint8Array(this.ab);
  }
  keyword() {
    const res = String.fromCharCode(
      this.uint[this.pos],
      this.uint[this.pos + 1],
      this.uint[this.pos + 2],
      this.uint[this.pos + 3]
    );
    this.pos += 4;
    return res;
  }
  expectKeyword(keyword2, errorText) {
    const curKeyword = this.keyword();
    if (curKeyword !== keyword2) {
      throw new Error(errorText);
    }
  }
  uint8() {
    return this.view.getUint8(this.pos++);
  }
  uint16() {
    const res = this.view.getUint16(this.pos, BIG_ENDIAN);
    this.pos += 2;
    return res;
  }
  int32() {
    const res = this.view.getInt32(this.pos, BIG_ENDIAN);
    this.pos += 4;
    return res;
  }
  float32() {
    const res = this.view.getFloat32(this.pos, BIG_ENDIAN);
    this.pos += 4;
    return res;
  }
  float32Array(len) {
    const res = new Float32Array(len);
    for (let i = 0; i < len; ++i) {
      res[i] = this.float32();
    }
    return res;
  }
  uint8Array(len) {
    const res = new Uint8Array(len);
    for (let i = 0; i < len; ++i) {
      res[i] = this.uint8();
    }
    return res;
  }
  str(length) {
    let stringLength = length;
    while (this.uint[this.pos + stringLength - 1] === 0 && stringLength > 0) {
      --stringLength;
    }
    const res = String.fromCharCode.apply(String, this.uint.slice(this.pos, this.pos + stringLength));
    this.pos += length;
    return res;
  }
  animVector(type) {
    const res = {
      Keys: []
    };
    const isInt = type === 0 /* INT1 */;
    const vectorSize = animVectorSize2[type];
    const keysCount = this.int32();
    res.LineType = this.int32();
    res.GlobalSeqId = this.int32();
    if (res.GlobalSeqId === NONE) {
      res.GlobalSeqId = null;
    }
    for (let i = 0; i < keysCount; ++i) {
      const animKeyFrame = {};
      animKeyFrame.Frame = this.int32();
      if (isInt) {
        animKeyFrame.Vector = new Int32Array(vectorSize);
      } else {
        animKeyFrame.Vector = new Float32Array(vectorSize);
      }
      for (let j = 0; j < vectorSize; ++j) {
        if (isInt) {
          animKeyFrame.Vector[j] = this.int32();
        } else {
          animKeyFrame.Vector[j] = this.float32();
        }
      }
      if (res.LineType === 2 /* Hermite */ || res.LineType === 3 /* Bezier */) {
        for (const part of ["InTan", "OutTan"]) {
          animKeyFrame[part] = new Float32Array(vectorSize);
          for (let j = 0; j < vectorSize; ++j) {
            if (isInt) {
              animKeyFrame[part][j] = this.int32();
            } else {
              animKeyFrame[part][j] = this.float32();
            }
          }
        }
      }
      res.Keys.push(animKeyFrame);
    }
    return res;
  }
};
function parseExtent(obj, state) {
  obj.BoundsRadius = state.float32();
  for (const key of ["MinimumExtent", "MaximumExtent"]) {
    obj[key] = new Float32Array(3);
    for (let i = 0; i < 3; ++i) {
      obj[key][i] = state.float32();
    }
  }
}
function parseVersion2(model, state) {
  model.Version = state.int32();
}
var MODEL_NAME_LENGTH = 336;
function parseModelInfo2(model, state) {
  model.Info.Name = state.str(MODEL_NAME_LENGTH);
  state.int32();
  parseExtent(model.Info, state);
  model.Info.BlendTime = state.int32();
}
var MODEL_SEQUENCE_NAME_LENGTH = 80;
function parseSequences2(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const name = state.str(MODEL_SEQUENCE_NAME_LENGTH);
    const sequence = {};
    sequence.Name = name;
    const interval = new Uint32Array(2);
    interval[0] = state.int32();
    interval[1] = state.int32();
    sequence.Interval = interval;
    sequence.MoveSpeed = state.float32();
    sequence.NonLooping = state.int32() > 0;
    sequence.Rarity = state.float32();
    state.int32();
    parseExtent(sequence, state);
    model.Sequences.push(sequence);
  }
}
function parseMaterials2(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    state.int32();
    const material = {
      Layers: []
    };
    material.PriorityPlane = state.int32();
    material.RenderMode = state.int32();
    if (model.Version >= 900 && model.Version < 1100) {
      material.Shader = state.str(80);
    }
    state.expectKeyword("LAYS", "Incorrect materials format");
    const layersCount = state.int32();
    for (let i = 0; i < layersCount; ++i) {
      const startPos2 = state.pos;
      const size2 = state.int32();
      const layer = {};
      layer.FilterMode = state.int32();
      layer.Shading = state.int32();
      layer.TextureID = state.int32();
      layer.TVertexAnimId = state.int32();
      if (layer.TVertexAnimId === NONE) {
        layer.TVertexAnimId = null;
      }
      layer.CoordId = state.int32();
      layer.Alpha = state.float32();
      if (model.Version >= 900) {
        layer.EmissiveGain = state.float32();
        if (model.Version >= 1e3) {
          layer.FresnelColor = state.float32Array(3);
          layer.FresnelOpacity = state.float32();
          layer.FresnelTeamColor = state.float32();
        }
      }
      if (model.Version >= 1100) {
        layer.ShaderTypeId = state.int32();
        const textureCount = state.int32();
        for (let j = 0; j < textureCount; ++j) {
          const textureId = state.int32();
          state.int32();
          const textureType = j;
          const keyword2 = state.keyword();
          if (keyword2 === "KMTF") {
            layer[LAYER_TEXTURE_ID_MAP[textureType]] = state.animVector(0 /* INT1 */);
          } else {
            layer[LAYER_TEXTURE_ID_MAP[textureType]] = textureId;
            state.pos -= 4;
          }
        }
      }
      while (state.pos < startPos2 + size2) {
        const keyword2 = state.keyword();
        if (keyword2 === "KMTA") {
          layer.Alpha = state.animVector(1 /* FLOAT1 */);
        } else if (keyword2 === "KMTF") {
          layer.TextureID = state.animVector(0 /* INT1 */);
        } else if (keyword2 === "KMTE" && model.Version >= 900) {
          layer.EmissiveGain = state.animVector(1 /* FLOAT1 */);
        } else if (keyword2 === "KFC3" && model.Version >= 1e3) {
          layer.FresnelColor = state.animVector(2 /* FLOAT3 */);
        } else if (keyword2 === "KFCA" && model.Version >= 1e3) {
          layer.FresnelOpacity = state.animVector(1 /* FLOAT1 */);
        } else if (keyword2 === "KFTC" && model.Version >= 1e3) {
          layer.FresnelTeamColor = state.animVector(1 /* FLOAT1 */);
        } else {
          throw new Error("Unknown layer chunk data " + keyword2);
        }
      }
      material.Layers.push(layer);
    }
    model.Materials.push(material);
  }
}
var MODEL_TEXTURE_PATH_LENGTH = 256;
function parseTextures2(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const texture = {};
    texture.ReplaceableId = state.int32();
    texture.Image = state.str(MODEL_TEXTURE_PATH_LENGTH);
    state.int32();
    texture.Flags = state.int32();
    model.Textures.push(texture);
  }
}
function parseGeosets(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const geoset = {};
    state.int32();
    state.expectKeyword("VRTX", "Incorrect geosets format");
    const verticesCount = state.int32();
    geoset.Vertices = new Float32Array(verticesCount * 3);
    for (let i = 0; i < verticesCount * 3; ++i) {
      geoset.Vertices[i] = state.float32();
    }
    state.expectKeyword("NRMS", "Incorrect geosets format");
    const normalsCount = state.int32();
    geoset.Normals = new Float32Array(normalsCount * 3);
    for (let i = 0; i < normalsCount * 3; ++i) {
      geoset.Normals[i] = state.float32();
    }
    state.expectKeyword("PTYP", "Incorrect geosets format");
    const primitiveCount = state.int32();
    for (let i = 0; i < primitiveCount; ++i) {
      if (state.int32() !== 4) {
        throw new Error("Incorrect geosets format");
      }
    }
    state.expectKeyword("PCNT", "Incorrect geosets format");
    const faceGroupCount = state.int32();
    for (let i = 0; i < faceGroupCount; ++i) {
      state.int32();
    }
    state.expectKeyword("PVTX", "Incorrect geosets format");
    const indicesCount = state.int32();
    geoset.Faces = new Uint16Array(indicesCount);
    for (let i = 0; i < indicesCount; ++i) {
      geoset.Faces[i] = state.uint16();
    }
    state.expectKeyword("GNDX", "Incorrect geosets format");
    const verticesGroupCount = state.int32();
    geoset.VertexGroup = new Uint8Array(verticesGroupCount);
    for (let i = 0; i < verticesGroupCount; ++i) {
      geoset.VertexGroup[i] = state.uint8();
    }
    state.expectKeyword("MTGC", "Incorrect geosets format");
    const groupsCount = state.int32();
    geoset.Groups = [];
    for (let i = 0; i < groupsCount; ++i) {
      geoset.Groups[i] = new Array(state.int32());
    }
    state.expectKeyword("MATS", "Incorrect geosets format");
    geoset.TotalGroupsCount = state.int32();
    let groupIndex = 0;
    let groupCounter = 0;
    for (let i = 0; i < geoset.TotalGroupsCount; ++i) {
      if (groupIndex >= geoset.Groups[groupCounter].length) {
        groupIndex = 0;
        groupCounter++;
      }
      geoset.Groups[groupCounter][groupIndex++] = state.int32();
    }
    geoset.MaterialID = state.int32();
    geoset.SelectionGroup = state.int32();
    geoset.Unselectable = state.int32() > 0;
    if (model.Version >= 900) {
      geoset.LevelOfDetail = state.int32();
      geoset.Name = state.str(80);
    }
    parseExtent(geoset, state);
    const geosetAnimCount = state.int32();
    geoset.Anims = [];
    for (let i = 0; i < geosetAnimCount; ++i) {
      const geosetAnim = {};
      parseExtent(geosetAnim, state);
      geoset.Anims.push(geosetAnim);
    }
    let keyword2 = state.keyword();
    if (model.Version >= 900) {
      while (1) {
        if (state.pos >= state.length) {
          throw new Error("Unexpected EOF");
        }
        if (keyword2 === "TANG") {
          if (geoset.Tangents) {
            throw new Error("Incorrect geoset, multiple Tangents");
          }
          const len = state.int32();
          geoset.Tangents = state.float32Array(len * 4);
        } else if (keyword2 === "SKIN") {
          if (geoset.SkinWeights) {
            throw new Error("Incorrect geoset, multiple SkinWeights");
          }
          const len = state.int32();
          geoset.SkinWeights = state.uint8Array(len);
        } else if (keyword2 === "UVAS") {
          break;
        }
        keyword2 = state.keyword();
      }
    } else if (keyword2 !== "UVAS") {
      throw new Error("Incorrect geosets format");
    }
    const textureChunkCount = state.int32();
    geoset.TVertices = [];
    for (let i = 0; i < textureChunkCount; ++i) {
      state.expectKeyword("UVBS", "Incorrect geosets format");
      const textureCoordsCount = state.int32();
      const tvertices = new Float32Array(textureCoordsCount * 2);
      for (let j = 0; j < textureCoordsCount * 2; ++j) {
        tvertices[j] = state.float32();
      }
      geoset.TVertices.push(tvertices);
    }
    model.Geosets.push(geoset);
  }
}
function parseGeosetAnims(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const animStartPos = state.pos;
    const animSize = state.int32();
    const geosetAnim = {};
    geosetAnim.Alpha = state.float32();
    geosetAnim.Flags = state.int32();
    geosetAnim.Color = new Float32Array(3);
    for (let i = 0; i < 3; ++i) {
      geosetAnim.Color[i] = state.float32();
    }
    geosetAnim.GeosetId = state.int32();
    if (geosetAnim.GeosetId === NONE) {
      geosetAnim.GeosetId = null;
    }
    while (state.pos < animStartPos + animSize) {
      const keyword2 = state.keyword();
      if (keyword2 === "KGAO") {
        geosetAnim.Alpha = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KGAC") {
        geosetAnim.Color = state.animVector(2 /* FLOAT3 */);
      } else {
        throw new Error("Incorrect GeosetAnim chunk data " + keyword2);
      }
    }
    model.GeosetAnims.push(geosetAnim);
  }
}
var MODEL_NODE_NAME_LENGTH = 80;
function parseNode2(model, node, state) {
  const startPos = state.pos;
  const size = state.int32();
  node.Name = state.str(MODEL_NODE_NAME_LENGTH);
  node.ObjectId = state.int32();
  if (node.ObjectId === NONE) {
    node.ObjectId = null;
  }
  node.Parent = state.int32();
  if (node.Parent === NONE) {
    node.Parent = null;
  }
  node.Flags = state.int32();
  while (state.pos < startPos + size) {
    const keyword2 = state.keyword();
    if (keyword2 === "KGTR") {
      node.Translation = state.animVector(2 /* FLOAT3 */);
    } else if (keyword2 === "KGRT") {
      node.Rotation = state.animVector(3 /* FLOAT4 */);
    } else if (keyword2 === "KGSC") {
      node.Scaling = state.animVector(2 /* FLOAT3 */);
    } else {
      throw new Error("Incorrect node chunk data " + keyword2);
    }
  }
  model.Nodes[node.ObjectId] = node;
}
function parseBones(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const bone = {};
    parseNode2(model, bone, state);
    bone.GeosetId = state.int32();
    if (bone.GeosetId === NONE) {
      bone.GeosetId = null;
    }
    bone.GeosetAnimId = state.int32();
    if (bone.GeosetAnimId === NONE) {
      bone.GeosetAnimId = null;
    }
    model.Bones.push(bone);
  }
}
function parseHelpers(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const helper = {};
    parseNode2(model, helper, state);
    model.Helpers.push(helper);
  }
}
var MODEL_ATTACHMENT_PATH_LENGTH = 256;
function parseAttachments(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const attachmentStart = state.pos;
    const attachmentSize = state.int32();
    const attachment = {};
    parseNode2(model, attachment, state);
    attachment.Path = state.str(MODEL_ATTACHMENT_PATH_LENGTH);
    state.int32();
    attachment.AttachmentID = state.int32();
    if (state.pos < attachmentStart + attachmentSize) {
      state.expectKeyword("KATV", "Incorrect attachment chunk data");
      attachment.Visibility = state.animVector(1 /* FLOAT1 */);
    }
    model.Attachments.push(attachment);
  }
}
function parsePivotPoints2(model, state, size) {
  const pointsCount = size / (4 * 3);
  for (let i = 0; i < pointsCount; ++i) {
    model.PivotPoints[i] = new Float32Array(3);
    model.PivotPoints[i][0] = state.float32();
    model.PivotPoints[i][1] = state.float32();
    model.PivotPoints[i][2] = state.float32();
  }
}
function parseEventObjects(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const eventObject = {};
    parseNode2(model, eventObject, state);
    state.expectKeyword("KEVT", "Incorrect EventObject chunk data");
    const eventTrackCount = state.int32();
    eventObject.EventTrack = new Uint32Array(eventTrackCount);
    state.int32();
    for (let i = 0; i < eventTrackCount; ++i) {
      eventObject.EventTrack[i] = state.int32();
    }
    model.EventObjects.push(eventObject);
  }
}
function parseCollisionShapes(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const collisionShape = {};
    parseNode2(model, collisionShape, state);
    collisionShape.Shape = state.int32();
    if (collisionShape.Shape === 0 /* Box */) {
      collisionShape.Vertices = new Float32Array(6);
    } else {
      collisionShape.Vertices = new Float32Array(3);
    }
    for (let i = 0; i < collisionShape.Vertices.length; ++i) {
      collisionShape.Vertices[i] = state.float32();
    }
    if (collisionShape.Shape === 2 /* Sphere */) {
      collisionShape.BoundsRadius = state.float32();
    }
    model.CollisionShapes.push(collisionShape);
  }
}
function parseGlobalSequences2(model, state, size) {
  const startPos = state.pos;
  model.GlobalSequences = [];
  while (state.pos < startPos + size) {
    model.GlobalSequences.push(state.int32());
  }
}
var MODEL_PARTICLE_EMITTER_PATH_LENGTH = 256;
function parseParticleEmitters(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const emitterStart = state.pos;
    const emitterSize = state.int32();
    const emitter = {};
    parseNode2(model, emitter, state);
    emitter.EmissionRate = state.float32();
    emitter.Gravity = state.float32();
    emitter.Longitude = state.float32();
    emitter.Latitude = state.float32();
    emitter.Path = state.str(MODEL_PARTICLE_EMITTER_PATH_LENGTH);
    state.int32();
    emitter.LifeSpan = state.float32();
    emitter.InitVelocity = state.float32();
    while (state.pos < emitterStart + emitterSize) {
      const keyword2 = state.keyword();
      if (keyword2 === "KPEV") {
        emitter.Visibility = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KPEE") {
        emitter.EmissionRate = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KPEG") {
        emitter.Gravity = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KPLN") {
        emitter.Longitude = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KPLT") {
        emitter.Latitude = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KPEL") {
        emitter.LifeSpan = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KPES") {
        emitter.InitVelocity = state.animVector(1 /* FLOAT1 */);
      } else {
        throw new Error("Incorrect particle emitter chunk data " + keyword2);
      }
    }
    model.ParticleEmitters.push(emitter);
  }
}
function parseParticleEmitters2(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const emitterStart = state.pos;
    const emitterSize = state.int32();
    const emitter = {};
    parseNode2(model, emitter, state);
    emitter.Speed = state.float32();
    emitter.Variation = state.float32();
    emitter.Latitude = state.float32();
    emitter.Gravity = state.float32();
    emitter.LifeSpan = state.float32();
    emitter.EmissionRate = state.float32();
    emitter.Width = state.float32();
    emitter.Length = state.float32();
    emitter.FilterMode = state.int32();
    emitter.Rows = state.int32();
    emitter.Columns = state.int32();
    const frameFlags = state.int32();
    emitter.FrameFlags = 0;
    if (frameFlags === 0 || frameFlags === 2) {
      emitter.FrameFlags |= 1 /* Head */;
    }
    if (frameFlags === 1 || frameFlags === 2) {
      emitter.FrameFlags |= 2 /* Tail */;
    }
    emitter.TailLength = state.float32();
    emitter.Time = state.float32();
    emitter.SegmentColor = [];
    for (let i = 0; i < 3; ++i) {
      emitter.SegmentColor[i] = new Float32Array(3);
      for (let j = 0; j < 3; ++j) {
        emitter.SegmentColor[i][j] = state.float32();
      }
    }
    emitter.Alpha = new Uint8Array(3);
    for (let i = 0; i < 3; ++i) {
      emitter.Alpha[i] = state.uint8();
    }
    emitter.ParticleScaling = new Float32Array(3);
    for (let i = 0; i < 3; ++i) {
      emitter.ParticleScaling[i] = state.float32();
    }
    for (const part of ["LifeSpanUVAnim", "DecayUVAnim", "TailUVAnim", "TailDecayUVAnim"]) {
      emitter[part] = new Uint32Array(3);
      for (let i = 0; i < 3; ++i) {
        emitter[part][i] = state.int32();
      }
    }
    emitter.TextureID = state.int32();
    if (emitter.TextureID === NONE) {
      emitter.TextureID = null;
    }
    emitter.Squirt = state.int32() > 0;
    emitter.PriorityPlane = state.int32();
    emitter.ReplaceableId = state.int32();
    while (state.pos < emitterStart + emitterSize) {
      const keyword2 = state.keyword();
      if (keyword2 === "KP2V") {
        emitter.Visibility = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KP2E") {
        emitter.EmissionRate = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KP2W") {
        emitter.Width = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KP2N") {
        emitter.Length = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KP2S") {
        emitter.Speed = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KP2L") {
        emitter.Latitude = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KP2G") {
        emitter.Gravity = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KP2R") {
        emitter.Variation = state.animVector(1 /* FLOAT1 */);
      } else {
        throw new Error("Incorrect particle emitter2 chunk data " + keyword2);
      }
    }
    model.ParticleEmitters2.push(emitter);
  }
}
var MODEL_CAMERA_NAME_LENGTH = 80;
function parseCameras(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const cameraStart = state.pos;
    const cameraSize = state.int32();
    const camera = {};
    camera.Name = state.str(MODEL_CAMERA_NAME_LENGTH);
    camera.Position = new Float32Array(3);
    camera.Position[0] = state.float32();
    camera.Position[1] = state.float32();
    camera.Position[2] = state.float32();
    camera.FieldOfView = state.float32();
    camera.FarClip = state.float32();
    camera.NearClip = state.float32();
    camera.TargetPosition = new Float32Array(3);
    camera.TargetPosition[0] = state.float32();
    camera.TargetPosition[1] = state.float32();
    camera.TargetPosition[2] = state.float32();
    while (state.pos < cameraStart + cameraSize) {
      const keyword2 = state.keyword();
      if (keyword2 === "KCTR") {
        camera.Translation = state.animVector(2 /* FLOAT3 */);
      } else if (keyword2 === "KTTR") {
        camera.TargetTranslation = state.animVector(2 /* FLOAT3 */);
      } else if (keyword2 === "KCRL") {
        camera.Rotation = state.animVector(1 /* FLOAT1 */);
      } else {
        throw new Error("Incorrect camera chunk data " + keyword2);
      }
    }
    model.Cameras.push(camera);
  }
}
function parseLights(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const lightStart = state.pos;
    const lightSize = state.int32();
    const light = {};
    parseNode2(model, light, state);
    light.LightType = state.int32();
    light.AttenuationStart = state.float32();
    light.AttenuationEnd = state.float32();
    light.Color = new Float32Array(3);
    for (let j = 0; j < 3; ++j) {
      light.Color[j] = state.float32();
    }
    light.Intensity = state.float32();
    light.AmbColor = new Float32Array(3);
    for (let j = 0; j < 3; ++j) {
      light.AmbColor[j] = state.float32();
    }
    light.AmbIntensity = state.float32();
    while (state.pos < lightStart + lightSize) {
      const keyword2 = state.keyword();
      if (keyword2 === "KLAV") {
        light.Visibility = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KLAC") {
        light.Color = state.animVector(2 /* FLOAT3 */);
      } else if (keyword2 === "KLAI") {
        light.Intensity = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KLBC") {
        light.AmbColor = state.animVector(2 /* FLOAT3 */);
      } else if (keyword2 === "KLBI") {
        light.AmbIntensity = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KLAS") {
        light.AttenuationStart = state.animVector(0 /* INT1 */);
      } else if (keyword2 === "KLAE") {
        light.AttenuationEnd = state.animVector(0 /* INT1 */);
      } else {
        throw new Error("Incorrect light chunk data " + keyword2);
      }
    }
    model.Lights.push(light);
  }
}
function parseTextureAnims2(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const animStart = state.pos;
    const animSize = state.int32();
    const anim = {};
    while (state.pos < animStart + animSize) {
      const keyword2 = state.keyword();
      if (keyword2 === "KTAT") {
        anim.Translation = state.animVector(2 /* FLOAT3 */);
      } else if (keyword2 === "KTAR") {
        anim.Rotation = state.animVector(3 /* FLOAT4 */);
      } else if (keyword2 === "KTAS") {
        anim.Scaling = state.animVector(2 /* FLOAT3 */);
      } else {
        throw new Error("Incorrect light chunk data " + keyword2);
      }
    }
    model.TextureAnims.push(anim);
  }
}
function parseRibbonEmitters(model, state, size) {
  const startPos = state.pos;
  while (state.pos < startPos + size) {
    const emitterStart = state.pos;
    const emitterSize = state.int32();
    const emitter = {};
    parseNode2(model, emitter, state);
    emitter.HeightAbove = state.float32();
    emitter.HeightBelow = state.float32();
    emitter.Alpha = state.float32();
    emitter.Color = new Float32Array(3);
    for (let j = 0; j < 3; ++j) {
      emitter.Color[j] = state.float32();
    }
    emitter.LifeSpan = state.float32();
    emitter.TextureSlot = state.int32();
    emitter.EmissionRate = state.int32();
    emitter.Rows = state.int32();
    emitter.Columns = state.int32();
    emitter.MaterialID = state.int32();
    emitter.Gravity = state.float32();
    while (state.pos < emitterStart + emitterSize) {
      const keyword2 = state.keyword();
      if (keyword2 === "KRVS") {
        emitter.Visibility = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KRHA") {
        emitter.HeightAbove = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KRHB") {
        emitter.HeightBelow = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KRAL") {
        emitter.Alpha = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KRTX") {
        emitter.TextureSlot = state.animVector(0 /* INT1 */);
      } else {
        throw new Error("Incorrect ribbon emitter chunk data " + keyword2);
      }
    }
    model.RibbonEmitters.push(emitter);
  }
}
function parseFaceFX2(model, state, size) {
  if (model.Version < 900) {
    throw new Error("Mismatched version chunk");
  }
  const startPos = state.pos;
  model.FaceFX = model.FaceFX || [];
  while (state.pos < startPos + size) {
    const faceFX = {
      Name: "",
      Path: ""
    };
    faceFX.Name = state.str(80);
    faceFX.Path = state.str(260);
    model.FaceFX.push(faceFX);
  }
}
function parseBindPose2(model, state, size) {
  if (model.Version < 900) {
    throw new Error("Mismatched version chunk");
  }
  const startPos = state.pos;
  model.BindPoses = model.BindPoses || [];
  const len = state.int32();
  const bindPose = {
    Matrices: []
  };
  for (let i = 0; i < len; ++i) {
    const matrix = state.float32Array(12);
    bindPose.Matrices.push(matrix);
  }
  model.BindPoses.push(bindPose);
  if (state.pos !== startPos + size) {
    throw new Error("Mismatched BindPose data");
  }
}
function parseParticleEmitterPopcorn2(model, state, size) {
  if (model.Version < 900) {
    throw new Error("Mismatched version chunk");
  }
  const startPos = state.pos;
  model.ParticleEmitterPopcorns = model.ParticleEmitterPopcorns || [];
  while (state.pos < startPos + size) {
    const emitterStart = state.pos;
    const emitterSize = state.int32();
    const emitter = {};
    parseNode2(model, emitter, state);
    emitter.LifeSpan = state.float32();
    emitter.EmissionRate = state.float32();
    emitter.Speed = state.float32();
    emitter.Color = state.float32Array(3);
    emitter.Alpha = state.float32();
    emitter.ReplaceableId = state.int32();
    emitter.Path = state.str(260);
    emitter.AnimVisibilityGuide = state.str(260);
    while (state.pos < emitterStart + emitterSize) {
      const keyword2 = state.keyword();
      if (keyword2 === "KPPA") {
        emitter.Alpha = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KPPC") {
        emitter.Color = state.animVector(2 /* FLOAT3 */);
      } else if (keyword2 === "KPPE") {
        emitter.EmissionRate = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KPPL") {
        emitter.LifeSpan = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KPPS") {
        emitter.Speed = state.animVector(1 /* FLOAT1 */);
      } else if (keyword2 === "KPPV") {
        emitter.Visibility = state.animVector(1 /* FLOAT1 */);
      } else {
        throw new Error("Incorrect particle emitter popcorn chunk data " + keyword2);
      }
    }
    model.ParticleEmitterPopcorns.push(emitter);
  }
}
var parsers2 = {
  VERS: parseVersion2,
  MODL: parseModelInfo2,
  SEQS: parseSequences2,
  MTLS: parseMaterials2,
  TEXS: parseTextures2,
  GEOS: parseGeosets,
  GEOA: parseGeosetAnims,
  BONE: parseBones,
  HELP: parseHelpers,
  ATCH: parseAttachments,
  PIVT: parsePivotPoints2,
  EVTS: parseEventObjects,
  CLID: parseCollisionShapes,
  GLBS: parseGlobalSequences2,
  PREM: parseParticleEmitters,
  PRE2: parseParticleEmitters2,
  CAMS: parseCameras,
  LITE: parseLights,
  TXAN: parseTextureAnims2,
  RIBB: parseRibbonEmitters,
  FAFX: parseFaceFX2,
  BPOS: parseBindPose2,
  CORN: parseParticleEmitterPopcorn2
};
function parse2(arrayBuffer) {
  const state = new State2(arrayBuffer);
  if (state.keyword() !== "MDLX") {
    throw new Error("Not a mdx model");
  }
  const model = {
    // default
    Version: 800,
    Info: {
      Name: "",
      MinimumExtent: null,
      MaximumExtent: null,
      BoundsRadius: 0,
      BlendTime: 150
    },
    Sequences: [],
    GlobalSequences: [],
    Textures: [],
    Materials: [],
    TextureAnims: [],
    Geosets: [],
    GeosetAnims: [],
    Bones: [],
    Helpers: [],
    Attachments: [],
    EventObjects: [],
    ParticleEmitters: [],
    ParticleEmitters2: [],
    Cameras: [],
    Lights: [],
    RibbonEmitters: [],
    CollisionShapes: [],
    PivotPoints: [],
    Nodes: []
  };
  while (state.pos < state.length) {
    const keyword2 = state.keyword();
    const size = state.int32();
    if (keyword2 in parsers2) {
      parsers2[keyword2](model, state, size);
    } else {
      state.pos += size;
    }
  }
  for (let i = 0; i < model.Nodes.length; ++i) {
    if (model.Nodes[i] && model.PivotPoints[i]) {
      model.Nodes[i].PivotPoint = model.PivotPoints[i];
    }
  }
  model.Info.NumGeosets = model.Geosets.length;
  model.Info.NumGeosetAnims = model.GeosetAnims.length;
  model.Info.NumBones = model.Bones.length;
  model.Info.NumLights = model.Lights.length;
  model.Info.NumAttachments = model.Attachments.length;
  model.Info.NumEvents = model.EventObjects.length;
  model.Info.NumParticleEmitters = model.ParticleEmitters.length;
  model.Info.NumParticleEmitters2 = model.ParticleEmitters2.length;
  model.Info.NumRibbonEmitters = model.RibbonEmitters.length;
  return model;
}

// src/mdx/generate.ts
var BIG_ENDIAN2 = true;
var NONE2 = -1;
var Stream = class {
  ab;
  uint;
  view;
  pos;
  constructor(arrayBuffer) {
    this.ab = arrayBuffer;
    this.uint = new Uint8Array(this.ab);
    this.view = new DataView(this.ab);
    this.pos = 0;
  }
  keyword(keyword2) {
    this.uint[this.pos] = keyword2.charCodeAt(0);
    this.uint[this.pos + 1] = keyword2.charCodeAt(1);
    this.uint[this.pos + 2] = keyword2.charCodeAt(2);
    this.uint[this.pos + 3] = keyword2.charCodeAt(3);
    this.pos += 4;
  }
  uint8(num) {
    this.view.setUint8(this.pos, num);
    this.pos += 1;
  }
  uint16(num) {
    this.view.setUint16(this.pos, num, BIG_ENDIAN2);
    this.pos += 2;
  }
  int32(num) {
    this.view.setInt32(this.pos, num, BIG_ENDIAN2);
    this.pos += 4;
  }
  uint32(num) {
    this.view.setUint32(this.pos, num, BIG_ENDIAN2);
    this.pos += 4;
  }
  float32(num) {
    this.view.setFloat32(this.pos, num, BIG_ENDIAN2);
    this.pos += 4;
  }
  float32Array(arr) {
    for (let i = 0; i < arr.length; ++i) {
      this.float32(arr[i]);
    }
  }
  uint8Array(arr) {
    for (let i = 0; i < arr.length; ++i) {
      this.uint8(arr[i]);
    }
  }
  uint16Array(arr) {
    for (let i = 0; i < arr.length; ++i) {
      this.uint16(arr[i]);
    }
  }
  int32Array(arr) {
    for (let i = 0; i < arr.length; ++i) {
      this.int32(arr[i]);
    }
  }
  uint32Array(arr) {
    for (let i = 0; i < arr.length; ++i) {
      this.uint32(arr[i]);
    }
  }
  str(str, len) {
    for (let i = 0; i < len; ++i, ++this.pos) {
      this.uint[this.pos] = i < str.length ? str.charCodeAt(i) : 0;
    }
  }
  animVector(animVector, type) {
    const isInt = type === 0 /* INT1 */;
    this.int32(animVector.Keys.length);
    this.int32(animVector.LineType);
    this.int32(animVector.GlobalSeqId !== null ? animVector.GlobalSeqId : NONE2);
    for (const keyFrame of animVector.Keys) {
      this.int32(keyFrame.Frame);
      if (isInt) {
        this.int32Array(keyFrame.Vector);
      } else {
        this.float32Array(keyFrame.Vector);
      }
      if (animVector.LineType === 2 /* Hermite */ || animVector.LineType === 3 /* Bezier */) {
        if (isInt) {
          this.int32Array(keyFrame.InTan);
          this.int32Array(keyFrame.OutTan);
        } else {
          this.float32Array(keyFrame.InTan);
          this.float32Array(keyFrame.OutTan);
        }
      }
    }
  }
};
function generateExtent(obj, stream) {
  stream.float32(obj.BoundsRadius || 0);
  for (const key of ["MinimumExtent", "MaximumExtent"]) {
    stream.float32Array(obj[key]);
  }
}
var animVectorSize3 = {
  [0 /* INT1 */]: 1,
  [1 /* FLOAT1 */]: 1,
  [2 /* FLOAT3 */]: 3,
  [3 /* FLOAT4 */]: 4
};
function byteLengthAnimVector(animVector, type) {
  return 4 + 4 + 4 + animVector.Keys.length * (4 + 4 * animVectorSize3[type] * (animVector.LineType === 2 /* Hermite */ || animVector.LineType === 3 /* Bezier */ ? 3 : 1));
}
function sum(arr) {
  return arr.reduce((a, b) => {
    return a + b;
  }, 0);
}
function byteLengthVersion() {
  return 4 + 4 + 4;
}
function generateVersion2(model, stream) {
  stream.keyword("VERS");
  stream.int32(4);
  stream.int32(model.Version);
}
var MODEL_NAME_LENGTH2 = 336;
function byteLengthModelInfo() {
  return 4 + 4 + MODEL_NAME_LENGTH2 + 4 + 4 * 7 + 4;
}
function generateModelInfo(model, stream) {
  stream.keyword("MODL");
  stream.int32(byteLengthModelInfo() - 8);
  stream.str(model.Info.Name, MODEL_NAME_LENGTH2);
  stream.int32(0);
  generateExtent(model.Info, stream);
  stream.int32(model.Info.BlendTime);
}
var MODEL_SEQUENCE_NAME_LENGTH2 = 80;
function byteLengthSequence() {
  return MODEL_SEQUENCE_NAME_LENGTH2 + 4 * 2 + 4 + 4 + 4 + 4 + 4 * 7;
}
function byteLengthSequences(model) {
  if (!model.Sequences.length) {
    return 0;
  }
  return 4 + 4 + sum(model.Sequences.map(byteLengthSequence));
}
function generateSequences2(model, stream) {
  if (!model.Sequences.length) {
    return;
  }
  stream.keyword("SEQS");
  stream.int32(byteLengthSequences(model) - 8);
  for (const sequence of model.Sequences) {
    stream.str(sequence.Name, MODEL_SEQUENCE_NAME_LENGTH2);
    stream.int32(sequence.Interval[0]);
    stream.int32(sequence.Interval[1]);
    stream.float32(sequence.MoveSpeed);
    stream.int32(sequence.NonLooping ? 1 : 0);
    stream.float32(sequence.Rarity);
    stream.int32(0);
    generateExtent(sequence, stream);
  }
}
function byteLengthGlobalSequences(model) {
  if (!model.GlobalSequences || !model.GlobalSequences.length) {
    return 0;
  }
  return 4 + 4 + 4 * model.GlobalSequences.length;
}
function generateGlobalSequences2(model, stream) {
  if (!model.GlobalSequences || !model.GlobalSequences.length) {
    return;
  }
  stream.keyword("GLBS");
  stream.int32(model.GlobalSequences.length * 4);
  for (const duration of model.GlobalSequences) {
    stream.int32(duration);
  }
}
function byteLengthLayer(model, layer) {
  return 4 + 4 + 4 + 4 + 4 + 4 + 4 + (model.Version >= 900 ? 4 : 0) + (model.Version >= 1e3 ? 4 * 3 + 4 + 4 : 0) + (model.Version >= 1100 ? 4 + 4 + LAYER_TEXTURE_ID_MAP.reduce((acc, name) => {
    return acc + (typeof layer[name] !== "undefined" ? 4 + 4 + (typeof layer[name] === "object" ? 4 + byteLengthAnimVector(layer[name], 0 /* INT1 */) : 0) : 0);
  }, 0) : 0) + (layer.Alpha !== null && typeof layer.Alpha !== "number" ? 4 + byteLengthAnimVector(layer.Alpha, 1 /* FLOAT1 */) : 0) + (model.Version < 1100 && layer.TextureID !== null && typeof layer.TextureID !== "number" ? 4 + byteLengthAnimVector(layer.TextureID, 0 /* INT1 */) : 0) + (model.Version >= 900 && layer.EmissiveGain !== void 0 && layer.EmissiveGain !== null && typeof layer.EmissiveGain !== "number" ? 4 + byteLengthAnimVector(layer.EmissiveGain, 1 /* FLOAT1 */) : 0) + (model.Version >= 1e3 && layer.FresnelColor !== void 0 && layer.FresnelColor !== null && !(layer.FresnelColor instanceof Float32Array) ? 4 + byteLengthAnimVector(layer.FresnelColor, 2 /* FLOAT3 */) : 0) + (model.Version >= 1e3 && layer.FresnelOpacity !== void 0 && layer.FresnelOpacity !== null && typeof layer.FresnelOpacity !== "number" ? 4 + byteLengthAnimVector(layer.FresnelOpacity, 1 /* FLOAT1 */) : 0) + (model.Version >= 1e3 && layer.FresnelTeamColor !== void 0 && layer.FresnelTeamColor !== null && typeof layer.FresnelTeamColor !== "number" ? 4 + byteLengthAnimVector(layer.FresnelTeamColor, 1 /* FLOAT1 */) : 0);
}
function byteLengthMaterial(model, material) {
  return 4 + 4 + 4 + 4 + 4 + (model.Version >= 900 && model.Version < 1100 ? 80 : 0) + sum(material.Layers.map((layer) => byteLengthLayer(model, layer)));
}
function byteLengthMaterials(model) {
  if (!model.Materials.length) {
    return 0;
  }
  return 4 + 4 + sum(model.Materials.map((material) => byteLengthMaterial(model, material)));
}
function generateMaterials2(model, stream) {
  if (!model.Materials.length) {
    return;
  }
  stream.keyword("MTLS");
  stream.int32(byteLengthMaterials(model) - 8);
  for (const material of model.Materials) {
    stream.int32(byteLengthMaterial(model, material));
    stream.int32(material.PriorityPlane);
    stream.int32(material.RenderMode);
    if (model.Version >= 900 && model.Version < 1100) {
      stream.str(material.Shader || "", 80);
    }
    stream.keyword("LAYS");
    stream.int32(material.Layers.length);
    for (const layer of material.Layers) {
      stream.int32(byteLengthLayer(model, layer));
      stream.int32(layer.FilterMode);
      stream.int32(layer.Shading);
      stream.int32(model.Version < 1100 && typeof layer.TextureID === "number" ? layer.TextureID : 0);
      stream.int32(layer.TVertexAnimId !== null ? layer.TVertexAnimId : NONE2);
      stream.int32(layer.CoordId);
      stream.float32(typeof layer.Alpha === "number" ? layer.Alpha : 1);
      if (model.Version >= 900) {
        stream.float32(typeof layer.EmissiveGain === "number" ? layer.EmissiveGain : 1);
        if (model.Version >= 1e3) {
          stream.float32Array(layer.FresnelColor instanceof Float32Array ? layer.FresnelColor : new Float32Array([1, 1, 1]));
          stream.float32(typeof layer.FresnelOpacity === "number" ? layer.FresnelOpacity : 0);
          stream.float32(typeof layer.FresnelTeamColor === "number" ? layer.FresnelTeamColor : 0);
        }
      }
      if (model.Version >= 1100) {
        stream.int32(layer.ShaderTypeId || 0);
        const textures = LAYER_TEXTURE_ID_MAP.filter((name) => layer[name] !== void 0).length;
        stream.int32(textures);
        for (let i = 0; i < LAYER_TEXTURE_ID_MAP.length; ++i) {
          const id = layer[LAYER_TEXTURE_ID_MAP[i]];
          if (id === void 0) {
            continue;
          }
          stream.int32(typeof id === "number" ? id : 0);
          stream.int32(typeof id === "number" ? i : 0);
          if (typeof id === "object") {
            stream.keyword("KMTF");
            stream.animVector(id, 0 /* INT1 */);
          }
        }
      }
      if (layer.Alpha && typeof layer.Alpha !== "number") {
        stream.keyword("KMTA");
        stream.animVector(layer.Alpha, 1 /* FLOAT1 */);
      }
      if (model.Version < 1100 && layer.TextureID && typeof layer.TextureID !== "number") {
        stream.keyword("KMTF");
        stream.animVector(layer.TextureID, 0 /* INT1 */);
      }
      if (model.Version >= 900 && layer.EmissiveGain && typeof layer.EmissiveGain !== "number") {
        stream.keyword("KMTE");
        stream.animVector(layer.EmissiveGain, 1 /* FLOAT1 */);
      }
      if (model.Version >= 1e3 && layer.FresnelColor && !(layer.FresnelColor instanceof Float32Array)) {
        stream.keyword("KFC3");
        stream.animVector(layer.FresnelColor, 2 /* FLOAT3 */);
      }
      if (model.Version >= 1e3 && layer.FresnelOpacity && typeof layer.FresnelOpacity !== "number") {
        stream.keyword("KFCA");
        stream.animVector(layer.FresnelOpacity, 1 /* FLOAT1 */);
      }
      if (model.Version >= 1e3 && layer.FresnelTeamColor && typeof layer.FresnelTeamColor !== "number") {
        stream.keyword("KFTC");
        stream.animVector(layer.FresnelTeamColor, 1 /* FLOAT1 */);
      }
    }
  }
}
var MODEL_TEXTURE_PATH_LENGTH2 = 256;
function byteLengthTexture() {
  return 4 + MODEL_TEXTURE_PATH_LENGTH2 + 4 + 4;
}
function byteLengthTextures(model) {
  if (!model.Textures.length) {
    return 0;
  }
  return 4 + 4 + sum(model.Textures.map((_texture) => byteLengthTexture()));
}
function generateTextures2(model, stream) {
  if (!model.Textures.length) {
    return;
  }
  stream.keyword("TEXS");
  stream.int32(byteLengthTextures(model) - 8);
  for (const texture of model.Textures) {
    stream.int32(texture.ReplaceableId);
    stream.str(texture.Image, MODEL_TEXTURE_PATH_LENGTH2);
    stream.int32(0);
    stream.int32(texture.Flags);
  }
}
function byteLengthTextureAnim(anim) {
  return 4 + (anim.Translation ? 4 + byteLengthAnimVector(anim.Translation, 2 /* FLOAT3 */) : 0) + (anim.Rotation ? 4 + byteLengthAnimVector(anim.Rotation, 3 /* FLOAT4 */) : 0) + (anim.Scaling ? 4 + byteLengthAnimVector(anim.Scaling, 2 /* FLOAT3 */) : 0);
}
function byteLengthTextureAnims(model) {
  if (!model.TextureAnims || !model.TextureAnims.length) {
    return 0;
  }
  return 4 + 4 + sum(model.TextureAnims.map((anim) => byteLengthTextureAnim(anim)));
}
function generateTextureAnims2(model, stream) {
  if (!model.TextureAnims || !model.TextureAnims.length) {
    return;
  }
  stream.keyword("TXAN");
  stream.int32(byteLengthTextureAnims(model) - 8);
  for (const anim of model.TextureAnims) {
    stream.int32(byteLengthTextureAnim(anim));
    if (anim.Translation) {
      stream.keyword("KTAT");
      stream.animVector(anim.Translation, 2 /* FLOAT3 */);
    }
    if (anim.Rotation) {
      stream.keyword("KTAR");
      stream.animVector(anim.Rotation, 3 /* FLOAT4 */);
    }
    if (anim.Scaling) {
      stream.keyword("KTAS");
      stream.animVector(anim.Scaling, 2 /* FLOAT3 */);
    }
  }
}
function byteLengthGeoset(model, geoset) {
  return 4 + 4 + 4 + 4 * geoset.Vertices.length + 4 + 4 + 4 * geoset.Normals.length + 4 + 4 + 4 + 4 + 4 + 4 + 4 + 4 + 2 * geoset.Faces.length + 4 + 4 + geoset.VertexGroup.length + 4 + 4 + 4 * geoset.Groups.length + 4 + 4 + 4 * geoset.TotalGroupsCount + 4 + 4 + 4 + (model.Version >= 900 ? 4 + 80 : 0) + (model.Version >= 900 && geoset.Tangents?.length ? 4 + 4 + 4 * geoset.Tangents.length : 0) + (model.Version >= 900 && geoset.SkinWeights?.length ? 4 + 4 + geoset.SkinWeights.length : 0) + 4 * 7 + 4 + 4 * 7 * geoset.Anims.length + 4 + 4 + sum(geoset.TVertices.map(
    (tvertices) => 4 + 4 + 4 * tvertices.length
    /* texture coord data */
  ));
}
function byteLengthGeosets(model) {
  if (!model.Geosets.length) {
    return 0;
  }
  return 4 + 4 + sum(model.Geosets.map((geoset) => byteLengthGeoset(model, geoset)));
}
function generateGeosets2(model, stream) {
  if (!model.Geosets.length) {
    return;
  }
  stream.keyword("GEOS");
  stream.int32(byteLengthGeosets(model) - 8);
  for (const geoset of model.Geosets) {
    stream.int32(byteLengthGeoset(model, geoset));
    stream.keyword("VRTX");
    stream.int32(geoset.Vertices.length / 3);
    stream.float32Array(geoset.Vertices);
    stream.keyword("NRMS");
    stream.int32(geoset.Normals.length / 3);
    stream.float32Array(geoset.Normals);
    stream.keyword("PTYP");
    stream.int32(1);
    stream.int32(4);
    stream.keyword("PCNT");
    stream.int32(1);
    stream.int32(geoset.Faces.length);
    stream.keyword("PVTX");
    stream.int32(geoset.Faces.length);
    stream.uint16Array(geoset.Faces);
    stream.keyword("GNDX");
    stream.int32(geoset.VertexGroup.length);
    stream.uint8Array(geoset.VertexGroup);
    stream.keyword("MTGC");
    stream.int32(geoset.Groups.length);
    for (let i = 0; i < geoset.Groups.length; ++i) {
      stream.int32(geoset.Groups[i].length);
    }
    stream.keyword("MATS");
    stream.int32(geoset.TotalGroupsCount);
    for (const group of geoset.Groups) {
      for (const index of group) {
        stream.int32(index);
      }
    }
    stream.int32(geoset.MaterialID);
    stream.int32(geoset.SelectionGroup);
    stream.int32(geoset.Unselectable ? 4 : 0);
    if (model.Version >= 900) {
      stream.int32(typeof geoset.LevelOfDetail === "number" ? geoset.LevelOfDetail : -1);
      stream.str(geoset.Name || "", 80);
    }
    generateExtent(geoset, stream);
    stream.int32(geoset.Anims.length);
    for (const anim of geoset.Anims) {
      generateExtent(anim, stream);
    }
    if (model.Version >= 900) {
      if (geoset.Tangents && geoset.Tangents.length) {
        stream.keyword("TANG");
        stream.int32(geoset.Tangents.length / 4);
        stream.float32Array(geoset.Tangents);
      }
      if (geoset.SkinWeights && geoset.SkinWeights.length) {
        stream.keyword("SKIN");
        stream.int32(geoset.SkinWeights.length);
        stream.uint8Array(geoset.SkinWeights);
      }
    }
    stream.keyword("UVAS");
    stream.int32(geoset.TVertices.length);
    for (const tvertices of geoset.TVertices) {
      stream.keyword("UVBS");
      stream.int32(tvertices.length / 2);
      stream.float32Array(tvertices);
    }
  }
}
function byteLengthGeosetAnim(anim) {
  return 4 + 4 + 4 + 4 * 3 + 4 + (typeof anim.Alpha !== "number" ? 4 + byteLengthAnimVector(anim.Alpha, 1 /* FLOAT1 */) : 0) + (anim.Color && !(anim.Color instanceof Float32Array) ? 4 + byteLengthAnimVector(anim.Color, 2 /* FLOAT3 */) : 0);
}
function byteLengthGeosetAnims(model) {
  if (!model.GeosetAnims.length) {
    return 0;
  }
  return 4 + 4 + sum(model.GeosetAnims.map((anim) => byteLengthGeosetAnim(anim)));
}
function generateGeosetAnims2(model, stream) {
  if (!model.GeosetAnims.length) {
    return;
  }
  stream.keyword("GEOA");
  stream.int32(byteLengthGeosetAnims(model) - 8);
  for (const anim of model.GeosetAnims) {
    stream.int32(byteLengthGeosetAnim(anim));
    stream.float32(typeof anim.Alpha === "number" ? anim.Alpha : 1);
    stream.int32(anim.Flags);
    if (anim.Color && anim.Color instanceof Float32Array) {
      stream.float32(anim.Color[0]);
      stream.float32(anim.Color[1]);
      stream.float32(anim.Color[2]);
    } else {
      stream.float32(1);
      stream.float32(1);
      stream.float32(1);
    }
    stream.int32(anim.GeosetId !== null ? anim.GeosetId : NONE2);
    if (anim.Alpha !== null && typeof anim.Alpha !== "number") {
      stream.keyword("KGAO");
      stream.animVector(anim.Alpha, 1 /* FLOAT1 */);
    }
    if (anim.Color && !(anim.Color instanceof Float32Array)) {
      stream.keyword("KGAC");
      stream.animVector(anim.Color, 2 /* FLOAT3 */);
    }
  }
}
var MODEL_NODE_NAME_LENGTH2 = 80;
function byteLengthNode(node) {
  return 4 + MODEL_NODE_NAME_LENGTH2 + 4 + 4 + 4 + (node.Translation ? 4 + byteLengthAnimVector(node.Translation, 2 /* FLOAT3 */) : 0) + (node.Rotation ? 4 + byteLengthAnimVector(node.Rotation, 3 /* FLOAT4 */) : 0) + (node.Scaling ? 4 + byteLengthAnimVector(node.Scaling, 2 /* FLOAT3 */) : 0);
}
function byteLengthBone(bone) {
  return byteLengthNode(bone) + 4 + 4;
}
function byteLengthBones(model) {
  if (!model.Bones.length) {
    return 0;
  }
  return 4 + 4 + sum(model.Bones.map(byteLengthBone));
}
function generateNode(node, stream) {
  stream.int32(byteLengthNode(node));
  stream.str(node.Name, MODEL_NODE_NAME_LENGTH2);
  stream.int32(node.ObjectId !== null ? node.ObjectId : NONE2);
  stream.int32(node.Parent !== null ? node.Parent : NONE2);
  stream.int32(node.Flags);
  if (node.Translation) {
    stream.keyword("KGTR");
    stream.animVector(node.Translation, 2 /* FLOAT3 */);
  }
  if (node.Rotation) {
    stream.keyword("KGRT");
    stream.animVector(node.Rotation, 3 /* FLOAT4 */);
  }
  if (node.Scaling) {
    stream.keyword("KGSC");
    stream.animVector(node.Scaling, 2 /* FLOAT3 */);
  }
}
function generateBones2(model, stream) {
  if (!model.Bones.length) {
    return;
  }
  stream.keyword("BONE");
  stream.int32(byteLengthBones(model) - 8);
  for (const bone of model.Bones) {
    generateNode(bone, stream);
    stream.int32(bone.GeosetId !== null ? bone.GeosetId : NONE2);
    stream.int32(bone.GeosetAnimId !== null ? bone.GeosetAnimId : NONE2);
  }
}
function byteLengthLight(light) {
  return 4 + byteLengthNode(light) + 4 + 4 + 4 + 4 * 3 + 4 + 4 * 3 + 4 + (light.Visibility ? 4 + byteLengthAnimVector(light.Visibility, 1 /* FLOAT1 */) : 0) + (light.Color && !(light.Color instanceof Float32Array) ? 4 + byteLengthAnimVector(light.Color, 2 /* FLOAT3 */) : 0) + (light.Intensity && typeof light.Intensity !== "number" ? 4 + byteLengthAnimVector(light.Intensity, 1 /* FLOAT1 */) : 0) + (light.AttenuationStart && typeof light.AttenuationStart !== "number" ? 4 + byteLengthAnimVector(light.AttenuationStart, 1 /* FLOAT1 */) : 0) + (light.AttenuationEnd && typeof light.AttenuationEnd !== "number" ? 4 + byteLengthAnimVector(light.AttenuationEnd, 1 /* FLOAT1 */) : 0) + (light.AmbColor && !(light.AmbColor instanceof Float32Array) ? 4 + byteLengthAnimVector(light.AmbColor, 2 /* FLOAT3 */) : 0) + (light.AmbIntensity && typeof light.AmbIntensity !== "number" ? 4 + byteLengthAnimVector(light.AmbIntensity, 1 /* FLOAT1 */) : 0);
}
function byteLengthLights(model) {
  if (!model.Lights.length) {
    return 0;
  }
  return 4 + 4 + sum(model.Lights.map(byteLengthLight));
}
function generateLights2(model, stream) {
  if (!model.Lights.length) {
    return;
  }
  stream.keyword("LITE");
  stream.int32(byteLengthLights(model) - 8);
  for (const light of model.Lights) {
    stream.int32(byteLengthLight(light));
    generateNode(light, stream);
    stream.int32(light.LightType);
    stream.float32(typeof light.AttenuationStart === "number" ? light.AttenuationStart : 0);
    stream.float32(typeof light.AttenuationEnd === "number" ? light.AttenuationEnd : 0);
    if (light.Color instanceof Float32Array) {
      stream.float32(light.Color[0]);
      stream.float32(light.Color[1]);
      stream.float32(light.Color[2]);
    } else {
      stream.float32(1);
      stream.float32(1);
      stream.float32(1);
    }
    stream.float32(typeof light.Intensity === "number" ? light.Intensity : 0);
    if (light.AmbColor instanceof Float32Array) {
      stream.float32(light.AmbColor[0]);
      stream.float32(light.AmbColor[1]);
      stream.float32(light.AmbColor[2]);
    } else {
      stream.float32(1);
      stream.float32(1);
      stream.float32(1);
    }
    stream.float32(typeof light.AmbIntensity === "number" ? light.AmbIntensity : 0);
    if (light.Intensity && typeof light.Intensity !== "number") {
      stream.keyword("KLAI");
      stream.animVector(light.Intensity, 1 /* FLOAT1 */);
    }
    if (light.Visibility) {
      stream.keyword("KLAV");
      stream.animVector(light.Visibility, 1 /* FLOAT1 */);
    }
    if (light.Color && !(light.Color instanceof Float32Array)) {
      stream.keyword("KLAC");
      stream.animVector(light.Color, 2 /* FLOAT3 */);
    }
    if (light.AmbColor && !(light.AmbColor instanceof Float32Array)) {
      stream.keyword("KLBC");
      stream.animVector(light.AmbColor, 2 /* FLOAT3 */);
    }
    if (light.AmbIntensity && typeof light.AmbIntensity !== "number") {
      stream.keyword("KLBI");
      stream.animVector(light.AmbIntensity, 1 /* FLOAT1 */);
    }
    if (light.AttenuationStart && typeof light.AttenuationStart !== "number") {
      stream.keyword("KLAS");
      stream.animVector(light.AttenuationStart, 0 /* INT1 */);
    }
    if (light.AttenuationEnd && typeof light.AttenuationEnd !== "number") {
      stream.keyword("KLAE");
      stream.animVector(light.AttenuationEnd, 0 /* INT1 */);
    }
  }
}
function byteLengthHelpers(model) {
  if (model.Helpers.length === 0) {
    return 0;
  }
  return 4 + 4 + sum(model.Helpers.map(byteLengthNode));
}
function generateHelpers2(model, stream) {
  if (model.Helpers.length === 0) {
    return;
  }
  stream.keyword("HELP");
  stream.int32(byteLengthHelpers(model) - 8);
  for (const helper of model.Helpers) {
    generateNode(helper, stream);
  }
}
var MODEL_ATTACHMENT_PATH_LENGTH2 = 256;
function byteLengthAttachment(attachment) {
  return 4 + byteLengthNode(attachment) + MODEL_ATTACHMENT_PATH_LENGTH2 + 4 + 4 + (attachment.Visibility ? 4 + byteLengthAnimVector(attachment.Visibility, 1 /* FLOAT1 */) : 0);
}
function byteLengthAttachments(model) {
  if (model.Attachments.length === 0) {
    return 0;
  }
  return 4 + 4 + sum(model.Attachments.map(byteLengthAttachment));
}
function generateAttachments2(model, stream) {
  if (model.Attachments.length === 0) {
    return;
  }
  stream.keyword("ATCH");
  stream.int32(byteLengthAttachments(model) - 8);
  for (const attachment of model.Attachments) {
    stream.int32(byteLengthAttachment(attachment));
    generateNode(attachment, stream);
    stream.str(attachment.Path || "", MODEL_ATTACHMENT_PATH_LENGTH2);
    stream.int32(0);
    stream.int32(attachment.AttachmentID);
    if (attachment.Visibility) {
      stream.keyword("KATV");
      stream.animVector(attachment.Visibility, 1 /* FLOAT1 */);
    }
  }
}
function byteLengthPivotPoints(model) {
  if (!model.PivotPoints.length) {
    return 0;
  }
  return 4 + 4 + 4 * 3 * model.PivotPoints.length;
}
function generatePivotPoints2(model, stream) {
  if (!model.PivotPoints.length) {
    return;
  }
  stream.keyword("PIVT");
  stream.int32(model.PivotPoints.length * 4 * 3);
  for (const point of model.PivotPoints) {
    stream.float32Array(point);
  }
}
var MODEL_PARTICLE_EMITTER_PATH_LENGTH2 = 256;
function byteLengthParticleEmitter(emitter) {
  return 4 + byteLengthNode(emitter) + 4 + 4 + 4 + 4 + MODEL_PARTICLE_EMITTER_PATH_LENGTH2 + 4 + 4 + 4 + (emitter.Visibility && typeof emitter.Visibility !== "number" ? 4 + byteLengthAnimVector(emitter.Visibility, 1 /* FLOAT1 */) : 0) + (emitter.EmissionRate && typeof emitter.EmissionRate !== "number" ? 4 + byteLengthAnimVector(emitter.EmissionRate, 1 /* FLOAT1 */) : 0) + (emitter.Gravity && typeof emitter.Gravity !== "number" ? 4 + byteLengthAnimVector(emitter.Gravity, 1 /* FLOAT1 */) : 0) + (emitter.Longitude && typeof emitter.Longitude !== "number" ? 4 + byteLengthAnimVector(emitter.Longitude, 1 /* FLOAT1 */) : 0) + (emitter.Latitude && typeof emitter.Latitude !== "number" ? 4 + byteLengthAnimVector(emitter.Latitude, 1 /* FLOAT1 */) : 0) + (emitter.LifeSpan && typeof emitter.LifeSpan !== "number" ? 4 + byteLengthAnimVector(emitter.LifeSpan, 1 /* FLOAT1 */) : 0) + (emitter.InitVelocity && typeof emitter.InitVelocity !== "number" ? 4 + byteLengthAnimVector(emitter.InitVelocity, 1 /* FLOAT1 */) : 0);
}
function byteLengthParticleEmitters(model) {
  if (!model.ParticleEmitters.length) {
    return 0;
  }
  return 4 + 4 + sum(model.ParticleEmitters.map(byteLengthParticleEmitter));
}
function generateParticleEmitters3(model, stream) {
  if (!model.ParticleEmitters.length) {
    return;
  }
  stream.keyword("PREM");
  stream.int32(byteLengthParticleEmitters(model) - 8);
  for (const emitter of model.ParticleEmitters) {
    stream.int32(byteLengthParticleEmitter(emitter));
    generateNode(emitter, stream);
    stream.float32(typeof emitter.EmissionRate === "number" ? emitter.EmissionRate : 0);
    stream.float32(typeof emitter.Gravity === "number" ? emitter.Gravity : 0);
    stream.float32(typeof emitter.Longitude === "number" ? emitter.Longitude : 0);
    stream.float32(typeof emitter.Latitude === "number" ? emitter.Latitude : 0);
    stream.str(emitter.Path, MODEL_PARTICLE_EMITTER_PATH_LENGTH2);
    stream.int32(0);
    stream.float32(typeof emitter.LifeSpan === "number" ? emitter.LifeSpan : 0);
    stream.float32(typeof emitter.InitVelocity === "number" ? emitter.InitVelocity : 0);
    if (emitter.Visibility && typeof emitter.Visibility !== "number") {
      stream.keyword("KPEV");
      stream.animVector(emitter.Visibility, 1 /* FLOAT1 */);
    }
    if (emitter.EmissionRate && typeof emitter.EmissionRate !== "number") {
      stream.keyword("KPEE");
      stream.animVector(emitter.EmissionRate, 1 /* FLOAT1 */);
    }
    if (emitter.Gravity && typeof emitter.Gravity !== "number") {
      stream.keyword("KPEG");
      stream.animVector(emitter.Gravity, 1 /* FLOAT1 */);
    }
    if (emitter.Longitude && typeof emitter.Longitude !== "number") {
      stream.keyword("KPLN");
      stream.animVector(emitter.Longitude, 1 /* FLOAT1 */);
    }
    if (emitter.Latitude && typeof emitter.Latitude !== "number") {
      stream.keyword("KPLT");
      stream.animVector(emitter.Latitude, 1 /* FLOAT1 */);
    }
    if (emitter.LifeSpan && typeof emitter.LifeSpan !== "number") {
      stream.keyword("KPEL");
      stream.animVector(emitter.LifeSpan, 1 /* FLOAT1 */);
    }
    if (emitter.InitVelocity && typeof emitter.InitVelocity !== "number") {
      stream.keyword("KPES");
      stream.animVector(emitter.InitVelocity, 1 /* FLOAT1 */);
    }
  }
}
function byteLengthParticleEmitter2(emitter) {
  return 4 + byteLengthNode(emitter) + 4 + 4 + 4 + 4 + 4 + 4 + 4 + 4 + 4 + 4 + 4 + 4 + 4 + 4 + 4 * 3 * 3 + 3 + 4 * 3 + 4 * 3 + 4 * 3 + 4 * 3 + 4 * 3 + 4 + 4 + 4 + 4 + (emitter.Visibility && typeof emitter.Visibility !== "number" ? 4 + byteLengthAnimVector(emitter.Visibility, 1 /* FLOAT1 */) : 0) + (emitter.EmissionRate && typeof emitter.EmissionRate !== "number" ? 4 + byteLengthAnimVector(emitter.EmissionRate, 1 /* FLOAT1 */) : 0) + (emitter.Width && typeof emitter.Width !== "number" ? 4 + byteLengthAnimVector(emitter.Width, 1 /* FLOAT1 */) : 0) + (emitter.Length && typeof emitter.Length !== "number" ? 4 + byteLengthAnimVector(emitter.Length, 1 /* FLOAT1 */) : 0) + (emitter.Speed && typeof emitter.Speed !== "number" ? 4 + byteLengthAnimVector(emitter.Speed, 1 /* FLOAT1 */) : 0) + (emitter.Latitude && typeof emitter.Latitude !== "number" ? 4 + byteLengthAnimVector(emitter.Latitude, 1 /* FLOAT1 */) : 0) + (emitter.Gravity && typeof emitter.Gravity !== "number" ? 4 + byteLengthAnimVector(emitter.Gravity, 1 /* FLOAT1 */) : 0) + (emitter.Variation && typeof emitter.Variation !== "number" ? 4 + byteLengthAnimVector(emitter.Variation, 1 /* FLOAT1 */) : 0);
}
function byteLengthParticleEmitters2(model) {
  if (!model.ParticleEmitters2.length) {
    return 0;
  }
  return 4 + 4 + sum(model.ParticleEmitters2.map(byteLengthParticleEmitter2));
}
function generateParticleEmitters22(model, stream) {
  if (!model.ParticleEmitters2.length) {
    return;
  }
  stream.keyword("PRE2");
  stream.int32(byteLengthParticleEmitters2(model) - 8);
  for (const emitter of model.ParticleEmitters2) {
    stream.int32(byteLengthParticleEmitter2(emitter));
    generateNode(emitter, stream);
    stream.float32(typeof emitter.Speed === "number" ? emitter.Speed : 0);
    stream.float32(typeof emitter.Variation === "number" ? emitter.Variation : 0);
    stream.float32(typeof emitter.Latitude === "number" ? emitter.Latitude : 0);
    stream.float32(typeof emitter.Gravity === "number" ? emitter.Gravity : 0);
    stream.float32(emitter.LifeSpan);
    stream.float32(typeof emitter.EmissionRate === "number" ? emitter.EmissionRate : 0);
    stream.float32(typeof emitter.Width === "number" ? emitter.Width : 0);
    stream.float32(typeof emitter.Length === "number" ? emitter.Length : 0);
    stream.int32(emitter.FilterMode);
    stream.int32(emitter.Rows);
    stream.int32(emitter.Columns);
    if (emitter.FrameFlags & 1 /* Head */ && emitter.FrameFlags & 2 /* Tail */) {
      stream.int32(2);
    } else if (emitter.FrameFlags & 2 /* Tail */) {
      stream.int32(1);
    } else if (emitter.FrameFlags & 1 /* Head */) {
      stream.int32(0);
    }
    stream.float32(emitter.TailLength);
    stream.float32(emitter.Time);
    for (let i = 0; i < 3; ++i) {
      for (let j = 0; j < 3; ++j) {
        stream.float32(emitter.SegmentColor[i][j]);
      }
    }
    for (let i = 0; i < 3; ++i) {
      stream.uint8(emitter.Alpha[i]);
    }
    for (let i = 0; i < 3; ++i) {
      stream.float32(emitter.ParticleScaling[i]);
    }
    for (const part of ["LifeSpanUVAnim", "DecayUVAnim", "TailUVAnim", "TailDecayUVAnim"]) {
      for (let i = 0; i < 3; ++i) {
        stream.int32(emitter[part][i]);
      }
    }
    stream.int32(emitter.TextureID !== null ? emitter.TextureID : NONE2);
    stream.int32(emitter.Squirt ? 1 : 0);
    stream.int32(emitter.PriorityPlane);
    stream.int32(emitter.ReplaceableId);
    if (emitter.Speed && typeof emitter.Speed !== "number") {
      stream.keyword("KP2S");
      stream.animVector(emitter.Speed, 1 /* FLOAT1 */);
    }
    if (emitter.Latitude && typeof emitter.Latitude !== "number") {
      stream.keyword("KP2L");
      stream.animVector(emitter.Latitude, 1 /* FLOAT1 */);
    }
    if (emitter.EmissionRate && typeof emitter.EmissionRate !== "number") {
      stream.keyword("KP2E");
      stream.animVector(emitter.EmissionRate, 1 /* FLOAT1 */);
    }
    if (emitter.Visibility && typeof emitter.Visibility !== "number") {
      stream.keyword("KP2V");
      stream.animVector(emitter.Visibility, 1 /* FLOAT1 */);
    }
    if (emitter.Length && typeof emitter.Length !== "number") {
      stream.keyword("KP2N");
      stream.animVector(emitter.Length, 1 /* FLOAT1 */);
    }
    if (emitter.Width && typeof emitter.Width !== "number") {
      stream.keyword("KP2W");
      stream.animVector(emitter.Width, 1 /* FLOAT1 */);
    }
    if (emitter.Gravity && typeof emitter.Gravity !== "number") {
      stream.keyword("KP2G");
      stream.animVector(emitter.Gravity, 1 /* FLOAT1 */);
    }
    if (emitter.Variation && typeof emitter.Variation !== "number") {
      stream.keyword("KP2R");
      stream.animVector(emitter.Variation, 1 /* FLOAT1 */);
    }
  }
}
function byteLengthRibbonEmitter(emitter) {
  return 4 + byteLengthNode(emitter) + 4 + 4 + 4 + 4 * 3 + 4 + 4 + 4 + 4 + 4 + 4 + 4 + (emitter.Visibility ? 4 + byteLengthAnimVector(emitter.Visibility, 1 /* FLOAT1 */) : 0) + (typeof emitter.HeightAbove !== "number" ? 4 + byteLengthAnimVector(emitter.HeightAbove, 1 /* FLOAT1 */) : 0) + (typeof emitter.HeightBelow !== "number" ? 4 + byteLengthAnimVector(emitter.HeightBelow, 1 /* FLOAT1 */) : 0) + (typeof emitter.Alpha !== "number" ? 4 + byteLengthAnimVector(emitter.Alpha, 1 /* FLOAT1 */) : 0) + (typeof emitter.TextureSlot !== "number" ? 4 + byteLengthAnimVector(emitter.TextureSlot, 1 /* FLOAT1 */) : 0);
}
function byteLengthRibbonEmitters(model) {
  if (!model.RibbonEmitters.length) {
    return 0;
  }
  return 4 + 4 + sum(model.RibbonEmitters.map(byteLengthRibbonEmitter));
}
function generateRibbonEmitters2(model, stream) {
  if (!model.RibbonEmitters.length) {
    return;
  }
  stream.keyword("RIBB");
  stream.int32(byteLengthRibbonEmitters(model) - 8);
  for (const emitter of model.RibbonEmitters) {
    stream.int32(byteLengthRibbonEmitter(emitter));
    generateNode(emitter, stream);
    stream.float32(typeof emitter.HeightAbove === "number" ? emitter.HeightAbove : 0);
    stream.float32(typeof emitter.HeightBelow === "number" ? emitter.HeightBelow : 0);
    stream.float32(typeof emitter.Alpha === "number" ? emitter.Alpha : 0);
    if (emitter.Color) {
      stream.float32Array(emitter.Color);
    } else {
      stream.float32(1);
      stream.float32(1);
      stream.float32(1);
    }
    stream.float32(emitter.LifeSpan);
    stream.int32(typeof emitter.TextureSlot === "number" ? emitter.TextureSlot : 0);
    stream.int32(emitter.EmissionRate);
    stream.int32(emitter.Rows);
    stream.int32(emitter.Columns);
    stream.int32(emitter.MaterialID);
    stream.float32(emitter.Gravity);
    if (emitter.Visibility) {
      stream.keyword("KRVS");
      stream.animVector(emitter.Visibility, 1 /* FLOAT1 */);
    }
    if (typeof emitter.HeightAbove !== "number") {
      stream.keyword("KRHA");
      stream.animVector(emitter.HeightAbove, 1 /* FLOAT1 */);
    }
    if (typeof emitter.HeightBelow !== "number") {
      stream.keyword("KRHB");
      stream.animVector(emitter.HeightBelow, 1 /* FLOAT1 */);
    }
    if (typeof emitter.Alpha !== "number") {
      stream.keyword("KRAL");
      stream.animVector(emitter.Alpha, 1 /* FLOAT1 */);
    }
    if (typeof emitter.TextureSlot !== "number") {
      stream.keyword("KRTX");
      stream.animVector(emitter.TextureSlot, 0 /* INT1 */);
    }
  }
}
var MODEL_CAMERA_NAME_LENGTH2 = 80;
function byteLengthCamera(camera) {
  return 4 + MODEL_CAMERA_NAME_LENGTH2 + 4 * 3 + 4 + 4 + 4 + 4 * 3 + (camera.Translation ? 4 + byteLengthAnimVector(camera.Translation, 2 /* FLOAT3 */) : 0) + (camera.TargetTranslation ? 4 + byteLengthAnimVector(camera.TargetTranslation, 2 /* FLOAT3 */) : 0) + (camera.Rotation ? 4 + byteLengthAnimVector(camera.Rotation, 1 /* FLOAT1 */) : 0);
}
function byteLengthCameras(model) {
  if (!model.Cameras.length) {
    return 0;
  }
  return 4 + 4 + sum(model.Cameras.map(byteLengthCamera));
}
function generateCameras2(model, stream) {
  if (!model.Cameras.length) {
    return;
  }
  stream.keyword("CAMS");
  stream.int32(byteLengthCameras(model) - 8);
  for (const camera of model.Cameras) {
    stream.int32(byteLengthCamera(camera));
    stream.str(camera.Name, MODEL_CAMERA_NAME_LENGTH2);
    stream.float32Array(camera.Position);
    stream.float32(camera.FieldOfView);
    stream.float32(camera.FarClip);
    stream.float32(camera.NearClip);
    stream.float32Array(camera.TargetPosition);
    if (camera.Translation) {
      stream.keyword("KCTR");
      stream.animVector(camera.Translation, 2 /* FLOAT3 */);
    }
    if (camera.Rotation) {
      stream.keyword("KCRL");
      stream.animVector(camera.Rotation, 1 /* FLOAT1 */);
    }
    if (camera.TargetTranslation) {
      stream.keyword("KTTR");
      stream.animVector(camera.TargetTranslation, 2 /* FLOAT3 */);
    }
  }
}
function byteLengthEventObject(eventObject) {
  return byteLengthNode(eventObject) + 4 + 4 + 4 + 4 * eventObject.EventTrack.length;
}
function byteLengthEventObjects(model) {
  if (model.EventObjects.length === 0) {
    return 0;
  }
  return 4 + 4 + sum(model.EventObjects.map(byteLengthEventObject));
}
function generateEventObjects2(model, stream) {
  if (model.EventObjects.length === 0) {
    return;
  }
  stream.keyword("EVTS");
  stream.int32(byteLengthEventObjects(model) - 8);
  for (const eventObject of model.EventObjects) {
    generateNode(eventObject, stream);
    stream.keyword("KEVT");
    stream.int32(eventObject.EventTrack.length);
    stream.int32(NONE2);
    stream.uint32Array(eventObject.EventTrack);
  }
}
function byteLengthCollisionShape(collisionShape) {
  return byteLengthNode(collisionShape) + 4 + (collisionShape.Shape === 0 /* Box */ ? 6 : 3) * 4 + (collisionShape.Shape === 2 /* Sphere */ ? 4 : 0);
}
function byteLengthCollisionShapes(model) {
  if (model.CollisionShapes.length === 0) {
    return 0;
  }
  return 4 + 4 + sum(model.CollisionShapes.map(byteLengthCollisionShape));
}
function generateCollisionShapes2(model, stream) {
  if (model.CollisionShapes.length === 0) {
    return;
  }
  stream.keyword("CLID");
  stream.int32(byteLengthCollisionShapes(model) - 8);
  for (const collisionShape of model.CollisionShapes) {
    generateNode(collisionShape, stream);
    stream.int32(collisionShape.Shape);
    stream.float32Array(collisionShape.Vertices);
    if (collisionShape.Shape === 2 /* Sphere */) {
      stream.float32(collisionShape.BoundsRadius);
    }
  }
}
function byteLengthFaceFX(model) {
  if (model.Version < 900 || !model.FaceFX) {
    return 0;
  }
  return 4 + 4 + (80 + 260) * model.FaceFX.length;
}
function generateFaceFX2(model, stream) {
  if (model.Version < 900 || !model.FaceFX) {
    return;
  }
  stream.keyword("FAFX");
  stream.int32(byteLengthFaceFX(model) - 8);
  for (const faceFx of model.FaceFX) {
    stream.str(faceFx.Name, 80);
    stream.str(faceFx.Path, 260);
  }
}
function byteLengthBindPoseObject(bindPose) {
  return 4 * 12 * bindPose.Matrices.length;
}
function byteLengthBindPoses(model) {
  if (model.Version < 900 || !model.BindPoses) {
    return 0;
  }
  return 4 + 4 + 4 + sum(model.BindPoses.map(byteLengthBindPoseObject));
}
function generateBindPoses(model, stream) {
  if (model.Version < 900 || !model.BindPoses?.length) {
    return;
  }
  stream.keyword("BPOS");
  stream.int32(byteLengthBindPoses(model) - 8);
  const totalCount = model.BindPoses.reduce((acc, bindPose) => {
    return acc + bindPose.Matrices.length;
  }, 0);
  stream.int32(totalCount);
  for (const bindPose of model.BindPoses) {
    for (const matrix of bindPose.Matrices) {
      stream.float32Array(matrix);
    }
  }
}
function byteLengthParticleEmitterPopcorn(emitter) {
  return 4 + byteLengthNode(emitter) + 4 + 4 + 4 + 4 * 3 + 4 + 4 + 260 + 260 + (emitter.Alpha && typeof emitter.Alpha !== "number" ? 4 + byteLengthAnimVector(emitter.Alpha, 1 /* FLOAT1 */) : 0) + (emitter.Visibility && typeof emitter.Visibility !== "number" ? 4 + byteLengthAnimVector(emitter.Visibility, 1 /* FLOAT1 */) : 0) + (emitter.EmissionRate && typeof emitter.EmissionRate !== "number" ? 4 + byteLengthAnimVector(emitter.EmissionRate, 1 /* FLOAT1 */) : 0) + (emitter.Color && !(emitter.Color instanceof Float32Array) ? 4 + byteLengthAnimVector(emitter.Color, 2 /* FLOAT3 */) : 0) + (emitter.LifeSpan && typeof emitter.LifeSpan !== "number" ? 4 + byteLengthAnimVector(emitter.LifeSpan, 1 /* FLOAT1 */) : 0) + (emitter.Speed && typeof emitter.Speed !== "number" ? 4 + byteLengthAnimVector(emitter.Speed, 1 /* FLOAT1 */) : 0);
}
function byteLengthParticleEmitterPopcorns(model) {
  if (model.Version < 900 || !model.ParticleEmitterPopcorns?.length) {
    return 0;
  }
  return 4 + 4 + sum(model.ParticleEmitterPopcorns.map(byteLengthParticleEmitterPopcorn));
}
function generateParticleEmitterPopcorns(model, stream) {
  if (model.Version < 900 || !model.ParticleEmitterPopcorns?.length) {
    return;
  }
  stream.keyword("CORN");
  stream.int32(byteLengthParticleEmitterPopcorns(model) - 8);
  for (const emitter of model.ParticleEmitterPopcorns) {
    stream.int32(byteLengthParticleEmitterPopcorn(emitter));
    generateNode(emitter, stream);
    stream.float32(typeof emitter.LifeSpan === "number" ? emitter.LifeSpan : 0);
    stream.float32(typeof emitter.EmissionRate === "number" ? emitter.EmissionRate : 1);
    stream.float32(typeof emitter.Speed === "number" ? emitter.Speed : 0);
    if (emitter.Color instanceof Float32Array) {
      stream.float32(emitter.Color[0]);
      stream.float32(emitter.Color[1]);
      stream.float32(emitter.Color[2]);
    } else {
      stream.float32(1);
      stream.float32(1);
      stream.float32(1);
    }
    stream.float32(typeof emitter.Alpha === "number" ? emitter.Alpha : 1);
    stream.int32(typeof emitter.ReplaceableId === "number" ? emitter.ReplaceableId : 0);
    stream.str(emitter.Path, 260);
    stream.str(emitter.AnimVisibilityGuide, 260);
    if (emitter.Alpha && typeof emitter.Alpha !== "number") {
      stream.keyword("KPPA");
      stream.animVector(emitter.Alpha, 1 /* FLOAT1 */);
    }
    if (emitter.Color && !(emitter.Color instanceof Float32Array)) {
      stream.keyword("KPPC");
      stream.animVector(emitter.Color, 2 /* FLOAT3 */);
    }
    if (emitter.EmissionRate && typeof emitter.EmissionRate !== "number") {
      stream.keyword("KPPE");
      stream.animVector(emitter.EmissionRate, 1 /* FLOAT1 */);
    }
    if (emitter.LifeSpan && typeof emitter.LifeSpan !== "number") {
      stream.keyword("KPPL");
      stream.animVector(emitter.LifeSpan, 1 /* FLOAT1 */);
    }
    if (emitter.Speed && typeof emitter.Speed !== "number") {
      stream.keyword("KPPS");
      stream.animVector(emitter.Speed, 1 /* FLOAT1 */);
    }
    if (emitter.Visibility && typeof emitter.Visibility !== "number") {
      stream.keyword("KPPV");
      stream.animVector(emitter.Visibility, 1 /* FLOAT1 */);
    }
  }
}
var byteLength = [
  byteLengthVersion,
  byteLengthModelInfo,
  byteLengthSequences,
  byteLengthGlobalSequences,
  byteLengthMaterials,
  byteLengthTextures,
  byteLengthTextureAnims,
  byteLengthGeosets,
  byteLengthGeosetAnims,
  byteLengthBones,
  byteLengthLights,
  byteLengthHelpers,
  byteLengthAttachments,
  byteLengthPivotPoints,
  byteLengthParticleEmitters,
  byteLengthParticleEmitters2,
  byteLengthParticleEmitterPopcorns,
  byteLengthRibbonEmitters,
  byteLengthCameras,
  byteLengthEventObjects,
  byteLengthCollisionShapes,
  byteLengthFaceFX,
  byteLengthBindPoses
];
var generators2 = [
  generateVersion2,
  generateModelInfo,
  generateSequences2,
  generateGlobalSequences2,
  generateMaterials2,
  generateTextures2,
  generateTextureAnims2,
  generateGeosets2,
  generateGeosetAnims2,
  generateBones2,
  generateLights2,
  generateHelpers2,
  generateAttachments2,
  generatePivotPoints2,
  generateParticleEmitters3,
  generateParticleEmitters22,
  generateParticleEmitterPopcorns,
  generateRibbonEmitters2,
  generateCameras2,
  generateEventObjects2,
  generateCollisionShapes2,
  generateFaceFX2,
  generateBindPoses
];
function generate2(model) {
  let totalLength = 4;
  for (const lenFunc of byteLength) {
    totalLength += lenFunc(model);
  }
  const res = new ArrayBuffer(totalLength);
  const stream = new Stream(res);
  stream.keyword("MDLX");
  for (const generator of generators2) {
    generator(model, stream);
  }
  return res;
}

// src/third_party/decoder.js
var JpegImage = (function jpegImage() {
  "use strict";
  var dctZigZag = new Int32Array([
    0,
    1,
    8,
    16,
    9,
    2,
    3,
    10,
    17,
    24,
    32,
    25,
    18,
    11,
    4,
    5,
    12,
    19,
    26,
    33,
    40,
    48,
    41,
    34,
    27,
    20,
    13,
    6,
    7,
    14,
    21,
    28,
    35,
    42,
    49,
    56,
    57,
    50,
    43,
    36,
    29,
    22,
    15,
    23,
    30,
    37,
    44,
    51,
    58,
    59,
    52,
    45,
    38,
    31,
    39,
    46,
    53,
    60,
    61,
    54,
    47,
    55,
    62,
    63
  ]);
  var dctCos1 = 4017;
  var dctSin1 = 799;
  var dctCos3 = 3406;
  var dctSin3 = 2276;
  var dctCos6 = 1567;
  var dctSin6 = 3784;
  var dctSqrt2 = 5793;
  var dctSqrt1d2 = 2896;
  function constructor() {
  }
  function buildHuffmanTable(codeLengths, values) {
    var k = 0, code = [], i, j, length = 16;
    while (length > 0 && !codeLengths[length - 1])
      length--;
    code.push({ children: [], index: 0 });
    var p = code[0], q;
    for (i = 0; i < length; i++) {
      for (j = 0; j < codeLengths[i]; j++) {
        p = code.pop();
        p.children[p.index] = values[k];
        while (p.index > 0) {
          p = code.pop();
        }
        p.index++;
        code.push(p);
        while (code.length <= i) {
          code.push(q = { children: [], index: 0 });
          p.children[p.index] = q.children;
          p = q;
        }
        k++;
      }
      if (i + 1 < length) {
        code.push(q = { children: [], index: 0 });
        p.children[p.index] = q.children;
        p = q;
      }
    }
    return code[0].children;
  }
  function getBlockBufferOffset(component, row, col) {
    return 64 * ((component.blocksPerLine + 1) * row + col);
  }
  function decodeScan(data, offset, frame, components, resetInterval, spectralStart, spectralEnd, successivePrev, successive) {
    var precision = frame.precision;
    var samplesPerLine = frame.samplesPerLine;
    var scanLines = frame.scanLines;
    var mcusPerLine = frame.mcusPerLine;
    var progressive = frame.progressive;
    var maxH = frame.maxH, maxV = frame.maxV;
    var startOffset = offset, bitsData = 0, bitsCount = 0;
    function readBit() {
      if (bitsCount > 0) {
        bitsCount--;
        return bitsData >> bitsCount & 1;
      }
      bitsData = data[offset++];
      if (bitsData == 255) {
        var nextByte = data[offset++];
        if (nextByte) {
          throw "unexpected marker: " + (bitsData << 8 | nextByte).toString(16);
        }
      }
      bitsCount = 7;
      return bitsData >>> 7;
    }
    function decodeHuffman(tree) {
      var node = tree;
      var bit;
      while ((bit = readBit()) !== null) {
        node = node[bit];
        if (typeof node === "number")
          return node;
        if (typeof node !== "object")
          throw "invalid huffman sequence";
      }
      return null;
    }
    function receive(length) {
      var n2 = 0;
      while (length > 0) {
        var bit = readBit();
        if (bit === null) return;
        n2 = n2 << 1 | bit;
        length--;
      }
      return n2;
    }
    function receiveAndExtend(length) {
      var n2 = receive(length);
      if (n2 >= 1 << length - 1)
        return n2;
      return n2 + (-1 << length) + 1;
    }
    function decodeBaseline(component2, offset2) {
      var t = decodeHuffman(component2.huffmanTableDC);
      var diff = t === 0 ? 0 : receiveAndExtend(t);
      component2.blockData[offset2] = component2.pred += diff;
      var k2 = 1;
      while (k2 < 64) {
        var rs = decodeHuffman(component2.huffmanTableAC);
        var s = rs & 15, r = rs >> 4;
        if (s === 0) {
          if (r < 15)
            break;
          k2 += 16;
          continue;
        }
        k2 += r;
        var z = dctZigZag[k2];
        component2.blockData[offset2 + z] = receiveAndExtend(s);
        k2++;
      }
    }
    function decodeDCFirst(component2, offset2) {
      var t = decodeHuffman(component2.huffmanTableDC);
      var diff = t === 0 ? 0 : receiveAndExtend(t) << successive;
      component2.blockData[offset2] = component2.pred += diff;
    }
    function decodeDCSuccessive(component2, offset2) {
      component2.blockData[offset2] |= readBit() << successive;
    }
    var eobrun = 0;
    function decodeACFirst(component2, offset2) {
      if (eobrun > 0) {
        eobrun--;
        return;
      }
      var k2 = spectralStart, e = spectralEnd;
      while (k2 <= e) {
        var rs = decodeHuffman(component2.huffmanTableAC);
        var s = rs & 15, r = rs >> 4;
        if (s === 0) {
          if (r < 15) {
            eobrun = receive(r) + (1 << r) - 1;
            break;
          }
          k2 += 16;
          continue;
        }
        k2 += r;
        var z = dctZigZag[k2];
        component2.blockData[offset2 + z] = receiveAndExtend(s) * (1 << successive);
        k2++;
      }
    }
    var successiveACState = 0, successiveACNextValue;
    function decodeACSuccessive(component2, offset2) {
      var k2 = spectralStart, e = spectralEnd, r = 0;
      while (k2 <= e) {
        var z = dctZigZag[k2];
        switch (successiveACState) {
          case 0:
            var rs = decodeHuffman(component2.huffmanTableAC);
            var s = rs & 15, r = rs >> 4;
            if (s === 0) {
              if (r < 15) {
                eobrun = receive(r) + (1 << r);
                successiveACState = 4;
              } else {
                r = 16;
                successiveACState = 1;
              }
            } else {
              if (s !== 1)
                throw "invalid ACn encoding";
              successiveACNextValue = receiveAndExtend(s);
              successiveACState = r ? 2 : 3;
            }
            continue;
          case 1:
          // skipping r zero items
          case 2:
            if (component2.blockData[offset2 + z]) {
              component2.blockData[offset2 + z] += readBit() << successive;
            } else {
              r--;
              if (r === 0)
                successiveACState = successiveACState == 2 ? 3 : 0;
            }
            break;
          case 3:
            if (component2.blockData[offset2 + z]) {
              component2.blockData[offset2 + z] += readBit() << successive;
            } else {
              component2.blockData[offset2 + z] = successiveACNextValue << successive;
              successiveACState = 0;
            }
            break;
          case 4:
            if (component2.blockData[offset2 + z]) {
              component2.blockData[offset2 + z] += readBit() << successive;
            }
            break;
        }
        k2++;
      }
      if (successiveACState === 4) {
        eobrun--;
        if (eobrun === 0)
          successiveACState = 0;
      }
    }
    function decodeMcu(component2, decode3, mcu2, row, col) {
      var mcuRow = mcu2 / mcusPerLine | 0;
      var mcuCol = mcu2 % mcusPerLine;
      var blockRow = mcuRow * component2.v + row;
      var blockCol = mcuCol * component2.h + col;
      var offset2 = getBlockBufferOffset(component2, blockRow, blockCol);
      decode3(component2, offset2);
    }
    function decodeBlock(component2, decode3, mcu2) {
      var blockRow = mcu2 / component2.blocksPerLine | 0;
      var blockCol = mcu2 % component2.blocksPerLine;
      var offset2 = getBlockBufferOffset(component2, blockRow, blockCol);
      decode3(component2, offset2);
    }
    var componentsLength = components.length;
    var component, i, j, k, n;
    var decodeFn;
    if (progressive) {
      if (spectralStart === 0)
        decodeFn = successivePrev === 0 ? decodeDCFirst : decodeDCSuccessive;
      else
        decodeFn = successivePrev === 0 ? decodeACFirst : decodeACSuccessive;
    } else {
      decodeFn = decodeBaseline;
    }
    var mcu = 0, marker;
    var mcuExpected;
    if (componentsLength == 1) {
      mcuExpected = components[0].blocksPerLine * components[0].blocksPerColumn;
    } else {
      mcuExpected = mcusPerLine * frame.mcusPerColumn;
    }
    if (!resetInterval) {
      resetInterval = mcuExpected;
    }
    var h, v;
    while (mcu < mcuExpected) {
      for (i = 0; i < componentsLength; i++) {
        components[i].pred = 0;
      }
      eobrun = 0;
      if (componentsLength == 1) {
        component = components[0];
        for (n = 0; n < resetInterval; n++) {
          decodeBlock(component, decodeFn, mcu);
          mcu++;
        }
      } else {
        for (n = 0; n < resetInterval; n++) {
          for (i = 0; i < componentsLength; i++) {
            component = components[i];
            h = component.h;
            v = component.v;
            for (j = 0; j < v; j++) {
              for (k = 0; k < h; k++) {
                decodeMcu(component, decodeFn, mcu, j, k);
              }
            }
          }
          mcu++;
        }
      }
      bitsCount = 0;
      marker = data[offset] << 8 | data[offset + 1];
      if (marker <= 65280) {
        throw "marker was not found";
      }
      if (marker >= 65488 && marker <= 65495) {
        offset += 2;
      } else {
        break;
      }
    }
    return offset - startOffset;
  }
  function quantizeAndInverse(component, blockBufferOffset, p) {
    var qt = component.quantizationTable;
    var v0, v1, v2, v3, v4, v5, v6, v7, t;
    var i;
    for (i = 0; i < 64; i++) {
      p[i] = component.blockData[blockBufferOffset + i] * qt[i];
    }
    for (i = 0; i < 8; ++i) {
      var row = 8 * i;
      if (p[1 + row] == 0 && p[2 + row] == 0 && p[3 + row] == 0 && p[4 + row] == 0 && p[5 + row] == 0 && p[6 + row] == 0 && p[7 + row] == 0) {
        t = dctSqrt2 * p[0 + row] + 512 >> 10;
        p[0 + row] = t;
        p[1 + row] = t;
        p[2 + row] = t;
        p[3 + row] = t;
        p[4 + row] = t;
        p[5 + row] = t;
        p[6 + row] = t;
        p[7 + row] = t;
        continue;
      }
      v0 = dctSqrt2 * p[0 + row] + 128 >> 8;
      v1 = dctSqrt2 * p[4 + row] + 128 >> 8;
      v2 = p[2 + row];
      v3 = p[6 + row];
      v4 = dctSqrt1d2 * (p[1 + row] - p[7 + row]) + 128 >> 8;
      v7 = dctSqrt1d2 * (p[1 + row] + p[7 + row]) + 128 >> 8;
      v5 = p[3 + row] << 4;
      v6 = p[5 + row] << 4;
      t = v0 - v1 + 1 >> 1;
      v0 = v0 + v1 + 1 >> 1;
      v1 = t;
      t = v2 * dctSin6 + v3 * dctCos6 + 128 >> 8;
      v2 = v2 * dctCos6 - v3 * dctSin6 + 128 >> 8;
      v3 = t;
      t = v4 - v6 + 1 >> 1;
      v4 = v4 + v6 + 1 >> 1;
      v6 = t;
      t = v7 + v5 + 1 >> 1;
      v5 = v7 - v5 + 1 >> 1;
      v7 = t;
      t = v0 - v3 + 1 >> 1;
      v0 = v0 + v3 + 1 >> 1;
      v3 = t;
      t = v1 - v2 + 1 >> 1;
      v1 = v1 + v2 + 1 >> 1;
      v2 = t;
      t = v4 * dctSin3 + v7 * dctCos3 + 2048 >> 12;
      v4 = v4 * dctCos3 - v7 * dctSin3 + 2048 >> 12;
      v7 = t;
      t = v5 * dctSin1 + v6 * dctCos1 + 2048 >> 12;
      v5 = v5 * dctCos1 - v6 * dctSin1 + 2048 >> 12;
      v6 = t;
      p[0 + row] = v0 + v7;
      p[7 + row] = v0 - v7;
      p[1 + row] = v1 + v6;
      p[6 + row] = v1 - v6;
      p[2 + row] = v2 + v5;
      p[5 + row] = v2 - v5;
      p[3 + row] = v3 + v4;
      p[4 + row] = v3 - v4;
    }
    for (i = 0; i < 8; ++i) {
      var col = i;
      if (p[1 * 8 + col] == 0 && p[2 * 8 + col] == 0 && p[3 * 8 + col] == 0 && p[4 * 8 + col] == 0 && p[5 * 8 + col] == 0 && p[6 * 8 + col] == 0 && p[7 * 8 + col] == 0) {
        t = dctSqrt2 * p[i + 0] + 8192 >> 14;
        p[0 * 8 + col] = t;
        p[1 * 8 + col] = t;
        p[2 * 8 + col] = t;
        p[3 * 8 + col] = t;
        p[4 * 8 + col] = t;
        p[5 * 8 + col] = t;
        p[6 * 8 + col] = t;
        p[7 * 8 + col] = t;
        continue;
      }
      v0 = dctSqrt2 * p[0 * 8 + col] + 2048 >> 12;
      v1 = dctSqrt2 * p[4 * 8 + col] + 2048 >> 12;
      v2 = p[2 * 8 + col];
      v3 = p[6 * 8 + col];
      v4 = dctSqrt1d2 * (p[1 * 8 + col] - p[7 * 8 + col]) + 2048 >> 12;
      v7 = dctSqrt1d2 * (p[1 * 8 + col] + p[7 * 8 + col]) + 2048 >> 12;
      v5 = p[3 * 8 + col];
      v6 = p[5 * 8 + col];
      t = v0 - v1 + 1 >> 1;
      v0 = v0 + v1 + 1 >> 1;
      v1 = t;
      t = v2 * dctSin6 + v3 * dctCos6 + 2048 >> 12;
      v2 = v2 * dctCos6 - v3 * dctSin6 + 2048 >> 12;
      v3 = t;
      t = v4 - v6 + 1 >> 1;
      v4 = v4 + v6 + 1 >> 1;
      v6 = t;
      t = v7 + v5 + 1 >> 1;
      v5 = v7 - v5 + 1 >> 1;
      v7 = t;
      t = v0 - v3 + 1 >> 1;
      v0 = v0 + v3 + 1 >> 1;
      v3 = t;
      t = v1 - v2 + 1 >> 1;
      v1 = v1 + v2 + 1 >> 1;
      v2 = t;
      t = v4 * dctSin3 + v7 * dctCos3 + 2048 >> 12;
      v4 = v4 * dctCos3 - v7 * dctSin3 + 2048 >> 12;
      v7 = t;
      t = v5 * dctSin1 + v6 * dctCos1 + 2048 >> 12;
      v5 = v5 * dctCos1 - v6 * dctSin1 + 2048 >> 12;
      v6 = t;
      p[0 * 8 + col] = v0 + v7;
      p[7 * 8 + col] = v0 - v7;
      p[1 * 8 + col] = v1 + v6;
      p[6 * 8 + col] = v1 - v6;
      p[2 * 8 + col] = v2 + v5;
      p[5 * 8 + col] = v2 - v5;
      p[3 * 8 + col] = v3 + v4;
      p[4 * 8 + col] = v3 - v4;
    }
    for (i = 0; i < 64; ++i) {
      var index = blockBufferOffset + i;
      var q = p[i];
      q = q <= -2056 ? 0 : q >= 2024 ? 255 : q + 2056 >> 4;
      component.blockData[index] = q;
    }
  }
  function buildComponentData(frame, component) {
    var lines = [];
    var blocksPerLine = component.blocksPerLine;
    var blocksPerColumn = component.blocksPerColumn;
    var samplesPerLine = blocksPerLine << 3;
    var computationBuffer = new Int32Array(64);
    var i, j, ll = 0;
    for (var blockRow = 0; blockRow < blocksPerColumn; blockRow++) {
      for (var blockCol = 0; blockCol < blocksPerLine; blockCol++) {
        var offset = getBlockBufferOffset(component, blockRow, blockCol);
        quantizeAndInverse(component, offset, computationBuffer);
      }
    }
    return component.blockData;
  }
  function clampToUint8(a) {
    return a <= 0 ? 0 : a >= 255 ? 255 : a | 0;
  }
  constructor.prototype = {
    load: function load(path) {
      var xhr = new XMLHttpRequest();
      xhr.open("GET", path, true);
      xhr.responseType = "arraybuffer";
      xhr.onload = (function() {
        var data = new Uint8Array(xhr.response || xhr.mozResponseArrayBuffer);
        this.parse(data);
        if (this.onload)
          this.onload();
      }).bind(this);
      xhr.send(null);
    },
    loadFromBuffer: function loadFromBuffer(arrayBuffer) {
      this.parse(arrayBuffer);
      if (this.onload)
        this.onload();
    },
    parse: function parse3(data) {
      function readUint16() {
        var value = data[offset] << 8 | data[offset + 1];
        offset += 2;
        return value;
      }
      function readDataBlock() {
        var length2 = readUint16();
        var array = data.subarray(offset, offset + length2 - 2);
        offset += array.length;
        return array;
      }
      function prepareComponents(frame2) {
        var mcusPerLine = Math.ceil(frame2.samplesPerLine / 8 / frame2.maxH);
        var mcusPerColumn = Math.ceil(frame2.scanLines / 8 / frame2.maxV);
        for (var i2 = 0; i2 < frame2.components.length; i2++) {
          component = frame2.components[i2];
          var blocksPerLine = Math.ceil(Math.ceil(frame2.samplesPerLine / 8) * component.h / frame2.maxH);
          var blocksPerColumn = Math.ceil(Math.ceil(frame2.scanLines / 8) * component.v / frame2.maxV);
          var blocksPerLineForMcu = mcusPerLine * component.h;
          var blocksPerColumnForMcu = mcusPerColumn * component.v;
          var blocksBufferSize = 64 * blocksPerColumnForMcu * (blocksPerLineForMcu + 1);
          component.blockData = new Int16Array(blocksBufferSize);
          component.blocksPerLine = blocksPerLine;
          component.blocksPerColumn = blocksPerColumn;
        }
        frame2.mcusPerLine = mcusPerLine;
        frame2.mcusPerColumn = mcusPerColumn;
      }
      var offset = 0, length = data.length;
      var jfif = null;
      var adobe = null;
      var pixels = null;
      var frame, resetInterval;
      var quantizationTables = [];
      var huffmanTablesAC = [], huffmanTablesDC = [];
      var fileMarker = readUint16();
      if (fileMarker != 65496) {
        throw "SOI not found";
      }
      fileMarker = readUint16();
      while (fileMarker != 65497) {
        var i, j, l;
        switch (fileMarker) {
          case 65504:
          // APP0 (Application Specific)
          case 65505:
          // APP1
          case 65506:
          // APP2
          case 65507:
          // APP3
          case 65508:
          // APP4
          case 65509:
          // APP5
          case 65510:
          // APP6
          case 65511:
          // APP7
          case 65512:
          // APP8
          case 65513:
          // APP9
          case 65514:
          // APP10
          case 65515:
          // APP11
          case 65516:
          // APP12
          case 65517:
          // APP13
          case 65518:
          // APP14
          case 65519:
          // APP15
          case 65534:
            var appData = readDataBlock();
            if (fileMarker === 65504) {
              if (appData[0] === 74 && appData[1] === 70 && appData[2] === 73 && appData[3] === 70 && appData[4] === 0) {
                jfif = {
                  version: { major: appData[5], minor: appData[6] },
                  densityUnits: appData[7],
                  xDensity: appData[8] << 8 | appData[9],
                  yDensity: appData[10] << 8 | appData[11],
                  thumbWidth: appData[12],
                  thumbHeight: appData[13],
                  thumbData: appData.subarray(14, 14 + 3 * appData[12] * appData[13])
                };
              }
            }
            if (fileMarker === 65518) {
              if (appData[0] === 65 && appData[1] === 100 && appData[2] === 111 && appData[3] === 98 && appData[4] === 101 && appData[5] === 0) {
                adobe = {
                  version: appData[6],
                  flags0: appData[7] << 8 | appData[8],
                  flags1: appData[9] << 8 | appData[10],
                  transformCode: appData[11]
                };
              }
            }
            break;
          case 65499:
            var quantizationTablesLength = readUint16();
            var quantizationTablesEnd = quantizationTablesLength + offset - 2;
            while (offset < quantizationTablesEnd) {
              var quantizationTableSpec = data[offset++];
              var tableData = new Int32Array(64);
              if (quantizationTableSpec >> 4 === 0) {
                for (j = 0; j < 64; j++) {
                  var z = dctZigZag[j];
                  tableData[z] = data[offset++];
                }
              } else if (quantizationTableSpec >> 4 === 1) {
                for (j = 0; j < 64; j++) {
                  var z = dctZigZag[j];
                  tableData[z] = readUint16();
                }
              } else
                throw "DQT: invalid table spec";
              quantizationTables[quantizationTableSpec & 15] = tableData;
            }
            break;
          case 65472:
          // SOF0 (Start of Frame, Baseline DCT)
          case 65473:
          // SOF1 (Start of Frame, Extended DCT)
          case 65474:
            if (frame) {
              throw "Only single frame JPEGs supported";
            }
            readUint16();
            frame = {};
            frame.extended = fileMarker === 65473;
            frame.progressive = fileMarker === 65474;
            frame.precision = data[offset++];
            frame.scanLines = readUint16();
            frame.samplesPerLine = readUint16();
            frame.components = [];
            frame.componentIds = {};
            var componentsCount = data[offset++], componentId;
            var maxH = 0, maxV = 0;
            for (i = 0; i < componentsCount; i++) {
              componentId = data[offset];
              var h = data[offset + 1] >> 4;
              var v = data[offset + 1] & 15;
              if (maxH < h) maxH = h;
              if (maxV < v) maxV = v;
              var qId = data[offset + 2];
              var l = frame.components.push({
                h,
                v,
                quantizationTable: quantizationTables[qId]
              });
              frame.componentIds[componentId] = l - 1;
              offset += 3;
            }
            frame.maxH = maxH;
            frame.maxV = maxV;
            prepareComponents(frame);
            break;
          case 65476:
            var huffmanLength = readUint16();
            for (i = 2; i < huffmanLength; ) {
              var huffmanTableSpec = data[offset++];
              var codeLengths = new Uint8Array(16);
              var codeLengthSum = 0;
              for (j = 0; j < 16; j++, offset++)
                codeLengthSum += codeLengths[j] = data[offset];
              var huffmanValues = new Uint8Array(codeLengthSum);
              for (j = 0; j < codeLengthSum; j++, offset++)
                huffmanValues[j] = data[offset];
              i += 17 + codeLengthSum;
              (huffmanTableSpec >> 4 === 0 ? huffmanTablesDC : huffmanTablesAC)[huffmanTableSpec & 15] = buildHuffmanTable(codeLengths, huffmanValues);
            }
            break;
          case 65501:
            readUint16();
            resetInterval = readUint16();
            break;
          case 65498:
            var scanLength = readUint16();
            var selectorsCount = data[offset++];
            var components = [], component;
            for (i = 0; i < selectorsCount; i++) {
              var componentIndex = frame.componentIds[data[offset++]];
              component = frame.components[componentIndex];
              var tableSpec = data[offset++];
              component.huffmanTableDC = huffmanTablesDC[tableSpec >> 4];
              component.huffmanTableAC = huffmanTablesAC[tableSpec & 15];
              components.push(component);
            }
            var spectralStart = data[offset++];
            var spectralEnd = data[offset++];
            var successiveApproximation = data[offset++];
            var processed = decodeScan(
              data,
              offset,
              frame,
              components,
              resetInterval,
              spectralStart,
              spectralEnd,
              successiveApproximation >> 4,
              successiveApproximation & 15
            );
            offset += processed;
            break;
          default:
            if (data[offset - 3] == 255 && data[offset - 2] >= 192 && data[offset - 2] <= 254) {
              offset -= 3;
              break;
            }
            throw "unknown JPEG marker " + fileMarker.toString(16);
        }
        fileMarker = readUint16();
      }
      this.width = frame.samplesPerLine;
      this.height = frame.scanLines;
      this.jfif = jfif;
      this.adobe = adobe;
      this.components = [];
      for (var i = 0; i < frame.components.length; i++) {
        var component = frame.components[i];
        this.components.push({
          output: buildComponentData(frame, component),
          scaleX: component.h / frame.maxH,
          scaleY: component.v / frame.maxV,
          blocksPerLine: component.blocksPerLine,
          blocksPerColumn: component.blocksPerColumn
        });
      }
    },
    getData: function getData(imageData, width, height) {
      var scaleX = this.width / width, scaleY = this.height / height;
      var component, componentScaleX, componentScaleY;
      var x, y, i;
      var offset = 0;
      var Y, Cb, Cr, K, C, M, Ye, R, G, B;
      var colorTransform;
      var numComponents = this.components.length;
      var dataLength = width * height * numComponents;
      var data = imageData.data;
      if (numComponents === 3) {
        for (var ai = 3; ai < data.length; ai += 4) data[ai] = 255;
      } else if (numComponents !== 4) throw new Error("Expected BGR or BGRA JPEG");
      var componentLine;
      var lineData = new Uint8Array((this.components[0].blocksPerLine << 3) * this.components[0].blocksPerColumn * 8);
      for (i = 0; i < numComponents; i++) {
        component = this.components[i < 3 ? 2 - i : i];
        var blocksPerLine = component.blocksPerLine;
        var blocksPerColumn = component.blocksPerColumn;
        var samplesPerLine = blocksPerLine << 3;
        var j, k, ll = 0;
        var lineOffset = 0;
        for (var blockRow = 0; blockRow < blocksPerColumn; blockRow++) {
          var scanLine = blockRow << 3;
          for (var blockCol = 0; blockCol < blocksPerLine; blockCol++) {
            var bufferOffset = getBlockBufferOffset(component, blockRow, blockCol);
            var offset = 0, sample = blockCol << 3;
            for (j = 0; j < 8; j++) {
              var lineOffset = (scanLine + j) * samplesPerLine;
              for (k = 0; k < 8; k++) {
                lineData[lineOffset + sample + k] = component.output[bufferOffset + offset++];
              }
            }
          }
        }
        componentScaleX = component.scaleX * scaleX;
        componentScaleY = component.scaleY * scaleY;
        offset = i;
        var cx, cy;
        var index;
        for (y = 0; y < height; y++) {
          for (x = 0; x < width; x++) {
            cy = 0 | y * componentScaleY;
            cx = 0 | x * componentScaleX;
            index = cy * samplesPerLine + cx;
            data[offset] = lineData[index];
            offset += 4;
          }
        }
      }
      return data;
    },
    copyToImageData: function copyToImageData(imageData) {
      var width = imageData.width, height = imageData.height;
      var imageDataBytes = width * height * 4;
      var imageDataArray = imageData.data;
      var data = this.getData(width, height);
      var i = 0, j = 0, k0, k1;
      var Y, K, C, M, R, G, B;
      switch (this.components.length) {
        case 1:
          while (j < imageDataBytes) {
            Y = data[i++];
            imageDataArray[j++] = Y;
            imageDataArray[j++] = Y;
            imageDataArray[j++] = Y;
            imageDataArray[j++] = 255;
          }
          break;
        case 3:
          while (j < imageDataBytes) {
            R = data[i++];
            G = data[i++];
            B = data[i++];
            imageDataArray[j++] = R;
            imageDataArray[j++] = G;
            imageDataArray[j++] = B;
            imageDataArray[j++] = 255;
          }
          break;
        case 4:
          while (j < imageDataBytes) {
            C = data[i++];
            M = data[i++];
            Y = data[i++];
            K = data[i++];
            k0 = 255 - K;
            k1 = k0 / 255;
            R = clampToUint8(k0 - C * k1);
            G = clampToUint8(k0 - M * k1);
            B = clampToUint8(k0 - Y * k1);
            imageDataArray[j++] = R;
            imageDataArray[j++] = G;
            imageDataArray[j++] = B;
            imageDataArray[j++] = 255;
          }
          break;
        default:
          throw "Unsupported color mode";
      }
    }
  };
  return constructor;
})();
function decode(data) {
  const jpegImage2 = new JpegImage();
  jpegImage2.loadFromBuffer(data);
  var imageData;
  if (typeof ImageData !== "undefined") {
    imageData = new ImageData(jpegImage2.width, jpegImage2.height);
  } else {
    imageData = {
      width: jpegImage2.width,
      height: jpegImage2.height,
      data: new Uint8ClampedArray(jpegImage2.width * jpegImage2.height * 4)
    };
  }
  jpegImage2.getData(imageData, jpegImage2.width, jpegImage2.height);
  return imageData;
}

// src/blp/decode.ts
function keyword(view, offset) {
  return String.fromCharCode(
    view.getUint8(offset),
    view.getUint8(offset + 1),
    view.getUint8(offset + 2),
    view.getUint8(offset + 3)
  );
}
function uint32(view, offset) {
  return view.getUint32(offset * 4, true);
}
function bitVal(data, bitCount, index) {
  const byte = data[Math.floor(index * bitCount / 8)], valsPerByte = 8 / bitCount;
  return byte >> valsPerByte - index % valsPerByte - 1 & (1 << bitCount) - 1;
}
function createImageData(width, height) {
  if (typeof ImageData !== "undefined") {
    return new ImageData(width, height);
  } else {
    return {
      width,
      height,
      data: new Uint8ClampedArray(width * height * 4),
      colorSpace: "srgb"
    };
  }
}
function decode2(arrayBuffer) {
  const view = new DataView(arrayBuffer);
  const image = {
    type: 1 /* BLP1 */,
    width: 0,
    height: 0,
    content: 0 /* JPEG */,
    alphaBits: 0,
    mipmaps: [],
    data: arrayBuffer
  };
  const type = keyword(view, 0);
  if (type === "BLP0" || type === "BLP2") {
    throw new Error("BLP0/BLP2 not supported");
  }
  if (type !== "BLP1") {
    throw new Error("Not a blp image");
  }
  image.content = uint32(view, 1);
  if (image.content !== 0 /* JPEG */ && image.content !== 1 /* Direct */) {
    throw new Error("Unknown BLP content");
  }
  image.alphaBits = uint32(view, 2);
  image.width = uint32(view, 3);
  image.height = uint32(view, 4);
  for (let i = 0; i < 16; ++i) {
    const mipmap = {
      offset: uint32(view, 7 + i),
      size: uint32(view, 7 + 16 + i)
    };
    if (mipmap.size > 0) {
      image.mipmaps.push(mipmap);
    } else {
      break;
    }
  }
  return image;
}
function getImageData(blp, mipmapLevel) {
  const view = new DataView(blp.data), uint8Data = new Uint8Array(blp.data), mipmap = blp.mipmaps[mipmapLevel];
  if (blp.content === 0 /* JPEG */) {
    const headerSize = uint32(view, 39), data = new Uint8Array(headerSize + mipmap.size);
    data.set(uint8Data.subarray(40 * 4, 40 * 4 + headerSize));
    data.set(uint8Data.subarray(mipmap.offset, mipmap.offset + mipmap.size), headerSize);
    return decode(data);
  } else {
    const palette = new Uint8Array(blp.data, 39 * 4, 256 * 4), width = blp.width / (1 << mipmapLevel), height = blp.height / (1 << mipmapLevel), size = width * height, alphaData = new Uint8Array(blp.data, mipmap.offset + size, Math.ceil(size * blp.alphaBits / 8)), imageData = createImageData(width, height), valPerAlphaBit = 255 / ((1 << blp.alphaBits) - 1);
    for (let i = 0; i < size; ++i) {
      const paletteIndex = view.getUint8(mipmap.offset + i) * 4;
      imageData.data[i * 4] = palette[paletteIndex + 2];
      imageData.data[i * 4 + 1] = palette[paletteIndex + 1];
      imageData.data[i * 4 + 2] = palette[paletteIndex];
      if (blp.alphaBits > 0) {
        imageData.data[i * 4 + 3] = bitVal(alphaData, blp.alphaBits, i) * valPerAlphaBit;
      } else {
        imageData.data[i * 4 + 3] = 255;
      }
    }
    return imageData;
  }
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  decodeBLP,
  decodeMip,
  generateMDL,
  generateMDX,
  parseMDL,
  parseMDX
});
