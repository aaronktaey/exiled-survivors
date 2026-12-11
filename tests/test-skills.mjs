import { connect, sleep } from './cdp-lib.mjs';
import { writeFileSync } from 'node:fs';

const cdp = await connect(9333);
const SP = process.argv[2];
const results = [];
const check = (n, p, d = '') => {
  results.push({ n, p });
  console.log(`${p ? 'PASS' : 'FAIL'}  ${n}${d ? '  — ' + d : ''}`);
};
const shot = async (n) => {
  const r = await cdp.send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(`${SP}/${n}.png`, Buffer.from(r.result.data, 'base64'));
  console.log('shot:', n);
};
const run = (body) => cdp.evaluate(`(() => { const s = window.game.scene.getScene('GameScene'); ${body} })()`);
const stats = () => run(`
  const p = s.progression, m = p.statsFor('meleeStrike'), f = p.statsFor('fireball');
  return {
    melee: { dmg: m.damage, as: m.attackSpeed, cd: Math.round(p.cooldownMsFor('meleeStrike')) },
    fire:  { dmg: f.damage, as: f.attackSpeed, cd: Math.round(p.cooldownMsFor('fireball')) },
    owned: [...s.owned], weapons: s.weapons.map(w => w.definition.name),
    popup: window.game.scene.isActive('UpgradeScene'),
    pending: s.pendingChoices.length,
  };
`);
const popupInfo = () => cdp.evaluate(`(() => {
  const u = window.game.scene.getScene('UpgradeScene');
  return { title: u.payload.title, subtitle: u.payload.subtitle, skill: u.payload.skill,
           labels: u.cards.map(c => c.option.label), details: u.cards.map(c => c.option.detail) };
})()`);
// Space takes the highlighted card; the number keys reach one directly.
const confirm = async (which) => {
  if (which === 'right') {
    await cdp.tap('Digit2', 50, '2');
  } else {
    await cdp.tap('Space', 32, ' ');
  }
  await sleep(450);
};
const drainPopups = async () => {
  for (let i = 0; i < 8; i++) {
    const st = await stats();
    if (!st.popup) return;
    await sleep(350);
    await confirm();
  }
};

await cdp.send('Page.reload', {});
await sleep(3800);
await drainPopups();

// --- 1. loadout and tags ---
const start = await run(`return {
  weapons: s.weapons.map(w => w.definition.name),
  tags: s.weapons.map(w => w.definition.tags.join(',')),
  owned: [...s.owned],
};`);
check('starts with melee only', start.weapons.length === 1 && start.weapons[0] === '타격', `${start.weapons}`);
check('melee tags are 물리·공격·근접', start.tags[0] === '물리,공격,근접', start.tags[0]);

// --- 2. melee auto-aims at the nearest enemy ---
// Enemies are pooled now: take one from the group and spawn it, rather
// than constructing one (a bare constructor has no body and no hp).
const meleeHelpers = `
  const p = s.player;
  const clear = () => s.spawner.clear();
  const mk = (dx, dy) => {
    const x = p.x + dx, y = p.y + dy;
    const e = s.spawner.group.get(x, y);
    e.spawn(x, y, p);
    return e;
  };
  const st = () => s.progression.statsFor('meleeStrike');
  const swing = () => { const w = s.weapons[0]; w.sinceSwingMs = 99999;
    w.update(16, { origin: p, enemies: s.spawner.group, damage: 1e9, cooldownMs: 1,
      range: st().range, projectileSpeed: st().projectileSpeed, hit: s.combat.hit }); };
`;

// Nearest is behind the player: it must still be the one that dies.
const behindCase = await run(meleeHelpers + `
  clear();
  const behind = mk(-30, 0);
  const far = mk(400, 0);
  swing();
  return { behind: behind.active, far: far.active };
`);
check('swings at the nearest enemy even when it is behind', behindCase.behind === false,
  `behind alive=${behindCase.behind}`);
check('leaves the enemy out of reach alone', behindCase.far === true, `far alive=${behindCase.far}`);

// Two enemies on opposite sides: only the nearer side is caught by the arc.
const sidesCase = await run(meleeHelpers + `
  clear();
  const near = mk(-30, 0);
  const opposite = mk(60, 0);
  swing();
  return { near: near.active, opposite: opposite.active };
`);
check('arc follows the nearest target', sidesCase.near === false, `near alive=${sidesCase.near}`);
check('enemy on the opposite side is outside the arc', sidesCase.opposite === true,
  `opposite alive=${sidesCase.opposite}`);

// Nothing in reach: hold the charge instead of swinging at nothing.
const idleCase = await run(meleeHelpers + `
  clear();
  const far = mk(300, 0);
  const w = s.weapons[0];
  w.sinceSwingMs = 99999;
  w.update(16, { origin: p, enemies: s.spawner.group, damage: 99, cooldownMs: 400,
    range: st().range, projectileSpeed: st().projectileSpeed, hit: s.combat.hit });
  return { far: far.active, charge: w.sinceSwingMs };
`);
check('holds the swing when nothing is in reach', idleCase.far === true && idleCase.charge === 400,
  `far alive=${idleCase.far} charge=${idleCase.charge}`);

// --- 3. level-up points go to the basic attack only ---
const beforeLevel = await stats();
await run(`s.progression.addXp(s.progression.xpToNext); return 1;`);
await sleep(700);
const lvPopup = await popupInfo();
check('level-up popup targets the melee skill', lvPopup.skill === 'meleeStrike' && lvPopup.title === 'LEVEL UP',
  `title=${lvPopup.title} skill=${lvPopup.skill}`);
check('level-up card text names 타격', lvPopup.details[0].startsWith('타격'), lvPopup.details[0]);
await sleep(350);
await confirm();
const afterLevel = await stats();
check('level-up raised melee damage', afterLevel.melee.dmg > beforeLevel.melee.dmg,
  `melee dmg ${beforeLevel.melee.dmg} -> ${afterLevel.melee.dmg}`);
check('level-up left fireball untouched',
  afterLevel.fire.dmg === beforeLevel.fire.dmg && afterLevel.fire.as === beforeLevel.fire.as,
  `fire dmg=${afterLevel.fire.dmg} as=${afterLevel.fire.as}`);

