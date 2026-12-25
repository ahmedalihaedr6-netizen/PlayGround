/**
 * Encounter definitions: three selectable trials, each with its own arena
 * mood, wave roster, boss and multi-phase boss escalation.
 */
export const PROGRESS_KEY = 'aetherfall-progress-v1';

export const RANK_ORDER = { C: 0, B: 1, A: 2, S: 3 };

export const ENCOUNTERS = [
  {
    id: 'cratered',
    order: 0,
    roman: 'I',
    name: 'Cratered Plains',
    tagline: 'Where the first star fell.',
    difficulty: 'Initiate',
    threat: 1,
    scoreMul: 1,
    ranks: { S: 6200, A: 4800, B: 3400 },
    stats: { hp: 1, damage: 1, speed: 1 },
    theme: {
      top: 0x071231, mid: 0x383c8d, horizon: 0xff8f78, below: 0x221a54,
      sun: 0xffd9a3, cloud: 0xffc5b6, fog: 0xd98786,
      hemiSky: 0xb9dcff, hemiGround: 0x5e416b, key: 0xffe2b8, fill: 0x78b8ff,
      exposure: 1.08, rune: 0x9ffcff, pulse: 0xff5b9d, crystal: 0x58e7f2, crystalEmissive: 0x1bcedd,
    },
    boss: {
      name: 'The Hollow Regent',
      title: 'WARDEN OF THE RIFT',
      hp: 620,
      phases: [
        {
          at: 1.0, label: 'PHASE I', name: 'The Hollow Regent',
          color: 0xff3d8a, accent: 0xff4f9a, hair: 0xff7bc0, strength: 1,
          speed: 1, damage: 1,
        },
        {
          at: 0.66, label: 'PHASE II', name: 'Regent · Riftcaller',
          color: 0xff8a3d, accent: 0xffa25a, hair: 0xffc17a, strength: 1.28,
          speed: 1.12, damage: 1.08, summon: ['stalker', 'grunt'],
          sub: 'The Rift answers its master',
          toast: 'THE REGENT CALLS THE RIFT',
        },
        {
          at: 0.33, label: 'PHASE III', name: 'Regent · Unbound',
          color: 0xff2f5e, accent: 0xff5b8a, hair: 0xffa0d2, strength: 1.62,
          speed: 1.3, damage: 1.2, summon: ['stalker', 'brute'],
          sub: 'No crown remains — only hunger',
          toast: 'THE REGENT UNBINDS THE RIFT',
        },
      ],
    },
    waves: [
      { name: 'FIRST LIGHT', sub: 'Gloomlings slip through the veil', queue: ['grunt', 'grunt', 'grunt', 'grunt'] },
      { name: 'RIFT HOUNDS', sub: 'Stalkers circle for the kill', queue: ['grunt', 'grunt', 'stalker', 'grunt', 'stalker', 'grunt', 'stalker'] },
      { name: 'THE BULWARK', sub: 'Bulwarks anchor the storm', queue: ['grunt', 'brute', 'grunt', 'stalker', 'stalker', 'grunt', 'brute', 'grunt', 'stalker'] },
      { name: 'STORMLINE', sub: 'Hold the ring against the tide', queue: ['stalker', 'grunt', 'stalker', 'grunt', 'brute', 'grunt', 'stalker', 'grunt', 'brute', 'stalker', 'grunt', 'stalker'] },
      { name: 'THE HOLLOW REGENT', sub: 'Warden of the Rift awakens', queue: ['boss'] },
    ],
  },
  {
    id: 'ruined',
    order: 1,
    roman: 'II',
    name: 'Ruined Arena',
    tagline: 'A crown broken, a champion remains.',
    difficulty: 'Adept',
    threat: 2,
    scoreMul: 1.15,
    ranks: { S: 7200, A: 5600, B: 4000 },
    stats: { hp: 1.18, damage: 1.12, speed: 1 },
    theme: {
      top: 0x070d2e, mid: 0x3a3f9a, horizon: 0xc7a8ff, below: 0x1a1c58,
      sun: 0xdfe8ff, cloud: 0xbfc6ff, fog: 0x9d97d8,
      hemiSky: 0xb8d4ff, hemiGround: 0x4a3f7a, key: 0xd8e6ff, fill: 0x8aa8ff,
      exposure: 1.03, rune: 0xa8c8ff, pulse: 0x9d7bff, crystal: 0x7f9bff, crystalEmissive: 0x3f5de0,
    },
    boss: {
      name: 'The Sundered Champion',
      title: 'WARDEN OF THE BROKEN CROWN',
      hp: 840,
      phases: [
        {
          at: 1.0, label: 'PHASE I', name: 'The Sundered Champion',
          color: 0x4f8fff, accent: 0x7db8ff, hair: 0x9cc8ff, strength: 1.05,
          speed: 1, damage: 1,
        },
        {
          at: 0.66, label: 'PHASE II', name: 'Champion · Storm-Crowned',
          color: 0xffc04a, accent: 0xffd27a, hair: 0xffe6a8, strength: 1.32,
          speed: 1.12, damage: 1.08, summon: ['stalker', 'grunt', 'stalker'],
          sub: 'The broken crown calls the storm',
          toast: 'THE CHAMPION CALLS THE STORM',
        },
        {
          at: 0.33, label: 'PHASE III', name: 'Champion · Skybreaker',
          color: 0xb45cff, accent: 0xd08cff, hair: 0xe6b8ff, strength: 1.66,
          speed: 1.28, damage: 1.2, summon: ['brute', 'stalker'],
          sub: 'The crown shatters — the sky breaks',
          toast: 'THE CROWN SHATTERS — SKYBREAKER',
        },
      ],
    },
    waves: [
      { name: 'BROKEN GATE', sub: 'The old seal gives way', queue: ['grunt', 'grunt', 'grunt', 'stalker', 'stalker'] },
      { name: 'PITTED RANKS', sub: 'Stalkers prowl the shattered stone', queue: ['stalker', 'grunt', 'stalker', 'grunt', 'stalker', 'grunt', 'stalker', 'grunt'] },
      { name: 'FALLEN COLOSSI', sub: 'Bulwarks hold the broken line', queue: ['brute', 'grunt', 'brute', 'stalker', 'grunt', 'stalker', 'grunt', 'brute'] },
      { name: 'LAST STAND', sub: 'Every blade of the old guard returns', queue: ['grunt', 'stalker', 'brute', 'stalker', 'grunt', 'brute', 'stalker', 'grunt', 'stalker', 'brute', 'grunt', 'stalker'] },
      { name: 'THE SUNDERED CHAMPION', sub: 'Warden of the broken crown rises', queue: ['boss'] },
    ],
  },
  {
    id: 'volcanic',
    order: 2,
    roman: 'III',
    name: 'Volcanic Rim',
    tagline: 'The mountain remembers every oath.',
    difficulty: 'Ascendant',
    threat: 3,
    scoreMul: 1.3,
    ranks: { S: 8200, A: 6400, B: 4600 },
    stats: { hp: 1.32, damage: 1.22, speed: 1.06 },
    theme: {
      top: 0x150a20, mid: 0x5a1f30, horizon: 0xff7a3d, below: 0x2c0c1a,
      sun: 0xffd08a, cloud: 0xff9a6a, fog: 0xb5564a,
      hemiSky: 0xffc09a, hemiGround: 0x5a2420, key: 0xffc890, fill: 0xff7a5a,
      exposure: 1.12, rune: 0xffb066, pulse: 0xff4a3d, crystal: 0xff8a4a, crystalEmissive: 0xd9411f,
    },
    boss: {
      name: 'The Cinder Tyrant',
      title: 'WARDEN OF THE BURNING DEEP',
      hp: 1040,
      phases: [
        {
          at: 1.0, label: 'PHASE I', name: 'The Cinder Tyrant',
          color: 0xff7a2e, accent: 0xff9a4d, hair: 0xffb46a, strength: 1.05,
          speed: 1.04, damage: 1.02,
        },
        {
          at: 0.66, label: 'PHASE II', name: 'Tyrant · Magma Heart',
          color: 0xffb02e, accent: 0xffd07a, hair: 0xffe3a0, strength: 1.34,
          speed: 1.16, damage: 1.1, summon: ['brute', 'stalker', 'stalker'],
          sub: 'The deep cracks open beneath its ribs',
          toast: 'THE TYRANT’S HEART IGNITES',
        },
        {
          at: 0.33, label: 'PHASE III', name: 'Tyrant · Solar Fury',
          color: 0xff4a3d, accent: 0xffd9c0, hair: 0xfff2d0, strength: 1.7,
          speed: 1.34, damage: 1.24, summon: ['brute', 'brute', 'stalker'],
          sub: 'The mountain breaks — nothing is left but fire',
          toast: 'THE MOUNTAIN BREAKS — SOLAR FURY',
        },
      ],
    },
    waves: [
      { name: 'ASHEN SHORE', sub: 'Embers carry the first hunters', queue: ['stalker', 'stalker', 'grunt', 'stalker', 'grunt', 'stalker'] },
      { name: 'CINDER TIDE', sub: 'The rim boils over', queue: ['grunt', 'stalker', 'grunt', 'stalker', 'brute', 'grunt', 'stalker', 'grunt', 'stalker'] },
      { name: 'MAGMA COLOSSI', sub: 'Stone and flame walk as one', queue: ['brute', 'brute', 'stalker', 'stalker', 'grunt', 'brute', 'grunt', 'stalker', 'brute'] },
      { name: 'ERUPTION', sub: 'Hold the rim against the furnace', queue: ['stalker', 'brute', 'stalker', 'grunt', 'stalker', 'brute', 'stalker', 'grunt', 'brute', 'stalker', 'brute'] },
      { name: 'THE CINDER TYRANT', sub: 'Warden of the burning deep wakes', queue: ['boss'] },
    ],
  },
];

