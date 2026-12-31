import { useEffect, useRef, useState } from "react";
// 单源码双产物（v2.4.1）：App 不 import 空间 SDK/api，存档经 SaveAdapter
// 注入（空间=后端 DB，VPM=localStorage），同一份源码构建两边产物。
import type { SaveAdapter } from "./save-adapter";
import {
  ACHIEVEMENTS, AFFIX_NAMES, ARTIFACTS, AUTO_SELL_WORSE, BAG_CAP, CLASSES, DIGI_KEYS, DIGI_SPECIES, DRAGON_KEYS, DRAGON_SPECIES, DUNGEON, EDITION, ENDING_STORY, ENH_CAP, GUIXU_KEYS, GUIXU_SPECIES, HEAVEN_MONSTERS, NEEDLE_ACTIVE, NEEDLE_CLUES, ORBS, PETS, RAMPAGE, RELIC_KEYS, achievementProgress,
  PET_AWAKEN_LV, PET_EVO_COST, PET_MAX_STAR, RIFT, SIGNIN, SKINS, VERSION, DEMON, REINC_MAX, REINC_TIERS,
  FESTIVAL, FESTIVAL_GOALS, JOB2_RESET_PEARLS, JOB_RESET_COST, LOOT_PITY, LV_CAP, MASTERY_PCT_PER_POINT, MAX_STAGE, RARITIES, ROLE_NAMES, SLOTS, SLOT_KEYS, SPECIES,
  SPECIES_KEYS, STAT_NAMES, TALENTS, TALENT_MAX, ZONES, activePet, applyEvent, claimDaily,
  claimDemonReward, claimFestivalGift, claimFestivalGoal, claimFestivalLogin, claimFestivalMilestone, claimSignin, claimWeekly, demonIsBossLayer, demonMilestoneReward, dailyQuestsFor, dailyReward, decomposeStones, demonRewardUsed, demonSquad, dungeonState, dungeonWave, ensureFestival, festivalActive, festivalClaimable, festivalDayIndex, festivalDungeonProg, festivalEndTime, festivalProg, festivalReward, festivalStartTime, festivalVisible, FESTIVAL_MILESTONES, FINAL_BOSS, finalBossFor, finalCleared, finalReward, finalSummonFor,
  defaultSave, dex2Count, dex3Count, dex4Count, dexCount, dragonKingOf, hasRelic, relicOwnedCount, relicWornCount, tideDropFor, enhanceGoldCost, ensureDaily,
  enhanceRate, enhanceStoneCost, enhanceXianliCost, ensureWeekly, eventOptions, expNeed, fmtNum, gainExp, gearScore, greedMult, investMastery, itemStatRows,
  immortalRank, isBossStage, isEliteStage, job2Of, jobOf, JOB2_LV, localDateStr, localWeekStr, localYesterdayStr, lowStageLootMult, masteryAvailable, monsterFor, offlineGains,
  maybePetShardGift, parseSave, petDamageMult, petMaxLv, petStarCost, petUnlocked, petUpgradeCost, powerScore, resetJob2,
  effectiveMaxStage, gearCapForReinc, gearReincMult, hasNeedle, isItemLocked, isAutoProtected, artifactCopyCount, duplicateArtifacts, makeArtifact, needleTrialSquad, orbCount, recLv, reincMarkPct, reincExpMult, reincMonsterMult, reincName, reincTitle, reincarnate, reincRewardMult, rerollCost, rewardStage, riftSquad, riftStage, rollEvent, rollLoot, rollRerollCandidate, sellPrice, setBonusText, setCounts, shouldAutoSell, STAT_ORDER, switchRealm, turtleSquad, xianliBackPct,
  artifactBossMult, artifactHealMult, skillMult, skinCount, skinUnlocked, stageLootChance, stageNeed, strike, talentPoints, totalStats, unlockedTalentsMaxed, weeklyQuestsFor, weeklyReward, wornSkin, zoneOf,
  EXPEDITION_HOURS, EXPEDITION_ZONES, PATROL, SWEEP, buySweepTickets, sweepDungeon, sweepUnlocked, claimExpedition, claimPatrol, expeditionOf, expeditionReadyCount,
  expeditionReward, expeditionSlots, expeditionZoneUnlocked, forgeGear, forgeGroups, patrolCost, patrolReward,
  patrolUsedToday, petExpeditionMult, recallExpedition, startExpedition, type ExpeditionReward,
  type ArtifactKey, type ClassKey, type GameEvent, type Item, type Monster, type Save, type Skill, type SlotKey,
  type StatKey,
} from "./game";
import bgReef from "./assets/bg-reef.webp";
import expansionBanner from "./assets/expansion-kuahai.webp"; // v2.7.0 资料片《跨海迎新》主视觉：鲸鱼娘举金色扫荡券+龙宫迎客（公告/横幅入口/活动区共用）
import heroWarrior from "./assets/hero-warrior.webp";
import heroMage from "./assets/hero-mage.webp";
import heroArcher from "./assets/hero-archer.webp";
import heroPriest from "./assets/hero-priest.webp";
import { MON_IMG } from "./monsters";
import { SKIN_IMG } from "./skins";
import iconWeapon from "./assets/icon-weapon.webp";
import iconHelm from "./assets/icon-helm.webp";
import iconArmor from "./assets/icon-armor.webp";
import iconBoots from "./assets/icon-boots.webp";
import iconCharm from "./assets/icon-charm.webp";
import weaponWarrior from "./assets/weapon-warrior.webp";
import weaponMage from "./assets/weapon-mage.webp";
import weaponArcher from "./assets/weapon-archer.webp";
import weaponPriest from "./assets/weapon-priest.webp";
import weaponNeedle from "./assets/weapon-needle.webp";
import iconShard from "./assets/icon-shard.webp";
import artifactTidecrown from "./assets/artifact-tidecrown.webp";
import artifactWhalearmor from "./assets/artifact-whalearmor.webp";
import artifactTideboots from "./assets/artifact-tideboots.webp";
import artifactTideheart from "./assets/artifact-tideheart.webp";
import iconScroll from "./assets/icon-scroll.webp";

const HERO_IMG: Record<ClassKey, string> = {
  warrior: heroWarrior, mage: heroMage, archer: heroArcher, priest: heroPriest,
};
const SLOT_IMG: Record<SlotKey, string> = {
  weapon: iconWeapon, helm: iconHelm, armor: iconArmor, boots: iconBoots, charm: iconCharm,
};
// 神器专属图标（专武/定海神针），装备栏/背包/掉落弹窗优先显示
const ARTIFACT_IMG: Record<string, string> = {
  "weapon-warrior": weaponWarrior, "weapon-mage": weaponMage, "weapon-archer": weaponArcher,
  "weapon-priest": weaponPriest, "weapon-needle": weaponNeedle,
  // v2.1.0 归墟四神器（头盔/铠甲/鞋子/饰品）
  "artifact-tidecrown": artifactTidecrown, "artifact-whalearmor": artifactWhalearmor,
  "artifact-tideboots": artifactTideboots, "artifact-tideheart": artifactTideheart,
};
const itemImg = (item: Item) => (item.icon && ARTIFACT_IMG[item.icon]) || SLOT_IMG[item.slot];

// 顶部安全区遮罩（原空间 SDK SafeAreaTopScrim 的等价实现，v2.4.1 单源码
// 化后两边共用）：pt-safe 由 tailwindcss-safe-area 提供，高度=顶部安全区。
function TopScrim() {
  return <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-50 bg-[var(--bg)] pt-safe" />;
}

// —— WebAudio 合成音效（无音频文件）——
let audioCtx: AudioContext | null = null;
let lastHitSound = 0;
let lastMonFxSound = 0; // 怪物技能音效节流：小队多只同帧攻击不叠爆
const lastSkillSound: Record<string, number> = {}; // v2.0.31 玩家技能音效按种类节流，多倍速连放不叠爆
function tone(freq: number, dur: number, type: OscillatorType, vol: number, slideTo?: number, delay = 0) {
  try {
    audioCtx ??= new AudioContext();
    // v1.8.8：上下文未解锁（无用户手势）时不排队调度，免得首次点按时积压音效一起爆
    if (audioCtx.state !== "running") { void audioCtx.resume(); return; }
    const t = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(t); osc.stop(t + dur);
  } catch { /* 音频不可用时静默 */ }
}
function playSound(kind: string, enabled: boolean) {
  if (!enabled) return;
  const now = Date.now();
  if (kind === "hit") {
    if (now - lastHitSound < 120) return;
    lastHitSound = now;
    tone(180 + Math.random() * 80, 0.07, "square", 0.05, 90);
  } else if (kind === "crit") tone(720, 0.14, "sawtooth", 0.08, 1400);
  else if (kind === "hurt") tone(140, 0.1, "triangle", 0.06, 80);
  else if (kind === "loot") { tone(880, 0.1, "sine", 0.09); tone(1174, 0.12, "sine", 0.09, undefined, 0.09); tone(1568, 0.18, "sine", 0.09, undefined, 0.18); }
  else if (kind === "levelup") { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.16, "triangle", 0.1, undefined, i * 0.1)); }
  else if (kind === "coin") tone(1320, 0.08, "square", 0.04, 1760);
  else if (kind === "enhanceOk") { tone(660, 0.12, "triangle", 0.1); tone(990, 0.2, "triangle", 0.1, undefined, 0.1); }
  else if (kind === "enhanceFail") tone(220, 0.22, "sawtooth", 0.06, 130);
  else if (kind === "death") tone(320, 0.4, "triangle", 0.09, 90);
  else if (kind === "warning") { tone(988, 0.12, "square", 0.07); tone(988, 0.12, "square", 0.07, undefined, 0.16); tone(1319, 0.2, "square", 0.08, undefined, 0.32); }
  // v2.0.18 技能元素音效：火/冰/光/暗/治疗各有音色，玩家与怪物共用；
  // mon 前缀为怪物技能，节流防小队多只同帧叠爆
  else if (kind.startsWith("mon-")) {
    if (now - lastMonFxSound < 160) return;
    lastMonFxSound = now;
    playSound(kind.slice(4), enabled);
  }
  else if (["fire", "ice", "light", "dark", "heal", "ult", "skill"].includes(kind)) {
    if (now - (lastSkillSound[kind] ?? 0) < 180) return;
    lastSkillSound[kind] = now;
    if (kind === "skill") tone(440, 0.16, "sine", 0.09, 880);
    else playSound(`fx-${kind}`, enabled);
  }
  else if (kind === "fx-fire") { tone(320, 0.26, "sawtooth", 0.09, 60); tone(180, 0.2, "square", 0.05, 50, 0.04); }
  else if (kind === "fx-ice") { tone(1568, 0.18, "sine", 0.09, 2093); tone(2093, 0.22, "sine", 0.07, 2637, 0.07); }
  else if (kind === "fx-light") { [1046, 1318, 1568].forEach((f, i) => tone(f, 0.16, "triangle", 0.09, undefined, i * 0.07)); }
  else if (kind === "fx-dark") { tone(170, 0.32, "sawtooth", 0.09, 55); tone(110, 0.3, "triangle", 0.08, 55, 0.05); }
  else if (kind === "fx-heal") { tone(659, 0.24, "sine", 0.09, 988); tone(988, 0.28, "sine", 0.08, 1318, 0.1); }
  else if (kind === "fx-ult") { [523, 784, 1046, 1568].forEach((f, i) => tone(f, 0.22, "triangle", 0.11, undefined, i * 0.08)); tone(196, 0.4, "sawtooth", 0.06, 392, 0.05); }
  // v2.0.18 暴走音效：预警沿用 warning 警报，暴走结算低频轰鸣
  else if (kind === "rampage") { tone(95, 0.5, "sawtooth", 0.16, 38); tone(60, 0.55, "triangle", 0.16, 32, 0.03); tone(988, 0.14, "square", 0.07, 494, 0.02); }
}

// 首次手势解锁音频（自动战斗在打开页面时就开始，没手势前 tone 直接跳过不排队）
if (typeof window !== "undefined") {
  const unlockAudio = () => {
    try {
      audioCtx ??= new AudioContext();
      if (audioCtx.state !== "running") void audioCtx.resume();
    } catch { /* 音频不可用时静默 */ }
  };
  window.addEventListener("pointerdown", unlockAudio);
  window.addEventListener("keydown", unlockAudio);
}

interface Floater { id: number; text: string; side: "hero" | "mon"; kind: string; x: number; born: number }
// v2.0.18 技能特效光圈：玩家/怪物技能按元素在目标身上扩散光圈+符号
type FxKind = "fire" | "ice" | "light" | "dark" | "heal";
interface Fx { id: number; side: "hero" | "mon"; kind: FxKind; born: number }
const FX_STYLE: Record<FxKind, { color: string; glyph: string; label: string }> = {
  fire: { color: "#ff6a2a", glyph: "🔥", label: "火" },
  ice: { color: "#5fd4ff", glyph: "❄️", label: "冰" },
  light: { color: "#ffd23e", glyph: "✨", label: "光" },
  dark: { color: "#b06ee8", glyph: "🌑", label: "暗" },
  heal: { color: "#43d17c", glyph: "💚", label: "治疗" },
};
/** 玩家技能元素：治疗/护盾技走治疗光圈，火/冰/光/暗按技能名判定 */
function skillFxKind(skill: Skill): FxKind {
  if (skill.mult === 0 || (skill.healPct ?? 0) >= 25) return "heal";
  if (/火|陨石|烛龙|龙王/.test(skill.name)) return "fire";
  if (/冰|新星|疾风/.test(skill.name)) return "ice";
  if (/鲸吞|重击|旋风/.test(skill.name)) return "dark";
  return "light"; // 圣光/审判/箭雨/鲲鹏等
}
/** 怪物技能元素：词缀/职业决定（毒暗、狂暴火、坚壳冰、奶妈治疗、刺客暗） */
function monsterFxKind(mon: Monster): FxKind {
  if (mon.role === "healer") return "heal";
  if (mon.affixes.includes("poison") || mon.affixes.includes("vamp") || mon.role === "assassin") return "dark";
  if (mon.affixes.includes("rage") || mon.boss) return "fire";
  if (mon.affixes.includes("shell") || mon.role === "tank") return "ice";
  return "dark";
}
interface Battle {
  monster: Monster; heroHp: number; shield: number; energy: number;
  cds: number[]; heroT: number; monT: number; stunT: number; respawnT: number;
  poisonT: number; enrageAnnounced: boolean; noLoot: number; combo: number;
  petT: number; petAnimKey: number; dungeonIdx: number; // -1 不在副本，0..4 龙宫五波进度
  demonLayer: number; // -1 不在魔域，>=1 无尽魔域当前/下一层
  needleT: number; // 定海神针·定海一击计时（每 12 秒 500%）
  // 怪物暴走（v2.0.15）：精英/Boss/小队每 18 秒预警 1 秒后 10 倍伤害；
  // rampageT=距下次预警秒数，rampageWarnT>0=预警倒计时，needleCd/needleStunT
  // 为定海神针主动群体晕眩的冷却/晕眩剩余。以上全部按真实秒结算（倍速不缩短）。
  rampageT: number; rampageWarnT: number; needleCd: number; needleStunT: number;
  rampageSquad: { m: Monster; timer: number }[] | null; // 暴走计时绑定的小队引用，换波自动重置
  rampageMonster: Monster | null; // 暴走计时绑定的单怪引用，换怪自动重置
  // 龙宫小队战：3 只怪（monster 指向集火目标 mons[focus].m，血量同对象同步）
  mons: { m: Monster; timer: number }[] | null; focus: number;
  petHp: number; petMax: number; healTimer: number; assassinWarned: boolean;
  // v2.2.0 宠物超进化技能：petSkillCd 技能冷却；tauntT 群体嘲讽剩余（岚岚）；
  // curseT 群体诅咒剩余（慢慢，怪攻防-30%）；petPoisonT/Tick 群体中毒（墨墨）；
  // reviveCd 跳跳复活冷却（60秒）
  petSkillCd: number; tauntT: number; curseT: number;
  petPoisonT: number; petPoisonTick: number; reviveCd: number;
  // v2.5.1 终焉之战状态：phase 1-4（70%召唤/40%狂暴/10%超级狂暴），
  // 魅惑预警/中招、护盾/召唤冷却、超级狂暴警告/无敌/虚弱（真实秒）
  final: null | { phase: number; baseAtk: number; baseSpd: number;
    charmCd: number; charmWarnT: number; charmT: number;
    shieldCd: number; summonCd: number;
    superWarnT: number; invulnT: number; weakT: number; superDone: boolean };
  floaters: Floater[]; fx: Fx[]; heroAnim: string; monAnim: string; animKey: number;
  banner: string; bannerUntil: number; log: string[];
}
interface Story { title: string; lines: string[] }

let floaterId = 1;
function freshBattle(save: Save): Battle {
  const stats = totalStats(save);
  return {
    monster: monsterFor(save.stage, save.progress, Math.random, save.realm, { reinc: save.reinc ?? 0 }), heroHp: stats.hp, shield: 0, energy: 30,
    cds: [0, 0, 0, 0, 0], heroT: 0.4, monT: 0.9, stunT: 0, respawnT: 0,
    poisonT: 0, enrageAnnounced: false, noLoot: 0, combo: 0, petT: 1.4, petAnimKey: 0, dungeonIdx: -1, needleT: 0,
    rampageT: RAMPAGE.interval, rampageWarnT: 0, needleCd: 0, needleStunT: 0,
    rampageSquad: null, rampageMonster: null,
    mons: null, focus: 0, petHp: 0, petMax: 0, healTimer: 0, assassinWarned: false, demonLayer: -1,
    petSkillCd: 3, tauntT: 0, curseT: 0, petPoisonT: 0, petPoisonTick: 0, reviveCd: 0, final: null,
    floaters: [], fx: [], heroAnim: "", monAnim: "", animKey: 0, banner: "", bannerUntil: 0, log: [],
  };
}

type TabKey = "gear" | "bag" | "pet" | "skin" | "daily" | "dungeon" | "talent" | "dex" | "achieve" | "stats";

export function App({ saveAdapter }: { saveAdapter: SaveAdapter }) {
  // 存档载入（v2.4.1 单源码化：不用 react-query，两边入口零差异；
  // null=载入中，{data}=已载入（data 为 null 表示无存档新开），error=读取失败）
  const [saveLoad, setSaveLoad] = useState<{ data: string | null } | null>(null);
  const [saveLoadError, setSaveLoadError] = useState(false);
  useEffect(() => {
    let alive = true;
    saveAdapter.load()
      .then((res) => { if (alive) setSaveLoad(res); })
      .catch(() => { if (alive) setSaveLoadError(true); });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const saveRef = useRef<Save | null>(null);
  const battleRef = useRef<Battle | null>(null);
  // v2.4.4 顶部资源统计行吸顶：实测高度写进 CSS 变量，面板吸顶提示条
  // 与图鉴滚动定位据此避让（.jy-sticky-tip/.jy-scroll-anchor，见 theme.css）
  const headerRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const apply = () =>
      document.documentElement.style.setProperty("--jy-header-h", `${el.offsetHeight}px`);
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, [saveLoad]);
  const [, setFrame] = useState(0);
  const [tab, setTab] = useState<TabKey>("gear");
  // 装备下方常驻强化提示框：点已穿戴装备后打开（enhSlot），结果/材料都留在这里，
  // 不走顶部战斗日志，免得被攻击提示刷掉（与本地版 697704f 同步）。
  const [enhSlot, setEnhSlot] = useState<SlotKey | null>(null);
  // 背包点装备展开详情（v2.0.3）：记录展开的装备 id，再点收起
  const [bagPick, setBagPick] = useState<string | null>(null);
  // 成就面板页签（v2.0.5）：默认未达成（按完成度排序），已达成含可领取/已领取
  const [achTab, setAchTab] = useState<"todo" | "done">("todo");
  const enhSlotRef = useRef<SlotKey | null>(null);
  enhSlotRef.current = enhSlot;
  const [pendingLoot, setPendingLoot] = useState<Item | null>(null);
  // 深海奇遇选择弹窗（每约 12 杀触发，战斗暂停；与掉落/剧情同杀时排队其后）
  const [pendingEvent, setPendingEvent] = useState<GameEvent | null>(null);
  // 空间裂缝选择弹窗（推关胜利 3%，10 关后；排在奇遇之后，战斗暂停）
  const [pendingRift, setPendingRift] = useState(false);
  // 免打扰（v1.7.1，v1.7.2 扩到装备掉落，v2.0.7 延长到 10 分钟好刷珍珠）：期间深海奇遇/空间裂缝弹窗
  // 自动跳过、装备掉落不弹窗（有空位自动入包，满包自动分解，传说以上满包分解
  // 背包最差件腾位入包），方便安心升级属性弄技能；再点提前关闭，结束汇总。
  // 不入存档，刷新即失效。
  const [dndUntil, setDndUntil] = useState(0);
  const dndRef = useRef({ until: 0, ticksLeft: 0, events: 0, rifts: 0, looted: 0, decomposed: 0 });
  const dndActive = () => Date.now() < dndRef.current.until;
  const [story, setStory] = useState<Story | null>(null);
  const [offline, setOffline] = useState<{ hours: number; exp: number; gold: number } | null>(null);
  const [jobDismissed, setJobDismissed] = useState(false);
  const [jobOpen, setJobOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmReinc, setConfirmReinc] = useState(false); // 轮回双击确认（v2.0.7 同按钮点两次，不用 confirm）
  const [savedAt, setSavedAt] = useState(0);
  const [saveFailed, setSaveFailed] = useState(false);
  // v2.0.31 双开防回档：revRef=本页已知的服务器存档版本号；另一页推进后
  // 本页保存被拒（conflict），立刻暂停战斗与保存，提示刷新载入最新存档
  const [saveConflict, setSaveConflict] = useState(false);
  const conflictRef = useRef(false);
  const revRef = useRef(0);
  const sendInFlightRef = useRef(false);
  const sendDirtyRef = useRef(false);
  const [enhMsg, setEnhMsg] = useState("");
  const [buffPick, setBuffPick] = useState<string | null>(null); // v2.0.25 buff/debuff 图标点选看详情
  const [enhKind, setEnhKind] = useState<"" | "ok" | "warn">("");
  // 图鉴面板：点选的生物（已点亮看科普，未点亮只给提示，看不见图片）
  const [dexPick, setDexPick] = useState<string | null>(null);
  // 背包/伙伴/悬赏面板内的常驻提示（结果留面板里，不被战斗日志刷掉）
  const [panelMsg, setPanelMsg] = useState("");
  // 背包传说/神器卖/分解两步确认，防误点
  const [confirmBag, setConfirmBag] = useState<{ id: string; action: "sell" | "decompose" } | null>(null);
  const [confirmSellWorse, setConfirmSellWorse] = useState(false); // 一键卖不如身上的两步确认（v2.0.16）
  const [confirmDupArt, setConfirmDupArt] = useState<"sell" | "decompose" | null>(null); // 一键清理重复神器两步确认（v2.4.8）
  const [noticeOpen, setNoticeOpen] = useState(false); // v2.5.4 游戏内公告弹窗（顶部按钮手动开；新版本未读自动弹，见 showNotice）
  const [expZone, setExpZone] = useState(0); // v2.6.0 远征派遣所选海域
  const [expHours, setExpHours] = useState<number>(4); // v2.6.0 远征派遣所选时长
  const [confirmRecall, setConfirmRecall] = useState<string | null>(null); // 召回远征两步确认（无奖励）
  const [confirmForgeAll, setConfirmForgeAll] = useState(false); // 一键熔炼全部两步确认
  const festivalRef = useRef<HTMLDivElement | null>(null); // v2.5.4 活动横幅入口点开后滚动定位到活动区
  // 二次转职两步确认（不可更换）
  const [confirmJob2, setConfirmJob2] = useState<string | null>(null);
  const [confirmJob2Reset, setConfirmJob2Reset] = useState(false); // 二转重置双击确认（v2.3.0）
  // v1.2.1 图鉴入口按钮：切到图鉴页签后平滑滚动定位 + 高亮闪烁
  const dexPanelRef = useRef<HTMLElement | null>(null);
  const [dexFlash, setDexFlash] = useState(false);
  const openDex = () => {
    setTab("dex");
    setPanelMsg("");
    setDexFlash(false);
    setTimeout(() => {
      dexPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      setDexFlash(true);
    }, 60);
    setTimeout(() => setDexFlash(false), 1400);
  };
  const persistTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resettingRef = useRef(false); // 重置存档期间禁止落盘/战斗，防旧存档写回（v1.8.8）
  const lastPutRef = useRef<Promise<unknown> | null>(null);
  const dndSummaryUntilRef = useRef(0); // 免打扰汇总保护期，防被自动出售提示立刻刷掉
  const pausedRef = useRef(false);
  const preloadedZoneRef = useRef<string>("");

  const [putPending, setPutPending] = useState(false);
  const putSaveRef = useRef((args: { data: string; baseRev: number }) => saveAdapter.put(args));
  putSaveRef.current = (args) => {
    setPutPending(true);
    return saveAdapter.put(args).finally(() => setPutPending(false));
  };

  const bump = () => setFrame((f) => f + 1);
  const persist = (immediate = false) => {
    if (!saveRef.current || resettingRef.current || conflictRef.current) return;
    const send = () => {
      persistTimer.current = null;
      if (!saveRef.current || resettingRef.current || conflictRef.current) return;
      // v2.0.31 保存串行化：在途时只记脏，落地后补发最新一份，
      // 免得多次 immediate 保存乱序到达、版本号对不上误报冲突
      if (sendInFlightRef.current) { sendDirtyRef.current = true; return; }
      sendInFlightRef.current = true;
      saveRef.current.lastSeen = Date.now();
      const baseRev = revRef.current;
      saveRef.current.rev = baseRev + 1;
      const data = JSON.stringify(saveRef.current);
      lastPutRef.current = putSaveRef.current({ data, baseRev })
        .then((res) => {
          if (res.conflict) {
            conflictRef.current = true;
            pausedRef.current = true;
            setSaveConflict(true);
            setSaveFailed(false);
          } else {
            revRef.current = baseRev + 1;
            setSavedAt(Date.now());
            setSaveFailed(false);
          }
        })
        .catch(() => setSaveFailed(true))
        .finally(() => {
          sendInFlightRef.current = false;
          if (sendDirtyRef.current && !conflictRef.current) {
            sendDirtyRef.current = false;
            send();
          }
        });
    };
    if (immediate) {
      if (persistTimer.current) clearTimeout(persistTimer.current);
      send();
    } else if (!persistTimer.current) {
      // 节流而非防抖：连续击杀不再反复推迟落盘，最多约 2.5 秒写一次
      persistTimer.current = setTimeout(send, 2500);
    }
  };
  const persistRef = useRef(persist);
  persistRef.current = persist;
  // 切后台/关页面前尽量把存档刷出去
  useEffect(() => {
    const flush = () => persistRef.current(true);
    const onVis = () => { if (document.hidden) flush(); };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("beforeunload", flush);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("beforeunload", flush);
    };
  }, []);

  const maybeStory = () => {
    const save = saveRef.current;
    if (!save || !save.cls || story) return;
    if (dndActive()) return; // 免打扰期间剧情延后，结束后再补弹，不打断整理装备
    if (save.cleared && !save.seenStory.includes("ending")) {
      save.seenStory.push("ending");
      setStory({ title: "🐳 结局 · 鲸语归还", lines: ENDING_STORY });
      persist(true);
      return;
    }
    if (save.realm === 2 || save.stage > MAX_STAGE) return;
    const z = zoneOf(save.stage);
    const zone = ZONES[z];
    if (!zone) return;
    if (!save.seenStory.includes(`zone${z}`)) {
      save.seenStory.push(`zone${z}`);
      setStory({ title: `第${["一", "二", "三", "四", "五", "六"][z]}海域 · ${zone.name}`, lines: zone.intro });
      persist(true);
    } else if (isBossStage(save.stage) && !save.seenStory.includes(`boss${z}`)) {
      save.seenStory.push(`boss${z}`);
      setStory({ title: `Boss · ${zone.boss.name}`, lines: zone.bossStory });
      persist(true);
    }
  };
  const maybeStoryRef = useRef(maybeStory);
  maybeStoryRef.current = maybeStory;

  // Load save once from server (+ 离线收益 + 剧情检查).
  useEffect(() => {
    if (saveLoad && !saveRef.current) {
      const save = parseSave(saveLoad.data);
      // v1.8.6 老玩家补发提示：旧存档没发过补发、这次解析刚补上 15 碎片时明示
      try {
        const rawObj = saveLoad.data ? JSON.parse(saveLoad.data) as { petShardGift?: unknown } : null;
        if (rawObj && rawObj.petShardGift !== true && save.petShardGift) {
          setEnhMsg(`🐾 伙伴碎片来源拓宽啦！老玩家一次性补发伙伴碎片+15（现有 ${fmtNum(save.petShards)}），碎片够满级伙伴连升两星（另需珍珠）。之后每日悬赏每个+2、Boss 50% 掉 1、黄金怪必掉 1、龙宫通关+3、裂缝通关+2`);
          setEnhKind("ok");
        }
      } catch { /* 存档解析已兜底，这里只管提示 */ }
      dailyQuestsFor(save, localDateStr());
      weeklyQuestsFor(save, localWeekStr()); // v2.3.0 本周悬赏锁定/跨周刷新
      dungeonState(save, localDateStr());
      revRef.current = save.rev ?? 0; // v2.0.31 双开防回档：记住载入时的版本号
      saveRef.current = save;
      battleRef.current = freshBattle(save);
      const gains = offlineGains(save, Date.now());
      if (gains) setOffline(gains);
      else maybeStoryRef.current();
      bump();
    }
  }, [saveLoad]);

  const addFloater = (b: Battle, text: string, side: "hero" | "mon", kind = "") => {
    b.floaters = [...b.floaters.slice(-5), { // v2.4.5 上限 6 个，飘字不再糊满舞台
      id: floaterId++, text, side, kind, x: 34 + Math.random() * 32, born: Date.now(),
    }];
  };
  const addLog = (b: Battle, line: string) => { b.log = [line, ...b.log].slice(0, 6); };
  // 技能特效光圈（v2.0.18）：上限 6 个防超级倍速糊屏，700ms 后由主循环清理
  const addFx = (b: Battle, side: "hero" | "mon", kind: FxKind) => {
    b.fx = [...b.fx.slice(-5), { id: floaterId++, side, kind, born: Date.now() }];
  };

  // —— 怪物暴走 + 定海神针主动群体晕眩（v2.0.15）——
  // 精英/Boss/小队战每 18 秒预警 1 秒，预警结束所有存活怪各打 10 倍伤害；
  // 预警内任何晕眩（定海神针主动释放/法师冰冻等）都能打断。计时按真实秒，
  // 2 倍速/超级倍速不缩短反应时间；自动技能不会代放定海神针，必须玩家点。
  const isStunned = (b: Battle) => b.stunT > 0 || b.needleStunT > 0;
  const rampageEligible = (b: Battle) =>
    b.respawnT <= 0 && (b.mons
      ? b.mons.some((x) => x.m.hp > 0)
      : b.monster.hp > 0 && (b.monster.elite || b.monster.boss));
  const resetRampage = (b: Battle) => {
    b.rampageT = RAMPAGE.interval;
    b.rampageWarnT = 0;
    b.needleStunT = 0;
  };
  // 暴走计时绑定当前遭遇：换怪/换波/进出小队自动重置，集火切换不重置
  const syncRampageEncounter = (b: Battle) => {
    if (b.mons) {
      if (b.rampageSquad !== b.mons) {
        b.rampageSquad = b.mons;
        b.rampageMonster = null;
        resetRampage(b);
      }
    } else if (b.rampageSquad !== null || b.rampageMonster !== b.monster) {
      b.rampageSquad = null;
      b.rampageMonster = b.monster;
      resetRampage(b);
    }
  };
  const interruptRampage = (save: Save, b: Battle, reason: string): boolean => {
    if (b.rampageWarnT <= 0) return false;
    b.rampageWarnT = 0;
    b.rampageT = RAMPAGE.interval;
    b.banner = "🌊 暴走被打断！";
    b.bannerUntil = Date.now() + 1800;
    addFloater(b, "暴走打断！", "mon", "skill");
    addFx(b, "mon", "light");
    addLog(b, `🌊 ${reason}，怪物暴走被打断！下一次暴走预警在 ${RAMPAGE.interval} 秒后`);
    playSound("skill", save.sound);
    return true;
  };

  // —— 终焉之战（v2.5.1）：魔化鲸鱼娘阶段/技能结算 ——
  const finalBossOf = (b: Battle) => b.mons?.find((x) => x.m.finalBoss)?.m ?? null;
  const finalSummonsAlive = (b: Battle) =>
    b.mons?.filter((x) => x.m.finalSummon && x.m.hp > 0).length ?? 0;
  const summonFinal = (save: Save, b: Battle, count: number) => {
    const boss = finalBossOf(b);
    if (!boss || !b.mons) return;
    const adds = Array.from({ length: count }, () => finalSummonFor(boss))
      .map((m, i) => ({ m, timer: 0.8 + i * 0.35 }));
    b.mons = [...b.mons, ...adds];
    addLog(b, `💜 魔化鲸鱼娘召唤 ${count} 只魔物（${adds.map((x) => x.m.name).join("、")}）！召唤在场时她减伤 60%，先集火清召唤`);
    addFloater(b, `召唤×${count} 先清召唤！`, "mon", "skill");
    addFx(b, "mon", "dark"); playSound("warning", save.sound);
  };
  // 阶段推进（Boss 掉血后检查）：70% 召唤 / 40% 狂暴 / 10% 超级狂暴警告
  const checkFinalPhase = (save: Save, b: Battle) => {
    const f = b.final;
    const boss = finalBossOf(b);
    if (!f || !boss || boss.hp <= 0) return;
    const frac = boss.hp / boss.maxHp;
    if (f.phase < 2 && frac <= FINAL_BOSS.phase2At) {
      f.phase = 2;
      b.banner = "💜 二阶段 · 魔物召唤！";
      b.bannerUntil = Date.now() + 2400;
      addLog(b, "💜 魔化鲸鱼娘进入二阶段（70%）：立绘变紫、召唤魔物助战，召唤在场她减伤 60%");
      summonFinal(save, b, 1 + Math.floor(Math.random() * 3)); // 1-3 只
      f.summonCd = FINAL_BOSS.summonCd;
    }
    if (f.phase < 3 && frac <= FINAL_BOSS.phase3At) {
      f.phase = 3;
      boss.atk = Math.round(f.baseAtk * 1.4);
      boss.spd = f.baseSpd * 1.35;
      b.banner = "🔥 三阶段 · 狂暴！";
      b.bannerUntil = Date.now() + 2400;
      addLog(b, "🔥 魔化鲸鱼娘三阶段狂暴（40%）：立绘变红、攻击+40% 攻速+35%，吸血更凶，留护盾/治疗稳住");
      addFx(b, "mon", "fire"); playSound("rampage", save.sound);
    }
    if (f.phase < 4 && frac <= FINAL_BOSS.phase4At && !f.superDone) {
      f.phase = 4;
      f.superWarnT = FINAL_BOSS.superWarn;
      b.banner = "⚠️ 超级狂暴警告！";
      b.bannerUntil = Date.now() + 3000;
      addLog(b, `⚠️ 魔化鲸鱼娘超级狂暴警告（10%）：${FINAL_BOSS.superWarn} 秒后无敌 ${FINAL_BOSS.invulnDur} 秒并攻速大涨——先清召唤、开护盾治疗硬扛，无敌结束她虚弱承伤+50% 是斩杀窗口`);
      addFx(b, "mon", "fire"); playSound("warning", save.sound);
    }
  };
  // 魅惑打断（定海神针群体晕眩/晕眩技能/冰冻在预警内命中）
  const interruptFinalCharm = (save: Save, b: Battle, reason: string): boolean => {
    if (!b.final || b.final.charmWarnT <= 0) return false;
    b.final.charmWarnT = 0;
    b.final.charmCd = FINAL_BOSS.charmCd;
    b.banner = "🌊 魅惑被打断！";
    b.bannerUntil = Date.now() + 1800;
    addFloater(b, "魅惑打断！", "mon", "skill");
    addLog(b, `🌊 ${reason}，魔化鲸鱼娘的魅惑被打断！下一次魅惑在 ${FINAL_BOSS.charmCd} 秒后`);
    playSound("skill", save.sound);
    return true;
  };
  // 终焉技能计时（真实秒，倍速不缩短预警/无敌/虚弱反应时间）
  const updateFinal = (save: Save, b: Battle, realDt: number) => {
    const f = b.final;
    const boss = finalBossOf(b);
    if (!f || !boss || boss.hp <= 0) return;
    if (f.charmT > 0) f.charmT = Math.max(0, f.charmT - realDt);
    if (f.weakT > 0) {
      f.weakT = Math.max(0, f.weakT - realDt);
      if (f.weakT <= 0) addLog(b, "魔化鲸鱼娘虚弱结束，承伤恢复正常");
    }
    // 超级狂暴：警告→无敌10秒（攻速大涨）→虚弱12秒承伤+50%
    if (f.superWarnT > 0) {
      if (!isStunned(b)) { // 晕眩期间警告暂停，醒来继续
        f.superWarnT -= realDt;
        if (f.superWarnT <= 0) {
          f.superWarnT = 0;
          f.superDone = true;
          f.invulnT = FINAL_BOSS.invulnDur;
          boss.atk = Math.round(f.baseAtk * 1.4 * 1.5);
          boss.spd = f.baseSpd * 1.35 * 1.5;
          b.banner = "💀 超级狂暴 · 无敌！";
          b.bannerUntil = Date.now() + 2400;
          addLog(b, `💀 魔化鲸鱼娘超级狂暴：无敌 ${FINAL_BOSS.invulnDur} 秒（打她不掉血，先清召唤/治疗开盾），攻击与攻速大涨；无敌结束虚弱 ${FINAL_BOSS.weakDur} 秒承伤+50%`);
          addFx(b, "mon", "fire"); playSound("rampage", save.sound);
        }
      }
      return; // 警告/无敌期间不再放魅惑护盾
    }
    if (f.invulnT > 0) {
      f.invulnT -= realDt;
      if (f.invulnT <= 0) {
        f.invulnT = 0;
        f.weakT = FINAL_BOSS.weakDur;
        boss.atk = Math.round(f.baseAtk * 1.4);
        boss.spd = f.baseSpd * 1.35;
        b.banner = "💫 虚弱！承伤+50%";
        b.bannerUntil = Date.now() + 2400;
        addLog(b, `💫 无敌结束，魔化鲸鱼娘虚弱 ${FINAL_BOSS.weakDur} 秒：承伤+50%，全力斩杀！`);
        addFloater(b, "虚弱 承伤+50%！", "mon", "skill");
        playSound("skill", save.sound);
      }
      return;
    }
    if (isStunned(b)) {
      interruptFinalCharm(save, b, "💫 晕眩");
      return; // 晕眩期间技能冷却暂停
    }
    // 魅惑：预警 2 秒可打断，中招 3 秒不能攻击/放技能
    if (f.charmWarnT > 0) {
      f.charmWarnT -= realDt;
      if (f.charmWarnT <= 0) {
        f.charmWarnT = 0;
        f.charmT = FINAL_BOSS.charmDur;
        f.charmCd = FINAL_BOSS.charmCd;
        b.banner = "💗 被魅惑了！";
        b.bannerUntil = Date.now() + 2000;
        addFloater(b, `💗魅惑 ${FINAL_BOSS.charmDur}秒`, "hero", "hurt");
        addFx(b, "hero", "dark"); playSound("mon-dark", save.sound);
        addLog(b, `💗 魔化鲸鱼娘魅惑命中：${FINAL_BOSS.charmDur} 秒内不能攻击与释放技能（伙伴照常陪打），下次魅惑预警时用定海神针/晕眩打断`);
      }
    } else if (f.charmT <= 0) {
      f.charmCd -= realDt;
      if (f.charmCd <= 0) {
        f.charmWarnT = FINAL_BOSS.charmWarn;
        addFloater(b, "💗魅惑预警！", "mon", "hurt");
        addFx(b, "mon", "dark"); playSound("warning", save.sound);
        addLog(b, `💗 魔化鲸鱼娘魅惑预警：${FINAL_BOSS.charmWarn} 秒后魅惑 ${FINAL_BOSS.charmDur} 秒——立刻点定海神针群体晕眩或放晕眩技能打断！`);
      }
    }
    // 护盾：周期给自己套 8% 最大生命护盾池
    f.shieldCd -= realDt;
    if (f.shieldCd <= 0) {
      f.shieldCd = FINAL_BOSS.shieldCd;
      const pool = Math.round(boss.maxHp * FINAL_BOSS.shieldPct);
      boss.shieldHp = Math.min(Math.round(boss.maxHp * 0.15), (boss.shieldHp ?? 0) + pool);
      addFloater(b, `🔰护盾+${fmtNum(pool)}`, "mon", "shield");
      addLog(b, `🔰 魔化鲸鱼娘给自己套护盾（+${fmtNum(pool)}，护盾池 ${fmtNum(boss.shieldHp)}），先打碎护盾再掉血`);
      addFx(b, "mon", "ice"); playSound("mon-ice", save.sound);
    }
    // 二阶段后召唤周期：召唤全清才再召唤 1-2 只
    if (f.phase >= 2) {
      f.summonCd -= realDt;
      if (f.summonCd <= 0) {
        if (finalSummonsAlive(b) === 0) {
          summonFinal(save, b, 1 + Math.floor(Math.random() * 2));
          f.summonCd = FINAL_BOSS.summonCd;
        } else f.summonCd = 3; // 召唤还在，3 秒后再看
      }
    }
  };

  // 免打扰开关：开启 10 分钟倒计时，结束（到期或再点提前关闭）汇总跳过的奇遇/裂缝
  // 与自动入包/分解的装备件数
  const endDnd = (early: boolean) => {
    const d = dndRef.current;
    if (!d.until) return;
    const parts: string[] = [];
    if (d.events + d.rifts > 0) parts.push(`跳过深海奇遇 ${d.events} 次、空间裂缝 ${d.rifts} 次`);
    if (d.looted + d.decomposed > 0) parts.push(`装备自动入包 ${d.looted} 件、自动分解 ${d.decomposed} 件`);
    const summary = parts.length > 0 ? `期间${parts.join("；")}` : "期间没有弹窗打扰";
    dndRef.current = { until: 0, ticksLeft: 0, events: 0, rifts: 0, looted: 0, decomposed: 0 };
    setDndUntil(0);
    const b = battleRef.current;
    if (b) addLog(b, `🔕 免打扰${early ? "已提前关闭" : "结束"}，${summary}`);
    dndSummaryUntilRef.current = Date.now() + 8000;
    setEnhMsg(`🔕 免打扰${early ? "已提前关闭" : "10 分钟结束"}：${summary}。奇遇/裂缝/掉落弹窗恢复正常`);
    setEnhKind("ok");
    setTimeout(() => maybeStoryRef.current(), 80); // 补弹免打扰期间延后的剧情
  };
  const toggleDnd = () => {
    if (dndActive()) { endDnd(true); bump(); return; }
    dndRef.current = { until: Date.now() + 10 * 60 * 1000, ticksLeft: 6000, events: 0, rifts: 0, looted: 0, decomposed: 0 }; // v2.0.7 免打扰 10 分钟，好安心刷珍珠
    setDndUntil(dndRef.current.until);
    const b = battleRef.current;
    if (b) addLog(b, "🔕 免打扰开启 10 分钟：奇遇/裂缝弹窗自动跳过，装备掉落自动入包/分解");
    setEnhMsg("🔕 免打扰开启 10 分钟：期间奇遇/裂缝弹窗自动跳过，装备掉落不弹窗（有空位自动入包，满包自动分解，传说以上满包分解最差件腾位入包），安心刷珍珠、升级属性弄技能；再点「免打扰」按钮可提前关闭");
    setEnhKind("ok");
    bump();
  };
  // 小队战撤退（v1.8.5 同步本地版）：龙宫/裂缝/定海试炼/通天神龟战中可主动撤回海面，
  // 防「打不过也死不了」卡死；不掉关、不算战败，龙宫次数不返还（可用挑战券再进）
  const retreatSquad = () => {
    const save = saveRef.current;
    const b = battleRef.current;
    if (!save || !b || !b.mons) return;
    const where = b.final ? "终焉之战" : b.dungeonIdx >= 0 ? "龙宫" : b.monster.demonLayer !== undefined ? `无尽魔域第 ${b.monster.demonLayer} 层`
      : b.monster.rift ? "异次元秘境"
      : b.monster.trial ? "定海神针试炼" : b.monster.turtle ? "通天神龟挑战" : "小队战";
    b.mons = null; b.dungeonIdx = -1; b.demonLayer = -1; b.final = null;
    b.heroHp = totalStats(save).hp; b.shield = 0;
    b.poisonT = 0; b.stunT = 0; resetRampage(b); b.enrageAnnounced = false; b.combo = 0;
    resetRampage(b); b.rampageSquad = null; b.rampageMonster = null;
    b.monster = monsterFor(save.stage, 0, Math.random, save.realm, { reinc: save.reinc ?? 0, noGolden: true });
    b.heroT = 0.5; b.monT = 1;
    b.banner = "🏳️ 已撤退回海面";
    b.bannerUntil = Date.now() + 2200;
    addLog(b, where === "终焉之战"
      ? "🏳️ 从终焉之战撤退回海面（无惩罚、不掉关，刷毕业装再来挑战魔化鲸鱼娘），生命回满"
      : `🏳️ 从${where}撤退回海面（副本次数不返还，可用挑战券再进），生命回满`);
    setEnhSlot(null);
    setEnhMsg(`🏳️ 已从${where}撤退回海面，生命回满、不掉关${where === "龙宫" ? "（今日次数不返还，次数用完可用龙宫挑战券再进）" : where.startsWith("无尽魔域") ? `（最高通关 ${save.demon.best} 层保留，下次从第 ${save.demon.best + 1} 层继续冲）` : ""}。刷刷装备/强化/洗练词条再来，先集火奶妈、刺客在场先保伙伴`);
    setEnhKind("warn");
    persist();
    bump();
  };
  // 悬赏进度（v2.3.0 日/周双计）：同一计数同时推进每日悬赏与每周悬赏，
  // 跨天/跨周（周一）各自自动重置锁定新任务；v2.5.4 跨年活动目标
  // （kills/boss/event）同计数一并推进，非活动日自动不计
  const dailyProg = (save: Save, key: string, n = 1) => {
    const d = ensureDaily(save, localDateStr());
    d.prog[key] = (d.prog[key] ?? 0) + n;
    const w = ensureWeekly(save, localWeekStr());
    w.prog[key] = (w.prog[key] ?? 0) + n;
    festivalProg(save, key, localDateStr(), n);
  };

  // 背包满时腾位：分解最差的未锁定非神器装备，返回说明文字；
  // 绝不静默 slice 丢弃背包最后一件（v1.7.3），锁定/神器不作牺牲品
  // （v2.0.16，v2.4.8 神器可手动卖/分解但自动腾位仍不碰）
  const makeBagRoom = (save: Save): string => {
    if (save.bag.length < BAG_CAP) return "";
    const pool = save.bag.filter((i) => i.rarity < 5 && !isAutoProtected(i));
    if (!pool.length) return "（背包全是锁定/神器，临时超限保存，不分解锁定装备）";
    const worst = pool.reduce((a, i) => (gearScore(i) < gearScore(a) ? i : a));
    const stones = decomposeStones(worst);
    save.stones += stones;
    save.counters.decomposed++;
    dailyProg(save, "decompose");
    save.bag = save.bag.filter((i) => i.id !== worst.id);
    return `（背包已满，分解最差件${RARITIES[worst.rarity]?.name}·${worst.name}腾位，强化石+${fmtNum(stones)}）`;
  };

  // 龙宫小队战：刷一波 3 只，默认集火奶妈（玩家可点怪切换）
  const spawnWave = (save: Save, b: Battle, idx: number) => {
    b.mons = dungeonWave(save, idx, localDateStr()).map((m, i) => ({ m, timer: 0.7 + i * 0.35 }));
    b.focus = Math.max(0, b.mons.findIndex((x) => x.m.role === "healer"));
    b.monster = b.mons[b.focus]?.m ?? b.mons[0]!.m;
    b.healTimer = 0; b.assassinWarned = false; b.enrageAnnounced = false; b.stunT = 0; resetRampage(b);
    addLog(b, `龙宫 ${idx + 1}/5：${b.mons.map((x) => x.m.name).join("、")} 现身！集火 ${b.monster.name}（点怪可切换）`);
  };
  // 无尽魔域冲层：刷一层 3-5 只，默认集火奶妈（点怪可切换，v2.0.0）
  const spawnDemon = (save: Save, b: Battle, layer: number) => {
    b.demonLayer = layer;
    b.mons = demonSquad(save, layer).map((m, i) => ({ m, timer: 0.7 + i * 0.35 }));
    b.focus = Math.max(0, b.mons.findIndex((x) => x.m.role === "healer"));
    b.monster = b.mons[b.focus]?.m ?? b.mons[0]!.m;
    b.healTimer = 0; b.assassinWarned = false; b.enrageAnnounced = false; b.stunT = 0; resetRampage(b);
    addLog(b, `👹 无尽魔域第 ${layer} 层${demonIsBossLayer(layer) ? "（魔王层！全队血攻×1.5，首通有里程碑大奖）" : ""}：${b.mons.map((x) => x.m.name).join("、")} 现身！集火 ${b.monster.name}（点怪可切换，每日前${DEMON.dailyRewardLayers}层通关珍珠+${DEMON.clearPearls} 伙伴碎片+${DEMON.clearPetShards}）`);
  };
  // 肉盾在场：非肉盾队友受到伤害减半
  const guardMult = (b: Battle) =>
    b.mons && b.mons.some((x) => x.m.role === "tank" && x.m.hp > 0) && b.monster.role !== "tank" ? 0.5 : 1;

  // 专武掉落：龙宫通关 20% / 裂缝通关 10% 掉本职业专武，否则碎片（10 碎片龙宫面板兑换）
  const artifactDrop = (save: Save, b: Battle, chance: number, shards: number) => {
    if (!save.cls) return;
    if (Math.random() < chance) {
      const art = makeArtifact(save, save.cls);
      const roomNote = makeBagRoom(save);
      save.bag = [art, ...save.bag];
      const copies = artifactCopyCount(save, save.cls);
      addLog(b, `🔥 专武「${art.name}」掉落！已放入背包${roomNote}`);
      setEnhSlot(null);
      setEnhMsg(`🔥 神器掉落！专武「${art.name}」已放入背包${roomNote}：${ARTIFACTS[save.cls].desc}${copies > 1 ? `（已有 ${copies} 件，重复的可在背包一键卖/分解清理）` : ""}`);
      setEnhKind("ok");
      playSound("loot", save.sound);
    } else {
      save.shards = (save.shards || 0) + shards;
      addLog(b, `获得专武碎片 +${shards}（现有 ${fmtNum(save.shards)}/10，龙宫面板可兑换专武）`);
    }
  };

  // 五行龙珠：屠对应神话龙 30% 掉落，重复转龙珠精华（3 精华龙宫面板换缺珠）
  const maybeOrbDrop = (save: Save, b: Battle, sprite: string) => {
    const orb = ORBS.find((o) => o.sprite === sprite);
    if (!orb || Math.random() >= 0.3) return;
    if (!save.orbs[orb.id]) {
      save.orbs[orb.id] = 1;
      setEnhSlot(null);
      setEnhMsg(`🔮 获得${orb.name}！五行龙珠 ${orbCount(save)}/5${orbCount(save) >= 5 ? "，集齐了！去龙宫面板挑战通天神龟开启二周目" : `（还差 ${ORBS.filter((o) => !save.orbs[o.id]).map((o) => o.name).join("、")}，屠对应神话龙 30% 掉落）`}`);
      setEnhKind("ok");
      addLog(b, `🔮 获得${orb.name}！五行龙珠 ${orbCount(save)}/5`);
      playSound("loot", save.sound);
    } else {
      save.essence = (save.essence || 0) + 1;
      addLog(b, `重复${orb.name}化为龙珠精华+1（现有 ${fmtNum(save.essence)}，3 精华可换缺珠）`);
    }
  };

  // v2.1.0 归墟异兽击杀结算（小队战/普通战共用）：点亮图鉴（每种攻速+0.75%，
  // 首点亮潮晶+5）+ 潮晶掉落（普通+1/精英Boss+2/黄金再+2）+ 悬赏进度
  const guixuKill = (save: Save, m: Monster): { tide: number; dexMsg: string } => {
    const sp = GUIXU_SPECIES[m.sprite];
    if (!sp) return { tide: 0, dexMsg: "" };
    dailyProg(save, "guixu");
    let tide = tideDropFor(m);
    let dexMsg = "";
    if (!save.dex4[m.sprite]) {
      save.dex4[m.sprite] = 1;
      dailyProg(save, "dex");
      tide += 5;
      dexMsg = ` 🌊归墟图鉴点亮「${sp.name}」攻速永久+0.75%！`;
      save.tide = (save.tide || 0) + tide;
      setEnhSlot(null);
      setEnhMsg(`🌊 归墟异兽图鉴点亮「${sp.name}」：${sp.fact}（攻速永久+0.75%，首点亮潮晶+5，本次潮晶+${tide}，现有 ${fmtNum(save.tide)}。潮晶在龙宫面板兑换归墟神器、衣橱兑换新时装）`);
      setEnhKind("ok");
      playSound("loot", save.sound);
      return { tide, dexMsg };
    }
    save.dex4[m.sprite] = (save.dex4[m.sprite] ?? 0) + 1;
    save.tide = (save.tide || 0) + tide;
    return { tide, dexMsg };
  };

  const heroDeath = (save: Save, b: Battle) => {
    const stats = totalStats(save);
    // v2.2.0 跳跳超进化·沧海回春复活：致命伤时自动复活保留30%生命，冷却60秒
    // （伙伴在小队战倒下时不能复活主人）
    const petNow = activePet(save);
    if (petNow?.evo && petNow.def.id === "dolphin" && b.reviveCd <= 0 && !(b.mons && b.petHp <= 0)) {
      b.reviveCd = 60;
      b.heroHp = Math.round(stats.hp * 0.3);
      b.poisonT = 0;
      b.banner = "💚 跳跳把你救回来了！";
      b.bannerUntil = Date.now() + 2200;
      addFloater(b, "复活！生命30%", "hero", "heal");
      addFx(b, "hero", "heal"); playSound("levelup", save.sound);
      addLog(b, "💚 超进化跳跳【沧海回春】复活主人，保留 30% 生命（复活冷却 60 秒）");
      setEnhMsg("💚 跳跳超进化技能复活了你（保留 30% 生命，冷却 60 秒）！快治疗/开护盾稳住");
      setEnhKind("ok");
      return;
    }
    save.counters.deaths++;
    const inDungeon = b.dungeonIdx >= 0;
    const inRift = !!b.monster.rift;
    const inTrial = !!b.monster.trial;
    const inTurtle = !!b.monster.turtle;
    const inDemon = b.monster.demonLayer !== undefined;
    const inFinal = !!b.final;
    const from = save.stage;
    if (inFinal) { b.final = null; b.mons = null; } // v2.5.1 终焉战败：无惩罚不掉关，可重试
    else if (inDemon) { b.demonLayer = -1; b.mons = null; } // 魔域战败：结束冲层，最高层保留，不退关
    else if (inDungeon) { b.dungeonIdx = -1; b.mons = null; } // 龙宫挑战失败：送回海面，不退关
    else if (inTrial) { b.mons = null; } // 定海神针试炼失败：送回海面，可重试，不掉关
    else if (inTurtle) { b.mons = null; } // 通天神龟挑战失败：回存档点，龙珠不消耗可重试
    else {
      // 普通战败与异次元秘境死亡都掉一关进度（秘境高风险高回报）
      if (inRift) b.mons = null;
      save.stage = Math.max(1, save.stage - 1);
      save.progress = 0;
    }
    b.heroHp = stats.hp; b.shield = 0; b.energy = 40; b.cds = [0, 0, 0, 0, 0];
    b.poisonT = 0; b.stunT = 0; resetRampage(b); b.enrageAnnounced = false; b.combo = 0;
    b.tauntT = 0; b.curseT = 0; b.petPoisonT = 0;
    if (b.petMax > 0) b.petHp = b.petMax;
    b.monster = monsterFor(save.stage, 0, Math.random, save.realm, { reinc: save.reinc ?? 0 });
    if (b.monster.golden) addLog(b, `✨ 黄金怪出现：${b.monster.name}！打倒它奖励 5 倍！`);
    b.heroT = 0.5; b.monT = 1;
    b.banner = inFinal ? "终焉之战失败…无惩罚可重试"
      : inDemon ? "魔域冲层结束…被送回海面"
      : inDungeon ? "龙宫挑战失败…被送回海面"
      : inTurtle ? "通天神龟把你送回存档点…"
      : inTrial ? "定海神针试炼失败…可重试"
      : inRift ? `🌌 秘境倒下…被裂缝吐回海面，掉到第 ${save.stage} 关`
      : from > 1 ? `战败…退回第 ${save.stage} 关刷装` : "战败…原地再战";
    b.bannerUntil = Date.now() + 2200;
    addLog(b, inFinal ? "💜 终焉之战失败：魔化鲸鱼娘把你送回海面（无惩罚、不掉关、不丢货币），生命回满。刷当档毕业装、留定海神针打断魅惑/暴走，先清召唤再打本体"
      : inDemon ? `无尽魔域冲层结束（最高通关 ${save.demon.best} 层保留），生命回满。强化装备再来冲层`
      : inDungeon ? "龙宫挑战失败，生命回满。刷刷装备再来挑战龙王"
      : inTurtle ? "通天神龟把你送回存档点……龙珠不消耗，可重试，生命回满"
      : inTrial ? "定海神针试炼失败……器灵把你送回海面，可重试（不掉关），生命回满"
      : inRift ? `🌌 在异次元秘境倒下了……被裂缝吐回海面，关卡进度掉一关（第 ${save.stage} 关），生命回满`
      : "战败，生命回满。刷刷装备/强化/升级再挑战");
    if (inFinal) {
      setEnhSlot(null);
      setEnhMsg("💜 终焉之战失败，无惩罚可重试（不掉关、不丢货币）：二阶段先清召唤（在场她减伤60%），魅惑/暴走预警留定海神针或晕眩打断，10% 无敌10秒开盾治疗硬扛、虚弱承伤+50% 时斩杀。刷当档上限毕业装再来，龙宫面板可再挑战");
      setEnhKind("warn");
    }
    if (inDemon) {
      setEnhSlot(null);
      setEnhMsg(`👹 无尽魔域冲层结束，最高通关 ${save.demon.best} 层保留（不掉关）。先杀奶妈、刺客在场保伙伴，刷刷装备再来冲第 ${save.demon.best + 1} 层`);
      setEnhKind("warn");
    }
    if (inTurtle) {
      setEnhSlot(null);
      setEnhMsg("🐢 通天神龟挑战失败，神龟把你送回存档点（龙珠不消耗、不掉关）。先杀云鹤奶妈、集火雷公刺客保宠物，刷刷装备再来，龙宫面板可重试");
      setEnhKind("warn");
    }
    if (inTrial) {
      setEnhSlot(null);
      setEnhMsg("定海神针试炼失败，器灵把你送回海面（不掉关、不占次数）。刷刷装备再来挑战，龙宫面板可重试");
      setEnhKind("warn");
    }
    if (inRift) {
      setEnhSlot(null);
      setEnhMsg(`🌌 异次元秘境挑战失败，关卡进度掉一关（现第 ${save.stage} 关）。裂缝奖励虽好，量力而行`);
      setEnhKind("warn");
    }
    playSound("death", save.sound);
    persist(true);
  };

  const damageMonster = (save: Save, b: Battle, rawDmg: number): number => {
    if (b.monster.hp <= 0) return 0;
    // v2.5.1 终焉之战：无敌期间打 Boss 不掉血（召唤照常可打）；
    // 召唤在场 Boss 减伤 60% 逼集火；虚弱期间承伤+50% 斩杀窗口
    if (b.monster.finalBoss && b.final && b.final.invulnT > 0) {
      addFloater(b, "💀无敌", "mon", "shield");
      return 0;
    }
    const finalMult = b.monster.finalBoss && b.final
      ? (finalSummonsAlive(b) > 0 ? FINAL_BOSS.summonGuard : 1) *
        (b.final.weakT > 0 ? FINAL_BOSS.weakMult : 1)
      : 1;
    const shellMult = b.monster.affixes.includes("shell") ? 0.65 : 1;
    // v2.2.0 慢慢群体诅咒：怪物防御-30% ≈ 受伤+30%
    const curseMult = b.curseT > 0 ? 1.3 : 1;
    let dmg = Math.max(1, Math.round(rawDmg * shellMult * guardMult(b) * curseMult * finalMult));
    const totalDmg = dmg;
    // v2.2.0 护盾词缀：护盾池先于生命吸收伤害
    if ((b.monster.shieldHp ?? 0) > 0) {
      const absorbed = Math.min(b.monster.shieldHp ?? 0, dmg);
      b.monster.shieldHp = (b.monster.shieldHp ?? 0) - absorbed;
      dmg -= absorbed;
      if (absorbed > 0) addFloater(b, `🔰护盾吸收${fmtNum(absorbed)}`, "mon", "shield");
    }
    b.monster.hp -= dmg;
    if (b.monster.hp > 0) {
      // v2.2.0 召唤词缀：半血召唤援军，回血25%+攻击+20%（只触发一次）
      if (b.monster.affixes.includes("summon") && !b.monster.summoned &&
          b.monster.hp < b.monster.maxHp * 0.5) {
        b.monster.summoned = true;
        const heal = Math.round(b.monster.maxHp * 0.25);
        b.monster.hp = Math.min(b.monster.maxHp, b.monster.hp + heal);
        b.monster.atk = Math.round(b.monster.atk * 1.2);
        b.banner = "📯 召唤援军！";
        b.bannerUntil = Date.now() + 1600;
        addFloater(b, `援军回血+${fmtNum(heal)}`, "mon", "heal");
        addLog(b, `📯 ${b.monster.name} 半血召唤援军：回复 ${fmtNum(heal)} 生命、攻击+20%（只召唤一次，集火打死它）`);
        playSound("warning", save.sound);
      }
      checkFinalPhase(save, b); // v2.5.1 终焉阶段推进（70%召唤/40%狂暴/10%超级狂暴警告）
      return totalDmg;
    }
    const m = b.monster;
    // 小队战（龙宫/异次元秘境）：集火目标倒下但队友还在——只记击杀/图鉴，转火继续打，全灭才结算
    if (b.mons && (m.dungeonIdx !== undefined || m.rift || m.trial || m.turtle || m.demonLayer !== undefined || m.finalBoss || m.finalSummon)) {
      const alive = b.mons.map((x, i) => (x.m.hp > 0 ? i : -1)).filter((i) => i >= 0);
      // v2.5.2 终焉 Boss 本体倒下即胜利结算（召唤随之消散）：此前召唤
      // 还在时只记击杀转火，杀光召唤后最后一只不是 Boss，胜利分支永不
      // 触发，finalWinTier 不写、轮回门槛打不开、奖励不发
      if (alive.length && !m.finalBoss) {
        save.kills++;
        dailyProg(save, "kills");
        // v2.5.3 终焉召唤怪只记击杀数：此前周期召唤可长期刷伙伴
        // 碎片/挑战券/图鉴/潮晶/龙珠/屠龙悬赏，不打 Boss 也能 farming
        const finalSummon = !!m.finalSummon;
        if (!finalSummon && m.boss) save.counters.bossKills++;
        if (!finalSummon && m.elite) save.counters.eliteKills++;
        if (!finalSummon && (m.boss || m.elite)) dailyProg(save, "boss");
        if (!finalSummon && m.golden) { dailyProg(save, "golden"); save.counters.goldenKills = (save.counters.goldenKills ?? 0) + 1; }
        if (!finalSummon && (DRAGON_SPECIES[m.sprite] || m.sprite === "mon-dragonking")) dailyProg(save, "dragon");
        // v1.8.6 伙伴碎片：小队战里 Boss（龙王/器灵/神龟）50% 掉 1、黄金怪必掉 1
        const squadShard = finalSummon ? 0 : (m.golden ? 1 : 0) + (m.boss && Math.random() < 0.5 ? 1 : 0);
        if (squadShard) {
          save.petShards = (save.petShards || 0) + squadShard;
          addLog(b, `🐾 ${m.name}掉落伙伴碎片+${squadShard}（现有 ${fmtNum(save.petShards)}）`);
        }
        // 数码怪兽 15% 掉龙宫挑战券（常驻提示）
        if (!finalSummon && DIGI_SPECIES[m.sprite] && Math.random() < 0.15) {
          save.tickets = (save.tickets || 0) + 1;
          setEnhSlot(null);
          setEnhMsg(`🎫 数码怪兽掉落龙宫挑战券 ×1（现有 ${fmtNum(save.tickets)} 张）`);
          setEnhKind("ok");
          playSound("coin", save.sound);
        }
        const digiDown = finalSummon ? undefined : DIGI_SPECIES[m.sprite];
        if (digiDown) {
          if (!save.dex2[m.sprite]) {
            save.dex2[m.sprite] = 1;
            dailyProg(save, "dex");
            setEnhSlot(null);
            setEnhMsg(`🌌 数码图鉴点亮「${digiDown.name}」技能伤害永久+0.5%！`);
            setEnhKind("ok");
            playSound("loot", save.sound);
          } else save.dex2[m.sprite] = (save.dex2[m.sprite] ?? 0) + 1;
        }
        const dragonDown = finalSummon ? undefined : DRAGON_SPECIES[m.sprite];
        if (dragonDown) {
          if (!save.dex3[m.sprite]) {
            save.dex3[m.sprite] = 1;
            dailyProg(save, "dex");
            setEnhSlot(null);
            setEnhMsg(`🐉 神话龙图鉴点亮「${dragonDown.name}」暴伤永久+2%！`);
            setEnhKind("ok");
            playSound("loot", save.sound);
          } else save.dex3[m.sprite] = (save.dex3[m.sprite] ?? 0) + 1;
        }
        const spDown = finalSummon ? undefined : SPECIES[m.sprite];
        if (spDown) {
          if (!save.dex[m.sprite]) {
            save.dex[m.sprite] = 1;
            dailyProg(save, "dex");
            setEnhMsg(`📖 图鉴点亮「${spDown.name}」：${spDown.fact}（攻击/生命永久+0.25%）`);
            setEnhKind("ok");
            playSound("loot", save.sound);
          } else save.dex[m.sprite] = (save.dex[m.sprite] ?? 0) + 1;
        }
        const squadGuixu = finalSummon ? { tide: 0, dexMsg: "" } : guixuKill(save, m);
        if (squadGuixu.tide) addLog(b, `🌊 ${m.name}掉落归墟潮晶+${squadGuixu.tide}（现有 ${fmtNum(save.tide)}，龙宫面板兑换归墟神器）`);
        if (!finalSummon) maybeOrbDrop(save, b, m.sprite);
        const prio: Record<string, number> = { healer: 0, assassin: 1, dps: 2, boss: 3, tank: 4 };
        alive.sort((x, y) => (prio[b.mons?.[x]?.m.role ?? "tank"] ?? 4) - (prio[b.mons?.[y]?.m.role ?? "tank"] ?? 4));
        b.focus = alive[0] ?? 0;
        b.monster = b.mons[b.focus]?.m ?? m;
        b.enrageAnnounced = false;
        addLog(b, `${m.name} 倒下！转火 ${b.monster.name}（剩 ${alive.length} 只）`);
        persist();
        bump();
        return totalDmg; // v2.5.2 与未击杀同口径（含护盾吸收），吸血/飘字一致
      }
      b.mons = null; // 小队全灭立刻清小队，走下方整波结算，下一波由 respawn 刷新（v2.0.1 弹窗不挡）
    }
    const prevEffMax = effectiveMaxStage(save);
    save.kills++;
    dailyProg(save, "kills");
    if (m.boss) save.counters.bossKills++;
    if (m.elite) save.counters.eliteKills++;
    if (m.boss || m.elite) dailyProg(save, "boss");
    if (m.golden) { dailyProg(save, "golden"); save.counters.goldenKills = (save.counters.goldenKills ?? 0) + 1; }
    if (DRAGON_SPECIES[m.sprite] || m.sprite === "mon-dragonking") dailyProg(save, "dragon");
    // 珍珠：Boss+2、黄金怪+3（伙伴升级材料）
    const pearlGain = (m.boss || m.dungeonIdx !== undefined ? 2 : 0) + (m.golden ? 3 : 0);
    if (pearlGain) save.pearls = (save.pearls || 0) + pearlGain;
    // v1.8.6 伙伴碎片拓宽：Boss 50% 掉 1、黄金怪必掉 1（龙宫+3/裂缝+2/悬赏+2 在各自结算）
    const shardGain = (m.golden ? 1 : 0) + (m.boss && Math.random() < 0.5 ? 1 : 0);
    if (shardGain) save.petShards = (save.petShards || 0) + shardGain;
    // 龙宫挑战券：普通怪 1.5% 掉落（龙宫/秘境内不掉普通券）；秘境最后一只数码怪兽 15% 掉券
    if (m.rift && DIGI_SPECIES[m.sprite] && Math.random() < 0.15) {
      save.tickets = (save.tickets || 0) + 1;
      setEnhSlot(null);
      setEnhMsg(`🎫 数码怪兽掉落龙宫挑战券 ×1（现有 ${fmtNum(save.tickets)} 张）`);
      setEnhKind("ok");
      playSound("coin", save.sound);
    } else if (m.dungeonIdx === undefined && !m.rift && !m.trial && !m.turtle && !m.finalBoss && !m.finalSummon && Math.random() < 0.015) {
      save.tickets = (save.tickets || 0) + 1;
      setEnhSlot(null);
      setEnhMsg(`🎫 掉落龙宫挑战券 ×1（现有 ${fmtNum(save.tickets)} 张，副本次数用完可用券继续打）`);
      setEnhKind("ok");
      addLog(b, `🎫 掉落龙宫挑战券！现有 ${fmtNum(save.tickets)} 张`);
      playSound("coin", save.sound);
    }
    // 神话龙图鉴（第三套）：打死点亮，每种暴伤+2%
    let dexMsg = "";
    const dragon = DRAGON_SPECIES[m.sprite];
    if (dragon) {
      if (!save.dex3[m.sprite]) {
        save.dex3[m.sprite] = 1;
        dailyProg(save, "dex");
        dexMsg += ` 🐉神话龙图鉴点亮「${dragon.name}」暴伤永久+2%！`;
        setEnhSlot(null);
        setEnhMsg(`🐉 神话龙图鉴点亮「${dragon.name}」：${dragon.fact}（暴伤永久+2%）`);
        setEnhKind("ok");
        playSound("loot", save.sound);
      } else save.dex3[m.sprite] = (save.dex3[m.sprite] ?? 0) + 1;
    }
    // 海洋图鉴：打死才点亮，每种永久攻击/生命+0.25%
    const sp = SPECIES[m.sprite];
    if (sp) {
      if (!save.dex[m.sprite]) {
        save.dex[m.sprite] = 1;
        dailyProg(save, "dex");
        dexMsg = ` 📖图鉴点亮「${sp.name}」攻击/生命永久+0.25%！`;
        setEnhMsg(`📖 图鉴点亮「${sp.name}」：${sp.fact}（攻击/生命永久+0.25%）`);
        setEnhKind("ok");
        playSound("loot", save.sound);
      } else save.dex[m.sprite] = (save.dex[m.sprite] ?? 0) + 1;
    }
    // 异次元数码图鉴：打死点亮，每种技能伤害+0.5%
    const digi = DIGI_SPECIES[m.sprite];
    if (digi) {
      if (!save.dex2[m.sprite]) {
        save.dex2[m.sprite] = 1;
        dailyProg(save, "dex");
        dexMsg += ` 🌌数码图鉴点亮「${digi.name}」技能伤害永久+0.5%！`;
        setEnhSlot(null);
        setEnhMsg(`🌌 数码图鉴点亮「${digi.name}」技能伤害永久+0.5%！`);
        setEnhKind("ok");
        playSound("loot", save.sound);
      } else save.dex2[m.sprite] = (save.dex2[m.sprite] ?? 0) + 1;
    }
    const guixu = guixuKill(save, m); // v2.1.0 归墟图鉴+潮晶
    dexMsg += guixu.dexMsg;
    const tideGain = guixu.tide;
    maybeOrbDrop(save, b, m.sprite);
    // 二周目天界胜利攒仙力（副本/秘境/试炼/神龟战不算），回下界 10% 反哺攻/命
    const xianliGain = save.realm === 2 && m.dungeonIdx === undefined && !m.rift && !m.trial && !m.turtle && m.demonLayer === undefined && !m.finalBoss && !m.finalSummon
      ? 1 + Math.floor(save.stage / 10) : 0;
    if (xianliGain) {
      save.ng.xianli = (save.ng.xianli || 0) + xianliGain;
      save.ng.maxStage = Math.max(save.ng.maxStage || 1, save.maxStage);
    }
    const gold = Math.round(m.gold * greedMult(save));
    const exp = Math.round(m.exp * greedMult(save));
    save.gold += gold;
    save.counters.goldEarned += gold;
    const ups = gainExp(save, exp);
    addLog(b, `击败${m.name}：经验+${fmtNum(exp)} 金币+${fmtNum(gold)}${pearlGain ? ` 珍珠+${pearlGain}` : ""}${shardGain ? ` 伙伴碎片+${shardGain}（现有 ${fmtNum(save.petShards)}）` : ""}${tideGain ? ` 潮晶+${tideGain}（现有 ${fmtNum(save.tide)}）` : ""}${xianliGain ? ` 仙力+${xianliGain}（共${fmtNum(save.ng.xianli)}）` : ""}${dexMsg}`);
    addFloater(b, shardGain ? `+${fmtNum(gold)}金币 碎片+${shardGain}` : pearlGain ? `+${fmtNum(gold)}金币 珍珠+${pearlGain}` : `+${fmtNum(gold)} 金币`, "mon", "gold");
    if (ups > 0) {
      b.heroHp = totalStats(save).hp;
      b.banner = `升级！Lv.${save.lv}${save.lv === 15 ? " 可转职" : save.lv === 20 ? " 大招解锁" : save.lv === JOB2_LV && !save.job2 ? " 可二次转职！" : save.lv === 55 ? " 神魔技解锁！" : save.lv === 81 ? " 仙阶开启！" : save.lv >= LV_CAP ? " 满级！魔域/终焉之战解锁" : immortalRank(save.lv) > 0 ? ` 仙阶${immortalRank(save.lv)}` : ""}`;
      b.bannerUntil = Date.now() + 2000;
      addLog(b, `升级到 Lv.${save.lv}${immortalRank(save.lv) ? `（仙阶${immortalRank(save.lv)}）` : ""}，生命回满，天赋点+${ups}${save.lv >= JOB2_LV && !save.job2 ? "。50 级可二次转职（见天赋面板）" : ""}${save.lv >= 55 ? "。神魔技已解锁" : ""}${save.lv >= LV_CAP ? "。100 级满级：龙宫面板可冲无尽魔域、挑战终焉之战打过魔化鲸鱼娘开启轮回" : ""}`);
      playSound("levelup", save.sound);
    }
    const kind = m.boss ? "boss" : m.elite ? "elite" : "normal";
    // 掉装保底：连续 LOOT_PITY 杀没掉装备，下一杀必掉，避免后期长时间断档；
    // 黄金怪必掉史诗以上装备。v2.0.17 低关刷装衰减：普通关卡（非小队战）
    // 当前关低于最高关 50 关起爆率衰减、差 200 关只剩 10%，Boss/精英/黄金/
    // 保底必掉同乘衰减；龙宫/魔域/裂缝/试炼/神龟小队战不衰减。
    // v2.0.14 魔域每日奖励上限：今日已领满 10 层后，魔域怪不再掉装备（防连点秒怪刷战力），只冲最高层
    const demonLootOk = (m.demonLayer === undefined || demonRewardUsed(save, localDateStr()) < DEMON.dailyRewardLayers) && !m.finalBoss; // 终焉保底装备在胜结算发放，不走通用掉落弹窗
    const inSquadLoot = m.dungeonIdx !== undefined || m.demonLayer !== undefined || !!m.rift || !!m.trial || !!m.turtle || !!m.finalBoss || !!m.finalSummon;
    const lootMult = inSquadLoot ? 1 : lowStageLootMult(save.maxStage - save.stage);
    const wasPity = b.noLoot >= LOOT_PITY;
    const dropChance = inSquadLoot
      ? (m.golden || m.dungeonIdx !== undefined || m.demonLayer !== undefined || b.noLoot >= LOOT_PITY
          ? 1 : stageLootChance(m.stage, m.stage, kind, m.abyss?.id))
      : stageLootChance(save.stage, save.maxStage, kind, m.abyss?.id, m.golden, b.noLoot >= LOOT_PITY);
    if (demonLootOk && Math.random() < dropChance) {
      b.noLoot = 0;
      // 天界掉落按 60+天界关（v1.8.8）；装备等级跟随关卡、封顶当前轮回
      // 档上限并带轮回倍率（v2.5.0，天界候选+40/魔域按层换算，同受上限）
      const inHeavenLoot = save.realm === 2 && m.dungeonIdx === undefined && !m.rift && !m.trial && !m.turtle && m.demonLayer === undefined && !m.finalSummon;
      const item = rollLoot(inHeavenLoot ? rewardStage(save) : m.stage, Math.random, m.golden ? 3 : 0,
        { reinc: save.reinc ?? 0, heaven: inHeavenLoot, demonLayer: m.demonLayer });
      if (item.rarity === 4) save.counters.legendFound++;
      if (shouldAutoSell(save, item)) {
        const price = sellPrice(item, save);
        const worn = save.gear[item.slot];
        const worseNote = save.autoSell === AUTO_SELL_WORSE
          ? `（战力${fmtNum(gearScore(item))}≤已穿${worn?.name ?? ""}${fmtNum(gearScore(worn))}，不如身上自动卖）` : "";
        save.gold += price;
        save.counters.goldEarned += price;
        addLog(b, `自动出售${RARITIES[item.rarity]?.name}·${item.name}${worseNote}，金币+${fmtNum(price)}`);
        // 自动出售也显示在装备下方常驻框（强化面板开着时不打扰），免得掉装像没掉一样
        if (!enhSlotRef.current && Date.now() >= dndSummaryUntilRef.current) {
          setEnhMsg(`掉落并自动出售：${item.name}（${RARITIES[item.rarity]?.name}）${worseNote}，金币 +${fmtNum(price)}。想留装备可在背包调整自动出售设置`);
          setEnhKind("ok");
        }
        playSound("coin", save.sound);
      } else if (dndActive()) {
        // 免打扰（v1.7.2）：装备掉落不弹窗——有空位自动入包；满包自动分解得强化石；
        // 传说以上或比已穿同部位好的装备满包时分解背包最差未锁定件腾位入包
        // （锁定/神器不作牺牲品，v2.0.16），免得好装备被分解掉
        const d = dndRef.current;
        const rName = RARITIES[item.rarity]?.name;
        const betterThanWorn = gearScore(item) > gearScore(save.gear[item.slot]);
        if (save.bag.length < BAG_CAP) {
          save.bag = [item, ...save.bag];
          d.looted++;
          addLog(b, `🔕 免打扰：掉落${rName}·${item.name}，自动入包（背包 ${save.bag.length}/${BAG_CAP}）`);
          playSound("loot", save.sound);
        } else if ((item.rarity >= 4 || betterThanWorn) && save.bag.some((i) => i.rarity < 5 && !isAutoProtected(i))) {
          const worst = save.bag.filter((i) => i.rarity < 5 && !isAutoProtected(i))
            .reduce((a, i) => (gearScore(i) < gearScore(a) ? i : a));
          const stones = decomposeStones(worst);
          save.stones += stones;
          save.counters.decomposed++;
          dailyProg(save, "decompose");
          save.bag = [item, ...save.bag.filter((i) => i.id !== worst.id)];
          d.looted++;
          d.decomposed++;
          addLog(b, `🔕 免打扰：背包已满，分解最差件${RARITIES[worst.rarity]?.name}·${worst.name}（强化石+${fmtNum(stones)}）腾位，${rName}·${item.name}自动入包`);
          playSound("loot", save.sound);
        } else {
          const stones = decomposeStones(item);
          save.stones += stones;
          save.counters.decomposed++;
          dailyProg(save, "decompose");
          d.decomposed++;
          addLog(b, `🔕 免打扰：背包已满，掉落${rName}·${item.name}自动分解，强化石+${fmtNum(stones)}`);
          playSound("coin", save.sound);
        }
      } else {
        // v2.0.31 同步置暂停：多倍速一批步进内 React 还没重渲染，
        // pausedRef 不先置位的话后续步进会继续打、下一件掉落覆盖这件丢失
        pausedRef.current = true;
        setPendingLoot(item);
        playSound("loot", save.sound);
      }
    } else {
      b.noLoot++;
      if (demonLootOk && lootMult < 1 && (m.boss || m.elite || m.golden || wasPity)) {
        addLog(b, `低关刷装爆率衰减：当前第 ${save.stage} 关/最高 ${save.maxStage} 关，装备爆率×${Math.round(lootMult * 100)}%，${m.name}未掉装备（回高关刷装爆率恢复）`);
      }
    }
    const inDungeon = m.dungeonIdx !== undefined;
    const inRift = !!m.rift;
    const inTrial = !!m.trial;
    const inTurtle = !!m.turtle;
    const inDemon = m.demonLayer !== undefined;
    const inFinal = !!m.finalBoss;
    if (inFinal) {
      // v2.5.1 终焉之战胜利：解锁当前档轮回；首胜珍珠/潮晶+当档上限
      // 传说装备保底，重复挑战小奖+史诗保底；召唤随 Boss 倒下消散
      const tier = save.reinc ?? 0;
      const first = (save.finalWinTier ?? -1) < tier;
      const reward = finalReward(tier, first);
      save.finalWinTier = Math.max(save.finalWinTier ?? -1, tier);
      save.pearls = (save.pearls || 0) + reward.pearls;
      save.tide = (save.tide || 0) + reward.tide;
      const cap = gearCapForReinc(tier);
      const item = rollLoot(cap, Math.random, reward.minRarity, { reinc: tier });
      item.lv = cap; // 当档上限装备保底（等级拉满当前档上限）
      if (item.rarity === 4) save.counters.legendFound++;
      const roomNote = makeBagRoom(save);
      save.bag = [item, ...save.bag];
      b.final = null;
      b.heroHp = totalStats(save).hp;
      b.banner = first ? "💜 终焉之战胜利！" : "💜 再胜魔化鲸鱼娘！";
      b.bannerUntil = Date.now() + 2800;
      addLog(b, `💜 终焉之战${first ? "首胜" : "再胜"}【${reincName(tier)}档】：珍珠+${reward.pearls} 潮晶+${reward.tide}，${RARITIES[item.rarity]?.name}·${item.name} Lv${cap}（当档上限）已入包${roomNote}${first && tier < REINC_MAX ? `，轮回【${reincName(tier + 1)}】已解锁（龙宫面板开启）` : ""}`);
      setEnhSlot(null);
      setEnhMsg(`💜 终焉之战${first ? "首胜" : "再胜"}魔化鲸鱼娘·女魔头【${reincName(tier)}档】！珍珠+${reward.pearls} 潮晶+${reward.tide}，保底${RARITIES[item.rarity]?.name}装备「${item.name}」Lv${cap}（当档上限）已放入背包${roomNote}。${first && tier < REINC_MAX ? `当前档轮回门槛已打通，去龙宫面板开启轮回【${reincName(tier + 1)}】吧（下一档 100 级后还要再战终焉）` : tier >= REINC_MAX ? "混沌5 终焉也已征服，你是轮回终焉之主！" : "可重复挑战刷当档上限装备"}`);
      setEnhKind("ok");
      playSound("levelup", save.sound);
    } else if (inDemon) {
      // 无尽魔域通关一层：每日前 10 层珍珠+5 伙伴碎片+2（v2.0.14 上限防连点刷），
      // 超上限只记最高层；回复 30%，自动进入下一层（怪血每层+25% 怪攻+15%）
      const layer = m.demonLayer ?? 1;
      save.demon.best = Math.max(save.demon.best, layer);
      save.demon.clears++;
      dailyProg(save, "demon"); // v2.3.0 每周悬赏魔域远征进度
      const rewarded = claimDemonReward(save, localDateStr());
      const rewardLeft = DEMON.dailyRewardLayers - demonRewardUsed(save, localDateStr());
      if (rewarded) {
        save.pearls = (save.pearls || 0) + DEMON.clearPearls;
        save.petShards = (save.petShards || 0) + DEMON.clearPetShards;
        save.tide = (save.tide || 0) + 4; // v2.1.0 魔域奖励层潮晶+4
      }
      // v2.2.0 魔王层里程碑：每10层魔王层首通大奖（珍珠/伙伴碎片/潮晶，只领一次）
      let milestoneMsg = "";
      if (demonIsBossLayer(layer) && !(save.demon.milestones ?? []).includes(layer)) {
        save.demon.milestones = [...(save.demon.milestones ?? []), layer];
        const mr = demonMilestoneReward(layer);
        save.pearls = (save.pearls || 0) + mr.pearls;
        save.petShards = (save.petShards || 0) + mr.shards;
        save.tide = (save.tide || 0) + mr.tide;
        milestoneMsg = `👹 魔王层首通里程碑：珍珠+${mr.pearls} 伙伴碎片+${mr.shards} 潮晶+${mr.tide}！`;
        addLog(b, milestoneMsg);
      }
      b.demonLayer = layer + 1;
      b.heroHp = Math.min(totalStats(save).hp, b.heroHp + totalStats(save).hp * 0.3);
      if (b.petMax > 0) b.petHp = Math.min(b.petMax, Math.max(b.petHp, 0) + b.petMax * 0.5);
      b.banner = `👹 魔域第 ${layer} 层通关！`;
      b.bannerUntil = Date.now() + 2400;
      addLog(b, rewarded
        ? `👹 无尽魔域第 ${layer} 层通关！珍珠+${DEMON.clearPearls} 伙伴碎片+${DEMON.clearPetShards} 潮晶+4（今日奖励还剩 ${rewardLeft} 层），回复 30%，进入第 ${layer + 1} 层（怪血+25% 怪攻+15%）`
        : `👹 无尽魔域第 ${layer} 层通关！今日 ${DEMON.dailyRewardLayers} 层奖励已领满，本层只记最高层，明日再来领奖励`);
      setEnhSlot(null);
      setEnhMsg((rewarded
        ? `👹 无尽魔域第 ${layer} 层通关！珍珠+${DEMON.clearPearls} 伙伴碎片+${DEMON.clearPetShards} 潮晶+4，最高通关 ${save.demon.best} 层，今日奖励还剩 ${rewardLeft} 层。下一层怪血+25% 怪攻+15%，打不过点「🏳️ 撤退」结束冲层`
        : `👹 无尽魔域第 ${layer} 层通关！今日奖励 ${DEMON.dailyRewardLayers} 层已领满，继续冲只刷新最高层（不再掉装备/珍珠/碎片），明日重置。最高通关 ${save.demon.best} 层`) + milestoneMsg);
      setEnhKind("ok");
      playSound("levelup", save.sound);
    } else if (inTurtle) {
      // 通天神龟胜利：开启二周目（神龟脚下存档点往返上下界），再胜珍珠+10
      if (!save.ng.unlocked) {
        save.ng.unlocked = true;
        b.banner = "🐢☁️ 二周目开启！";
        b.bannerUntil = Date.now() + 2800;
        addLog(b, "🎉 击败通天神龟！二周目·瑶池仙宫开启！");
        setEnhSlot(null);
        setEnhMsg("🐢☁️ 通天神龟认主！二周目·瑶池仙宫解锁：龙宫面板的神龟存档点可往返上下界（进度分开存、养成保留）。天界按 60+关强度血×8 攻×3.2 奖励×5，胜利攒仙力回下界 10% 反哺攻/命");
        setEnhKind("ok");
      } else {
        save.pearls = (save.pearls || 0) + 10;
        b.banner = "🎉 再胜神龟！";
        b.bannerUntil = Date.now() + 2400;
        addLog(b, "再胜通天神龟：珍珠+10");
        setEnhSlot(null);
        setEnhMsg("🎉 再胜通天神龟：珍珠+10");
        setEnhKind("ok");
      }
      b.heroHp = totalStats(save).hp;
      playSound("levelup", save.sound);
    } else if (inTrial) {
      // 定海神针试炼通关：不推进关卡；身上/背包没有定海神针就必得（v2.0.14 误卖后可再次试炼重新获得），
      // 已持有再通关给珍珠/强化石
      if (!hasNeedle(save)) {
        save.needle.done = true;
        const needle = makeArtifact(save, "needle");
        const roomNote = makeBagRoom(save);
        save.bag = [needle, ...save.bag];
        b.banner = "🔥 定海神针认主！";
        b.bannerUntil = Date.now() + 2600;
        addLog(b, `🎉 定海神针试炼通过！隐藏神器入手！${roomNote}`);
        setEnhSlot(null);
        setEnhMsg(`🔥🔥 定海神针认主！隐藏神器已放入背包${roomNote}：${ARTIFACTS.needle.desc}。去背包穿戴吧`);
        setEnhKind("ok");
      } else {
        save.pearls = (save.pearls || 0) + 5;
        save.stones += 40;
        b.banner = "🎉 试炼再通关！";
        b.bannerUntil = Date.now() + 2400;
        addLog(b, "试炼再通关：珍珠+5 强化石+40");
        setEnhSlot(null);
        setEnhMsg("🎉 定海神针试炼再通关：珍珠+5 强化石+40（定海神针已在身上/背包，不重复发放）");
        setEnhKind("ok");
      }
      b.heroHp = totalStats(save).hp;
      playSound("levelup", save.sound);
    } else if (inRift) {
      // 异次元秘境通关：不推进关卡，意想不到的奖励（珍珠 3-8+强化石 20-50），回复 30%
      const rPearls = 3 + Math.floor(Math.random() * 6);
      const rStones = 20 + Math.floor(Math.random() * 31);
      save.pearls = (save.pearls || 0) + rPearls;
      save.stones += rStones;
      b.heroHp = Math.min(totalStats(save).hp, b.heroHp + totalStats(save).hp * 0.3);
      b.banner = "🌌 秘境通关！";
      b.bannerUntil = Date.now() + 2400;
      addLog(b, `🌌 秘境通关！意想不到的奖励：珍珠+${rPearls} 强化石+${rStones}`);
      setEnhSlot(null);
      setEnhMsg(`🌌 异次元秘境通关！珍珠+${rPearls} 强化石+${rStones}`);
      setEnhKind("ok");
      playSound("levelup", save.sound);
      save.counters.riftClears = (save.counters.riftClears ?? 0) + 1;
      save.petShards = (save.petShards || 0) + 2;
      save.silk = (save.silk || 0) + 4;
      save.tide = (save.tide || 0) + 5; // v2.1.0 裂缝通关潮晶+5
      addLog(b, `伙伴碎片+2（现有 ${fmtNum(save.petShards)}）霓裳碎片+4（现有 ${fmtNum(save.silk)}，衣橱兑换皮肤）潮晶+5（现有 ${fmtNum(save.tide)}，兑换归墟神器/新时装）`);
      // v2.7.0 裂缝通关 20% 掉龙宫扫荡券
      if (Math.random() < SWEEP.riftDropChance) {
        save.sweepTickets = (save.sweepTickets || 0) + 1;
        addLog(b, `🧹 秘境掉落龙宫扫荡券 ×1（现有 ${fmtNum(save.sweepTickets)} 张）`);
      }
      artifactDrop(save, b, 0.1, 1); // 裂缝通关 10% 专武，否则碎片+1
    } else if (inDungeon) {
      // 龙宫五连战：不推进关卡；战间回复 30%，通关发大奖
      if ((m.dungeonIdx ?? 0) >= DUNGEON.waves.length - 1) {
        b.dungeonIdx = -1;
        save.dungeon.clears++;
        dailyProg(save, "dungeon");
        festivalDungeonProg(save, localDateStr()); // v2.7.0 龙宫闹春里程碑计数（手动+扫荡）
        save.pearls = (save.pearls || 0) + DUNGEON.clearPearls;
        save.stones += DUNGEON.clearStones;
        b.banner = "🎉 龙宫通关！";
        b.bannerUntil = Date.now() + 2400;
        addLog(b, `🎉 龙宫通关！${dragonKingOf(localDateStr()).name}认输，珍珠+${DUNGEON.clearPearls} 强化石+${DUNGEON.clearStones}`);
        setEnhSlot(null);
        setEnhMsg(`🎉 龙宫通关！${dragonKingOf(localDateStr()).name}认输，珍珠+${DUNGEON.clearPearls}，强化石+${DUNGEON.clearStones}（今日剩余 ${save.dungeon.left} 次）`);
        setEnhKind("ok");
        playSound("levelup", save.sound);
        save.petShards = (save.petShards || 0) + 3;
        save.silk = (save.silk || 0) + 5;
        save.tide = (save.tide || 0) + 6; // v2.1.0 龙宫通关潮晶+6
        addLog(b, `伙伴碎片+3（现有 ${fmtNum(save.petShards)}）霓裳碎片+5（现有 ${fmtNum(save.silk)}，衣橱兑换皮肤）潮晶+6（现有 ${fmtNum(save.tide)}，本面板兑换归墟神器）`);
        // v2.7.0 手动通关龙宫 25% 掉扫荡券（扫荡券常驻来源之一）
        if (Math.random() < SWEEP.manualDropChance) {
          save.sweepTickets = (save.sweepTickets || 0) + 1;
          addLog(b, `🧹 龙宫掉落扫荡券 ×1（现有 ${fmtNum(save.sweepTickets)} 张，龙宫面板可扫荡）`);
          setEnhMsg(`🎉 龙宫通关！还掉落🧹扫荡券×1（现有 ${fmtNum(save.sweepTickets)} 张）：下次不想手动打，在龙宫面板用扫荡券一键领整套通关奖励`);
          setEnhKind("ok");
        }
        artifactDrop(save, b, 0.2, 2); // 龙宫通关 20% 专武，否则碎片+2
      } else {
        b.dungeonIdx = (m.dungeonIdx ?? 0) + 1;
        b.heroHp = Math.min(totalStats(save).hp, b.heroHp + totalStats(save).hp * 0.3);
        if (b.petMax > 0) b.petHp = Math.min(b.petMax, Math.max(b.petHp, 0) + b.petMax * 0.5);
        addLog(b, `龙宫进度 ${b.dungeonIdx}/5，回复 30% 生命、伙伴恢复，下一波！`);
      }
    } else {
    save.progress++;
    const need = stageNeed(save.stage);
    if (save.progress >= need) {
      save.progress = 0;
      let advanced = false;
      if (save.stageLock && save.stage >= save.maxStage) {
        // v2.4.9 显式锁关：最高关刷满也不推进，停在当前关刷怪
        b.banner = `🔒 锁关中 · 停在第 ${save.stage} 关刷怪 · 点「关闭锁关」恢复推进`;
        b.bannerUntil = Date.now() + 2200;
        addLog(b, `🔒 锁关中：第 ${save.stage} 关进度刷满也不推进，继续在本关刷怪；点舞台整行「🔓 关闭锁关」恢复自动推进`);
      } else if (save.realm === 2) {
        // 二周目天界推关：进度与下界分开存，不触发主线通关/无尽深渊
        if (save.stage >= save.maxStage) {
          save.stage++;
          save.maxStage = save.stage;
          save.ng.stage = save.stage;
          save.ng.maxStage = save.maxStage;
          advanced = true;
          addLog(b, `☁️ 二周目推进到第 ${save.stage} 关（${m.zone.split("·")[0]}）`);
        } else {
          // v2.0.7 锁关明示：点了 ‹ 回低关刷怪不会推进天界关卡，横幅+日志说明
          b.banner = `🔒 锁关刷怪中 · 点「关闭锁关」回天界最高第 ${save.maxStage} 关`;
          b.bannerUntil = Date.now() + 2200;
          addLog(b, `🔒 锁关刷怪中：本关刷满也不会推进天界关卡，点舞台上的「关闭锁关」一键回到天界最高第 ${save.maxStage} 关，刷满进度才会自动进下一关`);
        }
      } else if (save.stage === MAX_STAGE && m.boss) {
        save.cleared = true;
        save.stage = MAX_STAGE + 1;
        save.maxStage = Math.max(save.maxStage, save.stage);
        save.endlessBest = Math.max(save.endlessBest, save.stage);
        advanced = true;
        addLog(b, "主线通关！无尽深渊解锁");
      } else if (save.stage >= save.maxStage) {
        save.stage++;
        save.maxStage = save.stage;
        advanced = true;
        if (save.stage > MAX_STAGE) save.endlessBest = Math.max(save.endlessBest, save.stage);
        addLog(b, save.stage > MAX_STAGE ? `无尽深渊第 ${save.stage} 关` : `推进到第 ${save.stage} 关（${ZONES[zoneOf(save.stage)]?.name}）`);
      } else {
        // 低于最高关刷怪相当于锁关：不前进，也不回满（同关连刷靠吸血/技能续航）
        b.banner = `🔒 锁关刷怪中 · 点「关闭锁关」回最高第 ${save.maxStage} 关`;
        b.bannerUntil = Date.now() + 2200;
        addLog(b, `🔒 锁关刷怪中：本关刷满也不会推进关卡，点舞台上的「关闭锁关」一键回到最高第 ${save.maxStage} 关，刷满进度才会自动进下一关`);
      }
      if (advanced) {
        // 进入下一关恢复满血并清中毒，避免残血连环暴毙卡关
        b.heroHp = totalStats(save).hp;
        b.poisonT = 0;
        addLog(b, "进入下一关，生命回满");
      }
    }
    }
    // 新伙伴解锁：推到解锁关就加入（没出战伙伴时自动出战），常驻框+日志双提示
    for (const pet of PETS) {
      if (prevEffMax < pet.unlockStage && effectiveMaxStage(save) >= pet.unlockStage) {
        if (!save.pet.id) save.pet.id = pet.id;
        addLog(b, `🐾 新伙伴加入：${pet.name}（${pet.species}）！${save.pet.id === pet.id ? "已自动出战" : "在伙伴面板可更换出战"}`);
        setEnhMsg(`🐾 新伙伴「${pet.name}·${pet.species}」加入队伍！被动：${pet.desc}。在「伙伴」面板可用珍珠升级`);
        setEnhKind("ok");
        playSound("loot", save.sound);
      }
    }
    // v1.8.6 老玩家补发：游玩中刚达标（30关/30级）也补 15 碎片，只发一次
    if (maybePetShardGift(save)) {
      addLog(b, `🐾 老玩家补发伙伴碎片+15（现有 ${fmtNum(save.petShards)}）`);
      setEnhMsg(`🐾 伙伴碎片补发+15（现有 ${fmtNum(save.petShards)}）：满级伙伴可在伙伴面板升星突破等级上限。碎片来源：每日悬赏每个+2、Boss 50% 掉 1、黄金怪必掉 1、龙宫通关+3、裂缝通关+2`);
      setEnhKind("ok");
      playSound("loot", save.sound);
    }
    // 奇遇临时增益按击杀倒计时
    if (save.buff && save.buff.killsLeft > 0) {
      save.buff.killsLeft--;
      if (save.buff.killsLeft <= 0) { addLog(b, `增益「${save.buff.name}」结束`); save.buff = null; }
    }
    // 深海奇遇：每约 12 杀触发一次选择事件（龙宫/秘境内不触发）
    if (!inDungeon && !inRift && !inTrial && !inTurtle && !inDemon && !inFinal) save.eventIn = (save.eventIn || 12) - 1;
    if (!inDungeon && !inRift && !inTrial && !inTurtle && !inDemon && !inFinal && save.eventIn <= 0) {
      save.eventIn = 10 + Math.floor(Math.random() * 7);
      const ev = rollEvent();
      if (dndActive()) {
        dndRef.current.events++;
        festivalProg(save, "event", localDateStr()); // v2.5.4 活动「深海烟火」免打扰跳过也计数（悬赏口径不变）
        addLog(b, `🔕 免打扰：跳过深海奇遇「${ev.name}」`);
      } else { pausedRef.current = true; setPendingEvent(ev); } // v2.0.31 同步暂停防多倍速覆盖
    }
    // 空间裂缝：推关胜利后 3% 概率出现（10 关后），排在奇遇/掉落之后弹窗
    if (!inDungeon && !inRift && !inTrial && !inTurtle && !inDemon && !inFinal && save.realm !== 2 && save.stage >= RIFT.minStage && Math.random() < RIFT.chance) {
      if (dndActive()) {
        dndRef.current.rifts++;
        addLog(b, "🔕 免打扰：跳过空间裂缝");
      } else { pausedRef.current = true; setPendingRift(true); } // v2.0.31 同步暂停防多倍速覆盖
    }
    b.respawnT = 0.7;
    b.monster = { ...m, hp: 0 };
    b.poisonT = 0;
    persist();
    setTimeout(() => maybeStoryRef.current(), 50);
    return totalDmg; // v2.5.2 与未击杀同口径（含护盾吸收），吸血/飘字一致
  };

  // 对指定怪物造成伤害（墨墨群体中毒用）：临时切换集火目标走完整击杀结算，
  // 结算后若原集火还活着切回来；全灭结算（b.mons 清空）不切回
  const damageMonsterTarget = (save: Save, b: Battle, target: Monster, rawDmg: number): number => {
    if (target.hp <= 0) return 0;
    if (!b.mons || target === b.monster) return damageMonster(save, b, rawDmg);
    const prevMonster = b.monster;
    const prevFocus = b.focus;
    const idx = b.mons.findIndex((x) => x.m === target);
    if (idx < 0) return 0;
    b.focus = idx; b.monster = target;
    const dealt = damageMonster(save, b, rawDmg);
    if (b.mons && prevMonster.hp > 0) { b.monster = prevMonster; b.focus = prevFocus; }
    return dealt;
  };

  const heroStrike = (save: Save, b: Battle, mult: number, critBonus = 0, isNormal = false) => {
    const stats = totalStats(save);
    // 连击：连续命中叠层（每层 +0.5% 伤害，上限 60 层 +30%），暴击额外 +1 层，受击 -5
    const prevCombo = b.combo;
    b.combo = Math.min(60, b.combo + 1);
    const r = strike(stats, b.monster.def, 0, mult * (1 + b.combo * 0.005), critBonus);
    if (r.crit) b.combo = Math.min(60, b.combo + 1);
    void prevCombo; // v1.8.8 连击数舞台常驻显示，不再叠里程碑飘字刷屏
    b.heroAnim = "jy-lunge-r"; b.monAnim = "jy-hit"; b.animKey++;
    if (r.dodged) { addFloater(b, "闪避", "mon"); return; }
    playSound(r.crit ? "crit" : "hit", save.sound);
    const actual = damageMonster(save, b, r.dmg * artifactBossMult(save, b.monster, !!b.mons));
    addFloater(b, r.crit ? `暴击 ${fmtNum(actual)}` : `${fmtNum(actual)}`, "mon", r.crit ? "crit" : "");
    if (stats.lifesteal > 0) {
      b.heroHp = Math.min(stats.hp, b.heroHp + (actual * stats.lifesteal) / 100);
    }
    const job = jobOf(save);
    if (isNormal && job?.frost && Math.random() < 0.15 && b.monster.hp > r.dmg) {
      b.stunT = Math.max(b.stunT, 1);
      addFloater(b, "❄冰冻", "mon", "skill");
      addFx(b, "mon", "ice"); playSound("ice", save.sound);
      interruptRampage(save, b, "❄ 冰冻晕眩");
      interruptFinalCharm(save, b, "❄ 冰冻晕眩");
    }
  };

  const castSkill = (save: Save, b: Battle, idx: number): boolean => {
    if (!save.cls || b.monster.hp <= 0) return false;
    if (b.final && b.final.charmT > 0) return false; // v2.5.1 被魅惑不能放技能
    const skill = CLASSES[save.cls].skills[idx];
    if (!skill || save.lv < skill.unlock) return false;
    if ((b.cds[idx] ?? 0) > 0 || b.energy < skill.cost) return false;
    // v2.5.3 终焉无敌期纯伤害技不释放（不耗能量/冷却）：此前自动
    // 技能全砸进无敌期浪费；带晕眩/护盾/治疗的技能照常可用
    if (b.monster.finalBoss && b.final && b.final.invulnT > 0 &&
        skill.mult > 0 && !skill.stun && !skill.shieldPct && !skill.healPct) {
      addFloater(b, "💀无敌·技能保留", "mon", "shield");
      return false;
    }
    b.energy -= skill.cost;
    b.cds[idx] = skill.cd;
    save.counters.skillsCast++;
    const stats = totalStats(save);
    addLog(b, `释放【${skill.name}】`);
    addFloater(b, skill.name, "hero", "skill");
    // v2.0.18 元素特效：伤害技光圈打在怪物身上，治疗/护盾技光圈罩主人；
    // 大招/神魔技（idx>=3）另叠 ult 音效
    const fxKind = skillFxKind(skill);
    addFx(b, fxKind === "heal" ? "hero" : "mon", fxKind);
    if (skill.shieldPct && fxKind !== "heal") addFx(b, "hero", "heal");
    playSound(fxKind, save.sound);
    if (idx >= 3) playSound("ult", save.sound);
    if (skill.shieldPct) {
      b.shield = Math.min(stats.hp, b.shield + Math.round((stats.hp * skill.shieldPct) / 100));
    }
    if (skill.healPct) {
      const heal = Math.round((stats.hp * skill.healPct * (jobOf(save)?.healMult ?? 1) * (job2Of(save)?.healMult ?? 1) * artifactHealMult(save)) / 100);
      b.heroHp = Math.min(stats.hp, b.heroHp + heal);
      addFloater(b, `+${fmtNum(heal)}`, "hero", "heal");
    }
    if (skill.stun) {
      b.stunT = Math.max(b.stunT, skill.stun);
      interruptRampage(save, b, `【${skill.name}】晕眩`);
      interruptFinalCharm(save, b, `【${skill.name}】晕眩`); // v2.5.1 晕眩打断魅惑预警
    }
    // v2.2.0 100级神魔技强化×1.5 + 仙阶天赋·神魔每级神魔技+10%
    const godMult = idx === 4 && save.lv >= LV_CAP
      ? 1.5 * (1 + (save.talents["xianGod"] ?? 0) * 0.1) : 1;
    for (let i = 0; i < skill.hits && b.monster.hp > 0; i++) {
      heroStrike(save, b, skill.mult * skillMult(save) * godMult, skill.critBonus ?? 0);
    }
    return true;
  };

  // 单只怪物攻击主人（龙宫小队每只各打各的；刺客绕后切宠物）。
  // rampage=暴走一击（v2.0.15）：10 倍攻击、必中（不可闪避）、护盾可吸收，
  // 刺客暴走也直接打主人；Boss 低血狂暴的 1.25 不再叠加，严格 10 倍。
  const monsterStrike = (save: Save, b: Battle, mon: Monster, opts?: { rampage?: boolean }) => {
    const stats = totalStats(save);
    // v2.2.0 岚岚超进化·群体嘲讽：嘲讽期间怪物普攻改打伙伴（伙伴减伤50%；
    // 暴走不吃嘲讽，仍打主人）。伙伴被打倒嘲讽立刻结束
    if (!opts?.rampage && b.tauntT > 0 && b.petMax > 0 && b.petHp > 0) {
      const pd = Math.max(1, Math.round(mon.atk * 0.9 * 0.5 * (b.curseT > 0 ? 0.7 : 1)));
      b.petHp -= pd;
      addFloater(b, `📣${mon.name} 被嘲讽打伙伴 -${fmtNum(pd)}`, "hero", "hurt");
      addFx(b, "hero", "dark"); playSound("mon-dark", save.sound);
      if (b.petHp <= 0) {
        b.petHp = 0; b.tauntT = 0;
        addLog(b, "📣 伙伴被嘲讽集火打倒了！嘲讽结束，怪物转回攻击主人（小队战下波恢复，普通关缓慢自愈）");
        setEnhMsg("伙伴被嘲讽打倒，嘲讽结束。给伙伴升等级/星级能扛更久");
        setEnhKind("warn");
      }
      return;
    }
    if (!opts?.rampage && mon.role === "assassin" && b.mons && b.petMax > 0 && b.petHp > 0) {
      const pd = Math.max(1, Math.round(mon.atk * 0.9));
      b.petHp -= pd;
      addFloater(b, `🗡${mon.name} 切宠物 -${fmtNum(pd)}`, "hero", "hurt");
      if (b.petHp <= 0) {
        b.petHp = 0;
        addLog(b, "🗡 刺客把伙伴打倒了！本波伙伴无法陪打，先杀刺客保宠物");
        setEnhMsg("伙伴被刺客打倒，本波无法陪打（下一波恢复）。先集火刺客保宠物！");
        setEnhKind("warn");
      } else if (!b.assassinWarned) {
        b.assassinWarned = true;
        addLog(b, `${mon.name} 绕后攻击伙伴！伙伴生命 ${fmtNum(Math.max(0, b.petHp))}/${fmtNum(b.petMax)}，先杀刺客保宠物`);
      }
      addFx(b, "hero", "dark"); playSound("mon-dark", save.sound);
      return;
    }
    const enragedMon = mon.boss && mon.hp > 0 && mon.hp < mon.maxHp * 0.3;
    b.monAnim = "jy-lunge-l"; b.heroAnim = "jy-hit"; b.animKey++;
    // v2.2.0 慢慢群体诅咒：怪物攻击-30%（暴走也吃诅咒）
    const monStats = { ...stats, atk: Math.round(mon.atk * (!opts?.rampage && enragedMon ? 1.25 : 1) * (b.curseT > 0 ? 0.7 : 1)), crit: 5, critDmg: 150 };
    const r = strike(monStats, stats.def, opts?.rampage ? 0 : stats.dodge, opts?.rampage ? RAMPAGE.mult : 1);
    if (r.dodged) {
      addFloater(b, "闪避!", "hero", "heal");
      return;
    }
    b.combo = Math.max(0, b.combo - 5);
    // v2.0.18 怪物技能特效：精英/Boss/带词缀/小队职业怪攻击带元素光圈+音效，
    // 普通怪只走受击反馈防刷屏；暴走一击火圈+轰鸣
    if (opts?.rampage) { addFx(b, "hero", "fire"); playSound("rampage", save.sound); }
    else if (mon.boss || mon.elite || mon.affixes.length > 0 || mon.role) {
      const mk = monsterFxKind(mon);
      addFx(b, "hero", mk); playSound(`mon-${mk}`, save.sound);
    }
    let dmg = r.dmg;
    if (b.shield > 0) {
      const absorbed = Math.min(b.shield, dmg);
      b.shield -= absorbed; dmg -= absorbed;
      if (absorbed > 0) addFloater(b, `护盾-${fmtNum(absorbed)}`, "hero", "shield");
    }
    if (dmg > 0 && mon.affixes.includes("poison")) b.poisonT = 4; // v2.5.2 护盾全吸收不中毒
    if (opts?.rampage) {
      addLog(b, `💥 ${mon.name} 暴走一击（${RAMPAGE.mult}倍伤害）造成 ${fmtNum(dmg)} 伤害${dmg <= 0 ? "（被护盾完全吸收）" : ""}`);
      if (dmg <= 0) addFloater(b, "暴走被护盾挡下", "hero", "shield");
    }
    if (dmg > 0) {
      b.heroHp -= dmg;
      addFloater(b, opts?.rampage ? `💥暴走 -${fmtNum(dmg)}` : `-${fmtNum(dmg)}`, "hero", "hurt");
      playSound("hurt", save.sound);
      b.energy = Math.min(100, b.energy + 4);
      if (mon.affixes.includes("vamp") && mon.hp > 0) {
        const heal = Math.round(dmg * 0.3);
        mon.hp = Math.min(mon.maxHp, mon.hp + heal);
        addFloater(b, `+${fmtNum(heal)}`, "mon", "heal");
        addFx(b, "mon", "dark");
      }
      const reflect = (jobOf(save)?.reflect ?? 0) + (job2Of(save)?.reflect ?? 0);
      // v2.5.2 反伤打攻击者本人（此前打集火目标，小队战里反伤错人）
      if (reflect > 0 && b.heroHp > 0 && mon.hp > 0) {
        const back = Math.max(1, Math.round(dmg * reflect / 100));
        const actualBack = damageMonsterTarget(save, b, mon, back);
        addFloater(b, `反伤${fmtNum(actualBack)}`, "mon", "skill");
      }
    }
    if (b.heroHp <= 0) heroDeath(save, b);
  };

  // 定海神针主动释放（v2.0.15）：穿戴时玩家手动点，全场群体晕眩 3 秒、
  // 打断暴走预警，冷却 30 秒。自动技能不代放，预警出来必须玩家自己反应。
  const castNeedleActive = (save: Save, b: Battle): boolean => {
    syncRampageEncounter(b);
    if (save.gear.weapon?.artifact !== "needle" || b.needleCd > 0 ||
        b.monster.hp <= 0 || b.respawnT > 0) return false;
    // v2.5.3 被魅惑期间不能放技能含定海神针（与魅惑文案一致；
    // 神针是预警期打断手段，中招后等魅惑结束）
    if (b.final && b.final.charmT > 0) return false;
    b.needleCd = NEEDLE_ACTIVE.cd;
    b.needleStunT = Math.max(b.needleStunT, NEEDLE_ACTIVE.stun);
    const charmInterrupted = interruptFinalCharm(save, b, "🌊 定海神针群体晕眩"); // v2.5.1 定海打断魅惑
    const interrupted = interruptRampage(save, b, "🌊 定海神针群体晕眩") || charmInterrupted;
    if (!interrupted) {
      b.banner = "🌊 定海神针·群体晕眩！";
      b.bannerUntil = Date.now() + 1800;
      addFloater(b, `群体晕眩 ${NEEDLE_ACTIVE.stun}秒`, "mon", "skill");
      addFx(b, "mon", "light");
      addLog(b, `🌊 主动释放定海神针：全场怪物群体晕眩 ${NEEDLE_ACTIVE.stun} 秒（冷却 ${NEEDLE_ACTIVE.cd} 秒）`);
      playSound("skill", save.sound);
    }
    return true;
  };

  // 暴走计时推进（真实秒）：预警 1 秒内晕眩打断；预警结束所有存活怪
  // 各打一记 10 倍暴走。返回 true 表示暴走已结算且遭遇被重置（主人倒下）。
  const updateRampage = (save: Save, b: Battle, realDt: number): boolean => {
    syncRampageEncounter(b);
    if (!rampageEligible(b)) {
      if (b.rampageWarnT > 0) resetRampage(b);
      return false;
    }
    if (b.rampageWarnT > 0) {
      if (isStunned(b)) {
        interruptRampage(save, b, "💫 晕眩");
        return false;
      }
      b.rampageWarnT -= realDt;
      if (b.rampageWarnT > 0) return false;
      b.rampageWarnT = 0;
      b.rampageT = RAMPAGE.interval - RAMPAGE.warning; // 下次预警与本次预警间隔 18 秒
      const squadRef = b.mons;
      const monsterRef = b.monster;
      const attackers = squadRef
        ? squadRef.filter((x) => x.m.hp > 0).map((x) => x.m)
        : [b.monster];
      b.banner = "💥 怪物暴走！";
      b.bannerUntil = Date.now() + 1800;
      addLog(b, `💥 怪物暴走！${attackers.length} 只怪物各造成 ${RAMPAGE.mult} 倍伤害（必中，护盾可吸收）`);
      playSound("warning", save.sound);
      for (const mon of attackers) {
        if (mon.hp <= 0) continue;
        monsterStrike(save, b, mon, { rampage: true });
        // 主人倒下会重置遭遇（换怪/清小队），剩余暴走不再结算
        if (b.mons !== squadRef || (!squadRef && b.monster !== monsterRef)) return true;
      }
      // 暴走后怪物力竭：普通攻击至少等一个攻击间隔，避免暴走+普攻同帧叠杀
      if (b.mons) {
        for (const x of b.mons) if (x.m.hp > 0) x.timer = Math.max(x.timer, 1 / x.m.spd);
      } else {
        b.monT = Math.max(b.monT, 1 / b.monster.spd);
      }
      return false;
    }
    if (isStunned(b)) return false; // 晕眩期间暴走计时暂停，醒来再继续蓄势
    b.rampageT -= realDt;
    if (b.rampageT <= 0) {
      b.rampageT = 0;
      b.rampageWarnT = RAMPAGE.warning;
      const needleReady = save.gear.weapon?.artifact === "needle" && b.needleCd <= 0;
      addFloater(b, "⚠️暴走预警！", "mon", "hurt");
      addFx(b, "mon", "fire");
      addLog(b, `⚠️ 怪物暴走预警！${RAMPAGE.warning} 秒后所有存活怪物各造成 ${RAMPAGE.mult} 倍伤害${needleReady ? "——立刻点定海神针群体晕眩打断！" : save.gear.weapon?.artifact === "needle" ? `——定海神针冷却中（${Math.ceil(b.needleCd)}秒），开护盾/治疗硬扛或尽快击杀` : "——用晕眩技能打断、开护盾治疗，或尽快击杀"}`);
      playSound("warning", save.sound);
    }
    return false;
  };

  const [devSpeed, setDevSpeed] = useState(false);
  const devSpeedRef = useRef(false);
  const verClicksRef = useRef(0);
  const onVersionBadgeClick = () => {
    if (++verClicksRef.current >= 7) {
      verClicksRef.current = 0;
      const next = !devSpeedRef.current;
      devSpeedRef.current = next;
      setDevSpeed(next);
      const sv = saveRef.current;
      if (!next && sv && sv.speed > 2) { sv.speed = 2; persist(); }
      bump();
    }
  };
  const jobModalOpen = (save: Save | null) =>
    !!save && !!save.cls && save.lv >= 15 &&
    (jobOpen || (!save.job && !jobDismissed && !dndActive()));
  // v2.5.4 公告弹窗（手动开/新版本未读自动弹）期间同样暂停战斗
  const noticeUnreadNow = !!saveRef.current?.cls && saveRef.current.noticeSeen !== VERSION;
  pausedRef.current = conflictRef.current || !!pendingLoot || !!pendingEvent || pendingRift || !!story || !!offline || jobModalOpen(saveRef.current) || noticeOpen || noticeUnreadNow;

  // 换怪/下一波/下一层刷新：弹窗暂停时也必须推进（v2.0.1 龙宫全灭后掉装弹窗
  // 曾挡住 respawn，玩家看着三只 0 血怪不动；新波刷出后战斗仍暂停等弹窗处理）
  const advanceRespawn = (save: Save, b: Battle, dt: number) => {
    if (b.mons) { b.respawnT = 0; return; } // 小队战进行中：待刷新计时绝不覆盖秘境/龙宫/魔域小队（v2.0.2）
    if (b.respawnT <= 0) return;
    b.respawnT -= dt;
    if (b.respawnT > 0) return;
    if (b.demonLayer >= 1) spawnDemon(save, b, b.demonLayer);
    else if (b.dungeonIdx >= 0) spawnWave(save, b, b.dungeonIdx);
    else b.monster = monsterFor(save.stage, save.progress, Math.random, save.realm, { reinc: save.reinc ?? 0 });
    if (b.monster.golden) addLog(b, `✨ 黄金怪出现：${b.monster.name}！打倒它奖励 5 倍！`);
    if (b.banner.includes("狂暴") || b.banner.includes("升级")) { b.banner = ""; b.bannerUntil = 0; }
    b.enrageAnnounced = false;
    resetRampage(b); b.rampageSquad = null; b.rampageMonster = null;
    b.heroT = Math.max(b.heroT, 0.3); b.monT = 0.9; b.stunT = 0; resetRampage(b);
  };

  const tickStep = (save: Save, b: Battle, dt: number, realDt = dt) => {
      const stats = totalStats(save);
      syncRampageEncounter(b);
      b.cds = b.cds.map((c) => Math.max(0, c - dt));
      b.stunT = Math.max(0, b.stunT - dt);
      // v2.2.0 超进化技能状态计时（游戏秒，倍速同步加速与技能冷却同口径）
      b.tauntT = Math.max(0, b.tauntT - dt);
      b.curseT = Math.max(0, b.curseT - dt);
      b.reviveCd = Math.max(0, b.reviveCd - dt);
      // 暴走/定海神针主动技按真实秒（v2.0.15）：倍速只加速普通战斗，
      // 不缩短 1 秒预警反应时间、3 秒群体晕眩与 30 秒冷却
      b.needleCd = Math.max(0, b.needleCd - realDt);
      b.needleStunT = Math.max(0, b.needleStunT - realDt);
      b.energy = Math.min(100, b.energy + dt * 5);
      b.heroHp = Math.min(stats.hp, b.heroHp + stats.hp * 0.01 * dt);
      if (b.poisonT > 0) {
        b.poisonT -= dt;
        b.heroHp -= stats.hp * 0.015 * dt;
        if (b.heroHp <= 0) { heroDeath(save, b); return; }
      }
      if (b.respawnT > 0) { advanceRespawn(save, b, dt); return; }
      if (updateRampage(save, b, realDt)) return; // 暴走把主人打倒并重置遭遇，本步结束
      updateFinal(save, b, realDt); // v2.5.1 终焉技能计时（魅惑/护盾/召唤/无敌虚弱，真实秒）
      // v2.5.3 终焉无敌期自动转火召唤：集火 Boss 时普攻/技能/伙伴
      // 全打在无敌身上浪费，先清召唤（玩家仍可手动点回 Boss）
      if (b.final && b.final.invulnT > 0 && b.mons && b.monster.finalBoss) {
        const summonIdx = b.mons.findIndex((x) => x.m.finalSummon && x.m.hp > 0);
        if (summonIdx >= 0) {
          b.focus = summonIdx;
          b.monster = b.mons[summonIdx]!.m;
          addLog(b, `💀 魔化鲸鱼娘无敌中，自动转火召唤「${b.monster.name}」`);
        }
      }
      const charmed = !!b.final && b.final.charmT > 0; // 被魅惑：不能攻击/放技能（伙伴照常）
      if (save.auto && save.cls && !charmed) {
        for (let i = 4; i >= 0; i--) {
          const sk = CLASSES[save.cls].skills[i];
          // 纯治疗/护盾技自动跳过时机（手动释放不受限）：护盾技满血且
          // 护盾充足时跳过；纯治疗技血量高于「110-治疗%」时跳过
          // （v2.5.2 此前 98% 才跳，牧师 97% 血也吃 45 能量治愈，
          // 输出技常缺能量，是牧师推关慢一倍的成因之一）
          if (sk && sk.mult === 0 && (sk.shieldPct
              ? b.heroHp >= stats.hp * 0.98 && b.shield >= stats.hp * 0.2
              : b.heroHp >= stats.hp * (110 - (sk.healPct ?? 0)) / 100)) continue;
          if (castSkill(save, b, i)) break;
        }
      }
      b.heroT -= dt;
      if (b.heroT <= 0 && b.monster.hp > 0 && !charmed) {
        b.heroT = 1 / stats.spd;
        b.energy = Math.min(100, b.energy + 7);
        heroStrike(save, b, 1, 0, true);
      }
      // 伙伴陪打：每 2.8 秒攻击一次（主人攻击 25%+3%/有效级，坚壳减伤照常）
      const petNow = activePet(save);
      // 伙伴生命池：普通关也初始化（岚岚嘲讽要扛打）；普通关倒下缓慢自愈，
      // 小队战倒下本波不恢复（下一波/结束恢复，原规则不变）
      if (petNow && b.petMax <= 0) {
        b.petMax = Math.round(stats.hp * 0.5 + petNow.lv * 200);
        b.petHp = b.petMax;
      }
      // v2.5.3 伙伴生命池随当前属性/伙伴等级动态校准（保留剩余
      // 比例）：此前只在进小队/换伙伴时算，升级伙伴/换装备后长期
      // 不更新，嘲讽扛伤与当前强度脱节；已倒下不因校准复活
      if (petNow && b.petMax > 0) {
        const desiredPetMax = Math.round(stats.hp * 0.5 + petNow.lv * 200);
        if (desiredPetMax !== b.petMax) {
          const ratio = Math.max(0, b.petHp) / b.petMax;
          b.petMax = desiredPetMax;
          b.petHp = Math.round(desiredPetMax * ratio);
        }
      }
      if (petNow && !b.mons && b.petHp < b.petMax) {
        b.petHp = Math.min(b.petMax, b.petHp + b.petMax * 0.02 * dt);
      }
      if (petNow && b.monster.hp > 0 && b.petHp > 0) {
        b.petT -= dt;
        if (b.petT <= 0) {
          b.petT = 2.8;
          b.petAnimKey++;
          const pdmg = Math.max(1, Math.round(stats.atk * petDamageMult(petNow.lv, petNow.star, petNow.evo)));
          const actualPet = damageMonster(save, b, pdmg);
          addFloater(b, `${petNow.evo ? petNow.def.evoName : petNow.def.name} ${fmtNum(actualPet)}`, "mon", "pet");
        }
      }
      // v2.2.0 宠物超进化专属技能：自动释放（冷却12/14秒），特效型非纯属性
      // v2.5.3 终焉无敌且无召唤可打时，进攻型超进化技能（冰冻/
      // 中毒/诅咒）暂停冷却不浪费；护盾/嘲讽/治疗照常
      const petSkillHeld = !!b.final && b.final.invulnT > 0 && b.monster.finalBoss &&
        finalSummonsAlive(b) === 0 &&
        (petNow?.def.id === "star" || petNow?.def.id === "octo" || petNow?.def.id === "turtle");
      if (petNow?.evo && b.monster.hp > 0 && b.respawnT <= 0 && b.petHp > 0 && !petSkillHeld) {
        b.petSkillCd -= dt;
        if (b.petSkillCd <= 0) {
          b.petSkillCd = petNow.def.evoSkill.cd;
          b.petAnimKey++;
          const sk = petNow.def.evoSkill;
          addFloater(b, `${sk.icon}${sk.name}`, petNow.def.id === "clown" || petNow.def.id === "dolphin" ? "hero" : "mon", "skill");
          addLog(b, `${sk.icon} 超进化${petNow.def.evoName}释放【${sk.name}】：${sk.desc}`);
          if (petNow.def.id === "clown") {
            b.shield = Math.min(stats.hp, b.shield + Math.round(stats.hp * 0.25));
            addFx(b, "hero", "heal"); playSound("heal", save.sound);
          } else if (petNow.def.id === "seahorse") {
            b.tauntT = 4;
            addFx(b, "hero", "light"); playSound("skill", save.sound);
          } else if (petNow.def.id === "star") {
            b.stunT = Math.max(b.stunT, 2.5);
            addFx(b, "mon", "ice"); playSound("ice", save.sound);
            interruptRampage(save, b, "❄️ 派星群体冰冻");
            interruptFinalCharm(save, b, "❄️ 派星群体冰冻");
          } else if (petNow.def.id === "octo") {
            b.petPoisonT = 6; b.petPoisonTick = 0;
            addFx(b, "mon", "dark"); playSound("mon-dark", save.sound);
          } else if (petNow.def.id === "turtle") {
            b.curseT = 6;
            addFx(b, "mon", "dark"); playSound("skill", save.sound);
          } else if (petNow.def.id === "dolphin") {
            const heal = Math.round(stats.hp * 0.3);
            b.heroHp = Math.min(stats.hp, b.heroHp + heal);
            if (b.petMax > 0) b.petHp = b.petMax;
            addFloater(b, `+${fmtNum(heal)}`, "hero", "heal");
            addFx(b, "hero", "heal"); playSound("heal", save.sound);
          }
        }
      }
      // 墨墨群体中毒结算：每秒全场受主人攻击80%毒伤（可击杀，走完整结算）
      if (b.petPoisonT > 0 && b.monster.hp > 0) {
        b.petPoisonT -= dt;
        b.petPoisonTick += dt;
        if (b.petPoisonTick >= 1) {
          b.petPoisonTick -= 1;
          const targets = b.mons ? b.mons.filter((x) => x.m.hp > 0).map((x) => x.m) : [b.monster];
          for (const t of targets) {
            if (t.hp <= 0) continue;
            const dealt = damageMonsterTarget(save, b, t, stats.atk * 0.8);
            if (dealt > 0) addFloater(b, `☠️毒 ${fmtNum(dealt)}`, "mon", "pet");
            if (!b.mons && b.respawnT > 0) break; // 全灭已结算进刷新
          }
        }
      } else if (b.petPoisonT > 0) b.petPoisonT = 0;
      // 定海神针·定海一击：穿戴时每 12 秒对集火目标造成 500% 攻击伤害
      if (save.gear.weapon?.artifact === "needle" && b.monster.hp > 0 &&
          !(b.monster.finalBoss && b.final && b.final.invulnT > 0)) { // v2.5.3 无敌期定海一击计时暂停不浪费
        b.needleT += dt;
        if (b.needleT >= 12) {
          b.needleT = 0;
          playSound("light", save.sound);
          addFx(b, "mon", "light");
          const ndmg = damageMonster(save, b, stats.atk * 5); // 坚壳/肉盾减伤在 damageMonster 内结算
          addFloater(b, `定海一击 ${fmtNum(ndmg)}`, "mon", "crit");
          addLog(b, `🌊 定海神针·定海一击！${fmtNum(ndmg)} 伤害`);
        }
      } else b.needleT = 0;
      const enraged = b.monster.boss && b.monster.hp > 0 && b.monster.hp < b.monster.maxHp * 0.3;
      if (enraged && !b.enrageAnnounced) {
        b.enrageAnnounced = true;
        b.banner = "🔥 Boss 狂暴！";
        b.bannerUntil = Date.now() + 1500;
        addLog(b, `${b.monster.name} 狂暴了，攻速与伤害提升`);
      }
      if (b.monster.hp > 0 && !isStunned(b)) {
        if (b.mons) {
          // 龙宫小队：每只怪按各自攻速攻击；奶妈每 4 秒治疗最低血队友 8%
          for (const x of b.mons) {
            if (x.m.hp <= 0) continue;
            x.timer -= dt;
            if (x.timer <= 0) {
              x.timer = 1 / x.m.spd;
              monsterStrike(save, b, x.m);
              if (b.heroHp <= 0 || !b.mons) break;
            }
          }
          if (b.mons) {
            b.healTimer += dt;
            if (b.healTimer >= 4) {
              b.healTimer = 0;
              const healer = b.mons.find((x) => x.m.role === "healer" && x.m.hp > 0);
              const target = b.mons.filter((x) => x.m.hp > 0)
                .sort((x, y) => x.m.hp / x.m.maxHp - y.m.hp / y.m.maxHp)[0];
              if (healer && target && target.m.hp < target.m.maxHp) {
                const heal = Math.round(target.m.maxHp * 0.08);
                target.m.hp = Math.min(target.m.maxHp, target.m.hp + heal);
                addFloater(b, `💚${healer.m.name} 治疗${target.m.name} +${fmtNum(heal)}`, "mon", "heal");
                addFx(b, "mon", "heal"); playSound("mon-heal", save.sound);
              }
            }
          }
        } else {
          b.monT -= dt * (enraged ? 1.6 : 1);
          if (b.monT <= 0) {
            b.monT = 1 / b.monster.spd;
            monsterStrike(save, b, b.monster);
          }
        }
      }
  };
  // Battle loop.
  useEffect(() => {
    const timer = setInterval(() => {
      const save = saveRef.current;
      const b = battleRef.current;
      if (!save || !b) return;
      // 预加载本区怪物贴图（无尽深渊预加载全图鉴），出怪时图片立即可见、
      // 不会先显示上一只或空白，与名称/图鉴物种保持一致
      const zoneKey = save.realm === 2 ? "heaven" : save.stage > MAX_STAGE ? "endless" : `zone${zoneOf(save.stage)}`;
      if (preloadedZoneRef.current !== zoneKey) {
        preloadedZoneRef.current = zoneKey;
        const zone = ZONES[zoneOf(save.stage)];
        const urls = save.realm === 2
          ? [...HEAVEN_MONSTERS.map((m) => MON_IMG[m.sprite]), MON_IMG["heaven-turtle"]]
          : save.stage > MAX_STAGE
            ? Object.values(MON_IMG)
            : [...(zone?.monsters.map((m) => MON_IMG[m.sprite]) ?? []),
               zone ? MON_IMG[zone.boss.sprite] : undefined];
        for (const u of urls) if (u) { const img = new Image(); img.src = u; }
      }
      b.floaters = b.floaters.filter((f) => Date.now() - f.born < 950);
      b.fx = b.fx.filter((f) => Date.now() - f.born < 700);
      // 每日悬赏跨天重置（挂机过零点也生效）
      if (save.daily.date !== localDateStr()) { dailyQuestsFor(save, localDateStr()); persist(); }
      if (save.weekly.week !== localWeekStr()) { weeklyQuestsFor(save, localWeekStr()); persist(); } // 周一刷新周悬赏
      if (save.dungeon.date !== localDateStr()) { dungeonState(save, localDateStr()); persist(); }
      // 免打扰到期自动结束并汇总：墙钟 10 分钟为准，节拍（每 100ms 一拍）驱动倒计时走字，
      // 弹窗暂停/切后台回来也按墙钟结算
      if (dndRef.current.until) {
        dndRef.current.ticksLeft--;
        if (Date.now() >= dndRef.current.until || dndRef.current.ticksLeft <= 0) endDnd(false);
      }
      // 自愈（v2.0.24）：非小队战怪物已死却无刷新计时（入口误清等），补上刷新，
      // 避免舞台停在 0 血怪上假死像暂停
      if (!b.mons && b.monster.hp <= 0 && b.respawnT <= 0) b.respawnT = 0.7;
      if (!save.cls || resettingRef.current) { bump(); return; }
      if (pausedRef.current || document.hidden) {
        // 弹窗暂停只停战斗，不停换怪刷新：龙宫全灭自动进下一波、魔域自动进下一层
        if (b.respawnT > 0) advanceRespawn(save, b, devSpeedRef.current ? 0.1 * save.speed : 0.1 * save.speed);
        bump(); return;
      }
      // 分子步进：超级倍速时每步仍是 0.1 秒结算，步数=倍速，避免大 dt 跳过技能/掉落判定；
      // realDt 把真实 0.1 秒均分到每步，暴走预警/神针冷却不被倍速吃掉（v2.0.15）
      const steps = devSpeedRef.current ? save.speed : 1;
      for (let i = 0; i < steps; i++) {
        if (pausedRef.current) break;
        tickStep(save, b, devSpeedRef.current ? 0.1 : 0.1 * save.speed,
          devSpeedRef.current ? 0.1 / steps : 0.1);
      }
      bump();
    }, 100);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!saveLoad || !saveRef.current || !battleRef.current) {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <TopScrim />
        <p className="px-4 py-16 text-center text-[var(--dim)]">
          {saveLoadError ? "存档读取失败，请重新打开游戏。" : "正在潜入深海…"}
        </p>
      </div>
    );
  }

  const save = saveRef.current;
  const b = battleRef.current;
  const stats = totalStats(save);
  const cls = save.cls ? CLASSES[save.cls] : null;
  const job = jobOf(save);
  const job2 = job2Of(save);
  const dungeon = dungeonState(save, localDateStr());
  // 龙宫挑战券单一数据源（v2.0.24）：每帧从存档规范化派生，顶部按钮/龙宫面板/
  // 属性面板共用同一 tickets 值，主循环每 100ms 重渲染，掉落/消耗后上下实时同步
  save.tickets = Math.max(0, Math.floor(save.tickets || 0));
  const tickets = save.tickets;
  // v2.7.0 龙宫扫荡券单一数据源（同挑战券口径）：顶部/龙宫面板/属性面板共用
  save.sweepTickets = Math.max(0, Math.floor(save.sweepTickets || 0));
  const sweepTickets = save.sweepTickets;
  const claimable = ACHIEVEMENTS.filter((a) => !save.claimed.includes(a.id) && a.check(save));
  const pet = activePet(save);
  const todayQuests = dailyQuestsFor(save, localDateStr()); // 当日锁定，不中途换题（v1.8.8）
  const questClaimable = todayQuests.filter(
    (q) => !save.daily.claimed[q.id] && (save.daily.prog[q.id] ?? 0) >= q.need).length;
  const weekQuests = weeklyQuestsFor(save, localWeekStr()); // 本周锁定，周一刷新（v2.3.0）
  const weeklyClaimable = weekQuests.filter(
    (q) => !save.weekly.claimed[q.id] && (save.weekly.prog[q.id] ?? 0) >= q.need).length;
  const canSignin = save.signin.last !== localDateStr();
  // v2.5.4 跨年活动《跨海迎新》派生状态：预告日/活动期横幅入口常显，
  // 过期自动隐藏；倒计时按本地时间到开启/结束
  const festToday = localDateStr();
  const festOn = festivalActive(festToday);
  const festShow = festivalVisible(festToday);
  const festClaimable = festivalClaimable(save, festToday);
  const festCountdown = (() => {
    const ms = (festOn ? festivalEndTime() : festivalStartTime()) - Date.now();
    if (ms <= 0) return "";
    const mins = Math.floor(ms / 60000);
    const days = Math.floor(mins / 1440);
    const hours = Math.floor((mins % 1440) / 60);
    return days > 0 ? `${days}天${hours}小时` : hours > 0 ? `${hours}小时${mins % 60}分` : `${Math.max(1, mins)}分钟`;
  })();
  const noticeUnread = save.noticeSeen !== VERSION; // v2.5.4 公告未读（红点/自动弹窗）
  const expReady = expeditionReadyCount(save, Date.now()); // v2.6.0 远征可领队数（伙伴页签角标）
  const patrolFree = patrolCost(save, festToday) === 0; // v2.6.0 快速巡海免费次数（悬赏页签角标）
  const need = stageNeed(save.stage);
  const dndLeft = dndUntil > 0
    ? Math.max(0, Math.min(Math.ceil((dndUntil - Date.now()) / 1000), Math.ceil(dndRef.current.ticksLeft / 10)))
    : 0;
  const dndClock = `${Math.floor(dndLeft / 60)}:${String(dndLeft % 60).padStart(2, "0")}`;
  const enraged = b.monster.boss && b.monster.hp > 0 && b.monster.hp < b.monster.maxHp * 0.3;
  // 暴走/定海神针主动技 UI 状态（v2.0.15）
  const rampageWarn = b.rampageWarnT > 0 && rampageEligible(b);
  const rampageSoon = rampageEligible(b) && !rampageWarn;
  const needleWorn = save.gear.weapon?.artifact === "needle";
  const needleInBag = !needleWorn && save.bag.some((i) => i.artifact === "needle");
  const needleReady = needleWorn && b.needleCd <= 0 && b.monster.hp > 0 && b.respawnT <= 0 && !(b.final && b.final.charmT > 0); // v2.5.3 被魅惑不能放神针
  const stunnedNow = isStunned(b);
  // 低关刷装爆率衰减 UI（v2.0.17）：普通关卡才显示，小队战不衰减
  const lootGap = save.maxStage - save.stage;
  const lootMultNow = b.mons ? 1 : lowStageLootMult(lootGap);
  // buff/debuff 小图标（v2.0.25）：✨奇遇增益 🛡️护盾 💫晕眩 ☠️中毒 🔥连击 ⚠️暴走，
  // 点击看详情（数值实时刷新，效果结束图标消失、详情明示已结束）
  const buffIcons: { key: string; icon: string; badge: string; label: string; detail: string; tone: string }[] = [];
  if (save.buff && save.buff.killsLeft > 0) {
    const m = save.buff.mods;
    const mods = [m.atkPct ? `攻击+${m.atkPct}%` : "", m.crit ? `暴击+${m.crit}%` : "",
      m.expGoldPct ? `经验/金币+${m.expGoldPct}%` : ""].filter(Boolean).join("、") || "特殊增益";
    buffIcons.push({ key: "buff", icon: "✨", badge: `${save.buff.killsLeft}杀`,
      label: `奇遇增益 ${save.buff.name} 剩余${save.buff.killsLeft}杀`,
      detail: `✨ 奇遇增益「${save.buff.name}」：${mods}，剩余 ${save.buff.killsLeft} 次击杀后结束（深海奇遇获得，新增益覆盖旧增益）`,
      tone: "border-[#f2b93c] bg-[rgba(242,185,60,.16)] text-[#c98a1b]" });
  }
  if (b.shield > 0) buffIcons.push({ key: "shield", icon: "🛡️", badge: fmtNum(b.shield),
    label: `护盾 ${fmtNum(b.shield)}`,
    detail: `🛡️ 护盾 ${fmtNum(b.shield)}：先于生命吸收伤害（暴走 10 倍伤害也可吸收），上限为最大生命 ${fmtNum(stats.hp)}，技能释放补充`,
    tone: "border-[#38b6e3] bg-[rgba(56,182,227,.14)] text-[#0b6fa4]" });
  if (stunnedNow) {
    const left = Math.max(b.stunT, b.needleStunT);
    buffIcons.push({ key: "stun", icon: "💫", badge: `${left.toFixed(1)}秒`,
      label: `怪物晕眩中 剩余${left.toFixed(1)}秒`,
      detail: `💫 怪物晕眩中（${b.needleStunT > 0 ? "定海神针群体晕眩" : "技能晕眩"}）：剩余 ${left.toFixed(1)} 秒，期间怪物不能攻击、暴走计时暂停/预警被打断，趁现在集火输出`,
      tone: "border-[#f2b93c] bg-[rgba(242,185,60,.16)] text-[#c98a1b]" });
  }
  if (b.poisonT > 0) buffIcons.push({ key: "poison", icon: "☠️", badge: `${b.poisonT.toFixed(1)}秒`,
    label: `中毒 剩余${b.poisonT.toFixed(1)}秒`,
    detail: `☠️ 中毒：剩余 ${b.poisonT.toFixed(1)} 秒，每秒损失最大生命 1.5%（约 ${fmtNum(stats.hp * 0.015)}/秒），毒词缀怪物攻击命中施加，治疗/吸血可抵消`,
    tone: "border-[#65a30d] bg-[rgba(163,230,53,.16)] text-[#4d7c0f]" });
  if (b.tauntT > 0) buffIcons.push({ key: "taunt", icon: "📣", badge: `${b.tauntT.toFixed(1)}秒`,
    label: `群体嘲讽 剩余${b.tauntT.toFixed(1)}秒`,
    detail: `📣 群体嘲讽（岚岚超进化）：剩余 ${b.tauntT.toFixed(1)} 秒，怪物普通攻击改打伙伴（伙伴减伤50%），暴走不吃嘲讽仍打主人；伙伴被打倒嘲讽结束`,
    tone: "border-[#f2b93c] bg-[rgba(242,185,60,.16)] text-[#c98a1b]" });
  if (b.curseT > 0) buffIcons.push({ key: "curse", icon: "🌀", badge: `${b.curseT.toFixed(1)}秒`,
    label: `群体诅咒 剩余${b.curseT.toFixed(1)}秒`,
    detail: `🌀 群体诅咒（慢慢超进化）：剩余 ${b.curseT.toFixed(1)} 秒，全场怪物攻击-30%、防御-30%（受伤约+30%），暴走伤害也吃诅咒`,
    tone: "border-[#9b59d0] bg-[rgba(155,89,208,.14)] text-[#7d3c98]" });
  if (b.petPoisonT > 0) buffIcons.push({ key: "petpoison", icon: "🧪", badge: `${b.petPoisonT.toFixed(1)}秒`,
    label: `群体中毒 剩余${b.petPoisonT.toFixed(1)}秒`,
    detail: `🧪 群体中毒（墨墨超进化）：剩余 ${b.petPoisonT.toFixed(1)} 秒，全场怪物每秒受主人攻击80%毒伤（约 ${fmtNum(stats.atk * 0.8)}/秒，可击杀）`,
    tone: "border-[#65a30d] bg-[rgba(163,230,53,.16)] text-[#4d7c0f]" });
  if (b.combo >= 1) buffIcons.push({ key: "combo", icon: "🔥", badge: `×${b.combo}`,
    label: `连击${b.combo}层 伤害加${(b.combo * 0.5).toFixed(1)}%`,
    detail: `🔥 连击 ×${b.combo}：伤害+${(b.combo * 0.5).toFixed(1)}%（每层+0.5%，上限 60 层+30%），命中+1 层、暴击额外+1，受击-5 层，死亡/撤退清零`,
    tone: "border-[#ff7a45] bg-[rgba(255,122,69,.14)] text-[#c2410c]" });
  if (b.final) {
    const f = b.final;
    const phaseName = f.invulnT > 0 ? `无敌${f.invulnT.toFixed(0)}秒` : f.weakT > 0 ? `虚弱${f.weakT.toFixed(0)}秒承伤+50%`
      : f.superWarnT > 0 ? `超级狂暴警告${f.superWarnT.toFixed(1)}秒` : f.charmT > 0 ? `被魅惑${f.charmT.toFixed(1)}秒`
      : f.charmWarnT > 0 ? `魅惑预警${f.charmWarnT.toFixed(1)}秒` : `${["一", "二", "三", "四"][f.phase - 1]}阶段`;
    buffIcons.push({ key: "final", icon: "💜", badge: phaseName,
      label: `终焉之战 ${phaseName}`,
      detail: `💜 终焉之战·魔化鲸鱼娘 ${phaseName}：70% 二阶段召唤魔物（在场她减伤60%，先集火清召唤）、40% 三阶段狂暴攻+40%速+35%、10% 超级狂暴警告后无敌10秒、虚弱12秒承伤+50%；魅惑预警${FINAL_BOSS.charmWarn}秒可用定海神针/晕眩打断，中招${FINAL_BOSS.charmDur}秒不能攻击放技能；她还会套护盾与吸血。失败无惩罚可重试`,
      tone: f.superWarnT > 0 || f.charmWarnT > 0 ? "border-red-500 bg-red-600 text-white" : "border-[#c026d3] bg-[rgba(192,38,211,.14)] text-[#a21caf]" });
  }
  if (rampageWarn || rampageSoon) buffIcons.push({ key: "rampage", icon: "⚠️",
    badge: rampageWarn ? `${b.rampageWarnT.toFixed(1)}秒` : `${Math.ceil(b.rampageT)}秒`,
    label: rampageWarn ? `怪物暴走预警 ${b.rampageWarnT.toFixed(1)}秒后10倍伤害` : `怪物暴走 ${Math.ceil(b.rampageT)}秒后预警`,
    detail: rampageWarn
      ? `⚠️ 怪物暴走预警：${b.rampageWarnT.toFixed(1)} 秒后所有存活怪物各造成 ${RAMPAGE.mult} 倍伤害（必中、护盾可吸收）——立刻放定海神针群体晕眩或晕眩技能打断！`
      : `⚠️ 怪物暴走：精英/Boss/小队战每 ${RAMPAGE.interval} 秒预警，${Math.ceil(b.rampageT)} 秒后进入 ${RAMPAGE.warning} 秒预警，预警结束所有存活怪各打 ${RAMPAGE.mult} 倍伤害；晕眩可打断，穿戴定海神针可主动群体晕眩 ${NEEDLE_ACTIVE.stun} 秒（冷却 ${NEEDLE_ACTIVE.cd} 秒）`,
    tone: rampageWarn
      ? "border-red-500 bg-red-600 text-white"
      : "border-red-300 bg-[rgba(220,38,38,.10)] text-red-600" });
  const buffDetail = buffPick
    ? buffIcons.find((x) => x.key === buffPick)?.detail ?? "该增益/减益已结束，图标随效果消失"
    : null;

  const chooseClass = (key: ClassKey) => {
    save.cls = key;
    battleRef.current = freshBattle(save);
    addLog(battleRef.current, `鲸鱼娘·${CLASSES[key].name} 出发！`);
    persist(true);
    bump();
    setTimeout(() => maybeStoryRef.current(), 50);
  };

  const gotoStage = (stage: number) => {
    // 小队战中不能切关逃跑；v2.5.2 魔域层间刷新窗口（小队已清、
    // 下一层待刷新）同样拦截，否则切关后会被下一层魔物覆盖
    if (b.mons || b.dungeonIdx >= 0 || b.demonLayer >= 1) {
      if (b.demonLayer >= 1) {
        setEnhSlot(null);
        setEnhMsg(`👹 无尽魔域第 ${b.demonLayer} 层冲层中，不能切关；打不过点舞台右上角「🏳️ 撤退」结束冲层`);
        setEnhKind("warn");
        bump();
      }
      return;
    }
    const targetStage = Math.min(save.maxStage, Math.max(1, stage));
    // v2.5.3 已在该关且怪还活着：不重随怪物（防点切关刷黄金怪/词缀）
    if (targetStage === save.stage && b.monster.hp > 0 && b.respawnT <= 0) {
      setEnhSlot(null);
      setEnhMsg(`已在第 ${save.stage} 关，继续战斗吧（切关不会刷新当前怪物）`);
      setEnhKind("warn");
      bump();
      return;
    }
    save.stage = targetStage;
    save.progress = 0;
    // 手动切关不重随黄金怪（反复 ‹/› 刷 3% 黄金怪是 exploit）；
    // 中毒不因切关解除（防切关逃毒）
    b.monster = monsterFor(save.stage, 0, Math.random, save.realm, { reinc: save.reinc ?? 0, noGolden: true });
    b.respawnT = 0; b.stunT = 0; resetRampage(b); b.enrageAnnounced = false;
    b.heroT = 0.4; b.monT = 0.9;
    persist();
    bump();
    setTimeout(() => maybeStoryRef.current(), 50);
  };

  // v2.4.9 锁关开关（舞台整行常显）：低于最高关点它=关闭锁关一键回
  // 最高关；最高关点它=锁/解锁当前关（刷满进度不推进/恢复推进）
  const toggleStageLock = () => {
    if (b.mons || b.dungeonIdx >= 0 || b.demonLayer >= 1) {
      if (b.demonLayer >= 1) {
        setEnhSlot(null);
        setEnhMsg(`👹 无尽魔域第 ${b.demonLayer} 层冲层中，锁关开关暂不可用；撤退结束冲层后再操作`);
        setEnhKind("warn");
        bump();
      }
      return;
    }
    if (save.stage < save.maxStage) {
      save.stageLock = false;
      gotoStage(save.maxStage);
      addLog(b, `🔓 已关闭锁关：回到${save.realm === 2 ? "天界" : ""}最高第 ${save.maxStage} 关，刷满进度自动进下一关`);
      bump();
      return;
    }
    save.stageLock = !save.stageLock;
    addLog(b, save.stageLock
      ? `🔒 已锁关：停在第 ${save.stage} 关刷怪，刷满进度也不推进；再点「关闭锁关」恢复自动推进`
      : `🔓 已关闭锁关：第 ${save.stage} 关刷满进度自动进下一关`);
    persist();
    bump();
  };

  const equipItem = (item: Item, fromBag: boolean) => {
    const old = save.gear[item.slot];
    save.gear[item.slot] = item;
    if (fromBag) save.bag = save.bag.filter((i) => i.id !== item.id);
    const roomNote = old ? makeBagRoom(save) : "";
    if (old) save.bag = [old, ...save.bag];
    b.heroHp = Math.min(b.heroHp, totalStats(save).hp);
    setEnhSlot(null);
    setBagPick(null);
    const equipMsg = `穿上 ${item.name}${item.enh ? ` +${item.enh}` : ""}${roomNote}。去装备页点它可看详情、强化预览与洗练`;
    setEnhMsg(equipMsg);
    setPanelMsg(equipMsg);
    setEnhKind("ok");
    persist(true);
    bump();
  };

  // 装备锁定（v2.0.16）：手动锁定防卖/分解/自动出售/一键处理/满包腾位；
  // v2.4.8 神器取消恒锁定，与普通装备一样可锁定/解锁（解锁后可手动
  // 卖/分解，自动处理仍永不碰神器）。锁定不妨碍穿戴、强化与洗练。
  const toggleItemLock = (item: Item) => {
    item.locked = !item.locked;
    setConfirmBag(null);
    setConfirmSellWorse(false);
    setConfirmDupArt(null);
    const msg = item.locked
      ? `🔒 已锁定「${item.name}」：不可卖/分解/自动出售，一键分解与满包腾位也会跳过它`
      : `🔓 已解锁「${item.name}」：可以卖/分解了`;
    setPanelMsg(msg); setEnhMsg(msg); setEnhKind("ok");
    persist(true);
    bump();
  };

  const resolveLoot = (action: "equip" | "bag" | "sell" | "decompose") => {
    if (!pendingLoot) return;
    // v2.0.16 手动锁定：不可卖、不可分解，误点一律改放入背包（神器未锁定时可卖/分解）
    if (isItemLocked(pendingLoot) && (action === "sell" || action === "decompose")) {
      makeBagRoom(save); save.bag = [pendingLoot, ...save.bag];
      addLog(b, `🔒 「${pendingLoot.name}」已锁定不可卖/分解，已放入背包`);
      setPendingLoot(null); persist(true); bump(); return;
    }
    if (action === "equip") equipItem(pendingLoot, false);
    else if (action === "bag") { makeBagRoom(save); save.bag = [pendingLoot, ...save.bag]; }
    else if (action === "sell") {
      save.gold += sellPrice(pendingLoot, save);
      addLog(b, `卖掉${pendingLoot.name}，金币+${fmtNum(sellPrice(pendingLoot, save))}`);
      playSound("coin", save.sound);
    } else {
      const stones = decomposeStones(pendingLoot);
      save.stones += stones;
      save.counters.decomposed++;
      dailyProg(save, "decompose");
      addLog(b, `分解${pendingLoot.name}，强化石+${fmtNum(stones)}`);
    }
    setPendingLoot(null);
    persist(true);
    bump();
    setTimeout(() => maybeStoryRef.current(), 50);
  };

  const enhance = (item: Item) => {
    if (item.enh >= ENH_CAP) return;
    if (save.pendingReroll?.itemId === item.id) {
      setEnhMsg("这件装备有洗练待确认：先选「保留新词条」或「还原旧词条」，再强化");
      setEnhKind("warn");
      bump();
      return;
    }
    const goldCost = enhanceGoldCost(item);
    const stoneCost = enhanceStoneCost(item);
    const xianliCost = enhanceXianliCost(item); // v2.2.0 +16起耗仙力（天界产出）
    if (save.gold < goldCost || save.stones < stoneCost || (save.ng?.xianli ?? 0) < xianliCost) {
      setEnhMsg(xianliCost > 0 && (save.ng?.xianli ?? 0) < xianliCost
        ? `仙力不足：强化到 +${item.enh + 1} 需仙力 ${xianliCost}（现有 ${fmtNum(save.ng?.xianli ?? 0)}）。仙力来自二周目瑶池仙宫天界胜利（龙宫面板神龟存档点上天），花掉会减少回下界反哺加成`
        : "材料不足，强化未进行");
      setEnhKind("warn");
      bump();
      return;
    }
    save.gold -= goldCost;
    save.stones -= stoneCost;
    if (xianliCost > 0) save.ng.xianli -= xianliCost;
    dailyProg(save, "enhance");
    // 结果只留在装备下方提示框（和下一级材料一起），不再写战斗日志
    if (Math.random() < enhanceRate(item)) {
      item.enh++;
      save.counters.enhanceOk++;
      setEnhMsg(`✨ ${item.name} 强化到 +${item.enh}！`);
      setEnhKind("ok");
      playSound("enhanceOk", save.sound);
    } else {
      setEnhMsg("强化失败，材料已消耗（装备完好）");
      setEnhKind("warn");
      playSound("enhanceFail", save.sound);
    }
    persist(true);
    bump();
  };

  const decomposeBagItem = (item: Item) => {
    if (isItemLocked(item)) { setPanelMsg(`🔒 「${item.name}」已锁定，不可分解（也不可卖），先解锁再处理`); bump(); return; }
    const stones = decomposeStones(item);
    save.stones += stones;
    save.counters.decomposed++;
    dailyProg(save, "decompose");
    save.bag = save.bag.filter((i) => i.id !== item.id);
    setEnhSlot(null);
    const msg = `分解 ${item.name}，强化石 +${fmtNum(stones)}（现有 ${fmtNum(save.stones)}）`;
    setEnhMsg(msg); setPanelMsg(msg);
    setEnhKind("ok");
    persist(true);
    bump();
  };

  const decomposeLow = () => {
    // 洗练待确认/锁定/神器不参与一键分解（v2.0.16），免得候选词条或锁住的装备一起没了
    const targets = save.bag.filter((i) => i.rarity <= 1 && !isAutoProtected(i) && save.pendingReroll?.itemId !== i.id);
    if (!targets.length) {
      setEnhSlot(null);
      setEnhMsg("背包里没有未锁定的普通/优秀装备可分解");
      setEnhKind("warn");
      bump();
      return;
    }
    const stones = targets.reduce((sum, i) => sum + decomposeStones(i), 0);
    save.stones += stones;
    save.counters.decomposed += targets.length;
    dailyProg(save, "decompose", targets.length);
    const targetIds = new Set(targets.map((i) => i.id));
    save.bag = save.bag.filter((i) => !targetIds.has(i.id));
    setEnhSlot(null);
    setEnhMsg(`一键分解 ${targets.length} 件装备，强化石 +${fmtNum(stones)}（现有 ${fmtNum(save.stones)}）`);
    setEnhKind("ok");
    persist(true);
    bump();
  };

  // 一键卖掉背包里不如身上的（v2.0.16）：战力<=已穿同部位的全部卖掉，
  // 锁定/神器/洗练待确认跳过；两步确认防误点（传说也可能在内）
  const sellWorseBag = () => {
    const targets = save.bag.filter((i) =>
      !isAutoProtected(i) && save.pendingReroll?.itemId !== i.id &&
      gearScore(i) <= gearScore(save.gear[i.slot]));
    if (!targets.length) {
      setConfirmSellWorse(false);
      setPanelMsg("背包里没有不如身上的未锁定装备可卖（比身上好的、锁定/神器都保留）");
      bump();
      return;
    }
    const gold = targets.reduce((sum, i) => sum + sellPrice(i, save), 0);
    if (!confirmSellWorse) {
      setConfirmSellWorse(true);
      setPanelMsg(`⚠️ 将卖掉背包里 ${targets.length} 件不如身上的装备（金币+${fmtNum(gold)}，锁定/神器/比身上好的保留），再点一次「确认卖不如身上的」执行`);
      bump();
      return;
    }
    const targetIds = new Set(targets.map((i) => i.id));
    save.bag = save.bag.filter((i) => !targetIds.has(i.id));
    save.gold += gold;
    save.counters.goldEarned += gold;
    setConfirmSellWorse(false);
    setBagPick(null);
    const msg = `🪙 已卖掉 ${targets.length} 件不如身上的装备，金币+${fmtNum(gold)}（锁定/神器/比身上好的已保留）`;
    setPanelMsg(msg); setEnhMsg(msg); setEnhKind("ok");
    addLog(b, msg);
    playSound("coin", save.sound);
    persist(true);
    bump();
  };

  // 一键清理重复神器（v2.4.8）：专武反复掉落（如 38 件龙王戟）堵满背包——
  // 每种神器保留穿戴中/最强一件（锁定件算保留），其余一键卖或分解；
  // 两步确认，确认文案明示件数与收益，执行后背包立刻腾空。
  const cleanDuplicateArtifacts = (action: "sell" | "decompose") => {
    const targets = duplicateArtifacts(save);
    if (!targets.length) {
      setConfirmDupArt(null);
      setPanelMsg("背包里没有重复神器可清理（每种神器只剩保留的一件，锁定的不清理）");
      bump();
      return;
    }
    const gold = targets.reduce((sum, i) => sum + sellPrice(i, save), 0);
    const stones = targets.reduce((sum, i) => sum + decomposeStones(i), 0);
    if (confirmDupArt !== action) {
      setConfirmDupArt(action);
      setPanelMsg(action === "sell"
        ? `⚠️ 将卖掉 ${targets.length} 件重复神器（金币+${fmtNum(gold)}，每种保留穿戴中/最强一件，锁定跳过），再点一次「确认卖重复神器」执行`
        : `⚠️ 将分解 ${targets.length} 件重复神器（强化石+${fmtNum(stones)}，每种保留穿戴中/最强一件，锁定跳过），再点一次「确认分解重复神器」执行`);
      bump();
      return;
    }
    const targetIds = new Set(targets.map((i) => i.id));
    save.bag = save.bag.filter((i) => !targetIds.has(i.id));
    let msg: string;
    if (action === "sell") {
      save.gold += gold;
      save.counters.goldEarned += gold;
      msg = `🪙 已卖掉 ${targets.length} 件重复神器，金币+${fmtNum(gold)}（背包 ${save.bag.length}/${BAG_CAP}）`;
      playSound("coin", save.sound);
    } else {
      save.stones += stones;
      save.counters.decomposed += targets.length;
      dailyProg(save, "decompose", targets.length);
      msg = `💎 已分解 ${targets.length} 件重复神器，强化石+${fmtNum(stones)}（背包 ${save.bag.length}/${BAG_CAP}）`;
    }
    setConfirmDupArt(null);
    setBagPick(null);
    setPanelMsg(msg); setEnhMsg(msg); setEnhKind("ok");
    addLog(b, msg);
    persist(true);
    bump();
  };

  // 一键穿戴最强：每部位换上背包里战力最高的（旧装备回背包）
  const equipBest = () => {
    // 神器特效不计入战力：一键穿戴按「神器优先」比较，
    // 不会把已穿神器换下，背包神器也会优先穿上。
    // v2.5.2 元组比较（神器标记, 战力）：此前神器权重固定 +100 万，
    // 后期装备战力远超百万，普通装会把已穿神器换下
    const better = (a: Item | null, bItem: Item | null) => {
      if (!a) return false;
      if (!bItem) return true;
      const artA = a.artifact ? 1 : 0;
      const artB = bItem.artifact ? 1 : 0;
      return artA !== artB ? artA > artB : gearScore(a) > gearScore(bItem);
    };
    let changed = 0;
    for (const slot of SLOT_KEYS) {
      let best = save.gear[slot];
      for (const item of save.bag) {
        if (item.slot === slot && better(item, best)) best = item;
      }
      const chosen = best;
      const old = save.gear[slot];
      if (chosen && chosen !== old) {
        save.bag = save.bag.filter((i) => i.id !== chosen.id);
        if (old) save.bag = [old, ...save.bag];
        save.gear[slot] = chosen;
        changed++;
      }
    }
    b.heroHp = Math.min(b.heroHp, totalStats(save).hp);
    setEnhSlot(null);
    const msg = changed ? `⚔️ 已换上 ${changed} 件更强装备` : "当前已是最强搭配，背包里没有更好的";
    setPanelMsg(msg);
    setEnhMsg(msg);
    setEnhKind(changed ? "ok" : "warn");
    if (changed) playSound("loot", save.sound);
    persist(true);
    bump();
  };

  const choosePet = (petId: string) => {
    // v2.6.0 远征中的伙伴不能出战（陪打与远征二选一），先领取/召回
    const onExp = expeditionOf(save, petId);
    if (onExp) {
      const def = PETS.find((x) => x.id === petId);
      setPanelMsg(`🧭 ${def?.name} 正在「${EXPEDITION_ZONES[onExp.zone]?.name}」远征中，领取奖励或召回后才能出战`);
      bump();
      return;
    }
    save.pet.id = petId;
    const pet = PETS.find((x) => x.id === petId);
    // v1.8.8 小队战中换伙伴：按新伙伴等级重算生命池并保留剩余比例（已倒下则本波仍倒下）
    if (b.mons && pet) {
      const ratio = b.petMax > 0 ? Math.max(0, b.petHp) / b.petMax : 1;
      const lv = Math.max(1, save.pet.lv[petId] ?? 1);
      b.petMax = Math.round(totalStats(save).hp * 0.5 + lv * 200);
      b.petHp = Math.round(b.petMax * ratio);
    }
    if (!b.mons && pet) { // 普通关换伙伴：生命池按新伙伴重算并回满
      const lv = Math.max(1, save.pet.lv[petId] ?? 1);
      b.petMax = Math.round(totalStats(save).hp * 0.5 + lv * 200);
      b.petHp = b.petMax;
      b.tauntT = 0;
    }
    // v2.5.3 换伙伴不缩短专属技能冷却（此前压到 3 秒，多只超进化
    // 伙伴轮换出战可近似每 3 秒放一个专属技能）
    setPanelMsg(`🐾 ${pet && (save.pet.evo?.[petId] ?? 0) > 0 ? `${pet.evoName}（超进化）` : pet?.name} 出战！被动：${pet?.desc}${pet && (save.pet.evo?.[petId] ?? 0) > 0 ? `；专属技能【${pet.evoSkill.name}】${pet.evoSkill.desc}` : ""}${b.mons && b.petHp <= 0 ? "（本波伙伴已倒下，下一波恢复陪打）" : ""}`);
    // 陪打计时同样不因换伙伴缩短（防轮换刷陪打频率）
    persist(true);
    bump();
  };
  const upgradePet = (petId: string) => {
    const pet = PETS.find((x) => x.id === petId);
    if (!pet) return;
    const lv = Math.max(1, save.pet.lv[petId] ?? 1);
    const star = Math.max(1, save.pet.star?.[petId] ?? 1);
    const evo = (save.pet.evo?.[petId] ?? 0) > 0 ? 1 : 0;
    if (lv >= petMaxLv(star, evo)) return;
    const cost = petUpgradeCost(lv);
    if (save.pearls < cost.pearls || save.gold < cost.gold) {
      setPanelMsg(`材料不足：升级${pet.name}需 ${cost.pearls} 珍珠 + ${fmtNum(cost.gold)} 金币（现有 ${fmtNum(save.pearls)} 珍珠 / ${fmtNum(save.gold)} 金币）。珍珠来自 Boss、黄金怪与每日悬赏`);
      bump();
      return;
    }
    save.pearls -= cost.pearls;
    save.gold -= cost.gold;
    save.pet.lv[petId] = lv + 1;
    setPanelMsg(lv + 1 === PET_AWAKEN_LV
      ? `✨ ${pet.name} 觉醒了！Lv${lv + 1} 被动与陪打伤害 ×1.5，舞台上体型变大金光闪闪`
      : lv + 1 >= 100
        ? `🌟 ${pet.evoName} 升到 Lv100 满级！超进化伙伴毕业，专属技能【${pet.evoSkill.name}】${pet.evoSkill.desc}`
        : `🐾 ${evo ? pet.evoName : pet.name} 升到 Lv${lv + 1}！陪打伤害与被动同步提升${lv + 1 > 60 ? "（60级后被动/陪打半效成长）" : ""}`);
    playSound("enhanceOk", save.sound);
    persist(true);
    bump();
  };
  const starPet = (petId: string) => {
    const pet = PETS.find((x) => x.id === petId);
    if (!pet) return;
    const star = Math.max(1, save.pet.star?.[petId] ?? 1);
    const lv = Math.max(1, save.pet.lv[petId] ?? 1);
    if (star >= PET_MAX_STAR || lv < petMaxLv(star)) return;
    const cost = petStarCost(star);
    if (save.pearls < cost.pearls || save.petShards < cost.shards) {
      setPanelMsg(`升星材料不足：${pet.name}升${star + 1}星需 ${cost.pearls} 珍珠 + ${cost.shards} 伙伴碎片（现有 ${fmtNum(save.pearls)} 珍珠 / ${fmtNum(save.petShards)} 碎片）。伙伴碎片来源：每日悬赏每个+2、Boss 50% 掉 1、黄金怪必掉 1、龙宫通关+3、裂缝通关+2`);
      bump();
      return;
    }
    save.pearls -= cost.pearls;
    save.petShards -= cost.shards;
    if (!save.pet.star) save.pet.star = {};
    save.pet.star[petId] = star + 1;
    setPanelMsg(`⭐ ${pet.name} 升到 ${star + 1} 星！等级上限 ${petMaxLv(star + 1)}，被动与陪打伤害再 +20%${star + 1 >= PET_MAX_STAR ? `。升满 Lv60 后可超进化为「${pet.evoName}」，解锁100级+专属技能【${pet.evoSkill.name}】` : ""}`);
    addLog(b, `⭐ 伙伴${pet.name}升到 ${star + 1} 星！等级上限 ${petMaxLv(star + 1)}`);
    playSound("levelup", save.sound);
    persist(true);
    bump();
  };
  // v2.2.0 宠物超进化：5星Lv60满级后，花珍珠+伙伴碎片进化，解锁100级+
  // 专属技能+新立绘，被动/陪打再×1.3
  const evoPet = (petId: string) => {
    const pet = PETS.find((x) => x.id === petId);
    if (!pet) return;
    const star = Math.max(1, save.pet.star?.[petId] ?? 1);
    const lv = Math.max(1, save.pet.lv[petId] ?? 1);
    if ((save.pet.evo?.[petId] ?? 0) > 0) return;
    if (star < PET_MAX_STAR || lv < petMaxLv(star)) {
      setPanelMsg(`超进化条件：${pet.name}需 5 星且 Lv60 满级（当前 ${star} 星 Lv${lv}）。满级升星、升星后继续升级到 60 再来`);
      bump();
      return;
    }
    if (save.pearls < PET_EVO_COST.pearls || save.petShards < PET_EVO_COST.shards) {
      setPanelMsg(`超进化材料不足：${pet.name}→${pet.evoName} 需 ${PET_EVO_COST.pearls} 珍珠 + ${PET_EVO_COST.shards} 伙伴碎片（现有 ${fmtNum(save.pearls)} 珍珠 / ${fmtNum(save.petShards)} 碎片）。伙伴碎片来源：每日悬赏每个+2、Boss 50% 掉 1、黄金怪必掉 1、龙宫通关+3、裂缝通关+2、魔域魔王层里程碑`);
      bump();
      return;
    }
    save.pearls -= PET_EVO_COST.pearls;
    save.petShards -= PET_EVO_COST.shards;
    if (!save.pet.evo) save.pet.evo = {};
    save.pet.evo[petId] = 1;
    if (save.pet.id === petId) b.petSkillCd = 1; // 出战中进化：专属技能马上放一次
    b.banner = `🌟 ${pet.name} 超进化！`;
    b.bannerUntil = Date.now() + 2600;
    setPanelMsg(`🌟 ${pet.name} 超进化为「${pet.evoName}」！等级上限解锁 100 级，被动与陪打伤害再 ×1.3，专属技能【${pet.evoSkill.name}】${pet.evoSkill.desc}。继续用珍珠升级到 100 级（60级后被动/陪打半效成长）`);
    addLog(b, `🌟 伙伴${pet.name}超进化为「${pet.evoName}」！解锁100级+专属技能【${pet.evoSkill.name}】`);
    playSound("levelup", save.sound);
    persist(true);
    bump();
  };
  const buySkin = (skinId: string) => {
    const skin = SKINS.find((x) => x.id === skinId);
    if (!skin || save.skins[skinId] || !skinUnlocked(save, skin)) return;
    if ((save.silk || 0) < skin.cost || (save.tide || 0) < (skin.costTide ?? 0)) {
      setPanelMsg(`材料不足：兑换「${skin.name}」需 ${skin.cost} 霓裳碎片${skin.costTide ? ` + ${skin.costTide} 归墟潮晶` : ""}，现有霓裳 ${fmtNum(save.silk || 0)} / 潮晶 ${fmtNum(save.tide || 0)}。霓裳碎片来自龙宫通关+5、裂缝通关+4；潮晶来自杀归墟异兽（六海域/龙宫/深渊/魔域）、龙宫通关+6、裂缝+5`);
      bump();
      return;
    }
    save.silk -= skin.cost;
    save.tide = (save.tide || 0) - (skin.costTide ?? 0);
    save.skins[skinId] = 1;
    save.skin = skinId;
    setPanelMsg(`👗 兑换并穿戴皮肤「${skin.name}」！收集 ${skinCount(save)}/${SKINS.length}，攻击/生命+${skinCount(save)}%，穿戴加成：${skin.modDesc}`);
    addLog(b, `👗 兑换皮肤「${skin.name}」并穿戴！收集加成攻击/生命+${skinCount(save)}%`);
    playSound("levelup", save.sound);
    persist(true);
    bump();
  };
  const wearSkin = (skinId: string | null) => {
    if (skinId && !save.skins[skinId]) return;
    save.skin = skinId;
    const skin = SKINS.find((x) => x.id === skinId);
    setPanelMsg(skin ? `👗 换上「${skin.name}」：${skin.modDesc}` : "👗 已卸下皮肤，恢复默认立绘");
    if (skin) addLog(b, `👗 换上皮肤「${skin.name}」`);
    persist(true);
    bump();
  };
  const claimQuest = (questId: string) => {
    const today = localDateStr();
    const quest = dailyQuestsFor(save, today).find((q) => q.id === questId);
    if (!quest) return;
    const r = claimDaily(save, quest, today);
    if (r) {
      setPanelMsg(`📜 悬赏【${quest.name}】完成：珍珠+${r.pearls} 金币+${fmtNum(r.gold)} 强化石+${fmtNum(r.stones)} 伙伴碎片+${r.petShards}（现有 ${fmtNum(save.petShards)}）${r.tide ? ` 潮晶+${r.tide}（现有 ${fmtNum(save.tide)}）` : ""}`);
      addLog(b, `悬赏【${quest.name}】奖励珍珠+${r.pearls} 金币+${fmtNum(r.gold)} 强化石+${fmtNum(r.stones)} 伙伴碎片+${r.petShards}${r.tide ? ` 潮晶+${r.tide}` : ""}`);
      playSound("loot", save.sound);
    }
    persist(true);
    bump();
  };

  const claimWeeklyQuest = (questId: string) => {
    const week = localWeekStr();
    const quest = weeklyQuestsFor(save, week).find((q) => q.id === questId);
    if (!quest) return;
    const r = claimWeekly(save, quest, week);
    if (r) {
      setPanelMsg(`🗓️ 每周悬赏【${quest.name}】完成：珍珠+${r.pearls}（现有 ${fmtNum(save.pearls)}）金币+${fmtNum(r.gold)} 强化石+${fmtNum(r.stones)} 伙伴碎片+${r.petShards}${r.tide ? ` 🌊潮晶+${r.tide}（现有 ${fmtNum(save.tide)}）` : ""}${r.silk ? ` 👗霓裳碎片+${r.silk}（现有 ${fmtNum(save.silk)}）` : ""}`);
      addLog(b, `每周悬赏【${quest.name}】奖励珍珠+${r.pearls} 金币+${fmtNum(r.gold)} 强化石+${fmtNum(r.stones)} 伙伴碎片+${r.petShards}${r.tide ? ` 潮晶+${r.tide}` : ""}${r.silk ? ` 霓裳碎片+${r.silk}` : ""}`);
      playSound("loot", save.sound);
    }
    persist(true);
    bump();
  };

  // 二转重置（v2.3.0）：30 珍珠、双击确认，重置后在天赋面板重选分支
  const doResetJob2 = () => {
    const oldName = job2Of(save)?.name;
    if (!resetJob2(save)) {
      setConfirmJob2Reset(false);
      setPanelMsg(`珍珠不足：重置二次转职需 ${JOB2_RESET_PEARLS} 珍珠，现有 ${fmtNum(save.pearls)}。珍珠来源：悬赏/龙宫/裂缝/魔域/签到`);
      bump();
      return;
    }
    setConfirmJob2Reset(false);
    b.heroHp = Math.min(b.heroHp, totalStats(save).hp);
    addLog(b, `重置二次转职【${oldName}】（珍珠-${JOB2_RESET_PEARLS}）`);
    setPanelMsg(`🐉 已重置二次转职【${oldName}】（珍珠-${JOB2_RESET_PEARLS}，现有 ${fmtNum(save.pearls)}），在下方二选一重新选择分支（点一次选中、再点一次确认）`);
    playSound("levelup", save.sound);
    persist(true);
    bump();
  };

  // 精通投入（v2.3.0）：天赋全满后的溢出点一键全投入
  const doInvestMastery = () => {
    const used = investMastery(save, masteryAvailable(save));
    if (used > 0) {
      b.heroHp = Math.min(b.heroHp, totalStats(save).hp);
      addLog(b, `精通 +${used} 层（现 ${save.mastery} 层，攻/血/防+${(save.mastery * MASTERY_PCT_PER_POINT).toFixed(1)}%）`);
      setPanelMsg(`✨ 精通投入 ${used} 点，现 ${save.mastery} 层：攻击/生命/防御+${(save.mastery * MASTERY_PCT_PER_POINT).toFixed(1)}%、技能伤害+${(save.mastery * 0.25).toFixed(2)}%。之后每升一级溢出点继续投入精通`);
      playSound("levelup", save.sound);
    }
    persist(true);
    bump();
  };

  const claimSigninReward = () => {
    const r = claimSignin(save, localDateStr(), localYesterdayStr());
    if (r) {
      setPanelMsg(`📅 签到第 ${r.day} 天（连签 ${r.streak} 天）：珍珠+${r.pearls} 强化石+${fmtNum(r.stones)} 金币+${fmtNum(r.gold)}`);
      addLog(b, `签到第 ${r.day} 天：珍珠+${r.pearls} 强化石+${fmtNum(r.stones)} 金币+${fmtNum(r.gold)}`);
      playSound("loot", save.sound);
    }
    persist(true);
    bump();
  };

  // v2.5.4 跨年活动领取：目标/登录礼各每日一次（game.ts claimed 守卫防连点）
  const claimFestivalGoalReward = (goalId: string) => {
    const goal = FESTIVAL_GOALS.find((g) => g.id === goalId);
    const r = claimFestivalGoal(save, goalId, localDateStr());
    if (r && goal) {
      const fullNote = r.fullDay
        ? `🎆 今日 3 个迎新目标全部完成！${(save.festival?.fullDays ?? 0) <= 1 ? "纪念成就【跨海迎新】已解锁，去成就页领取" : `已全勤 ${save.festival?.fullDays} 天`}`
        : "";
      setPanelMsg(`🎆 迎新目标【${goal.name}】完成：珍珠+${r.pearls}（现有 ${fmtNum(save.pearls)}）金币+${fmtNum(r.gold)} 强化石+${fmtNum(r.stones)} 伙伴碎片+${r.petShards}（现有 ${fmtNum(save.petShards)}）${fullNote ? ` ${fullNote}` : ""}`);
      addLog(b, `跨海迎新【${goal.name}】奖励珍珠+${r.pearls} 金币+${fmtNum(r.gold)} 强化石+${fmtNum(r.stones)} 伙伴碎片+${r.petShards}${r.fullDay ? "，今日迎新目标全完成🎆" : ""}`);
      playSound("loot", save.sound);
    }
    persist(true);
    bump();
  };
  const claimFestivalLoginReward = () => {
    const r = claimFestivalLogin(save, localDateStr());
    if (r) {
      setPanelMsg(`🧧 跨海迎新登录礼：珍珠+${r.pearls}（现有 ${fmtNum(save.pearls)}）伙伴碎片+${r.petShards}（现有 ${fmtNum(save.petShards)}）🧹龙宫扫荡券+${r.sweep}（现有 ${fmtNum(save.sweepTickets ?? 0)} 张，龙宫面板扫荡），活动期间每天可领一次`);
      addLog(b, `跨海迎新登录礼：珍珠+${r.pearls} 伙伴碎片+${r.petShards} 扫荡券+${r.sweep}`);
      playSound("loot", save.sound);
    }
    persist(true);
    bump();
  };
  // v2.7.0 资料片礼包（只领一次）+龙宫闹春里程碑领取
  const claimFestivalGiftReward = () => {
    const r = claimFestivalGift(save, localDateStr());
    if (r) {
      setPanelMsg(`🎁 资料片《跨海迎新》礼包：🧹龙宫扫荡券+${r.sweep}（现有 ${fmtNum(save.sweepTickets ?? 0)} 张）珍珠+${r.pearls}（现有 ${fmtNum(save.pearls)}）伙伴碎片+${r.petShards}（现有 ${fmtNum(save.petShards)}）。手动通关过龙宫就能在龙宫面板用扫荡券一键领整套通关奖励`);
      addLog(b, `资料片礼包：扫荡券+${r.sweep} 珍珠+${r.pearls} 伙伴碎片+${r.petShards}`);
      playSound("levelup", save.sound);
    }
    persist(true);
    bump();
  };
  const claimFestivalMilestoneReward = (milestoneId: string) => {
    const m = FESTIVAL_MILESTONES.find((x) => x.id === milestoneId);
    const r = claimFestivalMilestone(save, milestoneId, localDateStr());
    if (r && m) {
      setPanelMsg(`🐉 龙宫闹春里程碑【活动期间通关龙宫 ${m.need} 次】达成：珍珠+${r.pearls}（现有 ${fmtNum(save.pearls)}）🧹扫荡券+${r.sweep}（现有 ${fmtNum(save.sweepTickets ?? 0)} 张）${r.tide ? ` 🌊潮晶+${r.tide}（现有 ${fmtNum(save.tide)}）` : ""}${r.silk ? ` 👗霓裳碎片+${r.silk}（现有 ${fmtNum(save.silk)}）` : ""}`);
      addLog(b, `龙宫闹春里程碑${m.need}次：珍珠+${r.pearls} 扫荡券+${r.sweep}${r.tide ? ` 潮晶+${r.tide}` : ""}${r.silk ? ` 霓裳+${r.silk}` : ""}`);
      playSound("levelup", save.sound);
    }
    persist(true);
    bump();
  };
  // 活动横幅入口：切到悬赏页并滚动定位活动区（入口不藏、点开直达）
  const openFestival = () => {
    setTab("daily");
    setPanelMsg("");
    setTimeout(() => festivalRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };
  // —— v2.6.0《潮汐远征》：伙伴远征/装备熔炼/快速巡海 ——
  const expeditionRewardText = (r: ExpeditionReward) => [
    r.gold ? `🪙+${fmtNum(r.gold)}` : "", r.exp ? `经验+${fmtNum(r.exp)}` : "",
    r.pearls ? `珍珠+${r.pearls}` : "", r.stones ? `💎强化石+${fmtNum(r.stones)}` : "",
    r.petShards ? `🐾伙伴碎片+${r.petShards}` : "", r.tide ? `🌊潮晶+${r.tide}` : "",
    r.silk ? `👗霓裳碎片+${r.silk}` : "",
  ].filter(Boolean).join(" ") || "少量金币";
  const dispatchExpedition = (petId: string) => {
    const def = PETS.find((p) => p.id === petId);
    const exp = startExpedition(save, petId, expZone, expHours, Date.now());
    if (!exp || !def) {
      setPanelMsg(`🧭 派遣失败：远征队已满（${expeditionSlots(save)} 队）或伙伴/海域未解锁，先领取已完成的远征`);
      bump();
      return;
    }
    const preview = expeditionReward(save, exp.zone, exp.hours, exp.mult);
    setPanelMsg(`🧭 ${def.name} 出发远征「${EXPEDITION_ZONES[exp.zone]?.name}」${exp.hours} 小时（伙伴倍率×${exp.mult.toFixed(2)}），预计 ${expeditionRewardText(preview)}。离线也照常走表，回来点领取`);
    addLog(b, `🧭 伙伴${def.name}远征「${EXPEDITION_ZONES[exp.zone]?.name}」${exp.hours}小时`);
    playSound("loot", save.sound);
    persist(true);
    bump();
  };
  const claimExpeditionReward = (petId: string) => {
    const def = PETS.find((p) => p.id === petId);
    const exp = expeditionOf(save, petId);
    const r = claimExpedition(save, petId, Date.now());
    if (!r || !def || !exp) { bump(); return; }
    setConfirmRecall(null);
    setPanelMsg(`🎁 ${def.name} 远征「${EXPEDITION_ZONES[exp.zone]?.name}」归来：${expeditionRewardText(r)}${r.ups ? `，升到 Lv.${save.lv}` : ""}。可以再派它或换一只伙伴出发`);
    addLog(b, `🎁 伙伴${def.name}远征归来：${expeditionRewardText(r)}`);
    playSound("loot", save.sound);
    persist(true);
    bump();
  };
  const recallExpeditionPet = (petId: string) => {
    const def = PETS.find((p) => p.id === petId);
    if (confirmRecall !== petId) {
      setConfirmRecall(petId);
      setPanelMsg(`⚠️ 召回 ${def?.name} 将提前结束远征且没有奖励，再点一次「确认召回」执行；等它到点领取更划算`);
      bump();
      return;
    }
    setConfirmRecall(null);
    if (recallExpedition(save, petId)) {
      setPanelMsg(`🧭 已召回 ${def?.name}，本次远征无奖励。它现在可以出战或重新派遣`);
      addLog(b, `🧭 召回远征伙伴${def?.name}（无奖励）`);
    }
    persist(true);
    bump();
  };
  const doForge = (slot: SlotKey, rarity: number) => {
    const group = forgeGroups(save).find((g) => g.slot === slot && g.rarity === rarity);
    if (!group) { bump(); return; }
    if (save.gold < group.cost) {
      setPanelMsg(`🔥 熔炼金币不足：需 ${fmtNum(group.cost)} 金币（现有 ${fmtNum(save.gold)}）。熔炼 3 件${RARITIES[rarity]?.name}${SLOTS[slot].name}→1 件${RARITIES[rarity + 1]?.name}，打怪攒金币再来`);
      bump();
      return;
    }
    const consumed = group.items.slice(0, 3);
    const item = forgeGear(save, slot, rarity);
    if (!item) { bump(); return; }
    setPanelMsg(`🔥 熔炼成功：消耗战力最低 3 件${RARITIES[rarity]?.name}${SLOTS[slot].name}（${consumed.map((i) => i.name).join("、")}）+${fmtNum(group.cost)}金币，得到【${RARITIES[item.rarity]?.name}】${item.name} Lv${item.lv}（战力 ${fmtNum(gearScore(item))}，强化清零）。背包 ${save.bag.length}/${BAG_CAP}`);
    addLog(b, `🔥 熔炼得到【${RARITIES[item.rarity]?.name}】${item.name} Lv${item.lv}`);
    playSound("enhanceOk", save.sound);
    persist(true);
    bump();
  };
  const doForgeAll = () => {
    if (!confirmForgeAll) {
      setConfirmForgeAll(true);
      setPanelMsg("⚠️ 一键熔炼全部：将反复熔炼所有可熔炼分组（每组消耗战力最低 3 件同部位同品质，锁定/神器/传说不参与，产物可能继续参与下一轮），金币不够时自动停。再点一次「确认一键熔炼」执行");
      bump();
      return;
    }
    setConfirmForgeAll(false);
    let count = 0;
    let best: Item | null = null;
    for (let i = 0; i < 60; i++) {
      const group = forgeGroups(save).find((g) => save.gold >= g.cost);
      if (!group) break;
      const item = forgeGear(save, group.slot, group.rarity);
      if (!item) break;
      count++;
      if (!best || item.rarity > best.rarity || gearScore(item) > gearScore(best)) best = item;
    }
    setPanelMsg(count
      ? `🔥 一键熔炼完成 ${count} 次${best ? `，最好产物【${RARITIES[best.rarity]?.name}】${best.name} Lv${best.lv}（战力 ${fmtNum(gearScore(best))}）` : ""}。背包 ${save.bag.length}/${BAG_CAP}，去看看有没有能穿的`
      : "🔥 没有可熔炼的分组了（需要 3 件同部位同品质且金币足够，锁定/神器/传说不参与）");
    if (count) {
      addLog(b, `🔥 一键熔炼 ${count} 次`);
      playSound("enhanceOk", save.sound);
    }
    persist(true);
    bump();
  };
  const doPatrol = () => {
    const today = localDateStr();
    const cost = patrolCost(save, today);
    if (cost === null) {
      setPanelMsg(`⛵ 今日快速巡海已用满 ${PATROL.maxPerDay} 次，明天 0 点刷新（第 1 次免费）`);
      bump();
      return;
    }
    if (save.pearls < cost) {
      setPanelMsg(`⛵ 快速巡海珍珠不足：本次需 ${cost} 珍珠（现有 ${fmtNum(save.pearls)}）。珍珠来自 Boss、黄金怪、悬赏与伙伴远征「珊瑚采珠」`);
      bump();
      return;
    }
    const r = claimPatrol(save, today);
    if (!r) { bump(); return; }
    setPanelMsg(`⛵ 快速巡海完成（今日第 ${patrolUsedToday(save, today)}/${PATROL.maxPerDay} 次${r.cost ? `，珍珠-${r.cost}` : "，免费"}）：经验+${fmtNum(r.exp)} 🪙+${fmtNum(r.gold)} 💎强化石+${fmtNum(r.stones)} 🐾伙伴碎片+${r.petShards}${r.ups ? `，升到 Lv.${save.lv}` : ""}。按当前第 ${save.stage} 关结算，回最高关巡海收益更高`);
    addLog(b, `⛵ 快速巡海：经验+${fmtNum(r.exp)} 金币+${fmtNum(r.gold)} 强化石+${fmtNum(r.stones)}`);
    playSound("loot", save.sound);
    persist(true);
    bump();
  };
  // v2.5.4 公告关闭即标记已读（记版本号），同版本不再自动弹
  const closeNotice = () => {
    save.noticeSeen = VERSION;
    setNoticeOpen(false);
    persist(true);
    bump();
  };

  const chooseJob = (jobId: string) => {
    if (save.job && save.job !== jobId) {
      const cost = JOB_RESET_COST(save.lv);
      if (save.gold < cost) return;
      save.gold -= cost;
    }
    save.job = jobId;
    setJobOpen(false);
    setJobDismissed(false);
    b.heroHp = Math.min(b.heroHp, totalStats(save).hp);
    addLog(b, `转职为【${jobOf(save)?.name}】`);
    playSound("levelup", save.sound);
    persist(true);
    bump();
  };

  const enterRift = () => {
    setPendingRift(false);
    if (b.mons || b.dungeonIdx >= 0 || b.demonLayer >= 1) {
      addLog(b, "🌌 正在小队战中，裂缝消散了");
      bump(); return;
    }
    b.respawnT = 0; // 清待刷新计时，防进秘境后被普通怪刷新覆盖（v2.0.2）
    b.mons = riftSquad(save).map((m, i) => ({ m, timer: 0.7 + i * 0.35 }));
    b.focus = Math.max(0, b.mons.findIndex((x) => x.m.role === "healer"));
    b.monster = b.mons[b.focus]?.m ?? b.mons[0]!.m;
    const petNow = activePet(save);
    b.petMax = petNow ? Math.round(totalStats(save).hp * 0.5 + petNow.lv * 200) : 0;
    b.petHp = b.petMax;
    b.healTimer = 0; b.assassinWarned = false; b.enrageAnnounced = false; b.stunT = 0; resetRampage(b); b.respawnT = 0;
    b.heroT = 0.4; b.monT = 0.9;
    dailyProg(save, "rift");
    b.banner = "🌌 异次元海域！";
    b.bannerUntil = Date.now() + 2000;
    addLog(b, `🌌 进入异次元海域！${b.mons.length} 只数码怪兽围上来，集火 ${b.monster.name}（点怪可切换，死了掉一关！）`);
    setEnhSlot(null);
    setEnhMsg(`🌌 异次元秘境：${b.mons.length} 只数码怪兽（强度按第 ${riftStage(save)} 关，封顶 90 关，深渊冲层不会让裂缝更难）。通关珍珠+强化石大奖，死了掉一关；打不过点舞台右上角「🏳️ 撤退」回海面，不掉关！`);
    setEnhKind("warn");
    playSound("skill", save.sound);
    bump();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const enterDungeon = () => {
    const st = dungeonState(save, localDateStr());
    save.tickets = Math.max(0, Math.floor(save.tickets || 0));
    // v2.0.24 先校验、后改状态：无次数无券/未解锁/小队战中只提示不暂停——
    // 此前先清 respawnT 再 return，刚击杀待刷新的怪永不刷新，游戏假死像暂停
    const deny = (msg: string) => {
      addLog(b, msg); setPanelMsg(msg); setEnhMsg(msg); setEnhKind("warn"); bump();
    };
    if (b.dungeonIdx >= 0 || b.mons) {
      deny("🐉 正在小队战中，先打完这一场或点舞台右上角「🏳️ 撤退」回海面，再进龙宫"); return;
    }
    // v2.5.3 魔域层间刷新窗口（小队已清、下一层待刷新）同样拦截：
    // 此前可误入龙宫消耗次数/挑战券，结算后下一层魔物突然刷出
    if (b.demonLayer >= 1) {
      deny(`👹 无尽魔域第 ${b.demonLayer} 层冲层中，不能进龙宫；打不过点舞台右上角「🏳️ 撤退」结束冲层`); return;
    }
    if (effectiveMaxStage(save) < DUNGEON.unlockStage) {
      deny(`🐉 到达第 ${DUNGEON.unlockStage} 关解锁龙宫副本（当前最高 ${effectiveMaxStage(save)} 关），挑战券现有 ${fmtNum(save.tickets)} 张先攒着`); return;
    }
    if (st.left <= 0 && save.tickets <= 0) {
      deny("🎫 龙宫今日次数已用完且没有挑战券：普通怪 1.5%、异次元数码怪兽 15% 掉挑战券，刷到券点顶部按钮直接进"); return;
    }
    b.respawnT = 0; // 校验通过才清待刷新计时，防进龙宫后被普通怪刷新覆盖（v2.0.2）
    let usedTicket = false;
    if (st.left > 0) st.left--;
    else {
      save.tickets--;
      usedTicket = true;
      addLog(b, `🎫 使用挑战券进入龙宫（剩余 ${fmtNum(save.tickets)} 张）`);
    }
    b.dungeonIdx = 0;
    b.heroHp = totalStats(save).hp;
    b.poisonT = 0; b.stunT = 0; resetRampage(b); b.respawnT = 0; b.enrageAnnounced = false;
    const petNow = activePet(save);
    b.petMax = petNow ? Math.round(totalStats(save).hp * 0.5 + petNow.lv * 200) : 0;
    b.petHp = b.petMax;
    spawnWave(save, b, 0);
    b.heroT = 0.4; b.monT = 0.9;
    addLog(b, `🐉 进入龙宫副本！小队战：点怪切换集火，先杀奶妈/刺客，肉盾在场队友减伤50%。今日剩余 ${st.left} 次，挑战券 ${fmtNum(save.tickets)} 张`);
    setPanelMsg(usedTicket
      ? `🎫 使用挑战券进入龙宫（剩余 ${fmtNum(save.tickets)} 张）。小队战：点怪切换集火，战间回复 30%`
      : `🐉 龙宫小队战开始：每波 3 只配合，点怪切换集火（默认奶妈），战间回复 30%`);
    playSound("skill", save.sound);
    persist(true);
    bump();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // v2.7.0 龙宫扫荡：1 张扫荡券一键领整套通关奖励（可连扫 5 次），
  // 不耗每日次数/挑战券，计入通关数/悬赏/活动里程碑；装备按自动
  // 出售设置处理、其余入包（满包分解最差件腾位，神器永不自动卖）
  const doSweep = (times: number) => {
    const deny = (msg: string) => {
      addLog(b, msg); setPanelMsg(msg); setEnhMsg(msg); setEnhKind("warn"); bump();
    };
    if (b.dungeonIdx >= 0 || b.mons) {
      deny("🧹 正在小队战中，先打完这一场或点舞台右上角「🏳️ 撤退」回海面，再扫荡龙宫"); return;
    }
    if (b.demonLayer >= 1) {
      deny(`👹 无尽魔域第 ${b.demonLayer} 层冲层中，不能扫荡龙宫；打不过点舞台右上角「🏳️ 撤退」结束冲层`); return;
    }
    if (!sweepUnlocked(save)) {
      deny(`🧹 先手动通关龙宫 1 次解锁扫荡（当前已通关 ${fmtNum(save.dungeon.clears)} 次）：点「进入龙宫挑战」打过五波，之后就能用扫荡券一键领奖励`); return;
    }
    const n = Math.min(times, Math.max(0, Math.floor(save.sweepTickets || 0)));
    if (n <= 0) {
      deny(`🧹 没有扫荡券了：活动登录礼/资料片礼包/龙宫闹春里程碑、手动通关龙宫 25% 掉、裂缝通关 20% 掉，或在本面板 ${SWEEP.buyPearls} 珍珠购买`); return;
    }
    let pearls = 0, stones = 0, petShards = 0, silk = 0, tide = 0, gold = 0, exp = 0, ups = 0;
    let soldCount = 0, soldGold = 0, artifactShards = 0, roomNotes = "";
    const kept: Item[] = [];
    const artifacts: Item[] = [];
    for (let i = 0; i < n; i++) {
      const r = sweepDungeon(save);
      if (!r) break;
      dailyProg(save, "dungeon"); // 悬赏龙宫进度（日/周）与手动通关同口径
      festivalDungeonProg(save, localDateStr()); // 龙宫闹春里程碑
      pearls += r.pearls; stones += r.stones; petShards += r.petShards;
      silk += r.silk; tide += r.tide; gold += r.gold; exp += r.exp; ups += r.ups;
      artifactShards += r.artifactShards;
      for (const item of r.items) {
        if (item.rarity === 4) save.counters.legendFound++;
        if (shouldAutoSell(save, item)) {
          const price = sellPrice(item, save);
          save.gold += price;
          save.counters.goldEarned += price;
          soldCount++; soldGold += price;
        } else {
          roomNotes += makeBagRoom(save);
          save.bag = [item, ...save.bag];
          kept.push(item);
        }
      }
      if (r.artifact) {
        roomNotes += makeBagRoom(save);
        save.bag = [r.artifact, ...save.bag];
        artifacts.push(r.artifact);
      }
    }
    if (ups > 0) b.heroHp = totalStats(save).hp;
    b.banner = `🧹 龙宫扫荡×${n} 完成！`;
    b.bannerUntil = Date.now() + 2400;
    const best = kept.length
      ? kept.reduce((a, i) => (gearScore(i) > gearScore(a) ? i : a)) : null;
    const gearNote = kept.length
      ? `装备 ${kept.length} 件入包${best ? `（最好 ${RARITIES[best.rarity]?.name}·${best.name} Lv${best.lv} 战力${fmtNum(gearScore(best))}）` : ""}`
      : "装备全部自动出售";
    const msg = `🧹 龙宫扫荡×${n} 完成（扫荡券剩 ${fmtNum(save.sweepTickets ?? 0)} 张，累计通关 ${fmtNum(save.dungeon.clears)} 次）：珍珠+${pearls}（现有 ${fmtNum(save.pearls)}）💎强化石+${fmtNum(stones)} 🐾伙伴碎片+${petShards} 👗霓裳碎片+${silk} 🌊潮晶+${tide} 🪙+${fmtNum(gold)} 经验+${fmtNum(exp)}${ups ? `，升到 Lv.${save.lv}` : ""}；${gearNote}${soldCount ? `，自动出售 ${soldCount} 件🪙+${fmtNum(soldGold)}` : ""}${artifacts.length ? `；🔥专武「${artifacts.map((a) => a.name).join("、")}」掉落入包` : ""}${artifactShards ? `；专武碎片+${artifactShards}（现有 ${fmtNum(save.shards)}/10）` : ""}${roomNotes}`;
    setPanelMsg(msg);
    setEnhSlot(null);
    setEnhMsg(msg);
    setEnhKind("ok");
    addLog(b, `🧹 龙宫扫荡×${n}：珍珠+${pearls} 强化石+${fmtNum(stones)} 装备入包${kept.length}件${artifacts.length ? ` 专武「${artifacts.map((a) => a.name).join("、")}」` : ""}`);
    playSound("levelup", save.sound);
    persist(true);
    bump();
  };
  const buySweep = (count: number) => {
    const r = buySweepTickets(save, count);
    if (!r) {
      setPanelMsg(`🧹 珍珠不足：扫荡券 ${SWEEP.buyPearls} 珍珠/张，买 ${count} 张需 ${SWEEP.buyPearls * count} 珍珠（现有 ${fmtNum(save.pearls)}）。扫荡一次珍珠回 25，净耗珍珠换强化石/霓裳/潮晶/装备；珍珠来源：悬赏/龙宫/裂缝/魔域/签到/活动`);
      bump();
      return;
    }
    setPanelMsg(`🧹 购买扫荡券×${r.count}（珍珠-${r.cost}，现有珍珠 ${fmtNum(save.pearls)}，扫荡券共 ${fmtNum(save.sweepTickets ?? 0)} 张）`);
    addLog(b, `🧹 珍珠-${r.cost} 购买龙宫扫荡券×${r.count}（现有 ${fmtNum(save.sweepTickets ?? 0)} 张）`);
    playSound("coin", save.sound);
    persist(true);
    bump();
  };

  const enterTrial = () => {
    // v2.0.7 试炼进不去明示原因，不再静默无反应
    if (!save.cls) { setPanelMsg("先选择职业，才能参加定海神针试炼"); bump(); return; }
    if (save.needle.clues.length < 3 && !save.needle.done) {
      setPanelMsg(`定海神针线索 ${save.needle.clues.length}/3，还差 ${3 - save.needle.clues.length} 条：深海奇遇里救受伤小鲸、潮汐祭坛献祭、开沉船宝箱，参与即得线索，集齐 3 条再来试炼`);
      bump(); return;
    }
    if (b.mons || b.dungeonIdx >= 0 || b.demonLayer >= 1) {
      setPanelMsg(b.demonLayer >= 1
        ? `👹 无尽魔域第 ${b.demonLayer} 层冲层中，不能参加定海神针试炼；打不过点舞台右上角「🏳️ 撤退」结束冲层`
        : "正在小队战中（龙宫/裂缝/魔域/神龟），先打完这一场或点舞台右上角「🏳️ 撤退」回海面，再参加定海神针试炼");
      bump(); return;
    }
    b.respawnT = 0; // 清待刷新计时，防进试炼后被普通怪刷新覆盖（v2.0.2/v2.0.7）
    b.mons = needleTrialSquad(save).map((m, i) => ({ m, timer: 0.7 + i * 0.35 }));
    b.focus = Math.max(0, b.mons.findIndex((x) => x.m.role === "healer"));
    b.monster = b.mons[b.focus]?.m ?? b.mons[0]!.m;
    const petNow = activePet(save);
    b.petMax = petNow ? Math.round(totalStats(save).hp * 0.5 + petNow.lv * 200) : 0;
    b.petHp = b.petMax;
    b.heroHp = totalStats(save).hp;
    b.healTimer = 0; b.assassinWarned = false; b.enrageAnnounced = false; b.stunT = 0; resetRampage(b); b.respawnT = 0;
    b.heroT = 0.4; b.monT = 0.9;
    b.banner = "🐉 定海神针试炼！";
    b.bannerUntil = Date.now() + 2000;
    addLog(b, "🐉 定海神针试炼开始！先杀九尾狐奶妈，小心器灵（失败可重试，不掉关）");
    setPanelMsg(hasNeedle(save)
      ? "🐉 定海神针试炼（再次试炼）：通关珍珠+5 强化石+40。点怪切换集火，先杀九尾狐奶妈"
      : "🐉 定海神针试炼：镇海玄武肉盾减伤、九尾狐奶妈回血、器灵输出。点怪切换集火，通关必得定海神针！");
    playSound("skill", save.sound);
    bump();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const enterTurtle = () => {
    if (!save.cls || orbCount(save) < 5 || b.mons || b.dungeonIdx >= 0 || b.demonLayer >= 1) {
      const msg = !save.cls ? "先选择职业，才能挑战通天神龟"
        : orbCount(save) < 5 ? `🐢 五行龙珠 ${orbCount(save)}/5，集齐五颗才能挑战通天神龟（屠神话龙掉落，3 精华换缺珠）`
        : "正在小队战中，先打完这一场或点舞台右上角「🏳️ 撤退」回海面，再挑战通天神龟";
      addLog(b, msg); setPanelMsg(msg); setEnhMsg(msg); setEnhKind("warn"); bump();
      return;
    }
    b.respawnT = 0; // 清待刷新计时（v2.0.2）
    b.mons = turtleSquad(save).map((m, i) => ({ m, timer: 0.7 + i * 0.35 }));
    b.focus = Math.max(0, b.mons.findIndex((x) => x.m.role === "healer"));
    b.monster = b.mons[b.focus]?.m ?? b.mons[0]!.m;
    const petNow = activePet(save);
    b.petMax = petNow ? Math.round(totalStats(save).hp * 0.5 + petNow.lv * 200) : 0;
    b.petHp = b.petMax;
    b.heroHp = totalStats(save).hp;
    b.healTimer = 0; b.assassinWarned = false; b.enrageAnnounced = false; b.stunT = 0; resetRampage(b); b.respawnT = 0;
    b.heroT = 0.4; b.monT = 0.9;
    b.banner = "🐢 通天神龟挑战！";
    b.bannerUntil = Date.now() + 2000;
    addLog(b, "🐢 通天神龟挑战！先杀云鹤奶妈，再战神龟（失败回存档点，龙珠不消耗）");
    setPanelMsg("🐢 通天神龟小队战：云鹤奶妈回血、雷公刺客切宠物、神龟本体血厚攻高。点怪切换集火，胜利开启二周目·瑶池仙宫！");
    playSound("skill", save.sound);
    bump();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // v2.5.2 可从第 1 层重打：最高层太高时每周悬赏「魔域远征 15 层」
  // 与每日奖励层无从下手；重打低层照常计悬赏进度，每日奖励仍限
  // 前 10 层、装备掉落同口径，产出上限不变防刷
  const enterDemon = (fromLayer?: number) => {
    if (!save.cls || save.lv < DEMON.unlockLv || b.mons || b.dungeonIdx >= 0 || b.demonLayer >= 1) {
      const msg = !save.cls ? "先选择职业，才能进入无尽魔域"
        : save.lv < DEMON.unlockLv ? `👹 无尽魔域 ${DEMON.unlockLv} 级解锁（当前 Lv${save.lv}）`
        : b.demonLayer >= 1 ? `👹 已在无尽魔域第 ${b.demonLayer} 层冲层中`
        : "正在小队战中，先打完这一场或点舞台右上角「🏳️ 撤退」回海面，再进无尽魔域";
      addLog(b, msg); setPanelMsg(msg); setEnhMsg(msg); setEnhKind("warn"); bump();
      return;
    }
    b.respawnT = 0; // 清待刷新计时，防进魔域后被普通怪刷新覆盖（v2.0.2）
    const layer = Math.max(1, Math.min(fromLayer ?? save.demon.best + 1, save.demon.best + 1));
    b.heroHp = totalStats(save).hp;
    b.poisonT = 0; b.stunT = 0; resetRampage(b); b.respawnT = 0; b.enrageAnnounced = false;
    const petNow = activePet(save);
    b.petMax = petNow ? Math.round(totalStats(save).hp * 0.5 + petNow.lv * 200) : 0;
    b.petHp = b.petMax;
    spawnDemon(save, b, layer);
    b.heroT = 0.4; b.monT = 0.9;
    b.banner = `👹 无尽魔域 · 第 ${layer} 层！`;
    b.bannerUntil = Date.now() + 2200;
    addLog(b, `👹 进入无尽魔域第 ${layer} 层！3-5 只魔物配合，点怪切换集火，先杀奶妈/刺客；每日前 ${DEMON.dailyRewardLayers} 层通关珍珠+${DEMON.clearPearls} 伙伴碎片+${DEMON.clearPetShards} 并自动进下一层（怪血每层+25% 怪攻+15%）`);
    setPanelMsg(`👹 无尽魔域第 ${layer} 层：今日奖励已领 ${demonRewardUsed(save, localDateStr())}/${DEMON.dailyRewardLayers} 层，通关自动进入下一层；打不过点竞技场上方「🏳️ 撤退」结束冲层，最高层保留`);
    playSound("skill", save.sound);
    persist(true);
    bump();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // v2.5.1 终焉之战入口：100 级挑战魔化鲸鱼娘，胜解锁当前档轮回
  const enterFinal = () => {
    const deny = (msg: string) => {
      addLog(b, msg); setPanelMsg(msg); setEnhMsg(msg); setEnhKind("warn"); bump();
    };
    if (!save.cls) { deny("先选择职业，才能挑战终焉之战"); return; }
    if (save.lv < FINAL_BOSS.unlockLv) {
      deny(`💜 终焉之战 ${FINAL_BOSS.unlockLv} 级解锁（当前 Lv${save.lv}）：100 级后先战胜魔化鲸鱼娘·女魔头，才能开启轮回`); return;
    }
    if (b.mons || b.dungeonIdx >= 0 || b.demonLayer >= 1) {
      deny("💜 正在小队战中，先打完这一场或点舞台右上角「🏳️ 撤退」回海面，再挑战终焉之战"); return;
    }
    b.respawnT = 0;
    const boss = finalBossFor(save);
    b.mons = [{ m: boss, timer: 0.9 }];
    b.focus = 0;
    b.monster = boss;
    b.final = { phase: 1, baseAtk: boss.atk, baseSpd: boss.spd,
      charmCd: 14, charmWarnT: 0, charmT: 0, shieldCd: 18, summonCd: FINAL_BOSS.summonCd,
      superWarnT: 0, invulnT: 0, weakT: 0, superDone: false };
    const petNow = activePet(save);
    b.petMax = petNow ? Math.round(totalStats(save).hp * 0.5 + petNow.lv * 200) : 0;
    b.petHp = b.petMax;
    b.heroHp = totalStats(save).hp;
    b.shield = 0; b.poisonT = 0; b.stunT = 0; resetRampage(b); b.enrageAnnounced = false;
    b.heroT = 0.4; b.monT = 0.9;
    const tier = save.reinc ?? 0;
    const first = (save.finalWinTier ?? -1) < tier;
    b.banner = "💜 终焉之战！";
    b.bannerUntil = Date.now() + 2400;
    addLog(b, `💜 终焉之战【${reincName(tier)}档】：魔化鲸鱼娘·女魔头现身（生命 ${fmtNum(boss.maxHp)}）！70% 召唤魔物（在场她减伤60%先清召唤）、40% 狂暴、10% 超级狂暴无敌10秒后虚弱承伤+50%；魅惑预警留定海神针/晕眩打断，失败无惩罚可重试`);
    setPanelMsg(first
      ? `💜 终焉之战【${reincName(tier)}档】开始：战胜魔化鲸鱼娘解锁轮回【${reincName(Math.min(REINC_MAX, tier + 1))}】，首胜珍珠+${finalReward(tier, true).pearls} 潮晶+${finalReward(tier, true).tide} 并保底当档上限 Lv${gearCapForReinc(tier)} 传说装备。打不过点「🏳️ 撤退」，无惩罚`
      : `💜 终焉之战【${reincName(tier)}档】再挑战：再胜珍珠+${finalReward(tier, false).pearls} 潮晶+${finalReward(tier, false).tide} 并保底当档上限 Lv${gearCapForReinc(tier)} 史诗以上装备。打不过点「🏳️ 撤退」，无惩罚`);
    setEnhSlot(null);
    setEnhMsg("💜 终焉打法：70% 二阶段先清召唤（召唤在场 Boss 减伤60%）；魅惑/暴走预警立刻定海神针或晕眩打断；40% 狂暴留护盾治疗；10% 无敌10秒开盾硬扛，虚弱承伤+50% 时全力斩杀");
    setEnhKind("warn");
    playSound("warning", save.sound);
    persist(true);
    bump();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const doReincarnate = () => {
    if (b.mons || b.dungeonIdx >= 0 || b.demonLayer >= 1) {
      setPanelMsg("战斗中不能轮回，先打完这一场或撤退回海面");
      bump();
      return;
    }
    const from = reincName(save.reinc ?? 0);
    const goldBefore = save.gold; // v2.4.9 轮回前后金币对照明示不丢失
    if (!reincarnate(save)) {
      setConfirmReinc(false);
      setPanelMsg((save.reinc ?? 0) >= REINC_MAX
        ? "已轮回至混沌5 最高档，不能再轮回"
        : save.lv < LV_CAP
          ? `达到 100 级才能轮回（当前 Lv${save.lv}），先冲仙阶到 100 级再来`
          : `💜 轮回前必须先打过终焉之战：战胜【${reincName(save.reinc ?? 0)}档】魔化鲸鱼娘·女魔头（龙宫面板上方挑战，失败无惩罚可重试），胜了才能轮回【${reincName((save.reinc ?? 0) + 1)}】`);
      bump();
      return;
    }
    setConfirmReinc(false);
    setPendingLoot(null); setPendingEvent(null); setPendingRift(false);
    b.mons = null; b.dungeonIdx = -1; b.demonLayer = -1; b.final = null;
    b.monster = monsterFor(save.stage, 0, Math.random, save.realm, { reinc: save.reinc ?? 0, noGolden: true });
    b.heroHp = totalStats(save).hp; b.shield = 0; b.energy = 40; b.cds = [0, 0, 0, 0, 0];
    b.poisonT = 0; b.stunT = 0; resetRampage(b); b.respawnT = 0; b.enrageAnnounced = false; b.combo = 0;
    b.heroT = 0.4; b.monT = 0.9;
    b.banner = `♻️ 轮回 · ${reincName(save.reinc)}！`;
    b.bannerUntil = Date.now() + 2800;
    addLog(b, `♻️ 轮回成功：${from} → ${reincName(save.reinc)}（第 ${save.reinc} 档）！从 1 级重开，怪物生命/攻击×${reincMonsterMult(save.reinc).toFixed(2)}，经验×${reincExpMult(save.reinc).toFixed(2)}金币×${reincRewardMult(save.reinc).toFixed(2)}，轮回印记攻/命+${reincMarkPct(save.reinc)}%，装备等级上限解锁 Lv${gearCapForReinc(save.reinc)}、新装备攻/血×${gearReincMult(save.reinc).toFixed(2)}`);
    setPanelMsg(`♻️ 已轮回到【${reincName(save.reinc)}】第 ${save.reinc} 档：1 级重开，金币 ${fmtNum(goldBefore)} 原样保留未丢失（强化石/珍珠/潮晶/龙珠精华等货币同，当日龙宫次数也不刷新），图鉴/时装/成就/伙伴保留，装备保留品质词条但等级重置 Lv10、强化减半，等级/关卡/转职/天赋/二周目重置。怪物×${reincMonsterMult(save.reinc).toFixed(2)}，经验×${reincExpMult(save.reinc).toFixed(2)}金币×${reincRewardMult(save.reinc).toFixed(2)}，印记攻/命+${reincMarkPct(save.reinc)}%，装备等级上限解锁 Lv${gearCapForReinc(save.reinc)}（新装备攻/血×${gearReincMult(save.reinc).toFixed(2)}）`);
    setEnhSlot(null);
    setEnhMsg(`♻️ 轮回【${reincName(save.reinc)}】开启！装备已重置 Lv10、强化减半（品质词条保留），装备等级上限解锁 Lv${gearCapForReinc(save.reinc)}，从 1 级重刷更高等级装备，15 级再转职、50 级二转、100 级再冲魔域/轮回`);
    setEnhKind("ok");
    playSound("levelup", save.sound);
    persist(true);
    bump();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const exchangeOrb = (orbId: string) => {
    const orb = ORBS.find((o) => o.id === orbId);
    if (!orb || save.orbs[orbId] || (save.essence || 0) < 3) return;
    save.essence -= 3;
    save.orbs[orbId] = 1;
    setPanelMsg(`🔮 龙珠精华兑换成功！获得${orb.name}，五行龙珠 ${orbCount(save)}/5${orbCount(save) >= 5 ? "，集齐了！挑战通天神龟开启二周目" : ""}`);
    addLog(b, `🔮 精华兑换${orb.name}！五行龙珠 ${orbCount(save)}/5`);
    playSound("loot", save.sound);
    persist(true);
    bump();
  };

  const switchRealmUI = (to: number) => {
    if (b.mons || b.dungeonIdx >= 0 || b.demonLayer >= 1) {
      setPanelMsg(b.demonLayer >= 1
        ? `👹 无尽魔域第 ${b.demonLayer} 层冲层中不能传送，先撤退结束冲层再回神龟存档点`
        : "战斗中不能传送，先打完这一场再回神龟存档点");
      bump();
      return;
    }
    if (!switchRealm(save, to)) return;
    b.mons = null;
    b.dungeonIdx = -1;
    b.monster = monsterFor(save.stage, 0, Math.random, save.realm, { reinc: save.reinc ?? 0, noGolden: true }); // 传送不重随黄金怪
    b.heroHp = totalStats(save).hp;
    b.shield = 0; b.poisonT = 0; b.stunT = 0; resetRampage(b); b.respawnT = 0; b.enrageAnnounced = false;
    b.heroT = 0.4; b.monT = 0.9;
    b.banner = to === 2 ? "☁️ 瑶池仙宫·二周目" : "🌊 回到下界";
    b.bannerUntil = Date.now() + 2200;
    addLog(b, to === 2
      ? `☁️ 神龟驮你上天——二周目·瑶池仙宫第 ${save.stage} 关！天界按 60+关强度血×8 攻×3.2 奖励×5，胜利攒仙力`
      : `🌊 回到一周目·下界第 ${save.stage} 关，仙力 ${fmtNum(save.ng.xianli)} 反哺攻/命+${xianliBackPct(save).toFixed(1)}% 生效`);
    setPanelMsg(to === 2
      ? `☁️ 已传送到二周目·瑶池仙宫（第 ${save.stage} 关）。上下界进度分开存，养成全部保留；天界战败只退天界关卡`
      : `🌊 已回到下界（第 ${save.stage} 关）。仙力 ${fmtNum(save.ng.xianli)}，下界攻/命+${xianliBackPct(save).toFixed(1)}%`);
    playSound("levelup", save.sound);
    persist(true);
    bump();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const exchangeArtifact = () => {
    if (!save.cls || save.shards < 10) return;
    save.shards -= 10;
    const art = makeArtifact(save, save.cls);
    const roomNote = makeBagRoom(save);
    save.bag = [art, ...save.bag];
    setPanelMsg(`🔥 碎片兑换专武「${art.name}」已放入背包${roomNote}！${ARTIFACTS[save.cls].desc}`);
    addLog(b, `🔥 兑换专武「${art.name}」${roomNote}（碎片剩余 ${fmtNum(save.shards)}）`);
    playSound("loot", save.sound);
    persist(true);
    bump();
  };

  // v2.1.0 归墟神器兑换：潮晶换非武器神器（每件限购 1 件，已拥有不可重复买）
  const exchangeRelic = (key: ArtifactKey) => {
    const def = ARTIFACTS[key];
    const cost = def.costTide ?? 0;
    if (!save.cls) { setPanelMsg("先选择职业，再兑换归墟神器"); bump(); return; }
    if (hasRelic(save, key)) {
      setPanelMsg(`🔥「${def.name}」已拥有（${save.gear[def.slot]?.artifact === key ? "穿戴中" : "在背包里，去背包穿戴"}），归墟神器每件限购 1 件`);
      bump(); return;
    }
    if ((save.tide || 0) < cost) {
      setPanelMsg(`🌊 归墟潮晶不足：兑换「${def.name}」需 ${cost} 潮晶，现有 ${fmtNum(save.tide || 0)}。潮晶来源：杀归墟异兽+1（精英/Boss+2、黄金+2、首点亮图鉴+5，六海域每区 1 种、龙宫祭司、深渊/魔域都有）、龙宫通关+6、裂缝通关+5、魔域奖励层+4、悬赏归墟猎手+5`);
      bump(); return;
    }
    save.tide -= cost;
    const art = makeArtifact(save, key);
    const roomNote = makeBagRoom(save);
    save.bag = [art, ...save.bag];
    setPanelMsg(`🔥 潮晶兑换神器「${art.name}」已放入背包${roomNote}！${def.desc}。穿戴 2 件归墟神器共鸣攻击/生命+5%，4 件再加技能伤害+10%、暴伤+20%（当前穿戴 ${relicWornCount(save)}/4，去背包穿戴）`);
    addLog(b, `🔥 兑换归墟神器「${art.name}」${roomNote}（潮晶剩余 ${fmtNum(save.tide)}）`);
    playSound("loot", save.sound);
    persist(true);
    bump();
  };

  const chooseJob2 = (jobId: string) => {
    save.job2 = jobId;
    b.heroHp = Math.min(b.heroHp, totalStats(save).hp);
    const name = job2Of(save)?.name;
    addLog(b, `二次转职为【${name}】！`);
    setPanelMsg(`🐉 二次转职为【${name}】！${job2Of(save)?.desc}`);
    setEnhMsg(`🐉 二次转职为【${name}】！${job2Of(save)?.desc}。55 级解锁神魔技`);
    setEnhKind("ok");
    playSound("levelup", save.sound);
    persist(true);
    bump();
  };

  const claimOffline = () => {
    if (!offline) return;
    save.gold += offline.gold;
    save.counters.goldEarned += offline.gold;
    const ups = gainExp(save, offline.exp);
    if (ups > 0) b.heroHp = totalStats(save).hp;
    addLog(b, `离线收益：经验+${fmtNum(offline.exp)} 金币+${fmtNum(offline.gold)}${ups ? `，升到 Lv.${save.lv}` : ""}`);
    setOffline(null);
    persist(true);
    bump();
    setTimeout(() => maybeStoryRef.current(), 50);
  };

  const doReset = async () => {
    resettingRef.current = true; // 先停战斗/落盘，等在途保存落地再删，防旧存档写回（v1.8.8）
    try {
      await lastPutRef.current?.catch(() => {});
      const res = await saveAdapter.reset();
      revRef.current = res.rev; // v2.0.31 墓碑版本号，新存档在此基础上续排
      conflictRef.current = false;
      setSaveConflict(false);
    } catch {
      resettingRef.current = false;
      setPanelMsg("重置失败，存档未删除，请稍后再试");
      setConfirmReset(false);
      bump();
      return;
    }
    if (persistTimer.current) { clearTimeout(persistTimer.current); persistTimer.current = null; }
    dndRef.current = { until: 0, ticksLeft: 0, events: 0, rifts: 0, looted: 0, decomposed: 0 };
    setDndUntil(0);
    devSpeedRef.current = false;
    setDevSpeed(false);
    saveRef.current = { ...defaultSave(), rev: revRef.current };
    battleRef.current = freshBattle(saveRef.current);
    setPendingLoot(null);
    setPendingEvent(null);
    setPendingRift(false);
    setStory(null);
    setOffline(null);
    setConfirmReset(false);
    setJobDismissed(false);
    setJobOpen(false);
    setEnhSlot(null);
    setBagPick(null);
    setEnhMsg("");
    setEnhKind("");
    setPanelMsg("");
    setConfirmBag(null);
    setConfirmSellWorse(false);
    setConfirmDupArt(null);
    setConfirmJob2(null);
    setTab("gear");
    setDexPick(null);
    resettingRef.current = false;
    persist(true); // 新存档立即落盘，刷新也不会复活旧档
    bump();
  };

  const itemLine = (item: Item) => (
    <span>
      <span style={{ color: RARITIES[item.rarity]?.color }} className="font-bold">
        {RARITIES[item.rarity]?.name}·{item.name}
      </span>
      <span className="text-[var(--dim)]">
        {" "}Lv{item.lv}{item.enh > 0 ? ` +${item.enh}` : ""} 战力{fmtNum(gearScore(item))}
        {item.set !== null ? ` · ${ZONES[item.set]?.setName}套装` : ""}
      </span>
      {isItemLocked(item) && (
        <span className="ml-1 rounded bg-[#334155] px-1 text-[11px] font-black text-white">🔒已锁定</span>
      )}
      {item.artifact && ARTIFACTS[item.artifact] && (
        <span className="block text-xs font-semibold text-[#ff4757]">✨{ARTIFACTS[item.artifact].desc}</span>
      )}
    </span>
  );
  // 属性数值格式：攻速保留 2 位小数（v2.1.1，玩家要求最多 2 位），其余 1 位
  // （整数不带 .0）；大数值（生命/攻击等 ≥1万）走 fmtNum 缩写（v2.0.9）
  const fmtStat = (k: StatKey, v: number) => {
    if (k !== "spd" && Math.abs(v) >= 10000) return fmtNum(v);
    const s = k === "spd" ? v.toFixed(2) : (Math.round(v * 10) / 10).toFixed(1);
    return s.replace(/\.?0+$/, "") || "0";
  };
  const fmtDelta = (k: StatKey, v: number) =>
    `${v > 0 ? "+" : v < 0 ? "-" : ""}${fmtStat(k, Math.abs(v))}`;
  const itemStats = (item: Item) =>
    itemStatRows(item).map((r) => `${STAT_NAMES[r.key]}+${fmtStat(r.key, r.value)}`).join("  ");

  // 装备详情（v2.0.3）：品质/等级/套装/战力 + 主副词条逐行；
  // compare 传入当前已穿同部位时，每行标出与它的差值（绿升红降）
  const itemDetail = (item: Item, compare?: Item | null) => {
    const rarity = RARITIES[item.rarity];
    const rows = itemStatRows(item);
    const cmpRows = compare ? itemStatRows(compare) : [];
    const cmpVal = new Map(cmpRows.map((r) => [r.key, r.value]));
    const rowKeys = new Set(rows.map((r) => r.key));
    const cmpOnly = cmpRows.filter((r) => !rowKeys.has(r.key));
    const setCount = item.set !== null ? (setCounts(save)[item.set] ?? 0) : 0;
    const affixRows = rows.filter((r) => !r.isMain);
    const diffCell = (k: StatKey, value: number) => {
      if (!compare) return null;
      const d = value - (cmpVal.get(k) ?? 0);
      const flat = Math.abs(d) < 0.005;
      return (
        <span className={`shrink-0 text-xs font-bold tabular-nums ${flat ? "text-[var(--dim)]" : d > 0 ? "text-green-500" : "text-red-400"}`}>
          {flat ? "—" : `${d > 0 ? "▲" : "▼"}${fmtStat(k, Math.abs(d))}`}
        </span>
      );
    };
    return (
      <div aria-label={`${item.name}详情`} className="text-sm">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-full px-2 py-0.5 text-xs font-black text-white"
            style={{ background: rarity?.color }}>{rarity?.name}品质</span>
          <span className="rounded-full bg-[var(--bg)] px-2 py-0.5 text-xs font-bold">Lv{item.lv}</span>
          <span className="rounded-full bg-[var(--bg)] px-2 py-0.5 text-xs font-bold">{SLOTS[item.slot].name}</span>
          <span className="rounded-full bg-[var(--bg)] px-2 py-0.5 text-xs font-bold">
            强化 +{item.enh}{item.enh >= ENH_CAP ? "（满）" : ""}
          </span>
          <span className="rounded-full bg-[#f2b93c]/25 px-2 py-0.5 text-xs font-black">战力 {fmtNum(gearScore(item))}</span>
          {isItemLocked(item) && (
            <span className="rounded-full bg-[#334155] px-2 py-0.5 text-xs font-black text-white">
              🔒 已锁定·不可卖/分解/自动出售
            </span>
          )}
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-[var(--dim)]">
          {item.set !== null
            ? <>套装：<b className="text-[var(--text)]">{ZONES[item.set]?.setName}套装</b>
              （已穿 {setCount}/5{setCount >= 4 ? "，2件/4件已激活" : setCount >= 2 ? "，2件已激活" : "，未激活"}）
              <br />{setBonusText(item.set)}</>
            : "套装：无"}
          {item.enh > 0 && <><br />强化 +{item.enh}：全属性 +{item.enh * 12}%（已计入下方数值）</>}
        </p>
        {item.artifact && ARTIFACTS[item.artifact] && (
          <p className="mt-1 text-xs font-bold text-[#ff4757]">✨ 神器特效：{ARTIFACTS[item.artifact].desc}</p>
        )}
        <ul className="mt-1.5 divide-y divide-[var(--border)]/60">
          {rows.map((r) => (
            <li key={r.key} className="flex items-center gap-2 py-1">
              <span className={`shrink-0 rounded px-1 text-[11px] font-black ${r.isMain ? "bg-[#ff7a45] text-white" : "bg-[var(--bg)] text-[var(--dim)]"}`}>
                {r.isMain ? "主属性" : "副词条"}
              </span>
              <span className="min-w-0 flex-1 font-semibold">{STAT_NAMES[r.key]}</span>
              <b className="shrink-0 tabular-nums">+{fmtStat(r.key, r.value)}</b>
              {diffCell(r.key, r.value)}
            </li>
          ))}
          {cmpOnly.map((r) => (
            <li key={r.key} className="flex items-center gap-2 py-1 text-[var(--dim)]">
              <span className="shrink-0 rounded bg-[var(--bg)] px-1 text-[11px] font-black">副词条</span>
              <span className="min-w-0 flex-1 font-semibold">{STAT_NAMES[r.key]}</span>
              <b className="shrink-0 tabular-nums">无</b>
              {diffCell(r.key, 0)}
            </li>
          ))}
        </ul>
        <p className="mt-1 text-xs text-[var(--dim)]">
          副词条 {affixRows.length}/{rarity?.affixes ?? 0} 条
          {(rarity?.affixes ?? 0) === 0
            ? "（普通品质没有副词条，洗练也不会出）"
            : "（洗练只重随副词条，主属性与强化等级不变）"}
          {compare ? "；▲▼ 为与当前已穿同部位的差值" : ""}
        </p>
      </div>
    );
  };

  const findItemById = (id: string) =>
    SLOT_KEYS.map((s) => save.gear[s]).find((it) => it?.id === id) ??
    save.bag.find((it) => it.id === id) ?? null;

  const doReroll = (item: Item) => {
    if (item.artifact) {
      setEnhMsg(`🔥 神器「${item.name}」词条固定，不可洗练（洗练会破坏神器专属属性）`);
      setEnhKind("warn");
      bump();
      return;
    }
    if ((RARITIES[item.rarity]?.affixes ?? 0) === 0) {
      setEnhMsg(`「${item.name}」是普通品质，没有副词条，洗练也不会出新词条，已取消（不扣材料）`);
      setEnhKind("warn");
      bump();
      return;
    }
    if (save.pendingReroll) {
      setEnhMsg("还有一次洗练待确认：先在上方对比新旧词条，选「保留新词条」或「还原旧词条」再洗下一件");
      setEnhKind("warn");
      bump();
      return;
    }
    const cost = rerollCost(item);
    if (save.gold < cost.gold || save.stones < cost.stones) {
      setEnhMsg(`洗练材料不足（需 ${fmtNum(cost.gold)} 金币+${fmtNum(cost.stones)} 强化石，现有 ${fmtNum(save.gold)} 金币+${fmtNum(save.stones)} 石）`);
      setEnhKind("warn");
      bump();
      return;
    }
    save.gold -= cost.gold;
    save.stones -= cost.stones;
    // v2.0.3：新词条先不生效，存为待确认候选，玩家对比后保留/还原（刷新也不丢）
    save.pendingReroll = {
      itemId: item.id,
      oldStats: { ...item.stats },
      newStats: rollRerollCandidate(item, Math.random, save.reinc ?? 0),
    };
    setEnhMsg(`🔮 ${item.name} 洗练完成！新词条尚未生效，请逐行对比后选保留或还原（还原不退材料）`);
    setEnhKind("ok");
    playSound("enhanceOk", save.sound);
    persist(true);
    bump();
    // 对比面板在装备格上方，洗练后自动滚动定位，免得玩家找不到保留/还原
    setTimeout(() => {
      document.getElementById("jy-reroll-compare")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  const resolveReroll = (keep: boolean) => {
    const pending = save.pendingReroll;
    if (!pending) return;
    const item = findItemById(pending.itemId);
    save.pendingReroll = null;
    if (!item) {
      setEnhMsg("待确认洗练的装备已不在身上/背包，本次洗练作废");
      setEnhKind("warn");
      persist(true);
      bump();
      return;
    }
    item.stats = keep ? { ...pending.newStats } : { ...pending.oldStats };
    setEnhMsg(keep
      ? `✅ 已保留新词条：${item.name} 战力 ${fmtNum(gearScore(item))}（${itemStats(item)}）`
      : `↩️ 已还原旧词条：${item.name} 战力 ${fmtNum(gearScore(item))}（洗练材料不退）`);
    setEnhKind("ok");
    playSound(keep ? "enhanceOk" : "coin", save.sound);
    b.heroHp = Math.min(b.heroHp, totalStats(save).hp);
    persist(true);
    bump();
  };

  // 洗练新旧对比面板（v2.0.3）：逐行旧→新+变化，战力总差，保留/还原二选一
  const rerollComparePanel = () => {
    const pending = save.pendingReroll;
    if (!pending) return null;
    const item = findItemById(pending.itemId);
    if (!item) return null;
    const oldItem: Item = { ...item, stats: pending.oldStats };
    const newItem: Item = { ...item, stats: pending.newStats };
    const main = SLOTS[item.slot].main;
    const keys = STAT_ORDER
      .filter((k) => (pending.oldStats[k] ?? 0) > 0 || (pending.newStats[k] ?? 0) > 0)
      .sort((a, b) => (a === main ? -1 : b === main ? 1 : 0));
    const mult = 1 + item.enh * 0.12;
    const scoreDiff = gearScore(newItem) - gearScore(oldItem);
    return (
      <div id="jy-reroll-compare" aria-label="洗练新旧对比" className="mt-2 scroll-mt-3 rounded-2xl border-[1.5px] border-[#9b59d0] bg-[rgba(155,89,208,.10)] px-3 py-2.5">
        <p className="font-black">🔮 洗练对比 · {item.name}
          <span className="ml-1 text-xs font-semibold text-[var(--dim)]">新词条尚未生效，选一个保留（还原不退材料）</span>
        </p>
        <table className="mt-1.5 w-full text-sm tabular-nums">
          <thead>
            <tr className="text-left text-xs text-[var(--dim)]">
              <th className="py-0.5 font-semibold">属性</th>
              <th className="py-0.5 text-right font-semibold">旧词条</th>
              <th className="py-0.5 text-right font-semibold">新词条</th>
              <th className="py-0.5 text-right font-semibold">变化</th>
            </tr>
          </thead>
          <tbody>
            {keys.map((k) => {
              const oldV = (pending.oldStats[k] ?? 0) * mult;
              const newV = (pending.newStats[k] ?? 0) * mult;
              const d = newV - oldV;
              const flat = Math.abs(d) < 0.005;
              return (
                <tr key={k} className="border-t border-[var(--border)]/60">
                  <td className="py-1 font-semibold">
                    {STAT_NAMES[k]}
                    {k === main && <span className="ml-1 rounded bg-[#ff7a45] px-1 text-[11px] font-black text-white">主</span>}
                  </td>
                  <td className="py-1 text-right text-[var(--dim)]">{oldV > 0 ? `+${fmtStat(k, oldV)}` : "无"}</td>
                  <td className="py-1 text-right font-bold">{newV > 0 ? `+${fmtStat(k, newV)}` : "无"}</td>
                  <td className={`py-1 text-right font-black ${flat ? "text-[var(--dim)]" : d > 0 ? "text-green-500" : "text-red-400"}`}>
                    {flat ? "不变" : fmtDelta(k, d)}
                  </td>
                </tr>
              );
            })}
            <tr className="border-t border-[var(--border)]">
              <td className="py-1 font-black">战力</td>
              <td className="py-1 text-right text-[var(--dim)]">{fmtNum(gearScore(oldItem))}</td>
              <td className="py-1 text-right font-black">{fmtNum(gearScore(newItem))}</td>
              <td className={`py-1 text-right font-black ${scoreDiff > 0 ? "text-green-500" : scoreDiff < 0 ? "text-red-400" : "text-[var(--dim)]"}`}>
                {scoreDiff > 0 ? `▲${fmtNum(scoreDiff)}` : scoreDiff < 0 ? `▼${fmtNum(-scoreDiff)}` : "相同"}
              </td>
            </tr>
          </tbody>
        </table>
        <div className="mt-2 flex gap-2">
          <button type="button" aria-label={`保留新词条${item.name}`} onClick={() => resolveReroll(true)}
            className="flex-1 rounded-full bg-[#9b59d0] py-2 text-sm font-bold text-white">
            ✅ 保留新词条
          </button>
          <button type="button" aria-label={`还原旧词条${item.name}`} onClick={() => resolveReroll(false)}
            className="flex-1 rounded-full bg-[var(--surface)] py-2 text-sm font-bold">
            ↩️ 还原旧词条
          </button>
        </div>
      </div>
    );
  };

  const chooseEvent = (idx: number) => {
    if (!pendingEvent) return;
    const ev = pendingEvent;
    dailyProg(save, "event");
    const r = applyEvent(save, ev, idx);
    if (r.hpPct) {
      const maxHp = totalStats(save).hp;
      b.heroHp = r.hpPct >= 100 ? maxHp
        : Math.max(1, Math.min(maxHp, b.heroHp + (maxHp * r.hpPct) / 100));
    }
    if (r.ups > 0) {
      b.heroHp = totalStats(save).hp;
      b.banner = `升级！Lv.${save.lv}`;
      b.bannerUntil = Date.now() + 2000;
      playSound("levelup", save.sound);
    }
    addLog(b, `奇遇：${r.msg}`);
    setEnhSlot(null);
    setEnhMsg(`🌊 ${ev.name}：${r.msg}`);
    setEnhKind("ok");
    playSound("loot", save.sound);
    setPendingEvent(null);
    persist(true);
    bump();
    setTimeout(() => maybeStoryRef.current(), 50);
  };

  const counts = setCounts(save);
  // 龙宫五波展示数据：第 5 波龙王按日期轮换，列表与挑战中文案共用同一份
  const dungeonWavesDisplay = DUNGEON.waves.map((wave, i) =>
    i === DUNGEON.waves.length - 1
      ? wave.map((boss, wi) => wi === 1
          ? { ...boss, name: dragonKingOf(localDateStr()).name, sprite: dragonKingOf(localDateStr()).sprite }
          : boss)
      : wave);
  const showJobModal = jobModalOpen(save) && !pendingLoot && !pendingEvent && !pendingRift && !story && !offline;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <TopScrim />
      {/* v2.4.6 main 补 pt-safe：吸顶栏 sticky top-safe 的偏移若大于它在
          文档流中的位置，浏览器会把吸顶栏整体下推压住下方内容（主人
          截图：舞台顶部海域名被盖、进度11/12 只露半行）。顶部预留与
          安全区等高的留白后，吸顶栏流内位置与吸顶位置重合，不再下推
          重叠；留白区由 TopScrim 实色遮罩盖住。 */}
      <main className="mx-auto max-w-2xl px-3 pb-10 pt-safe">
        {/* 状态条（v2.4.4 吸顶固定）：资源统计行+经验条 sticky 在安全区
            下方，页面滚动时始终完整可见，不再滚走/被切一半；实色背景
            盖住从底下滚过的内容，-mx-3 铺满 main 内边距防两侧漏字。
            z-[15] 在面板吸顶提示（z-10）之上、弹窗（z-20/30）之下。 */}
        <header ref={headerRef} aria-label="资源统计"
          className="sticky top-safe z-[15] -mx-3 bg-[var(--bg)] px-3 pb-2.5 pt-3 shadow-[0_8px_14px_-10px_rgba(6,40,63,.5)]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold">
          <span>{cls ? `鲸鱼娘·${job2?.name ?? job?.name ?? cls.name}` : "鲸鱼娘"} Lv.{save.lv}{immortalRank(save.lv) ? ` 仙阶${immortalRank(save.lv)}` : ""}{save.lv >= LV_CAP ? " MAX" : ""}{(save.reinc ?? 0) > 0 ? ` · ♻️${reincName(save.reinc)}·${reincTitle(save.reinc)}` : ""}</span>
          <button type="button" aria-label={`版本 v${VERSION} ${EDITION}`} onClick={onVersionBadgeClick}
            className="min-h-0 cursor-pointer select-none whitespace-nowrap rounded-full border border-current px-2 py-px text-[11.5px] font-bold text-[var(--accent)]">
            v{VERSION} · {EDITION}
          </button>
          {/* v2.5.4 游戏内公告入口：顶部常显，未读红点，点开看更新公告+活动宣传图 */}
          <button type="button" aria-label={noticeUnread ? "游戏公告 有未读" : "游戏公告"}
            onClick={() => setNoticeOpen(true)}
            className="relative min-h-0 whitespace-nowrap rounded-full bg-[#ff4757] px-2.5 py-0.5 text-[12px] font-black text-white active:scale-95">
            📢 公告
            {noticeUnread && <span aria-hidden="true" className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg)] bg-[#ffd32a]" />}
          </button>
          <span aria-label="金币" className="whitespace-nowrap">🪙 {fmtNum(save.gold)}</span>
          <span aria-label="强化石" className="whitespace-nowrap">💎 {fmtNum(save.stones)}</span>
          <span aria-label={`珍珠 ${fmtNum(save.pearls)}`} className="whitespace-nowrap text-[#c98a1b]">珍珠 {fmtNum(save.pearls)}</span>
          <span aria-label={`归墟潮晶 ${fmtNum(save.tide || 0)}`} className="whitespace-nowrap text-[#0b7d8c]">🌊潮晶 {fmtNum(save.tide || 0)}</span>
          <span className="whitespace-nowrap text-[var(--dim)]">击杀 {fmtNum(save.kills)}</span>
          {save.ng.unlocked && (
            <span aria-label={save.realm === 2 ? `二周目瑶池仙宫 仙力${fmtNum(save.ng.xianli)}` : `一周目下界 仙力${fmtNum(save.ng.xianli)} 反哺攻命加${xianliBackPct(save).toFixed(1)}%`}
              className="rounded-full bg-[rgba(242,185,60,.22)] px-2 py-0.5 text-xs font-black text-[#c98a1b]">
              {save.realm === 2 ? "☁️ 二周目" : "🌊 一周目"} · 仙力 {fmtNum(save.ng.xianli)}
              {save.realm !== 2 && save.ng.xianli > 0 ? `（攻/命+${xianliBackPct(save).toFixed(1)}%）` : ""}
            </span>
          )}
          <button type="button" aria-label={save.sound ? "关闭音效" : "开启音效"} aria-pressed={save.sound}
            onClick={() => { save.sound = !save.sound; persist(); bump(); }}
            className="rounded-full bg-[var(--surface)] px-2.5 py-0.5 text-sm">
            {save.sound ? "🔊" : "🔇"}
          </button>
          <span className="ml-auto text-xs font-normal text-[var(--dim)]">
            {saveFailed
              ? <span className="font-bold text-red-500">存档保存失败，请检查网络后继续游玩会自动重试</span>
              : putPending ? "保存中…" : savedAt ? "存档已保存" : ""}
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--border)]"
          aria-label={save.lv >= LV_CAP ? "已满级" : `经验 ${fmtNum(save.exp)}/${fmtNum(expNeed(save.lv))}`}>
          <div className="h-full bg-[#38b6e3] transition-all"
            style={{ width: `${save.lv >= LV_CAP ? 100 : Math.min(100, (save.exp / expNeed(save.lv)) * 100)}%` }} />
        </div>
        </header>

        {saveConflict && (
          <div role="alert" className="mb-3 mt-2 rounded-3xl border-2 border-red-400 bg-red-50 px-4 py-3 text-center shadow dark:bg-red-950">
            <p className="font-black text-red-600 dark:text-red-300">⚠️ 存档已在另一处更新，本页已暂停</p>
            <p className="mt-1 text-sm text-red-500 dark:text-red-200">
              可能同时在手机和网页打开了游戏。为防旧进度覆盖新存档（回档），本页战斗与保存已停下，另一处的进度完好。刷新本页载入最新存档继续。
            </p>
            <button type="button" aria-label="刷新载入最新存档"
              onClick={() => window.location.reload()}
              className="mt-2 rounded-full bg-red-500 px-5 py-2 font-black text-white active:scale-95">
              🔄 刷新载入最新存档
            </button>
          </div>
        )}

        {/* v2.5.4 跨年活动横幅入口：预告日+活动期主界面顶部常显（吸取
            图鉴/锁关找不到的教训，入口不藏），点开直达悬赏页活动区；
            1月7日后自动隐藏。可领时红色角标提醒。 */}
        {festShow && (
          <button type="button" onClick={openFestival}
            aria-label={festOn
              ? `资料片跨海迎新 第${festivalDayIndex(festToday)}天 剩余${festCountdown}${festClaimable ? ` ${festClaimable}件可领` : ""} 点击查看`
              : `资料片跨海迎新 12月31日开启 还剩${festCountdown} 点击预览`}
            className="relative mt-3 block w-full overflow-hidden rounded-3xl text-left shadow-lg active:scale-[.99]">
            <img src={expansionBanner} alt="资料片《跨海迎新》宣传图：鲸鱼娘举着金色龙宫扫荡券，伙伴们抱着礼物，龙宫大门敞开白龙迎客"
              className="h-24 w-full object-cover object-[center_32%] sm:h-28" />
            <span className="absolute inset-0 bg-gradient-to-r from-[rgba(120,10,20,.55)] via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute inset-y-0 left-0 flex flex-col justify-center px-4 text-white [text-shadow:0_1px_6px_rgba(0,0,0,.65)]">
              <span className="text-lg font-black leading-tight">🎆 资料片《跨海迎新》</span>
              <span className="text-xs font-bold">
                {festOn
                  ? `12月31日-1月7日 · 第${festivalDayIndex(festToday)}天 · 龙宫扫荡券+每日目标登录礼 · 剩${festCountdown}`
                  : `12月31日-1月7日 · 龙宫扫荡券+每日目标登录礼 · ${festCountdown}后开启`}
              </span>
            </span>
            {festClaimable > 0 && (
              <span className="absolute right-3 top-3 rounded-full bg-[#ff4757] px-2.5 py-1 text-xs font-black text-white shadow">
                🎁 {festClaimable} 可领
              </span>
            )}
          </button>
        )}

        {/* 战斗舞台（v2.4.6 与吸顶栏间距 mt-2→mt-3，舞台顶部海域/进度
            信息条与固定栏拉开距离不再贴边） */}
        <section aria-label="战斗舞台" className="relative mt-3 overflow-hidden rounded-3xl shadow-lg">
          <img src={bgReef} alt="海底珊瑚礁" className="absolute inset-0 h-full w-full object-cover"
            style={{ filter: b.monster.filter || undefined }} />
          <div className={`relative flex flex-col justify-between p-2.5 sm:p-3 ${b.mons ? "min-h-[336px] sm:min-h-[376px]" : "min-h-[312px] sm:min-h-[352px]"}`}>
            {/* v2.0.7 舞台头部两行：区域信息单行截断防重叠，小队战撤退常驻右上角必显 */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-start gap-2">
              <div className="min-w-0 flex-1 rounded-2xl bg-black/45 px-3 py-1 text-sm font-bold text-white">
                {b.final ? (
                  <><span className="block truncate">💜 {b.monster.zone} · 魔化鲸鱼娘 {["一", "二", "三", "四"][b.final.phase - 1]}阶段{b.mons && b.mons.length > 1 ? ` · 召唤 ${finalSummonsAlive(b)} 只` : ""}</span>
                    <span className="block truncate text-xs font-normal text-fuchsia-200">
                      {b.final.invulnT > 0 ? `💀无敌${b.final.invulnT.toFixed(0)}秒·先清召唤治疗开盾` : b.final.weakT > 0 ? `💫虚弱${b.final.weakT.toFixed(0)}秒承伤+50%·全力斩杀` : b.final.superWarnT > 0 ? `⚠️超级狂暴警告${b.final.superWarnT.toFixed(1)}秒` : b.final.charmWarnT > 0 ? `💗魅惑预警${b.final.charmWarnT.toFixed(1)}秒·定海/晕眩打断` : b.final.charmT > 0 ? `💗被魅惑${b.final.charmT.toFixed(1)}秒` : "70%召唤先清·40%狂暴·10%无敌后虚弱·失败无惩罚"}
                    </span></>
                ) : b.monster.turtle ? (
                  <><span className="block truncate">🐢 {b.monster.zone} · 神龟小队 {b.mons?.length ?? 3} 只</span>
                    <span className="block truncate text-xs font-normal text-amber-200">
                      点怪集火·先杀奶妈·胜开二周目·⚠️暴走18秒预警
                    </span></>
                ) : b.monster.trial ? (
                  <><span className="block truncate">🐉 {b.monster.zone} · 器灵小队 {b.mons?.length ?? 3} 只</span>
                    <span className="block truncate text-xs font-normal text-amber-200">
                      点怪集火·先杀奶妈·通关得神针·⚠️暴走18秒预警
                    </span></>
                ) : b.monster.rift ? (
                  <><span className="block truncate">🌌 {b.monster.zone} · 数码怪兽小队 {b.mons?.length ?? 1} 只</span>
                    <span className="block truncate text-xs font-normal text-fuchsia-200">
                      强度封顶90关·点怪集火·死了掉一关·⚠️暴走预警
                    </span></>
                ) : b.monster.dungeonIdx !== undefined ? (
                  <><span className="block truncate">{b.monster.zone} · 小队战第 {(b.monster.dungeonIdx ?? 0) + 1}/5 波</span>
                    <span className="block truncate text-xs font-normal text-cyan-100">
                      点怪集火·肉盾减伤50%·战间回复30%·⚠️暴走预警
                    </span></>
                ) : b.monster.demonLayer !== undefined ? (
                  <><span className="block truncate">👹 {b.monster.zone} · 魔物小队 {b.mons?.length ?? 3} 只</span>
                    <span className="block truncate text-xs font-normal text-fuchsia-200">
                      点怪集火·先杀奶妈/刺客·通关进下一层·⚠️暴走预警
                    </span></>
                ) : (
                  <><span className="block truncate">{save.realm === 2 ? "☁️ " : ""}{b.monster.zone}{b.monster.abyss ? ` · ${b.monster.abyss.name}` : ""} · {save.realm === 2 ? `二周目·第 ${save.stage} 关` : `第 ${save.stage} 关`}
                  {b.monster.boss ? " · BOSS" : b.monster.golden ? " · ✨黄金怪" : b.monster.elite ? " · 精英" : isBossStage(save.stage) ? " · Boss关" : isEliteStage(save.stage) ? " · 精英关" : ""}</span>
                  <span className="block truncate text-xs font-normal text-cyan-100">
                    进度{save.progress}/{need}{save.stage >= save.maxStage && !save.stageLock ? "·自动推进" : ""}
                    {save.stage < save.maxStage
                      ? ` · 🔒锁关中·${save.realm === 2 ? "天界" : ""}最高${save.maxStage}关`
                      : save.stageLock ? ` · 🔒锁关中·停在第${save.stage}关不推进` : ""}
                    {save.stage < save.maxStage ? "" : b.monster.abyss ? ` · ${b.monster.abyss.desc}` : save.realm === 2 ? ` · 仙力${fmtNum(save.ng.xianli)}·血×8攻×3.2奖励×5` : ` · 推荐Lv${recLv(save.stage)}`}
                    {save.realm !== 2 && save.stage > MAX_STAGE ? ` · 最高${save.endlessBest}` : ""}
                    {rampageWarn ? ` · ⚠️暴走预警 ${b.rampageWarnT.toFixed(1)}秒后10倍伤害` : rampageSoon ? ` · ⚠️暴走${Math.ceil(b.rampageT)}秒后预警` : ""}
                    {lootMultNow < 1 ? ` · 低关刷装爆率×${Math.round(lootMultNow * 100)}%（差${lootGap}关）` : ""}
                  </span></>
                )}
              </div>
              {b.mons && (
                <button type="button"
                  aria-label="撤退回海面 结束当前小队战 不掉关 副本次数不返还"
                  onClick={retreatSquad}
                  className="shrink-0 rounded-full border-2 border-white/80 bg-[#e0653a] px-3.5 py-1 font-black text-white shadow-[0_0_10px_rgba(224,101,58,.65)] active:scale-95">
                  🏳️ 撤退
                </button>
              )}
              </div>
              {/* v2.4.9 锁关开关整行常显（用户反馈还是没看到）：不再挤在
                  控制栏换行行里、最高关时也不消失——没锁时是「🔒 锁关
                  刷怪」，锁关中是橙色整行「🔓 关闭锁关」，一眼可见 */}
              {!b.mons && (
                <button type="button"
                  aria-label={save.stage < save.maxStage
                    ? `关闭锁关 回到${save.realm === 2 ? "天界" : ""}最高第${save.maxStage}关继续推进`
                    : save.stageLock
                      ? `关闭锁关 恢复自动推进 第${save.stage}关刷满进度自动进下一关`
                      : `锁关刷怪 停在第${save.stage}关 刷满进度也不推进`}
                  aria-pressed={save.stage < save.maxStage || !!save.stageLock}
                  onClick={toggleStageLock}
                  className={save.stage < save.maxStage || save.stageLock
                    ? "w-full rounded-full border-2 border-[#ffd23e] bg-[#c2410c] px-3 py-1.5 text-sm font-black text-white shadow-[0_0_12px_rgba(255,122,69,.75)] active:scale-[.98]"
                    : "w-full rounded-full bg-black/45 px-3 py-1.5 text-sm font-black text-white active:scale-[.98]"}>
                  {save.stage < save.maxStage
                    ? `🔓 关闭锁关 · 回${save.realm === 2 ? "天界" : ""}最高第 ${save.maxStage} 关继续推进`
                    : save.stageLock
                      ? `🔓 关闭锁关 · 恢复自动推进（当前锁在第 ${save.stage} 关）`
                      : `🔒 锁关刷怪 · 停在第 ${save.stage} 关不推进`}
                </button>
              )}
              <div className="flex flex-wrap justify-end gap-1.5">
                <button type="button" aria-label="上一关" disabled={save.stage <= 1 || b.dungeonIdx >= 0 || !!b.mons}
                  onClick={() => gotoStage(save.stage - 1)}
                  className="rounded-full bg-black/45 px-2.5 text-[13px] font-bold text-white disabled:opacity-40">‹</button>
                <button type="button"
                  aria-label={save.stage >= save.maxStage ? `已在${save.realm === 2 ? "天界" : ""}最高关 刷满进度${save.progress}/${need}自动进下一关` : `下一关 前往第${save.stage + 1}关`}
                  disabled={save.stage >= save.maxStage || b.dungeonIdx >= 0 || !!b.mons}
                  onClick={() => gotoStage(save.stage + 1)}
                  className="rounded-full bg-black/45 px-2.5 text-[13px] font-bold text-white disabled:opacity-40">›</button>
                <button type="button" aria-label="切换倍速"
                  onClick={() => {
                    if (devSpeed) {
                      const gears = [1, 2, 10, 20];
                      save.speed = gears[(gears.indexOf(save.speed) + 1) % gears.length] ?? 1;
                    } else save.speed = save.speed === 1 ? 2 : 1;
                    persist(); bump();
                  }}
                  className="rounded-full bg-black/45 px-2.5 text-[13px] font-bold text-white">{save.speed}×{devSpeed ? "⚡" : ""}</button>
                <button type="button" aria-label="自动技能开关" aria-pressed={save.auto}
                  onClick={() => { save.auto = !save.auto; persist(); bump(); }}
                  className={`rounded-full px-2.5 text-[13px] font-bold text-white ${save.auto ? "bg-[#ff7a45]" : "bg-black/45"}`}>
                  自动{save.auto ? "开" : "关"}
                </button>
                <button type="button"
                  aria-label={dndLeft > 0 ? `免打扰开启中 剩余${dndClock} 点击提前关闭` : "开启免打扰10分钟 跳过奇遇裂缝弹窗 装备掉落自动入包或分解"}
                  aria-pressed={dndLeft > 0}
                  onClick={toggleDnd}
                  className={`rounded-full px-2.5 text-[13px] font-bold tabular-nums text-white ${dndLeft > 0 ? "bg-[#7c3aed] shadow-[0_0_10px_rgba(167,139,250,.8)]" : "bg-black/45"}`}>
                  🔕 {dndLeft > 0 ? `免打扰 ${dndClock}` : "免打扰"}
                </button>
                {/* v2.0.20 龙宫挑战券入口移顶部控制栏：不用再刷到龙宫面板底部，
                    点一下直接进龙宫（先用今日次数，次数用完自动用挑战券） */}
                <button type="button"
                  aria-label={b.mons
                    ? "龙宫挑战券 正在小队战中 先打完或撤退再进龙宫"
                    : effectiveMaxStage(save) < DUNGEON.unlockStage
                      ? `龙宫挑战券 到达第${DUNGEON.unlockStage}关解锁龙宫 当前挑战券${fmtNum(tickets)}张`
                      : dungeon.left > 0
                        ? `进入龙宫 今日剩余${dungeon.left}次 挑战券${fmtNum(tickets)}张`
                        : tickets > 0
                          ? `用挑战券进入龙宫 挑战券${fmtNum(tickets)}张`
                          : "龙宫今日次数已用完且没有挑战券"}
                  onClick={enterDungeon}
                  className={`rounded-full px-2.5 text-[13px] font-black text-white active:scale-95 ${dungeon.left > 0 || tickets > 0 ? "border-2 border-[#ffd23e] bg-[#c2410c] shadow-[0_0_10px_rgba(255,122,69,.65)]" : "bg-black/45"}`}>
                  🎫 龙宫券×{fmtNum(tickets)}{dungeon.left > 0 ? ` · 剩${dungeon.left}次` : ""}{sweepTickets > 0 ? ` · 🧹扫荡×${fmtNum(sweepTickets)}` : ""}
                </button>
                <button type="button"
                  aria-label={`打开海洋生物图鉴 已点亮${dexCount(save)}/${SPECIES_KEYS.length}`}
                  onClick={openDex}
                  className="rounded-full border-2 border-[#f2b93c] bg-[#fff3d6] px-2.5 text-[13px] font-black text-[#c98a1b] shadow-[0_0_10px_rgba(242,185,60,.55)] active:scale-95">
                  📖 图鉴 {dexCount(save)}/{SPECIES_KEYS.length}
                </button>
              </div>
            </div>

            {/* v2.4.5 单位大小层级：主角最大但收一号（小队战 88px/普通战
                38%），伙伴改舞台底部状态条不再压主角，小队怪卡片变矮、
                怪本体放大并按身份分大小，飘字从单位头顶内侧起飘不冲按钮 */}
            <div className={`relative flex justify-between ${b.mons ? "items-center gap-2 px-0 sm:px-2" : "items-end px-1 sm:px-6"}`}>
              <div className={`relative shrink-0 text-center ${b.mons ? "w-[88px] sm:w-[108px]" : "w-[38%] max-w-[152px]"}`}>
                {b.floaters.filter((f) => f.side === "hero").map((f) => (
                  <span key={f.id} className={`jy-floater pointer-events-none absolute top-1 z-10 whitespace-nowrap font-extrabold [text-shadow:0_1px_3px_rgba(0,0,0,.85)] ${
                    f.kind === "hurt" ? "text-base text-red-300" : f.kind === "heal" ? "text-base text-green-300"
                    : f.kind === "skill" ? "text-sm text-amber-200" : "text-[13px] text-cyan-100"}`}
                    style={{ left: `${f.x}%` }}>{f.text}</span>
                ))}
                <FxRings fx={b.fx} side="hero" />
                <div key={`h${b.animKey}`} className={b.heroAnim}>
                  <img src={save.cls ? (wornSkin(save) ? SKIN_IMG[save.skin ?? ""]?.[save.cls] ?? HERO_IMG[save.cls] : HERO_IMG[save.cls]) : heroWarrior} alt={wornSkin(save) ? `鲸鱼娘·${wornSkin(save)?.name}` : "鲸鱼娘"}
                    className="jy-float mx-auto w-full drop-shadow-xl" />
                </div>
                <Bar value={b.heroHp} max={stats.hp} color={b.poisonT > 0 ? "#a3e635" : "#4ade80"}
                  label={`${fmtNum(Math.max(0, b.heroHp))}/${fmtNum(stats.hp)}${b.shield > 0 ? ` 🛡${fmtNum(b.shield)}` : ""}${b.poisonT > 0 ? " ☠" : ""}`} />
              </div>
              {b.mons ? (
                <div className="relative min-w-0 flex-1 text-center"
                  aria-label={b.final ? `终焉之战魔化鲸鱼娘${["一", "二", "三", "四"][b.final.phase - 1]}阶段 召唤${finalSummonsAlive(b)}只 点怪切换集火目标` : b.monster.demonLayer !== undefined ? `无尽魔域第${b.monster.demonLayer}层小队${b.mons.length}只 点怪切换集火目标` : b.monster.turtle ? `通天神龟小队${b.mons.length}只 点怪切换集火目标` : b.monster.trial ? `定海神针试炼小队${b.mons.length}只 点怪切换集火目标` : b.monster.rift ? `异次元数码怪兽小队${b.mons.length}只 点怪切换集火目标` : "龙宫小队 点怪切换集火目标"}>
                  {b.floaters.filter((f) => f.side === "mon").map((f) => (
                    <span key={f.id} className={`jy-floater pointer-events-none absolute top-4 z-10 whitespace-nowrap font-extrabold [text-shadow:0_1px_3px_rgba(0,0,0,.85)] ${
                      f.kind === "crit" ? "text-xl text-amber-300" : f.kind === "gold" ? "text-sm text-yellow-200"
                      : f.kind === "pet" ? "text-sm text-emerald-300"
                      : f.kind === "heal" ? "text-sm text-green-300" : "text-base text-white"}`}
                      style={{ left: `${f.x}%` }}>{f.text}</span>
                  ))}
                  <FxRings fx={b.fx} side="mon" />
                  <div className="grid items-end gap-1.5"
                    style={{ gridTemplateColumns: `repeat(${b.mons.length >= 4 ? 2 : Math.max(1, b.mons.length)}, minmax(0, 1fr))` }}>
                    {b.mons.map((x, i) => {
                      const dead = x.m.hp <= 0;
                      const focused = i === b.focus && !dead;
                      return (
                        <button key={`${x.m.sprite}-${i}`} type="button" disabled={dead}
                          aria-label={dead ? `${x.m.name}已倒下` : `集火${x.m.name} ${x.m.role ? ROLE_NAMES[x.m.role] : ""} 生命${fmtNum(Math.max(0, x.m.hp))}/${fmtNum(x.m.maxHp)}${focused ? " 集火中" : ""}${rampageWarn ? " 暴走预警中" : ""}${stunnedNow ? " 晕眩中" : ""}`}
                          aria-pressed={focused}
                          onClick={() => {
                            if (dead || i === b.focus) return;
                            b.focus = i;
                            b.monster = x.m;
                            b.enrageAnnounced = false;
                            addLog(b, `🎯 集火切换：${x.m.name}（${x.m.role ? ROLE_NAMES[x.m.role] : ""}）`);
                            bump();
                          }}
                          className={`w-full min-w-0 justify-self-center rounded-xl bg-black/30 px-1 py-1 text-center ${rampageWarn && !dead ? "bg-[rgba(220,38,38,.35)] ring-2 ring-red-500" : focused ? "bg-[rgba(255,210,62,.22)] ring-2 ring-[#ffd23e]" : ""} ${dead ? "opacity-40 grayscale" : "active:scale-95"}`}>
                          <span className="block truncate whitespace-nowrap text-[10px] font-black leading-none text-white drop-shadow-[0_1px_3px_rgba(0,0,0,.85)]">
                            {x.m.finalBoss && b.final ? `💜${["一", "二", "三", "四"][b.final.phase - 1]}阶段${b.final.invulnT > 0 ? "·无敌" : b.final.weakT > 0 ? "·虚弱+50%" : ""}` : x.m.finalSummon ? "💜召唤" : x.m.role ? ROLE_NAMES[x.m.role] : ""}{focused ? " 🎯" : ""}{rampageWarn && !dead ? " ⚠️暴走" : ""}{stunnedNow && !dead ? " 💫晕" : ""}
                          </span>
                          {/* v2.4.5 怪本体按身份分大小：龙王/魔王 scale 1.3 最大、
                              肉盾 1.12-1.15 次之、其余基准；卡片不再空一大截 */}
                          <img src={MON_IMG[x.m.sprite] ?? MON_IMG["mon-crab"]} alt={x.m.name}
                            style={{ width: `${x.m.finalBoss ? ((b.mons?.length ?? 0) <= 1 ? 150 : (b.mons?.length ?? 0) >= 4 ? 76 : 104) : Math.round(((b.mons?.length ?? 0) >= 4 ? 50 : 68) * Math.min(1.3, Math.max(0.85, x.m.scale || 1)))}px`,
                              // v2.5.1 终焉阶段变色：一阶段原色/二阶段紫/三阶段红/四阶段黑红无敌金光/虚弱泛白
                              filter: x.m.finalBoss && b.final
                                ? b.final.invulnT > 0 ? "saturate(2.2) hue-rotate(-18deg) brightness(1.15) drop-shadow(0 0 16px rgba(255,210,62,.95))"
                                  : b.final.weakT > 0 ? "saturate(.45) brightness(1.35)"
                                  : b.final.phase >= 3 ? "hue-rotate(-32deg) saturate(1.9) brightness(1.05) drop-shadow(0 0 12px rgba(239,68,68,.85))"
                                  : b.final.phase === 2 ? "hue-rotate(38deg) saturate(1.7) drop-shadow(0 0 12px rgba(192,38,211,.85))"
                                  : "drop-shadow(0 0 10px rgba(192,38,211,.55))"
                                : undefined }}
                            className={`jy-float-slow mx-auto aspect-square max-w-full object-contain drop-shadow-xl ${stunnedNow && !dead ? "saturate-0 brightness-150" : rampageWarn && !dead && !x.m.finalBoss ? "saturate-200 drop-shadow-[0_0_12px_rgba(239,68,68,.95)]" : ""}`} />
                          <span className="mb-0.5 block truncate whitespace-nowrap text-[11px] font-bold leading-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,.85)]">
                            {x.m.name}{dead ? " 💀" : ""}
                          </span>
                          <Bar compact value={Math.max(0, x.m.hp)} max={x.m.maxHp} color="#f87171"
                            label={`${fmtNum(Math.max(0, x.m.hp))}/${fmtNum(x.m.maxHp)}${(x.m.shieldHp ?? 0) > 0 ? ` 🔰${fmtNum(x.m.shieldHp ?? 0)}` : ""}`} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
              <div className="relative w-[38%] max-w-[152px] text-center">
                {b.floaters.filter((f) => f.side === "mon").map((f) => (
                  <span key={f.id} className={`jy-floater pointer-events-none absolute top-1 z-10 whitespace-nowrap font-extrabold [text-shadow:0_1px_3px_rgba(0,0,0,.85)] ${
                    f.kind === "crit" ? "text-xl text-amber-300" : f.kind === "gold" ? "text-sm text-yellow-200"
                    : f.kind === "pet" ? "text-sm text-emerald-300"
                    : f.kind === "heal" ? "text-sm text-green-300" : "text-base text-white"}`}
                    style={{ left: `${f.x}%` }}>{f.text}</span>
                ))}
                <FxRings fx={b.fx} side="mon" />
                <div key={`m${b.animKey}`} className={b.monAnim}>
                  {/* 缩放/金色滤镜放外层，免得被漂浮动画的 transform 覆盖；
                      v2.4.5 缩放封顶 1.25，Boss/黄金怪不再胀出舞台压按钮 */}
                  <div style={{
                    transform: `scale(${Math.min(1.25, b.monster.scale)})`,
                    filter: b.monster.golden
                      ? "sepia(1) saturate(3.2) hue-rotate(-12deg) brightness(1.18) drop-shadow(0 0 14px rgba(255,196,0,.95))"
                      : undefined,
                  }}>
                    <img key={b.monster.sprite} src={MON_IMG[b.monster.sprite] ?? MON_IMG["mon-crab"]} alt={b.monster.name}
                      className={`jy-float-slow mx-auto w-full drop-shadow-xl ${b.monster.hp <= 0 ? "opacity-0" : ""} ${stunnedNow ? "saturate-0 brightness-150" : rampageWarn ? "saturate-200 drop-shadow-[0_0_16px_rgba(239,68,68,.95)]" : enraged ? "saturate-200" : ""}`} />
                  </div>
                </div>
                <div className={`mb-0.5 text-sm font-bold drop-shadow-[0_1px_3px_rgba(0,0,0,.8)] ${b.monster.golden && b.monster.hp > 0 ? "text-[#ffd23e]" : "text-white"}`}>
                  {b.monster.hp <= 0
                    ? (b.dungeonIdx >= 0 ? "🐉 下一波来袭…" : b.demonLayer >= 1 ? "👹 下一层来袭…" : "🌊 下一只来袭…")
                    : <>{b.monster.boss ? "👑 " : b.monster.golden ? "✨ " : b.monster.elite ? "⭐ " : ""}{b.monster.name}</>}
                  {b.monster.hp > 0 && b.monster.affixes.map((a) => (
                    <span key={a} className="ml-1 rounded bg-red-600/80 px-1 text-[11px]">{AFFIX_NAMES[a]}</span>
                  ))}
                  {enraged ? <span className="ml-1 rounded bg-orange-500 px-1 text-[11px]">🔥狂暴中</span> : null}
                  {rampageWarn ? <span className="ml-1 rounded bg-red-600 px-1 text-[11px] font-black">⚠️暴走预警</span> : null}
                  {stunnedNow && b.monster.hp > 0 ? " 💫晕眩" : ""}
                </div>
                <Bar value={Math.max(0, b.monster.hp)} max={b.monster.maxHp} color="#f87171"
                  label={b.monster.hp <= 0 ? "—" : `${fmtNum(Math.max(0, b.monster.hp))}/${fmtNum(b.monster.maxHp)}`} />
              </div>
              )}
            </div>

            {pet && (
              /* v2.4.5 伙伴改舞台底部状态条：此前绝对定位压在主角身上、
                 多行标签糊成一团；现在头像+一行信息（名字/星级/等级/
                 专属技能冷却或生命状态）横排在舞台左下，不挡任何单位 */
              <div aria-label={`伙伴${pet.evo ? `${pet.def.evoName}超进化` : pet.def.name} ${pet.star}星${pet.lv >= PET_AWAKEN_LV ? "·觉醒" : ""} Lv${pet.lv} 陪打中${pet.evo ? ` 专属技能${pet.def.evoSkill.name}` : ""}`}
                className="pointer-events-none mt-1.5 flex max-w-full items-center gap-2 self-start rounded-full bg-black/45 py-0.5 pl-1 pr-3 text-white shadow">
                <div key={b.petAnimKey} className={b.petAnimKey > 0 ? "jy-pet-lunge shrink-0" : "shrink-0"}>
                  <img src={MON_IMG[pet.evo ? pet.def.evoSprite : pet.def.sprite]} alt={`伙伴${pet.evo ? pet.def.evoName : pet.def.name}`}
                    className={`jy-float object-contain ${b.petHp <= 0 && b.petMax > 0 ? "opacity-50 grayscale" : ""} ${pet.evo
                      ? "h-10 w-10 drop-shadow-[0_0_10px_rgba(255,122,69,.95)]"
                      : pet.lv >= PET_AWAKEN_LV
                        ? "h-9 w-9 drop-shadow-[0_0_8px_rgba(242,185,60,.95)]"
                        : "h-8 w-8 drop-shadow-[0_2px_4px_rgba(0,0,0,.45)]"}`} />
                </div>
                <span className="min-w-0 truncate text-[11px] font-bold leading-tight drop-shadow-[0_1px_3px_rgba(0,0,0,.85)]">
                  {pet.evo ? pet.def.evoName : pet.def.name} {"★".repeat(pet.star)}{pet.lv >= PET_AWAKEN_LV ? "·觉醒" : ""} Lv{pet.lv}
                  {pet.evo > 0 && <span className="text-amber-200"> · {pet.def.evoSkill.icon}{pet.def.evoSkill.name}{b.petSkillCd > 0 ? ` ${Math.ceil(b.petSkillCd)}秒` : " 就绪"}</span>}
                  {b.petMax > 0 && (b.mons || b.tauntT > 0 || b.petHp <= 0) && (
                    <span className={b.petHp <= 0 ? "text-red-300" : "text-emerald-200"}>
                      {" · "}{b.petHp <= 0 ? (b.monster.rift ? "已倒下·秘境结束恢复" : b.monster.trial ? "已倒下·试炼结束恢复" : b.monster.turtle ? "已倒下·挑战结束恢复" : b.mons ? "已倒下·下波恢复" : "已倒下·自愈中") : `生命 ${fmtNum(Math.max(0, b.petHp))}/${fmtNum(b.petMax)}`}
                    </span>
                  )}
                </span>
              </div>
            )}
            {rampageWarn && (
              <div role="alert" aria-label={`怪物暴走预警 ${b.rampageWarnT.toFixed(1)}秒后10倍伤害`}
                className="pointer-events-none absolute inset-x-3 top-[34%] z-20 rounded-2xl border-2 border-red-300 bg-red-700/90 px-3 py-2 text-center text-white shadow-[0_0_24px_rgba(220,38,38,.85)]">
                <div className="text-lg font-black leading-tight sm:text-xl">
                  ⚠️ 怪物暴走预警！{b.rampageWarnT.toFixed(1)}秒后 {RAMPAGE.mult}倍伤害
                </div>
                <div className="mt-0.5 text-xs font-bold leading-tight text-red-100">
                  {needleReady
                    ? "立刻点下方「定海神针」群体晕眩打断！"
                    : needleWorn
                      ? `定海神针冷却中 ${Math.ceil(b.needleCd)}秒——开护盾/治疗硬扛，或用晕眩技能打断`
                      : needleInBag
                        ? "定海神针在背包未穿戴——用晕眩技能打断、开护盾治疗，或尽快击杀"
                        : "用晕眩技能打断、开护盾治疗，或尽快击杀；穿戴定海神针可主动群体晕眩"}
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-red-950/70">
                  <div className="h-full bg-yellow-300" style={{ width: `${Math.max(0, Math.min(100, (b.rampageWarnT / RAMPAGE.warning) * 100))}%` }} />
                </div>
              </div>
            )}
            {b.final && (b.final.charmWarnT > 0 || b.final.superWarnT > 0) && (
              <div role="alert" aria-label={b.final.superWarnT > 0 ? `超级狂暴警告 ${b.final.superWarnT.toFixed(1)}秒后无敌10秒` : `魅惑预警 ${b.final.charmWarnT.toFixed(1)}秒后被魅惑3秒 定海神针或晕眩打断`}
                className="pointer-events-none absolute inset-x-3 top-[34%] z-20 rounded-2xl border-2 border-fuchsia-300 bg-fuchsia-800/90 px-3 py-2 text-center text-white shadow-[0_0_24px_rgba(192,38,211,.85)]">
                <div className="text-lg font-black leading-tight sm:text-xl">
                  {b.final.superWarnT > 0
                    ? `⚠️ 超级狂暴警告！${b.final.superWarnT.toFixed(1)}秒后无敌 ${FINAL_BOSS.invulnDur} 秒`
                    : `💗 魅惑预警！${b.final.charmWarnT.toFixed(1)}秒后被魅惑 ${FINAL_BOSS.charmDur} 秒`}
                </div>
                <div className="mt-0.5 text-xs font-bold leading-tight text-fuchsia-100">
                  {b.final.superWarnT > 0
                    ? "先清召唤、开护盾治疗硬扛无敌期，虚弱承伤+50% 时斩杀"
                    : needleReady ? "立刻点下方「定海神针」群体晕眩打断魅惑！"
                    : needleWorn ? `定海神针冷却中 ${Math.ceil(b.needleCd)}秒——放晕眩技能打断，或硬吃魅惑`
                    : "放晕眩技能打断魅惑，或硬吃 3 秒（伙伴照常陪打）"}
                </div>
              </div>
            )}
            {b.banner && Date.now() < b.bannerUntil && (
              <div className="jy-pop pointer-events-none absolute inset-x-0 top-[55%] px-3 text-center text-2xl font-black text-amber-200 drop-shadow-[0_2px_6px_rgba(0,0,0,.8)] sm:text-3xl">
                {b.banner}
              </div>
            )}
          </div>
        </section>

        {/* 能量 + 技能 */}
        <div className="mt-3">
          <div className="h-3 overflow-hidden rounded-full bg-[var(--border)]" aria-label={`能量 ${Math.floor(b.energy)}/100`}>
            <div className="h-full bg-gradient-to-r from-[#f2b544] to-[#ff7a45]" style={{ width: `${b.energy}%` }} />
          </div>
          {/* buff/debuff 小图标（v2.0.25）：固定行高防跳屏，点击看详情、再点收起 */}
          <div className="mt-2 flex min-h-[34px] flex-wrap items-center gap-1.5" role="group" aria-label="增益与减益状态">
            {buffIcons.length === 0 && (
              <span className="text-xs text-[var(--dim)]">暂无增益/减益（奇遇增益·护盾·晕眩·中毒·连击·暴走出现时显示图标，点图标看详情）</span>
            )}
            {buffIcons.map((x) => (
              <button key={x.key} type="button" aria-label={`${x.label} 点击看详情`}
                aria-expanded={buffPick === x.key}
                onClick={() => { setBuffPick(buffPick === x.key ? null : x.key); bump(); }}
                className={`flex items-center gap-1 rounded-full border-[1.5px] px-2.5 py-1 text-[13px] font-black tabular-nums active:scale-95 ${x.tone} ${buffPick === x.key ? "ring-2 ring-current" : ""}`}>
                <span aria-hidden="true">{x.icon}</span>{x.badge}
              </button>
            ))}
          </div>
          {buffDetail && (
            <p aria-label="增益减益详情" className="jy-pop mt-1.5 rounded-2xl border-[1.5px] border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[13px] font-semibold leading-relaxed shadow-sm">
              {buffDetail}
            </p>
          )}
          <div className="mt-2 grid grid-cols-5 gap-1.5 sm:gap-2">
            {(cls?.skills ?? []).map((skill, i) => (
              <SkillButton key={skill.id} skill={skill} lv={save.lv} cd={b.cds[i] ?? 0}
                energy={b.energy} color={cls?.color ?? "#0b6fa4"} ult={i === 3} god={i === 4}
                onCast={() => {
                  if (pausedRef.current) return;
                  if (castSkill(save, b, i)) { bump(); return; }
                  // v1.8.8 手动点技能没放出来给反馈，不再像没点中
                  addFloater(b, b.final && b.final.charmT > 0 ? "💗被魅惑中" : b.monster.finalBoss && b.final && b.final.invulnT > 0 && skill.mult > 0 && !skill.stun && !skill.shieldPct && !skill.healPct ? "💀无敌·技能保留" : (b.cds[i] ?? 0) > 0 ? "冷却中" : b.energy < skill.cost ? "能量不足" : "未就绪", "hero", "hurt");
                  bump();
                }} />
            ))}
            {!cls && <p className="col-span-5 text-center text-sm text-[var(--dim)]">先选择职业开始冒险</p>}
          </div>
          {(needleWorn || needleInBag) && (
            <button type="button"
              aria-label={needleInBag
                ? "定海神针在背包 点击去背包穿戴 穿戴后可主动释放群体晕眩3秒打断暴走 冷却30秒"
                : rampageWarn && needleReady
                  ? "立即释放定海神针群体晕眩3秒打断怪物暴走"
                  : needleReady
                    ? `主动释放定海神针群体晕眩${NEEDLE_ACTIVE.stun}秒打断暴走 冷却${NEEDLE_ACTIVE.cd}秒${rampageSoon ? ` 暴走${Math.ceil(b.rampageT)}秒后预警` : ""}`
                    : b.final && b.final.charmT > 0
                      ? `被魅惑中 ${b.final.charmT.toFixed(1)}秒 不能释放定海神针`
                      : b.needleCd > 0
                        ? `定海神针冷却中 ${Math.ceil(b.needleCd)}秒 群体晕眩${NEEDLE_ACTIVE.stun}秒`
                        : "定海神针等待怪物出现"}
              aria-pressed={needleReady}
              disabled={needleWorn && !needleReady}
              onClick={() => {
                if (needleInBag) {
                  setTab("bag");
                  setPanelMsg("🌊 定海神针在背包：点「穿戴」后，技能区下方会出现主动释放按钮——群体晕眩 3 秒打断怪物暴走，冷却 30 秒");
                  bump();
                  return;
                }
                if (pausedRef.current) return;
                if (castNeedleActive(save, b)) { bump(); return; }
                addFloater(b, b.needleCd > 0 ? `神针冷却 ${Math.ceil(b.needleCd)}秒` : "神针未就绪", "hero", "hurt");
                bump();
              }}
              className={`mt-2 w-full rounded-2xl px-3 py-2.5 text-center font-black shadow active:scale-[.99] disabled:opacity-70 ${
                rampageWarn && needleReady
                  ? "border-2 border-yellow-300 bg-red-600 text-white shadow-[0_0_18px_rgba(220,38,38,.8)]"
                  : needleReady
                    ? "border-2 border-[#f2b93c] bg-gradient-to-r from-[#ff4757] to-[#ff7a45] text-white"
                    : "bg-[var(--surface)] text-[var(--dim)]"}`}>
              <span className="block text-[15px] leading-tight">
                {needleInBag
                  ? "🌊 定海神针在背包 · 点此去穿戴"
                  : rampageWarn && needleReady
                    ? "⚠️ 立即释放定海神针 · 打断暴走！"
                    : needleReady
                      ? "🌊 定海神针 · 主动群体晕眩"
                      : b.final && b.final.charmT > 0
                        ? `💗 被魅惑中 ${b.final.charmT.toFixed(1)}秒 · 不能放神针`
                        : b.needleCd > 0
                          ? `🌊 定海神针冷却中 ${Math.ceil(b.needleCd)}秒`
                          : "🌊 定海神针 · 等待怪物"}
              </span>
              <span className="mt-0.5 block text-xs font-bold leading-tight opacity-90">
                {needleInBag
                  ? `穿戴后手动释放：全场晕眩 ${NEEDLE_ACTIVE.stun} 秒打断暴走 · 冷却 ${NEEDLE_ACTIVE.cd} 秒`
                  : b.needleStunT > 0
                    ? `全场晕眩中 ${b.needleStunT.toFixed(1)}秒 · 冷却 ${Math.ceil(b.needleCd)}秒`
                    : rampageWarn
                      ? needleReady ? `全场晕眩 ${NEEDLE_ACTIVE.stun} 秒 · 暴走 ${b.rampageWarnT.toFixed(1)}秒后结算` : `暴走 ${b.rampageWarnT.toFixed(1)}秒后结算 · 开护盾/治疗硬扛`
                      : rampageSoon
                        ? `全场晕眩 ${NEEDLE_ACTIVE.stun} 秒 · 冷却 ${NEEDLE_ACTIVE.cd} 秒 · 暴走 ${Math.ceil(b.rampageT)}秒后预警`
                        : `全场晕眩 ${NEEDLE_ACTIVE.stun} 秒打断暴走 · 冷却 ${NEEDLE_ACTIVE.cd} 秒 · 自动技能不代放`}
              </span>
            </button>
          )}
        </div>

        {/* v2.0.14 日志条固定高度：恒占 3 行、每行单行截断，内容一行/两行变化不再顶得屏幕上下跳 */}
        <ul className="mt-3 h-[54px] overflow-hidden text-xs leading-[18px] text-[var(--dim)]" aria-label="战斗日志">
          {[0, 1, 2].map((i) => (
            <li key={i} className="h-[18px] truncate">{b.log[i] ?? "\u00a0"}</li>
          ))}
        </ul>

        {/* 面板页签 */}
        <div className="mt-4 grid grid-cols-5 gap-1 sm:grid-cols-10" role="tablist" aria-label="面板">
          {([["gear", save.pendingReroll ? "装备·洗练待确认" : "装备"], ["bag", `背包${save.bag.length}`],
            ["pet", `伙伴${expReady ? `·${expReady}远征可领` : pet ? `·${pet.def.name}` : ""}`],
            ["skin", `衣橱${skinCount(save)}/${SKINS.length}`],
            ["daily", `悬赏${questClaimable + weeklyClaimable + festClaimable + (canSignin ? 1 : 0) + (patrolFree ? 1 : 0) ? `·${questClaimable + weeklyClaimable + festClaimable + (canSignin ? 1 : 0) + (patrolFree ? 1 : 0)}可领` : ""}`],
            ["dungeon", `龙宫·${dungeon.left}次`],
            ["talent", `天赋${talentPoints(save) > 0 ? `·${talentPoints(save)}` : ""}`],
            ["dex", `图鉴${dexCount(save)}`],
            ["achieve", `成就${claimable.length ? `·${claimable.length}` : ""}`],
            ["stats", "属性"]] as const).map(([key, label]) => (
            <button key={key} type="button" role="tab" aria-selected={tab === key}
              aria-label={key === "dex" ? `海洋生物图鉴 已点亮${dexCount(save)}/${SPECIES_KEYS.length}` : undefined}
              onClick={() => { setTab(key); setPanelMsg(""); setConfirmBag(null); setConfirmSellWorse(false); setConfirmReinc(false); setConfirmRecall(null); setConfirmForgeAll(false); }}
              className={`rounded-full px-0.5 py-2 text-[13px] font-bold sm:text-sm ${tab === key ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] text-[var(--dim)]"}`}>
              {label}
            </button>
          ))}
        </div>

        {tab === "gear" && (
          <section aria-label="已穿戴装备" className="mt-3">
            {rerollComparePanel()}
            {/* v2.5.0 装备等级上限随轮回档位：明示当前上限与下一档解锁 */}
            <p aria-label={`装备等级上限Lv${gearCapForReinc(save.reinc ?? 0)} 当前${reincName(save.reinc ?? 0)}档${(save.reinc ?? 0) >= REINC_MAX ? " 已满级" : ` 下一档${reincName((save.reinc ?? 0) + 1)}解锁Lv${gearCapForReinc((save.reinc ?? 0) + 1)}`}`}
              className="mt-2 rounded-2xl bg-[rgba(192,57,43,.10)] px-3 py-2 text-[13px] font-bold leading-relaxed text-[#c0392b]">
              ♻️ 装备等级上限 Lv{gearCapForReinc(save.reinc ?? 0)}（{reincName(save.reinc ?? 0)}档
              {(save.reinc ?? 0) > 0 ? ` · 新装备攻/血×${gearReincMult(save.reinc ?? 0).toFixed(2)}` : ""}）
              {(save.reinc ?? 0) >= REINC_MAX
                ? " · 已达满级上限 Lv500"
                : ` · 下一档【${reincName((save.reinc ?? 0) + 1)}】解锁 Lv${gearCapForReinc((save.reinc ?? 0) + 1)}`}
              <span className="block text-xs font-semibold text-[var(--dim)]">
                装备等级跟随关卡成长，深渊/天界/魔域掉落也不突破当前档上限——不打轮回搞不到更高级装备，100 级去龙宫面板打过终焉之战开启轮回解锁。
              </span>
            </p>
            <p className="mt-2 text-xs text-[var(--dim)]">点装备展开详情（品质/等级/套装/主副词条/战力），再点一次收起；强化、洗练与装备锁定都在详情下方（锁定防卖/分解/自动出售）。</p>
            <div className="mt-1.5 grid grid-cols-5 gap-2">
              {SLOT_KEYS.map((slot) => {
                const item = save.gear[slot];
                const mainRow = item ? itemStatRows(item).find((r) => r.isMain) : undefined;
                return (
                  <button key={slot} type="button"
                    aria-label={item ? `${enhSlot === slot ? "收起" : "查看"}${SLOTS[slot].name}${item.name}详情${isItemLocked(item) ? " 已锁定" : ""}` : `${SLOTS[slot].name} 空`}
                    aria-expanded={enhSlot === slot}
                    onClick={() => {
                      if (!item) {
                        setEnhSlot(null);
                        setEnhMsg(`${SLOTS[slot].name}还没装备，打怪掉落或去背包穿戴。`);
                        setEnhKind("");
                        return;
                      }
                      // 点装备展开/收起详情（v2.0.3，不再用连点触发强化防误触）
                      setEnhSlot(enhSlot === slot ? null : slot);
                      setEnhMsg("");
                      setEnhKind("");
                    }}
                    className={`rounded-2xl bg-[var(--surface)] p-1.5 text-center ${enhSlot === slot ? "ring-2 ring-[#f2b93c]" : ""}`}
                    style={item ? { boxShadow: `inset 0 0 0 2px ${RARITIES[item.rarity]?.color}` } : undefined}>
                    <img src={item ? itemImg(item) : SLOT_IMG[slot]} alt="" className={`mx-auto h-11 w-11 object-contain ${item ? "" : "opacity-30 grayscale"}`} />
                    <div className="truncate text-[11px] font-semibold">{item ? `${isItemLocked(item) ? "🔒" : ""}${item.name}` : SLOTS[slot].name}</div>
                    <div className="text-[11px] text-[var(--dim)]">{item ? `${RARITIES[item.rarity]?.name} Lv${item.lv} +${item.enh}${isItemLocked(item) ? " ·已锁定" : ""}` : "空"}</div>
                    <div className="whitespace-nowrap text-[10px] font-bold tabular-nums">
                      {item && mainRow ? `${STAT_NAMES[mainRow.key]}+${fmtStat(mainRow.key, mainRow.value)}` : item ? `战力${fmtNum(gearScore(item))}` : "—"}
                    </div>
                    <div className="text-[11px] text-[var(--dim)]">{item ? `战力 ${fmtNum(gearScore(item))}` : ""}</div>
                  </button>
                );
              })}
            </div>
            {/* 常驻强化提示框：材料/成功率/结果都留在这里，不被战斗日志刷掉。
                战斗每 100ms 重渲染，材料攒够或花掉时按钮可用状态自动刷新。 */}
            {(() => {
              const item = enhSlot ? save.gear[enhSlot] : null;
              const boxCls = enhKind === "ok"
                ? "border-[#43d17c] bg-[rgba(67,209,124,.12)]"
                : enhKind === "warn"
                  ? "border-[#e8574d] bg-[rgba(232,87,77,.10)]"
                  : item
                    ? "border-[#f2b93c] bg-[rgba(242,185,60,.13)]"
                    : "border-dashed border-[var(--border)] text-center text-[var(--dim)]";
              if (!item) {
                return (
                  <div id="jy-enhance" aria-label="强化提示"
                    className={`mt-2 rounded-2xl border-[1.5px] px-3 py-2.5 text-[13px] leading-relaxed ${boxCls}`}>
                    {enhMsg || "点上方已穿戴的装备，这里展开详情、强化预览与洗练"}
                  </div>
                );
              }
              const goldCost = enhanceGoldCost(item);
              const stoneCost = enhanceStoneCost(item);
              const xianliCost = enhanceXianliCost(item);
              const lackGold = save.gold < goldCost;
              const lackStones = save.stones < stoneCost;
              const lackXianli = (save.ng?.xianli ?? 0) < xianliCost;
              const maxed = item.enh >= ENH_CAP;
              const pendingThis = save.pendingReroll?.itemId === item.id;
              const noAffix = (RARITIES[item.rarity]?.affixes ?? 0) === 0;
              // 强化预览（v2.0.3）：全属性当前 → 强化后，逐行标提升量与百分比
              const curRows = itemStatRows(item);
              const nextVal = new Map(itemStatRows(item, item.enh + 1).map((r) => [r.key, r.value]));
              const scoreNow = gearScore(item);
              const scoreNext = gearScore(item, item.enh + 1);
              return (
                <div id="jy-enhance" aria-label="装备详情与强化"
                  className={`mt-2 rounded-2xl border-[1.5px] px-3 py-2.5 text-[13.5px] leading-relaxed ${boxCls}`}>
                  {enhMsg && <b className="mb-1 block">{enhMsg}</b>}
                  <div className="flex items-start gap-3">
                    <img src={itemImg(item)} alt="" className="h-14 w-14 shrink-0 object-contain" />
                    <div className="min-w-0 flex-1">
                      <div className="font-black" style={{ color: RARITIES[item.rarity]?.color }}>{item.name}</div>
                      {itemDetail(item)}
                    </div>
                  </div>
                  {maxed ? (
                    <p className="mt-2 font-bold">已强化到 +{ENH_CAP} 满级，全属性 +{ENH_CAP * 12}%</p>
                  ) : (
                    <>
                      <p className="mt-2.5 font-black">⬆️ 强化预览 +{item.enh} → +{item.enh + 1}
                        <span className="ml-1 text-xs font-semibold text-[var(--dim)]">每级全属性 +12%（按基础值计）</span>
                      </p>
                      <table aria-label="强化前后对比" className="mt-1 w-full text-sm tabular-nums">
                        <thead>
                          <tr className="text-left text-xs text-[var(--dim)]">
                            <th className="py-0.5 font-semibold">属性</th>
                            <th className="py-0.5 text-right font-semibold">当前</th>
                            <th className="py-0.5 text-right font-semibold">强化后</th>
                            <th className="py-0.5 text-right font-semibold">提升</th>
                          </tr>
                        </thead>
                        <tbody>
                          {curRows.map((r) => {
                            const nv = nextVal.get(r.key) ?? r.value;
                            const d = nv - r.value;
                            const pct = r.value > 0 ? (d / r.value) * 100 : 0;
                            return (
                              <tr key={r.key} className="border-t border-[var(--border)]/60">
                                <td className="py-1 font-semibold">
                                  {STAT_NAMES[r.key]}
                                  {r.isMain && <span className="ml-1 rounded bg-[#ff7a45] px-1 text-[11px] font-black text-white">主</span>}
                                </td>
                                <td className="py-1 text-right text-[var(--dim)]">+{fmtStat(r.key, r.value)}</td>
                                <td className="py-1 text-right font-bold">+{fmtStat(r.key, nv)}</td>
                                <td className="py-1 text-right font-black text-green-500">
                                  {fmtDelta(r.key, d)}（+{pct.toFixed(1)}%）
                                </td>
                              </tr>
                            );
                          })}
                          <tr className="border-t border-[var(--border)]">
                            <td className="py-1 font-black">战力</td>
                            <td className="py-1 text-right text-[var(--dim)]">{fmtNum(scoreNow)}</td>
                            <td className="py-1 text-right font-black">{fmtNum(scoreNext)}</td>
                            <td className="py-1 text-right font-black text-green-500">
                              +{fmtNum(scoreNext - scoreNow)}（+{scoreNow > 0 ? (((scoreNext - scoreNow) / scoreNow) * 100).toFixed(1) : "0.0"}%）
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      <p className="mt-1.5">
                        需 <b className={lackGold ? "text-[#e8574d]" : ""}>金币 {fmtNum(goldCost)}</b>（现有 {fmtNum(save.gold)}）
                        {" · "}<b className={lackStones ? "text-[#e8574d]" : ""}>强化石 {fmtNum(stoneCost)}</b>（现有 {fmtNum(save.stones)}）
                        {xianliCost > 0 && <>{" · "}<b className={lackXianli ? "text-[#e8574d]" : ""}>仙力 {fmtNum(xianliCost)}</b>（现有 {fmtNum(save.ng?.xianli ?? 0)}，天界胜利产出，花掉减少反哺）</>}
                        {" · "}成功率 <b>{Math.round(enhanceRate(item) * 100)}%</b>
                        {lackXianli ? "，去瑶池仙宫天界攒仙力" : lackStones ? "，分解装备可得强化石" : "；失败材料消耗、装备完好不掉级"}
                      </p>
                      <div className="mt-2 flex gap-2">
                        <button type="button" aria-label={`确认强化${item.name}`}
                          disabled={lackGold || lackStones || lackXianli || pendingThis}
                          onClick={() => enhance(item)}
                          className="flex-1 rounded-full bg-[#ff7a45] py-2 text-sm font-bold text-white disabled:opacity-50">
                          {pendingThis ? "先确认洗练" : lackGold || lackStones || lackXianli ? "材料不足" : `确认强化到 +${item.enh + 1}`}
                        </button>
                        <button type="button" aria-label="收起装备详情"
                          onClick={() => { setEnhSlot(null); setEnhMsg(""); setEnhKind(""); }}
                          className="flex-1 rounded-full bg-[var(--surface)] py-2 text-sm font-semibold">
                          收起详情
                        </button>
                      </div>
                    </>
                  )}
                  <button type="button"
                    aria-label={item.locked ? `解锁装备${item.name}` : `锁定装备${item.name} 防卖分解自动出售`}
                    aria-pressed={isItemLocked(item)}
                    onClick={() => toggleItemLock(item)}
                    className={`mt-2 w-full rounded-full py-2 text-sm font-black ${isItemLocked(item) ? "bg-[#334155] text-white" : "bg-[var(--surface)]"}`}>
                    {item.locked
                      ? "🔒 已锁定 · 点此解锁"
                      : item.artifact
                        ? "🔓 锁定神器（防手动卖/分解；自动处理本就不碰神器）"
                        : "🔓 锁定装备（防卖/分解/自动出售）"}
                  </button>
                  <button type="button"
                    aria-label={item.artifact ? `神器${item.name}不可洗练`
                      : noAffix ? `${item.name}普通品质无副词条不可洗练`
                      : pendingThis ? `${item.name}洗练待确认`
                      : `洗练词条${item.name}`}
                    disabled={!!item.artifact || noAffix || !!save.pendingReroll}
                    onClick={() => doReroll(item)}
                    className="mt-2 w-full rounded-full bg-[var(--surface)] py-2 text-sm font-bold disabled:opacity-50">
                    {item.artifact
                      ? "🔥 神器词条固定，不可洗练"
                      : noAffix
                        ? "普通品质无副词条，不可洗练"
                        : pendingThis
                          ? "🔮 洗练待确认（见新旧对比面板）"
                          : save.pendingReroll
                            ? "🔮 先处理上方待确认的洗练"
                            : `🔮 洗练副词条（${fmtNum(rerollCost(item).gold)}金币+${fmtNum(rerollCost(item).stones)}石，洗后可对比保留/还原）`}
                  </button>
                </div>
              );
            })()}
            <div className="mt-3 rounded-2xl bg-[var(--surface)] p-3 text-sm">
              <h3 className="font-black">区域套装</h3>
              <ul className="mt-1.5 space-y-1">
                {ZONES.map((zone, i) => (
                  <li key={zone.name} className={counts[i] ? "" : "text-[var(--dim)]"}>
                    <span className="font-bold">{zone.setName}套装 {counts[i]}/5</span>
                    <span className="text-xs">（{zone.name}掉落）{setBonusText(i)}</span>
                    {(counts[i] ?? 0) >= 2 && <span className="ml-1 rounded bg-green-500/20 px-1 text-xs font-bold text-green-600">2件已激活</span>}
                    {(counts[i] ?? 0) >= 4 && <span className="ml-1 rounded bg-green-500/20 px-1 text-xs font-bold text-green-600">4件已激活</span>}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {tab === "bag" && (
          <section aria-label="背包" className="mt-3">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-bold">背包 {save.bag.length}/{BAG_CAP}</span>
              <button type="button" aria-label="一键穿戴最强装备" onClick={equipBest}
                className="rounded-full bg-[#ff7a45] px-3 py-1.5 font-bold text-white">
                ⚔️ 一键穿戴最强
              </button>
              <button type="button" onClick={decomposeLow}
                disabled={!save.bag.some((i) => i.rarity <= 1 && !isAutoProtected(i))}
                className="rounded-full bg-[var(--accent)] px-3 py-1.5 font-bold text-[var(--on-accent)] disabled:opacity-40">
                一键分解普通+优秀
              </button>
              <button type="button" onClick={sellWorseBag}
                aria-label={confirmSellWorse ? "确认卖掉背包里不如身上的装备" : "一键卖掉背包里不如身上的装备"}
                disabled={!save.bag.some((i) => !isAutoProtected(i) && gearScore(i) <= gearScore(save.gear[i.slot]))}
                className={`rounded-full px-3 py-1.5 font-bold disabled:opacity-40 ${confirmSellWorse ? "bg-red-500 text-white" : "bg-[#334155] text-white"}`}>
                {confirmSellWorse ? "确认卖不如身上的" : "🪙 一键卖不如身上的"}
              </button>
            </div>
            {(() => {
              const dupArts = duplicateArtifacts(save);
              if (!dupArts.length) return null;
              const dupGold = dupArts.reduce((sum, i) => sum + sellPrice(i, save), 0);
              const dupStones = dupArts.reduce((sum, i) => sum + decomposeStones(i), 0);
              return (
                <div className="mt-2 flex flex-wrap items-center gap-2 rounded-2xl border-[1.5px] border-[#ff4757] bg-[rgba(255,71,87,.08)] px-3 py-2 text-sm">
                  <span className="font-black text-[#ff4757]">🔥 重复神器 {dupArts.length} 件占着背包</span>
                  <span className="text-xs text-[var(--dim)]">每种保留穿戴中/最强一件，锁定跳过</span>
                  <button type="button" onClick={() => cleanDuplicateArtifacts("sell")}
                    aria-label={confirmDupArt === "sell" ? `确认卖掉${dupArts.length}件重复神器` : `一键卖掉${dupArts.length}件重复神器`}
                    className={`rounded-full px-3 py-1.5 font-bold text-white ${confirmDupArt === "sell" ? "bg-red-600" : "bg-[#334155]"}`}>
                    {confirmDupArt === "sell" ? "确认卖重复神器" : `🪙 一键卖重复神器 +${fmtNum(dupGold)}`}
                  </button>
                  <button type="button" onClick={() => cleanDuplicateArtifacts("decompose")}
                    aria-label={confirmDupArt === "decompose" ? `确认分解${dupArts.length}件重复神器` : `一键分解${dupArts.length}件重复神器`}
                    className={`rounded-full px-3 py-1.5 font-bold text-white ${confirmDupArt === "decompose" ? "bg-red-600" : "bg-[#8e44ad]"}`}>
                    {confirmDupArt === "decompose" ? "确认分解重复神器" : `💎 一键分解重复神器 +${fmtNum(dupStones)}石`}
                  </button>
                </div>
              );
            })()}
            {/* v2.6.0 装备熔炼：3 件同部位同品质→1 件高一品质 */}
            {(() => {
              const groups = forgeGroups(save);
              return (
                <div className="mt-2 rounded-2xl border-[1.5px] border-[#ff7a45]/60 bg-[rgba(255,122,69,.07)] px-3 py-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-black text-[#c2410c]">🔥 装备熔炼</span>
                    <span className="text-xs text-[var(--dim)]">3 件同部位同品质 → 1 件高一品质（自动消耗战力最低 3 件，产物等级取最高件、强化清零；锁定/神器/传说不参与）</span>
                    <button type="button" onClick={doForgeAll} disabled={!groups.length}
                      aria-label={confirmForgeAll ? "确认一键熔炼全部可熔炼装备" : "一键熔炼全部可熔炼装备"}
                      className={`ml-auto shrink-0 rounded-full px-3 py-1.5 text-sm font-bold text-white disabled:opacity-40 ${confirmForgeAll ? "bg-red-500" : "bg-[#ff7a45]"}`}>
                      {confirmForgeAll ? "确认一键熔炼" : "一键熔炼全部"}
                    </button>
                  </div>
                  {groups.length ? (
                    <div className="mt-2 space-y-1.5">
                      {groups.map((g) => (
                        <div key={`${g.slot}-${g.rarity}`} className="flex flex-wrap items-center gap-2 rounded-xl bg-[var(--surface)] px-2.5 py-1.5 text-sm">
                          <span className="font-bold" style={{ color: RARITIES[g.rarity]?.color }}>
                            {RARITIES[g.rarity]?.name}{SLOTS[g.slot].name} ×{g.items.length}
                          </span>
                          <span className="text-xs text-[var(--dim)]">
                            → <b style={{ color: RARITIES[g.rarity + 1]?.color }}>{RARITIES[g.rarity + 1]?.name}{SLOTS[g.slot].name}</b> Lv{g.productLv} · 花费 🪙{fmtNum(g.cost)}
                          </span>
                          <button type="button" onClick={() => doForge(g.slot, g.rarity)}
                            aria-label={`熔炼3件${RARITIES[g.rarity]?.name}${SLOTS[g.slot].name}为1件${RARITIES[g.rarity + 1]?.name}${SLOTS[g.slot].name} 花费${fmtNum(g.cost)}金币${save.gold < g.cost ? " 金币不足" : ""}`}
                            className={`ml-auto shrink-0 rounded-full px-3 py-1 text-sm font-bold ${save.gold < g.cost ? "bg-[var(--bg)] text-[var(--dim)]" : "bg-[#ff7a45] text-white"}`}>
                            熔炼 3→1
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-1.5 text-xs text-[var(--dim)]">暂无可熔炼分组：凑齐 3 件同部位同品质（未锁定、非神器、传说以下）即可熔炼升品，重复装备不用只卖/分解了。</p>
                  )}
                </div>
              );
            })()}
            {panelMsg && (
              <p aria-label="背包提示" className="jy-sticky-tip sticky z-10 mt-2 rounded-2xl border-[1.5px] border-[#43d17c] bg-[var(--surface)] px-3 py-2 text-[13px] font-semibold shadow-md">{panelMsg}</p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-sm">
              <span className="text-[var(--dim)]">掉落自动出售：</span>
              {([[-1, "关闭"], [0, "普通及以下"], [1, "优秀及以下"], [2, "稀有及以下"], [AUTO_SELL_WORSE, "卖所有不如身上的"]] as const).map(([v, label]) => (
                <button key={v} type="button" aria-label={`自动出售${label}`} aria-pressed={save.autoSell === v}
                  onClick={() => {
                    save.autoSell = v;
                    setPanelMsg(v === AUTO_SELL_WORSE
                      ? "🪙 已开启「卖所有不如身上的」：新掉落战力≤已穿同部位自动卖掉；比身上好或空部位保留，锁定/神器永不自动卖。身上这套安心挂机"
                      : v === -1 ? "掉落自动出售已关闭，新装备都会弹窗/入包"
                      : `已开启自动出售「${label}」：该品质及以下新掉落自动卖掉，锁定/神器永不自动卖`);
                    persist(); bump();
                  }}
                  className={`rounded-full px-3 py-1 font-semibold ${save.autoSell === v ? "bg-[#ff7a45] text-white" : "bg-[var(--surface)] text-[var(--dim)]"}`}>
                  {label}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--dim)]">
              {save.autoSell === AUTO_SELL_WORSE
                ? "当前：卖所有不如身上的——新掉落战力≤已穿同部位自动卖；比身上好/空部位保留。点装备旁「锁定」可保护想留的装备。"
                : "「卖所有不如身上的」适合穿着当前套挂机：不如已穿同部位的掉落全自动卖，比身上好的才保留。锁定装备永不自动卖/分解。"}
            </p>
            <div className="mt-3 space-y-2">
              {save.bag.length === 0 && <p className="text-sm text-[var(--dim)]">背包是空的，打怪会掉装备。</p>}
              <p className="text-xs text-[var(--dim)]">🔒锁定装备全部排最前，其余按战力从高到低（▲绿=比身上好 ▼红=比身上差）。点装备展开详情，与当前已穿同部位逐行对比。</p>
              {/* v2.5.4 背包排序：锁定件全部排上面，锁定组/未锁定组内
                  再按原逻辑战力从高到低（玩家反馈想先看到锁定的） */}
              {[...save.bag].sort((x, y) =>
                Number(isItemLocked(y)) - Number(isItemLocked(x)) || gearScore(y) - gearScore(x)).map((item) => {
                const diff = gearScore(item) - gearScore(save.gear[item.slot]);
                const expanded = bagPick === item.id;
                const pendingThis = save.pendingReroll?.itemId === item.id;
                return (
                  <div key={item.id} className={`rounded-2xl bg-[var(--surface)] p-2.5 ${expanded ? "ring-2 ring-[#f2b93c]" : ""}`}>
                  {/* v2.0.19 背包行防竖排：装备信息整行在上、操作按钮换行在下，
                      按钮再多也不挤压左侧文字（此前窄屏文字被挤成一字一行） */}
                  <div className="flex flex-col gap-2">
                    <button type="button"
                      aria-label={`${expanded ? "收起" : "查看"}${item.name}详情`}
                      aria-expanded={expanded}
                      onClick={() => setBagPick(expanded ? null : item.id)}
                      className="flex w-full min-w-0 items-center gap-2.5 text-left">
                      <img src={itemImg(item)} alt="" className="h-12 w-12 shrink-0 object-contain" />
                      <span className="min-w-0 flex-1 break-words">
                        <span className="block text-sm leading-snug">{itemLine(item)}
                          <span className={`ml-1 font-bold ${diff > 0 ? "text-green-500" : diff < 0 ? "text-red-400" : "text-[var(--dim)]"}`}>
                            {diff > 0 ? `▲${fmtNum(diff)}` : diff < 0 ? `▼${fmtNum(-diff)}` : "—"}
                          </span>
                          <span className="ml-1 text-xs font-bold text-[var(--accent)]">{expanded ? "收起▴" : "详情▾"}</span>
                          {pendingThis && <span className="ml-1 rounded bg-[#9b59d0] px-1 text-[11px] font-black text-white">洗练待确认</span>}
                        </span>
                        <span className="block text-xs leading-snug text-[var(--dim)]">{SLOTS[item.slot].name} · {itemStats(item)}</span>
                      </span>
                    </button>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button type="button" aria-label={`穿戴${item.name}`} onClick={() => equipItem(item, true)}
                        className="rounded-full bg-[var(--accent)] px-3.5 py-1 text-sm font-bold text-[var(--on-accent)]">穿戴</button>
                      <button type="button"
                        aria-label={item.locked ? `解锁装备${item.name}` : `锁定装备${item.name} 防卖分解自动出售`}
                        aria-pressed={isItemLocked(item)}
                        onClick={() => toggleItemLock(item)}
                        className={`rounded-full px-3 py-1 text-xs font-black ${isItemLocked(item) ? "bg-[#334155] text-white" : "bg-[var(--bg)]"}`}>
                        {item.locked ? "🔒已锁定·解锁" : "🔓锁定"}
                      </button>
                      <button type="button"
                          aria-label={isItemLocked(item) ? `${item.name}已锁定不可卖`
                            : confirmBag?.id === item.id && confirmBag.action === "sell"
                            ? `确认卖掉${item.name}` : `卖掉${item.name}`}
                          onClick={() => {
                            if (isItemLocked(item)) {
                              setPanelMsg(`🔒 「${item.name}」已锁定，不可卖、不可分解，先点「解锁」再处理`);
                              bump(); return;
                            }
                            if (pendingThis) {
                              setPanelMsg(`「${item.name}」有洗练待确认，先去装备页选保留/还原，再卖`);
                              bump(); return;
                            }
                            if (item.rarity >= 4 && !(confirmBag?.id === item.id && confirmBag.action === "sell")) {
                              setConfirmBag({ id: item.id, action: "sell" });
                              setPanelMsg(item.artifact
                                ? artifactCopyCount(save, item.artifact) <= 1
                                  ? `⚠️ 「${item.name}」是最后一件神器，卖掉后${item.artifact === "needle" ? "可再次参加定海神针试炼重新获得" : ARTIFACTS[item.artifact].costTide ? "可用潮晶重新兑换" : "可等专武掉落或10碎片兑换"}，再点一次「确认卖」执行`
                                  : `⚠️ 神器「${item.name}」共 ${artifactCopyCount(save, item.artifact)} 件，卖掉这一件不影响保留件，再点一次「确认卖」执行`
                                : `⚠️ ${item.name} 是${RARITIES[item.rarity]?.name}装备，再点一次「确认卖」才会卖掉`);
                              bump(); return;
                            }
                            setConfirmBag(null);
                            const price = sellPrice(item, save);
                            save.gold += price;
                            save.counters.goldEarned += price;
                            save.bag = save.bag.filter((i) => i.id !== item.id);
                            setPanelMsg(`🪙 已卖掉 ${item.name}，金币+${fmtNum(price)}（背包 ${save.bag.length}/${BAG_CAP}）`);
                            playSound("coin", save.sound);
                            persist(true); bump();
                          }}
                          className={`rounded-full px-2 py-1 text-xs font-semibold ${confirmBag?.id === item.id && confirmBag.action === "sell" ? "bg-red-500 text-white" : "bg-[var(--bg)]"}`}>
                          {isItemLocked(item) ? "🔒锁定" : confirmBag?.id === item.id && confirmBag.action === "sell" ? "确认卖" : `卖🪙${fmtNum(sellPrice(item, save))}`}
                        </button>
                        <button type="button"
                          aria-label={isItemLocked(item) ? `${item.name}已锁定不可分解`
                            : confirmBag?.id === item.id && confirmBag.action === "decompose"
                            ? `确认分解${item.name}` : `分解${item.name}`}
                          onClick={() => {
                            if (isItemLocked(item)) {
                              setPanelMsg(`🔒 「${item.name}」已锁定，不可分解、不可卖，先点「解锁」再处理`);
                              bump(); return;
                            }
                            if (pendingThis) {
                              setPanelMsg(`「${item.name}」有洗练待确认，先去装备页选保留/还原，再分解`);
                              bump(); return;
                            }
                            if (item.rarity >= 4 && !(confirmBag?.id === item.id && confirmBag.action === "decompose")) {
                              setConfirmBag({ id: item.id, action: "decompose" });
                              setPanelMsg(item.artifact
                                ? artifactCopyCount(save, item.artifact) <= 1
                                  ? `⚠️ 「${item.name}」是最后一件神器，分解后${item.artifact === "needle" ? "可再次参加定海神针试炼重新获得" : ARTIFACTS[item.artifact].costTide ? "可用潮晶重新兑换" : "可等专武掉落或10碎片兑换"}，再点一次「确认分解」执行`
                                  : `⚠️ 神器「${item.name}」共 ${artifactCopyCount(save, item.artifact)} 件，分解这一件不影响保留件，再点一次「确认分解」执行`
                                : `⚠️ ${item.name} 是${RARITIES[item.rarity]?.name}装备，再点一次「确认分解」才会分解`);
                              bump(); return;
                            }
                            setConfirmBag(null);
                            decomposeBagItem(item);
                          }}
                          className={`rounded-full px-2 py-1 text-xs font-semibold ${confirmBag?.id === item.id && confirmBag.action === "decompose" ? "bg-red-500 text-white" : "bg-[var(--bg)]"}`}>
                          {isItemLocked(item) ? "🔒锁定" : confirmBag?.id === item.id && confirmBag.action === "decompose" ? "确认分解" : `分解💎${fmtNum(decomposeStones(item))}`}
                      </button>
                    </div>
                  </div>
                  {expanded && (
                    <div className="mt-2 border-t border-[var(--border)] pt-2">
                      <p className="mb-1 text-xs font-bold text-[var(--dim)]">
                        {save.gear[item.slot]
                          ? `与当前已穿「${save.gear[item.slot]?.name}」（战力 ${fmtNum(gearScore(save.gear[item.slot]))}）对比：`
                          : "当前部位为空，穿上即生效："}
                      </p>
                      {itemDetail(item, save.gear[item.slot])}
                    </div>
                  )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {tab === "pet" && (
          <section aria-label="伙伴面板" className="mt-3 rounded-2xl bg-[var(--surface)] p-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-black">🐾 伙伴</h3>
              <span aria-label={`珍珠 ${fmtNum(save.pearls)} 伙伴碎片 ${fmtNum(save.petShards)}`} className="text-sm font-bold text-[#c98a1b]">
                珍珠 {fmtNum(save.pearls)} · 伙伴碎片 {fmtNum(save.petShards)}
              </span>
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--dim)]">
              伙伴在舞台左下陪打，每 2.8 秒攻击一次（主人攻击的 25%+3%/级）并提供被动。
              Lv{PET_AWAKEN_LV} 觉醒：被动与陪打伤害 ×1.5。满级可升星抬等级上限（1星20→5星60，每星被动/陪打+20%），
              升星花费：2星 15珍珠+5碎片、3星 30+10、4星 60+20、5星 100+40。
              🌟<b>超进化</b>：5星Lv60满级后花 {PET_EVO_COST.pearls} 珍珠+{PET_EVO_COST.shards} 碎片超进化，
              解锁 <b>100 级</b>上限+专属技能+新立绘，被动/陪打再 ×1.3（60级后半效成长）：
              泡泡群体护盾、岚岚群体嘲讽、派星群体冰冻、墨墨群体中毒、慢慢群体诅咒、跳跳群体治疗/复活。
              伙伴碎片来源：每日悬赏每个+2、Boss 50% 掉 1、黄金怪必掉 1、龙宫通关+3、裂缝通关+2、魔域魔王层里程碑。
              珍珠来自 Boss（+2）、黄金怪（+3）、每日悬赏与七日签到。
            </p>
            {panelMsg && (
              <p aria-label="伙伴提示" className="jy-sticky-tip sticky z-10 mt-2 rounded-2xl border-[1.5px] border-[#43d17c] bg-[var(--surface)] px-3 py-2 text-[13px] font-semibold shadow-md">{panelMsg}</p>
            )}
            <div className="mt-3 grid grid-cols-3 gap-2">
              {PETS.map((def) => {
                const unlocked = petUnlocked(save, def);
                const lv = Math.max(1, save.pet.lv[def.id] ?? 1);
                const star = Math.max(1, Math.min(PET_MAX_STAR, save.pet.star?.[def.id] ?? 1));
                const evo = (save.pet.evo?.[def.id] ?? 0) > 0;
                const maxLv = petMaxLv(star, evo ? 1 : 0);
                const active = save.pet.id === def.id;
                const cost = petUpgradeCost(lv);
                const starCost = petStarCost(star);
                const lack = save.pearls < cost.pearls || save.gold < cost.gold;
                const lackStar = save.pearls < starCost.pearls || save.petShards < starCost.shards;
                return (
                  <div key={def.id}
                    className={`flex flex-col items-center gap-1 rounded-2xl bg-[var(--bg)] px-1.5 py-2.5 text-center text-xs ${active ? "ring-2 ring-[#f2b93c]" : ""} ${unlocked ? "" : "opacity-75"}`}>
                    {unlocked ? (
                      <img src={MON_IMG[evo ? def.evoSprite : def.sprite]} alt={`${evo ? def.evoName : def.name}·${def.species}`}
                        className={`${evo ? "h-16 w-16 drop-shadow-[0_0_8px_rgba(255,122,69,.8)]" : "h-14 w-14"} object-contain`} />
                    ) : (
                      <span aria-hidden="true" className="flex h-14 w-14 items-center justify-center text-4xl font-black text-[var(--dim)] opacity-45">?</span>
                    )}
                    <b className="text-[13px]">{unlocked ? (evo ? `${def.evoName} · 超进化` : `${def.name} · ${def.species}`) : "???"}</b>
                    <span className="leading-snug text-[var(--dim)]">
                      {unlocked
                        ? `${"★".repeat(star)} Lv${lv}/${maxLv}${lv >= PET_AWAKEN_LV ? " ✨觉醒" : ""} ${def.desc}${lv >= PET_AWAKEN_LV ? "（×1.5）" : lv >= PET_AWAKEN_LV - 2 ? `（Lv${PET_AWAKEN_LV}觉醒）` : ""}${evo ? `；${def.evoSkill.icon}【${def.evoSkill.name}】${def.evoSkill.desc}` : star >= PET_MAX_STAR ? `；Lv60满级可超进化为「${def.evoName}」【${def.evoSkill.name}】` : ""}`
                        : `到达第 ${def.unlockStage} 关解锁`}
                    </span>
                    {unlocked && (
                      <>
                        <button type="button" aria-label={active ? `${def.name}出战中` : expeditionOf(save, def.id) ? `${def.name}远征中不能出战` : `让${def.name}出战`}
                          disabled={active || !!expeditionOf(save, def.id)} onClick={() => choosePet(def.id)}
                          className="mt-1 w-full rounded-full bg-[#ff7a45] px-2 py-1.5 font-bold text-white disabled:bg-[var(--border)] disabled:text-[var(--dim)]">
                          {active ? "出战中" : expeditionOf(save, def.id) ? "🧭 远征中" : "出战"}
                        </button>
                        {lv >= maxLv ? (
                          evo ? (
                            <button type="button" disabled aria-label={`${def.evoName}已超进化满级100级`}
                              className="w-full rounded-full bg-[var(--surface)] px-2 py-1.5 font-bold text-[#c2410c]">🌟 超进化满级 Lv100</button>
                          ) : star >= PET_MAX_STAR ? (
                            <button type="button"
                              aria-label={`超进化伙伴${def.name}为${def.evoName} 需${PET_EVO_COST.pearls}珍珠${PET_EVO_COST.shards}伙伴碎片 解锁100级和专属技能${def.evoSkill.name}${save.pearls < PET_EVO_COST.pearls || save.petShards < PET_EVO_COST.shards ? " 材料不足" : ""}`}
                              onClick={() => evoPet(def.id)}
                              className={`w-full rounded-full px-2 py-1.5 font-black ${save.pearls < PET_EVO_COST.pearls || save.petShards < PET_EVO_COST.shards ? "bg-[var(--surface)] text-[var(--dim)]" : "bg-gradient-to-r from-[#ff7a45] to-[#f2b93c] text-white"}`}>
                              🌟 超进化 {PET_EVO_COST.pearls}珍珠+{PET_EVO_COST.shards}碎片（上限→100）
                            </button>
                          ) : (
                            <button type="button"
                              aria-label={`升星伙伴${def.name}到${star + 1}星 需${starCost.pearls}珍珠${starCost.shards}伙伴碎片 等级上限${petMaxLv(star + 1)}${lackStar ? " 材料不足" : ""}`}
                              onClick={() => starPet(def.id)}
                              className={`w-full rounded-full px-2 py-1.5 font-bold ${lackStar ? "bg-[var(--surface)] text-[var(--dim)]" : "bg-[#f2b93c] text-[#7a4d00]"}`}>
                              升{star + 1}星 {starCost.pearls}珍珠+{starCost.shards}碎片（上限→{petMaxLv(star + 1)}）
                            </button>
                          )
                        ) : (
                          <button type="button"
                            aria-label={`升级伙伴${def.name} 需${cost.pearls}珍珠${fmtNum(cost.gold)}金币${lack ? " 材料不足" : ""}`}
                            onClick={() => upgradePet(def.id)}
                            className={`w-full rounded-full px-2 py-1.5 font-bold ${lack ? "bg-[var(--surface)] text-[var(--dim)]" : "bg-[var(--accent)] text-[var(--on-accent)]"}`}>
                            升级 {cost.pearls}珍珠+{fmtNum(cost.gold)}金
                          </button>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            {/* v2.6.0 伙伴远征派遣：闲置伙伴派往六海域，离线走表 */}
            <div className="mt-4 border-t border-[var(--border)] pt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-black">🧭 伙伴远征（{(save.expeditions ?? []).length}/{expeditionSlots(save)} 队）</h4>
                <span className="text-xs font-bold text-[var(--dim)]">出战伙伴不能远征 · 45 关后 3 队</span>
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-[var(--dim)]">
                把闲置伙伴派往已通关海域寻宝，1/4/8 小时后领取（离线也照常走表）。
                各海域产出不同，伙伴等级/星级/超进化越高奖励倍率越高（派遣时锁定，最高×2.5）；
                金币经验按当前关收入结算。提前召回没有奖励。
              </p>
              {(save.expeditions ?? []).length > 0 && (
                <div className="mt-2 space-y-1.5">
                  {(save.expeditions ?? []).map((exp) => {
                    const def = PETS.find((p) => p.id === exp.petId);
                    if (!def) return null;
                    const ready = Date.now() >= exp.endAt;
                    const leftMs = Math.max(0, exp.endAt - Date.now());
                    const leftText = leftMs >= 3600000
                      ? `${Math.floor(leftMs / 3600000)}小时${Math.floor((leftMs % 3600000) / 60000)}分`
                      : `${Math.max(1, Math.ceil(leftMs / 60000))}分钟`;
                    const preview = expeditionReward(save, exp.zone, exp.hours, exp.mult);
                    return (
                      <div key={exp.petId} className={`flex flex-wrap items-center gap-2 rounded-2xl px-3 py-2 ${ready ? "bg-[rgba(67,209,124,.14)] ring-1 ring-[#43d17c]" : "bg-[var(--bg)]"}`}>
                        <img src={MON_IMG[(save.pet.evo?.[def.id] ?? 0) > 0 ? def.evoSprite : def.sprite]} alt={`${def.name}远征`} className="h-10 w-10 object-contain" />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold">{def.name} · {EXPEDITION_ZONES[exp.zone]?.name} {exp.hours}小时
                            <span className="ml-2 font-semibold text-[var(--dim)]">{ready ? "🎁 已归来" : `剩 ${leftText}`}</span>
                          </div>
                          <div className="text-xs text-[var(--dim)]">预计 {expeditionRewardText(preview)}（倍率×{exp.mult.toFixed(2)}）</div>
                        </div>
                        {ready ? (
                          <button type="button" aria-label={`领取${def.name}远征奖励`} onClick={() => claimExpeditionReward(def.id)}
                            className="shrink-0 rounded-full bg-[#43d17c] px-4 py-1.5 font-bold text-white">领取</button>
                        ) : (
                          <button type="button" aria-label={confirmRecall === def.id ? `确认召回${def.name} 无奖励` : `召回${def.name} 无奖励`}
                            onClick={() => recallExpeditionPet(def.id)}
                            className={`shrink-0 rounded-full px-3 py-1.5 text-sm font-bold ${confirmRecall === def.id ? "bg-red-500 text-white" : "bg-[var(--surface)] text-[var(--dim)]"}`}>
                            {confirmRecall === def.id ? "确认召回" : "召回"}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="远征海域">
                {EXPEDITION_ZONES.map((z, i) => {
                  const unlocked = expeditionZoneUnlocked(save, i);
                  return (
                    <button key={z.name} type="button" disabled={!unlocked}
                      aria-label={unlocked ? `远征海域${z.name} 产出${z.desc}` : `远征海域${z.name}未解锁 到达第${z.unlockStage}关解锁`}
                      aria-pressed={expZone === i} onClick={() => setExpZone(i)}
                      className={`rounded-full px-3 py-1.5 text-sm font-bold disabled:opacity-45 ${expZone === i && unlocked ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--bg)] text-[var(--dim)]"}`}>
                      {unlocked ? `${z.name}·${z.desc}` : `🔒${z.name}（${z.unlockStage}关）`}
                    </button>
                  );
                })}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5" role="group" aria-label="远征时长">
                <span className="text-sm text-[var(--dim)]">时长：</span>
                {EXPEDITION_HOURS.map((h) => (
                  <button key={h} type="button" aria-label={`远征时长${h}小时`} aria-pressed={expHours === h}
                    onClick={() => setExpHours(h)}
                    className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${expHours === h ? "bg-[#ff7a45] text-white" : "bg-[var(--bg)] text-[var(--dim)]"}`}>
                    {h} 小时
                  </button>
                ))}
              </div>
              <div className="mt-2 space-y-1.5">
                {PETS.filter((def) => petUnlocked(save, def) && save.pet.id !== def.id && !expeditionOf(save, def.id)).map((def) => {
                  const mult = petExpeditionMult(save, def.id);
                  const preview = expeditionReward(save, expZone, expHours, mult);
                  const full = (save.expeditions ?? []).length >= expeditionSlots(save);
                  return (
                    <div key={def.id} className="flex flex-wrap items-center gap-2 rounded-2xl bg-[var(--bg)] px-3 py-2">
                      <img src={MON_IMG[(save.pet.evo?.[def.id] ?? 0) > 0 ? def.evoSprite : def.sprite]} alt={def.name} className="h-10 w-10 object-contain" />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold">{def.name} <span className="font-semibold text-[var(--dim)]">倍率×{mult.toFixed(2)}</span></div>
                        <div className="text-xs text-[var(--dim)]">去{EXPEDITION_ZONES[expZone]?.name} {expHours} 小时预计 {expeditionRewardText(preview)}</div>
                      </div>
                      <button type="button" disabled={full}
                        aria-label={`派遣${def.name}远征${EXPEDITION_ZONES[expZone]?.name}${expHours}小时${full ? " 远征队已满" : ""}`}
                        onClick={() => dispatchExpedition(def.id)}
                        className="shrink-0 rounded-full bg-[var(--accent)] px-4 py-1.5 font-bold text-[var(--on-accent)] disabled:opacity-40">
                        {full ? "队已满" : "派遣"}
                      </button>
                    </div>
                  );
                })}
                {PETS.filter((def) => petUnlocked(save, def) && save.pet.id !== def.id && !expeditionOf(save, def.id)).length === 0 && (
                  <p className="text-xs leading-relaxed text-[var(--dim)]">
                    暂无闲置伙伴可派遣：出战伙伴陪打中、其余伙伴远征中或未解锁（伙伴在 5/15/25/35/45/55 关解锁）。
                    解锁第 2 只伙伴后就能派它远征了。
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        {tab === "skin" && (
          <section aria-label="鲸鱼娘衣橱面板" className="mt-3 rounded-2xl bg-[var(--surface)] p-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-black">👗 鲸鱼娘衣橱（{skinCount(save)}/{SKINS.length}）</h3>
              <span aria-label={`霓裳碎片 ${fmtNum(save.silk || 0)} 归墟潮晶 ${fmtNum(save.tide || 0)}`} className="text-sm font-bold text-[#c98a1b]">
                霓裳碎片 {fmtNum(save.silk || 0)} · 🌊潮晶 {fmtNum(save.tide || 0)}
              </span>
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--dim)]">
              每收集 1 套攻击/生命+1%（当前+{skinCount(save)}%），穿戴另有专属加成，舞台立绘随之更换。
              霓裳碎片来自龙宫通关+5、裂缝通关+4；v2.1.0 新装（星潮歌姬/鲸落守望/归墟祭司/混沌轮回）
              另需归墟潮晶（杀归墟异兽掉，龙宫面板可看来源）；部分皮肤需先达成解锁条件。
            </p>
            {panelMsg && (
              <p aria-label="衣橱提示" className="jy-sticky-tip sticky z-10 mt-2 rounded-2xl border-[1.5px] border-[#43d17c] bg-[var(--surface)] px-3 py-2 text-[13px] font-semibold shadow-md">{panelMsg}</p>
            )}
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SKINS.map((skin) => {
                const has = !!save.skins[skin.id];
                const worn = save.skin === skin.id;
                const unlocked = skinUnlocked(save, skin);
                const lack = (save.silk || 0) < skin.cost || (save.tide || 0) < (skin.costTide ?? 0);
                return (
                  <div key={skin.id}
                    className={`flex flex-col items-center gap-1 rounded-2xl bg-[var(--bg)] px-1.5 py-2.5 text-center text-xs ${worn ? "ring-2 ring-[#f2b93c]" : ""}`}>
                    <img src={save.cls ? SKIN_IMG[skin.id]?.[save.cls] : SKIN_IMG[skin.id]?.warrior}
                      alt={`皮肤${skin.name}`} className="h-28 object-contain" />
                    <b className="text-[13px]">{skin.name}{worn ? " · 穿戴中" : ""}</b>
                    <span className="leading-snug text-[var(--dim)]">{skin.desc} · {skin.modDesc}</span>
                    {has ? (
                      worn ? (
                        <button type="button" aria-label={`卸下皮肤${skin.name}`} onClick={() => wearSkin(null)}
                          className="mt-1 w-full rounded-full bg-[var(--surface)] px-2 py-1.5 font-bold text-[var(--dim)]">卸下</button>
                      ) : (
                        <button type="button" aria-label={`穿戴皮肤${skin.name}`} onClick={() => wearSkin(skin.id)}
                          className="mt-1 w-full rounded-full bg-[#ff7a45] px-2 py-1.5 font-bold text-white">穿戴</button>
                      )
                    ) : unlocked ? (
                      <button type="button"
                        aria-label={`兑换皮肤${skin.name} 需${skin.cost}霓裳碎片${skin.costTide ? `和${skin.costTide}归墟潮晶` : ""}${lack ? " 材料不足" : ""}`}
                        onClick={() => buySkin(skin.id)}
                        className={`mt-1 w-full rounded-full px-2 py-1.5 font-bold ${lack ? "bg-[var(--surface)] text-[var(--dim)]" : "bg-[#f2b93c] text-[#7a4d00]"}`}>
                        兑换 {skin.cost} 霓裳{skin.costTide ? ` + ${skin.costTide} 潮晶` : "碎片"}
                      </button>
                    ) : (
                      <button type="button" disabled aria-label={`皮肤${skin.name}未解锁 需${skin.cond}`}
                        className="mt-1 w-full rounded-full bg-[var(--surface)] px-2 py-1.5 font-bold text-[var(--dim)]">
                        🔒 {skin.cond}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {tab === "daily" && (
          <section aria-label="每日悬赏面板" className="mt-3 rounded-2xl bg-[var(--surface)] p-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-black">📜 每日悬赏</h3>
              <span className="text-sm text-[var(--dim)]">每天 0 点刷新 · 珍珠 {fmtNum(save.pearls)}</span>
            </div>
            {panelMsg && (
              <p aria-label="悬赏提示" className="jy-sticky-tip sticky z-10 mt-2 rounded-2xl border-[1.5px] border-[#43d17c] bg-[var(--surface)] px-3 py-2 text-[13px] font-semibold shadow-md">{panelMsg}</p>
            )}
            {/* v2.5.4 跨年活动区：悬赏页最上方，横幅入口点开滚动定位到这里 */}
            {festShow && (
              <div ref={festivalRef} className="jy-scroll-anchor mt-3 overflow-hidden rounded-2xl ring-2 ring-[#ff4757]/60">
                <img src={expansionBanner} alt="资料片《跨海迎新》宣传图：鲸鱼娘举着金色龙宫扫荡券，伙伴们抱着礼物，龙宫大门敞开白龙迎客"
                  className="w-full object-cover" />
                <div className="bg-[rgba(255,71,87,.07)] p-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-black text-[#d63031]">🎆 资料片《跨海迎新》· 龙宫闹春</h4>
                    <span className="text-xs font-bold text-[var(--dim)]">
                      {festOn
                        ? `12月31日-1月7日 · 第${festivalDayIndex(festToday)}/8天 · 活动剩${festCountdown}`
                        : `12月31日 0点开启 · 还剩${festCountdown} · 先看好目标`}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--dim)]">
                    资料片活动延长到 1 月 7 日共 8 天：每天 3 个迎新目标+登录礼（登录礼含🧹龙宫扫荡券+1），
                    进度与悬赏同时累计（免打扰跳过的奇遇也计深海烟火）。活动期间龙宫每日次数+2（3→5），
                    通关龙宫（手动+扫荡）累计 5/15/30 次领龙宫闹春大奖。8 天全勤珍珠约 304、伙伴碎片约 80、扫荡券约 17；
                    任意 1 天 3 目标全完成解锁纪念成就【跨海迎新】。里程碑请在活动结束前领取。
                    {(save.festival?.fullDays ?? 0) > 0 ? `已全勤 ${save.festival?.fullDays} 天🎆` : ""}
                  </p>
                  {(() => {
                    const fest = festOn ? ensureFestival(save, festToday) : null;
                    const loginClaimed = !!fest?.loginClaimed.includes(festToday);
                    const reward = festivalReward(save);
                    return (
                      <div className="mt-2 space-y-2">
                        <div className={`flex items-center gap-3 rounded-2xl bg-[var(--surface)] p-3 ${loginClaimed ? "opacity-55" : ""}`}>
                          <div className="min-w-0 flex-1">
                            <div className="font-bold">{loginClaimed ? "✅ " : "🧧 "}每日登录礼
                              <span className="ml-2 text-sm font-semibold text-[var(--dim)]">{festOn ? (loginClaimed ? "今日已领" : "今日可领") : "12月31日开启"}</span>
                            </div>
                            <div className="text-xs text-[var(--dim)]">活动期间每天进游戏领一次 · 珍珠+{FESTIVAL.loginPearls} 🐾伙伴碎片+{FESTIVAL.loginPetShards} 🧹龙宫扫荡券+{FESTIVAL.loginSweep}</div>
                          </div>
                          <button type="button" aria-label={loginClaimed ? "跨海迎新登录礼今日已领取" : "领取跨海迎新登录礼"}
                            disabled={!festOn || loginClaimed} onClick={claimFestivalLoginReward}
                            className="shrink-0 rounded-full bg-[#ff4757] px-4 py-1.5 font-bold text-white disabled:opacity-40">
                            {loginClaimed ? "已领取" : festOn ? "领取" : "未开启"}
                          </button>
                        </div>
                        {(() => {
                          const giftClaimed = !!fest?.giftClaimed;
                          return (
                            <div className={`flex items-center gap-3 rounded-2xl bg-[rgba(242,185,60,.16)] p-3 ring-1 ring-[#f2b93c]/60 ${giftClaimed ? "opacity-55" : ""}`}>
                              <div className="min-w-0 flex-1">
                                <div className="font-bold">{giftClaimed ? "✅ " : "🎁 "}资料片礼包
                                  <span className="ml-2 text-sm font-semibold text-[var(--dim)]">{festOn ? (giftClaimed ? "已领取" : "可领取 · 只领一次") : "12月31日开启"}</span>
                                </div>
                                <div className="text-xs text-[var(--dim)]">🧹龙宫扫荡券+{FESTIVAL.giftSweep} 珍珠+{FESTIVAL.giftPearls} 🐾伙伴碎片+{FESTIVAL.giftPetShards} · 扫荡券在龙宫面板一键领整套通关奖励</div>
                              </div>
                              <button type="button" aria-label={giftClaimed ? "资料片礼包已领取" : "领取资料片礼包 扫荡券2珍珠18伙伴碎片6"}
                                disabled={!festOn || giftClaimed} onClick={claimFestivalGiftReward}
                                className="shrink-0 rounded-full bg-[#f2b93c] px-4 py-1.5 font-black text-[#7a4d00] disabled:opacity-40">
                                {giftClaimed ? "已领取" : festOn ? "领取" : "未开启"}
                              </button>
                            </div>
                          );
                        })()}
                        {FESTIVAL_MILESTONES.map((m) => {
                          const prog = fest?.dungeonClears ?? 0;
                          const claimed = !!fest?.milestoneClaimed?.[m.id];
                          const done = festOn && prog >= m.need;
                          return (
                            <div key={m.id} className={`flex items-center gap-3 rounded-2xl bg-[var(--surface)] p-3 ${claimed ? "opacity-55" : ""}`}>
                              <div className="min-w-0 flex-1">
                                <div className="font-bold">{claimed ? "✅ " : done ? "🎁 " : "🐉 "}龙宫闹春 · 通关龙宫 {m.need} 次
                                  <span className="ml-2 text-sm font-semibold text-[var(--dim)]">{Math.min(prog, m.need)}/{m.need}</span>
                                </div>
                                <div className="text-xs text-[var(--dim)]">
                                  活动期间手动+扫荡通关累计 · 奖励 珍珠+{m.pearls} 🧹扫荡券+{m.sweep}{m.tide ? ` 🌊潮晶+${m.tide}` : ""}{m.silk ? ` 👗霓裳碎片+${m.silk}` : ""}
                                </div>
                                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--border)]" aria-hidden="true">
                                  <div className="h-full bg-[#f2b93c] transition-all" style={{ width: `${Math.min(100, (prog / m.need) * 100)}%` }} />
                                </div>
                              </div>
                              <button type="button" aria-label={`领取龙宫闹春里程碑通关${m.need}次 ${Math.min(prog, m.need)}/${m.need}`}
                                disabled={!done || claimed} onClick={() => claimFestivalMilestoneReward(m.id)}
                                className="shrink-0 rounded-full bg-[#ff7a45] px-4 py-1.5 font-bold text-white disabled:opacity-40">
                                {claimed ? "已领取" : done ? "领取" : festOn ? "进行中" : "未开启"}
                              </button>
                            </div>
                          );
                        })}
                        {FESTIVAL_GOALS.map((g) => {
                          const prog = fest ? Math.min(g.need, fest.prog[g.id] ?? 0) : 0;
                          const claimed = !!fest?.claimed[g.id];
                          const done = festOn && prog >= g.need;
                          return (
                            <div key={g.id} className={`flex items-center gap-3 rounded-2xl bg-[var(--surface)] p-3 ${claimed ? "opacity-55" : ""}`}>
                              <div className="min-w-0 flex-1">
                                <div className="font-bold">{claimed ? "✅ " : done ? "🎁 " : "🎆 "}{g.name}
                                  <span className="ml-2 text-sm font-semibold text-[var(--dim)]">{prog}/{g.need}</span>
                                </div>
                                <div className="text-xs text-[var(--dim)]">
                                  {g.desc} · 奖励 珍珠+{reward.pearls} 🪙+{fmtNum(reward.gold)} 💎+{fmtNum(reward.stones)} 🐾伙伴碎片+{reward.petShards}
                                </div>
                                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--border)]" aria-hidden="true">
                                  <div className="h-full bg-[#ff4757] transition-all" style={{ width: `${(prog / g.need) * 100}%` }} />
                                </div>
                              </div>
                              <button type="button" aria-label={`领取迎新目标${g.name} ${prog}/${g.need}`}
                                disabled={!done || claimed} onClick={() => claimFestivalGoalReward(g.id)}
                                className="shrink-0 rounded-full bg-[#ff4757] px-4 py-1.5 font-bold text-white disabled:opacity-40">
                                {claimed ? "已领取" : done ? "领取" : festOn ? "进行中" : "未开启"}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>
              </div>
            )}
            {/* v2.6.0 快速巡海：即领 2 小时收益，每日首免 */}
            {(() => {
              const today = localDateStr();
              const used = patrolUsedToday(save, today);
              const cost = patrolCost(save, today);
              const reward = patrolReward(save);
              return (
                <div className="mt-3">
                  <h4 className="font-black">⛵ 快速巡海（今日 {used}/{PATROL.maxPerDay} 次）</h4>
                  <div className="mt-2 flex items-center gap-3 rounded-2xl bg-[rgba(56,182,227,.12)] p-3 ring-1 ring-[#38b6e3]/50">
                    <div className="min-w-0 flex-1">
                      <div className="font-bold">{cost === null ? "今日已巡满" : cost === 0 ? "今日免费巡海可领" : `下一次 ${cost} 珍珠`}</div>
                      <div className="text-xs leading-relaxed text-[var(--dim)]">
                        即领 2 小时收益：经验+{fmtNum(reward.exp)} 🪙+{fmtNum(reward.gold)} 💎强化石+{fmtNum(reward.stones)} 🐾伙伴碎片+{reward.petShards}。
                        每日第 1 次免费，之后珍珠 5/10/20/40 续购；按当前第 {save.stage} 关结算，回最高关收益更高。
                      </div>
                    </div>
                    <button type="button"
                      aria-label={cost === null ? "快速巡海今日已用满" : cost === 0 ? "免费快速巡海领取2小时收益" : `快速巡海 花费${cost}珍珠领取2小时收益${save.pearls < cost ? " 珍珠不足" : ""}`}
                      disabled={cost === null} onClick={doPatrol}
                      className={`shrink-0 rounded-full px-4 py-1.5 font-bold disabled:opacity-40 ${cost !== null && save.pearls < cost ? "bg-[var(--surface)] text-[var(--dim)]" : "bg-[#0b6fa4] text-white"}`}>
                      {cost === null ? "已巡满" : cost === 0 ? "免费巡海" : `巡海 ${cost}珍珠`}
                    </button>
                  </div>
                </div>
              );
            })()}
            {(() => {
              const si = save.signin;
              const today = localDateStr();
              const canSign = si.last !== today;
              const nextDay = canSign
                ? ((si.last === localYesterdayStr() ? si.streak : 0) % 7) + 1
                : (si.streak % 7 || 7);
              const sr = SIGNIN[nextDay - 1] ?? SIGNIN[0]!;
              return (
                <div className="mt-3">
                  <h4 className="font-black">📅 七日签到{si.streak ? `（连签 ${si.streak} 天）` : ""}</h4>
                  <div className="mt-2 flex items-center gap-3 rounded-2xl bg-[var(--bg)] p-3">
                    <div className="min-w-0 flex-1">
                      <div className="font-bold">第 {nextDay} 天奖励</div>
                      <div className="text-xs text-[var(--dim)]">
                        珍珠+{sr.pearls} 强化石+{fmtNum(sr.stones)} 金币+{fmtNum(sr.gold)} · 连续签到奖励递增，第 7 天珍珠+15，断签重新计
                      </div>
                      <div className="mt-1.5 flex gap-1" aria-hidden="true">
                        {SIGNIN.map((r, i) => (
                          <span key={i} className={`flex-1 rounded-full py-0.5 text-center text-[10px] font-bold ${
                            i + 1 < nextDay || (!canSign && i + 1 <= nextDay)
                              ? "bg-[#f2b93c] text-white"
                              : i + 1 === nextDay ? "bg-[rgba(242,185,60,.25)] text-[#c98a1b]" : "bg-[var(--border)] text-[var(--dim)]"}`}>
                            {i + 1}天{r.pearls ? `·${r.pearls}珠` : ""}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button type="button" aria-label={canSign ? `签到领取第${nextDay}天奖励` : "今日已签到"}
                      disabled={!canSign} onClick={claimSigninReward}
                      className="shrink-0 rounded-full bg-[#ff7a45] px-4 py-1.5 font-bold text-white disabled:opacity-40">
                      {canSign ? "签到领取" : "今日已签"}
                    </button>
                  </div>
                </div>
              );
            })()}
            <h4 className="mt-4 font-black">📜 每日悬赏任务</h4>
            <div className="mt-2 space-y-2">
              {todayQuests.map((q) => {
                const prog = Math.min(q.need, save.daily.prog[q.id] ?? 0);
                const claimed = !!save.daily.claimed[q.id];
                const done = prog >= q.need;
                const reward = dailyReward(save, q);
                return (
                  <div key={q.id} className={`flex items-center gap-3 rounded-2xl bg-[var(--bg)] p-3 ${claimed ? "opacity-55" : ""}`}>
                    <div className="min-w-0 flex-1">
                      <div className="font-bold">{claimed ? "✅ " : done ? "🎁 " : "📜 "}{q.name}
                        <span className="ml-2 text-sm font-semibold text-[var(--dim)]">{prog}/{q.need}</span>
                      </div>
                      <div className="text-xs text-[var(--dim)]">
                        {q.desc} · 奖励 珍珠+{reward.pearls} 🪙+{fmtNum(reward.gold)} 💎+{fmtNum(reward.stones)} 🐾伙伴碎片+{reward.petShards}{reward.tide ? ` 🌊潮晶+${reward.tide}` : ""}
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--border)]" aria-hidden="true">
                        <div className="h-full bg-[#f2b93c] transition-all" style={{ width: `${(prog / q.need) * 100}%` }} />
                      </div>
                    </div>
                    <button type="button" aria-label={`领取悬赏${q.name} ${prog}/${q.need}`}
                      disabled={!done || claimed} onClick={() => claimQuest(q.id)}
                      className="shrink-0 rounded-full bg-[#ff7a45] px-4 py-1.5 font-bold text-white disabled:opacity-40">
                      {claimed ? "已领取" : done ? "领取" : "进行中"}
                    </button>
                  </div>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-[var(--dim)]">珍珠用来升级伙伴，每个悬赏另给伙伴碎片+2（升星用）；悬赏进度只计主动游玩，离线收益不计。</p>
            <h4 className="mt-5 border-t border-[var(--border)] pt-4 font-black">🗓️ 每周悬赏任务</h4>
            <p className="mt-1 text-xs text-[var(--dim)]">每周一 0 点刷新 · 本周任务已锁定（推关/升级不中途换题）· 大额奖励珍珠/潮晶/霓裳碎片/伙伴碎片，进度与每日悬赏同时累计</p>
            <div className="mt-2 space-y-2">
              {weekQuests.map((q) => {
                const prog = Math.min(q.need, save.weekly.prog[q.id] ?? 0);
                const claimed = !!save.weekly.claimed[q.id];
                const done = prog >= q.need;
                const reward = weeklyReward(save, q);
                return (
                  <div key={q.id} className={`flex items-center gap-3 rounded-2xl bg-[var(--bg)] p-3 ring-1 ring-[#f2b93c]/50 ${claimed ? "opacity-55" : ""}`}>
                    <div className="min-w-0 flex-1">
                      <div className="font-bold">{claimed ? "✅ " : done ? "🎁 " : "🗓️ "}{q.name}
                        <span className="ml-2 text-sm font-semibold text-[var(--dim)]">{prog}/{q.need}</span>
                      </div>
                      <div className="text-xs text-[var(--dim)]">
                        {q.desc} · 奖励 珍珠+{reward.pearls} 🪙+{fmtNum(reward.gold)} 💎+{fmtNum(reward.stones)} 🐾伙伴碎片+{reward.petShards}{reward.tide ? ` 🌊潮晶+${reward.tide}` : ""}{reward.silk ? ` 👗霓裳碎片+${reward.silk}` : ""}
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--border)]" aria-hidden="true">
                        <div className="h-full bg-[#ff7a45] transition-all" style={{ width: `${(prog / q.need) * 100}%` }} />
                      </div>
                    </div>
                    <button type="button" aria-label={`领取每周悬赏${q.name} ${prog}/${q.need}`}
                      disabled={!done || claimed} onClick={() => claimWeeklyQuest(q.id)}
                      className="shrink-0 rounded-full bg-[#ff7a45] px-4 py-1.5 font-bold text-white disabled:opacity-40">
                      {claimed ? "已领取" : done ? "领取" : "进行中"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {tab === "dungeon" && (
          <section aria-label="龙宫副本面板" className="mt-3 rounded-2xl bg-[var(--surface)] p-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-black">🐉 神魔岛·龙宫副本</h3>
              <span aria-label={`今日剩余${dungeon.left}次 挑战券${fmtNum(tickets)}张 扫荡券${fmtNum(sweepTickets)}张 已通关${fmtNum(dungeon.clears)}次`} className="text-sm font-bold text-[#c98a1b]">
                今日剩余 {dungeon.left}/{DUNGEON.attemptsPerDay + (festOn ? FESTIVAL.dungeonBonus : 0)} 次{festOn ? "（活动+2）" : ""} · 🎫挑战券 {fmtNum(tickets)} 张 · 🧹扫荡券 {fmtNum(sweepTickets)} 张 · 已通关 {fmtNum(dungeon.clears)} 次
              </span>
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-[var(--dim)]">
              小队战：每波 3 只配合，点怪切换集火顺序。肉盾在场队友减伤 50%，奶妈每 4 秒回血，
              刺客绕后打宠物，脆皮输出伤害高——先打谁想清楚。战间回复 30%，每波必掉装备，
              通关奖励珍珠+{DUNGEON.clearPearls} 强化石+{DUNGEON.clearStones}，20% 掉本职业专武（否则专武碎片+2）。
              第 5 波龙王按日期轮换四海龙王，今日是{dragonKingOf(localDateStr()).name}。打死神兽/神话龙点亮图鉴。
              难度按最高 95 关封顶（v2.3.0 收紧：终局装不再满血平推，需集火奶妈、打断暴走、保住伙伴；通关珍珠/强化石已上调补偿），深渊冲层超过 95 关不会让龙宫更难；打不过点竞技场上方「🏳️ 撤退」回海面，不掉关。
              ⚠️ 怪物暴走：精英/Boss/小队战每 18 秒预警 1 秒，预警结束所有存活怪各打 10 倍伤害（必中、护盾可吸收）；
              预警出来立刻点技能区下方「定海神针」主动群体晕眩 3 秒打断（冷却 30 秒，自动技能不代放），没神针就用晕眩技能/护盾/治疗应对。
            </p>
            {panelMsg && (
              <p aria-label="龙宫提示" className="jy-sticky-tip sticky z-10 mt-2 rounded-2xl border-[1.5px] border-[#43d17c] bg-[var(--surface)] px-3 py-2 text-[13px] font-semibold shadow-md">{panelMsg}</p>
            )}
            {/* v2.7.0 龙宫扫荡券：手动通关1次解锁，1张一键领整套通关奖励 */}
            <div className="mt-3 rounded-2xl bg-[rgba(242,185,60,.14)] p-3 ring-1 ring-[#f2b93c]/60">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <b className="text-sm">🧹 龙宫扫荡券 ×{fmtNum(sweepTickets)}</b>
                <span className="text-xs font-bold text-[var(--dim)]">
                  {sweepUnlocked(save) ? `已扫荡 ${fmtNum(save.counters.sweepCount ?? 0)} 次` : "手动通关龙宫 1 次后解锁扫荡"}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--dim)]">
                1 张扫荡券一键领整套龙宫通关奖励：珍珠+{DUNGEON.clearPearls + SWEEP.wavePearls} 💎强化石+{DUNGEON.clearStones}
                🐾伙伴碎片+3 👗霓裳碎片+5 🌊潮晶+6、五波必掉装备 5 件、20% 掉专武（否则碎片+2），
                不耗每日次数/挑战券，计入通关数与悬赏进度。扫荡不点亮图鉴、不掉龙珠，想刷图鉴/龙珠请手动打。
                扫荡券来源：资料片活动登录礼/礼包/龙宫闹春里程碑、手动通关龙宫 25% 掉、裂缝通关 20% 掉，或 {SWEEP.buyPearls} 珍珠购买。
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" onClick={() => doSweep(1)}
                  aria-label={sweepUnlocked(save) ? `扫荡龙宫1次 消耗1张扫荡券 现有${fmtNum(sweepTickets)}张` : "扫荡龙宫 未解锁 先手动通关龙宫1次"}
                  className={`rounded-full px-4 py-1.5 font-black ${sweepUnlocked(save) && sweepTickets >= 1 ? "bg-[#f2b93c] text-[#7a4d00]" : "bg-[var(--surface)] text-[var(--dim)]"}`}>
                  🧹 扫荡 1 次
                </button>
                <button type="button" onClick={() => doSweep(5)}
                  aria-label={`连扫龙宫5次 消耗5张扫荡券 现有${fmtNum(sweepTickets)}张`}
                  className={`rounded-full px-4 py-1.5 font-black ${sweepUnlocked(save) && sweepTickets >= 5 ? "bg-[#ff7a45] text-white" : "bg-[var(--surface)] text-[var(--dim)]"}`}>
                  🧹 连扫 ×5
                </button>
                <button type="button" onClick={() => buySweep(1)}
                  aria-label={`购买扫荡券1张 需${SWEEP.buyPearls}珍珠 现有珍珠${fmtNum(save.pearls)}`}
                  className={`rounded-full px-4 py-1.5 font-bold ${save.pearls >= SWEEP.buyPearls ? "bg-[var(--surface)] text-[#c98a1b] ring-1 ring-[#f2b93c]" : "bg-[var(--surface)] text-[var(--dim)]"}`}>
                  买 1 张 · {SWEEP.buyPearls}珍珠
                </button>
                <button type="button" onClick={() => buySweep(5)}
                  aria-label={`购买扫荡券5张 需${SWEEP.buyPearls * 5}珍珠 现有珍珠${fmtNum(save.pearls)}`}
                  className={`rounded-full px-4 py-1.5 font-bold ${save.pearls >= SWEEP.buyPearls * 5 ? "bg-[var(--surface)] text-[#c98a1b] ring-1 ring-[#f2b93c]" : "bg-[var(--surface)] text-[var(--dim)]"}`}>
                  买 5 张 · {SWEEP.buyPearls * 5}珍珠
                </button>
              </div>
            </div>
            <div className="mt-3 space-y-1.5">
              {dungeonWavesDisplay.map((wave, i) => (
                <div key={i}
                  className={`flex items-center gap-2 rounded-2xl bg-[var(--bg)] px-2 py-1.5 ${b.dungeonIdx === i ? "ring-2 ring-[#f2b93c]" : ""}`}>
                  <b className="shrink-0 text-[13px]">第{i + 1}波</b>
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    {wave.map((boss) => {
                      const dexN = (save.dex[boss.sprite] ?? 0) + (save.dex3[boss.sprite] ?? 0);
                      return (
                      <span key={boss.name} className="flex min-w-0 items-center gap-1 text-[11px] font-semibold">
                        <img src={MON_IMG[boss.sprite]} alt={boss.name} className="h-9 w-9 shrink-0 object-contain" />
                        <span className="leading-tight">{boss.name}<span className="block text-[10px] text-[var(--dim)]">{ROLE_NAMES[boss.role]}{dexN > 0 ? ` · 图鉴×${dexN}` : ""}</span></span>
                      </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            {effectiveMaxStage(save) < DUNGEON.unlockStage ? (
              <p className="mt-3 rounded-2xl bg-[var(--bg)] px-3 py-2.5 text-center text-sm font-semibold text-[var(--dim)]">
                到达第 {DUNGEON.unlockStage} 关解锁龙宫副本（当前最高 {effectiveMaxStage(save)} 关）
              </p>
            ) : b.dungeonIdx >= 0 ? (
              <p aria-label={`龙宫挑战中第${b.dungeonIdx + 1}波`} className="mt-3 rounded-2xl bg-[rgba(242,185,60,.15)] px-3 py-2.5 text-center text-sm font-black text-[#c98a1b]">
                🐉 龙宫挑战中：第 {b.dungeonIdx + 1}/5 波 · {dungeonWavesDisplay[b.dungeonIdx]?.map((x) => x.name).join("、")}
              </p>
            ) : b.mons ? (
              <p aria-label={b.monster.demonLayer !== undefined ? `无尽魔域第${b.monster.demonLayer}层挑战中` : b.monster.turtle ? "通天神龟挑战中" : b.monster.trial ? "定海神针试炼挑战中" : "异次元秘境挑战中"} className="mt-3 rounded-2xl bg-[rgba(155,89,208,.15)] px-3 py-2.5 text-center text-sm font-black text-[#8e44ad]">
                {b.monster.demonLayer !== undefined ? `👹 无尽魔域第 ${b.monster.demonLayer} 层挑战中，先打完这一层或撤退再来龙宫` : b.monster.turtle ? "🐢 通天神龟挑战中，先打完神龟小队再来龙宫" : b.monster.trial ? "🐉 定海神针试炼挑战中" : "🌌 异次元秘境挑战中，先打完数码怪兽再来龙宫"}
              </p>
            ) : (
              <>
                <button type="button"
                  aria-label={dungeon.left > 0
                    ? `进入龙宫挑战 今日剩余${dungeon.left}次`
                    : tickets > 0
                      ? `用挑战券进入龙宫 挑战券${fmtNum(tickets)}张`
                      : "龙宫今日次数已用完且没有挑战券"}
                  onClick={enterDungeon}
                  className={`mt-3 w-full rounded-full bg-[#ff7a45] py-2.5 font-black text-white ${dungeon.left <= 0 && tickets <= 0 ? "opacity-50" : ""}`}>
                  {dungeon.left > 0
                    ? `进入龙宫挑战（今日剩余 ${dungeon.left} 次）`
                    : tickets > 0
                      ? `🎫 用挑战券进入（${fmtNum(tickets)} 张）`
                      : "今日次数已用完且无挑战券（点我看怎么刷券）"}
                </button>
                <p className="mt-1.5 text-center text-xs text-[var(--dim)]">
                  挑战券：普通怪 1.5% 掉落，异次元数码怪兽 15% 掉落
                </p>
              </>
            )}
            <div className="mt-3 space-y-2 border-t border-[var(--border)] pt-3">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <img src={iconShard} alt="" className="h-8 w-8 object-contain" />
                <span aria-label={`专武碎片${fmtNum(save.shards)}/10`} className="font-black text-[#ff4757]">
                  🔥 专武碎片 {fmtNum(save.shards)}/10
                </span>
                <span className="text-xs text-[var(--dim)]">
                  龙宫通关 20% 掉专武/碎片+2，裂缝通关 10%/碎片+1
                  {cls ? `；本职业专武「${ARTIFACTS[save.cls ?? "warrior"].name}」` : ""}
                </span>
                {save.shards >= 10 && cls && (
                  <button type="button" aria-label={`兑换本职业专武${ARTIFACTS[save.cls ?? "warrior"].name} 消耗10碎片`}
                    onClick={exchangeArtifact}
                    className="rounded-full bg-[#ff4757] px-4 py-1.5 font-black text-white">
                    兑换专武「{ARTIFACTS[save.cls ?? "warrior"].name}」
                  </button>
                )}
              </div>
              {/* v2.1.0《归墟潮汐》非武器神器：潮晶兑换，2 件共鸣攻命+5%，4 件技能+10%暴伤+20% */}
              <div className="rounded-2xl bg-[rgba(14,165,183,.10)] p-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <b className="text-sm">🌊 归墟神器（非武器神装 {relicOwnedCount(save)}/4）</b>
                  <span aria-label={`归墟潮晶 ${fmtNum(save.tide || 0)} 穿戴共鸣 ${relicWornCount(save)}/4`} className="text-sm font-black text-[#0b7d8c]">
                    潮晶 {fmtNum(save.tide || 0)} · 穿戴共鸣 {relicWornCount(save)}/4
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--dim)]">
                  杀归墟异兽掉潮晶（普通+1、精英/Boss+2、黄金+2、首点亮图鉴+5；六海域每区 1 种，
                  龙宫樽链/不死水母祭司、无尽深渊、魔域都有），龙宫通关+6、裂缝+5、魔域奖励层+4。
                  穿戴 2 件共鸣攻击/生命+5%，4 件再加技能伤害+10%、暴伤+20%。每件限购 1 件；神器可在背包手动卖/分解（自动处理不碰），卖掉后可再兑换。
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {RELIC_KEYS.map((key) => {
                    const def = ARTIFACTS[key];
                    const owned = hasRelic(save, key);
                    const worn = save.gear[def.slot]?.artifact === key;
                    const lack = (save.tide || 0) < (def.costTide ?? 0);
                    return (
                      <div key={key} className={`flex flex-col items-center gap-1 rounded-2xl bg-[var(--surface)] px-1.5 py-2.5 text-center text-xs ${worn ? "ring-2 ring-[#ff4757]" : ""}`}>
                        <img src={ARTIFACT_IMG[def.icon]} alt={`神器${def.name}`} className="h-16 object-contain" />
                        <b className="text-[13px] text-[#ff4757]">{def.name} · {SLOTS[def.slot].name}{worn ? " · 穿戴中" : owned ? " · 已拥有" : ""}</b>
                        <span className="leading-snug text-[var(--dim)]">{def.desc}</span>
                        {owned ? (
                          <span className="mt-1 w-full rounded-full bg-[var(--bg)] px-2 py-1.5 font-bold text-[var(--dim)]">
                            {worn ? "✨ 共鸣生效中" : "在背包里，去穿戴"}
                          </span>
                        ) : (
                          <button type="button"
                            aria-label={`兑换归墟神器${def.name} 需${def.costTide}归墟潮晶${lack ? " 潮晶不足" : ""}`}
                            onClick={() => exchangeRelic(key)}
                            className={`mt-1 w-full rounded-full px-2 py-1.5 font-black ${lack ? "bg-[var(--bg)] text-[var(--dim)]" : "bg-[#0ea5b7] text-white"}`}>
                            兑换 {def.costTide} 潮晶
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <img src={iconScroll} alt="" className="h-8 w-8 object-contain" />
                <span aria-label={`定海神针线索${save.needle.clues.length}/3`} className="font-black text-[#c98a1b]">
                  📜 定海神针线索 {save.needle.clues.length}/3
                </span>
                {Object.entries(NEEDLE_CLUES).map(([key, name]) => (
                  <span key={key}
                    className={`rounded-full px-2 py-0.5 text-xs font-bold ${save.needle.clues.includes(key) ? "bg-[rgba(242,185,60,.25)] text-[#c98a1b]" : "bg-[var(--bg)] text-[var(--dim)]"}`}>
                    {save.needle.clues.includes(key) ? "✓" : "?"} {name}
                  </span>
                ))}
              </div>
              {save.needle.done && hasNeedle(save) ? (
                <p aria-label="已获得定海神针" className="rounded-2xl bg-[rgba(255,71,87,.12)] px-3 py-2.5 text-center text-sm font-black text-[#ff4757]">
                  🔥 已获得隐藏神器「定海神针」（对Boss/副本/秘境增伤+30%，每12秒定海一击500%；穿戴后技能区下方可主动释放群体晕眩3秒打断怪物暴走，冷却30秒；可在背包手动卖/分解，卖掉可再次试炼重新获得）
                  {b.mons || b.dungeonIdx >= 0 ? "" : "，可再次试炼刷珍珠+5 强化石+40"}
                </p>
              ) : save.needle.done ? (
                <p aria-label="定海神针不在身上可再次试炼重新获得" className="rounded-2xl bg-[rgba(255,71,87,.12)] px-3 py-2.5 text-center text-sm font-black text-[#ff4757]">
                  ⚠️ 定海神针不在身上/背包（可能误卖了）——可再次参加试炼，通关重新获得定海神针
                </p>
              ) : save.needle.clues.length >= 3 ? (
                <p className="text-center text-[13px] font-semibold text-[#c98a1b]">线索集齐！定海神针就在龙宫深处，器灵守着它</p>
              ) : (
                <p className="text-xs leading-relaxed text-[var(--dim)]">
                  隐藏神器线索藏在深海奇遇里：救受伤小鲸、潮汐祭坛献祭、开沉船宝箱，参与即得线索。
                  集齐 3 条解锁定海神针试炼，通关必得神器。
                </p>
              )}
              {/* v2.0.7 试炼按钮常显：线索不足/小队战中点击明示原因，不再消失或静默无反应 */}
              {!(b.monster.trial && b.mons) && (
                <button type="button"
                  aria-label={save.needle.clues.length >= 3 || save.needle.done
                    ? (save.needle.done && !hasNeedle(save)
                      ? "再次参加定海神针试炼 通关重新获得定海神针"
                      : save.needle.done
                        ? "再次参加定海神针试炼 通关珍珠加5强化石加40"
                        : "参加定海神针试炼 镇海玄武器灵九尾狐小队 通关必得定海神针")
                    : `定海神针试炼未解锁 线索${save.needle.clues.length}/3 点击查看获取方法`}
                  aria-pressed={save.needle.clues.length >= 3 || save.needle.done}
                  onClick={enterTrial}
                  className={`w-full rounded-full py-2.5 font-black text-white ${save.needle.clues.length >= 3 || save.needle.done ? "bg-[#ff4757]" : "bg-[#b8c9d4]"}`}>
                  {save.needle.clues.length >= 3 || save.needle.done
                    ? (b.mons || b.dungeonIdx >= 0
                      ? "🐉 参加定海神针试炼（先结束当前小队战）"
                      : save.needle.done && !hasNeedle(save)
                        ? "🐉 再次试炼（通关重新获得定海神针）"
                        : save.needle.done
                          ? "🐉 再次试炼（通关珍珠+5 强化石+40）"
                          : "🐉 参加定海神针试炼（失败可重试，不掉关）")
                    : `🔒 定海神针试炼（线索 ${save.needle.clues.length}/3，集齐解锁）`}
                </button>
              )}
              {b.monster.trial && b.mons && (
                <p aria-label="定海神针试炼挑战中" className="rounded-2xl bg-[rgba(255,71,87,.15)] px-3 py-2.5 text-center text-sm font-black text-[#ff4757]">
                  🐉 定海神针试炼挑战中：镇海玄武、定海神针·器灵、九尾狐
                </p>
              )}
            </div>
            <div className="mt-3 space-y-2 border-t border-[var(--border)] pt-3">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span aria-label={`五行龙珠${orbCount(save)}/5 龙珠精华${fmtNum(save.essence)}`} className="font-black text-[#8e44ad]">
                  🔮 五行龙珠 {orbCount(save)}/5 · 龙珠精华 {fmtNum(save.essence)}
                </span>
                <span className="text-xs text-[var(--dim)]">屠对应神话龙 30% 掉落，重复转精华，3 精华换缺珠</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5" aria-label="五行阵">
                {ORBS.map((orb) => {
                  const has = !!save.orbs[orb.id];
                  return (
                    <div key={orb.id}
                      className={`rounded-2xl bg-[var(--bg)] px-1 py-2 text-center ${has ? "" : "opacity-70"}`}
                      style={has ? { boxShadow: `inset 0 0 0 2px ${orb.color}, 0 0 10px ${orb.color}66` } : undefined}>
                      <img src={MON_IMG[orb.sprite]} alt={orb.from}
                        className={`mx-auto h-10 w-10 object-contain ${has ? "" : "opacity-40 grayscale"}`} />
                      <div className="text-xs font-black" style={{ color: has ? orb.color : undefined }}>
                        {has ? "●" : "○"} {orb.name}
                      </div>
                      <div className="text-[10px] leading-tight text-[var(--dim)]">{has ? "已集齐" : `屠${orb.from}`}</div>
                      {!has && save.essence >= 3 && (
                        <button type="button" aria-label={`用3龙珠精华兑换${orb.name}`}
                          onClick={() => exchangeOrb(orb.id)}
                          className="mt-1 w-full rounded-full bg-[#8e44ad] px-1 py-1 text-[11px] font-black text-white">
                          3精华兑换
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              {save.ng.unlocked ? (
                <div className="rounded-2xl bg-[rgba(242,185,60,.14)] px-3 py-2.5">
                  <p aria-label={`通天神龟存档点 当前${save.realm === 2 ? "二周目瑶池仙宫" : "一周目下界"} 仙力${save.ng.xianli}`}
                    className="text-center text-sm font-black text-[#c98a1b]">
                    🐢 通天神龟存档点 · 当前{save.realm === 2 ? `☁️ 二周目·瑶池仙宫（第 ${save.stage} 关）` : `🌊 一周目·下界（第 ${save.stage} 关）`}
                    {" "}· 仙力 {fmtNum(save.ng.xianli)}（下界反哺攻/命+{xianliBackPct(save).toFixed(1)}%）
                  </p>
                  <p className="mt-1 text-center text-xs text-[var(--dim)]">
                    上下界进度分开存、养成全部保留；天界四区域（云海天门→瑶池→蟠桃园→凌霄宝殿）按 60+天界关强度血×8 攻×3.2 奖励×5，胜利攒仙力。天界换关：在天界最高关刷满进度（普通关 12 只、精英/Boss 关 9 只）自动进下一关；若点了 ‹ 回低关就是锁关刷怪、不会推进，舞台会标🔒，点「关闭锁关」一键回天界最高关再刷
                  </p>
                  <button type="button"
                    aria-label={save.realm === 2 ? "回下界一周目" : "上瑶池仙宫二周目"}
                    disabled={!!b.mons || b.dungeonIdx >= 0}
                    onClick={() => switchRealmUI(save.realm === 2 ? 1 : 2)}
                    className="mt-2 w-full rounded-full bg-[#f2b93c] py-2.5 font-black text-[#7a4d00] disabled:opacity-40">
                    {save.realm === 2 ? "🌊 回下界（一周目）" : "☁️ 上瑶池仙宫（二周目）"}
                  </button>
                  {!!b.mons && <p className="mt-1 text-center text-xs text-[var(--dim)]">战斗中不能传送，打完这一场再回存档点</p>}
                  {orbCount(save) >= 5 && (
                    <button type="button" aria-label="再挑战通天神龟 胜利珍珠加10"
                      disabled={!!b.mons || b.dungeonIdx >= 0} onClick={enterTurtle}
                      className="mt-2 w-full rounded-full bg-[var(--surface)] py-2 text-sm font-black text-[#c98a1b] disabled:opacity-40">
                      🐢 再挑战通天神龟（胜利珍珠+10）
                    </button>
                  )}
                </div>
              ) : orbCount(save) >= 5 ? (
                <>
                  <p className="text-center text-[13px] font-semibold text-[#c98a1b]">
                    五行龙珠集齐！通天神龟在云海之上等你，击败它开启二周目·瑶池仙宫
                  </p>
                  <button type="button" aria-label="挑战通天神龟 云鹤奶妈神龟雷公刺客小队 开启二周目"
                    disabled={!!b.mons || b.dungeonIdx >= 0} onClick={enterTurtle}
                    className="w-full rounded-full bg-[#f2b93c] py-2.5 font-black text-[#7a4d00] disabled:opacity-40">
                    🐢 挑战通天神龟（开启二周目，失败龙珠不消耗）
                  </button>
                </>
              ) : (
                <p className="text-xs leading-relaxed text-[var(--dim)]">
                  集齐金木水火土五颗龙珠可挑战通天神龟，胜利开启二周目·瑶池仙宫（天界推关、仙力反哺下界）。
                  神话龙出没于无尽深渊与龙宫第 5 波（龙王按日轮换）。
                </p>
              )}
              {b.monster.turtle && b.mons && (
                <p aria-label="通天神龟挑战进行中" className="rounded-2xl bg-[rgba(242,185,60,.18)] px-3 py-2.5 text-center text-sm font-black text-[#c98a1b]">
                  🐢 通天神龟挑战中：云鹤仙使、通天神龟、雷公童子
                </p>
              )}
            </div>
            <div className="mt-3 space-y-2 border-t border-[var(--border)] pt-3">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span aria-label={`无尽魔域最高通关${save.demon.best}层 累计通关${save.demon.clears}层`} className="font-black text-[#8e44ad]">
                  👹 无尽魔域 · 最高通关 {save.demon.best} 层 · 累计 {save.demon.clears} 层
                </span>
                <span className="text-xs text-[var(--dim)]">
                  {DEMON.unlockLv} 级解锁小队战冲层：每层 3-5 只魔物配合（肉盾/奶妈/刺客/输出，5 只含魔王），
                  怪血每层+25% 怪攻每层+15%，每日前 {DEMON.dailyRewardLayers} 层通关珍珠+{DEMON.clearPearls} 伙伴碎片+{DEMON.clearPetShards} 并掉装备
                  （今日已领 {demonRewardUsed(save, localDateStr())}/{DEMON.dailyRewardLayers} 层，超上限只冲最高层），自动进下一层，撤退/战败结束冲层、最高层保留。
                  👹每 10 层为魔王层（全队血攻×1.5），首通里程碑大奖珍珠/伙伴碎片/潮晶（已领 {(save.demon.milestones ?? []).length} 个）
                </span>
              </div>
              {b.demonLayer >= 1 ? (
                <p aria-label={`无尽魔域冲层中第${b.demonLayer}层`} className="rounded-2xl bg-[rgba(142,68,173,.15)] px-3 py-2.5 text-center text-sm font-black text-[#8e44ad]">
                  👹 无尽魔域冲层中：第 {b.demonLayer} 层（最高通关 {save.demon.best} 层）
                </p>
              ) : save.lv < DEMON.unlockLv ? (
                <p className="rounded-2xl bg-[var(--bg)] px-3 py-2.5 text-center text-sm font-semibold text-[var(--dim)]">
                  达到 {DEMON.unlockLv} 级解锁无尽魔域（当前 Lv{save.lv}{immortalRank(save.lv) ? ` 仙阶${immortalRank(save.lv)}` : ""}，仙阶 81-100 经验 2 万起每级×1.18）
                </p>
              ) : (
                <>
                  <button type="button"
                    aria-label={`进入无尽魔域第${save.demon.best + 1}层冲层 每日前10层通关珍珠加5伙伴碎片加2 今日已领${demonRewardUsed(save, localDateStr())}层`}
                    disabled={!!b.mons || b.dungeonIdx >= 0} onClick={() => enterDemon()}
                    className="w-full rounded-full bg-[#8e44ad] py-2.5 font-black text-white disabled:opacity-40">
                    👹 进入无尽魔域 · 第 {save.demon.best + 1} 层冲层
                  </button>
                  {save.demon.best >= 1 && (
                    <button type="button"
                      aria-label={`从第1层重打无尽魔域 刷每周悬赏魔域远征与每日奖励层 每日奖励仍限前10层 今日已领${demonRewardUsed(save, localDateStr())}层`}
                      disabled={!!b.mons || b.dungeonIdx >= 0} onClick={() => enterDemon(1)}
                      className="w-full rounded-full bg-[var(--bg)] py-2 text-sm font-black text-[#8e44ad] disabled:opacity-40">
                      ↩️ 从第 1 层重打（刷周常「魔域远征」/每日奖励层，奖励上限不变）
                    </button>
                  )}
                </>
              )}
            </div>
            {/* v2.5.1 终焉之战：轮回门槛 Boss，100 级挑战魔化鲸鱼娘 */}
            <div className="mt-3 space-y-2 border-t border-[var(--border)] pt-3">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span aria-label={`终焉之战 ${finalCleared(save) ? `已战胜${reincName(save.reinc ?? 0)}档魔化鲸鱼娘` : `未战胜${reincName(save.reinc ?? 0)}档魔化鲸鱼娘 轮回前必须打过`}`} className="font-black text-[#a21caf]">
                  💜 终焉之战 · 魔化鲸鱼娘·女魔头【{reincName(save.reinc ?? 0)}档】
                  {finalCleared(save) ? " · ✅已战胜" : " · ❌未战胜（轮回门槛）"}
                </span>
                <span className="text-xs text-[var(--dim)]">
                  100 级挑战，轮回前必须打过当前档的她。70% 二阶段召唤 1-3 只普通/精英/Boss 级魔物（召唤在场她减伤 60%，先集火清召唤），
                  40% 三阶段狂暴攻+40% 速+35%，10% 超级狂暴警告后无敌 10 秒、虚弱 12 秒承伤+50% 斩杀；
                  魅惑预警 2 秒可用定海神针/晕眩打断（中招 3 秒不能攻击放技能），她还会套护盾与吸血。
                  强度按当档毕业装校准（约 60-120 秒实力+运气），首胜珍珠+{finalReward(save.reinc ?? 0, true).pearls} 潮晶+{finalReward(save.reinc ?? 0, true).tide}
                  并保底当档上限 Lv{gearCapForReinc(save.reinc ?? 0)} 传说装备；失败无惩罚可重试、撤退不掉关。
                </span>
              </div>
              {b.final ? (
                <p aria-label="终焉之战进行中" className="rounded-2xl bg-[rgba(192,38,211,.15)] px-3 py-2.5 text-center text-sm font-black text-[#a21caf]">
                  💜 终焉之战进行中：{["一", "二", "三", "四"][b.final.phase - 1]}阶段{b.final.invulnT > 0 ? ` · 无敌${b.final.invulnT.toFixed(0)}秒` : b.final.weakT > 0 ? ` · 虚弱承伤+50% ${b.final.weakT.toFixed(0)}秒` : ""}
                </p>
              ) : save.lv < FINAL_BOSS.unlockLv ? (
                <p className="rounded-2xl bg-[var(--bg)] px-3 py-2.5 text-center text-sm font-semibold text-[var(--dim)]">
                  达到 {FINAL_BOSS.unlockLv} 级解锁终焉之战（当前 Lv{save.lv}），打过魔化鲸鱼娘才能开启轮回
                </p>
              ) : (
                <button type="button"
                  aria-label={finalCleared(save)
                    ? `再挑战终焉之战${reincName(save.reinc ?? 0)}档魔化鲸鱼娘 再胜珍珠加${finalReward(save.reinc ?? 0, false).pearls}潮晶加${finalReward(save.reinc ?? 0, false).tide}保底当档上限装备 失败无惩罚`
                    : `挑战终焉之战${reincName(save.reinc ?? 0)}档魔化鲸鱼娘 胜利解锁轮回 首胜珍珠加${finalReward(save.reinc ?? 0, true).pearls}潮晶加${finalReward(save.reinc ?? 0, true).tide}保底当档上限传说装备 失败无惩罚可重试`}
                  disabled={!!b.mons || b.dungeonIdx >= 0} onClick={enterFinal}
                  className="w-full rounded-full bg-[#a21caf] py-2.5 font-black text-white disabled:opacity-40">
                  💜 {finalCleared(save) ? "再挑战终焉之战（刷当档上限装备）" : `挑战终焉之战 · 胜解锁轮回【${reincName(Math.min(REINC_MAX, (save.reinc ?? 0) + 1))}】`}
                </button>
              )}
            </div>
            <div className="mt-3 space-y-2 border-t border-[var(--border)] pt-3">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span aria-label={`轮回档位${reincName(save.reinc ?? 0)}第${save.reinc ?? 0}档 印记攻命加${reincMarkPct(save.reinc ?? 0)}%`} className="font-black text-[#c0392b]">
                  ♻️ 轮回 · {reincName(save.reinc ?? 0)}（第 {save.reinc ?? 0}/{REINC_MAX} 档）{(save.reinc ?? 0) > 0 ? ` · 称号「${reincTitle(save.reinc)}」` : ""}
                </span>
                <span className="text-xs text-[var(--dim)]">
                  怪物生命/攻击×{reincMonsterMult(save.reinc ?? 0).toFixed(2)} · 经验×{reincExpMult(save.reinc ?? 0).toFixed(2)}金币×{reincRewardMult(save.reinc ?? 0).toFixed(2)} ·
                  轮回印记攻/命+{reincMarkPct(save.reinc ?? 0)}% · 装备上限 Lv{gearCapForReinc(save.reinc ?? 0)}
                  {(save.reinc ?? 0) > 0 ? ` · 新装备攻/血×${gearReincMult(save.reinc ?? 0).toFixed(2)}` : ""}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--dim)]">
                15 档：{REINC_TIERS.slice(1).join(" → ")}。100 级先打过终焉之战（上方魔化鲸鱼娘）才能开启轮回：从 1 级重开，
                保留职业、伙伴、货币与图鉴/时装/成就，装备保留品质词条但等级重置 Lv10、强化减半，重置等级、关卡、转职、天赋与二周目；
                金币/强化石/珍珠/潮晶等全部货币原样保留、不会因轮回丢失（只是回第 1 关后单只怪金币变少，靠每档金币×1.5、经验×1.28 补）；
                每档怪物+35%、金币+50%、经验+28%、印记攻/命+5%。
                装备等级跟随关卡成长，上限随轮回档位解锁：普通档 Lv100、每档约+27 级、混沌5 Lv500 满级，
                新装备攻/血每档×1.30；深渊/天界/魔域掉落也不突破当前档上限，不打轮回搞不到更高级装备
                {(save.reinc ?? 0) >= REINC_MAX
                  ? "（当前已满级上限 Lv500）"
                  : `（下一档【${reincName((save.reinc ?? 0) + 1)}】解锁 Lv${gearCapForReinc((save.reinc ?? 0) + 1)}）`}。
              </p>
              {(save.reinc ?? 0) >= REINC_MAX ? (
                <p className="rounded-2xl bg-[rgba(192,57,43,.12)] px-3 py-2.5 text-center text-sm font-black text-[#c0392b]">
                  ♻️ 已轮回至混沌5 最高档，混沌之主！
                </p>
              ) : save.lv < LV_CAP ? (
                <p className="rounded-2xl bg-[var(--bg)] px-3 py-2.5 text-center text-sm font-semibold text-[var(--dim)]">
                  达到 100 级先挑战终焉之战，打过魔化鲸鱼娘可开启轮回 →【{reincName((save.reinc ?? 0) + 1)}】（当前 Lv{save.lv}）
                </p>
              ) : !finalCleared(save) ? (
                <p aria-label="轮回未解锁 先打过终焉之战" className="rounded-2xl bg-[rgba(192,38,211,.12)] px-3 py-2.5 text-center text-sm font-black text-[#a21caf]">
                  💜 轮回未解锁：先打过上方终焉之战【{reincName(save.reinc ?? 0)}档魔化鲸鱼娘】，胜利后这里开启轮回 →【{reincName((save.reinc ?? 0) + 1)}】（失败无惩罚可重试）
                </p>
              ) : (
                <>
                  {/* v2.0.7 轮回双击确认：同一按钮点两次（不用 confirm 弹窗），
                      小队战中不禁用、点击明示先撤退，防「点了没反应」 */}
                  {confirmReinc && (
                    <p className="rounded-2xl bg-[rgba(192,57,43,.1)] px-3 py-2.5 text-center text-[13px] font-bold text-[#c0392b]">
                      确认轮回到【{reincName((save.reinc ?? 0) + 1)}】？等级/关卡/转职/天赋/二周目重置，
                      图鉴/时装/成就/伙伴保留，金币 {fmtNum(save.gold)} 及强化石/珍珠/潮晶等货币全部原样保留不丢失，装备等级重置 Lv10 强化减半，怪物×{reincMonsterMult((save.reinc ?? 0) + 1).toFixed(2)}、
                      经验×{reincExpMult((save.reinc ?? 0) + 1).toFixed(2)}金币×{reincRewardMult((save.reinc ?? 0) + 1).toFixed(2)}、印记攻/命+{reincMarkPct((save.reinc ?? 0) + 1)}%，
                      装备等级上限 Lv{gearCapForReinc(save.reinc ?? 0)}→Lv{gearCapForReinc((save.reinc ?? 0) + 1)} 解锁、新装备攻/血×{gearReincMult((save.reinc ?? 0) + 1).toFixed(2)}。
                      再点一次下方按钮确认轮回
                    </p>
                  )}
                  <button type="button"
                    aria-label={confirmReinc
                      ? `再点一次确认轮回到${reincName((save.reinc ?? 0) + 1)} 从1级重开`
                      : `开启轮回到${reincName((save.reinc ?? 0) + 1)} 从1级重开保留图鉴时装成就 点两次确认`}
                    aria-pressed={confirmReinc}
                    onClick={() => {
                      if (b.mons || b.dungeonIdx >= 0 || b.demonLayer >= 1) {
                        setConfirmReinc(false);
                        setPanelMsg("正在小队战中，不能轮回：先打完这一场或点舞台右上角「🏳️ 撤退」回海面，再点轮回");
                        bump();
                        return;
                      }
                      if (!confirmReinc) {
                        setConfirmReinc(true);
                        setPanelMsg(`♻️ 已选中轮回【${reincName((save.reinc ?? 0) + 1)}】：再点一次轮回按钮确认从 1 级重开（图鉴/时装/成就/伙伴/货币保留，装备重置 Lv10 强化减半）`);
                        bump();
                        return;
                      }
                      doReincarnate();
                    }}
                    className={`w-full rounded-full py-2.5 font-black text-white ${confirmReinc ? "bg-[#922b21] ring-4 ring-[rgba(192,57,43,.45)]" : "bg-[#c0392b]"}`}>
                    {confirmReinc
                      ? `⚠️ 再点一次确认轮回 →【${reincName((save.reinc ?? 0) + 1)}】（1 级重开）`
                      : `♻️ 开启轮回 →【${reincName((save.reinc ?? 0) + 1)}】（1 级重开，点两次确认）`}
                  </button>
                  {confirmReinc && (
                    <button type="button" aria-label="取消轮回" onClick={() => { setConfirmReinc(false); setPanelMsg("已取消轮回，继续当前档位游玩"); bump(); }}
                      className="w-full rounded-full bg-[var(--bg)] py-2 text-sm font-black">取消轮回</button>
                  )}
                </>
              )}
            </div>
          </section>
        )}

        {tab === "talent" && (
          <section aria-label="天赋" className="mt-3 rounded-2xl bg-[var(--surface)] p-4">
            <h3 className="font-black">⚔️ 一次转职（15 级解锁）</h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm">
              <span>{job
                ? <><b>{job.name}</b><span className="text-[var(--dim)]"> · {job.desc}</span></>
                : save.lv >= 15 ? "尚未转职，选一个分支强化职业" : `达到 15 级后可转职（当前 Lv${save.lv}）`}</span>
              {save.lv >= 15 && (
                <button type="button" aria-label={job ? "更换转职" : "选择转职"}
                  onClick={() => { setJobOpen(true); setJobDismissed(false); }}
                  className="rounded-full bg-[var(--accent)] px-3 py-1.5 font-bold text-[var(--on-accent)]">
                  {job ? `更换转职（🪙${fmtNum(JOB_RESET_COST(save.lv))}）` : "选择转职"}
                </button>
              )}
            </div>
            <h3 className="mt-4 border-t border-[var(--border)] pt-4 font-black">🐉 二次转职（{JOB2_LV} 级解锁）</h3>
            {panelMsg && (
              <p aria-label="成长提示" className="jy-sticky-tip sticky z-10 mt-2 rounded-2xl border-[1.5px] border-[#43d17c] bg-[var(--surface)] px-3 py-2 text-[13px] font-semibold shadow-md">{panelMsg}</p>
            )}
            {save.lv < JOB2_LV ? (
              <p className="mt-1.5 text-sm text-[var(--dim)]">
                达到 {JOB2_LV} 级后可二次转职（当前 Lv{save.lv}，等级上限 {LV_CAP}；55 级解锁神魔技）
              </p>
            ) : job2 ? (
              <div className="mt-1.5">
                <p className="text-sm">
                  <b>{job2.name}</b><span className="text-[var(--dim)]"> · {job2.desc}</span>
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <button type="button"
                    aria-label={confirmJob2Reset
                      ? `再点一次确认重置二次转职 花${JOB2_RESET_PEARLS}珍珠`
                      : `重置二次转职 花${JOB2_RESET_PEARLS}珍珠 点两次确认`}
                    aria-pressed={confirmJob2Reset}
                    onClick={() => {
                      if (!confirmJob2Reset) {
                        setConfirmJob2Reset(true);
                        setPanelMsg(`🐉 已选中重置二转【${job2.name}】：再点一次确认花 ${JOB2_RESET_PEARLS} 珍珠重置（现有 ${fmtNum(save.pearls)}），重置后可重选另一分支`);
                        bump();
                        return;
                      }
                      doResetJob2();
                    }}
                    className={`rounded-full px-3 py-1.5 text-sm font-bold text-white ${confirmJob2Reset ? "bg-[#922b21] ring-4 ring-[rgba(192,57,43,.45)]" : "bg-[#c0392b]"}`}>
                    {confirmJob2Reset
                      ? `⚠️ 再点一次确认重置二转（珍珠-${JOB2_RESET_PEARLS}）`
                      : `重置二转（珍珠 ${JOB2_RESET_PEARLS}，点两次确认）`}
                  </button>
                  {confirmJob2Reset && (
                    <button type="button" aria-label="取消重置二转"
                      onClick={() => { setConfirmJob2Reset(false); setPanelMsg("已取消重置二转，保留当前分支"); bump(); }}
                      className="rounded-full bg-[var(--bg)] px-3 py-1.5 text-sm font-bold">取消</button>
                  )}
                </div>
              </div>
            ) : cls ? (
              <>
                <p className="mt-1 text-[13px] font-semibold text-[#c98a1b]">
                  二次转职点一次选中、再点一次确认；选错之后可花 {JOB2_RESET_PEARLS} 珍珠重置重选。
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {cls.jobs2.map((j) => (
                    <button key={j.id} type="button"
                      aria-label={confirmJob2 === j.id ? `确认二次转职为${j.name}` : `二次转职为${j.name}`}
                      aria-pressed={confirmJob2 === j.id}
                      onClick={() => {
                        if (confirmJob2 === j.id) { setConfirmJob2(null); chooseJob2(j.id); }
                        else setConfirmJob2(j.id);
                      }}
                      className={`rounded-2xl p-3 text-center shadow transition-transform active:scale-95 ${confirmJob2 === j.id ? "ring-4 ring-[#f2b93c]" : ""}`}
                      style={{ background: cls.color }}>
                      <span className="block font-black text-white">
                        {confirmJob2 === j.id ? `再点确认二转【${j.name}】` : j.name}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-white/90">{j.desc}</span>
                    </button>
                  ))}
                </div>
              </>
            ) : null}
            <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-4">
              <h3 className="font-black">天赋</h3>
              <span className="text-sm font-bold">剩余点数 {talentPoints(save)}（每级+1）</span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {TALENTS.map((t) => {
                const rank = save.talents[t.id] ?? 0;
                const locked = (t.unlockLv ?? 0) > save.lv;
                return (
                  <li key={t.id} className={`flex items-center gap-3 ${locked ? "opacity-55" : ""}`}>
                    <div className="min-w-0 flex-1">
                      <div className="font-bold">{locked ? "🔒 " : ""}{t.name} <span className="text-xs font-normal text-[var(--dim)]">{t.desc}{locked ? `（当前 Lv${save.lv}）` : ""}</span></div>
                      <div className="text-sm tracking-widest text-[#f2b544]" aria-label={`${t.name} ${rank}/${TALENT_MAX} 级`}>
                        {"★".repeat(rank)}{"☆".repeat(TALENT_MAX - rank)}
                      </div>
                    </div>
                    <button type="button" aria-label={locked ? `天赋${t.name}需${t.unlockLv}级解锁` : `升级天赋${t.name}`}
                      disabled={locked || rank >= TALENT_MAX || talentPoints(save) <= 0}
                      onClick={() => {
                        save.talents[t.id] = rank + 1;
                        b.heroHp = Math.min(b.heroHp, totalStats(save).hp);
                        persist(true); bump();
                      }}
                      className="rounded-full bg-[#ff7a45] px-4 py-1.5 font-black text-white disabled:opacity-40">
                      {locked ? `${t.unlockLv}级` : rank >= TALENT_MAX ? "满级" : "+1"}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 border-t border-[var(--border)] pt-4">
              <h3 className="font-black">✨ 精通（天赋溢出）</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-[var(--dim)]">
                已解锁天赋全满后，多余天赋点投入精通：每层攻击/生命/防御+{MASTERY_PCT_PER_POINT}%、技能伤害+0.25%
                （100 级满天赋后共 39 点溢出，满精通攻/血/防+19.5%）。
                当前精通 <b className="text-[var(--text)]">{save.mastery} 层</b>
                （攻/血/防+{(save.mastery * MASTERY_PCT_PER_POINT).toFixed(1)}%、技能+{(save.mastery * 0.25).toFixed(2)}%）
                {unlockedTalentsMaxed(save)
                  ? masteryAvailable(save) > 0
                    ? `，有 ${masteryAvailable(save)} 点溢出可投入`
                    : "，暂无溢出点（升级后新点数可继续投入）"
                  : "，先把已解锁天赋全部点满才能投入精通"}
              </p>
              <button type="button" aria-label={`投入精通 ${masteryAvailable(save)}点`}
                disabled={masteryAvailable(save) <= 0} onClick={doInvestMastery}
                className="mt-2 rounded-full bg-[#ff7a45] px-4 py-2 text-sm font-black text-white disabled:opacity-40">
                {masteryAvailable(save) > 0
                  ? `一键投入精通（${masteryAvailable(save)} 点）`
                  : unlockedTalentsMaxed(save) ? "精通已投满当前溢出点" : "天赋全满后解锁精通"}
              </button>
            </div>
            <button type="button" aria-label="重置天赋和精通"
              onClick={() => { save.talents = {}; save.mastery = 0; b.heroHp = Math.min(b.heroHp, totalStats(save).hp); setPanelMsg("天赋与精通已重置，点数全部退还（剩余点数见上方），重新分配吧"); persist(true); bump(); }}
              className="mt-4 rounded-full bg-[var(--bg)] px-4 py-2 text-sm font-semibold">
              重置天赋+精通（免费，点数全退）
            </button>
          </section>
        )}

        {tab === "dex" && (() => {
          const got = dexCount(save);
          const got2 = dex2Count(save);
          const got3 = dex3Count(save);
          const got4 = dex4Count(save);
          const pick = dexPick ? (SPECIES[dexPick] ?? DIGI_SPECIES[dexPick] ?? DRAGON_SPECIES[dexPick] ?? GUIXU_SPECIES[dexPick]) : undefined;
          const pickIsDigi = !!dexPick && !!DIGI_SPECIES[dexPick];
          const pickIsDragon = !!dexPick && !!DRAGON_SPECIES[dexPick];
          const pickIsGuixu = !!dexPick && !!GUIXU_SPECIES[dexPick];
          const pickSeen = dexPick
            ? ((pickIsGuixu ? save.dex4[dexPick] : pickIsDragon ? save.dex3[dexPick] : pickIsDigi ? save.dex2[dexPick] : save.dex[dexPick]) ?? 0)
            : 0;
          return (
            <section ref={dexPanelRef} aria-label="海洋生物图鉴"
              className={`jy-scroll-anchor mt-3 rounded-2xl bg-[var(--surface)] p-3 ${dexFlash ? "jy-flash" : ""}`}>
              <h3 className="font-black">📖 海洋生物图鉴（{got} / {SPECIES_KEYS.length}）</h3>
              <p aria-label="图鉴说明" className="jy-sticky-tip sticky z-10 mt-1 rounded-2xl bg-[var(--surface)] px-2 py-1.5 text-[13px] leading-relaxed text-[var(--dim)] shadow-md">
                {pick && pickSeen > 0
                  ? `「${pick.name}」${pick.fact}（已击杀 ×${pickSeen}）`
                  : pick && pickIsGuixu
                    ? "？？？归墟异兽——六海域每区 1 种，龙宫祭司、无尽深渊与魔域也有，打死掉潮晶"
                    : pick && pickIsDragon
                    ? "？？？神话龙——去无尽深渊或龙宫龙王轮换里打死它点亮"
                    : pick && pickIsDigi
                    ? "？？？异次元数码怪兽——等空间裂缝出现时进去打死它点亮"
                    : pick
                      ? "？？？打死它才能点亮图鉴——去更深的海域找找吧（无尽深渊有全部 56 种，神兽多在龙宫）"
                      : `打死怪物点亮图鉴，每种永久攻击/生命+0.25%（当前 +${got * 0.25}%，集齐 56 种 +14%）。山海经神兽多在龙宫与无尽深渊，点已点亮生物看科普`}
              </p>
              <div className="mt-2 grid grid-cols-6 gap-1.5 sm:grid-cols-8">
                {SPECIES_KEYS.map((k) => {
                  const seen = save.dex[k] ?? 0;
                  const sp = SPECIES[k];
                  if (!sp) return null;
                  return seen > 0 ? (
                    <button key={k} type="button" aria-label={`图鉴 ${sp.name} 已击杀${seen}次`}
                      aria-pressed={dexPick === k}
                      onClick={() => setDexPick(k)}
                      className={`relative flex flex-col items-center gap-0.5 rounded-xl bg-[var(--bg)] px-0.5 py-1.5 text-[11px] font-semibold ${dexPick === k ? "ring-2 ring-[#f2b93c]" : ""}`}>
                      <img src={MON_IMG[k]} alt={sp.name} className="h-11 w-11 object-contain" />
                      <span className="max-w-full break-all text-[10px] leading-tight">{sp.name}</span>
                      <span className="absolute right-1 top-0.5 text-[10px] text-[var(--dim)]">×{seen}</span>
                    </button>
                  ) : (
                    <button key={k} type="button" aria-label="未解锁生物"
                      aria-pressed={dexPick === k}
                      onClick={() => setDexPick(k)}
                      className={`flex flex-col items-center gap-0.5 rounded-xl bg-[var(--bg)] px-0.5 py-1.5 text-[11px] font-semibold text-[var(--dim)] opacity-75 ${dexPick === k ? "ring-2 ring-[var(--border)]" : ""}`}>
                      <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center text-3xl font-black opacity-45">?</span>
                      <span>???</span>
                    </button>
                  );
                })}
              </div>
              <h3 className="mt-4 font-black">🌌 异次元数码图鉴（{got2} / {DIGI_KEYS.length}）</h3>
              <p aria-label="数码图鉴说明" className="mt-1 text-[13px] leading-relaxed text-[var(--dim)]">
                战斗中随机出现空间裂缝（10 关后，推关胜利 3%），进入秘境打死数码怪兽点亮，
                每种技能伤害+0.5%（当前 +{got2 * 0.5}%，集齐 8 种 +4%）。秘境 1-4 只小队配合，强度当前关+5，
                通关珍珠+强化石大奖，死了掉一关——量力而行！
              </p>
              <div className="mt-2 grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                {DIGI_KEYS.map((k) => {
                  const seen = save.dex2[k] ?? 0;
                  const sp = DIGI_SPECIES[k];
                  if (!sp) return null;
                  return seen > 0 ? (
                    <button key={k} type="button" aria-label={`数码图鉴 ${sp.name} 已击杀${seen}次`}
                      aria-pressed={dexPick === k}
                      onClick={() => setDexPick(k)}
                      className={`relative flex flex-col items-center gap-0.5 rounded-xl bg-[rgba(155,89,208,.10)] px-0.5 py-1.5 text-[11px] font-semibold ${dexPick === k ? "ring-2 ring-[#9b59d0]" : ""}`}>
                      <img src={MON_IMG[k]} alt={sp.name} className="h-11 w-11 object-contain" />
                      <span className="max-w-full break-all text-[10px] leading-tight">{sp.name}</span>
                      <span className="absolute right-1 top-0.5 text-[10px] text-[var(--dim)]">×{seen}</span>
                    </button>
                  ) : (
                    <button key={k} type="button" aria-label="未解锁数码怪兽"
                      aria-pressed={dexPick === k}
                      onClick={() => setDexPick(k)}
                      className={`flex flex-col items-center gap-0.5 rounded-xl bg-[rgba(155,89,208,.10)] px-0.5 py-1.5 text-[11px] font-semibold text-[var(--dim)] opacity-75 ${dexPick === k ? "ring-2 ring-[var(--border)]" : ""}`}>
                      <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center text-3xl font-black text-[#9b59d0] opacity-60">?</span>
                      <span>???</span>
                    </button>
                  );
                })}
              </div>
              <h3 className="mt-4 font-black">🐉 神话龙图鉴（{got3} / {DRAGON_KEYS.length}）</h3>
              <p aria-label="神话龙图鉴说明" className="mt-1 text-[13px] leading-relaxed text-[var(--dim)]">
                无尽深渊怪物池与龙宫龙王轮换（四海龙王按日期轮换）里出没，打死点亮，
                每种暴伤+2%（当前 +{got3 * 2}%，集齐 8 种 +16%）。点已点亮神话龙看科普。
              </p>
              <div className="mt-2 grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                {DRAGON_KEYS.map((k) => {
                  const seen = save.dex3[k] ?? 0;
                  const sp = DRAGON_SPECIES[k];
                  if (!sp) return null;
                  return seen > 0 ? (
                    <button key={k} type="button" aria-label={`神话龙图鉴 ${sp.name} 已击杀${seen}次`}
                      aria-pressed={dexPick === k}
                      onClick={() => setDexPick(k)}
                      className={`relative flex flex-col items-center gap-0.5 rounded-xl bg-[rgba(255,71,87,.10)] px-0.5 py-1.5 text-[11px] font-semibold ${dexPick === k ? "ring-2 ring-[#ff4757]" : ""}`}>
                      <img src={MON_IMG[k]} alt={sp.name} className="h-11 w-11 object-contain" />
                      <span className="max-w-full break-all text-[10px] leading-tight">{sp.name}</span>
                      <span className="absolute right-1 top-0.5 text-[10px] text-[var(--dim)]">×{seen}</span>
                    </button>
                  ) : (
                    <button key={k} type="button" aria-label="未解锁神话龙"
                      aria-pressed={dexPick === k}
                      onClick={() => setDexPick(k)}
                      className={`flex flex-col items-center gap-0.5 rounded-xl bg-[rgba(255,71,87,.10)] px-0.5 py-1.5 text-[11px] font-semibold text-[var(--dim)] opacity-75 ${dexPick === k ? "ring-2 ring-[var(--border)]" : ""}`}>
                      <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center text-3xl font-black text-[#ff4757] opacity-60">?</span>
                      <span>???</span>
                    </button>
                  );
                })}
              </div>
              <h3 className="mt-4 font-black">🌊 归墟异兽图鉴（{got4} / {GUIXU_KEYS.length}）· 潮晶 {fmtNum(save.tide || 0)}</h3>
              <p aria-label="归墟图鉴说明" className="mt-1 text-[13px] leading-relaxed text-[var(--dim)]">
                v2.1.0《归墟潮汐》：归墟海眼开启，8 种异兽混入六海域（每区 1 种）、龙宫祭司、
                无尽深渊与魔域。打死点亮每种攻速+0.75%（当前 +{(got4 * 0.75).toFixed(2)}%，集齐 +6%），
                击杀掉归墟潮晶（首点亮+5），潮晶在龙宫面板兑换非武器神器、衣橱兑换新时装。点已点亮异兽看科普。
              </p>
              <div className="mt-2 grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                {GUIXU_KEYS.map((k) => {
                  const seen = save.dex4[k] ?? 0;
                  const sp = GUIXU_SPECIES[k];
                  if (!sp) return null;
                  return seen > 0 ? (
                    <button key={k} type="button" aria-label={`归墟图鉴 ${sp.name} 已击杀${seen}次`}
                      aria-pressed={dexPick === k}
                      onClick={() => setDexPick(k)}
                      className={`relative flex flex-col items-center gap-0.5 rounded-xl bg-[rgba(14,165,183,.12)] px-0.5 py-1.5 text-[11px] font-semibold ${dexPick === k ? "ring-2 ring-[#0ea5b7]" : ""}`}>
                      <img src={MON_IMG[k]} alt={sp.name} className="h-11 w-11 object-contain" />
                      <span className="max-w-full break-all text-[10px] leading-tight">{sp.name}</span>
                      <span className="absolute right-1 top-0.5 text-[10px] text-[var(--dim)]">×{seen}</span>
                    </button>
                  ) : (
                    <button key={k} type="button" aria-label="未解锁归墟异兽"
                      aria-pressed={dexPick === k}
                      onClick={() => setDexPick(k)}
                      className={`flex flex-col items-center gap-0.5 rounded-xl bg-[rgba(14,165,183,.12)] px-0.5 py-1.5 text-[11px] font-semibold text-[var(--dim)] opacity-75 ${dexPick === k ? "ring-2 ring-[var(--border)]" : ""}`}>
                      <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center text-3xl font-black text-[#0ea5b7] opacity-60">?</span>
                      <span>???</span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })()}

        {tab === "achieve" && (() => {
          // v2.0.5 成就页签：未达成（默认，按完成度从高到低）/ 已达成（可领取在前）
          const withProg = ACHIEVEMENTS.map((a, idx) => ({
            a, idx, done: a.check(save), claimed: save.claimed.includes(a.id),
            prog: achievementProgress(a, save),
          }));
          const todo = withProg.filter((x) => !x.done)
            .sort((x, y) => y.prog.pct - x.prog.pct || x.idx - y.idx);
          const doneList = withProg.filter((x) => x.done)
            .sort((x, y) => Number(x.claimed) - Number(y.claimed) || x.idx - y.idx);
          const claimableCount = doneList.filter((x) => !x.claimed).length;
          const list = achTab === "todo" ? todo : doneList;
          return (
          <section aria-label="成就" className="mt-3 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-full bg-[var(--surface)] p-1" role="tablist" aria-label="成就分类">
                <button type="button" role="tab" aria-selected={achTab === "todo"}
                  aria-label={`未达成成就 ${todo.length} 个`}
                  onClick={() => setAchTab("todo")}
                  className={`rounded-full px-4 py-1.5 text-sm font-bold ${achTab === "todo" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--dim)]"}`}>
                  未达成 {todo.length}
                </button>
                <button type="button" role="tab" aria-selected={achTab === "done"}
                  aria-label={`已达成成就 ${doneList.length} 个${claimableCount ? ` ${claimableCount} 个可领取` : ""}`}
                  onClick={() => setAchTab("done")}
                  className={`rounded-full px-4 py-1.5 text-sm font-bold ${achTab === "done" ? "bg-[var(--accent)] text-[var(--on-accent)]" : "text-[var(--dim)]"}`}>
                  已达成 {doneList.length}{claimableCount ? ` · ${claimableCount}可领` : ""}
                </button>
              </div>
              <p className="text-sm text-[var(--dim)]">
                已领取 {save.claimed.length}/{ACHIEVEMENTS.length}
                {achTab === "todo" ? " · 按完成度排序，最接近的在最前" : ""}
              </p>
            </div>
            {list.length === 0 && (
              <p className="rounded-2xl bg-[var(--surface)] p-4 text-center text-sm text-[var(--dim)]">
                {achTab === "todo" ? "🎉 全部成就已达成！" : "还没有达成的成就，去未达成页签看看最接近的目标"}
              </p>
            )}
            {list.map(({ a, done, claimed, prog }) => (
                <div key={a.id} className={`flex items-center gap-3 rounded-2xl bg-[var(--surface)] p-3 ${claimed ? "opacity-55" : ""}`}>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold">{claimed ? "✅ " : done ? "🎁 " : "🔒 "}{a.name}</div>
                    <div className="text-xs text-[var(--dim)]">{a.desc} · 奖励 🪙{fmtNum(a.gold)} 💎{fmtNum(a.stones)}</div>
                    {!done && (
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-[var(--border)]"
                          role="progressbar" aria-label={`${a.name}完成度`}
                          aria-valuenow={Math.floor(prog.pct)} aria-valuemin={0} aria-valuemax={100}>
                          <div className="h-full rounded-full bg-[#f2b93c]" style={{ width: `${prog.pct}%` }} />
                        </div>
                        <span className="shrink-0 text-xs font-bold tabular-nums text-[var(--dim)]">
                          {fmtNum(prog.cur)}/{fmtNum(prog.need)} · {Math.floor(prog.pct)}%
                        </span>
                      </div>
                    )}
                  </div>
                  <button type="button" aria-label={`领取成就${a.name}`}
                    disabled={!done || claimed}
                    onClick={() => {
                      save.claimed.push(a.id);
                      save.gold += a.gold;
                      save.stones += a.stones;
                      addLog(b, `成就【${a.name}】奖励金币+${fmtNum(a.gold)} 强化石+${fmtNum(a.stones)}`);
                      playSound("loot", save.sound);
                      persist(true); bump();
                    }}
                    className="shrink-0 rounded-full bg-[#ff7a45] px-4 py-1.5 font-bold text-white disabled:opacity-40">
                    {claimed ? "已领取" : done ? "领取" : "未达成"}
                  </button>
                </div>
            ))}
          </section>
          );
        })()}

        {tab === "stats" && (
          <section aria-label="属性面板" className="mt-3 rounded-2xl bg-[var(--surface)] p-4">
            <div className="mb-3 flex items-baseline justify-between">
              <h3 className="font-black">属性</h3>
              <span aria-label={`总战力${fmtNum(powerScore(save))}`} className="text-sm font-bold text-[#c98a1b]">
                · 战力 {fmtNum(powerScore(save))}
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {(Object.keys(STAT_NAMES) as StatKey[]).map((k) => (
                <div key={k} className="flex justify-between">
                  <dt className="shrink-0 text-[var(--dim)]">{STAT_NAMES[k]}</dt>
                  <dd className="text-right font-bold tabular-nums">
                    {k === "spd" ? stats[k].toFixed(2) : fmtStat(k, stats[k])}
                  </dd>
                </div>
              ))}
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">总战力</dt>
                <dd className="text-right font-bold tabular-nums text-[#c98a1b]">{fmtNum(powerScore(save))}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">伙伴</dt>
                <dd className="text-right font-bold tabular-nums">{pet ? `${pet.def.name}${pet.lv >= PET_AWAKEN_LV ? "·觉醒" : ""} Lv${pet.lv} · ${pet.def.desc}${pet.lv >= PET_AWAKEN_LV ? "（×1.5）" : ""}` : "未解锁（第5关）"}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">珍珠</dt>
                <dd className="text-right font-bold tabular-nums">{fmtNum(save.pearls)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">深海奇遇</dt>
                <dd className="text-right font-bold tabular-nums">{fmtNum(save.counters.events ?? 0)} 次</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">海洋图鉴</dt>
                <dd className="text-right font-bold tabular-nums">{dexCount(save)}/{SPECIES_KEYS.length} · 攻击/生命+{dexCount(save) * 0.25}%</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">数码图鉴</dt>
                <dd className="text-right font-bold tabular-nums">{dex2Count(save)}/{DIGI_KEYS.length} · 技能伤害+{dex2Count(save) * 0.5}%</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">神话龙图鉴</dt>
                <dd className="text-right font-bold tabular-nums">{dex3Count(save)}/{DRAGON_KEYS.length} · 暴伤+{dex3Count(save) * 2}%</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">归墟图鉴</dt>
                <dd className="text-right font-bold tabular-nums">{dex4Count(save)}/{GUIXU_KEYS.length} · 攻速+{(dex4Count(save) * 0.75).toFixed(2)}% · 潮晶{fmtNum(save.tide || 0)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">归墟神器</dt>
                <dd className="text-right font-bold tabular-nums">🔥 {relicOwnedCount(save)}/4 已拥有 · 穿戴共鸣 {relicWornCount(save)}/4{relicWornCount(save) >= 4 ? "（攻命+5% 技能+10% 暴伤+20%）" : relicWornCount(save) >= 2 ? "（攻命+5%）" : ""}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">皮肤衣橱</dt>
                <dd className="text-right font-bold tabular-nums">{skinCount(save)}/{SKINS.length} · 攻击/生命+{skinCount(save)}%{wornSkin(save) ? ` · 穿戴${wornSkin(save)?.name}` : ""} · 霓裳碎片{fmtNum(save.silk || 0)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">专武碎片 / 定海神针</dt>
                <dd className="text-right font-bold tabular-nums">🔥 {fmtNum(save.shards)}/10 · {save.needle.done ? "已获得" : `线索 ${save.needle.clues.length}/3`}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">五行龙珠</dt>
                <dd className="text-right font-bold tabular-nums">🔮 {orbCount(save)}/5 · 精华{fmtNum(save.essence)}{orbCount(save) >= 5 && !save.ng.unlocked ? " · 可挑战通天神龟" : ""}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">周目 / 仙力</dt>
                <dd className="text-right font-bold tabular-nums">
                  {save.ng.unlocked
                    ? `${save.realm === 2 ? "☁️ 二周目·瑶池仙宫" : "🌊 一周目·下界"} · 仙力${fmtNum(save.ng.xianli)} · 下界攻/命+${xianliBackPct(save).toFixed(1)}%`
                    : "一周目 · 集齐五行龙珠挑战通天神龟开启二周目"}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">无尽魔域</dt>
                <dd className="text-right font-bold tabular-nums">👹 最高 {save.demon.best} 层 · 累计 {save.demon.clears} 层{save.lv < DEMON.unlockLv ? ` · ${DEMON.unlockLv}级解锁` : ""}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">轮回 / 印记</dt>
                <dd className="text-right font-bold tabular-nums">♻️ {reincName(save.reinc ?? 0)}（{save.reinc ?? 0}/{REINC_MAX}档）· 攻/命+{reincMarkPct(save.reinc ?? 0)}% · 怪×{reincMonsterMult(save.reinc ?? 0).toFixed(2)} 经验×{reincExpMult(save.reinc ?? 0).toFixed(2)} 金币×{reincRewardMult(save.reinc ?? 0).toFixed(2)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">龙宫挑战券</dt>
                <dd className="text-right font-bold tabular-nums">🎫 {fmtNum(tickets)} 张</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">龙宫扫荡券</dt>
                <dd className="text-right font-bold tabular-nums">🧹 {fmtNum(sweepTickets)} 张 · 已扫荡 {fmtNum(save.counters.sweepCount ?? 0)} 次</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">装备总战力</dt>
                <dd className="text-right font-bold tabular-nums">{fmtNum(SLOT_KEYS.reduce((sum, s) => sum + gearScore(save.gear[s]), 0))}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">最高关卡</dt>
                <dd className="text-right font-bold tabular-nums">
                  {save.cleared ? `已通关 · 无尽${save.endlessBest}` : `${save.maxStage} / ${MAX_STAGE}`}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">Boss / 精英击杀</dt>
                <dd className="text-right font-bold tabular-nums">{fmtNum(save.counters.bossKills)} / {fmtNum(save.counters.eliteKills)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-[var(--dim)]">传说掉落 / 分解</dt>
                <dd className="text-right font-bold tabular-nums">{fmtNum(save.counters.legendFound)} / {fmtNum(save.counters.decomposed)}</dd>
              </div>
            </dl>
            <div className="mt-4 border-t border-[var(--border)] pt-4 text-sm">
              <div className="font-bold">
                职业：{cls?.name}{job ? ` · 转职【${job.name}】` : save.lv >= 15 ? " · 可转职" : ` · 15级转职（还差${15 - save.lv}级）`}
              </div>
              {job && <p className="mt-0.5 text-[var(--dim)]">被动：{job.desc}</p>}
              <div className="mt-2 font-bold">
                二次转职：{job2 ? `【${job2.name}】` : save.lv >= JOB2_LV ? "可二次转职（见天赋面板）" : `${JOB2_LV}级二次转职（还差${JOB2_LV - save.lv}级）`}
              </div>
              {job2 && <p className="mt-0.5 text-[var(--dim)]">二转被动：{job2.desc}（天赋面板可花 {JOB2_RESET_PEARLS} 珍珠重置重选）</p>}
              <p className="mt-1 text-[var(--dim)]">龙宫副本：已通关 {fmtNum(dungeon.clears)} 次 · 今日剩余 {dungeon.left} 次 · 🎫挑战券 {fmtNum(tickets)} 张 · 🧹扫荡券 {fmtNum(sweepTickets)} 张（手动通关1次后解锁扫荡，1张一键领整套通关奖励；来源活动/手动通关25%掉/裂缝20%掉/30珍珠购买）</p>
              <p className="mt-1 text-[var(--dim)]">异次元海域：10 关后推关胜利 3% 刷空间裂缝，秘境数码怪兽 1-4 只，通关大奖、死了掉一关</p>
              <p className="mt-1 text-[var(--dim)]">双神器：龙宫/裂缝通关掉职业专武或碎片（10 碎片兑换）；奇遇三线索集齐参加定海神针试炼，通关必得隐藏神器（神器可在背包手动卖/分解、自动出售不碰，误卖可再次试炼重新获得；重复专武可在背包一键卖/分解清理，背包上限 100 件）。怪物暴走：精英/Boss/小队每18秒预警1秒后10倍伤害，穿戴定海神针后手动点主动按钮群体晕眩3秒打断（冷却30秒）</p>
              <p className="mt-1 text-[var(--dim)]">归墟潮汐（v2.1.0）：8 种归墟异兽混入六海域/龙宫/深渊/魔域，图鉴每种攻速+0.75%；杀异兽掉归墟潮晶，龙宫面板兑换 4 件非武器神器（潮冠/鲸铠/潮靴/潮心，2件共鸣攻命+5%、4件技能+10%暴伤+20%），衣橱新增 4 套新装（星潮歌姬/鲸落守望/归墟祭司/混沌轮回，霓裳+潮晶双币）</p>
              <p className="mt-1 text-[var(--dim)]">装备锁定与自动出售：背包/已穿详情可锁定装备（防卖/分解/自动出售/一键处理）；自动出售新增「卖所有不如身上的」，不如已穿同部位的掉落全自动卖、比身上好的保留。低关刷装爆率衰减：低于最高关50关起衰减、差200关只剩10%（Boss必掉也衰减），回高关恢复</p>
              <p className="mt-1 text-[var(--dim)]">二周目：屠神话龙掉五行龙珠，集齐挑战通天神龟开启瑶池仙宫；天界推关攒仙力，回下界 10% 反哺攻/命</p>
              <p className="mt-1 text-[var(--dim)]">仙阶/魔域/轮回：81-100 级仙阶经验 2 万起每级×1.18；100 级解锁无尽魔域冲层（怪血每层+25%怪攻+15%，每日前10层通关珍珠+5 碎片+2）与轮回 15 档（1 级重开保留图鉴时装成就，每档怪+35% 收益+50% 印记攻/命+5%），入口在龙宫面板</p>
              {save.lv >= 15 && (
                <button type="button" aria-label={job ? "更换转职" : "选择转职"}
                  onClick={() => { setJobOpen(true); setJobDismissed(false); }}
                  className="mt-2 rounded-full bg-[var(--accent)] px-4 py-2 font-bold text-[var(--on-accent)]">
                  {job ? `更换转职（🪙${fmtNum(JOB_RESET_COST(save.lv))}）` : "选择转职"}
                </button>
              )}
            </div>
            <div className="mt-5 border-t border-[var(--border)] pt-4">
              {!confirmReset ? (
                <button type="button" onClick={() => setConfirmReset(true)}
                  className="rounded-full bg-[var(--bg)] px-4 py-2 text-sm font-semibold text-red-500">
                  重置存档
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span>确定删除存档重新选职业？</span>
                  <button type="button" onClick={doReset}
                    className="rounded-full bg-red-500 px-4 py-2 font-bold text-white">确定重置</button>
                  <button type="button" onClick={() => setConfirmReset(false)}
                    className="rounded-full bg-[var(--bg)] px-4 py-2 font-semibold">取消</button>
                </div>
              )}
            </div>
          </section>
        )}

        <footer className="mt-6 flex items-center justify-between gap-2">
          <button type="button" aria-label={`鲸语版本 v${VERSION} ${EDITION}`} onClick={onVersionBadgeClick}
            className="min-h-0 cursor-pointer select-none whitespace-nowrap rounded-full border border-current px-2 py-px text-[11.5px] font-bold text-[var(--accent)]">
            鲸语 v{VERSION} · {EDITION}
          </button>
          <span className="text-xs text-[var(--dim)]">图鉴 {dexCount(save)}/{SPECIES_KEYS.length}{pet ? ` · 伙伴 ${pet.def.name} Lv${pet.lv}` : ""} · 珍珠 {fmtNum(save.pearls)}</span>
        </footer>
      </main>

      {/* 选职业 */}
      {!save.cls && (
        <div className="fixed inset-0 z-20 overflow-y-auto bg-[#06283f]/85 p-4 backdrop-blur-sm">
          <div className="mx-auto max-w-lg pt-safe">
            <h1 className="mt-6 text-center text-3xl font-black text-white">《鲸语》</h1>
            <p className="mt-2 text-center">
              <span aria-label={`版本 v${VERSION} ${EDITION}`}
                className="whitespace-nowrap rounded-full border border-cyan-200 px-2.5 py-0.5 text-xs font-bold text-cyan-100">
                v{VERSION} · {EDITION}
              </span>
            </p>
            <p className="mt-1 text-center text-sm text-cyan-100">
              鲸语碎片散落六片海域 · 60 关主线 + 无尽深渊 + 龙宫副本<br />56 种生物图鉴 + 数码/神话龙/归墟异兽图鉴 · 100 级上限（仙阶81-100）· 二次转职<br />归墟潮汐：杀异兽攒潮晶换神器防具与新时装 · 无尽魔域 · 轮回 15 档<br />选择鲸鱼娘的职业，潜入深海打宝吧
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 pb-8">
              {(Object.keys(CLASSES) as ClassKey[]).map((key) => (
                <button key={key} type="button" aria-label={`选择${CLASSES[key].name}`}
                  onClick={() => chooseClass(key)}
                  className="jy-pop rounded-3xl bg-white/95 p-3 text-center shadow-xl transition-transform active:scale-95">
                  <img src={HERO_IMG[key]} alt={`鲸鱼娘${CLASSES[key].name}`} className="mx-auto h-36 object-contain" />
                  <div className="mt-1 text-lg font-black" style={{ color: CLASSES[key].color }}>{CLASSES[key].name}</div>
                  <div className="text-xs text-slate-500">{CLASSES[key].desc}</div>
                  <div className="mt-1 text-xs text-slate-400">
                    生命{CLASSES[key].base.hp} 攻击{CLASSES[key].base.atk} 防御{CLASSES[key].base.def}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-400">
                    转职：{CLASSES[key].jobs[0].name} / {CLASSES[key].jobs[1].name}<br />
                    二转：{CLASSES[key].jobs2[0].name} / {CLASSES[key].jobs2[1].name}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 剧情 */}
      {story && save.cls && (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/60 p-4 pb-safe sm:items-center">
          <div className="jy-pop w-full max-w-sm rounded-3xl bg-[var(--surface)] p-5 text-[var(--text)] shadow-2xl" role="dialog" aria-label="剧情">
            <h2 className="text-center text-lg font-black">{story.title}</h2>
            {story.lines.map((line) => (
              <p key={line} className="mt-2.5 text-sm leading-relaxed">{line}</p>
            ))}
            <button type="button" aria-label="继续冒险"
              onClick={() => { setStory(null); bump(); setTimeout(() => maybeStoryRef.current(), 50); }}
              className="mt-5 w-full rounded-full bg-[#ff7a45] py-2.5 font-bold text-white">
              继续冒险
            </button>
          </div>
        </div>
      )}

      {/* 离线收益 */}
      {offline && save.cls && (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/60 p-4 pb-safe sm:items-center">
          <div className="jy-pop w-full max-w-sm rounded-3xl bg-[var(--surface)] p-5 text-center text-[var(--text)] shadow-2xl" role="dialog" aria-label="离线收益">
            <h2 className="text-lg font-black">🌙 离线收益</h2>
            <p className="mt-2 text-sm text-[var(--dim)]">
              你离开了约 {offline.hours >= 1 ? `${offline.hours.toFixed(1)} 小时` : `${Math.round(offline.hours * 60)} 分钟`}，
              鲸鱼娘在第 {save.stage} 关自动打宝（50% 效率，上限 12 小时）
            </p>
            <p className="mt-3 text-xl font-black">经验 +{fmtNum(offline.exp)}　🪙 +{fmtNum(offline.gold)}</p>
            <button type="button" aria-label="领取离线收益" onClick={claimOffline}
              className="mt-5 w-full rounded-full bg-[#ff7a45] py-2.5 font-bold text-white">
              领取
            </button>
          </div>
        </div>
      )}

      {/* 转职 */}
      {showJobModal && cls && (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/60 p-4 pb-safe sm:items-center">
          <div className="jy-pop w-full max-w-md rounded-3xl bg-[var(--surface)] p-5 text-[var(--text)] shadow-2xl" role="dialog" aria-label="转职">
            <h2 className="text-center text-lg font-black">⚔️ {save.job ? "更换转职" : "15 级转职"}</h2>
            <p className="mt-1 text-center text-sm text-[var(--dim)]">
              {cls.name}二选一{save.job ? `，更换需 🪙${fmtNum(JOB_RESET_COST(save.lv))}` : "，之后可花金币重置"}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {cls.jobs.map((j) => (
                <button key={j.id} type="button" aria-label={`转职为${j.name}`}
                  disabled={save.job === j.id || (!!save.job && save.gold < JOB_RESET_COST(save.lv))}
                  onClick={() => chooseJob(j.id)}
                  className={`rounded-3xl p-4 text-center shadow transition-transform active:scale-95 disabled:opacity-50 ${save.job === j.id ? "ring-2 ring-[#ff7a45]" : ""}`}
                  style={{ background: cls.color }}>
                  <div className="text-lg font-black text-white">{j.name}</div>
                  <div className="mt-1 text-xs leading-relaxed text-white/90">{j.desc}</div>
                  {save.job === j.id && <div className="mt-1 text-xs font-bold text-amber-200">当前转职</div>}
                </button>
              ))}
            </div>
            <button type="button" aria-label="稍后再选转职"
              onClick={() => { setJobDismissed(true); setJobOpen(false); bump(); }}
              className="mt-4 w-full rounded-full bg-[var(--bg)] py-2.5 font-semibold">
              稍后再选
            </button>
          </div>
        </div>
      )}

      {/* v2.5.4 游戏内公告：新版本首次进游戏自动弹（noticeSeen≠VERSION
          且已选职业），顶部📢按钮随时重开；排在掉落/剧情/离线/奇遇/
          裂缝/转职之后，不抢其它弹窗。关闭即记已读，同版本不再弹。 */}
      {(noticeOpen || (noticeUnread && !!save.cls)) && !pendingLoot && !pendingEvent && !pendingRift && !story && !offline && !showJobModal && (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/60 p-4 pb-safe sm:items-center">
          <div className="jy-pop max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-3xl bg-[var(--surface)] text-[var(--text)] shadow-2xl" role="dialog" aria-label="游戏公告">
            <img src={expansionBanner} alt="资料片《跨海迎新》宣传图：鲸鱼娘举着金色龙宫扫荡券，伙伴们抱着礼物，龙宫大门敞开白龙迎客"
              className="w-full rounded-t-3xl object-cover" />
            <div className="p-5 pt-4">
              <h2 className="text-center text-lg font-black">📢《鲸语》v{VERSION} 资料片《{EDITION}》开启！</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed">
                <div>
                  <p className="font-black text-[#c98a1b]">🧹 新系统《龙宫扫荡券》：龙宫一键扫荡</p>
                  <ul className="mt-0.5 list-disc space-y-1 pl-5 text-[var(--dim)]">
                    <li>手动通关龙宫 1 次后解锁：1 张扫荡券在龙宫面板一键领整套通关奖励（珍珠+25、强化石+80、伙伴碎片+3、霓裳碎片+5、潮晶+6、五波装备 5 件、20% 专武否则碎片+2），不耗每日次数/挑战券，还能连扫 ×5。</li>
                    <li>扫荡券来源：资料片活动登录礼每天+1、资料片礼包+2、龙宫闹春里程碑、手动通关龙宫 25% 掉、裂缝通关 20% 掉，也可 30 珍珠购买。</li>
                    <li>扫荡不点亮图鉴、不掉龙珠——想刷图鉴龙珠还是手动打龙宫，两种打法各有收获。</li>
                  </ul>
                </div>
                <div>
                  <p className="font-black text-[#d63031]">🎆 资料片活动《跨海迎新·龙宫闹春》（12月31日-1月7日，共8天）</p>
                  <ul className="mt-0.5 list-disc space-y-1 pl-5 text-[var(--dim)]">
                    <li>活动延长到 1 月 7 日：每天 3 个迎新目标（击杀 88/精英Boss 3/奇遇 2）+登录礼（珍珠+8、伙伴碎片+4、扫荡券+1），8 天全勤珍珠约 304、碎片约 80、扫荡券约 17。</li>
                    <li><b>资料片礼包</b>只领一次：扫荡券+2、珍珠+18、伙伴碎片+6，悬赏页活动区领取。</li>
                    <li><b>龙宫闹春</b>：活动期间龙宫每日次数+2（3→5）；通关龙宫（手动+扫荡）累计 5/15/30 次领珍珠/扫荡券/潮晶/霓裳大奖，活动结束前记得领取。</li>
                    <li>任意 1 天 3 目标全完成解锁纪念成就【跨海迎新】；主界面顶部资料片横幅点开直达活动区。</li>
                  </ul>
                </div>
                <div>
                  <p className="font-black text-[#0b6fa4]">🧭 上版回顾《潮汐远征》</p>
                  <p className="mt-0.5 text-[var(--dim)]">
                    伙伴远征派遣（闲置伙伴派往六海域离线产出）、装备 3 合 1 熔炼、快速巡海（每日首免 2 小时收益）；
                    轮回 15 档倍速模拟无卡关墙，经验倍率与金币分离高档不再瞬间满级。
                  </p>
                </div>
                <div>
                  <p className="font-black">🐳 近期回顾</p>
                  <ul className="mt-0.5 list-disc space-y-1 pl-5 text-[var(--dim)]">
                    <li>装备不再封顶 85 级：普通档上限 Lv100，每进一档轮回涨约 27 级，混沌5 Lv500 满级；不打轮回刷深渊也突破不了当前档上限。</li>
                    <li>轮回新增「终焉之战」：先打过魔化鲸鱼娘·女魔头才能轮回。70% 血召唤助战先集火清召唤，40% 狂暴，10% 无敌 10 秒后虚弱承伤+50%；失败/撤退无惩罚，首胜珍珠+潮晶+当档上限传说装备保底。</li>
                    <li>牧师加强、一键穿戴神器优先不会被普通装换下、魔域可从第 1 层重打刷周常。</li>
                    <li>锁关按钮舞台下方整行常显；轮回不丢金币（旧版 20 亿上限 bug 已解除）；背包 100 格，神器可卖可分解、一键清重复。</li>
                  </ul>
                </div>
                <p className="text-[var(--dim)]">老存档自动延续，进度装备不重置。有新问题欢迎继续反馈截图，看到就修 🐳</p>
              </div>
              <div className="mt-5 space-y-2">
                {festShow && (
                  <button type="button" aria-label="去参加资料片跨海迎新活动领礼包"
                    onClick={() => { closeNotice(); openFestival(); }}
                    className="w-full rounded-full bg-[#ff4757] py-2.5 text-sm font-black text-white active:scale-[.98]">
                    🎆 去参加资料片《跨海迎新》领礼包
                  </button>
                )}
                <button type="button" aria-label="知道了 关闭公告" onClick={closeNotice}
                  className={`w-full rounded-full py-2.5 text-sm font-bold ${festShow ? "bg-[var(--bg)]" : "bg-[#ff7a45] text-white"}`}>
                  知道了，开始游戏
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 空间裂缝选择弹窗（排在掉落/剧情/离线/奇遇之后） */}
      {pendingRift && save.cls && !pendingLoot && !pendingEvent && !story && !offline && !showJobModal && (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/60 p-4 pb-safe sm:items-center">
          <div className="jy-pop w-full max-w-sm rounded-3xl bg-[var(--surface)] p-5 text-[var(--text)] shadow-2xl" role="dialog" aria-label="空间裂缝">
            <h2 className="text-center text-lg font-black">🌌 空间裂缝出现！</h2>
            <p className="mt-2.5 text-sm leading-relaxed">
              海面撕开一道裂缝，异次元海域的气息涌出。里面有数码怪兽和意想不到的奖励，
              但强度按当前关+5（第 {riftStage(save)} 关，封顶 90），死了会掉一关进度
              （第 {save.stage} 关 → 第 {Math.max(1, save.stage - 1)} 关）。
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
              秘境随机 1-4 只数码怪兽小队配合（肉盾/奶妈/刺客/输出），点怪切换集火；
              打死点亮数码图鉴（技能伤害+0.5%/种），通关珍珠 3-8 + 强化石 20-50。
            </p>
            <div className="mt-5 space-y-2">
              <button type="button" aria-label="进入秘境 1到4只数码怪兽" onClick={enterRift}
                className="w-full rounded-full bg-[#9b59d0] py-2.5 text-sm font-bold text-white">
                🌌 进入秘境（1-4 只数码怪兽）
              </button>
              <button type="button" aria-label="绕开裂缝 继续推关"
                onClick={() => { setPendingRift(false); addLog(b, "绕开了空间裂缝"); bump(); }}
                className="w-full rounded-full bg-[var(--bg)] py-2.5 text-sm font-bold">
                绕开裂缝，继续推关
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 深海奇遇选择弹窗（排在掉落/剧情/离线之后） */}
      {pendingEvent && save.cls && !pendingLoot && !story && !offline && !showJobModal && (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/60 p-4 pb-safe sm:items-center">
          <div className="jy-pop w-full max-w-sm rounded-3xl bg-[var(--surface)] p-5 text-[var(--text)] shadow-2xl" role="dialog" aria-label="深海奇遇">
            <h2 className="text-center text-lg font-black">🌊 深海奇遇 · {pendingEvent.name}</h2>
            {pendingEvent.lines.map((line) => (
              <p key={line} className="mt-2.5 text-sm leading-relaxed">{line}</p>
            ))}
            <div className="mt-5 space-y-2">
              {eventOptions(save, pendingEvent).map((opt, i) => (
                <button key={opt.text} type="button" aria-label={opt.text}
                  disabled={!!opt.disabled}
                  onClick={() => chooseEvent(i)}
                  className={`w-full rounded-full py-2.5 text-sm font-bold disabled:opacity-45 ${i === 0 ? "bg-[#ff7a45] text-white" : "bg-[var(--bg)]"}`}>
                  {opt.text}{opt.disabled ? "（金币不足）" : ""}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 掉落弹窗 */}
      {pendingLoot && save.cls && !story && (
        <div className="fixed inset-0 z-20 flex items-end justify-center bg-black/55 p-4 pb-safe sm:items-center">
          <div className="jy-pop max-h-[92dvh] w-full max-w-sm overflow-y-auto rounded-3xl bg-[var(--surface)] p-5 text-[var(--text)] shadow-2xl" role="dialog" aria-label="装备掉落">
            <h2 className="text-center text-lg font-black">✨ 掉落装备！</h2>
            <img src={itemImg(pendingLoot)} alt="" className="mx-auto mt-2 h-20 w-20 object-contain" />
            <div className="text-center font-black" style={{ color: RARITIES[pendingLoot.rarity]?.color }}>
              {pendingLoot.name}
            </div>
            {(() => {
              const cur = save.gear[pendingLoot.slot];
              const diff = gearScore(pendingLoot) - gearScore(cur);
              return (
                <>
                  <p className="mt-1 text-center text-sm">
                    {cur ? <>当前已穿：{itemLine(cur)}<br /></> : <>当前部位为空<br /></>}
                    <span className={`font-black ${diff > 0 ? "text-green-500" : diff < 0 ? "text-red-400" : ""}`}>
                      战力 {fmtNum(gearScore(cur))} → {fmtNum(gearScore(pendingLoot))}
                      {diff > 0 ? `（▲${fmtNum(diff)}）` : diff < 0 ? `（▼${fmtNum(-diff)}）` : "（相同）"}
                    </span>
                  </p>
                  <div className="mt-2">{itemDetail(pendingLoot, cur)}</div>
                </>
              );
            })()}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => resolveLoot("equip")}
                className="rounded-full bg-[#ff7a45] py-2.5 font-bold text-white">穿戴</button>
              <button type="button" aria-label="放入背包" disabled={save.bag.length >= BAG_CAP}
                onClick={() => resolveLoot("bag")}
                className="rounded-full bg-[var(--accent)] py-2.5 font-bold text-[var(--on-accent)] disabled:opacity-40">
                入背包{save.bag.length >= BAG_CAP ? "（已满）" : ""}
              </button>
              <button type="button" disabled={isItemLocked(pendingLoot)}
                aria-label={isItemLocked(pendingLoot) ? `${pendingLoot.name}已锁定不可卖` : `卖掉${pendingLoot.name}`}
                onClick={() => resolveLoot("sell")}
                className="rounded-full bg-[var(--bg)] py-2.5 font-bold disabled:opacity-40">{isItemLocked(pendingLoot) ? "🔒已锁定" : `卖🪙${fmtNum(sellPrice(pendingLoot, save))}`}</button>
              <button type="button" disabled={isItemLocked(pendingLoot)}
                aria-label={isItemLocked(pendingLoot) ? `${pendingLoot.name}已锁定不可分解` : `分解${pendingLoot.name}`}
                onClick={() => resolveLoot("decompose")}
                className="rounded-full bg-[var(--bg)] py-2.5 font-bold disabled:opacity-40">{isItemLocked(pendingLoot) ? "🔒不可分解" : `分解💎${fmtNum(decomposeStones(pendingLoot))}`}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** 技能特效光圈层（v2.0.18）：元素色扩散环+符号，罩在主人/怪物身上，不挡点击 */
function FxRings({ fx, side }: { fx: Fx[]; side: "hero" | "mon" }) {
  return (
    <>
      {fx.filter((f) => f.side === side).map((f) => {
        const st = FX_STYLE[f.kind];
        return (
          <span key={f.id} aria-hidden="true" data-fx={f.kind}
            className="pointer-events-none absolute left-1/2 top-[38%] z-10">
            <span className="jy-fx-ring block h-24 w-24 rounded-full"
              style={{ border: `5px solid ${st.color}`, boxShadow: `0 0 22px ${st.color}, inset 0 0 18px ${st.color}` }} />
            <span className="jy-fx-glyph absolute left-1/2 top-1/2 text-3xl drop-shadow-[0_2px_6px_rgba(0,0,0,.7)]">
              {st.glyph}
            </span>
          </span>
        );
      })}
    </>
  );
}

function Bar({ value, max, color, label, compact }: { value: number; max: number; color: string; label: string; compact?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-full bg-black/50 ${compact ? "h-4" : "h-5"}`} aria-label={label}>
      <div className="h-full transition-all duration-150" style={{ width: `${Math.max(0, Math.min(100, (value / max) * 100))}%`, background: color }} />
      <span className={`absolute inset-0 flex items-center justify-center font-bold tabular-nums text-white drop-shadow ${compact ? "text-[10px]" : "text-[11px]"}`}>
        {label}
      </span>
    </div>
  );
}

function SkillButton({ skill, lv, cd, energy, color, ult, god, onCast }: {
  skill: Skill; lv: number; cd: number; energy: number; color: string; ult: boolean; god?: boolean; onCast: () => void;
}) {
  const locked = lv < skill.unlock;
  const ready = !locked && cd <= 0 && energy >= skill.cost;
  // 充能填充（与本地版 697704f 同步）：自下而上涨，普通青色、大招金色；
  // 冷却中显示冷却恢复进度，否则显示能量攒到释放门槛的进度。
  const prog = locked ? 0 : cd > 0 ? 1 - cd / skill.cd : Math.min(1, energy / skill.cost);
  const energyNow = Math.min(skill.cost, Math.floor(energy));
  const ultReady = ult && ready;
  return (
    <button type="button"
      aria-label={`技能${skill.name}${locked ? ` ${skill.unlock}级解锁` : ` 能量${energyNow}/${skill.cost}${ready ? " 可释放" : cd > 0 ? " 冷却中" : ""}`}`}
      data-charge={Math.round(prog * 100)}
      disabled={locked} onClick={onCast}
      // v2.0.4 技能卡固定高度：名称/描述(预留2行)/能量/状态各占固定行高，
      // 数字等宽；去掉高度过渡与就绪脉冲/缩放动画，充能/冷却变化不再上下抽动闪烁
      className="relative flex h-[106px] flex-col overflow-hidden rounded-2xl bg-[var(--surface)] px-1 py-2 text-center shadow"
      style={{
        border: ult ? "2px solid #f2b93c" : god ? "2px solid #9b59d0" : `1.5px solid ${ready ? "#2ea6c8" : color}`,
        boxShadow: ultReady
          ? "0 0 0 1px #ffd23e inset, 0 0 12px rgba(255,210,62,.8)"
          : ready
            ? "0 0 0 1px #2ea6c8 inset, 0 0 10px rgba(46,166,200,.45)"
            : undefined,
        background: ultReady ? "linear-gradient(180deg, #ffd23e, #f2a01c)" : undefined,
      }}>
      {/* 充能填充层（无高度过渡，直接跟随进度，避免抽动） */}
      <span aria-hidden="true" className="jy-charge pointer-events-none absolute inset-x-0 bottom-0"
        style={{
          height: `${Math.round(prog * 100)}%`,
          background: ult
            ? "linear-gradient(180deg, rgba(255,210,62,.38), rgba(242,160,28,.72))"
            : god
              ? "linear-gradient(180deg, rgba(155,89,208,.30), rgba(155,89,208,.62))"
              : "linear-gradient(180deg, rgba(46,166,200,.18), rgba(46,166,200,.42))",
          borderTop: ult ? "2px solid #ffd23e" : god ? "2px solid #c39bd3" : "2px solid rgba(46,166,200,.85)",
        }} />
      {/* 冷却遮罩：自上而下退去 */}
      {cd > 0 && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-[2]"
          style={{
            height: `${(cd / skill.cd) * 100}%`,
            background: "rgba(8,24,40,.38)",
            borderBottom: "2px solid rgba(120,190,225,.9)",
          }} />
      )}
      {/* v2.0.4 固定行高：名称 18px / 描述预留 2 行 26px / 能量 14px / 状态 14px，
          文案长短与数字位数变化都不改变卡高；等宽数字防左右抖 */}
      <span className="relative z-[1] block h-[18px] truncate text-[13px] font-black leading-[18px] tabular-nums sm:text-sm"
        style={{ color: ultReady ? "#6b4200" : locked ? "var(--dim)" : ult ? "#c07f0a" : god ? "#8e44ad" : "var(--text)" }}>
        {locked ? `🔒 Lv${skill.unlock}` : skill.name}
      </span>
      <span className="relative z-[1] block h-[26px] overflow-hidden text-[10px] leading-[13px] tabular-nums [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2]"
        style={{ color: ultReady ? "#7a5200" : "var(--dim)", fontWeight: ultReady ? 700 : undefined }}>
        {skill.desc}{god && lv >= 100 ? "·100级强化×1.5" : ""}
      </span>
      <span className="relative z-[1] block h-[14px] whitespace-nowrap text-[10px] font-bold leading-[14px] tabular-nums"
        style={{ color: ultReady ? "#7a5200" : "var(--dim)" }}>
        {locked ? `${skill.unlock}级解锁` : `能量 ${energyNow}/${skill.cost}`}
      </span>
      <span className="relative z-[1] block h-[14px] whitespace-nowrap text-[10px] font-black leading-[14px] tabular-nums"
        style={{ color: ultReady ? "#6b4200" : ready ? "#0b8a5f" : "var(--dim)" }}>
        {locked ? "未解锁" : ready ? "可释放" : cd > 0 ? "冷却中" : "攒能量"}
      </span>
    </button>
  );
}
