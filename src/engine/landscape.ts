import * as THREE from 'three';
import {
  Color4,
  PI,
  SeededRandom,
  U,
  Vec2,
  Vec3,
  X,
  Z,
  clamp,
  clamp01,
  colHex,
  colLerp,
  colShade,
  lerp,
  perlinNoise,
  rad,
  smoothRange,
  v2,
  v3,
  vAdd,
  vCross,
  vDot,
  vLerp,
  vMag,
  vScale,
  vSqrMag,
  vSub,
} from './math';
import { Batch } from './batch';

// Exact port of Landscape.cs, ValleyArt.cs, Frontier.cs, Understory.cs, and Daylight.cs RiverPlants
export class Landscape {
  static readonly Limit = 158;
  static readonly Range = 801;
  static readonly Rim = 192;
  static readonly Width = 2 * Landscape.Rim + 1; // 385
  static readonly Water = -1.18;
  static readonly Stall: Vec3 = v3(-8, 0, 3);
  static readonly Sites: Vec2[] = [
    v2(0, -9),
    v2(36, 63),
    v2(-93, 103),
    v2(-71, 3),
    v2(94, -43),
    v2(-28, -108),
    v2(0, 41),
  ];

  private static readonly Spacing = 12;
  private static readonly Cells = Landscape.Rim / Landscape.Spacing; // 16
  private static readonly crossings = [0, -112];
  private static readonly routes: Vec2[][] = [
    [v2(0, 13), v2(0, 55), v2(9, 60), v2(24, 58), Landscape.Sites[1]],
    [
      v2(0, 55),
      v2(-13, 63),
      v2(-37, 64),
      v2(-57, 71),
      v2(-80, 78),
      v2(-104, 79),
      v2(-112, 90),
      v2(-106, 99),
      Landscape.Sites[2],
    ],
    [
      v2(-13, 1),
      v2(-35, 7),
      v2(-52, -2),
      Landscape.Sites[3],
      v2(-88, 13),
      v2(-112, 18),
      v2(-112, 64),
      v2(-104, 79),
    ],
    [
      v2(13, -4),
      v2(39, -10),
      v2(57, -25),
      v2(81, -27),
      Landscape.Sites[4],
      v2(76, -65),
      v2(24, -78),
      v2(-9, -74),
    ],
    [v2(0, -13), v2(3, -39), v2(-14, -56), v2(-9, -74), Landscape.Sites[5]],
    [v2(-52, -2), v2(-49, -21), v2(-14, -56)],
  ];

  private static height = new Float32Array(Landscape.Width * Landscape.Width);
  private static trail = new Float32Array(Landscape.Width * Landscape.Width);
  private static trunks = new Map<number, Vec3[]>();
  private static skyline: THREE.Object3D[] = [];
  private static rng = new SeededRandom(722);
  private static patchMesh: THREE.Mesh | null = null;
  private static patchOrigin: Vec3 = v3(99999, 0, 99999);
  private static brush = new Batch();
  private static work = new Batch();
  private static wildMat: THREE.Material | null = null;
  private static wildShadow: THREE.Material | null = null;
  private static outerGrid: Vec3[] = new Array((Landscape.Cells + 3) * (Landscape.Cells + 3));

  private static r(a: number, b: number): number {
    return Landscape.rng.range(a, b);
  }
  private static idx(v: number): number {
    return clamp(Math.round(v) + Landscape.Rim, 0, Landscape.Width - 1);
  }
  private static gridGet(arr: Float32Array, a: number, b: number): number {
    return arr[a * Landscape.Width + b];
  }
  private static gridSet(arr: Float32Array, a: number, b: number, val: number): void {
    arr[a * Landscape.Width + b] = val;
  }
  private static sample(grid: Float32Array, x: number, z: number): number {
    const sx = clamp(x + Landscape.Rim, 0, Landscape.Width - 1.001);
    const sz = clamp(z + Landscape.Rim, 0, Landscape.Width - 1.001);
    const a = Math.trunc(sx);
    const b = Math.trunc(sz);
    const fx = sx - a;
    const fz = sz - b;
    const v00 = grid[a * Landscape.Width + b];
    const v10 = grid[(a + 1) * Landscape.Width + b];
    const v01 = grid[a * Landscape.Width + b + 1];
    const v11 = grid[(a + 1) * Landscape.Width + b + 1];
    return lerp(lerp(v00, v10, fx), lerp(v01, v11, fx), fz);
  }

  private static noise(x: number, z: number): number {
    return perlinNoise(57 + x, 121 + z);
  }
  private static hill(x: number, z: number, r: number): number {
    return Math.max(0, 1 - Math.sqrt(x * x + z * z) / r);
  }
  static river(x: number): number {
    return 41 + 6 * Math.sin(x * 0.044) - 3 * Math.sin(x * 0.088);
  }
  private static creek(z: number): number {
    return 47 + 2 * Math.sin(0.24 * (z - 76));
  }
  private static bank(x: number, z: number): number {
    const main = Math.abs(z - Landscape.river(x)) - 5.6 - 1.2 * Math.sin(x * 0.12);
    const branch = Math.max(Math.abs(x - Landscape.creek(z)) - 3.7, Math.max(44 - z, z - 86));
    const pool = Math.sqrt((x - 47) * (x - 47) * 0.76 + (z - 77) * (z - 77)) - 12.4;
    return Math.min(main, Math.min(branch, pool));
  }
  static relief(x: number, z: number): number {
    const d = Math.max(Math.abs(x), Math.abs(z));
    const v = Landscape.noise(x * 0.004, z * 0.004);
    const low = Landscape.noise(0.0018 * x, 0.0018 * z) * 14 + v * 6 + 2.3 * Math.sin(z * 0.026 + x * 0.013);
    return low + (90 + 150 * v) * smoothRange(785, 1020, d);
  }
  static outerY(x: number, z: number): number {
    const sp = Landscape.Spacing;
    const a = sp * Math.floor(x / sp);
    const b = sp * Math.floor(z / sp);
    const u = (x - a) / sp;
    const v = (z - b) / sp;
    return (
      (1 - Math.max(u, v)) * Landscape.relief(a, b) +
      Math.min(u, v) * Landscape.relief(a + sp, b + sp) +
      Math.abs(u - v) * (u > v ? Landscape.relief(a + sp, b) : Landscape.relief(a, b + sp))
    );
  }

