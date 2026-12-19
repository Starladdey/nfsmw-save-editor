// Offline copy of the site. Online the network always wins, the copy is only for when there is none.
const CACHE = 'nfsmw-12019217';
const FILES = ["/assets/carbon.webp","/assets/demo/DEMO","/assets/favicon-96.png","/assets/favicon.svg","/assets/guides/add-a-car.webp","/assets/guides/blacklist-rank-10.webp","/assets/guides/download-changes.webp","/assets/guides/junkman-parts.webp","/assets/icon-192.png","/assets/icon-512.png","/assets/icon-maskable-512.png","/css/guide.css?v=269c50b6","/css/style.css?v=f6cb738c","/guides/","/guides/need-for-speed-save-editors/","/guides/nfsmw-100-percent-save/","/guides/nfsmw-browser-save-editor/","/guides/nfsmw-junkman-parts/","/guides/nfsmw-money-and-bounty/","/guides/nfsmw-pink-slips/","/guides/nfsmw-save-file-any-blacklist/","/guides/nfsmw-save-file-location/","/guides/nfsmw-unlock-all-cars-m3-gtr/","/","/js/app.js?v=544be70f","/manifest.webmanifest"];
const FONTS = 'nfsmw-fonts';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'no-cache' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('nfsmw-') && k !== CACHE && k !== FONTS).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function site(req, url) {
  const cache = await caches.open(CACHE);
  if (url.searchParams.has('v')) { // the address changes with the content, so the copy can't be old
    const hit = await cache.match(req);
    if (hit) return hit;
  }
  try {
    return await fetch(req);
  } catch (err) {
    const copy = await cache.match(req, { ignoreSearch: !url.searchParams.has('v') }) ?? (req.mode === 'navigate' ? await cache.match('/') : undefined);
    if (copy) return copy;
    throw err;
  }
}

async function font(req) {
  const cache = await caches.open(FONTS);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
  return res;
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(font(e.request));
  else if (url.origin === location.origin && !url.pathname.startsWith('/api/')) e.respondWith(site(e.request, url));
});
