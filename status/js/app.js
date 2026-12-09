/* 도담부동산 · 통합 웹앱 라우터
   /status/                      → 계약 안심 가이드 (거래 유형 선택)
   /status/?type=sale|lease|presale → 해당 유형 가이드
   /status/?c=<토큰>              → 고객 맞춤 현황판 (+ &view=guide)
   /status/?admin=1              → 소장님 관리 모드 */
(function () {
  'use strict';
  var D = window.DODAM;
  var app = document.getElementById('app');
  var modePill = document.getElementById('modePill');
  var brandSub = document.getElementById('brandSub');
  var topCall = document.getElementById('topCall');
  var topKakao = document.getElementById('topKakao');

  D.foot = document.getElementById('foot');

  D.setTopbar = function (sub, pill, cls) {
    if (brandSub) brandSub.textContent = sub || '계약 안심 가이드';
    if (!modePill) return;
    if (pill) {
      modePill.hidden = false;
      modePill.textContent = pill;
      modePill.className = 'mode-pill' + (cls ? ' ' + cls : '');
    } else {
      modePill.hidden = true;
    }
    if (topCall) topCall.hidden = !!(pill && cls === 'demo');
    if (topKakao) topKakao.hidden = !!(pill && cls === 'demo');
  };

  function renderError(title, body, withCall) {
    app.innerHTML =
      '<section class="err">' +
        '<div class="err-mark">' + D.ico.info + '</div>' +
        '<h1>' + D.esc(title) + '</h1>' +
        '<p>' + body + '</p>' +
        (withCall ? '<a class="btn btn-call" href="tel:' + D.TEL + '">' + D.ico.phone + '도담부동산에 전화</a>' : '') +
        '<a class="err-home" href="./">' + D.ico.back + '계약 안심 가이드로 돌아가기</a>' +
      '</section>';
    D.foot.innerHTML = D.footerHtml();
    D.foot.hidden = false;
    D.setTopbar('계약 안심 가이드', '');
  }

  var params = new URLSearchParams(location.search);
  var token = (params.get('c') || '').trim();
  var type = (params.get('type') || '').trim();
  var view = params.get('view') || '';

  if (params.get('admin') === '1') {
    D.renderAdmin(app);
  } else if (token) {
    if (!/^[A-Za-z0-9_-]{4,40}$/.test(token)) {
      renderError('링크를 확인해 주세요', '주소가 올바르지 않습니다.<br>문자로 받은 링크를 그대로 눌러 주세요.', true);
    } else {
      D.getJSON('data/' + encodeURIComponent(token) + '.json').then(function (d) {
        if (!d || d.token !== token) throw new Error('token');
        D.renderCustomer(app, d, token, { view: view });
      }).catch(function () {
        renderError('현황판을 찾을 수 없습니다', '링크가 만료되었거나 아직 등록 전일 수 있습니다.<br>도담부동산으로 연락 주시면 새 링크를 보내 드립니다.', true);
      });
    }
  } else if (params.has('c')) {
    renderError('링크를 확인해 주세요', '고객 전용 주소에 고객 번호가 없습니다.<br>문자로 받은 링크를 그대로 눌러 주세요.', true);
  } else if (type && D.guide[type]) {
    D.renderGuide(app, { type: type });
  } else {
    D.renderLanding(app);
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {});
    });
  }
})();
