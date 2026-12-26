// 鲸语 — 纯逻辑引擎。无 DOM 依赖，可在 Node 里直接单测（CI 跑这里）。
(function (g) {
  'use strict';
  var JY = g.JY = g.JY || {};
  var E = JY.Engine = {};

  E.expNeed = function (lv) { return Math.round(40 * Math.pow(lv, 1.55)); };

  E.classStats = function (clsKey, lv) {
    var c = JY.CLASSES[clsKey], s = {}, k;
    for (k in c.base) s[k] = c.base[k];
    for (k in c.grow) s[k] += c.grow[k] * (lv - 1);
    return s;
  };

  E.gearStats = function (item) {
    var out = {}, k;
    if (!item) return out;
    for (k in item.stats) out[k] = item.stats[k] * (1 + item.enh * 0.12);
    return out;
  };

  E.totalStats = function (save) {
    var s = E.classStats(save.cls, save.lv), slot, gs, k;
    for (slot in save.gear) {
      gs = E.gearStats(save.gear[slot]);
      for (k in gs) s[k] = (s[k] || 0) + gs[k];
    }
    s.hp = Math.round(s.hp); s.atk = Math.round(s.atk); s.def = Math.round(s.def);
    s.crit = Math.min(80, s.crit); s.dodge = Math.min(60, s.dodge);
    s.lifesteal = Math.min(40, s.lifesteal); s.spd = Math.min(2.5, s.spd);
    return s;
  };

  E.gearScore = function (item) {
    if (!item) return 0;
    var gs = E.gearStats(item);
    return Math.round((gs.atk || 0) * 4 + (gs.hp || 0) * 0.4 + (gs.def || 0) * 3 +
      (gs.crit || 0) * 3 + (gs.critDmg || 0) + (gs.lifesteal || 0) * 4 +
      (gs.dodge || 0) * 3 + (gs.spd || 0) * 120);
  };

  // stage 从 1 开始；每区 5 关，第 5 关 Boss。
  E.monsterFor = function (stage, rng) {
    rng = rng || Math.random;
    var zoneIdx = Math.min(JY.ZONES.length - 1, Math.floor((stage - 1) / JY.STAGES_PER_ZONE));
    var inZone = (stage - 1) % JY.STAGES_PER_ZONE;
    var boss = inZone === JY.STAGES_PER_ZONE - 1;
    var zone = JY.ZONES[zoneIdx];
    var scale = Math.pow(1.32, stage - 1);
    var picked = boss ? zone.boss : zone.monsters[Math.floor(rng() * zone.monsters.length)];
    return {
      name: picked.name, sprite: picked.sprite,
      zone: zone.name, filter: zone.filter, boss: boss, stage: stage,
      hp: Math.round((70 + stage * 18) * scale * (boss ? 3.2 : 1)),
      atk: Math.round((7 + stage * 1.6) * scale * (boss ? 1.35 : 1)),
      def: Math.round(stage * 0.9 * (boss ? 1.6 : 1)),
      exp: Math.round((16 + stage * 7) * (boss ? 4 : 1)),
      gold: Math.round((8 + stage * 4) * (0.8 + rng() * 0.5) * (boss ? 4 : 1)),
      spd: boss ? 0.8 : 0.9 + rng() * 0.3
    };
  };

  function pickWeighted(list, rng) {
    var total = 0, i, r;
    for (i = 0; i < list.length; i++) total += list[i].weight;
    r = rng() * total;
    for (i = 0; i < list.length; i++) { r -= list[i].weight; if (r <= 0) return i; }
    return list.length - 1;
  }

  var uid = 1;
  E.rollLoot = function (stage, rng) {
    rng = rng || Math.random;
    var slotKeys = Object.keys(JY.SLOTS);
    var slot = slotKeys[Math.floor(rng() * slotKeys.length)];
    // 高关卡略微提升品质权重
    var rarities = JY.RARITIES.map(function (r, i) {
      return { weight: r.weight * (1 + i * stage * 0.03) };
    });
    var ri = pickWeighted(rarities, rng);
    var rarity = JY.RARITIES[ri];
    var lv = stage + Math.floor(rng() * 2);
    var stats = {};
    var mainBase = { atk: 4 + lv * 1.6, hp: 30 + lv * 9, def: 2 + lv * 0.9, dodge: 2 + lv * 0.25, crit: 3 + lv * 0.3 };
    var main = JY.SLOTS[slot].main;
    stats[main] = Math.round(mainBase[main] * rarity.mult * (0.85 + rng() * 0.3) * 10) / 10;
    var pool = JY.AFFIXES.slice();
    for (var n = 0; n < rarity.affixes && pool.length; n++) {
      var ai = Math.floor(rng() * pool.length);
      var aff = pool.splice(ai, 1)[0];
      var v = (aff.min + rng() * (aff.max - aff.min) + aff.perLv * lv) * (0.7 + rarity.mult * 0.3);
      stats[aff.key] = Math.round(((stats[aff.key] || 0) + v) * 10) / 10;
    }
    var names = JY.SLOTS[slot].names;
    return {
      id: 'g' + (uid++) + '_' + Math.floor(rng() * 1e6),
      slot: slot, rarity: ri, lv: lv, enh: 0, stats: stats,
      name: names[Math.floor(rng() * names.length)]
    };
  };

  E.lootChance = function (stage, boss) { return boss ? 1 : Math.min(0.55, 0.3 + stage * 0.012); };
  E.sellPrice = function (item) { return Math.round((6 + item.lv * 3) * JY.RARITIES[item.rarity].mult) + item.enh * 8; };
  E.enhanceCost = function (item) { return Math.round((20 + item.lv * 8) * Math.pow(1.7, item.enh)); };

  // 一次打击结算。返回 {dmg, crit, dodged}
  E.strike = function (atkStats, defVal, dodgePct, mult, critBonus, rng) {
    rng = rng || Math.random;
    if (rng() * 100 < (dodgePct || 0)) return { dmg: 0, crit: false, dodged: true };
    var crit = rng() * 100 < atkStats.crit + (critBonus || 0);
    var raw = atkStats.atk * mult * (0.9 + rng() * 0.2);
    if (crit) raw *= atkStats.critDmg / 100;
    var dmg = Math.max(1, Math.round(raw * 100 / (100 + defVal * 6)));
    return { dmg: dmg, crit: crit, dodged: false };
  };

  // 获得经验，处理连升。返回升了几级。
  E.gainExp = function (save, amount) {
    save.exp += amount;
    var ups = 0;
    while (save.exp >= E.expNeed(save.lv)) { save.exp -= E.expNeed(save.lv); save.lv++; ups++; }
    return ups;
  };

  E.defaultSave = function () {
    return {
      v: 1, cls: null, lv: 1, exp: 0, gold: 60, stage: 1, maxStage: 1,
      gear: { weapon: null, helm: null, armor: null, boots: null, charm: null },
      bag: [], auto: true, speed: 1, kills: 0
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.JY;
