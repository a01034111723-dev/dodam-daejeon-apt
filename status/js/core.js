/* 도담부동산 · 통합 웹앱 공통 모듈 (계약 안심 가이드 + 계약진행현황판 + 관리 모드) */
(function () {
  'use strict';

  var D = window.DODAM = window.DODAM || {};

  D.PHONE = '010-3411-1723';
  D.OFFICE = '042-543-1723';
  D.TEL = '01034111723';
  D.TEL_OFFICE = '0425431723';
  D.ADDR = '대전광역시 유성구 도안대로 311, 더샵 도안트위넌스 2단지 상가 104호';
  D.HOME = 'https://dodam.daejeon.kr/';
  D.APP = 'https://a01034111723-dev.github.io/dodam-daejeon-apt/';
  D.BLOG = 'https://blog.naver.com/nma86';
  D.KAKAO = 'https://open.kakao.com/o/sXzVAy0b';
  D.YT = 'https://www.youtube.com/@dodam-namsojang';
  D.SHEET = 'https://docs.google.com/spreadsheets/d/1HRxZnA-RzGdVjPflwR13CTRD8D_M33Uj0nauvPNymlw/edit';
  D.WD = ['일', '월', '화', '수', '목', '금', '토'];

  /* ---------- 기본 ---------- */
  D.esc = function (v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  D.parseDate = function (s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  };

  D.dateLabel = function (s) {
    var d = D.parseDate(s);
    if (!d) return s ? D.esc(s) : '';
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + D.WD[d.getDay()] + ')';
  };

  D.todayLabel = function () {
    var d = new Date();
    return d.getFullYear() + '.' + (d.getMonth() + 1) + '.' + d.getDate();
  };

  D.dday = function (due) {
    var d = D.parseDate(due);
    if (!d) return '';
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var diff = Math.round((d - today) / 86400000);
    if (diff === 0) return 'D-day';
    if (diff > 0) return 'D-' + diff;
    return 'D+' + Math.abs(diff);
  };

  D.comma = function (n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  /* 만 원 단위 숫자 → "1억 2,345만 원" */
  D.manwon = function (n) {
    var neg = n < 0;
    n = Math.abs(Math.round(n));
    var eok = Math.floor(n / 10000);
    var man = n % 10000;
    var out = [];
    if (eok) out.push(eok + '억');
    if (man) out.push(D.comma(man) + '만');
    if (!out.length) return '0원';
    return (neg ? '-' : '') + out.join(' ') + ' 원';
  };

  D.parseNum = function (v) {
    var s = String(v == null ? '' : v).replace(/[,\s원]/g, '').replace(/[^0-9.\-]/g, '');
    if (s === '' || s === '-' || s === '.') return null;
    var n = parseFloat(s);
    return isFinite(n) ? n : null;
  };

  /* ---------- 토스트 · 복사 ---------- */
  D.toast = function (msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    requestAnimationFrame(function () { el.classList.add('show'); });
    clearTimeout(D.toast._t);
    D.toast._t = setTimeout(function () {
      el.classList.remove('show');
      setTimeout(function () { el.hidden = true; }, 220);
    }, 2100);
  };

  D.copyText = function (text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;left:-1000px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      ok ? resolve() : reject(new Error('copy failed'));
    });
  };

  D.copyThen = function (text, okMsg) {
    return D.copyText(text).then(function () {
      D.toast(okMsg || '복사했습니다');
    }).catch(function () {
      window.prompt('아래 내용을 복사해 주세요', text);
    });
  };

  D.getJSON = function (url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  };

  D.store = {
    get: function (key) {
      try {
        var raw = localStorage.getItem(key);
        var arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
      } catch (e) { return []; }
    },
    set: function (key, arr) {
      try { localStorage.setItem(key, JSON.stringify(arr)); } catch (e) {}
    }
  };

  D.baseUrl = function () {
    var u = new URL(location.href);
    u.search = '';
    u.hash = '';
    return u.origin + u.pathname;
  };

  D.guideUrl = function (type) {
    return D.baseUrl() + '?type=' + encodeURIComponent(type);
  };

  D.customerUrl = function (tok, view) {
    var u = D.baseUrl() + '?c=' + encodeURIComponent(tok);
    return view ? u + '&view=' + view : u;
  };

  D.sheetUrl = D.SHEET;

  /* ---------- 아이콘 ---------- */
  function svg(path, extra) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"' + (extra ? ' ' + extra : '') + '>' + path + '</svg>';
  }
  D.ico = {
    phone: svg('<path d="M6.6 3.5c.6-.6 1.6-.5 2.1.2l1.9 2.7c.4.6.3 1.4-.2 1.9l-1 1c-.2.2-.3.6-.2.9.8 2 2.4 3.6 4.4 4.4.3.1.7 0 .9-.2l1-1c.5-.5 1.3-.6 1.9-.2l2.7 1.9c.7.5.8 1.5.2 2.1l-1.4 1.4c-.9.9-2.2 1.3-3.4 1C10.6 18.4 5.6 13.4 4.4 8.3c-.3-1.2.1-2.5 1-3.4z"/>'),
    sms: svg('<path d="M21 11.5c0 4.1-4 7.4-9 7.4-1 0-2-.1-2.9-.4L4 20l1.5-3.1C4 15.7 3 13.7 3 11.5 3 7.4 7 4.1 12 4.1s9 3.3 9 7.4Z"/>'),
    chat: svg('<path d="M20.5 11.4c0 4.3-3.9 7.6-8.7 7.6-1 0-1.9-.1-2.8-.4L5 20.4l1.3-3.1a7.1 7.1 0 0 1-1.8-4.6c0-4.2 3.9-7.6 8.7-7.6s7.3 3.2 7.3 6.3Z"/>'),
    arrow: svg('<path d="M5 12h13m0 0-5-5m5 5-5 5"/>'),
    check: svg('<path d="m5 12.6 4.4 4.4L19 7.4"/>'),
    copy: svg('<rect x="9" y="9" width="11" height="11" rx="2.4"/><path d="M15 5.8A2.4 2.4 0 0 0 12.6 3.4H6.4A2.4 2.4 0 0 0 4 5.8v6.2A2.4 2.4 0 0 0 6.4 14"/>'),
    link: svg('<path d="M10.4 13.6a4 4 0 0 0 5.7 0l2.6-2.6a4 4 0 0 0-5.7-5.7l-1.5 1.5"/><path d="M13.6 10.4a4 4 0 0 0-5.7 0l-2.6 2.6a4 4 0 0 0 5.7 5.7l1.5-1.5"/>'),
    home: svg('<path d="M4 10.6 12 4l8 6.6V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/>'),
    chart: svg('<path d="M4 19V5m0 14h16"/><path d="M8 15.5v-4M12.5 15.5V8M17 15.5v-6"/>'),
    sheet: svg('<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M4 9h16M4 14.5h16M10 3.5V20"/>'),
    calendar: svg('<rect x="3.5" y="5.5" width="17" height="15" rx="2.4"/><path d="M8 3.5v4M16 3.5v4M3.5 10.5h17"/>'),
    play: svg('<circle cx="12" cy="12" r="9"/><path d="M10 8.6 16 12l-6 3.4z"/>'),
    blog: svg('<path d="M5 4.5h9.5L19 9v10.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-14a1 1 0 0 1 1-1z"/><path d="M14 4.5V9h4.5M8 12.5h7M8 16.5h5"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'),
    reset: svg('<path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4"/><path d="M4.5 4.5V9H9"/>'),
    pin: svg('<path d="M12 21s6.5-6 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15 12 21 12 21z"/><circle cx="12" cy="10.4" r="2.2"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.6V12l3 1.8"/>'),
    shield: svg('<path d="M12 3.5 19 6v5.6c0 4.4-3 7.6-7 8.9-4-1.3-7-4.5-7-8.9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>'),
    doc: svg('<path d="M6 3.5h8L18.5 8v12.5H6z"/><path d="M14 3.5V8h4.5M9 12.5h6M9 16h4"/>'),
    key: svg('<circle cx="8.4" cy="8.4" r="4.4"/><path d="m11.6 11.6 8 8M17 17l2-2M15 15l2-2"/>'),
    won: svg('<circle cx="12" cy="12" r="8.6"/><path d="m8 8.4 2 7.2 2-5.4 2 5.4 2-7.2"/>'),
    info: svg('<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5.4"/><circle cx="12" cy="7.9" r=".9" fill="currentColor" stroke="none"/>'),
    back: svg('<path d="M19 12H6m0 0 5-5m-5 5 5 5"/>'),
    print: svg('<path d="M7 9V3.5h10V9"/><rect x="4" y="9" width="16" height="7.5" rx="1.8"/><path d="M7 14.5h10v6H7z"/>')
  };
})();
