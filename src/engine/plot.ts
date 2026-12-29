// Exact port of Plot.cs v1.0.0 — all 8 tiers, 32 ranks, economy, autoDelivery, capacities, and validation
export interface PlotJson {
  stage: number;
  sold: number;
  bonus: number;
  openingSeen: boolean;
  finalBloom: boolean;
  autoDelivery: boolean;
  valleyIndex: number;
  valleyBits: string;
  valleyPicked: number;
  x: number;
  z: number;
  pitch: number;
  yaw: number;
  seconds: number;
  elapsed: number;
  ranks: number[];
}

export class Plot {
  stage = 0;
  sold = 0;
  bonus = 0;
  openingSeen = false;
  finalBloom = false;
  autoDelivery = false;
  valleyIndex = -1;
  valleyBits = '';
  valleyPicked = 0;
  x = 0;
  z = -9;
  pitch = 11;
  yaw = 0;
  seconds = 0;
  elapsed = 0;
  ranks: number[] = new Array(32).fill(0);

  static readonly MaxStage = 7;
  static readonly Ordinary = 9999999;
  static readonly Cost = [200, 2450, 11000, 32000, 64000, 213000, 500000];
  static readonly Storage = [60, 400, 1700, 4800, 9500, 32000, 78000, 540000];
  static readonly Gear = [
    'By hand',
    'Pruners',
    'Comb scoop',
    'Battery plucker',
    'Electric stripper',
    'Row tractor',
    'Self-propelled harvester',
    'Harvest drones',
  ];
  static readonly Benefit = [
    'Pick one flower at a time.',
    'Clip three stems in one squeeze.',
    'Comb a whole patch in one pass.',
    'Hold to pluck in quick bursts.',
    'Sweep a wide strip with a helper.',
    'Drive one or two rows. Space runs the header.',
    'Drive a six-row automatic header.',
    'Survey the valley and gather from every bed.',
  ];
  static readonly Reach = [2.9, 3.6, 4.2, 5.1, 6.7, 9.2, 12.2, 12.2];
  static readonly Beat = [0.29, 0.22, 0.22, 0.12, 0.14, 0.15, 0.15, 0.15];
  static readonly Sweep = [1, 3, 8, 14, 32, 76, 204, 204];
  static readonly BaseFleetRate = 5200;
  static readonly SpeedRate = 645;
  static readonly RangeRate = 430;

