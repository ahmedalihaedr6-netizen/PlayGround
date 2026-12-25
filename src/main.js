import '@fontsource/cinzel/600.css';
import '@fontsource/cinzel/700.css';
import '@fontsource/cinzel/800.css';
import '@fontsource/cinzel/900.css';
import '@fontsource/outfit/300.css';
import '@fontsource/outfit/400.css';
import '@fontsource/outfit/500.css';
import '@fontsource/outfit/600.css';
import '@fontsource/outfit/700.css';
import './styles.css';
import * as THREE from 'three';
import { createWorld, PLAY_RADIUS } from './world.js';
import { createHero, animateHero, applyHeroForm } from './hero.js';
import {
  createEnemyModel,
  animateEnemyModel,
  setEnemyHealthBar,
  setEnemyPhaseStyle,
  disposeEnemyModel,
  ENEMY_TYPES,
} from './enemies.js';
import { FxSystem } from './fx.js';
import { SoundEngine } from './audio.js';
import { damp, lerpAngle, makeGlowSprite } from './materials.js';
import { KI_MAX, KI_STAGES, canAscend, nextStage } from './ki.js';
import {
  ENCOUNTERS,
  RANK_ORDER,
  getEncounter,
  nextEncounter,
  rankForScore,
  loadProgress,
  saveProgress,
  defaultProgress,
} from './encounters.js';

/* ═══════════════════════════════════════════════════════════════
   Constants & content
   ═══════════════════════════════════════════════════════════════ */
const TAU = Math.PI * 2;
const ROMAN = ['I', 'II', 'III', 'IV', 'V'];
const PLAYER_RADIUS = 0.5;
const DASH_DUR = 0.21;
const DASH_CD = 1.3;
const MAX_HP = 100;
const AUDIO_KEY = 'aetherfall-audio-v1';

const $ = (id) => document.getElementById(id);

/* ═══════════════════════════════════════════════════════════════
   DOM
   ═══════════════════════════════════════════════════════════════ */
const els = {
  boot: $('boot'),
  canvas: $('scene'),
  hud: $('hud'),
  title: $('modal-title'),
  hurt: $('hurt-vignette'),
  kiFlash: $('ki-flash'),
  damage: $('damage-layer'),
  hpFill: $('hp-fill'),
  hpLag: $('hp-lag'),
  hpText: $('hp-text'),
  dashFill: $('dash-fill'),
  dashMini: document.querySelector('.dash-mini'),
  statusPanel: document.querySelector('.status-panel'),
  kiRow: $('ki-row'),
  kiFill: $('ki-fill'),
  kiStage: $('ki-stage'),
  kiValue: $('ki-value'),
  btnAscend: $('btn-ascend'),
  ascendLabel: $('ascend-label'),
  btnKi: $('btn-ki'),
  touchKiLabel: $('touch-ki-label'),
  bossName: $('boss-name'),
  bossPhase: $('boss-phase'),
  waveLabel: $('wave-label'),
  waveName: $('wave-name'),
  wavePips: $('wave-pips'),
  foesLeft: $('foes-left'),
  scoreVal: $('score-val'),
  aetherVal: $('aether-val'),
  combo: $('combo-chip'),
  comboNum: $('combo-num'),
  announce: $('announce'),
  annEyebrow: $('ann-eyebrow'),
  annTitle: $('ann-title'),
  annSub: $('ann-sub'),
  bossWrap: $('boss-wrap'),
  bossFill: $('boss-fill'),
  bossLag: $('boss-lag'),
  bossPct: $('boss-pct'),
  toast: $('toast'),
  pause: $('modal-pause'),
  retry: $('modal-retry'),
  victory: $('modal-victory'),
  audioModal: $('modal-audio'),
  pauseWave: $('pause-wave'),
  pauseScore: $('pause-score'),
  pauseAudio: $('btn-pause-audio'),
  retryWave: $('retry-wave'),
  retryKills: $('retry-kills'),
  retryScore: $('retry-score'),
  victoryRank: $('victory-rank'),
  victoryTrial: $('victory-trial'),
  victoryCopy: $('victory-copy'),
  victoryTime: $('victory-time'),
  victoryKills: $('victory-kills'),
  victoryChain: $('victory-chain'),
  victoryScore: $('victory-score'),
  victoryForm: $('victory-form'),
  victoryRecord: $('victory-record'),
  victoryUnlock: $('victory-unlock'),
  victoryNext: $('btn-victory-next'),
  victoryNextName: $('victory-next-name'),
  retryTrial: $('retry-trial'),
  retryCopy: $('retry-copy'),
  retryForm: $('retry-form'),
  retryPhase: $('retry-phase'),
  retryPhaseWrap: $('retry-phase-wrap'),
  encounterList: $('encounter-list'),
  encounterProgress: $('encounter-progress'),
  playEncounter: $('play-encounter'),
  joystick: $('joystick'),
  joystickKnob: $('joystick-knob'),
  btnAttack: $('btn-attack'),
  btnDash: $('btn-dash'),
  sliderMusic: $('music-slider'),
  sliderSfx: $('sfx-slider'),
  musicPct: $('music-pct'),
  sfxPct: $('sfx-pct'),
  musicState: $('music-state'),
  btnMuteAll: $('btn-mute-all'),
  btnMusicToggle: $('btn-music-toggle'),
  btnSfxToggle: $('btn-sfx-toggle'),
  musicRow: $('btn-music-toggle').closest('.audio-row'),
  sfxRow: $('btn-sfx-toggle').closest('.audio-row'),
  btnHudPause: $('btn-hud-pause'),
};

/* ═══════════════════════════════════════════════════════════════
   Rendering core
   ═══════════════════════════════════════════════════════════════ */
const isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window || navigator.maxTouchPoints > 0;
if (isTouch) document.body.classList.add('is-touch');

let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    canvas: els.canvas,
    antialias: true,
    powerPreference: 'high-performance',
    alpha: false,
    stencil: false,
  });
} catch (err) {
  console.error('Aetherfall could not create a WebGL2 context:', err);
  bootError('The arena could not be forged on this device. WebGL2 is required.');
  throw err;
}
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x07122f);
const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 260);
camera.position.set(0, 10, 18);

let world = null;
let heroRig = null;
let fx = null;
let qualityScale = 1;
try {
  world = createWorld(scene, renderer);
  fx = new FxSystem(scene);
  heroRig = createHero();
  scene.add(heroRig.root);
  heroRig.root.position.set(0, 0, 1.9);
} catch (err) {
  console.error('Aetherfall failed to build the arena:', err);
  bootError('The arena could not be forged on this device. WebGL2 is required.');
}

const HERO_LIGHT_BASE = 1.35;
const heroLight = new THREE.PointLight(0x7df9ff, HERO_LIGHT_BASE, 5.5, 1.7);
heroLight.position.set(0, 2.25, 0.85);
heroRig?.root.add(heroLight);

const audio = new SoundEngine();
if (fx) fx.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));

/* ═══════════════════════════════════════════════════════════════
   Game state
   ═══════════════════════════════════════════════════════════════ */
let state = 'loading';
let worldTime = 0;
let runTime = 0;
let hitstop = 0;
let camShake = 0;
let vignette = 0;
let worldBossMode = 0;
let victoryFxT = 0;

const enemies = [];
const pickups = [];
const keys = new Set();
const input = { joyX: 0, joyY: 0, attackKey: false, attackPointer: false, attackTouch: false };
const run = { waveIndex: -1, queue: [], spawnTimer: 0, wavePhase: 'idle', waveDelay: 0.9, bossDefeated: false, victoryTimer: 0 };
const game = { chain: 0, comboTimer: 0, bestChain: 0, score: 0, aether: 0, kills: 0, boss: null, bossPhase: 0 };

// Saved progression + active encounter
const progress = loadProgress();
let currentEncounter = getEncounter(progress.selected);

const waves = () => currentEncounter.waves;
const waveRoman = (i) => ROMAN[THREE.MathUtils.clamp(i, 0, waves().length - 1)] || 'I';
const waveTotal = () => ROMAN[Math.max(0, waves().length - 1)] || 'V';
const gainScore = (raw) => Math.round(raw * currentEncounter.scoreMul);

// Ki transformation meter
const ki = {
  value: 0,
  stage: 0,
  peakStage: 0,
  ready: false,
  charge: 0,
};
const _kiColor = new THREE.Color();

const hero = {
  pos: heroRig.root.position,
  facing: 0,
  hp: MAX_HP,
  alive: true,
  moveX: 0,
  moveZ: 0,
  moveBlend: 0,
  attack: null,
  buffered: false,
  lastCombo: 0,
  graceTimer: 0,
  attackRecover: 0,
  dashT: 0,
  dashCd: 0,
  dashDir: new THREE.Vector3(0, 0, -1),
  trailAcc: 0,
  iframes: 0,
  hurtT: 0,
  deadT: 0,
  victoryT: 0,
  knock: new THREE.Vector3(),
  deathTimer: 0,
};

const ui = {
  hpLag: MAX_HP,
  dashCdShown: -1,
  bossLag: 1,
  bossActive: false,
  vignetteShown: -1,
  hpShown: -1,
  lastCombo: -1,
  lastScore: -1,
  lastAether: -1,
  foesShown: -1,
  toastTimer: 0,
  announceTimer: 0,
  lastLow: false,
  victoryShown: false,
  kiShown: -1,
  kiStageShown: -1,
  kiReadyShown: null,
};

const audioSettings = loadAudioSettings();
applyAudioSettings();

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();

function bootError(msg) {
  const boot = $('boot');
  if (!boot) return;
  boot.innerHTML = `<div class="boot-name">AETHERFALL</div><p class="boot-error">${msg}</p>`;
}

function loadAudioSettings() {
  const base = { muted: false, music: true, sfx: true, musicVol: 0.65, sfxVol: 0.8 };
  try {
    const raw = localStorage.getItem(AUDIO_KEY);
    if (!raw) return base;
    const s = JSON.parse(raw);
    return {
      muted: !!s.muted,
      music: s.music !== false,
      sfx: s.sfx !== false,
      musicVol: THREE.MathUtils.clamp(Number(s.musicVol ?? 0.65), 0, 1),
      sfxVol: THREE.MathUtils.clamp(Number(s.sfxVol ?? 0.8), 0, 1),
    };
  } catch {
    return base;
  }
}

function saveAudioSettings() {
  try {
    localStorage.setItem(AUDIO_KEY, JSON.stringify(audioSettings));
  } catch {
    /* storage unavailable — settings simply stay in memory */
  }
}

function applyAudioSettings() {
  audio.setMuted(audioSettings.muted);
  audio.setMusicEnabled(audioSettings.music);
  audio.setSfxEnabled(audioSettings.sfx);
  audio.setMusicVolume(audioSettings.musicVol);
  audio.setSfxVolume(audioSettings.sfxVol);
}

function ensureAudio() {
  audio.unlock();
}

function playUi(name = 'uiClick') {
  ensureAudio();
  audio.play(name);
}

/* ═══════════════════════════════════════════════════════════════
   Ki transformations — Base → Gold → God → Blue → Ultra Ego
   ═══════════════════════════════════════════════════════════════ */
const currentStage = () => KI_STAGES[ki.stage];

function kiGain(amount) {
  if (state !== 'playing' || !hero.alive || run.bossDefeated) return;
  ki.value = THREE.MathUtils.clamp(ki.value + amount, 0, KI_MAX);
  updateKiUI();
}

function kiOnHurt(amount = 8) {
  if (ki.stage === 0 && ki.value <= 0) return;
  ki.value = Math.max(0, ki.value - amount);
  if (ki.stage > 0 && ki.value <= 0) revertKi(true);
  updateKiUI();
}

function revertKi(spent = false) {
  if (ki.stage === 0) return;
  const prev = currentStage();
  ki.stage = 0;
  ki.value = 0;
  ki.ready = false;
  ki.charge = 0;
  applyHeroForm(heroRig, KI_STAGES[0], 0);
  heroLight.color.setHex(KI_STAGES[0].color);
  if (fx) {
    fx.ring(hero.pos, { color: prev.color, from: 0.5, to: 2.4, duration: 0.34, thickness: 0.14, opacity: 0.7, ease: 'out', height: 0.06 });
    fx.puff(hero.pos, { count: 10, color: prev.color, color2: 0xffffff, size: 1.0, life: 0.5, up: 0.4, radius: 0.5, alpha: 0.26, speed: 2.4 });
  }
  audio.play('revert');
  if (spent) showToast('KI SPENT — BASE FORM', 1500);
  updateKiUI(true);
}

function triggerKiFlash(stageDef) {
  if (!els.kiFlash) return;
  _kiColor.setHex(stageDef.color);
  els.kiFlash.style.setProperty('--ki-flash', `#${_kiColor.getHexString()}`);
  els.kiFlash.classList.remove('is-on');
  void els.kiFlash.offsetWidth;
  els.kiFlash.classList.add('is-on');
}

