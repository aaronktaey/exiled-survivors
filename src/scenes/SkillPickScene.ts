import Phaser from 'phaser';

import { COLORS, DEPTH, SCENES, SCRIM, SKILL_ICON_SIZE, SKILL_ICONS, SKILL_PICK_LAYOUT, TEXT } from '@/config';
import { fill, heldBonusText, skillName, skillSummary, t, tagName } from '@/i18n';
import { addBackButton } from '@/systems/BackButton';
import { fitText } from '@/systems/Layout';
import { prefersTouchControls } from '@/systems/VirtualJoystick';
import { SKILLS, type SkillId } from '@/weapons/skills';

export interface SkillPickData {
  readonly title: string;
  readonly subtitle: string;
  /** The skills on offer, one card each. */
  readonly options: readonly SkillId[];
  /** Which of them are already in hand, so their card says 강화. */
  readonly owned: readonly SkillId[];
  /** The level each owned one is at, for its card. */
  readonly levels?: Partial<Record<SkillId, number>>;
  readonly onPick: (skill: SkillId) => void;
  /**
   * A line of its own for a card, in place of the skill's summary — a 룬's
   * pick says where it would go, `warn` (in red) when it would push one out.
   */
  readonly notes?: Partial<Record<SkillId, { readonly text: string; readonly warn?: boolean }>>;
  /** Given, a back button (and Esc) leave the choice this way — the run's first skill goes back to the title. */
  readonly onBack?: () => void;
  /**
   * Given, a button under the cards (and Esc, without `onBack`) takes none
   * of them: a 룬 found is let go (0.79).
   */
  readonly discard?: { readonly label: string; readonly onDiscard: () => void };
}

const LEFT_CODES = ['KeyA', 'ArrowLeft'];
const RIGHT_CODES = ['KeyD', 'ArrowRight'];
const UP_CODES = ['KeyW', 'ArrowUp'];
const DOWN_CODES = ['KeyS', 'ArrowDown'];
const PAGE_BACK_CODES = ['KeyQ', 'PageUp'];
const PAGE_ON_CODES = ['KeyE', 'PageDown'];
const CONFIRM_CODES = ['Space', 'Enter', 'NumpadEnter'];
const NUMBER_CODES = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9'];

const CARD_MAX_WIDTH = 230;
/** A card on a page of its own (a 무작위 스킬's three) is no taller than this. */
const CARD_HEIGHT = 210;
const CARD_GAP = 18;
const SIDE_MARGIN = 16;
/** The title and subtitle over the cards. */
const HEAD = 90;
/** The hint line under everything. */
const FOOT = 34;
/** The 버리기 button's size, and the room it takes under the cards. */
const DISCARD_W = 160;
const DISCARD_H = 38;
const DISCARD_ROOM = DISCARD_H + 16;

/**
 * Where a card's picture goes: over its words (`tall`), beside its name
 * with the words under both (`header`, 0.176: more room for words), or
 * beside the whole of its words (`side`, a short card on one page).
 */
type CardLayout = 'tall' | 'header' | 'side';

/** How a choice's cards are laid out. */
interface Plan {
  readonly columns: number;
  readonly rows: number;
  readonly cardWidth: number;
  readonly cardHeight: number;
  readonly layout: CardLayout;
}

interface CardView {
  readonly skill: SkillId;
  readonly panel: Phaser.GameObjects.Rectangle;
  readonly name: Phaser.GameObjects.Text;
  /** Every object the card is drawn with, for showing and hiding its page. */
  readonly parts: (Phaser.GameObjects.GameObject & Phaser.GameObjects.Components.Visible & { x: number; alpha: number; setAlpha(value: number): unknown })[];
  /** Its words, as far as the card has room for them. */
  readonly body: Phaser.GameObjects.Text;
  /** Its words did not all fit: they end in … and a 전체 보기 button opens them whole. */
  readonly cut: boolean;
  readonly more?: Phaser.GameObjects.Rectangle;
  readonly page: number;
  readonly x: number;
  readonly y: number;
}

/** ◀ or ▶: the glowing triangle and the larger area that turns the page. */
interface PageArrow {
  readonly by: -1 | 1;
  readonly shape: Phaser.GameObjects.Graphics;
  readonly zone: Phaser.GameObjects.Zone;
  readonly x: number;
}

/**
 * Skills on cards, one to take: a run's first skill, out of every skill
 * there is (0.74; three at random before), or a 무작위 스킬's few. With
 * `onBack` a back button (and Esc) leave without taking one.
 *
 * Since 0.176 the cards come in pages (the user's ask: on a phone held
 * upright ten cards in five rows cut every card's words short): a page is
 * SKILL_PICK_LAYOUT's grid, two by two upright and four in a row lying
 * down, and the pages turn by the large ◀ ▶ either side, a sideways swipe,
 * ← → past a page's last card, or Q · E. A card as tall as its longest
 * words need, where the screen has the room; one whose words still do not
 * fit ends them in … over a 전체 보기 button (the user's pick, over fewer
 * cards a page), which opens them whole in a window with 이 스킬 선택 and
 * 닫기 — Tab opens it for the card under the cursor. A choice that fits on
 * one page — a 무작위 스킬's three — has no arrows, and looks as it did.
 *
 * It moves and confirms the way the upgrade picker does — arrows or hover
 * to move, Space, a tap or a number key (the page's own cards) to take —
 * and is locked for a moment on open, so a key held down from play cannot
 * take a card for the player.
 */
