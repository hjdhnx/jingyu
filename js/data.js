// 鲸语 (jingyu) — 游戏数据表。扩内容只改这里，不动引擎。
(function (g) {
  'use strict';
  var JY = g.JY = g.JY || {};

  JY.CLASSES = {
    warrior: {
      sprite: 'hero-warrior',
      name: '战士', desc: '血厚防高，吸血站桩', color: '#e0653a',
      base: { hp: 160, atk: 14, def: 8, crit: 5, critDmg: 150, spd: 1.0, lifesteal: 6, dodge: 2 },
      grow: { hp: 26, atk: 2.6, def: 1.4 },
      skills: [
        { id: 'w1', name: '重击', cd: 5, cost: 25, mult: 2.3, hits: 1, unlock: 1, desc: '230% 伤害' },
        { id: 'w2', name: '旋风斩', cd: 9, cost: 40, mult: 1.1, hits: 3, unlock: 3, desc: '110%×3 伤害' },
        { id: 'w3', name: '鲸壁', cd: 14, cost: 50, mult: 0, hits: 0, shieldPct: 35, healPct: 12, unlock: 5, desc: '护盾+回复' }
      ]
    },
    mage: {
      sprite: 'hero-mage',
      name: '法师', desc: '脆皮爆发，冰冻控制', color: '#7a5fd0',
      base: { hp: 105, atk: 20, def: 3, crit: 8, critDmg: 160, spd: 0.9, lifesteal: 0, dodge: 3 },
      grow: { hp: 16, atk: 3.8, def: 0.7 },
      skills: [
        { id: 'm1', name: '火球', cd: 5, cost: 25, mult: 2.7, hits: 1, unlock: 1, desc: '270% 伤害' },
        { id: 'm2', name: '冰封', cd: 11, cost: 40, mult: 1.3, hits: 1, stun: 3, unlock: 3, desc: '130%+冰冻3秒' },
        { id: 'm3', name: '陨石', cd: 15, cost: 60, mult: 1.9, hits: 3, unlock: 5, desc: '190%×3 伤害' }
      ]
    },
    archer: {
      sprite: 'hero-archer',
      name: '弓手', desc: '暴击连击，单体天花板', color: '#3f9e5f',
      base: { hp: 120, atk: 16, def: 4, crit: 18, critDmg: 180, spd: 1.25, lifesteal: 0, dodge: 10 },
      grow: { hp: 18, atk: 3.0, def: 0.8 },
      skills: [
        { id: 'a1', name: '穿心箭', cd: 6, cost: 25, mult: 3.1, hits: 1, critBonus: 40, unlock: 1, desc: '310%·必暴倾向' },
        { id: 'a2', name: '连射', cd: 9, cost: 40, mult: 0.95, hits: 4, unlock: 3, desc: '95%×4 伤害' },
        { id: 'a3', name: '疾风步', cd: 13, cost: 45, mult: 1.5, hits: 1, shieldPct: 25, unlock: 5, desc: '150%+护盾' }
      ]
    },
    priest: {
      sprite: 'hero-priest',
      name: '牧师', desc: '治疗反伤，磨王最稳', color: '#d9a441',
      base: { hp: 135, atk: 13, def: 6, crit: 5, critDmg: 150, spd: 0.95, lifesteal: 0, dodge: 3 },
      grow: { hp: 21, atk: 2.4, def: 1.1 },
      skills: [
        { id: 'p1', name: '圣光', cd: 5, cost: 25, mult: 2.0, hits: 1, healPct: 6, unlock: 1, desc: '200%+小回复' },
        { id: 'p2', name: '治愈', cd: 12, cost: 45, mult: 0, hits: 0, healPct: 38, unlock: 3, desc: '回复38%生命' },
        { id: 'p3', name: '审判', cd: 14, cost: 55, mult: 1.6, hits: 2, healPct: 10, unlock: 5, desc: '160%×2+回复' }
      ]
    }
  };

  JY.ZONES = [
    { name: '浅滩', filter: '', boss: { name: '浅滩巨钳蟹', sprite: 'mon-crab' }, monsters: [
      { name: '礁石蟹', sprite: 'mon-crab' }, { name: '浪花水母', sprite: 'mon-jelly' },
      { name: '刺豚', sprite: 'mon-puffer' }, { name: '礁鲨', sprite: 'mon-shark' } ] },
    { name: '珊瑚林', filter: 'hue-rotate(-38deg) saturate(1.25)', boss: { name: '章鱼女王', sprite: 'mon-octopus' }, monsters: [
      { name: '珊瑚鱿', sprite: 'mon-squid' }, { name: '毒水母', sprite: 'mon-jelly' },
      { name: '珊瑚龟', sprite: 'mon-turtle' }, { name: '礁鲨', sprite: 'mon-shark' } ] },
    { name: '深渊', filter: 'brightness(.52) hue-rotate(28deg) saturate(1.1)', boss: { name: '深渊灯笼王', sprite: 'mon-angler' }, monsters: [
      { name: '灯笼鱼', sprite: 'mon-angler' }, { name: '深海鱿', sprite: 'mon-squid' },
      { name: '暗流鲨', sprite: 'mon-shark' }, { name: '骨甲龟', sprite: 'mon-turtle' } ] }
  ];
  JY.STAGES_PER_ZONE = 5;

  JY.SLOTS = {
    weapon: { name: '武器', main: 'atk', names: ['潮汐刃', '鲸骨剑', '珊瑚杖', '浪纹弓', '深海锤'] },
    helm: { name: '头盔', main: 'hp', names: ['贝壳盔', '鲸须冠', '礁石帽', '珍珠环'] },
    armor: { name: '铠甲', main: 'def', names: ['鳞甲', '鲸皮甲', '珊瑚铠', '浪纹袍'] },
    boots: { name: '鞋子', main: 'dodge', names: ['踏浪靴', '礁行鞋', '流沙履'] },
    charm: { name: '饰品', main: 'crit', names: ['鲸语坠', '珍珠链', '潮汐戒', '深海瞳'] }
  };

  JY.RARITIES = [
    { name: '普通', color: '#9aa3ad', mult: 1.0, affixes: 0, weight: 45 },
    { name: '优秀', color: '#4caf6d', mult: 1.25, affixes: 1, weight: 30 },
    { name: '稀有', color: '#3f8fd2', mult: 1.6, affixes: 2, weight: 16 },
    { name: '史诗', color: '#9b59d0', mult: 2.1, affixes: 3, weight: 7 },
    { name: '传说', color: '#e8912d', mult: 2.8, affixes: 4, weight: 2 }
  ];

  JY.AFFIXES = [
    { key: 'atk', name: '攻击', min: 2, max: 6, perLv: 0.8 },
    { key: 'hp', name: '生命', min: 15, max: 40, perLv: 5 },
    { key: 'def', name: '防御', min: 1, max: 4, perLv: 0.5 },
    { key: 'crit', name: '暴击%', min: 2, max: 6, perLv: 0.2 },
    { key: 'critDmg', name: '暴伤%', min: 6, max: 16, perLv: 0.6 },
    { key: 'lifesteal', name: '吸血%', min: 2, max: 5, perLv: 0.15 },
    { key: 'dodge', name: '闪避%', min: 2, max: 5, perLv: 0.15 },
    { key: 'spd', name: '攻速', min: 0.03, max: 0.09, perLv: 0.004 }
  ];

  JY.STAT_NAMES = {
    hp: '生命', atk: '攻击', def: '防御', crit: '暴击%', critDmg: '暴伤%',
    spd: '攻速', lifesteal: '吸血%', dodge: '闪避%'
  };
})(typeof window !== 'undefined' ? window : globalThis);
