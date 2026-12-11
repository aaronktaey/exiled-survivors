import Phaser from 'phaser';

import { DEPTH, THRUST, THRUST_FX } from '@/config';
import type { Enemy } from '@/entities/Enemy';
import { sfx } from '@/systems/Sfx';
import { SKILLS } from '@/weapons/skills';
import { CastRepeat, type Weapon, type WeaponContext } from '@/weapons/Weapon';

/** A jab still to come after a thrust (각성). */
interface Followup {
  readonly damage: number;
  leftMs: number;
}

/** One thrust as it is drawn: the spear out along `angle` from the survivor and back. */
interface Stab {
  readonly angle: number;
  readonly reach: number;
  /** The second jab of a pair: drawn a little to one side, and lighter. */
  readonly second: boolean;
  readonly golden: boolean;
  /** The streaks beside the spear, rolled as it goes out: across, and where along they start and end (shares of the reach). */
  readonly streaks: readonly { readonly across: number; readonly from: number; readonly to: number }[];
  ageMs: number;
}

/** Where the spear went into something: a short burst thrown on along the thrust. */
interface Wound {
  readonly x: number;
  readonly y: number;
  readonly angle: number;
  readonly sparks: readonly { readonly turn: number; readonly reach: number }[];
  ageMs: number;
}

/** How far `enemy`'s drawn edge is from (x, y). */
function gapTo(enemy: Enemy, x: number, y: number): number {
  return Phaser.Math.Distance.Between(x, y, enemy.x, enemy.y) - enemy.shownRadius;
}

/**
 * 찌르기 (0.174, in 내려찍기's place): a quick spear thrust at the nearest
 * enemy, straight through everything on the line to the skill's range.
 * The first enemy the spear meets takes the whole hit and each one behind
 * it `THRUST.falloff` of the one before, never under `minShare`. An enemy
 * is on the line when any of what is drawn of it is within `width` of it.
 *
 * 각성: `again.delayMs` after every thrust a second jab goes out for
 * `again.damageShare` of the hit, aimed afresh. 2차 각성: the spear reaches
 * `pierce.reachScale` × as far and loses nothing on the way.
 *
 * 반복 thrusts once more shortly after, as any cast; 가시 at once.
 *
 * Tags: 물리 · 공격 · 근접 · 관통.
 */
export class Thrust implements Weapon {
  public readonly definition = SKILLS.thrust;

  private readonly scene: Phaser.Scene;
  private readonly fx: Phaser.GameObjects.Graphics;
  private readonly repeat = new CastRepeat();
  private readonly stabs: Stab[] = [];
  private readonly wounds: Wound[] = [];
  private sinceCastMs = 0;
  private lastAngle = 0;
  /** Jabs waiting to go out. Public for tests. */
  public readonly followups: Followup[] = [];
  /** Thrusts made, second jabs included. Public for tests. */
  public thrusts = 0;

