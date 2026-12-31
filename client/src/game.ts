// 《鲸语》v2.7.0 资料片《跨海迎新》：主人要求「搞搞活动，龙宫扫荡券
// 安排上，让玩家热闹起来」+把跨海迎新做成新资料片端给玩家。①龙宫
// 扫荡券（常驻新系统）：手动通关龙宫 1 次后解锁，1 张扫荡券一键领
// 整套龙宫通关奖励（珍珠25=通关15+五波10、强化石80、伙伴碎片3、
// 霓裳碎片5、潮晶6、五波必掉装备5件、20%专武否则碎片+2、经验金币
// 按五波结算），不耗每日次数/挑战券，计入通关数与悬赏龙宫进度；
// 扫荡不点亮图鉴/不掉龙珠/不刷归墟击杀（手动打保留独有收益）。
// 来源：活动登录礼/礼包/里程碑、手动通关龙宫 25% 掉、裂缝通关
// 20% 掉、龙宫面板 30 珍珠购买（扫荡珍珠回 25，净耗珍珠换材料
// 装备，防买扫循环刷珍珠）。②跨海迎新资料片活动延长：12-31 至
// 1-07 共 8 天（原 4 天），每日登录礼加扫荡券+1，一次性资料片
// 礼包（扫荡券2+珍珠18+伙伴碎片6），活动期间龙宫每日次数+2
// （3→5，更新当天也补发），龙宫通关（手动+扫荡）累计里程碑
// 5/15/30 次领珍珠/扫荡券/潮晶/霓裳大奖；新资料片主视觉横幅
// （鲸鱼娘举金色扫荡券+龙宫迎客）公告弹窗/活动横幅/活动区可见。
// 新增成就【龙宫扫荡】。存档新增 sweepTickets/counters.sweepCount/
// festival 礼包里程碑字段/dungeon.bonus，老档默认空不重置，结构 v15。
// 《鲸语》v2.6.0《潮汐远征》借鉴同类放置打宝 RPG 成熟玩法、
// 与现有系统无缝融合（主人要求「借鉴类似游戏的好玩法，完美
// 融合、一点不违和」）：①伙伴远征派遣（借鉴《剑与远征》悬赏
// 板/Idle Delve 远征）：闲置伙伴（非出战）派往六海域 1/4/8
// 小时，2 队（45 关后 3 队），各海域产出不同（金币经验/珍珠/
// 强化石/伙伴碎片/潮晶/霓裳碎片），奖励锚定当前关击杀收入、
// 伙伴等级星级超进化放大（派遣时锁定倍率），离线照常走表、
// 回来领取——闲置伙伴从摆设变生产力，升星升级多一层回报。
// ②装备熔炼合成（借鉴放置打宝锻造 3 合 1）：背包 3 件同部位
// 同品质（锁定/神器/传说/洗练待确认不参与，自动挑战力最低
// 3 件）熔炼成 1 件高一品质（等级取最高件、强化清零明示），
// 一键熔炼全部两步确认——重复装备除卖/分解外多一条升品路，
// 背包压力与传说追求都有出口。③快速巡海（借鉴《剑与远征》
// 快速挂机）：每日第 1 次免费、之后珍珠 5/10/20/40 续购，
// 每天上限 5 次，每次即领 2 小时离线口径收益+强化石+伙伴
// 碎片，按当前关结算——珍珠多一个消耗口，忙时不用挂机等。
// 同版倍速模拟轮回全程打磨+平衡：逐档（0-15）检查点 ttk
// 0.1-1.3 秒、无卡关墙（普通玩家首轮/首次轮回同样无墙）；
// 发现经验 ×1.5^档使 8 档后 Lv1→100 只需约 7 分钟、混沌档
// 近乎瞬间满级，经验倍率与金币分离改 ×1.28^档（金币仍
// ×1.5，锚定价不受影响），高档升级保留过程感。远征材料
// 表按悬赏/龙宫同档校准（8 小时单队珍珠3/碎片4/潮晶4）。
// 新增成就 3 个（远征/熔炼/巡海）；存档新增 expeditions/
// patrol 可选字段+3 个计数器，老档默认空不重置，结构仍 v15。
// 《鲸语》v2.5.4《跨海迎新》跨年活动+游戏内公告+背包排序：
// 2026-12-31 至 2027-01-03（玩家本地时间）每日 3 目标（击杀88/
// 精英Boss3/奇遇2，复用悬赏计数、免打扰跳过的奇遇也计数）+每日
// 登录礼（珍珠8+伙伴碎片4），目标奖励锚定每日悬赏×2（珍珠10+
// 9只怪金币+强化石悬赏口径+伙伴碎片2），4 天全勤珍珠约152、
// 碎片约40；任意 1 天 3 目标全领解锁纪念成就《跨海迎新》。
// 主界面顶部活动横幅入口常显（12-30 预告、活动期倒计时+可领
// 角标，过期自动隐藏），点开进悬赏页活动区。游戏内公告：顶部
// 公告按钮（未读红点）+新版本首次进游戏弹窗（含 v2.5.3 更新
// 内容与活动宣传横幅），已读不再弹（save.noticeSeen 记版本）。
// 背包排序改锁定装备全部排最前、其余按原战力从高到低（玩家
// 反馈差距大的在上、红的靠下，锁定件想先看到）。存档新增
// festival/noticeSeen 可选字段，老档默认空不重置，结构仍 v15。
// 《鲸语》v2.5.3《试玩打磨》超级倍速再试玩：悬赏图鉴题口径纠正
// （每日 need1、每周 need3，此前排除条件对调，已锁定的不可能图鉴题
// 自动换题）；魔域层间刷新窗口龙宫/定海试炼拦截；终焉无敌期自动
// 转火召唤、纯伤害技能不浪费、定海一击暂停，魅惑中禁用定海神针
// 与文案一致，召唤怪不再刷稀有掉落/图鉴/龙珠；切关/传送/撤退不再
// 重随黄金怪、切关不解毒；换伙伴不再缩短陪打/专属技能冷却轮转，
// 伙伴生命池随属性动态校准；轮回保留龙珠精华与当日龙宫次数；
// parseSave 清洗 buff/图鉴零值/重复装备 id/二周目进度/天赋转职
// 等级门槛。存档结构不变 v15，老档延续。
// 《鲸语》v2.5.2《打磨修复》超级倍速试玩打磨：修终焉 Boss 先死召唤还在时
// 胜利不结算（轮回门槛打不开）；牧师输出加强（基础攻13→15/成长2.4→2.9、
// 圣光200→240%、审判160→180%×2、神圣潮汐320→380%、麒麟赐福280→320%×2，
// 此前推关时长约为其他职业2倍、终焉治疗分支289秒）；自动纯治疗技不再
// 高血量浪费能量；一键穿戴神器优先权重改元组比较（后期战力超百万时
// 普通装会把神器换下）；成就「专武认主」只认四职业专武（买归墟神器
// 不再误判）、强化成就计入背包装备；每周悬赏图鉴题剩余不足3种不抽、
// 魔域可从第1层重打刷周常（每日奖励层上限不变防刷产出）；parseSave
// 全部货币/计数/图鉴数钳制安全整数（1e999 不再变 Infinity）；反伤打
// 攻击者本人、护盾全吸收不再中毒、击杀伤害口径与未击杀一致（吸血/
// 飘字）；魔域层间刷新窗口切关/传送/锁关拦截明示。存档结构不变 v15。
// 《鲸语》v2.4.1 单源码双产物：React 源码一份，构建出的静态产物
// （html/css/js/img 分离）同时供空间托管与 VPM 打包，存档只差一层
// SaveAdapter（空间后端 DB / VPM localStorage 'jingyu-save'），彻底消除
// 两套 UI 人工同步不一致。玩法与 v2.4.0（VPM 补齐至空间 v2.3.0 内容）一致。
// 《鲸语》v2.3.0《每周悬赏》：四项提案全做——每周悬赏（周一刷新抽3个周任务，
// 大额珍珠/潮晶/霓裳/伙伴碎片，按解锁过滤、锁定本周不中途换题）；天赋溢出
// 「精通」（已解锁天赋全满后多余点数投入精通，每点攻击/生命/防御+0.5%、
// 技能+0.25%，100级满天赋后39点全有去处）；二次转职重置（30珍珠、双击确认，
// 重置后可重选分支）；空间版龙宫难度单独收紧（基准封顶75→95关、血系数
// 0.10→0.12、攻系数1.32→1.50，终局装通关约25秒满血平推→约65-75秒且
// 暴走/怪攻有实际掉血压力，中期档仅+20%血/+14%攻；通关珍珠12→15、
// 强化石60→80补偿）。存档v13迁移（weekly/mastery补字段，老档不重置）。
// 《鲸语》v2.1.0《归墟潮汐》资料片：鲸语唱响后归墟海眼开启，8 种归墟异兽
// 混入六海域/龙宫/无尽深渊/魔域（图鉴第四套，每种攻速+0.75%），击杀掉归墟潮晶
// （首点亮+5、龙宫通关+6、裂缝+5、魔域奖励层+4、悬赏归墟猎手+5）；潮晶兑换
// 4 件非武器神器（潮冠/鲸铠/潮靴/潮心，头盔/铠甲/鞋子/饰品，2 件共鸣攻命+5%、
// 4 件技能+10%暴伤+20）与 4 套新时装（星潮歌姬/鲸落守望/归墟祭司/混沌轮回，
// 衣橱扩到 12 套）——打异兽攒潮晶换神装时装，变强再深入刷异兽，闭环成立。
// 《鲸语》v1.7.0《瑶池仙宫·二周目》游戏数据与纯逻辑引擎（同步本地版 8367a74）
// 五行龙珠：屠对应神话龙 30% 掉落（金敖闰/木青龙/水敖广/火敖钦/土虬龙），重复转精华，
// 3 精华换缺珠；集齐挑战通天神龟小队（云鹤奶妈+神龟+雷公刺客），胜利开启二周目：
// 神龟脚下存档点往返上下界、进度分开存；天界四区域推关（60+关强度血×8 攻×3.2 奖励×5，v2.0.11），
// 天界胜利攒仙力，回下界 10% 反哺攻击/生命（上限+60%）。
// 职业专武（龙王戟/烛龙杖/鲲鹏弓/麒麟杖，神器品质）：龙宫通关 20% 掉专武否则碎片+2、
// 裂缝通关 10% 否则碎片+1，10 碎片龙宫面板兑换；隐藏神器定海神针：深海奇遇三线索
// （救小鲸/祭坛献祭/开沉船宝箱参与即得）集齐解锁试炼，通关必得（副本增伤+30%，定海一击）。
// 等级上限 80；50 级二次转职（每职业 2 分支）；55 级神魔技；
// 山海经 8 神兽入图鉴共 56 种；龙宫副本（30 关解锁，每日 3 次五连战小队战）；
// 异次元海域：推关胜利 3% 刷空间裂缝（10 关后），秘境 1-4 只数码怪兽小队
// （强度当前关+5），通关珍珠/强化石大奖，死了掉一关；第二套数码图鉴 8 种。
// 无尽深渊赛季词缀每 10 层轮换；七日签到；伙伴 Lv10 觉醒（被动/陪打×1.5）。
// 伙伴：6 只推关解锁陪打+被动，珍珠升级；每日悬赏 3 任务；一键穿戴最强。
// 主线 6 区域 × 10 关 = 60 关 + 无尽深渊；48 种真实海洋生物怪物（每区 8 种，
// 主线可见 46 种，蓝鲸/鲸鲨只在无尽深渊，无尽全图鉴随机）；
// 海洋生物图鉴（打死点亮，每种永久攻击/生命+0.25%）；
// 黄金怪 3%（奖励 5 倍必掉史诗以上）；等级上限 80；15 级转职、50 级二次转职；天赋；套装；
// 分解/强化石；成就；离线收益。数值经模拟校准：2 倍速积极游玩主线约 6~8 小时。
export type StatKey = "hp" | "atk" | "def" | "crit" | "critDmg" | "spd" | "lifesteal" | "dodge";
export type Stats = Record<StatKey, number>;
export type SlotKey = "weapon" | "helm" | "armor" | "boots" | "charm";
export type ClassKey = "warrior" | "mage" | "archer" | "priest";
export type AffixKey = "poison" | "rage" | "shell" | "vamp" | "shield" | "summon";
export type SquadRole = "tank" | "dps" | "healer" | "assassin" | "boss";

export interface Skill {
  id: string; name: string; cd: number; cost: number; mult: number; hits: number;
  unlock: number; desc: string;
  stun?: number; shieldPct?: number; healPct?: number; critBonus?: number;
}
export interface JobDef {
  id: string; name: string; desc: string;
  pct?: Partial<Record<"hp" | "atk" | "def", number>>;
  flat?: Partial<Stats>;
  healMult?: number; frost?: boolean; reflect?: number; skillPct?: number;
}
export interface ClassDef {
  name: string; desc: string; color: string;
  base: Stats; grow: Partial<Stats>; skills: Skill[]; jobs: [JobDef, JobDef]; jobs2: [JobDef, JobDef];
}
export type ArtifactKey = ClassKey | "needle" | "tidecrown" | "whalearmor" | "tideboots" | "tideheart";
export interface Item {
  id: string; slot: SlotKey; rarity: number; lv: number; enh: number;
  stats: Partial<Record<StatKey, number>>; name: string;
  set: number | null; // 套装归属 = 区域序号 0..5，老存档装备为 null
  artifact?: ArtifactKey; // v8：职业专武/定海神针（神器品质，专属特效见 ARTIFACTS）
  icon?: string; // v8：神器专属图标 sprite 名（weapon-*）
  locked?: boolean; // v2.0.16：玩家手动锁定，防卖/分解/自动出售/满包腾位误处理（v2.4.8 神器也可手动锁定/解锁）
}
export interface Counters {
  bossKills: number; eliteKills: number; enhanceOk: number; legendFound: number;
  decomposed: number; deaths: number; goldEarned: number; skillsCast: number;
  events: number; // 深海奇遇结算次数（v3 新增）
  goldenKills: number; // v8：黄金怪击杀（成就）
  riftClears: number; // v8：异次元裂缝通关（成就）
  weeklyClaims: number; // v13：每周悬赏累计领取（成就）
  expeditionClaims: number; // v2.6.0：伙伴远征累计领取（成就）
  forgeCount: number; // v2.6.0：装备熔炼累计次数（成就）
  patrolClaims: number; // v2.6.0：快速巡海累计次数（成就）
  sweepCount: number; // v2.7.0：龙宫扫荡累计次数（成就）
}
/** 深海奇遇临时增益：按击杀数倒计时 */
export interface Buff {
  name: string;
  mods: { atkPct?: number; crit?: number; expGoldPct?: number };
  killsLeft: number;
}
export interface Save {
  v: number; cls: ClassKey | null; job: string | null; job2: string | null; // v7：50 级二次转职
  lv: number; exp: number; gold: number; stones: number;
  stage: number; maxStage: number; progress: number;
  gear: Record<SlotKey, Item | null>; bag: Item[];
  auto: boolean; speed: number; kills: number;
  talents: Record<string, number>;
  seenStory: string[]; claimed: string[];
  counters: Counters;
  autoSell: number; // -1 关闭；0..2 品质 <= 该值自动出售；3=卖所有不如已穿同部位的掉落（v2.0.16）
  sound: boolean;
  lastSeen: number; // 上次在线时间戳（离线收益）
  cleared: boolean; endlessBest: number;
  buff: Buff | null; // v3：奇遇临时增益
  eventIn: number; // v3：还差几杀触发下一次深海奇遇
  dex: Record<string, number>; // v4：海洋生物图鉴，sprite -> 击杀数（>0 已点亮）
  pearls: number; // v5：珍珠（Boss/黄金怪/悬赏产出，伙伴升级用）
  pet: { id: string | null; lv: Record<string, number>; star: Record<string, number>;
    evo?: Record<string, number> }; // v5/v8/v12：出战伙伴/等级/星级/超进化（5星满级超进化解锁100级+专属技能）
  petShards: number; // v8：伙伴碎片（悬赏+2/Boss50%掉1/黄金怪必掉1/龙宫+3/裂缝+2，升星用）
  petShardGift: boolean; // v1.8.6：老玩家（30关或30级）一次性补发15碎片是否已发（新存档默认已发=不补）
  daily: { date: string; prog: Record<string, number>; claimed: Record<string, number>; questIds?: string[] }; // v5：每日悬赏（v1.8.8 锁定当日抽中的任务，防跨关/图鉴集齐后中途换题）
  weekly: { week: string; prog: Record<string, number>; claimed: Record<string, number>; questIds?: string[] }; // v13：每周悬赏（week=本周周一日期，周一刷新，锁定本周3任务）
  mastery: number; // v13：天赋溢出精通层数（已解锁天赋全满后投入，每点攻/血/防+0.5% 技能+0.25%）
  signin: { last: string; streak: number }; // v6：七日签到（断签重置）
  dungeon: { date: string; left: number; clears: number; bonus?: string }; // v7：龙宫每日次数/通关数；bonus=v2.7.0 活动每日+2次数已发日期
  dex2: Record<string, number>; // v7：异次元数码图鉴，sprite -> 击杀数（>0 已点亮）
  tickets: number; // v7：龙宫挑战券（普通怪 1.5%/数码怪兽 15% 掉落，次数用完可用券进龙宫）
  sweepTickets?: number; // v2.7.0：龙宫扫荡券（手动通关1次后解锁扫荡，1张一键领整套通关奖励）
  shards: number; // v8：专武碎片（龙宫/裂缝通关产出，10 个兑换本职业专武）
  needle: { clues: string[]; done: boolean }; // v8：定海神针奇遇线索（whale/altar/chest）与试炼通关
  dex3: Record<string, number>; // v8：神话龙图鉴（第三套），sprite -> 击杀数（>0 已点亮）
  dex4: Record<string, number>; // v2.1.0：归墟异兽图鉴（第四套），sprite -> 击杀数（>0 已点亮）
  tide: number; // v2.1.0：归墟潮晶（杀归墟异兽/龙宫/裂缝/魔域/悬赏产出，兑换非武器神器与新时装）
  skins: Record<string, number>; // v8：已收集皮肤 id -> 1（每套攻击/生命+1%）
  skin: string | null; // v8：当前穿戴皮肤 id（null=默认立绘）
  silk: number; // v8：霓裳碎片（龙宫通关+5/裂缝通关+4，兑换皮肤）
  orbs: Record<string, number>; // v9：五行龙珠 id -> 1（屠神话龙 30% 掉落）
  essence: number; // v9：龙珠精华（重复龙珠转化，3 个换缺珠）
  realm: number; // v9：当前周目 1=下界 2=二周目瑶池仙宫
  ng: { unlocked: boolean; stage: number; maxStage: number; xianli: number;
    homeStage?: number; homeMax?: number }; // v9：二周目进度/仙力/下界进度备份
  demon: { best: number; clears: number; rewardDate?: string; rewardLayers?: number; milestones?: number[] }; // milestones=v2.2.0 已领魔王里程碑层数 // v10：无尽魔域最高通关层/总通关层数；v2.0.14 每日奖励层数上限防连点刷
  reinc: number; // v10：轮回档位 0=普通，1..15=噩梦1→…→混沌5（100 级开启，从 1 级重开）
  // v2.0.3 洗练待确认：新词条先不生效，玩家对比新旧后保留/还原；入存档防刷新丢候选
  pendingReroll?: { itemId: string; oldStats: Partial<Record<StatKey, number>>;
    newStats: Partial<Record<StatKey, number>> } | null;
  rev?: number; // v2.0.31 存档版本号：双开两页时旧页保存会被服务器拒绝，防回档覆盖
  stageLock?: boolean; // v2.4.9 显式锁关：最高关刷满进度也不推进，停在当前关刷怪（低于最高关本身即锁关）
  finalWinTier?: number; // v15/v2.5.1 终焉之战：已战胜魔化鲸鱼娘的最高轮回档（-1=未战胜；轮回前必须战胜当前档）
  festival?: FestivalSave; // v2.5.4 跨年活动《跨海迎新》：当日目标进度/已领+登录礼已领日期+全勤天数（活动结束保留无害）
  noticeSeen?: string; // v2.5.4 游戏内公告：已读公告的版本号（与 VERSION 不同=未读，顶部红点+首次弹窗）
  expeditions?: Expedition[]; // v2.6.0 伙伴远征派遣：进行中的远征队（闲置伙伴派往六海域，离线走表）
  patrol?: { date: string; used: number }; // v2.6.0 快速巡海：今日已用次数（第1次免费，之后珍珠续购，上限5）
}
/** 伙伴远征（v2.6.0）：mult=派遣时锁定的伙伴倍率（等级/星级/超进化），
 *  远征途中升级伙伴不改变本次奖励，预览与领取一致 */
export interface Expedition {
  petId: string; zone: number; hours: number;
  startAt: number; endAt: number; mult: number;
}
/** 跨年活动存档（v2.5.4）：date=当日目标所属日期（跨日重置 prog/claimed），
 *  loginClaimed=已领登录礼的日期清单（按日期防重复领），
 *  fullDays=3 目标全领的天数（纪念成就《跨海迎新》判定） */
export interface FestivalSave {
  date: string; prog: Record<string, number>; claimed: Record<string, number>;
  loginClaimed: string[]; fullDays: number;
  giftClaimed?: boolean; // v2.7.0 资料片礼包是否已领（扫荡券2+珍珠18+伙伴碎片6，只领一次）
  dungeonClears?: number; // v2.7.0 活动期间龙宫通关累计（手动+扫荡，里程碑判定）
  milestoneClaimed?: Record<string, number>; // v2.7.0 已领里程碑 id -> 1
}
export interface Monster {
  name: string; sprite: string; zone: string; filter: string;
  boss: boolean; elite: boolean; golden: boolean; stage: number; affixes: AffixKey[];
  abyss: AbyssAffix | null; // v1.4.0：无尽深渊赛季词缀
  hp: number; maxHp: number; atk: number; def: number; exp: number; gold: number; spd: number;
  scale: number; // 贴图缩放：精英放大、Boss 更大、黄金怪最大
  dungeonIdx?: number; // v1.5.0：龙宫副本五波序号 0..4（普通怪无此字段）
  role?: SquadRole; // v1.5.0 小队战职业：肉盾/输出/奶妈/刺客/龙王
  rift?: boolean; // v1.5.0：异次元裂缝秘境数码怪兽（死了掉一关）
  trial?: boolean; // v1.6.0：定海神针试炼小队（失败可重试，不掉关）
  turtle?: boolean; // v1.7.0：通天神龟挑战小队（失败回存档点，龙珠不消耗）
  demonLayer?: number; // v2.0.0：无尽魔域层数（小队战冲层，通关珍珠+5 伙伴碎片+2）
  shieldHp?: number; // v2.2.0 护盾词缀：先于生命吸收伤害的护盾池（25%最大生命）
  summoned?: boolean; // v2.2.0 召唤词缀：半血召唤援军是否已触发（回血25%+攻击+20%，只触发一次）
  finalBoss?: boolean; // v2.5.1 终焉之战 Boss 本体（魔化鲸鱼娘·女魔头，阶段/技能结算见 App）
  finalSummon?: boolean; // v2.5.1 终焉之战二阶段召唤物（在场时 Boss 减伤 60%，逼集火先清召唤）
}

// 版本号单一源（v2.4.1 单源码双产物）：空间徽标与 VPM 包版本都读这里，
// 发版只改这一处。v2.5.0《轮回装备》：玩家反馈装备打不到高等级——旧版
// 装备等级写死封顶 85（rollLoot/makeArtifact/存档清洗三处），深渊冲到
// 几百关掉的还是 Lv85。现装备等级跟随关卡成长，但上限由轮回档位决定：
// cap=100+round(档位×400/15)，普通档 Lv100、混沌5（15 档）Lv500 满级，
// 每档解锁约 +27 级；无尽深渊/天界（奖励关+40）/魔域（85+7.3×(层-1)）
// 候选等级再高也不突破当前档上限，不打轮回搞不到更高级装备。新装备
// 攻/血带轮回倍率 1.30^档（怪物 1.35^档，略低于怪物涨幅，每档仍需
// 刷装强化才通关、不平推）与等级成长 1.03^(Lv-85)（Lv≤85 与旧版
// 完全一致，主线数值不变）；防御不吃指数倍率（减伤公式在分母，指数
// 缩放会无敌）只随等级线性涨，暴击/闪避等百分比词条 100 级后按
// 0.1 倍速压缩成长（总上限本就封顶 80/60）。神器同表（等级随最高关、
// 封顶当前档、带轮回倍率），存档清洗装备等级上限 85→500，老装备
// 原样保留。审计同类封顶：强化 +20 为设计上限（每级全属性+12% 按
// 基础值计，自动跟随新数值缩放）；套装攻/血固定值改随穿戴件等级与
// 轮回倍率缩放不再后期归零；洗练词条同新公式（含当前档轮回倍率）；
// 出售价已锚定击杀收入、分解石随等级线性涨、强化/洗练金币后期可
// 忽略（v2.4.7 已审计），均不构成成长封顶。装备页与龙宫轮回区明示
// 当前档上限与下一档解锁等级。
// v2.4.9：锁关按钮常显+金币上限修复——用户反馈还是
// 没看到锁关按钮：v2.4.8 的关闭锁关只在低于最高关时出现在控制栏换行
// 行里（与龙宫券/图鉴/飘字挤在一起、最高关时完全不出现，玩家以为没有
// 锁关功能）。现舞台信息条下方整行常显锁关开关：低于最高关=橙色整行
// 「🔓 关闭锁关·回最高X关」，最高关未锁=「🔒 锁关刷怪」可主动锁当前
// 关（新增 save.stageLock，刷满进度不推进），已锁=「🔓 关闭锁关·恢复
// 自动推进」。同版查轮回金币：reincarnate 本就不动任何货币，但
// parseSave 清洗把 gold/stones/kills/counters 上限卡在 20 亿——深渊
// 玩家金币 57.42B 一刷新/重开就被砍到 2B，看起来像轮回/重开丢金币。
// 上限改 MAX_SAFE_INTEGER（装备属性 100 万上限同理抬高），轮回确认与
// 成功提示明示金币等货币原样保留及金额。老档延续不重置。
// v2.4.8：背包扩容 40→100 + 神器可卖/可分解（主人
// 背包 38 件龙王戟堵满）——神器取消恒锁定，手动卖/分解走两步确认
// （最后一件明示重新获得途径），自动出售/一键处理/满包腾位仍永不
// 碰神器与锁定装备；背包新增「一键卖/分解重复神器」（每种保留穿戴
// 中或最强一件、锁定跳过）。同版修锁关无关闭按钮（主人截图 429 关
// 锁关、最高 709 关找不到关闭锁关）：此前只有 › 前进一关、回最高关
// 要点 280 次，现锁关时舞台控制栏常显「🔓 关闭锁关·回最高X关」
// 一键直达最高关，舞台信息行进度优先不再截断。存档 v14 迁移：旧档神器被迫恒锁定的
// locked 一次性清除（之后手动锁定正常保留），老档不重置。
// v2.4.7：事件扣金币性价比修复（主人截图流浪商人
// 428 关强化石包要 33.79B、神秘装备 67.58B）——事件/悬赏金币旧公式
// 按 1.04^关卡涨、怪物金币收入只按 1.03^关卡涨，主线内接近、无尽
// 深渊越深差距指数放大（428 关事件价=112 只怪收入、709 关=1689 只，
// 事件却每约 12 杀触发一次）。改锚定击杀收入：事件金币=3 只怪金币、
// 每日悬赏=4.5 只（每周×7）、事件经验=1 只怪经验，主线/天界价格与
// 旧版基本一致（43 关事件价 1037→1044），深渊不再失控（428 关石包
// 33.79B→861M、神秘装备 67.58B→1.72B，石包仍+148 石）。宝箱/漩涡
// 金币奖励与悬赏金币同锚定，不再反向灌爆金币；珍珠/强化石等不变。
// 同版金币收支全查（玩家反馈越刷越少）：428 关刷怪收入约 301M/杀，
// 事件每约 12 杀触发、旧付费选项 33.79B=112 杀收入，买一次倒亏
// 约 100 杀——越刷越少主因即此，锚定后付费选项 861M（装备 1.72B），
// 12 杀收入约 3.62B 覆盖有余、次次买也净增。出售价同病（只按装备
// 等级线性、封顶 85 级，深渊卖传说才 731 金币）一并锚定当前关收入
// （0.3 只怪金币×品质倍率与旧价取大，主线不变）。强化/洗练/转职
// 金币后期可忽略、伙伴升级金币虽涨至 5.04B/级（99→100）但珍珠
// 门槛先卡住，均不构成倒亏，不动。
// v2.4.6：修复吸顶栏压住舞台顶部（主人截图进度11/12
// 只露半行）——main 补 pt-safe 使吸顶栏流内位置与 sticky top-safe 重合，
// 不再被安全区偏移下推重叠舞台；舞台与固定栏间距 mt-2→mt-3。纯界面。
// v2.4.5：战斗舞台单位大小与层级重排（主人反馈小队战
// 界面混乱）——主角收小、伙伴从压在主角身上的绝对定位改为舞台底部状态
// 条、小队怪卡片变矮但怪本体放大且按身份分大小（龙王/魔王最大、肉盾
// 次之）、伤害飘字缩小收敛不再冲进顶部按钮、去掉与 buff 行重复的舞台
// 连击大字。纯界面，不改数值与存档。
// v2.5.1《终焉之战》：轮回前必须先打过魔化鲸鱼娘·女魔头大 Boss
// （100 级在龙宫面板挑战，Q 版独立立绘、阶段变色）。70% 二阶段召唤
// 1-3 只普通/精英/Boss 级魔物（召唤在场 Boss 减伤 60% 逼集火），
// 40% 三阶段狂暴（攻+40% 速+35%），10% 超级狂暴警告 3 秒后无敌
// 10 秒并攻速大涨，无敌结束虚弱 12 秒承伤+50%；技能含魅惑（2 秒
// 预警，定海神针/晕眩可打断，中招 3 秒不能攻击放技能）、护盾、
// 吸血。强度锚定当档毕业装（装备成长倍率缩放，模拟 60-120 秒
// 实力+运气）；首胜珍珠/潮晶+当档上限传说装备保底，失败无惩罚
// 可重试。存档 v15 新增 finalWinTier（已战胜的最高档，老档未战胜）。
// 含 v2.5.0《轮回装备》全部内容（VPM 未单独发 2.5.0，三处同发 2.5.1）。
export const VERSION = "2.7.0";
export const EDITION = "跨海迎新";

/** 怪物暴走（v2.0.15）：精英/Boss/小队战每 18 秒进入 1 秒预警，预警结束时
 *  所有存活怪物各造成 10 倍攻击伤害（必中、护盾可吸收）；预警内晕眩可打断。
 *  计时按真实秒结算，2 倍速不缩短玩家反应时间（结算见 App tickStep）。 */
export const RAMPAGE = { interval: 18, warning: 1, mult: 10 } as const;
/** 定海神针主动技能（v2.0.15）：穿戴后玩家手动释放，全场群体晕眩 3 秒、
 *  打断暴走预警，冷却 30 秒；自动技能不会代放，必须玩家自己点。 */
export const NEEDLE_ACTIVE = { stun: 3, cd: 30 } as const;
/** 自动出售「卖所有不如身上的」档位值（v2.0.16） */
export const AUTO_SELL_WORSE = 3;
/** 低关刷装备爆率衰减（v2.0.17）：当前关低于最高关 50 关起开始衰减，
 *  差 200 关及以上只剩 10%，中间线性过渡；Boss/精英/黄金怪必掉也同乘。 */
export const LOW_STAGE_LOOT = { startGap: 50, fullGap: 200, minMult: 0.1 } as const;

/** 大数值缩写（v2.0.9，v2.1.1 单位续排）：<1万原样整数；≥1万依次
 *  万/M/B/T/P/E/Z/Y，之后 aa/ab/ac… 每档 ×1000，系数恒 <1000、保留两位
 *  小数（1.23万、1.23M、32.36E、16.10Z、1.00aa）。此前单位封顶 P，
 *  后期金币成 32357.66P、怪物血量糊满屏（VPM 版甚至露科学计数法）。
 *  金币/生命/战力/装备战力/伤害飘字统一走这里，数值再爆炸也只占一小截。 */
const FMT_UNITS = ["万", "M", "B", "T", "P", "E", "Z", "Y"] as const;
function fmtUnit(tier: number): string {
  if (tier < FMT_UNITS.length) return FMT_UNITS[tier] ?? "万";
  const i = tier - FMT_UNITS.length; // Y 之后 aa/ab/…/az/ba…（放置游戏惯例）
  return String.fromCharCode(97 + (Math.floor(i / 26) % 26)) + String.fromCharCode(97 + (i % 26));
}
export function fmtNum(n: number): string {
  if (!Number.isFinite(n)) return n > 0 ? "∞" : n < 0 ? "-∞" : "0";
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(n);
  if (abs < 10000) return `${sign}${Math.round(abs)}`;
  // tier0=万(1e4)，tier≥1 指数=3*tier+3（M=1e6、B=1e9、…、Y=1e24、aa=1e27）
  const expOf = (tier: number) => (tier === 0 ? 4 : 3 * tier + 3);
  let tier = abs < 1e6 ? 0 : Math.floor((Math.log10(abs) - 3) / 3);
  while (tier > 0 && abs < 10 ** expOf(tier)) tier -= 1; // 修 log10 浮点误差
  while (abs >= 10 ** (expOf(tier) + (tier === 0 ? 2 : 3))) tier += 1;
  let v = abs / 10 ** expOf(tier);
  // 四舍五入进位：99.999万→1.00M、999.999M→1.00B，不出现 100.00万/1000.00M
  if (Number(v.toFixed(2)) >= (tier === 0 ? 100 : 1000)) {
    tier += 1;
    v = abs / 10 ** expOf(tier);
  }
  return `${sign}${v.toFixed(2)}${fmtUnit(tier)}`;
}
export const LV_CAP = 100; // v2.0.0 仙阶 81-100
export const BAG_CAP = 100; // v2.4.8 背包扩容 40→100
export const ENH_CAP = 20; // v2.2.0 强化上限+15→+20（+16起另耗仙力，天界产出）

