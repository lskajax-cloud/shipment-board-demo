/* ==========================================================================
   출고 현황 보드 · 공개 데모 — 데이터 입출력
   CSV / XLSX 내려받기, CSV · XLSX · JSON 올리기
   (외부 라이브러리 없이 브라우저 기본 기능만 사용)
   ========================================================================== */
(function (global) {
  'use strict';

  var Core = global.Core;

  /* ---------------------------------------------------------------- 열 정의 */
  function columns(team) {
    if (team === 'SMUS') {
      return [
        ['t', '구분'], ['status', '상태'], ['no', '수주번호'], ['cust', '거래처'], ['model', 'MODEL'],
        ['grp', 'MODEL구분'], ['qty', '수량'], ['office', '영업소'], ['sales', '영업'],
        ['due', '출고예정일'], ['dday', 'D-DAY'], ['firstDue', '최초납기'], ['shipped', '실재출고일'],
        ['oversea', '해외출고'], ['note', '비고']
      ];
    }
    return [
      ['t', '구분'], ['status', '상태'], ['no', '수주NO'], ['cust', '거래처'], ['model', '모델(품목명)'],
      ['grp', '모델구분'], ['qty', '수량'], ['office', '영업소'], ['sales', '영업'],
      ['due', '출고요청'], ['dday', 'D-DAY'], ['firstDue', '최초납기'], ['shipped', '실제출고일'],
      ['week', '생산계획주간'], ['dept', '진행부서'], ['base', 'BASE입고요청일'], ['oversea', '해외출고'],
      ['optionDetail', '옵션'], ['note', '비고']
    ];
  }

  function cellValue(it, key) {
    if (key === 'dday') return Core.ddayText(it);
    if (key === 't') return it.t || '';
    var v = it[key];
    if (v === undefined || v === null) return '';
    if (key === 'qty') return typeof v === 'number' ? v : Number(v) || 0;
    return String(v);
  }

  function fileName(prefix) {
    var d = new Date();
    var p = function (n) { return n < 10 ? '0' + n : n; };
    return prefix + '_' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '_' + p(d.getHours()) + p(d.getMinutes());
  }

  /* ---------------------------------------------------------------- CSV 내보내기 */
  function toCsv(items, team) {
    var cols = columns(team);
    var lines = [cols.map(function (c) { return esc(c[1]); }).join(',')];
    items.forEach(function (it) {
      lines.push(cols.map(function (c) { return esc(cellValue(it, c[0])); }).join(','));
    });
    return '\ufeff' + lines.join('\r\n');
  }

  function esc(v) {
    var s = v === undefined || v === null ? '' : String(v);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  /* ---------------------------------------------------------------- XLSX 내보내기 */
  function xmlEsc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
  }

  function colName(i) {
    var s = '';
    i = i + 1;
    while (i > 0) {
      var r = (i - 1) % 26;
      s = String.fromCharCode(65 + r) + s;
      i = Math.floor((i - 1) / 26);
    }
    return s;
  }

  function toXlsx(items, team, sheetName) {
    var cols = columns(team);
    var rows = [cols.map(function (c) { return c[1]; })];
    items.forEach(function (it) {
      rows.push(cols.map(function (c) { return cellValue(it, c[0]); }));
    });
    var sheetRows = rows.map(function (row, r) {
      var cells = row.map(function (v, c) {
        var ref = colName(c) + (r + 1);
        if (typeof v === 'number' && isFinite(v)) {
          return '<c r="' + ref + '"><v>' + v + '</v></c>';
        }
        var s = String(v === undefined || v === null ? '' : v);
        if (s === '') return '<c r="' + ref + '"/>';
        return '<c r="' + ref + '" t="inlineStr"><is><t xml:space="preserve">' + xmlEsc(s) + '</t></is></c>';
      });
      return '<row r="' + (r + 1) + '">' + cells.join('') + '</row>';
    });
    var widths = cols.map(function (c, i) {
      var w = Math.max(8, Math.min(46, c[1].length * 2 + 6));
      return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>';
    }).join('');

    var sheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' +
      '<cols>' + widths + '</cols>' +
      '<sheetData>' + sheetRows.join('') + '</sheetData></worksheet>';

    var name = xmlEsc(sheetName || '출고현황');
    var workbook = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
      '<sheets><sheet name="' + name + '" sheetId="1" r:id="rId1"/></sheets></workbook>';

    var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<fonts count="1"><font><sz val="11"/><name val="맑은 고딕"/></font></fonts>' +
      '<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>' +
      '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
      '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
      '<cellXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/></cellXfs>' +
      '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>' +
      '</styleSheet>';

    var contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
      '</Types>';

    var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
      '</Relationships>';

    var wbRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
      '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
      '</Relationships>';

    return zipStore([
      { name: '[Content_Types].xml', data: contentTypes },
      { name: '_rels/.rels', data: rels },
      { name: 'xl/workbook.xml', data: workbook },
      { name: 'xl/_rels/workbook.xml.rels', data: wbRels },
      { name: 'xl/styles.xml', data: styles },
      { name: 'xl/worksheets/sheet1.xml', data: sheet }
    ]);
  }

  /* ---------------------------------------------------------------- ZIP (무압축) */
  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    var c = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function zipStore(files) {
    var enc = new TextEncoder();
    var parts = [], central = [], offset = 0;
    var d = new Date();
    var dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    var dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();

    files.forEach(function (f) {
      var nameBytes = enc.encode(f.name);
      var data = typeof f.data === 'string' ? enc.encode(f.data) : f.data;
      var crc = crc32(data);
      var lh = new Uint8Array(30 + nameBytes.length);
      var v = new DataView(lh.buffer);
      v.setUint32(0, 0x04034b50, true);
      v.setUint16(4, 20, true);
      v.setUint16(6, 0x0800, true);       // UTF-8 파일명
      v.setUint16(8, 0, true);            // 무압축
      v.setUint16(10, dosTime, true);
      v.setUint16(12, dosDate, true);
      v.setUint32(14, crc, true);
      v.setUint32(18, data.length, true);
      v.setUint32(22, data.length, true);
      v.setUint16(26, nameBytes.length, true);
      v.setUint16(28, 0, true);
      lh.set(nameBytes, 30);

      var ch = new Uint8Array(46 + nameBytes.length);
      var cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);

      parts.push(lh, data);
      central.push(ch);
      offset += lh.length + data.length;
    });

    var centralSize = central.reduce(function (s, c) { return s + c.length; }, 0);
    var end = new Uint8Array(22);
    var ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    var total = offset + centralSize + 22;
    var out = new Uint8Array(total);
    var pos = 0;
    parts.forEach(function (p) { out.set(p, pos); pos += p.length; });
    central.forEach(function (c) { out.set(c, pos); pos += c.length; });
    out.set(end, pos);
    return out;
  }

  /* ---------------------------------------------------------------- ZIP 읽기 */
  function readZip(buffer) {
    var bytes = new Uint8Array(buffer);
    var dv = new DataView(buffer);
    var eocd = -1;
    for (var i = bytes.length - 22; i >= Math.max(0, bytes.length - 66000); i--) {
      if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('ZIP 구조를 찾지 못했습니다.');
    var count = dv.getUint16(eocd + 10, true);
    var cdOffset = dv.getUint32(eocd + 16, true);
    var entries = {}, pos = cdOffset;
    for (var n = 0; n < count; n++) {
      if (dv.getUint32(pos, true) !== 0x02014b50) break;
      var method = dv.getUint16(pos + 10, true);
      var compSize = dv.getUint32(pos + 20, true);
      var nameLen = dv.getUint16(pos + 28, true);
      var extraLen = dv.getUint16(pos + 30, true);
      var commentLen = dv.getUint16(pos + 32, true);
      var localOff = dv.getUint32(pos + 42, true);
      var name = new TextDecoder('utf-8').decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
      var lNameLen = dv.getUint16(localOff + 26, true);
      var lExtraLen = dv.getUint16(localOff + 28, true);
      var start = localOff + 30 + lNameLen + lExtraLen;
      entries[name] = { method: method, data: bytes.subarray(start, start + compSize) };
      pos += 46 + nameLen + extraLen + commentLen;
    }
    return entries;
  }

  async function inflate(bytes, method) {
    if (method === 0) return bytes;
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('이 브라우저는 압축 해제를 지원하지 않습니다. 엑셀에서 CSV로 저장한 뒤 올려 주세요.');
    }
    var ds = new DecompressionStream('deflate-raw');
    var stream = new Blob([bytes]).stream().pipeThrough(ds);
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  async function parseXlsx(buffer) {
    var entries = readZip(buffer);
    var dec = new TextDecoder('utf-8');
    var sheetName = null;
    for (var k in entries) {
      if (/^xl\/worksheets\/sheet\d+\.xml$/.test(k)) { sheetName = sheetName || k; }
    }
    if (!sheetName) throw new Error('엑셀 파일에서 시트를 찾지 못했습니다.');
    var shared = [];
    if (entries['xl/sharedStrings.xml']) {
      var ssXml = dec.decode(await inflate(entries['xl/sharedStrings.xml'].data, entries['xl/sharedStrings.xml'].method));
      var ssDoc = new DOMParser().parseFromString(ssXml, 'application/xml');
      shared = Array.prototype.map.call(ssDoc.getElementsByTagName('si'), function (si) {
        return Array.prototype.map.call(si.getElementsByTagName('t'), function (t) { return t.textContent; }).join('');
      });
    }
    var shXml = dec.decode(await inflate(entries[sheetName].data, entries[sheetName].method));
    var doc = new DOMParser().parseFromString(shXml, 'application/xml');
    var rows = [];
    Array.prototype.forEach.call(doc.getElementsByTagName('row'), function (row) {
      var cells = [];
      Array.prototype.forEach.call(row.getElementsByTagName('c'), function (c) {
        var ref = c.getAttribute('r') || '';
        var letters = ref.replace(/[0-9]/g, '');
        var idx = 0;
        for (var i = 0; i < letters.length; i++) idx = idx * 26 + (letters.charCodeAt(i) - 64);
        idx -= 1;
        var t = c.getAttribute('t');
        var v = '';
        if (t === 's') {
          var sv = c.getElementsByTagName('v')[0];
          v = sv ? (shared[Number(sv.textContent)] || '') : '';
        } else if (t === 'inlineStr') {
          v = Array.prototype.map.call(c.getElementsByTagName('t'), function (x) { return x.textContent; }).join('');
        } else {
          var nv = c.getElementsByTagName('v')[0];
          v = nv ? nv.textContent : '';
        }
        if (idx >= 0) cells[idx] = v;
      });
      rows.push(cells);
    });
    return rows;
  }

  /* ---------------------------------------------------------------- CSV 읽기 */
  function parseCsv(text) {
    text = String(text).replace(/^\ufeff/, '');
    var firstLine = text.split(/\r?\n/)[0] || '';
    var delim = ',';
    var counts = { ',': 0, ';': 0, '\t': 0 };
    for (var i = 0; i < firstLine.length; i++) {
      if (counts[firstLine[i]] !== undefined) counts[firstLine[i]]++;
    }
    if (counts['\t'] > counts[','] && counts['\t'] >= counts[';']) delim = '\t';
    else if (counts[';'] > counts[',']) delim = ';';

    var rows = [], row = [], cur = '', q = false;
    for (var p = 0; p < text.length; p++) {
      var ch = text[p];
      if (q) {
        if (ch === '"') {
          if (text[p + 1] === '"') { cur += '"'; p++; }
          else q = false;
        } else cur += ch;
      } else if (ch === '"') {
        q = true;
      } else if (ch === delim) {
        row.push(cur); cur = '';
      } else if (ch === '\n') {
        row.push(cur); rows.push(row); row = []; cur = '';
      } else if (ch === '\r') {
        /* skip */
      } else cur += ch;
    }
    if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }

  /* ---------------------------------------------------------------- 머리글 자동 인식 */
  var HEADER_MAP = [
    ['no', ['수주no', '수주no.', '수주번호', '수주번호or기안no', '수주', 'orderno', 'order no', 'no']],
    ['cust', ['거래처', '고객', '거래처명', 'customer']],
    ['model', ['모델', '모델(품목명)', '품목명', 'model', '기종']],
    ['grp', ['모델구분', 'model구분', '기종구분', '구분']],
    ['qty', ['수량', 'qty', 'quantity']],
    ['office', ['영업소', '지역', 'office']],
    ['sales', ['영업', '담당', '영업담당', 'sales']],
    ['due', ['출고요청', '출고예정일', '출고요청일', '납기', '출고일']],
    ['firstDue', ['최초납기', '최초출고', '납기일']],
    ['shipped', ['실제출고일', '실재출고일', '출고완료일', '출고일자']],
    ['status', ['상태', '진행상태', '생산진행상태', 'status']],
    ['note', ['비고', '비고 및 변경사항', '변경사항/비고', '비고내용']],
    ['oversea', ['해외출고', '해외', '국가']],
    ['base', ['base입고요청일', '베이스입고', '자재입고']],
    ['week', ['생산계획주간', '계획주간', '주간']],
    ['t', ['구분(tr/smus)', 'tr/smus', 'team']]
  ];

  function normHeader(h) {
    return String(h || '').toLowerCase().replace(/\s+/g, '').replace(/[()]/g, '');
  }

  function mapHeader(headerRow) {
    var map = {};
    headerRow.forEach(function (h, i) {
      var n = normHeader(h);
      if (!n) return;
      for (var k = 0; k < HEADER_MAP.length; k++) {
        var key = HEADER_MAP[k][0], names = HEADER_MAP[k][1];
        if (map[key] !== undefined) continue;
        for (var j = 0; j < names.length; j++) {
          if (n === normHeader(names[j])) { map[key] = i; break; }
        }
        if (map[key] !== undefined) break;
      }
    });
    return map;
  }

  function excelDate(v) {
    var s = String(v || '').trim();
    if (!s) return '';
    var m = /^(\d{4})[-./](\d{1,2})[-./](\d{1,2})/.exec(s);
    if (m) return m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2);
    if (/^\d{5}$/.test(s)) {   // 엑셀 일련번호
      var d = new Date(Date.UTC(1899, 11, 30) + Number(s) * 86400000);
      return d.toISOString().slice(0, 10);
    }
    return s;
  }

  var STATUS_FIX = { '시작전': '시작 전', '출하완료': '출고완료', '진행중': '생산 중' };

  function rowsToItems(rows, fallbackTeam) {
    if (!rows || !rows.length) return [];
    var headerIdx = 0;
    for (var i = 0; i < Math.min(rows.length, 8); i++) {
      var filled = (rows[i] || []).filter(function (x) { return String(x || '').trim() !== ''; }).length;
      if (filled >= 3) { headerIdx = i; break; }
    }
    var map = mapHeader(rows[headerIdx] || []);
    if (map.no === undefined && map.cust === undefined) {
      throw new Error('머리글에서 수주번호·거래처 열을 찾지 못했습니다. 첫 줄에 열 이름이 있는지 확인해 주세요.');
    }
    var out = [];
    for (var r = headerIdx + 1; r < rows.length; r++) {
      var row = rows[r] || [];
      var get = function (key) {
        var idx = map[key];
        if (idx === undefined) return '';
        var v = row[idx];
        return v === undefined || v === null ? '' : String(v).trim();
      };
      if (!get('no') && !get('cust') && !get('model')) continue;
      var teamRaw = get('t').toUpperCase();
      var team = teamRaw.indexOf('SMUS') >= 0 ? 'SMUS' : (teamRaw.indexOf('TR') >= 0 ? 'TR' : fallbackTeam || 'TR');
      out.push({
        t: team,
        no: get('no'),
        cust: get('cust'),
        model: get('model'),
        grp: get('grp'),
        qty: Number(String(get('qty')).replace(/[^0-9.-]/g, '')) || 0,
        office: get('office'),
        sales: get('sales'),
        due: excelDate(get('due')),
        firstDue: excelDate(get('firstDue')),
        shipped: excelDate(get('shipped')),
        status: STATUS_FIX[get('status')] || get('status') || (get('shipped') ? '출고완료' : ''),
        note: get('note'),
        oversea: get('oversea'),
        base: excelDate(get('base')),
        week: excelDate(get('week')),
        id: '', url: ''
      });
    }
    return out;
  }

  /* ---------------------------------------------------------------- JSON */
  function normalizeJson(obj) {
    if (!obj) throw new Error('JSON 내용이 비어 있습니다.');
    if (Array.isArray(obj)) return { tr: obj, smus: [], generatedAt: obj.generatedAt || '' };
    if (obj.data && (obj.data.tr || obj.data.smus)) obj = obj.data;
    if (obj.tr || obj.smus) {
      return {
        tr: (obj.tr || []).map(function (x) { x.t = 'TR'; return x; }),
        smus: (obj.smus || []).map(function (x) { x.t = 'SMUS'; return x; }),
        generatedAt: obj.generatedAt || '',
        source: obj.source || ''
      };
    }
    throw new Error('이 앱에서 내보낸 JSON 형식이 아닙니다. (tr / smus 목록 필요)');
  }

  global.DataIO = {
    columns: columns, toCsv: toCsv, toXlsx: toXlsx, fileName: fileName,
    parseCsv: parseCsv, parseXlsx: parseXlsx, rowsToItems: rowsToItems,
    normalizeJson: normalizeJson
  };
})(typeof window !== 'undefined' ? window : globalThis);
