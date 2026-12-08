(() => {
  // public/net.js
  function secureRandomKey(crypto) {
    if (typeof (crypto == null ? void 0 : crypto.randomUUID) === "function") return crypto.randomUUID();
    if (!(crypto == null ? void 0 : crypto.getRandomValues)) throw new Error("secure_browser");
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = bytes[6] & 15 | 64;
    bytes[8] = bytes[8] & 63 | 128;
    const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
    return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join("-");
  }
  function edgeError(response, message) {
    const ray = response.headers.get("cf-ray");
    const retry = response.headers.get("retry-after");
    const retryAt = retry && /^\d+$/.test(retry) ? Date.now() + Number(retry) * 1e3 : Date.parse(retry);
    return Object.assign(new Error(message), {
      userError: true,
      ray: ray && /^[a-f0-9]{12,32}(?:-[a-z0-9]+)?$/i.test(ray) ? ray : null,
      retryAt: Number.isFinite(retryAt) ? retryAt : null
    });
  }
  async function roomRequest(path, { body, key, timeout = 7200, signal } = {}) {
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const headers = {};
    if (body) headers["content-type"] = "application/json";
    if (key) headers.authorization = "Bearer ".concat(key);
    let timer, cancel;
    const deadline = new Promise((_, reject) => {
      cancel = () => {
        reject(new Error("network"));
        if (controller) controller.abort();
      };
      timer = setTimeout(cancel, timeout);
      if (signal) signal.addEventListener("abort", cancel);
    });
    if (signal == null ? void 0 : signal.aborted) cancel();
    try {
      const request = fetch(path, {
        method: body ? "POST" : "GET",
        body: body && JSON.stringify(body),
        headers,
        signal: controller == null ? void 0 : controller.signal,
        cache: "no-store"
      }).then(async (response) => {
        var _a, _b, _c;
        if (response.status === 204) return null;
        if (response.status === 429) throw edgeError(response, "rate_limited");
        if (((_a = response.headers) == null ? void 0 : _a.get("cf-mitigated")) === "challenge") throw edgeError(response, "hosting_blocked");
        if ((response.status === 401 || response.status === 403) && !((_b = response.headers.get("content-type")) == null ? void 0 : _b.includes("application/json"))) {
          throw edgeError(response, "hosting_blocked");
        }
        if (response.status >= 500 && !((_c = response.headers.get("content-type")) == null ? void 0 : _c.includes("application/json"))) {
          throw edgeError(response, "service_unavailable");
        }
        const data = await response.json();
        if (!response.ok) throw Object.assign(new Error(data.error), { userError: true, details: data });
        return data;
      });
      return await Promise.race([request, deadline]);
    } catch (error) {
      if (error.userError) throw error;
      throw new Error("network");
    } finally {
      clearTimeout(timer);
      if (signal) signal.removeEventListener("abort", cancel);
    }
  }
  function roomPoller({ pull, received, failed, nextDelay }) {
    let timer;
    let active;
    let stopped = false;
    function schedule(delay) {
      clearTimeout(timer);
      if (!active && !stopped) timer = setTimeout(run, delay);
    }
    async function run() {
      var _a;
      if (active || stopped) return;
      const ticket = { controller: typeof AbortController === "function" ? new AbortController() : null };
      active = ticket;
      try {
        let view;
        try {
          view = await pull((_a = ticket.controller) == null ? void 0 : _a.signal);
        } catch (error) {
          if (active === ticket) failed(error);
          return;
        }
        if (active === ticket) received(view);
      } finally {
        if (active === ticket) {
          active = null;
          schedule(nextDelay());
        }
      }
    }
    function cancel() {
      var _a;
      clearTimeout(timer);
      const previous = active;
      active = null;
      (_a = previous == null ? void 0 : previous.controller) == null ? void 0 : _a.abort();
    }
    return {
      wake() {
        schedule(0);
      },
      restart() {
        cancel();
        schedule(0);
      },
      pause: cancel,
      defer(delay) {
        cancel();
        schedule(Math.min(2147483647, delay));
      },
      stop() {
        stopped = true;
        cancel();
      }
    };
  }

  // public/player-presence.js
  var presenceStorage = "chrono-presence-v1";
  var playerNumber = new Intl.NumberFormat("ru-RU");
  function setupPlayerCount(badge, getActivity) {
    if (!badge) return;
    const value = badge.querySelector("strong");
    let temporaryKey;
    function getKey() {
      try {
        const saved = localStorage.getItem(presenceStorage);
        if (saved) return saved;
        temporaryKey != null ? temporaryKey : temporaryKey = secureRandomKey(window.crypto);
        localStorage.setItem(presenceStorage, temporaryKey);
      } catch {
        temporaryKey != null ? temporaryKey : temporaryKey = secureRandomKey(window.crypto);
      }
      return temporaryKey;
    }
    function render(players) {
      const valid = Number.isSafeInteger(players) && players >= 0;
      badge.dataset.live = String(valid);
      value.textContent = valid ? playerNumber.format(players) : "\u2014";
      if (valid) value.removeAttribute("aria-label");
      else value.setAttribute("aria-label", "\u0414\u0430\u043D\u043D\u044B\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B");
    }
    const poller = roomPoller({
      async pull(signal) {
        var _a, _b, _c;
        const key = await ((_b = (_a = navigator.locks) == null ? void 0 : _a.request(presenceStorage, getKey).catch(getKey)) != null ? _b : getKey());
        let profileKey;
        try {
          profileKey = localStorage.getItem("chrono-rating-v1");
        } catch {
        }
        return roomRequest("/api/presence", { body: { key, profileKey, activity: (_c = getActivity == null ? void 0 : getActivity()) != null ? _c : "menu" }, signal, timeout: 4e3 });
      },
      received: (data) => render(data == null ? void 0 : data.players),
      failed: () => render(),
      nextDelay: () => 25e3 + Math.random() * 5e3
    });
    function sync() {
      badge.hidden = navigator.onLine === false;
      if (badge.hidden) render();
      if (badge.hidden || document.hidden) poller.pause();
      else poller.wake();
    }
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    window.addEventListener("pageshow", sync);
    window.addEventListener("pagehide", poller.pause);
    document.addEventListener("visibilitychange", sync);
    sync();
  }

  // public/client-platform.js
  var clientPlatform = /ChronogambitAndroid\//.test(navigator.userAgent) ? "android" : /ChronogambitWindows\//.test(navigator.userAgent) ? "windows" : "browser";
  var bundledOffline = location.hostname === "offline.chronogambit.invalid";
  var androidPort;
  if (clientPlatform === "android") {
    window.addEventListener("message", (event) => {
      var _a;
      if (event.data === "chronogambit-native" && ((_a = event.ports) == null ? void 0 : _a[0])) {
        androidPort == null ? void 0 : androidPort.close();
        androidPort = event.ports[0];
      }
    });
  }
  function nativeAction(action, value = "") {
    var _a;
    const message = value ? "".concat(action, "\n").concat(value) : action;
    if (clientPlatform === "android" && androidPort) {
      androidPort.postMessage(message);
      return true;
    }
    if (clientPlatform === "windows" && ((_a = window.chrome) == null ? void 0 : _a.webview) && action !== "haptic") {
      window.chrome.webview.postMessage(message);
      return true;
    }
    return false;
  }
  function refreshGame() {
    if (bundledOffline) return nativeAction("retry");
    const url = new URL(location.href);
    url.searchParams.set("fresh", "1");
    location.replace(url.href);
    return true;
  }
  function setupClientPlatform(canRefresh = () => true, getActivity) {
    var _a;
    const region = document.getElementById("client-status");
    if (!region) return;
    document.documentElement.dataset.client = clientPlatform;
    const label = region.querySelector("span");
    const action = region.querySelector("button");
    const version = (_a = document.querySelector('meta[name="chrono-build"]')) == null ? void 0 : _a.content;
    let latest = version;
    let request;
    let lastCheck = -Infinity;
    function renderStatus() {
      const newBuild = latest !== version;
      const disconnected = bundledOffline || navigator.onLine === false;
      region.hidden = !newBuild && !disconnected;
      const copy = disconnected ? "\u041E\u0444\u043B\u0430\u0439\u043D \xB7 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0442\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430 \u0438 \xAB\u0412\u0435\u0442\u043A\u0438 \u0432\u0440\u0435\u043C\u0435\u043D\u0438\xBB" : "\u041D\u043E\u0432\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u0433\u043E\u0442\u043E\u0432\u0430. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C\u0441\u044F \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u043B\u0435 \u043F\u0430\u0440\u0442\u0438\u0438.";
      if (label.textContent !== copy) label.textContent = copy;
      action.hidden = clientPlatform === "browser" && !newBuild;
      action.textContent = disconnected ? "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F" : "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0438\u0433\u0440\u0443";
    }
    async function check() {
      var _a2;
      renderStatus();
      if (!version || bundledOffline || !navigator.onLine || document.hidden || request || Date.now() - lastCheck < 12e3) return;
      lastCheck = Date.now();
      request = typeof AbortController === "function" ? new AbortController() : {};
      const timer = setTimeout(() => {
        var _a3;
        return (_a3 = request == null ? void 0 : request.abort) == null ? void 0 : _a3.call(request);
      }, 4e3);
      try {
        const response = await fetch("/api/client-version", { signal: request.signal, cache: "no-store" });
        const info = response.ok && await response.json();
        if (/^[a-f0-9]{12}$/.test((_a2 = info == null ? void 0 : info.build) != null ? _a2 : "")) latest = info.build;
        renderStatus();
      } catch {
      } finally {
        clearTimeout(timer);
        request = null;
      }
    }
    action.addEventListener("click", () => {
      if (canRefresh()) refreshGame();
    });
    window.addEventListener("online", check);
    window.addEventListener("offline", renderStatus);
    window.addEventListener("pageshow", check);
    document.addEventListener("visibilitychange", check);
    renderStatus();
    if (!bundledOffline) {
      setupPlayerCount(document.querySelector("[data-player-count]"), getActivity);
      void check();
      setInterval(check, 9e4);
    }
  }

  // public/platform-entry.js
  setupClientPlatform();
})();
