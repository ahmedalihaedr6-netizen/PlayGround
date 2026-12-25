import * as THREE from 'three';

export const PALETTE = {
  ink: 0x160d26,
  cream: 0xf6e7cc,
  parchment: 0xe7cda5,
  stone: 0xd7b88a,
  stoneDark: 0xa47d5c,
  gold: 0xffc04a,
  goldDeep: 0xd8892f,
  coral: 0xf25f5b,
  coralDeep: 0xb7364d,
  teal: 0x0f6672,
  tealDeep: 0x0a3d52,
  cyan: 0x7df9ff,
  cyanDeep: 0x21c7d9,
  magenta: 0xff4f9a,
  violet: 0x4a2885,
  violetDeep: 0x21133f,
  midnight: 0x110b24,
};

function makeRamp(values) {
  const data = new Uint8Array(values.length * 4);
  values.forEach((v, i) => {
    data[i * 4] = v;
    data[i * 4 + 1] = v;
    data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  });
  const tex = new THREE.DataTexture(data, values.length, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

export const RAMPS = {
  soft: makeRamp([58, 112, 176, 228, 255]),
  three: makeRamp([64, 150, 232, 255]),
  vivid: makeRamp([38, 110, 190, 255]),
  dark: makeRamp([28, 70, 138, 220]),
};

/**
 * Cel-shaded MeshToonMaterial with an injected view-space rim light.
 * Rim uniforms live on material.userData.rim so gameplay can pulse them.
 */
export function toon(color = 0xffffff, opts = {}) {
  const {
    map = null,
    emissive = 0x000000,
    emissiveIntensity = 1,
    transparent = false,
    opacity = 1,
    side = THREE.FrontSide,
    flatShading = false,
    vertexColors = false,
    rim = 0xbfefff,
    rimStrength = 0.45,
    rimPower = 2.6,
    ramp = RAMPS.three,
    depthWrite = true,
    alphaTest = 0,
    fog = true,
  } = opts;

  const mat = new THREE.MeshToonMaterial({
    color,
    map,
    gradientMap: ramp,
    emissive,
    emissiveIntensity,
    transparent,
    opacity,
    side,
    vertexColors,
    depthWrite,
    alphaTest,
    fog,
  });

  if (rimStrength > 0) {
    const rimColor = new THREE.Color(rim);
    const uniformSet = {
      uRimColor: { value: rimColor.clone() },
      uRimStrength: { value: rimStrength },
      uRimPower: { value: rimPower },
    };
    mat.userData.rim = uniformSet;
    mat.userData.baseRimColor = rimColor.clone();
    mat.userData.baseRimStrength = rimStrength;
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniformSet);
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform vec3 uRimColor;
          uniform float uRimStrength;
          uniform float uRimPower;`,
        )
        .replace(
          '#include <opaque_fragment>',
          `{
            float rimFactor = 1.0 - clamp( dot( normalize( normal ), normalize( vViewPosition ) ), 0.0, 1.0 );
            outgoingLight += uRimColor * pow( rimFactor, uRimPower ) * uRimStrength;
          }
          #include <opaque_fragment>`,
        );
    };
    mat.customProgramCacheKey = () => 'aether-toon-rim-v2';
  }

  // Toon materials must not be batched across different uniform instances.
  mat.userData.isToon = true;
  return mat;
}

export function glow(color = 0x7df9ff, opacity = 1, blending = THREE.AdditiveBlending) {
  return new THREE.MeshBasicMaterial({
    color,
    transparent: opacity < 1 || blending === THREE.AdditiveBlending,
    opacity,
    blending,
    depthWrite: false,
    toneMapped: false,
  });
}

export function unlit(color, opts = {}) {
  return new THREE.MeshBasicMaterial({
    color,
    toneMapped: false,
    ...opts,
  });
}

let outlineMaterial = null;
export function getOutlineMaterial() {
  if (!outlineMaterial) {
    outlineMaterial = new THREE.MeshBasicMaterial({ color: 0x140c25, side: THREE.BackSide, fog: false });
  }
  return outlineMaterial;
}

/** Inverted-hull ink outline as a child of the mesh. */
export function addOutline(mesh, scale = 1.055) {
  const outline = new THREE.Mesh(mesh.geometry, getOutlineMaterial());
  outline.scale.setScalar(scale);
  outline.castShadow = false;
  outline.receiveShadow = false;
  outline.userData.isOutline = true;
  outline.renderOrder = -1;
  mesh.add(outline);
  return mesh;
}

export function setShadows(root, cast = true, receive = true) {
  root.traverse((obj) => {
    if (!obj.isMesh || obj.userData.isOutline) return;
    if (obj.userData.noShadow) return;
    obj.castShadow = cast;
    obj.receiveShadow = receive;
  });
  return root;
}

export function makeCanvasTexture(width, height, draw, opts = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  draw(ctx, width, height);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = opts.anisotropy ?? 4;
  if (opts.wrap) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  tex.needsUpdate = true;
  return tex;
}

/** Soft radial glow sprite texture used by embers, portals and pickups. */
let glowTexture = null;
export function getGlowTexture() {
  if (glowTexture) return glowTexture;
  glowTexture = makeCanvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.22, 'rgba(255,255,255,0.72)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.2)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
  return glowTexture;
}

export function makeGlowSprite(color, size = 2, opacity = 0.8) {
  const mat = new THREE.SpriteMaterial({
    map: getGlowTexture(),
    color,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.setScalar(size);
  return sprite;
}

export function lerpAngle(current, target, t) {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * t;
}

export function damp(current, target, lambda, dt) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

export function smoothstep(a, b, x) {
  const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

export function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export function easeInCubic(t) {
  return t * t * t;
}

export function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

let seed = 0x5eed1234;
export function rand() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}
export function randRange(a, b) {
  return a + (b - a) * rand();
}
export function reseed(value = 0x5eed1234) {
  seed = value >>> 0;
}
