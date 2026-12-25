import * as THREE from 'three';
import {
  PALETTE,
  RAMPS,
  toon,
  addOutline,
  setShadows,
  makeCanvasTexture,
  makeGlowSprite,
  unlit,
  damp,
} from './materials.js';

function drawCapeTexture(ctx, w, h) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#d84a58');
  g.addColorStop(0.55, '#c23a51');
  g.addColorStop(1, '#8f2749');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Woven bands
  for (let y = 0; y < h; y += 8) {
    ctx.fillStyle = y % 16 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.04)';
    ctx.fillRect(0, y, w, 2);
  }

  // Gold embroidered border
  ctx.strokeStyle = '#f6bf58';
  ctx.lineWidth = 9;
  ctx.strokeRect(11, 10, w - 22, h - 20);
  ctx.strokeStyle = 'rgba(255,236,180,0.75)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(22, 21, w - 44, h - 42);

  // Emblem — celestial compass
  const cx = w / 2;
  const cy = h * 0.36;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#f7c766';
  ctx.fillStyle = '#f7c766';
  ctx.lineWidth = 6;
  for (let i = 0; i < 8; i++) {
    ctx.save();
    ctx.rotate((i / 8) * Math.PI * 2);
    ctx.beginPath();
    ctx.moveTo(0, -48);
    ctx.lineTo(13, -15);
    ctx.lineTo(0, 0);
    ctx.lineTo(-13, -15);
    ctx.closePath();
    if (i % 2 === 0) ctx.fill();
    else ctx.stroke();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fillStyle = '#0f5868';
  ctx.fill();
  ctx.strokeStyle = '#ffe5a6';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fillStyle = '#8ffaff';
  ctx.fill();
  ctx.restore();

  // Flowing chevrons down the cloth
  ctx.strokeStyle = 'rgba(255, 205, 118, 0.55)';
  ctx.lineWidth = 4;
  for (let k = 0; k < 4; k++) {
    const y = h * 0.58 + k * 34;
    if (y > h - 44) break;
    ctx.beginPath();
    ctx.moveTo(cx - 52, y);
    ctx.quadraticCurveTo(cx, y + 22, cx + 52, y);
    ctx.stroke();
  }
  // Lower diamond accents
  for (const sx of [cx - 40, cx + 40]) {
    ctx.save();
    ctx.translate(sx, h - 48);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#f7c766';
    ctx.fillRect(-7, -7, 14, 14);
    ctx.restore();
  }
}

function makeBladeGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.105, 0);
  shape.lineTo(0.105, 0);
  shape.lineTo(0.135, 0.22);
  shape.lineTo(0.095, 1.12);
  shape.lineTo(0, 1.46);
  shape.lineTo(-0.095, 1.12);
  shape.lineTo(-0.135, 0.22);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.055, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1, steps: 1 });
  geo.translate(0, 0.2, -0.0275);
  return geo;
}

function makeWingGeometry(mirror = 1) {
  const s = new THREE.Shape();
  s.moveTo(0, -0.1);
  s.quadraticCurveTo(0.2, -0.08, 0.45, 0.08);
  s.quadraticCurveTo(0.66, 0.26, 0.86, 0.68);
  s.quadraticCurveTo(0.58, 0.52, 0.38, 0.4);
  s.quadraticCurveTo(0.3, 0.52, 0.16, 0.56);
  s.quadraticCurveTo(0.2, 0.38, 0.02, 0.2);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.025, bevelSegments: 1, steps: 1 });
  geo.translate(0, 0, -0.03);
  if (mirror < 0) {
    // Mirror across X and reverse the triangle winding so the normals (and
    // inverted-hull outline) still face outward on the left wing.
    geo.scale(-1, 1, 1);
    if (geo.index) {
      const idx = geo.index.array;
      for (let i = 0; i < idx.length; i += 3) {
        const tmp = idx[i + 1];
        idx[i + 1] = idx[i + 2];
        idx[i + 2] = tmp;
      }
      geo.index.needsUpdate = true;
    } else {
      for (const attr of Object.values(geo.attributes)) {
        const arr = attr.array;
        const n = attr.itemSize;
        for (let i = 0; i < attr.count; i += 3) {
          for (let k = 0; k < n; k++) {
            const a = (i + 1) * n + k;
            const b = (i + 2) * n + k;
            const tmp = arr[a];
            arr[a] = arr[b];
            arr[b] = tmp;
          }
        }
        attr.needsUpdate = true;
      }
    }
    geo.computeVertexNormals();
  }
  return geo;
}

function drawTabardTexture(ctx, w, h) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#f0b94f';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#0d5969';
  ctx.fillRect(8, 0, w - 16, h);
  ctx.fillStyle = '#f6d486';
  ctx.fillRect(8, 0, 4, h);
  ctx.fillRect(w - 12, 0, 4, h);
  // diamond emblem
  ctx.save();
  ctx.translate(w / 2, h * 0.32);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#f8c35c';
  ctx.fillRect(-15, -15, 30, 30);
  ctx.fillStyle = '#8ffaff';
  ctx.fillRect(-7, -7, 14, 14);
  ctx.restore();
  ctx.fillStyle = '#f6c96e';
  ctx.beginPath();
  ctx.moveTo(w / 2, h * 0.56);
  ctx.lineTo(w - 24, h * 0.72);
  ctx.lineTo(w / 2, h * 0.92);
  ctx.lineTo(24, h * 0.72);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c64b52';
  ctx.beginPath();
  ctx.moveTo(w / 2, h * 0.63);
  ctx.lineTo(w - 44, h * 0.73);
  ctx.lineTo(w / 2, h * 0.84);
  ctx.lineTo(44, h * 0.73);
  ctx.closePath();
  ctx.fill();
}