// —— 装备等级上限随轮回档位成长（v2.5.0）——
// 旧版装备等级写死封顶 85，深渊几百关掉的还是 Lv85。现等级跟随关卡，
// 上限 cap=100+round(档位×400/15)：普通档（0 档）Lv100，每轮回一档
// 解锁约 +27 级，混沌5（15 档）Lv500 满级。无尽深渊/天界/魔域的候选
// 等级再高也不突破当前档上限——不打轮回搞不到更高级装备。
export const GEAR_LV_MAX = 500;
const clampReincTier = (tier: number) =>
  Math.max(0, Math.min(15, Math.floor(tier) || 0));
/** 当前轮回档位的装备等级上限（0 档=100，15 档=500） */
export const gearCapForReinc = (tier: number) =>
  100 + Math.round((clampReincTier(tier) * 400) / 15);
/** 新装备攻/血的轮回倍率 1.30^档（怪物 1.35^档，略低一档涨幅：
 *  每档靠上限解锁+刷装强化补齐，不平推也不卡关） */
export const gearReincMult = (tier: number) =>
  Math.pow(1.3, clampReincTier(tier));
/** 装备攻/血的等级成长倍率：Lv≤85 为 1（与旧版公式完全一致），
 *  85 级后每级 ×1.03（贴近怪物血量 1.031/关的涨幅，深渊/高档
 *  装备强度跟得上关卡；Lv100≈×1.56、Lv500≈×21.3 万） */
export const gearPowerMult = (lv: number) =>
  lv <= 85 ? 1 : Math.pow(1.03, Math.min(lv, GEAR_LV_MAX) - 85);
/** 百分比属性（暴击/闪避/吸血/暴伤/攻速）的有效等级：100 级后按
 *  0.1 倍速压缩（Lv500 按 Lv140 计），总上限本就封顶（暴击 80/
 *  闪避 60/吸血 40/攻速 2.6），不让词条数值失控糊屏 */
export const gearPctLv = (lv: number) =>
  lv <= 100 ? lv : 100 + (lv - 100) * 0.1;
/** 候选等级（关卡/天界/魔域换算）→ 实际装备等级：封顶当前档上限 */
export const gearLvFor = (candidate: number, reinc: number) =>
  Math.max(1, Math.min(gearCapForReinc(reinc), Math.round(candidate) || 1));
/** 天界候选等级：奖励关（60+天界关）+40（天界怪血×8/攻×3.2，
 *  掉落等级高于同进度深渊，但仍封顶当前轮回档上限） */
export const heavenGearStage = (rewardStageVal: number) => rewardStageVal + 40;
/** 魔域候选等级：85+7.3×(层-1)（怪血每层×1.25≈7.3 关涨幅），
 *  同样封顶当前轮回档上限 */
export const demonGearStage = (layer: number) =>
  85 + 7.3 * Math.max(0, Math.floor(layer) - 1);

export const CLASSES: Record<ClassKey, ClassDef> = {
  warrior: {
    name: "战士", desc: "血厚防高，吸血站桩", color: "#e0653a",
    base: { hp: 160, atk: 14, def: 8, crit: 5, critDmg: 150, spd: 1.0, lifesteal: 6, dodge: 2 },
    grow: { hp: 26, atk: 2.6, def: 1.4 },
    skills: [
      { id: "w1", name: "重击", cd: 5, cost: 25, mult: 2.3, hits: 1, unlock: 1, desc: "230% 伤害" },
      { id: "w2", name: "旋风斩", cd: 9, cost: 40, mult: 1.1, hits: 3, unlock: 3, desc: "110%×3 伤害" },
      { id: "w3", name: "鲸壁", cd: 14, cost: 50, mult: 0, hits: 0, shieldPct: 35, healPct: 12, unlock: 5, desc: "护盾+回复" },
      { id: "w4", name: "鲸吞", cd: 18, cost: 70, mult: 4.4, hits: 1, healPct: 15, unlock: 20, desc: "大招 440%+回复15%" },
      { id: "w5", name: "龙王怒", cd: 18, cost: 55, mult: 3.4, hits: 2, unlock: 55, desc: "神魔技 340%×2" },
    ],
    jobs: [
      { id: "w-job-a", name: "狂鲸战神", desc: "吸血+8% 攻速+0.15 攻击+10%", pct: { atk: 10 }, flat: { lifesteal: 8, spd: 0.15 } },
      { id: "w-job-b", name: "深海壁垒", desc: "防御+25% 生命+15%", pct: { def: 25, hp: 15 } },
    ],
    jobs2: [
      { id: "w2-a", name: "东海战龙", desc: "攻击+25% 吸血+10% 暴伤+40%", pct: { atk: 25 }, flat: { lifesteal: 10, critDmg: 40 } },
      { id: "w2-b", name: "玄武真身", desc: "生命+35% 防御+50% 反伤25%", pct: { hp: 35, def: 50 }, reflect: 25 },
    ],
  },
  mage: {
    name: "法师", desc: "脆皮爆发，冰冻控制", color: "#7a5fd0",
    base: { hp: 105, atk: 20, def: 3, crit: 8, critDmg: 160, spd: 0.9, lifesteal: 0, dodge: 3 },
    grow: { hp: 16, atk: 3.8, def: 0.7 },
    skills: [
      { id: "m1", name: "火球", cd: 5, cost: 25, mult: 2.7, hits: 1, unlock: 1, desc: "270% 伤害" },
      { id: "m2", name: "冰封", cd: 11, cost: 40, mult: 1.3, hits: 1, stun: 3, unlock: 3, desc: "130%+冰冻3秒" },
      { id: "m3", name: "陨石", cd: 15, cost: 60, mult: 1.9, hits: 3, unlock: 5, desc: "190%×3 伤害" },
      { id: "m4", name: "深海新星", cd: 18, cost: 70, mult: 2.6, hits: 2, stun: 2, unlock: 20, desc: "大招 260%×2+冰冻2秒" },
      { id: "m5", name: "烛龙之瞳", cd: 18, cost: 55, mult: 2.6, hits: 3, stun: 1, unlock: 55, desc: "神魔技 260%×3+眩晕" },
    ],
    jobs: [
      { id: "m-job-a", name: "烈焰鲸巫", desc: "暴击+12% 暴伤+40% 攻击+8%", pct: { atk: 8 }, flat: { crit: 12, critDmg: 40 } },
      { id: "m-job-b", name: "极寒鲸巫", desc: "普攻15%冰冻1秒 暴击+5% 防御+10%", pct: { def: 10 }, flat: { crit: 5 }, frost: true },
    ],
    jobs2: [
      { id: "m2-a", name: "烛龙法神", desc: "技能伤害+35% 暴击+15% 暴伤+50%", flat: { crit: 15, critDmg: 50 }, skillPct: 35 },
      { id: "m2-b", name: "凤凰涅槃", desc: "生命+30% 闪避+10% 技能伤害+15%", pct: { hp: 30 }, flat: { dodge: 10 }, skillPct: 15 },
    ],
  },
  archer: {
    name: "弓手", desc: "暴击连击，单体天花板", color: "#3f9e5f",
    base: { hp: 120, atk: 16, def: 4, crit: 18, critDmg: 180, spd: 1.25, lifesteal: 0, dodge: 10 },
    grow: { hp: 18, atk: 3.0, def: 0.8 },
    skills: [
      { id: "a1", name: "穿心箭", cd: 6, cost: 25, mult: 3.1, hits: 1, critBonus: 40, unlock: 1, desc: "310%·必暴倾向" },
      { id: "a2", name: "连射", cd: 9, cost: 40, mult: 0.95, hits: 4, unlock: 3, desc: "95%×4 伤害" },
      { id: "a3", name: "疾风步", cd: 13, cost: 45, mult: 1.5, hits: 1, shieldPct: 25, unlock: 5, desc: "150%+护盾" },
      { id: "a4", name: "万箭潮汐", cd: 18, cost: 70, mult: 1.35, hits: 6, unlock: 20, desc: "大招 135%×6" },
      { id: "a5", name: "鲲鹏展翅", cd: 16, cost: 50, mult: 1.6, hits: 5, critBonus: 20, unlock: 55, desc: "神魔技 160%×5" },
    ],
    jobs: [
      { id: "a-job-a", name: "疾风猎手", desc: "攻速+0.25 闪避+8%", flat: { spd: 0.25, dodge: 8 } },
      { id: "a-job-b", name: "狙击鲸手", desc: "暴击+15% 暴伤+60% 攻速-0.1", flat: { crit: 15, critDmg: 60, spd: -0.1 } },
    ],
    jobs2: [
      { id: "a2-a", name: "鲲鹏射手", desc: "攻速+0.35 攻击+15% 闪避+8%", pct: { atk: 15 }, flat: { spd: 0.35, dodge: 8 } },
      { id: "a2-b", name: "九尾神射", desc: "暴击+20% 暴伤+70% 技能伤害+15%", flat: { crit: 20, critDmg: 70 }, skillPct: 15 },
    ],
  },
  priest: {
    name: "牧师", desc: "治疗反伤，磨王最稳", color: "#d9a441",
    base: { hp: 135, atk: 15, def: 6, crit: 5, critDmg: 150, spd: 0.95, lifesteal: 0, dodge: 3 },
    grow: { hp: 21, atk: 2.9, def: 1.1 },
    skills: [
      { id: "p1", name: "圣光", cd: 5, cost: 25, mult: 2.4, hits: 1, healPct: 6, unlock: 1, desc: "240%+小回复" },
      { id: "p2", name: "治愈", cd: 12, cost: 45, mult: 0, hits: 0, healPct: 38, unlock: 3, desc: "回复38%生命" },
      { id: "p3", name: "审判", cd: 14, cost: 55, mult: 1.8, hits: 2, healPct: 10, unlock: 5, desc: "180%×2+回复" },
      { id: "p4", name: "神圣潮汐", cd: 20, cost: 70, mult: 3.8, hits: 1, healPct: 30, unlock: 20, desc: "大招 380%+回复30%" },
      { id: "p5", name: "麒麟赐福", cd: 18, cost: 55, mult: 3.2, hits: 2, healPct: 25, unlock: 55, desc: "神魔技 320%×2+回复" },
    ],
    jobs: [
      { id: "p-job-a", name: "圣光祭司", desc: "治疗效果+50% 生命+12% 防御+10%", pct: { hp: 12, def: 10 }, healMult: 1.5 },
      { id: "p-job-b", name: "审判祭司", desc: "攻击+15% 吸血+5% 反伤20%", pct: { atk: 15 }, flat: { lifesteal: 5 }, reflect: 20 },
    ],
    jobs2: [
      { id: "p2-a", name: "麒麟圣者", desc: "治疗+80% 生命+30% 防御+25%", pct: { hp: 30, def: 25 }, healMult: 1.8 },
      { id: "p2-b", name: "龙宫祭司", desc: "技能伤害+30% 吸血+12% 暴击+12%", flat: { lifesteal: 12, crit: 12 }, skillPct: 30 },
    ],
  },
};

export function jobOf(save: Save): JobDef | null {
  if (!save.cls || !save.job) return null;
  return CLASSES[save.cls].jobs.find((j) => j.id === save.job) ?? null;
}
/** 50 级二次转职分支（未二转返回 null） */
export function job2Of(save: Save): JobDef | null {
  if (!save.cls || !save.job2) return null;
  return CLASSES[save.cls].jobs2.find((j) => j.id === save.job2) ?? null;
}
export const JOB2_LV = 50;
/** 技能伤害倍率（一转/二转 skillPct + 数码图鉴每种+0.5% + 专武 skillPct，施放技能时乘到倍率上） */
export const skillMult = (save: Save) =>
  1 + ((jobOf(save)?.skillPct ?? 0) + (job2Of(save)?.skillPct ?? 0) +
    dex2Count(save) * 0.5 +
    artifactMods(save).skillPct + (wornSkin(save)?.mods.skillPct ?? 0) +
    (relicWornCount(save) >= 4 ? 10 : 0) +
    (save.lv >= 95 ? (save.talents["xianSkill"] ?? 0) * 3 : 0) +
    (save.mastery ?? 0) * MASTERY_SKILL_PCT) / 100; // 归墟4件共鸣技能+10%；仙阶御法+3%/级；v2.3.0 精通技能+0.25%/点
export const JOB_RESET_COST = (lv: number) => 2000 + lv * 100;
/** 二次转职重置（v2.3.0）：花珍珠重置二转分支，重置后可重选（UI 双击确认防误触） */
export const JOB2_RESET_PEARLS = 30;
export function resetJob2(save: Save): boolean {
  if (!save.job2 || (save.pearls || 0) < JOB2_RESET_PEARLS) return false;
  save.pearls -= JOB2_RESET_PEARLS;
  save.job2 = null;
  return true;
}

// —— 海洋生物图鉴：48 种真实物种 + 8 种山海经神兽（sprite -> 名称/科普），打死才点亮 ——
export const SPECIES: Record<string, { name: string; fact: string }> = {
  "mon-crab": { name: "螃蟹", fact: "十足目甲壳动物，横着走路，钳子能夹碎贝壳。" },
  "mon-jelly": { name: "水母", fact: "身体 95% 是水，没有大脑和心脏，靠触手毒刺捕食。" },
  "mon-puffer": { name: "河豚", fact: "受惊时吸水膨胀成刺球，体内含剧毒河豚毒素。" },
  "mon-shark": { name: "鲨鱼", fact: "软骨鱼类，牙齿一生不断更换，嗅觉极其灵敏。" },
  "mon-squid": { name: "鱿鱼", fact: "十条腕足，会喷墨逃跑，眼睛结构与人类惊人相似。" },
  "mon-turtle": { name: "海龟", fact: "在地球上生活了上亿年，雌龟会回到出生地沙滩产卵。" },
  "mon-angler": { name: "鮟鱇鱼", fact: "深海鱼，头顶的发光诱饵用来吸引猎物自投罗网。" },
  "mon-octopus": { name: "章鱼", fact: "有三个心脏、蓝色血液，智商高，会开瓶盖和伪装。" },
  "mon-eel": { name: "电鳗", fact: "能放出最高约 860 伏电压，足以电晕一匹马。" },
  "mon-seahorse": { name: "海马", fact: "雄性海马负责怀孕生子，尾巴能卷住海草固定身体。" },
  "mon-lobster": { name: "龙虾", fact: "寿命可达上百年，靠触须和腿上的味觉感受器找食物。" },
  "mon-starfish": { name: "海星", fact: "没有大脑，断掉的腕足能再生，靠管足缓慢爬行。" },
  "mon-manta": { name: "蝠鲼", fact: "翼展可达 7 米，性情温顺，以浮游生物为食。" },
  "mon-urchin": { name: "海胆", fact: "浑身长刺保护自己，口器在身体下方，叫亚里士多德提灯。" },
  "mon-swordfish": { name: "剑鱼", fact: "上颌如长剑，游泳速度可达每小时 100 公里。" },
  "mon-hermit": { name: "寄居蟹", fact: "腹部柔软，要借住空贝壳，换壳是它一生大事。" },
  "mon-seasnake": { name: "海蛇", fact: "用肺呼吸却能在水下憋气数小时，毒性比陆地蛇更强。" },
  "mon-clam": { name: "砗磲贝", fact: "最大的双壳贝类可达 1 米多，体内能孕育珍珠。" },
  "mon-anemone": { name: "海葵", fact: "看似花朵其实是动物，触手有毒刺，与小丑鱼共生。" },
  "mon-orca": { name: "虎鲸", fact: "海豚科最大成员，智商高，家族群居，是海洋顶级猎手。" },
  "mon-mantis": { name: "螳螂虾", fact: "出拳速度如子弹，能击碎贝壳和水族箱玻璃。" },
  "mon-stonefish": { name: "石头鱼", fact: "伪装成礁石，背鳍毒刺是世界上最毒的鱼毒之一。" },
  "mon-hatchet": { name: "斧头鱼", fact: "深海鱼，腹部的发光器用来消除影子、躲避天敌。" },
  "mon-vampire": { name: "吸血乌贼", fact: "名字吓人，其实吃海洋雪，眼睛在深海中发蓝光。" },
  "mon-dolphin": { name: "海豚", fact: "用回声定位探路，睡觉时大脑一半休息一半清醒。" },
  "mon-narwhal": { name: "独角鲸", fact: "长牙其实是螺旋状的犬齿，可长达 3 米。" },
  "mon-bluewhale": { name: "蓝鲸", fact: "地球史上最大动物，心脏有一辆小汽车那么大。" },
  "mon-spermwhale": { name: "抹香鲸", fact: "潜水可达 2000 米深，与巨型乌贼在深海搏斗。" },
  "mon-whaleshark": { name: "鲸鲨", fact: "最大的鱼，性情温顺，张大嘴过滤浮游生物。" },
  "mon-greatwhite": { name: "大白鲨", fact: "顶级猎手，跃出水面捕食海豹的画面十分震撼。" },
  "mon-hammerhead": { name: "锤头鲨", fact: "锤形头让眼睛视野更广，还能感应猎物的电场。" },
  "mon-giantsquid": { name: "巨型乌贼", fact: "深海巨兽，眼睛直径可达 30 厘米，是已知最大。" },
  "mon-clownfish": { name: "小丑鱼", fact: "与海葵共生，群体里最大的那条会变成雌性。" },
  "mon-tang": { name: "蓝倒吊", fact: "尾柄有锋利的棘刺，受惊时会竖起来自卫。" },
  "mon-sunfish": { name: "翻车鱼", fact: "最重的硬骨鱼，常侧躺在海面晒太阳。" },
  "mon-oarfish": { name: "皇带鱼", fact: "最长的硬骨鱼可达 11 米，古人以为它是海龙。" },
  "mon-flyingfish": { name: "飞鱼", fact: "用大胸鳍滑翔出水面，能飞数百米躲避天敌。" },
  "mon-tuna": { name: "金枪鱼", fact: "一生不停游泳，速度极快，体温高于海水。" },
  "mon-moray": { name: "裸胸鳝", fact: "躲在礁洞里，喉咙里还有第二副咽颌帮忙吞食。" },
  "mon-nautilus": { name: "鹦鹉螺", fact: "活化石，螺旋壳内有许多气室调节浮力。" },
  "mon-kingcrab": { name: "帝王蟹", fact: "其实不是真螃蟹，只有六条步足，栖息在冷水海底。" },
  "mon-horseshoe": { name: "鲎", fact: "4 亿年前的活化石，蓝色血液能检测细菌毒素。" },
  "mon-seacucumber": { name: "海参", fact: "受惊时会吐出内脏迷惑天敌，之后还能再生。" },
  "mon-moonjelly": { name: "海月水母", fact: "伞盖上有四个马蹄形生殖腺，毒性很弱。" },
  "mon-manowar": { name: "僧帽水母", fact: "其实是许多个体的群落，触手可长达 10 米。" },
  "mon-seaangel": { name: "裸海蝶", fact: "海天使，半透明的小海螺，靠翅膀在水中飞翔。" },
  "mon-isopod": { name: "巨型等足虫", fact: "深海大号潮虫，可长到 50 厘米，能几年不吃东西。" },
  "mon-ammonite": { name: "菊石", fact: "已灭绝的头足类，螺旋壳化石是古海洋的见证。" },
  "mon-dragonking": { name: "东海龙王·敖广", fact: "四海龙王之首，司掌东海风雨，龙宫之主。" },
  "mon-ninefox": { name: "九尾狐", fact: "《山海经》青丘之兽，九尾，食之不蛊。" },
  "mon-qilin": { name: "麒麟", fact: "仁兽，出现预示祥瑞，蹄不践生草。" },
  "mon-phoenix": { name: "凤凰", fact: "百鸟之王，非梧桐不栖，非练实不食。" },
  "mon-xuanwu": { name: "玄武", fact: "北方之神，龟蛇合体，司掌水与长生。" },
  "mon-kunpeng": { name: "鲲鹏", fact: "北冥有鱼其名为鲲，化而为鸟其名为鹏，扶摇九万里。" },
  "mon-taotie": { name: "饕餮", fact: "《山海经》贪食之兽，有首无身，好吃好喝。" },
  "mon-zhulong": { name: "烛龙", fact: "睁眼为昼闭眼为夜，吹气为冬呼气为夏。" },
};
export const SPECIES_KEYS = Object.keys(SPECIES);
/** 已点亮图鉴种数；每种永久攻击/生命 +0.25%，集齐 56 种 +14% */
export const dexCount = (save: Save) => SPECIES_KEYS.filter((k) => (save.dex[k] ?? 0) > 0).length;

// —— 异次元海域·数码图鉴（第二套）：裂缝秘境专属，打死点亮，技能伤害+0.5%/种 ——
export const DIGI_SPECIES: Record<string, { name: string; fact: string }> = {
  "digi-gear": { name: "齿轮兽", fact: "异次元机械生命，齿轮转速决定心情。" },
  "digi-pixel": { name: "像素龙", fact: "由发光方块拼成的龙，掉帧时会闪烁。" },
  "digi-circuit": { name: "电路章鱼", fact: "触手是 USB 接口，插上就能充电。" },
  "digi-ghost": { name: "数据幽灵", fact: "被删除文件的怨念，身上写满二进制。" },
  "digi-virus": { name: "病毒蜘蛛", fact: "异次元病毒实体化，眼睛是感染标志。" },
  "digi-mechawhale": { name: "机械鲸", fact: "异次元的鲸鱼机甲，喷气推进巡游数据海。" },
  "digi-neon": { name: "霓虹蝶", fact: "翅膀是全息投影，扇动时掉落光尘。" },
  "digi-cube": { name: "核心魔方兽", fact: "异次元核心守卫，魔方转对了会开门。" },
};
export const DIGI_KEYS = Object.keys(DIGI_SPECIES);
/** 已点亮数码图鉴种数；每种技能伤害 +0.5%，集齐 8 种 +4% */
export const dex2Count = (save: Save) => DIGI_KEYS.filter((k) => (save.dex2?.[k] ?? 0) > 0).length;
/** 空间裂缝：推关胜利后 3% 概率出现（10 关后），可选进入秘境或绕开 */
export const RIFT = { chance: 0.03, minStage: 10 };

// —— 职业专武 + 隐藏神器定海神针（v1.6.0《双神器》）——
// 专武：龙宫通关 20% 掉本职业专武、否则碎片+2；裂缝通关 10%、否则碎片+1；10 碎片兑换。
// 定海神针：奇遇三线索集齐后龙宫面板解锁试炼，通关必得，全职业可装。
export interface ArtifactDef {
  name: string; icon: string; cls: ClassKey | null; desc: string;
  slot: SlotKey; // v2.1.0：神器所在部位（专武/定海神针=武器，其余为头盔/铠甲/鞋子/饰品）
  costTide?: number; // v2.1.0：归墟潮晶兑换价（非武器神器，龙宫面板兑换，每件限购 1 件）
  mods: { skillPct?: number; crit?: number; critDmg?: number; spdPct?: number; healPct?: number; bossPct?: number;
    atkPct?: number; hpPct?: number; defPct?: number; dodge?: number; lifesteal?: number; expGoldPct?: number };
}
export const ARTIFACTS: Record<ArtifactKey, ArtifactDef> = {
  warrior: { slot: "weapon", name: "龙王戟", icon: "weapon-warrior", cls: "warrior",
    desc: "战士专武：技能伤害+25%，暴伤+30%", mods: { skillPct: 25, critDmg: 30 } },
  mage: { slot: "weapon", name: "烛龙杖", icon: "weapon-mage", cls: "mage",
    desc: "法师专武：技能伤害+30%，暴击+10%", mods: { skillPct: 30, crit: 10 } },
  archer: { slot: "weapon", name: "鲲鹏弓", icon: "weapon-archer", cls: "archer",
    desc: "弓手专武：攻速+15%，暴伤+40%", mods: { spdPct: 15, critDmg: 40 } },
  priest: { slot: "weapon", name: "麒麟杖", icon: "weapon-priest", cls: "priest",
    desc: "牧师专武：治疗+50%，技能伤害+20%", mods: { healPct: 50, skillPct: 20 } },
  needle: { slot: "weapon", name: "定海神针", icon: "weapon-needle", cls: null,
    desc: "隐藏神器：对Boss/副本/秘境增伤+30%，每12秒定海一击500%；主动释放群体晕眩3秒打断暴走（冷却30秒）", mods: { bossPct: 30 } },
  // v2.1.0《归墟潮汐》非武器神器：杀归墟异兽攒潮晶在龙宫面板兑换，每件限购 1 件；
  // 穿戴 2 件共鸣攻击/生命+5%，4 件再加技能伤害+10%、暴伤+20%
  tidecrown: { slot: "helm", name: "归墟潮冠", icon: "artifact-tidecrown", cls: null, costTide: 60,
    desc: "归墟神器·头盔：生命+12%，暴击+5%", mods: { hpPct: 12, crit: 5 } },
  whalearmor: { slot: "armor", name: "鲸落神铠", icon: "artifact-whalearmor", cls: null, costTide: 60,
    desc: "归墟神器·铠甲：防御+20%，生命+8%，吸血+3%", mods: { defPct: 20, hpPct: 8, lifesteal: 3 } },
  tideboots: { slot: "boots", name: "逐潮神靴", icon: "artifact-tideboots", cls: null, costTide: 60,
    desc: "归墟神器·鞋子：攻速+10%，闪避+6%", mods: { spdPct: 10, dodge: 6 } },
  tideheart: { slot: "charm", name: "潮汐之心", icon: "artifact-tideheart", cls: null, costTide: 80,
    desc: "归墟神器·饰品：技能伤害+8%，经验/金币+10%，暴伤+20%", mods: { skillPct: 8, expGoldPct: 10, critDmg: 20 } },
};
/** v2.1.0 非武器神器清单（龙宫面板兑换区按此序展示） */
export const RELIC_KEYS: ArtifactKey[] = ["tidecrown", "whalearmor", "tideboots", "tideheart"];
/** 身上穿戴的全部神器（武器+四部位，v2.1.0 起神器特效全部位叠加结算） */
export function wornArtifacts(save: Save): { key: ArtifactKey; def: ArtifactDef }[] {
  const out: { key: ArtifactKey; def: ArtifactDef }[] = [];
  for (const slot of SLOT_KEYS) {
    const kind = save.gear?.[slot]?.artifact;
    if (kind && ARTIFACTS[kind]) out.push({ key: kind, def: ARTIFACTS[kind] });
  }
  return out;
}
/** 全部穿戴神器的特效合计（缺省 0，结算处直接取数不用判空） */
export function artifactMods(save: Save): Required<ArtifactDef["mods"]> {
  const out: Required<ArtifactDef["mods"]> = {
    skillPct: 0, crit: 0, critDmg: 0, spdPct: 0, healPct: 0, bossPct: 0,
    atkPct: 0, hpPct: 0, defPct: 0, dodge: 0, lifesteal: 0, expGoldPct: 0,
  };
  for (const { def } of wornArtifacts(save)) {
    for (const k of Object.keys(out) as (keyof typeof out)[]) out[k] += def.mods[k] ?? 0;
  }
  return out;
}
/** 穿戴中的非武器神器件数（共鸣：2 件攻/命+5%，4 件技能+10%暴伤+20%） */
export const relicWornCount = (save: Save) =>
  wornArtifacts(save).filter(({ key }) => RELIC_KEYS.includes(key)).length;
/** 是否已拥有某件非武器神器（身上或背包，限购判定；v2.4.8 神器可手动卖/分解，卖掉后可再兑换） */
export const hasRelic = (save: Save, key: ArtifactKey) =>
  [...SLOT_KEYS.map((slot) => save.gear?.[slot]), ...(save.bag ?? [])]
    .some((i) => i?.artifact === key);
export const relicOwnedCount = (save: Save) => RELIC_KEYS.filter((k) => hasRelic(save, k)).length;
/** 装备是否手动锁定（v2.0.16，v2.4.8 神器取消恒锁定）：锁定防手动卖/分解，
 *  不妨碍穿戴、强化与洗练；神器与普通装备一样可手动锁定/解锁。 */
export const isItemLocked = (item: Item | null | undefined): boolean =>
  !!item && !!item.locked;
/** 自动处理保护（v2.4.8）：自动出售/一键分解/一键卖不如身上的/满包腾位
 *  永不碰手动锁定装备与神器——神器只能玩家在背包里手动两步确认卖/分解，
 *  重复神器另有一键清理（duplicateArtifacts，保留穿戴/最强一件）。 */
export const isAutoProtected = (item: Item | null | undefined): boolean =>
  !!item && (!!item.locked || !!item.artifact);
/** 某件神器在身上+背包的总件数（手动卖/分解确认时明示是不是最后一件） */
export const artifactCopyCount = (save: Save, key: ArtifactKey): number =>
  [...SLOT_KEYS.map((slot) => save.gear?.[slot]), ...(save.bag ?? [])]
    .filter((i) => i?.artifact === key).length;
/** 背包里的重复神器（v2.4.8 一键清理目标）：每种神器保留一件——身上穿着
 *  的算保留件（背包同种全是重复），没穿则保留背包里最强（战力+强化）一件；
 *  手动锁定的跳过不清理。解决专武反复掉落把背包堵满（如 38 件龙王戟）。 */
export function duplicateArtifacts(save: Save): Item[] {
  const worn = new Set(wornArtifacts(save).map(({ key }) => key));
  const byKey = new Map<ArtifactKey, Item[]>();
  for (const item of save.bag ?? []) {
    if (!item.artifact) continue;
    if (item.locked) { worn.add(item.artifact); continue; } // 锁定件算保留件
    const list = byKey.get(item.artifact) ?? [];
    list.push(item);
    byKey.set(item.artifact, list);
  }
  const out: Item[] = [];
  for (const [key, list] of byKey) {
    if (worn.has(key)) { out.push(...list); continue; }
    if (list.length <= 1) continue;
    const keep = list.reduce((a, i) =>
      gearScore(i) + i.enh * 1000 > gearScore(a) + a.enh * 1000 ? i : a);
    out.push(...list.filter((i) => i.id !== keep.id));
  }
  return out;
}
/** 当前穿戴的武器神器定义（专武/定海神针），没穿返回 null；全部位合计见 artifactMods */
export function artifactOf(save: Save): ArtifactDef | null {
  const kind = save.gear?.weapon?.artifact;
  return kind && ARTIFACTS[kind] ? ARTIFACTS[kind] : null;
}
/** 神器治疗倍率（麒麟杖 healPct，技能治疗结算时乘） */
/** 身上/背包里是否持有定海神针（v2.0.14：误卖后试炼可再得，结算按持有判定而非首通标记） */
export const hasNeedle = (save: Save) =>
  [save.gear?.weapon, ...(save.bag ?? [])].some((i) => i?.artifact === "needle");
export const artifactHealMult = (save: Save) => 1 + artifactMods(save).healPct / 100;
/** 定海神针副本增伤：对 Boss/精英/小队战（龙宫/秘境/试炼）目标 +30% */
export const artifactBossMult = (save: Save, mon: Monster, inSquad: boolean) =>
  mon.boss || mon.elite || inSquad
    ? 1 + (artifactMods(save).bossPct + (wornSkin(save)?.mods.bossPct ?? 0)) / 100 : 1;
/** 定海神针奇遇线索：深海奇遇选第一项参与即得（救小鲸/祭坛献祭/开沉船宝箱） */
export const NEEDLE_CLUES: Record<string, string> = {
  whale: "鲸群报恩", altar: "祭坛铭文", chest: "航海图残页",
};
export const NEEDLE_CLUE_KEYS = Object.keys(NEEDLE_CLUES);