// --- 4. first pickup grants the skill and offers its own choice ---
const dropShape = await run(`
  const d = s.combat.skillDrops.get();
  d.drop(s.player.x + 60, s.player.y, { id: 'fireball', name: '화염구', tags: [] });
  const tm = s.textures;
  const orb = tm.get('tex-skill-orb').getSourceImage();
  const n = d.nameplate;
  return {
    orbTexture: d.texture.key, orbW: orb.width, orbH: orb.height, orbY: Math.round(d.y),
    orbDrawnW: 0, orbDrawnH: 0,
    gemDrawnW: (() => { const g = s.combat.gems.get(); g.drop(0, 0, 1, s.player); const w = Math.round(g.displayWidth); g.collect(); return w; })(),
    plateY: Math.round(n.plate.y), labelY: Math.round(n.label.y),
    labelText: n.text, labelSize: n.label.style.fontSize, labelColor: n.label.style.color,
    labelW: Math.ceil(n.label.width), labelH: Math.ceil(n.label.height),
    plateVisible: n.plate.visible, labelVisible: n.label.visible,
    plateAlpha: n.plate.fillAlpha, stroke: n.label.style.strokeThickness,
  };
`);
// The pop tween runs for 180ms; read the settled size once it is done.
await sleep(350);
const settled = await run(`
  const d = s.combat.skillDrops.getChildren().find(x => x.active);
  return { w: Math.round(d.displayWidth), h: Math.round(d.displayHeight) };
`);
dropShape.orbDrawnW = settled.w;
dropShape.orbDrawnH = settled.h;
console.log('drop shape:', JSON.stringify(dropShape));
// The art is a 32x32 icon scaled down, so check what is drawn, not the source.
check('a drop wears its own skill icon',
  dropShape.orbTexture === 'tex-skill-fireball' && dropShape.orbDrawnW === 24 && dropShape.orbDrawnH === 24,
  `${dropShape.orbTexture} source ${dropShape.orbW}x${dropShape.orbH}, drawn ${dropShape.orbDrawnW}x${dropShape.orbDrawnH}`);
check('gem is drawn at its icon size', dropShape.gemDrawnW === 14, `${dropShape.gemDrawnW}px`);
check('label sits above the orb', dropShape.plateY < dropShape.orbY && dropShape.labelY === dropShape.plateY,
  `orbY=${dropShape.orbY} plateY=${dropShape.plateY} labelY=${dropShape.labelY}`);
// A skill is an ordinary drop however good it is, so it wears the plainest
// of the three labels: bare outlined text, no plate behind it.
check('the words are shown without a plate behind them',
  dropShape.labelVisible === true && dropShape.plateVisible === false &&
    dropShape.plateAlpha === 0,
  `label=${dropShape.labelVisible} plate=${dropShape.plateVisible}`);
check('and they lean on a dark outline instead',
  dropShape.stroke >= 2, `${dropShape.stroke}px outline`);
check('the plate is still measured to the words plus their padding',
  dropShape.plateY < dropShape.orbY,
  `label ${dropShape.labelW}x${dropShape.labelH} at ${dropShape.labelSize}`);
check('label name is 화염구, in the ordinary ink',
  dropShape.labelText === '화염구' && dropShape.labelColor === '#e8edf7',
  `"${dropShape.labelText}" ${dropShape.labelColor}`);
await shot('skill-01-drop');
// Walk into the drop and nothing else: an enemy dying along the way can roll
// a skill of its own and be walked over too.
await run(`s.spawner.clear(); return 1;`);
await cdp.key('keyDown', 'KeyD', 68, 'd');
// Walked until the drop is taken (a fixed 0.8s fell short with several Chromes sharing the machine).
await cdp.until(`window.game.scene.getScene('GameScene').owned.has('fireball')`, 6000, 50);
await cdp.key('keyUp', 'KeyD', 68, 'd');
await sleep(600);

const firstGrab = await run(`
  // A throwaway Progression gives the untouched base line to compare against,
  // so this survives rebalancing.
  const Progression = Object.getPrototypeOf(s.progression).constructor;
  return {
    open: window.game.scene.isActive('UpgradeScene'),
    pending: s.pendingChoices.length,
    fire: s.progression.statsFor('fireball'),
    base: new Progression().statsFor('fireball'),
  };
`);
check('first pickup opens no choice', firstGrab.open === false && firstGrab.pending === 0,
  `popup=${firstGrab.open} pending=${firstGrab.pending}`);
check('first pickup leaves 화염구 at base spec',
  JSON.stringify(firstGrab.fire) === JSON.stringify(firstGrab.base),
  `granted ${JSON.stringify(firstGrab.fire)} vs base ${JSON.stringify(firstGrab.base)}`);
await shot('skill-02-fireball-granted');

const afterFire = await stats();
check('pickup granted the skill', afterFire.owned.includes('fireball') && afterFire.weapons.length === 2,
  `weapons=${afterFire.weapons}`);

// --- 5. it keeps dropping once owned ---
const rate = await run(`
  let drops = 0;
  const N = 40000;
  for (let i = 0; i < N; i++) if (s.rollSkillDrop()) drops++;
  return { rate: drops / N, want: window.config.SKILL_DROP.chance };
`);
check('still drops at the configured rate after being owned',
  Math.abs(rate.rate - rate.want) < rate.want * 0.2,
  `measured=${(rate.rate * 100).toFixed(2)}%, configured ${(rate.want * 100).toFixed(2)}%`);

// --- 6. a repeat pickup upgrades instead of granting ---
await run(`
  const d = s.combat.skillDrops.get();
  d.drop(s.player.x + 60, s.player.y, { id: 'fireball', name: '화염구', tags: [] });
  return 1;
`);
await cdp.key('keyDown', 'KeyD', 68, 'd');
await sleep(800);
await cdp.key('keyUp', 'KeyD', 68, 'd');
await sleep(600);
const repeatPopup = await popupInfo();
check('repeat pickup is labelled 강화', repeatPopup.subtitle === '강화' && repeatPopup.skill === 'fireball',
  `subtitle=${repeatPopup.subtitle}`);
check('repeat pickup names 화염구', repeatPopup.title === '화염구' && repeatPopup.details[1].startsWith('화염구'),
  `title=${repeatPopup.title} / ${repeatPopup.details[1]}`);
check('화염구 offers three picks, 사거리 not among them', repeatPopup.labels.length === 3 && !repeatPopup.labels.some(l => /사정거리/.test(l)), repeatPopup.labels.join(' | '));
await shot('skill-02-fireball-choice');
const beforeRepeat = await stats();
await sleep(350);
await confirm(); // 공격력 +1
const afterRepeat = await stats();
check('repeat pickup raised fireball damage', afterRepeat.fire.dmg > beforeRepeat.fire.dmg,
  `fire dmg ${beforeRepeat.fire.dmg} -> ${afterRepeat.fire.dmg}`);
check('no duplicate weapon added', afterRepeat.weapons.length === 2, `weapons=${afterRepeat.weapons}`);
check('melee still untouched by fireball upgrades',
  afterRepeat.melee.dmg === beforeRepeat.melee.dmg && afterRepeat.melee.as === beforeRepeat.melee.as,
  `melee dmg=${afterRepeat.melee.dmg} as=${afterRepeat.melee.as}`);

// Another repeat, spent on rate this time: the two skills keep their own clocks.
await run(`
  const d = s.combat.skillDrops.get();
  d.drop(s.player.x + 60, s.player.y, { id: 'fireball', name: '화염구', tags: [] });
  return 1;
`);
await cdp.key('keyDown', 'KeyD', 68, 'd');
await sleep(800);
await cdp.key('keyUp', 'KeyD', 68, 'd');
await sleep(600);
const beforeRate = await stats();
await sleep(350);
await confirm('right'); // 공격속도 +1
const afterRate = await stats();
check('fireball upgrade raised fireball attack speed', afterRate.fire.as > beforeRate.fire.as,
  `fire as ${beforeRate.fire.as} -> ${afterRate.fire.as}`);
