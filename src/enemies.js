import * as THREE from 'three';
import {
  RAMPS,
  toon,
  unlit,
  addOutline,
  setShadows,
  makeGlowSprite,
  damp,
} from './materials.js';

export const ENEMY_TYPES = {
  grunt: {
    name: 'Gloomling',
    hp: 46,
    speed: 2.65,
    damage: 10,
    radius: 0.64,
    barY: 2.45,
    barWidth: 1.05,
    range: 1.75,
    windup: 0.5,
    recover: 0.55,
    cooldown: 0.9,
    lunge: 3.0,
    score: 100,
    essence: [1, 2],
    hitSound: 'hit',
  },
  stalker: {
    name: 'Rift Stalker',
    hp: 32,
    speed: 3.85,
    damage: 9,
    radius: 0.54,
    barY: 3.0,
    barWidth: 0.95,
    range: 2.35,
    windup: 0.36,
    recover: 0.5,
    cooldown: 1.15,
    lunge: 7.0,
    score: 150,
    essence: [1, 2],
    hitSound: 'hit',
  },
  brute: {
    name: 'Bulwark',
    hp: 104,
    speed: 1.85,
    damage: 17,
    radius: 0.98,
    barY: 3.3,
    barWidth: 1.45,
    range: 2.1,
    windup: 0.7,
    recover: 0.7,
    cooldown: 1.15,
    lunge: 2.2,
    score: 250,
    essence: [2, 3],
    hitSound: 'hitHeavy',
  },
  boss: {
    name: 'The Hollow Regent',
    hp: 680,
    speed: 2.05,
    damage: 22,
    radius: 1.42,
    barY: 0,
    barWidth: 0,
    range: 3.1,
    windup: 0.85,
    recover: 0.85,
    cooldown: 1.0,
    lunge: 2.6,
    score: 1500,
    essence: [8, 10],
    hitSound: 'hitHeavy',
  },
};

const KIND_STYLE = {
  grunt: {
    cloak: 0x35215f,
    cloakDeep: 0x21133e,
    trim: 0x6b46a2,
    mask: 0xf1dfc6,
    accent: 0xff4f9a,
    scale: new THREE.Vector3(1, 1, 1),
  },
  stalker: {
    cloak: 0x20265d,
    cloakDeep: 0x14173d,
    trim: 0x3f4d9e,
    mask: 0xd9d3ee,
    accent: 0xff5478,
    scale: new THREE.Vector3(0.8, 1.13, 0.8),
  },
  brute: {
    cloak: 0x2b1b49,
    cloakDeep: 0x1a0f31,
    trim: 0x7c4e8f,
    mask: 0xeed5b5,
    accent: 0xff4b72,
    scale: new THREE.Vector3(1.28, 1.23, 1.2),
  },
  boss: {
    cloak: 0x1c143c,
    cloakDeep: 0x100b27,
    trim: 0x8e68c7,
    mask: 0xf5e7cf,
    accent: 0xff3d8a,
    scale: new THREE.Vector3(2.05, 2.05, 2.05),
  },
};

function makeCloakGeometry(kind) {
  const points = [
    [0.03, 0.0],
    [0.32, 0.03],
    [0.47, 0.24],
    [0.52, 0.58],
    [0.5, 0.9],
    [0.4, 1.22],
    [0.27, 1.45],
    [0.12, 1.6],
    [0.0, 1.66],
  ];
  const geo = new THREE.LatheGeometry(
    points.map(([x, y]) => new THREE.Vector2(x, y)),
    kind === 'boss' ? 14 : 11,
  );
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const ang = Math.atan2(z, x);
    if (y < 0.3) {
      const fade = Math.pow(1 - y / 0.3, 1.15);
      const wave = Math.sin(ang * 5 + 0.5) * 0.13 + Math.sin(ang * 3 - 0.8) * 0.08;
      pos.setY(i, y + wave * fade);
      const pinch = 1 + Math.sin(ang * 4 + 0.3) * 0.07 * fade;
      pos.setX(i, x * pinch);
      pos.setZ(i, z * pinch);
    }
    // subtle vertical drapery folds
    const fold = 1 + Math.sin(ang * 6 + y * 1.2) * 0.032 * Math.sin(y * 2.2 + 0.3);
    pos.setX(i, pos.getX(i) * fold);
    pos.setZ(i, pos.getZ(i) * fold);
  }
  geo.computeVertexNormals();
  return geo;
}

