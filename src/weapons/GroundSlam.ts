import Phaser from 'phaser';

import { DEPTH, GROUND_SLAM, GROUND_SLAM_FX } from '@/config';
import type { Enemy } from '@/entities/Enemy';
import { sfx } from '@/systems/Sfx';
import { SKILLS } from '@/weapons/skills';
import { CastRepeat, type Weapon, type WeaponContext } from '@/weapons/Weapon';

/** A wave still to go out from where a blow landed (2차 각성). */
interface Aftershock {
  readonly x: number;
  readonly y: number;
  readonly radius: number;
  readonly damage: number;
  leftMs: number;
}

/** One blow, or its aftershock, as it is drawn: cracks and stones rolled as it lands. */
interface Quake {
  readonly x: number;
  readonly y: number;
  readonly radius: number;
  /** The aftershock is the ring alone. */
  readonly bare: boolean;
  readonly cracks: readonly { readonly angle: number; readonly reach: number; readonly bend: number }[];
  readonly stones: readonly { readonly angle: number; readonly reach: number; readonly size: number }[];
  ageMs: number;
}

/** How far `enemy`'s drawn edge is from (x, y): 0 when the point is inside it. */
function gapTo(enemy: Enemy, x: number, y: number): number {
  return Math.max(0, Phaser.Math.Distance.Between(x, y, enemy.x, enemy.y) - enemy.shownRadius);
}

/**
 * 내려찍기 (0.172): a slow, heavy blow on the ground under the survivor.
 * Everything whose drawn edge is within the skill's range takes the hit —
 * whole at the middle, falling evenly to `GROUND_SLAM.edgeShare` of it at
 * the rim — and is 기절 for `stunMs` (Enemy.stun; a 키메라 shrugs it off,
 * and so does one stunned within the last `stunRestMs`; a 우두머리 is held
 * only `bossStunShare` of it).
 *
 * 각성: a 기절 enemy takes `stunAmplify` more from every hit while it lasts
 * (the blow that stuns it lands first, so not from that one). 2차 각성:
 * `aftershock.delayMs` later a second wave goes out from the same spot to
 * `radiusScale` × the range for `damageShare` of the hit, the same at any
 * distance, stunning no one.
 *
 * 반복 lands once more shortly after, as any cast; 가시 at once.
 *
 * Tags: 물리 · 공격 · 근접 · 범위.
 */
export class GroundSlam implements Weapon {
  public readonly definition = SKILLS.groundSlam;

  private readonly scene: Phaser.Scene;
  private readonly fx: Phaser.GameObjects.Graphics;
  private readonly marks: Phaser.GameObjects.Graphics;
  private readonly repeat = new CastRepeat();
  private readonly quakes: Quake[] = [];
  private sinceCastMs = 0;
  private clockMs = 0;
  /** Waves waiting to go out. Public for tests. */
  public readonly aftershocks: Aftershock[] = [];
  /** Blows landed. Public for tests. */
  public slams = 0;

  public constructor(scene: Phaser.Scene) {
    this.scene = scene;
    // The dust lies on the ground, under the enemies; the stars turn over their heads.
    this.fx = scene.add.graphics().setDepth(DEPTH.vfx);
    this.marks = scene.add.graphics().setDepth(DEPTH.vfx + 1);
  }

  /** 가시 (0.143): the next update casts, the cooldown run out. */
  public castNow(): void {
    this.sinceCastMs = Number.POSITIVE_INFINITY;
  }

  public update(delta: number, context: WeaponContext): void {
    this.clockMs += delta;
    this.sinceCastMs += delta;
    if (this.sinceCastMs >= context.cooldownMs) {
      const near = this.nearestInReach(context);
      if (near) {
        this.sinceCastMs = this.repeat.restart(context);
        context.onCast?.(near.x);
        this.slam(context);
      } else {
        // Hold the charge so the first enemy to step into reach is struck at once.
        this.sinceCastMs = context.cooldownMs;
      }
    }

    this.spreadAftershocks(delta, context);
    this.draw(delta, context);
  }

