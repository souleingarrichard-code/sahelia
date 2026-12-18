/* Gardiens de Sahelia : garde le jeu sur le téléphone pour jouer sans Internet. */
const CACHE = 'sahelia-126cea9dc5c4';
const FICHIERS = ["./", "app.js", "art.js", "data.js", "fonts.css", "icone-180.png", "icone-192.png", "icone-512.png", "icone-masque-512.png", "index.html", "ios.css", "manifest.webmanifest", "missions.js", "moteur.js", "savoir.js", "style.css", "web.js"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(l => Promise.all(l.filter(k => k.startsWith('sahelia-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  e.respondWith(caches.match(q, { ignoreSearch: true }).then(r => r || fetch(q).catch(() =>
    q.mode === 'navigate' ? caches.match('./') : Response.error())));
});