check('fireball cooldown is its own', afterRate.fire.cd !== afterRate.melee.cd,
  `fire=${afterRate.fire.cd}ms melee=${afterRate.melee.cd}ms`);
await shot('skill-03-final');

console.log('\nfinal stats:', JSON.stringify(afterRepeat));
// --- 8. the readout counts a skill's picks as its level ---
const levels = await run(`
  s.choosing = true;
  s.spawner.clear();
  const p = s.progression;
  const Progression = Object.getPrototypeOf(p).constructor;
  const fresh = new Progression();

  const before = ['meleeStrike', 'fireball', 'chainLightning', 'iceSpear', 'voidOrb']
    .map(id => ({ id, level: fresh.levelFor(id) }));

  // Three picks on one skill, one on another, none on the rest.
  if (!s.owned.has('fireball')) s.onSkillCollected('fireball');
  if (!s.owned.has('voidOrb')) s.onSkillCollected('voidOrb');
  const start = { fireball: p.levelFor('fireball'), voidOrb: p.levelFor('voidOrb'),
                  melee: p.levelFor('meleeStrike') };
  p.apply('fireball', 'damage');
  p.apply('fireball', 'attackSpeed');
  p.apply('fireball', 'projectileSpeed');
  p.apply('voidOrb', 'orbCount');

  const after = { fireball: p.levelFor('fireball'), voidOrb: p.levelFor('voidOrb'),
                  melee: p.levelFor('meleeStrike') };

  s.hud.update(0, 0, s.loadout());
  const line = s.hud.loadoutText;
  s.choosing = false;
  return { before, start, after, line };
`);
console.log('levels:', JSON.stringify(levels));
check('a skill starts at Lv 1 the moment it is picked up',
  levels.before.every(b => b.level === 1),
  levels.before.map(b => `${b.id} ${b.level}`).join(' / '));
check('every upgrade is one more level on that skill',
  levels.after.fireball === levels.start.fireball + 3 &&
  levels.after.voidOrb === levels.start.voidOrb + 1,
  `화염구 ${levels.start.fireball}->${levels.after.fireball}, 공허구체 ${levels.start.voidOrb}->${levels.after.voidOrb}`);
check('and only on that skill', levels.after.melee === levels.start.melee,
  `타격 stayed at ${levels.after.melee}`);
check('the readout shows the level and the DPS, and no single-hit number',
  /타격\s+Lv \d+\s+DPS \d/.test(levels.line) &&
    levels.line.includes(`화염구  Lv ${levels.after.fireball}  DPS`) &&
    !/단일피해/.test(levels.line),
  levels.line.split('\n').join(' | '));
await shot('skills-07-levels');


// --- 7. balance dials ---
const dials = await run(`
  const probe = s.spawner.group.get(0, 0);
  probe.spawn(0, 0, s.player);
  const hp = probe.hp;
  probe.recycle();
  const Progression = Object.getPrototypeOf(s.progression).constructor;
  return { hp, configured: Progression.enemyHealth, fire: s.damageOf('fireball'), melee: s.damageOf('meleeStrike'),
           fireStat: s.progression.statsFor('fireball').damage,
           meleeStat: s.progression.statsFor('meleeStrike').damage,
           sword: s.gearBonus.attack,
           passive: s.mods.shard.damage,
           fireBase: window.config.SKILL_BASE.fireball.damage,
           meleeBase: window.config.SKILL_BASE.meleeStrike.damage };
`);
console.log('dials:', JSON.stringify(dials));
check('enemy hp follows enemyHpScale', dials.hp === dials.configured,
  `hp=${dials.hp} at enemyHpScale=1 (configured maxHp=${dials.configured})`);
// At a dial of 1: the base plus the sword in hand's flat attack, then the
// run's picks (a 증가) and the tree (an 증폭) over the lot — Modifiers.damageFor (0.93).
const folded = (base, stat) => Math.round((base + dials.sword) * (stat / base) * dials.passive);
check('damage is the stat plus the sword, at a dial of 1',
  dials.fire === folded(dials.fireBase, dials.fireStat) &&
    dials.melee === folded(dials.meleeBase, dials.meleeStat),
  `fireball ${dials.fireStat}+${dials.sword} -> ${dials.fire}, melee ${dials.meleeStat}+${dials.sword} -> ${dials.melee}`);

// --- 8. a shot in the air outlasts a level-up's cards (0.114) ---
// A popup holds the run by pausing the world; the shots' own clocks used to
// run on, and they were gone — the survivor's and the enemies' — when it closed.
await run(`
  s.spawner.clear();
  const fire = s.weapons.find((w) => w.definition.id === 'fireball') ?? (s.acquire('fireball'), s.weapons.find((w) => w.definition.id === 'fireball'));
  const shot = fire.projectiles.get();
  shot.launch(s.player.x, s.player.y, 0, { damage: 1, speed: 10, range: 30, pierce: 0, chillMs: 0 });
  window.__heldShot = shot;
  const bolt = s.combat.enemyShots.get(s.player.x + 400, s.player.y);
  bolt.fire(s.player.x + 400, s.player.y, Math.PI, { ...window.config.ENEMY_KINDS.shooter.shot, speed: 1, lifespanMs: 2000 });
  window.__heldBolt = bolt;
  // And a drop on the ground (0.115): its minute holds too.
  s.combat.dropPotionAt(s.player.x - 500, s.player.y);
  window.__heldItem = s.combat.potions.getChildren().find((d) => d.active);
  window.__heldLife = { shot: shot.remainingMs, bolt: bolt.remainingMs, item: window.__heldItem.remainingMs };
  s.choosing = true;
  s.physics.pause();
  return 1;
`);
const life = await run(`return window.__heldLife;`);
await sleep(Math.max(life.shot, life.bolt) + 800);
const held = await run(`
  const out = { shot: window.__heldShot.active, bolt: window.__heldBolt.active,
    shotLeft: Math.round(window.__heldShot.remainingMs), boltLeft: Math.round(window.__heldBolt.remainingMs),
    itemLeft: Math.round(window.__heldItem.remainingMs), life: window.__heldLife };
  s.physics.resume();
  s.choosing = false;
  window.__heldShot.despawn();
  window.__heldBolt.despawn();
  window.__heldItem.collect();
  return out;
`);
check('a shot in the air — the survivor’s or an enemy’s — waits out a popup longer than its life, its clock held, and a drop’s minute too',
  held.shot && held.bolt && held.shotLeft === Math.round(held.life.shot) && held.boltLeft === Math.round(held.life.bolt) &&
    held.itemLeft === Math.round(held.life.item),
  JSON.stringify(held));

