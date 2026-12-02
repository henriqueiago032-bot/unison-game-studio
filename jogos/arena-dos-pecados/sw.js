const CACHE_NAME = "arena-dos-pecados-v3";

const APP_SHELL = [
  "./",
  "./index.html",
  "./index.js",
  "./index.wasm",
  "./index-v2.pck",
  "./index.audio.worklet.js",
  "./index.audio.position.worklet.js",
  "./index.icon.png",
  "./index.apple-touch-icon.png",
  "./arena-192.png",
  "./arena-512.png",
  "./manifest.webmanifest"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys
        .filter((key) => key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
