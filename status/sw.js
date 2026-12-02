/* 도담부동산 계약 안내 · 현황판 전용 서비스 워커
   범위: /status/ 한정. 현황·고객 데이터는 항상 최신이어야 하므로 네트워크 우선. */
const VERSION = 'dodam-v2-status';
const SHELL = VERSION + '-shell';
const SHELL_FILES = [
  './',
  'index.html',
  'guide.css?v=1',
  'status.css?v=5',
  'js/core.js?v=1',
  'js/guide-data.js?v=1',
  'js/guide.js?v=1',
  'js/board.js?v=1',
  'js/admin.js?v=1',
  'js/app.js?v=1',
  '../icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL)
      .then((cache) => Promise.all(
        SHELL_FILES.map((f) => cache.add(f).catch(() => {}))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('dodam-v') && k.indexOf('-status') > 0 && k !== SHELL).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (!url.pathname.startsWith('/status/')) return;

  const isData = url.pathname.endsWith('.json');
  const isDoc = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');

  // 데이터·페이지: 네트워크 우선 (현황이 항상 최신이어야 함), 실패 시 캐시
  if (isData || isDoc) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(SHELL).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./')))
    );
    return;
  }

  // 정적 파일: 캐시 우선 + 뒤에서 갱신
  event.respondWith(
    caches.match(req).then((hit) => {
      const network = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(SHELL).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || network;
    })
  );
});