function addCurvedHorn(parent, mat, side, cfg = {}) {
  const { x = 0.23, y = 1.54, z = 0.06, len = 0.42, radius = 0.075, spread = 0.5, sweep = -0.18, curve = 0.35 } = cfg;
  const horn = new THREE.Group();
  horn.position.set(x * side, y, z);
  horn.rotation.set(sweep, 0, -spread * side);
  const lower = new THREE.Mesh(new THREE.ConeGeometry(radius, len, 6), mat);
  lower.position.y = len / 2 - 0.03;
  addOutline(lower, 1.09);
  const upperGroup = new THREE.Group();
  upperGroup.position.y = len - 0.06;
  upperGroup.rotation.z = -curve * side;
  const upperLen = len * 0.8;
  const upper = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.62, upperLen, 6), mat);
  upper.position.y = upperLen / 2 - 0.02;
  addOutline(upper, 1.1);
  upperGroup.add(upper);
  horn.add(lower, upperGroup);
  parent.add(horn);
  return horn;
}

function addClawHand(pivot, side, style, matBone, matAccent, kind) {
  const forearmMat = style.armMat;
  const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(kind === 'brute' ? 0.17 : 0.115, 0.3, 4, 8), forearmMat);
  sleeve.position.set(0.02 * side, -0.24, 0.05);
  sleeve.rotation.x = -0.25;
  addOutline(sleeve, 1.07);
  pivot.add(sleeve);
  const hand = new THREE.Mesh(new THREE.SphereGeometry(kind === 'brute' ? 0.24 : 0.145, 10, 8), matBone);
  hand.position.set(0.02 * side, -0.5, 0.1);
  if (kind === 'brute') hand.scale.set(1.05, 0.95, 1.05);
  addOutline(hand, 1.07);
  pivot.add(hand);

  if (kind === 'blades') {
    // Mantis-like sickle blades folded forward
    for (let i = 0; i < 2; i++) {
      const blade = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.92, 4), matAccent);
      blade.position.set(0.02 * side + i * 0.09 * side, -0.49, 0.52 - i * 0.12);
      blade.rotation.x = Math.PI / 2 - 0.25 + i * 0.16;
      blade.rotation.z = 0.12 * side;
      blade.scale.set(0.75, 1, 0.55);
      addOutline(blade, 1.08);
      pivot.add(blade);
    }
  } else if (kind === 'fists') {
    for (let i = 0; i < 3; i++) {
      const knuckle = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 5), matBone);
      knuckle.position.set((i - 1) * 0.12 * side * 0.9, -0.52, 0.3);
      knuckle.rotation.x = Math.PI / 2;
      pivot.add(knuckle);
    }
  } else {
    // Long bony fingers
    const fingerLen = kind === 'boss' ? 0.38 : 0.25;
    for (let i = -1; i <= 1; i++) {
      const finger = new THREE.Mesh(new THREE.ConeGeometry(kind === 'boss' ? 0.055 : 0.045, fingerLen, 5), matBone);
      finger.position.set(0.02 * side + i * 0.085, -0.6, 0.2 + Math.abs(i) * -0.02);
      finger.rotation.x = 0.95 + Math.abs(i) * 0.16;
      finger.rotation.z = -i * 0.22;
      addOutline(finger, 1.08);
      pivot.add(finger);
    }
  }
}

