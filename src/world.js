import * as THREE from 'three';
import {
  PALETTE,
  RAMPS,
  toon,
  glow,
  unlit,
  addOutline,
  setShadows,
  makeCanvasTexture,
  makeGlowSprite,
  rand,
  randRange,
  reseed,
} from './materials.js';

export const ARENA_RADIUS = 13.4;
export const PLAY_RADIUS = 11.4;

/* ------------------------------------------------------------------ */
/*  Procedural textures                                                */
/* ------------------------------------------------------------------ */

function drawArenaFloor(ctx, S) {
  const localRandom = (() => {
    let s = 918273;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  })();
  const c = S / 2;

  // Warm sandstone base
  ctx.fillStyle = '#caa77a';
  ctx.fillRect(0, 0, S, S);

  // Radial paving wedges
  const wedges = 24;
  for (let i = 0; i < wedges; i++) {
    const a0 = (i / wedges) * Math.PI * 2;
    const a1 = ((i + 1) / wedges) * Math.PI * 2;
    const tones = ['#d8b98b', '#cfae80', '#d2b184', '#c7a274', '#dcc095'];
    ctx.beginPath();
    ctx.moveTo(c, c);
    ctx.arc(c, c, S, a0, a1);
    ctx.closePath();
    ctx.fillStyle = tones[i % tones.length];
    ctx.fill();
  }

  // Concentric paving joints
  for (const r of [0.345, 0.46, 0.585, 0.715, 0.845, 0.94]) {
    ctx.beginPath();
    ctx.arc(c, c, r * S, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(88, 58, 43, 0.5)';
    ctx.lineWidth = S * 0.008;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(c, c, r * S + S * 0.008, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 238, 205, 0.25)';
    ctx.lineWidth = S * 0.004;
    ctx.stroke();
  }

  // Radial joints
  for (let i = 0; i < wedges; i++) {
    const a = (i / wedges) * Math.PI * 2 + 0.06;
    ctx.beginPath();
    ctx.moveTo(c + Math.cos(a) * 0.33 * S, c + Math.sin(a) * 0.33 * S);
    ctx.lineTo(c + Math.cos(a) * 0.985 * S, c + Math.sin(a) * 0.985 * S);
    ctx.strokeStyle = 'rgba(86, 56, 40, 0.38)';
    ctx.lineWidth = S * 0.006;
    ctx.stroke();
  }

  // Mottled sandstone grain and worn patches
  for (let i = 0; i < 2600; i++) {
    const x = localRandom() * S;
    const y = localRandom() * S;
    const r = localRandom() * S * 0.006 + 0.5;
    ctx.fillStyle = localRandom() > 0.5 ? 'rgba(255,240,205,0.10)' : 'rgba(75,44,40,0.08)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 26; i++) {
    const a = localRandom() * Math.PI * 2;
    const rad = (0.38 + localRandom() * 0.55) * S * 0.5;
    const x = c + Math.cos(a) * rad;
    const y = c + Math.sin(a) * rad;
    const g = ctx.createRadialGradient(x, y, 0, x, y, S * 0.09);
    const tint = localRandom() > 0.5 ? '30,115,112' : '255,221,170';
    g.addColorStop(0, `rgba(${tint},0.15)`);
    g.addColorStop(1, `rgba(${tint},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x - S * 0.1, y - S * 0.1, S * 0.2, S * 0.2);
  }

  // Cracks
  ctx.lineCap = 'round';
  for (let i = 0; i < 18; i++) {
    let a = localRandom() * Math.PI * 2;
    let rad = (0.34 + localRandom() * 0.2) * c;
    let x = c + Math.cos(a) * rad;
    let y = c + Math.sin(a) * rad;
    ctx.beginPath();
    ctx.moveTo(x, y);
    const steps = 3 + Math.floor(localRandom() * 5);
    for (let s = 0; s < steps; s++) {
      a += (localRandom() - 0.5) * 1.1;
      const len = S * (0.018 + localRandom() * 0.045);
      const nx = x + Math.cos(a) * len;
      const ny = y + Math.sin(a) * len;
      const mx = (x + nx) / 2 + (localRandom() - 0.5) * S * 0.016;
      const my = (y + ny) / 2 + (localRandom() - 0.5) * S * 0.016;
      ctx.quadraticCurveTo(mx, my, nx, ny);
      x = nx;
      y = ny;
    }
    ctx.strokeStyle = 'rgba(72, 43, 39, 0.46)';
    ctx.lineWidth = S * 0.0045;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 235, 196, 0.15)';
    ctx.lineWidth = S * 0.002;
    ctx.stroke();
  }

  // Outer teal & gold inlay ring
  const drawRing = (radius, width, color) => {
    ctx.beginPath();
    ctx.arc(c, c, radius * S, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width * S;
    ctx.stroke();
  };
  drawRing(0.475, 0.04, '#0c525f');
  drawRing(0.497, 0.012, '#f6bc55');
  drawRing(0.452, 0.012, '#f6bc55');
  drawRing(0.475, 0.008, '#2dc4cc');
  // Studs on the teal ring
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const x = c + Math.cos(a) * 0.475 * S;
    const y = c + Math.sin(a) * 0.475 * S;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.fillStyle = i % 4 === 0 ? '#ffe5a0' : '#f0ac43';
    ctx.beginPath();
    ctx.moveTo(S * 0.016, 0);
    ctx.lineTo(0, -S * 0.008);
    ctx.lineTo(-S * 0.016, 0);
    ctx.lineTo(0, S * 0.008);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Outer rune ring — abstract starlight glyphs
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2 + 0.04;
    const rad = 0.865 * S * 0.5;
    ctx.save();
    ctx.translate(c + Math.cos(a) * rad, c + Math.sin(a) * rad);
    ctx.rotate(a + Math.PI / 2);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(17, 93, 101, 0.62)' : 'rgba(128, 66, 36, 0.46)';
    ctx.lineWidth = S * 0.0055;
    ctx.lineCap = 'round';
    const u = S * 0.017;
    ctx.beginPath();
    switch (i % 6) {
      case 0:
        ctx.moveTo(-u, u);
        ctx.lineTo(0, -u);
        ctx.lineTo(u, u);
        ctx.moveTo(-u * 0.5, 0);
        ctx.lineTo(u * 0.5, 0);
        break;
      case 1:
        ctx.arc(0, 0, u * 0.8, 0, Math.PI * 1.4);
        ctx.moveTo(0, -u);
        ctx.lineTo(0, u);
        break;
      case 2:
        ctx.moveTo(0, -u);
        ctx.lineTo(0, u);
        ctx.moveTo(-u * 0.8, -u * 0.3);
        ctx.lineTo(0, -u);
        ctx.lineTo(u * 0.8, -u * 0.3);
        break;
      case 3:
        ctx.moveTo(-u * 0.8, -u);
        ctx.lineTo(u * 0.8, -u);
        ctx.lineTo(-u * 0.8, u);
        ctx.lineTo(u * 0.8, u);
        break;
      case 4:
        ctx.arc(0, 0, u * 0.75, 0, Math.PI * 2);
        ctx.moveTo(0, -u * 1.3);
        ctx.lineTo(0, u * 1.3);
        break;
      default:
        ctx.moveTo(-u, 0);
        ctx.quadraticCurveTo(0, -u * 1.4, u, 0);
        ctx.quadraticCurveTo(0, u * 1.4, -u, 0);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Central medallion
  const medR = 0.262 * S;
  ctx.save();
  ctx.translate(c, c);
  // soft drop shadow
  ctx.fillStyle = 'rgba(51, 29, 38, 0.32)';
  ctx.beginPath();
  ctx.arc(S * 0.004, S * 0.006, medR + S * 0.014, 0, Math.PI * 2);
  ctx.fill();

  const medGrad = ctx.createRadialGradient(0, -medR * 0.2, medR * 0.1, 0, 0, medR);
  medGrad.addColorStop(0, '#1e6d78');
  medGrad.addColorStop(1, '#0a3c4e');
  ctx.beginPath();
  ctx.arc(0, 0, medR, 0, Math.PI * 2);
  ctx.fillStyle = medGrad;
  ctx.fill();

  // Outer medallion framing
  ctx.lineWidth = S * 0.02;
  ctx.strokeStyle = '#f5b94e';
  ctx.stroke();
  ctx.lineWidth = S * 0.006;
  ctx.strokeStyle = '#ffe7b0';
  ctx.beginPath();
  ctx.arc(0, 0, medR - S * 0.017, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(125,249,255,0.5)';
  ctx.beginPath();
  ctx.arc(0, 0, medR - S * 0.024, 0, Math.PI * 2);
  ctx.stroke();

  // Compass tick marks inside rim
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    const r0 = medR - (i % 4 === 0 ? S * 0.035 : S * 0.028);
    const r1 = medR - S * 0.02;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
    ctx.strokeStyle = 'rgba(255, 224, 158, 0.7)';
    ctx.lineWidth = S * 0.003;
    ctx.stroke();
  }

  // Sunburst rays — 16 points alternating gold and cream
  const rayCount = 32;
  for (let i = 0; i < rayCount; i++) {
    const a = (i / rayCount) * Math.PI * 2;
    const long = i % 2 === 0;
    const tip = medR * (long ? 0.86 : 0.58);
    const half = (Math.PI / rayCount) * 0.62;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a - half) * medR * 0.3, Math.sin(a - half) * medR * 0.3);
    ctx.lineTo(Math.cos(a) * tip, Math.sin(a) * tip);
    ctx.lineTo(Math.cos(a + half) * medR * 0.3, Math.sin(a + half) * medR * 0.3);
    ctx.closePath();
    ctx.fillStyle = long ? '#f7c45c' : '#fbe5b6';
    ctx.fill();
    ctx.strokeStyle = 'rgba(74, 42, 38, 0.5)';
    ctx.lineWidth = S * 0.0035;
    ctx.stroke();
  }

  // Inner turquoise ring and gem
  ctx.beginPath();
  ctx.arc(0, 0, medR * 0.36, 0, Math.PI * 2);
  ctx.fillStyle = '#0c4d5c';
  ctx.fill();
  ctx.strokeStyle = '#ffd88a';
  ctx.lineWidth = S * 0.012;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, medR * 0.22, 0, Math.PI * 2);
  const gemGrad = ctx.createRadialGradient(-medR * 0.06, -medR * 0.07, 0, 0, 0, medR * 0.23);
  gemGrad.addColorStop(0, '#f2ffff');
  gemGrad.addColorStop(0.35, '#7df9ff');
  gemGrad.addColorStop(1, '#11849b');
  ctx.fillStyle = gemGrad;
  ctx.fill();
  ctx.strokeStyle = '#e9544f';
  ctx.lineWidth = S * 0.008;
  ctx.stroke();

  // Fine highlight arc
  ctx.beginPath();
  ctx.arc(0, 0, medR * 0.94, Math.PI * 1.08, Math.PI * 1.55);
  ctx.strokeStyle = 'rgba(255, 246, 218, 0.55)';
  ctx.lineWidth = S * 0.008;
  ctx.stroke();
  ctx.restore();
}

function drawRuneRing(ctx, S) {
  const c = S / 2;
  ctx.clearRect(0, 0, S, S);
  ctx.translate(c, c);
  ctx.strokeStyle = '#8ffaff';
  ctx.fillStyle = '#8ffaff';
  ctx.shadowColor = '#43e8ff';
  ctx.shadowBlur = 10;
  const ringR = S * 0.42;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, ringR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, 0, S * 0.355, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, S * 0.468, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    ctx.translate(0, -S * 0.39);
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    const u = S * 0.012;
    ctx.beginPath();
    if (i % 4 === 0) {
      ctx.moveTo(0, -u * 1.3);
      ctx.lineTo(u * 1.1, 0);
      ctx.lineTo(0, u * 1.3);
      ctx.lineTo(-u * 1.1, 0);
      ctx.closePath();
    } else if (i % 4 === 1) {
      ctx.moveTo(-u, u);
      ctx.lineTo(0, -u * 1.2);
      ctx.lineTo(u, u);
    } else if (i % 4 === 2) {
      ctx.moveTo(0, -u * 1.2);
      ctx.lineTo(0, u * 1.2);
      ctx.moveTo(-u, -u * 0.4);
      ctx.lineTo(0, -u * 1.2);
      ctx.lineTo(u, -u * 0.4);
    } else {
      ctx.arc(0, 0, u * 0.8, 0, Math.PI * 1.5);
      ctx.moveTo(u * 0.8, u);
      ctx.lineTo(-u * 0.7, u);
    }
    ctx.stroke();
    ctx.restore();
  }
  // Rays linking rings
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2 + 0.08;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * S * 0.355, Math.sin(a) * S * 0.355);
    ctx.lineTo(Math.cos(a) * S * 0.335, Math.sin(a) * S * 0.335);
    ctx.strokeStyle = 'rgba(143,250,255,0.65)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
}

function drawBannerTexture(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);
  const notch = h * 0.14;
  ctx.beginPath();
  ctx.moveTo(10, 8);
  ctx.lineTo(w - 10, 8);
  ctx.lineTo(w - 10, h - 12);
  ctx.lineTo(w / 2, h - notch);
  ctx.lineTo(10, h - 12);
  ctx.closePath();
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#126b79');
  g.addColorStop(0.55, '#0c4e63');
  g.addColorStop(1, '#0a334c');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.save();
  ctx.clip();

  // Weave texture
  for (let y = 0; y < h; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.045)';
    ctx.fillRect(0, y, w, 2);
  }

  // Border bands
  ctx.strokeStyle = '#f6b94c';
  ctx.lineWidth = 9;
  ctx.strokeRect(15, 15, w - 30, h - 30);
  ctx.strokeStyle = '#ffe3a1';
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, w - 52, h - 52);

  // Top chevrons
  ctx.strokeStyle = 'rgba(255, 221, 150, 0.8)';
  ctx.lineWidth = 5;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(w * 0.28, 62 + i * 16);
    ctx.lineTo(w / 2, 82 + i * 16);
    ctx.lineTo(w * 0.72, 62 + i * 16);
    ctx.stroke();
  }

  // Sun sigil
  const cx = w / 2;
  const cy = h * 0.45;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = '#f4b64c';
  for (let i = 0; i < 16; i++) {
    ctx.save();
    ctx.rotate((i / 16) * Math.PI * 2);
    ctx.beginPath();
    ctx.moveTo(0, -54);
    ctx.lineTo(11, -34);
    ctx.lineTo(-11, -34);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 48, 0, Math.PI * 2);
  ctx.fillStyle = '#f8cb6a';
  ctx.fill();
  ctx.strokeStyle = '#7c3b2c';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 31, 0, Math.PI * 2);
  ctx.fillStyle = '#0c4e63';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.lineTo(18, 0);
  ctx.lineTo(0, 24);
  ctx.lineTo(-18, 0);
  ctx.closePath();
  ctx.fillStyle = '#8ffaff';
  ctx.fill();
  ctx.strokeStyle = '#f5f2df';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  // Sword-like pillar beneath sigil
  ctx.fillStyle = '#f1d18a';
  ctx.beginPath();
  ctx.moveTo(cx, cy + 78);
  ctx.lineTo(cx + 12, cy + 98);
  ctx.lineTo(cx, h - 92);
  ctx.lineTo(cx - 12, cy + 98);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e95953';
  ctx.fillRect(cx - 30, cy + 92, 60, 10);

  // Corner stars
  for (const [sx, sy] of [
    [52, 60],
    [w - 52, 60],
    [52, h - 64],
    [w - 52, h - 64],
  ]) {
    ctx.fillStyle = '#ffe0a0';
    ctx.beginPath();
    ctx.arc(sx, sy, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/* ------------------------------------------------------------------ */
/*  Sky                                                                */
/* ------------------------------------------------------------------ */

const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 pos = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = pos.xyww;
  }
`;

const SKY_FRAG = /* glsl */ `
  precision highp float;
  varying vec3 vDir;
  uniform float uTime;
  uniform vec3 uTop;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uBelow;
  uniform vec3 uSun;
  uniform vec3 uSunDir;
  uniform vec3 uCloud;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 345.45));
    p += dot(p, p + 34.345);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = m * p + 11.7;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vDir);
    float h = dir.y;

    vec3 col = mix(uBelow, uHorizon, smoothstep(-0.42, -0.01, h));
    col = mix(col, uMid, smoothstep(-0.02, 0.30, h));
    col = mix(col, uTop, smoothstep(0.18, 0.82, h));

    // Warm afterglow hugging the horizon
    float horizonGlow = exp(-abs(h - 0.015) * 10.0);
    col += uHorizon * 0.12 * horizonGlow;

    // Stylized cloud bands
    float band = smoothstep(0.015, 0.11, h) * (1.0 - smoothstep(0.3, 0.62, h));
    vec2 cuv = dir.xz / max(dir.y + 0.26, 0.08);
    float n = fbm(cuv * 0.55 + vec2(uTime * 0.012, 3.0));
    float n2 = fbm(cuv * 1.6 - vec2(uTime * 0.02, 1.0));
    float clouds = smoothstep(0.52, 0.74, n * 0.78 + n2 * 0.28) * band;
    vec3 cloudCol = mix(uCloud, uSun, 0.35);
    cloudCol = mix(cloudCol, uMid, smoothstep(0.15, 0.5, h) * 0.55);
    col = mix(col, cloudCol, clouds * 0.62);

    // Long wispy streaks near the sun
    float highStreak = smoothstep(0.7, 0.95, fbm(vec2(atan(dir.x, dir.z) * 2.8, h * 19.0 + uTime * 0.01)));
    col += uCloud * 0.10 * highStreak * smoothstep(0.08, 0.3, h) * (1.0 - smoothstep(0.45, 0.8, h));

    // Stars in the upper dome
    vec2 sp = dir.xz / (dir.y + 0.35) * 46.0;
    float starCell = hash21(floor(sp));
    vec2 sf = fract(sp) - 0.5;
    float star = smoothstep(0.095, 0.0, length(sf)) * step(0.985, starCell);
    star *= smoothstep(0.28, 0.62, h) * (0.55 + 0.45 * sin(uTime * 1.8 + starCell * 90.0));
    col += vec3(0.95, 0.92, 1.0) * star * 1.4;

    // Sun disc + layered halo
    float sd = max(dot(dir, normalize(uSunDir)), 0.0);
    col += uSun * pow(sd, 1600.0) * 5.5;
    col += uSun * smoothstep(0.9991, 0.99965, sd) * 2.8;
    col += uSun * (pow(sd, 90.0) * 0.75 + pow(sd, 14.0) * 0.34 + pow(sd, 3.0) * 0.13);

    // Very subtle dithering to keep the gradients band-free
    float dither = (hash21(gl_FragCoord.xy) - 0.5) / 255.0;
    col += dither;

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

/* ------------------------------------------------------------------ */
/*  World builder                                                      */
/* ------------------------------------------------------------------ */

export function createWorld(scene, renderer) {
  reseed(24681357);
  const isMobile = renderer.capabilities.maxTextureSize < 6000;
  const animated = {
    flames: [],
    banners: [],
    shards: [],
    islands: [],
    clouds: [],
  };
  const SUN_DIR = new THREE.Vector3(0.36, 0.17, -0.92).normalize();
  const KEY_DIR = new THREE.Vector3(11, 23, -9);

  /* ---------- sky dome ---------- */
  const skyUniforms = {
    uTime: { value: 0 },
    uTop: { value: new THREE.Color(0x071231) },
    uMid: { value: new THREE.Color(0x383c8d) },
    uHorizon: { value: new THREE.Color(0xff8f78) },
    uBelow: { value: new THREE.Color(0x221a54) },
    uSun: { value: new THREE.Color(0xffd9a3) },
    uSunDir: { value: SUN_DIR.clone() },
    uCloud: { value: new THREE.Color(0xffc5b6) },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(1, 40, 24),
    new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      toneMapped: false,
    }),
  );
  sky.frustumCulled = false;
  sky.renderOrder = -1000;
  scene.add(sky);

  /* ---------- atmosphere + lights ---------- */
  scene.fog = new THREE.Fog(0xd98786, 46, 155);

  const hemi = new THREE.HemisphereLight(0xb9dcff, 0x5e416b, 1.55);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xffe2b8, 2.75);
  key.position.copy(KEY_DIR);
  key.target.position.set(0, 0, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
  key.shadow.camera.left = -21;
  key.shadow.camera.right = 21;
  key.shadow.camera.top = 21;
  key.shadow.camera.bottom = -21;
  key.shadow.camera.near = 2;
  key.shadow.camera.far = 65;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.035;
  key.shadow.radius = 3.2;
  scene.add(key, key.target);

  const fill = new THREE.DirectionalLight(0x78b8ff, 0.65);
  fill.position.set(-14, 10, 16);
  scene.add(fill);

  /* ---------- arena platform ---------- */
  const arena = new THREE.Group();
  scene.add(arena);

  const floorTex = makeCanvasTexture(1024, 1024, drawArenaFloor, { anisotropy: 8 });
  floorTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const topMat = toon(0xffffff, { map: floorTex, rim: 0x9ee7ff, rimStrength: 0.08, ramp: RAMPS.soft });
  const sideMat = toon(0x9c7562, { rim: 0xffc58a, rimStrength: 0.28, ramp: RAMPS.soft });
  const bottomMat = toon(0x4a3556, { rimStrength: 0 });
  const topGeo = new THREE.CylinderGeometry(ARENA_RADIUS, ARENA_RADIUS + 0.85, 1.8, 72, 1, false);
  const platform = new THREE.Mesh(topGeo, [sideMat, topMat, bottomMat]);
  platform.position.y = -0.9;
  platform.receiveShadow = true;
  platform.castShadow = true;
  arena.add(platform);

  // Rim molding
  const rimMat = toon(0x185a66, { rim: 0x8ffaff, rimStrength: 0.55, rimPower: 2.1, ramp: RAMPS.soft });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(ARENA_RADIUS + 0.12, 0.28, 8, 96), rimMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.02;
  rim.castShadow = true;
  rim.receiveShadow = true;
  arena.add(rim);

  const goldRingMat = toon(PALETTE.gold, { rim: 0xfff1c0, rimStrength: 0.5, ramp: RAMPS.soft });
  const goldRing = new THREE.Mesh(new THREE.TorusGeometry(ARENA_RADIUS - 0.42, 0.085, 6, 96), goldRingMat);
  goldRing.rotation.x = Math.PI / 2;
  goldRing.position.y = 0.045;
  goldRing.receiveShadow = true;
  arena.add(goldRing);

  // Gold rivets around the rim
  const rivetGeo = new THREE.OctahedronGeometry(0.17, 0);
  const rivets = new THREE.InstancedMesh(rivetGeo, goldRingMat, 36);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * (ARENA_RADIUS - 0.42), 0.07, Math.sin(a) * (ARENA_RADIUS - 0.42));
    dummy.rotation.set(0, -a, 0);
    dummy.scale.set(1, 1.1, 1);
    dummy.updateMatrix();
    rivets.setMatrixAt(i, dummy.matrix);
  }
  rivets.receiveShadow = true;
  arena.add(rivets);

  // Glowing rune overlay on the floor
  const runeTex = makeCanvasTexture(512, 512, drawRuneRing, { anisotropy: 4 });
  const runeMat = new THREE.MeshBasicMaterial({
    map: runeTex,
    transparent: true,
    opacity: 0.5,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
    color: 0x9ffcff,
  });
  const runeOverlay = new THREE.Mesh(new THREE.PlaneGeometry(21.6, 21.6), runeMat);
  runeOverlay.rotation.x = -Math.PI / 2;
  runeOverlay.position.y = 0.035;
  runeOverlay.renderOrder = 2;
  arena.add(runeOverlay);

  // Inner pulsing glow ring during boss fights (hidden by default)
  const runePulseMat = new THREE.MeshBasicMaterial({
    color: 0xff5b9d,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const runePulse = new THREE.Mesh(new THREE.RingGeometry(ARENA_RADIUS - 1.15, ARENA_RADIUS - 0.72, 96), runePulseMat);
  runePulse.rotation.x = -Math.PI / 2;
  runePulse.position.y = 0.06;
  arena.add(runePulse);

  /* ---------- cliff ring + underside ---------- */
  const cliffMat = toon(0x8f6b66, { rim: 0xffb58a, rimStrength: 0.26, ramp: RAMPS.soft, flatShading: true });
  const cliffDark = toon(0x5b4669, { rim: 0xc792ff, rimStrength: 0.22, ramp: RAMPS.soft, flatShading: true });
  const rockGeos = [];
  for (let i = 0; i < 3; i++) {
    const g = new THREE.IcosahedronGeometry(1, 0);
    const pos = g.attributes.position;
    for (let v = 0; v < pos.count; v++) {
      const jitter = 0.82 + rand() * 0.36;
      pos.setXYZ(v, pos.getX(v) * jitter, pos.getY(v) * jitter, pos.getZ(v) * jitter);
    }
    g.computeVertexNormals();
    rockGeos.push(g);
  }
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + randRange(-0.05, 0.05);
    const rad = ARENA_RADIUS + randRange(0.4, 1.25);
    const geo = rockGeos[i % rockGeos.length];
    const rock = new THREE.Mesh(geo, i % 3 === 0 ? cliffDark : cliffMat);
    rock.position.set(Math.sin(a) * rad, randRange(-2.35, -0.95), Math.cos(a) * rad);
    rock.scale.set(randRange(1.25, 2.05), randRange(1.45, 2.35), randRange(1.25, 2.05));
    rock.rotation.set(randRange(0, 3), randRange(0, 3), randRange(0, 3));
    rock.castShadow = true;
    rock.receiveShadow = true;
    arena.add(rock);
  }

  // Inverted mountain-like island belly
  {
    const bellyGeo = new THREE.ConeGeometry(ARENA_RADIUS + 0.3, 15, 18, 7, true);
    bellyGeo.rotateX(Math.PI);
    bellyGeo.translate(0, -1.55 - 7.5, 0);
    const pos = bellyGeo.attributes.position;
    const colors = [];
    const cTop = new THREE.Color(0x80606c);
    const cBottom = new THREE.Color(0x332b5f);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const ang = Math.atan2(z, x);
      const depth = THREE.MathUtils.clamp((-y - 1.55) / 15, 0, 1);
      const f = 1 + 0.2 * Math.sin(ang * 3.0 + depth * 5.0) * Math.sin(depth * Math.PI) + 0.08 * Math.sin(ang * 7.0 - depth * 9.0);
      pos.setX(i, x * f);
      pos.setZ(i, z * f);
      const c = cTop.clone().lerp(cBottom, Math.pow(depth, 0.7));
      colors.push(c.r, c.g, c.b);
    }
    bellyGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    bellyGeo.computeVertexNormals();
    const bellyMat = toon(0xffffff, {
      vertexColors: true,
      flatShading: true,
      rim: 0xc08cff,
      rimStrength: 0.34,
      rimPower: 2.0,
      ramp: RAMPS.soft,
    });
    const belly = new THREE.Mesh(bellyGeo, bellyMat);
    belly.castShadow = true;
    belly.receiveShadow = true;
    arena.add(belly);
  }

  // Hanging crystals around the underside
  const crystalGeo = new THREE.OctahedronGeometry(0.62, 0);
  crystalGeo.scale(0.72, 2.0, 0.72);
  const crystalMat = toon(0x58e7f2, {
    emissive: 0x1bcedd,
    emissiveIntensity: 0.9,
    rim: 0xe8ffff,
    rimStrength: 0.9,
    rimPower: 1.8,
    ramp: RAMPS.vivid,
  });
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.3;
    const rad = randRange(8.2, 11.6);
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    const depth = randRange(2.3, 4.8);
    crystal.position.set(Math.cos(a) * rad, -1.55 - depth, Math.sin(a) * rad);
    crystal.rotation.set(randRange(-0.5, 0.5), randRange(0, 3), randRange(-0.5, 0.5));
    crystal.scale.setScalar(randRange(0.8, 1.55));
    arena.add(crystal);
    const glowSprite = makeGlowSprite(0x4fe8ff, 3.0 * crystal.scale.x, 0.5);
    glowSprite.position.copy(crystal.position);
    arena.add(glowSprite);
    animated.shards.push({ mesh: crystal, base: crystal.position.clone(), phase: i * 1.7, spin: 0.12 + (i % 3) * 0.05 });
  }

  /* ---------- rune columns & arches ---------- */
  const pillarMat = toon(0xe3c69d, { rim: 0xffb991, rimStrength: 0.42, rimPower: 2.4, ramp: RAMPS.soft });
  const pillarShadeMat = toon(0xbf9b7e, { rim: 0xffc7a0, rimStrength: 0.3, ramp: RAMPS.soft });
  const tealStoneMat = toon(0x155a67, { rim: 0x8ffaff, rimStrength: 0.5, ramp: RAMPS.soft });
  const pillarRadius = 15.35;
  const backOffsets = [-1.17, -0.7, -0.23, 0.23, 0.7, 1.17];
  const pillarPositions = [];
  const pillarTopY = 5.25;

  const makeColumn = (index, theta, broken = false) => {
    const g = new THREE.Group();
    g.position.set(Math.sin(theta) * pillarRadius, 0, Math.cos(theta) * pillarRadius);
    g.rotation.y = theta + Math.PI; // local +Z faces the arena
    g.rotation.z = broken ? 0.045 : 0;

    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 1.16, 0.42, 8), pillarShadeMat);
    plinth.position.y = 0.21;
    const step = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.98, 0.34, 8), tealStoneMat);
    step.position.y = 0.58;
    step.rotation.y = Math.PI / 8;

    const shaftHeight = broken ? 3.0 : 4.3;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.65, shaftHeight, 10, 4), pillarMat);
    shaft.position.y = 0.75 + shaftHeight / 2;
    // Subtle entasis
    const sp = shaft.geometry.attributes.position;
    for (let i = 0; i < sp.count; i++) {
      const y = sp.getY(i);
      const t = (y + shaftHeight / 2) / shaftHeight;
      const bulge = 1 + Math.sin(t * Math.PI) * 0.05;
      sp.setX(i, sp.getX(i) * bulge);
      sp.setZ(i, sp.getZ(i) * bulge);
    }
    shaft.geometry.computeVertexNormals();

    const band1 = new THREE.Mesh(new THREE.TorusGeometry(0.63, 0.075, 6, 18), goldRingMat);
    band1.rotation.x = Math.PI / 2;
    band1.position.y = 1.02;
    const band2 = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.07, 6, 18), tealStoneMat);
    band2.rotation.x = Math.PI / 2;
    band2.position.y = 4.32;

    [plinth, step, shaft].forEach((m) => {
      m.castShadow = true;
      m.receiveShadow = true;
      g.add(m);
    });
    g.add(band1, band2);

    if (!broken) {
      const capital = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.56, 0.48, 8), pillarShadeMat);
      capital.position.y = 5.06;
      const abacus = new THREE.Mesh(new THREE.CylinderGeometry(1.04, 0.94, 0.26, 8), tealStoneMat);
      abacus.position.y = 5.42;
      abacus.rotation.y = Math.PI / 8;
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), crystalMat);
      crystal.position.set(0, 6.05, 0);
      crystal.scale.set(0.8, 1.45, 0.8);
      const glowSprite = makeGlowSprite(index % 2 === 0 ? 0x79f6ff : 0xffc06a, 1.8, 0.55);
      glowSprite.position.copy(crystal.position);
      capital.castShadow = true;
      abacus.castShadow = true;
      g.add(capital, abacus, crystal, glowSprite);
      animated.shards.push({ mesh: crystal, base: crystal.position.clone(), phase: index * 2.1, spin: 0.6, local: true });
    } else {
      // jagged broken crown of the column
      for (let k = 0; k < 4; k++) {
        const chunk = new THREE.Mesh(new THREE.DodecahedronGeometry(randRange(0.26, 0.44), 0), pillarMat);
        chunk.position.set(randRange(-0.32, 0.32), 3.82 + randRange(-0.12, 0.2), randRange(-0.32, 0.32));
        chunk.rotation.set(randRange(0, 2), randRange(0, 2), randRange(0, 2));
        chunk.castShadow = true;
        g.add(chunk);
      }
    }
    arena.add(g);
    return g;
  };

  backOffsets.forEach((off, i) => {
    const theta = Math.PI + off;
    pillarPositions.push(new THREE.Vector3(Math.sin(theta) * pillarRadius, pillarTopY, Math.cos(theta) * pillarRadius));
    const col = makeColumn(i, theta, false);
    // Hanging banners on two focal columns
    if (i === 1 || i === 4) {
      const bannerTex = makeCanvasTexture(256, 512, drawBannerTexture, { anisotropy: 4 });
      const bannerMat = toon(0xffffff, {
        map: bannerTex,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        rim: 0xffe0a8,
        rimStrength: 0.35,
        ramp: RAMPS.soft,
      });
      const geo = new THREE.PlaneGeometry(1.32, 2.72, 4, 10);
      const banner = new THREE.Mesh(geo, bannerMat);
      banner.position.set(0, 3.25, 0.73);
      banner.castShadow = true;
      banner.userData.noShadow = false;
      col.add(banner);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.62, 8), goldRingMat);
      rod.rotation.z = Math.PI / 2;
      rod.position.set(0, 4.66, 0.74);
      rod.castShadow = true;
      col.add(rod);
      for (const sx of [-0.8, 0.8]) {
        const finial = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), goldRingMat);
        finial.position.set(sx, 4.66, 0.74);
        col.add(finial);
      }
      animated.banners.push({ mesh: banner, base: geo.attributes.position.array.slice(), phase: i * 1.3 });
    }
  });

  // Broken columns toward the front-sides
  [-2.06, 2.06].forEach((off, i) => makeColumn(10 + i, Math.PI + off, true));

  // Grand arches across four column pairs, leaving the center open to the sun
  const archMat = toon(0xd9bc94, { rim: 0xffc39a, rimStrength: 0.38, ramp: RAMPS.soft });
  const arches = [
    [0, 1],
    [1, 2],
    [3, 4],
    [4, 5],
  ];
  for (const [i, j] of arches) {
    const p1 = new THREE.Vector3(Math.sin(Math.PI + backOffsets[i]) * pillarRadius, pillarTopY + 0.1, Math.cos(Math.PI + backOffsets[i]) * pillarRadius);
    const p2 = new THREE.Vector3(Math.sin(Math.PI + backOffsets[j]) * pillarRadius, pillarTopY + 0.1, Math.cos(Math.PI + backOffsets[j]) * pillarRadius);
    const chord = p1.distanceTo(p2);
    const radius = chord / 2;
    const mid = p1.clone().add(p2).multiplyScalar(0.5);
    const dir = p2.clone().sub(p1);
    const yaw = Math.atan2(-dir.z, dir.x);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.34, 7, 30, Math.PI), archMat);
    arch.position.copy(mid);
    arch.rotation.y = yaw;
    arch.castShadow = true;
    arch.receiveShadow = true;
    arena.add(arch);

    // Gold-banded keystone medallion at the crown
    const crown = new THREE.Group();
    crown.position.set(mid.x, mid.y + radius, mid.z);
    crown.rotation.y = yaw + Math.PI / 2;
    const backPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.28, 10), tealStoneMat);
    backPlate.castShadow = true;
    const medallion = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.1, 6, 20), goldRingMat);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.3, 0), crystalMat);
    gem.scale.set(1, 1.25, 0.7);
    const gemGlow = makeGlowSprite(0x7df9ff, 2.0, 0.55);
    crown.add(backPlate, medallion, gem, gemGlow);
    arena.add(crown);

    // Hanging lanterns along the underside of the arch
    for (const phi of [0.42, Math.PI - 0.42]) {
      const local = new THREE.Vector3(Math.cos(phi) * radius, Math.sin(phi) * radius, 0);
      local.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
      const lant = new THREE.Group();
      lant.position.copy(mid).add(local);
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.75, 5), toon(0x5c4038, { rimStrength: 0 }));
      chain.position.y = -0.38;
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), toon(0xffc36a, { emissive: 0xff9d3d, emissiveIntensity: 1.5, rim: 0xfff0c0, rimStrength: 1, ramp: RAMPS.vivid }));
      orb.scale.set(0.85, 1.3, 0.85);
      orb.position.y = -0.86;
      const glowS = makeGlowSprite(0xffb45e, 1.9, 0.65);
      glowS.position.y = -0.86;
      lant.add(chain, orb, glowS);
      arena.add(lant);
    }
  }

  /* ---------- armillary relic floating behind the arena ---------- */
  const armillary = new THREE.Group();
  armillary.position.set(0, 10.5, -19);
  arena.add(armillary);
  const armMat = toon(PALETTE.gold, { rim: 0xfff0b8, rimStrength: 0.8, ramp: RAMPS.vivid });
  const armCoreMat = toon(0x9ffcff, { emissive: 0x36e5ff, emissiveIntensity: 1.8, rim: 0xffffff, rimStrength: 1, ramp: RAMPS.vivid });
  const ringConfigs = [
    { r: 2.45, tube: 0.13, rx: 0.0, rz: 0.35, speed: 0.22 },
    { r: 2.0, tube: 0.1, rx: 1.1, rz: 0.0, speed: -0.34 },
    { r: 1.65, tube: 0.085, rx: 0.55, rz: 1.2, speed: 0.5 },
  ];
  const armRings = ringConfigs.map((cfg) => {
    const pivot = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.TorusGeometry(cfg.r, cfg.tube, 8, 48), armMat);
    ring.castShadow = false;
    pivot.add(ring);
    pivot.userData.cfg = cfg;
    pivot.rotation.set(cfg.rx, 0, cfg.rz);
    armillary.add(pivot);
    return pivot;
  });
  const armCore = new THREE.Mesh(new THREE.OctahedronGeometry(1.05, 0), armCoreMat);
  armCore.scale.set(0.82, 1.45, 0.82);
  armillary.add(armCore);
  const armGlow = makeGlowSprite(0x6ff4ff, 7.5, 0.7);
  armillary.add(armGlow);
  const armLight = new THREE.PointLight(0x74f2ff, 26, 22, 2);
  armillary.add(armLight);
  // small orbiting motes
  const moteGeo = new THREE.OctahedronGeometry(0.12, 0);
  for (let i = 0; i < 7; i++) {
    const mote = new THREE.Mesh(moteGeo, armMat);
    const a = (i / 7) * Math.PI * 2;
    mote.position.set(Math.cos(a) * (2.7 + (i % 2) * 0.5), Math.sin(a * 2) * 0.6, Math.sin(a) * (2.7 + (i % 2) * 0.5));
    armillary.add(mote);
    animated.shards.push({ mesh: mote, base: mote.position.clone(), phase: i * 1.3, spin: 0.8, local: false, orbit: { radius: 2.8 + (i % 2) * 0.45, speed: 0.25 + i * 0.035, offset: a, yAmp: 0.6, parent: armillary, parentPos: armillary.position } });
  }

  /* ---------- ground braziers ---------- */
  const brazierMat = toon(0xbf9a7e, { rim: 0xffc99d, rimStrength: 0.32, ramp: RAMPS.soft });
  const bowlGeo = new THREE.LatheGeometry(
    [
      new THREE.Vector2(0.16, 0.0),
      new THREE.Vector2(0.3, 0.08),
      new THREE.Vector2(0.52, 0.28),
      new THREE.Vector2(0.64, 0.56),
      new THREE.Vector2(0.58, 0.61),
      new THREE.Vector2(0.5, 0.5),
    ].map((p) => new THREE.Vector2(p.x, p.y)),
    16,
  );
  const brazierAngles = [0.95, -0.95, 2.38, -2.38];
  brazierAngles.forEach((theta, idx) => {
    const b = new THREE.Group();
    const rad = 12.2;
    b.position.set(Math.sin(theta) * rad, 0, Math.cos(theta) * rad);
    b.rotation.y = theta + Math.PI;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.62, 0.26, 8), tealStoneMat);
    foot.position.y = 0.13;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.28, 0.95, 8), brazierMat);
    stem.position.y = 0.72;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.065, 6, 14), goldRingMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.17;
    const bowl = new THREE.Mesh(bowlGeo, brazierMat);
    bowl.position.y = 1.24;
    [foot, stem, bowl].forEach((m) => {
      m.castShadow = true;
      m.receiveShadow = true;
    });
    b.add(foot, stem, collar, bowl);
    // Embers bed
    const coals = new THREE.Mesh(new THREE.SphereGeometry(0.48, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), unlit(0xff8a3d));
    coals.scale.y = 0.3;
    coals.position.y = 1.78;
    b.add(coals);
    const flame = createFlame(idx === 1 || idx === 2 ? 1.05 : 0.85, 0x4fe8ff);
    flame.group.position.y = 1.84;
    b.add(flame.group);
    animated.flames.push(flame);
    arena.add(b);
  });

  /* ---------- floating islets & shards ---------- */
  const isletRockMat = toon(0x7a5c70, { rim: 0xd6a2ff, rimStrength: 0.3, ramp: RAMPS.soft, flatShading: true });
  const isletTopMat = toon(0x2e8b84, { rim: 0xb2fff2, rimStrength: 0.55, ramp: RAMPS.soft });
  const isletTreeMat = toon(0xe16b67, { rim: 0xffd3b0, rimStrength: 0.5, ramp: RAMPS.soft });
  const isletTrunkMat = toon(0x5a3f55, { rim: 0xffc0a0, rimStrength: 0.25, ramp: RAMPS.soft });
  const isletConfigs = [
    { a: 0.65, r: 22.5, y: -4.3, s: 1.2 },
    { a: 1.55, r: 25.5, y: -6.0, s: 1.55 },
    { a: 2.45, r: 21.0, y: -3.4, s: 1.0 },
    { a: 3.45, r: 24.0, y: -5.2, s: 1.35 },
    { a: 4.35, r: 20.5, y: -3.0, s: 0.92 },
    { a: 5.35, r: 24.8, y: -5.6, s: 1.45 },
    { a: 5.95, r: 29.0, y: -7.4, s: 1.75 },
  ];
  isletConfigs.forEach((cfg, idx) => {
    const g = new THREE.Group();
    g.position.set(Math.sin(cfg.a) * cfg.r, cfg.y, Math.cos(cfg.a) * cfg.r);
    const scale = cfg.s;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(2.25 * scale, 4.3 * scale, 7, 2), isletRockMat);
    cone.rotation.x = Math.PI;
    cone.rotation.y = randRange(0, 2);
    cone.position.y = -2.1 * scale;
    cone.castShadow = true;
    cone.receiveShadow = true;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(2.15 * scale, 2.3 * scale, 0.45 * scale, 9), isletTopMat);
    cap.position.y = 0;
    cap.castShadow = true;
    cap.receiveShadow = true;
    g.add(cone, cap);
    // stylized tree
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.15 * scale, 0.24 * scale, 1.7 * scale, 6), isletTrunkMat);
    trunk.position.set(0.5 * scale, 0.95 * scale, -0.25 * scale);
    trunk.rotation.z = -0.1;
    trunk.castShadow = true;
    const crown1 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.82 * scale, 1), isletTreeMat);
    crown1.position.set(0.72 * scale, 2.05 * scale, -0.25 * scale);
    crown1.scale.set(1.15, 0.82, 1);
    crown1.castShadow = true;
    const crown2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.58 * scale, 1), isletTreeMat);
    crown2.position.set(-0.05 * scale, 1.78 * scale, 0.1 * scale);
    crown2.castShadow = true;
    g.add(trunk, crown1, crown2);
    // little crystal cluster
    const cr = new THREE.Mesh(crystalGeo, crystalMat);
    cr.position.set(-1.05 * scale, 0.72 * scale, 0.35 * scale);
    cr.scale.setScalar(0.52 * scale);
    cr.rotation.z = 0.25;
    g.add(cr);
    const cg = makeGlowSprite(0x6ff4ff, 1.8 * scale, 0.45);
    cg.position.copy(cr.position);
    g.add(cg);
    arena.add(g);
    animated.islands.push({ group: g, baseY: cfg.y, phase: idx * 1.37, speed: 0.22 + idx * 0.025 });
  });

  // Orbiting crystal shards high around the arena
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + 0.35;
    const rad = randRange(16.4, 18.6);
    const shard = new THREE.Mesh(new THREE.OctahedronGeometry(randRange(0.32, 0.58), 0), i % 3 === 0 ? goldRingMat : crystalMat);
    const base = new THREE.Vector3(Math.sin(a) * rad, randRange(2.4, 6.8), Math.cos(a) * rad);
    shard.position.copy(base);
    shard.scale.set(0.75, 1.65, 0.75);
    arena.add(shard);
    if (i % 3 !== 0) {
      const gs = makeGlowSprite(0x66f2ff, 2.2, 0.45);
      gs.position.copy(base);
      arena.add(gs);
      animated.shards.push({ mesh: shard, glow: gs, base, phase: i * 2.2, spin: 0.5, bob: 0.35 });
    } else {
      animated.shards.push({ mesh: shard, base, phase: i * 2.2, spin: 0.5, bob: 0.35 });
    }
  }

  /* ---------- instanced toon clouds ---------- */
  const cloudPuffs = [];
  const cloudPalette = [0xffe2d2, 0xffc9c0, 0xd9b4e6, 0xffb7c8, 0xc9b6f2];
  const cloudGeometry = new THREE.IcosahedronGeometry(1, 1);
  const cloudMaterial = toon(0xffffff, {
    rim: 0xffe6d8,
    rimStrength: 0.26,
    rimPower: 2.0,
    ramp: RAMPS.soft,
    fog: false,
  });
  const addCloud = (cx, cy, cz, size, count, paletteShift = 0) => {
    for (let k = 0; k < count; k++) {
      const t = count === 1 ? 0 : k / (count - 1) - 0.5;
      cloudPuffs.push({
        cx: cx + t * size * 3.0 + randRange(-0.5, 0.5) * size,
        cy: cy + randRange(-0.25, 0.45) * size + Math.cos(t * Math.PI) * size * 0.35,
        cz: cz + randRange(-0.65, 0.65) * size,
        sx: size * randRange(1.15, 1.85),
        sy: size * randRange(0.55, 0.84),
        sz: size * randRange(0.85, 1.25),
        phase: rand() * Math.PI * 2,
        bob: randRange(0.12, 0.3),
        rot: rand() * Math.PI,
        drift: randRange(-0.015, 0.035) * (size * 0.7),
        color: cloudPalette[(k + paletteShift) % cloudPalette.length],
      });
    }
  };
  // Low clouds cradling the island
  addCloud(-18, -9.0, -7, 2.9, 5, 0);
  addCloud(17, -10.5, -5, 3.3, 5, 1);
  addCloud(-6, -13.0, 19, 3.1, 5, 2);
  addCloud(21, -8.3, 12, 2.4, 4, 3);
  addCloud(-23, -7.0, 11, 2.5, 4, 4);
  addCloud(7, -12.5, -22, 3.0, 5, 0);
  addCloud(-9, -9.6, -25, 2.3, 4, 1);
  // Distant horizon clouds
  addCloud(-44, 9.5, -55, 4.8, 6, 0);
  addCloud(23, 6.5, -62, 5.4, 6, 2);
  addCloud(55, 11.0, -38, 4.2, 5, 1);
  addCloud(-64, 12.5, -8, 5.0, 5, 3);
  addCloud(61, 8.0, 24, 4.6, 5, 4);
  addCloud(-42, 8.5, 50, 4.8, 5, 2);
  addCloud(2, 13.0, -76, 5.6, 6, 0);
  addCloud(38, 16.0, -70, 4.4, 5, 4);
  const cloudMesh = new THREE.InstancedMesh(cloudGeometry, cloudMaterial, cloudPuffs.length);
  cloudMesh.frustumCulled = false;
  cloudMesh.castShadow = false;
  cloudMesh.receiveShadow = false;
  const cloudColor = new THREE.Color();
  cloudPuffs.forEach((p, i) => {
    cloudMesh.setColorAt(i, cloudColor.setHex(p.color));
    p.index = i;
  });
  if (cloudMesh.instanceColor) cloudMesh.instanceColor.needsUpdate = true;
  arena.add(cloudMesh);

  /* ---------- helpers for animated pieces ---------- */
  function createFlame(scale = 1, coreColor = 0x4fe8ff, withWarm = true) {
    const group = new THREE.Group();
    const layers = [];
    const defs = withWarm
      ? [
          { c: coreColor, h: 1.05, r: 0.36, o: 0.62 },
          { c: 0xffd36e, h: 0.74, r: 0.24, o: 0.8 },
          { c: 0xfff5d8, h: 0.42, r: 0.12, o: 0.95 },
        ]
      : [
          { c: coreColor, h: 1.05, r: 0.36, o: 0.66 },
          { c: 0xa8fbff, h: 0.72, r: 0.23, o: 0.82 },
          { c: 0xffffff, h: 0.4, r: 0.11, o: 0.95 },
        ];
    defs.forEach((d, i) => {
      const mat = new THREE.MeshBasicMaterial({
        color: d.c,
        transparent: true,
        opacity: d.o,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
        side: THREE.DoubleSide,
      });
      const geo = new THREE.ConeGeometry(d.r, d.h, 7, 1, true);
      geo.translate(0, d.h / 2, 0);
      const m = new THREE.Mesh(geo, mat);
      m.scale.setScalar(scale);
      m.userData = { baseScale: scale, baseOpacity: d.o, phase: i * 1.9 };
      group.add(m);
      layers.push(m);
    });
    const gs = makeGlowSprite(0x74f2ff, 2.6 * scale, 0.48);
    gs.position.y = 0.42 * scale;
    group.add(gs);
    return { group, layers, glow: gs, scale, phase: rand() * 10 };
  }

  /* ---------- encounter theming (smoothly blended in update) ---------- */
  const DEFAULT_THEME = {
    top: 0x071231,
    mid: 0x383c8d,
    horizon: 0xff8f78,
    below: 0x221a54,
    sun: 0xffd9a3,
    cloud: 0xffc5b6,
    fog: 0xd98786,
    hemiSky: 0xb9dcff,
    hemiGround: 0x5e416b,
    key: 0xffe2b8,
    fill: 0x78b8ff,
    exposure: 1.08,
    rune: 0x9ffcff,
    pulse: 0xff5b9d,
    crystal: 0x58e7f2,
    crystalEmissive: 0x1bcedd,
  };
  const themeTarget = {};
  const themeKeys = Object.keys(DEFAULT_THEME);
  for (const k of themeKeys) {
    themeTarget[k] = new THREE.Color(DEFAULT_THEME[k]);
  }
  themeTarget.exposure = DEFAULT_THEME.exposure;
  let themeActive = false;

  function applyTheme(theme) {
    const merged = { ...DEFAULT_THEME, ...(theme || {}) };
    for (const k of themeKeys) {
      if (k === 'exposure') continue;
      themeTarget[k].set(merged[k]);
    }
    themeTarget.exposure = merged.exposure;
    themeActive = true;
  }

  const _matrix = new THREE.Matrix4();
  const _quat = new THREE.Quaternion();
  const _euler = new THREE.Euler();
  const _pos = new THREE.Vector3();
  const _scale = new THREE.Vector3();

  function update(dt, time, camera, bossMode = 0) {
    if (themeActive) {
      const k = 1 - Math.exp(-2.4 * dt);
      skyUniforms.uTop.value.lerp(themeTarget.top, k);
      skyUniforms.uMid.value.lerp(themeTarget.mid, k);
      skyUniforms.uHorizon.value.lerp(themeTarget.horizon, k);
      skyUniforms.uBelow.value.lerp(themeTarget.below, k);
      skyUniforms.uSun.value.lerp(themeTarget.sun, k);
      skyUniforms.uCloud.value.lerp(themeTarget.cloud, k);
      scene.fog.color.lerp(themeTarget.fog, k);
      hemi.color.lerp(themeTarget.hemiSky, k);
      hemi.groundColor.lerp(themeTarget.hemiGround, k);
      key.color.lerp(themeTarget.key, k);
      fill.color.lerp(themeTarget.fill, k);
      runeMat.color.lerp(themeTarget.rune, k);
      runePulseMat.color.lerp(themeTarget.pulse, k);
      crystalMat.color.lerp(themeTarget.crystal, k);
      crystalMat.emissive.lerp(themeTarget.crystalEmissive, k);
      renderer.toneMappingExposure = THREE.MathUtils.lerp(renderer.toneMappingExposure, themeTarget.exposure, k);
    }
    sky.position.copy(camera.position);
    skyUniforms.uTime.value = time;

    runeOverlay.rotation.z = time * 0.035;
    runeMat.opacity = 0.42 + Math.sin(time * 1.4) * 0.08 + bossMode * 0.08;
    runePulseMat.opacity = THREE.MathUtils.lerp(runePulseMat.opacity, bossMode * (0.17 + Math.sin(time * 3.2) * 0.08), 1 - Math.exp(-3 * dt));
    runePulse.scale.setScalar(1 + Math.sin(time * 3.2) * 0.006);

    // Flame flicker
    for (const flame of animated.flames) {
      flame.group.rotation.y = time * 1.6 + flame.phase;
      flame.layers.forEach((m, i) => {
        const f = 1 + Math.sin(time * (9 + i * 2.3) + m.userData.phase) * 0.12 + Math.sin(time * 17.3 + i) * 0.06;
        m.scale.set(m.userData.baseScale * (1 + Math.sin(time * 7.1 + i + flame.phase) * 0.08), m.userData.baseScale * f, m.userData.baseScale);
        m.material.opacity = m.userData.baseOpacity * (0.86 + Math.sin(time * 11 + i * 2) * 0.14);
      });
      flame.glow.material.opacity = 0.4 + Math.sin(time * 8.2 + flame.phase) * 0.12;
    }

    // Banners ripple gently
    for (const b of animated.banners) {
      const pos = b.mesh.geometry.attributes.position;
      const base = b.base;
      for (let i = 0; i < pos.count; i++) {
        const x = base[i * 3];
        const y = base[i * 3 + 1];
        const topWeight = THREE.MathUtils.clamp((1.36 - y) / 2.72, 0, 1);
        const wave = Math.sin(time * 2.1 + y * 1.8 + b.phase + x * 0.6) * 0.075 * topWeight;
        const lift = Math.sin(time * 1.3 + b.phase) * 0.05 * topWeight;
        pos.setZ(i, wave);
        pos.setX(i, x + Math.sin(time * 1.4 + y * 1.2 + b.phase) * 0.035 * topWeight);
        pos.setY(i, y + lift * 0.4);
      }
      pos.needsUpdate = true;
      b.mesh.geometry.computeVertexNormals();
    }

    // Shards bob, spin, orbit
    for (const s of animated.shards) {
      if (s.orbit) {
        const o = s.orbit;
        const ang = time * o.speed + o.offset;
        s.mesh.position.set(Math.cos(ang) * o.radius, Math.sin(ang * 2.1) * o.yAmp, Math.sin(ang) * o.radius);
        s.mesh.rotation.y += dt * 0.9;
      } else {
        s.mesh.rotation.y += dt * s.spin;
        if (s.bob) {
          s.mesh.position.y = s.base.y + Math.sin(time * 0.8 + s.phase) * s.bob;
          if (s.glow) s.glow.position.copy(s.mesh.position);
        }
        if (s.local) s.mesh.position.y = s.base.y + Math.sin(time * 1.6 + s.phase) * 0.09;
      }
    }

    // Armillary rings
    armillary.position.y = 10.5 + Math.sin(time * 0.55) * 0.28;
    armillary.rotation.y = time * 0.1;
    armCore.rotation.y = time * 0.5;
    armCore.scale.y = 1.45 + Math.sin(time * 1.7) * 0.08;
    armGlow.material.opacity = 0.6 + Math.sin(time * 1.7) * 0.1;
    armRings.forEach((pivot, i) => {
      const cfg = pivot.userData.cfg;
      pivot.rotation.z = cfg.rz + Math.sin(time * cfg.speed + i) * (i === 0 ? 0.15 : 0.7);
      pivot.rotation.x = cfg.rx + Math.cos(time * cfg.speed * 0.8 + i) * 0.35;
    });

    // Floating islets
    for (const isl of animated.islands) {
      isl.group.position.y = isl.baseY + Math.sin(time * isl.speed + isl.phase) * 0.32;
      isl.group.rotation.y = Math.sin(time * 0.11 + isl.phase) * 0.12;
    }

    // Clouds drift on the wind
    for (const p of cloudPuffs) {
      const range = 34;
      let x = p.cx + ((time * p.drift) % range);
      if (x > 70) x -= range * 2;
      _pos.set(x, p.cy + Math.sin(time * 0.12 + p.phase) * p.bob, p.cz + Math.cos(time * 0.08 + p.phase) * 0.4);
      _euler.set(0.15, p.rot + time * 0.006, 0);
      _quat.setFromEuler(_euler);
      _scale.set(p.sx, p.sy, p.sz);
      _matrix.compose(_pos, _quat, _scale);
      cloudMesh.setMatrixAt(p.index, _matrix);
    }
    cloudMesh.instanceMatrix.needsUpdate = true;
  }

  return {
    update,
    applyTheme,
    getCrystalMaterial: () => crystalMat,
    sunDir: SUN_DIR,
    keyLight: key,
    armillary,
  };
}

export { drawBannerTexture };
