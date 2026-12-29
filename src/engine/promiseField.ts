import * as THREE from 'three';
import {
  PI,
  U,
  Vec3,
  clamp,
  colHex,
  colLerp,
  colShade,
  colWhite,
  imul,
  rad,
  v3,
  vAdd,
  vCross,
  vDot,
  vMag,
  vScale,
  vSqrMag,
  vSub,
} from './math';
import { Batch, DYES } from './batch';
import { Landscape } from './landscape';
import { Plot } from './plot';

interface Bed {
  mesh: THREE.Mesh;
  level: number;
  dirty: boolean;
}

// Exact port of PromiseField.cs — 10,000,000 deterministic flowers with Base64 bitset persistence
export class PromiseField {
  static readonly Total = Plot.Ordinary + 1; // 10,000,000
  static readonly Side = 3200;
  static readonly Width = 20;
  static readonly Across = PromiseField.Side / PromiseField.Width; // 160
  private static readonly Slots = PromiseField.Width * PromiseField.Width; // 400
  private static readonly Count = PromiseField.Across * PromiseField.Across; // 25,600
  private static readonly Bytes = PromiseField.Slots / 8; // 50
  private static readonly Step = 0.5;
  private static readonly Span = PromiseField.Width * PromiseField.Step; // 10
  private static readonly Edge = (PromiseField.Side * PromiseField.Step) / 2; // 800

  private picked = new Uint8Array(PromiseField.Count * PromiseField.Bytes);
  private reserve = new Uint8Array(PromiseField.Count * PromiseField.Bytes);
  private used = new Uint8Array(PromiseField.Count);
  private touched: number[] = [];
  private builder = new Batch();
  private data!: Plot;
  private dirty = false;
  private survey = 0;
  private visible = new Map<number, Bed>();
  private recycled: Bed[] = [];
  private queue: Array<{ tile: number; level: number }> = [];
  private last = -1;
  private focus: Vec3 = v3();
  private root: THREE.Group;
  private material: THREE.Material;
  private shadowMat: THREE.Material;
  capacity = 0;

  static hash(k: number): number {
    let v = imul((k + 34523) >>> 0, 2654435761);
    v = (v ^ (v >>> 15)) >>> 0;
    v = imul(v, 0x85ebca6b);
    return (v ^ (v >>> 13)) >>> 0;
  }

  private static slot(x: number, z: number): number {
    const W = PromiseField.Width;
    const A = PromiseField.Across;
    return (Math.trunc(z / W) * A + Math.trunc(x / W)) * PromiseField.Slots + (z % W) * W + (x % W);
  }

  private static cell(f: number): number {
    return Math.floor((f + PromiseField.Edge) / PromiseField.Step);
  }

  static tile(p: Vec3): number {
    const S = PromiseField.Side;
    const W = PromiseField.Width;
    const tx = Math.trunc(clamp(PromiseField.cell(p.x), 0, S - 1) / W);
    const tz = Math.trunc(clamp(PromiseField.cell(p.z), 0, S - 1) / W);
    return tz * PromiseField.Across + tx;
  }

  static center(tile: number): Vec3 {
    const A = PromiseField.Across;
    const Sp = PromiseField.Span;
    const E = PromiseField.Edge;
    return v3(((tile % A) + 0.5) * Sp - E, 0, (Math.trunc(tile / A) + 0.5) * Sp - E);
  }

  static plan(id: number): Vec3 {
    const S = PromiseField.Slots;
    const A = PromiseField.Across;
    const W = PromiseField.Width;
    const Sp = PromiseField.Step;
    const E = PromiseField.Edge;
    const tile = Math.trunc(id / S);
    const v = PromiseField.hash(id);
    const x = ((tile % A) * W + (id % W) + 0.5) * Sp - E;
    const z = (Math.trunc(tile / A) * W + (Math.trunc(id / W) % W) + 0.5) * Sp - E;
    return v3(x + ((v & 255) - 127) * 0.00132, 0, z + (((v >>> 8) & 255) - 127) * 0.00132);
  }