// --- 9. 독성폭발 (0.122): a ring out to its range, a hit and a stack of 중독 on all it reaches ---
await run(`
  s.spawner.clear();
  s.choosing = false;
  window.__crit = window.config.PLAYER.critChance;
  window.config.PLAYER.critChance = 0;
  window.__addXp = s.progression.addXp;
  s.progression.addXp = () => {};
  if (!s.owned.has('poisonNova')) s.acquire('poisonNova');
  window.__allWeapons = s.weapons.slice();
  const nova = s.weapons.find((w) => w.definition.id === 'poisonNova');
  // Only the burst fights, so every point lost is its own.
  s.weapons.splice(0, s.weapons.length, nova);
  const real = nova.update.bind(nova);
  nova.update = (d, c) => { window.__novaCtx = c; real(d, c); };
  window.__nova = nova;
  const p = s.player, range = s.progression.rangeFor('poisonNova');
  p.setInvulnerable(true);
  const put = (dx) => { const e = s.spawner.group.get(p.x + dx, p.y); e.spawn(p.x + dx, p.y, p, 'brute', s.spawner.hooks); return e; };
  window.__inside = [put(range * 0.5), put(-range * 0.6)];
  window.__outside = put(range * 3);
  window.__full = window.__inside.map((e) => e.hp);
  nova.sinceCastMs = 1e9;
  return 1;
`);
await cdp.until(`window.__nova && window.__nova.poisoned.size > 1`, 5000, 20);
await shot('skills-09-blast-mid');
await sleep(260);
await shot('skills-09-blast-late');
const novaHit = await run(`
  const nova = window.__nova;
  return { hit: window.__inside.map((e, i) => window.__full[i] - e.hp), outside: window.__outside.hp === window.__outside.maxHp,
           stacks: window.__inside.map((e) => nova.poisoned.get(e)?.stacks ?? 0), outsidePoisoned: nova.poisoned.has(window.__outside),
           hp: window.__inside.map((e) => e.hp), damage: window.__novaCtx.damage };
`);
check('독성폭발: the ring hits and poisons everything within its range, and nothing past it',
  novaHit.hit.every((h) => h >= Math.floor(novaHit.damage)) && novaHit.outside && !novaHit.outsidePoisoned && novaHit.stacks.every((n) => n >= 1),
  JSON.stringify(novaHit));
await run(`window.__inside.forEach((e) => { window.__nova.poisoned.get(e).stacks = 7; }); window.__nova.sinceCastMs = -1e9; return 1;`);
await sleep(400);
await shot('skills-09-nova-stacks');
await sleep(800);
const novaTick = await run(`return { hp: window.__inside.map((e) => e.hp), left: window.__nova.poisoned.size };`);
check('and the poison keeps hurting them after the ring has gone',
  novaTick.hp.every((h, i) => h < novaHit.hp[i]) && novaTick.left >= 2,
  `${novaHit.hp.join('/')} → ${novaTick.hp.join('/')}`);
const novaRules = await run(`
  const nova = window.__nova, C = window.config, P = C.POISON_NOVA, e = window.__inside[0], near = window.__inside[1];
  const plain = { ...window.__novaCtx, mastered: false, masteredTwice: false };
  const fresh = (x) => { nova.poisoned.delete(x); };
  // Stacks stop at maxStacks; every hit starts the whole poison's clock over.
  fresh(e);
  for (let i = 0; i < P.maxStacks + 3; i++) nova.poison(e, plain);
  const entry = nova.poisoned.get(e);
  const stacks = entry.stacks;
  entry.leftMs = 100;
  nova.poison(e, plain);
  const refreshed = nova.poisoned.get(e).leftMs === P.durationMs;
  // 각성: stacksPerHitAwakened a hit.
  fresh(e);
  nova.poison(e, { ...plain, mastered: true });
  const awakened = nova.poisoned.get(e).stacks;
  // 2차 각성: reaching the top, it bursts — its stacks gone — on all within range, poisoning none.
  fresh(e); fresh(near);
  near.x = e.x + plain.range * 0.5; near.y = e.y;
  nova.poisoned.set(e, { ...nova.poisoned.get(e) ?? {}, enemy: e, lives: e.lives, stacks: P.maxStacks - 1, leftMs: P.durationMs, perStack: 0, sinceTickMs: 0, phase: 0 });
  const nearHp = near.hp, bursts = nova.burstCount;
  nova.poison(e, { ...plain, masteredTwice: true });
  const want = P.maxStacks * plain.damage * P.poisonShare * (P.durationMs / 1000);
  return { stacks, max: P.maxStacks, refreshed, awakened, perHit: P.stacksPerHitAwakened,
           burst: nova.burstCount - bursts, cleared: !nova.poisoned.has(e), nearPoisoned: nova.poisoned.has(near),
           nearLost: nearHp - near.hp, want: Math.round(want),
           potion: s.heldBonus.potionChanceScale, potionWant: C.SKILL_HELD_BONUS.poisonNova.potionChanceScale };
`);
check('stacks stop at maxStacks and every hit starts the poison over; awakened, a hit adds stacksPerHitAwakened',
  novaRules.stacks === novaRules.max && novaRules.refreshed && novaRules.awakened === novaRules.perHit,
  JSON.stringify(novaRules));
check('awakened twice, reaching the top it bursts for the whole poison on all within range, its stacks gone, poisoning none',
  novaRules.burst === 1 && novaRules.cleared && !novaRules.nearPoisoned && Math.abs(novaRules.nearLost - novaRules.want) <= 1,
  `lost ${novaRules.nearLost} of ${novaRules.want}`);
// 2차 각성: only reaching the top bursts — a poisoned enemy that dies short of it does not (0.125).
const novaDeath = await run(`
  const nova = window.__nova, C = window.config, P = C.POISON_NOVA, p = s.player;
  const twice = { ...window.__novaCtx, mastered: false, masteredTwice: true };
  const put = (dx) => { const e = s.spawner.group.get(p.x + dx, p.y); e.spawn(p.x + dx, p.y, p, 'brute', s.spawner.hooks); return e; };
  const dying = put(30), beside = put(30 + twice.range * 0.5);
  nova.poisoned.delete(beside);
  nova.poison(dying, twice);
  nova.poisoned.get(dying).stacks = 4;
  const besideHp = beside.hp, bursts = nova.burstCount;
  s.combat.hit(dying, 1e9);
  nova.sinceCastMs = -1e9;
  nova.update(16, twice);
  const want = 4 * twice.damage * P.poisonShare * (P.durationMs / 1000);
  return { burst: nova.burstCount - bursts, lost: besideHp - beside.hp, want: Math.round(want), besidePoisoned: nova.poisoned.has(beside) };
`);
await run(`window.__nova.poison(window.__inside[1], { ...window.__novaCtx, masteredTwice: true }); window.__nova.poisoned.get(window.__inside[1]) && (window.__nova.poisoned.get(window.__inside[1]).stacks = 9); window.__nova.poison(window.__inside[1], { ...window.__novaCtx, masteredTwice: true }); return 1;`);
await sleep(90);
await shot('skills-09-burst');
check('awakened twice, a poisoned enemy that dies short of the top does not burst',
  novaDeath.burst === 0 && novaDeath.lost === 0 && !novaDeath.besidePoisoned,
  JSON.stringify(novaDeath));
