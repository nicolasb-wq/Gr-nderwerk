const CACHE_NAME = 'gruenderwerk-app-v9.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles/main.css',
  './manifest.webmanifest',
  './assets/app-icon.svg',
  './vendor/three/three.core.js',
  './vendor/three/three.module.js',
  './vendor/three/OrbitControls.js',
  './vendor/three/GLTFLoader.js',
  './vendor/three/OBJLoader.js',
  './vendor/three/RoomEnvironment.js',
  './vendor/three/BufferGeometryUtils.js',
  './vendor/three/SkeletonUtils.js',
  './js/world3d.js',
  './js/app.js',
  './js/engine.js',
  './js/data.js',
  './js/life_and_proptech.js',
  './js/youth_and_lifecycle.js',
  './js/lifecycle_views.js',
  './js/smartphone.js',
  './js/smartphone_views.js',
  './js/realestate_company.js',
  './js/sector_profiles.js',
  './js/operations_and_growth.js',
  './js/scenes.js',
  './js/avatars.js',
  './js/charts.js',
  './js/audio.js',
  './js/prng.js',
  './js/engagement.js',
  './js/drama.js',
  './js/progression.js',
  './js/dynasty.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.includes('/api/')) return;

  // Network-first mit Offline-Cache-Fallback (so bleiben Updates immer frisch, und offline läuft die App weiter!)
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
