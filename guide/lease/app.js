/* 도담부동산 전월세 계약 안심 가이드 — 화면 로직
   · 전세·월세 단독 화면(/guide/lease/)
   · 단계 타임라인 + '지금 내 단계' 표시
   · 용어 아코디언, 준비물 체크리스트(localStorage), 돈·세금 흐름
*/
(function () {
  'use strict';

  /* 하위 경로(/guide/lease/)에서는 window.DODAM_APP 으로
     한 유형만 골라 단독 화면으로 그린다(탭 없음). */
  var ALL_TYPES = ['lease'];
  var SINGLE = String(window.DODAM_APP || '').replace(/[^a-z]/g, '');
  if (ALL_TYPES.indexOf(SINGLE) === -1) SINGLE = '';
  var TYPES = SINGLE ? [SINGLE] : ALL_TYPES;
  var STORE_KEY = SINGLE ? 'dodam-contract-guide:' + SINGLE + ':v1' : 'dodam-contract-guide:v1';

  var DATA = {
    /* ───────────────────────── 전세 · 월세 ───────────────────────── */
    lease: {
      name: '전세·월세',
      promise: '<b>전세에서 가장 중요한 한 가지</b> — 잔금일에 열쇠를 받는 그날, 전입신고와 확정일자를 같은 날 받는 것. 이 두 가지가 내 보증금을 지키는 전부라고 해도 좋습니다.',
      flowIntro: '전세·월세는 <b>집을 빌려 사는 일</b>입니다. 계약금을 내고, 잔금일에 열쇠를 받고, 그날 전입신고와 확정일자를 받습니다. 이 세 동작이 보증금을 지키는 뼈대예요.',
      termsIntro: '전세·월세에서 가장 많이 나오는 질문 여섯 가지입니다. 특히 1번과 2번은 꼭 읽어 보세요.',
      moneyIntro: '보증금은 <b>내 돈이 그대로 돌아와야 하는 돈</b>입니다. 언제 누구에게 나가고, 무엇을 정산하는지 정리했습니다.',
      steps: [
        {
          no: 1, short: '계약 체결', title: '계약 체결', when: '계약일 (D-day)',
          summary: '보증금·월세·기간·입주일을 정하고, 이 집의 빚부터 확인합니다.',
          happens: [
            '보증금, 월세, 계약 기간, 입주일, 특약을 정하고 계약서를 작성합니다.',
            '계약금은 보통 보증금의 5~10%를 계약 당일 임대인 계좌로 보냅니다.',
            '등기부등본으로 임대인이 소유자인지, 근저당·가압류가 얼마인지 확인합니다.',
            '건축물대장으로 위반건축물·불법 증축 여부도 함께 봅니다.'
          ],
          point: '이 집에 걸린 빚과 내 보증금을 더한 금액이 집 시세를 넘지 않는지 확인하세요. 근저당 채권최고액과 보증금을 합친 금액이 시세의 80%를 넘으면 위험 신호입니다.',
          safe: '"잔금일까지 근저당 말소", "전 임차인 보증금 반환 확인"을 특약으로 넣어 두세요. 보증보험 가입 가능 여부 확인도 꼭 챙기세요.',
          docs: ['등기부등본', '건축물대장', '임대인 신분증', '계약서 2통']
        },
        {
          no: 2, short: '대출·보증', title: '보증금 대출 · 보증보험 확인', when: '계약 후 ~ 잔금 전 (보통 2~4주)',
          summary: '전세자금대출과 보증보험 가입 가능 여부를 미리 확인합니다.',
          happens: [
            '전세자금대출(은행·주택도시기금)을 신청하고 한도를 확인합니다.',
            '전세자금대출 진행 시 확정일자는 미리 받아 두어야 합니다.',
            '전세보증금반환보증(전세보증보험)에 가입할 수 있는 집인지 보증기관에 확인합니다.',
            '보증기관은 집값, 선순위 채권, 계약서 내용을 심사합니다.',
            '임대인 동의 없이 임차인이 직접 신청할 수 있습니다.'
          ],
          point: '보증금 반환보험은 잔금 후 가입 가능하며, 임대기간 2분의 1 이상 남았을 때 가입할 수 있습니다. 보증금+근저당 금액이 KB시세의 90% 이내일 경우 가입 가능합니다(자세한 사항은 보증보험사에 문의).',
          safe: '보증금 반환보험 가입 가능 여부는 계약서 작성 전에 미리 확인하세요.',
          docs: ['계약서', '등기부등본', '소득·재직 서류']
        },
        {
          no: 3, short: '잔금·열쇠', title: '잔금 · 열쇠 인수', when: '잔금일',
          summary: '남은 보증금을 보내고 열쇠를 받습니다. 입주한 뒤 시설 상태를 확인해 사진으로 남기세요.',
          happens: [
            '남은 보증금을 임대인 계좌로 보냅니다.',
            '잔금 후 세대 비밀번호와 시설물을 전달받고, 세대 비밀번호를 교체합니다.',
            '관리비·공과금 정산서를 확인합니다.',
            '입주한 뒤 시설 상태(누수·곰팡이·파손·옵션)를 확인하고 사진으로 남깁니다.',
            '잔금 영수증을 받아 둡니다.'
          ],
          point: '잔금을 치르고 입주하자마자 시설물 상태를 확인해 사진으로 남기세요. 거주 중 생긴 문제와 원래 있던 문제를 구분하는 근거가 됩니다.',
          safe: '잔금과 열쇠 인수는 같은 자리에서. 송금 전에 계좌 예금주가 계약서상 임대인과 같은지 꼭 확인하세요.',
          docs: ['잔금 영수증', '열쇠', '관리비 정산서', '집 상태 사진']
        },
        {
          no: 4, short: '전입·확정일자', title: '당일 전입신고 · 확정일자', when: '잔금일 (반드시 당일)',
          summary: '대항력과 우선변제권을 그날 확보합니다. 하루 늦으면 힘이 약해집니다.',
          happens: [
            '주민센터(또는 정부24)에서 전입신고를 합니다.',
            '임대차계약서 원본에 확정일자를 받습니다.',
            '전입세대열람으로 내가 그 집에 들어갔는지 확인합니다.',
            '전월세 신고 대상이면 전자계약 시 자동으로 신고되고, 종이 계약서라면 계약 후 30일 안에 신고합니다(확정일자로 갈음되는 경우가 많습니다).'
          ],
          point: '대항력은 전입신고를 하고 실제로 입주한 다음 날 0시부터 생깁니다. 그 전에 집이 경매로 넘어가면 임차인으로 인정받지 못할 수 있어요.',
          safe: '전입신고와 확정일자, 점유를 갖춰야 대항력 있는 임차인입니다.',
          docs: ['신분증', '임대차계약서 원본', '도장(필요 시)']
        }
      ],
      terms: [
        {
          q: '전입신고와 확정일자는 왜 꼭 잔금 당일이어야 하나요?',
          short: '대항력은 다음 날 0시, 확정일자는 그날 자로',
          why: '왜 필요할까요',
          body: [
            '대항력은 전입신고를 하고 실제로 입주한 다음 날 0시부터 생깁니다. 그 전에 집이 경매로 넘어가면 임차인으로 인정받지 못할 수 있습니다.',
            '확정일자는 계약서에 그날 날짜로 도장을 찍어 주는 것으로, 경매 시 내 보증금을 다른 채권자보다 먼저 받을 순서(우선변제권)를 정합니다.',
            '잔금일이 주말이나 공휴일이면 주민센터가 쉬기 때문에, 잔금일을 평일로 잡는 것이 안전합니다.'
          ],
          facts: [['대항력', '전입신고 + 입주 → 다음 날 0시'], ['우선변제권', '전입신고 + 확정일자'], ['주의', '잔금일이 주말이면 미리 조정']]
        },
        {
          q: '대항력과 우선변제권, 뭐가 다른가요?',
          short: '대항력 = 살 수 있는 힘 / 우선변제권 = 돈을 먼저 받는 순서',
          why: '왜 필요할까요',
          body: [
            '대항력은 전입신고와 입주로 생깁니다. 임대인이 바뀌어도 새 주인에게 내 임대차를 주장할 수 있는 힘입니다.',
            '우선변제권은 전입신고와 확정일자로 생깁니다. 경매로 집이 팔리면 다른 채권자보다 먼저 보증금을 받는 순서입니다.',
            '둘 다 필요합니다. 그래서 "전입신고 + 확정일자"를 같은 날 받는 것이 기본입니다.'
          ]
        },
        {
          q: '전세보증보험은 언제, 어떻게 신청하나요?',
          short: '잔금 후 가입, 임대인 동의 불필요',
          why: '왜 필요할까요',
          body: [
            'HUG(주택도시보증공사)나 SGI 등 보증기관에 잔금 지급과 전입신고 후 가입합니다(임대기간 2분의 1 이상 남았을 때 가능). 보증기관이 집값·선순위 채권·계약 내용을 심사합니다.',
            '임대인 동의 없이 임차인이 직접 신청할 수 있고, 보증료는 보증금의 연 0.1~0.3% 정도로 기관과 조건에 따라 다릅니다.',
            '임대인이 보증금을 돌려주지 못할 때 보증기관이 대신 지급합니다. 근저당이 큰 집이나 위반건축물은 가입이 어려울 수 있습니다.'
          ],
          facts: [['언제', '잔금 후 (임대기간 1/2 이상 남았을 때)'], ['임대인 동의', '불필요'], ['보증료', '보증금의 연 0.1~0.3% 수준']]
        },
        {
          q: '근저당이 많은 집은 왜 위험한가요?',
          short: '집이 경매로 넘어가면 내 보증금이 뒤로 밀립니다',
          why: '왜 필요할까요',
          body: [
            '근저당은 은행이 그 집에 대해 가진 권리입니다. 경매로 집이 팔리면 은행이 먼저 가져가고, 남은 돈에서 임차인이 받습니다.',
            '근저당 채권최고액과 내 보증금을 더한 금액이 집 시세보다 크면 보증금 전액을 받지 못할 수 있습니다.',
            '계약 전에 등기부등본을 보고, 필요하면 "잔금일까지 근저당 말소"를 특약으로 넣으세요.'
          ]
        },
        {
          q: '장기수선충당금은 왜 이사 갈 때 돌려받나요?',
          short: '내가 낸 수선 비용을 다음 사람에게 넘기지 않기 위해',
          why: '왜 필요할까요',
          body: [
            '장기수선충당금은 아파트를 오래 고치기 위해 매달 관리비에 포함해 내는 돈입니다.',
            '임차인이 낸 만큼은 임대차가 끝날 때 임대인이 돌려주도록 법에 정해져 있습니다.',
            '이사 전에 관리사무소에서 "장기수선충당금 납부 확인서"를 받아 두면 정산이 깔끔합니다.'
          ]
        },
        {
          q: '전월세 신고는 꼭 해야 하나요?',
          short: '전자계약은 자동 신고, 종이 계약은 계약 후 30일 안에',
          why: '왜 필요할까요',
          body: [
            '주택임대차 신고제에 따라 일정 금액을 넘는 전월세 계약은 신고해야 합니다. 보증금 6천만원 초과 또는 월세 30만원 초과가 기준입니다.',
            '전자계약으로 체결하면 신고가 자동으로 이뤄집니다. 종이 계약서로 체결했다면 계약 후 30일 안에 임대인·임차인 누구나 신고할 수 있고, 확정일자를 받으면 신고한 것으로 인정됩니다.',
            '기준 금액은 바뀔 수 있으니 계약 전에 확인하세요.'
          ]
        }
      ],
      checks: [
        ['등기부등본 (계약 당일 발급분)', '소유자·근저당·가압류 확인'],
        ['임대인 신분증과 계약서상 소유자 대조', '이름과 주민번호가 같아야 합니다'],
        ['계약금·잔금 송금 계좌 확인', '예금주가 임대인과 같은지'],
        ['전세자금대출 신청 (필요 시)', '계약 직후 바로 시작 · 대출 시 확정일자는 미리'],
        ['전세보증보험 가입 가능 여부', '잔금 전에 확인'],
        ['잔금일이 평일인지 확인', '전입신고·확정일자를 받을 수 있는 날'],
        ['전입신고', '잔금일 당일'],
        ['확정일자', '전자계약 시 자동 부여, 잔금 전 사전 등록 가능'],
        ['집 상태 사진', '입주 직후 파손·누수 기록'],
        ['전월세 신고 (해당 시)', '전자계약 시 자동 신고']
      ],
      money: [
        { when: '계약일', tag: 'D-day', items: [
          { name: '계약금 (보증금의 5~10%)', to: '임대인 계좌', why: '계약을 지키겠다는 표시입니다. 임대인이 계약을 깨면 보통 두 배로 돌려줍니다.' }
        ]},
        { when: '계약 후', items: [
          { name: '중개보수', to: '도담부동산', why: '임대차 상한요율 안에서 협의. 월세는 보증금 + (월세 × 100)으로 환산해 계산합니다.' }
        ]},
        { when: '잔금 전', items: [
          { name: '전세대출 인지세·근저당 설정 비용', to: '은행', why: '대출을 받을 때 은행이 안내하는 금액입니다.' }
        ]},
        { when: '잔금일', items: [
          { name: '잔여 보증금', to: '임대인 계좌', why: '잔금과 열쇠 인수는 같은 자리에서. 송금 전 예금주를 꼭 확인하세요.' },
          { name: '관리비·공과금·장기수선충당금 정산', to: '관리사무소', why: '잔금일까지의 관리비를 정산합니다. 내가 낸 장기수선충당금은 나중에 돌려받습니다.' },
          { name: '전입신고·확정일자', to: '주민센터', why: '비용은 들지 않지만, 이 두 가지가 보증금을 지키는 핵심입니다.' }
        ]},
        { when: '잔금 후', items: [
          { name: '보증보험 보증료', to: '보증기관', why: '보증금의 연 0.1~0.3% 수준. 잔금 지급과 전입신고 후 가입하며, 임대인이 보증금을 못 돌려줄 때 대신 지급받는 보험입니다.' },
          { name: '이사·입주', to: '—', why: '인터넷·도시가스 명의 변경, 관리사무소 입주 신고' },
          { name: '전월세 신고 (해당 시)', to: '구청', why: '전자계약 시 자동 신고. 종이 계약서라면 계약 후 30일 이내(확정일자로 갈음되는 경우가 많습니다).' }
        ]}
      ]
    },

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
      return TYPES.indexOf(p) !== -1 ? p : 'lease';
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
