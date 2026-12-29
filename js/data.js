// 鲸语 (jingyu) — 游戏数据表。扩内容只改这里，不动引擎。
(function (g) {
  'use strict';
  var JY = g.JY = g.JY || {};

  // 数值旋钮（tools/sim.mjs 模拟调校：2 倍速约 6~9 小时通关 60 关）
  // 版本号与资料片名：每次发版与 module/module.json 同步更新，界面顶栏显示
  JY.VERSION = '2.4.1';
  JY.EDITION = '每周悬赏';
  JY.BALANCE = {
    monHpBase: 60, monHpPerStage: 104, monHpPow: 1.35, monHpGrowth: 1.055,
    monAtkBase: 6, monAtkPerStage: 5.0, monAtkPow: 1.2, monAtkGrowth: 1.040,
    eliteHp: 2.0, eliteAtk: 1.12, bossHp: 3.0, bossAtk: 1.22,
    expBase: 1.3, expGrowth: 1.035, expPerStage: 0.46,
    goldBase: 6, goldGrowth: 1.045, goldPerStage: 2.2,
    lootBase: 0.18, lootPerStage: 0.005, lootMax: 0.50, lootPity: 6,
    gearGrowth: 1.038, enhPerLv: 0.07, maxLv: 100, maxStage: 60, bagCap: 40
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
        { id: 'w4', name: '鲸吞天地', cd: 34, cost: 85, mult: 6.2, hits: 1, shieldPct: 30, unlock: 20, ult: true, desc: '大招 620%+护盾' },
        { id: 'w5', name: '龙王怒', cd: 18, cost: 55, mult: 3.4, hits: 2, unlock: 55, desc: '神魔技 340%×2' }
      ],
      adv: [
        { id: 'w-a', name: '狂鲸战神', desc: '吸血+8%，攻速+12%，攻击+10%',
          mods: { lifesteal: 8, spdPct: 12, atkPct: 10 } },
        { id: 'w-b', name: '深海壁垒', desc: '防御+35%，生命+18%，护盾效果+60%',
          mods: { defPct: 35, hpPct: 18, shieldPct: 60 } }
      ],
      adv2: [
        { id: 'w2-a', name: '东海战龙', desc: '攻击+25%，吸血+10%，暴伤+40%', mods: { atkPct: 25, lifesteal: 10, critDmg: 40 } },
        { id: 'w2-b', name: '玄武真身', desc: '生命+35%，防御+50%，反伤25%', mods: { hpPct: 35, defPct: 50, reflectPct: 25 } }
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
        { id: 'm4', name: '终焉陨星', cd: 36, cost: 90, mult: 4.6, hits: 2, stun: 2, unlock: 20, ult: true, desc: '大招 460%×2+冰冻' },
        { id: 'm5', name: '烛龙之瞳', cd: 18, cost: 55, mult: 2.6, hits: 3, stun: 1, unlock: 55, desc: '神魔技 260%×3+眩晕' }
      ],
      adv: [
        { id: 'm-a', name: '烈焰鲸巫', desc: '技能伤害+22%，暴击+10%，暴伤+30%',
          mods: { skillPct: 22, crit: 10, critDmg: 30 } },
        { id: 'm-b', name: '极寒鲸巫', desc: '冰冻延长+1.5秒，生命+15%，闪避+6%',
          mods: { stunBonus: 1.5, hpPct: 15, dodge: 6 } }
      ],
      adv2: [
        { id: 'm2-a', name: '烛龙法神', desc: '技能伤害+35%，暴击+15%，暴伤+50%', mods: { skillPct: 35, crit: 15, critDmg: 50 } },
        { id: 'm2-b', name: '凤凰涅槃', desc: '生命+30%，闪避+10%，技能伤害+15%', mods: { hpPct: 30, dodge: 10, skillPct: 15 } }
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
        { id: 'a4', name: '万箭鲸潮', cd: 32, cost: 85, mult: 2.3, hits: 6, critBonus: 25, unlock: 20, ult: true, desc: '大招 230%×6' },
        { id: 'a5', name: '鲲鹏展翅', cd: 16, cost: 50, mult: 1.6, hits: 5, critBonus: 20, unlock: 55, desc: '神魔技 160%×5' }
      ],
      adv: [
        { id: 'a-a', name: '疾风猎手', desc: '攻速+20%，攻击+8%，闪避+5%',
          mods: { spdPct: 20, atkPct: 8, dodge: 5 } },
        { id: 'a-b', name: '狙击鲸手', desc: '暴击+15%，暴伤+45%，技能伤害+10%',
          mods: { crit: 15, critDmg: 45, skillPct: 10 } }
      ],
      adv2: [
        { id: 'a2-a', name: '鲲鹏射手', desc: '攻速+30%，攻击+15%，闪避+8%', mods: { spdPct: 30, atkPct: 15, dodge: 8 } },
        { id: 'a2-b', name: '九尾神射', desc: '暴击+20%，暴伤+70%，技能伤害+15%', mods: { crit: 20, critDmg: 70, skillPct: 15 } }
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
        { id: 'p4', name: '神圣鲸歌', cd: 38, cost: 90, mult: 3.5, hits: 2, healPct: 55, unlock: 20, ult: true, desc: '大招 350%×2+大回复' },
        { id: 'p5', name: '麒麟赐福', cd: 18, cost: 55, mult: 2.8, hits: 2, healPct: 25, unlock: 55, desc: '神魔技 280%×2+回复' }
      ],
      adv: [
        { id: 'p-a', name: '圣光祭司', desc: '治疗效果+60%，生命+15%，防御+15%',
          mods: { healPct: 60, hpPct: 15, defPct: 15 } },
        { id: 'p-b', name: '审判祭司', desc: '技能伤害+20%，反伤20%，暴击+8%',
          mods: { skillPct: 20, reflectPct: 20, crit: 8 } }
      ],
      adv2: [
        { id: 'p2-a', name: '麒麟圣者', desc: '治疗+80%，生命+30%，防御+25%', mods: { healPct: 80, hpPct: 30, defPct: 25 } },
        { id: 'p2-b', name: '龙宫祭司', desc: '技能伤害+30%，吸血+12%，暴击+12%', mods: { skillPct: 30, lifesteal: 12, crit: 12 } }
      ]
    }
  };


  // 海洋生物图鉴：48 种真实物种 + 8 种山海经神兽（sprite -> 名称/科普），打过即解锁
  JY.SPECIES = {
    'mon-crab': ['螃蟹', '十足目甲壳动物，横着走路，钳子能夹碎贝壳。'],
    'mon-jelly': ['水母', '身体 95% 是水，没有大脑和心脏，靠触手毒刺捕食。'],
    'mon-puffer': ['河豚', '受惊时吸水膨胀成刺球，体内含剧毒河豚毒素。'],
    'mon-shark': ['鲨鱼', '软骨鱼类，牙齿一生不断更换，嗅觉极其灵敏。'],
    'mon-squid': ['鱿鱼', '十条腕足，会喷墨逃跑，眼睛结构与人类惊人相似。'],
    'mon-turtle': ['海龟', '在地球上生活了上亿年，雌龟会回到出生地沙滩产卵。'],
    'mon-angler': ['鮟鱇鱼', '深海鱼，头顶的发光诱饵用来吸引猎物自投罗网。'],
    'mon-octopus': ['章鱼', '有三个心脏、蓝色血液，智商高，会开瓶盖和伪装。'],
    'mon-eel': ['电鳗', '能放出最高约 860 伏电压，足以电晕一匹马。'],
    'mon-seahorse': ['海马', '雄性海马负责怀孕生子，尾巴能卷住海草固定身体。'],
    'mon-lobster': ['龙虾', '寿命可达上百年，靠触须和腿上的味觉感受器找食物。'],
    'mon-starfish': ['海星', '没有大脑，断掉的腕足能再生，靠管足缓慢爬行。'],
    'mon-manta': ['蝠鲼', '翼展可达 7 米，性情温顺，以浮游生物为食。'],
    'mon-urchin': ['海胆', '浑身长刺保护自己，口器在身体下方，叫亚里士多德提灯。'],
    'mon-swordfish': ['剑鱼', '上颌如长剑，游泳速度可达每小时 100 公里。'],
    'mon-hermit': ['寄居蟹', '腹部柔软，要借住空贝壳，换壳是它一生大事。'],
    'mon-seasnake': ['海蛇', '用肺呼吸却能在水下憋气数小时，毒性比陆地蛇更强。'],
    'mon-clam': ['砗磲贝', '最大的双壳贝类可达 1 米多，体内能孕育珍珠。'],
    'mon-anemone': ['海葵', '看似花朵其实是动物，触手有毒刺，与小丑鱼共生。'],
    'mon-orca': ['虎鲸', '海豚科最大成员，智商高，家族群居，是海洋顶级猎手。'],
    'mon-mantis': ['螳螂虾', '出拳速度如子弹，能击碎贝壳和水族箱玻璃。'],
    'mon-stonefish': ['石头鱼', '伪装成礁石，背鳍毒刺是世界上最毒的鱼毒之一。'],
    'mon-hatchet': ['斧头鱼', '深海鱼，腹部的发光器用来消除影子、躲避天敌。'],
    'mon-vampire': ['吸血乌贼', '名字吓人，其实吃海洋雪，眼睛在深海中发蓝光。'],
    'mon-dolphin': ['海豚', '用回声定位探路，睡觉时大脑一半休息一半清醒。'],
    'mon-narwhal': ['独角鲸', '长牙其实是螺旋状的犬齿，可长达 3 米。'],
    'mon-bluewhale': ['蓝鲸', '地球史上最大动物，心脏有一辆小汽车那么大。'],
    'mon-spermwhale': ['抹香鲸', '潜水可达 2000 米深，与巨型乌贼在深海搏斗。'],
    'mon-whaleshark': ['鲸鲨', '最大的鱼，性情温顺，张大嘴过滤浮游生物。'],
    'mon-greatwhite': ['大白鲨', '顶级猎手，跃出水面捕食海豹的画面十分震撼。'],
    'mon-hammerhead': ['锤头鲨', '锤形头让眼睛视野更广，还能感应猎物的电场。'],
    'mon-giantsquid': ['巨型乌贼', '深海巨兽，眼睛直径可达 30 厘米，是已知最大。'],
    'mon-clownfish': ['小丑鱼', '与海葵共生，群体里最大的那条会变成雌性。'],
    'mon-tang': ['蓝倒吊', '尾柄有锋利的棘刺，受惊时会竖起来自卫。'],
    'mon-sunfish': ['翻车鱼', '最重的硬骨鱼，常侧躺在海面晒太阳。'],
    'mon-oarfish': ['皇带鱼', '最长的硬骨鱼可达 11 米，古人以为它是海龙。'],
    'mon-flyingfish': ['飞鱼', '用大胸鳍滑翔出水面，能飞数百米躲避天敌。'],
    'mon-tuna': ['金枪鱼', '一生不停游泳，速度极快，体温高于海水。'],
    'mon-moray': ['裸胸鳝', '躲在礁洞里，喉咙里还有第二副咽颌帮忙吞食。'],
    'mon-nautilus': ['鹦鹉螺', '活化石，螺旋壳内有许多气室调节浮力。'],
    'mon-kingcrab': ['帝王蟹', '其实不是真螃蟹，只有六条步足，栖息在冷水海底。'],
    'mon-horseshoe': ['鲎', '4 亿年前的活化石，蓝色血液能检测细菌毒素。'],
    'mon-seacucumber': ['海参', '受惊时会吐出内脏迷惑天敌，之后还能再生。'],
    'mon-moonjelly': ['海月水母', '伞盖上有四个马蹄形生殖腺，毒性很弱。'],
    'mon-manowar': ['僧帽水母', '其实是许多个体的群落，触手可长达 10 米。'],
    'mon-seaangel': ['裸海蝶', '海天使，半透明的小海螺，靠翅膀在水中飞翔。'],
    'mon-isopod': ['巨型等足虫', '深海大号潮虫，可长到 50 厘米，能几年不吃东西。'],
    'mon-ammonite': ['菊石', '已灭绝的头足类，螺旋壳化石是古海洋的见证。'],
    'mon-dragonking': ['东海龙王·敖广', '四海龙王之首，司掌东海风雨，龙宫之主。'],
    'mon-ninefox': ['九尾狐', '《山海经》青丘之兽，九尾，食之不蛊。'],
    'mon-qilin': ['麒麟', '仁兽，出现预示祥瑞，蹄不践生草。'],
    'mon-phoenix': ['凤凰', '百鸟之王，非梧桐不栖，非练实不食。'],
    'mon-xuanwu': ['玄武', '北方之神，龟蛇合体，司掌水与长生。'],
    'mon-kunpeng': ['鲲鹏', '北冥有鱼其名为鲲，化而为鸟其名为鹏，扶摇九万里。'],
    'mon-taotie': ['饕餮', '《山海经》贪食之兽，有首无身，好吃好喝。'],
    'mon-zhulong': ['烛龙', '睁眼为昼闭眼为夜，吹气为冬呼气为夏。']
  };

  // 6 区域 × 10 关，每区 8 种怪物（48 种物种图鉴），无尽深渊抽全图鉴。
  JY.ZONES = [
    { name: '浅滩', filter: '', setName: '潮汐', boss: { name: '浅滩帝王蟹', sprite: 'mon-kingcrab' }, monsters: [
      { name: '礁石蟹', sprite: 'mon-crab' }, { name: '浪花水母', sprite: 'mon-jelly' }, { name: '刺豚', sprite: 'mon-puffer' }, { name: '寄居蟹', sprite: 'mon-hermit' },
      { name: '海星', sprite: 'mon-starfish' }, { name: '小丑鱼', sprite: 'mon-clownfish' }, { name: '蓝倒吊', sprite: 'mon-tang' }, { name: '飞鱼', sprite: 'mon-flyingfish' } ],
      story: ['鲸语——巨鲸与大海对话的歌——在一夜之间失落了，潮汐变得狂暴。',
        '鲸鱼娘睁开眼睛，浅滩的海怪全都红了眼。她握紧武器：先把浅滩夺回来。'],
      bossStory: ['帝王蟹堵在浅滩出口，巨钳里夹着一枚发光的碎片。',
        '那是鲸语的碎片！打败它，夺回第一块碎片。'] },
    { name: '珊瑚林', filter: 'hue-rotate(-38deg) saturate(1.25)', setName: '珊瑚', boss: { name: '章鱼女王', sprite: 'mon-octopus' }, monsters: [
      { name: '珊瑚鱿', sprite: 'mon-squid' }, { name: '毒水母', sprite: 'mon-jelly' }, { name: '珊瑚龟', sprite: 'mon-turtle' }, { name: '海葵', sprite: 'mon-anemone' },
      { name: '珍珠贝', sprite: 'mon-clam' }, { name: '海马骑士', sprite: 'mon-seahorse' }, { name: '海蛇', sprite: 'mon-seasnake' }, { name: '海月水母', sprite: 'mon-moonjelly' } ],
      story: ['珊瑚林深处传来女王的笑声，她扣押了第二枚鲸语碎片。',
        '毒水母的触须在暗处摇曳，鲸鱼娘深吸一口气，游了进去。'],
      bossStory: ['章鱼女王戴着王冠，八条腕足卷着碎片与财宝。',
        '「想要鲸语？先问问我的腕足答不答应！」'] },
    { name: '沉船墓场', filter: 'sepia(.55) hue-rotate(-18deg) brightness(.82)', setName: '沉船', boss: { name: '沉船船长·大白鲨', sprite: 'mon-greatwhite' }, monsters: [
      { name: '沉船海参', sprite: 'mon-seacucumber' }, { name: '裸海蝶', sprite: 'mon-seaangel' }, { name: '沉船翻车鱼', sprite: 'mon-sunfish' }, { name: '骸骨鲨', sprite: 'mon-shark' },
      { name: '石头鱼', sprite: 'mon-stonefish' }, { name: '沉船鹦鹉螺', sprite: 'mon-nautilus' }, { name: '鲎', sprite: 'mon-horseshoe' }, { name: '菊石', sprite: 'mon-ammonite' } ],
      story: ['无数沉船躺在海底，宝藏与诅咒一起沉睡。',
        '碎片的光在船舱深处闪烁，亡者的低语在耳边徘徊。'],
      bossStory: ['大白鲨从旗舰残骸中冲出，齿间卡着第三枚碎片。',
        '船长的诅咒：夺宝者，永沉海底！'] },
    { name: '深渊', filter: 'brightness(.52) hue-rotate(28deg) saturate(1.1)', setName: '深渊', boss: { name: '深渊灯笼王', sprite: 'mon-angler' }, monsters: [
      { name: '灯笼鱼', sprite: 'mon-angler' }, { name: '深海鱿', sprite: 'mon-squid' }, { name: '深渊皇带鱼', sprite: 'mon-oarfish' }, { name: '深渊抹香鲸', sprite: 'mon-spermwhale' },
      { name: '斧头鱼', sprite: 'mon-hatchet' }, { name: '吸血乌贼', sprite: 'mon-vampire' }, { name: '巨型等足虫', sprite: 'mon-isopod' }, { name: '巨型乌贼', sprite: 'mon-giantsquid' } ],
      story: ['光在这里被黑暗吞没，只剩灯笼鱼的诱饵在闪烁。',
        '第四枚碎片的光，是深渊里唯一不属于猎食者的光。'],
      bossStory: ['深渊灯笼王的巨口张开，碎片就挂在它的灯笼上。',
        '黑暗中，只有一战能夺回光明。'] },
    { name: '熔岩海沟', filter: 'hue-rotate(-62deg) saturate(1.5) brightness(.9)', setName: '熔核', boss: { name: '熔核螳螂虾', sprite: 'mon-mantis' }, monsters: [
      { name: '熔岩锤头鲨', sprite: 'mon-hammerhead' }, { name: '火水母', sprite: 'mon-jelly' }, { name: '熔核刺豚', sprite: 'mon-puffer' }, { name: '熔岩龙虾', sprite: 'mon-lobster' },
      { name: '海胆', sprite: 'mon-urchin' }, { name: '电鳗', sprite: 'mon-eel' }, { name: '裸胸鳝', sprite: 'mon-moray' }, { name: '僧帽水母', sprite: 'mon-manowar' } ],
      story: ['海沟正在喷发，熔岩与海水相撞，蒸汽冲天。',
        '第五枚碎片被熔核螳螂虾拖进了滚烫的巢穴。'],
      bossStory: ['熔核螳螂虾的铁拳裹着熔岩，碎片在它头顶发光。',
        '海水在沸腾——速战速决！'] },
    { name: '鲸落圣殿', filter: 'brightness(1.12) hue-rotate(18deg) saturate(.85)', setName: '鲸落', boss: { name: '虎鲸守望者', sprite: 'mon-orca' }, monsters: [
      { name: '圣殿龟', sprite: 'mon-turtle' }, { name: '星辉水母', sprite: 'mon-jelly' }, { name: '圣殿独角鲸', sprite: 'mon-narwhal' }, { name: '守殿鲨', sprite: 'mon-shark' },
      { name: '蝠鲼', sprite: 'mon-manta' }, { name: '剑鱼', sprite: 'mon-swordfish' }, { name: '金枪鱼', sprite: 'mon-tuna' }, { name: '海豚', sprite: 'mon-dolphin' } ],
      story: ['巨鲸的骸骨化作圣殿，最后一枚碎片供奉在鲸骨之心。',
        '守望者不会轻易交出碎片——它要确认来者配得上鲸语。'],
      bossStory: ['虎鲸守望者缓缓睁眼，整座圣殿都在震动。',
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
    { name: '传说', color: '#e8912d', mult: 2.45, affixes: 4, weight: 1.6, stones: 8 },
    { name: '神器', color: '#ff4757', mult: 3.2, affixes: 4, weight: 0, stones: 20 }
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

  // 成就 23 个：metric 对应 Engine.achievementValue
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
    { id: 'end75', name: '无尽探索者', desc: '无尽深渊到达 75 层', metric: 'endless', need: 75, gold: 30000, stones: 150 },
    { id: 'dex12', name: '海洋观察员', desc: '图鉴解锁 12 种生物', metric: 'dex', need: 12, gold: 2000, stones: 30 },
    { id: 'dex24', name: '海洋博物家', desc: '图鉴解锁 24 种生物', metric: 'dex', need: 24, gold: 8000, stones: 80 },
    { id: 'dex48', name: '深海全知者', desc: '图鉴集齐 48 种生物', metric: 'dex', need: 48, gold: 50000, stones: 300 },
    { id: 'dex56', name: '山海全知者', desc: '图鉴集齐 56 种（含神兽）', metric: 'dex', need: 56, gold: 120000, stones: 600 },
    { id: 'dragon1', name: '龙宫初探', desc: '通关龙宫副本 1 次', metric: 'dungeon', need: 1, gold: 20000, stones: 100 },
    { id: 'needle', name: '定海神针', desc: '完成奇遇任务链并通过定海神针试炼', metric: 'needle', need: 1, gold: 80000, stones: 400 },
    { id: 'l65', name: '神魔之境', desc: '达到 65 级', metric: 'lv', need: 65, gold: 60000, stones: 300 },
    { id: 'l80', name: '鲸语之神', desc: '达到 80 级满级', metric: 'lv', need: 80, gold: 200000, stones: 1000 },
    { id: 'adv2', name: '二次转职', desc: '完成 50 级二次转职', metric: 'adv2', need: 1, gold: 40000, stones: 200 },
    { id: 'dungeon10', name: '龙宫常客', desc: '通关龙宫副本 10 次', metric: 'dungeon', need: 10, gold: 60000, stones: 300 },
    { id: 'dungeon30', name: '龙宫之主', desc: '通关龙宫副本 30 次', metric: 'dungeon', need: 30, gold: 150000, stones: 800 },
    { id: 'rift5', name: '裂缝行者', desc: '通关异次元裂缝 5 次', metric: 'rift', need: 5, gold: 40000, stones: 200 },
    { id: 'rift20', name: '次元征服者', desc: '通关异次元裂缝 20 次', metric: 'rift', need: 20, gold: 120000, stones: 600 },
    { id: 'dex2full', name: '数码全知者', desc: '集齐 8 种数码图鉴', metric: 'dex2', need: 8, gold: 80000, stones: 400 },
    { id: 'dex3full', name: '神话龙收藏家', desc: '集齐 8 条神话龙图鉴', metric: 'dex3', need: 8, gold: 150000, stones: 800 },
    { id: 'kings', name: '四海龙王', desc: '点亮四海龙王图鉴（敖广/敖钦/敖闰/敖顺）', metric: 'kings', need: 4, gold: 100000, stones: 500 },
    { id: 'artifact1', name: '专武认主', desc: '获得职业专武', metric: 'artifact', need: 1, gold: 60000, stones: 300 },
    { id: 'golden10', name: '黄金猎手', desc: '击败 10 只黄金怪', metric: 'golden', need: 10, gold: 30000, stones: 150 },
    { id: 'golden50', name: '点金之手', desc: '击败 50 只黄金怪', metric: 'golden', need: 50, gold: 100000, stones: 500 },
    { id: 'awaken', name: '伙伴觉醒', desc: '任意伙伴升到 10 级觉醒', metric: 'awaken', need: 1, gold: 40000, stones: 200 },
    { id: 'signin7', name: '七日之约', desc: '连续签到 7 天', metric: 'signin', need: 7, gold: 30000, stones: 150 },
    { id: 'end100', name: '深渊百层', desc: '无尽深渊到达 100 层', metric: 'endless', need: 100, gold: 100000, stones: 500 },
    { id: 'petstar3', name: '三星伙伴', desc: '任意伙伴升到 3 星', metric: 'petStar', need: 3, gold: 60000, stones: 300 },
    { id: 'petstar5', name: '五星传说伙伴', desc: '任意伙伴升到 5 星', metric: 'petStar', need: 5, gold: 200000, stones: 1000 },
    { id: 'skin4', name: '霓裳收藏家', desc: '收集 4 套鲸鱼娘皮肤', metric: 'skins', need: 4, gold: 60000, stones: 300 },
    { id: 'skin8', name: '衣橱全满', desc: '集齐 8 套鲸鱼娘皮肤', metric: 'skins', need: 8, gold: 200000, stones: 1000 },
    { id: 'orbs', name: '五行齐聚', desc: '集齐金木水火土五颗龙珠', metric: 'orbs', need: 5, gold: 100000, stones: 500 },
    { id: 'ng1', name: '通天之路', desc: '击败通天神龟进入二周目瑶池仙宫', metric: 'ng', need: 1, gold: 200000, stones: 1000 },
    { id: 'ng30', name: '瑶池行者', desc: '二周目到达 30 关', metric: 'ngStage', need: 30, gold: 300000, stones: 1500 }
  ];



  // 伙伴：推关解锁，陪打+被动加成，用珍珠升级（Boss/黄金怪/悬赏产出）
  JY.PETS = [
    { id: 'clown', name: '泡泡', species: '小丑鱼', sprite: 'mon-clownfish', unlockStage: 5,
      passive: { expGoldPct: 0.5 }, desc: '经验/金币+0.5%/级' },
    { id: 'seahorse', name: '岚岚', species: '海马', sprite: 'mon-seahorse', unlockStage: 15,
      passive: { crit: 0.4 }, desc: '暴击+0.4%/级' },
    { id: 'star', name: '派星', species: '海星', sprite: 'mon-starfish', unlockStage: 25,
      passive: { hpPct: 0.8 }, desc: '生命+0.8%/级' },
    { id: 'octo', name: '墨墨', species: '小章鱼', sprite: 'mon-octopus', unlockStage: 35,
      passive: { atkPct: 0.8 }, desc: '攻击+0.8%/级' },
    { id: 'turtle', name: '慢慢', species: '小海龟', sprite: 'mon-turtle', unlockStage: 45,
      passive: { dodge: 0.3, defPct: 1 }, desc: '闪避+0.3%/级 防御+1%/级' },
    { id: 'dolphin', name: '跳跳', species: '小海豚', sprite: 'mon-dolphin', unlockStage: 55,
      passive: { lifesteal: 0.3 }, desc: '吸血+0.3%/级' }
  ];
  JY.PET_MAX_LV = 20;
  JY.LOOP_TIERS = ['普通','噩梦1','地狱1','地狱2','折磨1','折磨2','折磨3','炼狱1','炼狱2','炼狱3','炼狱4','混沌1','混沌2','混沌3','混沌4','混沌5'];

  // 每日悬赏池：每天随机 3 个，奖励珍珠/金币/强化石
  JY.QUESTS = [
    { id: 'kills', name: '清剿海怪', desc: '击杀 60 只怪物', need: 60, pearls: 4 },
    { id: 'boss', name: '挑战强敌', desc: '击败 2 只精英或 Boss', need: 2, pearls: 5 },
    { id: 'enhance', name: '锻造装备', desc: '强化装备 3 次', need: 3, pearls: 3 },
    { id: 'decompose', name: '回收利用', desc: '分解 8 件装备', need: 8, pearls: 3 },
    { id: 'event', name: '深海探险', desc: '触发 2 次深海奇遇', need: 2, pearls: 4 },
    { id: 'dex', name: '图鉴收集', desc: '新点亮 1 种图鉴', need: 1, pearls: 6 },
    { id: 'golden', name: '黄金猎手', desc: '击败 1 只黄金怪', need: 1, pearls: 8 },
    { id: 'dungeon', name: '龙宫探险', desc: '通关龙宫副本 1 次', need: 1, pearls: 8, minStage: 30 },
    { id: 'rift', name: '裂缝探险', desc: '进入异次元裂缝 1 次', need: 1, pearls: 6, minStage: 10 },
    { id: 'dragon', name: '屠龙者', desc: '击败 1 条神话龙/龙王', need: 1, pearls: 10, minStage: 30 }
  ];


  // 无尽深渊赛季词缀：每 10 层轮换一种，改变打法与收益
  JY.ABYSS_AFFIXES = [
    { id: 'tide', name: '潮汐涌动', desc: '经验/金币+50%' },
    { id: 'frenzy', name: '狂暴季', desc: '怪物攻击/攻速+20%，掉率+15%' },
    { id: 'pearl', name: '珍珠雨', desc: '黄金怪概率 3%→9%' },
    { id: 'shell', name: '坚壳季', desc: '怪物生命+35%，经验+60%' },
    { id: 'swift', name: '疾风季', desc: '主人攻速+15%，暴击+8%' },
    { id: 'blood', name: '血月', desc: '主人吸血+10%，怪物攻击+10%' }
  ];

  // 七日签到：连续登录奖励（断签重新计）
  JY.SIGNIN = [
    { pearls: 3, stones: 10, gold: 500 },
    { pearls: 0, stones: 20, gold: 1000 },
    { pearls: 5, stones: 0, gold: 1500 },
    { pearls: 0, stones: 35, gold: 2000 },
    { pearls: 8, stones: 20, gold: 3000 },
    { pearls: 0, stones: 60, gold: 5000 },
    { pearls: 15, stones: 50, gold: 8000 }
  ];



  // 异次元海域·数码图鉴（第二套）：裂缝秘境专属，打死点亮，技能伤害+0.5%/种
  JY.DIGI_SPECIES = {
    'digi-gear': ['齿轮兽', '异次元机械生命，齿轮转速决定心情。'],
    'digi-pixel': ['像素龙', '由发光方块拼成的龙，掉帧时会闪烁。'],
    'digi-circuit': ['电路章鱼', '触手是 USB 接口，插上就能充电。'],
    'digi-ghost': ['数据幽灵', '被删除文件的怨念，身上写满二进制。'],
    'digi-virus': ['病毒蜘蛛', '异次元病毒实体化，眼睛是感染标志。'],
    'digi-mechawhale': ['机械鲸', '异次元的鲸鱼机甲，喷气推进巡游数据海。'],
    'digi-neon': ['霓虹蝶', '翅膀是全息投影，扇动时掉落光尘。'],
    'digi-cube': ['核心魔方兽', '异次元核心守卫，魔方转对了会开门。']
  };
  JY.RIFT = { chance: 0.03, minStage: 10 };


  // 职业专武 + 隐藏神器定海神针
  JY.ARTIFACTS = {
    warrior: { name: '龙王戟', icon: 'weapon-warrior', cls: 'warrior',
      desc: '战士专武：技能伤害+25%，暴伤+30%', mods: { skillPct: 25, critDmg: 30 } },
    mage: { name: '烛龙杖', icon: 'weapon-mage', cls: 'mage',
      desc: '法师专武：技能伤害+30%，暴击+10%', mods: { skillPct: 30, crit: 10 } },
    archer: { name: '鲲鹏弓', icon: 'weapon-archer', cls: 'archer',
      desc: '弓手专武：攻速+15%，暴伤+40%', mods: { spdPct: 15, critDmg: 40 } },
    priest: { name: '麒麟杖', icon: 'weapon-priest', cls: 'priest',
      desc: '牧师专武：治疗+50%，技能伤害+20%', mods: { healPct: 50, skillPct: 20 } },
    needle: { name: '定海神针', icon: 'weapon-needle', cls: null,
      desc: '隐藏神器：对Boss/副本/秘境增伤+30%，每12秒定海一击500%', mods: { bossPct: 30 } }
  };
  JY.NEEDLE_CLUES = {
    whale: '鲸群报恩', altar: '祭坛铭文', chest: '航海图残页'
  };


  // 神话龙图鉴（第三套）：无尽深渊稀有 Boss + 龙宫龙王轮换，每种暴伤+2%
  JY.DRAGON_SPECIES = {
    'dragon-aoqin': ['南海龙王·敖钦', '四海龙王之一，司掌南海，性烈如火。'],
    'dragon-aorun': ['西海龙王·敖闰', '四海龙王之一，司掌西海，雷电随行。'],
    'dragon-aoshun': ['北海龙王·敖顺', '四海龙王之一，司掌北海，冰封万里。'],
    'dragon-yinglong': ['应龙', '有翼之龙，曾助黄帝战蚩尤，司掌风雨。'],
    'dragon-qinglong': ['青龙', '四象之首，东方木神，春生万物。'],
    'dragon-chilong': ['螭龙', '无角水龙，潜行深海，迅捷如刺客。'],
    'dragon-qiulong': ['虬龙', '有角幼龙，力大无穷，憨态可掬。'],
    'dragon-yazi': ['睚眦', '龙之九子，嗜杀好斗，口衔宝剑。']
  };
  JY.DRAGON_KINGS = [
    { name: '东海龙王·敖广', sprite: 'mon-dragonking' },
    { name: '南海龙王·敖钦', sprite: 'dragon-aoqin' },
    { name: '西海龙王·敖闰', sprite: 'dragon-aorun' },
    { name: '北海龙王·敖顺', sprite: 'dragon-aoshun' }
  ];


  // 鲸鱼娘皮肤衣橱：8 套主题，霓裳碎片特殊兑换，每套收集攻击/生命+1%
  JY.SKINS = [
    { id: 'coral', name: '珊瑚公主', cost: 30, desc: '粉色珊瑚裙+贝壳皇冠', mods: { expGoldPct: 5 }, modDesc: '经验/金币+5%' },
    { id: 'abyss', name: '深渊夜行', cost: 60, desc: '深蓝夜行装+灯笼鱼提灯', mods: { dodge: 3 }, modDesc: '闪避+3%' },
    { id: 'dragon', name: '龙宫华服', cost: 100, desc: '红金龙纹华服+龙角发饰', mods: { bossPct: 3 }, modDesc: '副本/Boss增伤+3%', cond: '通关龙宫副本', condKey: 'dungeon' },
    { id: 'flame', name: '烛龙炎舞', cost: 100, desc: '火焰羽衣+烛龙尾饰', mods: { critDmg: 10 }, modDesc: '暴伤+10%' },
    { id: 'ice', name: '北海冰雪', cost: 80, desc: '冰蓝毛绒斗篷+雪花发卡', mods: { hpPct: 5 }, modDesc: '生命+5%' },
    { id: 'neon', name: '异次元霓虹', cost: 120, desc: '数码赛博霓虹外套+耳机', mods: { skillPct: 5 }, modDesc: '技能伤害+5%', cond: '点亮全部数码图鉴', condKey: 'dex2' },
    { id: 'golden', name: '黄金鲸歌', cost: 200, desc: '金色礼服+黄金鲸尾', mods: { expGoldPct: 10 }, modDesc: '经验/金币+10%' },
    { id: 'yaochi', name: '瑶池仙子', cost: 300, desc: '仙气飘带+蟠桃花饰', mods: { atkPct: 5, hpPct: 5 }, modDesc: '攻击/生命+5%', cond: '集齐神话龙图鉴', condKey: 'dex3' },
    { id: 'starlight', name: '星潮歌姬', cost: 150, tideCost: 30, desc: '星光潮汐礼服', mods: { crit: 5 }, modDesc: '暴击+5%' },
    { id: 'whalefall', name: '鲸落守望', cost: 200, tideCost: 40, desc: '鲸落守望者装', mods: { hpPct: 8 }, modDesc: '生命+8%', cond: '通关龙宫10次', condKey: 'dungeon10' },
    { id: 'tide', name: '归墟祭司', cost: 250, tideCost: 60, desc: '归墟祭司袍', mods: { skillPct: 8 }, modDesc: '技能+8%', cond: '集齐归墟图鉴', condKey: 'dex4' },
    { id: 'chaos', name: '混沌轮回', cost: 300, tideCost: 80, desc: '混沌轮回装', mods: { atkPct: 8, critDmg: 20 }, modDesc: '攻击+8% 暴伤+20%', cond: '轮回1次', condKey: 'loop1' }
  ];


  // 五行龙珠：屠神话龙掉落，集齐激活通天神龟挑战（二周目）
  JY.ORBS = [
    { id: 'metal', name: '金龙珠', sprite: 'dragon-aorun', from: '西海龙王·敖闰', color: '#f2c94c' },
    { id: 'wood', name: '木龙珠', sprite: 'dragon-qinglong', from: '青龙', color: '#4caf6d' },
    { id: 'water', name: '水龙珠', sprite: 'mon-dragonking', from: '东海龙王·敖广', color: '#3f8fd2' },
    { id: 'fire', name: '火龙珠', sprite: 'dragon-aoqin', from: '南海龙王·敖钦', color: '#e8574d' },
    { id: 'earth', name: '土龙珠', sprite: 'dragon-qiulong', from: '虬龙', color: '#c98a3d' }
  ];
  JY.HEAVEN_ZONES = ['云海天门', '瑶池', '蟠桃园', '凌霄宝殿'];
  JY.HEAVEN_MONSTERS = [
    { name: '云鹤仙使', sprite: 'heaven-crane' }, { name: '蟠桃仙子', sprite: 'heaven-peach' },
    { name: '雷公童子', sprite: 'heaven-thunder' }, { name: '月宫玉兔', sprite: 'heaven-rabbit' },
    { name: '跃龙门锦鲤', sprite: 'heaven-koi' }, { name: '风伯', sprite: 'heaven-wind' },
    { name: '星官', sprite: 'heaven-star' }
  ];

  // 神魔岛·龙宫副本：30 关解锁，每日 3 次，五连战 Boss，通关大奖
  JY.DUNGEON = {
    name: '龙宫副本', unlockStage: 30, attemptsPerDay: 3,
    // 小队战：每波 3 只配合——肉盾在场队友减伤50%，奶妈回血，刺客切宠物，
    // 脆皮输出伤害高。点怪切换集火目标，先打谁由玩家决定。
    waves: [
      [ { name: '虾兵统领', sprite: 'mon-kingcrab', role: 'tank' },
        { name: '蟹将', sprite: 'mon-crab', role: 'dps' },
        { name: '蚌精奶妈', sprite: 'mon-clam', role: 'healer' } ],
      [ { name: '石头鱼', sprite: 'mon-stonefish', role: 'tank' },
        { name: '饕餮', sprite: 'mon-taotie', role: 'dps' },
        { name: '海天使', sprite: 'mon-seaangel', role: 'healer' } ],
      [ { name: '玄武', sprite: 'mon-xuanwu', role: 'tank' },
        { name: '海蛇刺客', sprite: 'mon-seasnake', role: 'assassin' },
        { name: '海月祭司', sprite: 'mon-moonjelly', role: 'healer' } ],
      [ { name: '烛龙', sprite: 'mon-zhulong', role: 'dps' },
        { name: '剑鱼刺客', sprite: 'mon-swordfish', role: 'assassin' },
        { name: '僧帽祭司', sprite: 'mon-manowar', role: 'healer' } ],
      [ { name: '麒麟', sprite: 'mon-qilin', role: 'tank' },
        { name: '东海龙王·敖广', sprite: 'mon-dragonking', role: 'boss' },
        { name: '九尾狐', sprite: 'mon-ninefox', role: 'healer' } ]
    ],
    clearPearls: 12, clearStones: 60
  };
  JY.ROLE_NAMES = { tank: '🛡肉盾', dps: '⚔输出', healer: '💚奶妈', assassin: '🗡刺客', boss: '👑龙王' };

  // 深海奇遇：每约 12 杀触发一次选择事件，给放置战斗加决策与惊喜。
  // 效果结算在 Engine.applyEvent，奖励/花费随关卡缩放。
  JY.EVENTS = [
    { id: 'chest', name: '沉船宝箱', lines: ['礁石后藏着一只锈迹斑斑的宝箱，缝里透出微光。', '开箱可能大赚，也可能触发机关。'] },
    { id: 'whale', name: '受伤的小鲸', lines: ['一只小鲸被渔网缠住，正可怜巴巴地看着你。', '帮它脱困，鲸群会记住这份恩情。'] },
    { id: 'altar', name: '潮汐祭坛', lines: ['古老的祭坛在潮汐中低鸣，献上金币可换取潮汐祝福。'] },
    { id: 'merchant', name: '流浪商人', lines: ['背着大包袱的海龟商人游了过来：「好货，便宜卖！」'] },
    { id: 'vortex', name: '幸运漩涡', lines: ['一个闪着金光的小漩涡在前方旋转，传说跳进去能捞到宝藏。', '也可能被甩得晕头转向。'] }
  ];

  JY.GUIXU = [
    {name:'归墟潮兽',sprite:'mon-manta'},{name:'幽灵鲨',sprite:'mon-shark'},{name:'樽链水母',sprite:'mon-moonjelly'},{name:'不死水母祭司',sprite:'mon-jelly'},
    {name:'六角恐龙鱼',sprite:'mon-sunfish'},{name:'毯子章鱼',sprite:'mon-octopus'},{name:'毒牙鱼',sprite:'mon-angler'},{name:'叶海龙',sprite:'mon-seahorse'}];
  JY.GEAR_ARTIFACTS = [
    {id:'tidecrown',name:'归墟潮冠',slot:'helm',cost:40,mods:{hpPct:10,crit:3},desc:'生命+10% 暴击+3%'},
    {id:'whalearmor',name:'鲸落神铠',slot:'armor',cost:50,mods:{hpPct:12,defPct:20},desc:'生命+12% 防御+20%'},
    {id:'tideboots',name:'逐潮神靴',slot:'boots',cost:40,mods:{spdPct:8,dodge:5},desc:'攻速+8% 闪避+5%'},
    {id:'tideheart',name:'潮汐之心',slot:'charm',cost:60,mods:{atkPct:10,critDmg:25},desc:'攻击+10% 暴伤+25%'}];
  JY.WEEKLY_QUESTS = [
    {id:'wkills',name:'深海周游',desc:'击杀500只怪物',need:500,pearls:50,tide:10},
    {id:'wdungeon',name:'龙宫周常',desc:'通关龙宫5次',need:5,pearls:60,tide:15,unlock:'dungeon'},
    {id:'wmoyu',name:'魔域周常',desc:'魔域通关15层',need:15,pearls:70,tide:20,unlock:'moyu'},
    {id:'wguixu',name:'归墟猎手',desc:'击杀归墟异兽20只',need:20,pearls:50,tide:15},
    {id:'wdragon',name:'屠龙周常',desc:'击败神话龙5条',need:5,pearls:60,tide:10},
    {id:'wrecycle',name:'回收周常',desc:'分解60件装备',need:60,pearls:40,silk:20}];
  JY.PET_SKILLS = {clown:'群体护盾',seahorse:'群体嘲讽',star:'群体冰冻',octo:'群体中毒',turtle:'群体诅咒',dolphin:'群体治疗/复活'};
  JY.STAT_NAMES = {
    hp: '生命', atk: '攻击', def: '防御', crit: '暴击%', critDmg: '暴伤%',
    spd: '攻速', lifesteal: '吸血%', dodge: '闪避%'
  };
})(typeof window !== 'undefined' ? window : globalThis);
