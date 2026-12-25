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
    barY: 2.95,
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
    barY: 3.3,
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
    barY: 3.7,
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

/** Per-kind palette and silhouette. All rigs share one humanoid skeleton. */
export const KIND_STYLE = {
  grunt: {
    cloak: 0x35215f,
    cloakDeep: 0x21133e,
    armor: 0x5a3f96,
    trim: 0x8a66c9,
    mask: 0xf1dfc6,
    accent: 0xff4f9a,
    hair: 0xff6cb8,
    scale: new THREE.Vector3(1, 1, 1),
    blobRadius: 0.62,
    auraOpacity: 0.12,
    hand: 'claws',
    hairLength: 1,
  },
  stalker: {
    cloak: 0x20265d,
    cloakDeep: 0x14173d,
    armor: 0x36458a,
    trim: 0x5874cc,
    mask: 0xd9d3ee,
    accent: 0xff5478,
    hair: 0x7b95ff,
    scale: new THREE.Vector3(0.8, 1.13, 0.8),
    blobRadius: 0.5,
    auraOpacity: 0.15,
    hand: 'blades',
    hairLength: 1.32,
  },
  brute: {
    cloak: 0x36204e,
    cloakDeep: 0x1a0f31,
    armor: 0x7c4e8f,
    trim: 0xc08a4a,
    mask: 0xeed5b5,
    accent: 0xff7a4d,
    hair: 0xffb45c,
    scale: new THREE.Vector3(1.28, 1.23, 1.2),
    blobRadius: 0.95,
    auraOpacity: 0.16,
    hand: 'fists',
    hairLength: 0.82,
  },
  boss: {
    cloak: 0x241750,
    cloakDeep: 0x100b27,
    armor: 0x7a58b4,
    trim: 0xe0b86a,
    mask: 0xf5e7cf,
    accent: 0xff3d8a,
    hair: 0xff7bc0,
    scale: new THREE.Vector3(2.05, 2.05, 2.05),
    blobRadius: 1.34,
    auraOpacity: 0.22,
    hand: 'claws',
    hairLength: 1.18,
  },
};