// —— 鲸鱼娘皮肤衣橱（v1.6.1）：8 套主题×四职业立绘，霓裳碎片兑换，部分带解锁条件 ——
// 每收集 1 套攻击/生命+1%；穿戴套另有专属加成（进 totalStats/skillMult/greedMult/boss 增伤结算）
export interface SkinDef {
  id: string; name: string; cost: number; desc: string; modDesc: string;
  mods: { expGoldPct?: number; dodge?: number; bossPct?: number; critDmg?: number;
    hpPct?: number; skillPct?: number; atkPct?: number;
    crit?: number; lifesteal?: number; spdPct?: number; defPct?: number };
  costTide?: number; // v2.1.0：新时装另需归墟潮晶（杀归墟异兽攒）
  cond?: string; condKey?: "dungeon" | "dex2" | "dex3" | "dex4" | "reinc" | "dungeon10";
}
export const SKINS: SkinDef[] = [
  { id: "coral", name: "珊瑚公主", cost: 30, desc: "粉色珊瑚裙+贝壳皇冠", mods: { expGoldPct: 5 }, modDesc: "经验/金币+5%" },
  { id: "abyss", name: "深渊夜行", cost: 60, desc: "深蓝夜行装+灯笼鱼提灯", mods: { dodge: 3 }, modDesc: "闪避+3%" },
  { id: "dragon", name: "龙宫华服", cost: 100, desc: "红金龙纹华服+龙角发饰", mods: { bossPct: 3 }, modDesc: "副本/Boss增伤+3%", cond: "通关龙宫副本", condKey: "dungeon" },
  { id: "flame", name: "烛龙炎舞", cost: 100, desc: "火焰羽衣+烛龙尾饰", mods: { critDmg: 10 }, modDesc: "暴伤+10%" },
  { id: "ice", name: "北海冰雪", cost: 80, desc: "冰蓝毛绒斗篷+雪花发卡", mods: { hpPct: 5 }, modDesc: "生命+5%" },
  { id: "neon", name: "异次元霓虹", cost: 120, desc: "数码赛博霓虹外套+耳机", mods: { skillPct: 5 }, modDesc: "技能伤害+5%", cond: "点亮全部数码图鉴", condKey: "dex2" },
  { id: "golden", name: "黄金鲸歌", cost: 200, desc: "金色礼服+黄金鲸尾", mods: { expGoldPct: 10 }, modDesc: "经验/金币+10%" },
  { id: "yaochi", name: "瑶池仙子", cost: 300, desc: "仙气飘带+蟠桃花饰", mods: { atkPct: 5, hpPct: 5 }, modDesc: "攻击/生命+5%", cond: "集齐神话龙图鉴", condKey: "dex3" },
  // v2.1.0《归墟潮汐》新时装 4 套：霓裳碎片+归墟潮晶双币兑换，衣橱扩到 12 套
  { id: "starlight", name: "星潮歌姬", cost: 150, costTide: 30, desc: "星月礼服+鲸尾裙摆", mods: { expGoldPct: 10, critDmg: 15 }, modDesc: "经验/金币+10% 暴伤+15%" },
  { id: "whalefall", name: "鲸落守望", cost: 180, costTide: 50, desc: "鲸骨华服+浮游微光", mods: { hpPct: 8, defPct: 10, dodge: 3 }, modDesc: "生命+8% 防御+10% 闪避+3%", cond: "通关龙宫副本10次", condKey: "dungeon10" },
  { id: "tide", name: "归墟祭司", cost: 120, costTide: 40, desc: "潮纹祭袍+贝壳冠饰", mods: { skillPct: 8, bossPct: 5, spdPct: 5 }, modDesc: "技能伤害+8% 副本/Boss增伤+5% 攻速+5%", cond: "集齐归墟异兽图鉴", condKey: "dex4" },
  { id: "chaos", name: "混沌轮回", cost: 200, costTide: 60, desc: "黑红魔装+轮回魔角", mods: { atkPct: 8, crit: 8, lifesteal: 4 }, modDesc: "攻击+8% 暴击+8% 吸血+4%", cond: "完成1次轮回", condKey: "reinc" },
];
export function skinCount(save: Save): number {
  return SKINS.filter((k) => save.skins?.[k.id]).length;
}
export function wornSkin(save: Save): SkinDef | null {
  return SKINS.find((k) => k.id === save.skin && save.skins?.[k.id]) ?? null;
}
export function skinUnlocked(save: Save, skin: SkinDef): boolean {
  if (!skin.condKey) return true;
  if (skin.condKey === "dungeon") return (save.dungeon?.clears ?? 0) >= 1;
  if (skin.condKey === "dungeon10") return (save.dungeon?.clears ?? 0) >= 10;
  if (skin.condKey === "dex2") return dex2Count(save) >= DIGI_KEYS.length;
  if (skin.condKey === "dex4") return dex4Count(save) >= GUIXU_KEYS.length;
  if (skin.condKey === "reinc") return (save.reinc ?? 0) >= 1;
  return dex3Count(save) >= DRAGON_KEYS.length;
}

// —— 神话龙图鉴（第三套）：无尽深渊怪物池 + 龙宫龙王轮换，打死点亮，每种暴伤+2% ——
export const DRAGON_SPECIES: Record<string, { name: string; fact: string }> = {
  "dragon-aoqin": { name: "南海龙王·敖钦", fact: "四海龙王之一，司掌南海，性烈如火。" },
  "dragon-aorun": { name: "西海龙王·敖闰", fact: "四海龙王之一，司掌西海，雷电随行。" },
  "dragon-aoshun": { name: "北海龙王·敖顺", fact: "四海龙王之一，司掌北海，冰封万里。" },
  "dragon-yinglong": { name: "应龙", fact: "有翼之龙，曾助黄帝战蚩尤，司掌风雨。" },
  "dragon-qinglong": { name: "青龙", fact: "四象之首，东方木神，春生万物。" },
  "dragon-chilong": { name: "螭龙", fact: "无角水龙，潜行深海，迅捷如刺客。" },
  "dragon-qiulong": { name: "虬龙", fact: "有角幼龙，力大无穷，憨态可掬。" },
  "dragon-yazi": { name: "睚眦", fact: "龙之九子，嗜杀好斗，口衔宝剑。" },
};
export const DRAGON_KEYS = Object.keys(DRAGON_SPECIES);
/** 已点亮神话龙图鉴种数；每种暴伤 +2%，集齐 8 种 +16% */
export const dex3Count = (save: Save) => DRAGON_KEYS.filter((k) => (save.dex3?.[k] ?? 0) > 0).length;

// —— 归墟异兽图鉴（第四套，v2.1.0《归墟潮汐》）：鲸语唱响后归墟海眼开启，
// 8 种异兽混入六海域（每区 1 种）/龙宫（樽链祭司、不死水母祭司）/无尽深渊/魔域，
// 打死点亮每种攻速+0.75%（集齐+6%）；击杀掉归墟潮晶，兑换非武器神器与新时装 ——
export const GUIXU_SPECIES: Record<string, { name: string; fact: string }> = {
  "guixu-axolotl": { name: "六角潮龙", fact: "六角恐龙能再生四肢、心脏甚至部分大脑，一生保持幼体模样。" },
  "guixu-seadragon": { name: "叶海龙", fact: "浑身叶状附肢伪装成海藻漂浮，游动时几乎看不见它在动。" },
  "guixu-blanket": { name: "毯章鱼", fact: "雌性毯子章鱼腕间有毯状薄膜，张开如披风，还会借用水母触手防身。" },
  "guixu-fangtooth": { name: "尖牙鱼", fact: "深海尖牙鱼的牙齿相对身体比例为所有鱼类最大，长到合不拢嘴。" },
  "guixu-jelly": { name: "不死水母", fact: "灯塔水母能返老还童变回水螅体，理论上可以永生不死。" },
  "guixu-ghostshark": { name: "幽灵鲨", fact: "银鲛生活在深海，头顶有可伸缩的棒状发光器，眼睛像幽灵。" },
  "guixu-salp": { name: "樽链兽", fact: "樽海鞘首尾相连成发光长链，整条链一起过滤海水吃浮游生物。" },
  "guixu-tidebeast": { name: "归墟海眼兽", fact: "守望归墟海眼的潮汐巨兽，额头漩涡眼能看穿一切洋流，潮晶由它守护。" },
};
export const GUIXU_KEYS = Object.keys(GUIXU_SPECIES);
/** 已点亮归墟异兽图鉴种数；每种攻速 +0.75%，集齐 8 种 +6% */
export const dex4Count = (save: Save) => GUIXU_KEYS.filter((k) => (save.dex4?.[k] ?? 0) > 0).length;
/** 归墟潮晶掉落：普通异兽+1，精英/Boss+2，黄金异兽再+2（首点亮另+5，结算见 App） */
export const tideDropFor = (mon: Monster): number =>
  GUIXU_SPECIES[mon.sprite] ? (mon.boss || mon.elite ? 2 : 1) + (mon.golden ? 2 : 0) : 0;
/** 四海龙王：龙宫第 5 波按日期种子轮换 */
export const DRAGON_KINGS = [
  { name: "东海龙王·敖广", sprite: "mon-dragonking" },
  { name: "南海龙王·敖钦", sprite: "dragon-aoqin" },
  { name: "西海龙王·敖闰", sprite: "dragon-aorun" },
  { name: "北海龙王·敖顺", sprite: "dragon-aoshun" },
];
export function dragonKingOf(today: string) {
  let seed = 0;
  for (let i = 0; i < today.length; i++) seed = (seed * 31 + today.charCodeAt(i)) >>> 0;
  return DRAGON_KINGS[seed % DRAGON_KINGS.length] ?? DRAGON_KINGS[0]!;
}

// —— 五行龙珠 + 二周目瑶池仙宫（v1.7.0）——
// 屠对应神话龙 30% 掉龙珠，重复转龙珠精华（3 精华换缺珠）；集齐挑战通天神龟，
// 胜利开启二周目：神龟脚下存档点往返上下界，天界按 60+关强度血×8 攻×3.2 奖励×5（v2.0.11），
// 天界胜利攒仙力，回下界 10% 反哺攻击/生命（上限 +60%）。
export interface OrbDef { id: string; name: string; sprite: string; from: string; color: string }
export const ORBS: OrbDef[] = [
  { id: "metal", name: "金龙珠", sprite: "dragon-aorun", from: "西海龙王·敖闰", color: "#f2c94c" },
  { id: "wood", name: "木龙珠", sprite: "dragon-qinglong", from: "青龙", color: "#4caf6d" },
  { id: "water", name: "水龙珠", sprite: "mon-dragonking", from: "东海龙王·敖广", color: "#3f8fd2" },
  { id: "fire", name: "火龙珠", sprite: "dragon-aoqin", from: "南海龙王·敖钦", color: "#e8574d" },
  { id: "earth", name: "土龙珠", sprite: "dragon-qiulong", from: "虬龙", color: "#c98a3d" },
];
export const orbCount = (save: Save) => ORBS.filter((o) => save.orbs?.[o.id]).length;
export const HEAVEN_ZONES = ["云海天门", "瑶池", "蟠桃园", "凌霄宝殿"];
export const HEAVEN_MONSTERS = [
  { name: "云鹤仙使", sprite: "heaven-crane" }, { name: "蟠桃仙子", sprite: "heaven-peach" },
  { name: "雷公童子", sprite: "heaven-thunder" }, { name: "月宫玉兔", sprite: "heaven-rabbit" },
  { name: "跃龙门锦鲤", sprite: "heaven-koi" }, { name: "风伯", sprite: "heaven-wind" },
  { name: "星官", sprite: "heaven-star" },
];
/** 仙力反哺下界的攻击/生命百分比（仙力×10%，上限 +60%） */
export const xianliBackPct = (save: Save) => Math.min(60, (save.ng?.xianli ?? 0) * 0.1);
/** 有效最高关：二周目期间 stage/maxStage 是天界进度，下界解锁判定用备份的下界最高关 */
export const effectiveMaxStage = (save: Save) =>
  Math.max(save.maxStage, save.ng?.homeMax ?? 0);
/** 奖励关卡：二周目天界关卡从 1 重新计，掉落/奇遇/悬赏等奖励按 60+天界关 结算，
 *  免得天界前期掉 Lv1 装备、奇遇奖励缩水（v1.8.8 试玩修复） */
export const rewardStage = (save: Save) => (save.realm === 2 ? 60 + save.stage : save.stage);
/** 单只普通怪的经验/金币基数（精英/Boss/黄金怪/天界/轮回再叠倍率，
 *  见 monsterFor）。事件与悬赏的金币/经验也锚定这里按「几只怪的
 *  收入」定价（v2.4.7）：旧公式 1.04^关卡 vs 收入 1.03^关卡，无尽
 *  深渊越深事件价越离谱（428 关=112 只怪收入），锚定后全关卡恒定
 *  性价比，主线价格与旧版基本一致。 */
const monExpBase = (s: number) => (10 + 1.6 * s) * Math.pow(1.028, s - 1);
const monGoldBase = (s: number) => (6 + 2.2 * s) * Math.pow(1.03, s - 1);

// —— 区域与关卡：6 区域 × 10 关，每区 8 种怪物，无尽深渊抽全图鉴 48 种 ——
export interface ZoneDef {
  name: string; filter: string; setName: string;
  boss: { name: string; sprite: string };
  monsters: { name: string; sprite: string }[];
  intro: string[]; bossStory: string[];
}
export const ZONES: ZoneDef[] = [
  {
    name: "浅滩", filter: "", setName: "潮汐",
    boss: { name: "浅滩帝王蟹", sprite: "mon-kingcrab" },
    monsters: [
      { name: "礁石蟹", sprite: "mon-crab" }, { name: "浪花水母", sprite: "mon-jelly" },
      { name: "刺豚", sprite: "mon-puffer" }, { name: "寄居蟹", sprite: "mon-hermit" },
      { name: "海星", sprite: "mon-starfish" }, { name: "小丑鱼", sprite: "mon-clownfish" },
      { name: "蓝倒吊", sprite: "mon-tang" }, { name: "飞鱼", sprite: "mon-flyingfish" },
      { name: "潮汐六角龙", sprite: "guixu-axolotl" },
    ],
    intro: ["鲸语——巨鲸与大海对话的歌——在一夜之间失落了，潮汐变得狂暴。", "鲸鱼娘睁开眼睛，浅滩的海怪全都红了眼。她握紧武器：先把浅滩夺回来。"],
    bossStory: ["帝王蟹堵在浅滩出口，巨钳里夹着一枚发光的碎片。", "那是鲸语的碎片！打败它，夺回第一块碎片。"],
  },
  {
    name: "珊瑚林", filter: "hue-rotate(-38deg) saturate(1.25)", setName: "珊瑚",
    boss: { name: "章鱼女王", sprite: "mon-octopus" },
    monsters: [
      { name: "珊瑚鱿", sprite: "mon-squid" }, { name: "毒水母", sprite: "mon-jelly" },
      { name: "珊瑚龟", sprite: "mon-turtle" }, { name: "海葵", sprite: "mon-anemone" },
      { name: "珍珠贝", sprite: "mon-clam" }, { name: "海马骑士", sprite: "mon-seahorse" },
      { name: "海蛇", sprite: "mon-seasnake" }, { name: "海月水母", sprite: "mon-moonjelly" },
      { name: "叶海龙", sprite: "guixu-seadragon" },
    ],
    intro: ["珊瑚林深处传来女王的笑声，她扣押了第二枚鲸语碎片。", "毒水母的触须在暗处摇曳，鲸鱼娘深吸一口气，游了进去。"],
    bossStory: ["章鱼女王戴着王冠，八条腕足卷着碎片与财宝。", "「想要鲸语？先问问我的腕足答不答应！」"],
  },
  {
    name: "沉船墓场", filter: "sepia(.55) hue-rotate(-18deg) brightness(.82)", setName: "沉船",
    boss: { name: "沉船船长·大白鲨", sprite: "mon-greatwhite" },
    monsters: [
      { name: "沉船海参", sprite: "mon-seacucumber" }, { name: "裸海蝶", sprite: "mon-seaangel" },
      { name: "沉船翻车鱼", sprite: "mon-sunfish" }, { name: "骸骨鲨", sprite: "mon-shark" },
      { name: "石头鱼", sprite: "mon-stonefish" }, { name: "沉船鹦鹉螺", sprite: "mon-nautilus" },
      { name: "鲎", sprite: "mon-horseshoe" }, { name: "菊石", sprite: "mon-ammonite" },
      { name: "沉船毯章鱼", sprite: "guixu-blanket" },
    ],
    intro: ["无数沉船躺在海底，宝藏与诅咒一起沉睡。", "碎片的光在船舱深处闪烁，亡者的低语在耳边徘徊。"],
    bossStory: ["大白鲨从旗舰残骸中冲出，齿间卡着第三枚碎片。", "船长的诅咒：夺宝者，永沉海底！"],
  },
  {
    name: "深渊", filter: "brightness(.52) hue-rotate(28deg) saturate(1.1)", setName: "深渊",
    boss: { name: "深渊灯笼王", sprite: "mon-angler" },
    monsters: [
      { name: "灯笼鱼", sprite: "mon-angler" }, { name: "深海鱿", sprite: "mon-squid" },
      { name: "深渊皇带鱼", sprite: "mon-oarfish" }, { name: "深渊抹香鲸", sprite: "mon-spermwhale" },
      { name: "斧头鱼", sprite: "mon-hatchet" }, { name: "吸血乌贼", sprite: "mon-vampire" },
      { name: "巨型等足虫", sprite: "mon-isopod" }, { name: "巨型乌贼", sprite: "mon-giantsquid" },
      { name: "深渊尖牙鱼", sprite: "guixu-fangtooth" },
    ],
    intro: ["光在这里被黑暗吞没，只剩灯笼鱼的诱饵在闪烁。", "第四枚碎片的光，是深渊里唯一不属于猎食者的光。"],
    bossStory: ["深渊灯笼王的巨口张开，碎片就挂在它的灯笼上。", "黑暗中，只有一战能夺回光明。"],
  },
  {
    name: "熔岩海沟", filter: "hue-rotate(-62deg) saturate(1.5) brightness(.9)", setName: "熔核",
    boss: { name: "熔核螳螂虾", sprite: "mon-mantis" },
    monsters: [
      { name: "熔岩锤头鲨", sprite: "mon-hammerhead" }, { name: "火水母", sprite: "mon-jelly" },
      { name: "熔核刺豚", sprite: "mon-puffer" }, { name: "熔岩龙虾", sprite: "mon-lobster" },
      { name: "海胆", sprite: "mon-urchin" }, { name: "电鳗", sprite: "mon-eel" },
      { name: "裸胸鳝", sprite: "mon-moray" }, { name: "僧帽水母", sprite: "mon-manowar" },
      { name: "熔核不死水母", sprite: "guixu-jelly" },
    ],
    intro: ["海沟正在喷发，熔岩与海水相撞，蒸汽冲天。", "第五枚碎片被熔核螳螂虾拖进了滚烫的巢穴。"],
    bossStory: ["熔核螳螂虾的铁拳裹着熔岩，碎片在它头顶发光。", "海水在沸腾——速战速决！"],
  },
  {
    name: "鲸落圣殿", filter: "brightness(1.12) hue-rotate(18deg) saturate(.85)", setName: "鲸落",
    boss: { name: "虎鲸守望者", sprite: "mon-orca" },
    monsters: [
      { name: "圣殿龟", sprite: "mon-turtle" }, { name: "星辉水母", sprite: "mon-jelly" },
      { name: "圣殿独角鲸", sprite: "mon-narwhal" }, { name: "守殿鲨", sprite: "mon-shark" },
      { name: "蝠鲼", sprite: "mon-manta" }, { name: "剑鱼", sprite: "mon-swordfish" },
      { name: "金枪鱼", sprite: "mon-tuna" }, { name: "海豚", sprite: "mon-dolphin" },
      { name: "圣殿幽灵鲨", sprite: "guixu-ghostshark" },
    ],
    intro: ["巨鲸的骸骨化作圣殿，最后一枚碎片供奉在鲸骨之心。", "守望者不会轻易交出碎片——它要确认来者配得上鲸语。"],
    bossStory: ["虎鲸守望者缓缓睁眼，整座圣殿都在震动。", "「集齐碎片者，证明你听得懂大海的歌。」"],
  },
];
export const STAGES_PER_ZONE = 10;
export const MAX_STAGE = ZONES.length * STAGES_PER_ZONE; // 60，之后无尽深渊
export const ENDING_STORY = [
  "六枚碎片合而为一，鲸语重新在海底响起，潮汐恢复了温柔。",
  "海怪们眼中的红光散去，巨鲸的歌声传遍每一个角落。",
  "鲸鱼娘笑了：这首歌，以后由我来唱。（无尽深渊已解锁，继续挑战更高层！）",
];

export const zoneOf = (stage: number) => Math.min(ZONES.length - 1, Math.floor((stage - 1) / STAGES_PER_ZONE));
export const isBossStage = (stage: number) => stage % STAGES_PER_ZONE === 0;
export const isEliteStage = (stage: number) => stage % STAGES_PER_ZONE === 5;
/** 本关需要击败的怪物数（精英/Boss 关最后一只为精英/Boss） */
export const stageNeed = (stage: number) => (isBossStage(stage) || isEliteStage(stage) ? 9 : 12);
export const recLv = (stage: number) => Math.min(LV_CAP, Math.round(2 + stage * 0.72));

// —— 装备 ——
export const SLOTS: Record<SlotKey, { name: string; main: StatKey; names: string[] }> = {
  weapon: { name: "武器", main: "atk", names: ["潮汐刃", "鲸骨剑", "珊瑚杖", "浪纹弓", "深海锤", "熔核矛", "圣殿权杖"] },
  helm: { name: "头盔", main: "hp", names: ["贝壳盔", "鲸须冠", "礁石帽", "珍珠冠", "熔岩盔"] },
  armor: { name: "铠甲", main: "def", names: ["鳞甲", "鲸皮甲", "珊瑚铠", "浪纹袍", "骨甲", "熔核铠"] },
  boots: { name: "鞋子", main: "dodge", names: ["踏浪靴", "礁行鞋", "流沙履", "疾风鳍"] },
  charm: { name: "饰品", main: "crit", names: ["鲸语坠", "珍珠链", "潮汐戒", "深海瞳", "熔核珠"] },
};
export const SLOT_KEYS = Object.keys(SLOTS) as SlotKey[];

export const RARITIES = [
  { name: "普通", color: "#9aa3ad", mult: 1.0, affixes: 0, weight: 45 },
  { name: "优秀", color: "#4caf6d", mult: 1.25, affixes: 1, weight: 30 },
  { name: "稀有", color: "#3f8fd2", mult: 1.6, affixes: 2, weight: 16 },
  { name: "史诗", color: "#9b59d0", mult: 2.1, affixes: 3, weight: 7 },
  { name: "传说", color: "#e8912d", mult: 2.8, affixes: 4, weight: 2 },
  { name: "神器", color: "#ff4757", mult: 3.2, affixes: 4, weight: 0 }, // 专武/定海神针专属，不随机掉落
];

const AFFIXES: { key: StatKey; min: number; max: number; perLv: number }[] = [
  { key: "atk", min: 2, max: 6, perLv: 0.35 },
  { key: "hp", min: 15, max: 40, perLv: 3 },
  { key: "def", min: 1, max: 4, perLv: 0.3 },
  { key: "crit", min: 2, max: 6, perLv: 0.12 },
  { key: "critDmg", min: 6, max: 16, perLv: 0.4 },
  { key: "lifesteal", min: 2, max: 5, perLv: 0.08 },
  { key: "dodge", min: 2, max: 5, perLv: 0.08 },
  { key: "spd", min: 0.03, max: 0.09, perLv: 0.003 },
];

/** 装备主属性基数（v2.5.0）：攻/血/防按真实等级线性，闪避/暴击等
 *  百分比主属性按压缩等级 gearPctLv；攻/血再乘等级成长×轮回倍率，
 *  防御不吃指数倍率（减伤公式 100/(100+def×6) 在分母，指数缩放
 *  会让玩家无敌），只随等级线性成长。Lv≤85 且 0 档时与旧版一致。 */
const gearMainBase = (key: StatKey, lv: number): number => {
  switch (key) {
    case "atk": return 3 + lv * 1.1;
    case "hp": return 30 + lv * 9;
    case "def": return 2 + lv * 0.9;
    case "dodge": return 2 + gearPctLv(lv) * 0.22;
    case "crit": return 3 + gearPctLv(lv) * 0.25;
    default: return 1;
  }
};
/** 攻/血的生成倍率（等级成长×轮回倍率），烘焙进装备属性 */
const gearFlatMult = (lv: number, reinc: number) =>
  gearPowerMult(lv) * gearReincMult(reinc);
/** 一条副词条的生成值：攻/血吃生成倍率，防御线性，百分比词条按
 *  压缩等级成长（v2.5.0，掉落/洗练共用同一公式） */
function rollAffixValue(
  aff: { key: StatKey; min: number; max: number; perLv: number },
  lv: number, rarityMult: number, reinc: number, rng: () => number,
): number {
  const effLv = aff.key === "atk" || aff.key === "hp" || aff.key === "def"
    ? lv : gearPctLv(lv);
  const v = (aff.min + rng() * (aff.max - aff.min) + aff.perLv * effLv) *
    (0.7 + rarityMult * 0.3);
  return aff.key === "atk" || aff.key === "hp" ? v * gearFlatMult(lv, reinc) : v;
}

export const STAT_NAMES: Record<StatKey, string> = {
  hp: "生命", atk: "攻击", def: "防御", crit: "暴击%", critDmg: "暴伤%",
  spd: "攻速", lifesteal: "吸血%", dodge: "闪避%",
};
/** 装备详情逐行展示顺序（主属性永远排第一行，其余按此序） */
export const STAT_ORDER: StatKey[] = ["atk", "hp", "def", "crit", "critDmg", "spd", "lifesteal", "dodge"];
export interface ItemStatRow {
  key: StatKey; isMain: boolean; base: number; value: number; // value = 计入强化加成后的生效值
}
/** 装备属性逐行：主属性在前、副词条在后；enhOverride 用于强化预览（+1 后的生效值） */
export function itemStatRows(item: Item, enhOverride?: number): ItemStatRow[] {
  const enh = enhOverride ?? item.enh;
  const main = SLOTS[item.slot].main;
  const keys = STAT_ORDER.filter((k) => (item.stats[k] ?? 0) > 0)
    .sort((a, b) => (a === main ? -1 : b === main ? 1 : 0));
  return keys.map((key) => {
    const base = item.stats[key] ?? 0;
    return { key, isMain: key === main, base, value: base * (1 + enh * 0.12) };
  });
}

/** 套装加成：2 件 / 4 件，按区域档位递增。攻/血固定值随穿戴件等级
 *  成长与轮回倍率缩放（v2.5.0 审计：旧固定值在深渊/高轮回档相对
 *  总属性归零），防御/暴击/暴伤保持固定值。lv=该套穿戴件最高等级 */
export function setBonus(
  setIdx: number, count: number, lv = 85, reinc = 0,
): Partial<Stats> {
  const t = setIdx;
  const out: Partial<Stats> = {};
  const flat = gearFlatMult(lv, reinc);
  if (count >= 2) { out.atk = (3 + 4 * t) * flat; out.hp = (30 + 55 * t) * flat; }
  if (count >= 4) { out.crit = 2 + t; out.critDmg = 8 + 7 * t; out.def = 2 + 3 * t; }
  return out;
}
export function setCounts(save: Save): number[] {
  const counts = ZONES.map(() => 0);
  for (const slot of SLOT_KEYS) {
    const item = save.gear[slot];
    if (item && item.set !== null && counts[item.set] !== undefined) counts[item.set] = (counts[item.set] ?? 0) + 1;
  }
  return counts;
}
export const setBonusText = (setIdx: number) =>
  `2件 攻击+${3 + 4 * setIdx} 生命+${30 + 55 * setIdx}（攻/血随装备等级与轮回档位缩放）；4件 暴击+${2 + setIdx}% 暴伤+${8 + 7 * setIdx}% 防御+${2 + 3 * setIdx}`;

// —— 天赋 ——
export interface TalentDef { id: string; name: string; desc: string; unlockLv?: number }
export const TALENTS: TalentDef[] = [
  { id: "atk", name: "攻击强化", desc: "攻击+3%/级" },
  { id: "hp", name: "生命强化", desc: "生命+4%/级" },
  { id: "def", name: "防御强化", desc: "防御+4%/级" },
  { id: "crit", name: "暴击强化", desc: "暴击+1.5%/级" },
  { id: "critDmg", name: "暴伤强化", desc: "暴伤+6%/级" },
  { id: "lifesteal", name: "吸血强化", desc: "吸血+1%/级" },
  { id: "dodge", name: "闪避强化", desc: "闪避+1.2%/级" },
  { id: "greed", name: "寻宝直觉", desc: "经验与金币+4%/级" },
  // v2.2.0 仙阶天赋层（ROADMAP v1.9 规划）：85/90/95/100 级逐层解锁，每层5级
  { id: "xianAtk", name: "仙阶·破军", desc: "攻击+2%/级（85级解锁）", unlockLv: 85 },
  { id: "xianHp", name: "仙阶·长生", desc: "生命+2%/级（90级解锁）", unlockLv: 90 },
  { id: "xianSkill", name: "仙阶·御法", desc: "技能伤害+3%/级（95级解锁）", unlockLv: 95 },
  { id: "xianGod", name: "仙阶·神魔", desc: "神魔技伤害+10%/级（100级解锁，另100级神魔技本身强化×1.5）", unlockLv: 100 },
];
export const TALENT_MAX = 5;
/** 天赋溢出「精通」（v2.3.0）：12 天赋全满共 60 点，100 级共 99 点，
 *  此前 39 点无处可用、面板只显示无用剩余点。现已解锁天赋全满后，
 *  多余点数可投入精通：每点攻击/生命/防御 +0.5%、技能伤害 +0.25%
 *  （39 点满精通 = 攻/血/防 +19.5%、技能 +9.75%）。重置天赋同时退还精通。 */
export const MASTERY_PCT_PER_POINT = 0.5;
export const MASTERY_SKILL_PCT = 0.25;
export const talentPoints = (save: Save) =>
  (save.lv - 1) - TALENTS.reduce((sum, t) => sum + (save.talents[t.id] ?? 0), 0) -
  Math.max(0, Math.floor(save.mastery ?? 0));
/** 当前等级已解锁的天赋是否全部满级（精通投入门槛） */
export const unlockedTalentsMaxed = (save: Save) =>
  TALENTS.filter((t) => (t.unlockLv ?? 0) <= save.lv)
    .every((t) => (save.talents[t.id] ?? 0) >= TALENT_MAX);
/** 现在可投入精通的溢出点数（天赋未全满时为 0，先点天赋） */
export const masteryAvailable = (save: Save) =>
  unlockedTalentsMaxed(save) ? Math.max(0, talentPoints(save)) : 0;
/** 投入 n 点精通（自动夹到可用溢出点），返回实际投入数 */
export function investMastery(save: Save, n: number): number {
  const use = Math.max(0, Math.min(Math.floor(n) || 0, masteryAvailable(save)));
  if (use > 0) save.mastery = Math.max(0, Math.floor(save.mastery ?? 0)) + use;
  return use;
}
export const greedMult = (save: Save) => {
  const pet = activePet(save);
  return 1 + (save.talents["greed"] ?? 0) * 0.04 +
    (save.buff && save.buff.killsLeft > 0 ? (save.buff.mods.expGoldPct ?? 0) / 100 : 0) +
    (pet ? ((pet.def.passive.expGoldPct ?? 0) * petEffLv(pet.lv) * petAwakenMult(pet.lv) * petStarMult(pet.star) * (pet.evo ? 1.3 : 1)) / 100 : 0) +
    (wornSkin(save)?.mods.expGoldPct ?? 0) / 100 + artifactMods(save).expGoldPct / 100;
};

// —— 伙伴：推关解锁，舞台陪打+被动加成，用珍珠升级（Boss/黄金怪/悬赏产出）——
export interface PetDef {
  id: string; name: string; species: string; sprite: string; unlockStage: number;
  passive: { expGoldPct?: number; crit?: number; hpPct?: number; atkPct?: number;
    dodge?: number; defPct?: number; lifesteal?: number };
  desc: string;
  // v2.2.0 超进化：进化名/新立绘 sprite/专属技能（5星Lv60满级后超进化，解锁100级）
  evoName: string; evoSprite: string;
  evoSkill: { name: string; icon: string; cd: number; desc: string };
}
export const PETS: PetDef[] = [
  { id: "clown", name: "泡泡", species: "小丑鱼", sprite: "mon-clownfish", unlockStage: 5,
    passive: { expGoldPct: 0.5 }, desc: "经验/金币+0.5%/级", evoName: "珊瑚泡泡皇", evoSprite: "pet-evo-clown",
    evoSkill: { name: "泡泡守护", icon: "🫧", cd: 12, desc: "每12秒给主人套最大生命25%护盾" } },
  { id: "seahorse", name: "岚岚", species: "海马", sprite: "mon-seahorse", unlockStage: 15,
    passive: { crit: 0.4 }, desc: "暴击+0.4%/级", evoName: "潮汐龙马", evoSprite: "pet-evo-seahorse",
    evoSkill: { name: "群体嘲讽", icon: "📣", cd: 12, desc: "每12秒嘲讽全场4秒：怪物普攻改打岚岚（岚岚减伤50%，暴走不吃嘲讽）" } },
  { id: "star", name: "派星", species: "海星", sprite: "mon-starfish", unlockStage: 25,
    passive: { hpPct: 0.8 }, desc: "生命+0.8%/级", evoName: "星辉冰星", evoSprite: "pet-evo-star",
    evoSkill: { name: "群体冰冻", icon: "❄️", cd: 14, desc: "每14秒冰冻全场2.5秒（可打断暴走预警）" } },
  { id: "octo", name: "墨墨", species: "小章鱼", sprite: "mon-octopus", unlockStage: 35,
    passive: { atkPct: 0.8 }, desc: "攻击+0.8%/级", evoName: "墨影章鱼王", evoSprite: "pet-evo-octo",
    evoSkill: { name: "群体中毒", icon: "☠️", cd: 12, desc: "每12秒让全场中毒6秒，每秒受主人攻击80%毒伤" } },
  { id: "turtle", name: "慢慢", species: "小海龟", sprite: "mon-turtle", unlockStage: 45,
    passive: { dodge: 0.3, defPct: 1 }, desc: "闪避+0.3%/级 防御+1%/级", evoName: "玄甲神龟", evoSprite: "pet-evo-turtle",
    evoSkill: { name: "群体诅咒", icon: "🌀", cd: 12, desc: "每12秒诅咒全场6秒：怪物攻击/防御-30%" } },
  { id: "dolphin", name: "跳跳", species: "小海豚", sprite: "mon-dolphin", unlockStage: 55,
    passive: { lifesteal: 0.3 }, desc: "吸血+0.3%/级", evoName: "沧海灵豚", evoSprite: "pet-evo-dolphin",
    evoSkill: { name: "沧海回春", icon: "💚", cd: 14, desc: "每14秒回复主人30%生命并救起倒下伙伴；主人致命伤时自动复活保留30%生命（冷却60秒）" } },
];
export const PET_MAX_LV = 20;
export const PET_MAX_STAR = 5;
/** 升星抬等级上限：1星20 → 2星30 → 3星40 → 4星50 → 5星60；超进化后100（v2.2.0） */
export const PET_EVO_MAX_LV = 100;
export const petMaxLv = (star: number, evo = 0) =>
  evo > 0 ? PET_EVO_MAX_LV : PET_MAX_LV + (Math.max(1, Math.min(PET_MAX_STAR, star)) - 1) * 10;
