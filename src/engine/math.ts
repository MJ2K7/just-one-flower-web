import * as THREE from 'three';

export const PI = Math.PI;
export const DEG2RAD = PI / 180;
export const RAD2DEG = 180 / PI;

export function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}
export function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp01(t);
}
export function lerpUnclamped(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
export function inverseLerp(a: number, b: number, value: number): number {
  if (a === b) return 0;
  return clamp01((value - a) / (b - a));
}
export function smoothStep(from: number, to: number, t: number): number {
  const x = clamp01(t);
  const s = -2 * x * x * x + 3 * x * x;
  return to * s + from * (1 - s);
}
export function smoothRange(a: number, b: number, t: number): number {
  return smoothStep(0, 1, inverseLerp(a, b, t));
}
export function repeat(t: number, length: number): number {
  return clamp(t - Math.floor(t / length) * length, 0, length);
}
export function deltaAngle(current: number, target: number): number {
  let d = repeat(target - current, 360);
  if (d > 180) d -= 360;
  return d;
}
export function moveTowards(current: number, target: number, maxDelta: number): number {
  if (Math.abs(target - current) <= maxDelta) return target;
  return current + Math.sign(target - current) * maxDelta;
}

// 32-bit unsigned integer multiplication helper matching C# unchecked uint arithmetic
export function imul(a: number, b: number): number {
  return Math.imul(a, b) >>> 0;
}

// Lightweight immutable/value-style Vec3 in Unity left-handed coordinates (+X right, +Y up, +Z forward)
export interface Vec3 {
  x: number;
  y: number;
  z: number;
}
export interface Vec2 {
  x: number;
  y: number;
}
export interface Quat {
  x: number;
  y: number;
  z: number;
  w: number;
}
// Raw sRGB color channels (may exceed 1.0 when multiplied by Shade(), matching Unity Color)
export interface Color4 {
  r: number;
  g: number;
  b: number;
  a: number;
}

export const v3 = (x = 0, y = 0, z = 0): Vec3 => ({ x, y, z });
export const v2 = (x = 0, y = 0): Vec2 => ({ x, y });

export const U: Vec3 = v3(0, 1, 0);
export const X: Vec3 = v3(1, 0, 0);
export const Z: Vec3 = v3(0, 0, 1);

export const vAdd = (a: Vec3, b: Vec3): Vec3 => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });
export const vSub = (a: Vec3, b: Vec3): Vec3 => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
export const vScale = (a: Vec3, s: number): Vec3 => ({ x: a.x * s, y: a.y * s, z: a.z * s });
export const vMul = (a: Vec3, b: Vec3): Vec3 => ({ x: a.x * b.x, y: a.y * b.y, z: a.z * b.z });
export const vNeg = (a: Vec3): Vec3 => ({ x: -a.x, y: -a.y, z: -a.z });
export const vDot = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z;
export const vCross = (a: Vec3, b: Vec3): Vec3 => ({
  x: a.y * b.z - a.z * b.y,
  y: a.z * b.x - a.x * b.z,
  z: a.x * b.y - a.y * b.x,
});
export const vSqrMag = (a: Vec3): number => a.x * a.x + a.y * a.y + a.z * a.z;
export const vMag = (a: Vec3): number => Math.sqrt(vSqrMag(a));
export const vNorm = (a: Vec3): Vec3 => {
  const m = vMag(a);
  return m > 1e-5 ? { x: a.x / m, y: a.y / m, z: a.z / m } : { x: 0, y: 0, z: 0 };
};
export const vLerp = (a: Vec3, b: Vec3, t: number): Vec3 => {
  const k = clamp01(t);
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k };
};
export const vClampMag = (a: Vec3, maxLen: number): Vec3 => {
  const sq = vSqrMag(a);
  if (sq > maxLen * maxLen) {
    const s = maxLen / Math.sqrt(sq);
    return { x: a.x * s, y: a.y * s, z: a.z * s };
  }
  return a;
};
export const vMoveTowards = (curr: Vec3, target: Vec3, maxDist: number): Vec3 => {
  const d = vSub(target, curr);
  const sq = vSqrMag(d);
  if (sq === 0 || (maxDist >= 0 && sq <= maxDist * maxDist)) return { ...target };
  const dist = Math.sqrt(sq);
  return {
    x: curr.x + (d.x / dist) * maxDist,
    y: curr.y + (d.y / dist) * maxDist,
    z: curr.z + (d.z / dist) * maxDist,
  };
};
export const vReflect = (dir: Vec3, normal: Vec3): Vec3 => {
  const f = -2 * vDot(normal, dir);
  return { x: f * normal.x + dir.x, y: f * normal.y + dir.y, z: f * normal.z + dir.z };
};

