import * as THREE from 'three';
import {
  Color4,
  PI,
  Quat,
  U,
  Vec3,
  colHex,
  colLerp,
  colShade,
  colWhite,
  qFromTo,
  qIdentity,
  qRotateVec,
  rad,
  v3,
  vAdd,
  vCross,
  vLerp,
  vMag,
  vNorm,
  vScale,
  vSqrMag,
  vSub,
} from './math';

export const DYES = [0xfff7dd, 0xff6081, 0xe0343e, 0xfda934, 0x9280eb];
export const FLOWER_NAMES = ['Oxeye daisy', 'Pink cosmos', 'Red poppy', 'Calendula', 'Cornflower'];

// Fast typed-array mesh builder mirroring Unity Batch (Botany.cs, Cast.cs, Equipment.cs)
export class Batch {
  private pos: number[] = [];
  private norm: number[] = [];
  private col: number[] = [];
  private uv: number[] = [];
  private idx: number[] = [];
  private vCount = 0;

  clear(): void {
    this.pos.length = 0;
    this.norm.length = 0;
    this.col.length = 0;
    this.uv.length = 0;
    this.idx.length = 0;
    this.vCount = 0;
  }

  get vertexCount(): number {
    return this.vCount;
  }

  private add(p: Vec3, n: Vec3, c: Color4, flex: number, glow: number): void {
    // Convert Unity LH -> Three.js RH right at vertex storage via S = diag(1,1,-1)
    this.pos.push(p.x, p.y, -p.z);
    this.norm.push(n.x, n.y, -n.z);
    this.col.push(c.r, c.g, c.b, c.a);
    this.uv.push(flex, glow);
    this.vCount++;
  }

  grid(
    side: number,
    point: (x: number, z: number) => Vec3,
    tint: (p: Vec3, n: Vec3) => Color4,
    surface: number,
  ): void {
    const start = this.vCount;
    for (let z = 0; z <= side; z++) {
      for (let x = 0; x <= side; x++) {
        const p = point(x, z);
        const dz = vSub(point(x, z + 1), point(x, z - 1));
        const dx = vSub(point(x + 1, z), point(x - 1, z));
        const n = vNorm(vCross(dz, dx));
        this.add(p, n, tint(p, n), 0, surface);
        if (x === side || z === side) continue;
        const i = start + z * (side + 1) + x;
        const j = i + side + 1;
        this.idx.push(i, j + 1, j);
        this.idx.push(i, i + 1, j + 1);
      }
    }
  }

  tri(
    a: Vec3,
    b: Vec3,
    c: Vec3,
    bottom: Color4,
    tip: Color4,
    flex = 0,
    bend = 0,
    glow = 0,
  ): void {
    const i = this.vCount;
    let n = vNorm(vCross(vSub(b, a), vSub(c, a)));
    if (n.y < 0) n = { x: -n.x, y: -n.y, z: -n.z };
    if (vSqrMag(n) < 0.1) n = U;
    this.add(a, n, bottom, flex, glow);
    this.add(b, n, bottom, flex, glow);
    this.add(c, n, tip, bend, glow);
    this.idx.push(i, i + 2, i + 1);
  }

  quad(
    a: Vec3,
    b: Vec3,
    c: Vec3,
    d: Vec3,
    bottom: Color4,
    tip: Color4,
    f = 0,
    t = 0,
    emit = 0,
  ): void {
    const i = this.vCount;
    let n = vNorm(vCross(vSub(b, a), vSub(d, a)));
    if (n.y < 0) n = { x: -n.x, y: -n.y, z: -n.z };
    if (vSqrMag(n) < 0.1) n = U;
    this.add(a, n, bottom, f, emit);
    this.add(b, n, bottom, f, emit);
    this.add(c, n, tip, t, emit);
    this.add(d, n, tip, t, emit);
    this.idx.push(i, i + 2, i + 1, i, i + 3, i + 2);
  }

