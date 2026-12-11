import Phaser from 'phaser';

import { BEAM, BEAM_FX, DEPTH } from '@/config';
import type { Enemy } from '@/entities/Enemy';
import { sfx } from '@/systems/Sfx';
import { SKILLS } from '@/weapons/skills';
import { CastRepeat, findNearest, type Weapon, type WeaponContext } from '@/weapons/Weapon';

/**
 * 광선 (0.167): a beam held on one enemy. It takes the nearest within the
 * skill's range and stays on it — whatever comes nearer — until it dies or
 * gets past `BEAM.leash` × the range. Once a cooldown it hurts that enemy,
 * and each hit leaves a stack of 집속 (`rampPerStack` more damage a stack,
 * `maxStacks` at most), so the longer it stays on one enemy the harder it
 * hits: weak across a crowd, the strongest there is on one big enemy.
 *
 * The beam runs on through its enemy to the skill's range, and everything
 * else in it takes `pierce.damageShare` of each hit (0.170; the 2차 각성's
 * before) — the stacks are only ever on the one it holds.
 *
 * 각성: when the enemy it is on dies, `carryShare` of the stacks go on to
 * the next one (one that only got away takes them all with it). 2차 각성:
 * the beam is `pierce.awakened` — wider, and the whole hit on all in it.
 *
 * 반복 hurts once more shortly after, as a cast would; 가시 at once.
 *
 * Tags: 주문 · 빛 · 원거리.
 */
export class Beam implements Weapon {
  public readonly definition = SKILLS.beam;

  private readonly scene: Phaser.Scene;
  private readonly fx: Phaser.GameObjects.Graphics;
  private readonly repeat = new CastRepeat();
  private sinceTickMs = 0;
  private clockMs = 0;
  /** Since the last hit, for the flare where the beam lands. */
  private sinceFlareMs = Number.POSITIVE_INFINITY;
  /** Its life count when the beam took it: a recycled sprite is someone else. */
  private lives = 0;
  /** The enemy the beam is on. Public for tests. */
  public target?: Enemy;
  /** 집속 on that enemy. Public for tests. */
  public stacks = 0;