  static y(x: number, z: number): number {
    return Math.max(Math.abs(x), Math.abs(z)) >= Landscape.Rim
      ? Landscape.outerY(x, z)
      : Landscape.sample(Landscape.height, x, z);
  }
  static ground(x: number, z: number): Vec3 {
    return v3(x, Landscape.y(x, z), z);
  }
  static path(x: number, z: number): number {
    return Math.max(Math.abs(x), Math.abs(z)) >= Landscape.Rim
      ? 10
      : Landscape.sample(Landscape.trail, x, z);
  }
  static atStall(x: number, z: number): boolean {
    return Math.abs(x - Landscape.Stall.x) < 3.3 && Math.abs(z - Landscape.Stall.z) < 2.2;
  }
  static noPlant(x: number, z: number): boolean {
    if (Math.max(Math.abs(x), Math.abs(z)) > Landscape.Rim) return false;
    return (
      Landscape.bank(x, z) < 0.85 ||
      Landscape.path(x, z) < 1.26 ||
      Landscape.y(x, z) > 29 ||
      (Math.abs(x + 8) < 4.1 && Math.abs(z - 3) < 3.25) ||
      (Math.abs(x - 47) < 25 && z > 78 && z < 95)
    );
  }
  static obstacles(): Vec3[] {
    const out: Vec3[] = [];
    for (const group of Landscape.trunks.values()) {
      for (const p of group) out.push(p);
    }
    return out;
  }

  private static terrainHeight(x: number, z: number): number {
    const edge = Math.max(Math.abs(x), Math.abs(z));
    const bed = 0.27 * Math.sin(0.27 * x + 0.14 * z) + 0.18 * Math.sin(0.49 * z) - 0.08 * Math.cos(0.59 * x);
    if (edge <= 14) return bed;
    const soft = Landscape.noise(0.018 * x, 0.018 * z);
    let h = 0.55 + 4 * (soft - 0.45) + 0.36 * Math.sin(0.158 * z) + Landscape.noise(0.115 * x, 0.115 * z) * 0.7;
    h = Math.max(h, -0.08);
    const peak = Landscape.hill(x + 93, z - 103, 78);
    h +=
      peak * (40 + 5 * Landscape.noise(x * 0.039, z * 0.039)) +
      17 * Landscape.hill(x + 28, z + 111, 51) +
      10 * Landscape.hill(x - 124, z + 22, 57);
    h += smoothRange(118, 185, edge) * 3;
    h += smoothRange(86, 124, z) * (5 + 14 * soft);
    const cap =
      smoothRange(85, 90, z) *
      smoothRange(38, 10, Math.abs(x - 47)) *
      (21 + 3 * Landscape.noise(x * 0.092, z * 0.13));
    h += cap;
    const bank = Landscape.bank(x, z);
    const baseHeight = lerp(Landscape.Water - 2.2, Landscape.Water + 1.67, smoothRange(-3.5, 3.5, bank));
    h = lerp(baseHeight, h, smoothRange(3, 17, bank));
    if (z > 84 && Math.abs(x - 47) < 29) h = Math.max(h, cap + Landscape.Water - 1.2);
    for (const bx of Landscape.crossings) {
      const t = Math.max((Math.abs(x - bx) - 2.2) / 11, (Math.abs(z - Landscape.river(bx)) - 12) / 15);
      if (t < 1 && bank > 1) {
        h = lerp(h, 0.35, smoothRange(1, 0, t) * smoothRange(1, 3, bank));
      }
    }
    if (edge > 116) return lerp(h, Landscape.outerY(x, z), smoothRange(116, 182, edge));
    return lerp(bed, h, smoothRange(14, 26, edge));
  }

  private static markPaths(): void {
    Landscape.trail.fill(10);
    for (const route of Landscape.routes) {
      for (let n = 1; n < route.length; n++) {
        const p = route[n - 1];
        const q = route[n];
        const dx = q.x - p.x;
        const dy = q.y - p.y;
        const sq = dx * dx + dy * dy;
        const a0 = Landscape.idx(Math.min(p.x, q.x) - 6);
        const a1 = Landscape.idx(Math.max(p.x, q.x) + 6);
        const b0 = Landscape.idx(Math.min(p.y, q.y) - 6);
        const b1 = Landscape.idx(Math.max(p.y, q.y) + 6);
        for (let a = a0; a <= a1; a++) {
          for (let b = b0; b <= b1; b++) {
            const vx = a - Landscape.Rim - p.x;
            const vy = b - Landscape.Rim - p.y;
            const k = clamp01((vx * dx + vy * dy) / sq);
            const rx = vx - dx * k;
            const ry = vy - dy * k;
            const r = Math.sqrt(rx * rx + ry * ry);
            const prev = Landscape.gridGet(Landscape.trail, a, b);
            if (r < prev) Landscape.gridSet(Landscape.trail, a, b, r);
          }
        }
      }
    }
  }

