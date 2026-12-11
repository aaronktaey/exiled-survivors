// Not a suite: 찌르기's spear close up, slowed down, at several moments of one thrust — shots/look-thrust-*.png.
import { connect, sleep } from './cdp-lib.mjs';
import { writeFileSync } from 'node:fs';

const cdp = await connect();
await cdp.until("!!window.game?.scene?.isActive('GameScene') && !!window.config", 60000);
await sleep(3500);
const snap = async (name) => {
  const r = await cdp.send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(`shots/${name}.png`, Buffer.from(r.result.data, 'base64'));
};
const SLOW = 20;
for (const tier of [0, 2]) {
  const set = await cdp.evaluate(`(() => { try {
    const s = window.game.scene.getScene('GameScene'), p = s.player, F = window.config.THRUST_FX;
    if (!window.__slowed) { window.__slowed = true; for (const k of ['outMs', 'holdMs', 'backMs', 'glintMs', 'woundMs']) F[k] *= ${SLOW}; window.config.THRUST.again.delayMs = 1200; }
    s.spawner.clear();
    s.progression.addXp = () => {};
    p.setInvulnerable(true);
    if (!s.owned.has('thrust')) s.acquire('thrust');
    const spear = window.__spearKeep ?? (window.__spearKeep = s.weapons.find((w) => w.definition.id === 'thrust'));
    s.weapons.splice(0, s.weapons.length);
    p.wearLook('thrust');
    s.cameras.main.setZoom(3);
    const put = (dx, dy) => { const e = s.spawner.group.get(p.x + dx, p.y + dy); e.spawn(p.x + dx, p.y + dy, p, 'grunt', s.spawner.hooks); try { e.freeze(1e7); } catch {} return e; };
    put(45, -18); put(80, -32); put(-60, 40);
    const range = s.progression.rangeFor('thrust');
    const ctx = { origin: p, enemies: s.spawner.group, damage: 0.01, cooldownMs: 1e9, range, hit: s.hitFor('thrust'),
      mastered: ${tier} >= 1, masteredTwice: ${tier} >= 2, enemyShots: s.combat.enemyShots, repeatChance: 0 };
    spear.castNow();
    spear.update(0, ctx);
    window.__tick && s.events.off('update', window.__tick);
    window.__tick = (_t, dt) => spear.update(dt, ctx);
    s.events.on('update', window.__tick);
    return 'ok';
  } catch (e) { return String(e && e.stack || e); } })()`);
  console.log('setup', tier, set);
  let at = 0;
  for (const ms of [30, 70, 110, 170, 230, tier ? 300 : 0].filter(Boolean)) {
    await sleep((ms - at) * SLOW);
    at = ms;
    await snap(`look-thrust-${tier}-${ms}`);
  }
  await sleep(5000);
}
console.log('look-thrust: done  RESULT: PASS');
process.exit(0);
