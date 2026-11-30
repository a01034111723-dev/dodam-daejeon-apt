/* 도담부동산 · 계약진행현황판 */
(function () {
  'use strict';

  var app = document.getElementById('app');
  var foot = document.getElementById('foot');
  var footUpdated = document.getElementById('footUpdated');
  var modePill = document.getElementById('modePill');
  var brandSub = document.getElementById('brandSub');
  var toastEl = document.getElementById('toast');

  var PHONE = '010-3411-1723';
  var TEL = '01034111723';
  var WD = ['일', '월', '화', '수', '목', '금', '토'];
  var STORE_PREFIX = 'dodam.status.check.';

  var params = new URLSearchParams(location.search);
  var token = (params.get('c') || '').trim();

  /* ---------- helpers ---------- */
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }

  function dateLabel(s) {
    var d = parseDate(s);
    if (!d) return s ? esc(s) : '';
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + WD[d.getDay()] + ')';
  }

  function todayLabel() {
    var d = new Date();
    return d.getFullYear() + '.' + (d.getMonth() + 1) + '.' + d.getDate();
  }

  function dday(due) {
    var d = parseDate(due);
    if (!d) return '';
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var diff = Math.round((d - today) / 86400000);
    if (diff === 0) return 'D-day';
    if (diff > 0) return 'D-' + diff;
    return 'D+' + Math.abs(diff);
  }

  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    requestAnimationFrame(function () { toastEl.classList.add('show'); });
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      toastEl.classList.remove('show');
      setTimeout(function () { toastEl.hidden = true; }, 220);
    }, 1900);
  }

  function customerUrl(tok) {
    var u = new URL(location.href);
    u.search = '';
    u.hash = '';
    u.searchParams.set('c', tok);
    return u.toString();
  }

  function copyText(text) {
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
      ok ? resolve() : reject(new Error('복사 실패'));
    });
  }

  function storeChecks(tok) {
    try {
      var raw = localStorage.getItem(STORE_PREFIX + tok);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function persistChecks(tok, arr) {
    try { localStorage.setItem(STORE_PREFIX + tok, JSON.stringify(arr)); } catch (e) {}
  }

  /* ---------- views ---------- */
  function renderError(title, body, withCall) {
    app.innerHTML =
      '<section class="err">' +
      '<div class="err-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8v5"/><circle cx="12" cy="16.4" r=".8" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="9.2"/></svg></div>' +
      '<h1>' + esc(title) + '</h1>' +
      '<p>' + body + '</p>' +
      (withCall
        ? '<a class="btn btn-call" href="tel:' + TEL + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5c.6-.6 1.6-.5 2.1.2l1.9 2.7c.4.6.3 1.4-.2 1.9l-1 1c-.2.2-.3.6-.2.9.8 2 2.4 3.6 4.4 4.4.3.1.7 0 .9-.2l1-1c.5-.5 1.3-.6 1.9-.2l2.7 1.9c.7.5.8 1.5.2 2.1l-1.4 1.4c-.9.9-2.2 1.3-3.4 1C10.6 18.4 5.6 13.4 4.4 8.3c-.3-1.2.1-2.5 1-3.4z"/></svg>도담부동산에 전화</a>'
        : '') +
      '</section>';
    foot.hidden = false;
    footUpdated.textContent = '도담부동산 · 대표 남미애 · ' + PHONE;
  }

  function stepMarkInner(step, i) {
    if (step.state === 'done') {
      return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.6 4.4 4.4L19 7.4"/></svg>';
    }
    return String(i + 1);
  }

  function renderBoard(d, tok) {
    var steps = d.steps || [];
    var total = steps.length;
    var doneCount = steps.filter(function (s) { return s.state === 'done'; }).length;
    var activeIdx = -1;
    steps.forEach(function (s, i) { if (s.state === 'active' && activeIdx < 0) activeIdx = i; });
    var active = activeIdx >= 0 ? steps[activeIdx] : null;

    var donePct = total ? (doneCount / total) * 100 : 0;
    var activePct = activeIdx >= 0 && total ? (0.55 / total) * 100 : 0;

    var checks = storeChecks(tok);
    var checkIds = (d.checklist || []).map(function (c) { return c.id; });
    checks = checks.filter(function (id) { return checkIds.indexOf(id) >= 0; });
    var checkedCount = checks.length;

    var stepsHtml = steps.map(function (s, i) {
      var state = s.state === 'done' ? 'done' : (s.state === 'active' ? 'active' : 'todo');
      var badge = state === 'done'
        ? '<span class="badge done">완료</span>'
        : (state === 'active'
          ? '<span class="badge active">진행중' + (s.due ? ' · ' + esc(dday(s.due)) : '') + '</span>'
          : '<span class="badge">예정</span>');

      var metaBits = [];
      if (state === 'done' && s.date) metaBits.push(dateLabel(s.date) + ' 완료');
      if (state !== 'done' && s.due) metaBits.push((state === 'active' ? '기한 ' : '예정 ') + dateLabel(s.due));
      if (state !== 'done' && !s.due && s.desc2) metaBits.push(esc(s.desc2));

      var tasksHtml = '';
      if (state === 'active' && s.tasks && s.tasks.length) {
        tasksHtml = '<ul class="step-tasks">' + s.tasks.map(function (t) {
          return '<li>' + esc(t) + '</li>';
        }).join('') + '</ul>';
      }

      return '<li class="step ' + state + '">' +
        '<span class="step-mark">' + stepMarkInner(s, i) + '</span>' +
        '<div class="step-head"><h3 class="step-title">' + esc(s.title) + '</h3>' + badge + '</div>' +
        (metaBits.length ? '<p class="step-meta">' + metaBits.join(' · ') + '</p>' : '') +
        (s.desc ? '<p class="step-desc">' + esc(s.desc) + '</p>' : '') +
        tasksHtml +
        '</li>';
    }).join('');

    var chkHtml = (d.checklist || []).map(function (c) {
      var on = checks.indexOf(c.id) >= 0;
      return '<li class="chk-item' + (on ? ' checked' : '') + '" data-id="' + esc(c.id) + '" role="checkbox" tabindex="0" aria-checked="' + (on ? 'true' : 'false') + '">' +
        '<span class="chk-box" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12.6 4.4 4.4L19 7.4"/></svg></span>' +
        '<span class="chk-body"><span class="chk-label">' + esc(c.label) + '</span>' +
        (c.note ? '<span class="chk-note">' + esc(c.note) + '</span>' : '') +
        '</span></li>';
    }).join('');

    var chkTotal = (d.checklist || []).length;
    var chkPct = chkTotal ? Math.round((checkedCount / chkTotal) * 100) : 0;

    var priceCells = [
      ['계약일', d.contractDate ? dateLabel(d.contractDate) : '–'],
      ['매매금액', d.price || '–'],
      ['거래 종류', d.type || '–'],
      ['담당', '남미애 대표']
    ].map(function (p) {
      return '<div class="prop-cell"><dt>' + esc(p[0]) + '</dt><dd>' + esc(p[1]) + '</dd></div>';
    }).join('');

    var memoLines = ((d.memo && d.memo.lines) || []).map(function (l) {
      return '<li>' + l + '</li>';
    }).join('');

    var nowLine = active
      ? '지금은 <b>' + esc(active.title) + '</b>' + (active.due ? ' · ' + esc(dday(active.due)) : '')
      : '계약이 모두 마무리되었습니다';

    app.innerHTML =
      '<section class="hero">' +
        '<p class="eyebrow">계약 진행 현황 · ' + esc(todayLabel()) + ' 기준</p>' +
        '<h1><span class="name">' + esc(d.customer) + '</span> 님의<br>계약 진행 상황</h1>' +
        '<p class="hero-sub">' + esc(d.greeting || '도담부동산이 진행 상황을 정리해 두었습니다. 궁금한 점은 언제든 연락 주세요.') + '</p>' +
      '</section>' +

      '<section class="card prop">' +
        '<div class="prop-top">' +
          '<div>' +
            '<h2 class="prop-name">' + esc(d.property) + '</h2>' +
            '<p class="prop-loc">' + (d.loc ? '<span class="nw">' + esc(d.loc) + '</span>' : '') + (d.unit ? '<span class="nw ' + (d.loc ? 'loc-sub' : '') + '">' + esc(d.unit) + '</span>' : '') + '</p>' +
          '</div>' +
          '<span class="prop-tag">' + esc([d.type, d.trade].filter(Boolean).join(' ')) + '</span>' +
        '</div>' +
        '<dl class="prop-grid">' + priceCells + '</dl>' +
      '</section>' +

      '<section class="card prog">' +
        '<div class="card-head"><h2 class="card-title">진행 단계<small>총 ' + total + '단계</small></h2>' +
          '<span class="prog-count"><b>' + doneCount + '<span class="t">/' + total + '</span></b> 완료</span></div>' +
        '<div class="prog-now"><span class="dot"></span><p>' + nowLine + '</p></div>' +
        '<div class="bar" aria-hidden="true">' +
          '<span class="bar-done" style="width:' + donePct.toFixed(2) + '%"></span>' +
          '<span class="bar-active" style="width:' + activePct.toFixed(2) + '%"></span>' +
        '</div>' +
        '<ol class="steps" aria-label="진행 단계">' + stepsHtml + '</ol>' +
      '</section>' +

      '<section class="card chk">' +
        '<div class="card-head"><h2 class="card-title">고객 준비물<small>체크해 두세요</small></h2>' +
          '<span class="chk-meter"><span class="ring" style="--p:' + chkPct + '"><span>' + chkPct + '</span></span>' +
          checkedCount + ' / ' + chkTotal + '</span></div>' +
        (d.checklistNote ? '<p class="chk-note" style="margin:7px 0 0">' + esc(d.checklistNote) + '</p>' : '') +
        '<ul class="chk-list">' + chkHtml + '</ul>' +
        '<div class="chk-foot">' +
          '<p class="chk-hint">체크 상태는 이 휴대폰에만 저장됩니다.<br>준비물은 방문 전날 한 번 더 확인해 주세요.</p>' +
          '<button class="link-btn" type="button" id="chkReset">체크 초기화</button>' +
        '</div>' +
      '</section>' +

      '<section class="card memo">' +
        '<div class="card-head"><h2 class="card-title">도담부동산 안내</h2></div>' +
        '<ul>' + memoLines + '</ul>' +
        '<p class="memo-sign">' + esc((d.memo && d.memo.sign) || '도담부동산 · 대표 남미애') + '</p>' +
      '</section>' +

      '<section class="contact">' +
        '<div class="contact-top">' +
          '<span class="contact-avatar">남</span>' +
          '<div class="contact-who"><strong>도담부동산 남미애 대표</strong><span>대전 도안신도시 · 아파트·분양권 전문</span></div>' +
        '</div>' +
        '<p class="contact-msg">진행 일정이 바뀌거나 서류 준비가 어려우시면 방문 전에 알려 주세요. 일정을 다시 맞춰 드리겠습니다.</p>' +
        '<div class="contact-btns">' +
          '<a class="btn btn-call" href="tel:' + TEL + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5c.6-.6 1.6-.5 2.1.2l1.9 2.7c.4.6.3 1.4-.2 1.9l-1 1c-.2.2-.3.6-.2.9.8 2 2.4 3.6 4.4 4.4.3.1.7 0 .9-.2l1-1c.5-.5 1.3-.6 1.9-.2l2.7 1.9c.7.5.8 1.5.2 2.1l-1.4 1.4c-.9.9-2.2 1.3-3.4 1C10.6 18.4 5.6 13.4 4.4 8.3c-.3-1.2.1-2.5 1-3.4z"/></svg>전화 <span class="num">' + PHONE + '</span></a>' +
          '<a class="btn btn-sms" href="sms:' + TEL + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5c0 4.1-4 7.4-9 7.4-1 0-2-.1-2.9-.4L4 20l1.5-3.1C4 15.7 3 13.7 3 11.5 3 7.4 7 4.1 12 4.1s9 3.3 9 7.4Z"/></svg>문자 보내기</a>' +
        '</div>' +
      '</section>';

    foot.hidden = false;
    footUpdated.textContent = '자료 갱신 ' + (d.updated ? dateLabel(d.updated) : todayLabel()) + ' · 고객 전용 페이지';
    brandSub.textContent = '계약 진행 현황';
    modePill.hidden = false;
    modePill.className = 'mode-pill';
    modePill.textContent = '고객 전용';

    /* checks */
    var list = app.querySelector('.chk-list');
    function syncMeter() {
      var on = list.querySelectorAll('.chk-item.checked').length;
      var pct = chkTotal ? Math.round((on / chkTotal) * 100) : 0;
      var meter = app.querySelector('.chk-meter');
      if (meter) {
        meter.innerHTML = '<span class="ring" style="--p:' + pct + '"><span>' + pct + '</span></span>' + on + ' / ' + chkTotal;
      }
    }

    function toggle(item) {
      var id = item.getAttribute('data-id');
      var on = !item.classList.contains('checked');
      item.classList.toggle('checked', on);
      item.setAttribute('aria-checked', on ? 'true' : 'false');
      var arr = storeChecks(tok);
      var idx = arr.indexOf(id);
      if (on && idx < 0) arr.push(id);
      if (!on && idx >= 0) arr.splice(idx, 1);
      persistChecks(tok, arr);
      syncMeter();
    }

    list.addEventListener('click', function (e) {
      var item = e.target.closest ? e.target.closest('.chk-item') : null;
      if (item) toggle(item);
    });
    list.addEventListener('keydown', function (e) {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      var item = e.target.closest ? e.target.closest('.chk-item') : null;
      if (item) { e.preventDefault(); toggle(item); }
    });

    var reset = document.getElementById('chkReset');
    if (reset) {
      reset.addEventListener('click', function () {
        if (!window.confirm('체크한 준비물을 모두 해제할까요?')) return;
        persistChecks(tok, []);
        Array.prototype.forEach.call(list.querySelectorAll('.chk-item.checked'), function (el) {
          el.classList.remove('checked');
          el.setAttribute('aria-checked', 'false');
        });
        syncMeter();
        toast('체크를 초기화했습니다');
      });
    }
  }

  function renderDemo(index) {
    var samples = (index && index.samples) || [];
    var cards = samples.map(function (s, i) {
      return '<article class="demo-card">' +
        '<div class="demo-top">' +
          '<div><p class="demo-who">' + esc(s.customer) + ' 님<span>' + esc(s.deal || '') + '</span></p>' +
          '<p class="demo-prop">' + esc(s.property) + ' · ' + esc(s.type || '') + '</p></div>' +
          '<span class="demo-no">샘플 ' + (i + 1) + '</span>' +
        '</div>' +
        '<div class="demo-step">' +
          '<span class="k">현재 단계</span>' +
          '<span class="v">' + esc(s.stepNo) + '. ' + esc(s.stepTitle) + '</span>' +
          (s.due ? '<span class="dday">' + esc(dday(s.due)) + '</span>' : '') +
        '</div>' +
        '<div class="demo-btns">' +
          '<a class="btn btn-open" href="?c=' + encodeURIComponent(s.token) + '">현황판 열기' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m0 0-5-5m5 5-5 5"/></svg></a>' +
          '<button class="btn btn-copy" type="button" data-copy="' + esc(s.token) + '">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.4"/><path d="M15 5.8A2.4 2.4 0 0 0 12.6 3.4H6.4A2.4 2.4 0 0 0 4 5.8v6.2A2.4 2.4 0 0 0 6.4 14"/></svg>' +
            '링크 복사</button>' +
        '</div>' +
      '</article>';
    }).join('');

    app.innerHTML =
      '<section class="hero demo-hero">' +
        '<p class="eyebrow">시연 · 관리용 화면</p>' +
        '<h1>계약진행현황판<br><span class="name">샘플 2건</span></h1>' +
        '<p class="hero-sub">고객에게는 이 화면이 아니라 <b>고객 전용 링크</b>만 보냅니다. 링크를 받은 고객에게는 본인 현황판만 표시됩니다.</p>' +
      '</section>' +
      cards +
      '<section class="guide">' +
        '<h3>이렇게 쓰시면 됩니다</h3>' +
        '<ol>' +
          '<li><b>링크 복사</b>를 눌러 고객에게 문자로 보내세요. 고객마다 링크가 다릅니다.</li>' +
          '<li>고객은 진행 단계와 준비물을 확인하고, 준비물은 직접 체크해 둘 수 있습니다.</li>' +
          '<li>진행 단계·일정이 바뀌면 알려 주세요. 해당 고객 화면만 고쳐 드립니다.</li>' +
        '</ol>' +
      '</section>' +
      '<p class="notice">아래 2건은 화면 확인용 <b>가상 샘플</b>입니다. 실제 고객 이름·연락처·매물 정보는 들어 있지 않습니다. ‘현황판 열기’로 고객이 보는 화면을 먼저 확인해 보세요.</p>' +
      '<section class="contact">' +
        '<div class="contact-top"><span class="contact-avatar">남</span>' +
          '<div class="contact-who"><strong>도담부동산 남미애 대표</strong><span>대전 도안신도시 · 아파트·분양권 전문</span></div></div>' +
        '<p class="contact-msg">현황판에 올릴 실제 계약 건과 일정을 알려 주시면 고객별 링크를 만들어 드립니다.</p>' +
        '<div class="contact-btns"><a class="btn btn-call" href="tel:' + TEL + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5c.6-.6 1.6-.5 2.1.2l1.9 2.7c.4.6.3 1.4-.2 1.9l-1 1c-.2.2-.3.6-.2.9.8 2 2.4 3.6 4.4 4.4.3.1.7 0 .9-.2l1-1c.5-.5 1.3-.6 1.9-.2l2.7 1.9c.7.5.8 1.5.2 2.1l-1.4 1.4c-.9.9-2.2 1.3-3.4 1C10.6 18.4 5.6 13.4 4.4 8.3c-.3-1.2.1-2.5 1-3.4z"/></svg>전화 <span class="num">' + PHONE + '</span></a></div>' +
      '</section>';

    foot.hidden = false;
    footUpdated.textContent = '자료 갱신 ' + (index && index.updated ? dateLabel(index.updated) : todayLabel()) + ' · 도담부동산 내부용';
    brandSub.textContent = '계약진행현황';
    modePill.hidden = false;
    modePill.className = 'mode-pill demo';
    modePill.textContent = '관리·시연용';
  }

  /* ---------- data ---------- */
  function getJSON(url) {
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  function loadDemo() {
    getJSON('data/index.json').then(renderDemo).catch(function () {
      renderError('현황판을 불러오지 못했습니다', '잠시 후 다시 시도해 주세요.<br>계속 같은 화면이 나오면 도담부동산으로 연락 주세요.', true);
    });
  }

  function loadCustomer(tok) {
    if (!/^[A-Za-z0-9_-]{4,40}$/.test(tok)) {
      renderError('링크를 확인해 주세요', '주소가 올바르지 않습니다.<br>문자로 받은 링크를 그대로 눌러 주세요.', true);
      return;
    }
    getJSON('data/' + encodeURIComponent(tok) + '.json').then(function (d) {
      if (!d || d.token !== tok) throw new Error('token');
      renderBoard(d, tok);
    }).catch(function () {
      renderError('현황판을 찾을 수 없습니다', '링크가 만료되었거나 주소가 바뀌었을 수 있습니다.<br>도담부동산으로 연락 주시면 새 링크를 보내 드립니다.', true);
    });
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-copy]') : null;
    if (!btn) return;
    e.preventDefault();
    var tok = btn.getAttribute('data-copy');
    copyText(customerUrl(tok)).then(function () {
      toast('고객 전용 링크를 복사했습니다');
    }).catch(function () {
      window.prompt('아래 주소를 복사해 주세요', customerUrl(tok));
    });
  });

  /* ---------- boot ---------- */
  if (token) {
    loadCustomer(token);
  } else if (params.has('c')) {
    /* ?c= 만 있고 값이 없는 경우 */
    renderError('링크를 확인해 주세요', '고객 전용 주소에 고객 번호가 없습니다.<br>문자로 받은 링크를 그대로 눌러 주세요.', true);
  } else {
    loadDemo();
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {});
    });
  }
})();