export const rad = (a: number): Vec3 => ({ x: Math.cos(a), y: 0, z: Math.sin(a) });

export const colHex = (c: number): Color4 => ({
  r: ((c >> 16) & 255) / 255,
  g: ((c >> 8) & 255) / 255,
  b: (c & 255) / 255,
  a: 1,
});
export const colRgb = (r: number, g: number, b: number, a = 1): Color4 => ({ r, g, b, a });
export const colWhite: Color4 = { r: 1, g: 1, b: 1, a: 1 };
export const colShade = (c: Color4, v: number): Color4 => ({
  r: c.r * v,
  g: c.g * v,
  b: c.b * v,
  a: 1,
});
export const colLerp = (a: Color4, b: Color4, t: number): Color4 => {
  const k = clamp01(t);
  return {
    r: a.r + (b.r - a.r) * k,
    g: a.g + (b.g - a.g) * k,
    b: a.b + (b.b - a.b) * k,
    a: a.a + (b.a - a.a) * k,
  };
};

// Quaternions in Unity left-handed space
export const qIdentity: Quat = { x: 0, y: 0, z: 0, w: 1 };

export function qMul(a: Quat, b: Quat): Quat {
  return {
    x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
    y: a.w * b.y + a.y * b.w + a.z * b.x - a.x * b.z,
    z: a.w * b.z + a.z * b.w + a.x * b.y - a.y * b.x,
    w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
  };
}
export function qNorm(q: Quat): Quat {
  const m = Math.sqrt(q.x * q.x + q.y * q.y + q.z * q.z + q.w * q.w);
  return m > 1e-6 ? { x: q.x / m, y: q.y / m, z: q.z / m, w: q.w / m } : qIdentity;
}
export function qAxisAngle(axis: Vec3, angleRad: number): Quat {
  const half = angleRad * 0.5;
  const s = Math.sin(half);
  const n = vNorm(axis);
  return { x: n.x * s, y: n.y * s, z: n.z * s, w: Math.cos(half) };
}
// Matches Unity Quaternion.Euler(x, y, z): rotation order Z -> X -> Y (R_y * R_x * R_z)
export function qEuler(pitchDeg: number, yawDeg: number, rollDeg: number): Quat {
  const hx = pitchDeg * DEG2RAD * 0.5;
  const hy = yawDeg * DEG2RAD * 0.5;
  const hz = rollDeg * DEG2RAD * 0.5;
  const sx = Math.sin(hx), cx = Math.cos(hx);
  const sy = Math.sin(hy), cy = Math.cos(hy);
  const sz = Math.sin(hz), cz = Math.cos(hz);
  return {
    x: cy * sx * cz + sy * cx * sz,
    y: sy * cx * cz - cy * sx * sz,
    z: cy * cx * sz - sy * sx * cz,
    w: cy * cx * cz + sy * sx * sz,
  };
}
export function qRotateVec(q: Quat, v: Vec3): Vec3 {
  const tx = 2 * (q.y * v.z - q.z * v.y);
  const ty = 2 * (q.z * v.x - q.x * v.z);
  const tz = 2 * (q.x * v.y - q.y * v.x);
  return {
    x: v.x + q.w * tx + (q.y * tz - q.z * ty),
    y: v.y + q.w * ty + (q.z * tx - q.x * tz),
    z: v.z + q.w * tz + (q.x * ty - q.y * tx),
  };
}
export function qFromTo(from: Vec3, to: Vec3): Quat {
  const f = vNorm(from);
  const t = vNorm(to);
  if (vSqrMag(f) < 1e-6 || vSqrMag(t) < 1e-6) return qIdentity;
  const dot = vDot(f, t);
  if (dot > 0.999999) return qIdentity;
  if (dot < -0.999999) {
    let ortho = vCross(X, f);
    if (vSqrMag(ortho) < 1e-6) ortho = vCross(Z, f);
    return qAxisAngle(ortho, PI);
  }
  const c = vCross(f, t);
  return qNorm({ x: c.x, y: c.y, z: c.z, w: 1 + dot });
}
export function qLookRotation(forward: Vec3, up: Vec3 = U): Quat {
  let f = vNorm(forward);
  if (vSqrMag(f) < 1e-6) f = Z;
  let r = vCross(up, f);
  if (vSqrMag(r) < 1e-6) r = vCross(X, f);
  r = vNorm(r);
  const u = vCross(f, r);
  // Unity LH basis matrix columns: [r, u, f]
  const m00 = r.x, m01 = u.x, m02 = f.x;
  const m10 = r.y, m11 = u.y, m12 = f.y;
  const m20 = r.z, m21 = u.z, m22 = f.z;
  const trace = m00 + m11 + m22;
  if (trace > 0) {
    const s = Math.sqrt(trace + 1) * 2;
    return { w: 0.25 * s, x: (m21 - m12) / s, y: (m02 - m20) / s, z: (m10 - m01) / s };
  } else if (m00 > m11 && m00 > m22) {
    const s = Math.sqrt(1 + m00 - m11 - m22) * 2;
    return { w: (m21 - m12) / s, x: 0.25 * s, y: (m01 + m10) / s, z: (m02 + m20) / s };
  } else if (m11 > m22) {
    const s = Math.sqrt(1 + m11 - m00 - m22) * 2;
    return { w: (m02 - m20) / s, x: (m01 + m10) / s, y: 0.25 * s, z: (m12 + m21) / s };
  } else {
    const s = Math.sqrt(1 + m22 - m00 - m11) * 2;
    return { w: (m10 - m01) / s, x: (m02 + m20) / s, y: (m12 + m21) / s, z: 0.25 * s };
  }
}

