/**
 * Fully procedural WebAudio soundscape for Aetherfall.
 * No samples: pads, plucks, war drums and combat foley are synthesised at runtime.
 */

const STEP_DUR = 60 / 100 / 4; // 100 bpm sixteenth notes
const LOOP_STEPS = 64; // four bars of 4/4

// D minor progression: Dm — Bb — F — C
const CHORDS = [
  { root: 73.42, notes: [146.83, 174.61, 220.0, 293.66] }, // Dm
  { root: 58.27, notes: [116.54, 146.83, 174.61, 233.08] }, // Bb
  { root: 87.31, notes: [174.61, 220.0, 261.63, 349.23] }, // F
  { root: 65.41, notes: [130.81, 164.81, 196.0, 261.63] }, // C
];
const MELODY = [0, 3, 1, 2, 0, 3, 2, 1, 0, 2, 3, 1, 0, 3, 2, 1];
const TITLE_BELLS = [14, 17, 19, 21, 22, 24, 26, 24, 21, 22, 19, 17, 14, 12, 14, 17];
const BATTLE_ARPS = [0, 1, 2, 3, 2, 1, 0, 2, 1, 3, 2, 0, 3, 2, 1, 0];
const VICTORY_NOTES = [293.66, 349.23, 440.0, 587.33, 698.46, 880.0, 1174.66];

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.mode = 'none';
    this.paused = false;
    this.muted = false;
    this.musicEnabled = true;
    this.sfxEnabled = true;
    this.musicVol = 0.65;
    this.sfxVol = 0.8;
    this.intensity = 0;
    this.step = 0;
    this.nextStepTime = 0;
    this.noiseBuffer = null;
    this.duck = 1;
    this.titleTimer = null;
  }

  get ready() {
    return !!this.ctx && this.ctx.state === 'running';
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC({ latencyHint: 'interactive' });
    } catch {
      this.ctx = new AC();
    }
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 1;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.knee.value = 20;
    comp.ratio.value = 5;
    comp.attack.value = 0.006;
    comp.release.value = 0.22;
    this.master.connect(comp);
    comp.connect(ctx.destination);

    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = this.musicGainTarget();
    this.musicBus.connect(this.master);
    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = this.sfxEnabled ? this.sfxVol : 0;
    this.sfxBus.connect(this.master);

    // Two seconds of white noise reused by all foley voices
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    this.noiseBuffer = buf;

    this.nextStepTime = ctx.currentTime + 0.08;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  }

  unlock() {
    this.init();
  }

  musicGainTarget() {
    return this.musicEnabled && !this.muted ? this.musicVol * 0.72 : 0;
  }

  sfxGainTarget() {
    return this.sfxEnabled && !this.muted ? this.sfxVol : 0;
  }

  applyGains() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.linearRampToValueAtTime(this.muted ? 0 : 1, t + 0.06);
    this.musicBus.gain.cancelScheduledValues(t);
    this.musicBus.gain.linearRampToValueAtTime(this.musicGainTarget(), t + 0.12);
    this.sfxBus.gain.cancelScheduledValues(t);
    this.sfxBus.gain.linearRampToValueAtTime(this.sfxGainTarget(), t + 0.05);
  }

  setMuted(muted) {
    this.muted = !!muted;
    this.applyGains();
  }

  setMusicEnabled(enabled) {
    this.musicEnabled = !!enabled;
    this.applyGains();
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = !!enabled;
    this.applyGains();
  }

  setMusicVolume(v) {
    this.musicVol = Math.max(0, Math.min(1, v));
    this.applyGains();
  }

  setSfxVolume(v) {
    this.sfxVol = Math.max(0, Math.min(1, v));
    this.applyGains();
  }

  setMode(mode) {
    if (mode === this.mode) return;
    this.mode = mode;
    if (!this.ctx) return;
    this.nextStepTime = this.ctx.currentTime + 0.08;
    this.step = 0;
    if (mode === 'victory') this.playVictory();
    if (mode === 'defeat') this.playDefeat();
  }

  setPaused(paused) {
    this.paused = !!paused;
  }

  setIntensity(v) {
    this.intensity = Math.max(0, Math.min(1, v));
  }

  /* ------------------------------------------------------------------ */
  /*  Music scheduler                                                    */
  /* ------------------------------------------------------------------ */

  update() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    if (this.mode === 'none' || this.mode === 'victory' || this.mode === 'defeat') return;
    if (this.paused) return;
    const now = this.ctx.currentTime;
    if (this.nextStepTime < now - 0.35) this.nextStepTime = now + 0.06;
    let guard = 0;
    while (this.nextStepTime < now + 0.18 && guard++ < 8) {
      this.scheduleStep(this.step, this.nextStepTime);
      this.step = (this.step + 1) % LOOP_STEPS;
      this.nextStepTime += STEP_DUR;
    }
  }

  scheduleStep(step, t) {
    const bar = Math.floor(step / 16) % 4;
    const s = step % 16;
    const chord = CHORDS[bar];
    const isTitle = this.mode === 'title';
    const isBoss = this.mode === 'boss';
    const level = this.intensity;

    // Pads on bar downbeats
    if (s === 0) {
      this.pad(chord.notes.slice(0, 3), t, isTitle ? 1.0 : 0.72, isTitle ? 0.034 : 0.04, isBoss ? 520 : 760);
      if (this.mode !== 'title' || bar % 2 === 0) this.pad([chord.notes[3] * 2], t + 0.02, 0.8, 0.011, 1400, 'sine');
    }

    if (isTitle) {
      // Dreamy title arpeggio
      if (s % 2 === 0) {
        const idx = TITLE_BELLS[(step / 2) % TITLE_BELLS.length];
        const note = 146.83 * Math.pow(2, idx / 12);
        this.bell(note, t, 0.032, 1.1);
      }
      if (s === 0 || s === 8) {
        this.pluck(chord.notes[1] * 2, t, 0.032, 0.8);
      }
      return;
    }

    // ----------------- battle & boss -----------------
    // War drums
    const kickPattern = isBoss ? [0, 2, 4, 6, 8, 10, 12, 14] : [0, 3, 6, 8, 11, 14];
    const extraKick = s === 8 || (isBoss && s % 4 === 0);
    if (kickPattern.includes(s)) this.kick(t, (s === 0 || extraKick ? 0.58 : 0.38) * (0.8 + level * 0.35));
    if (s === 4 || s === 12) this.snare(t, 0.24 + level * 0.08);
    if (s % 2 === 1) this.hat(t, 0.055, 0.035);
    if (s % 2 === 0) this.hat(t, 0.032, 0.02);

    // Driving bass pulse
    if (s % 2 === 0) {
      const octave = s === 6 || s === 14 ? 2 : 1;
      this.bass(chord.root * octave, t, 0.115 + level * 0.025, STEP_DUR * 1.7);
    }

    // Heroic arpeggio plucks
    if (s % 2 === 0 || (isBoss && s % 4 === 1)) {
      const arpIdx = BATTLE_ARPS[(Math.floor(step / 2) + bar * 3) % BATTLE_ARPS.length];
      const octave = s === 12 ? 4 : 2;
      this.pluck(chord.notes[arpIdx % 3] * octave, t, 0.05 + level * 0.018, 0.34, s % 4 === 0 ? 0.09 : 0);
    }
    // Sparse brass swell in boss mode
    if (isBoss && (s === 0 || s === 8)) {
      this.brass(chord.notes[0], t, 0.058, 0.55);
      this.brass(chord.notes[1], t, 0.038, 0.5);
    }
    // Melodic motif every other bar
    if ((bar === 1 || bar === 3) && s % 4 === 0) {
      const motif = [0, 2, 1, 3][s / 4];
      this.bell(chord.notes[motif] * 2, t, 0.035, 0.7);
    }
    // Big downbeat accent
    if (s === 0) this.noise({ t, dur: 0.7, gain: 0.07, type: 'lowpass', freq: 600, q: 0.7, attack: 0.05 });
  }

  /* ------------------------------------------------------------------ */
  /*  Synth voices                                                       */
  /* ------------------------------------------------------------------ */

  env(gainNode, t, attack, peak, decay, sustain = 0.0001, release = 0.05, hold = 0) {
    const g = gainNode.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(0.0001, t);
    g.linearRampToValueAtTime(peak, t + attack);
    if (hold > 0) {
      g.setValueAtTime(peak, t + attack + hold);
      g.exponentialRampToValueAtTime(Math.max(0.0001, sustain), t + attack + hold + decay);
    } else {
      g.exponentialRampToValueAtTime(Math.max(0.0001, sustain), t + attack + decay);
    }
    g.linearRampToValueAtTime(0.0001, t + attack + hold + decay + release);
  }

  tone(opts) {
    if (!this.ctx) return;
    const { t = this.ctx.currentTime, type = 'sine', freq = 440, freqEnd = null, dur = 0.3, gain = 0.1, attack = 0.005, dest = this.musicBus, detune = 0, pan = 0, filterType = null, filterFreq = 1200, filterEnd = null, q = 0.8, hold = 0, release = 0.04, curve = 'exp' } = opts;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(Math.max(1, freqEnd), t + attack + hold + dur);
    if (detune) osc.detune.value = detune;
    const g = ctx.createGain();
    this.env(g, t, attack, gain, dur, 0.0001, release, hold);
    let node = osc;
    if (filterType) {
      const f = ctx.createBiquadFilter();
      f.type = filterType;
      f.frequency.setValueAtTime(filterFreq, t);
      if (filterEnd) f.frequency.exponentialRampToValueAtTime(Math.max(20, filterEnd), t + attack + hold + dur);
      f.Q.value = q;
      osc.connect(f);
      node = f;
    }
    let out = g;
    if (pan && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = pan;
      g.connect(p);
      out = p;
    }
    node.connect(g);
    out.connect(dest);
    osc.start(t);
    osc.stop(t + attack + hold + dur + release + 0.05);
  }

  noise({ t = this.ctx?.currentTime ?? 0, dur = 0.2, gain = 0.1, type = 'bandpass', freq = 1000, freqEnd = null, q = 1, attack = 0.005, dest = this.sfxBus, pan = 0 }) {
    if (!this.ctx || !this.noiseBuffer) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f);
    f.connect(g);
    if (pan && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = pan;
      g.connect(p);
      p.connect(dest);
    } else {
      g.connect(dest);
    }
    src.start(t, Math.random() * 1.5, dur + 0.08);
  }

  pad(notes, t, dur = 0.8, gain = 0.035, cutoff = 760, type = 'triangle') {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const g = ctx.createGain();
    const attack = 0.75;
    const release = 1.3;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.setValueAtTime(gain, t + dur);
    g.gain.linearRampToValueAtTime(0.0001, t + dur + release);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(cutoff * 0.8, t);
    f.frequency.linearRampToValueAtTime(cutoff, t + 1.0);
    f.Q.value = 0.6;
    notes.forEach((freq, i) => {
      for (const det of type === 'sine' ? [0] : [-6, 7]) {
        const osc = ctx.createOscillator();
        osc.type = type;
        osc.frequency.value = freq;
        osc.detune.value = det + (i - 1) * 2;
        osc.connect(f);
        osc.start(t);
        osc.stop(t + dur + release + 0.1);
      }
    });
    f.connect(g);
    g.connect(this.musicBus);
  }

  bell(freq, t, gain = 0.04, dur = 1.1) {
    if (!this.ctx) return;
    this.tone({ t, type: 'sine', freq, dur, gain, attack: 0.006, release: 0.25, dest: this.musicBus, pan: (Math.random() - 0.5) * 0.5 });
    this.tone({ t, type: 'sine', freq: freq * 2.01, dur: dur * 0.55, gain: gain * 0.32, attack: 0.004, release: 0.15, dest: this.musicBus });
    this.tone({ t, type: 'triangle', freq: freq * 3.02, dur: dur * 0.3, gain: gain * 0.13, attack: 0.004, release: 0.1, dest: this.musicBus });
  }

  pluck(freq, t, gain = 0.06, dur = 0.32, pan = 0) {
    if (!this.ctx) return;
    this.tone({ t, type: 'triangle', freq, dur, gain, attack: 0.004, release: 0.12, dest: this.musicBus, pan, filterType: 'lowpass', filterFreq: 2400, q: 0.7 });
    this.tone({ t, type: 'sawtooth', freq: freq * 0.5, dur: dur * 1.1, gain: gain * 0.25, attack: 0.008, release: 0.15, dest: this.musicBus, filterType: 'lowpass', filterFreq: 700 });
  }

  bass(freq, t, gain = 0.12, dur = 0.24) {
    if (!this.ctx) return;
    this.tone({ t, type: 'sawtooth', freq, dur, gain, attack: 0.008, release: 0.07, dest: this.musicBus, filterType: 'lowpass', filterFreq: 360, filterEnd: 140, q: 1.6 });
    this.tone({ t, type: 'sine', freq, dur: dur * 0.9, gain: gain * 0.9, attack: 0.006, release: 0.05, dest: this.musicBus });
  }

  brass(freq, t, gain = 0.05, dur = 0.5) {
    if (!this.ctx) return;
    this.tone({ t, type: 'sawtooth', freq, dur, gain, attack: 0.08, release: 0.25, dest: this.musicBus, filterType: 'lowpass', filterFreq: 380, filterEnd: 1200, q: 1.2, curve: 'lin' });
    this.tone({ t, type: 'square', freq: freq * 2, dur: dur * 0.8, gain: gain * 0.22, attack: 0.1, release: 0.2, dest: this.musicBus, filterType: 'lowpass', filterFreq: 900 });
  }

  kick(t, gain = 0.5) {
    if (!this.ctx) return;
    this.tone({ t, type: 'sine', freq: 150, freqEnd: 44, dur: 0.26, gain, attack: 0.004, release: 0.06, dest: this.musicBus });
    this.noise({ t, dur: 0.06, gain: gain * 0.22, type: 'lowpass', freq: 800, q: 0.8, dest: this.musicBus });
  }

  snare(t, gain = 0.24) {
    if (!this.ctx) return;
    this.noise({ t, dur: 0.16, gain, type: 'bandpass', freq: 1900, q: 0.8, dest: this.musicBus });
    this.noise({ t, dur: 0.1, gain: gain * 0.55, type: 'highpass', freq: 4500, q: 0.6, dest: this.musicBus });
    this.tone({ t, type: 'triangle', freq: 185, freqEnd: 120, dur: 0.1, gain: gain * 0.55, attack: 0.003, release: 0.04, dest: this.musicBus });
  }

  hat(t, gain = 0.04, dur = 0.03) {
    this.noise({ t, dur, gain, type: 'highpass', freq: 7800, q: 0.6, dest: this.musicBus });
  }

  /* ------------------------------------------------------------------ */
  /*  Sound effects                                                      */
  /* ------------------------------------------------------------------ */

  play(name) {
    if (!this.ctx) return;
    if (!this.sfxEnabled || this.muted) return;
    const t = this.ctx.currentTime + 0.005;
    switch (name) {
      case 'swing0':
      case 'swing1':
      case 'swing2': {
        const k = Number(name.slice(-1));
        const base = 720 + k * 180;
        this.noise({ t, dur: 0.2 + k * 0.04, gain: 0.2, type: 'bandpass', freq: base, freqEnd: base * 2.8, q: 1.6, attack: 0.03 });
        this.tone({ t, type: 'sine', freq: base * 0.6, freqEnd: base * 1.8, dur: 0.16, gain: 0.05, attack: 0.03, dest: this.sfxBus });
        break;
      }
      case 'hit':
      case 'hitHeavy': {
        const heavy = name === 'hitHeavy';
        this.noise({ t, dur: heavy ? 0.18 : 0.1, gain: heavy ? 0.32 : 0.24, type: 'bandpass', freq: heavy ? 900 : 1500, freqEnd: 380, q: 0.8 });
        this.tone({ t, type: 'sine', freq: heavy ? 140 : 190, freqEnd: 55, dur: heavy ? 0.2 : 0.12, gain: heavy ? 0.34 : 0.22, attack: 0.003, release: 0.05, dest: this.sfxBus });
        this.tone({ t, type: 'square', freq: heavy ? 220 : 320, freqEnd: 90, dur: 0.07, gain: 0.055, attack: 0.002, release: 0.03, dest: this.sfxBus });
        break;
      }
      case 'hurt':
        this.tone({ t, type: 'sawtooth', freq: 210, freqEnd: 70, dur: 0.24, gain: 0.2, attack: 0.005, release: 0.08, dest: this.sfxBus, filterType: 'lowpass', filterFreq: 900 });
        this.noise({ t, dur: 0.16, gain: 0.2, type: 'lowpass', freq: 700, q: 0.8 });
        break;
      case 'dash':
        this.noise({ t, dur: 0.26, gain: 0.18, type: 'highpass', freq: 500, freqEnd: 3200, q: 0.8, attack: 0.02 });
        this.tone({ t, type: 'sine', freq: 220, freqEnd: 740, dur: 0.2, gain: 0.07, attack: 0.02, dest: this.sfxBus });
        break;
      case 'portal':
        this.tone({ t, type: 'sawtooth', freq: 55, freqEnd: 128, dur: 0.62, gain: 0.14, attack: 0.12, release: 0.15, dest: this.sfxBus, filterType: 'lowpass', filterFreq: 240, filterEnd: 700, q: 2 });
        this.noise({ t, dur: 0.6, gain: 0.12, type: 'bandpass', freq: 180, freqEnd: 820, q: 2.2, attack: 0.18 });
        break;
      case 'spawnPop':
        this.tone({ t, type: 'sine', freq: 170, freqEnd: 62, dur: 0.2, gain: 0.2, attack: 0.004, release: 0.08, dest: this.sfxBus });
        this.noise({ t, dur: 0.16, gain: 0.15, type: 'bandpass', freq: 600, freqEnd: 240, q: 1 });
        break;
      case 'enemyDie':
        this.noise({ t, dur: 0.42, gain: 0.22, type: 'bandpass', freq: 2000, freqEnd: 220, q: 1.1, attack: 0.01 });
        this.tone({ t, type: 'triangle', freq: 330, freqEnd: 70, dur: 0.36, gain: 0.18, attack: 0.004, release: 0.12, dest: this.sfxBus });
        this.tone({ t: t + 0.04, type: 'sine', freq: 880, freqEnd: 1600, dur: 0.25, gain: 0.035, attack: 0.004, release: 0.1, dest: this.sfxBus });
        break;
      case 'bossDie':
        this.noise({ t, dur: 1.3, gain: 0.3, type: 'lowpass', freq: 1600, freqEnd: 90, q: 0.9, attack: 0.02 });
        this.tone({ t, type: 'sawtooth', freq: 180, freqEnd: 32, dur: 1.2, gain: 0.24, attack: 0.02, release: 0.3, dest: this.sfxBus, filterType: 'lowpass', filterFreq: 700, filterEnd: 100 });
        this.playChord([293.66, 440, 587.33, 880], t + 0.3, 0.06, 1.4);
        break;
      case 'pickup':
        this.tone({ t, type: 'sine', freq: 880, freqEnd: 1320, dur: 0.1, gain: 0.075, attack: 0.004, release: 0.08, dest: this.sfxBus });
        this.tone({ t: t + 0.04, type: 'sine', freq: 1760, dur: 0.14, gain: 0.035, attack: 0.004, release: 0.1, dest: this.sfxBus });
        break;
      case 'heal':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone({ t: t + i * 0.055, type: 'sine', freq: f, dur: 0.28, gain: 0.075, attack: 0.005, release: 0.12, dest: this.sfxBus }));
        break;
      case 'waveStart':
        this.tone({ t, type: 'sawtooth', freq: 73.42, dur: 0.75, gain: 0.18, attack: 0.09, release: 0.3, dest: this.sfxBus, filterType: 'lowpass', filterFreq: 280, filterEnd: 760, q: 1.4 });
        this.tone({ t: t + 0.05, type: 'sawtooth', freq: 110, dur: 0.72, gain: 0.12, attack: 0.1, release: 0.3, dest: this.sfxBus, filterType: 'lowpass', filterFreq: 420, filterEnd: 1000, q: 1.2 });
        this.noise({ t, dur: 0.7, gain: 0.12, type: 'bandpass', freq: 480, q: 0.8, attack: 0.22 });
        this.bell(587.33, t + 0.1, 0.06, 1.4);
        break;
      case 'waveClear':
        [440, 587.33, 698.46, 880].forEach((f, i) => this.bell(f, t + i * 0.09, 0.055, 1.0));
        break;
      case 'bossSlam':
        this.tone({ t, type: 'sine', freq: 110, freqEnd: 30, dur: 0.55, gain: 0.6, attack: 0.004, release: 0.2, dest: this.sfxBus });
        this.noise({ t, dur: 0.55, gain: 0.38, type: 'lowpass', freq: 1000, freqEnd: 120, q: 1.1 });
        this.noise({ t: t + 0.02, dur: 0.25, gain: 0.16, type: 'bandpass', freq: 2600, q: 0.9 });
        break;
      case 'telegraph':
        this.tone({ t, type: 'sawtooth', freq: 130, freqEnd: 260, dur: 0.35, gain: 0.06, attack: 0.08, release: 0.08, dest: this.sfxBus, filterType: 'lowpass', filterFreq: 600 });
        break;
      case 'bossRoar':
        this.tone({ t, type: 'sawtooth', freq: 92, freqEnd: 46, dur: 1.3, gain: 0.26, attack: 0.12, release: 0.4, dest: this.sfxBus, filterType: 'lowpass', filterFreq: 420, filterEnd: 180, q: 2 });
        this.tone({ t: t + 0.08, type: 'square', freq: 61, freqEnd: 32, dur: 1.2, gain: 0.12, attack: 0.15, release: 0.4, dest: this.sfxBus, filterType: 'lowpass', filterFreq: 260, q: 1.5 });
        this.noise({ t, dur: 1.2, gain: 0.17, type: 'bandpass', freq: 300, freqEnd: 120, q: 1.3, attack: 0.15 });
        break;
      case 'shockwave':
        this.noise({ t, dur: 0.4, gain: 0.22, type: 'lowpass', freq: 900, freqEnd: 180, q: 0.8 });
        this.tone({ t, type: 'sine', freq: 90, freqEnd: 38, dur: 0.4, gain: 0.26, attack: 0.01, release: 0.12, dest: this.sfxBus });
        break;
      case 'transform': {
        // Rising energy charge + bright chord burst
        this.tone({ t, type: 'sawtooth', freq: 140, freqEnd: 920, dur: 0.55, gain: 0.14, attack: 0.06, release: 0.12, dest: this.sfxBus, filterType: 'lowpass', filterFreq: 700, filterEnd: 5200, q: 1.8 });
        this.tone({ t, type: 'sine', freq: 220, freqEnd: 1320, dur: 0.5, gain: 0.12, attack: 0.05, release: 0.14, dest: this.sfxBus });
        this.noise({ t, dur: 0.6, gain: 0.2, type: 'bandpass', freq: 420, freqEnd: 4200, q: 1.1, attack: 0.16 });
        this.tone({ t: t + 0.34, type: 'sine', freq: 74, freqEnd: 34, dur: 0.55, gain: 0.42, attack: 0.006, release: 0.2, dest: this.sfxBus });
        this.noise({ t: t + 0.34, dur: 0.42, gain: 0.24, type: 'lowpass', freq: 1400, freqEnd: 180, q: 0.9 });
        [440, 587.33, 880, 1174.66].forEach((f, i) => this.bell(f * 1.5, t + 0.34 + i * 0.03, 0.045, 0.9));
        break;
      }
      case 'revert':
        this.tone({ t, type: 'sine', freq: 620, freqEnd: 150, dur: 0.4, gain: 0.12, attack: 0.01, release: 0.16, dest: this.sfxBus });
        this.noise({ t, dur: 0.35, gain: 0.14, type: 'bandpass', freq: 1800, freqEnd: 260, q: 1.1 });
        break;
      case 'uiClick':
        this.tone({ t, type: 'sine', freq: 620, freqEnd: 880, dur: 0.07, gain: 0.08, attack: 0.003, release: 0.06, dest: this.sfxBus });
        this.tone({ t, type: 'triangle', freq: 310, dur: 0.06, gain: 0.04, attack: 0.003, release: 0.05, dest: this.sfxBus });
        break;
      case 'uiBack':
        this.tone({ t, type: 'sine', freq: 480, freqEnd: 300, dur: 0.09, gain: 0.07, attack: 0.003, release: 0.07, dest: this.sfxBus });
        break;
      default:
        break;
    }
  }

  playChord(freqs, t = this.ctx.currentTime, gain = 0.05, dur = 1.2) {
    freqs.forEach((f, i) => this.bell(f, t + i * 0.04, gain, dur));
  }

  playVictory() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + 0.05;
    VICTORY_NOTES.forEach((f, i) => {
      this.bell(f, t + i * 0.16, 0.075, 1.8);
      this.tone({ t: t + i * 0.16, type: 'triangle', freq: f, dur: 0.5, gain: 0.055, attack: 0.01, release: 0.3, dest: this.musicBus });
    });
    [146.83, 220, 293.66, 440].forEach((f) => {
      this.tone({ t: t + 0.95, type: 'triangle', freq: f, dur: 2.4, gain: 0.04, attack: 0.5, release: 1.4, dest: this.musicBus });
      this.tone({ t: t + 0.95, type: 'triangle', freq: f * 1.004, dur: 2.4, gain: 0.03, attack: 0.5, release: 1.4, dest: this.musicBus });
    });
  }

  playDefeat() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + 0.08;
    [293.66, 261.63, 220, 146.83].forEach((f, i) => {
      this.tone({ t: t + i * 0.26, type: 'triangle', freq: f, dur: 0.7, gain: 0.085, attack: 0.02, release: 0.35, dest: this.musicBus });
      this.tone({ t: t + i * 0.26, type: 'sine', freq: f / 2, dur: 0.8, gain: 0.07, attack: 0.03, release: 0.4, dest: this.musicBus });
    });
    [73.42, 110, 146.83].forEach((f) => {
      this.tone({ t: t + 1.05, type: 'sawtooth', freq: f, dur: 2.2, gain: 0.035, attack: 0.6, release: 1.2, dest: this.musicBus, filterType: 'lowpass', filterFreq: 360 });
    });
  }
}

export const STEP = STEP_DUR;
