// Web Audio API sound synthesizer for Luxury Car Engine and Assembly effects

class CarAudioSynthesizer {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private activeEngineOsc: OscillatorNode | null = null;
  private activeGain: GainNode | null = null;
  private isEngineRunning: boolean = false;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted && this.isEngineRunning) {
      this.stopEngine();
    }
    return this.isMuted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  // Play metallic part snap sound when scrolling through assembly steps
  public playAssemblySnap() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(320, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.15);
    } catch {
      // Audio permission or context catch
    }
  }

  // Engine ignition & rev simulation
  public playEngineRev(category: "Hyper GT" | "Pure Electric" | "Open Roadster") {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;

      if (category === "Pure Electric") {
        // High-tech futuristic electric motor whine
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 1.2);
        osc.frequency.exponentialRampToValueAtTime(400, now + 2.0);

        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.25, now + 0.4);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 2.2);
      } else {
        // V12 / V8 Atmospheric Muscle Engine Roar with harmonic rumble
        const fundamental = this.ctx.createOscillator();
        const sub = this.ctx.createOscillator();
        const harmonic = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        fundamental.type = "sawtooth";
        sub.type = "triangle";
        harmonic.type = "square";

        // Idle to high RPM rev curve
        const baseFreq = category === "Hyper GT" ? 65 : 75;
        const peakFreq = category === "Hyper GT" ? 380 : 320;

        fundamental.frequency.setValueAtTime(baseFreq, now);
        fundamental.frequency.exponentialRampToValueAtTime(peakFreq, now + 0.8);
        fundamental.frequency.exponentialRampToValueAtTime(baseFreq * 1.2, now + 2.2);

        sub.frequency.setValueAtTime(baseFreq / 2, now);
        sub.frequency.exponentialRampToValueAtTime(peakFreq / 2, now + 0.8);
        sub.frequency.exponentialRampToValueAtTime(baseFreq / 2, now + 2.2);

        harmonic.frequency.setValueAtTime(baseFreq * 2, now);
        harmonic.frequency.exponentialRampToValueAtTime(peakFreq * 1.5, now + 0.8);

        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.3, now + 0.3);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);

        fundamental.connect(gain);
        sub.connect(gain);
        harmonic.connect(gain);
        gain.connect(this.ctx.destination);

        fundamental.start(now);
        sub.start(now);
        harmonic.start(now);

        fundamental.stop(now + 2.4);
        sub.stop(now + 2.4);
        harmonic.stop(now + 2.4);
      }
    } catch {
      // Audio catch
    }
  }

  // Door click / latch sound
  public playDoorClick() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(60, now + 0.09);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.1);
    } catch {
      // Audio catch
    }
  }

  public stopEngine() {
    if (this.activeEngineOsc) {
      try {
        this.activeEngineOsc.stop();
      } catch {
        // ignore
      }
      this.activeEngineOsc = null;
    }
    this.isEngineRunning = false;
  }
}

export const carAudio = new CarAudioSynthesizer();
