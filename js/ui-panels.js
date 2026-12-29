// 鲸语 — 成长面板（转职/天赋）与成就面板。从 ui.js 拆出控制单文件体积。
(function (g) {
  'use strict';
  var JY = g.JY = g.JY || {};
  var E = JY.Engine;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  // ctx: { save, persist(), log(msg), refresh() }
  JY.Panels = {
    renderGrowth: function (el, ctx) {
      var save = ctx.save;
      var html = '<h4>转职（15 级解锁）</h4>';
      var adv = E.advancement(save);
      if (save.lv < 15) {
        html += '<div class="empty">达到 15 级后可转职二选一（当前 Lv' + save.lv + '）</div>';
      } else if (!adv) {
        html += '<div class="adv-row">' + JY.CLASSES[save.cls].adv.map(function (a) {
          return '<button class="adv-card" data-adv="' + a.id + '"><b>' + a.name + '</b><span>' + a.desc + '</span></button>';
        }).join('') + '</div>';
      } else {
        html += '<div class="adv-cur"><b>' + adv.name + '</b><span>' + adv.desc + '</span>' +
          '<button id="jy-adv-reset">重置转职（' + E.advResetCost(save) + ' 金币）</button></div>';
      }
      var adv2 = E.advancement2(save);
      html += '<h4 style="margin-top:12px">二次转职（50 级解锁）</h4>';
      if (save.lv < 50) {
        html += '<div class="empty">达到 50 级后可二次转职（当前 Lv' + save.lv + '，等级上限 80）</div>';
      } else if (!adv2) {
        html += '<div class="adv-row">' + (JY.CLASSES[save.cls].adv2 || []).map(function (a) {
          return '<button class="adv-card" data-adv2="' + a.id + '"><b>' + a.name + '</b><span>' + a.desc + '</span></button>';
        }).join('') + '</div>';
      } else {
        html += '<div class="adv-cur"><b>' + adv2.name + '</b><span>' + adv2.desc + '</span><button id="jy-adv2-reset">重置二转（30珍珠）</button></div>';
      }
      var pts = E.talentPoints(save), spent = E.talentSpent(save);
      html += '<h4 style="margin-top:12px">天赋（可用 ' + (pts - spent) + ' / ' + pts + ' 点）' +
        (spent ? ' <button id="jy-talent-reset" class="mini">重置天赋</button>' : '') + '</h4><div class="talents">';
      JY.TALENTS.forEach(function (t) {
        var lv = save.talents[t.id] || 0;
        var pips = '';
        for (var i = 0; i < 5; i++) pips += '<i class="' + (i < lv ? 'on' : '') + '"></i>';
        html += '<button class="talent" data-talent="' + t.id + '"' +
          (lv >= 5 || pts - spent <= 0 ? ' disabled' : '') + '><b>' + t.name + '</b>' +
          '<span>' + t.desc + '</span><span class="pips">' + pips + '</span></button>';
      });
      html += '</div><div class="dex-tip">🌟 天赋精通 ' + (save.mastery||0) + ' 层（天赋全满后溢出点投入，每层攻/血/防+0.5% 技能+0.25%）' +
        (pts-spent>0 && spent>=40 ? ' <button id="jy-mastery">投入1点精通</button>' : '') + '</div>' +
        '<div class="dex-tip">☁️ 仙阶天赋：85级攻+5% / 90级血+5% / 95级暴击+3%暴伤+10% / 100级技能+15%（当前Lv'+save.lv+'）</div>';
      // 套装进度
      var counts = E.setCounts(save);
      var setHtml = counts.map(function (n, i) {
        if (!n) return '';
        var s = JY.SETS[i];
        return '<div class="setline"><b>' + s.name + ' ' + n + '/5</b>' +
          '<span class="' + (n >= 2 ? 'on' : '') + '">2件：' + s.desc2 + '</span>' +
          '<span class="' + (n >= 4 ? 'on' : '') + '">4件：' + s.desc4 + '</span></div>';
      }).join('');
      if (setHtml) html += '<h4 style="margin-top:12px">套装</h4>' + setHtml;
    el.innerHTML = html;

      Array.prototype.forEach.call(el.querySelectorAll('[data-adv]'), function (btn) {
        btn.addEventListener('click', function () {
          save.adv = btn.getAttribute('data-adv');
          var a = E.advancement(save);
          ctx.log('转职为「' + a.name + '」！');
          if (JY.Sound) JY.Sound.levelup();
          ctx.persist(); ctx.refresh();
        });
      });
      var reset = el.querySelector('#jy-adv-reset');
      if (reset) {
        var armed = false;
        reset.addEventListener('click', function () {
          var cost = E.advResetCost(save);
          if (!armed) { armed = true; reset.textContent = '再点确认花 ' + cost + ' 金币重置'; return; }
          if (save.gold < cost) { ctx.log('金币不足，重置转职需要 ' + cost); return; }
          save.gold -= cost; save.adv = null;
          ctx.log('已重置转职，请重新选择分支');
          ctx.persist(); ctx.refresh();
        });
      }
      Array.prototype.forEach.call(el.querySelectorAll('[data-adv2]'), function (btn) {
        btn.addEventListener('click', function () {
          save.adv2 = btn.getAttribute('data-adv2');
          var a = E.advancement2(save);
          ctx.log('二次转职为「' + a.name + '」！');
          if (JY.Sound) JY.Sound.levelup();
          ctx.persist(); ctx.refresh();
        });
      });
      Array.prototype.forEach.call(el.querySelectorAll('[data-talent]'), function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-talent');
          if ((save.talents[id] || 0) >= 5) return;
          if (E.talentPoints(save) - E.talentSpent(save) <= 0) return;
          save.talents[id] = (save.talents[id] || 0) + 1;
          ctx.persist(); ctx.refresh();
        });
      });
      var a2r = el.querySelector('#jy-adv2-reset');
      if (a2r) { var arm2=false; a2r.addEventListener('click', function(){ if(!arm2){arm2=true;a2r.textContent='再点确认花30珍珠重置二转';return;} if(save.pearls<30){ctx.log('珍珠不足30');return;} save.pearls-=30; save.adv2=null; ctx.log('已重置二转，请重选分支'); ctx.persist(); ctx.refresh(); }); }
      var mb2 = el.querySelector('#jy-mastery');
      if (mb2) mb2.addEventListener('click', function(){ save.mastery=(save.mastery||0)+1; ctx.log('精通+1层'); ctx.persist(); ctx.refresh(); });
      var tr = el.querySelector('#jy-talent-reset');
      if (tr) tr.addEventListener('click', function () {
        save.talents = {}; save.mastery = 0;
        ctx.log('天赋已重置（精通退还）');
        ctx.persist(); ctx.refresh();
      });
    },

    renderAchievements: function (el, ctx) {
      var save = ctx.save;
      var doneList = JY.ACHIEVEMENTS.filter(function (a) { return save.achievements[a.id]; });
      var todoList = JY.ACHIEVEMENTS.filter(function (a) { return !save.achievements[a.id]; });
      todoList.sort(function (x, y) {
        return E.achievementValue(save, y.metric) / y.need - E.achievementValue(save, x.metric) / x.need;
      });
      var tab = el._achTab || 'todo';
      var html = '<h4>成就（' + doneList.length + ' / ' + JY.ACHIEVEMENTS.length + '）</h4>' +
        '<div class="enh-row"><button data-achtab="todo" class="' + (tab === 'todo' ? 'primary' : '') + '">未达成 (' + todoList.length + ')</button>' +
        '<button data-achtab="done" class="' + (tab === 'done' ? 'primary' : '') + '">已达成 (' + doneList.length + ')</button></div><div class="achs">';
      (tab === 'todo' ? todoList : doneList).forEach(function (a) {
        var got = !!save.achievements[a.id];
        var val = Math.min(E.achievementValue(save, a.metric), a.need);
        html += '<div class="ach' + (got ? ' got' : '') + '"><b>' + (got ? '🏆 ' : '') + esc(a.name) + '</b>' +
          '<span>' + esc(a.desc) + '（' + val + '/' + a.need + '）</span>' +
          '<span class="reward">金币+' + a.gold + ' 强化石+' + a.stones + '</span></div>';
      });
      el.innerHTML = html + '</div>';
      Array.prototype.forEach.call(el.querySelectorAll('[data-achtab]'), function (b) {
        b.addEventListener('click', function () { el._achTab = b.getAttribute('data-achtab'); JY.Panels.renderAchievements(el, ctx); });
      });
    }
  };

  // 伙伴面板：选择/升级（珍珠+金币）
  JY.Panels.renderPet = function (el, ctx, spriteImg) {
    var save = ctx.save;
    var html = '<h4>🐾 伙伴（珍珠 ' + (save.pearls || 0) + ' · 伙伴碎片 ' + (save.petShards || 0) + '）</h4><div class="dex-tip">伙伴碎片来源：每日悬赏+2/个、Boss 50%掉1、黄金怪必掉1、龙宫通关+3、裂缝通关+2。满20级可升星提高等级上限。</div><div class="pets">';
    JY.PETS.forEach(function (pet) {
      var unlocked = E.petUnlocked(save, pet);
      var lv = Math.max(1, (save.pet.lv || {})[pet.id] || 1);
      var star = Math.max(1, (save.pet.star || {})[pet.id] || 1);
      var evolved = !!(save.pet.evolved||{})[pet.id]; var maxLv = evolved ? 100 : E.petMaxLv(star);
      var active = save.pet.id === pet.id;
      html += '<div class="pet' + (active ? ' active' : '') + (unlocked ? '' : ' locked') + '">' +
        (unlocked ? spriteImg(pet.sprite, 'pet-img') : '<span class="dex-q">?</span>') +
        '<b>' + (unlocked ? pet.name + ' · ' + pet.species : '???') + '</b>' +
        '<span>' + (unlocked ? '★'.repeat(star) + ' Lv' + lv + '/' + maxLv + (lv >= 10 ? ' ✨觉醒' : '') + ' ' + pet.desc + (lv >= 10 ? '（x1.5）' : lv >= 8 ? '（Lv10觉醒）' : '') : '到达第 ' + pet.unlockStage + ' 关解锁') + '</span>' +
        (unlocked ? '<span class="pet-btns">' +
          (active ? '<button disabled>出战中</button>' : '<button data-pet="' + pet.id + '">出战</button>') +
          (lv >= maxLv
            ? (star >= 5 && !evolved ? '<button data-petevo="' + pet.id + '">🌟超进化 150珍珠+60碎片（上限→100+专属技能）</button>' : star >= 5 && evolved && lv >= 100 ? '<button disabled>超进化满级</button>'
              : '<button data-petstar="' + pet.id + '">升' + (star + 1) + '星 ' + E.petStarCost(star).pearls + '珍珠+' + E.petStarCost(star).shards + '碎片（上限→' + E.petMaxLv(star + 1) + '）</button>')
            : '<button data-petup="' + pet.id + '">升级 ' + E.petUpgradeCost(lv).pearls + '珍珠+' + E.petUpgradeCost(lv).gold + '金币</button>') +
          '</span>' : '') + '</div>';
    });
    el.innerHTML = html + '</div><div class="dex-tip">伙伴每 2.8 秒自动攻击；满级可升星抬等级上限（1星20→5星60，每星被动/陪打+20%）；伙伴碎片来自龙宫/裂缝通关</div>';
    Array.prototype.forEach.call(el.querySelectorAll('[data-pet]'), function (btn) {
      btn.addEventListener('click', function () {
        save.pet.id = btn.getAttribute('data-pet');
        ctx.log('伙伴出战！'); ctx.persist(); ctx.refresh();
        if (ctx.onPetChange) ctx.onPetChange();
      });
    });
    Array.prototype.forEach.call(el.querySelectorAll('[data-petstar]'), function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-petstar');
        var star = Math.max(1, (save.pet.star || {})[id] || 1);
        var cost = E.petStarCost(star);
        if (save.pearls < cost.pearls || (save.petShards || 0) < cost.shards) {
          ctx.log('升星材料不足：需 ' + cost.pearls + ' 珍珠 + ' + cost.shards + ' 伙伴碎片'); return;
        }
        save.pearls -= cost.pearls; save.petShards -= cost.shards;
        if (!save.pet.star) save.pet.star = {};
        save.pet.star[id] = star + 1;
        ctx.log('⭐ 伙伴升到 ' + (star + 1) + ' 星！等级上限 ' + E.petMaxLv(star + 1));
        ctx.persist(); ctx.refresh();
        if (ctx.onPetChange) ctx.onPetChange();
      });
    });
    Array.prototype.forEach.call(el.querySelectorAll('[data-petevo]'), function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-petevo');
        if (save.pearls < 150 || (save.petShards || 0) < 60) { ctx.log('超进化材料不足：需150珍珠+60碎片'); return; }
        save.pearls -= 150; save.petShards -= 60;
        if (!save.pet.evolved) save.pet.evolved = {};
        save.pet.evolved[id] = true;
        ctx.log('🌟 伙伴超进化！等级上限100，解锁专属技能');
        ctx.persist(); ctx.refresh();
      });
    });
    Array.prototype.forEach.call(el.querySelectorAll('[data-petup]'), function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-petup');
        var lv = Math.max(1, (save.pet.lv || {})[id] || 1);
        var cost = E.petUpgradeCost(lv);
        if (save.pearls < cost.pearls || save.gold < cost.gold) {
          ctx.log('升级材料不足：需 ' + cost.pearls + ' 珍珠 + ' + cost.gold + ' 金币'); return;
        }
        save.pearls -= cost.pearls; save.gold -= cost.gold;
        save.pet.lv[id] = lv + 1;
        ctx.log('伙伴升到 Lv' + (lv + 1) + '！');
        ctx.persist(); ctx.refresh();
      });
    });
  };


  // 皮肤衣橱：8 套主题，霓裳碎片兑换
  JY.Panels.renderSkin = function (el, ctx, spriteImg) {
    var save = ctx.save;
    var owned = Object.keys(save.skins || {}).length;
    var html = '<h4>👗 鲸鱼娘时装衣橱（' + owned + '/8 · 霓裳碎片 ' + (save.silk || 0) + '）</h4><div class="pets">';
    JY.SKINS.forEach(function (skin) {
      var has = save.skins && save.skins[skin.id];
      var worn = save.skin === skin.id;
      var unlocked = E.skinUnlocked(save, skin);
      html += '<div class="pet' + (worn ? ' active' : '') + '">' +
        spriteImg('skin-' + skin.id + '-' + save.cls, 'pet-img') +
        '<b>' + skin.name + '</b><span>' + skin.desc + ' · ' + skin.modDesc + '</span>' +
        '<span class="pet-btns">' + (has
          ? (worn ? '<button data-skin-off="1">卸下</button>' : '<button data-skin="' + skin.id + '">穿戴</button>')
          : unlocked
            ? '<button data-skin-buy="' + skin.id + '">兑换 ' + skin.cost + ' 霓裳碎片</button>'
            : '<button disabled>🔒 ' + skin.cond + '</button>') + '</span></div>';
    });
    el.innerHTML = html + '</div><div class="dex-tip">每收集 1 套攻击/生命+1%；霓裳碎片来自龙宫通关+5、裂缝通关+4</div>';
    Array.prototype.forEach.call(el.querySelectorAll('[data-skin-buy]'), function (btn) {
      btn.addEventListener('click', function () {
        var skin = JY.SKINS.filter(function (k) { return k.id === btn.getAttribute('data-skin-buy'); })[0];
        if ((save.silk || 0) < skin.cost) { ctx.log('霓裳碎片不足：需 ' + skin.cost + '，现有 ' + (save.silk || 0)); return; }
        save.silk -= skin.cost;
        if (!save.skins) save.skins = {};
        save.skins[skin.id] = 1; save.skin = skin.id;
        ctx.log('👗 兑换并穿戴皮肤「' + skin.name + '」！收集加成攻击/生命+' + Object.keys(save.skins).length + '%');
        ctx.persist(); ctx.refresh();
        if (ctx.onPetChange) ctx.onPetChange();
      });
    });
    Array.prototype.forEach.call(el.querySelectorAll('[data-skin]'), function (btn) {
      btn.addEventListener('click', function () {
        save.skin = btn.getAttribute('data-skin');
        ctx.log('👗 换上皮肤！'); ctx.persist(); ctx.refresh();
        if (ctx.onPetChange) ctx.onPetChange();
      });
    });
    var off = el.querySelector('[data-skin-off]');
    if (off) off.addEventListener('click', function () {
      save.skin = null; ctx.persist(); ctx.refresh();
      if (ctx.onPetChange) ctx.onPetChange();
    });
  };

  // 每日悬赏面板
  JY.Panels.renderDaily = function (el, ctx) {
    var save = ctx.save;
    var today = ctx.today();
    var d = E.ensureDaily(save, today);
    var quests = E.dailyQuests(today, save);
    // 图鉴集齐后不再抽图鉴任务，换成清剿海怪
    if (Object.keys(save.dex || {}).length >= Object.keys(JY.SPECIES).length) {
      quests = quests.map(function (q) {
        return q.id === 'dex' ? JY.QUESTS[0] : q;
      });
    }
    var si = save.signin || { last: '', streak: 0 };
    var canSign = si.last !== today;
    var nextDay = canSign ? ((si.last === ctx.yesterday() ? si.streak : 0) % 7) + 1 : (si.streak % 7 || 7);
    var sr = JY.SIGNIN[nextDay - 1];
    var html = '<h4>📅 七日签到' + (si.streak ? '（连签 ' + si.streak + ' 天）' : '') + '</h4>' +
      '<div class="quest"><div class="grow"><b>第 ' + nextDay + ' 天奖励</b><span>珍珠+' + sr.pearls +
      ' 强化石+' + sr.stones + ' 金币+' + sr.gold + '</span></div>' +
      (canSign ? '<button data-signin="1">签到领取</button>' : '<button disabled>今日已签</button>') + '</div>' +
      '<h4>📜 每日悬赏</h4><div class="quests">';
    quests.forEach(function (q) {
      var prog = Math.min(q.need, d.prog[q.id] || 0);
      var claimed = d.claimed[q.id], done = prog >= q.need;
      html += '<div class="quest"><div class="grow"><b>' + q.name + '</b><span>' + q.desc +
        '（' + prog + '/' + q.need + '）奖励 珍珠+' + q.pearls + '</span></div>' +
        (claimed ? '<button disabled>已领取</button>'
          : '<button data-quest="' + q.id + '"' + (done ? '' : ' disabled') + '>领取</button>') + '</div>';
    });
    html += '</div><h4>📅 每周悬赏（周一刷新）</h4><div class="quests">';
    E.weeklyQuests(save).forEach(function(q){ var prog=Math.min(q.need, save.weekly.prog[q.id]||0); var claimed=save.weekly.claimed[q.id];
      html += '<div class="quest"><div class="grow"><b>'+q.name+'</b><span>'+q.desc+'（'+prog+'/'+q.need+'）奖励 珍珠+'+q.pearls+(q.tide?' 潮晶+'+q.tide:'')+(q.silk?' 霓裳+'+q.silk:'')+'</span></div>' +
      (claimed?'<button disabled>已领取</button>':'<button data-weekly="'+q.id+'"'+(prog>=q.need?'':' disabled')+'>领取</button>')+'</div>'; });
    el.innerHTML = html + '</div>';
    Array.prototype.forEach.call(el.querySelectorAll('[data-weekly]'), function(btn){ btn.addEventListener('click', function(){
      var q=null; JY.WEEKLY_QUESTS.forEach(function(x){ if(x.id===btn.getAttribute('data-weekly')) q=x; });
      if(!q||save.weekly.claimed[q.id]) return; save.weekly.claimed[q.id]=1; save.pearls+=q.pearls; save.tide=(save.tide||0)+(q.tide||0); save.silk=(save.silk||0)+(q.silk||0);
      ctx.log('周悬赏完成：珍珠+'+q.pearls); ctx.persist(); ctx.refresh(); }); });
    var signBtn = el.querySelector('[data-signin]');
    if (signBtn) signBtn.addEventListener('click', function () {
      var r = E.claimSignin(save, today, ctx.yesterday());
      if (r) ctx.log('签到第 ' + r.day + ' 天：珍珠+' + r.pearls + ' 强化石+' + r.stones + ' 金币+' + r.gold);
      ctx.persist(); ctx.refresh();
    });
    Array.prototype.forEach.call(el.querySelectorAll('[data-quest]'), function (btn) {
      btn.addEventListener('click', function () {
        var q = null;
        quests.forEach(function (x) { if (x.id === btn.getAttribute('data-quest')) q = x; });
        var r = q && E.claimDaily(save, q, today);
        if (r) save.petShards = (save.petShards||0) + 2; ctx.log('悬赏完成：珍珠+' + r.pearls + ' 金币+' + r.gold + ' 强化石+' + r.stones + ' 伙伴碎片+2');
        ctx.persist(); ctx.refresh();
      });
    });
  };

  // 龙宫副本面板
  JY.Panels.renderDungeon = function (el, ctx, spriteImg) {
    var save = ctx.save;
    var st = E.dungeonState(save, ctx.today());
    var unlocked = save.maxStage >= JY.DUNGEON.unlockStage;
    var html = '<h4>🐉 神魔岛·龙宫副本（今日剩余 ' + st.left + '/' + JY.DUNGEON.attemptsPerDay +
      ' 次 · 🎫挑战券 ' + (save.tickets || 0) + ' 张 · 已通关 ' + st.clears + ' 次）</h4><div class="pets">';
    JY.DUNGEON.waves.forEach(function (wave, i) {
      html += '<div class="pet">' + spriteImg(wave[wave.length - 1].sprite, 'pet-img') +
        '<b>第' + (i + 1) + '波</b><span>' + wave.map(function (b) {
          return b.name + JY.ROLE_NAMES[b.role];
        }).join(' · ') + '</span></div>';
    });
    html += '</div><div class="dex-tip">小队战：点怪切换集火顺序。肉盾在场队友减伤50%，奶妈每4秒回血，刺客绕后打宠物，脆皮输出伤害高——先打谁想清楚。战间回复30%，通关奖励珍珠+' +
      JY.DUNGEON.clearPearls + ' 强化石+' + JY.DUNGEON.clearStones + '，每只 Boss 必掉装备</div>' +
      (unlocked
        ? '<button class="primary" data-dungeon="1"' + (st.left > 0 || save.tickets > 0 ? '' : ' disabled') + '>' +
          (st.left > 0 ? '进入龙宫挑战' : '用挑战券进入（' + (save.tickets || 0) + ' 张）') + '</button>' +
          '<div class="dex-tip">挑战券：普通怪 1.5% 掉落，异次元数码怪兽 15% 掉落</div>'
        : '<div class="empty">到达第 ' + JY.DUNGEON.unlockStage + ' 关解锁（当前最高 ' + save.maxStage + ' 关）</div>');
    var needle = save.needle || { clues: [], done: false };
    html += '<div class="dex-tip">🔥 专武碎片 ' + (save.shards || 0) + '/10（龙宫通关20%掉专武/碎片+2，裂缝通关10%/碎片+1）' +
      (save.shards >= 10 ? ' <button data-exchange="1">兑换本职业专武</button>' : '') + '</div>' +
      '<div class="dex-tip">📜 定海神针线索 ' + needle.clues.length + '/3' +
      (needle.done ? '（已通关试炼，可再次试炼） <button data-trial="1">再次试炼</button>' : needle.clues.length >= 3
        ? ' 线索集齐！<button data-trial="1">参加定海神针试炼</button>'
        : '（深海奇遇：救小鲸/祭坛献祭/开沉船宝箱可得线索）') + '</div>';
      var orbN = JY.ORBS.filter(function (o) { return save.orbs && save.orbs[o.id]; }).length;
    html += '<div class="dex-tip">🔮 五行龙珠 ' + orbN + '/5 · 龙珠精华 ' + (save.essence || 0) + '：' +
      JY.ORBS.map(function (o) {
        var has = save.orbs && save.orbs[o.id];
        return '<span style="color:' + (has ? o.color : '#888') + '">' + (has ? '●' : '○') + o.name + '</span>' +
          (!has && (save.essence || 0) >= 3 ? ' <button data-orb="' + o.id + '">3精华兑换</button>' : '');
      }).join(' ') + '（屠对应神话龙30%掉落）</div>';
    if (save.ng && save.ng.unlocked) {
      html += '<div class="dex-tip">🐢 通天神龟存档点 · 当前' + (save.realm === 2 ? '二周目·瑶池仙宫' : '一周目·下界') +
        ' · 仙力 ' + (save.ng.xianli || 0) + '（下界反哺攻/命+' + Math.min(60, (save.ng.xianli || 0) * 0.1).toFixed(1) + '%） ' +
        (save.realm === 2 ? '<button data-realm="1">回下界</button>' : '<button data-realm="2">☁️ 上瑶池仙宫（二周目）</button>') +
        ' <button data-turtle="1">🐢 再挑战通天神龟（胜利珍珠+10）</button></div>';
    } else if (orbN >= 5) {
      html += '<div class="dex-tip">🐢 五行龙珠集齐！<button data-turtle="1">挑战通天神龟（开启二周目）</button></div>';
    }
    el.innerHTML = html;
    html += '<div class="dex-tip">👹 无尽魔域（100级解锁）：小队战冲层，最高 ' + (save.moyu ? save.moyu.best : 0) + ' 层 · 当前轮回：' + JY.LOOP_TIERS[E.loopTier(save)] + '（印记' + (save.loop ? save.loop.marks : 0) + '）</div>' +
      '<button class="primary" data-moyu="1"' + (save.lv >= 100 ? '' : ' disabled') + '>👹 进入魔域第' + (save.moyu ? save.moyu.layer : 1) + '层</button>' +
      '<button data-loop="1"' + (save.lv >= 100 && E.loopTier(save) < JY.LOOP_TIERS.length - 1 ? '' : ' disabled') + '>♻️ 开启轮回（' + (JY.LOOP_TIERS[E.loopTier(save) + 1] || '已满') + '，100级可用）</button>';
    el.innerHTML = html;
    var mb = el.querySelector('[data-moyu]'); if (mb) mb.addEventListener('click', function () { ctx.onEnterMoyu(); });
    var lb = el.querySelector('[data-loop]'); if (lb) lb.addEventListener('click', function () { if (lb._arm) ctx.onLoop(); else { lb._arm = 1; lb.textContent = '⚠️ 再点一次确认轮回（从1级重开）'; } });
    var btn = el.querySelector('[data-dungeon]');
    if (btn) btn.addEventListener('click', function () { if (ctx.onEnterDungeon) ctx.onEnterDungeon(); });
    var ex = el.querySelector('[data-exchange]');
    if (ex) ex.addEventListener('click', function () { if (ctx.onExchangeArtifact) ctx.onExchangeArtifact(); });
    Array.prototype.forEach.call(el.querySelectorAll('[data-orb]'), function (btn) {
      btn.addEventListener('click', function () { if (ctx.onExchangeOrb) ctx.onExchangeOrb(btn.getAttribute('data-orb')); });
    });
    var tu = el.querySelector('[data-turtle]');
    if (tu) tu.addEventListener('click', function () { if (ctx.onEnterTurtle) ctx.onEnterTurtle(); });
    var rm = el.querySelector('[data-realm]');
    if (rm) rm.addEventListener('click', function () { if (ctx.onSwitchRealm) ctx.onSwitchRealm(Number(rm.getAttribute('data-realm'))); });
    var tr = el.querySelector('[data-trial]');
    if (tr) tr.addEventListener('click', function () { if (ctx.onEnterTrial) ctx.onEnterTrial(); });
  };

  // 海洋生物图鉴：48 种，打过解锁，点开看科普；未解锁显示剪影
  JY.Panels.renderDex = function (el, ctx, spriteImg) {
    var save = ctx.save;
    var keys = Object.keys(JY.SPECIES);
    var got = keys.filter(function (k) { return save.dex && save.dex[k]; }).length;
    var html = '<h4>📖 海洋生物图鉴（' + got + ' / ' + keys.length + '）</h4>' +
      '<div class="dex-tip" id="jy-dex-tip">打死怪物点亮图鉴，每种永久攻击/生命+0.25%（当前 +' +
      (got * 0.25) + '%，集齐 +12%）。点已点亮生物看科普</div><div class="dex">';
    keys.forEach(function (k) {
      var seen = save.dex && save.dex[k];
      html += seen
        ? '<button class="dex-cell" data-dex="' + k + '">' + spriteImg(k, 'dex-img') +
          '<span>' + JY.SPECIES[k][0] + '</span><i>×' + save.dex[k] + '</i></button>'
        : '<button class="dex-cell locked" data-dex="' + k + '"><span class="dex-q">?</span><span>???</span></button>';
    });
    var keys2 = Object.keys(JY.DIGI_SPECIES);
    var got2 = keys2.filter(function (k) { return save.dex2 && save.dex2[k]; }).length;
    html += '</div><h4 style="margin-top:12px">🌌 异次元数码图鉴（' + got2 + ' / ' + keys2.length + '）</h4>' +
      '<div class="dex-tip">战斗中随机出现空间裂缝，进入秘境打死数码怪兽点亮，每种技能伤害+0.5%</div><div class="dex">';
    keys2.forEach(function (k) {
      var seen = save.dex2 && save.dex2[k];
      html += seen
        ? '<button class="dex-cell" data-dex2="' + k + '">' + spriteImg(k, 'dex-img') +
          '<span>' + JY.DIGI_SPECIES[k][0] + '</span><i>×' + save.dex2[k] + '</i></button>'
        : '<button class="dex-cell locked" data-dex2="' + k + '"><span class="dex-q">?</span><span>???</span></button>';
    });
    var keys3 = Object.keys(JY.DRAGON_SPECIES);
    var got3 = keys3.filter(function (k) { return save.dex3 && save.dex3[k]; }).length;
    html += '</div><h4 style="margin-top:12px">🐉 神话龙图鉴（' + got3 + ' / ' + keys3.length + '）</h4>' +
      '<div class="dex-tip">无尽深渊稀有 Boss 与龙宫龙王轮换，打死点亮，每种暴伤+2%</div><div class="dex">';
    keys3.forEach(function (k) {
      var seen = save.dex3 && save.dex3[k];
      html += seen
        ? '<button class="dex-cell" data-dex3="' + k + '">' + spriteImg(k, 'dex-img') +
          '<span>' + JY.DRAGON_SPECIES[k][0] + '</span><i>×' + save.dex3[k] + '</i></button>'
        : '<button class="dex-cell locked" data-dex3="' + k + '"><span class="dex-q">?</span><span>???</span></button>';
    });
    var got4 = JY.GUIXU.filter(function(g){ return save.dex4 && save.dex4[g.name]; }).length;
    html += '</div><h4 style="margin-top:12px">🌊 归墟异兽图鉴（' + got4 + ' / 8）· 潮晶 ' + (save.tide||0) + '</h4>' +
      '<div class="dex-tip">深渊/魔域/龙宫击杀归墟异兽点亮，每种攻速+0.75%集齐+6%，掉潮晶换神器</div><div class="dex">';
    JY.GUIXU.forEach(function(g){ var seen=save.dex4&&save.dex4[g.name];
      html += seen ? '<button class="dex-cell">'+spriteImg(g.sprite,'dex-img')+'<span>'+g.name+'</span><i>×'+save.dex4[g.name]+'</i></button>'
        : '<button class="dex-cell locked"><span class="dex-q">?</span><span>???</span></button>'; });
    html += '</div><h4 style="margin-top:12px">🔱 非武器神器（潮晶兑换，2件共鸣攻命+5%，4件技能+10%暴伤+20%）</h4>';
    JY.GEAR_ARTIFACTS.forEach(function(a){ var has=(save.gearArtifacts||{})[a.id];
      html += '<div class="quest"><div class="grow"><b>'+a.name+'</b><span>'+a.desc+'</span></div>' +
      (has?'<button disabled>已拥有</button>':'<button data-gearart="'+a.id+'">潮晶'+a.cost+'兑换</button>')+'</div>'; });
    el.innerHTML = html + '</div>';
    Array.prototype.forEach.call(el.querySelectorAll('[data-gearart]'), function(btn){ btn.addEventListener('click', function(){
      var a=null; JY.GEAR_ARTIFACTS.forEach(function(x){ if(x.id===btn.getAttribute('data-gearart')) a=x; });
      if(!a||(save.tide||0)<a.cost){ ctx.log('潮晶不足'); return; } save.tide-=a.cost; save.gearArtifacts[a.id]=1;
      ctx.log('🔱 获得神器 '+a.name); ctx.persist(); ctx.refresh(); }); });
    Array.prototype.forEach.call(el.querySelectorAll('[data-dex3]'), function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-dex3');
        var tip = el.querySelector('#jy-dex-tip');
        if (save.dex3 && save.dex3[k]) tip.textContent = '「' + JY.DRAGON_SPECIES[k][0] + '」' + JY.DRAGON_SPECIES[k][1];
        else tip.textContent = '？？？神话龙——去无尽深渊或龙宫龙王轮换里打死它点亮';
      });
    });
    Array.prototype.forEach.call(el.querySelectorAll('[data-dex2]'), function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-dex2');
        var tip = el.querySelector('#jy-dex-tip');
        if (save.dex2 && save.dex2[k]) tip.textContent = '「' + JY.DIGI_SPECIES[k][0] + '」' + JY.DIGI_SPECIES[k][1];
        else tip.textContent = '？？？异次元数码怪兽——等空间裂缝出现时进去打死它点亮';
      });
    });
    Array.prototype.forEach.call(el.querySelectorAll('[data-dex]'), function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-dex');
        var tip = el.querySelector('#jy-dex-tip');
        if (save.dex && save.dex[k]) tip.textContent = '「' + JY.SPECIES[k][0] + '」' + JY.SPECIES[k][1];
        else tip.textContent = '？？？打死它才能点亮图鉴——去更深的海域找找吧（无尽深渊与龙宫有全部 56 种）';
      });
    });
  };

  // 剧情/离线弹窗队列：打开时战斗暂停（ui tick 查 isModalOpen）
  var modalQueue = [], modalOpen = false, modalEl = null;
  function pumpModal() {
    if (modalOpen || !modalQueue.length || !modalEl) return;
    modalOpen = true;
    var m = modalQueue.shift();
    var btns = m.choices
      ? m.choices.map(function (c, i) {
          return '<button class="' + (i === 0 ? 'primary' : '') + '" data-choice="' + i + '"' +
            (c.disabled ? ' disabled' : '') + '>' + c.text + '</button>';
        }).join('')
      : '<button class="primary" id="jy-modal-btn">' + m.btnText + '</button>';
    modalEl.innerHTML = '<div class="modal-mask"><div class="modal"><h3>' + m.title + '</h3>' +
      m.lines.map(function (s) { return '<p>' + s + '</p>'; }).join('') + btns + '</div></div>';
    function close(cb) {
      modalEl.innerHTML = ''; modalOpen = false;
      if (cb) cb();
      pumpModal();
    }
    if (m.choices) {
      Array.prototype.forEach.call(modalEl.querySelectorAll('[data-choice]'), function (btn) {
        btn.addEventListener('click', function () {
          var c = m.choices[parseInt(btn.getAttribute('data-choice'), 10)];
          close(c.onPick);
        });
      });
    } else {
      document.getElementById('jy-modal-btn').addEventListener('click', function () { close(m.onClose); });
    }
  }
  JY.Panels.initModal = function (el) { modalEl = el; pumpModal(); };
  JY.Panels.isModalOpen = function () { return modalOpen; };
  JY.Panels.queueModal = function (title, lines, btnText, onClose) {
    modalQueue.push({ title: title, lines: lines, btnText: btnText || '继续', onClose: onClose });
    pumpModal();
  };
  // 选择弹窗（深海奇遇）：choices = [{ text, disabled, onPick }]
  JY.Panels.queueChoice = function (title, lines, choices) {
    modalQueue.push({ title: title, lines: lines, choices: choices });
    pumpModal();
  };

  // 战斗特效：飘字/前冲/受击闪烁
  JY.Panels.floater = function (arena, side, text, cls) {
    if (!arena || arena.querySelectorAll('.floater').length > 14) return;
    var f = document.createElement('span');
    f.className = 'floater ' + (cls || '');
    f.textContent = text;
    f.style.left = (side === 'mon' ? 62 + Math.random() * 16 : 12 + Math.random() * 16) + '%';
    f.style.top = (34 + Math.random() * 18) + '%';
    arena.appendChild(f);
    setTimeout(function () { f.remove(); }, 900);
  };
  JY.Panels.lunge = function (node, dir) {
    if (!node) return;
    node.classList.add(dir);
    setTimeout(function () { node.classList.remove('lunge-r', 'lunge-l'); }, 170);
  };
  JY.Panels.hurtFlash = function (node) {
    if (!node) return;
    node.classList.add('hurt');
    setTimeout(function () { node.classList.remove('hurt'); }, 160);
  };
})(typeof window !== 'undefined' ? window : globalThis);
