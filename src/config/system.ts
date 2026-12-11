import type { SkillId } from '@/weapons/skills';
import type { EnemyKind } from '@/config/balance';

/** When an enemy kind makes a sound of its own. */
export type EnemySoundPart = 'appear' | 'death' | 'cast';

export interface EnemySound {
  readonly files: readonly string[];
  readonly volume: number;
  readonly gapMs?: number;
}

/**
 * Engine wiring: canvas and world size, scene keys, where saves and
 * settings live, frame pacing, and the paths to the audio files. These are
 * plumbing rather than tuning.
 */

export const GAME_WIDTH = 960;

export const GAME_HEIGHT = 540;

/** The arena is larger than the viewport; the camera follows the player. */
export const WORLD = {
  width: 2400,
  height: 2400,
} as const;

/**
 * Scene keys. They live here so two scenes can hand off to each other
 * without importing each other's class, which would be a cycle.
 */
export const SCENES = {
  boot: "BootScene",
  menu: "MenuScene",
  game: "GameScene",
  upgrade: "UpgradeScene",
  pause: "PauseScene",
  settings: "SettingsScene",
  credits: "CreditsScene",
  info: "InfoScene",
  confirm: "ConfirmScene",
  gameOver: "GameOverScene",
  inventory: "InventoryScene",
  forge: "ForgeScene",
  orb: "OrbScene",
  bones: "BoneScene",
  passives: "PassiveScene",
  ranking: "RankingScene",
  skillPick: "SkillPickScene",
  rankEntry: "RankEntryScene",
  account: "AccountScene",
  conflict: "ConflictScene",
  filter: "FilterScene",
  autoPick: "AutoPickScene",
  tuning: "TuningScene",
  podium: "PodiumScene",
} as const;

/**
 * The seal on the records a player could gain by editing (systems/Seal.ts).
 * `pepper` is mixed into every seal; `graceUntil` is when a record written
 * before the seal (none on it) stops being taken: 30 days after the seal
 * shipped, for every player to have loaded the game once since.
 */
/**
 * ★ 언어 선택 (2026-10-20, the user's ask): off until the official release.
 * While `choosable` is false the game runs in `fixed` whatever a browser
 * stored or reports, and 설정 has no Language row. Everything else is built
 * for every language as before — four locales kept in step, every word
 * through t() — so turning this back on is the only step at launch.
 */
export const LOCALE = {
  choosable: true,
  fixed: 'ko',
} as const;

export const SEAL = {
  pepper: 'es:7d1f:salt-of-the-exile:c41b',
  graceUntil: Date.UTC(2026, 10, 19),
} as const;

/** Keys the browser keeps our state under. Bump the suffix to invalidate. */
/**
 * Keys no longer read by anything, cleared on load (main.ts): the purse,
 * since gold went in 0.90.
 */
export const RETIRED_STORAGE: readonly string[] = ["exiled-survivors:gold:v1"];

export const STORAGE = {
  settings: "exiled-survivors:settings:v1",
  save: "exiled-survivors:save:v1",
  /** The equipment stash, which outlives any one run. */
  gear: "exiled-survivors:gear:v2",
  /** The passive tree, which outlives it too. */
  passives: "exiled-survivors:passives:v1",
  /** 철광석: what 분해 gives and 제작 spends (0.90). */
  ore: "exiled-survivors:ore:v1",
  /** The 구슬 drawer, which outlives a run beside the stash. */
  orbs: "exiled-survivors:orbs:v1",
  /** And the 뼈다귀 drawer, spent one run at a time. */
  bones: "exiled-survivors:bones:v1",
  /** The local ranking, until there is a shared one. */
  ranking: "exiled-survivors:ranking:v1",
  /** 내 기록: this player's own best runs, entered on the board or not. */
  personal: "exiled-survivors:personal:v1",
  /** The name, emoji and flag last entered on the ranking, to start on next time. */
  rankName: "exiled-survivors:rank-name:v1",
  /**
   * A run handed in to the ranking and not yet answered (0.113): written
   * before the request goes, cleared when the server answers, handed in
   * again on the next look at the board if the page went first.
   */
  rankOutbox: "exiled-survivors:rank-outbox:v1",
  /** The account's run the server last took today, and when (0.113): kept on any board read before it. */
  rankMine: "exiled-survivors:rank-mine:v1",
  /** 아이템 필터: the drops switched off. */
  itemFilter: "exiled-survivors:item-filter:v1",
  /** 전술 교본 (0.147): the order a run chooses in, and whether runs use it. */
  autoPick: "exiled-survivors:auto-pick:v1",
  /** Which account this browser's records were last synced with, and when. */
  sync: "exiled-survivors:sync:v1",
  /** That this browser (or account) has had 0.80's gift (ROLLBACK_GIFT). */
  rollbackGift: "exiled-survivors:gift-rollback:v1",
  /** And 0.81's: every passive's points (ROLLBACK_GIFT.passivesToMax), given apart so 0.80's takers get it too. */
  passiveGift: "exiled-survivors:gift-passives:v1",
  /** The board's day 어제의 랭킹 was last seen on, on this device. */
  podiumSeen: "exiled-survivors:podium-seen:v1",
  /**
   * A run waiting to be put on the ranking across a sign-in (sessionStorage:
   * it only has to outlive the trip to the provider and back).
   */
  pendingRank: "exiled-survivors:pending-rank",
} as const;

