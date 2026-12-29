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

test('四职业齐全，各有 5 个技能（含大招/神魔技）与一转二转分支', () => {
  assert.deepEqual(Object.keys(JY.CLASSES).sort(), ['archer', 'mage', 'priest', 'warrior']);
  for (const c of Object.values(JY.CLASSES)) {
    assert.equal(c.skills.length, 5);
    assert.deepEqual(c.skills.map(s => s.unlock), [1, 3, 5, 20, 55]);
    assert.ok(c.skills[3].ult);
    assert.equal(c.adv.length, 2);
  }
});

test('6 区域 × 10 关 = 60 关，剧情与套装齐全', () => {
  assert.equal(JY.ZONES.length, 6);
  assert.equal(JY.STAGES_PER_ZONE, 10);
  assert.equal(JY.BALANCE.maxStage, 60);
  for (const z of JY.ZONES) {
    assert.ok(z.story.length >= 2 && z.bossStory.length >= 2);
    assert.equal(z.monsters.length, 8);
  }
  assert.equal(JY.SETS.length, 6);
  assert.ok(JY.ENDING.length >= 2);
});

test('升级曲线、连升与 100 级上限', () => {
  const save = E.defaultSave(); save.cls = 'warrior';
  assert.ok(E.expNeed(2) > E.expNeed(1));
  const ups = E.gainExp(save, E.expNeed(1) + E.expNeed(2) + 5);
  assert.equal(ups, 2); assert.equal(save.lv, 3); assert.equal(save.exp, 5);
  save.lv = 79; save.exp = 0;
  E.gainExp(save, 1e9);
  assert.equal(save.lv, 100); assert.equal(save.exp, 0);
  assert.equal(E.gainExp(save, 1000), 0);
});

test('怪物：精英带词缀、Boss 更强、无尽深渊无限 scaling', () => {
  const rng = seeded(7);
  const m1 = E.monsterFor(1, rng);
  const elite = E.monsterFor(5, rng);
  const boss = E.monsterFor(10, rng);
  const normal9 = E.monsterFor(9, rng);
  assert.ok(elite.elite && elite.affixes.length === 1);
  assert.ok(JY.MON_AFFIXES[elite.affixes[0]]);
  assert.ok(boss.boss && boss.hp > normal9.hp * 2);
  assert.ok(E.monsterFor(60, rng).boss);
  const endless = E.monsterFor(75, rng);
  assert.ok(endless.endless && endless.zone === '无尽深渊');
  assert.ok(endless.hp > E.monsterFor(60, rng).hp);
  assert.ok(m1.hp < boss.hp);
  // 坚壳词缀减伤
  let shell = null;
  for (let i = 0; i < 200 && !shell; i++) {
    const m = E.monsterFor(15, seeded(i + 1));
    if (m.affixes.includes('shell')) shell = m;
  }
  assert.ok(shell && shell.dmgTakenMult === 0.65);
});

test('掉落装备结构合法、带套装归属、高品质词条更多', () => {
  const rng = seeded(42);
  let sawAffix = false;
  for (let i = 0; i < 300; i++) {
    const item = E.rollLoot(35, rng);
    assert.ok(JY.SLOTS[item.slot]);
    assert.ok(item.rarity >= 0 && item.rarity < JY.RARITIES.length);
    assert.equal(item.set, 3); // 35 关属于第 4 区域（深渊）
    assert.ok(E.gearScore(item) > 0);
    if (Object.keys(item.stats).length > 1) sawAffix = true;
  }
  assert.ok(sawAffix);
  assert.equal(E.rollLoot(1, seeded(1)).set, 0);
  assert.equal(E.rollLoot(99, seeded(1)).set, 5);
});

test('掉率：精英/Boss 必掉，普通怪后期不低于四成且有保底配置', () => {
  assert.equal(E.lootChance(55, true, false), 1);
  assert.equal(E.lootChance(55, false, true), 1);
  assert.ok(E.lootChance(50, false, false) >= 0.4);
  assert.ok(E.lootChance(60, false, false) >= E.lootChance(50, false, false));
  assert.ok(JY.BALANCE.lootPity > 0 && JY.BALANCE.lootPity <= 8);
});

