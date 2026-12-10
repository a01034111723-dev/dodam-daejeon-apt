/* 도담부동산 · 계약 안심 가이드 화면 */
(function () {
  'use strict';
  var D = window.DODAM;
  var esc = D.esc;

  D.contactHtml = function (opts) {
    opts = opts || {};
    return '<section class="contact">' +
      '<div class="contact-top">' +
        '<span class="contact-avatar">남</span>' +
        '<div class="contact-who"><strong>도담부동산 남미애 대표</strong>' +
          '<span>도담공인중개사사무소 · 아파트·분양권 전문</span></div>' +
      '</div>' +
      '<p class="contact-msg">' + (opts.msg || '계약 전에 확인할 것이 남아 있다면, 서명하기 전에 연락 주세요. 대표가 직접 확인하고 설명해 드립니다.') + '</p>' +
      '<div class="contact-btns">' +
        '<a class="btn btn-call" href="tel:' + D.TEL + '">' + D.ico.phone + '전화 <span class="num">' + D.PHONE + '</span></a>' +
        '<a class="btn btn-sms" href="sms:' + D.TEL + '">' + D.ico.sms + '문자 보내기</a>' +
      '</div>' +
      '<a class="btn btn-kakao" href="' + D.KAKAO + '" target="_blank" rel="noopener">' + D.ico.chat + '카카오톡 오픈채팅 상담</a>' +
      '<div class="contact-links">' +
        '<a href="tel:' + D.TEL_OFFICE + '">' + D.ico.phone + '사무실 ' + D.OFFICE + '</a>' +
        '<a href="' + D.HOME + '" target="_blank" rel="noopener">' + D.ico.home + '도담부동산 홈페이지</a>' +
        '<a href="' + D.APP + '" target="_blank" rel="noopener">' + D.ico.chart + '대전 아파트·분양권 실거래가</a>' +
        '<a href="' + D.BLOG + '" target="_blank" rel="noopener">' + D.ico.blog + '네이버 블로그</a>' +
        '<a href="' + D.YT + '" target="_blank" rel="noopener">' + D.ico.play + '유튜브 도담부동산</a>' +
      '</div>' +
      '<p class="contact-addr">' + D.ico.pin + '<span>' + esc(D.ADDR) + '</span></p>' +
      (opts.asks ? '<ul class="contact-asks">' + opts.asks.map(function (a) {
        return '<li><strong>' + esc(a[0]) + '</strong><span>' + esc(a[1]) + '</span></li>';
      }).join('') + '</ul>' : '') +
    '</section>';
  };

  D.footerHtml = function (extra) {
    return '<p class="foot-line">도담공인중개사사무소 · 대표 남미애 · 대전광역시 유성구 도안대로 311, 더샵 도안트위넌스 2단지 상가 104호</p>' +
      '<p class="foot-line">사무실 ' + D.OFFICE + ' · 휴대폰 ' + D.PHONE + '</p>' +
      '<p class="foot-line"><a href="' + D.KAKAO + '" target="_blank" rel="noopener">카카오톡 오픈채팅으로 상담하기</a></p>' +
      '<p class="foot-line"><a href="../guide/sale/">매매 계약안심 가이드 — 고객에게 보낼 공유용 페이지</a></p>' +
      '<p class="foot-line dim">' + (extra || '이 페이지는 고객 안내용으로 검색에 노출되지 않습니다.') + '</p>';
  };

  /* ---------- 공통 조각 ---------- */
  function typeTabs(active, embedded) {
    if (embedded) return '';
    return '<nav class="type-tabs" aria-label="거래 유형">' +
      D.guideTypes.map(function (t) {
        var on = t.id === active;
        return '<a class="type-tab' + (on ? ' on' : '') + '" href="?type=' + t.id + '"' + (on ? ' aria-current="page"' : '') + '>' +
          '<span class="tt-no">' + t.no + '</span><span class="tt-label">' + esc(t.label) + '</span></a>';
      }).join('') +
    '</nav>';
  }

  function tocHtml() {
    var items = [['g-flow', '①', '계약 흐름'], ['g-terms', '②', '용어·서류'], ['g-check', '③', '준비물'], ['g-money', '④', '돈·세금'], ['g-contact', '⑤', '안심 상담']];
    return '<nav class="toc" aria-label="목차">' + items.map(function (i) {
      return '<a href="#' + i[0] + '" data-goto="' + i[0] + '"><span class="toc-no">' + i[1] + '</span>' + i[2] + '</a>';
    }).join('') + '</nav>';
  }

  function secHead(no, title, sub) {
    return '<header class="sec-head"><span class="sec-no">' + no + '</span><div class="sec-head-txt">' +
      '<h2>' + title + '</h2>' + (sub ? '<p>' + sub + '</p>' : '') + '</div></header>';
  }

  /* ---------- 랜딩 ---------- */
  D.renderLanding = function (root) {
    var cards = D.guideTypes.map(function (t) {
      return '<a class="type-card" href="?type=' + t.id + '">' +
        '<div class="type-card-top"><span class="type-no">' + t.no + '</span>' +
          '<span class="type-go">' + D.ico.arrow + '</span></div>' +
        '<strong>' + esc(t.label) + '</strong>' +
        '<span class="type-short">' + esc(t.short) + '</span>' +
        '<ul>' + t.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
      '</a>';
    }).join('');

    root.innerHTML =
      '<section class="g-hero landing-hero">' +
        '<p class="eyebrow">도담부동산 · 계약 안심 가이드</p>' +
        '<h1>계약서에 서명하기 전에,<br><span class="hl">내 돈과 권리가 어디로 가는지</span> 먼저 보세요.</h1>' +
        '<p class="hero-sub">처음 집을 사거나 전세를 구하면 서류 이름부터 낯섭니다. 도담부동산이 계약의 순서와, 그 절차가 왜 필요한지를 고객님 눈높이로 풀어 드립니다. 모르는 채로 도장을 찍지 않으셔도 됩니다.</p>' +
        '<div class="hero-chips"><span>' + D.ico.check + '계약 전 확인</span><span>' + D.ico.check + '준비물 체크</span><span>' + D.ico.check + '명의변경 계산</span></div>' +
      '</section>' +

      '<section class="type-pick">' +
        '<div class="type-pick-head"><h2>어떤 계약을 앞두고 계신가요?</h2>' +
          '<p>거래 유형을 고르시면 그 계약에 맞는 순서·서류·준비물만 보여 드립니다.</p></div>' +
        '<div class="type-grid">' + cards + '</div>' +
      '</section>' +

      '<section class="map-card">' +
        '<h2>가이드는 이렇게 구성했습니다</h2>' +
        '<ol>' +
          '<li><span class="map-no">①</span><div><strong>계약 진행 흐름</strong><p>지금 어느 단계인지, 다음에 무엇을 하는지 단계별로</p></div></li>' +
          '<li><span class="map-no">②</span><div><strong>헷갈리는 용어·서류</strong><p>계약서를 읽다가 막히면 펼쳐 보는 설명</p></div></li>' +
          '<li><span class="map-no">③</span><div><strong>내 손으로 챙기는 준비물</strong><p>하나씩 체크하는 목록, 이 휴대폰에만 저장</p></div></li>' +
          '<li><span class="map-no">④</span><div><strong>돈·세금·정산</strong><p>돈이 언제 어디로 나가는지, 분양권 필요금액 계산기</p></div></li>' +
          '<li><span class="map-no">⑤</span><div><strong>도담부동산 안심 상담</strong><p>서명 전에 확인할 것이 남아 있다면 전화 한 통</p></div></li>' +
        '</ol>' +
      '</section>' +

      '<a class="guide-public" href="../guide/sale/">' +
        '<span class="guide-public-txt"><strong>고객에게 보낼 매매 계약안심 가이드</strong>' +
          '<span>등기·서류·준비물 체크리스트 — 계약 전에 보내는 공유용 페이지</span></span>' +
        '<span class="guide-public-go" aria-hidden="true">↗</span>' +
      '</a>' +

      D.contactHtml({
        msg: '계약을 앞두고 있거나, 계약서 조항이 걸리시면 서명 전에 연락 주세요. 대표가 직접 확인하고 설명해 드립니다.',
        asks: [
          ['계약서에 이런 조항이 있는데 괜찮을까요?', '사진으로 보내 주시면 함께 읽어 드립니다.'],
          ['잔금일을 옮겨야 할 것 같아요', '은행·법무사·관리사무소 일정을 다시 맞춰 드립니다.'],
          ['이 금액이 맞는지 모르겠어요', '중개보수·취득세·정산 항목을 하나씩 계산해 드립니다.'],
          ['분양권 명의변경이 가능한가요?', '분양계약서와 전매 제한 기간을 확인해 드립니다.']
        ]
      });

    D.foot.innerHTML = D.footerHtml();
    D.foot.hidden = false;
    D.setTopbar('계약 안심 가이드', '');
  };

  /* ---------- 가이드 ---------- */
  D.renderGuide = function (root, opts) {
    opts = opts || {};
    var type = opts.type || 'sale';
    var g = D.guide[type] || D.guide.sale;
    var embedded = !!opts.embedded;
    var storeKey = opts.storeKey || ('dodam.guide.check.' + type);

    var stepButtons = g.steps.map(function (s, i) {
      return '<button type="button" class="step-chip' + (i === 0 ? ' on' : '') + '" data-step="' + i + '" role="tab" aria-selected="' + (i === 0) + '">' +
        '<span class="sc-no">' + (i + 1) + '</span><span class="sc-label">' + esc(s.title) + '</span></button>';
    }).join('');

    var termsHtml = g.terms.map(function (t) {
      return '<details class="term">' +
        '<summary><span class="term-q"><span class="q-mark">Q</span><span>' + esc(t.q) + '</span></span>' +
          '<span class="term-one">' + esc(t.one) + '</span>' +
          '<span class="term-plus" aria-hidden="true">' + D.ico.plus + '</span></summary>' +
        '<div class="term-body">' +
          t.body.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
          '<dl class="facts">' + t.facts.map(function (f) {
            return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>';
          }).join('') + '</dl>' +
        '</div>' +
      '</details>';
    }).join('');

    var checks = D.store.get(storeKey);
    var ids = g.checklist.map(function (c) { return c.id; });
    checks = checks.filter(function (id) { return ids.indexOf(id) >= 0; });

    var checklistHtml = g.checklist.map(function (c) {
      var on = checks.indexOf(c.id) >= 0;
      return '<li class="chk-item' + (on ? ' checked' : '') + '" data-id="' + esc(c.id) + '" role="checkbox" tabindex="0" aria-checked="' + on + '">' +
        '<span class="chk-box" aria-hidden="true">' + D.ico.check + '</span>' +
        '<span class="chk-body"><span class="chk-label">' + esc(c.label) + '</span>' +
          (c.note ? '<span class="chk-note">' + esc(c.note) + '</span>' : '') + '</span></li>';
    }).join('');

    var moneyIntro = type === 'lease'
      ? '보증금과 월세, 중개보수가 언제 나가는지 순서대로 정리했습니다. 금액은 예시가 아니라 구조로 이해하시면 됩니다.'
      : (type === 'presale'
        ? '프리미엄과 잔금, 명의변경 비용이 언제 나가는지 순서대로 정리했습니다. 금액은 예시가 아니라 구조로 이해하시면 됩니다.'
        : '계약금·중도금·잔금이 언제 나가는지 순서대로 정리했습니다. 금액은 예시가 아니라 구조로 이해하시면 됩니다.');

    var moneyHtml = g.money.map(function (m) {
      return '<div class="money-stage">' +
        '<div class="money-when"><span class="ms-when">' + esc(m.when) + '</span><span class="ms-stage">' + esc(m.stage) + '</span></div>' +
        '<div class="money-items">' + m.items.map(function (it) {
          return '<div class="money-item"><div class="mi-top"><strong>' + esc(it.name) + '</strong><span>' + esc(it.who) + '</span></div>' +
            '<p>' + esc(it.desc) + '</p></div>';
        }).join('') + '</div></div>';
    }).join('');

    root.innerHTML =
      '<section class="g-hero' + (embedded ? ' embedded' : '') + '">' +
        '<p class="eyebrow">' + (embedded ? '계약 안심 가이드 · ' + esc(g.label) : '도담부동산 · ' + g.no + ' ' + esc(g.label)) + '</p>' +
        '<h1>' + g.heroTitle + '</h1>' +
        '<p class="hero-sub">' + esc(g.heroSub) + '</p>' +
      '</section>' +

      typeTabs(type, embedded) +

      '<div class="keyline"><span class="kl-badge">한 줄 핵심</span><p>' + esc(g.keyline) + '</p></div>' +

      tocHtml() +

      '<section class="sec" id="g-flow">' +
        secHead('01', '계약 진행 흐름', '지금 우리가 있는 곳') +
        '<div class="step-picker" role="tablist" aria-label="계약 단계">' + stepButtons + '</div>' +
        '<article class="step-panel" id="stepPanel"></article>' +
        '<div class="final-check">' +
          '<div class="final-head"><span class="fc-badge">계약 전날</span>' +
            '<h3>마지막으로 이 세 가지만 확인하세요</h3></div>' +
          '<ol>' + g.finalChecks.map(function (f) {
            return '<li><strong>' + esc(f.title) + '</strong><span>' + esc(f.desc) + '</span></li>';
          }).join('') + '</ol>' +
        '</div>' +
      '</section>' +

      '<section class="sec" id="g-terms">' +
        secHead('02', '헷갈리는 용어·서류', '왜 필요할까요?') +
        '<p class="sec-intro">' + esc(g.label) + '에서 가장 많이 나오는 질문입니다. 접어 두었다가 계약서를 읽다가 막히면 펼쳐 보세요.</p>' +
        '<div class="terms">' + termsHtml + '</div>' +
        '<p class="sec-outro">' + D.ico.info + '용어가 계속 헷갈리면, 서명하기 전에 편하게 물어보세요. 설명은 짧게, 확인은 확실하게 해 드립니다.</p>' +
      '</section>' +

      '<section class="sec" id="g-check">' +
        secHead('03', '내 손으로 챙기는 준비물', '체크리스트') +
        '<div class="card chk">' +
          '<div class="card-head"><h2 class="card-title">' + esc(g.label) + ' 준비물<small>하나씩 체크해 보세요</small></h2>' +
            '<span class="chk-meter"><span class="ring" style="--p:0"><span>0</span></span>0 / ' + g.checklist.length + '</span></div>' +
          '<div class="g-bar" aria-hidden="true"><span style="width:0%"></span></div>' +
          '<ul class="chk-list">' + checklistHtml + '</ul>' +
          '<div class="chk-foot"><p class="chk-hint">체크 상태는 이 휴대폰에만 저장되고 사무소로 전송되지 않습니다.<br>발급일이 정해진 서류는 잔금일 3일 이내에 떼어 두면 가장 안전합니다.</p>' +
            '<button class="link-btn" type="button" data-chk-reset>체크 초기화</button></div>' +
        '</div>' +
      '</section>' +

      '<section class="sec" id="g-money">' +
        secHead('04', '돈·세금·정산 한눈에 보기', '언제, 누구에게, 왜 나가는 돈일까요?') +
        '<p class="sec-intro">' + moneyIntro + '</p>' +
        '<div class="money-flow">' + moneyHtml + '</div>' +
        '<div class="note-box">' + D.ico.info + '<p>' + esc(g.moneyNote) + '</p></div>' +
        (g.calc ? calcHtml() : '<p class="calc-hint-link">분양권 전매를 앞두고 있다면 <a href="?type=presale">명의변경 필요금액 계산기</a>를 함께 보세요.</p>') +
      '</section>' +

      '<section class="sec" id="g-contact">' +
        secHead('05', '도담부동산 안심 상담', '서명 전에 물어보세요') +
        D.contactHtml({
          asks: [
            ['계약서에 이런 조항이 있는데 괜찮을까요?', '사진으로 보내 주시면 함께 읽어 드립니다.'],
            ['잔금일을 옮겨야 할 것 같아요', '은행·법무사·관리사무소 일정을 다시 맞춰 드립니다.'],
            ['이 금액이 맞는지 모르겠어요', '중개보수·취득세·정산 항목을 하나씩 계산해 드립니다.'],
            ['분양권 명의변경이 가능한가요?', '분양계약서와 전매 제한 기간을 확인해 드립니다.']
          ]
        }) +
      '</section>' +
      (embedded ? '<p class="embedded-back"><button type="button" class="link-btn" data-back-board>' + D.ico.back + '진행 현황으로 돌아가기</button></p>' : '');

    /* 단계 선택 */
    var panel = root.querySelector('#stepPanel');
    function paintStep(i) {
      var s = g.steps[i];
      if (!s) return;
      panel.innerHTML =
        '<div class="sp-top"><span class="sp-no">' + (i + 1) + '<small>/' + g.steps.length + '</small></span>' +
          '<div class="sp-title-wrap"><h3>' + esc(s.title) + '</h3><span class="sp-when">' + esc(s.when) + '</span></div></div>' +
        '<p class="sp-desc">' + esc(s.desc) + '</p>' +
        '<div class="sp-block"><h4>이 단계에서 하는 일</h4><ul>' + s.todo.map(function (t) {
          return '<li>' + esc(t) + '</li>';
        }).join('') + '</ul></div>' +
        '<div class="sp-check"><span class="spc-label">' + D.ico.shield + '확인할 것</span><p>' + esc(s.check) + '</p></div>' +
        '<div class="sp-dodam"><span class="spd-label">도담이 함께합니다</span><p>' + esc(s.dodam) + '</p></div>';
    }
    paintStep(0);

    root.querySelectorAll('[data-step]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        root.querySelectorAll('[data-step]').forEach(function (b) {
          b.classList.remove('on');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('on');
        btn.setAttribute('aria-selected', 'true');
        paintStep(+btn.getAttribute('data-step'));
      });
    });

    /* 목차 */
    root.querySelectorAll('[data-goto]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var el = document.getElementById(a.getAttribute('data-goto'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    /* 체크리스트 */
    var list = root.querySelector('.chk-list');
    var bar = root.querySelector('.g-bar > span');
    var meter = root.querySelector('.chk-meter');
    var total = g.checklist.length;

    function syncMeter() {
      var on = list.querySelectorAll('.chk-item.checked').length;
      var pct = total ? Math.round((on / total) * 100) : 0;
      meter.innerHTML = '<span class="ring" style="--p:' + pct + '"><span>' + (pct === 100 ? '✓' : pct) + '</span></span>' + on + ' / ' + total;
      bar.style.width = pct + '%';
    }
    function toggle(item) {
      var id = item.getAttribute('data-id');
      var on = !item.classList.contains('checked');
      item.classList.toggle('checked', on);
      item.setAttribute('aria-checked', on ? 'true' : 'false');
      var arr = D.store.get(storeKey);
      var idx = arr.indexOf(id);
      if (on && idx < 0) arr.push(id);
      if (!on && idx >= 0) arr.splice(idx, 1);
      D.store.set(storeKey, arr);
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
    var reset = root.querySelector('[data-chk-reset]');
    if (reset) {
      reset.addEventListener('click', function () {
        if (!window.confirm('체크한 준비물을 모두 해제할까요?')) return;
        D.store.set(storeKey, []);
        list.querySelectorAll('.chk-item.checked').forEach(function (el) {
          el.classList.remove('checked');
          el.setAttribute('aria-checked', 'false');
        });
        syncMeter();
        D.toast('체크를 초기화했습니다');
      });
    }
    syncMeter();

    if (g.calc) wireCalc(root);

    var back = root.querySelector('[data-back-board]');
    if (back && opts.onBack) back.addEventListener('click', opts.onBack);

    D.foot.innerHTML = D.footerHtml(embedded ? '고객 전용 페이지 · 검색에 노출되지 않습니다.' : '');
    D.foot.hidden = false;
    D.setTopbar(embedded ? '계약 안심 가이드' : '계약 안심 가이드', '');
  };

  /* ---------- 계산기 ---------- */
  function calcHtml() {
    return '<div class="calc" id="calc">' +
      '<div class="calc-head"><span class="calc-icon">' + D.ico.won + '</span>' +
        '<div><h3>도안 분양권 명의변경 필요금액 계산기</h3>' +
        '<p>단지군을 고르고 금액을 입력하면 바로 계산됩니다.</p></div></div>' +
      '<div class="calc-groups" role="group" aria-label="단지군 선택">' +
        D.calcGroups.map(function (c, i) {
          return '<button type="button" class="calc-group' + (i === 0 ? ' on' : '') + '" data-group="' + c.id + '">' +
            '<strong>' + esc(c.label) + '</strong><span>' + esc(c.memo) + '</span></button>';
        }).join('') +
      '</div>' +
      '<div class="calc-form">' +
        fieldHtml('cBase', '분양가', '예: 90,482') +
        fieldHtml('cOption', '옵션비', '예: 4,000') +
        fieldHtml('cExt', '확장비', '예: 1,500') +
        fieldHtml('cPremium', '프리미엄', '마이너스도 입력') +
      '</div>' +
      '<div class="calc-result">' +
        '<div class="cr-label">명의변경 필요금액</div>' +
        '<div class="cr-value" id="crValue">–</div>' +
        '<div class="cr-sub" id="crSub">금액을 입력하면 바로 계산됩니다.</div>' +
        '<div class="cr-table" id="crTable"></div>' +
      '</div>' +
      '<p class="calc-note">' + D.ico.info + '<span>도담부동산 실무 기준 계산입니다. 시행사 정산 기준과 계약 조건에 따라 달라질 수 있으니 명의변경 전에 사무소에서 확인해 주세요.</span></p>' +
    '</div>';
  }

  function fieldHtml(id, label, ph) {
    return '<label class="field" for="' + id + '"><span class="field-label">' + label + '</span>' +
      '<span class="input-wrap"><input id="' + id + '" type="text" inputmode="numeric" autocomplete="off" placeholder="' + ph + '"><em>만원</em></span></label>';
  }

  function wireCalc(root) {
    var group = D.calcGroups[0];
    var base = root.querySelector('#cBase');
    var opt = root.querySelector('#cOption');
    var ext = root.querySelector('#cExt');
    var prem = root.querySelector('#cPremium'); 
    var valueEl = root.querySelector('#crValue');
    var subEl = root.querySelector('#crSub');
    var tableEl = root.querySelector('#crTable');

    root.querySelectorAll('[data-group]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        root.querySelectorAll('[data-group]').forEach(function (b) { b.classList.remove('on'); });
        btn.classList.add('on');
        var found = D.calcGroups.filter(function (c) { return c.id === btn.getAttribute('data-group'); })[0];
        if (found) group = found;
        update();
      });
    });

    function pct(v) { return Math.round(v * 100) + '%'; }

    function update() {
      var b = D.parseNum(base.value) || 0;
      var o = D.parseNum(opt.value) || 0;
      var e = D.parseNum(ext.value) || 0;
      var p = D.parseNum(prem.value) || 0;
      var hasAny = [base, opt, ext, prem].some(function (el) { return D.parseNum(el.value) !== null; });

      if (!hasAny) {
        valueEl.textContent = '–';
        subEl.textContent = '금액을 입력하면 바로 계산됩니다.';
        tableEl.innerHTML = '';
        return;
      }

      var bPart = b * group.base;
      var oPart = o * group.option;
      var ePart = e * group.ext;
      var total = bPart + oPart + ePart + p;

      valueEl.textContent = D.manwon(total);
      subEl.textContent = group.label + ' 기준 · ' + group.memo;

      var rows = [
        ['분양가의 ' + pct(group.base), bPart],
        ['옵션비의 ' + pct(group.option), oPart],
        ['확장비의 ' + pct(group.ext), ePart]
      ];
      if (p !== 0) rows.push(['프리미엄', p]);

      tableEl.innerHTML = rows.map(function (r) {
        return '<div class="cr-row"><span>' + esc(r[0]) + '</span><b>' + D.manwon(r[1]) + '</b></div>';
      }).join('') +
      '<div class="cr-row total"><span>합계</span><b>' + D.manwon(total) + '</b></div>';
    }

    [base, opt, ext, prem].forEach(function (el) {
      el.addEventListener('input', update);
    });
    update();
  }
})();
