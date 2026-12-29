// Exact port of SnowRun.cs — independent 5-minute winter challenge
function nextSeeded01(state: { s: number }): number {
  state.s = (state.s + 0x6d2b79f5) | 0;
  let t = Math.imul(state.s ^ (state.s >>> 15), 1 | state.s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export class SnowRun {
  static readonly Side = 11;
  static readonly Count = SnowRun.Side * SnowRun.Side; // 121
  static readonly Duration = 300;

  readonly depth = new Float32Array(SnowRun.Count);
  readonly found: [boolean, boolean, boolean] = [false, false, false];
  readonly clues: [number, number, number] = [0, 0, 0];
  readonly flower: number;
  elapsed = 0;
  won = false;

  get finished(): boolean {
    return this.won || this.elapsed >= SnowRun.Duration;
  }
  get blizzard(): boolean {
    return !this.finished && this.elapsed % 45 >= 33;
  }
  get clueCount(): number {
    return (this.found[0] ? 1 : 0) + (this.found[1] ? 1 : 0) + (this.found[2] ? 1 : 0);
  }

  constructor(seed: number) {
    const rng = { s: (seed | 0) || 123456789 };
    this.flower = Math.floor(nextSeeded01(rng) * SnowRun.Count);
    for (let i = 0; i < 3; i++) {
      let candidate = 0;
      do {
        candidate = Math.floor(nextSeeded01(rng) * SnowRun.Count);
      } while (
        candidate === this.flower ||
        (i > 0 && candidate === this.clues[0]) ||
        (i > 1 && candidate === this.clues[1])
      );
      this.clues[i] = candidate;
    }
    this.depth.fill(1);
  }

  tick(dt: number): void {
    if (this.finished || !Number.isFinite(dt) || dt <= 0) return;
    let rem = dt;
    // Substeps keep snowfall stable across a storm boundary.
    while (rem > 0 && !this.finished) {
      const step = Math.min(0.05, rem);
      rem -= step;
      if (this.blizzard) {
        for (let i = 0; i < SnowRun.Count; i++) {
          this.depth[i] = Math.min(1, this.depth[i] + step * 0.12);
        }
      }
      this.elapsed = Math.min(SnowRun.Duration, this.elapsed + step);
    }
  }

  clear(tile: number, dt: number): void {
    if (this.finished || tile < 0 || tile >= SnowRun.Count || !Number.isFinite(dt) || dt <= 0) return;
    this.depth[tile] = Math.max(0, this.depth[tile] - dt * 0.8);
  }

  // Returns 1..3 for a clue, 4 for the flower, 0 when no interaction is possible.
  inspect(tile: number): number {
    if (this.finished || tile < 0 || tile >= SnowRun.Count || this.depth[tile] > 0.04) return 0;
    for (let i = 0; i < 3; i++) {
      if (tile === this.clues[i] && !this.found[i]) {
        this.found[i] = true;
        return i + 1;
      }
    }
    if (tile === this.flower && this.clueCount === 3) {
      this.won = true;
      return 4;
    }
    return 0;
  }

  journal(clue: number): string {
    if (!this.found[clue]) return `Buried letter ${clue + 1}: follow the compass direction below.`;
    const row = Math.trunc(this.flower / SnowRun.Side);
    const col = this.flower % SnowRun.Side;
    if (clue === 0) return `Letter 1: her flower is in row ${row + 1}. Rows count from south to north.`;
    if (clue === 1) return `Letter 2: column ${col + 1}. Columns count from west to east.`;
    return 'Letter 3: white petals, one pink. Clear the marked patch, release E, then tap E.';
  }
}