test('深海奇遇：选项/结算/增益进 mods，存档 v3 迁移', () => {
  const save = E.migrateSave({ v: 2, cls: 'warrior', lv: 41, stage: 52, maxStage: 52, gold: 99999 });
  assert.equal(save.v, 13);
  assert.ok(save.eventIn > 0 && save.buff === null && save.stats.events === 0);
  for (const ev of JY.EVENTS) {
    const opts = E.eventOptions(save, ev);
    assert.ok(opts.length >= 2 && opts.every(o => o.text));
    const r = E.applyEvent(save, ev, opts.length - 1, () => 0.1);
    assert.ok(r.msg);
  }
  assert.equal(save.stats.events, JY.EVENTS.length);
  const whale = JY.EVENTS.find(e => e.id === 'whale');
  E.applyEvent(save, whale, 0, () => 0.1);
  assert.ok(save.buff && save.buff.killsLeft === 20);
  assert.ok(E.mods(save).atkPct >= 15);
  save.buff.killsLeft = 0;
  assert.ok(E.mods(save).atkPct < 15);
});

test('装备洗练保留主属性与强化，战力为正', () => {
  const save = E.defaultSave(); save.cls = 'warrior'; save.lv = 30;
  const item = E.rollLoot(40, seeded(7));
  item.enh = 6;
  const main = JY.SLOTS[item.slot].main;
  const mainVal = item.stats[main];
  E.rerollAffixes(item, seeded(9));
  assert.equal(item.stats[main] >= mainVal, true);
  assert.equal(item.enh, 6);
  assert.ok(E.rerollCost(item).stones > 0);
  save.gear[item.slot] = item;
  assert.ok(E.powerScore(save) > 0);
});

test('图鉴 56 种：每区 8 种、无尽全图鉴、点亮加属性、黄金怪', () => {
  assert.equal(Object.keys(JY.SPECIES).length, 56);
  for (const z of JY.ZONES) {
    assert.equal(z.monsters.length, 8);
    for (const m of z.monsters) assert.ok(JY.SPECIES[m.sprite], m.sprite);
    assert.ok(JY.SPECIES[z.boss.sprite]);
  }
  const seen = new Set();
  for (let i = 0; i < 800; i++) seen.add(E.monsterFor(71, seeded(i + 1)).sprite);
  assert.ok(seen.size >= 40);
  const save = E.defaultSave(); save.cls = 'warrior';
  const before = E.mods(save).atkPct;
  save.dex = { 'mon-crab': 3, 'mon-orca': 1 };
  assert.equal(E.mods(save).atkPct, before + 0.5);
  assert.equal(E.achievementValue(save, 'dex'), 2);
  let golden = null;
  for (let i = 0; i < 500 && !golden; i++) {
    const m = E.monsterFor(35, seeded(i + 100));
    if (m.golden) golden = m;
  }
  assert.ok(golden && golden.name.startsWith('黄金·'));
});

test('伙伴：解锁/被动/升级成本，每日悬赏确定性与领取', () => {
  const save = E.migrateSave({ v: 4, cls: 'archer', lv: 10, stage: 10, maxStage: 10 });
  assert.equal(save.v, 13);
  assert.equal(save.pearls, 0);
  assert.ok(E.petUnlocked(save, JY.PETS[0]));
  assert.ok(!E.petUnlocked(save, JY.PETS[5]));
  save.pet.id = 'clown';
  assert.equal(E.activePet(save).lv, 1);
  assert.ok(E.mods(save).expGoldPct >= 0.5);
  assert.ok(E.petDamageMult(20) > E.petDamageMult(1));
  assert.ok(E.petUpgradeCost(5).pearls > E.petUpgradeCost(1).pearls);
  const q1 = E.dailyQuests('2026-12-28').map(q => q.id);
  const q2 = E.dailyQuests('2026-12-28').map(q => q.id);
  assert.deepEqual(q1, q2);
  assert.equal(q1.length, 3);
  const quest = JY.QUESTS.find(q => q.id === q1[0]);
  E.ensureDaily(save, '2026-12-28');
  assert.equal(E.claimDaily(save, quest, '2026-12-28'), null);
  save.daily.prog[quest.id] = quest.need;
  const r = E.claimDaily(save, quest, '2026-12-28');
  assert.ok(r && r.pearls === quest.pearls && save.pearls === quest.pearls);
  assert.equal(E.claimDaily(save, quest, '2026-12-28'), null);
  E.ensureDaily(save, '2026-12-29');
  assert.deepEqual(save.daily.prog, {});
});