  private static deck(dz: number): number {
    return 0.4 + 0.47 * Math.cos((dz * PI) / 23);
  }
  private static onDeck(x: number, z: number): number | null {
    for (const bx of Landscape.crossings) {
      const dz = z - Landscape.river(bx);
      if (Math.abs(x - bx) < 1.85 && Math.abs(dz) <= 11.5) return Landscape.deck(dz);
    }
    return null;
  }
  static isOnBridge(x: number, z: number): boolean {
    return Landscape.onDeck(x, z) !== null;
  }
  static floor(x: number, z: number): number {
    const d = Landscape.onDeck(x, z);
    return d !== null ? d : Landscape.y(x, z);
  }
  static feet(p: Vec3): Vec3 {
    return v3(p.x, Landscape.floor(p.x, p.z), p.z);
  }

  private static cell(x: number, z: number): number {
    return Math.floor(x / 5) + 512 * Math.floor(z / 5);
  }
  private static block(p: Vec3, r: number): void {
    const id = Landscape.cell(p.x, p.z);
    let bin = Landscape.trunks.get(id);
    if (!bin) {
      bin = [];
      Landscape.trunks.set(id, bin);
    }
    bin.push(v3(p.x, r, p.z));
  }

  static open(x: number, z: number): boolean {
    if (!Number.isFinite(x) || !Number.isFinite(z) || Math.abs(x) > Landscape.Range || Math.abs(z) > Landscape.Range) {
      return false;
    }
    if (Landscape.atStall(x, z)) return false;
    if (Landscape.onDeck(x, z) !== null) return true;
    if (Landscape.y(x, z) < Landscape.Water + 0.18) return false;
    const id = Landscape.cell(x, z);
    for (let b = -1; b <= 1; b++) {
      for (let a = -1; a <= 1; a++) {
        const bin = Landscape.trunks.get(id + a + b * 512);
        if (!bin) continue;
        for (const p of bin) {
          if ((x - p.x) * (x - p.x) + (z - p.z) * (z - p.z) < p.y * p.y) return false;
        }
      }
    }
    return true;
  }

  static safe(p: Vec3): Vec3 {
    return Landscape.open(p.x, p.z) ? { ...p } : v3(0, 0, -9);
  }

  private static canStep(from: Vec3, to: Vec3): boolean {
    if (!Landscape.open(to.x, to.z)) return false;
    if ((Landscape.onDeck(from.x, from.z) !== null) !== (Landscape.onDeck(to.x, to.z) !== null)) {
      for (const bx of Landscape.crossings) {
        if (Math.abs(to.x - bx) < 2.5 && Math.abs(to.z - Landscape.river(bx)) < 11) return false;
      }
    }
    const rise = Math.abs(Landscape.floor(from.x, from.z) - Landscape.floor(to.x, to.z));
    return rise < 0.07 + vMag(vSub(to, from)) * (Landscape.path(to.x, to.z) < 1.75 ? 2.6 : 1.15);
  }

  static step(p: Vec3, amount: Vec3): Vec3 {
    const dest = vAdd(p, amount);
    if (Landscape.canStep(p, dest)) return dest;
    let a = vAdd(p, vScale(X, amount.x));
    let b = vAdd(p, vScale(Z, amount.z));
    if (Math.abs(amount.x) < Math.abs(amount.z)) {
      const swap = a;
      a = b;
      b = swap;
    }
    if (Landscape.canStep(p, a)) return a;
    return Landscape.canStep(p, b) ? b : { ...p };
  }

  static waterSound(p: Vec3): number {
    if (Math.max(Math.abs(p.x), Math.abs(p.z)) >= Landscape.Rim) return 0;
    const falls = Landscape.hill(p.x - 47, p.z - 83, 55);
    return 0.26 * smoothRange(20, 0, Landscape.bank(p.x, p.z)) + 0.68 * falls;
  }

  private static wood(x: number, z: number): number {
    const grove =
      Landscape.hill(x + 71, z - 3, 55) +
      0.85 * Landscape.hill(x - 93, z - 83, 54) +
      Landscape.hill(x - 95, z + 111, 52);
    const belt = smoothRange(98, 154, Math.max(Math.abs(x), Math.abs(z)));
    return clamp01(
      grove * 1.55 +
        0.86 * belt +
        0.43 * smoothRange(3, 10, Math.abs(z - Landscape.river(x))) * Landscape.hill(x + 34, z - 48, 45),
    );
  }

  private static landColour(p: Vec3, n: Vec3): Color4 {
    const x = p.x;
    const z = p.z;
    const v = Landscape.noise(0.061 * x, 0.061 * z) * 0.66 + Landscape.noise(0.26 * x, 0.26 * z) * 0.34;
    const gold = smoothRange(14, 90, x) * smoothRange(27, -28, z);
    const green = colLerp(colHex(0x506c37), colHex(0xb2bf5f), v);
    let earth = colLerp(green, colLerp(colHex(0x998237), colHex(0xf0c865), v), gold);
    earth = colLerp(earth, colHex(0x284937), Landscape.wood(x, z) * 0.81);
    earth = colLerp(earth, colHex(0x736a60), smoothRange(1.5, -1, Landscape.bank(x, z)));
    earth = colLerp(
      earth,
      colLerp(colHex(0x414958), colHex(0xa69c85), v),
      Math.max(smoothRange(0.84, 0.51, n.y), smoothRange(22, 32, p.y + 6 * v)),
    );
    earth = colLerp(earth, colHex(0xf6f7fc), smoothRange(33, 39, p.y + v * 7) * smoothRange(0.51, 0.86, n.y));
    const path = smoothRange(2.6, 1.05, Landscape.path(x, z) + 0.5 * v);
    return colLerp(earth, colLerp(colHex(0xa77548), colHex(0xf7d992), v), path);
  }