function kiAscend(manual = true) {
  if (state !== 'playing' || !hero.alive || run.bossDefeated) return false;
  if (!canAscend(ki.stage)) return false;
  const next = nextStage(ki.stage);
  if (ki.value < next.threshold) {
    if (manual) {
      els.kiRow.classList.remove('is-denied');
      void els.kiRow.offsetWidth;
      els.kiRow.classList.add('is-denied');
      playSfx('uiBack', 0.08);
    }
    return false;
  }
  const prev = currentStage();
  ki.stage = next.index;
  ki.peakStage = Math.max(ki.peakStage, ki.stage);
  ki.ready = false;
  const color = next.color;
  applyHeroForm(heroRig, next, 0.7);
  hero.iframes = Math.max(hero.iframes, 0.55);
  hitstop = Math.max(hitstop, 0.065);
  addShake(0.55 + ki.stage * 0.14);
  fx.shockwave(hero.pos, { color, color2: next.hair, power: 0.9 + ki.stage * 0.16 });
  fx.sparkBurst({ x: hero.pos.x, y: 1.5, z: hero.pos.z }, { count: 26 + ki.stage * 8, color, color2: next.hair, speed: 8 + ki.stage * 2.2, size: 0.42, life: 0.85, gravity: -3.5, up: 1.1, radius: 0.7 });
  fx.ring(hero.pos, { color: next.hair, from: 0.2, to: 3.4 + ki.stage * 0.5, duration: 0.55, thickness: 0.16, opacity: 0.9, ease: 'out', height: 0.07 });
  fx.ring(hero.pos, { color: prev.color, from: 3.0 + ki.stage * 0.4, to: 0.5, duration: 0.46, thickness: 0.07, opacity: 0.65, ease: 'in', height: 0.066 });
  audio.play('transform');
  playSfx('shockwave', 0.12);
  triggerKiFlash(next);
  announce('KI AWAKENING', next.name, next.label);
  showToast(`${next.label.toUpperCase()} — STRIKE ×${next.damage.toFixed(2)} · SPEED ×${next.speed.toFixed(2)}`, 1900);
  updateKiUI(true);
  return true;
}

function updateKi(dt) {
  const playing = state === 'playing' && hero.alive && !run.bossDefeated;
  const st = currentStage();
  if (playing && st.drain > 0) {
    ki.value = Math.max(0, ki.value - st.drain * dt);
    if (ki.value <= 0) revertKi(true);
  }
  const next = canAscend(ki.stage) ? nextStage(ki.stage) : null;
  const ready = playing && !!next && ki.value >= next.threshold;
  ki.ready = ready;
  if (playing && ready) {
    const overflow = THREE.MathUtils.clamp((ki.value - next.threshold) / Math.max(1, KI_MAX - next.threshold), 0, 1);
    ki.charge = 0.55 + overflow * 0.42 + Math.sin(worldTime * 9) * 0.08;
  } else {
    ki.charge = 0;
  }
  const cur = currentStage();
  applyHeroForm(heroRig, cur, THREE.MathUtils.clamp(ki.charge, 0, 1));
  _kiColor.setHex(cur.color);
  heroLight.color.lerp(_kiColor, 1 - Math.exp(-6 * dt));
  heroLight.intensity = HERO_LIGHT_BASE * (1 + cur.index * 0.32) + (ready ? 0.35 + Math.sin(worldTime * 8) * 0.3 : 0);
  updateKiUI();
}

/* ═══════════════════════════════════════════════════════════════
   Encounters — selection, themes & saved records
   ═══════════════════════════════════════════════════════════════ */
const LOCK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

function renderEncounterSelect() {
  if (!els.encounterList) return;
  const html = ENCOUNTERS.map((enc) => {
    const unlocked = progress.unlocked.includes(enc.id);
    const rec = progress.records[enc.id];
    const selected = enc.id === currentEncounter.id;
    const prev = enc.order > 0 ? ENCOUNTERS[enc.order - 1] : null;
    const pips = [0, 1, 2].map((i) => `<i class="${i < enc.threat ? 'is-on' : ''}"></i>`).join('');
    let recordHtml;
    if (!unlocked) {
      recordHtml = `<span class="enc-lock">${LOCK_SVG} LOCKED</span>`;
    } else if (rec && rec.cleared) {
      recordHtml = `<span class="enc-rank" data-rank="${rec.bestRank}">${rec.bestRank}</span><span class="enc-best">BEST ${String(rec.bestScore).padStart(5, '0')}</span>`;
    } else {
      recordHtml = `<span class="enc-rank enc-rank-empty">—</span><span class="enc-best">UNCONQUERED</span>`;
    }
    const cls = [
      'encounter-card',
      selected ? 'is-selected' : '',
      unlocked ? '' : 'is-locked',
      rec?.cleared ? 'is-cleared' : '',
    ].filter(Boolean).join(' ');
    return `<button type="button" class="${cls}" data-encounter="${enc.id}" aria-pressed="${selected}" ${unlocked ? '' : 'disabled'}>
      <span class="enc-top">
        <span class="enc-roman">${enc.roman}</span>
        <span class="enc-name">${enc.name}</span>
        <span class="enc-mark" aria-hidden="true">${selected ? '✦' : ''}</span>
      </span>
      <span class="enc-tagline">${unlocked ? enc.tagline : `Clear ${prev ? prev.name : 'the prior trial'} to unlock`}</span>
      <span class="enc-meta">
        <span class="enc-diff">${enc.difficulty} <span class="enc-pips">${pips}</span></span>
        <span class="enc-boss">${unlocked ? `Boss · ${enc.boss.name}` : 'Boss · ???'}</span>
      </span>
      <span class="enc-record">${recordHtml}</span>
    </button>`;
  }).join('');
  els.encounterList.innerHTML = html;
  const cleared = ENCOUNTERS.filter((e) => progress.records[e.id]?.cleared).length;
  if (els.encounterProgress) els.encounterProgress.textContent = `${cleared} / ${ENCOUNTERS.length} CLEARED`;
  if (els.playEncounter) els.playEncounter.textContent = `${currentEncounter.name.toUpperCase()} · ${currentEncounter.difficulty.toUpperCase()}`;
  els.encounterList.querySelectorAll('.encounter-card').forEach((card) => {
    card.addEventListener('click', () => {
      ensureAudio();
      audio.play('uiClick');
      selectEncounter(card.dataset.encounter);
    });
  });
}

function selectEncounter(id) {
  const enc = getEncounter(id);
  if (!progress.unlocked.includes(enc.id)) return false;
  const changed = enc.id !== currentEncounter.id;
  currentEncounter = enc;
  progress.selected = enc.id;
  saveProgress(progress);
  if (world) world.applyTheme(enc.theme);
  renderEncounterSelect();
  if (changed) {
    els.bossName.textContent = enc.boss.name.toUpperCase();
    els.bossPhase.textContent = enc.boss.title;
  }
  return true;
}

function cycleEncounter(dir) {
  const unlocked = ENCOUNTERS.filter((e) => progress.unlocked.includes(e.id));
  if (unlocked.length < 2) return;
  const idx = unlocked.findIndex((e) => e.id === currentEncounter.id);
  const next = unlocked[(idx + dir + unlocked.length) % unlocked.length];
  if (next.id !== currentEncounter.id) {
    selectEncounter(next.id);
    playUi('uiClick');
  }
}

/* ═══════════════════════════════════════════════════════════════
   Camera rig
   ═══════════════════════════════════════════════════════════════ */
const camRig = {
  pos: new THREE.Vector3(0, 12.5, 16.5),
  look: new THREE.Vector3(0, 1.6, -0.6),
  desiredPos: new THREE.Vector3(),
  desiredLook: new THREE.Vector3(),
  fov: 46,
};
let camSnap = true;

function fovForAspect(aspect) {
  return aspect < 1.2 ? Math.min(67, 46 + (1.2 - aspect) * 36) : 46;
}
function pullForAspect(aspect) {
  return aspect < 1.2 ? 1 + (1.2 - aspect) * 0.34 : 1;
}

function resize() {
  const w = Math.max(1, window.innerWidth);
  const h = Math.max(1, window.innerHeight);
  const cap = isTouch ? 1.5 : 1.75;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap) * qualityScale);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = fovForAspect(camera.aspect);
  camera.updateProjectionMatrix();
  if (fx) fx.setPixelRatio(renderer.getPixelRatio());
}
window.addEventListener('resize', resize);
window.addEventListener('orientationchange', () => setTimeout(resize, 120));

function addShake(amount) {
  camShake = Math.min(1.7, Math.max(camShake, amount));
}

function updateTitleCamera(dt) {
  const wide = camera.aspect > 1.05;
  const shift = wide ? -2.1 : 0;
  const orbit = worldTime * 0.075;
  camRig.desiredPos.set(
    (wide ? -0.7 : 0) + Math.sin(orbit) * 3.6,
    9.7 + Math.sin(worldTime * 0.17) * 0.45,
    14.9 + Math.cos(orbit) * 1.1,
  );
  camRig.desiredLook.set(shift, 2.25, -1.0);
  approachCamera(dt, 1.35, 2.2);
}

function updatePlayCamera(dt) {
  const aspect = camera.aspect;
  const pull = pullForAspect(aspect);
  const hx = hero.pos.x;
  const hz = hero.pos.z;
  camRig.desiredPos.set(hx * 0.34, 13.2 * pull, 11.4 * pull + hz * 0.38);
  camRig.desiredLook.set(hx * 0.46, 0.95, hz * 0.46 - 0.4);
  approachCamera(dt, 3.4, 4.4);
}

function updateEndingCamera(dt) {
  const hx = hero.pos.x;
  const hz = hero.pos.z;
  if (state === 'victory') {
    const a = worldTime * 0.1 + 0.5;
    camRig.desiredPos.set(hx + Math.sin(a) * 7.8, 5.6 + Math.sin(worldTime * 0.3) * 0.35, hz + Math.cos(a) * 9.4);
    camRig.desiredLook.set(hx, 1.75, hz);
  } else {
    camRig.desiredPos.set(hx + Math.sin(worldTime * 0.12) * 4.6, 8.6, hz + 12.2);
    camRig.desiredLook.set(hx, 0.8, hz);
  }
  approachCamera(dt, 1.8, 2.6);
}

function approachCamera(dt, posRate, lookRate) {
  if (camSnap) {
    camRig.pos.copy(camRig.desiredPos);
    camRig.look.copy(camRig.desiredLook);
    camSnap = false;
  } else {
    camRig.pos.lerp(camRig.desiredPos, 1 - Math.exp(-posRate * dt));
    camRig.look.lerp(camRig.desiredLook, 1 - Math.exp(-lookRate * dt));
  }
  camShake *= Math.exp(-6.5 * dt);
  if (camShake < 0.002) camShake = 0;
  const s = camShake;
  camera.position.set(
    camRig.pos.x + (Math.random() - 0.5) * s * 0.7,
    camRig.pos.y + (Math.random() - 0.5) * s * 0.5,
    camRig.pos.z + (Math.random() - 0.5) * s * 0.5,
  );
  _v1.set(camRig.look.x + (Math.random() - 0.5) * s * 0.35, camRig.look.y + (Math.random() - 0.5) * s * 0.25, camRig.look.z);
  camera.lookAt(_v1);
}

/* ═══════════════════════════════════════════════════════════════
   Audio UI
   ═══════════════════════════════════════════════════════════════ */
function modeLabel() {
  if (audioSettings.muted) return 'Muted';
  if (!audioSettings.music) return 'Music switched off';
  switch (audio.mode) {
    case 'title': return 'Title theme';
    case 'battle': return 'Battle theme';
    case 'boss': return 'Boss theme';
    case 'victory': return 'Victory fanfare';
    case 'defeat': return 'Defeat dirge';
    default: return 'Silence';
  }
}

function syncAudioUI() {
  const muted = audioSettings.muted;
  document.querySelectorAll('[data-sound-icon]').forEach((el) => el.classList.toggle('is-muted', muted));
  document.querySelectorAll('[data-sound-icon]').forEach((el) => {
    const btn = el.closest('button');
    if (btn) {
      btn.setAttribute('aria-label', muted ? 'Unmute audio' : 'Mute audio');
      btn.setAttribute('title', muted ? 'Unmute (M)' : 'Mute (M)');
    }
  });
  els.btnMuteAll.setAttribute('aria-checked', String(!muted));
  els.btnMusicToggle.setAttribute('aria-checked', String(audioSettings.music));
  els.btnSfxToggle.setAttribute('aria-checked', String(audioSettings.sfx));
  els.musicRow.classList.toggle('is-off', !audioSettings.music);
  els.sfxRow.classList.toggle('is-off', !audioSettings.sfx);

  const mv = Math.round(audioSettings.musicVol * 100);
  const sv = Math.round(audioSettings.sfxVol * 100);
  els.sliderMusic.value = String(mv);
  els.sliderSfx.value = String(sv);
  els.sliderMusic.style.setProperty('--val', `${mv}%`);
  els.sliderSfx.style.setProperty('--val', `${sv}%`);
  els.musicPct.textContent = `${mv}%`;
  els.sfxPct.textContent = `${sv}%`;
  els.musicState.textContent = modeLabel();
}

function toggleMute() {
  ensureAudio();
  audioSettings.muted = !audioSettings.muted;
  applyAudioSettings();
  saveAudioSettings();
  syncAudioUI();
  if (!audioSettings.muted) audio.play('uiClick');
}