  tube(
    p: Vec3,
    end: Vec3,
    r: number,
    r2: number,
    a: Color4,
    b: Color4,
    sides = 6,
    f = 0,
    t = 0,
    glow = 0,
  ): void {
    for (let j = 0; j < sides; j++) {
      const l = rad((j * 2 * PI) / sides);
      const m = rad(((j + 1) * 2 * PI) / sides);
      this.quad(
        vAdd(p, vScale(l, r)),
        vAdd(p, vScale(m, r)),
        vAdd(end, vScale(m, r2)),
        vAdd(end, vScale(l, r2)),
        a,
        b,
        f,
        t,
        glow,
      );
    }
  }

  cap(
    p: Vec3,
    radius: number,
    h: number,
    rim: Color4,
    mid: Color4,
    num = 9,
    flex = 0,
    emit = 0,
  ): void {
    for (let j = 0; j < num; j++) {
      this.tri(
        vAdd(p, vScale(rad((j * 2 * PI) / num), radius)),
        vAdd(p, vScale(rad(((j + 1) * 2 * PI) / num), radius)),
        vAdd(p, vScale(U, h)),
        rim,
        mid,
        flex,
        flex,
        emit,
      );
    }
  }

  oval(
    center: Vec3,
    x: number,
    y: number,
    z: number,
    c: Color4,
    sides = 14,
    rotation: Quat = qIdentity,
  ): void {
    const start = this.vCount;
    const rows = Math.max(5, Math.trunc(sides / 2));
    for (let k = 0; k <= rows; k++) {
      const a = PI * (k / rows - 0.5);
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      for (let j = 0; j < sides; j++) {
        const rd = rad((2 * PI * j) / sides);
        const dx = rd.x * ca;
        const dy = sa;
        const dz = rd.z * ca;
        const normal = vNorm({ x: dx / x, y: dy / y, z: dz / z });
        const pos = vAdd(center, qRotateVec(rotation, { x: x * dx, y: y * dy, z: z * dz }));
        this.add(pos, qRotateVec(rotation, normal), colShade(c, 0.95 + 0.05 * dy), 0, 0);
        if (k === 0) continue;
        const i = start + k * sides + j;
        const l = start + k * sides + ((j + 1) % sides);
        this.idx.push(i - sides, l, i);
        this.idx.push(i - sides, l - sides, l);
      }
    }
  }

  rod(a: Vec3, b: Vec3, radius: number, color: Color4, detail = 10): void {
    const d = vSub(b, a);
    const len = vMag(d);
    if (len < 1e-5) return;
    this.oval(
      vScale(vAdd(a, b), 0.5),
      radius,
      0.5 * len + radius * 0.46,
      radius,
      color,
      detail,
      qFromTo(U, vScale(d, 1 / len)),
    );
  }

  dress(bottom: number, top: number, hem: number, waist: number, depth: number, cloth: Color4): void {
    const steps = 48;
    const edge = (i: number, high: boolean): Vec3 => {
      const a = (i * PI * 2) / steps;
      const r = high ? waist : hem * (1 + 0.044 * Math.sin(a * 12));
      return { x: r * Math.cos(a), y: high ? top : bottom + 0.012 * Math.sin(a * 12), z: r * Math.sin(a) * depth };
    };
    const goldLo = colHex(0xe6ac53);
    const goldHi = colHex(0xffdd90);
    for (let j = 0; j < steps; j++) {
      const a = edge(j, false);
      const b = edge(j + 1, false);
      const c = edge(j + 1, true);
      const d = edge(j, true);
      this.quad(a, b, c, d, colShade(cloth, 0.74 + 0.1 * Math.cos((j * PI) / 2)), cloth);
      this.quad(a, b, vLerp(b, c, 0.037), vLerp(a, d, 0.037), goldLo, goldHi);
    }
  }