function addAntlers(parent, mat, matTip) {
  const buildSide = (side) => {
    const mainPts = [
      new THREE.Vector3(0.17 * side, 1.46, 0.02),
      new THREE.Vector3(0.36 * side, 1.62, -0.04),
      new THREE.Vector3(0.48 * side, 1.86, -0.08),
      new THREE.Vector3(0.44 * side, 2.14, -0.12),
      new THREE.Vector3(0.26 * side, 2.42, -0.16),
      new THREE.Vector3(0.1 * side, 2.58, -0.18),
    ];
    const branches = [
      [
        new THREE.Vector3(0.44 * side, 1.82, -0.07),
        new THREE.Vector3(0.64 * side, 1.9, -0.08),
        new THREE.Vector3(0.8 * side, 2.06, -0.1),
        new THREE.Vector3(0.88 * side, 2.32, -0.12),
      ],
      [
        new THREE.Vector3(0.47 * side, 2.02, -0.1),
        new THREE.Vector3(0.68 * side, 2.16, -0.12),
        new THREE.Vector3(0.78 * side, 2.42, -0.14),
        new THREE.Vector3(0.72 * side, 2.68, -0.16),
      ],
      [
        new THREE.Vector3(0.34 * side, 2.28, -0.14),
        new THREE.Vector3(0.48 * side, 2.52, -0.17),
        new THREE.Vector3(0.44 * side, 2.78, -0.18),
      ],
    ];
    const addTube = (pts, r0, r1) => {
      const curve = new THREE.CatmullRomCurve3(pts);
      const geo = new THREE.TubeGeometry(curve, 14, 1, 6, false);
      // Taper tube manually along its length
      const pos = geo.attributes.position;
      const center = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        const ring = Math.floor(i / 7);
        const t = ring / 14;
        const c = curve.getPoint(Math.min(1, ring / 14));
        const p = new THREE.Vector3().fromBufferAttribute(pos, i);
        const off = p.clone().sub(c);
        // TubeGeometry positions are not centered around the curve per vertex index in a trivial way; approximate radial from curve point
        const tangent = curve.getTangent(Math.min(1, ring / 14));
        center.copy(c);
        const radial = off.clone().addScaledVector(tangent, -off.dot(tangent));
        if (radial.lengthSq() > 1e-8) {
          const targetR = THREE.MathUtils.lerp(r0, r1, t);
          radial.setLength(targetR);
          // reconstruct p = curvePoint + radial, removing original unit tube offset direction's base curve calc mismatch
          pos.setXYZ(i, center.x + radial.x, center.y + radial.y, center.z + radial.z);
        }
      }
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, mat);
      addOutline(mesh, 1.09);
      parent.add(mesh);
      // Tip ornament
      const tip = pts[pts.length - 1];
      const tipMesh = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 5), matTip);
      tipMesh.position.copy(tip);
      parent.add(tipMesh);
    };
    addTube(mainPts, 0.085, 0.02);
    addTube(branches[0], 0.06, 0.015);
    addTube(branches[1], 0.055, 0.015);
    addTube(branches[2], 0.045, 0.012);
  };
  buildSide(1);
  buildSide(-1);
}

function makeHealthBar(width, accentCss = '#ff4f9a') {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 26;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(width, width * 0.155, 1);
  sprite.renderOrder = 50;
  sprite.visible = false;
  return { sprite, canvas, ctx: canvas.getContext('2d'), tex, width, accentCss, ratio: 1 };
}

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function setEnemyHealthBar(model, ratio, forceShow = false) {
  const bar = model.bar;
  if (!bar) return;
  bar.ratio = THREE.MathUtils.clamp(ratio, 0, 1);
  const { ctx, canvas } = bar;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  roundedRect(ctx, 2, 6, w - 4, h - 12, 7);
  ctx.fillStyle = 'rgba(15, 9, 30, 0.86)';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(255, 236, 198, 0.9)';
  ctx.stroke();
  if (bar.ratio > 0) {
    const fillW = Math.max(4, (w - 12) * bar.ratio);
    roundedRect(ctx, 6, 10, fillW, h - 20, 4);
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#ff3d8a');
    grad.addColorStop(1, '#ffa25a');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.fillRect(9, 11, Math.max(0, fillW - 6), 2.5);
  }
  bar.tex.needsUpdate = true;
  bar.sprite.visible = forceShow || bar.ratio < 0.999;
}

