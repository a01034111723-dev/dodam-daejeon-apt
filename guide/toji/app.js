/* 도담부동산 토지 계약 안심 가이드 — 화면 로직
   · 토지 매매 단독 화면(/guide/toji/)
   · 단계 타임라인 + '지금 내 단계' 표시
   · 용어 아코디언, 준비물 체크리스트(localStorage), 돈·세금 흐름
*/
(function () {
  'use strict';

  /* 하위 경로(/guide/toji/)에서는 window.DODAM_APP 으로
     한 유형만 골라 단독 화면으로 그린다(탭 없음). */
  var ALL_TYPES = ['toji'];
  var SINGLE = String(window.DODAM_APP || '').replace(/[^a-z]/g, '');
  if (ALL_TYPES.indexOf(SINGLE) === -1) SINGLE = '';
  var TYPES = SINGLE ? [SINGLE] : ALL_TYPES;
  var STORE_KEY = SINGLE ? 'dodam-contract-guide:' + SINGLE + ':v1' : 'dodam-contract-guide:v1';

  var DATA = {
  toji: {
    name: '토지 매매',
    promise: '<b>토지는 땅 모양보다 공적장부가 먼저입니다</b> — 지적도·도로 접도(맹지 여부)·토지이용계획(건축 가능 여부)을 확인하기 전에는 계약금을 보내지 마세요.',
    flowIntro: '토지는 <b>지도 위의 선과 서류가 실제와 맞는지 확인하는 일</b>입니다. 같은 면적이라도 도로에 접하는지, 어떤 용도지역인지, 농지인지에 따라 쓸 수 있는 일과 내야 할 세금이 완전히 달라집니다. 계약금부터 잔금·등기까지 보통 1~2개월, 측량과 인허가가 끼면 더 길어집니다.',
    termsIntro: '토지 계약에서 가장 많이 막히는 여섯 가지입니다. 땅을 보러 가기 전에 한 번 읽어 보세요.',
    moneyIntro: '토지는 <b>부가세가 없고 취득세·측량비·법무사 비용</b>이 따로 움직입니다. 시점별로 정리했습니다. 금액이 아니라 구조를 이해하시면 됩니다.',
    safeTitle: '토지 계약 전날, 마지막으로 이 세 가지',
    safeList: [
      ['토지이용계획확인원의 용도지역·행위제한', '내가 하려는 일이 가능한 땅인지'],
      ['지적도와 도로 접도', '건축법상 2m 이상 도로에 접하는지, 진입로가 내 땅인지'],
      ['등기부·토지대장의 지목·면적·소유자', '농지·임야 여부, 분묘·지상권·압류']
    ],
    checkFoot: '토지는 <b>경계복원측량</b>을 계약 전에 해 두면 나중에 이웃과 다투지 않습니다. 측량 성과도는 잔금 서류와 함께 보관하세요.',
    steps: [
      {
        no: 1, short: '공적장부 확인', title: '공적장부 확인 — 등기부·토지대장·이용계획·지적도', when: '계약 전 (D-7 ~ D-day)',
        summary: '네 가지 장부를 겹쳐 놓고 이 땅이 무엇인지 확인합니다.',
        happens: [
          '등기부등본으로 소유자·근저당·가압류·지상권·분묘기지권을 확인합니다.',
          '토지대장으로 지목(전·답·대·임야 등)·면적·소유자 변동을 확인합니다.',
          '토지이용계획확인원으로 용도지역·지구·구역, 행위 제한, 도로와 기반시설을 확인합니다.',
          '지적도와 위성지도를 겹쳐 실제 모양과 접도(도로에 닿는 면)를 확인합니다.'
        ],
        point: '토지대장의 면적과 지적도의 경계가 실제 담장과 다를 수 있습니다. 서류만 보고 계약하면 "내 땅이라고 생각한 부분이 이웃 땅"일 수 있습니다.',
        safe: '맹지·농지·규제지역은 계약 전에 확인해야 되돌릴 수 있습니다. 특약에 "건축 불가·인허가 불가 시 계약 해제"를 넣어 두세요.',
        docs: ['등기부등본', '토지대장', '토지이용계획확인원', '지적도', '현장 사진']
      },
      {
        no: 2, short: '매매 계약', title: '매매 계약 — 특약·농지취득자격증명·토지거래허가', when: '계약일 (D-day)',
        summary: '가격과 잔금일, 자격·허가 조건과 특약을 정합니다.',
        happens: [
          '매매가·잔금일·지급 방법과 함께 경계와 면적의 기준(지적공부 기준)을 정합니다.',
          '농지(전·답·과수원)라면 시·군·구에서 농지취득자격증명을 먼저 받아야 합니다. 발급 전에 계약하면 등기를 넘길 수 없습니다.',
          '토지거래허가구역이면 관할 관청의 허가를 받아야 계약의 효력이 생깁니다. 허가 전 계약은 효력이 없습니다.',
          '분묘·지상권·임차인·통행권 같은 제한을 특약으로 정리합니다.'
        ],
        point: '토지 계약금은 "돌려받기 어려운 돈"이 되기 쉽습니다. 자격·허가가 필요한 땅은 반드시 "자격증명·허가 불가 시 계약금 반환" 조항을 넣으세요.',
        safe: '계약서에 지적도상 경계와 현황 경계가 다를 때의 처리 방법(측량 후 정산 등)을 적어 두면 분쟁이 줄어듭니다.',
        docs: ['매매계약서 2통', '농지취득자격증명(해당 시)', '토지거래허가 신청서(해당 시)', '인지세', '지적도 사본']
      },
      {
        no: 3, short: '측량·인허가', title: '측량·인허가 확인 — 경계와 진입도로', when: '잔금 전 (D+7~30)',
        summary: '경계복원측량과 진입도로, 건축 가능 여부를 현장에서 확인합니다.',
        happens: [
          '한국국토정보공사(지적공사)나 측량업체에 경계복원측량을 의뢰해 실제 경계를 확인합니다.',
          '진입도로가 있는지, 그 도로가 내 땅인지 남의 땅인지(통행지역권·사용승낙) 확인합니다.',
          '건축을 계획한다면 관할 구청 건축과에서 건폐율·용적률·높이 제한과 인허가 가능성을 확인합니다.',
          '농지전용·산지전용이 필요하면 인허가 절차와 기간을 미리 봅니다.'
        ],
        point: '맹지(도로에 접하지 않은 땅)는 건축허가가 나오지 않을 수 있고 값도 크게 떨어집니다. 도로에 접하는지는 지적도만으로 부족하고 현장 확인이 필요합니다.',
        safe: '측량 결과 경계가 계약 면적과 다르면 계약서에 정한 정산 기준대로 처리하고, 성과도와 사진을 남겨 두세요.',
        docs: ['경계복원측량 성과도', '진입도로 확인 자료', '건축 가능 여부 확인 메모', '농지전용·산지전용 서류']
      },
      {
        no: 4, short: '잔금·이전', title: '잔금 · 소유권 이전 등기', when: '잔금일 (보통 D+30~60)',
        summary: '잔금과 동시에 서류를 받고, 그날 등기를 접수합니다.',
        happens: [
          '잔금을 치르고 매도용 인감증명서·등기필증·토지대장 등 서류를 받습니다.',
          '법무사가 소유권이전등기를 접수하고 등기필증을 받습니다.',
          '취득일부터 60일 안에 취득세를 신고·납부합니다(농지 3%, 일반 토지 4% 기준, 지방교육세·농특세 별도).',
          '지목 변경·분할·합병이 필요하면 측량과 지적정리를 진행합니다.'
        ],
        point: '토지 등기는 서류가 다 모여야 끝납니다. 잔금일에 받을 서류 목록을 미리 만들어 두고, 하나라도 빠지면 잔금을 미루는 것이 안전합니다.',
        safe: '잔금 직전 등기부등본을 다시 떼어 새 근저당·가압류가 없는지 확인하고, 등기접수증을 보관하세요.',
        docs: ['잔금 영수증', '매도용 인감증명서', '등기필증', '등기접수증', '취득세 납부 영수증']
      }
    ],
    terms: [
      {
        q: '토지이용계획확인원에서는 뭘 보나요?',
        short: '용도지역·행위제한·건폐율·용적률',
        why: '왜 필요할까요',
        body: [
          '토지이용계획확인원은 그 땅에 무엇을 지을 수 있고 무엇이 제한되는지를 한 장에 정리한 서류입니다. 계약 전에 가장 먼저 떼야 하는 문서입니다.',
          '용도지역(주거·상업·공업·녹지·관리·농림·자연환경보전)에 따라 건폐율과 용적률 상한이 다릅니다. 예를 들어 제2종일반주거지역은 건폐율 60%·용적률 250%, 계획관리지역은 40%·100%가 기준이고, 지자체 조례로 더 낮출 수 있습니다.',
          '여기에 개발제한구역·상수원보호구역·문화재보호구역 같은 규제가 겹치면 사실상 건축이 어려울 수 있습니다.'
        ],
        facts: [['어디서', '정부24·구청'], ['확인 1', '용도지역'], ['확인 2', '행위제한·규제']]
      },
      {
        q: '맹지(도로 없는 땅)는 왜 문제인가요?',
        short: '건축법상 2m 이상 도로에 접해야 건축할 수 있습니다',
        why: '왜 필요할까요',
        body: [
          '건축법은 건축물의 대지가 2미터 이상의 도로에 접하도록 정하고 있습니다. 도로에 접하지 않은 땅을 흔히 맹지라고 부릅니다.',
          '맹지는 건축허가가 나오지 않을 수 있어 주거·상업 용도로 쓰기 어렵고, 값을 크게 낮춰 부르는 경우가 많습니다. 농사나 임야로는 쓸 수 있어도 "건축 가능"이라고 들었다면 반드시 확인해야 합니다.',
          '도로에 접해 보여도 그 도로가 사유지라 통행 권리가 없을 수 있습니다. 지적도와 현장, 등기부의 통행지역권·사용승낙을 함께 보세요.'
        ],
        facts: [['기준', '건축법상 2m 이상 도로'], ['확인', '지적도 + 현장'], ['주의', '사유지 도로·통행권']]
      },
      {
        q: '농지를 살 때 농지취득자격증명이 왜 필요한가요?',
        short: '없으면 소유권 이전 등기가 되지 않습니다',
        why: '왜 필요할까요',
        body: [
          '농지법은 농지를 취득하려는 사람이 농업경영 계획과 자금·노동력을 갖췄는지 시·군·구의 확인을 받도록 하고 있습니다. 이것이 농지취득자격증명입니다.',
          '자격증명 없이 계약하면 소유권이전등기를 할 수 없어 계약금만 잃고 땅은 받지 못하는 상황이 생길 수 있습니다. 상속 등 법이 정한 예외가 있습니다.',
          '주말농장·체험영농 목적도 면적 기준이 있고, 임야나 잡종지는 농지가 아니어도 산지전용 제한을 따로 봐야 합니다.'
        ],
        facts: [['발급', '시·군·구청'], ['없으면', '등기 불가'], ['특약', '미발급 시 계약 해제']]
      },
      {
        q: '경계측량은 언제 하나요?',
        short: '계약 전이나 잔금 전, 경계가 의심될 때',
        why: '왜 필요할까요',
        body: [
          '경계복원측량은 지적공부에 등록된 경계를 땅 위에 다시 표시하는 측량입니다. 담장이나 울타리가 지적도와 다를 때 실제 경계를 확인할 수 있습니다.',
          '계약 전에 하면 면적 차이와 침범 여부를 알고 가격을 정할 수 있고, 잔금 전에 하면 인수 직전 상태를 확인할 수 있습니다. 비용은 보통 매수인 부담으로 협의합니다.',
          '측량 결과 경계가 다르면 계약서에 정한 정산 기준(면적 비례 정산 등)대로 처리하고, 성과도와 사진을 보관하세요.'
        ],
        facts: [['누가', '지적공사·측량업체'], ['언제', '계약 전·잔금 전'], ['남길 것', '성과도·사진']]
      },
      {
        q: '분묘·지상권·압류는 어떻게 확인하나요?',
        short: '등기부와 토지대장, 그리고 현장',
        why: '왜 필요할까요',
        body: [
          '등기부등본의 갑구·을구에서 소유권 제한(가압류·가처분·경매)과 지상권·지역권·임차권을 확인합니다.',
          '분묘기지권은 등기에 나오지 않는 경우가 많습니다. 현장에 분묘가 있으면 소유자·연고자와 이장 합의가 필요하고, 합의 없이 사면 땅을 쓰기 어렵습니다.',
          '토지대장의 지목·면적과 실제가 다르면 지적정리(분할·합병·지목변경)가 필요할 수 있습니다. 비용과 기간을 계약 전에 확인하세요.'
        ],
        facts: [['등기부', '갑구·을구'], ['현장', '분묘·통행로'], ['주의', '등기에 안 보이는 권리']]
      },
      {
        q: '토지 세금은 주택과 어떻게 다른가요?',
        short: '취득세 3~4%, 비사업용 토지는 양도세 중과',
        why: '왜 필요할까요',
        body: [
          '토지 취득세는 농지 3%, 일반 토지 4%가 기준입니다(지방교육세·농어촌특별세 별도). 주택처럼 1~3% 특례가 적용되지 않습니다.',
          '토지에는 부가가치세가 없습니다. 대신 매도인의 양도소득세가 큰 변수입니다.',
          '일정 기간 사업에 쓰지 않은 비사업용 토지를 팔면 양도소득세가 기본세율에 10%포인트 더해지고 장기보유특별공제도 받지 못합니다. 취득 전에 내가 이 땅을 어떻게 쓸 것인지를 세무사와 확인하세요.'
        ],
        facts: [['취득세', '농지 3%·일반 4%'], ['부가세', '없음'], ['양도세', '비사업용 +10%p']]
      }
    ],
    checks: [
      ['등기부등본 (계약 전날·잔금일)', '소유자·근저당·가압류·지상권'],
      ['토지대장', '지목·면적·소유자'],
      ['토지이용계획확인원', '용도지역·행위제한·규제'],
      ['지적도·현장 사진', '모양과 접도, 담장 대조'],
      ['도로 접도·진입로 확인', '맹지 여부, 통행 권리'],
      ['농지취득자격증명 (농지인 경우)', '계약 전 발급 가능 여부'],
      ['토지거래허가 여부', '허가구역이면 허가 후 계약'],
      ['경계복원측량', '성과도와 면적 차이 확인'],
      ['분묘·지상권·임차인 확인', '현장과 등기부'],
      ['건축 가능 여부 (건축 계획 시)', '건폐율·용적률·인허가'],
      ['취득세·중개보수 정산', '농지 3%·일반 4%, 60일 내'],
      ['잔금일 받을 서류 목록', '인감증명서·등기필증·측량도']
    ],
    money: [
      { when: '계약일', tag: 'D-day', items: [
        { name: '계약금 (매매가의 5~10%)', to: '매도인 계좌', why: '자격·허가가 필요한 땅이면 계약금을 보내기 전에 조건을 먼저 확인하세요.' }
      ]},
      { when: '계약 후', items: [
        { name: '중개보수', to: '도담부동산', why: '토지는 주택과 다른 요율이 적용되고, 법정 상한 안에서 협의합니다.' }
      ]},
      { when: '잔금 전', items: [
        { name: '경계복원측량비', to: '지적공사·측량업체', why: '경계와 면적을 실제로 확인하는 비용입니다. 보통 매수인이 부담합니다.' },
        { name: '법무사 보수 (등기 준비)', to: '법무사', why: '소유권이전등기 대행 비용입니다. 잔금일에 함께 정산합니다.' },
        { name: '농지전용·산지전용 비용 (해당 시)', to: '관공서·대행사', why: '쓰임을 바꾸려면 인허가가 필요하고 시간과 비용이 듭니다.' }
      ]},
      { when: '잔금일', tag: '동시이행', items: [
        { name: '잔금 (매매가 − 계약금)', to: '매도인 계좌', why: '잔금과 동시에 인감증명서·등기필증 등 서류를 받습니다.' },
        { name: '인지세', to: '국세', why: '계약서 2통 기준. 보통 매도인·매수인이 반반 부담합니다.' }
      ]},
      { when: '잔금 후', items: [
        { name: '취득세', to: '구청', why: '농지 3%, 일반 토지 4% 기준(지방교육세·농특세 별도). 취득일부터 60일 안.' },
        { name: '지적정리 (분할·합병·지목변경)', to: '측량업체·구청', why: '필요한 경우에만 듭니다. 계약 전에 필요 여부를 확인하세요.' }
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
      return TYPES.indexOf(p) !== -1 ? p : 'toji';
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

  /* 유형별로 달라야 하는 '계약 전날 확인' 카드 */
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