  public constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.fx = scene.add.graphics().setDepth(DEPTH.vfx);
  }

  /** 가시 (0.143): the next update hurts, the cooldown run out. */
  public castNow(): void {
    this.sinceTickMs = Number.POSITIVE_INFINITY;
  }

  public update(delta: number, context: WeaponContext): void {
    this.clockMs += delta;
    this.sinceTickMs += delta;
    this.sinceFlareMs += delta;
    this.aim(context);

    const target = this.target;
    if (!target) {
      // Hold the charge so the first enemy to wander in is hurt at once.
      this.sinceTickMs = Math.min(this.sinceTickMs, context.cooldownMs);
      this.fx.clear();
      return;
    }

    if (this.sinceTickMs >= context.cooldownMs) {
      this.sinceTickMs = this.repeat.restart(context);
      this.strike(target, context);
    }
    this.draw(context);
  }

  /**
   * Keeps the beam on its enemy, or finds it the next: the nearest. One that
   * died leaves `carryShare` of its stacks to the next when awakened; one
   * that got away, or died unawakened, leaves none.
   */
  private aim(context: WeaponContext): void {
    const { origin } = context;
    const held = this.target;
    if (held) {
      const alive = held.active && held.lives === this.lives;
      const reach = context.range * BEAM.leash + held.shownRadius;
      if (alive && Phaser.Math.Distance.Between(origin.x, origin.y, held.x, held.y) <= reach) {
        return;
      }
      this.stacks = !alive && context.mastered ? Math.floor(this.stacks * BEAM.carryShare) : 0;
      this.target = undefined;
    }

    const next = findNearest(origin, context.enemies, context.range);
    if (next) {
      this.target = next;
      this.lives = next.lives;
    }
  }

  /** One hit: the damage with its stacks, then one stack more. */
  private strike(target: Enemy, context: WeaponContext): void {
    const amount = context.damage * (1 + BEAM.rampPerStack * this.stacks);
    context.onCast?.(target.x);
    // What else stands in the beam, read before the hit moves anything.
    const pierce = Beam.pierceOf(context);
    const others = this.inBeam(target, context, pierce.width);
    context.hit(target, amount);
    for (const other of others) {
      if (other.active) {
        context.hit(other, amount * pierce.damageShare);
      }
    }
    this.stacks = Math.min(BEAM.maxStacks, this.stacks + 1);
    this.sinceFlareMs = 0;
    sfx.playSkill(this.scene, this.definition.id);
  }

  /** How wide the beam is and what it does to the others in it: BEAM.pierce, or its 2차 각성. */
  private static pierceOf(context: WeaponContext): { readonly width: number; readonly damageShare: number } {
    return context.masteredTwice ? BEAM.pierce.awakened : BEAM.pierce;
  }

  /** Where the beam ends: at the skill's range, through its enemy (further if the leash has let it stray). */
  private endOf(target: Enemy, context: WeaponContext): { x: number; y: number } {
    const { origin } = context;
    const angle = Phaser.Math.Angle.Between(origin.x, origin.y, target.x, target.y);
    const length = Math.max(context.range, Phaser.Math.Distance.Between(origin.x, origin.y, target.x, target.y));
    return { x: origin.x + Math.cos(angle) * length, y: origin.y + Math.sin(angle) * length };
  }

  /** Every other enemy the beam passes through on its way to its end. */
  private inBeam(target: Enemy, context: WeaponContext, beamWidth: number): Enemy[] {
    const { origin } = context;
    const end = this.endOf(target, context);
    const dx = end.x - origin.x;
    const dy = end.y - origin.y;
    const lengthSq = dx * dx + dy * dy;
    const caught: Enemy[] = [];
    if (lengthSq === 0) {
      return caught;
    }
    for (const child of context.enemies.getChildren()) {
      const enemy = child as Enemy;
      if (!enemy.active || enemy === target) {
        continue;
      }
      // The nearest point of the beam to it.
      const along = Phaser.Math.Clamp(((enemy.x - origin.x) * dx + (enemy.y - origin.y) * dy) / lengthSq, 0, 1);
      const away = Phaser.Math.Distance.Between(enemy.x, enemy.y, origin.x + dx * along, origin.y + dy * along);
      if (away <= beamWidth / 2 + enemy.shownRadius) {
        caught.push(enemy);
      }
    }
    return caught;
  }

  /** The ray, thicker and brighter with its stacks, and the flare where it lands. */
  private draw(context: WeaponContext): void {
    const target = this.target;
    this.fx.clear();
    if (!target) {
      return;
    }
    const fx = BEAM_FX;
    const { origin } = context;
    const full = this.stacks / BEAM.maxStacks;
    const shimmer = 1 + Math.sin((this.clockMs / fx.flickerMs) * Math.PI * 2) * fx.flicker;
    // 2차 각성: as much wider as what it catches is.
    const wide = Beam.pierceOf(context).width / BEAM.pierce.width;
    const width = Phaser.Math.Linear(fx.width, fx.widthFull, full) * shimmer * wide;

    const ray = (toX: number, toY: number, fromX: number, fromY: number, alpha: number): void => {
      this.fx.lineStyle(width * fx.glowScale, fx.glow, fx.glowAlpha * alpha).lineBetween(fromX, fromY, toX, toY);
      this.fx.lineStyle(width, fx.color, 0.85 * alpha).lineBetween(fromX, fromY, toX, toY);
      this.fx.lineStyle(Math.max(1, width * 0.4), fx.core, 0.95 * alpha).lineBetween(fromX, fromY, toX, toY);
    };
    ray(target.x, target.y, origin.x, origin.y, 1);
    const end = this.endOf(target, context);
    ray(end.x, end.y, target.x, target.y, context.masteredTwice ? 1 : fx.pierceAlpha);

    // Where it lands: a flare that swells each time it hurts.
    const pulse = Math.max(0, 1 - this.sinceFlareMs / fx.tickMs);
    const size = Phaser.Math.Linear(fx.impact, fx.impactFull, full) * (1 + 0.5 * pulse);
    this.fx.fillStyle(fx.glow, 0.3 + 0.2 * pulse).fillCircle(target.x, target.y, size);
    this.fx.fillStyle(fx.core, 0.9).fillCircle(target.x, target.y, size * 0.45);
    // Sparks off it, turning with the clock, more of them with the stacks.
    const sparks = fx.sparks + Math.round(full * fx.sparks);
    for (let i = 0; i < sparks; i++) {
      const angle = (i / sparks) * Math.PI * 2 + this.clockMs / 160;
      const from = size * 0.8;
      const to = size * (1.4 + 0.6 * pulse);
      this.fx
        .lineStyle(1.5, fx.color, 0.8)
        .lineBetween(
          target.x + Math.cos(angle) * from,
          target.y + Math.sin(angle) * from,
          target.x + Math.cos(angle) * to,
          target.y + Math.sin(angle) * to,
        );
    }
  }
}
