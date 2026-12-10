/* 도담부동산 · 매매 계약안심 가이드
   – 단계 표시 · 준비물 체크(이 기기 저장) · 인쇄 · 앱 설치 · 링크 공유
   콘텐츠는 index.html에 그대로 담겨 있고, 이 파일은 화면 동작만 맡습니다. */
(function () {
  'use strict';

  var STORE_KEY = 'dodam-sale-guide:v1';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var state = { stage: 0, checks: {} };
  try {
    var saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    if (saved && typeof saved === 'object') {
      state.stage = Number(saved.stage) || 0;
      state.checks = saved.checks && typeof saved.checks === 'object' ? saved.checks : {};
    }
  } catch (e) { /* 저장소를 막아 둔 브라우저면 그냥 동작만 */ }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  /* ── 01 지금 내 단계 ─────────────────────── */
  var timeline = $('#timeline');
  var stageRow = $('#stageRow');
  var stageClear = $('#stageClear');

  function renderStage() {
    if (!timeline) return;
    $$('.step', timeline).forEach(function (step) {
      var no = Number(step.getAttribute('data-step'));
      step.classList.toggle('is-now', state.stage > 0 && no === state.stage);
      step.classList.toggle('is-done', state.stage > 0 && no < state.stage);
    });
    if (stageRow) {
      $$('.stage-btn', stageRow).forEach(function (b) {
        b.setAttribute('aria-pressed', String(Number(b.getAttribute('data-stage')) === state.stage));
      });
    }
    if (stageClear) stageClear.hidden = !state.stage;
  }

  if (stageRow) {
    $$('.stage-btn', stageRow).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var n = Number(btn.getAttribute('data-stage'));
        state.stage = state.stage === n ? 0 : n;
        save(); renderStage();
        var target = timeline && $('.step[data-step="' + state.stage + '"]', timeline);
        if (target && state.stage) target.scrollIntoView({ block: 'center', behavior: 'smooth' });
      });
    });
  }
  if (stageClear) {
    stageClear.addEventListener('click', function () {
      state.stage = 0; save(); renderStage();
    });
  }
  renderStage();

  /* ── 03 준비물 체크리스트 ─────────────────── */
  var list = $('#checkList');
  var boxes = list ? $$('input[type=checkbox]', list) : [];
  var progressNum = $('#progressNum');
  var progressLabel = $('#progressLabel');
  var progressFill = $('#progressFill');
  var progressBar = $('#progressBar');
  var resetBtn = $('#resetBtn');

  function updateProgress() {
    var total = boxes.length, done = 0;
    boxes.forEach(function (cb) {
      var key = cb.getAttribute('data-key');
      if (state.checks[key]) { cb.checked = true; done++; } else { cb.checked = false; }
    });
    var pct = total ? Math.round((done / total) * 100) : 0;
    if (progressNum) progressNum.textContent = done + ' / ' + total;
    if (progressLabel) {
      if (done === 0) progressLabel.textContent = '준비물을 체크해 보세요';
      else if (done < total) progressLabel.textContent = '잘하고 있어요 · ' + pct + '% 준비 완료';
      else progressLabel.textContent = '준비 완료 · 잔금일 하루 전에 한 번 더 확인하세요';
    }
    if (progressFill) progressFill.style.width = pct + '%';
    if (progressBar) {
      progressBar.setAttribute('aria-valuenow', String(pct));
      progressBar.setAttribute('aria-valuetext', done + '개 중 ' + total + '개 완료');
    }
  }

  boxes.forEach(function (cb) {
    cb.addEventListener('change', function () {
      var key = cb.getAttribute('data-key');
      if (cb.checked) state.checks[key] = true;
      else delete state.checks[key];
      save(); updateProgress();
    });
  });
  updateProgress();

  if (resetBtn) {
    var armed = false, armTimer = null;
    var disarm = function () {
      armed = false;
      resetBtn.classList.remove('is-armed');
      resetBtn.textContent = '체크 초기화';
      clearTimeout(armTimer);
    };
    resetBtn.addEventListener('click', function () {
      if (!armed) {
        armed = true;
        resetBtn.classList.add('is-armed');
        resetBtn.textContent = '한 번 더 누르면 초기화';
        clearTimeout(armTimer);
        armTimer = setTimeout(disarm, 3200);
        return;
      }
      state.checks = {};
      save(); updateProgress(); disarm();
    });
  }

  /* ── 인쇄 · PDF ──────────────────────────── */
  var printBtn = $('#printBtn');
  var closedForPrint = [];
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      $$('details.acc').forEach(function (d) { d.open = true; });
      window.print();
    });
  }
  window.addEventListener('beforeprint', function () {
    closedForPrint = [];
    $$('details.acc').forEach(function (d) {
      if (!d.open) { closedForPrint.push(d); d.open = true; }
    });
  });
  window.addEventListener('afterprint', function () {
    closedForPrint.forEach(function (d) { d.open = false; });
    closedForPrint = [];
  });

  /* ── 맨 위로 ─────────────────────────────── */
  var toTop = $('#toTop');
  if (toTop) {
    toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    var onScroll = function () { toTop.classList.toggle('show', window.scrollY > 700); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── 앱 설치 (PWA) ───────────────────────── */
  var deferredPrompt = null;
  var lastFocus = null;
  var sheet = $('#installSheet');

  function isStandalone() {
    return (window.matchMedia && (window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches)) || navigator.standalone === true;
  }

  function uaInfo() {
    var ua = navigator.userAgent || '';
    return {
      iOS: /iPad|iPhone|iPod/.test(ua) || (ua.indexOf('Mac') > -1 && 'ontouchend' in document),
      android: /Android/.test(ua),
      inApp: /KAKAOTALK|NAVER|Instagram|FBAN|FBAV|Line\//i.test(ua)
    };
  }

  function installBodyHtml() {
    var os = uaInfo();
    if (isStandalone()) {
      return '<p>이미 홈 화면 앱으로 실행 중입니다. 이 안내 창은 닫으셔도 됩니다.</p>' +
        '<div class="note">주소창 없이 전체 화면으로 열리고, 인터넷이 잠시 끊겨도 마지막으로 본 가이드와 체크리스트를 그대로 보여 드립니다.</div>';
    }
    if (os.inApp) {
      return '<p>지금은 카카오톡·네이버 같은 앱 안에서 열린 상태라 홈 화면 추가가 제한될 수 있습니다.</p>' +
        '<div class="note">오른쪽 위 <b>⋯</b> → <b>다른 브라우저로 열기</b>(또는 Safari로 열기)를 누른 뒤 아래 순서대로 해 주세요.</div>' +
        '<p class="os-title">안드로이드 Chrome</p><ol class="steps"><li>오른쪽 위 <b>⋮</b> 메뉴</li><li><b>앱 설치</b> 또는 <b>홈 화면에 추가</b></li></ol>' +
        '<p class="os-title">아이폰 Safari</p><ol class="steps"><li>화면 아래 <b>공유</b> 버튼(□↑)</li><li><b>홈 화면에 추가</b></li></ol>';
    }
    if (os.iOS) {
      return '<p>Safari로 이 페이지를 열고 아래 순서대로 눌러 주세요.</p>' +
        '<ol class="steps"><li>화면 아래 <b>공유</b> 버튼(□↑)을 누릅니다.</li>' +
        '<li>목록을 내려 <b>홈 화면에 추가</b>를 누릅니다.</li>' +
        '<li>오른쪽 위 <b>추가</b>를 누르면 끝.</li></ol>' +
        '<div class="note">아이폰은 Safari에서만 홈 화면 추가가 됩니다. Chrome·네이버 앱에서는 먼저 Safari로 열어 주세요.</div>';
    }
    if (os.android) {
      return '<p>Chrome에서 아래 순서대로 눌러 주세요.</p>' +
        '<ol class="steps"><li>오른쪽 위 <b>⋮</b> 메뉴를 엽니다.</li>' +
        '<li><b>앱 설치</b> 또는 <b>홈 화면에 추가</b>를 누릅니다.</li>' +
        '<li><b>설치</b>를 누르면 홈 화면에 아이콘이 생깁니다.</li></ol>' +
        '<div class="note">메뉴에 설치 항목이 없으면 Chrome을 최신 버전으로 업데이트한 뒤 다시 시도해 주세요.</div>';
    }
    return '<p>브라우저 메뉴에서 설치할 수 있습니다.</p>' +
      '<ol class="steps"><li>주소창 오른쪽의 <b>설치</b> 아이콘을 누르거나</li>' +
      '<li>메뉴(⋮) → <b>앱 설치</b>를 선택합니다.</li></ol>' +
      '<div class="note">휴대폰에서는 Chrome(안드로이드) 또는 Safari(아이폰)로 열면 홈 화면에 추가할 수 있습니다.</div>';
  }

  function openSheet() {
    if (!sheet) return;
    var body = $('#installBody');
    if (body) body.innerHTML = installBodyHtml();
    lastFocus = document.activeElement;
    sheet.hidden = false;
    document.body.style.overflow = 'hidden';
    var close = $('.sheet-close', sheet);
    if (close) close.focus();
  }

  function closeSheet() {
    if (!sheet || sheet.hidden) return;
    sheet.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  (function bindInstall() {
    var btn = $('#installBtn');
    if (!btn || !sheet) return;
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredPrompt = e;
    });
    btn.addEventListener('click', function () {
      if (deferredPrompt) {
        var prompt = deferredPrompt;
        deferredPrompt = null;
        prompt.prompt();
        prompt.userChoice.then(function (choice) {
          if (!(choice && choice.outcome === 'accepted')) openSheet();
        }).catch(openSheet);
        return;
      }
      openSheet();
    });
    sheet.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== sheet) {
        if (t.getAttribute && t.hasAttribute('data-close')) { closeSheet(); return; }
        t = t.parentNode;
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !sheet.hidden) closeSheet();
    });
    window.addEventListener('appinstalled', function () {
      deferredPrompt = null;
      closeSheet();
    });
  })();

  /* ── 링크 보내기 · 주소 복사 ──────────────── */
  var TOAST_MSG = '링크가 복사됐어요. 카톡·문자에 붙여넣기 하세요';

  function toast(msg) {
    var el = $('#shareToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'shareToast';
      el.className = 'share-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(function () { el.classList.remove('show'); }, 3000);
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.left = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok ? Promise.resolve() : Promise.reject(new Error('copy-failed'));
  }

  function writeClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }

  function infoOf(el) {
    return {
      url: el.getAttribute('data-share-url') || location.href,
      title: el.getAttribute('data-share-title') || document.title,
      text: el.getAttribute('data-share-text') || ''
    };
  }

  function copyOnly(el) {
    var info = infoOf(el);
    writeClipboard(info.url).then(function () {
      toast(TOAST_MSG);
    }).catch(function () {
      window.prompt('아래 주소를 복사해 카톡·문자에 붙여넣기 하세요', info.url);
    });
  }

  function share(el) {
    var info = infoOf(el);
    if (typeof navigator.share === 'function') {
      var payload = { title: info.title, url: info.url };
      if (info.text) payload.text = info.text;
      try {
        navigator.share(payload).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          copyOnly(el);
        });
      } catch (e) { copyOnly(el); }
      return;
    }
    copyOnly(el);
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== document) {
      if (t.hasAttribute && t.hasAttribute('data-share-copy')) {
        e.preventDefault(); copyOnly(t); return;
      }
      if (t.hasAttribute && t.hasAttribute('data-share')) {
        e.preventDefault(); share(t); return;
      }
      t = t.parentNode;
    }
  });

  /* ── 서비스 워커 (오프라인 열람) ──────────── */
  if ('serviceWorker' in navigator) {
    var hadController = !!navigator.serviceWorker.controller;
    var reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadController || reloading) return;
      reloading = true;
      window.location.reload();
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
        reg.update().catch(function () {});
      }).catch(function () { /* 오프라인 미지원 브라우저 */ });
    });
  }
})();