// 0.124: the poison wears on a 도망자 without sending it running; a hit still does.
await run(`
  const nova = window.__nova, p = s.player;
  const f = s.spawner.group.get(p.x + 60, p.y);
  f.spawn(p.x + 60, p.y, p, 'fugitive', s.spawner.hooks);
  window.__fugitive = f;
  nova.sinceCastMs = -1e9;
  nova.poison(f, { ...window.__novaCtx, mastered: false, masteredTwice: false });
  window.__fugitiveHp = f.hp;
  return 1;
`);
// Until a tick has landed (or three seconds): a fixed wait came up short with four Chromes running.
await cdp.until(`window.__fugitive.hp < window.__fugitiveHp`, 3000, 50);
const calm = await run(`
  const f = window.__fugitive;
  const out = { lost: window.__fugitiveHp - f.hp, fleeing: f.fleeTo !== undefined };
  s.combat.hit(f, 1);
  out.afterHit = f.fleeTo !== undefined;
  f.recycle();
  return out;
`);
check('a poisoned 도망자 takes the poison without running; a hit still sends it off',
  calm.lost > 0 && !calm.fleeing && calm.afterHit, JSON.stringify(calm));
check('holding it raises the potion’s drop chance',
  novaRules.potion === novaRules.potionWant && novaRules.potion > 1, `×${novaRules.potion}`);
await run(`
  s.weapons.splice(0, s.weapons.length, ...window.__allWeapons);
  s.progression.addXp = window.__addXp;
  window.config.PLAYER.critChance = window.__crit;
  s.spawner.clear();
  return 1;
`);

// --- 9b. 광선 (0.167): one enemy held, each hit on it a stack more ---
const beamRules = await run(`
  const C = window.config, B = C.BEAM, p = s.player;
  s.spawner.clear();
  s.choosing = false;
  const crit = C.PLAYER.critChance;
  C.PLAYER.critChance = 0;
  const addXp = s.progression.addXp;
  s.progression.addXp = () => {};
  p.setInvulnerable(true);
  if (!s.owned.has('beam')) s.acquire('beam');
  const all = s.weapons.slice();
  const beam = s.weapons.find((w) => w.definition.id === 'beam');
  window.__beam = beam;
  const range = s.progression.rangeFor('beam');
  // A hand-made context: a small hit, so nothing dies before the checks are done.
  const ctx = { origin: p, enemies: s.spawner.group, damage: 10, cooldownMs: 400, range, hit: s.hitFor('beam'),
                mastered: false, masteredTwice: false, enemyShots: s.combat.enemyShots, repeatChance: 0 };
  const put = (dx, dy = 0) => { const e = s.spawner.group.get(p.x + dx, p.y + dy); e.spawn(p.x + dx, p.y + dy, p, 'brute', s.spawner.hooks); return e; };
  const tick = (c = ctx) => { beam.sinceTickMs = 1e9; beam.update(16, c); };
  const idle = (c = ctx) => { beam.sinceTickMs = -1e9; beam.update(16, c); };
  beam.target = undefined; beam.stacks = 0;
  const out = {};

  // The nearest is taken; the first hit is the bare damage, the next one a stack more.
  // The beam runs on through it: one behind takes a share, one aside nothing.
  const near = put(60), far = put(140), off = put(60, 120);
  let hp = near.hp;
  tick();
  out.took = beam.target === near;
  out.first = hp - near.hp;
  hp = near.hp;
  tick();
  out.second = hp - near.hp;
  out.secondWant = Math.round(ctx.damage * (1 + B.rampPerStack));
  out.farTook = far.maxHp - far.hp;
  out.farWant = Math.round(ctx.damage * B.pierce.damageShare) + Math.round(ctx.damage * (1 + B.rampPerStack) * B.pierce.damageShare);
  out.offUntouched = off.hp === off.maxHp;
  off.recycle();
  // Stacks stop at the top.
  for (let i = 0; i < B.maxStacks + 3; i++) tick();
  out.stacks = beam.stacks;
  hp = near.hp;
  tick();
  out.top = hp - near.hp;
  out.topWant = Math.round(ctx.damage * (1 + B.rampPerStack * B.maxStacks));
  // It stays on its enemy, whatever comes nearer.
  const nearer = put(25);
  tick();
  out.stayed = beam.target === near;
  // Past the leash it lets go, and the next enemy starts from nothing.
  near.x = p.x + range * B.leash + near.shownRadius + 60;
  tick();
  out.letGo = beam.target === nearer;
  out.fresh = beam.stacks;
  near.recycle();

  // Its enemy dead: nothing kept — awakened, carryShare of the stacks.
  beam.stacks = 8;
  s.combat.hit(nearer, 1e9);
  idle();
  out.plainCarry = beam.stacks;
  out.next = beam.target === far;
  const third = put(30);
  beam.target = third; beam.lives = third.lives; beam.stacks = 8;
  s.combat.hit(third, 1e9);
  idle({ ...ctx, mastered: true });
  out.carry = beam.stacks;
  out.carryWant = Math.floor(8 * B.carryShare);

  // 2차 각성: wider, and the whole hit on what else stands in it.
  s.spawner.clear();
  const front = put(60), behind = put(130), aside = put(60, 120);
  // Just outside the plain beam, inside the awakened one.
  const edgeAt = (B.pierce.width + B.pierce.awakened.width) / 4 + front.shownRadius;
  const edge = put(110, edgeAt);
  const edgeHp = edge.hp;
  beam.target = undefined; beam.stacks = 0;
  const behindHp = behind.hp, asideHp = aside.hp, frontHp = front.hp;
  tick({ ...ctx, masteredTwice: true });
  out.pierceFront = frontHp - front.hp;
  out.pierceBehind = behindHp - behind.hp;
  out.pierceWant = Math.round(ctx.damage * B.pierce.awakened.damageShare);
  out.pierceEdge = edgeHp - edge.hp;
  out.pierceAside = asideHp - aside.hp;

  out.damage = ctx.damage;
  out.max = B.maxStacks;
  out.crit = s.heldBonus.critMultiplier;
  out.critWant = C.SKILL_HELD_BONUS.beam.critMultiplier;
  // Left on one enemy for a picture.
  s.spawner.clear();
  window.__beamAll = all;
  s.weapons.splice(0, s.weapons.length, beam);
  beam.target = undefined; beam.stacks = 0;
  window.__beamMark = put(150, -60);
  window.__beamRestore = () => { s.weapons.splice(0, s.weapons.length, ...all); s.progression.addXp = addXp; C.PLAYER.critChance = crit; s.spawner.clear(); };
  return out;
`);
check('광선: it takes the nearest enemy, and each hit on it is a stack stronger',
  beamRules.took && beamRules.first === beamRules.damage && beamRules.second === beamRules.secondWant,
  JSON.stringify(beamRules));
check('its stacks stop at maxStacks, and a hit at the top is worth all of them',
  beamRules.stacks === beamRules.max && beamRules.top === beamRules.topWant, `${beamRules.stacks} stacks, ${beamRules.top} of ${beamRules.topWant}`);
check('it stays on its enemy whatever comes nearer, lets go past the leash, and starts the next from nothing',
  beamRules.stayed && beamRules.letGo && beamRules.fresh === 1, `stayed ${beamRules.stayed}, let go ${beamRules.letGo}, ${beamRules.fresh} stack`);
check('its enemy dead, the next starts from nothing — awakened, from carryShare of the stacks',
  beamRules.plainCarry === 0 && beamRules.next && beamRules.carry === beamRules.carryWant && beamRules.carry > 0,
  `plain ${beamRules.plainCarry}, awakened ${beamRules.carry} of ${beamRules.carryWant}`);
