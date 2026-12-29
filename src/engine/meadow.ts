import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import {
  DEG2RAD,
  PI,
  RAD2DEG,
  SeededRandom,
  U,
  Vec3,
  X,
  Z,
  clamp,
  clamp01,
  colHex,
  colShade,
  colWhite,
  deltaAngle,
  lerp,
  qEuler,
  qLookRotation,
  qMul,
  qRotateVec,
  rad,
  repeat,
  setThreePose,
  smoothStep,
  toThreePos,
  toThreeQuat,
  unityPosToThree,
  v3,
  vAdd,
  vClampMag,
  vLerp,
  vMag,
  vMoveTowards,
  vNorm,
  vReflect,
  vScale,
  vSqrMag,
  vSub,
} from './math';
import { Batch } from './batch';
import {
  FinalCompositeShader,
  MeadowUniforms,
  createMeadowMaterial,
  createShadowMaterial,
  createSharedUniforms,
} from './shader';
import { Landscape } from './landscape';
import { PromiseField } from './promiseField';
import { Figure } from './cast';
import { MeadowAudio } from './sound';
import { MeadowSave } from './save';
import { Plot } from './plot';
import { GameMode, KeepsakeRecords, MapSurveyData, MeadowHud, SceneBeat } from './hud';
import { SnowRun } from './snowRun';

const SAVE_KEY = 'OneFlower.valley.v7';
const RECORD_KEY = 'OneFlower.keepsake';
const SNOW_HEIGHT = 1600;
const SNOW_SPACING = 3;

const DIALOGUE: Record<SceneBeat, Array<{ voice: string; text: string; seconds: number }>> = {
  Request: [
    { voice: 'Mira', text: 'Remember the daisy you tucked in my book on our first date?', seconds: 4.7 },
    { voice: 'Dev', text: 'The one I sat on?', seconds: 2.9 },
    { voice: 'Mira', text: 'I pressed it between the pages. It still has that one pink petal.', seconds: 4.7 },
    { voice: 'Mira', text: 'Bring me another one when you come back. Just one.', seconds: 4.3 },
    { voice: 'Dev', text: "I'll look in the meadow by the river.", seconds: 4.6 },
    { voice: 'Dev', text: 'Meet me here at sunset. I have a question for you, too.', seconds: 4.3 },
  ],
  Proposal: [
    { voice: 'Dev', text: 'Ten million flowers. I found the one you meant.', seconds: 4.1 },
    { voice: 'Mira', text: 'Dev, where did the whole bouquet come from?', seconds: 3.5 },
    { voice: 'Dev', text: 'I wanted you to see the colours of the valley.', seconds: 3.7 },
    { voice: 'Mira', text: 'I only asked for one.', seconds: 3.0 },
    { voice: 'Dev', text: "There's one more thing.", seconds: 3.1 },
    { voice: '', text: '', seconds: 0 },
    { voice: 'Dev', text: 'Mira, will you marry me?', seconds: 3.6 },
    { voice: 'Mira', text: "Yes. And next time, I'm coming with you.", seconds: 4.8 },
  ],
  Wedding: [
    { voice: 'Mira', text: 'Look what I put in my hair.', seconds: 3.2 },
    { voice: 'Dev', text: 'One pink petal.', seconds: 3.0 },
    { voice: 'Mira', text: 'I saved a page in the book for today.', seconds: 4.6 },
  ],
};

interface SparkFlight {
  mesh: THREE.Mesh;
  start: Vec3;
  born: number;
}

// Faithful 1-to-1 browser engine orchestrating Meadow, Equipment, Expedition, HarvestMotion, Story, Daylight
export class MeadowGame {
  private canvas: HTMLCanvasElement;
  private filmLayer: HTMLElement;
  private filmVideo: HTMLVideoElement;
  private hud: MeadowHud;
  private audio = new MeadowAudio();

  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private composer: EffectComposer;

  private shared: MeadowUniforms;
  private mat: THREE.ShaderMaterial;
  private skyMat: THREE.ShaderMaterial;
  private shadowMat: THREE.ShaderMaterial;
  private shadowTarget: THREE.WebGLRenderTarget;
  private shadowCam: THREE.OrthographicCamera;
  private waterTarget: THREE.WebGLRenderTarget;
  private mirrorCam: THREE.PerspectiveCamera;

  private worldRoot = new THREE.Group();
  private skyMesh: THREE.Mesh;
  private field: PromiseField;

  private mode: GameMode = 'Title';
  private plot!: Plot;
  private hasSave = false;
  private muted = false;
  private still = false;

  private pos: Vec3 = v3(0, 0, -9);
  private yaw = 0;
  private pitch = 11;
  private cool = 0;
  private clock = 0;
  private bob = 0;
  private evening = 0.18;
  private lastEvening = -1;
  private saveIn = 5;
  private toast = '';
  private toastUntil = 0;
  private target = -1;
  private twin = true;
  private autoBar = false;
  private harvestCarry = 0;
  private priorityUntil = 0;
  private hintUntil = 0;
  private cutTime = -10;
  private noticeUntil = 0;
  private lastHaul = 0;
  private footPhase = 0;
  private reelPhase = 0;

  private shopTab = 0;
  private selectedTool = 1;
  private receipt = '';

  private drones: THREE.Mesh[] = [];
  private droneJobs: number[] = [-1, -1, -1];
  private droneNext: number[] = [0, 0, 0];
  private anchor: Vec3 = v3();
  private cursor = 0;

  private pollen!: THREE.Mesh;
  private bouquet!: THREE.Mesh;
  private tool: THREE.Object3D | null = null;
  private rotor: THREE.Object3D | null = null;
  private fingers: THREE.Mesh[] = [];
  private sparks: THREE.Mesh[] = [];
  private sparkIndex = 0;
  private flying: SparkFlight[] = [];
  private insects: THREE.Mesh[] = [];
  private wings: THREE.Mesh[] = [];

  // Story stage
  private storyBeat: SceneBeat = 'Request';
  private replayEnding = false;
  private stageGroup: THREE.Group | null = null;
  private casualGroup: THREE.Group | null = null;
  private formalGroup: THREE.Group | null = null;
  private arch: THREE.Mesh | null = null;
  private ring: THREE.Mesh | null = null;
  private petalsGroup: THREE.Group | null = null;
  private devFig: Figure | null = null;
  private miraFig: Figure | null = null;
  private groomFig: Figure | null = null;
  private brideFig: Figure | null = null;
  private line = 0;
  private shotTime = 0;
  private storyTime = 0;
  private playingFilm = false;
  private waitingForAnswer = false;
  private asked = false;
  private filmStartedPlaying = false;

  // Input state
  private keys = new Set<string>();
  private keysPressed = new Set<string>();
  private mouseLeftHeld = false;
  private mouseLeftPressed = false;
  private mouseRightPressed = false;
  private mouseDeltaX = 0;
  private mouseDeltaY = 0;
  private isPointerLocked = false;
  private dragLookActive = false;
  private focused = true;

  private startTime = performance.now() / 1000;
  private lastFrame = performance.now();
  private riverVisible = false;
  private rafId = 0;

  // v1.0.0 Keepsake state
  private records: KeepsakeRecords = { valleys: 0, winters: 0, fastestValley: 0, fastestSnow: 0 };
  private couriers = false;
  private fromTitle = false;
  private lastPercent = -1;
  private titleWarning = '';

  // v1.0.0 Snow Surprise state
  private snowRun: SnowRun | null = null;
  private snowRoot: THREE.Group | null = null;
  private snowCaps: THREE.Mesh[] = [];
  private snowLetters: THREE.Mesh[] = [];
  private snowFlower: THREE.Mesh | null = null;
  private snowMarker: THREE.Mesh | null = null;
  private snowyCursor: THREE.Mesh | null = null;
  private snowflakes: THREE.Mesh | null = null;
  private valleyPos: Vec3 = v3(0, 0, -9);
  private valleyYaw = 0;
  private valleyPitch = 11;
  private snowAim = -1;
  private digging = -1;
  private winterMessageUntil = 0;
  private winterMessage = '';
  private closingSnow = false;

  private get inStory(): boolean {
    return this.mode === 'Story';
  }
  private get inSnow(): boolean {
    return this.mode === 'Snow' || this.mode === 'SnowPause' || this.mode === 'SnowEnd';
  }
  private get finaleFilm(): boolean {
    return this.playingFilm && this.storyBeat !== 'Request';
  }
  private get soldReady(): number {
    return this.plot.stage < Plot.MaxStage ? this.plot.next - this.plot.credit : 0;
  }
  private get counterPos(): Vec3 {
    return Landscape.feet(Landscape.Stall);
  }
  private get shopEye(): Vec3 {
    return vAdd(this.counterPos, v3(-1.6, 1.86, -6.1));
  }
  private get forward(): Vec3 {
    return qRotateVec(qEuler(0, this.yaw, 0), Z);
  }
  private get towardFlower(): Vec3 {
    const d = vSub(this.field.daisy, this.pos);
    return v3(d.x, 0, d.z);
  }
  private get nearShop(): boolean {
    return vSqrMag(vSub(this.pos, Landscape.Stall)) < 26;
  }
  private nowSec(): number {
    return performance.now() / 1000 - this.startTime;
  }
  private static heading(d: Vec3): number {
    return Math.atan2(d.x, d.z) * RAD2DEG;
  }
  private bearing(d: Vec3): string {
    const a = deltaAngle(this.yaw, MeadowGame.heading(d));
    return Math.abs(a) < 12 ? 'Ahead' : Math.abs(a) > 160 ? 'Behind' : a > 0 ? 'Turn right' : 'Turn left';
  }

  constructor(canvas: HTMLCanvasElement, hudStage: HTMLElement, filmLayer: HTMLElement, filmVideo: HTMLVideoElement) {
    this.canvas = canvas;
    this.filmLayer = filmLayer;
    this.filmVideo = filmVideo;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.autoClear = true;
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;

    this.scene = new THREE.Scene();
    this.scene.add(this.worldRoot);

    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / Math.max(1, window.innerHeight), 0.04, 1450);
    this.camera.layers.enable(0);
    this.camera.layers.enable(4);

