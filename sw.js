// Only manage this game's caches on the shared GitHub Pages origin.
const root = new URL(self.registration.scope);
const prefix = 'gwil-mosaic-public:' + root.pathname + ':';
// Run python3 offline_release.py --prepare once on the final release tree.
const version = 'v78';
// BEGIN generated release
const integrity = {
  'index.html': 'sha256-5tEd34EUcNuxeMP55wuBZ29SooUrEYkRuzKqmGL1n2Q=',
  'library.js': 'sha256-yD+ODZVlBykxjKz2FCeFo99ZlX/IT83gBQua9kTcXMA=',
  'quest.js': 'sha256-9G3gjk4XVqC0BaI1T9zM1jUAtNb3UT9tEsQxzZCGygY=',
  'palette.js': 'sha256-LLdn4zU9lNuhslhBlkONr48hul1p/B2rCX9QYLXPfcY=',
  'learn.js': 'sha256-6WCJkyKdvDZN1XyHDVdrbTNuUYZsqzEtCQmAj/2c/jE=',
  'cube-check.js': 'sha256-uIcBAePAVjh4oZ4i4JMgrX+VWXtdAUTGpkLFeO6q76s=',
  'solve.js': 'sha256-plFxdVwhjgdx27Iv8zyOwSAVWCm/fhc/VSnSzbW5OGU=',
  'solver/complete.js': 'sha256-jIdKbLhsodXyGi57qU7x9Wh4UP/dp0dUvPmQeqYHVB8=',
  'face-scan.js': 'sha256-tvyKii9vSC0A4LDEWR039OXG1VakhQMGE1wB23hFDbo=',
  'tracker.js': 'sha256-166aqtcKRi4HiPbLWM7im7s4dUEk+cZUaZ9rHNCVdw4=',
  'corner.js': 'sha256-V0zR7Ik6IdU8vJ+GDxR5yenrf94VqC05ziQHWHjyDdE=',
  'race.js': 'sha256-Sd92hgdlKPwNIz8KytQwrYtnWF3NZcqKTyJxQztwGuM=',
  'solver/worker.js': 'sha256-RqLDfPv7IXimtOcKhBCQKn7uT6zO6MetgR44XbilhtI=',
  'solver/setup.js': 'sha256-rIbNvDhQ1oP8KIUkawyQlCKWGFIUjr/5RlyjVqvkkWA=',
  'solver/min2phase.js': 'sha256-Cm8DyqLyahNPWO8uWvVu025U0jL/X8IjNyGp2qVN1kw=',
  'solver/exact.wasm': 'sha256-HuVKJKFZ5lEgQr01bpqytAk17GDYgVb1KuBIORD257o=',
};
// END generated release

// Separate even from the legacy cache with the same version number.
// A changed file gets a new namespace even if the version was not bumped.
const cacheName = prefix + version + ':' + Object.values(integrity).join(':');
const home = new URL('index.html', root).href;
const files = new Map([...Object.keys(integrity), 'studio.webmanifest',
  'quest-180.png', 'quest-192.png', 'quest-512.png', 'quest-maskable.png'
].map(file => [new URL(file, root).href, file]));

function releaseRequest(url) {
  return new Request(url, {
    cache: 'reload', redirect: 'error', mode: 'same-origin',
    integrity: integrity[files.get(url)] || ''
  });
}

self.addEventListener('install', event => {
  // addAll commits the entire batch or nothing. An interrupted download or
  // even a 200 response with stale code must leave the active release alone.
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(Array.from(files.keys(), releaseRequest))).then(async () => {
      // Legacy workers fetch new HTML while keeping old scripts on every visit.
      const legacy = (await caches.keys()).some(key =>
        key.startsWith(prefix) && /^v\d+$/.test(key.slice(prefix.length)));
      if (legacy) await self.skipWaiting();
    }));
});

// For subsequent updates, let the browser wait for the last old tab to close. Forcing activation or
// claiming a page halfway through loading could mix releases again.
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== cacheName)
      .map(key => caches.delete(key))
  )));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  url.hash = '';
  const key = url.href === root.href ? home : url.href;
  if (!files.has(key)) return;
  // Never refresh just the HTML. If an individual entry was evicted, only
  // accept that release's bytes from the network, including on navigation.
  event.respondWith(caches.match(key, {cacheName}).then(hit =>
    hit || fetch(releaseRequest(key))));
});