  /** The enemy whose drawn edge is nearest, if any is within the blow's reach. */
  private nearestInReach(context: WeaponContext): Enemy | undefined {
    let best: Enemy | undefined;
    let bestGap = context.range;
    for (const child of context.enemies.getChildren()) {
      const enemy = child as Enemy;
      if (!enemy.active) {
        continue;
      }
      const gap = gapTo(enemy, context.origin.x, context.origin.y);
      if (gap <= bestGap) {
        bestGap = gap;
        best = enemy;
      }
    }
    return best;
  }

  private slam(context: WeaponContext): void {
    const { x, y } = context.origin;
    const { range } = context;
    // Copy first: a kill recycles the enemy and changes the group's list.
    const caught: [Enemy, number][] = [];
    for (const child of context.enemies.getChildren()) {
      const enemy = child as Enemy;
      if (!enemy.active) {
        continue;
      }
      const gap = gapTo(enemy, x, y);
      if (gap <= range) {
        caught.push([enemy, range > 0 ? gap / range : 0]);
      }
    }
    for (const [enemy, away] of caught) {
      if (!enemy.active) {
        continue;
      }
      // Its life count is read first: a kill recycles the sprite, and the pool may hand it straight back.
      const lives = enemy.lives;
      context.hit(enemy, context.damage * (1 - (1 - GROUND_SLAM.edgeShare) * away));
      if (enemy.active && enemy.lives === lives) {
        // A 우두머리 is held a share of the time.
        const stunMs = GROUND_SLAM.stunMs * (enemy.isBoss ? GROUND_SLAM.bossStunShare : 1);
        enemy.stun(stunMs, context.mastered ? GROUND_SLAM.stunAmplify : 0, GROUND_SLAM.stunRestMs);
      }
    }

    if (context.masteredTwice) {
      const { delayMs, radiusScale, damageShare } = GROUND_SLAM.aftershock;
      this.aftershocks.push({ x, y, radius: range * radiusScale, damage: context.damage * damageShare, leftMs: delayMs });
    }
    this.slams += 1;
    this.quake(x, y, range, false);
    sfx.playSkill(this.scene, this.definition.id);
  }

  /** 2차 각성: each wave, once its wait is over, hurts everything it reaches. */
  private spreadAftershocks(delta: number, context: WeaponContext): void {
    for (let i = this.aftershocks.length - 1; i >= 0; i--) {
      const wave = this.aftershocks[i]!;
      wave.leftMs -= delta;
      if (wave.leftMs > 0) {
        continue;
      }
      this.aftershocks.splice(i, 1);
      const caught: Enemy[] = [];
      for (const child of context.enemies.getChildren()) {
        const enemy = child as Enemy;
        if (enemy.active && gapTo(enemy, wave.x, wave.y) <= wave.radius) {
          caught.push(enemy);
        }
      }
      for (const enemy of caught) {
        if (enemy.active) {
          context.hit(enemy, wave.damage);
        }
      }
      this.quake(wave.x, wave.y, wave.radius, true);
    }
  }

  /** A blow to draw: its cracks and stones rolled now, so each one looks its own. */
  private quake(x: number, y: number, radius: number, bare: boolean): void {
    const fx = GROUND_SLAM_FX;
    const cracks = bare
      ? []
      : Array.from({ length: fx.cracks }, (_, i) => ({
          angle: ((i + Math.random() * 0.7) / fx.cracks) * Math.PI * 2,
          reach: 0.55 + Math.random() * 0.4,
          bend: (Math.random() - 0.5) * 0.7,
        }));
    const stones = bare
      ? []
      : Array.from({ length: fx.stones }, () => ({
          angle: Math.random() * Math.PI * 2,
          reach: 0.35 + Math.random() * 0.7,
          size: 1.4 + Math.random() * 1.8,
        }));
    this.quakes.push({ x, y, radius, bare, cracks, stones, ageMs: 0 });
  }

