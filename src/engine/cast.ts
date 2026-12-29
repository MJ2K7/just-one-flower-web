import * as THREE from 'three';
import {
  PI,
  U,
  Vec3,
  X,
  Z,
  clamp01,
  colHex,
  colLerp,
  colShade,
  colWhite,
  lerp,
  qEuler,
  qFromTo,
  rad,
  repeat,
  setThreePose,
  toThreePos,
  toThreeQuat,
  v3,
  vAdd,
  vLerp,
  vMag,
  vScale,
  vSub,
} from './math';
import { Batch } from './batch';

// Exact port of Cast.cs — articulated storybook figures for Dev, Mira, Groom, and Bride
export class Figure {
  private root: THREE.Group;
  private body: THREE.Mesh;
  private face: THREE.Mesh;
  private eyes: THREE.Mesh;
  private smile: THREE.Mesh;
  private upper: THREE.Mesh[] = [];
  private lower: THREE.Mesh[] = [];
  private thigh: THREE.Mesh[] = [];
  private calf: THREE.Mesh[] = [];
  private shoes: THREE.Mesh[] = [];
  private hands: THREE.Mesh[] = [];
  private her: boolean;

  constructor(stage: THREE.Object3D, mat: THREE.Material, shadowMat: THREE.Material, partner: boolean, formal: boolean) {
    this.her = partner;
    this.root = new THREE.Group();
    this.root.name = partner ? 'Mira' : 'Dev';
    stage.add(this.root);

    const b = new Batch();
    const bake = (name: string, parent: THREE.Object3D): THREE.Mesh => {
      const m = b.bake(name, mat, parent, true, shadowMat);
      b.clear();
      return m;
    };

    const skin = colHex(this.her ? 0xd68b60 : 0xb76e47);
    const hair = colHex(this.her ? 0x3b201e : 0x261e23);
    const cloth = colHex(this.her ? (formal ? 0xfff1d6 : 0x177b78) : formal ? 0x143034 : 0xbc572d);
    const cream = colHex(0xffedce);
    const gold = colHex(0xf4b654);
    const pants = colHex(0x263040);
    const brown = colHex(0x482e2a);

    b.oval(vScale(U, 0.26), this.her ? 0.208 : 0.248, 0.338, 0.146, cloth, 22);
    b.oval(vScale(U, 0.55), 0.088, 0.134, 0.08, skin);
    if (this.her) {
      b.dress(-0.765, 0.172, formal ? 0.405 : 0.335, 0.172, 0.86, cloth);
      b.tube(vScale(U, 0.13), vScale(U, 0.185), 0.181, 0.18, gold, colHex(0xbb7c38), 28);
      for (let j = -5; j <= 5; j++) {
        const p = v3(j * 0.023, 0.336 + 0.003 * j * j, 0.142 - 0.0009 * j * j);
        b.oval(p, 0.011, 0.011, 0.011, gold, 8);
      }
      b.oval(v3(0, 0.315, 0.151), 0.026, 0.035, 0.017, colHex(0xffd266));
    } else {
      b.dress(-0.055, 0.264, 0.222, 0.25, 0.64, cloth);
      b.tri(v3(-0.132, 0.502, 0.144), v3(0.132, 0.502, 0.144), v3(0, 0.199, 0.17), cream, cream);
      for (let k = 0; k < 3; k++) b.oval(v3(0, 0.019 + 0.079 * k, 0.158), 0.012, 0.012, 0.009, gold);
      for (let s = -1; s <= 1; s += 2) {
        b.tri(v3(s * 0.103, 0.53, 0.149), v3(s * 0.203, 0.42, 0.15), v3(0, 0.182, 0.175), colShade(cloth, 1.2), cloth);
        if (formal) b.oval(v3(s * 0.034, 0.454, 0.151), 0.043, 0.035, 0.018, colHex(0x9e332e));
      }
      if (!formal) b.rod(v3(-0.181, 0.49, 0.105), v3(0.19, 0, 0.116), 0.034, brown);
      else b.bloom(v3(0.147, 0.29, 0.129), v3(0.147, 0.39, 0.151), 0, 0.051, 1, false);
    }
    this.body = bake('Clothing', this.root);

    b.oval(v3(), 0.211, 0.247, 0.213, skin, 32);
    for (let s = -1; s <= 1; s += 2) {
      b.oval(v3(s * 0.203, -0.022, 0), 0.042, 0.059, 0.034, skin);
      if (this.her) b.oval(v3(s * 0.222, -0.082, 0.023), 0.016, 0.028, 0.016, gold);
      b.oval(v3(s * 0.122, -0.056, 0.165), 0.046, 0.021, 0.012, colLerp(skin, colHex(0xda6560), 0.48));
      b.rod(v3(s * 0.054, 0.051, 0.203), v3(s * 0.127, 0.056, 0.163), 0.011, hair);
    }
    b.oval(v3(0, -0.047, 0.207), 0.022, 0.022, 0.023, colShade(skin, 0.96));
    b.oval(v3(0, 0.105, -0.042), 0.235, 0.196, 0.218, hair, 26);
    b.oval(v3(0, 0.18, 0.074), 0.211, 0.125, 0.15, hair, 24);
    for (let i = -3; i <= 3; i++) {
      b.oval(
        v3(i * 0.052, 0.184 + 0.034 * Math.cos(i * 0.89), 0.135 - 0.007 * i * i),
        0.078,
        0.108,
        0.084,
        colShade(hair, 1.14 + 0.13 * Math.sin(i * 3)),
        16,
        qEuler(0, 0, -34),
      );
    }
    if (this.her) {
      b.oval(v3(0, -0.055, -0.157), 0.231, 0.28, 0.134, hair, 22);
      b.oval(v3(0, 0.286, -0.125), 0.145, 0.145, 0.135, colShade(hair, 1.11), 20);
      for (let s = -1; s <= 1; s += 2) b.oval(v3(s * 0.192, 0.031, 0.07), 0.043, 0.142, 0.061, hair);
      for (let j = 0; j < (formal ? 9 : 1); j++) {
        const a = formal ? j * 0.36 + 0.12 : 0.41;
        const p = v3(0.225 * Math.cos(a), 0.188 + 0.051 * Math.sin(a), 0.235 * Math.sin(a));
        for (let k = 0; k < 6; k++) {
          const f = (k * PI) / 3;
          const q = vAdd(vAdd(p, vScale(U, 0.031 * Math.cos(f))), vScale(rad(a + PI * 0.5), 0.031 * Math.sin(f)));
          b.oval(q, 0.024, 0.024, 0.024, cream, 8);
        }
        b.oval(vAdd(p, vScale(rad(a), 0.018)), 0.023, 0.023, 0.023, gold);
      }
      if (formal) {
        const middle = v3(-0.155, 0.173, 0.215);
        for (let j = 0; j < 10; j++) {
          const a = PI * j * 0.2;
          const d = v3(Math.cos(a), Math.sin(a), 0);
          b.rod(
            vAdd(middle, vScale(d, 0.019)),
            vAdd(middle, vScale(d, 0.081)),
            0.0175,
            j === 3 ? colHex(0xff4174) : colHex(0xfff9eb),
            12,
          );
        }
        b.oval(vAdd(middle, vScale(Z, 0.014)), 0.028, 0.028, 0.019, gold);
      }
    }
    this.face = bake('Face and hair', this.body);
    toThreePos(this.face, vScale(U, 0.76));

    for (let s = -1; s <= 1; s += 2) {
      const p = v3(s * 0.083, -0.006, 0.197);
      b.oval(p, 0.025, 0.037, 0.016, colHex(0x251929));
      b.oval(v3(p.x - 0.005, p.y + 0.012, p.z + 0.014), 0.007, 0.008, 0.004, colWhite, 8);
    }
    this.eyes = bake('Eyes', this.face);

    const smilePt = (n: number): Vec3 => v3(0.017 * n, 0.0025 * n * n, -0.00039 * n * n);
    for (let j = -3; j < 3; j++) b.rod(smilePt(j), smilePt(j + 1), 0.0068, colHex(0x6d302c), 8);
    this.smile = bake('Smile', this.face);
    toThreePos(this.smile, v3(0, -0.119, 0.19));

    for (let i = 0; i < 2; i++) {
      const limb = (name: string, color: typeof skin, width: number): THREE.Mesh => {
        b.oval(v3(), width, 0.5, width, color);
        return bake(name, this.root);
      };
      this.upper.push(limb('Sleeve', cloth, 0.078));
      this.lower.push(limb('Cuff', this.her && !formal ? skin : cloth, 0.061));
      this.thigh.push(limb('Trouser', pants, 0.092));
      this.calf.push(limb('Shin', pants, 0.077));
      b.oval(vScale(Z, 0.042), 0.086, 0.072, 0.151, this.her ? brown : colHex(0x33252a));
      this.shoes.push(bake('Shoe', this.root));
      b.oval(v3(), 0.055, 0.073, 0.065, skin);
      b.oval(v3(0.034, 0.01, 0.03), 0.025, 0.042, 0.035, skin);
      this.hands.push(bake('Hand', this.root));
    }
  }

