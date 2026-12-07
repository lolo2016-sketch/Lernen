// Service Worker: Offline-Nutzung.
// Strategie "erst Cache, im Hintergrund aktualisieren": Die App startet sofort, neue Inhalte
// (z. B. neue Themen) erscheinen beim nächsten Öffnen. Eine Versionsnummer muss nicht gepflegt werden.
const CACHE = 'lerntrainer';
const CORE = ['./', './index.html', './app.js', './content/registry.js', './manifest.webmanifest', './icons/icon-192.png'];

self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const own = url.origin === location.origin, font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!own && !font) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const key = e.request.mode === 'navigate' ? './index.html' : e.request;
    const hit = await c.match(key, {ignoreSearch: true});
    const net = fetch(e.request).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(key, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
