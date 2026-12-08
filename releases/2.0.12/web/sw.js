const build = "9bbbec3e7e69";
const cacheName = "chrono-" + build;
const files = ["/boot.js", "/assets/" + build + "/client.js", "/assets/" + build + "/timeline.js", "/assets/" + build + "/platform.js", "/assets/" + build + "/bot.js", "/assets/" + build + "/style.css", "/assets/" + build + "/timeline.css", "/manifest.webmanifest", "/icon-192.png", "/icon-512.png"];
files.push("/assets/" + build + "/time-scene.js", "/assets/" + build + "/feedback.js", "/rift-cover.webp", "/rift-trials-art.webp", "/arena-cover.webp", "/assets/" + build + "/home.js");
files.push("/assets/" + build + "/update-center.js");
const pages = ["/", "/play", "/timeline"];
for (const side of ["w", "b"]) for (const kind of "KQRBNP") files.push("/" + side + kind + ".png");
self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const shells = await Promise.all(pages.map((path) => fetch(path, { cache: "no-store" })));
    if (shells.some((page) => !page.ok || page.headers.get("x-chrono-build") !== build)) throw new Error("Shell version changed");
    const cache = await caches.open(cacheName);
    await cache.addAll(files);
    await Promise.all(pages.map((path, index) => cache.put(path, shells[index])));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const previous = (await caches.keys()).filter((key) => key.indexOf("chrono-") === 0 && key !== cacheName);
    await Promise.all(previous.slice(0, -2).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});
async function cachedPage(url) {
  try {
    const cache = await caches.open(cacheName);
    const path = url.pathname;
    if (path === "/index.html" || path === "/join" || path === "/" && url.searchParams.has("room")) return await cache.match("/play");
    if (path === "/timeline.html") return await cache.match("/timeline");
    return await cache.match(path);
  } catch {
    return void 0;
  }
}
async function navigate(request, url) {
  try {
    const page = await fetch(request, { cache: "no-store" });
    if (page.status !== 403 && page.status < 500) return page;
    return await cachedPage(url) || page;
  } catch {
    return await cachedPage(url) || Response.error();
  }
}
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/") || url.pathname.startsWith("/downloads/")) return;
  if (request.mode === "navigate") {
    event.respondWith(navigate(request, url));
  } else if (url.pathname.indexOf("/assets/") === 0) {
    event.respondWith(caches.match(request).catch(() => void 0).then(async (response) => {
      if (response) return response;
      const asset = await fetch(request);
      if (asset.ok && url.pathname === "/assets/" + build + "/time-scene.js") {
        await caches.open(cacheName).then((cache) => cache.put(request, asset.clone())).catch(() => {
        });
      }
      return asset;
    }));
  } else {
    event.respondWith(fetch(request).then(async (response) => response.status === 403 ? await caches.match(request) || response : response).catch(async () => {
      const cache = await caches.open(cacheName);
      return await cache.match(request) || Response.error();
    }));
  }
});
