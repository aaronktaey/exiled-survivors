import Phaser from 'phaser';

import { DEPTH, WHIRLWIND, WHIRLWIND_FX } from '@/config';
import type { Enemy } from '@/entities/Enemy';
import { sfx } from '@/systems/Sfx';
import { SKILLS } from '@/weapons/skills';
import { CastRepeat, type Weapon, type WeaponContext } from '@/weapons/Weapon';

/** One spin as it is drawn: where it started round the circle, and how full it was. */
interface Sweep {
  readonly radius: number;
  readonly from: number;
  /** 0–1: the enemies it caught against WHIRLWIND.maxEnemies. */
  readonly full: number;
  ageMs: number;
}

/** How far `enemy`'s drawn edge is from (x, y): 0 when the point is inside it. */
function gapTo(enemy: Enemy, x: number, y: number): number {
  return Math.max(0, Phaser.Math.Distance.Between(x, y, enemy.x, enemy.y) - enemy.shownRadius);
}

/**
 * 회전베기 (0.172): a spin that cuts every enemy whose drawn edge is within
 * the skill's range, all the way round. Each enemy a spin catches makes
 * that spin `WHIRLWIND.perEnemy` stronger, counting `maxEnemies` at most —
 * so it is weak on one enemy and the stronger the thicker the crowd.
 *
 * 각성: every enemy a spin kills takes `hastePerKill` off the wait for the
 * next spin, `hasteMax` at most (that one wait only). 2차 각성: it reaches
 * `reachScale` times as far, and every `shotClearEvery`-th spin strikes
 * down the enemy shots inside it.
 *
 * 반복 spins once more shortly after, as any cast; 가시 at once.
 *
 * Tags: 물리 · 공격 · 근접 · 범위.
 */
export class Whirlwind implements Weapon {
  public readonly definition = SKILLS.whirlwind;

  private readonly scene: Phaser.Scene;
  private readonly fx: Phaser.GameObjects.Graphics;
  private readonly repeat = new CastRepeat();
  private readonly sweeps: Sweep[] = [];
  private sinceSpinMs = 0;
  /** The share taken off the wait for the next spin (각성). Public for tests. */
  public haste = 0;
  /** Spins made, and enemy shots struck down by them. Public for tests. */
  public spins = 0;
  public strikes = 0;
  /** What the last spin caught, and what each took. Public for tests. */
  public lastCaught = 0;
  public lastDamage = 0;