/**
 * 랭킹 — the best runs by damage dealt. Kept on this device for now; when it
 * becomes a board shared between players, the store behind it changes and
 * this shape does not.
 */
export const RANKING = {
  /** How many places it keeps. */
  size: 20,
  /** A name is up to this many letters, A to Z. */
  nameLength: 3,
  /** What the letter slots step through. The blank is "no letter here". */
  letters: ' ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  /** The one emoji a name may carry, picked from these. The blank is none. */
  emoji: ['', '😀', '😎', '🔥', '💀', '👑', '⚔️', '🐉', '👻', '🍀', '⭐', '💎', '🦊', '🐱'],
  /**
   * The flags a name may fly, by ISO code. Drawn at boot rather than written
   * as emoji: Windows has no flag emoji and would show "KR" in letters.
   * The blank is none.
   */
  flags: ['', 'KR', 'JP', 'CN', 'US', 'IN', 'TH', 'CA', 'MX', 'RU', 'TW'],
  /**
   * The board shared between players: the game's own Worker (server/), on
   * the same address as the game. When it cannot be reached the board falls
   * back to this device's records.
   */
  shared: {
    enabled: true as boolean,
    /** Same origin as the game, so it needs no CORS and no second domain. */
    url: '/api/ranking',
    /** 어제의 랭킹: the day before's first three (and `/seen` to say it was shown). */
    podiumUrl: '/api/ranking/podium',
    /** 지난 랭킹: one finished day's board, `?day=` its start (RANKING.history). */
    historyUrl: '/api/ranking/history',
    /**
     * The first board day 어제의 랭킹 shows (rankingDayStart, 10/18 KST): the
     * days before it were decided by hand afterwards (JSM's 10/17 cups) and
     * the board's order there no longer says who placed where.
     */
    podiumSince: 1792267200000,
    /** A request that takes longer than this is given up on. */
    timeoutMs: 6000,
    /** Above this a damage figure is not believed, and is not shown. */
    maxDamage: 1e10,
    /**
     * Turnstile's public site key: an invisible check that a person, not a
     * script, is handing a run in. Empty means no check is asked for — the
     * server only demands one once its secret is set.
     */
    turnstileSiteKey: '0x4AAAAAAFXSrV0Ay68wbrSe' as string,
  },
  /**
   * The shared board starts over every day at this hour, in the time zone
   * `utcOffsetHours` from UTC — 03:00 in Korea. 내 기록 does not.
   * Until `earlier.until` it was `earlier.hour` (05:00); the board that began
   * then ran its full day, and the next one began as it ended and ran to the
   * first 03:00 — 22 hours (0.145, the user's ask, 2026-10-27).
   */
  dailyReset: { hour: 3, utcOffsetHours: 9, earlier: { hour: 5, until: Date.UTC(2026, 9, 27, 20, 0, 0) } },
  /**
   * 이상치 검토, for the admin on the 랭킹 screen. Every run still goes on the
   * board at once; one is marked an outlier when its damage is at least
   * `factor` times the median of other accounts' runs whose length is within
   * `timeWindow` of its own (±25%), over the last `lookbackDays`. With fewer
   * than `minPeers` such runs there is nothing to compare it with, and it is
   * not marked. The Worker and the screen read the same numbers.
   */
  review: { factor: 10, timeWindow: 0.25, minPeers: 3, lookbackDays: 14 },
  /**
   * 지난 랭킹 (0.165, the user's ask): the 랭킹 screen steps back through this
   * many finished days' boards. The Worker hands out no day older.
   */
  history: { days: 14 },
  /**
   * Whether the end of a run that made the board asks for a name at once.
   * The test harness turns it off so the end screen is what it expects;
   * test-ranking turns it back on.
   */
  promptOnDeath: true as boolean,
} as const;

