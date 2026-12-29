// 鲸语 — 纯逻辑引擎。无 DOM 依赖，可在 Node 里直接单测（CI 跑这里）。
(function (g) {
  'use strict';
  var JY = g.JY = g.JY || {};
  var E = JY.Engine = {};
  var B = function () { return JY.BALANCE; };

  E.expNeed = function (lv) { return lv >= 80 ? Math.round(20000 * Math.pow(1.18, lv - 80)) : Math.round(12 * Math.pow(lv, 1.62)); }; // 仙阶81-100陡增

  E.classStats = function (clsKey, lv) {
    var c = JY.CLASSES[clsKey], s = {}, k;
    for (k in c.base) s[k] = c.base[k];
    for (k in c.grow) s[k] += c.grow[k] * (lv - 1);
    var lvMult = Math.pow(1.055, lv - 1); // 等级是指数成长主轴，刷级是主要节奏门
    s.hp *= lvMult; s.atk *= lvMult;
    return s;
  };

  E.gearStats = function (item) {
    var out = {}, k;
    if (!item) return out;
    for (k in item.stats) out[k] = item.stats[k] * (1 + item.enh * B().enhPerLv);
    return out;
  };

  // 转职分支对象（未转职返回 null）
  E.advancement2 = function (save) {
    if (!save.cls || !save.adv2) return null;
    var list = JY.CLASSES[save.cls].adv2 || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === save.adv2) return list[i];
    return null;
  };
  E.advancement = function (save) {
    if (!save.cls || !save.adv) return null;
    var list = JY.CLASSES[save.cls].adv;
    for (var i = 0; i < list.length; i++) if (list[i].id === save.adv) return list[i];
    return null;
  };
  E.advResetCost = function (save) { return Math.round(800 * Math.pow(1.06, save.lv)); };

  // 天赋点：每级 1 点
  E.talentPoints = function (save) { return Math.max(0, save.lv - 1); };
  E.talentSpent = function (save) {
    var n = 0, k;
    for (k in (save.talents || {})) n += save.talents[k] || 0;
    return n;
  };

  // 汇总所有百分比/附加修正：天赋 + 转职 + 套装
  E.mods = function (save) {
    var m = { atkPct: 0, hpPct: 0, defPct: 0, spdPct: 0, crit: 0, critDmg: 0,
      lifesteal: 0, dodge: 0, expGoldPct: 0, skillPct: 0, healPct: 0,
      shieldPct: 0, stunBonus: 0, reflectPct: 0 };
    function add(mods, times) {
      for (var k in mods) m[k] = (m[k] || 0) + mods[k] * (times || 1);
    }
    JY.TALENTS.forEach(function (t) {
      var lv = (save.talents || {})[t.id] || 0;
      if (lv) add(t.mods, lv);
    });
    var adv = E.advancement(save);
    if (adv) add(adv.mods, 1);
    var adv2 = E.advancement2(save);
    if (adv2) add(adv2.mods, 1);
    if (save.buff && save.buff.killsLeft > 0) add(save.buff.mods, 1);
    var pet = E.activePet(save);
    if (pet) add(pet.def.passive, pet.lv * (pet.lv >= 10 ? 1.5 : 1) * (1 + 0.2 * (pet.star - 1)));
    var abyss = E.abyssAffix(save.stage);
    if (abyss && abyss.id === 'swift') { m.spdPct += 15; m.crit += 8; }
    if (abyss && abyss.id === 'blood') m.lifesteal += 10;
    var art = save.gear && save.gear.weapon && save.gear.weapon.artifact;
    if (art && JY.ARTIFACTS[art]) add(JY.ARTIFACTS[art].mods, 1);
    if (save.realm !== 2 && save.ng && save.ng.xianli) {
      var back = Math.min(60, save.ng.xianli * 0.1); // 仙力10%反哺下界
      add({ atkPct: back, hpPct: back }, 1);
    }
    var skinN = Object.keys(save.skins || {}).length;
    if (skinN) add({ atkPct: skinN, hpPct: skinN }, 1); // 皮肤收集加成
    var worn = JY.SKINS.filter(function (k) { return k.id === save.skin; })[0];
    if (worn) add(worn.mods, 1);
    var dex3N = Object.keys(save.dex3 || {}).length;
    if (dex3N) add({ critDmg: dex3N * 2 }, 1); // 神话龙图鉴加成
    var dex2N = Object.keys(save.dex2 || {}).length;
    if (dex2N) add({ skillPct: dex2N * 0.5 }, 1); // 数码图鉴加成
    var dexN = Object.keys(save.dex || {}).length;
    if (dexN) add({ atkPct: dexN * 0.25, hpPct: dexN * 0.25 }, 1); // 图鉴收集加成
    var dex4N = Object.keys(save.dex4||{}).length;
    if (dex4N) add({spdPct: dex4N*0.75},1);
    var gaN = Object.keys(save.gearArtifacts||{}).length;
    (JY.GEAR_ARTIFACTS||[]).forEach(function(a){ if((save.gearArtifacts||{})[a.id]) add(a.mods,1); });
    if (gaN>=2) add({atkPct:5,hpPct:5},1);
    if (gaN>=4) add({skillPct:10,critDmg:20},1);
    if (save.mastery) add({atkPct:save.mastery*0.5,hpPct:save.mastery*0.5,defPct:save.mastery*0.5,skillPct:save.mastery*0.25},1);
    if (save.lv>=85) add({atkPct:5},1);
    if (save.lv>=90) add({hpPct:5},1);
    if (save.lv>=95) add({crit:3,critDmg:10},1);
    if (save.lv>=100) add({skillPct:15},1);
    var counts = E.setCounts(save);
    counts.forEach(function (n, i) {
      if (n >= 2) add(JY.SETS[i].two, 1);
      if (n >= 4) add(JY.SETS[i].four, 1);
    });
    return m;
  };
  E.setCounts = function (save) {
    var counts = JY.ZONES.map(function () { return 0; });
    for (var slot in save.gear) {
      var item = save.gear[slot];
      if (item && item.set >= 0 && item.set < counts.length) counts[item.set]++;
    }
    return counts;
  };

  E.totalStats = function (save) {
    var s = E.classStats(save.cls, save.lv), slot, gs, k;
    for (slot in save.gear) {
      gs = E.gearStats(save.gear[slot]);
      for (k in gs) s[k] = (s[k] || 0) + gs[k];
    }
    var m = E.mods(save);
    s.atk *= 1 + m.atkPct / 100;
    s.hp *= 1 + m.hpPct / 100;
    s.def *= 1 + m.defPct / 100;
    s.spd *= 1 + m.spdPct / 100;
    s.crit += m.crit; s.critDmg += m.critDmg;
    s.lifesteal += m.lifesteal; s.dodge += m.dodge;
    s.hp = Math.round(s.hp); s.atk = Math.round(s.atk);
    s.def = Math.round(s.def * 10) / 10;
    s.crit = Math.min(85, s.crit); s.dodge = Math.min(60, s.dodge);
    s.lifesteal = Math.min(45, s.lifesteal); s.spd = Math.min(2.6, s.spd);
    return s;
  };

  E.gearScore = function (item) {
    if (!item) return 0;
    var gs = E.gearStats(item);
    return Math.round((gs.atk || 0) * 4 + (gs.hp || 0) * 0.35 + (gs.def || 0) * 60 +
      (gs.crit || 0) * 14 + (gs.critDmg || 0) * 2.2 + (gs.lifesteal || 0) * 16 +
      (gs.dodge || 0) * 14 + (gs.spd || 0) * 700);
  };

  E.zoneIndex = function (stage) {
    return Math.min(JY.ZONES.length - 1, Math.floor((stage - 1) / JY.STAGES_PER_ZONE));
  };
  E.isBossStage = function (stage) { return stage % JY.STAGES_PER_ZONE === 0; };
  E.isEliteStage = function (stage) { return stage % JY.STAGES_PER_ZONE === 5; };

  // stage 从 1 开始；每区 10 关，第 5 关精英（1 词缀），第 10 关 Boss（1 词缀+低血狂暴）。
  // 61 关起为无尽深渊，无限 scaling。
  E.abyssAffix = function (stage) {
    if (stage <= B().maxStage) return null;
    return JY.ABYSS_AFFIXES[Math.floor((stage - B().maxStage - 1) / 10) % JY.ABYSS_AFFIXES.length];
  };
  E.monsterFor = function (stage, rng, realm) {
    rng = rng || Math.random;
    var effStage = realm === 2 ? 60 + stage : stage; // 天界按60+关强度
    var bal = B();
    var zoneIdx = E.zoneIndex(stage);
    var zone = JY.ZONES[zoneIdx];
    var boss = E.isBossStage(stage), elite = E.isEliteStage(stage);
    var endless = stage > bal.maxStage;
    var picked;
    if (boss) picked = zone.boss;
    else if (endless) { // 无尽深渊：全图鉴 48 种随机出没
      var spKeys = Object.keys(JY.SPECIES).concat(Object.keys(JY.DRAGON_SPECIES));
      var sp = spKeys[Math.floor(rng() * spKeys.length)];
      picked = { name: (JY.SPECIES[sp] || JY.DRAGON_SPECIES[sp])[0], sprite: sp };
    } else if (realm === 2) picked = JY.HEAVEN_MONSTERS[Math.floor(rng() * JY.HEAVEN_MONSTERS.length)];
    else picked = zone.monsters[Math.floor(rng() * zone.monsters.length)];
    if (realm === 2 && boss) picked = { name: '通天神龟·化身', sprite: 'heaven-turtle' };
    // 黄金怪（捕鱼达人式）：3% 概率，金色大体型，血厚攻高，奖励 5 倍必掉好装备
    var abyss = E.abyssAffix(stage);
    var golden = !boss && rng() < (abyss && abyss.id === 'pearl' ? 0.09 : 0.03);
    var hp = (bal.monHpBase + Math.pow(effStage, bal.monHpPow) * bal.monHpPerStage) *
      Math.pow(bal.monHpGrowth, effStage - 1) * (boss ? bal.bossHp : elite ? bal.eliteHp : 1) * (golden ? 3 : 1);
    var atk = (bal.monAtkBase + Math.pow(effStage, bal.monAtkPow) * bal.monAtkPerStage) *
      Math.pow(bal.monAtkGrowth, effStage - 1) * (boss ? bal.bossAtk : elite ? bal.eliteAtk : 1) * (golden ? 1.25 : 1);
    var affixes = [];
    if (elite || boss) {
      var keys = Object.keys(JY.MON_AFFIXES);
      affixes.push(keys[Math.floor(rng() * keys.length)]);
      if (endless && boss) {
        var k2 = keys[Math.floor(rng() * keys.length)];
        if (k2 !== affixes[0]) affixes.push(k2);
      }
    }
    var spd = boss ? 0.8 : elite ? 0.95 : 0.9 + rng() * 0.3;
    if (affixes.indexOf('frenzy') >= 0) spd *= 1.4;
    if (abyss) {
      if (abyss.id === 'frenzy') { atk *= 1.2; spd *= 1.2; }
      if (abyss.id === 'shell') hp *= 1.35;
      if (abyss.id === 'blood') atk *= 1.1;
    }
    if (realm === 2) { hp *= 8; atk *= 3.2; } // 二周目难度倍率
    var exp = ((bal.expBase + bal.expPerStage * effStage) * Math.pow(bal.expGrowth, effStage)) *
      (boss ? 5 : elite ? 2.5 : 1) * (golden ? 5 : 1) *
      (abyss && abyss.id === 'tide' ? 1.5 : abyss && abyss.id === 'shell' ? 1.6 : 1) * (realm === 2 ? 5 : 1);
    var gold = ((bal.goldBase + bal.goldPerStage * effStage) * Math.pow(bal.goldGrowth, effStage)) *
      (0.8 + rng() * 0.5) * (boss ? 5 : elite ? 2.5 : 1) * (golden ? 5 : 1) *
      (abyss && abyss.id === 'tide' ? 1.5 : 1) * (realm === 2 ? 5 : 1);
    return {
      name: (golden ? '黄金·' : '') + (elite ? '精英·' : '') + picked.name, sprite: picked.sprite,
      zone: realm === 2 ? JY.HEAVEN_ZONES[Math.min(3, Math.floor((stage - 1) / 15))] + '·二周目' : endless ? '无尽深渊' : zone.name,
      filter: endless ? 'brightness(.42) hue-rotate(40deg) saturate(1.2)' : zone.filter,
      boss: boss, elite: elite, golden: golden, endless: endless, stage: stage, affixes: affixes, abyss: abyss,
      hp: Math.round(hp), atk: Math.round(atk),
      def: Math.round((stage * 0.16 * (boss ? 1.5 : elite ? 1.25 : 1)) * 10) / 10,
      exp: Math.round(exp), gold: Math.round(gold), spd: spd,
      dmgTakenMult: affixes.indexOf('shell') >= 0 ? 0.65 : 1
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
  // stage 为掉落关卡；装备等级与套装归属随区域走
  E.rollLoot = function (stage, rng) {
    rng = rng || Math.random;
    var slotKeys = Object.keys(JY.SLOTS);
    var slot = slotKeys[Math.floor(rng() * slotKeys.length)];
    var rarities = JY.RARITIES.map(function (r, i) {
      return { weight: r.weight * (1 + i * stage * 0.01) };
    });
    var ri = pickWeighted(rarities, rng);
    var rarity = JY.RARITIES[ri];
    var lv = Math.max(1, stage + Math.floor(rng() * 3) - 2);
    var growth = Math.pow(B().gearGrowth, lv);
    var stats = {};
    var mainBase = {
      atk: (0.8 + lv * 0.34) * growth, hp: (8 + lv * 2.4) * growth,
      def: 1.2 + lv * 0.16, dodge: 1.6 + lv * 0.16, crit: 2.4 + lv * 0.18
    };
    var main = JY.SLOTS[slot].main;
    stats[main] = Math.round(mainBase[main] * rarity.mult * (0.85 + rng() * 0.3) * 10) / 10;
    var pool = JY.AFFIXES.slice();
    for (var n = 0; n < rarity.affixes && pool.length; n++) {
      var ai = Math.floor(rng() * pool.length);
      var aff = pool.splice(ai, 1)[0];
      var base = aff.min + rng() * (aff.max - aff.min);
      var v = (aff.key === 'atk' || aff.key === 'hp')
        ? base * growth * 0.25 + aff.perLv * lv * growth * 0.18
        : base + aff.perLv * lv;
      v *= 0.7 + rarity.mult * 0.3;
      stats[aff.key] = Math.round(((stats[aff.key] || 0) + v) * 10) / 10;
    }
    var names = JY.SLOTS[slot].names;
    var set = E.zoneIndex(stage);
    return {
      id: 'g' + (uid++) + '_' + Math.floor(rng() * 1e6),
      slot: slot, rarity: ri, lv: lv, enh: 0, stats: stats, set: set,
      name: JY.ZONES[set].setName + names[Math.floor(rng() * names.length)]
    };
  };

  // 精英/Boss 必掉；普通怪掉率随关卡涨到 lootMax，另有保底（见 UI/sim 的 pity 计数）
  E.lootChance = function (stage, boss, elite, save) {
    // 等级差距惩罚：远低于最高关刷低关，爆率大幅降低（差50关起衰减，差200关只剩10%）
    var gapMult = 1;
    if (save && save.maxStage) {
      var gap = save.maxStage - stage;
      if (gap > 50) gapMult = Math.max(0.1, 1 - (gap - 50) / 150 * 0.9);
    }
    if (boss || elite) return gapMult;
    var bal = B();
    var bonus = (E.abyssAffix(stage) || {}).id === 'frenzy' ? 0.15 : 0;
    return Math.min(0.65, Math.min(bal.lootMax, bal.lootBase + stage * bal.lootPerStage) + bonus) * gapMult;
  };
  E.sellPrice = function (item) {
    return Math.round((6 + item.lv * 3) * Math.pow(1.045, item.lv) *
      JY.RARITIES[item.rarity].mult) + item.enh * 20;
  };
  // 分解得强化石（品质决定，强化等级返还一部分）
  E.decomposeStones = function (item) {
    return JY.RARITIES[item.rarity].stones + Math.floor(item.enh * 0.8);
  };

  // 强化：+15 上限，金币+强化石，成功率随等级下降，失败只扣材料不碎不掉级
  E.MAX_ENH = 20;
  E.enhanceCost = function (item) {
    return Math.round((16 + item.lv * 6) * Math.pow(1.05, item.lv) * Math.pow(1.62, item.enh));
  };
  E.enhanceStoneCost = function (item) { return 2 + item.enh; };
  E.enhanceRate = function (item) {
    var rates = [1, 1, 1, 1, 1, 0.92, 0.87, 0.82, 0.76, 0.7, 0.62, 0.55, 0.48, 0.42, 0.36, 0.30, 0.25, 0.20, 0.16, 0.12];
    return item.enh >= E.MAX_ENH ? 0 : rates[item.enh];
  };
  // 执行一次强化（调用方先扣材料）；返回是否成功
  E.tryEnhance = function (item, rng) {
    rng = rng || Math.random;
    if (item.enh >= E.MAX_ENH) return false;
    if (rng() < E.enhanceRate(item)) { item.enh++; return true; }
    return false;
  };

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

  // 获得经验，处理连升，等级上限 50。返回升了几级。
  E.gainExp = function (save, amount) {
    if (save.lv >= B().maxLv) { save.exp = 0; return 0; }
    save.exp += amount;
    var ups = 0;
    while (save.lv < B().maxLv && save.exp >= E.expNeed(save.lv)) {
      save.exp -= E.expNeed(save.lv); save.lv++; ups++;
    }
    if (save.lv >= B().maxLv) save.exp = 0;
    return ups;
  };

  // 离线收益：按当前关卡普通怪收益，50% 效率，上限 12 小时。
  // 返回 null 表示时长太短不结算。
  E.offlineRewards = function (save, elapsedMs) {
    var sec = Math.min(elapsedMs / 1000, 12 * 3600);
    if (!save.cls || sec < 600) return null;
    var m = E.monsterFor(Math.min(save.stage, B().maxStage), function () { return 0.5; });
    var kills = Math.floor(sec / 18 * 0.5); // 约 18 秒一杀，50% 效率
    if (kills <= 0) return null;
    var mods = E.mods(save);
    var mult = 1 + mods.expGoldPct / 100;
    return {
      hours: Math.round(sec / 360) / 10, kills: kills,
      exp: Math.round(m.exp * kills * mult),
      gold: Math.round(m.gold * kills * mult),
      stones: Math.floor(kills * 0.09)
    };
  };

  // 总战力：给玩家一个直观的推关参照（输出×生存的粗略合成）
  E.powerScore = function (save) {
    var st = E.totalStats(save);
    var dps = st.atk * st.spd * (1 + st.crit / 100 * (st.critDmg / 100 - 1));
    var ehp = st.hp * (1 + st.def / 12) * (1 + st.dodge / 120);
    return Math.round(Math.sqrt(dps * ehp) * 2);
  };

  // 装备洗练：保留主属性与强化等级，重随副词条（条数随品质）
  E.rerollCost = function (item) {
    return { gold: Math.round((40 + item.lv * 10) * Math.pow(1.045, item.lv)),
      stones: 3 + item.rarity * 2 };
  };
  E.rerollAffixes = function (item, rng) {
    rng = rng || Math.random;
    var main = JY.SLOTS[item.slot].main;
    var mainVal = item.stats[main];
    item.stats = {};
    if (mainVal !== undefined) item.stats[main] = mainVal;
    var growth = Math.pow(B().gearGrowth, item.lv);
    var rarity = JY.RARITIES[item.rarity];
    var pool = JY.AFFIXES.slice();
    for (var n = 0; n < rarity.affixes && pool.length; n++) {
      var ai = Math.floor(rng() * pool.length);
      var aff = pool.splice(ai, 1)[0];
      var base = aff.min + rng() * (aff.max - aff.min);
      var v = (aff.key === 'atk' || aff.key === 'hp')
        ? base * growth * 0.25 + aff.perLv * item.lv * growth * 0.18
        : base + aff.perLv * item.lv;
      v *= 0.7 + rarity.mult * 0.3;
      item.stats[aff.key] = Math.round(((item.stats[aff.key] || 0) + v) * 10) / 10;
    }
    return item;
  };

  // ---- 深海奇遇 ----
  function eventScale(save) {
    return {
      gold: Math.round((20 + save.stage * 4) * Math.pow(1.04, save.stage)),
      stones: 3 + Math.floor(save.stage / 6),
      exp: Math.round((6 + save.stage * 1.2) * Math.pow(1.035, save.stage))
    };
  }
  E.rollEvent = function (rng) {
    rng = rng || Math.random;
    return JY.EVENTS[Math.floor(rng() * JY.EVENTS.length)];
  };
  // 选项文案（含花费/奖励预览），disabled 表示金币不足
  E.eventOptions = function (save, ev) {
    var sc = eventScale(save);
    switch (ev.id) {
      case 'chest': return [
        { text: '开箱（60% 大赚，40% 机关）' },
        { text: '谨慎绕开（经验+' + sc.exp + '）' }];
      case 'whale': return [
        { text: '花 ' + sc.gold + ' 金币治疗（回满+攻击+15%·20杀）', disabled: save.gold < sc.gold },
        { text: '陪它游一圈（经验/金币+25%·20杀）' }];
      case 'altar': return [
        { text: '献祭 ' + sc.gold + ' 金币（暴击+10%·25杀，强化石+' + sc.stones + '）', disabled: save.gold < sc.gold },
        { text: '祈祷（回满生命）' }];
      case 'merchant': return [
        { text: '买强化石包（' + sc.gold + ' 金币 → 强化石+' + (sc.stones * 2) + '）', disabled: save.gold < sc.gold },
        { text: '买神秘装备（' + (sc.gold * 2) + ' 金币，稀有以上）', disabled: save.gold < sc.gold * 2 },
        { text: '不买，继续赶路' }];
      case 'vortex': return [
        { text: '跳进去（50% 金币翻倍奖励，50% 晕眩掉血）' },
        { text: '在岸边捡贝壳（强化石+' + Math.max(1, Math.floor(sc.stones / 2)) + '）' }];
      default: return [{ text: '继续' }];
    }
  };
  // 结算奇遇选择；返回 { msg, hpPct }，hpPct 为生命百分比变化（UI 应用，不致死）
  E.applyEvent = function (save, ev, idx, rng) {
    rng = rng || Math.random;
    var sc = eventScale(save);
    save.stats.events = (save.stats.events || 0) + 1;
    function buff(name, mods, kills) { save.buff = { name: name, mods: mods, killsLeft: kills }; }
    var clueMsg = '';
    if (idx === 0 && JY.NEEDLE_CLUES[ev.id] && save.needle && !save.needle.done &&
        save.needle.clues.indexOf(ev.id) < 0) {
      save.needle.clues.push(ev.id);
      clueMsg = ' 📜获得定海神针线索「' + JY.NEEDLE_CLUES[ev.id] + '」（' +
        save.needle.clues.length + '/3）' +
        (save.needle.clues.length >= 3 ? '，线索集齐！去龙宫面板参加定海神针试炼' : '');
    }
    function withClue(r) { r.msg += clueMsg; return r; }
    switch (ev.id) {
      case 'chest':
        if (idx === 0) {
          if (rng() < 0.6) {
            save.gold += sc.gold * 2; save.stones += sc.stones;
            return withClue({ msg: '宝箱大开！金币+' + (sc.gold * 2) + '，强化石+' + sc.stones, hpPct: 0 });
          }
          return withClue({ msg: '机关触发！被水流冲得七荤八素，生命-25%', hpPct: -25 });
        }
        E.gainExp(save, sc.exp);
        return withClue({ msg: '绕开宝箱，稳步前行，经验+' + sc.exp, hpPct: 0 });
      case 'whale':
        if (idx === 0) {
          if (save.gold < sc.gold) return withClue({ msg: '金币不足，小鲸失望地游走了', hpPct: 0 });
          save.gold -= sc.gold;
          buff('鲸群祝福', { atkPct: 15 }, 20);
          return withClue({ msg: '小鲸脱困，鲸群歌声环绕：生命回满，攻击+15%（20杀）', hpPct: 100 });
        }
        buff('小鲸陪游', { expGoldPct: 25 }, 20);
        return withClue({ msg: '小鲸陪你游了一程：经验/金币+25%（20杀）', hpPct: 0 });
      case 'altar':
        if (idx === 0) {
          if (save.gold < sc.gold) return withClue({ msg: '金币不足，祭坛沉寂无声', hpPct: 0 });
          save.gold -= sc.gold; save.stones += sc.stones;
          buff('潮汐祝福', { crit: 10 }, 25);
          return withClue({ msg: '潮汐祝福降临：暴击+10%（25杀），强化石+' + sc.stones, hpPct: 0 });
        }
        return withClue({ msg: '祈祷让海水变得温柔，生命回满', hpPct: 100 });
      case 'merchant':
        if (idx === 0) {
          if (save.gold < sc.gold) return { msg: '金币不足，商人摇了摇头', hpPct: 0 };
          save.gold -= sc.gold; save.stones += sc.stones * 2;
          return { msg: '买下强化石包：强化石+' + (sc.stones * 2), hpPct: 0 };
        }
        if (idx === 1) {
          if (save.gold < sc.gold * 2) return { msg: '金币不足，商人收起了装备', hpPct: 0 };
          save.gold -= sc.gold * 2;
          var item = E.rollLoot(save.stage + 2, rng);
          for (var tries = 0; item.rarity < 2 && tries < 30; tries++) {
            item = E.rollLoot(save.stage + 2, rng); // 保底稀有以上
          }
          if (item.rarity < 2) { item.rarity = 2; E.rerollAffixes(item, rng); }
          save.bag.push(item);
          return { msg: '神秘装备入手：' + item.name + '（' + JY.RARITIES[item.rarity].name + '）已放入背包', hpPct: 0 };
        }
        return { msg: '和商人道别，继续赶路', hpPct: 0 };
      case 'vortex':
        if (idx === 0) {
          if (rng() < 0.5) {
            save.gold += sc.gold * 2;
            return { msg: '漩涡底下全是金币！金币+' + (sc.gold * 2), hpPct: 0 };
          }
          return { msg: '被漩涡甩了出来，晕头转向，生命-20%', hpPct: -20 };
        }
        var st2 = Math.max(1, Math.floor(sc.stones / 2));
        save.stones += st2;
        return { msg: '捡到发光贝壳，强化石+' + st2, hpPct: 0 };
      default:
        return { msg: '继续前行', hpPct: 0 };
    }
  };

  // ---- 伙伴 ----
  E.petUnlocked = function (save, pet) { return save.maxStage >= pet.unlockStage; };
  E.activePet = function (save) {
    if (!save.pet || !save.pet.id) return null;
    var def = null;
    JY.PETS.forEach(function (p) { if (p.id === save.pet.id) def = p; });
    if (!def || !E.petUnlocked(save, def)) return null;
    return { def: def, lv: Math.max(1, (save.pet.lv || {})[def.id] || 1),
      star: Math.max(1, (save.pet.star || {})[def.id] || 1) };
  };
  E.fmtNum = function (n) {
    n = Number(n) || 0;
    var units = [[1e30,'Q'],[1e27,'R'],[1e24,'Y'],[1e21,'Z'],[1e18,'E'],[1e15,'P'],[1e12,'T'],[1e9,'B'],[1e6,'M'],[1e4,'万']];
    for (var i = 0; i < units.length; i++) {
      if (Math.abs(n) >= units[i][0]) return (n / units[i][0]).toFixed(2) + units[i][1];
    }
    return String(Math.round(n));
  };
  E.loopTier = function (save) { return (save.loop && save.loop.tier) || 0; };
  E.loopMult = function (save) { return Math.pow(1.35, E.loopTier(save)); }; // 每轮回怪物+35%
  E.moyuSquad = function (save, layer) {
    var base = E.monsterFor(75 + Math.min(40, layer), function () { return 0.5; });
    var roles = ['tank','dps','healer','assassin','boss'].slice(0, 3 + Math.min(2, Math.floor(layer / 10)));
    var names = { tank:'魔域守卫', dps:'魔域狂战', healer:'魔域祭司', assassin:'魔域影刺', boss:'魔域魔王' };
    var sprites = ['mon-xuanwu','mon-taotie','mon-jiuweihu','mon-seasnake','mon-dragonking'];
    return roles.map(function (r, i) {
      var rs = { tank:{hp:3.2,atk:0.7}, dps:{hp:1.3,atk:1.7}, healer:{hp:1.1,atk:0.5}, assassin:{hp:1.2,atk:1.35}, boss:{hp:4.5,atk:1.5} }[r];
      return { name: names[r] + '·' + layer + '层', sprite: sprites[i], role: r, zone: '无尽魔域', affixes: [],
        hp: Math.round(base.hp * 0.10 * rs.hp * Math.pow(1.25, layer) * E.loopMult(save)),
        atk: Math.round(base.atk * 0.55 * rs.atk * Math.pow(1.15, layer) * E.loopMult(save)),
        spd: 1, exp: Math.round(base.exp * 2), gold: Math.round(base.gold * 2), boss: r === 'boss', elite: true };
    });
  };
  E.petMaxLv = function (star) { return JY.PET_MAX_LV + (star - 1) * 10; }; // 升星抬上限：1星20→5星60
  E.petStarCost = function (star) { return [{pearls:15,shards:5},{pearls:30,shards:10},{pearls:60,shards:20},{pearls:100,shards:40}][star-1] || {pearls:100,shards:40}; };
  E.petUpgradeCost = function (lv) {
    return { pearls: 2 + lv,
      gold: Math.round(200 * Math.pow(1.35, Math.min(lv, 20)) * Math.pow(1.15, Math.max(0, lv - 20))) };
  };
  E.petDamageMult = function (lv, star) { return (0.25 + lv * 0.03) * (lv >= 10 ? 1.5 : 1) * (1 + 0.2 * ((star || 1) - 1)); };

  // ---- 每日悬赏 ----
  E.dailyQuests = function (dateStr, save) {
    var seed = 0;
    for (var i = 0; i < dateStr.length; i++) seed = (seed * 31 + dateStr.charCodeAt(i)) >>> 0;
    var pool = JY.QUESTS.filter(function (q) { return !q.minStage || !save || save.maxStage >= q.minStage; }), out = [];
    while (out.length < 3 && pool.length) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      out.push(pool.splice(seed % pool.length, 1)[0]);
    }
    return out;
  };
  E.ensureDaily = function (save, dateStr) {
    if (!save.daily || save.daily.date !== dateStr) {
      save.daily = { date: dateStr, prog: {}, claimed: {} };
    }
    return save.daily;
  };
  E.claimDaily = function (save, quest, dateStr) {
    var d = E.ensureDaily(save, dateStr);
    if (d.claimed[quest.id] || (d.prog[quest.id] || 0) < quest.need) return null;
    d.claimed[quest.id] = 1;
    var gold = Math.round((30 + save.stage * 6) * Math.pow(1.04, save.stage));
    var stones = 5 + Math.floor(save.stage / 5);
    save.pearls = (save.pearls || 0) + quest.pearls;
    save.gold += gold; save.stones += stones;
    return { pearls: quest.pearls, gold: gold, stones: stones };
  };

  // ---- 七日签到 ----
  E.claimSignin = function (save, today, yesterday) {
    if (!save.signin) save.signin = { last: '', streak: 0 };
    if (save.signin.last === today) return null;
    save.signin.streak = save.signin.last === yesterday ? save.signin.streak + 1 : 1;
    save.signin.last = today;
    var r = JY.SIGNIN[(save.signin.streak - 1) % 7];
    save.pearls = (save.pearls || 0) + r.pearls;
    save.stones += r.stones; save.gold += r.gold;
    return { day: ((save.signin.streak - 1) % 7) + 1, streak: save.signin.streak,
      pearls: r.pearls, stones: r.stones, gold: r.gold };
  };

  // ---- 龙宫副本 ----
  E.dungeonState = function (save, today) {
    if (!save.dungeon) save.dungeon = { date: '', left: 0, clears: 0 };
    if (save.dungeon.date !== today) {
      save.dungeon.date = today;
      save.dungeon.left = JY.DUNGEON.attemptsPerDay;
    }
    return save.dungeon;
  };
  E.dungeonWave = function (save, idx, today) {
    var base = E.monsterFor(Math.min(75, Math.max(JY.DUNGEON.unlockStage, save.maxStage)), function () { return 0.5; }); // 深渊层数不再无限抬高龙宫难度
    var waveMult = 1 + idx * 0.35;
    var roleStat = {
      tank: { hp: 3.2, atk: 0.7, spd: 0.75 },
      dps: { hp: 1.3, atk: 1.7, spd: 1.0 },
      healer: { hp: 1.1, atk: 0.5, spd: 0.8 },
      assassin: { hp: 1.2, atk: 1.35, spd: 1.25 },
      boss: { hp: 4.5, atk: 1.5, spd: 0.85 }
    };
    var wave = JY.DUNGEON.waves[idx].map(function (b) { return b; });
    if (idx === 4 && today) {
      var seed = 0;
      for (var ci = 0; ci < today.length; ci++) seed = (seed * 31 + today.charCodeAt(ci)) >>> 0;
      var king = JY.DRAGON_KINGS[seed % JY.DRAGON_KINGS.length];
      wave[1] = { name: king.name, sprite: king.sprite, role: 'boss' };
    }
    return wave.map(function (b) {
      var rs = roleStat[b.role];
      return {
        name: b.name, sprite: b.sprite, role: b.role,
        zone: '神魔岛·龙宫 ' + (idx + 1) + '/5',
        filter: 'hue-rotate(-18deg) saturate(1.25)', boss: b.role === 'boss',
        elite: false, golden: false, endless: false, stage: base.stage,
        affixes: [], abyss: null, dungeonIdx: idx,
        hp: Math.round(base.hp * 0.10 * rs.hp * waveMult),
        atk: Math.round(base.atk * 0.55 * rs.atk * (1 + idx * 0.12)),
        def: base.def, exp: Math.round(base.exp * 1.2), gold: Math.round(base.gold * 1.2),
        spd: rs.spd, dmgTakenMult: 1
      };
    });
  };

  // ---- 异次元裂缝：随机 1-4 只数码怪兽小队，强度按当前关+5，奖励丰厚
  E.riftSquad = function (save, rng) {
    rng = rng || Math.random;
    var stage = Math.min(90, save.stage + 5); // 裂缝封顶90，深渊不抬难度
    var base = E.monsterFor(stage, function () { return 0.5; });
    var keys = Object.keys(JY.DIGI_SPECIES);
    var roles = ['tank', 'dps', 'healer', 'assassin'];
    var count = 1 + Math.floor(rng() * 4);
    var roleStat = {
      tank: { hp: 3.2, atk: 0.7, spd: 0.75 }, dps: { hp: 1.3, atk: 1.7, spd: 1.0 },
      healer: { hp: 1.1, atk: 0.5, spd: 0.8 }, assassin: { hp: 1.2, atk: 1.35, spd: 1.25 }
    };
    var out = [];
    for (var i = 0; i < count; i++) {
      var sprite = keys[Math.floor(rng() * keys.length)];
      var role = roles[Math.floor(rng() * roles.length)];
      var rs = roleStat[role];
      out.push({
        name: JY.DIGI_SPECIES[sprite][0], sprite: sprite, role: role,
        zone: '异次元海域·裂缝秘境', filter: 'hue-rotate(60deg) saturate(1.4)',
        boss: false, elite: true, golden: false, endless: false, stage: stage,
        affixes: [], abyss: null, rift: true,
        hp: Math.round(base.hp * 0.10 * rs.hp), atk: Math.round(base.atk * 0.55 * rs.atk),
        def: base.def, exp: Math.round(base.exp * 2), gold: Math.round(base.gold * 2),
        spd: rs.spd, dmgTakenMult: 1
      });
    }
    return out;
  };

  E.makeArtifact = function (save, kind) {
    var def = JY.ARTIFACTS[kind];
    var lv = Math.max(30, save.maxStage);
    var growth = Math.pow(B().gearGrowth, lv);
    return {
      id: 'art_' + kind + '_' + Date.now(), slot: 'weapon', rarity: 5, lv: lv, enh: 0,
      set: 5, name: def.name, artifact: kind, icon: def.icon,
      stats: {
        atk: Math.round((0.8 + lv * 0.34) * growth * 3.2 * 10) / 10,
        crit: 12, critDmg: 40, lifesteal: 5
      }
    };
  };
  E.needleTrialSquad = function (save) {
    var base = E.monsterFor(Math.max(40, save.maxStage), function () { return 0.5; });
    var defs = [
      { name: '镇海玄武', sprite: 'mon-xuanwu', role: 'tank', hp: 3.6, atk: 0.75 },
      { name: '定海神针·器灵', sprite: 'weapon-needle', role: 'boss', hp: 4.2, atk: 1.5 },
      { name: '九尾狐', sprite: 'mon-ninefox', role: 'healer', hp: 1.2, atk: 0.55 }
    ];
    return defs.map(function (b) {
      return {
        name: b.name, sprite: b.sprite, role: b.role, zone: '龙宫深处·定海神针试炼',
        filter: 'hue-rotate(-18deg) saturate(1.3)', boss: b.role === 'boss',
        elite: false, golden: false, endless: false, stage: base.stage,
        affixes: [], abyss: null, trial: true,
        hp: Math.round(base.hp * 0.18 * b.hp), atk: Math.round(base.atk * 0.55 * b.atk),
        def: base.def, exp: Math.round(base.exp * 3), gold: Math.round(base.gold * 3),
        spd: 0.85, dmgTakenMult: 1
      };
    });
  };

  E.skinUnlocked = function (save, skin) {
    if (!skin.condKey) return true;
    if (skin.condKey === 'dungeon') return ((save.dungeon || {}).clears || 0) >= 1;
    if (skin.condKey === 'dex2') return Object.keys(save.dex2 || {}).length >= 8;
    if (skin.condKey === 'dex3') return Object.keys(save.dex3 || {}).length >= 8;
    return true;
  };
  E.heroSprite = function (save) {
    return save.skin ? 'skin-' + save.skin + '-' + save.cls : JY.CLASSES[save.cls].sprite;
  };
  E.turtleSquad = function (save) {
    var base = E.monsterFor(Math.min(60, Math.max(50, save.maxStage)), function () { return 0.5; });
    var defs = [
      { name: '云鹤仙使', sprite: 'heaven-crane', role: 'healer', hp: 1.4, atk: 0.6 },
      { name: '通天神龟', sprite: 'heaven-turtle', role: 'boss', hp: 5.5, atk: 1.6 },
      { name: '雷公童子', sprite: 'heaven-thunder', role: 'assassin', hp: 1.6, atk: 1.3 }
    ];
    return defs.map(function (b) {
      return {
        name: b.name, sprite: b.sprite, role: b.role, zone: '通天神龟·存档点',
        filter: 'brightness(1.1)', boss: b.role === 'boss', elite: false, golden: false,
        endless: false, stage: base.stage, affixes: [], abyss: null, turtle: true,
        hp: Math.round(base.hp * 0.22 * b.hp), atk: Math.round(base.atk * 0.55 * b.atk),
        def: base.def, exp: Math.round(base.exp * 5), gold: Math.round(base.gold * 5),
        spd: 0.85, dmgTakenMult: 1
      };
    });
  };
  E.switchRealm = function (save, to) {
    if (!save.ng || !save.ng.unlocked || save.realm === to) return false;
    if (to === 2) {
      save.ng.homeStage = save.stage; save.ng.homeMax = save.maxStage;
      save.stage = save.ng.stage || 1; save.maxStage = save.ng.maxStage || 1;
    } else {
      save.ng.stage = save.stage; save.ng.maxStage = save.maxStage;
      save.stage = save.ng.homeStage || save.stage;
      save.maxStage = save.ng.homeMax || save.maxStage;
    }
    save.realm = to;
    return true;
  };
  E.achievementValue = function (save, metric) {
    switch (metric) {
      case 'kills': return save.kills;
      case 'stage': return save.maxStage;
      case 'cleared': return save.cleared ? 1 : 0;
      case 'lv': return save.lv;
      case 'maxEnh': return save.stats.maxEnh;
      case 'legendaries': return save.stats.legendaries;
      case 'decomposed': return save.stats.decomposed;
      case 'adv': return save.adv ? 1 : 0;
      case 'endless': return save.endlessBest;
      case 'dex': return Object.keys(save.dex || {}).length;
      case 'dungeon': return (save.dungeon || {}).clears || 0;
      case 'needle': return (save.needle || {}).done ? 1 : 0;
      case 'adv2': return save.adv2 ? 1 : 0;
      case 'rift': return save.stats.riftClears || 0;
      case 'dex2': return Object.keys(save.dex2 || {}).length;
      case 'dex3': return Object.keys(save.dex3 || {}).length;
      case 'kings': return ['mon-dragonking','dragon-aoqin','dragon-aorun','dragon-aoshun']
        .filter(function (k) { return (save.dex || {})[k] || (save.dex3 || {})[k]; }).length;
      case 'artifact': return (save.gear.weapon && save.gear.weapon.artifact && save.gear.weapon.artifact !== 'needle') ||
        save.bag.some(function (i) { return i.artifact && i.artifact !== 'needle'; }) ? 1 : 0;
      case 'golden': return save.stats.goldenKills || 0;
      case 'awaken': return Object.values((save.pet || {}).lv || {}).some(function (lv) { return lv >= 10; }) ? 1 : 0;
      case 'signin': return (save.signin || {}).streak || 0;
      case 'petStar': return Math.max.apply(null, [1].concat(Object.values((save.pet || {}).star || {})));
      case 'skins': return Object.keys(save.skins || {}).length;
      case 'orbs': return JY.ORBS.filter(function (o) { return (save.orbs || {})[o.id]; }).length;
      case 'ng': return (save.ng || {}).unlocked ? 1 : 0;
      case 'ngStage': return (save.ng || {}).maxStage || 0;
      default: return 0;
    }
  };
  // 检查并解锁成就、发放奖励，返回新解锁列表
  E.checkAchievements = function (save) {
    var fresh = [];
    JY.ACHIEVEMENTS.forEach(function (a) {
      if (!save.achievements[a.id] && E.achievementValue(save, a.metric) >= a.need) {
        save.achievements[a.id] = 1;
        save.gold += a.gold;
        save.stones += a.stones;
        fresh.push(a);
      }
    });
    return fresh;
  };

  E.weekKey = function(d){ d=d||new Date(); var day=(d.getDay()+6)%7; var mon=new Date(d); mon.setDate(d.getDate()-day); return mon.toISOString().slice(0,10); };
  E.weeklyQuests = function(save){ var wk=E.weekKey(); if(!save.weekly||save.weekly.week!==wk) save.weekly={week:wk,prog:{},claimed:{}};
    return JY.WEEKLY_QUESTS.filter(function(q){ return !q.unlock || (q.unlock==='dungeon'&&save.maxStage>=30) || (q.unlock==='moyu'&&save.lv>=100); }).slice(0,3); };
  E.weeklyProgress = function(save,id,n){ E.weeklyQuests(save); save.weekly.prog[id]=(save.weekly.prog[id]||0)+(n||1); };
  E.moyuBossLayer = function(layer){ return layer%10===0; };
  E.petSkill = function(save){ var pet=E.activePet(save); if(!pet) return null; return (save.pet.evolved||{})[pet.def.id] ? JY.PET_SKILLS[pet.def.id] : null; };
  E.defaultSave = function () {
    return {
      v: 13, cls: null, lv: 1, exp: 0, gold: 80, stones: 0,
      stage: 1, maxStage: 1, cleared: false, endlessBest: 0,
      gear: { weapon: null, helm: null, armor: null, boots: null, charm: null },
      bag: [], auto: true, speed: 1, kills: 0,
      adv: null, talents: {}, achievements: {},
      stats: { maxEnh: 0, legendaries: 0, decomposed: 0, events: 0 },
      buff: null, eventIn: 12, dex: {}, pearls: 0,
      pet: { id: null, lv: {} }, daily: { date: '', prog: {}, claimed: {} },
      signin: { last: '', streak: 0 },
      dungeon: { date: '', left: 0, clears: 0 }, adv2: null, dex2: {}, tickets: 0,
      shards: 0, needle: { clues: [], done: false }, dex3: {}, petShards: 0, skins: {}, skin: null, silk: 0, loop: { tier: 0, marks: 0 }, moyu: { layer: 1, best: 0 }, shardGift: 0,
      orbs: {}, essence: 0, realm: 1, ng: { unlocked: false, stage: 1, maxStage: 1, xianli: 0 },
      seenStory: {}, autoSell: -1, sound: true, lockStage: false, lastSeen: 0, dex4: {}, tide: 0, gearArtifacts: {}, weekly: {week:'',prog:{},claimed:{}}, mastery: 0, immortalTalents: {}
    };
  };

  // 存档迁移：v1→v2（60关）→v3（奇遇）→v4（图鉴）→v5（伙伴/悬赏），字段补全。
  E.migrateSave = function (raw) {
    var save = E.defaultSave();
    if (!raw || typeof raw !== 'object') return save;
    var k;
    for (k in save) if (raw[k] !== undefined) save[k] = raw[k];
    save.v = 13;
    if (!save.gear || typeof save.gear !== 'object') save.gear = E.defaultSave().gear;
    ['weapon', 'helm', 'armor', 'boots', 'charm'].forEach(function (slot) {
      if (save.gear[slot] === undefined) save.gear[slot] = null;
    });
    if (!Array.isArray(save.bag)) save.bag = [];
    if (!save.talents || typeof save.talents !== 'object') save.talents = {};
    if (!save.achievements || typeof save.achievements !== 'object') save.achievements = {};
    if (!save.seenStory || typeof save.seenStory !== 'object') save.seenStory = {};
    var st = save.stats || {};
    save.stats = {
      maxEnh: st.maxEnh || 0, legendaries: st.legendaries || 0,
      decomposed: st.decomposed || 0, events: st.events || 0
    };
    if (!save.buff || typeof save.buff !== 'object' || !(save.buff.killsLeft > 0)) save.buff = null;
    if (!(save.eventIn > 0)) save.eventIn = 12;
    if (!save.dex || typeof save.dex !== 'object') save.dex = {};
    save.pearls = save.pearls || 0;
    if (!save.pet || typeof save.pet !== 'object') save.pet = { id: null, lv: {} };
    if (!save.pet.lv || typeof save.pet.lv !== 'object') save.pet.lv = {};
    if (!save.daily || typeof save.daily !== 'object') save.daily = { date: '', prog: {}, claimed: {} };
    if (!save.signin || typeof save.signin !== 'object') save.signin = { last: '', streak: 0 };
    if (!save.dungeon || typeof save.dungeon !== 'object') save.dungeon = { date: '', left: 0, clears: 0 };
    if (save.adv2 === undefined) save.adv2 = null;
    if (!save.dex2 || typeof save.dex2 !== 'object') save.dex2 = {};
    save.tickets = save.tickets || 0;
    save.shards = save.shards || 0;
    if (!save.needle || typeof save.needle !== 'object') save.needle = { clues: [], done: false };
    if (!Array.isArray(save.needle.clues)) save.needle.clues = [];
    if (!save.dex3 || typeof save.dex3 !== 'object') save.dex3 = {};
    save.petShards = save.petShards || 0; save.loop = save.loop || { tier: 0, marks: 0 }; save.moyu = save.moyu || { layer: 1, best: 0 };
    if (!save.shardGift && save.cls && (save.maxStage >= 30 || save.lv >= 30)) {
      save.shardGift = 1; save.petShards += 15; // 老玩家补发
    }
    if (!save.skins || typeof save.skins !== 'object') save.skins = {};
    save.silk = save.silk || 0;
    if (!save.orbs || typeof save.orbs !== 'object') save.orbs = {};
    save.essence = save.essence || 0;
    save.realm = save.realm || 1;
    if (!save.ng || typeof save.ng !== 'object') save.ng = { unlocked: false, stage: 1, maxStage: 1, xianli: 0 };
    if (save.pet && !save.pet.star) save.pet.star = {};
    save.lv = Math.max(1, Math.min(B().maxLv, save.lv || 1));
    save.stage = Math.max(1, save.stage || 1);
    save.maxStage = Math.max(save.stage, save.maxStage || 1);
    save.cleared = !!save.cleared || save.maxStage > B().maxStage;
    save.endlessBest = Math.max(save.endlessBest || 0, save.maxStage > B().maxStage ? save.maxStage : 0);
    save.stones = save.stones || 0;
    if (save.autoSell === undefined) save.autoSell = -1;
    if (save.sound === undefined) save.sound = true;
    if (save.lockStage === undefined) save.lockStage = false;
    if (!save.lastSeen) save.lastSeen = Date.now();
    if (!save.dex4||typeof save.dex4!=='object') save.dex4={};
    save.tide = save.tide||0;
    if (!save.gearArtifacts||typeof save.gearArtifacts!=='object') save.gearArtifacts={};
    if (!save.weekly||typeof save.weekly!=='object') save.weekly={week:'',prog:{},claimed:{}};
    save.mastery = save.mastery||0;
    if (!save.immortalTalents||typeof save.immortalTalents!=='object') save.immortalTalents={};
    if (save.pet && !save.pet.evolved) save.pet.evolved={};
    // 老装备补套装归属（按装备等级推断区域），强化封顶 +15
    function fixItem(item) {
      if (!item) return item;
      if (item.set === undefined) item.set = E.zoneIndex(Math.max(1, item.lv || 1));
      item.enh = Math.min(E.MAX_ENH, item.enh || 0);
      if (item.enh > save.stats.maxEnh) save.stats.maxEnh = item.enh;
      return item;
    }
    for (k in save.gear) save.gear[k] = fixItem(save.gear[k]);
    save.bag = save.bag.filter(Boolean).map(fixItem);
    if (save.bag.length > B().bagCap) {
      save.bag.sort(function (a, b) { return E.gearScore(b) - E.gearScore(a); });
      save.bag.slice(B().bagCap).forEach(function (item) { save.gold += E.sellPrice(item); });
      save.bag = save.bag.slice(0, B().bagCap);
    }
    // 已走过的区域剧情标记已读，避免迁移后连弹
    JY.ZONES.forEach(function (z, i) {
      if (save.maxStage > i * JY.STAGES_PER_ZONE + 1) save.seenStory['zone' + i] = 1;
      if (save.maxStage > (i + 1) * JY.STAGES_PER_ZONE) save.seenStory['boss' + i] = 1;
    });
    if (save.cleared) save.seenStory.ending = 1;
    return save;
  };
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.JY;