  private static farTint(p: Vec3, n: Vec3): Color4 {
    const v = Landscape.noise(p.x * 0.013, p.z * 0.013);
    let c = colLerp(colHex(0x436432), colHex(0xb3c26b), v);
    c = colLerp(c, colHex(0x5a615e), smoothRange(0.95, 0.62, n.y));
    return colLerp(c, colHex(0xe3e9ed), smoothRange(80, 146, p.y));
  }

  private static riverTint(p: Vec3): Color4 {
    const depth = Landscape.Water - Landscape.y(p.x, p.z);
    const c = colLerp(colHex(0x0c6677), colHex(0x68d3b6), smoothRange(3, 0.05, depth));
    c.a = smoothRange(1.1, 0, depth);
    return c;
  }

  private static stone(b: Batch, p: Vec3, w: number, h: number, depth: number, tint: Color4): void {
    const angle = Landscape.r(0, 6.28);
    const tilt = Landscape.r(-0.18, 0.18);
    const ring = (i: number, top: number): Vec3 => {
      const a = (i % 8) * PI * 0.25 + angle + top * 0.21;
      const k = (top === 0 ? 1 : 0.72) * (0.96 + 0.13 * Math.sin(3 * a + angle));
      return vAdd(p, v3(w * k * Math.cos(a), h * (top === 0 ? -0.52 : 0.82 + tilt * Math.cos(a)), depth * k * Math.sin(a)));
    };
    for (let i = 0; i < 8; i++) {
      const a = ring(i, 0);
      const c = ring(i + 1, 0);
      const e = ring(i + 1, 1);
      const d = ring(i, 1);
      const t = colShade(tint, Landscape.r(0.78, 1.11));
      b.quad(a, c, e, d, colShade(t, 0.54), t);
      b.tri(d, e, vAdd(p, vScale(U, h)), t, colShade(t, 1.08));
    }
  }

  private static ferns(b: Batch, tree: Vec3, height: number): void {
    const c0 = colHex(0x19412f);
    const c1 = colHex(0x6c9e45);
    const c2 = colHex(0x558537);
    const c3 = colHex(0xb4ca60);
    for (let n = 0; n < 4; n++) {
      const v = vAdd(tree, vScale(rad(n * 2.4 + height), 0.13 * height));
      const p = vSub(Landscape.ground(v.x, v.z), vScale(U, 0.04));
      for (let k = 0; k < 7; k++) {
        const d = rad(k * 2.4 + n * 1.5);
        const w = vScale(vCross(d, U), 0.077);
        const mid = vAdd(vAdd(p, vScale(U, 0.37 + 0.15 * Math.sin(k * 30 + n))), vScale(d, 0.24));
        const tip = vSub(vAdd(mid, vScale(d, 0.27)), vScale(U, 0.12));
        b.tri(p, vAdd(mid, w), vSub(mid, w), c0, c1, 0, 0.26);
        b.tri(vSub(mid, w), vAdd(mid, w), tip, c2, c3, 0.26, 0.37);
      }
    }
  }

  private static pine(b: Batch, p: Vec3, h: number, coarse: boolean): void {
    const bark = colHex(0x573d2d);
    b.tube(vSub(p, vScale(U, 0.52)), vAdd(p, vScale(U, h * 0.8)), 0.029 * h, 0.009 * h, colShade(bark, 0.45), bark, 6);
    const count = coarse ? 4 : 8;
    const sides = coarse ? 7 : 12;
    const tone = Landscape.r(0.8, 1.18);
    const baseLow = colHex(0x13392e);
    const baseHi = colHex(0x4d7948);
    for (let k = 0; k < count; k++) {
      const t = k / count;
      const center = vAdd(p, vScale(U, h * (0.19 + 0.7 * t)));
      const w = h * (1 - 0.77 * t) * 0.21;
      const low = colShade(baseLow, tone + 0.21 * t);
      const hi = colShade(baseHi, tone + 0.28 * t);
      for (let j = 0; j < sides; j++) {
        const a = (j * 2 * PI) / sides + k * 1.39;
        const d = rad(a);
        const left = vAdd(center, vScale(d, w * Landscape.r(0.68, 1.1)));
        const right = vAdd(center, vScale(rad(a + (2 * PI) / sides), w));
        const tip = vAdd(center, vScale(U, h * (0.25 - 0.084 * t)));
        if (coarse) {
          b.tri(vSub(left, vScale(U, 0.18)), right, tip, low, hi);
          continue;
        }
        const nose = vSub(vAdd(vScale(vAdd(left, right), 0.5), vScale(d, w * 0.24)), vScale(U, Landscape.r(0.1, 0.39)));
        const split = vLerp(center, tip, 0.68);
        const wind = 0.16 + 0.25 * (1 - t);
        const fork = vAdd(vLerp(nose, split, 0.38), vScale(U, h * 0.023));
        b.tri(center, left, split, colShade(low, 0.67), hi);
        b.tri(left, right, split, low, hi);
        b.tri(left, fork, nose, low, hi, 0, wind);
        b.tri(right, nose, fork, colShade(low, 1.2), hi, 0, wind);
        for (let n = 0; n < 3; n++) {
          const arm = vLerp(left, right, 0.08 + 0.39 * n);
          const spur = vSub(
            vAdd(arm, vScale(d, w * (0.15 + 0.14 * Math.sin(17 * a + n * 2.2)))),
            vScale(U, 0.18 + 0.14 * Math.cos(a * 7 + n)),
          );
          const side = vScale(vCross(d, U), w * 0.135);
          b.tri(fork, vSub(arm, side), spur, low, hi, 0, wind);
          b.tri(fork, spur, vAdd(arm, side), colShade(low, 1.14), colShade(hi, 1.29), 0, wind);
        }
      }
    }
  }