check('the beam runs on through its enemy: one behind takes a share of each hit, one aside nothing',
  Math.abs(beamRules.farTook - beamRules.farWant) <= 1 && beamRules.farTook > 0 && beamRules.offUntouched,
  `behind ${beamRules.farTook} of ${beamRules.farWant}, aside untouched ${beamRules.offUntouched}`);
check('awakened twice, the beam is wider and what it runs through takes the whole hit',
  beamRules.pierceFront === beamRules.damage && beamRules.pierceBehind === beamRules.pierceWant && beamRules.pierceEdge === beamRules.pierceWant && beamRules.pierceAside === 0,
  `front ${beamRules.pierceFront}, behind ${beamRules.pierceBehind} and edge ${beamRules.pierceEdge} of ${beamRules.pierceWant}, aside ${beamRules.pierceAside}`);
check('holding it raises what a critical hit is worth',
  beamRules.crit === beamRules.critWant && beamRules.crit > 0, `+${beamRules.crit}`);
await cdp.until(`window.__beam.target === window.__beamMark && window.__beam.stacks >= 3`, 5000, 20);
await shot('skills-09b-beam');
const beamLive = await run(`
  const beam = window.__beam, mark = window.__beamMark;
  const out = { on: beam.target === mark, stacks: beam.stacks, hurt: mark.hp < mark.maxHp };
  window.__beamRestore();
  return out;
`);
check('and in a run it holds its enemy and builds stacks on it', beamLive.on && beamLive.stacks >= 3 && beamLive.hurt, JSON.stringify(beamLive));

// --- 9c. 내려찍기 (0.172): everything round the survivor struck and stunned, harder at the middle ---
const slamRules = await run(`
  const C = window.config, G = C.GROUND_SLAM, p = s.player;
  s.spawner.clear();
  s.choosing = false;
  const crit = C.PLAYER.critChance;
  C.PLAYER.critChance = 0;
  const addXp = s.progression.addXp;
  s.progression.addXp = () => {};
  p.setInvulnerable(true);
  if (!s.owned.has('groundSlam')) s.acquire('groundSlam');
  const all = s.weapons.slice();
  const slam = s.weapons.find((w) => w.definition.id === 'groundSlam');
  const range = s.progression.rangeFor('groundSlam');
  // A hand-made context: a hit small enough that nothing dies before the checks are done.
  const ctx = { origin: p, enemies: s.spawner.group, damage: 20, cooldownMs: 1000, range, hit: s.hitFor('groundSlam'),
                mastered: false, masteredTwice: false, enemyShots: s.combat.enemyShots, repeatChance: 0 };
  const put = (dx, dy = 0, kind = 'brute') => { const e = s.spawner.group.get(p.x + dx, p.y + dy); e.spawn(p.x + dx, p.y + dy, p, kind, s.spawner.hooks); return e; };
  const cast = (c = ctx) => { slam.castNow(); slam.update(16, c); };
  const out = {};

  // On the survivor: the whole hit. At the rim: edgeShare of it. Past it: nothing.
  const mid = put(4);
  const r = mid.shownRadius;
  const rim = put(0, range + r - 0.5), beyond = put(-(range + r + 30));
  cast();
  out.mid = mid.maxHp - mid.hp;
  out.rim = rim.maxHp - rim.hp;
  out.rimWant = Math.round(ctx.damage * G.edgeShare);
  out.beyond = beyond.maxHp - beyond.hp;
  // Struck is stunned: it neither steps nor throws, and without the 각성 takes no more for it.
  out.stunned = mid.isStunned && mid.isFrozen && rim.isStunned;
  out.spared = !beyond.isStunned;
  out.plainAmp = mid.stunAmplify;
  // It wears off after stunMs.
  for (let t = 0; t < G.stunMs + 100; t += 50) mid.update(0, 50);
  out.woreOff = !mid.isStunned && !mid.isFrozen;
  // Fresh out of a stun it cannot be stunned again; after stunRestMs it can.
  cast();
  out.rested = !mid.isStunned;
  for (let t = 0; t < G.stunRestMs + 50; t += 50) mid.update(0, 50);
  cast();
  out.again = mid.isStunned;
  // No enemy in reach: it waits rather than strike the air.
  s.spawner.clear();
  const before = slam.slams;
  put(range + 200);
  cast();
  out.waited = slam.slams === before;

  // A 키메라 is struck but never stunned.
  s.spawner.clear();
  const chimera = put(30, 0, 'chimera');
  cast();
  out.chimeraHurt = chimera.hp < chimera.maxHp;
  out.chimeraStunned = chimera.isStunned || chimera.isFrozen;

  // 각성: a stunned enemy takes stunAmplify more from every hit — not from the blow that stuns it.
  s.spawner.clear();
  const amp = put(4);
  cast({ ...ctx, mastered: true });
  out.blow = amp.maxHp - amp.hp;
  out.amp = amp.stunAmplify;
  let hp = amp.hp;
  s.combat.hit(amp, 100);
  out.ampHit = hp - amp.hp;
  out.ampWant = Math.round(100 * (1 + G.stunAmplify));

  // 2차 각성: a wave follows, wider, for a share, the same at any distance, stunning no one.
  s.spawner.clear();
  const inner = put(4), outer = put(0, range * (1 + G.aftershock.radiusScale) / 2 + inner.shownRadius);
  cast({ ...ctx, masteredTwice: true });
  out.queued = slam.aftershocks.length;
  out.outerBlow = outer.maxHp - outer.hp;
  hp = inner.hp;
  for (let t = 0; t < G.aftershock.delayMs + 32; t += 16) slam.update(16, { ...ctx, masteredTwice: true, cooldownMs: 1e9 });
  out.waveInner = hp - inner.hp;
  out.waveOuter = outer.maxHp - outer.hp;
  out.waveWant = Math.round(ctx.damage * G.aftershock.damageShare);
  out.waveStun = outer.isStunned;
  out.left = slam.aftershocks.length;

  // 보유 효과: an enemy's shot does less.
  out.held = s.heldBonus.shotDamageScale;
  out.heldWant = C.SKILL_HELD_BONUS.groundSlam.shotDamageScale;
  p.setInvulnerable(false);
  p.invulnerableUntil = 0;
  hp = p.hp;
  p.takeShot(20);
  out.shot = hp - p.hp;
  p.heal(1e9);
  p.setInvulnerable(true);

  out.damage = ctx.damage;
  out.ampShare = G.stunAmplify;
  // Left striking a few for a picture.
  s.spawner.clear();
  s.weapons.splice(0, s.weapons.length, slam);
  window.__slam = slam;
  window.__slamMarks = [put(30), put(-40, 20), put(10, -50)];
  window.__slamRestore = () => {
    s.weapons.splice(0, s.weapons.length, ...all.filter((w) => w !== slam));
    s.owned.delete('groundSlam');
    s.heldBonus = C.heldBonusFor(s.owned);
    p.applyHeld(s.heldBonus);
    s.progression.addXp = addXp; C.PLAYER.critChance = crit; s.spawner.clear();
  };
  return out;
`);
check('내려찍기: the whole hit at the middle, edgeShare of it at the rim, nothing past it',
  slamRules.mid === slamRules.damage && Math.abs(slamRules.rim - slamRules.rimWant) <= 1 && slamRules.beyond === 0,
  `mid ${slamRules.mid}, rim ${slamRules.rim} of ${slamRules.rimWant}, beyond ${slamRules.beyond}`);
