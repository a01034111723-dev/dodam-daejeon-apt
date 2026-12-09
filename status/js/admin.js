/* 도담부동산 · 소장님 관리 모드 (?admin=1) */
(function () {
  'use strict';
  var D = window.DODAM;
  var esc = D.esc;

  function guideMsg(type) {
    var g = D.guide[type];
    var lines = {
      sale: ['계약 진행 5단계와 계약 전날 마지막 확인 3가지', '헷갈리는 용어·서류 설명', '준비물 체크리스트', '돈·세금 정산 흐름'],
      lease: ['보증금을 지키는 순서(전입신고·확정일자)', '헷갈리는 용어·서류 설명', '준비물 체크리스트', '돈·세금 정산 흐름'],
      presale: ['명의변경 절차와 필요 서류', '중도금 대출 승계 확인', '준비물 체크리스트', '명의변경 필요금액 계산기']
    }[type] || [];
    return '[도담부동산] ' + g.label + ' 계약 안심 가이드\n\n' +
      '계약 전에 확인할 순서와 서류, 준비물을 정리해 두었습니다.\n' +
      lines.map(function (l) { return '· ' + l; }).join('\n') + '\n\n' +
      D.guideUrl(type) + '\n\n' +
      '보시다가 궁금한 점은 편하게 연락 주세요.\n' +
      '도담부동산 남미애 ' + D.PHONE;
  }

  function clientMsg(c) {
    var head = '[도담부동산] ' + c.customer + ' 님 계약 진행 현황\n\n' +
      (c.property || '') + (c.type ? ' · ' + c.type : '') + '\n';
    var step = c.stepNo ? '지금은 ' + c.stepNo + '단계 ' + (c.stepTitle || '') + ' 단계입니다.' : '';
    var due = c.due ? ' 다음 일정은 ' + D.dateLabel(c.due) + ' (' + D.dday(c.due) + ')입니다.' : '';
    return head + step + due + '\n\n' +
      '아래 링크에서 진행 단계와 준비물을 확인하실 수 있습니다.\n' +
      D.customerUrl(c.token) + '\n\n' +
      '궁금한 점은 언제든 연락 주세요.\n도담부동산 남미애 ' + D.PHONE;
  }

  function randomToken() {
    var chars = 'abcdefghijkmnpqrstuvwxyz23456789';
    var out = '';
    for (var i = 0; i < 10; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
    return out;
  }

  function guideRows() {
    return D.guideTypes.map(function (t) {
      return '<div class="adm-row">' +
        '<div class="adm-row-main"><span class="adm-no">' + t.no + '</span>' +
          '<div><strong>' + esc(t.label) + '</strong><span>' + esc(t.short) + ' · ' + t.points.join(' · ') + '</span></div></div>' +
        '<div class="adm-row-btns">' +
          '<a class="mini-btn" href="?type=' + t.id + '">' + D.ico.arrow + '열어보기</a>' +
          '<button class="mini-btn" type="button" data-copy-guide="' + t.id + '">' + D.ico.link + '링크 복사</button>' +
          '<button class="mini-btn dark" type="button" data-kakao-guide="' + t.id + '">' + D.ico.chat + '카톡 문구</button>' +
        '</div>' +
      '</div>';
    }).join('') +
      '<div class="adm-row">' +
        '<div class="adm-row-main"><span class="adm-no">💬</span>' +
          '<div><strong>도담부동산 오픈카톡</strong><span>손님께 보낼 오픈채팅 주소 · 광고·블로그·프로필에도 쓰실 수 있습니다</span></div></div>' +
        '<div class="adm-row-btns">' +
          '<a class="mini-btn" href="' + D.KAKAO + '" target="_blank" rel="noopener">' + D.ico.arrow + '열어보기</a>' +
          '<button class="mini-btn dark" type="button" data-copy-kakao="1">' + D.ico.link + '주소 복사</button>' +
        '</div>' +
      '</div>';
  }

  function clientRows(clients) {
    if (!clients.length) {
      return '<p class="adm-empty">아직 등록된 고객 현황판이 없습니다. 아래에서 새 고객 링크를 만들어 등록을 요청하세요.</p>';
    }
    return clients.map(function (c) {
      var due = c.due ? '<span class="adm-dday">' + esc(D.dday(c.due)) + '</span> <span class="adm-due">' + D.dateLabel(c.due) + '</span>' : '';
      return '<div class="adm-client">' +
        '<div class="adm-client-top"><div><strong>' + esc(c.customer) + ' 님</strong>' +
          '<span class="adm-prop">' + esc(c.property || '') + ' · ' + esc(c.type || '') + '</span></div>' +
          '<span class="adm-tag">' + esc(c.type || '') + '</span></div>' +
        '<div class="adm-step"><span class="adm-step-k">현재 단계</span>' +
          '<span class="adm-step-v">' + (c.stepNo ? c.stepNo + '. ' : '') + esc(c.stepTitle || '') + '</span>' + due + '</div>' +
        '<div class="adm-row-btns">' +
          '<a class="mini-btn" href="?c=' + encodeURIComponent(c.token) + '">' + D.ico.arrow + '현황판 보기</a>' +
          '<button class="mini-btn" type="button" data-copy-client="' + esc(c.token) + '">' + D.ico.link + '링크 복사</button>' +
          '<button class="mini-btn dark" type="button" data-kakao-client="' + esc(c.token) + '">' + D.ico.chat + '카톡 문구</button>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  D.renderAdmin = function (root) {
    root.innerHTML =
      '<section class="hero adm-hero">' +
        '<p class="eyebrow">도담부동산 · 소장님 관리 모드</p>' +
        '<h1>고객 안내와<br>현황판을 한곳에서</h1>' +
        '<p class="hero-sub">손님께 보낼 안내 링크와 카톡 문구를 복사하고, 등록된 고객의 진행 상황을 확인하는 화면입니다. 일반 손님 화면에는 이 메뉴가 보이지 않습니다.</p>' +
        '<div class="adm-hero-actions">' +
          '<button class="mini-btn" type="button" data-copy-admin>' + D.ico.link + '관리 화면 주소 복사</button>' +
          '<span class="adm-hero-hint">이 주소를 즐겨찾기에 저장해 두세요</span>' +
        '</div>' +
      '</section>' +

      '<section class="adm-sec">' +
        '<div class="adm-sec-head"><span class="sec-no">01</span><div><h2>고객 안내 링크</h2>' +
          '<p>거래 유형별 계약 안심 가이드입니다. 링크나 카톡 문구를 그대로 보내시면 됩니다.</p></div></div>' +
        '<div class="adm-card">' + guideRows() + '</div>' +
      '</section>' +

      '<section class="adm-sec">' +
        '<div class="adm-sec-head"><span class="sec-no">02</span><div><h2>고객 현황판</h2>' +
          '<p>고객마다 링크가 다릅니다. 링크를 받은 고객에게는 본인 현황판만 보입니다.</p></div></div>' +
        '<div class="adm-card" id="clientList"><p class="adm-loading">고객 목록을 불러오는 중…</p></div>' +
        '<p class="adm-footnote">' + D.ico.info + '현재 단계·일정이 바뀌면 채팅으로 알려 주세요. 해당 고객 화면만 고쳐 드립니다.</p>' +
      '</section>' +

      '<section class="adm-sec">' +
        '<div class="adm-sec-head"><span class="sec-no">03</span><div><h2>새 고객 링크 만들기</h2>' +
          '<p>링크와 카톡 문구를 먼저 만들고, 내용은 채팅으로 등록 요청하시면 됩니다.</p></div></div>' +
        '<form class="adm-card gen-form" id="genForm" autocomplete="off">' +
          '<div class="gen-grid">' +
            '<label class="field"><span class="field-label">고객 이름</span><input id="gName" type="text" placeholder="예: 김도안" required></label>' +
            '<label class="field"><span class="field-label">거래 유형</span>' +
              '<select id="gType"><option value="분양권 전매">분양권 전매</option><option value="아파트 매매">아파트 매매</option><option value="전세·월세">전세·월세</option></select></label>' +
            '<label class="field wide"><span class="field-label">단지·매물</span><input id="gProp" type="text" placeholder="예: 힐스테이트 도안리버파크 2단지 84A"></label>' +
            '<label class="field"><span class="field-label">현재 단계</span><input id="gStep" type="text" placeholder="예: 명의변경 서류 준비"></label>' +
            '<label class="field"><span class="field-label">다음 일정</span><input id="gDue" type="date"></label>' +
          '</div>' +
          '<button class="btn gen-btn" type="submit">' + D.ico.plus + '링크 만들기</button>' +
          '<p class="gen-note">' + D.ico.info + '링크는 바로 복사해 쓰실 수 있습니다. 현황판이 열리려면 단계·준비물 내용 등록이 필요하니, 만들어진 JSON을 채팅으로 보내 주세요.</p>' +
          '<div class="gen-result" id="genResult" hidden></div>' +
        '</form>' +
      '</section>' +

      '<section class="adm-sec">' +
        '<div class="adm-sec-head"><span class="sec-no">04</span><div><h2>도담부동산 관리 시트</h2>' +
          '<p>매물·실거래·고객관리를 정리한 구글 시트입니다.</p></div></div>' +
        '<a class="sheet-link" href="' + D.SHEET + '" target="_blank" rel="noopener">' +
          '<span class="sheet-ico">' + D.ico.sheet + '</span>' +
          '<span class="sheet-body"><strong>도담부동산 관리</strong><span>Google 스프레드시트 열기</span></span>' +
          '<span class="bgl-go">' + D.ico.arrow + '</span></a>' +
        '<ol class="adm-steps">' +
          '<li><b>시트에 고객 추가</b><span>‘고객관리’ 탭에 이름·거래 유형·매물·현재 단계를 적습니다.</span></li>' +
          '<li><b>채팅으로 등록 요청</b><span>위에서 만든 JSON이나 시트 내용을 보내 주세요.</span></li>' +
          '<li><b>링크 받아 문자 발송</b><span>등록이 끝나면 고객 전용 링크와 카톡 문구를 복사해 보냅니다.</span></li>' +
        '</ol>' +
      '</section>' +

      '<section class="adm-sec adm-sec-last">' +
        '<div class="adm-privacy">' + D.ico.shield +
          '<div><strong>고객 정보는 최소한만</strong>' +
          '<p>이 페이지는 검색에 노출되지 않지만 공개 주소입니다. 연락처·주민등록번호·상세 주소 같은 민감한 정보는 현황판에 넣지 않습니다.</p></div></div>' +
      '</section>';

    D.foot.innerHTML = D.footerHtml('도담부동산 내부 관리용 · 검색에 노출되지 않습니다.');
    D.foot.hidden = false;
    D.setTopbar('계약 안내·현황 관리', '관리 모드', 'demo');

    /* 고객 목록 */
    var listEl = root.querySelector('#clientList');
    var clients = [];
    D.getJSON('data/clients.json').then(function (data) {
      clients = (data && data.clients) || [];
      listEl.innerHTML = clientRows(clients);
    }).catch(function () {
      listEl.innerHTML = '<p class="adm-empty">고객 목록을 불러오지 못했습니다. 잠시 후 다시 열어 주세요.</p>';
    });

    /* 복사·문구 */
    root.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('button') : null;
      if (!t) return;

      if (t.hasAttribute('data-copy-guide')) {
        D.copyThen(D.guideUrl(t.getAttribute('data-copy-guide')), '안내 링크를 복사했습니다');
      } else if (t.hasAttribute('data-copy-kakao')) {
        D.copyThen(D.KAKAO, '오픈카톡 주소를 복사했습니다');
      } else if (t.hasAttribute('data-kakao-guide')) {
        D.copyThen(guideMsg(t.getAttribute('data-kakao-guide')), '카톡 문구를 복사했습니다');
      } else if (t.hasAttribute('data-copy-client')) {
        D.copyThen(D.customerUrl(t.getAttribute('data-copy-client')), '고객 전용 링크를 복사했습니다');
      } else if (t.hasAttribute('data-kakao-client')) {
        var tok = t.getAttribute('data-kakao-client');
        var c = clients.filter(function (x) { return x.token === tok; })[0];
        if (c) D.copyThen(clientMsg(c), '카톡 문구를 복사했습니다');
      } else if (t.hasAttribute('data-copy-admin')) {
        D.copyThen(location.origin + location.pathname + '?admin=1', '관리 화면 주소를 복사했습니다');
      }
    });

    /* 새 고객 링크 */
    var form = root.querySelector('#genForm');
    var result = root.querySelector('#genResult');
    var made = null;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = root.querySelector('#gName').value.trim();
      if (!name) { root.querySelector('#gName').focus(); return; }
      var type = root.querySelector('#gType').value;
      var prop = root.querySelector('#gProp').value.trim();
      var step = root.querySelector('#gStep').value.trim();
      var due = root.querySelector('#gDue').value;

      var tok = randomToken();
      while (clients.some(function (c) { return c.token === tok; })) tok = randomToken();

      made = { token: tok, customer: name, type: type, property: prop, stepNo: 1, stepTitle: step || '계약 준비', due: due };

      var url = D.customerUrl(tok);
      var msg = clientMsg(made);
      var json = JSON.stringify({
        token: tok, customer: name, trade: '', type: type, property: prop,
        loc: '대전 유성구 도안신도시', unit: '', price: '', contractDate: '',
        updated: new Date().toISOString().slice(0, 10),
        greeting: '도담부동산이 진행 상황을 정리해 두었습니다.',
        steps: [{ title: step || '계약 준비', state: 'active', due: due, desc: '진행 단계를 확인하고 준비물을 챙겨 주세요.' }],
        checklist: [], memo: { lines: ['궁금한 점은 언제든 연락 주세요.'], sign: '도담부동산 · 대표 남미애' }
      }, null, 2);

      result.hidden = false;
      result.innerHTML =
        '<div class="gen-out"><span class="gen-out-k">고객 전용 링크</span>' +
          '<input class="gen-url" id="genUrl" type="text" readonly value="' + esc(url) + '"></div>' +
        '<div class="gen-btns">' +
          '<button class="mini-btn" type="button" data-gen-copy="url">' + D.ico.link + '링크 복사</button>' +
          '<button class="mini-btn dark" type="button" data-gen-copy="kakao">' + D.ico.chat + '카톡 문구</button>' +
          '<button class="mini-btn" type="button" data-gen-copy="json">' + D.ico.doc + 'JSON 복사</button>' +
        '</div>' +
        '<p class="gen-hint">링크·문구는 바로 쓰실 수 있습니다. 현황판 내용은 위 JSON을 채팅으로 보내 주시면 등록해 드립니다.</p>';

      result.querySelectorAll('[data-gen-copy]').forEach(function (b) {
        b.addEventListener('click', function () {
          var kind = b.getAttribute('data-gen-copy');
          if (kind === 'url') D.copyThen(url, '고객 전용 링크를 복사했습니다');
          else if (kind === 'kakao') D.copyThen(msg, '카톡 문구를 복사했습니다');
          else D.copyThen(json, 'JSON을 복사했습니다');
        });
      });
      result.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };
})();
