/* 도담부동산 계약진행현황판 전용 서비스 워커
   범위: /status/ 한정. 루트 실거래가 앱의 서비스 워커는 캐시 우선이라
   진행현황 HTML 이 예전 화면으로 남을 수 있어, 현황판은 네트워크 우선으로 둔다. */
const VERSION = 'dodam-v1-status';           // 루트 SW 정리 대상이 되지 않도록 접두사 유지
const SHELL = VERSION + '-shell';
const SHELL_FILES = ['./', 'index.html', 'status.css', 'status.js', '../icon.svg'];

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
        keys.filter((k) => k.startsWith(VERSION) && k !== SHELL).map((k) => caches.delete(k))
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