function addCurvedHorn(parent, mat, side, cfg = {}) {
  const { x = 0.2, y = 0.18, z = 0.02, len = 0.38, radius = 0.075, spread = 0.55, sweep = -0.18, curve = 0.35 } = cfg;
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

/**
 * Spiky energy hair: a fan of emissive cones swept up and back from the crown.
 * Returned group animates as one unit; spikes are scaled in animateEnemyModel.
 */
function addSpikyHair(parent, mat, kind, length = 1) {
  const group = new THREE.Group();
  group.position.set(0, 0.15, -0.04);
  const defs =
    kind === 'brute'
      ? [
          { x: 0, y: 0.2, z: -0.05, h: 0.5, r: 0.13, rx: -0.12, rz: 0 },
          { x: -0.15, y: 0.15, z: -0.02, h: 0.42, r: 0.11, rx: -0.2, rz: 0.44 },
          { x: 0.15, y: 0.15, z: -0.02, h: 0.42, r: 0.11, rx: -0.2, rz: -0.44 },
          { x: 0, y: 0.12, z: -0.2, h: 0.46, r: 0.115, rx: -0.85, rz: 0 },
          { x: -0.2, y: 0.06, z: -0.14, h: 0.36, r: 0.095, rx: -0.62, rz: 0.72 },
          { x: 0.2, y: 0.06, z: -0.14, h: 0.36, r: 0.095, rx: -0.62, rz: -0.72 },
        ]
      : kind === 'stalker'
        ? [
            { x: 0, y: 0.2, z: -0.06, h: 0.62, r: 0.085, rx: -0.34, rz: 0 },
            { x: -0.13, y: 0.17, z: -0.04, h: 0.56, r: 0.078, rx: -0.34, rz: 0.34 },
            { x: 0.13, y: 0.17, z: -0.04, h: 0.56, r: 0.078, rx: -0.34, rz: -0.34 },
            { x: -0.22, y: 0.08, z: -0.1, h: 0.46, r: 0.07, rx: -0.72, rz: 0.7 },
            { x: 0.22, y: 0.08, z: -0.1, h: 0.46, r: 0.07, rx: -0.72, rz: -0.7 },
            { x: 0, y: 0.1, z: -0.2, h: 0.58, r: 0.08, rx: -1.02, rz: 0 },
            { x: -0.12, y: 0.04, z: -0.22, h: 0.42, r: 0.065, rx: -1.15, rz: 0.38 },
            { x: 0.12, y: 0.04, z: -0.22, h: 0.42, r: 0.065, rx: -1.15, rz: -0.38 },
          ]
        : kind === 'boss'
          ? [
              { x: 0, y: 0.22, z: -0.06, h: 0.66, r: 0.1, rx: -0.18, rz: 0 },
              { x: -0.14, y: 0.18, z: -0.04, h: 0.58, r: 0.09, rx: -0.24, rz: 0.36 },
              { x: 0.14, y: 0.18, z: -0.04, h: 0.58, r: 0.09, rx: -0.24, rz: -0.36 },
              { x: -0.23, y: 0.09, z: -0.1, h: 0.5, r: 0.082, rx: -0.62, rz: 0.74 },
              { x: 0.23, y: 0.09, z: -0.1, h: 0.5, r: 0.082, rx: -0.62, rz: -0.74 },
              { x: 0, y: 0.12, z: -0.22, h: 0.62, r: 0.09, rx: -0.98, rz: 0 },
              { x: -0.13, y: 0.05, z: -0.22, h: 0.46, r: 0.075, rx: -1.1, rz: 0.4 },
              { x: 0.13, y: 0.05, z: -0.22, h: 0.46, r: 0.075, rx: -1.1, rz: -0.4 },
            ]
          : [
              { x: 0, y: 0.2, z: -0.05, h: 0.55, r: 0.095, rx: -0.16, rz: 0 },
              { x: -0.14, y: 0.17, z: -0.03, h: 0.46, r: 0.084, rx: -0.2, rz: 0.4 },
              { x: 0.14, y: 0.17, z: -0.03, h: 0.46, r: 0.084, rx: -0.2, rz: -0.4 },
              { x: -0.22, y: 0.08, z: -0.1, h: 0.4, r: 0.076, rx: -0.58, rz: 0.78 },
              { x: 0.22, y: 0.08, z: -0.1, h: 0.4, r: 0.076, rx: -0.58, rz: -0.78 },
              { x: 0, y: 0.12, z: -0.22, h: 0.48, r: 0.08, rx: -1.0, rz: 0 },
              { x: -0.12, y: 0.05, z: -0.22, h: 0.36, r: 0.068, rx: -1.12, rz: 0.38 },
              { x: 0.12, y: 0.05, z: -0.22, h: 0.36, r: 0.068, rx: -1.12, rz: -0.38 },
            ];

  const spikes = [];
  for (const d of defs) {
    const h = d.h * length;
    const geo = new THREE.ConeGeometry(d.r, h, 5);
    geo.translate(0, h / 2, 0);
    const spike = new THREE.Mesh(geo, mat);
    spike.position.set(d.x, d.y, d.z);
    spike.rotation.set(d.rx, 0, d.rz);
    spike.castShadow = false;
    spike.receiveShadow = false;
    group.add(spike);
    spikes.push(spike);
  }
  parent.add(group);
  return { group, spikes };
}

function addArm(parent, side, style, mats, kind) {
  const { giMat, giDeepMat, armorMat, boneMat, trimMat, accentMat, goldMat } = mats;
  const pivot = new THREE.Group();
  const shoulderX = kind === 'brute' ? 0.49 : 0.44;
  pivot.position.set(shoulderX * side, 1.6, 0.02);

  // Pauldron
  const pauldron = new THREE.Mesh(
    new THREE.SphereGeometry(kind === 'brute' || kind === 'boss' ? 0.22 : 0.17, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62),
    kind === 'brute' || kind === 'boss' ? armorMat : trimMat,
  );
  pauldron.scale.set(kind === 'brute' ? 1.25 : 1.05, 0.78, 1.1);
  pauldron.position.y = 0.04;
  pauldron.rotation.z = -0.25 * side;
  addOutline(pauldron, 1.07);
  pivot.add(pauldron);

  const upper = new THREE.Mesh(
    new THREE.CapsuleGeometry(kind === 'brute' ? 0.145 : 0.11, 0.22, 4, 8),
    giMat,
  );
  upper.position.y = -0.2;
  addOutline(upper, 1.07);
  pivot.add(upper);

  const elbow = new THREE.Mesh(new THREE.SphereGeometry(kind === 'brute' ? 0.15 : 0.115, 10, 8), armorMat);
  elbow.position.set(0, -0.38, 0.015);
  addOutline(elbow, 1.06);
  pivot.add(elbow);

  const forearm = new THREE.Mesh(
    new THREE.CapsuleGeometry(kind === 'brute' ? 0.14 : 0.1, 0.22, 4, 8),
    giDeepMat,
  );
  forearm.position.y = -0.54;
  addOutline(forearm, 1.07);
  pivot.add(forearm);

  const bracer = new THREE.Mesh(
    new THREE.CylinderGeometry(kind === 'brute' ? 0.155 : 0.115, kind === 'brute' ? 0.165 : 0.12, 0.12, 8),
    kind === 'boss' || kind === 'brute' ? goldMat : trimMat,
  );
  bracer.position.y = -0.5;
  pivot.add(bracer);

  const handR = kind === 'brute' ? 0.185 : kind === 'boss' ? 0.145 : 0.125;
  const hand = new THREE.Mesh(new THREE.SphereGeometry(handR, 10, 8), boneMat);
  hand.position.set(0, -0.72, 0.06);
  hand.scale.set(1, 0.95, 1.08);
  addOutline(hand, 1.07);
  pivot.add(hand);

  if (style.hand === 'blades') {
    // Twin rift sickles folded forward from the forearm
    for (let i = 0; i < 2; i++) {
      const blade = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.78, 4), accentMat);
      blade.position.set((i - 0.5) * 0.11, -0.62, 0.43 - i * 0.12);
      blade.rotation.x = Math.PI / 2 - 0.32 + i * 0.2;
      blade.rotation.z = 0.1 * side;
      blade.scale.set(0.72, 1, 0.5);
      addOutline(blade, 1.08);
      pivot.add(blade);
    }
  } else if (style.hand === 'fists') {
    for (let i = -1; i <= 1; i++) {
      const knuckle = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.2, 5), boneMat);
      knuckle.position.set(i * 0.11, -0.72, 0.23);
      knuckle.rotation.x = Math.PI / 2;
      pivot.add(knuckle);
    }
  } else {
    const fingerLen = kind === 'boss' ? 0.3 : 0.22;
    for (let i = -1; i <= 1; i++) {
      const finger = new THREE.Mesh(new THREE.ConeGeometry(kind === 'boss' ? 0.045 : 0.038, fingerLen, 5), boneMat);
      finger.position.set(i * 0.075, -0.8, 0.15);
      finger.rotation.x = 0.95 + Math.abs(i) * 0.15;
      finger.rotation.z = -i * 0.2;
      addOutline(finger, 1.08);
      pivot.add(finger);
    }
  }

  if (kind === 'boss') {
    for (let k = 0; k < 2; k++) {
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.38, 5), trimMat);
      sp.position.set((0.16 + k * 0.1) * side, 0.2 + k * 0.06, -0.05);
      sp.rotation.z = -(0.45 + k * 0.28) * side;
      addOutline(sp, 1.08);
      pivot.add(sp);
    }
  }

  parent.add(pivot);
  return pivot;
}