export function createHero() {
  const root = new THREE.Group();
  const visual = new THREE.Group();
  root.add(visual);
  root.scale.setScalar(0.93);

  const mats = [];
  const track = (m) => {
    mats.push(m);
    return m;
  };

  const teal = track(toon(0x116a7a, { rim: 0x84f6ff, rimStrength: 0.55, ramp: RAMPS.three }));
  const tealDeep = track(toon(0x0a4055, { rim: 0x67dff2, rimStrength: 0.45, ramp: RAMPS.three }));
  const armor = track(toon(0xf4e2bd, { rim: 0xffcfa0, rimStrength: 0.5, ramp: RAMPS.three }));
  const armorShade = track(toon(0xd5bd97, { rim: 0xffc592, rimStrength: 0.4, ramp: RAMPS.three }));
  const gold = track(toon(0xffbe4d, { rim: 0xfff4c2, rimStrength: 0.58, rimPower: 2.2, ramp: RAMPS.vivid }));
  const goldDeep = track(toon(0xd98d35, { rim: 0xffd590, rimStrength: 0.5, ramp: RAMPS.vivid }));
  const leather = track(toon(0x4a2e46, { rim: 0xd797ff, rimStrength: 0.32, ramp: RAMPS.soft }));
  const coral = track(toon(0xd94b58, { rim: 0xffb396, rimStrength: 0.5, ramp: RAMPS.three }));
  const visorMat = track(toon(0x15152e, { rim: 0x6768b7, rimStrength: 0.35, ramp: RAMPS.dark }));
  const bladeMat = track(
    toon(0xd7f9ff, {
      emissive: 0x2bc9e6,
      emissiveIntensity: 0.55,
      rim: 0xffffff,
      rimStrength: 0.95,
      rimPower: 1.8,
      ramp: RAMPS.vivid,
    }),
  );
  const eyeMat = unlit(0xaefcff);
  const glowMat = new THREE.MeshBasicMaterial({ color: 0x7df9ff, toneMapped: false });

  /* ---------------- legs ---------------- */
  const makeLeg = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(0.215 * side, 0.92, 0);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.155, 0.4, 4, 10), tealDeep);
    thigh.position.y = -0.34;
    addOutline(thigh, 1.06);
    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.165, 12, 8), armor);
    knee.scale.set(1, 0.92, 1.08);
    knee.position.set(0, -0.58, 0.075);
    addOutline(knee, 1.07);
    const boot = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.17, 4, 10), leather);
    boot.rotation.x = Math.PI / 2;
    boot.position.set(0, -0.7, 0.085);
    addOutline(boot, 1.06);
    const toe = new THREE.Mesh(new THREE.SphereGeometry(0.165, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.62), gold);
    toe.scale.set(1, 0.72, 1.15);
    toe.position.set(0, -0.69, 0.23);
    const greave = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.16, 0.36, 10), armor);
    greave.position.set(0, -0.35, 0.035);
    addOutline(greave, 1.05);
    pivot.add(thigh, knee, boot, toe, greave);
    visual.add(pivot);
    return pivot;
  };
  const legL = makeLeg(-1);
  const legR = makeLeg(1);

  /* ---------------- torso & skirt ---------------- */
  const torso = new THREE.Group();
  visual.add(torso);

  // Layered fauld skirt with rippling hem
  const skirtGeo = new THREE.CylinderGeometry(0.43, 0.63, 0.6, 12, 2, true);
  {
    const pos = skirtGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const t = (0.3 - y) / 0.6;
      const ang = Math.atan2(z, x);
      const fold = 1 + Math.sin(ang * 6) * 0.055 * t;
      pos.setX(i, x * fold);
      pos.setZ(i, z * fold);
      // split front opening hint
      const frontness = Math.max(0, z / (Math.hypot(x, z) + 0.0001));
      if (t > 0.5) pos.setY(i, y - frontness * 0.05 + Math.abs(Math.sin(ang * 3)) * 0.025);
    }
    skirtGeo.computeVertexNormals();
  }
  const skirtMat = track(toon(0x0e586c, { rim: 0x7ef4ff, rimStrength: 0.46, ramp: RAMPS.three, side: THREE.DoubleSide }));
  const skirt = new THREE.Mesh(skirtGeo, skirtMat);
  skirt.position.y = 1.1;
  addOutline(skirt, 1.035);
  torso.add(skirt);

  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.618, 0.045, 6, 28), gold);
  hem.rotation.x = Math.PI / 2;
  hem.position.y = 0.81;
  torso.add(hem);

  // Main tunic body
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.405, 0.42, 6, 14), teal);
  body.position.y = 1.43;
  body.scale.set(1, 1, 0.84);
  addOutline(body, 1.038);
  torso.add(body);

  // Breastplate
  const plate = new THREE.Mesh(new THREE.SphereGeometry(0.405, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.8), armor);
  plate.position.set(0, 1.57, 0.13);
  plate.scale.set(1.03, 0.95, 0.72);
  addOutline(plate, 1.04);
  torso.add(plate);

  // Chest gem and gold trim
  const chestGemMat = track(toon(0x8ffaff, { emissive: 0x38e4ff, emissiveIntensity: 1.6, rim: 0xffffff, rimStrength: 1, ramp: RAMPS.vivid }));
  const chestGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.135, 0), chestGemMat);
  chestGem.scale.set(0.85, 1.25, 0.55);
  chestGem.position.set(0, 1.6, 0.435);
  torso.add(chestGem);
  const chestGemGlow = makeGlowSprite(0x6ff4ff, 0.85, 0.55);
  chestGemGlow.position.copy(chestGem.position);
  torso.add(chestGemGlow);

  const chestTrim = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 6, 20), gold);
  chestTrim.position.set(0, 1.6, 0.425);
  torso.add(chestTrim);

  // Belt
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.435, 0.075, 7, 26), goldDeep);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 1.15;
  belt.scale.set(1, 1, 0.9);
  torso.add(belt);
  const buckle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.07, 8), gold);
  buckle.rotation.x = Math.PI / 2;
  buckle.position.set(0, 1.15, 0.43);
  torso.add(buckle);

  // Tabard hanging from the belt
  const tabardTex = makeCanvasTexture(128, 256, drawTabardTexture, { anisotropy: 2 });
  const tabardMat = track(toon(0xffffff, { map: tabardTex, rim: 0xffd28a, rimStrength: 0.3, side: THREE.DoubleSide, ramp: RAMPS.soft }));
  const tabardGeo = new THREE.PlaneGeometry(0.34, 0.8, 2, 5);
  {
    const tp = tabardGeo.attributes.position;
    for (let i = 0; i < tp.count; i++) {
      const y = tp.getY(i);
      tp.setZ(i, Math.sin((y + 0.4) * 5.5) * 0.035 + 0.02);
      tp.setX(i, tp.getX(i) + Math.sin((y + 0.4) * 4) * 0.018);
    }
    tabardGeo.computeVertexNormals();
  }
  const tabard = new THREE.Mesh(tabardGeo, tabardMat);
  tabard.position.set(0, 0.76, 0.54);
  tabard.rotation.x = -0.12;
  torso.add(tabard);

  // Collar & neck
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.06, 7, 22), gold);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 1.97;
  torso.add(collar);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.2, 12), armorShade);
  neck.position.y = 2.02;
  torso.add(neck);

  /* ---------------- pauldrons ---------------- */
  const makePauldron = (side) => {
    const g = new THREE.Group();
    g.position.set(0.54 * side, 1.82, 0);
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.29, 14, 9, 0, Math.PI * 2, 0, Math.PI * 0.62), gold);
    top.scale.set(1.12, 0.8, 1.04);
    top.rotation.z = -0.28 * side;
    addOutline(top, 1.06);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.045, 6, 22), tealDeep);
    lip.rotation.x = Math.PI / 2;
    lip.position.set(0.03 * side, -0.085, 0);
    lip.scale.set(1.06, 1, 1);
    const ridge = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.3, 6), goldDeep);
    ridge.position.set(0.14 * side, 0.19, 0);
    ridge.rotation.z = -0.55 * side;
    ridge.castShadow = true;
    g.add(top, lip, ridge);
    visual.add(g);
    return g;
  };
  makePauldron(-1);
  makePauldron(1);

  /* ---------------- arms ---------------- */
  const makeArm = (side, gauntletMat) => {
    const pivot = new THREE.Group();
    pivot.position.set(0.56 * side, 1.74, 0);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.125, 0.27, 4, 10), tealDeep);
    upper.position.y = -0.25;
    addOutline(upper, 1.07);
    const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), armor);
    elbow.position.set(0, -0.46, 0.015);
    addOutline(elbow, 1.06);
    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.135, 0.25, 4, 10), gauntletMat);
    forearm.position.y = -0.65;
    addOutline(forearm, 1.065);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.042, 6, 16), gold);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.56;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.155, 10, 8), goldDeep);
    hand.position.y = -0.87;
    hand.scale.set(0.95, 1.05, 0.95);
    addOutline(hand, 1.06);
    pivot.add(upper, elbow, forearm, cuff, hand);
    visual.add(pivot);
    return pivot;
  };
  const armL = makeArm(-1, armor);
  const armR = makeArm(1, armorShade);

  /* ---------------- shield (left arm) ---------------- */
  const shield = new THREE.Group();
  shield.position.set(-0.1, -0.6, 0.2);
  shield.rotation.set(-0.08, 0.38, 0.04);
  const shieldFaceMat = track(toon(0x156c7b, { rim: 0x8ffaff, rimStrength: 0.6, ramp: RAMPS.three }));
  const shieldFace = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.47, 0.085, 12), [gold, shieldFaceMat, shieldFaceMat]);
  shieldFace.rotation.x = Math.PI / 2;
  addOutline(shieldFace, 1.055);
  shield.add(shieldFace);
  const shieldRim = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.055, 6, 26), gold);
  shieldRim.position.z = 0.03;
  shield.add(shieldRim);
  const shieldBoss = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), gold);
  shieldBoss.scale.set(1, 1, 0.62);
  shieldBoss.position.z = 0.09;
  addOutline(shieldBoss, 1.07);
  shield.add(shieldBoss);
  const shieldGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 0), track(toon(0x9ffcff, { emissive: 0x3be8ff, emissiveIntensity: 1.6, rim: 0xffffff, rimStrength: 1, ramp: RAMPS.vivid })));
  shieldGem.position.z = 0.19;
  shieldGem.scale.set(1, 1.25, 0.5);
  shield.add(shieldGem);
  const shieldSpokes = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const spoke = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.28, 4), gold);
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    spoke.position.set(Math.cos(a) * 0.31, Math.sin(a) * 0.31, 0.06);
    spoke.rotation.z = a - Math.PI / 2;
    shieldSpokes.add(spoke);
  }
  shield.add(shieldSpokes);
  armL.add(shield);

  /* ---------------- sword (right arm) ---------------- */
  const swordGroup = new THREE.Group();
  swordGroup.position.set(0.02, -0.86, 0.03);
  armR.add(swordGroup);

  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.06, 0.38, 8), tealDeep);
  grip.position.y = 0.02;
  addOutline(grip, 1.1);
  const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.115, 0), gold);
  pommel.position.y = -0.2;
  pommel.scale.set(0.9, 1.1, 0.9);
  addOutline(pommel, 1.08);
  const guard = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.52, 8), gold);
  guard.rotation.z = Math.PI / 2;
  guard.position.y = 0.22;
  addOutline(guard, 1.09);
  for (const sx of [-0.28, 0.28]) {
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.082, 8, 6), gold);
    tip.position.set(sx, 0.22, 0);
    swordGroup.add(tip);
  }
  const blade = new THREE.Mesh(makeBladeGeometry(), bladeMat);
  addOutline(blade, 1.045);
  const fuller = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.92, 0.084), glowMat);
  fuller.position.y = 0.82;
  const bladeGlow = makeGlowSprite(0x6ff4ff, 1.5, 0.34);
  bladeGlow.position.set(0, 0.95, 0.02);
  swordGroup.add(grip, pommel, guard, blade, fuller, bladeGlow);
  // trail anchor at blade tip for particle emission
  const swordTip = new THREE.Object3D();
  swordTip.position.set(0, 1.62, 0);
  swordGroup.add(swordTip);

  // A small secondary blade on the left hip for silhouette detail
  const scabbard = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.035, 0.8, 6), leather);
  scabbard.position.set(-0.48, 1.0, -0.06);
  scabbard.rotation.z = 0.42;
  torso.add(scabbard);

  /* ---------------- head ---------------- */
  const head = new THREE.Group();
  head.position.y = 2.2;
  visual.add(head);

  const helm = new THREE.Mesh(new THREE.SphereGeometry(0.315, 18, 14), armor);
  helm.scale.set(0.98, 1.04, 0.96);
  addOutline(helm, 1.045);
  head.add(helm);

  // Back neck guard
  const neckGuard = new THREE.Mesh(new THREE.SphereGeometry(0.31, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.52), armorShade);
  neckGuard.scale.set(1.02, 0.95, 1.02);
  neckGuard.rotation.x = -0.45;
  neckGuard.position.set(0, -0.08, -0.03);
  head.add(neckGuard);

  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.275, 16, 10), visorMat);
  visor.scale.set(0.9, 0.66, 0.46);
  visor.position.set(0, -0.01, 0.235);
  head.add(visor);

  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 6), eyeMat);
    eye.scale.set(1.45, 0.64, 0.45);
    eye.position.set(0.1 * sx, 0.005, 0.345);
    eye.rotation.z = sx * 0.16;
    head.add(eye);
    const eyeGlow = makeGlowSprite(0x7df9ff, 0.32, 0.85);
    eyeGlow.position.set(0.1 * sx, 0.01, 0.38);
    head.add(eyeGlow);
  }

  // Cheek guards framing the visor
  for (const sx of [-1, 1]) {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), gold);
    cheek.scale.set(0.56, 1.14, 0.72);
    cheek.position.set(0.22 * sx, -0.12, 0.18);
    cheek.rotation.z = sx * -0.25;
    cheek.castShadow = true;
    head.add(cheek);
  }

  // Brow band
  const brow = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.038, 6, 24, Math.PI * 1.28), gold);
  brow.rotation.set(0.32, 0, Math.PI - Math.PI * 0.14);
  brow.position.set(0, 0.085, 0.055);
  head.add(brow);

  // Helmet gem
  const browGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.07, 0), track(toon(0x8ffaff, { emissive: 0x36e5ff, emissiveIntensity: 1.6, rim: 0xffffff, rimStrength: 1, ramp: RAMPS.vivid })));
  browGem.scale.set(0.85, 1.25, 0.6);
  browGem.position.set(0, 0.115, 0.347);
  head.add(browGem);

  // Wings
  const wingMat = track(toon(0xffc352, { rim: 0xfff4c4, rimStrength: 0.66, rimPower: 2.1, ramp: RAMPS.vivid, side: THREE.DoubleSide }));
  for (const sx of [-1, 1]) {
    const wing = new THREE.Mesh(makeWingGeometry(sx), wingMat);
    wing.position.set(0.265 * sx, 0.04, -0.04);
    wing.rotation.set(0.08, -0.3 * sx, 0.12 * sx);
    addOutline(wing, 1.05);
    head.add(wing);
  }

  // Plume
  const plume = new THREE.Group();
  plume.position.set(0, 0.27, -0.02);
  const plumeMats = [coral, coral, track(toon(0xf59d55, { rim: 0xffe1ad, rimStrength: 0.55, ramp: RAMPS.three })), gold];
  const plumeSegs = [
    { x: 0, y: 0.12, z: -0.02, rx: -0.2, sx: 0.78, sy: 1.35, sz: 1.0 },
    { x: 0, y: 0.24, z: -0.17, rx: -0.55, sx: 0.7, sy: 1.35, sz: 1.15 },
    { x: 0, y: 0.22, z: -0.37, rx: -0.95, sx: 0.6, sy: 1.25, sz: 1.25 },
    { x: 0, y: 0.08, z: -0.54, rx: -1.25, sx: 0.42, sy: 1.05, sz: 1.2 },
  ];
  plumeSegs.forEach((d, i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), plumeMats[i]);
    m.position.set(d.x, d.y, d.z);
    m.rotation.x = d.rx;
    m.scale.set(d.sx, d.sy, d.sz);
    addOutline(m, 1.055);
    plume.add(m);
  });
  head.add(plume);

  /* ---------------- spiky energy hair ---------------- */
  const hairMat = track(
    toon(0x7df9ff, {
      emissive: 0x37dfff,
      emissiveIntensity: 1.35,
      rim: 0xffffff,
      rimStrength: 0.95,
      rimPower: 1.7,
      ramp: RAMPS.vivid,
    }),
  );
  const hairGroup = new THREE.Group();
  hairGroup.position.set(0, 0.13, -0.02);
  const hairSpikes = [];
  const hairDefs = [
    { x: 0, y: 0.36, z: -0.06, h: 0.64, r: 0.105, rx: -0.08, rz: 0 },
    { x: -0.16, y: 0.3, z: -0.04, h: 0.52, r: 0.09, rx: -0.12, rz: 0.42 },
    { x: 0.16, y: 0.3, z: -0.04, h: 0.52, r: 0.09, rx: -0.12, rz: -0.42 },
    { x: -0.25, y: 0.17, z: -0.12, h: 0.46, r: 0.082, rx: -0.5, rz: 0.82 },
    { x: 0.25, y: 0.17, z: -0.12, h: 0.46, r: 0.082, rx: -0.5, rz: -0.82 },
    { x: 0, y: 0.23, z: -0.25, h: 0.54, r: 0.09, rx: -0.95, rz: 0 },
    { x: -0.14, y: 0.15, z: -0.3, h: 0.42, r: 0.074, rx: -1.1, rz: 0.4 },
    { x: 0.14, y: 0.15, z: -0.3, h: 0.42, r: 0.074, rx: -1.1, rz: -0.4 },
  ];
  for (const d of hairDefs) {
    const geo = new THREE.ConeGeometry(d.r, d.h, 5);
    geo.translate(0, d.h / 2, 0);
    const spike = new THREE.Mesh(geo, hairMat);
    spike.position.set(d.x, d.y, d.z);
    spike.rotation.set(d.rx, 0, d.rz);
    addOutline(spike, 1.07);
    hairGroup.add(spike);
    hairSpikes.push(spike);
  }
  head.add(hairGroup);

  /* ---------------- cape ---------------- */
  const capeTex = makeCanvasTexture(256, 384, drawCapeTexture, { anisotropy: 4 });
  const capeMat = track(
    toon(0xffffff, {
      map: capeTex,
      side: THREE.DoubleSide,
      rim: 0xffb49a,
      rimStrength: 0.42,
      ramp: RAMPS.soft,
    }),
  );
  const capeGeo = new THREE.PlaneGeometry(1.12, 1.62, 6, 11);
  capeGeo.translate(0, -0.81, 0);
  const cape = new THREE.Mesh(capeGeo, capeMat);
  cape.position.set(0, 1.92, -0.27);
  cape.rotation.x = 0.09;
  visual.add(cape);
  const capeBase = capeGeo.attributes.position.array.slice();
  const capeCollor = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.055, 6, 20, Math.PI), gold);
  capeCollor.rotation.set(Math.PI / 2, 0, Math.PI);
  capeCollor.position.set(0, 1.94, -0.22);
  capeCollor.scale.set(1.15, 1, 0.8);
  visual.add(capeCollor);

  /* ---------------- glowing aura shell & ground shadow ---------------- */
  const auraGroup = new THREE.Group();
  const auraMat = track(
    new THREE.MeshBasicMaterial({
      color: 0x7df9ff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    }),
  );
  const auraInnerMat = auraMat.clone();
  const auraCoreMat = auraMat.clone();
  track(auraInnerMat);
  track(auraCoreMat);

  const auraFlareGeo = new THREE.CylinderGeometry(0.24, 0.98, 3.3, 16, 1, true);
  auraFlareGeo.translate(0, 1.65, 0);
  const auraFlare = new THREE.Mesh(auraFlareGeo, auraMat);
  auraFlare.renderOrder = 3;
  const auraInnerGeo = new THREE.CylinderGeometry(0.18, 0.62, 2.55, 12, 1, true);
  auraInnerGeo.translate(0, 1.42, 0);
  const auraInner = new THREE.Mesh(auraInnerGeo, auraInnerMat);
  auraInner.renderOrder = 3;
  const auraCore = new THREE.Mesh(new THREE.SphereGeometry(0.72, 14, 10), auraCoreMat);
  auraCore.position.y = 1.22;
  auraCore.scale.set(0.92, 1.62, 0.86);
  auraCore.renderOrder = 3;
  auraGroup.add(auraFlare, auraInner, auraCore);
  visual.add(auraGroup);

  const auraSprite = makeGlowSprite(0x7df9ff, 2.9, 0);
  auraSprite.position.y = 1.35;
  visual.add(auraSprite);

  const groundShadowMat = new THREE.MeshBasicMaterial({
    color: 0x0a0618,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
  });
  const groundShadow = new THREE.Mesh(new THREE.CircleGeometry(0.74, 26), groundShadowMat);
  groundShadow.rotation.x = -Math.PI / 2;
  groundShadow.position.y = 0.024;
  groundShadow.renderOrder = 1;
  root.add(groundShadow);

  // Aura layers must never receive/cast shadows or they smear the bloom pass.
  for (const o of [auraFlare, auraInner, auraCore, auraSprite, groundShadow]) {
    o.userData.noShadow = true;
    o.castShadow = false;
    o.receiveShadow = false;
  }

  setShadows(root, true, false);

  /* ---------------- selection ring ---------------- */
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x84f7ff,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.86, 40, 1), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.045;
  ring.renderOrder = 3;
  ring.userData.noShadow = true;
  root.add(ring);
  // inner accent tick ring
  const ringInnerMat = ringMat.clone();
  const ringInner = new THREE.Mesh(new THREE.RingGeometry(0.56, 0.59, 32), ringInnerMat);
  ringInner.rotation.x = -Math.PI / 2;
  ringInner.position.y = 0.046;
  ringInner.material.opacity = 0.35;
  ringInner.userData.noShadow = true;
  root.add(ringInner);

  /* ---------------- animation state ---------------- */
  const rig = {
    root,
    visual,
    torso,
    head,
    plume,
    legL,
    legR,
    armL,
    armR,
    shield,
    swordGroup,
    swordTip,
    blade,
    bladeMat,
    swordGlowMat: glowMat,
    cape,
    capeGeo,
    capeBase,
    mats,
    ring,
    ringInner,
    chestGem,
    chestGemGlow,
    chestGemMat,
    eyeMat,
    hairGroup,
    hairMat,
    hairSpikes,
    auraGroup,
    auraFlare,
    auraInner,
    auraCore,
    auraMat,
    auraInnerMat,
    auraCoreMat,
    auraSprite,
    groundShadow,
    ringMat,
    ringInnerMat,
    blinkEyes: [eyeMat],
    form: {
      stage: 0,
      auraLevel: 0.16,
      auraShown: 0.08,
      targetAura: 0.16,
      charge: 0,
      color: new THREE.Color(0x7df9ff),
      targetColor: new THREE.Color(0x7df9ff),
      hairColor: new THREE.Color(0x7df9ff),
      targetHair: new THREE.Color(0x7df9ff),
    },
    walkPhase: 0,
    time: 0,
    // animation memory for damping
    a: {
      legL: 0,
      legR: 0,
      armLrx: -0.25,
      armLry: 0.05,
      armLrz: 0.32,
      armRrx: -0.52,
      armRry: 0.25,
      armRrz: -0.28,
      swordRx: 0.68,
      swordRy: 0,
      swordRz: -0.32,
      twist: 0,
      lean: 0,
      bob: 0,
      hop: 0,
      shieldRx: -0.08,
    },
  };

  return rig;
}

