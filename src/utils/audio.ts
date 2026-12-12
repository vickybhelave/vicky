/**
 * Web Audio API synthesizer for sci-fi cybernetic UI interactions
 * Fully self-contained without external audio dependencies.
 * Guaranteed single-trigger sound per click with debounce cooldown.
 */

class SoundSystem {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private lastPlayTime: number = 0; // Cooldown tracker to prevent double sounds
  private lastTypeTime: number = 0; // Fast cooldown tracker for rapid keyboard typing

  constructor() {
    try {
      const stored = localStorage.getItem('vicky_portfolio_muted');
      if (stored !== null) {
        this.isMuted = stored === 'true';
      } else {
        this.isMuted = false;
      }
    } catch {
      this.isMuted = false;
    }
  }

  private initContext(): boolean {
    if (typeof window === 'undefined') return false;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return !!this.ctx;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    try {
      localStorage.setItem('vicky_portfolio_muted', String(this.isMuted));
    } catch {
      // ignore storage errors
    }
    if (!this.isMuted) {
      this.initContext();
      this.playChirp();
    }
    return this.isMuted;
  }

  /**
   * Universal click sound that plays whenever the user clicks ANYWHERE on the website.
   * Debounced with a 100ms cooldown so it NEVER plays a double sound on click/pointerdown.
   */
  public playGlobalClick(isInteractiveElement: boolean = false) {
    if (this.isMuted) return;

    // Strict debounce: Prevent duplicate triggering within 100ms
    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (nowMs - this.lastPlayTime < 100) {
      return;
    }
    this.lastPlayTime = nowMs;

    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Clean single cyber tactile click
      const baseFreq = isInteractiveElement ? 650 : 520;
      const jitter = (Math.random() - 0.5) * 40;
      const startFreq = baseFreq + jitter;
      const endFreq = startFreq * 0.4;

      osc.type = isInteractiveElement ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 100), now + 0.035);

      // Tight, crisp envelope
      const peakVolume = isInteractiveElement ? 0.05 : 0.035;
      gain.gain.setValueAtTime(peakVolume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.045);
    } catch {
      // Silently catch audio errors
    }
  }

  public playClick() {
    this.playGlobalClick(true);
  }

  public playChirp() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(1600, now + 0.06);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.07);
    } catch {
      // ignore
    }
  }

  public playScan() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(440, now + 0.08);

      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.08);
    } catch {
      // ignore
    }
  }

  /**
   * Crisp mechanical keystroke sound for typing inside form inputs.
   * Uses a short 25ms cooldown so rapid typing sounds responsive without clipping.
   */
  public playTypeKey() {
    if (this.isMuted) return;

    const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (nowMs - this.lastTypeTime < 25) {
      return;
    }
    this.lastTypeTime = nowMs;

    this.initContext();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;

      // Subtle tactile key body (short pitched pop)
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      const baseFreq = 1050 + (Math.random() - 0.5) * 160;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.022);

      oscGain.gain.setValueAtTime(0.045, now);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);

      osc.connect(oscGain);
      oscGain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.028);

      // Subtle crisp keycap transient click (short filtered noise burst)
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.014);
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2400 + (Math.random() - 0.5) * 400, now);
      filter.Q.setValueAtTime(1.4, now);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.04, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.014);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);

      noise.start(now);
      noise.stop(now + 0.015);
    } catch {
      // Silently catch audio errors
    }
  }
}

export const sound = new SoundSystem();