  rank(i: number): number {
    return this.ranks[this.stage * 4 + i];
  }
  get capacity(): number {
    return Math.trunc((Plot.Storage[this.stage] * (2 + this.rank(0))) / 2);
  }
  get basket(): number {
    return this.valleyPicked - this.sold;
  }
  get space(): number {
    return this.capacity - this.basket;
  }
  get pace(): number {
    return Plot.Beat[this.stage] / (1 + 0.15 * this.rank(1));
  }
  get span(): number {
    return 1 + 0.12 * this.rank(2);
  }
  get distance(): number {
    return Plot.Reach[this.stage] * this.span;
  }
  get travel(): number {
    return 1 + 0.1 * this.rank(3);
  }
  get fleetRate(): number {
    return Plot.BaseFleetRate + Plot.SpeedRate * this.rank(1) + Plot.RangeRate * this.rank(2);
  }
  get ready(): boolean {
    return this.valleyPicked === Plot.Ordinary;
  }
  get next(): number {
    return this.stage === Plot.MaxStage ? 0 : Plot.Cost[this.stage];
  }
  static price(tier: number, rank: number): number {
    return tier === 7
      ? rank === 0
        ? 180000
        : 360000
      : Math.max(1, Math.trunc((Plot.Cost[tier] * (rank === 0 ? 2 : 5)) / 100));
  }
  get credit(): number {
    let v = this.sold + this.bonus;
    for (let i = 0; i < this.stage; i++) v -= Plot.Cost[i];
    for (let i = 0; i < (this.stage + 1) * 4; i++) {
      for (let j = 0; j < this.ranks[i]; j++) {
        v -= Plot.price(Math.trunc(i / 4), j);
      }
    }
    return v;
  }
  restore(): boolean {
    if (
      this.stage < 0 ||
      this.stage > Plot.MaxStage ||
      this.sold < 0 ||
      this.sold > this.valleyPicked ||
      this.valleyPicked > Plot.Ordinary ||
      this.bonus < 0 ||
      this.bonus > this.valleyPicked ||
      !Array.isArray(this.ranks) ||
      this.ranks.length !== 32
    ) {
      return false;
    }
    for (let i = 0; i < 32; i++) {
      const r = this.ranks[i];
      if (!Number.isInteger(r) || r < 0 || r > 2 || (Math.trunc(i / 4) > this.stage && r !== 0)) {
        return false;
      }
    }
    return (
      Number.isFinite(this.x) &&
      Number.isFinite(this.z) &&
      this.space >= 0 &&
      this.credit >= 0 &&
      (!this.finalBloom || this.ready) &&
      Number.isFinite(this.elapsed) &&
      this.elapsed >= 0 &&
      Number.isFinite(this.seconds) &&
      this.seconds >= 0 &&
      Number.isFinite(this.yaw) &&
      Number.isFinite(this.pitch)
    );
  }
  sell(): number {
    const n = this.basket;
    if (n <= 0) return 0;
    this.sold = this.valleyPicked;
    return n;
  }
  upgrade(): boolean {
    if (this.stage >= Plot.MaxStage || this.credit < this.next) return false;
    this.stage++;
    return true;
  }
  fit(i: number): boolean {
    if (i < 0 || i >= 4 || this.rank(i) >= 2 || this.credit < Plot.price(this.stage, this.rank(i))) {
      return false;
    }
    this.ranks[this.stage * 4 + i]++;
    return true;
  }
  toJSON(): PlotJson {
    return {
      stage: this.stage,
      sold: this.sold,
      bonus: this.bonus,
      openingSeen: this.openingSeen,
      finalBloom: this.finalBloom,
      autoDelivery: this.autoDelivery,
      valleyIndex: this.valleyIndex,
      valleyBits: this.valleyBits,
      valleyPicked: this.valleyPicked,
      x: this.x,
      z: this.z,
      pitch: this.pitch,
      yaw: this.yaw,
      seconds: this.seconds,
      elapsed: this.elapsed,
      ranks: [...this.ranks],
    };
  }
  static fromJSON(raw: unknown): Plot | null {
    if (!raw || typeof raw !== 'object') return null;
    const obj = raw as Record<string, unknown>;
    const p = new Plot();
    if (typeof obj.stage === 'number') p.stage = obj.stage;
    if (typeof obj.sold === 'number') p.sold = obj.sold;
    if (typeof obj.bonus === 'number') p.bonus = obj.bonus;
    if (typeof obj.openingSeen === 'boolean') p.openingSeen = obj.openingSeen;
    if (typeof obj.finalBloom === 'boolean') p.finalBloom = obj.finalBloom;
    if (typeof obj.autoDelivery === 'boolean') p.autoDelivery = obj.autoDelivery;
    if (typeof obj.valleyIndex === 'number') p.valleyIndex = obj.valleyIndex;
    if (typeof obj.valleyBits === 'string') p.valleyBits = obj.valleyBits;
    if (typeof obj.valleyPicked === 'number') p.valleyPicked = obj.valleyPicked;
    if (typeof obj.x === 'number') p.x = obj.x;
    if (typeof obj.z === 'number') p.z = obj.z;
    if (typeof obj.pitch === 'number') p.pitch = obj.pitch;
    if (typeof obj.yaw === 'number') p.yaw = obj.yaw;
    if (typeof obj.seconds === 'number') p.seconds = obj.seconds;
    if (typeof obj.elapsed === 'number') p.elapsed = obj.elapsed;
    if (Array.isArray(obj.ranks)) p.ranks = obj.ranks.map((n) => Number(n));
    return p;
  }
}
