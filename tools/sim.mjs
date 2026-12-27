// 鲸语数值模拟：自动战斗 + 掉装 + 强化推进，估算通关 60 关时长。
// 用法: node tools/sim.mjs [--class warrior] [--seed 1] [--runs 3]
// 报告时间为 2 倍速下的真实游玩小时（游戏内秒/2 + 每杀 0.65s 转场）。
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
require('../js/data.js');
const JY = require('../js/engine.js');
const E = JY.Engine;

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const RUNS = parseInt(opt('runs', '3'), 10);
const BASE_SEED = parseInt(opt('seed', '1'), 10);
const ONLY_CLASS = opt('class', null);

function seeded(seed) {
  let s = seed % 2147483648;
  return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
}

function simulate(clsKey, seed) {
  const rng = seeded(seed);
  const save = E.defaultSave();
  save.cls = clsKey;
  save.speed = 2;
  let gameSec = 0, deaths = 0, bossFails = 0;
  const zoneTimes = []; // 进入每区时的累计真实小时
  let nextZoneMark = 1;
  const MAX_GAME_SEC = 40 * 3600;

  const realHours = () => (gameSec / 2 + save.kills * 0.65 + deaths * 0.8) / 3600;

  function allocateTalents() {
    // 优先输出向：攻击>暴击>暴伤>吸血>生命>贪婪>闪避>防御
    const order = ['atk', 'crit', 'critDmg', 'lifesteal', 'hp', 'greed', 'dodge', 'def'];
    let free = E.talentPoints(save) - E.talentSpent(save);
    for (const id of order) {
      while (free > 0 && (save.talents[id] || 0) < 5) {
        save.talents[id] = (save.talents[id] || 0) + 1; free--;
      }
    }
  }
  function manageGear() {
    // 背包里有更好的就换上（按战力），其余分解（稀有以下卖钱补金币）
    for (const item of [...save.bag]) {
      const cur = save.gear[item.slot];
      if (E.gearScore(item) > E.gearScore(cur) * 1.02) {
        save.bag = save.bag.filter(x => x.id !== item.id);
        if (cur) save.bag.push(cur);
        save.gear[item.slot] = item;
      }
    }
    for (const item of [...save.bag]) {
      save.bag = save.bag.filter(x => x.id !== item.id);
      if (item.rarity <= 1) save.gold += E.sellPrice(item);
      else { save.stones += E.decomposeStones(item); save.stats.decomposed++; }
    }
    // 强化：目标随关卡提升，优先强化等级最低的已穿戴装备
    const target = Math.min(15, 2 + Math.floor(save.maxStage / 5));
    let guard = 60;
    while (guard-- > 0) {
      const items = Object.values(save.gear).filter(Boolean)
        .filter(i => i.enh < target).sort((a, b) => a.enh - b.enh);
      if (!items.length) break;
      const item = items[0];
      const cost = E.enhanceCost(item), stones = E.enhanceStoneCost(item);
      if (save.gold < cost || save.stones < stones) break;
      save.gold -= cost; save.stones -= stones;
      if (E.tryEnhance(item, rng)) save.stats.maxEnh = Math.max(save.stats.maxEnh, item.enh);
    }
  }

  let heroHp = E.totalStats(save).hp, shield = 0, energy = 30, noLoot = 0;
  let frontierDeaths = 0, farmKillsLeft = 0;
  while (!save.cleared && gameSec < MAX_GAME_SEC) {
    if (save.maxStage >= nextZoneMark && nextZoneMark <= 60) {
      zoneTimes.push({ stage: nextZoneMark, hours: realHours(), lv: save.lv });
      nextZoneMark += 10;
    }
    if (save.lv >= 15 && !save.adv) save.adv = JY.CLASSES[clsKey].adv[0].id;
    allocateTalents();
    const st = E.totalStats(save);
    const mods = E.mods(save);
    const mon = E.monsterFor(save.stage, rng);
    let monHp = mon.hp, heroTimer = 0, monTimer = 0, stun = 0;
    let poisonT = 0, poisonTick = 0, enraged = false;
    const cds = {};
    heroHp = Math.min(heroHp, st.hp);
    let fightSec = 0, won = false;

    while (fightSec < 600) {
      const dt = 0.1;
      gameSec += dt; fightSec += dt;
      for (const k in cds) if (cds[k] > 0) cds[k] -= dt;
      if (stun > 0) stun -= dt;
      if (poisonT > 0) {
        poisonT -= dt; poisonTick += dt;
        if (poisonTick >= 1) { poisonTick = 0; heroHp -= Math.max(1, Math.round(st.hp * 0.02)); }
      }
      if (heroHp <= 0) break;

      const heroHit = (mult, critBonus) => {
        const r = E.strike(st, mon.def, 0, mult, critBonus, rng);
        const dmg = Math.max(1, Math.round(r.dmg * mon.dmgTakenMult));
        monHp -= dmg;
        energy = Math.min(100, energy + 9);
        if (st.lifesteal > 0) heroHp = Math.min(st.hp, heroHp + dmg * st.lifesteal / 100);
        if (mon.boss && !enraged && monHp > 0 && monHp < mon.hp * 0.3) {
          enraged = true; mon.atk = Math.round(mon.atk * 1.5); mon.spd *= 1.3;
        }
      };
      heroTimer += dt;
      if (heroTimer >= 1 / st.spd) { heroTimer = 0; heroHit(1, 0); if (monHp <= 0) { won = true; break; } }

      // 自动技能：大招优先（与 UI 一致，倒序）
      const skills = JY.CLASSES[clsKey].skills;
      for (let i = skills.length - 1; i >= 0; i--) {
        const sk = skills[i];
        if (save.lv >= sk.unlock && (cds[sk.id] || 0) <= 0 && energy >= sk.cost) {
          cds[sk.id] = sk.cd; energy -= sk.cost;
          if (sk.shieldPct) shield += st.hp * sk.shieldPct / 100 * (1 + mods.shieldPct / 100);
          if (sk.healPct) heroHp = Math.min(st.hp, heroHp + st.hp * sk.healPct / 100 * (1 + mods.healPct / 100));
          if (sk.stun) stun = Math.max(stun, sk.stun + mods.stunBonus);
          const mult = sk.mult * (1 + mods.skillPct / 100);
          for (let n = 0; n < sk.hits && monHp > 0; n++) heroHit(mult, sk.critBonus || 0);
          break;
        }
      }
      if (monHp <= 0) { won = true; break; }

      if (stun <= 0) {
        monTimer += dt;
        if (monTimer >= 1 / mon.spd) {
          monTimer = 0;
          const r = E.strike({ atk: mon.atk, crit: 5, critDmg: 150 }, st.def, st.dodge, 1, 0, rng);
          if (!r.dodged) {
            let dmg = r.dmg;
            if (shield > 0) { const ab = Math.min(shield, dmg); shield -= ab; dmg -= ab; }
            heroHp -= dmg;
            energy = Math.min(100, energy + 6);
            if (mon.affixes.includes('poison')) poisonT = 4;
            if (mon.affixes.includes('vampire')) monHp = Math.min(mon.hp, monHp + dmg * 0.3);
            if (mods.reflectPct > 0) monHp -= Math.max(1, Math.round(dmg * mods.reflectPct / 100));
            if (monHp <= 0) { won = true; break; }
          }
        }
      }
      if (heroHp <= 0) break;
    }

    if (won) {
      save.kills++;
      const mult = 1 + mods.expGoldPct / 100;
      save.gold += Math.round(mon.gold * mult);
      const ups = E.gainExp(save, Math.round(mon.exp * mult));
      if (ups > 0) heroHp = E.totalStats(save).hp;
      if (noLoot >= JY.BALANCE.lootPity || rng() < E.lootChance(save.stage, mon.boss, mon.elite)) {
        noLoot = 0;
        const item = E.rollLoot(save.stage + (mon.boss ? 1 : 0), rng);
        if (item.rarity === 4) save.stats.legendaries++;
        save.bag.push(item);
      } else noLoot++;
      const wasFinal = save.stage === JY.BALANCE.maxStage && mon.boss;
      if (farmKillsLeft > 0) {
        farmKillsLeft--; // 锁关刷怪中，不前进
        if (farmKillsLeft === 0) { save.stage = save.maxStage; frontierDeaths = 0; }
      } else if (save.stage < save.maxStage) { save.stage++; heroHp = E.totalStats(save).hp; }
      else { save.maxStage++; save.stage++; frontierDeaths = 0; heroHp = E.totalStats(save).hp; }
      if (wasFinal) save.cleared = true;
      energy = Math.min(100, energy + 15);
      manageGear();
      E.checkAchievements(save);
    } else {
      deaths++;
      if (mon.boss && save.stage === save.maxStage) bossFails++;
      if (farmKillsLeft > 0) {
        // 刷怪关也打不过，再退 2 关继续刷
        save.stage = Math.max(1, save.stage - 2);
      } else if (save.stage >= save.maxStage) {
        frontierDeaths++;
        if (frontierDeaths >= 3 && save.maxStage > 3) {
          // 卡关：退 4 关锁关刷 50 只再回来
          save.stage = Math.max(1, save.maxStage - 4);
          farmKillsLeft = 50;
        } else if (save.stage > 1) save.stage--;
      } else if (save.stage > 1) save.stage--;
      heroHp = E.totalStats(save).hp * 0.6;
      shield = 0; energy = 30;
      manageGear();
    }
  }
  return {
    cls: clsKey, seed, cleared: save.cleared, hours: realHours(),
    gameHours: gameSec / 3600, kills: save.kills, deaths, bossFails,
    lv: save.lv, maxStage: save.maxStage, zoneTimes,
    gear: Object.values(save.gear).filter(Boolean).map(i =>
      `${JY.RARITIES[i.rarity].name}+${i.enh}`).join(' ')
  };
}