test('深渊赛季词缀轮换、七日签到、伙伴觉醒', () => {
  assert.equal(E.abyssAffix(60), null);
  assert.equal(E.abyssAffix(61).id, 'tide');
  assert.equal(E.abyssAffix(71).id, 'frenzy');
  assert.equal(E.abyssAffix(121).id, 'tide');
  assert.ok(E.lootChance(75, false, false) >= E.lootChance(65, false, false)); // 狂暴季+15%（可能触顶）
  const save = E.migrateSave({ v: 5, cls: 'archer', lv: 40, stage: 105, maxStage: 105 });
  assert.equal(save.v, 13);
  assert.ok(E.mods(save).crit >= 8); // 疾风季
  const r1 = E.claimSignin(save, '2026-12-28', '2026-12-27');
  assert.equal(r1.day, 1);
  assert.equal(E.claimSignin(save, '2026-12-28', '2026-12-27'), null);
  assert.equal(E.claimSignin(save, '2026-12-29', '2026-12-28').day, 2);
  assert.equal(E.claimSignin(save, '2026-12-31', '2026-12-30').day, 1); // 断签重置
  assert.ok(E.petDamageMult(10) > E.petDamageMult(9) * 1.4);
});

test('神魔岛：100级上限、二转、龙宫副本', () => {
  assert.equal(JY.BALANCE.maxLv, 100);
  for (const k in JY.CLASSES) {
    assert.equal(JY.CLASSES[k].adv2.length, 2);
    assert.equal(JY.CLASSES[k].skills.length, 5);
    assert.equal(JY.CLASSES[k].skills[4].unlock, 55);
  }
  const save = E.migrateSave({ v: 6, cls: 'warrior', lv: 50, stage: 60, maxStage: 60, adv: 'w-a' });
  assert.equal(save.v, 13);
  assert.equal(E.gainExp(save, E.expNeed(50)), 1);
  assert.equal(save.lv, 51);
  save.adv2 = 'w2-a';
  assert.equal(E.advancement2(save).name, '东海战龙');
  assert.ok(E.mods(save).atkPct >= 25);
  const st = E.dungeonState(save, '2026-12-28');
  assert.equal(st.left, 3);
  const wave5 = E.dungeonWave(save, 4);
  assert.equal(wave5.length, 3);
  assert.ok(wave5.some(m => m.name === '东海龙王·敖广' && m.role === 'boss'));
  assert.ok(wave5.some(m => m.role === 'tank') && wave5.some(m => m.role === 'healer'));
  for (let i = 0; i < 5; i++) {
    const w = E.dungeonWave(save, i);
    assert.equal(w.length, 3);
    assert.ok(w.some(m => m.role === 'healer'), '每波有奶妈');
  }
  const tank = wave5.find(m => m.role === 'tank');
  const healer = wave5.find(m => m.role === 'healer');
  assert.ok(tank.hp > healer.hp * 2, '肉盾血厚');
  assert.ok(E.dungeonWave(save, 3).some(m => m.role === 'assassin'));
});

test('异次元裂缝：1-4只数码怪兽、数码图鉴加成', () => {
  assert.equal(Object.keys(JY.DIGI_SPECIES).length, 8);
  const save = E.migrateSave({ v: 6, cls: 'mage', lv: 35, stage: 50, maxStage: 50 });
  for (let i = 0; i < 20; i++) {
    const w = E.riftSquad(save);
    assert.ok(w.length >= 1 && w.length <= 4);
    assert.ok(w.every(m => m.rift && JY.DIGI_SPECIES[m.sprite]));
  }
  save.dex2 = { 'digi-gear': 1, 'digi-pixel': 2 };
  assert.ok(E.mods(save).skillPct >= 1);
});

test('双神器：专武特效、定海神针线索链与试炼', () => {
  const save = E.migrateSave({ v: 7, cls: 'mage', lv: 60, stage: 60, maxStage: 60, gold: 999999 });
  assert.equal(save.v, 13);
  const art = E.makeArtifact(save, 'mage');
  assert.equal(art.name, '烛龙杖');
  assert.equal(art.rarity, 5);
  save.gear.weapon = art;
  assert.ok(E.mods(save).skillPct >= 30);
  save.gear.weapon = E.makeArtifact(save, 'needle');
  assert.equal(E.mods(save).bossPct, 30);
  E.applyEvent(save, { id: 'whale' }, 0, () => 0.5);
  E.applyEvent(save, { id: 'altar' }, 0, () => 0.5);
  const r = E.applyEvent(save, { id: 'chest' }, 0, () => 0.5);
  assert.equal(save.needle.clues.length, 3);
  assert.ok(r.msg.includes('线索集齐'));
  const squad = E.needleTrialSquad(save);
  assert.equal(squad.length, 3);
  assert.ok(squad.some(m => m.trial && m.role === 'boss'));
});