  static position(id: number): Vec3 {
    const p = PromiseField.plan(id);
    return Landscape.ground(p.x, p.z);
  }

  private static height(id: number): number {
    return 0.42 + 0.00166 * ((PromiseField.hash(id) >>> 17) & 255);
  }

  get target(): number {
    return this.data.valleyIndex;
  }

  get daisy(): Vec3 {
    return PromiseField.position(this.target);
  }

  head(id: number): Vec3 {
    return vAdd(PromiseField.position(id), vScale(U, id === this.target ? 1.04 : PromiseField.height(id)));
  }

  private static testBit(a: Uint8Array, id: number): boolean {
    return (a[id >>> 3] & (1 << (id & 7))) !== 0;
  }
  private static markBit(a: Uint8Array, id: number): void {
    a[id >>> 3] |= 1 << (id & 7);
  }

  isPicked(id: number): boolean {
    return PromiseField.testBit(this.picked, id);
  }

  isFree(id: number): boolean {
    return (
      id >= 0 &&
      id < PromiseField.Count * PromiseField.Slots &&
      !PromiseField.testBit(this.reserve, id) &&
      !this.isPicked(id)
    );
  }

  private exclude(id: number): void {
    if (!PromiseField.testBit(this.reserve, id)) {
      PromiseField.markBit(this.reserve, id);
      this.capacity--;
    }
  }

  constructor(root: THREE.Group, mat: THREE.Material, shadowMat: THREE.Material) {
    this.root = root;
    this.material = mat;
    this.shadowMat = shadowMat;
    const totalSlots = PromiseField.Count * PromiseField.Slots;
    this.capacity = totalSlots;

    const c0 = PromiseField.cell(-193);
    const c1 = PromiseField.cell(193);
    for (let z = c0; z < c1; z++) {
      for (let x = c0; x < c1; x++) {
        const id = PromiseField.slot(x, z);
        const p = PromiseField.plan(id);
        if (Landscape.noPlant(p.x, p.z)) this.exclude(id);
      }
    }
    for (const trunk of Landscape.obstacles()) {
      const r = trunk.y + 0.14;
      const z0 = Math.max(0, PromiseField.cell(trunk.z - r));
      const z1 = Math.min(PromiseField.Side - 1, PromiseField.cell(trunk.z + r));
      const x0 = Math.max(0, PromiseField.cell(trunk.x - r));
      const x1 = Math.min(PromiseField.Side - 1, PromiseField.cell(trunk.x + r));
      for (let z = z0; z <= z1; z++) {
        for (let x = x0; x <= x1; x++) {
          const id = PromiseField.slot(x, z);
          const p = PromiseField.plan(id);
          const dx = p.x - trunk.x;
          const dz = p.z - trunk.z;
          if (dx * dx + dz * dz < r * r) this.exclude(id);
        }
      }
    }
    const n = this.capacity;
    const remove = n - PromiseField.Total;
    let acc = 0;
    for (let i = 0; i < totalSlots && this.capacity > PromiseField.Total; i++) {
      if (PromiseField.testBit(this.reserve, i)) continue;
      acc += remove;
      if (acc < n) continue;
      acc -= n;
      this.exclude(i);
    }
    if (this.capacity !== PromiseField.Total) {
      throw new Error('Insufficient planting space ' + this.capacity);
    }
  }

  private track(tile: number): void {
    if (this.used[tile]) return;
    this.used[tile] = 1;
    this.touched.push(tile);
  }

