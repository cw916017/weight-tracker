const CACHE_NAME = 'weight-tracker-v2';
const ASSETS = [
    'index.html',
    'manifest.json',
    'https://cdn.jsdelivr.net/npm/chart.js'
];

// 安裝新版後立即接手，確保更新可生效
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

// 清除舊快取，並讓開啟中的頁面使用新版 service worker
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

// 攔截請求，優先使用新版快取
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => response || fetch(event.request))
    );
});