  private static hills(root: THREE.Group, mat: THREE.Material, shadowMat: THREE.Material): void {
    const Rim = Landscape.Rim;
    for (let a = -Rim; a < Rim; a += 64) {
      for (let b = -Rim; b < Rim; b += 64) {
        const chunk = new Batch();
        chunk.grid(64, (x, z) => Landscape.ground(a + x, b + z), Landscape.landColour, -1);
        chunk.bake('Alpine pasture', mat, root, true, shadowMat);
      }
    }
    for (let band = 0; band < 2; band++) {
      const ridge = new Batch();
      const peak = (i: number, layer: number): Vec3 => {
        const a = ((i % 512) * PI) / 256;
        const dir = rad(a);
        const variation =
          Landscape.noise(6 * dir.x + band * 21, 6 * dir.z) * 0.58 +
          Landscape.noise(dir.x * 23, dir.z * 23) * 0.32 +
          0.042 * Math.sin(105 * a);
        const horizon = smoothRange(0.66, 0.985, vDot(dir, v3(0.417, 0, 0.909)));
        const summit = (31 + band * 31 + 93 * variation) * (1 - 0.4 * horizon);
        const k = layer / 6;
        return vAdd(
          vScale(dir, 182 + band * 101 + 78 * k + 13 * Math.sin(a * 23 + layer * 0.28)),
          vScale(U, lerp(-6, summit, k)),
        );
      };
      for (let i = 0; i < 512; i++) {
        for (let l = 0; l < 6; l++) {
          const a = peak(i, l);
          const b = peak(i + 1, l);
          const d = peak(i, l + 1);
          const e = peak(i + 1, l + 1);
          const low = colLerp(colHex(0x293e50), colHex(0x6d7384), l / 6);
          const high = colLerp(colHex(0xa1a8ba), colHex(0xf5fbff), smoothRange(66, 87, d.y - 32 * band));
          ridge.tri(a, b, d, low, l < 4 ? low : high);
          ridge.tri(d, e, b, l < 4 ? low : high, l > 4 ? high : low);
        }
      }
      const mesh = ridge.bake('Snowline', mat, root, false);
      mesh.scale.set(3.15, 2.15, 3.15);
      Landscape.skyline[band] = mesh;
    }
  }

  private static riverPlants(root: THREE.Group, mat: THREE.Material, shadowMat: THREE.Material): void {
    const saved = Landscape.rng.state;
    Landscape.rng.initState(4704);
    const rushes = new Batch();
    const darkR = colHex(0x274334);
    const midR = colHex(0x718936);
    const tipR = colHex(0xdad875);
    const stemA = colHex(0x427044);
    const stemB = colHex(0xb6ac57);
    const headA = colHex(0x422722);
    const headB = colHex(0x9b6034);
    for (let k = 0; k < 1550; k++) {
      const x = Landscape.r(-154, 154);
      const z = Landscape.river(x) + (k % 2 === 0 ? 1 : -1) * Landscape.r(4, 10);
      if (Math.abs(x) < 4 || Math.abs(x + 112) < 4) continue;
      const p = Landscape.ground(x, z);
      if (Math.abs(p.y - Landscape.Water) > 0.47) continue;
      const height = Landscape.r(0.6, 1.25);
      for (let j = 0; j < 8; j++) {
        const d = rad(j * 2.4);
        const w = vScale(vCross(U, d), 0.041);
        const a = vSub(vAdd(p, vScale(d, 0.08)), vScale(U, 0.09));
        const m = vAdd(vAdd(a, vScale(U, height * 0.52)), vScale(d, 0.09));
        const tip = vAdd(
          vAdd(a, vScale(U, height * Landscape.r(0.65, 1.17))),
          vScale(d, Landscape.r(0.15, 0.42)),
        );
        rushes.quad(vSub(a, w), vAdd(a, w), vAdd(m, w), vSub(m, w), darkR, midR, 0, 0.26);
        rushes.tri(vSub(m, w), vAdd(m, w), tip, midR, tipR, 0.26, 0.86);
      }
      if (k % 3 !== 0) continue;
      const top = vAdd(p, vScale(U, height + 0.21));
      rushes.tube(p, top, 0.014, 0.01, stemA, stemB, 4, 0, 0.8);
      rushes.tube(vSub(top, vScale(U, 0.24)), top, 0.042, 0.036, headA, headB, 6, 0.7, 0.8);
    }
    rushes.bake('Cattails', mat, root, true, shadowMat);
    Landscape.rng.state = saved;
  }

