// Not a suite: what a 우두머리 leaves, close up — shots/look-drops-*.png — and whether any two drops lie over each other.
import { connect, sleep } from './cdp-lib.mjs';
import { writeFileSync } from 'node:fs';

const cdp = await connect();
await cdp.until("!!window.game?.scene?.isActive('GameScene') && !!window.config", 60000);
await sleep(2000);
const snap = async (name) => {
  const r = await cdp.send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(`shots/${name}.png`, Buffer.from(r.result.data, 'base64'));
};
let bad = 0;
for (const [name, everything] of [['boss', false], ['all', true]]) {
  const out = await cdp.evaluate(`(() => { try {
    const s = window.game.scene.getScene('GameScene'), p = s.player, c = window.config;
    s.spawner.clear();
    p.setInvulnerable(true);
    s.weapons.splice(0, s.weapons.length);
    s.progression.addXp = () => {};
    const keep = [c.POTION.chance, c.MAGNET.chance, c.MANGO.chance, c.SKILL_PICK.dropChance, c.TALENT_SHARD.chance];
    if (${everything}) { c.POTION.chance = c.MAGNET.chance = c.MANGO.chance = c.SKILL_PICK.dropChance = c.TALENT_SHARD.chance = 1; }
    const x = p.x + 150, y = p.y - 40;
    const e = s.spawner.group.get(x, y);
    e.spawn(x, y, p, 'boss', s.spawner.hooks);
    s.combat.hit(e, 1e12);
    [c.POTION.chance, c.MAGNET.chance, c.MANGO.chance, c.SKILL_PICK.dropChance, c.TALENT_SHARD.chance] = keep;
    s.cameras.main.setZoom(2);
    s.cameras.main.stopFollow(); s.cameras.main.centerOn(x, y);
    const k = s.combat;
    const items = [k.skillDrops, k.gearDrops, k.orbDrops, k.boneDrops, k.randomSkillDrops, k.mangoDrops, k.magnetDrops, k.unknownRuneDrops, k.talentShardDrops, k.potions]
      .flatMap((g) => g.getChildren().filter((i) => i.active && !i.concealed));
    const R = window.Phaser?.Geom?.Rectangle;
    let over = 0;
    const boxes = items.map((i) => i.footprint(0));
    for (let a = 0; a < boxes.length; a++) for (let b = a + 1; b < boxes.length; b++) {
      const A = boxes[a], B = boxes[b];
      if (A.x < B.x + B.width && B.x < A.x + A.width && A.y < B.y + B.height && B.y < A.y + A.height) over++;
    }
    return JSON.stringify({ n: items.length, over, names: items.map((i) => (i.nameplate?.text ?? 'potion') + '@' + Math.round(i.x - x) + ',' + Math.round(i.y - y)) });
  } catch (e) { return String(e && e.stack || e); } })()`);
  console.log(name, out);
  try { if (JSON.parse(out).over) bad++; } catch { bad++; }
  await sleep(700);
  await snap(`look-drops-${name}`);
  await cdp.evaluate(`(() => { const s = window.game.scene.getScene('GameScene'); s.combat.collectEverything(); for (const g of [s.combat.mangoDrops, s.combat.magnetDrops, s.combat.potions]) g.getChildren().forEach((i) => i.active && i.collect()); return 1; })()`);
  await sleep(600);
}
console.log(`look-drops: done  RESULT: ${bad ? 'FAIL' : 'PASS'}`);
process.exit(0);
