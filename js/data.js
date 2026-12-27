// 鲸语 (jingyu) — 游戏数据表。扩内容只改这里，不动引擎。
(function (g) {
  'use strict';
  var JY = g.JY = g.JY || {};

  // 数值旋钮（tools/sim.mjs 模拟调校：2 倍速约 6~9 小时通关 60 关）
  JY.BALANCE = {
    monHpBase: 60, monHpPerStage: 104, monHpPow: 1.35, monHpGrowth: 1.055,
    monAtkBase: 6, monAtkPerStage: 5.0, monAtkPow: 1.2, monAtkGrowth: 1.040,
    eliteHp: 2.0, eliteAtk: 1.12, bossHp: 3.0, bossAtk: 1.22,
    expBase: 1.3, expGrowth: 1.035, expPerStage: 0.46,
    goldBase: 6, goldGrowth: 1.045, goldPerStage: 2.2,
    lootBase: 0.18, lootPerStage: 0.005, lootMax: 0.50, lootPity: 6,
    gearGrowth: 1.038, enhPerLv: 0.07, maxLv: 50, maxStage: 60, bagCap: 40
  };

  JY.CLASSES = {
    warrior: {
      sprite: 'hero-warrior',
      name: '战士', desc: '血厚防高，吸血站桩', color: '#e0653a',
      base: { hp: 160, atk: 14, def: 8, crit: 5, critDmg: 150, spd: 1.0, lifesteal: 6, dodge: 2 },
      grow: { hp: 26, atk: 2.95, def: 0.22 },
      skills: [
        { id: 'w1', name: '重击', cd: 5, cost: 25, mult: 2.3, hits: 1, unlock: 1, desc: '230% 伤害' },
        { id: 'w2', name: '旋风斩', cd: 9, cost: 40, mult: 1.1, hits: 3, unlock: 3, desc: '110%×3 伤害' },
        { id: 'w3', name: '鲸壁', cd: 14, cost: 50, mult: 0, hits: 0, shieldPct: 35, healPct: 12, unlock: 5, desc: '护盾+回复' },
        { id: 'w4', name: '鲸吞天地', cd: 34, cost: 85, mult: 6.2, hits: 1, shieldPct: 30, unlock: 20, ult: true, desc: '大招 620%+护盾' }
      ],
      adv: [
        { id: 'w-a', name: '狂鲸战神', desc: '吸血+8%，攻速+12%，攻击+10%',
          mods: { lifesteal: 8, spdPct: 12, atkPct: 10 } },
        { id: 'w-b', name: '深海壁垒', desc: '防御+35%，生命+18%，护盾效果+60%',
          mods: { defPct: 35, hpPct: 18, shieldPct: 60 } }
      ]
    },
    mage: {
      sprite: 'hero-mage',
      name: '法师', desc: '脆皮爆发，冰冻控制', color: '#7a5fd0',
      base: { hp: 105, atk: 20, def: 3, crit: 8, critDmg: 160, spd: 0.9, lifesteal: 0, dodge: 3 },
      grow: { hp: 16, atk: 3.05, def: 0.12 },
      skills: [
        { id: 'm1', name: '火球', cd: 5, cost: 25, mult: 2.45, hits: 1, unlock: 1, desc: '245% 伤害' },
        { id: 'm2', name: '冰封', cd: 11, cost: 40, mult: 1.3, hits: 1, stun: 3, unlock: 3, desc: '130%+冰冻3秒' },
        { id: 'm3', name: '陨石', cd: 15, cost: 60, mult: 1.75, hits: 3, unlock: 5, desc: '175%×3 伤害' },
        { id: 'm4', name: '终焉陨星', cd: 36, cost: 90, mult: 4.6, hits: 2, stun: 2, unlock: 20, ult: true, desc: '大招 460%×2+冰冻' }
      ],
      adv: [
        { id: 'm-a', name: '烈焰鲸巫', desc: '技能伤害+22%，暴击+10%，暴伤+30%',
          mods: { skillPct: 22, crit: 10, critDmg: 30 } },
        { id: 'm-b', name: '极寒鲸巫', desc: '冰冻延长+1.5秒，生命+15%，闪避+6%',
          mods: { stunBonus: 1.5, hpPct: 15, dodge: 6 } }
      ]
    },
    archer: {
      sprite: 'hero-archer',
      name: '弓手', desc: '暴击连击，单体天花板', color: '#3f9e5f',
      base: { hp: 120, atk: 16, def: 4, crit: 15, critDmg: 175, spd: 1.15, lifesteal: 0, dodge: 10 },
      grow: { hp: 18, atk: 2.3, def: 0.14 },
      skills: [
        { id: 'a1', name: '穿心箭', cd: 6, cost: 25, mult: 3.1, hits: 1, critBonus: 40, unlock: 1, desc: '310%·必暴倾向' },
        { id: 'a2', name: '连射', cd: 9, cost: 40, mult: 0.95, hits: 4, unlock: 3, desc: '95%×4 伤害' },
        { id: 'a3', name: '疾风步', cd: 13, cost: 45, mult: 1.5, hits: 1, shieldPct: 25, unlock: 5, desc: '150%+护盾' },
        { id: 'a4', name: '万箭鲸潮', cd: 32, cost: 85, mult: 2.3, hits: 6, critBonus: 25, unlock: 20, ult: true, desc: '大招 230%×6' }
      ],
      adv: [
        { id: 'a-a', name: '疾风猎手', desc: '攻速+20%，攻击+8%，闪避+5%',
          mods: { spdPct: 20, atkPct: 8, dodge: 5 } },
        { id: 'a-b', name: '狙击鲸手', desc: '暴击+15%，暴伤+45%，技能伤害+10%',
          mods: { crit: 15, critDmg: 45, skillPct: 10 } }
      ]
    },
    priest: {
      sprite: 'hero-priest',
      name: '牧师', desc: '治疗反伤，磨王最稳', color: '#d9a441',
      base: { hp: 135, atk: 15, def: 6, crit: 5, critDmg: 150, spd: 0.95, lifesteal: 0, dodge: 3 },
      grow: { hp: 21, atk: 3.85, def: 0.18 },
      skills: [
        { id: 'p1', name: '圣光', cd: 5, cost: 25, mult: 2.4, hits: 1, healPct: 6, unlock: 1, desc: '240%+小回复' },
        { id: 'p2', name: '治愈', cd: 12, cost: 45, mult: 0, hits: 0, healPct: 38, unlock: 3, desc: '回复38%生命' },
        { id: 'p3', name: '审判', cd: 14, cost: 55, mult: 1.9, hits: 2, healPct: 10, unlock: 5, desc: '190%×2+回复' },
        { id: 'p4', name: '神圣鲸歌', cd: 38, cost: 90, mult: 3.5, hits: 2, healPct: 55, unlock: 20, ult: true, desc: '大招 350%×2+大回复' }
      ],
      adv: [
        { id: 'p-a', name: '圣光祭司', desc: '治疗效果+60%，生命+15%，防御+15%',
          mods: { healPct: 60, hpPct: 15, defPct: 15 } },
        { id: 'p-b', name: '审判祭司', desc: '技能伤害+20%，反伤20%，暴击+8%',
          mods: { skillPct: 20, reflectPct: 20, crit: 8 } }
      ]
    }
  };

  // 6 区域 × 10 关。素材复用 8 种怪物精灵，靠滤镜与名字区分区域。
  JY.ZONES = [
    { name: '浅滩', filter: '', setName: '潮汐', boss: { name: '浅滩巨钳蟹', sprite: 'mon-crab' }, monsters: [
      { name: '礁石蟹', sprite: 'mon-crab' }, { name: '浪花水母', sprite: 'mon-jelly' },
      { name: '刺豚', sprite: 'mon-puffer' }, { name: '礁鲨', sprite: 'mon-shark' } ],
      story: ['鲸语——巨鲸与大海对话的歌——在一夜之间失落了，潮汐变得狂暴。',
        '鲸鱼娘睁开眼睛，浅滩的海怪全都红了眼。她握紧武器：先把浅滩夺回来。'],
      bossStory: ['巨钳蟹堵在浅滩出口，钳子里夹着一枚发光的碎片。',
        '那是鲸语的碎片！打败它，夺回第一块碎片。'] },
    { name: '珊瑚林', filter: 'hue-rotate(-38deg) saturate(1.25)', setName: '珊瑚', boss: { name: '章鱼女王', sprite: 'mon-octopus' }, monsters: [
      { name: '珊瑚鱿', sprite: 'mon-squid' }, { name: '毒水母', sprite: 'mon-jelly' },
      { name: '珊瑚龟', sprite: 'mon-turtle' }, { name: '礁鲨', sprite: 'mon-shark' } ],
      story: ['珊瑚林深处传来女王的笑声，她扣押了第二枚鲸语碎片。',
        '毒水母的触须在暗处摇曳，鲸鱼娘深吸一口气，游了进去。'],
      bossStory: ['章鱼女王戴着王冠，八条腕足卷着碎片与财宝。',
        '「想要鲸语？先问问我的腕足答不答应！」'] },
    { name: '沉船墓场', filter: 'sepia(.55) hue-rotate(-18deg) brightness(.82)', setName: '沉船', boss: { name: '沉船船长·骸骨鲨', sprite: 'mon-shark' }, monsters: [
      { name: '沉船蟹', sprite: 'mon-crab' }, { name: '幽灵水母', sprite: 'mon-jelly' },
      { name: '宝箱刺豚', sprite: 'mon-puffer' }, { name: '骸骨鲨', sprite: 'mon-shark' } ],
      story: ['无数沉船躺在海底，宝藏与诅咒一起沉睡。',
        '碎片的光在船舱深处闪烁，亡者的低语在耳边徘徊。'],
      bossStory: ['骸骨鲨从旗舰残骸中冲出，肋骨间卡着第三枚碎片。',
        '船长的诅咒：夺宝者，永沉海底！'] },
    { name: '深渊', filter: 'brightness(.52) hue-rotate(28deg) saturate(1.1)', setName: '深渊', boss: { name: '深渊灯笼王', sprite: 'mon-angler' }, monsters: [
      { name: '灯笼鱼', sprite: 'mon-angler' }, { name: '深海鱿', sprite: 'mon-squid' },
      { name: '暗流鲨', sprite: 'mon-shark' }, { name: '骨甲龟', sprite: 'mon-turtle' } ],
      story: ['光在这里被黑暗吞没，只剩灯笼鱼的诱饵在闪烁。',
        '第四枚碎片的光，是深渊里唯一不属于猎食者的光。'],
      bossStory: ['深渊灯笼王的巨口张开，碎片就挂在它的灯笼上。',
        '黑暗中，只有一战能夺回光明。'] },
    { name: '熔岩海沟', filter: 'hue-rotate(-62deg) saturate(1.5) brightness(.9)', setName: '熔核', boss: { name: '熔核章鱼', sprite: 'mon-octopus' }, monsters: [
      { name: '熔岩蟹', sprite: 'mon-crab' }, { name: '火水母', sprite: 'mon-jelly' },
      { name: '熔核刺豚', sprite: 'mon-puffer' }, { name: '熔岩鲨', sprite: 'mon-shark' } ],
      story: ['海沟正在喷发，熔岩与海水相撞，蒸汽冲天。',
        '第五枚碎片被熔核章鱼吞进了滚烫的巢穴。'],
      bossStory: ['熔核章鱼浑身流淌着熔岩，碎片在它头顶发光。',
        '海水在沸腾——速战速决！'] },
    { name: '鲸落圣殿', filter: 'brightness(1.12) hue-rotate(18deg) saturate(.85)', setName: '鲸落', boss: { name: '鲸落守望者', sprite: 'mon-turtle' }, monsters: [
      { name: '圣殿龟', sprite: 'mon-turtle' }, { name: '星辉水母', sprite: 'mon-jelly' },
      { name: '圣鱿', sprite: 'mon-squid' }, { name: '守殿鲨', sprite: 'mon-shark' } ],
      story: ['巨鲸的骸骨化作圣殿，最后一枚碎片供奉在鲸骨之心。',
        '守望者不会轻易交出碎片——它要确认来者配得上鲸语。'],
      bossStory: ['鲸落守望者缓缓睁眼，整座圣殿都在震动。',
        '「集齐碎片者，证明你听得懂大海的歌。」'] }
  ];
  JY.STAGES_PER_ZONE = 10;
  JY.ENDING = ['六枚碎片合而为一，鲸语重新在海底响起，潮汐恢复了温柔。',
    '海怪们眼中的红光散去，巨鲸的歌声传遍每一个角落。',
    '鲸鱼娘笑了：这首歌，以后由我来唱。（无尽深渊已解锁，继续挑战更高层！）'];

  // 区域套装：2 件 / 4 件加成（百分比随区域递增）
  JY.SETS = JY.ZONES.map(function (z, i) {
    return {
      name: z.setName + '套装',
      two: { atkPct: 6 + i * 2, hpPct: 6 + i * 2 },
      four: { atkPct: 10 + i * 3, hpPct: 8 + i * 2, crit: 4 + i, critDmg: 12 + i * 4 },
      desc2: '攻击/生命+' + (6 + i * 2) + '%',
      desc4: '攻击+' + (10 + i * 3) + '% 生命+' + (8 + i * 2) + '% 暴击+' + (4 + i) + '% 暴伤+' + (12 + i * 4) + '%'
    };
  });

  // 天赋：8 个 × 5 级，每级 1 点（升级获得）
  JY.TALENTS = [
    { id: 'atk', name: '力量', desc: '攻击+2%/级', mods: { atkPct: 2 } },
    { id: 'hp', name: '体魄', desc: '生命+2%/级', mods: { hpPct: 2 } },
    { id: 'def', name: '坚韧', desc: '防御+5%/级', mods: { defPct: 5 } },
    { id: 'crit', name: '锐眼', desc: '暴击+0.8%/级', mods: { crit: 0.8 } },
    { id: 'critDmg', name: '狂怒', desc: '暴伤+4%/级', mods: { critDmg: 4 } },
    { id: 'lifesteal', name: '嗜血', desc: '吸血+0.6%/级', mods: { lifesteal: 0.6 } },
    { id: 'dodge', name: '灵巧', desc: '闪避+0.6%/级', mods: { dodge: 0.6 } },
    { id: 'greed', name: '贪婪', desc: '经验/金币+3%/级', mods: { expGoldPct: 3 } }
  ];

  // 怪物词缀（精英/Boss 随机）
  JY.MON_AFFIXES = {
    poison: { name: '剧毒', desc: '攻击附带持续毒伤' },
    frenzy: { name: '狂暴', desc: '攻速+40%' },
    shell: { name: '坚壳', desc: '受到伤害-35%' },
    vampire: { name: '吸血', desc: '攻击回复自身生命' }
  };

  JY.SLOTS = {
    weapon: { name: '武器', main: 'atk', names: ['潮汐刃', '鲸骨剑', '珊瑚杖', '浪纹弓', '深海锤'] },
    helm: { name: '头盔', main: 'hp', names: ['贝壳盔', '鲸须冠', '礁石帽', '珍珠环'] },
    armor: { name: '铠甲', main: 'def', names: ['鳞甲', '鲸皮甲', '珊瑚铠', '浪纹袍'] },
    boots: { name: '鞋子', main: 'dodge', names: ['踏浪靴', '礁行鞋', '流沙履'] },
    charm: { name: '饰品', main: 'crit', names: ['鲸语坠', '珍珠链', '潮汐戒', '深海瞳'] }
  };

  JY.RARITIES = [
    { name: '普通', color: '#9aa3ad', mult: 1.0, affixes: 0, weight: 42, stones: 1 },
    { name: '优秀', color: '#4caf6d', mult: 1.28, affixes: 1, weight: 31, stones: 1 },
    { name: '稀有', color: '#3f8fd2', mult: 1.55, affixes: 2, weight: 17, stones: 2 },
    { name: '史诗', color: '#9b59d0', mult: 1.95, affixes: 3, weight: 6, stones: 4 },
    { name: '传说', color: '#e8912d', mult: 2.45, affixes: 4, weight: 1.6, stones: 8 }
  ];

  JY.AFFIXES = [
    { key: 'atk', name: '攻击', min: 2, max: 6, perLv: 0.8 },
    { key: 'hp', name: '生命', min: 15, max: 40, perLv: 5 },
    { key: 'def', name: '防御', min: 0.4, max: 1.2, perLv: 0.03 },
    { key: 'crit', name: '暴击%', min: 2, max: 6, perLv: 0.12 },
    { key: 'critDmg', name: '暴伤%', min: 6, max: 16, perLv: 0.6 },
    { key: 'lifesteal', name: '吸血%', min: 2, max: 5, perLv: 0.1 },
    { key: 'dodge', name: '闪避%', min: 2, max: 5, perLv: 0.1 },
    { key: 'spd', name: '攻速', min: 0.03, max: 0.09, perLv: 0.003 }
  ];

  // 成就 20 个：metric 对应 Engine.achievementValue
  JY.ACHIEVEMENTS = [
    { id: 'k100', name: '初露锋芒', desc: '击杀 100 只海怪', metric: 'kills', need: 100, gold: 300, stones: 5 },
    { id: 'k1000', name: '海怪猎手', desc: '击杀 1000 只海怪', metric: 'kills', need: 1000, gold: 3000, stones: 30 },
    { id: 'k5000', name: '深海传说', desc: '击杀 5000 只海怪', metric: 'kills', need: 5000, gold: 20000, stones: 120 },
    { id: 's10', name: '浅滩守护者', desc: '通关第 10 关', metric: 'stage', need: 11, gold: 500, stones: 8 },
    { id: 's20', name: '珊瑚征服者', desc: '通关第 20 关', metric: 'stage', need: 21, gold: 1500, stones: 8 },
    { id: 's30', name: '沉船探宝者', desc: '通关第 30 关', metric: 'stage', need: 31, gold: 4000, stones: 40 },
    { id: 's40', name: '深渊行者', desc: '通关第 40 关', metric: 'stage', need: 41, gold: 9000, stones: 70 },
    { id: 's50', name: '熔核勇士', desc: '通关第 50 关', metric: 'stage', need: 51, gold: 18000, stones: 110 },
    { id: 's60', name: '鲸语归还者', desc: '通关第 60 关', metric: 'cleared', need: 1, gold: 40000, stones: 200 },
    { id: 'l10', name: '小有所成', desc: '达到 10 级', metric: 'lv', need: 10, gold: 400, stones: 5 },
    { id: 'l25', name: '独当一面', desc: '达到 25 级', metric: 'lv', need: 25, gold: 3000, stones: 30 },
    { id: 'l40', name: '深海强者', desc: '达到 40 级', metric: 'lv', need: 40, gold: 12000, stones: 80 },
    { id: 'l50', name: '满级鲸鱼娘', desc: '达到 50 级', metric: 'lv', need: 50, gold: 30000, stones: 150 },
    { id: 'e5', name: '强化新手', desc: '任意装备强化到 +5', metric: 'maxEnh', need: 5, gold: 500, stones: 10 },
    { id: 'e10', name: '强化大师', desc: '任意装备强化到 +10', metric: 'maxEnh', need: 10, gold: 5000, stones: 50 },
    { id: 'e15', name: '神兵天成', desc: '任意装备强化到 +15', metric: 'maxEnh', need: 15, gold: 25000, stones: 150 },
    { id: 'leg1', name: '传说降临', desc: '获得 1 件传说装备', metric: 'legendaries', need: 1, gold: 2000, stones: 25 },
    { id: 'dec50', name: '分解达人', desc: '分解 50 件装备', metric: 'decomposed', need: 50, gold: 1000, stones: 8 },
    { id: 'adv1', name: '转职新生', desc: '完成转职', metric: 'adv', need: 1, gold: 1500, stones: 15 },
    { id: 'end75', name: '无尽探索者', desc: '无尽深渊到达 75 层', metric: 'endless', need: 75, gold: 30000, stones: 150 }
  ];


  // 深海奇遇：每约 12 杀触发一次选择事件，给放置战斗加决策与惊喜。
  // 效果结算在 Engine.applyEvent，奖励/花费随关卡缩放。
  JY.EVENTS = [
    { id: 'chest', name: '沉船宝箱', lines: ['礁石后藏着一只锈迹斑斑的宝箱，缝里透出微光。', '开箱可能大赚，也可能触发机关。'] },
    { id: 'whale', name: '受伤的小鲸', lines: ['一只小鲸被渔网缠住，正可怜巴巴地看着你。', '帮它脱困，鲸群会记住这份恩情。'] },
    { id: 'altar', name: '潮汐祭坛', lines: ['古老的祭坛在潮汐中低鸣，献上金币可换取潮汐祝福。'] },
    { id: 'merchant', name: '流浪商人', lines: ['背着大包袱的海龟商人游了过来：「好货，便宜卖！」'] },
    { id: 'vortex', name: '幸运漩涡', lines: ['一个闪着金光的小漩涡在前方旋转，传说跳进去能捞到宝藏。', '也可能被甩得晕头转向。'] }
  ];

  JY.STAT_NAMES = {
    hp: '生命', atk: '攻击', def: '防御', crit: '暴击%', critDmg: '暴伤%',
    spd: '攻速', lifesteal: '吸血%', dodge: '闪避%'
  };
})(typeof window !== 'undefined' ? window : globalThis);