  private static bridge(root: THREE.Group, mat: THREE.Material, shadowMat: THREE.Material, x: number, z: number): void {
    const b = new Batch();
    const oakBase = colHex(0xb8804d);
    const darkW = colHex(0x513428);
    const postLo = colHex(0x352c26);
    const postHi = colHex(0xb78351);
    const capA = colHex(0xe2b369);
    const capB = colHex(0x886841);
    const railTop = colHex(0xbd9258);
    const railMid = colHex(0x886141);
    const railLo = colHex(0x533923);
    const railLoB = colHex(0x89603d);
    for (let i = 0; i < 58; i++) {
      const t = lerp(-11.5, 11.5, i / 58);
      const t2 = t + 0.396;
      const a = v3(x, Landscape.deck(t), z + t);
      const c = v3(x, Landscape.deck(t2), z + t2);
      const d = vScale(X, Landscape.r(2.05, 2.16));
      const oak = colShade(oakBase, Landscape.r(0.8, 1.12));
      b.quad(vSub(a, d), vAdd(a, d), vAdd(c, d), vSub(c, d), oak, colShade(oak, 0.82));
      b.quad(vSub(a, d), vAdd(a, d), vSub(vAdd(a, d), vScale(U, 0.23)), vSub(vSub(a, d), vScale(U, 0.23)), oak, darkW);
      for (let s = -1; s <= 1; s += 2) {
        const sd = vScale(d, s);
        b.quad(vAdd(a, sd), vAdd(c, sd), vSub(vAdd(c, sd), vScale(U, 0.26)), vSub(vAdd(a, sd), vScale(U, 0.26)), oak, darkW);
      }
    }
    for (let s = -1; s <= 1; s += 2) {
      let prev = v3();
      for (let i = 0; i <= 10; i++) {
        const t = -11.5 + i * 2.3;
        const p = v3(x + s * 1.93, Landscape.deck(t), z + t);
        b.tube(vSub(p, vScale(U, 3.5)), vAdd(p, vScale(U, 1.2)), 0.15, 0.11, postLo, postHi, 7);
        b.cap(vAdd(p, vScale(U, 1.2)), 0.12, 0.08, capA, capB);
        if (i > 0) {
          for (const y of [0.5, 1.0]) {
            const a = vAdd(prev, vScale(U, y));
            const c = vAdd(p, vScale(U, y));
            b.quad(vSub(a, vScale(X, 0.067)), vAdd(a, vScale(X, 0.067)), vAdd(c, vScale(X, 0.067)), vSub(c, vScale(X, 0.067)), railTop, railMid);
            b.quad(a, vSub(a, vScale(U, 0.13)), vSub(c, vScale(U, 0.13)), c, railLo, railLoB);
          }
        }
        prev = p;
      }
    }
    b.bake('Arched cedar bridge', mat, root, true, shadowMat);
  }

  private static riverwork(root: THREE.Group, mat: THREE.Material, shadowMat: THREE.Material): void {
    const Rim = Landscape.Rim;
    const pool = new Batch();
    for (let x = -Rim; x < Rim; x += 32) {
      for (let z = 16; z < 96; z += 32) {
        if (z > 48 && (x < 0 || x >= 64)) continue;
        pool.grid(32, (a, b) => v3(x + a, Landscape.Water, z + b), Landscape.riverTint, -2);
      }
    }
    // Layer 4 mirrors Unity Water layer so the river reflection camera excludes it
    pool.bake('Glasswater river and plunge pool', mat, root, false, undefined, 4);

    const stone = new Batch();
    const stoneC = colHex(0x838475);
    for (let i = 0; i < 550; i++) {
      const x = Landscape.r(-175, 175);
      const z = Landscape.river(x) + (i % 2 === 0 ? -1 : 1) * Landscape.r(4, 7);
      if (Landscape.path(x, z) < 4) continue;
      const r = Landscape.r(0.16, 1.05);
      const gp = Landscape.ground(x, z);
      Landscape.stone(stone, gp, r, r * Landscape.r(0.52, 1.15), r * 0.81, stoneC);
      if (r > 0.44) Landscape.block(gp, r + 0.14);
    }
    const buttressA = colHex(0x687174);
    const buttressB = colHex(0x536657);
    for (let j = -10; j <= 10; j++) {
      const x = 47 + j * 2.2;
      if (Math.abs(j) >= 1 && Math.abs(j) <= 3) continue;
      const h = (j === 0 ? 21 : Landscape.r(16, 27)) * (1 - 0.48 * smoothRange(7, 11, Math.abs(j)));
      Landscape.stone(stone, v3(x, -1, 86 + Landscape.r(-0.5, 1)), Landscape.r(1.9, 3.4), h, Landscape.r(2.2, 4.1), buttressA);
      Landscape.stone(stone, v3(x, -0.6, 83), 2.8, h * 0.42, 2.8, buttressB);
      Landscape.block(v3(x, 0, 85), 3.3);
      Landscape.block(v3(x, 0, 83), 2.8);
    }
    const veils = new Batch();
    const fallA = colHex(0x75b6bf);
    const fallB = colHex(0xf9ffff);
    const foamA = colHex(0xb1e1df);
    for (let side = -1; side <= 1; side += 2) {
      const cx = 47 + side * 4.55;
      for (let i = 0; i < 25; i++) {
        const x = cx - 3.07 + i * 0.25;
        const h = side < 0 ? 21 : 18.7;
        const jitter = Landscape.r(-0.17, 0.18);
        const drop = (t: number): Vec3 =>
          v3(x + 0.32 * t * Math.sin(x * 7), lerp(h, Landscape.Water - 0.24, t * t), 89 - 6 * (1 - Math.exp(-4.8 * t)) - 2 * t + jitter);
        for (let k = 0; k < 26; k++) {
          const a = drop(k / 26);
          const b = drop((k + 1) / 26);
          const w = 0.2 + 0.005 * k;
          const c = colLerp(fallA, fallB, 0.43 + 0.34 * Math.sin(12 * x));
          veils.quad(vSub(a, vScale(X, w)), vAdd(a, vScale(X, w)), vAdd(b, vScale(X, w)), vSub(b, vScale(X, w)), c, c, 0, 0, -3);
        }
      }
      for (let j = 0; j < 82; j++) {
        const p = v3(cx + Landscape.r(-3.5, 3.5), Landscape.Water + 0.045, 80 + Landscape.r(-1.9, 2.4));
        const r = Landscape.r(0.17, 0.8);
        veils.cap(p, r, r * 0.44, foamA, fallB, 7, 0, -4);
      }
    }
    stone.bake('Basalt and river stones', mat, root, true, shadowMat);
    veils.bake('Twin Falls', mat, root, false);
    Landscape.riverPlants(root, mat, shadowMat);
    for (const bx of Landscape.crossings) {
      Landscape.bridge(root, mat, shadowMat, bx, Landscape.river(bx));
    }
  }