const byId = new Map(ENCOUNTERS.map((e) => [e.id, e]));

export function getEncounter(id) {
  return byId.get(id) || ENCOUNTERS[0];
}

export function nextEncounter(id) {
  const enc = getEncounter(id);
  return ENCOUNTERS[enc.order + 1] || null;
}

export function encounterIndex(id) {
  return getEncounter(id).order;
}

export function rankForScore(encounter, score) {
  const r = encounter.ranks;
  if (score >= r.S) return 'S';
  if (score >= r.A) return 'A';
  if (score >= r.B) return 'B';
  return 'C';
}

export function defaultProgress() {
  return {
    version: 1,
    unlocked: [ENCOUNTERS[0].id],
    selected: ENCOUNTERS[0].id,
    records: {},
  };
}

function sanitizeProgress(raw) {
  const def = defaultProgress();
  if (!raw || typeof raw !== 'object') return def;
  const unlocked = [];
  if (Array.isArray(raw.unlocked)) {
    for (const id of raw.unlocked) {
      if (byId.has(id) && !unlocked.includes(id)) unlocked.push(id);
    }
  }
  if (!unlocked.includes(def.unlocked[0])) unlocked.unshift(def.unlocked[0]);
  unlocked.sort((a, b) => byId.get(a).order - byId.get(b).order);

  const records = {};
  if (raw.records && typeof raw.records === 'object') {
    for (const enc of ENCOUNTERS) {
      const rec = raw.records[enc.id];
      if (!rec || typeof rec !== 'object') continue;
      const rank = typeof rec.bestRank === 'string' && rec.bestRank in RANK_ORDER ? rec.bestRank : 'C';
      records[enc.id] = {
        cleared: !!rec.cleared,
        bestRank: rank,
        bestScore: Math.max(0, Number(rec.bestScore) || 0),
        bestTime: Math.max(0, Number(rec.bestTime) || 0),
        bestChain: Math.max(0, Number(rec.bestChain) || 0),
        clears: Math.max(0, Number(rec.clears) || 0),
      };
    }
  }
  const selected = byId.has(raw.selected) && unlocked.includes(raw.selected) ? raw.selected : def.selected;
  return { version: 1, unlocked, selected, records };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return defaultProgress();
    return sanitizeProgress(JSON.parse(raw));
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    /* storage unavailable — progress stays for this session only */
  }
}
