/**
 * Ki transformation ladder: Base → Gold → God → Blue → Ultra Ego.
 * Shared by the hero rig, HUD and combat simulation.
 */
export const KI_MAX = 100;

export const KI_STAGES = [
  {
    id: 'base',
    name: 'BASE',
    label: 'Base Form',
    color: 0x7df9ff,
    hair: 0x7df9ff,
    rim: 0xfff2d8,
    threshold: 0,
    drain: 0,
    damage: 1,
    speed: 1,
    aura: 0.16,
    rimMix: 0,
    bladeEmissive: 0.55,
  },
  {
    id: 'gold',
    name: 'GOLD',
    label: 'Gold Ascendant',
    color: 0xffc04a,
    hair: 0xffe07a,
    rim: 0xffe6ad,
    threshold: 25,
    drain: 0.95,
    damage: 1.16,
    speed: 1.06,
    aura: 0.52,
    rimMix: 0.46,
    bladeEmissive: 1.0,
  },
  {
    id: 'god',
    name: 'GOD',
    label: 'Crimson God',
    color: 0xff5b6e,
    hair: 0xff8b96,
    rim: 0xffb7bf,
    threshold: 45,
    drain: 1.55,
    damage: 1.34,
    speed: 1.12,
    aura: 0.68,
    rimMix: 0.62,
    bladeEmissive: 1.3,
  },
  {
    id: 'blue',
    name: 'BLUE',
    label: 'Azure Ascendant',
    color: 0x4f8fff,
    hair: 0x8cc0ff,
    rim: 0xc6e4ff,
    threshold: 66,
    drain: 2.2,
    damage: 1.58,
    speed: 1.19,
    aura: 0.84,
    rimMix: 0.78,
    bladeEmissive: 1.55,
  },
  {
    id: 'ego',
    name: 'ULTRA EGO',
    label: 'Ultra Ego',
    color: 0xc45cff,
    hair: 0xeea6ff,
    rim: 0xff87e6,
    threshold: 86,
    drain: 3.1,
    damage: 1.88,
    speed: 1.28,
    aura: 1.0,
    rimMix: 1,
    bladeEmissive: 1.85,
  },
].map((stage, index) => ({ ...stage, index }));

export function canAscend(stageIndex) {
  return stageIndex < KI_STAGES.length - 1;
}

export function nextStage(stageIndex) {
  return KI_STAGES[Math.min(KI_STAGES.length - 1, stageIndex + 1)];
}
