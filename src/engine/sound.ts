import { PI, SeededRandom, clamp01, lerp, moveTowards, repeat } from './math';

// Exact Web Audio synthesis port of Sound.cs
export class MeadowAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private plucks: AudioBuffer[] = [];
  private grassSteps: AudioBuffer[] = [];
  private woodSteps: AudioBuffer[] = [];
  private stepIndex = 0;
  private cutBuf: AudioBuffer | null = null;
  private windNode: AudioBufferSourceNode | null = null;
  private riverGain: GainNode | null = null;
  private motorGain: GainNode | null = null;
  private motorNode: AudioBufferSourceNode | null = null;
  private started = false;
  private beat = 0;
  private nextBar = 0;
  private nextChime = 0;
  private currentMotorVol = 0;
  private currentMotorPitch = 1;
  private currentRiverVol = 0;

  private static makeBuffer(ctx: AudioContext, count: number, sample: (t: number, i: number) => number): AudioBuffer {
    const buf = ctx.createBuffer(1, count, 44100);
    const data = buf.getChannelData(0);
    for (let i = 0; i < count; i++) data[i] = sample(i / 44100, i);
    return buf;
  }

  unlock(): void {
    if (this.started) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      this.ctx = ctx;
      this.masterGain = ctx.createGain();
      this.masterGain.gain.value = 1;
      this.masterGain.connect(ctx.destination);

      const freqs = [293.66, 329.63, 370, 440, 493.88, 587.33];
      this.plucks = freqs.map((hz) =>
        MeadowAudio.makeBuffer(ctx, 66150, (t) => {
          const a = PI * 2 * hz * t;
          return Math.min(1, t * 170) * Math.exp(-t * 4) * (Math.sin(a) * 0.48 + Math.sin(2.008 * a) * 0.115 + Math.sin(a * 3) * 0.052);
        }),
      );

      let low = 0;
      let mid = 0;
      const windBuf = MeadowAudio.makeBuffer(ctx, 44100 * 9, (t) => {
        low = lerp(low, Math.random() * 2 - 1, 0.026);
        mid = lerp(mid, low, 0.038);
        const chirp = repeat(t, 4.5);
        let s = mid * (0.43 + 0.19 * Math.sin((t * PI * 4) / 9));
        if (chirp < 0.43) {
          s +=
            0.015 *
            Math.sin(2 * PI * (1910 + 675 * chirp) * chirp) *
            Math.sin((PI * chirp) / 0.43) *
            Math.pow(Math.sin(PI * chirp * 5), 2);
        }
        return s;
      });
      const windGain = ctx.createGain();
      windGain.gain.value = 0.44;
      windGain.connect(this.masterGain);
      const windNode = ctx.createBufferSource();
      windNode.buffer = windBuf;
      windNode.loop = true;
      windNode.connect(windGain);
      windNode.start();
      this.windNode = windNode;

      let coarse = 0;
      let fine = 0;
      const washBuf = MeadowAudio.makeBuffer(ctx, 44100 * 6, (_, i) => {
        const s = Math.random() * 2 - 1;
        coarse = lerp(coarse, s, 0.045);
        fine = lerp(fine, s, 0.29);
        return (0.64 * coarse + 0.16 * fine) * (0.88 + 0.12 * Math.sin((i * PI * 4) / (44100 * 6)));
      });
      this.riverGain = ctx.createGain();
      this.riverGain.gain.value = 0;
      this.riverGain.connect(this.masterGain);
      const riverNode = ctx.createBufferSource();
      riverNode.buffer = washBuf;
      riverNode.loop = true;
      riverNode.connect(this.riverGain);
      riverNode.start();

      const rng = new SeededRandom(135);
      // 4 soft, natural grassy rustle footsteps (varied heel touch + double-wave grass blade swish)
      this.grassSteps = Array.from({ length: 4 }, (_, v) => {
        const vrng = new SeededRandom(135 + v * 97);
        let lp = 0;
        let lpSlow = 0;
        let hpPrev = 0;
        const heelFreq = 76 + v * 5;
        const swishCenter = 0.068 + (v % 2) * 0.014;
        const crackleAt = 0.032 + v * 0.017;
        return MeadowAudio.makeBuffer(ctx, 11500, (t) => {
          const white = vrng.next01() * 2 - 1;
          lp = lerp(lp, white, 0.28 + (v % 3) * 0.04);
          lpSlow = lerp(lpSlow, lp, 0.14);
          const midBand = lp - lpSlow; // soft ~1.2–2.6 kHz grass brush
          const highBand = white - hpPrev;
          hpPrev = lerp(hpPrev, white, 0.55); // airy blade whisper
          const heelEnv = Math.min(1, t * 180) * Math.exp(-36 * t);
          const swishEnv = Math.exp(-Math.pow((t - swishCenter) / 0.046, 2));
          const tailEnv = Math.min(1, t * 120) * Math.exp(-15 * t);
          const heel = 0.065 * heelEnv * Math.sin(2 * PI * (heelFreq - 28 * t) * t);
          const brush = midBand * (0.48 * tailEnv + 0.55 * swishEnv);
          const whisper = highBand * 0.16 * swishEnv;
          const stalk = 0.09 * midBand * Math.exp(-Math.abs(t - crackleAt) * 190);
          return (heel + brush + whisper + stalk) * 0.92;
        });
      });

      // 2 warm hollow cedar plank taps for the arched river bridges
      this.woodSteps = Array.from({ length: 2 }, (_, v) => {
        const vrng = new SeededRandom(419 + v * 61);
        let scuff = 0;
        const f1 = v === 0 ? 148 : 162;
        const f2 = v === 0 ? 268 : 292;
        const f3 = v === 0 ? 445 : 488;
        return MeadowAudio.makeBuffer(ctx, 7200, (t) => {
          const white = vrng.next01() * 2 - 1;
          scuff = lerp(scuff, white, 0.19);
          const atk = Math.min(1, t * 650);
          const knock =
            atk *
            (0.42 * Math.exp(-44 * t) * Math.sin(2 * PI * f1 * t) +
              0.24 * Math.exp(-62 * t) * Math.sin(2 * PI * f2 * t) +
              0.12 * Math.exp(-88 * t) * Math.sin(2 * PI * f3 * t));
          const sole = scuff * 0.16 * Math.min(1, t * 260) * Math.exp(-34 * t);
          return knock + sole;
        });
      });

      this.cutBuf = MeadowAudio.makeBuffer(ctx, 5750, (t) => {
        const edge = rng.next01() * 2 - 1;
        return 0.52 * edge * (Math.exp(-144 * t) + 0.6 * Math.exp(-185 * Math.abs(t - 0.047))) + 0.23 * Math.sin(2 * PI * 1630 * t) * Math.exp(-71 * t);
      });

      const motorBuf = MeadowAudio.makeBuffer(ctx, 44100, (t) => {
        const a = 2 * PI * t;
        return (0.25 * Math.sin(61 * a) + 0.14 * Math.sin(122 * a + Math.sin(3 * a)) + 0.08 * Math.sin(184 * a) + 0.04 * Math.sin(487 * a)) * (0.8 + 0.2 * Math.sin(13 * a));
      });
      this.motorGain = ctx.createGain();
      this.motorGain.gain.value = 0;
      this.motorGain.connect(this.masterGain);
      const motorNode = ctx.createBufferSource();
      motorNode.buffer = motorBuf;
      motorNode.loop = true;
      motorNode.connect(this.motorGain);
      motorNode.start();
      this.motorNode = motorNode;

      this.started = true;
      this.nextBar = ctx.currentTime;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    } catch {
      // Ignore audio failures in restricted browsers
    }
  }

  private playOneShot(buf: AudioBuffer | null, volume: number, pitch = 1): void {
    if (!this.ctx || !this.masterGain || !buf || this.ctx.state !== 'running') return;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = pitch;
    const g = this.ctx.createGain();
    g.gain.value = volume;
    src.connect(g);
    g.connect(this.masterGain);
    src.start();
  }

  stepSound(bob: number, muted: boolean, onBridge = false): void {
    if (muted) return;
    const pool = onBridge ? this.woodSteps : this.grassSteps;
    if (pool.length === 0) return;
    const idx = this.stepIndex++ % pool.length;
    const wobble = 0.04 * Math.sin(bob * 5 + idx * 1.7);
    const pitch = (onBridge ? 0.96 : 0.94) + (idx % 2 === 0 ? 0.0 : 0.05) + wobble;
    const volume = onBridge ? 0.22 + 0.02 * Math.abs(Math.cos(bob * 3)) : 0.23 + 0.03 * Math.abs(Math.sin(bob * 4));
    this.playOneShot(pool[idx], volume, pitch);
  }

  pluck(k: number, isWalk: boolean, stage: number, muted: boolean): void {
    if (muted) return;
    const idx = clampInt(k, 0, this.plucks.length - 1);
    if (isWalk && stage >= 1 && stage <= 4) {
      this.playOneShot(this.cutBuf, stage === 1 ? 0.34 : 0.14, 1);
    }
    const now = performance.now() / 1000;
    if (!isWalk || stage < 3 || now > this.nextChime) {
      this.playOneShot(this.plucks[idx], stage >= 1 ? 0.104 : 0.28, 1);
      this.nextChime = now + 0.43;
    }
  }

  chord(muted: boolean): void {
    if (muted) return;
    for (const k of [0, 2, 3, 5]) {
      this.playOneShot(this.plucks[k], 0.19, 1);
    }
  }

  tick(
    dt: number,
    muted: boolean,
    finaleFilm: boolean,
    isWalk: boolean,
    isTitle: boolean,
    stage: number,
    hasSpace: boolean,
    ready: boolean,
    autoBar: boolean,
    sinceCut: number,
    waterLevel: number,
  ): void {
    if (!this.started || !this.ctx || !this.masterGain) return;
    const silent = muted || finaleFilm;
    this.masterGain.gain.value = silent ? 0 : 1;
    if (silent || this.ctx.state !== 'running') return;

    const power = isWalk && stage >= 3 && hasSpace && !ready;
    const targetGain = stage === 7 ? 0.065 : stage >= 5 ? (autoBar ? 0.22 : 0.074) : sinceCut < 0.18 ? 0.092 : 0;
    this.currentMotorVol = moveTowards(this.currentMotorVol, power ? targetGain : 0, dt * 0.8);
    const targetPitch = stage === 7 ? 2.75 : stage < 5 ? 1.84 : autoBar ? 1.1 : 0.79;
    this.currentMotorPitch = lerp(this.currentMotorPitch, targetPitch, clamp01(dt * 9));
    if (this.motorGain && this.motorNode) {
      this.motorGain.gain.value = this.currentMotorVol;
      this.motorNode.playbackRate.value = this.currentMotorPitch;
    }
    this.currentRiverVol = moveTowards(this.currentRiverVol, isTitle ? 0 : waterLevel * 0.46, dt * 0.36);
    if (this.riverGain) {
      this.riverGain.gain.value = this.currentRiverVol;
    }

    const now = this.ctx.currentTime;
    if (this.nextBar > now) return;
    const pattern = [0, 3, 5, 2, 1, 4, 2, 3];
    this.playOneShot(this.plucks[pattern[this.beat % 8]], 0.27, 0.5);
    this.beat++;
    this.nextBar = now + (this.beat % 4 === 0 ? 4.7 : 1.8);
  }
}

function clampInt(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}