export class SkillPickScene extends Phaser.Scene {
  public static readonly KEY = SCENES.skillPick;
  private static readonly INPUT_LOCK_MS = 260;

  /** Public so a test can read and press the cards. */
  public payload!: SkillPickData;
  public cards: CardView[] = [];
  public selected = 0;
  /** How many cards a row holds. Public for tests. */
  public columns = 1;
  /** How many cards a page holds, how many pages there are, and the one shown. Public for tests. */
  public perPage = 1;
  public pages = 1;
  public page = 0;
  /** The ◀ ▶ (none on a single page), and the page marks under the cards. Public for tests. */
  public arrows: PageArrow[] = [];
  public dots: Phaser.GameObjects.Arc[] = [];
  public pageLabel?: Phaser.GameObjects.Text;
  /** The 버리기 button, when the choice offers one. Public for tests. */
  public discardButton?: Phaser.GameObjects.Rectangle;
  /** Public so a test can wait for the input lock to lift. */
  public unlocked = false;
  private picked = false;
  /** The card a press began on, taken when it is let go there (paged: a press may be a swipe). */
  private pressed = -1;
  /** Where each card part rests, for sliding a page in. */
  private readonly restX = new Map<object, number>();
  /** The 전체 보기 window: the card it shows, and what it is drawn with. Public for tests. */
  public detail: { readonly index: number; readonly objects: Phaser.GameObjects.GameObject[]; readonly pickButton: Phaser.GameObjects.Rectangle; readonly closeButton: Phaser.GameObjects.Rectangle; readonly body: Phaser.GameObjects.Text } | null = null;

  public constructor() {
    super(SkillPickScene.KEY);
  }

  public init(data: SkillPickData): void {
    this.payload = data;
    this.cards = [];
    this.selected = 0;
    this.page = 0;
    this.pages = 1;
    this.perPage = 1;
    this.arrows = [];
    this.dots = [];
    this.pageLabel = undefined;
    this.picked = false;
    this.unlocked = false;
    this.pressed = -1;
    this.detail = null;
    this.restX.clear();
    // The scratch labels went with the last launch's objects.
    this.scratch.clear();
    this.discardButton = undefined;
  }

