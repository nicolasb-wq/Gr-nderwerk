const CACHE_NAME = 'gruenderwerk-app-v22.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles/main.css',
  './manifest.webmanifest',
  './assets/app-icon.svg',
  './assets/world-map.svg',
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
  './js/dynasty.js',
  './js/expansions.js',
  './js/changelog.js',
  './js/masterplan.js',
  './js/crashguard.js',
  './js/privatelife_deep.js',
  './js/global_empire.js',
  './js/legal_and_tax.js',
  './js/bitlife_pack.js',
  './js/v18_realism.js',
  './js/v19_features.js',
  './js/feedback.js',
  './js/v22_onboarding_rivals.js',
  './js/changelog.js',
  './js/masterplan.js',
  './js/crashguard.js',
  './js/privatelife_deep.js',
  './js/global_empire.js',
  './js/legal_and_tax.js',
  './js/bitlife_pack.js',
  './js/changelog.js',
  './js/masterplan.js',
  './js/crashguard.js',
  './js/privatelife_deep.js',
  './js/global_empire.js',
  './js/legal_and_tax.js',
  './js/bitlife_pack.js'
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

  // Network-first mit cache: 'no-store' für HTML, JS & CSS, damit Updates sofort aktiv sind!
  const isCode = url.pathname === '/' || url.pathname.endsWith('.html') || url.pathname.endsWith('.js') || url.pathname.endsWith('.css');
  const fetchReq = isCode ? new Request(req, { cache: 'no-store' }) : req;
  event.respondWith(
    fetch(fetchReq)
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