// Similarity transform S = diag(1, 1, -1) between Unity LH and Three.js RH
export function toThreePos(obj: THREE.Object3D, p: Vec3): void {
  obj.position.set(p.x, p.y, -p.z);
}
export function toThreeQuat(obj: THREE.Object3D, q: Quat): void {
  obj.quaternion.set(-q.x, -q.y, q.z, q.w);
}
export function setThreePose(obj: THREE.Object3D, p: Vec3, q: Quat): void {
  obj.position.set(p.x, p.y, -p.z);
  obj.quaternion.set(-q.x, -q.y, q.z, q.w);
}
export function unityPosToThree(p: Vec3, out = new THREE.Vector3()): THREE.Vector3 {
  return out.set(p.x, p.y, -p.z);
}
export function threePosToUnity(p: THREE.Vector3): Vec3 {
  return { x: p.x, y: p.y, z: -p.z };
}

// Deterministic Unity-style Random state (XorShift128-like, matches Seeded Range)
export class SeededRandom {
  private s: number;
  constructor(seed = 722) {
    this.s = seed | 0;
  }
  initState(seed: number): void {
    this.s = (seed | 0) || 123456789;
  }
  get state(): number {
    return this.s;
  }
  set state(v: number) {
    this.s = v;
  }
  next01(): number {
    // Mulberry32 step
    this.s = (this.s + 0x6d2b79f5) | 0;
    let t = Math.imul(this.s ^ (this.s >>> 15), 1 | this.s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  range(min: number, max: number): number {
    return min + (max - min) * this.next01();
  }
}

// Classic 2D Perlin noise returning [0, 1], matching UnityEngine.Mathf.PerlinNoise
const PERM = new Uint8Array(512);
(() => {
  const rng = new SeededRandom(1337);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rng.next01() * (i + 1));
    const tmp = p[i];
    p[i] = p[j];
    p[j] = tmp;
  }
  for (let i = 0; i < 512; i++) PERM[i] = p[i & 255];
})();

function fade(t: number): number {
  return t * t * t * (t * (t * 6 - 15) + 10);
}
function grad2(hash: number, x: number, y: number): number {
  switch (hash & 7) {
    case 0: return x + y;
    case 1: return -x + y;
    case 2: return x - y;
    case 3: return -x - y;
    case 4: return x;
    case 5: return -x;
    case 6: return y;
    default: return -y;
  }
}
export function perlinNoise(x: number, y: number): number {
  const xi = Math.floor(x) & 255;
  const yi = Math.floor(y) & 255;
  const xf = x - Math.floor(x);
  const yf = y - Math.floor(y);
  const u = fade(xf);
  const v = fade(yf);
  const aa = PERM[PERM[xi] + yi];
  const ab = PERM[PERM[xi] + yi + 1];
  const ba = PERM[PERM[xi + 1] + yi];
  const bb = PERM[PERM[xi + 1] + yi + 1];
  const x1 = grad2(aa, xf, yf) + u * (grad2(ba, xf - 1, yf) - grad2(aa, xf, yf));
  const x2 = grad2(ab, xf, yf - 1) + u * (grad2(bb, xf - 1, yf - 1) - grad2(ab, xf, yf - 1));
  return clamp01(0.5 + 0.5 * (x1 + v * (x2 - x1)));
}

export function formatNum(n: number): string {
  return Math.trunc(n).toLocaleString('en-US');
}