/* ═══════════════════════════════════════════════════════════════
   HUD helpers
   ═══════════════════════════════════════════════════════════════ */
function setText(el, text) {
  if (el && el.textContent !== text) el.textContent = text;
}

function updateHpUI() {
  const hp = Math.max(0, hero.hp);
  ui.hpShown = hp;
  els.hpFill.style.width = `${(hp / MAX_HP) * 100}%`;
  els.hpText.textContent = String(Math.ceil(hp));
  const low = hp <= 25 && hero.alive;
  if (low !== ui.lastLow) {
    ui.lastLow = low;
    els.statusPanel.classList.toggle('is-low', low);
  }
}

function updateDashUI() {
  const ready = hero.dashCd <= 0.001;
  const pct = ready ? 1 : 1 - hero.dashCd / DASH_CD;
  els.dashFill.style.width = `${(pct * 100).toFixed(1)}%`;
  const shown = ready ? 1 : 0;
  if (shown !== ui.dashCdShown) {
    ui.dashCdShown = shown;
    els.dashMini.classList.toggle('is-ready', ready);
  }
  const cdPct = Math.round((hero.dashCd / DASH_CD) * 100);
  els.btnDash.classList.toggle('is-cooling', !ready);
  if (cdPct !== ui.dashBtnPct) {
    ui.dashBtnPct = cdPct;
    els.btnDash.style.setProperty('--cd', `${cdPct}%`);
  }
}

function updateScoreUI() {
  if (game.score !== ui.lastScore) {
    ui.lastScore = game.score;
    els.scoreVal.textContent = String(game.score).padStart(6, '0');
  }
  if (game.aether !== ui.lastAether) {
    ui.lastAether = game.aether;
    els.aetherVal.textContent = String(game.aether);
  }
}

function updateKiUI(force = false) {
  if (!els.kiFill) return;
  const st = currentStage();
  const val = Math.floor(ki.value);
  const next = canAscend(ki.stage) ? nextStage(ki.stage) : null;
  const ready =
    !!next &&
    ki.value >= next.threshold &&
    hero.alive &&
    state === 'playing' &&
    !run.bossDefeated;
  const pct = THREE.MathUtils.clamp((ki.value / KI_MAX) * 100, 0, 100);

  if (force || ki.stage !== ui.kiStageShown) {
    ui.kiStageShown = ki.stage;
    els.kiStage.textContent = st.name;
    els.kiRow.style.setProperty('--ki-color', `#${st.color.toString(16).padStart(6, '0')}`);
    els.kiRow.style.setProperty('--ki-hair', `#${st.hair.toString(16).padStart(6, '0')}`);
    els.kiRow.dataset.stage = st.id;
    els.ascendLabel.textContent = next ? next.name : 'MAX';
    if (els.touchKiLabel) els.touchKiLabel.textContent = next ? next.name : 'ULTRA';
    ui.kiReadyShown = null;
  }
  if (force || val !== ui.kiShown || Math.abs(pct - (ui.kiPctShown ?? -1)) > 0.35) {
    ui.kiShown = val;
    ui.kiPctShown = pct;
    els.kiValue.textContent = String(val).padStart(2, '0');
    els.kiFill.style.width = `${pct.toFixed(1)}%`;
  }
  if (force || ready !== ui.kiReadyShown) {
    ui.kiReadyShown = ready;
    els.kiRow.classList.toggle('is-ready', ready);
    els.btnAscend.classList.toggle('is-ready', ready);
    els.btnAscend.disabled = !ready;
    if (els.btnKi) {
      els.btnKi.classList.toggle('is-ready', ready);
      els.btnKi.disabled = !ready;
    }
  }
}

function updateComboChip(resetOnly = false) {
  const show = game.chain >= 2;
  els.combo.classList.toggle('is-active', show);
  els.combo.setAttribute('aria-hidden', String(!show));
  if (resetOnly) {
    ui.lastCombo = game.chain;
    return;
  }
  if (game.chain !== ui.lastCombo) {
    ui.lastCombo = game.chain;
    els.comboNum.textContent = String(game.chain);
    if (show) {
      els.combo.classList.remove('pop');
      void els.combo.offsetWidth;
      els.combo.classList.add('pop');
    }
  }
}

function updateWavePips() {
  const pips = els.wavePips.children;
  for (let i = 0; i < pips.length; i++) {
    pips[i].classList.toggle('is-done', i < run.waveIndex);
    pips[i].classList.toggle('is-active', i === run.waveIndex);
  }
}

function updateWaveMeta() {
  const list = waves();
  const wave = list[Math.max(0, run.waveIndex)] || list[0];
  setText(els.waveLabel, `WAVE ${waveRoman(run.waveIndex)} / ${waveTotal()}`);
  setText(els.waveName, wave.name);
  let alive = 0;
  for (const e of enemies) if (e.state !== 'dead') alive++;
  let foes = alive + (run.wavePhase === 'fight' ? run.queue.length : 0);
  if (run.wavePhase === 'idle') foes = list[0].queue.length;
  if (run.wavePhase === 'clear' || run.bossDefeated) foes = 0;
  const label = `${foes} FOE${foes === 1 ? '' : 'S'} REMAIN`;
  if (foes !== ui.foesShown) {
    ui.foesShown = foes;
    els.foesLeft.textContent = label;
  }
  updateWavePips();
}

function announce(eyebrow, title, sub) {
  els.annEyebrow.textContent = eyebrow;
  els.annTitle.textContent = title;
  els.annSub.textContent = sub;
  els.announce.classList.remove('is-show');
  void els.announce.offsetWidth;
  els.announce.classList.add('is-show');
}

function clearAnnounce() {
  els.announce.classList.remove('is-show');
}

function showToast(text, ms = 1900) {
  els.toast.textContent = text;
  els.toast.classList.add('is-show');
  clearTimeout(ui.toastTimer);
  ui.toastTimer = setTimeout(() => els.toast.classList.remove('is-show'), ms);
}

function projectToScreen(pos) {
  _v2.copy(pos).project(camera);
  if (_v2.z > 1 || _v2.z < -1) return null;
  return {
    x: (_v2.x * 0.5 + 0.5) * window.innerWidth,
    y: (-_v2.y * 0.5 + 0.5) * window.innerHeight,
  };
}

function spawnPopup(pos, text, cls = '', dxRange = 18) {
  const p = projectToScreen(pos);
  if (!p) return;
  const el = document.createElement('span');
  el.className = `dmg-num ${cls}`.trim();
  el.textContent = text;
  el.style.left = `${p.x + (Math.random() - 0.5) * 34}px`;
  el.style.top = `${p.y + (Math.random() - 0.5) * 14}px`;
  el.style.setProperty('--dx', `${((Math.random() - 0.5) * 2 * dxRange).toFixed(1)}px`);
  els.damage.appendChild(el);
  setTimeout(() => el.remove(), 1000);
}

function updateBossHud(dt) {
  const boss = game.boss;
  const active = !!boss && (boss.state !== 'dead' || run.victoryTimer > 0.9);
  if (active !== ui.bossActive) {
    ui.bossActive = active;
    els.bossWrap.classList.toggle('is-active', active);
    els.bossWrap.setAttribute('aria-hidden', String(!active));
    if (active) ui.bossLag = 1;
  }
  if (!boss) return;
  const ratio = THREE.MathUtils.clamp(boss.hp / boss.maxHp, 0, 1);
  els.bossFill.style.width = `${(ratio * 100).toFixed(2)}%`;
  els.bossPct.textContent = `${Math.ceil(ratio * 100)}%`;
  ui.bossLag = damp(ui.bossLag, ratio, 3.2, dt);
  if (ui.bossLag < ratio) ui.bossLag = ratio;
  els.bossLag.style.width = `${(ui.bossLag * 100).toFixed(2)}%`;
}

function updateHudLive(dt) {
  // Delayed HP ghost bar
  ui.hpLag = damp(ui.hpLag, hero.hp, 3.6, dt);
  if (ui.hpLag < hero.hp) ui.hpLag = hero.hp;
  if (Math.abs(ui.hpLag - hero.hp) < 0.05) ui.hpLag = hero.hp;
  els.hpLag.style.width = `${(ui.hpLag / MAX_HP) * 100}%`;
  updateDashUI();
  updateBossHud(dt);
  // Hurt / low-health vignette
  vignette *= Math.exp(-4.6 * dt);
  if (vignette < 0.004) vignette = 0;
  let low = 0;
  if (hero.alive && hero.hp <= 30 && (state === 'playing')) {
    low = 0.22 + Math.sin(worldTime * 4.2) * 0.08;
  }
  const v = Math.min(1, Math.max(vignette, low));
  if (Math.abs(v - ui.vignetteShown) > 0.004) {
    ui.vignetteShown = v;
    els.hurt.style.opacity = v.toFixed(3);
  }
}

/* ═══════════════════════════════════════════════════════════════
   State transitions, modals & audio panel
   ═══════════════════════════════════════════════════════════════ */
function setState(next) {
  state = next;
  document.body.dataset.state = next;
  els.title.classList.toggle('is-active', next === 'title');
  const hudVisible = next === 'playing' || next === 'paused' || next === 'defeat' || next === 'victory';
  els.hud.classList.toggle('is-hidden', !hudVisible);
  syncAudioUI();
}

function hideModals() {
  els.pause.hidden = true;
  els.retry.hidden = true;
  els.victory.hidden = true;
  els.audioModal.hidden = true;
}

function buildWavePips() {
  els.wavePips.innerHTML = waves().map(() => '<span></span>').join('');
}

function clearRunActors() {
  for (const e of enemies) {
    scene.remove(e.model.group);
    disposeEnemyModel(e.model);
  }
  enemies.length = 0;
  game.boss = null;
  for (const p of pickups) {
    scene.remove(p.root);
    p.glow.material.dispose?.();
  }
  pickups.length = 0;
  if (fx) fx.clear();
  ui.bossActive = false;
  els.bossWrap.classList.remove('is-active');
  els.bossWrap.setAttribute('aria-hidden', 'true');
}

function resetRunState() {
  clearRunActors();
  clearInput();
  Object.assign(game, { chain: 0, comboTimer: 0, bestChain: 0, score: 0, aether: 0, kills: 0, boss: null, bossPhase: 0 });
  Object.assign(run, { waveIndex: -1, queue: [], spawnTimer: 0, wavePhase: 'idle', waveDelay: 0.9, bossDefeated: false, victoryTimer: 0 });
  Object.assign(hero, {
    hp: MAX_HP, alive: true, facing: 0, moveX: 0, moveZ: 0, moveBlend: 0,
    attack: null, buffered: false, lastCombo: 0, graceTimer: 0, attackRecover: 0,
    dashT: 0, dashCd: 0, trailAcc: 0, iframes: 0, hurtT: 0, deadT: 0, victoryT: 0, deathTimer: 0,
  });
  hero.knock.set(0, 0, 0);
  hero.dashDir.set(0, 0, -1);
  hero.pos.set(0, 0, 1.9);
  heroRig.root.rotation.set(0, 0, 0);
  heroRig.visual.rotation.set(0, 0, 0);
  heroRig.visual.visible = true;
  heroRig.visual.scale.setScalar(0.93);
  heroLight.intensity = HERO_LIGHT_BASE;
  heroLight.color.setHex(KI_STAGES[0].color);
  ki.value = 0;
  ki.stage = 0;
  ki.peakStage = 0;
  ki.ready = false;
  ki.charge = 0;
  applyHeroForm(heroRig, KI_STAGES[0], 0, true);
  runTime = 0;
  worldBossMode = 0;
  hitstop = 0;
  camShake = 0;
  vignette = 0;
  victoryFxT = 0;
  ui.hpLag = MAX_HP;
  ui.bossLag = 1;
  ui.bossActive = false;
  ui.lastCombo = -1;
  ui.lastScore = -1;
  ui.lastAether = -1;
  ui.foesShown = -1;
  ui.hpShown = -1;
  ui.lastLow = false;
  ui.vignetteShown = -1;
  ui.kiShown = -1;
  ui.kiStageShown = -1;
  ui.kiReadyShown = null;
  els.hurt.style.opacity = '0';
  els.kiFlash.classList.remove('is-on');
  els.damage.innerHTML = '';
  els.combo.classList.remove('is-active', 'pop');
  els.comboNum.textContent = '0';
  els.kiRow.classList.remove('is-ready', 'is-denied');
  els.bossName.textContent = currentEncounter.boss.name.toUpperCase();
  els.bossPhase.textContent = currentEncounter.boss.title;
  clearAnnounce();
  buildWavePips();
  updateHpUI();
  updateScoreUI();
  updateComboChip(true);
  updateDashUI();
  updateKiUI(true);
  updateWaveMeta();
  updateBossHud(0.016);
}

function finishBoot() {
  if (state !== 'loading') return;
  if (!heroRig || !world) return;
  resetRunState();
  renderEncounterSelect();
  world.applyTheme(currentEncounter.theme);
  setState('title');
  audio.setMode('title');
  camSnap = true;
  els.boot.classList.add('is-done');
  setTimeout(() => { els.boot.style.display = 'none'; }, 900);
}