  restore(plot: Plot): boolean {
    this.data = plot;
    this.dirty = false;
    this.releaseAll();
    this.picked.fill(0);
    this.used.fill(0);
    this.touched.length = 0;
    const totalSlots = PromiseField.Count * PromiseField.Slots;

    if (this.target === -1) {
      if (plot.valleyPicked !== 0 || plot.finalBloom || plot.sold !== 0) return false;
      let id = 0;
      for (let tries = 0; tries < 10000; tries++) {
        id = Math.floor(Math.random() * totalSlots);
        if (!this.isFree(id)) continue;
        const p = PromiseField.plan(id);
        const mag = Math.sqrt(p.x * p.x + p.z * p.z);
        if (mag >= 245 && mag <= 595) break;
      }
      plot.valleyIndex = id;
    }
    if (!this.isFree(this.target)) return false;
    if (!plot.valleyBits) return plot.valleyPicked === 0;

    let raw: Uint8Array;
    try {
      const bin = atob(plot.valleyBits);
      raw = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
    } catch {
      return false;
    }
    const B = PromiseField.Bytes;
    if (raw.length % (B + 2) !== 0) return false;
    let live = 0;
    for (let p = 0; p < raw.length; ) {
      const tile = raw[p] | (raw[p + 1] << 8);
      p += 2;
      if (tile >= PromiseField.Count || this.used[tile]) return false;
      this.track(tile);
      for (let i = tile * B; i < (tile + 1) * B; i++) {
        const b = raw[p++];
        if ((this.reserve[i] & b) !== 0) return false;
        this.picked[i] = b;
        let v = b;
        while (v !== 0) {
          v &= v - 1;
          live++;
        }
      }
    }
    return live === plot.valleyPicked && !this.isPicked(this.target);
  }

  leftInBed(tile: number): number {
    if (!this.used[tile]) return PromiseField.Slots;
    let left = PromiseField.Slots;
    const B = PromiseField.Bytes;
    for (let i = tile * B; i < (tile + 1) * B; i++) {
      let bits = this.reserve[i] | this.picked[i];
      while (bits !== 0) {
        bits &= bits - 1;
        left--;
      }
    }
    return left;
  }