  crate(p: Vec3, length: number, height: number, width: number, c: Color4): void {
    const hx = length * 0.5;
    const hy = height * 0.5;
    const hz = width * 0.5;
    const low = colShade(c, 0.62);
    const v = (sx: number, sy: number, sz: number): Vec3 => ({ x: p.x + sx * hx, y: p.y + sy * hy, z: p.z + sz * hz });
    this.quad(v(-1, -1, -1), v(1, -1, -1), v(1, 1, -1), v(-1, 1, -1), low, c);
    this.quad(v(1, -1, 1), v(-1, -1, 1), v(-1, 1, 1), v(1, 1, 1), low, c);
    this.quad(v(-1, -1, 1), v(-1, -1, -1), v(-1, 1, -1), v(-1, 1, 1), low, c);
    this.quad(v(1, -1, -1), v(1, -1, 1), v(1, 1, 1), v(1, 1, -1), low, c);
    this.quad(v(-1, 1, -1), v(1, 1, -1), v(1, 1, 1), v(-1, 1, 1), c, c);
    this.quad(v(-1, -1, -1), v(1, -1, -1), v(1, -1, 1), v(-1, -1, 1), low, low);
  }

  bloom(
    root: Vec3,
    head: Vec3,
    species: number,
    size: number,
    angle: number,
    movable = true,
    rare = false,
  ): void {
    const stem = colHex(0x689048);
    const dark = colHex(0x254733);
    const tipStem = colHex(0xb2b550);
    let petal = colHex(DYES[species]);
    const f = movable ? 1 : 0;
    const bend = vAdd(vLerp(root, head, 0.5), vScale(rad(angle + 1.2), 0.038));
    this.tube(root, bend, 0.011, 0.008, dark, stem, 4, 0, 0.5 * f);
    this.tube(bend, head, 0.008, 0.005, stem, tipStem, 4, 0.5 * f, f);
    const leafC1 = colHex(0x9cb456);
    const leafC2 = colHex(0xb7d05d);
    const leafC3 = colHex(0x859c43);
    const leafC4 = colHex(0x679237);
    const leafC5 = colHex(0xa8c85d);
    for (let j = 0; j < 4; j++) {
      const h = 0.23 + 0.144 * j;
      const p = h < 0.5 ? vLerp(root, bend, 2 * h) : vLerp(bend, head, 2 * h - 1);
      const a = rad(angle + 2.42 * j);
      const w = vScale(vCross(a, U), 0.036);
      const b = vAdd(vAdd(p, vScale(a, 0.113)), vScale(U, 0.074));
      const vein = vAdd(b, vScale(U, 0.023));
      const leafTip = vAdd(vAdd(b, vScale(a, 0.099)), vScale(U, 0.038 * Math.sin(angle + j)));
      this.tri(p, vSub(b, w), vein, dark, leafC1, f * h, f * h);
      this.tri(vAdd(b, w), p, vein, stem, leafC2, f * h, f * h);
      this.tri(vSub(b, w), vein, leafTip, stem, leafC3, f * h, f * h);
      this.tri(vein, vAdd(b, w), leafTip, leafC4, leafC5, f * h, f * h);
    }
    const count = species === 2 ? 6 : species === 1 ? 8 : species === 3 ? 15 : species === 4 ? 10 : 14;
    const lift = species === 2 ? 0.52 : species === 4 ? 0.39 : species === 3 ? 0.27 : 0.12;
    const normal = vNorm(vAdd(U, vScale(rad(angle), 0.53)));
    const axis = vNorm(vCross(normal, rad(angle + 1.3)));
    const across = vCross(axis, normal);
    const inner = colHex(species === 2 ? 0x390f27 : species === 4 ? 0x352685 : species === 1 ? 0xb12957 : 0xef8c29);
    let edge = colLerp(petal, colWhite, species === 2 ? 0.12 : 0.36);
    const pinkRare = colHex(0xf43b72);
    const whiteRare = colHex(0xfffaf0);
    for (let j = 0; j < count; j++) {
      if (rare) {
        petal = j === 0 ? pinkRare : whiteRare;
        edge = colLerp(petal, colWhite, 0.12);
      }
      const a = (2 * PI * j) / count + 0.028 * Math.cos(j * 33 + angle);
      const r = vScale(vAdd(vScale(axis, Math.cos(a)), vScale(across, Math.sin(a))), size);
      const w = vScale(vCross(normal, r), (species === 2 ? 3.55 : species === 0 ? 2.3 : 2.79) / count);
      const baseP = vAdd(head, vScale(r, 0.067));
      const mid = vAdd(vAdd(head, vScale(r, 0.59)), vScale(normal, size * lift * 0.32));
      const end = vAdd(
        vAdd(head, vScale(r, 0.89 + 0.081 * Math.sin(j * 32 + angle))),
        vScale(normal, size * (lift + 0.142 * Math.cos(j * 7 + angle))),
      );
      const l = vSub(mid, w);
      const rt = vAdd(mid, w);
      const crease = vSub(mid, vScale(normal, size * 0.064));
      const lip = vAdd(end, vScale(r, species === 4 ? -0.084 : 0.027));
      const tipW = vScale(w, species === 0 ? 0.67 : 0.88);
      this.quad(vSub(baseP, vScale(w, 0.25)), baseP, crease, l, inner, petal, f, f);
      this.quad(baseP, vAdd(baseP, vScale(w, 0.25)), rt, crease, inner, colShade(petal, 0.9), f, f);
      this.quad(l, crease, lip, vSub(end, tipW), petal, edge, f, f);
      this.quad(crease, rt, vAdd(end, tipW), lip, colShade(petal, 0.93), edge, f, f);
      for (let s = -1; s <= 1; s += 2) {
        const point = vAdd(
          vAdd(end, vScale(tipW, s * (species === 0 ? 0.23 : 0.61))),
          vScale(r, species === 4 ? 0.23 : 0.092),
        );
        this.tri(vAdd(end, vScale(tipW, s)), lip, point, edge, petal, f, f);
      }
    }
    const pollen = colHex(species === 2 ? 0x342233 : species === 4 ? 0x443987 : 0xc86a12);
    const anther = colHex(species === 2 ? 0x98616c : species === 4 ? 0xe2caff : 0xffdf50);
    const center = vAdd(head, vScale(normal, size * 0.058));
    const rim = (t: number): Vec3 =>
      vAdd(center, vScale(vAdd(vScale(axis, Math.cos(t)), vScale(across, Math.sin(t))), size * 0.265));
    for (let j = 0; j < 14; j++) {
      const a = (j * PI) / 7;
      const q = rim(a);
      const next = rim(a + PI / 7);
      this.tri(q, next, vAdd(center, vScale(normal, size * 0.17)), pollen, anther, f, f);
      const m = vScale(vAdd(q, next), 0.5);
      this.tri(q, next, vAdd(m, vScale(normal, size * (0.095 + 0.05 * Math.sin(j * 35)))), pollen, anther, f, f);
    }
  }

  upload(geom?: THREE.BufferGeometry): THREE.BufferGeometry {
    const g = geom ?? new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.norm, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 4));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    g.computeBoundingBox();
    if (g.boundingBox) g.boundingBox.expandByScalar(0.45);
    if (g.boundingSphere) g.boundingSphere.radius += 0.45;
    return g;
  }

  bake(
    name: string,
    mat: THREE.Material,
    parent?: THREE.Object3D | null,
    cast = true,
    shadowMat?: THREE.Material,
    layer = 0,
  ): THREE.Mesh {
    const geom = this.upload();
    const mesh = new THREE.Mesh(geom, mat);
    mesh.name = name;
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    mesh.layers.set(layer);
    if (cast) mesh.layers.enable(3);
    if (cast && shadowMat) {
      mesh.customDepthMaterial = shadowMat;
    }
    if (parent) parent.add(mesh);
    return mesh;
  }
}

export { v3 };