/**
 * 실시간 업데이트 — how an open page finds out a new version is out
 * (systems/LiveUpdate.ts). It reloads only on the title screen.
 */
export const LIVE_UPDATE = {
  /** How often an open page asks. A static file: it costs nothing. */
  checkEveryMs: 5 * 60_000,
  /** The file every build ships, naming itself. */
  path: 'version.json',
  /** How long the title says it is updating before it reloads. */
  noticeMs: 1200,
} as const;

const DAY_MS = 86_400_000;

/** The start of the day `now` is in, for days that start at `hour` local time. */
function dayStartAt(now: number, hour: number): number {
  const shift = (RANKING.dailyReset.utcOffsetHours - hour) * 3_600_000;
  return Math.floor((now + shift) / DAY_MS) * DAY_MS - shift;
}

/**
 * When the shared board's current day began, in ms since the epoch. A day is
 * not always 24 hours (the move to 03:00 made one of 22), so step from one
 * to the next with nextRankingReset / previousRankingDay, never ± a day.
 */
export function rankingDayStart(now: number): number {
  const { hour, earlier } = RANKING.dailyReset;
  if (now < earlier.until) {
    return dayStartAt(now, earlier.hour);
  }
  return Math.max(earlier.until, dayStartAt(now, hour));
}

/** When the shared board next starts over. */
export function nextRankingReset(now: number): number {
  const { hour, earlier } = RANKING.dailyReset;
  if (now < earlier.until) {
    return Math.min(earlier.until, dayStartAt(now, earlier.hour) + DAY_MS);
  }
  return dayStartAt(now, hour) + DAY_MS;
}

/** The start of the board's day before the one that starts at `dayStart`. */
export function previousRankingDay(dayStart: number): number {
  return rankingDayStart(dayStart - 1);
}

/**
 * The finished days 지난 랭킹 reaches, newest first: yesterday's start, then
 * the day before's, RANKING.history.days of them. The Worker and the screen
 * read the same list.
 */
export function recentRankingDays(now: number): number[] {
  const days: number[] = [];
  let day = rankingDayStart(now);
  for (let i = 0; i < RANKING.history.days; i += 1) {
    day = previousRankingDay(day);
    days.push(day);
  }
  return days;
}

/** The hour, local to the board, it next starts over at. */
export function rankingResetHour(now: number): number {
  return new Date(nextRankingReset(now) + RANKING.dailyReset.utcOffsetHours * 3_600_000).getUTCHours();
}

/**
 * 계정 — optional sign-in. Signed in, the player's records are copied to the
 * server and follow them between devices, and runs can go on the ranking.
 */
export const ACCOUNT = {
  enabled: true as boolean,
  /** How often a signed-in browser checks for changes to upload. */
  syncEveryMs: 20_000,
  /** A request that takes longer than this is given up on. */
  timeoutMs: 8_000,
  /** The privacy policy and data-deletion pages, served beside the game. */
  privacyUrl: '/privacy.html',
  deletionUrl: '/data-deletion.html',
  /**
   * The keys that never travel: the board is the server's, and the sync note
   * belongs to one browser.
   */
  // The admin's 밸런스 draft is this browser's experiment, not a record.
  localOnly: [
    "exiled-survivors:ranking:v1",
    // This device's run in flight, and the run it saw taken: neither is a record.
    "exiled-survivors:rank-outbox:v1",
    "exiled-survivors:rank-mine:v1",
    "exiled-survivors:sync:v1",
    "exiled-survivors:tuning-draft:v1",
    "exiled-survivors:tuning-shared:v1",
    // Written by every device each morning: synced, it would set them at odds.
    // The account keeps its own (users.podium_seen).
    "exiled-survivors:podium-seen:v1",
  ] as readonly string[],
} as const;

export const SAVE = {
  /** How often a run writes itself out while playing. */
  autosaveMs: 10_000,
} as const;