  private static groves(root: THREE.Group, mat: THREE.Material, shadowMat: THREE.Material): void {
    const Rim = Landscape.Rim;
    const gLo = colHex(0x689a40);
    const gHi = colHex(0xfbd576);
    const gBase1 = colHex(0x273e21);
    const gBase2 = colHex(0x314d20);
    const flaxA = colHex(0xe6ad4e);
    const flaxB = colHex(0xffe69a);
    for (let a = -Rim; a < Rim; a += 48) {
      for (let b = -Rim; b < Rim; b += 48) {
        const trees = new Batch();
        const grasses = new Batch();
        let any = false;
        for (let i = 0; i < 150; i++) {
          const x = a + Landscape.r(0, 48);
          const z = b + Landscape.r(0, 48);
          if (Math.max(Math.abs(x), Math.abs(z)) < 22 || Landscape.bank(x, z) < 3 || Landscape.path(x, z) < 3.4 || Landscape.y(x, z) > 32) continue;
          if (x > 23 && x < 71 && z > 54 && z < 93) continue;
          if (x > 5 && x < 37 && z > 0 && z < 42) continue;
          if (Landscape.r(0, 1) > 0.018 + Landscape.wood(x, z) * 0.7) continue;
          const p = Landscape.ground(x, z);
          const h = Landscape.r(4.5, 14.2);
          if (!Landscape.open(x, z) && Math.max(Math.abs(x), Math.abs(z)) < Landscape.Limit) continue;
          Landscape.pine(trees, p, h, Math.max(Math.abs(x), Math.abs(z)) > 127 || h < 7);
          Landscape.block(p, 0.24 + h * 0.027);
          any = true;
          if (h > 8 && Math.max(Math.abs(x), Math.abs(z)) < 105) Landscape.ferns(trees, p, h);
        }
        if (any) trees.bake('Cedar grove', mat, root, true, shadowMat);
        if (a < -160 || b < -160) continue;
        // Faithful lush grass density — keeps close meadow rich while fitting comfortably in browser GPU RAM
        const samples = (a === -48 || a === 0) && (b === 0 || b === -48) ? 9500 : 2200;
        for (let i = 0; i < samples; i++) {
          const x = a + Landscape.r(0, 48);
          const z = b + Landscape.r(0, 48);
          if (Landscape.bank(x, z) < 0.5 || Landscape.path(x, z) < Landscape.r(1, 2.3) || Landscape.y(x, z) > 30) continue;
          const p = vSub(Landscape.ground(x, z), vScale(U, 0.045));
          const m = Landscape.noise(x * 0.17, z * 0.17);
          const flax = smoothRange(15, 86, x) * smoothRange(30, -28, z);
          const h = Landscape.r(0.21, 0.64) * (0.41 + m);
          const tip = colLerp(gLo, gHi, clamp01(m * 0.64 + flax + Landscape.r(-0.25, 0.21)));
          for (let j = 0; j < 3; j++) {
            const d = rad(j * 2.1 + z * 5);
            const w = vScale(d, j === 0 ? 0.026 : 0.042);
            const end = vAdd(
              vAdd(p, vScale(U, h * Landscape.r(0.71, 1.16))),
              vScale(vCross(d, U), Landscape.r(0.04, 0.24)),
            );
            const mid = vAdd(vLerp(p, end, 0.59), vScale(U, h * 0.14));
            if (j !== 2 && Math.abs(x) < 96 && Math.abs(z) < 96) {
              grasses.quad(vSub(p, w), vAdd(p, w), vAdd(mid, vScale(w, 0.56)), vSub(mid, vScale(w, 0.56)), gBase1, colShade(tip, 0.76), 0, h * 0.44);
              grasses.tri(vSub(mid, vScale(w, 0.56)), vAdd(mid, vScale(w, 0.56)), end, colShade(tip, 0.76), tip, h * 0.44, h * 1.43);
            } else {
              grasses.tri(vSub(p, w), vAdd(p, w), end, gBase2, tip, 0, h * 1.43);
            }
            if (j === 0 && m > 0.55 && flax > 0.15) {
              grasses.tri(vSub(end, w), vAdd(end, w), vAdd(end, vScale(U, 0.16)), flaxA, flaxB, h * 1.43, h * 1.8);
            }
          }
        }
        grasses.bake('Wind in the pasture', mat, root, false);
      }
    }
  }

