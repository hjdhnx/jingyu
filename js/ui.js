// 鲸语 — 界面与战斗循环。存档适配：Muse 卡片走 hatchWidget 状态桥，
// 独立页面走浏览器本地存储，同一份代码两种宿主。
(function () {
  'use strict';
  var E = JY.Engine;
  var root = document.getElementById('app');
  var inWidget = typeof window !== 'undefined' && window.hatchWidget &&
    typeof window.hatchWidget.getState === 'function';

  var save, lastSavedJson = '';
  if (inWidget) {
    save = window.hatchWidget.getState(E.defaultSave());
    if (!save || typeof save !== 'object' || !save.gear) save = E.defaultSave();
  } /* [standalone-only] */ else {
    try { save = JSON.parse(localStorage.getItem('jingyu-save')) || E.defaultSave(); }
    catch (e) { save = E.defaultSave(); }
  } /* [/standalone-only] */
  function persist() {
    var json = JSON.stringify(save);
    if (json === lastSavedJson) return;
    lastSavedJson = json;
    if (inWidget) window.hatchWidget.setState(JSON.parse(json));
    /* [standalone-only] */ else try { localStorage.setItem('jingyu-save', json); } catch (e) {} /* [/standalone-only] */
  }
  if (inWidget && window.addEventListener) {
    window.addEventListener('hatch-widget-state', function (ev) {
      var s = ev.detail && ev.detail.state;
      if (s && JSON.stringify(s) !== lastSavedJson && s.gear) { save = s; boot(); }
    });
  }

  // ---------- 战斗瞬时状态（不进存档） ----------
  var B = null;
  function newBattle() {
    var st = E.totalStats(save);
    return {
      heroHp: st.hp, shield: 0, energy: 30, monster: null, monHp: 0,
      heroTimer: 0, monTimer: 0, cds: {}, stun: 0, pendingLoot: null, over: false
    };
  }
  function spawnMonster() {
    B.monster = E.monsterFor(save.stage);
    B.monHp = B.monster.hp; B.monTimer = 0; B.stun = 0;
    renderArena(); renderMonster();
  }
  function stats() { return E.totalStats(save); }

  // ---------- 美术素材（Q版卡通，assets/ 下压缩 WebP） ----------
  function asset(name) {
    return (JY.ASSET_DATA && JY.ASSET_DATA[name]) || ('assets/' + name + '.webp');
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
      ' · ' + JY.SLOTS[item.slot].name + ' Lv' + item.lv + ' · 战力' + E.gearScore(item) +
      '<br>' + fmtStats(item) + '</span>';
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
        '<p class="skills">' + c.skills.map(function (s) { return s.name + '（' + s.unlock + '级）'; }).join(' / ') + '</p></button>';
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
      '<div class="topbar"><span class="who" id="jy-who"></span><span id="jy-lv"></span>' +
      '<div class="expbar"><i id="jy-exp"></i></div><span class="gold" id="jy-gold"></span></div>' +
      '<div class="arena" id="jy-arena"></div>' +
      '<div class="log" id="jy-log">战斗开始</div>' +
      '<div id="jy-loot"></div>' +
      '<div class="energy"><i id="jy-energy"></i></div>' +
      '<div class="skills" id="jy-skills"></div>' +
      '<div class="controls"><button id="jy-auto"></button><button id="jy-speed"></button>' +
      '<span class="spacer"></span><span id="jy-kills"></span></div>' +
      '<div class="panel"><h4>属性</h4><div class="stats" id="jy-stats"></div></div>' +
      '<div class="panel"><h4>装备（点已穿戴的装备可强化）</h4><div class="gear-grid" id="jy-gear"></div>' +
      '<div class="bag" id="jy-bag"></div></div>' +
      '<div class="foot"><button id="jy-reset">重置存档</button></div>';
    ['who', 'lv', 'exp', 'gold', 'arena', 'log', 'loot', 'energy', 'skills', 'auto', 'speed', 'kills', 'stats', 'gear', 'bag', 'reset']
      .forEach(function (id) { el[id] = document.getElementById('jy-' + id); });

    el.auto.addEventListener('click', function () { save.auto = !save.auto; persist(); renderControls(); });
    el.speed.addEventListener('click', function () { save.speed = save.speed === 1 ? 2 : 1; persist(); renderControls(); });
    var armed = false;
    el.reset.addEventListener('click', function () {
      if (!armed) { armed = true; el.reset.textContent = '再点一次确认重置'; setTimeout(function () { armed = false; el.reset.textContent = '重置存档'; }, 2500); return; }
      save = E.defaultSave(); persist(); boot();
    });

    renderTop(); renderControls(); renderPanels(); spawnMonster(); renderSkills();
    if (el.timer) clearInterval(el.timer);
    el.timer = setInterval(tick, 100);
  }

  function renderTop() {
    var c = JY.CLASSES[save.cls];
    el.who.textContent = c.name; el.who.style.color = c.color;
    el.lv.textContent = 'Lv' + save.lv;
    el.exp.style.width = Math.min(100, save.exp / E.expNeed(save.lv) * 100) + '%';
    el.gold.textContent = '金币 ' + save.gold;
    el.kills.textContent = '击杀 ' + save.kills;
  }
  function renderControls() {
    el.auto.textContent = '自动技能 ' + (save.auto ? '开' : '关');
    el.auto.className = save.auto ? 'on' : '';
    el.speed.textContent = save.speed + '倍速';
  }
  function renderArena() {
    var c = JY.CLASSES[save.cls];
    var bubbles = '';
    for (var i = 0; i < 7; i++) {
      var sz = 4 + (i * 37 % 9);
      bubbles += '<span class="bubble" style="left:' + (6 + i * 14) + '%;bottom:-12px;width:' + sz + 'px;height:' + sz +
        'px;animation-duration:' + (5 + i) + 's;animation-delay:-' + i * 1.3 + 's"></span>';
    }
    el.arena.innerHTML = '<div class="arena-bg" id="jy-arenabg" style="background-image:url(' + asset('bg-reef') + ')"></div>' + bubbles +
      '<div class="zone" id="jy-zone"></div>' +
      '<div class="stagectl"><button id="jy-prev">‹</button><span id="jy-stage"></span><button id="jy-next">›</button></div>' +
      '<div class="fighter hero" id="jy-hero"><div>' + spriteImg(c.sprite, 'hero-img') + '</div>' +
      '<div class="fname">' + c.name + ' Lv' + save.lv + '</div><div class="shieldtag" id="jy-shield"></div>' +
      '<div class="hpbar"><i id="jy-herohp"></i></div><div class="hpnum" id="jy-heronum"></div></div>' +
      '<div class="fighter mon" id="jy-mon"></div>';
    el.hero = document.getElementById('jy-hero');
    document.getElementById('jy-prev').addEventListener('click', function () { gotoStage(save.stage - 1); });
    document.getElementById('jy-next').addEventListener('click', function () { gotoStage(save.stage + 1); });
    renderHeroHp();
  }
  function gotoStage(s) {
    if (s < 1 || s > save.maxStage || s === save.stage) return;
    save.stage = s; persist(); spawnMonster(); log('来到第 ' + s + ' 关');
  }
  function renderMonster() {
    var m = B.monster;
    document.getElementById('jy-zone').textContent = m.zone + (m.boss ? ' · BOSS' : '');
    var bgEl = document.getElementById('jy-arenabg');
    if (bgEl) bgEl.style.filter = m.filter || '';
    document.getElementById('jy-stage').textContent = '第' + save.stage + '关';
    el.mon = document.getElementById('jy-mon');
    el.mon.innerHTML = '<div>' + spriteImg(m.sprite, m.boss ? 'mon-img boss' : 'mon-img') + '</div><div class="fname">' + m.name + '</div>' +
      '<div class="shieldtag"></div><div class="hpbar"><i id="jy-monhp"></i></div><div class="hpnum" id="jy-monnum"></div>';
    renderMonHp();
  }
  function renderHeroHp() {
    var st = stats();
    var bar = document.getElementById('jy-herohp'), num = document.getElementById('jy-heronum'), sh = document.getElementById('jy-shield');
    if (!bar) return;
    bar.style.width = Math.max(0, B.heroHp / st.hp * 100) + '%';
    num.textContent = Math.max(0, Math.ceil(B.heroHp)) + ' / ' + st.hp;
    sh.textContent = B.shield > 0 ? '护盾 ' + Math.ceil(B.shield) : '';
  }
  function renderMonHp() {
    var bar = document.getElementById('jy-monhp'), num = document.getElementById('jy-monnum');
    if (!bar) return;
    bar.style.width = Math.max(0, B.monHp / B.monster.hp * 100) + '%';
    num.textContent = Math.max(0, Math.ceil(B.monHp)) + ' / ' + B.monster.hp;
  }
  function log(msg) { if (el.log) el.log.textContent = msg; }

  function renderSkills() {
    var c = JY.CLASSES[save.cls];
    el.skills.innerHTML = '';
    c.skills.forEach(function (sk, i) {
      var locked = save.lv < sk.unlock;
      var btn = h('<button class="skill"><b>' + sk.name + '</b><span>' +
        (locked ? sk.unlock + '级解锁' : sk.desc + ' · 能量' + sk.cost) + '</span><i class="cdmask"></i></button>');
      btn.disabled = locked;
      btn.addEventListener('click', function () { castSkill(i); });
      el.skills.appendChild(btn);
      sk._btn = btn; sk._mask = btn.querySelector('.cdmask');
    });
  }
  function renderSkillState() {
    var c = JY.CLASSES[save.cls];
    c.skills.forEach(function (sk) {
      if (!sk._btn) return;
      var cd = B.cds[sk.id] || 0;
      sk._mask.style.height = (cd > 0 ? cd / sk.cd * 100 : 0) + '%';
      var ready = cd <= 0 && B.energy >= sk.cost && save.lv >= sk.unlock;
      sk._btn.classList.toggle('ready', ready);
    });
    el.energy.style.width = B.energy + '%';
  }

  function renderPanels() {
    var st = stats();
    el.stats.innerHTML = ['hp', 'atk', 'def', 'spd', 'crit', 'critDmg', 'lifesteal', 'dodge'].map(function (k) {
      var v = st[k];
      return '<div>' + JY.STAT_NAMES[k] + '<b>' + (k === 'spd' ? v.toFixed(2) : Math.round(v)) + '</b></div>';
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
      if (item) btn.addEventListener('click', function () { enhance(item, btn); });
      el.gear.appendChild(btn);
    });
    el.bag.innerHTML = save.bag.length ? '' : '<div class="empty">背包空空，打怪掉装备</div>';
    save.bag.slice().sort(function (a, b) { return E.gearScore(b) - E.gearScore(a); }).forEach(function (item) {
      var cur = save.gear[item.slot];
      var diff = E.gearScore(item) - E.gearScore(cur);
      var row = h('<div class="item">' + spriteImg('icon-' + item.slot, 'item-img') + '<div class="grow">' + itemHtml(item) +
        ' <span style="color:' + (diff >= 0 ? '#3f9e5f' : '#c0392b') + '">' + (diff >= 0 ? '▲' : '▼') + Math.abs(diff) + '</span></div></div>');
      var eq = h('<button>穿戴</button>'), sell = h('<button>卖' + E.sellPrice(item) + '</button>');
      eq.addEventListener('click', function () { equip(item); });
      sell.addEventListener('click', function () {
        save.bag = save.bag.filter(function (x) { return x.id !== item.id; });
        save.gold += E.sellPrice(item); persist(); renderTop(); renderPanels();
      });
      row.appendChild(eq); row.appendChild(sell);
      el.bag.appendChild(row);
    });
  }
  var enhArmed = null;
  function enhance(item, btn) {
    var cost = E.enhanceCost(item);
    if (enhArmed !== item.id) {
      enhArmed = item.id;
      log('强化 ' + item.name + ' +' + (item.enh + 1) + ' 需 ' + cost + ' 金币，再点一次确认');
      setTimeout(function () { enhArmed = null; }, 2500);
      return;
    }
    enhArmed = null;
    if (save.gold < cost) { log('金币不足，强化需要 ' + cost); return; }
    save.gold -= cost; item.enh++;
    log(item.name + ' 强化到 +' + item.enh + '！');
    persist(); renderTop(); renderPanels(); renderHeroHp();
  }
  function equip(item) {
    var old = save.gear[item.slot];
    save.bag = save.bag.filter(function (x) { return x.id !== item.id; });
    if (old) save.bag.push(old);
    save.gear[item.slot] = item;
    var st = stats();
    if (B.heroHp > st.hp) B.heroHp = st.hp;
    persist(); renderPanels(); renderHeroHp();
    log('穿上 ' + item.name);
  }

  function floater(side, text, cls) {
    if (!el.arena || el.arena.querySelectorAll('.floater').length > 14) return;
    var f = h('<span class="floater ' + (cls || '') + '">' + text + '</span>');
    f.style.left = (side === 'mon' ? 62 + Math.random() * 16 : 12 + Math.random() * 16) + '%';
    f.style.top = (34 + Math.random() * 18) + '%';
    el.arena.appendChild(f);
    setTimeout(function () { f.remove(); }, 900);
  }
  function lunge(who) {
    var node = who === 'hero' ? el.hero : el.mon;
    if (!node) return;
    node.classList.add(who === 'hero' ? 'lunge-r' : 'lunge-l');
    setTimeout(function () { node.classList.remove('lunge-r', 'lunge-l'); }, 170);
  }
  function hurtFlash(who) {
    var node = who === 'hero' ? el.hero : el.mon;
    if (!node) return;
    node.classList.add('hurt');
    setTimeout(function () { node.classList.remove('hurt'); }, 160);
  }

  // ---------- 战斗 ----------
  function tick() {
    if (!B || B.over || !save.cls) return;
    var dt = 0.1 * save.speed, st = stats();
    Object.keys(B.cds).forEach(function (k) { if (B.cds[k] > 0) B.cds[k] -= dt; });
    if (B.stun > 0) B.stun -= dt;

    B.heroTimer += dt;
    if (B.heroTimer >= 1 / st.spd) { B.heroTimer = 0; heroStrike(1, 0); if (B.over) return; }

    if (B.stun <= 0) {
      B.monTimer += dt;
      if (B.monTimer >= 1 / B.monster.spd) { B.monTimer = 0; monsterStrike(); if (B.over) return; }
    }
    if (save.auto) {
      var skills = JY.CLASSES[save.cls].skills;
      for (var i = skills.length - 1; i >= 0; i--) {
        if (canCast(skills[i])) { castSkill(i); break; }
      }
    }
    renderSkillState();
  }
  function canCast(sk) {
    return save.lv >= sk.unlock && (B.cds[sk.id] || 0) <= 0 && B.energy >= sk.cost;
  }
  function heroStrike(mult, critBonus) {
    var st = stats();
    var r = E.strike(st, B.monster.def, 0, mult, critBonus);
    lunge('hero'); hurtFlash('mon');
    B.monHp -= r.dmg;
    B.energy = Math.min(100, B.energy + 9);
    floater('mon', r.dmg, r.crit ? 'crit' : '');
    if (st.lifesteal > 0) {
      var heal = r.dmg * st.lifesteal / 100;
      B.heroHp = Math.min(st.hp, B.heroHp + heal);
    }
    renderMonHp(); renderHeroHp();
    if (B.monHp <= 0) onWin();
  }
  function monsterStrike() {
    var st = stats();
    var fake = { atk: B.monster.atk, crit: 5, critDmg: 150 };
    var r = E.strike(fake, st.def, st.dodge, 1, 0);
    lunge('mon');
    if (r.dodged) { floater('hero', '闪避', 'dodge'); return; }
    hurtFlash('hero');
    var dmg = r.dmg;
    if (B.shield > 0) { var absorbed = Math.min(B.shield, dmg); B.shield -= absorbed; dmg -= absorbed; }
    B.heroHp -= dmg;
    B.energy = Math.min(100, B.energy + 6);
    floater('hero', '-' + dmg, 'hurt');
    renderHeroHp();
    if (B.heroHp <= 0) onDeath();
  }
  function castSkill(i) {
    var sk = JY.CLASSES[save.cls].skills[i];
    if (!canCast(sk) || B.over) return;
    B.cds[sk.id] = sk.cd;
    B.energy -= sk.cost;
    var st = stats();
    log('释放「' + sk.name + '」');
    if (sk.shieldPct) { B.shield += st.hp * sk.shieldPct / 100; floater('hero', '护盾', 'heal'); }
    if (sk.healPct) {
      var heal = Math.round(st.hp * sk.healPct / 100);
      B.heroHp = Math.min(st.hp, B.heroHp + heal);
      floater('hero', '+' + heal, 'heal');
    }
    if (sk.stun) B.stun = Math.max(B.stun, sk.stun);
    renderHeroHp();
    for (var n = 0; n < sk.hits; n++) {
      (function (delay) {
        setTimeout(function () { if (!B.over && B.monHp > 0) heroStrike(sk.mult, sk.critBonus || 0); }, delay);
      })(n * 180);
    }
    renderSkillState();
  }
  function onWin() {
    var m = B.monster;
    save.kills++;
    save.gold += m.gold;
    var ups = E.gainExp(save, m.exp);
    var msg = '击败 ' + m.name + '，经验+' + m.exp + ' 金币+' + m.gold;
    if (ups > 0) {
      msg += '，升到 Lv' + save.lv + '！';
      B.heroHp = stats().hp;
      var unlocked = JY.CLASSES[save.cls].skills.filter(function (s) { return s.unlock === save.lv; });
      if (unlocked.length) msg += ' 解锁技能「' + unlocked[0].name + '」';
      renderSkills(); renderArena(); renderMonster();
    }
    log(msg);
    if (Math.random() < E.lootChance(save.stage, m.boss)) {
      var item = E.rollLoot(save.stage + (m.boss ? 1 : 0));
      if (B.pendingLoot) addToBag(B.pendingLoot);
      B.pendingLoot = item;
      renderLoot();
    }
    if (save.stage < save.maxStage) {
      save.stage++; // 战败退关后，胜利自动爬回
    } else if (save.stage < JY.ZONES.length * JY.STAGES_PER_ZONE) {
      save.maxStage++; save.stage++;
    }
    B.energy = Math.min(100, B.energy + 15);
    persist(); renderTop();
    setTimeout(function () { if (!B.over) spawnMonster(); }, 650);
    B.monHp = 0; renderMonHp();
  }
  function addToBag(item) {
    save.bag.push(item);
    if (save.bag.length > 30) {
      save.bag.sort(function (a, b) { return E.gearScore(a) - E.gearScore(b); });
      var sold = save.bag.shift();
      save.gold += E.sellPrice(sold);
    }
  }
  function renderLoot() {
    var item = B.pendingLoot;
    if (!item) { el.loot.innerHTML = ''; return; }
    var cur = save.gear[item.slot];
    var diff = E.gearScore(item) - E.gearScore(cur);
    el.loot.innerHTML = '';
    var pop = h('<div class="lootpop"><div class="loot-head">' + spriteImg('icon-' + item.slot, 'item-img') +
      '<div>掉落装备：' + itemHtml(item) +
      ' <span style="color:' + (diff >= 0 ? '#3f9e5f' : '#c0392b') + '">战力' + (diff >= 0 ? '+' : '') + diff + '</span></div></div>' +
      '<div class="row"><button class="primary" data-a="equip">穿戴</button>' +
      '<button data-a="bag">放入背包</button><button data-a="sell">卖掉 +' + E.sellPrice(item) + '</button></div></div>');
    pop.querySelector('[data-a="equip"]').addEventListener('click', function () {
      B.pendingLoot = null; el.loot.innerHTML = ''; equip(item);
    });
    pop.querySelector('[data-a="bag"]').addEventListener('click', function () {
      addToBag(item); B.pendingLoot = null; el.loot.innerHTML = '';
      persist(); renderPanels();
    });
    pop.querySelector('[data-a="sell"]').addEventListener('click', function () {
      save.gold += E.sellPrice(item); B.pendingLoot = null; el.loot.innerHTML = '';
      persist(); renderTop();
    });
    el.loot.appendChild(pop);
  }
  function onDeath() {
    log('倒下了……退回上一关，回复 60% 生命再战');
    if (save.stage > 1) save.stage--;
    B.heroHp = stats().hp * 0.6;
    B.shield = 0; B.energy = 30;
    persist(); renderHeroHp();
    setTimeout(function () { spawnMonster(); }, 800);
  }

  boot();
})();
