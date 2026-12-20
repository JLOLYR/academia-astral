/* Academia Astral: funcionamiento como aplicación y uso sin conexión.
   Las páginas se piden primero a internet (así siempre se ve la versión nueva);
   si no hay conexión, se usa la copia guardada. */
const CACHE = 'academia-astral-v2';
const BASE = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
const SESIONES = Array.from({ length: 28 }, (_, i) => 'sesiones/sesion-' + String(i + 1).padStart(2, '0') + '.html');

self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });

self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('supabase.co')) return;               // la sala en vivo nunca se guarda
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(url.pathname, cp)); } return r; })
      .catch(() => caches.match(url.pathname).then(m => m || caches.match(req, { ignoreSearch: true }))));
    return;
  }
  // bibliotecas y tipografías externas: copia guardada y actualización en segundo plano
  e.respondWith(caches.match(req).then(m => { const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; }).catch(() => m); return m || net; }));
});

self.addEventListener('message', e => {
  if (!e.data || e.data.tipo !== 'guardarTodo') return;
  const src = e.source; let n = 0;
  e.waitUntil(caches.open(CACHE).then(async c => {
    for (const s of SESIONES) {
      try { const p = new URL(s, self.registration.scope).pathname; const r = await fetch(s, { cache: 'no-store' }); if (r.ok) await c.put(p, r); } catch (err) { }
      n++; src && src.postMessage({ tipo: 'progreso', n, total: SESIONES.length });
    }
    for (const u of ['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js']) { try { const r = await fetch(u, { mode: 'no-cors' }); await c.put(u, r); } catch (err) { } }
    src && src.postMessage({ tipo: 'listo' });
  }));
});