function startRun() {
  if (!heroRig || !world) return;
  ensureAudio();
  hideModals();
  resetRunState();
  world.applyTheme(currentEncounter.theme);
  camSnap = false;
  setState('playing');
  audio.setPaused(false);
  audio.setMode('battle');
  audio.setIntensity(0.3);
  audio.play('uiClick');
}

function pauseGame() {
  if (state !== 'playing' || run.bossDefeated) return;
  clearInput();
  els.pauseWave.textContent = `${waveRoman(run.waveIndex)} / ${waveTotal()}`;
  els.pauseScore.textContent = String(game.score);
  els.pause.hidden = false;
  setState('paused');
  audio.setPaused(true);
  audio.play('uiBack');
  setTimeout(() => $('btn-resume')?.focus({ preventScroll: true }), 60);
}

function resumeGame() {
  if (state !== 'paused') return;
  els.pause.hidden = true;
  clearInput();
  setState('playing');
  audio.setPaused(false);
  audio.play('uiClick');
}

function quitToTitle() {
  hideModals();
  audio.setPaused(false);
  audio.setMode('title');
  resetRunState();
  renderEncounterSelect();
  if (world) world.applyTheme(currentEncounter.theme);
  camSnap = false;
  setState('title');
  audio.play('uiBack');
}

function openAudioModal() {
  ensureAudio();
  syncAudioUI();
  els.audioModal.hidden = false;
  audio.play('uiClick');
}

function closeAudioModal() {
  if (els.audioModal.hidden) return;
  els.audioModal.hidden = true;
  audio.play('uiBack');
}

function showDefeat() {
  if (state === 'defeat') return;
  clearInput();
  setState('defeat');
  audio.setPaused(false);
  audio.setMode('defeat');
  els.retryWave.textContent = `${ROMAN[Math.max(0, run.waveIndex)]} / V`;
  els.retryKills.textContent = String(game.kills);
  els.retryScore.textContent = String(game.score);
  els.retry.hidden = false;
  clearAnnounce();
  setTimeout(() => $('btn-retry-again')?.focus({ preventScroll: true }), 80);
}

function showVictory() {
  if (state === 'victory') return;
  clearInput();
  setState('victory');
  audio.setPaused(false);
  audio.setMode('victory');
  const mins = Math.floor(runTime / 60);
  const secs = Math.floor(runTime % 60);
  els.victoryTime.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  els.victoryKills.textContent = String(game.kills);
  els.victoryChain.textContent = String(game.bestChain);
  els.victoryScore.textContent = String(game.score);
  const rank = game.score >= 6200 ? 'S' : game.score >= 4800 ? 'A' : game.score >= 3400 ? 'B' : 'C';
  els.victoryRank.textContent = rank;
  els.victory.hidden = false;
  clearAnnounce();
  setTimeout(() => $('btn-victory-again')?.focus({ preventScroll: true }), 80);
}

/* ═══════════════════════════════════════════════════════════════
   Input — keyboard, mouse, touch joystick & buttons
   ═══════════════════════════════════════════════════════════════ */
let joyPointer = null;

function resetJoystick() {
  joyPointer = null;
  input.joyX = 0;
  input.joyY = 0;
  els.joystick.classList.remove('is-active');
  els.joystickKnob.style.transform = 'translate(0px, 0px)';
}

function clearInput() {
  keys.clear();
  input.joyX = 0;
  input.joyY = 0;
  input.attackKey = false;
  input.attackPointer = false;
  input.attackTouch = false;
  resetJoystick();
  els.btnAttack.classList.remove('is-pressed');
  els.btnDash.classList.remove('is-pressed');
}

function attackHeld() {
  return input.attackKey || input.attackPointer || input.attackTouch;
}

function getMoveInput() {
  let x = input.joyX;
  let z = input.joyY;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) x -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) x += 1;
  if (keys.has('KeyW') || keys.has('ArrowUp')) z -= 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) z += 1;
  const len = Math.hypot(x, z);
  if (len > 1) {
    x /= len;
    z /= len;
  }
  return { x, z, active: len > 0.12 };
}

function onKeyDown(e) {
  const code = e.code;
  if (code === 'Space' || code.startsWith('Arrow')) e.preventDefault();
  if (e.repeat) return;
  ensureAudio();

  if (code === 'KeyM') { toggleMute(); return; }
  if (code === 'Escape' || code === 'KeyP') {
    if (!els.audioModal.hidden) { closeAudioModal(); return; }
    if (state === 'playing') pauseGame();
    else if (state === 'paused') resumeGame();
    return;
  }
  if (!els.audioModal.hidden) return;

  if (code === 'Space' || code === 'KeyJ') {
    if (state === 'title') { startRun(); return; }
    if (state === 'paused') { resumeGame(); return; }
    if (state === 'defeat' || state === 'victory') { startRun(); return; }
    if (state === 'playing') {
      input.attackKey = true;
      requestAttack();
    }
    return;
  }
  if (code === 'Enter') {
    if (state === 'title' || state === 'defeat' || state === 'victory') startRun();
    else if (state === 'paused') resumeGame();
    return;
  }
  if (code === 'ShiftLeft' || code === 'ShiftRight' || code === 'KeyK') {
    if (state === 'playing') triggerDash();
    return;
  }
  if (code === 'KeyR' && (state === 'paused' || state === 'defeat' || state === 'victory')) {
    startRun();
    return;
  }
  if (state === 'playing') keys.add(code);
}

function onKeyUp(e) {
  keys.delete(e.code);
  if (e.code === 'Space' || e.code === 'KeyJ') input.attackKey = false;
}

window.addEventListener('keydown', onKeyDown);
window.addEventListener('keyup', onKeyUp);
window.addEventListener('blur', clearInput);
document.addEventListener('visibilitychange', () => {
  if (document.hidden && state === 'playing' && !run.bossDefeated) pauseGame();
});

els.canvas.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  ensureAudio();
  if (state !== 'playing') return;
  e.preventDefault();
  input.attackPointer = true;
  requestAttack();
});
window.addEventListener('pointerup', () => { input.attackPointer = false; });
els.canvas.addEventListener('pointercancel', () => { input.attackPointer = false; });
els.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

/* Joystick */
function updateJoystickFromEvent(e) {
  const rect = els.joystick.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const max = rect.width * 0.31;
  let dx = e.clientX - cx;
  let dy = e.clientY - cy;
  const len = Math.hypot(dx, dy);
  if (len > max) {
    dx = (dx / len) * max;
    dy = (dy / len) * max;
  }
  input.joyX = dx / max;
  input.joyY = dy / max;
  els.joystickKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
}

els.joystick.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  e.preventDefault();
  ensureAudio();
  joyPointer = e.pointerId;
  try { els.joystick.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  els.joystick.classList.add('is-active');
  updateJoystickFromEvent(e);
});
els.joystick.addEventListener('pointermove', (e) => {
  if (e.pointerId !== joyPointer) return;
  e.preventDefault();
  updateJoystickFromEvent(e);
});
const endJoy = (e) => {
  if (joyPointer !== null && e.pointerId !== joyPointer) return;
  resetJoystick();
};
els.joystick.addEventListener('pointerup', endJoy);
els.joystick.addEventListener('pointercancel', endJoy);
els.joystick.addEventListener('lostpointercapture', endJoy);

/* Touch attack */
let touchAttackPointer = null;
els.btnAttack.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  e.preventDefault();
  ensureAudio();
  if (state !== 'playing') return;
  touchAttackPointer = e.pointerId;
  try { els.btnAttack.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  els.btnAttack.classList.add('is-pressed');
  input.attackTouch = true;
  requestAttack();
});
const endTouchAttack = (e) => {
  if (touchAttackPointer !== null && e.pointerId !== touchAttackPointer) return;
  touchAttackPointer = null;
  input.attackTouch = false;
  els.btnAttack.classList.remove('is-pressed');
};
els.btnAttack.addEventListener('pointerup', endTouchAttack);
els.btnAttack.addEventListener('pointercancel', endTouchAttack);
els.btnAttack.addEventListener('lostpointercapture', endTouchAttack);
els.btnAttack.addEventListener('contextmenu', (e) => e.preventDefault());

/* Touch dash */
els.btnDash.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  e.preventDefault();
  ensureAudio();
  els.btnDash.classList.add('is-pressed');
  setTimeout(() => els.btnDash.classList.remove('is-pressed'), 150);
  if (state === 'playing') triggerDash();
});
els.btnDash.addEventListener('contextmenu', (e) => e.preventDefault());

/* UI bindings */
$('btn-play').addEventListener('click', startRun);
$('btn-title-audio').addEventListener('click', openAudioModal);
$('btn-title-mute').addEventListener('click', toggleMute);
els.btnHudPause.addEventListener('click', pauseGame);
$('btn-hud-mute').addEventListener('click', toggleMute);
$('btn-resume').addEventListener('click', resumeGame);
$('btn-pause-retry').addEventListener('click', startRun);
els.pauseAudio.addEventListener('click', openAudioModal);
$('btn-pause-quit').addEventListener('click', quitToTitle);
$('btn-retry-again').addEventListener('click', startRun);
$('btn-retry-audio').addEventListener('click', openAudioModal);
$('btn-retry-title').addEventListener('click', quitToTitle);
$('btn-victory-again').addEventListener('click', startRun);
$('btn-victory-audio').addEventListener('click', openAudioModal);
$('btn-victory-title').addEventListener('click', quitToTitle);
$('btn-audio-x').addEventListener('click', closeAudioModal);
$('btn-audio-close').addEventListener('click', closeAudioModal);
els.audioModal.addEventListener('pointerdown', (e) => {
  if (e.target === els.audioModal) closeAudioModal();
});

els.btnMuteAll.addEventListener('click', toggleMute);
els.btnMusicToggle.addEventListener('click', () => {
  ensureAudio();
  audioSettings.music = !audioSettings.music;
  applyAudioSettings();
  saveAudioSettings();
  syncAudioUI();
  playUi('uiClick');
});
els.btnSfxToggle.addEventListener('click', () => {
  ensureAudio();
  audioSettings.sfx = !audioSettings.sfx;
  applyAudioSettings();
  saveAudioSettings();
  syncAudioUI();
  if (audioSettings.sfx) audio.play('uiClick');
});
els.sliderMusic.addEventListener('input', () => {
  audioSettings.musicVol = Number(els.sliderMusic.value) / 100;
  applyAudioSettings();
  saveAudioSettings();
  syncAudioUI();
});
els.sliderSfx.addEventListener('input', () => {
  audioSettings.sfxVol = Number(els.sliderSfx.value) / 100;
  applyAudioSettings();
  saveAudioSettings();
  syncAudioUI();
});
els.sliderSfx.addEventListener('change', () => playUi('pickup'));

document.querySelectorAll('[data-sfx]').forEach((btn) => {
  btn.addEventListener('click', () => playUi('uiClick'));
});
window.addEventListener('pointerdown', ensureAudio, { capture: true });

/* ═══════════════════════════════════════════════════════════════
   Combat helpers
   ═══════════════════════════════════════════════════════════════ */
const sfxGate = {};
function playSfx(name, gap = 0.04) {
  const now = performance.now() / 1000;
  if ((sfxGate[name] ?? -10) > now - gap) return;
  sfxGate[name] = now;
  audio.play(name);
}

function clampArena(pos, margin = 0) {
  const max = Math.max(0.2, PLAY_RADIUS - margin);
  const d = Math.hypot(pos.x, pos.z);
  if (d > max) {
    pos.x = (pos.x / d) * max;
    pos.z = (pos.z / d) * max;
  }
}

function aliveEnemyCount() {
  let n = 0;
  for (const e of enemies) if (e.state !== 'dead') n++;
  return n;
}

function nearestEnemy(pos, maxDist) {
  let best = null;
  let bestScore = Infinity;
  for (const e of enemies) {
    if (e.state === 'dead') continue;
    const d = Math.hypot(e.pos.x - pos.x, e.pos.z - pos.z) - e.radius * 0.75;
    if (d > maxDist) continue;
    // prefer enemies that are actually engaged rather than still emerging
    const bias = e.state === 'spawn' ? 1.2 : 0;
    if (d + bias < bestScore) {
      bestScore = d + bias;
      best = e;
    }
  }
  return best;
}

/* ═══════════════════════════════════════════════════════════════
   Enemies
   ═══════════════════════════════════════════════════════════════ */
