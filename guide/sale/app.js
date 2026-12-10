/* 도담부동산 계약 안심 가이드 — 화면 로직
   · 거래 유형 3종(매매 · 전세·월세 · 분양권 전매) 탭, URL ?type= 지원
   · 단계 타임라인 + '지금 내 단계' 표시
   · 용어 아코디언, 준비물 체크리스트(localStorage), 돈·세금 흐름
*/
(function () {
  'use strict';

  /* 하위 경로(/guide/sale/)에서는 window.DODAM_APP 으로
     한 유형만 골라 단독 화면으로 그린다(탭 없음). */
  var ALL_TYPES = ['sale'];
  var SINGLE = String(window.DODAM_APP || '').replace(/[^a-z]/g, '');
  if (ALL_TYPES.indexOf(SINGLE) === -1) SINGLE = '';
  var TYPES = SINGLE ? [SINGLE] : ALL_TYPES;
  var STORE_KEY = SINGLE ? 'dodam-contract-guide:' + SINGLE + ':v1' : 'dodam-contract-guide:v1';

  var DATA = {
    /* ───────────────────────── 아파트 매매 ───────────────────────── */
    sale: {
      name: '아파트 매매',
      promise: '<b>매매에서 가장 중요한 한 가지</b> — 계약금을 보내기 전에 등기부등본을 오늘 날짜로 한 번 더 보는 것. 이 한 장이 내 돈을 지키는 첫 번째 안전장치입니다.',
      flowIntro: '매매는 <b>돈을 주고 집의 주인을 바꾸는 일</b>입니다. 계약금을 내는 날부터 잔금을 치르고 등기를 넘겨받는 날까지 보통 1~2개월. 이 기간에 확인할 것은 세 가지예요. ① 이 집이 정말 매도인 소유인지 ② 내가 낼 돈이 어디로 가는지 ③ 잔금일에 무엇을 받는지.',
      termsIntro: '매매에서 가장 많이 나오는 질문 여섯 가지입니다. 접어 두었다가 계약서를 읽다가 막히면 펼쳐 보세요.',
      moneyIntro: '계약금·중도금·잔금은 <b>언제, 누구에게, 왜</b> 나가는 돈일까요? 시점별로 정리했습니다. 금액은 예시가 아니라 구조로 이해하시면 됩니다.',
      steps: [
        {
          no: 1, short: '계약 체결', title: '계약 체결', when: '계약일 (D-day)',
          summary: '가격·잔금일·특약을 정하고 계약서를 씁니다. 계약금은 보통 매매가의 5~10%.',
          happens: [
            '매매가격, 잔금일, 중도금, 특약 사항을 정하고 계약서를 작성합니다.',
            '계약 당일 매도인 계좌로 계약금을 보냅니다.',
            '등기부등본과 건축물대장을 떼어 소유자·근저당·가압류·전세권을 확인합니다.',
            '계약서상 소유자와 매도인 신분증의 이름·주민번호가 같은지 확인합니다.'
          ],
          point: '계약금을 보내기 전, 등기부등본을 "지금 이 순간" 기준으로 한 번 더 확인하세요. 등기부등본은 그 집의 신분증이라서, 여기서 소유자와 빚을 보면 대부분의 위험을 미리 알 수 있습니다.',
          safe: '특약에 "잔금일까지 근저당 말소", "권리관계 변동 시 계약 해제와 계약금 반환"을 적어 두면 나중에 힘이 됩니다.',
          docs: ['등기부등본', '건축물대장', '매도인 신분증', '계약서 2통']
        },
        {
          no: 2, short: '대출 심사', title: '중도금 · 대출 심사', when: '계약 후 ~ 잔금 전 (보통 D+7~30)',
          summary: '중도금이 있으면 약속한 날에 내고, 매수인은 주택담보대출을 신청합니다.',
          happens: [
            '계약에 중도금이 있으면 정한 날짜에 일부를 냅니다. 중도금이 없는 계약도 많습니다.',
            '매수인은 은행에 주택담보대출을 신청하고 한도·금리·실행일을 확정합니다.',
            '매도인은 기존 대출을 잔금일에 갚고 근저당을 말소할 계획을 세웁니다.'
          ],
          point: '내 대출 한도에서 실제로 나오는 금액과 매매 잔금이 맞아야 합니다. 은행 심사는 시간이 걸리니 계약 직후 바로 시작하는 것이 안전합니다.',
          safe: '대출 실행일과 잔금일을 같은 날로 맞추고, 대출금이 매도인 계좌로 바로 입금되는지 은행에 확인하세요.',
          docs: ['소득·재직 서류', '계약서 사본', '등기부등본']
        },
        {
          no: 3, short: '잔금 준비', title: '잔금 전 정산 · 서류 준비', when: '잔금일 3~7일 전',
          summary: '등기를 넘길 서류와 관리비·도시가스 정산을 미리 끝내 두는 단계입니다.',
          happens: [
            '등기부등본을 다시 떼어 계약 후 새로 생긴 근저당·가압류가 없는지 봅니다.',
            '매도인은 매도용 인감증명서, 등기필증, 주민등록등본을 준비합니다.',
            '관리사무소에서 관리비와 도시가스를 정산하고, 선수관리비는 승계합니다.',
            '대출은행 법무사를 통한 소유권 이전이 일반적입니다.'
          ],
          point: '"매도용 인감증명서"는 매도인이 이 집을 팔 의사가 있다는 것을 국가가 확인해 주는 서류입니다. 이게 없으면 소유권 이전 등기를 할 수 없어요.',
          safe: '소유권 이전 서류는 법무사가 확인한 후 잔금을 진행하시면 됩니다.',
          docs: ['매도용 인감증명서', '등기필증', '주민등록등본', '관리비·도시가스 정산서']
        },
        {
          no: 4, short: '잔금·이전', title: '잔금 · 소유권 이전', when: '잔금일 (보통 D+30~60)',
          summary: '소유권 이전 서류 확인 후 대출 실행·시설물 전달, 그날 등기를 접수합니다.',
          happens: [
            '소유권 이전 서류 확인 후 대출 실행 및 시설물을 전달받습니다(동시이행).',
            '법무사가 소유권이전등기를 접수하고, 보통 1주일 뒤 등기필정보(등기권리증)가 나옵니다.',
            '계약일부터 30일 안에 실거래 신고를 하고, 부동산에서 실거래 신고 필증을 교부합니다.',
            '취득세는 잔금 당일 신고·납부합니다.'
          ],
          point: '잔금은 "돈을 주는 순간 집이 내 것이 되는" 자리입니다. 그래서 돈과 열쇠·서류를 같은 자리에서 주고받는 것이 핵심이에요.',
          safe: '잔금 직전 등기부등본을 마지막으로 확인하고, 등기 접수증을 받아 두면 마음이 놓입니다.',
          docs: ['잔금 영수증', '등기접수증', '열쇠', '관리비·도시가스 정산 확인서']
        }
      ],
      terms: [
        {
          q: '매도용 인감증명서는 왜 꼭 필요한가요?',
          short: '매도인의 "진짜 팔 의사"를 국가가 확인해 주는 서류',
          why: '왜 필요할까요',
          body: [
            '등기를 넘길 때 등기소는 "이 집을 팔 사람이 정말 그 사람인지, 본인이 팔겠다고 했는지"를 확인해야 합니다. 그 확인을 대신해 주는 것이 매도용 인감증명서입니다.',
            '일반 인감증명서와 달리 "부동산 매도용"이라고 용도가 찍혀 나오고, 발급 후 3개월이 지나면 쓸 수 없습니다. 그래서 잔금일 가까이 발급받는 것이 보통입니다.',
            '매도인이 직접 발급해 매수인이나 법무사에게 건네야 합니다. 대리인이 가져오는 경우에는 위임장과 인감도장이 함께 필요합니다.'
          ],
          facts: [['누가', '매도인 본인 발급'], ['언제', '잔금일 3개월 이내 발급분'], ['없으면', '소유권 이전 등기 불가']]
        },
        {
          q: '등기부등본은 왜 확인해야 하나요?',
          short: '어제 없던 빚이 오늘 생길 수 있기 때문입니다',
          why: '왜 필요할까요',
          body: [
            '등기부등본은 그 집의 신분증입니다. 소유자가 누구인지, 은행 빚(근저당)이 얼마인지, 가압류나 전세권이 있는지가 한 장에 담깁니다.',
            '계약금을 보낸 뒤에도 매도인이 새로 빚을 만들 수 있어서, 계약일과 잔금일에 꼭 확인해야 하며 중도금을 지급할 때는 중도금 지급일에도 한 번 더 확인하는 것이 원칙입니다.',
            '"을구"에서 소유자 이름이 매도인 신분증과 같은지, 근저당 채권최고액이 매매가에 비해 지나치게 크지 않은지 보세요.'
          ],
          facts: [['확인 1', '소유자 이름'], ['확인 2', '근저당 채권최고액'], ['확인 3', '가압류·전세권·경매']]
        },
        {
          q: '소유권 이전 등기는 언제, 누가 하나요?',
          short: '잔금일에 매수인이 법무사를 통해 신청합니다',
          why: '왜 필요할까요',
          body: [
            '잔금일에 매수인이 법무사(또는 직접) 등기소에 신청합니다. 매도인은 등기에 필요한 서류를 넘겨주는 역할입니다.',
            '접수 후 등기 처리가 완료되면 등기부등본에 매수인 이름이 올라가고, 보통 1주일 뒤 등기필정보(등기권리증)가 나옵니다.',
            '등록면허세와 법무사 보수는 보통 매수인이 부담하며, 잔금일에 함께 정산합니다.'
          ]
        },
        {
          q: '실거래가 신고와 자금조달계획서는 누가 내나요?',
          short: '신고는 거래 당사자, 자금조달계획서는 지역·금액에 따라',
          why: '왜 필요할까요',
          body: [
            '실거래 신고는 매도인과 매수인이 함께 하는 의무입니다. 중개사가 대행할 수 있고, 계약일부터 30일 안에 시·군·구청에 신고합니다.',
            '자금조달계획서는 조정대상지역 등 규제지역에서 일정 금액 이상 주택을 살 때 제출합니다. 어느 지역·금액이 해당되는지는 시기마다 달라집니다.',
            '대전은 지역과 시기별로 규제 여부가 바뀌어 왔습니다. 계약 전에 해당 주소의 현재 기준을 사무소에서 확인해 드립니다.'
          ]
        },
        {
          q: '잔금일에 "동시이행"이 무슨 뜻인가요?',
          short: '돈과 열쇠를 같은 순간에 주고받는 것',
          why: '왜 필요할까요',
          body: [
            '매수인이 잔금을 보내는 일과 매도인이 열쇠·서류를 넘기는 일은 같은 순간에 이루어져야 합니다. 한쪽만 먼저 하면 그 틈이 위험이 됩니다.',
            '그래서 잔금일에는 은행·법무사·관리사무소가 같은 시간에 움직이도록 시간표를 짭니다. 잔금 시간을 오전으로 잡으면 문제가 생겼을 때 그날 안에 고칠 수 있습니다.'
          ]
        },
        {
          q: '취득세는 언제, 얼마나 내나요?',
          short: '법정 기한 60일 안, 통상 잔금일 당일 납부',
          why: '왜 필요할까요',
          body: [
            '주택을 취득하면 취득세를 내야 합니다. 법정 기한은 취득일로부터 60일 안이긴 하나 통상 잔금일에 납부합니다.',
            '세율은 주택 수와 거래금액에 따라 다르며, 감면혜택(생애최초·신생아 등) 조건은 법무사에게 미리 확인하세요.',
            '정확한 금액은 위택스나 구청 세무과에서 확인할 수 있고, 사무소에서도 함께 계산해 드립니다. 기한을 넘기면 가산세가 붙습니다.'
          ]
        }
      ],
      checks: [
        ['등기부등본 (계약 당일·잔금일 발급분)', '발급일이 중요합니다. 계약 당일 날짜로 다시'],
        ['신분증 (매수인 본인)', '계약서·등기에 쓰입니다'],
        ['계약금·잔금 송금 계좌 확인', '예금주가 매도인과 같은지, 이체 한도와 시간'],
        ['주택담보대출 서류', '재직·소득 증빙, 계약서 사본'],
        ['매도용 인감증명서 (매도인 준비)', '잔금일에 받아 법무사에게 전달'],
        ['관리비 정산서 및 선수관리비 승계', '관리사무소에서 잔금 전에'],
        ['도시가스 정산', '잔금일 기준 사용요금 정산'],
        ['실거래 신고 확인', '계약일부터 30일 이내'],
        ['취득세 신고·납부', '취득일부터 60일 이내'],
        ['이사·입주 일정', '관리사무소 승강기 예약, 전입신고']
      ],
      money: [
        { when: '계약일', tag: 'D-day', items: [
          { name: '계약금 (매매가의 5~10%)', to: '매도인 계좌', why: '계약을 어기지 않겠다는 표시입니다. 매도인이 계약을 깨면 보통 계약금의 두 배를 돌려줍니다.' }
        ]},
        { when: '계약 후', items: [
          { name: '중개보수', to: '도담부동산', why: '거래금액 × 협의한 요율. 법정 상한요율을 넘을 수 없고, 보통 잔금일에 정산합니다.' }
        ]},
        { when: '잔금 전', items: [
          { name: '중도금 (특약이 있을 때)', to: '매도인 계좌', why: '계약서에 정한 날짜에 나가는 중간 대금입니다. 없는 계약도 많습니다.' },
          { name: '등기 비용 (등록면허세·법무사 보수)', to: '법무사', why: '소유권을 넘기는 데 드는 비용으로, 보통 매수인이 부담합니다.' },
          { name: '대출 인지세·근저당 설정 비용', to: '은행', why: '대출을 받을 때 은행이 안내하는 금액입니다.' }
        ]},
        { when: '잔금일', tag: '동시이행', items: [
          { name: '잔금 (매매가 − 계약금 − 대출금)', to: '매도인 계좌', why: '잔금을 보내는 순간 열쇠와 서류를 받습니다. 같은 자리에서 주고받는 것이 원칙입니다.' },
          { name: '관리비·도시가스 정산 및 선수관리비 승계', to: '관리사무소·도시가스', why: '잔금일까지의 관리비와 도시가스를 정산하고, 선수관리비(관리비 예치금)는 매수인이 승계합니다.' }
        ]},
        { when: '잔금 후', items: [
          { name: '취득세', to: '구청', why: '법정 기한은 취득일부터 60일 안이나 통상 잔금일에 납부합니다. 기한을 넘기면 가산세가 붙습니다.' },
          { name: '이사·입주', to: '—', why: '전입신고, 인터넷·도시가스 명의 변경, 승강기 예약까지 챙기면 됩니다.' }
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
      return TYPES.indexOf(p) !== -1 ? p : 'sale';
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

  /* 상가·토지처럼 유형별로 달라야 하는 '계약 전날 확인' 카드 */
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
