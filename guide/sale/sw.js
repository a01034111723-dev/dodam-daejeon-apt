/* 도담부동산 매매 계약안심 — Service Worker (범위 /dodam-daejeon-apt/guide/sale/)
 * 이 앱은 가이드 폴더 아래만 담당한다. 셸(index.html · manifest · 아이콘 + styles.css·app.js·share.js)은
 * network-first — 온라인이면 항상 최신, 실패하면 캐시. 이미지/아이콘은 stale-while-revalidate.
 * sw.js 자신은 캐시하지 않는다.
 */
var VERSION = 'dodam-sale-v4';
var STATIC_CACHE = 'dodam-sale-' + VERSION;
var CACHE_PREFIX = 'dodam-sale-';
var SCOPE = self.registration.scope;

var SHELL = [
  SCOPE,
  SCOPE + 'index.html',
  SCOPE + 'styles.css',
  SCOPE + 'app.js',
  SCOPE + 'share.js',
  SCOPE + 'manifest.webmanifest',
  SCOPE + 'icons/icon-192.png',
  SCOPE + 'icons/icon-512.png',
  SCOPE + 'icons/icon-maskable-512.png',
  SCOPE + 'icons/apple-touch-icon-180.png',
  SCOPE + 'assets/dodam-mark.png'
];

/* network-first 로 다루는 셸/코드 경로 */
var NETWORK_FIRST_PATHS = {};
['', 'index.html', 'styles.css', 'app.js', 'share.js', 'manifest.webmanifest'].forEach(function (p) {
  NETWORK_FIRST_PATHS[new URL(p, SCOPE).pathname] = 1;
});

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(STATIC_CACHE).then(function (cache) {
      return Promise.all(
        SHELL.map(function (url) {
          return cache.add(new Request(url, { cache: 'reload' })).catch(function () { /* 개별 실패는 넘어감 */ });
        })
      );
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (key) {
          return key.indexOf(CACHE_PREFIX) === 0 && key !== STATIC_CACHE;
        }).map(function (key) { return caches.delete(key); })
      );
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('message', function (event) {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  /* sw.js 는 캐시 금지 — 브라우저 기본 동작에 맡긴다 */
  if (url.pathname === new URL('sw.js', SCOPE).pathname) return;

  if (request.mode === 'navigate') {
    event.respondWith(navigateFallback(request));
    return;
  }

  if (NETWORK_FIRST_PATHS[url.pathname]) {
    event.respondWith(networkFirstStatic(request, url.pathname));
    return;
  }

  event.respondWith(staleWhileRevalidate(request));
});

/* 캐시 키는 ?v= 같은 쿼리를 뺀 경로로 통일해 오프라인 fallback 이 항상 잡히게 한다. */
function offlineKey(pathname) {
  var root = new URL(SCOPE).pathname;
  return (pathname === root ? SCOPE + 'index.html' : pathname);
}

function networkFirstStatic(request, pathname) {
  return fetch(request).then(function (response) {
    if (response && response.status === 200) {
      var copy = response.clone();
      var key = offlineKey(pathname);
      caches.open(STATIC_CACHE).then(function (cache) { cache.put(key, copy); }).catch(function () {});
    }
    return response;
  }).catch(function () {
    return caches.open(STATIC_CACHE).then(function (cache) {
      return cache.match(offlineKey(pathname)).then(function (cached) {
        return cached || cache.match(request, { ignoreSearch: true });
      });
    }).then(function (cached) {
      if (cached) return cached;
      return offlineShell();
    });
  });
}

/* 화면 이동(주소 직접 입력·새로고침): 실패하면 저장해 둔 이 앱의 화면 */
function navigateFallback(request) {
  return fetch(request).then(function (response) {
    if (response && response.status === 200) {
      var copy = response.clone();
      caches.open(STATIC_CACHE).then(function (cache) { cache.put(SCOPE + 'index.html', copy); }).catch(function () {});
    }
    return response;
  }).catch(function () {
    return caches.match(SCOPE + 'index.html').then(function (cached) {
      return cached || caches.match(SCOPE) || offlineShell();
    });
  });
}

function staleWhileRevalidate(request) {
  return caches.match(request, { ignoreSearch: true }).then(function (cached) {
    var network = fetch(request).then(function (response) {
      if (response && response.status === 200) {
        var copy = response.clone();
        caches.open(STATIC_CACHE).then(function (cache) { cache.put(request, copy); }).catch(function () {});
      }
      return response;
    }).catch(function () { return cached; });

    return cached || network;
  });
}

/* 아직 캐시가 없는 첫 방문 오프라인 — 안내만 담은 최소 화면 */
function offlineShell() {
  return new Response(
    '<!doctype html><html lang="ko"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>도담 매매 계약안심 — 오프라인</title>' +
    '<body style="margin:0;font-family:system-ui,-apple-system,sans-serif;background:#F8F6F1;color:#1E2430;line-height:1.7">' +
    '<div style="max-width:520px;margin:0 auto;padding:44px 22px">' +
    '<div style="width:46px;height:46px;border-radius:14px;background:#13294B;color:#E7D6B4;display:grid;place-items:center;font-weight:800">도</div>' +
    '<h1 style="font-size:19px;margin:18px 0 8px;letter-spacing:-.02em">인터넷에 연결되어 있지 않아요</h1>' +
    '<p style="margin:0;color:#3B4250;font-size:14px">연결되면 아파트·주택 매매 가이드를 바로 보여 드립니다. 급하시면 도담부동산으로 전화 주세요.</p>' +
    '<p style="margin:16px 0 0"><a href="tel:01034111723" style="display:inline-block;padding:12px 18px;border-radius:12px;background:#C6A15B;color:#231A08;text-decoration:none;font-weight:800">010-3411-1723 전화 상담</a></p>' +
    '</div></body></html>',
    { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}
