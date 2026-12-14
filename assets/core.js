/* ==========================================================================
   출고 현황 보드 · 공개 데모 — 핵심 로직 (DOM 없음, 순수 함수)
   ========================================================================== */
(function (global) {
  'use strict';

  var DONE = '출고완료';
  var CANCEL = '수주취소';
  var DAY = 86400000;

  /* ---------- 날짜 ---------- */
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function toYmd(d) {
    if (!d) return '';
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function parseYmd(s) {
    if (!s) return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s));
    if (!m) return null;
    return new Date(+m[1], +m[2] - 1, +m[3]);
  }

  function todayYmd(now) { return toYmd(now || new Date()); }

  function diffDays(a, b) {
    if (!a || !b) return null;
    var da = parseYmd(a), db = parseYmd(b);
    if (!da || !db) return null;
    return Math.round((da - db) / DAY);
  }

  function addDays(ymd, n) {
    var d = parseYmd(ymd);
    if (!d) return '';
    d.setDate(d.getDate() + n);
    return toYmd(d);
  }

  function monthStart(ymd) {
    var d = parseYmd(ymd);
    if (!d) return '';
    return toYmd(new Date(d.getFullYear(), d.getMonth(), 1));
  }

  function monthEnd(ymd) {
    var d = parseYmd(ymd);
    if (!d) return '';
    return toYmd(new Date(d.getFullYear(), d.getMonth() + 1, 0));
  }

  function addMonths(ymd, n) {
    var d = parseYmd(ymd);
    if (!d) return '';
    return toYmd(new Date(d.getFullYear(), d.getMonth() + n, 1));
  }

  /* 월요일 시작 주 */
  function weekStart(ymd) {
    var d = parseYmd(ymd);
    if (!d) return '';
    var dow = d.getDay();            // 0=일
    var back = (dow + 6) % 7;        // 월요일까지 되돌릴 일수
    d.setDate(d.getDate() - back);
    return toYmd(d);
  }

  function weekLabel(startYmd) {
    var s = parseYmd(startYmd);
    if (!s) return '';
    var e = new Date(s.getTime() + 6 * DAY);
    return (s.getMonth() + 1) + '/' + s.getDate() + '~' + (e.getMonth() + 1) + '/' + e.getDate();
  }

  function monthLabel(ym) {
    if (!ym) return '';
    var p = ym.split('-');
    return p[0].slice(2) + '.' + p[1];
  }

  function isWeekend(ymd) {
    var d = parseYmd(ymd);
    if (!d) return false;
    var w = d.getDay();
    return w === 0 || w === 6;
  }

  /* ---------- 상태 ---------- */
  function statusOf(it) { return (it.status || '').trim(); }
  function isDone(it) { return statusOf(it) === DONE || !!it.shipped; }
  function isCancel(it) { return statusOf(it) === CANCEL; }
  function isOpen(it) { return !isDone(it) && !isCancel(it) && !it.stop; }
  function isHold(it) { return statusOf(it) === '홀딩' || statusOf(it) === '미확정수주'; }

  function statusTone(status) {
    if (status === DONE) return 'done';
    if (status === CANCEL || status === '반품') return 'muted';
    if (status === '생산완료' || status === '수출포장완료') return 'ready';
    if (status === '생산 중' || status === '시운전') return 'run';
    if (status === '시작 전' || status === '신규') return 'wait';
    if (status === '홀딩' || status === '미확정수주') return 'hold';
    return 'wait';
  }

  /* ---------- 파생 값 ---------- */
  function decorate(items, today) {
    var t = today || todayYmd();
    return items.map(function (it) {
      var o = {};
      for (var k in it) if (Object.prototype.hasOwnProperty.call(it, k)) o[k] = it[k];
      o.qty = (typeof it.qty === 'number' && isFinite(it.qty)) ? it.qty : 0;
      o.due = it.due || '';
      o.shipped = it.shipped || '';
      o.status = statusOf(it);
      o.open = isOpen(it);
      o.done = isDone(it);
      o.cancel = isCancel(it);
      o.dday = o.due && o.open ? diffDays(o.due, t) : null;
      o.dueYm = o.due ? o.due.slice(0, 7) : '';
      o.shipYm = o.shipped ? o.shipped.slice(0, 7) : '';
      o.week = o.due ? weekStart(o.due) : '';
      o.bucket = bucketOf(o, t);
      o.search = [it.no, it.pr, it.cust, it.model, it.sales, it.office, it.oversea, it.note, it.optionDetail, it.grp]
        .filter(Boolean).join(' ').toLowerCase();
      return o;
    });
  }

  function bucketOf(it, today) {
    var t = today || todayYmd();
    if (it.cancel) return 'cancel';
    if (it.stop) return 'hold';
    if (it.done) return 'done';
    if (!it.due) return 'nodate';
    var d = diffDays(it.due, t);
    if (d < 0) return 'late';
    if (d <= 7) return 'soon';
    if (it.due.slice(0, 7) === t.slice(0, 7)) return 'month';
    if (it.due.slice(0, 7) === addMonths(t, 1).slice(0, 7)) return 'next';
    return 'later';
  }

  var BUCKET_LABEL = {
    open: '진행중', late: '지연', soon: '임박 D-7', month: '이번 달', next: '다음 달',
    week: '이번 주', done: '출고완료', nodate: '일정 미정', cancel: '취소·보류', hold: '보류',
    later: '이후', all: '전체'
  };

  /* ---------- KPI ---------- */
  function sumQty(list) {
    return list.reduce(function (s, x) { return s + (x.qty || 0); }, 0);
  }

  function kpis(items, today) {
    var t = today || todayYmd();
    var ym = t.slice(0, 7);
    var open = [], late = [], soon = [], thisWeek = [], monthPlan = [], monthDone = [], todayDone = [], noDate = [], hold = [];
    items.forEach(function (it) {
      if (it.open) {
        open.push(it);
        if (!it.due) noDate.push(it);
        else {
          var d = diffDays(it.due, t);
          if (d < 0) late.push(it);
          else if (d <= 7) soon.push(it);
          if (it.week === weekStart(t)) thisWeek.push(it);
        }
      }
      if (it.status === '홀딩' || it.stop) hold.push(it);
      if (!it.cancel && it.due && it.due.slice(0, 7) === ym) monthPlan.push(it);
      if (it.shipped && it.shipYm === ym) monthDone.push(it);
      if (it.shipped === t) todayDone.push(it);
    });
    monthPlan = monthPlan.filter(function (x) { return !x.cancel; });
    var planQty = sumQty(monthPlan);
    var doneQty = sumQty(monthDone);
    var rate = planQty ? Math.min(100, Math.round(doneQty / planQty * 100)) : (monthDone.length ? 100 : 0);
    return {
      today: t,
      open: { n: open.length, qty: sumQty(open) },
      late: { n: late.length, qty: sumQty(late) },
      soon: { n: soon.length, qty: sumQty(soon) },
      thisWeek: { n: thisWeek.length, qty: sumQty(thisWeek) },
      noDate: { n: noDate.length, qty: sumQty(noDate) },
      hold: { n: hold.length, qty: sumQty(hold) },
      monthPlan: { n: monthPlan.length, qty: planQty },
      monthDone: { n: monthDone.length, qty: doneQty, rate: rate },
      todayDone: { n: todayDone.length, qty: sumQty(todayDone) }
    };
  }

  /* ---------- 월별 실적 ---------- */
  function monthly(items, today, months) {
    var t = today || todayYmd();
    var count = months || 6;
    var cur = monthStart(t);
    var out = [];
    for (var i = count - 1; i >= 0; i--) {
      var ym = addMonths(cur, -i).slice(0, 7);
      out.push({ ym: ym, label: monthLabel(ym), planned: 0, planN: 0, shipped: 0, shipN: 0, open: 0 });
    }
    var index = {};
    out.forEach(function (r) { index[r.ym] = r; });
    items.forEach(function (it) {
      var p = it.due ? index[it.due.slice(0, 7)] : null;
      if (p && !it.cancel) { p.planned += it.qty; p.planN += 1; if (it.open) p.open += it.qty; }
      var s = it.shipped ? index[it.shipped.slice(0, 7)] : null;
      if (s) { s.shipped += it.qty; s.shipN += 1; }
    });
    return out;
  }

  /* ---------- 그룹 집계 ---------- */
  function byOffice(items, today) {
    var t = today || todayYmd();
    var map = {};
    items.forEach(function (it) {
      if (!it.open) return;
      var k = it.office || '미지정';
      var row = map[k] || (map[k] = { key: k, n: 0, qty: 0, late: 0, soon: 0, week: 0 });
      row.n += 1; row.qty += it.qty;
      if (it.bucket === 'late') row.late += 1;
      if (it.bucket === 'soon') row.soon += 1;
      if (it.week === weekStart(t)) row.week += 1;
    });
    return Object.keys(map).map(function (k) { return map[k]; })
      .sort(function (a, b) { return b.n - a.n || a.key.localeCompare(b.key); });
  }

  function byStatus(items) {
    var map = {};
    items.forEach(function (it) {
      var k = it.cancel ? CANCEL : it.status || '미지정';
      map[k] = (map[k] || 0) + 1;
    });
    return Object.keys(map).map(function (k) { return { key: k, n: map[k], tone: statusTone(k) }; })
      .sort(function (a, b) { return b.n - a.n; });
  }

  function byGroup(items) {
    var map = {};
    items.forEach(function (it) {
      if (!it.open) return;
      var k = it.grp || '미지정';
      map[k] = (map[k] || 0) + 1;
    });
    return Object.keys(map).map(function (k) { return { key: k, n: map[k] }; })
      .sort(function (a, b) { return b.n - a.n; });
  }

  /* ---------- 주간 일정 ---------- */
  function weeks(items, today, count) {
    var t = today || todayYmd();
    var start = weekStart(t);
    var out = [];
    for (var i = 0; i < (count || 4); i++) {
      var ws = addDays(start, i * 7);
      out.push({
        start: ws, label: weekLabel(ws), n: 0, qty: 0,
        offices: {}, items: [], lateInWeek: 0, isThis: i === 0
      });
    }
    var index = {};
    out.forEach(function (r) { index[r.start] = r; });
    items.forEach(function (it) {
      if (!it.due || it.cancel || it.stop) return;
      var row = index[it.week];
      if (!row) return;
      row.n += 1; row.qty += it.qty;
      row.items.push(it);
      var k = it.office || '미지정';
      row.offices[k] = (row.offices[k] || 0) + 1;
    });
    return out;
  }

  /* ---------- 필터·정렬 ---------- */
  function matchBucket(it, bucket, today) {
    var t = today || todayYmd();
    switch (bucket) {
      case 'open': return it.open;
      case 'late': return it.open && it.bucket === 'late';
      case 'soon': return it.open && it.bucket === 'soon';
      case 'month': return it.open && it.due && it.due.slice(0, 7) === t.slice(0, 7);
      case 'next': return it.open && it.due && it.due.slice(0, 7) === addMonths(t, 1).slice(0, 7);
      case 'week': return it.open && it.week === weekStart(t);
      case 'done': return it.done;
      case 'nodate': return it.open && !it.due;
      case 'cancel': return it.cancel;
      case 'hold': return !!it.stop || it.status === '홀딩';
      case 'all':
      default: return true;
    }
  }

  function filter(items, f, today) {
    var q = (f.q || '').trim().toLowerCase();
    var terms = q ? q.split(/\s+/) : [];
    return items.filter(function (it) {
      if (!matchBucket(it, f.bucket || 'open', today)) return false;
      if (f.office && it.office !== f.office) return false;
      if (f.sales && it.sales !== f.sales) return false;
      if (f.grp && it.grp !== f.grp) return false;
      if (f.status && it.status !== f.status) return false;
      if (f.from && (!it.due || it.due < f.from)) return false;
      if (f.to && (!it.due || it.due > f.to)) return false;
      for (var i = 0; i < terms.length; i++) {
        if (it.search.indexOf(terms[i]) === -1) return false;
      }
      return true;
    });
  }

  var SORT_KEYS = ['due', 'no', 'cust', 'model', 'qty', 'office', 'sales', 'status', 'shipped', 'dday'];

  function sort(items, key, dir) {
    var k = SORT_KEYS.indexOf(key) >= 0 ? key : 'due';
    var sign = dir === 'desc' ? -1 : 1;
    return items.slice().sort(function (a, b) {
      var av = a[k], bv = b[k];
      if (k === 'dday') {
        av = av === null ? 99999 : av;
        bv = bv === null ? 99999 : bv;
      }
      if (typeof av === 'number' || typeof bv === 'number') {
        var an = typeof av === 'number' ? av : -1;
        var bn = typeof bv === 'number' ? bv : -1;
        return (an - bn) * sign;
      }
      av = av || ''; bv = bv || '';
      if (!av !== !bv) return av ? -1 : 1;   // 빈 값은 항상 뒤로
      return String(av).localeCompare(String(bv), 'ko') * sign;
    });
  }

  function unique(items, key) {
    var seen = {}, out = [];
    items.forEach(function (it) {
      var v = it[key];
      if (v && !seen[v]) { seen[v] = 1; out.push(v); }
    });
    return out.sort(function (a, b) { return a.localeCompare(b, 'ko'); });
  }

  /* ---------- 표시 도우미 ---------- */
  function ddayText(it) {
    if (it.done) return it.shipped ? '출고 ' + it.shipped.slice(5).replace('-', '/') : DONE;
    if (it.cancel) return '취소';
    if (!it.due) return '일정 미정';
    var d = it.dday;
    if (d === null || d === undefined) return '-';
    if (d < 0) return 'D+' + (-d);
    if (d === 0) return 'D-DAY';
    return 'D-' + d;
  }

  function modelShort(it) {
    var m = it.model || '';
    return m.replace(/\s*-\s*/g, '-');
  }

  global.Core = {
    DONE: DONE, CANCEL: CANCEL, BUCKET_LABEL: BUCKET_LABEL,
    toYmd: toYmd, parseYmd: parseYmd, todayYmd: todayYmd, diffDays: diffDays, addDays: addDays,
    monthStart: monthStart, monthEnd: monthEnd, addMonths: addMonths,
    weekStart: weekStart, weekLabel: weekLabel, monthLabel: monthLabel, isWeekend: isWeekend,
    statusOf: statusOf, isDone: isDone, isOpen: isOpen, isCancel: isCancel, isHold: isHold,
    statusTone: statusTone, decorate: decorate, bucketOf: bucketOf,
    kpis: kpis, monthly: monthly, byOffice: byOffice, byStatus: byStatus, byGroup: byGroup,
    weeks: weeks, filter: filter, sort: sort, unique: unique, sumQty: sumQty,
    ddayText: ddayText, modelShort: modelShort
  };
})(typeof window !== 'undefined' ? window : globalThis);