test('神话龙：图鉴8种、龙宫龙王按日轮换', () => {
  assert.equal(Object.keys(JY.DRAGON_SPECIES).length, 8);
  const save = E.migrateSave({ v: 7, cls: 'archer', lv: 60, stage: 65, maxStage: 65 });
  const kings = new Set();
  for (let d = 1; d <= 8; d++) {
    const w = E.dungeonWave(save, 4, '2026-12-' + d);
    kings.add(w[1].name);
  }
  assert.ok(kings.size >= 2, '龙王轮换');
  save.dex3 = { 'dragon-yazi': 1, 'dragon-qinglong': 1 };
  assert.ok(E.mods(save).critDmg >= 4);
});

test('新成就 metric 与悬赏过滤', () => {
  const save = E.migrateSave({ v: 7, cls: 'warrior', lv: 80, stage: 65, maxStage: 65 });
  save.adv2 = 'dragon'; save.stats.riftClears = 20; save.stats.goldenKills = 50;
  save.dex3 = {}; Object.keys(JY.DRAGON_SPECIES).forEach(k => save.dex3[k] = 1);
  save.dex = { 'mon-dragonking': 1 };
  save.bag.push(E.makeArtifact(save, 'warrior'));
  const fresh = E.checkAchievements(save).map(a => a.id);
  ['l80','adv2','rift20','dex3full','kings','artifact1','golden50'].forEach(id =>
    assert.ok(fresh.includes(id), id));
  assert.equal(E.checkAchievements(save).length, 0, '不重复发奖');
  const low = E.migrateSave({ v: 7, cls: 'mage', lv: 5, stage: 5, maxStage: 5 });
  for (let d = 1; d <= 28; d++) {
    E.dailyQuests('2026-12-' + d, low).forEach(q =>
      assert.ok(!q.minStage || low.maxStage >= q.minStage));
  }
});

test('宠物升星与等级上限挂钩', () => {
  assert.equal(E.petMaxLv(1), 20);
  assert.equal(E.petMaxLv(5), 60);
  assert.ok(E.petDamageMult(20, 5) > E.petDamageMult(20, 1) * 1.7);
  const save = E.migrateSave({ v: 7, cls: 'mage', lv: 30, stage: 30, maxStage: 30 });
  save.pet = { id: 'clown', lv: { clown: 20 }, star: { clown: 3 } };
  assert.equal(E.achievementValue(save, 'petStar'), 3);
  assert.equal(E.activePet(save).star, 3);
});

test('皮肤衣橱：12套、收集加成、解锁条件', () => {
  assert.equal(JY.SKINS.length, 12);
  const save = E.migrateSave({ v: 7, cls: 'archer', lv: 30, stage: 30, maxStage: 30 });
  save.skins = { coral: 1, ice: 1 }; save.skin = 'coral';
  assert.equal(E.heroSprite(save), 'skin-coral-archer');
  assert.ok(E.mods(save).atkPct >= 2);
  assert.ok(E.mods(save).expGoldPct >= 5);
  const dragon = JY.SKINS.filter(k => k.id === 'dragon')[0];
  assert.equal(E.skinUnlocked(save, dragon), false);
  save.dungeon = { date: '', left: 0, clears: 1 };
  assert.equal(E.skinUnlocked(save, dragon), true);
});

test('二周目：龙珠、神龟、周目切换与仙力反哺', () => {
  assert.equal(JY.ORBS.length, 5);
  const save = E.migrateSave({ v: 8, cls: 'warrior', lv: 80, stage: 60, maxStage: 60 });
  assert.equal(save.v, 13);
  assert.equal(E.turtleSquad(save).length, 3);
  const heaven = E.monsterFor(5, () => 0.5, 2);
  const normal = E.monsterFor(5, () => 0.5, 1);
  assert.ok(heaven.hp > normal.hp * 4, '二周目强度倍率');
  assert.ok(heaven.zone.includes('二周目'));
  save.ng.unlocked = true;
  assert.ok(E.switchRealm(save, 2));
  assert.equal(save.stage, 1);
  save.stage = 30; save.maxStage = 30; save.ng.xianli = 200;
  assert.ok(E.switchRealm(save, 1));
  assert.equal(save.stage, 60);
  assert.ok(E.mods(save).atkPct >= 20, '仙力10%反哺');
  assert.equal(save.ng.maxStage, 30);
});