function spawnEnemy(type, opts = {}) {
  const cfg = ENEMY_TYPES[type];
  const model = createEnemyModel(type);
  scene.add(model.group);

  let x = opts.x;
  let z = opts.z;
  if (x === undefined || z === undefined) {
    if (type === 'boss') {
      x = 0; z = -4.4;
    } else {
      for (let tries = 0; tries < 14; tries++) {
        const a = Math.random() * TAU;
        const r = 6.6 + Math.random() * 4.0;
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
        if (Math.hypot(x - hero.pos.x, z - hero.pos.z) > 4.8) break;
      }
    }
  }
  const pos = new THREE.Vector3(x, 0, z);
  clampArena(pos, cfg.radius * 0.6 + 0.1);
  const facing = Math.atan2(hero.pos.x - pos.x, hero.pos.z - pos.z);
  const spawnDur = type === 'boss' ? 0.95 : 0.55;

  const enemy = {
    type,
    cfg,
    model,
    pos,
    facing,
    radius: cfg.radius,
    hp: cfg.hp,
    maxHp: cfg.hp,
    state: 'spawn',
    stateT: 0,
    spawnT: 0,
    spawnDur,
    cooldown: 0.5 + Math.random() * 0.65,
    hitFlash: 0,
    deadT: 0,
    knock: new THREE.Vector3(),
    attackType: 'swipe',
    windupDur: 0.5,
    strikeDur: 0.16,
    recoverDur: cfg.recover,
    attackRadius: cfg.range,
    damage: cfg.damage,
    hitDone: false,
    moved: false,
    attackCount: 0,
    slamNext: true,
    summon1: false,
    summon2: false,
    trailAcc: 0,
    lungeStart: new THREE.Vector3(),
    lungeEnd: new THREE.Vector3(),
  };

  model.group.position.copy(pos);
  model.group.rotation.y = facing;
  setEnemyHealthBar(model, 1, false);
  enemies.push(enemy);

  if (type === 'boss') {
    game.boss = enemy;
    ui.bossLag = 1;
    fx.ring(pos, { color: 0xff3d8a, from: 0.4, to: 4.3, duration: 0.9, thickness: 0.1, opacity: 0.85, ease: 'out', height: 0.055 });
    fx.ring(pos, { color: 0xb070ff, from: 4.3, to: 0.45, duration: 0.9, thickness: 0.05, opacity: 0.55, ease: 'in', height: 0.06 });
    fx.sparkBurst({ x: pos.x, y: 1.2, z: pos.z }, { count: 36, color: 0xff4f9a, color2: 0xb070ff, speed: 8, size: 0.5, life: 0.9, gravity: -4, up: 0.6, radius: 0.5 });
    fx.puff(pos, { count: 14, color: 0x5a3d9a, color2: 0x1d1438, size: 2, life: 1.0, up: 0.8, radius: 1.6, alpha: 0.35, speed: 3 });
    playSfx('bossRoar', 0.3);
    addShake(0.95);
    updateBossHud(0.016);
  } else {
    fx.ring(pos, { color: 0xff4f9a, from: 0.2, to: 1.5, duration: spawnDur, thickness: 0.16, opacity: 0.8, height: 0.05 });
    fx.sparkBurst({ x: pos.x, y: 1.0, z: pos.z }, { count: 10, color: 0xff4f9a, color2: 0x9b6bff, speed: 3.2, size: 0.28, life: 0.6, gravity: -2, up: 0.4, radius: 0.35 });
    fx.puff(pos, { count: 5, color: 0x4a3380, color2: 0x1a1233, size: 0.9, life: 0.7, up: 0.4, radius: 0.35, alpha: 0.28 });
    playSfx('portal', 0.26);
    playSfx('spawnPop', 0.12);
  }
  updateWaveMeta();
  return enemy;
}

function startEnemyAttack(e) {
  e.state = 'windup';
  e.stateT = 0;
  e.hitDone = false;
  e.attackCount++;
  const pos = new THREE.Vector3(e.pos.x, 0, e.pos.z);

  if (e.type === 'boss') {
    const enraged = e.hp / e.maxHp < 0.34;
    const useSlam = e.attackCount === 1 ? true : e.slamNext;
    e.slamNext = !useSlam;
    e.attackType = useSlam ? 'slam' : 'swipe';
    e.windupDur = (useSlam ? 1.0 : 0.74) * (enraged ? 0.86 : 1);
    e.strikeDur = useSlam ? 0.2 : 0.16;
    e.recoverDur = (useSlam ? 0.95 : 0.64) * (enraged ? 0.85 : 1);
    e.attackRadius = useSlam ? 4.15 : 3.3;
    e.damage = useSlam ? 22 : 16;
    fx.ring(pos, { color: useSlam ? 0xff3d8a : 0xff8a55, from: 0.35, to: e.attackRadius, duration: e.windupDur, thickness: useSlam ? 0.075 : 0.1, opacity: 0.82, ease: 'in', height: 0.056 });
    if (useSlam) fx.ring(pos, { color: 0xffd0dd, from: e.attackRadius, to: 0.55, duration: e.windupDur, thickness: 0.035, opacity: 0.55, ease: 'in', height: 0.06 });
    audio.play('telegraph');
    return;
  }

  if (e.type === 'stalker') {
    e.attackType = 'lunge';
    const dx = hero.pos.x - e.pos.x;
    const dz = hero.pos.z - e.pos.z;
    const dist = Math.hypot(dx, dz) || 1;
    const k = Math.min(1, 7.2 / dist);
    e.lungeStart.copy(e.pos);
    e.lungeEnd.set(e.pos.x + dx * k, 0, e.pos.z + dz * k);
    clampArena(e.lungeEnd, 0.4);
    e.facing = Math.atan2(dx, dz);
    e.attackRadius = 1.72;
    e.damage = e.cfg.damage;
    e.windupDur = 0.46;
    e.strikeDur = 0.14;
    e.recoverDur = e.cfg.recover;
    fx.ring(e.lungeEnd, { color: 0xff5478, from: 0.25, to: e.attackRadius, duration: e.windupDur, thickness: 0.12, opacity: 0.75, ease: 'in', height: 0.058 });
    playSfx('telegraph', 0.22);
    return;
  }

  e.attackType = 'swipe';
  if (e.type === 'brute') {
    e.attackRadius = 2.6;
    e.windupDur = 0.8;
    e.strikeDur = 0.17;
    e.recoverDur = e.cfg.recover;
    e.damage = e.cfg.damage;
    fx.ring(pos, { color: 0xff7a4d, from: 0.25, to: e.attackRadius, duration: e.windupDur, thickness: 0.1, opacity: 0.72, ease: 'in', height: 0.056 });
  } else {
    e.attackRadius = 2.05;
    e.windupDur = 0.54;
    e.strikeDur = 0.16;
    e.recoverDur = e.cfg.recover;
    e.damage = e.cfg.damage;
    fx.ring(pos, { color: 0xff4f9a, from: 0.25, to: e.attackRadius, duration: e.windupDur, thickness: 0.15, opacity: 0.64, ease: 'in', height: 0.055 });
  }
  playSfx('telegraph', 0.3);
}

function startEnemyStrike(e) {
  e.state = 'strike';
  e.stateT = 0;
  e.hitDone = false;
  e.trailAcc = 0;
  const pos = e.pos;

  if (e.type === 'boss' && e.attackType === 'slam') {
    audio.play('bossSlam');
    playSfx('shockwave', 0.1);
    addShake(1.15);
    fx.ring(pos, { color: 0xff5b9d, from: 0.5, to: 4.7, duration: 0.52, thickness: 0.1, opacity: 1, ease: 'out', height: 0.058 });
    fx.ring(pos, { color: 0xffd6a0, from: 0.2, to: 3.2, duration: 0.36, thickness: 0.2, opacity: 0.85, ease: 'out', height: 0.064 });
    fx.ring(pos, { color: 0xffb0c8, from: 4.3, to: 0.6, duration: 0.45, thickness: 0.045, opacity: 0.6, ease: 'in', height: 0.066 });
    fx.sparkBurst({ x: pos.x, y: 0.35, z: pos.z }, { count: 40, color: 0xff4f9a, color2: 0xffd27a, speed: 10, size: 0.45, life: 0.65, gravity: -5, up: 0.6, radius: 1.0 });
    fx.puff(pos, { count: 18, color: 0x6b4aa5, color2: 0x201438, size: 2.2, life: 1.1, up: 0.9, radius: 2.4, alpha: 0.32, speed: 4 });
  } else if (e.type === 'boss') {
    audio.play('swing1');
    addShake(0.5);
    fx.slash(pos, e.facing, 0, 0xff6b9a);
    fx.sparkBurst({ x: pos.x + Math.sin(e.facing) * 2.3, y: 1.5, z: pos.z + Math.cos(e.facing) * 2.3 }, { count: 14, color: 0xff5b9d, color2: 0xffd6a0, speed: 5, size: 0.36, life: 0.45, gravity: -5, up: 0.3, radius: 0.7 });
  } else if (e.type === 'brute') {
    audio.play('swing1');
    addShake(0.34);
    fx.ring(pos, { color: 0xff9a5c, from: 0.4, to: e.attackRadius, duration: 0.28, thickness: 0.18, opacity: 0.7, height: 0.058 });
    fx.puff(pos, { count: 8, color: 0xd9a98d, color2: 0x7a536e, size: 1.1, life: 0.55, up: 0.4, radius: 0.9, alpha: 0.3, speed: 2.6 });
  } else if (e.type === 'grunt') {
    playSfx('swing0', 0.08);
    fx.ring(pos, { color: 0xff6b9b, from: 0.5, to: e.attackRadius, duration: 0.22, thickness: 0.22, opacity: 0.5, height: 0.058 });
  } else {
    fx.puff(pos, { count: 5, color: 0x8d6ee0, color2: 0x2a1b4f, size: 0.8, life: 0.4, up: 0.3, radius: 0.3, alpha: 0.25 });
  }
}

function resolveEnemyStrike(e) {
  if (!hero.alive) return;
  let cx = e.pos.x;
  let cz = e.pos.z;
  if (e.type === 'stalker') {
    cx = e.lungeEnd.x;
    cz = e.lungeEnd.z;
  }
  const dist = Math.hypot(hero.pos.x - cx, hero.pos.z - cz);
  if (dist <= e.attackRadius + 0.32) {
    hurtPlayer(e.damage, _v2.set(cx, 0, cz));
  }
}