  private static fillTile(root: THREE.Group, a: number, b: number): void {
    if ((a === -1 || a === 0) && (b === -1 || b === 0)) return;
    if (!Landscape.wildMat) return;
    const Cells = Landscape.Cells;
    const stride = Cells + 3;
    Landscape.work.clear();
    for (let i = -1; i <= Cells + 1; i++) {
      for (let j = -1; j <= Cells + 1; j++) {
        const x = a * Landscape.Rim + i * Landscape.Spacing;
        const z = b * Landscape.Rim + j * Landscape.Spacing;
        Landscape.outerGrid[(i + 1) * stride + (j + 1)] = v3(x, Landscape.relief(x, z), z);
      }
    }
    Landscape.work.grid(
      Cells,
      (i, j) => Landscape.outerGrid[(i + 1) * stride + (j + 1)],
      Landscape.farTint,
      -1,
    );
    Landscape.rng.initState((Math.imul(a, 516931) + Math.imul(b, 78541)) | 0);
    const count = Math.round(10 + Landscape.noise(a * 0.36, b * 0.36) * 68);
    const stoneCol = colHex(0x777a72);
    for (let i = 0; i < count; i++) {
      const x = a * Landscape.Rim + Landscape.r(4, Landscape.Rim - 4);
      const z = b * Landscape.Rim + Landscape.r(4, Landscape.Rim - 4);
      const p = Landscape.ground(x, z);
      const h = Landscape.r(5, 19);
      if (i % 7 === 0) {
        const w = Landscape.r(0.8, 2.1);
        Landscape.stone(Landscape.work, p, w, w * 1.12, w, stoneCol);
        Landscape.block(p, w + 0.12);
      } else {
        Landscape.pine(Landscape.work, p, h, true);
        Landscape.block(p, 0.25 + h * 0.028);
      }
    }
    Landscape.work.bake('Outer meadows', Landscape.wildMat, root, false);
  }

  private static fieldDetail(root: THREE.Group, focus: Vec3): void {
    const ground = Math.max(Math.abs(focus.x), Math.abs(focus.z)) > Landscape.Rim + 21;
    if (!ground) {
      if (Landscape.patchMesh && Landscape.patchMesh.visible) Landscape.patchMesh.visible = false;
      return;
    }
    if (Landscape.patchMesh && Landscape.patchMesh.visible && vSqrMag(vSub(Landscape.patchOrigin, focus)) < 100) return;
    const saved = Landscape.rng.state;
    Landscape.patchOrigin = { ...focus };
    Landscape.brush.clear();
    const tileX = Math.round(focus.x / 12);
    const tileZ = Math.round(focus.z / 12);
    const snowCol = colHex(0xb0c6d6);
    const dryStone = colHex(0xba7856);
    const regStone = colHex(0x737468);
    const dryGrass = colHex(0xffc770);
    const gA = colHex(0x6a944b);
    const gB = colHex(0xe4c667);
    for (let x = tileX - 2; x <= tileX + 2; x++) {
      for (let z = tileZ - 2; z <= tileZ + 2; z++) {
        Landscape.rng.initState((Math.imul(x, 231953) + Math.imul(z, 743239)) | 0);
        for (let i = 0; i < 108; i++) {
          const a = x * 12 + Landscape.r(-6, 6);
          const c = z * 12 + Landscape.r(-6, 6);
          const p = vSub(Landscape.ground(a, c), vScale(U, 0.03));
          const snow = p.y > 182;
          const dry = c < -24500;
          const h = Landscape.r(0.1, 0.6);
          if (i % 13 === 0) {
            Landscape.stone(Landscape.brush, p, h * 0.68, h * 0.48, h * 0.48, snow ? snowCol : dry ? dryStone : regStone);
          } else if (!snow) {
            const color = dry ? dryGrass : colLerp(gA, gB, Landscape.r(0.12, 0.78));
            const lo = colShade(color, 0.47);
            const cnt = dry ? 2 : 5;
            for (let j = 0; j < cnt; j++) {
              const dir = rad(i * 4.33 + j * 1.29);
              const width = vScale(vCross(dir, U), 0.033);
              const tip = vAdd(vAdd(p, vScale(dir, Landscape.r(0.07, 0.31))), vScale(U, Landscape.r(h * 0.53, h)));
              Landscape.brush.tri(vSub(p, width), vAdd(p, width), tip, lo, color, 0, h * 1.3);
            }
          }
        }
      }
    }
    Landscape.rng.state = saved;
    if (!Landscape.patchMesh && Landscape.wildMat) {
      Landscape.patchMesh = Landscape.brush.bake('Trailside grasses', Landscape.wildMat, root, true, Landscape.wildShadow ?? undefined);
    } else if (Landscape.patchMesh) {
      Landscape.brush.upload(Landscape.patchMesh.geometry);
      Landscape.patchMesh.visible = true;
    }
  }

  static stream(root: THREE.Group, focus: Vec3): void {
    for (const ridge of Landscape.skyline) {
      ridge.position.set(focus.x, focus.y - 36, -focus.z);
    }
    Landscape.fieldDetail(root, focus);
  }

  static make(root: THREE.Group, mat: THREE.Material, shadowMat: THREE.Material): void {
    Landscape.rng.initState(722);
    Landscape.trunks.clear();
    Landscape.skyline.length = 0;
    Landscape.patchMesh = null;
    Landscape.wildMat = mat;
    Landscape.wildShadow = shadowMat;
    Landscape.markPaths();
    const Rim = Landscape.Rim;
    for (let x = -Rim; x <= Rim; x++) {
      for (let z = -Rim; z <= Rim; z++) {
        Landscape.gridSet(Landscape.height, x + Rim, z + Rim, Landscape.terrainHeight(x, z));
      }
    }
    Landscape.hills(root, mat, shadowMat);
    Landscape.riverwork(root, mat, shadowMat);
    Landscape.groves(root, mat, shadowMat);
    const saved = Landscape.rng.state;
    // Outer ring tiles: cover full playable valley & horizon (-6..5 matching Frontier.cs)
    for (let z = -6; z < 6; z++) {
      for (let x = -6; x < 6; x++) {
        Landscape.fillTile(root, x, z);
      }
    }
    Landscape.rng.state = saved;
  }
}
