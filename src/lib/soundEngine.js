"use client";

/**
 * Web Audio synthesizer tuned to match the reference video's audio:
 * - Crisp tactile hover/click pops
 * - Bright glassy boot chime + playful upward synth pop
 * - Upbeat ~112 BPM tropical-marimba + warm sub-bass + clap/snap + offbeat hi-hat groove
 */
class CyberSoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.ambientRunning = false;
    this.ambientTimer = null;
    this.masterGain = null;
    this.reverbNode = null;
    this.reverbSend = null;
    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  _notify() {
    const state = { muted: this.muted, ambientRunning: this.ambientRunning };
    this.listeners.forEach((fn) => {
      try {
        fn(state);
      } catch {
        // ignore listener errors
      }
    });
  }

  _buildReverbImpulse(ctx, seconds = 1.2, decay = 3.0) {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * seconds);
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const channel = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        channel[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    return impulse;
  }

  _ensureCtx() {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.48;

      const masterFilter = this.ctx.createBiquadFilter();
      masterFilter.type = "lowpass";
      masterFilter.frequency.value = 7800;
      masterFilter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.dryBus = masterFilter;

      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = this._buildReverbImpulse(this.ctx, 1.2, 3.0);
      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = 0.24;
      this.reverbNode.connect(this.reverbSend);
      this.reverbSend.connect(masterFilter);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.48, this.ctx.currentTime, 0.04);
    }
    if (muted) this.stopAmbient();
    else this._notify();
  }

  isMuted() {
    return this.muted;
  }

  isAmbientRunning() {
    return this.ambientRunning;
  }

  // Subtle soft glass tick on hover
  playHover() {
    if (this.muted) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.024);
    gain.gain.setValueAtTime(0.025, now);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.028);

    osc.connect(gain);
    gain.connect(this.dryBus);
    osc.start(now);
    osc.stop(now + 0.032);
  }

  // Crisp pop/click matching the UI click in the video
  playClick() {
    if (this.muted) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime;

    const pop = ctx.createOscillator();
    const popGain = ctx.createGain();
    pop.type = "sine";
    pop.frequency.setValueAtTime(340, now);
    pop.frequency.exponentialRampToValueAtTime(110, now + 0.04);
    popGain.gain.setValueAtTime(0.16, now);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    pop.connect(popGain);
    popGain.connect(this.dryBus);
    pop.start(now);
    pop.stop(now + 0.05);

    const bufSize = Math.floor(ctx.sampleRate * 0.012);
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.3));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 2600;
    bp.Q.value = 1.6;
    const nGain = ctx.createGain();
    nGain.gain.value = 0.1;
    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(this.dryBus);
    noise.start(now);
  }

  // Soft terminal keystroke tick
  playKeyTick() {
    if (this.muted) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(310 + Math.random() * 80, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.022);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

    osc.connect(gain);
    gain.connect(this.dryBus);
    osc.start(now);
    osc.stop(now + 0.028);
  }

  // Bright glassy boot chime + playful upward synth pop (matching 0:04-0:06.5 in the video)
  playBootSequence() {
    if (this.muted) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Warm glassy chord shimmer (D5, F5, A5, C6)
    [293.66, 349.23, 440.0, 523.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = now + i * 0.065;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.085, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      osc.connect(gain);
      gain.connect(this.reverbNode);
      gain.connect(this.dryBus);
      osc.start(t);
      osc.stop(t + 0.7);
    });

    // Playful ascending "bloop" synth pop
    const pop = ctx.createOscillator();
    const popGain = ctx.createGain();
    const popStart = now + 0.35;
    pop.type = "sine";
    pop.frequency.setValueAtTime(320, popStart);
    pop.frequency.exponentialRampToValueAtTime(760, popStart + 0.14);
    popGain.gain.setValueAtTime(0.001, popStart);
    popGain.gain.linearRampToValueAtTime(0.11, popStart + 0.025);
    popGain.gain.exponentialRampToValueAtTime(0.001, popStart + 0.22);
    pop.connect(popGain);
    popGain.connect(this.reverbNode);
    popGain.connect(this.dryBus);
    pop.start(popStart);
    pop.stop(popStart + 0.25);
  }

  // Crisp bright resolution bell when ROOT ACCESS granted
  playSuccessAccess() {
    if (this.muted) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [587.33, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = now + i * 0.06;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.075, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(gain);
      gain.connect(this.reverbNode);
      gain.connect(this.dryBus);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  }

  // Air-whoosh + laser shimmer when the emblem slashes across the Hero name
  playSlashReveal() {
    if (this.muted) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const bufSize = Math.floor(ctx.sampleRate * 0.35);
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      const env = Math.sin((i / bufSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(600, now);
    filter.frequency.exponentialRampToValueAtTime(3400, now + 0.22);
    filter.Q.value = 2.0;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.reverbNode);
    gain.connect(this.dryBus);
    src.start(now);

    // Bright laser harmonic glint
    const osc = ctx.createOscillator();
    const oGain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(880, now + 0.04);
    osc.frequency.exponentialRampToValueAtTime(1480, now + 0.24);
    oGain.gain.setValueAtTime(0.055, now + 0.04);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(oGain);
    oGain.connect(this.reverbNode);
    osc.start(now + 0.04);
    osc.stop(now + 0.3);
  }

  // Upbeat ~112 BPM tropical-marimba + warm sub-bass + clap/snap groove matching the video soundtrack
  startAmbient() {
    if (this.muted || this.ambientRunning) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;

    this.ambientRunning = true;
    this._notify();

    // 4-bar progression in D minor / F major (Dm -> Bb -> F -> C)
    const chords = [
      [293.66, 349.23, 440.0], // Dm
      [233.08, 293.66, 349.23], // Bb
      [261.63, 349.23, 440.0], // F
      [261.63, 329.63, 392.0], // C
    ];
    const bassRoots = [73.42, 58.27, 87.31, 65.41]; // D2, Bb1, F2, C2

    // 32 8th-note steps (4 bars) matching the bouncy steel-marimba hook
    const melody = [
      587.33, null, 698.46, 880.0, 783.99, null, 698.46, 587.33,
      587.33, null, 698.46, 783.99, 698.46, null, 587.33, null,
      698.46, null, 880.0, 1046.5, 880.0, null, 783.99, 698.46,
      659.25, null, 783.99, 698.46, 587.33, null, 523.25, null,
    ];

    let step = 0;

    const playMarimba = (freq, vol = 0.075, dur = 0.28) => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const woody = ctx.createOscillator();
      const gain = ctx.createGain();
      const hGain = ctx.createGain();
      const wGain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      // Steel-marimba 2x octave shimmer
      harmonic.type = "triangle";
      harmonic.frequency.setValueAtTime(freq * 2, now);
      hGain.gain.setValueAtTime(0.16, now);
      hGain.gain.exponentialRampToValueAtTime(0.01, now + 0.09);

      // Short wooden mallet click at 4x harmonic
      woody.type = "sine";
      woody.frequency.setValueAtTime(freq * 4, now);
      wGain.gain.setValueAtTime(0.06, now);
      wGain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);

      osc.connect(gain);
      harmonic.connect(hGain);
      hGain.connect(gain);
      woody.connect(wGain);
      wGain.connect(gain);

      gain.connect(this.dryBus);
      gain.connect(this.reverbNode);

      osc.start(now);
      harmonic.start(now);
      woody.start(now);
      osc.stop(now + dur + 0.03);
      harmonic.stop(now + dur + 0.03);
      woody.stop(now + 0.04);
    };

    const playBass = (freq) => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      sub.type = "sine";
      sub.frequency.setValueAtTime(freq, now);

      lp.type = "lowpass";
      lp.frequency.setValueAtTime(420, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

      osc.connect(lp);
      sub.connect(lp);
      lp.connect(gain);
      gain.connect(this.dryBus);

      osc.start(now);
      sub.start(now);
      osc.stop(now + 0.26);
      sub.stop(now + 0.26);
    };

    const playKick = () => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(125, now);
      osc.frequency.exponentialRampToValueAtTime(44, now + 0.11);
      gain.gain.setValueAtTime(0.17, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(gain);
      gain.connect(this.dryBus);
      osc.start(now);
      osc.stop(now + 0.14);
    };

    const playSnapClap = () => {
      const now = ctx.currentTime;
      const bufSize = Math.floor(ctx.sampleRate * 0.055);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.28));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 1850;
      bp.Q.value = 1.1;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.reverbNode);
      g.connect(this.dryBus);
      src.start(now);
    };

    const playHat = () => {
      const now = ctx.currentTime;
      const bufSize = Math.floor(ctx.sampleRate * 0.02);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.3));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 6200;
      const g = ctx.createGain();
      g.gain.value = 0.03;
      src.connect(hp);
      hp.connect(g);
      g.connect(this.dryBus);
      src.start(now);
    };

    const tick = () => {
      if (!this.ambientRunning || this.muted) return;
      const s = step % 32;
      const barIdx = Math.floor(s / 8);
      const barStep = s % 8;

      // Warm plucked pad on chord changes
      if (barStep === 0 || barStep === 3) {
        chords[barIdx].forEach((f, idx) => {
          setTimeout(() => {
            if (this.ambientRunning && !this.muted) playMarimba(f, 0.022, 0.65);
          }, idx * 14);
        });
      }

      // Syncopated tropical bass
      if (barStep === 0 || barStep === 3 || barStep === 6) {
        playBass(bassRoots[barIdx]);
      }

      // Main marimba melody hook
      const note = melody[s];
      if (note) playMarimba(note, 0.072, 0.28);

      // Four-on-the-floor soft kick + snap on 2 & 4 + crisp offbeat hat
      if (barStep % 2 === 0) playKick();
      if (barStep === 2 || barStep === 6) playSnapClap();
      if (barStep % 2 === 1) playHat();

      step += 1;
    };

    tick();
    // ~112 BPM 8th notes (~268ms per step)
    this.ambientTimer = setInterval(tick, 268);
  }

  stopAmbient() {
    this.ambientRunning = false;
    if (this.ambientTimer) {
      clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
    this._notify();
  }

  toggleAmbient() {
    if (this.ambientRunning) {
      this.stopAmbient();
      return false;
    }
    this.setMuted(false);
    this.startAmbient();
    return true;
  }
}

export const soundEngine = new CyberSoundEngine();
