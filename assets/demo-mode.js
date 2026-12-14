/* ==========================================================================
   출고 현황 보드 · 공개 데모 — 데모 모드
   --------------------------------------------------------------------------
   data/snapshot.js 의 샘플 데이터는 만들어진 날(anchor)을 기준으로 날짜가 박혀 있습니다.
   이 파일이 (오늘 − anchor) 만큼 모든 날짜를 같은 일수만큼 옮겨서,
   데모를 언제 열어도 "지연 · 임박 · 이번 달 · 완료"가 살아 있게 보이도록 합니다.
   값 자체는 바꾸지 않고 날짜만 이동합니다. 데이터는 여전히 100% 가상입니다.
   ========================================================================== */
(function () {
  'use strict';

  var snap = window.SHIPMENT_SNAPSHOT;
  if (!snap) return;

  var DAY = 86400000;
  var FIELDS = ['received', 'order', 'due', 'firstDue', 'shipped', 'base'];

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function toYmd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseYmd(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || ''));
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }

  var now = new Date();
  var today = toYmd(now);
  var anchor = snap.anchor || String(snap.generatedAt || '').slice(0, 10);
  var anchorDate = parseYmd(anchor);

  var offset = 0;
  if (anchorDate) {
    offset = Math.round((parseYmd(today) - anchorDate) / DAY);
  }

  function shift(ymd) {
    var d = parseYmd(ymd);
    if (!d) return ymd;
    d.setDate(d.getDate() + offset);
    return toYmd(d);
  }

  if (offset !== 0) {
    ['tr', 'smus'].forEach(function (key) {
      (snap[key] || []).forEach(function (it) {
        FIELDS.forEach(function (f) {
          if (it[f]) it[f] = shift(it[f]);
        });
      });
    });
    if (snap.windowStart) snap.windowStart = shift(snap.windowStart);
  }

  snap.generatedAt = today + ' ' + pad(now.getHours()) + ':' + pad(now.getMinutes());
  snap.anchorToday = today;

  window.SHIPMENT_DEMO = {
    mode: 'demo',
    anchor: anchor,
    today: today,
    offsetDays: offset
  };
})();
