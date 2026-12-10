/* 도담부동산 분양권 계약 안심 가이드 — 화면 로직
   · 분양권 전매 단독 화면(/guide/bunyang/)
   · 단계 타임라인 + '지금 내 단계' 표시
   · 용어 아코디언, 준비물 체크리스트(localStorage), 돈·세금 흐름
*/
(function () {
  'use strict';

  /* 하위 경로(/guide/bunyang/)에서는 window.DODAM_APP 으로
     한 유형만 골라 단독 화면으로 그린다(탭 없음). */
  var ALL_TYPES = ['bunyang'];
  var SINGLE = String(window.DODAM_APP || '').replace(/[^a-z]/g, '');
  if (ALL_TYPES.indexOf(SINGLE) === -1) SINGLE = '';
  var TYPES = SINGLE ? [SINGLE] : ALL_TYPES;
  var STORE_KEY = SINGLE ? 'dodam-contract-guide:' + SINGLE + ':v1' : 'dodam-contract-guide:v1';

  var DATA = {
    bunyang: {
      name: '분양권 전매',
      promise: '<b>분양권에서 가장 중요한 한 가지</b> — 내가 사는 것이 집이 아니라 "시행사와 맺은 계약을 이어받을 권리"라는 점. 원 계약서의 조건과 전매 가능 여부를 계약 전에 확인해야 합니다.',
      flowIntro: '분양권 전매는 <b>아직 준공되지 않은 집을 받을 권리</b>를 사는 일입니다. 집이 아니라 계약서 위의 권리를 사는 것이라서, 확인할 것이 조금 더 많습니다. 순서를 알고 가면 어렵지 않습니다.',
      termsIntro: '분양권에서 가장 많이 나오는 질문 여섯 가지입니다. 특히 1번(승계와 명의변경 순서)과 4번(전매 제한)은 계약 전에 꼭 확인하세요.',
      moneyIntro: '분양권은 <b>지금 내는 돈</b>과 <b>입주 때 내는 돈</b>이 나뉩니다. 이 구조를 알면 "왜 이 금액을 지금 주는지"가 보입니다.',
      steps: [
        {
          no: 1, short: '전매 계약', title: '전매 계약', when: '계약일',
          summary: '원 분양계약서와 대출·옵션·미납금을 확인하고 전매 계약을 맺습니다.',
          happens: [
            '분양계약서, 중도금 납입 내역, 대출 잔액, 유상옵션(발코니 확장 등)을 확인합니다.',
            '전매가가 "남은 분양가 + 프리미엄" 구조로 어떻게 되는지 항목별로 정리합니다.',
            '규제지역·주택 유형·계약 시점에 따른 전매 제한이 있는지 확인합니다.',
            '시행사에 명의변경이 가능한지, 수수료가 얼마인지 미리 물어봅니다.'
          ],
          point: '내가 사는 것은 집이 아니라 시행사와 맺은 계약을 이어받을 권리입니다. 원 계약서에 적힌 옵션·대출·입주 시기 조건이 그대로 따라옵니다.',
          safe: '전매 가능 여부와 명의변경 조건은 계약 전에 시행사에 직접 확인하세요. 명의변경이 안 되는 계약은 무효가 될 수 있습니다.',
          docs: ['분양계약서 원본', '중도금 납입 영수증', '대출 약정서', '신분증']
        },
        {
          no: 2, short: '승계·서류', title: '대출 승계 · 서류 준비', when: '계약 후 ~ 명의변경 전',
          summary: '은행 승계 심사를 먼저, 시행사 명의변경은 그다음입니다.',
          happens: [
            '매수인 명의로 중도금 대출을 승계할 수 있는지 은행 심사를 받습니다.',
            '시행사가 요구하는 명의변경 서류를 준비합니다.',
            '인지세, 명의변경 수수료, 승계 비용을 계산합니다.',
            '승계 실행일과 명의변경일을 같은 날로 맞춥니다.'
          ],
          point: '대출 승계는 은행 심사가 먼저, 명의변경은 시행사 접수가 그다음입니다. 순서를 바꾸면 대출이 확정되지 않은 채 명의만 넘어갈 수 있어요.',
          safe: '승계가 되지 않으면 계약을 정리할 수 있도록 특약을 넣고, 승계 실행일을 명의변경일과 맞추세요.',
          docs: ['승계 신청서', '소득·재직 서류', '인감도장', '주민등록등본']
        },
        {
          no: 3, short: '명의변경', title: '시행사 명의변경', when: '약속한 날 (시행사 방문)',
          summary: '매도인과 함께 방문해 명의변경을 접수하고, 변경된 계약서를 받습니다.',
          happens: [
            '매도인·매수인이 함께 시행사를 방문해 명의변경을 접수합니다.',
            '시행사가 미납 중도금·연체·전매 제한을 확인하고 승인합니다.',
            '명의변경 수수료를 납부합니다.',
            '분양계약서가 매수인 이름으로 다시 발급됩니다.'
          ],
          point: '명의변경이 접수되어야 법적으로 내 권리가 됩니다. 접수증과 변경된 계약서를 반드시 받아 두세요.',
          safe: '프리미엄은 명의변경 접수와 동시에 지급하는 것이 안전합니다. 먼저 보내고 나중에 접수하면 그 사이가 위험합니다.',
          docs: ['신분증', '인감도장', '계약서 원본', '명의변경 수수료']
        },
        {
          no: 4, short: '입주·잔금', title: '입주 · 잔금 · 등기', when: '입주 지정 기간',
          summary: '입주 때 분양가 잔금과 옵션비를 내고, 등기하며 취득세를 냅니다.',
          happens: [
            '입주 지정 기간에 분양가 잔금과 유상옵션 비용을 납부합니다.',
            '소유권 이전 등기를 하고 등기필증을 받습니다.',
            '취득세를 신고·납부합니다.',
            '하자·옵션 상태를 확인하고 입주합니다.'
          ],
          point: '분양권 상태에서는 아직 내 소유가 아니어서 취득세가 없습니다. 입주 후 소유권을 넘길 때 취득세를 냅니다.',
          safe: '입주 시점에 목돈이 한꺼번에 나갑니다. 잔금·옵션비·취득세를 미리 계산해 두세요.',
          docs: ['입주 안내문', '잔금 영수증', '등기 서류', '취득세 신고']
        }
      ],
      terms: [
        {
          q: '중도금 대출 승계와 명의변경은 어떤 순서로 하나요?',
          short: '은행 승계 심사 → 시행사 명의변경',
          why: '왜 필요할까요',
          body: [
            '먼저 매수인이 중도금 대출을 승계할 수 있는지 은행 심사를 받습니다. 소득·신용·기존 대출에 따라 한도가 달라집니다.',
            '승계가 확정되면 시행사에 명의변경을 신청합니다. 시행사는 전매 제한, 미납 중도금, 연체가 없는지 확인하고 승인합니다.',
            '명의변경일과 대출 승계 실행일을 같은 날로 맞추면 이자·연체 문제를 피할 수 있습니다.'
          ],
          facts: [['1순위', '은행 승계 심사'], ['2순위', '시행사 명의변경 접수'], ['같이 맞출 것', '승계 실행일 = 명의변경일']]
        },
        {
          q: '프리미엄과 분양가는 어떻게 계산하나요?',
          short: '전매가 = 남은 분양가 + 프리미엄 (+ 미납금·옵션)',
          why: '왜 필요할까요',
          body: [
            '분양권 가격은 "앞으로 낼 분양가 잔금"과 "프리미엄"으로 나뉩니다. 매도인에게 주는 돈은 보통 프리미엄과 이미 낸 중도금입니다.',
            '예를 들어 분양가 5억, 이미 낸 중도금 1억, 전매가 5억 5천이라면 — 매수인은 매도인에게 1억 5천(중도금 1억 + 프리미엄 5천)을 주고, 남은 4억은 입주 때 냅니다.',
            '미납 중도금, 연체료, 유상옵션 비용이 있으면 정산에 포함해야 합니다. 계약서에 항목별로 적어 두세요.'
          ],
          facts: [['매도인에게', '프리미엄 + 기납입 중도금'], ['시행사에', '남은 분양가 (입주 때)'], ['확인', '미납·연체·옵션 비용']]
        },
        {
          q: '인지세는 왜 반반씩 내나요?',
          short: '계약서를 함께 만든 두 사람이 나눠 내는 세금',
          why: '왜 필요할까요',
          body: [
            '인지세는 부동산 계약서 같은 과세문서에 붙이는 세금으로, 계약 당사자가 50%씩 부담합니다.',
            '원 분양계약서와 전매계약서 각각에 인지세가 붙을 수 있고, 금액은 계약 금액 구간에 따라 다릅니다.',
            '보통 계약서를 쓰는 자리에서 반반으로 정산합니다.'
          ]
        },
        {
          q: '분양권 전매 제한은 어떻게 확인하나요?',
          short: '지역·주택 유형·계약 시점에 따라 다릅니다',
          why: '왜 필요할까요',
          body: [
            '투기과열지구나 조정대상지역에서는 일정 기간 전매가 제한됩니다(예: 3년). 제한 기간이 지나야 명의변경이 됩니다.',
            '2026년 현재 대전 유성구의 규제 여부와 단지별 조건은 바뀔 수 있어, 계약 전에 시행사와 사무소에서 함께 확인해야 합니다.',
            '제한을 어기면 명의변경이 거부되거나 처벌 대상이 될 수 있습니다. 계약금을 먼저 보내기 전에 확인하세요.'
          ]
        },
        {
          q: '명의변경 수수료는 누가 내나요?',
          short: '보통 매수인 부담, 시행사 기준에 따름',
          why: '왜 필요할까요',
          body: [
            '시행사가 정한 명의변경 수수료가 있습니다(보통 수십만원 수준). 누가 낼지는 계약서에 정합니다.',
            '수수료 외에 인지세, 대출 승계 비용도 함께 계산해 두세요.',
            '수수료와 비용을 합친 금액을 계약 전에 미리 알아 두면, 막상 명의변경 날 당황하지 않습니다.'
          ]
        },
        {
          q: '분양권을 사면 취득세는 언제 내나요?',
          short: '입주 후 소유권을 넘길 때',
          why: '왜 필요할까요',
          body: [
            '분양권 상태에서는 아직 내 소유가 아니므로 취득세가 없습니다. 입주 후 잔금을 치르고 소유권 이전 등기를 할 때 냅니다.',
            '세율은 주택 수·가격·지역에 따라 다르고, 분양권을 여러 개 보유하면 중과 대상이 될 수 있습니다.',
            '입주 시점에 목돈이 한꺼번에 나오므로 미리 계산해 두는 것이 좋습니다.'
          ]
        }
      ],
      checks: [
        ['분양계약서 원본·사본', '옵션·입주 시기·특약까지 확인'],
        ['중도금 납입 영수증 (전체)', '미납·연체가 없는지'],
        ['중도금 대출 약정서·잔액 확인', '승계 금액과 금리'],
        ['시행사 명의변경 가능 여부', '전매 제한·수수료까지 확인'],
        ['인감도장·인감증명서', '명의변경 서류에 사용'],
        ['주민등록등본', '최근 발급분 1통'],
        ['명의변경 수수료·인지세', '계약서에 부담 주체를 적어 두기'],
        ['승계 은행 심사 서류', '소득·재직 증빙'],
        ['프리미엄·미납금 정산 내역', '항목별로 계약서에 기재'],
        ['입주 지정 기간·잔금 일정', '시행사 안내문 확인']
      ],
      money: [
        { when: '계약일', tag: 'D-day', items: [
          { name: '계약금 (전매대금의 일부, 보통 5~10%)', to: '매도인 계좌', why: '전매 계약을 지키겠다는 표시입니다. 계약서에 정한 금액과 지급 시점을 확인하세요.' }
        ]},
        { when: '계약 후', items: [
          { name: '중개보수', to: '도담부동산', why: '거래금액과 협의한 요율로 정산합니다. 분양권은 거래 구조가 달라 금액을 함께 계산해 드립니다.' }
        ]},
        { when: '명의변경 전', items: [
          { name: '대출 승계 비용 (인지세·근저당 설정)', to: '은행', why: '중도금 대출을 내 이름으로 옮기는 데 드는 비용입니다.' },
          { name: '인지세 (반반)', to: '시행사·매도인', why: '전매계약서에 붙는 세금으로 당사자가 50%씩 부담합니다.' }
        ]},
        { when: '명의변경일', tag: '권리 확보', items: [
          { name: '프리미엄 + 기납입 중도금', to: '매도인 계좌', why: '명의변경 접수와 동시에 지급하는 것이 안전합니다.' },
          { name: '명의변경 수수료', to: '시행사', why: '시행사 기준 금액. 누가 부담하는지 계약서에 적어 두세요.' }
        ]},
        { when: '입주 시', items: [
          { name: '분양가 잔금 + 유상옵션', to: '시행사', why: '입주 지정 기간에 한꺼번에 나가는 목돈입니다. 미리 계산해 두세요.' },
          { name: '취득세', to: '구청', why: '소유권을 넘길 때 냅니다. 주택 수·가격에 따라 세율이 달라집니다.' }
        ]},
        { when: '입주 후', items: [
          { name: '등기 비용', to: '법무사', why: '소유권 이전 등기에 드는 비용입니다.' }
        ]}
      ]
    }
  };

  /* ── 상태 저장 ─────────────────────────── */
  function loadState() {
    var base = { type: TYPES[0], stage: {}, checks: {} };
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return base;
      var s = JSON.parse(raw);
      if (!s || typeof s !== 'object') return base;
      if (TYPES.indexOf(s.type) === -1) s.type = TYPES[0];
      s.stage = s.stage && typeof s.stage === 'object' ? s.stage : {};
      s.checks = s.checks && typeof s.checks === 'object' ? s.checks : {};
      return s;
    } catch (e) { return base; }
  }
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  var state = loadState();

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ── URL ?type= ────────────────────────── */
  function typeFromUrl() {
    if (SINGLE) return null;
    try {
      var p = new URLSearchParams(location.search).get('type');
      if (!p) return null;
      return TYPES.indexOf(p) !== -1 ? p : 'bunyang';
    } catch (e) {}
    return null;
  }
  function setTypeInUrl(t) {
    if (SINGLE) return;
    try {
      var u = new URL(location.href);
      u.searchParams.set('type', t);
      history.replaceState(null, '', u.pathname + '?' + u.searchParams.toString() + u.hash);
    } catch (e) {}
  }

  /* ── 탭 ────────────────────────────────── */
  var tabs = $$('.tab');
  function selectType(t, opts) {
    if (SINGLE) t = SINGLE;
    if (TYPES.indexOf(t) === -1) t = TYPES[0];
    state.type = t;
    saveState();
    tabs.forEach(function (b) {
      var on = b.getAttribute('data-type') === t;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    var panel = $('#guidePanel');
    if (panel && !SINGLE) panel.setAttribute('aria-labelledby', 'tab-' + t);
    if (!opts || opts.url !== false) setTypeInUrl(t);
    renderType(t);
  }

  tabs.forEach(function (btn, i) {
    btn.addEventListener('click', function () { selectType(btn.getAttribute('data-type')); });
    btn.addEventListener('keydown', function (e) {
      var k = e.key, next = null;
      if (k === 'ArrowRight') next = (i + 1) % tabs.length;
      if (k === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
      if (k === 'Home') next = 0;
      if (k === 'End') next = tabs.length - 1;
      if (next !== null) {
        e.preventDefault();
        tabs[next].focus();
        selectType(tabs[next].getAttribute('data-type'));
      }
    });
  });

  /* ── 렌더 ──────────────────────────────── */
  function renderType(t) {
    var d = DATA[t];
    if (!d) return;
    var promiseEl = $('#typePromise');
    if (promiseEl) promiseEl.innerHTML = d.promise;
    $('#flowIntro').innerHTML = d.flowIntro;
    $('#termsIntro').innerHTML = d.termsIntro;
    $('#moneyIntro').innerHTML = d.moneyIntro;
    renderStagePick(t, d);
    renderTimeline(t, d);
    renderTerms(t, d);
    renderChecklist(t, d);
    renderMoney(t, d);
    renderSafe(d);
  }

  /* 분양권처럼 유형별로 달라야 하는 '계약 전날 확인' 카드 */
  function renderSafe(d) {
    var title = $('#safeTitle'), list = $('#safeList');
    if (!title || !list || !d.safeList) return;
    if (d.safeTitle) title.textContent = d.safeTitle;
    list.innerHTML = d.safeList.map(function (x) {
      return '<li><b>' + esc(x[0]) + '</b> — ' + esc(x[1]) + '</li>';
    }).join('');
  }

  function renderStagePick(t, d) {
    var cur = state.stage[t] || 0;
    var html = '<span class="stage-pick-label">지금 내 단계</span>';
    d.steps.forEach(function (s) {
      html += '<button type="button" class="stage-btn" data-stage="' + s.no + '" aria-pressed="' +
        (cur === s.no ? 'true' : 'false') + '">' + s.no + '. ' + esc(s.short) + '</button>';
    });
    html += '<button type="button" class="stage-clear" id="stageClear"' + (cur ? '' : ' hidden') + '>표시 해제</button>';
    var box = $('#stagePick');
    box.innerHTML = html;

    $$('.stage-btn', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var n = Number(b.getAttribute('data-stage'));
        state.stage[t] = (state.stage[t] === n) ? 0 : n;
        saveState();
        renderStagePick(t, d);
        renderTimeline(t, d);
        var target = document.querySelector('.step[data-step="' + state.stage[t] + '"]');
        if (target && state.stage[t]) target.scrollIntoView({ block: 'center', behavior: 'smooth' });
      });
    });
    var clear = $('#stageClear', box);
    if (clear) clear.addEventListener('click', function () {
      state.stage[t] = 0; saveState(); renderStagePick(t, d); renderTimeline(t, d);
    });
  }

  function renderTimeline(t, d) {
    var cur = state.stage[t] || 0;
    var html = '';
    d.steps.forEach(function (s) {
      var cls = 'step';
      if (cur) { if (s.no < cur) cls += ' is-done'; else if (s.no === cur) cls += ' is-now'; }
      html += '<li class="' + cls + '" data-step="' + s.no + '">' +
        '<span class="step-no" aria-hidden="true">' + s.no + '</span>' +
        '<div class="step-card">' +
          '<div class="step-head">' +
            '<h3 class="step-title">' + esc(s.title) + '</h3>' +
            '<span class="step-when">' + esc(s.when) + '</span>' +
            '<span class="now-badge">지금 여기</span>' +
          '</div>' +
          '<p class="step-summary">' + esc(s.summary) + '</p>' +
          '<p class="step-sub">이 단계에서 벌어지는 일</p>' +
          '<ul class="step-bullets">' + s.happens.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' +
          '<div class="step-point"><span class="lbl">이 단계의 핵심</span>' + esc(s.point) + '</div>' +
          (s.safe ? '<div class="step-safe"><span class="lbl">내 돈·권리 보호</span>' + esc(s.safe) + '</div>' : '') +
          '<div class="step-docs">' + s.docs.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' +
        '</div>' +
      '</li>';
    });
    $('#timeline').innerHTML = html;
  }

  function renderTerms(t, d) {
    var html = '';
    d.terms.forEach(function (item, i) {
      html += '<details class="acc"' + (i === 0 ? ' open' : '') + '>' +
        '<summary>' +
          '<span class="acc-q-mark" aria-hidden="true">Q</span>' +
          '<span class="acc-q"><strong>' + esc(item.q) + '</strong><small>' + esc(item.short) + '</small></span>' +
          '<span class="acc-toggle" aria-hidden="true"></span>' +
        '</summary>' +
        '<div class="acc-body">' +
          '<p class="why">' + esc(item.why || '왜 필요할까요') + '</p>' +
          item.body.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
          (item.facts ? '<dl class="acc-facts">' + item.facts.map(function (f) {
            return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>';
          }).join('') + '</dl>' : '') +
        '</div>' +
      '</details>';
    });
    $('#termsList').innerHTML = html;
  }

  function checkKey(t, i) { return t + '-' + (i + 1); }

  function renderChecklist(t, d) {
    var html = '';
    d.checks.forEach(function (c, i) {
      var k = checkKey(t, i);
      var on = !!state.checks[k];
      html += '<li class="check-item">' +
        '<input type="checkbox" id="chk-' + esc(k) + '" data-key="' + esc(k) + '"' + (on ? ' checked' : '') + '>' +
        '<label for="chk-' + esc(k) + '">' +
          '<span class="check-box" aria-hidden="true"></span>' +
          '<span class="check-txt"><strong>' + esc(c[0]) + '</strong>' + (c[1] ? '<small>' + esc(c[1]) + '</small>' : '') + '</span>' +
        '</label>' +
      '</li>';
    });
    $('#checkList').innerHTML = html;

    $$('#checkList input[type=checkbox]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var k = cb.getAttribute('data-key');
        if (cb.checked) state.checks[k] = true; else delete state.checks[k];
        saveState();
        updateProgress(t, d);
      });
    });
    updateProgress(t, d);

    var foot = $('#checkFoot');
    if (foot && d.checkFoot) foot.innerHTML = d.checkFoot;

    var reset = $('#resetBtn');
    reset.classList.remove('is-armed');
    reset.textContent = '체크 초기화';
    reset.onclick = function () {
      if (!reset.classList.contains('is-armed')) {
        reset.classList.add('is-armed');
        reset.textContent = '한 번 더 누르면 초기화';
        clearTimeout(reset._t);
        reset._t = setTimeout(function () {
          reset.classList.remove('is-armed');
          reset.textContent = '체크 초기화';
        }, 3200);
        return;
      }
      clearTimeout(reset._t);
      d.checks.forEach(function (_, i) { delete state.checks[checkKey(t, i)]; });
      saveState();
      renderChecklist(t, d);
    };
  }

  function updateProgress(t, d) {
    var total = d.checks.length, done = 0;
    d.checks.forEach(function (_, i) { if (state.checks[checkKey(t, i)]) done++; });
    var pct = total ? Math.round((done / total) * 100) : 0;
    $('#progressNum').textContent = done + ' / ' + total;
    var label = '준비물을 체크해 보세요';
    if (done === 0) label = '준비물을 체크해 보세요';
    else if (done < total) label = '잘하고 있어요 · ' + pct + '% 준비 완료';
    else label = '준비 완료 · 잔금일 하루 전에 한 번 더 확인하세요';
    $('#progressLabel').textContent = label;
    $('#progressFill').style.width = pct + '%';
    var bar = $('#progressBar');
    bar.setAttribute('aria-valuenow', String(pct));
    bar.setAttribute('aria-valuetext', done + '개 중 ' + total + '개 완료');
  }

  function renderMoney(t, d) {
    var html = '';
    d.money.forEach(function (row) {
      html += '<article class="money-row">' +
        '<div class="money-when"><span class="dot" aria-hidden="true"></span><b>' + esc(row.when) + '</b>' +
          (row.tag ? '<span class="tag">' + esc(row.tag) + '</span>' : '') +
        '</div>' +
        '<div class="money-items">' + row.items.map(function (it) {
          return '<div class="money-item">' +
            '<div class="money-line1"><span class="money-name">' + esc(it.name) + '</span>' +
              '<span class="money-to">' + esc(it.to) + '</span></div>' +
            '<p class="money-why">' + esc(it.why) + '</p>' +
          '</div>';
        }).join('') + '</div>' +
      '</article>';
    });
    $('#moneyList').innerHTML = html;
  }

  /* ── 인쇄 버튼 ─────────────────────── */
  var printBtn = $('#printBtn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      $$('details.acc').forEach(function (dt) { dt.open = true; });
      window.print();
    });
  }

  /* ── 인쇄: 접힌 설명 모두 펼치기 ───────── */
  var closedForPrint = [];
  window.addEventListener('beforeprint', function () {
    closedForPrint = [];
    $$('details.acc').forEach(function (dt) {
      if (!dt.open) { closedForPrint.push(dt); dt.open = true; }
    });
  });
  window.addEventListener('afterprint', function () {
    closedForPrint.forEach(function (dt) { dt.open = false; });
    closedForPrint = [];
  });

  /* ── 맨 위로 ───────────────────────────── */
  var toTop = $('#toTop');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    var onScroll = function () {
      if (window.scrollY > 700) toTop.classList.add('show');
      else toTop.classList.remove('show');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── 앱 설치 (PWA) ─────────────────────── */
  var deferredPrompt = null;
  var lastFocus = null;

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches ||
      window.navigator.standalone === true;
  }

  function uaInfo() {
    var ua = navigator.userAgent || '';
    var iOS = /iPad|iPhone|iPod/.test(ua) || (ua.indexOf('Mac') > -1 && 'ontouchend' in document);
    var android = /Android/.test(ua);
    var inApp = /KAKAOTALK|NAVER|Instagram|FBAN|FBAV|Line\//i.test(ua);
    return { iOS: iOS, android: android, inApp: inApp };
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
      '<ol class="steps"><li>주소창 오른쪽의 <b>설치</b> 아이콘(모니터+↓)을 누르거나</li>' +
      '<li>메뉴(⋮) → <b>앱 설치</b>를 선택합니다.</li></ol>' +
      '<div class="note">휴대폰에서는 Chrome(안드로이드) 또는 Safari(아이폰)로 열면 홈 화면에 추가할 수 있습니다.</div>';
  }

  function openSheet() {
    var sheet = $('#installSheet');
    if (!sheet) return;
    $('#installBody').innerHTML = installBodyHtml();
    lastFocus = document.activeElement;
    sheet.hidden = false;
    document.body.style.overflow = 'hidden';
    var close = $('.sheet-close', sheet);
    if (close) close.focus();
  }

  function closeSheet() {
    var sheet = $('#installSheet');
    if (!sheet || sheet.hidden) return;
    sheet.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function bindInstall() {
    var btn = $('#installBtn');
    var sheet = $('#installSheet');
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
        }).catch(function () { openSheet(); });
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
  }

  /* ── 서비스 워커 등록 (오프라인 열람) ──── */
  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    var hadController = !!navigator.serviceWorker.controller;
    var reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (!hadController || reloading) return;
      reloading = true;
      window.location.reload();
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(window.DODAM_SW || 'sw.js', { updateViaCache: 'none' }).then(function (reg) {
        reg.update().catch(function () {});
      }).catch(function () { /* 오프라인 미지원 브라우저 */ });
    });
  }

  /* ── 시작 ──────────────────────────────── */
  var initial = typeFromUrl() || state.type || TYPES[0];
  selectType(initial);
  bindInstall();
  registerSW();
})();