  private static segment(shape: THREE.Object3D, a: Vec3, b: Vec3): void {
    const d = vSub(b, a);
    setThreePose(shape, vScale(vAdd(a, b), 0.5), qFromTo(U, d));
    shape.scale.set(1, vMag(d) + 0.065, 1);
  }

  get handWorldPosU(): Vec3 {
    const wp = new THREE.Vector3();
    this.hands[0].getWorldPosition(wp);
    return { x: wp.x, y: wp.y, z: -wp.z };
  }

  get gripWorldPosU(): Vec3 {
    const w0 = new THREE.Vector3();
    const w1 = new THREE.Vector3();
    this.hands[0].getWorldPosition(w0);
    this.hands[1].getWorldPosition(w1);
    return { x: (w0.x + w1.x) * 0.5, y: (w0.y + w1.y) * 0.5, z: -(w0.z + w1.z) * 0.5 };
  }

  pose(t: number, kneel: number, offer: number, together: number, nod: number, talking: boolean): void {
    const side = this.her ? 1 : -1;
    toThreePos(this.root, vScale(X, side * lerp(0.663, 0.429, together)));
    toThreeQuat(this.root, qEuler(0, -side * lerp(129, 155, together), 0));
    const k = this.her ? 0 : kneel;
    const phase = t * 2 + (this.her ? 0.7 : 0);
    const hip = vSub(
      vScale(U, (this.her ? 0.86 : 0.93) - k * 0.458 + 0.006 * Math.sin(phase)),
      vScale(Z, 0.065 * k),
    );
    setThreePose(this.body, hip, qEuler(3 * k + nod * 3, 0, Math.sin(phase) * 0.6));
    toThreeQuat(
      this.face,
      qEuler(
        (this.her ? 4 : -3) + nod * 10 - k * 22 + Math.sin(phase) * 1.7,
        side * (17 + Math.sin(phase * 0.59) * 3),
        side * 3,
      ),
    );
    const blink = 1 - 0.96 * clamp01(1 - Math.abs(repeat(t + (this.her ? 0.5 : 0), 3.2) - 1.62) * 14);
    this.eyes.scale.set(1, blink, 1);
    this.smile.scale.set(1, talking ? 1 + 0.64 * Math.sin(t * 17) : 1, 1);
    for (let i = 0; i < 2; i++) {
      const s = i === 0 ? -1 : 1;
      const ankle = v3(0.108 * s, 0.078, 0.048 * s);
      let knee = v3(0.106 * s, 0.48, 0.055);
      const foot = vLerp(ankle, v3(s * 0.117, 0.08, i === 0 ? 0.37 : -0.49), k);
      knee = vLerp(knee, v3(s * 0.113, i === 0 ? 0.485 : 0.1, i === 0 ? 0.373 : -0.058), k);
      toThreePos(this.shoes[i], foot);
      Figure.segment(this.thigh[i], vAdd(hip, vScale(X, s * 0.104)), knee);
      Figure.segment(this.calf[i], knee, foot);
      const shoulder = vAdd(vAdd(hip, vScale(X, s * (this.her ? 0.196 : 0.218))), vScale(U, 0.403));
      let hand = vAdd(vSub(vAdd(hip, vScale(X, s * 0.29)), vScale(U, 0.129)), vScale(Z, 0.079 + 0.023 * Math.cos(phase)));
      const reach = this.her
        ? vAdd(hip, v3(0.066 * s, 0.163, 0.266))
        : vAdd(hip, v3(s * 0.063, 0.268 + 0.137 * k + 0.012 * Math.sin(phase), 0.462 + 0.08 * k));
      hand = vLerp(hand, reach, offer);
      if ((this.her && s > 0) || (!this.her && s < 0)) {
        hand = vLerp(hand, v3(side * 0.339, 0.944, 0.244), together);
      }
      const elbow = vAdd(vScale(vAdd(shoulder, hand), 0.5), v3(0.054 * s, -offer * 0.166, -0.063));
      toThreePos(this.hands[i], hand);
      Figure.segment(this.upper[i], shoulder, elbow);
      Figure.segment(this.lower[i], elbow, hand);
    }
    this.root.updateMatrixWorld(true);
  }
}
