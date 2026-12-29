import { PI, clamp01, colHex, colLerp, formatNum } from './math';
import { Plot } from './plot';
import { PromiseField } from './promiseField';
import { SnowRun } from './snowRun';

export type GameMode =
  | 'Title'
  | 'Walk'
  | 'Shop'
  | 'Pause'
  | 'Letters'
  | 'End'
  | 'Restart'
  | 'Story'
  | 'Snow'
  | 'SnowPause'
  | 'SnowEnd';
export type SceneBeat = 'Request' | 'Proposal' | 'Wedding';

export interface KeepsakeRecords {
  valleys: number;
  winters: number;
  fastestValley: number;
  fastestSnow: number;
}

export interface HudCallbacks {
  onBegin(): void;
  onSetMode(mode: GameMode): void;
  onMainMenu(): void;
  onToggleMute(): void;
  onToggleBob(): void;
  onQuit(): void;
  onResetPlot(): void;
  onReplayOpening(): void;
  onReplayEnding(fromTitle: boolean): void;
  onStartSnow(): void;
  onLeaveSnow(): void;
  onShopTab(tab: number): void;
  onSelectTool(idx: number): void;
  onSell(): void;
  onBuy(): void;
  onFit(idx: number): void;
  onAdvanceStory(): void;
  onSkipStory(): void;
}

export interface WalkHudState {
  plot: Plot;
  soldReady: number;
  target: number;
  fieldTarget: number;
  showNotice: boolean;
  lastHaul: number;
  nearShop: boolean;
  priorityRemaining: number;
  autoBar: boolean;
  twin: boolean;
  couriers: boolean;
  toastText: string;
  showToast: boolean;
  distanceToDaisy: number;
  bearingText: string;
  hintActive: boolean;
  shopPinVisible: boolean;
  shopPinX: number;
  shopPinY: number;
}

export interface SnowHudState {
  snowRun: SnowRun;
  snowAim: number;
  goal: number;
  angleDeg: number;
  distance: number;
  bearingText: string;
  winterMessage: string;
  showMessage: boolean;
}

export interface MapSurveyData {
  pixels: Uint8ClampedArray;
  playerX: number;
  playerZ: number;
  daisyX: number;
  daisyZ: number;
  ready: boolean;
}

