/**
 * SonaraAudioEngine.js
 *
 * Procedural Web Audio API sound synthesis engine for SONARA X1.
 * Zero external dependencies. Zero autoplay (requires explicit user enable).
 *
 * Soundscapes & Cues:
 * 1. Awaken: Low-frequency warm harmonic drone (55Hz sub + 110Hz + 220Hz harmonic)
 * 2. Exploded View: Soft precision mechanical tactile click (filtered impulse)
 * 3. Spatial Audio: Spatial harmonic chime (440Hz / 660Hz with gentle pan)
 * 4. ANC Noise: Bandpass filtered pink/brown atmospheric noise (ambient city/cabin)
 * 5. ANC Silence: Smooth inverse wave cutoff to absolute 0dB silence
 */

class SonaraAudioEngine {
  constructor() {
    this.ctx = null;
    this.isEnabled = false;
    this.masterGain = null;
    this.noiseNode = null;
    this.noiseGain = null;
    this.droneOscs = [];
    this.droneGain = null;
    this.lastClickTime = 0;
    this.lastSpatialTime = 0;
  }

  /**
   * Initialize AudioContext on first user gesture
   */
  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    } catch (err) {
      console.warn('[SONARA Audio] Web Audio API unavailable:', err);
    }
  }

  /**
   * Enable / Disable sound
   */
  toggle() {
    this.init();
    this.isEnabled = !this.isEnabled;

    if (!this.isEnabled) {
      this.stopAll();
    } else {
      this.playAwakenTone();
    }

    return this.isEnabled;
  }

  setEnabled(state) {
    if (state === this.isEnabled) return;
    this.init();
    this.isEnabled = state;
    if (!this.isEnabled) {
      this.stopAll();
    } else {
      this.playAwakenTone();
    }
  }

  /**
   * 01 — Awaken: Low-frequency warm acoustic presence
   */
  playAwakenTone() {
    if (!this.isEnabled || !this.ctx) return;
    if (this.droneGain) return; // already active

    const t = this.ctx.currentTime;
    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.setValueAtTime(0.001, t);
    this.droneGain.gain.exponentialRampToValueAtTime(0.25, t + 2.0);
    this.droneGain.connect(this.masterGain);

    const freqs = [55, 110, 220];
    this.droneOscs = freqs.map((freq, i) => {
      const osc = this.ctx.createOscillator();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      osc.connect(this.droneGain);
      osc.start(t);
      return osc;
    });
  }

  /**
   * 02 — Exploded View: Soft precision mechanical click
   * Includes cooldown threshold to prevent rapid stutter
   */
  playMechanicalClick() {
    if (!this.isEnabled || !this.ctx) return;
    const now = performance.now();
    if (now - this.lastClickTime < 180) return; // 180ms cooldown
    this.lastClickTime = now;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, t);
    osc.frequency.exponentialRampToValueAtTime(80, t + 0.04);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(800, t);
    filter.Q.setValueAtTime(4.0, t);

    gain.gain.setValueAtTime(0.3, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.05);
  }

  /**
   * 03 — Spatial Audio: Subtle 3D harmonic ping
   */
  playSpatialPing(pan = 0) {
    if (!this.isEnabled || !this.ctx) return;
    const now = performance.now();
    if (now - this.lastSpatialTime < 350) return;
    this.lastSpatialTime = now;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, t); // C5
    osc.frequency.exponentialRampToValueAtTime(659.25, t + 0.3); // E5

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(0.12, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);

    if (panner) {
      panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan)), t);
      osc.connect(panner);
      panner.connect(gain);
    } else {
      osc.connect(gain);
    }
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.65);
  }

  /**
   * 04 — ANC: Environmental Noise Generation & Collapse
   * @param {number} noiseLevel - 0.0 (silent) to 1.0 (full noise)
   */
  setANCNoiseLevel(noiseLevel) {
    if (!this.isEnabled || !this.ctx) return;
    const t = this.ctx.currentTime;

    if (!this.noiseNode && noiseLevel > 0.01) {
      // Create Pink Noise Buffer
      const bufferSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
        b6 = white * 0.115926;
      }

      this.noiseNode = this.ctx.createBufferSource();
      this.noiseNode.buffer = buffer;
      this.noiseNode.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450, t);

      this.noiseGain = this.ctx.createGain();
      this.noiseGain.gain.setValueAtTime(0.001, t);

      this.noiseNode.connect(filter);
      filter.connect(this.noiseGain);
      this.noiseGain.connect(this.masterGain);
      this.noiseNode.start(t);
    }

    if (this.noiseGain) {
      const targetGain = Math.max(0.0001, noiseLevel * 0.22);
      this.noiseGain.gain.cancelScheduledValues(t);
      this.noiseGain.gain.linearRampToValueAtTime(targetGain, t + 0.05);

      if (noiseLevel <= 0.001) {
        // Complete silence
        this.noiseGain.gain.linearRampToValueAtTime(0.00001, t + 0.1);
      }
    }
  }

  /**
   * Stop all active nodes
   */
  stopAll() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    if (this.droneGain) {
      this.droneGain.gain.linearRampToValueAtTime(0.0001, t + 0.2);
      setTimeout(() => {
        this.droneOscs.forEach(osc => {
          try { osc.stop(); osc.disconnect(); } catch (e) {}
        });
        this.droneOscs = [];
        this.droneGain = null;
      }, 250);
    }

    if (this.noiseNode) {
      try {
        this.noiseNode.stop();
        this.noiseNode.disconnect();
      } catch (e) {}
      this.noiseNode = null;
      this.noiseGain = null;
    }
  }
}

// Singleton export
export const audioEngine = new SonaraAudioEngine();
