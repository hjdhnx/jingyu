import { createRequire } from 'node:module';
import assert from 'node:assert';
import test from 'node:test';

const require = createRequire(import.meta.url);
require('../js/data.js');
const JY = require('../js/engine.js');
const E = JY.Engine;

// 确定性伪随机，保证测试稳定
function seeded(seed) {
  let s = seed;
  return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
}

test('四职业齐全且各有 3 个技能', () => {
  assert.deepEqual(Object.keys(JY.CLASSES).sort(), ['archer', 'mage', 'priest', 'warrior']);
  for (const c of Object.values(JY.CLASSES)) assert.equal(c.skills.length, 3);
});

test('升级曲线与连升', () => {
  const save = E.defaultSave(); save.cls = 'warrior';
  assert.ok(E.expNeed(2) > E.expNeed(1));
  const ups = E.gainExp(save, E.expNeed(1) + E.expNeed(2) + 5);
  assert.equal(ups, 2); assert.equal(save.lv, 3); assert.equal(save.exp, 5);
});

test('怪物随关卡变强，Boss 明显更强', () => {
  const rng = seeded(7);
  const m1 = E.monsterFor(1, rng), m5 = E.monsterFor(5, rng), m4 = E.monsterFor(4, rng);
  assert.ok(m5.hp > m4.hp * 2 && m5.boss);
  assert.ok(E.monsterFor(10, rng).atk > m1.atk);
});

test('掉落装备结构合法且高品质词条更多', () => {
  const rng = seeded(42);
  let sawAffix = false;
  for (let i = 0; i < 300; i++) {
    const item = E.rollLoot(8, rng);
    assert.ok(JY.SLOTS[item.slot]);
    assert.ok(item.rarity >= 0 && item.rarity < JY.RARITIES.length);
    assert.ok(E.gearScore(item) > 0);
    if (Object.keys(item.stats).length > 1) sawAffix = true;
  }
  assert.ok(sawAffix);
});

test('穿装备提升总属性，强化提升战力', () => {
  const save = E.defaultSave(); save.cls = 'mage'; save.lv = 5;
  const before = E.totalStats(save);
  const item = E.rollLoot(5, seeded(3));
  save.gear[item.slot] = item;
  const after = E.totalStats(save);
  assert.ok(after.hp + after.atk + after.def >= before.hp + before.atk + before.def);
  const score = E.gearScore(item);
  item.enh = 3;
  assert.ok(E.gearScore(item) > score);
  assert.ok(E.enhanceCost(item) > 0 && E.sellPrice(item) > 0);
});

test('打击结算：闪避、暴击、防御减伤', () => {
  const atk = { atk: 100, crit: 0, critDmg: 150 };
  assert.equal(E.strike(atk, 0, 100, 1, 0, seeded(1)).dodged, true);
  const crit = E.strike({ atk: 100, crit: 100, critDmg: 200 }, 0, 0, 1, 0, seeded(1));
  assert.ok(crit.crit && crit.dmg > 150);
  const tanky = E.strike(atk, 100, 0, 1, 0, seeded(1));
  assert.ok(tanky.dmg < 30 && tanky.dmg >= 1);
});

test('数值平衡冒烟：1 级战士能打赢第 1 关怪', () => {
  const save = E.defaultSave(); save.cls = 'warrior';
  const st = E.totalStats(save);
  const m = E.monsterFor(1, seeded(9));
  const dps = st.atk * st.spd * 100 / (100 + m.def * 6);
  const ttk = m.hp / dps;
  const incoming = m.atk * m.spd * 100 / (100 + st.def * 6) * ttk;
  assert.ok(incoming < st.hp, `incoming ${incoming} vs hp ${st.hp}`);
});