const classes = ONLY_CLASS ? [ONLY_CLASS] : Object.keys(JY.CLASSES);
const all = [];
for (const cls of classes) {
  for (let r = 0; r < RUNS; r++) {
    const res = simulate(cls, BASE_SEED + r * 7919); all.push(res);
    console.log(
      `${JY.CLASSES[cls].name} seed=${res.seed} ${res.cleared ? '通关' : '未通关(到' + res.maxStage + '关)'} ` +
      `2倍速真实 ${res.hours.toFixed(2)}h (游戏内 ${res.gameHours.toFixed(1)}h) ` +
      `击杀 ${res.kills} 死亡 ${res.deaths} Boss失败 ${res.bossFails} 等级 ${res.lv}`);
    console.log('  各区到达(真实h/等级): ' +
      res.zoneTimes.map(z => `${z.stage}关 ${z.hours.toFixed(2)}h Lv${z.lv}`).join(' | '));
    console.log('  终局装备: ' + res.gear);
  }
}

const done = all.filter(r => r.cleared);
if (done.length) {
  const avg = k => done.reduce((a, r) => a + r[k], 0) / done.length;
  console.log(`汇总: ${done.length}/${all.length} 通关, 2倍速真实平均 ${avg('hours').toFixed(2)}h ` +
    `(范围 ${Math.min(...done.map(r => r.hours)).toFixed(2)}~${Math.max(...done.map(r => r.hours)).toFixed(2)}h), ` +
    `平均击杀 ${Math.round(avg('kills'))}, 平均死亡 ${Math.round(avg('deaths'))}, 平均终局等级 ${avg('lv').toFixed(1)}`);
  for (const cls of classes) {
    const rs = done.filter(r => r.cls === cls);
    if (rs.length) console.log(`  ${JY.CLASSES[cls].name}: 平均 ${(rs.reduce((a, r) => a + r.hours, 0) / rs.length).toFixed(2)}h`);
  }
}