function addBossScythe(armR, mats) {
  const { goldMat } = mats;
  const scythe = new THREE.Group();
  scythe.position.set(0.04, -0.68, 0.08);
  scythe.rotation.set(0.1, 0, -0.1);

  const poleMat = toon(0x2a1b4f, { rim: 0xff3d8a, rimStrength: 0.55, ramp: RAMPS.three, flatShading: true });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, 2.7, 6), poleMat);
  pole.position.y = 0.78;
  addOutline(pole, 1.08);
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.5, 6), goldMat);
  grip.position.y = 0.08;
  const butt = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.32, 5), goldMat);
  butt.position.y = -0.72;
  butt.rotation.x = Math.PI;
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), goldMat);
  finial.position.y = 2.12;
  finial.scale.set(1, 1.2, 1);
  addOutline(finial, 1.08);

  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(0.02, 2.08);
  bladeShape.quadraticCurveTo(0.36, 2.32, 0.8, 2.12);
  bladeShape.quadraticCurveTo(1.16, 1.92, 1.32, 1.38);
  bladeShape.quadraticCurveTo(1.06, 1.8, 0.74, 1.9);
  bladeShape.quadraticCurveTo(0.42, 2.02, 0.1, 1.86);
  bladeShape.closePath();
  const sbGeo = new THREE.ExtrudeGeometry(bladeShape, { depth: 0.11, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 1, steps: 1 });
  sbGeo.translate(0, 0, -0.055);
  const bladeMat = toon(0xff79b5, {
    emissive: 0xff2f86,
    emissiveIntensity: 1.05,
    rim: 0xffffff,
    rimStrength: 0.9,
    rimPower: 1.8,
    ramp: RAMPS.vivid,
  });
  const blade = new THREE.Mesh(sbGeo, bladeMat);
  addOutline(blade, 1.035);
  const bladeGlow = makeGlowSprite(0xff3d8a, 1.5, 0.5);
  bladeGlow.position.set(0.78, 1.94, 0);
  scythe.add(pole, grip, butt, finial, blade, bladeGlow);
  armR.add(scythe);
  return { scythe, bladeMat, bladeGlow, poleMat };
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

  const giMat = track(
    toon(style.cloak, {
      rim: style.accent,
      rimStrength: type === 'boss' ? 0.7 : 0.55,
      rimPower: 2.0,
      ramp: RAMPS.three,
      flatShading: true,
      side: THREE.DoubleSide,
    }),
  );
  const giDeepMat = track(
    toon(style.cloakDeep, {
      rim: style.accent,
      rimStrength: 0.42,
      rimPower: 2.1,
      ramp: RAMPS.soft,
      flatShading: true,
      side: THREE.DoubleSide,
    }),
  );
  const armorMat = track(
    toon(style.armor, {
      rim: style.accent,
      rimStrength: 0.6,
      rimPower: 2.0,
      ramp: RAMPS.three,
      flatShading: true,
    }),
  );
  const trimMat = track(toon(style.trim, { rim: style.accent, rimStrength: 0.55, ramp: RAMPS.three, flatShading: true }));
  const boneMat = track(toon(style.mask, { rim: 0xffc4a8, rimStrength: 0.5, ramp: RAMPS.three }));
  const accentMat = track(
    toon(style.accent, {
      emissive: style.accent,
      emissiveIntensity: 0.6,
      rim: 0xffe3f2,
      rimStrength: 0.7,
      ramp: RAMPS.vivid,
    }),
  );
  const goldMat = track(toon(0xffc25a, { rim: 0xfff0c0, rimStrength: 0.6, ramp: RAMPS.vivid }));
  const hairMat = track(
    toon(style.hair, {
      emissive: style.hair,
      emissiveIntensity: 1.15,
      rim: 0xffffff,
      rimStrength: 0.8,
      rimPower: 1.8,
      ramp: RAMPS.vivid,
    }),
  );
  const coreMat = unlit(style.accent, { toneMapped: false });
  const eyeMat = unlit(style.accent, { toneMapped: false });
  const eyeWhiteMat = unlit(0xffe3ee, { toneMapped: false });

  const mset = { giMat, giDeepMat, armorMat, trimMat, boneMat, accentMat, goldMat, hairMat };

  /* ---------------- legs ---------------- */
  const buildLeg = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(0.19 * side, 0.86, 0);
    const thighRadius = type === 'brute' ? 0.16 : type === 'stalker' ? 0.115 : 0.135;
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(thighRadius, 0.3, 4, 8), giMat);
    thigh.position.y = -0.2;
    addOutline(thigh, 1.07);
    const shinRadius = type === 'brute' ? 0.14 : type === 'stalker' ? 0.095 : 0.115;
    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(shinRadius, 0.3, 4, 8), giDeepMat);
    shin.position.set(0, -0.56, 0.015);
    addOutline(shin, 1.07);
    const knee = new THREE.Mesh(new THREE.SphereGeometry(shinRadius * 1.2, 10, 8), armorMat);
    knee.position.set(0, -0.4, 0.05);
    knee.scale.set(1, 0.9, 1.05);
    addOutline(knee, 1.06);
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), trimMat);
    foot.position.set(0, -0.79, 0.075);
    foot.scale.set(1, 0.6, 1.5);
    addOutline(foot, 1.07);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(shinRadius * 1.12, 0.035, 6, 14), trimMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.set(0, -0.68, 0.015);
    pivot.add(thigh, knee, shin, cuff, foot);
    visual.add(pivot);
    return pivot;
  };
  const legL = buildLeg(-1);
  const legR = buildLeg(1);

  /* ---------------- torso ---------------- */
  const torso = new THREE.Group();
  torso.position.y = 0.98;
  visual.add(torso);

  const skirtH = type === 'boss' ? 0.56 : type === 'brute' ? 0.46 : 0.4;
  const skirt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.31, type === 'brute' || type === 'boss' ? 0.52 : 0.45, skirtH, 12, 1, true),
    giDeepMat,
  );
  skirt.position.y = 0.02;
  addOutline(skirt, 1.05);
  torso.add(skirt);

  const hipBelt = new THREE.Mesh(new THREE.TorusGeometry(0.325, 0.06, 7, 20), type === 'boss' || type === 'brute' ? goldMat : trimMat);
  hipBelt.rotation.x = Math.PI / 2;
  hipBelt.position.y = 0.08;
  torso.add(hipBelt);

  const bodyRadius = type === 'brute' ? 0.4 : type === 'boss' ? 0.36 : type === 'stalker' ? 0.29 : 0.33;
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(bodyRadius, 0.4, 6, 12), giMat);
  body.position.y = 0.38;
  body.scale.set(1, 1, 0.82);
  addOutline(body, 1.045);
  torso.add(body);

  const chest = new THREE.Mesh(
    new THREE.SphereGeometry(bodyRadius * 1.02, 14, 9, 0, Math.PI * 2, 0, Math.PI * 0.78),
    type === 'boss' || type === 'brute' || type === 'stalker' ? armorMat : trimMat,
  );
  chest.position.set(0, 0.46, 0.1);
  chest.scale.set(1.04, 0.8, 0.68);
  addOutline(chest, 1.05);
  torso.add(chest);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(bodyRadius * 0.72, 0.045, 6, 18), type === 'boss' ? goldMat : trimMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.68;
  torso.add(collar);

  // Glowing chest core
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.105, 0), coreMat);
  core.scale.set(0.82, 1.3, 0.5);
  core.position.set(0, 0.46, bodyRadius * 0.84 + 0.06);
  torso.add(core);
  const coreGlow = makeGlowSprite(style.accent, type === 'boss' ? 1.25 : 0.68, 0.6);
  coreGlow.position.copy(core.position);
  torso.add(coreGlow);

  /* ---------------- shoulders / mantle ---------------- */
  if (type === 'brute') {
    const mantle = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.55, 0.3, 10, 1, true), armorMat);
    mantle.position.y = 0.65;
    addOutline(mantle, 1.045);
    torso.add(mantle);
  } else if (type === 'boss') {
    const mantle = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.66, 0.32, 12, 1, true), armorMat);
    mantle.position.y = 0.66;
    addOutline(mantle, 1.045);
    torso.add(mantle);
    const gorget = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.05, 6, 18, Math.PI), goldMat);
    gorget.rotation.set(Math.PI / 2 - 0.25, 0, Math.PI);
    gorget.position.set(0, 0.66, 0.2);
    torso.add(gorget);
  }

  /* ---------------- head ---------------- */
  const head = new THREE.Group();
  head.position.y = 1.98;
  visual.add(head);

  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.305, 14, 10), giDeepMat);
  hood.position.set(0, 0.03, -0.055);
  hood.scale.set(1.04, 1.08, 1);
  addOutline(hood, 1.055);
  head.add(hood);

  const mask = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), boneMat);
  mask.position.set(0, 0, 0.13);
  mask.scale.set(0.9 * (type === 'brute' ? 1.08 : 1), 1.06, 0.55);
  addOutline(mask, 1.06);
  head.add(mask);

  const sigil = new THREE.Mesh(new THREE.OctahedronGeometry(0.056, 0), accentMat);
  sigil.scale.set(0.82, 1.28, 0.38);
  sigil.position.set(0, 0.135, 0.275);
  head.add(sigil);

  const noseRidge = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.15, 4), boneMat);
  noseRidge.position.set(0, -0.01, 0.3);
  noseRidge.rotation.x = 0.25;
  head.add(noseRidge);

  const eyePositions =
    type === 'boss'
      ? [
          [-0.085, 0.035, 0.272, 1.45, 0.52, 0.36, 0.26],
          [0.085, 0.035, 0.272, 1.45, 0.52, 0.36, -0.26],
          [-0.135, 0.095, 0.25, 0.68, 0.34, 0.28, 0.38],
          [0.135, 0.095, 0.25, 0.68, 0.34, 0.28, -0.38],
        ]
      : type === 'stalker'
        ? [
            [-0.076, 0.02, 0.278, 1.32, 0.48, 0.34, 0.22],
            [0.076, 0.02, 0.278, 1.32, 0.48, 0.34, -0.22],
            [0, 0.095, 0.265, 0.5, 0.76, 0.3, 0],
          ]
        : [
            [-0.08, 0.025, 0.278, 1.45, 0.52, 0.34, 0.22],
            [0.08, 0.025, 0.278, 1.45, 0.52, 0.34, -0.22],
          ];
  const eyesGeo = new THREE.SphereGeometry(0.05, 8, 6);
  for (const [x, y, z, sx, sy, sz, rz] of eyePositions) {
    const eye = new THREE.Mesh(eyesGeo, eyeMat);
    eye.position.set(x, y, z);
    eye.scale.set(sx, sy, sz);
    eye.rotation.z = rz;
    head.add(eye);
    const pip = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 4), eyeWhiteMat);
    pip.position.set(x, y, z + 0.016);
    pip.scale.set(1.2, 0.9, 0.4);
    head.add(pip);
  }
  const faceGlow = makeGlowSprite(style.accent, type === 'boss' ? 1.9 : 0.8, 0.45);
  faceGlow.position.set(0, 0.03, 0.32);
  head.add(faceGlow);

  // Horns / crown
  if (type === 'grunt') {
    for (const side of [-1, 1]) {
      addCurvedHorn(head, trimMat, side, { x: 0.2, y: 0.18, z: -0.01, len: 0.32, radius: 0.07, spread: 0.55, sweep: -0.18, curve: 0.32 });
    }
  } else if (type === 'stalker') {
    for (const side of [-1, 1]) {
      addCurvedHorn(head, giDeepMat, side, { x: 0.19, y: 0.15, z: -0.03, len: 0.5, radius: 0.065, spread: 0.68, sweep: -0.32, curve: 0.58 });
    }
  } else if (type === 'brute') {
    for (const side of [-1, 1]) {
      addCurvedHorn(head, trimMat, side, { x: 0.23, y: 0.14, z: -0.01, len: 0.44, radius: 0.11, spread: 0.92, sweep: -0.1, curve: 0.68 });
      addCurvedHorn(head, armorMat, side, { x: 0.29, y: 0.02, z: -0.04, len: 0.26, radius: 0.06, spread: 1.1, sweep: 0.2, curve: 0.3 });
    }
  } else if (type === 'boss') {
    for (const side of [-1, 1]) {
      addCurvedHorn(head, goldMat, side, { x: 0.24, y: 0.16, z: -0.02, len: 0.62, radius: 0.085, spread: 0.62, sweep: -0.18, curve: 0.62 });
      addCurvedHorn(head, trimMat, side, { x: 0.29, y: 0.02, z: -0.05, len: 0.38, radius: 0.058, spread: 0.98, sweep: 0.1, curve: 0.42 });
    }
    const circlet = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.055, 7, 20), goldMat);
    circlet.rotation.x = Math.PI / 2 - 0.14;
    circlet.position.set(0, 0.2, 0);
    addOutline(circlet, 1.07);
    head.add(circlet);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.26 + (i % 2) * 0.1, 5), goldMat);
      spike.position.set(Math.cos(a) * 0.29, 0.34 + (i % 2) * 0.04, Math.sin(a) * 0.29);
      spike.rotation.z = -Math.cos(a) * 0.18;
      spike.rotation.x = Math.sin(a) * 0.18;
      addOutline(spike, 1.08);
      head.add(spike);
      if (i % 2 === 0) {
        const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.05, 0), accentMat);
        gem.position.set(Math.cos(a) * 0.31, 0.3, Math.sin(a) * 0.31 + 0.04);
        head.add(gem);
      }
    }
  }

  const hair = addSpikyHair(head, hairMat, type, style.hairLength);

  /* ---------------- arms ---------------- */
  const armL = addArm(visual, -1, style, mset, type);
  const armR = addArm(visual, 1, style, mset, type);
  armL.rotation.set(0.14, 0, 0.26);
  armR.rotation.set(0.14, 0, -0.26);

  /* ---------------- boss scythe & orbiting shards ---------------- */
  let scythe = null;
  let bladeMat = null;
  let bladeGlow = null;
  let orbit = null;
  const shards = [];
  if (type === 'boss') {
    ({ scythe, bladeMat, bladeGlow } = addBossScythe(armR, mset));
    orbit = new THREE.Group();
    orbit.position.y = 1.32;
    for (let i = 0; i < 3; i++) {
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), accentMat);
      shard.scale.set(0.7, 1.55, 0.7);
      const a = (i / 3) * Math.PI * 2;
      shard.position.set(Math.cos(a) * 1.05, Math.sin(a * 2) * 0.15, Math.sin(a) * 1.05);
      addOutline(shard, 1.1);
      orbit.add(shard);
      shards.push(shard);
      const sg = makeGlowSprite(style.accent, 0.8, 0.42);
      sg.position.copy(shard.position);
      orbit.add(sg);
    }
    visual.add(orbit);
  }

  /* ---------------- glowing aura shell ---------------- */
  const auraColor = style.accent;
  const auraMat = new THREE.MeshBasicMaterial({
    color: auraColor,
    transparent: true,
    opacity: style.auraOpacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const auraInnerMat = auraMat.clone();
  const auraGeo = new THREE.CylinderGeometry(0.26, 0.95, 3.05, 12, 1, true);
  auraGeo.translate(0, 1.52, 0);
  const aura = new THREE.Mesh(auraGeo, auraMat);
  const auraInnerGeo = new THREE.CylinderGeometry(0.18, 0.6, 2.45, 10, 1, true);
  auraInnerGeo.translate(0, 1.24, 0);
  const auraInner = new THREE.Mesh(auraInnerGeo, auraInnerMat);
  aura.renderOrder = 3;
  auraInner.renderOrder = 3;
  aura.userData.noShadow = true;
  auraInner.userData.noShadow = true;
  auraInnerMat.opacity = style.auraOpacity * 1.7;
  const auraGroup = new THREE.Group();
  auraGroup.add(aura, auraInner);
  visual.add(auraGroup);

  /* ---------------- ground shadow & boss ring ---------------- */
  const blobMat = new THREE.MeshBasicMaterial({
    color: 0x0a0618,
    transparent: true,
    opacity: type === 'boss' ? 0.46 : 0.4,
    depthWrite: false,
  });
  const blob = new THREE.Mesh(new THREE.CircleGeometry(style.blobRadius, 26), blobMat);
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = 0.026;
  blob.renderOrder = 1;
  blob.userData.noShadow = true;
  group.add(blob);

  let auraRing = null;
  let auraRingMat = null;
  if (type === 'boss') {
    auraRingMat = new THREE.MeshBasicMaterial({
      color: style.accent,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    auraRing = new THREE.Mesh(new THREE.RingGeometry(1.18, 1.34, 64), auraRingMat);
    auraRing.rotation.x = -Math.PI / 2;
    auraRing.position.y = 0.055;
    auraRing.renderOrder = 3;
    auraRing.userData.noShadow = true;
    group.add(auraRing);
  }

  setShadows(group, true, false);
  // Energy effects never cast or receive shadows.
  for (const o of [aura, auraInner, blob, auraRing]) {
    if (!o) continue;
    o.castShadow = false;
    o.receiveShadow = false;
  }
  for (const s of hair.spikes) {
    s.castShadow = false;
    s.receiveShadow = false;
  }
  for (const s of shards) {
    s.castShadow = false;
    s.receiveShadow = false;
  }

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
      torso,
      head,
      hairGroup: hair.group,
      hairSpikes: hair.spikes,
      hairMat,
      armL,
      armR,
      legL,
      legR,
      core,
      coreGlow,
      faceGlow,
      scythe,
      bladeMat,
      bladeGlow,
      orbit,
      shards,
      aura,
      auraInner,
      auraGroup,
      auraMat,
      auraInnerMat,
      auraRing,
      auraRingMat,
      blob,
      accentMat,
      eyeMat,
    },
    bar,
    baseScale,
    scaleRing: 1,
    time: Math.random() * 10,
    walkPhase: Math.random() * Math.PI * 2,
    auraBase: style.auraOpacity,
    auraBoost: 1,
    auraColor: new THREE.Color(style.accent),
    anim: {
      armLx: 0.14,
      armRx: 0.14,
      armLz: 0.26,
      armRz: -0.26,
      legL: 0,
      legR: 0,
      lean: 0,
      twist: 0,
    },
  };
}

/**
 * Re-tint a boss (or add) aura when it enters a new phase.
 * `strength` scales the additive shell opacity.
 */
export function setEnemyPhaseStyle(model, { color = null, strength = 1, hairColor = null, accentColor = null } = {}) {
  if (!model) return;
  const p = model.parts;
  model.auraBoost = strength;
  if (color !== null) {
    model.auraColor.set(color);
    p.auraMat.color.set(color);
    p.auraInnerMat.color.set(color);
    if (p.auraRingMat) p.auraRingMat.color.set(color);
    if (p.core) p.core.material.color.set(color);
    if (p.coreGlow) p.coreGlow.material.color.set(color);
    if (p.faceGlow) p.faceGlow.material.color.set(color);
  }
  if (accentColor !== null) {
    p.accentMat.color.set(accentColor);
    p.accentMat.emissive.set(accentColor);
    p.eyeMat.color.set(accentColor);
    if (p.bladeMat) {
      p.bladeMat.emissive.set(accentColor);
      p.bladeMat.color.set(accentColor);
    }
    if (p.bladeGlow) p.bladeGlow.material.color.set(accentColor);
    // Rims and wash follow the new phase hue
    for (const m of model.mats) {
      if (!m.userData.rim) continue;
      m.userData.baseRimColor.set(accentColor);
      m.userData.rim.uRimColor.value.set(accentColor);
    }
  }
  if (hairColor !== null) {
    p.hairMat.color.set(hairColor);
    p.hairMat.emissive.set(hairColor);
  }
}

/**
 * Per-enemy humanoid animation.
 * state: { attack: -1..1 progress or -1, hit: 0..1, dead: 0..1, spawn: 0..1, moving: 0..1, idle: 0..1 }
 */
export function animateEnemyModel(model, dt, time, state) {
  const { attack = -1, hit = 0, dead = 0, spawn = 1, moving = 0, idle = 1 } = state || {};
  const type = model.type;
  const anim = model.anim;
  const parts = model.parts;
  const boss = type === 'boss';

  let tArmLx = 0.14 + Math.sin(time * 1.6 + model.time) * 0.07;
  let tArmRx = 0.14 + Math.sin(time * 1.6 + model.time + 0.8) * 0.07;
  let tArmLz = type === 'brute' ? 0.34 : 0.26;
  let tArmRz = type === 'brute' ? -0.34 : -0.26;
  let tLean = 0;
  let tTwist = 0;
  let lungeZ = 0;
  let tLegL = 0;
  let tLegR = 0;
  let hop = 0;

  // Walk / stalk cycle
  if (moving > 0.1 && idle > 0.1 && attack < 0) {
    model.walkPhase += dt * (boss ? 5.6 : type === 'stalker' ? 11 : 8.4);
    const s = Math.sin(model.walkPhase);
    const c = Math.cos(model.walkPhase);
    const m = Math.min(1, moving);
    tLegL = s * 0.7 * m;
    tLegR = -s * 0.7 * m;
    tArmLx = 0.1 - s * 0.5 * m;
    tArmRx = 0.1 + s * 0.5 * m;
    tLean = 0.14 * m;
    hop = Math.abs(c) * 0.05 * m;
  } else if (!boss) {
    model.walkPhase += dt * 1.4;
  }

  // Attack telegraph & swing (0..0.35 windup, 0.35..0.62 strike, 0.62..1 recover)
  if (attack >= 0) {
    if (attack < 0.35) {
      const k = attack / 0.35;
      tArmLx = THREE.MathUtils.lerp(0.14, 1.1, k);
      tArmRx = THREE.MathUtils.lerp(0.14, 1.1, k);
      tArmLz = THREE.MathUtils.lerp(0.26, 0.98, k);
      tArmRz = THREE.MathUtils.lerp(-0.26, -0.98, k);
      tLean = -0.24 * k;
      tTwist = -0.12 * k;
      lungeZ = -0.15 * k;
      tLegL = 0.18 * k;
      tLegR = -0.18 * k;
      if (boss) {
        tArmRx = THREE.MathUtils.lerp(0.14, 2.05, k);
        tArmRz = THREE.MathUtils.lerp(-0.26, -0.5, k);
      }
    } else if (attack < 0.62) {
      const k = (attack - 0.35) / 0.27;
      const e = 1 - Math.pow(1 - k, 2.4);
      tArmLx = THREE.MathUtils.lerp(1.1, -1.35, e);
      tArmRx = THREE.MathUtils.lerp(1.1, -1.35, e);
      tArmLz = THREE.MathUtils.lerp(0.98, 0.24, e);
      tArmRz = THREE.MathUtils.lerp(-0.98, -0.24, e);
      tLean = THREE.MathUtils.lerp(-0.24, 0.36, e);
      lungeZ = THREE.MathUtils.lerp(-0.15, 0.24, e);
      tTwist = 0.2 * e;
      tLegL = -0.3 * e;
      tLegR = 0.34 * e;
      if (boss) {
        tArmRx = THREE.MathUtils.lerp(2.05, -1.15, e);
        tArmRz = THREE.MathUtils.lerp(-0.5, 0.22, e);
        tTwist = 0.42 * e;
      }
    } else {
      const k = THREE.MathUtils.clamp((attack - 0.62) / 0.38, 0, 1);
      const e = 1 - Math.pow(1 - k, 2);
      tArmLx = THREE.MathUtils.lerp(-1.35, 0.14, e);
      tArmRx = THREE.MathUtils.lerp(-1.35, 0.14, e);
      tArmLz = THREE.MathUtils.lerp(0.24, 0.26, e);
      tArmRz = THREE.MathUtils.lerp(-0.24, -0.26, e);
      tLean = THREE.MathUtils.lerp(0.36, 0, e);
      lungeZ = THREE.MathUtils.lerp(0.24, 0, e);
      tTwist = 0.2 * (1 - e);
      tLegL = -0.3 * (1 - e);
      tLegR = 0.34 * (1 - e);
      if (boss) {
        tArmRx = THREE.MathUtils.lerp(-1.15, 0.14, e);
        tArmRz = THREE.MathUtils.lerp(0.22, -0.26, e);
        tTwist = 0.42 * (1 - e);
      }
    }
  }

  // Damage recoil
  if (hit > 0) {
    tLean -= 0.3 * hit;
    tTwist += 0.16 * hit * Math.sin(time * 40);
  }

  const rate = hit > 0.05 ? 26 : attack >= 0 ? 20 : 10;
  anim.armLx = damp(anim.armLx, tArmLx, rate, dt);
  anim.armRx = damp(anim.armRx, tArmRx, rate, dt);
  anim.armLz = damp(anim.armLz, tArmLz, rate, dt);
  anim.armRz = damp(anim.armRz, tArmRz, rate, dt);
  anim.legL = damp(anim.legL, tLegL, rate, dt);
  anim.legR = damp(anim.legR, tLegR, rate, dt);
  anim.lean = damp(anim.lean, tLean, rate, dt);
  anim.twist = damp(anim.twist, tTwist, rate, dt);

  parts.armL.rotation.set(anim.armLx, 0, anim.armLz);
  parts.armR.rotation.set(anim.armRx, 0, anim.armRz);
  parts.legL.rotation.x = anim.legL;
  parts.legR.rotation.x = anim.legR;

  const hover = boss ? 0.12 : 0;
  const bob = Math.sin(time * (boss ? 1.6 : 2.0) + model.time) * (boss ? 0.06 : 0.018) * idle;
  model.visual.position.set(0, hover + bob + hop + lungeZ * 0.3, lungeZ * 0.9);
  model.visual.rotation.x = anim.lean;
  model.visual.rotation.y = anim.twist;
  model.visual.rotation.z = Math.sin(time * 1.3 + model.time) * 0.022 + Math.sin(model.walkPhase) * 0.018 * moving;

  // Torso counter-sway, head look
  parts.torso.rotation.y = Math.sin(model.walkPhase) * 0.08 * moving - anim.twist * 0.15;
  parts.torso.rotation.x = boss ? 0.02 + Math.sin(time * 1.4 + model.time) * 0.02 : 0;
  parts.head.rotation.y = -anim.twist * 0.25 + Math.sin(time * 0.9 + model.time) * 0.06;
  parts.head.rotation.x = -anim.lean * 0.25;

  // Spawn / death scale & fall
  let scaleMul = 1;
  if (spawn < 1) {
    const s = THREE.MathUtils.clamp(spawn, 0.001, 1);
    scaleMul = 0.2 + 0.8 * (1 - Math.pow(1 - s, 3));
  }
  if (dead > 0) {
    const d = THREE.MathUtils.clamp(dead, 0, 1);
    scaleMul *= Math.max(0.001, 1 - d * d);
    model.visual.rotation.x += d * 1.05;
    model.visual.position.y += d * 0.18;
  }
  model.visual.scale.copy(model.baseScale).multiplyScalar(scaleMul);

  // Glow cores
  const pulse = 0.72 + Math.sin(time * 4.0 + model.time) * 0.28;
  parts.coreGlow.material.opacity = 0.38 + pulse * 0.28;
  parts.faceGlow.material.opacity = 0.3 + pulse * 0.22;
  parts.core.rotation.y = time * 1.6;
  parts.core.scale.y = 1.3 + Math.sin(time * 3.1 + model.time) * 0.14;
  if (parts.blob) parts.blob.scale.setScalar(Math.max(0.05, scaleMul));

  // Energy hair flicker
  parts.hairMat.emissiveIntensity = 1.05 + Math.sin(time * 5.6 + model.time) * 0.22 + (attack >= 0 ? 0.35 : 0);
  for (let i = 0; i < parts.hairSpikes.length; i++) {
    const s = parts.hairSpikes[i];
    s.scale.y = 1 + Math.sin(time * (5.2 + i * 0.37) + model.time + i * 1.4) * 0.09 + (attack >= 0 ? 0.08 : 0);
  }
  parts.hairGroup.rotation.x = Math.sin(time * 2.2 + model.time) * 0.03 - anim.lean * 0.12;

  // Aura shell pulse
  const atkBoost = attack >= 0 ? 0.08 : 0;
  const auraBase = model.auraBase * model.auraBoost;
  parts.auraMat.opacity = Math.min(0.6, auraBase * (0.82 + Math.sin(time * 4.4 + model.time) * 0.22) + atkBoost);
  parts.auraInnerMat.opacity = Math.min(0.72, auraBase * 1.55 * (0.82 + Math.sin(time * 5.1 + model.time + 1) * 0.22) + atkBoost);
  const as = 1 + Math.sin(time * 3.8 + model.time) * 0.045 + (attack >= 0.35 && attack < 0.62 ? 0.12 : 0);
  parts.auraGroup.scale.set(as, 1 + Math.sin(time * 3.2 + model.time) * 0.03, as);
  parts.auraGroup.rotation.y = time * 0.45 + model.time;

  if (parts.orbit) {
    parts.orbit.rotation.y = time * 1.15 + model.time;
    parts.orbit.rotation.x = Math.sin(time * 0.7) * 0.22;
    parts.orbit.position.y = 1.32 + Math.sin(time * 1.7) * 0.1;
  }
  if (parts.auraRing) {
    parts.auraRing.rotation.z = time * 0.3;
    parts.auraRingMat.opacity = 0.24 + Math.sin(time * 2.2) * 0.08 + (attack >= 0 ? 0.12 : 0);
    const rs = (1 + Math.sin(time * 2.2) * 0.05 + (attack >= 0.35 && attack < 0.62 ? 0.1 : 0)) * model.scaleRing;
    parts.auraRing.scale.set(rs, rs, 1);
  }

  // Hit rim flash
  if (hit > 0.01) {
    for (const m of model.mats) {
      const rim = m.userData.rim;
      if (!rim) continue;
      if (!m.userData._origRim) m.userData._origRim = m.userData.baseRimColor.clone();
      rim.uRimColor.value.copy(m.userData.baseRimColor).lerp(HIT_COLOR, Math.min(1, hit * 1.4));
    }
  } else if (model._flashing) {
    for (const m of model.mats) {
      const rim = m.userData.rim;
      if (rim) rim.uRimColor.value.copy(m.userData.baseRimColor);
    }
  }
  model._flashing = hit > 0.01;
}

const HIT_COLOR = new THREE.Color(0xffffff);

/** Dispose per-instance materials/textures. */
export function disposeEnemyModel(model) {
  for (const m of model.mats) {
    m.dispose?.();
  }
  model.parts.auraMat.dispose?.();
  model.parts.auraInnerMat.dispose?.();
  model.parts.auraRingMat?.dispose?.();
  model.parts.blob.material.dispose?.();
  if (model.bar) {
    model.bar.tex.dispose();
    model.bar.sprite.material.dispose();
  }
  model.group.traverse((o) => {
    if (o.isMesh && o.material && !model.mats.includes(o.material) && o.material.dispose) {
      if (o.material.isMeshBasicMaterial && o.material.color && o.material.color.getHex() === 0x140c25) return;
      if (o.isSprite) return;
      o.material.dispose?.();
    }
  });
}
