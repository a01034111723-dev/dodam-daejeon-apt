/* 도담부동산 상가 계약 안심 가이드 — 화면 로직
   · 상가 매매·임대차 단독 화면(/guide/sangga/)
   · 단계 타임라인 + '지금 내 단계' 표시
   · 용어 아코디언, 준비물 체크리스트(localStorage), 돈·세금 흐름
*/
(function () {
  'use strict';

  /* 하위 경로(/guide/sangga/)에서는 window.DODAM_APP 으로
     한 유형만 골라 단독 화면으로 그린다(탭 없음). */
  var ALL_TYPES = ['sangga'];
  var SINGLE = String(window.DODAM_APP || '').replace(/[^a-z]/g, '');
  if (ALL_TYPES.indexOf(SINGLE) === -1) SINGLE = '';
  var TYPES = SINGLE ? [SINGLE] : ALL_TYPES;
  var STORE_KEY = SINGLE ? 'dodam-contract-guide:' + SINGLE + ':v1' : 'dodam-contract-guide:v1';

  var DATA = {
    sangga: {
      name: '상가 매매·임대차',
      promise: '<b>상가는 주택과 적용 법이 다릅니다</b> — 건축물대장의 용도(위반건축물 여부)를 먼저 보고, 사업자등록과 확정일자로 내 보증금을 지키는 것이 계약의 핵심입니다.',
      flowIntro: '상가는 <b>영업을 담는 그릇을 사거나 빌리는 일</b>입니다. 주택처럼 전입신고로 끝나지 않고, ① 이 건물에 내 업종이 허가되는지 ② 권리금과 시설을 어떻게 넘겨받는지 ③ 보증금을 어떤 순서로 지키는지가 계약의 성패를 가릅니다. 계약금을 내고 잔금·인수까지 보통 2주에서 1개월입니다.',
      termsIntro: '상가 계약에서 가장 많이 막히는 여섯 가지입니다. 계약서를 읽다가 멈추면 펼쳐 보세요.',
      moneyIntro: '상가는 <b>보증금·권리금·부가세</b>가 따로 움직입니다. 시점별로 누구에게 어떤 돈이 나가는지 정리했습니다. 금액이 아니라 구조를 이해하시면 됩니다.',
      safeTitle: '상가 계약 전날, 마지막으로 이 세 가지',
      safeList: [
        ['건축물대장의 용도와 위반건축물 표시', '내 업종이 들어갈 수 있는 용도인지, 시정명령이 걸린 건물인지'],
        ['권리금·시설 목록이 계약서와 같은지', '금액, 지급 시점, 넘겨받는 집기 목록을 한 장씩 대조'],
        ['임대인 신분증과 등기부상 소유자', '대리인이라면 위임장과 인감증명서까지 확인']
      ],
      checkFoot: '상가는 <b>사업자등록 신청일</b>이 대항력의 시작입니다. 잔금일이나 인도일과 같은 날 신청하면 그다음 날 0시부터 효력이 생깁니다.',
      steps: [
        {
          no: 1, short: '사전 확인', title: '사전 확인 — 건축물대장·업종 제한·권리금', when: '계약 전 (D-7 ~ D-day)',
          summary: '이 건물에 내 업종이 가능한지, 권리금과 시설이 얼마인지부터 확인합니다.',
          happens: [
            '건축물대장을 떼어 건물 용도(제1·2종 근린생활시설, 판매시설 등)와 위반건축물 표시를 확인합니다.',
            '관할 구청에 내 업종이 그 용도에 허가되는지 확인합니다. 용도가 맞지 않으면 영업신고·인허가가 나오지 않습니다.',
            '등기부등본으로 소유자·근저당·가압류를 확인하고, 임대인 신분증의 이름과 같은지 봅니다.',
            '현장에서 권리금(영업권·시설·바닥권)의 범위와 금액을 듣고, 기존 임차인의 임대차계약서를 확인합니다.'
          ],
          point: '상가에서 가장 비싼 실수는 "계약하고 나서 영업신고가 안 나오는 것"입니다. 건축물대장 용도와 업종 제한은 계약 전에 확인해야 되돌릴 수 있습니다.',
          safe: '위반건축물이거나 용도가 맞지 않으면 이행강제금·영업정지 위험이 있습니다. 특약에 "인허가 불가 시 계약 해제와 계약금 반환"을 넣어 두세요.',
          docs: ['건축물대장', '등기부등본', '토지이용계획확인원', '기존 임대차계약서', '임대인 사업자등록증']
        },
        {
          no: 2, short: '계약 체결', title: '계약 체결 — 권리금 계약서·시설 목록·원상복구', when: '계약일 (D-day)',
          summary: '보증금·차임·권리금, 시설 인수와 원상복구 기준을 문서로 남깁니다.',
          happens: [
            '임대차라면 보증금·차임·관리비·계약기간·갱신 조건을 정하고 임대차계약서를 씁니다.',
            '권리금이 있으면 임대차계약서와 별도로 권리금 계약서를 씁니다. 상가임대차보호법은 권리금 계약을 서면으로 작성해 교부하도록 정하고 있습니다.',
            '넘겨받는 시설·집기·간판 목록을 사진과 함께 계약서에 붙입니다. "있는 그대로 인수"인지 "철거 후 인수"인지 정합니다.',
            '원상복구 범위와 기준일을 특약으로 정합니다. 어디까지 원래대로 돌려놓아야 하는지가 퇴거 때 분쟁이 됩니다.'
          ],
          point: '권리금은 "얼마를 주는가"보다 "무엇을 받는가"가 중요합니다. 시설 목록과 원상복구 기준이 없으면 권리금을 냈는데도 빈 가게를 받을 수 있습니다.',
          safe: '권리금 계약서에 금액·지급 시점·반환 조건(임대차가 성립하지 않을 때)을 적고, 임대인의 동의와 확인 서명을 받아 두세요.',
          docs: ['임대차계약서 2통', '권리금 계약서', '시설·집기 목록(사진)', '원상복구 특약', '인지세']
        },
        {
          no: 3, short: '잔금 준비', title: '잔금 전 준비 — 사업자등록·부가세·포괄양수도', when: '잔금일 1~2주 전',
          summary: '세금계산서와 사업자등록 시점을 정합니다. 여기서 부가세가 수백만 원 갈립니다.',
          happens: [
            '매매라면 매매대금에서 토지분과 건물분을 어떻게 나눌지 확인합니다. 보통 기준시가 비율로 나눕니다.',
            '매도인이 일반과세자라면 건물분에 부가가치세 10%가 붙습니다. 포괄양수도(사업양도)로 계약하면 부가세를 주고받지 않습니다.',
            '임대차라면 잔금일에 사업자등록을 낼 준비(임대차계약서·신분증·도장)를 해 둡니다.',
            '관리사무소에서 관리비·장기수선충당금·예치금을 확인하고, 간판·주차 규약을 봅니다.'
          ],
          point: '부가세는 잔금일에 현금으로 나가는 돈입니다. 포괄양수도로 처리할 수 있는 거래인지(임차인 승계·과세유형 일치)를 계약 전에 세무사와 확인하세요.',
          safe: '계약서에 "부가세 별도"인지 "포함"인지 반드시 적습니다. 적지 않으면 나중에 누가 낼지를 두고 다툽니다.',
          docs: ['매매계약서(토지·건물 가액 구분)', '사업자등록 준비물', '관리비 정산서', '세무 상담 메모']
        },
        {
          no: 4, short: '잔금·개업', title: '잔금·개업 — 확정일자와 시설 인수', when: '잔금일 (보통 D+14~30)',
          summary: '돈을 치르는 날, 사업자등록과 확정일자를 같은 날 신청합니다.',
          happens: [
            '잔금과 동시에 열쇠, 시설 목록에 적힌 물건, 관련 서류를 받습니다.',
            '임대차라면 잔금일(인도일)에 사업자등록을 신청하고, 임대차계약서에 확정일자를 받습니다. 다음 날 0시부터 제3자에게 대항할 수 있습니다.',
            '매매라면 법무사가 소유권이전등기를 접수하고, 취득일부터 60일 안에 취득세를 신고·납부합니다.',
            '간판·통신·전기·가스 명의 변경과 필요한 업종의 영업신고를 진행합니다.'
          ],
          point: '상가 보증금을 지키는 순서는 인도 → 사업자등록 → 확정일자입니다. 이 세 가지가 갖춰져야 경매 때 우선변제를 받을 수 있습니다.',
          safe: '잔금 직전 등기부등본을 다시 떼어 새 근저당·가압류가 없는지 확인하고, 확정일자 접수증을 보관하세요.',
          docs: ['잔금 영수증', '사업자등록증', '확정일자 받은 임대차계약서', '등기접수증', '시설 인수 확인서']
        }
      ],
      terms: [
        {
          q: '건축물대장·위반건축물은 왜 꼭 봐야 하나요?',
          short: '용도가 맞지 않으면 영업신고부터 막힙니다',
          why: '왜 필요할까요',
          body: [
            '건축물대장은 이 건물이 어떤 용도로 허가된 건물인지 보여 주는 공적장부입니다. 같은 상가라도 제1종 근린생활시설인지, 제2종인지, 판매시설인지에 따라 들어갈 수 있는 업종이 다릅니다.',
            '"위반건축물" 표시가 있으면 불법 증축이나 용도변경으로 시정명령이나 이행강제금이 걸린 상태입니다. 그 건물에서는 영업신고나 인허가가 나오지 않을 수 있습니다.',
            '계약 전에 건축물대장과 토지이용계획확인원을 떼고, 관할 구청에 내 업종이 가능한지 확인하는 것이 가장 확실합니다.'
          ],
          facts: [['어디서', '정부24·구청'], ['확인 1', '건물 용도'], ['확인 2', '위반건축물 표시']]
        },
        {
          q: '상가임대차보호법의 대항력은 어떻게 생기나요?',
          short: '인도 + 사업자등록, 그다음 날 0시부터',
          why: '왜 필요할까요',
          body: [
            '상가 임차인은 건물을 인도받고 사업자등록을 신청하면 그다음 날 0시부터 제3자에게 대항할 수 있습니다. 건물이 팔려도 새 주인에게 임대차를 주장할 수 있다는 뜻입니다.',
            '여기에 임대차계약서에 확정일자를 받으면, 경매·공매 때 후순위 권리자보다 보증금을 먼저 돌려받는 우선변제권이 생깁니다.',
            '상가임대차보호법은 환산보증금(보증금 + 월차임 × 100)이 일정 금액 이하인 임대차에 적용됩니다. 대전 같은 광역시는 5억 4천만 원, 서울은 9억 원입니다. 이 금액을 넘어도 대항력·확정일자·계약갱신요구권 등은 그대로 적용됩니다.'
          ],
          facts: [['대항력', '인도 + 사업자등록'], ['우선변제', '여기에 확정일자'], ['광역시 기준', '환산보증금 5억 4천만 원']]
        },
        {
          q: '권리금 계약서와 10년 계약갱신청구권이 뭔가요?',
          short: '권리금은 서면으로, 갱신은 최초 계약 포함 10년까지',
          why: '왜 필요할까요',
          body: [
            '권리금은 영업권·시설·거래처처럼 눈에 보이지 않는 영업의 가치에 대한 대가입니다. 상가임대차보호법은 권리금 계약을 서면으로 작성해 임차인에게 교부하도록 하고, 임대인이 정당한 사유 없이 권리금 회수를 방해하면 손해배상 책임을 지게 합니다.',
            '임차인은 임대차기간이 끝나기 6개월 전부터 1개월 전까지 계약갱신을 요구할 수 있고, 최초 계약기간을 포함해 10년을 넘지 않는 범위에서 갱신됩니다. 임대인은 정당한 사유가 없으면 거절하지 못합니다.',
            '권리를 넘겨받을 때는 기존 임차인의 권리금 계약서와 임대인의 동의 여부를 꼭 확인하세요. 임대인 동의 없이 넘겨받으면 나중에 회수 기회를 잃을 수 있습니다.'
          ],
          facts: [['갱신 요구', '만료 6개월 ~ 1개월 전'], ['기간', '최초 계약 포함 10년'], ['권리금', '서면 계약 필수']]
        },
        {
          q: '상가 부가세는 언제 붙나요?',
          short: '건물분 10%, 포괄양수도면 생략',
          why: '왜 필요할까요',
          body: [
            '상가를 매매할 때 토지분은 부가세가 면제되지만 건물분에는 10%의 부가가치세가 붙습니다. 매매가에서 토지와 건물을 기준시가 비율로 나눠 계산합니다.',
            '매도인의 사업을 그대로 넘겨받는 포괄양수도(사업양도)로 계약하면 재화의 공급이 아니어서 부가세를 주고받지 않습니다. 임차인 승계, 과세유형 일치 같은 요건을 갖춰야 합니다.',
            '일반 매매로 부가세를 냈다면 일반과세자로 사업자등록을 하고 신고해 매입세액으로 환급받을 수 있습니다. 다만 환급까지 몇 달이 걸릴 수 있어 잔금 때 현금이 필요합니다.'
          ],
          facts: [['건물분', '10%'], ['토지분', '면세'], ['포괄양수도', '요건 충족 시 생략']]
        },
        {
          q: '원상복구는 어디까지 해야 하나요?',
          short: '특약에 범위와 기준일을 적어 두는 것이 전부입니다',
          why: '왜 필요할까요',
          body: [
            '원상복구는 계약이 끝날 때 가게를 처음 상태로 돌려놓는 의무입니다. 어디까지가 "처음 상태"인지는 법이 정해 주지 않고 계약이 정합니다.',
            '인테리어·간판·시설을 그대로 인수하기로 했다면 "퇴거 시 철거하지 않고 현 상태로 인도한다"고 적고, 원상복구를 요구하려면 범위(철거 항목)와 기준일을 구체적으로 적습니다.',
            '권리금을 주고 시설을 인수했다면 퇴거 때 그 시설을 철거해야 하는지도 함께 정해야 합니다. 여기서 다투면 보증금이 통째로 걸립니다.'
          ],
          facts: [['정하는 곳', '계약서 특약'], ['적을 것', '철거 범위·기준일'], ['사진', '인수·인도 시점 촬영']]
        },
        {
          q: '관리비·주차·간판 규약은 왜 확인하나요?',
          short: '영업에 직접 영향을 주는 비용과 제약입니다',
          why: '왜 필요할까요',
          body: [
            '상가 관리비에는 공용전기·청소·경비·수선충당금이 들어갑니다. 같은 면적이라도 건물마다 차이가 크고, 영업이익을 바꿀 수 있습니다.',
            '주차 대수, 간판 위치와 크기, 영업시간, 배달 동선은 건물 규약과 구청 조례가 함께 정합니다. 내 업종에 손님이 오기 어려운 조건이라면 매출이 달라집니다.',
            '관리사무소에서 최근 관리비 고지서와 규약을 받아 보고, 계약서에 "관리비는 규약에 따른다"는 조항이 있는지 확인하세요.'
          ],
          facts: [['확인 1', '최근 관리비 고지서'], ['확인 2', '간판·주차 규약'], ['확인 3', '영업 제한 업종']]
        }
      ],
      checks: [
        ['건축물대장 (용도·위반건축물)', '계약 전 발급분. 용도와 시정명령 여부'],
        ['내 업종의 인허가 가능 여부', '관할 구청·영업신고 기준 확인'],
        ['등기부등본 (계약 전날·잔금일)', '소유자·근저당·가압류'],
        ['임대인(매도인) 신분증·사업자등록증', '대리인이면 위임장과 인감증명서'],
        ['기존 임대차계약서·권리금 계약서', '권리금 범위와 임대인 동의'],
        ['시설·집기 목록과 사진', '인수 항목과 상태를 사진으로'],
        ['원상복구 범위 특약', '철거 항목과 기준일'],
        ['부가세·포괄양수도 확인', '토지·건물 가액 구분, 세무사 확인'],
        ['관리비·주차·간판 규약', '최근 고지서와 규약 사본'],
        ['사업자등록 준비물', '계약서·신분증·도장, 잔금일 신청'],
        ['확정일자 받을 곳', '주민센터·등기소, 잔금일 접수'],
        ['취득세·중개보수 정산', '취득일부터 60일, 상한요율 확인']
      ],
      money: [
        { when: '계약일', tag: 'D-day', items: [
          { name: '계약금 (보증금·매매가의 5~10%)', to: '임대인·매도인 계좌', why: '계약을 지키겠다는 표시입니다. 권리금이 있으면 권리금 계약서에 정한 시점대로 따로 냅니다.' }
        ]},
        { when: '계약 후', items: [
          { name: '중개보수', to: '도담부동산', why: '상가는 주택과 다른 요율이 적용되고, 법정 상한 안에서 협의합니다. 잔금일에 정산하는 것이 보통입니다.' }
        ]},
        { when: '잔금 전', items: [
          { name: '권리금 (별도 계약)', to: '기존 임차인', why: '시설과 영업권을 넘겨받는 대가입니다. 지급 시점과 반환 조건을 권리금 계약서에 적습니다.' },
          { name: '시설·인테리어 보완비', to: '시공사', why: '업종에 맞춘 공사비입니다. 인수 항목과 겹치지 않게 목록을 대조하세요.' }
        ]},
        { when: '잔금일', tag: '권리 확보', items: [
          { name: '보증금 잔액 또는 매매 잔금', to: '임대인·매도인 계좌', why: '잔금과 동시에 열쇠와 시설을 인수합니다. 같은 자리에서 주고받는 것이 원칙입니다.' },
          { name: '건물분 부가가치세 (일반 매매 시)', to: '매도인 (국세)', why: '건물분의 10%입니다. 포괄양수도로 계약하면 주고받지 않습니다.' }
        ]},
        { when: '개업 후', items: [
          { name: '취득세 (매매 시 4.6% 기준)', to: '구청', why: '취득세 4% + 지방교육세 0.4% + 농특세 0.2%. 취득일부터 60일 안에 신고·납부합니다.' },
          { name: '사업자등록·확정일자', to: '주민센터·등기소', why: '수수료는 들지 않지만 시기가 전부입니다. 인도일과 같은 날 신청하세요.' }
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
      return TYPES.indexOf(p) !== -1 ? p : 'sangga';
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