  public create(): void {
    const { width, height } = this.scale;
    const centerX = width / 2;
    const copy = t().skillPick;
    const look = SKILL_PICK_LAYOUT;

    this.add.rectangle(0, 0, width, height, 0x05070b, SCRIM.upgrade).setOrigin(0, 0).setDepth(DEPTH.ui);
    const { onBack } = this.payload;
    if (onBack) {
      addBackButton(this, () => this.back());
    }

    const count = this.payload.options.length;
    const margin = onBack ? 44 : 16;
    const extra = this.payload.discard ? DISCARD_ROOM : 0;
    const grid = width > height ? look.lying : look.upright;
    const paged = count > grid.columns * grid.rows;
    const plan = paged
      ? this.planPages(grid, width, height - margin - 16 - HEAD - FOOT - look.dots.height - extra)
      : this.planOnePage(count, width, height - margin - 16 - HEAD - FOOT - extra);
    const { columns, rows, cardWidth, cardHeight, layout } = plan;
    this.columns = columns;
    this.perPage = columns * rows;
    this.pages = Math.max(1, Math.ceil(count / this.perPage));
    const marks = this.pages > 1 ? look.dots.height : 0;
    const gridHeight = rows * cardHeight + (rows - 1) * CARD_GAP;
    const block = HEAD + gridHeight + marks + extra + FOOT;
    const top = Math.max(margin, (height - block) / 2);

    fitText(
      this.add
        .text(centerX, top + 20, this.payload.title, {
          fontFamily: 'system-ui, sans-serif',
          fontSize: TEXT.size.banner,
          color: COLORS.text,
        })
        .setOrigin(0.5)
        .setDepth(DEPTH.ui),
      width,
    );
    fitText(
      this.add
        .text(centerX, top + 58, this.payload.subtitle, {
          fontFamily: 'system-ui, sans-serif',
          fontSize: TEXT.size.label,
          color: COLORS.accent,
        })
        .setOrigin(0.5)
        .setDepth(DEPTH.ui),
      width,
    );

    // Each page laid the same way, its own cards centred row by row.
    const firstY = top + HEAD + cardHeight / 2;
    this.cards = this.payload.options.map((skill, index) => {
      const page = Math.floor(index / this.perPage);
      const slot = index % this.perPage;
      const onPage = Math.min(this.perPage, count - page * this.perPage);
      const row = Math.floor(slot / columns);
      const inRow = Math.min(columns, onPage - row * columns);
      const x = centerX + ((slot % columns) - (inRow - 1) / 2) * (cardWidth + CARD_GAP);
      const y = firstY + row * (cardHeight + CARD_GAP);
      return this.buildCard(index, page, skill, x, y, cardWidth, cardHeight, layout, paged);
    });

    let lastBottom = top + HEAD + gridHeight;
    if (this.pages > 1) {
      this.buildArrows(width, top + HEAD + gridHeight / 2);
      this.buildDots(centerX, lastBottom + look.dots.height / 2 + 2);
      this.watchSwipe();
      lastBottom += marks;
    }
    if (this.payload.discard) {
      lastBottom = this.addDiscard(centerX, lastBottom + 12 + DISCARD_H / 2, this.payload.discard.label) + DISCARD_H / 2;
    }
    const n = Math.min(this.perPage, count, NUMBER_CODES.length);
    const hint = prefersTouchControls()
      ? this.pages > 1 ? copy.hintTouchPaged : copy.hintTouch
      : fill(this.pages > 1 ? copy.hintKeyboardPaged : copy.hintKeyboard, { n });
    fitText(
      this.add
        .text(centerX, Math.min(height - 16, lastBottom + 24), hint, {
          fontFamily: 'system-ui, sans-serif',
          fontSize: TEXT.size.small,
          color: COLORS.muted,
        })
        .setOrigin(0.5)
        .setDepth(DEPTH.ui),
      width,
    );

    this.showPage(0, 0);
    this.refresh();
    this.time.delayedCall(SkillPickScene.INPUT_LOCK_MS, () => { this.unlocked = true; });
    this.input.keyboard?.on('keydown', this.onKeyDown, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.input.keyboard?.off('keydown', this.onKeyDown, this);
    });
  }

  /**
   * A choice that fits on one page, laid as it always was: as many across
   * as fit at 150 (three at most), cards up to CARD_HEIGHT, their picture
   * beside their words when shorter than 200, the words cut at four lines.
   */
  private planOnePage(count: number, width: number, room: number): Plan {
    const usable = width - SIDE_MARGIN * 2;
    const columns = Math.max(1, Math.min(3, count, Math.floor((usable + CARD_GAP) / (150 + CARD_GAP))));
    const rows = Math.ceil(count / columns);
    const cardWidth = Math.min(columns === 1 ? 320 : CARD_MAX_WIDTH, (usable - CARD_GAP * (columns - 1)) / columns);
    const cardHeight = Math.max(60, Math.min(CARD_HEIGHT, (room - CARD_GAP * (rows - 1)) / rows));
    return { columns, rows, cardWidth, cardHeight, layout: cardHeight < 200 ? 'side' : 'tall' };
  }

  /**
   * Over pages: the grid's cards, as tall as the longest words need where
   * the screen has the room — the picture over the words, or beside the
   * name where that leaves the words room enough. Where neither holds them,
   * as tall as there is room for, the picture beside the name, and the
   * cards that still overflow are cut (buildCard gives them 전체 보기).
   */
  private planPages(grid: { readonly columns: number; readonly rows: number }, width: number, room: number): Plan {
    const look = SKILL_PICK_LAYOUT;
    const usable = width - (look.arrow.edge + look.arrow.width + look.arrow.gap) * 2;
    const fit = Math.max(1, Math.floor((usable + CARD_GAP) / (look.minCardWidth + CARD_GAP)));
    const columns = Math.min(grid.columns, fit);
    const cardWidth = Math.min(columns === 1 ? 320 : CARD_MAX_WIDTH, (usable - CARD_GAP * (columns - 1)) / columns);
    const tallest = Math.max(60, Math.min(look.maxCardHeight, (room - CARD_GAP * (grid.rows - 1)) / grid.rows));
    for (const layout of ['tall', 'header'] as const) {
      const need = Math.max(...this.payload.options.map((skill) => this.measureCard(skill, cardWidth, layout)));
      if (need <= tallest) {
        return { columns, rows: grid.rows, cardWidth, cardHeight: Math.ceil(need), layout };
      }
    }
    return { columns, rows: grid.rows, cardWidth, cardHeight: Math.floor(tallest), layout: 'header' };
  }

  /** A text kept off screen to measure lines with, one per style. */
  private scratch = new Map<string, Phaser.GameObjects.Text>();

  /** How tall `text` comes out at `size`, wrapped to `wrap` (or one line). */
  private heightOf(text: string, size: string, wrap?: number): number {
    const key = `${size}:${wrap ?? ''}`;
    let label = this.scratch.get(key);
    if (!label) {
      label = this.add
        .text(-9999, -9999, '', { fontFamily: 'system-ui, sans-serif', fontSize: size, ...(wrap ? { wordWrap: { width: wrap } } : {}) })
        .setVisible(false);
      this.scratch.set(key, label);
    }
    return label.setText(text).height;
  }

  /** What a card's words come to, top to bottom, `w` wide in `layout`. */
  private measureCard(skill: SkillId, w: number, layout: CardLayout): number {
    const note = this.payload.notes?.[skill];
    const held = note ? '' : heldBonusText(skill);
    const words = note ? note.text : skillSummary(skill);
    const nameH = this.heightOf('가Ag', TEXT.size.label);
    const lineH = this.heightOf('가Ag', TEXT.size.hint);
    const heldH = held ? lineH + 2 : 0;
    const bodyH = this.heightOf(words, TEXT.size.hint, w - 20);
    const head = layout === 'tall'
      ? 14 + SKILL_ICON_SIZE.card + 8 + nameH + 2 + lineH + 6
      : 10 + Math.max(SKILL_ICON_SIZE.drop, nameH + 2 + lineH) + 6;
    return head + heldH + bodyH + 10;
  }

  /** Leaves without a card, where that is offered. Public so a test can. */
  public back(): void {
    const { onBack } = this.payload;
    if (this.picked || !onBack) {
      return;
    }
    this.picked = true;
    this.scene.stop();
    onBack();
  }

  /** Takes none of the cards, where that is offered. Public so a test can. */
  public discard(): void {
    const { discard } = this.payload;
    if (this.picked || !this.unlocked || !discard) {
      return;
    }
    this.picked = true;
    this.scene.stop();
    discard.onDiscard();
  }

  /**
   * Shows the page `by` away (-1 back, 1 on), the cursor on the same place
   * in it (or its last card); nothing past the first or the last. Public so
   * a test can.
   */
  public turnPage(by: number): void {
    const to = this.page + Math.sign(by);
    if (this.picked || this.detail || to < 0 || to >= this.pages) {
      return;
    }
    const slot = this.selected - this.page * this.perPage;
    this.selected = Math.min(this.cards.length - 1, to * this.perPage + slot);
    this.showPage(to, Math.sign(by));
    this.refresh();
  }

  /** The 버리기 button under the cards; returns where its middle is. */
  private addDiscard(x: number, y: number, label: string): number {
    const plate = this.add
      .rectangle(x, y, DISCARD_W, DISCARD_H, COLORS.panel, 1)
      .setStrokeStyle(2, COLORS.panelEdge, 1)
      .setDepth(DEPTH.ui)
      .setInteractive({ useHandCursor: true });
    const text = this.add
      .text(x, y, prefersTouchControls() ? label : `${label}  (Esc)`, {
        fontFamily: 'system-ui, sans-serif',
        fontSize: TEXT.size.body,
        color: COLORS.warnText,
      })
      .setOrigin(0.5)
      .setDepth(DEPTH.ui + 1);
    fitText(text, DISCARD_W - 10, 0);
    plate.on(Phaser.Input.Events.GAMEOBJECT_POINTER_OVER, () => plate.setStrokeStyle(3, COLORS.accentFill, 1));
    plate.on(Phaser.Input.Events.GAMEOBJECT_POINTER_OUT, () => plate.setStrokeStyle(2, COLORS.panelEdge, 1));
    plate.on(Phaser.Input.Events.GAMEOBJECT_POINTER_DOWN, () => this.discard());
    this.discardButton = plate;
    return y;
  }

  /**
   * The large ◀ ▶ at the screen's sides, level with the middle of the cards:
   * a glowing triangle that nudges outward over and over, so a player sees
   * at once there is more, over a press area taller than it.
   */
  private buildArrows(width: number, y: number): void {
    const { arrow } = SKILL_PICK_LAYOUT;
    this.arrows = ([-1, 1] as const).map((by) => {
      const x = by < 0 ? arrow.edge + arrow.width / 2 : width - arrow.edge - arrow.width / 2;
      const half = arrow.width / 2;
      const shape = this.add.graphics({ x, y }).setDepth(DEPTH.ui + 2);
      // Point outward: ◀ on the left, ▶ on the right.
      const tip = by * half;
      shape.fillStyle(COLORS.accentFill, 1);
      shape.fillTriangle(tip, 0, -tip, -arrow.height / 2, -tip, arrow.height / 2);
      shape.lineStyle(2, COLORS.textFill, 0.9);
      shape.strokeTriangle(tip, 0, -tip, -arrow.height / 2, -tip, arrow.height / 2);
      shape.enableFilters();
      shape.filters?.external.addGlow(COLORS.glow, arrow.glowStrength, 0, 1, false, 10, 10);
      this.tweens.add({
        targets: shape,
        x: x + by * arrow.nudge,
        duration: arrow.nudgeMs,
        ease: 'Sine.easeInOut',
        yoyo: true,
        repeat: -1,
      });
      const zone = this.add
        .zone(x, y, arrow.width + arrow.gap * 2, arrow.height * 1.8)
        .setDepth(DEPTH.ui + 3)
        .setInteractive({ useHandCursor: true });
      zone.on(Phaser.Input.Events.GAMEOBJECT_POINTER_DOWN, () => this.turnPage(by));
      return { by, shape, zone, x };
    });
  }

  /** ● ○ ○ under the cards, and "1 / 3" beside them. */
  private buildDots(centerX: number, y: number): void {
    const { dots } = SKILL_PICK_LAYOUT;
    const span = (this.pages - 1) * dots.gap;
    this.dots = Array.from({ length: this.pages }, (_, i) =>
      this.add
        .circle(centerX - span / 2 + i * dots.gap, y, dots.radius, COLORS.accentFill, 1)
        .setStrokeStyle(2, COLORS.accentFill, 1)
        .setDepth(DEPTH.ui + 1),
    );
    this.pageLabel = this.add
      .text(centerX + span / 2 + dots.gap, y, '', {
        fontFamily: 'system-ui, sans-serif',
        fontSize: TEXT.size.hint,
        color: COLORS.muted,
      })
      .setOrigin(0, 0.5)
      .setDepth(DEPTH.ui + 1);
  }

  /**
   * A sideways slide anywhere turns the page: further sideways than
   * `swipe.distance`, and more sideways than up or down by `swipe.ratio`.
   */
  private watchSwipe(): void {
    const { swipe } = SKILL_PICK_LAYOUT;
    const onUp = (pointer: Phaser.Input.Pointer): void => {
      if (this.detail) {
        return;
      }
      const dx = pointer.upX - pointer.downX;
      const dy = pointer.upY - pointer.downY;
      if (Math.abs(dx) >= swipe.distance && Math.abs(dx) > Math.abs(dy) * swipe.ratio) {
        this.turnPage(dx < 0 ? 1 : -1);
      }
      this.pressed = -1;
    };
    // Let go off the canvas (a finger sliding into a phone's edge, a mouse into
    // the page beside the game), Phaser says POINTER_UP_OUTSIDE instead.
    this.input.on(Phaser.Input.Events.POINTER_UP, onUp);
    this.input.on(Phaser.Input.Events.POINTER_UP_OUTSIDE, onUp);
  }

  /** True when a press moved far enough to be a swipe rather than a tap. */
  private slid(pointer: Phaser.Input.Pointer): boolean {
    return Math.hypot(pointer.upX - pointer.downX, pointer.upY - pointer.downY) >= SKILL_PICK_LAYOUT.swipe.distance;
  }

  /** Shows one page's cards, sliding them in from the side it was turned towards. */
  private showPage(page: number, from: number): void {
    const { slideBy, slideMs } = SKILL_PICK_LAYOUT;
    this.page = page;
    for (const card of this.cards) {
      const shown = card.page === page;
      for (const part of card.parts) {
        const rest = this.restX.get(part) ?? part.x;
        this.tweens.killTweensOf(part);
        part.setVisible(shown);
        if (!shown || from === 0) {
          part.x = rest;
          part.setAlpha(1);
          continue;
        }
        part.x = rest + from * slideBy;
        part.setAlpha(0);
        this.tweens.add({ targets: part, x: rest, alpha: 1, duration: slideMs, ease: 'Cubic.easeOut' });
      }
    }
    for (const arrow of this.arrows) {
      const open = arrow.by < 0 ? page > 0 : page < this.pages - 1;
      arrow.shape.setAlpha(open ? 1 : SKILL_PICK_LAYOUT.arrow.dimAlpha);
    }
    this.dots.forEach((dot, i) => dot.setFillStyle(COLORS.accentFill, i === page ? 1 : 0));
    this.pageLabel?.setText(`${page + 1} / ${this.pages}`);
  }

  /** Takes a card. Public so a test can take one without hunting for it. */
  public pick(index: number): void {
    const card = this.cards[index];
    if (this.picked || !this.unlocked || !card) {
      return;
    }

    this.picked = true;
    const { onPick } = this.payload;
    this.scene.stop();
    onPick(card.skill);
  }

  /**
   * One card. Its index is handed in rather than read off `this.cards`: the
   * cards are built inside the map that fills that array, so it is still
   * empty here — every card once took index 0, and the mouse picked the
   * first card whichever one it was over.
   */
  private buildCard(
    index: number,
    page: number,
    skill: SkillId,
    x: number,
    y: number,
    w: number,
    h: number,
    layout: CardLayout,
    paged: boolean,
  ): CardView {
    const copy = t().skillPick;
    const owned = this.payload.owned.includes(skill);
    const parts: CardView['parts'] = [];
    const panel = this.add
      .rectangle(x, y, w, h, COLORS.panel, 1)
      .setStrokeStyle(2, COLORS.panelEdge, 1)
      .setDepth(DEPTH.ui)
      .setInteractive({ useHandCursor: true });
    parts.push(panel);

    // The picture: over the words, at the top left beside the name, or at the left beside everything.
    const icon = SKILL_ICONS[skill];
    const top = y - h / 2;
    const left = x - w / 2;
    const iconSize = layout === 'tall' ? SKILL_ICON_SIZE.card : SKILL_ICON_SIZE.drop;
    const iconX = layout === 'tall' ? x : left + (layout === 'side' ? 14 : 10) + iconSize / 2;
    const iconY = layout === 'tall' ? top + 14 + iconSize / 2 : layout === 'side' ? y : top + 10 + iconSize / 2;
    if (icon && this.textures.exists(icon.key)) {
      parts.push(this.add.image(iconX, iconY, icon.key).setDisplaySize(iconSize, iconSize).setDepth(DEPTH.ui + 1));
    }

    // Name and badge: centred under the picture, or beside it, left-aligned.
    const besideX = iconX + iconSize / 2 + (layout === 'side' ? 10 : 8);
    const headX = layout === 'tall' ? x : besideX;
    const headOrigin = layout === 'tall' ? 0.5 : 0;
    const headWidth = layout === 'tall' ? w - 20 : w - (besideX - left) - 10;
    // The words under: full width and centred, but beside the picture in `side`.
    const textX = layout === 'side' ? besideX : x;
    const origin = layout === 'side' ? 0 : 0.5;
    const textWidth = layout === 'side' ? headWidth : w - 20;
    let ty = layout === 'tall' ? iconY + iconSize / 2 + 8 : top + 10;

    const name = this.add
      .text(headX, ty, skillName(skill), {
        fontFamily: 'system-ui, sans-serif',
        fontSize: TEXT.size.label,
        color: COLORS.text,
      })
      .setOrigin(headOrigin, 0)
      .setDepth(DEPTH.ui + 1);
    fitText(name, headWidth, 0);
    parts.push(name);
    ty += name.displayHeight + 2;

    const level = this.payload.levels?.[skill];
    const badge = owned ? fill(copy.upgrade, { level: level ?? 1 }) : copy.new;
    const tags = SKILLS[skill].tags.map((tag) => tagName(tag)).join(' · ');
    const meta = this.add
      .text(headX, ty, `${badge}   ${tags}`, {
        fontFamily: 'system-ui, sans-serif',
        fontSize: TEXT.size.hint,
        color: owned ? COLORS.accent : COLORS.gearText,
      })
      .setOrigin(headOrigin, 0)
      .setDepth(DEPTH.ui + 1);
    // One line, shrunk to fit (0.153): wrapped, a longer language's tags took
    // three lines and pushed the rest out of the card.
    fitText(meta, headWidth, 0);
    parts.push(meta);
    ty += meta.displayHeight + 6;
    if (layout === 'header') {
      ty = Math.max(ty, top + 10 + iconSize + 6);
    }

    const note = this.payload.notes?.[skill];
    // What holding it gives is a line of its own, never cut: as part of the
    // body it was the first thing the line cap took ("Held — 10% less").
    const held = note ? '' : heldBonusText(skill);
    if (held) {
      const heldLine = this.add
        .text(textX, ty, held, { fontFamily: 'system-ui, sans-serif', fontSize: TEXT.size.hint, color: COLORS.muted })
        .setOrigin(origin, 0)
        .setDepth(DEPTH.ui + 1);
      fitText(heldLine, textWidth, 0);
      parts.push(heldLine);
      ty += heldLine.displayHeight + 2;
    }
    const body = this.add
      .text(textX, ty, note ? note.text : skillSummary(skill), {
        fontFamily: 'system-ui, sans-serif',
        fontSize: TEXT.size.hint,
        color: note?.warn ? COLORS.warnText : note ? COLORS.text : COLORS.muted,
        align: layout === 'side' ? 'left' : 'center',
        wordWrap: { width: textWidth },
      })
      .setOrigin(origin, 0)
      .setDepth(DEPTH.ui + 1);
    parts.push(body);
    const room = y + h / 2 - 8 - ty;
    let more: Phaser.GameObjects.Rectangle | undefined;
    if (paged && body.height > room + 1) {
      // The words to the last line that leaves room for the button, then …
      const { height: moreH } = SKILL_PICK_LAYOUT.more;
      this.cutWords(body, room - moreH - 6);
      more = this.addMoreButton(index, x, y + h / 2 - 8 - moreH / 2, w - 20, moreH, parts);
    } else {
      this.fitBody(body, room, paged ? Infinity : 4);
    }

    panel.on(Phaser.Input.Events.GAMEOBJECT_POINTER_OVER, () => {
      if (!this.picked && !this.detail) {
        this.selected = index;
        this.refresh();
      }
    });
    // On one page a press takes the card (a steering finger slid over it
    // picks nothing, 0.151). Over pages a press may be the start of a swipe,
    // so the card is taken where the press is let go, if it did not slide.
    panel.on(Phaser.Input.Events.GAMEOBJECT_POINTER_DOWN, () => {
      if (this.pages > 1) {
        this.pressed = index;
      } else {
        this.pick(index);
      }
    });
    panel.on(Phaser.Input.Events.GAMEOBJECT_POINTER_UP, (pointer: Phaser.Input.Pointer) => {
      if (this.pages > 1 && this.pressed === index && !this.slid(pointer)) {
        this.pick(index);
      }
    });

    for (const part of parts) {
      this.restX.set(part, part.x);
    }
    return { skill, panel, name, parts, body, cut: more !== undefined, more, page, x, y };
  }

  /**
   * The words cut to the lines the card has room for, and to `cap` lines
   * (four on a single page, as it always was). Over pages the card was made
   * tall enough for every line (planPages), so nothing is cut there unless
   * no grid could hold them. The line height is the label's own: the game
   * font's lines are taller than its size says.
   */
  private fitBody(body: Phaser.GameObjects.Text, room: number, cap: number): void {
    const lines = body.getWrappedText(body.text).length;
    if (body.height <= room + 1 && lines <= cap) {
      return;
    }
    const fits = Math.min(cap, Math.floor(room / (body.height / Math.max(1, lines))));
    if (fits < 1) {
      // Emptied, not hidden: turning to its page shows every part again.
      body.setText('');
    } else {
      body.setMaxLines(fits);
    }
  }

  /** The words cut to the lines that fit `room`, the last ending in …. */
  private cutWords(body: Phaser.GameObjects.Text, room: number): void {
    const wrapped = body.getWrappedText(body.text);
    const perLine = body.height / Math.max(1, wrapped.length);
    const keep = Math.max(1, Math.floor(room / perLine));
    if (keep >= wrapped.length) {
      return;
    }
    const lines = wrapped.slice(0, keep).map((line) => line.trimEnd());
    // Room for the …: a character or two off the last line.
    const last = lines[keep - 1] ?? '';
    lines[keep - 1] = `${last.slice(0, Math.max(0, last.length - 2)).trimEnd()}…`;
    body.setText(lines.join('\n')).setMaxLines(keep);
  }

  /**
   * 전체 보기 ▼ at the foot of a cut card: a button of its own over the card,
   * so a press on it opens the words and never takes the card.
   */
  private addMoreButton(
    index: number,
    x: number,
    y: number,
    maxWidth: number,
    h: number,
    parts: CardView['parts'],
  ): Phaser.GameObjects.Rectangle {
    const label = this.add
      .text(x, y, t().skillPick.more, { fontFamily: 'system-ui, sans-serif', fontSize: TEXT.size.hint, color: COLORS.accent })
      .setOrigin(0.5)
      .setDepth(DEPTH.ui + 3);
    fitText(label, maxWidth - 12, 0);
    const plate = this.add
      .rectangle(x, y, Math.min(maxWidth, label.displayWidth + 20), h, COLORS.panelActive, 1)
      .setStrokeStyle(1, COLORS.accentFill, 1)
      .setDepth(DEPTH.ui + 2)
      .setInteractive({ useHandCursor: true });
    plate.on(Phaser.Input.Events.GAMEOBJECT_POINTER_DOWN, () => {
      this.pressed = -1;
      this.selected = index;
      this.refresh();
      this.openDetail(index);
    });
    parts.push(plate, label);
    return plate;
  }

  /**
   * The 전체 보기 window over the cards: the card's picture, name, badge, what
   * holding it gives and every word of it, with 이 스킬 선택 (Space, Enter)
   * and 닫기 (Esc, Tab, or a press outside it). Public so a test can.
   */
  public openDetail(index: number): void {
    const card = this.cards[index];
    if (!card || this.picked || this.detail) {
      return;
    }
    const { width, height } = this.scale;
    const look = SKILL_PICK_LAYOUT.detail;
    const copy = t().skillPick;
    const skill = card.skill;
    const owned = this.payload.owned.includes(skill);
    const depth = DEPTH.ui + 10;
    const objects: Phaser.GameObjects.GameObject[] = [];
    const w = Math.min(width - 32, look.maxWidth);
    const inner = w - look.pad * 2;

    // Everything under it is covered; a press on the cover closes it.
    const cover = this.add.rectangle(0, 0, width, height, 0x05070b, 0.7).setOrigin(0, 0).setDepth(depth).setInteractive();
    cover.on(Phaser.Input.Events.GAMEOBJECT_POINTER_DOWN, () => this.closeDetail());
    objects.push(cover);

    const texts: Phaser.GameObjects.Text[] = [];
    const line = (text: string, size: string, color: string, wrap = false): Phaser.GameObjects.Text => {
      const label = this.add
        .text(width / 2, 0, text, {
          fontFamily: 'system-ui, sans-serif',
          fontSize: size,
          color,
          align: 'center',
          ...(wrap ? { wordWrap: { width: inner } } : {}),
        })
        .setOrigin(0.5, 0)
        .setDepth(depth + 2);
      if (!wrap) {
        fitText(label, inner, 0);
      }
      texts.push(label);
      objects.push(label);
      return label;
    };
    const level = this.payload.levels?.[skill];
    const tags = SKILLS[skill].tags.map((tag) => tagName(tag)).join(' · ');
    const name = line(skillName(skill), TEXT.size.heading, COLORS.text);
    const meta = line(`${owned ? fill(copy.upgrade, { level: level ?? 1 }) : copy.new}   ${tags}`, TEXT.size.hint, owned ? COLORS.accent : COLORS.gearText);
    const note = this.payload.notes?.[skill];
    const heldText = note ? '' : heldBonusText(skill);
    const held = heldText ? line(heldText, TEXT.size.hint, COLORS.muted, true) : null;
    const body = line(note ? note.text : skillSummary(skill), TEXT.size.body, note?.warn ? COLORS.warnText : COLORS.text, true);

    const iconSize = SKILL_ICON_SIZE.card;
    const { buttonWidth, buttonHeight } = look;
    const gap = 8;
    const contentH = iconSize + gap + name.displayHeight + 4 + meta.displayHeight + gap
      + (held ? held.displayHeight + gap : 0) + body.displayHeight + gap * 2 + buttonHeight;
    const h = Math.min(height - 24, contentH + look.pad * 2);
    const top = height / 2 - h / 2;
    const panel = this.add
      .rectangle(width / 2, height / 2, w, h, COLORS.panel, 1)
      .setStrokeStyle(3, COLORS.accentFill, 1)
      .setDepth(depth + 1)
      .setInteractive();
    objects.push(panel);

    let y = top + look.pad;
    const icon = SKILL_ICONS[skill];
    if (icon && this.textures.exists(icon.key)) {
      objects.push(this.add.image(width / 2, y + iconSize / 2, icon.key).setDisplaySize(iconSize, iconSize).setDepth(depth + 2));
    }
    y += iconSize + gap;
    name.setY(y);
    y += name.displayHeight + 4;
    meta.setY(y);
    y += meta.displayHeight + gap;
    if (held) {
      held.setY(y);
      y += held.displayHeight + gap;
    }
    body.setY(y);

    // The two buttons along the foot: take it, or put the window away.
    const buttonY = top + h - look.pad - buttonHeight / 2;
    const bw = Math.min(buttonWidth, (inner - gap) / 2);
    const button = (x: number, text: string, color: string, onPress: () => void): Phaser.GameObjects.Rectangle => {
      const plate = this.add
        .rectangle(x, buttonY, bw, buttonHeight, COLORS.panelActive, 1)
        .setStrokeStyle(2, COLORS.accentFill, 1)
        .setDepth(depth + 2)
        .setInteractive({ useHandCursor: true });
      const label = this.add
        .text(x, buttonY, text, { fontFamily: 'system-ui, sans-serif', fontSize: TEXT.size.body, color })
        .setOrigin(0.5)
        .setDepth(depth + 3);
      fitText(label, bw - 12, 0);
      plate.on(Phaser.Input.Events.GAMEOBJECT_POINTER_DOWN, onPress);
      objects.push(plate, label);
      return plate;
    };
    const pickButton = button(width / 2 - bw / 2 - gap / 2, copy.detailPick, COLORS.text, () => this.pick(index));
    const closeButton = button(width / 2 + bw / 2 + gap / 2, copy.detailClose, COLORS.muted, () => this.closeDetail());
    // The one Space takes glows.
    pickButton.setData('focus', true);
    this.detail = { index, objects, pickButton, closeButton, body };
  }

  /** Puts the 전체 보기 window away. Public so a test can. */
  public closeDetail(): void {
    if (!this.detail) {
      return;
    }
    for (const object of this.detail.objects) {
      object.destroy();
    }
    this.detail = null;
  }

  private refresh(): void {
    this.cards.forEach((card, index) => {
      const active = index === this.selected;
      card.panel.setFillStyle(active ? COLORS.panelActive : COLORS.panel, 1);
      card.panel.setStrokeStyle(active ? 3 : 2, active ? COLORS.accentFill : COLORS.panelEdge, 1);
      card.name.setColor(active ? COLORS.text : COLORS.muted);
    });
  }

  /** Moves the cursor to a card, turning to its page if it is on another. */
  private moveTo(index: number): void {
    const to = Math.max(0, Math.min(this.cards.length - 1, index));
    const page = Math.floor(to / this.perPage);
    const from = page === this.page ? 0 : Math.sign(page - this.page);
    this.selected = to;
    if (from !== 0) {
      this.showPage(page, from);
    }
    this.refresh();
  }

  private onKeyDown(event: KeyboardEvent): void {
    // `repeat` filters a direction that was already held when this opened.
    if (this.picked || event.repeat || !this.unlocked) {
      return;
    }

    if (this.detail) {
      if (CONFIRM_CODES.includes(event.code)) {
        this.pick(this.detail.index);
      } else if (event.code === 'Escape' || event.code === 'Tab') {
        event.preventDefault?.();
        this.closeDetail();
      }
      return;
    }
    if (event.code === 'Tab') {
      // 전체 보기 of the card under the cursor (any card: the window is the whole of it).
      event.preventDefault?.();
      this.openDetail(this.selected);
      return;
    }
    const first = this.page * this.perPage;
    const last = Math.min(this.cards.length, first + this.perPage) - 1;
    const numbered = NUMBER_CODES.indexOf(event.code);
    if (numbered >= 0) {
      // The page's own cards, counted from its first.
      if (first + numbered <= last) {
        this.pick(first + numbered);
      }
      return;
    }
    if (LEFT_CODES.includes(event.code)) {
      // Past the page's first card, on to the page before.
      this.moveTo(this.selected - 1);
    } else if (RIGHT_CODES.includes(event.code)) {
      this.moveTo(this.selected + 1);
    } else if (UP_CODES.includes(event.code)) {
      if (this.selected - this.columns >= first) {
        this.moveTo(this.selected - this.columns);
      }
    } else if (DOWN_CODES.includes(event.code)) {
      this.moveTo(Math.min(last, this.selected + this.columns));
    } else if (PAGE_BACK_CODES.includes(event.code)) {
      this.turnPage(-1);
    } else if (PAGE_ON_CODES.includes(event.code)) {
      this.turnPage(1);
    } else if (CONFIRM_CODES.includes(event.code)) {
      this.pick(this.selected);
    } else if (event.code === 'Escape') {
      if (this.payload.onBack) {
        this.back();
      } else {
        this.discard();
      }
    }
  }
}