  private drawQuake(quake: Quake): void {
    const fx = GROUND_SLAM_FX;
    const grow = Math.min(1, quake.ageMs / fx.growMs);
    const out = 1 - (1 - grow) * (1 - grow);
    const fade = quake.ageMs <= fx.growMs ? 1 : Math.max(0, 1 - (quake.ageMs - fx.growMs) / fx.fadeMs);
    const alpha = fade * (quake.bare ? fx.aftershockAlpha : 1);
    const r = quake.radius * out;
    const { x, y } = quake;

    // The dust thrown up, and the front of it going out.
    this.fx.fillStyle(fx.dust, fx.fillAlpha * alpha).fillCircle(x, y, r);
    this.fx.lineStyle(Math.max(1, fx.edgeWidth * (1.3 - out)), fx.color, 0.9 * alpha).strokeCircle(x, y, r);
    if (quake.bare) {
      return;
    }
    this.fx.lineStyle(1, fx.core, 0.5 * alpha).strokeCircle(x, y, r * 0.8);
    // The flash where it landed, only for an instant.
    if (quake.ageMs < fx.flashMs) {
      const t = quake.ageMs / fx.flashMs;
      this.fx.fillStyle(fx.core, 0.8 * (1 - t)).fillCircle(x, y, quake.radius * (0.2 + 0.2 * t));
    }
    // Cracks out from the middle, each with one kink in it.
    for (const crack of quake.cracks) {
      const mid = r * crack.reach * 0.5;
      const end = r * crack.reach;
      const mx = x + Math.cos(crack.angle + crack.bend * 0.5) * mid;
      const my = y + Math.sin(crack.angle + crack.bend * 0.5) * mid;
      const ex = x + Math.cos(crack.angle) * end;
      const ey = y + Math.sin(crack.angle) * end;
      this.fx.lineStyle(2, fx.crack, 0.75 * alpha).lineBetween(x, y, mx, my).lineBetween(mx, my, ex, ey);
    }
    // Stones thrown up: out with the front, hopping as they go.
    for (const stone of quake.stones) {
      const d = r * stone.reach;
      const hop = Math.sin(grow * Math.PI) * quake.radius * 0.12;
      this.fx
        .fillStyle(fx.color, alpha)
        .fillRect(x + Math.cos(stone.angle) * d - stone.size / 2, y + Math.sin(stone.angle) * d - hop - stone.size / 2, stone.size, stone.size);
    }
  }

  private draw(delta: number, context: WeaponContext): void {
    const fx = GROUND_SLAM_FX;
    this.fx.clear();
    for (let i = this.quakes.length - 1; i >= 0; i--) {
      const quake = this.quakes[i]!;
      quake.ageMs += delta;
      if (quake.ageMs >= fx.growMs + fx.fadeMs) {
        this.quakes.splice(i, 1);
        continue;
      }
      this.drawQuake(quake);
    }

    // 기절: little stars turning over its head.
    this.marks.clear();
    const turn = (this.clockMs / fx.starTurnMs) * Math.PI * 2;
    for (const child of context.enemies.getChildren()) {
      const enemy = child as Enemy;
      if (!enemy.active || !enemy.isStunned) {
        continue;
      }
      const r = enemy.shownRadius;
      for (let i = 0; i < fx.stars; i++) {
        const angle = turn + (i / fx.stars) * Math.PI * 2;
        // A flat ring seen from the side: wide across, shallow up and down.
        const sx = enemy.x + Math.cos(angle) * r * 0.7;
        const sy = enemy.y - r - 4 + Math.sin(angle) * 2.5;
        this.marks.fillStyle(fx.starColor, 0.95).fillCircle(sx, sy, fx.starSize);
        this.marks.fillStyle(fx.core, 1).fillCircle(sx, sy, fx.starSize * 0.45);
      }
    }
  }
}
