// 鲸语 — 界面与战斗循环。存档适配：Muse 卡片走 hatchWidget 状态桥，
// 独立页面走浏览器本地存储，同一份代码两种宿主。
(function () {
  'use strict';
  var E = JY.Engine;
  var root = document.getElementById('app');
  var inWidget = typeof window !== 'undefined' && window.hatchWidget &&
    typeof window.hatchWidget.getState === 'function';

  var save, lastSavedJson = '', offlinePending = null;
  if (inWidget) {
    save = E.migrateSave(window.hatchWidget.getState(E.defaultSave()));
  } /* [standalone-only] */ else {
    try { save = E.migrateSave(JSON.parse(localStorage.getItem('jingyu-save'))); }
    catch (e) { save = E.defaultSave(); }
  } /* [/standalone-only] */
  // 离线收益在首次 persist 前按旧 lastSeen 结算
  if (save.cls && save.lastSeen) offlinePending = E.offlineRewards(save, Date.now() - save.lastSeen);
  function persist() {
    if (Date.now() - save.lastSeen > 30000) save.lastSeen = Date.now(); // 节流，避免每杀都写存档
    var json = JSON.stringify(save);
    if (json === lastSavedJson) return;
    lastSavedJson = json;
    if (inWidget) window.hatchWidget.setState(JSON.parse(json));
    /* [standalone-only] */ else try { localStorage.setItem('jingyu-save', json); } catch (e) {} /* [/standalone-only] */
  }
  if (inWidget && window.addEventListener) {
    window.addEventListener('hatch-widget-state', function (ev) {
      var s = ev.detail && ev.detail.state;
      if (s && JSON.stringify(s) !== lastSavedJson && s.gear) { save = E.migrateSave(s); boot(); }
    });
  }
  if (JY.Sound) JY.Sound.setEnabled(save.sound !== false);
  document.addEventListener('pointerdown', function () { if (JY.Sound) JY.Sound.unlock(); });

  // ---------- 战斗瞬时状态（不进存档） ----------
  var B = null;
  function newBattle() {
    var st = E.totalStats(save);
    return {
      heroHp: st.hp, shield: 0, energy: 30, monster: null, monHp: 0,
      heroTimer: 0, monTimer: 0, petTimer: 0, dungeonIdx: -1, mons: null, focus: 0, petHp: 0, petMax: 0, healTimer: 0, cds: {}, stun: 0, pendingLoot: null,
      over: false, poisonT: 0, poisonTick: 0, bossEnraged: false, respawnAt: 0, noLoot: 0, combo: 0
    };
  }
  function stats() { return E.totalStats(save); }
  function enterDungeon() {
    var st = E.dungeonState(save, panelCtx.today());
    if (save.maxStage < JY.DUNGEON.unlockStage || B.dungeonIdx >= 0) return;
    if (st.left > 0) st.left--;
    else if (save.tickets > 0) { save.tickets--; log('🎫 使用挑战券进入龙宫（剩余 ' + save.tickets + ' 张）'); }
    else { log('🎫 今日龙宫次数用完且无挑战券，打怪有几率掉券'); return; }
    B.respawnAt = 0; renderControls();
    B.dungeonIdx = 0;
    B.heroHp = stats().hp; B.poisonT = 0;
    var pet = E.activePet(save);
    B.petMax = pet ? Math.round(stats().hp * 0.5 + pet.lv * 200) : 0;
    B.petHp = B.petMax;
    log('🐉 进入龙宫副本！今日剩余 ' + st.left + ' 次，挑战券 ' + (save.tickets || 0) + ' 张');
    persist(); spawnMonster(); renderPanels(); renderHeroHp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function artifactDrop(chance, shards) {
    if (Math.random() < chance) {
      var art = E.makeArtifact(save, save.cls);
      save.bag.push(art);
      gearTip('🔥 神器掉落！专武「' + art.name + '」已放入背包：' + JY.ARTIFACTS[save.cls].desc, 'ok');
      log('🔥 专武「' + art.name + '」掉落！');
    } else {
      save.shards = (save.shards || 0) + shards;
      log('获得专武碎片 +' + shards + '（现有 ' + save.shards + '/10，龙宫面板可兑换专武）');
    }
  }
  function enterTrial() {
    if (!save.needle || save.needle.clues.length < 3 || B.mons) return;
    B.respawnAt = 0;
    B.mons = E.needleTrialSquad(save).map(function (m) { return { m: m, hp: m.hp, timer: 0 }; });
    B.focus = 2; syncFocus();
    var pet = E.activePet(save);
    B.petMax = pet ? Math.round(stats().hp * 0.5 + pet.lv * 200) : 0;
    B.petHp = B.petMax; B.healTimer = 0; B.stun = 0; B.bossEnraged = false;
    B.heroHp = stats().hp;
    log('🐉 定海神针试炼开始！先杀九尾狐奶妈，小心器灵');
    renderArena(); renderMonster(); renderHeroHp(); renderControls();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function enterTurtle() {
    if (B.mons || JY.ORBS.some(function (o) { return !save.orbs[o.id]; })) return;
    B.mons = E.turtleSquad(save).map(function (m) { return { m: m, hp: m.hp, timer: 0 }; });
    B.focus = 0; syncFocus();
    var pet = E.activePet(save);
    B.petMax = pet ? Math.round(stats().hp * 0.5 + pet.lv * 200) : 0;
    B.petHp = B.petMax; B.healTimer = 0; B.stun = 0; B.bossEnraged = false;
    B.heroHp = stats().hp;
    log('🐢 通天神龟挑战！先杀云鹤奶妈，再战神龟');
    renderArena(); renderMonster(); renderHeroHp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function enterRift() {
    B.respawnAt = 0;
    B.mons = E.riftSquad(save).map(function (m) { return { m: m, hp: m.hp, timer: 0 }; });
    B.focus = 0;
    B.mons.forEach(function (x, i) { if (x.m.role === 'healer') B.focus = i; });
    syncFocus();
    var pet = E.activePet(save);
    B.petMax = pet ? Math.round(stats().hp * 0.5 + pet.lv * 200) : 0;
    B.petHp = B.petMax;
    B.healTimer = 0; B.stun = 0; B.bossEnraged = false;
    log('🌌 进入异次元海域！' + B.mons.length + ' 只数码怪兽围上来，集火 ' + B.monster.name + '（死了掉一关！）');
    renderArena(); renderMonster(); renderControls();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  var dndUntil = 0, dndSkipped = 0, dndBagged = 0, dndDec = 0, dndStones = 0;
  function dndActive() { return Date.now() < dndUntil; }
  function maybeRift() {
    if (save.stage < JY.RIFT.minStage || B.mons || B.dungeonIdx >= 0) return;
    if (Math.random() >= JY.RIFT.chance) return;
    if (dndActive()) { dndSkipped++; log('🔕 免打扰中，自动绕开空间裂缝'); return; }
    JY.Panels.queueChoice('🌌 空间裂缝出现！',
      ['海面撕开一道裂缝，异次元海域的气息涌出。里面有数码怪兽和意想不到的奖励，但强度按当前关+5，死了会掉一关进度。'],
      [
        { text: '进入秘境（1-4 只数码怪兽）', onPick: function () { enterRift(); } },
        { text: '绕开裂缝，继续推关', onPick: function () { log('绕开了空间裂缝'); } }
      ]);
  }
  function spawnMonster() {
    if (B.dungeonIdx >= 0) {
      B.mons = E.dungeonWave(save, B.dungeonIdx, panelCtx.today()).map(function (m) {
        return { m: m, hp: m.hp, timer: 0 };
      });
      // 默认集火奶妈（没有奶妈集火输出），玩家可点怪改顺序
      B.focus = 0;
      B.mons.forEach(function (x, i) { if (x.m.role === 'healer') B.focus = i; });
      syncFocus();
      B.monTimer = 0; B.stun = 0; B.bossEnraged = false; B.healTimer = 0;
      log('龙宫 ' + (B.dungeonIdx + 1) + '/5：' +
        B.mons.map(function (x) { return x.m.name; }).join('、') + ' 现身！集火 ' + B.monster.name);
      renderArena(); renderMonster();
      return;
    }
    B.mons = null;
    B.monster = E.monsterFor(save.stage, null, save.realm);
    if (E.loopTier(save) > 0) { B.monster.hp = Math.round(B.monster.hp * E.loopMult(save)); B.monster.atk = Math.round(B.monster.atk * E.loopMult(save)); B.monster.exp = Math.round(B.monster.exp * Math.pow(1.5, E.loopTier(save))); B.monster.gold = Math.round(B.monster.gold * Math.pow(1.5, E.loopTier(save))); }
    if (B.monster.golden) log('✨ 黄金怪出现：' + B.monster.name + '！打倒它奖励 5 倍！');
    B.monHp = B.monster.hp; B.monTimer = 0; B.stun = 0; B.bossEnraged = false;
    renderArena(); renderMonster(); maybeStory();
  }
  function maybeStory() {
    var zi = E.zoneIndex(save.stage);
    if (save.stage === zi * JY.STAGES_PER_ZONE + 1 && !save.seenStory['zone' + zi]) {
      save.seenStory['zone' + zi] = 1;
      JY.Panels.queueModal(JY.ZONES[zi].name, JY.ZONES[zi].story);
    }
    if (E.isBossStage(save.stage) && save.stage <= JY.BALANCE.maxStage && !save.seenStory['boss' + zi]) {
      save.seenStory['boss' + zi] = 1;
      JY.Panels.queueModal(JY.ZONES[zi].boss.name, JY.ZONES[zi].bossStory);
    }
    persist();
  }

  // ---------- 美术素材（Q版卡通，assets/ 下压缩 WebP） ----------
  function asset(name) {
    return (JY.ASSET_DATA && JY.ASSET_DATA[name]) || ('img/' + name + '.webp');
  }
  function spriteImg(name, cls) {
    return '<img class="sprite ' + (cls || '') + '" src="' + asset(name) + '" alt="">';
  }

  // ---------- 渲染 ----------
  var el = {};
  function h(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstChild; }
  function fmtStats(item) {
    return Object.keys(item.stats).map(function (k) {
      var v = item.stats[k];
      return JY.STAT_NAMES[k] + '+' + (v % 1 ? v.toFixed(1) : v);
    }).join(' ');
  }
  function itemHtml(item) {
    var r = JY.RARITIES[item.rarity];
    return '<span class="iname" style="color:' + r.color + '">' + item.name +
      (item.enh ? ' +' + item.enh : '') + '</span> <span class="istats">' + r.name +
      ' · ' + JY.SLOTS[item.slot].name + ' Lv' + item.lv + ' · ' + JY.SETS[item.set].name +
      ' · 战力' + E.fmtNum(E.gearScore(item)) + '<br>' + fmtStats(item) +
      (item.artifact ? '<br>✨' + JY.ARTIFACTS[item.artifact].desc : '') + '</span>';
  }

  function boot() {
    root.innerHTML = '';
    var wrap = h('<div class="jy"></div>');
    root.appendChild(wrap);
    el.wrap = wrap;
    if (!save.cls) renderClassSelect(); else renderGame();
  }

  function renderClassSelect() {
    var html = '<div class="title">鲸 语</div><div class="subtitle">深海打宝 · 选择你的职业</div><div class="classes">';
    Object.keys(JY.CLASSES).forEach(function (key) {
      var c = JY.CLASSES[key];
      html += '<button class="cls-card" data-cls="' + key + '" style="border-top-color:' + c.color + '">' +
        '<div>' + spriteImg(c.sprite, 'cls-img') + '</div><h3 style="color:' + c.color + '">' + c.name + '</h3>' +
        '<p>' + c.desc + '</p><p>生命 ' + c.base.hp + ' · 攻击 ' + c.base.atk + ' · 防御 ' + c.base.def + '</p>' +
        '<p class="skills">' + c.skills.map(function (s) { return s.name + '（' + s.unlock + '级）'; }).join(' / ') + '</p>' +
        '<p class="skills">转职：' + c.adv.map(function (a) { return a.name; }).join(' / ') + '</p></button>';
    });
    html += '</div>';
    el.wrap.innerHTML = html;
    Array.prototype.forEach.call(el.wrap.querySelectorAll('[data-cls]'), function (btn) {
      btn.addEventListener('click', function () {
        save.cls = btn.getAttribute('data-cls');
        persist(); renderGame();
      });
    });
  }

  function renderGame() {
    B = newBattle();
    el.wrap.innerHTML =
      '<div class="topbar"><span class="who" id="jy-who"></span>' +
      '<span class="ver">v' + JY.VERSION + ' · ' + JY.EDITION + '</span><span id="jy-lv"></span>' +
      '<div class="expbar"><i id="jy-exp"></i></div><span class="gold" id="jy-gold"></span>' +
      '<span class="stones" id="jy-stones"></span><span class="pearls" id="jy-pearls"></span></div>' +
      '<div class="arena" id="jy-arena"></div>' +
      '<div class="log" id="jy-log">战斗开始</div>' +
      '<div id="jy-loot"></div>' +
      '<div class="energy"><i id="jy-energy"></i></div>' +
      '<div class="buffbar" id="jy-buff"></div>' +
      '<div class="skills" id="jy-skills"></div>' +
      '<div class="controls"><button id="jy-auto"></button><button id="jy-speed"></button>' +
      '<button id="jy-sound"></button><button id="jy-lock"></button><button id="jy-dnd"></button>' +
      '<button id="jy-dexbtn" class="dexbtn"></button><button id="jy-dungeonbtn">🏰 龙宫</button><button id="jy-needle" style="display:none">🌊 定海神针</button><button id="jy-retreat" style="display:none">🏳️ 撤退</button><span class="spacer"></span><span id="jy-kills"></span></div>' +
      '<div class="panel"><h4>属性 <span class="power" id="jy-power"></span></h4><div class="stats" id="jy-stats"></div></div>' +
      '<div class="panel"><h4>装备（点已穿戴的装备可强化）</h4><div class="gear-grid" id="jy-gear"></div>' +
      '<div class="enh-tip empty-tip" id="jy-enhance">点上方已穿戴的装备，这里会显示强化所需材料</div>' +
      '<div class="bagctl"><button id="jy-equip-best">一键穿戴最强</button><button id="jy-decomp-low">一键分解普通/优秀</button>' +
      '<label>自动出售 <select id="jy-autosell">' +
      '<option value="-1">关</option><option value="0">普通及以下</option>' +
      '<option value="1">优秀及以下</option><option value="2">稀有及以下</option><option value="9">卖所有不如身上的</option></select></label></div>' +
      '<div class="bag" id="jy-bag"></div></div>' +
      '<div class="panel" id="jy-daily"></div>' +
      '<div class="panel" id="jy-pet"></div>' +
      '<div class="panel" id="jy-skin"></div>' +
      '<div class="panel" id="jy-dungeon"></div>' +
      '<div class="panel" id="jy-growth"></div>' +
      '<div class="panel" id="jy-dex"></div>' +
      '<div class="panel" id="jy-ach"></div>' +
      '<div class="foot"><span class="ver">鲸语 v' + JY.VERSION + ' · ' + JY.EDITION + '</span>' +
      '<button id="jy-reset">重置存档</button></div>' +
      '<div id="jy-modal"></div>';
    ['who', 'lv', 'exp', 'gold', 'stones', 'pearls', 'arena', 'log', 'loot', 'energy', 'skills', 'auto',
     'speed', 'sound', 'lock', 'dnd', 'dexbtn', 'retreat', 'needle', 'dungeonbtn', 'kills', 'buff', 'stats', 'gear', 'enhance', 'bag', 'daily', 'pet', 'skin', 'dungeon', 'growth', 'dex', 'ach', 'reset', 'modal',
     'decomp-low', 'equip-best', 'autosell', 'power']
      .forEach(function (id) { el[id] = document.getElementById('jy-' + id); });

    el.auto.addEventListener('click', function () { save.auto = !save.auto; persist(); renderControls(); });
    el.speed.addEventListener('click', function () {
      if (devSpeed) {
        var gears = [1, 2, 10, 20];
        save.speed = gears[(gears.indexOf(save.speed) + 1) % gears.length];
      } else save.speed = save.speed === 1 ? 2 : 1;
      persist(); renderControls();
    });
    Array.prototype.forEach.call(el.wrap.querySelectorAll('.ver'), function (v) {
      v.addEventListener('click', function () {
        if (++verClicks >= 7) { devSpeed = !devSpeed; verClicks = 0; if (!devSpeed && save.speed > 2) save.speed = 2; renderControls(); }
      });
    });
    el.dnd.addEventListener('click', function () {
      if (dndActive()) { dndUntil = 0; log('🔔 免打扰已关闭'); }
      else { dndUntil = Date.now() + 600000; dndSkipped = 0; dndBagged = 0; dndDec = 0; dndStones = 0; log('🔕 免打扰开启 10 分钟：奇遇/裂缝弹窗自动跳过，安心整理'); }
      renderControls();
    });
    setInterval(function () {
      if (!el.dnd) return;
      if (dndUntil && !dndActive()) {
        dndUntil = 0;
        log('🔔 免打扰结束：跳过弹窗 ' + dndSkipped + '，自动入包 ' + dndBagged + ' 件，自动分解 ' + dndDec + ' 件（强化石+' + dndStones + '）');
        gearTip('🔔 免打扰结束，奇遇/裂缝恢复弹出', 'ok');
      }
      renderDnd();
    }, 1000);
    el.sound.addEventListener('click', function () {
      save.sound = !save.sound;
      if (JY.Sound) { JY.Sound.setEnabled(save.sound); if (save.sound) JY.Sound.unlock(); }
      persist(); renderControls();
    });
    el.lock.addEventListener('click', function () {
      save.lockStage = !save.lockStage; persist(); renderControls();
      log(save.lockStage ? '已锁定当前关卡刷怪（胜利不前进）' : '已解锁关卡推进');
    });
    el.needle.addEventListener('click', function () {
      if ((B.needleCd || 0) > 0) return;
      B.needleCd = 30; B.stun = 3; B.enrageAt = 0; B.enrageTimer = 0;
      floater('mon', '🌊 定海神针·群体晕眩！', 'crit');
      log('🌊 定海神针主动释放：全体怪物晕眩3秒，暴走打断！');
      renderControls();
    });
    el.retreat.addEventListener('click', function () {
      B.mons = null; B.dungeonIdx = -1;
      log('🏳️ 撤退回海面（副本次数不返还，可用挑战券再进）');
      B.heroHp = stats().hp; persist(); spawnMonster(); renderPanels(); renderHeroHp(); renderControls();
    });
    el.dungeonbtn.addEventListener('click', function () { enterDungeon(); });
    el.dexbtn.addEventListener('click', function () {
      if (el.dex) {
        el.dex.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.dex.classList.remove('flash'); void el.dex.offsetWidth; el.dex.classList.add('flash');
      }
    });
    el.autosell.value = String(save.autoSell);
    el.autosell.addEventListener('change', function () {
      save.autoSell = parseInt(el.autosell.value, 10); persist();
      log(save.autoSell < 0 ? '自动出售已关闭' : save.autoSell === 9 ? '自动出售：所有不如身上装备的（神器/锁定除外）' : '自动出售：' + JY.RARITIES[save.autoSell].name + '及以下品质');
    });
    el['decomp-low'].addEventListener('click', decomposeLow);
    el['equip-best'].addEventListener('click', equipBest);
    var armed = false;
    el.reset.addEventListener('click', function () {
      if (!armed) { armed = true; el.reset.textContent = '再点一次确认重置'; setTimeout(function () { armed = false; el.reset.textContent = '重置存档'; }, 2500); return; }
      save = E.defaultSave(); persist(); boot();
    });

    JY.Panels.initModal(el.modal);
    renderTop(); renderControls(); renderPanels(); spawnMonster(); renderSkills();
    if (offlinePending) { var r = offlinePending; offlinePending = null; showOffline(r); }
    checkAchievements();
    if (el.timer) clearInterval(el.timer);
    el.timer = setInterval(tick, 100);
  }
  function refreshAll() {
    renderTop(); renderPanels(); renderSkills(); renderHeroHp();
  }
  var panelCtx = {
    get save() { return save; },
    persist: persist,
    log: function (m) { log(m); },
    refresh: function () { refreshAll(); checkAchievements(); },
    today: function () {
      var d = new Date();
      return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    },
    yesterday: function () {
      var d = new Date(Date.now() - 86400000);
      return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    },
    onPetChange: function () { renderArena(); renderMonster(); },
    onEnterDungeon: function () { enterDungeon(); },
    onEnterMoyu: function () {
      if (B.mons || save.lv < 100) return;
      B.respawnAt = 0;
      B.mons = E.moyuSquad(save, save.moyu.layer).map(function (mm) { mm.moyu = true; return { m: mm, hp: mm.hp, timer: 0 }; });
      B.focus = 0; B.mons.forEach(function (x, i) { if (x.m.role === 'healer') B.focus = i; });
      syncFocus(); B.petMax = petMaxHp(); B.petHp = B.petMax;
      log('👹 进入无尽魔域第' + save.moyu.layer + '层' + (E.moyuBossLayer(save.moyu.layer)?'（魔王层！）':'') + '！小队配合，集火 ' + B.monster.name); if(E.petSkill(save)) log('🌟 伙伴超进化技能：'+E.petSkill(save));
      renderMonster(); renderControls();
    },
    onLoop: function () {
      if (save.lv < 100 || E.loopTier(save) >= JY.LOOP_TIERS.length - 1) return;
      save.loop.tier++; save.loop.marks++;
      save.lv = 1; save.exp = 0; save.stage = 1; save.maxStage = 1; save.realm = 1;
      // 装备保留品质词条但等级重置、强化减半，避免一路秒关
      Object.keys(save.gear).forEach(function (k) { var g = save.gear[k]; if (g) { g.lv = 10; g.enh = Math.floor(g.enh / 2); } });
      save.bag.forEach(function (g) { g.lv = 10; g.enh = Math.floor(g.enh / 2); });
      save.ng = { unlocked: false, xianli: 0, homeStage: 1, homeMax: 1, stage: 1, maxStage: 1 };
      save.moyu = { layer: 1, best: save.moyu.best };
      B.mons = null; B.dungeonIdx = -1; B.heroHp = stats().hp;
      gearTip('♻️ 轮回开启：' + JY.LOOP_TIERS[save.loop.tier] + '难度！怪物+35%，轮回印记全属性+5%', 'ok');
      log('♻️ 轮回至「' + JY.LOOP_TIERS[save.loop.tier] + '」，从下界1级重新开始！');
      persist(); spawnMonster(); renderAll();
    },
    onEnterTrial: function () { enterTrial(); },
    onEnterTurtle: function () { enterTurtle(); },
    onSwitchRealm: function (to) {
      if (E.switchRealm(save, to)) {
        log(to === 2 ? '☁️ 神龟驮你上天——二周目·瑶池仙宫！' : '🌊 回到一周目·下界，仙力10%反哺生效');
        B.mons = null; B.dungeonIdx = -1;
        persist(); spawnMonster(); renderPanels(); renderHeroHp();
      }
    },
    onExchangeOrb: function (id) {
      if (save.orbs[id] || (save.essence || 0) < 3) return;
      save.essence -= 3; save.orbs[id] = 1;
      gearTip('🔮 龙珠精华兑换成功！五行龙珠 ' + JY.ORBS.filter(function(o){return save.orbs[o.id];}).length + '/5', 'ok');
      persist(); renderPanels();
    },
    onExchangeArtifact: function () {
      if (save.shards < 10) return;
      save.shards -= 10;
      var art = E.makeArtifact(save, save.cls);
      save.bag.push(art);
      gearTip('🔥 碎片兑换专武「' + art.name + '」已放入背包！', 'ok');
      persist(); renderPanels();
    }
  };

  function dailyProg(key, n) {
    var d = E.ensureDaily(save, panelCtx.today());
    d.prog[key] = (d.prog[key] || 0) + (n || 1);
  }
  function renderTop() {
    var c = JY.CLASSES[save.cls];
    var adv = E.advancement2(save) || E.advancement(save);
    el.who.textContent = adv ? adv.name : c.name; el.who.style.color = c.color;
    el.lv.textContent = 'Lv' + save.lv + (save.lv >= JY.BALANCE.maxLv ? ' MAX' : '');
    el.exp.style.width = (save.lv >= JY.BALANCE.maxLv ? 100 :
      Math.min(100, save.exp / E.expNeed(save.lv) * 100)) + '%';
    el.gold.textContent = '金币 ' + E.fmtNum(save.gold);
    el.stones.textContent = '强化石 ' + save.stones;
    if (el.pearls) el.pearls.textContent = '珍珠 ' + (save.pearls || 0);
    el.kills.textContent = '击杀 ' + save.kills;
    // 强化面板开着时材料攒够了（或花掉了），刷新按钮可用状态
    if (enhArmed && el.enhance) {
      var armedItem = null;
      Object.keys(save.gear).forEach(function (slot) {
        if (save.gear[slot] && save.gear[slot].id === enhArmed) armedItem = save.gear[slot];
      });
      if (armedItem && armedItem.enh < E.MAX_ENH) {
        var lack = save.gold < E.enhanceCost(armedItem) || save.stones < E.enhanceStoneCost(armedItem);
        if (lack !== enhLack) showEnhance(armedItem, enhResult, enhResultKind);
      }
    }
  }
  function renderDnd() {
    if (!el.dnd) return;
    if (dndActive()) {
      var left = Math.ceil((dndUntil - Date.now()) / 1000);
      el.dnd.textContent = '🔕免打扰 ' + Math.floor(left / 60) + ':' + ('0' + (left % 60)).slice(-2);
    } else el.dnd.textContent = '🔔免打扰';
  }
  function renderControls() {
    renderDnd();
    if (el.retreat) el.retreat.style.display = (B && (B.mons || B.dungeonIdx >= 0)) ? '' : 'none';
    if (el.needle) {
      var hasNeedle = save.gear.weapon && save.gear.weapon.artifact === 'needle';
      el.needle.style.display = hasNeedle ? '' : 'none';
      el.needle.textContent = (B && B.needleCd > 0) ? '🌊 定海神针 ' + Math.ceil(B.needleCd) + 's' : '🌊 定海神针·晕眩';
      el.needle.disabled = !!(B && B.needleCd > 0);
    }
    if (el.dungeonbtn) el.dungeonbtn.textContent = '🏰 龙宫·券' + (save.tickets || 0);
    el.auto.textContent = '自动技能 ' + (save.auto ? '开' : '关');
    el.auto.className = save.auto ? 'on' : '';
    el.speed.textContent = save.speed + '倍速' + (devSpeed ? '⚡' : '');
    el.sound.textContent = '音效 ' + (save.sound ? '开' : '关');
    el.lock.textContent = '锁关刷怪 ' + (save.lockStage ? '开' : '关');
    el.lock.className = save.lockStage ? 'on' : '';
    if (el.dexbtn) el.dexbtn.textContent = '📖 图鉴 ' + Object.keys(save.dex || {}).length + '/56';
    el.sound.className = save.sound ? 'on' : '';
  }
  function renderArena() {
    var c = JY.CLASSES[save.cls];
    var bubbles = '';
    for (var i = 0; i < 7; i++) {
      var sz = 4 + (i * 37 % 9);
      bubbles += '<span class="bubble" style="left:' + (6 + i * 14) + '%;bottom:-12px;width:' + sz + 'px;height:' + sz +
        'px;animation-duration:' + (5 + i) + 's;animation-delay:-' + i * 1.3 + 's"></span>';
    }
    el.arena.innerHTML = '<img class="arena-bg" id="jy-arenabg" src="' + asset('reef-bg') + '" alt="">' + bubbles +
      '<div class="zone" id="jy-zone"></div><div class="combo" id="jy-combo"></div>' +
      '<div class="stagectl"><button id="jy-prev">‹</button><span id="jy-stage"></span><button id="jy-next">›</button></div>' +
      '<div class="fighter hero" id="jy-hero"><div>' + spriteImg(E.heroSprite(save), 'hero-img') + '</div>' +
      '<div class="fname">' + c.name + ' Lv' + save.lv + '</div><div class="shieldtag" id="jy-shield"></div>' +
      '<div class="hpbar"><i id="jy-herohp"></i></div><div class="hpnum" id="jy-heronum"></div></div>' +
      (E.activePet(save) ? '<div class="pet-fighter" id="jy-petfighter">' +
        spriteImg(E.activePet(save).def.sprite, 'pet-arena-img' + (E.activePet(save).lv >= 10 ? ' awakened' : '')) +
         '<div class="pet-name">' + E.activePet(save).def.name + ' ' + '★'.repeat(E.activePet(save).star) + (E.activePet(save).lv >= 10 ? '·觉醒' : '') + ' Lv' + E.activePet(save).lv +
        (B && B.mons && B.petMax > 0 ? '<br>生命 ' + E.fmtNum(Math.max(0,B.petHp)) + '/' + E.fmtNum(B.petMax) : '') + '</div></div>' : '') +
      '<div class="fighter mon" id="jy-mon"></div>';
    el.hero = document.getElementById('jy-hero');
    document.getElementById('jy-prev').addEventListener('click', function () { gotoStage(save.stage - 1); });
    document.getElementById('jy-next').addEventListener('click', function () { gotoStage(save.stage + 1); });
    renderHeroHp();
  }
  function syncFocus() {
    if (!B.mons) return;
    B.monster = B.mons[B.focus].m;
    B.monHp = B.mons[B.focus].hp;
  }
  function guardMult() {
    // 肉盾在场：非肉盾队友受到伤害减半，逼玩家先处理肉盾或硬顶减伤杀奶妈
    if (!B.mons) return 1;
    var tankAlive = B.mons.some(function (x) { return x.m.role === 'tank' && x.hp > 0; });
    return tankAlive && B.monster.role !== 'tank' ? 0.5 : 1;
  }
  // 集火目标倒下：还有队友则切换目标继续打，全灭才结算胜利。返回 true 表示已处理
  function monDownCheck() {
    if (B.monHp > 0) return false;
    if (!B.mons) { onWin(); return true; }
    B.mons[B.focus].hp = 0;
    var down = B.monster;
    save.kills++; E.weeklyProgress(save,'wkills',1);
    if (Math.random()<0.08) { var gx=JY.GUIXU[Math.floor(Math.random()*8)]; if(!save.dex4[gx.name]){save.dex4[gx.name]=1; save.tide=(save.tide||0)+5; gearTip('🌊 归墟图鉴点亮「'+gx.name+'」潮晶+5','ok');} else {save.dex4[gx.name]++; save.tide=(save.tide||0)+1;} E.weeklyProgress(save,'wguixu',1); }
    if (down.golden) save.stats.goldenKills = (save.stats.goldenKills || 0) + 1;
    if (JY.DRAGON_SPECIES[down.sprite] || down.sprite === 'mon-dragonking') dailyProg('dragon', 1);
    if (JY.DRAGON_SPECIES[down.sprite]) {
      if (!save.dex3[down.sprite]) {
        save.dex3[down.sprite] = 1;
        gearTip('🐉 神话龙图鉴点亮「' + JY.DRAGON_SPECIES[down.sprite][0] + '」暴伤永久+2%！', 'ok');
        renderControls();
      } else save.dex3[down.sprite]++;
    }
    var orbDef = JY.ORBS.filter(function (o) { return o.sprite === down.sprite; })[0];
    if (orbDef && Math.random() < 0.3) {
      if (!save.orbs[orbDef.id]) {
        save.orbs[orbDef.id] = 1;
        gearTip('🔮 获得' + orbDef.name + '！五行龙珠 ' + JY.ORBS.filter(function(o){return save.orbs[o.id];}).length + '/5', 'ok');
      } else {
        save.essence = (save.essence || 0) + 1;
        log('重复' + orbDef.name + '化为龙珠精华+1（3精华可换缺珠）');
      }
    }
    if (JY.DIGI_SPECIES[down.sprite] && Math.random() < 0.15) {
      save.tickets = (save.tickets || 0) + 1; renderControls();
      gearTip('🎫 数码怪兽掉落龙宫挑战券 ×1（现有 ' + save.tickets + ' 张）', 'ok');
    }
    if (JY.DIGI_SPECIES[down.sprite]) {
      if (!save.dex2[down.sprite]) {
        save.dex2[down.sprite] = 1;
        gearTip('🌌 数码图鉴点亮「' + JY.DIGI_SPECIES[down.sprite][0] + '」技能伤害永久+0.5%！', 'ok');
        renderControls();
      } else save.dex2[down.sprite]++;
    }
    if (JY.SPECIES[down.sprite] && !save.dex[down.sprite]) {
      save.dex[down.sprite] = 1; dailyProg('dex');
      gearTip('📖 图鉴点亮「' + JY.SPECIES[down.sprite][0] + '」：' + JY.SPECIES[down.sprite][1], 'ok');
      renderControls();
    } else if (JY.SPECIES[down.sprite]) save.dex[down.sprite]++;
    var alive = B.mons.map(function (x, i) { return x.hp > 0 ? i : -1; }).filter(function (i) { return i >= 0; });
    if (!alive.length) { onWin(); return true; }
    // 自动切到奶妈>刺客>输出>肉盾，玩家也可点怪改
    var prio = { healer: 0, assassin: 1, dps: 2, boss: 3, tank: 4 };
    alive.sort(function (a, b) { return prio[B.mons[a].m.role] - prio[B.mons[b].m.role]; });
    B.focus = alive[0]; syncFocus(); B.bossEnraged = false;
    log(down.name + ' 倒下！转火 ' + B.monster.name + '（剩 ' + alive.length + ' 只）');
    renderMonster();
    return true;
  }
  function gotoStage(s) {
    if (s < 1 || s > save.maxStage || s === save.stage) return;
    save.stage = s; persist(); spawnMonster();
    log(s > JY.BALANCE.maxStage ? '无尽深渊第 ' + s + ' 层' : '来到第 ' + s + ' 关');
  }
  function renderMonster() {
    var m = B.monster;
    var aff = m.affixes.map(function (k) { return JY.MON_AFFIXES[k].name; }).join('·');
    document.getElementById('jy-zone').textContent =
      m.zone + (m.abyss ? ' · ' + m.abyss.name + '（' + m.abyss.desc + '）' : '') +
      (m.boss ? ' · BOSS' : m.golden ? ' · ✨黄金怪' : m.elite ? ' · 精英' : '') + (aff ? ' · ' + aff : '');
    var bgEl = document.getElementById('jy-arenabg');
    if (bgEl) bgEl.style.filter = m.filter || '';
    document.getElementById('jy-stage').textContent =
      save.realm === 2 ? '二周目·第' + save.stage + '关' : m.endless ? '深渊' + save.stage + '层' : '第' + save.stage + '关';
    el.mon = document.getElementById('jy-mon');
    if (el.arena) el.arena.classList.toggle('squad-mode', !!B.mons);
    if (B.mons) {
      el.mon.innerHTML = '<div class="squad">' + B.mons.map(function (x, i) {
        return '<button class="squad-mon' + (i === B.focus ? ' focus' : '') + (x.hp <= 0 ? ' dead' : '') +
          '" data-focus="' + i + '">' + spriteImg(x.m.sprite, 'squad-img') +
          '<span class="fname">' + x.m.name + '</span>' +
          '<span class="role-tag">' + JY.ROLE_NAMES[x.m.role] + (i === B.focus ? ' 🎯集火' : '') + '</span>' +
          '<span class="hpbar"><i id="jy-monhp-' + i + '"></i></span>' +
          '<span class="hpnum" id="jy-monnum-' + i + '"></span></button>';
      }).join('') + '</div>';
      Array.prototype.forEach.call(el.mon.querySelectorAll('[data-focus]'), function (btn) {
        btn.addEventListener('click', function () {
          var i = Number(btn.getAttribute('data-focus'));
          if (!B.mons || B.mons[i].hp <= 0 || i === B.focus) return;
          B.mons[B.focus].hp = B.monHp;
          B.focus = i; syncFocus(); B.bossEnraged = false;
          log('🎯 集火切换：' + B.monster.name);
          renderMonster();
        });
      });
      renderMonHp();
      return;
    }
    el.mon.innerHTML = '<div>' + spriteImg(m.sprite,
      'mon-img' + (m.boss ? ' boss' : '') + (m.elite && !m.boss ? ' elite' : '') + (m.golden ? ' golden' : '')) + '</div>' +
      '<div class="fname">' + m.name + '</div>' +
      '<div class="shieldtag">' + (aff ? '词缀：' + aff : '') + '</div>' +
      '<div class="hpbar"><i id="jy-monhp"></i></div><div class="hpnum" id="jy-monnum"></div>';
    renderMonHp();
  }
  function renderHeroHp() {
    var st = stats();
    var bar = document.getElementById('jy-herohp'), num = document.getElementById('jy-heronum'), sh = document.getElementById('jy-shield');
    if (!bar) return;
    bar.style.width = Math.max(0, B.heroHp / st.hp * 100) + '%';
    num.textContent = E.fmtNum(Math.max(0, B.heroHp)) + ' / ' + E.fmtNum(st.hp);
    sh.textContent = B.shield > 0 ? '护盾 ' + E.fmtNum(B.shield) :
      (B.poisonT > 0 ? '中毒中' : '');
  }
  function renderCombo() {
    var c = document.getElementById('jy-combo');
    if (c) c.textContent = B && B.combo >= 5 ? '连击×' + B.combo : '';
  }
  function renderMonHp() {
    if (B.mons) {
      B.mons[B.focus].hp = B.monHp;
      B.mons.forEach(function (x, i) {
        var bar = document.getElementById('jy-monhp-' + i), num = document.getElementById('jy-monnum-' + i);
        if (bar) bar.style.width = Math.max(0, x.hp / x.m.hp * 100) + '%';
        if (num) num.textContent = Math.max(0, Math.ceil(x.hp)) + ' / ' + x.m.hp;
      });
      return;
    }
    var bar = document.getElementById('jy-monhp'), num = document.getElementById('jy-monnum');
    if (!bar) return;
    bar.style.width = Math.max(0, B.monHp / B.monster.hp * 100) + '%';
    num.textContent = E.fmtNum(Math.max(0, B.monHp)) + ' / ' + E.fmtNum(B.monster.hp);
  }
  function log(msg) { if (el.log) el.log.textContent = msg; }

  function showOffline(r) {
    JY.Panels.queueModal('离线收益', [
      '你离开了约 ' + r.hours + ' 小时，鲸鱼娘自动战斗 ' + r.kills + ' 场（50% 效率）。',
      '经验 +' + r.exp + '　金币 +' + r.gold + '　强化石 +' + r.stones
    ], '领取', function () {
      save.gold += r.gold; save.stones += r.stones;
      var ups = E.gainExp(save, r.exp);
      if (ups > 0) { log('离线经验让你升到 Lv' + save.lv + '！'); if (JY.Sound) JY.Sound.levelup(); }
      persist(); refreshAll(); checkAchievements();
    });
  }
  function checkAchievements() {
    var fresh = E.checkAchievements(save);
    if (fresh.length) {
      log('🏆 成就解锁：' + fresh.map(function (a) { return a.name; }).join('、') +
        '（奖励已发放）');
      if (JY.Sound) JY.Sound.achievement();
      persist(); renderTop();
      if (el.ach) JY.Panels.renderAchievements(el.ach, panelCtx);
    }
  }

  function renderSkills() {
    var c = JY.CLASSES[save.cls];
    el.skills.innerHTML = '';
    c.skills.forEach(function (sk, i) {
      var locked = save.lv < sk.unlock;
      var btn = h('<button class="skill' + (sk.ult ? ' ult' : '') + '"><i class="charge"></i><b>' + sk.name + '</b><span>' +
        (locked ? sk.unlock + '级解锁' : sk.desc + ' · 能量' + sk.cost) + '</span><i class="cdmask"></i></button>');
      btn.disabled = locked;
      btn.addEventListener('click', function () { castSkill(i); });
      el.skills.appendChild(btn);
      sk._btn = btn; sk._mask = btn.querySelector('.cdmask');
      sk._charge = btn.querySelector('.charge'); sk._desc = btn.querySelector('span');
      sk._descText = '';
    });
  }
  function renderSkillState() {
    var c = JY.CLASSES[save.cls];
    c.skills.forEach(function (sk) {
      if (!sk._btn) return;
      var cd = B.cds[sk.id] || 0;
      var locked = save.lv < sk.unlock;
      sk._mask.style.height = (cd > 0 ? cd / sk.cd * 100 : 0) + '%';
      // 充能填充：冷却中显示冷却恢复进度，否则显示能量攒到释放门槛的进度，
      // 大招（金色填充）在深色背景下也能一眼看出攒了多少。
      var prog = locked ? 0 : (cd > 0 ? 1 - cd / sk.cd : Math.min(1, B.energy / sk.cost));
      sk._charge.style.height = Math.round(prog * 100) + '%';
      var ready = cd <= 0 && B.energy >= sk.cost && !locked;
      sk._btn.classList.toggle('ready', ready);
      if (!locked) {
        var txt = sk.desc + ' · 能量' + Math.min(sk.cost, Math.floor(B.energy)) + '/' + sk.cost +
          (ready ? ' 可释放' : cd > 0 ? ' 冷却中' : '');
        if (txt !== sk._descText) { sk._descText = txt; sk._desc.textContent = txt; }
      }
    });
    el.energy.style.width = B.energy + '%';
  }

  function renderBuff() {
    if (!el.buff) return;
    var icons = [];
    if (save.buff && save.buff.killsLeft > 0) icons.push(['✨', save.buff.name + '：剩余 ' + save.buff.killsLeft + ' 杀']);
    if (B.shield > 0) icons.push(['🛡️', '护盾 ' + E.fmtNum(B.shield)]);
    if (B.stun > 0) icons.push(['💫', '怪物晕眩 ' + B.stun.toFixed(1) + ' 秒']);
    if (B.poisonT > 0) icons.push(['☠️', '中毒中，持续掉血']);
    if (B.combo >= 15) icons.push(['🔥', '连击×' + B.combo + '，伤害+' + (B.combo * 0.5).toFixed(0) + '%']);
    if (B.enrageAt) icons.push(['⚠️', '怪物暴走预警！1秒后10倍伤害']);
    if (!icons.length) { el.buff.style.display = 'none'; return; }
    el.buff.style.display = '';
    el.buff.innerHTML = icons.map(function (x) {
      return '<button class="buffico" title="' + x[1] + '">' + x[0] + '</button>';
    }).join('');
    Array.prototype.forEach.call(el.buff.children, function (btn, i) {
      btn.addEventListener('click', function () { log(icons[i][0] + ' ' + icons[i][1]); });
    });
  }
  function renderPanels() {
    var st = stats();
    renderBuff();
    if (el.power) el.power.textContent = '· 战力 ' + E.fmtNum(E.powerScore(save));
    el.stats.innerHTML = ['hp', 'atk', 'def', 'spd', 'crit', 'critDmg', 'lifesteal', 'dodge'].map(function (k) {
      var v = st[k];
      return '<div>' + JY.STAT_NAMES[k] + '<b>' + (k === 'spd' ? v.toFixed(2) : k === 'hp' || k === 'atk' ? E.fmtNum(v) : Math.round(v)) + '</b></div>';
    }).join('');
    el.gear.innerHTML = '';
    Object.keys(JY.SLOTS).forEach(function (slot) {
      var item = save.gear[slot];
      var btn = h('<button class="slot">' + spriteImg('icon-' + slot, 'slot-img') +
        '<span class="sname">' + JY.SLOTS[slot].name + '</span>' +
        (item ? '<span class="gname" style="color:' + JY.RARITIES[item.rarity].color + '">' + item.name +
          (item.enh ? ' +' + item.enh : '') + '</span><span class="gscore">战力' + E.gearScore(item) + '</span>'
          : '<span class="gname" style="opacity:.4">空</span>') + '</button>');
      btn.title = item ? fmtStats(item) : '';
      if (item) btn.addEventListener('click', function () { enhance(item); });
      el.gear.appendChild(btn);
    });
    el.bag.innerHTML = save.bag.length ? '' : '<div class="empty">背包空空，打怪掉装备</div>';
    save.bag.slice().sort(function (a, b) { return E.gearScore(b) - E.gearScore(a); }).forEach(function (item) {
      var cur = save.gear[item.slot];
      var diff = E.gearScore(item) - E.gearScore(cur);
      var row = h('<div class="item">' + spriteImg(item.icon || ('icon-' + item.slot), 'item-img') + '<div class="grow">' + itemHtml(item) +
        ' <span style="color:' + (diff >= 0 ? '#3f9e5f' : '#c0392b') + '">' + (diff >= 0 ? '▲' : '▼') + Math.abs(diff) + '</span></div></div>');
      var eq = h('<button>穿戴</button>');
      var dec = h('<button>分解+' + E.decomposeStones(item) + '石</button>');
      var sell = h('<button>卖' + E.sellPrice(item) + '</button>');
      eq.addEventListener('click', function () { equip(item); });
      if (item.artifact) { dec.disabled = true; sell.disabled = true; dec.textContent = '🔥神器锁定'; sell.textContent = '不可卖'; }
      dec.addEventListener('click', function () { decompose(item); });
      sell.addEventListener('click', function () {
        save.bag = save.bag.filter(function (x) { return x.id !== item.id; });
        save.gold += E.sellPrice(item); persist(); renderTop(); renderPanels();
      });
      var lockBtn = h('<button>' + (item.locked ? '🔒已锁' : '🔓锁定') + '</button>');
      lockBtn.addEventListener('click', function () { item.locked = !item.locked; persist(); renderPanels(); });
      if (item.locked) { dec.disabled = true; sell.disabled = true; }
      row.appendChild(eq); row.appendChild(lockBtn); row.appendChild(dec); row.appendChild(sell);
      el.bag.appendChild(row);
    });
    JY.Panels.renderGrowth(el.growth, panelCtx);
    JY.Panels.renderAchievements(el.ach, panelCtx);
    if (el.dex) JY.Panels.renderDex(el.dex, panelCtx, spriteImg);
    if (el.pet) JY.Panels.renderPet(el.pet, panelCtx, spriteImg);
    if (el.skin) JY.Panels.renderSkin(el.skin, panelCtx, spriteImg);
    if (el.daily) JY.Panels.renderDaily(el.daily, panelCtx);
    if (el.dungeon) JY.Panels.renderDungeon(el.dungeon, panelCtx, spriteImg);
  }
  // 装备区专属提示：常驻在装备格下方，不会被战斗日志刷掉。
  function gearTip(html, kind) {
    if (!el.enhance) return;
    el.enhance.className = 'enh-tip' + (kind ? ' ' + kind : '');
    el.enhance.innerHTML = html;
  }
  function equipBest() {
    var changed = 0;
    Object.keys(JY.SLOTS).forEach(function (slot) {
      var best = save.gear[slot];
      save.bag.forEach(function (item) {
        var eff = function (x) { return x ? E.gearScore(x) + (x.artifact ? 1000000 : 0) : -1; };
        if (item.slot === slot && eff(item) > eff(best)) best = item;
      });
      if (best && best !== save.gear[slot]) {
        save.bag = save.bag.filter(function (x) { return x.id !== best.id; });
        if (save.gear[slot]) save.bag.push(save.gear[slot]);
        save.gear[slot] = best; changed++;
      }
    });
    gearTip(changed ? '已换上 ' + changed + ' 件更强装备' : '当前已是最强搭配', changed ? 'ok' : 'warn');
    persist(); renderTop(); renderPanels(); renderHeroHp();
  }
  function decompose(item) {
    if (item.artifact || item.locked) { gearTip('🔒 装备已锁定，不可分解/出售', 'warn'); return; }
    enhArmed = null; enhResult = null;
    save.bag = save.bag.filter(function (x) { return x.id !== item.id; });
    var stones = E.decomposeStones(item);
    save.stones += stones; save.stats.decomposed++; dailyProg('decompose');
    gearTip('分解 ' + item.name + '，强化石 +' + stones + '（现有 ' + save.stones + '）', 'ok');
    persist(); renderTop(); renderPanels(); checkAchievements();
  }
  function decomposeLow() {
    var low = save.bag.filter(function (x) { return x.rarity <= 1; });
    if (!low.length) { gearTip('背包里没有普通/优秀装备可分解', 'warn'); return; }
    enhArmed = null; enhResult = null;
    var stones = 0;
    low.forEach(function (x) { stones += E.decomposeStones(x); });
    save.bag = save.bag.filter(function (x) { return x.rarity > 1; });
    save.stones += stones; save.stats.decomposed += low.length; dailyProg('decompose', low.length);
    gearTip('一键分解 ' + low.length + ' 件装备，强化石 +' + stones + '（现有 ' + save.stones + '）', 'ok');
    persist(); renderTop(); renderPanels(); checkAchievements();
  }
  var enhArmed = null, enhLack = false, enhResult = null, enhResultKind = '';
  // 在装备下方展示强化材料/成功率并等确认；result 为上一次强化结果（可空）。
  function showEnhance(item, result, resultKind) {
    if (item.enh >= E.MAX_ENH) {
      enhArmed = null;
      gearTip((result ? '<b>' + result + '</b><br>' : '') + item.name + ' 已强化到 +' + E.MAX_ENH + ' 满级', resultKind || 'ok');
      return;
    }
    var cost = E.enhanceCost(item), stones = E.enhanceStoneCost(item);
    var rate = Math.round(E.enhanceRate(item) * 100);
    var lackGold = save.gold < cost, lackStones = save.stones < stones;
    enhArmed = item.id; enhLack = lackGold || lackStones;
    enhResult = result || null; enhResultKind = resultKind || '';
    gearTip(
      (result ? '<b class="enh-result">' + result + '</b>' : '') +
      itemHtml(item) + '<br>' +
      '<b>强化 ' + item.name + ' +' + item.enh + ' → +' + (item.enh + 1) + '（全属性 +' + Math.round((item.enh + 1) * 7) + '%，当前 +' + Math.round(item.enh * 7) + '%）</b>' +
      '<span class="enh-cost">需 <b class="' + (lackGold ? 'lack' : '') + '">金币 ' + cost + '</b>（现有 ' + save.gold + '）' +
      ' · <b class="' + (lackStones ? 'lack' : '') + '">强化石 ' + stones + '</b>（现有 ' + save.stones + '）' +
      ' · 成功率 <b>' + rate + '%</b>' + (lackStones ? '，分解装备可得强化石' : '') + '</span>' +
      '<span class="enh-row"><button class="primary" data-enh="ok"' + (lackGold || lackStones ? ' disabled' : '') + '>' +
      (lackGold || lackStones ? '材料不足' : '确认强化') + '</button>' +
      '<button data-enh="wash">洗练词条（' + E.rerollCost(item).gold + '金币+' + E.rerollCost(item).stones + '石）</button>' +
      '<button data-enh="cancel">取消</button></span>',
      resultKind || '');
    var washBtn = el.enhance.querySelector('[data-enh="wash"]');
    if (washBtn) washBtn.addEventListener('click', function () { doReroll(item); });
    var okBtn = el.enhance.querySelector('[data-enh="ok"]');
    var cancelBtn = el.enhance.querySelector('[data-enh="cancel"]');
    if (okBtn) okBtn.addEventListener('click', function () { doEnhance(item); });
    if (cancelBtn) cancelBtn.addEventListener('click', function () {
      enhArmed = null; enhResult = null;
      gearTip('已取消强化。点上方已穿戴的装备，这里会显示强化所需材料', 'empty-tip');
    });
  }
  function enhance(item) {
    // 再次点同一件装备 = 确认（与下方「确认强化」按钮等效）
    if (enhArmed === item.id && item.enh < E.MAX_ENH) { doEnhance(item); return; }
    showEnhance(item);
  }
  function doEnhance(item) {
    var cost = E.enhanceCost(item), stones = E.enhanceStoneCost(item);
    if (save.gold < cost || save.stones < stones) { showEnhance(item, '材料不足，强化未进行', 'warn'); return; }
    save.gold -= cost; save.stones -= stones;
    dailyProg('enhance');
    var result, kind;
    if (E.tryEnhance(item)) {
      save.stats.maxEnh = Math.max(save.stats.maxEnh, item.enh);
      result = '✨ ' + item.name + ' 强化到 +' + item.enh + '！'; kind = 'ok';
      if (JY.Sound) JY.Sound.enhanceOk();
    } else {
      result = '强化失败，材料已消耗（装备完好）'; kind = 'warn';
      if (JY.Sound) JY.Sound.enhanceFail();
    }
    persist(); renderTop(); renderPanels(); renderHeroHp(); checkAchievements();
    // 结果和下一级材料一起留在装备下方，可直接连点继续强化
    showEnhance(item, result, kind);
  }
  function doReroll(item) {
    if (item.artifact) { showEnhance(item, '🔥 神器词条固定，不可洗练', 'warn'); return; }
    var cost = E.rerollCost(item);
    if (save.gold < cost.gold || save.stones < cost.stones) {
      showEnhance(item, '洗练材料不足（需 ' + cost.gold + ' 金币+' + cost.stones + ' 强化石）', 'warn');
      return;
    }
    save.gold -= cost.gold; save.stones -= cost.stones;
    var oldStats = JSON.parse(JSON.stringify(item.stats)), oldScore = E.gearScore(item);
    E.rerollAffixes(item);
    if (JY.Sound) JY.Sound.enhanceOk();
    persist(); renderTop(); renderPanels(); renderHeroHp();
    gearTip('<b>🔮 洗练对比</b><br><span style="color:#888">旧：' + fmtStats({ stats: oldStats }) + ' · 战力' + oldScore + '</span><br>' +
      '<b>新：' + fmtStats(item) + ' · 战力' + E.fmtNum(E.gearScore(item)) + '（' + (E.gearScore(item) - oldScore >= 0 ? '+' : '') + (E.gearScore(item) - oldScore) + '）</b>' +
      '<span class="enh-row"><button class="primary" data-wash="keep">保留新词条</button><button data-wash="revert">还原旧词条</button></span>', 'ok');
    el.enhance.querySelector('[data-wash="keep"]').addEventListener('click', function () { showEnhance(item, '已保留新词条', 'ok'); });
    el.enhance.querySelector('[data-wash="revert"]').addEventListener('click', function () {
      item.stats = oldStats; persist(); renderPanels(); renderHeroHp();
      showEnhance(item, '已还原旧词条', 'ok');
    });
  }
  function equip(item) {
    enhArmed = null; enhResult = null;
    var old = save.gear[item.slot];
    save.bag = save.bag.filter(function (x) { return x.id !== item.id; });
    if (old) save.bag.push(old);
    save.gear[item.slot] = item;
    var st = stats();
    if (B.heroHp > st.hp) B.heroHp = st.hp;
    persist(); renderPanels(); renderHeroHp();
    gearTip('穿上 ' + item.name + (item.enh ? ' +' + item.enh : '') + '。点上方装备可查看强化材料', 'ok');
  }

  function floater(side, text, cls) { JY.Panels.floater(el.arena, side, text, cls); }
  function lunge(who) { JY.Panels.lunge(who === 'hero' ? el.hero : el.mon, who === 'hero' ? 'lunge-r' : 'lunge-l'); }
  function hurtFlash(who) { JY.Panels.hurtFlash(who === 'hero' ? el.hero : el.mon); }

  // ---------- 战斗 ----------
  var devSpeed = false, verClicks = 0;
  function tick() {
    var steps = devSpeed ? save.speed : 1;
    for (var i = 0; i < steps; i++) {
      if (!B || B.over || !save.cls) return;
      if (B.respawnAt && Date.now() >= B.respawnAt) { B.respawnAt = 0; spawnMonster(); }
      if (JY.Panels.isModalOpen()) return;
      tickStep();
    }
  }
  function tickStep() {
    var dt = devSpeed ? 0.1 : 0.1 * save.speed, st = stats();
    Object.keys(B.cds).forEach(function (k) { if (B.cds[k] > 0) B.cds[k] -= dt; });
    if (B.stun > 0) B.stun -= dt;
    if (B.poisonT > 0) {
      B.poisonT -= dt; B.poisonTick += dt;
      if (B.poisonTick >= 1) {
        B.poisonTick = 0;
        var pd = Math.max(1, Math.round(st.hp * 0.02));
        damageHero(pd, true);
        floater('hero', '毒-' + pd, 'hurt');
        if (B.over) return;
      }
    }
    if (B.respawnAt && Date.now() >= B.respawnAt) { B.respawnAt = 0; spawnMonster(); }
    if (B.monHp <= 0) { renderSkillState(); return; }

    B.heroTimer += dt;
    if (B.heroTimer >= 1 / st.spd) { B.heroTimer = 0; heroStrike(1, 0); if (B.over) return; }
    var pet = E.activePet(save);
    if (pet && B.monHp > 0 && !(B.mons && B.petHp <= 0)) {
      B.petTimer += dt;
      if (B.petTimer >= 2.8) {
        B.petTimer = 0;
        var pdmg = Math.max(1, Math.round(st.atk * E.petDamageMult(pet.lv, pet.star) * B.monster.dmgTakenMult * guardMult()));
        B.monHp -= pdmg;
        floater('mon', pet.def.name + ' ' + pdmg, 'pet');
        var pf = document.getElementById('jy-petfighter');
        if (pf) { pf.classList.add('lunge-r'); setTimeout(function () { pf.classList.remove('lunge-r'); }, 170); }
        renderMonHp();
        if (monDownCheck()) return;
      }
    }

    if (save.gear.weapon && save.gear.weapon.artifact === 'needle' && B.monHp > 0) {
      B.needleTimer = (B.needleTimer || 0) + dt;
      if (B.needleTimer >= 12) {
        B.needleTimer = 0;
        var ndmg = Math.max(1, Math.round(st.atk * 5 * guardMult()));
        B.monHp -= ndmg;
        floater('mon', '定海一击 ' + ndmg, 'crit');
        log('🌊 定海神针·定海一击！' + ndmg + ' 伤害');
        renderMonHp();
        if (monDownCheck()) return;
      }
    }
    if (B.needleCd > 0) B.needleCd -= dt;
    // 怪物暴走：精英/Boss/小队战每18秒预警，1秒后10倍伤害，定海神针晕眩可打断
    if (B.monHp > 0 && (B.mons || B.monster.boss || B.monster.elite)) {
      B.enrageTimer = (B.enrageTimer || 0) + dt;
      if (B.enrageTimer >= 18 && !B.enrageAt) {
        B.enrageAt = Date.now() + 1000;
        floater('mon', '⚠️ 怪物暴走！1秒后10倍伤害！', 'hurt');
        log('⚠️ 怪物暴走预警！1秒后造成10倍伤害，快放定海神针晕眩打断！');
      }
      if (B.enrageAt && Date.now() >= B.enrageAt) {
        B.enrageAt = 0; B.enrageTimer = 0;
        if (B.stun <= 0) {
          var edmg = Math.round(B.monster.atk * 10);
          damageHero(edmg, true);
          skillFx('dark'); if (JY.Sound) JY.Sound.ult();
          floater('hero', '💥暴走-' + E.fmtNum(edmg), 'hurt');
          log('💥 暴走命中！受到 ' + E.fmtNum(edmg) + ' 伤害');
          if (B.over) return;
        }
      }
    }
    if (B.stun <= 0 && B.monHp > 0) {
      if (B.mons) {
        for (var mi = 0; mi < B.mons.length; mi++) {
          var x = B.mons[mi];
          if (x.hp <= 0) continue;
          x.timer += dt;
          if (x.timer >= 1 / x.m.spd) {
            x.timer = 0; monsterStrike(x.m);
            if (B.over) return;
          }
        }
        // 奶妈每 4 秒治疗血量最低的队友（8% 最大生命），不先杀奶妈打不动
        B.healTimer += dt;
        if (B.healTimer >= 4) {
          B.healTimer = 0;
          var healer = B.mons.filter(function (y) { return y.m.role === 'healer' && y.hp > 0; })[0];
          if (healer) {
            var target = B.mons.filter(function (y) { return y.hp > 0; })
              .sort(function (a, b) { return a.hp / a.m.hp - b.hp / b.m.hp; })[0];
            if (target && target.hp < target.m.hp) {
              var heal = Math.round(target.m.hp * 0.08);
              target.hp = Math.min(target.m.hp, target.hp + heal);
              if (B.mons[B.focus] === target) B.monHp = target.hp;
              floater('mon', healer.m.name + ' +' + heal, 'heal');
              renderMonHp();
            }
          }
        }
      } else {
        B.monTimer += dt;
        if (B.monTimer >= 1 / B.monster.spd) { B.monTimer = 0; monsterStrike(); if (B.over) return; }
      }
    }
    if (save.auto && B.monHp > 0) {
      var skills = JY.CLASSES[save.cls].skills;
      for (var i = skills.length - 1; i >= 0; i--) {
        if (canCast(skills[i])) { castSkill(i); break; }
      }
    }
    renderSkillState();
  }
  function skillFx(kind) {
    var arena = document.querySelector('.arena'); if (!arena) return;
    var fx = document.createElement('div'); fx.className = 'fx fx-' + kind;
    arena.appendChild(fx); setTimeout(function () { fx.remove(); }, 600);
  }
  function canCast(sk) {
    return save.lv >= sk.unlock && (B.cds[sk.id] || 0) <= 0 && B.energy >= sk.cost;
  }
  function heroStrike(mult, critBonus) {
    var st = stats();
    // 连击：连续命中叠层（最高 +30% 伤害），受击掉层；暴击额外 +1 层
    B.combo = Math.min(60, B.combo + 1);
    mult = mult * (1 + B.combo * 0.005);
    var r = E.strike(st, B.monster.def, 0, mult, critBonus);
    if (r.crit) B.combo = Math.min(60, B.combo + 1);
    if (B.combo > 0 && B.combo % 15 === 0 && B.combo !== B.comboShown) { B.comboShown = B.combo; floater('hero', '连击×' + B.combo + '!', 'crit'); }
    renderCombo();
    var bossMult = (B.monster.boss || B.monster.elite || B.mons) ? 1 + (E.mods(save).bossPct || 0) / 100 : 1;
    var dmg = Math.max(1, Math.round(r.dmg * B.monster.dmgTakenMult * guardMult() * bossMult));
    lunge('hero'); hurtFlash('mon');
    B.monHp -= dmg;
    B.energy = Math.min(100, B.energy + 9);
    floater('mon', dmg, r.crit ? 'crit' : '');
    if (JY.Sound) { if (r.crit) JY.Sound.crit(); else JY.Sound.hit(); }
    if (st.lifesteal > 0) B.heroHp = Math.min(st.hp, B.heroHp + dmg * st.lifesteal / 100);
    // Boss 30% 血狂暴
    if (B.monster.boss && !B.bossEnraged && B.monHp > 0 && B.monHp < B.monster.hp * 0.3) {
      B.bossEnraged = true;
      B.monster.atk = Math.round(B.monster.atk * 1.5);
      B.monster.spd *= 1.3;
      floater('mon', '狂暴！', 'crit');
      log(B.monster.name + ' 狂暴了！攻击与攻速大增');
    }
    renderMonHp(); renderHeroHp();
    monDownCheck();
  }
  function damageHero(dmg, ignoreShield) {
    if (!ignoreShield && B.shield > 0) {
      var absorbed = Math.min(B.shield, dmg);
      B.shield -= absorbed; dmg -= absorbed;
    }
    B.heroHp -= dmg;
    renderHeroHp();
    if (B.heroHp <= 0 && !B.over) onDeath();
    return dmg;
  }
  function monsterStrike(mon) {
    mon = mon || B.monster;
    var st = stats();
    if (mon.role === 'assassin' && B.mons && B.petMax > 0 && B.petHp > 0) {
      var pd = Math.max(1, Math.round(mon.atk * 0.9));
      B.petHp -= pd;
      floater('mon', mon.name + ' 切宠物 -' + pd, 'hurt');
      if (B.petHp <= 0) {
        B.petHp = 0;
        log('🗡 刺客把伙伴打倒了！本波伙伴无法陪打，先杀刺客保宠物');
        gearTip('伙伴被刺客打倒，本波无法陪打（下一波恢复）', 'warn');
      } else log(mon.name + ' 绕后攻击伙伴！伙伴生命 ' + Math.ceil(B.petHp) + '/' + B.petMax);
      renderArena(); renderMonster();
      return;
    }
    var fake = { atk: mon.atk, crit: 5, critDmg: 150 };
    var r = E.strike(fake, st.def, st.dodge, 1, 0);
    lunge('mon');
    if (r.dodged) { floater('hero', '闪避', 'dodge'); return; }
    hurtFlash('hero');
    B.combo = Math.max(0, B.combo - 5); renderCombo();
    var dealt = damageHero(r.dmg, false);
    B.energy = Math.min(100, B.energy + 6);
    floater('hero', '-' + dealt, 'hurt');
    if (JY.Sound) JY.Sound.hurt();
    var aff = mon.affixes || [];
    if (aff.indexOf('poison') >= 0) B.poisonT = 4;
    if (aff.indexOf('vampire') >= 0 && B.monHp > 0) {
      B.monHp = Math.min(B.monster.hp, B.monHp + dealt * 0.3);
      renderMonHp();
    }
    var reflect = E.mods(save).reflectPct;
    if (reflect > 0 && B.monHp > 0) {
      B.monHp -= Math.max(1, Math.round(dealt * reflect / 100));
      renderMonHp();
      monDownCheck();
    }
  }
  function castSkill(i) {
    var sk = JY.CLASSES[save.cls].skills[i];
    if (!canCast(sk) || B.over || JY.Panels.isModalOpen()) return;
    B.cds[sk.id] = sk.cd;
    B.energy -= sk.cost;
    var st = stats(), mods = E.mods(save);
    log('释放「' + sk.name + '」');
    if (JY.Sound) { if (sk.ult) JY.Sound.ult(); else JY.Sound.skill(); }
    skillFx(sk.ult ? 'light' : sk.healPct || sk.shieldPct ? 'heal' : sk.stun ? 'ice' : 'fire');
    if (sk.shieldPct) {
      B.shield = Math.min(stats().hp, B.shield + st.hp * sk.shieldPct / 100 * (1 + mods.shieldPct / 100));
      floater('hero', '护盾', 'heal');
    }
    if (sk.healPct) {
      var heal = Math.round(st.hp * sk.healPct / 100 * (1 + mods.healPct / 100));
      B.heroHp = Math.min(st.hp, B.heroHp + heal);
      floater('hero', '+' + heal, 'heal');
    }
    if (sk.stun) B.stun = Math.max(B.stun, sk.stun + mods.stunBonus);
    renderHeroHp();
    var mult = sk.mult * (1 + mods.skillPct / 100);
    for (var n = 0; n < sk.hits; n++) {
      (function (delay) {
        setTimeout(function () { if (!B.over && B.monHp > 0 && !JY.Panels.isModalOpen()) heroStrike(mult, sk.critBonus || 0); }, delay);
      })(n * 180);
    }
    renderSkillState();
  }
  function onWin() {
    var m = B.monster, mods = E.mods(save);
    var expGain = Math.round(m.exp * (1 + mods.expGoldPct / 100));
    var goldGain = Math.round(m.gold * (1 + mods.expGoldPct / 100));
    save.kills++;
    if (m.golden) save.stats.goldenKills = (save.stats.goldenKills || 0) + 1;
    if (JY.DRAGON_SPECIES[m.sprite] || m.sprite === 'mon-dragonking') dailyProg('dragon', 1);
    dailyProg('kills');
    if (m.elite || m.boss) dailyProg('boss');
    if (m.golden) dailyProg('golden');
    var pearlGain = (m.boss ? 2 : 0) + (m.golden ? 3 : 0);
    if ((m.boss && Math.random() < 0.5) || m.golden) { save.petShards = (save.petShards||0)+1; log('伙伴碎片+1'); }
    // 副本挑战券：普通怪 1.5% 掉落（副本/秘境内不掉普通券，数码怪在 monDownCheck 高概率掉）
    if (typeof m.dungeonIdx !== 'number' && !m.rift && Math.random() < 0.015) {
      save.tickets = (save.tickets || 0) + 1; renderControls();
      gearTip('🎫 掉落龙宫挑战券 ×1（现有 ' + save.tickets + ' 张，副本次数用完可用券继续打）', 'ok');
      log('🎫 掉落龙宫挑战券！现有 ' + save.tickets + ' 张');
    }
    if (pearlGain) save.pearls = (save.pearls || 0) + pearlGain;
    var dexMsg = '';
    var orbDef = JY.ORBS.filter(function (o) { return o.sprite === m.sprite; })[0];
    if (orbDef && Math.random() < 0.3) {
      if (!save.orbs[orbDef.id]) {
        save.orbs[orbDef.id] = 1;
        gearTip('🔮 获得' + orbDef.name + '！五行龙珠 ' + JY.ORBS.filter(function(o){return save.orbs[o.id];}).length + '/5', 'ok');
      } else {
        save.essence = (save.essence || 0) + 1;
        log('重复' + orbDef.name + '化为龙珠精华+1（3精华可换缺珠）');
      }
    }
    var sp = JY.SPECIES[m.sprite];
    if (JY.DRAGON_SPECIES[m.sprite]) {
      if (!save.dex3[m.sprite]) {
        save.dex3[m.sprite] = 1;
        gearTip('🐉 神话龙图鉴点亮「' + JY.DRAGON_SPECIES[m.sprite][0] + '」暴伤永久+2%！', 'ok');
        renderControls();
      } else save.dex3[m.sprite]++;
    }
    if (sp) {
      if (!save.dex[m.sprite]) {
        save.dex[m.sprite] = 1;
        dexMsg = ' 📖图鉴点亮「' + sp[0] + '」攻击/生命永久+0.25%！';
        dailyProg('dex');
        gearTip('📖 图鉴点亮「' + sp[0] + '」：' + sp[1] + '（攻击/生命永久+0.25%）', 'ok');
        if (el.dex) JY.Panels.renderDex(el.dex, panelCtx, spriteImg);
    if (el.pet) JY.Panels.renderPet(el.pet, panelCtx, spriteImg);
    if (el.daily) JY.Panels.renderDaily(el.daily, panelCtx);
    if (el.dungeon) JY.Panels.renderDungeon(el.dungeon, panelCtx, spriteImg);
        renderControls();
      } else save.dex[m.sprite]++;
    }
    save.gold += goldGain;
    var ups = E.gainExp(save, expGain);
    var msg = '击败 ' + m.name + '，经验+' + expGain + ' 金币+' + goldGain +
      (pearlGain ? ' 珍珠+' + pearlGain : '') + dexMsg;
    if (ups > 0) {
      msg += '，升到 Lv' + save.lv + '！天赋点+1';
      B.heroHp = stats().hp;
      var unlocked = JY.CLASSES[save.cls].skills.filter(function (s) { return s.unlock === save.lv; });
      if (unlocked.length) msg += ' 解锁技能「' + unlocked[0].name + '」';
      if (save.lv === 15 && !save.adv) msg += ' 可以转职了（见成长面板）';
      if (save.lv === 50 && !save.adv2) msg += ' 可以二次转职了（见成长面板）！';
      if (save.lv === 55) msg += ' 解锁神魔技！';
      if (JY.Sound) JY.Sound.levelup();
      renderSkills(); renderArena(); renderMonster();
    }
    // 掉装保底：连续 lootPity 杀没掉装备，下一杀必掉，避免后期长时间断档
    var pity = B.noLoot >= JY.BALANCE.lootPity;
    if (pity || Math.random() < E.lootChance(save.stage, m.boss, m.elite, save)) {
      B.noLoot = 0;
      var item = E.rollLoot(save.stage + (m.boss ? 1 : 0));
      if (item.rarity === 4) save.stats.legendaries++;
      var curGear = save.gear[item.slot];
      if (!item.artifact && save.autoSell >= 0 && (save.autoSell === 9 ? (!curGear || E.gearScore(item) <= E.gearScore(curGear)) : item.rarity <= save.autoSell)) {
        save.gold += E.sellPrice(item);
        msg += '；自动出售' + JY.RARITIES[item.rarity].name + '装备 ' + item.name + '，金币+' + E.sellPrice(item);
        // 自动出售也显示在装备下方常驻框（强化面板开着时不打扰），免得掉装像没掉一样
        if (!enhArmed) gearTip('掉落并自动出售：' + item.name + '（' + JY.RARITIES[item.rarity].name +
          '），金币 +' + E.sellPrice(item) + '。想留装备可在下方调高自动出售门槛', 'ok');
      } else if (dndActive()) {
        // 免打扰：掉装不弹窗，有空位入包，满包分解（贵重装分解背包最差件腾位）
        if (save.bag.length < JY.BALANCE.bagCap) {
          save.bag.push(item); dndBagged++;
          log('🔕 免打扰自动入包：' + item.name + '（' + JY.RARITIES[item.rarity].name + '）');
        } else if (item.rarity >= 4 && save.bag.length) {
          save.bag.sort(function (a, b) { return E.gearScore(a) - E.gearScore(b); });
          var worst = save.bag.shift();
          var ws = E.decomposeStones(worst);
          save.stones += ws; dndDec++; dndStones += ws;
          save.bag.push(item); dndBagged++;
          log('🔕 免打扰满包：分解最差件 ' + worst.name + '（石+' + ws + '），贵重装 ' + item.name + ' 入包');
        } else {
          var ds = E.decomposeStones(item);
          save.stones += ds; dndDec++; dndStones += ds;
          log('🔕 免打扰满包自动分解：' + item.name + '（强化石+' + ds + '）');
        }
      } else {
        if (B.pendingLoot) addToBag(B.pendingLoot);
        B.pendingLoot = item;
        renderLoot();
        if (JY.Sound) JY.Sound.loot(item.rarity);
      }
    } else B.noLoot++;
    var inDungeon = typeof m.dungeonIdx === 'number';
    var inMoyu = !!m.moyu;
    var inRift = !!m.rift;
    var inTrial = !!m.trial;
    var inTurtle = !!m.turtle;
    if (inDungeon || inRift || inTrial || inTurtle || inMoyu) B.mons = null;
    var wasFinalBoss = !inDungeon && save.stage === JY.BALANCE.maxStage && m.boss && !save.cleared;
    var advanced = false;
    if (inMoyu) {
      save.moyu.best = Math.max(save.moyu.best, save.moyu.layer);
      var today = panelCtx.today();
      if (save.moyu.date !== today) { save.moyu.date = today; save.moyu.todayClears = 0; }
      save.moyu.todayClears = (save.moyu.todayClears || 0) + 1;
      if (save.moyu.todayClears <= 10) { save.pearls = (save.pearls || 0) + 5; save.petShards = (save.petShards || 0) + 2; }
      else log('魔域今日奖励已达上限（10层），继续冲层只计最高层');
      log('👹 魔域第' + save.moyu.layer + '层通关！珍珠+5 伙伴碎片+2，下一层更强');
      gearTip('👹 无尽魔域 ' + save.moyu.layer + ' 层通关！最高 ' + save.moyu.best + ' 层', 'ok');
      E.weeklyProgress(save,'wmoyu',1); save.tide=(save.tide||0)+4; if(E.moyuBossLayer(save.moyu.layer)){save.pearls+=30; save.tide+=10; log('👑 魔王层首通里程碑：珍珠+30 潮晶+10');} save.moyu.layer++; B.heroHp = Math.min(stats().hp, B.heroHp + stats().hp * 0.3); renderHeroHp();
    }
    if (inDungeon || inRift || inTrial || inTurtle) {
      // 副本/秘境/试炼内不推进关卡
    } else if (save.lockStage && !wasFinalBoss) {
      // 锁关刷怪：胜利不前进，也不回满（同关连刷靠吸血/技能续航）
    } else if (save.stage < save.maxStage) {
      save.stage++; advanced = true; // 战败退关后，胜利自动爬回
    } else {
      save.maxStage++; save.stage++; advanced = true;
    }
    if (advanced) {
      // 进入下一关恢复满血并清中毒，避免残血连环暴毙卡关
      B.heroHp = stats().hp; B.poisonT = 0;
      msg += '；进入下一关，生命回满';
      renderHeroHp();
    }
    log(msg);
    if (wasFinalBoss) {
      save.cleared = true;
      save.endlessBest = Math.max(save.endlessBest, save.maxStage);
      if (!save.seenStory.ending) {
        save.seenStory.ending = 1;
        JY.Panels.queueModal('鲸语归还', JY.ENDING, '进入无尽深渊');
      }
    }
    if (save.stage > JY.BALANCE.maxStage) {
      save.endlessBest = Math.max(save.endlessBest, save.stage);
    }
    B.energy = Math.min(100, B.energy + 15);
    if (save.buff && save.buff.killsLeft > 0) {
      save.buff.killsLeft--;
      if (save.buff.killsLeft <= 0) { log('增益「' + save.buff.name + '」结束'); save.buff = null; }
      renderBuff();
    }
    JY.PETS.forEach(function (pet) {
      if (save.maxStage === pet.unlockStage && !save.pet.id) {
        save.pet.id = pet.id;
        log('🐾 新伙伴加入：' + pet.name + '（' + pet.species + '）！已自动出战');
        gearTip('🐾 新伙伴「' + pet.name + '」加入队伍！在伙伴面板可升级/更换', 'ok');
        renderArena(); renderMonster();
      }
    });
    if (inDungeon) {
      if (m.dungeonIdx >= JY.DUNGEON.waves.length - 1) {
        B.dungeonIdx = -1;
        save.dungeon.clears++;
        save.pearls = (save.pearls || 0) + JY.DUNGEON.clearPearls;
        save.stones += JY.DUNGEON.clearStones;
        dailyProg('dungeon', 1);
        log('🎉 龙宫通关！珍珠+' + JY.DUNGEON.clearPearls + ' 强化石+' + JY.DUNGEON.clearStones);
        save.petShards = (save.petShards || 0) + 3; save.silk = (save.silk || 0) + 5; log('伙伴碎片+3 霓裳碎片+5（现有 ' + save.silk + '）');
        artifactDrop(0.2, 2);
        gearTip('🎉 龙宫通关！东海龙王认输，珍珠+' + JY.DUNGEON.clearPearls + ' 强化石+' + JY.DUNGEON.clearStones, 'ok');
      } else {
        B.dungeonIdx = m.dungeonIdx + 1;
        B.heroHp = Math.min(stats().hp, B.heroHp + stats().hp * 0.3);
        if (B.petMax > 0) B.petHp = Math.min(B.petMax, Math.max(B.petHp, 0) + B.petMax * 0.5);
        log('龙宫进度 ' + B.dungeonIdx + '/5，回复 30% 生命、伙伴恢复，下一波！');
        renderHeroHp();
      }
    }
    if (inRift) {
      var rPearls = 3 + Math.floor(Math.random() * 6);
      var rStones = 20 + Math.floor(Math.random() * 31);
      save.pearls = (save.pearls || 0) + rPearls;
      save.stones += rStones;
      log('🌌 秘境通关！意想不到的奖励：珍珠+' + rPearls + ' 强化石+' + rStones);
      gearTip('🌌 异次元秘境通关！珍珠+' + rPearls + ' 强化石+' + rStones, 'ok');
      B.heroHp = Math.min(stats().hp, B.heroHp + stats().hp * 0.3);
      renderHeroHp();
      save.stats.riftClears = (save.stats.riftClears || 0) + 1;
      save.petShards = (save.petShards || 0) + 2; save.silk = (save.silk || 0) + 4;
      artifactDrop(0.1, 1);
    }
    if (inTrial) {
      if (!save.needle.done || !Object.keys(save.gear).some(function(k){return save.gear[k]&&save.gear[k].artifact==='needle';}) && !save.bag.some(function(g){return g.artifact==='needle';})) {
        save.needle.done = true;
        var needle = E.makeArtifact(save, 'needle');
        save.bag.push(needle);
        gearTip('🔥🔥 定海神针认主！隐藏神器已放入背包：' + JY.ARTIFACTS.needle.desc, 'ok');
        log('🎉 定海神针试炼通过！神器入手！');
      } else {
        save.pearls = (save.pearls || 0) + 5; save.stones += 40;
        log('试炼再通关：珍珠+5 强化石+40');
      }
      B.heroHp = stats().hp; renderHeroHp();
    }
    persist(); renderTop(); renderPanels(); checkAchievements();
    if (inTurtle) {
      if (!save.ng.unlocked) {
        save.ng.unlocked = true;
        gearTip('🐢☁️ 通天神龟认主！二周目·瑶池仙宫解锁，神龟脚下存档点可往返上下界', 'ok');
        log('🎉 击败通天神龟！二周目开启！');
      } else { save.pearls += 10; log('再胜神龟：珍珠+10'); }
      B.heroHp = stats().hp; renderHeroHp(); renderPanels();
    }
    if (save.realm === 2 && !inDungeon && !inRift && !inTrial && !inTurtle) {
      save.ng.xianli = (save.ng.xianli || 0) + 1 + Math.floor(save.stage / 10);
      save.ng.maxStage = Math.max(save.ng.maxStage || 1, save.maxStage);
    }
    if (!inDungeon && !inRift && !inTrial && !inTurtle) { maybeEvent(); maybeRift(); }
    B.monHp = 0; renderMonHp();
    B.respawnAt = Date.now() + 650;
  }
  // 深海奇遇：每约 12 杀触发一次选择事件（战斗在弹窗期间暂停）
  function maybeEvent() {
    if (!save.cls || JY.Panels.isModalOpen()) return;
    save.eventIn = (save.eventIn || 12) - 1;
    if (save.eventIn > 0) { persist(); return; }
    save.eventIn = 10 + Math.floor(Math.random() * 7);
    if (dndActive()) { dndSkipped++; log('🔕 免打扰中，跳过深海奇遇'); persist(); return; }
    var ev = E.rollEvent();
    var opts = E.eventOptions(save, ev);
    JY.Panels.queueChoice('🌊 深海奇遇 · ' + ev.name, ev.lines, opts.map(function (o, i) {
      return { text: o.text, disabled: o.disabled, onPick: function () {
        var r = E.applyEvent(save, ev, i);
        dailyProg('event');
        if (r.hpPct) {
          var maxHp = stats().hp;
          B.heroHp = r.hpPct >= 100 ? maxHp
            : Math.max(1, Math.min(maxHp, B.heroHp + maxHp * r.hpPct / 100));
          renderHeroHp();
        }
        log('奇遇：' + r.msg);
        gearTip('🌊 ' + ev.name + '：' + r.msg, 'ok');
        if (JY.Sound) JY.Sound.loot(3);
        persist(); renderTop(); renderPanels(); checkAchievements();
      } };
    }));
    persist();
  }
  function addToBag(item) {
    if (save.bag.length >= JY.BALANCE.bagCap) {
      var idx = -1, worst = Infinity;
      save.bag.forEach(function (b, i) {
        if (b.rarity < 5 && E.gearScore(b) < worst) { worst = E.gearScore(b); idx = i; }
      });
      if (idx < 0) { idx = 0; save.bag.forEach(function (b, i) { if (E.gearScore(b) < E.gearScore(save.bag[idx])) idx = i; }); }
      var gone = save.bag.splice(idx, 1)[0];
      var gs = E.decomposeStones(gone);
      save.stones += gs;
      log('背包已满，分解最差件 ' + gone.name + ' 腾位（强化石+' + gs + '）');
    }
    save.bag.push(item);
  }
  function renderLoot() {
    var item = B.pendingLoot;
    if (!item) { el.loot.innerHTML = ''; return; }
    var cur = save.gear[item.slot];
    var diff = E.gearScore(item) - E.gearScore(cur);
    el.loot.innerHTML = '';
    var pop = h('<div class="lootpop"><div class="loot-head">' + spriteImg(item.icon || ('icon-' + item.slot), 'item-img') +
      '<div>掉落装备：' + itemHtml(item) +
      ' <span style="color:' + (diff >= 0 ? '#3f9e5f' : '#c0392b') + '">战力' + (diff >= 0 ? '+' : '') + diff + '</span></div></div>' +
      '<div class="row"><button class="primary" data-a="equip">穿戴</button>' +
      '<button data-a="bag">放入背包</button><button data-a="dec">分解+' + E.decomposeStones(item) + '石</button>' +
      '<button data-a="sell">卖掉 +' + E.sellPrice(item) + '</button></div></div>');
    function done() { B.pendingLoot = null; el.loot.innerHTML = ''; }
    pop.querySelector('[data-a="equip"]').addEventListener('click', function () { done(); equip(item); });
    pop.querySelector('[data-a="bag"]').addEventListener('click', function () {
      addToBag(item); done(); persist(); renderPanels();
    });
    pop.querySelector('[data-a="dec"]').addEventListener('click', function () { done(); decompose(item); });
    pop.querySelector('[data-a="sell"]').addEventListener('click', function () {
      save.gold += E.sellPrice(item); done(); persist(); renderTop();
    });
    el.loot.appendChild(pop);
  }
  function onDeath() {
    if (B.dungeonIdx >= 0) {
      log('龙宫挑战失败……被送回海面，生命回满');
      B.dungeonIdx = -1; B.mons = null;
    } else if (B.monster && B.monster.turtle) {
      B.mons = null;
      log('通天神龟把你送回存档点……龙珠不消耗，可重试');
    } else if (B.monster && B.monster.trial) {
      B.mons = null;
      log('定海神针试炼失败……器灵把你送回海面，可重试（不掉关）');
    } else if (B.monster && B.monster.rift) {
      B.mons = null;
      log('🌌 在异次元秘境倒下了……被裂缝吐回海面，关卡进度掉一关！');
    } else log('倒下了……退回上一关，生命回满再战');
    if (JY.Sound) JY.Sound.death();
    if (B.dungeonIdx < 0 && save.stage > 1 && !(B.monster && (typeof B.monster.dungeonIdx === 'number' || B.monster.trial || B.monster.turtle))) save.stage--;
    B.heroHp = stats().hp;
    B.shield = 0; B.energy = 30; B.poisonT = 0; B.combo = 0; renderCombo();
    persist(); renderHeroHp();
    B.respawnAt = Date.now() + 800;
    B.monHp = 0;
  }

  boot();
})();