  encode(): void {
    if (!this.dirty) return;
    const B = PromiseField.Bytes;
    const bytes = new Uint8Array(this.touched.length * (B + 2));
    let p = 0;
    for (const tile of this.touched) {
      bytes[p++] = tile & 255;
      bytes[p++] = (tile >>> 8) & 255;
      bytes.set(this.picked.subarray(tile * B, (tile + 1) * B), p);
      p += B;
    }
    // Chunked conversion avoids call stack overflow on large save bitsets
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, Math.min(i + chunk, bytes.length)));
    }
    this.data.valleyBits = btoa(binary);
    this.dirty = false;
  }

  pick(id: number, hand: boolean): boolean {
    if (this.data.finalBloom || !this.isFree(id)) return false;
    if (id === this.target) {
      if (!hand || !this.data.ready) return false;
      this.data.finalBloom = true;
      return true;
    }
    if (this.data.space <= 0) return false;
    PromiseField.markBit(this.picked, id);
    this.dirty = true;
    this.data.valleyPicked++;
    if (PromiseField.hash(id) % 401 === 0) {
      this.data.bonus += Math.min(20, this.data.valleyPicked - this.data.bonus);
    }
    const tile = Math.trunc(id / PromiseField.Slots);
    this.track(tile);
    const bed = this.visible.get(tile);
    if (bed) bed.dirty = true;
    return true;
  }

  aim(camPosU: Vec3, camFwdU: Vec3, reach: number): number {
    let best = -1;
    let cost = 1.2;
    const S = PromiseField.Side;
    const x0 = Math.max(0, PromiseField.cell(camPosU.x - reach));
    const x1 = Math.min(S - 1, PromiseField.cell(camPosU.x + reach));
    const z0 = Math.max(0, PromiseField.cell(camPosU.z - reach));
    const z1 = Math.min(S - 1, PromiseField.cell(camPosU.z + reach));
    const reachSq = reach * reach;
    for (let z = z0; z <= z1; z++) {
      for (let x = x0; x <= x1; x++) {
        const id = PromiseField.slot(x, z);
        if (!this.isFree(id)) continue;
        const p = PromiseField.plan(id);
        const dx = p.x - camPosU.x;
        const dz = p.z - camPosU.z;
        const forward = dx * camFwdU.x + dz * camFwdU.z;
        if (forward < -0.24 || dx * dx + dz * dz > reachSq) continue;
        if (Math.abs(camFwdU.x * dz - camFwdU.z * dx) > reach * 0.37) continue;
        const ray = vSub(this.head(id), camPosU);
        const len = vMag(ray);
        if (len > reach || len < 0.02) continue;
        const dot = vDot(camFwdU, ray) / len;
        if (dot < 0.935) continue;
        if (id === this.target && this.data.ready && len <= 3.4) return id;
        if (id === this.target) continue;
        const score = 1 - dot + 0.002 * len;
        if (score < cost) {
          cost = score;
          best = id;
        }
      }
    }
    return best;
  }

  header(feet: Vec3, forward: Vec3, width: number): number {
    let best = Number.POSITIVE_INFINITY;
    let hit = -1;
    const S = PromiseField.Side;
    const x0 = Math.max(0, PromiseField.cell(feet.x - 7));
    const x1 = Math.min(S - 1, PromiseField.cell(feet.x + 7));
    const z0 = Math.max(0, PromiseField.cell(feet.z - 7));
    const z1 = Math.min(S - 1, PromiseField.cell(feet.z + 7));
    for (let z = z0; z <= z1; z++) {
      for (let x = x0; x <= x1; x++) {
        const id = PromiseField.slot(x, z);
        if (!this.isFree(id) || id === this.target) continue;
        const d = vSub(PromiseField.plan(id), feet);
        const ahead = vDot(d, forward);
        const side = Math.abs(d.x * forward.z - d.z * forward.x);
        if (ahead < 0.2 || ahead > 4.8 || side > width) continue;
        const score = Math.abs(ahead - 2.6) + side;
        if (score < best) {
          best = score;
          hit = id;
        }
      }
    }
    return hit;
  }

  sweep(hit: number, feet: Vec3, forward: Vec3, twin: boolean): number {
    if (hit < 0 || !this.isFree(hit)) return 0;
    if (hit === this.target) {
      return vSqrMag(vSub(this.head(hit), Landscape.feet(feet))) < 13 && this.pick(hit, true) ? 1 : 0;
    }
    if (!this.pick(hit, false)) return 0;
    const tier = this.data.stage;
    if (tier === 0) return 1;
    const limit = Math.min(this.data.space + 1, Math.ceil(Plot.Sweep[tier] * this.data.span));
    let count = 1;
    const at = PromiseField.plan(hit);
    let width =
      tier === 1
        ? 0.57
        : tier === 2
          ? 1.04
          : tier === 3
            ? 1.5
            : tier === 4
              ? 2.45
              : tier === 5
                ? twin
                  ? 2.1
                  : 1.05
                : 4.7;
    width *= this.data.span;
    const depth = tier < 4 ? width * 0.88 : tier === 4 ? 1.18 : tier === 5 ? 3.6 : 5.25;
    const n = Math.ceil((width + depth) / PromiseField.Step);
    const col = PromiseField.cell(at.x);
    const row = PromiseField.cell(at.z);
    const distSq = this.data.distance * this.data.distance;
    const S = PromiseField.Side;
    for (let r = 1; r <= n && count < limit; r++) {
      for (let a = -r; a <= r && count < limit; a++) {
        for (let b = -r; b <= r && count < limit; b++) {
          if (Math.abs(a) !== r && Math.abs(b) !== r) continue;
          const x = col + a;
          const z = row + b;
          if (x < 0 || x >= S || z < 0 || z >= S) continue;
          const id = PromiseField.slot(x, z);
          if (id === this.target || !this.isFree(id)) continue;
          const d = vSub(PromiseField.plan(id), at);
          if (Math.abs(d.x * forward.z - d.z * forward.x) > width || Math.abs(vDot(forward, d)) > depth) continue;
          const delta = vSub(PromiseField.plan(id), feet);
          if (vDot(delta, forward) < 0 || vSqrMag(delta) > distSq) continue;
          if (this.pick(id, false)) count++;
        }
      }
    }
    return count;
  }

  dronePass(tile: number, max: number): number {
    const cap = Math.min(max, this.data.space);
    let n = 0;
    const start = tile * PromiseField.Slots;
    const end = start + PromiseField.Slots;
    for (let id = start; id < end && n < cap; id++) {
      if (this.pick(id, false)) n++;
    }
    return n;
  }

  rewindSurvey(tile: number): void {
    this.survey = tile * PromiseField.Slots;
  }

  surveyStep(amount: number): number {
    const goal = Math.min(amount, Math.min(this.data.space, Plot.Ordinary - this.data.valleyPicked));
    let taken = 0;
    const totalSlots = PromiseField.Count * PromiseField.Slots;
    for (let seen = 0; taken < goal && seen < 64000; seen++) {
      const id = this.survey;
      if (++this.survey === totalSlots) this.survey = 0;
      if (this.pick(id, false)) taken++;
    }
    return taken;
  }

  private release(index: number): void {
    const bed = this.visible.get(index);
    if (!bed) return;
    bed.mesh.visible = false;
    this.recycled.push(bed);
    this.visible.delete(index);
  }

  private releaseAll(): void {
    for (const k of Array.from(this.visible.keys())) this.release(k);
    this.queue.length = 0;
    this.last = -1;
  }

  private drawBed(index: number, level: number): void {
    let bed = this.visible.get(index);
    if (!bed) {
      bed = this.recycled.pop();
      if (bed) {
        this.visible.set(index, bed);
      }
    } else if (level === bed.level && !bed.dirty) {
      return;
    }

    this.builder.clear();
    const start = index * PromiseField.Slots;
    const end = start + PromiseField.Slots;
    const goldA = colHex(0xffb947);
    const goldB = colHex(0xffcd65);
    const stemLo = colHex(0x335622);
    const stemHi = colHex(0x91ab38);
    const stemL2A = colHex(0x345920);
    const stemL2B = colHex(0x9eaf45);
    const capLo = colHex(0xc56925);
    const capHi = colHex(0xffde58);
    const indexHashKind = PromiseField.hash(index) % 5;

    for (let id = start; id < end; id++) {
      if (!this.isFree(id)) continue;
      const v = PromiseField.hash(id);
      const rare = id === this.target;
      if (!rare && level === 2 && (v & 3) !== 0) continue;
      if (!rare && level === 3 && (v & 7) !== 0) continue;
      const p = PromiseField.position(id);
      const h = rare ? 1.04 : PromiseField.height(id);
      const top = vAdd(p, vScale(U, h));
      let kind = (v >>> 9) % 5;
      if ((v & 96) === 0) kind = indexHashKind;
      const size = 0.104 + 0.009 * (v >>> 29);
      const angle = (v & 63) * 0.1;

      if (!rare && level === 0 && v % 401 === 0) {
        this.builder.cap(vAdd(top, vScale(U, 0.16)), 0.048, 0.09, goldA, colWhite, 5, 0.7, 2.9);
      }
      if (rare) {
        this.builder.bloom(p, top, 0, 0.244, -1.48, true, true);
        for (let k = 0; k < 8; k++) {
          const a = vAdd(vAdd(top, vScale(rad(k * 2.4), 0.225)), vScale(U, 0.11 + 0.089 * k));
          this.builder.cap(a, 0.023, 0.048, goldB, colWhite, 4, 0.7, 3.3);
        }
      } else if (level === 0) {
        const fx = p.x - this.focus.x;
        const fz = p.z - this.focus.z;
        if (fx * fx + fz * fz < 25) {
          this.builder.bloom(p, top, kind, size, angle);
        } else {
          this.builder.tube(p, top, 0.012, 0.006, stemLo, stemHi, 3, 0, 1);
          const color = colHex(DYES[kind]);
          const tipC = colLerp(color, colWhite, 0.2);
          const baseC = colShade(color, 0.68);
          for (let k = 0; k < 7; k++) {
            const d = rad(k * ((2 * PI) / 7) + angle);
            const w = vScale(vCross(d, U), size * 0.34);
            const endP = vAdd(vAdd(top, vScale(d, size)), vScale(U, size * (0.28 + Math.sin(k + angle) * 0.18)));
            this.builder.quad(
              vSub(top, vScale(w, 0.19)),
              vAdd(top, vScale(w, 0.19)),
              vAdd(endP, w),
              vSub(endP, w),
              baseC,
              color,
              1,
              1,
            );
            this.builder.tri(vSub(endP, w), vAdd(endP, w), vAdd(endP, vScale(d, 0.032)), color, tipC, 1, 1);
          }
          this.builder.cap(vAdd(top, vScale(U, 0.022)), 0.04, 0.023, capLo, capHi, 5, 1);
        }
      } else {
        const axis = rad(angle);
        const r = vScale(axis, level === 1 ? size : level === 2 ? 0.22 : 0.34);
        const w = vCross(r, U);
        const tone = colHex(DYES[kind]);
        if (level <= 2) {
          this.builder.tri(vSub(p, vScale(axis, 0.021)), vAdd(p, vScale(axis, 0.021)), top, stemL2A, stemL2B, 0, 1);
        }
        this.builder.quad(
          vAdd(vSub(top, r), vScale(U, 0.074)),
          vAdd(top, w),
          vSub(vAdd(top, r), vScale(U, 0.074)),
          vSub(top, w),
          colShade(tone, 0.82),
          tone,
          1,
          1,
        );
      }
    }

    if (!bed) {
      const mesh = this.builder.bake('Meadow blooms', this.material, this.root, level === 0, this.shadowMat);
      bed = { mesh, level, dirty: false };
      this.visible.set(index, bed);
    } else {
      bed.mesh.geometry.dispose();
      this.builder.upload(bed.mesh.geometry);
      bed.mesh.visible = true;
      bed.mesh.castShadow = level === 0;
      if (level === 0) bed.mesh.layers.enable(3);
      else bed.mesh.layers.disable(3);
      bed.mesh.customDepthMaterial = level === 0 ? this.shadowMat : (undefined as unknown as THREE.Material);
      bed.level = level;
      bed.dirty = false;
    }
  }

  private static level(radius: number): number {
    return radius <= 1 ? 0 : radius <= 4 ? 1 : radius <= 7 ? 2 : 3;
  }

  draw(p: Vec3): void {
    this.focus = p;
    const A = PromiseField.Across;
    const center = PromiseField.tile(p);
    const cx = center % A;
    const cz = Math.trunc(center / A);
    if (center !== this.last) {
      const jump = this.last < 0 || vSqrMag(vSub(PromiseField.center(center), PromiseField.center(this.last))) > 2500;
      this.last = center;
      this.queue.length = 0;
      const range = 11;
      for (const id of Array.from(this.visible.keys())) {
        if (Math.abs((id % A) - cx) > range || Math.abs(Math.trunc(id / A) - cz) > range) {
          this.release(id);
        }
      }
      for (let r = range; r >= 0; r--) {
        for (let z = cz - r; z <= cz + r; z++) {
          for (let x = cx - r; x <= cx + r; x++) {
            if (x < 0 || x >= A || z < 0 || z >= A || Math.max(Math.abs(x - cx), Math.abs(z - cz)) !== r) continue;
            const tile = x + z * A;
            const l = PromiseField.level(r);
            const bed = this.visible.get(tile);
            if (bed && bed.level === l) continue;
            if ((jump && r <= 4) || r === 0) this.drawBed(tile, l);
            else this.queue.push({ tile, level: l });
          }
        }
      }
    }
    let budget = 24;
    while (this.queue.length > 0 && budget > 0) {
      const job = this.queue.pop()!;
      this.drawBed(job.tile, job.level);
      budget -= job.level === 0 ? 20 : job.level === 1 ? 5 : 1;
    }
    for (const [key, bed] of this.visible.entries()) {
      if (bed.dirty) this.drawBed(key, bed.level);
    }
  }
}