/**
 * Point the hero rig at a Ki stage (see src/ki.js). Colours ease in over a
 * few frames so transformations bloom rather than snap.
 */
export function applyHeroForm(rig, stage, charge = 0, immediate = false) {
  const form = rig.form;
  form.stage = stage.index;
  form.targetAura = stage.aura;
  form.charge = charge;
  form.targetColor.setHex(stage.color);
  form.targetHair.setHex(stage.hair);
  if (immediate) {
    form.color.copy(form.targetColor);
    form.hairColor.copy(form.targetHair);
    form.auraShown = stage.aura;
    form.auraLevel = stage.aura;
  }
}

/**
 * Procedural hero animation. All transforms are driven from a single pose pass
 * so the hero stays readable at gameplay camera distance.
 */
export function animateHero(rig, dt, state) {
  const { time = 0, move = 0, attack = null, dash = 0, hurt = 0, dead = 0, victory = 0, blocking = 0 } = state;
  rig.time = time;
  const a = rig.a;
  const clamp01 = THREE.MathUtils.clamp;

  // Attack pose target -------------------------------------------------
  let tTwist = 0;
  let tLean = 0;
  let tArmRrx = -0.52 + Math.sin(time * 1.6) * 0.035;
  let tArmRry = 0.25;
  let tArmRrz = -0.28;
  let tSwordRx = 0.68;
  let tSwordRy = 0;
  let tSwordRz = -0.32;
  let tArmLrx = -0.25 + Math.sin(time * 1.6 + 0.4) * 0.03;
  let tArmLry = 0.05;
  let tArmLrz = 0.32;
  let hop = 0;
  let tLegL = 0;
  let tLegR = 0;
  let capeDrag = 0.12;

  // WALK / RUN ---------------------------------------------------------
  if (move > 0.02 && !attack && dash <= 0) {
    rig.walkPhase += dt * (7.6 + move * 3.2);
    const s = Math.sin(rig.walkPhase);
    const c = Math.cos(rig.walkPhase);
    const m = clamp01(move);
    tLegL = s * 0.78 * m;
    tLegR = -s * 0.78 * m;
    hop = Math.abs(c) * 0.065 * m;
    tLean = 0.11 * m;
    tArmLrx = -0.32 - s * 0.45 * m;
    tArmLry = 0.05;
    tArmLrz = 0.34;
    tArmRrx = -0.65 - s * 0.34 * m;
    tArmRry = 0.2;
    tArmRrz = -0.33;
    tSwordRx = 0.86 + s * 0.12;
    tSwordRz = -0.25;
    capeDrag = 0.25 + m * 0.35;
  } else if (!attack && dash <= 0) {
    rig.walkPhase += dt * 2.0;
  }

  // ATTACK -------------------------------------------------------------
  if (attack) {
    const p = clamp01(attack.t / attack.dur);
    const windup = 0.2;
    const strike = 0.56;
    let e;
    if (p < windup) {
      const k = p / windup;
      e = 0.28 * k * k;
    } else if (p < strike) {
      const k = (p - windup) / (strike - windup);
      e = 0.28 + 0.72 * (1 - Math.pow(1 - k, 2.6));
    } else {
      const k = (p - strike) / (1 - strike);
      e = 1 - 0.1 * k;
    }
    const combo = attack.combo || 0;
    if (combo === 0) {
      // Right-to-left horizontal cleave
      tTwist = THREE.MathUtils.lerp(0.62, -0.72, e);
      tLean = 0.16 + 0.1 * e;
      tArmRrx = THREE.MathUtils.lerp(-1.5, -1.25, e);
      tArmRry = THREE.MathUtils.lerp(1.0, -0.95, e);
      tArmRrz = -0.35;
      tSwordRx = THREE.MathUtils.lerp(0.85, 0.25, e);
      tSwordRz = THREE.MathUtils.lerp(-1.05, -0.22, e);
      tArmLrx = 0.3;
      tArmLry = -0.5;
      tArmLrz = 0.62;
      tLegL = 0.32;
      tLegR = -0.26;
      hop = 0.05;
    } else if (combo === 1) {
      // Backhand return slash
      tTwist = THREE.MathUtils.lerp(-0.68, 0.7, e);
      tLean = 0.14 + 0.1 * e;
      tArmRrx = THREE.MathUtils.lerp(-1.35, -1.5, e);
      tArmRry = THREE.MathUtils.lerp(-1.0, 0.95, e);
      tArmRrz = -0.2;
      tSwordRx = THREE.MathUtils.lerp(0.35, 0.78, e);
      tSwordRz = THREE.MathUtils.lerp(-0.7, -1.0, e);
      tArmLrx = 0.15;
      tArmLry = 0.35;
      tArmLrz = 0.55;
      tLegL = -0.2;
      tLegR = 0.34;
      hop = 0.055;
    } else {
      // Rising spinning finisher
      const spin = clamp01((p - 0.12) / 0.64);
      const spinEase = spin * spin * (3 - 2 * spin);
      tTwist = spinEase * Math.PI * 2;
      tLean = 0.1 + Math.sin(p * Math.PI) * 0.08;
      tArmRrx = -1.58;
      tArmRry = 0.25;
      tArmRrz = -0.5;
      tSwordRx = 0.05;
      tSwordRz = -1.42;
      tArmLrx = -0.65;
      tArmLry = -0.4;
      tArmLrz = 0.95;
      tLegL = 0.24 + Math.sin(p * 24) * 0.35;
      tLegR = -0.24 - Math.sin(p * 24) * 0.35;
      hop = Math.sin(clamp01(p * 1.1) * Math.PI) * 0.24;
      capeDrag = 0.6;
    }
  }

  // DASH ---------------------------------------------------------------
  if (dash > 0) {
    tLean = 0.62;
    hop = -0.12;
    tArmRrx = 0.65;
    tArmRry = -0.45;
    tArmRrz = -0.25;
    tSwordRx = 1.15;
    tSwordRy = 0;
    tSwordRz = -0.15;
    tArmLrx = 0.65;
    tArmLry = 0.4;
    tArmLrz = 0.42;
    tLegL = 0.7;
    tLegR = -0.5;
    tTwist = 0;
    capeDrag = 0.95;
  }

  // HURT / DEAD / VICTORY ---------------------------------------------
  if (hurt > 0) {
    tLean = -0.38 * clamp01(hurt * 2.4);
    tTwist = 0.25 * clamp01(hurt * 2.0);
    tArmLrx = 0.15;
    tArmRrx = -0.2;
    hop = 0.02;
  }
  if (dead > 0) {
    tLean = -1.25 * clamp01(dead * 1.7);
    hop = -0.2 * clamp01(dead * 2);
    tArmRrx = -0.1;
    tArmLrx = 0.2;
    tTwist = 0.3 * clamp01(dead);
    tLegL = 0.45;
    tLegR = 0.15;
  }
  if (victory > 0) {
    const pulse = Math.sin(time * 2.4) * 0.05;
    tLean = -0.04;
    tArmRrx = -2.55 + pulse;
    tArmRry = 0.15;
    tArmRrz = -0.35;
    tSwordRx = 0.12;
    tSwordRz = -0.1;
    tArmLrx = -0.05;
    tArmLrz = 0.45;
    tTwist = Math.sin(time * 0.8) * 0.09;
    hop = Math.max(0, Math.sin(time * 2.4)) * 0.04;
  }
  if (blocking > 0) {
    tArmLrx = -1.25;
    tArmLry = 0.65;
    tArmLrz = 0.2;
  }

  // Damp everything so combos flow into each other
  const rate = dash > 0 ? 26 : attack ? 24 : 14;
  a.twist = damp(a.twist, tTwist, dash > 0 ? 30 : attack && (attack.combo === 2 || pSpin(attack)) ? 26 : 22, dt);
  a.lean = damp(a.lean, tLean, rate, dt);
  a.hop = damp(a.hop, hop, rate, dt);
  a.armLrx = damp(a.armLrx, tArmLrx, rate, dt);
  a.armLry = damp(a.armLry, tArmLry, rate, dt);
  a.armLrz = damp(a.armLrz, tArmLrz, rate, dt);
  a.armRrx = damp(a.armRrx, tArmRrx, rate, dt);
  a.armRry = damp(a.armRry, tArmRry, rate, dt);
  a.armRrz = damp(a.armRrz, tArmRrz, rate, dt);
  a.swordRx = damp(a.swordRx, tSwordRx, rate, dt);
  a.swordRy = damp(a.swordRy, tSwordRy, rate, dt);
  a.swordRz = damp(a.swordRz, tSwordRz, dash > 0 || (attack && attack.combo === 2) ? 26 : 19, dt);
  a.legL = damp(a.legL, tLegL, attack ? 22 : 15, dt);
  a.legR = damp(a.legR, tLegR, attack ? 22 : 15, dt);

  const idleBreath = Math.sin(time * 2.0) * 0.022;
  rig.visual.position.y = a.hop + Math.abs(Math.sin(rig.walkPhase)) * 0.02 + idleBreath * (move < 0.05 && !attack ? 1 : 0.3);
  rig.visual.rotation.y = a.twist;
  rig.visual.rotation.x = a.lean;
  rig.visual.rotation.z = Math.sin(rig.walkPhase) * 0.025 * move + Math.sin(time * 1.1) * 0.012;

  rig.legL.rotation.x = a.legL;
  rig.legR.rotation.x = a.legR;
  rig.armL.rotation.set(a.armLrx, a.armLry, a.armLrz);
  rig.armR.rotation.set(a.armRrx, a.armRry, a.armRrz);
  rig.swordGroup.rotation.set(a.swordRx, a.swordRy, a.swordRz);

  // Head subtly counter-rotates and tracks action
  rig.head.rotation.y = -a.twist * 0.18 + Math.sin(time * 0.9) * 0.03;
  rig.head.rotation.x = -a.lean * 0.3 + Math.sin(time * 1.3) * 0.015;
  rig.plume.rotation.x = Math.sin(time * 2.2) * 0.045 + move * 0.1 - a.lean * 0.18 + Math.sin(rig.walkPhase * 2) * 0.03 * move;
  rig.plume.rotation.z = Math.sin(time * 1.5 + 0.6) * 0.03;

  // Cape wave: anchored at the shoulders, free along the hem
  const pos = rig.capeGeo.attributes.position;
  const base = rig.capeBase;
  const wind = 1 + Math.sin(time * 0.7) * 0.25;
  for (let i = 0; i < pos.count; i++) {
    const x = base[i * 3];
    const y = base[i * 3 + 1];
    const t = clamp01(-y / 1.62);
    const wave = Math.sin(time * 4.2 - t * 4.4 + x * 2.8) * 0.085 * t * wind;
    const wave2 = Math.sin(time * 2.6 - t * 6.0 + x * 1.3) * 0.04 * t;
    pos.setZ(i, -0.02 - t * 0.12 + wave + wave2 - capeDrag * t * t * 0.55);
    pos.setX(i, x * (1 + t * 0.1) + Math.sin(time * 2.1 - t * 3.2) * 0.03 * t);
  }
  pos.needsUpdate = true;
  rig.capeGeo.computeVertexNormals();

  // ── Ki form visuals: shader rim, blade, hair & aura shell ─────────────
  const form = rig.form;
  form.color.lerp(form.targetColor, 1 - Math.exp(-7 * dt));
  form.hairColor.lerp(form.targetHair, 1 - Math.exp(-7 * dt));
  form.auraLevel = damp(form.auraLevel, form.targetAura, 4.6, dt);
  const auraPulse = 0.5 + 0.5 * Math.sin(time * 5.4);
  const auraTarget = form.auraLevel * (0.66 + auraPulse * 0.24) + form.charge * (form.stage === 0 ? 0.16 : 0.07);
  form.auraShown = damp(form.auraShown, auraTarget, 5.2, dt);
  const aura = Math.max(0, form.auraShown);
  const stage = form.stage;

  rig.hairMat.color.copy(form.hairColor);
  rig.hairMat.emissive.copy(form.hairColor);
  rig.hairMat.emissiveIntensity = 1.15 + stage * 0.28 + Math.sin(time * 6.2) * 0.16;
  for (let i = 0; i < rig.hairSpikes.length; i++) {
    const s = rig.hairSpikes[i];
    const thick = 1 + stage * 0.045;
    s.scale.set(thick, 1 + stage * 0.1 + Math.sin(time * (5.2 + i * 0.4) + i * 1.7) * 0.085, thick);
  }
  rig.hairGroup.rotation.x = Math.sin(time * 2.4) * 0.025 - a.lean * 0.15;

  const charged = attack ? 1 : 0;
  _formTint.copy(form.color).lerp(_formBladeBase, 0.16 + 0.03 * stage);
  rig.bladeMat.emissive.copy(_formTint);
  rig.bladeMat.emissiveIntensity = 0.45 + stage * 0.24 + Math.sin(time * 3.1) * 0.1 + charged * 0.7;
  rig.swordGlowMat.color.copy(form.color);
  rig.chestGemMat.emissive.copy(form.color);
  rig.chestGemMat.emissiveIntensity = 1.4 + stage * 0.2 + Math.sin(time * 2.7) * 0.2;
  rig.chestGemGlow.material.color.copy(form.color);
  rig.chestGemGlow.material.opacity = 0.42 + Math.sin(time * 2.7) * 0.12 + stage * 0.09;
  rig.eyeMat.color.copy(form.hairColor);
  rig.ringMat.color.copy(form.color);
  rig.ringInnerMat.color.copy(form.color);

  rig.auraMat.color.copy(form.color);
  rig.auraInnerMat.color.copy(form.color);
  rig.auraCoreMat.color.copy(form.color);
  rig.auraMat.opacity = Math.min(0.6, aura * (0.34 + Math.sin(time * 5.2) * 0.07));
  rig.auraInnerMat.opacity = Math.min(0.72, aura * (0.55 + Math.sin(time * 6.4 + 1.2) * 0.12));
  rig.auraCoreMat.opacity = Math.min(0.42, aura * 0.24);
  rig.auraSprite.material.color.copy(form.color);
  rig.auraSprite.material.opacity = Math.min(0.85, aura * (0.55 + Math.sin(time * 4.6) * 0.12));
  const auraScale = 1 + stage * 0.06 + Math.sin(time * 4.2) * 0.035 * (stage + 0.4);
  rig.auraGroup.scale.set(auraScale, 1 + stage * 0.045 + Math.sin(time * 3.7) * 0.025, auraScale);
  rig.auraGroup.rotation.y = time * (0.35 + stage * 0.22);
  rig.auraGroup.visible = aura > 0.035;
  rig.auraSprite.visible = aura > 0.035;

  const stageGlow = stage / 4;
  rig.ring.material.opacity = 0.38 + Math.sin(time * 3) * 0.1 + (dash > 0 ? 0.25 : 0) + stageGlow * 0.18;
  rig.ringInner.material.opacity = 0.3 + stageGlow * 0.24 + Math.sin(time * 4.1) * 0.08;
  rig.ring.rotation.z = time * (0.35 + stageGlow * 0.55);
  rig.ringInner.rotation.z = -time * (0.55 + stageGlow * 0.7);
  rig.ring.scale.setScalar(1 + (dash > 0 ? 0.35 : Math.sin(time * 3) * 0.025) + stageGlow * 0.06);
  rig.groundShadow.scale.setScalar(1 - clamp01(a.hop) * 0.5);

  // Form rim light: every toon surface picks up the Ki hue.
  for (const m of rig.mats) {
    const rim = m.userData.rim;
    if (!rim) continue;
    rim.uRimColor.value.copy(m.userData.baseRimColor).lerp(form.color, stage ? 0.24 + 0.13 * stage : 0);
    rim.uRimStrength.value = m.userData.baseRimStrength * (1 + stage * 0.16 + aura * 0.2);
  }

  // Rim tint flash for hurt feedback
  if (hurt > 0.01) {
    for (const m of rig.mats) {
      const rim = m.userData.rim;
      if (!rim) continue;
      rim.uRimColor.value.copy(m.userData.baseRimColor).lerp(_formHurt, clamp01(hurt * 3));
    }
  } else if (rig.wasHurt) {
    for (const m of rig.mats) {
      const rim = m.userData.rim;
      if (rim) rim.uRimColor.value.copy(m.userData.baseRimColor).lerp(form.color, stage ? 0.24 + 0.13 * stage : 0);
    }
  }
  rig.wasHurt = hurt > 0.01;
}

const _formTint = new THREE.Color();
const _formHurt = new THREE.Color(0xff6b7d);
const _formBladeBase = new THREE.Color(0x2bc9e6);


function pSpin(attack) {
  if (!attack) return false;
  const p = attack.t / attack.dur;
  return p > 0.12 && p < 0.76;
}