function updateEnemies(dt, time) {
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    const model = e.model;
    e.hitFlash = Math.max(0, e.hitFlash - dt * 5.2);

    if (e.state === 'dead') {
      e.deadT += dt;
      const dead = Math.min(1, e.deadT / 0.42);
      model.group.position.copy(e.pos);
      animateEnemyModel(model, dt, time, { attack: -1, hit: e.hitFlash, dead, spawn: 1, moving: 0, idle: 0 });
      if (e.deadT > 0.56) {
        scene.remove(model.group);
        disposeEnemyModel(model);
        enemies.splice(i, 1);
      }
      continue;
    }

    // knockback impulse (velocity, exponentially damped)
    if (e.knock.lengthSq() > 0.02) {
      e.pos.x += e.knock.x * dt;
      e.pos.z += e.knock.z * dt;
      e.knock.multiplyScalar(Math.exp(-10 * dt));
      clampArena(e.pos, e.cfg.radius * 0.5);
    }

    let moving = 0;
    let attackProgress = -1;
    let spawnProgress = 1;

    if (e.state === 'spawn') {
      e.spawnT += dt;
      spawnProgress = Math.min(1, e.spawnT / e.spawnDur);
      if (e.spawnT >= e.spawnDur) {
        e.state = 'chase';
        e.stateT = 0;
        e.cooldown = 0.3 + Math.random() * 0.5;
      }
    } else if (run.bossDefeated) {
      // Cinematic hold after the Regent falls.
      e.facing = lerpAngle(e.facing, Math.atan2(hero.pos.x - e.pos.x, hero.pos.z - e.pos.z), 1 - Math.exp(-3 * dt));
    } else if (e.state === 'chase') {
      const dx = hero.pos.x - e.pos.x;
      const dz = hero.pos.z - e.pos.z;
      const dist = Math.hypot(dx, dz) || 1;
      const targetFacing = Math.atan2(dx, dz);
      e.facing = lerpAngle(e.facing, targetFacing, 1 - Math.exp(-7 * dt));
      e.cooldown -= dt;
      e.stateT += dt;
      const holdDist = e.type === 'boss' ? e.cfg.range * 0.82 : e.radius + 0.88;
      if (dist > holdDist && hero.alive) {
        let speed = e.cfg.speed;
        if (e.type === 'boss' && e.hp / e.maxHp < 0.34) speed *= 1.3;
        if (!hero.alive) speed *= 0.3;
        // Slight orbit drift for stalkers so packs don't stack in a straight line
        const orbit = e.type === 'stalker' ? Math.sin(time * 1.3 + e.attackCount * 2.1 + e.spawnT) * 0.35 : 0;
        const ux = dx / dist;
        const uz = dz / dist;
        const mx = ux - uz * orbit;
        const mz = uz + ux * orbit;
        const ml = Math.hypot(mx, mz) || 1;
        e.pos.x += (mx / ml) * speed * dt;
        e.pos.z += (mz / ml) * speed * dt;
        clampArena(e.pos, e.radius * 0.45);
        moving = 1;
      }
      if (hero.alive && dist <= e.cfg.range + 0.36 && e.cooldown <= 0) {
        startEnemyAttack(e);
      }
    } else if (e.state === 'windup') {
      e.stateT += dt;
      e.facing = lerpAngle(e.facing, Math.atan2(hero.pos.x - e.pos.x, hero.pos.z - e.pos.z), 1 - Math.exp(-(e.type === 'stalker' || e.attackType === 'lunge' ? 0 : 2.6) * dt));
      attackProgress = Math.min(0.35, (e.stateT / e.windupDur) * 0.35);
      if (e.stateT >= e.windupDur) startEnemyStrike(e);
    } else if (e.state === 'strike') {
      e.stateT += dt;
      const t = Math.min(1, e.stateT / e.strikeDur);
      attackProgress = 0.35 + t * 0.27;
      if (e.type === 'stalker') {
        const ease = 1 - Math.pow(1 - t, 2.4);
        e.pos.x = THREE.MathUtils.lerp(e.lungeStart.x, e.lungeEnd.x, ease);
        e.pos.z = THREE.MathUtils.lerp(e.lungeStart.z, e.lungeEnd.z, ease);
        e.trailAcc += dt;
        while (e.trailAcc > 0.02) {
          e.trailAcc -= 0.02;
          fx.sparkBurst({ x: e.pos.x, y: 1.0, z: e.pos.z }, { count: 2, color: 0xff5478, color2: 0x9b6bff, speed: 1.2, size: 0.28, life: 0.3, gravity: 0, up: 0.1, radius: 0.35 });
          fx.puff(e.pos, { count: 1, color: 0x543a8c, color2: 0x1d1436, size: 0.7, life: 0.32, up: 0.2, radius: 0.2, alpha: 0.22, speed: 0.6 });
        }
        if (t >= 1) clampArena(e.pos, e.radius * 0.45);
      } else if (e.type === 'boss' && e.attackType === 'slam') {
        // no movement; lingering ground tremor
      }
      if (!e.hitDone && e.stateT >= (e.attackType === 'slam' ? 0.1 : 0.06)) {
        e.hitDone = true;
        resolveEnemyStrike(e);
      }
      if (e.stateT >= e.strikeDur) {
        if (e.type === 'boss' && e.attackType === 'slam') {
          // dissolve the inner boss shock ring after impact; handled by fx
        }
        e.state = 'recover';
        e.stateT = 0;
      }
    } else if (e.state === 'recover') {
      e.stateT += dt;
      attackProgress = 0.62 + Math.min(1, e.stateT / e.recoverDur) * 0.38;
      if (e.stateT >= e.recoverDur) {
        e.state = 'chase';
        e.stateT = 0;
        let cd = e.cfg.cooldown * (0.82 + Math.random() * 0.36);
        if (e.type === 'boss' && e.hp / e.maxHp < 0.34) cd *= 0.72;
        e.cooldown = cd;
      }
    }

    // Base facing for enemies that are idle / chasing
    if ((e.state === 'chase' || e.state === 'recover') && hero.alive && !run.bossDefeated) {
      e.facing = lerpAngle(e.facing, Math.atan2(hero.pos.x - e.pos.x, hero.pos.z - e.pos.z), 1 - Math.exp(-3.5 * dt));
    }

    model.group.position.copy(e.pos);
    model.group.rotation.y = e.facing;
    animateEnemyModel(model, dt, time, {
      attack: attackProgress,
      hit: e.hitFlash,
      dead: 0,
      spawn: spawnProgress,
      moving,
      idle: 1,
    });
  }

  // Soft separation so packs fan out around the hero
  for (let i = 0; i < enemies.length; i++) {
    const a = enemies[i];
    if (a.state === 'dead' || a.state === 'spawn') continue;
    for (let j = i + 1; j < enemies.length; j++) {
      const b = enemies[j];
      if (b.state === 'dead' || b.state === 'spawn') continue;
      if (a.type === 'boss' && b.type === 'boss') continue;
      let dx = b.pos.x - a.pos.x;
      let dz = b.pos.z - a.pos.z;
      let d = Math.hypot(dx, dz);
      const min = a.radius * 0.8 + b.radius * 0.8;
      if (d >= min) continue;
      if (d < 0.001) {
        dx = Math.random() - 0.5;
        dz = Math.random() - 0.5;
        d = Math.hypot(dx, dz) || 1;
      }
      const push = (min - d) * 0.5;
      const nx = dx / d;
      const nz = dz / d;
      if (a.type === 'boss') {
        b.pos.x += nx * push * 2; b.pos.z += nz * push * 2;
      } else if (b.type === 'boss') {
        a.pos.x -= nx * push * 2; a.pos.z -= nz * push * 2;
      } else {
        a.pos.x -= nx * push; a.pos.z -= nz * push;
        b.pos.x += nx * push; b.pos.z += nz * push;
      }
      clampArena(a.pos, a.radius * 0.45);
      clampArena(b.pos, b.radius * 0.45);
    }
  }

  // Personal space: keep melee foes from standing on top of the hero so the
  // player can always read their character inside a swarm.
  if (hero.alive && !run.bossDefeated) {
    for (const e of enemies) {
      if (e.type === 'boss' || e.state === 'dead' || e.state === 'spawn' || e.state === 'strike') continue;
      let dx = e.pos.x - hero.pos.x;
      let dz = e.pos.z - hero.pos.z;
      let d = Math.hypot(dx, dz);
      const min = e.radius + 0.85;
      if (d >= min) continue;
      if (d < 0.001) {
        dx = Math.sin(e.facing);
        dz = Math.cos(e.facing);
        d = 1;
      }
      e.pos.x = hero.pos.x + (dx / d) * min;
      e.pos.z = hero.pos.z + (dz / d) * min;
      clampArena(e.pos, e.radius * 0.45);
    }
  }
}

/* ═══════════════════════════════════════════════════════════════
   Damage, death & rewards
   ═══════════════════════════════════════════════════════════════ */
function damageEnemy(e, dmg, combo) {
  if (e.state === 'dead') return false;
  if (e.state === 'spawn' && e.spawnT < e.spawnDur * 0.5) return false;
  const crit = combo === 2;
  e.hp = Math.max(0, e.hp - dmg);
  e.hitFlash = 1;
  const dx = e.pos.x - hero.pos.x;
  const dz = e.pos.z - hero.pos.z;
  const len = Math.hypot(dx, dz) || 1;
  const push = e.type === 'boss' ? 1.3 : e.type === 'brute' ? 7.2 : crit ? 16 : 12.5;
  e.knock.x += (dx / len) * push;
  e.knock.z += (dz / len) * push;
  const cy = e.type === 'boss' ? 2.2 : e.type === 'brute' ? 1.55 : e.type === 'stalker' ? 1.35 : 1.15;
  _v3.set(e.pos.x, cy, e.pos.z);
  fx.impact(_v3, crit ? 0xffd27a : 0x7df9ff, crit ? 1.5 : 1);
  spawnPopup(_v3, String(dmg), crit ? 'is-crit' : '', 14);
  if (e.hp <= 0) {
    if (e.type === 'boss') killBoss(e);
    else killEnemy(e, combo);
    return true;
  }
  setEnemyHealthBar(e.model, e.hp / e.maxHp, e.state === 'windup' || e.state === 'strike');
  playSfx(e.cfg.hitSound, 0.045);
  if (e.type === 'boss') {
    const ratio = e.hp / e.maxHp;
    if (!e.summon1 && ratio <= 0.66) {
      e.summon1 = true;
      summonBossAdds(e, ['stalker', 'grunt']);
    }
    if (!e.summon2 && ratio <= 0.33) {
      e.summon2 = true;
      summonBossAdds(e, ['stalker', 'brute']);
    }
  }
  return true;
}

function summonBossAdds(boss, types) {
  addShake(0.6);
  playSfx('bossRoar', 0.4);
  const base = Math.random() * TAU;
  types.forEach((t, i) => {
    const a = base + (i / types.length) * TAU;
    const r = 3.6 + Math.random() * 0.9;
    spawnEnemy(t, { x: boss.pos.x + Math.cos(a) * r, z: boss.pos.z + Math.sin(a) * r });
  });
  showToast('THE REGENT SUMMONS THE RIFT', 1700);
  updateWaveMeta();
}

function killEnemy(e, combo = 0, silent = false) {
  if (e.state === 'dead') return;
  e.state = 'dead';
  e.deadT = 0;
  e.hp = 0;
  if (e.knock) e.knock.set(0, 0, 0);
  if (e.model.bar) e.model.bar.sprite.visible = false;
  game.kills++;
  const mult = 1 + Math.min(game.chain, 30) * 0.05;
  const gained = Math.round(e.cfg.score * mult);
  game.score += gained;
  const cy = (e.model.bar ? e.cfg.barY : 4.4) + 0.35;
  spawnPopup(_v3.set(e.pos.x, cy, e.pos.z), `+${gained}`, 'is-score', 12);
  fx.sparkBurst({ x: e.pos.x, y: cy - 0.6, z: e.pos.z }, { count: e.type === 'brute' ? 24 : 14, color: 0xff6b9d, color2: 0x9be8ff, speed: e.type === 'brute' ? 7 : 5, size: 0.34, life: 0.65, gravity: -7, up: 0.7, radius: 0.5 });
  fx.puff(e.pos, { count: e.type === 'brute' ? 10 : 6, color: 0x6e52a8, color2: 0x241a44, size: e.type === 'brute' ? 1.5 : 1.0, life: 0.8, up: 0.6, radius: 0.6, alpha: 0.3 });
  fx.ring(e.pos, { color: e.type === 'brute' ? 0xffb06a : 0xff5b9a, from: 0.3, to: e.type === 'brute' ? 2.8 : 1.8, duration: 0.38, thickness: 0.2, opacity: 0.6, height: 0.06 });
  addShake(e.type === 'brute' ? 0.55 : 0.24);
  if (!silent) playSfx('enemyDie', 0.035);
  else playSfx('enemyDie', 0.1);
  dropLoot(e);
  updateScoreUI();
  updateWaveMeta();
}

function dropLoot(e) {
  const count = e.type === 'boss' ? 12 : e.type === 'brute' ? 5 : e.type === 'stalker' ? 2 : 2;
  for (let i = 0; i < count; i++) {
    const value = e.type === 'boss' ? 2 + Math.floor(Math.random() * 3) : 1 + Math.floor(Math.random() * 2);
    spawnPickup(e.pos.x, e.pos.z, 'aether', value);
  }
  if (e.type === 'brute') spawnPickup(e.pos.x, e.pos.z, 'heal', 16);
  else if (e.type !== 'boss' && Math.random() < 0.07) spawnPickup(e.pos.x, e.pos.z, 'heal', 12);
}

function killBoss(boss) {
  if (boss.state === 'dead') return;
  boss.state = 'dead';
  boss.deadT = 0;
  boss.hp = 0;
  boss.knock.set(0, 0, 0);
  game.kills++;
  const gained = Math.round(boss.cfg.score * (1 + Math.min(game.chain, 30) * 0.05));
  game.score += gained;
  _v3.set(boss.pos.x, 3.6, boss.pos.z);
  fx.ring(boss.pos, { color: 0xff3d8a, from: 0.5, to: 7.2, duration: 0.85, thickness: 0.08, opacity: 1, ease: 'out', height: 0.06 });
  fx.ring(boss.pos, { color: 0xffd27a, from: 0.3, to: 4.6, duration: 0.7, thickness: 0.14, opacity: 0.9, ease: 'out', height: 0.066 });
  fx.ring(boss.pos, { color: 0x9be8ff, from: 6.2, to: 0.8, duration: 0.75, thickness: 0.05, opacity: 0.7, ease: 'in', height: 0.07 });
  fx.sparkBurst({ x: boss.pos.x, y: 2.2, z: boss.pos.z }, { count: 60, color: 0xff4f9a, color2: 0xffe3a0, speed: 11, size: 0.52, life: 1.05, gravity: -5, up: 0.7, radius: 1.2 });
  fx.sparkBurst({ x: boss.pos.x, y: 2.6, z: boss.pos.z }, { count: 34, color: 0x8ffaff, color2: 0xffffff, speed: 7, size: 0.4, life: 1.2, gravity: -2, up: 0.7, radius: 1.0 });
  fx.puff(boss.pos, { count: 24, color: 0x6e4cae, color2: 0x1b1238, size: 2.6, life: 1.3, up: 0.9, radius: 2.2, alpha: 0.36, speed: 4.2 });
  addShake(1.7);
  hitstop = 0.13;
  audio.play('bossDie');
  spawnPopup(_v3, `+${gained}`, 'is-score', 8);
  dropLoot(boss);
  updateScoreUI();
  onBossDefeated(boss);
}

function onBossDefeated(boss) {
  if (run.bossDefeated) return;
  run.bossDefeated = true;
  run.wavePhase = 'bossDeath';
  run.victoryTimer = 2.05;
  run.queue.length = 0;
  hero.attack = null;
  hero.buffered = false;
  hero.dashT = 0;
  hero.knock.set(0, 0, 0);
  hero.iframes = 2;
  hero.victoryT = 0.001;
  game.chain = 0;
  game.comboTimer = 0;
  updateComboChip(true);
  els.combo.classList.remove('is-active');
  // Remaining rift adds unravel with their master
  for (const add of enemies) {
    if (add !== boss && add.state !== 'dead') killEnemy(add, 2, true);
  }
  audio.setMode('victory');
  playSfx('waveClear', 0.1);
  showToast('THE HOLLOW REGENT IS UNDONE', 2000);
  updateWaveMeta();
}

