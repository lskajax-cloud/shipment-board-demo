/* ==========================================================================
   출고 현황 보드 · 공개 데모 — 화면
   (데이터는 data/snapshot.js 의 가상 샘플입니다)
   ========================================================================== */
(function () {
  'use strict';

  var Core = window.Core;
  var DataIO = window.DataIO;

  /* ---------------------------------------------------------------- 아이콘 */
  var I = {
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M1 4h11v11H1z"/><path d="M12 8h5l4 4v3h-9z"/><circle cx="5.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m21 8-9-5-9 5v8l9 5 9-5Z"/><path d="M3.3 7.5 12 12.5l8.7-5M12 22V12.5"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14 21 3"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    sheet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V2h12v7"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 17h12v5H6z"/></svg>',
    logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="12" rx="3"/><path d="M8 12h.01M16 12h.01M9 16h6M12 3v4"/></svg>'
  };

  /* ---------------------------------------------------------------- 상태 */
  var state = {
    team: 'TR',
    q: '',
    bucket: 'open',
    office: '',
    sales: '',
    grp: '',
    status: '',
    sortKey: 'due',
    sortDir: 'asc',
    limit: 150,
    mode: 'snapshot',
    allowWrite: false,
    live: false
  };

  var DATA = { tr: [], smus: [], meta: {} };
  var DEC = { TR: [], SMUS: [], ALL: [] };
  var openItemId = null;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function num(n) {
    return (typeof n === 'number' ? n : 0).toLocaleString('ko-KR');
  }

  function today() { return Core.todayYmd(); }

  function notionUrl(it) {
    // 데모에는 원본 시스템이 없으므로 상세 화면의 원본 링크를 만들지 않는다
    if (window.SHIPMENT_DEMO) return '';
    if (it.url) return it.url;
    if (it.id) return 'https://www.notion.so/' + String(it.id).replace(/-/g, '');
    return '';
  }

  /* ---------------------------------------------------------------- 테마 */
  function applyTheme(theme) {
    var t = theme;
    if (t === 'auto') {
      t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', t);
    var btn = $('#themeBtn');
    if (btn) {
      btn.innerHTML = t === 'dark' ? I.sun : I.moon;
      btn.setAttribute('title', t === 'dark' ? '라이트 모드로' : '다크 모드로');
    }
    state.theme = theme;
    try { localStorage.setItem('ship.theme', theme); } catch (e) { /* 무시 */ }
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem('ship.theme'); } catch (e) { /* 무시 */ }
    applyTheme(saved || 'light');
    $('#themeBtn').addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------------------------------------------------------------- 데이터 불러오기 */
  function decorateAll(rows, team) {
    return Core.decorate(rows.map(function (r) {
      var o = {};
      for (var k in r) if (Object.prototype.hasOwnProperty.call(r, k)) o[k] = r[k];
      o.t = o.t || team;
      return o;
    }), today());
  }

  function setData(snapshot, meta) {
    DATA.tr = (snapshot.tr || []);
    DATA.smus = (snapshot.smus || []);
    DATA.meta = meta || {};
    DATA.meta.generatedAt = snapshot.generatedAt || DATA.meta.generatedAt || '';
    DATA.meta.source = snapshot.source || DATA.meta.source || '';
    DEC.TR = decorateAll(DATA.tr, 'TR');
    DEC.SMUS = decorateAll(DATA.smus, 'SMUS');
    DEC.ALL = DEC.TR.concat(DEC.SMUS);
    $('#boot') && $('#boot').remove();
    renderAll();
  }

  function bootLocalSnapshot() {
    var snap = window.SHIPMENT_SNAPSHOT;
    if (!snap) return false;
    setData(snap, { mode: 'snapshot' });
    return true;
  }

  function loadData() {
    // 데모: 저장된 샘플 스냅샷만 사용한다 (서버·실시간 조회 없음)
    if (window.SHIPMENT_DEMO) { bootLocalSnapshot(); return; }
    var canFetch = location.protocol === 'http:' || location.protocol === 'https:';
    // 우리 로컬 실행판(app.py)이 띄운 화면인지 먼저 확인한다.
    // (GitHub Pages 처럼 정적 호스팅이면 api/config 가 없으므로 스냅샷만 쓴다)
    var isLocalServer = false;
    var probe = canFetch
      ? fetch('api/config', { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (cfg) { isLocalServer = !!(cfg && cfg.ok); })
        .catch(function () { isLocalServer = false; })
      : Promise.resolve();

    probe.then(function () {
      if (bootLocalSnapshot()) {
        if (isLocalServer) fetchLive(true);
        return;
      }
      if (!canFetch) {
        showFatal('데이터를 불러오지 못했습니다', 'index.html 과 같은 폴더에 data/snapshot.js 가 있어야 합니다.');
        return;
      }
      fetchLive(true).then(function (ok) { if (!ok) fetchSnapshotFile(); });
    });
  }

  function fetchSnapshotFile() {
    return fetch('data/snapshot.js', { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (txt) {
        var m = /window\.SHIPMENT_SNAPSHOT\s*=\s*([\s\S]*);?\s*$/.exec(txt);
        if (!m) throw new Error('형식 오류');
        setData(JSON.parse(m[1]), { mode: 'snapshot' });
        return true;
      })
      .catch(function () { return false; });
  }

  function fetchLive(force) {
    return fetch('api/data' + (force ? '?force=1' : ''), { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (res) {
        if (!res || !res.ok) throw new Error((res && res.message) || '실시간 조회 실패');
        state.mode = res.meta && res.meta.mode === 'live' ? 'live' : 'snapshot';
        state.allowWrite = !!(res.meta && res.meta.allowWrite);
        state.live = state.mode === 'live';
        setData(res.data, res.meta || {});
        if (state.live) {
          if (force) toast('최신 데이터를 불러왔습니다 (' + (res.meta.fetchedAt || '') + ')');
        } else if (res.meta && res.meta.note && force) {
          toast(res.meta.note, false);
        }
        return true;
      })
      .catch(function (err) {
        if (force) toast('실시간 조회에 실패해 저장된 스냅샷을 표시합니다 · ' + err.message, true);
        return false;
      });
  }

  /* ---------------------------------------------------------------- 전체 렌더 */
  function scopeItems() {
    return state.team === 'ALL' ? DEC.ALL : DEC[state.team];
  }

  function renderAll() {
    renderHeader();
    renderTabs();
    renderKpis();
    renderCharts();
    renderWeeks();
    renderFilterOptions();
    renderTable();
    renderFoot();
  }

  function renderFoot() {
    var note = document.getElementById('footNote');
    if (!note) return;
    var m = DATA.meta || {};
    note.innerHTML = '<span>데이터: <b>데모용 가상 샘플 50건</b> (TR 35 · SMUS 15)</span>' +
      '<span>·</span><span>기준 ' + esc(m.generatedAt || '-') + '</span>' +
      '<span>·</span><span>실제 회사·거래처·수주 정보가 아닙니다</span>' +
      '<span>·</span><span>단축키: <kbd>/</kbd> 검색 · <kbd>Esc</kbd> 닫기</span>';
  }

  function renderHeader() {
    var m = DATA.meta || {};
    var pill = $('#livePill');
    if (state.mode === 'live') {
      pill.className = 'live-pill';
      pill.innerHTML = '<i class="live-dot"></i>실시간 연동';
    } else if (window.SHIPMENT_DEMO) {
      pill.className = 'live-pill is-demo';
      pill.innerHTML = '<i class="live-dot" style="animation:none"></i>DEMO · ' + esc(m.generatedAt || '-') + ' 기준';
    } else {
      pill.className = 'live-pill is-stale';
      pill.innerHTML = '<i class="live-dot" style="animation:none"></i>스냅샷 · ' + esc(m.generatedAt || '-') + ' 기준';
    }
    $('#metaCount').innerHTML = 'TR <b>' + num(DATA.tr.length) + '</b> · SMUS <b>' + num(DATA.smus.length) + '</b>';
    $('#metaSource').innerHTML = esc(m.source || '샘플 데이터');
    $('#metaToday').innerHTML = '오늘 <b>' + today() + '</b>';
    var modeEl = $('#metaMode');
    if (modeEl) {
      modeEl.innerHTML = state.mode === 'live'
        ? '<span class="live-pill"><i class="live-dot"></i>실시간 연동</span>'
        : '기준 <b>' + esc(m.generatedAt || '-') + '</b> 스냅샷';
    }
    $('#refreshBtn').style.display = state.mode === 'live' ? '' : 'none';
  }

  function renderTabs() {
    var counts = { TR: 0, SMUS: 0, ALL: 0 };
    DEC.TR.forEach(function (x) { if (x.open) counts.TR++; });
    DEC.SMUS.forEach(function (x) { if (x.open) counts.SMUS++; });
    counts.ALL = counts.TR + counts.SMUS;
    $$('.tab').forEach(function (t) {
      var team = t.getAttribute('data-team');
      t.classList.toggle('active', state.team === team);
      var c = t.querySelector('.count');
      if (c) c.textContent = num(counts[team]);
    });
  }

  /* ---------------------------------------------------------------- KPI */
  function renderKpis() {
    var items = scopeItems();
    var k = Core.kpis(items, today());
    var cards = [
      {
        key: 'late', tone: 'danger', label: '지연 미출고', icon: I.alert,
        value: k.late.n, unit: '건',
        foot: '<b>' + num(k.late.qty) + '대</b> · 출고일이 지난 건',
        bucket: 'late'
      },
      {
        key: 'soon', tone: 'warn', label: '임박 (D-7)', icon: I.clock,
        value: k.soon.n, unit: '건',
        foot: '<b>' + num(k.soon.qty) + '대</b> · 7일 안에 출고',
        bucket: 'soon'
      },
      {
        key: 'open', tone: 'accent', label: '진행중 미출고', icon: I.truck,
        value: k.open.n, unit: '건',
        foot: '<b>' + num(k.open.qty) + '대</b> · 일정 미정 ' + k.noDate.n + '건',
        bucket: 'open'
      },
      {
        key: 'month', tone: 'info', label: '이번 달 계획', icon: I.calendar,
        value: k.monthPlan.n, unit: '건',
        foot: '<b>' + num(k.monthPlan.qty) + '대</b> · 이번 주 ' + k.thisWeek.n + '건',
        bucket: 'month'
      },
      {
        key: 'done', tone: 'ok', label: '이번 달 출고완료', icon: I.check,
        value: k.monthDone.n, unit: '건',
        foot: '<b>' + num(k.monthDone.qty) + '대</b> · 계획 대비 ' + k.monthDone.rate + '%',
        bucket: 'done',
        bar: k.monthDone.rate
      }
    ];
    $('#kpis').innerHTML = cards.map(function (c) {
      return '<button class="kpi tone-' + c.tone + '" data-bucket="' + c.bucket + '">' +
        '<div class="kpi-top"><span class="kpi-label">' + esc(c.label) + '</span>' +
        '<span class="kpi-icon">' + c.icon + '</span></div>' +
        '<div class="kpi-value">' + num(c.value) + '<small>' + c.unit + '</small></div>' +
        (c.bar !== undefined
          ? '<div class="kpi-bar"><i style="width:' + c.bar + '%"></i></div>'
          : '') +
        '<div class="kpi-foot">' + c.foot + '</div>' +
        '</button>';
    }).join('');
    $$('#kpis .kpi').forEach(function (el) {
      el.addEventListener('click', function () {
        state.bucket = el.getAttribute('data-bucket');
        state.limit = 150;
        renderAll();
        document.getElementById('board').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ---------------------------------------------------------------- 차트 */
  function renderCharts() {
    renderMonthlyChart();
    renderOfficeChart();
    renderStatusDonut();
  }

  function renderMonthlyChart() {
    var rows = Core.monthly(scopeItems(), today(), 6);
    var max = 1;
    rows.forEach(function (r) { max = Math.max(max, r.planned, r.shipped); });
    var W = 460, H = 210, pad = { l: 30, r: 10, t: 16, b: 26 };
    var cw = W - pad.l - pad.r, ch = H - pad.t - pad.b;
    var step = cw / rows.length;
    var barW = Math.min(20, step * 0.30);
    var parts = [];
    for (var g = 0; g <= 4; g++) {
      var y = pad.t + ch - (ch * g / 4);
      parts.push('<line x1="' + pad.l + '" y1="' + y + '" x2="' + (W - pad.r) + '" y2="' + y +
        '" stroke="var(--line)" stroke-width="1" stroke-dasharray="' + (g === 0 ? '0' : '3 4') + '"/>');
      parts.push('<text x="' + (pad.l - 6) + '" y="' + (y + 3.5) + '" text-anchor="end" font-size="9" fill="var(--muted-2)">' +
        Math.round(max * g / 4) + '</text>');
    }
    rows.forEach(function (r, i) {
      var cx = pad.l + step * (i + 0.5);
      var hp = ch * (r.planned / max), hs = ch * (r.shipped / max);
      var isCur = r.ym === today().slice(0, 7);
      parts.push('<rect x="' + (cx - barW - 2) + '" y="' + (pad.t + ch - hp) + '" width="' + barW + '" height="' + Math.max(hp, 1) +
        '" rx="3" fill="var(--surface-3)" stroke="var(--line-strong)" stroke-width="0.6"/>');
      parts.push('<rect x="' + (cx + 2) + '" y="' + (pad.t + ch - hs) + '" width="' + barW + '" height="' + Math.max(hs, 1) +
        '" rx="3" fill="var(--accent)" opacity="' + (isCur ? 1 : 0.82) + '"/>');
      if (r.shipped > 0) {
        parts.push('<text x="' + (cx + 2 + barW / 2) + '" y="' + (pad.t + ch - hs - 5) +
          '" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent)">' + r.shipped + '</text>');
      }
      parts.push('<text x="' + cx + '" y="' + (H - 8) + '" text-anchor="middle" font-size="10" fill="' +
        (isCur ? 'var(--accent)' : 'var(--muted)') + '" font-weight="' + (isCur ? '700' : '500') + '">' + r.label + '</text>');
    });
    $('#monthlyChart').innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="월별 출고 실적">' +
      parts.join('') + '</svg>';
    $('#monthlyLegend').innerHTML = '<span><i style="background:var(--surface-3);border:1px solid var(--line-strong)"></i>출고요청</span>' +
      '<span><i style="background:var(--accent)"></i>실제 출고</span>';
  }

  function renderOfficeChart() {
    var rows = Core.byOffice(scopeItems(), today()).slice(0, 7);
    var max = 1;
    rows.forEach(function (r) { max = Math.max(max, r.n); });
    if (!rows.length) {
      $('#officeChart').innerHTML = '<div class="empty" style="padding:26px 0"><p>진행중인 출고 건이 없습니다.</p></div>';
      return;
    }
    $('#officeChart').innerHTML = '<div class="bar-list">' + rows.map(function (r) {
      var lateW = r.late / max * 100;
      var normalW = (r.n - r.late) / max * 100;
      return '<div class="bar-row" data-office="' + esc(r.key) + '" title="' + esc(r.key) + ' · 진행중 ' + r.n + '건 (그중 지연 ' + r.late + ')">' +
        '<span class="bar-name">' + esc(r.key) + '</span>' +
        '<span class="bar-track" style="width:100%"><i class="bar-fill" style="width:' + normalW + '%"></i>' +
        (lateW ? '<i class="bar-fill late" style="width:' + lateW + '%"></i>' : '') + '</span>' +
        '<span class="bar-val"><b>' + r.n + '</b>건' +
        (r.late ? '<em class="bar-late">지연 ' + r.late + '</em>' : '') + '</span>' +
        '</div>';
    }).join('') + '</div>' +
      '<div class="bar-legend"><span><i style="background:var(--accent)"></i>진행중</span>' +
      '<span><i style="background:var(--danger)"></i>지연</span>' +
      '<span style="margin-left:auto;color:var(--muted-2)">눌러서 걸러 보기</span></div>';
    $$('#officeChart .bar-row').forEach(function (el) {
      el.addEventListener('click', function () {
        var v = el.getAttribute('data-office');
        state.office = state.office === v ? '' : v;
        state.bucket = 'open';
        renderAll();
        document.getElementById('board').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function renderStatusDonut() {
    var items = Core.filter(scopeItems(), { bucket: 'all' }, today());
    var rows = Core.byStatus(items);
    var total = rows.reduce(function (s, r) { return s + r.n; }, 0) || 1;
    var R = 48, C = 2 * Math.PI * R;
    var offset = 0;
    var segs = rows.map(function (r) {
      var len = r.n / total * C;
      var seg = '<circle cx="60" cy="60" r="' + R + '" fill="none" stroke="' + toneVar(r.tone) + '" stroke-width="13" ' +
        'stroke-dasharray="' + Math.max(len - 1.5, 0.5) + ' ' + (C - Math.max(len - 1.5, 0.5)) + '" ' +
        'stroke-dashoffset="' + (-offset) + '" stroke-linecap="butt"/>';
      offset += len;
      return seg;
    }).join('');
    $('#statusDonut').innerHTML = '<div class="donut"><svg viewBox="0 0 120 120">' +
      '<circle cx="60" cy="60" r="' + R + '" fill="none" stroke="var(--surface-3)" stroke-width="13"/>' + segs + '</svg>' +
      '<div class="donut-center"><b>' + num(total) + '</b><span>전체 건</span></div></div>' +
      '<div class="legend">' + rows.slice(0, 7).map(function (r) {
        return '<div class="legend-item"><i style="background:' + toneVar(r.tone) + '"></i><span>' + esc(r.key) + '</span><b>' + num(r.n) + '</b></div>';
      }).join('') + '</div>';
  }

  function toneVar(tone) {
    return {
      done: 'var(--ok)', ready: 'var(--info)', run: 'var(--run)',
      wait: 'var(--muted-2)', hold: 'var(--hold)', muted: 'var(--line-strong)'
    }[tone] || 'var(--accent)';
  }

  /* ---------------------------------------------------------------- 주간 일정 */
  function renderWeeks() {
    var items = scopeItems();
    var weeks = Core.weeks(items, today(), 4);
    var maxN = 1;
    weeks.forEach(function (w) { maxN = Math.max(maxN, w.n); });
    $('#weekStrip').innerHTML = weeks.map(function (w) {
      var late = w.items.filter(function (x) { return x.open && x.bucket === 'late'; }).length;
      var totalW = w.n / maxN * 100;
      var lateW = late / maxN * 100;
      return '<div class="week-card' + (w.isThis ? ' is-this' : '') + '" data-week="' + w.start + '">' +
        '<div class="week-label"><span>' + (w.isThis ? '이번 주' : '') + '</span><span>' + w.label + '</span></div>' +
        '<div class="week-n">' + w.n + '<small>건 · ' + w.qty + '대</small></div>' +
        '<div class="week-bar">' +
        '<i style="width:' + totalW + '%"></i>' +
        (lateW ? '<i class="late" style="width:' + lateW + '%"></i>' : '') +
        '</div></div>';
    }).join('');
    $$('#weekStrip .week-card').forEach(function (el) {
      el.addEventListener('click', function () {
        var start = el.getAttribute('data-week');
        state.bucket = start === Core.weekStart(today()) ? 'week' : 'open';
        state.q = '';
        if (start !== Core.weekStart(today())) {
          state.bucket = 'open';
          state.weekFocus = start;
        }
        renderAll();
        document.getElementById('board').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // 영업소 × 주 매트릭스
    var offices = Core.byOffice(items, today()).slice(0, 8).map(function (r) { return r.key; });
    var head = weeks.map(function (w) {
      return '<th>' + (w.isThis ? '이번 주' : '') + '<br><span style="font-weight:500">' + w.label + '</span></th>';
    }).join('');
    var body = offices.map(function (office) {
      var cells = weeks.map(function (w) {
        var n = w.items.filter(function (x) { return (x.office || '미지정') === office && !x.cancel; }).length;
        var late = w.items.filter(function (x) { return (x.office || '미지정') === office && x.bucket === 'late'; }).length;
        return '<td class="v' + (n === 0 ? ' zero' : '') + (late ? ' hot' : '') + '">' + (n || '-') + '</td>';
      }).join('');
      var total = items.filter(function (x) { return x.open && (x.office || '미지정') === office; }).length;
      return '<tr><td>' + esc(office) + '</td>' + cells + '<td class="v">' + total + '</td></tr>';
    }).join('');
    var footCells = weeks.map(function (w) { return '<td class="v">' + w.n + '</td>'; }).join('');
    $('#officeMatrix').innerHTML =
      '<table class="matrix"><thead><tr><th>영업소</th>' + head + '<th>진행중 전체</th></tr></thead>' +
      '<tbody>' + (body || '<tr><td colspan="6" style="text-align:center;color:var(--muted)">표시할 영업소가 없습니다</td></tr>') + '</tbody>' +
      '<tfoot><tr><td>합계</td>' + footCells + '<td class="v">' + items.filter(function (x) { return x.open; }).length + '</td></tr></tfoot></table>';
  }

  /* ---------------------------------------------------------------- 필터 */
  function renderFilterOptions() {
    var items = scopeItems();
    var offices = Core.unique(items, 'office');
    var sales = Core.unique(items, 'sales');
    var grps = Core.unique(items, 'grp');
    var statuses = Core.unique(items, 'status');
    fillSelect('#officeSel', '영업소 전체', offices, state.office);
    fillSelect('#salesSel', '영업 전체', sales, state.sales);
    fillSelect('#grpSel', '모델구분 전체', grps, state.grp);
    fillSelect('#statusSel', '상태 전체', statuses, state.status);

    var q = (state.q || '').trim();
    var box = $('#searchBox');
    box.classList.toggle('has-value', !!q);
    if ($('#searchInput').value !== state.q) $('#searchInput').value = state.q;

    var buckets = ['open', 'late', 'soon', 'all', 'done'];
    var counts = {
      open: items.filter(function (x) { return x.open; }).length,
      late: items.filter(function (x) { return x.open && x.bucket === 'late'; }).length,
      soon: items.filter(function (x) { return x.open && x.bucket === 'soon'; }).length,
      all: items.length,
      done: items.filter(function (x) { return x.done; }).length
    };
    $('#segments').innerHTML = buckets.map(function (b) {
      return '<button class="seg' + (state.bucket === b ? ' active' : '') +
        (b === 'late' ? ' tone-danger' : '') + (b === 'soon' ? ' tone-warn' : '') +
        '" data-bucket="' + b + '">' + Core.BUCKET_LABEL[b] + '<span class="n">' + counts[b] + '</span></button>';
    }).join('');
    $$('#segments .seg').forEach(function (el) {
      el.addEventListener('click', function () {
        state.bucket = el.getAttribute('data-bucket');
        state.limit = 150;
        renderFilterOptions();
        renderTable();
      });
    });
  }

  function fillSelect(sel, placeholder, values, current) {
    var el = $(sel);
    var html = '<option value="">' + esc(placeholder) + '</option>' + values.map(function (v) {
      return '<option value="' + esc(v) + '"' + (v === current ? ' selected' : '') + '>' + esc(v) + '</option>';
    }).join('');
    if (el.innerHTML !== html) el.innerHTML = html;
    el.value = current || '';
  }

  function filtered() {
    var f = {
      q: state.q, bucket: state.bucket, office: state.office, sales: state.sales,
      grp: state.grp, status: state.status
    };
    var list = Core.filter(scopeItems(), f, today());
    if (state.weekFocus) {
      list = list.filter(function (x) { return x.week === state.weekFocus; });
    }
    return Core.sort(list, state.sortKey, state.sortDir);
  }

  /* ---------------------------------------------------------------- 표 */
  var TABLE_COLS = {
    ALL: [
      ['t', '팀', 'hide-sm'], ['status', '상태', ''], ['no', '수주번호', ''], ['cust', '거래처', ''],
      ['model', '모델', 'hide-sm'], ['qty', '수량', 'num-right'], ['office', '영업소', 'hide-sm'],
      ['sales', '영업', 'hide-sm'], ['due', '출고일정', ''], ['dday', 'D-Day', ''], ['shipped', '출고일', 'hide-sm']
    ],
    TR: [
      ['status', '상태', ''], ['no', '수주NO', ''], ['cust', '거래처', ''],
      ['model', '모델(품목명)', 'hide-sm'], ['qty', '수량', 'num-right'], ['office', '영업소', 'hide-sm'],
      ['sales', '영업', 'hide-sm'], ['due', '출고요청', ''], ['dday', 'D-Day', ''], ['shipped', '실제출고', 'hide-sm'],
      ['note', '비고', 'hide-sm']
    ],
    SMUS: [
      ['status', '상태', ''], ['no', '수주번호', ''], ['cust', '거래처', ''],
      ['model', 'MODEL', 'hide-sm'], ['qty', '수량', 'num-right'], ['office', '영업소', 'hide-sm'],
      ['sales', '영업', 'hide-sm'], ['due', '출고예정일', ''], ['dday', 'D-Day', ''], ['shipped', '실재출고일', 'hide-sm'],
      ['note', '비고', 'hide-sm']
    ]
  };

  function renderTable() {
    var cols = TABLE_COLS[state.team] || TABLE_COLS.TR;
    var list = filtered();
    var shown = list.slice(0, state.limit);

    $('#th').innerHTML = cols.map(function (c) {
      var key = c[0], label = c[1], cls = c[2] || '';
      var sorted = state.sortKey === key;
      return '<th data-sort="' + key + '" class="' + cls + (sorted ? ' sorted' : '') + '">' + esc(label) +
        '<span class="sort">' + (sorted ? (state.sortDir === 'asc' ? '▲' : '▼') : '↕') + '</span></th>';
    }).join('');

    if (!shown.length) {
      $('#tbody').innerHTML = '<tr><td colspan="' + cols.length + '">' + emptyHtml() + '</td></tr>';
    } else {
      $('#tbody').innerHTML = shown.map(function (it) { return rowHtml(it, cols); }).join('');
    }
    $$('#th th').forEach(function (th) {
      th.addEventListener('click', function () {
        var key = th.getAttribute('data-sort');
        if (state.sortKey === key) state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
        else { state.sortKey = key; state.sortDir = 'asc'; }
        renderTable();
      });
    });
    $$('#tbody tr[data-id]').forEach(function (tr) {
      tr.addEventListener('click', function () { openDrawer(tr.getAttribute('data-id')); });
    });

    // 요약 줄
    var qty = list.reduce(function (s, x) { return s + x.qty; }, 0);
    var lateN = list.filter(function (x) { return x.open && x.bucket === 'late'; }).length;
    $('#tableSummary').innerHTML =
      '<span><b>' + num(list.length) + '</b>건 · <b>' + num(qty) + '</b>대' +
      (lateN ? ' · <b style="color:var(--danger)">지연 ' + lateN + '</b>' : '') +
      (list.length > shown.length ? ' · 표시 ' + num(shown.length) + '건' : '') + '</span>';

    var chips = [];
    if (state.q) chips.push(chip('검색: ' + state.q, 'q'));
    if (state.office) chips.push(chip('영업소: ' + state.office, 'office'));
    if (state.sales) chips.push(chip('영업: ' + state.sales, 'sales'));
    if (state.grp) chips.push(chip('모델구분: ' + state.grp, 'grp'));
    if (state.status) chips.push(chip('상태: ' + state.status, 'status'));
    if (state.weekFocus) chips.push(chip('주: ' + Core.weekLabel(state.weekFocus), 'weekFocus'));
    $('#filterChips').innerHTML = chips.join('');
    $$('#filterChips .chip button').forEach(function (b) {
      b.addEventListener('click', function () {
        state[b.getAttribute('data-key')] = '';
        renderAll();
      });
    });

    $('#moreRow').innerHTML = list.length > shown.length
      ? '<button class="btn" id="moreBtn">' + num(list.length - shown.length) + '건 더 보기</button>'
      : '';
    var more = $('#moreBtn');
    if (more) more.addEventListener('click', function () { state.limit += 200; renderTable(); });
  }

  function chip(label, key) {
    return '<span class="chip">' + esc(label) + '<button data-key="' + key + '" title="해제">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></span>';
  }

  function emptyHtml() {
    return '<div class="empty"><div class="em-icon">' + I.box + '</div>' +
      '<h4>조건에 맞는 출고 건이 없습니다</h4><p>검색어나 필터를 바꿔 보세요.</p></div>';
  }

  function rowHtml(it, cols) {
    var rowCls = it.open && it.bucket === 'late' ? 'row-late' : (it.open && it.bucket === 'soon' ? 'row-soon' : (it.done ? 'row-done' : ''));
    var cells = cols.map(function (c) {
      var key = c[0], cls = c[2] || '';
      var v = '';
      switch (key) {
        case 't':
          v = '<span class="flag' + (it.t === 'SMUS' ? '' : '') + '">' + esc(it.t) + '</span>';
          break;
        case 'status':
          v = '<span class="pill ' + Core.statusTone(it.status) + '">' + esc(it.status || '미지정') + '</span>' +
            (it.stop ? ' <span class="flag hold">보류</span>' : '');
          break;
        case 'no':
          var mainNo = (it.no && it.no !== '선진행요청') ? it.no : (it.pr || it.no || '-');
          var subNo = it.pr && it.pr !== mainNo ? it.pr : (it.no === '선진행요청' ? '선진행요청' : '');
          v = '<span class="cell-no">' + esc(mainNo) + '</span>' +
            (it.option ? '<span class="flag" style="margin-left:5px">옵션</span>' : '') +
            (subNo ? '<span class="cell-sub">' + esc(subNo) + '</span>' : '');
          break;
        case 'cust':
          v = '<span class="cell-cust">' + esc(it.cust || '-') + '</span>' +
            (it.oversea ? '<span class="cell-sub">해외 · ' + esc(it.oversea) + '</span>' : '');
          break;
        case 'model':
          v = '<span class="cell-model">' + esc(Core.modelShort(it) || '-') + '</span>' +
            (it.grp ? '<span class="cell-sub">' + esc(it.grp) + '</span>' : '');
          break;
        case 'qty':
          v = '<span class="cell-qty">' + num(it.qty) + '</span>';
          break;
        case 'office':
          v = '<span class="cell-office">' + esc(it.office || '-') + '</span>';
          break;
        case 'sales':
          v = esc(it.sales || '-');
          break;
        case 'due':
          v = '<span class="cell-date">' + esc(it.due || '일정 미정') + '</span>';
          break;
        case 'dday':
          v = ddayHtml(it);
          break;
        case 'shipped':
          v = '<span class="cell-date">' + esc(it.shipped || '-') + '</span>';
          break;
        case 'note':
          v = it.note ? '<span style="display:inline-block;max-width:230px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:bottom;color:var(--muted)">' + esc(it.note) + '</span>' : '<span style="color:var(--muted-2)">-</span>';
          break;
        default:
          v = esc(it[key] || '');
      }
      return '<td class="' + cls + '">' + v + '</td>';
    }).join('');
    return '<tr data-id="' + esc(it.id || it.no) + '" class="' + rowCls + '">' + cells + '</tr>';
  }

  function ddayHtml(it) {
    var txt = Core.ddayText(it);
    var cls = 'none';
    if (it.done) cls = 'done';
    else if (it.cancel) cls = 'none';
    else if (!it.due) cls = 'none';
    else if (it.dday < 0) cls = 'late';
    else if (it.dday === 0) cls = 'today';
    else if (it.dday <= 7) cls = 'soon';
    return '<span class="dday ' + cls + '">' + esc(txt) + '</span>';
  }

  /* ---------------------------------------------------------------- 상세 */
  function findItem(id) {
    var all = DEC.ALL;
    for (var i = 0; i < all.length; i++) if ((all[i].id || all[i].no) === id) return all[i];
    return null;
  }

  function openDrawer(id) {
    var it = findItem(id);
    if (!it) return;
    openItemId = id;
    var isTR = it.t === 'TR';
    var url = notionUrl(it);
    var fields = [
      ['수주번호', it.no || '-'],
      ['접수번호', it.pr || '-'],
      ['거래처', it.cust || '-'],
      ['모델', it.model || '-'],
      ['모델구분', it.grp || '-'],
      ['수량', num(it.qty) + '대'],
      ['영업소', it.office || '-'],
      ['영업', it.sales || '-'],
      isTR ? ['진행부서', it.dept || '-'] : ['재고사용', it.stock ? '사용' : '-'],
      ['접수일', it.received || '-'],
      isTR ? ['결재일자(수주일)', it.order || '-'] : ['수주일', it.order || '-'],
      ['최초납기', it.firstDue || '-'],
      ['해외출고', it.oversea || '-'],
      isTR ? ['생산계획주간', it.week || '-'] : ['BASE입고요청일', it.base || '-'],
      isTR ? ['BASE입고요청일', it.base || '-'] : ['포장완료', it.packDone ? '완료' : '-'],
      isTR ? ['ERP출고', it.erp ? '등록' : '미등록'] : ['ERP출고', it.erp ? '등록' : '미등록'],
      ['중지·보류', it.stop ? '해당' : '없음']
    ];
    var timeline = buildTimeline(it);

    $('#drawer').innerHTML =
      '<div class="drawer-head">' +
      '<button class="drawer-close" id="drawerClose" title="닫기(ESC)">' + I.close + '</button>' +
      '<div class="drawer-eyebrow"><span class="flag">' + esc(it.t) + '</span>' +
      '<span class="pill ' + Core.statusTone(it.status) + '">' + esc(it.status || '미지정') + '</span>' +
      (it.option ? '<span class="flag">옵션</span>' : '') + '</div>' +
      '<h3 class="drawer-title">' + esc(it.cust || it.no || '-') + '</h3>' +
      '<div class="drawer-sub"><b>' + esc((it.no && it.no !== '선진행요청' ? it.no : (it.pr || it.no)) || '-') + '</b><span>·</span><span>' + esc(Core.modelShort(it) || '-') + '</span>' +
      '<span>·</span><span>' + num(it.qty) + '대</span></div></div>' +
      '<div class="drawer-body">' +
      '<div class="d-hero">' +
      '<div><span>' + (isTR ? '출고요청' : '출고예정') + '</span><b>' + esc(it.due || '미정') + '</b></div>' +
      '<div><span>남은 일수</span><b>' + esc(Core.ddayText(it)) + '</b></div>' +
      '<div><span>' + (it.shipped ? '출고일' : '상태') + '</span><b>' + esc(it.shipped || it.status || '-') + '</b></div>' +
      '</div>' +
      '<div class="d-section"><h5>기본 정보</h5><div class="d-grid">' +
      fields.map(function (f) {
        return '<div class="d-row"><span>' + esc(f[0]) + '</span><b>' + esc(f[1]) + '</b></div>';
      }).join('') + '</div></div>' +
      (timeline ? '<div class="d-section"><h5>일정 흐름</h5><div class="timeline">' + timeline + '</div></div>' : '') +
      (it.note || it.optionDetail || it.decide
        ? '<div class="d-section"><h5>비고 · 옵션</h5><div class="d-grid">' +
        (it.note ? '<div class="d-row full"><span>비고 및 변경사항</span><p>' + esc(it.note) + '</p></div>' : '') +
        (it.optionDetail ? '<div class="d-row full"><span>옵션 사양</span><p>' + esc(it.optionDetail) + '</p></div>' : '') +
        (it.decide ? '<div class="d-row full"><span>제어(배포 비고)</span><p>' + esc(it.decide) + '</p></div>' : '') +
        '</div></div>'
        : '') +
      '</div>' +
      '<div class="drawer-foot">' +
      (url ? '<a class="btn" href="' + esc(url) + '" target="_blank" rel="noopener">' + I.external + '원본에서 열기</a>' : '') +
      '<button class="btn" id="copyNo">' + I.copy + '수주번호 복사</button>' +
      '<span class="spacer"></span>' +
      (state.allowWrite && it.open
        ? '<button class="btn btn-primary" id="markDone">출고완료 처리</button>'
        : '') +
      '</div>';

    $('#drawerClose').addEventListener('click', closeDrawer);
    var copyBtn = $('#copyNo');
    var copyValue = (it.no && it.no !== '선진행요청') ? it.no : (it.pr || it.no || '');
    if (copyBtn) copyBtn.addEventListener('click', function () { copyText(copyValue); });
    var doneBtn = $('#markDone');
    if (doneBtn) doneBtn.addEventListener('click', function () { markDone(it, doneBtn); });

    $('#backdrop').classList.add('open');
    $('#drawer').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function buildTimeline(it) {
    var nodes = [];
    if (it.received) nodes.push({ d: it.received, t: '접수', s: '수주 접수일' });
    if (it.order && it.order !== it.received) nodes.push({ d: it.order, t: '수주 확정', s: '결재일자(수주일)' });
    if (it.base) nodes.push({ d: it.base, t: 'BASE 입고 요청', s: '서브베이스 입고 예정' });
    if (it.firstDue && it.firstDue !== it.due) nodes.push({ d: it.firstDue, t: '최초 납기', s: '고객 최초 요청일' });
    if (it.due) nodes.push({ d: it.due, t: '출고 예정', s: Core.ddayText(it), cls: it.open ? (it.dday < 0 ? 'late' : (it.dday === 0 ? 'now' : '')) : '' });
    if (it.shipped) nodes.push({ d: it.shipped, t: '출고 완료', s: '실제 출고일', cls: 'done' });
    nodes.sort(function (a, b) { return a.d < b.d ? -1 : 1; });
    if (!nodes.length) return '';
    return nodes.map(function (n) {
      return '<div class="tl-item ' + (n.cls || '') + '"><div class="tl-date">' + esc(n.d) + '</div>' +
        '<div class="tl-mark"><i></i></div><div class="tl-body"><b>' + esc(n.t) + '</b><span>' + esc(n.s) + '</span></div></div>';
    }).join('');
  }

  function closeDrawer() {
    $('#drawer').classList.remove('open');
    $('#backdrop').classList.remove('open');
    document.body.style.overflow = '';
    openItemId = null;
  }

  function copyText(text) {
    if (!text) return;
    var done = function () { toast('수주번호 ' + text + ' 복사했습니다'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* 무시 */ }
    document.body.removeChild(ta);
  }

  function markDone(it, btn) {
    if (!window.confirm(it.no + ' 건을 [출고완료]로 바꿀까요?\n\n상태와 실제출고일이 함께 바뀝니다.')) return;
    btn.disabled = true;
    btn.textContent = '처리 중…';
    fetch('api/status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: it.id, team: it.t, no: it.no })
    }).then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.message || '실패');
        toast(it.no + ' 출고완료 처리했습니다');
        closeDrawer();
        fetchLive(true);
      })
      .catch(function (err) {
        toast('출고완료 처리 실패 · ' + err.message, true);
        btn.disabled = false;
        btn.textContent = '출고완료 처리';
      });
  }

  /* ---------------------------------------------------------------- 내보내기 */
  function download(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 800);
  }

  function exportList(kind) {
    var list = filtered();
    if (!list.length) { toast('내보낼 목록이 없습니다', true); return; }
    var team = state.team === 'ALL' ? 'TR' : state.team;
    var label = state.team === 'ALL' ? '통합' : state.team;
    if (kind === 'xlsx') {
      var bytes = DataIO.toXlsx(list, team, label + ' 출고현황');
      download(new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }),
        DataIO.fileName('실시간출고현황_' + label) + '.xlsx');
      toast(list.length + '건을 엑셀로 내려받았습니다');
    } else if (kind === 'csv') {
      download(new Blob([DataIO.toCsv(list, team)], { type: 'text/csv;charset=utf-8' }),
        DataIO.fileName('실시간출고현황_' + label) + '.csv');
      toast(list.length + '건을 CSV로 내려받았습니다');
    } else if (kind === 'json') {
      var snap = { schema: 1, generatedAt: DATA.meta.generatedAt || '', source: DATA.meta.source || '', tr: DATA.tr, smus: DATA.smus };
      download(new Blob([JSON.stringify(snap, null, 1)], { type: 'application/json' }),
        DataIO.fileName('출고현황_스냅샷') + '.json');
      toast('전체 데이터를 JSON으로 내려받았습니다');
    }
  }

  /* ---------------------------------------------------------------- 업로드 */
  function openUpload() {
    $('#uploadModal').classList.add('open');
    $('#backdrop').classList.add('open');
    $('#uploadModal').setAttribute('data-open', '1');
  }

  function closeUpload() {
    $('#uploadModal').classList.remove('open');
    $('#backdrop').classList.remove('open');
    $('#uploadModal').removeAttribute('data-open');
  }

  function handleFile(file) {
    if (!file) return;
    var name = (file.name || '').toLowerCase();
    var reader = new FileReader();
    var finish = function (items, label) {
      if (!items.length) { toast('읽을 수 있는 행이 없습니다', true); return; }
      var tr = items.filter(function (x) { return x.t !== 'SMUS'; });
      var smus = items.filter(function (x) { return x.t === 'SMUS'; });
      setData({ tr: tr, smus: smus, generatedAt: new Date().toISOString().slice(0, 16).replace('T', ' '), source: label }, { mode: 'snapshot' });
      closeUpload();
      toast(items.length + '건을 불러왔습니다 · ' + label);
    };
    var fail = function (err) { toast('파일을 읽지 못했습니다 · ' + err.message, true); };

    if (/\.json$/.test(name)) {
      reader.onload = function () {
        try {
          var obj = JSON.parse(reader.result);
          var snap = DataIO.normalizeJson(obj);
          setData({ tr: snap.tr, smus: snap.smus, generatedAt: snap.generatedAt, source: '올린 JSON' }, { mode: 'snapshot' });
          closeUpload();
          toast((snap.tr.length + snap.smus.length) + '건을 불러왔습니다 · 올린 JSON');
        } catch (e) { fail(e); }
      };
      reader.readAsText(file, 'utf-8');
    } else if (/\.xlsx$/.test(name)) {
      reader.onload = function () {
        DataIO.parseXlsx(reader.result).then(function (rows) {
          finish(DataIO.rowsToItems(rows, state.team === 'SMUS' ? 'SMUS' : 'TR'), '올린 엑셀 ' + file.name);
        }).catch(fail);
      };
      reader.readAsArrayBuffer(file);
    } else {
      reader.onload = function () {
        try {
          var rows = DataIO.parseCsv(reader.result);
          finish(DataIO.rowsToItems(rows, state.team === 'SMUS' ? 'SMUS' : 'TR'), '올린 CSV ' + file.name);
        } catch (e) { fail(e); }
      };
      reader.readAsText(file, 'utf-8');
    }
  }

  /* ---------------------------------------------------------------- 토스트 */
  function toast(msg, isError) {
    var host = $('#toastHost');
    var el = document.createElement('div');
    el.className = 'toast' + (isError ? ' err' : '');
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(function () {
      el.style.transition = 'opacity .3s, transform .3s';
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      setTimeout(function () { el.remove(); }, 320);
    }, isError ? 4200 : 2400);
  }

  function showFatal(title, desc) {
    $('#kpis').innerHTML = '<div class="panel" style="grid-column:1/-1"><div class="empty"><div class="em-icon">' + I.alert + '</div>' +
      '<h4>' + esc(title) + '</h4><p>' + esc(desc) + '</p></div></div>';
  }

  /* ---------------------------------------------------------------- 이벤트 */
  function bind() {
    var searchTimer = null;
    $('#searchInput').addEventListener('input', function (e) {
      var v = e.target.value;
      $('#searchBox').classList.toggle('has-value', !!v);
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        state.q = v;
        state.limit = 150;
        // 검색어를 넣으면 진행중뿐 아니라 전체에서 찾는다
        if (v.trim() && state.bucket === 'open') { state.bucket = 'all'; state.autoAll = true; }
        else if (!v.trim() && state.autoAll) { state.bucket = 'open'; state.autoAll = false; }
        renderFilterOptions();
        renderTable();
      }, 140);
    });
    $('#searchBox').querySelector('.clear').addEventListener('click', function () {
      $('#searchInput').value = '';
      state.q = '';
      if (state.autoAll) { state.bucket = 'open'; state.autoAll = false; }
      $('#searchBox').classList.remove('has-value');
      renderFilterOptions();
      renderTable();
    });

    ['officeSel', 'salesSel', 'grpSel', 'statusSel'].forEach(function (id) {
      $('#' + id).addEventListener('change', function (e) {
        state[id.replace('Sel', '')] = e.target.value;
        state.limit = 150;
        renderTable();
      });
    });

    $$('.tab').forEach(function (t) {
      t.addEventListener('click', function () {
        state.team = t.getAttribute('data-team');
        state.office = ''; state.sales = ''; state.grp = ''; state.status = '';
        state.weekFocus = '';
        state.limit = 150;
        renderAll();
      });
    });

    $('#refreshBtn').addEventListener('click', function () {
      var btn = this;
      btn.disabled = true;
      btn.querySelector('svg').classList.add('spin');
      fetchLive(true).then(function () {
        btn.disabled = false;
        btn.querySelector('svg').classList.remove('spin');
      });
    });

    $('#exportBtn').addEventListener('click', function (e) {
      e.stopPropagation();
      $('#exportMenu').classList.toggle('open');
    });
    document.addEventListener('click', function () { $('#exportMenu').classList.remove('open'); });
    $$('#exportMenu .menu-item[data-export]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        $('#exportMenu').classList.remove('open');
        exportList(b.getAttribute('data-export'));
      });
    });
    $('#printBtn') && $('#printBtn').addEventListener('click', function () { window.print(); });

    $('#uploadBtn').addEventListener('click', openUpload);
    $('#uploadModal').querySelector('.modal-close').addEventListener('click', closeUpload);
    var drop = $('#dropZone');
    var input = $('#fileInput');
    drop.addEventListener('click', function () { input.click(); });
    input.addEventListener('change', function () { handleFile(input.files[0]); input.value = ''; });
    ['dragenter', 'dragover'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); });
    });
    drop.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
    });

    $('#backdrop').addEventListener('click', function () {
      if ($('#uploadModal').classList.contains('open')) closeUpload();
      else closeDrawer();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if ($('#uploadModal').classList.contains('open')) closeUpload();
        else if ($('#drawer').classList.contains('open')) closeDrawer();
        else $('#exportMenu').classList.remove('open');
      }
      if (e.key === '/' && document.activeElement !== $('#searchInput') && !/input|textarea|select/i.test(document.activeElement.tagName)) {
        e.preventDefault();
        $('#searchInput').focus();
      }
    });

    window.addEventListener('resize', debounce(function () {
      // 레이아웃만 다시 그리는 정도
      if (!$('#drawer').classList.contains('open')) return;
    }, 200));
  }

  function debounce(fn, ms) {
    var t;
    return function () {
      clearTimeout(t);
      var args = arguments, self = this;
      t = setTimeout(function () { fn.apply(self, args); }, ms);
    };
  }

  /* ---------------------------------------------------------------- 시작 */
  function start() {
    initTheme();
    bind();
    loadData();
    setInterval(function () {
      if (state.mode === 'live' && !document.hidden) fetchLive(false);
    }, 300000);
  }

  document.addEventListener('DOMContentLoaded', start);
})();