/** 超进化花费（5星Lv60满级后）：珍珠+伙伴碎片，与升星同一材料闭环 */
export const PET_EVO_COST = { pearls: 150, shards: 60 };
/** 伙伴有效等级：60级后被动/陪打按半效成长（防100级数值爆炸，技能才是超进化核心） */
export const petEffLv = (lv: number) => (lv <= 60 ? lv : 60 + (lv - 60) * 0.5);
/** 升星花费（满级后，v1.8.6 降价）：1→2星 15珍珠+5碎片，2→3星 30+10，3→4星 60+20，4→5星 100+40 */
const PET_STAR_COSTS = [
  { pearls: 15, shards: 5 }, { pearls: 30, shards: 10 },
  { pearls: 60, shards: 20 }, { pearls: 100, shards: 40 },
];
export const petStarCost = (star: number) =>
  PET_STAR_COSTS[Math.max(0, Math.min(PET_STAR_COSTS.length - 1, star - 1))] ?? PET_STAR_COSTS[0]!;
/** v1.8.6 老玩家补发：30 关或 30 级一次性补 15 伙伴碎片（只发一次，返回是否刚发） */
export function maybePetShardGift(save: Save): boolean {
  if (save.petShardGift) return false;
  const homeMax = typeof save.ng?.homeMax === "number" ? save.ng.homeMax : 0;
  if (save.lv < 30 && save.maxStage < 30 && homeMax < 30) return false;
  save.petShardGift = true;
  save.petShards = (save.petShards || 0) + 15;
  return true;
}
/** 每星被动/陪打 +20% */
export const petStarMult = (star: number) => 1 + 0.2 * (Math.max(1, star) - 1);
export const petUnlocked = (save: Save, pet: PetDef) => effectiveMaxStage(save) >= pet.unlockStage;
export function activePet(save: Save): { def: PetDef; lv: number; star: number; evo: number } | null {
  if (!save.pet?.id) return null;
  const def = PETS.find((p) => p.id === save.pet.id);
  if (!def || !petUnlocked(save, def)) return null;
  const star = Math.max(1, Math.min(PET_MAX_STAR, save.pet.star?.[def.id] ?? 1));
  const evo = (save.pet.evo?.[def.id] ?? 0) > 0 ? 1 : 0;
  return { def, star, evo, lv: Math.max(1, Math.min(petMaxLv(star, evo), save.pet.lv[def.id] ?? 1)) };
}
export const petUpgradeCost = (lv: number) => ({
  pearls: 2 + lv,
  gold: Math.round(200 * Math.pow(1.35, Math.min(lv, 20)) * Math.pow(1.15, Math.max(0, lv - 20))),
});
/** 伙伴 Lv10 觉醒：被动与陪打伤害 ×1.5 */
export const PET_AWAKEN_LV = 10;
export const petAwakenMult = (lv: number) => (lv >= PET_AWAKEN_LV ? 1.5 : 1);
/** 伙伴每 2.8 秒攻击一次，伤害 = 主人攻击 ×（25% + 3%/有效级），觉醒 ×1.5，每星 +20%，超进化再 ×1.3 */
export const petDamageMult = (lv: number, star = 1, evo = 0) =>
  (0.25 + petEffLv(lv) * 0.03) * petAwakenMult(lv) * petStarMult(star) * (evo > 0 ? 1.3 : 1);