  public constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.fx = scene.add.graphics().setDepth(DEPTH.vfx);
  }

  /** 가시 (0.143): the next update casts, the cooldown run out. */
  public castNow(): void {
    this.sinceSpinMs = Number.POSITIVE_INFINITY;
  }

  /** How far the spin reaches: the skill's range, wider once awakened twice. */
  private reachOf(context: WeaponContext): number {
    return context.range * (context.masteredTwice ? WHIRLWIND.reachScale : 1);
  }

  public update(delta: number, context: WeaponContext): void {
    this.sinceSpinMs += delta;
    const wait = context.cooldownMs * (1 - this.haste);
    if (this.sinceSpinMs >= wait) {
      const near = this.nearestInReach(context);
      if (near) {
        this.sinceSpinMs = this.repeat.restart(context);
        context.onCast?.(near.x);
        this.spin(context, near);
      } else {
        // Hold the charge so the first enemy to step into reach is cut at once.
        this.sinceSpinMs = wait;
      }
    }
    this.draw(delta, context);
  }

  /** The enemy whose drawn edge is nearest, if any is within the spin's reach. */
  private nearestInReach(context: WeaponContext): Enemy | undefined {
    let best: Enemy | undefined;
    let bestGap = this.reachOf(context);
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

  private spin(context: WeaponContext, toward: Enemy): void {
    const { x, y } = context.origin;
    const reach = this.reachOf(context);
    // Copy first: a kill recycles the enemy and changes the group's list.
    const caught: Enemy[] = [];
    for (const child of context.enemies.getChildren()) {
      const enemy = child as Enemy;
      if (enemy.active && gapTo(enemy, x, y) <= reach) {
        caught.push(enemy);
      }
    }
    // Counted before anything dies: the whole spin is as strong as what it caught.
    const counted = Math.min(caught.length, WHIRLWIND.maxEnemies);
    const amount = context.damage * (1 + WHIRLWIND.perEnemy * counted);
    let kills = 0;
    for (const enemy of caught) {
      if (!enemy.active) {
        continue;
      }
      // Its life count is read first: a kill recycles the sprite, and the pool may hand it straight back.
      const lives = enemy.lives;
      context.hit(enemy, amount);
      if (!enemy.active || enemy.lives !== lives) {
        kills += 1;
      }
    }
    this.lastCaught = caught.length;
    this.lastDamage = amount;
    this.spins += 1;
    // 각성: what this spin killed brings the next one sooner.
    this.haste = context.mastered ? Math.min(WHIRLWIND.hasteMax, kills * WHIRLWIND.hastePerKill) : 0;

    // 2차 각성: every third spin (WHIRLWIND.shotClearEvery) strikes down the enemy shots inside it.
    if (context.masteredTwice && this.spins % WHIRLWIND.shotClearEvery === 0) {
      for (const child of [...context.enemyShots.getChildren()]) {
        const shot = child as Phaser.Physics.Arcade.Image & { despawn?: () => void };
        if (shot.active && Phaser.Math.Distance.Between(x, y, shot.x, shot.y) <= reach) {
          shot.despawn?.();
          this.strikes += 1;
        }
      }
    }

    this.sweeps.push({
      radius: reach,
      from: Phaser.Math.Angle.Between(x, y, toward.x, toward.y),
      full: counted / WHIRLWIND.maxEnemies,
      ageMs: 0,
    });
    sfx.playSkill(this.scene, this.definition.id);
  }

  /** The blade's trail going round the survivor, who may have walked on since it began. */
  private draw(delta: number, context: WeaponContext): void {
    const fx = WHIRLWIND_FX;
    const { x, y } = context.origin;
    this.fx.clear();
    for (let i = this.sweeps.length - 1; i >= 0; i--) {
      const sweep = this.sweeps[i]!;
      sweep.ageMs += delta;
      if (sweep.ageMs >= fx.spinMs + fx.fadeMs) {
        this.sweeps.splice(i, 1);
        continue;
      }
      const turned = Math.min(1, sweep.ageMs / fx.spinMs);
      const fade = sweep.ageMs <= fx.spinMs ? 1 : Math.max(0, 1 - (sweep.ageMs - fx.spinMs) / fx.fadeMs);
      const alpha = Phaser.Math.Linear(fx.alpha, fx.alphaFull, sweep.full) * fade;
      const head = sweep.from + turned * Math.PI * 2;
      const inner = sweep.radius * (1 - fx.width);
      // The trail behind the edge, in slices that thin away from it.
      const slices = 8;
      for (let s = 0; s < slices; s++) {
        const from = head - (fx.trail * (s + 1)) / slices;
        const to = head - (fx.trail * s) / slices;
        this.fx.fillStyle(fx.color, alpha * (1 - s / slices));
        this.fx.beginPath();
        this.fx.arc(x, y, sweep.radius, from, to, false);
        this.fx.arc(x, y, inner, to, from, true);
        this.fx.closePath();
        this.fx.fillPath();
      }
      // The reach, faint all round, and the edge itself.
      this.fx.lineStyle(1, fx.color, 0.35 * fade).strokeCircle(x, y, sweep.radius);
      this.fx
        .lineStyle(fx.edgeWidth, fx.core, 0.95 * fade)
        .lineBetween(x + Math.cos(head) * inner, y + Math.sin(head) * inner, x + Math.cos(head) * sweep.radius, y + Math.sin(head) * sweep.radius);
    }
  }
}
