/* Offline cache (only active when served over https). Bump VERSION after changing files. */
const VERSION = "lq-v17";
const FILES = [
  "./", "index.html", "css/app.css", "icon.svg", "manifest.webmanifest",
  "js/bank.js", "js/config.js", "js/store.js", "js/sync.js", "js/voice.js", "js/mastery.js", "js/engine.js", "js/ai.js", "js/plan.js", "js/writing.js", "js/coach.js", "js/robot.js", "js/cs.js", "js/pyworker.js", "js/setup.js", "js/tutor.js", "data/csa.js", "js/csa.js", "js/app.js",
  "data/math-g3.js", "data/math-g4.js", "data/math-g5.js", "data/math-g6.js", "data/math-g7.js",
  "data/ela-g3.js", "data/ela-g4.js", "data/ela-g5.js", "data/ela-g6.js", "data/ela-g7.js", "data/math-g8.js", "data/math-g9.js", "data/ela-g8.js", "data/ela-g9.js", "data/benchmarks-ext.js", "data/writing.js", "data/cs-g3.js", "data/cs-g5.js", "data/cs-g7.js", "data/comp-g3.js", "data/comp-g4.js", "data/comp-g5.js", "data/comp-g6.js", "data/comp-g7.js", "data/cs-python.js",
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Network first (so updates show up), fall back to cache when offline. Never touch API calls.
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request))
  );
});