export function createEnemyModel(type) {
  const cfg = ENEMY_TYPES[type];
  const style = KIND_STYLE[type];
  const group = new THREE.Group();
  const visual = new THREE.Group();
  group.add(visual);
  visual.scale.copy(style.scale);

  const mats = [];
  const track = (m) => {
    mats.push(m);
    return m;
  };

  const cloakMat = track(
    toon(style.cloak, {
      rim: style.accent,
      rimStrength: type === 'boss' ? 0.72 : 0.58,
      rimPower: 2.0,
      ramp: RAMPS.three,
      flatShading: true,
      side: THREE.DoubleSide,
    }),
  );
  const cloakDeepMat = track(
    toon(style.cloakDeep, {
      rim: style.accent,
      rimStrength: 0.42,
      rimPower: 2.1,
      ramp: RAMPS.soft,
      flatShading: true,
    }),
  );
  const trimMat = track(toon(style.trim, { rim: style.accent, rimStrength: 0.55, ramp: RAMPS.three, flatShading: true }));
  const boneMat = track(toon(style.mask, { rim: 0xffc4a8, rimStrength: 0.5, ramp: RAMPS.three }));
  const accentMat = track(
    toon(style.accent, {
      emissive: style.accent,
      emissiveIntensity: 0.45,
      rim: 0xffe3f2,
      rimStrength: 0.7,
      ramp: RAMPS.vivid,
    }),
  );
  const goldMat = track(toon(0xffc25a, { rim: 0xfff0c0, rimStrength: 0.6, ramp: RAMPS.vivid }));
  style.armMat = cloakMat;

  /* ---------------- floating cloak body ---------------- */
  const cloak = new THREE.Mesh(makeCloakGeometry(type), cloakMat);
  addOutline(cloak, 1.045);
  visual.add(cloak);

  // Hem tatter spikes
  const tatterCount = type === 'boss' ? 9 : 6;
  for (let i = 0; i < tatterCount; i++) {
    const a = (i / tatterCount) * Math.PI * 2 + 0.35;
    const rad = 0.3 + Math.sin(i * 2.4) * 0.09;
    const wisp = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.52 + Math.sin(i * 1.7) * 0.14, 5), cloakDeepMat);
    wisp.position.set(Math.cos(a) * rad, -0.17 - Math.sin(i * 2.1) * 0.06, Math.sin(a) * rad);
    wisp.rotation.z = Math.PI + Math.cos(a) * 0.28;
    wisp.rotation.x = -Math.sin(a) * 0.28;
    wisp.rotation.y = Math.sin(i);
    addOutline(wisp, 1.07);
    visual.add(wisp);
  }

  // Chest core
  const coreMat = unlit(style.accent, { toneMapped: false });
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.115, 0), coreMat);
  core.scale.set(0.82, 1.3, 0.5);
  core.position.set(0, 1.0, type === 'boss' ? 0.51 : 0.48);
  visual.add(core);
  const coreGlow = makeGlowSprite(style.accent, type === 'boss' ? 1.25 : 0.62, 0.62);
  coreGlow.position.copy(core.position);
  visual.add(coreGlow);

  /* ---------------- hood + mask ---------------- */
  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 10), cloakDeepMat);
  hood.scale.set(1.0, 1.12, 0.9);
  hood.position.set(0, 1.3, -0.04);
  addOutline(hood, 1.055);
  visual.add(hood);

  // Hood peak curling backward
  const hoodPeak = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.58, 7), cloakDeepMat);
  hoodPeak.position.set(0, 1.64, -0.16);
  hoodPeak.rotation.x = -0.78;
  addOutline(hoodPeak, 1.07);
  visual.add(hoodPeak);

  // Cowl rim encircling the face
  const cowl = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.085, 7, 18, Math.PI * 1.42), trimMat);
  cowl.rotation.set(0.08, 0, Math.PI * 1.29);
  cowl.position.set(0, 1.33, 0.2);
  addOutline(cowl, 1.06);
  visual.add(cowl);

  const mask = new THREE.Mesh(new THREE.SphereGeometry(0.238, 14, 11), boneMat);
  mask.scale.set(0.92, 1.14, 0.5);
  mask.position.set(0, 1.31, 0.255);
  addOutline(mask, 1.06);
  visual.add(mask);

  // Forehead sigil and nose ridge
  const sigil = new THREE.Mesh(new THREE.OctahedronGeometry(0.058, 0), accentMat);
  sigil.scale.set(0.86, 1.3, 0.4);
  sigil.position.set(0, 1.47, 0.365);
  visual.add(sigil);
  const noseRidge = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.17, 4), boneMat);
  noseRidge.position.set(0, 1.27, 0.38);
  noseRidge.rotation.x = 0.25;
  visual.add(noseRidge);

  const eyeMat = unlit(style.accent, { toneMapped: false });
  const eyeWhite = unlit(0xffe3ee, { toneMapped: false });
  const eyesGeo = new THREE.SphereGeometry(0.052, 8, 6);
  const eyePositions =
    type === 'boss'
      ? [
          [-0.09, 1.37, 0.35, 1.45, 0.52, 0.36, 0.26],
          [0.09, 1.37, 0.35, 1.45, 0.52, 0.36, -0.26],
          [-0.145, 1.43, 0.325, 0.7, 0.36, 0.3, 0.38],
          [0.145, 1.43, 0.325, 0.7, 0.36, 0.3, -0.38],
        ]
      : type === 'stalker'
        ? [
            [-0.082, 1.35, 0.357, 1.3, 0.48, 0.34, 0.22],
            [0.082, 1.35, 0.357, 1.3, 0.48, 0.34, -0.22],
            [0, 1.43, 0.345, 0.52, 0.8, 0.3, 0],
          ]
        : [
            [-0.088, 1.35, 0.357, 1.45, 0.52, 0.34, 0.22],
            [0.088, 1.35, 0.357, 1.45, 0.52, 0.34, -0.22],
          ];
  for (const [x, y, z, sx, sy, sz, rz] of eyePositions) {
    const eye = new THREE.Mesh(eyesGeo, eyeMat);
    eye.position.set(x, y, z);
    eye.scale.set(sx, sy, sz);
    eye.rotation.z = rz;
    visual.add(eye);
    // tiny bright pip inside the eye
    const pip = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 4), eyeWhite);
    pip.position.set(x, y, z + 0.022);
    pip.scale.set(1.2, 0.9, 0.4);
    visual.add(pip);
  }
  const faceGlow = makeGlowSprite(style.accent, type === 'boss' ? 1.9 : 0.85, 0.5);
  faceGlow.position.set(0, 1.34, 0.46);
  visual.add(faceGlow);

  /* ---------------- horns / crown ---------------- */
  if (type === 'grunt') {
    for (const side of [-1, 1]) {
      addCurvedHorn(visual, trimMat, side, { x: 0.22, y: 1.54, z: 0.07, len: 0.36, radius: 0.075, spread: 0.55, sweep: -0.2, curve: 0.32 });
    }
  } else if (type === 'stalker') {
    for (const side of [-1, 1]) {
      addCurvedHorn(visual, cloakDeepMat, side, { x: 0.2, y: 1.5, z: 0.04, len: 0.62, radius: 0.07, spread: 0.68, sweep: -0.35, curve: 0.58 });
    }
  } else if (type === 'brute') {
    for (const side of [-1, 1]) {
      addCurvedHorn(visual, goldenHornMat(style, track), side, { x: 0.25, y: 1.5, z: 0.05, len: 0.52, radius: 0.115, spread: 0.95, sweep: -0.1, curve: 0.72 });
      addCurvedHorn(visual, trimMat, side, { x: 0.32, y: 1.38, z: 0.02, len: 0.28, radius: 0.065, spread: 1.15, sweep: 0.2, curve: 0.32 });
    }
    // Heavy mantle across the shoulders
    const mantle = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.56, 0.32, 10, 1, true), trimMat);
    mantle.position.y = 1.2;
    addOutline(mantle, 1.05);
    visual.add(mantle);
  } else if (type === 'boss') {
    addAntlers(visual, goldMat, accentMat);
    // Crown circlet
    const circlet = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.065, 7, 20), goldMat);
    circlet.rotation.x = Math.PI / 2 - 0.16;
    circlet.position.set(0, 1.64, -0.01);
    addOutline(circlet, 1.07);
    visual.add(circlet);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.34 + (i % 2) * 0.14, 5), goldMat);
      spike.position.set(Math.cos(a) * 0.33, 1.84 + (i % 2) * 0.05, Math.sin(a) * 0.33 - 0.01);
      spike.rotation.z = -Math.cos(a) * 0.2;
      spike.rotation.x = Math.sin(a) * 0.2;
      addOutline(spike, 1.08);
      visual.add(spike);
      if (i % 2 === 0) {
        const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), accentMat);
        gem.position.set(Math.cos(a) * 0.34, 1.77, Math.sin(a) * 0.34 + 0.09);
        visual.add(gem);
      }
    }
    // Royal mantle
    const mantle = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.75, 0.42, 12, 1, true), trimMat);
    mantle.position.y = 1.35;
    addOutline(mantle, 1.045);
    visual.add(mantle);
    for (const side of [-1, 1]) {
      const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.29, 10, 8), goldMat);
      pauldron.scale.set(1.15, 0.74, 1.05);
      pauldron.position.set(0.55 * side, 1.47, 0.02);
      pauldron.rotation.z = -0.3 * side;
      addOutline(pauldron, 1.06);
      visual.add(pauldron);
      // upward mantle spikes
      for (let k = 0; k < 2; k++) {
        const sp = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.4, 5), trimMat);
        sp.position.set((0.44 + k * 0.16) * side, 1.72 + k * 0.04, -0.08);
        sp.rotation.z = -(0.5 + k * 0.25) * side;
        addOutline(sp, 1.08);
        visual.add(sp);
      }
    }
    // Chest chain / gorget
    const gorget = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.055, 6, 16, Math.PI), goldMat);
    gorget.rotation.set(Math.PI / 2 - 0.3, 0, Math.PI);
    gorget.position.set(0, 1.46, 0.3);
    visual.add(gorget);
  }

  /* ---------------- arms ---------------- */
  const armL = new THREE.Group();
  const armR = new THREE.Group();
  const armY = type === 'boss' ? 1.16 : 1.12;
  armL.position.set((type === 'boss' ? 0.53 : type === 'brute' ? 0.51 : 0.45) * -1, armY, 0.05);
  armR.position.set((type === 'boss' ? 0.53 : type === 'brute' ? 0.51 : 0.45) * 1, armY, 0.05);
  armL.rotation.set(0.12, 0, 0.22);
  armR.rotation.set(0.12, 0, -0.22);
  const handKind = type === 'stalker' ? 'blades' : type === 'brute' ? 'fists' : 'claws';
  addClawHand(armL, -1, style, boneMat, accentMat, handKind);
  addClawHand(armR, 1, style, boneMat, accentMat, handKind);
  visual.add(armL, armR);

  /* ---------------- boss scythe + orbiting shards ---------------- */
  let scythe = null;
  let orbit = null;
  const shards = [];
  if (type === 'boss') {
    scythe = new THREE.Group();
    scythe.position.set(0.06, -0.52, 0.12);
    scythe.rotation.set(0.08, 0, -0.08);
    const poleMat = track(toon(0x2a1b4f, { rim: style.accent, rimStrength: 0.55, ramp: RAMPS.three, flatShading: true }));
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 2.6, 6), poleMat);
    pole.position.y = 0.72;
    addOutline(pole, 1.08);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.5, 6), goldMat);
    grip.position.y = 0.05;
    const butt = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 5), goldMat);
    butt.position.y = -0.72;
    butt.rotation.x = Math.PI;
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), goldMat);
    finial.position.y = 2.05;
    finial.scale.set(1, 1.2, 1);
    addOutline(finial, 1.08);

    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0.02, 2.02);
    bladeShape.quadraticCurveTo(0.36, 2.25, 0.78, 2.06);
    bladeShape.quadraticCurveTo(1.12, 1.88, 1.28, 1.36);
    bladeShape.quadraticCurveTo(1.04, 1.74, 0.72, 1.85);
    bladeShape.quadraticCurveTo(0.4, 1.96, 0.1, 1.8);
    bladeShape.closePath();
    const sbGeo = new THREE.ExtrudeGeometry(bladeShape, { depth: 0.11, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 1, steps: 1 });
    sbGeo.translate(0, 0, -0.055);
    const bladeMat = track(
      toon(0xff79b5, {
        emissive: 0xff2f86,
        emissiveIntensity: 1.05,
        rim: 0xffffff,
        rimStrength: 0.9,
        rimPower: 1.8,
        ramp: RAMPS.vivid,
      }),
    );
    const blade = new THREE.Mesh(sbGeo, bladeMat);
    addOutline(blade, 1.035);
    const bladeGlow = makeGlowSprite(style.accent, 1.5, 0.5);
    bladeGlow.position.set(0.75, 1.88, 0);
    scythe.add(pole, grip, butt, finial, blade, bladeGlow);
    armR.add(scythe);

    orbit = new THREE.Group();
    orbit.position.y = 0.95;
    for (let i = 0; i < 3; i++) {
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), accentMat);
      shard.scale.set(0.7, 1.55, 0.7);
      const a = (i / 3) * Math.PI * 2;
      shard.position.set(Math.cos(a) * 1.1, Math.sin(a * 2) * 0.16, Math.sin(a) * 1.1);
      addOutline(shard, 1.1);
      orbit.add(shard);
      shards.push(shard);
      const sg = makeGlowSprite(style.accent, 0.8, 0.45);
      sg.position.copy(shard.position);
      orbit.add(sg);
    }
    visual.add(orbit);
  }

  /* ---------------- shadow blob / aura ---------------- */
  const blobMat = new THREE.MeshBasicMaterial({
    color: 0x160c28,
    transparent: true,
    opacity: type === 'boss' ? 0.42 : 0.32,
    depthWrite: false,
  });
  const blobRadius = type === 'boss' ? 2.2 : type === 'brute' ? 1.05 : type === 'stalker' ? 0.68 : 0.8;
  const blob = new THREE.Mesh(new THREE.CircleGeometry(blobRadius, 24), blobMat);
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = 0.026;
  blob.renderOrder = 1;
  group.add(blob);

  let aura = null;
  if (type === 'boss') {
    const auraMat = new THREE.MeshBasicMaterial({
      color: style.accent,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    aura = new THREE.Mesh(new THREE.RingGeometry(0.94, 1.06, 64), auraMat);
    aura.rotation.x = -Math.PI / 2;
    aura.position.y = 0.055;
    aura.scale.setScalar(2.15);
    group.add(aura);
  }

  setShadows(group, true, false);

  /* ---------------- health bar ---------------- */
  let bar = null;
  if (type !== 'boss') {
    bar = makeHealthBar(cfg.barWidth);
    bar.sprite.position.y = cfg.barY;
    group.add(bar.sprite);
  }

  const baseScale = style.scale.clone();
  return {
    group,
    visual,
    type,
    cfg,
    style,
    mats,
    parts: {
      cloak,
      core,
      coreGlow,
      faceGlow,
      hood,
      mask,
      armL,
      armR,
      scythe,
      orbit,
      shards,
      blob,
      aura,
      eyes: eyeMat,
      accentMat,
    },
    bar,
    baseScale,
    time: Math.random() * 10,
    // animation memory
    anim: {
      armLx: 0.12,
      armRx: 0.12,
      armLz: 0.22,
      armRz: -0.22,
      lean: 0,
      twist: 0,
      squash: 0,
    },
  };
}

function goldenHornMat(style, track) {
  return track(
    toon(0x9e7d68, {
      rim: style.accent,
      rimStrength: 0.5,
      ramp: RAMPS.three,
      flatShading: true,
    }),
  );
}

/**
 * Per-enemy model animation.
 * state: { attack: -1..1 progress or -1, windup 0..1, hit: 0..1, dead: 0..1, spawn: 0..1 }
 */
export function animateEnemyModel(model, dt, time, state) {
  const { attack = -1, hit = 0, dead = 0, spawn = 1, moving = 0, idle = 1 } = state || {};
  const type = model.type;
  const anim = model.anim;
  const parts = model.parts;
  const boss = type === 'boss';
  const floatAmp = boss ? 0.13 : type === 'stalker' ? 0.12 : 0.09;
  const baseY = boss ? 0.26 : type === 'stalker' ? 0.22 : 0.13;
  const bob = Math.sin(time * (boss ? 1.25 : 2.0) + model.time) * floatAmp;

  let tArmLx = 0.12 + Math.sin(time * 1.6 + 1) * 0.08;
  let tArmRx = 0.12 + Math.sin(time * 1.6 + 2) * 0.08;
  let tArmLz = type === 'brute' ? 0.32 : 0.22;
  let tArmRz = type === 'brute' ? -0.32 : -0.22;
  let tLean = 0;
  let tTwist = 0;
  let lungeZ = 0;

  if (moving > 0.1 && idle > 0.1) {
    tLean = 0.16;
    tArmLx += Math.sin(time * 5.2 + model.time) * 0.25;
    tArmRx += -Math.sin(time * 5.2 + model.time) * 0.25;
  }

  // Attack telegraph & swipe
  if (attack >= 0) {
    if (attack < 0.35) {
      const k = attack / 0.35;
      tArmLx = THREE.MathUtils.lerp(0.12, 1.15, k);
      tArmRx = THREE.MathUtils.lerp(0.12, 1.15, k);
      tArmLz = THREE.MathUtils.lerp(0.22, 0.95, k);
      tArmRz = THREE.MathUtils.lerp(-0.22, -0.95, k);
      tLean = -0.26 * k;
      tTwist = 0;
      lungeZ = -0.16 * k;
      if (boss) {
        // scythe winds up high over the shoulder
        tArmRx = THREE.MathUtils.lerp(0.12, 2.0, k);
        tArmRz = THREE.MathUtils.lerp(-0.22, -0.55, k);
      }
    } else if (attack < 0.62) {
      const k = (attack - 0.35) / 0.27;
      const e = 1 - Math.pow(1 - k, 2.4);
      tArmLx = THREE.MathUtils.lerp(1.15, -1.35, e);
      tArmRx = THREE.MathUtils.lerp(1.15, -1.35, e);
      tArmLz = THREE.MathUtils.lerp(0.95, 0.25, e);
      tArmRz = THREE.MathUtils.lerp(-0.95, -0.25, e);
      tLean = THREE.MathUtils.lerp(-0.26, 0.38, e);
      lungeZ = THREE.MathUtils.lerp(-0.16, 0.28, e);
      if (boss) {
        tArmRx = THREE.MathUtils.lerp(2.0, -1.15, e);
        tArmRz = THREE.MathUtils.lerp(-0.55, 0.25, e);
        tTwist = 0.45 * e;
      }
    } else {
      const k = THREE.MathUtils.clamp((attack - 0.62) / 0.38, 0, 1);
      const e = 1 - Math.pow(1 - k, 2);
      tArmLx = THREE.MathUtils.lerp(-1.35, 0.12, e);
      tArmRx = THREE.MathUtils.lerp(-1.35, 0.12, e);
      tArmLz = THREE.MathUtils.lerp(0.25, 0.22, e);
      tArmRz = THREE.MathUtils.lerp(-0.25, -0.22, e);
      tLean = THREE.MathUtils.lerp(0.38, 0, e);
      lungeZ = THREE.MathUtils.lerp(0.28, 0, e);
      if (boss) {
        tArmRx = THREE.MathUtils.lerp(-1.15, 0.12, e);
        tArmRz = THREE.MathUtils.lerp(0.25, -0.22, e);
        tTwist = 0.45 * (1 - e);
      }
    }
  }

  // Damage recoil
  if (hit > 0) {
    tLean -= 0.32 * hit;
    tTwist += 0.18 * hit * Math.sin(time * 40);
  }

  const rate = hit > 0.05 ? 26 : attack >= 0 ? 20 : 10;
  anim.armLx = damp(anim.armLx, tArmLx, rate, dt);
  anim.armRx = damp(anim.armRx, tArmRx, rate, dt);
  anim.armLz = damp(anim.armLz, tArmLz, rate, dt);
  anim.armRz = damp(anim.armRz, tArmRz, rate, dt);
  anim.lean = damp(anim.lean, tLean, rate, dt);
  anim.twist = damp(anim.twist, tTwist, rate, dt);

  parts.armL.rotation.set(anim.armLx, 0, anim.armLz);
  parts.armR.rotation.set(anim.armRx, 0, anim.armRz);
  model.visual.rotation.x = anim.lean;
  model.visual.rotation.y = anim.twist;
  model.visual.rotation.z = Math.sin(time * 1.3 + model.time) * 0.025;

  // Gentle bob plus hover lean
  model.visual.position.y = baseY + bob + lungeZ * 0.35;
  model.visual.position.z = lungeZ * 0.9;

  // Spawn rise: scale from 0.2 to 1 with overshoot handled by caller's spawn 0..1
  let scaleMul = 1;
  if (spawn < 1) {
    const s = THREE.MathUtils.clamp(spawn, 0.001, 1);
    scaleMul = 0.25 + 0.75 * (1 - Math.pow(1 - s, 3));
  }
  if (dead > 0) {
    const d = THREE.MathUtils.clamp(dead, 0, 1);
    scaleMul *= Math.max(0.001, 1 - d * d);
    model.visual.rotation.x += d * 0.9;
    model.visual.position.y += d * 0.5;
  }
  model.visual.scale.copy(model.baseScale).multiplyScalar(scaleMul);

  // Face and core pulse
  const pulse = 0.72 + Math.sin(time * 4.0 + model.time) * 0.28;
  parts.coreGlow.material.opacity = 0.42 + pulse * 0.28;
  parts.faceGlow.material.opacity = 0.32 + pulse * 0.22;
  parts.core.rotation.y = time * 1.4;
  parts.core.scale.y = 1.3 + Math.sin(time * 3.1 + model.time) * 0.13;

  if (parts.orbit) {
    parts.orbit.rotation.y = time * 1.15 + model.time;
    parts.orbit.rotation.x = Math.sin(time * 0.7) * 0.25;
    parts.orbit.position.y = 0.95 + Math.sin(time * 1.7) * 0.12;
  }
  if (parts.aura) {
    parts.aura.rotation.z = time * 0.25;
    parts.aura.material.opacity = 0.24 + Math.sin(time * 2.2) * 0.09 + (attack >= 0 ? 0.14 : 0);
    const as = 2.15 + Math.sin(time * 2.2) * 0.07 + (attack >= 0.35 && attack < 0.62 ? 0.18 : 0);
    parts.aura.scale.setScalar(as);
  }

  // Hit rim flash
  if (hit > 0.01) {
    for (const m of model.mats) {
      const rim = m.userData.rim;
      if (!rim) continue;
      if (!m.userData._origRim) m.userData._origRim = m.userData.baseRimColor.clone();
      rim.uRimColor.value.copy(m.userData._origRim).lerp(HIT_COLOR, Math.min(1, hit * 1.4));
    }
  } else if (model._flashing) {
    for (const m of model.mats) {
      const rim = m.userData.rim;
      if (rim && m.userData._origRim) rim.uRimColor.value.copy(m.userData._origRim);
    }
  }
  model._flashing = hit > 0.01;
}

const HIT_COLOR = new THREE.Color(0xffffff);

/** Dispose per-instance materials/textures. Geometries are small and left to GC. */
export function disposeEnemyModel(model) {
  for (const m of model.mats) {
    m.dispose?.();
  }
  if (model.bar) {
    model.bar.tex.dispose();
    model.bar.sprite.material.dispose();
  }
  model.group.traverse((o) => {
    if (o.isMesh && o.material && !model.mats.includes(o.material) && o.material.dispose) {
      // outline material is shared and intentionally not disposed
      if (o.material.isMeshBasicMaterial && o.material.color && o.material.color.getHex() === 0x140c25) return;
      if (o !== model.bar?.sprite) o.material.dispose?.();
    }
  });
}