test('穿装备提升总属性，套装 2/4 件加成生效', () => {
  const save = E.defaultSave(); save.cls = 'mage'; save.lv = 5;
  const before = E.totalStats(save);
  const item = E.rollLoot(5, seeded(3));
  save.gear[item.slot] = item;
  const after = E.totalStats(save);
  assert.ok(after.hp + after.atk + after.def >= before.hp + before.atk + before.def);

  const s2 = E.defaultSave(); s2.cls = 'warrior'; s2.lv = 20;
  const base = E.totalStats(s2);
  const mk = slot => ({ id: slot, slot, rarity: 2, lv: 20, enh: 0, set: 1, name: 'x', stats: { atk: 10 } });
  s2.gear.weapon = mk('weapon');
  const one = E.totalStats(s2);
  s2.gear.helm = mk('helm');
  const two = E.totalStats(s2);
  assert.deepEqual(E.setCounts(s2), [0, 2, 0, 0, 0, 0]);
  assert.ok(two.atk > one.atk + 10, '2 件套攻击百分比加成');
  s2.gear.armor = mk('armor'); s2.gear.boots = mk('boots');
  const four = E.totalStats(s2);
  assert.ok(four.atk > two.atk && four.crit > two.crit, '4 件套加成');
  assert.ok(base.atk < four.atk);
});

test('天赋点与转职修正进入总属性', () => {
  const save = E.defaultSave(); save.cls = 'warrior'; save.lv = 16;
  assert.equal(E.talentPoints(save), 15);
  const before = E.totalStats(save);
  save.talents = { atk: 5, crit: 5 };
  assert.equal(E.talentSpent(save), 10);
  const after = E.totalStats(save);
  assert.ok(after.atk > before.atk * 1.09);
  assert.ok(after.crit >= before.crit + 4);
  save.adv = 'w-a'; // 狂鲸战神：吸血+8 攻速+12% 攻击+10%
  const adv = E.totalStats(save);
  assert.ok(adv.lifesteal >= after.lifesteal + 8);
  assert.ok(adv.atk > after.atk);
  assert.equal(E.advancement(save).name, '狂鲸战神');
  assert.ok(E.advResetCost(save) > 0);
  assert.equal(JY.TALENTS.length, 8);
});

test('强化 +20：成功率递减、材料成本、失败不碎', () => {
  const item = E.rollLoot(30, seeded(5));
  item.enh = 0;
  assert.equal(E.enhanceRate(item), 1);
  assert.ok(E.enhanceCost(item) > 0 && E.enhanceStoneCost(item) >= 2);
  const cost0 = E.enhanceCost(item);
  item.enh = 10;
  assert.ok(E.enhanceRate(item) < 0.7);
  assert.ok(E.enhanceCost(item) > cost0 * 10);
  // 失败只扣材料：enh 不变
  const failItem = { ...item, enh: 19 };
  assert.equal(E.tryEnhance(failItem, () => 0.99), false);
  assert.equal(failItem.enh, 19);
  assert.equal(E.tryEnhance(failItem, () => 0), true);
  assert.equal(failItem.enh, 20);
  assert.equal(E.tryEnhance(failItem, () => 0), false); // 已满级
  assert.equal(E.enhanceRate(failItem), 0);
  const score = E.gearScore({ ...item, enh: 0 });
  assert.ok(E.gearScore({ ...item, enh: 15 }) > score * 1.8);
});

test('分解得强化石，品质越高越多', () => {
  const mk = rarity => ({ slot: 'weapon', rarity, lv: 20, enh: 0, set: 0, name: 'x', stats: { atk: 5 } });
  assert.ok(E.decomposeStones(mk(4)) > E.decomposeStones(mk(2)));
  assert.ok(E.decomposeStones(mk(2)) > E.decomposeStones(mk(0)));
  assert.ok(E.decomposeStones({ ...mk(2), enh: 10 }) > E.decomposeStones(mk(2)));
  assert.ok(E.sellPrice(mk(4)) > E.sellPrice(mk(0)));
});