/** Bounds for the adjustable settings. */
export const SETTINGS_RANGE = {
  joystickScale: { min: 0.6, max: 1.8, step: 0.1 },
  bgmVolume: { min: 0, max: 1, step: 0.1 },
  /** Scales every effect's own volume (skills, drops, the horn, the 인벤토리's), 1 as mixed. */
  sfxVolume: { min: 0, max: 1, step: 0.1 },
} as const;

/** Tilt steering, for phones held flat-ish in two hands. */
export const TILT = {
  /** Degrees away from the held-still baseline that read as a full push. */
  fullTiltDeg: 22,
  /** Anything inside this reads as level, so a resting hand does not drift. */
  deadZoneDeg: 3.5,
  /** Smoothing on the raw sensor, 0-1 per frame. */
  smoothing: 0.25,
} as const;

/** Frame pacing. Everything in game logic runs off a clamped delta. */
export const TIMING = {
  /** Upper bound on the delta handed to game logic, in ms. */
  maxDeltaMs: 50,
} as const;

/** Enemies push each other apart instead of running full collisions. */
export const SEPARATION = {
  /**
   * How much room a pair keeps, as a share of their own two sizes. One flat
   * radius meant a 거구 sat half inside another 거구 while two 질주 had a
   * gap: the distance has to come off the pair, not off a constant.
   */
  spacing: 1.05,
  /** A floor under that, so the smallest two still do not share a pixel. */
  minDistance: 14,
  /**
   * And how much room they keep from the survivor, on the same reading of
   * their two sizes. Deliberately less than they keep from each other:
   * contact damage is an overlap, so an enemy that cannot touch the player
   * cannot hurt them either. This is enough to stop one sitting dead centre
   * on the sprite, and not enough to call off the fight.
   */
  playerSpacing: 0.6,
  /** Fraction of the overlap resolved per frame; 1 separates immediately. */
  strength: 0.7,
  /**
   * Spatial-hash cell size. Must be >= the largest distance kept above, or
   * the 3x3 lookup misses pairs: two 우두머리 want 44 x 1.05 of room.
   */
  cellSize: 48,
} as const;

export const DEBUG = {
  /**
   * The dev server opens the F1 tools to anyone; the deployed game only to an
   * account the server names (ADMIN_USERS). True here tries the deployed rule
   * on the dev server — a test does, and puts it back.
   */
  gatedInDev: false,
  /** Enemies added per press of the stress-test key. */
  stressSpawnCount: 100,
  /** Frames averaged for the frame-time readout. */
  sampleFrames: 60,
} as const;

/** How rare a drop is, which is what it sounds like when it lands. */
/** How rare a drop is, quietest first. 신화 since 0.91: the loudest look, which 희귀 had before. */
export type DropTier = 'normal' | 'magic' | 'rare' | 'mythic';