/* ═══════════════════════════════════════════════════════════════
   Hero actions
   ═══════════════════════════════════════════════════════════════ */
function requestAttack() {
  if (state !== 'playing' || !hero.alive || run.bossDefeated) return;
  if (!hero.attack) {
    if (hero.attackRecover <= 0 && hero.dashT <= 0) startAttack();
  } else if (hero.attack.t > hero.attack.dur * 0.28) {
    hero.buffered = true;
  } else {
    hero.buffered = true;
  }
}

function startAttack() {
  const h = hero;
  if (state !== 'playing' || !h.alive || run.bossDefeated || h.dashT > 0) return;
  const combo = h.graceTimer > 0 ? (h.lastCombo + 1) % 3 : 0;
  h.lastCombo = combo;
  h.buffered = false;
  h.attack = {
    t: 0,
    dur: combo === 2 ? 0.44 : 0.34,
    hitAt: combo === 2 ? 0.15 : 0.115,
    combo,
    hitDone: false,
  };
  const target = nearestEnemy(h.pos, 5.3);
  if (target) {
    h.facing = Math.atan2(target.pos.x - h.pos.x, target.pos.z - h.pos.z);
  } else if (h.moveBlend > 0.15) {
    h.facing = Math.atan2(h.moveX, h.moveZ);
  }
  audio.play(`swing${combo}`);
}

function heroStrike(attack) {
  const h = hero;
  const combo = attack.combo;
  const facing = h.facing;
  fx.slash(new THREE.Vector3(h.pos.x, 0, h.pos.z), facing, combo, 0x7df9ff);
  const reach = combo === 2 ? 3.3 : 2.95;
  const halfArc = combo === 2 ? Math.PI : 1.2;
  let hits = 0;

  for (const e of enemies.slice()) {
    if (e.state === 'dead') continue;
    if (e.state === 'spawn' && e.spawnT < e.spawnDur * 0.5) continue;
    const dx = e.pos.x - h.pos.x;
    const dz = e.pos.z - h.pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist - e.radius > reach) continue;
    if (combo !== 2 && dist > 1.15) {
      let diff = Math.atan2(dx, dz) - facing;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      const lenience = Math.min(0.75, Math.atan2(e.radius * 0.75, Math.max(dist, 0.6)));
      if (Math.abs(diff) > halfArc + lenience) continue;
    }
    const dmg = [20, 22, 38][combo];
    if (damageEnemy(e, dmg, combo)) hits++;
  }

  if (hits > 0) {
    game.chain += hits;
    game.comboTimer = 2.8;
    if (game.chain > game.bestChain) game.bestChain = game.chain;
    updateComboChip();
    hitstop = Math.max(hitstop, combo === 2 ? 0.07 : 0.035);
    addShake(combo === 2 ? 0.55 : 0.28);
    if (combo === 2) {
      const p = new THREE.Vector3(h.pos.x, 0, h.pos.z);
      fx.ring(p, { color: 0xffd68a, from: 0.45, to: 4.2, duration: 0.4, thickness: 0.09, opacity: 0.85, ease: 'out', height: 0.058 });
      fx.ring(p, { color: 0x7df9ff, from: 0.2, to: 2.7, duration: 0.34, thickness: 0.18, opacity: 0.7, ease: 'out', height: 0.062 });
      fx.sparkBurst({ x: h.pos.x, y: 1.2, z: h.pos.z }, { count: 24, color: 0xffd68a, color2: 0x7df9ff, speed: 8.5, size: 0.36, life: 0.55, gravity: -5, up: 0.5, radius: 1.0 });
    }
  }
}

function triggerDash() {
  const h = hero;
  if (state !== 'playing' || !h.alive || run.bossDefeated) return;
  if (h.dashT > 0 || h.dashCd > 0) return;
  const mv = getMoveInput();
  let dx;
  let dz;
  if (mv.active) {
    dx = mv.x;
    dz = mv.z;
  } else {
    dx = Math.sin(h.facing);
    dz = Math.cos(h.facing);
  }
  const len = Math.hypot(dx, dz) || 1;
  h.dashDir.set(dx / len, 0, dz / len);
  h.dashT = DASH_DUR;
  h.dashCd = DASH_CD;
  h.iframes = Math.max(h.iframes, 0.4);
  h.trailAcc = 0;
  h.attack = null;
  h.buffered = false;
  h.facing = Math.atan2(h.dashDir.x, h.dashDir.z);
  audio.play('dash');
  fx.puff(h.pos, { count: 8, color: 0xaef6ff, color2: 0x5b4cc4, size: 1.0, life: 0.45, speed: 2.8, up: 0.3, radius: 0.4, alpha: 0.3 });
  fx.ring(h.pos, { color: 0x7df9ff, from: 0.4, to: 1.75, duration: 0.3, thickness: 0.16, opacity: 0.7, height: 0.058 });
  addShake(0.16);
}

function hurtPlayer(dmg, fromPos) {
  const h = hero;
  if (state !== 'playing' || !h.alive || run.bossDefeated) return;
  if (h.iframes > 0 || h.dashT > 0) return;
  h.hp = Math.max(0, h.hp - dmg);
  h.iframes = 0.82;
  h.hurtT = 0.42;
  const dx = h.pos.x - fromPos.x;
  const dz = h.pos.z - fromPos.z;
  const len = Math.hypot(dx, dz) || 1;
  h.knock.set((dx / len) * 8.0, 0, (dz / len) * 8.0);
  game.chain = 0;
  game.comboTimer = 0;
  updateComboChip(true);
  els.combo.classList.remove('is-active');
  vignette = 1;
  addShake(0.7);
  _v3.set(h.pos.x, 1.3, h.pos.z);
  fx.impact(_v3, 0xff6b7d, 1.2);
  fx.sparkBurst({ x: h.pos.x, y: 1.15, z: h.pos.z }, { count: 12, color: 0xff5b6e, color2: 0xffd0d6, speed: 5.2, size: 0.3, life: 0.45, gravity: -8, up: 0.5, radius: 0.35 });
  fx.ring(h.pos, { color: 0xff5b6e, from: 0.3, to: 1.8, duration: 0.36, thickness: 0.16, opacity: 0.7, height: 0.06 });
  audio.play('hurt');
  updateHpUI();
  if (h.hp <= 0) {
    h.alive = false;
    h.deadT = 0;
    h.deathTimer = 1.4;
    h.attack = null;
    h.buffered = false;
    h.dashT = 0;
    h.victoryT = 0;
    h.knock.set(0, 0, 0);
    audio.setIntensity(0.18);
  }
}

function updateHero(dt, time) {
  const h = hero;
  h.iframes = Math.max(0, h.iframes - dt);
  h.hurtT = Math.max(0, h.hurtT - dt);
  h.dashCd = Math.max(0, h.dashCd - dt);
  h.attackRecover = Math.max(0, h.attackRecover - dt);
  h.graceTimer = Math.max(0, h.graceTimer - dt);

  // Knockback is a decaying velocity
  if (h.knock.lengthSq() > 0.01) {
    h.pos.x += h.knock.x * dt;
    h.pos.z += h.knock.z * dt;
    h.knock.multiplyScalar(Math.exp(-8 * dt));
  }

  if (!h.alive) {
    h.deadT += dt;
    h.deathTimer -= dt;
    h.attack = null;
    h.dashT = 0;
    h.moveBlend = damp(h.moveBlend, 0, 8, dt);
    clampArena(h.pos, PLAYER_RADIUS);
    heroRig.root.rotation.y = h.facing;
    animateHero(heroRig, dt, { time, move: 0, attack: null, dash: 0, hurt: 0, dead: Math.min(1, h.deadT / 0.85), victory: 0, blocking: 0 });
    if (h.deathTimer <= 0) showDefeat();
    return;
  }

  if (run.bossDefeated) {
    h.victoryT += dt;
    h.moveBlend = damp(h.moveBlend, 0, 10, dt);
    h.attack = null;
    h.dashT = 0;
    clampArena(h.pos, PLAYER_RADIUS);
    heroRig.root.rotation.y = h.facing;
    animateHero(heroRig, dt, { time, move: 0, attack: null, dash: 0, hurt: 0, dead: 0, victory: 1, blocking: 0 });
    return;
  }

  if (h.dashT > 0) {
    h.dashT -= dt;
    const step = 23 * dt;
    h.pos.x += h.dashDir.x * step;
    h.pos.z += h.dashDir.z * step;
    h.trailAcc += dt;
    while (h.trailAcc > 0.024) {
      h.trailAcc -= 0.024;
      fx.puff(h.pos, { count: 1, color: 0xaef6ff, color2: 0x5b4cc4, size: 0.9, life: 0.34, speed: 0.6, up: 0.25, radius: 0.25, alpha: 0.26 });
      fx.sparkBurst({ x: h.pos.x, y: 1.0 + Math.random() * 0.6, z: h.pos.z }, { count: 2, color: 0x7df9ff, color2: 0xffffff, speed: 1.6, size: 0.26, life: 0.28, gravity: 0, up: 0.2, radius: 0.35 });
    }
    if (h.dashT <= 0) {
      h.dashT = 0;
      fx.ring(h.pos, { color: 0x7df9ff, from: 0.5, to: 1.4, duration: 0.24, thickness: 0.16, opacity: 0.6, height: 0.058 });
    }
  } else {
    const mv = getMoveInput();
    h.moveX = mv.x;
    h.moveZ = mv.z;
    let speed = 6.35;
    if (h.attack) speed *= 0.16;
    if (mv.active) {
      h.pos.x += mv.x * speed * dt;
      h.pos.z += mv.z * speed * dt;
      if (!h.attack) h.facing = lerpAngle(h.facing, Math.atan2(mv.x, mv.z), 1 - Math.exp(-16 * dt));
    }
    h.moveBlend = damp(h.moveBlend, mv.active ? 1 : 0, 13, dt);
  }
  clampArena(h.pos, PLAYER_RADIUS);

  if (h.attack) {
    h.attack.t += dt;
    if (h.attack.t > 0.05 && h.attack.t < h.attack.dur * 0.82) {
      const k = h.attack.t / h.attack.dur;
      const dir = h.attack.combo === 1 ? 1 : -1;
      const a = h.facing + dir * (1.1 - k * 2.1);
      const rr = h.attack.combo === 2 ? 2.05 : 1.85;
      fx.sparkBurst({ x: h.pos.x + Math.sin(a) * rr, y: 1.25 + h.attack.combo * 0.03, z: h.pos.z + Math.cos(a) * rr }, { count: 1, color: 0x7df9ff, color2: 0xffffff, speed: 1.2, size: 0.24, life: 0.26, gravity: 0, up: 0.1, radius: 0.18 });
    }
    if (!h.attack.hitDone && h.attack.t >= h.attack.hitAt) {
      h.attack.hitDone = true;
      heroStrike(h.attack);
    }
    if (h.attack.t >= h.attack.dur) {
      h.attack = null;
      h.attackRecover = 0.045;
      h.graceTimer = 0.62;
      if ((h.buffered || attackHeld()) && h.alive && !run.bossDefeated) {
        h.buffered = false;
        startAttack();
      }
    }
  } else if ((attackHeld() || h.buffered) && h.attackRecover <= 0 && h.dashT <= 0) {
    h.buffered = false;
    startAttack();
  }
  clampArena(h.pos, PLAYER_RADIUS);

  heroRig.root.rotation.y = h.facing;
  animateHero(heroRig, dt, {
    time,
    move: h.dashT > 0 ? 0 : h.moveBlend,
    attack: h.attack ? { t: h.attack.t, dur: h.attack.dur, combo: h.attack.combo } : null,
    dash: h.dashT > 0 ? h.dashT / DASH_DUR : 0,
    hurt: h.hurtT,
    dead: 0,
    victory: 0,
    blocking: 0,
  });
  if (h.iframes > 0 && h.hurtT < 0.1) {
    heroRig.ring.material.opacity = 0.55 + Math.sin(time * 38) * 0.2;
  }
}

/* ═══════════════════════════════════════════════════════════════
   Pickups — aether motes & restoration hearts
   ═══════════════════════════════════════════════════════════════ */
const PICKUP_GEO_A = new THREE.OctahedronGeometry(0.17, 0);
const PICKUP_GEO_H = new THREE.OctahedronGeometry(0.22, 0);
const PICKUP_MAT_A = new THREE.MeshBasicMaterial({ color: 0xbdfbff, toneMapped: false });
const PICKUP_MAT_H = new THREE.MeshBasicMaterial({ color: 0xffd0c8, toneMapped: false });

function removePickup(p, index) {
  scene.remove(p.root);
  p.glow.material.dispose?.();
  const idx = index ?? pickups.indexOf(p);
  if (idx >= 0) pickups.splice(idx, 1);
}

