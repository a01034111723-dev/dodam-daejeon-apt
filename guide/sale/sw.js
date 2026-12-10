/* 도담부동산 · 매매 계약안심 가이드 서비스 워커 (범위 /guide/sale/)
 * 이 앱은 가이드 아래만 담당합니다. 화면·코드는 network-first(온라인이면 최신, 실패하면 저장본),
 * 아이콘은 stale-while-revalidate. sw.js 자신은 캐시하지 않습니다. */
var VERSION = 'dodam-sale-v2';
var CACHE = VERSION;
var SHELL = [
  './',
  'index.html',
  'guide.css',
  'app.js',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  '../../icon.svg'
];
var NETWORK_FIRST = ['./', 'index.html', 'guide.css', 'app.js', 'manifest.webmanifest'];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(SHELL.map(function (url) {
        return cache.add(new Request(url, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (key) {
        return key.indexOf('dodam-sale-') === 0 && key !== CACHE;
      }).map(function (key) { return caches.delete(key); }));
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
  if (url.pathname === new URL('sw.js', self.location.href).pathname) return;

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, './'));
    return;
  }

  var rel = url.pathname.slice(new URL('./', self.location.href).pathname.length);
  if (NETWORK_FIRST.indexOf(rel) !== -1) {
    event.respondWith(networkFirst(request, rel));
    return;
  }

  event.respondWith(staleWhileRevalidate(request));
});

function networkFirst(request, key) {
  return fetch(request).then(function (response) {
    if (response && response.status === 200) {
      var copy = response.clone();
      caches.open(CACHE).then(function (cache) {
        cache.put(key === './' ? './index.html' : key, copy);
      }).catch(function () {});
    }
    return response;
  }).catch(function () {
    return caches.open(CACHE).then(function (cache) {
      return cache.match(key === './' ? './index.html' : key).then(function (cached) {
        return cached || cache.match(request, { ignoreSearch: true });
      });
    }).then(function (cached) {
      return cached || offlineShell();
    });
  });
}

function staleWhileRevalidate(request) {
  return caches.match(request, { ignoreSearch: true }).then(function (cached) {
    var network = fetch(request).then(function (response) {
      if (response && response.status === 200) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(request, copy); }).catch(function () {});
      }
      return response;
    }).catch(function () { return cached; });
    return cached || network;
  });
}

function offlineShell() {
  return new Response(
    '<!doctype html><html lang="ko"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>도담 매매 계약안심 — 오프라인</title>' +
    '<body style="margin:0;font-family:system-ui,-apple-system,sans-serif;background:#FAF7F0;color:#17211D;line-height:1.7">' +
    '<div style="max-width:520px;margin:0 auto;padding:44px 22px">' +
    '<div style="width:46px;height:46px;border-radius:14px;background:#133A2A;color:#F4EFE1;display:grid;place-items:center;font-weight:800">도</div>' +
    '<h1 style="font-size:19px;margin:18px 0 8px;letter-spacing:-.02em">인터넷에 연결되어 있지 않아요</h1>' +
    '<p style="margin:0;color:#3B4250;font-size:14px">연결되면 매매 계약안심 가이드를 바로 보여 드립니다. 급하시면 도담부동산으로 전화 주세요.</p>' +
    '<p style="margin:16px 0 0"><a href="tel:01034111723" style="display:inline-block;padding:12px 18px;border-radius:12px;background:#133A2A;color:#F6F2E8;text-decoration:none;font-weight:800">010-3411-1723 전화 상담</a></p>' +
    '</div></body></html>',
    { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}
