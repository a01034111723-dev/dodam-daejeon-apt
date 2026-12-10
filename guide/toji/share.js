/* 도담부동산 계약 안심 가이드 — 링크 보내기 / 주소 복사
 * · data-share      : 휴대폰이면 네이티브 공유 시트(카톡·문자·메모), 안 되면 클립보드 복사
 * · data-share-copy : 공유 시트 없이 클립보드 복사만
 * 주소·제목·설명은 버튼의 data-share-url / data-share-title / data-share-text 에서 읽는다.
 * 각 앱은 자기 주소만 보낸다(다른 거래 앱·허브 주소를 섞지 않는다).
 */
(function () {
  'use strict';

  var TOAST_MSG = '링크가 복사됐어요. 카톡·문자에 붙여넣기 하세요';

  function toast(msg) {
    var el = document.getElementById('shareToast');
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
      /* 아주 오래된 브라우저·인앱 브라우저: 주소를 직접 고를 수 있게 보여 준다 */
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
          /* 사용자가 공유 시트를 닫은 경우는 그대로 둔다 */
          if (err && err.name === 'AbortError') return;
          copyOnly(el);
        });
      } catch (e) {
        copyOnly(el);
      }
      return;
    }
    copyOnly(el);
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    while (t && t !== document) {
      if (t.hasAttribute && t.hasAttribute('data-share-copy')) {
        e.preventDefault();
        copyOnly(t);
        return;
      }
      if (t.hasAttribute && t.hasAttribute('data-share')) {
        e.preventDefault();
        share(t);
        return;
      }
      t = t.parentNode;
    }
  });
})();