  public constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.fx = scene.add.graphics().setDepth(DEPTH.vfx + 1);
  }

  /** 가시 (0.143): the next update casts, the cooldown run out. */
  public castNow(): void {
    this.sinceCastMs = Number.POSITIVE_INFINITY;
  }

  public update(delta: number, context: WeaponContext): void {
    this.sinceCastMs += delta;
    if (this.sinceCastMs >= context.cooldownMs) {
      const target = this.nearestInReach(context);
      if (target) {
        this.sinceCastMs = this.repeat.restart(context);
        context.onCast?.(target.x);
        this.thrustAt(target, context, context.damage, false);
        if (context.mastered) {
          this.followups.push({ damage: context.damage * THRUST.again.damageShare, leftMs: THRUST.again.delayMs });
        }
      } else {
        // Hold the charge so the first enemy to step into reach is run through at once.
        this.sinceCastMs = context.cooldownMs;
      }
    }

    for (let i = this.followups.length - 1; i >= 0; i--) {
      const jab = this.followups[i]!;
      jab.leftMs -= delta;
      if (jab.leftMs <= 0) {
        this.followups.splice(i, 1);
        // Aimed afresh; with nothing left in reach it goes where the first went.
        this.thrustAt(this.nearestInReach(context), context, jab.damage, true);
      }
    }
    this.draw(delta, context);
  }

  /** How far the spear goes: the skill's range, and further at the 2차 각성. */
  private reachOf(context: WeaponContext): number {
    return context.range * (context.masteredTwice ? THRUST.pierce.reachScale : 1);
  }

  /** The enemy whose drawn edge is nearest, if any is within the spear's reach. */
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

  private thrustAt(target: Enemy | undefined, context: WeaponContext, damage: number, second: boolean): void {
    const { x, y } = context.origin;
    const reach = this.reachOf(context);
    const angle = target ? Phaser.Math.Angle.Between(x, y, target.x, target.y) : this.lastAngle;
    this.lastAngle = angle;
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);

    // Everything on the line, nearest first. Copied: a kill recycles the enemy and changes the group's list.
    const caught: { readonly enemy: Enemy; readonly along: number }[] = [];
    for (const child of context.enemies.getChildren()) {
      const enemy = child as Enemy;
      if (!enemy.active) {
        continue;
      }
      const ex = enemy.x - x;
      const ey = enemy.y - y;
      const along = ex * dx + ey * dy;
      const across = Math.abs(ex * dy - ey * dx);
      const r = enemy.shownRadius;
      if (along >= -r && along - r <= reach && across <= THRUST.width / 2 + r) {
        caught.push({ enemy, along });
      }
    }
    caught.sort((a, b) => a.along - b.along);

    let share = 1;
    for (const { enemy, along } of caught) {
      if (!enemy.active) {
        continue;
      }
      const at = Phaser.Math.Clamp(along, 0, reach);
      this.wound(x + dx * at, y + dy * at, angle);
      context.hit(enemy, damage * share);
      if (!context.masteredTwice) {
        share = Math.max(THRUST.minShare, share * THRUST.falloff);
      }
    }

    this.thrusts += 1;
    const fx = THRUST_FX;
    this.stabs.push({
      angle,
      reach,
      second,
      golden: context.masteredTwice === true,
      streaks: Array.from({ length: fx.streaks }, (_, i) => {
        const from = Math.random() * 0.35;
        return {
          across: (i % 2 === 0 ? 1 : -1) * (fx.streakSpread * (0.4 + Math.random() * 0.6)),
          from,
          to: from + 0.3 + Math.random() * 0.35,
        };
      }),
      ageMs: 0,
    });
    sfx.playSkill(this.scene, this.definition.id);
  }

  private wound(x: number, y: number, angle: number): void {
    const fx = THRUST_FX;
    this.wounds.push({
      x,
      y,
      angle,
      sparks: Array.from({ length: fx.sparks }, () => ({
        // Thrown on the way the spear was going, fanned out.
        turn: (Math.random() - 0.5) * fx.sparkFan,
        reach: 0.5 + Math.random() * 0.5,
      })),
      ageMs: 0,
    });
  }

  /** The spear itself, its tip `tipAt` px out from (x, y) along (dx, dy). */
  private drawSpear(x: number, y: number, dx: number, dy: number, tipAt: number, alpha: number, stab: Stab): void {
    const fx = THRUST_FX;
    const g = this.fx;
    // Across the thrust.
    const nx = -dy;
    const ny = dx;
    const at = (along: number, across = 0): [number, number] => [x + dx * along + nx * across, y + dy * along + ny * across];
    const head = fx.headLength;
    const half = fx.headWidth / 2;
    const steel = stab.golden ? fx.gold : fx.steel;

    // The shaft, dark under and wood over, from just behind the hand to the socket:
    // the hand never lets go, so it runs out with the point.
    const [bx, by] = at(-fx.grip);
    const [sx, sy] = at(tipAt - head + 2);
    g.lineStyle(fx.shaftWidth + 2, fx.outline, alpha).lineBetween(bx, by, sx, sy);
    g.lineStyle(fx.shaftWidth, fx.shaft, alpha).lineBetween(bx, by, sx, sy);
    // The butt cap.
    g.fillStyle(steel, alpha).fillCircle(bx, by, fx.shaftWidth * 0.8);

    // The tassel under the head, streaming back as it goes.
    const [t0x, t0y] = at(tipAt - head);
    for (const side of [-1, 1]) {
      const [t1x, t1y] = at(tipAt - head - fx.tassel, side * fx.tassel * 0.55);
      g.lineStyle(2.5, fx.tasselColor, alpha).lineBetween(t0x, t0y, t1x, t1y);
    }
    // The collar the head sits in.
    const [k0x, k0y] = at(tipAt - head, -half * 0.75);
    const [k1x, k1y] = at(tipAt - head, half * 0.75);
    g.lineStyle(3, fx.outline, alpha).lineBetween(k0x, k0y, k1x, k1y);
    g.lineStyle(1.5, steel, alpha).lineBetween(k0x, k0y, k1x, k1y);

    // The head: a leaf — widest a third of the way up, drawn to a point.
    const leaf = (grow: number): Phaser.Math.Vector2[] =>
      [at(tipAt + grow), at(tipAt - head * 0.62, half + grow), at(tipAt - head - grow * 0.5), at(tipAt - head * 0.62, -half - grow)].map(
        ([px, py]) => new Phaser.Math.Vector2(px, py),
      );
    g.fillStyle(fx.outline, alpha).fillPoints(leaf(1.5), true);
    g.fillStyle(steel, alpha).fillPoints(leaf(0), true);
    // One face in shade, and the ridge down the middle catching the light.
    const [tx, ty] = at(tipAt);
    const [wx, wy] = at(tipAt - head * 0.62, half);
    const [rx, ry] = at(tipAt - head);
    g.fillStyle(fx.shade, 0.55 * alpha).fillTriangle(tx, ty, wx, wy, rx, ry);
    g.lineStyle(1.2, fx.core, alpha).lineBetween(tx, ty, rx, ry);
  }

  private drawStab(stab: Stab, context: WeaponContext): void {
    const fx = THRUST_FX;
    const g = this.fx;
    const { x: ox, y: oy } = context.origin;
    const dx = Math.cos(stab.angle);
    const dy = Math.sin(stab.angle);
    const nx = -dy;
    const ny = dx;
    // The second jab goes in beside the first.
    const side = stab.second ? fx.secondOffset : 0;
    const x = ox + nx * side;
    const y = oy + ny * side;
    const weight = stab.second ? fx.secondAlpha : 1;

    // Out fast and slowing into the full reach, held an instant, then drawn back and gone.
    const age = stab.ageMs;
    let extend: number;
    let alpha = 1;
    if (age < fx.outMs) {
      const t = age / fx.outMs;
      extend = 1 - (1 - t) ** 3;
    } else if (age < fx.outMs + fx.holdMs) {
      extend = 1;
    } else {
      const t = (age - fx.outMs - fx.holdMs) / fx.backMs;
      extend = 1 - 0.45 * t * t;
      alpha = 1 - t;
    }
    const start = Math.min(stab.reach, fx.headLength + fx.drawBack);
    const tipAt = start + (stab.reach - start) * extend;
    const light = stab.golden ? fx.goldGlow : fx.glow;

    // The lance of light the point leaves behind it: wide at the hand, drawn to nothing past the tip.
    const flash = Math.max(0, 1 - age / (fx.outMs + fx.holdMs + fx.backMs * 0.5));
    if (flash > 0) {
      const far = tipAt + fx.overshoot * extend;
      const w = fx.lanceWidth / 2;
      g.fillStyle(light, fx.lanceAlpha * flash * weight).fillTriangle(x + nx * w, y + ny * w, x - nx * w, y - ny * w, x + dx * far, y + dy * far);
      g.fillStyle(fx.core, fx.lanceAlpha * 1.6 * flash * weight).fillTriangle(
        x + nx * w * 0.3,
        y + ny * w * 0.3,
        x - nx * w * 0.3,
        y - ny * w * 0.3,
        x + dx * far,
        y + dy * far,
      );
      // The air torn beside it.
      for (const streak of stab.streaks) {
        const a = stab.reach * streak.from + tipAt * 0.25;
        const b = Math.min(far, stab.reach * streak.to + tipAt * 0.35);
        if (b > a) {
          g.lineStyle(1.5, fx.core, 0.7 * flash * weight).lineBetween(
            x + dx * a + nx * streak.across,
            y + dy * a + ny * streak.across,
            x + dx * b + nx * streak.across,
            y + dy * b + ny * streak.across,
          );
        }
      }
    }

    this.drawSpear(x, y, dx, dy, tipAt, alpha * weight, stab);

    // The glint off the point as it reaches full stretch: a four-pointed star, long along the thrust.
    const glint = 1 - Math.abs(age - fx.outMs) / fx.glintMs;
    if (glint > 0) {
      const px = x + dx * tipAt;
      const py = y + dy * tipAt;
      const long = fx.glint * (0.6 + 0.4 * glint);
      const short = long * 0.45;
      g.fillStyle(fx.core, glint * weight);
      g.fillTriangle(px + dx * long, py + dy * long, px + nx * 1.6, py + ny * 1.6, px - nx * 1.6, py - ny * 1.6);
      g.fillTriangle(px - dx * long * 0.5, py - dy * long * 0.5, px + nx * 1.6, py + ny * 1.6, px - nx * 1.6, py - ny * 1.6);
      g.fillTriangle(px + nx * short, py + ny * short, px + dx * 1.6, py + dy * 1.6, px - dx * 1.6, py - dy * 1.6);
      g.fillTriangle(px - nx * short, py - ny * short, px + dx * 1.6, py + dy * 1.6, px - dx * 1.6, py - dy * 1.6);
      g.fillStyle(light, 0.35 * glint * weight).fillCircle(px, py, long * 0.55);
    }
  }

  private drawWound(wound: Wound): void {
    const fx = THRUST_FX;
    const g = this.fx;
    const t = wound.ageMs / fx.woundMs;
    const out = 1 - (1 - t) * (1 - t);
    const alpha = 1 - t;
    // The puncture: a bright ring snapping open, and a slit across the thrust.
    g.lineStyle(1.5, fx.core, alpha * 0.7).strokeCircle(wound.x, wound.y, 2 + fx.woundRadius * out);
    g.fillStyle(fx.core, alpha * 0.9).fillCircle(wound.x, wound.y, 3 * (1 - t));
    const nx = -Math.sin(wound.angle);
    const ny = Math.cos(wound.angle);
    const slit = fx.woundRadius * (0.6 + 0.9 * out);
    g.lineStyle(2 * (1 - t) + 0.5, fx.glow, alpha).lineBetween(wound.x + nx * slit, wound.y + ny * slit, wound.x - nx * slit, wound.y - ny * slit);
    // Sparks carried on out of its back.
    for (const spark of wound.sparks) {
      const a = wound.angle + spark.turn;
      const d0 = fx.sparkReach * spark.reach * out * 0.55;
      const d1 = fx.sparkReach * spark.reach * out;
      g.lineStyle(1.5, fx.spark, alpha).lineBetween(
        wound.x + Math.cos(a) * d0,
        wound.y + Math.sin(a) * d0,
        wound.x + Math.cos(a) * d1,
        wound.y + Math.sin(a) * d1,
      );
    }
  }

  private draw(delta: number, context: WeaponContext): void {
    const fx = THRUST_FX;
    this.fx.clear();
    for (let i = this.stabs.length - 1; i >= 0; i--) {
      const stab = this.stabs[i]!;
      stab.ageMs += delta;
      if (stab.ageMs >= fx.outMs + fx.holdMs + fx.backMs) {
        this.stabs.splice(i, 1);
        continue;
      }
      this.drawStab(stab, context);
    }
    for (let i = this.wounds.length - 1; i >= 0; i--) {
      const wound = this.wounds[i]!;
      wound.ageMs += delta;
      if (wound.ageMs >= fx.woundMs) {
        this.wounds.splice(i, 1);
        continue;
      }
      this.drawWound(wound);
    }
  }
}