test('离线收益：50% 效率、上限 12 小时、太短不结算', () => {
  const save = E.defaultSave(); save.cls = 'warrior'; save.stage = 20; save.lv = 15;
  assert.equal(E.offlineRewards(save, 5 * 60 * 1000), null);
  const r1 = E.offlineRewards(save, 2 * 3600 * 1000);
  assert.ok(r1 && r1.exp > 0 && r1.gold > 0 && r1.hours === 2);
  const rCap = E.offlineRewards(save, 100 * 3600 * 1000);
  const r12 = E.offlineRewards(save, 12 * 3600 * 1000);
  assert.equal(rCap.exp, r12.exp);
  assert.equal(rCap.hours, 12);
});

test('成就 49 个：解锁发奖、不重复发放', () => {
  assert.equal(JY.ACHIEVEMENTS.length, 49);
  const save = E.defaultSave(); save.cls = 'warrior';
  save.kills = 100; save.lv = 10;
  const goldBefore = save.gold, stonesBefore = save.stones;
  const fresh = E.checkAchievements(save);
  assert.deepEqual(fresh.map(a => a.id).sort(), ['k100', 'l10']);
  assert.ok(save.gold > goldBefore && save.stones > stonesBefore);
  assert.equal(E.checkAchievements(save).length, 0);
  save.cleared = true; save.maxStage = 75; save.endlessBest = 75;
  const fresh2 = E.checkAchievements(save).map(a => a.id);
  assert.ok(fresh2.includes('s60') && fresh2.includes('end75'));
});

test('存档迁移 v1 → v9：字段补全、老装备推断套装、不崩', () => {
  const old = {
    v: 1, cls: 'mage', lv: 8, exp: 30, gold: 500, stage: 12, maxStage: 13,
    gear: {
      weapon: { id: 'a', slot: 'weapon', rarity: 3, lv: 12, enh: 4, name: '潮汐刃', stats: { atk: 40 } },
      helm: null, armor: null, boots: null, charm: null
    },
    bag: [{ id: 'b', slot: 'charm', rarity: 4, lv: 3, enh: 0, name: '鲸语坠', stats: { crit: 5 } }],
    auto: true, speed: 2, kills: 321
  };
  const save = E.migrateSave(old);
  assert.equal(save.v, 13);
  assert.equal(save.cls, 'mage'); assert.equal(save.lv, 8); assert.equal(save.kills, 321);
  assert.equal(save.gear.weapon.set, 1); // Lv12 装备推断第 2 区域套装
  assert.equal(save.bag[0].set, 0);
  assert.equal(save.stones, 0);
  assert.deepEqual(save.talents, {});
  assert.equal(save.stats.maxEnh, 4);
  assert.equal(save.seenStory.zone0, 1);
  assert.ok(save.lastSeen > 0);
  const st = E.totalStats(save);
  assert.ok(st.atk > 0 && st.hp > 0);
  // 空/坏存档不崩
  assert.equal(E.migrateSave(null).v, 13);
  assert.equal(E.migrateSave('junk').cls, null);
  assert.equal(E.migrateSave({}).bag.length, 0);
});

test('打击结算：闪避、暴击、防御减伤', () => {
  const atk = { atk: 100, crit: 0, critDmg: 150 };
  assert.equal(E.strike(atk, 0, 100, 1, 0, seeded(1)).dodged, true);
  const crit = E.strike({ atk: 100, crit: 100, critDmg: 200 }, 0, 0, 1, 0, seeded(1));
  assert.ok(crit.crit && crit.dmg > 150);
  const tanky = E.strike(atk, 100, 0, 1, 0, seeded(1));
  assert.ok(tanky.dmg < 30 && tanky.dmg >= 1);
});

test('数值平衡冒烟：1 级四职业都能打赢第 1 关怪', () => {
  for (const cls of Object.keys(JY.CLASSES)) {
    const save = E.defaultSave(); save.cls = cls;
    const st = E.totalStats(save);
    const m = E.monsterFor(1, seeded(9));
    const dps = st.atk * st.spd * 1.3 * 100 / (100 + m.def * 6);
    const ttk = m.hp / dps;
    const incoming = m.atk * m.spd * 100 / (100 + st.def * 6) * ttk;
    assert.ok(incoming < st.hp, `${cls} incoming ${incoming} vs hp ${st.hp}`);
  }
});
