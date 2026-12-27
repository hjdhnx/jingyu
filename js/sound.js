// 鲸语 — WebAudio 合成音效，零音频素材。可开关，移动端震动反馈。
(function (g) {
  'use strict';
  var JY = g.JY = g.JY || {};
  var ctx = null, enabled = true, lastHit = 0;

  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    var AC = g.AudioContext || g.webkitAudioContext;
    if (!AC) return false;
    try { ctx = new AC(); } catch (e) { return false; }
    return true;
  }
  function tone(freq, dur, type, vol, delay, slideTo) {
    if (!enabled || !ensure()) return;
    var t = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type || 'square';
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    gain.gain.setValueAtTime(vol || 0.05, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  }
  function vibrate(ms) {
    if (enabled && g.navigator && g.navigator.vibrate) {
      try { g.navigator.vibrate(ms); } catch (e) {}
    }
  }

  JY.Sound = {
    setEnabled: function (on) { enabled = !!on; },
    unlock: function () { if (enabled) ensure(); },
    hit: function () {
      var now = Date.now();
      if (now - lastHit < 90) return; // 普攻太密，节流
      lastHit = now;
      tone(180 + Math.random() * 90, 0.07, 'square', 0.025, 0, 90);
    },
    crit: function () { tone(880, 0.14, 'sawtooth', 0.05, 0, 1320); vibrate(18); },
    hurt: function () { tone(140, 0.12, 'triangle', 0.045, 0, 70); },
    skill: function () { tone(520, 0.18, 'sine', 0.055, 0, 980); },
    ult: function () {
      tone(392, 0.35, 'sawtooth', 0.06, 0, 784);
      tone(587, 0.35, 'sine', 0.05, 0.08, 1175);
      vibrate(40);
    },
    loot: function (rarity) {
      var base = 660 + (rarity || 0) * 110;
      tone(base, 0.12, 'sine', 0.055);
      tone(base * 1.335, 0.16, 'sine', 0.055, 0.09);
      if (rarity >= 3) { tone(base * 2, 0.25, 'sine', 0.06, 0.18); vibrate(30); }
    },
    levelup: function () {
      [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.16, 'triangle', 0.06, i * 0.09); });
      vibrate(35);
    },
    enhanceOk: function () { tone(740, 0.12, 'sine', 0.055); tone(1108, 0.2, 'sine', 0.055, 0.09); },
    enhanceFail: function () { tone(220, 0.22, 'triangle', 0.05, 0, 140); },
    death: function () { tone(330, 0.5, 'triangle', 0.06, 0, 82); vibrate(70); },
    achievement: function () {
      [784, 988, 1319].forEach(function (f, i) { tone(f, 0.18, 'sine', 0.055, i * 0.1); });
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