function spawnPickup(x, z, kind, value) {
  if (pickups.length >= 64) removePickup(pickups[0]);
  const isHeal = kind === 'heal';
  const mesh = new THREE.Mesh(isHeal ? PICKUP_GEO_H : PICKUP_GEO_A, isHeal ? PICKUP_MAT_H : PICKUP_MAT_A);
  mesh.scale.set(1, 1.35, 1);
  const glow = makeGlowSprite(isHeal ? 0xff7f8d : 0x4fe8ff, isHeal ? 1.2 : 0.95, 0.62);
  const root = new THREE.Group();
  root.add(mesh, glow);
  const ang = Math.random() * TAU;
  const sp = 1.6 + Math.random() * 2.4;
  const p = {
    root,
    mesh,
    glow,
    pos: new THREE.Vector3(x + (Math.random() - 0.5) * 0.3, 0.9, z + (Math.random() - 0.5) * 0.3),
    vel: new THREE.Vector3(Math.cos(ang) * sp, 3.4 + Math.random() * 2.4, Math.sin(ang) * sp),
    age: 0,
    value,
    kind,
    phase: Math.random() * TAU,
  };
  root.position.copy(p.pos);
  scene.add(root);
  pickups.push(p);
  return p;
}

function updatePickups(dt, time) {
  for (let i = pickups.length - 1; i >= 0; i--) {
    const p = pickups[i];
    p.age += dt;
    const dx = hero.pos.x - p.pos.x;
    const dy = 0.95 - p.pos.y;
    const dz = hero.pos.z - p.pos.z;
    const dist = Math.hypot(dx, dy, dz);

    if (p.age < 0.42) {
      p.vel.y -= 15 * dt;
      p.pos.addScaledVector(p.vel, dt);
      if (p.pos.y < 0.32) {
        p.pos.y = 0.32;
        p.vel.y = Math.abs(p.vel.y) * 0.42;
        p.vel.x *= 0.7;
        p.vel.z *= 0.7;
      }
    } else if (hero.alive && dist < 16 && (dist < 6.4 || p.age > 2.4)) {
      const sp = 8.5 + Math.min(14, (p.age - 0.42) * 12);
      _v1.set(dx, dy, dz).normalize().multiplyScalar(sp);
      p.vel.lerp(_v1, 1 - Math.exp(-10 * dt));
      p.pos.addScaledVector(p.vel, dt);
    } else {
      p.vel.multiplyScalar(Math.exp(-2 * dt));
      p.pos.addScaledVector(p.vel, dt);
      p.pos.y = damp(p.pos.y, 0.42 + Math.sin(time * 2.6 + p.phase) * 0.1, 5, dt);
    }

    p.root.position.copy(p.pos);
    p.mesh.rotation.y += dt * 3.4;
    p.mesh.rotation.x = Math.sin(time * 2 + p.phase) * 0.3;
    p.glow.material.opacity = 0.5 + Math.sin(time * 5 + p.phase) * 0.15;

    if (hero.alive && dist < 0.85) {
      if (p.kind === 'heal') {
        hero.hp = Math.min(MAX_HP, hero.hp + p.value);
        updateHpUI();
        fx.ring(hero.pos, { color: 0x8dffd0, from: 0.3, to: 1.8, duration: 0.38, thickness: 0.14, opacity: 0.8, height: 0.06 });
        fx.sparkBurst({ x: hero.pos.x, y: 1.2, z: hero.pos.z }, { count: 12, color: 0x8dffd0, color2: 0xffffff, speed: 3.2, size: 0.3, life: 0.6, gravity: -2, up: 0.7, radius: 0.4 });
        spawnPopup(_v1.set(hero.pos.x, 2.65, hero.pos.z), `+${p.value}`, 'is-heal', 8);
        audio.play('heal');
        vignette = Math.max(0, vignette - 0.35);
      } else {
        game.aether += p.value;
        game.score += 20 * p.value;
        updateScoreUI();
        fx.sparkBurst({ x: hero.pos.x, y: 1.15, z: hero.pos.z }, { count: 5, color: 0x7df9ff, color2: 0xffffff, speed: 2.6, size: 0.26, life: 0.36, gravity: -1, up: 0.5, radius: 0.25 });
        playSfx('pickup', 0.05);
      }
      removePickup(p, i);
    }
  }
}

/* ═══════════════════════════════════════════════════════════════
   Wave flow
   ═══════════════════════════════════════════════════════════════ */
function beginWave(index) {
  if (index < 0 || index >= WAVES.length) return;
  const wave = WAVES[index];
  run.waveIndex = index;
  run.queue = wave.queue.slice();
  run.wavePhase = 'fight';
  run.spawnTimer = 0.2;
  run.waveDelay = 0;
  const isBoss = index === WAVES.length - 1;
  audio.setMode(isBoss ? 'boss' : 'battle');
  audio.setIntensity(isBoss ? 0.95 : 0.32 + index * 0.12);
  announce(`WAVE ${ROMAN[index]} OF V`, wave.name, wave.sub);
  audio.play('waveStart');
  ui.foesShown = -1;
  updateWaveMeta();
  syncAudioUI();
}

function onWaveCleared() {
  run.wavePhase = 'clear';
  run.waveDelay = 2.35;
  const bonus = 200 * (run.waveIndex + 1);
  game.score += bonus;
  if (hero.alive) {
    hero.hp = Math.min(MAX_HP, hero.hp + 16);
    updateHpUI();
    vignette = 0;
  }
  fx.ring(hero.pos, { color: 0x8dffd0, from: 0.4, to: 3.4, duration: 0.6, thickness: 0.12, opacity: 0.8, height: 0.06 });
  fx.ring(hero.pos, { color: 0xffd68a, from: 0.3, to: 2.2, duration: 0.45, thickness: 0.18, opacity: 0.7, height: 0.064 });
  fx.sparkBurst({ x: hero.pos.x, y: 1.4, z: hero.pos.z }, { count: 22, color: 0xffd68a, color2: 0x8dffd0, speed: 4.5, size: 0.32, life: 0.8, gravity: -2, up: 0.9, radius: 0.7 });
  audio.play('waveClear');
  updateScoreUI();
  showToast(`WAVE ${ROMAN[run.waveIndex]} CLEARED · +${bonus} RENOWN`, 2000);
  updateWaveMeta();
}

function updateWave(dt) {
  if (run.bossDefeated) {
    run.victoryTimer -= dt;
    if (run.victoryTimer <= 0) showVictory();
    return;
  }
  if (!hero.alive) return;
  if (run.wavePhase === 'idle' || run.wavePhase === 'clear') {
    run.waveDelay -= dt;
    if (run.waveDelay <= 0) beginWave(run.waveIndex + 1);
    return;
  }
  if (run.wavePhase !== 'fight') return;

  run.spawnTimer -= dt;
  const isBossWave = run.waveIndex === WAVES.length - 1;
  const cap = isBossWave ? 1 : 7;
  if (run.queue.length && run.spawnTimer <= 0 && aliveEnemyCount() < cap) {
    const type = run.queue.shift();
    if (type === 'boss') {
      spawnEnemy('boss');
      run.spawnTimer = 1.3;
    } else {
      spawnEnemy(type);
      run.spawnTimer = 0.56;
    }
    updateWaveMeta();
  }
  if (!run.queue.length && aliveEnemyCount() === 0) {
    if (!isBossWave) onWaveCleared();
  }
}

function updateTimers(dt) {
  if (game.chain > 0) {
    game.comboTimer -= dt;
    if (game.comboTimer <= 0) {
      game.chain = 0;
      game.comboTimer = 0;
      updateComboChip(true);
      els.combo.classList.remove('is-active');
    }
  }
  const bossAlive = !!game.boss && game.boss.state !== 'dead';
  const target = bossAlive || (run.bossDefeated && run.victoryTimer > 0.35) ? 1 : 0;
  worldBossMode = damp(worldBossMode, target, 2.4, dt);
}

/* ═══════════════════════════════════════════════════════════════
   Frame loop & boot orchestration
   ═══════════════════════════════════════════════════════════════ */
const TITLE_POSE = { move: 0, attack: null, dash: 0, hurt: 0, dead: 0, victory: 0, blocking: 0 };

let lastFrame = performance.now();
let bootFrames = 0;
let perfFrames = 0;
let perfAccum = 0;
let lowFpsStrikes = 0;

function animateTitleHero(dt) {
  if (!heroRig) return;
  hero.pos.set(0, 0, 1.9);
  hero.facing = 0;
  heroRig.root.rotation.y = 0;
  animateHero(heroRig, dt, { ...TITLE_POSE, time: worldTime });
}

function updatePerformance(dt) {
  // Lower render resolution once if the device clearly can't hold a smooth frame rate.
  if (state !== 'playing' || document.hidden) return;
  perfFrames++;
  perfAccum += dt;
  if (perfAccum < 2.2) return;
  const fps = perfFrames / perfAccum;
  perfFrames = 0;
  perfAccum = 0;
  if (fps < 49 && qualityScale > 0.72) {
    lowFpsStrikes++;
    if (lowFpsStrikes >= 1) {
      qualityScale = Math.max(0.7, qualityScale - 0.18);
      resize();
      lowFpsStrikes = 0;
    }
  } else {
    lowFpsStrikes = 0;
  }
}

function stepSimulation(dt) {
  if (state === 'playing') {
    runTime += dt;
    updateHero(dt, worldTime);
    updateEnemies(dt, worldTime);
    updatePickups(dt, worldTime);
    if (state === 'playing') updateWave(dt);
    updateTimers(dt);
    if (state === 'playing') updatePlayCamera(dt);
    else updateEndingCamera(dt);
    return;
  }

  if (state === 'title') {
    animateTitleHero(dt);
    updateTitleCamera(dt);
    return;
  }

  // Victory / defeat cinematics keep the world alive underneath the modal.
  if (state === 'victory' || state === 'defeat') {
    updateHero(dt, worldTime);
    updateEnemies(dt, worldTime);
    updatePickups(dt, worldTime);
    updateTimers(dt);
    if (state === 'victory' && run.bossDefeated) {
      run.victoryTimer = Math.max(0, run.victoryTimer - dt);
    }
    updateEndingCamera(dt);
  }
}

function frame(now) {
  requestAnimationFrame(frame);
  if (!heroRig || !world) return;

  const rawDt = THREE.MathUtils.clamp((now - lastFrame) / 1000, 0.0001, 0.05);
  lastFrame = now;

  if (state === 'loading') {
    worldTime += rawDt;
    updateTitleCamera(rawDt);
    world.update(rawDt, worldTime, camera, 0);
    renderer.render(scene, camera);
    bootFrames++;
    if (bootFrames >= 3) finishBoot();
    return;
  }

  if (state === 'paused') {
    renderer.render(scene, camera);
    return;
  }

  let dt = rawDt;
  if (hitstop > 0 && state === 'playing') {
    hitstop = Math.max(0, hitstop - rawDt);
    dt *= 0.045;
  }
  worldTime += dt;

  stepSimulation(dt);

  world.update(dt, worldTime, camera, worldBossMode);
  fx.update(dt);
  updateHudLive(rawDt);
  audio.update();
  updatePerformance(rawDt);
  renderer.render(scene, camera);
}

/* ═══════════════════════════════════════════════════════════════
   Debug / QA handle (used for automated verification)
   ═══════════════════════════════════════════════════════════════ */
window.__aetherfall = {
  get state() { return state; },
  get hero() { return { hp: hero.hp, maxHp: MAX_HP, alive: hero.alive, x: hero.pos.x, z: hero.pos.z, dashCd: hero.dashCd, iframes: hero.iframes, attack: !!hero.attack }; },
  get run() { return { waveIndex: run.waveIndex, wavePhase: run.wavePhase, queue: run.queue.slice(), waveDelay: run.waveDelay, spawnTimer: run.spawnTimer, bossDefeated: run.bossDefeated, victoryTimer: run.victoryTimer, runTime, worldTime, hitstop }; },
  get game() { return { score: game.score, aether: game.aether, kills: game.kills, chain: game.chain, bestChain: game.bestChain, hasBoss: !!game.boss }; },
  get enemies() { return enemies.map((e) => ({ type: e.type, state: e.state, hp: e.hp, maxHp: e.maxHp, x: e.pos.x, z: e.pos.z })); },
  get render() { return { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, pixelRatio: renderer.getPixelRatio(), qualityScale, programs: renderer.info.programs?.length ?? 0 }; },
  get audio() { return { mode: audio.mode, muted: audio.muted, paused: audio.paused, ready: audio.ready, musicEnabled: audio.musicEnabled, sfxEnabled: audio.sfxEnabled }; },
  startRun,
  pauseGame,
  resumeGame,
  quitToTitle,
  damagePlayer: (n) => hurtPlayer(n, _v3.set(hero.pos.x, 0, hero.pos.z - 1)),
  spawnEnemy: (type) => spawnEnemy(type),
  hurt: (n) => { hero.iframes = 0; hurtPlayer(Math.max(1, n), _v3.set(hero.pos.x, 0, hero.pos.z - 1)); },
  heal: () => { hero.hp = MAX_HP; updateHpUI(); },
  damageBoss: (n) => { if (game.boss && game.boss.state !== 'dead') damageEnemy(game.boss, Math.max(1, n), 0); },
  skipWaveTimer: () => { if (run.wavePhase === 'clear' || run.wavePhase === 'idle') run.waveDelay = 0.01; },
  beginWave,
};

buildWavePips();
resize();
requestAnimationFrame((t) => {
  lastFrame = t;
  frame(t);
});
