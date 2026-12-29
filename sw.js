// Service worker: lets the app open without connection.
// - The app itself (index.html): network first, cached copy as fallback (updates arrive immediately)
// - Versioned CDN files (supabase-js, fonts): cache first
// - Supabase API calls are NEVER cached (data goes through the app's own offline copy)
const CACHE = 'despeses-v7.1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './favicon-32.png'];
// Same address as in index.html: without this library the app can't start, so it is saved from the first visit
const LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.118.0/dist/umd/supabase.js';

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all([c.addAll(SHELL), c.add(LIB).catch(() => {})])) // a CDN failure must not block the update
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function save(req, res) {
  const copy = res.clone();
  caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('supabase.co')) return; // live data: never cache

  const sameOrigin = url.origin === self.location.origin;
  const isCdn = /(^|\.)cdn\.jsdelivr\.net$|(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);

  if (sameOrigin && (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/'))) {
    // Saved copy of the page; index.html only stands in for the app itself
    const cached = () => caches.match(req, { ignoreSearch: true })
      .then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined));
    e.respondWith(
      fetch(req).then(res => {
        if (res.ok) { save(req, res); return res; }
        // Server error (500, 503...): never saved, and the saved copy is better than an error page
        return res.status >= 500 ? cached().then(r => r || res) : res;
      }).catch(() => cached().then(r => r || Response.error()))
    );
    return;
  }
  if (sameOrigin || isCdn) {
    e.respondWith(
      caches.match(req).then(cached => {
        const net = fetch(req).then(res => {
          if (res.ok || res.type === 'opaque') save(req, res);
          return res;
        }).catch(() => cached || Response.error());
        return cached || net;
      })
    );
  }
});