export const AUDIO = {
  /**
   * What a drop sounds like, by its tier (0.111, the user's ladder — see
   * DROP_LABEL.tiers): 일반 its clip, 마법 its own, 희귀 the hit with its
   * swell behind (one mixed file, nothing to keep in step), 신화 the
   * extreme-rare clip (cut from assets-src/drops/extremeRareDrop.ogg). A
   * 제단 is silent whatever it offers. Where every clip comes from:
   * assets/CREDITS.txt.
   */
  drops: {
    normal: { key: "sfx-drop-normal", file: "assets/normalDrop.mp3", volume: 0.55 },
    magic: { key: "sfx-drop-magic", file: "assets/magicDrop.mp3", volume: 0.5 },
    rare: { key: "sfx-drop-rare", file: "assets/rareDrop.mp3", volume: 0.6 },
    // 20% down in 0.114 (the user found it too loud; 0.6 before).
    mythic: { key: "sfx-drop-extreme", file: "assets/extremeRareDrop.mp3", volume: 0.48 },
  } as Record<DropTier, { readonly key: string; readonly file: string; readonly volume: number } | null>,
  /**
   * How many 속성 a weapon needs to be the next rarity up. One ladder: it
   * is what the drop is labelled as and what it sounds like when it lands,
   * so the two can never disagree.
   */
  dropTiers: {
    // 0.91 (the user's ask): 2 마법 (blue), 3–4 희귀 (yellow), 5–6 신화 (red).
    magicFrom: 2,
    rareFrom: 3,
    mythicFrom: 5,
  } as const,
  /**
   * Background music. 5.6MB, so it is fetched after the menu is already on
   * screen rather than held in front of the first frame.
   */
  /** "Constance", Kevin MacLeod (incompetech.com), CC BY 4.0: named in 제작자 정보. */
  bgm: {
    key: "bgm-main",
    file: "assets/Constance.mp3",
    defaultVolume: 0.35,
  },
  /**
   * Per-skill sound. Several recordings for one skill are variants: each
   * use picks one at random. They are small, so they load at boot.
   */
  skills: {
    meleeStrike: {
      files: ['assets/attack1.mp3', 'assets/attack2.mp3', 'assets/attack3.mp3'],
      volume: 0.45,
    },
    chainLightning: {
      // The file is spelled "Lightening"; matched here rather than renamed.
      files: ['assets/chainLightening1.mp3'],
      volume: 0.45,
    },
    fireball: { files: ['assets/fireball.mp3'], volume: 0.4 },
    iceSpear: { files: ['assets/iceSpear.mp3'], volume: 0.4 },
    // The orbs touch something most frames, so this one is held well apart.
    voidOrb: { files: ['assets/voidSphere.mp3'], volume: 0.35, gapMs: 600 },
    // No clip of its own yet: it borrows 연쇄번개's crack, a little quieter.
    thunderStrike: { files: ['assets/chainLightening1.mp3'], volume: 0.35, gapMs: 200 },
    // No clip of its own yet: 얼음창's, quiet and held apart, for a little gun.
    drone: { files: ['assets/iceSpear.mp3'], volume: 0.22, gapMs: 140 },
    // No clip of its own yet: 공허구체's hum, quieter.
    poisonNova: { files: ['assets/voidSphere.mp3'], volume: 0.3, gapMs: 300 },
    // No clip of its own yet: 공허구체's hum, quiet and well apart — the beam hurts several times a second.
    beam: { files: ['assets/voidSphere.mp3'], volume: 0.2, gapMs: 450 },
    // No clips of their own yet (0.172): 내려찍기 lands with 화염구's burst,
    // 회전베기 cuts with 타격's swings, a little quieter — it goes round every second.
    groundSlam: { files: ['assets/fireball.mp3'], volume: 0.45 },
    whirlwind: { files: ['assets/attack1.mp3', 'assets/attack2.mp3', 'assets/attack3.mp3'], volume: 0.35 },
  } as Partial<
    Record<
      SkillId,
      { readonly files: readonly string[]; readonly volume: number; readonly gapMs?: number }
    >
  >,
  /** A skill cannot be heard again inside this, however fast it attacks. */
  minGapMs: 70,
  /**
   * An enemy kind's own sounds: walking in, dying, and throwing its ring.
   * Variants as a skill's are (one at random, never twice running), and
   * each part rests `gapMs` so a crowd of them is not a wall of noise.
   * The 키메라's are cut from one hydra recording by
   * tools/make-chimera-sfx.py (source in assets-src/chimera).
   */
  enemies: {
    chimera: {
      appear: { files: ['assets/chimeraAppear.mp3'], volume: 0.6, gapMs: 1500 },
      death: { files: ['assets/chimeraDeath.mp3'], volume: 0.55, gapMs: 400 },
      cast: { files: ['assets/chimeraCast1.mp3', 'assets/chimeraCast2.mp3'], volume: 0.5, gapMs: 500 },
    },
  } as Partial<Record<EnemyKind, Partial<Record<EnemySoundPart, EnemySound>>>>,
  /** The horn when a 우두머리 walks in. */
  bossAlert: {
    key: 'sfx-boss-alert',
    file: 'assets/bossAlert.mp3',
    volume: 0.6,
  },
  /**
   * A choice coming up mid-run (0.157, the user's ask): a level-up's cards,
   * a 무작위 스킬's, a 재능의 파편's — and the same when 전술 교본 takes it
   * for the player. Not the run's first skill. Levelled to sit with the drops.
   */
  choice: {
    key: 'sfx-choice',
    file: 'assets/powerUp.mp3',
    volume: 0.3,
  },
} as const;

/**
 * How the canvas is sized for the window it lands in. The numbers are in
 * game units: see systems/Viewport.ts for how they are turned into a size.
 */
export const VIEWPORT = {
  /** The short side on a desktop — the shape the game was laid out in. */
  designShortSide: 540,
  /** Never smaller than this, or a menu has nowhere to go. */
  minShortSide: 420,
  /** Bounds on long ÷ short, so neither a square nor an ultrawide goes odd. */
  minAspect: 1.2,
  maxAspect: 2.2,
} as const;
