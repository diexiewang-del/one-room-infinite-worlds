export async function createPair(THREE){ const module={exports:{}};const require=name=>{if(name==="three")return THREE;throw Error(name)};
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// pair-source.js
var pair_source_exports = {};
__export(pair_source_exports, {
  init: () => init
});
module.exports = __toCommonJS(pair_source_exports);
var T5 = __toESM(require("three"));

// ../../../2026-12-11/new-chat-2/work/moon/node_modules/three/examples/jsm/loaders/GLTFLoader.js
var import_three2 = require("three");

// ../../../2026-12-11/new-chat-2/work/moon/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js
var import_three = require("three");
function toTrianglesDrawMode(geometry, drawMode) {
  if (drawMode === import_three.TrianglesDrawMode) {
    console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.");
    return geometry;
  }
  if (drawMode === import_three.TriangleFanDrawMode || drawMode === import_three.TriangleStripDrawMode) {
    let index = geometry.getIndex();
    if (index === null) {
      const indices = [];
      const position = geometry.getAttribute("position");
      if (position !== void 0) {
        for (let i = 0; i < position.count; i++) {
          indices.push(i);
        }
        geometry.setIndex(indices);
        index = geometry.getIndex();
      } else {
        console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.");
        return geometry;
      }
    }
    const numberOfTriangles = index.count - 2;
    const newIndices = [];
    if (drawMode === import_three.TriangleFanDrawMode) {
      for (let i = 1; i <= numberOfTriangles; i++) {
        newIndices.push(index.getX(0));
        newIndices.push(index.getX(i));
        newIndices.push(index.getX(i + 1));
      }
    } else {
      for (let i = 0; i < numberOfTriangles; i++) {
        if (i % 2 === 0) {
          newIndices.push(index.getX(i));
          newIndices.push(index.getX(i + 1));
          newIndices.push(index.getX(i + 2));
        } else {
          newIndices.push(index.getX(i + 2));
          newIndices.push(index.getX(i + 1));
          newIndices.push(index.getX(i));
        }
      }
    }
    if (newIndices.length / 3 !== numberOfTriangles) {
      console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
    }
    const newGeometry = geometry.clone();
    newGeometry.setIndex(newIndices);
    newGeometry.clearGroups();
    return newGeometry;
  } else {
    console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", drawMode);
    return geometry;
  }
}

// ../../../2026-12-11/new-chat-2/work/moon/node_modules/three/examples/jsm/loaders/GLTFLoader.js
var GLTFLoader = class extends import_three2.Loader {
  /**
   * Constructs a new glTF loader.
   *
   * @param {LoadingManager} [manager] - The loading manager.
   */
  constructor(manager) {
    super(manager);
    this.dracoLoader = null;
    this.ktx2Loader = null;
    this.meshoptDecoder = null;
    this.pluginCallbacks = [];
    this.register(function(parser) {
      return new GLTFMaterialsClearcoatExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsDispersionExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFTextureBasisUExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFTextureWebPExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFTextureAVIFExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsSheenExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsTransmissionExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsVolumeExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsIorExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsEmissiveStrengthExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsSpecularExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsIridescenceExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsAnisotropyExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMaterialsBumpExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFLightsExtension(parser);
    });
    this.register(function(parser) {
      return new GLTFMeshoptCompression(parser);
    });
    this.register(function(parser) {
      return new GLTFMeshGpuInstancing(parser);
    });
  }
  /**
   * Starts loading from the given URL and passes the loaded glTF asset
   * to the `onLoad()` callback.
   *
   * @param {string} url - The path/URL of the file to be loaded. This can also be a data URI.
   * @param {function(GLTFLoader~LoadObject)} onLoad - Executed when the loading process has been finished.
   * @param {onProgressCallback} onProgress - Executed while the loading is in progress.
   * @param {onErrorCallback} onError - Executed when errors occur.
   */
  load(url, onLoad, onProgress, onError) {
    const scope = this;
    let resourcePath;
    if (this.resourcePath !== "") {
      resourcePath = this.resourcePath;
    } else if (this.path !== "") {
      const relativeUrl = import_three2.LoaderUtils.extractUrlBase(url);
      resourcePath = import_three2.LoaderUtils.resolveURL(relativeUrl, this.path);
    } else {
      resourcePath = import_three2.LoaderUtils.extractUrlBase(url);
    }
    this.manager.itemStart(url);
    const _onError = function(e) {
      if (onError) {
        onError(e);
      } else {
        console.error(e);
      }
      scope.manager.itemError(url);
      scope.manager.itemEnd(url);
    };
    const loader = new import_three2.FileLoader(this.manager);
    loader.setPath(this.path);
    loader.setResponseType("arraybuffer");
    loader.setRequestHeader(this.requestHeader);
    loader.setWithCredentials(this.withCredentials);
    loader.load(url, function(data) {
      try {
        scope.parse(data, resourcePath, function(gltf) {
          onLoad(gltf);
          scope.manager.itemEnd(url);
        }, _onError);
      } catch (e) {
        _onError(e);
      }
    }, onProgress, _onError);
  }
  /**
   * Sets the given Draco loader to this loader. Required for decoding assets
   * compressed with the `KHR_draco_mesh_compression` extension.
   *
   * @param {DRACOLoader} dracoLoader - The Draco loader to set.
   * @return {GLTFLoader} A reference to this loader.
   */
  setDRACOLoader(dracoLoader) {
    this.dracoLoader = dracoLoader;
    return this;
  }
  /**
   * Sets the given KTX2 loader to this loader. Required for loading KTX2
   * compressed textures.
   *
   * @param {KTX2Loader} ktx2Loader - The KTX2 loader to set.
   * @return {GLTFLoader} A reference to this loader.
   */
  setKTX2Loader(ktx2Loader) {
    this.ktx2Loader = ktx2Loader;
    return this;
  }
  /**
   * Sets the given meshopt decoder. Required for decoding assets
   * compressed with the `EXT_meshopt_compression` extension.
   *
   * @param {Object} meshoptDecoder - The meshopt decoder to set.
   * @return {GLTFLoader} A reference to this loader.
   */
  setMeshoptDecoder(meshoptDecoder) {
    this.meshoptDecoder = meshoptDecoder;
    return this;
  }
  /**
   * Registers a plugin callback. This API is internally used to implement the various
   * glTF extensions but can also used by third-party code to add additional logic
   * to the loader.
   *
   * @param {function(parser:GLTFParser)} callback - The callback function to register.
   * @return {GLTFLoader} A reference to this loader.
   */
  register(callback) {
    if (this.pluginCallbacks.indexOf(callback) === -1) {
      this.pluginCallbacks.push(callback);
    }
    return this;
  }
  /**
   * Unregisters a plugin callback.
   *
   * @param {Function} callback - The callback function to unregister.
   * @return {GLTFLoader} A reference to this loader.
   */
  unregister(callback) {
    if (this.pluginCallbacks.indexOf(callback) !== -1) {
      this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(callback), 1);
    }
    return this;
  }
  /**
   * Parses the given FBX data and returns the resulting group.
   *
   * @param {string|ArrayBuffer} data - The raw glTF data.
   * @param {string} path - The URL base path.
   * @param {function(GLTFLoader~LoadObject)} onLoad - Executed when the loading process has been finished.
   * @param {onErrorCallback} onError - Executed when errors occur.
   */
  parse(data, path, onLoad, onError) {
    let json;
    const extensions = {};
    const plugins = {};
    const textDecoder = new TextDecoder();
    if (typeof data === "string") {
      json = JSON.parse(data);
    } else if (data instanceof ArrayBuffer) {
      const magic = textDecoder.decode(new Uint8Array(data, 0, 4));
      if (magic === BINARY_EXTENSION_HEADER_MAGIC) {
        try {
          extensions[EXTENSIONS.KHR_BINARY_GLTF] = new GLTFBinaryExtension(data);
        } catch (error) {
          if (onError) onError(error);
          return;
        }
        json = JSON.parse(extensions[EXTENSIONS.KHR_BINARY_GLTF].content);
      } else {
        json = JSON.parse(textDecoder.decode(data));
      }
    } else {
      json = data;
    }
    if (json.asset === void 0 || json.asset.version[0] < 2) {
      if (onError) onError(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
      return;
    }
    const parser = new GLTFParser(json, {
      path: path || this.resourcePath || "",
      crossOrigin: this.crossOrigin,
      requestHeader: this.requestHeader,
      manager: this.manager,
      ktx2Loader: this.ktx2Loader,
      meshoptDecoder: this.meshoptDecoder
    });
    parser.fileLoader.setRequestHeader(this.requestHeader);
    for (let i = 0; i < this.pluginCallbacks.length; i++) {
      const plugin = this.pluginCallbacks[i](parser);
      if (!plugin.name) console.error("THREE.GLTFLoader: Invalid plugin found: missing name");
      plugins[plugin.name] = plugin;
      extensions[plugin.name] = true;
    }
    if (json.extensionsUsed) {
      for (let i = 0; i < json.extensionsUsed.length; ++i) {
        const extensionName = json.extensionsUsed[i];
        const extensionsRequired = json.extensionsRequired || [];
        switch (extensionName) {
          case EXTENSIONS.KHR_MATERIALS_UNLIT:
            extensions[extensionName] = new GLTFMaterialsUnlitExtension();
            break;
          case EXTENSIONS.KHR_DRACO_MESH_COMPRESSION:
            extensions[extensionName] = new GLTFDracoMeshCompressionExtension(json, this.dracoLoader);
            break;
          case EXTENSIONS.KHR_TEXTURE_TRANSFORM:
            extensions[extensionName] = new GLTFTextureTransformExtension();
            break;
          case EXTENSIONS.KHR_MESH_QUANTIZATION:
            extensions[extensionName] = new GLTFMeshQuantizationExtension();
            break;
          default:
            if (extensionsRequired.indexOf(extensionName) >= 0 && plugins[extensionName] === void 0) {
              console.warn('THREE.GLTFLoader: Unknown extension "' + extensionName + '".');
            }
        }
      }
    }
    parser.setExtensions(extensions);
    parser.setPlugins(plugins);
    parser.parse(onLoad, onError);
  }
  /**
   * Async version of {@link GLTFLoader#parse}.
   *
   * @async
   * @param {string|ArrayBuffer} data - The raw glTF data.
   * @param {string} path - The URL base path.
   * @return {Promise<GLTFLoader~LoadObject>} A Promise that resolves with the loaded glTF when the parsing has been finished.
   */
  parseAsync(data, path) {
    const scope = this;
    return new Promise(function(resolve, reject) {
      scope.parse(data, path, resolve, reject);
    });
  }
};
function GLTFRegistry() {
  let objects = {};
  return {
    get: function(key) {
      return objects[key];
    },
    add: function(key, object) {
      objects[key] = object;
    },
    remove: function(key) {
      delete objects[key];
    },
    removeAll: function() {
      objects = {};
    }
  };
}
var EXTENSIONS = {
  KHR_BINARY_GLTF: "KHR_binary_glTF",
  KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
  KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
  KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
  KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
  KHR_MATERIALS_IOR: "KHR_materials_ior",
  KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
  KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
  KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
  KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
  KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
  KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
  KHR_MATERIALS_VOLUME: "KHR_materials_volume",
  KHR_TEXTURE_BASISU: "KHR_texture_basisu",
  KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
  KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
  KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
  EXT_MATERIALS_BUMP: "EXT_materials_bump",
  EXT_TEXTURE_WEBP: "EXT_texture_webp",
  EXT_TEXTURE_AVIF: "EXT_texture_avif",
  EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
  EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
};
var GLTFLightsExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_LIGHTS_PUNCTUAL;
    this.cache = { refs: {}, uses: {} };
  }
  _markDefs() {
    const parser = this.parser;
    const nodeDefs = this.parser.json.nodes || [];
    for (let nodeIndex = 0, nodeLength = nodeDefs.length; nodeIndex < nodeLength; nodeIndex++) {
      const nodeDef = nodeDefs[nodeIndex];
      if (nodeDef.extensions && nodeDef.extensions[this.name] && nodeDef.extensions[this.name].light !== void 0) {
        parser._addNodeRef(this.cache, nodeDef.extensions[this.name].light);
      }
    }
  }
  _loadLight(lightIndex) {
    const parser = this.parser;
    const cacheKey = "light:" + lightIndex;
    let dependency = parser.cache.get(cacheKey);
    if (dependency) return dependency;
    const json = parser.json;
    const extensions = json.extensions && json.extensions[this.name] || {};
    const lightDefs = extensions.lights || [];
    const lightDef = lightDefs[lightIndex];
    let lightNode;
    const color = new import_three2.Color(16777215);
    if (lightDef.color !== void 0) color.setRGB(lightDef.color[0], lightDef.color[1], lightDef.color[2], import_three2.LinearSRGBColorSpace);
    const range = lightDef.range !== void 0 ? lightDef.range : 0;
    switch (lightDef.type) {
      case "directional":
        lightNode = new import_three2.DirectionalLight(color);
        lightNode.target.position.set(0, 0, -1);
        lightNode.add(lightNode.target);
        break;
      case "point":
        lightNode = new import_three2.PointLight(color);
        lightNode.distance = range;
        break;
      case "spot":
        lightNode = new import_three2.SpotLight(color);
        lightNode.distance = range;
        lightDef.spot = lightDef.spot || {};
        lightDef.spot.innerConeAngle = lightDef.spot.innerConeAngle !== void 0 ? lightDef.spot.innerConeAngle : 0;
        lightDef.spot.outerConeAngle = lightDef.spot.outerConeAngle !== void 0 ? lightDef.spot.outerConeAngle : Math.PI / 4;
        lightNode.angle = lightDef.spot.outerConeAngle;
        lightNode.penumbra = 1 - lightDef.spot.innerConeAngle / lightDef.spot.outerConeAngle;
        lightNode.target.position.set(0, 0, -1);
        lightNode.add(lightNode.target);
        break;
      default:
        throw new Error("THREE.GLTFLoader: Unexpected light type: " + lightDef.type);
    }
    lightNode.position.set(0, 0, 0);
    assignExtrasToUserData(lightNode, lightDef);
    if (lightDef.intensity !== void 0) lightNode.intensity = lightDef.intensity;
    lightNode.name = parser.createUniqueName(lightDef.name || "light_" + lightIndex);
    dependency = Promise.resolve(lightNode);
    parser.cache.add(cacheKey, dependency);
    return dependency;
  }
  getDependency(type, index) {
    if (type !== "light") return;
    return this._loadLight(index);
  }
  createNodeAttachment(nodeIndex) {
    const self2 = this;
    const parser = this.parser;
    const json = parser.json;
    const nodeDef = json.nodes[nodeIndex];
    const lightDef = nodeDef.extensions && nodeDef.extensions[this.name] || {};
    const lightIndex = lightDef.light;
    if (lightIndex === void 0) return null;
    return this._loadLight(lightIndex).then(function(light) {
      return parser._getNodeRef(self2.cache, lightIndex, light);
    });
  }
};
var GLTFMaterialsUnlitExtension = class {
  constructor() {
    this.name = EXTENSIONS.KHR_MATERIALS_UNLIT;
  }
  getMaterialType() {
    return import_three2.MeshBasicMaterial;
  }
  extendParams(materialParams, materialDef, parser) {
    const pending = [];
    materialParams.color = new import_three2.Color(1, 1, 1);
    materialParams.opacity = 1;
    const metallicRoughness = materialDef.pbrMetallicRoughness;
    if (metallicRoughness) {
      if (Array.isArray(metallicRoughness.baseColorFactor)) {
        const array = metallicRoughness.baseColorFactor;
        materialParams.color.setRGB(array[0], array[1], array[2], import_three2.LinearSRGBColorSpace);
        materialParams.opacity = array[3];
      }
      if (metallicRoughness.baseColorTexture !== void 0) {
        pending.push(parser.assignTexture(materialParams, "map", metallicRoughness.baseColorTexture, import_three2.SRGBColorSpace));
      }
    }
    return Promise.all(pending);
  }
};
var GLTFMaterialsEmissiveStrengthExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_EMISSIVE_STRENGTH;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const emissiveStrength = materialDef.extensions[this.name].emissiveStrength;
    if (emissiveStrength !== void 0) {
      materialParams.emissiveIntensity = emissiveStrength;
    }
    return Promise.resolve();
  }
};
var GLTFMaterialsClearcoatExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_CLEARCOAT;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return import_three2.MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    const extension = materialDef.extensions[this.name];
    if (extension.clearcoatFactor !== void 0) {
      materialParams.clearcoat = extension.clearcoatFactor;
    }
    if (extension.clearcoatTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "clearcoatMap", extension.clearcoatTexture));
    }
    if (extension.clearcoatRoughnessFactor !== void 0) {
      materialParams.clearcoatRoughness = extension.clearcoatRoughnessFactor;
    }
    if (extension.clearcoatRoughnessTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "clearcoatRoughnessMap", extension.clearcoatRoughnessTexture));
    }
    if (extension.clearcoatNormalTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "clearcoatNormalMap", extension.clearcoatNormalTexture));
      if (extension.clearcoatNormalTexture.scale !== void 0) {
        const scale = extension.clearcoatNormalTexture.scale;
        materialParams.clearcoatNormalScale = new import_three2.Vector2(scale, scale);
      }
    }
    return Promise.all(pending);
  }
};
var GLTFMaterialsDispersionExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_DISPERSION;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return import_three2.MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const extension = materialDef.extensions[this.name];
    materialParams.dispersion = extension.dispersion !== void 0 ? extension.dispersion : 0;
    return Promise.resolve();
  }
};
var GLTFMaterialsIridescenceExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_IRIDESCENCE;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return import_three2.MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    const extension = materialDef.extensions[this.name];
    if (extension.iridescenceFactor !== void 0) {
      materialParams.iridescence = extension.iridescenceFactor;
    }
    if (extension.iridescenceTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "iridescenceMap", extension.iridescenceTexture));
    }
    if (extension.iridescenceIor !== void 0) {
      materialParams.iridescenceIOR = extension.iridescenceIor;
    }
    if (materialParams.iridescenceThicknessRange === void 0) {
      materialParams.iridescenceThicknessRange = [100, 400];
    }
    if (extension.iridescenceThicknessMinimum !== void 0) {
      materialParams.iridescenceThicknessRange[0] = extension.iridescenceThicknessMinimum;
    }
    if (extension.iridescenceThicknessMaximum !== void 0) {
      materialParams.iridescenceThicknessRange[1] = extension.iridescenceThicknessMaximum;
    }
    if (extension.iridescenceThicknessTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "iridescenceThicknessMap", extension.iridescenceThicknessTexture));
    }
    return Promise.all(pending);
  }
};
var GLTFMaterialsSheenExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_SHEEN;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return import_three2.MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    materialParams.sheenColor = new import_three2.Color(0, 0, 0);
    materialParams.sheenRoughness = 0;
    materialParams.sheen = 1;
    const extension = materialDef.extensions[this.name];
    if (extension.sheenColorFactor !== void 0) {
      const colorFactor = extension.sheenColorFactor;
      materialParams.sheenColor.setRGB(colorFactor[0], colorFactor[1], colorFactor[2], import_three2.LinearSRGBColorSpace);
    }
    if (extension.sheenRoughnessFactor !== void 0) {
      materialParams.sheenRoughness = extension.sheenRoughnessFactor;
    }
    if (extension.sheenColorTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "sheenColorMap", extension.sheenColorTexture, import_three2.SRGBColorSpace));
    }
    if (extension.sheenRoughnessTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "sheenRoughnessMap", extension.sheenRoughnessTexture));
    }
    return Promise.all(pending);
  }
};
var GLTFMaterialsTransmissionExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_TRANSMISSION;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return import_three2.MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    const extension = materialDef.extensions[this.name];
    if (extension.transmissionFactor !== void 0) {
      materialParams.transmission = extension.transmissionFactor;
    }
    if (extension.transmissionTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "transmissionMap", extension.transmissionTexture));
    }
    return Promise.all(pending);
  }
};
var GLTFMaterialsVolumeExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_VOLUME;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return import_three2.MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    const extension = materialDef.extensions[this.name];
    materialParams.thickness = extension.thicknessFactor !== void 0 ? extension.thicknessFactor : 0;
    if (extension.thicknessTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "thicknessMap", extension.thicknessTexture));
    }
    materialParams.attenuationDistance = extension.attenuationDistance || Infinity;
    const colorArray = extension.attenuationColor || [1, 1, 1];
    materialParams.attenuationColor = new import_three2.Color().setRGB(colorArray[0], colorArray[1], colorArray[2], import_three2.LinearSRGBColorSpace);
    return Promise.all(pending);
  }
};
var GLTFMaterialsIorExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_IOR;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return import_three2.MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const extension = materialDef.extensions[this.name];
    materialParams.ior = extension.ior !== void 0 ? extension.ior : 1.5;
    return Promise.resolve();
  }
};
var GLTFMaterialsSpecularExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_SPECULAR;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return import_three2.MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    const extension = materialDef.extensions[this.name];
    materialParams.specularIntensity = extension.specularFactor !== void 0 ? extension.specularFactor : 1;
    if (extension.specularTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "specularIntensityMap", extension.specularTexture));
    }
    const colorArray = extension.specularColorFactor || [1, 1, 1];
    materialParams.specularColor = new import_three2.Color().setRGB(colorArray[0], colorArray[1], colorArray[2], import_three2.LinearSRGBColorSpace);
    if (extension.specularColorTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "specularColorMap", extension.specularColorTexture, import_three2.SRGBColorSpace));
    }
    return Promise.all(pending);
  }
};
var GLTFMaterialsBumpExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.EXT_MATERIALS_BUMP;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return import_three2.MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    const extension = materialDef.extensions[this.name];
    materialParams.bumpScale = extension.bumpFactor !== void 0 ? extension.bumpFactor : 1;
    if (extension.bumpTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "bumpMap", extension.bumpTexture));
    }
    return Promise.all(pending);
  }
};
var GLTFMaterialsAnisotropyExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_MATERIALS_ANISOTROPY;
  }
  getMaterialType(materialIndex) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) return null;
    return import_three2.MeshPhysicalMaterial;
  }
  extendMaterialParams(materialIndex, materialParams) {
    const parser = this.parser;
    const materialDef = parser.json.materials[materialIndex];
    if (!materialDef.extensions || !materialDef.extensions[this.name]) {
      return Promise.resolve();
    }
    const pending = [];
    const extension = materialDef.extensions[this.name];
    if (extension.anisotropyStrength !== void 0) {
      materialParams.anisotropy = extension.anisotropyStrength;
    }
    if (extension.anisotropyRotation !== void 0) {
      materialParams.anisotropyRotation = extension.anisotropyRotation;
    }
    if (extension.anisotropyTexture !== void 0) {
      pending.push(parser.assignTexture(materialParams, "anisotropyMap", extension.anisotropyTexture));
    }
    return Promise.all(pending);
  }
};
var GLTFTextureBasisUExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.KHR_TEXTURE_BASISU;
  }
  loadTexture(textureIndex) {
    const parser = this.parser;
    const json = parser.json;
    const textureDef = json.textures[textureIndex];
    if (!textureDef.extensions || !textureDef.extensions[this.name]) {
      return null;
    }
    const extension = textureDef.extensions[this.name];
    const loader = parser.options.ktx2Loader;
    if (!loader) {
      if (json.extensionsRequired && json.extensionsRequired.indexOf(this.name) >= 0) {
        throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
      } else {
        return null;
      }
    }
    return parser.loadTextureImage(textureIndex, extension.source, loader);
  }
};
var GLTFTextureWebPExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.EXT_TEXTURE_WEBP;
  }
  loadTexture(textureIndex) {
    const name = this.name;
    const parser = this.parser;
    const json = parser.json;
    const textureDef = json.textures[textureIndex];
    if (!textureDef.extensions || !textureDef.extensions[name]) {
      return null;
    }
    const extension = textureDef.extensions[name];
    const source = json.images[extension.source];
    let loader = parser.textureLoader;
    if (source.uri) {
      const handler = parser.options.manager.getHandler(source.uri);
      if (handler !== null) loader = handler;
    }
    return parser.loadTextureImage(textureIndex, extension.source, loader);
  }
};
var GLTFTextureAVIFExtension = class {
  constructor(parser) {
    this.parser = parser;
    this.name = EXTENSIONS.EXT_TEXTURE_AVIF;
  }
  loadTexture(textureIndex) {
    const name = this.name;
    const parser = this.parser;
    const json = parser.json;
    const textureDef = json.textures[textureIndex];
    if (!textureDef.extensions || !textureDef.extensions[name]) {
      return null;
    }
    const extension = textureDef.extensions[name];
    const source = json.images[extension.source];
    let loader = parser.textureLoader;
    if (source.uri) {
      const handler = parser.options.manager.getHandler(source.uri);
      if (handler !== null) loader = handler;
    }
    return parser.loadTextureImage(textureIndex, extension.source, loader);
  }
};
var GLTFMeshoptCompression = class {
  constructor(parser) {
    this.name = EXTENSIONS.EXT_MESHOPT_COMPRESSION;
    this.parser = parser;
  }
  loadBufferView(index) {
    const json = this.parser.json;
    const bufferView = json.bufferViews[index];
    if (bufferView.extensions && bufferView.extensions[this.name]) {
      const extensionDef = bufferView.extensions[this.name];
      const buffer = this.parser.getDependency("buffer", extensionDef.buffer);
      const decoder = this.parser.options.meshoptDecoder;
      if (!decoder || !decoder.supported) {
        if (json.extensionsRequired && json.extensionsRequired.indexOf(this.name) >= 0) {
          throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
        } else {
          return null;
        }
      }
      return buffer.then(function(res) {
        const byteOffset = extensionDef.byteOffset || 0;
        const byteLength = extensionDef.byteLength || 0;
        const count = extensionDef.count;
        const stride = extensionDef.byteStride;
        const source = new Uint8Array(res, byteOffset, byteLength);
        if (decoder.decodeGltfBufferAsync) {
          return decoder.decodeGltfBufferAsync(count, stride, source, extensionDef.mode, extensionDef.filter).then(function(res2) {
            return res2.buffer;
          });
        } else {
          return decoder.ready.then(function() {
            const result = new ArrayBuffer(count * stride);
            decoder.decodeGltfBuffer(new Uint8Array(result), count, stride, source, extensionDef.mode, extensionDef.filter);
            return result;
          });
        }
      });
    } else {
      return null;
    }
  }
};
var GLTFMeshGpuInstancing = class {
  constructor(parser) {
    this.name = EXTENSIONS.EXT_MESH_GPU_INSTANCING;
    this.parser = parser;
  }
  createNodeMesh(nodeIndex) {
    const json = this.parser.json;
    const nodeDef = json.nodes[nodeIndex];
    if (!nodeDef.extensions || !nodeDef.extensions[this.name] || nodeDef.mesh === void 0) {
      return null;
    }
    const meshDef = json.meshes[nodeDef.mesh];
    for (const primitive of meshDef.primitives) {
      if (primitive.mode !== WEBGL_CONSTANTS.TRIANGLES && primitive.mode !== WEBGL_CONSTANTS.TRIANGLE_STRIP && primitive.mode !== WEBGL_CONSTANTS.TRIANGLE_FAN && primitive.mode !== void 0) {
        return null;
      }
    }
    const extensionDef = nodeDef.extensions[this.name];
    const attributesDef = extensionDef.attributes;
    const pending = [];
    const attributes = {};
    for (const key in attributesDef) {
      pending.push(this.parser.getDependency("accessor", attributesDef[key]).then((accessor) => {
        attributes[key] = accessor;
        return attributes[key];
      }));
    }
    if (pending.length < 1) {
      return null;
    }
    pending.push(this.parser.createNodeMesh(nodeIndex));
    return Promise.all(pending).then((results) => {
      const nodeObject = results.pop();
      const meshes = nodeObject.isGroup ? nodeObject.children : [nodeObject];
      const count = results[0].count;
      const instancedMeshes = [];
      for (const mesh of meshes) {
        const m = new import_three2.Matrix4();
        const p = new import_three2.Vector3();
        const q = new import_three2.Quaternion();
        const s = new import_three2.Vector3(1, 1, 1);
        const instancedMesh = new import_three2.InstancedMesh(mesh.geometry, mesh.material, count);
        for (let i = 0; i < count; i++) {
          if (attributes.TRANSLATION) {
            p.fromBufferAttribute(attributes.TRANSLATION, i);
          }
          if (attributes.ROTATION) {
            q.fromBufferAttribute(attributes.ROTATION, i);
          }
          if (attributes.SCALE) {
            s.fromBufferAttribute(attributes.SCALE, i);
          }
          instancedMesh.setMatrixAt(i, m.compose(p, q, s));
        }
        for (const attributeName in attributes) {
          if (attributeName === "_COLOR_0") {
            const attr = attributes[attributeName];
            instancedMesh.instanceColor = new import_three2.InstancedBufferAttribute(attr.array, attr.itemSize, attr.normalized);
          } else if (attributeName !== "TRANSLATION" && attributeName !== "ROTATION" && attributeName !== "SCALE") {
            mesh.geometry.setAttribute(attributeName, attributes[attributeName]);
          }
        }
        import_three2.Object3D.prototype.copy.call(instancedMesh, mesh);
        this.parser.assignFinalMaterial(instancedMesh);
        instancedMeshes.push(instancedMesh);
      }
      if (nodeObject.isGroup) {
        nodeObject.clear();
        nodeObject.add(...instancedMeshes);
        return nodeObject;
      }
      return instancedMeshes[0];
    });
  }
};
var BINARY_EXTENSION_HEADER_MAGIC = "glTF";
var BINARY_EXTENSION_HEADER_LENGTH = 12;
var BINARY_EXTENSION_CHUNK_TYPES = { JSON: 1313821514, BIN: 5130562 };
var GLTFBinaryExtension = class {
  constructor(data) {
    this.name = EXTENSIONS.KHR_BINARY_GLTF;
    this.content = null;
    this.body = null;
    const headerView = new DataView(data, 0, BINARY_EXTENSION_HEADER_LENGTH);
    const textDecoder = new TextDecoder();
    this.header = {
      magic: textDecoder.decode(new Uint8Array(data.slice(0, 4))),
      version: headerView.getUint32(4, true),
      length: headerView.getUint32(8, true)
    };
    if (this.header.magic !== BINARY_EXTENSION_HEADER_MAGIC) {
      throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
    } else if (this.header.version < 2) {
      throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
    }
    const chunkContentsLength = this.header.length - BINARY_EXTENSION_HEADER_LENGTH;
    const chunkView = new DataView(data, BINARY_EXTENSION_HEADER_LENGTH);
    let chunkIndex = 0;
    while (chunkIndex < chunkContentsLength) {
      const chunkLength = chunkView.getUint32(chunkIndex, true);
      chunkIndex += 4;
      const chunkType = chunkView.getUint32(chunkIndex, true);
      chunkIndex += 4;
      if (chunkType === BINARY_EXTENSION_CHUNK_TYPES.JSON) {
        const contentArray = new Uint8Array(data, BINARY_EXTENSION_HEADER_LENGTH + chunkIndex, chunkLength);
        this.content = textDecoder.decode(contentArray);
      } else if (chunkType === BINARY_EXTENSION_CHUNK_TYPES.BIN) {
        const byteOffset = BINARY_EXTENSION_HEADER_LENGTH + chunkIndex;
        this.body = data.slice(byteOffset, byteOffset + chunkLength);
      }
      chunkIndex += chunkLength;
    }
    if (this.content === null) {
      throw new Error("THREE.GLTFLoader: JSON content not found.");
    }
  }
};
var GLTFDracoMeshCompressionExtension = class {
  constructor(json, dracoLoader) {
    if (!dracoLoader) {
      throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
    }
    this.name = EXTENSIONS.KHR_DRACO_MESH_COMPRESSION;
    this.json = json;
    this.dracoLoader = dracoLoader;
    this.dracoLoader.preload();
  }
  decodePrimitive(primitive, parser) {
    const json = this.json;
    const dracoLoader = this.dracoLoader;
    const bufferViewIndex = primitive.extensions[this.name].bufferView;
    const gltfAttributeMap = primitive.extensions[this.name].attributes;
    const threeAttributeMap = {};
    const attributeNormalizedMap = {};
    const attributeTypeMap = {};
    for (const attributeName in gltfAttributeMap) {
      const threeAttributeName = ATTRIBUTES[attributeName] || attributeName.toLowerCase();
      threeAttributeMap[threeAttributeName] = gltfAttributeMap[attributeName];
    }
    for (const attributeName in primitive.attributes) {
      const threeAttributeName = ATTRIBUTES[attributeName] || attributeName.toLowerCase();
      if (gltfAttributeMap[attributeName] !== void 0) {
        const accessorDef = json.accessors[primitive.attributes[attributeName]];
        const componentType = WEBGL_COMPONENT_TYPES[accessorDef.componentType];
        attributeTypeMap[threeAttributeName] = componentType.name;
        attributeNormalizedMap[threeAttributeName] = accessorDef.normalized === true;
      }
    }
    return parser.getDependency("bufferView", bufferViewIndex).then(function(bufferView) {
      return new Promise(function(resolve, reject) {
        dracoLoader.decodeDracoFile(bufferView, function(geometry) {
          for (const attributeName in geometry.attributes) {
            const attribute = geometry.attributes[attributeName];
            const normalized = attributeNormalizedMap[attributeName];
            if (normalized !== void 0) attribute.normalized = normalized;
          }
          resolve(geometry);
        }, threeAttributeMap, attributeTypeMap, import_three2.LinearSRGBColorSpace, reject);
      });
    });
  }
};
var GLTFTextureTransformExtension = class {
  constructor() {
    this.name = EXTENSIONS.KHR_TEXTURE_TRANSFORM;
  }
  extendTexture(texture, transform) {
    if ((transform.texCoord === void 0 || transform.texCoord === texture.channel) && transform.offset === void 0 && transform.rotation === void 0 && transform.scale === void 0) {
      return texture;
    }
    texture = texture.clone();
    if (transform.texCoord !== void 0) {
      texture.channel = transform.texCoord;
    }
    if (transform.offset !== void 0) {
      texture.offset.fromArray(transform.offset);
    }
    if (transform.rotation !== void 0) {
      texture.rotation = transform.rotation;
    }
    if (transform.scale !== void 0) {
      texture.repeat.fromArray(transform.scale);
    }
    texture.needsUpdate = true;
    return texture;
  }
};
var GLTFMeshQuantizationExtension = class {
  constructor() {
    this.name = EXTENSIONS.KHR_MESH_QUANTIZATION;
  }
};
var GLTFCubicSplineInterpolant = class extends import_three2.Interpolant {
  constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
    super(parameterPositions, sampleValues, sampleSize, resultBuffer);
  }
  copySampleValue_(index) {
    const result = this.resultBuffer, values = this.sampleValues, valueSize = this.valueSize, offset = index * valueSize * 3 + valueSize;
    for (let i = 0; i !== valueSize; i++) {
      result[i] = values[offset + i];
    }
    return result;
  }
  interpolate_(i1, t0, t, t1) {
    const result = this.resultBuffer;
    const values = this.sampleValues;
    const stride = this.valueSize;
    const stride2 = stride * 2;
    const stride3 = stride * 3;
    const td = t1 - t0;
    const p = (t - t0) / td;
    const pp = p * p;
    const ppp = pp * p;
    const offset1 = i1 * stride3;
    const offset0 = offset1 - stride3;
    const s2 = -2 * ppp + 3 * pp;
    const s3 = ppp - pp;
    const s0 = 1 - s2;
    const s1 = s3 - pp + p;
    for (let i = 0; i !== stride; i++) {
      const p0 = values[offset0 + i + stride];
      const m0 = values[offset0 + i + stride2] * td;
      const p1 = values[offset1 + i + stride];
      const m1 = values[offset1 + i] * td;
      result[i] = s0 * p0 + s1 * m0 + s2 * p1 + s3 * m1;
    }
    return result;
  }
};
var _quaternion = new import_three2.Quaternion();
var GLTFCubicSplineQuaternionInterpolant = class extends GLTFCubicSplineInterpolant {
  interpolate_(i1, t0, t, t1) {
    const result = super.interpolate_(i1, t0, t, t1);
    _quaternion.fromArray(result).normalize().toArray(result);
    return result;
  }
};
var WEBGL_CONSTANTS = {
  FLOAT: 5126,
  //FLOAT_MAT2: 35674,
  FLOAT_MAT3: 35675,
  FLOAT_MAT4: 35676,
  FLOAT_VEC2: 35664,
  FLOAT_VEC3: 35665,
  FLOAT_VEC4: 35666,
  LINEAR: 9729,
  REPEAT: 10497,
  SAMPLER_2D: 35678,
  POINTS: 0,
  LINES: 1,
  LINE_LOOP: 2,
  LINE_STRIP: 3,
  TRIANGLES: 4,
  TRIANGLE_STRIP: 5,
  TRIANGLE_FAN: 6,
  UNSIGNED_BYTE: 5121,
  UNSIGNED_SHORT: 5123
};
var WEBGL_COMPONENT_TYPES = {
  5120: Int8Array,
  5121: Uint8Array,
  5122: Int16Array,
  5123: Uint16Array,
  5125: Uint32Array,
  5126: Float32Array
};
var WEBGL_FILTERS = {
  9728: import_three2.NearestFilter,
  9729: import_three2.LinearFilter,
  9984: import_three2.NearestMipmapNearestFilter,
  9985: import_three2.LinearMipmapNearestFilter,
  9986: import_three2.NearestMipmapLinearFilter,
  9987: import_three2.LinearMipmapLinearFilter
};
var WEBGL_WRAPPINGS = {
  33071: import_three2.ClampToEdgeWrapping,
  33648: import_three2.MirroredRepeatWrapping,
  10497: import_three2.RepeatWrapping
};
var WEBGL_TYPE_SIZES = {
  "SCALAR": 1,
  "VEC2": 2,
  "VEC3": 3,
  "VEC4": 4,
  "MAT2": 4,
  "MAT3": 9,
  "MAT4": 16
};
var ATTRIBUTES = {
  POSITION: "position",
  NORMAL: "normal",
  TANGENT: "tangent",
  TEXCOORD_0: "uv",
  TEXCOORD_1: "uv1",
  TEXCOORD_2: "uv2",
  TEXCOORD_3: "uv3",
  COLOR_0: "color",
  WEIGHTS_0: "skinWeight",
  JOINTS_0: "skinIndex"
};
var PATH_PROPERTIES = {
  scale: "scale",
  translation: "position",
  rotation: "quaternion",
  weights: "morphTargetInfluences"
};
var INTERPOLATION = {
  CUBICSPLINE: void 0,
  // We use a custom interpolant (GLTFCubicSplineInterpolation) for CUBICSPLINE tracks. Each
  // keyframe track will be initialized with a default interpolation type, then modified.
  LINEAR: import_three2.InterpolateLinear,
  STEP: import_three2.InterpolateDiscrete
};
var ALPHA_MODES = {
  OPAQUE: "OPAQUE",
  MASK: "MASK",
  BLEND: "BLEND"
};
function createDefaultMaterial(cache) {
  if (cache["DefaultMaterial"] === void 0) {
    cache["DefaultMaterial"] = new import_three2.MeshStandardMaterial({
      color: 16777215,
      emissive: 0,
      metalness: 1,
      roughness: 1,
      transparent: false,
      depthTest: true,
      side: import_three2.FrontSide
    });
  }
  return cache["DefaultMaterial"];
}
function addUnknownExtensionsToUserData(knownExtensions, object, objectDef) {
  for (const name in objectDef.extensions) {
    if (knownExtensions[name] === void 0) {
      object.userData.gltfExtensions = object.userData.gltfExtensions || {};
      object.userData.gltfExtensions[name] = objectDef.extensions[name];
    }
  }
}
function assignExtrasToUserData(object, gltfDef) {
  if (gltfDef.extras !== void 0) {
    if (typeof gltfDef.extras === "object") {
      Object.assign(object.userData, gltfDef.extras);
    } else {
      console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + gltfDef.extras);
    }
  }
}
function addMorphTargets(geometry, targets, parser) {
  let hasMorphPosition = false;
  let hasMorphNormal = false;
  let hasMorphColor = false;
  for (let i = 0, il = targets.length; i < il; i++) {
    const target = targets[i];
    if (target.POSITION !== void 0) hasMorphPosition = true;
    if (target.NORMAL !== void 0) hasMorphNormal = true;
    if (target.COLOR_0 !== void 0) hasMorphColor = true;
    if (hasMorphPosition && hasMorphNormal && hasMorphColor) break;
  }
  if (!hasMorphPosition && !hasMorphNormal && !hasMorphColor) return Promise.resolve(geometry);
  const pendingPositionAccessors = [];
  const pendingNormalAccessors = [];
  const pendingColorAccessors = [];
  for (let i = 0, il = targets.length; i < il; i++) {
    const target = targets[i];
    if (hasMorphPosition) {
      const pendingAccessor = target.POSITION !== void 0 ? parser.getDependency("accessor", target.POSITION) : geometry.attributes.position;
      pendingPositionAccessors.push(pendingAccessor);
    }
    if (hasMorphNormal) {
      const pendingAccessor = target.NORMAL !== void 0 ? parser.getDependency("accessor", target.NORMAL) : geometry.attributes.normal;
      pendingNormalAccessors.push(pendingAccessor);
    }
    if (hasMorphColor) {
      const pendingAccessor = target.COLOR_0 !== void 0 ? parser.getDependency("accessor", target.COLOR_0) : geometry.attributes.color;
      pendingColorAccessors.push(pendingAccessor);
    }
  }
  return Promise.all([
    Promise.all(pendingPositionAccessors),
    Promise.all(pendingNormalAccessors),
    Promise.all(pendingColorAccessors)
  ]).then(function(accessors) {
    const morphPositions = accessors[0];
    const morphNormals = accessors[1];
    const morphColors = accessors[2];
    if (hasMorphPosition) geometry.morphAttributes.position = morphPositions;
    if (hasMorphNormal) geometry.morphAttributes.normal = morphNormals;
    if (hasMorphColor) geometry.morphAttributes.color = morphColors;
    geometry.morphTargetsRelative = true;
    return geometry;
  });
}
function updateMorphTargets(mesh, meshDef) {
  mesh.updateMorphTargets();
  if (meshDef.weights !== void 0) {
    for (let i = 0, il = meshDef.weights.length; i < il; i++) {
      mesh.morphTargetInfluences[i] = meshDef.weights[i];
    }
  }
  if (meshDef.extras && Array.isArray(meshDef.extras.targetNames)) {
    const targetNames = meshDef.extras.targetNames;
    if (mesh.morphTargetInfluences.length === targetNames.length) {
      mesh.morphTargetDictionary = {};
      for (let i = 0, il = targetNames.length; i < il; i++) {
        mesh.morphTargetDictionary[targetNames[i]] = i;
      }
    } else {
      console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
    }
  }
}
function createPrimitiveKey(primitiveDef) {
  let geometryKey;
  const dracoExtension = primitiveDef.extensions && primitiveDef.extensions[EXTENSIONS.KHR_DRACO_MESH_COMPRESSION];
  if (dracoExtension) {
    geometryKey = "draco:" + dracoExtension.bufferView + ":" + dracoExtension.indices + ":" + createAttributesKey(dracoExtension.attributes);
  } else {
    geometryKey = primitiveDef.indices + ":" + createAttributesKey(primitiveDef.attributes) + ":" + primitiveDef.mode;
  }
  if (primitiveDef.targets !== void 0) {
    for (let i = 0, il = primitiveDef.targets.length; i < il; i++) {
      geometryKey += ":" + createAttributesKey(primitiveDef.targets[i]);
    }
  }
  return geometryKey;
}
function createAttributesKey(attributes) {
  let attributesKey = "";
  const keys = Object.keys(attributes).sort();
  for (let i = 0, il = keys.length; i < il; i++) {
    attributesKey += keys[i] + ":" + attributes[keys[i]] + ";";
  }
  return attributesKey;
}
function getNormalizedComponentScale(constructor) {
  switch (constructor) {
    case Int8Array:
      return 1 / 127;
    case Uint8Array:
      return 1 / 255;
    case Int16Array:
      return 1 / 32767;
    case Uint16Array:
      return 1 / 65535;
    default:
      throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
  }
}
function getImageURIMimeType(uri) {
  if (uri.search(/\.jpe?g($|\?)/i) > 0 || uri.search(/^data\:image\/jpeg/) === 0) return "image/jpeg";
  if (uri.search(/\.webp($|\?)/i) > 0 || uri.search(/^data\:image\/webp/) === 0) return "image/webp";
  if (uri.search(/\.ktx2($|\?)/i) > 0 || uri.search(/^data\:image\/ktx2/) === 0) return "image/ktx2";
  return "image/png";
}
var _identityMatrix = new import_three2.Matrix4();
var GLTFParser = class {
  constructor(json = {}, options = {}) {
    this.json = json;
    this.extensions = {};
    this.plugins = {};
    this.options = options;
    this.cache = new GLTFRegistry();
    this.associations = /* @__PURE__ */ new Map();
    this.primitiveCache = {};
    this.nodeCache = {};
    this.meshCache = { refs: {}, uses: {} };
    this.cameraCache = { refs: {}, uses: {} };
    this.lightCache = { refs: {}, uses: {} };
    this.sourceCache = {};
    this.textureCache = {};
    this.nodeNamesUsed = {};
    let isSafari = false;
    let safariVersion = -1;
    let isFirefox = false;
    let firefoxVersion = -1;
    if (typeof navigator !== "undefined") {
      const userAgent = navigator.userAgent;
      isSafari = /^((?!chrome|android).)*safari/i.test(userAgent) === true;
      const safariMatch = userAgent.match(/Version\/(\d+)/);
      safariVersion = isSafari && safariMatch ? parseInt(safariMatch[1], 10) : -1;
      isFirefox = userAgent.indexOf("Firefox") > -1;
      firefoxVersion = isFirefox ? userAgent.match(/Firefox\/([0-9]+)\./)[1] : -1;
    }
    if (typeof createImageBitmap === "undefined" || isSafari && safariVersion < 17 || isFirefox && firefoxVersion < 98) {
      this.textureLoader = new import_three2.TextureLoader(this.options.manager);
    } else {
      this.textureLoader = new import_three2.ImageBitmapLoader(this.options.manager);
    }
    this.textureLoader.setCrossOrigin(this.options.crossOrigin);
    this.textureLoader.setRequestHeader(this.options.requestHeader);
    this.fileLoader = new import_three2.FileLoader(this.options.manager);
    this.fileLoader.setResponseType("arraybuffer");
    if (this.options.crossOrigin === "use-credentials") {
      this.fileLoader.setWithCredentials(true);
    }
  }
  setExtensions(extensions) {
    this.extensions = extensions;
  }
  setPlugins(plugins) {
    this.plugins = plugins;
  }
  parse(onLoad, onError) {
    const parser = this;
    const json = this.json;
    const extensions = this.extensions;
    this.cache.removeAll();
    this.nodeCache = {};
    this._invokeAll(function(ext) {
      return ext._markDefs && ext._markDefs();
    });
    Promise.all(this._invokeAll(function(ext) {
      return ext.beforeRoot && ext.beforeRoot();
    })).then(function() {
      return Promise.all([
        parser.getDependencies("scene"),
        parser.getDependencies("animation"),
        parser.getDependencies("camera")
      ]);
    }).then(function(dependencies) {
      const result = {
        scene: dependencies[0][json.scene || 0],
        scenes: dependencies[0],
        animations: dependencies[1],
        cameras: dependencies[2],
        asset: json.asset,
        parser,
        userData: {}
      };
      addUnknownExtensionsToUserData(extensions, result, json);
      assignExtrasToUserData(result, json);
      return Promise.all(parser._invokeAll(function(ext) {
        return ext.afterRoot && ext.afterRoot(result);
      })).then(function() {
        for (const scene of result.scenes) {
          scene.updateMatrixWorld();
        }
        onLoad(result);
      });
    }).catch(onError);
  }
  /**
   * Marks the special nodes/meshes in json for efficient parse.
   *
   * @private
   */
  _markDefs() {
    const nodeDefs = this.json.nodes || [];
    const skinDefs = this.json.skins || [];
    const meshDefs = this.json.meshes || [];
    for (let skinIndex = 0, skinLength = skinDefs.length; skinIndex < skinLength; skinIndex++) {
      const joints2 = skinDefs[skinIndex].joints;
      for (let i = 0, il = joints2.length; i < il; i++) {
        nodeDefs[joints2[i]].isBone = true;
      }
    }
    for (let nodeIndex = 0, nodeLength = nodeDefs.length; nodeIndex < nodeLength; nodeIndex++) {
      const nodeDef = nodeDefs[nodeIndex];
      if (nodeDef.mesh !== void 0) {
        this._addNodeRef(this.meshCache, nodeDef.mesh);
        if (nodeDef.skin !== void 0) {
          meshDefs[nodeDef.mesh].isSkinnedMesh = true;
        }
      }
      if (nodeDef.camera !== void 0) {
        this._addNodeRef(this.cameraCache, nodeDef.camera);
      }
    }
  }
  /**
   * Counts references to shared node / Object3D resources. These resources
   * can be reused, or "instantiated", at multiple nodes in the scene
   * hierarchy. Mesh, Camera, and Light instances are instantiated and must
   * be marked. Non-scenegraph resources (like Materials, Geometries, and
   * Textures) can be reused directly and are not marked here.
   *
   * Example: CesiumMilkTruck sample model reuses "Wheel" meshes.
   *
   * @private
   * @param {Object} cache
   * @param {Object3D} index
   */
  _addNodeRef(cache, index) {
    if (index === void 0) return;
    if (cache.refs[index] === void 0) {
      cache.refs[index] = cache.uses[index] = 0;
    }
    cache.refs[index]++;
  }
  /**
   * Returns a reference to a shared resource, cloning it if necessary.
   *
   * @private
   * @param {Object} cache
   * @param {number} index
   * @param {Object} object
   * @return {Object}
   */
  _getNodeRef(cache, index, object) {
    if (cache.refs[index] <= 1) return object;
    const ref = object.clone();
    const updateMappings = (original, clone) => {
      const mappings = this.associations.get(original);
      if (mappings != null) {
        this.associations.set(clone, mappings);
      }
      for (const [i, child] of original.children.entries()) {
        updateMappings(child, clone.children[i]);
      }
    };
    updateMappings(object, ref);
    ref.name += "_instance_" + cache.uses[index]++;
    return ref;
  }
  _invokeOne(func) {
    const extensions = Object.values(this.plugins);
    extensions.push(this);
    for (let i = 0; i < extensions.length; i++) {
      const result = func(extensions[i]);
      if (result) return result;
    }
    return null;
  }
  _invokeAll(func) {
    const extensions = Object.values(this.plugins);
    extensions.unshift(this);
    const pending = [];
    for (let i = 0; i < extensions.length; i++) {
      const result = func(extensions[i]);
      if (result) pending.push(result);
    }
    return pending;
  }
  /**
   * Requests the specified dependency asynchronously, with caching.
   *
   * @private
   * @param {string} type
   * @param {number} index
   * @return {Promise<Object3D|Material|Texture|AnimationClip|ArrayBuffer|Object>}
   */
  getDependency(type, index) {
    const cacheKey = type + ":" + index;
    let dependency = this.cache.get(cacheKey);
    if (!dependency) {
      switch (type) {
        case "scene":
          dependency = this.loadScene(index);
          break;
        case "node":
          dependency = this._invokeOne(function(ext) {
            return ext.loadNode && ext.loadNode(index);
          });
          break;
        case "mesh":
          dependency = this._invokeOne(function(ext) {
            return ext.loadMesh && ext.loadMesh(index);
          });
          break;
        case "accessor":
          dependency = this.loadAccessor(index);
          break;
        case "bufferView":
          dependency = this._invokeOne(function(ext) {
            return ext.loadBufferView && ext.loadBufferView(index);
          });
          break;
        case "buffer":
          dependency = this.loadBuffer(index);
          break;
        case "material":
          dependency = this._invokeOne(function(ext) {
            return ext.loadMaterial && ext.loadMaterial(index);
          });
          break;
        case "texture":
          dependency = this._invokeOne(function(ext) {
            return ext.loadTexture && ext.loadTexture(index);
          });
          break;
        case "skin":
          dependency = this.loadSkin(index);
          break;
        case "animation":
          dependency = this._invokeOne(function(ext) {
            return ext.loadAnimation && ext.loadAnimation(index);
          });
          break;
        case "camera":
          dependency = this.loadCamera(index);
          break;
        default:
          dependency = this._invokeOne(function(ext) {
            return ext != this && ext.getDependency && ext.getDependency(type, index);
          });
          if (!dependency) {
            throw new Error("Unknown type: " + type);
          }
          break;
      }
      this.cache.add(cacheKey, dependency);
    }
    return dependency;
  }
  /**
   * Requests all dependencies of the specified type asynchronously, with caching.
   *
   * @private
   * @param {string} type
   * @return {Promise<Array<Object>>}
   */
  getDependencies(type) {
    let dependencies = this.cache.get(type);
    if (!dependencies) {
      const parser = this;
      const defs = this.json[type + (type === "mesh" ? "es" : "s")] || [];
      dependencies = Promise.all(defs.map(function(def, index) {
        return parser.getDependency(type, index);
      }));
      this.cache.add(type, dependencies);
    }
    return dependencies;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   *
   * @private
   * @param {number} bufferIndex
   * @return {Promise<ArrayBuffer>}
   */
  loadBuffer(bufferIndex) {
    const bufferDef = this.json.buffers[bufferIndex];
    const loader = this.fileLoader;
    if (bufferDef.type && bufferDef.type !== "arraybuffer") {
      throw new Error("THREE.GLTFLoader: " + bufferDef.type + " buffer type is not supported.");
    }
    if (bufferDef.uri === void 0 && bufferIndex === 0) {
      return Promise.resolve(this.extensions[EXTENSIONS.KHR_BINARY_GLTF].body);
    }
    const options = this.options;
    return new Promise(function(resolve, reject) {
      loader.load(import_three2.LoaderUtils.resolveURL(bufferDef.uri, options.path), resolve, void 0, function() {
        reject(new Error('THREE.GLTFLoader: Failed to load buffer "' + bufferDef.uri + '".'));
      });
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
   *
   * @private
   * @param {number} bufferViewIndex
   * @return {Promise<ArrayBuffer>}
   */
  loadBufferView(bufferViewIndex) {
    const bufferViewDef = this.json.bufferViews[bufferViewIndex];
    return this.getDependency("buffer", bufferViewDef.buffer).then(function(buffer) {
      const byteLength = bufferViewDef.byteLength || 0;
      const byteOffset = bufferViewDef.byteOffset || 0;
      return buffer.slice(byteOffset, byteOffset + byteLength);
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#accessors
   *
   * @private
   * @param {number} accessorIndex
   * @return {Promise<BufferAttribute|InterleavedBufferAttribute>}
   */
  loadAccessor(accessorIndex) {
    const parser = this;
    const json = this.json;
    const accessorDef = this.json.accessors[accessorIndex];
    if (accessorDef.bufferView === void 0 && accessorDef.sparse === void 0) {
      const itemSize = WEBGL_TYPE_SIZES[accessorDef.type];
      const TypedArray = WEBGL_COMPONENT_TYPES[accessorDef.componentType];
      const normalized = accessorDef.normalized === true;
      const array = new TypedArray(accessorDef.count * itemSize);
      return Promise.resolve(new import_three2.BufferAttribute(array, itemSize, normalized));
    }
    const pendingBufferViews = [];
    if (accessorDef.bufferView !== void 0) {
      pendingBufferViews.push(this.getDependency("bufferView", accessorDef.bufferView));
    } else {
      pendingBufferViews.push(null);
    }
    if (accessorDef.sparse !== void 0) {
      pendingBufferViews.push(this.getDependency("bufferView", accessorDef.sparse.indices.bufferView));
      pendingBufferViews.push(this.getDependency("bufferView", accessorDef.sparse.values.bufferView));
    }
    return Promise.all(pendingBufferViews).then(function(bufferViews) {
      const bufferView = bufferViews[0];
      const itemSize = WEBGL_TYPE_SIZES[accessorDef.type];
      const TypedArray = WEBGL_COMPONENT_TYPES[accessorDef.componentType];
      const elementBytes = TypedArray.BYTES_PER_ELEMENT;
      const itemBytes = elementBytes * itemSize;
      const byteOffset = accessorDef.byteOffset || 0;
      const byteStride = accessorDef.bufferView !== void 0 ? json.bufferViews[accessorDef.bufferView].byteStride : void 0;
      const normalized = accessorDef.normalized === true;
      let array, bufferAttribute;
      if (byteStride && byteStride !== itemBytes) {
        const ibSlice = Math.floor(byteOffset / byteStride);
        const ibCacheKey = "InterleavedBuffer:" + accessorDef.bufferView + ":" + accessorDef.componentType + ":" + ibSlice + ":" + accessorDef.count;
        let ib = parser.cache.get(ibCacheKey);
        if (!ib) {
          array = new TypedArray(bufferView, ibSlice * byteStride, accessorDef.count * byteStride / elementBytes);
          ib = new import_three2.InterleavedBuffer(array, byteStride / elementBytes);
          parser.cache.add(ibCacheKey, ib);
        }
        bufferAttribute = new import_three2.InterleavedBufferAttribute(ib, itemSize, byteOffset % byteStride / elementBytes, normalized);
      } else {
        if (bufferView === null) {
          array = new TypedArray(accessorDef.count * itemSize);
        } else {
          array = new TypedArray(bufferView, byteOffset, accessorDef.count * itemSize);
        }
        bufferAttribute = new import_three2.BufferAttribute(array, itemSize, normalized);
      }
      if (accessorDef.sparse !== void 0) {
        const itemSizeIndices = WEBGL_TYPE_SIZES.SCALAR;
        const TypedArrayIndices = WEBGL_COMPONENT_TYPES[accessorDef.sparse.indices.componentType];
        const byteOffsetIndices = accessorDef.sparse.indices.byteOffset || 0;
        const byteOffsetValues = accessorDef.sparse.values.byteOffset || 0;
        const sparseIndices = new TypedArrayIndices(bufferViews[1], byteOffsetIndices, accessorDef.sparse.count * itemSizeIndices);
        const sparseValues = new TypedArray(bufferViews[2], byteOffsetValues, accessorDef.sparse.count * itemSize);
        if (bufferView !== null) {
          bufferAttribute = new import_three2.BufferAttribute(bufferAttribute.array.slice(), bufferAttribute.itemSize, bufferAttribute.normalized);
        }
        bufferAttribute.normalized = false;
        for (let i = 0, il = sparseIndices.length; i < il; i++) {
          const index = sparseIndices[i];
          bufferAttribute.setX(index, sparseValues[i * itemSize]);
          if (itemSize >= 2) bufferAttribute.setY(index, sparseValues[i * itemSize + 1]);
          if (itemSize >= 3) bufferAttribute.setZ(index, sparseValues[i * itemSize + 2]);
          if (itemSize >= 4) bufferAttribute.setW(index, sparseValues[i * itemSize + 3]);
          if (itemSize >= 5) throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
        }
        bufferAttribute.normalized = normalized;
      }
      return bufferAttribute;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#textures
   *
   * @private
   * @param {number} textureIndex
   * @return {Promise<?Texture>}
   */
  loadTexture(textureIndex) {
    const json = this.json;
    const options = this.options;
    const textureDef = json.textures[textureIndex];
    const sourceIndex = textureDef.source;
    const sourceDef = json.images[sourceIndex];
    let loader = this.textureLoader;
    if (sourceDef.uri) {
      const handler = options.manager.getHandler(sourceDef.uri);
      if (handler !== null) loader = handler;
    }
    return this.loadTextureImage(textureIndex, sourceIndex, loader);
  }
  loadTextureImage(textureIndex, sourceIndex, loader) {
    const parser = this;
    const json = this.json;
    const textureDef = json.textures[textureIndex];
    const sourceDef = json.images[sourceIndex];
    const cacheKey = (sourceDef.uri || sourceDef.bufferView) + ":" + textureDef.sampler;
    if (this.textureCache[cacheKey]) {
      return this.textureCache[cacheKey];
    }
    const promise = this.loadImageSource(sourceIndex, loader).then(function(texture) {
      texture.flipY = false;
      texture.name = textureDef.name || sourceDef.name || "";
      if (texture.name === "" && typeof sourceDef.uri === "string" && sourceDef.uri.startsWith("data:image/") === false) {
        texture.name = sourceDef.uri;
      }
      const samplers = json.samplers || {};
      const sampler = samplers[textureDef.sampler] || {};
      texture.magFilter = WEBGL_FILTERS[sampler.magFilter] || import_three2.LinearFilter;
      texture.minFilter = WEBGL_FILTERS[sampler.minFilter] || import_three2.LinearMipmapLinearFilter;
      texture.wrapS = WEBGL_WRAPPINGS[sampler.wrapS] || import_three2.RepeatWrapping;
      texture.wrapT = WEBGL_WRAPPINGS[sampler.wrapT] || import_three2.RepeatWrapping;
      texture.generateMipmaps = !texture.isCompressedTexture && texture.minFilter !== import_three2.NearestFilter && texture.minFilter !== import_three2.LinearFilter;
      parser.associations.set(texture, { textures: textureIndex });
      return texture;
    }).catch(function() {
      return null;
    });
    this.textureCache[cacheKey] = promise;
    return promise;
  }
  loadImageSource(sourceIndex, loader) {
    const parser = this;
    const json = this.json;
    const options = this.options;
    if (this.sourceCache[sourceIndex] !== void 0) {
      return this.sourceCache[sourceIndex].then((texture) => texture.clone());
    }
    const sourceDef = json.images[sourceIndex];
    const URL = self.URL || self.webkitURL;
    let sourceURI = sourceDef.uri || "";
    let isObjectURL = false;
    if (sourceDef.bufferView !== void 0) {
      sourceURI = parser.getDependency("bufferView", sourceDef.bufferView).then(function(bufferView) {
        isObjectURL = true;
        const blob = new Blob([bufferView], { type: sourceDef.mimeType });
        sourceURI = URL.createObjectURL(blob);
        return sourceURI;
      });
    } else if (sourceDef.uri === void 0) {
      throw new Error("THREE.GLTFLoader: Image " + sourceIndex + " is missing URI and bufferView");
    }
    const promise = Promise.resolve(sourceURI).then(function(sourceURI2) {
      return new Promise(function(resolve, reject) {
        let onLoad = resolve;
        if (loader.isImageBitmapLoader === true) {
          onLoad = function(imageBitmap) {
            const texture = new import_three2.Texture(imageBitmap);
            texture.needsUpdate = true;
            resolve(texture);
          };
        }
        loader.load(import_three2.LoaderUtils.resolveURL(sourceURI2, options.path), onLoad, void 0, reject);
      });
    }).then(function(texture) {
      if (isObjectURL === true) {
        URL.revokeObjectURL(sourceURI);
      }
      assignExtrasToUserData(texture, sourceDef);
      texture.userData.mimeType = sourceDef.mimeType || getImageURIMimeType(sourceDef.uri);
      return texture;
    }).catch(function(error) {
      console.error("THREE.GLTFLoader: Couldn't load texture", sourceURI);
      throw error;
    });
    this.sourceCache[sourceIndex] = promise;
    return promise;
  }
  /**
   * Asynchronously assigns a texture to the given material parameters.
   *
   * @private
   * @param {Object} materialParams
   * @param {string} mapName
   * @param {Object} mapDef
   * @param {string} [colorSpace]
   * @return {Promise<Texture>}
   */
  assignTexture(materialParams, mapName, mapDef, colorSpace) {
    const parser = this;
    return this.getDependency("texture", mapDef.index).then(function(texture) {
      if (!texture) return null;
      if (mapDef.texCoord !== void 0 && mapDef.texCoord > 0) {
        texture = texture.clone();
        texture.channel = mapDef.texCoord;
      }
      if (parser.extensions[EXTENSIONS.KHR_TEXTURE_TRANSFORM]) {
        const transform = mapDef.extensions !== void 0 ? mapDef.extensions[EXTENSIONS.KHR_TEXTURE_TRANSFORM] : void 0;
        if (transform) {
          const gltfReference = parser.associations.get(texture);
          texture = parser.extensions[EXTENSIONS.KHR_TEXTURE_TRANSFORM].extendTexture(texture, transform);
          parser.associations.set(texture, gltfReference);
        }
      }
      if (colorSpace !== void 0) {
        texture.colorSpace = colorSpace;
      }
      materialParams[mapName] = texture;
      return texture;
    });
  }
  /**
   * Assigns final material to a Mesh, Line, or Points instance. The instance
   * already has a material (generated from the glTF material options alone)
   * but reuse of the same glTF material may require multiple threejs materials
   * to accommodate different primitive types, defines, etc. New materials will
   * be created if necessary, and reused from a cache.
   *
   * @private
   * @param {Object3D} mesh Mesh, Line, or Points instance.
   */
  assignFinalMaterial(mesh) {
    const geometry = mesh.geometry;
    let material = mesh.material;
    const useDerivativeTangents = geometry.attributes.tangent === void 0;
    const useVertexColors = geometry.attributes.color !== void 0;
    const useFlatShading = geometry.attributes.normal === void 0;
    if (mesh.isPoints) {
      const cacheKey = "PointsMaterial:" + material.uuid;
      let pointsMaterial = this.cache.get(cacheKey);
      if (!pointsMaterial) {
        pointsMaterial = new import_three2.PointsMaterial();
        import_three2.Material.prototype.copy.call(pointsMaterial, material);
        pointsMaterial.color.copy(material.color);
        pointsMaterial.map = material.map;
        pointsMaterial.sizeAttenuation = false;
        this.cache.add(cacheKey, pointsMaterial);
      }
      material = pointsMaterial;
    } else if (mesh.isLine) {
      const cacheKey = "LineBasicMaterial:" + material.uuid;
      let lineMaterial = this.cache.get(cacheKey);
      if (!lineMaterial) {
        lineMaterial = new import_three2.LineBasicMaterial();
        import_three2.Material.prototype.copy.call(lineMaterial, material);
        lineMaterial.color.copy(material.color);
        lineMaterial.map = material.map;
        this.cache.add(cacheKey, lineMaterial);
      }
      material = lineMaterial;
    }
    if (useDerivativeTangents || useVertexColors || useFlatShading) {
      let cacheKey = "ClonedMaterial:" + material.uuid + ":";
      if (useDerivativeTangents) cacheKey += "derivative-tangents:";
      if (useVertexColors) cacheKey += "vertex-colors:";
      if (useFlatShading) cacheKey += "flat-shading:";
      let cachedMaterial = this.cache.get(cacheKey);
      if (!cachedMaterial) {
        cachedMaterial = material.clone();
        if (useVertexColors) cachedMaterial.vertexColors = true;
        if (useFlatShading) cachedMaterial.flatShading = true;
        if (useDerivativeTangents) {
          if (cachedMaterial.normalScale) cachedMaterial.normalScale.y *= -1;
          if (cachedMaterial.clearcoatNormalScale) cachedMaterial.clearcoatNormalScale.y *= -1;
        }
        this.cache.add(cacheKey, cachedMaterial);
        this.associations.set(cachedMaterial, this.associations.get(material));
      }
      material = cachedMaterial;
    }
    mesh.material = material;
  }
  getMaterialType() {
    return import_three2.MeshStandardMaterial;
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#materials
   *
   * @private
   * @param {number} materialIndex
   * @return {Promise<Material>}
   */
  loadMaterial(materialIndex) {
    const parser = this;
    const json = this.json;
    const extensions = this.extensions;
    const materialDef = json.materials[materialIndex];
    let materialType;
    const materialParams = {};
    const materialExtensions = materialDef.extensions || {};
    const pending = [];
    if (materialExtensions[EXTENSIONS.KHR_MATERIALS_UNLIT]) {
      const kmuExtension = extensions[EXTENSIONS.KHR_MATERIALS_UNLIT];
      materialType = kmuExtension.getMaterialType();
      pending.push(kmuExtension.extendParams(materialParams, materialDef, parser));
    } else {
      const metallicRoughness = materialDef.pbrMetallicRoughness || {};
      materialParams.color = new import_three2.Color(1, 1, 1);
      materialParams.opacity = 1;
      if (Array.isArray(metallicRoughness.baseColorFactor)) {
        const array = metallicRoughness.baseColorFactor;
        materialParams.color.setRGB(array[0], array[1], array[2], import_three2.LinearSRGBColorSpace);
        materialParams.opacity = array[3];
      }
      if (metallicRoughness.baseColorTexture !== void 0) {
        pending.push(parser.assignTexture(materialParams, "map", metallicRoughness.baseColorTexture, import_three2.SRGBColorSpace));
      }
      materialParams.metalness = metallicRoughness.metallicFactor !== void 0 ? metallicRoughness.metallicFactor : 1;
      materialParams.roughness = metallicRoughness.roughnessFactor !== void 0 ? metallicRoughness.roughnessFactor : 1;
      if (metallicRoughness.metallicRoughnessTexture !== void 0) {
        pending.push(parser.assignTexture(materialParams, "metalnessMap", metallicRoughness.metallicRoughnessTexture));
        pending.push(parser.assignTexture(materialParams, "roughnessMap", metallicRoughness.metallicRoughnessTexture));
      }
      materialType = this._invokeOne(function(ext) {
        return ext.getMaterialType && ext.getMaterialType(materialIndex);
      });
      pending.push(Promise.all(this._invokeAll(function(ext) {
        return ext.extendMaterialParams && ext.extendMaterialParams(materialIndex, materialParams);
      })));
    }
    if (materialDef.doubleSided === true) {
      materialParams.side = import_three2.DoubleSide;
    }
    const alphaMode = materialDef.alphaMode || ALPHA_MODES.OPAQUE;
    if (alphaMode === ALPHA_MODES.BLEND) {
      materialParams.transparent = true;
      materialParams.depthWrite = false;
    } else {
      materialParams.transparent = false;
      if (alphaMode === ALPHA_MODES.MASK) {
        materialParams.alphaTest = materialDef.alphaCutoff !== void 0 ? materialDef.alphaCutoff : 0.5;
      }
    }
    if (materialDef.normalTexture !== void 0 && materialType !== import_three2.MeshBasicMaterial) {
      pending.push(parser.assignTexture(materialParams, "normalMap", materialDef.normalTexture));
      materialParams.normalScale = new import_three2.Vector2(1, 1);
      if (materialDef.normalTexture.scale !== void 0) {
        const scale = materialDef.normalTexture.scale;
        materialParams.normalScale.set(scale, scale);
      }
    }
    if (materialDef.occlusionTexture !== void 0 && materialType !== import_three2.MeshBasicMaterial) {
      pending.push(parser.assignTexture(materialParams, "aoMap", materialDef.occlusionTexture));
      if (materialDef.occlusionTexture.strength !== void 0) {
        materialParams.aoMapIntensity = materialDef.occlusionTexture.strength;
      }
    }
    if (materialDef.emissiveFactor !== void 0 && materialType !== import_three2.MeshBasicMaterial) {
      const emissiveFactor = materialDef.emissiveFactor;
      materialParams.emissive = new import_three2.Color().setRGB(emissiveFactor[0], emissiveFactor[1], emissiveFactor[2], import_three2.LinearSRGBColorSpace);
    }
    if (materialDef.emissiveTexture !== void 0 && materialType !== import_three2.MeshBasicMaterial) {
      pending.push(parser.assignTexture(materialParams, "emissiveMap", materialDef.emissiveTexture, import_three2.SRGBColorSpace));
    }
    return Promise.all(pending).then(function() {
      const material = new materialType(materialParams);
      if (materialDef.name) material.name = materialDef.name;
      assignExtrasToUserData(material, materialDef);
      parser.associations.set(material, { materials: materialIndex });
      if (materialDef.extensions) addUnknownExtensionsToUserData(extensions, material, materialDef);
      return material;
    });
  }
  /**
   * When Object3D instances are targeted by animation, they need unique names.
   *
   * @private
   * @param {string} originalName
   * @return {string}
   */
  createUniqueName(originalName) {
    const sanitizedName = import_three2.PropertyBinding.sanitizeNodeName(originalName || "");
    if (sanitizedName in this.nodeNamesUsed) {
      return sanitizedName + "_" + ++this.nodeNamesUsed[sanitizedName];
    } else {
      this.nodeNamesUsed[sanitizedName] = 0;
      return sanitizedName;
    }
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#geometry
   *
   * Creates BufferGeometries from primitives.
   *
   * @private
   * @param {Array<GLTF.Primitive>} primitives
   * @return {Promise<Array<BufferGeometry>>}
   */
  loadGeometries(primitives) {
    const parser = this;
    const extensions = this.extensions;
    const cache = this.primitiveCache;
    function createDracoPrimitive(primitive) {
      return extensions[EXTENSIONS.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(primitive, parser).then(function(geometry) {
        return addPrimitiveAttributes(geometry, primitive, parser);
      });
    }
    const pending = [];
    for (let i = 0, il = primitives.length; i < il; i++) {
      const primitive = primitives[i];
      const cacheKey = createPrimitiveKey(primitive);
      const cached = cache[cacheKey];
      if (cached) {
        pending.push(cached.promise);
      } else {
        let geometryPromise;
        if (primitive.extensions && primitive.extensions[EXTENSIONS.KHR_DRACO_MESH_COMPRESSION]) {
          geometryPromise = createDracoPrimitive(primitive);
        } else {
          geometryPromise = addPrimitiveAttributes(new import_three2.BufferGeometry(), primitive, parser);
        }
        cache[cacheKey] = { primitive, promise: geometryPromise };
        pending.push(geometryPromise);
      }
    }
    return Promise.all(pending);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#meshes
   *
   * @private
   * @param {number} meshIndex
   * @return {Promise<Group|Mesh|SkinnedMesh|Line|Points>}
   */
  loadMesh(meshIndex) {
    const parser = this;
    const json = this.json;
    const extensions = this.extensions;
    const meshDef = json.meshes[meshIndex];
    const primitives = meshDef.primitives;
    const pending = [];
    for (let i = 0, il = primitives.length; i < il; i++) {
      const material = primitives[i].material === void 0 ? createDefaultMaterial(this.cache) : this.getDependency("material", primitives[i].material);
      pending.push(material);
    }
    pending.push(parser.loadGeometries(primitives));
    return Promise.all(pending).then(function(results) {
      const materials = results.slice(0, results.length - 1);
      const geometries = results[results.length - 1];
      const meshes = [];
      for (let i = 0, il = geometries.length; i < il; i++) {
        const geometry = geometries[i];
        const primitive = primitives[i];
        let mesh;
        const material = materials[i];
        if (primitive.mode === WEBGL_CONSTANTS.TRIANGLES || primitive.mode === WEBGL_CONSTANTS.TRIANGLE_STRIP || primitive.mode === WEBGL_CONSTANTS.TRIANGLE_FAN || primitive.mode === void 0) {
          mesh = meshDef.isSkinnedMesh === true ? new import_three2.SkinnedMesh(geometry, material) : new import_three2.Mesh(geometry, material);
          if (mesh.isSkinnedMesh === true) {
            mesh.normalizeSkinWeights();
          }
          if (primitive.mode === WEBGL_CONSTANTS.TRIANGLE_STRIP) {
            mesh.geometry = toTrianglesDrawMode(mesh.geometry, import_three2.TriangleStripDrawMode);
          } else if (primitive.mode === WEBGL_CONSTANTS.TRIANGLE_FAN) {
            mesh.geometry = toTrianglesDrawMode(mesh.geometry, import_three2.TriangleFanDrawMode);
          }
        } else if (primitive.mode === WEBGL_CONSTANTS.LINES) {
          mesh = new import_three2.LineSegments(geometry, material);
        } else if (primitive.mode === WEBGL_CONSTANTS.LINE_STRIP) {
          mesh = new import_three2.Line(geometry, material);
        } else if (primitive.mode === WEBGL_CONSTANTS.LINE_LOOP) {
          mesh = new import_three2.LineLoop(geometry, material);
        } else if (primitive.mode === WEBGL_CONSTANTS.POINTS) {
          mesh = new import_three2.Points(geometry, material);
        } else {
          throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + primitive.mode);
        }
        if (Object.keys(mesh.geometry.morphAttributes).length > 0) {
          updateMorphTargets(mesh, meshDef);
        }
        mesh.name = parser.createUniqueName(meshDef.name || "mesh_" + meshIndex);
        assignExtrasToUserData(mesh, meshDef);
        if (primitive.extensions) addUnknownExtensionsToUserData(extensions, mesh, primitive);
        parser.assignFinalMaterial(mesh);
        meshes.push(mesh);
      }
      for (let i = 0, il = meshes.length; i < il; i++) {
        parser.associations.set(meshes[i], {
          meshes: meshIndex,
          primitives: i
        });
      }
      if (meshes.length === 1) {
        if (meshDef.extensions) addUnknownExtensionsToUserData(extensions, meshes[0], meshDef);
        return meshes[0];
      }
      const group = new import_three2.Group();
      if (meshDef.extensions) addUnknownExtensionsToUserData(extensions, group, meshDef);
      parser.associations.set(group, { meshes: meshIndex });
      for (let i = 0, il = meshes.length; i < il; i++) {
        group.add(meshes[i]);
      }
      return group;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#cameras
   *
   * @private
   * @param {number} cameraIndex
   * @return {Promise<Camera>|undefined}
   */
  loadCamera(cameraIndex) {
    let camera;
    const cameraDef = this.json.cameras[cameraIndex];
    const params = cameraDef[cameraDef.type];
    if (!params) {
      console.warn("THREE.GLTFLoader: Missing camera parameters.");
      return;
    }
    if (cameraDef.type === "perspective") {
      camera = new import_three2.PerspectiveCamera(import_three2.MathUtils.radToDeg(params.yfov), params.aspectRatio || 1, params.znear || 1, params.zfar || 2e6);
    } else if (cameraDef.type === "orthographic") {
      camera = new import_three2.OrthographicCamera(-params.xmag, params.xmag, params.ymag, -params.ymag, params.znear, params.zfar);
    }
    if (cameraDef.name) camera.name = this.createUniqueName(cameraDef.name);
    assignExtrasToUserData(camera, cameraDef);
    return Promise.resolve(camera);
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#skins
   *
   * @private
   * @param {number} skinIndex
   * @return {Promise<Skeleton>}
   */
  loadSkin(skinIndex) {
    const skinDef = this.json.skins[skinIndex];
    const pending = [];
    for (let i = 0, il = skinDef.joints.length; i < il; i++) {
      pending.push(this._loadNodeShallow(skinDef.joints[i]));
    }
    if (skinDef.inverseBindMatrices !== void 0) {
      pending.push(this.getDependency("accessor", skinDef.inverseBindMatrices));
    } else {
      pending.push(null);
    }
    return Promise.all(pending).then(function(results) {
      const inverseBindMatrices = results.pop();
      const jointNodes = results;
      const bones = [];
      const boneInverses = [];
      for (let i = 0, il = jointNodes.length; i < il; i++) {
        const jointNode = jointNodes[i];
        if (jointNode) {
          bones.push(jointNode);
          const mat = new import_three2.Matrix4();
          if (inverseBindMatrices !== null) {
            mat.fromArray(inverseBindMatrices.array, i * 16);
          }
          boneInverses.push(mat);
        } else {
          console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', skinDef.joints[i]);
        }
      }
      return new import_three2.Skeleton(bones, boneInverses);
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#animations
   *
   * @private
   * @param {number} animationIndex
   * @return {Promise<AnimationClip>}
   */
  loadAnimation(animationIndex) {
    const json = this.json;
    const parser = this;
    const animationDef = json.animations[animationIndex];
    const animationName = animationDef.name ? animationDef.name : "animation_" + animationIndex;
    const pendingNodes = [];
    const pendingInputAccessors = [];
    const pendingOutputAccessors = [];
    const pendingSamplers = [];
    const pendingTargets = [];
    for (let i = 0, il = animationDef.channels.length; i < il; i++) {
      const channel = animationDef.channels[i];
      const sampler = animationDef.samplers[channel.sampler];
      const target = channel.target;
      const name = target.node;
      const input = animationDef.parameters !== void 0 ? animationDef.parameters[sampler.input] : sampler.input;
      const output = animationDef.parameters !== void 0 ? animationDef.parameters[sampler.output] : sampler.output;
      if (target.node === void 0) continue;
      pendingNodes.push(this.getDependency("node", name));
      pendingInputAccessors.push(this.getDependency("accessor", input));
      pendingOutputAccessors.push(this.getDependency("accessor", output));
      pendingSamplers.push(sampler);
      pendingTargets.push(target);
    }
    return Promise.all([
      Promise.all(pendingNodes),
      Promise.all(pendingInputAccessors),
      Promise.all(pendingOutputAccessors),
      Promise.all(pendingSamplers),
      Promise.all(pendingTargets)
    ]).then(function(dependencies) {
      const nodes = dependencies[0];
      const inputAccessors = dependencies[1];
      const outputAccessors = dependencies[2];
      const samplers = dependencies[3];
      const targets = dependencies[4];
      const tracks = [];
      for (let i = 0, il = nodes.length; i < il; i++) {
        const node = nodes[i];
        const inputAccessor = inputAccessors[i];
        const outputAccessor = outputAccessors[i];
        const sampler = samplers[i];
        const target = targets[i];
        if (node === void 0) continue;
        if (node.updateMatrix) {
          node.updateMatrix();
        }
        const createdTracks = parser._createAnimationTracks(node, inputAccessor, outputAccessor, sampler, target);
        if (createdTracks) {
          for (let k = 0; k < createdTracks.length; k++) {
            tracks.push(createdTracks[k]);
          }
        }
      }
      const animation = new import_three2.AnimationClip(animationName, void 0, tracks);
      assignExtrasToUserData(animation, animationDef);
      return animation;
    });
  }
  createNodeMesh(nodeIndex) {
    const json = this.json;
    const parser = this;
    const nodeDef = json.nodes[nodeIndex];
    if (nodeDef.mesh === void 0) return null;
    return parser.getDependency("mesh", nodeDef.mesh).then(function(mesh) {
      const node = parser._getNodeRef(parser.meshCache, nodeDef.mesh, mesh);
      if (nodeDef.weights !== void 0) {
        node.traverse(function(o) {
          if (!o.isMesh) return;
          for (let i = 0, il = nodeDef.weights.length; i < il; i++) {
            o.morphTargetInfluences[i] = nodeDef.weights[i];
          }
        });
      }
      return node;
    });
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#nodes-and-hierarchy
   *
   * @private
   * @param {number} nodeIndex
   * @return {Promise<Object3D>}
   */
  loadNode(nodeIndex) {
    const json = this.json;
    const parser = this;
    const nodeDef = json.nodes[nodeIndex];
    const nodePending = parser._loadNodeShallow(nodeIndex);
    const childPending = [];
    const childrenDef = nodeDef.children || [];
    for (let i = 0, il = childrenDef.length; i < il; i++) {
      childPending.push(parser.getDependency("node", childrenDef[i]));
    }
    const skeletonPending = nodeDef.skin === void 0 ? Promise.resolve(null) : parser.getDependency("skin", nodeDef.skin);
    return Promise.all([
      nodePending,
      Promise.all(childPending),
      skeletonPending
    ]).then(function(results) {
      const node = results[0];
      const children = results[1];
      const skeleton = results[2];
      if (skeleton !== null) {
        node.traverse(function(mesh) {
          if (!mesh.isSkinnedMesh) return;
          mesh.bind(skeleton, _identityMatrix);
        });
      }
      for (let i = 0, il = children.length; i < il; i++) {
        node.add(children[i]);
      }
      return node;
    });
  }
  // ._loadNodeShallow() parses a single node.
  // skin and child nodes are created and added in .loadNode() (no '_' prefix).
  _loadNodeShallow(nodeIndex) {
    const json = this.json;
    const extensions = this.extensions;
    const parser = this;
    if (this.nodeCache[nodeIndex] !== void 0) {
      return this.nodeCache[nodeIndex];
    }
    const nodeDef = json.nodes[nodeIndex];
    const nodeName = nodeDef.name ? parser.createUniqueName(nodeDef.name) : "";
    const pending = [];
    const meshPromise = parser._invokeOne(function(ext) {
      return ext.createNodeMesh && ext.createNodeMesh(nodeIndex);
    });
    if (meshPromise) {
      pending.push(meshPromise);
    }
    if (nodeDef.camera !== void 0) {
      pending.push(parser.getDependency("camera", nodeDef.camera).then(function(camera) {
        return parser._getNodeRef(parser.cameraCache, nodeDef.camera, camera);
      }));
    }
    parser._invokeAll(function(ext) {
      return ext.createNodeAttachment && ext.createNodeAttachment(nodeIndex);
    }).forEach(function(promise) {
      pending.push(promise);
    });
    this.nodeCache[nodeIndex] = Promise.all(pending).then(function(objects) {
      let node;
      if (nodeDef.isBone === true) {
        node = new import_three2.Bone();
      } else if (objects.length > 1) {
        node = new import_three2.Group();
      } else if (objects.length === 1) {
        node = objects[0];
      } else {
        node = new import_three2.Object3D();
      }
      if (node !== objects[0]) {
        for (let i = 0, il = objects.length; i < il; i++) {
          node.add(objects[i]);
        }
      }
      if (nodeDef.name) {
        node.userData.name = nodeDef.name;
        node.name = nodeName;
      }
      assignExtrasToUserData(node, nodeDef);
      if (nodeDef.extensions) addUnknownExtensionsToUserData(extensions, node, nodeDef);
      if (nodeDef.matrix !== void 0) {
        const matrix = new import_three2.Matrix4();
        matrix.fromArray(nodeDef.matrix);
        node.applyMatrix4(matrix);
      } else {
        if (nodeDef.translation !== void 0) {
          node.position.fromArray(nodeDef.translation);
        }
        if (nodeDef.rotation !== void 0) {
          node.quaternion.fromArray(nodeDef.rotation);
        }
        if (nodeDef.scale !== void 0) {
          node.scale.fromArray(nodeDef.scale);
        }
      }
      if (!parser.associations.has(node)) {
        parser.associations.set(node, {});
      } else if (nodeDef.mesh !== void 0 && parser.meshCache.refs[nodeDef.mesh] > 1) {
        const mapping = parser.associations.get(node);
        parser.associations.set(node, { ...mapping });
      }
      parser.associations.get(node).nodes = nodeIndex;
      return node;
    });
    return this.nodeCache[nodeIndex];
  }
  /**
   * Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#scenes
   *
   * @private
   * @param {number} sceneIndex
   * @return {Promise<Group>}
   */
  loadScene(sceneIndex) {
    const extensions = this.extensions;
    const sceneDef = this.json.scenes[sceneIndex];
    const parser = this;
    const scene = new import_three2.Group();
    if (sceneDef.name) scene.name = parser.createUniqueName(sceneDef.name);
    assignExtrasToUserData(scene, sceneDef);
    if (sceneDef.extensions) addUnknownExtensionsToUserData(extensions, scene, sceneDef);
    const nodeIds = sceneDef.nodes || [];
    const pending = [];
    for (let i = 0, il = nodeIds.length; i < il; i++) {
      pending.push(parser.getDependency("node", nodeIds[i]));
    }
    return Promise.all(pending).then(function(nodes) {
      for (let i = 0, il = nodes.length; i < il; i++) {
        scene.add(nodes[i]);
      }
      const reduceAssociations = (node) => {
        const reducedAssociations = /* @__PURE__ */ new Map();
        for (const [key, value] of parser.associations) {
          if (key instanceof import_three2.Material || key instanceof import_three2.Texture) {
            reducedAssociations.set(key, value);
          }
        }
        node.traverse((node2) => {
          const mappings = parser.associations.get(node2);
          if (mappings != null) {
            reducedAssociations.set(node2, mappings);
          }
        });
        return reducedAssociations;
      };
      parser.associations = reduceAssociations(scene);
      return scene;
    });
  }
  _createAnimationTracks(node, inputAccessor, outputAccessor, sampler, target) {
    const tracks = [];
    const targetName = node.name ? node.name : node.uuid;
    const targetNames = [];
    if (PATH_PROPERTIES[target.path] === PATH_PROPERTIES.weights) {
      node.traverse(function(object) {
        if (object.morphTargetInfluences) {
          targetNames.push(object.name ? object.name : object.uuid);
        }
      });
    } else {
      targetNames.push(targetName);
    }
    let TypedKeyframeTrack;
    switch (PATH_PROPERTIES[target.path]) {
      case PATH_PROPERTIES.weights:
        TypedKeyframeTrack = import_three2.NumberKeyframeTrack;
        break;
      case PATH_PROPERTIES.rotation:
        TypedKeyframeTrack = import_three2.QuaternionKeyframeTrack;
        break;
      case PATH_PROPERTIES.translation:
      case PATH_PROPERTIES.scale:
        TypedKeyframeTrack = import_three2.VectorKeyframeTrack;
        break;
      default:
        switch (outputAccessor.itemSize) {
          case 1:
            TypedKeyframeTrack = import_three2.NumberKeyframeTrack;
            break;
          case 2:
          case 3:
          default:
            TypedKeyframeTrack = import_three2.VectorKeyframeTrack;
            break;
        }
        break;
    }
    const interpolation = sampler.interpolation !== void 0 ? INTERPOLATION[sampler.interpolation] : import_three2.InterpolateLinear;
    const outputArray = this._getArrayFromAccessor(outputAccessor);
    for (let j = 0, jl = targetNames.length; j < jl; j++) {
      const track = new TypedKeyframeTrack(
        targetNames[j] + "." + PATH_PROPERTIES[target.path],
        inputAccessor.array,
        outputArray,
        interpolation
      );
      if (sampler.interpolation === "CUBICSPLINE") {
        this._createCubicSplineTrackInterpolant(track);
      }
      tracks.push(track);
    }
    return tracks;
  }
  _getArrayFromAccessor(accessor) {
    let outputArray = accessor.array;
    if (accessor.normalized) {
      const scale = getNormalizedComponentScale(outputArray.constructor);
      const scaled = new Float32Array(outputArray.length);
      for (let j = 0, jl = outputArray.length; j < jl; j++) {
        scaled[j] = outputArray[j] * scale;
      }
      outputArray = scaled;
    }
    return outputArray;
  }
  _createCubicSplineTrackInterpolant(track) {
    track.createInterpolant = function InterpolantFactoryMethodGLTFCubicSpline(result) {
      const interpolantType = this instanceof import_three2.QuaternionKeyframeTrack ? GLTFCubicSplineQuaternionInterpolant : GLTFCubicSplineInterpolant;
      return new interpolantType(this.times, this.values, this.getValueSize() / 3, result);
    };
    track.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = true;
  }
};
function computeBounds(geometry, primitiveDef, parser) {
  const attributes = primitiveDef.attributes;
  const box = new import_three2.Box3();
  if (attributes.POSITION !== void 0) {
    const accessor = parser.json.accessors[attributes.POSITION];
    const min = accessor.min;
    const max = accessor.max;
    if (min !== void 0 && max !== void 0) {
      box.set(
        new import_three2.Vector3(min[0], min[1], min[2]),
        new import_three2.Vector3(max[0], max[1], max[2])
      );
      if (accessor.normalized) {
        const boxScale = getNormalizedComponentScale(WEBGL_COMPONENT_TYPES[accessor.componentType]);
        box.min.multiplyScalar(boxScale);
        box.max.multiplyScalar(boxScale);
      }
    } else {
      console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
      return;
    }
  } else {
    return;
  }
  const targets = primitiveDef.targets;
  if (targets !== void 0) {
    const maxDisplacement = new import_three2.Vector3();
    const vector = new import_three2.Vector3();
    for (let i = 0, il = targets.length; i < il; i++) {
      const target = targets[i];
      if (target.POSITION !== void 0) {
        const accessor = parser.json.accessors[target.POSITION];
        const min = accessor.min;
        const max = accessor.max;
        if (min !== void 0 && max !== void 0) {
          vector.setX(Math.max(Math.abs(min[0]), Math.abs(max[0])));
          vector.setY(Math.max(Math.abs(min[1]), Math.abs(max[1])));
          vector.setZ(Math.max(Math.abs(min[2]), Math.abs(max[2])));
          if (accessor.normalized) {
            const boxScale = getNormalizedComponentScale(WEBGL_COMPONENT_TYPES[accessor.componentType]);
            vector.multiplyScalar(boxScale);
          }
          maxDisplacement.max(vector);
        } else {
          console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
        }
      }
    }
    box.expandByVector(maxDisplacement);
  }
  geometry.boundingBox = box;
  const sphere = new import_three2.Sphere();
  box.getCenter(sphere.center);
  sphere.radius = box.min.distanceTo(box.max) / 2;
  geometry.boundingSphere = sphere;
}
function addPrimitiveAttributes(geometry, primitiveDef, parser) {
  const attributes = primitiveDef.attributes;
  const pending = [];
  function assignAttributeAccessor(accessorIndex, attributeName) {
    return parser.getDependency("accessor", accessorIndex).then(function(accessor) {
      geometry.setAttribute(attributeName, accessor);
    });
  }
  for (const gltfAttributeName in attributes) {
    const threeAttributeName = ATTRIBUTES[gltfAttributeName] || gltfAttributeName.toLowerCase();
    if (threeAttributeName in geometry.attributes) continue;
    pending.push(assignAttributeAccessor(attributes[gltfAttributeName], threeAttributeName));
  }
  if (primitiveDef.indices !== void 0 && !geometry.index) {
    const accessor = parser.getDependency("accessor", primitiveDef.indices).then(function(accessor2) {
      geometry.setIndex(accessor2);
    });
    pending.push(accessor);
  }
  if (import_three2.ColorManagement.workingColorSpace !== import_three2.LinearSRGBColorSpace && "COLOR_0" in attributes) {
    console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${import_three2.ColorManagement.workingColorSpace}" not supported.`);
  }
  assignExtrasToUserData(geometry, primitiveDef);
  computeBounds(geometry, primitiveDef, parser);
  return Promise.all(pending).then(function() {
    return primitiveDef.targets !== void 0 ? addMorphTargets(geometry, primitiveDef.targets, parser) : geometry;
  });
}

// ../moon/suit.js
var T3 = __toESM(require("three"), 1);

// ../moon/patina.js
var T2 = __toESM(require("three"), 1);

// ../moon/cosmos.js
var T = __toESM(require("three"), 1);
function random(seed = 48) {
  return () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
}

// ../moon/patina.js
function wearMap() {
  const n = 512, mask = n - 1, rnd = random(4872), pixels = new Uint8ClampedArray(n * n * 4);
  const idx = (x, y) => 4 * ((x & mask) + n * (y & mask));
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const k = idx(x, y), u = x * 2 * Math.PI / n, v2 = y * 2 * Math.PI / n, r = rnd() + rnd() - 1;
    const band = Math.sin(u * 4 + v2 * 3 + 0.8 * Math.sin(7 * v2)) * 0.44 + Math.sin(v2 * 9 - u * 7 + 0.9 * Math.sin(5 * u)) * 0.22 + Math.sin(17 * u + 35 * v2) * 0.08;
    const weave = Math.sin(u * 74 + v2 * 74) * Math.sin(v2 * 74 - u * 74);
    pixels[k] = 132 + 38 * weave + 17 * band + 38 * r;
    pixels[k + 1] = 31 + 22 * band + 13 * r;
    pixels[k + 2] = 116 + 93 * band + 56 * r + 21 * weave;
    pixels[k + 3] = 0;
  }
  for (let i = 0; i < 1300; i++) {
    const x = rnd() * n, y = rnd() * n, angle = i < 440 ? 0.09 + rnd() * 0.12 : rnd() * 6.283;
    const length = 1 + Math.floor(68 * rnd() ** 4), dx = Math.cos(angle), dy = Math.sin(angle);
    const strength = 56 + 110 * rnd(), chip = rnd() > 0.87;
    for (let j = 0; j < length; j++) {
      const h = Math.sin((j + 0.5) * Math.PI / length) * strength;
      const k = idx(Math.floor(x + j * dx), Math.floor(y + j * dy + Math.sin(j * 0.17) * 0.4));
      pixels[k] -= h * 0.34;
      pixels[k + 1] += h * 0.74;
      pixels[k + 2] -= h * 0.48;
      if (chip) pixels[k + 3] = Math.max(pixels[k + 3], h);
    }
  }
  for (let i = 0; i < 810; i++) {
    const x = Math.floor(rnd() * n), y = Math.floor(rnd() * n), r = 1 + rnd() ** 6 * 7;
    for (let v2 = -Math.ceil(r); v2 <= r; v2++) for (let u = -Math.ceil(r); u <= r; u++) {
      const a = 1 - (u * u + v2 * v2) / (r * r);
      if (a <= 0) continue;
      const k = idx(x + u, y + v2);
      pixels[k] -= 63 * a;
      pixels[k + 2] += 95 * a;
    }
  }
  const t = new T2.DataTexture(new Uint8Array(pixels.buffer), n, n);
  t.magFilter = T2.LinearFilter;
  t.minFilter = T2.LinearMipmapLinearFilter;
  t.wrapS = t.wrapT = T2.RepeatWrapping;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}
var gradient = `
  vec3 brushedNormal(vec3 n,vec3 p,float h){
    vec3 a=dFdx(p),b=dFdy(p);
    vec3 r=cross(b,n),s=cross(n,a);
    float d=dot(a,r);
    vec3 grad=sign(d)*(dFdx(h)*r+dFdy(h)*s);
    return normalize(n-grad/max(abs(d),1.e-8));
  }
`;

// ../moon/suit.js
function fitSuit(actor, bones, tile = wearMap()) {
  const dust = { value: 0 }, wear = { value: tile }, horizon = { value: null }, skyLight = { value: 0 };
  actor.traverse((mesh) => {
    if (!mesh.isSkinnedMesh) return;
    const mat = mesh.material;
    if (mat.map) mat.map.anisotropy = 8;
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, { dust, wear });
      shader.vertexShader = "varying vec3 rest;\n" + shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nrest = position;");
      shader.fragmentShader = "varying vec3 rest; uniform sampler2D wear; uniform float dust;\n" + gradient + shader.fragmentShader.replace("#include <map_fragment>", `
         #include <map_fragment>
         vec3 dye=diffuseColor.rgb;
         float chin=smoothstep(.43,.5,rest.y)*(1.-smoothstep(.755,.806,rest.y));
         float face=chin*smoothstep(.235,.297,rest.z)*(1.-smoothstep(.135,.16,abs(rest.x)));
         float cheek=pow(1.-smoothstep(.005,.055,abs(abs(rest.x)-.089)),1.8)*(1.-smoothstep(0.,.028,abs(rest.y-.63)));
         vec3 lemon=mix(vec3(.98,.405,.015),vec3(1.,.80,.047),smoothstep(.54,.745,rest.y));
         lemon=mix(lemon,vec3(1.,.39,.045),.36*cheek);
         float contour=rest.y-(.590+2.04*rest.x*rest.x);
         float aa=max(.001,fwidth(contour)*.57);
         float smile=(1.-smoothstep(.0044-aa,.0044+aa,abs(contour)))*(1.-smoothstep(.056,.073,abs(rest.x)));
         lemon=mix(lemon,vec3(.028,.009,.001),smile);
         vec3 fabric=mix(dye,dye*vec3(1.07,1.115,1.17),smoothstep(.16,.53,dye.b));
         // Quilted panels on the upper arms and thighs, rolled off at low
         // screen resolution so the fine zigzag never aliases in motion.
         vec2 weave=vec2(rest.x+rest.z*.45,rest.y)*32.;
         float loom=max(fwidth(weave.x),fwidth(weave.y));
         float thread=sin((weave.x+weave.y)*3.14)*sin((weave.x-weave.y)*3.14);
         float suit=smoothstep(.13,.5,dye.b)*(1.-step(.344,rest.y))*max(smoothstep(.285,.38,abs(rest.x)),1.-smoothstep(-.52,-.34,rest.y));
         fabric*=1.+.11*thread*suit*(1.-smoothstep(.14,.75,loom));
         vec2 uvSuit=vec2(rest.x-.51*rest.z,rest.y+rest.z*.36);
         vec4 scuff=texture2D(wear,uvSuit*1.82);
         float cuff=1.-smoothstep(-.97,-.50,rest.y+.13*(scuff.b-.5));
         float dirt=cuff*dust*clamp(.31+scuff.b,.22,1.);
         float band=smoothstep(.06,.38,dye.r-dye.b);
         float gasket=1.-smoothstep(.025,.135,max(dye.r,dye.b));
         // Only neutral latches and rims are metallic. The rescue orange
         // bands, coated shell and black gaskets each have their own lobe.
         float helmet=smoothstep(.355,.473,rest.y);
         float neutral=1.-smoothstep(.026,.107,max(dye.r,dye.b)-min(dye.r,dye.b));
         float plate=neutral*smoothstep(.043,.138,dye.g)*(1.-smoothstep(.23,.4,dye.g));
         float bezel=smoothstep(.165,.231,rest.y)*(1.-smoothstep(.314,.364,rest.y))*(1.-smoothstep(.114,.188,abs(rest.x)));
         float gear=max(max(helmet,bezel),max(band,gasket));
         float bare=plate*max(max(helmet,bezel),smoothstep(.688,.867,abs(rest.x)));
         float textile=(1.-gear)*(1.-face);
         vec2 grain=vec2(rest.x+.55*rest.z,rest.y-.23*rest.z)*74.;
         float fade=1.-smoothstep(.18,.62,max(fwidth(grain.x),fwidth(grain.y)));
         float yarn=sin(grain.x*6.283)*sin(grain.y*6.283)*fade;
         float seamDist=abs(length(vec2(rest.x*.884,(rest.y+.172)*.969))-.339);
         float seam=(1.-smoothstep(.005,.012+fwidth(seamDist),seamDist))*smoothstep(.205,.337,rest.z)*textile;
         float edge=1.-smoothstep(.001,.005+fwidth(seamDist),abs(seamDist-.006));
         float occlude=exp(-225.*(rest.y-.349)*(rest.y-.349))*(1.-smoothstep(.155,.338,abs(rest.x)));
         fabric*=1.+(scuff.r-.5)*(.064+.092*textile)+.077*yarn*textile;
         fabric*=1.-.126*occlude-.144*seam-.067*edge*seam;
         fabric*=mix(vec3(1.),vec3(.954,.965,.971),textile);
         fabric=mix(fabric,vec3(.23,.214,.20),dirt*.59);
         diffuseColor.rgb=mix(fabric,lemon,face);
        `).replace("#include <roughnessmap_fragment>", `
         #include <roughnessmap_fragment>
         float r=mix(.916,.568,helmet);
         r=mix(mix(r,.722,band),.829,gasket);
         r=mix(r,.382,bare);
         r+=dirt*.167+(scuff.b-.5)*.156-(.043+.171*bare)*scuff.g;
         roughnessFactor=mix(clamp(r,.282,.978),.637,face);
        `).replace("#include <metalnessmap_fragment>", `
         #include <metalnessmap_fragment>
         metalnessFactor=bare*(.854+.06*scuff.a)*(1.-face)*(1.-dirt);
        `).replace("#include <normal_fragment_maps>", `
         #include <normal_fragment_maps>
         float rise=(scuff.r-.5)*(.0017-.001*gear)-scuff.a*.00135;
         normal=brushedNormal(normal,-vViewPosition,(rise+thread*suit*.00047*(1.-smoothstep(.14,.69,loom))+textile*yarn*.00019+seam*(.0012*edge-.0013))*(1.-face));
        `).replace("#include <emissivemap_fragment>", `
         #include <emissivemap_fragment>
         totalEmissiveRadiance+=.14*diffuseColor.rgb*face;
         float screenLight=smoothstep(.12,.35,dye.b-dye.r)*(1.-smoothstep(.10,.124,abs(rest.x)))*
              smoothstep(.39,.406,rest.z)*step(.216,rest.y)*(1.-step(.302,rest.y));
         totalEmissiveRadiance+=screenLight*vec3(.13,1.02,1.35);
        `);
    };
  });
  const head = new T3.Group();
  head.position.set(0, -0.382, -0.11);
  bones.head.add(head);
  const points = [], ids = [], r = 56, rows = 15;
  for (let j = 0; j <= rows; j++) {
    const rho = j / rows, rad = Math.sin(rho * 1.42), bulge = Math.cos(rho * 1.42);
    for (let i = 0; i < r; i++) {
      const a = i * Math.PI * 2 / r, ny = Math.sin(a) * rad;
      points.push(0.21 * rad * Math.cos(a), 0.628 + 0.179 * ny, 0.235 + 0.208 * bulge + 0.057 * ny * ny);
      const k = j * r + i, l = j * r + (i + 1) % r;
      if (j) ids.push(k - r, k, l, l, l - r, k - r);
    }
  }
  const geo = new T3.BufferGeometry();
  geo.setIndex(ids);
  geo.setAttribute("position", new T3.Float32BufferAttribute(points, 3));
  geo.computeVertexNormals();
  const lens = new T3.Mesh(geo, new T3.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { horizon, skyLight, wear },
    vertexShader: `varying vec3 n,v;varying vec2 suv;
    void main(){vec4 p=modelViewMatrix*vec4(position,1.);suv=position.xy*2.8;n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}`,
    fragmentShader: `varying vec3 n,v;varying vec2 suv;
    uniform samplerCube horizon;uniform sampler2D wear;uniform float skyLight;
    void main(){
      vec3 N=normalize(n),V=normalize(v);
      float rim=pow(1.-clamp(dot(N,V),0.,1.),2.);
      vec3 d=reflect(-V,N);
      // World-space reflection, tied to the real surroundings and the
      // curved glass. Fresnel reflectance rises at grazing angles.
      vec3 reflected=normalize(d*mat3(viewMatrix));
      vec4 abrasion=texture2D(wear,suv);
      float cut=1.-smoothstep(.38,.82,dot(N,V));
      // A scuffed patch widens the reflection lobe at grazing angles.
      float polish=clamp(.085+.39*abrasion.a+.2*abrasion.g+.11*cut,.0,.72);
      vec3 sky=textureCube(horizon,reflected,polish*polish*5.8).rgb;
      float shine=pow(max(dot(reflected,normalize(vec3(-.75,.68,.26))),0.),180.);
      float f0=.043,cosV=clamp(dot(N,V),0.,1.);
      float fresnel=f0+(1.-f0)*pow(1.-cosV,5.);
      float room=.47*max(reflected.y,0.);
      sky=mix(vec3(.03,.13,.24)+room,sky,skyLight);
      float glow=dot(sky,vec3(.26,.56,.18));
      float blemish=abrasion.a*.27+abrasion.g*.047;
      vec3 c=sky*vec3(.86,.95,1.07)+vec3(.018,.05,.084)+shine*.56+blemish;
      float alpha=fresnel+.33*rim+glow*.15+.19*shine+.086*cut+blemish;
      gl_FragColor=vec4(c,clamp(alpha,.04,.91));
      #include <colorspace_fragment>
    }`
  }));
  lens.renderOrder = 3;
  head.add(lens);
  const profile = [
    [0.993, -7e-3],
    [0.993, 2e-3],
    [1.008, 7e-3],
    [1.024, 5e-3],
    [1.032, 1e-3],
    [1.043, 1e-3],
    [1.051, -5e-3],
    [1.106, -0.045],
    [1.104, -0.066],
    [0.982, -0.062],
    [0.993, -7e-3]
  ];
  const rubber = new T3.Color(2435888), trim = new T3.Color(12693124);
  const edgePos = [], edgeColor = [], edgeIds = [];
  for (let j = 0; j < profile.length; j++) {
    const [scale, depth] = profile[j];
    for (let i = 0; i < r; i++) {
      const offset = (rows * r + i) * 3, x = points[offset], y = points[offset + 1] - 0.628, z = points[offset + 2];
      const dilation = y < 0 ? 1 + Math.max(0, -y / 0.177) * Math.min(0.055, Math.max(0, -depth) * 1.5) : 1;
      edgePos.push(x * scale, 0.628 + y * scale * dilation, z + depth);
      const c = j === 4 || j === 5 ? trim : rubber;
      edgeColor.push(c.r, c.g, c.b);
      const a = j * r + i, b = j * r + (i + 1) % r;
      if (j) edgeIds.push(a - r, a, b, b, b - r, a - r);
    }
  }
  const frame = new T3.BufferGeometry();
  frame.setAttribute("position", new T3.Float32BufferAttribute(edgePos, 3));
  frame.setAttribute("color", new T3.Float32BufferAttribute(edgeColor, 3));
  frame.setIndex(edgeIds);
  frame.computeVertexNormals();
  const seal = new T3.Mesh(frame, new T3.MeshStandardMaterial({ vertexColors: true, roughness: 0.51, metalness: 0.17, side: T3.DoubleSide }));
  seal.name = "Visor seal";
  seal.castShadow = true;
  seal.receiveShadow = true;
  head.add(seal);
  const lightMount = new T3.Mesh(new T3.BoxGeometry(0.148, 0.064, 0.066), new T3.MeshStandardMaterial({ color: 6975600, metalness: 0.58, roughness: 0.34 }));
  const diode = new T3.Mesh(new T3.BoxGeometry(0.117, 0.045, 0.018), new T3.MeshStandardMaterial({ color: 12637655, roughness: 0.3, emissive: 11791359, emissiveIntensity: 0.05 }));
  lightMount.position.set(0, 0.866, 0.229);
  lightMount.rotation.x = -0.26;
  diode.position.z = 0.036;
  lightMount.add(diode);
  head.add(lightMount);
  const iris = new T3.MeshStandardMaterial({ color: 12113220, roughness: 0.38, metalness: 0 });
  const pupil = new T3.MeshStandardMaterial({ color: 1120562, roughness: 0.19, metalness: 0 });
  const sparkle = new T3.MeshBasicMaterial({ color: 16777207 });
  const ball = new T3.SphereGeometry(1, 18, 14), eyes = [];
  for (let side of [-1, 1]) {
    const eye = new T3.Group();
    eye.position.set(0.102 * side, 0.687, 0.331);
    eye.rotation.y = side * 0.205;
    head.add(eye);
    eyes.push(eye);
    for (const [material, x, y, z, rx, ry, rz] of [[iris, 0, 0, 0, 0.039, 0.046, 0.032], [pupil, -side * 2e-3, 1e-3, 0.026, 0.023, 0.028, 0.013], [sparkle, -8e-3, 0.014, 0.037, 7e-3, 8e-3, 35e-4]]) {
      const m = new T3.Mesh(ball, material);
      eye.add(m);
      m.position.set(x, y, z);
      m.scale.set(rx, ry, rz);
    }
  }
  return (t, scene, distance = 0, light = false) => {
    diode.material.emissiveIntensity = light ? 3 : 0.05;
    horizon.value = scene?.probe ?? null;
    skyLight.value = horizon.value ? 1 : 0;
    dust.value = scene?.height ? Math.min(1, 0.22 + distance / 32) : 0;
    const phase = t % 5.7, q = Math.abs(phase - 3.05);
    const blink = 1 - 0.93 * (1 - T3.MathUtils.smoothstep(q, 0.012, 0.112));
    for (const eye of eyes) eye.scale.y = blink;
  };
}

// ../moon/motion.js
var THREE = __toESM(require("three"), 1);
var TAU = Math.PI * 2;
var clamp = (v2, a, b) => v2 < a ? a : v2 > b ? b : v2;
var _base = /* @__PURE__ */ new WeakMap();
var _limbs = /* @__PURE__ */ new WeakMap();
var v = new THREE.Vector3();
var w = new THREE.Vector3();
var q0 = new THREE.Quaternion();
var up = new THREE.Vector3();
var soleRotation = new THREE.Euler();
var smooth = THREE.MathUtils.smoothstep;
function joints(b) {
  if (_limbs.has(b)) return _limbs.get(b);
  const pair = ["L", "R"].map((id, i) => {
    const arm = b["arm" + id], fore = b["fore" + id], hand = b["hand" + id];
    const thigh = b["thigh" + id], shin = b["shin" + id], foot = b["foot" + id];
    const A = shin.position, B = foot.position;
    return {
      s: i ? -1 : 1,
      arm,
      fore,
      hand,
      thigh,
      shin,
      foot,
      upper: fore.position.clone().normalize(),
      lower: hand.position.clone().normalize(),
      ankleX: thigh.position.x + A.x + B.x,
      offset: A.x + B.x,
      hipY: thigh.position.y,
      a: Math.hypot(A.z, A.y),
      b: Math.hypot(B.z, B.y),
      ta: Math.atan2(A.z, -A.y),
      tb: Math.atan2(B.z, -B.y)
    };
  });
  _limbs.set(b, pair);
  return pair;
}
var tread = [
  [0.016, -0.144, -0.131],
  [0.075, -0.143, -0.104],
  [-0.05, -0.142, -0.103],
  [0.105, -0.142, -0.062],
  [-0.07, -0.145, -0.043],
  [0.02, -0.145, -0.03],
  [0.112, -0.144, 0.049],
  [-0.073, -0.145, 0.035],
  [0.019, -0.145, 0.075],
  [0.117, -0.144, 0.132],
  [-0.069, -0.145, 0.123],
  [0.015, -0.145, 0.154],
  [0.128, -0.142, 0.203],
  [-0.06, -0.144, 0.219],
  [0.042, -0.145, 0.2],
  [0.104, -0.144, 0.267],
  [-0.032, -0.145, 0.263],
  [0.015, -0.146, 0.27],
  [0.041, -0.142, 0.313],
  [-0.014, -0.139, 0.306]
];
function terrainY(p, x, z, cos, sin) {
  return (p.ground(p.x + cos * x + sin * z, p.z + cos * z - sin * x) - p.baseY) / p.scale;
}
function plant(leg, p, pelvis, cos, sin, weight) {
  const { thigh, hipY, s, z, drop } = leg;
  v.set(leg.ankleX, hipY - drop, thigh.position.z + z).applyQuaternion(pelvis.quaternion).add(pelvis.position);
  let x = v.x, z0 = v.z;
  const across = (terrainY(p, x + 0.09, z0 + 0.07, cos, sin) - terrainY(p, x - 0.09, z0 + 0.07, cos, sin)) / 0.18;
  const along = (terrainY(p, x, z0 + 0.25, cos, sin) - terrainY(p, x, z0 - 0.1, cos, sin)) / 0.35;
  leg.side = -s * 0.077 * smooth(Math.abs(across), 0.27, 0.92) * weight;
  leg.z -= (0.144 + 0.6 * (z + 0.014)) * smooth(Math.abs(along), 0.32, 1.05) * weight;
  if (leg.side || leg.z !== z) {
    v.set(leg.ankleX + leg.side, hipY - drop, thigh.position.z + leg.z).applyQuaternion(pelvis.quaternion).add(pelvis.position);
    x = v.x;
    z0 = v.z;
  }
  const pitch = -clamp(Math.atan(along), -0.63, 0.63) * weight;
  leg.bank = clamp(Math.atan(across * Math.cos(pitch)), -0.54, 0.54) * weight;
  const roll = leg.roll;
  leg.roll += pitch;
  const cx = Math.cos(leg.roll), sx = Math.sin(leg.roll), cz = Math.cos(leg.bank), sz = Math.sin(leg.bank);
  let target = -Infinity;
  for (let i = 0; i < tread.length; i++) {
    const pt = tread[i], a = pt[0] * s, b = pt[1], c = pt[2], y = a * sz + b * cz;
    const h = terrainY(p, x + a * cz - b * sz, z0 + y * sx + c * cx, cos, sin);
    target = Math.max(target, h - y * cx + c * sx);
  }
  const pivot = Math.max(0.292 * Math.sin(roll), -0.122 * Math.sin(roll)) - 0.147 * (1 - Math.cos(roll));
  const clearance = Math.max(0.012 * leg.lift, 0.083 * leg.lift - pivot);
  const rise = target + clearance - 8e-4 - (v.y + 0.9);
  leg.drop -= rise * weight / up.y;
  leg.rise = (target - 0.147) * weight;
}
function animateHero(bones, p) {
  const {
    pelvis,
    chest,
    head,
    armL,
    foreL,
    handL,
    armR,
    foreR,
    handR,
    thighL,
    shinL,
    footL,
    thighR,
    shinR,
    footR
  } = bones;
  const t = p.t, ph = p.phase;
  const walk = clamp(p.walk, 0, 1), air = clamp(p.air, 0, 1);
  const moon = p.moon ? 1 : 0, salute = clamp(p.salute, 0, 1);
  const reach = clamp(p.reach, 0, 1), turn = clamp(p.turn, -1, 1);
  const land = clamp(p.land, 0, 1);
  const sw = Math.sin(ph);
  const breath = Math.sin(t * TAU * 0.22);
  const breath2 = Math.sin(t * TAU * 0.22 + 0.6);
  const tired = 0.5 + 0.5 * Math.sin(t * 0.37);
  const sway = Math.sin(t * 0.8);
  const moving = walk * (1 - air);
  const sink = moving * (0.023 + 0.028 * sw * sw) + 0.059 * land;
  let base = _base.get(pelvis);
  if (!base) {
    base = pelvis.position.clone();
    _base.set(pelvis, base);
  }
  pelvis.position.copy(base);
  pelvis.position.y += -sink + 0.01 * air * moon * Math.sin(t * 2);
  pelvis.position.x += 0.01 * Math.cos(ph) * moving;
  pelvis.rotation.set(0.018 * moving + 0.064 * land, 0.02 * sw * moving, turn * -0.023);
  const legs = joints(bones);
  const support = moon && p.ground ? 1 - smooth(air, 0, 0.42) : 0;
  const cos = support ? p.scale * Math.cos(p.yaw) : 0, sin = support ? p.scale * Math.sin(p.yaw) : 0;
  if (support) up.set(0, 1, 0).applyQuaternion(pelvis.quaternion);
  let settle = Infinity;
  for (const limb of legs) {
    const { s, arm, fore, hand, upper, lower: lower2 } = limb;
    const sideSwing = s * sw * moving;
    const high = s > 0 ? salute : 0, greeting = s < 0 ? salute : 0;
    const extend = s < 0 ? reach * (1 - salute) : 0;
    const other = 1 - high - greeting - extend;
    const ax = 0.52 + 0.034 * sway + 0.34 * air + 0.12 * Math.abs(sideSwing);
    const az = 0.12 + 0.49 * sideSwing;
    const wave = Math.sin(t * 4.4);
    v.set(
      s * (ax * other + 0.79 * high + 0.85 * greeting + 0.4 * extend),
      (-0.82 + 0.54 * air + 0.08 * Math.abs(sideSwing)) * other + 0.46 * high + 0.14 * greeting - 0.12 * extend,
      az * other + 0.19 * high + 0.52 * greeting + 0.91 * extend
    ).normalize();
    w.set(
      s * ((0.36 + 0.38 * air) * other + (0.58 + 0.07 * wave) * high + 0.075 * greeting - 0.24 * extend),
      (-0.79 + 0.48 * air + 0.11 * Math.abs(sideSwing)) * other + (0.8 - 0.05 * wave) * high + 0.92 * greeting - 0.07 * extend,
      (0.32 + 0.46 * sideSwing) * other + 0.19 * high + 0.31 * greeting + 0.96 * extend
    ).normalize();
    arm.quaternion.setFromUnitVectors(upper, v);
    q0.setFromUnitVectors(v.copy(lower2).applyQuaternion(arm.quaternion), w);
    fore.quaternion.copy(arm.quaternion).invert().multiply(q0).multiply(arm.quaternion);
    hand.rotation.set(0.04 * breath2 - 0.14 * extend, 0.065 * s * greeting, -0.12 * wave * high * s);
    const u = ((ph / TAU + (s > 0 ? 0.25 : 0.75)) % 1 + 1) % 1;
    const flight = u > 0.31 ? (u - 0.31) / 0.69 : 0;
    const lift = Math.sin(flight * Math.PI) ** 2;
    const step = u < 0.31 ? 0.173 - u * 1.116 : 0.173 * (2 * smooth(flight, 0, 1) - 1);
    limb.z = step * moving - 0.014 + 0.07 * s * air;
    limb.drop = 0.374 - sink - 0.083 * lift * moving - (s > 0 ? 0.066 : 0.04) * air;
    limb.lift = lift * moving;
    limb.roll = lift * (0.18 + 0.27 * Math.cos(flight * Math.PI)) * moving + 0.14 * air;
    limb.bank = limb.side = 0;
    if (support) {
      plant(limb, p, pelvis, cos, sin, support);
      const reach2 = Math.sqrt((limb.a + limb.b - 1e-4) ** 2 - limb.z ** 2 + limb.offset ** 2 - (limb.offset + limb.side) ** 2);
      settle = Math.min(settle, limb.rise, reach2 - limb.drop);
    }
  }
  const low = Math.min(legs[0].drop, legs[1].drop), difference = legs[1].drop - legs[0].drop;
  const hike = support ? Math.sign(difference) * Math.min(0.044, Math.abs(difference) * 0.5, Math.max(0, 0.145 - low - settle) * 0.5) * support : 0;
  const lower = support ? clamp(settle + Math.abs(hike), -0.144, 0.135) * support : 0;
  if (support) pelvis.position.y += lower * up.y;
  for (const limb of legs) {
    const { thigh, shin, foot, a, b, ta, tb, z, roll, bank, offset, side } = limb;
    thigh.position.y = limb.hipY + hike * limb.s;
    const vertical = Math.max(0.13, limb.drop + lower + hike * limb.s);
    const drop = side ? Math.sqrt(vertical ** 2 + (offset + side) ** 2 - offset ** 2) : vertical;
    const tilt = side ? Math.atan2(offset + side, vertical) - Math.atan2(offset, drop) : 0;
    const d = clamp(Math.hypot(drop, z), Math.abs(a - b) + 1e-3, a + b - 1e-5);
    const phi = Math.atan2(z, drop);
    const femur = phi + Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1));
    const tibia = phi - Math.acos(clamp((b * b + d * d - a * a) / (2 * b * d), -1, 1));
    const dx = ta - femur;
    thigh.rotation.set(dx, 0, tilt, "ZXY");
    shin.rotation.set(tb - tibia - dx, 0, 0);
    foot.quaternion.copy(pelvis.quaternion).multiply(thigh.quaternion).multiply(shin.quaternion).invert();
    foot.quaternion.multiply(q0.setFromEuler(soleRotation.set(roll, 0, bank, "XYZ")));
  }
  chest.rotation.set(
    moving * 0.057 + breath * 0.016 + land * 0.085 - salute * 0.025 + reach * 0.035,
    moving * -0.052 * sw,
    moving * 0.023 * sw + turn * -0.12 + moon * 0.012 * Math.sin(t * 0.6)
  );
  head.rotation.set(
    0.05 * breath + tired * 0.06 + walk * 0.04 * Math.cos(ph * 2) - salute * 0.18 + reach * 0.22,
    0.1 * Math.sin(t * 0.19) + turn * 0.28 - reach * 0.12,
    0.04 * Math.sin(t * 0.23) + tired * 0.03 + turn * 0.06
  );
}

// ../moon/rabbit-body.js
var T4 = __toESM(require("three"), 1);
var smooth2 = T4.MathUtils.smoothstep;
var unit = (x) => T4.MathUtils.clamp(+x, 0, 1);
var tau = 2 * Math.PI;
function poses(geo) {
  const pos = geo.attributes.position;
  const shapes = Array.from({ length: 7 }, () => new T4.BufferAttribute(new Float32Array(pos.count * 3), 3));
  const [left, right, bow, turn, nose, fore, hind] = shapes;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const ear = smooth2(y, 0.69, 0.97), head = smooth2(y, 0.39, 0.59) * smooth2(z, -0.04, 0.14);
    const side = x < -0.045 ? -1 : 1;
    (side < 0 ? left : right).setXYZ(i, side * 0.041 * ear, -0.039 * ear, -0.12 * ear);
    bow.setXYZ(i, 0, -0.2 * (z - 0.14) * head, 0.2 * (y - 0.44) * head);
    turn.setXYZ(i, 0.37 * (z - 0.12) * head, 0, -0.37 * (x + 0.045) * head);
    const mouth = smooth2(z, 0.38, 0.454) * (1 - smooth2(y, 0.51, 0.56));
    nose.setXYZ(i, 0, -0.014 * mouth, 6e-3 * mouth);
    const leg = 1 - smooth2(y, 0.058, 0.242), front = smooth2(z, 0.035, 0.115);
    fore.setXYZ(i, 0, 0.035 * leg * front, 0.08 * leg * front);
    hind.setXYZ(i, 0, 0.044 * leg * (1 - front), -0.076 * leg * (1 - front));
  }
  geo.morphTargetsRelative = true;
  geo.morphAttributes.position = shapes;
  geo.computeBoundingSphere();
}
function lightning(body) {
  const group = new T4.Group(), tips = [], n = 14, rings = 5;
  group.name = "\u53CC\u8033 \xB7 \u7535\u5F27";
  body.add(group);
  const geo = new T4.BufferGeometry(), index = [];
  const pos = new T4.BufferAttribute(new Float32Array((n + 1) * rings * 3), 3).setUsage(T4.DynamicDrawUsage);
  for (let i = 0; i < n; i++) for (let j = 0; j < rings; j++) {
    const a = i * rings + j, b = i * rings + (j + 1) % rings;
    index.push(a, b, b + rings, a, b + rings, a + rings);
  }
  geo.setIndex(index);
  geo.setAttribute("position", pos);
  const spark = new T4.MeshBasicMaterial({ color: 12910591, toneMapped: false, side: T4.DoubleSide });
  const corona = new T4.MeshBasicMaterial({ color: 1477887, transparent: true, depthWrite: false, toneMapped: false, blending: T4.AdditiveBlending });
  const shell = geo.clone();
  for (const [g, m] of [[geo, spark], [shell, corona]]) {
    const bolt = new T4.Mesh(g, m);
    bolt.frustumCulled = false;
    group.add(bolt);
  }
  const bead = new T4.SphereGeometry(0.012, 9, 6);
  for (let i = 0; i < 2; i++) {
    const point = new T4.Mesh(bead, spark);
    group.add(point);
    tips.push(point.position);
    const glow = new T4.Mesh(bead, corona);
    point.add(glow);
    glow.scale.setScalar(2.2);
  }
  return (t, w2, power, reduced) => {
    const tick = reduced ? 0 : Math.floor(t * 18);
    for (let i = 0; i < 2; i++) {
      const s = 2 * i - 1;
      tips[i].set(-0.045 + s * (0.153 + 0.041 * w2[i]) + 0.016 * w2[3], 0.979 - 0.039 * w2[i] - 5e-3 * w2[2], 0.162 - 0.12 * w2[i] + 0.108 * w2[2] - s * 0.057 * w2[3]);
    }
    const halo = shell.attributes.position;
    corona.opacity = 0.29 + 0.43 * power;
    const r = 22e-4 + 28e-4 * power;
    for (let i = 0; i <= n; i++) {
      const u = i / n, d = Math.sin(Math.PI * u), k = tick * 4.22 + i * 23.473;
      const x = T4.MathUtils.lerp(tips[0].x, tips[1].x, u);
      const y = T4.MathUtils.lerp(tips[0].y, tips[1].y, u) + d * ((0.011 + 0.02 * power) * Math.sin(k * i + 0.56) - 0.018);
      const z = T4.MathUtils.lerp(tips[0].z, tips[1].z, u) + d * (0.036 + 0.018 * Math.sin(k));
      for (let j = 0; j < rings; j++) {
        const v2 = i * rings + j, dy = r * Math.cos(j * tau / rings), dz = r * Math.sin(j * tau / rings);
        pos.setXYZ(v2, x, y + dy, z + dz);
        halo.setXYZ(v2, x, y + dy * 3.4, z + dz * 3.4);
      }
    }
    pos.needsUpdate = halo.needsUpdate = true;
  };
}
function createRabbit(model) {
  const root = new T4.Group(), body = new T4.Group(), parts = [];
  root.name = "\u7535\u5149\u84DD\u5154\u5B50";
  root.add(body);
  model.updateWorldMatrix(true, true);
  const box = new T4.Box3().setFromObject(model, true);
  const h = box.max.y - box.min.y;
  const center = box.getCenter(new T4.Vector3());
  const normalize = new T4.Matrix4().makeScale(1 / h, 1 / h, 1 / h);
  normalize.setPosition(0.035 - center.x / h, -box.min.y / h, -center.z / h);
  model.traverse((src) => {
    if (!src.isMesh) return;
    const geo = src.geometry.clone().applyMatrix4(new T4.Matrix4().multiplyMatrices(normalize, src.matrixWorld));
    poses(geo);
    const mat = src.material.clone();
    if (mat.map) {
      mat.map.anisotropy = 4;
      mat.emissiveMap = mat.map;
      mat.emissive.setHex(8039679);
      mat.emissiveIntensity = 0.2;
    }
    const mesh = new T4.Mesh(geo, mat);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.name = "\u7535\u5149\u84DD\u5154\u5B50 \xB7 \u7ED2\u6BDB";
    body.add(mesh);
    parts.push(mesh);
  });
  const arc = lightning(body);
  function update({ time = 0, walk = 0, power = 0, talk = false, seated = false, air = 0, rise = 0, land = 0, gaze = 0, turn = 0, move = "", u = 0, reduced = false, moon = false } = {}) {
    const t = time, voice = unit(talk), flight = unit(air), charge = unit(power);
    const gait = seated ? 0 : unit(walk) * (1 - smooth2(flight, 0, 0.12));
    const cycle = t * (moon ? 1.62 : 2.48) % 1;
    const s = unit((cycle - 0.12) / 0.68), leap = 4 * s * (1 - s) * gait;
    const press = unit(land + gait * (1 - smooth2(Math.abs(cycle - 0.9), 0, 0.1) + 1 - smooth2(cycle, 0, 0.12)) * 0.55);
    const action = Math.sin(Math.PI * unit(u)), brace = move === "brace" ? action : 0;
    const nod = move === "nod" ? action * Math.sin(4 * Math.PI * u) : 0;
    const inspect = move === "inspect" ? action : 0;
    const cheer = move === "cheer" || move === "wave" ? action : 0;
    const bounce = reduced ? 0.24 : 1;
    const breath = 7e-3 * Math.sin(t * 3.3) * bounce;
    const bob = leap * (moon ? 0.092 : 0.063) * bounce;
    body.position.y = bob;
    body.scale.set(1 + 0.034 * press, 1 + breath - 0.095 * press - 0.042 * brace + 0.028 * flight + 0.024 * cheer, 1 + 0.025 * press);
    const sway = voice * (0.53 + 0.32 * Math.sin(28 * t) + 0.15 * Math.sin(47 * t));
    const lag = (0.34 * leap + 0.32 * flight + 0.24 * press + 0.22 * brace) * bounce;
    for (const part of parts) {
      const w2 = part.morphTargetInfluences;
      w2[0] = lag + bounce * (0.085 * Math.sin(t * 4.8) + 0.34 * cheer * Math.sin(11 * t) + 0.26 * inspect);
      w2[1] = lag + bounce * (0.07 * Math.sin(t * 4.3) + 0.16 * voice * Math.sin(8 * t) - 0.16 * inspect);
      w2[2] = bounce * (0.052 * Math.sin(t * 3) + 0.19 * sway + 0.31 * nod + 0.52 * inspect + 0.39 * brace + 0.22 * press - 0.32 * rise - 0.2 * cheer);
      w2[3] = bounce * T4.MathUtils.clamp(gaze * 1.27 + 0.23 * turn + 0.29 * inspect + 0.09 * Math.sin(t * 2.2), -1, 1);
      w2[4] = sway;
      w2[5] = bounce * (leap * (1 - 2 * s) + 0.69 * flight);
      w2[6] = bounce * (leap * (2 * s - 1) + 0.84 * flight);
      if (w2[5] < 0) w2[5] *= 0.5;
      if (w2[6] < 0) w2[6] *= 0.5;
      part.material.emissiveIntensity = 0.19 + 0.11 * charge;
    }
    arc(t, parts[0].morphTargetInfluences, unit(charge + 0.36 * voice + 0.26 * leap + 0.55 * flight), reduced);
    return bob;
  }
  update({});
  return { root, update };
}

// pair-source.js
async function init() {
  const loader = new GLTFLoader();
  const [suit, pet] = await Promise.all(["astronaut", "rabbit"].map((name) => loader.loadAsync(new URL("./"+name+".glb",import.meta.url).href).then((g2) => g2.scene)));
  const root = new T5.Group(), hero = new T5.Group(), bones = {};
  root.name = "\u5976\u86D9\u4E0E\u7535\u5149\u84DD\u5154";
  hero.name = "\u5B87\u822A\u5458\u5976\u86D9";
  suit.position.y = 0.904;
  hero.scale.setScalar(0.955);
  hero.add(suit);
  root.add(hero);
  suit.traverse((o) => {
    if (o.isBone) bones[o.name] = o;
    if (o.isSkinnedMesh) o.frustumCulled = false;
  });
  const blink = fitSuit(suit, bones), buddy = createRabbit(pet), rabbit = buddy.root;
  rabbit.position.set(-0.83, 0.015, -0.18);
  rabbit.scale.setScalar(0.88);
  root.add(rabbit);
  root.traverse((o) => {
    if (o.isMesh) o.castShadow = o.receiveShadow = true;
  });
  const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const c = document.createElement("canvas");
  c.width = c.height = 96;
  const g = c.getContext("2d"), v2 = g.createRadialGradient(48, 48, 0, 48, 48, 48);
  v2.addColorStop(0, "#060a16b0");
  v2.addColorStop(0.45, "#06091479");
  v2.addColorStop(1, "#070d1b00");
  g.fillStyle = v2;
  g.fillRect(0, 0, 96, 96);
  const texture = new T5.CanvasTexture(c);
  const shadow = (parent, w2, d) => {
    const mat2 = new T5.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 });
    const o = new T5.Mesh(new T5.PlaneGeometry(w2, d), mat2);
    o.rotation.x = -Math.PI * 0.5;
    o.position.y = 0.022;
    parent.add(o);
    return o;
  };
  const sh = shadow(hero, 1.54, 1.06), sr = shadow(rabbit, 1.11, 0.91);
  const sockets = rabbit.getObjectByName("\u53CC\u8033 \xB7 \u7535\u5F27").children.filter((o) => o.children.length);
  const bolt = new T5.Group();
  bolt.name = "\u84DD\u5154 \xB7 \u5BFC\u7535";
  root.add(bolt);
  bolt.visible = false;
  const dest = new T5.Vector3(), to = dest.clone(), from = dest.clone(), a = dest.clone(), b = dest.clone(), y = new T5.Vector3(0, 1, 0);
  const segments = 19, geo = new T5.CylinderGeometry(1, 1, 1, 6, 1, true);
  const mat = [new T5.MeshBasicMaterial({ color: 15532031, toneMapped: false }), new T5.MeshBasicMaterial({ color: 494847, toneMapped: false, transparent: true, depthWrite: false, opacity: 0.55, blending: T5.AdditiveBlending })];
  const rays = sockets.map(() => mat.map((m) => {
    const im = new T5.InstancedMesh(geo, m, segments);
    im.frustumCulled = false;
    bolt.add(im);
    return im;
  }));
  const dummy = new T5.Object3D(), dir = new T5.Vector3();
  let time = 0, phase = 0, ttl = 0, walk = 0;
  function zap(target) {
    if (target && Number.isFinite(target.x)) {
      dest.copy(target);
      ttl = 0.85;
    }
  }
  function sparks(dt) {
    ttl = Math.max(0, ttl - dt);
    bolt.visible = ttl > 0;
    if (!bolt.visible) return;
    root.updateWorldMatrix(true, true);
    root.worldToLocal(to.copy(dest));
    let seed = Math.floor(time * (reduced ? 5 : 22)), strength = Math.min(1, ttl * 5);
    for (let k = 0; k < sockets.length; k++) {
      root.worldToLocal(sockets[k].getWorldPosition(from));
      a.copy(from);
      for (let j = 1; j <= segments; j++) {
        const u = j / segments, n = seed + 13 * k + j * 8.4, r = Math.sin(Math.PI * u) * (reduced ? 0.033 : 0.11);
        b.lerpVectors(from, to, u);
        b.x += Math.sin(n * 2.61) * r;
        b.z += Math.sin(n * 1.76) * r;
        b.y += (1.6 + Math.cos(n * 3.61)) * r;
        dir.subVectors(b, a);
        const len = Math.max(dir.length(), 1e-3);
        dummy.position.lerpVectors(a, b, 0.5);
        dummy.quaternion.setFromUnitVectors(y, dir.normalize());
        rays[k].forEach((m, i) => {
          let width = (i ? 0.041 : 9e-3) * strength;
          dummy.scale.set(width, len + 6e-3, width);
          dummy.updateMatrix();
          m.setMatrixAt(j - 1, dummy.matrix);
        });
        a.copy(b);
      }
      for (const im of rays[k]) im.instanceMatrix.needsUpdate = true;
    }
  }
  function update(dt, { moving = 0, air = 0, charge = 0, gesture = "idle" } = {}) {
    dt = T5.MathUtils.clamp(dt || 0, 0, 0.1);
    time += dt;
    walk += (T5.MathUtils.clamp(+moving || 0, 0, 1) - walk) * (1 - Math.exp(-dt * 15));
    phase += dt * walk * 11.2;
    const power = Math.max(0.17, +charge || 0, ttl > 0 ? 1 : 0);
    animateHero(bones, { t: time, phase, walk, air: +air || 0, moon: false, salute: gesture === "wave" ? 0.75 : 0, reach: power > 0.48 ? 0.46 : 0, turn: 0, land: 0 });
    blink(time, null, 0, power > 0.5);
    const hop = buddy.update({ time, walk, power, air: +air || 0, move: ttl > 0 ? "cheer" : gesture === "zap" ? "inspect" : gesture, u: ttl > 0 ? 1 - ttl / 0.85 : time % 1, reduced });
    sh.material.opacity = 0.82 * (1 - air);
    sr.material.opacity = Math.max(0, 0.76 - hop * 2) * (1 - air);
    sparks(dt);
  }
  function dispose() {
    root.removeFromParent();
    const items = /* @__PURE__ */ new Set([texture]);
    root.traverse((o) => {
      if (o.geometry) items.add(o.geometry);
      if (o.skeleton) items.add(o.skeleton);
      if (o.isInstancedMesh) items.add(o);
      for (const m of [o.material].flat()) if (m) {
        items.add(m);
        for (const t of Object.values(m)) if (t?.isTexture) items.add(t);
      }
    });
    items.forEach((o) => o.dispose());
  }
  update(0);
  return { root, hero, rabbit, update, zap, dispose };
}

return module.exports.init();}