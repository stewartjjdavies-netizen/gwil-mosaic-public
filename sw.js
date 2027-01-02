// Only manage this game's caches on the shared GitHub Pages origin.
const root = new URL(self.registration.scope);
const prefix = 'gwil-mosaic-public:' + root.pathname + ':';
// Run python3 offline_release.py --prepare once on the final release tree.
const version = 'v135';
// BEGIN generated release
const integrity = {
  'index.html': 'sha256-pzZf0gsDV56GUG5Sm9NSjFAmfXTWhuTeAEPhlVhSQgA=',
  'library.js': 'sha256-iRKztBNA1Go7Y9xwEYppyNYK3Md1H4Az8hopAZ15YTY=',
  'wca-speed-catalogue.js': 'sha256-NtdvcU9/otGtbapEjsDcr7l/Yw53YowUcl1oJXE4sn0=',
  'quest.js': 'sha256-6Sw4nt3gTiOynFdNXN84VWRONu7MbtyEo1IaTc0+lpk=',
  'palette.js': 'sha256-YKdnafDkZRQLlyvb5kqzuyYaRhYB2YBMPpOosw2/3AA=',
  'learn.js': 'sha256-8/v1fHsoB7nlvPxWzduOKAEycY4hY9sMKSTGPbIdMsE=',
  'learn-words.js': 'sha256-zvErXToLb8dYnf27mM/fZAxyMgprq6Qma4vqiqErFx8=',
  'cube-check.js': 'sha256-uIcBAePAVjh4oZ4i4JMgrX+VWXtdAUTGpkLFeO6q76s=',
  'solve.js': 'sha256-TIRVy8SMtNtY3WsNq3mTwK/EtKlNP8wLeg21H2PyDQU=',
  'enter.js': 'sha256-ESMttZqCwtImy4rsucgLQU1/ogkmnmiJtm5lCbmTfaY=',
  'shortest.js': 'sha256-ll/y7xGRnYkBxEoFRFxIxF/j3jUUuDCkn0Xw25p+iMk=',
  'solver/complete.js': 'sha256-jIdKbLhsodXyGi57qU7x9Wh4UP/dp0dUvPmQeqYHVB8=',
  'face-scan.js': 'sha256-XihiKNPfk2i7exNp0BZ+rCY+j9/FVC4d0/P9c0TcxzQ=',
  'race.js': 'sha256-jrfVb8LmuXRT9nvxaKNEVg9l+s+IS1IUesMD4hWNsMo=',
  'coach.js': 'sha256-TMFYaNyfJJOFVA/FiZD/3HYC2N3zrohSbH1teDaJ2oc=',
  'replay.js': 'sha256-JE1yVeqCpl0ka8NjR6itSCSpOKtuL5Z/xi+pasK65dw=',
  'games/slider-visibility.js': 'sha256-dz8fq+7Xlllb+wy5zWIdFZQvBuwEZyxV5BOJzngM+zo=',
  'games/triangle-slider-core.js': 'sha256-47b/IBuIZ6e6ZmkIfw6aLAl7nulrXVOlnol9JCr/mq8=',
  'games/triangle-slider.js': 'sha256-26IeTHr3yJrliioH7vZ3Tw6WSxKE2uFQfjr7ZWHPWWA=',
  'coach-small.js': 'sha256-ZYCN8JvQfui+h88O5D3l2MtM0ju8KUztRJvp6dHclxQ=',
  'coach-methods.mjs': 'sha256-4LJyK2gMGdnpbU7OVTt0Vqrxlg2y3zPM/30dMxgr9r0=',
  'coach-last-layer.mjs': 'sha256-U2gcunV3gDhSAOkmQpCf1hj5ISQs/DMAE+BX1vLz084=',
  'games/pocket-model.js': 'sha256-UH2Vty9AYBMYXNpF1UnQjLpxavRVJGsoJIFGdmAZcSQ=',
  'games/plot-twist-two-bank.js': 'sha256-edqBkzy1cX+VIunxvT5tKKmnmKnbgQHm+yVpeFOAtao=',
  'games/plot-twist-pyraminx-bank.js': 'sha256-OU8LLm6Y8uWjtUifVEG5q+YIC3zVr7Mf2c9dK34Vo6A=',
  'games/plot-twist-bank.js': 'sha256-SYsVQ5NFUvIKk/iNWnMdIlp5Bu+t099MDzFoyOABiXY=',
  'games/plot-twist.js': 'sha256-qlUnQJuL+6n2ktiOL4EnZ5odLHLwL2rSdiOAx/NNrws=',
  'night-colours.js': 'sha256-IDOvO1mRdfS7UI0s+V6rBGPVgZmCnqMv4bF8tqcJGuE=',
  'night.js': 'sha256-dArDWvSacdfaiqesa9gM552dzbjed6zzFWjCXaPsftA=',
  'games/timer.js': 'sha256-M8PfPrRyCjpvV5jU1F/dNciAvqXJizb4TdLB75JU67c=',
  'two-ortega-cases.js': 'sha256-ZNAMmweElFgTlCmFw1tiNujnsHsN52MG4tz4jmSH/og=',
  'last-layer-cases.js': 'sha256-OdEuLAOulf/yC2lSONAlNm2EZGehdzpIAfaEDKMqNaM=',
  'games/cases.js': 'sha256-3Rx65Q/TrdiuZFwYstm8cx4Sa2mklKrVGANRyeBQMbk=',
  'scramble-names.js': 'sha256-3mQOkTGgLuJd2KfVtsBtHbzuI3axK5PhRQYEzRIixmo=',
  'scramble-share.js': 'sha256-AC4arWeipf2W9zdX8ylclriRyWof8asN/5X9pgFAtEg=',
  'solve-log.js': 'sha256-J/bPjJJiYiHL7FleLCKywye5i2etvK4bbpQMxOysaRw=',
  'my-times.js': 'sha256-xtRIQGheISiJgXAk0DqAeA5YEB8X5yQo7kOaD2SgCoY=',
  'my-stats.js': 'sha256-RSHG3iD1cG8Jv3jVmXxZaEvsjpTcTb+UNs6v/FUVbEc=',
  'history/attempts.mjs': 'sha256-Rs09PEDGY43bW8rGifKoqnhHTQW4kSTtvbrL4WHCU4g=',
  'games/solve-a-cube-bank.js': 'sha256-93PYlWjfqwJFr0d89vjmDctJlI2SXcX8pRiowiNT51A=',
  'games/solve-a-pyraminx-bank.js': 'sha256-oOLYbf/CplUC4je+W4gdlezl8+vOnBSSoZ2Tf6c6IBE=',
  'games/solve-a-cube.js': 'sha256-VRtqtAbUvQ77QMcOFbbuGWMicWelhDOe3r06C5667hA=',
  'games/par-five-banks.js': 'sha256-JM4pjrTmOvmtfOA6B99mRbChWIDH99nf5eNL1b5rzho=',
  'games/par-five.js': 'sha256-M5b3D15g6fSyvXKvxXj8swGjVAU5wId8ccnR+iQ9Q1I=',
  'games/race.js': 'sha256-T1jzNvK1gMAQpyfdtMf2AQR8lg+0hISGVnHlEBkVgIg=',
  'games/rate-me.js': 'sha256-by/XoAWsduR8l84aylc5g4IvttoHcUedGur+GpaooLg=',
  'games/mosaic-two.js': 'sha256-0cqamIr4rJYezJUEEnINye2wZuQ69ry9V0ijqUBpe+M=',
  'games/mosaic-pyraminx.js': 'sha256-72YWJTS48ICqeKG9iKkzbrKWbqy1mVAvj8Q6oH2M7kA=',
  'games/mosaic-pyraminx-faces.mjs': 'sha256-9lhtDPE8CYGGHlfxszEMElq3t+YdjmXp5j+Gre6y/XA=',
  'games/draw-two.js': 'sha256-KFKEVXhMnJpKQlXJKRBZZyXCFPudVQuHK0yrBFmnAsI=',
  'games/chameleon-bank.js': 'sha256-8Y/5QARX0AyPa2FgzemmjLvc051ogR2gMDQSrNTxOhE=',
  'games/chameleon-two-bank.js': 'sha256-gEap63DT3flPicR5Vgi0WpwtoGULqula8guH7v7p6AU=',
  'games/chameleon.js': 'sha256-G8VdPk72S8fFRMml3vsg+ifP6aHuLlQvK0Rj+OoVK/Y=',
  'games/cube-slider-core.js': 'sha256-MbzgPZhaGyYq9IYBAS7Njvqj/vnSdidMRrZYB9lB2RM=',
  'games/cube-slider.js': 'sha256-YRXiJIZrWY4I6ZAa0SNvsGysIKXLkhOTTpg8nxYEUto=',
  'games/memory-cube-two-bank.js': 'sha256-AMBHSwXKkH/Rux1gyGbPZwhH7E+96XBdJHlArygAG+Q=',
  'games/memory-cube-pyraminx-bank.js': 'sha256-tMn9sqgo3yUm3cWg8hVGkog4r4sVxSvrnQbhA8pPs60=',
  'games/memory-cube-bank.js': 'sha256-2WERomaRh/vEMd8yoSN2Yx1zZ+1kPr3I9s9P0rxnAwY=',
  'games/memory-cube.js': 'sha256-bFwyvNdHhHQ4aBU0P95VpRm+6xzuJnTXrvpQ6tRIpmQ=',
  'games/blindfolded.js': 'sha256-UHZch/qd2fISggsd/p43EFaJVmtiuVB9oCtaRCfe9A0=',
  'games/blind-spot-two-math.js': 'sha256-7WG1OopC/v43AbNJPMFg2L24QLsl55qXn4/9tAsH9AU=',
  'games/blind-spot-two-bank.js': 'sha256-K+07rgPh0+uXRGtEzMtgH7WzOdFUeQjhri52cwhNzvs=',
  'games/blind-spot-pyraminx-math.js': 'sha256-Oye/gKZjiLdmDhKmZR+/kjrO0AoEVD4eAQ+KspRzPe8=',
  'games/blind-spot-pyraminx-bank.js': 'sha256-Npu1JRpVBYzghEPFHpnXNW/POBYjCvhDgJKUlem9RZc=',
  'games/blind-spot-math.js': 'sha256-LJF32xPiXFz8DIvTsZ93jJakU+EfQWPhYtsygrIvT0o=',
  'games/blind-spot-bank.js': 'sha256-HNgjWPfCQXMnfLavVs/XvFYJsP0mfq4nWXS/Ok4cGSA=',
  'games/blind-spot.js': 'sha256-eDsyv686R3lFsQIwzGptWYrQKsvnCZid5UHYFvbzY6g=',
  'games/unfolded-pyraminx-model.js': 'sha256-3Lkn/2oksp4yoe7ekQCbQm4WU3wzAOGQKnb2dnaWZgk=',
  'games/unfolded-pyraminx.js': 'sha256-JbKgF34531/R9hT+p3EFbhOM5YLhjPwPNyrpkvJN4vM=',
  'games/unfolded.js': 'sha256-Sx4Akgedp1XgVfWEf1FHesREWTT4QZiBuYELrCFORcs=',
  'games/unfolded-levels.js': 'sha256-gIjuDdhKJHhJhETv/uspOlxQ4qkZlMJYUBSumq71JIs=',
  'pyraminx/net.mjs': 'sha256-YqMq5yJcr+cJp/k4FfvuqVh37P1BVvmbkwUyxuS1tx8=',
  'games/pyraminx.js': 'sha256-+FD448/FSW4ldA012uRQBZPiqKXiqHwU7a6egESTyPw=',
  'pyraminx/saved.js': 'sha256-JXmCtg77VYcf2ZiGJC22fvG9s7fFRZmhp426OKxVhz0=',
  'pyraminx/model.mjs': 'sha256-BhlkAaR1lEzzl1cslQAtvG2l3C6UirizTYaDVZshf8w=',
  'pyraminx/board.mjs': 'sha256-16nUbTlu9AQbPaAdYGN4QC6gCSekpChQogpjfoh+zno=',
  'pyraminx/solver.mjs': 'sha256-+ic+69+Rv7NDwZjVN9UpoWmc8k13btVob5RYCvv4WE4=',
  'pyraminx/early-lesson.mjs': 'sha256-7RmQ6j3nSOZlBxRIg+/N060728zpGOMoE2VfGlBtJ4Y=',
  'pyraminx/edge-lesson.mjs': 'sha256-13qR7sxI8/iYUuAJVJbrl47W9WXbNHPDHo+itsQij1E=',
  'pyraminx/last-edge-cases.mjs': 'sha256-3p7nZ58IMh7bG9wfF/QnrmMg9Y/C8RoLwX/rzoWWliI=',
  'pyraminx/input.mjs': 'sha256-D99MxN0DtTWB0L/8KArUIIQPucWxvWX6uE/J/lluVLs=',
  'pyraminx/playback.mjs': 'sha256-I+oZCMYnob96lPtbtcbhye9jJa+4FDFl62y6lebVqGQ=',
  'pyraminx/scan.mjs': 'sha256-COjqlowTJOk5Hbi2m92l80YvpWBLGFsyEAUMbaJensM=',
  'pyraminx/scan-guide.mjs': 'sha256-uwH3Ud+giHmuYMRCacEQsFeKZJlbVda4Ke4hfIrcRyo=',
  'pyraminx/last-face.mjs': 'sha256-hcRa2+1mJm/rz1QETVBW+Po4Lmt7hQL8WkKqZ7zohKg=',
  'pyraminx/worker.mjs': 'sha256-94uXvNnK9HwGWgimD8PNy9WHF+aCs1KIIvghKjiqbzI=',
  'home-dynamic/pyraminx.mjs': 'sha256-TnQGrh9ZUl5LihiqAYJo79aQw2PELEoynyHbLx4CJLE=',
  'games/starters.js': 'sha256-SkU9x/jNk/gTt5XP8pLOkzkrcha6wRpjoOWXgszV2Yg=',
  'games/one-face-small.js': 'sha256-ZrpPnVwUSdgSOyY7wu0X4w5WX4uvlUvpA1K+FZyC2Xw=',
  'solver/worker.js': 'sha256-eekYN3UzomS/MYD9+fPps1Re0FZA9pj8tbh2PvQyg/s=',
  'solver/setup.js': 'sha256-GfXv7hqWwhf9n63Z0vWf01C7R4z4QNf9A+pQk7yOi0w=',
  'solver/min2phase.js': 'sha256-Cm8DyqLyahNPWO8uWvVu025U0jL/X8IjNyGp2qVN1kw=',
  'solver/exact.wasm': 'sha256-HuVKJKFZ5lEgQr01bpqytAk17GDYgVb1KuBIORD257o=',
  'cube-art.mjs': 'sha256-ccTaLM69NfpINj01gIs9safd+lwB4B5Hxdz/RWalIac=',
  'two/advice.js': 'sha256-SjrhHs+kCh6RzyNYik6zavyQBFgJJ8usj5NCHbMXzVc=',
  'two/pocket.mjs': 'sha256-ezhnlL1AiqWZkR8D5qJfL/OcQR+S3+YMTA+pZ8/Zv3w=',
  'two/shelf.mjs': 'sha256-aElQduGNYER1gHPGbwV5RID70sdZznvvS9RZCZxoZyg=',
  'two/model.mjs': 'sha256-zWSECSdgF4PAD8LN6zY0WGJnrwVCYIjiGNPVk8Y658c=',
  'two/input.mjs': 'sha256-0uIxuTQ5sVVs6Yr1VqnQwgIvv58Bp5anvWA92uqP0ho=',
  'two/saves.mjs': 'sha256-beHiTfqzCfRA1UihipRPngGstJo0gGdmorUKzbbVedU=',
  'two/solver.mjs': 'sha256-wklvZHrk7boEFcPTcedP7fDOr5CgYMfwWz9C+OFQcVo=',
  'two/worker.mjs': 'sha256-rAI+j3DjixgCloBaPqz9mE5Ez5APGTb5njjPZkunR1c=',
  'home-dynamic/mount.mjs': 'sha256-IptM/HWSsGn9A7sqnPPIFkBIFjg1y0GkQlyD/w6lApA=',
  'home-dynamic/layout.mjs': 'sha256-5mDKWYw9fpPiO8kcdcDoDDYyXh/UUSrg21bAmkRwVfg=',
  'home-dynamic/secret.mjs': 'sha256-7mdeJbxoa5pe1Xfbg9eUgZkn1dUgCqb3nHKbYjnnxN8=',
  'home-dynamic/spin.mjs': 'sha256-Wc0foEiVnn5QmMmUVQc6SbaO7SYwVuTdxoXTLl3C0eE=',
  'home-dynamic/mount.css': 'sha256-Q+KR1KMHtlAlfOZ0KT0pkU6NQXiV31kGRiaq5ol5zOE=',
  'home-dynamic/catalog.mjs': 'sha256-bJKDv8ONYXPqFCwhxR62ej9X7ELyD2lS6b8jlMaEZQc=',
  'home-dynamic/words.mjs': 'sha256-c1QYPPuwR9PxtvzhK+fSjfrJMD11djTO+Tk+x3afnrU=',
  'home-dynamic/puzzles.mjs': 'sha256-ErCdTMWAqj76iOaV4aLzwBXISGUnt0qHbN3dhYSo8zc=',
  'home-dynamic/cubes.mjs': 'sha256-5YoW0kPRkIDmrWA0PjONxdpPWH6jKETHl0kxnA5JKq8=',
  'home-dynamic/stickers.mjs': 'sha256-LewhZvTcWl9ADE47XaP5NSA5z18KNLusZbNjtBziy4E=',
  'home-dynamic/design/tiles.json': 'sha256-tpd1N/4glrSa8326xzyEdBHKMqVHfG+e83fdPb7OI3Q=',
  'home-dynamic/brand/wordmark.svg': 'sha256-UD5CMVUT5CM3/YMYa+yucaSX+VPBoNe18uG8OdUxt04=',
  'home-dynamic/brand/wordmark-light.svg': 'sha256-8p+j0V1xAVEHZ32CthVPHGGuAFHh1DJ8E0VCv5hYBqc=',
  'home-dynamic/brand/logo-horizontal.svg': 'sha256-oTUjlGXowmRTHpbrMCWubR1ZFCVuwo3mrPnVS84XDF8=',
  'home-dynamic/fonts/poppins-400.woff2': 'sha256-+WqGp/gJ0yDdHIVhrgN2H0a4puXtkMkbNLj822Cypaw=',
  'home-dynamic/fonts/poppins-700.woff2': 'sha256-ZVIr9bj6dUfENFp9xuPjpW4b0648DRlF6SkCRA2/b1c=',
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

// Unless someone taps "New version ready" and this game is only open once. The page then reloads itself, so
// nothing old is left running. Another open copy would lose its files, so in that case say so and keep waiting.
self.addEventListener('message', event => {
  if (event.data !== 'update') return;
  event.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(open =>
    open.filter(page => page.url.startsWith(root.href)).length > 1
      ? event.ports[0]?.postMessage('open elsewhere') : self.skipWaiting()));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  url.hash = '';
  // Which version is in charge? A page asks before it runs any of the game (see index.html). The lock's name is the page's.
  if (url.href === new URL('running.js', root).href) {
    event.respondWith((async () => {
      const {held = []} = await self.navigator.locks?.query() ?? {};
      const updating = held.some(lock => lock.name === prefix.slice(0, -1) && lock.mode === 'exclusive');
      return new Response(`runningVersion='${updating ? 'updating' : version}'`,
        {headers: {'Content-Type': 'text/javascript', 'Cache-Control': 'no-store'}});
    })());
    return;
  }
  const key = url.href === root.href ? home : url.href;
  if (!files.has(key)) return;
  // Never refresh just the HTML. If an individual entry was evicted, only
  // accept that release's bytes from the network, including on navigation.
  event.respondWith(caches.match(key, {cacheName}).then(hit =>
    hit || fetch(releaseRequest(key))));
});