export function timeCode(sec: number): string {
  const s = Math.max(0, Math.trunc(sec));
  if (s >= 3600) {
    return `${Math.trunc(s / 3600)}h ${String(Math.trunc((s / 60) % 60)).padStart(2, '0')}m ${String(s % 60).padStart(2, '0')}s`;
  }
  return `${Math.trunc(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

const MILK = '#fff8e8';
const GOLD = '#ffcf74';
const DARK = '#132b29';
const GLASS = 'rgba(6, 19, 19, 0.83)';
const ICE = 'rgba(12, 34, 46, 0.935)';
const PINE = '#102e2a';
const SPRUCE = '#20473e';
const MINT = '#b8d3bc';
const HONEY = '#e8b966';
const IVORY = '#ffe6bd';

function hex(c: number): string {
  return '#' + c.toString(16).padStart(6, '0');
}

// Exact 1600x900 CanvasScaler (Expand) UI matching Interface.cs, Market.cs, Keepsake.cs, Story.cs, and SnowSurprise.cs v1.0.0
export class MeadowHud {
  private stage: HTMLElement;
  private cb: HudCallbacks;

  private tallyEl: HTMLElement | null = null;
  private toolsEl: HTMLElement | null = null;
  private progressEl: HTMLElement | null = null;
  private routeLabelEl: HTMLElement | null = null;
  private actionEl: HTMLElement | null = null;
  private directionEl: HTMLElement | null = null;
  private noteEl: HTMLElement | null = null;
  private shopPinEl: HTMLElement | null = null;

  private chapterEl: HTMLElement | null = null;
  private speakerEl: HTMLElement | null = null;
  private captionEl: HTMLElement | null = null;
  private continueHintEl: HTMLElement | null = null;
  private curtainEl: HTMLElement | null = null;
  private ringPromptEl: HTMLElement | null = null;

  private snowVeilEl: HTMLElement | null = null;
  private snowTimeEl: HTMLElement | null = null;
  private snowStatusEl: HTMLElement | null = null;
  private snowWeatherEl: HTMLElement | null = null;
  private compassNeedleEl: HTMLElement | null = null;
  private snowJournalEl: HTMLElement | null = null;
  private digFillEl: HTMLElement | null = null;
  private snowPromptEl: HTMLElement | null = null;

  constructor(stage: HTMLElement, cb: HudCallbacks) {
    this.stage = stage;
    this.cb = cb;
    this.handleResize();
    window.addEventListener('resize', () => this.handleResize());
  }

  private handleResize(): void {
    const scale = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    this.stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
  }

  private node(x: number, y: number, w: number, h: number, parent: HTMLElement = this.stage): HTMLDivElement {
    const el = document.createElement('div');
    el.className = 'hud-node';
    el.style.position = 'absolute';
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.width = `${w}px`;
    el.style.height = `${h}px`;
    el.style.boxSizing = 'border-box';
    parent.appendChild(el);
    return el;
  }

  private box(x: number, y: number, w: number, h: number, color: string): HTMLDivElement {
    const el = this.node(x, y, w, h);
    el.style.background = color;
    return el;
  }

  private label(
    content: string,
    x: number,
    y: number,
    w: number,
    h: number,
    size: number,
    color: string,
    title = false,
    centered = false,
    bold = false,
    italic = false,
    outlined = false,
  ): HTMLDivElement {
    const el = this.node(x, y, w, h);
    el.className = `hud-node hud-text ${title ? 'hud-serif' : 'hud-sans'}${outlined ? ' hud-outline' : ''}`;
    el.style.fontSize = `${size}px`;
    el.style.color = color;
    el.style.display = 'flex';
    el.style.alignItems = 'center';
    el.style.justifyContent = centered ? 'center' : 'flex-start';
    el.style.textAlign = centered ? 'center' : 'left';
    el.style.fontWeight = bold ? '700' : '400';
    el.style.fontStyle = italic ? 'italic' : 'normal';
    el.style.whiteSpace = 'pre-wrap';
    el.textContent = content;
    return el;
  }

  private ink(
    content: string,
    x: number,
    y: number,
    w: number,
    h: number,
    size: number,
    color: string,
    title = false,
    centered = false,
    bold = false,
  ): HTMLDivElement {
    const el = this.label(content, x, y, w, h, size, color, title, centered, bold);
    el.style.overflow = 'hidden';
    el.style.lineHeight = '1.12';
    return el;
  }

  private inlay(x: number, y: number, w: number, h: number, fill: string, line: string, n = 1): void {
    this.box(x, y, w, h, line);
    this.box(x + n, y + n, w - 2 * n, h - 2 * n, fill);
  }

  private gem(x: number, y: number, r: number, tint: string, angle = 45): void {
    const el = this.box(x - r / 2, y - r / 2, r, r, tint);
    el.style.transformOrigin = 'center center';
    el.style.transform = `rotate(${angle}deg)`;
  }

  private sprig(x: number, y: number, flip: number): void {
    for (let a = 0; a < 2; a++) {
      const cx = x + flip * (20 + a * 43);
      const cy = y + 4 * a;
      const stem = this.box(cx - 22.5, cy - 1, 45, 2, HONEY);
      stem.style.transformOrigin = 'center center';
      stem.style.transform = `rotate(${-(a === 0 ? 9 : -18) * flip}deg)`;
    }
    for (let i = 0; i < 4; i++) {
      for (let j = -1; j <= 1; j += 2) {
        const cx = x + flip * (i * 19 + 13);
        const cy = y + 8 * j + (i === 3 ? 4 : 0);
        const leaf = this.box(cx - 7.5, cy - 3, 15, 6, i === 3 ? HONEY : MINT);
        leaf.style.transformOrigin = 'center center';
        leaf.style.transform = `rotate(${j * 37 * flip}deg)`;
      }
    }
    this.gem(x + flip * 87, y + 8, 7, HONEY);
  }

  private blossom(x: number, y: number, r: number): void {
    for (let j = 0; j < 9; j++) {
      const a = (j * 2 * PI) / 9;
      const px = x + Math.sin(a) * r * 0.64;
      const py = y - Math.cos(a) * r * 0.64;
      const pw = 0.37 * r;
      const ph = r * 0.79;
      const petal = this.box(px - pw / 2, py - ph / 2, pw, ph, j === 2 ? '#ee9083' : MILK);
      petal.style.transformOrigin = 'center center';
      petal.style.transform = `rotate(${j * 40}deg)`;
    }
    this.gem(x, y, 0.54 * r, HONEY);
  }

  private mark(x: number, y: number): void {
    for (let j = 0; j < 8; j++) {
      const w = 5;
      const h = 18;
      const el = this.box(x - w / 2, y - h * 1.28, w, h, GOLD);
      el.style.transformOrigin = `${w / 2}px ${h * 1.28}px`;
      el.style.transform = `rotate(${-45 * j}deg)`;
    }
  }

  private printArt(i: number, x: number, y: number, size: number): void {
    const col = i % 3;
    const row = Math.trunc(i / 3);
    const wrap = this.node(x, y, size, size);
    wrap.style.overflow = 'hidden';
    const img = document.createElement('img');
    img.src = './HarvestIllustrations.png';
    img.alt = '';
    img.draggable = false;
    img.style.position = 'absolute';
    img.style.width = '301%';
    img.style.height = '301%';
    img.style.left = `${-col * 100.5 - 0.16}%`;
    img.style.top = `${-row * 100.5 - 0.16}%`;
    img.style.maxWidth = 'none';
    img.style.pointerEvents = 'none';
    wrap.appendChild(img);
  }

  private button(caption: string, y: number, onClick: () => void, hot = false, w = 356, x = 116): void {
    const btn = this.box(x, y, w, 60, hot ? GOLD : 'rgba(41, 64, 59, 0.9)');
    btn.className = 'hud-interactive hud-btn';
    btn.style.pointerEvents = 'auto';
    btn.style.cursor = 'pointer';
    btn.setAttribute('role', 'button');
    btn.setAttribute('aria-label', caption);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      onClick();
    });
    this.box(x, y, 3, 60, GOLD);
    this.label(caption, x + 20, y, w - 70, 60, 22, hot ? DARK : MILK, false, false, true);
    this.label('>', x + w - 47, y - 3, 34, 60, 34, hot ? DARK : GOLD, true, true);
  }

  private tap(title: string, x: number, y: number, w: number, h: number, onClick: () => void): void {
    const el = this.node(x, y, w, h);
    el.className = 'hud-interactive shop-tap';
    el.style.pointerEvents = 'auto';
    el.style.cursor = 'pointer';
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', title);
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      onClick();
    });
  }

  private trade(label: string, x: number, y: number, width: number, active: boolean, onClick?: () => void): void {
    this.inlay(x, y, width, 53, active ? HONEY : SPRUCE, active ? IVORY : hex(0x477263), 1.5);
    this.ink(label, x + 8, y, width - 16, 52, 21, active ? PINE : MINT, false, true, true);
    if (active && onClick) this.tap(label, x, y, width, 53, onClick);
  }

  rebuild(
    mode: GameMode,
    plot: Plot,
    hasSave: boolean,
    muted: boolean,
    still: boolean,
    shopTab: number,
    selectedTool: number,
    receipt: string,
    playingFilm: boolean,
    finaleFilm: boolean,
    waitingForAnswer: boolean,
    records: KeepsakeRecords,
    titleWarning: string,
    snowRun: SnowRun | null,
    mapSurvey: MapSurveyData | null,
  ): void {
    this.stage.innerHTML = '';
    this.tallyEl = this.toolsEl = this.progressEl = this.routeLabelEl = null;
    this.actionEl = this.directionEl = this.noteEl = this.shopPinEl = null;
    this.chapterEl = this.speakerEl = this.captionEl = this.continueHintEl = null;
    this.curtainEl = this.ringPromptEl = null;
    this.snowVeilEl = this.snowTimeEl = this.snowStatusEl = this.snowWeatherEl = null;
    this.compassNeedleEl = this.snowJournalEl = this.digFillEl = this.snowPromptEl = null;

    if (mode === 'Snow' || mode === 'SnowPause' || mode === 'SnowEnd') {
      this.renderSnowOverlay(mode, snowRun!, records);
      return;
    }

    if (mode === 'Story') {
      if (playingFilm) {
        if (finaleFilm) {
          this.ringPromptEl = this.label(
            '[ E ]   Ask Mira to marry you',
            440,
            772,
            720,
            76,
            32,
            MILK,
            true,
            true,
            false,
            false,
            true,
          );
          this.ringPromptEl.style.display = waitingForAnswer ? 'flex' : 'none';
          this.tap('Ask Mira to marry you', 440, 772, 720, 76, () => this.cb.onAdvanceStory());
        }
        const skip = this.label('Esc   Skip', 1403, 23, 165, 38, 17, MILK, false, true, false, false, true);
        skip.style.pointerEvents = 'auto';
        skip.style.cursor = 'pointer';
        skip.addEventListener('click', (e) => {
          e.stopPropagation();
          this.cb.onSkipStory();
        });
        return;
      }
      this.box(-1600, -1700, 4800, 1770, '#05090c');
      this.box(-1600, 740, 4800, 1950, 'rgba(5, 10, 11, 0.97)');
      this.box(670, 740, 260, 2, GOLD);
      this.chapterEl = this.label('', 60, 10, 1140, 48, 19, GOLD);
      const skip = this.label('ESC    Skip scene', 1310, 10, 260, 48, 19, MILK, false, true);
      skip.style.pointerEvents = 'auto';
      skip.style.cursor = 'pointer';
      skip.addEventListener('click', (e) => {
        e.stopPropagation();
        this.cb.onSkipStory();
      });
      this.speakerEl = this.label('', 250, 747, 1100, 38, 20, GOLD, false, true);
      this.captionEl = this.label('', 80, 780, 1440, 64, 31, MILK, true, true);
      this.continueHintEl = this.label('', 220, 847, 1160, 38, 18, GOLD, false, true);
      this.curtainEl = this.box(-1600, -1700, 4800, 4400, 'rgba(0,0,0,0)');
      const adv = this.node(-1600, 70, 4800, 830);
      adv.className = 'hud-interactive';
      adv.addEventListener('click', (e) => {
        e.stopPropagation();
        this.cb.onAdvanceStory();
      });
      return;
    }

    if (mode === 'Walk') {
      this.box(42, 38, 420, 96, GLASS);
      this.mark(80, 80);
      this.tallyEl = this.ink('', 119, 46, 328, 42, 26, MILK, true);
      this.toolsEl = this.label('', 119, 86, 335, 34, 18, GOLD);
      this.progressEl = this.box(42, 131, 0, 3, GOLD);
      this.box(495, 38, 610, 52, GLASS);
      this.routeLabelEl = this.ink('', 498, 38, 604, 52, 23, MILK, true, true);
      this.box(1138, 38, 420, 52, GLASS);
      this.label('Tab   Flower shop      M   Map      Esc   Pause', 1138, 38, 420, 52, 18, MILK, false, true);
      this.box(797, 447, 6, 6, MILK);
      this.actionEl = this.label('', 486, 475, 628, 48, 21, MILK, false, true, false, false, true);
      this.box(357, 756, 886, 101, 'rgba(5, 17, 14, 0.83)');
      this.directionEl = this.label('', 364, 764, 872, 42, 23, GOLD, false, true);
      this.noteEl = this.label('', 364, 807, 872, 35, 19, MILK, false, true);
      this.shopPinEl = this.label('FLOWER SHOP', 0, 0, 174, 36, 16, MILK, false, true, false, false, true);
      this.shopPinEl.style.display = 'none';
      return;
    }

    if (mode === 'Shop') {
      this.renderMarket(plot, shopTab, selectedTool, receipt);
      return;
    }

    this.box(-1100, -1000, 1100, 3000, 'rgba(3, 12, 11, 0.95)');
    const grad = this.box(0, -1000, mode === 'Title' ? 1320 : 1510, 3000, 'transparent');
    grad.style.background = 'linear-gradient(to right, rgba(3, 12, 11, 0.97) 0%, rgba(3, 12, 11, 0) 100%)';

    if (mode === 'Title') {
      this.box(0, -1000, 460, 3000, 'rgba(4, 18, 14, 0.38)');
      const g2 = this.box(460, -1000, 330, 3000, 'transparent');
      g2.style.background = 'linear-gradient(to right, rgba(4, 18, 14, 0.38) 0%, rgba(4, 18, 14, 0) 100%)';
      this.box(62, 52, 1, 795, HONEY);
      this.gem(62, 52, 11, HONEY);
      this.gem(62, 847, 11, HONEY);
      this.blossom(132, 101, 25);
      this.sprig(542, 102, 1);
    } else {
      this.mark(138, 102);
    }

    this.box(183, 101, 55, 2, GOLD);
    this.label(
      mode === 'Title' ? 'P R O M I S E    V A L L E Y' : 'J U S T   O N E   F L O W E R',
      259,
      80,
      520,
      45,
      16,
      GOLD,
    );

    if (mode === 'Title') {
      this.label('Just One', 110, 177, 700, 129, 115, MILK, true);
      this.label('Flower', 103, 281, 720, 167, 149, GOLD, true, false, false, true);
      this.label('Ten million flowers. She asked for one.', 118, 468, 650, 58, 28, IVORY, true);
      this.button(hasSave ? 'Continue' : 'Begin', 580, () => this.cb.onBegin(), true);
      this.button('Snow Surprise    [N]', 654, () => this.cb.onStartSnow(), false);
      this.button(muted ? 'Sound off' : 'Sound on', 728, () => this.cb.onToggleMute(), false, 230);
      this.button('Quit', 728, () => this.cb.onQuit(), false, 170, 360);
      this.ink('v1.0.0', 126, 805, 156, 34, 17, MINT);
      // TitleExtras() from Keepsake.cs
      const run = hasSave
        ? `${Plot.Gear[plot.stage]}    /    ${formatNum(plot.valleyPicked)} picked`
        : 'A story about a promise made by the river';
      this.label(run, 118, 523, 750, 38, 20, MINT);
      if (records.valleys > 0) {
        this.button('Replay wedding', 580, () => this.cb.onReplayEnding(true), false, 256, 490);
        this.label(`Valley best    ${timeCode(records.fastestValley)}`, 490, 638, 420, 55, 20, IVORY);
      }
      if (records.winters > 0) {
        this.label(`Winter best    ${timeCode(records.fastestSnow)}`, 490, 684, 420, 50, 20, IVORY);
      }
      if (titleWarning) {
        this.label(titleWarning, 326, 802, 960, 39, 18, IVORY);
      }
      return;
    }

    const head =
      mode === 'Pause'
        ? 'Take a breath'
        : mode === 'End'
          ? 'For you.'
          : mode === 'Restart'
            ? 'Start again?'
            : 'Her messages';
    this.label(head, 110, 168, 770, 108, 81, MILK, true);

    if (mode === 'Pause') {
      this.label(
        'WASD   Move      Shift   Run      E   Pick      Q   Progress\nTab   Shop      M   Map and note      Esc   Resume',
        116,
        296,
        715,
        85,
        22,
        MILK,
      );
      this.button('Resume', 420, () => this.cb.onSetMode('Walk'), true);
      this.button(muted ? 'Sound off' : 'Sound on', 495, () => this.cb.onToggleMute());
      this.button(still ? 'Head bob off' : 'Head bob on', 570, () => this.cb.onToggleBob());
      this.button('New game', 645, () => this.cb.onSetMode('Restart'));
      this.button('Save and quit', 720, () => this.cb.onQuit());
      this.button('Save and return to title', 720, () => this.cb.onMainMenu(), false, 333, 493);
      if (titleWarning) this.label(titleWarning, 116, 802, 900, 50, 21, GOLD);
    } else if (mode === 'Letters') {
      this.label('M I R A     /     T H E   P R E S S E D   D A I S Y', 116, 308, 700, 45, 19, GOLD);
      const miraMsg = this.label(
        'It had one pink petal. The others were white.\nI saved a page for the next one.',
        116,
        362,
        726,
        92,
        28,
        MILK,
        true,
      );
      miraMsg.style.alignItems = 'flex-start';
      this.label(
        'Clear the valley, then press G to find her daisy. Pick it by hand.',
        116,
        518,
        672,
        74,
        21,
        GOLD,
      );
      this.button('Replay opening', 612, () => this.cb.onReplayOpening());
      this.button('Return to field', 687, () => this.cb.onSetMode('Walk'), true);
      if (mapSurvey) this.renderMapPage(plot, mapSurvey);
    } else if (mode === 'End') {
      this.label(
        `${formatNum(plot.valleyPicked + 1)} flowers picked    /    ${timeCode(Math.max(1, Math.ceil(plot.elapsed)))}`,
        116,
        308,
        700,
        66,
        23,
        GOLD,
      );
      this.label('I only asked for one.', 116, 417, 675, 66, 42, MILK, true);
      this.label('Mira pressed the daisy beside the first one.', 116, 498, 710, 76, 28, MILK, true);
      this.button('Replay the ending', 614, () => this.cb.onReplayEnding(false));
      this.button('Play again', 689, () => this.cb.onResetPlot(), true);
      // RunReport() from Keepsake.cs
      const profile = `Best time    ${timeCode(records.fastestValley)}     /     ${records.valleys} completed`;
      this.label(profile, 117, 371, 758, 40, 21, IVORY);
      this.button('Title screen', 762, () => this.cb.onMainMenu(), false, 204, 116);
      this.button('Quit', 762, () => this.cb.onQuit(), false, 139, 333);
    } else {
      this.label('This replaces your saved meadow.', 116, 340, 660, 65, 28, MILK, true);
      this.button('Keep playing', 486, () => this.cb.onSetMode('Walk'), true);
      this.button('Start over', 564, () => this.cb.onResetPlot());
    }
  }

  private renderMapPage(plot: Plot, m: MapSurveyData): void {
    const size = PromiseField.Across;
    const x = 904;
    const y = 188;
    const w = 497;
    this.box(867, 83, 571, 751, 'rgba(6, 22, 21, 0.965)');
    this.box(882, 99, 541, 2, HONEY);
    this.box(882, 815, 541, 2, HONEY);
    this.label('P R O M I S E    V A L L E Y', x, 111, 373, 55, 18, HONEY);
    this.label('N   ^', 1305, 111, 94, 55, 21, MILK, false, true);

    this.box(x - 3, y - 3, w + 6, w + 6, HONEY);
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    canvas.style.position = 'absolute';
    canvas.style.left = `${x}px`;
    canvas.style.top = `${y}px`;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${w}px`;
    canvas.style.imageRendering = 'pixelated';
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const img = ctx.createImageData(size, size);
      img.data.set(m.pixels);
      ctx.putImageData(img, 0, 0);
    }
    this.stage.appendChild(canvas);

    const pin = (px: number, pz: number, c: string, r: number): void => {
      const u = clamp01((px + 800) / 1600);
      const v = clamp01((800 - pz) / 1600);
      this.gem(x + w * u, y + w * v, r + 5, DARK);
      this.gem(x + w * u, y + w * v, r, c);
    };
    if (m.ready) pin(m.daisyX, m.daisyZ, '#ff82b1', 16);
    pin(m.playerX, m.playerZ, GOLD, 10);

    this.gem(922, 724, 8, GOLD);
    this.label('You', 943, 703, 80, 42, 20, MILK);
    this.box(1018, 716, 16, 16, hex(0x3e7160));
    this.label('Flowers', 1047, 703, 140, 42, 20, MILK);
    this.box(1170, 716, 16, 16, hex(0x9f804d));
    this.label('Cleared', 1200, 703, 160, 42, 20, MILK);

    const pct = plot.ready ? 'One daisy left' : `${(Math.floor(plot.valleyPicked / 10000) / 10).toFixed(1)}% cleared`;
    this.label(`${pct}    /    ${timeCode(Math.trunc(plot.elapsed))}`, x, 752, w, 44, 24, IVORY, true, true);
    this.label(
      `${formatNum(plot.valleyPicked)} picked    /    ${formatNum(plot.sold)} sold    /    ${formatNum(plot.bonus)} bonus coins`,
      117,
      463,
      720,
      47,
      22,
      MINT,
    );
  }

  private renderSnowOverlay(mode: 'Snow' | 'SnowPause' | 'SnowEnd', snowRun: SnowRun, records: KeepsakeRecords): void {
    if (mode === 'Snow') {
      this.snowVeilEl = this.box(-1000, -1000, 3600, 2900, 'rgba(179, 217, 255, 0)');
      this.inlay(44, 35, 330, 104, ICE, HONEY);
      this.label('S N O W    S U R P R I S E', 66, 43, 290, 31, 14, IVORY);
      this.snowTimeEl = this.ink('', 63, 72, 295, 54, 36, MILK, true);

      this.inlay(524, 35, 552, 100, ICE, HONEY);
      this.snowStatusEl = this.ink('', 632, 39, 424, 55, 25, MILK, true);
      this.snowWeatherEl = this.ink('', 632, 92, 425, 32, 18, MINT);

      // Rotating compass pointer centered at (578, 85)
      const pointer = this.node(578, 85, 0, 0);
      pointer.style.transformOrigin = '0px 0px';
      this.compassNeedleEl = pointer;
      const shaft = this.node(-2, -33.5, 4, 37, pointer);
      shaft.style.background = HONEY;
      const tip = this.node(-7.5, -25.5, 15, 15, pointer);
      tip.style.background = GOLD;
      tip.style.transformOrigin = 'center center';
      tip.style.transform = 'rotate(45deg)';

      this.inlay(1178, 35, 380, 104, ICE, HONEY);
      this.snowJournalEl = this.ink('', 1200, 42, 335, 87, 21, MILK);

      this.box(797, 447, 6, 6, GOLD);
      this.box(435, 730, 730, 154, ICE);
      this.box(435, 730, 730, 5, SPRUCE);
      this.digFillEl = this.box(435, 730, 0, 5, GOLD);
      this.snowPromptEl = this.ink('', 453, 739, 694, 95, 23, MILK, false, true);
      this.ink('WASD   Move      Shift   Run      E   Dig / collect      Esc   Pause', 435, 838, 730, 38, 19, IVORY, false, true);
      return;
    }

    this.box(-1200, -1000, 4300, 3000, 'rgba(5, 15, 26, 0.69)');
    this.inlay(278, 105, 1044, 690, ICE, HONEY, 2);
    this.blossom(800, 180, 25);
    const title =
      mode === 'SnowPause'
        ? 'Winter interlude'
        : snowRun.won
          ? 'One flower survived.'
          : 'The garden fell asleep.';
    this.ink(title, 305, 222, 990, 102, 58, MILK, true, true);
    const body =
      mode === 'SnowPause'
        ? 'Follow the golden compass to three letters, then find Mira’s daisy.\nHold E or click to dig. Release and tap again to collect.\nBlizzards refill cleared patches. Your letters stay safe.'
        : snowRun.won
          ? `A white daisy with a single pink petal, even in winter.\nYour time   ${timeCode(Math.ceil(snowRun.elapsed))}     /     Personal best   ${timeCode(records.fastestSnow)}`
          : `Time’s up. You collected ${snowRun.clueCount} of 3 letters.\nStart a new garden to try again.`;
    this.ink(body, 342, 310, 916, 149, 26, IVORY, false, true);
    if (mode === 'SnowPause') this.button('Resume', 477, () => this.cb.onSetMode('Snow'), true, 384, 608);
    this.button('New winter run', 559, () => this.cb.onStartSnow(), mode === 'SnowEnd', 384, 608);
    this.button('Return to title', 641, () => this.cb.onLeaveSnow(), false, 384, 608);
  }

  private levelValue(plot: Plot, i: number, r: number): string {
    const s = plot.stage;
    if (i === 0) return `${formatNum(Math.trunc((Plot.Storage[s] * (2 + r)) / 2))} flowers`;
    if (i === 3) return `+${10 * r}% travel speed`;
    if (s === 7) return i === 1 ? `+${formatNum(Plot.SpeedRate * r)} flowers/s` : `+${formatNum(Plot.RangeRate * r)} flowers/s`;
    return i === 1
      ? `${((1 + 0.15 * r) / Plot.Beat[s]).toFixed(1)} cuts/s`
      : `${(Plot.Reach[s] * (1 + 0.12 * r)).toFixed(1)} m reach`;
  }

  private renderMarket(plot: Plot, shopTab: number, selectedTool: number, receipt: string): void {
    this.box(-1600, -1500, 4800, 3900, 'rgba(5, 11, 10, 0.68)');
    this.inlay(52, 34, 1496, 832, PINE, HONEY, 2);
    this.inlay(62, 44, 1476, 812, PINE, hex(0x856d46));
    for (const x of [62, 1538]) {
      for (const y of [44, 856]) {
        this.gem(x, y, 15, HONEY);
        this.gem(x, y, 8, PINE);
      }
    }
    this.blossom(124, 100, 31);
    this.ink('Flower Shop', 174, 57, 410, 78, 54, IVORY, true);
    this.ink('P R O M I S E    V A L L E Y', 605, 77, 390, 43, 18, HONEY, false, true);
    this.sprig(615, 96, -1);
    this.sprig(985, 96, 1);

    this.inlay(1123, 71, 200, 55, SPRUCE, hex(0x987c47));
    this.gem(1155, 98, 19, HONEY);
    this.gem(1155, 98, 11, hex(0xac6a24));
    this.gem(1155, 98, 5, IVORY);
    this.ink(formatNum(plot.credit), 1180, 70, 133, 55, 25, IVORY, true);

    this.inlay(1340, 71, 164, 55, PINE, hex(0x987c47));
    this.ink('Return  [Tab]', 1340, 70, 164, 55, 19, MILK, false, true);
    this.tap('Return to field', 1340, 71, 164, 55, () => this.cb.onSetMode('Walk'));

    const tabs = ['Equipment', 'Upgrades', 'Sell flowers'];
    for (let i = 0; i < 3; i++) {
      const x = 98 + i * 315;
      const on = i === shopTab;
      this.box(x, 153, 304, 61, on ? hex(0x345849) : hex(0x193b34));
      this.box(x, 211, 304, 3, on ? HONEY : hex(0x496657));
      this.printArt(i === 0 ? 1 : i === 1 ? plot.stage : 8, x + 16, 162, 41);
      this.ink(tabs[i], x + 72, 152, 190, 60, 24, on ? IVORY : MINT, true);
      this.ink(String(i + 1), x + 255, 153, 37, 59, 17, on ? HONEY : MINT, false, true);
      this.tap(tabs[i], x, 153, 304, 61, () => this.cb.onShopTab(i));
    }

    this.box(1055, 155, 1, 660, hex(0x876f48));

    if (shopTab === 0) {
      for (let i = 0; i < 8; i++) {
        const x = 98 + (i % 4) * 236;
        const y = 232 + Math.trunc(i / 4) * 240;
        const active = i === selectedTool;
        const owned = i <= plot.stage;
        const line = active ? HONEY : hex(0x446357);
        this.inlay(x, y, 224, 229, active ? hex(0x335b48) : hex(0x193831), line, active ? 3 : 1);
        this.inlay(x + 36, y + 10, 152, 152, IVORY, active ? HONEY : hex(0xd0ab77), 2);
        this.printArt(i, x + 38, y + 12, 148);
        if (active) {
          this.gem(x + 13, y + 15, 10, HONEY);
          this.gem(x + 211, y + 15, 10, HONEY);
        }
        this.ink(Plot.Gear[i], x + 4, y + 164, 216, 32, i === 6 ? 17 : 21, MILK, true, true);
        const state =
          i === plot.stage
            ? 'Equipped'
            : owned
              ? 'Owned'
              : `${i > plot.stage + 1 ? 'Locked   ·   ' : ''}${formatNum(Plot.Cost[i - 1])} coins`;
        this.ink(state, x + 6, y + 195, 212, 27, 17, owned ? MINT : HONEY, false, true);
        this.tap(Plot.Gear[i], x, y, 224, 229, () => this.cb.onSelectTool(i));
      }
    } else if (shopTab === 1) {
      const names = [
        'Basket capacity',
        plot.stage === 7 ? 'Rotor speed' : 'Harvest speed',
        plot.stage === 7 ? 'Scan range' : 'Cutting reach',
        plot.stage >= 5 ? 'Travel speed' : 'Walking speed',
      ];
      for (let i = 0; i < 4; i++) {
        const r = plot.rank(i);
        const price = Plot.price(plot.stage, r);
        const y = 235 + i * 120;
        this.inlay(98, y, 932, 108, SPRUCE, hex(0x517363));
        this.printArt(i === 0 ? 8 : i === 3 ? 5 : plot.stage, 110, y + 12, 84);
        this.ink(names[i], 215, y + 9, 310, 44, 27, IVORY, true);
        const lvStr =
          this.levelValue(plot, i, r) + (r < 2 ? `    >    ${this.levelValue(plot, i, r + 1)}` : '');
        this.ink(lvStr, 215, y + 54, 475, 36, 19, MINT);
        for (let j = 0; j < 3; j++) {
          this.box(532 + 46 * j, y + 26, 39, 8, j <= r ? HONEY : hex(0x102621));
        }
        this.trade(
          r === 2 ? 'Fully upgraded' : `${formatNum(price)} coins   ·   +1`,
          714,
          y + 27,
          294,
          r < 2 && plot.credit >= price,
          () => this.cb.onFit(i),
        );
      }
    } else {
      this.printArt(8, 110, 267, 387);
      this.ink("Today's harvest", 530, 253, 490, 70, 43, IVORY, true);
      this.ink('Flowers sold', 532, 351, 230, 45, 21, MINT);
      this.ink(formatNum(plot.sold), 776, 351, 246, 45, 26, IVORY, true);
      this.ink('Golden bonuses', 532, 405, 230, 45, 21, MINT);
      this.ink(`${formatNum(plot.bonus)} coins`, 776, 405, 246, 45, 25, HONEY, true);
      this.ink('Flowers left', 532, 459, 230, 45, 21, MINT);
      this.ink(formatNum(PromiseField.Total - plot.valleyPicked), 776, 459, 246, 45, 25, IVORY, true);
      this.box(531, 531, 463, 1, HONEY);
      this.ink(
        'Look for gold sparks. A hidden golden flower pays up to 20 extra coins when picked.',
        531,
        554,
        460,
        100,
        22,
        MILK,
      );
    }

    const i = shopTab === 0 ? selectedTool : shopTab === 1 ? plot.stage : 8;
    const dx = 1080;
    const status =
      i === 8
        ? 'F L O W E R   E X C H A N G E'
        : i === plot.stage
          ? 'E Q U I P P E D'
          : i < plot.stage
            ? 'C O L L E C T I O N'
            : i === plot.stage + 1
              ? 'N E X T   T O O L'
              : 'L O C K E D';
    this.ink(status, dx, 154, 422, 44, 16, HONEY, false, true);
    this.sprig(1184, 210, -1);
    this.sprig(1398, 210, 1);
    this.blossom(1291, 209, 13);
    this.inlay(1146, 235, 290, 290, IVORY, HONEY, 3);
    this.printArt(i, 1149, 238, 284);
    this.ink(i === 8 ? 'Your basket' : Plot.Gear[i], dx, 533, 422, 54, 34, IVORY, true, true);
    this.ink(
      i === 8 ? "Mira's daisy stays with you." : Plot.Benefit[i],
      dx + 14,
      590,
      394,
      58,
      20,
      MILK,
      false,
      true,
    );
    if (i === 8) {
      this.ink(`${formatNum(plot.basket)} flowers ready to sell`, dx, 658, 422, 43, 22, HONEY, false, true);
      this.trade('Sell all   [S]', dx, 740, 422, plot.basket > 0, () => this.cb.onSell());
    } else {
      const stats =
        i === 7
          ? `${formatNum(i === plot.stage ? plot.fleetRate : Plot.BaseFleetRate)} flowers / second`
          : `${formatNum(i === plot.stage ? plot.capacity : Plot.Storage[i])} capacity    ·    ${(i === plot.stage ? plot.distance : Plot.Reach[i]).toFixed(1)} m reach`;
      this.ink(stats, dx, 654, 422, 42, 21, MINT, false, true);
      if (i === plot.stage) {
        this.ink(
          `Tool level ${1 + plot.rank(0) + plot.rank(1) + plot.rank(2) + plot.rank(3)} / 9`,
          dx,
          696,
          422,
          32,
          18,
          HONEY,
          false,
          true,
        );
        if (shopTab === 1) {
          this.trade('Browse equipment', dx, 749, 422, true, () => this.cb.onShopTab(0));
        } else {
          this.trade('Upgrade tool   [Enter]', dx, 749, 422, true, () => this.cb.onShopTab(1));
        }
      } else if (i < plot.stage) {
        this.trade('Already owned', dx, 749, 422, false);
      } else if (i > plot.stage + 1) {
        this.trade(`Requires ${Plot.Gear[i - 1]}`, dx, 749, 422, false);
      } else {
        const need = plot.next - plot.credit;
        this.box(dx + 9, 706, 404, 5, SPRUCE);
        this.box(dx + 9, 706, 404 * clamp01(plot.credit / plot.next), 5, HONEY);
        const btnLabel =
          need > 0
            ? plot.basket >= need
              ? 'Sell flowers to unlock'
              : `${formatNum(need)} more coins`
            : `Buy   ${formatNum(plot.next)}   [Enter]`;
        this.trade(btnLabel, dx, 749, 422, need <= 0, () => this.cb.onBuy());
      }
    }

    this.box(98, 720, 932, 1, hex(0x876f48));
    this.printArt(8, 98, 744, 72);
    this.ink(`${formatNum(plot.basket)} / ${formatNum(plot.capacity)} flowers`, 190, 738, 515, 42, 26, IVORY, true);
    this.ink(receipt.length > 0 ? receipt : 'One coin per flower', 190, 780, 527, 34, 19, MINT);
    this.trade(
      plot.basket > 0 ? `Sell all   +${formatNum(plot.basket)}   [S]` : 'Empty basket',
      723,
      753,
      307,
      plot.basket > 0,
      () => this.cb.onSell(),
    );
  }

  paintWalk(s: WalkHudState): void {
    const { plot } = s;
    const level = plot.stage;
    if (this.tallyEl) this.tallyEl.textContent = `${formatNum(plot.basket)} / ${formatNum(plot.capacity)} in basket`;
    if (this.toolsEl) {
      this.toolsEl.textContent = `${formatNum(plot.credit)} coins    /    ${level === 7 ? 'Drone fleet' : formatNum(plot.next) + ' next'}`;
    }
    if (this.progressEl) {
      this.progressEl.style.width = `${420 * (plot.basket / plot.capacity)}px`;
    }
    if (this.routeLabelEl) {
      this.routeLabelEl.textContent = `${plot.ready ? '1 flower left' : formatNum(PromiseField.Total - plot.valleyPicked) + ' flowers left'}     /     ${Plot.Gear[level]}`;
    }
    if (this.actionEl) {
      this.actionEl.textContent =
        plot.space === 0 && !plot.ready
          ? ''
          : s.target === s.fieldTarget
            ? "[ E ]   Pick Mira's daisy by hand"
            : s.showNotice
              ? `+${s.lastHaul}   to basket`
              : s.target < 0
                ? ''
                : level === 0
                  ? '[ E ]   Pick flower'
                  : 'Hold E   Harvest';
    }
    if (this.shopPinEl) {
      if (s.shopPinVisible) {
        this.shopPinEl.style.display = 'flex';
        this.shopPinEl.style.left = `${s.shopPinX - 87}px`;
        this.shopPinEl.style.top = `${s.shopPinY - 18}px`;
      } else {
        this.shopPinEl.style.display = 'none';
      }
    }
    if (this.directionEl) {
      this.directionEl.textContent = plot.ready
        ? s.distanceToDaisy < 4
          ? 'Look down and tap E on the pink-petalled daisy'
          : s.hintActive
            ? `${s.bearingText}    /    ${Math.round(s.distanceToDaisy)} m to Mira's daisy`
            : "Only Mira's daisy remains!    G   Follow the scout"
        : plot.space === 0
          ? 'Basket full    /    Tab   Visit the flower shop and sell'
          : s.nearShop
            ? 'F   Enter flower shop'
            : level === 7
              ? s.priorityRemaining > 0
                ? `Priority sweep    +35%    /    ${Math.ceil(s.priorityRemaining)}s left`
                : 'Drones gathering    /    Right click for a priority sweep'
              : s.soldReady <= plot.basket
                ? 'Tab   Visit the shop for your next tool'
                : "Clear the valley to reveal Mira's daisy";
    }
    if (this.noteEl) {
      this.noteEl.textContent = s.showToast
        ? s.toastText
        : plot.ready
          ? 'Pick her flower by hand.    Q   Locate'
          : level === 5 || level === 6
            ? `Space   Auto ${s.autoBar ? 'on' : 'off'}${level === 5 ? `       R   ${s.twin ? 'Two rows' : 'One row'}` : '       Six rows'}      Shift   Drive faster      Q   Progress`
            : level === 7
              ? `${formatNum(plot.fleetRate)} flowers/s    /    C   Auto-sell ${s.couriers ? 'on' : 'off'}    /    P   Boost    /    M   Map`
              : 'WASD   Move     Shift   Run     Hold E or left click   Pick     Q   Progress';
    }
  }

  paintSnow(s: SnowHudState): void {
    const { snowRun } = s;
    const left = Math.ceil(SnowRun.Duration - snowRun.elapsed);
    if (this.snowTimeEl) this.snowTimeEl.textContent = `${timeCode(left)}     /     ${snowRun.clueCount} of 3`;
    if (this.compassNeedleEl) this.compassNeedleEl.style.transform = `rotate(${s.angleDeg}deg)`;
    const letterIdx = snowRun.clues.indexOf(s.goal);
    const title = snowRun.clueCount === 3 ? "Mira's daisy" : `Letter ${letterIdx + 1}`;
    const bearing = s.distance < 1.55 ? 'Look down' : `${s.bearingText}   ${Math.round(s.distance)} m`;
    if (this.snowStatusEl) {
      this.snowStatusEl.textContent = s.showMessage ? s.winterMessage : `${title}    /    ${bearing}`;
    }
    if (this.snowWeatherEl) {
      this.snowWeatherEl.textContent = snowRun.blizzard
        ? `Blizzard   /   Snow returning for ${Math.ceil(45 - (snowRun.elapsed % 45))}s`
        : `Next blizzard in ${Math.ceil(33 - (snowRun.elapsed % 45))}s`;
      this.snowWeatherEl.style.color = snowRun.blizzard ? GOLD : MINT;
    }
    if (this.snowJournalEl) {
      const rowTxt = snowRun.found[0] ? String(Math.trunc(snowRun.flower / 11) + 1) : '?';
      const colTxt = snowRun.found[1] ? String((snowRun.flower % 11) + 1) : '?';
      this.snowJournalEl.textContent = `Row   ${rowTxt}       Column   ${colTxt}\n${snowRun.found[2] ? 'White daisy, one pink petal' : 'Follow the compass to a letter.'}`;
    }
    let prompt = 'Look down at a patch to dig.';
    if (s.snowAim >= 0) {
      const open = snowRun.depth[s.snowAim] <= 0.04;
      const letter = snowRun.clues.indexOf(s.snowAim);
      const hasLetter = letter >= 0 && !snowRun.found[letter];
      const where = `Row ${Math.trunc(s.snowAim / 11) + 1}    /    Column ${(s.snowAim % 11) + 1}`;
      const what = !open
        ? 'Hold E or left click to clear snow'
        : hasLetter
          ? 'Letter uncovered! Release, then tap E to read.'
          : s.snowAim !== snowRun.flower
            ? 'Empty patch. Follow the compass.'
            : snowRun.clueCount < 3
              ? 'Mira’s daisy! Find all three letters first.'
              : 'Release, then tap E to pick the daisy.';
      prompt = `${where}${s.snowAim === s.goal ? '    /    On target' : ''}\n${what}`;
    }
    if (this.digFillEl) {
      const fill = s.snowAim < 0 ? 0 : snowRun.depth[s.snowAim] <= 0.04 ? 1 : 1 - snowRun.depth[s.snowAim];
      this.digFillEl.style.width = `${730 * fill}px`;
    }
    if (this.snowPromptEl) this.snowPromptEl.textContent = prompt;
    if (this.snowVeilEl) {
      this.snowVeilEl.style.background = `rgba(179, 217, 255, ${snowRun.blizzard ? 0.19 : 0.025})`;
    }
  }

  writeStoryLine(beat: SceneBeat, voice: string, text: string, seconds: number): void {
    if (this.chapterEl) {
      this.chapterEl.textContent =
        beat === 'Request'
          ? 'I     /     SUMMER MEADOW'
          : beat === 'Proposal'
            ? 'II     /     AT SUNSET'
            : 'III     /     THE WEDDING';
    }
    if (this.speakerEl) this.speakerEl.textContent = voice.toUpperCase();
    if (this.captionEl) this.captionEl.textContent = seconds === 0 ? '[ E ]   Ask Mira to marry you' : text;
    if (this.continueHintEl) {
      this.continueHintEl.textContent = seconds === 0 ? 'Enter or click to ask' : 'Enter or click to continue';
    }
  }

  setStoryFade(alpha: number): void {
    if (this.curtainEl) this.curtainEl.style.background = `rgba(9, 11, 13, ${clamp01(alpha)})`;
  }

  setRingPromptVisible(visible: boolean): void {
    if (this.ringPromptEl) this.ringPromptEl.style.display = visible ? 'flex' : 'none';
  }

  // Helper to build exact survey RGBA image bytes matching Keepsake.cs MapPage()
  static buildSurveyColors(
    isWater: (x: number, z: number) => boolean,
    leftInBed: (tile: number) => number,
  ): Uint8ClampedArray {
    const size = PromiseField.Across;
    const pixels = new Uint8ClampedArray(size * size * 4);
    const bare = colHex(0x9f804d);
    const partial = colHex(0xcab669);
    const full = colHex(0x3e7160);
    const water = colHex(0x589098);
    for (let tile = 0; tile < size * size; tile++) {
      const tx = tile % size;
      const tz = Math.trunc(tile / size);
      const p = PromiseField.center(tile);
      const n = leftInBed(tile);
      const col = isWater(p.x, p.z) ? water : n < 1 ? bare : n < 365 ? colLerp(partial, full, n / 400) : full;
      // Flip Y so north (+Z) is at top of canvas
      const cy = size - 1 - tz;
      const idx = (cy * size + tx) * 4;
      pixels[idx] = Math.round(col.r * 255);
      pixels[idx + 1] = Math.round(col.g * 255);
      pixels[idx + 2] = Math.round(col.b * 255);
      pixels[idx + 3] = 255;
    }
    return pixels;
  }
}