// —— 每日悬赏：每天随机 3 个任务，奖励珍珠+金币+强化石 ——
export interface QuestDef { id: string; name: string; desc: string; need: number; pearls: number; minStage?: number; tide?: number }
export const QUESTS: QuestDef[] = [
  { id: "kills", name: "清剿海怪", desc: "击杀 60 只怪物", need: 60, pearls: 4 },
  { id: "boss", name: "挑战强敌", desc: "击败 2 只精英或 Boss", need: 2, pearls: 5 },
  { id: "enhance", name: "锻造装备", desc: "强化装备 3 次", need: 3, pearls: 3 },
  { id: "decompose", name: "回收利用", desc: "分解 8 件装备", need: 8, pearls: 3 },
  { id: "event", name: "深海探险", desc: "触发 2 次深海奇遇", need: 2, pearls: 4 },
  { id: "dex", name: "图鉴收集", desc: "新点亮 1 种图鉴", need: 1, pearls: 6 },
  { id: "golden", name: "黄金猎手", desc: "击败 1 只黄金怪", need: 1, pearls: 8 },
  { id: "dungeon", name: "龙宫探险", desc: "通关龙宫副本 1 次", need: 1, pearls: 8, minStage: 30 },
  { id: "rift", name: "裂缝探险", desc: "进入异次元裂缝 1 次", need: 1, pearls: 6, minStage: 10 },
  { id: "dragon", name: "屠龙者", desc: "击败 1 条神话龙/龙王", need: 1, pearls: 10, minStage: 30 },
  { id: "guixu", name: "归墟猎手", desc: "击败 3 只归墟异兽（掉潮晶）", need: 3, pearls: 8, tide: 5 }, // v2.1.0
];
export const localDateStr = (d = new Date()) =>
  `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
/** 按日期种子确定性抽 3 个；exclude 剔除已不可能完成的任务（如图鉴集齐后），
 *  minStage 任务按最高关过滤（没解锁龙宫/裂缝不抽对应悬赏） */
export function dailyQuests(dateStr: string, exclude: string[] = [], maxStage = Infinity): QuestDef[] {
  let seed = 0;
  for (let i = 0; i < dateStr.length; i++) seed = (seed * 31 + dateStr.charCodeAt(i)) >>> 0;
  const pool = QUESTS.filter((q) => !exclude.includes(q.id) && (!q.minStage || maxStage >= q.minStage));
  const out: QuestDef[] = [];
  while (out.length < 3 && pool.length) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    const picked = pool.splice(seed % pool.length, 1)[0];
    if (picked) out.push(picked);
  }
  return out;
}
export function ensureDaily(save: Save, dateStr: string) {
  if (!save.daily || save.daily.date !== dateStr) {
    save.daily = { date: dateStr, prog: {}, claimed: {} };
  }
  return save.daily;
}
/** 当日悬赏（v1.8.8）：第一次生成时按当时解锁状态抽 3 个并锁定 questIds，
 *  当天之后推过 10/30 关或集齐图鉴都不再换题，进度/已领状态不会被抽题变化吞掉 */
/** 四套图鉴还剩多少种未点亮（悬赏图鉴题可完成性判定） */
export const dexLeftCount = (save: Save) =>
  (SPECIES_KEYS.length - dexCount(save)) + (DIGI_KEYS.length - dex2Count(save)) +
  (DRAGON_KEYS.length - dex3Count(save)) + (GUIXU_KEYS.length - dex4Count(save));
export function dailyQuestsFor(save: Save, dateStr: string): QuestDef[] {
  const d = ensureDaily(save, dateStr);
  // v2.5.3 每日图鉴题 need=1：只剩 0 种才不可能完成（此前误按
  // 每周 need=3 的口径剩余<3 就剔除，每日白白少抽图鉴题）
  const dexLeft = dexLeftCount(save);
  if (!d.questIds || d.questIds.length !== 3) {
    d.questIds = dailyQuests(dateStr,
      dexLeft < 1 ? ["dex"] : [], effectiveMaxStage(save)).map((q) => q.id);
  } else if (d.questIds.includes("dex") && !d.claimed["dex"] &&
      (d.prog["dex"] ?? 0) + dexLeft < 1) {
    // 已锁定的图鉴题变得不可能完成（图鉴刚集齐）：换一道可做的，
    // 不让玩家当天悬赏少一格
    const alt = QUESTS.find((q) => q.id !== "dex" && !d.questIds!.includes(q.id) &&
      (!q.minStage || effectiveMaxStage(save) >= q.minStage));
    if (alt) d.questIds = d.questIds.map((id) => (id === "dex" ? alt.id : id));
  }
  return d.questIds
    .map((id) => QUESTS.find((q) => q.id === id))
    .filter((q): q is QuestDef => !!q);
}
export const dailyReward = (save: Save, quest: QuestDef) => ({
  pearls: quest.pearls,
  // v2.4.7 金币锚定击杀收入（4.5 只怪金币）：旧 1.04^关卡在无尽深渊
  // 灌爆（428 关单悬赏 50.69B=168 只怪收入），锚定后主线不变、深渊恒定
  gold: Math.round(monGoldBase(rewardStage(save)) * 4.5 * reincRewardMult(save.reinc ?? 0)),
  stones: 5 + Math.floor(rewardStage(save) / 5),
  petShards: 2, // v1.8.6：每个悬赏固定伙伴碎片+2
  tide: quest.tide ?? 0, // v2.1.0：归墟猎手悬赏另给潮晶+5
});
export function claimDaily(
  save: Save, quest: QuestDef, dateStr: string,
): { pearls: number; gold: number; stones: number; petShards: number; tide: number } | null {
  const d = ensureDaily(save, dateStr);
  if (d.questIds && !d.questIds.includes(quest.id)) return null; // 只认当日锁定的悬赏
  if (d.claimed[quest.id] || (d.prog[quest.id] ?? 0) < quest.need) return null;
  d.claimed[quest.id] = 1;
  const r = dailyReward(save, quest);
  save.pearls = (save.pearls || 0) + r.pearls;
  save.gold += r.gold;
  save.stones += r.stones;
  save.petShards = (save.petShards || 0) + r.petShards;
  save.tide = (save.tide || 0) + r.tide;
  return r;
}

// —— 每周悬赏（v2.3.0）：每周一刷新，随机抽 3 个周任务锁定本周，
// 奖励大额（珍珠/潮晶/霓裳碎片/伙伴碎片+金币强化石按关卡缩放）；
// 按最高关/等级过滤防抽到做不了的（没解锁龙宫/魔域不抽对应周任务），
// 图鉴全集齐后剔除图鉴任务。进度 key 与每日悬赏共用同一套计数
// （kills/boss/dungeon/demon/guixu/…），App 的 questProg 同时推进日/周。 ——
export interface WeeklyQuestDef {
  id: string; name: string; desc: string; need: number; pearls: number;
  tide?: number; silk?: number; petShards?: number; minStage?: number; minLv?: number;
}
export const WEEKLY_QUESTS: WeeklyQuestDef[] = [
  { id: "kills", name: "海域清剿", desc: "本周击杀 500 只怪物", need: 500, pearls: 40, silk: 10 },
  { id: "boss", name: "强敌讨伐", desc: "本周击败 20 只精英或 Boss", need: 20, pearls: 45, petShards: 8 },
  { id: "dungeon", name: "龙宫周常", desc: "本周通关龙宫副本 5 次", need: 5, pearls: 60, tide: 15, silk: 20, minStage: 30 },
  { id: "demon", name: "魔域远征", desc: "本周通关无尽魔域 15 层", need: 15, pearls: 70, tide: 20, petShards: 15, minLv: 100 },
  { id: "guixu", name: "归墟围猎", desc: "本周击败 20 只归墟异兽（掉潮晶）", need: 20, pearls: 50, tide: 20, minStage: 20 },
  { id: "dragon", name: "屠龙周常", desc: "本周击败 5 条神话龙/龙王", need: 5, pearls: 60, silk: 15, minStage: 30 },
  { id: "golden", name: "黄金周猎", desc: "本周击败 5 只黄金怪", need: 5, pearls: 55, petShards: 8 },
  { id: "rift", name: "裂缝周探", desc: "本周进入异次元裂缝 3 次", need: 3, pearls: 45, tide: 10, minStage: 10 },
  { id: "dex", name: "图鉴周展", desc: "本周新点亮 3 种图鉴", need: 3, pearls: 60, silk: 15 },
  { id: "enhance", name: "锻造周常", desc: "本周强化装备 20 次", need: 20, pearls: 40, petShards: 6 },
  { id: "decompose", name: "回收周常", desc: "本周分解 60 件装备", need: 60, pearls: 40, silk: 10 },
  { id: "event", name: "深海周游", desc: "本周触发 10 次深海奇遇", need: 10, pearls: 45, silk: 10 },
];
/** 本周周一的本地日期串（每周悬赏刷新锚点，周一 0 点换周） */
export function localWeekStr(d = new Date()): string {
  const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7));
  return localDateStr(monday);
}
export function ensureWeekly(save: Save, weekStr: string) {
  if (!save.weekly || save.weekly.week !== weekStr) {
    save.weekly = { week: weekStr, prog: {}, claimed: {} };
  }
  return save.weekly;
}
/** 本周悬赏：第一次生成时按当时解锁状态抽 3 个并锁定 questIds，
 *  本周之后推关/升级/集齐图鉴都不再换题（同每日悬赏 v1.8.8 口径） */
export function weeklyQuestsFor(save: Save, weekStr: string): WeeklyQuestDef[] {
  const w = ensureWeekly(save, weekStr);
  // v2.5.3 每周图鉴题 need=3：剩余不足 3 种就不抽（此前只在全
  // 集齐时剔除，差 1-2 种时抽到必然做不完的周常；v2.5.2 把这条
  // 误写进了每日悬赏）
  const dexLeft = dexLeftCount(save);
  if (w.questIds && w.questIds.length === 3 && w.questIds.includes("dex") &&
      !w.claimed["dex"] && (w.prog["dex"] ?? 0) + dexLeft < 3) {
    // 本周已锁定的不可能图鉴题自动换题（老玩家本周不用干等下周）
    const alt = WEEKLY_QUESTS.find((q) => q.id !== "dex" && !w.questIds!.includes(q.id) &&
      (!q.minStage || effectiveMaxStage(save) >= q.minStage) &&
      (!q.minLv || save.lv >= q.minLv));
    if (alt) w.questIds = w.questIds.map((id) => (id === "dex" ? alt.id : id));
  }
  if (!w.questIds || w.questIds.length !== 3) {
    const maxStage = effectiveMaxStage(save);
    const pool = WEEKLY_QUESTS.filter((q) =>
      !(dexLeft < 3 && q.id === "dex") &&
      (!q.minStage || maxStage >= q.minStage) &&
      (!q.minLv || save.lv >= q.minLv));
    let seed = 0;
    const seedStr = `week:${weekStr}`;
    for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
    const bag = [...pool];
    const out: string[] = [];
    while (out.length < 3 && bag.length) {
      seed = (seed * 1103515245 + 12345) >>> 0;
      const picked = bag.splice(seed % bag.length, 1)[0];
      if (picked) out.push(picked.id);
    }
    w.questIds = out;
  }
  return w.questIds
    .map((id) => WEEKLY_QUESTS.find((q) => q.id === id))
    .filter((q): q is WeeklyQuestDef => !!q);
}
export const weeklyReward = (save: Save, quest: WeeklyQuestDef) => ({
  pearls: quest.pearls,
  // v2.4.7 与每日悬赏同锚定（4.5 只怪金币×7），见 dailyReward
  gold: Math.round(monGoldBase(rewardStage(save)) * 4.5 *
    reincRewardMult(save.reinc ?? 0)) * 7,
  stones: (5 + Math.floor(rewardStage(save) / 5)) * 7,
  petShards: quest.petShards ?? 6,
  tide: quest.tide ?? 0,
  silk: quest.silk ?? 0,
});
export function claimWeekly(
  save: Save, quest: WeeklyQuestDef, weekStr: string,
): { pearls: number; gold: number; stones: number; petShards: number; tide: number; silk: number } | null {
  const w = ensureWeekly(save, weekStr);
  if (w.questIds && !w.questIds.includes(quest.id)) return null; // 只认本周锁定的悬赏
  if (w.claimed[quest.id] || (w.prog[quest.id] ?? 0) < quest.need) return null;
  w.claimed[quest.id] = 1;
  const r = weeklyReward(save, quest);
  save.pearls = (save.pearls || 0) + r.pearls;
  save.gold += r.gold;
  save.stones += r.stones;
  save.petShards = (save.petShards || 0) + r.petShards;
  save.tide = (save.tide || 0) + r.tide;
  save.silk = (save.silk || 0) + r.silk;
  save.counters.weeklyClaims = (save.counters.weeklyClaims ?? 0) + 1;
  return r;
}

// —— 跨年活动《跨海迎新》（v2.5.4）：2026-12-31 至 2027-01-03
// （玩家本地时间）每日 3 个小目标+每日登录礼，轻量不逼肝、不给
// 限定战力装备。目标复用悬赏计数 key（kills/boss/event），App 的
// dailyProg 同时推进；免打扰跳过的奇遇也计 event（活动不因免
// 打扰做不完）。奖励锚定每日悬赏：目标=珍珠10+金币（悬赏口径
// ×2=9 只怪金币）+强化石（悬赏口径）+伙伴碎片2，登录礼=珍珠8+
// 碎片4；4 天全勤珍珠约 152、碎片约 40，约一周周常量级。
// 12-30 为预告日（横幅入口先露面倒计时，目标/登录礼未开启），
// 1-03 23:59 后入口自动隐藏，festival 字段保留无害。日期串与
// localDateStr 同格式（月/日不补零）。 ——
export const FESTIVAL = {
  name: "跨海迎新",
  previewDate: "2026-12-30",
  // v2.7.0 资料片延长：原 12-31 至 1-03 共 4 天，延长到 1-07 共 8 天
  days: ["2026-12-31", "2027-1-1", "2027-1-2", "2027-1-3",
    "2027-1-4", "2027-1-5", "2027-1-6", "2027-1-7"],
  loginPearls: 8, loginPetShards: 4, loginSweep: 1, // v2.7.0 登录礼加扫荡券+1
  giftSweep: 2, giftPearls: 18, giftPetShards: 6, // v2.7.0 资料片礼包（只领一次）
  dungeonBonus: 2, // v2.7.0 活动期间龙宫每日次数+2（3→5）
} as const;
export interface FestivalGoal { id: string; name: string; desc: string; need: number }
export const FESTIVAL_GOALS: FestivalGoal[] = [
  { id: "kills", name: "迎新清剿", desc: "今日击杀 88 只怪物", need: 88 },
  { id: "boss", name: "龙宫贺岁", desc: "今日击败 3 只精英或 Boss", need: 3 },
  { id: "event", name: "深海烟火", desc: "今日触发 2 次深海奇遇（免打扰跳过也计）", need: 2 },
];
export const festivalActive = (dateStr: string) =>
  (FESTIVAL.days as readonly string[]).includes(dateStr);
/** 横幅入口可见：预告日（12-30）+活动 4 天，过期自动隐藏 */
export const festivalVisible = (dateStr: string) =>
  dateStr === FESTIVAL.previewDate || festivalActive(dateStr);
/** 活动第几天（1-8），非活动日为 0 */
export const festivalDayIndex = (dateStr: string) =>
  (FESTIVAL.days as readonly string[]).indexOf(dateStr) + 1;
/** 活动开始/结束的本地时间戳（倒计时用）：12-31 00:00 开、1-04 00:00 关 */
export const festivalStartTime = () => new Date(2026, 11, 31).getTime();
export const festivalEndTime = () => new Date(2027, 0, 8).getTime(); // v2.7.0 延长到 1-07，1-08 00:00 关
export function ensureFestival(save: Save, dateStr: string): FestivalSave {
  if (!save.festival || typeof save.festival !== "object") {
    save.festival = { date: "", prog: {}, claimed: {}, loginClaimed: [], fullDays: 0 };
  }
  const f = save.festival;
  if (f.date !== dateStr) { f.date = dateStr; f.prog = {}; f.claimed = {}; } // 跨日目标刷新
  return f;
}
/** 活动计数推进（App dailyProg 与免打扰跳过奇遇共用）：非活动日
 *  或非目标 key 不计，进度封顶到 need 防溢出显示 */
export function festivalProg(save: Save, key: string, dateStr: string, n = 1) {
  if (!festivalActive(dateStr)) return;
  const goal = FESTIVAL_GOALS.find((g) => g.id === key);
  if (!goal) return;
  const f = ensureFestival(save, dateStr);
  f.prog[key] = Math.min(goal.need, (f.prog[key] ?? 0) + n);
}
export const festivalReward = (save: Save) => ({
  pearls: 10,
  // 当日悬赏金币口径×2（4.5 只怪×2=9 只），与 dailyReward 同锚定
  gold: Math.round(monGoldBase(rewardStage(save)) * 9 * reincRewardMult(save.reinc ?? 0)),
  stones: 5 + Math.floor(rewardStage(save) / 5),
  petShards: 2,
});
export function claimFestivalGoal(
  save: Save, goalId: string, dateStr: string,
): { pearls: number; gold: number; stones: number; petShards: number; fullDay: boolean } | null {
  if (!festivalActive(dateStr)) return null;
  const goal = FESTIVAL_GOALS.find((g) => g.id === goalId);
  if (!goal) return null;
  const f = ensureFestival(save, dateStr);
  if (f.claimed[goal.id] || (f.prog[goal.id] ?? 0) < goal.need) return null; // 每日只领一次，连点守卫
  f.claimed[goal.id] = 1;
  const fullDay = FESTIVAL_GOALS.every((g) => f.claimed[g.id]);
  if (fullDay) f.fullDays = (f.fullDays ?? 0) + 1; // 纪念成就《跨海迎新》：任意 1 天全领
  const r = festivalReward(save);
  save.pearls = (save.pearls || 0) + r.pearls;
  save.gold += r.gold;
  save.stones += r.stones;
  save.petShards = (save.petShards || 0) + r.petShards;
  return { ...r, fullDay };
}
export function claimFestivalLogin(
  save: Save, dateStr: string,
): { pearls: number; petShards: number; sweep: number } | null {
  if (!festivalActive(dateStr)) return null;
  const f = ensureFestival(save, dateStr);
  if (f.loginClaimed.includes(dateStr)) return null; // 按日期防重复领
  f.loginClaimed.push(dateStr);
  save.pearls = (save.pearls || 0) + FESTIVAL.loginPearls;
  save.petShards = (save.petShards || 0) + FESTIVAL.loginPetShards;
  save.sweepTickets = (save.sweepTickets || 0) + FESTIVAL.loginSweep; // v2.7.0 登录礼扫荡券+1
  return { pearls: FESTIVAL.loginPearls, petShards: FESTIVAL.loginPetShards, sweep: FESTIVAL.loginSweep };
}
/** 资料片礼包（v2.7.0）：活动期间只领一次，扫荡券2+珍珠18+伙伴碎片6，
 *  更新当天已领过登录礼的玩家也不错过扫荡券开局 */
export function claimFestivalGift(
  save: Save, dateStr: string,
): { pearls: number; petShards: number; sweep: number } | null {
  if (!festivalActive(dateStr)) return null;
  const f = ensureFestival(save, dateStr);
  if (f.giftClaimed) return null;
  f.giftClaimed = true;
  save.pearls = (save.pearls || 0) + FESTIVAL.giftPearls;
  save.petShards = (save.petShards || 0) + FESTIVAL.giftPetShards;
  save.sweepTickets = (save.sweepTickets || 0) + FESTIVAL.giftSweep;
  return { pearls: FESTIVAL.giftPearls, petShards: FESTIVAL.giftPetShards, sweep: FESTIVAL.giftSweep };
}
/** 龙宫闹春里程碑（v2.7.0）：活动期间龙宫通关（手动+扫荡）累计
 *  5/15/30 次领大奖，活动结束前在活动区领取 */
export const FESTIVAL_MILESTONES = [
  { id: "dungeon5", need: 5, pearls: 20, sweep: 2, tide: 0, silk: 0 },
  { id: "dungeon15", need: 15, pearls: 40, sweep: 2, tide: 10, silk: 0 },
  { id: "dungeon30", need: 30, pearls: 80, sweep: 3, tide: 0, silk: 30 },
] as const;
/** 活动龙宫通关计数（手动通关与扫荡共用）：非活动日不计 */
export function festivalDungeonProg(save: Save, dateStr: string) {
  if (!festivalActive(dateStr)) return;
  const f = ensureFestival(save, dateStr);
  f.dungeonClears = (f.dungeonClears ?? 0) + 1;
}
export function claimFestivalMilestone(
  save: Save, milestoneId: string, dateStr: string,
): { pearls: number; sweep: number; tide: number; silk: number } | null {
  if (!festivalActive(dateStr)) return null;
  const m = FESTIVAL_MILESTONES.find((x) => x.id === milestoneId);
  if (!m) return null;
  const f = ensureFestival(save, dateStr);
  if (f.milestoneClaimed?.[m.id] || (f.dungeonClears ?? 0) < m.need) return null;
  f.milestoneClaimed = { ...(f.milestoneClaimed ?? {}), [m.id]: 1 };
  save.pearls = (save.pearls || 0) + m.pearls;
  save.sweepTickets = (save.sweepTickets || 0) + m.sweep;
  save.tide = (save.tide || 0) + m.tide;
  save.silk = (save.silk || 0) + m.silk;
  return { pearls: m.pearls, sweep: m.sweep, tide: m.tide, silk: m.silk };
}
/** 今日可领件数（横幅角标/悬赏页签计数）：目标达成未领+登录礼未领 */
export function festivalClaimable(save: Save, dateStr: string): number {
  if (!festivalActive(dateStr)) return 0;
  const f = ensureFestival(save, dateStr);
  return FESTIVAL_GOALS.filter((g) => !f.claimed[g.id] && (f.prog[g.id] ?? 0) >= g.need).length
    + (f.loginClaimed.includes(dateStr) ? 0 : 1)
    + (f.giftClaimed ? 0 : 1) // v2.7.0 资料片礼包
    + FESTIVAL_MILESTONES.filter((m) => !f.milestoneClaimed?.[m.id] &&
        (f.dungeonClears ?? 0) >= m.need).length; // v2.7.0 龙宫闹春里程碑
}

// —— 无尽深渊赛季词缀：每 10 层轮换一种，改变打法与收益 ——
export interface AbyssAffix { id: string; name: string; desc: string }
export const ABYSS_AFFIXES: AbyssAffix[] = [
  { id: "tide", name: "潮汐涌动", desc: "经验/金币+50%" },
  { id: "frenzy", name: "狂暴季", desc: "怪物攻击/攻速+20%，掉率+15%" },
  { id: "pearl", name: "珍珠雨", desc: "黄金怪概率 3%→9%" },
  { id: "shell", name: "坚壳季", desc: "怪物生命+35%，经验+60%" },
  { id: "swift", name: "疾风季", desc: "主人攻速+15%，暴击+8%" },
  { id: "blood", name: "血月", desc: "主人吸血+10%，怪物攻击+10%" },
];
/** 61-70 潮汐涌动、71-80 狂暴季、81-90 珍珠雨、91-100 坚壳季、101-110 疾风季、111-120 血月，之后循环 */
export function abyssAffix(stage: number): AbyssAffix | null {
  if (stage <= MAX_STAGE) return null;
  return ABYSS_AFFIXES[Math.floor((stage - MAX_STAGE - 1) / 10) % ABYSS_AFFIXES.length] ?? null;
}

// —— 七日签到：连续登录奖励递增（第 7 天珍珠 15），断签重置 ——
export const SIGNIN = [
  { pearls: 3, stones: 10, gold: 500 },
  { pearls: 0, stones: 20, gold: 1000 },
  { pearls: 5, stones: 0, gold: 1500 },
  { pearls: 0, stones: 35, gold: 2000 },
  { pearls: 8, stones: 20, gold: 3000 },
  { pearls: 0, stones: 60, gold: 5000 },
  { pearls: 15, stones: 50, gold: 8000 },
];
export const localYesterdayStr = (d = new Date()) => localDateStr(new Date(d.getTime() - 86400000));
export function claimSignin(
  save: Save, today: string, yesterday: string,
): { day: number; streak: number; pearls: number; stones: number; gold: number } | null {
  if (!save.signin) save.signin = { last: "", streak: 0 };
  if (save.signin.last === today) return null;
  save.signin.streak = save.signin.last === yesterday ? save.signin.streak + 1 : 1;
  save.signin.last = today;
  const r = SIGNIN[(save.signin.streak - 1) % 7] ?? SIGNIN[0]!;
  save.pearls = (save.pearls || 0) + r.pearls;
  save.stones += r.stones;
  save.gold += r.gold;
  return { day: ((save.signin.streak - 1) % 7) + 1, streak: save.signin.streak, ...r };
}

// —— 成就 ——
export interface AchievementDef {
  id: string; name: string; desc: string; gold: number; stones: number;
  check: (s: Save) => boolean;
}
export const ACHIEVEMENTS: AchievementDef[] = [
  { id: "kill100", name: "初露锋芒", desc: "累计击杀 100 只怪物", gold: 200, stones: 2, check: (s) => s.kills >= 100 },
  { id: "kill1000", name: "海怪猎手", desc: "累计击杀 1000 只怪物", gold: 2000, stones: 10, check: (s) => s.kills >= 1000 },
  { id: "kill3000", name: "深海传说", desc: "累计击杀 3000 只怪物", gold: 8000, stones: 30, check: (s) => s.kills >= 3000 },
  { id: "stage10", name: "浅滩之王", desc: "通关第 10 关", gold: 500, stones: 5, check: (s) => effectiveMaxStage(s) > 10 || s.cleared },
  { id: "stage30", name: "沉船探险家", desc: "通关第 30 关", gold: 3000, stones: 15, check: (s) => effectiveMaxStage(s) > 30 || s.cleared },
  { id: "stage50", name: "熔岩行者", desc: "通关第 50 关", gold: 10000, stones: 40, check: (s) => effectiveMaxStage(s) > 50 || s.cleared },
  { id: "clear", name: "鲸语归还者", desc: "通关主线 60 关", gold: 30000, stones: 100, check: (s) => s.cleared },
  { id: "endless70", name: "无尽潜行者", desc: "无尽深渊到达 70 关", gold: 20000, stones: 60, check: (s) => s.endlessBest >= 70 },
  { id: "lv15", name: "转职之路", desc: "达到 15 级", gold: 800, stones: 5, check: (s) => s.lv >= 15 },
  { id: "lv30", name: "深海强者", desc: "达到 30 级", gold: 4000, stones: 20, check: (s) => s.lv >= 30 },
  { id: "lv45", name: "鲸语大师", desc: "达到 45 级", gold: 12000, stones: 50, check: (s) => s.lv >= 45 },
  { id: "lv50", name: "二次转职之路", desc: "达到 50 级，可二次转职", gold: 25000, stones: 80, check: (s) => s.lv >= 50 },
  { id: "lv80", name: "仙阶门槛", desc: "达到 80 级，开启仙阶 81-100", gold: 100000, stones: 300, check: (s) => s.lv >= 80 },
  { id: "job2", name: "神魔觉醒", desc: "完成二次转职", gold: 30000, stones: 100, check: (s) => s.job2 !== null },
  { id: "job", name: "职业觉醒", desc: "完成转职", gold: 1000, stones: 8, check: (s) => s.job !== null },
  { id: "boss10", name: "Boss 克星", desc: "累计击败 10 个 Boss", gold: 5000, stones: 25, check: (s) => s.counters.bossKills >= 10 },
  { id: "elite10", name: "精英猎手", desc: "累计击败 10 个精英", gold: 2500, stones: 15, check: (s) => s.counters.eliteKills >= 10 },
  { id: "enh10", name: "强化达人", desc: "任意装备强化到 +10", gold: 6000, stones: 30, check: (s) => [...SLOT_KEYS.map((k) => s.gear[k]), ...s.bag].some((i) => (i?.enh ?? 0) >= 10) },
  { id: "enh15", name: "神兵天成", desc: "任意装备强化到 +15", gold: 20000, stones: 60, check: (s) => [...SLOT_KEYS.map((k) => s.gear[k]), ...s.bag].some((i) => (i?.enh ?? 0) >= 15) },
  { id: "legend1", name: "传说降临", desc: "获得 1 件传说装备", gold: 3000, stones: 20, check: (s) => s.counters.legendFound >= 1 },
  { id: "legend5", name: "传说收藏家", desc: "累计获得 5 件传说装备", gold: 15000, stones: 60, check: (s) => s.counters.legendFound >= 5 },
  { id: "decomp100", name: "分解大师", desc: "累计分解 100 件装备", gold: 4000, stones: 25, check: (s) => s.counters.decomposed >= 100 },
  { id: "dex12", name: "海洋观察员", desc: "图鉴解锁 12 种生物", gold: 2000, stones: 30, check: (s) => dexCount(s) >= 12 },
  { id: "dex24", name: "海洋博物家", desc: "图鉴解锁 24 种生物", gold: 8000, stones: 80, check: (s) => dexCount(s) >= 24 },
  { id: "dex48", name: "深海全知者", desc: "图鉴集齐 48 种生物", gold: 50000, stones: 300, check: (s) => dexCount(s) >= 48 },
  { id: "dex56", name: "山海全知者", desc: "图鉴集齐 56 种（含神兽）", gold: 120000, stones: 600, check: (s) => dexCount(s) >= 56 },
  { id: "dragon1", name: "龙宫初探", desc: "通关龙宫副本 1 次", gold: 20000, stones: 100, check: (s) => (s.dungeon?.clears ?? 0) >= 1 },
  { id: "needle", name: "定海神针", desc: "完成奇遇任务链并通过定海神针试炼", gold: 80000, stones: 400, check: (s) => !!s.needle?.done },
  { id: "l65", name: "神魔之境", desc: "达到 65 级", gold: 60000, stones: 300, check: (s) => s.lv >= 65 },
  { id: "dungeon10", name: "龙宫常客", desc: "通关龙宫副本 10 次", gold: 60000, stones: 300, check: (s) => (s.dungeon?.clears ?? 0) >= 10 },
  { id: "dungeon30", name: "龙宫之主", desc: "通关龙宫副本 30 次", gold: 150000, stones: 800, check: (s) => (s.dungeon?.clears ?? 0) >= 30 },
  { id: "rift5", name: "裂缝行者", desc: "通关异次元裂缝 5 次", gold: 40000, stones: 200, check: (s) => (s.counters.riftClears ?? 0) >= 5 },
  { id: "rift20", name: "次元征服者", desc: "通关异次元裂缝 20 次", gold: 120000, stones: 600, check: (s) => (s.counters.riftClears ?? 0) >= 20 },
  { id: "dex2full", name: "数码全知者", desc: "集齐 8 种数码图鉴", gold: 80000, stones: 400, check: (s) => dex2Count(s) >= 8 },
  { id: "dex3full", name: "神话龙收藏家", desc: "集齐 8 条神话龙图鉴", gold: 150000, stones: 800, check: (s) => dex3Count(s) >= 8 },
  { id: "kings", name: "四海龙王", desc: "点亮四海龙王图鉴（敖广/敖钦/敖闰/敖顺）", gold: 100000, stones: 500,
    check: (s) => ["mon-dragonking", "dragon-aoqin", "dragon-aorun", "dragon-aoshun"]
      .every((k) => (s.dex[k] ?? 0) > 0 || (s.dex3?.[k] ?? 0) > 0) },
  { id: "artifact1", name: "专武认主", desc: "获得职业专武", gold: 60000, stones: 300,
    check: (s) => [s.gear.weapon, ...s.bag].some((i) => i?.artifact && (["warrior", "mage", "archer", "priest"] as string[]).includes(i.artifact)) },
  { id: "golden10", name: "黄金猎手", desc: "击败 10 只黄金怪", gold: 30000, stones: 150, check: (s) => (s.counters.goldenKills ?? 0) >= 10 },
  { id: "golden50", name: "点金之手", desc: "击败 50 只黄金怪", gold: 100000, stones: 500, check: (s) => (s.counters.goldenKills ?? 0) >= 50 },
  { id: "awaken", name: "伙伴觉醒", desc: "任意伙伴升到 10 级觉醒", gold: 40000, stones: 200,
    check: (s) => Object.values(s.pet?.lv ?? {}).some((lv) => lv >= PET_AWAKEN_LV) },
  { id: "signin7", name: "七日之约", desc: "连续签到 7 天", gold: 30000, stones: 150, check: (s) => (s.signin?.streak ?? 0) >= 7 },
  { id: "end100", name: "深渊百层", desc: "无尽深渊到达 100 层", gold: 100000, stones: 500, check: (s) => s.endlessBest >= 100 },
  { id: "petstar3", name: "三星伙伴", desc: "任意伙伴升到 3 星", gold: 60000, stones: 300,
    check: (s) => Object.values(s.pet?.star ?? {}).some((star) => star >= 3) },
  { id: "petstar5", name: "五星传说伙伴", desc: "任意伙伴升到 5 星", gold: 200000, stones: 1000,
    check: (s) => Object.values(s.pet?.star ?? {}).some((star) => star >= 5) },
  { id: "skin4", name: "霓裳收藏家", desc: "收集 4 套鲸鱼娘皮肤", gold: 60000, stones: 300,
    check: (s) => skinCount(s) >= 4 },
  { id: "skin8", name: "衣橱全满", desc: "集齐 8 套鲸鱼娘皮肤", gold: 200000, stones: 1000,
    check: (s) => skinCount(s) >= 8 },
  { id: "skin12", name: "衣橱大满贯", desc: "集齐 12 套鲸鱼娘皮肤（含归墟潮汐新装）", gold: 500000, stones: 2500,
    check: (s) => skinCount(s) >= 12 },
  { id: "dex4half", name: "归墟初探", desc: "点亮 4 种归墟异兽图鉴", gold: 80000, stones: 400,
    check: (s) => dex4Count(s) >= 4 },
  { id: "dex4full", name: "归墟全知者", desc: "集齐 8 种归墟异兽图鉴", gold: 300000, stones: 1500,
    check: (s) => dex4Count(s) >= 8 },
  { id: "relic1", name: "神器防具", desc: "获得 1 件非武器神器（潮冠/鲸铠/潮靴/潮心）", gold: 100000, stones: 500,
    check: (s) => relicOwnedCount(s) >= 1 },
  { id: "relic4", name: "归墟神装", desc: "集齐 4 件归墟神器（2件共鸣攻命+5%，4件技能+10%暴伤+20%）", gold: 500000, stones: 2500,
    check: (s) => relicOwnedCount(s) >= 4 },
  { id: "guixu100", name: "潮晶猎手", desc: "累计击败 100 只归墟异兽", gold: 150000, stones: 800,
    check: (s) => GUIXU_KEYS.reduce((sum, k) => sum + (s.dex4?.[k] ?? 0), 0) >= 100 },
  { id: "orbs", name: "五行齐聚", desc: "集齐金木水火土五颗龙珠", gold: 100000, stones: 500,
    check: (s) => orbCount(s) >= 5 },
  { id: "ng1", name: "通天之路", desc: "击败通天神龟进入二周目瑶池仙宫", gold: 200000, stones: 1000,
    check: (s) => !!s.ng?.unlocked },
  { id: "ng30", name: "瑶池行者", desc: "二周目到达 30 关", gold: 300000, stones: 1500,
    check: (s) => Math.max(s.ng?.maxStage ?? 1, s.realm === 2 ? s.maxStage : 1) >= 30 },
  { id: "lv100", name: "仙阶圆满", desc: "达到 100 级，解锁无尽魔域与轮回", gold: 500000, stones: 2000, check: (s) => s.lv >= 100 },
  { id: "demon10", name: "魔域先锋", desc: "无尽魔域通关 10 层", gold: 300000, stones: 1000, check: (s) => (s.demon?.best ?? 0) >= 10 },
  { id: "demon30", name: "魔域主宰", desc: "无尽魔域通关 30 层", gold: 1000000, stones: 3000, check: (s) => (s.demon?.best ?? 0) >= 30 },
  { id: "reinc1", name: "初入轮回", desc: "完成 1 次轮回（噩梦1）", gold: 500000, stones: 2000, check: (s) => (s.reinc ?? 0) >= 1 },
  { id: "reinc5", name: "炼狱行者", desc: "轮回到炼狱1（第 7 档）", gold: 1500000, stones: 5000, check: (s) => (s.reinc ?? 0) >= 7 },
  { id: "reinc15", name: "混沌之主", desc: "轮回至混沌5（第 15 档）", gold: 5000000, stones: 15000, check: (s) => (s.reinc ?? 0) >= 15 },
  // v2.2.0 宠物超进化/强化+20/魔王层成就
  { id: "petevo1", name: "超进化！", desc: "任意伙伴超进化（5星Lv60满级后，解锁100级+专属技能）", gold: 300000, stones: 1200,
    check: (s) => Object.values(s.pet?.evo ?? {}).some((v) => v > 0) },
  { id: "petevo6", name: "全员超进化", desc: "6 只伙伴全部超进化", gold: 2000000, stones: 8000,
    check: (s) => PETS.every((pet) => (s.pet?.evo?.[pet.id] ?? 0) > 0) },
  { id: "petlv100", name: "百级伙伴", desc: "任意伙伴升到 100 级", gold: 1000000, stones: 4000,
    check: (s) => Object.values(s.pet?.lv ?? {}).some((lv) => lv >= 100) },
  { id: "enh20", name: "仙力铸神兵", desc: "任意装备强化到 +20（+16起耗仙力）", gold: 1000000, stones: 4000,
    check: (s) => [...SLOT_KEYS.map((k) => s.gear[k]), ...s.bag].some((i) => (i?.enh ?? 0) >= 20) },
  { id: "demonboss", name: "魔王讨伐者", desc: "通关无尽魔域魔王层（每10层）", gold: 500000, stones: 2000,
    check: (s) => (s.demon?.milestones ?? []).length >= 1 },
  { id: "weekly1", name: "周常开张", desc: "领取 1 次每周悬赏奖励（周一刷新）", gold: 100000, stones: 400,
    check: (s) => (s.counters.weeklyClaims ?? 0) >= 1 },
  { id: "weekly12", name: "周常达人", desc: "累计领取 12 次每周悬赏奖励", gold: 800000, stones: 3000,
    check: (s) => (s.counters.weeklyClaims ?? 0) >= 12 },
  { id: "mastery10", name: "精通初成", desc: "天赋溢出精通达到 10 层（天赋全满后投入多余点数）", gold: 300000, stones: 1200,
    check: (s) => (s.mastery ?? 0) >= 10 },
  { id: "mastery39", name: "精通圆满", desc: "精通达到 39 层（100级满天赋后溢出点全部投入）", gold: 1500000, stones: 6000,
    check: (s) => (s.mastery ?? 0) >= 39 },
  // v2.5.1 终焉之战成就
  { id: "final1", name: "终焉初胜", desc: "首次战胜魔化鲸鱼娘·女魔头（终焉之战，轮回门槛）", gold: 1000000, stones: 4000,
    check: (s) => (s.finalWinTier ?? -1) >= 0 },
  { id: "final14", name: "终焉主宰", desc: "战胜混沌4档的魔化鲸鱼娘（打通全部轮回门槛）", gold: 8000000, stones: 20000,
    check: (s) => (s.finalWinTier ?? -1) >= 14 },
  // v2.5.4 跨年活动纪念成就（纯纪念，无战力）
  { id: "festival1", name: "跨海迎新", desc: "资料片活动期间任意 1 天完成全部 3 个迎新目标（12月31日-1月7日）", gold: 88888, stones: 188,
    check: (s) => (s.festival?.fullDays ?? 0) >= 1 },
  // v2.6.0《潮汐远征》新系统成就
  { id: "expedition10", name: "远征队长", desc: "领取 10 次伙伴远征奖励（闲置伙伴派往六海域）", gold: 100000, stones: 400,
    check: (s) => (s.counters.expeditionClaims ?? 0) >= 10 },
  { id: "forge10", name: "熔炼师", desc: "熔炼装备 10 次（3 件同部位同品质合成高一品质）", gold: 100000, stones: 400,
    check: (s) => (s.counters.forgeCount ?? 0) >= 10 },
  { id: "patrol7", name: "巡海人", desc: "快速巡海 7 次（每日第 1 次免费，即领 2 小时收益）", gold: 60000, stones: 250,
    check: (s) => (s.counters.patrolClaims ?? 0) >= 7 },
  // v2.7.0 资料片《跨海迎新》龙宫扫荡券成就
  { id: "sweep10", name: "龙宫扫荡", desc: "用扫荡券扫荡龙宫 10 次（手动通关1次后解锁扫荡）", gold: 100000, stones: 400,
    check: (s) => (s.counters.sweepCount ?? 0) >= 10 },
];

/** 成就完成度（v2.0.5）：当前/目标/百分比，未达成页签按完成度从高到低排序，
 *  最接近达成的排最前。口径与各成就 check 一致；二进制成就为 0/1。 */
export function achievementProgress(
  a: AchievementDef, s: Save,
): { cur: number; need: number; pct: number } {
  const clearedStage = s.cleared ? MAX_STAGE : Math.max(0, effectiveMaxStage(s) - 1);
  const maxEnh = Math.max(0, ...SLOT_KEYS.map((k) => s.gear[k]?.enh ?? 0), ...s.bag.map((i) => i.enh ?? 0));
  const maxPetLv = Math.max(0, ...Object.values(s.pet?.lv ?? {}));
  const maxPetStar = Math.max(0, ...Object.values(s.pet?.star ?? {}));
  const kings = ["mon-dragonking", "dragon-aoqin", "dragon-aorun", "dragon-aoshun"]
    .filter((k) => (s.dex[k] ?? 0) > 0 || (s.dex3?.[k] ?? 0) > 0).length;
  const table: Record<string, [number, number]> = {
    kill100: [s.kills, 100], kill1000: [s.kills, 1000], kill3000: [s.kills, 3000],
    stage10: [clearedStage, 10], stage30: [clearedStage, 30], stage50: [clearedStage, 50],
    clear: [clearedStage, MAX_STAGE],
    endless70: [s.endlessBest, 70], end100: [s.endlessBest, 100],
    lv15: [s.lv, 15], lv30: [s.lv, 30], lv45: [s.lv, 45], lv50: [s.lv, 50],
    l65: [s.lv, 65], lv80: [s.lv, 80], lv100: [s.lv, 100],
    job: [s.job ? 1 : 0, 1], job2: [s.job2 ? 1 : 0, 1],
    boss10: [s.counters.bossKills, 10], elite10: [s.counters.eliteKills, 10],
    enh10: [maxEnh, 10], enh15: [maxEnh, 15],
    legend1: [s.counters.legendFound, 1], legend5: [s.counters.legendFound, 5],
    decomp100: [s.counters.decomposed, 100],
    dex12: [dexCount(s), 12], dex24: [dexCount(s), 24],
    dex48: [dexCount(s), 48], dex56: [dexCount(s), 56],
    dragon1: [s.dungeon?.clears ?? 0, 1], dungeon10: [s.dungeon?.clears ?? 0, 10],
    dungeon30: [s.dungeon?.clears ?? 0, 30],
    needle: [s.needle?.done ? 1 : 0, 1],
    rift5: [s.counters.riftClears ?? 0, 5], rift20: [s.counters.riftClears ?? 0, 20],
    dex2full: [dex2Count(s), 8], dex3full: [dex3Count(s), 8], kings: [kings, 4],
    artifact1: [[s.gear.weapon, ...s.bag].some((i) => i?.artifact && (["warrior", "mage", "archer", "priest"] as string[]).includes(i.artifact)) ? 1 : 0, 1],
    golden10: [s.counters.goldenKills ?? 0, 10], golden50: [s.counters.goldenKills ?? 0, 50],
    awaken: [maxPetLv, PET_AWAKEN_LV], signin7: [s.signin?.streak ?? 0, 7],
    petstar3: [maxPetStar, 3], petstar5: [maxPetStar, 5],
    skin4: [skinCount(s), 4], skin8: [skinCount(s), 8], skin12: [skinCount(s), 12], orbs: [orbCount(s), 5],
    dex4half: [dex4Count(s), 4], dex4full: [dex4Count(s), 8],
    relic1: [relicOwnedCount(s), 1], relic4: [relicOwnedCount(s), 4],
    guixu100: [GUIXU_KEYS.reduce((sum, k) => sum + (s.dex4?.[k] ?? 0), 0), 100],
    ng1: [s.ng?.unlocked ? 1 : 0, 1],
    ng30: [Math.max(s.ng?.maxStage ?? 1, s.realm === 2 ? s.maxStage : 1), 30],
    demon10: [s.demon?.best ?? 0, 10], demon30: [s.demon?.best ?? 0, 30],
    petevo1: [Object.values(s.pet?.evo ?? {}).filter((v) => v > 0).length, 1],
    petevo6: [PETS.filter((pet) => (s.pet?.evo?.[pet.id] ?? 0) > 0).length, 6],
    petlv100: [maxPetLv, 100], enh20: [maxEnh, 20],
    demonboss: [(s.demon?.milestones ?? []).length, 1],
    weekly1: [s.counters.weeklyClaims ?? 0, 1], weekly12: [s.counters.weeklyClaims ?? 0, 12],
    mastery10: [s.mastery ?? 0, 10], mastery39: [s.mastery ?? 0, 39],
    reinc1: [s.reinc ?? 0, 1], reinc5: [s.reinc ?? 0, 7], reinc15: [s.reinc ?? 0, 15],
    final1: [(s.finalWinTier ?? -1) + 1, 1], final14: [(s.finalWinTier ?? -1) + 1, 15],
    festival1: [s.festival?.fullDays ?? 0, 1],
    expedition10: [s.counters.expeditionClaims ?? 0, 10],
    forge10: [s.counters.forgeCount ?? 0, 10],
    patrol7: [s.counters.patrolClaims ?? 0, 7],
    sweep10: [s.counters.sweepCount ?? 0, 10],
  };
  const [curRaw, need] = table[a.id] ?? [a.check(s) ? 1 : 0, 1];
  const cur = Math.max(0, Math.min(need, curRaw));
  return { cur, need, pct: need > 0 ? Math.min(100, (cur / need) * 100) : 0 };
}

// —— 怪物词缀 ——
export const AFFIX_NAMES: Record<AffixKey, string> = {
  poison: "☠毒", rage: "🔥狂暴", shell: "🛡坚壳", vamp: "🩸吸血",
  shield: "🔰护盾", summon: "📯召唤", // v2.2.0 新词缀：护盾池25%血先吸收；半血召唤援军回血25%攻+20%
};
const AFFIX_KEYS: AffixKey[] = ["poison", "rage", "shell", "vamp", "shield", "summon"];

// —— 数值公式 ——
/** 经验曲线：1-79 级原曲线；仙阶 80→81 起 20000，每级 ×1.18 陡增（v2.0.0） */
export const expNeed = (lv: number) =>
  lv >= 80 ? Math.round(20000 * Math.pow(1.18, lv - 80)) : Math.round(60 * Math.pow(lv, 1.6));
/** 仙阶：81-100 级对应仙阶 1-20 */
export const immortalRank = (lv: number) => Math.max(0, Math.min(20, lv - 80));
// —— 轮回 15 档（v2.0.0）：普通→噩梦1→地狱1-2→折磨1-3→炼狱1-4→混沌1-5 ——
export const REINC_TIERS = [
  "普通", "噩梦1", "地狱1", "地狱2", "折磨1", "折磨2", "折磨3",
  "炼狱1", "炼狱2", "炼狱3", "炼狱4", "混沌1", "混沌2", "混沌3", "混沌4", "混沌5",
];
export const REINC_MAX = 15;
export const reincName = (tier: number) =>
  REINC_TIERS[Math.max(0, Math.min(REINC_MAX, Math.floor(tier) || 0))] ?? "普通";
/** 轮回专属称号（v2.2.0）：每档一个称号，顶栏/属性面板显示 */
export const REINC_TITLES = ["", "噩梦行者", "地狱先锋", "地狱征服者", "折磨者", "深渊折磨者",
  "炼狱行者", "炼狱君王", "炼狱主宰", "混沌先锋", "混沌行者", "混沌征服者", "混沌君王", "混沌主宰", "混沌之主", "轮回终焉"];
export const reincTitle = (tier: number) => REINC_TITLES[Math.max(0, Math.min(REINC_MAX, Math.floor(tier) || 0))] ?? "";
/** 每档怪物生命/攻击 ×1.35（复利） */
export const reincMonsterMult = (tier: number) => Math.pow(1.35, Math.max(0, tier));
/** 每档金币 ×1.5（复利）：金币消耗口（伙伴升级固定价等）需要跟上 */
export const reincRewardMult = (tier: number) => Math.pow(1.5, Math.max(0, tier));
/** 每档经验 ×1.28（v2.6.0 平衡，经验与金币倍率分离）：旧版经验同
 *  金币 ×1.5^档，倍速模拟轮回全程发现 8 档后 Lv1→100 纯刷怪
 *  只需约 7 分钟、混沌档近乎瞬间满级，等级/仙阶失去过程感。
 *  经验改 ×1.28^档（混沌5 约×40，仍远快于首轮），金币倍率
 *  不变（事件/悬赏/熔炼等锚定价与收入同口径，不受影响）。 */
export const reincExpMult = (tier: number) => Math.pow(1.28, Math.max(0, tier));
/** 轮回印记：每档攻击/生命 +5% */
export const reincMarkPct = (tier: number) => Math.max(0, tier) * 5;
/** 轮回装备等级重置目标（v2.0.11）：保留品质/词条种类/套装/神器特效，
 *  等级一律重置为 10、强化减半（向下取整），防带着终局神装 1 级一路秒关 */
export const REINC_GEAR_LV = 10;
/** 装备单条属性从 fromLv 缩放到 toLv 的比例（轮回重置 Lv10 用）：
 *  主属性按 gearMainBase 基数比，副词条按词条期望值（中值+perLv×
 *  有效等级）比；攻/血再乘等级成长倍率比（v2.5.0，轮回倍率烘焙在
 *  属性里、重置时保留——新档开局靠它打得动 ×1.35^档的怪物，新掉落
 *  带更高一档倍率逐步替换）；防御/百分比不吃指数倍率。神器固定
 *  百分比副属性不随等级缩放，归墟神铠的生命副属性按攻/血同规则
 *  缩放（防高等级神铠轮回后保留天量生命）。属性是烘焙值，只改 lv
 *  不降属性，必须同步缩放 */
function gearStatScale(item: Item, key: StatKey, fromLv: number, toLv: number): number {
  if (fromLv === toLv) return 1;
  const flatRatio = gearPowerMult(toLv) / gearPowerMult(fromLv);
  if (item.artifact && key !== SLOTS[item.slot].main) {
    return key === "hp"
      ? (gearMainBase("hp", toLv) / gearMainBase("hp", fromLv)) * flatRatio
      : 1;
  }
  if (key === SLOTS[item.slot].main) {
    const baseRatio = gearMainBase(key, toLv) / gearMainBase(key, fromLv);
    return key === "atk" || key === "hp" ? baseRatio * flatRatio : baseRatio;
  }
  const aff = AFFIXES.find((a) => a.key === key);
  if (aff) {
    const mid = (aff.min + aff.max) / 2;
    const eff = (lv: number) =>
      key === "atk" || key === "hp" || key === "def" ? lv : gearPctLv(lv);
    const baseRatio = (mid + aff.perLv * eff(toLv)) / (mid + aff.perLv * eff(fromLv));
    return key === "atk" || key === "hp" ? baseRatio * flatRatio : baseRatio;
  }
  return toLv / fromLv;
}
/** 轮回时把一件装备重置为 Lv10 等效：品质/词条种类/套装不变，属性按等级比缩放，
 *  强化减半。已是 Lv10 的只减半强化 */
export function resetGearForReinc(item: Item): void {
  const fromLv = Math.max(1, Math.floor(item.lv) || 1);
  if (fromLv !== REINC_GEAR_LV) {
    for (const k of Object.keys(item.stats) as StatKey[]) {
      const v = item.stats[k] ?? 0;
      if (v > 0) item.stats[k] = Math.max(0.1, Math.round(v * gearStatScale(item, k, fromLv, REINC_GEAR_LV) * 10) / 10);
    }
  }
  item.lv = REINC_GEAR_LV;
  item.enh = Math.floor(item.enh / 2);
}
/** 轮回重开（100 级开启）：等级/关卡/转职/天赋/二周目重置，保留职业、伙伴、货币与
 *  图鉴/时装/成就（claimed 不动）；装备保留品质词条但等级重置 10、强化减半（v2.0.11，
 *  身上+背包全算，洗练待确认候选作废防旧词条复活）；档位 +1，怪物与收益按新档缩放。
 *  成功返回 true */
export function reincarnate(save: Save): boolean {
  if (save.lv < LV_CAP || (save.reinc ?? 0) >= REINC_MAX) return false;
  // v2.5.1 终焉之战门槛：轮回前必须先战胜当前档的魔化鲸鱼娘
  if (!finalCleared(save)) return false;
  save.reinc = (save.reinc ?? 0) + 1;
  for (const slot of SLOT_KEYS) {
    const item = save.gear[slot];
    if (item) resetGearForReinc(item);
  }
  for (const item of save.bag) resetGearForReinc(item);
  save.pendingReroll = null;
  save.lv = 1; save.exp = 0;
  save.stage = 1; save.maxStage = 1; save.progress = 0; save.stageLock = false;
  // v2.4.9 明示：轮回不动任何货币——gold/stones/pearls/tide/silk/
  // tickets/sweepTickets/shards/petShards/essence 全部原样保留，金币不会因轮回丢失
  // （只是回第 1 关后单只怪金币变少，靠每档金币×1.5、经验×1.28 补）
  save.job = null; save.job2 = null; save.talents = {};
  save.cleared = false; save.endlessBest = 0;
  save.realm = 1;
  save.ng = { unlocked: false, stage: 1, maxStage: 1, xianli: 0 };
  save.orbs = {}; // 龙珠随二周目重置，龙珠精华是货币原样保留（v2.5.3 与注释/文案一致）
  save.buff = null; save.eventIn = 12;
  save.daily = { date: "", prog: {}, claimed: {} }; // 悬赏按新档关卡重抽，防锁定高关任务做不了
  save.weekly = { week: "", prog: {}, claimed: {} }; // v2.3.0 周悬赏同理按新档重抽
  // v2.5.4 跨年活动进度/登录礼/公告已读不因轮回重置（目标 1 级也能做，防轮回刷登录礼）
  save.mastery = 0; // v2.3.0 精通随天赋重置（等级重开后重新攒溢出点）
  // 当日龙宫次数不因轮回刷新（v2.5.3：此前重置 date/left，轮回当天可多打 3 次）
  return true;
}
export function totalStats(save: Save): Stats {
  const cls = CLASSES[save.cls ?? "warrior"];
  const s: Stats = { ...cls.base };
  for (const k of Object.keys(cls.grow) as StatKey[]) s[k] += (cls.grow[k] ?? 0) * (save.lv - 1);
  for (const slot of SLOT_KEYS) {
    const item = save.gear[slot];
    if (!item) continue;
    for (const k of Object.keys(item.stats) as StatKey[]) {
      s[k] += (item.stats[k] ?? 0) * (1 + item.enh * 0.12);
    }
  }
  // 套装（攻/血随该套穿戴件最高等级与轮回倍率缩放，v2.5.0）
  const counts = setCounts(save);
  counts.forEach((count, idx) => {
    if (count < 2) return;
    let maxLv = 1;
    for (const slot of SLOT_KEYS) {
      const item = save.gear[slot];
      if (item && item.set === idx) maxLv = Math.max(maxLv, item.lv);
    }
    const bonus = setBonus(idx, count, maxLv, save.reinc ?? 0);
    for (const k of Object.keys(bonus) as StatKey[]) s[k] += bonus[k] ?? 0;
  });
  // 天赋（固定值部分）
  s.crit += (save.talents["crit"] ?? 0) * 1.5;
  s.critDmg += (save.talents["critDmg"] ?? 0) * 6;
  s.lifesteal += (save.talents["lifesteal"] ?? 0) * 1;
  s.dodge += (save.talents["dodge"] ?? 0) * 1.2;
  // 转职被动（固定值）
  const job = jobOf(save);
  if (job?.flat) for (const k of Object.keys(job.flat) as StatKey[]) s[k] += job.flat[k] ?? 0;
  const job2 = job2Of(save);
  if (job2?.flat) for (const k of Object.keys(job2.flat) as StatKey[]) s[k] += job2.flat[k] ?? 0;
  // 深海奇遇临时增益
  if (save.buff && save.buff.killsLeft > 0) s.crit += save.buff.mods.crit ?? 0;
  // 出战伙伴被动（固定值部分）
  const pet = activePet(save);
  const petMult = pet ? petEffLv(pet.lv) * petAwakenMult(pet.lv) * petStarMult(pet.star) * (pet.evo ? 1.3 : 1) : 0; // Lv10觉醒×1.5，每星+20%，超进化×1.3，60级后半效
  if (pet) {
    s.crit += (pet.def.passive.crit ?? 0) * petMult;
    s.dodge += (pet.def.passive.dodge ?? 0) * petMult;
    s.lifesteal += (pet.def.passive.lifesteal ?? 0) * petMult;
  }
  // 无尽深渊赛季词缀（主人侧）：疾风季攻速/暴击、血月吸血
  const abyss = save.realm === 2 ? null : abyssAffix(save.stage);
  if (abyss?.id === "swift") { s.spd *= 1.15; s.crit += 8; }
  if (abyss?.id === "blood") s.lifesteal += 10;
  // 神器专属特效（固定值/攻速部分；skillPct 进 skillMult、healPct 进治疗结算、bossPct 进伤害结算）
  s.critDmg += dex3Count(save) * 2; // 神话龙图鉴：每种暴伤+2%
  const worn = wornSkin(save);
  if (worn) {
    s.dodge += worn.mods.dodge ?? 0; s.critDmg += worn.mods.critDmg ?? 0;
    s.crit += worn.mods.crit ?? 0; s.lifesteal += worn.mods.lifesteal ?? 0;
    if (worn.mods.spdPct) s.spd *= 1 + worn.mods.spdPct / 100;
  }
  // v2.1.0 全部穿戴神器特效叠加（专武/定海神针+归墟四神器）+ 归墟图鉴攻速
  const artMods = artifactMods(save);
  s.crit += artMods.crit;
  s.critDmg += artMods.critDmg + (relicWornCount(save) >= 4 ? 20 : 0); // 4 件共鸣暴伤+20%
  s.dodge += artMods.dodge;
  s.lifesteal += artMods.lifesteal;
  if (artMods.spdPct) s.spd *= 1 + artMods.spdPct / 100;
  s.spd *= 1 + dex4Count(save) * 0.0075; // 归墟异兽图鉴：每种攻速+0.75%
  // 百分比部分：天赋 + 转职 + 奇遇增益 + 图鉴收集（每种攻击/生命+0.25%）
  const dexPct = dexCount(save) * 0.0025;
  const markPct = reincMarkPct(save.reinc ?? 0) / 100; // 轮回印记攻/命+5%/档
  const xianliPct = save.realm !== 2 ? xianliBackPct(save) / 100 : 0; // 仙力 10% 反哺下界
  const resonancePct = relicWornCount(save) >= 2 ? 0.05 : 0; // v2.1.0 归墟神装 2 件共鸣攻/命+5%
  const masteryPct = Math.max(0, Math.floor(save.mastery ?? 0)) * MASTERY_PCT_PER_POINT / 100; // v2.3.0 精通攻/血/防+0.5%/点
  s.atk *= 1 + (save.talents["atk"] ?? 0) * 0.03 + (save.lv >= 85 ? (save.talents["xianAtk"] ?? 0) * 0.02 : 0) + ((job?.pct?.atk ?? 0) + (job2?.pct?.atk ?? 0)) / 100 + dexPct + xianliPct + markPct +
    skinCount(save) * 0.01 + (worn?.mods.atkPct ?? 0) / 100 + artMods.atkPct / 100 + resonancePct + masteryPct +
    (save.buff && save.buff.killsLeft > 0 ? (save.buff.mods.atkPct ?? 0) / 100 : 0) +
    (pet ? ((pet.def.passive.atkPct ?? 0) * petMult) / 100 : 0);
  s.hp *= 1 + (save.talents["hp"] ?? 0) * 0.04 + (save.lv >= 90 ? (save.talents["xianHp"] ?? 0) * 0.02 : 0) + ((job?.pct?.hp ?? 0) + (job2?.pct?.hp ?? 0)) / 100 + dexPct + xianliPct + markPct +
    skinCount(save) * 0.01 + (worn?.mods.hpPct ?? 0) / 100 + artMods.hpPct / 100 + resonancePct + masteryPct +
    (pet ? ((pet.def.passive.hpPct ?? 0) * petMult) / 100 : 0);
  s.def *= 1 + (save.talents["def"] ?? 0) * 0.04 + ((job?.pct?.def ?? 0) + (job2?.pct?.def ?? 0)) / 100 +
    (worn?.mods.defPct ?? 0) / 100 + artMods.defPct / 100 + masteryPct +
    (pet ? ((pet.def.passive.defPct ?? 0) * petMult) / 100 : 0);
  s.hp = Math.round(s.hp); s.atk = Math.round(s.atk); s.def = Math.round(s.def);
  s.crit = Math.min(80, s.crit); s.dodge = Math.min(60, s.dodge);
  s.lifesteal = Math.min(40, s.lifesteal); s.spd = Math.max(0.5, Math.min(2.6, s.spd));
  return s;
}

export function gearScore(item: Item | null, enhOverride?: number): number {
  if (!item) return 0;
  const enh = enhOverride ?? item.enh;
  const g = (k: StatKey) => (item.stats[k] ?? 0) * (1 + enh * 0.12);
  return Math.round(g("atk") * 4 + g("hp") * 0.4 + g("def") * 3 + g("crit") * 3 +
    g("critDmg") + g("lifesteal") * 4 + g("dodge") * 3 + g("spd") * 120);
}

/** 掉落是否自动出售（v2.0.16）：锁定/神器永不自动卖（isAutoProtected）；品质档按品质阈值；
 *  「卖所有不如身上的」档按装备战力与已穿同部位比——不比身上好（<=）就卖，
 *  比身上好或该部位为空则保留（弹窗/入包由调用方决定）。 */
export function shouldAutoSell(save: Save, item: Item): boolean {
  if (isAutoProtected(item)) return false;
  if (save.autoSell === AUTO_SELL_WORSE) {
    return gearScore(item) <= gearScore(save.gear[item.slot]);
  }
  return save.autoSell >= 0 && item.rarity <= save.autoSell;
}

/** 当前关卡这一只怪的种类：进度最后一只为精英/Boss */
export function monsterKind(stage: number, progress: number): "normal" | "elite" | "boss" {
  if (progress < stageNeed(stage) - 1) return "normal";
  if (isBossStage(stage)) return "boss";
  if (isEliteStage(stage)) return "elite";
  return "normal";
}

export function monsterFor(stage: number, progress = 0, rng: () => number = Math.random, realm = 1, opts?: { plain?: boolean; reinc?: number; noGolden?: boolean }): Monster {
  // 天界强度与收益按 60+天界关结算（v2.0.10/2.0.11）：此前按天界小关卡（1 关起）
  // 算血攻，玩家终局属性一路秒怪；现 effStage=60+stage 再叠血×8/攻×3.2/奖励×5，
  // 与掉落/悬赏/离线的 rewardStage 同口径。关卡显示/Boss 精英判定仍用天界关 stage
  const effStage = realm === 2 ? 60 + stage : stage;
  const zone = ZONES[zoneOf(stage)] ?? ZONES[0]!;
  const kind = monsterKind(stage, progress);
  const boss = kind === "boss";
  const elite = kind === "elite";
  const endless = realm !== 2 && stage > MAX_STAGE;
  // Boss 为各区大 Boss；精英从本区物种里抽（体型放大）；无尽深渊全图鉴 48 种随机；
  // 二周目天界：7 种天界怪随机，Boss 关为通天神龟·化身，60+关强度血×8 攻×3.2 奖励×5
  let picked: { name: string; sprite: string };
  if (realm === 2 && boss) picked = { name: "通天神龟·化身", sprite: "heaven-turtle" };
  else if (realm === 2) picked = HEAVEN_MONSTERS[Math.floor(rng() * HEAVEN_MONSTERS.length)] ?? HEAVEN_MONSTERS[0]!;
  else if (boss) picked = zone.boss;
  else if (endless) {
    const pool = [...SPECIES_KEYS, ...DRAGON_KEYS, ...GUIXU_KEYS]; // 无尽深渊：全图鉴 + 神话龙 + 归墟异兽随机出没
    const sp = pool[Math.floor(rng() * pool.length)] ?? "mon-crab";
    picked = { name: SPECIES[sp]?.name ?? DRAGON_SPECIES[sp]?.name ?? GUIXU_SPECIES[sp]?.name ?? "海怪", sprite: sp };
  } else picked = zone.monsters[Math.floor(rng() * zone.monsters.length)] ?? zone.monsters[0]!;
  // 黄金怪（捕鱼达人式）：3% 概率，金色大体型发光，血量×3 攻击×1.25，
  // 经验/金币×5，必掉史诗以上装备（掉落结算见 App）
  // plain：小队战基准怪不吃无尽深渊赛季词缀（v1.8.8：基准 61-75 关曾白嫖狂暴季攻+20%/
  // 潮汐收益，难度与文案对不上；小队强度只由各自系数决定）
  const abyss = realm === 2 || opts?.plain ? null : abyssAffix(stage);
  const golden = !opts?.plain && !opts?.noGolden && !boss && rng() < (abyss?.id === "pearl" ? 0.09 : 0.03); // noGolden：手动切关/传送/撤退不重随黄金怪（v2.5.3 防反复切关刷）
  const hpMult = (boss ? 5.5 : elite ? 3.0 : 1) * (golden ? 3 : 1) * (abyss?.id === "shell" ? 1.35 : 1) *
    (realm === 2 ? 8 : 1);
  const atkMult = (boss ? 1.5 : elite ? 1.25 : 1) * (golden ? 1.25 : 1) *
    (abyss?.id === "frenzy" ? 1.2 : abyss?.id === "blood" ? 1.1 : 1) * (realm === 2 ? 3.2 : 1);
  const reincTier = Math.max(0, Math.min(REINC_MAX, Math.floor(opts?.reinc ?? 0)));
  const hp = Math.round((150 + 18 * effStage) * Math.pow(1.031, effStage - 1) * hpMult * reincMonsterMult(reincTier));
  const affixes: AffixKey[] = [];
  if (elite || boss) {
    affixes.push(AFFIX_KEYS[Math.floor(rng() * AFFIX_KEYS.length)] ?? "rage");
    if (endless && boss) {
      const second = AFFIX_KEYS[Math.floor(rng() * AFFIX_KEYS.length)] ?? "shell";
      if (!affixes.includes(second)) affixes.push(second);
    }
  }
  return {
    name: (golden ? "黄金·" : "") + (elite ? "精英·" : "") +
      (endless && boss ? "无尽·" : "") + picked.name,
    sprite: picked.sprite,
    zone: realm === 2
      ? `${HEAVEN_ZONES[Math.min(3, Math.floor((stage - 1) / 15))]}·二周目`
      : endless ? "无尽深渊" : zone.name,
    filter: realm === 2 ? "brightness(1.18) hue-rotate(-24deg) saturate(1.15)"
      : endless ? "brightness(.45) hue-rotate(60deg) saturate(1.4)" : zone.filter,
    boss, elite, golden, stage, affixes, abyss,
    hp, maxHp: hp,
    atk: Math.round((6 + 1.5 * effStage) * Math.pow(1.036, effStage - 1) * atkMult * (affixes.includes("rage") ? 1.3 : 1) * reincMonsterMult(reincTier)),
    def: Math.round(stage * 0.18 * (boss ? 1.5 : elite ? 1.25 : 1)),
    exp: Math.round(monExpBase(effStage) * (boss ? 6 : elite ? 3 : 1) * (golden ? 5 : 1) *
      (abyss?.id === "tide" ? 1.5 : abyss?.id === "shell" ? 1.6 : 1) * (realm === 2 ? 5 : 1) * reincExpMult(reincTier)),
    gold: Math.round(monGoldBase(effStage) * (0.8 + rng() * 0.5) * (boss ? 6 : elite ? 3 : 1) * (golden ? 5 : 1) *
      (abyss?.id === "tide" ? 1.5 : 1) * (realm === 2 ? 5 : 1) * reincRewardMult(reincTier)),
    spd: (boss ? 0.8 : elite ? 0.95 : 0.9 + rng() * 0.3) * (affixes.includes("rage") ? 1.2 : 1) *
      (abyss?.id === "frenzy" ? 1.2 : 1),
    scale: Math.min(1.42, (boss ? 1.26 : elite ? 1.18 : 1) * (golden ? 1.28 : 1)),
    shieldHp: affixes.includes("shield") ? Math.round(hp * 0.25) : 0, summoned: false,
  };
}

let uid = Date.now() % 100000;
/** 装备掉落生成（v2.5.0 轮回装备）：等级跟随关卡（候选等级+0~2 随机），
 *  封顶当前轮回档上限 gearCapForReinc（普通档 Lv100、混沌5 Lv500）；
 *  天界候选=奖励关+40、魔域候选=85+7.3×(层-1)，同样不突破档上限。
 *  攻/血带等级成长×轮回倍率 1.30^档烘焙进属性。minRarity：保底品质
 *  （黄金怪必掉史诗以上 = 3） */
export function rollLoot(
  stage: number, rng: () => number = Math.random, minRarity = 0,
  opts?: { reinc?: number; heaven?: boolean; demonLayer?: number },
): Item {
  const slot = SLOT_KEYS[Math.floor(rng() * SLOT_KEYS.length)] ?? "weapon";
  const weights = RARITIES.map((r, i) =>
    i < minRarity ? 0 : r.weight * (1 + i * Math.min(stage, 60) * 0.02));
  let roll = rng() * weights.reduce((a, b) => a + b, 0);
  let ri = Math.max(0, Math.min(weights.length - 1, minRarity));
  for (let i = 0; i < weights.length; i++) {
    const w = weights[i] ?? 0;
    if (w <= 0) continue; // 保底以下的品质权重为0，rng=0时也不能命中
    roll -= w;
    if (roll <= 0) { ri = i; break; }
  }
  const rarity = RARITIES[ri] ?? RARITIES[0]!;
  const reinc = opts?.reinc ?? 0;
  const candidate = opts?.demonLayer !== undefined
    ? demonGearStage(opts.demonLayer)
    : opts?.heaven ? heavenGearStage(stage) : stage;
  const lv = gearLvFor(candidate + Math.floor(rng() * 3), reinc);
  const stats: Partial<Record<StatKey, number>> = {};
  const main = SLOTS[slot].main;
  const mainFlat = main === "atk" || main === "hp" ? gearFlatMult(lv, reinc) : 1;
  stats[main] = Math.round(gearMainBase(main, lv) * rarity.mult * mainFlat * (0.85 + rng() * 0.3) * 10) / 10;
  const pool = AFFIXES.slice();
  for (let n = 0; n < rarity.affixes && pool.length; n++) {
    const aff = pool.splice(Math.floor(rng() * pool.length), 1)[0];
    if (!aff) break;
    const v = rollAffixValue(aff, lv, rarity.mult, reinc, rng);
    stats[aff.key] = Math.round(((stats[aff.key] ?? 0) + v) * 10) / 10;
  }
  const names = SLOTS[slot].names;
  const setIdx = zoneOf(Math.min(stage, MAX_STAGE));
  return {
    id: `g${uid++}_${Math.floor(rng() * 1e6)}`, slot, rarity: ri, lv, enh: 0, stats,
    name: `${ZONES[setIdx]?.setName ?? ""}${names[Math.floor(rng() * names.length)] ?? names[0] ?? "装备"}`,
    set: setIdx,
  };
}

/** 精英/Boss 必掉；普通怪掉率随关卡涨（50 关 43%），与本地版 v1.0.3 同步 */
export const lootChance = (stage: number, kind: "normal" | "elite" | "boss", abyssId?: string | null) =>
  kind !== "normal" ? 1
    : Math.min(0.65, Math.min(0.5, 0.18 + stage * 0.005) + (abyssId === "frenzy" ? 0.15 : 0));
/** 掉装保底：连续这么多杀没掉装备，下一杀必掉（低关衰减时保底概率同乘衰减） */
export const LOOT_PITY = 6;
/** 低关刷装爆率倍率（v2.0.17）：gap=最高关-当前关；<=50 不衰减，
 *  >=200 只剩 10%，50~200 线性衰减（如差 125 关剩 55%）。 */
export function lowStageLootMult(gap: number): number {
  const g = Math.max(0, Math.floor(gap) || 0);
  if (g <= LOW_STAGE_LOOT.startGap) return 1;
  if (g >= LOW_STAGE_LOOT.fullGap) return LOW_STAGE_LOOT.minMult;
  const t = (g - LOW_STAGE_LOOT.startGap) / (LOW_STAGE_LOOT.fullGap - LOW_STAGE_LOOT.startGap);
  return 1 - (1 - LOW_STAGE_LOOT.minMult) * t;
}
/** 普通关卡装备掉落概率（v2.0.17）：普通/精英/Boss/黄金怪与保底统一乘
 *  低关衰减——Boss 必掉在差 200 关时也只剩 10%，保底同理不再绕过衰减。
 *  副本/秘境/试炼/魔域等小队战不走这里（调用方按原规则结算）。 */
export function stageLootChance(
  stage: number, maxStage: number, kind: "normal" | "elite" | "boss",
  abyssId?: string | null, golden = false, pity = false,
): number {
  const mult = lowStageLootMult(maxStage - stage);
  const base = golden || kind !== "normal" ? 1 : lootChance(stage, kind, abyssId);
  return Math.max(base * mult, pity ? mult : 0);
}
/** 装备出售价（v2.4.7 金币收支修复）：旧价只按装备等级线性算、等级
 *  封顶 85，无尽深渊里卖一件传说才 731 金币（428 关一杀 301M），
 *  出售/自动出售收入形同虚设。传 save 时与当前关击杀收入锚定
 *  （0.3 只怪金币×品质倍率，传说约 0.84 只），与旧价取大——主线
 *  价格不变、深渊恢复出售收入，卖金币 vs 分解强化石重新成为选择。
 *  按当前关（非最高关）结算，低关刷装不能按深渊价卖。 */
export const sellPrice = (item: Item, save?: Save) => {
  const legacy = Math.round((6 + item.lv * 3) * (RARITIES[item.rarity]?.mult ?? 1)) + item.enh * 10;
  if (!save) return legacy;
  const anchored = Math.round(monGoldBase(rewardStage(save)) * 0.3 *
    (RARITIES[item.rarity]?.mult ?? 1) * reincRewardMult(save.reinc ?? 0));
  return Math.max(legacy, anchored);
};
export const decomposeStones = (item: Item) =>
  ([1, 2, 4, 8, 16, 32][item.rarity] ?? 1) + Math.floor(item.lv / 12) + item.enh;
export const enhanceGoldCost = (item: Item) =>
  Math.round((15 + item.lv * 6) * Math.pow(1.55, item.enh));
export const enhanceStoneCost = (item: Item) => 2 + item.enh * 2;
/** 强化成功率：+3 前必成，递减到 +15 的 35%，+16~+20 再递减到 15%（v2.2.0） */
export const enhanceRate = (item: Item) =>
  item.enh < 3 ? 1 : item.enh < 15 ? Math.max(0.35, 0.92 - (item.enh - 3) * 0.05)
    : Math.max(0.15, 0.35 - (item.enh - 15) * 0.05);
/** +16 起另耗仙力（天界胜利产出）：+15→16 耗10，之后每级+10（v2.2.0 强化+20） */
export const enhanceXianliCost = (item: Item) => (item.enh >= 15 ? (item.enh - 14) * 10 : 0);

export function strike(
  atkStats: Stats, defVal: number, dodgePct: number, mult: number, critBonus = 0,
  rng: () => number = Math.random,
): { dmg: number; crit: boolean; dodged: boolean } {
  if (rng() * 100 < dodgePct) return { dmg: 0, crit: false, dodged: true };
  const crit = rng() * 100 < atkStats.crit + critBonus;
  let raw = atkStats.atk * mult * (0.9 + rng() * 0.2);
  if (crit) raw *= atkStats.critDmg / 100;
  return { dmg: Math.max(1, Math.round((raw * 100) / (100 + defVal * 6))), crit, dodged: false };
}

export function gainExp(save: Save, amount: number): number {
  if (save.lv >= LV_CAP) { save.exp = 0; return 0; }
  save.exp += amount;
  let ups = 0;
  while (save.lv < LV_CAP && save.exp >= expNeed(save.lv)) {
    save.exp -= expNeed(save.lv); save.lv++; ups++;
  }
  if (save.lv >= LV_CAP) save.exp = 0;
  return ups;
}

// —— 神魔岛·龙宫副本：30 关解锁，每日 3 次，小队战五波，通关大奖 ——
// 每波 3 只配合：肉盾在场队友减伤 50%，奶妈每 4 秒治疗最低血队友 8%，
// 刺客绕后攻击宠物（宠物有生命池，被打倒本波无法陪打），脆皮输出伤害高。
// 玩家点怪切换集火目标，默认集火奶妈。
export const DUNGEON = {
  name: "龙宫副本", unlockStage: 30, attemptsPerDay: 3,
  waves: [
    [{ name: "虾兵统领", sprite: "mon-kingcrab", role: "tank" },
     { name: "蟹将", sprite: "mon-crab", role: "dps" },
     { name: "蚌精奶妈", sprite: "mon-clam", role: "healer" }],
    [{ name: "石头鱼", sprite: "mon-stonefish", role: "tank" },
     { name: "饕餮", sprite: "mon-taotie", role: "dps" },
     { name: "樽链祭司", sprite: "guixu-salp", role: "healer" }], // v2.1.0 归墟异兽入龙宫（掉潮晶）
    [{ name: "玄武", sprite: "mon-xuanwu", role: "tank" },
     { name: "海蛇刺客", sprite: "mon-seasnake", role: "assassin" },
     { name: "海月祭司", sprite: "mon-moonjelly", role: "healer" }],
    [{ name: "烛龙", sprite: "mon-zhulong", role: "dps" },
     { name: "剑鱼刺客", sprite: "mon-swordfish", role: "assassin" },
     { name: "不死水母祭司", sprite: "guixu-jelly", role: "healer" }], // v2.1.0
    [{ name: "麒麟", sprite: "mon-qilin", role: "tank" },
     { name: "东海龙王·敖广", sprite: "mon-dragonking", role: "boss" },
     { name: "九尾狐", sprite: "mon-ninefox", role: "healer" }],
  ] as { name: string; sprite: string; role: SquadRole }[][],
  clearPearls: 15, clearStones: 80, // v2.3.0 难度收紧后通关补偿（珍珠12→15、强化石60→80）
  // v2.3.0 空间版难度单独收紧（不动 VPM 已校准档位）：基准封顶 75→95 关
  // （只影响最高关>75 的后期/终局玩家，中期档基准不变）、血系数 0.10→0.12、
  // 攻系数 1.32→1.50。终局装此前约 25 秒满血平推，现总血量约 ×2.75
  // （通关约 65-75 秒）、怪攻约 ×2.9（暴走一轮未打断有实际掉血压力，
  // 需集火奶妈/打断暴走/保伙伴，实力+运气通关）；中期档（≤75关）
  // 仅血 +20%、攻 +14%，仍可打。
  baseCap: 95, hpCoeff: 0.12, atkCoeff: 1.5,
};
export const ROLE_NAMES: Record<SquadRole, string> = {
  tank: "🛡肉盾", dps: "⚔输出", healer: "💚奶妈", assassin: "🗡刺客", boss: "👑龙王",
};
/** 龙宫每日次数状态（跨天自动重置为 3 次） */
export function dungeonState(save: Save, today: string) {
  if (!save.dungeon) save.dungeon = { date: "", left: 0, clears: 0 };
  if (save.dungeon.date !== today) {
    save.dungeon.date = today;
    save.dungeon.left = DUNGEON.attemptsPerDay;
  }
  // v2.7.0 资料片活动期间龙宫每日次数+2（3→5）：bonus 记已发日期，
  // 更新当天（次数可能已用掉）也补发+2，同一天不重复发
  if (festivalActive(today) && save.dungeon.bonus !== today) {
    save.dungeon.bonus = today;
    save.dungeon.left += FESTIVAL.dungeonBonus;
  }
  return save.dungeon;
}
/** 龙宫第 idx 波小队（3 只）：以最高关怪物为基准按职业缩放，基准关卡封顶 95
 *  （v2.3.0 空间版单独收紧：原封顶 75，终局装约 25 秒满血平推；现封顶 95 +
 *  血系数 0.12 + 攻系数 1.50，终局总血量约 ×2.75、怪攻约 ×2.9，通关约
 *  65-75 秒且有掉血压力；最高关 ≤75 的中期档只吃系数上调，基准不变）；
 *  第 5 波龙王按日期轮换四海龙王（敖广/敖钦/敖闰/敖顺） */
export function dungeonWave(save: Save, idx: number, today?: string): Monster[] {
  const base = monsterFor(Math.min(DUNGEON.baseCap, Math.max(DUNGEON.unlockStage, effectiveMaxStage(save))), 0, () => 0.5, 1, { plain: true, reinc: save.reinc ?? 0 });
  const waveMult = 1 + idx * 0.35;
  const roleStat: Record<SquadRole, { hp: number; atk: number; spd: number }> = {
    tank: { hp: 3.2, atk: 0.7, spd: 0.75 },
    dps: { hp: 1.3, atk: 1.7, spd: 1.0 },
    healer: { hp: 1.1, atk: 0.5, spd: 0.8 },
    assassin: { hp: 1.2, atk: 1.35, spd: 1.25 },
    boss: { hp: 4.5, atk: 1.5, spd: 0.85 },
  };
  const wave = [...(DUNGEON.waves[idx] ?? DUNGEON.waves[0]!)];
  if (idx === DUNGEON.waves.length - 1 && today) {
    const king = dragonKingOf(today);
    wave[1] = { name: king.name, sprite: king.sprite, role: "boss" };
  }
  return wave.map((b) => {
    const rs = roleStat[b.role];
    const hp = Math.round(base.hp * DUNGEON.hpCoeff * rs.hp * waveMult); // v2.3.0 血系数 0.12（原 0.10）
    return {
      name: b.name, sprite: b.sprite, role: b.role,
      zone: `神魔岛·龙宫 ${idx + 1}/5`,
      filter: "hue-rotate(-18deg) saturate(1.25)",
      boss: b.role === "boss", elite: false, golden: false, stage: base.stage,
      affixes: [], abyss: null, dungeonIdx: idx,
      hp, maxHp: hp,
      atk: Math.round(base.atk * DUNGEON.atkCoeff * rs.atk * (1 + idx * 0.12)), // v2.3.0 攻系数 1.50（原 1.32）
      def: base.def,
      exp: Math.round(base.exp * 1.2), gold: Math.round(base.gold * 1.2),
      spd: rs.spd, scale: b.role === "boss" ? 1.3 : b.role === "tank" ? 1.15 : 1,
    };
  });
}

/** 龙宫扫荡券（v2.7.0 资料片《跨海迎新》常驻新系统）：手动通关
 *  龙宫 1 次后解锁，1 张一键领整套通关奖励，不耗每日次数/挑战券。
 *  奖励与手动通关同口径：珍珠25（通关15+五波各2）、强化石80、
 *  伙伴碎片3、霓裳碎片5、潮晶6、五波必掉装备5件（等级按龙宫
 *  基准关封顶95、带轮回倍率）、20% 专武否则碎片+2、经验金币按
 *  五波结算（含贪婪/伙伴/皮肤加成）。扫荡不点亮图鉴、不掉龙珠、
 *  不刷归墟异兽击杀——手动打保留独有收益。来源：活动登录礼/
 *  礼包/里程碑、手动通关龙宫 25% 掉、裂缝通关 20% 掉、30 珍珠
 *  购买（扫荡珍珠回 25，净耗珍珠换材料装备，防买扫循环）。 */
export const SWEEP = {
  wavePearls: 10, gearDrops: 5, buyPearls: 30,
  manualDropChance: 0.25, riftDropChance: 0.2,
} as const;
export const sweepUnlocked = (save: Save) => (save.dungeon?.clears ?? 0) >= 1;
export interface SweepResult {
  pearls: number; stones: number; petShards: number; silk: number; tide: number;
  gold: number; exp: number; ups: number;
  items: Item[]; artifact: Item | null; artifactShards: number;
}
export function sweepDungeon(save: Save, rng: () => number = Math.random): SweepResult | null {
  if (!save.cls || !sweepUnlocked(save) || (save.sweepTickets ?? 0) < 1) return null;
  save.sweepTickets = (save.sweepTickets ?? 0) - 1;
  if (!save.dungeon) save.dungeon = { date: "", left: 0, clears: 0 };
  save.dungeon.clears++;
  save.counters.sweepCount = (save.counters.sweepCount ?? 0) + 1;
  const baseStage = Math.min(DUNGEON.baseCap,
    Math.max(DUNGEON.unlockStage, effectiveMaxStage(save)));
  const waveMon = dungeonWave(save, 0)[0];
  const exp = Math.round((waveMon?.exp ?? 0) * DUNGEON.waves.length * greedMult(save));
  const gold = Math.round((waveMon?.gold ?? 0) * DUNGEON.waves.length * greedMult(save));
  save.gold += gold;
  save.counters.goldEarned += gold;
  const ups = gainExp(save, exp);
  const pearls = DUNGEON.clearPearls + SWEEP.wavePearls;
  save.pearls = (save.pearls || 0) + pearls;
  save.stones += DUNGEON.clearStones;
  save.petShards = (save.petShards || 0) + 3;
  save.silk = (save.silk || 0) + 5;
  save.tide = (save.tide || 0) + 6;
  const items: Item[] = [];
  for (let i = 0; i < SWEEP.gearDrops; i++) {
    items.push(rollLoot(baseStage, rng, 0, { reinc: save.reinc ?? 0 }));
  }
  let artifact: Item | null = null;
  let artifactShards = 0;
  if (rng() < 0.2) artifact = makeArtifact(save, save.cls);
  else { artifactShards = 2; save.shards = (save.shards || 0) + artifactShards; }
  return {
    pearls, stones: DUNGEON.clearStones, petShards: 3, silk: 5, tide: 6,
    gold, exp, ups, items, artifact, artifactShards,
  };
}
/** 珍珠购买扫荡券（30 珍珠/张）：扫荡珍珠回 25，净耗珍珠换
 *  强化石/霓裳/潮晶/装备/专武机会，珍珠不足返回 null 不扣费 */
export function buySweepTickets(save: Save, n = 1): { cost: number; count: number } | null {
  const count = Math.max(1, Math.floor(n) || 1);
  const cost = SWEEP.buyPearls * count;
  if ((save.pearls || 0) < cost) return null;
  save.pearls -= cost;
  save.sweepTickets = (save.sweepTickets || 0) + count;
  return { cost, count };
}

/** 异次元裂缝秘境：随机 1-4 只数码怪兽小队（种类不限可重复，随机肉盾/奶妈/刺客/输出配合），
 *  强度按当前关+5；通关随机珍珠 3-8+强化石 20-50，死了掉一关进度（结算见 App） */
/** 裂缝强度关卡：当前关+5，实际封顶 90 关（v1.8.8 加入 Math.min(90,…) 封顶，v2.0.7 玩家反馈「139 关裂缝打不动」复核：riftStage(139 关)=90，裂缝小队怪 stage 均为 90，深渊冲层不再抬裂缝难度） */
export const riftStage = (save: Save) => Math.min(90, rewardStage(save) + 5);
export function riftSquad(save: Save, rng: () => number = Math.random): Monster[] {
  const stage = riftStage(save);
  const base = monsterFor(stage, 0, () => 0.5, 1, { plain: true, reinc: save.reinc ?? 0 });
  const roles: SquadRole[] = ["tank", "dps", "healer", "assassin"];
  const roleStat: Record<string, { hp: number; atk: number; spd: number }> = {
    tank: { hp: 3.2, atk: 0.7, spd: 0.75 },
    dps: { hp: 1.3, atk: 1.7, spd: 1.0 },
    healer: { hp: 1.1, atk: 0.5, spd: 0.8 },
    assassin: { hp: 1.2, atk: 1.35, spd: 1.25 },
  };
  const count = 1 + Math.floor(rng() * 4);
  const out: Monster[] = [];
  for (let i = 0; i < count; i++) {
    const sprite = DIGI_KEYS[Math.floor(rng() * DIGI_KEYS.length)] ?? "digi-gear";
    const role = roles[Math.floor(rng() * roles.length)] ?? "dps";
    const rs = roleStat[role] ?? roleStat["dps"]!;
    const hp = Math.round(base.hp * 0.22 * rs.hp); // v1.8.5 与龙宫同档血量系数
    out.push({
      name: DIGI_SPECIES[sprite]?.name ?? "数码怪兽", sprite, role,
      zone: "异次元海域·裂缝秘境",
      filter: "hue-rotate(60deg) saturate(1.4)",
      boss: false, elite: true, golden: false, stage,
      affixes: [], abyss: null, rift: true,
      hp, maxHp: hp,
      atk: Math.round(base.atk * 0.55 * rs.atk),
      def: base.def,
      exp: Math.round(base.exp * 2), gold: Math.round(base.gold * 2),
      spd: rs.spd, scale: role === "tank" ? 1.12 : 1,
    });
  }
  return out;
}

/** 造一把神器（专武/定海神针/归墟四神器）：神器品质，等级随最高关
 *  （下限 30，天界按奖励关+40），封顶当前轮回档上限（v2.5.0 与普通
 *  装备同表：普通档 Lv100、混沌5 Lv500），攻/血带等级成长×轮回倍率 */
export function makeArtifact(save: Save, kind: ArtifactKey): Item {
  const def = ARTIFACTS[kind];
  const reinc = save.reinc ?? 0;
  const candidate = Math.max(
    30, effectiveMaxStage(save),
    save.realm === 2 ? heavenGearStage(rewardStage(save)) : 0,
  );
  const lv = gearLvFor(candidate, reinc);
  const mult = RARITIES[5]?.mult ?? 3.2;
  const main = SLOTS[def.slot].main;
  const mainFlat = main === "atk" || main === "hp" ? gearFlatMult(lv, reinc) : 1;
  // 固定百分比副属性（不随轮回等级缩放，见 gearStatScale）：武器沿用
  // 旧值，四神器各有侧重；神铠生命副属性是固定值属性，随等级与轮回
  // 倍率成长（与攻/血同规则）
  const sub: Partial<Record<StatKey, number>> = def.slot === "weapon"
    ? { crit: 12, critDmg: 40, lifesteal: 5 }
    : def.slot === "helm" ? { crit: 8, dodge: 4 }
    : def.slot === "armor"
      ? { hp: Math.round(gearMainBase("hp", lv) * 1.2 * gearFlatMult(lv, reinc)), lifesteal: 3 }
    : def.slot === "boots" ? { spd: 0.12, crit: 6 }
    : { critDmg: 30, lifesteal: 4 };
  return {
    id: `art_${kind}_${Date.now()}_${Math.floor(Math.random() * 1e6)}`,
    slot: def.slot, rarity: 5, lv, enh: 0, set: 5, // v2.4.8 神器不再恒锁定，可手动卖/分解
    name: def.name, artifact: kind, icon: def.icon,
    stats: {
      [main]: Math.round(gearMainBase(main, lv) * mult * mainFlat * 10) / 10,
      ...sub,
    },
  };
}

/** 定海神针试炼小队：镇海玄武（肉盾）+ 器灵（Boss）+ 九尾狐（奶妈），
 *  强度按最高关基准并封顶 75（v1.8.8：此前无封顶，深渊冲层后试炼会涨到打不动）；
 *  失败可重试不掉关，通关必得定海神针（结算见 App） */
export function needleTrialSquad(save: Save): Monster[] {
  const base = monsterFor(Math.min(75, Math.max(40, effectiveMaxStage(save))), 0, () => 0.5, 1, { plain: true, reinc: save.reinc ?? 0 });
  const defs: { name: string; sprite: string; role: SquadRole; hp: number; atk: number }[] = [
    { name: "镇海玄武", sprite: "mon-xuanwu", role: "tank", hp: 3.6, atk: 0.75 },
    { name: "定海神针·器灵", sprite: "weapon-needle", role: "boss", hp: 4.2, atk: 1.5 },
    { name: "九尾狐", sprite: "mon-ninefox", role: "healer", hp: 1.2, atk: 0.55 },
  ];
  return defs.map((b) => {
    const hp = Math.round(base.hp * 0.18 * b.hp);
    return {
      name: b.name, sprite: b.sprite, role: b.role,
      zone: "龙宫深处·定海神针试炼",
      filter: "hue-rotate(-18deg) saturate(1.3)",
      boss: b.role === "boss", elite: false, golden: false, stage: base.stage,
      affixes: [], abyss: null, trial: true,
      hp, maxHp: hp,
      atk: Math.round(base.atk * 0.66 * b.atk), // v1.8.8 明示系数（=旧 0.55×狂暴季泄漏 1.2，75 关档净强度不变）
      def: base.def,
      exp: Math.round(base.exp * 3), gold: Math.round(base.gold * 3),
      spd: 0.85, scale: b.role === "boss" ? 1.3 : b.role === "tank" ? 1.15 : 1,
    };
  });
}

/** 通天神龟挑战小队：云鹤仙使（奶妈）+ 通天神龟（Boss）+ 雷公童子（刺客），
 *  强度按 max(50, 下界最高关) 基准并封顶 60（深渊层数不抬难度，同龙宫 v1.8.5）；
 *  胜利开启二周目，失败回存档点龙珠不消耗（结算见 App） */
export function turtleSquad(save: Save): Monster[] {
  const base = monsterFor(Math.min(60, Math.max(50, effectiveMaxStage(save))), 0, () => 0.5, 1, { plain: true, reinc: save.reinc ?? 0 });
  const defs: { name: string; sprite: string; role: SquadRole; hp: number; atk: number }[] = [
    { name: "云鹤仙使", sprite: "heaven-crane", role: "healer", hp: 1.4, atk: 0.6 },
    { name: "通天神龟", sprite: "heaven-turtle", role: "boss", hp: 5.5, atk: 1.6 },
    { name: "雷公童子", sprite: "heaven-thunder", role: "assassin", hp: 1.6, atk: 1.3 },
  ];
  return defs.map((b) => {
    const hp = Math.round(base.hp * 0.22 * b.hp);
    return {
      name: b.name, sprite: b.sprite, role: b.role,
      zone: "通天神龟·存档点",
      filter: "brightness(1.15) hue-rotate(-20deg)",
      boss: b.role === "boss", elite: false, golden: false, stage: base.stage,
      affixes: [], abyss: null, turtle: true,
      hp, maxHp: hp,
      atk: Math.round(base.atk * 0.55 * b.atk),
      def: base.def,
      exp: Math.round(base.exp * 5), gold: Math.round(base.gold * 5),
      spd: 0.85, scale: b.role === "boss" ? 1.35 : 1,
    };
  });
}

// —— 终焉之战（v2.5.1）：轮回前必须打过魔化鲸鱼娘·女魔头大 Boss ——
// 100 级在龙宫面板挑战（失败无惩罚可重试、撤退不掉关）。阶段：
// 70% 二阶段召唤 1-3 只普通/精英/Boss 级魔物（召唤在场 Boss 减伤
// 60% 逼集火，召唤全清后周期再召唤）；40% 三阶段狂暴攻+40%速+35%；
// 10% 超级狂暴警告 3 秒→无敌 10 秒攻速大涨→虚弱 12 秒承伤+50%。
// 技能：魅惑（预警 2 秒，定海神针群体晕眩/晕眩技能可打断，中招
// 3 秒不能攻击与放技能）、护盾（8% 最大生命护盾池）、吸血（普攻
// 30% 吸血，vamp 词缀结算）。强度锚定当档毕业装：血攻随装备成长
// 倍率 gearPowerMult(cap)×1.30^档 缩放（普通怪 1.35^档 完全跟不上
// v2.5.0 装备成长，锚怪会一刀秒），逐档模拟毕业装 60-120 秒
// 实力+运气（召唤分流/护盾/魅惑/无敌拉长有效战斗时间）。
export const FINAL_BOSS = {
  name: "魔化鲸鱼娘·女魔头", sprite: "boss-demonwhale", unlockLv: 100,
  phase2At: 0.7, phase3At: 0.4, phase4At: 0.1,
  summonGuard: 0.4, // 召唤在场时 Boss 只吃 40% 伤害（减伤 60%）
  charmCd: 22, charmWarn: 2, charmDur: 3,
  shieldCd: 30, shieldPct: 0.08,
  summonCd: 28, superWarn: 3, invulnDur: 10, weakDur: 12, weakMult: 1.5,
} as const;
/** 当前档终焉之战是否已战胜（轮回门槛） */
export const finalCleared = (save: Save) =>
  (save.finalWinTier ?? -1) >= (save.reinc ?? 0);
/** 终焉奖励：首胜珍珠/潮晶大奖+当档上限传说保底；重复挑战小奖+史诗保底 */
export const finalReward = (tier: number, first: boolean) => first
  ? { pearls: 30 + tier * 10, tide: 20 + tier * 5, minRarity: 4 }
  : { pearls: 5, tide: 3, minRarity: 3 };
/** 装备成长缩放（相对普通档毕业装）：Boss 血攻锚点 */
const finalGearScale = (tier: number) =>
  (gearPowerMult(gearCapForReinc(tier)) * gearReincMult(tier)) / gearPowerMult(100);
export function finalBossFor(save: Save): Monster {
  const tier = clampReincTier(save.reinc ?? 0);
  const scale = finalGearScale(tier);
  const base = monsterFor(95, 0, () => 0.5, 1, { plain: true, reinc: tier });
  const hp = Math.round(9_500_000 * scale * (1 + tier * 0.09)); // 逐档模拟：毕业装有效战斗约 60-115 秒
  return {
    name: FINAL_BOSS.name, sprite: FINAL_BOSS.sprite, role: "boss",
    zone: `终焉之战 · ${reincName(tier)}档`,
    filter: "brightness(.55) hue-rotate(55deg) saturate(1.5)",
    boss: true, elite: false, golden: false, stage: 95,
    affixes: ["vamp"], abyss: null, finalBoss: true,
    hp, maxHp: hp,
    // 毕业装防御减伤后单下约 1.4-2.8% 最大生命（逐档模拟校准：玩家
    // 血防成长快于装备倍率，攻击另乘 1.18^档补齐），暴走 10 倍未打断
    // 约 14-28% 生命——必须留定海神针/晕眩打断暴走与魅惑
    atk: Math.round(85_000 * scale * (1 + tier * 0.05) * Math.pow(1.18, tier)),
    def: 8 + tier,
    exp: Math.round(base.exp * 20), gold: Math.round(base.gold * 20),
    spd: 0.9, scale: 1.45, shieldHp: 0, summoned: false,
  };
}
/** 二阶段召唤物：普通/精英/Boss 级随机（血攻按 Boss 本体比例） */
export function finalSummonFor(boss: Monster, rng: () => number = Math.random): Monster {
  const roll = rng();
  const grade = roll < 0.5 ? 0 : roll < 0.85 ? 1 : 2; // 普通50% 精英35% Boss级15%
  const pool = [...SPECIES_KEYS, ...DRAGON_KEYS, ...GUIXU_KEYS];
  const sprite = pool[Math.floor(rng() * pool.length)] ?? "mon-crab";
  const speciesName = SPECIES[sprite]?.name ?? DRAGON_SPECIES[sprite]?.name ??
    GUIXU_SPECIES[sprite]?.name ?? "魔物";
  const hp = Math.round(boss.maxHp * [0.03, 0.06, 0.12][grade]!);
  return {
    name: `${["魔化·", "精英魔化·", "Boss级魔化·"][grade]}${speciesName}`,
    sprite, role: grade === 2 ? "boss" : grade === 1 ? "assassin" : "dps",
    zone: boss.zone,
    filter: "brightness(.6) hue-rotate(55deg) saturate(1.6)",
    boss: grade === 2, elite: grade === 1, golden: false, stage: boss.stage,
    affixes: [], abyss: null, finalSummon: true,
    hp, maxHp: hp,
    atk: Math.round(boss.atk * [0.35, 0.5, 0.7][grade]!),
    def: boss.def,
    exp: Math.round(boss.exp * 0.05), gold: Math.round(boss.gold * 0.05),
    spd: 0.9 + grade * 0.1, scale: 1 + grade * 0.15,
    shieldHp: 0, summoned: false,
  };
}

/** 无尽魔域（v2.0.0）：100 级解锁小队战冲层，每层 3-5 只配合（必带肉盾+奶妈，
 *  其余输出/刺客，5 只时含魔王 Boss），基准 85 关 plain；
 *  v2.0.14 反连点刷：怪血每层 +25%、怪攻每层 +15%（此前攻击不随层涨、高等级一路秒），
 *  且每日仅前 10 层通关给珍珠/伙伴碎片/必掉装备，超上限只冲最高层不再产出；
 *  通关自动进入下一层，撤退/战败结束冲层、最高层保留（结算见 App） */
export const DEMON = { unlockLv: 100, clearPearls: 5, clearPetShards: 2, hpPerLayer: 1.25, atkPerLayer: 1.15, dailyRewardLayers: 10 };
/** 今日魔域已领奖励层数（跨日自动清零，写回存档） */
export function demonRewardUsed(save: Save, today: string): number {
  if (save.demon.rewardDate !== today) { save.demon.rewardDate = today; save.demon.rewardLayers = 0; }
  return save.demon.rewardLayers ?? 0;
}
/** 本层通关是否还在每日奖励额度内（是则占一层额度） */
export function claimDemonReward(save: Save, today: string): boolean {
  if (demonRewardUsed(save, today) >= DEMON.dailyRewardLayers) return false;
  save.demon.rewardLayers = (save.demon.rewardLayers ?? 0) + 1;
  return true;
}
/** 魔域魔王层（v2.2.0）：每10层为魔王层，必带魔王且全队血攻×1.5；首通给里程碑大奖（只领一次） */
export const demonIsBossLayer = (layer: number) => layer > 0 && layer % 10 === 0;
export const demonMilestoneReward = (layer: number) => ({
  pearls: 20 + layer, shards: 10 + Math.floor(layer / 2), tide: 10 + layer,
});
export function demonSquad(save: Save, layer: number, rng: () => number = Math.random): Monster[] {
  const base = monsterFor(85, 0, () => 0.5, 1, { plain: true, reinc: save.reinc ?? 0 });
  const bossLayer = demonIsBossLayer(layer);
  const count = bossLayer ? 5 : 3 + Math.floor(rng() * 3); // 魔王层固定5只含魔王，其余3-5只
  const roles: SquadRole[] = count >= 5
    ? ["tank", "dps", "boss", "assassin", "healer"]
    : count === 4
      ? ["tank", "dps", "assassin", "healer"]
      : ["tank", rng() < 0.5 ? "dps" : "assassin", "healer"];
  const roleStat: Record<SquadRole, { hp: number; atk: number; spd: number }> = {
    tank: { hp: 3.2, atk: 0.7, spd: 0.75 },
    dps: { hp: 1.3, atk: 1.7, spd: 1.0 },
    healer: { hp: 1.1, atk: 0.5, spd: 0.8 },
    assassin: { hp: 1.2, atk: 1.35, spd: 1.25 },
    boss: { hp: 4.5, atk: 1.5, spd: 0.85 },
  };
  const pool = [...DRAGON_KEYS, ...SPECIES_KEYS, ...GUIXU_KEYS]; // v2.1.0 魔域混入归墟异兽（掉潮晶）
  const layerHpMult = Math.pow(DEMON.hpPerLayer, Math.max(0, layer - 1));
  const layerAtkMult = Math.pow(DEMON.atkPerLayer, Math.max(0, layer - 1));
  return roles.map((role) => {
    const sprite = pool[Math.floor(rng() * pool.length)] ?? "mon-crab";
    const rs = roleStat[role];
    const hp = Math.round(base.hp * 0.35 * rs.hp * layerHpMult * (bossLayer ? 1.5 : 1));
    return {
      name: `${bossLayer && role === "boss" ? "👹魔王·" : "魔·"}${DRAGON_SPECIES[sprite]?.name ?? SPECIES[sprite]?.name ?? GUIXU_SPECIES[sprite]?.name ?? "魔物"}`,
      sprite, role,
      zone: `无尽魔域 · 第 ${layer} 层`,
      filter: "hue-rotate(90deg) saturate(1.6) brightness(.85)",
      boss: role === "boss", elite: false, golden: false, stage: 85,
      affixes: [], abyss: null, demonLayer: layer,
      hp, maxHp: hp,
      atk: Math.round(base.atk * 0.8 * rs.atk * layerAtkMult * (bossLayer ? 1.5 : 1)),
      def: base.def,
      exp: Math.round(base.exp * 3), gold: Math.round(base.gold * 3),
      spd: rs.spd, scale: role === "boss" ? 1.3 : role === "tank" ? 1.15 : 1,
    };
  });
}

/** 神龟脚下存档点往返上下界：两边关卡进度分开存，养成全部保留 */
export function switchRealm(save: Save, to: number): boolean {
  if (!save.ng?.unlocked || save.realm === to) return false;
  // v2.5.3 两边进度先规范化：最高关不得小于当前关（坏档/旧档切换后
  // 出现当前>最高，切关/锁关/推进判断全乱）
  save.maxStage = Math.max(save.stage, save.maxStage);
  save.ng.maxStage = Math.max(save.ng.stage || 1, save.ng.maxStage || 1);
  if (save.ng.homeStage) save.ng.homeMax = Math.max(save.ng.homeStage, save.ng.homeMax || 1);
  if (to === 2) {
    save.ng.homeStage = save.stage;
    save.ng.homeMax = save.maxStage;
    save.stage = save.ng.stage || 1;
    save.maxStage = save.ng.maxStage || 1;
  } else {
    save.ng.stage = save.stage;
    save.ng.maxStage = save.maxStage;
    save.stage = save.ng.homeStage || save.stage;
    save.maxStage = save.ng.homeMax || save.maxStage;
  }
  save.realm = to;
  save.progress = 0;
  return true;
}

/** 离线收益：当前关卡单怪收益 × 每小时约 90 只 × 50% 效率，上限 12 小时（二周目奖励×5） */
export function offlineGains(save: Save, now: number): { hours: number; exp: number; gold: number } | null {
  if (!save.cls || !save.lastSeen) return null;
  const elapsedH = (now - save.lastSeen) / 3600000;
  if (elapsedH < 5 / 60) return null;
  const hours = Math.min(12, elapsedH);
  const kills = hours * 90 * 0.5;
  return {
    hours,
    // 二周目按奖励关（60+天界关）结算且不再叠 ×5，免得天界前期离线收益缩水（v1.8.8）
    exp: Math.round(monExpBase(rewardStage(save)) * kills * greedMult(save) * reincExpMult(save.reinc ?? 0)),
    gold: Math.round(monGoldBase(rewardStage(save)) * kills * greedMult(save) * reincRewardMult(save.reinc ?? 0)),
  };
}

// —— v2.6.0《潮汐远征》：借鉴同类放置打宝 RPG 的成熟玩法 ——
// ①伙伴远征派遣（《剑与远征》悬赏板式）：闲置伙伴派往已通关
// 海域，真实时间走表、离线照常，回来领取。产出按海域分工
// （浅滩金币经验/珊瑚林珍珠/沉船墓场强化石/深渊伙伴碎片/
// 熔岩海沟潮晶/鲸落圣殿霓裳碎片），金币经验锚定当前关击杀
// 收入（与悬赏/事件/离线同一口径，深渊不失控也不缩水），
// 材料为固定表×时长档×伙伴倍率。伙伴倍率派遣时锁定快照，
// 预览=领取；出战伙伴不能远征（陪打与远征二选一，闲置伙伴
// 从摆设变生产力，升级升星超进化多一层回报）。
export const EXPEDITION_HOURS = [1, 4, 8] as const;
/** 时长档收益倍率：长档总量大、时均略低，鼓励每天回来收菜 */
const EXPEDITION_TIME_MULT: Record<number, number> = { 1: 1, 4: 3.8, 8: 7 };
export const EXPEDITION_ZONES = [
  { name: "浅滩寻宝", desc: "金币+经验", unlockStage: 1 },
  { name: "珊瑚采珠", desc: "珍珠+金币", unlockStage: 11 },
  { name: "沉船打捞", desc: "强化石+金币", unlockStage: 21 },
  { name: "深渊探险", desc: "伙伴碎片+经验", unlockStage: 31 },
  { name: "熔岩采矿", desc: "潮晶+强化石", unlockStage: 41 },
  { name: "圣殿朝圣", desc: "霓裳碎片+珍珠", unlockStage: 51 },
] as const;
/** 同时远征队数：2 队，最高关 45 后 3 队（伙伴解锁过半） */
export const expeditionSlots = (save: Save) => (effectiveMaxStage(save) >= 45 ? 3 : 2);
export const expeditionZoneUnlocked = (save: Save, zone: number) =>
  effectiveMaxStage(save) >= (EXPEDITION_ZONES[zone]?.unlockStage ?? Infinity);
/** 伙伴远征倍率：有效等级每级+1%、每星+10%、超进化+20%，封顶×2.5 */
export function petExpeditionMult(save: Save, petId: string): number {
  const lv = Math.max(1, save.pet.lv[petId] ?? 1);
  const star = Math.max(1, Math.min(PET_MAX_STAR, save.pet.star?.[petId] ?? 1));
  const evo = (save.pet.evo?.[petId] ?? 0) > 0 ? 0.2 : 0;
  return Math.min(2.5, 1 + (petEffLv(lv) - 1) * 0.01 + (star - 1) * 0.1 + evo);
}
export interface ExpeditionReward {
  gold: number; exp: number; pearls: number; stones: number;
  petShards: number; tide: number; silk: number;
}
/** 远征奖励（确定性，预览与领取一致）：金币/经验按「只怪收入」
// 锚定当前关（浅滩 1 小时≈22 只金币+14 只经验，约为离线效率
// 的一半——伙伴单独出门比主人带队慢）；材料按海域固定表。 */
export function expeditionReward(
  save: Save, zone: number, hours: number, mult: number,
): ExpeditionReward {
  const tm = (EXPEDITION_TIME_MULT[hours] ?? 1) * Math.max(1, Math.min(2.5, mult));
  const anchor = rewardStage(save);
  const goldKills = [22, 8, 10, 0, 0, 0][zone] ?? 0;
  const expKills = [14, 0, 0, 10, 0, 0][zone] ?? 0;
  const stonesBase = zone === 2 ? 2 + anchor / 10 : zone === 4 ? 1 + anchor / 20 : 0;
  // 材料表校准（v2.6.0 模拟）：8 小时单队倍率1 珍珠3/碎片4/潮晶4/
  // 霓裳2，3 队全勤约与每日悬赏+龙宫同档，不冲垮珍珠/碎片经济
  return {
    gold: Math.round(monGoldBase(anchor) * goldKills * tm * greedMult(save) * reincRewardMult(save.reinc ?? 0)),
    exp: Math.round(monExpBase(anchor) * expKills * tm * greedMult(save) * reincExpMult(save.reinc ?? 0)),
    pearls: Math.floor(([0, 0.5, 0, 0, 0, 0.3][zone] ?? 0) * tm),
    stones: Math.floor(stonesBase * tm),
    petShards: Math.floor(([0, 0, 0, 0.6, 0, 0][zone] ?? 0) * tm),
    tide: Math.floor(([0, 0, 0, 0, 0.6, 0][zone] ?? 0) * tm),
    silk: Math.floor(([0, 0, 0, 0, 0, 0.3][zone] ?? 0) * tm),
  };
}
export const expeditionOf = (save: Save, petId: string) =>
  (save.expeditions ?? []).find((e) => e.petId === petId) ?? null;
export const expeditionReadyCount = (save: Save, now: number) =>
  (save.expeditions ?? []).filter((e) => now >= e.endAt).length;
/** 派遣：闲置（已解锁、非出战、未在远征）伙伴+已解锁海域+有空位 */
export function startExpedition(
  save: Save, petId: string, zone: number, hours: number, now: number,
): Expedition | null {
  const def = PETS.find((p) => p.id === petId);
  if (!def || !petUnlocked(save, def) || save.pet.id === petId) return null;
  if (!EXPEDITION_ZONES[zone] || !expeditionZoneUnlocked(save, zone)) return null;
  if (!(EXPEDITION_HOURS as readonly number[]).includes(hours)) return null;
  if (!save.expeditions) save.expeditions = [];
  if (save.expeditions.length >= expeditionSlots(save)) return null;
  if (expeditionOf(save, petId)) return null;
  const exp: Expedition = {
    petId, zone, hours, startAt: now, endAt: now + hours * 3600000,
    mult: petExpeditionMult(save, petId),
  };
  save.expeditions.push(exp);
  return exp;
}
/** 召回：提前结束无奖励（App 两步确认防误点） */
export function recallExpedition(save: Save, petId: string): boolean {
  if (!expeditionOf(save, petId)) return false;
  save.expeditions = (save.expeditions ?? []).filter((e) => e.petId !== petId);
  return true;
}
/** 领取：到点才可领，奖励按派遣时锁定的伙伴倍率与领取时关卡锚定 */
export function claimExpedition(
  save: Save, petId: string, now: number,
): (ExpeditionReward & { ups: number }) | null {
  const exp = expeditionOf(save, petId);
  if (!exp || now < exp.endAt) return null;
  save.expeditions = (save.expeditions ?? []).filter((e) => e.petId !== petId);
  const r = expeditionReward(save, exp.zone, exp.hours, exp.mult);
  save.gold += r.gold;
  save.counters.goldEarned += r.gold;
  save.pearls = (save.pearls || 0) + r.pearls;
  save.stones += r.stones;
  save.petShards = (save.petShards || 0) + r.petShards;
  save.tide = (save.tide || 0) + r.tide;
  save.silk = (save.silk || 0) + r.silk;
  save.counters.expeditionClaims = (save.counters.expeditionClaims ?? 0) + 1;
  const ups = r.exp > 0 ? gainExp(save, r.exp) : 0;
  return { ...r, ups };
}

// ②装备熔炼合成（放置打宝锻造式 3 合 1）：3 件同部位同品质
// 熔炼成 1 件高一品质。锁定/神器/传说（不能熔出神器）/洗练
// 待确认件不参与；自动挑战力最低的 3 件，保护好装备；产物
// 等级取 3 件最高（封顶当前轮回档上限）、强化清零、套装随
// 最高等级件、词条按新品质重随（与掉落同一公式）。金币花费
// 锚定击杀收入（1.5 只怪金币×目标品质档），深渊不失控。
export interface ForgeGroup {
  slot: SlotKey; rarity: number; items: Item[]; // 可熔炼件（战力升序）
  cost: number; productLv: number;
}
export const forgeCost = (save: Save, rarity: number) =>
  Math.round(monGoldBase(rewardStage(save)) * 1.5 * (rarity + 1) * reincRewardMult(save.reinc ?? 0));
const forgeEligible = (save: Save, item: Item) =>
  !item.artifact && !item.locked && item.rarity < 4 &&
  save.pendingReroll?.itemId !== item.id;
/** 背包可熔炼分组（每组≥3 件才列出），按品质升序 */
export function forgeGroups(save: Save): ForgeGroup[] {
  const groups: ForgeGroup[] = [];
  for (const slot of SLOT_KEYS) {
    for (let rarity = 0; rarity < 4; rarity++) {
      const items = save.bag
        .filter((i) => i.slot === slot && i.rarity === rarity && forgeEligible(save, i))
        .sort((a, b) => gearScore(a) - gearScore(b));
      if (items.length >= 3) {
        groups.push({
          slot, rarity, items, cost: forgeCost(save, rarity),
          productLv: Math.min(gearCapForReinc(save.reinc ?? 0),
            Math.max(...items.slice(0, 3).map((i) => i.lv))),
        });
      }
    }
  }
  return groups;
}
/** 熔炼一组：消耗战力最低 3 件+金币，产物入包（背包净-2 不超限） */
export function forgeGear(
  save: Save, slot: SlotKey, rarity: number, rng: () => number = Math.random,
): Item | null {
  const group = forgeGroups(save).find((g) => g.slot === slot && g.rarity === rarity);
  if (!group || save.gold < group.cost) return null;
  const consumed = group.items.slice(0, 3);
  const consumedIds = new Set(consumed.map((i) => i.id));
  save.gold -= group.cost;
  save.bag = save.bag.filter((i) => !consumedIds.has(i.id));
  const top = consumed.reduce((a, b) => (b.lv > a.lv ? b : a));
  const lv = group.productLv;
  const ri = rarity + 1;
  const rarityDef = RARITIES[ri] ?? RARITIES[0]!;
  const reinc = save.reinc ?? 0;
  const stats: Partial<Record<StatKey, number>> = {};
  const main = SLOTS[slot].main;
  const mainFlat = main === "atk" || main === "hp" ? gearFlatMult(lv, reinc) : 1;
  stats[main] = Math.round(gearMainBase(main, lv) * rarityDef.mult * mainFlat * (0.85 + rng() * 0.3) * 10) / 10;
  const pool = AFFIXES.slice();
  for (let n = 0; n < rarityDef.affixes && pool.length; n++) {
    const aff = pool.splice(Math.floor(rng() * pool.length), 1)[0];
    if (!aff) break;
    const v = rollAffixValue(aff, lv, rarityDef.mult, reinc, rng);
    stats[aff.key] = Math.round(((stats[aff.key] ?? 0) + v) * 10) / 10;
  }
  const names = SLOTS[slot].names;
  const setIdx = top.set ?? zoneOf(Math.min(save.stage, MAX_STAGE));
  const item: Item = {
    id: `g${uid++}_${Math.floor(rng() * 1e6)}`, slot, rarity: ri, lv, enh: 0, stats,
    name: `${ZONES[setIdx]?.setName ?? ""}${names[Math.floor(rng() * names.length)] ?? names[0] ?? "装备"}`,
    set: setIdx,
  };
  save.bag.push(item);
  if (ri >= 4) save.counters.legendFound += 1;
  save.counters.forgeCount = (save.counters.forgeCount ?? 0) + 1;
  return item;
}

// ③快速巡海（《剑与远征》快速挂机式）：即领 2 小时离线口径
// 收益（90 只怪经验/金币，与 offlineGains 同公式）+强化石+
// 伙伴碎片。每日第 1 次免费，之后珍珠 5/10/20/40 续购，
// 每天上限 5 次——珍珠多一个消耗口，忙时不用挂机等收益。
export const PATROL = { maxPerDay: 5, pearlCosts: [0, 5, 10, 20, 40] } as const;
export const patrolUsedToday = (save: Save, dateStr: string) =>
  save.patrol?.date === dateStr ? Math.max(0, Math.min(PATROL.maxPerDay, save.patrol.used || 0)) : 0;
export const patrolCost = (save: Save, dateStr: string) => {
  const used = patrolUsedToday(save, dateStr);
  return used >= PATROL.maxPerDay ? null : (PATROL.pearlCosts[used] ?? null);
};
export const patrolReward = (save: Save) => ({
  exp: Math.round(monExpBase(rewardStage(save)) * 90 * greedMult(save) * reincExpMult(save.reinc ?? 0)),
  gold: Math.round(monGoldBase(rewardStage(save)) * 90 * greedMult(save) * reincRewardMult(save.reinc ?? 0)),
  stones: 5 + Math.floor(rewardStage(save) / 5),
  petShards: 2,
});
export function claimPatrol(
  save: Save, dateStr: string,
): { exp: number; gold: number; stones: number; petShards: number; cost: number; ups: number } | null {
  const cost = patrolCost(save, dateStr);
  if (cost === null || (save.pearls || 0) < cost) return null;
  save.pearls = (save.pearls || 0) - cost;
  save.patrol = { date: dateStr, used: patrolUsedToday(save, dateStr) + 1 };
  const r = patrolReward(save);
  save.gold += r.gold;
  save.counters.goldEarned += r.gold;
  save.stones += r.stones;
  save.petShards = (save.petShards || 0) + r.petShards;
  save.counters.patrolClaims = (save.counters.patrolClaims ?? 0) + 1;
  const ups = gainExp(save, r.exp);
  return { ...r, cost, ups };
}

/** 总战力：给玩家一个直观的推关参照（输出×生存的粗略合成，防御按本版减伤公式折算） */
export function powerScore(save: Save): number {
  const st = totalStats(save);
  const dps = st.atk * st.spd * (1 + (st.crit / 100) * (st.critDmg / 100 - 1));
  const ehp = st.hp * (1 + st.def * 0.06) * (1 + st.dodge / 120);
  return Math.round(Math.sqrt(dps * ehp) * 2);
}

/** 装备洗练：保留主属性与强化等级，重随副词条（条数随品质） */
export const rerollCost = (item: Item) => ({
  gold: Math.round((40 + item.lv * 10) * Math.pow(1.045, item.lv)),
  stones: 3 + item.rarity * 2,
});
/** 洗练候选词条（v2.0.3）：只生成新 stats 不动装备本身，玩家对比新旧后
 *  保留才生效、还原则丢弃候选。主属性保留原值，只重随副词条。
 *  新词条按当前轮回档倍率生成（v2.5.0，与掉落同公式） */
export function rollRerollCandidate(
  item: Item, rng: () => number = Math.random, reinc = 0,
): Partial<Record<StatKey, number>> {
  const main = SLOTS[item.slot].main;
  const stats: Partial<Record<StatKey, number>> = {};
  const mainVal = item.stats[main];
  if (mainVal !== undefined) stats[main] = mainVal;
  const rarity = RARITIES[item.rarity] ?? RARITIES[0]!;
  const pool = AFFIXES.slice();
  for (let n = 0; n < rarity.affixes && pool.length; n++) {
    const aff = pool.splice(Math.floor(rng() * pool.length), 1)[0];
    if (!aff) break;
    const v = rollAffixValue(aff, item.lv, rarity.mult, reinc, rng);
    stats[aff.key] = Math.round(((stats[aff.key] ?? 0) + v) * 10) / 10;
  }
  return stats;
}
export function rerollAffixes(
  item: Item, rng: () => number = Math.random, reinc = 0,
): Item {
  item.stats = rollRerollCandidate(item, rng, reinc);
  return item;
}

// —— 深海奇遇：每约 12 杀触发一次选择事件，给放置战斗加决策与惊喜 ——
export interface GameEvent { id: string; name: string; lines: string[] }
export const EVENTS: GameEvent[] = [
  { id: "chest", name: "沉船宝箱", lines: ["礁石后藏着一只锈迹斑斑的宝箱，缝里透出微光。", "开箱可能大赚，也可能触发机关。"] },
  { id: "whale", name: "受伤的小鲸", lines: ["一只小鲸被渔网缠住，正可怜巴巴地看着你。", "帮它脱困，鲸群会记住这份恩情。"] },
  { id: "altar", name: "潮汐祭坛", lines: ["古老的祭坛在潮汐中低鸣，献上金币可换取潮汐祝福。"] },
  { id: "merchant", name: "流浪商人", lines: ["背着大包袱的海龟商人游了过来：「好货，便宜卖！」"] },
  { id: "vortex", name: "幸运漩涡", lines: ["一个闪着金光的小漩涡在前方旋转，传说跳进去能捞到宝藏。", "也可能被甩得晕头转向。"] },
];
function eventScale(save: Save) {
  const st = rewardStage(save); // 二周目按 60+天界关结算（v1.8.8）
  // v2.4.7 锚定击杀收入：事件金币=3 只怪金币（商人石包/救小鲸/祭坛
  // 献祭同价，神秘装备×2，宝箱/漩涡奖励×2）、事件经验=1 只怪经验。
  // 旧公式金币 1.04^关卡 vs 收入 1.03^关卡、经验 1.035 vs 1.028，
  // 无尽深渊越深越失控（428 关石包 33.79B=112 只怪收入、经验=14 只），
  // 锚定后全关卡性价比恒定，主线价格与旧版基本一致（43 关 1037→1044）。
  return {
    gold: Math.round(monGoldBase(st) * 3 * reincRewardMult(save.reinc ?? 0)),
    stones: 3 + Math.floor(st / 6),
    exp: Math.round(monExpBase(st) * reincExpMult(save.reinc ?? 0)),
  };
}
export function rollEvent(rng: () => number = Math.random): GameEvent {
  return EVENTS[Math.floor(rng() * EVENTS.length)] ?? EVENTS[0]!;
}
/** 选项文案（含花费/奖励预览），disabled 表示金币不足 */
export function eventOptions(save: Save, ev: GameEvent): { text: string; disabled?: boolean }[] {
  const sc = eventScale(save);
  switch (ev.id) {
    case "chest": return [
      { text: "开箱（60% 大赚，40% 机关）" },
      { text: `谨慎绕开（经验+${fmtNum(sc.exp)}）` }];
    case "whale": return [
      { text: `花 ${fmtNum(sc.gold)} 金币治疗（回满+攻击+15%·20杀）`, disabled: save.gold < sc.gold },
      { text: "陪它游一圈（经验/金币+25%·20杀）" }];
    case "altar": return [
      { text: `献祭 ${fmtNum(sc.gold)} 金币（暴击+10%·25杀，强化石+${fmtNum(sc.stones)}）`, disabled: save.gold < sc.gold },
      { text: "祈祷（回满生命）" }];
    case "merchant": return [
      { text: `买强化石包（${fmtNum(sc.gold)} 金币 → 强化石+${fmtNum(sc.stones * 2)}）`, disabled: save.gold < sc.gold },
      { text: `买神秘装备（${fmtNum(sc.gold * 2)} 金币，稀有以上）`, disabled: save.gold < sc.gold * 2 },
      { text: "不买，继续赶路" }];
    case "vortex": return [
      { text: "跳进去（50% 金币翻倍奖励，50% 晕眩掉血）" },
      { text: `在岸边捡贝壳（强化石+${fmtNum(Math.max(1, Math.floor(sc.stones / 2)))}）` }];
    default: return [{ text: "继续" }];
  }
}
/** 结算奇遇选择；hpPct 为生命百分比变化（UI 应用，不致死），ups 为升级数 */
export function applyEvent(
  save: Save, ev: GameEvent, idx: number, rng: () => number = Math.random,
): { msg: string; hpPct: number; ups: number } {
  const sc = eventScale(save);
  save.counters.events = (save.counters.events ?? 0) + 1;
  const buff = (name: string, mods: Buff["mods"], kills: number) => {
    save.buff = { name, mods, killsLeft: kills };
  };
  // 定海神针线索：救小鲸/祭坛献祭/开沉船宝箱选第一项参与即得（成败都给，不纯看脸）
  let clueMsg = "";
  const clueName = NEEDLE_CLUES[ev.id];
  if (idx === 0 && clueName && save.needle && !save.needle.done &&
      !save.needle.clues.includes(ev.id)) {
    save.needle.clues.push(ev.id);
    clueMsg = ` 📜获得定海神针线索「${clueName}」（${save.needle.clues.length}/3）` +
      (save.needle.clues.length >= 3 ? "，线索集齐！去龙宫面板参加定海神针试炼" : "");
  }
  const withClue = (r: { msg: string; hpPct: number; ups: number }) =>
    clueMsg ? { ...r, msg: r.msg + clueMsg } : r;
  switch (ev.id) {
    case "chest":
      if (idx === 0) {
        if (rng() < 0.6) {
          save.gold += sc.gold * 2; save.stones += sc.stones;
          save.counters.goldEarned += sc.gold * 2;
          return withClue({ msg: `宝箱大开！金币+${fmtNum(sc.gold * 2)}，强化石+${fmtNum(sc.stones)}`, hpPct: 0, ups: 0 });
        }
        return withClue({ msg: "机关触发！被水流冲得七荤八素，生命-25%", hpPct: -25, ups: 0 });
      }
      return withClue({ msg: `绕开宝箱，稳步前行，经验+${fmtNum(sc.exp)}`, hpPct: 0, ups: gainExp(save, sc.exp) });
    case "whale":
      if (idx === 0) {
        if (save.gold < sc.gold) return withClue({ msg: "金币不足，小鲸失望地游走了", hpPct: 0, ups: 0 });
        save.gold -= sc.gold;
        buff("鲸群祝福", { atkPct: 15 }, 20);
        return withClue({ msg: "小鲸脱困，鲸群歌声环绕：生命回满，攻击+15%（20杀）", hpPct: 100, ups: 0 });
      }
      buff("小鲸陪游", { expGoldPct: 25 }, 20);
      return withClue({ msg: "小鲸陪你游了一程：经验/金币+25%（20杀）", hpPct: 0, ups: 0 });
    case "altar":
      if (idx === 0) {
        if (save.gold < sc.gold) return withClue({ msg: "金币不足，祭坛沉寂无声", hpPct: 0, ups: 0 });
        save.gold -= sc.gold; save.stones += sc.stones;
        buff("潮汐祝福", { crit: 10 }, 25);
        return withClue({ msg: `潮汐祝福降临：暴击+10%（25杀），强化石+${fmtNum(sc.stones)}`, hpPct: 0, ups: 0 });
      }
      return withClue({ msg: "祈祷让海水变得温柔，生命回满", hpPct: 100, ups: 0 });
    case "merchant":
      if (idx === 0) {
        if (save.gold < sc.gold) return withClue({ msg: "金币不足，商人摇了摇头", hpPct: 0, ups: 0 });
        save.gold -= sc.gold; save.stones += sc.stones * 2;
        return withClue({ msg: `买下强化石包：强化石+${fmtNum(sc.stones * 2)}`, hpPct: 0, ups: 0 });
      }
      if (idx === 1) {
        if (save.gold < sc.gold * 2) return withClue({ msg: "金币不足，商人收起了装备", hpPct: 0, ups: 0 });
        save.gold -= sc.gold * 2;
        const lootOpts = { reinc: save.reinc ?? 0, heaven: save.realm === 2 };
        let item = rollLoot(rewardStage(save) + 2, rng, 0, lootOpts);
        for (let tries = 0; item.rarity < 2 && tries < 30; tries++) {
          item = rollLoot(rewardStage(save) + 2, rng, 0, lootOpts); // 保底稀有以上
        }
        if (item.rarity < 2) { item.rarity = 2; rerollAffixes(item, rng, save.reinc ?? 0); }
        if (item.rarity === 4) save.counters.legendFound++;
        if (save.bag.length >= BAG_CAP) {
          // 满包不自动出售新装备（可能传说）：分解背包最差的未锁定非神器腾位
          // （v1.8.8；v2.0.16 锁定装备同样不作牺牲品）
          const pool = save.bag.filter((i) => i.rarity < 5 && !isAutoProtected(i));
          if (pool.length) {
            const worst = pool.reduce((a, i) => (gearScore(i) < gearScore(a) ? i : a));
            const stones = decomposeStones(worst);
            save.stones += stones;
            save.counters.decomposed++;
            save.bag = [item, ...save.bag.filter((i) => i.id !== worst.id)];
            return withClue({ msg: `神秘装备入手：${item.name}（${RARITIES[item.rarity]?.name}）已放入背包（背包已满，分解最差件${RARITIES[worst.rarity]?.name}·${worst.name}腾位，强化石+${fmtNum(stones)}）`, hpPct: 0, ups: 0 });
          }
          const price = sellPrice(item, save);
          save.gold += price;
          return withClue({ msg: `神秘装备入手：${item.name}（${RARITIES[item.rarity]?.name}），背包全是锁定/神器无处腾位，自动出售，金币+${fmtNum(price)}`, hpPct: 0, ups: 0 });
        }
        save.bag = [item, ...save.bag];
        return withClue({ msg: `神秘装备入手：${item.name}（${RARITIES[item.rarity]?.name}）已放入背包`, hpPct: 0, ups: 0 });
      }
      return withClue({ msg: "和商人道别，继续赶路", hpPct: 0, ups: 0 });
    case "vortex":
      if (idx === 0) {
        if (rng() < 0.5) {
          save.gold += sc.gold * 2;
          save.counters.goldEarned += sc.gold * 2;
          return withClue({ msg: `漩涡底下全是金币！金币+${fmtNum(sc.gold * 2)}`, hpPct: 0, ups: 0 });
        }
        return withClue({ msg: "被漩涡甩了出来，晕头转向，生命-20%", hpPct: -20, ups: 0 });
      }
      { const st2 = Math.max(1, Math.floor(sc.stones / 2));
        save.stones += st2;
        return withClue({ msg: `捡到发光贝壳，强化石+${fmtNum(st2)}`, hpPct: 0, ups: 0 }); }
    default:
      return withClue({ msg: "继续前行", hpPct: 0, ups: 0 });
  }
}

export function defaultSave(): Save {
  return {
    v: 15, cls: null, job: null, job2: null, lv: 1, exp: 0, gold: 60, stones: 0,
    stage: 1, maxStage: 1, progress: 0,
    gear: { weapon: null, helm: null, armor: null, boots: null, charm: null },
    bag: [], auto: true, speed: 1, kills: 0,
    talents: {}, seenStory: [], claimed: [],
    counters: { bossKills: 0, eliteKills: 0, enhanceOk: 0, legendFound: 0, decomposed: 0, deaths: 0, goldEarned: 0, skillsCast: 0, events: 0, goldenKills: 0, riftClears: 0, weeklyClaims: 0, expeditionClaims: 0, forgeCount: 0, patrolClaims: 0, sweepCount: 0 },
    autoSell: -1, sound: true, lastSeen: 0, cleared: false, endlessBest: 0,
    buff: null, eventIn: 12, dex: {}, pearls: 0,
    pet: { id: null, lv: {}, star: {}, evo: {} }, petShards: 0, petShardGift: true, daily: { date: "", prog: {}, claimed: {} },
    weekly: { week: "", prog: {}, claimed: {} }, mastery: 0,
    signin: { last: "", streak: 0 },
    dungeon: { date: "", left: 0, clears: 0 },
    dex2: {}, tickets: 0, sweepTickets: 0,
    shards: 0, needle: { clues: [], done: false }, dex3: {}, dex4: {}, tide: 0, skins: {}, skin: null, silk: 0,
    orbs: {}, essence: 0, realm: 1, ng: { unlocked: false, stage: 1, maxStage: 1, xianli: 0 },
    demon: { best: 0, clears: 0, rewardDate: "", rewardLayers: 0, milestones: [] }, reinc: 0, pendingReroll: null, rev: 0, finalWinTier: -1,
    festival: { date: "", prog: {}, claimed: {}, loginClaimed: [], fullDays: 0, giftClaimed: false, dungeonClears: 0, milestoneClaimed: {} }, noticeSeen: "",
    expeditions: [], patrol: { date: "", used: 0 },
  };
}

export function parseSave(raw: string | null): Save {
  if (!raw) return defaultSave();
  try {
    const parsed = JSON.parse(raw) as Partial<Save>;
    const s: Save = { ...defaultSave(), ...parsed, v: 15 }; // v14→v15：终焉之战 finalWinTier（v2.5.1，老档默认未战胜）
    // 字段级清洗（v1.7.3 试玩修复）：单个坏字段只修该字段，不整档重置丢进度
    const num = (v: unknown, min: number, max: number, dft: number) =>
      typeof v === "number" && Number.isFinite(v) ? Math.max(min, Math.min(max, v)) : dft;
    const int = (v: unknown, min: number, max: number, dft: number) =>
      Math.floor(num(v, min, max, dft));
    if (!s.cls || !(s.cls in CLASSES)) s.cls = null;
    if (!s.cls || !CLASSES[s.cls].jobs.some((j) => j.id === s.job)) s.job = null;
    s.lv = int(s.lv, 1, LV_CAP, 1);
    if (s.lv < 15) s.job = null; // v2.5.3 转职 15 级门槛（坏档低等级白嫖转职加成）
    // v2.4.9 上限修复：旧清洗把金币卡在 20 亿，深渊玩家 57.42B 金币
    // 一刷新就被砍到 2B（像轮回丢金币）。货币/计数上限抬到安全整数
    s.exp = int(s.exp, 0, 1_000_000_000_000, 0);
    s.gold = int(s.gold, 0, Number.MAX_SAFE_INTEGER, 0);
    s.stones = int(s.stones, 0, Number.MAX_SAFE_INTEGER, 0);
    s.kills = int(s.kills, 0, Number.MAX_SAFE_INTEGER, 0);
    s.stage = int(s.stage, 1, 100_000, 1);
    s.maxStage = Math.max(s.stage, int(s.maxStage, 1, 100_000, s.stage));
    s.progress = int(s.progress, 0, stageNeed(s.stage) - 1, 0);
    s.autoSell = int(s.autoSell, -1, AUTO_SELL_WORSE, -1); // v2.0.16 新增 3=卖所有不如身上的
    s.auto = s.auto !== false;
    s.sound = s.sound !== false;
    s.cleared = s.cleared === true;
    s.stageLock = s.stageLock === true; // v2.4.9 显式锁关（老档无此字段=未锁）
    s.endlessBest = int(s.endlessBest, 0, 100_000, 0);
    s.lastSeen = num(s.lastSeen, 0, Date.now() + 86_400_000, 0);
    const cleanItem = (rawItem: unknown, forceSlot?: SlotKey): Item | null => {
      if (!rawItem || typeof rawItem !== "object") return null;
      const it = rawItem as Partial<Item>;
      const slot = forceSlot ?? (SLOT_KEYS.includes(it.slot as SlotKey) ? (it.slot as SlotKey) : null);
      if (!slot) return null;
      const stats: Partial<Record<StatKey, number>> = {};
      if (it.stats && typeof it.stats === "object") {
        for (const k of Object.keys(STAT_NAMES) as StatKey[]) {
          const v = it.stats[k];
          if (typeof v === "number" && Number.isFinite(v) && v > 0) stats[k] = Math.min(v, 1_000_000_000_000_000);
        }
      }
      // v2.1.0 神器部位校验：神器字段与装备部位对不上（坏档/旧 bug）时只丢神器标记不丢装备
      const artifact = it.artifact && it.artifact in ARTIFACTS && ARTIFACTS[it.artifact].slot === slot
        ? it.artifact : undefined;
      return {
        id: typeof it.id === "string" && it.id ? it.id : `fix${Math.floor(Math.random() * 1e9)}`,
        slot,
        rarity: int(it.rarity, 0, RARITIES.length - 1, 0),
        // v2.5.0 装备等级上限随轮回档位（普通100→混沌5满级500），
        // 清洗上限同步 85→500，老装备等级/属性原样保留不降级
        lv: int(it.lv, 1, GEAR_LV_MAX, 1),
        enh: int(it.enh, 0, ENH_CAP, 0),
        stats,
        name: typeof it.name === "string" && it.name.trim() ? it.name.slice(0, 40) : SLOTS[slot].name,
        set: typeof it.set === "number" && it.set >= 0 && it.set < ZONES.length ? Math.floor(it.set) : null,
        // v2.4.8 存档 v14：旧档（v<14）神器 locked 是恒锁定强加的，一次性清除
        // 让存量重复神器可卖/分解；v14 起神器手动锁定正常保留
        ...(it.locked === true && !(artifact && (parsed.v ?? 1) < 14) ? { locked: true } : {}),
        ...(artifact ? { artifact } : {}),
        ...(typeof it.icon === "string" && it.icon ? { icon: it.icon.slice(0, 60) } : {}),
      };
    };
    const rawGear: Partial<Record<SlotKey, unknown>> = (parsed.gear && typeof parsed.gear === "object") ? parsed.gear : {};
    s.gear = { weapon: null, helm: null, armor: null, boots: null, charm: null };
    for (const slot of SLOT_KEYS) s.gear[slot] = cleanItem(rawGear[slot], slot);
    const cleanedBag = (Array.isArray(parsed.bag) ? parsed.bag : [])
      .map((it) => cleanItem(it))
      .filter((it): it is Item => it !== null);
    // 超限时神器/锁定装备不丢（v1.8.8 神器、v2.0.16 锁定：满包全锁定/神器时
    // 新神器临时超限保存，解析不能 slice 掉玩家锁住的装备）
    s.bag = cleanedBag.length <= BAG_CAP ? cleanedBag
      : [...cleanedBag.slice(0, BAG_CAP), ...cleanedBag.slice(BAG_CAP).filter((it) => it.rarity >= 5 || it.locked)];
    // v2.5.3 重复装备 id 去重：按 id 穿戴/卖/分解会一次移除多件，
    // 洗练待确认也只认第一件；重复件重新分配唯一 id（首件保留原 id）
    {
      const seenIds = new Set<string>();
      for (const item of [...SLOT_KEYS.map((slot) => s.gear[slot]), ...s.bag]) {
        if (!item) continue;
        if (seenIds.has(item.id)) item.id = `fix${Math.floor(Math.random() * 1e9)}-${seenIds.size}`;
        seenIds.add(item.id);
      }
    }
    const rawCounters: Partial<Counters> = (parsed.counters && typeof parsed.counters === "object") ? parsed.counters : {};
    s.counters = { ...defaultSave().counters };
    for (const k of Object.keys(s.counters) as (keyof Counters)[]) {
      s.counters[k] = int(rawCounters[k], 0, Number.MAX_SAFE_INTEGER, 0);
    }
    // v2→v3 迁移：奇遇增益/倒计时补字段，老存档不重置
    if (!s.buff || typeof s.buff !== "object" || !(s.buff.killsLeft > 0) ||
        typeof s.buff.name !== "string" || !s.buff.mods || typeof s.buff.mods !== "object") s.buff = null;
    else {
      s.buff.killsLeft = int(s.buff.killsLeft, 0, 10_000, 0); // v2.5.2 防 Infinity 增益永不结束
      // v2.5.3 buff 数值清洗：此前 mods 未钳制，坏档 atkPct=1e308
      // 直接把攻击撑到 Infinity；真实奇遇上限 atk15/crit10/expGold25
      const bm = s.buff.mods as Record<string, unknown>;
      s.buff = {
        name: s.buff.name.slice(0, 24),
        killsLeft: s.buff.killsLeft,
        mods: {
          ...(typeof bm.atkPct === "number" && bm.atkPct > 0 ? { atkPct: num(bm.atkPct, 0, 100, 0) } : {}),
          ...(typeof bm.crit === "number" && bm.crit > 0 ? { crit: num(bm.crit, 0, 100, 0) } : {}),
          ...(typeof bm.expGoldPct === "number" && bm.expGoldPct > 0 ? { expGoldPct: num(bm.expGoldPct, 0, 200, 0) } : {}),
        },
      };
      if (s.buff.killsLeft <= 0) s.buff = null;
    }
    s.eventIn = int(s.eventIn, 1, 100, 12); // v2.5.2 防 Infinity 奇遇永不触发
    // v3→v4 迁移：海洋图鉴补字段，只保留已知物种的正整数击杀数，老存档不重置
    const rawDex = (parsed.dex && typeof parsed.dex === "object") ? parsed.dex : {};
    s.dex = {};
    for (const k of SPECIES_KEYS) {
      const n = rawDex[k];
      // v2.5.3 只保留 >=1 的整数：0.5 这类值此前 int() 变 0 仍留 key，
      // 按 key 数算加成/解锁处会把零值条目算进去白嫖
      if (typeof n === "number" && Math.floor(n) >= 1) s.dex[k] = int(n, 1, Number.MAX_SAFE_INTEGER, 1);
    }
    // v4→v5 迁移：珍珠/伙伴/每日悬赏补字段并清洗，老存档不重置
    s.pearls = int(s.pearls, 0, Number.MAX_SAFE_INTEGER, 0); // v2.5.2 钳制防 1e999 变 Infinity
    if (!s.pet || typeof s.pet !== "object") s.pet = { id: null, lv: {}, star: {}, evo: {} };
    if (!s.pet.lv || typeof s.pet.lv !== "object") s.pet.lv = {};
    if (!s.pet.star || typeof s.pet.star !== "object") s.pet.star = {};
    if (!s.pet.evo || typeof s.pet.evo !== "object") s.pet.evo = {};
    const cleanPetLv: Record<string, number> = {};
    const cleanPetStar: Record<string, number> = {};
    const cleanPetEvo: Record<string, number> = {};
    for (const pet of PETS) {
      const star = s.pet.star[pet.id];
      if (typeof star === "number" && star > 1) {
        cleanPetStar[pet.id] = Math.max(1, Math.min(PET_MAX_STAR, Math.floor(star)));
      }
      // 超进化只认5星（防坏档白嫖100级）；等级上限随超进化抬到100
      if ((s.pet.evo[pet.id] ?? 0) > 0 && (cleanPetStar[pet.id] ?? 1) >= PET_MAX_STAR) {
        cleanPetEvo[pet.id] = 1;
      }
      const n = s.pet.lv[pet.id];
      if (typeof n === "number" && n > 0) {
        cleanPetLv[pet.id] = Math.max(1, Math.min(
          petMaxLv(cleanPetStar[pet.id] ?? 1, cleanPetEvo[pet.id] ?? 0), Math.floor(n)));
      }
    }
    s.pet.lv = cleanPetLv;
    s.pet.star = cleanPetStar;
    s.pet.evo = cleanPetEvo;
    s.petShards = int(s.petShards, 0, Number.MAX_SAFE_INTEGER, 0); // v2.5.2 钳制防 1e999 变 Infinity
    // v1.8.6 老玩家补发：旧存档无 petShardGift 字段（或未发）且已到 30 关/30 级，一次性补 15 碎片；
    // 还没到门槛的老存档保持未发，之后达标时由 maybePetShardGift 补上；新存档默认已发不补
    s.petShardGift = parsed.petShardGift === true;
    maybePetShardGift(s);
    if (!s.daily || typeof s.daily !== "object" || typeof s.daily.date !== "string" ||
        !s.daily.prog || typeof s.daily.prog !== "object" ||
        !s.daily.claimed || typeof s.daily.claimed !== "object") {
      s.daily = { date: "", prog: {}, claimed: {} };
    } else if (s.daily.questIds !== undefined) {
      // v1.8.8 当日悬赏锁定清单清洗：只保留 3 个不重复的已知任务，否则丢弃重抽
      const ids = Array.isArray(s.daily.questIds)
        ? [...new Set(s.daily.questIds.filter((id) => QUESTS.some((q) => q.id === id)))]
        : [];
      s.daily.questIds = ids.length === 3 ? ids : undefined;
    }
    // v5→v6 迁移：七日签到补字段并清洗，老存档不重置
    if (!s.signin || typeof s.signin !== "object" || typeof s.signin.last !== "string" ||
        typeof s.signin.streak !== "number" || !(s.signin.streak >= 0)) {
      s.signin = { last: "", streak: 0 };
    } else {
      s.signin.streak = int(s.signin.streak, 0, 100_000, 0);
    }
    // v6→v7 迁移：二次转职/龙宫副本补字段并清洗，老存档不重置（50 级满级玩家直接可二转）
    if (!s.cls || s.lv < JOB2_LV || !CLASSES[s.cls].jobs2.some((j) => j.id === s.job2)) s.job2 = null; // v2.5.3 二转 50 级门槛
    if (!s.dungeon || typeof s.dungeon !== "object" || typeof s.dungeon.date !== "string" ||
        typeof s.dungeon.left !== "number" || typeof s.dungeon.clears !== "number") {
      s.dungeon = { date: "", left: 0, clears: 0 };
    } else {
      // 每日次数上限=基础3+活动加成2（v2.7.0，挑战券/扫荡券另计）
      s.dungeon.left = int(s.dungeon.left, 0, DUNGEON.attemptsPerDay + FESTIVAL.dungeonBonus, 0);
      s.dungeon.clears = int(s.dungeon.clears, 0, Number.MAX_SAFE_INTEGER, 0);
      s.dungeon.bonus = typeof s.dungeon.bonus === "string" && festivalActive(s.dungeon.bonus)
        ? s.dungeon.bonus : undefined;
    }
    // v7 异次元数码图鉴补字段，只保留已知数码怪兽的正整数击杀数，老存档不重置
    const rawDex2 = (parsed.dex2 && typeof parsed.dex2 === "object") ? parsed.dex2 : {};
    s.dex2 = {};
    for (const k of DIGI_KEYS) {
      const n = rawDex2[k];
      // v2.5.3 只保留 >=1 的整数：0.5 这类值此前 int() 变 0 仍留 key，
      // 按 key 数算加成/解锁处会把零值条目算进去白嫖
      if (typeof n === "number" && Math.floor(n) >= 1) s.dex2[k] = int(n, 1, Number.MAX_SAFE_INTEGER, 1);
    }
    s.tickets = int(s.tickets, 0, Number.MAX_SAFE_INTEGER, 0); // v2.5.2 钳制防 1e999 变 Infinity
    s.sweepTickets = int(s.sweepTickets, 0, Number.MAX_SAFE_INTEGER, 0); // v2.7.0 龙宫扫荡券清洗
    // v7→v8 迁移：专武碎片/定海神针线索补字段并清洗，老存档不重置
    s.shards = int(s.shards, 0, Number.MAX_SAFE_INTEGER, 0); // v2.5.2 钳制防 1e999 变 Infinity
    if (!s.needle || typeof s.needle !== "object") s.needle = { clues: [], done: false };
    s.needle = {
      clues: Array.isArray(s.needle.clues)
        ? NEEDLE_CLUE_KEYS.filter((k) => (s.needle.clues as string[]).includes(k))
        : [],
      done: s.needle.done === true,
    };
    // v8 神话龙图鉴补字段，只保留已知神话龙的正整数击杀数，老存档不重置
    const rawDex3 = (parsed.dex3 && typeof parsed.dex3 === "object") ? parsed.dex3 : {};
    s.dex3 = {};
    for (const k of DRAGON_KEYS) {
      const n = rawDex3[k];
      // v2.5.3 只保留 >=1 的整数：0.5 这类值此前 int() 变 0 仍留 key，
      // 按 key 数算加成/解锁处会把零值条目算进去白嫖
      if (typeof n === "number" && Math.floor(n) >= 1) s.dex3[k] = int(n, 1, Number.MAX_SAFE_INTEGER, 1);
    }
    // v10→v11 迁移（v2.1.0《归墟潮汐》）：归墟图鉴/潮晶补字段并清洗，老存档不重置
    const rawDex4 = (parsed.dex4 && typeof parsed.dex4 === "object") ? parsed.dex4 : {};
    s.dex4 = {};
    for (const k of GUIXU_KEYS) {
      const n = rawDex4[k];
      // v2.5.3 只保留 >=1 的整数：0.5 这类值此前 int() 变 0 仍留 key，
      // 按 key 数算加成/解锁处会把零值条目算进去白嫖
      if (typeof n === "number" && Math.floor(n) >= 1) s.dex4[k] = int(n, 1, Number.MAX_SAFE_INTEGER, 1);
    }
    s.tide = int(s.tide, 0, Number.MAX_SAFE_INTEGER, 0); // v2.5.2 钳制防 1e999 变 Infinity
    // v8 皮肤衣橱补字段并清洗（只保留已知皮肤，穿戴必须是已收集的），老存档不重置
    const rawSkins = (parsed.skins && typeof parsed.skins === "object") ? parsed.skins : {};
    s.skins = {};
    for (const k of SKINS) if (rawSkins[k.id]) s.skins[k.id] = 1;
    s.skin = s.skin && s.skins[s.skin] ? s.skin : null;
    s.silk = int(s.silk, 0, Number.MAX_SAFE_INTEGER, 0); // v2.5.2 钳制防 1e999 变 Infinity
    // v8→v9 迁移：五行龙珠/精华/周目/仙力补字段并清洗，老存档不重置
    const rawOrbs = (parsed.orbs && typeof parsed.orbs === "object") ? parsed.orbs : {};
    s.orbs = {};
    for (const o of ORBS) if (rawOrbs[o.id]) s.orbs[o.id] = 1;
    s.essence = int(s.essence, 0, Number.MAX_SAFE_INTEGER, 0); // v2.5.2 钳制防 1e999 变 Infinity
    if (!s.ng || typeof s.ng !== "object") s.ng = { unlocked: false, stage: 1, maxStage: 1, xianli: 0 };
    s.ng = {
      unlocked: s.ng.unlocked === true,
      stage: int(s.ng.stage, 1, 100_000, 1),
      maxStage: int(s.ng.maxStage, 1, 100_000, 1),
      xianli: int(s.ng.xianli, 0, Number.MAX_SAFE_INTEGER, 0),
      homeStage: s.ng.homeStage ? int(s.ng.homeStage, 1, 100_000, 1) : undefined,
      homeMax: s.ng.homeMax ? int(s.ng.homeMax, 1, 100_000, 1) : undefined,
    };
    // v2.5.3 二周目备份进度规范化：最高关不得小于当前关
    s.ng.maxStage = Math.max(s.ng.stage, s.ng.maxStage);
    if (s.ng.homeStage) s.ng.homeMax = Math.max(s.ng.homeStage, s.ng.homeMax ?? s.ng.homeStage);
    s.realm = s.realm === 2 && s.ng.unlocked ? 2 : 1;
    // v9→v10 迁移：无尽魔域/轮回档位补字段并清洗，老存档不重置（80 级玩家直接进仙阶）
    s.reinc = int(s.reinc, 0, REINC_MAX, 0);
    s.finalWinTier = Math.min(s.reinc, int(s.finalWinTier, -1, REINC_MAX, -1)); // v15 终焉已战胜最高档不得高于当前轮回档（v2.5.3 防坏档跳过终焉门槛）
    s.rev = int(s.rev, 0, 2_000_000_000, 0); // v2.0.31 双开防回档版本号
    if (!s.demon || typeof s.demon !== "object") s.demon = { best: 0, clears: 0 };
    s.demon = {
      best: int(s.demon.best, 0, 100_000, 0),
      clears: int(s.demon.clears, 0, 1_000_000, 0),
      rewardDate: typeof s.demon.rewardDate === "string" ? s.demon.rewardDate : "",
      rewardLayers: int(s.demon.rewardLayers, 0, 10_000, 0),
      milestones: Array.isArray(s.demon.milestones)
        ? [...new Set(s.demon.milestones.filter((n) => typeof n === "number" && demonIsBossLayer(Math.floor(n))).map((n) => Math.floor(n)))]
        : [],
    };
    // v2.0.3 洗练待确认清洗：装备须仍在身上/背包，词条只留已知属性的正数，否则丢弃
    const cleanStats = (rawStats: unknown): Partial<Record<StatKey, number>> => {
      const out: Partial<Record<StatKey, number>> = {};
      if (rawStats && typeof rawStats === "object") {
        for (const k of Object.keys(STAT_NAMES) as StatKey[]) {
          const v = (rawStats as Partial<Record<StatKey, unknown>>)[k];
          if (typeof v === "number" && Number.isFinite(v) && v > 0) out[k] = Math.min(v, 1_000_000_000_000_000);
        }
      }
      return out;
    };
    const rawPending = (parsed.pendingReroll && typeof parsed.pendingReroll === "object")
      ? parsed.pendingReroll : null;
    const pendingItem = rawPending && typeof rawPending.itemId === "string"
      ? [...SLOT_KEYS.map((slot) => s.gear[slot]), ...s.bag]
          .find((it) => it && it.id === rawPending.itemId) ?? null
      : null;
    s.pendingReroll = rawPending && pendingItem && !pendingItem.artifact
      ? {
          itemId: pendingItem.id,
          oldStats: cleanStats(rawPending.oldStats),
          newStats: cleanStats(rawPending.newStats),
        }
      : null;
    if (s.pendingReroll &&
        (!Object.keys(s.pendingReroll.oldStats).length ||
         !Object.keys(s.pendingReroll.newStats).length)) {
      s.pendingReroll = null;
    }
    const rawTalents = (parsed.talents && typeof parsed.talents === "object") ? parsed.talents : {};
    s.talents = {};
    // v2.5.3 天赋清洗加等级门槛与总点数上限：此前 1 级坏档可点满
    // 仙阶天赋（talentPoints 变负数、属性白嫖）
    let talentBudget = Math.max(0, s.lv - 1);
    for (const t of TALENTS) {
      if ((t.unlockLv ?? 0) > s.lv || talentBudget <= 0) continue;
      const n = rawTalents[t.id];
      if (typeof n === "number" && n > 0) {
        const use = Math.min(TALENT_MAX, Math.floor(n), talentBudget);
        if (use > 0) { s.talents[t.id] = use; talentBudget -= use; }
      }
    }
    // v12→v13 迁移（v2.3.0）：每周悬赏/精通补字段并清洗，老存档不重置；
    // 精通层数夹到「总点数-已点天赋」以内，防坏档白嫖属性
    if (!s.weekly || typeof s.weekly !== "object" || typeof s.weekly.week !== "string" ||
        !s.weekly.prog || typeof s.weekly.prog !== "object" ||
        !s.weekly.claimed || typeof s.weekly.claimed !== "object") {
      s.weekly = { week: "", prog: {}, claimed: {} };
    } else if (s.weekly.questIds !== undefined) {
      const ids = Array.isArray(s.weekly.questIds)
        ? [...new Set(s.weekly.questIds.filter((id) => WEEKLY_QUESTS.some((q) => q.id === id)))]
        : [];
      s.weekly.questIds = ids.length === 3 ? ids : undefined;
    }
    // v2.5.2 悬赏进度清洗：只留已知任务的有限非负整数（防坏档 Infinity 直接领奖）
    for (const [box, defs] of [[s.daily, QUESTS], [s.weekly, WEEKLY_QUESTS]] as const) {
      const prog: Record<string, number> = {};
      for (const q of defs) {
        const n = (box.prog as Record<string, unknown>)[q.id];
        if (typeof n === "number" && n > 0) prog[q.id] = int(n, 0, Number.MAX_SAFE_INTEGER, 0);
      }
      box.prog = prog;
    }
    // v2.5.4 跨年活动/公告已读补字段并清洗，老存档不重置：进度只留
    // 已知目标的有限整数并封顶 need，登录礼只留活动日日期去重，
    // fullDays 夹到活动天数内，防坏档直接领奖/白嫖成就
    {
      const rawFest = (parsed.festival && typeof parsed.festival === "object") ? parsed.festival : null;
      const fest: FestivalSave = { date: "", prog: {}, claimed: {}, loginClaimed: [], fullDays: 0 };
      if (rawFest) {
        fest.date = typeof rawFest.date === "string" && festivalActive(rawFest.date) ? rawFest.date : "";
        if (fest.date) {
          for (const g of FESTIVAL_GOALS) {
            const n = (rawFest.prog as Record<string, unknown> | undefined)?.[g.id];
            if (typeof n === "number" && n > 0) fest.prog[g.id] = Math.min(g.need, int(n, 0, Number.MAX_SAFE_INTEGER, 0));
            if ((rawFest.claimed as Record<string, unknown> | undefined)?.[g.id]) fest.claimed[g.id] = 1;
          }
        }
        fest.loginClaimed = Array.isArray(rawFest.loginClaimed)
          ? [...new Set(rawFest.loginClaimed.filter((d) => typeof d === "string" && festivalActive(d)))]
          : [];
        fest.fullDays = int(rawFest.fullDays, 0, FESTIVAL.days.length, 0);
        // v2.7.0 资料片礼包/龙宫闹春里程碑清洗：礼包只认布尔真，
        // 通关累计夹到里程碑最高档，里程碑已领只留已知 id
        fest.giftClaimed = rawFest.giftClaimed === true;
        fest.dungeonClears = int(rawFest.dungeonClears, 0, 999, 0);
        fest.milestoneClaimed = {};
        for (const m of FESTIVAL_MILESTONES) {
          if ((rawFest.milestoneClaimed as Record<string, unknown> | undefined)?.[m.id]) {
            fest.milestoneClaimed[m.id] = 1;
          }
        }
      }
      s.festival = fest;
      s.noticeSeen = typeof parsed.noticeSeen === "string" ? parsed.noticeSeen.slice(0, 16) : "";
    }
    // v2.6.0 伙伴远征/快速巡海补字段并清洗，老存档不重置：远征只留
    // 已知伙伴（去重、最多 3 队）、已知海域/时长档、时长与 endAt
    // 一致、倍率夹到 1~2.5，防坏档白嫖奖励；巡海次数夹到每日上限
    {
      const rawExps = Array.isArray(parsed.expeditions) ? parsed.expeditions : [];
      const seenPets = new Set<string>();
      const exps: Expedition[] = [];
      for (const raw of rawExps) {
        if (!raw || typeof raw !== "object" || exps.length >= 3) continue;
        const e = raw as Partial<Expedition>;
        if (typeof e.petId !== "string" || seenPets.has(e.petId)) continue;
        if (!PETS.some((p) => p.id === e.petId)) continue;
        const zone = int(e.zone, 0, EXPEDITION_ZONES.length - 1, -1);
        const hours = (EXPEDITION_HOURS as readonly number[]).includes(e.hours ?? 0) ? (e.hours as number) : 0;
        if (zone < 0 || !hours) continue;
        const endAt = num(e.endAt, 0, Date.now() + 9 * 3600000, 0);
        const startAt = num(e.startAt, 0, endAt, Math.max(0, endAt - hours * 3600000));
        if (!endAt || endAt - startAt > hours * 3600000 + 60000) continue;
        seenPets.add(e.petId);
        exps.push({ petId: e.petId, zone, hours, startAt, endAt, mult: num(e.mult, 1, 2.5, 1) });
      }
      s.expeditions = exps;
      const rawPatrol = (parsed.patrol && typeof parsed.patrol === "object") ? parsed.patrol : null;
      s.patrol = {
        date: typeof rawPatrol?.date === "string" ? rawPatrol.date.slice(0, 16) : "",
        used: int(rawPatrol?.used, 0, PATROL.maxPerDay, 0),
      };
    }
    const talentSpent = TALENTS.reduce((sum, t) => sum + (s.talents[t.id] ?? 0), 0);
    s.mastery = Math.max(0, Math.min(
      Math.floor(typeof s.mastery === "number" && Number.isFinite(s.mastery) ? s.mastery : 0),
      Math.max(0, (s.lv - 1) - talentSpent)));
    s.seenStory = Array.isArray(s.seenStory) ? s.seenStory.filter((x) => typeof x === "string") : [];
    s.claimed = Array.isArray(s.claimed) ? s.claimed.filter((x) => typeof x === "string") : [];
    if (!(s.speed >= 1) || s.speed > 2) s.speed = s.speed > 2 ? 2 : 1;
    if (s.realm !== 2 && s.maxStage > MAX_STAGE) { s.cleared = true; s.endlessBest = Math.max(s.endlessBest || 0, s.maxStage); }
    // 伙伴出战校验：无效/未解锁的清掉；已解锁却没出战的自动派最强一只
    // （老存档升 v5 时不用玩家自己去面板里找，舞台上直接有伙伴陪打）
    // 轮回重开后伙伴未解锁也保留出战选择，推到解锁关自动恢复陪打（v2.0.0）
    if (s.pet.id && !PETS.some((p) => p.id === s.pet.id)) s.pet.id = null;
    if (!s.pet.id) {
      const unlocked = PETS.filter((p) => petUnlocked(s, p));
      s.pet.id = unlocked[unlocked.length - 1]?.id ?? null;
    }
    // 老存档迁移：已走过的区域剧情标记为已看，避免连环弹窗
    if (parsed.v === undefined || (parsed.v ?? 1) < 2) {
      const curZone = zoneOf(Math.min(s.stage, MAX_STAGE));
      for (let z = 0; z < curZone; z++) {
        if (!s.seenStory.includes(`zone${z}`)) s.seenStory.push(`zone${z}`);
        if (!s.seenStory.includes(`boss${z}`)) s.seenStory.push(`boss${z}`);
      }
      s.progress = 0;
    }
    return s;
  } catch {
    return defaultSave();
  }
}
