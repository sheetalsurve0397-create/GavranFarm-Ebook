const CACHE_NAME = "gavran-ebook-offline-v3";
const PRECACHE_URLS = [
  "/",
  "/ebook-print",
  "/guide",
  "/manifest.webmanifest",
  "/favicon.png",
  "/icon.svg",
  "/apple-touch-icon.png",
  "/pwa-192x192.png",
  "/pwa-512x512.png",
  "/pwa-maskable-512x512.png",
];

function isDevRuntimeRequest(url) {
  return (
    url.pathname.startsWith("/api/") ||
    url.pathname.startsWith("/src/") ||
    url.pathname.startsWith("/@") ||
    url.pathname.startsWith("/node_modules/") ||
    url.pathname.startsWith("/__") ||
    /\.(?:ts|tsx|jsx|mts|cts)$/i.test(url.pathname) ||
    url.searchParams.has("t") ||
    url.searchParams.has("v") ||
    url.searchParams.has("import") ||
    url.searchParams.has("routes")
  );
}

function isMediaOrFontAsset(pathname) {
  return /\.(?:png|jpg|jpeg|webp|gif|svg|ico|woff2?|ttf)$/i.test(pathname);
}

function isBundleOrManifestAsset(pathname) {
  return pathname.startsWith("/assets/") || /\.(?:js|mjs|css|webmanifest)$/i.test(pathname);
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
      )
      .then(() => caches.open(CACHE_NAME))
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((url) =>
            fetch(new Request(url, { cache: "reload" }))
              .then((res) => {
                if (res && res.ok) {
                  return cache.put(url, res);
                }
                return undefined;
              })
              .catch(() => undefined),
          ),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "CACHE_EBOOK_ASSETS" || !Array.isArray(data.urls)) {
    return;
  }

  const urls = Array.from(
    new Set(
      data.urls.filter((u) => typeof u === "string" && u.length > 0 && !u.startsWith("data:")),
    ),
  );

  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        urls.map(async (rawUrl) => {
          try {
            const parsed = new URL(rawUrl, self.location.origin);
            if (parsed.origin !== self.location.origin) return;
            if (isDevRuntimeRequest(parsed)) return;
            const res = await fetch(parsed.href);
            if (res && res.ok) {
              await cache.put(parsed.href, res.clone());
            }
          } catch {
            // Ignore transient asset warm failures
          }
        }),
      ),
    ),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Cache Google Fonts stylesheets & font files for Devanagari offline typography
  if (url.origin === "https://fonts.googleapis.com" || url.origin === "https://fonts.gstatic.com") {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response && (response.ok || response.type === "opaque")) {
            await cache.put(request, response.clone());
          }
          return response;
        } catch {
          return cached || Response.error();
        }
      }),
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Never serve cached Vite dev transforms/source modules so SSR HTML and client JS always match
  if (isDevRuntimeRequest(url)) return;

  // Navigation requests (/, /ebook-print, /guide): Network-first with cached route fallback
  if (request.mode === "navigate") {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const normalizedKey = url.pathname || "/";
        try {
          const networkResponse = await fetch(request);
          if (networkResponse && networkResponse.ok) {
            await cache.put(normalizedKey, networkResponse.clone());
          }
          return networkResponse;
        } catch {
          const exactMatch = await cache.match(normalizedKey);
          if (exactMatch) return exactMatch;
          const fallbackReader = await cache.match("/ebook-print");
          if (fallbackReader) return fallbackReader;
          const fallbackHome = await cache.match("/");
          return fallbackHome || Response.error();
        }
      }),
    );
    return;
  }

  // Production JS/CSS bundles and webmanifest: Network-first with cache fallback so updates never hydrate stale JS
  if (isBundleOrManifestAsset(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        try {
          const networkResponse = await fetch(request);
          if (networkResponse && networkResponse.ok) {
            await cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        } catch {
          const cached = await cache.match(request);
          return cached || Response.error();
        }
      }),
    );
    return;
  }

  // Chapter photos, icons, cover, logo, and fonts: Cache-first with background refresh
  if (isMediaOrFontAsset(url.pathname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.ok) {
              void cache.put(request, response.clone());
            }
            return response;
          })
          .catch(() => undefined);

        if (cached) {
          return cached;
        }
        const net = await networkFetch;
        return net || Response.error();
      }),
    );
  }
});