check('what it strikes is stunned for stunMs — still, and no weaker for it without the 각성',
  slamRules.stunned && slamRules.spared && slamRules.plainAmp === 0 && slamRules.woreOff, JSON.stringify(slamRules));
check('fresh out of a stun it cannot be stunned again until stunRestMs has passed', slamRules.rested && slamRules.again, `rested ${slamRules.rested}, again ${slamRules.again}`);
check('with no enemy in reach it waits', slamRules.waited);
check('a 키메라 is hurt but never stunned', slamRules.chimeraHurt && !slamRules.chimeraStunned);
check('awakened, a stunned enemy takes stunAmplify more from the next hit, not from the blow itself',
  slamRules.blow === slamRules.damage && slamRules.amp === slamRules.ampShare && slamRules.ampHit === slamRules.ampWant,
  `blow ${slamRules.blow}, then ${slamRules.ampHit} of ${slamRules.ampWant}`);
check('awakened twice, a wider wave follows for a share: it reaches past the blow, and stuns no one',
  slamRules.queued === 1 && slamRules.outerBlow === 0 && slamRules.waveInner === slamRules.waveWant &&
  slamRules.waveOuter === slamRules.waveWant && !slamRules.waveStun && slamRules.left === 0,
  `inner ${slamRules.waveInner}, outer ${slamRules.waveOuter} of ${slamRules.waveWant}`);
check('holding it takes a share off an enemy shot',
  slamRules.held === slamRules.heldWant && slamRules.held < 1 && slamRules.shot === Math.round(20 * slamRules.heldWant),
  `×${slamRules.held}, a 20 shot took ${slamRules.shot}`);
await cdp.until(`window.__slam.slams >= 2 && window.__slamMarks.some((e) => e.active && e.isStunned)`, 8000, 20);
await shot('skills-09c-groundSlam');
const slamLive = await run(`
  const out = { slams: window.__slam.slams, hurt: window.__slamMarks.some((e) => !e.active || e.hp < e.maxHp) };
  window.__slamRestore();
  out.gone = !s.owned.has('groundSlam') && s.heldBonus.shotDamageScale === 1;
  return out;
`);
check('and in a run it lands on what stands round the survivor', slamLive.slams >= 2 && slamLive.hurt && slamLive.gone, JSON.stringify(slamLive));

// --- 9d. 회전베기 (0.172): all round, stronger with every enemy the spin catches ---
const whirlRules = await run(`
  const C = window.config, W = C.WHIRLWIND, p = s.player;
  s.spawner.clear();
  s.choosing = false;
  const crit = C.PLAYER.critChance;
  C.PLAYER.critChance = 0;
  const addXp = s.progression.addXp;
  s.progression.addXp = () => {};
  p.setInvulnerable(true);
  if (!s.owned.has('whirlwind')) s.acquire('whirlwind');
  const all = s.weapons.slice();
  const whirl = s.weapons.find((w) => w.definition.id === 'whirlwind');
  const range = s.progression.rangeFor('whirlwind');
  const ctx = { origin: p, enemies: s.spawner.group, damage: 10, cooldownMs: 1000, range, hit: s.hitFor('whirlwind'),
                mastered: false, masteredTwice: false, enemyShots: s.combat.enemyShots, repeatChance: 0 };
  const put = (dx, dy = 0, kind = 'brute') => { const e = s.spawner.group.get(p.x + dx, p.y + dy); e.spawn(p.x + dx, p.y + dy, p, kind, s.spawner.hooks); return e; };
  const cast = (c = ctx) => { whirl.castNow(); whirl.update(16, c); };
  const out = {};

  // One enemy: the hit and one enemy's worth more. Three, on every side: three's worth, each.
  const lone = put(20);
  const r = lone.shownRadius;
  const beyond = put(range + r + 40);
  cast();
  out.one = lone.maxHp - lone.hp;
  out.oneWant = Math.round(ctx.damage * (1 + W.perEnemy));
  out.beyond = beyond.maxHp - beyond.hp;
  s.spawner.clear();
  const three = [put(25), put(-25), put(0, 25)];
  cast();
  out.three = three.map((e) => e.maxHp - e.hp);
  out.threeWant = Math.round(ctx.damage * (1 + W.perEnemy * 3));
  // A crowd past the cap counts only maxEnemies.
  s.spawner.clear();
  const crowd = [];
  for (let i = 0; i < W.maxEnemies + 4; i++) {
    const a = (i / (W.maxEnemies + 4)) * Math.PI * 2;
    crowd.push(put(Math.cos(a) * 30, Math.sin(a) * 30));
  }
  cast();
  out.caught = whirl.lastCaught;
  out.crowdSize = crowd.length;
  out.crowd = crowd[0].maxHp - crowd[0].hp;
  out.crowdWant = Math.round(ctx.damage * (1 + W.perEnemy * W.maxEnemies));
  out.crowdAll = crowd.every((e) => e.maxHp - e.hp === out.crowd);
  // No enemy in reach: it waits.
  s.spawner.clear();
  const before = whirl.spins;
  put(range + 200);
  cast();
  out.waited = whirl.spins === before;

  // 각성: each kill of a spin brings the next sooner — none without it, hasteMax at most.
  const doomed = (n) => { s.spawner.clear(); for (let i = 0; i < n; i++) { const e = put(20 + i, i % 2 ? 20 : -20); e.hp = 1; } };
  doomed(2);
  cast();
  out.plainHaste = whirl.haste;
  doomed(2);
  cast({ ...ctx, mastered: true });
  out.haste = whirl.haste;
  out.hasteWant = Math.min(W.hasteMax, 2 * W.hastePerKill);
  const many = Math.ceil(W.hasteMax / W.hastePerKill) + 2;
  doomed(many);
  cast({ ...ctx, mastered: true });
  out.hasteTop = whirl.haste;
  out.hasteMax = W.hasteMax;
  // And the wait really is shorter: a spin comes before the full cooldown is up.
  s.spawner.clear();
  put(20);
  const spins = whirl.spins;
  whirl.sinceSpinMs = 0;
  whirl.update(ctx.cooldownMs * (1 - W.hasteMax) + 1, { ...ctx, mastered: true });
  out.sooner = whirl.spins === spins + 1;

  // 2차 각성: it reaches further, and every shotClearEvery-th spin strikes down the shots inside it.
  s.spawner.clear();
  const far = put(range * (1 + W.reachScale) / 2 + r);
  cast();
  out.farPlain = far.maxHp - far.hp;
  cast({ ...ctx, masteredTwice: true });
  out.farTwice = far.maxHp - far.hp;
  const spec = { ...C.ENEMY_KINDS.shooter.shot, speed: 1, lifespanMs: 60000 };
  const bolt = (dx) => { const b = s.combat.enemyShots.get(p.x + dx, p.y); b.fire(p.x + dx, p.y, 0, spec); return b; };
  const inside = bolt(30), outside = bolt(range * W.reachScale + 80);
  whirl.spins = 0; whirl.strikes = 0;
  const cleared = [];
  for (let i = 0; i < W.shotClearEvery; i++) { cast({ ...ctx, masteredTwice: true }); cleared.push(!inside.active); }
  out.cleared = cleared;
  out.clearEvery = W.shotClearEvery;
  out.outsideLeft = outside.active;
  out.strikes = whirl.strikes;
  outside.despawn();
  const kept = bolt(30);
  whirl.spins = 0;
  for (let i = 0; i < W.shotClearEvery; i++) cast();
  out.plainKept = kept.active;
  kept.despawn();

  // 보유 효과: every area wider.
  out.area = s.heldBonus.areaScale;
  out.areaWant = C.heldBonusFor([...s.owned].filter((id) => id !== 'whirlwind')).areaScale * C.SKILL_HELD_BONUS.whirlwind.areaScale;

  // Left spinning in a ring of enemies for a picture.
  s.spawner.clear();
  s.weapons.splice(0, s.weapons.length, whirl);
  whirl.haste = 0;
  window.__whirl = whirl;
  window.__whirlSpins = whirl.spins;
  window.__whirlMarks = [0, 1, 2, 3, 4, 5].map((i) => put(Math.cos(i) * 40, Math.sin(i) * 40));
  window.__whirlRestore = () => {
    s.weapons.splice(0, s.weapons.length, ...all.filter((w) => w !== whirl));
    s.owned.delete('whirlwind');
    s.heldBonus = C.heldBonusFor(s.owned);
    p.applyHeld(s.heldBonus);
    s.progression.addXp = addXp; C.PLAYER.critChance = crit; s.spawner.clear();
  };
  return out;
`);
check('회전베기: one enemy takes the hit and one enemy’s worth more; one out of reach nothing',
  whirlRules.one === whirlRules.oneWant && whirlRules.beyond === 0, `${whirlRules.one} of ${whirlRules.oneWant}, beyond ${whirlRules.beyond}`);
