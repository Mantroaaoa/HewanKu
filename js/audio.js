/**
 * Web Audio API sound synthesizer for Safari Mikro Interaktif.
 * Supports optional external `soundUrl` files via HTML5 Audio,
 * falling back to organic procedural synthesis when `soundUrl` is null.
 */

const MUTE_STORAGE_KEY = 'safari-mikro-muted';

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.noiseBuffer = null;
    this.muted = this.readSavedMute();
  }

  readSavedMute() {
    try {
      return window.localStorage.getItem(MUTE_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  }

  saveMute(val) {
    try {
      window.localStorage.setItem(MUTE_STORAGE_KEY, String(val));
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  }

  isMuted() {
    return this.muted;
  }

  setMuted(nextMuted) {
    this.muted = Boolean(nextMuted);
    this.saveMute(this.muted);
    return this.muted;
  }

  toggleMute() {
    return this.setMuted(!this.muted);
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.noiseBuffer && this.ctx) {
      const bufferSize = this.ctx.sampleRate * 0.6;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }
    return this.ctx;
  }

  play(animal) {
    if (this.muted || !animal) return false;

    if (animal.soundUrl) {
      try {
        const audio = new Audio(animal.soundUrl);
        audio.volume = 0.7;
        audio.play().catch(() => this.playSynthesized(animal.soundProfile));
        return true;
      } catch {
        return this.playSynthesized(animal.soundProfile);
      }
    }

    return this.playSynthesized(animal.soundProfile);
  }

  playSynthesized(profile) {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    const now = ctx.currentTime;

    switch (profile) {
      case 'ant':
        this.synthAnt(ctx, now);
        break;
      case 'grasshopper':
        this.synthGrasshopper(ctx, now);
        break;
      case 'dragonfly':
        this.synthDragonfly(ctx, now);
        break;
      case 'millipede':
        this.synthMillipede(ctx, now);
        break;
      case 'ladybug':
        this.synthLadybug(ctx, now);
        break;
      case 'firefly':
        this.synthFirefly(ctx, now);
        break;
      case 'butterfly':
        this.synthButterfly(ctx, now);
        break;
      case 'frog':
        this.synthFrog(ctx, now);
        break;
      case 'tadpole':
        this.synthTadpole(ctx, now);
        break;
      case 'gecko':
        this.synthGecko(ctx, now);
        break;
      case 'spider':
        this.synthSpider(ctx, now);
        break;
      case 'bee':
        this.synthBee(ctx, now);
        break;
      default:
        this.synthFirefly(ctx, now);
    }
    return true;
  }

  synthAnt(ctx, now) {
    // Rapid delicate chitinous taps
    for (let i = 0; i < 5; i += 1) {
      const t = now + i * 0.045;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1400 + i * 110, t);
      osc.frequency.exponentialRampToValueAtTime(520, t + 0.032);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.08, t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.038);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.045);
    }
  }

  synthGrasshopper(ctx, now) {
    // Rhythmic stridulation chirp
    const pulses = [0, 0.11, 0.22];
    pulses.forEach((offset) => {
      const t = now + offset;
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(3400, t);
      osc.frequency.exponentialRampToValueAtTime(2950, t + 0.085);

      lfo.type = 'square';
      lfo.frequency.setValueAtTime(52, t);
      lfoGain.gain.setValueAtTime(240, t);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(3300, t);
      filter.Q.setValueAtTime(3.2, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.085, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      lfo.start(t);
      osc.stop(t + 0.095);
      lfo.stop(t + 0.095);
    });
  }

  synthDragonfly(ctx, now) {
    // Crisp papery wing hover sweep
    if (!this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(620, now);
    filter.frequency.exponentialRampToValueAtTime(1450, now + 0.14);
    filter.frequency.exponentialRampToValueAtTime(520, now + 0.36);
    filter.Q.setValueAtTime(2.6, now);

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(34, now);
    lfoGain.gain.setValueAtTime(0.045, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    src.start(now);
    lfo.start(now);
    src.stop(now + 0.44);
    lfo.stop(now + 0.44);
  }

  synthMillipede(ctx, now) {
    // Soft rolling shell-curl wooden clicks
    for (let i = 0; i < 6; i += 1) {
      const t = now + i * 0.052;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(280 - i * 18, t);
      osc.frequency.exponentialRampToValueAtTime(120, t + 0.045);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.12, t + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.055);
    }
  }

  synthLadybug(ctx, now) {
    // Soft shell pop and tiny wing flutter
    const pop = ctx.createOscillator();
    const popGain = ctx.createGain();
    pop.type = 'sine';
    pop.frequency.setValueAtTime(520, now);
    pop.frequency.exponentialRampToValueAtTime(980, now + 0.045);
    popGain.gain.setValueAtTime(0.001, now);
    popGain.gain.linearRampToValueAtTime(0.11, now + 0.006);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    pop.connect(popGain);
    popGain.connect(ctx.destination);
    pop.start(now);
    pop.stop(now + 0.08);

    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(1100, now + 0.04);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now + 0.04);
      gain.gain.linearRampToValueAtTime(0.05, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now + 0.04);
      src.stop(now + 0.3);
    }
  }

  synthFirefly(ctx, now) {
    // Warm night shimmer bell pair
    [880, 1318.5].forEach((freq, idx) => {
      const t = now + idx * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.09, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.48);
    });
  }

  synthButterfly(ctx, now) {
    // Airy silk wing whooshes
    if (!this.noiseBuffer) return;
    [0, 0.16].forEach((offset) => {
      const t = now + offset;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(420, t);
      filter.frequency.exponentialRampToValueAtTime(780, t + 0.09);
      filter.Q.setValueAtTime(1.4, t);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.085, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(t);
      src.stop(t + 0.16);
    });
  }

  synthFrog(ctx, now) {
    // Classic resonant "ribbet" croak
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(310, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(195, now + 0.24);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(620, now);
    filter.frequency.exponentialRampToValueAtTime(980, now + 0.09);
    filter.frequency.exponentialRampToValueAtTime(520, now + 0.24);
    filter.Q.setValueAtTime(4.2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  synthTadpole(ctx, now) {
    // Playful water bubble plop
    [0, 0.12].forEach((offset, idx) => {
      const t = now + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const base = idx === 0 ? 320 : 440;
      osc.frequency.setValueAtTime(base, t);
      osc.frequency.exponentialRampToValueAtTime(base * 2.15, t + 0.085);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.13, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.12);
    });
  }

  synthGecko(ctx, now) {
    // Distinct two-syllable "to-kek" bark
    const notes = [
      { t: 0, startFreq: 420, endFreq: 310, dur: 0.11 },
      { t: 0.16, startFreq: 690, endFreq: 520, dur: 0.15 }
    ];
    notes.forEach((n) => {
      const t = now + n.t;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.startFreq, t);
      osc.frequency.exponentialRampToValueAtTime(n.endFreq, t + n.dur);
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(n.startFreq * 1.4, t);
      filter.Q.setValueAtTime(2.5, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.18, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, t + n.dur);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + n.dur + 0.02);
    });
  }

  synthSpider(ctx, now) {
    // Taut silk web pluck
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.25);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
  }

  synthBee(ctx, now) {
    // Warm humming bee buzz
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(215, now);
    osc2.frequency.setValueAtTime(220, now);
    osc1.frequency.linearRampToValueAtTime(248, now + 0.18);
    osc2.frequency.linearRampToValueAtTime(254, now + 0.18);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(680, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.09, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.44);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.46);
    osc2.stop(now + 0.46);
  }
}

export const soundEngine = new SoundEngine();