    // Shadow map target (2048x2048 depth-in-R float/half-float or RGBA packed)
    this.shadowTarget = new THREE.WebGLRenderTarget(2048, 2048, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      format: THREE.RGBAFormat,
      type: THREE.UnsignedByteType,
      depthBuffer: true,
      stencilBuffer: false,
    });
    this.shadowCam = new THREE.OrthographicCamera(-54, 54, 54, -54, 1, 220);
    this.shadowCam.layers.set(3);

    // River reflection target (640x360 matching Daylight.cs)
    this.waterTarget = new THREE.WebGLRenderTarget(640, 360, {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
      format: THREE.RGBAFormat,
      type: THREE.HalfFloatType,
      depthBuffer: true,
    });
    this.mirrorCam = new THREE.PerspectiveCamera(62, 16 / 9, 0.12, 1450);
    this.mirrorCam.layers.set(0); // Exclude layer 4 (water surface)

    this.shared = createSharedUniforms();
    this.shared.uRiverMirror.value = this.waterTarget.texture;
    this.shared.uShadowMap.value = this.shadowTarget.texture;
    this.shared.uShadowAvailable.value = 1;
    this.shared.uResolution.value.set(
      window.innerWidth * this.renderer.getPixelRatio(),
      window.innerHeight * this.renderer.getPixelRatio(),
    );

    this.mat = createMeadowMaterial(this.shared, false);
    this.skyMat = createMeadowMaterial(this.shared, true);
    this.shadowMat = createShadowMaterial(this.shared);

    // Post-processing: HDR HalfFloat target -> Bloom(threshold 1.07, strength 0.34) -> Neutral Tonemap + Vignette
    const hdrTarget = new THREE.WebGLRenderTarget(window.innerWidth, window.innerHeight, {
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      depthBuffer: true,
    });
    this.composer = new EffectComposer(this.renderer, hdrTarget);
    this.composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.composer.setSize(window.innerWidth, window.innerHeight);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.34,
      0.4,
      1.07,
    );
    this.composer.addPass(bloomPass);
    this.composer.addPass(new ShaderPass(FinalCompositeShader));

    // Sky dome (matches PrimitiveType.Sphere scaled 2620)
    const skyGeo = new THREE.SphereGeometry(1, 32, 24);
    this.skyMesh = new THREE.Mesh(skyGeo, this.skyMat);
    this.skyMesh.name = 'Evening clouds';
    this.skyMesh.scale.setScalar(1310);
    this.skyMesh.renderOrder = -10;
    this.skyMesh.frustumCulled = false;
    this.skyMesh.layers.set(0);
    this.scene.add(this.skyMesh);

    // Build exact world, flora, stall, butterflies, drones, pollen, sparks, and bouquet
    Landscape.make(this.worldRoot, this.mat, this.shadowMat);
    this.field = new PromiseField(this.worldRoot, this.mat, this.shadowMat);
    this.atmosphere();
    this.makeButterflies();
    this.makeCounter();

    this.hud = new MeadowHud(hudStage, {
      onBegin: () => this.begin(),
      onSetMode: (m) => this.setMode(m),
      onMainMenu: () => this.mainMenu(),
      onToggleMute: () => this.toggleMute(),
      onToggleBob: () => this.toggleBob(),
      onQuit: () => this.quit(),
      onResetPlot: () => this.resetPlot(),
      onReplayOpening: () => this.playScene('Request'),
      onReplayEnding: (fromTitle: boolean) => {
        this.fromTitle = fromTitle;
        this.playScene('Proposal', true);
      },
      onStartSnow: () => this.startSnow(),
      onLeaveSnow: () => this.leaveSnow(),
      onShopTab: (t) => this.showShelf(t),
      onSelectTool: (i) => {
        this.selectedTool = i;
        this.receipt = '';
        this.rebuildHud();
      },
      onSell: () => this.sell(),
      onBuy: () => this.buy(),
      onFit: (k) => this.fitUpgrade(k),
      onAdvanceStory: () => this.advanceStoryFromClick(),
      onSkipStory: () => this.leaveScene(),
    });

    this.muted = MeadowSave.read('quiet') === '1';
    this.still = MeadowSave.read('still') === '1';
    this.readRecords();
    this.restore();
    this.setMode('Title');
    this.view();
    this.paint();

    this.bindEvents();
    this.exposeDebugHandle();
    this.lastFrame = performance.now();
    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }

  private exposeDebugHandle(): void {
    // Non-intrusive read-only inspection helper for verification tests
    (window as unknown as Record<string, unknown>).__jof = {
      getState: () => ({
        mode: this.mode,
        stage: this.plot.stage,
        picked: this.plot.valleyPicked,
        sold: this.plot.sold,
        bonus: this.plot.bonus,
        credit: this.plot.credit,
        basket: this.plot.basket,
        capacity: this.plot.capacity,
        pos: { ...this.pos },
        yaw: this.yaw,
        pitch: this.pitch,
        openingSeen: this.plot.openingSeen,
        playingFilm: this.playingFilm,
        storyBeat: this.storyBeat,
        line: this.line,
        muted: this.muted,
        target: this.target,
        couriers: this.couriers,
        records: { ...this.records },
        snow: this.snowRun ? { elapsed: this.snowRun.elapsed, clues: this.snowRun.clueCount, won: this.snowRun.won, finished: this.snowRun.finished, blizzard: this.snowRun.blizzard, flower: this.snowRun.flower } : null,
      }),
    };
  }

  private bindEvents(): void {
    window.addEventListener('resize', () => {
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      const pr = Math.min(window.devicePixelRatio || 1, 2);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(pr);
      this.renderer.setSize(w, h, false);
      this.composer.setPixelRatio(pr);
      this.composer.setSize(w, h);
      this.shared.uResolution.value.set(w * pr, h * pr);
    });

    window.addEventListener('keydown', (e) => {
      this.audio.unlock();
      const code = e.code;
      if (['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(code)) {
        e.preventDefault();
      }
      if (!this.keys.has(code)) this.keysPressed.add(code);
      this.keys.add(code);
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    window.addEventListener('blur', () => {
      this.focused = false;
      this.keys.clear();
      this.mouseLeftHeld = false;
      this.dragLookActive = false;
      if (this.mode === 'Snow') this.setMode('SnowPause');
      else if (this.mode === 'Walk') this.setMode('Pause');
    });

    window.addEventListener('focus', () => {
      this.focused = true;
    });

    window.addEventListener('beforeunload', () => this.save());

    document.addEventListener('pointerlockchange', () => {
      const locked = document.pointerLockElement === this.canvas;
      if (this.isPointerLocked && !locked) {
        if (this.mode === 'Snow') this.setMode('SnowPause');
        else if (this.mode === 'Walk') this.setMode('Pause');
      }
      this.isPointerLocked = locked;
    });

    this.canvas.addEventListener('mousedown', (e) => {
      this.audio.unlock();
      if (this.mode === 'Walk' || this.mode === 'Snow') {
        if (!this.isPointerLocked && this.canvas.requestPointerLock) {
          try {
            const ret = this.canvas.requestPointerLock() as unknown as Promise<void> | undefined;
            if (ret && typeof ret.catch === 'function') ret.catch(() => {});
          } catch {
            // Pointer lock optional
          }
        }
        if (e.button === 0) {
          this.mouseLeftHeld = true;
          this.mouseLeftPressed = true;
          if (!this.isPointerLocked) this.dragLookActive = true;
        } else if (e.button === 2) {
          this.mouseRightPressed = true;
        }
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        this.mouseLeftHeld = false;
        this.dragLookActive = false;
      }
    });

    window.addEventListener('mousemove', (e) => {
      if (this.mode !== 'Walk' && this.mode !== 'Snow') return;
      if (this.isPointerLocked || this.dragLookActive) {
        this.mouseDeltaX += e.movementX;
        // Browser movementY is positive downward; Unity mouse delta y is positive upward
        this.mouseDeltaY -= e.movementY;
      }
    });

    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    this.filmVideo.addEventListener('ended', () => {
      if (this.playingFilm) this.leaveScene();
    });
    this.filmVideo.addEventListener('error', () => {
      if (!this.playingFilm) return;
      console.warn('Movie unavailable, using 3D dialogue fallback.');
      this.releaseFilm();
      this.storyTime = this.shotTime = 0;
      this.rebuildHud();
      this.writeStoryLine();
    });
    this.filmVideo.addEventListener('playing', () => {
      this.filmStartedPlaying = true;
    });
  }

  private readRecords(): void {
    try {
      const raw = MeadowSave.read(RECORD_KEY);
      if (raw.trim()) {
        const obj = JSON.parse(raw) as Partial<KeepsakeRecords>;
        this.records = {
          valleys: Number(obj.valleys) || 0,
          winters: Number(obj.winters) || 0,
          fastestValley: Number(obj.fastestValley) || 0,
          fastestSnow: Number(obj.fastestSnow) || 0,
        };
      }
    } catch {
      this.records = { valleys: 0, winters: 0, fastestValley: 0, fastestSnow: 0 };
    }
  }

  private recordWin(snow: boolean): void {
    const time = Math.max(1, Math.ceil(snow && this.snowRun ? this.snowRun.elapsed : this.plot.elapsed));
    if (snow) {
      this.records.winters++;
      if (this.records.fastestSnow <= 0 || time < this.records.fastestSnow) this.records.fastestSnow = time;
    } else {
      this.records.valleys++;
      if (this.records.fastestValley <= 0 || time < this.records.fastestValley) this.records.fastestValley = time;
    }
    if (!MeadowSave.write(RECORD_KEY, JSON.stringify(this.records))) {
      this.titleWarning = 'Could not save your best time.';
    }
  }

  private completeValley(): void {
    if (!this.replayEnding) {
      this.recordWin(false);
      this.hasSave = !MeadowSave.write(SAVE_KEY, '');
      if (this.hasSave) this.titleWarning = 'Could not close the completed save.';
    }
    this.audio.chord(this.muted);
  }

  private mainMenu(): void {
    if (this.mode === 'Pause') {
      this.save();
      if (!this.hasSave) {
        this.titleWarning = 'Save failed. Resume and try again.';
        this.rebuildHud();
        return;
      }
    }
    if (this.mode === 'End') this.restore();
    this.toastUntil = 0;
    this.fromTitle = false;
    this.replayEnding = false;
    this.setMode('Title');
    this.view();
  }

  private fleetControls(): void {
    this.couriers = !this.couriers;
    this.say(
      this.couriers
        ? 'Courier on. Full baskets go to the shop automatically.'
        : 'Courier off. Sell at the shop with Tab.',
    );
    if (this.couriers) this.dispatch();
    this.save();
  }

  private dispatch(): void {
    if (!this.couriers || this.plot.stage !== 7 || this.plot.ready || this.plot.space !== 0) return;
    const n = this.plot.sell();
    if (n <= 0) return;
    this.say(`Courier delivered ${n.toLocaleString('en-US')} flowers.  +${n.toLocaleString('en-US')} coins`);
    this.audio.pluck(3, true, this.plot.stage, this.muted);
    this.save();
  }

  private milestone(): void {
    if (this.plot.stage !== 7) return;
    const percent = this.plot.ready ? 100 : Math.trunc(this.plot.valleyPicked / 100000);
    if (percent !== this.lastPercent && this.lastPercent >= 0 && this.lastPercent < 100) {
      if (this.plot.ready) {
        this.audio.chord(this.muted);
        this.say('Only one left. Press G to join the scout.');
      } else if (percent === 25 || percent === 50 || percent === 75 || percent === 90 || percent === 99) {
        this.audio.chord(this.muted);
        this.say(`${percent}% of the valley cleared.  M   View your map`);
      }
    }
    this.lastPercent = percent;
  }

  private restore(): void {
    this.hasSave = false;
    const stored = MeadowSave.read(SAVE_KEY);
    if (stored) {
      try {
        const parsed = Plot.fromJSON(JSON.parse(stored));
        if (parsed && parsed.restore() && this.field.restore(parsed)) {
          this.plot = parsed;
          this.hasSave = true;
        }
      } catch (ex) {
        console.warn('Cannot restore valley:', ex);
      }
    }
    if (!this.hasSave && stored) {
      try {
        const old = MeadowSave.read(SAVE_KEY + '.bak');
        if (old) {
          const parsed = Plot.fromJSON(JSON.parse(old));
          if (parsed && parsed.restore() && this.field.restore(parsed)) {
            this.plot = parsed;
            this.hasSave = true;
          }
        }
      } catch {
        this.hasSave = false;
      }
      MeadowSave.recovering = true;
      this.titleWarning = this.hasSave
        ? 'Restored your previous checkpoint.'
        : 'Save unreadable. Start a new valley to continue.';
    }
    if (!this.hasSave) {
      this.plot = new Plot();
      this.field.restore(this.plot);
    }
    this.couriers = this.plot.stage === 7 && this.plot.autoDelivery;
    this.lastPercent = -1;
    this.pos = Landscape.safe(v3(this.plot.x, 0, this.plot.z));
    this.yaw = this.plot.yaw;
    this.pitch = this.plot.pitch;
    this.clock = this.plot.seconds;
    this.target = -1;
    this.saveIn = 5;
    this.hintUntil = this.noticeUntil = 0;
    this.twin = true;
    this.autoBar = false;
    this.resetFleet();
    this.equip();
  }

  private save(): void {
    if (this.inSnow || !this.plot || this.mode === 'Title' || this.mode === 'End' || (this.inStory && this.replayEnding)) return;
    this.plot.autoDelivery = this.couriers;
    this.field.encode();
    this.plot.x = this.pos.x;
    this.plot.z = this.pos.z;
    this.plot.pitch = this.pitch;
    this.plot.yaw = this.yaw;
    this.plot.seconds = this.clock;
    this.saveIn = 5;
    this.hasSave = MeadowSave.write(SAVE_KEY, JSON.stringify(this.plot.toJSON()));
    if (!this.hasSave) this.say('Save unavailable. Check browser storage settings.');
  }

  private atmosphere(): void {
    for (let k = 0; k < 3; k++) {
      const b = new Batch();
      const brass = colHex(0xffb547);
      const ink = colHex(0x17302f);
      const light = colHex(0xfffaac);
      b.tube(vScale(U, -0.1), vScale(U, 0.09), 0.21, 0.3, ink, brass, 16);
      b.cap(vScale(U, 0.09), 0.3, 0.11, brass, colHex(0xffebac), 16);
      b.cap(vScale(U, -0.1), 0.21, -0.075, ink, brass);
      b.tube(vScale(U, -0.08), vScale(U, -0.035), 0.252, 0.265, light, light, 16, 0, 0, 3);
      for (let j = 0; j < 4; j++) {
        const p = vAdd(vScale(rad(PI * 0.5 * j + 0.785), 0.4), vScale(U, 0.06));
        b.tube(p, vAdd(p, vScale(U, 0.048)), 0.184, 0.19, ink, brass, 14);
        b.cap(vAdd(p, vScale(U, 0.048)), 0.176, 0.015, ink, light, 14, 0, 1.25);
        b.quad(
          vSub(vScale(p, 0.4), vScale(X, 0.055)),
          vAdd(vScale(p, 0.4), vScale(X, 0.055)),
          vAdd(p, vScale(X, 0.05)),
          vSub(p, vScale(X, 0.05)),
          ink,
          ink,
        );
      }
      const mesh = b.bake(`Bee ${k}`, this.mat, this.worldRoot, true, this.shadowMat);
      mesh.visible = false;
      this.drones.push(mesh);
    }

    const rng = new SeededRandom(99);
    const dust = new Batch();
    const goldD = colHex(0xffce67);
    for (let i = 0; i < 420; i++) {
      const p = v3(rng.range(-16, 16), rng.range(0.25, 4), rng.range(-16, 16));
      const s = rng.range(0.004, 0.018);
      dust.tri(vSub(p, vScale(X, s)), vAdd(p, vScale(X, s)), vAdd(p, vScale(U, s * 2)), goldD, colWhite, 1, 1, 2.3);
    }
    this.pollen = dust.bake('Seeds in the air', this.mat, this.worldRoot, false);

    const gift = new Batch();
    for (let i = 0; i < 11; i++) {
      const dir = rad(i * 2.4);
      const r = Math.sqrt(i / 11);
      gift.bloom(
        vSub(vScale(dir, -0.07), vScale(U, 0.29)),
        vAdd(vScale(dir, r * 0.46), vScale(U, 0.66 - r * r * 0.32)),
        i % 5,
        0.175,
        i * 2.4,
        false,
        i === 0,
      );
    }
    gift.tube(vScale(U, -0.13), vScale(U, 0.045), 0.114, 0.136, colHex(0x8a1e35), colHex(0xf96565), 18);
    for (let s = -1; s <= 1; s += 2) {
      const a = v3(s * 0.33, 0.052, -0.14);
      gift.tri(v3(0, -0.09, -0.14), a, v3(a.x, a.y - 0.18, a.z), colHex(0xa51441), colHex(0xf86573));
      gift.quad(
        v3(0, 0, -0.14),
        v3(0.09 * s, 0, -0.14),
        v3(0.15 * s, -0.52, -0.14),
        v3(0.04 * s, -0.44, -0.14),
        colHex(0xc41b45),
        colHex(0xff7179),
      );
    }
    this.bouquet = gift.bake('Every single one', this.mat, this.scene, true, this.shadowMat);
    this.bouquet.visible = false;

    const gem = new Batch();
    gem.cap(v3(), 1, 1.5, colHex(0xffca68), colWhite, 6, 0, 3);
    gem.cap(v3(), 1, -1.5, colHex(0xff8e3f), colWhite, 6, 0, 3);
    const sparkGeo = gem.upload();
    for (let j = 0; j < 12; j++) {
      const m = new THREE.Mesh(sparkGeo, this.mat);
      m.name = 'Pollen';
      m.visible = false;
      m.castShadow = false;
      this.worldRoot.add(m);
      this.sparks.push(m);
    }
  }

  private makeCounter(): void {
    const b = new Batch();
    const oak = colHex(0x93542d);
    const cedar = colHex(0x5d3922);
    const brass = colHex(0xffcb66);
    const teal = colHex(0x227669);
    const linen = colHex(0xffe7ae);
    const rim = colHex(0xe4a35b);
    b.crate(vScale(U, -0.18), 6.6, 0.51, 4.24, cedar);
    for (let i = 0; i < 17; i++) b.crate(v3((i - 8) * 0.38, 0.095, 0), 0.369, 0.08, 4.2, oak);
    for (let i = -1; i <= 1; i += 2) {
      for (let j = -1; j <= 1; j += 2) {
        const p = v3(i * 2.91, 0, j * 1.67);
        b.crate(vAdd(p, vScale(U, 1.66)), 0.16, 3.3, 0.16, cedar);
        for (let k = 0; k < 3; k++) b.crate(vAdd(p, vScale(U, 0.28 + 1.26 * k)), 0.19, 0.09, 0.19, rim);
      }
    }
    for (let i = 0; i < 12; i++) {
      const a = v3(-3.36 + i * 0.56, 3.18, -2.07);
      const c = i % 2 === 1 ? teal : linen;
      const tip = vAdd(a, v3(0, 0.96, 2.07));
      const end = vAdd(a, v3(0, 0, 4.14));
      b.quad(a, vAdd(a, vScale(X, 0.56)), vAdd(tip, vScale(X, 0.56)), tip, c, colShade(c, 1.15));
      b.quad(tip, vAdd(tip, vScale(X, 0.56)), vAdd(end, vScale(X, 0.56)), end, c, c);
      b.quad(a, vAdd(a, vScale(X, 0.56)), vSub(vAdd(a, vScale(X, 0.56)), vScale(U, 0.29)), vSub(a, vScale(U, 0.29)), c, c);
      b.oval(vSub(vAdd(a, vScale(X, 0.28)), vScale(U, 0.27)), 0.28, 0.15, 0.035, c);
    }
    for (let j = 0; j < 8; j++) b.crate(v3(0, 0.28 + 0.25 * j, 1.7), 5.74, 0.245, 0.15, j % 2 === 1 ? oak : cedar);
    for (let j = 0; j < 3; j++) b.crate(v3(0, 0.98 + 0.56 * j, 1.42), 5.74, 0.085, 0.6, rim);
    for (let k = 0; k < 21; k++) {
      const x = ((k % 7) - 3) * 0.76;
      const p = v3(x, 1.02 + Math.trunc(k / 7) * 0.56, 1.41);
      b.tube(p, vAdd(p, vScale(U, 0.28)), 0.125, 0.164, k % 2 === 0 ? teal : oak, linen, 9);
      b.cap(vAdd(p, vScale(U, 0.28)), 0.17, 0.045, brass, cedar);
    }
    b.crate(v3(0, 0.67, -1.31), 5.74, 1.04, 1, cedar);
    for (let j = 0; j < 20; j++) b.crate(v3((j - 9.5) * 0.28, 0.67, -1.83), 0.272, 1.02, 0.074, oak);
    b.crate(v3(0, 1.24, -1.31), 5.89, 0.135, 1.24, rim);
    for (let i = -1; i <= 1; i += 2) {
      const p = v3(2.02 * i, 1.31, -1.28);
      b.tube(p, vAdd(p, vScale(U, 0.42)), 0.24, 0.31, teal, colHex(0x75af9f), 13);
      b.tube(vAdd(p, vScale(U, 0.39)), vAdd(p, vScale(U, 0.44)), 0.32, 0.32, brass, brass, 13);
      for (let j = 0; j < 11; j++) {
        b.bloom(
          vAdd(p, vScale(U, 0.38)),
          vAdd(vAdd(p, vScale(U, 0.87 + 0.12 * Math.sin(35 * j))), vScale(rad(j * 2.4), 0.12 + j * 0.031)),
          j % 5,
          0.14,
          j,
          false,
        );
      }
      const lamp = v3(i * 2.72, 2.29, -1.84);
      b.tube(lamp, vAdd(lamp, vScale(U, 0.71)), 0.018, 0.018, cedar, brass);
      b.oval(lamp, 0.164, 0.226, 0.164, linen);
      b.cap(vAdd(lamp, vScale(U, 0.16)), 0.17, 0.15, oak, brass);
    }
    const crest = v3(0, 0.69, -1.91);
    for (let k = 0; k < 9; k++) b.rod(crest, vAdd(crest, qRotateVec(qEuler(0, 0, 40 * k), vScale(U, 0.34))), 0.072, linen);
    b.oval(vSub(crest, vScale(Z, 0.07)), 0.113, 0.113, 0.056, brass);
    const scale = v3(-0.04, 1.32, -1.32);
    b.crate(scale, 0.61, 0.12, 0.5, teal);
    b.tube(scale, vAdd(scale, vScale(U, 0.37)), 0.13, 0.09, brass, oak);
    b.tube(vAdd(scale, vScale(U, 0.3)), vAdd(scale, vScale(U, 0.44)), 0.19, 0.39, oak, brass, 15);
    const stall = b.bake("Mira's flower exchange", this.mat, this.worldRoot, true, this.shadowMat);
    toThreePos(stall, this.counterPos);
  }

  private makeGlove(): void {
    const leather = colHex(0xc57534);
    const light = colHex(0xf3ba64);
    const cuff = colHex(0x155a51);
    const seam = colHex(0x8d482c);
    const hand = new Batch();
    hand.rod(v3(0.22, -0.24, -0.31), v3(0.03, -0.03, -0.055), 0.081, cuff, 14);
    hand.rod(v3(0.07, -0.075, -0.098), v3(0.038, -0.037, -0.061), 0.089, leather, 16);
    hand.rod(v3(0.06, -0.064, -0.088), v3(0.054, -0.056, -0.081), 0.09, light, 16);
    hand.oval(v3(), 0.098, 0.054, 0.108, leather);
    hand.oval(v3(0, 0.029, 0), 0.078, 0.029, 0.085, light);
    for (let i = -1; i <= 1; i++) {
      hand.rod(v3(i * 0.034, 0.054, -0.023), v3(i * 0.038, 0.05, 0.047), 0.0025, leather, 6);
    }
    const gloveMesh = hand.bake('Field glove', this.mat, this.camera, false);
    this.tool = gloveMesh;
    this.fingers = [];
    for (let i = 0; i < 5; i++) {
      const b = new Batch();
      const radius = i === 4 ? 0.029 : i === 3 ? 0.02 : 0.024;
      const len = i === 3 ? 0.089 : i === 1 ? 0.131 : 0.115;
      const joint = vScale(Z, len * 0.54);
      const end = vSub(vScale(Z, len), vScale(U, 0.026));
      b.oval(v3(), radius, radius, radius, leather, 10);
      b.rod(v3(), joint, radius, light);
      b.oval(joint, radius, radius, radius, leather, 10);
      b.rod(joint, end, radius * 0.94, leather);
      b.oval(end, radius * 0.97, radius, radius, seam, 10);
      const f = b.bake('Glove digit', this.mat, this.tool, false);
      toThreePos(f, i === 4 ? v3(-0.077, -0.017, -0.015) : v3(-0.067 + i * 0.044, 0, 0.073 - 0.007 * Math.abs(i - 1)));
      this.fingers.push(f);
    }
  }

  private equip(): void {
    if (this.tool) {
      this.tool.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
      });
      this.camera.remove(this.tool);
      this.tool = null;
      this.rotor = null;
      this.fingers = [];
    }
    if (this.plot.stage === 0) {
      this.makeGlove();
      return;
    }
    const lv = this.plot.stage;
    const b = new Batch();
    const moving = new Batch();
    const green = colHex(0x177463);
    const steel = colHex(0xd0d6ca);
    const iron = colHex(0x213632);
    const gold = colHex(0xffb446);
    const red = colHex(0xc94424);

    if (lv === 7) {
      b.crate(v3(), 0.42, 0.17, 0.065, iron);
      b.crate(vScale(Z, -0.04), 0.2, 0.126, 0.013, green);
      for (let k = -1; k <= 1; k += 2) {
        b.rod(vScale(X, k * 0.125), v3(k * 0.164, 0.152, 0), 0.01, iron);
        b.oval(v3(k * 0.156, 0, -0.047), 0.034, 0.034, 0.025, gold);
        b.rod(v3(k * 0.19, -0.045, 0), v3(k * 0.154, -0.147, 0), 0.053, iron);
      }
      for (let j = -2; j < 3; j++) b.crate(v3(j * 0.03, -0.035, -0.052), 0.013, 0.01, 0.008, gold);
      moving.rod(vScale(Z, -0.055), v3(0.069, 0, -0.055), 0.005, colHex(0x9cffba));
    } else if (lv <= 3) {
      b.rod(v3(0.22, -0.2, -0.2), v3(), 0.039, lv === 1 ? red : green);
      if (lv === 1) {
        b.rod(v3(), v3(-0.08, 0.1, 0.17), 0.019, steel);
        moving.rod(v3(), v3(0.07, 0.12, 0.16), 0.016, iron);
        moving.rod(v3(), v3(0.1, -0.22, -0.11), 0.027, red);
        b.oval(vScale(Z, -0.019), 0.023, 0.023, 0.015, gold);
      } else {
        b.crate(v3(), 0.33, 0.045, 0.08, green);
        if (lv === 3) {
          b.crate(vScale(U, -0.03), 0.19, 0.112, 0.16, iron);
          b.crate(vScale(Z, -0.086), 0.115, 0.017, 0.01, gold);
        }
        for (let j = -6; j <= 6; j++) {
          const p = vScale(X, j * 0.024);
          moving.tube(p, vAdd(p, v3(0, 0.09, 0.17)), 0.009, 0.002, steel, gold);
        }
      }
    } else {
      const w = lv === 4 ? 0.78 : lv === 5 ? (this.twin ? 1.45 : 0.8) : 2.21;
      b.crate(vScale(U, -0.116), 2 * w, 0.145, 0.41, green);
      b.crate(v3(0, -0.03, -0.18), 2 * w, 0.035, 0.054, gold);
      for (let j = -1; j <= 1; j += 2) {
        b.crate(vScale(X, w * j), 0.058, 0.32, 0.55, red);
        b.rod(vScale(X, w * j), v3(w * j, -0.5, -0.87), 0.041, iron);
        b.oval(vScale(X, w * j), 0.093, 0.093, 0.093, gold);
      }
      if (lv === 4) {
        for (let j = -1; j <= 1; j += 2) {
          const p = v3(j * 0.58, 0.11, 0);
          b.rod(p, vSub(p, vScale(Z, 0.43)), 0.036, iron);
          b.oval(vSub(p, vScale(Z, 0.32)), 0.078, 0.068, 0.11, colHex(0xa96836));
          b.rod(vSub(p, vScale(Z, 0.41)), vSub(vSub(p, vScale(Z, 0.76)), vScale(U, 0.19)), 0.08, j < 0 ? green : red);
          const inner = vSub(p, vScale(X, j * 0.28));
          b.rod(inner, vSub(inner, vScale(Z, 0.41)), 0.032, iron);
          b.oval(vSub(inner, vScale(Z, 0.27)), 0.066, 0.062, 0.1, colHex(0xa96b36));
          b.rod(
            vSub(inner, vScale(Z, 0.35)),
            v3(inner.x + j * 0.09, inner.y - 0.23, inner.z - 0.77),
            0.075,
            j < 0 ? green : red,
          );
          b.crate(vSub(inner, vScale(Z, 0.12)), 0.095, 0.095, 0.12, gold);
        }
      }
      if (lv >= 5) {
        const coat = lv === 5 ? red : gold;
        b.crate(v3(0, -0.11, -0.46), 0.77, 0.28, 0.61, coat);
        for (let k = -3; k <= 3; k++) b.crate(v3(0.077 * k, 0.035, -0.46), 0.041, 0.014, 0.39, colShade(coat, 0.64));
        for (let k = -1; k <= 1; k += 2) {
          const wheel = v3(k * 0.62, -0.19, -0.38);
          b.tube(vSub(wheel, vScale(X, 0.125)), vAdd(wheel, vScale(X, 0.125)), 0.32, 0.32, iron, iron, 20);
          for (let j = 0; j < 16; j++) {
            const tread = qRotateVec(qEuler(22.5 * j, 0, 0), vScale(U, 0.322));
            b.rod(vSub(vAdd(wheel, tread), vScale(X, 0.118)), vAdd(vAdd(wheel, tread), vScale(X, 0.118)), 0.022, colHex(0x323634));
          }
          b.crate(v3(0.422 * k, -0.03, -0.56), 0.12, 0.16, 0.29, coat);
          b.oval(v3(k * 0.419, 0.05, -0.52), 0.059, 0.05, 0.06, gold);
          if (lv === 6) {
            b.rod(v3(k * 0.89, -0.21, -0.39), v3(k * 0.834, 0.99, -0.39), 0.032, iron);
            b.crate(v3(0.855 * k, 0.4, -0.41), 0.112, 0.21, 0.05, iron);
            b.crate(v3(0.855 * k, 0.4, -0.443), 0.088, 0.175, 0.01, colHex(0x8bb4b3));
          }
        }
      }
      const lanes = lv === 4 ? 2 : lv === 5 ? (this.twin ? 2 : 1) : 6;
      for (let k = 0; k <= lanes; k++) {
        const p = v3(w * ((2 * k) / lanes - 1), -0.09, 0);
        b.tube(p, vAdd(p, vScale(Z, 0.56)), 0.059, 0.014, gold, steel, 5);
      }
      for (let k = 0; k < 5; k++) {
        const p = qRotateVec(qEuler(k * 72, 0, 0), vScale(U, 0.114));
        moving.rod(vSub(p, vScale(X, w)), vAdd(p, vScale(X, w)), 0.016, steel);
        for (let j = -10; j <= 10; j++) {
          moving.tube(vAdd(vScale(X, (j * w) / 11), p), vAdd(vScale(X, (j * w) / 11), vScale(p, 1.57)), 0.009, 0.005, iron, gold, 4);
        }
      }
    }
    this.tool = b.bake(Plot.Gear[lv], this.mat, this.camera, false);
    this.rotor = moving.bake('Cutters', this.mat, this.tool, false);
  }

  private makeButterflies(): void {
    const ink = colHex(0x372336);
    for (let i = 0; i < 5; i++) {
      const body = new Batch();
      body.rod(vScale(Z, -0.034), vScale(Z, 0.046), 0.005, ink, 6);
      const bMesh = body.bake('Meadow butterfly', this.mat, this.worldRoot, false);
      this.insects.push(bMesh);
      const col = colHex(i % 2 === 0 ? 0xff9918 : 0x83c6fb);
      const tipC = colHex(0xffebae);
      for (let j = 0; j < 2; j++) {
        const sign = j === 0 ? -1 : 1;
        const wing = new Batch();
        const tip = v3(0.085 * sign, 0, 0.055);
        const outer = v3(0.071 * sign, 0, -0.023);
        const tail = v3(0.034 * sign, 0, -0.05);
        wing.quad(vScale(Z, -0.028), vScale(Z, 0.029), tip, outer, ink, ink);
        wing.tri(vScale(Z, -0.028), outer, tail, ink, ink);
        wing.quad(v3(0.006 * sign, 0, -0.021), v3(0.006 * sign, 0, 0.025), vScale(tip, 0.86), vScale(outer, 0.85), col, tipC);
        wing.tri(v3(0.01 * sign, 0, -0.018), vScale(outer, 0.83), vScale(tail, 0.82), col, col);
        this.wings.push(wing.bake('Wing', this.mat, bMesh, false));
      }
    }
  }

  private buildSet(): void {
    const group = (name: string): THREE.Group => {
      const g = new THREE.Group();
      g.name = name;
      this.stageGroup!.add(g);
      return g;
    };
    this.stageGroup = new THREE.Group();
    this.stageGroup.name = 'The promise';
    toThreePos(this.stageGroup, v3(0, 1.73, -19));
    this.worldRoot.add(this.stageGroup);

    this.casualGroup = group('At the meadow');
    this.formalGroup = group('The wedding');
    this.devFig = new Figure(this.casualGroup, this.mat, this.shadowMat, false, false);
    this.miraFig = new Figure(this.casualGroup, this.mat, this.shadowMat, true, false);
    this.groomFig = new Figure(this.formalGroup, this.mat, this.shadowMat, false, true);
    this.brideFig = new Figure(this.formalGroup, this.mat, this.shadowMat, true, true);

    const b = new Batch();
    const amber = colHex(0xffc465);
    const oak = colHex(0x834b2e);
    const cream = colHex(0xfff1ce);
    for (let j = -10; j <= 10; j++) {
      const x = j * 0.32;
      b.quad(
        v3(x, -0.01, -2.5),
        v3(x + 0.317, -0.01, -2.5),
        v3(x + 0.317, -0.01, 1.46),
        v3(x, -0.01, 1.46),
        oak,
        colShade(oak, 1.45 + 0.18 * Math.cos(j * 6)),
      );
    }
    for (let i = -1; i <= 1; i += 2) {
      const p = v3(i * 2.22, 0, 0.83);
      b.tube(p, vAdd(p, vScale(U, 2.95)), 0.071, 0.066, oak, amber, 10);
      for (let j = 0; j < 14; j++) {
        const q = vAdd(vAdd(p, vScale(X, i * 0.21)), vScale(rad(j * 2.4), 0.4));
        b.bloom(q, vAdd(q, v3(0.14, 0.41 + 0.18 * Math.cos(j), 0)), j % 5, 0.14, j);
      }
    }
    const wire = (i: number): Vec3 => v3(i * 0.217, 2.5 + 0.0042 * i * i, 0.85);
    for (let j = -10; j <= 10; j++) {
      const p = wire(j);
      if (j < 10) b.rod(p, wire(j + 1), 0.011, oak);
      b.rod(p, vSub(p, vScale(U, 0.11)), 0.007, oak);
      b.cap(vSub(p, vScale(U, 0.12)), 0.054, 0.034, amber, cream, 10, 0, 3);
      b.cap(vSub(p, vScale(U, 0.12)), 0.054, -0.09, amber, cream, 10, 0, 3);
    }
    b.bake('Lanterns over the meadow', this.mat, this.stageGroup, true, this.shadowMat);
    b.clear();

    for (let i = 0; i <= 90; i++) {
      const a = (i * PI) / 90;
      const q = v3(1.65 * Math.cos(a), 1.05 + 1.74 * Math.sin(a), 0.57);
      b.oval(q, 0.17, 0.14, 0.112, colHex(0x236444), 8);
      b.oval(v3(q.x, q.y + 0.102 * Math.cos(i * 3.5), q.z - 0.077), 0.085, 0.086, 0.076, i % 3 === 0 ? cream : colHex(0xff958c), 9);
      if (i % 3 === 0) b.oval(vSub(q, vScale(Z, 0.147)), 0.042, 0.037, 0.039, amber, 8);
    }
    for (let s = -1; s <= 1; s += 2) {
      b.tube(v3(s * 1.65, 0, 0.57), v3(s * 1.65, 1.06, 0.57), 0.094, 0.101, oak, amber);
    }
    this.arch = b.bake('Rose arch', this.mat, this.stageGroup, true, this.shadowMat);
    b.clear();

    b.oval(vScale(U, -0.05), 0.101, 0.055, 0.088, colHex(0x7a2237));
    b.oval(v3(0, 0.018, 0.071), 0.103, 0.106, 0.03, colHex(0x762139));
    b.oval(v3(0, 0.02, 0.049), 0.086, 0.084, 0.018, cream);
    const ringPt = (k: number): Vec3 => v3(0.044 * Math.cos((k * PI) / 12), 0.027 + 0.044 * Math.sin((k * PI) / 12), -0.025);
    for (let i = 0; i < 24; i++) b.rod(ringPt(i), ringPt(i + 1), 0.008, amber);
    b.cap(v3(0, 0.084, -0.025), 0.024, 0.02, colWhite, colHex(0xc2f4ff), 7, 0, 3);
    b.cap(v3(0, 0.084, -0.025), 0.024, -0.019, colHex(0x9ee7ff), cream, 7, 0, 2);
    this.ring = b.bake('A question', this.mat, this.stageGroup, true, this.shadowMat);
    b.clear();

    this.petalsGroup = group('Falling petals');
    b.oval(v3(), 0.027, 0.01, 0.047, colHex(0xffa5ab), 8);
    const petalGeo = b.upload();
    for (let i = 0; i < 72; i++) {
      const m = new THREE.Mesh(petalGeo, this.mat);
      m.castShadow = false;
      this.petalsGroup.add(m);
    }
  }

  private setMode(page: GameMode): void {
    if (page === 'Shop') {
      this.shopTab = 0;
      this.selectedTool = Math.min(7, this.plot.stage + 1);
      this.receipt = '';
    }
    if (page !== 'Walk') {
      for (const f of this.flying) f.mesh.visible = false;
      this.flying.length = 0;
      this.keys.clear();
      this.mouseLeftHeld = false;
      this.dragLookActive = false;
      if (document.pointerLockElement === this.canvas) {
        try {
          document.exitPointerLock?.();
        } catch {
          // ignore
        }
      }
    }
    this.mode = page;
    const play = page === 'Walk' || page === 'Snow';
    this.canvas.style.cursor = play ? 'none' : 'default';
    this.cool = 0.18;
    this.target = -1;
    if (page !== 'End' && page !== 'Title' && !play) this.save();
    if (page === 'End') this.completeValley();
    this.rebuildHud();
  }

  private rebuildHud(): void {
    let mapSurvey: MapSurveyData | null = null;
    if (this.mode === 'Letters') {
      const pixels = MeadowHud.buildSurveyColors(
        (x, z) => !Landscape.open(x, z) && Math.abs(x) < 193 && Math.abs(z - Landscape.river(x)) < 10,
        (tile) => this.field.leftInBed(tile),
      );
      const daisy = this.field.daisy;
      mapSurvey = {
        pixels,
        playerX: this.pos.x,
        playerZ: this.pos.z,
        daisyX: daisy.x,
        daisyZ: daisy.z,
        ready: this.plot.ready,
      };
    }
    this.hud.rebuild(
      this.mode,
      this.plot,
      this.hasSave,
      this.muted,
      this.still,
      this.shopTab,
      this.selectedTool,
      this.receipt,
      this.playingFilm,
      this.finaleFilm,
      this.waitingForAnswer,
      this.records,
      this.titleWarning,
      this.snowRun,
      mapSurvey,
    );
  }

  private writeStoryLine(): void {
    const cue = DIALOGUE[this.storyBeat][this.line];
    this.hud.writeStoryLine(this.storyBeat, cue.voice, cue.text, cue.seconds);
  }

  private begin(): void {
    this.audio.unlock();
    if (this.plot.finalBloom) {
      this.playScene('Proposal');
      return;
    }
    if (!this.plot.openingSeen) {
      this.playScene('Request');
      return;
    }
    this.plot.openingSeen = true;
    this.setMode('Walk');
    this.requestPointerLockSafe();
  }

  private requestPointerLockSafe(): void {
    if (this.canvas.requestPointerLock) {
      try {
        const ret = this.canvas.requestPointerLock() as unknown as Promise<void> | undefined;
        if (ret && typeof ret.catch === 'function') ret.catch(() => {});
      } catch {
        // Optional in browsers
      }
    }
  }

  private playScene(nextBeat: SceneBeat, replay = false): void {
    this.audio.unlock();
    if (!this.stageGroup) this.buildSet();
    this.replayEnding = replay;
    this.storyBeat = nextBeat;
    this.line = 0;
    this.shotTime = 0;
    this.storyTime = 0;
    this.stageGroup!.visible = true;
    const wedding = nextBeat === 'Wedding';
    this.casualGroup!.visible = !wedding;
    this.formalGroup!.visible = wedding;
    this.arch!.visible = nextBeat !== 'Request';
    this.petalsGroup!.visible = wedding;
    if (wedding) this.audio.chord(this.muted);
    for (const d of this.drones) d.visible = false;

    if (nextBeat !== 'Wedding') {
      const movie = nextBeat === 'Request' ? './Meadow.mp4' : './Promise.mp4';
      this.projectFilm(movie);
      return;
    }
    this.setMode('Story');
    this.writeStoryLine();
  }

  private projectFilm(url: string): void {
    this.waitingForAnswer = false;
    this.asked = false;
    this.filmStartedPlaying = false;
    this.playingFilm = true;
    this.filmLayer.style.display = 'flex';
    this.filmVideo.src = url;
    // Matches Story.cs: only Promise.mp4 (finaleFilm) plays audio
    this.filmVideo.muted = !this.finaleFilm || this.muted;
    this.filmVideo.currentTime = 0;
    this.setMode('Story');
    const playPromise = this.filmVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Autoplay fallback: retry muted or fall back to 3D dialogue
        if (!this.playingFilm) return;
        this.releaseFilm();
        this.storyTime = this.shotTime = 0;
        this.rebuildHud();
        this.writeStoryLine();
      });
    }
  }

  private releaseFilm(): void {
    this.playingFilm = false;
    this.filmVideo.pause();
    this.filmVideo.removeAttribute('src');
    this.filmVideo.load();
    this.filmLayer.style.display = 'none';
  }

  private leaveScene(): void {
    if (this.finaleFilm) this.storyBeat = 'Wedding';
    this.releaseFilm();
    if (this.stageGroup) this.stageGroup.visible = false;
    this.bouquet.visible = false;
    if (this.fromTitle && this.storyBeat === 'Wedding') {
      this.fromTitle = false;
      this.replayEnding = false;
      this.setMode('Title');
      this.view();
      return;
    }
    if (this.storyBeat === 'Request') {
      this.plot.openingSeen = true;
      this.setMode('Walk');
      this.save();
      this.say('Hold E to pick flowers. Tab to sell at the flower shop.');
      this.requestPointerLockSafe();
    } else if (this.storyBeat === 'Proposal') {
      this.playScene('Wedding', this.replayEnding);
    } else {
      this.pos = v3(0, 0, -9);
      this.yaw = 0;
      this.pitch = 3;
      this.setMode('End');
    }
  }

  private advanceStoryFromClick(): void {
    if (!this.inStory) return;
    if (this.playingFilm) {
      if (this.finaleFilm && !this.asked && this.waitingForAnswer) {
        this.hud.setRingPromptVisible(false);
        this.asked = true;
        this.waitingForAnswer = false;
        this.filmVideo.play().catch(() => {});
      }
      return;
    }
    if (this.shotTime > 0.22) this.nextLine();
  }

  private nextLine(): void {
    const list = DIALOGUE[this.storyBeat];
    if (this.line === list.length - 1) {
      this.leaveScene();
      return;
    }
    this.line++;
    this.shotTime = 0;
    this.writeStoryLine();
    if (this.storyBeat === 'Proposal' && this.line === 7) this.audio.chord(this.muted);
  }

  private showShelf(tab: number): void {
    this.shopTab = tab;
    this.receipt = '';
    this.rebuildHud();
  }

  private shopEnter(): void {
    if (this.shopTab === 2) {
      this.sell();
      return;
    }
    if (this.shopTab === 0 && this.selectedTool === this.plot.stage + 1) this.buy();
    else if (this.shopTab === 0 && this.selectedTool === this.plot.stage) this.showShelf(1);
  }

  private sell(): void {
    if (this.mode !== 'Shop') return;
    const sold = this.plot.sell();
    if (sold === 0) return;
    this.receipt = `Sold ${sold.toLocaleString('en-US')} flowers   +${sold.toLocaleString('en-US')} coins`;
    this.audio.pluck(2, false, this.plot.stage, this.muted);
    this.save();
    this.rebuildHud();
  }

  private buy(): void {
    if (this.mode !== 'Shop' || !this.plot.upgrade()) return;
    this.selectedTool = this.plot.stage;
    this.shopTab = 1;
    this.receipt = `${Plot.Gear[this.plot.stage]} equipped`;
    this.autoBar = false;
    this.equip();
    if (this.plot.stage === 7) this.resetFleet();
    this.audio.chord(this.muted);
    this.save();
    this.rebuildHud();
    this.say(`${Plot.Gear[this.plot.stage]} equipped`);
  }

  private fitUpgrade(k: number): void {
    const names = [
      'Basket capacity',
      this.plot.stage === 7 ? 'Rotor speed' : 'Harvest speed',
      this.plot.stage === 7 ? 'Scan range' : 'Cutting reach',
      this.plot.stage >= 5 ? 'Travel speed' : 'Walking speed',
    ];
    if (!this.plot.fit(k)) return;
    this.receipt = `${names[k]} upgraded`;
    this.audio.chord(this.muted);
    this.save();
    this.rebuildHud();
  }

  private toggleMute(): void {
    this.muted = !this.muted;
    MeadowSave.write('quiet', this.muted ? '1' : '0');
    this.rebuildHud();
  }

  private toggleBob(): void {
    this.still = !this.still;
    MeadowSave.write('still', this.still ? '1' : '0');
    this.rebuildHud();
  }

  private quit(): void {
    this.save();
    if (this.mode === 'Title') {
      this.say('Progress is saved automatically in this browser.');
    } else {
      this.setMode('Title');
    }
  }

  private resetPlot(): void {
    if (!MeadowSave.write(SAVE_KEY, '')) {
      this.titleWarning = 'Could not reset this run.';
      return;
    }
    this.titleWarning = '';
    this.replayEnding = false;
    this.restore();
    this.toastUntil = 0;
    this.begin();
  }

  private setAnchor(p: Vec3): void {
    this.anchor = { ...p };
    this.cursor = 0;
    this.droneJobs.fill(-1);
  }

  private resetFleet(): void {
    this.setAnchor(this.pos);
    this.harvestCarry = 0;
    this.priorityUntil = 0;
    this.field.rewindSurvey(PromiseField.tile(this.pos));
    for (let j = 0; j < this.drones.length; j++) {
      toThreePos(this.drones[j], vAdd(vAdd(Landscape.feet(this.pos), vScale(U, 2)), vScale(rad(j * 2.094), 2)));
      this.droneNext[j] = this.clock;
    }
  }

  private nextJob(): number {
    const A = PromiseField.Across;
    const center = PromiseField.tile(this.anchor);
    for (let tries = 0; tries < 256; tries++) {
      const k = this.cursor++;
      if (k === 0) return center;
      const r = Math.ceil((Math.sqrt(k + 1) - 1) * 0.5);
      const n = k - (2 * r - 1) * (2 * r - 1);
      const edge = Math.trunc(n / (2 * r));
      const s = (n % (2 * r)) - r;
      const x = (center % A) + (edge === 0 ? s : edge === 1 ? r : edge === 2 ? -s : -r);
      const z = Math.trunc(center / A) + (edge === 0 ? -r : edge === 1 ? s : edge === 2 ? r : -s);
      if (x >= 0 && x < A && z >= 0 && z < A) return z * A + x;
    }
    this.cursor = 0;
    return center;
  }

  private fly(i: number, dt: number): void {
    if (vSqrMag(vSub(this.anchor, this.pos)) > 42 * 42) this.setAnchor(this.pos);
    if (this.droneJobs[i] < 0) this.droneJobs[i] = this.nextJob();
    const drone = this.drones[i];
    const p = PromiseField.center(this.droneJobs[i]);
    const targetPoint = vAdd(Landscape.feet(p), vScale(U, 1.94 + 0.17 * Math.sin(5 * this.clock + i)));
    const currU: Vec3 = { x: drone.position.x, y: drone.position.y, z: -drone.position.z };
    const nextPos = vMoveTowards(currU, targetPoint, dt * 16 * this.plot.travel);
    nextPos.y = Math.max(nextPos.y, Landscape.floor(nextPos.x, nextPos.z) + 1.2);
    toThreePos(drone, nextPos);
    drone.rotateY(-dt * 118 * DEG2RAD);
    if (vSqrMag(vSub(nextPos, targetPoint)) > 0.1 || this.clock < this.droneNext[i]) return;
    const taken = this.field.dronePass(this.droneJobs[i], 96);
    if (taken < 96) this.droneJobs[i] = -1;
    this.droneNext[i] = this.clock + 0.175;
  }

  private followScout(): void {
    if (!this.plot.ready) return;
    const flower = this.field.daisy;
    let dir = vNorm(vSub(this.pos, v3(flower.x, 0, flower.z)));
    if (vSqrMag(dir) < 0.1) dir = vScale(Z, -1);
    for (let i = 0; i < 12; i++) {
      const p = vAdd(flower, qRotateVec(qEuler(0, i * 30, 0), vScale(dir, 2)));
      p.y = 0;
      if (!Landscape.open(p.x, p.z)) continue;
      this.pos = p;
      this.yaw = MeadowGame.heading(this.towardFlower);
      this.pitch = 17;
      this.cool = 0.4;
      this.resetFleet();
      this.say('The drones found it! Pick the pink-petalled daisy by hand.');
      this.save();
      return;
    }
  }

  private collectSpark(at: Vec3): void {
    if (this.flying.length === this.sparks.length) return;
    const m = this.sparks[this.sparkIndex++ % this.sparks.length];
    toThreePos(m, at);
    m.scale.setScalar(0.035);
    m.visible = true;
    this.flying.push({ mesh: m, start: { ...at }, born: this.nowSec() });
  }

  private say(s: string): void {
    this.toast = s;
    this.toastUntil = this.nowSec() + 3;
  }

  private walkInput(dt: number): void {
    const arrowX = (this.keys.has('ArrowRight') ? 1 : 0) - (this.keys.has('ArrowLeft') ? 1 : 0);
    const arrowY = (this.keys.has('ArrowUp') ? 1 : 0) - (this.keys.has('ArrowDown') ? 1 : 0);
    const mdx = this.mouseDeltaX + dt * 810 * arrowX;
    const mdy = this.mouseDeltaY + dt * 810 * arrowY;
    this.yaw += clamp(mdx, -280, 280) * 0.104;
    this.pitch = clamp(this.pitch - clamp(mdy, -240, 240) * 0.104, -68, 82);

    const mx = (this.keys.has('KeyD') ? 1 : 0) - (this.keys.has('KeyA') ? 1 : 0);
    const mz = (this.keys.has('KeyW') ? 1 : 0) - (this.keys.has('KeyS') ? 1 : 0);
    const move = vClampMag(v3(mx, 0, mz), 1);
    const shift = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    const dist = dt * this.plot.travel * (shift ? (this.plot.stage >= 5 ? 14 : 7.7) : this.plot.stage >= 5 ? 6.4 : 3.7);
    const before = this.pos;
    this.pos = Landscape.step(this.pos, qRotateVec(qEuler(0, this.yaw, 0), vScale(move, dist)));
    const stride = vMag(vSub(this.pos, before));
    this.bob += stride * 3;
    this.footPhase += stride;
    if (this.footPhase > 1.72) {
      this.footPhase = 0;
      if (this.plot.stage < 5) {
        this.audio.stepSound(this.bob, this.muted, Landscape.isOnBridge(this.pos.x, this.pos.z));
      }
    }

    if (this.keysPressed.has('KeyQ') && this.plot.ready) {
      this.hintUntil = this.clock + 10;
      if (this.plot.stage === 7) this.yaw = MeadowGame.heading(this.towardFlower);
    } else if (this.keysPressed.has('KeyQ') && !this.plot.ready) {
      this.say(`${(Plot.Ordinary - this.plot.valleyPicked).toLocaleString('en-US')} ordinary flowers left. Gold sparks mark bonus flowers.`);
    }
    if (this.keysPressed.has('KeyF') && this.nearShop) {
      this.setMode('Shop');
      return;
    }
    if (this.keysPressed.has('KeyR') && this.plot.stage === 5) {
      this.twin = !this.twin;
      this.equip();
      this.say(this.twin ? 'Two rows' : 'One row');
    }
    if (this.plot.stage >= 5 && this.plot.stage < 7 && this.keysPressed.has('Space')) {
      this.autoBar = !this.autoBar;
      this.say(this.autoBar ? 'Automatic header on' : 'Automatic header off');
    }
    if (this.plot.stage === 7 && this.keysPressed.has('KeyC')) this.fleetControls();
    if (this.plot.stage === 7 && !this.plot.ready && (this.mouseRightPressed || this.keysPressed.has('KeyP'))) {
      this.setAnchor(vAdd(this.pos, vScale(this.forward, 18)));
      this.priorityUntil = this.clock + 12;
      this.say('Priority sweep   +35% fleet speed for 12 seconds');
    }
    if (this.keysPressed.has('KeyG') && this.plot.ready) this.followScout();
    if (Math.max(Math.abs(this.pos.x), Math.abs(this.pos.z)) > 799) {
      this.say('Valley edge    /    Turn back toward the meadow');
    }
  }

  private gather(dt: number): void {
    const level = this.plot.stage;
    const bonusBefore = this.plot.bonus;
    const camPosU: Vec3 = { x: this.camera.position.x, y: this.camera.position.y, z: -this.camera.position.z };
    const camFwdThree = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
    const camFwdU: Vec3 = { x: camFwdThree.x, y: camFwdThree.y, z: -camFwdThree.z };

    this.target = this.field.aim(camPosU, camFwdU, this.plot.distance);
    if (level >= 5 && level < 7 && this.target < 0) {
      this.target = this.field.header(this.pos, this.forward, (level === 6 ? 4.7 : this.twin ? 2.1 : 1.05) * this.plot.span);
    }
    if (level === 7 && !this.plot.ready && this.plot.space > 0) {
      for (let i = 0; i < this.drones.length; i++) this.fly(i, dt);
      this.fleetStep(dt);
    }
    const press = this.mouseLeftPressed || this.keysPressed.has('KeyE');
    const hold = (this.autoBar && level >= 5 && level < 7) || this.mouseLeftHeld || this.keys.has('KeyE');
    if (this.cool > 0 || !hold || this.target < 0 || (this.target === this.field.target && !press)) return;
    const start = this.field.head(this.target);
    const old = this.plot.basket;
    const n = this.field.sweep(this.target, this.pos, this.forward, this.twin);
    if (n <= 0) return;
    if (this.plot.finalBloom) {
      this.audio.chord(this.muted);
      this.playScene('Proposal');
      return;
    }
    this.cool = this.plot.pace;
    this.cutTime = this.clock;
    this.lastHaul = n;
    this.noticeUntil = this.clock + 0.68;
    this.audio.pluck(this.target % 5, true, this.plot.stage, this.muted);
    this.collectSpark(start);
    if (old < this.soldReady && this.plot.basket >= this.soldReady) {
      this.audio.chord(this.muted);
      this.say('Enough for your next tool. Tab to visit the flower shop.');
    }
    if (this.plot.bonus > bonusBefore) {
      this.say(`Golden flower!   +${(this.plot.bonus - bonusBefore).toLocaleString('en-US')} bonus coins`);
    }
    this.target = -1;
  }

  private fleetStep(dt: number): void {
    if (this.plot.space <= 0 || this.plot.ready) return;
    this.harvestCarry += dt * this.plot.fleetRate * (this.clock < this.priorityUntil ? 1.35 : 1);
    const count = Math.floor(this.harvestCarry);
    if (count <= 0) return;
    this.harvestCarry -= count;
    this.field.surveyStep(count);
  }

  private storyInput(dt: number): void {
    this.storyTime += dt;
    this.shotTime += dt;
    if (this.keysPressed.has('Escape')) {
      this.leaveScene();
      return;
    }
    if (this.playingFilm) {
      if (this.finaleFilm && !this.asked) {
        if (!this.waitingForAnswer && this.filmVideo.currentTime >= 15.91) {
          this.filmVideo.pause();
          this.waitingForAnswer = true;
          this.hud.setRingPromptVisible(true);
        } else if (
          this.waitingForAnswer &&
          (this.keysPressed.has('KeyE') || this.keysPressed.has('Enter'))
        ) {
          this.hud.setRingPromptVisible(false);
          this.asked = true;
          this.waitingForAnswer = false;
          this.filmVideo.play().catch(() => {});
        }
      }
      if ((this.storyTime > 8 && this.filmVideo.readyState < 2) || (this.storyTime > 32 && !this.filmStartedPlaying)) {
        console.warn('Video startup timeout, falling back to 3D dialogue');
        this.releaseFilm();
        this.storyTime = this.shotTime = 0;
        this.rebuildHud();
        this.writeStoryLine();
      }
      return;
    }
    const press = this.keysPressed.has('Enter') || this.keysPressed.has('KeyE');
    const duration = DIALOGUE[this.storyBeat][this.line].seconds;
    if ((press && this.shotTime > 0.22) || (duration > 0 && this.shotTime >= duration)) {
      this.nextLine();
    }
  }

  private stageView(): void {
    if (!this.stageGroup || !this.devFig || !this.miraFig || !this.groomFig || !this.brideFig) return;
    const t = this.storyTime;
    const request = this.storyBeat === 'Request';
    const wedding = this.storyBeat === 'Wedding';
    const ease = smoothStep(0, 1, clamp01(this.shotTime / 1.4));
    const kneel = this.storyBeat === 'Proposal' ? (this.line < 4 ? 0 : this.line === 4 ? ease : 1) : 0;
    const speaking = DIALOGUE[this.storyBeat][this.line].voice === 'Dev';
    const together = wedding ? smoothStep(0, 1, clamp01(t * 0.5)) : 0;
    const joy = this.storyBeat === 'Proposal' && this.line >= 4 ? 1 : 0;

    (wedding ? this.groomFig : this.devFig).pose(t, kneel, request || wedding ? 0 : 1, together, speaking ? Math.sin(t * 3) * 0.25 : 0, speaking);
    (wedding ? this.brideFig : this.miraFig).pose(t, kneel, joy, together, joy * 0.9 + Math.sin(t * 2.5) * 0.18, !speaking);

    if (this.ring) {
      this.ring.visible = kneel > 0.16;
      const gPos = this.devFig.gripWorldPosU;
      setThreePose(this.ring, v3(gPos.x, gPos.y + 0.105 - 1.73, gPos.z + 19), qEuler(0, -18, 0));
    }
    this.bouquet.visible = !request;
    this.bouquet.scale.setScalar(0.46);
    const grasp = wedding
      ? this.brideFig.handWorldPosU
      : vLerp(this.devFig.gripWorldPosU, this.miraFig.gripWorldPosU, joy);
    setThreePose(
      this.bouquet,
      vAdd(grasp, v3(wedding ? 0.12 : 0, -0.035, -0.062)),
      qEuler(-16, 0, wedding ? -24 : 8),
    );
    if (wedding && this.petalsGroup) {
      const children = this.petalsGroup.children;
      for (let i = 0; i < children.length; i++) {
        const fall = repeat(i * 0.618 + t * 0.221, 1);
        setThreePose(
          children[i],
          v3(Math.sin(i * 16.2) * 2.6 + 0.24 * Math.sin(t + i), 3.45 - fall * 3.35, Math.cos(i * 27) * 1.4),
          qEuler(113 * t + i, 52 * i, 60 * t + 85 * i),
        );
      }
    }

    let lens: Vec3;
    let target: Vec3;
    if (request && this.line === 0) {
      lens = v3(-1.36 + 0.94 * ease, 1.52, -4.45 + ease * 0.92);
      target = v3(0, 1.14, 0);
    } else if ((request && this.line < 4) || (this.storyBeat === 'Proposal' && (this.line === 1 || this.line === 3 || this.line === 7))) {
      const s = speaking ? -1 : 1;
      lens = v3(-s * (0.28 + 0.06 * ease), 1.62, -1.51 - 0.12 * ease);
      target = v3(s * 0.585, 1.56, 0);
    } else if (this.storyBeat === 'Proposal' && this.line === 4) {
      lens = v3(-0.28, 1.33, -1.72);
      target = v3(-0.22, 1.17, -0.17);
    } else if (wedding) {
      lens = v3(0.72 - 0.127 * t, 1.45 + 0.24 * Math.cos(t * 0.62), this.line === 1 ? -1.79 : -3.95 + 0.093 * t);
      target = v3(0, this.line === 1 ? 1.66 : 1.22, 0);
    } else {
      lens = v3(-0.29 + Math.sin(t * 0.49) * 0.32, 1.23 + 0.08 * Math.cos(t), -3.15 - 0.24 * Math.sin(t * 0.28));
      target = v3(0, 1.25 - kneel * 0.17, 0);
    }
    this.camera.fov = 43;
    this.camera.updateProjectionMatrix();
    const stageOrigin = v3(0, 1.73, -19);
    setThreePose(this.camera, vAdd(stageOrigin, lens), qLookRotation(vSub(target, lens), U));
    let fade = 1 - smoothStep(0, 1, clamp01(t / 0.55));
    const list = DIALOGUE[this.storyBeat];
    if (this.line === list.length - 1 && list[this.line].seconds > 0) {
      fade = Math.max(fade, clamp01(1 - (list[this.line].seconds - this.shotTime) * 2));
    }
    this.hud.setStoryFade(fade);
  }

  private toolView(dt: number): void {
    const show = this.mode === 'Walk';
    for (const d of this.drones) d.visible = show && this.plot.stage === 7;
    if (!this.tool) return;
    this.tool.visible = show;
    const lv = this.plot.stage;
    const kick = Math.sin(PI * clamp01((this.clock - this.cutTime) / this.plot.pace));
    if (lv === 0) {
      const ease = smoothStep(0, 1, kick);
      const bobY = this.still ? 0 : 0.004 * Math.sin(this.bob);
      setThreePose(
        this.tool,
        vAdd(vLerp(v3(0.214, -0.193, 0.375), v3(0.076, -0.087, 0.489), ease), vScale(U, bobY)),
        qEuler(-13 + kick * 18, -34 + kick * 8, 18 - 25 * kick),
      );
      this.tool.scale.setScalar(0.56);
      const grip =
        smoothStep(0, 1, clamp01(((this.clock - this.cutTime) / this.plot.pace) * 3 - 1.15)) *
        (1 - smoothStep(0, 1, clamp01(((this.clock - this.cutTime) / this.plot.pace) * 4 - 3)));
      for (let i = 0; i < 4; i++) {
        if (this.fingers[i]) toThreeQuat(this.fingers[i], qEuler(6 + i * 5 + grip * (40 + i * 6), (i - 1) * 6, 0));
      }
      if (this.fingers[4]) toThreeQuat(this.fingers[4], qEuler(22 + grip * 12, -26 + grip * 46, 35));
      return;
    }
    if (show && (this.autoBar || this.clock - this.cutTime < 0.25)) {
      this.reelPhase = repeat(this.reelPhase + dt * 340, 360);
    }
    const basePos =
      lv === 7
        ? v3(0.324, -0.31, 0.713)
        : lv <= 3
          ? v3(0.321, -0.235 + 0.018 * kick, 0.596 + 0.046 * kick)
          : lv === 4
            ? v3(0, -0.455 + 0.015 * kick, 1.28)
            : v3(0, -0.579 + 0.015 * kick, 1.69);
    const scale = lv <= 3 ? 0.32 : lv === 7 ? 0.35 : 0.17;
    setThreePose(
      this.tool,
      vScale(basePos, scale),
      qEuler(lv <= 3 ? -kick * 14 : 0, lv <= 3 ? -kick * 7 : 0, lv <= 3 ? 11 + kick * 5 : 0),
    );
    this.tool.scale.setScalar(scale);
    if (this.rotor) {
      toThreeQuat(
        this.rotor,
        lv === 7
          ? qEuler(0, 0, this.clock * 115)
          : lv === 1
            ? qEuler(0, 0, kick * 48)
            : lv < 4
              ? qEuler(kick * 12, 0, 0)
              : qEuler(this.reelPhase, 0, 0),
      );
    }
  }

  private flutter(): void {
    const show = (this.mode === 'Title' || this.mode === 'Walk') && !this.plot.ready;
    const tBase = this.nowSec();
    const pU: Vec3 = { x: this.camera.position.x, y: this.camera.position.y, z: -this.camera.position.z };
    for (let i = 0; i < this.insects.length; i++) {
      const b = this.insects[i];
      if (b.visible !== show) b.visible = show;
      if (!show) continue;
      const t = tBase + i * 5.62;
      const x = Math.floor((pU.x + 9 - i * 2) / 18) * 18 + i * 2 - 4 + Math.sin(t * 0.67) * 1.5;
      const z = Math.floor((pU.z + 9 - i * 2) / 18) * 18 + i * 2 + 3 + Math.cos(t * 0.82) * 1.15;
      const g = Landscape.ground(x, z);
      setThreePose(
        b,
        vAdd(g, vScale(U, 1.08 + 0.16 * Math.sin(t * 2.13) + 0.075 * Math.sin(t * 4.7))),
        qLookRotation(v3(Math.cos(t * 0.67), 0.13 * Math.cos(t * 2.13), -0.94 * Math.sin(t * 0.82)), U),
      );
      const roll = 19 + 51 * Math.sin(t * 41);
      toThreeQuat(this.wings[i * 2], qEuler(0, 0, -roll));
      toThreeQuat(this.wings[i * 2 + 1], qEuler(0, 0, roll));
    }
  }

  private view(dt = 0.016): void {
    const t = this.nowSec();
    if (this.mode === 'Title') {
      this.camera.fov = 62;
      this.camera.updateProjectionMatrix();
      setThreePose(
        this.camera,
        vAdd(Landscape.ground(4, -10), vScale(U, 1.65)),
        qEuler(4, -1 + Math.sin(0.085 * t) * 3.5, 0),
      );
    } else if (this.mode === 'Shop') {
      this.camera.fov = 62;
      this.camera.updateProjectionMatrix();
      const target = vSub(vAdd(this.counterPos, vScale(U, 1.53)), vScale(X, 2.1));
      setThreePose(this.camera, this.shopEye, qLookRotation(vSub(target, this.shopEye), U));
    } else if (!this.inStory) {
      this.camera.fov = 62;
      this.camera.updateProjectionMatrix();
      const bobY = this.still ? 0 : Math.sin(this.bob) * 0.032;
      setThreePose(this.camera, vAdd(Landscape.feet(this.pos), vScale(U, 1.49 + bobY)), qEuler(this.pitch, this.yaw, 0));
    }

    const focus =
      this.mode === 'Title' || this.inStory || this.mode === 'End'
        ? v3(0, 0, -10)
        : this.mode === 'Shop'
          ? this.counterPos
          : this.pos;
    Landscape.stream(this.worldRoot, focus);
    this.field.draw(focus);
    this.toolView(dt);
    this.flutter();

    this.evening = this.mode === 'Title' ? 0.18 : smoothStep(0, 1, this.plot.stage / 10);
    if (this.inStory) {
      if (!this.playingFilm) this.stageView();
      this.evening = this.storyBeat === 'Proposal' ? 0.95 : this.storyBeat === 'Wedding' ? 0.37 : 0.11;
    } else if (this.mode === 'End') {
      this.evening = 0.9;
    }

    this.skyMesh.position.copy(this.camera.position);
    this.shared.uTime.value = t;
    const camPosU: Vec3 = { x: this.camera.position.x, y: this.camera.position.y, z: -this.camera.position.z };
    this.shared.uCameraPosU.value.set(camPosU.x, camPosU.y, camPosU.z);
    if (Math.abs(this.evening - this.lastEvening) > 0.0001) {
      this.lastEvening = this.evening;
      const sunU = vNorm(v3(0.55, 0.64 - 0.41 * this.evening, 1));
      this.shared.uFlowerSun.value.set(sunU.x, sunU.y, sunU.z);
      this.shared.uEvening.value = this.evening;
    }

    // Update shadow camera centered around focus
    const sunDir = this.shared.uFlowerSun.value;
    const focusThree = unityPosToThree(focus);
    this.shadowCam.position.set(
      focusThree.x + sunDir.x * 75,
      focusThree.y + sunDir.y * 75,
      focusThree.z - sunDir.z * 75,
    );
    this.shadowCam.lookAt(focusThree);
    this.shadowCam.updateMatrixWorld(true);
    this.shadowCam.updateProjectionMatrix();
    this.shared.uShadowMatrix.value.multiplyMatrices(this.shadowCam.projectionMatrix, this.shadowCam.matrixWorldInverse);

    // River reflection camera
    this.riverVisible = Landscape.waterSound(camPosU) > 0 || (Math.abs(camPosU.x) < Landscape.Rim + 15 && camPosU.y < 58 && Math.abs(camPosU.z - Landscape.river(camPosU.x)) < 39.6);
    if (this.mode === 'Title') this.riverVisible = false;
    this.shared.uRiverVisible.value = this.riverVisible ? 1 : 0;
    if (this.riverVisible) {
      const mPosU = v3(camPosU.x, Landscape.Water * 2 - camPosU.y, camPosU.z);
      const fwdT = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
      const upT = new THREE.Vector3(0, 1, 0).applyQuaternion(this.camera.quaternion).normalize();
      const fwdU = vReflect(v3(fwdT.x, fwdT.y, -fwdT.z), U);
      const upU = vScale(vReflect(v3(upT.x, upT.y, -upT.z), U), -1);
      setThreePose(this.mirrorCam, mPosU, qLookRotation(fwdU, upU));
      this.mirrorCam.fov = this.camera.fov;
      this.mirrorCam.aspect = this.camera.aspect;
      this.mirrorCam.updateProjectionMatrix();
    }

    toThreePos(this.pollen, vAdd(Landscape.feet(focus), v3(Math.sin(t * 0.33), 0.26 * Math.sin(t * 0.76), 0)));

    if (!this.inStory) this.bouquet.visible = this.mode === 'End';
    if (this.mode === 'End') {
      this.bouquet.scale.setScalar(1);
      const pThree = new THREE.Vector3(0.49, -0.24, -1.58).applyMatrix4(this.camera.matrixWorld);
      this.bouquet.position.copy(pThree);
      toThreeQuat(this.bouquet, qMul(this.cameraQuatUnity(), qEuler(-12, Math.sin(t) * 6, 9)));
    }
  }

  private cameraQuatUnity(): { x: number; y: number; z: number; w: number } {
    const q = this.camera.quaternion;
    return { x: -q.x, y: -q.y, z: q.z, w: q.w };
  }

  private moveSparks(): void {
    const now = this.nowSec();
    const eyeHandThree = new THREE.Vector3(0.099, -0.08, -0.3).applyMatrix4(this.camera.matrixWorld);
    const eyeHandU: Vec3 = { x: eyeHandThree.x, y: eyeHandThree.y, z: -eyeHandThree.z };
    for (let i = this.flying.length - 1; i >= 0; i--) {
      const p = this.flying[i];
      const t = this.mode !== 'Walk' ? 1 : (now - p.born) * 2.45;
      if (t >= 1) {
        p.mesh.visible = false;
        this.flying.splice(i, 1);
        continue;
      }
      const pos = vAdd(vLerp(p.start, eyeHandU, smoothStep(0, 1, t)), vScale(U, Math.sin(t * PI) * 0.22));
      toThreePos(p.mesh, pos);
      p.mesh.scale.setScalar(0.052 * (1 - t));
    }
  }

  private paint(): void {
    if (this.mode !== 'Walk') return;
    const pinThree = unityPosToThree(vAdd(this.counterPos, vScale(U, 4.6)));
    this.camera.updateMatrixWorld(true);
    const viewDir = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
    const toPin = pinThree.clone().sub(this.camera.position);
    const dist = toPin.dot(viewDir);
    pinThree.project(this.camera);
    const sx = (pinThree.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (1 - (pinThree.y * 0.5 + 0.5)) * window.innerHeight;
    const scale = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    const pinHudX = 800 + (sx - window.innerWidth / 2) / scale;
    const pinHudY = 450 + (sy - window.innerHeight / 2) / scale;
    const visible =
      dist > 1 &&
      dist < 75 &&
      sx > 75 &&
      sx < window.innerWidth - 75 &&
      sy > window.innerHeight * 0.2 &&
      sy < window.innerHeight - 70;

    const d = this.towardFlower;
    this.hud.paintWalk({
      plot: this.plot,
      soldReady: this.soldReady,
      target: this.target,
      fieldTarget: this.field.target,
      showNotice: this.clock < this.noticeUntil,
      lastHaul: this.lastHaul,
      nearShop: this.nearShop,
      priorityRemaining: Math.max(0, this.priorityUntil - this.clock),
      autoBar: this.autoBar,
      twin: this.twin,
      couriers: this.couriers,
      toastText: this.toast,
      showToast: this.nowSec() < this.toastUntil,
      distanceToDaisy: vMag(d),
      bearingText: this.bearing(d),
      hintActive: this.hintUntil > this.clock,
      shopPinVisible: visible,
      shopPinX: pinHudX,
      shopPinY: pinHudY,
    });
  }

  private renderScene(): void {
    if (this.playingFilm) return;
    // Ensure camera matrix is fresh before shadow & mirror passes
    this.camera.updateMatrixWorld(true);

    // 1. Directional shadow map pass (wind-bent meshes only)
    const prevToolVis = this.tool ? this.tool.visible : false;
    if (this.tool) this.tool.visible = false;
    this.scene.overrideMaterial = this.shadowMat;
    this.skyMesh.visible = false;
    this.renderer.setRenderTarget(this.shadowTarget);
    this.renderer.setClearColor(0xffffff, 1);
    this.renderer.clear();
    this.renderer.render(this.scene, this.shadowCam);
    this.scene.overrideMaterial = null;
    this.skyMesh.visible = true;

    // 2. River mirror reflection pass (when near water)
    if (this.riverVisible) {
      this.skyMesh.position.copy(this.mirrorCam.position);
      this.renderer.setRenderTarget(this.waterTarget);
      this.renderer.setClearColor(0x9ac7e9, 1);
      this.renderer.clear();
      this.renderer.render(this.scene, this.mirrorCam);
      this.skyMesh.position.copy(this.camera.position);
    }

    if (this.tool) this.tool.visible = prevToolVis;

    // 3. Main HDR scene -> Bloom -> Neutral Tonemap + Vignette
    this.renderer.setRenderTarget(null);
    this.composer.render();
  }

  private loop(nowMs: number): void {
    this.rafId = requestAnimationFrame((t) => this.loop(t));
    const unscaledDt = Math.min(0.25, Math.max(0, (nowMs - this.lastFrame) / 1000));
    const dt = Math.min(0.075, unscaledDt);
    this.lastFrame = nowMs;

    if (
      this.focused &&
      (this.mode === 'Walk' ||
        this.mode === 'Shop' ||
        (this.inStory && !this.replayEnding && (this.storyBeat !== 'Request' || !this.plot.openingSeen)))
    ) {
      this.plot.elapsed += unscaledDt;
    }

    if (this.inSnow) {
      this.snowUpdate(dt, unscaledDt);
      this.renderScene();
      this.audio.tick(
        unscaledDt,
        this.muted,
        false,
        false,
        false,
        this.plot.stage,
        this.plot.space > 0,
        this.plot.ready,
        this.autoBar,
        this.clock - this.cutTime,
        0,
      );
      this.clearFrameInput();
      return;
    }

    if (this.inStory) {
      this.storyInput(dt);
      this.view(dt);
      this.renderScene();
      this.audio.tick(
        unscaledDt,
        this.muted,
        this.finaleFilm,
        false,
        false,
        this.plot.stage,
        this.plot.space > 0,
        this.plot.ready,
        this.autoBar,
        this.clock - this.cutTime,
        Landscape.waterSound(this.pos),
      );
      this.clearFrameInput();
      return;
    }

    // Global keyboard bindings matching Meadow.cs Update()
    if (this.keysPressed.has('Escape')) {
      if (this.mode === 'Restart' || this.mode === 'Walk') this.setMode('Pause');
      else if (this.mode !== 'Title' && this.mode !== 'End') this.setMode('Walk');
    } else if (this.keysPressed.has('Tab') && (this.mode === 'Shop' || this.mode === 'Walk')) {
      this.setMode(this.mode === 'Shop' ? 'Walk' : 'Shop');
      if (this.mode === 'Walk') this.requestPointerLockSafe();
    } else if (this.keysPressed.has('KeyM') && (this.mode === 'Letters' || this.mode === 'Walk')) {
      this.setMode(this.mode === 'Letters' ? 'Walk' : 'Letters');
    } else if (this.mode === 'Title' && this.keysPressed.has('KeyN')) {
      this.startSnow();
      this.clearFrameInput();
      return;
    } else if (this.mode === 'Shop' && this.keysPressed.has('KeyS')) {
      this.sell();
    } else if (
      this.mode === 'Shop' &&
      (this.keysPressed.has('Digit1') || this.keysPressed.has('Digit2') || this.keysPressed.has('Digit3'))
    ) {
      this.showShelf(this.keysPressed.has('Digit1') ? 0 : this.keysPressed.has('Digit2') ? 1 : 2);
    } else if (this.keysPressed.has('Enter')) {
      if (this.mode === 'Title') this.begin();
      else if (this.mode === 'Pause') {
        this.setMode('Walk');
        this.requestPointerLockSafe();
      } else if (this.mode === 'Shop') {
        this.shopEnter();
      }
    }

    if (this.mode === 'Walk') {
      this.clock += dt;
      this.cool -= dt;
      this.saveIn -= dt;
      this.walkInput(dt);
      if (this.saveIn <= 0) this.save();
    }

    this.view(dt);
    if (this.mode === 'Walk') {
      this.gather(dt);
      this.dispatch();
      this.milestone();
    }
    this.moveSparks();
    this.renderScene();
    this.audio.tick(
      unscaledDt,
      this.muted,
      this.finaleFilm,
      this.mode === 'Walk',
      this.mode === 'Title',
      this.plot.stage,
      this.plot.space > 0,
      this.plot.ready,
      this.autoBar,
      this.clock - this.cutTime,
      Landscape.waterSound(this.pos),
    );
    this.paint();
    this.clearFrameInput();
  }

  private clearFrameInput(): void {
    this.keysPressed.clear();
    this.mouseLeftPressed = false;
    this.mouseRightPressed = false;
    this.mouseDeltaX = 0;
    this.mouseDeltaY = 0;
  }

  private snowGoal(): number {
    if (!this.snowRun) return -1;
    if (this.snowRun.clueCount === 3) return this.snowRun.flower;
    for (let i = 0; i < 3; i++) {
      if (!this.snowRun.found[i]) return this.snowRun.clues[i];
    }
    return -1;
  }

  private exposed(i: number): boolean {
    return i >= 0 && !!this.snowRun && this.snowRun.depth[i] <= 0.04;
  }

  private snowCenter(tile: number): Vec3 {
    return v3(((tile % SnowRun.Side) - 5) * SNOW_SPACING, SNOW_HEIGHT, (Math.trunc(tile / SnowRun.Side) - 5) * SNOW_SPACING);
  }

  private startSnow(): void {
    this.audio.unlock();
    if (!this.inSnow) {
      this.save();
      this.valleyPos = { ...this.pos };
      this.valleyYaw = this.yaw;
      this.valleyPitch = this.pitch;
    }
    this.snowRun = new SnowRun(Date.now() & 0x7fffffff);
    this.digging = -1;
    this.winterMessageUntil = 0;
    this.closingSnow = true;
    if (!this.snowRoot) this.buildSnow();
    this.snowRoot!.visible = true;
    this.worldRoot.visible = false;
    for (let i = 0; i < 3; i++) {
      toThreePos(this.snowLetters[i], vAdd(this.snowCenter(this.snowRun.clues[i]), vScale(U, 0.1)));
    }
    if (this.snowFlower) toThreePos(this.snowFlower, vAdd(this.snowCenter(this.snowRun.flower), vScale(U, 0.08)));
    if (this.snowMarker) toThreePos(this.snowMarker, this.snowCenter(this.snowRun.flower));
    if (this.tool) this.tool.visible = false;
    for (const d of this.drones) d.visible = false;
    for (const b of this.insects) b.visible = false;
    this.bouquet.visible = false;
    this.pos = v3(0, SNOW_HEIGHT, -17);
    this.yaw = 0;
    this.pitch = 20;
    this.pollen.visible = false;
    this.setMode('Snow');
    this.snowView();
    this.requestPointerLockSafe();
  }

  private leaveSnow(): void {
    if (this.snowRoot) this.snowRoot.visible = false;
    this.worldRoot.visible = true;
    this.pollen.visible = true;
    this.pos = { ...this.valleyPos };
    this.yaw = this.valleyYaw;
    this.pitch = this.valleyPitch;
    this.setMode('Title');
    this.view();
  }

  private buildSnow(): void {
    this.snowRoot = new THREE.Group();
    this.snowRoot.name = 'Snow Surprise clearing';
    this.scene.add(this.snowRoot);

    const baseMesh = new Batch();
    baseMesh.quad(v3(-22, 0, -22), v3(-22, 0, 22), v3(22, 0, 22), v3(22, 0, -22), colHex(0x375963), colHex(0x67918f));
    const ground = baseMesh.bake('Frozen garden', this.mat, this.snowRoot, true, this.shadowMat);
    toThreePos(ground, vScale(U, SNOW_HEIGHT));

    const capLo = colHex(0xd4e5f1);
    const capHi = colHex(0xf2f5ff);
    const sideLo = colHex(0x7098b9);
    const sideHi = colHex(0xdbecfa);
    for (let i = 0; i < SnowRun.Count; i++) {
      const b = new Batch();
      b.quad(v3(-1.49, 0, -1.49), v3(-1.49, 0, 1.49), v3(1.49, 0, 1.49), v3(1.49, 0, -1.49), capLo, capHi);
      for (let side = 0; side < 4; side++) {
        const q = qEuler(0, side * 90, 0);
        const a = qRotateVec(q, v3(-1.49, 0, -1.49));
        const c = qRotateVec(q, v3(1.49, 0, -1.49));
        b.quad(vSub(a, U), vSub(c, U), c, a, sideLo, sideHi);
      }
      this.snowCaps.push(b.bake(`Snow patch ${i}`, this.mat, this.snowRoot, false));
    }

    const trees = new Batch();
    for (let i = 0; i < 44; i++) {
      const a = (i * PI * 2) / 44;
      const p = vScale(rad(a), 24 + 3 * Math.sin(i * 3));
      trees.tube(p, vAdd(p, vScale(U, 4)), 0.23, 0.13, colHex(0x394f58), colHex(0x536d70));
      for (let j = 0; j < 3; j++) {
        trees.cap(vAdd(p, vScale(U, 1 + j)), 2 - j * 0.4, 3 - j * 0.3, colHex(0x44666b), colHex(0xe5eff4), 9);
      }
    }
    const pineMesh = trees.bake('Snow pines', this.mat, this.snowRoot, true, this.shadowMat);
    toThreePos(pineMesh, vScale(U, SNOW_HEIGHT));

    const milkCol = colHex(0xfff8e8);
    const goldCol = colHex(0xffcf74);
    for (let i = 0; i < 3; i++) {
      const b = new Batch();
      const l = vScale(X, 0.38);
      const v = vScale(Z, 0.265);
      b.quad(vSub(vScale(l, -1), v), vAdd(vScale(l, -1), v), vAdd(l, v), vSub(l, v), colHex(0xebd3aa), milkCol, 0, 0, 0.28);
      b.tri(vAdd(vScale(l, -1), v), vAdd(l, v), vScale(Z, -0.06), milkCol, colHex(0xd8ab70), 0, 0, 0.26);
      b.cap(vScale(U, 0.022), 0.082, 0.048, colHex(0x9a2135), colHex(0xee444f), 12, 0, 0.12);
      this.snowLetters.push(b.bake(`Buried letter ${i + 1}`, this.mat, this.snowRoot, true, this.shadowMat));
    }

    const flower = new Batch();
    flower.bloom(v3(), vScale(U, 0.45), 0, 0.32, 0, false, true);
    this.snowFlower = flower.bake("Mira's winter daisy", this.mat, this.snowRoot, true, this.shadowMat);

    const marker = new Batch();
    marker.tube(vScale(U, 0.04), vScale(U, 0.06), 1.4, 1.4, goldCol, goldCol, 24, 0, 0, 1);
    this.snowMarker = marker.bake('Final search patch', this.mat, this.snowRoot, false);

    const edge = new Batch();
    for (let side = 0; side < 4; side++) {
      const q = qEuler(0, side * 90, 0);
      const a = qRotateVec(q, v3(-1.41, 0, -1.41));
      const end = qRotateVec(q, v3(1.41, 0, -1.41));
      const gap = qRotateVec(q, vScale(Z, 0.043));
      edge.quad(a, end, vAdd(end, gap), vAdd(a, gap), goldCol, milkCol, 0, 0, 1);
    }
    this.snowyCursor = edge.bake('Dig outline', this.mat, this.snowRoot, false);

    const flakes = new Batch();
    const rng = new SeededRandom(2048);
    for (let i = 0; i < 500; i++) {
      const p = v3(rng.next01() * 42 - 21, rng.next01() * 12, rng.next01() * 42 - 21);
      flakes.tri(vSub(p, vScale(X, 0.025)), vAdd(p, vScale(X, 0.025)), vAdd(p, vScale(U, 0.07)), milkCol, milkCol, 0, 0, 1);
    }
    this.snowflakes = flakes.bake('Falling snow', this.mat, this.snowRoot, false);
  }

  private refreshHunt(): void {
    if (!this.snowRun) return;
    let nearest = 5.55;
    this.snowAim = -1;
    const eyePosU: Vec3 = { x: this.camera.position.x, y: this.camera.position.y, z: -this.camera.position.z };
    const fwdT = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
    const rayU: Vec3 = { x: fwdT.x, y: fwdT.y, z: -fwdT.z };
    if (rayU.y >= -0.02) return;
    for (let k = 0; k < SnowRun.Count; k++) {
      const surface = SNOW_HEIGHT + (this.exposed(k) ? 0.03 : 0.015 + 0.65 * this.snowRun.depth[k]);
      const d = (surface - eyePosU.y) / rayU.y;
      if (d > nearest || d < 0) continue;
      const pt = vAdd(eyePosU, vScale(rayU, d));
      const centre = this.snowCenter(k);
      if (Math.abs(pt.x - centre.x) > 1.5 || Math.abs(pt.z - centre.z) > 1.5) continue;
      nearest = d;
      this.snowAim = k;
    }
    if (this.digging >= 0) {
      const d = (SNOW_HEIGHT + 0.665 - eyePosU.y) / rayU.y;
      const q = vSub(vAdd(eyePosU, vScale(rayU, d)), this.snowCenter(this.digging));
      if (Math.abs(q.x) < 1.55 && Math.abs(q.z) < 1.55 && vSqrMag(q) < 6) {
        this.snowAim = this.digging;
      } else {
        this.digging = -1;
      }
    }
  }

  private snowUpdate(dt: number, unscaledDt: number): void {
    if (!this.snowRun) return;
    if (this.keysPressed.has('Escape')) {
      if (this.mode === 'Snow') this.setMode('SnowPause');
      else if (this.mode === 'SnowPause') {
        this.setMode('Snow');
        this.requestPointerLockSafe();
      }
    }
    if (this.mode === 'Snow') {
      this.snowRun.tick(unscaledDt);
      if (this.snowRun.finished) {
        this.setMode('SnowEnd');
        this.snowView();
        return;
      }
      const arrowX = (this.keys.has('ArrowRight') ? 1 : 0) - (this.keys.has('ArrowLeft') ? 1 : 0);
      const arrowY = (this.keys.has('ArrowUp') ? 1 : 0) - (this.keys.has('ArrowDown') ? 1 : 0);
      const mdx = this.mouseDeltaX + dt * 800 * arrowX;
      const mdy = this.mouseDeltaY + dt * 800 * arrowY;
      this.yaw += clamp(mdx, -280, 280) * 0.104;
      this.pitch = clamp(this.pitch - clamp(mdy, -240, 240) * 0.104, -65, 80);

      const mx = (this.keys.has('KeyD') ? 1 : 0) - (this.keys.has('KeyA') ? 1 : 0);
      const mz = (this.keys.has('KeyW') ? 1 : 0) - (this.keys.has('KeyS') ? 1 : 0);
      const move = vClampMag(v3(mx, 0, mz), 1);
      const shift = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
      const spd = (shift ? 6 : 3.6) * (this.snowRun.blizzard ? 0.75 : 1);
      this.pos = vAdd(this.pos, qRotateVec(qEuler(0, this.yaw, 0), vScale(move, dt * spd)));
      this.pos.x = clamp(this.pos.x, -17, 17);
      this.pos.z = clamp(this.pos.z, -17, 17);

      const hold = this.keys.has('KeyE') || this.mouseLeftHeld;
      const tap = this.keysPressed.has('KeyE') || this.mouseLeftPressed;
      if (!hold) this.closingSnow = false;
      this.snowView();

      if (!this.closingSnow && tap && this.exposed(this.snowAim)) {
        const found = this.snowRun.inspect(this.snowAim);
        if (found === 4) {
          this.recordWin(true);
          this.audio.chord(this.muted);
          this.setMode('SnowEnd');
          this.snowView();
          return;
        } else if (found > 0) {
          this.audio.pluck(found, false, 0, this.muted);
          this.winterMessageUntil = this.snowRun.elapsed + 3;
          this.winterMessage =
            found === 1
              ? `Letter I   /   Row ${Math.trunc(this.snowRun.flower / 11) + 1}`
              : found === 2
                ? `Letter II   /   Column ${(this.snowRun.flower % 11) + 1}`
                : 'Letter III   /   One pink petal';
        }
      }
      if (!this.closingSnow && hold && this.mode === 'Snow' && this.snowAim >= 0) {
        if (!this.exposed(this.snowAim)) {
          this.digging = this.snowAim;
          this.snowRun.clear(this.snowAim, dt);
          if (this.exposed(this.snowAim)) this.audio.pluck(2, false, 0, this.muted);
        }
      }
      if (!hold && this.digging >= 0 && !this.exposed(this.digging)) this.digging = -1;
    }
    this.snowView();
    if (this.mode === 'Snow') {
      const goal = this.snowGoal();
      const delta = vSub(this.snowCenter(goal), this.pos);
      const flat = v3(delta.x, 0, delta.z);
      const angle = deltaAngle(this.yaw, MeadowGame.heading(flat));
      this.hud.paintSnow({
        snowRun: this.snowRun,
        snowAim: this.snowAim,
        goal,
        angleDeg: angle,
        distance: vMag(flat),
        bearingText: this.bearing(flat),
        winterMessage: this.winterMessage,
        showMessage: this.winterMessageUntil > this.snowRun.elapsed,
      });
    }
  }

  private snowView(): void {
    if (!this.snowRun) return;
    this.camera.fov = 62;
    this.camera.updateProjectionMatrix();
    setThreePose(this.camera, vAdd(this.pos, vScale(U, 1.9)), qEuler(this.pitch, this.yaw, 0));
    this.skyMesh.position.copy(this.camera.position);
    this.evening = 0.05;
    this.shared.uEvening.value = this.evening;
    const sunU = vNorm(v3(0.55, 0.64 - 0.41 * this.evening, 1));
    this.shared.uFlowerSun.value.set(sunU.x, sunU.y, sunU.z);
    this.shared.uTime.value = this.nowSec();
    this.shared.uCameraPosU.value.set(this.camera.position.x, this.camera.position.y, -this.camera.position.z);
    this.shared.uRiverVisible.value = 0;
    this.riverVisible = false;

    const focusThree = unityPosToThree(v3(0, SNOW_HEIGHT, 0));
    this.shadowCam.position.set(focusThree.x + sunU.x * 75, focusThree.y + sunU.y * 75, focusThree.z - sunU.z * 75);
    this.shadowCam.lookAt(focusThree);
    this.shadowCam.updateMatrixWorld(true);
    this.shadowCam.updateProjectionMatrix();
    this.shared.uShadowMatrix.value.multiplyMatrices(this.shadowCam.projectionMatrix, this.shadowCam.matrixWorldInverse);

    this.refreshHunt();
    if (this.snowyCursor) {
      this.snowyCursor.visible = this.snowAim >= 0 && this.mode === 'Snow';
      if (this.snowAim >= 0) {
        toThreePos(
          this.snowyCursor,
          vAdd(this.snowCenter(this.snowAim), vScale(U, this.exposed(this.snowAim) ? 0.04 : 0.04 + this.snowRun.depth[this.snowAim] * 0.65)),
        );
      }
    }
    for (let i = 0; i < SnowRun.Count; i++) {
      const cap = this.snowCaps[i];
      if (!cap) continue;
      toThreePos(cap, vAdd(this.snowCenter(i), vScale(U, 0.015 + this.snowRun.depth[i] * 0.65)));
      cap.visible = this.snowRun.depth[i] > 0.04;
    }
    for (let i = 0; i < 3; i++) {
      if (this.snowLetters[i]) this.snowLetters[i].visible = !this.snowRun.found[i] && this.exposed(this.snowRun.clues[i]);
    }
    if (this.snowFlower) this.snowFlower.visible = this.exposed(this.snowRun.flower) || this.snowRun.won;
    if (this.snowMarker) {
      toThreePos(
        this.snowMarker,
        vAdd(this.snowCenter(this.snowRun.flower), vScale(U, this.exposed(this.snowRun.flower) ? 0 : 0.65 * this.snowRun.depth[this.snowRun.flower])),
      );
      this.snowMarker.visible = this.snowRun.clueCount === 3 && !this.snowRun.won;
    }
    if (this.snowflakes) {
      const drop = (this.snowRun.elapsed * (this.snowRun.blizzard ? 4 : 1.5)) % 4;
      toThreePos(this.snowflakes, v3(Math.sin(this.snowRun.elapsed * 0.7) * 2, SNOW_HEIGHT + 3 - drop, 0));
    }
  }

  destroy(): void {
    cancelAnimationFrame(this.rafId);
    this.save();
    this.releaseFilm();
    this.renderer.dispose();
  }
}