check('three on every side each take three enemies’ worth more',
  whirlRules.three.every((d) => d === whirlRules.threeWant) && whirlRules.threeWant > whirlRules.oneWant, `${whirlRules.three} of ${whirlRules.threeWant}`);
check('a crowd past the cap is all hit, but counts only maxEnemies',
  whirlRules.caught === whirlRules.crowdSize && whirlRules.crowd === whirlRules.crowdWant && whirlRules.crowdAll,
  `${whirlRules.caught} caught, ${whirlRules.crowd} of ${whirlRules.crowdWant}`);
check('with no enemy in reach it waits', whirlRules.waited);
check('awakened, each kill of a spin brings the next sooner, up to hasteMax — and not at all without it',
  whirlRules.plainHaste === 0 && Math.abs(whirlRules.haste - whirlRules.hasteWant) < 1e-9 && whirlRules.haste > 0 &&
  Math.abs(whirlRules.hasteTop - whirlRules.hasteMax) < 1e-9 && whirlRules.sooner,
  `plain ${whirlRules.plainHaste}, two kills ${whirlRules.haste}, top ${whirlRules.hasteTop}, sooner ${whirlRules.sooner}`);
check('awakened twice it reaches further',
  whirlRules.farPlain === 0 && whirlRules.farTwice > 0, `plain ${whirlRules.farPlain}, twice ${whirlRules.farTwice}`);
check('and every shotClearEvery-th spin strikes down the shots inside it — only those, and only awakened twice',
  whirlRules.cleared.slice(0, -1).every((gone) => !gone) && whirlRules.cleared.at(-1) === true &&
  whirlRules.outsideLeft && whirlRules.strikes === 1 && whirlRules.plainKept,
  `${JSON.stringify(whirlRules.cleared)}, outside left ${whirlRules.outsideLeft}, ${whirlRules.strikes} struck, plain kept ${whirlRules.plainKept}`);
check('holding it widens every area',
  Math.abs(whirlRules.area - whirlRules.areaWant) < 1e-9 && whirlRules.area > 1, `×${whirlRules.area}`);
await cdp.until(`window.__whirl.spins >= window.__whirlSpins + 2`, 8000, 10);
await shot('skills-09d-whirlwind');
const whirlLive = await run(`
  const out = { spun: window.__whirl.spins - window.__whirlSpins, hurt: window.__whirlMarks.some((e) => !e.active || e.hp < e.maxHp) };
  window.__whirlRestore();
  out.gone = !s.owned.has('whirlwind');
  return out;
`);
check('and in a run it spins on what stands round the survivor', whirlLive.spun >= 2 && whirlLive.hurt && whirlLive.gone, JSON.stringify(whirlLive));

// --- 0.136: a held run holds the enemies too — no volley stored up behind a card ---
const heldRun = await cdp.evaluate(`(() => {
  const s = window.game.scene.getScene('GameScene');
  s.spawner.clear();
  s.combat.enemyShots.getChildren().forEach((x) => x.active && x.despawn());
  const p = s.player;
  const shooter = s.spawner.group.get(p.x + 160, p.y);
  shooter.spawn(p.x + 160, p.y, p, 'shooter', s.spawner.hooks);
  const boss = s.spawner.group.get(p.x - 260, p.y);
  boss.spawn(p.x - 260, p.y, p, 'boss', s.spawner.hooks);
  const shots = () => s.combat.enemyShots.getChildren().filter((x) => x.active).length;
  const fugitive = s.spawner.group.get(p.x, p.y + 300);
  fugitive.spawn(p.x, p.y + 300, p, 'fugitive', s.spawner.hooks);
  const lifeBefore = fugitive.lifeLeftMs;
  s.physics.pause();
  // Ten seconds behind a card, in frame-sized steps (Enemy.update clamps its delta).
  for (let t = 0; t < 10000; t += 50) s.spawner.group.getChildren().forEach((e) => e.active && e.update(0, 50));
  const whilePaused = shots();
  const lifeHeld = fugitive.lifeLeftMs === lifeBefore;
  s.physics.resume();
  // And once it goes on, they fight again.
  for (let t = 0; t < 6000; t += 50) s.spawner.group.getChildren().forEach((e) => e.active && e.update(0, 50));
  const after = shots();
  s.spawner.clear();
  s.combat.enemyShots.getChildren().forEach((x) => x.active && x.despawn());
  return { whilePaused, lifeHeld, after };
})()`);
console.log('held run:', JSON.stringify(heldRun));
check('behind a card no 사수 or 우두머리 fires, and a 도망자’s clock holds — nothing comes all at once when it closes',
  heldRun.whilePaused === 0 && heldRun.lifeHeld === true, JSON.stringify(heldRun));
check('and when the run goes on they fire again', heldRun.after > 0, JSON.stringify(heldRun));

console.log('\n=== SUMMARY ===');
const failed = results.filter((r) => !r.p);
console.log(`${results.length - failed.length}/${results.length} passed`);
if (failed.length) console.log('failed:', failed.map((f) => f.n).join(' | '));
console.log(failed.length ? 'RESULT: FAIL' : 'RESULT: PASS');
cdp.close();
