(() => {
  // public/league-season.js
  var start = "2026-12-05";
  var end = "2027-01-03";
  var key = "chrono-league-season-1";
  function seasonStamp(storage2, task, day = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)) {
    if (day < start || day > end) return false;
    try {
      const earned = JSON.parse(storage2.getItem(key)) || {};
      if (earned[task]) return false;
      earned[task] = day;
      storage2.setItem(key, JSON.stringify(earned));
      return true;
    } catch {
      return false;
    }
  }
  function seasonCount(storage2) {
    try {
      return Object.keys(JSON.parse(storage2.getItem(key)) || {}).length;
    } catch {
      return 0;
    }
  }
  function seasonStatus(storage2) {
    const count = seasonCount(storage2);
    return count >= 6 ? "\u041E\u0431\u0435 \u0441\u0435\u0437\u043E\u043D\u043D\u044B\u0435 \u0434\u043E\u0441\u043A\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B." : count >= 3 ? "\u0414\u043E \u0434\u043E\u0441\u043A\u0438 \xAB\u0420\u0430\u0432\u043D\u043E\u0434\u0435\u043D\u0441\u0442\u0432\u0438\u0435\xBB \u2014 " + (6 - count) + " \u043F\u0435\u0447." : "\u0414\u043E \u0434\u043E\u0441\u043A\u0438 \xAB\u041F\u043E\u043B\u044F\u0440\u043D\u0430\u044F \u043D\u043E\u0447\u044C\xBB \u2014 " + (3 - count) + " \u043F\u0435\u0447.";
  }

  // public/net.js
  function secureRandomKey(crypto2) {
    if (typeof (crypto2 == null ? void 0 : crypto2.randomUUID) === "function") return crypto2.randomUUID();
    if (!(crypto2 == null ? void 0 : crypto2.getRandomValues)) throw new Error("secure_browser");
    const bytes = crypto2.getRandomValues(new Uint8Array(16));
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
  async function roomRequest(path, { body, key: key3, timeout = 7200, signal } = {}) {
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const headers = {};
    if (body) headers["content-type"] = "application/json";
    if (key3) headers.authorization = "Bearer ".concat(key3);
    let timer2, cancel;
    const deadline = new Promise((_, reject) => {
      cancel = () => {
        reject(new Error("network"));
        if (controller) controller.abort();
      };
      timer2 = setTimeout(cancel, timeout);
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
        var _a3, _b, _c;
        if (response.status === 204) return null;
        if (response.status === 429) throw edgeError(response, "rate_limited");
        if (((_a3 = response.headers) == null ? void 0 : _a3.get("cf-mitigated")) === "challenge") throw edgeError(response, "hosting_blocked");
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
      clearTimeout(timer2);
      if (signal) signal.removeEventListener("abort", cancel);
    }
  }
  function roomPoller({ pull, received, failed, nextDelay }) {
    let timer2;
    let active;
    let stopped = false;
    function schedule(delay) {
      clearTimeout(timer2);
      if (!active && !stopped) timer2 = setTimeout(run, delay);
    }
    async function run() {
      var _a3;
      if (active || stopped) return;
      const ticket = { controller: typeof AbortController === "function" ? new AbortController() : null };
      active = ticket;
      try {
        let view;
        try {
          view = await pull((_a3 = ticket.controller) == null ? void 0 : _a3.signal);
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
      var _a3;
      clearTimeout(timer2);
      const previous = active;
      active = null;
      (_a3 = previous == null ? void 0 : previous.controller) == null ? void 0 : _a3.abort();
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
    const value2 = badge.querySelector("strong");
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
    function render2(players) {
      const valid = Number.isSafeInteger(players) && players >= 0;
      badge.dataset.live = String(valid);
      value2.textContent = valid ? playerNumber.format(players) : "\u2014";
      if (valid) value2.removeAttribute("aria-label");
      else value2.setAttribute("aria-label", "\u0414\u0430\u043D\u043D\u044B\u0435 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B");
    }
    const poller = roomPoller({
      async pull(signal) {
        var _a3, _b, _c;
        const key3 = await ((_b = (_a3 = navigator.locks) == null ? void 0 : _a3.request(presenceStorage, getKey).catch(getKey)) != null ? _b : getKey());
        let profileKey;
        try {
          profileKey = localStorage.getItem("chrono-rating-v1");
        } catch {
        }
        return roomRequest("/api/presence", { body: { key: key3, profileKey, activity: (_c = getActivity == null ? void 0 : getActivity()) != null ? _c : "menu" }, signal, timeout: 4e3 });
      },
      received: (data) => render2(data == null ? void 0 : data.players),
      failed: () => render2(),
      nextDelay: () => 25e3 + Math.random() * 5e3
    });
    function sync() {
      badge.hidden = navigator.onLine === false;
      if (badge.hidden) render2();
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
      var _a3;
      if (event.data === "chronogambit-native" && ((_a3 = event.ports) == null ? void 0 : _a3[0])) {
        androidPort == null ? void 0 : androidPort.close();
        androidPort = event.ports[0];
      }
    });
  }
  function nativeAction(action, value2 = "") {
    var _a3;
    const message = value2 ? "".concat(action, "\n").concat(value2) : action;
    if (clientPlatform === "android" && androidPort) {
      androidPort.postMessage(message);
      return true;
    }
    if (clientPlatform === "windows" && ((_a3 = window.chrome) == null ? void 0 : _a3.webview) && action !== "haptic") {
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
    var _a3;
    const region = document.getElementById("client-status");
    if (!region) return;
    document.documentElement.dataset.client = clientPlatform;
    const label = region.querySelector("span");
    const action = region.querySelector("button");
    const version = (_a3 = document.querySelector('meta[name="chrono-build"]')) == null ? void 0 : _a3.content;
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
      var _a4;
      renderStatus();
      if (!version || bundledOffline || !navigator.onLine || document.hidden || request || Date.now() - lastCheck < 12e3) return;
      lastCheck = Date.now();
      request = typeof AbortController === "function" ? new AbortController() : {};
      const timer2 = setTimeout(() => {
        var _a5;
        return (_a5 = request == null ? void 0 : request.abort) == null ? void 0 : _a5.call(request);
      }, 4e3);
      try {
        const response = await fetch("/api/client-version", { signal: request.signal, cache: "no-store" });
        const info = response.ok && await response.json();
        if (/^[a-f0-9]{12}$/.test((_a4 = info == null ? void 0 : info.build) != null ? _a4 : "")) latest = info.build;
        renderStatus();
      } catch {
      } finally {
        clearTimeout(timer2);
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

  // public/league-measure.js
  function leagueEvent(event, { link = "", ms = 0 } = {}) {
    if (bundledOffline || navigator.doNotTrack === "1") return;
    try {
      let key3 = localStorage.getItem("league-install");
      if (!key3) {
        key3 = crypto.randomUUID();
        localStorage.setItem("league-install", key3);
      }
      fetch("/api/league/event", {
        method: "POST",
        keepalive: true,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ key: key3, event, platform: clientPlatform, link, ms: Math.round(ms) })
      }).catch(() => {
      });
    } catch {
    }
  }
  var reportedDay;
  function leagueVisit() {
    const day = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    if (reportedDay !== day) {
      reportedDay = day;
      leagueEvent("visit");
    }
  }
  leagueVisit();
  window.addEventListener("pageshow", leagueVisit);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) leagueVisit();
  });

  // src/game.js
  var STAND_CHANCE = 0.3;
  var STANDS = {
    rasengan: { name: "RASENGAN", power: "\u041D\u0430\u0440\u0443\u0442\u043E", copy: "\u041E\u0442\u0442\u043E\u043B\u043A\u043D\u0438 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0433\u043E \u0432\u0440\u0430\u0433\u0430 \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439 \u043D\u0430 \u0434\u0432\u0435 \u043A\u043B\u0435\u0442\u043A\u0438. \u041E\u0431\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u0437\u0430 \u0446\u0435\u043B\u044C\u044E \u0434\u043E\u043B\u0436\u043D\u044B \u0431\u044B\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B. \u041A\u043E\u0440\u043E\u043B\u044F \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F. \u041E\u0442\u0432\u0435\u0442 \u2014 \u043E\u0442\u043E\u0439\u0442\u0438 \u043E\u0442 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u043F\u0443\u0442\u044C.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0435\u043D\u043D\u0443\u044E \u0446\u0435\u043B\u044C.", color: "#a9c7ff" },
    chidori: { name: "CHIDORI", power: "\u041D\u0430\u0440\u0443\u0442\u043E", copy: "\u0412\u043E\u0437\u044C\u043C\u0438 \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0438 \u0442\u0440\u0451\u0445 \u043A\u043B\u0435\u0442\u043E\u043A \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439. \u041F\u0443\u0442\u044C \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u0435\u043D. \u0429\u0438\u0442 \u0437\u0430\u0449\u0438\u0449\u0430\u0435\u0442 \u0446\u0435\u043B\u044C. \u041F\u043E\u0441\u043B\u0435 \u0440\u044B\u0432\u043A\u0430 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0431\u0435\u0437 \u0437\u0430\u0449\u0438\u0442\u044B.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0435\u043D\u043D\u0443\u044E \u0446\u0435\u043B\u044C.", color: "#a9c7ff" },
    infinity: { name: "INFINITY", power: "\u041C\u0430\u0433\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0431\u0438\u0442\u0432\u0430", copy: "\u041F\u0440\u0438\u043A\u0440\u043E\u0439 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430 \u0440\u043E\u0432\u043D\u043E \u0432 \u0434\u0432\u0443\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439 \u0449\u0438\u0442\u043E\u043C \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442. \u041A\u043B\u0435\u0442\u043A\u0430 \u043C\u0435\u0436\u0434\u0443 \u0432\u0430\u043C\u0438 \u0434\u043E\u043B\u0436\u043D\u0430 \u0431\u044B\u0442\u044C \u043F\u0443\u0441\u0442\u0430. \u041A\u043E\u0440\u043E\u043B\u044F \u043F\u0440\u0438\u043A\u0440\u044B\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F. \u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A \u043C\u043E\u0436\u0435\u0442 \u0430\u0442\u0430\u043A\u043E\u0432\u0430\u0442\u044C \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u0438\u043B\u0438 \u0441\u043C\u0435\u043D\u0438\u0442\u044C \u0446\u0435\u043B\u044C.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0435\u043D\u043D\u0443\u044E \u0446\u0435\u043B\u044C.", color: "#a9c7ff" },
    flameAlchemy: { name: "FLAME ALCHEMY", power: "\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0439 \u0430\u043B\u0445\u0438\u043C\u0438\u043A", copy: "\u0421\u043E\u0436\u0433\u0438 \u043F\u0435\u0448\u043A\u0443 \u0440\u043E\u0432\u043D\u043E \u0432 \u0442\u0440\u0451\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438. \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435, \u043B\u0438\u043D\u0438\u044F \u0434\u043E\u043B\u0436\u043D\u0430 \u0431\u044B\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0430. \u0429\u0438\u0442 \u0441\u043F\u0430\u0441\u0430\u0435\u0442 \u043F\u0435\u0448\u043A\u0443. \u041E\u0442\u0432\u0435\u0442 \u2014 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u044C \u0438\u043B\u0438 \u0443\u0431\u0440\u0430\u0442\u044C \u043F\u0435\u0448\u043A\u0443.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0435\u043D\u043D\u0443\u044E \u0446\u0435\u043B\u044C.", color: "#a9c7ff" },
    cMoon: { name: "C-MOON", power: "JoJo", copy: "\u0421\u0434\u0432\u0438\u043D\u044C \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438 \u0432\u0440\u0430\u0436\u0435\u0441\u043A\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443 \u0435\u0449\u0451 \u043D\u0430 \u043E\u0434\u043D\u0443 \u043A\u043B\u0435\u0442\u043A\u0443 \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438. \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435. \u0421\u0432\u043E\u0431\u043E\u0434\u043D\u0430\u044F \u043A\u043B\u0435\u0442\u043A\u0430 \u0437\u0430 \u0446\u0435\u043B\u044C\u044E \u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u0430. \u041A\u043E\u0440\u043E\u043B\u0438 \u0438 \u0449\u0438\u0442\u044B \u0437\u0430\u0449\u0438\u0449\u0435\u043D\u044B.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0435\u043D\u043D\u0443\u044E \u0446\u0435\u043B\u044C.", color: "#a9c7ff" },
    shadowOath: { name: "\u0412\u041E\u0421\u0421\u0422\u0410\u041D\u042C", power: "\u0410\u0440\u043C\u0438\u044F \u0442\u0435\u043D\u0435\u0439 \xB7 Solo Leveling", color: "#b889ff", copy: "\u041E\u0431\u0440\u0430\u0442\u0438 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u0432\u0440\u0430\u0436\u0435\u0441\u043A\u0443\u044E \u043F\u0435\u0448\u043A\u0443 \u0432 \u0441\u0432\u043E\u044E \u0442\u0435\u043D\u044C \u043F\u0440\u044F\u043C\u043E \u043D\u0430 \u0435\u0451 \u043A\u043B\u0435\u0442\u043A\u0435. \u0426\u0435\u043B\u044C \u0434\u043E\u043B\u0436\u043D\u0430 \u0441\u0442\u043E\u044F\u0442\u044C \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439 \u043E\u0442 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F, \u0431\u0435\u0437 \u0449\u0438\u0442\u0430 \u0438 \u0437\u0430\u0449\u0438\u0442\u044B \u0434\u0440\u0443\u0433\u0438\u043C\u0438 \u0444\u0438\u0433\u0443\u0440\u0430\u043C\u0438. \u0422\u0435\u043D\u044C \u0442\u0435\u0440\u044F\u0435\u0442 \u0441\u0442\u0430\u0440\u044B\u0439 \u0437\u0430\u0440\u044F\u0434 \u0438 \u043D\u0435 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0430\u0435\u0442 \u043D\u043E\u0432\u044B\u0439.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0430\u0436\u0435\u0441\u043A\u0443\u044E \u043F\u0435\u0448\u043A\u0443 \u0431\u0435\u0437 \u0437\u0430\u0449\u0438\u0442\u044B \u0440\u044F\u0434\u043E\u043C \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439." },
    arise: { name: "\u0422\u0415\u041D\u0415\u0412\u041E\u0419 \u0412\u042B\u0417\u041E\u0412", power: "\u0410\u0440\u0445\u0438\u0432\u043D\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#bf9ff5", copy: "\u0412\u0435\u0440\u043D\u0438 \u0441\u0432\u043E\u044E \u0432\u0437\u044F\u0442\u0443\u044E \u043F\u0435\u0448\u043A\u0443 \u043A\u0430\u043A \u0442\u0435\u043D\u044C \u043D\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u043D\u0430 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0438 \u0445\u043E\u0434\u0430 \u043A\u043E\u043D\u044F \u0441\u043E 2-\u0439 \u043F\u043E 7-\u044E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u0443\u0441\u0442\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u043D\u0430 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0438 \u0445\u043E\u0434\u0430 \u043A\u043E\u043D\u044F." },
    stormVault: { name: "\u0413\u0420\u041E\u0417\u041E\u0412\u041E\u0419 \u041F\u0420\u042B\u0416\u041E\u041A", power: "\u0420\u0435\u043B\u0438\u043A\u0442\u043E\u0432\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#91d9ff", copy: "\u041F\u0440\u044B\u0433\u043D\u0438 \u0445\u043E\u0434\u043E\u043C \u043A\u043E\u043D\u044F \u043D\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443. \u0424\u0438\u0433\u0443\u0440\u0430 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u0449\u0438\u0442 \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u043E\u0442\u0432\u0435\u0442\u0430 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430. \u041A\u043E\u0440\u043E\u043B\u044C \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0442\u0435\u0445\u043D\u0438\u043A\u0443.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u0443\u0441\u0442\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u043D\u0430 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0438 \u0445\u043E\u0434\u0430 \u043A\u043E\u043D\u044F." },
    moonSeal: { name: "\u041B\u0423\u041D\u041D\u0410\u042F \u041F\u0415\u0427\u0410\u0422\u042C", power: "\u0420\u0435\u043B\u0438\u043A\u0442\u043E\u0432\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#dfb7ff", copy: "\u041E\u0441\u0442\u0430\u043D\u044C\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 \u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u044C \u0441\u0442\u0435\u043D\u0443 \u043D\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u043D\u0430 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0438 \u0445\u043E\u0434\u0430 \u043A\u043E\u043D\u044F. \u0421\u0442\u0435\u043D\u0430 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043B\u0438\u043D\u0438\u0438 \u0430\u0442\u0430\u043A\u0438 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0434\u043B\u044F \u0441\u0442\u0435\u043D\u044B." },
    world: { name: "THE WORLD", power: "\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0432\u0440\u0435\u043C\u0435\u043D\u0438", color: "#ffc16e", copy: "\u041F\u043E\u0441\u043B\u0435 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0445\u043E\u0434\u0430 \u043F\u043E\u043B\u0443\u0447\u0438 \u0435\u0449\u0451 \u043E\u0434\u0438\u043D \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0445\u043E\u0434 \u0442\u043E\u0439 \u0436\u0435 \u0444\u0438\u0433\u0443\u0440\u043E\u0439. \u041F\u0440\u0438 \u0448\u0430\u0445\u0435 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u0441\u0440\u0430\u0437\u0443. \u0411\u043E\u043D\u0443\u0441\u0430 \u043D\u0435\u0442 \u0438 \u0442\u043E\u0433\u0434\u0430, \u043A\u043E\u0433\u0434\u0430 \u0435\u0434\u0438\u043D\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u0445\u043E\u0434 \u2014 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043D\u0430 \u0438\u0441\u0445\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u043A\u043B\u0435\u0442\u043A\u0443 \u0434\u043B\u044F \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0445\u043E\u0434\u0430." },
    crimson: { name: "KING CRIMSON", power: "\u0412\u044B\u0440\u0435\u0437\u0430\u043D\u0438\u0435 \u043E\u0442\u0432\u0435\u0442\u0430", color: "#ff759b", copy: "\u041F\u043E\u0441\u043B\u0435 \u0442\u0432\u043E\u0435\u0433\u043E \u0445\u043E\u0434\u0430 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0443 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0445\u043E\u0434 \u0431\u0435\u0437 \u0432\u0437\u044F\u0442\u0438\u044F. \u041F\u0440\u0438 \u0448\u0430\u0445\u0435 \u0438\u043B\u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0438 \u0442\u0438\u0445\u043E\u0433\u043E \u0445\u043E\u0434\u0430 \u043E\u043D \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u043A\u0430\u043A \u043E\u0431\u044B\u0447\u043D\u043E.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0445\u043E\u0434, \u043F\u043E\u0441\u043B\u0435 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u0432\u044B\u0440\u0435\u0436\u0435\u0448\u044C \u043E\u0442\u0432\u0435\u0442." },
    platinum: { name: "STAR PLATINUM", power: "\u0417\u0432\u0451\u0437\u0434\u043D\u044B\u0439 \u0440\u044B\u0432\u043E\u043A", color: "#c4afff", copy: "\u0412\u043E\u0437\u044C\u043C\u0438 \u0432\u0440\u0430\u0433\u0430 \u0432 \u0434\u0432\u0443\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438 \u0438\u043B\u0438 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438. \u0424\u0438\u0433\u0443\u0440\u0443 \u043C\u0435\u0436\u0434\u0443 \u0432\u0430\u043C\u0438 \u043C\u043E\u0436\u043D\u043E \u043F\u0435\u0440\u0435\u043F\u0440\u044B\u0433\u043D\u0443\u0442\u044C.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0430\u0433\u0430 \u0434\u043B\u044F \u0432\u0437\u044F\u0442\u0438\u044F." },
    diamond: { name: "CRAZY DIAMOND", power: "\u0410\u043B\u043C\u0430\u0437\u043D\u044B\u0439 \u0449\u0438\u0442", color: "#80e9cc", copy: "\u0417\u0430\u0449\u0438\u0442\u0438 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u0441\u0432\u043E\u044E \u0444\u0438\u0433\u0443\u0440\u0443 \u043E\u0442 \u0432\u0437\u044F\u0442\u0438\u044F \u043D\u0430 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u0445\u043E\u0434 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430. \u0429\u0438\u0442 \u043C\u043E\u0436\u043D\u043E \u0434\u0430\u0442\u044C \u043B\u044E\u0431\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u0435, \u043A\u0440\u043E\u043C\u0435 \u043A\u043E\u0440\u043E\u043B\u044F.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430 \u0434\u043B\u044F \u0449\u0438\u0442\u0430." },
    hand: { name: "THE HAND", power: "\u0421\u0442\u0438\u0440\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430", color: "#81bbff", copy: "\u041F\u043E\u0434\u0442\u044F\u043D\u0438 \u0432\u0440\u0430\u0433\u0430 \u0432 \u0434\u0432\u0443\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438 \u0438\u043B\u0438 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438 \u043D\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u043C\u0435\u0436\u0434\u0443 \u0432\u0430\u043C\u0438. \u041A\u043E\u0440\u043E\u043B\u044C \u0437\u0430\u0449\u0438\u0449\u0451\u043D \u043E\u0442 \u043F\u0440\u0438\u0442\u044F\u0433\u0438\u0432\u0430\u043D\u0438\u044F.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0430\u0433\u0430 \u0434\u043B\u044F \u043F\u0440\u0438\u0442\u044F\u0433\u0438\u0432\u0430\u043D\u0438\u044F." },
    d4c: { name: "D4C", power: "\u0421\u043C\u0435\u043D\u0430 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u044F", color: "#ffaedb", copy: "\u041F\u043E\u043C\u0435\u043D\u044F\u0439 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u0441\u0442\u0435\u043D\u0434\u0430 \u043C\u0435\u0441\u0442\u0430\u043C\u0438 \u0441 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0439 \u0441\u043E\u044E\u0437\u043D\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u043E\u0439.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430 \u0434\u043B\u044F \u043E\u0431\u043C\u0435\u043D\u0430 \u043A\u043B\u0435\u0442\u043A\u0430\u043C\u0438." },
    zipper: { name: "STICKY FINGERS", power: "\u041C\u043E\u043B\u043D\u0438\u044F", color: "#a2d8ff", copy: "\u041F\u0440\u044B\u0433\u043D\u0438 \u043D\u0430 \u0434\u0432\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438. \u041A\u043B\u0435\u0442\u043A\u0430 \u043F\u0440\u0438\u0437\u0435\u043C\u043B\u0435\u043D\u0438\u044F \u0434\u043E\u043B\u0436\u043D\u0430 \u0431\u044B\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0430.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0434\u043B\u044F \u043F\u0440\u044B\u0436\u043A\u0430." },
    echoes: { name: "ECHOES ACT 3", power: "\u0422\u044F\u0436\u0435\u0441\u0442\u044C", color: "#ede38d", copy: "\u041D\u0430 \u043E\u0434\u0438\u043D \u0445\u043E\u0434 \u043B\u0438\u0448\u0438 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u0432\u0440\u0430\u0436\u0435\u0441\u043A\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E\u0441\u0442\u0438 \u0441\u0430\u043C\u043E\u0439 \u0445\u043E\u0434\u0438\u0442\u044C \u0438 \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0442\u044C \u0441\u0442\u0435\u043D\u0434. \u041C\u043E\u0436\u043D\u043E \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043B\u044E\u0431\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443, \u043A\u0440\u043E\u043C\u0435 \u043A\u043E\u0440\u043E\u043B\u044F.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u043E\u0441\u0435\u0434\u0430, \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u0445\u043E\u0447\u0435\u0448\u044C \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u0442\u044C." },
    gold: { name: "GOLD EXPERIENCE", power: "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043F\u0435\u0448\u043A\u0438", color: "#ffc47a", copy: "\u0412\u0435\u0440\u043D\u0438 \u0441\u0432\u043E\u044E \u0432\u0437\u044F\u0442\u0443\u044E \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0441\u043E 2-\u0439 \u043F\u043E 7-\u044E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C. \u0412\u0435\u0440\u043D\u0443\u0432\u0448\u0430\u044F\u0441\u044F \u043F\u0435\u0448\u043A\u0430 \u0443\u0436\u0435 \u043D\u0435 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0430\u0435\u0442 \u0441\u0442\u0435\u043D\u0434.", target: "\u0412\u044B\u0431\u0435\u0440\u0438, \u043A\u0443\u0434\u0430 \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u0435\u0448\u043A\u0443." },
    hierophant: { name: "HIEROPHANT GREEN", power: "\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430", color: "#9de6a2", copy: "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0441\u0442\u0435\u043D\u0443 \u043D\u0430 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0435\u0433\u043E \u0445\u043E\u0434\u0430 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430. \u041E\u043D\u0430 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043B\u0438\u043D\u0438\u0438 \u043B\u0430\u0434\u0435\u0439, \u0441\u043B\u043E\u043D\u043E\u0432 \u0438 \u0444\u0435\u0440\u0437\u0435\u0439, \u0442\u0430\u043A \u0447\u0442\u043E \u0435\u044E \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u043A\u0440\u044B\u0442\u044C\u0441\u044F \u043E\u0442 \u0448\u0430\u0445\u0430.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u043A\u043B\u0435\u0442\u043A\u0443 \u0434\u043B\u044F \u0441\u0442\u0435\u043D\u044B." },
    shadow: { name: "\u0422\u0415\u041D\u0415\u0412\u041E\u0419 \u0420\u042B\u0412\u041E\u041A", power: "\u0422\u0435\u0445\u043D\u0438\u043A\u0430 \u0447\u0430\u043A\u0440\u044B", color: "#9fb6ff", copy: "\u041F\u0440\u044B\u0433\u043D\u0438 \u043D\u0430 \u0434\u0432\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438 \u0438\u043B\u0438 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438 \u043D\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443. \u0424\u0438\u0433\u0443\u0440\u0430 \u043F\u043E\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0435 \u043F\u0440\u044B\u0436\u043A\u0443 \u043D\u0435 \u043C\u0435\u0448\u0430\u0435\u0442.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0434\u043B\u044F \u0440\u044B\u0432\u043A\u0430." },
    smoke: { name: "\u0414\u042B\u041C\u041E\u0412\u0410\u042F \u041F\u041E\u0414\u041C\u0415\u041D\u0410", power: "\u0422\u0435\u0445\u043D\u0438\u043A\u0430 \u0447\u0430\u043A\u0440\u044B", color: "#ccd2ee", copy: "\u0423\u0439\u0434\u0438 \u043D\u0430 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0438 \u043F\u043E\u043B\u0443\u0447\u0438 \u0449\u0438\u0442 \u043E\u0442 \u0432\u0437\u044F\u0442\u0438\u044F \u0434\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0445\u043E\u0434\u0430 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430. \u0422\u0435\u0445\u043D\u0438\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0432\u0441\u0435\u043C \u0444\u0438\u0433\u0443\u0440\u0430\u043C, \u043A\u0440\u043E\u043C\u0435 \u043A\u043E\u0440\u043E\u043B\u044F.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u043A\u043B\u0435\u0442\u043A\u0443 \u0434\u043B\u044F \u043E\u0442\u0445\u043E\u0434\u0430 \u043F\u043E\u0434 \u0449\u0438\u0442\u043E\u043C." },
    shadowSwap: { name: "\u0422\u0415\u041D\u0415\u0412\u0410\u042F \u0421\u0412\u042F\u0417\u041A\u0410", power: "\u0422\u0435\u0445\u043D\u0438\u043A\u0430 \u0447\u0430\u043A\u0440\u044B", color: "#b7a3ff", copy: "\u041F\u043E\u043C\u0435\u043D\u044F\u0439\u0441\u044F \u043C\u0435\u0441\u0442\u0430\u043C\u0438 \u0441 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u043E\u043C \u0432 \u0434\u0432\u0443\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438 \u0438\u043B\u0438 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438. \u0426\u0435\u043B\u044C\u044E \u043C\u043E\u0436\u0435\u0442 \u0431\u044B\u0442\u044C \u043B\u044E\u0431\u0430\u044F \u0441\u0432\u043E\u044F \u0444\u0438\u0433\u0443\u0440\u0430, \u043A\u0440\u043E\u043C\u0435 \u043A\u043E\u0440\u043E\u043B\u044F.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430 \u0434\u043B\u044F \u043F\u043E\u0434\u043C\u0435\u043D\u044B." },
    recall: { name: "\u041F\u0415\u0427\u0410\u0422\u042C \u0412\u041E\u0417\u0412\u0420\u0410\u0422\u0410", power: "\u0422\u0435\u0445\u043D\u0438\u043A\u0430 \u0447\u0430\u043A\u0440\u044B", color: "#8fdde1", copy: "\u0412\u0435\u0440\u043D\u0438 \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 \u0435\u0451 \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0441 \u043B\u044E\u0431\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430 \u0434\u043E\u0441\u043A\u0438. \u0414\u043B\u044F \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F \u043A\u043B\u0435\u0442\u043A\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u0431\u044B\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0430.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0432\u043E\u044E \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443." },
    repulsion: { name: "\u041E\u0411\u0420\u0410\u0422\u041D\u042B\u0419 \u0418\u041C\u041F\u0423\u041B\u042C\u0421", power: "\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#ff9db7", copy: "\u041E\u0442\u0442\u043E\u043B\u043A\u043D\u0438 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u0432\u0440\u0430\u0436\u0435\u0441\u043A\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 \u043E\u0434\u043D\u0443 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u043E\u0442 \u0441\u0435\u0431\u044F. \u041C\u043E\u0436\u043D\u043E \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043B\u044E\u0431\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443, \u043A\u0440\u043E\u043C\u0435 \u043A\u043E\u0440\u043E\u043B\u044F.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u0438\u0433\u0443\u0440\u0443 \u0434\u043B\u044F \u043E\u0442\u0442\u0430\u043B\u043A\u0438\u0432\u0430\u043D\u0438\u044F." },
    domain: { name: "\u0417\u0410\u0429\u0418\u0422\u041D\u042B\u0419 \u0414\u041E\u041C\u0415\u041D", power: "\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#cba7ed", copy: "\u0414\u0430\u0439 \u0449\u0438\u0442 \u0432\u0441\u0435\u043C \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u043C \u0441\u043E\u044E\u0437\u043D\u044B\u043C \u0444\u0438\u0433\u0443\u0440\u0430\u043C, \u043A\u0440\u043E\u043C\u0435 \u043A\u043E\u0440\u043E\u043B\u044F. \u0429\u0438\u0442\u044B \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442 \u043D\u0430 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u0445\u043E\u0434 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430.", target: "\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0438, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0434\u043E\u043C\u0435\u043D." },
    mirror: { name: "\u041E\u0422\u0417\u0415\u0420\u041A\u0410\u041B\u0418\u0412\u0410\u041D\u0418\u0415", power: "\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#e5afff", copy: "\u0417\u0430\u0431\u0435\u0440\u0438 \u043D\u0435\u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u043D\u0443\u044E \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0439 \u0444\u0438\u0433\u0443\u0440\u044B \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430. \u0423\u043A\u0440\u0430\u0434\u0435\u043D\u043D\u0443\u044E \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u043E\u0434\u0438\u043D \u0440\u0430\u0437. \u0414\u0440\u0443\u0433\u043E\u0433\u043E \xAB\u041E\u0442\u0437\u0435\u0440\u043A\u0430\u043B\u0438\u0432\u0430\u043D\u0438\u044F\xBB \u0432\u0437\u044F\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u043E\u0441\u0435\u0434\u0430 \u0441 \u0433\u043E\u0442\u043E\u0432\u043E\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C\u044E." },
    reforge: { name: "\u041F\u0415\u0420\u0415\u041A\u041E\u0412\u041A\u0410", power: "\u0410\u043B\u0445\u0438\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#ffcb91", copy: "\u041F\u0440\u0435\u0432\u0440\u0430\u0442\u0438 \u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u0441\u043E\u044E\u0437\u043D\u0443\u044E \u043F\u0435\u0448\u043A\u0443 \u0432 \u043A\u043E\u043D\u044F \u043D\u0430 \u0442\u043E\u0439 \u0436\u0435 \u043A\u043B\u0435\u0442\u043A\u0435. \u0414\u043B\u044F \xAB\u0413\u043E\u043D\u043A\u0438 \u043F\u0435\u0448\u0435\u043A\xBB \u0437\u0430\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043D\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u043E\u044E\u0437\u043D\u0443\u044E \u043F\u0435\u0448\u043A\u0443." },
    stone: { name: "\u041A\u0410\u041C\u0415\u041D\u041D\u0410\u042F \u041F\u0420\u0415\u0413\u0420\u0410\u0414\u0410", power: "\u0410\u043B\u0445\u0438\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#badbb7", copy: "\u0417\u0430\u043A\u0440\u043E\u0439 \u0434\u0432\u0435 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u043F\u043E\u0434\u0440\u044F\u0434 \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438 \u0438\u043B\u0438 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438. \u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A \u043C\u043E\u0436\u0435\u0442 \u043F\u0440\u043E\u0439\u0442\u0438 \u0447\u0435\u0440\u0435\u0437 \u043D\u0438\u0445, \u043D\u043E \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C \u0442\u0430\u043C \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u0445\u043E\u0434.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u0435\u0440\u0432\u0443\u044E \u0438\u0437 \u0434\u0432\u0443\u0445 \u043A\u043B\u0435\u0442\u043E\u043A \u0434\u043B\u044F \u043F\u0440\u0435\u0433\u0440\u0430\u0434\u044B." },
    spring: { name: "\u0422\u0420\u0410\u041C\u041F\u041B\u0418\u041D", power: "\u041D\u043E\u0432\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#83edd1", copy: "\u041F\u0435\u0440\u0435\u043F\u0440\u044B\u0433\u043D\u0438 \u0447\u0435\u0440\u0435\u0437 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430 \u043D\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0441\u0440\u0430\u0437\u0443 \u0437\u0430 \u043D\u0438\u043C \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438 \u0438\u043B\u0438 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0437\u0430 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u043E\u043C." },
    retreat: { name: "\u0410\u0420\u042C\u0415\u0420\u0413\u0410\u0420\u0414", power: "\u041D\u043E\u0432\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#a9dbff", copy: "\u041E\u0442\u043E\u0439\u0434\u0438 \u0440\u043E\u0432\u043D\u043E \u043D\u0430 \u0434\u0432\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u043D\u0430\u0437\u0430\u0434 \u043F\u043E \u0441\u0432\u043E\u0435\u0439 \u043B\u0438\u043D\u0438\u0438 \u0438 \u043F\u043E\u043B\u0443\u0447\u0438 \u0449\u0438\u0442. \u041E\u0431\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u0434\u043E\u043B\u0436\u043D\u044B \u0431\u044B\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B. \u041A\u043E\u0440\u043E\u043B\u044C \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u044D\u0442\u0443 \u0442\u0435\u0445\u043D\u0438\u043A\u0443.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u043A\u043B\u0435\u0442\u043A\u0443 \u0432 \u0434\u0432\u0443\u0445 \u0448\u0430\u0433\u0430\u0445 \u043A \u0441\u0432\u043E\u0435\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435." },
    trail: { name: "\u041F\u0415\u041F\u0415\u041B\u042C\u041D\u042B\u0419 \u0421\u041B\u0415\u0414", power: "\u041D\u043E\u0432\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#ffbb9b", copy: "\u0421\u0434\u0435\u043B\u0430\u0439 \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0445\u043E\u0434 \u0431\u0435\u0437 \u0432\u0437\u044F\u0442\u0438\u044F. \u0421\u0442\u0430\u0440\u0430\u044F \u043A\u043B\u0435\u0442\u043A\u0430 \u0441\u0442\u0430\u043D\u0435\u0442 \u0441\u0442\u0435\u043D\u043E\u0439 \u043D\u0430 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u0445\u043E\u0434 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430. \u0420\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430 \u0438 \u043F\u043E\u0440\u0442\u0430\u043B\u044B \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0442.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0442\u0438\u0445\u0438\u0439 \u0445\u043E\u0434 \u0438 \u043E\u0441\u0442\u0430\u0432\u044C \u0441\u0442\u0435\u043D\u0443 \u043F\u043E\u0437\u0430\u0434\u0438." },
    anchor: { name: "\u042F\u041A\u041E\u0420\u042C", power: "\u041D\u043E\u0432\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#88d5ed", copy: "\u041E\u0441\u0442\u0430\u043D\u044C\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 \u0438 \u0437\u0430\u0449\u0438\u0442\u0438 \u0441\u0432\u043E\u044E \u0444\u0438\u0433\u0443\u0440\u0443 \u043E\u0442 \u0432\u0437\u044F\u0442\u0438\u044F \u043D\u0430 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u0445\u043E\u0434 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430. \u041A\u043E\u0440\u043E\u043B\u044C \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u044D\u0442\u0443 \u0442\u0435\u0445\u043D\u0438\u043A\u0443.", target: "\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0438." },
    relay: { name: "\u042D\u0421\u0422\u0410\u0424\u0415\u0422\u0410", power: "\u041D\u043E\u0432\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#f5dc8c", copy: "\u041E\u0442\u0434\u0430\u0439 \u0437\u0430\u0440\u044F\u0434 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0439 \u0441\u043E\u044E\u0437\u043D\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u0435. \u041E\u043D\u0430 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \xAB\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D\xBB, \u0435\u0441\u043B\u0438 \u0443 \u043D\u0435\u0451 \u0435\u0449\u0451 \u043D\u0435 \u0431\u044B\u043B\u043E \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438. \u041A\u043E\u0440\u043E\u043B\u044C \u0437\u0430\u0440\u044F\u0434 \u043D\u0435 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430 \u0431\u0435\u0437 \u0437\u0430\u0440\u044F\u0434\u0430, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0435\u0449\u0451 \u043D\u0435 \u0442\u0440\u0430\u0442\u0438\u043B \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C." },
    silence: { name: "\u0420\u0410\u0417\u0420\u042F\u0414", power: "\u041D\u043E\u0432\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#cdadff", copy: "\u0421\u043D\u0438\u043C\u0438 \u0437\u0430\u0440\u044F\u0434 \u0441 \u0432\u0440\u0430\u0436\u0435\u0441\u043A\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u044B \u043D\u0430 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0438 \u0434\u0432\u0443\u0445 \u043A\u043B\u0435\u0442\u043E\u043A \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438. \u0424\u0438\u0433\u0443\u0440\u0430 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 \u0438 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0430\u0435\u0442 \u0437\u0430\u0440\u044F\u0434.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0437\u0430\u0440\u044F\u0436\u0435\u043D\u043D\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443 \u043F\u0440\u043E\u0442\u0438\u0432\u043D\u0438\u043A\u0430." },
    evacuate: { name: "\u042D\u0412\u0410\u041A\u0423\u0410\u0426\u0418\u042F", power: "\u041D\u043E\u0432\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#a0e3c9", copy: "\u041F\u0435\u0440\u0435\u0434\u0432\u0438\u043D\u044C \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0433\u043E \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430 \u043D\u0430 \u043E\u0434\u043D\u0443 \u043A\u043B\u0435\u0442\u043A\u0443 \u0434\u0430\u043B\u044C\u0448\u0435 \u043E\u0442 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F, \u0434\u0430\u0436\u0435 \u0435\u0441\u043B\u0438 \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0445\u043E\u0434 \u0442\u0430\u043A \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F. \u041A\u043E\u0440\u043E\u043B\u044F \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430 \u0441\u043E \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u043E\u0439 \u0437\u0430 \u043D\u0438\u043C." },
    sentry: { name: "\u0414\u0410\u041B\u042C\u041D\u0418\u0419 \u0417\u0410\u0421\u041B\u041E\u041D", power: "\u041D\u043E\u0432\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#c4e6a3", copy: "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u0443\u044E \u0441\u0442\u0435\u043D\u0443 \u0432 \u0434\u0432\u0443\u0445 \u0438\u043B\u0438 \u0442\u0440\u0451\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439. \u0412\u0441\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u0434\u043E \u0446\u0435\u043B\u0438 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0434\u043E\u043B\u0436\u043D\u044B \u0431\u044B\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u043D\u0430 \u043F\u0440\u044F\u043C\u043E\u0439 \u043B\u0438\u043D\u0438\u0438." },
    falcon: { name: "\u0421\u041E\u041A\u041E\u041B\u0418\u041D\u042B\u0419 \u0423\u0414\u0410\u0420", power: "\u041D\u043E\u0432\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#ff9e9d", copy: "\u0412\u043E\u0437\u044C\u043C\u0438 \u0432\u0440\u0430\u0436\u0435\u0441\u043A\u0443\u044E \u043F\u0435\u0448\u043A\u0443 \u043F\u0440\u044B\u0436\u043A\u043E\u043C \u043A\u043E\u043D\u044F. \u0429\u0438\u0442 \u0437\u0430\u0449\u0438\u0449\u0430\u0435\u0442 \u043F\u0435\u0448\u043A\u0443 \u043E\u0442 \u0432\u0437\u044F\u0442\u0438\u044F.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0438 \u0445\u043E\u0434\u0430 \u043A\u043E\u043D\u044F." },
    latch: { name: "\u0414\u0410\u041B\u042C\u041D\u0418\u0419 \u0417\u0410\u0425\u0412\u0410\u0422", power: "\u041D\u043E\u0432\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", color: "#aebfff", copy: "\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438 \u0432\u0440\u0430\u0436\u0435\u0441\u043A\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 \u043E\u0434\u0438\u043D \u0445\u043E\u0434 \u0432 \u0442\u0440\u0451\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438 \u0438\u043B\u0438 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438. \u041C\u0435\u0436\u0434\u0443 \u0432\u0430\u043C\u0438 \u0434\u043E\u043B\u0436\u043D\u043E \u0431\u044B\u0442\u044C \u043F\u0443\u0441\u0442\u043E. \u041A\u043E\u0440\u043E\u043B\u044C \u0437\u0430\u0449\u0438\u0449\u0451\u043D.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0430\u0436\u0435\u0441\u043A\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443 \u0432 \u043A\u043E\u043D\u0446\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0439 \u043B\u0438\u043D\u0438\u0438." },
    greenLattice: { name: "\u0418\u0417\u0423\u041C\u0420\u0423\u0414\u041D\u0410\u042F \u0420\u0415\u0428\u0401\u0422\u041A\u0410", power: "\u0420\u0435\u043C\u0438\u043A\u0441 Hierophant Green", color: "#8de8b0", copy: "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0434\u0432\u0435 \u0441\u0442\u0435\u043D\u044B \u0432 \u0440\u044F\u0434 \u0440\u044F\u0434\u043E\u043C \u0441 \u0441\u043E\u0431\u043E\u0439. \u041E\u0431\u0435 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u043B\u0438\u043D\u0438\u0438 \u0430\u0442\u0430\u043A\u0438 \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0435\u0433\u043E \u0445\u043E\u0434\u0430 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0431\u043B\u0438\u0436\u043D\u044E\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0434\u043B\u044F \u0434\u0432\u0443\u0445 \u0441\u0442\u0435\u043D." },
    prism: { name: "\u0410\u041B\u041C\u0410\u0417\u041D\u0410\u042F \u041F\u0420\u0418\u0417\u041C\u0410", power: "\u0420\u0435\u043C\u0438\u043A\u0441 Crazy Diamond", color: "#9cf3f1", copy: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430 \u043D\u0430 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0439 \u043A\u043B\u0435\u0442\u043A\u0435. \u0422\u044B \u0438 \u0441\u043E\u044E\u0437\u043D\u0438\u043A \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u0435 \u0449\u0438\u0442\u044B \u043D\u0430 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u0445\u043E\u0434 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430. \u041A\u043E\u0440\u043E\u043B\u044C \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0449\u0438\u0442.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430, \u043A\u0440\u043E\u043C\u0435 \u043A\u043E\u0440\u043E\u043B\u044F." },
    corridor: { name: "\u0417\u0418\u041F-\u041A\u041E\u0420\u0418\u0414\u041E\u0420", power: "\u0420\u0435\u043C\u0438\u043A\u0441 Sticky Fingers", color: "#b3c8ff", copy: "\u041F\u0440\u044B\u0433\u043D\u0438 \u043D\u0430 \u0434\u0432\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438. \u0421\u0432\u043E\u0431\u043E\u0434\u043D\u0430\u044F \u043A\u043B\u0435\u0442\u043A\u0430 \u043F\u043E\u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0435 \u0441\u0442\u0430\u043D\u0435\u0442 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E\u0439 \u0441\u0442\u0435\u043D\u043E\u0439.", target: "\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u0443\u0441\u0442\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0432 \u0434\u0432\u0443\u0445 \u0448\u0430\u0433\u0430\u0445 \u043F\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0439 \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438." },
    gravity: { name: "\u0413\u0420\u0410\u0412\u0418\u0422\u0410\u0426\u0418\u041E\u041D\u041D\u041E\u0415 \u041A\u041E\u041B\u042C\u0426\u041E", power: "\u0420\u0435\u043C\u0438\u043A\u0441 Echoes", color: "#f2dcbc", copy: "\u041E\u0441\u0442\u0430\u043D\u044C\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 \u0438 \u0443\u0434\u0435\u0440\u0436\u0438 \u0432\u0441\u0435\u0445 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0445 \u0432\u0440\u0430\u0433\u043E\u0432 \u043D\u0430 \u043E\u0434\u0438\u043D \u0445\u043E\u0434. \u041D\u0430 \u043A\u043E\u0440\u043E\u043B\u044F \u043A\u043E\u043B\u044C\u0446\u043E \u043D\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442.", target: "\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F. \u0423\u0434\u0435\u0440\u0436\u0430\u043D\u043D\u044B\u0435 \u0444\u0438\u0433\u0443\u0440\u044B \u043E\u0441\u0442\u0430\u043D\u0443\u0442\u0441\u044F \u043D\u0430 \u0441\u0432\u043E\u0438\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445." }
  };
  var eraPowers = ["madeInHeaven","whitesnake","softWet","kageBunshin","kawarimi","sharingan","domainExpansion","blackFlash","boogieWoogie","transmutation","philosopherStone","deconstruction","killerQueen","purpleHaze","bitesTheDust","goldRequiem","kamui","amaterasu","cleave","cursedSpeech"];
  Object.assign(STANDS,{"madeInHeaven":{"name":"MADE IN HEAVEN","power":"JoJo","copy":"Рывок на три пустые клетки вперёд по прямой. Король не участвует, пешка не выходит на последнюю горизонталь. Ответ: перекрой линию или атакуй клетку приземления.","target":"Выбери подсвеченную цель.","color":"#e9d8a1","japanese":"メイド・イン・ヘブン","phrase":"MADE IN HEAVEN!"},"whitesnake":{"name":"WHITESNAKE","power":"JoJo","copy":"На один ответ отключи технику соседнего по прямой заряженного противника. Щит защищает. Обычные ходы цели остаются доступны. Ответ: отойди либо возьми носителя.","target":"Выбери подсвеченную цель.","color":"#d7c6f4","japanese":"ホワイトスネイク","phrase":"WHITESNAKE!"},"softWet":{"name":"SOFT & WET","power":"JoJo","copy":"Сдвинь соседнюю по диагонали фигуру противника на одну клетку по горизонтали: сначала вправо по доске, если нельзя — влево. Щит и король защищены. Ответ: уйди с диагонали или закрой боковые клетки.","target":"Выбери подсвеченную цель.","color":"#8bdce9","japanese":"ソフト＆ウェット","phrase":"SOFT & WET!"},"kageBunshin":{"name":"KAGE BUNSHIN","power":"Наруто","copy":"Шагни на пустую диагональную клетку, оставив временный заслон на прежней. Король не участвует. Ответ: обойди двойника; он исчезнет после ответа.","target":"Выбери подсвеченную цель.","color":"#f3bd72","japanese":"影分身","phrase":"Каге буншин!"},"kawarimi":{"name":"KAWARIMI","power":"Наруто","copy":"Обменяй носителя с союзной пешкой через одну пустую клетку по прямой. Король не участвует; пешка не может оказаться на крайней горизонтали. Ответ: перекрой промежуток или атакуй носителя после обмена.","target":"Выбери подсвеченную цель.","color":"#afd6a0","japanese":"変わり身","phrase":"Каварими!"},"sharingan":{"name":"SHARINGAN","power":"Наруто","copy":"Только атакованный некоролевский носитель может потратить ход на щит до конца ответа. Ответ: усили давление на другую фигуру или дождись исчезновения щита.","target":"Выбери подсвеченную цель.","color":"#f27786","japanese":"写輪眼","phrase":"Шаринган!"},"domainExpansion":{"name":"DOMAIN EXPANSION","power":"Магическая битва","copy":"Отключи способности всех соседних по прямой заряженных противников на один ответ. Их обычные ходы остаются. Щит защищает. Ответ: обычный ход, отступление или взятие носителя.","target":"Выбери подсвеченную цель.","color":"#b8a7ff","japanese":"領域展開","phrase":"Расширение территории!"},"blackFlash":{"name":"BLACK FLASH","power":"Магическая битва","copy":"Активируй при обычном легальном взятии пешки некоролевской фигурой; получи щит до конца ответа. Ответ: не подставляй пешку или атакуй другую фигуру.","target":"Выбери подсвеченную цель.","color":"#ff6d9c","japanese":"黒閃","phrase":"Чёрная вспышка!"},"boogieWoogie":{"name":"BOOGIE WOOGIE","power":"Магическая битва","copy":"Обменяйся местами с соседней по прямой вражеской пешкой без взятия. Короли и щиты защищены, пешки не переходят на крайние горизонтали. Ответ: атакуй клетку, куда попал носитель.","target":"Выбери подсвеченную цель.","color":"#fac38d","japanese":"不義遊戯","phrase":"Хлопок!"},"transmutation":{"name":"TRANSMUTATION","power":"Стальной алхимик","copy":"Преобразуй соседнего по прямой союзного коня в слона или слона в коня. Материал сохраняется, заряд носителя тратится. Ответ: атакуй новую фигуру или смени линию атаки.","target":"Выбери подсвеченную цель.","color":"#ffd5a0","japanese":"錬成","phrase":"Трансмутация!"},"philosopherStone":{"name":"PHILOSOPHER'S STONE","power":"Стальной алхимик","copy":"Защити союзную пешку в двух клетках по диагонали, если промежуток пуст. Щит действует до следующего ответа включительно (3 полухода). Ответ: перекрой диагональ или атакуй другую фигуру.","target":"Выбери подсвеченную цель.","color":"#ef9ba4","japanese":"賢者の石","phrase":"Философский камень!"},"deconstruction":{"name":"DECONSTRUCTION","power":"Стальной алхимик","copy":"Шагни на соседнюю по прямой клетку вражеского временного заслона и сними его. Король не участвует; постоянные стены арены не затронуты. Ответ: контролируй клетку за заслоном.","target":"Выбери подсвеченную цель.","color":"#87b8fa","japanese":"分解","phrase":"Разложение!"},"killerQueen":{"name":"KILLER QUEEN","power":"JoJo","copy":"Сними соседнюю по прямой незащищённую вражескую пешку, не перемещая носителя. Короли и щиты защищены. Ответ: защищай пешку другой фигурой или атакуй носителя.","target":"Выбери подсвеченную цель.","color":"#e7a5d6","japanese":"キラークイーン","phrase":"KILLER QUEEN!"},"purpleHaze":{"name":"PURPLE HAZE","power":"JoJo","copy":"На один ответ обездвижь соседние по диагонали вражеские пешки без щита. Другие фигуры и короли не затронуты. Ответ: используй другую фигуру.","target":"Выбери подсвеченную цель.","color":"#b780df","japanese":"パープル・ヘイズ","phrase":"PURPLE HAZE!"},"bitesTheDust":{"name":"BITES THE DUST","power":"JoJo","copy":"Верни соседнего союзника на его исходную клетку, если она свободна. Короли не участвуют; пешки не возвращаются на крайние горизонтали. Ответ: контролируй исходную клетку.","target":"Выбери подсвеченную цель.","color":"#f3c6b7","japanese":"バイツァ・ダスト","phrase":"BITES THE DUST!"},"goldRequiem":{"name":"GOLD EXPERIENCE REQUIEM","power":"JoJo","copy":"Пассивный REQUIEM. Три автоматических обнуления за сторону: шах, взятие или новая незащищённая угроза ферзю. Один раз — после своего взятия создай союзную пешку рядом; один раз — отклони тихую угрозу ладье/слону/коню, противник должен выбрать другую фигуру. Не отменяет обязательный ответ на шах. Контрплей: истощи заряды, отключи носителя, защищай фигуры. Только новые классические партии JoJo · Эра пробуждения.","target":"Выбери подсвеченную цель.","color":"#ffe188","japanese":"ゴールド・エクスペリエンス・レクイエム","phrase":"Kore ga... Requiem... da."},"kamui":{"name":"KAMUI","power":"Наруто","copy":"Переместись на три клетки по диагонали, если на пути есть фигура и клетка назначения пуста. Не для короля; пешка не выходит на край. Ответ: контролируй место выхода.","target":"Выбери подсвеченную цель.","color":"#9c9ae8","japanese":"神威","phrase":"Камуи!"},"amaterasu":{"name":"AMATERASU","power":"Наруто","copy":"Сковывай вражескую пешку в двух клетках по диагонали на два ответа, если промежуток свободен. Щит защищает. Ответ: закрыть диагональ или использовать другие фигуры.","target":"Выбери подсвеченную цель.","color":"#c28bb1","japanese":"天照","phrase":"Аматэрасу!"},"cleave":{"name":"CLEAVE","power":"Магическая битва","copy":"Некоролевский носитель (не пешка) может взять соседнего по диагонали незащищённого коня или слона, если обычный ход туда недоступен. Ответ: защищай лёгкие фигуры.","target":"Выбери подсвеченную цель.","color":"#ef9fa5","japanese":"捌","phrase":"Рассечение!"},"cursedSpeech":{"name":"СТОЙ","power":"Магическая битва","copy":"На один ответ обездвижь вражеского коня в двух клетках по прямой, если промежуток пуст. Щит защищает. Ответ: используй другую фигуру или убери коня с линии заранее.","target":"Выбери подсвеченную цель.","color":"#d5a5ee","japanese":"呪言","phrase":"Стой!"}});
  STANDS.tuskAct4={name:"TUSK ACT 4",power:"JoJo · Steel Ball Run",color:"#ef9fd9",japanese:"タスク ACT4",phrase:"Chumimi~in! Ора-ора-ора!",copy:"Золотое вращение: 2 заряда на сторону. После хода конём в последние два собственных хода выбери пешку или коня без другой техники и цель по прямой. Можно зарядить коня обычным прыжком и выстрелить сразу. Спин проходит сквозь пешки и щиты, оставляет воронку. Ответ: уйди с линии, закрой её другой фигурой, отключи носителя и обходи воронки. Короли не снимаются способностью.",target:"Выбери цель вращения или прыжок коня для немедленного выстрела."};
  // Rules 9: C-MOON stays compatible with the original one-cell push in older games.
  STANDS.diamond.japanese="クレイジー・ダイヤモンド";
  STANDS.diamond.phrase="DORARARARA!";
  STANDS.cMoon.japanese="C-MOON · シー・ムーン";
  STANDS.cMoon.phrase="СМЕНА ВЕКТОРА ГРАВИТАЦИИ!";
  var awakeningPowers = ["rasengan", "chidori", "infinity", "flameAlchemy", "cMoon"];
  var workshopPowers = ["spring", "retreat", "trail", "anchor", "relay", "silence", "evacuate", "sentry", "falcon", "latch", "greenLattice", "prism", "corridor", "gravity"];
  var RELICS = {
    worldCase: {
      name: "\u0427\u0430\u0441\u044B THE WORLD",
      cost: 30,
      kind: "\u041A\u0435\u0439\u0441 \u0441\u0442\u0435\u043D\u0434\u043E\u0432",
      power: "world",
      source: "stands",
      glyph: "\u25F7",
      color: "#ffcf88",
      copy: "\u041E\u0431\u0430 \u043A\u043E\u043D\u044F \u043D\u0430 \u043B\u0438\u043D\u0438\u0438 b \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442 \u0441\u043E \u0441\u0442\u0435\u043D\u0434\u043E\u043C THE WORLD. \u0410\u043A\u0442\u0438\u0432\u0438\u0440\u0443\u0439 \u0435\u0433\u043E, \u0447\u0442\u043E\u0431\u044B \u0441\u0434\u0435\u043B\u0430\u0442\u044C \u0434\u0432\u0430 \u0445\u043E\u0434\u0430 \u043E\u0434\u043D\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u043E\u0439, \u0435\u0441\u043B\u0438 \u043F\u0435\u0440\u0432\u044B\u0439 \u0445\u043E\u0434 \u043D\u0435 \u0434\u0430\u043B \u0448\u0430\u0445."
    },
    storm: { name: "\u0413\u0440\u043E\u0437\u043E\u0432\u043E\u0439 \u043F\u0440\u044B\u0436\u043E\u043A", cost: 30, kind: "\u0422\u0435\u0445\u043D\u0438\u043A\u0430", power: "stormVault", glyph: "\u03DF", color: "#91d9ff", copy: STANDS.stormVault.copy },
    moon: { name: "\u041B\u0443\u043D\u043D\u0430\u044F \u043F\u0435\u0447\u0430\u0442\u044C", cost: 60, kind: "\u0422\u0435\u0445\u043D\u0438\u043A\u0430", power: "moonSeal", glyph: "\u263E", color: "#dfb7ff", copy: STANDS.moonSeal.copy },
    gates: { name: "\u0411\u043B\u0430\u0433\u043E\u0441\u043B\u043E\u0432\u0435\u043D\u0438\u0435 \u0432\u0440\u0430\u0442", cost: 90, kind: "\u0411\u043B\u0430\u0433\u043E\u0441\u043B\u043E\u0432\u0435\u043D\u0438\u0435", glyph: "\u25C7", color: "#ffc98a", copy: "\u0414\u0432\u0435 \u043F\u0430\u0440\u044B \u043F\u043E\u0440\u0442\u0430\u043B\u043E\u0432 \u043E\u0442\u043A\u0440\u044B\u0442\u044B \u0432\u0441\u044E \u043F\u0430\u0440\u0442\u0438\u044E. \u041E\u0431\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043C\u043E\u0433\u0443\u0442 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442\u044C \u0447\u0435\u0440\u0435\u0437 \u043D\u0438\u0445 \u0438 \u0430\u0442\u0430\u043A\u043E\u0432\u0430\u0442\u044C \u0441 \u0434\u0440\u0443\u0433\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0434\u043E\u0441\u043A\u0438." }
  };
  var SIGILS_PER_WIN = 30;
  var RANKED_CORE = ["world", "crimson", "platinum", "diamond", "d4c", "zipper", "gold", "hierophant", "domain", "reforge", "evacuate", "repulsion", "echoes", "stone", "shadowOath"];
  var POWER_SETS = {
    core: { name: "\u0420\u0435\u0439\u0442\u0438\u043D\u0433\u043E\u0432\u043E\u0435 \u044F\u0434\u0440\u043E", copy: "15 \u0442\u0435\u0445\u043D\u0438\u043A \u0441 \u0435\u0434\u0438\u043D\u044B\u043C\u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C\u0438 \u0434\u043B\u044F \u043E\u0431\u0435\u0438\u0445 \u0441\u0442\u043E\u0440\u043E\u043D.", powers: RANKED_CORE, starters: ["world", "crimson", "diamond", "reforge", "domain"] },
    shadowArmy: { name: "\u0412\u043B\u0430\u0434\u044B\u043A\u0430 \u0442\u0435\u043D\u0435\u0439", copy: "\u041D\u0430\u0431\u043E\u0440 \u0432 \u0434\u0443\u0445\u0435 Solo Leveling. \u041E\u0431\u0440\u0430\u0449\u0430\u0439 \u0432\u0440\u0430\u0436\u0435\u0441\u043A\u0438\u0435 \u043F\u0435\u0448\u043A\u0438 \u0432 \u0442\u0435\u043D\u0438 \u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u0439\u0441\u044F \u0442\u0435\u043D\u0435\u0432\u044B\u043C \u0440\u044B\u0432\u043A\u043E\u043C.", powers: ["shadowOath", "shadow"], starters: ["shadowOath"] },
    monarch: { name: "\u0412\u043B\u0430\u0434\u044B\u043A\u0430 \u0442\u0435\u043D\u0435\u0439 \xB7 \u0430\u0440\u0445\u0438\u0432", copy: "\u041D\u0430\u0431\u043E\u0440 \u0434\u043B\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0445 \u043F\u0430\u0440\u0442\u0438\u0439. \u041F\u0440\u0438\u0437\u044B\u0432\u0430\u0439 \u0432\u0437\u044F\u0442\u044B\u0445 \u043F\u0435\u0448\u0435\u043A \u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u0439\u0441\u044F \u0442\u0435\u043D\u0435\u0432\u044B\u043C \u0440\u044B\u0432\u043A\u043E\u043C.", powers: ["arise", "shadow"], starters: ["arise"] },
    stands: { name: "\u0421\u0442\u0435\u043D\u0434\u044B", copy: "\u0421\u0442\u0435\u043D\u0434\u044B \u0432 \u0434\u0443\u0445\u0435 JoJo, \u043E\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0434\u043E \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430 \u043F\u0435\u0448\u043A\u0438.", powers: ["cMoon", "world", "crimson", "platinum", "diamond", "hand", "d4c", "zipper", "echoes", "gold", "hierophant"], starters: ["world", "crimson", "diamond", "d4c", "zipper"] },
    chakra: { name: "\u0427\u0430\u043A\u0440\u0430", copy: "\u0422\u0435\u0445\u043D\u0438\u043A\u0438 \u0432 \u0434\u0443\u0445\u0435 \xAB\u041D\u0430\u0440\u0443\u0442\u043E\xBB. \u041F\u0440\u044B\u0433\u0430\u0439 \u0447\u0435\u0440\u0435\u0437 \u0444\u0438\u0433\u0443\u0440\u044B, \u043C\u0435\u043D\u044F\u0439\u0441\u044F \u0441 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u043E\u043C \u0438\u043B\u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0439\u0441\u044F \u043A \u0441\u0442\u0430\u0440\u0442\u0443.", powers: ["rasengan", "chidori", "shadow", "smoke", "shadowSwap", "recall"], starters: ["shadow"] },
    curses: { name: "\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u044B\u0435 \u0442\u0435\u0445\u043D\u0438\u043A\u0438", copy: "\u0422\u0435\u0445\u043D\u0438\u043A\u0438 \u0432 \u0434\u0443\u0445\u0435 \xAB\u041C\u0430\u0433\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u0431\u0438\u0442\u0432\u044B\xBB. \u041E\u0442\u0442\u0430\u043B\u043A\u0438\u0432\u0430\u0439 \u0444\u0438\u0433\u0443\u0440\u044B, \u043F\u0440\u0438\u043A\u0440\u044B\u0432\u0430\u0439 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u043E\u0432 \u0434\u043E\u043C\u0435\u043D\u043E\u043C \u0438 \u0437\u0430\u0431\u0438\u0440\u0430\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438.", powers: ["infinity", "repulsion", "domain", "mirror"], starters: ["domain"] },
    alchemy: { name: "\u0410\u043B\u0445\u0438\u043C\u0438\u044F", copy: "\u0422\u0435\u0445\u043D\u0438\u043A\u0438 \u0432 \u0434\u0443\u0445\u0435 \xAB\u0421\u0442\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0430\u043B\u0445\u0438\u043C\u0438\u043A\u0430\xBB. \u041F\u0435\u0440\u0435\u043A\u0443\u0439 \u043F\u0435\u0448\u043A\u0443 \u0432 \u043A\u043E\u043D\u044F \u0438\u043B\u0438 \u0437\u0430\u043A\u0440\u043E\u0439 \u0434\u0432\u0435 \u043A\u043B\u0435\u0442\u043A\u0438.", powers: ["flameAlchemy", "reforge", "stone"], starters: ["reforge"] },
    mixed: { name: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043C\u0438\u043A\u0441", copy: "\u0421\u0442\u0435\u043D\u0434\u044B, \u0447\u0430\u043A\u0440\u0430, \u043F\u0440\u043E\u043A\u043B\u044F\u0442\u044B\u0435 \u0442\u0435\u0445\u043D\u0438\u043A\u0438 \u0438 \u0430\u043B\u0445\u0438\u043C\u0438\u044F \u0432 \u043E\u0434\u043D\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438.", powers: Object.keys(STANDS).filter((id) => id!=="tuskAct4" && !eraPowers.includes(id) && !workshopPowers.includes(id) && !awakeningPowers.includes(id) && !["stormVault", "moonSeal", "arise", "shadowOath"].includes(id)), starters: ["world", "crimson", "diamond", "d4c", "zipper", "shadow", "domain", "reforge"] },
    workshop: { name: "\u041D\u043E\u0432\u044B\u0435 \u0442\u0435\u0445\u043D\u0438\u043A\u0438 \u0438 \u0440\u0435\u043C\u0438\u043A\u0441\u044B", copy: "\u0414\u0435\u0441\u044F\u0442\u044C \u043D\u043E\u0432\u044B\u0445 \u0442\u0435\u0445\u043D\u0438\u043A \u0438 \u0447\u0435\u0442\u044B\u0440\u0435 \u043F\u0435\u0440\u0435\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043D\u044B\u0435 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438. \u0417\u0430\u0440\u044F\u0436\u0430\u0439 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u043E\u0432, \u0441\u0442\u0430\u0432\u044C \u0441\u0442\u0435\u043D\u044B \u0438 \u0432\u044B\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u0439 \u0444\u0438\u0433\u0443\u0440\u044B \u0438\u0437-\u043F\u043E\u0434 \u0443\u0434\u0430\u0440\u0430.", powers: workshopPowers, starters: ["spring", "trail", "anchor", "relay", "prism"] },
    guards: { name: "\u0413\u0432\u0430\u0440\u0434\u0438\u044F", copy: "\u0429\u0438\u0442\u044B \u0438 \u0441\u043F\u0430\u0441\u0435\u043D\u0438\u0435 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u043E\u0432.", powers: ["diamond", "domain", "anchor", "evacuate", "prism"], starters: ["anchor", "domain"] },
    scouts: { name: "\u0420\u0430\u0437\u0432\u0435\u0434\u0447\u0438\u043A\u0438", copy: "\u041F\u0440\u044B\u0436\u043A\u0438, \u043F\u043E\u0434\u043C\u0435\u043D\u0430 \u0438 \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u044B, \u0447\u0442\u043E\u0431\u044B \u043E\u0431\u043E\u0439\u0442\u0438 \u043E\u0431\u043E\u0440\u043E\u043D\u0443.", powers: ["zipper", "shadow", "shadowSwap", "spring", "corridor"], starters: ["zipper", "spring"] },
    builders: { name: "\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440\u044B", copy: "\u0421\u0442\u0435\u043D\u044B \u0438 \u0437\u0430\u0441\u043B\u043E\u043D\u044B \u043F\u0435\u0440\u0435\u043A\u0440\u0430\u0438\u0432\u0430\u044E\u0442 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u044B \u043D\u0430 \u0434\u043E\u0441\u043A\u0435.", powers: ["hierophant", "stone", "trail", "greenLattice", "corridor"], starters: ["trail", "greenLattice"] },
    disruption: { name: "\u041F\u0435\u0440\u0435\u0445\u0432\u0430\u0442\u0447\u0438\u043A\u0438", copy: "\u041E\u0442\u0442\u043E\u043B\u043A\u043D\u0438, \u0437\u0430\u0434\u0435\u0440\u0436\u0438 \u0438\u043B\u0438 \u0432\u044B\u043C\u0430\u043D\u0438 \u0444\u0438\u0433\u0443\u0440\u0443 \u0441 \u0435\u0451 \u043A\u043B\u0435\u0442\u043A\u0438.", powers: ["hand", "repulsion", "echoes", "latch", "gravity"], starters: ["hand", "latch"] }
  };
  POWER_SETS.standsEra = {name: "JoJo · Эра пробуждения (эксперимент)", copy: "Расширенный набор для свободной игры. Рейтинговые правила не меняются.", powers: [...POWER_SETS.stands.powers, ...["madeInHeaven","whitesnake","softWet","killerQueen","purpleHaze","bitesTheDust","goldRequiem"]], starters: ["madeInHeaven","whitesnake","softWet","killerQueen","purpleHaze","bitesTheDust","goldRequiem"]};
  POWER_SETS.standsEra.powers.push("tuskAct4");
  POWER_SETS.chakraEra = {name: "Чакра · Эра пробуждения (эксперимент)", copy: "Расширенный набор для свободной игры. Рейтинговые правила не меняются.", powers: [...POWER_SETS.chakra.powers, ...["kageBunshin","kawarimi","sharingan","kamui","amaterasu"]], starters: ["kageBunshin","kawarimi","sharingan","kamui","amaterasu"]};
  POWER_SETS.cursesEra = {name: "Проклятые техники · Эра пробуждения (эксперимент)", copy: "Расширенный набор для свободной игры. Рейтинговые правила не меняются.", powers: [...POWER_SETS.curses.powers, ...["domainExpansion","blackFlash","boogieWoogie","cleave","cursedSpeech"]], starters: ["domainExpansion","blackFlash","boogieWoogie","cleave","cursedSpeech"]};
  POWER_SETS.alchemyEra = {name: "Алхимия · Эра пробуждения (эксперимент)", copy: "Расширенный набор для свободной игры. Рейтинговые правила не меняются.", powers: [...POWER_SETS.alchemy.powers, ...["transmutation","philosopherStone","deconstruction"]], starters: ["transmutation","philosopherStone","deconstruction"]};
  var deckSize = (source) => Math.min(5, POWER_SETS[source].powers.length - 1);
  var VARIANTS = {
    resonance: { name: "\u0420\u0435\u0437\u043E\u043D\u0430\u043D\u0441", color: "#c4afff", copy: "\u041D\u0430 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u043D\u044B\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u0432 \u0446\u0435\u043D\u0442\u0440\u0435 \u0448\u0430\u043D\u0441 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u044F 55%. \u041D\u0430 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0445 \u2014 25%." },
    opening: { name: "\u0421\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0439 \u0437\u0430\u0440\u044F\u0434", color: "#ffc98a", copy: "\u041F\u043E \u043E\u0434\u043D\u043E\u043C\u0443 \u043A\u043E\u043D\u044E \u0441 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u043E\u0439 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C\u044E \u0443 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0445\u043E\u0434\u0430." },
    open: { name: "\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u043A\u0430\u0440\u0442\u044B", color: "#91dfda", copy: "\u041E\u0431\u0430 \u043A\u043E\u043D\u044F \u0441 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0445\u043E\u0434\u0430 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u0433\u043E\u0442\u043E\u0432\u044B\u0435 \u0442\u0435\u0445\u043D\u0438\u043A\u0438. \u041E\u0434\u0438\u043D \u043F\u0440\u044B\u0433\u0430\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 \u043F\u043E\u0440\u0442\u0430\u043B, \u0434\u0440\u0443\u0433\u043E\u0439 \u2014 \u0447\u0435\u0440\u0435\u0437 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430. \u041D\u043E\u0432\u044B\u0435 \u0437\u0430\u0440\u044F\u0434\u044B \u043D\u0435 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0430\u044E\u0442\u0441\u044F." },
    draft: { name: "\u0414\u0440\u0430\u0444\u0442 \u0442\u0435\u0445\u043D\u0438\u043A", color: "#b7aaff", copy: "\u0411\u0435\u043B\u044B\u0435 \u0438 \u0447\u0451\u0440\u043D\u044B\u0435 \u043F\u043E \u043E\u0447\u0435\u0440\u0435\u0434\u0438 \u0440\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u044E\u0442 \u043F\u043E \u0434\u0432\u0430 \u0440\u0430\u0437\u043D\u044B\u0445 \u0437\u0430\u0440\u044F\u0434\u0430 \u043D\u0430 \u0441\u0432\u043E\u0438\u0445 \u043A\u043E\u043D\u0435\u0439. \u0414\u0430\u043B\u044C\u0448\u0435 \u0442\u0435\u0445\u043D\u0438\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043E\u0434\u0438\u043D \u0440\u0430\u0437." },
    prepared: { name: "\u0413\u043E\u0442\u043E\u0432\u044B\u0435 \u0437\u0430\u0440\u044F\u0434\u044B", color: "#90e9f2", copy: "\u0423 \u043E\u0431\u0435\u0438\u0445 \u0441\u0442\u043E\u0440\u043E\u043D \u043F\u043E \u0434\u0432\u0430 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u043E \u0437\u0430\u0440\u044F\u0436\u0435\u043D\u043D\u044B\u0445 \u043A\u043E\u043D\u044F \u0441\u043E \u0441\u0442\u0430\u0440\u0442\u0430. \u041D\u043E\u0432\u044B\u0435 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u043F\u0430\u0440\u0442\u0438\u0438 \u043D\u0435 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0430\u044E\u0442\u0441\u044F." },
    trophy: { name: "\u041F\u0435\u0440\u0432\u044B\u0439 \u0442\u0440\u043E\u0444\u0435\u0439", color: "#ffab92", copy: "\u041F\u0435\u0440\u0432\u043E\u0435 \u043E\u0431\u044B\u0447\u043D\u043E\u0435 \u0432\u0437\u044F\u0442\u0438\u0435 \u043D\u0430 \u043D\u043E\u0432\u043E\u0439 \u0434\u043B\u044F \u0444\u0438\u0433\u0443\u0440\u044B \u043A\u043B\u0435\u0442\u043A\u0435 \u0433\u0430\u0440\u0430\u043D\u0442\u0438\u0440\u0443\u0435\u0442 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u0435, \u0435\u0441\u043B\u0438 \u0443 \u043D\u0435\u0451 \u0435\u0449\u0451 \u043D\u0435 \u0431\u044B\u043B\u043E \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438. \u0423 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0432\u043E\u0439 \u0442\u0440\u043E\u0444\u0435\u0439." },
    deck: { name: "\u041A\u043E\u043B\u043E\u0434\u0430 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0435\u0439", color: "#85e3d3", copy: "\u0414\u043B\u044F \u043F\u0430\u0440\u0442\u0438\u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u043D\u0430\u044F \u043A\u043E\u043B\u043E\u0434\u0430 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0435\u0439. \u041A\u043E\u043B\u043E\u0434\u0430 \u043E\u0431\u0449\u0430\u044F \u0434\u043B\u044F \u043E\u0431\u0435\u0438\u0445 \u0441\u0442\u043E\u0440\u043E\u043D." },
    remix: { name: "\u041D\u0435\u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0439 \u0434\u0435\u0431\u044E\u0442", color: "#a5beff", copy: "\u041A\u043E\u043D\u0438, \u0441\u043B\u043E\u043D\u044B \u0438 \u0444\u0435\u0440\u0437\u0438 \u043C\u0435\u043D\u044F\u044E\u0442 \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0435 \u043C\u0435\u0441\u0442\u0430 \u0443 \u043E\u0431\u0435\u0438\u0445 \u0441\u0442\u043E\u0440\u043E\u043D. \u041A\u043E\u0440\u043E\u043B\u0438 \u0438 \u043B\u0430\u0434\u044C\u0438 \u0441\u0442\u043E\u044F\u0442 \u043A\u0430\u043A \u043E\u0431\u044B\u0447\u043D\u043E." },
    flank: { name: "\u0424\u043B\u0430\u043D\u0433\u043E\u0432\u044B\u0439 \u0437\u0430\u0440\u044F\u0434", color: "#80e9cc", copy: "\u041D\u0430 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044F\u0445 a \u0438 h \u0448\u0430\u043D\u0441 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u044F 65%. \u041D\u0430 \u043E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0445 \u2014 15%." },
    capture: { name: "\u041E\u0445\u043E\u0442\u0430 \u0437\u0430 \u0437\u0430\u0440\u044F\u0434\u043E\u043C", color: "#ff9db7", copy: "\u041F\u0440\u0438 \u0432\u0437\u044F\u0442\u0438\u0438 \u0448\u0430\u043D\u0441 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u044F 70%. \u0422\u0438\u0445\u0438\u0435 \u0445\u043E\u0434\u044B \u0437\u0430\u0440\u044F\u0434\u043E\u0432 \u043D\u0435 \u0434\u0430\u044E\u0442." },
    quiet: { name: "\u0422\u0438\u0445\u0438\u0439 \u043C\u0430\u043D\u0451\u0432\u0440", color: "#a5beff", copy: "\u041F\u043E\u0441\u043B\u0435 \u0445\u043E\u0434\u0430 \u0431\u0435\u0437 \u0432\u0437\u044F\u0442\u0438\u044F \u0448\u0430\u043D\u0441 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u044F 50%. \u0412\u0437\u044F\u0442\u0438\u044F \u0437\u0430\u0440\u044F\u0434\u043E\u0432 \u043D\u0435 \u0434\u0430\u044E\u0442." },
    vanguard: { name: "\u0417\u0430 \u043B\u0438\u043D\u0438\u0435\u0439 \u0444\u0440\u043E\u043D\u0442\u0430", color: "#ffc98a", copy: "\u041D\u0430 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0435 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430 \u0448\u0430\u043D\u0441 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u044F 65%. \u041D\u0430 \u0441\u0432\u043E\u0435\u0439 \u2014 10%." },
    pawn: { name: "\u041F\u0435\u0448\u0435\u0447\u043D\u0430\u044F \u0438\u0441\u043A\u0440\u0430", color: "#ede38d", copy: "\u041F\u0435\u0448\u043A\u0438 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0430\u044E\u0442 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u0441 \u0448\u0430\u043D\u0441\u043E\u043C 75%. \u041E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0444\u0438\u0433\u0443\u0440\u044B \u2014 15%. \u0425\u043E\u0434 \u0441 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435\u043C \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0445\u043E\u0434\u043E\u043C \u043F\u0435\u0448\u043A\u0438." }
  };
  var RESONANCE_SQUARES = [27, 28, 35, 36];
  var MODES = {
    classic: { name: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u0435\u0436\u0438\u043C", color: "#ffc98a", copy: "\u041E\u0431\u044B\u0447\u043D\u0430\u044F \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u0445\u043E\u0434\u043E\u0432. \u041F\u043E\u0431\u0435\u0434\u0430 \u043F\u043E \u043C\u0430\u0442\u0443 \u0438\u043B\u0438 \u0441\u0434\u0430\u0447\u0435." },
    double: { name: "\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u0442\u0435\u043C\u043F", color: "#85e3d3", copy: "\u0414\u0432\u0430 \u0445\u043E\u0434\u0430 \u0437\u0430 \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u0440\u0430\u0437\u043D\u044B\u043C\u0438 \u0444\u0438\u0433\u0443\u0440\u0430\u043C\u0438. \u041F\u0440\u0438 \u0448\u0430\u0445\u0435 \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u0441\u0440\u0430\u0437\u0443 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0438\u0442 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0443. \u0421\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043C\u0435\u043D\u044F\u044E\u0442 \u0432\u044B\u0431\u043E\u0440 \u0432\u0442\u043E\u0440\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u044B." },
    summit: { name: "\u0417\u0430\u0445\u0432\u0430\u0442 \u0446\u0435\u043D\u0442\u0440\u0430", color: "#ffe0a6", copy: "\u041F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442 \u0442\u043E\u0442, \u043A\u0442\u043E \u043F\u0435\u0440\u0432\u044B\u043C \u043F\u0440\u0438\u0432\u0435\u0434\u0451\u0442 \u043A\u043E\u0440\u043E\u043B\u044F \u043D\u0430 \u043E\u0434\u043D\u0443 \u0438\u0437 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u043D\u044B\u0445 \u043A\u043B\u0435\u0442\u043E\u043A \u0446\u0435\u043D\u0442\u0440\u0430. \u041C\u0430\u0442 \u0442\u043E\u0436\u0435 \u043F\u0440\u0438\u043D\u043E\u0441\u0438\u0442 \u043F\u043E\u0431\u0435\u0434\u0443." },
    race: { name: "\u0413\u043E\u043D\u043A\u0430 \u043F\u0435\u0448\u0435\u043A", color: "#b5c5ff", copy: "\u041F\u0435\u0440\u0432\u043E\u0435 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043F\u0435\u0448\u043A\u0438 \u043F\u0440\u0438\u043D\u043E\u0441\u0438\u0442 \u043F\u043E\u0431\u0435\u0434\u0443. \u041C\u0430\u0442 \u0442\u0430\u043A\u0436\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0430\u0435\u0442 \u043F\u0430\u0440\u0442\u0438\u044E." },
    checks: { name: "\u0422\u0440\u0438 \u0448\u0430\u0445\u0430", color: "#ffbf93", copy: "\u041F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442 \u0438\u0433\u0440\u043E\u043A, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043F\u0435\u0440\u0432\u044B\u043C \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442 \u0442\u0440\u0438 \u0448\u0430\u0445\u0430. \u041C\u0430\u0442 \u0442\u0430\u043A\u0436\u0435 \u043F\u0440\u0438\u043D\u043E\u0441\u0438\u0442 \u043F\u043E\u0431\u0435\u0434\u0443." },
    bastion: { name: "\u0414\u0432\u0430 \u0431\u0430\u0441\u0442\u0438\u043E\u043D\u0430", color: "#bde0a8", copy: "\u0412\u043E\u0437\u044C\u043C\u0438 \u043E\u0431\u0435 \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u043D\u044B\u0435 \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0435 \u043B\u0430\u0434\u044C\u0438 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430 \u0438\u043B\u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u044C \u043C\u0430\u0442. \u041B\u0430\u0434\u044C\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442 \u043C\u0435\u0442\u043A\u0438 \u043F\u0440\u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u0438." },
    light: { name: "\u041B\u0451\u0433\u043A\u0430\u044F \u0430\u0440\u043C\u0438\u044F", color: "#a9d8e6", copy: "\u041E\u0431\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442 \u0431\u0435\u0437 \u0444\u0435\u0440\u0437\u0435\u0439 \u0438 \u043F\u0435\u0448\u0435\u043A \u043D\u0430 \u043B\u0438\u043D\u0438\u044F\u0445 b \u0438 g. \u0417\u0430 \u043F\u043E\u0431\u0435\u0434\u0443 \u043F\u043E-\u043F\u0440\u0435\u0436\u043D\u0435\u043C\u0443 \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u043C\u0430\u0442." }
  };
  var ARENAS = {
    ordinary: { name: "\u041E\u0431\u044B\u0447\u043D\u0430\u044F \u0434\u043E\u0441\u043A\u0430", color: "#a9bec6", copy: "\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043F\u043E\u043B\u0435 \u0431\u0435\u0437 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u043F\u0440\u0430\u0432\u0438\u043B \u0430\u0440\u0435\u043D\u044B." },
    gates: { name: "\u041F\u0430\u0440\u043D\u044B\u0435 \u043F\u043E\u0440\u0442\u0430\u043B\u044B", color: "#adcbff", copy: "\u0424\u0438\u0433\u0443\u0440\u0430 \u043D\u0430 \u043F\u043E\u0440\u0442\u0430\u043B\u0435 \u043C\u043E\u0436\u0435\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C \u0445\u043E\u0434\u043E\u043C \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043D\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B \u0442\u043E\u0433\u043E \u0436\u0435 \u0446\u0432\u0435\u0442\u0430. \u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043D\u0435 \u0431\u0435\u0440\u0451\u0442 \u0444\u0438\u0433\u0443\u0440\u044B." },
    maze: { name: "\u041B\u0430\u0431\u0438\u0440\u0438\u043D\u0442", color: "#b9c9ae", copy: "\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0435\u043D\u044B \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u043B\u0438\u043D\u0438\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0438 \u0430\u0442\u0430\u043A\u0438 \u0434\u0430\u043B\u044C\u043D\u043E\u0431\u043E\u0439\u043D\u044B\u0445 \u0444\u0438\u0433\u0443\u0440. \u041A\u043E\u043D\u0438 \u0438 \u043F\u0440\u044B\u0433\u0430\u044E\u0449\u0438\u0435 \u0442\u0435\u0445\u043D\u0438\u043A\u0438 \u043C\u043E\u0433\u0443\u0442 \u0438\u0445 \u043F\u0435\u0440\u0435\u043F\u0440\u044B\u0433\u0438\u0432\u0430\u0442\u044C." },
    reserve: { name: "\u041F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F", color: "#facf96", copy: "\u0412\u043F\u0435\u0440\u0432\u044B\u0435 \u0432\u0437\u044F\u0442\u044B\u0435 \u043A\u043E\u043D\u0438, \u0441\u043B\u043E\u043D\u044B, \u043B\u0430\u0434\u044C\u0438 \u0438 \u0444\u0435\u0440\u0437\u0438 \u043F\u043E\u043F\u0430\u0434\u0430\u044E\u0442 \u0432 \u0442\u0432\u043E\u0439 \u0437\u0430\u043F\u0430\u0441. \u0417\u0430 \u0432\u0441\u044E \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u043C\u043E\u0436\u043D\u043E \u0432\u044B\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043E\u0434\u043D\u0443 \u0442\u0430\u043A\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 \u043F\u0443\u0441\u0442\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0441\u0432\u043E\u0435\u0439 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B. \u041E\u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u0441 \u043F\u043E\u0442\u0440\u0430\u0447\u0435\u043D\u043D\u044B\u043C \u0437\u0430\u0440\u044F\u0434\u043E\u043C." }
  };
  var DEFAULT_CONFIG = { mode: "classic", rule: "random", source: "stands", arena: "ordinary" };
  var RANKED_CONFIG = { mode: "classic", source: "core", rule: "opening", arena: "ordinary" };
  var ARENA_PRESETS = {
    open: { name: "\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u043A\u0430\u0440\u0442\u044B", config: { ...RANKED_CONFIG, source: "scouts", rule: "open" } },
    draft: { name: "\u0414\u0440\u0430\u0444\u0442 \u0442\u0435\u0445\u043D\u0438\u043A", config: { ...RANKED_CONFIG, source: "mixed", rule: "draft" } }
  };
  var DRAFT_POOL = ["world", "diamond", "hand", "zipper", "platinum", "shadowSwap", "smoke", "hierophant"];
  var challengeBoards = [
    ["\u0428\u0442\u0443\u0440\u043C \u0447\u0435\u0440\u0435\u0437 \u043F\u043E\u0440\u0442\u0430\u043B\u044B", "summit", "gates", "opening"],
    ["\u041A\u043E\u0440\u043E\u043B\u044C \u0432 \u043B\u0430\u0431\u0438\u0440\u0438\u043D\u0442\u0435", "summit", "maze", "resonance"],
    ["\u0420\u0435\u0437\u0435\u0440\u0432 \u0434\u043B\u044F \u043A\u043E\u0440\u043E\u043B\u044F", "summit", "reserve", "trophy"],
    ["\u0411\u043B\u0438\u0446 \u0447\u0435\u0440\u0435\u0437 \u0441\u0442\u0435\u043D\u044B", "double", "maze", "opening"],
    ["\u0414\u0432\u043E\u0439\u043D\u0430\u044F \u0432\u044B\u0441\u0430\u0434\u043A\u0430", "double", "reserve", "resonance"],
    ["\u0414\u0432\u0430 \u0445\u043E\u0434\u0430 \u0434\u043E \u043F\u043E\u0440\u0442\u0430\u043B\u0430", "double", "gates", "remix"],
    ["\u041F\u0435\u0448\u0435\u0447\u043D\u0430\u044F \u044D\u0441\u0442\u0430\u0444\u0435\u0442\u0430", "race", "gates", "trophy"],
    ["\u0413\u043E\u043D\u043A\u0430 \u0432 \u043B\u0430\u0431\u0438\u0440\u0438\u043D\u0442\u0435", "race", "maze", "remix"],
    ["\u041F\u0443\u0442\u044C \u0434\u043E \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F", "race", "ordinary", "opening"],
    ["\u041F\u043E\u0440\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u0448\u0430\u0445", "checks", "gates", "deck"],
    ["\u0428\u0430\u0445 \u0438\u0437 \u0440\u0435\u0437\u0435\u0440\u0432\u0430", "checks", "reserve", "opening"],
    ["\u0422\u0440\u0435\u0442\u0438\u0439 \u0443\u0434\u0430\u0440", "checks", "ordinary", "resonance"],
    ["\u041E\u0441\u0430\u0434\u0430 \u043B\u0430\u0431\u0438\u0440\u0438\u043D\u0442\u0430", "bastion", "maze", "deck"],
    ["\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0433\u0430\u0440\u043D\u0438\u0437\u043E\u043D\u044B", "bastion", "reserve", "trophy"],
    ["\u041E\u0445\u043E\u0442\u0430 \u0437\u0430 \u043B\u0430\u0434\u044C\u044F\u043C\u0438", "bastion", "gates", "opening"],
    ["\u041C\u0430\u043B\u044B\u0439 \u043E\u0442\u0440\u044F\u0434", "light", "ordinary", "deck"],
    ["\u041B\u0451\u0433\u043A\u0430\u044F \u0430\u0440\u043C\u0438\u044F \u0441\u043A\u0432\u043E\u0437\u044C \u0441\u0442\u0435\u043D\u044B", "light", "maze", "opening"],
    ["\u041B\u0451\u0433\u043A\u0430\u044F \u0430\u0440\u043C\u0438\u044F \u0441 \u0440\u0435\u0437\u0435\u0440\u0432\u043E\u043C", "light", "reserve", "remix"],
    ["\u0414\u0435\u0431\u044E\u0442 \u0438\u0437 \u043F\u043E\u0440\u0442\u0430\u043B\u0430", "classic", "gates", "remix"],
    ["\u041A\u043E\u043D\u0442\u0440\u0443\u0434\u0430\u0440 \u0438\u0437 \u0440\u0435\u0437\u0435\u0440\u0432\u0430", "classic", "reserve", "resonance"]
  ];
  var CHALLENGES = ["stands", "chakra", "curses", "alchemy", "mixed"].flatMap(
    (source) => challengeBoards.map(([name, mode, arena, rule]) => ({
      name: "".concat(name, " \xB7 ").concat(POWER_SETS[source].name),
      config: { mode, arena, rule, source }
    }))
  );
  var experimentSources = ["stands", "chakra", "curses", "alchemy", "mixed", "workshop", "guards", "scouts", "builders", "disruption"];
  var EXPERIMENTS = challengeBoards.flatMap(
    ([name, mode, arena]) => experimentSources.flatMap(
      (source) => ["flank", "capture", "quiet", "vanguard", "pawn"].map((rule) => ({
        name,
        config: { mode, arena, rule, source }
      }))
    )
  ).map((experiment, index) => ({ ...experiment, id: index + 1 }));
  var RECRUIT_KINDS = ["N", "B", "R", "Q"];
  var backRank = "RNBQKBNR";
  var promos = ["Q", "R", "B", "N"];
  var directions = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  var leaps = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  var originalStands = ["world", "crimson", "platinum", "diamond", "hand", "d4c"];
  var timeStand = (id) => id === "world" || id === "crimson";
  var stationaryPowers = /* @__PURE__ */ new Set([
    "tuskAct4", "whitesnake", "softWet", "sharingan", "domainExpansion", "transmutation", "philosopherStone", "killerQueen", "purpleHaze", "bitesTheDust", "goldRequiem", "amaterasu", "cursedSpeech",
    "rasengan",
    "infinity",
    "flameAlchemy",
    "cMoon",
    "arise",
    "shadowOath",
    "moonSeal",
    "diamond",
    "echoes",
    "hierophant",
    "gold",
    "hand",
    "repulsion",
    "domain",
    "reforge",
    "stone",
    "mirror",
    "anchor",
    "relay",
    "silence",
    "evacuate",
    "sentry",
    "latch",
    "greenLattice",
    "prism",
    "gravity"
  ]);
  var hasOwn = (object, key3) => Object.prototype.hasOwnProperty.call(object, key3);
  var opposite = (side) => side === "w" ? "b" : "w";
  var fileOf = (index) => index % 8;
  var rankOf = (index) => index >> 3;
  var shielded = (position, piece) => {
    var _a7, _b, _c;
    return ((_a7 = position.shield) == null ? void 0 : _a7.id) === piece.id || ((_c = (_b = position.shield) == null ? void 0 : _b.ids) == null ? void 0 : _c.includes(piece.id));
  };
  var jammed = (position, piece) => {
    var _a7, _b, _c;
    return ((_a7 = position.jam) == null ? void 0 : _a7.id) === piece.id || ((_c = (_b = position.jam) == null ? void 0 : _b.ids) == null ? void 0 : _c.includes(piece.id));
  };
  var wallAt = (position, square2) => {
    var _a7, _b, _c, _d;
    return (position.techniqueRules>=10 && position.diamond?.stones?.includes(square2)) || ((_b = (_a7 = position.arena) == null ? void 0 : _a7.walls) == null ? void 0 : _b.includes(square2)) || ((_c = position.barrier) == null ? void 0 : _c.solid) && (position.barrier.square === square2 || ((_d = position.barrier.squares) == null ? void 0 : _d.includes(square2)));
  };
  var canLand = (position, square2) => {
    var _a7;
    return !wallAt(position, square2) && (!position.barrier || position.barrier.side === position.turn || position.barrier.square !== square2 && !((_a7 = position.barrier.squares) == null ? void 0 : _a7.includes(square2)));
  };
  var erasedReply = (position) => !!position.erased && position.turn !== position.erased;
  var ownRank = (piece) => piece.side === "w" ? 0 : 7;
  var squareName = (index) => "".concat("abcdefgh"[fileOf(index)]).concat(rankOf(index) + 1);
  var squareIndex = (name) => "abcdefgh".indexOf(name[0]) + (Number(name[1]) - 1) * 8;
  function indexAt(file, rank) {
    return file >= 0 && file < 8 && rank >= 0 && rank < 8 ? file + rank * 8 : -1;
  }
  function newPosition(startingRank = backRank) {
    const board2 = Array(64).fill(null);
    for (const [rank, side, row] of [[0, "w", startingRank], [1, "w", "PPPPPPPP"], [6, "b", "PPPPPPPP"], [7, "b", startingRank]]) {
      for (let file = 0; file < 8; file++) {
        const id = indexAt(file, rank);
        board2[id] = { side, kind: row[file], id };
      }
    }
    return { board: board2, turn: "w", halfmove: 0 };
  }
  function attacked(board2, square2, enemy, position = {}) {
    const x = fileOf(square2), y = rankOf(square2);
    for (const dx of [-1, 1]) {
      const p = board2[indexAt(x + dx, y + (enemy === "w" ? -1 : 1))];
      if ((p == null ? void 0 : p.side) === enemy && p.kind === "P") return true;
    }
    for (const [dx, dy] of leaps) {
      const p = board2[indexAt(x + dx, y + dy)];
      if ((p == null ? void 0 : p.side) === enemy && p.kind === "N" && !diamondKnightBlocked(position,indexAt(x+dx,y+dy),square2)) return true;
    }
    for (const [ray, [dx, dy]] of directions.entries()) {
      for (let step = 1; step <= 7; step++) {
        const to = indexAt(x + dx * step, y + dy * step);
        if (to < 0 || wallAt(position, to)) break;
        const p = board2[to];
        if (!p) continue;
        if (p.side === enemy && (p.kind === "Q" || p.kind === (ray < 4 ? "R" : "B") || p.kind === "K" && step === 1)) return true;
        break;
      }
    }
    return false;
  }
  function checkSquare(position, side) {
    const { board: board2 } = position;
    const king = board2.findIndex((p) => (p == null ? void 0 : p.kind) === "K" && p.side === side);
    if(king<0)return null;
    if(position.techniqueRules>=9 && moonCollision(position,side,king))return king;
    if(attacked(board2,king,opposite(side),position)||position.techniqueRules>=8&&position.spin?.vortices?.some(v=>v.owner!==side&&v.square===king))return king;
    const enemy=opposite(side),q={...position,turn:enemy};
    if(position.techniqueRules>=8&&spinBudget(q,enemy).charges>0&&spinBudget(q,enemy).age<2&&spinCarrier(q,enemy)&&!erasedReply(q)&&board2.some((x,i)=>spinEligible(q,x)&&spinRay(q,i).includes(king)))return king;
    return null;
  }
  function addMove(list, piece, move) {
    if (piece.kind === "P" && rankOf(move.to) === 7 - ownRank(piece)) {
      for (const promotion of promos) list.push({ ...move, promotion });
    } else {
      list.push(move);
    }
  }
  function castle(position, from, side, flank) {
    const { board: board2 } = position;
    const rank = rankOf(from);
    const rookFile = flank === 1 ? 7 : 0;
    const rookFrom = indexAt(rookFile, rank);
    const rook = board2[rookFrom];
    if ((rook == null ? void 0 : rook.side) !== side || rook.kind !== "R" || rook.moved || jammed(position, rook) || attacked(board2, from, opposite(side), position)) return null;
    for (let file = 4 + flank; file !== rookFile; file += flank) {
      if (board2[indexAt(file, rank)] || wallAt(position, indexAt(file, rank))) return null;
    }
    const rookTo = from + flank;
    if (!canLand(position, rookTo) || !canLand(position, from + 2 * flank)) return null;
    const transit = board2.slice();
    transit[rookTo] = transit[from];
    transit[from] = null;
    if (attacked(transit, rookTo, opposite(side), position)) return null;
    return { from, to: from + 2 * flank, rookFrom, rookTo };
  }
  function pseudo(position, from) {
    var _a7, _b;
    const { board: board2, ep } = position;
    const p = board2[from], x = fileOf(from), y = rankOf(from);
    const moves = [];
    function add(to, capture) {
      const target = board2[to];
      if (to < 0 || !canLand(position, to) || erasedReply(position) && (target || capture !== void 0) || target && (target.side === p.side || target.kind === "K" || shielded(position, target))) return;
      addMove(moves, p, capture === void 0 ? { from, to } : { from, to, capture });
    }
    if (p.kind === "P") {
      const dy = p.side === "w" ? 1 : -1;
      const forward = indexAt(x, y + dy);
      if (forward >= 0 && !board2[forward] && !wallAt(position, forward)) {
        add(forward);
        if (!p.moved && y === ownRank(p) + dy && !board2[indexAt(x, y + dy * 2)]) add(indexAt(x, y + dy * 2));
      }
      for (const dx of [-1, 1]) {
        const to = indexAt(x + dx, y + dy);
        if (board2[to]) add(to);
        else if (to === ep) {
          const victim = indexAt(x + dx, y);
          const target = board2[victim];
          if ((target == null ? void 0 : target.kind) === "P" && target.side !== p.side && !shielded(position, target)) add(to, victim);
        }
      }
    } else if (p.kind === "N") {
      for (const [dx, dy] of leaps) {const to=indexAt(x+dx,y+dy);if(to>=0&&!diamondKnightBlocked(position,from,to))add(to);}
    } else if (p.kind === "K") {
      for (const [dx, dy] of directions) add(indexAt(x + dx, y + dy));
      if (!p.moved && x === 4 && y === ownRank(p)) {
        for (const flank of [-1, 1]) {
          const move = castle(position, from, p.side, flank);
          if (move) moves.push(move);
        }
      }
    } else {
      const rays = p.kind === "B" ? directions.slice(4) : p.kind === "R" ? directions.slice(0, 4) : directions;
      for (const [dx, dy] of rays) {
        for (let step = 1; step <= 7; step++) {
          const to = indexAt(x + dx * step, y + dy * step);
          if (to < 0 || wallAt(position, to)) break;
          add(to);
          if (board2[to]) break;
        }
      }
    }
    if (!erasedReply(position)) {
      const pair = (_b = (_a7 = position.arena) == null ? void 0 : _a7.gates) == null ? void 0 : _b.find((link) => link.includes(from));
      if (pair) {
        const to = pair[0] === from ? pair[1] : pair[0];
        if (!board2[to] && canLand(position, to) && !moves.some((move) => move.to === to)) moves.push({ from, to, portal: true });
      }
    }
    return moves;
  }
  function rawApply(position, move) {
    var _a7, _b, _c, _d, _e, _f, _g, _h, _i, _j;
    const { from, to, power } = move;
    const board2 = position.board.slice();
    const source = board2[from], target = board2[to];
    const moved2 = { ...source };
    const next = { board: board2, turn: opposite(position.turn), halfmove: position.halfmove + 1 };
    if (position.arena) next.arena = position.arena;
    if (position.techniqueRules) next.techniqueRules = position.techniqueRules;
    if (position.ger) next.ger = position.ger;
    if (position.heaven) next.heaven = position.heaven;
    if (position.kira) next.kira = position.kira;
    if (position.platinum) next.platinum = position.platinum;
    if (position.crimson) next.crimson = position.crimson;
    if (position.spin) next.spin = position.spin;
    if (position.moon) next.moon = position.moon;
    if (position.diamond) next.diamond = position.diamond;
    if (position.evolution) next.evolution = position.evolution;
    if (position.recruits) next.recruits = position.recruits;
    if (position.nextPieceId) next.nextPieceId = position.nextPieceId;
    if (position.erased === position.turn) next.erased = position.erased;
    for (const key3 of ["shield", "jam", "barrier", "mute"]) {
      const status = position[key3];
      if (!status) continue;
      if (status.ttl !== void 0) {
        if (status.ttl > 1) next[key3] = { ...status, ttl: status.ttl - 1 };
      } else if (status.side === position.turn) next[key3] = status;
    }
    if (position.reserve) next.reserve = position.reserve;
    if (move.recruit) {
      const id = (_a7 = position.nextPieceId) != null ? _a7 : 64;
      const available = position.recruits[position.turn];
      const slot = available.indexOf(move.recruit);
      const reinforcement = { side: position.turn, kind: move.recruit, id, moved: true, spent: true, recruited: true };
      board2[to] = reinforcement;
      next.recruits = { ...position.recruits, [position.turn]: available.filter((_, index) => index !== slot) };
      next.nextPieceId = id + 1;
      next.halfmove = 0;
      return { position: next, moved: reinforcement };
    }
    if (stationaryPowers.has(power)) {
      board2[from] = moved2;
      if(power==="tuskAct4") {
        board2[to]=null; next.halfmove=0;
        if(target.kind==="P")next.reserve={...position.reserve,[target.side]:[...(position.reserve?.[target.side]??[]),target.id]};
        return {position:next,moved:moved2,captured:target};
      }
      if (power === "whitesnake" || power === "domainExpansion") next.mute = {ids:move.jamIds,side:source.side};
      if (power === "sharingan") next.shield = {id:source.id,side:source.side};
      if (power === "philosopherStone") next.shield = {id:target.id,side:source.side,ttl:3};
      if (power === "transmutation") board2[to] = {...target,kind:target.kind==="N"?"B":"N",moved:true};
      if (power === "goldRequiem") board2[to] = {...target,spent:false};
      if (power === "purpleHaze" || power === "cursedSpeech") next.jam = {ids:move.jamIds,side:source.side};
      if (power === "amaterasu") next.jam = {id:target.id,side:source.side,ttl:3};
      if (power === "killerQueen") {
        if(position.techniqueRules>=5 && move.sheer) {
          next.kira=kiraSet(position,source.side,{...kiraBudget(position,source.side),sheerUsed:true,tank:to});
          return {position:next,moved:moved2};
        }
        board2[to]=null;
        next.reserve={...position.reserve,[target.side]:[...(position.reserve?.[target.side]??[]),target.id]};
        next.halfmove=0;
        return {position:next,moved:moved2,captured:target};
      }
      if (power === "infinity") next.shield = position.evolution >= 4 ? { ids: source.kind === "K" ? [target.id] : [target.id, source.id], side: source.side } : { id: target.id, side: source.side };
      if (power === "rasengan" && position.evolution >= 4 && source.kind !== "K") next.shield = { id: source.id, side: source.side };
      if (power === "flameAlchemy") {
        board2[to] = null;
        next.reserve = { ...position.reserve, [target.side]: [...(_c = (_b = position.reserve) == null ? void 0 : _b[target.side]) != null ? _c : [], target.id] };
        next.halfmove = 0;
        return { position: next, moved: moved2, captured: target };
      }
      if (power === "diamond") next.shield = { id: target.id, side: source.side };
      if (power === "domain") next.shield = { ids: move.guardIds, side: source.side };
      if (power === "echoes") next.jam = { id: target.id, side: source.side };
      if (power === "hierophant" || power === "moonSeal") next.barrier = { square: to, side: source.side, solid: true };
      if (power === "stone") next.barrier = { squares: [to, move.wallTo], side: source.side };
      if (power === "anchor") {
        next.shield = { id: source.id, side: source.side, ...position.techniqueRules >= 2 ? { ttl: 3 } : {} };
        if (position.techniqueRules >= 2) next.jam = { id: source.id, side: source.side, ttl: 2 };
      }
      if (power === "prism") next.shield = { ids: move.guardIds, side: source.side };
      if (power === "sentry") next.barrier = { square: to, side: source.side, solid: true, ...position.techniqueRules >= 2 ? { ttl: 3 } : {} };
      if (power === "greenLattice") next.barrier = { squares: [to, move.wallTo], side: source.side, solid: true };
      if (power === "latch") {
        next.jam = { id: target.id, side: source.side };
        if (position.techniqueRules >= 2) board2[to] = { ...target, stand: void 0, spent: true };
      }
      if (power === "gravity") {
        if (position.techniqueRules >= 2) next.mute = { ids: move.jamIds, side: source.side };
        else next.jam = { ids: move.jamIds, side: source.side };
      }
      if (power === "relay") board2[to] = { ...target, stand: "spring" };
      if (power === "silence") board2[to] = { ...target, stand: void 0, spent: true };
      if (power === "shadowOath") {
        board2[to] = { ...target, side: source.side, stand: void 0, moved: true, spent: true, shadow: true };
        next.halfmove = 0;
      }
      if (power === "reforge") {
        board2[to] = { ...target, kind: "N", moved: true };
        next.halfmove = 0;
      }
      if (power === "mirror") {
        moved2.stand = target.stand;
        board2[to] = { ...target, stand: void 0, spent: true };
      }
      if (power === "gold" || power === "arise") {
        const pawns = position.reserve[source.side];
        board2[to] = { side: source.side, kind: "P", id: pawns[0], moved: true, spent: true };
        if (power === "arise") board2[to].shadow = true;
        next.reserve = { ...position.reserve, [source.side]: pawns.slice(1) };
        next.halfmove = 0;
      }
      if (move.pullTo !== void 0) {
        board2[to] = null;
        board2[move.pullTo] = { ...target, moved: true };
        if (target.kind === "P") next.halfmove = 0;
      }
    } else if (power === "d4c" || power === "shadowSwap" || power === "kawarimi" || power === "boogieWoogie") {
      moved2.moved = true;
      board2[from] = { ...target, moved: true };
      board2[to] = moved2;
      if (source.kind === "P" || target.kind === "P") next.halfmove = 0;
    } else {
      const captured = board2[(_d = move.capture) != null ? _d : to];
      board2[from] = null;
      if (move.capture !== void 0) board2[move.capture] = null;
      moved2.kind = (_e = move.promotion) != null ? _e : moved2.kind;
      moved2.moved = true;
      board2[to] = moved2;
      if (power === "deconstruction") {
        if(next.barrier?.squares) { const squares=next.barrier.squares.filter(s=>s!==to); if(squares.length) next.barrier={...next.barrier,squares}; else delete next.barrier; }
        else if(next.barrier?.square===to) delete next.barrier;
      }
      if (power === "kageBunshin") next.barrier = {square:from,side:source.side,solid:true};
      if (power === "blackFlash") next.shield = {id:moved2.id,side:source.side};
      if (power === "smoke" || power === "retreat" || power === "stormVault") next.shield = { id: moved2.id, side: source.side };
      if (power === "trail" || power === "corridor") next.barrier = { square: move.wallTo, side: source.side, solid: true };
      if (move.rookFrom !== void 0) {
        board2[move.rookTo] = { ...board2[move.rookFrom], moved: true };
        board2[move.rookFrom] = null;
      }
      if (captured || source.kind === "P") next.halfmove = 0;
      if ((captured == null ? void 0 : captured.kind) === "P") {
        next.reserve = { ...position.reserve, [captured.side]: [...(_g = (_f = position.reserve) == null ? void 0 : _f[captured.side]) != null ? _g : [], captured.id] };
      }
      if (((_h = position.arena) == null ? void 0 : _h.id) === "reserve" && captured && !captured.recruited && RECRUIT_KINDS.includes(captured.kind)) {
        next.recruits = { ...position.recruits, [source.side]: [...(_j = (_i = position.recruits) == null ? void 0 : _i[source.side]) != null ? _j : [], captured.kind] };
      }
      if (!move.portal && (!power || timeStand(power)) && !captured && source.kind === "P" && Math.abs(from - to) === 16) next.ep = (from + to) / 2;
      return { position: next, moved: moved2, captured };
    }
    return { position: next, moved: moved2 };
  }
  // Rules 8: public vortex state; budgets belong to a side, not a piece.
  function spinBudget(p,side){return p.spin?.[side]??{charges:2,age:2};}
  function spinCarrier(p,side){return p.board.some(x=>x?.side===side&&x.stand==="tuskAct4"&&!jammed(p,x)&&!p.mute?.ids?.includes(x.id));}
  function spinRay(p,from){
    const source=p.board[from],out=[];if(!source)return out;
    for(const [dx,dy] of directions){let pawn=-1,hit=-1;
      for(let d=1;d<=7;d++){const to=indexAt(fileOf(from)+dx*d,rankOf(from)+dy*d);if(to<0)break;
        const x=p.board[to];if(!x)continue;
        if(x.kind==="P"){if(x.side!==source.side&&pawn<0)pawn=to;continue;}
        if(x.side!==source.side)hit=to;break;
      }if(hit>=0)out.push(hit);else if(pawn>=0)out.push(pawn);
    }return out;
  }
  function spinEligible(p,x){return x?.side===p.turn&&["P","N"].includes(x.kind)&&(!x.stand||x.stand==="tuskAct4")&&!jammed(p,x)&&!p.mute?.ids?.includes(x.id);}
  function spinShots(p,onlyFrom,follow=false){
    if(!(p.techniqueRules>=8)||!spinCarrier(p,p.turn)||spinBudget(p,p.turn).charges<1||spinBudget(p,p.turn).age>=2||erasedReply(p))return [];
    const out=[];for(const [from,x] of p.board.entries())if((onlyFrom==null||onlyFrom===from)&&spinEligible(p,x))for(const to of spinRay(p,from)){
      if(p.board[to].kind==="K")continue;
      const m={from,to,power:"tuskAct4",spinFollow:follow};if(checkSquare(apply(p,m).position,p.turn)===null)out.push(m);
    }return out;
  }
  function spinPath(from,to){const dx=fileOf(to)-fileOf(from),dy=rankOf(to)-rankOf(from);if(dx&&dy&&Math.abs(dx)!==Math.abs(dy))return [to];const n=Math.max(Math.abs(dx),Math.abs(dy));return Array.from({length:n},(_,i)=>indexAt(fileOf(from)+Math.sign(dx)*(i+1),rankOf(from)+Math.sign(dy)*(i+1)));}
  function moonBudget(p,side){return p.moon?.[side]??{tilts:3,invert:1};}
  function moonCarrier(p,side){return p.techniqueRules>=9&&p.board.some(x=>x?.side===side&&x.stand==="cMoon"&&!jammed(p,x)&&!p.mute?.ids?.includes(x.id));}
  function moonCollision(p,side,king){
    const t=p.moon?.threat;if(!t||t.side!==side||p.board[king]?.id!==t.king)return false;
    const at=indexAt(fileOf(king)-t.dx,rankOf(king)-t.dy),a=p.board[at];
    return a?.side===opposite(side)&&a.id===t.attacker;
  }
  function moonRepel(p,r,move){
    const x=p.board[move.from],side=p.turn,enemy=opposite(side);
    if(!moonCarrier(p,enemy)||!x||["K","N"].includes(x.kind)||move.power||move.recruit||move.portal)return r;
    const king=r.position.board.findIndex(z=>z?.side===enemy&&z.kind==="K");
    if(king<0||Math.abs(fileOf(king)-fileOf(move.to))+Math.abs(rankOf(king)-rankOf(move.to))!==1)return r;
    const q=r.position,board=p.board.slice();
    const back=indexAt(fileOf(move.to)-Math.sign(fileOf(move.to)-fileOf(move.from)),rankOf(move.to)-Math.sign(rankOf(move.to)-rankOf(move.from)));
    const landing=back>=0&&back!==move.from&&!board[back]&&canLand(p,back)?back:move.from;
    board[move.from]=null;board[landing]={...x,...(landing!==move.from?{moved:true}:{})};
    // Restore the attempted capture; retreat one square along the arrival vector.
    q.board=board;q.halfmove=x.kind==="P"&&landing!==move.from?0:p.halfmove+1;delete q.ep;
    for(const k of ["reserve","recruits","nextPieceId"]){if(p[k]!==undefined)q[k]=p[k];else delete q[k];}
    r.moved=board[landing];r.captured=undefined;r.moonBounce=true;return r;
  }
  const moonDirections={left:[-1,0],right:[1,0],up:[0,1],down:[0,-1]};
  const moonTargets={left:24,right:31,up:59,down:3,invert:27,skip:28};
  function moonTilt(p,side,direction){
    const d=moonDirections[direction];if(!d||moonBudget(p,side).tilts<1||!moonCarrier(p,side))return null;
    const [dx,dy]=d,board=Array(64).fill(null),changed=[];
    for(let lane=0;lane<8;lane++){
      const cells=Array.from({length:8},(_,n)=>dx?indexAt(dx>0?7-n:n,lane):indexAt(lane,dy>0?7-n:n));
      let dest=0;
      for(let i=0;i<8;i++){
        const at=cells[i],x=p.board[at];
        if(wallAt(p,at)){if(x)board[at]={...x};dest=i+1;continue;}
        if(!x)continue;
        const to=cells[dest++];let kind=x.kind;
        if(kind==="P"&&rankOf(to)===7-ownRank(x))kind="Q";
        board[to]=at===to&&kind===x.kind?{...x}:{...x,kind,moved:true};
        if(at!==to)changed.push({id:x.id,from:at,to});
      }
    }
    if(!changed.length)return null;
    const q={...p,board,turn:opposite(side),halfmove:0,moon:{...p.moon,[side]:{...moonBudget(p,side),tilts:moonBudget(p,side).tilts-1},threat:null}};delete q.ep;
    const king=board.findIndex(x=>x?.side===opposite(side)&&x.kind==="K");
    const at=indexAt(fileOf(king)-dx,rankOf(king)-dy),attacker=board[at];
    if(attacker?.side===side&&changed.some(m=>m.id===attacker.id))q.moon.threat={side:opposite(side),king:board[king].id,attacker:attacker.id,dx,dy};
    if(checkSquare(q,side)!==null)return null;
    return {position:q,changed};
  }
  function moonInvert(p,side,phase){
    const {victim,source,origin,landing}=phase;
    if(!victim||!source||moonBudget(p,side).invert<1||!moonCarrier(p,side)||p.board[origin]||p.board[landing]?.id!==source.id||victim.kind==="K")return null;
    const board=p.board.slice(),kind=({Q:"R",R:"B",B:"P",N:"P",P:"P"})[victim.kind];
    if(!kind||kind==="P"&&(rankOf(landing)===0||rankOf(landing)===7))return null;
    board[origin]={...board[landing],moved:true};board[landing]={id:victim.id,side,kind,moved:true,spent:true};
    const q={...p,board,turn:opposite(side),halfmove:0,moon:{...p.moon,[side]:{...moonBudget(p,side),invert:0}}};delete q.ep;
    if(victim.kind==="P"&&q.reserve)q.reserve={...q.reserve,[victim.side]:(q.reserve[victim.side]??[]).filter(id=>id!==victim.id)};
    if(checkSquare(q,side)!==null)return null;
    return {position:q,changed:[{id:source.id,from:landing,to:origin}],converted:{square:landing,from:victim.kind,to:kind}};
  }
  function moonOptions(m){
    const p=m.position,phase=m.extra,side=p.turn;if(phase?.stand!=="cMoon")return [];
    const out=[];for(const dir of Object.keys(moonDirections))if(moonTilt(p,side,dir))out.push(dir);
    if(moonInvert(p,side,phase))out.push("invert");out.push("skip");
    return out.map(dir=>({from:phase.from,to:moonTargets[dir],power:"cMoon",moonChoice:dir}));
  }
  function moonStarts(p,normal){
    if(!moonCarrier(p,p.turn)||erasedReply(p))return [];
    return normal.filter(m=>{const x=p.board[m.from];if(!x||!(x.kind==="K"||x.stand==="cMoon"||!x.stand)||m.portal)return false;
      const r=apply(p,m);return !r.moonBounce&&(moonBudget(p,p.turn).tilts>0||moonBudget(p,p.turn).invert>0&&r.captured&&m.capture===undefined&&m.promotion===undefined);
    }).map(m=>({...m,power:"cMoon",moonStart:true}));
  }
  // Rules 10: restoration, permanent stone and a bounded rage cycle.
  function diamondBudget(p,side){return p.diamond?.[side]??{restores:3,stone:1,rage:"ready"};}
  function diamondCarrier(p,side){return p.techniqueRules>=10&&p.board.some(x=>x?.side===side&&x.stand==="diamond"&&!jammed(p,x)&&!p.mute?.ids?.includes(x.id));}
  function diamondSet(p,side,change){return {...p.diamond,[side]:{...diamondBudget(p,side),...change}};}
  function diamondKnightBlocked(p,from,to){
    if(!(p.techniqueRules>=10)||!p.diamond?.stones?.length)return false;
    const x=fileOf(from),y=rankOf(from),u=fileOf(to),v=rankOf(to);
    if(Math.abs(x-u)*Math.abs(y-v)!==2)return false;
    // A stone in the knight's 2×3 travel footprint blocks the leap.
    return p.diamond.stones.some(i=>i!==from&&i!==to&&fileOf(i)>=Math.min(x,u)&&fileOf(i)<=Math.max(x,u)&&rankOf(i)>=Math.min(y,v)&&rankOf(i)<=Math.max(y,v));
  }
  function diamondTrack(p,r,move){
    if(!(p.techniqueRules>=10))return r;
    const q=r.position, records={...p.diamond?.records},old=new Map(p.board.flatMap((x,i)=>x?[[x.id,i]]:[]));
    for(const [i,x] of q.board.entries())if(x&&old.has(x.id)&&old.get(x.id)!==i)records[x.id]=old.get(x.id);
    const source=p.board[move.from],victim=r.captured;
    const last=!move.power&&!move.portal&&!move.recruit&&move.capture===undefined&&move.promotion===undefined&&!r.moonBounce&&!r.spinLosses?.length&&source&&victim&&q.board[move.to]?.id===source.id?{from:move.from,to:move.to,attacker:source.id,victim:{...victim}}:null;
    q.diamond={...q.diamond,records,last};return r;
  }
  function diamondRestore(p,move){
    const side=p.turn,source=p.board[move.from],budget=diamondBudget(p,side);
    if(!source||source.side!==side||source.stand!=="diamond"||!diamondCarrier(p,side)||!budget.restores)return null;
    const board=p.board.slice(),target=board[move.to];let victim;
    if(move.diamondKind==="revive"){
      const a=p.diamond?.last;
      if(!a||a.victim.side!==side||a.to!==move.to||target?.id!==a.attacker||target.kind==="K"||board[a.from]||wallAt(p,a.from)||board.some(x=>x?.id===a.victim.id)||wallAt(p,a.to))return null;
      board[a.from]={...target,moved:true};board[a.to]={...a.victim,moved:true};victim=a.victim;
    }else{
      const prev=p.diamond?.records?.[target?.id];
      if(!target||target.kind==="K"||!Number.isInteger(prev)||board[prev]||wallAt(p,prev)||!pawnCanLand(target,prev))return null;
      board[prev]={...target,moved:true};board[move.to]=null;
    }
    const q={...p,board,turn:opposite(side),halfmove:victim?0:p.halfmove+1,diamond:diamondSet(p,side,{restores:budget.restores-1})};delete q.ep;delete q.gerDenied;
    for(const key of ["shield","jam","barrier","mute"]){const x=p[key];if(x?.ttl>1)q[key]={...x,ttl:x.ttl-1};else if(x&&x.ttl===undefined&&x.side===side)q[key]=x;else delete q[key];}
    if(victim?.kind==="P"&&q.reserve?.[side])q.reserve={...q.reserve,[side]:q.reserve[side].filter(id=>id!==victim.id)};
    if(checkSquare(q,side)!==null)return null;
    return diamondTrack(p,{position:q,moved:{...source},diamondRestored:victim},move);
  }
  function diamondStone(p,move){
    const side=p.turn,source=p.board[move.from],victim=p.board[move.to];
    if(!diamondCarrier(p,side)||!diamondBudget(p,side).stone||!source||!victim||victim.side===side||victim.kind==="K"||move.capture!==undefined||move.promotion||move.portal)return null;
    const r=spinApply(p,{...move,power:undefined});if(r.moonBounce||r.spinLosses?.length||r.position.board[move.to]?.id!==source.id||r.captured?.id!==victim.id)return null;
    const q=r.position;q.board[move.from]={...r.moved,moved:true};q.board[move.to]=null;
    q.diamond={...diamondSet(q,side,{stone:0}),stones:[...(p.diamond?.stones??[]),move.to].sort((a,b)=>a-b)};
    if(victim.kind==="P"&&q.reserve?.[victim.side])q.reserve={...q.reserve,[victim.side]:q.reserve[victim.side].filter(id=>id!==victim.id)};
    if(checkSquare(q,side)!==null)return null;
    return diamondTrack(p,r,move);
  }
  function diamondMoves(p,normal){
    if(!diamondCarrier(p,p.turn)||erasedReply(p))return [];
    const out=[],budget=diamondBudget(p,p.turn);
    if(budget.restores)for(const [from,x] of p.board.entries())if(x?.side===p.turn&&x.stand==="diamond"&&!jammed(p,x)&&!p.mute?.ids?.includes(x.id)){
      for(const [to,y] of p.board.entries())if(y){const revive={from,to,power:"diamond",diamondKind:"revive"},restore={from,to,power:"diamond",diamondKind:"restore"};if(diamondRestore(p,revive))out.push(revive);else if(diamondRestore(p,restore))out.push(restore);}
    }
    if(budget.stone)for(const m of normal){if(p.board[m.from]?.stand&&p.board[m.from].stand!=="diamond")continue;const a={...m,power:"diamond",diamondKind:"stone"};if(diamondStone(p,a))out.push(a);}
    return out;
  }
  function apply(p,move){
    if(move.diamondKind)return (move.diamondKind==="stone"?diamondStone(p,move):diamondRestore(p,move));
    const r=spinApply(p,move),t=r.position.moon?.threat;
    if(t){const king=r.position.board.findIndex(x=>x?.side===t.side&&x.kind==="K");if(!moonCollision(r.position,t.side,king))r.position.moon={...r.position.moon,threat:null};}
    return diamondTrack(p,r,move);
  }
  function spinApply(p,move){
    const shot=move.power==="tuskAct4"&&!move.spinCharge;
    const ordinary=move.spinCharge||move.moonStart?{...move,power:undefined}:move;
    const r=moonRepel(p,rawApply(p,ordinary),ordinary);
    if(!(p.techniqueRules>=8))return r;

    const q=r.position,side=p.turn,old=spinBudget(p,side),src=p.board[move.from];
    const horse=src?.kind==="N"&&!stationaryPowers.has(move.spinCharge?undefined:move.power)&&Math.abs(fileOf(move.to)-fileOf(move.from))*Math.abs(rankOf(move.to)-rankOf(move.from))===2;
    // Track horse movement even before awakening via the match-level tracker below.
    q.spin={...p.spin,[side]:{charges:old.charges-(shot?1:0),age:horse?0:move.spinFollow?old.age:Math.min(2,old.age+1)},vortices:[...(p.spin?.vortices??[])]};
    if(shot&&!q.spin.vortices.some(v=>v.owner===side&&v.square===move.to))q.spin.vortices.push({owner:side,square:move.to});
    const vortices=q.spin.vortices.filter(v=>v.owner!==side),losses=[];
    if(!vortices.length)return r;
    const remove=(at)=>{const x=q.board[at];if(!x||x.kind==="K"||x.side!==side)return;losses.push({square:at,id:x.id,kind:x.kind});q.board[at]=null;q.halfmove=0;if(q.ep!=null&&x.id===src?.id)delete q.ep;};
    const movedAt=src?q.board.findIndex(x=>x?.id===src.id&&x.side===side):move.to;
    if(movedAt>=0&&movedAt!==move.from){const path=move.portal?[movedAt]:spinPath(move.from??movedAt,movedAt);if(vortices.some(v=>path.includes(v.square))){
      remove(movedAt);
      if(!move.power||move.spinCharge){
        if(r.captured){q.board[move.capture??move.to]=r.captured;r.captured=undefined;q.reserve=p.reserve;q.recruits=p.recruits;}
        delete q.ep;
      }
    }}
    // Adjacent pieces are pulled one square, into the free vortex. Kings never disappear.
    for(const v of vortices){if(move.spinCharge||q.board[v.square])continue;for(const [dx,dy] of directions){const at=indexAt(fileOf(v.square)+dx,rankOf(v.square)+dy);if(at>=0)remove(at);}}
    if(losses.length){r.spinLosses=losses;const pawns=losses.filter(x=>x.kind==="P").map(x=>x.id);if(pawns.length)q.reserve={...q.reserve,[side]:[...(q.reserve?.[side]??[]),...pawns]};}
    return r;
  }
  function legal(position, onlyFrom) {
    const moves = [];
    const start2 = onlyFrom != null ? onlyFrom : 0, end2 = onlyFrom != null ? onlyFrom : 63;
    for (let from = start2; from <= end2; from++) {
      const piece = position.board[from];
      if ((piece == null ? void 0 : piece.side) !== position.turn || jammed(position, piece)) continue;
      for (const move of pseudo(position, from)) {
        if(piece.kind==="K"&&position.techniqueRules>=8&&position.spin?.vortices?.some(v=>v.owner!==piece.side&&spinPath(from,move.to).includes(v.square)))continue;
        const after = apply(position, move).position;
        if (checkSquare(after, position.turn) === null) moves.push(move);
      }
    }
    return moves;
  }
  var pawnCanLand = (piece, sq) => piece.kind !== "P" || rankOf(sq) > 0 && rankOf(sq) < 7;
  function workshopMoves(position, from, piece, normal) {
    var _a7, _b;
    const { board: board2 } = position;
    const power = piece.stand;
    const x = fileOf(from), y = rankOf(from);
    const at = (dx, dy) => indexAt(x + dx, y + dy);
    const open = (to) => to >= 0 && !board2[to] && canLand(position, to);
    const friendly = (p) => (p == null ? void 0 : p.side) === piece.side;
    const enemy = (p) => p && !friendly(p) && p.kind !== "K";
    const moves = [];
    const add = (to, extras) => moves.push({ from, to, power, ...extras });
    if (power === "shadowOath") {
      for (const [dx, dy] of directions.slice(0, 4)) {
        const to = at(dx, dy), target = board2[to];
        if ((target == null ? void 0 : target.kind) === "P" && enemy(target) && !shielded(position, target) && !attacked(board2, to, target.side, position)) add(to);
      }
      return moves;
    }
    if (power === "arise") {
      if (!((_b = (_a7 = position.reserve) == null ? void 0 : _a7[piece.side]) == null ? void 0 : _b.length)) return moves;
      for (const [dx, dy] of leaps) {
        const to = at(dx, dy);
        if (open(to) && rankOf(to) > 0 && rankOf(to) < 7) add(to);
      }
      return moves;
    }
    if (power === "anchor" && piece.kind !== "K") add(from);
    if (power === "moonSeal" || power === "stormVault" && piece.kind !== "K") {
      for (const [dx, dy] of leaps) {
        const to = at(dx, dy);
        if (open(to) && (power === "moonSeal" || pawnCanLand(piece, to))) add(to);
      }
      return moves;
    }
    if (power === "trail") {
      for (const move of normal) {
        if (move.from === from && !board2[move.to] && move.capture === void 0 && !move.portal && move.rookFrom === void 0 && (position.techniqueRules < 2 || !position.techniqueRules || Math.max(Math.abs(fileOf(move.to) - fileOf(from)), Math.abs(rankOf(move.to) - rankOf(from))) === 1)) {
          add(move.to, { ...move, power, wallTo: from });
        }
      }
    }
    if (power === "retreat" && piece.kind !== "K") {
      const back = piece.side === "w" ? -1 : 1;
      const to = at(0, back * 2);
      if (open(at(0, back)) && open(to) && pawnCanLand(piece, to)) add(to);
    }
    const offsets = power === "falcon" ? leaps : ["silence", "corridor"].includes(power) ? directions.slice(4) : directions;
    const held = [];
    for (const [dx, dy] of offsets) {
      const near = at(dx, dy), far = at(2 * dx, 2 * dy);
      const adjacent = board2[near];
      if (power === "spring" && !(dx && dy) && friendly(adjacent) && open(far) && pawnCanLand(piece, far)) add(far);
      if (power === "evacuate" && friendly(adjacent) && adjacent.kind !== "K" && open(far) && pawnCanLand(adjacent, far)) add(near, { pullTo: far });
      if (power === "relay" && friendly(adjacent) && adjacent.kind !== "K" && !adjacent.stand && !adjacent.spent) add(near);
      if (power === "silence" && enemy(board2[far]) && board2[far].stand) add(far);
      if (power === "falcon" && enemy(adjacent) && adjacent.kind === "P" && !shielded(position, adjacent) && canLand(position, near)) {
        addMove(moves, piece, { from, to: near, power });
      }
      if (power === "corridor" && open(near) && open(far) && pawnCanLand(piece, far)) add(far, { wallTo: near });
      if (power === "greenLattice" && !(dx && dy) && open(near) && open(far)) add(near, { wallTo: far });
      if (power === "prism" && friendly(adjacent) && adjacent.kind !== "K" && (!position.techniqueRules || dx && dy)) {
        add(near, { guardIds: piece.kind === "K" ? [adjacent.id] : [piece.id, adjacent.id] });
      }
      if (power === "gravity" && enemy(adjacent) && (position.techniqueRules < 2 || !position.techniqueRules || adjacent.stand)) held.push(adjacent.id);
      if ((power === "sentry" || power === "latch") && !(dx && dy) && open(near) && open(far)) {
        const end2 = at(3 * dx, 3 * dy);
        if (power === "sentry") {
          add(far);
          if (open(end2)) add(end2);
        } else if (enemy(board2[end2]) && (position.techniqueRules < 2 || !position.techniqueRules || board2[end2].stand)) add(end2);
      }
    }
    if (held.length) add(from, { jamIds: held });
    return moves;
  }
  function eraMoves(position, from, piece, normal) {
    const board = position.board, power = piece.stand, moves = [];
    const at = (dx,dy) => indexAt(fileOf(from)+dx,rankOf(from)+dy);
    const open = to => to >= 0 && !board[to] && canLand(position,to);
    const ally = p => p && p.side === piece.side && p.kind !== "K";
    const enemy = p => p && p.side !== piece.side && p.kind !== "K" && !shielded(position,p);
    const add = (to, extra={}) => moves.push({from,to,power,...extra});
    if(position.techniqueRules>=5 && power==="bitesTheDust") return [];
    if(position.techniqueRules>=5 && power==="killerQueen") {
      if(kiraBudget(position,piece.side).sheerUsed || checkSquare(position,piece.side)!==null) return [];
      for(let to=0;to<64;to++) if(open(to) && to!==kiraBudget(position,opposite(piece.side)).tank) add(to,{sheer:true});
      return moves;
    }
    if (power === "madeInHeaven" && !(position.techniqueRules >= 4) && piece.kind !== "K") {
      const dy = piece.side === "w" ? 1 : -1;
      if (open(at(0,dy)) && open(at(0,2*dy)) && open(at(0,3*dy)) && pawnCanLand(piece,at(0,3*dy))) add(at(0,3*dy));
    }
    if (power === "sharingan" && piece.kind !== "K" && !shielded(position,piece) && attacked(board,from,opposite(piece.side),position)) add(from);
    if (power === "blackFlash" && piece.kind !== "K") for (const move of normal) {
      if(move.from===from && board[move.to]?.kind === "P" && enemy(board[move.to]) && !move.portal) add(move.to,{...move,power});
    }
    const mute=[], held=[];
    for (const [dx,dy] of directions) {
      const near=at(dx,dy), far=at(dx*2,dy*2), target=board[near];
      if (ally(target) && power === "bitesTheDust" && Number.isInteger(target.id) && target.id>=0 && target.id<64 && open(target.id) && pawnCanLand(target,target.id)) add(near,{pullTo:target.id});
      if (ally(target) && power === "goldRequiem" && !(position.techniqueRules >= 3) && target.kind==="P" && target.spent && !target.stand) add(near);
      if (dx && dy) {
        const end=at(3*dx,3*dy);
        if(power==="kamui" && piece.kind!=="K" && open(end) && pawnCanLand(piece,end) && (target || board[far]) && !wallAt(position,near) && !wallAt(position,far)) add(end);
        if(power==="purpleHaze" && enemy(target) && target.kind==="P") held.push(target.id);
        if(power==="amaterasu" && open(near) && enemy(board[far]) && board[far].kind==="P") add(far,{jamIds:[board[far].id]});
        if(power==="cleave" && !["K","P"].includes(piece.kind) && enemy(target) && ["B","N"].includes(target.kind) && canLand(position,near) && !attacked(board,near,target.side,position) && !normal.some(m=>m.from===from&&m.to===near)) add(near);
        if(power==="softWet" && enemy(target)) {
          const to=[indexAt(fileOf(near)+1,rankOf(near)),indexAt(fileOf(near)-1,rankOf(near))].find(s=>open(s)&&pawnCanLand(target,s));
          if(to!==undefined) add(near,{pullTo:to});
        }
        if(power==="kageBunshin" && piece.kind!=="K" && open(near) && pawnCanLand(piece,near)) add(near,{wallTo:from});
        if(power==="philosopherStone" && open(near) && ally(board[far]) && board[far].kind==="P" && !shielded(position,board[far])) add(far);
        continue;
      }
      if(power==="killerQueen" && enemy(target) && target.kind==="P" && !attacked(board,near,target.side,position)) add(near);
      if(power==="cursedSpeech" && open(near) && enemy(board[far]) && board[far].kind==="N") add(far,{jamIds:[board[far].id]});
      if(power==="whitesnake" && enemy(target) && target.stand) add(near,{jamIds:[target.id]});
      if(power==="domainExpansion" && enemy(target) && target.stand) mute.push(target.id);
      if(power==="kawarimi" && piece.kind!=="K" && open(near) && ally(board[far]) && board[far].kind==="P" && pawnCanLand(piece,far) && pawnCanLand(board[far],from)) add(far);
      if(power==="boogieWoogie" && piece.kind!=="K" && enemy(target) && target.kind==="P" && pawnCanLand(piece,near) && pawnCanLand(target,from)) add(near);
      if(power==="transmutation" && ally(target) && ["N","B"].includes(target.kind)) add(near);
      if(power==="deconstruction" && piece.kind!=="K" && near>=0 && !board[near] && pawnCanLand(piece,near) && !position.arena?.walls?.includes(near) && position.barrier && position.barrier.side!==piece.side && (position.barrier.square===near || position.barrier.squares?.includes(near))) add(near);
    }
    if(mute.length) add(from,{jamIds:mute});
    if(held.length) add(from,{jamIds:held});
    return moves.filter(move=>checkSquare(apply(position,move).position,position.turn)===null);
  }
  function specialMoves(position, normal) {
    var _a7, _b, _c, _d;
    if (erasedReply(position)) return [];
    const moves = spinShots(position);
    if(position.techniqueRules>=10)moves.push(...diamondMoves(position,normal));
    moves.push(...normal.flatMap((move) => {
      var _a8;
      const power = position.board[move.from].stand;
      return timeStand(power) && !(power === "crimson" && position.techniqueRules >= 7) && !((_a8 = position.mute) == null ? void 0 : _a8.ids.includes(position.board[move.from].id)) && !move.portal ? [{ ...move, power }] : [];
    }));
    for (const [from, piece] of position.board.entries()) {
      if ((piece == null ? void 0 : piece.side) !== position.turn || !piece.stand || ((_a7 = position.mute) == null ? void 0 : _a7.ids.includes(piece.id)) || timeStand(piece.stand) || jammed(position, piece)) continue;
      const power = piece.stand;
      if (power === "tuskAct4" || power === "cMoon" && position.techniqueRules>=9 || power === "diamond" && position.techniqueRules>=10) continue;
      if (power === "platinum" && position.techniqueRules >= 6) continue;
      if (eraPowers.includes(power)) { moves.push(...eraMoves(position,from,piece,normal)); continue; }
      if (workshopPowers.includes(power) || ["stormVault", "moonSeal", "arise", "shadowOath"].includes(power)) {
        moves.push(...workshopMoves(position, from, piece, normal).filter((move) => checkSquare(apply(position, move).position, position.turn) === null));
        continue;
      }
      if (awakeningPowers.includes(power)) {
        const stage2 = (_b = position.evolution) != null ? _b : 1;
        for (const [dx, dy] of directions) {
          const diagonal = !!(dx && dy);
          if (power === "flameAlchemy" && !diagonal && stage2 < 4) continue;
          if (power === "cMoon" && !diagonal && stage2 < 2) continue;
          if (power === "rasengan" && diagonal && stage2 < 2) continue;
          if (["chidori", "infinity"].includes(power) && diagonal) continue;
          const distances = power === "chidori" ? stage2 === 1 ? [3] : stage2 === 2 ? [1, 2, 3] : [1, 2, 3, 4] : power === "flameAlchemy" ? stage2 === 1 ? [3] : stage2 === 2 ? [2, 3] : [1, 2, 3] : power === "infinity" ? stage2 === 1 ? [2] : stage2 === 2 ? [1, 2] : [1, 2, 3] : stage2 >= 3 ? [1, 2] : [1];
          for (const distance2 of distances) {
            const to = indexAt(fileOf(from) + dx * distance2, rankOf(from) + dy * distance2);
            const target = position.board[to];
            if (!target || target.kind === "K") continue;
            let clear = true;
            for (let step = 1; step < distance2; step++) {
              const cell = indexAt(fileOf(from) + dx * step, rankOf(from) + dy * step);
              if (position.board[cell] || wallAt(position, cell)) clear = false;
            }
            if (!clear) continue;
            const ally = target.side === piece.side;
            if (power === "infinity" ? !ally : ally || shielded(position, target)) continue;
            const move = { from, to, power };
            if (power === "chidori" || power === "flameAlchemy") {
              const kinds2 = power === "chidori" && stage2 >= 4 ? ["P", "N", "B"] : ["P"];
              if (!kinds2.includes(target.kind)) continue;
            }
            if (power === "rasengan" || power === "cMoon") {
              const push = distance2 + (power === "rasengan" || power === "cMoon" && stage2 >= 4 ? 2 : 1);
              const destination = indexAt(fileOf(from) + dx * push, rankOf(from) + dy * push);
              if (destination < 0 || position.board[destination] || !canLand(position, destination) || !pawnCanLand(target, destination)) continue;
              if (power === "rasengan" || power === "cMoon" && stage2 >= 4) {
                const middle = indexAt(fileOf(from) + dx * (distance2 + 1), rankOf(from) + dy * (distance2 + 1));
                if (position.board[middle] || wallAt(position, middle)) continue;
              }
              move.pullTo = destination;
            }
            if (checkSquare(apply(position, move).position, position.turn) === null) {
              if (power === "chidori") addMove(moves, piece, move);
              else moves.push(move);
            }
          }
        }
        continue;
      }
      if (power === "recall") {
        const to = piece.id;
        if (to < 64 && !position.board[to] && canLand(position, to)) {
          const move = { from, to, power };
          if (checkSquare(apply(position, move).position, position.turn) === null) moves.push(move);
        }
        continue;
      }
      const adjacent = ["diamond", "d4c", "echoes", "gold", "hierophant", "smoke", "repulsion", "domain", "reforge", "stone", "mirror"].includes(power);
      const distance = adjacent ? 1 : 2;
      const candidates = [];
      const guardIds = [];
      const steps = power === "zipper" || power === "smoke" && position.techniqueRules ? directions.slice(4) : adjacent && power !== "stone" ? directions : directions.slice(0, 4);
      for (const [dx, dy] of steps) {
        const x = fileOf(from), y = rankOf(from);
        const to = indexAt(x + dx * distance, y + dy * distance);
        const target = position.board[to];
        const move = { from, to, power };
        if (to < 0) continue;
        if (!target) {
          const jumps = power === "zipper" || power === "shadow" || power === "smoke" && piece.kind !== "K";
          if (jumps && canLand(position, to) && (piece.kind !== "P" || rankOf(to) !== ownRank(piece))) addMove(candidates, piece, move);
          if (power === "hierophant" && canLand(position, to)) candidates.push(move);
          if (power === "gold" && canLand(position, to) && rankOf(to) > 0 && rankOf(to) < 7 && ((_d = (_c = position.reserve) == null ? void 0 : _c[piece.side]) == null ? void 0 : _d.length)) candidates.push(move);
          if (power === "stone") {
            const wallTo = indexAt(x + dx * 2, y + dy * 2);
            if (wallTo >= 0 && !position.board[wallTo] && canLand(position, to) && canLand(position, wallTo)) candidates.push({ ...move, wallTo });
          }
          continue;
        }
        const ally = target.side === piece.side;
        if (power === "diamond" && ally && target.kind !== "K") candidates.push(move);
        if (power === "domain" && ally && target.kind !== "K" && (position.techniqueRules < 2 || !position.techniqueRules || !(dx && dy))) guardIds.push(target.id);
        if (power === "reforge" && ally && target.kind === "P") candidates.push(move);
        const swaps = power === "d4c" || power === "shadowSwap" && target.kind !== "K";
        if (swaps && ally && pawnCanLand(piece, to) && pawnCanLand(target, from)) candidates.push(move);
        if (power === "mirror" && !ally && target.stand && target.stand !== "mirror") candidates.push(move);
        if (ally || target.kind === "K") continue;
        if (power === "echoes") candidates.push(move);
        if (power === "platinum" && !shielded(position, target) && (piece.kind !== "P" || rankOf(to) !== ownRank(piece))) addMove(candidates, piece, move);
        if (power === "hand" || power === "repulsion") {
          const offset = power === "hand" ? 1 : 2;
          const pullTo = indexAt(x + dx * offset, y + dy * offset);
          if (pullTo >= 0 && !position.board[pullTo] && canLand(position, pullTo) && pawnCanLand(target, pullTo)) candidates.push({ ...move, pullTo });
        }
      }
      if (guardIds.length) candidates.push({ from, to: from, power, guardIds });
      for (const move of candidates) {
        if (checkSquare(apply(position, move).position, position.turn) === null) moves.push(move);
      }
    }
    return moves;
  }
  function positionKey(position, moves) {
    var _a7, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
    const ep = moves.some((move) => move.capture !== void 0) ? position.ep : "-";
    const squares = position.board.map((p) => {
      var _a8;
      if (!p) return "-";
      const rights = "KRP".includes(p.kind) && !p.moved ? "+" : "";
      return "".concat(p.side).concat(p.kind).concat(rights).concat((_a8 = p.stand) != null ? _a8 : "").concat(p.spent ? "!" : "").concat(shielded(position, p) ? "*" : "").concat(jammed(position, p) ? "~" : "").concat(p.recruited ? "^" : "");
    });
    if (position.barrier) squares.push("".concat(position.barrier.solid ? "wall" : "block").concat((_b = (_a7 = position.barrier.squares) == null ? void 0 : _a7.slice().sort((a, b) => a - b).join(",")) != null ? _b : position.barrier.square));
    const whitePawns = (_e = (_d = (_c = position.reserve) == null ? void 0 : _c.w) == null ? void 0 : _d.length) != null ? _e : 0;
    const blackPawns = (_h = (_g = (_f = position.reserve) == null ? void 0 : _f.b) == null ? void 0 : _g.length) != null ? _h : 0;
    if (whitePawns || blackPawns) squares.push("pawns".concat(whitePawns, ",").concat(blackPawns));
    if (((_j = (_i = position.recruits) == null ? void 0 : _i.w) == null ? void 0 : _j.length) || ((_l = (_k = position.recruits) == null ? void 0 : _k.b) == null ? void 0 : _l.length)) {
      squares.push("recruits".concat(["w", "b"].map((side) => {
        var _a8;
        return ((_a8 = position.recruits[side]) != null ? _a8 : []).slice().sort().join("");
      }).join(",")));
    }
    if (erasedReply(position)) squares.push("erased");
    squares.push(...["shield", "jam", "barrier", "mute"].flatMap((key3) => {
      var _a8;
      return ((_a8 = position[key3]) == null ? void 0 : _a8.ttl) ? [key3 + position[key3].ttl] : [];
    }));
    if (position.mute) squares.push("mute" + position.mute.ids.slice().sort((a, b) => a - b).join(","));
    if (position.techniqueRules >= 3) squares.push("ger"+JSON.stringify([gerBudget(position,"w"),gerBudget(position,"b"),position.gerDenied??null]));
    if(position.techniqueRules>=4) {const h=heavenState(position);squares.push("heaven"+JSON.stringify([h.reset,...[h.w,h.b].map(n=>n<11?n:11+(n-11)%3)]));}
    if(position.techniqueRules>=5 && position.kira) squares.push("kira"+JSON.stringify([kiraBudget(position,"w"),kiraBudget(position,"b")]));
    if(position.techniqueRules>=6) squares.push("platinum"+JSON.stringify([platinumBudget(position,"w"),platinumBudget(position,"b")]));
    if(position.techniqueRules>=10) squares.push("diamond"+JSON.stringify([diamondBudget(position,"w"),diamondBudget(position,"b"),position.diamond?.stones??[],position.diamond?.records??{},position.diamond?.last??null]));
    if(position.techniqueRules>=9) squares.push("moon"+JSON.stringify([moonBudget(position,"w"),moonBudget(position,"b"),position.moon?.threat??null]));
    if(position.techniqueRules>=8) squares.push("spin"+JSON.stringify([spinBudget(position,"w"),spinBudget(position,"b"),position.spin?.vortices??[]]));
    if(position.techniqueRules>=7) squares.push("crimson"+JSON.stringify([crimsonBudget(position,"w"),crimsonBudget(position,"b"),position.crimson?.plans??{}]));
    return [position.turn, ep, ...squares].join("/");
  }
  function recordVisits(visited, board2) {
    var _a7, _b;
    const all = { ...visited };
    for (const [square2, piece] of board2.entries()) {
      if (piece && !((_a7 = all[piece.id]) == null ? void 0 : _a7.includes(square2))) all[piece.id] = [...(_b = all[piece.id]) != null ? _b : [], square2];
    }
    return all;
  }
  function newMatch(position = newPosition(), rule) {
    return { position, rule, visited: recordVisits({}, position.board), seen: { [positionKey(position, legal(position))]: 1 }, rev: 0, log: [] };
  }
  var choose = (items, random) => items[Math.min(items.length - 1, Math.floor(random() * items.length))];
  function alternateBackRanks() {
    const open = [1, 2, 3, 5, 6];
    const layouts = [];
    for (const queen of open) {
      const remaining = open.filter((x) => x !== queen);
      for (const light of remaining.filter((x) => x % 2 === 0)) {
        for (const dark of remaining.filter((x) => x % 2 === 1)) {
          const row = Array.from(backRank);
          for (const file of remaining) row[file] = file === light || file === dark ? "B" : "N";
          row[queen] = "Q";
          const rank = row.join("");
          if (rank !== backRank) layouts.push(rank);
        }
      }
    }
    return layouts;
  }
  var alternateRanks = alternateBackRanks();
  var mazeLayouts = [[18, 21, 42, 45], [17, 22, 41, 46], [26, 29, 34, 37]];
  var portalLayouts = [
    [[17, 46], [22, 41]],
    [[19, 44], [20, 43]],
    [[26, 37], [29, 34]]
  ];
  function normalizeConfig(input) {
    var _a7, _b, _c, _d;
    if (input !== void 0 && (!input || typeof input !== "object" || Array.isArray(input))) return null;
    const mode = (_a7 = input == null ? void 0 : input.mode) != null ? _a7 : DEFAULT_CONFIG.mode;
    const rule = (_b = input == null ? void 0 : input.rule) != null ? _b : DEFAULT_CONFIG.rule;
    const source = (_c = input == null ? void 0 : input.source) != null ? _c : DEFAULT_CONFIG.source;
    const arena = (_d = input == null ? void 0 : input.arena) != null ? _d : DEFAULT_CONFIG.arena;
    if (typeof mode !== "string" || mode !== "random" && !hasOwn(MODES, mode)) return null;
    if (typeof rule !== "string" || !["random", "none"].includes(rule) && !hasOwn(VARIANTS, rule)) return null;
    if (typeof source !== "string" || !hasOwn(POWER_SETS, source)) return null;
    if (rule === "open" && source !== "scouts") return null;
    if (rule === "draft" && (source !== "mixed" || mode !== "classic" || arena !== "ordinary" || (input == null ? void 0 : input.relic) != null)) return null;
    if (typeof arena !== "string" || arena !== "random" && !hasOwn(ARENAS, arena)) return null;
    const config = { mode, rule, source, arena };
    if ((input == null ? void 0 : input.evolution) !== void 0) {
      if (!Number.isInteger(input.evolution) || input.evolution < 1 || input.evolution > 4) return null;
      if (input.evolution > 1) config.evolution = input.evolution;
    }
    if ((input == null ? void 0 : input.relic) != null) {
      if (typeof input.relic !== "string" || !hasOwn(RELICS, input.relic)) return null;
      config.relic = input.relic;
    }
    if ((input == null ? void 0 : input.deck) != null) {
      const deck = input.deck;
      const size = deckSize(source);
      const pool = POWER_SETS[source].powers;
      if (rule !== "deck" || !Array.isArray(deck) || deck.length !== size || new Set(deck).size !== size || deck.some((id) => !pool.includes(id))) return null;
      config.deck = pool.filter((id) => deck.includes(id));
    }
    return config;
  }
  function newVariantMatch(previousId, random = Math.random, requested = "random", chosenDeck, source = "stands", techniqueRules = 0) {
    if (requested === "none") return newMatch();
    const id = requested === "random" ? choose(Object.keys(VARIANTS).filter((candidate) => candidate !== previousId && !["open", "draft"].includes(candidate)), random) : requested;
    const rule = { id };
    const rank = id === "remix" ? choose(alternateRanks, random) : backRank;
    const position = newPosition(rank);
    if (id === "draft") {
      rule.draft = { w: [], b: [], turn: "w" };
    } else if (id === "opening") {
      const file = choose([1, 6], random);
      const stand = choose(POWER_SETS[source].starters, random);
      position.board[file].stand = stand;
      position.board[file + 56].stand = stand;
      rule.opening = { stand, file };
    } else if (id === "prepared" || id === "open") {
      rule.charges = [1, 6].map((file, index) => {
        const stand = POWER_SETS[source].starters[id === "open" ? index : 0];
        position.board[file].stand = stand;
        position.board[file + 56].stand = stand;
        return { file, stand };
      });
    } else if (id === "deck") {
      const deck = chosenDeck ? chosenDeck.slice() : source === "stands" ? [
        choose(["world", "crimson"], random),
        choose(["d4c", "hand", "zipper"], random),
        choose(["diamond", "echoes", "hierophant"], random)
      ] : [];
      while (deck.length < deckSize(source)) deck.push(choose(POWER_SETS[source].powers.filter((stand) => !deck.includes(stand) && (stand!=="tuskAct4"||techniqueRules>=8)), random));
      rule.deck = deck;
    } else if (id === "trophy") {
      rule.claimed = {};
    }
    return newMatch(position, rule);
  }
  function newConfiguredMatch(input = DEFAULT_CONFIG, previous = {}, random = Math.random, techniqueRules = 0) {
    var _a7, _b, _c, _d, _e;
    const config = normalizeConfig(input);
    if (!config) throw new RangeError("Unsupported match configuration");
    const mode = config.mode === "random" ? choose(Object.keys(MODES).filter((id2) => id2 !== previous.mode), random) : config.mode;
    if (techniqueRules >= 3 && (config.source !== "standsEra" || mode !== "classic")) techniqueRules = 2;
    const match = newVariantMatch((_a7 = previous.rule) == null ? void 0 : _a7.id, random, config.rule, config.deck, config.source, techniqueRules);
    const available = ["gates", "maze", "reserve"].filter((id2) => {
      var _a8, _b2;
      return id2 !== ((_b2 = (_a8 = previous.position) == null ? void 0 : _a8.arena) == null ? void 0 : _b2.id);
    });
    const id = config.relic === "gates" ? "gates" : config.arena === "random" ? choose(available, random) : config.arena;
    const arena = id === "gates" ? { id, gates: choose(portalLayouts, random) } : id === "maze" ? { id, walls: choose(mazeLayouts, random) } : id === "reserve" ? { id } : void 0;
    if (techniqueRules >= 4 && (arena || match.rule?.id === "remix")) techniqueRules = 3;
    if(techniqueRules<8&&match.rule?.deck?.includes("tuskAct4")){const deck=match.rule.deck.filter(id=>id!=="tuskAct4");deck.push(POWER_SETS[config.source].powers.find(id=>id!=="tuskAct4"&&!deck.includes(id)));match.rule={...match.rule,deck};}
    let position = { ...match.position, arena, ...config.evolution ? { evolution: config.evolution } : {}, ...techniqueRules ? { techniqueRules } : {} };
    const relicPower = config.relic && RELICS[config.relic].power;
    if (relicPower) {
      for (const square2 of [1, 57]) position.board[square2].stand = relicPower;
      if (((_c = (_b = match.rule) == null ? void 0 : _b.opening) == null ? void 0 : _c.file) === 1) match.rule.opening.stand = relicPower;
      const starter = (_e = (_d = match.rule) == null ? void 0 : _d.charges) == null ? void 0 : _e.find((charge) => charge.file === 1);
      if (starter) starter.stand = relicPower;
    }
    if (mode === "light") {
      const leftOut = [9, 14, 49, 54];
      const board2 = position.board.map((piece, index) => (piece == null ? void 0 : piece.kind) === "Q" || leftOut.includes(index) ? null : piece);
      position = { ...position, board: board2 };
    }
    if(techniqueRules>=5) position=kiraArm(position,random);
    return { ...match, position, mode, config, visited: recordVisits({}, position.board), seen: { [positionKey(position, legal(position))]: 1 } };
  }
  function awakeningChance(rule, square2, captured, source) {
    var _a7;
    if (["draft", "open", "prepared"].includes(rule == null ? void 0 : rule.id)) return 0;
    if ((rule == null ? void 0 : rule.id) === "resonance") return RESONANCE_SQUARES.includes(square2) ? 0.55 : 0.25;
    if ((rule == null ? void 0 : rule.id) === "trophy" && captured && !((_a7 = rule.claimed) == null ? void 0 : _a7[source.side])) return 1;
    if ((rule == null ? void 0 : rule.id) === "flank") return [0, 7].includes(fileOf(square2)) ? 0.65 : 0.15;
    if ((rule == null ? void 0 : rule.id) === "capture") return captured ? 0.7 : 0;
    if ((rule == null ? void 0 : rule.id) === "quiet") return captured ? 0 : 0.5;
    if ((rule == null ? void 0 : rule.id) === "vanguard") return rankOf(square2) >= 4 === (source.side === "w") ? 0.65 : 0.1;
    if ((rule == null ? void 0 : rule.id) === "pawn") return source.kind === "P" ? 0.75 : 0.15;
    return STAND_CHANCE;
  }
  function bonusMoves(position, phase) {
    return legal(position, phase.from).filter((move) => {
      if (phase.excludeId !== void 0) return position.board[move.from].id !== phase.excludeId;
      return move.from !== phase.firstTo || move.to !== phase.firstFrom;
    });
  }
  function actualChoices(match) {
    var _a7, _b;
    if (match.result || ((_b = (_a7 = match.rule) == null ? void 0 : _a7.draft) == null ? void 0 : _b.turn)) return { normal: [], powers: [], recruits: [] };
    if (match.extra?.stand==="cMoon") return {normal:[],powers:moonOptions(match),recruits:[]};
    if (match.extra?.stand==="tuskAct4") return {normal:[],powers:spinShots(match.position,match.extra.from,true),recruits:[]};
    if (match.extra) return { normal: bonusMoves(match.position, match.extra), powers: [], recruits: [] };
    const normal = legal(match.position);
    const powers = specialMoves(match.position, normal), recruits = recruitMoves(match.position);
    const p=match.position;
    if(p.techniqueRules>=8&&!match.platinumBlind&&!match.crimsonWindow&&spinCarrier(p,p.turn)&&spinBudget(p,p.turn).charges>0&&!erasedReply(p))for(const m of normal){
      if(!spinEligible(p,p.board[m.from])||p.board[m.from].kind!=="N"||m.portal)continue;
      const after=apply(p,{...m,power:"tuskAct4",spinCharge:true}).position;
      if(after.board[m.to]?.id!==p.board[m.from]?.id||checkSquare(after,p.turn)!==null||checkSquare(after,after.turn)!==null||resultFor(after,match.mode))continue;
      if(spinShots({...after,turn:p.turn,ep:undefined},m.to,true).length)powers.push({...m,power:"tuskAct4",spinCharge:true});
    }
    if(match.position.techniqueRules>=6 && !match.platinumBlind) powers.push(...platinumStarts(match.position,normal));
    if(match.position.techniqueRules>=7 && !match.platinumBlind && !match.crimsonWindow) powers.push(...crimsonStarts(match,normal));
    if(p.techniqueRules>=9&&!match.platinumBlind&&!match.crimsonWindow){for(const m of moonStarts(p,normal))if(!powers.some(x=>x.from===m.from&&x.to===m.to&&x.promotion===m.promotion))powers.push(m);}
    if (match.position.techniqueRules >= 3 && match.position.gerDenied != null) {
      const allowed = m => Number.isInteger(m.from) && m.from !== match.position.gerDenied;
      return {normal:normal.filter(allowed),powers:powers.filter(allowed),recruits:[]};
    }
    return {normal,powers,recruits};
  }
  // Rule 6: the opponent sees only the pre-stop frame until one blind attempt.
  function platinumBudget(p,side){return p.platinum?.[side]??{stops:4,guard:1};}
  function platinumSpend(p,side,key){return {...p,platinum:{...p.platinum,[side]:{...platinumBudget(p,side),[key]:platinumBudget(p,side)[key]-1}}};}
  function platinumCarrier(p,side){return p.board.some(x=>x?.side===side&&x.stand==="platinum"&&!jammed(p,x)&&!p.mute?.ids?.includes(x.id));}
  function platinumStarts(p,normal){
    if(!platinumBudget(p,p.turn).stops||checkSquare(p,p.turn)!==null||erasedReply(p)||!legal({...p,turn:opposite(p.turn),ep:undefined}).length)return [];
    return normal.filter(m=>{
      const x=p.board[m.from];if(x?.stand!=="platinum"||p.mute?.ids?.includes(x.id))return false;
      const after=apply(p,m).position;
      return checkSquare(after,after.turn)===null&&!resultFor(after,"classic")&&legal({...after,turn:p.turn,ep:undefined}).length>0;
    }).map(m=>({...m,power:"platinum"}));
  }
  function platinumPast(match){const f=match.platinumBlind.frame;return {...f,position:{...f.position,turn:opposite(match.platinumBlind.owner),ep:undefined},extra:undefined,platinumBlind:undefined,result:null};}
  function choices(match){
    if(match.platinumBlind && match.position.turn!==match.platinumBlind.owner&&!match.result){
      return {normal:legal(platinumPast(match).position),powers:[],recruits:[]};
    }
    return actualChoices(match);
  }
  function recruitMoves(position) {
    var _a7, _b;
    const { turn, board: board2 } = position;
    if (erasedReply(position) || !((_b = (_a7 = position.recruits) == null ? void 0 : _a7[turn]) == null ? void 0 : _b.length)) return [];
    const moves = [];
    const start2 = turn === "w" ? 0 : 32;
    for (const kind of new Set(position.recruits[turn])) {
      for (let to = start2; to < start2 + 32; to++) {
        if (board2[to] || !canLand(position, to)) continue;
        const move = { to, recruit: kind };
        if (checkSquare(apply(position, move).position, turn) === null) moves.push(move);
      }
    }
    return moves;
  }
  function resultFor(position, mode) {
    var _a7, _b, _c, _d;
    const normal = legal(position);
    if (!normal.length && !specialMoves(position, normal).length && !recruitMoves(position).length) {
      return checkSquare(position, position.turn) !== null ? { reason: "mate", winner: opposite(position.turn) } : { reason: "stalemate" };
    }
    if (position.halfmove >= 100) return { reason: "quiet" };
    if (mode !== "summit" && !((_b = (_a7 = position.recruits) == null ? void 0 : _a7.w) == null ? void 0 : _b.length) && !((_d = (_c = position.recruits) == null ? void 0 : _c.b) == null ? void 0 : _d.length) && position.board.every((piece) => !piece || piece.kind === "K") && !position.board.some((piece) => {
      var _a8, _b2;
      return ["gold", "arise"].includes(piece == null ? void 0 : piece.stand) && ((_b2 = (_a8 = position.reserve) == null ? void 0 : _a8[piece.side]) == null ? void 0 : _b2.length);
    })) return { reason: "bare" };
    return null;
  }
  function startBonus(position, phase) {
    const sameSide = { ...position, turn: opposite(position.turn), ep: void 0 };
    return bonusMoves(sameSide, phase).length ? { position: sameSide, phase } : null;
  }
  function timeBonus(position, move) {
    return startBonus(position, { stand: move.power, firstFrom: move.from, firstTo: move.to, from: move.to });
  }
  function bastionSquares(board2) {
    return board2.flatMap((piece, index) => (piece == null ? void 0 : piece.kind) === "R" && [0, 7, 56, 63].includes(piece.id) ? [index] : []);
  }
  function countChecks(match, side, check) {
    var _a7, _b;
    return match.mode === "checks" && check ? { ...match.checks, [side]: ((_b = (_a7 = match.checks) == null ? void 0 : _a7[side]) != null ? _b : 0) + 1 } : match.checks;
  }
  function modeVictory(position, move, mode, checks) {
    const winner = opposite(position.turn);
    if (mode === "race" && move.promotion) return { reason: "race", winner };
    if (mode === "summit" && RESONANCE_SQUARES.some((square2) => {
      var _a7;
      return ((_a7 = position.board[square2]) == null ? void 0 : _a7.kind) === "K" && position.board[square2].side === winner;
    })) {
      return { reason: "summit", winner };
    }
    if (mode === "checks" && (checks == null ? void 0 : checks[winner]) >= 3) return { reason: "checks", winner };
    if (mode === "bastion" && !bastionSquares(position.board).some((square2) => position.board[square2].side === position.turn)) return { reason: "bastion", winner };
    return null;
  }
  // GER v3: side-wide, serialized budgets; replay is deterministic. Old games retain rule 2.
  function gerBudget(position,side) { return position.ger?.[side] ?? {zero:3,loop:1,will:1}; }
  function gerCarrier(position,side) {
    return position.board.findIndex(p=>p?.side===side && p.stand==="goldRequiem" && !jammed(position,p) && !position.mute?.ids?.includes(p.id));
  }
  function gerSpend(position,side,kind) {
    const budget=gerBudget(position,side);
    return {...position.ger,[side]:{...budget,[kind]:budget[kind]-1}};
  }
  function gerThreat(before,after,side,kinds) {
    const enemy=opposite(side);
    return after.board.some((p,i)=>p?.side===side && kinds.includes(p.kind) && !shielded(after,p) && !attacked(after.board,i,side,after) && attacked(after.board,i,enemy,after) && !attacked(before.board,before.board.findIndex(q=>q?.id===p.id),enemy,before));
  }
  function gerReaction(match,move,after,captured) {
    const before=match.position,side=before.turn,defender=opposite(side);
    if(!(before.techniqueRules>=3) || match.extra || before.gerDenied!=null || gerCarrier(before,defender)<0 || checkSquare(before,side)!==null || checkSquare(before,defender)!==null) return null;
    const budget=gerBudget(before,defender);
    const dangerous=!!captured || checkSquare(after,defender)!==null || gerThreat(before,after,defender,["Q"]);
    const quietThreat=!dangerous && gerThreat(before,after,defender,["R","B","N"]);
    const reset={...before,turn:defender,halfmove:before.halfmove+1};
    // Do not retain en passant across a lost turn, or grant an illegal pass into a check.
    delete reset.ep; delete reset.gerDenied;
    if(dangerous && budget.zero>0 && checkSquare(reset,defender)===null && (legal(reset).length || specialMoves(reset,legal(reset)).length || recruitMoves(reset).length)) {
      reset.ger=gerSpend(before,defender,"zero");
      return {position:reset,kind:"zero",owner:defender};
    }
    if(quietThreat && budget.will>0 && Number.isInteger(move.from)) {
      const alternate={...before,gerDenied:move.from,ger:gerSpend(before,defender,"will")};
      const options=choices({...match,position:alternate});
      if(options.normal.length||options.powers.length||options.recruits.length) return {position:alternate,kind:"will",owner:defender};
    }
    return null;
  }
  function gerLoop(before,position,move,captured) {
    const side=before.turn;
    if(!(before.techniqueRules>=3) || !captured || gerCarrier(before,side)<0 || gerCarrier(position,side)<0 || gerBudget(before,side).loop<1) return null;
    // A single new pawn, no inherited stand, no immediate new check or promotion.
    const anchor=move.capture??move.to;
    const id=Math.max(63,before.nextPieceId??63,...before.board.filter(Boolean).map(p=>p.id),...Object.values(before.reserve??{}).flat())+1;
    for(const [dx,dy] of directions) {
      const to=indexAt(fileOf(anchor)+dx,rankOf(anchor)+dy);
      if(to<8||to>=56||position.board[to]||!canLand(position,to)) continue;
      const board=position.board.slice();board[to]={side,kind:"P",id,moved:true,spent:true,recruited:true};
      const next={...position,board,nextPieceId:id+1,ger:gerSpend(position,side,"loop")};
      if(checkSquare(next,side)!==null || checkSquare(next,opposite(side))!==checkSquare(position,opposite(side))) continue;
      if(resultFor(next,"classic")?.reason === "mate" && resultFor(position,"classic")?.reason !== "mate") continue;
      return {position:next,to};
    }
    return null;
  }
  // Made in Heaven v4: side-wide count of primary turns, one global reset. No changes to old records.
  function heavenState(p) {return p.heaven??{w:0,b:0,reset:false};}
  function heavenCarrier(p,side) {return p.board.findIndex(x=>x?.side===side&&x.stand==="madeInHeaven"&&!jammed(p,x)&&!p.mute?.ids?.includes(x.id));}
  function heavenTick(before,after,side,extra) {
    if(!(before.techniqueRules>=4)||extra) return after;
    const h=heavenState(before);return {...after,heaven:{...h,[side]:h[side]+1}};
  }
  function heavenDust(before,position,side,random,extra) {
    if(!(before.techniqueRules>=4)||extra||heavenCarrier(before,side)<0||heavenCarrier(position,side)<0) return null;
    const n=heavenState(position)[side];if(n<12||n%3!==0||checkSquare(position,position.turn)!==null) return null;
    const options=[];
    for(const [i,p] of position.board.entries()) {
      if(p?.side!==opposite(side)||p.kind!=="P"||shielded(position,p)) continue;
      const board=position.board.slice();board[i]=null;
      const next={...position,board,halfmove:0};if(checkSquare(next,side)!==null||checkSquare(next,position.turn)!==null||resultFor(next,"classic")) continue;
      options.push({position:next,to:i});
    }
    return options.length?choose(options,random):null;
  }
  function heavenReset(match,position,result,side,captured) {
    if(!(position.techniqueRules>=4)||heavenState(position).reset) return null;
    const owner=opposite(side),at=heavenCarrier(position,owner);if(at<0) return null;
    const material=p=>position.board.reduce((n,x)=>n+(x?.side===p?value[x.kind]:0),0);
    if(!(result?.reason==="mate"&&result.winner===side)&&!(material(side)-material(owner)>=9&&!result))return null;
    const carrier=position.board[at],next={...newPosition(),techniqueRules:position.techniqueRules,evolution:position.evolution,ger:position.ger,...(position.moon?{moon:{...position.moon,threat:null}}:{}),...(position.diamond?{diamond:{w:diamondBudget(position,"w"),b:diamondBudget(position,"b"),stones:[],records:{},last:null}}:{}),heaven:{w:0,b:0,reset:true},...(position.spin?{spin:{w:{...spinBudget(position,"w"),age:2},b:{...spinBudget(position,"b"),age:2},vortices:[]}}:{}),...(position.kira?{kira:position.kira}:{}),...(position.platinum?{platinum:position.platinum}:{}),...(position.crimson?{crimson:{...position.crimson,plans:{}}}:{})};
    let home=next.board.findIndex(x=>x?.side===owner&&x.id===carrier.id);
    if(home<0)home=next.board.findIndex(x=>x?.side===owner&&x.kind===carrier.kind);
    if(home<0)home=next.board.findIndex(x=>x?.side===owner&&x.kind==="N");
    next.board[home]={...next.board[home],stand:"madeInHeaven"};
    const lost=[...(match.taken?.[side]??[]),...(captured?.side===owner?[captured.kind]:[])].filter(k=>"PNBRQ".includes(k)).sort((a,b)=>value[b]-value[a]);
    let spawn;for(const kind of lost) {for(let i=owner==="w"?16:32;i<(owner==="w"?32:48);i++) {
      if(next.board[i])continue;const board=next.board.slice();board[i]={side:owner,kind,id:64,moved:true,spent:true,recruited:true};
      const candidate={...next,board};if(checkSquare(candidate,"w")!==null||checkSquare(candidate,"b")!==null)continue;
      next.board=board;next.nextPieceId=65;spawn=i;break;
    }if(spawn!==undefined)break;}
    return {position:next,owner,spawn};
  }
  function heavenBonus(before,position,move,match) {
    if(!(before.techniqueRules>=4)||match.extra||move.power||move.recruit||heavenCarrier(before,before.turn)<0||heavenCarrier(position,before.turn)<0)return null;
    const n=heavenState(position)[before.turn];
    if(n<6||(n<=11&&n%2!==0))return null;
    return startBonus(position,{stand:"madeInHeaven",firstFrom:move.from,firstTo:move.to,from:move.to});
  }
  function basePlay(match, action, random = Math.random) {
    var _a7, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
    const available = choices(match);
    const move = action.recruit ? available.recruits.find((candidate) => candidate.recruit === action.recruit && candidate.to === action.to) : (action.activate ? available.powers : available.normal).find((candidate) => {
      var _a8;
      return (!action.diamondStone||candidate.diamondKind==="stone") && candidate.from === action.from && candidate.to === action.to && candidate.promotion === ((_a8 = action.promotion) != null ? _a8 : void 0);
    });
    if (!move || ((_b = (_a7 = match.rule) == null ? void 0 : _a7.draft) == null ? void 0 : _b.turn)) return null;
    const { from, to, power, pullTo, wallTo } = move;
    const side = match.position.turn;
    const source = match.position.board[from];
    let { position, moved: moved2, captured, spinLosses, moonBounce, diamondRestored } = apply(match.position, move);
    const reaction=gerReaction(match,move,position,captured);
    if(reaction) {
      if(reaction.kind==="zero") reaction.position=heavenTick(match.position,reaction.position,side,match.extra);
      const entry={from,to,side,number:match.rev+1,promotion:move.promotion,recruit:move.recruit,power,gerEvent:reaction.kind,gerOwner:reaction.owner,techniqueRules:match.position.techniqueRules};
      const seen={...match.seen};let result;
      if(reaction.kind==="zero") {const key=positionKey(reaction.position,legal(reaction.position));seen[key]=(seen[key]??0)+1;result=seen[key]>=3?{reason:"repeat"}:resultFor(reaction.position,match.mode);}
      return {...match,position:reaction.position,seen,result,extra:undefined,rev:match.rev+1,log:[entry,...match.log].slice(0,8)};
    }
    const loop=gerLoop(match.position,position,move,captured);
    if(loop) position=loop.position;
    position=heavenTick(match.position,position,side,match.extra);
    const dust=heavenDust(match.position,position,side,random,match.extra);
    if(dust) position=dust.position;

    if (power && !move.sheer && power!=="tuskAct4" && !move.diamondKind) {
      if (power !== "mirror") delete moved2.stand;
      moved2.spent = true;
    }
    const check = checkSquare(position, position.turn) !== null;
    if (erasedReply(position) && (check || !legal(position).length)) delete position.erased;
    const checks = countChecks(match, side, check);
    let result = (_c = modeVictory(position, move, match.mode, checks)) != null ? _c : resultFor(position, match.mode);
    let extra, rule = match.rule;
    const entry = { ...match.position.techniqueRules >= 2 ? { techniqueRules: match.position.techniqueRules } : {}, from, to, power, pullTo, wallTo, side, captured: captured == null ? void 0 : captured.kind, promotion: move.promotion, recruit: move.recruit, portal: move.portal, castle: move.rookFrom !== void 0, number: match.rev + 1 };
    if(move.diamondKind){entry.diamondEvent=move.diamondKind;entry.affected=[from,to];}
    if(moonBounce)entry.moonEvent="repel";
    if(power==="tuskAct4")entry.spinEvent=move.spinCharge?"charge":"shot";
    if(spinLosses?.length){entry.spinLosses=spinLosses;entry.affected=spinLosses.map(x=>x.square);}
    if(loop) {entry.gerEvent="loop";entry.gerOwner=side;entry.gerSpawn=loop.to;}
    if(dust) {entry.heavenEvent="dust";entry.heavenOwner=side;entry.heavenDust=dust.to;}
    const reset=heavenReset(match,position,result,side,captured);
    if(reset) {
      const fresh=reset.position;entry.heavenEvent="reset";entry.heavenOwner=reset.owner;entry.heavenSpawn=reset.spawn;
      return {...match,position:fresh,seen:{[positionKey(fresh,legal(fresh))]:1},taken:{w:[],b:[]},visited:recordVisits({},fresh.board),extra:undefined,result:null,rev:match.rev+1,log:[entry,...match.log].slice(0,8)};
    }
    if (power && checkSquare(match.position, side) !== null) entry.escapedCheck = true;
    const affected = (_d = move.guardIds) != null ? _d : move.jamIds;
    if (affected) entry.affected = match.position.board.flatMap((piece, index) => piece && affected.includes(piece.id) ? [index] : []);
    if(move.spinCharge&&!check&&!result){const same={...position,turn:side,ep:undefined};if(spinShots(same,to,true).length){position=same;extra={stand:"tuskAct4",from:to};entry.bonus=true;}}
    if (power === "world") {
      const bonus = !check && !result && timeBonus(position, move);
      if (bonus) ({ position, phase: extra } = bonus);
      entry.protected = check && !result;
      entry.bonus = !!bonus;
    } else if (power === "crimson" && !check && !result) {
      const limited = { ...position, erased: side };
      if (legal(limited).length) {
        position = limited;
        entry.erased = true;
      }
    } else if (!moonBounce && !power && !move.recruit && !match.extra && !moved2.stand && !moved2.spent && position.board.some(p=>p?.id===moved2.id) && !result && !((_e = match.visited[source.id]) == null ? void 0 : _e.includes(to))) {
      const chance = awakeningChance(rule, to, captured, source);
      if (chance === 1 || random() < chance) {
        const pool = match.config || rule ? POWER_SETS[(_g = (_f = match.config) == null ? void 0 : _f.source) != null ? _g : "stands"].powers : originalStands;
        moved2.stand = choose(((_h = rule == null ? void 0 : rule.deck) != null ? _h : pool).filter(id=>id!=="tuskAct4"||position.techniqueRules>=8), random);
        entry.awaken = moved2.stand;
        if (chance === 1) rule = { ...rule, claimed: { ...rule.claimed, [side]: true } };
      }
    }
    if(action._platinumStart && !extra && !check && !result) {
      const bonus=startBonus(position,{stand:"platinum"});
      if(bonus) {({position,phase:extra}=bonus);entry.platinumEvent="stop";entry.bonus=true;}
    }
    if (!moonBounce && !extra && !check && !result) {
      const bonus=heavenBonus(match.position,position,move,match);
      if(bonus) {({position,phase:extra}=bonus);entry.heavenEvent=dust?"dustBonus":"bonus";entry.heavenOwner=side;entry.bonus=true;}
    }
    if (!extra && !match.extra && match.mode === "double" && !check && !result && power !== "world" && !move.recruit) {
      const bonus = startBonus(position, { excludeId: source.id });
      if (bonus) ({ position, phase: extra } = bonus);
    }
    const seen = { ...match.seen };
    if (!extra && !result) {
      const checkSuffix = checks ? "/checks".concat((_i = checks.w) != null ? _i : 0, ",").concat((_j = checks.b) != null ? _j : 0) : "";
      const key3 = positionKey(position, legal(position)) + checkSuffix;
      seen[key3] = ((_k = seen[key3]) != null ? _k : 0) + 1;
      if (seen[key3] >= 3) result = { reason: "repeat" };
    }
    const taken = (_l = match.taken) != null ? _l : match.log.reduce((counts2, move2) => move2.captured ? { ...counts2, [move2.side]: [...counts2[move2.side], move2.captured] } : counts2, { w: [], b: [] });
    let captures = captured ? { ...taken, [side]: [...taken[side], captured.kind] } : taken;
    if(diamondRestored){const enemy=opposite(side),list=[...(captures[enemy]??[])],at=list.lastIndexOf(diamondRestored.kind);if(at>=0)list.splice(at,1);captures={...captures,[enemy]:list};}
    if(spinLosses?.length){const enemy=opposite(side);captures={...captures,[enemy]:[...captures[enemy],...spinLosses.map(x=>x.kind)]};}
    return { ...match, position, rule, seen, checks, taken: captures, visited: recordVisits(match.visited, position.board), extra, result, rev: match.rev + 1, log: [entry, ...match.log].slice(0, 8) };
  }
  // Kira rules 5: server-authoritative game effects, no information about enemy mines in snapshots.
  function kiraBudget(p,side) {return p.kira?.[side]??{mine:null,armed:false,rewinds:2,sheerUsed:false,tank:null,fate:null};}
  function kiraSet(p,side,b) {return {...p.kira,[side]:b};}
  function kiraCarrier(p,side,stands=["killerQueen"]) {return p.board.some(x=>x?.side===side&&stands.includes(x.stand)&&!jammed(p,x)&&!p.mute?.ids?.includes(x.id));}
  function kiraArm(p,random,replace=[]) {
    for(const side of ["w","b"]) {
      const b=kiraBudget(p,side);
      if(!kiraCarrier(p,side)|| (b.armed&&!replace.includes(side))) continue;
      const cells=p.board.flatMap((x,i)=>!x&&canLand(p,i)&&i!==kiraBudget(p,side).tank?[i]:[]);
      p={...p,kira:kiraSet(p,side,{...b,armed:true,mine:cells.length?choose(cells,random):null})};
    }
    return p;
  }
  function kiraFrame(m) {return {position:m.position,rule:m.rule,seen:m.seen,taken:m.taken,visited:m.visited,checks:m.checks,extra:m.extra};}
  function kiraRemove(p,at) {
    const victim=p.board[at];if(!victim||victim.kind==="K"||shielded(p,victim))return null;
    const board=p.board.slice();board[at]=null;
    const q={...p,board,halfmove:0};delete q.ep;
    // Never remove a figure if that creates a new check on either side or leaves the nonmoving king in check.
    if(checkSquare(q,opposite(q.turn))!==null || (checkSquare(p,q.turn)===null&&checkSquare(q,q.turn)!==null))return null;
    if(victim.kind==="P")q.reserve={...p.reserve,[victim.side]:[...(p.reserve?.[victim.side]??[]),victim.id]};
    return q;
  }
  function kiraAddTaken(m,owner,victim) {m.taken={w:[],b:[],...m.taken,[owner]:[...(m.taken?.[owner]??[]),victim.kind]};}
  function kiraStartTurn(m,entry,events) {
    let p=m.position,side=p.turn,enemy=opposite(side),b=kiraBudget(p,side),other=kiraBudget(p,enemy);
    // A recorded fate resolves once at the beginning of the attacker's next turn.
    if(other.fate!=null) {
      const at=p.board.findIndex(x=>x?.id===other.fate&&x.side===side);
      const q=at>=0?kiraRemove(p,at):null;
      if(q){kiraAddTaken(m,enemy,p.board[at]);p=q;events.push({kind:"fate",owner:enemy,square:at});}
      else events.push({kind:"fateEscaped",owner:enemy});
      p={...p,kira:kiraSet(p,enemy,{...other,fate:null})};
    }
    b=kiraBudget(p,side);
    if(b.tank!=null) {
      const dist=(a,c)=>Math.max(Math.abs(fileOf(a)-fileOf(c)),Math.abs(rankOf(a)-rankOf(c)));
      const target=p.board.flatMap((x,i)=>x?.side===enemy&&x.kind!=="K"?[i]:[]).sort((a,c)=>value[p.board[c].kind]-value[p.board[a].kind]||dist(b.tank,a)-dist(b.tank,c)||a-c)[0];
      if(target!==undefined) {
        const neighbors=[b.tank,...directions.map(([dx,dy])=>indexAt(fileOf(b.tank)+dx,rankOf(b.tank)+dy))].filter(i=>i>=0&&canLand(p,i)&&i!==kiraBudget(p,enemy).tank&&(i===target||!p.board[i]));
        const to=neighbors.filter(i=>i===target||dist(i,target)<dist(b.tank,target)).sort((a,c)=>dist(a,target)-dist(c,target)||a-c)[0];
        if(to===target) {
          const q=kiraRemove(p,to);
          if(q){kiraAddTaken(m,side,p.board[to]);p={...q,kira:kiraSet(q,side,{...b,tank:null})};events.push({kind:"sheerHit",owner:side,square:to});}
        } else if(to!==undefined) {p={...p,kira:kiraSet(p,side,{...b,tank:to})};events.push({kind:"sheerMove",owner:side,square:to});}
      }
    }
    m.position=p;
  }
  function kiraPlay(match, action, random=Math.random) {
    if(!(match.position.techniqueRules>=5))return basePlay(match,action,random);
    const before=kiraArm(match.position,random), initial={...match,position:before};
    let m=basePlay(initial,action,random);if(!m)return null;
    const basePosition=m.position;
    const side=before.turn,enemy=opposite(side),source=before.board[action.from],entry={...m.log[0]},events=[];
    // Existing GER/MIH take precedence. An MIH reset starts a new history without refilling Kira's charges.
    if(entry.heavenEvent==="reset") {
      let p=m.position;
      for(const color of ["w","b"])p={...p,kira:kiraSet(p,color,{...kiraBudget(before,color),mine:null,armed:false,tank:null,fate:null})};
      m.position=kiraArm(p,random);m.seen={[positionKey(m.position,legal(m.position))]:1};delete m.kiraHistory;return m;
    }
    const canceled=["zero","will"].includes(entry.gerEvent);
    const launched=!canceled&&entry.power==="killerQueen"&&kiraBudget(m.position,side).sheerUsed&&!kiraBudget(before,side).sheerUsed;
    if(launched)events.push({kind:"sheerLaunch",owner:side,square:action.to});
    const b=kiraBudget(before,enemy);
    const landing=source&&m.position.board.findIndex(x=>x?.id===source.id);
    if(!canceled&&!launched&&source&&source.kind!=="K"&&landing!==action.from&&landing===b.mine&&kiraCarrier(before,enemy)) {
      // Cancel the attempted relocation/capture; the moving figure is removed from its original square.
      let q={...before,turn:enemy};delete q.gerDenied;
      const removed=kiraRemove(q,action.from);
      if(removed&&checkSquare(removed,side)===null&&checkSquare(before,side)===null&&checkSquare(removed,enemy)===null) {
        q=heavenTick(before,removed,side,match.extra);q.kira=kiraSet(q,enemy,{...b,mine:null});
        m={...initial,position:q,rev:m.rev,extra:undefined,result:null,log:m.log};kiraAddTaken(m,enemy,source);delete entry.captured;delete entry.awaken;delete entry.bonus;delete entry.heavenEvent;delete entry.gerEvent;delete entry.gerSpawn;delete entry.heavenDust;delete entry.heavenSpawn;
        events.push({kind:"mine",owner:enemy,square:landing});
      }
    }
    // Rewind exactly two accepted half-moves, with irreversible resource budgets and monotonic network revision.
    const prev=match.kiraHistory, victim=entry.captured;
    if(!canceled&&!events.some(e=>e.kind==="mine")&&!match.extra&&source?.kind!=="K"&&source&&prev&&!prev.extra&&b.rewinds>0&&kiraCarrier(before,enemy,["killerQueen","bitesTheDust"])&&(checkSquare(m.position,enemy)!==null||["Q","R"].includes(victim))) {
      let p={...prev.position,...(m.position.diamond?{diamond:{...prev.position.diamond,w:diamondBudget(m.position,"w"),b:diamondBudget(m.position,"b")}}:{}),...(m.position.moon?{moon:{...m.position.moon,threat:prev.position.moon?.threat??null}}:{}),...(m.position.spin?{spin:{...prev.position.spin,w:spinBudget(m.position,"w"),b:spinBudget(m.position,"b"),vortices:prev.position.spin?.vortices??[]}}:{}),ger:m.position.ger,heaven:m.position.heaven,kira:m.position.kira,...(m.position.platinum?{platinum:m.position.platinum}:{}),...(m.position.crimson?{crimson:{...m.position.crimson,plans:{}}}:{})};
      const budget=kiraBudget(p,enemy);p.kira=kiraSet(p,enemy,{...budget,rewinds:b.rewinds-1,fate:source.id});
      // Mine/tank positions are not historical secrets that may be duplicated by a rewind.
      m={...initial,...prev,position:p,rev:m.rev,result:null,log:m.log,extra:undefined};
      events.push({kind:"rewind",owner:enemy,plies:2});delete entry.captured;delete entry.awaken;delete entry.bonus;delete entry.heavenEvent;delete entry.gerEvent;delete entry.gerSpawn;delete entry.heavenDust;delete entry.heavenSpawn;
      kiraStartTurn(m,entry,events);m.position=kiraArm(m.position,random);delete m.kiraHistory;
    } else {
      const losses=[];
      if(!canceled)for(const color of ["w","b"])if(before.board.some(x=>x?.side===color&&!m.position.board.some(y=>y?.id===x.id)))losses.push(color);
      m.position=kiraArm(m.position,random,losses);
      if(m.position.turn!==side&&!m.extra&&entry.gerEvent!=="will"&&m.result?.reason!=="mate") {
        const pre=m.position; kiraStartTurn(m,entry,events);
        m.position=kiraArm(m.position,random,["w","b"].filter(c=>pre.board.some(x=>x?.side===c&&!m.position.board.some(y=>y?.id===x.id))));
      }
      if(entry.gerEvent!=="will")m.kiraHistory=kiraFrame(initial);
    }
    if(events.length) {
      entry.kiraEvents=events;
      m.log=[entry,...match.log].slice(0,8);
    }
    // Recompute repetition for the actual post-effect position, not the pre-effect board.
    if(m.position!==basePosition) {
      if(events.some(e=>["mine","fate","sheerHit","rewind"].includes(e.kind)))m.extra=undefined;
      if(!m.extra&&entry.gerEvent!=="will") {
        m.result=resultFor(m.position,m.mode);
        m.seen={...(events.some(e=>e.kind==="rewind")?prev.seen:initial.seen)};
        const key=positionKey(m.position,legal(m.position));m.seen[key]=(m.seen[key]??0)+1;
        if(!m.result&&m.seen[key]>=3)m.result={reason:"repeat"};
      }
      m.visited=recordVisits(m.visited??{},m.position.board);
    }
    return m;
  }
  function platinumEvent(m,event,owner,action){
    const head=m.log[0];return {...m,log:[{...head,platinumEvent:event,platinumOwner:owner,...(action?{from:action.from,to:action.to}:{} )},...m.log.slice(1)]};
  }
  function platinumPass(match,action,position,event,owner,random){
    const side=position.turn;let p={...position,turn:opposite(side),ep:undefined,gerDenied:undefined,halfmove:position.halfmove+1};
    p=heavenTick(position,p,side,match.extra);
    let m={...match,position:p,extra:undefined,platinumBlind:undefined,rev:match.rev+1,log:[{from:action.from,to:action.to,side,number:match.rev+1,techniqueRules:6,platinumEvent:event,platinumOwner:owner},...match.log].slice(0,8)};
    const events=[];kiraStartTurn(m,m.log[0],events);m.position=kiraArm(m.position,random);
    if(events.length)m.log[0].kiraEvents=events;
    const key=positionKey(m.position,legal(m.position));m.seen={...match.seen,[key]:(match.seen[key]??0)+1};m.result=resultFor(m.position,m.mode)??(m.seen[key]>=3?{reason:"repeat"}:null);
    m.visited=recordVisits(m.visited,m.position.board);m.kiraHistory=kiraFrame(match);return m;
  }
  function platinumPlay(match,action,random=Math.random){
    if(!(match.position.techniqueRules>=6))return kiraPlay(match,action,random);
    const p=match.position,side=p.turn,enemy=opposite(side),blind=match.platinumBlind;
    if(match.result)return null;
    // Never trust internal flags supplied by a caller.
    const clean={from:action.from,to:action.to,activate:action.activate===true,promotion:action.promotion,recruit:action.recruit,diamondStone:action.diamondStone===true};
    const same=(move)=>move.from===clean.from&&move.to===clean.to&&move.promotion===(clean.promotion??undefined);
    if(blind&&side!==blind.owner){
      if(clean.activate||clean.recruit||!choices(match).normal.some(same))return null;
      const revealed={...match,platinumBlind:undefined};
      const old=blind.frame.position.board[clean.from],actual=p.board[clean.from];
      const gone=old&&(!actual||actual.id!==old.id)&&!p.board.some(x=>x?.id===old.id&&x.side===side);
      if(gone&&checkSquare(p,side)===null&&checkSquare(p,enemy)===null)return platinumPass(revealed,clean,p,"miss",blind.owner,random);
      if(actual?.id===old?.id&&actualChoices(revealed).normal.some(same)){
        const n=platinumPlay(revealed,clean,random);if(n)return n.log[0].platinumEvent ? n : platinumEvent(n,"reveal",blind.owner);
      }
      // A blocked path, a changed identity or a hidden check reveals the board and allows a legal retry.
      return {...revealed,rev:match.rev+1,log:[{side,number:match.rev+1,techniqueRules:6,platinumEvent:"retry",platinumOwner:blind.owner,from:clean.from,to:clean.to},...match.log].slice(0,8)};
    }
    if(blind&&side===blind.owner){
      if(match.extra?.stand!=="platinum"||clean.activate||clean.recruit)return null;
      const second=actualChoices(match).normal.find(same);if(!second)return null;
      const defended=platinumGuard(match,clean,second,random);if(defended)return defended;
      const n=kiraPlay(match,clean,random);if(!n)return null;
      if(n.result||n.position.turn===side||n.log[0].heavenEvent==="reset"||n.log[0].kiraEvents?.some(e=>e.kind==="rewind"))return {...n,platinumBlind:undefined};
      return platinumEvent(n,"resume",side);
    }
    if(clean.activate&&p.board[clean.from]?.stand==="platinum"){
      const first=actualChoices(match).powers.find(m=>m.power==="platinum"&&same(m));if(!first)return null;
      const defended=platinumGuard(match,clean,first,random);if(defended)return defended;
      const n=kiraPlay(match,{...clean,activate:false,_platinumStart:true},random);if(!n)return null;
      if(n.extra?.stand!=="platinum"||n.result)return n;
      if(!legal(n.position).length){n.position={...n.position,turn:enemy};n.extra=undefined;n.result=resultFor(n.position,n.mode);return n;}
      n.position=platinumSpend(n.position,side,"stops");
      const frame={position:p,rule:match.rule,mode:match.mode,config:match.config,log:match.log,taken:match.taken,seen:match.seen,visited:match.visited,checks:match.checks,rev:match.rev};
      return {...n,platinumBlind:{owner:side,frame},log:[{...n.log[0],power:"platinum",platinumEvent:"stop",platinumOwner:side},...n.log.slice(1)]};
    }
    const avail=actualChoices(match);
    const chosen=clean.recruit?avail.recruits.find(m=>m.recruit===clean.recruit&&m.to===clean.to):(clean.activate?avail.powers:avail.normal).find(m=>same(m)&&(!clean.diamondStone||m.diamondKind==="stone"));
    if(!chosen)return null;
    return platinumGuard(match,clean,chosen,random)??kiraPlay(match,clean,random);
  }
  // Rule 7: Epitaph records a concrete intent; a cut is a protected, server-authoritative two-ply sequence.
  function crimsonBudget(p,side){return p.crimson?.charges?.[side]??3;}
  function crimsonCarrier(p,side){return p.board.some(x=>x?.side===side&&x.stand==="crimson"&&!jammed(p,x)&&!p.mute?.ids?.includes(x.id));}
  function crimsonState(p,side,plan,spend=false){return {...p,crimson:{charges:{...p.crimson?.charges,[side]:crimsonBudget(p,side)-(spend?1:0)},plans:{...p.crimson?.plans,[side]:plan??null}}};}
  function crimsonFind(p,plan){if(!plan||!Number.isInteger(plan.from)||!Number.isInteger(plan.to)||p.board[plan.from]?.id!==plan.id||p.board[plan.from]?.side!==p.turn)return null;return legal(p).find(m=>m.from===plan.from&&m.to===plan.to&&m.promotion===(plan.promotion??undefined))??null;}
  function crimsonDanger(p,move){const after=apply(p,move);return !!after.captured||checkSquare(after.position,after.position.turn)!==null;}
  function crimsonStarts(match,normal){
    const p=match.position,side=p.turn,enemy=opposite(side),plan=p.crimson?.plans?.[enemy];
    if(!plan||!crimsonBudget(p,side)||!crimsonCarrier(p,side)||checkSquare(p,side)!==null||erasedReply(p))return [];
    return normal.filter(m=>{
      const carrier=p.board[m.from];if(carrier?.stand!=="crimson"||jammed(p,carrier)||p.mute?.ids?.includes(carrier.id))return false;
      const after=apply(p,m).position,forced=crimsonFind(after,plan);
      if(!forced||checkSquare(after,enemy)!==null||resultFor(after,match.mode))return false;
      // A quiet intent may be useful too, but the original threat must have been real or remain real after preparation.
      const original={...p,turn:enemy,ep:undefined};const threat=crimsonFind(original,plan);
      return crimsonDanger(after,forced)||!!threat&&crimsonDanger(original,threat);
    }).map(m=>({...m,power:"crimson"}));
  }
  function crimsonPlan(m,side,requested){
    const p=m.position;if(p.techniqueRules<7||m.result||m.platinumBlind||m.crimsonWindow||m.extra)return m;
    if(!crimsonCarrier(p,opposite(side)))return p.crimson?.plans?.[side]?{...m,position:crimsonState(p,side,null)}:m;
    const projected={...p,turn:side,ep:undefined,erased:undefined}, candidates=legal(projected);
    let move=requested&&candidates.find(x=>x.from===requested.from&&x.to===requested.to&&x.promotion===(requested.promotion??undefined));
    // Legacy clients and bots have a deterministic fallback; a stale plan is never forced as an illegal move.
    if(!move)move=candidates.slice().sort((a,b)=>Number(crimsonDanger(projected,b))-Number(crimsonDanger(projected,a))||(value[projected.board[b.to]?.kind]??0)-(value[projected.board[a.to]?.kind]??0)||a.from-b.from||a.to-b.to)[0];
    const plan=move?{from:move.from,to:move.to,id:projected.board[move.from].id,...(move.promotion?{promotion:move.promotion}:{})}:null;
    return {...m,position:crimsonState(p,side,plan)};
  }
  function crimsonPass(m,move,owner){
    const p=m.position,side=p.turn;
    let q={...p,turn:owner,ep:undefined,erased:undefined,gerDenied:undefined,halfmove:p.halfmove+1};
    for(const key of ["shield","jam","barrier","mute"]){const x=p[key];if(x?.ttl>1)q[key]={...x,ttl:x.ttl-1};else if(x&&x.ttl===undefined&&x.side===side)q[key]=x;else delete q[key];}
    q=heavenTick(p,q,side,undefined);
    return {...m,position:q,extra:undefined,rev:m.rev+1,log:[{from:move.from,to:move.to,side,number:m.rev+1,techniqueRules:7,crimsonEvent:"immune",crimsonOwner:owner},...m.log].slice(0,8),kiraHistory:kiraFrame(m)};
  }
  function play(match,action,random=Math.random){
    if(action.diamondStone===true&&(!action.activate||match.extra||match.platinumBlind||match.crimsonWindow||!choices(match).powers.some(m=>m.diamondKind==="stone"&&m.from===action.from&&m.to===action.to)))return null;
    const n=playCore(match,action,random);if(!n||!(match.position.techniqueRules>=10))return n;
    const side=match.position.turn,enemy=opposite(side),before=match.position;
    let p=n.position,entry={...n.log[0]};
    const set=(color,change)=>{p={...p,diamond:diamondSet(p,color,change)};};
    const ordinary=!action.activate&&!action.recruit&&!entry.gerEvent&&!entry.kiraEvents?.length&&!entry.platinumEvent&&!entry.crimsonEvent&&!entry.heavenEvent;
    const safe=!n.result&&!n.platinumBlind&&!n.crimsonWindow&&checkSquare(p,"w")===null&&checkSquare(p,"b")===null;
    let changed=false;
    if(action.taunt===true&&ordinary&&!n.extra&&p.turn===enemy&&diamondCarrier(p,enemy)&&diamondBudget(p,enemy).rage==="ready"){
      set(enemy,{rage:"pending"});entry.diamondRage="taunt";changed=true;
    }
    if(match.extra?.diamondRage===true){
      set(side,{rage:"cooldown"});entry.diamondRage="cooldown";changed=true;
    }else if(diamondBudget(before,side).rage==="pending"&&p.turn===enemy&&!n.extra){
      const bonus=safe&&ordinary&&diamondCarrier(p,side)?startBonus(p,{stand:"diamond",diamondRage:true}):null;
      if(bonus){p=bonus.position;n.extra=bonus.phase;set(side,{rage:"active"});entry.diamondRage="bonus";changed=true;}
      else if(ordinary){set(side,{rage:"spent"});entry.diamondRage="blocked";changed=true;}
    }
    if(!n.extra&&p.turn===enemy&&diamondBudget(p,enemy).rage==="cooldown"&&!n.result){
      set(enemy,{rage:"spent"});changed=true;
      if(safe){p={...p,turn:side,ep:undefined,halfmove:p.halfmove+1};entry.diamondRage="skip";}else entry.diamondRage="defend";
    }
    if(!changed)return n;
    const seen={...n.seen},old=positionKey(n.position,legal(n.position));if(seen[old]>0)seen[old]--;
    if(!n.extra){const key=positionKey(p,legal(p));seen[key]=(seen[key]??0)+1;}
    return {...n,position:p,seen,result:n.extra?null:resultFor(p,n.mode),log:[entry,...n.log.slice(1)]};
  }
  function playCore(match,action,random=Math.random){
    if(match.position.techniqueRules>=9&&match.extra?.stand==="cMoon"){
      const chosen=moonOptions(match).find(m=>action.activate===true&&m.from===action.from&&m.to===action.to);
      if(!chosen||match.result)return null;
      const side=match.position.turn,phase=match.extra,dir=chosen.moonChoice;
      const changed=dir==="skip"?{position:{...match.position,turn:opposite(side)}}:dir==="invert"?moonInvert(match.position,side,phase):moonTilt(match.position,side,dir);
      if(!changed)return null;
      const position=changed.position,seen={...match.seen};
      if(dir!=="skip"&&phase.previousKey){if(seen[phase.previousKey]>0)seen[phase.previousKey]--;const key=positionKey(position,legal(position));seen[key]=(seen[key]??0)+1;}
      let result=resultFor(position,match.mode);const key=positionKey(position,legal(position));if(!result&&seen[key]>=3)result={reason:"repeat"};
      const entry={...match.log[0],number:match.rev+1,moonEvent:dir,moonChanged:changed.changed??[],moonConverted:changed.converted};
      if(dir!=="skip")entry.power="cMoon";
      return {...match,position,extra:undefined,seen,result,visited:recordVisits(match.visited,position.board),rev:match.rev+1,log:[entry,...match.log.slice(1)]};
    }
    if(match.position.techniqueRules>=9&&action.activate&&!match.extra&&!match.platinumBlind&&!match.crimsonWindow){
      const start=choices(match).powers.find(m=>m.moonStart&&m.from===action.from&&m.to===action.to&&m.promotion===(action.promotion??undefined));
      if(start){
        const p=match.position,side=p.turn,source=p.board[start.from],victim=p.board[start.to];
        const n=crimsonPlay(match,{...action,activate:false},random);if(!n)return null;
        if(n.result||n.extra||n.position.turn!==opposite(side)||!moonCarrier(n.position,side)||n.log[0]?.gerEvent||n.log[0]?.heavenEvent==="reset"||n.log[0]?.moonEvent||n.log[0]?.kiraEvents?.length||n.log[0]?.platinumEvent)return n;
        const king=n.position.board.findIndex(x=>x?.side===side&&x.kind==="K"),landing=n.position.board.findIndex(x=>x?.id===source.id);
        const phase={stand:"cMoon",from:king,origin:start.from,landing,source:{id:source.id},victim:victim&&victim.side!==side&&start.capture===undefined&&start.promotion===undefined?{id:victim.id,kind:victim.kind,side:victim.side}:null,previousKey:positionKey(n.position,legal(n.position))};
        const waiting={...n,position:{...n.position,turn:side},extra:phase};
        return moonOptions(waiting).length>1?waiting:n;
      }
    }
    return crimsonPlay(match,action,random);
  }
  function crimsonPlay(match,action,random=Math.random){
    if(!(match.position.techniqueRules>=7))return platinumPlay(match,action,random);
    const p=match.position,side=p.turn,enemy=opposite(side),window=match.crimsonWindow;
    if(match.result)return null;
    if(window){
      if(side!==window.owner||action.activate||action.recruit)return null;
      const n=platinumPlay({...match,crimsonWindow:undefined},action,random);if(!n)return null;
      const entry={...n.log[0],crimsonEvent:"result",crimsonOwner:side};
      return crimsonPlan({...n,crimsonWindow:undefined,log:[entry,...n.log.slice(1)]},side,action.intent);
    }
    if(action.activate&&p.board[action.from]?.stand==="crimson"&&!match.platinumBlind){
      const first=choices(match).powers.find(m=>m.power==="crimson"&&m.from===action.from&&m.to===action.to&&m.promotion===(action.promotion??undefined));if(!first)return null;
      const n=platinumPlay(match,{...action,activate:false},random);if(!n)return null;
      // Other stands can interrupt the initial move. Do not spend a charge in that case.
      if(n.result||n.extra||n.position.turn!==enemy||!crimsonCarrier(n.position,side)||checkSquare(n.position,enemy)!==null)return n;
      const forced=crimsonFind(n.position,p.crimson?.plans?.[enemy]);if(!forced)return n;
      const frame={position:match.position,rule:match.rule,mode:match.mode,config:match.config,log:match.log,taken:match.taken,checks:match.checks,rev:match.rev};
      let q;
      if(crimsonDanger(n.position,forced))q=crimsonPass(n,forced,side);
      else {
        // During erased time only the intended ordinary movement survives, not reactive stand effects or awakening.
        const projected=apply(n.position,forced).position;
        q={...n,position:heavenTick(n.position,projected,enemy,undefined),extra:undefined,rev:n.rev+1,log:[{from:forced.from,to:forced.to,side:enemy,number:n.rev+1,techniqueRules:7,crimsonEvent:"forced",crimsonOwner:side},...n.log].slice(0,8),kiraHistory:kiraFrame(n)};
        q.visited=recordVisits(q.visited,q.position.board);
      }
      q.position=crimsonState(crimsonState(q.position,enemy,null),side,null,true);
      if(checkSquare(q.position,side)!==null||checkSquare(q.position,enemy)!==null||!legal(q.position).length)return n;
      q.log=[q.log[0],{...q.log[1],power:"crimson",crimsonEvent:"start",crimsonOwner:side},...q.log.slice(2)];
      q.extra={stand:"crimson"};q.crimsonWindow={owner:side,frame};q.result=null;
      return q;
    }
    const n=platinumPlay(match,action,random);if(!n)return null;
    // A plan is committed only at the end of the actual turn, not during a bonus move or retry.
    if(n.position.turn!==side&&!n.result&&!n.platinumBlind){
      const beforeKey=positionKey(n.position,legal(n.position));const q=crimsonPlan(n,side,action.intent);
      if(q!==n){const key=positionKey(q.position,legal(q.position));if(key!==beforeKey){q.seen={...q.seen};if(q.seen[beforeKey]>0)q.seen[beforeKey]--;q.seen[key]=(q.seen[key]??0)+1;if(q.result?.reason==="repeat"&&q.seen[key]<3)q.result=null;}}return q;
    }
    return n;
  }
  function platinumGuard(match,action,move,random){
    const p=match.position,side=p.turn,enemy=opposite(side);
    if(move.power==="tuskAct4"&&!move.spinCharge)return null;
    if(platinumBudget(p,enemy).guard<1||!platinumCarrier(p,enemy)||checkSquare(p,side)!==null||checkSquare(p,enemy)!==null)return null;
    const {captured}=apply(p,move);
    if(captured?.side===enemy&&["Q","R"].includes(captured.kind))return platinumPass(match,action,platinumSpend(p,enemy,"guard"),"ora",enemy,random);
    return null;
  }
  function targetMap(moves, board2) {
    var _a7, _b, _c;
    const map = {};
    for (const move of moves) {
      const targets = (_b = map[_a7 = move.from]) != null ? _b : map[_a7] = [];
      if (((_c = targets[targets.length - 1]) == null ? void 0 : _c.to) === move.to) continue;
      const mark = stationaryPowers.has(move.power) && !move.spinCharge || ["d4c", "shadowSwap", "kawarimi", "boogieWoogie"].includes(move.power);
      const effects2 = [move.pullTo, move.wallTo].filter((square2) => square2 !== void 0);
      const affected = move.guardIds || move.jamIds;
      if (affected) {
        for (const [square2, piece] of board2.entries()) if (piece && affected.includes(piece.id)) effects2.push(square2);
      }
      targets.push({ to: move.to, ...(move.diamondKind?{power:"diamond",diamondKind:move.diamondKind}:move.power==="tuskAct4"?{power:move.power,spinCharge:!!move.spinCharge}:move.power==="cMoon"&& (move.moonStart||move.moonChoice)?{power:move.power,moonChoice:move.moonChoice,moonStart:!!move.moonStart}:{}), capture: !mark && (move.capture !== void 0 || !!board2[move.to]), mark, portal: move.portal, pullTo: move.pullTo, wallTo: move.wallTo, effects: effects2.length ? effects2 : void 0, promotion: !!move.promotion });
    }
    return map;
  }
  function snapshot(match,side,ready=true,controlsTurn=true){
    const blind=match.platinumBlind,window=match.crimsonWindow;
    if(window&&side!==window.owner&&!match.result){
      const view=actualSnapshot({...window.frame,extra:undefined,result:null},side,false,false);
      return {...view,turn:window.owner,ready,canMove:false,rev:match.rev,targets:{},powerTargets:{},recruitTargets:{},crimsonHidden:true,crimson:{w:crimsonBudget(match.position,"w"),b:crimsonBudget(match.position,"b")}};
    }
    if(blind&&side!==blind.owner&&!match.result){
      const past=platinumPast(match),canMove=match.position.turn===side&&ready&&controlsTurn;
      const view=actualSnapshot(past,side,canMove,controlsTurn);
      return {...view,turn:match.position.turn,ready,canMove,rev:match.rev,check:null,powerTargets:{},recruitTargets:{},extra:undefined,
        platinum:{w:platinumBudget(match.position,"w"),b:platinumBudget(match.position,"b")},platinumHidden:true,platinumWaiting:!canMove};
    }
    return {...actualSnapshot(match,side,ready,controlsTurn),...(match.position.techniqueRules>=6?{platinum:{w:platinumBudget(match.position,"w"),b:platinumBudget(match.position,"b")},platinumCasting:blind?.owner===side}: {}),...(match.position.techniqueRules>=7?{crimson:{w:crimsonBudget(match.position,"w"),b:crimsonBudget(match.position,"b")},epitaph:crimsonCarrier(match.position,side)?match.position.crimson?.plans?.[opposite(side)]:undefined,ownIntent:match.position.crimson?.plans?.[side],crimsonCasting:window?.owner===side}: {})};
  }
  function actualSnapshot(match, side, ready = true, controlsTurn = true) {
    var _a7, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
    const { board: board2, turn, shield, jam, barrier, arena } = match.position;
    const canMove = ready && controlsTurn && side === turn && !match.result && !((_b = (_a7 = match.rule) == null ? void 0 : _a7.draft) == null ? void 0 : _b.turn);
    const { normal, powers, recruits } = canMove ? choices(match) : { normal: [], powers: [], recruits: [] };
    const recruitTargets = {};
    for (const move of recruits) ((_d = recruitTargets[_c = move.recruit]) != null ? _d : recruitTargets[_c] = []).push(move.to);
    return {
      board: board2,
      turn,
      side,
      canMove,
      ready,
      evolution: (_e = match.position.evolution) != null ? _e : 1,
      techniqueRules: match.position.techniqueRules,
      diamondStoneTargets:match.position.techniqueRules>=10?powers.filter(m=>m.diamondKind==="stone").map(({from,to})=>({from,to})):undefined,
      diamond:match.position.techniqueRules>=10?{w:diamondBudget(match.position,"w"),b:diamondBudget(match.position,"b"),stones:match.position.diamond?.stones??[]}:undefined,
      moon:match.position.techniqueRules>=9?{w:moonBudget(match.position,"w"),b:moonBudget(match.position,"b"),threat:match.position.moon?.threat}:undefined,
      spin:match.position.techniqueRules>=8?{w:spinBudget(match.position,"w"),b:spinBudget(match.position,"b"),vortices:match.position.spin?.vortices??[]}:undefined,
      ger: match.position.techniqueRules>=3 ? {w:gerBudget(match.position,"w"),b:gerBudget(match.position,"b")} : undefined,
      gerDenied: match.position.gerDenied,
      heaven: match.position.techniqueRules>=4 ? heavenState(match.position) : undefined,
      kira: match.position.techniqueRules>=5 ? Object.fromEntries(["w","b"].map(color=>{const b=kiraBudget(match.position,color);return [color,{rewinds:b.rewinds,sheerUsed:b.sheerUsed,tank:b.tank,...(color===side?{mine:b.mine}:{})}];})) : undefined,
      log: match.log,
      taken: match.taken,
      check: checkSquare(match.position, turn),
      shield: (shield == null ? void 0 : shield.id) !== void 0 ? board2.findIndex((p) => (p == null ? void 0 : p.id) === shield.id) : null,
      warded: (shield == null ? void 0 : shield.ids) ? board2.flatMap((p, index) => p && shield.ids.includes(p.id) ? [index] : []) : void 0,
      jam: jam ? board2.findIndex((p) => (p == null ? void 0 : p.id) === jam.id) : null,
      statusDurations: { shield: shield == null ? void 0 : shield.ttl, jam: jam == null ? void 0 : jam.ttl, barrier: barrier == null ? void 0 : barrier.ttl },
      muted: board2.flatMap((p, index) => {
        var _a8;
        return p && ((_a8 = match.position.mute) == null ? void 0 : _a8.ids.includes(p.id)) ? [index] : [];
      }),
      jammed: (jam == null ? void 0 : jam.ids) ? board2.flatMap((p, index) => p && jam.ids.includes(p.id) ? [index] : []) : void 0,
      barrier: (_f = barrier == null ? void 0 : barrier.square) != null ? _f : null,
      barriers: barrier == null ? void 0 : barrier.squares,
      solidBarrier: (barrier == null ? void 0 : barrier.solid) ? barrier.square : void 0,
      solidBarriers: match.position.techniqueRules>=10 ? [...new Set([...(barrier?.solid?(barrier.squares??[]):[]),...(match.position.diamond?.stones??[])])] : (barrier == null ? void 0 : barrier.solid) ? barrier.squares : void 0,
      arena,
      erased: erasedReply(match.position),
      recruits: match.position.recruits,
      recruitTargets,
      reserves: { w: (_i = (_h = (_g = match.position.reserve) == null ? void 0 : _g.w) == null ? void 0 : _h.length) != null ? _i : 0, b: (_l = (_k = (_j = match.position.reserve) == null ? void 0 : _j.b) == null ? void 0 : _k.length) != null ? _l : 0 },
      rule: match.rule,
      mode: (_m = match.mode) != null ? _m : "classic",
      config: (_n = normalizeConfig(match.config)) != null ? _n : DEFAULT_CONFIG,
      checks: match.mode === "checks" ? { w: 0, b: 0, ...match.checks } : void 0,
      bastions: match.mode === "bastion" ? bastionSquares(board2) : void 0,
      extra: match.extra?.stand==="cMoon"?{stand:"cMoon",from:match.extra.from}:match.extra,
      result: match.result,
      targets: targetMap(normal, board2),
      powerTargets: targetMap(powers, board2),
      rev: match.rev
    };
  }
  var value = { P: 1, N: 3.2, B: 3.3, R: 5, Q: 9, K: 0 };
  var BOT_LEVELS = {
    easy: { name: "\u041B\u0451\u0433\u043A\u0438\u0439", copy: "\u0411\u043E\u0442 \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u0438\u0437 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u0438\u0445 \u043F\u043E\u0445\u043E\u0436\u0438\u0445 \u0445\u043E\u0434\u043E\u0432 \u0438 \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0431\u043E\u043B\u044C\u0448\u0435 \u0448\u0430\u043D\u0441\u043E\u0432 \u043D\u0430 \u043E\u0448\u0438\u0431\u043A\u0443." },
    normal: { name: "\u0421\u0440\u0435\u0434\u043D\u0438\u0439", copy: "\u0411\u043E\u0442 \u043E\u0446\u0435\u043D\u0438\u0432\u0430\u0435\u0442 \u0432\u0437\u044F\u0442\u0438\u044F, \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u044C \u0444\u0438\u0433\u0443\u0440 \u0438 \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u043F\u043E\u0431\u0435\u0434\u044B." },
    hard: { name: "\u0421\u043B\u043E\u0436\u043D\u044B\u0439", copy: "\u0411\u043E\u0442 \u0441\u0440\u0430\u0432\u043D\u0438\u0432\u0430\u0435\u0442 \u0441\u0438\u043B\u044C\u043D\u044B\u0435 \u0445\u043E\u0434\u044B \u0438 \u043F\u0440\u043E\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442 \u0432\u0435\u0440\u043E\u044F\u0442\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430." }
  };
  function botPiecePosition(piece, square) {
    if (!piece || !Number.isInteger(square)) return 0;
    const rank = piece.side === "w" ? rankOf(square) : 7 - rankOf(square);
    const central = 7 - Math.abs(fileOf(square) - 3.5) - Math.abs(rankOf(square) - 3.5);
    if (piece.kind === "N" || piece.kind === "B") return central * 0.075 + (rank > 0 ? 0.24 : 0);
    if (piece.kind === "P") return rank * 0.08 + central * 0.045;
    if (piece.kind === "Q") return central * 0.025;
    return 0;
  }
  function forecast(match, side) {
    var _a7, _b, _c, _d;
    if (!match) return -1e4;
    if (match.result) return match.result.winner ? match.result.winner === side ? 1e4 : -1e4 : 0;
    let score = 0;
    for (const [square, piece] of match.position.board.entries()) {
      if (piece) score += (piece.side === side ? 1 : -1) * (value[piece.kind] + (piece.stand ? 0.65 : 0) + botPiecePosition(piece, square));
    }
    for (const color of ["w", "b"]) {
      const sign = color === side ? 1 : -1;
      score += sign * ((_b = (_a7 = match.checks) == null ? void 0 : _a7[color]) != null ? _b : 0) * 2;
      score += sign * ((_d = (_c = match.position.recruits) == null ? void 0 : _c[color]) != null ? _d : []).reduce((total, kind) => total + value[kind] * 0.6, 0);
    }
    return score;
  }
  var BOT_STYLES = {
    balanced: { name: "\u0421\u0431\u0430\u043B\u0430\u043D\u0441\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439", capture: 2, risk: 1.45, power: -0.8, check: 0.7 },
    aggressive: { name: "\u0410\u0433\u0440\u0435\u0441\u0441\u0438\u0432\u043D\u044B\u0439", capture: 2.8, risk: 1.05, power: -0.8, check: 1.6 },
    cautious: { name: "\u041E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u044B\u0439", capture: 1.7, risk: 2.25, power: -0.8, check: 0.5 },
    technique: { name: "\u041B\u044E\u0431\u0438\u0442\u0435\u043B\u044C \u0442\u0435\u0445\u043D\u0438\u043A", capture: 2, risk: 1.45, power: 1.8, check: 0.7 }
  };
  function botMove(match, random = Math.random, level = "normal", style = "balanced", allowed = () => true) {
    var _a7;
    if(match.extra?.stand==="cMoon"){
      const side=match.position.turn,opts=moonOptions(match).filter(allowed);
      const score=m=>{const q=m.moonChoice==="invert"?moonInvert(match.position,side,match.extra):m.moonChoice==="skip"?{position:{...match.position,turn:opposite(side)}}:moonTilt(match.position,side,m.moonChoice);if(!q)return -Infinity;const p=q.position;return p.board.reduce((n,x)=>n+(x?(x.side===side?1:-1)*value[x.kind]:0),0)+(checkSquare(p,opposite(side))!==null?2:0)+(m.moonChoice==="skip"?0.25:0)+random()*.1;};
      const best=opts.map(m=>({m,score:score(m)})).sort((a,b)=>b.score-a.score)[0]?.m;return best?{from:best.from,to:best.to,activate:true}:undefined;
    }
    if(match.platinumBlind&&match.position.turn!==match.platinumBlind.owner){
      const past=platinumPast(match);past.position={...past.position,techniqueRules:5};
      return botMove(past,random,level,style,m=>!m.power&&!m.recruit&&allowed(m));
    }
    if(match.position.techniqueRules>=5&&match.position.kira) {
      const enemy=opposite(match.position.turn),b=kiraBudget(match.position,enemy);
      match={...match,kiraHistory:match.kiraHistory?{...match.kiraHistory,position:{...match.kiraHistory.position,kira:undefined}}:undefined,position:{...match.position,kira:kiraSet(match.position,enemy,{...b,mine:null,armed:true})}};
    }
    const { normal, powers, recruits } = choices(match);
    const weights = hasOwn(BOT_STYLES, style) ? BOT_STYLES[style] : BOT_STYLES.balanced;
    const ranked = [];
    for (const move of [...normal, ...powers, ...recruits]) {
      if (!allowed(move)) continue;
      const { position, moved: moved2, captured,spinLosses } = apply(match.position, move);
      const stationary = stationaryPowers.has(move.power)&&!move.spinCharge&&!move.moonStart;
      const end2 = stationary ? move.from : move.to;
      const center2 = 7 - Math.abs(fileOf(end2) - 3.5) - Math.abs(rankOf(end2) - 3.5);
      const check = checkSquare(position, position.turn) !== null;
      const underAttack = attacked(position.board, end2, position.turn, position);
      let score = center2 * 0.16 + random() * (level === "easy" ? 3.2 : 1.25);
      if(spinLosses)score-=spinLosses.reduce((v,x)=>v+(value[x.kind]??0)*3,0);
      if(match.position.techniqueRules>=4 && !check && heavenBonus(match.position,heavenTick(match.position,position,match.position.turn,match.extra),move,match)) score+=2.4;
      const reaction=gerReaction(match,move,position,captured);
      if(reaction) score-=reaction.kind==="zero" ? (captured ? value[captured.kind]*weights.capture : 0)+3 : 2;
      if(!reaction && gerLoop(match.position,position,move,captured)) score+=1.2;
      if (level !== "easy") {
        const original = match.position.board[move.from];
        const actual = position.board.findIndex((piece) => piece && piece.id === moved2.id);
        if (original && actual >= 0) score += 1.8 * (botPiecePosition(position.board[actual], actual) - botPiecePosition(original, move.from));
      }
      if (!reaction && modeVictory(position, move, match.mode, countChecks(match, moved2.side, check))) score += 2e3;
      if (match.mode === "checks" && check) score += 2;
      if (match.mode === "bastion" && (captured == null ? void 0 : captured.kind) === "R" && [0, 7, 56, 63].includes(captured.id)) score += 4;
      if (match.mode === "summit" && moved2.kind === "K" && !stationary) score += center2 * 0.35;
      if (match.mode === "race" && moved2.kind === "P" && !stationary) score += (moved2.side === "w" ? rankOf(end2) : 7 - rankOf(end2)) * 0.28;
      if (captured) score += value[captured.kind] * weights.capture + (captured.stand ? 1.5 : 0);
      if (underAttack) score -= value[moved2.kind] * weights.risk;
      if (move.recruit) score += value[move.recruit] * 0.38 + 1.35;
      if (move.promotion) score += value[move.promotion];
      if (move.rookFrom !== void 0) score += 1.7;
      if (check && !reaction) score += ((_a7 = resultFor(position, match.mode)) == null ? void 0 : _a7.reason) === "mate" ? 1e3 : weights.check;
      if (move.power) {
        score += weights.power;
        if(move.sheer)score+=2.5;
        if(move.power==="tuskAct4")score+=move.spinCharge?2:4;
        if(move.moonStart)score+=1.3;
        if(move.power==="platinum"&&match.position.techniqueRules>=6)score+=3;
        if (move.power === "world" && !check && timeBonus(position, move)) score += 2.4;
        if (move.power === "crimson" && !check && legal({ ...position, erased: moved2.side }).length) score += match.position.techniqueRules>=7 ? 6 : underAttack ? 2.7 : 1.2;
        if(move.diamondKind==="revive")score+=value[match.position.diamond.last.victim.kind]*2.2;
        if(move.diamondKind==="restore")score+=0.7;
        if(move.diamondKind==="stone")score+=1.3;
        if (move.power === "diamond" && !move.diamondKind && position.board[move.to] && attacked(position.board, move.to, position.turn, position)) score += value[position.board[move.to].kind] * 0.53;
        if (move.pullTo !== void 0 && attacked(position.board, move.pullTo, match.position.turn, position)) score += value[position.board[move.pullTo].kind] * 0.43;
        if (move.power === "echoes") score += value[position.board[move.to].kind] * 0.32;
        if (["gold", "arise"].includes(move.power) && !attacked(position.board, move.to, position.turn, position)) score += 1.8;
        if (move.power === "shadowOath") score += 2.4;
        if (move.power === "reforge") score += 2;
        if (move.power === "domain") score += 0.22 * move.guardIds.length;
        if (move.power === "mirror") score += 1.75;
        if (move.power === "hierophant" || move.power === "stone") {
          const blocked = legal({ ...position, barrier: void 0 }).filter((reply) => !canLand(position, reply.to)).length;
          score += Math.min(1.7, blocked * 0.65);
        }
      }
      ranked.push({ action: { from: move.from, to: move.to, promotion: move.promotion, activate: !!move.power, recruit: move.recruit, ...(move.diamondKind==="stone"?{diamondStone:true}:{}) }, score });
    }
    ranked.sort((a, b) => b.score - a.score);
    const best = ranked[0];
    if (!best || best.score >= 900) return best == null ? void 0 : best.action;
    if (level === "easy") {
      const options = ranked.slice(0, 7).filter((candidate) => candidate.score >= best.score - 5);
      return choose(options, random).action;
    }
    if (level !== "hard") return best.action;
    const side = match.position.turn;
    let selected = best.action, highest = -Infinity;
    const noAwakening = () => 1;
    for (const { action, score } of ranked.slice(0, 8)) {
      let next = play(match, action, noAwakening);
      if (next && !next.result && next.position.turn === side) {
        const bonus = botMove(next, () => 0.5, "normal", style);
        if (bonus) next = play(next, bonus, noAwakening);
      }
      let worst = forecast(next, side);
      if (next && !next.result && next.position.turn !== side) {
        const replies = [botMove(next, () => 0.5, "normal", "balanced"), botMove(next, () => 0.5, "normal", "aggressive")].filter(Boolean);
        if (replies.length) worst = Math.min(...replies.map((reply) => forecast(play(next, reply, noAwakening), side)));
      }
      const estimate = worst + score * 0.32;
      if (estimate > highest) {
        selected = action;
        highest = estimate;
      }
    }
    return selected;
  }

  // public/branch-threats.js
  var kinds = { K: "\u043A\u043E\u0440\u043E\u043B\u044C", Q: "\u0444\u0435\u0440\u0437\u044C", R: "\u043B\u0430\u0434\u044C\u044F", B: "\u0441\u043B\u043E\u043D", N: "\u043A\u043E\u043D\u044C", P: "\u043F\u0435\u0448\u043A\u0430" };
  function threats(position) {
    const values = /* @__PURE__ */ new Map();
    position.board.forEach((piece, square) => {
      if (piece && attacked(position.board, square, piece.side === "w" ? "b" : "w", position)) {
        values.set(piece.side + piece.kind + square, { kind: piece.kind, name: kinds[piece.kind] + " " + squareName(square) });
      }
    });
    return values;
  }
  function explainBranch(before, after) {
    const old = threats(before.position), next = threats(after.position);
    const difference = (left, right) => [...left.entries()].filter(([id]) => !right.has(id)).map(([, value2]) => value2).sort((a, b) => "KQRBNP".indexOf(a.kind) - "KQRBNP".indexOf(b.kind)).slice(0, 2).map((item) => item.name).join(", ");
    const added = difference(next, old), cleared = difference(old, next);
    return [added && "\u0422\u0435\u043F\u0435\u0440\u044C \u043F\u043E\u0434 \u0443\u0434\u0430\u0440\u043E\u043C \u2014 " + added + ".", cleared && "\u0422\u043E\u043B\u044C\u043A\u043E \u0432 \u043F\u0440\u0435\u0436\u043D\u0435\u0439 \u043F\u043E\u0437\u0438\u0446\u0438\u0438 \u043F\u043E\u0434 \u0443\u0434\u0430\u0440\u043E\u043C \u2014 " + cleared + "."].filter(Boolean).join(" ") || "\u041D\u0430\u0431\u043E\u0440 \u0430\u0442\u0430\u043A\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u0444\u0438\u0433\u0443\u0440 \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0435\u0442.";
  }

  // src/fame.js
  var FAME_SLOTS = {
    move: "\u0421\u043B\u0435\u0434 \u0445\u043E\u0434\u0430",
    selection: "\u0412\u044B\u0431\u043E\u0440 \u0444\u0438\u0433\u0443\u0440\u044B",
    board: "\u0420\u0430\u043C\u043A\u0430 \u0434\u043E\u0441\u043A\u0438",
    badge: "\u0417\u043D\u0430\u043A \u0438\u0433\u0440\u043E\u043A\u0430",
    capture: "\u042D\u0444\u0444\u0435\u043A\u0442 \u0432\u0437\u044F\u0442\u0438\u044F",
    rift: "\u0422\u0435\u043C\u0430 \xAB\u0420\u0430\u0437\u043B\u043E\u043C\u0430\xBB"
  };
  var FAME_REWARDS = [
    { id: "mint", slot: "move", trophies: 10, name: "\u041C\u044F\u0442\u043D\u044B\u0439 \u0441\u043B\u0435\u0434", copy: "\u0411\u0438\u0440\u044E\u0437\u043E\u0432\u044B\u0439 \u0441\u043B\u0435\u0434 \u043D\u0430 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u0442\u0432\u043E\u0435\u0433\u043E \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u0445\u043E\u0434\u0430." },
    { id: "ember-sand", slot: "board", trophies: 10, name: "\u0422\u0451\u043F\u043B\u044B\u0439 \u0431\u0430\u0437\u0430\u043B\u044C\u0442", copy: "\u042F\u043D\u0442\u0430\u0440\u043D\u044B\u0439 \u043E\u0431\u043E\u0434 \u0438 \u0431\u043E\u043B\u0435\u0435 \u0433\u043B\u0443\u0431\u043E\u043A\u0438\u0435 \u0446\u0432\u0435\u0442\u0430 \u0434\u043E\u0441\u043A\u0438." },
    { id: "pulse", slot: "selection", trophies: 20, name: "\u041F\u0443\u043B\u044C\u0441", copy: "\u0411\u0438\u0440\u044E\u0437\u043E\u0432\u0430\u044F \u043F\u0443\u043D\u043A\u0442\u0438\u0440\u043D\u0430\u044F \u0440\u0430\u043C\u043A\u0430 \u043D\u0430 \u043A\u043B\u0435\u0442\u043A\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u044B." },
    { id: "ember", slot: "move", trophies: 30, name: "\u042F\u043D\u0442\u0430\u0440\u043D\u044B\u0435 \u0438\u0441\u043A\u0440\u044B", copy: "\u0422\u0451\u043F\u043B\u0430\u044F \u0432\u0441\u043F\u044B\u0448\u043A\u0430 \u043F\u043E\u0434 \u0444\u0438\u0433\u0443\u0440\u043E\u0439 \u043F\u043E\u0441\u043B\u0435 \u0442\u0432\u043E\u0435\u0433\u043E \u0445\u043E\u0434\u0430." },
    { id: "ripple", slot: "move", trophies: 30, name: "\u0412\u043E\u043B\u043D\u0430 \u0432\u0440\u0435\u043C\u0435\u043D\u0438", copy: "\u0413\u043E\u043B\u0443\u0431\u0430\u044F \u0434\u0443\u0433\u0430 \u043D\u0430 \u0438\u0441\u0445\u043E\u0434\u043D\u043E\u0439 \u0438 \u0446\u0435\u043B\u0435\u0432\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u0445\u043E\u0434\u0430." },
    { id: "shard-capture", slot: "capture", trophies: 30, name: "\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440", copy: "\u041F\u0440\u0438 \u0432\u0437\u044F\u0442\u0438\u0438 \u0432\u043E\u043A\u0440\u0443\u0433 \u0446\u0435\u043B\u0438 \u0440\u0430\u0437\u043B\u0435\u0442\u0430\u044E\u0442\u0441\u044F \u0445\u043E\u043B\u043E\u0434\u043D\u044B\u0435 \u043E\u0441\u043A\u043E\u043B\u043A\u0438. \u0412 \u043A\u043E\u043D\u0446\u0435 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043A\u043E\u043D\u0442\u0443\u0440 \u043A\u043B\u0435\u0442\u043A\u0438." },
    { id: "rift-dawn", slot: "rift", trophies: 30, name: "\u0420\u0430\u0441\u0441\u0432\u0435\u0442 \u0432 \u0420\u0430\u0437\u043B\u043E\u043C\u0435", copy: "\u0420\u043E\u0437\u043E\u0432\u044B\u0439 \u043A\u0430\u043C\u0435\u043D\u044C \u0438 \u0441\u043B\u0438\u0432\u043E\u0432\u044B\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u043D\u0430 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u0434\u043E\u0441\u043A\u0435 \xAB\u0420\u0430\u0437\u043B\u043E\u043C\u0430\xBB, \u0432 \u0442\u043E\u043C \u0447\u0438\u0441\u043B\u0435 \u0432 3D." },
    { id: "orbit", slot: "selection", trophies: 60, name: "\u041E\u0440\u0431\u0438\u0442\u0430", copy: "\u0424\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u0432\u043E\u043A\u0440\u0443\u0433 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u044B." },
    { id: "crescent", slot: "badge", trophies: 60, name: "\u041F\u043E\u043B\u0443\u043C\u0435\u0441\u044F\u0446", copy: "\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0441\u0435\u0440\u043F \u0440\u044F\u0434\u043E\u043C \u0441 \u0430\u0432\u0430\u0442\u0430\u0440\u043E\u043C. \u0415\u0433\u043E \u0432\u0438\u0434\u043D\u043E \u0438 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0443." },
    { id: "sunset", slot: "board", trophies: 80, name: "\u0417\u0430\u043A\u0430\u0442\u043D\u0430\u044F \u0440\u0430\u043C\u043A\u0430", copy: "\u0420\u043E\u0437\u043E\u0432\u043E\u0435 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435 \u043F\u043E \u043A\u0440\u0430\u044F\u043C \u0434\u043E\u0441\u043A\u0438." },
    { id: "glacier", slot: "board", trophies: 100, name: "\u041B\u0435\u0434\u044F\u043D\u0430\u044F \u0440\u0430\u043C\u043A\u0430", copy: "\u0425\u043E\u043B\u043E\u0434\u043D\u043E\u0435 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435 \u043F\u043E \u043A\u0440\u0430\u044F\u043C \u0434\u043E\u0441\u043A\u0438." },
    { id: "comet-mark", slot: "badge", trophies: 130, name: "\u041A\u043E\u043C\u0435\u0442\u043D\u044B\u0439 \u0437\u043D\u0430\u043A", copy: "\u0413\u043E\u043B\u0443\u0431\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430 \u0440\u044F\u0434\u043E\u043C \u0441 \u0430\u0432\u0430\u0442\u0430\u0440\u043E\u043C. \u0415\u0451 \u0432\u0438\u0434\u043D\u043E \u0438 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0443." },
    { id: "royal", slot: "badge", trophies: 160, name: "\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0441\u043A\u0430\u044F \u043F\u0435\u0447\u0430\u0442\u044C", copy: "\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u043C\u0435\u0442\u043A\u0430 \u0432\u043E\u043A\u0440\u0443\u0433 \u0430\u0432\u0430\u0442\u0430\u0440\u0430. \u0415\u0451 \u0432\u0438\u0434\u043D\u043E \u0438 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0443." },
    { id: "nova", slot: "move", trophies: 250, name: "\u041D\u043E\u0432\u0430\u044F \u0437\u0432\u0435\u0437\u0434\u0430", copy: "\u0420\u0430\u0434\u0443\u0436\u043D\u043E\u0435 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435 \u043F\u043E\u0434 \u0444\u0438\u0433\u0443\u0440\u043E\u0439 \u043F\u043E\u0441\u043B\u0435 \u0442\u0432\u043E\u0435\u0433\u043E \u0445\u043E\u0434\u0430." }
  ];
  var fameById = new Map(FAME_REWARDS.map((reward) => [reward.id, reward]));
  var blankWardrobe = { move: "none", selection: "none", board: "none", badge: "none" };
  function normalizeWardrobe(value2) {
    var _a3;
    if (!value2 || typeof value2 !== "object" || Array.isArray(value2)) return null;
    const wardrobe = { ...blankWardrobe };
    for (const [slot, reward] of Object.entries(value2)) {
      if (!Object.prototype.hasOwnProperty.call(FAME_SLOTS, slot) || reward !== "none" && ((_a3 = fameById.get(reward)) == null ? void 0 : _a3.slot) !== slot) return null;
      if (reward !== "none" || slot in blankWardrobe) wardrobe[slot] = reward;
    }
    return wardrobe;
  }
  function readFameWardrobe(value2, legacyEffect) {
    if (typeof value2 === "string") {
      try {
        value2 = JSON.parse(value2);
      } catch {
        value2 = null;
      }
    }
    const saved = normalizeWardrobe(value2);
    if (saved) return saved;
    const wardrobe = { ...blankWardrobe };
    const legacy = fameById.get(legacyEffect);
    if (legacy) wardrobe[legacy.slot] = legacy.id;
    return wardrobe;
  }

  // src/timeline.js
  var noAwakening = () => 1;
  var timelinePieceValue = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 0 };
  var sameTimelineMove = (a, b) => a.from === b.from && a.to === b.to && a.promotion === b.promotion;
  var present = (game2) => game2.history[game2.history.length - 1];
  var TIMELINE_VARIANTS = {
    duel: { name: "\u0414\u0443\u044D\u043B\u044C \u0432\u0435\u0442\u043E\u043A", detail: "\u041F\u043E \u043E\u0434\u043D\u043E\u043C\u0443 \u043F\u0440\u044B\u0436\u043A\u0443 \u043D\u0430 \u0441\u0442\u043E\u0440\u043E\u043D\u0443. \u0421\u0440\u0430\u0437\u0443 \u043F\u043E\u0441\u043B\u0435 \u043F\u0440\u044B\u0436\u043A\u0430 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0442\u0440\u0430\u0442\u0438\u0442\u044C \u0441\u0432\u043E\u0439 \u0437\u0430\u0440\u044F\u0434 \u0438 \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u0430\u0442\u044C \u043E\u0442\u0432\u0435\u0442 \u0432 \u043F\u0440\u0435\u0436\u043D\u0435\u0439 \u0432\u0435\u0442\u043A\u0435.", distances: [2, 4], charge: 1 },
    classic: { name: "\u0420\u0430\u0437\u043B\u043E\u043C", detail: "\u041F\u043E \u043E\u0434\u043D\u043E\u043C\u0443 \u043F\u0440\u044B\u0436\u043A\u0443 \u043D\u0430 \u0441\u0442\u043E\u0440\u043E\u043D\u0443. \u041C\u043E\u0436\u043D\u043E \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043D\u0430 \u043E\u0434\u0438\u043D \u0438\u043B\u0438 \u0434\u0432\u0430 \u043F\u043E\u043B\u043D\u044B\u0445 \u0445\u043E\u0434\u0430.", distances: [2, 4], charge: true },
    cascade: { name: "\u041A\u0430\u0441\u043A\u0430\u0434", detail: "\u041F\u043E \u0434\u0432\u0430 \u043F\u0440\u044B\u0436\u043A\u0430. \u041C\u043E\u0436\u043D\u043E \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043D\u0430 \u043E\u0434\u0438\u043D, \u0434\u0432\u0430 \u0438\u043B\u0438 \u0442\u0440\u0438 \u043F\u043E\u043B\u043D\u044B\u0445 \u0445\u043E\u0434\u0430 \u0438 \u043F\u0435\u0440\u0435\u043F\u0438\u0441\u0430\u0442\u044C \u043F\u0430\u0440\u0442\u0438\u044E \u0441\u043D\u043E\u0432\u0430.", distances: [2, 4, 6], charge: 2 },
    echo: { name: "\u042D\u0445\u043E", detail: "\u041F\u043E \u043E\u0434\u043D\u043E\u043C\u0443 \u043F\u0440\u044B\u0436\u043A\u0443. \u041A\u043B\u0435\u0442\u043A\u0430 \u043E\u0442\u043C\u0435\u043D\u0451\u043D\u043D\u043E\u0433\u043E \u0445\u043E\u0434\u0430 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u043E\u0442\u0432\u0435\u0442 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430. \u041E\u043D \u043C\u043E\u0436\u0435\u0442 \u043E\u0431\u043E\u0439\u0442\u0438 \u0435\u0451 \u043F\u0440\u044B\u0436\u043A\u043E\u043C \u0438\u043B\u0438 \u0432\u0441\u0442\u0430\u0442\u044C \u043D\u0430 \u043D\u0435\u0451, \u0435\u0441\u043B\u0438 \u0434\u0440\u0443\u0433\u0438\u0445 \u0445\u043E\u0434\u043E\u0432 \u043D\u0435\u0442.", distances: [2, 4], charge: true },
    paradox: { name: "\u041F\u0430\u0440\u0430\u0434\u043E\u043A\u0441", detail: "\u041F\u043E \u0434\u0432\u0430 \u043F\u0440\u044B\u0436\u043A\u0430. \u0412\u0435\u0440\u043D\u0438\u0441\u044C \u0432 \u0441\u0432\u043E\u0451 \u043F\u0440\u043E\u0448\u043B\u043E\u0435 \u0438\u043B\u0438 \u043E\u0436\u0438\u0432\u0438 \u043E\u0434\u043D\u0443 \u0438\u0437 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0445 \u043F\u043E\u0437\u0438\u0446\u0438\u0439 \u0430\u0440\u0445\u0438\u0432\u0430, \u0433\u0434\u0435 \u0445\u043E\u0434 \u0431\u044B\u043B \u0437\u0430 \u0442\u043E\u0431\u043E\u0439.", distances: [2, 4], charge: 2 }
  };
  function newTimeline(variant = "classic") {
    const { charge } = TIMELINE_VARIANTS[variant];
    return { variant, id: 1, history: [newMatch()], archives: [], charges: { w: charge, b: charge }, echo: null };
  }
  function timelineJumpPoints(game2) {
    const { position: { turn }, result } = present(game2);
    if (result || !game2.charges[turn]) return [];
    return TIMELINE_VARIANTS[game2.variant].distances.map((distance) => game2.history.length - 1 - distance).filter((index) => index >= 0);
  }
  function archiveJumpPoints(game2) {
    const { position: { turn }, result } = present(game2);
    if (result || !game2.charges[turn]) return /* @__PURE__ */ new Map();
    if (game2.variant === "duel") {
      const reply = game2.counterJump;
      return (reply == null ? void 0 : reply.side) === turn ? /* @__PURE__ */ new Map([[reply.branch, [reply.index]]]) : /* @__PURE__ */ new Map();
    }
    if (game2.variant !== "paradox") return /* @__PURE__ */ new Map();
    return new Map(game2.archives.map(({ id, history: history2, fork }) => {
      const points = [];
      for (let index = history2.length - 1; index > fork && points.length < 2; index--) {
        const match = history2[index];
        if (match.position.turn === turn && !match.result && !game2.history.includes(match)) points.push(index);
      }
      return [id, points];
    }));
  }
  function timelineChoices(game2, jump2 = null, branch = null) {
    var _a3, _b;
    if (jump2 === null) {
      const normal = choices(present(game2)).normal;
      if (game2.echo === null) return normal;
      const unblocked = normal.filter((move) => move.to !== game2.echo);
      return unblocked.length ? unblocked : normal;
    }
    const past = branch === null ? timelineJumpPoints(game2).includes(jump2) ? game2.history : null : ((_a3 = archiveJumpPoints(game2).get(branch)) == null ? void 0 : _a3.includes(jump2)) ? game2.archives.find((archive) => archive.id === branch).history : null;
    if (!past) return [];
    const pastMove = (_b = past[jump2 + 1]) == null ? void 0 : _b.log[0];
    return choices(past[jump2]).normal.filter((move) => !pastMove || !sameTimelineMove(move, pastMove));
  }
  function playTimeline(game2, action, jump2 = null, branch = null) {
    const move = timelineChoices(game2, jump2, branch).find((move2) => sameTimelineMove(move2, action));
    if (!move) return null;
    if (jump2 === null) {
      const next2 = play(present(game2), move, noAwakening);
      return { ...game2, history: [...game2.history, next2], echo: null, counterJump: null };
    }
    const source = branch === null ? game2.history : game2.archives.find((archive) => archive.id === branch).history;
    const past = source[jump2];
    const next = play(past, move, noAwakening);
    const side = past.position.turn;
    let fork = Math.min(jump2, game2.history.length - 1);
    while (game2.history[fork] !== source[fork]) fork--;
    const nextTurn = next.position.turn;
    const replyIndex = jump2 + 1;
    const canCounter = game2.variant === "duel" && branch === null && game2.charges[nextTurn] && !next.result && choices(game2.history[replyIndex]).normal.some((reply) => {
      var _a3, _b;
      return !sameTimelineMove(reply, (_b = (_a3 = game2.history[replyIndex + 1]) == null ? void 0 : _a3.log[0]) != null ? _b : {});
    });
    return {
      ...game2,
      id: game2.id + 1,
      history: [...source.slice(0, jump2 + 1), next],
      archives: [...game2.archives, { id: game2.id, match: present(game2), history: game2.history, fork }],
      charges: { ...game2.charges, [side]: Number(game2.charges[side]) - 1 || false },
      echo: game2.variant === "echo" && !next.result ? game2.history[jump2 + 1].log[0].to : null,
      counterJump: canCounter ? { side: nextTurn, branch: game2.id, index: replyIndex } : null,
      lastFork: { from: branch != null ? branch : game2.id, archived: game2.id, to: game2.id + 1, index: jump2, fork }
    };
  }
  function previewTimelineJump(game2, action, jump2, branch = null) {
    if (!Number.isInteger(jump2)) return null;
    const next = playTimeline(game2, action, jump2, branch);
    return next ? { match: present(next), charges: next.charges, route: next.lastFork, counter: next.counterJump } : null;
  }
  function replayTimeline(variant, moves2) {
    let game2 = newTimeline(variant);
    for (const move of moves2) {
      if (!move || typeof move !== "object") return null;
      if (move.branch != null && (!Number.isInteger(move.jump) || !Number.isInteger(move.branch))) return null;
      game2 = playTimeline(game2, move, move.jump, move.branch);
      if (!game2) return null;
    }
    return game2;
  }
  function timelineBalance(match, side) {
    if (match.result) return match.result.winner ? match.result.winner === side ? 100 : -100 : 0;
    return match.position.board.reduce((sum, piece) => piece ? sum + (piece.side === side ? 1 : -1) * timelinePieceValue[piece.kind] : sum, 0);
  }
  function timelineBot(game2, random = Math.random) {
    var _a3, _b, _c;
    const current = present(game2);
    const action = (_a3 = botMove(current, random, "normal", "balanced", (move) => game2.echo === null || move.to !== game2.echo)) != null ? _a3 : botMove(current, random);
    if (!action) return null;
    const side = current.position.turn;
    let best = { action, jump: null };
    let score = timelineBalance(play(current, action, noAwakening), side) + 3;
    const candidates = timelineJumpPoints(game2).map((jump2) => ({ jump: jump2, branch: null, source: game2.history }));
    const archivePoints = archiveJumpPoints(game2);
    for (const { id, history: history2 } of game2.archives) {
      for (const jump2 of (_b = archivePoints.get(id)) != null ? _b : []) candidates.push({ jump: jump2, branch: id, source: history2 });
    }
    for (const { jump: jump2, branch, source } of candidates) {
      const past = source[jump2];
      const cancelled = (_c = source[jump2 + 1]) == null ? void 0 : _c.log[0];
      const alternative = botMove(past, random, "normal", "balanced", (move) => !cancelled || !sameTimelineMove(move, cancelled));
      if (!alternative) continue;
      const gain = timelineBalance(play(past, alternative, noAwakening), side);
      if (gain <= score) continue;
      best = { action: alternative, jump: jump2, branch };
      score = gain;
    }
    return best;
  }

  // public/action-timing.js
  var captureContact = 165;
  var timeLock = 142;
  var timeRelease = 110;
  var powerContact = {
    tuskAct4:147,
    crimson: 105,
    diamond: 165,
    zipper: 205,
    shadowOath: 175,
    gold: 190
  };

  // public/power-sound.js
  var powerSounds = {
    tuskAct4:[295,1190,478,147,"air"],
    killerQueen: [165,740,222,101,"spark"],
    purpleHaze: [135,295,181,155,"air"],
    bitesTheDust: [490,267,715,132,"glass"],
    goldRequiem: [368,736,1104,170,"glass"],
    kamui: [212,477,913,141,"air"],
    amaterasu: [99,405,240,181,"stone"],
    cleave: [780,260,390,82,"spark"],
    cursedSpeech: [280,190,420,120,"air"],
    madeInHeaven: [330,960,640,86,"air"],
    whitesnake: [230,480,155,122,"glass"],
    softWet: [440,880,550,145,"glass"],
    kageBunshin: [248,570,320,100,"air"],
    kawarimi: [390,210,735,107,"air"],
    sharingan: [510,765,290,117,"glass"],
    domainExpansion: [142,420,710,160,"glass"],
    blackFlash: [180,1220,250,77,"spark"],
    boogieWoogie: [590,300,910,85,"stone"],
    transmutation: [190,670,820,142,"stone"],
    philosopherStone: [260,520,1040,165,"glass"],
    deconstruction: [125,340,185,113,"stone"],
    rasengan: [245, 780, 366, 140, "air"],
    chidori: [720, 1340, 380, 95, "spark"],
    infinity: [410, 820, 615, 170, "glass"],
    flameAlchemy: [190, 540, 230, 130, "stone"],
    cMoon: [640, 210, 320, 160, "glass"],
    stormVault: [173, 1047, 301, 98, "spark"],
    moonSeal: [281, 563, 422, 113, "glass"],
    platinum: [187, 916, 231, 82, "air"],
    hand: [466, 277, 156, 108, "air"],
    d4c: [352, 703, 527, 99, "glass"],
    echoes: [523, 315, 203, 140, "stone"],
    hierophant: [162, 393, 327, 126, "stone"],
    shadow: [289, 613, 192, 91, "air"],
    smoke: [213, 474, 349, 120, "air"],
    shadowSwap: [397, 264, 792, 112, "air"],
    recall: [585, 478, 957, 135, "glass"],
    repulsion: [226, 498, 183, 103, "spark"],
    domain: [294, 440, 588, 148, "glass"],
    mirror: [784, 536, 802, 130, "glass"],
    reforge: [205, 640, 988, 134, "stone"],
    stone: [118, 198, 104, 150, "stone"],
    spring: [316, 672, 532, 97, "spark"],
    retreat: [477, 315, 374, 136, "air"],
    trail: [257, 590, 637, 157, "spark"],
    anchor: [109, 238, 338, 106, "stone"],
    relay: [392, 659, 988, 125, "spark"],
    silence: [604, 207, 142, 80, "air"],
    evacuate: [262, 448, 598, 121, "air"],
    sentry: [139, 247, 396, 114, "stone"],
    falcon: [383, 901, 502, 81, "air"],
    latch: [733, 281, 251, 123, "stone"],
    greenLattice: [220, 441, 552, 121, "glass"],
    prism: [442, 663, 1104, 153, "glass"],
    corridor: [324, 807, 386, 181, "spark"],
    gravity: [174, 241, 134, 168, "air"],
    arise: [145, 275, 439, 150, "air"]
  };
  var phrases = {
    tuskAct4:"weave",
    madeInHeaven: "steps",
    whitesnake: "draw",
    softWet: "weave",
    kageBunshin: "bounce",
    kawarimi: "answer",
    sharingan: "bell",
    domainExpansion: "draw",
    blackFlash: "snap",
    boogieWoogie: "answer",
    transmutation: "hammer",
    philosopherStone: "bell",
    deconstruction: "hammer",
    killerQueen: "snap",
    purpleHaze: "draw",
    bitesTheDust: "answer",
    goldRequiem: "bell",
    kamui: "weave",
    amaterasu: "snap",
    cleave: "hammer",
    cursedSpeech: "draw",

    rasengan: "weave",
    chidori: "snap",
    infinity: "bell",
    flameAlchemy: "hammer",
    cMoon: "draw",
    stormVault: "snap",
    moonSeal: "bell",
    platinum: "snap",
    hand: "draw",
    d4c: "answer",
    echoes: "steps",
    hierophant: "weave",
    shadow: "draw",
    smoke: "draw",
    shadowSwap: "weave",
    recall: "answer",
    repulsion: "snap",
    domain: "bell",
    mirror: "answer",
    reforge: "hammer",
    stone: "hammer",
    spring: "bounce",
    retreat: "steps",
    trail: "weave",
    anchor: "hammer",
    relay: "steps",
    silence: "draw",
    evacuate: "bounce",
    sentry: "hammer",
    falcon: "snap",
    latch: "snap",
    greenLattice: "weave",
    prism: "steps",
    corridor: "answer",
    gravity: "draw",
    arise: "bell"
  };
  var phraseVoices = {
    snap: ["triangle", "triangle", 0.025, 0.09],
    bell: ["sine", "sine", 0.114, 0.22],
    draw: ["sine", "triangle", 0.058, 0.15],
    answer: ["triangle", "sine", 0.082, 0.19],
    steps: ["triangle", "triangle", 0.054, 0.095],
    weave: ["sine", "triangle", 0.072, 0.13],
    hammer: ["triangle", "sine", 0.033, 0.13],
    bounce: ["triangle", "sine", 0.064, 0.102]
  };
  var textures = {
    glass: { frequency: 2200, end: 940, duration: 0.115, gain: 0.09 },
    air: { frequency: 1130, end: 375, duration: 0.15, gain: 0.11 },
    stone: { frequency: 850, end: 200, duration: 0.17, gain: 0.15 },
    spark: { frequency: 1770, end: 740, duration: 0.1, gain: 0.12 }
  };
  function powerScore(id) {
    const score = powerSounds[id];
    if (!Array.isArray(score)) return null;
    const [start3, hit, tail, delay, texture] = score;
    const at = delay / 1e3;
    const phrase = phrases[id];
    const [beginVoice, contactVoice, attack, decay] = phraseVoices[phrase];
    const definition = {
      snap: [[1.82, 0.026, 0.035]],
      bell: [[2, 0.055, 0.185], [2.96, 0.093, 0.17]],
      draw: [[1.5, 0, 0.11]],
      answer: [[1.25, 0.055, 0.078], [2, 0.113, 0.068]],
      steps: [[1.8, 0.048, 0.052], [1.32, 0.106, 0.069]],
      weave: [[1.49, 0.03, 0.09], [2.16, 0.075, 0.11]],
      hammer: [[1.96, 0.013, 0.063], [1.27, 0.083, 0.08]],
      bounce: [[1.75, 0.037, 0.043], [2.12, 0.085, 0.06]]
    }[phrase];
    return {
      notes: [
        [beginVoice, start3 * (phrase === "draw" ? 1.8 : 0.86), start3, attack, 0.105, 0],
        [contactVoice, hit, hit * 0.72, decay, 0.17, at],
        ...definition.map(([ratio, delay2, duration]) => {
          const frequency = Math.max(510, tail * ratio);
          return ["sine", frequency, frequency * 1.03, duration, 0.095, at + delay2];
        })
      ],
      noise: { ...textures[texture], delay: at }
    };
  }

  // public/ability-feedback.js
  var abilityFeedback = {
    tuskAct4:["TUSK ACT 4 · タスク ACT4","Оригинальная спираль и синтез звука",STANDS.tuskAct4.copy,"Спин на {to}.","Chumimi~in! Ора-ора-ора! · Воронка на {to}.","spiral","gather"],
    killerQueen: ["KILLER QUEEN · キラークイーン","Оригинальный синтез звука","Сними соседнюю по прямой незащищённую вражескую пешку, не перемещая носителя. Короли и щиты защищены. Ответ: защищай пешку другой фигурой или атакуй носителя.","Сними соседнюю по прямой незащищённую вражескую пешку, не перемещая носителя. Короли и щиты защищены. Ответ: защищай пешку другой фигурой или атакуй носителя.","KILLER QUEEN! · {from} → {to}","cross","gather"],
    purpleHaze: ["PURPLE HAZE · パープル・ヘイズ","Оригинальный синтез звука","На один ответ обездвижь соседние по диагонали вражеские пешки без щита. Другие фигуры и короли не затронуты. Ответ: используй другую фигуру.","На один ответ обездвижь соседние по диагонали вражеские пешки без щита. Другие фигуры и короли не затронуты. Ответ: используй другую фигуру.","PURPLE HAZE! · {from} → {to}","cloud","gather"],
    bitesTheDust: ["BITES THE DUST · バイツァ・ダスト","Оригинальный синтез звука","Верни соседнего союзника на его исходную клетку, если она свободна. Короли не участвуют; пешки не возвращаются на крайние горизонтали. Ответ: контролируй исходную клетку.","Верни соседнего союзника на его исходную клетку, если она свободна. Короли не участвуют; пешки не возвращаются на крайние горизонтали. Ответ: контролируй исходную клетку.","BITES THE DUST! · {from} → {to}","hook","gather"],
    goldRequiem: ["GOLD EXPERIENCE REQUIEM · ゴールド・エクスペリエンス・レクイエム","Оригинальный синтез звука","Верни к нулю потраченный заряд соседней союзной пешки: она снова сможет пробудиться на новом ходе, но не получает готовый стенд. Ответ: атакуй пешку до нового пробуждения.","Верни к нулю потраченный заряд соседней союзной пешки: она снова сможет пробудиться на новом ходе, но не получает готовый стенд. Ответ: атакуй пешку до нового пробуждения.","MUDA MUDA! · {from} → {to}","crown","gather"],
    kamui: ["KAMUI · 神威","Оригинальный синтез звука","Переместись на три клетки по диагонали, если на пути есть фигура и клетка назначения пуста. Не для короля; пешка не выходит на край. Ответ: контролируй место выхода.","Переместись на три клетки по диагонали, если на пути есть фигура и клетка назначения пуста. Не для короля; пешка не выходит на край. Ответ: контролируй место выхода.","Камуи! · {from} → {to}","spiral","gather"],
    amaterasu: ["AMATERASU · 天照","Оригинальный синтез звука","Сковывай вражескую пешку в двух клетках по диагонали на два ответа, если промежуток свободен. Щит защищает. Ответ: закрыть диагональ или использовать другие фигуры.","Сковывай вражескую пешку в двух клетках по диагонали на два ответа, если промежуток свободен. Щит защищает. Ответ: закрыть диагональ или использовать другие фигуры.","Аматэрасу! · {from} → {to}","flame","gather"],
    cleave: ["CLEAVE · 捌","Оригинальный синтез звука","Некоролевский носитель (не пешка) может взять соседнего по диагонали незащищённого коня или слона, если обычный ход туда недоступен. Ответ: защищай лёгкие фигуры.","Некоролевский носитель (не пешка) может взять соседнего по диагонали незащищённого коня или слона, если обычный ход туда недоступен. Ответ: защищай лёгкие фигуры.","Рассечение! · {from} → {to}","slash","gather"],
    cursedSpeech: ["СТОЙ · 呪言","Оригинальный синтез звука","На один ответ обездвижь вражеского коня в двух клетках по прямой, если промежуток пуст. Щит защищает. Ответ: используй другую фигуру или убери коня с линии заранее.","На один ответ обездвижь вражеского коня в двух клетках по прямой, если промежуток пуст. Щит защищает. Ответ: используй другую фигуру или убери коня с линии заранее.","Стой! · {from} → {to}","steps","gather"],
    madeInHeaven: ["MADE IN HEAVEN · メイド・イン・ヘブン", "Оригинальный синтез звука", "Рывок на три пустые клетки вперёд по прямой. Король не участвует, пешка не выходит на последнюю горизонталь. Ответ: перекрой линию или атакуй клетку приземления.", "Рывок на три пустые клетки вперёд по прямой. Король не участвует, пешка не выходит на последнюю горизонталь. Ответ: перекрой линию или атакуй клетку приземления.", "MADE IN HEAVEN! · {from} → {to}", "chevrons", "gather"],
    whitesnake: ["WHITESNAKE · ホワイトスネイク", "Оригинальный синтез звука", "На один ответ отключи технику соседнего по прямой заряженного противника. Щит защищает. Обычные ходы цели остаются доступны. Ответ: отойди либо возьми носителя.", "На один ответ отключи технику соседнего по прямой заряженного противника. Щит защищает. Обычные ходы цели остаются доступны. Ответ: отойди либо возьми носителя.", "WHITESNAKE! · {from} → {to}", "hook", "lock"],
    softWet: ["SOFT & WET · ソフト＆ウェット", "Оригинальный синтез звука", "Сдвинь соседнюю по диагонали фигуру противника на одну клетку по горизонтали: сначала вправо по доске, если нельзя — влево. Щит и король защищены. Ответ: уйди с диагонали или закрой боковые клетки.", "Сдвинь соседнюю по диагонали фигуру противника на одну клетку по горизонтали: сначала вправо по доске, если нельзя — влево. Щит и король защищены. Ответ: уйди с диагонали или закрой боковые клетки.", "SOFT & WET! · {from} → {to}", "orbit", "gather"],
    kageBunshin: ["KAGE BUNSHIN · 影分身", "Оригинальный синтез звука", "Шагни на пустую диагональную клетку, оставив временный заслон на прежней. Король не участвует. Ответ: обойди двойника; он исчезнет после ответа.", "Шагни на пустую диагональную клетку, оставив временный заслон на прежней. Король не участвует. Ответ: обойди двойника; он исчезнет после ответа.", "Каге буншин! · {from} → {to}", "cloud", "rise"],
    kawarimi: ["KAWARIMI · 変わり身", "Оригинальный синтез звука", "Обменяй носителя с союзной пешкой через одну пустую клетку по прямой. Король не участвует; пешка не может оказаться на крайней горизонтали. Ответ: перекрой промежуток или атакуй носителя после обмена.", "Обменяй носителя с союзной пешкой через одну пустую клетку по прямой. Король не участвует; пешка не может оказаться на крайней горизонтали. Ответ: перекрой промежуток или атакуй носителя после обмена.", "Каварими! · {from} → {to}", "braid", "gather"],
    sharingan: ["SHARINGAN · 写輪眼", "Оригинальный синтез звука", "Только атакованный некоролевский носитель может потратить ход на щит до конца ответа. Ответ: усили давление на другую фигуру или дождись исчезновения щита.", "Только атакованный некоролевский носитель может потратить ход на щит до конца ответа. Ответ: усили давление на другую фигуру или дождись исчезновения щита.", "Шаринган! · {from} → {to}", "dial", "lock"],
    domainExpansion: ["DOMAIN EXPANSION · 領域展開", "Оригинальный синтез звука", "Отключи способности всех соседних по прямой заряженных противников на один ответ. Их обычные ходы остаются. Щит защищает. Ответ: обычный ход, отступление или взятие носителя.", "Отключи способности всех соседних по прямой заряженных противников на один ответ. Их обычные ходы остаются. Щит защищает. Ответ: обычный ход, отступление или взятие носителя.", "Расширение территории! · {from} → {to}", "hex", "lock"],
    blackFlash: ["BLACK FLASH · 黒閃", "Оригинальный синтез звука", "Активируй при обычном легальном взятии пешки некоролевской фигурой; получи щит до конца ответа. Ответ: не подставляй пешку или атакуй другую фигуру.", "Активируй при обычном легальном взятии пешки некоролевской фигурой; получи щит до конца ответа. Ответ: не подставляй пешку или атакуй другую фигуру.", "Чёрная вспышка! · {from} → {to}", "bolt", "drop"],
    boogieWoogie: ["BOOGIE WOOGIE · 不義遊戯", "Оригинальный синтез звука", "Обменяйся местами с соседней по прямой вражеской пешкой без взятия. Короли и щиты защищены, пешки не переходят на крайние горизонтали. Ответ: атакуй клетку, куда попал носитель.", "Обменяйся местами с соседней по прямой вражеской пешкой без взятия. Короли и щиты защищены, пешки не переходят на крайние горизонтали. Ответ: атакуй клетку, куда попал носитель.", "Хлопок! · {from} → {to}", "swap", "gather"],
    transmutation: ["TRANSMUTATION · 錬成", "Оригинальный синтез звука", "Преобразуй соседнего по прямой союзного коня в слона или слона в коня. Материал сохраняется, заряд носителя тратится. Ответ: атакуй новую фигуру или смени линию атаки.", "Преобразуй соседнего по прямой союзного коня в слона или слона в коня. Материал сохраняется, заряд носителя тратится. Ответ: атакуй новую фигуру или смени линию атаки.", "Трансмутация! · {from} → {to}", "anvil", "rise"],
    philosopherStone: ["PHILOSOPHER'S STONE · 賢者の石", "Оригинальный синтез звука", "Защити союзную пешку в двух клетках по диагонали, если промежуток пуст. Щит действует до следующего ответа включительно (3 полухода). Ответ: перекрой диагональ или атакуй другую фигуру.", "Защити союзную пешку в двух клетках по диагонали, если промежуток пуст. Щит действует до следующего ответа включительно (3 полухода). Ответ: перекрой диагональ или атакуй другую фигуру.", "Философский камень! · {from} → {to}", "prism", "lock"],
    deconstruction: ["DECONSTRUCTION · 分解","Оригинальный синтез звука","Шагни на соседнюю по прямой клетку вражеского временного заслона и сними его. Король не участвует; постоянные стены арены не затронуты. Ответ: контролируй клетку за заслоном.","Шагни на соседнюю по прямой клетку вражеского временного заслона и сними его. Король не участвует; постоянные стены арены не затронуты. Ответ: контролируй клетку за заслоном.","Разложение! · {from} → {to}","blocks","drop"],
    rasengan: ["\u0421\u043F\u0438\u0440\u0430\u043B\u044C \u0441 \u0442\u0440\u0435\u043C\u044F \u0432\u0438\u0442\u043A\u0430\u043C\u0438", "\u041D\u0430\u0440\u0430\u0441\u0442\u0430\u044E\u0449\u0438\u0439 \u0432\u0438\u0445\u0440\u044C", "\u0424\u0438\u0433\u0443\u0440\u0430 \u043D\u0430 \u043D\u043E\u0432\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0435", "\u041E\u0442\u0431\u0440\u043E\u0441\u0438\u0448\u044C \u0444\u0438\u0433\u0443\u0440\u0443 \u0441 {to} \u043D\u0430 {other}", "\u0420\u0430\u0441\u044D\u043D\u0433\u0430\u043D \u043E\u0442\u0431\u0440\u043E\u0441\u0438\u043B \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 {other}", "spiral", "turn"],
    chidori: ["\u041B\u043E\u043C\u0430\u043D\u0430\u044F \u0438\u0433\u043B\u0430", "\u0421\u0443\u0445\u043E\u0439 \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0442\u0440\u0435\u0441\u043A", "\u041A\u043B\u0435\u0442\u043A\u0430 \u043F\u0440\u0438\u0437\u0435\u043C\u043B\u0435\u043D\u0438\u044F", "\u0412\u043E\u0437\u044C\u043C\u0451\u0448\u044C \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 {to}", "CHIDORI \u0432\u0437\u044F\u043B \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 {to}", "needle", "shear"],
    infinity: ["\u0414\u0432\u043E\u0439\u043D\u0430\u044F \u043D\u0435\u0437\u0430\u043C\u043A\u043D\u0443\u0442\u0430\u044F \u043F\u0435\u0442\u043B\u044F", "\u0414\u0432\u0435 \u0437\u0430\u0442\u0443\u0445\u0430\u044E\u0449\u0438\u0435 \u043D\u043E\u0442\u044B", "\u0429\u0438\u0442 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u0421\u043E\u044E\u0437\u043D\u0438\u043A \u043D\u0430 {to} \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u0449\u0438\u0442", "INFINITY \u043F\u0440\u0438\u043A\u0440\u044B\u043B \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 {to}", "infinite", "lock"],
    flameAlchemy: ["\u0422\u0440\u0438 \u044F\u0437\u044B\u043A\u0430 \u043F\u043B\u0430\u043C\u0435\u043D\u0438", "\u0422\u0440\u043E\u0439\u043D\u043E\u0439 \u0448\u043E\u0440\u043E\u0445 \u0441 \u0445\u043B\u043E\u043F\u043A\u043E\u043C", "\u041F\u0435\u0448\u043A\u0430 \u0443\u0431\u0440\u0430\u043D\u0430, \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C \u043D\u0430 \u043C\u0435\u0441\u0442\u0435", "\u0421\u043E\u0436\u0436\u0451\u0448\u044C \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 {to}", "\u041E\u0433\u043D\u0435\u043D\u043D\u0430\u044F \u0430\u043B\u0445\u0438\u043C\u0438\u044F \u0443\u043D\u0438\u0447\u0442\u043E\u0436\u0438\u043B\u0430 \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 {to}", "flame", "rise"],
    cMoon: ["\u041F\u0435\u0440\u0435\u0432\u0451\u0440\u043D\u0443\u0442\u044B\u0439 \u0441\u0435\u0440\u043F", "\u041D\u0438\u0441\u0445\u043E\u0434\u044F\u0449\u0438\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B", "\u0424\u0438\u0433\u0443\u0440\u0430 \u043D\u0430 \u043D\u043E\u0432\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0435", "\u0421\u0434\u0432\u0438\u043D\u0435\u0448\u044C \u0444\u0438\u0433\u0443\u0440\u0443 \u0441 {to} \u043D\u0430 {other}", "C-MOON \u0441\u0434\u0432\u0438\u043D\u0443\u043B \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 {other}", "inverted", "gather"],
    shadowOath: ["\u041A\u043E\u0433\u043E\u0442\u044C \u0438\u0437 \u0442\u0440\u0451\u0445 \u043F\u043E\u043B\u043E\u0441", "\u0422\u0435\u043D\u044C + \u0440\u0430\u0441\u043A\u0430\u0442 \u0448\u043E\u0440\u043E\u0445\u0430", "\u041D\u043E\u0432\u044B\u0439 \u0446\u0432\u0435\u0442 \u0438 \u043C\u0435\u0442\u043A\u0430 \u0442\u0435\u043D\u0438", "\u041F\u0435\u0448\u043A\u0430 \u043D\u0430 {to} \u0441\u0442\u0430\u043D\u0435\u0442 \u0442\u0432\u043E\u0435\u0439 \u0442\u0435\u043D\u044C\u044E", "\u041F\u0435\u0448\u043A\u0430 \u043D\u0430 {to} \u0441\u043C\u0435\u043D\u0438\u043B\u0430 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u0438 \u0441\u0442\u0430\u043B\u0430 \u0442\u0435\u043D\u044C\u044E", "slash", "rise"],
    arise: ["\u0422\u0440\u0438 \u0432\u043E\u0441\u0445\u043E\u0434\u044F\u0449\u0438\u0445 \u0441\u0442\u043E\u043B\u0431\u0430", "\u0413\u0443\u043B \u0441 \u0432\u043E\u0441\u0445\u043E\u0434\u044F\u0449\u0438\u043C \u044D\u0445\u043E\u043C", "\u041C\u0435\u0442\u043A\u0430 \u043F\u0440\u0438\u0437\u0432\u0430\u043D\u043D\u043E\u0439 \u0442\u0435\u043D\u0438", "\u0412\u044B\u0437\u043E\u0432\u0435\u0448\u044C \u0432\u0437\u044F\u0442\u0443\u044E \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 {to}", "\u0422\u0435\u043D\u0435\u0432\u0430\u044F \u043F\u0435\u0448\u043A\u0430 \u0432\u0435\u0440\u043D\u0443\u043B\u0430\u0441\u044C \u043D\u0430 {to}", "columns", "rise"],
    stormVault: ["\u041B\u043E\u043C\u0430\u043D\u0430\u044F \u043C\u043E\u043B\u043D\u0438\u044F", "\u0422\u0440\u0435\u0441\u043A \u0441 \u0434\u0432\u043E\u0439\u043D\u044B\u043C \u0443\u0434\u0430\u0440\u043E\u043C", "\u0429\u0438\u0442 \u043D\u0430 \u043F\u0440\u0438\u0437\u0435\u043C\u043B\u0438\u0432\u0448\u0435\u0439\u0441\u044F \u0444\u0438\u0433\u0443\u0440\u0435", "\u041F\u0440\u044B\u0433\u043D\u0435\u0448\u044C \u043D\u0430 {to} \u043F\u043E\u0434 \u0449\u0438\u0442\u043E\u043C \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u0424\u0438\u0433\u0443\u0440\u0430 \u043F\u0440\u044B\u0433\u043D\u0443\u043B\u0430 \u043D\u0430 {to} \u0438 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u0430 \u0449\u0438\u0442", "bolt", "drop"],
    moonSeal: ["\u0421\u0435\u0440\u043F \u0441 \u043E\u0441\u0442\u0440\u0438\u044F\u043C\u0438", "\u041C\u0430\u0442\u043E\u0432\u044B\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B", "\u0421\u0442\u0435\u043D\u0430 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u041D\u0430 {to} \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0441\u0442\u0435\u043D\u0430 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u041B\u0443\u043D\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \u0432\u044B\u0440\u043E\u0441\u043B\u0430 \u043D\u0430 {to}", "crescent", "rise"],
    world: ["\u0426\u0438\u0444\u0435\u0440\u0431\u043B\u0430\u0442 \u0441 \u043D\u0430\u0441\u0435\u0447\u043A\u0430\u043C\u0438", "\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0432\u0448\u0438\u0435\u0441\u044F \u0447\u0430\u0441\u044B \u0438 \u043F\u0440\u0438\u0433\u043B\u0443\u0448\u0435\u043D\u0438\u0435 \u0434\u043E\u0441\u043A\u0438", "\u041A\u043E\u043D\u0442\u0443\u0440 \u0444\u0438\u0433\u0443\u0440\u044B \u0434\u043E \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u0445\u043E\u0434\u0430", "\u0425\u043E\u0434 \u043D\u0430 {to} \u043C\u043E\u0436\u0435\u0442 \u0434\u0430\u0442\u044C \u0432\u0442\u043E\u0440\u043E\u0439 \u0445\u043E\u0434 \u0442\u043E\u0439 \u0436\u0435 \u0444\u0438\u0433\u0443\u0440\u043E\u0439", "THE WORLD \xB7 \u0432\u0442\u043E\u0440\u043E\u0439 \u0445\u043E\u0434 \u0444\u0438\u0433\u0443\u0440\u043E\u0439 \u043D\u0430 {to}", "dial", "lock"],
    crimson: ["\u0420\u0430\u0437\u0440\u044B\u0432 \u043C\u0435\u0436\u0434\u0443 \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u044F\u043C\u0438", "\u0429\u0435\u043B\u0447\u043E\u043A, \u043F\u0440\u043E\u0432\u0430\u043B \u0438 \u0440\u0435\u0437\u043A\u0438\u0439 \u0432\u043E\u0437\u0432\u0440\u0430\u0442", "\u041E\u0442\u0432\u0435\u0442 \u0431\u0435\u0437 \u0432\u0437\u044F\u0442\u0438\u044F, \u0435\u0441\u043B\u0438 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u0435 \u0441\u0440\u0430\u0431\u043E\u0442\u0430\u043B\u043E", "\u041F\u043E\u0441\u043B\u0435 \u0445\u043E\u0434\u0430 \u043D\u0430 {to} \u043E\u0442\u0432\u0435\u0442 \u043C\u043E\u0436\u0435\u0442 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0442\u044C\u0441\u044F \u0445\u043E\u0434\u043E\u043C \u0431\u0435\u0437 \u0432\u0437\u044F\u0442\u0438\u044F", "KING CRIMSON \xB7 \u043E\u0442\u0432\u0435\u0442 \u0431\u0435\u0437 \u0432\u0437\u044F\u0442\u0438\u044F", "cut", "shear"],
    platinum: ["\u041E\u0441\u0442\u0440\u044B\u0439 \u043C\u043D\u043E\u0433\u043E\u043B\u0443\u0447\u0435\u0432\u043E\u0439 \u0443\u0434\u0430\u0440", "\u0427\u0451\u0442\u043A\u0430\u044F \u0434\u0440\u043E\u0431\u044C \u0443\u0434\u0430\u0440\u0430", "\u041E\u0442\u043C\u0435\u0447\u0435\u043D\u043D\u0430\u044F \u043A\u043B\u0435\u0442\u043A\u0430 \u0432\u0437\u044F\u0442\u0438\u044F", "\u0412\u043E\u0437\u044C\u043C\u0451\u0448\u044C \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 {to} \u0440\u044B\u0432\u043A\u043E\u043C", "\u0417\u0432\u0451\u0437\u0434\u043D\u044B\u0439 \u0440\u044B\u0432\u043E\u043A \u0432\u0437\u044F\u043B \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 {to}", "star", "burst"],
    diamond: ["\u0421\u043E\u0431\u0438\u0440\u0430\u044E\u0449\u0438\u0439\u0441\u044F \u0433\u0440\u0430\u043D\u0451\u043D\u044B\u0439 \u0449\u0438\u0442", "\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u044B\u0439 \u0437\u0432\u043E\u043D \u0438 \u0442\u0440\u0435\u0441\u043A \u0432 \u043A\u043E\u043D\u0446\u0435", "\u0413\u0440\u0430\u043D\u044C \u0432\u043E\u043A\u0440\u0443\u0433 \u0437\u0430\u0449\u0438\u0449\u0451\u043D\u043D\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u044B", "\u0424\u0438\u0433\u0443\u0440\u0430 \u043D\u0430 {to} \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u0449\u0438\u0442 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u0410\u043B\u043C\u0430\u0437\u043D\u044B\u0439 \u0449\u0438\u0442 \u043F\u0440\u0438\u043A\u0440\u044B\u043B \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 {to}", "diamond", "lock"],
    hand: ["\u041E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u0441 \u0432\u044B\u0440\u0435\u0437\u043E\u043C", "\u0412\u0442\u044F\u0433\u0438\u0432\u0430\u044E\u0449\u0438\u0439 \u0441\u0432\u0438\u0441\u0442", "\u041A\u043B\u0435\u0442\u043A\u0430, \u043A\u0443\u0434\u0430 \u043F\u0440\u0438\u0442\u044F\u043D\u0443\u043B\u0438 \u0444\u0438\u0433\u0443\u0440\u0443", "\u041F\u0440\u0438\u0442\u044F\u043D\u0435\u0448\u044C \u0444\u0438\u0433\u0443\u0440\u0443 \u0441 {to} \u043D\u0430 {other}", "\u0424\u0438\u0433\u0443\u0440\u0430 \u0441 {to} \u043F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u0430 \u043D\u0430 {other}", "arrow", "gather"],
    d4c: ["\u0412\u0441\u0442\u0440\u0435\u0447\u043D\u044B\u0435 \u0441\u0442\u0440\u0435\u043B\u043A\u0438", "\u0414\u0432\u0435 \u0432\u0441\u0442\u0440\u0435\u0447\u043D\u044B\u0435 \u043D\u043E\u0442\u044B", "\u041E\u0431\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u043E\u0431\u043C\u0435\u043D\u0430", "\u041F\u043E\u043C\u0435\u043D\u044F\u0435\u0448\u044C \u043C\u0435\u0441\u0442\u0430\u043C\u0438 \u0444\u0438\u0433\u0443\u0440\u044B \u043D\u0430 {from} \u0438 {to}", "\u0424\u0438\u0433\u0443\u0440\u044B \u043D\u0430 {from} \u0438 {to} \u043F\u043E\u043C\u0435\u043D\u044F\u043B\u0438\u0441\u044C \u043C\u0435\u0441\u0442\u0430\u043C\u0438", "swap", "turn"],
    zipper: ["\u041F\u0430\u0440\u043D\u044B\u0439 \u0437\u0443\u0431\u0447\u0430\u0442\u044B\u0439 \u0448\u043E\u0432", "\u0417\u0430\u0449\u0451\u043B\u043A\u0430 \u043D\u0430 \u0432\u0445\u043E\u0434\u0435 \u0438 \u0449\u0435\u043B\u0447\u043E\u043A \u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u0435", "\u0414\u0432\u0435 \u0442\u043E\u0447\u043A\u0438 \u043F\u0440\u044B\u0436\u043A\u0430", "\u0412\u043E\u0439\u0434\u0451\u0448\u044C \u043D\u0430 {from} \u0438 \u0432\u044B\u0439\u0434\u0435\u0448\u044C \u043D\u0430 {to}", "\u041C\u043E\u043B\u043D\u0438\u044F \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u043B\u0430 \u0444\u0438\u0433\u0443\u0440\u0443 \u0441 {from} \u043D\u0430 {to}", "teeth", "shear"],
    echoes: ["\u0421\u0442\u0443\u043F\u0435\u043D\u0438 \u0432\u043D\u0438\u0437", "\u0422\u0440\u0438 \u043E\u0441\u0435\u0434\u0430\u044E\u0449\u0438\u0445 \u0443\u0434\u0430\u0440\u0430", "\u041C\u0435\u0442\u043A\u0430 \u043D\u0435\u043F\u043E\u0434\u0432\u0438\u0436\u043D\u043E\u0441\u0442\u0438 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u0424\u0438\u0433\u0443\u0440\u0430 \u043D\u0430 {to} \u043F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u0424\u0438\u0433\u0443\u0440\u0430 \u043D\u0430 {to} \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0445\u043E\u0434\u0438\u0442\u044C \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "steps", "drop"],
    gold: ["\u0420\u0430\u0441\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0438\u0439\u0441\u044F \u0432\u0435\u043D\u0435\u0446", "\u0412\u043E\u0441\u0445\u043E\u0434\u044F\u0449\u0438\u0439 \u0437\u0432\u043E\u043D", "\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0451\u043D\u043D\u0430\u044F \u043F\u0435\u0448\u043A\u0430", "\u0412\u0435\u0440\u043D\u0451\u0448\u044C \u0441\u0432\u043E\u044E \u0432\u0437\u044F\u0442\u0443\u044E \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 {to}", "\u0421\u0432\u043E\u044F \u0432\u0437\u044F\u0442\u0430\u044F \u043F\u0435\u0448\u043A\u0430 \u0432\u0435\u0440\u043D\u0443\u043B\u0430\u0441\u044C \u043D\u0430 {to}", "crown", "rise"],
    hierophant: ["\u0412\u044B\u0441\u043E\u043A\u0438\u0439 \u043F\u0435\u0440\u0435\u043F\u043B\u0451\u0442", "\u041F\u0435\u0440\u0435\u043F\u043B\u0435\u0442\u0435\u043D\u0438\u0435 \u0436\u0451\u0441\u0442\u043A\u0438\u0445 \u0449\u0435\u043B\u0447\u043A\u043E\u0432", "\u0412\u044B\u0441\u043E\u043A\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u0421\u0442\u0435\u043D\u0430 \u043D\u0430 {to} \u043F\u0435\u0440\u0435\u043A\u0440\u043E\u0435\u0442 \u043B\u0438\u043D\u0438\u0438 \u0430\u0442\u0430\u043A\u0438 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u043B\u0430 \u043B\u0438\u043D\u0438\u0438 \u0447\u0435\u0440\u0435\u0437 {to}", "wall", "rise"],
    shadow: ["\u041F\u043E\u043B\u043E\u0433\u0438\u0439 \u043A\u043B\u0438\u043D \u0438\u0437 \u0442\u0435\u043D\u0438", "\u041F\u0440\u0438\u0433\u043B\u0443\u0448\u0451\u043D\u043D\u044B\u0439 \u0431\u044B\u0441\u0442\u0440\u044B\u0439 \u0432\u0437\u043C\u0430\u0445", "\u0421\u043B\u0435\u0434 \u043E\u0442\u0440\u044B\u0432\u0430 \u0438 \u043F\u043E\u0441\u0430\u0434\u043A\u0438", "\u0420\u044B\u0432\u043E\u043A \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0451\u0442 \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 {to}", "\u0424\u0438\u0433\u0443\u0440\u0430 \u043F\u0440\u043E\u0441\u043A\u043E\u043B\u044C\u0437\u043D\u0443\u043B\u0430 \u0432 \u0442\u0435\u043D\u0438 \u043D\u0430 {to}", "wedge", "shear"],
    smoke: ["\u0422\u0440\u0438 \u0441\u043A\u043E\u043B\u044C\u0437\u044F\u0449\u0438\u0445 \u0441\u043B\u043E\u044F", "\u0428\u043E\u0440\u043E\u0445 \u0441 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u043C \u0448\u0438\u043F\u0435\u043D\u0438\u0435\u043C", "\u0429\u0438\u0442 \u043D\u0430 \u0444\u0438\u0433\u0443\u0440\u0435 \u043F\u043E\u0441\u043B\u0435 \u043E\u0442\u0445\u043E\u0434\u0430", "\u041E\u0442\u043E\u0439\u0434\u0451\u0448\u044C \u043D\u0430 {to} \u0438 \u043F\u043E\u043B\u0443\u0447\u0438\u0448\u044C \u0449\u0438\u0442 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u041F\u043E\u0434\u043C\u0435\u043D\u0430 \u043E\u0442\u0432\u0435\u043B\u0430 \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 {to} \u043F\u043E\u0434 \u0449\u0438\u0442", "cloud", "gather"],
    shadowSwap: ["\u041F\u0435\u0440\u0435\u043F\u043B\u0435\u0442\u0451\u043D\u043D\u044B\u0435 \u043B\u0435\u043D\u0442\u044B", "\u0420\u0430\u0437\u043D\u0435\u0441\u0451\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0439\u043D\u043E\u0439 \u0448\u043E\u0440\u043E\u0445", "\u0414\u0432\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u043E\u0431\u043C\u0435\u043D\u0430", "\u0421\u0432\u044F\u0436\u0435\u0448\u044C \u0444\u0438\u0433\u0443\u0440\u044B \u043D\u0430 {from} \u0438 {to} \u0434\u043B\u044F \u043E\u0431\u043C\u0435\u043D\u0430", "\u0422\u0435\u043D\u0435\u0432\u0430\u044F \u0441\u0432\u044F\u0437\u043A\u0430 \u043E\u0431\u043C\u0435\u043D\u044F\u043B\u0430 \u0444\u0438\u0433\u0443\u0440\u044B \u043D\u0430 {from} \u0438 {to}", "braid", "turn"],
    recall: ["\u0417\u0430\u0433\u043D\u0443\u0442\u0430\u044F \u043D\u0430\u0437\u0430\u0434 \u043F\u0435\u0442\u043B\u044F", "\u041E\u0431\u0440\u0430\u0442\u043D\u043E\u0435 \u044D\u0445\u043E \u0441 \u043F\u043E\u0441\u0430\u0434\u043A\u043E\u0439", "\u0421\u0442\u0430\u0440\u0442\u043E\u0432\u0430\u044F \u043A\u043B\u0435\u0442\u043A\u0430 \u0444\u0438\u0433\u0443\u0440\u044B", "\u0412\u0435\u0440\u043D\u0451\u0448\u044C\u0441\u044F \u043D\u0430 \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 {to}", "\u041F\u0435\u0447\u0430\u0442\u044C \u0432\u0435\u0440\u043D\u0443\u043B\u0430 \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 {to}", "hook", "gather"],
    repulsion: ["\u0420\u0430\u0441\u0445\u043E\u0434\u044F\u0449\u0438\u0439\u0441\u044F \u0432\u0435\u0435\u0440", "\u0412\u044B\u0431\u0440\u043E\u0441 \u0432\u043E\u0437\u0434\u0443\u0445\u0430 \u0438 \u0443\u0434\u0430\u0440", "\u041E\u0442\u043A\u0443\u0434\u0430 \u0438 \u043A\u0443\u0434\u0430 \u043E\u0442\u0442\u043E\u043B\u043A\u043D\u0443\u043B\u0438 \u0444\u0438\u0433\u0443\u0440\u0443", "\u041E\u0442\u0442\u043E\u043B\u043A\u043D\u0451\u0448\u044C \u0444\u0438\u0433\u0443\u0440\u0443 \u0441 {to} \u043D\u0430 {other}", "\u0424\u0438\u0433\u0443\u0440\u0430 \u043E\u0442\u0431\u0440\u043E\u0448\u0435\u043D\u0430 \u0441 {to} \u043D\u0430 {other}", "fan", "burst"],
    domain: ["\u0420\u0430\u0441\u043A\u0440\u044B\u0442\u044B\u0439 \u0448\u0435\u0441\u0442\u0438\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A", "\u041F\u0440\u043E\u0442\u044F\u0436\u0451\u043D\u043D\u044B\u0439 \u0430\u043A\u043A\u043E\u0440\u0434", "\u0429\u0438\u0442\u044B \u043D\u0430 \u043F\u0440\u0438\u043A\u0440\u044B\u0442\u044B\u0445 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430\u0445", "\u0421\u043E\u0441\u0435\u0434\u043D\u0438\u0435 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0438 \u043F\u043E\u043B\u0443\u0447\u0430\u0442 \u0449\u0438\u0442 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u0414\u043E\u043C\u0435\u043D \u043F\u0440\u0438\u043A\u0440\u044B\u043B \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u043E\u0432 \u0432\u043E\u043A\u0440\u0443\u0433 {from}", "hex", "burst"],
    mirror: ["\u0421\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0449\u0438\u0435\u0441\u044F \u043E\u0442\u0440\u0430\u0436\u0435\u043D\u0438\u044F", "\u0412\u044B\u0441\u043E\u043A\u0438\u0439 \u043F\u0435\u0440\u0435\u043B\u0438\u0432 \u0432\u043D\u0438\u0437 \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E", "\u0417\u0430\u0440\u044F\u0434 \u0443 \u043D\u043E\u0432\u043E\u0433\u043E \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0430", "\u0417\u0430\u0431\u0435\u0440\u0451\u0448\u044C \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u0444\u0438\u0433\u0443\u0440\u044B \u043D\u0430 {to}", "\u0421\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u0441 {to} \u043F\u0435\u0440\u0435\u0448\u043B\u0430 \u043A \u0444\u0438\u0433\u0443\u0440\u0435 \u043D\u0430 {from}", "mirror", "turn"],
    reforge: ["\u041D\u0430\u043A\u043E\u0432\u0430\u043B\u044C\u043D\u044F \u0438 \u0440\u0430\u0437\u0434\u0432\u043E\u0435\u043D\u043D\u044B\u0439 \u043A\u043B\u0438\u043D", "\u041C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0443\u0434\u0430\u0440 \u0441 \u0432\u0435\u0440\u0445\u043D\u0438\u043C \u043E\u0431\u0435\u0440\u0442\u043E\u043D\u043E\u043C", "\u041F\u0435\u0448\u043A\u0430 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0435\u043D\u0430 \u0432 \u043A\u043E\u043D\u044F", "\u041F\u0435\u0448\u043A\u0430 \u043D\u0430 {to} \u0441\u0442\u0430\u043D\u0435\u0442 \u043A\u043E\u043D\u0451\u043C", "\u041F\u0435\u0448\u043A\u0430 \u043D\u0430 {to} \u043F\u0435\u0440\u0435\u043A\u043E\u0432\u0430\u043D\u0430 \u0432 \u043A\u043E\u043D\u044F", "anvil", "drop"],
    stone: ["\u0414\u0432\u0435 \u043D\u0438\u0437\u043A\u0438\u0435 \u043F\u043B\u0438\u0442\u044B", "\u0414\u0432\u0430 \u0442\u044F\u0436\u0451\u043B\u044B\u0445 \u043A\u0430\u043C\u0435\u043D\u043D\u044B\u0445 \u0443\u0434\u0430\u0440\u0430", "\u0414\u0432\u0435 \u043A\u043B\u0435\u0442\u043A\u0438, \u0433\u0434\u0435 \u043D\u0435\u043B\u044C\u0437\u044F \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C \u043E\u0442\u0432\u0435\u0442", "\u041D\u0430 {to} \u0438 {other} \u043D\u0435\u043B\u044C\u0437\u044F \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0435 \u043F\u043B\u0438\u0442\u044B \u0437\u0430\u043A\u0440\u044B\u043B\u0438 \u043F\u043E\u0441\u0430\u0434\u043A\u0443 \u043D\u0430 {to} \u0438 {other}", "blocks", "drop"],
    spring: ["\u0414\u0432\u043E\u0439\u043D\u0430\u044F \u043F\u0440\u0443\u0436\u0438\u043D\u0430", "\u0423\u043F\u0440\u0443\u0433\u0438\u0439 \u043E\u0442\u0441\u043A\u043E\u043A", "\u0414\u0443\u0433\u0430 \u0447\u0435\u0440\u0435\u0437 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430", "\u041F\u0435\u0440\u0435\u043F\u0440\u044B\u0433\u043D\u0435\u0448\u044C \u0447\u0435\u0440\u0435\u0437 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430 \u043D\u0430 {to}", "\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D \u043F\u0435\u0440\u0435\u0431\u0440\u043E\u0441\u0438\u043B \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 {to}", "spring", "burst"],
    retreat: ["\u0414\u0432\u0430 \u0448\u0435\u0432\u0440\u043E\u043D\u0430 \u043D\u0430\u0437\u0430\u0434", "\u041E\u0442\u0441\u0442\u0443\u043F\u0430\u044E\u0449\u0438\u0435 \u0430\u043A\u0446\u0435\u043D\u0442\u044B", "\u0429\u0438\u0442 \u043D\u0430 \u043E\u0442\u043E\u0448\u0435\u0434\u0448\u0435\u0439 \u0444\u0438\u0433\u0443\u0440\u0435", "\u041E\u0442\u043E\u0439\u0434\u0451\u0448\u044C \u043D\u0430 {to} \u043F\u043E\u0434 \u0449\u0438\u0442\u043E\u043C \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u0410\u0440\u044C\u0435\u0440\u0433\u0430\u0440\u0434 \u043E\u0442\u0432\u0451\u043B \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 {to} \u043F\u043E\u0434 \u0449\u0438\u0442", "chevrons", "shear"],
    trail: ["\u0426\u0435\u043F\u043E\u0447\u043A\u0430 \u0443\u0433\u043B\u0435\u0439", "\u0428\u0430\u0433 \u0438 \u0437\u0430\u0442\u0443\u0445\u0430\u044E\u0449\u0435\u0435 \u043F\u043E\u0442\u0440\u0435\u0441\u043A\u0438\u0432\u0430\u043D\u0438\u0435", "\u0421\u0442\u0435\u043D\u0430 \u043D\u0430 \u0438\u0441\u0445\u043E\u0434\u043D\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0435 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u041F\u043E\u0441\u043B\u0435 \u0445\u043E\u0434\u0430 \u043D\u0430 {to} \u0441\u0442\u0435\u043D\u0430 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043D\u0430 {from}", "\u0424\u0438\u0433\u0443\u0440\u0430 \u0443\u0448\u043B\u0430 \u043D\u0430 {to}, \u043E\u0441\u0442\u0430\u0432\u0438\u0432 \u0441\u0442\u0435\u043D\u0443 \u043D\u0430 {from}", "embers", "rise"],
    anchor: ["\u042F\u043A\u043E\u0440\u044C \u0441 \u0434\u0443\u0433\u043E\u0439", "\u041F\u043E\u0441\u0430\u0434\u043A\u0430 \u0433\u0440\u0443\u0437\u0430 \u0438 \u0437\u0432\u0435\u043D\u043E \u0446\u0435\u043F\u0438", "\u0429\u0438\u0442 \u043D\u0430 \u0434\u0432\u0430 \u043E\u0442\u0432\u0435\u0442\u0430 \u0438 \u0441\u043A\u043E\u0432\u0430\u043D\u043D\u043E\u0441\u0442\u044C \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F", "\u0424\u0438\u0433\u0443\u0440\u0430 \u043D\u0430 {from} \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u0434\u043E\u043B\u0433\u0438\u0439 \u0449\u0438\u0442 \u0446\u0435\u043D\u043E\u0439 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F", "\u042F\u043A\u043E\u0440\u044C \u043F\u0440\u0438\u043A\u0440\u044B\u043B \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 {from}", "anchor", "lock"],
    relay: ["\u0421\u043F\u0438\u0446\u0430 \u0441 \u0438\u0441\u043A\u0440\u0430\u043C\u0438", "\u0422\u0440\u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u044E\u0449\u0438\u0445 \u0438\u043C\u043F\u0443\u043B\u044C\u0441\u0430", "\u0417\u0430\u0440\u044F\u0434 \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F", "\u0421\u043E\u044E\u0437\u043D\u0438\u043A \u043D\u0430 {to} \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \xAB\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D\xBB", "\u0424\u0438\u0433\u0443\u0440\u0430 \u043D\u0430 {to} \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u0430 \xAB\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D\xBB", "relay", "burst"],
    silence: ["\u041F\u0435\u0440\u0435\u0447\u0451\u0440\u043A\u043D\u0443\u0442\u044B\u0439 \u0440\u043E\u043C\u0431", "\u041D\u0438\u0441\u0445\u043E\u0434\u044F\u0449\u0438\u0439 \u043E\u0431\u0440\u044B\u0432", "\u0417\u0430\u0440\u044F\u0434 \u0438\u0441\u0447\u0435\u0437\u0430\u0435\u0442", "\u0421\u043D\u0438\u043C\u0435\u0448\u044C \u0437\u0430\u0440\u044F\u0434 \u0441 \u0444\u0438\u0433\u0443\u0440\u044B \u043D\u0430 {to}", "\u0424\u0438\u0433\u0443\u0440\u0430 \u043D\u0430 {to} \u043F\u043E\u0442\u0435\u0440\u044F\u043B\u0430 \u0437\u0430\u0440\u044F\u0434", "cross", "shear"],
    evacuate: ["\u0421\u043A\u043E\u0431\u0430 \u0441 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0435\u0439", "\u0422\u043E\u043B\u0447\u043E\u043A \u0438 \u043C\u044F\u0433\u043A\u0430\u044F \u043F\u043E\u0441\u0430\u0434\u043A\u0430", "\u0414\u0432\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u044F \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430", "\u041F\u0435\u0440\u0435\u0434\u0432\u0438\u043D\u0435\u0448\u044C \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430 \u0441 {to} \u043D\u0430 {other}", "\u0421\u043E\u044E\u0437\u043D\u0438\u043A \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0451\u043D \u0441 {to} \u043D\u0430 {other}", "bracket", "shear"],
    sentry: ["\u0412\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u0431\u0430\u0448\u043D\u044F", "\u041C\u0435\u0445\u0430\u043D\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0441\u0442\u043E\u0439\u043A\u0430", "\u0421\u0442\u0435\u043D\u0430 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0448\u044C \u0434\u0430\u043B\u044C\u043D\u044E\u044E \u0441\u0442\u0435\u043D\u0443 \u043D\u0430 {to}", "\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0437\u0430\u0441\u043B\u043E\u043D \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u043B \u043B\u0438\u043D\u0438\u0438 \u0447\u0435\u0440\u0435\u0437 {to}", "tower", "rise"],
    falcon: ["\u041A\u0440\u044B\u043B\u044C\u044F \u043F\u043E\u0434 \u0443\u0433\u043B\u043E\u043C", "\u0421\u0432\u0438\u0441\u0442 \u043F\u0438\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0438 \u0449\u0435\u043B\u0447\u043E\u043A", "\u041A\u043B\u0435\u0442\u043A\u0430 \u0432\u0437\u044F\u0442\u0438\u044F \u043F\u0435\u0448\u043A\u0438", "\u0412\u043E\u0437\u044C\u043C\u0451\u0448\u044C \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 {to} \u043F\u0440\u044B\u0436\u043A\u043E\u043C", "\u0421\u043E\u043A\u043E\u043B\u0438\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 \u0432\u0437\u044F\u043B \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 {to}", "wings", "drop"],
    latch: ["\u0421\u043C\u044B\u043A\u0430\u044E\u0449\u0438\u0435\u0441\u044F \u043A\u043B\u0435\u0449\u0438", "\u0420\u0435\u0437\u043A\u0430\u044F \u043C\u0435\u0445\u0430\u043D\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0437\u0430\u0449\u0451\u043B\u043A\u0430", "\u0421\u043A\u043E\u0432\u0430\u043D\u043D\u043E\u0441\u0442\u044C \u0438 \u0441\u043D\u044F\u0442\u044B\u0439 \u0437\u0430\u0440\u044F\u0434", "\u0417\u0430\u0440\u044F\u0436\u0435\u043D\u043D\u0430\u044F \u0444\u0438\u0433\u0443\u0440\u0430 \u043D\u0430 {to} \u043F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442 \u043E\u0442\u0432\u0435\u0442 \u0438 \u043F\u043E\u0442\u0435\u0440\u044F\u0435\u0442 \u0437\u0430\u0440\u044F\u0434", "\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0437\u0430\u0445\u0432\u0430\u0442 \u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 {to} \u0438 \u0441\u043D\u0438\u043C\u0430\u0435\u0442 \u0437\u0430\u0440\u044F\u0434", "clamp", "lock"],
    greenLattice: ["\u0414\u0432\u0435 \u0440\u043E\u043C\u0431\u043E\u0432\u0438\u0434\u043D\u044B\u0435 \u0440\u0435\u0448\u0451\u0442\u043A\u0438", "\u0414\u0432\u0430 \u043F\u0435\u0440\u0435\u043F\u043B\u0435\u0442\u0451\u043D\u043D\u044B\u0445 \u0437\u0432\u043E\u043D\u0430", "\u0414\u0432\u0435 \u0441\u0442\u0435\u043D\u044B \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u041D\u0430 {to} \u0438 {other} \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0441\u0442\u0435\u043D\u044B \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u0420\u0435\u0448\u0451\u0442\u043A\u0430 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u043B\u0430 \u043B\u0438\u043D\u0438\u0438 \u0447\u0435\u0440\u0435\u0437 {to} \u0438 {other}", "lattice", "rise"],
    prism: ["\u0422\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0430\u044F \u043F\u0440\u0438\u0437\u043C\u0430", "\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0442\u0440\u0451\u0445\u043D\u043E\u0442\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u043B\u0438\u0432", "\u0429\u0438\u0442\u044B \u043D\u0430 \u043F\u0440\u0438\u043A\u0440\u044B\u0442\u044B\u0445 \u0444\u0438\u0433\u0443\u0440\u0430\u0445", "\u0421\u043E\u044E\u0437\u043D\u0438\u043A\u0438 \u0432 \u0437\u043E\u043D\u0435 \u043F\u0440\u0438\u0437\u043C\u044B \u043F\u043E\u043B\u0443\u0447\u0430\u0442 \u0449\u0438\u0442", "\u041F\u0440\u0438\u0437\u043C\u0430 \u043F\u0440\u0438\u043A\u0440\u044B\u043B\u0430 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u043E\u0432 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "prism", "lock"],
    corridor: ["\u0412\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0430\u0440\u043A\u0438", "\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0441\u0432\u0438\u0441\u0442 \u0438 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0438\u0439 \u0449\u0435\u043B\u0447\u043E\u043A", "\u0421\u0442\u0435\u043D\u0430 \u043D\u0430 \u0432\u0442\u043E\u0440\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0435 \u044D\u0444\u0444\u0435\u043A\u0442\u0430", "\u041F\u0440\u044B\u0433\u043D\u0435\u0448\u044C \u043D\u0430 {to}, \u043E\u0441\u0442\u0430\u0432\u0438\u0432 \u0441\u0442\u0435\u043D\u0443 \u043D\u0430 {other}", "\u041F\u0440\u044B\u0436\u043E\u043A \u043D\u0430 {to} \u043E\u0441\u0442\u0430\u0432\u0438\u043B \u0441\u0442\u0435\u043D\u0443 \u043D\u0430 {other}", "arches", "gather"],
    gravity: ["\u0421\u0445\u043E\u0434\u044F\u0449\u0438\u0435\u0441\u044F \u043E\u0440\u0431\u0438\u0442\u044B", "\u0421\u0436\u0430\u0442\u0438\u0435 \u0432\u043D\u0438\u0437 \u0441 \u0433\u043B\u0443\u0445\u0438\u043C \u0443\u0434\u0430\u0440\u043E\u043C", "\u041F\u0435\u0440\u0435\u0447\u0451\u0440\u043A\u043D\u0443\u0442\u044B\u0435 \u0437\u0430\u0440\u044F\u0434\u044B \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u0421\u043E\u0441\u0435\u0434\u043D\u0438\u0435 \u0432\u0440\u0430\u0433\u0438 \u043F\u043E\u0442\u0435\u0440\u044F\u044E\u0442 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0442\u0435\u0445\u043D\u0438\u043A\u0430\u043C \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "\u0413\u0440\u0430\u0432\u0438\u0442\u0430\u0446\u0438\u044F \u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442", "orbit", "gather"]
  };
  function boardStatuses(view) {
    var _a3, _b, _c, _d, _e, _f, _g, _h;
    return [
      { squares: [view.shield, ...(_a3 = view.warded) != null ? _a3 : []], kind: "guard", name: "\u0429\u0438\u0442" + (((_b = view.statusDurations) == null ? void 0 : _b.shield) ? " \xB7 \u0435\u0449\u0451 " + view.statusDurations.shield + " \u043F\u043E\u043B\u0443\u0445\u043E\u0434\u0430" : " \xB7 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442") },
      { squares: [view.jam, ...(_c = view.jammed) != null ? _c : []], kind: "lock", name: "\u0421\u043A\u043E\u0432\u0430\u043D\u044B" + (((_d = view.statusDurations) == null ? void 0 : _d.jam) ? " \xB7 \u0435\u0449\u0451 " + view.statusDurations.jam + " \u043F\u043E\u043B\u0443\u0445\u043E\u0434\u0430" : " \xB7 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442") },
      { squares: [view.barrier, ...(_e = view.barriers) != null ? _e : [], view.solidBarrier, ...(_f = view.solidBarriers) != null ? _f : []], kind: "wall", name: "\u0417\u0430\u0441\u043B\u043E\u043D" + (((_g = view.statusDurations) == null ? void 0 : _g.barrier) ? " \xB7 \u0435\u0449\u0451 " + view.statusDurations.barrier + " \u043F\u043E\u043B\u0443\u0445\u043E\u0434\u0430" : " \xB7 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442") },
      { squares: (_h = view.muted) != null ? _h : [], kind: "mute", name: "\u0422\u0435\u0445\u043D\u0438\u043A\u0438 \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u044B \xB7 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442" }
    ].map((status) => ({ ...status, squares: [...new Set(status.squares.filter((square) => Number.isInteger(square) && square >= 0))] }));
  }

  // public/ability-shapes.js
  var abilityStrokes = {
    spiral: ["4 4 5 4 5 3 3 3 3 5 6 5 6 2 2 2 2 6 7 6"],
    needle: ["0 8 3 3 4 5 8 0 5 5 4 3 0 8"],
    infinite: ["4 4 1 1 0 4 1 7 7 1 8 4 7 7 4 4"],
    flame: ["0 8 2 4 1 2 4 5 5 0 6 5 8 3 7 8"],
    inverted: ["1 1 5 0 8 3 7 7 3 8 5 5 5 2 1 1"],
    slash: ["1 1 4 5", "3 0 6 4", "5 0 8 3"],
    columns: ["1 7 1 4", "4 8 4 1", "7 7 7 4"],
    bolt: ["5 0 2 4 5 4 3 8"],
    crescent: ["6 0 2 2 1 5 3 7 6 8 4 5 4 2"],
    dial: ["4 0 4 1", "8 4 7 4", "4 8 4 7", "0 4 1 4", "4 2 4 4 6 5"],
    cut: ["1 7 4 4 3 4 7 0", "3 8 6 5"],
    star: ["4 0 5 3 8 4 5 5 4 8 3 5 0 4 3 3 4 0"],
    diamond: ["4 0 8 2 7 6 4 8 1 6 0 2 4 0", "0 2 4 4 8 2", "4 4 4 8"],
    arrow: ["7 1 3 4 7 7", "5 1 1 4 5 7"],
    swap: ["0 2 8 2 6 0", "8 6 0 6 2 8"],
    teeth: ["1 1 4 1 4 2 2 2 2 3 4 3 4 4 2 4 2 5 4 5 4 6 2 6 2 7 4 7 4 8", "6 0 6 8"],
    steps: ["1 1 7 1", "2 3 6 3", "3 5 5 5", "4 6 4 8"],
    crown: ["0 7 0 4 2 6 4 2 6 6 8 4 8 7 0 7", "4 0 4 1"],
    wall: ["1 8 1 1 7 1 7 8", "1 3 7 5 1 7", "7 3 1 5 7 7"],
    wedge: ["0 6 3 6 8 2 5 2 0 6", "1 8 7 5"],
    cloud: ["0 3 2 2 5 4 8 3", "1 5 3 4 5 6 7 5", "2 7 4 6 6 7"],
    braid: ["0 1 2 1 6 7 8 7", "0 7 2 7 6 1 8 1"],
    hook: ["7 2 5 0 2 0 0 3 0 6 2 8 6 8", "5 3 7 2 8 4"],
    fan: ["0 4 8 0", "1 4 8 4", "0 4 8 8"],
    hex: ["2 0 6 0 8 4 6 8 2 8 0 4 2 0", "0 4 8 4"],
    mirror: ["0 3 3 0 3 8 0 5 0 3", "8 3 5 0 5 8 8 5 8 3"],
    anvil: ["0 2 8 2 6 4 5 4 5 6 7 7 1 7 3 6 3 4 1 4 0 2", "4 0 4 1"],
    blocks: ["0 2 4 2 4 5 0 5 0 2", "4 4 8 4 8 7 4 7 4 4"],
    spring: ["1 7 7 7 2 5 7 4 2 2 7 1"],
    chevrons: ["1 2 4 4 1 6", "5 2 8 4 5 6"],
    embers: ["0 7 2 5 3 7 0 7", "3 5 5 3 6 6 3 5", "6 2 7 0 8 2"],
    anchor: ["4 0 4 7", "2 2 6 2", "0 4 1 7 4 8 7 7 8 4"],
    relay: ["0 4 8 4", "2 1 2 2", "4 5 4 8", "6 1 6 3"],
    cross: ["0 4 4 0 8 4 4 8 0 4", "0 8 8 0"],
    bracket: ["2 1 0 1 0 7 2 7", "1 4 8 4 6 2", "8 4 6 6"],
    tower: ["1 8 2 1 6 1 7 8", "1 7 7 7", "3 5 5 5", "3 0 3 2", "5 0 5 2"],
    wings: ["0 1 2 2 3 6 4 7 5 6 6 2 8 1", "1 3 3 4", "7 3 5 4"],
    clamp: ["0 1 0 3 2 5 3 5", "8 1 8 3 6 5 5 5", "2 8 6 8"],
    lattice: ["0 3 3 0 6 3 3 6 0 3", "2 5 5 2 8 5 5 8 2 5"],
    prism: ["0 7 4 0 8 7 0 7", "4 0 4 7", "2 4 6 4"],
    arches: ["0 7 0 3 2 1 6 1 8 3 8 7", "2 7 2 4 4 3 6 4 6 7", "4 7 4 5"],
    orbit: ["0 2 3 0 7 1 8 5 5 8 1 7 0 4", "2 5 3 2 6 3 6 5 4 6 3 5"]
  };
  function attachAbilityStrokes(node2, shape, motion2, source) {
    const motif = document.createElement("span");
    motif.className = "ability-motif";
    motif.dataset.motion = source ? "charge" : motion2;
    for (const stroke of abilityStrokes[shape]) {
      const points = stroke.split(" ").map(Number);
      for (let index = 2; index < points.length; index += 2) {
        const [x, y, endX, endY] = points.slice(index - 2, index + 2);
        const line = document.createElement("i");
        line.style.left = "".concat(12.5 * x, "%");
        line.style.top = "".concat(12.5 * y, "%");
        line.style.width = "".concat(12.5 * Math.hypot(endX - x, endY - y), "%");
        line.style.transform = "rotate(".concat(Math.atan2(endY - y, endX - x), "rad)");
        motif.append(line);
      }
    }
    node2.append(motif);
  }

  // public/power-silhouettes.js
  var powerSilhouettes = {
    tuskAct4:[11,43,207,12,6,96],
    killerQueen: [6,17,95,5,3,75],
    purpleHaze: [7,46,114,6,4,76],
    bitesTheDust: [8,75,133,7,5,77],
    goldRequiem: [9,104,152,8,6,78],
    kamui: [10,133,171,9,7,79],
    amaterasu: [11,162,190,10,8,80],
    cleave: [6,191,209,11,9,81],
    cursedSpeech: [7,220,228,12,10,82],
    madeInHeaven: [4,11,80,3,4,65],
    whitesnake: [5,34,97,4,5,66],
    softWet: [6,57,114,5,6,67],
    kageBunshin: [7,80,131,6,7,68],
    kawarimi: [8,103,148,7,8,69],
    sharingan: [9,126,165,8,9,70],
    domainExpansion: [10,149,182,9,10,71],
    blackFlash: [4,172,199,10,11,72],
    boogieWoogie: [5,195,216,11,12,73],
    transmutation: [6,218,233,3,13,74],
    philosopherStone: [7,241,250,4,14,75],
    deconstruction: [8,264,267,5,4,76],
    rasengan: [8, 15, 320, 4, 8, 90],
    chidori: [5, -50, 65, 3, 18, 95],
    infinity: [10, 0, 300, 4, 9, 65],
    flameAlchemy: [7, 190, 130, 6, 14, 73],
    cMoon: [6, 230, 150, 12, 4, 80],
    world: [12, 0, 360, 2, 13, 69],
    crimson: [7, 141, 45, 16, 2, 77],
    platinum: [5, -45, 135, 14, 3, 92],
    diamond: [6, 30, 360, 9, 9, 59],
    hand: [4, -30, 58, 12, 3, 69],
    d4c: [4, 45, 360, 13, 5, 76],
    zipper: [9, -64, 128, 5, 3, 65],
    echoes: [3, 64, 52, 16, 3, 55],
    gold: [8, 178, 181, 7, 9, 77],
    hierophant: [7, 180, 183, 3, 13, 56],
    shadow: [5, 119, 90, 14, 3, 74],
    smoke: [8, 0, 359, 10, 10, 55],
    shadowSwap: [6, 209, 147, 13, 3, 64],
    recall: [10, 100, 285, 6, 4, 64],
    repulsion: [5, -45, 88, 14, 4, 97],
    domain: [6, 0, 360, 12, 8, 86],
    mirror: [4, 44, 360, 7, 15, 55],
    reforge: [5, 182, 180, 4, 10, 84],
    stone: [4, 215, 111, 12, 8, 49],
    spring: [4, 220, 100, 12, 4, 74],
    retreat: [4, 125, 108, 12, 3, 68],
    trail: [6, 155, 70, 5, 9, 77],
    anchor: [4, 28, 180, 5, 13, 53],
    relay: [5, -22, 46, 11, 4, 72],
    silence: [4, 0, 360, 16, 2, 51],
    evacuate: [4, -32, 63, 16, 3, 75],
    sentry: [5, 179, 183, 3, 16, 68],
    falcon: [3, -36, 76, 19, 3, 96],
    latch: [4, 44, 360, 10, 6, 65],
    greenLattice: [8, 22, 360, 7, 5, 56],
    prism: [3, -30, 360, 10, 11, 81],
    corridor: [6, -45, 88, 5, 12, 82],
    gravity: [9, 15, 360, 4, 7, 61],
    stormVault: [6, -85, 180, 3, 15, 80],
    moonSeal: [7, 209, 150, 7, 5, 65],
    arise: [5, 205, 143, 4, 12, 57],
    shadowOath: [8, 219, 107, 6, 12, 81]
  };

  // public/board-motion.js
  var powerMotion = {
    killerQueen:["strike","◇","force"], purpleHaze:["mist","◆","jam"], bitesTheDust:["dial","↶","time"],
    kamui:["portal","◉","portal"], amaterasu:["ember","✦","jam"], cleave:["slash","╱","force"], cursedSpeech:["seal","止","jam"],
    whitesnake:["cut","×","jam"], softWet:["pull","○","force"], kageBunshin:["shade","影","barrier"], kawarimi:["exchange","⇄","swap"],
    sharingan:["ward","◉","shield"], domainExpansion:["ward","領","jam"], blackFlash:["strike","✦","shield"], boogieWoogie:["exchange","⇆","swap"],
    transmutation:["forge","◇","convert"], philosopherStone:["crystal","✧","shield"], deconstruction:["cut","▧","force"],
    tuskAct4:["force","🌀","force"],
    rasengan: ["force", "\u25CE", "force"],
    chidori: ["slash", "\u03DF", "hop"],
    infinity: ["ward", "\u221E", "shield"],
    flameAlchemy: ["bloom", "\u2668", "force"],
    cMoon: ["pull", "\u263E", "force"],
    world: ["dial", "\u25F7", "time"],
    crimson: ["cut", "\u2571", "time"],
    platinum: ["slash", "\u2737", "hop"],
    diamond: ["crystal", "\u25C7", "shield"],
    hand: ["pull", "\u203A", "force"],
    d4c: ["exchange", "\u21C4", "swap"],
    zipper: ["zipper", "\u2301", "portal"],
    echoes: ["seal", "\u2193", "jam"],
    gold: ["bloom", "\u273F", "summon"],
    hierophant: ["wall", "\u25A5", "barrier"],
    shadow: ["shade", "\u25E2", "hop"],
    smoke: ["mist", "\u224B", "shield"],
    shadowSwap: ["shade", "\u21C6", "swap"],
    recall: ["portal", "\u21B6", "swap"],
    repulsion: ["force", "\xBB", "force"],
    domain: ["ward", "\u2B21", "shield"],
    mirror: ["exchange", "\u25C8", "transfer"],
    reforge: ["forge", "\u265E", "summon"],
    stone: ["wall", "\u25A6", "barrier"],
    spring: ["force", "\u2303", "hop"],
    retreat: ["ward", "\u21B6", "shield"],
    trail: ["ember", "\u2234", "barrier"],
    anchor: ["ward", "\u2299", "shield"],
    relay: ["pulse", "\u2726", "transfer"],
    silence: ["cut", "\xD7", "jam"],
    evacuate: ["force", "\u2227", "force"],
    sentry: ["wall", "\u25A4", "barrier"],
    falcon: ["slash", "\u27CB", "hop"],
    latch: ["seal", "\u229E", "jam"],
    greenLattice: ["lattice", "\u25A7", "barrier"],
    prism: ["lattice", "\u25C7", "shield"],
    corridor: ["portal", "\u22C8", "barrier"],
    gravity: ["gravity", "\u25CE", "jam"],
    stormVault: ["storm", "\u03DF", "shield"],
    moonSeal: ["lattice", "\u263E", "barrier"],
    arise: ["shade", "\u265F", "summon"],
    shadowOath: ["shade", "\u2659", "convert"]
  };
  var jumpShape = (from, to) => {
    const file = Math.abs(from % 8 - to % 8);
    const rank = Math.abs((from >> 3) - (to >> 3));
    return file * rank === 2;
  };
  function boardMotion(before, after) {
    var _a3, _b, _c, _d, _e, _f, _g, _h, _i, _j;
    const move = after.log[0];
    if (!before.ready || before.side !== after.side || !move || move.number !== ((_b = (_a3 = before.log[0]) == null ? void 0 : _a3.number) != null ? _b : 0) + 1) return null;
    const origins = /* @__PURE__ */ new Map();
    for (const [square, piece] of before.board.entries()) if (piece) origins.set(piece.id, { square, piece });
    const pieces2 = [];
    for (const [square, piece] of after.board.entries()) {
      if (!piece) continue;
      const origin = origins.get(piece.id);
      origins.delete(piece.id);
      if (!origin) pieces2.push({ piece, from: square, to: square, kind: "appear" });
      else if (origin.square !== square) pieces2.push({
        piece: origin.piece,
        from: origin.square,
        to: square,
        kind: move.portal || ["recall", "zipper"].includes(move.power) ? "portal" : "glide"
      });
      else if (origin.piece.side !== piece.side) {
        pieces2.push(
          { piece: origin.piece, from: square, to: square, kind: "dissolve" },
          { piece, from: square, to: square, kind: "rising" }
        );
      } else if (origin.piece.kind !== piece.kind) pieces2.push({ piece: origin.piece, from: square, to: square, kind: "morph" });
    }
    for (const { square, piece } of origins.values()) pieces2.unshift({ piece, from: square, to: square, kind: "disappear" });
    const stand = STANDS[move.power];
    const capture = move.captured && !move.power && !move.portal;
    const [style, glyph, family] = (_c = powerMotion[move.power]) != null ? _c : move.portal ? ["portal", "", "portal"] : [];
    const color = (_d = stand == null ? void 0 : stand.color) != null ? _d : move.portal ? "#bce6ff" : "#f6edce";
    const targets = /* @__PURE__ */ new Set([move.to, move.pullTo, move.wallTo]);
    if (family && move.from !== move.to) targets.add(move.from);
    if (family === "shield") {
      if (Number.isInteger(after.shield) && after.shield >= 0) targets.add(after.shield);
      for (const square of (_e = after.warded) != null ? _e : []) targets.add(square);
    }
    if (family === "jam") for (const square of (_f = after.jammed) != null ? _f : []) targets.add(square);
    const effects2 = [];
    if (family) {
      for (const square of targets) if (Number.isInteger(square)) {
        effects2.push({
          square,
          color,
          style: move.power === "crimson" && !move.erased ? "source" : square === move.from && square !== move.to && !["portal", "time", "swap"].includes(family) ? "source" : style,
          family,
          glyph: square === move.to ? glyph : "",
          delay: square === move.from && square !== move.to ? 0 : move.power === "world" && move.bonus ? timeLock : (_i = (_h = powerContact[move.power]) != null ? _h : (_g = powerSounds[move.power]) == null ? void 0 : _g[3]) != null ? _i : 90
        });
      }
    } else {
      effects2.push({
        square: move.to,
        color,
        style: move.promotion ? "forge" : move.recruit ? "summon" : move.captured ? "strike" : "landing",
        glyph: move.promotion ? "\u2726" : "",
        delay: capture ? captureContact : move.recruit ? 30 : move.castle ? 90 : 105
      });
      if (move.castle && pieces2.length === 2) {
        const rook = pieces2.find((part) => part.piece.kind === "R");
        if (rook) effects2.push({ square: rook.to, color, style: "landing", delay: 175 });
      }
    }
    if (move.awaken && STANDS[move.awaken]) effects2.push({ square: move.to, color: STANDS[move.awaken].color, style: "pulse", glyph: "\u2726", delay: 190 });
    const routeEnd = (_j = move.pullTo) != null ? _j : move.to;
    const routeStart = move.pullTo === void 0 ? move.from : move.to;
    const trail = Number.isInteger(routeStart) && routeStart !== routeEnd && (family || move.captured || move.castle || move.promotion) ? { from: routeStart, to: routeEnd, color, style: move.power === "crimson" && !move.erased ? "strike" : family != null ? family : "strike" } : null;
    const wash = (move.power === "crimson" ? move.erased : ["domain", "gravity", "arise", "shadowOath"].includes(move.power)) ? { style, color } : null;
    const oldStatuses = boardStatuses(before);
    const statuses = boardStatuses(after);
    const expired = oldStatuses.flatMap(({ kind, squares: squares2 }, index) => squares2.filter((square) => !statuses[index].squares.includes(square)).map((square) => ({ square, kind })));
    const brokenShield = expired.filter((status) => status.kind === "guard").map((status) => status.square);
    const impact = capture ? { square: move.to, from: move.from } : null;
    const preparation = family && !effects2.some((effect) => effect.square === move.from && effect.style === "source") ? { square: move.from, color, style: "source", family, delay: 0 } : null;
    return { move, pieces: pieces2, effects: effects2, preparation, trail, wash, family, impact, brokenShield, expired };
  }
  function coordinates(square, side) {
    const file = square % 8;
    const rank = Math.floor(square / 8);
    return side === "b" ? [7 - file, rank] : [file, 7 - rank];
  }
  function createBoardMotion(layer, pieceImage2 = (piece) => "/".concat(piece.side).concat(piece.kind, ".png")) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let playing = [];
    let timer2;
    function clear() {
      window.ChronoCinema?.clear(layer);
      clearTimeout(timer2);
      for (const { sprite, destination } of playing) {
        sprite.remove();
        destination == null ? void 0 : destination.classList.remove("piece-in-flight");
      }
      playing = [];
    }
    function add(sprite, from, to, side, destination) {
      const [x, y] = coordinates(from, side);
      const [nextX, nextY] = coordinates(to, side);
      sprite.style.left = "".concat(12.5 * x, "%");
      sprite.style.top = "".concat(12.5 * y, "%");
      sprite.style.setProperty("--shift-x", "".concat((nextX - x) * 100, "%"));
      sprite.style.setProperty("--shift-y", "".concat((nextY - y) * 100, "%"));
      layer.appendChild(sprite);
      destination == null ? void 0 : destination.classList.add("piece-in-flight");
      playing.push({ sprite, destination });
      sprite.addEventListener("animationend", (event) => {
        if (event.target !== sprite || event.pseudoElement) return;
        sprite.remove();
        destination == null ? void 0 : destination.classList.remove("piece-in-flight");
      });
    }
    function overlay(name, color) {
      const element = document.createElement("span");
      element.className = name;
      element.style.setProperty("--impact-color", color);
      layer.appendChild(element);
      playing.push({ sprite: element });
      element.addEventListener("animationend", (event) => {
        if (event.target === element && !event.pseudoElement) element.remove();
      });
      return element;
    }
    return {
      clear,
      releaseTime(square, side, delay) {
        if (reduced.matches || document.hidden || !Number.isInteger(square)) return;
        const release = overlay("board-wash wash-release", "#ffc969");
        const [x, y] = coordinates(square, side);
        release.style.setProperty("--release-x", "".concat((x + 0.5) * 12.5, "%"));
        release.style.setProperty("--release-y", "".concat((y + 0.5) * 12.5, "%"));
        release.style.setProperty("--release-delay", "".concat(delay, "ms"));
      },
      play(plan, side, tiles, playerSide = side) {
        var _a3, _b, _c;
        clear();
        window.ChronoCinema?.motion(layer, {...plan, cinemaName: STANDS[plan.move?.power||plan.move?.awaken]?.name}, side);
        if (reduced.matches || document.hidden) return;
        for (const { piece, from, to, kind } of plan.pieces) {
          const sprite = document.createElement("img");
          sprite.src = pieceImage2(piece);
          sprite.alt = "";
          sprite.draggable = false;
          const jumping = kind === "glide" && (plan.family === "hop" || piece.kind === "N" && jumpShape(from, to));
          const appearance = kind === "appear" ? (_a3 = { arise: "rising", gold: "reborn" }[plan.move.power]) != null ? _a3 : kind : kind === "portal" && plan.move.power === "zipper" ? "zip" : kind;
          const contact = plan.impact && from === plan.impact.from && to === plan.impact.square;
          const castle2 = plan.move.castle && kind === "glide";
          const movement = contact ? jumping ? "contact-leap" : "contact-slide" : castle2 ? "castle" : jumping ? "leap" : appearance;
          sprite.className = "board-sprite sprite-".concat(movement);
          if (kind === "disappear") {
            sprite.style.setProperty("--sprite-delay", plan.impact ? "".concat(captureContact, "ms") : plan.move.portal ? "180ms" : "110ms");
            if (plan.impact) {
              const [sx, sy] = coordinates(plan.impact.from, side), [tx, ty] = coordinates(plan.impact.square, side);
              sprite.style.setProperty("--fall-angle", "".concat(Math.atan2(ty - sy, tx - sx), "rad"));
              sprite.classList.add("sprite-captured");
            }
          }
          if (piece.kind === "R" && plan.move.castle) sprite.style.setProperty("--sprite-delay", "40ms");
          if (kind === "rising" && plan.move.power === "shadowOath") sprite.style.setProperty("--sprite-delay", "".concat(powerContact.shadowOath, "ms"));
          add(sprite, from, to, side, ["disappear", "dissolve"].includes(kind) ? null : (_b = tiles[to]) == null ? void 0 : _b.image);
        }
        for (const { square, kind } of plan.expired) {
          const release = document.createElement("span");
          release.className = "board-impact impact-expired expired-".concat(kind).concat(kind === "guard" ? " impact-shatter" : "");
          add(release, square, square, side, null);
        }
        const cues = plan.preparation ? [plan.preparation, ...plan.effects] : plan.effects;
        for (const { square, color, style, family, glyph, delay } of cues) {
          const sprite = document.createElement("span");
          sprite.className = "board-impact impact-".concat(style);
          if (style === "strike" && plan.move.captured && layer.closest('[data-fame-capture="shard-capture"]') && plan.move.side === playerSide) sprite.classList.add("fame-shard-impact");
          sprite.style.setProperty("--impact-color", color);
          sprite.style.setProperty("--impact-delay", "".concat(delay != null ? delay : 0, "ms"));
          sprite.textContent = glyph != null ? glyph : "";
          const profile = abilityFeedback[plan.move.power];
          if (profile && (plan.move.power !== "crimson" || plan.move.erased)) {
            attachAbilityStrokes(sprite, profile[5], profile[6], style === "source");
          }
          const impact = style === "strike" && plan.impact;
          if (impact) {
            const [sx, sy] = coordinates(impact.from, side), [tx, ty] = coordinates(impact.square, side);
            sprite.style.setProperty("--strike-angle", "".concat(Math.atan2(ty - sy, tx - sx), "rad"));
          }
          if (family) sprite.dataset.family = family;
          if (impact || family && glyph) {
            sprite.dataset.family = family;
            const flecks = document.createElement("span");
            flecks.className = "impact-flecks";
            const [count, start3, sweep, width, height, distance] = (_c = powerSilhouettes[plan.move.power]) != null ? _c : [6, 19, 360, 7, 7, 64];
            flecks.style.setProperty("--shard-width", "".concat(width, "%"));
            flecks.style.setProperty("--shard-height", "".concat(height, "%"));
            flecks.style.setProperty("--shard-flight", "".concat(distance / 38, "em"));
            for (let i = 0; i < count; i++) {
              const particle = document.createElement("i");
              particle.style.setProperty("--ray", "".concat(start3 + i * (sweep / count), "deg"));
              flecks.append(particle);
            }
            sprite.append(flecks);
          }
          add(sprite, square, square, side, null);
        }
        if (plan.trail) {
          const { from, to, color, style } = plan.trail;
          const [x, y] = coordinates(from, side), [endX, endY] = coordinates(to, side);
          const ribbon = overlay("board-trail trail-".concat(style), color);
          if (plan.move.power === "crimson" && plan.move.erased) ribbon.dataset.power = "crimson";
          ribbon.style.left = "".concat((x + 0.5) * 12.5, "%");
          ribbon.style.top = "".concat((y + 0.5) * 12.5, "%");
          ribbon.style.width = "".concat(Math.hypot(endX - x, endY - y) * 12.5, "%");
          ribbon.style.setProperty("--trail-angle", "".concat(Math.atan2(endY - y, endX - x), "rad"));
          if (style === "swap") {
            const back = overlay("board-trail trail-swap trail-back", color);
            back.style.left = "".concat((endX + 0.5) * 12.5, "%");
            back.style.top = "".concat((endY + 0.5) * 12.5, "%");
            back.style.width = ribbon.style.width;
            back.style.setProperty("--trail-angle", "".concat(Math.atan2(y - endY, x - endX), "rad"));
          }
        }
        if (plan.wash) overlay("board-wash wash-".concat(plan.wash.style), plan.wash.color);
        timer2 = setTimeout(clear, 900);
      }
    };
  }

  // public/timeline-map.js
  var pad = (number) => String(number).padStart(2, "0");
  var branchName = (id) => "\u0412\u0435\u0442\u043A\u0430 ".concat(pad(id));
  var halfMoveName = (index) => index === 0 ? "\u041D\u0430\u0447\u0430\u043B\u043E \u043F\u0430\u0440\u0442\u0438\u0438" : "\u0425\u043E\u0434 ".concat(Math.ceil(index / 2), " \xB7 ").concat(index % 2 ? "\u0431\u0435\u043B\u044B\u0435" : "\u0447\u0451\u0440\u043D\u044B\u0435");
  function timeMapLayout(game2, route) {
    const windowSize = Math.max(...TIMELINE_VARIANTS[game2.variant].distances) + 1;
    const active = { id: game2.id, history: game2.history, start: Math.max(0, game2.history.length - windowSize) };
    const rows = [active, ...game2.archives.slice().reverse().map((archive) => ({
      id: archive.id,
      history: archive.history,
      start: archive.fork
    }))];
    for (const row of rows) row.joins = [];
    const ticks = new Set(active.history.length === 1 ? [-2, -1] : []);
    for (const [rowNumber, row] of rows.entries()) {
      for (let index = row.start; index < row.history.length; index++) ticks.add(index);
      if (rowNumber === 0) continue;
      let fork = -1;
      for (const [above, earlier] of rows.slice(0, rowNumber).entries()) {
        let shared = 0;
        while (row.history[shared] && row.history[shared] === earlier.history[shared]) shared++;
        if (shared - 1 <= fork) continue;
        fork = shared - 1;
        row.parent = above;
      }
      row.fork = fork;
      if (row.parent !== void 0) rows[row.parent].joins.push(fork);
      ticks.add(fork);
    }
    if (route) {
      ticks.add(route.fork);
      ticks.add(route.fork + 1);
    }
    const columns = [];
    for (const tick of Array.from(ticks).sort((a, b) => a - b)) {
      if (columns.length && tick > columns[columns.length - 1] + 1) columns.push(null);
      columns.push(tick);
    }
    return { rows, columns };
  }
  function node(tag, name, text) {
    const result = document.createElement(tag);
    result.className = name;
    if (text) result.textContent = text;
    return result;
  }
  function lastMove(match) {
    const move = match.log[0];
    return move ? "".concat(squareName(move.from), " ").concat(move.captured ? "\xD7" : "\u2013", " ").concat(squareName(move.to)) : "\u041D\u0430\u0447\u0430\u043B\u043E";
  }
  function makeTimeMap(container, open, pieceImage2) {
    const images = /* @__PURE__ */ new Map();
    let visible = [];
    function draw(canvas, match) {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const tile = canvas.width / 8;
      const last = match.log[0];
      for (const [i, piece] of match.position.board.entries()) {
        const file = i % 8, rank = 7 - Math.floor(i / 8);
        const x = file * tile, y = rank * tile;
        ctx.fillStyle = i === (last == null ? void 0 : last.to) ? "#56d0d5" : (file + rank) % 2 ? "#49658d" : "#9eb6cb";
        ctx.fillRect(x, y, tile, tile);
        if (i === (last == null ? void 0 : last.from)) {
          ctx.strokeStyle = "#b3fbff";
          ctx.lineWidth = 2;
          ctx.strokeRect(x + 2, y + 2, tile - 4, tile - 4);
        }
        if (!piece) continue;
        const sprite = images.get(pieceImage2(piece));
        if ((sprite == null ? void 0 : sprite.complete) && sprite.naturalWidth) ctx.drawImage(sprite, file * tile, rank * tile, tile, tile);
      }
    }
    for (const side of ["w", "b"]) for (const kind of "KQRBNP") {
      const url = pieceImage2({ side, kind });
      const sprite = new Image();
      images.set(url, sprite);
      sprite.addEventListener("load", () => {
        for (const [canvas, match] of visible) draw(canvas, match);
      });
      sprite.src = url;
    }
    return function render2(game2, selected2, jumpPoints, follow, archivePoints = /* @__PURE__ */ new Map(), route = null) {
      var _a3, _b;
      const { rows, columns } = timeMapLayout(game2, route);
      const graph = node("div", "time-graph");
      graph.style.setProperty("--time-columns", columns.length);
      let selectedNode;
      visible = [];
      for (const [rowIndex, row] of rows.entries()) {
        const active = rowIndex === 0;
        const end2 = row.history.length - 1;
        const line = node("div", "time-row");
        line.classList.toggle("time-row-live", active);
        line.classList.toggle("time-row-selected", row.id === selected2.id);
        const label = node("div", "time-row-caption", branchName(row.id));
        label.append(node("span", "", active ? "\u0410\u043A\u0442\u0438\u0432\u043D\u0430" : "\u0410\u0440\u0445\u0438\u0432"));
        line.append(label);
        const first = columns.indexOf(Math.min(row.start, ...row.joins, (_a3 = row.fork) != null ? _a3 : row.start));
        const last = columns.indexOf(end2);
        const rail = node("span", "time-rail");
        rail.style.gridColumn = "".concat(row.start === 0 && active ? 2 : first + 2, " / ").concat(last + 3);
        rail.setAttribute("aria-hidden", "true");
        line.append(rail);
        for (const [col, index] of columns.entries()) {
          const isRouteStart = (route == null ? void 0 : route.from) === row.id && index === route.fork;
          const isRouteEnd = (route == null ? void 0 : route.to) === row.id && index === route.fork + 1;
          const usable = index !== null && (isRouteStart || isRouteEnd || index === row.fork || row.joins.includes(index) || index >= row.start && index <= end2);
          if (!usable && !(active && (index < 0 || index === null && col > first && col < last))) continue;
          const slot = node("div", "time-slot");
          slot.style.gridColumn = col + 2;
          if (usable) {
            const match = row.history[index];
            const current = active && index === end2;
            const chosen = row.id === selected2.id && index === selected2.index;
            const canJump = active ? jumpPoints.includes(index) : (_b = archivePoints.get(row.id)) == null ? void 0 : _b.includes(index);
            const button2 = node("button", "time-node");
            button2.type = "button";
            button2.dataset.branch = row.id;
            const endpoint = isRouteStart ? "from" : isRouteEnd ? "to" : null;
            if (endpoint) button2.dataset.route = endpoint;
            button2.dataset.ply = index;
            button2.dataset.kind = current ? "current" : canJump ? "jump" : active ? "past" : "archive";
            button2.setAttribute("aria-pressed", String(chosen));
            const endpointLabel = endpoint === "from" ? "\u0422\u043E\u0447\u043A\u0430 \u0440\u0430\u0437\u0432\u0438\u043B\u043A\u0438" : endpoint === "to" ? "\u041F\u0435\u0440\u0432\u044B\u0439 \u0445\u043E\u0434 \u043D\u043E\u0432\u043E\u0439 \u0432\u0435\u0442\u043A\u0438" : "";
            button2.setAttribute("aria-label", [
              branchName(row.id),
              halfMoveName(index),
              endpointLabel,
              current ? "\u0441\u0435\u0439\u0447\u0430\u0441" : canJump ? active ? "\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043F\u0440\u044B\u0436\u043E\u043A" : "\u043C\u043E\u0436\u043D\u043E \u043E\u0436\u0438\u0432\u0438\u0442\u044C \u0432\u0435\u0442\u043A\u0443" : "\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440"
            ].filter(Boolean).join(", "));
            button2.addEventListener("click", (event) => open(row.id, index, event.detail === 0));
            if (chosen) selectedNode = button2;
            const canvas = node("canvas", "time-mini");
            canvas.setAttribute("aria-hidden", "true");
            canvas.width = canvas.height = 144;
            draw(canvas, match);
            visible.push([canvas, match]);
            const preview = node("span", "time-mini-stage");
            preview.append(canvas);
            button2.append(preview, node("span", "time-node-move", lastMove(match)), node("span", "time-node-label", endpoint ? endpoint === "from" ? "\u0420\u0430\u0437\u0432\u0438\u043B\u043A\u0430" : "\u041D\u043E\u0432\u0430\u044F \u0432\u0435\u0442\u043A\u0430" : current ? "\u0421\u0435\u0439\u0447\u0430\u0441" : canJump ? active ? "\u041F\u0440\u044B\u0436\u043E\u043A" : "\u041E\u0436\u0438\u0432\u0438\u0442\u044C" : index === row.fork ? "\u0420\u0430\u0437\u0432\u0438\u043B\u043A\u0430" : ""));
            slot.append(button2);
          } else {
            const ghost = node("span", index === null ? "time-gap" : "time-ghost", index === null ? "\xB7\xB7\xB7" : "");
            ghost.setAttribute("aria-hidden", "true");
            slot.append(ghost);
          }
          line.append(slot);
        }
        if (!active && row.parent !== void 0) {
          const connector = node("span", "time-connector");
          connector.style.gridColumn = columns.indexOf(row.fork) + 2;
          connector.style.setProperty("--time-rise", rowIndex - row.parent);
          connector.setAttribute("aria-hidden", "true");
          line.append(connector);
        }
        graph.append(line);
      }
      const scroll = container.parentElement;
      const previousOffset = scroll.scrollLeft;
      container.textContent = "";
      container.append(graph);
      scroll.scrollLeft = previousOffset;
      if (follow && selectedNode) {
        const frame2 = scroll.getBoundingClientRect(), selected3 = selectedNode.getBoundingClientRect();
        if (selected3.right > frame2.right - 12) scroll.scrollLeft += selected3.right - frame2.right + 12;
        if (selected3.left < frame2.left + 12) scroll.scrollLeft -= frame2.left - selected3.left + 12;
      }
      return selectedNode;
    };
  }

  // public/timeline-stage-layout.js
  function neighbouringPositions(game2, branch, index, jumps, recoverable) {
    var _a3;
    const neighbours = [];
    function add(id, ply, history2, kind) {
      if (neighbours.length === 2 || id === branch && ply === index || neighbours.some((item) => item.branch === id && item.index === ply)) return;
      neighbours.push({ branch: id, index: ply, match: history2[ply], kind });
    }
    const end2 = game2.history.length - 1;
    add(game2.id, end2, game2.history, "live");
    for (const archive of [...game2.archives].reverse()) {
      const available = (_a3 = recoverable.get(archive.id)) != null ? _a3 : [];
      const action = available.find((ply) => archive.id !== branch || ply !== index);
      if (action !== void 0) add(archive.id, action, archive.history, "revive");
      else add(archive.id, archive.history.length - 1, archive.history, "archive");
    }
    for (const point of jumps) add(game2.id, point, game2.history, "jump");
    if (end2 > 0) add(game2.id, end2 - 1, game2.history, "past");
    return neighbours;
  }

  // public/time-wB.png
  var time_wB_default = "data:image/png;base64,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";

  // public/time-wK.png
  var time_wK_default = "data:image/png;base64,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";

  // public/time-wN.png
  var time_wN_default = "data:image/png;base64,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";

  // public/time-wP.png
  var time_wP_default = "data:image/png;base64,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";

  // public/time-wQ.png
  var time_wQ_default = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHwAAAB8CAYAAACrHtS+AAA0+ElEQVR42tW9eZAl110m+p0t8+Td6tbS3bc3qdra2nvjVXgwtEG2ZfAMfjEwFh5mWGYIL4Ml8zzeZWw/vAAGazABxgM2EAPPfu8xYCZMGI+xMAyLbAmH7BCoZUt2d0vqru6u5VbdJbezvD9OVqlcupl5smRe+FVERd++lXlvZp5zfsv3fb/fAQAQQnZ+Z/3sfn/79d7j9567+7iyH5/vK/usWefu/XvVMWX3UfX9Ta+76juf6HX6nFP5HbsHffcBVQPW5CZ9BqluUpXdQNmE3XsfVQ9t1r3XTfqmk61q4KomXt29zTq2bPzYrC+w1u5rBtbNzFkXuf1du4+x1tZONN9Jtve76lb0rOvxWjE117P9u/fzm05030W4+xnOPL5uRZbNpqrZ7bM6fcyq78r0sVZ111634p+I+a/6zKpr9D3X2xI3Mb/78Wc+MUKTyeXz2icGaWK1mqxyn7jFd/L5LLQ61/W46/JZlT6mpIn/eiJBx6ybq1uFdb687ByfgfW1OPtxUfu1fGXnMJ8Vsdun1wVOu33U3t+9sYHvDc/yR1X+cNbM3/vde/151bXN+h7fCdMk6/ENBPde997nVGmxm8y8piZzv4FNU3P/RGKOutRnP66t6hzfbGi/gWLTbMrbz+zngnx9jk/65htcVmUJPsFQ2cA8kRXu4xKaTCbfFJIQ0gwMaBI17+fGfAPGuuCl7Ng63+6LD3w7MIimK7ZqYfgErtvvsSYPvAnKM+sG9/rCOt9chg9UfX9ZvDHr/aqHVRcf1LmjJsftJ1Aum1SzcITKCVqH2Ox3RVT5aN/83ncV+64EH3StSTrpc56Pm9kvuubl6nyBkv3m303z+v3k4j4rxSc4q8vxm3zXE+UbmuIF3uBQk4ChiS+v88F1Eet+ELn9QJA+k36/E3Y/oFATq7ifoHBf0FzTAK/JA66aGE8U6WqaDfjg3ftZnT6gji9E3Ngi+KZFTZidpvBmnc99IoP27bi+J0J9VrmEpi6taUA365mxpunUfuDWugupir7rrEsVCliVKZSxWD5BUFOu3/ea69DFJvFMVeTu5V/rzE3TyN2Xe38iTNUTQbC+XfFDk/RqP8xbE5dbOkGb0IJPBJ3yRY98B+WJIFNNgZkmKJ2Pf96v62qC+H2LD6/LvZsyQ74Ef5NV3cTUNpVWNcXrm4gVfPlv3/y/Kfu4+4dX+be9bNHeY2cdv5ctq0O9qhCwKoZr+3XZ+VXs169+6PaBylKZUjZ855s+MGwSf+z+3rLJsP1syhDCvfe/d9B80cIyBU+N9SOP+4CyAa4KOGY9AN/B9H3gs65hb1BSdZ2/cPutA5pvvqW3sHAahPZJu38ms+yjb3z9Oz41ayB9noPPPddd895JMet12SD6XO/uH7afPHM/NFwTrdt+GLI6X/bKf/Ov+kth+o6rT1z1GktwbPmGZ/Sve8qzrj3xpOtOHTwQ/dn/+usvDZvQoLOi+6ZQaR0xVGdBqwa2TMPHZ83cupVc9brqIveugjIS3/e433j7v+uvy8WTEbKT4dKxMwePHLv37MOreOutb0z2XtvzTh6+0erkJ48fX5aHjizjni/9NQ4cuwajzY3lBclve/t73/2299/+7mTWKn//+9406LXDkxuXL66YueNn3/3W9yRlk7JsJZe5p7KfKjfgYxHKLCivy1X3+uyqGV9npmYNaNVnV5nKl730pf1L4/RdB7vqFsJlP5IBjh8+9uf3f/me11prV/ZOkocfubB8eCHsZ2kMlad46okTOPflz0NwKqlsnZbxlgSQ7P6Ot7/5df2FSN/CaHZbr3dg0J2bT+YPHv3CL77vDW97y9vvOFvnAuqYNx8TXOZqfRjEvSYfAGhZIFDlM2YFHntvfNZKrbqZWaug7CZuv/XH5A887/hrDiz23vCk5RODp9zwZNkWTB4aHLv5KU9/+h1vfucb+3snW//QETm46ig2R2Pc99AKLuVdHDp0FdLxJiSz0JrKvQ8zWb94Y0D1Hc991nNO0ulG/8ChI4MnP/XULc/+Fze95cMf/eCgLICd9Vz2rr6qZztrQHd/Ttm5PhOOzxqQqguri1DrrISv+aqK5L/01fP4vmcdf+XJZz4dT37Gjbj48IPoMY1z33xA0iA8ffXTbjr5X//7i/qbm8ngyur6Dfl0ayDa5JRZOAgzfxSL3TYyS7HJBcCPIRhvDZ50w/E7fuOPX77S77T+qhWylY3N8crh5O9ffeXRFXnViZP45kMPANkU66uX8NA/3vOKzXH2+9balSqz2yQgrluZu5+JT8ZSZll4WeTZZMCqRP515qvKb5fdwI2nTixb5IML57+B3twiSLyJE4eP46GNS8i2NgeWyT/55hUrQ6r7bSkQdRbR63XBuz20oggKHK2QY2HpIMzBgzj/6MODXOlbWFuCErwhSbNhGATDjXXZjxaP4twj5/Hkq69GKBi+es+d0Fk+MMn0JCHkrqqBrssmqnxt2fOoixlmvb/7OfNZfrhqde01wWV+bNb7s4LDuvx0ltX5+sNbyZOvipJRnODC2X/C4NBRKGNgswnmBiewvsEHYZCjE7URUKDFDcKAYb4dYH6uhVwZxMqg120jCgPE0ynWNsdgSkFpDWtMf7gx7A+iHqJ+B2sXz6KDFJPpBJurl5GnKmGKDqvcX1m+3iRmqhrIKpdQVcVDtwd4r7+pSnWqAq+qtKpsRe81V1VW4Zdvf7W85trFftTtrSwevgrh0nFsaIpzq6sgnYNYPHgMuaY4emAOB+fn0Ou28aTDc+i0WpjrdXHV0SPgjICqFA+fO4sr60MkWeYGWqeI4ynGV76J1YvncWF1C+n6RYAH2KBtDFkX7auehq0MSUxaKx/6yIfk3oWy+16qLFiTwG0WmFUnuy6bDKwKLSrz21X5pw8zVDWLq/Lxn7/1VcvW6l9fmOu8t3v46mvnlo7gyNFlEFCsj1LQ1hKoaIGzAFyEEIIjkgG2RhP0JAdjDEEQYLi5ia4UYMRibTgEo0CcKqwPx1h59DxMMAeaT5FlGRZ6IQ7MzyOeTjCaxsi31tDudpPFxYWXW6v161588t5PfPZuVXeP+62mqYvKy6xm2fWwKnF7ExK/yhf5YNdVkCwhBL/5gdfLJJ7++sHFzi39Xlcii/G0578YvNXD6gjoLl4NFs7BgCE3AAgFoxTaGHRCBgKLNE0RT2NYnWNwYB6MAsNxCugcAWdIDAEJu2CMoj03j2PHjoIHPaxMOGzQx9b5e9GNQnTbkVx++nf3r7v+KTfe+/Bl/Zk/+/zfNCFDmpJIZeNShl9UVo/ut4hwln9uInicdU5VzvoDL3zOc1oh3vCs539v/5nPexGSzVWoNMHGeATBAkwNRzdkyEHRbwtsTRV0noJCYa7XhVE5CABCCQJG0etEGE+m2BzH0IRBswiccWhjEAYBjixGMBAAE+jMzWO8+iiOLs3huS/4fsTrl7D2yIMI+oek5GzpFS969mf/6NN/OSyLT/45deaz0rUqC8yrgrGqSLBq0H3RujJcetZnT0fDZcHM8oP33Y3JxhW0kKNjJthafRRjEqEzeAaS8QhjRTEEgdEaWZqAhxHyJIGlHEEo3WoOBVY3NjGKU1DGkGmNxXmJ9VGKIAwBo5EohkP9EJwSXNqY4vojHUwuXcJo4womG5fx1BueiS/f8zkME31y1QTLAM5WERyz0t1ZBFRdkFcW6ddJt7ePoWXJe1WU6BOEVKVas/LTOjjywpUYMCbJkhibK2exsHQY0zTBxBCI9hzOXxnh0iQDE4CgBpPNNRilIIjBOE7Q73VArAEVIUapRmoZFDhSGqHbP4AgjGCtgWRAL6SIggAbEwWrNQSzOHfxMnJCMVq/gOuufQpkFGEuoGBW4QRNkirgowom9hnsWUhkFRBTtpCsteB1Fzlr5VbNqirgoSz/3vvvrL+1W+zeLFMro9FoWeUZHvzm19BbOoL+oQEevrSJDBNQ0kZ6ZYgD4RZw+X6I7gJaczcA6GI6naI310cgOIajGFtbI8goghmnyHKFrc0hLp65G9g8g+uf/f2wWQClOM6NgIBmkJzB0ACUS1y+9AjU+RgXLl7A6mZ8VncOnPWRPPkwZE0i+ircpOw86kuwl0GlPhOm7NwyOdWsFOOrX7t8Ntbio6OJSp723S9B7+h1WIstFO0gnF/GoYVFtAMC9dBncCACDi32cfUNT8cN11+PXttikuSYTmNsjmOYPEY7CpErjU67jXbIsHr/3+KAeggHF+bQjgRuuO5JYDaGSUeYDDfBOceBpcMYrl7EWBlcHm5hOppgc2I+1Tl8YlhHcvgCLT4sYhmKV7bad38W85mNdULBKnDfh0So+35CCB785jk11wnuueoFr1xePHDkFO8dwdz8ADkJ0e12ELVCXD73dSxGCs943ovACMH6uX+CCjpQeYbe/ACZ0uAigCUcmjAEQYgwDLD6yIM4EI3xrO9+CQQ0Vr/2ZehWH9MrZ8HlAljUQ6osOA+RkHlE/WPgS9fiG/HCJ4/0O2+77efePp4lQNxXdwZPAGbW5PDJrpivMK8sDSv7/3548joU6mtnV9T3veyH00SRl1PGZb/TwkQRWBAQEMSjITB+GFk8AZ0OcezIVZg88gAuXboA0h0gjHrIcgVjDLQx4IwiyzXijQtY/8bd6HTnEFGCpYVFbD78NVxeeQR84VpYHmGx34MRLbQXDuPQ8Wvw0MpwZUyit/3nW199piwn9pVI+aBxZc/KpwZu93vU94RZSFKdGfMZYF8mbfv4gAdfSLP894br68nZS5uwWsEoha1phnRrDcO1K3j4ga/g0sXzEEGAVqsFlm1isnYR8XSMPEuRpBmMymG0xng8wlxIIIzCmXu+AJuOIWULKhljK+eIDQUog+wt4sjxJyG3DA9fWsXmxfOfnJ677666YMnHxPv44DplsG8wzKoEEPspJapj2Kry9yqztf1A7vzMn6rvvekHvxhP42sZJU9T2gI6B7M5Ug2MHr4PAbWYxhOko3VsDtfBT3w3dOcoskwhUxqSEUzjKdLJCNlkA1AxpusPA0bhwrmHkIzWcPnSCsY4gEMnTmJhfh5R1Mb5c+dw/sH7k8vrW39wYW30nve/4w1DH5VKUxWRT95dtSiqcnFWBf/VyXeqhPxlKJBPylJ34Xd+5n8k/+pHbvmHS5fXTlGjBxbglFJ0Ox2sDRNkmxfBCDAabaF39GnoHTyKwZFj2BrFiAIBrTWMzgHGIajFNDO45urj2Fy7jM2NNQy3NrGxOcXBZ7wYeZ4jlC2cPfMVjLeGSOLkHqvVz9x+239YqaON61qdVLmxOtdY1YKsRkVLKkUIdThtldRmFlPmK0z0yStf++ZfOLkw3/tIt9M6PddpQ4YCxBpkwxVIMsXS4RPoHrwKcZqh1e1ia5qDmxxhwLG1uYlOtwtqFALBkCQxGAzGl76BNJ5gPeHoLh1FFk+gQbA5TkBg71q87tk/9aqXPPdMWWpaln7W/esreqxS0FYpa77FpDeNopti5vstbq/D3u/+2ztXTz71OV/sL8zflOf5EgBoY8DCFqjsI7cMSZIgyTTSyQjxaAitMsSTMWANppMxrFaYTKfIswxrGyMkmiEhbRARQhkgnsbQvJUoIu6ZTJOf+tM/u/PsQ/d9UdWVC/mkX748QxXKWQbnll0fr0vUZwUFPp0Y6jRes9QtsyDHOrdw3VNugLHmLAFOKmMgpUSapiCEwmrA5BoqTxAGAsoQEKJgLEFHAsZQpGmKLE2hwWCMhdKAylJ0FgcIuwsIplOkBjJTbPjUpz5j+Lb//XWJz+prIkqoArPKKOcy4KpMY7jzuo4a9aU666Q8dS6iqZn7kZ9+k3zu855+c7vdfleaJCdzpeWB+S44pSCUwqoMrVAgTRNEUiJXCoxStNotcBjM9eextrYKHkjEORAEAqOtTcBahKGE6MzDqAyJApjsIMnyJM3VvYHNfu3HX/59n6wTL1a5uSb36sNN1GkDv2XxNFmVZSu0yu804cTrfNiu9+V7f/1jy4vz/U8Ya08JzpBmOWQYglNAcAoZhojCAAAgggCcc8AaTDY3IKMIURiAUAatMlhQDMcJmAgBa9CdP4hcW2hjkCQJUgMoA1ACaKVWEo2X/YcffP69Te+nyt/WxTd1z9snJrLWOmi1iZqyTFRXpbYs8+VV1F4ZPw8Ar/iJN2Ku1/0AJeRUKASCQGCu00KvHaHV6UK2OoiTBFmeg3GOxYUF9Od6kFEbhAukWQ6tFTJDkaQ54jTHaJqi0+2iM38QWZYgiiSUypFbAoBACoYWJ2CcDyQ1d/zyH3y2X2bdqpS+VQM4K8ouY9bKwJoy67l9Lq0iOXyDtyrAv8567CVpynza7mO+/0XPO8kouVkIjlYUIuQM2hgYAForwFoEoXR0KGFI0hTTOEFLBjCWgFGK8TRBnozQakUwFuh3JOLxFvJkgnani83hBpJcoxsJhJwiYASEMUSBQCsMbrxu+dhyVXrUxJ9Xafiqcu0yqVjVuHEfseKsCykrKqgzT3Uiex+/F3B+KggCMEaQ5TkopYikBIMFKEWnJR0XLgJMtobQOseRwQAba5fBOUOeZwgFx+raEGE4hRACjAfIshybWxeQ5hrWasxFbSijIcMAxmhwSpDmCjkAPd06BeDeOr1e1fOrC8p8kbg6y7r72fM6U1Slm66i9nwpv7rJNOvvSZoOgkDIduQ4bFiAMwalNWTAkeU5uAggOEXU7oASi7Pnz4NTgsV+D1sTglYoEB05BAKDlSvrCAHwIMJC+xDAAxitwYIQS3NzmMQJCHGTS5kEgYFc20qXffjnMpdZFxOVpaJNKlFnPXdaJf73jcyrSI+qyLJMHrWXfp3RPvKQVhrTJIXRBpRxMM7AGAWhDBQWsAZpnECrDJxS9LtthEGANMtBrAXnHKNphiCQOHhwgE53DoFsQ6kcFgS93hyODQ6h123jyMElHFjsoxOFCDhDlqXYirOrf+3DvyHrmt7Oei6z3EBTNLJK6Tsr1X0ceVI1K+oAkLLOxHsDsjIuvOw7y8zeZJoMcq12Bo5RwBoNax3wIsMQnU4H1hq0Wy2AUCil0I5CUEohpfv30GIPhAdotSREECJkFpGUaMkACwsLkDJAOwoRyQCh4Oi025jGMaZJhrkActxdnqkPqFrxVQPmMxF8avXLYHBr7WMr3CfarPI5swa5TspcZsLLAsjtv8kweMAYg1xppFkGrRSsBSglYARI0gSjrS20223kWQbAghKCJNfIshwWFKAcSW7QbUkHuOQZDOGglEGGEqHgoIS4SaQNxuMJHvz615AlMTh0Eiu7cvtPvzzxsXx1Kpa9z8FHNNG0JfmOpq0umPAtH2paPlNXObp34uz+PffIpT/PlU6UUsjzHEopwBoEjCLgHJ1OF5EM0et10e31sLi45CJ2kEK+TGCMdYHbxhYCIUAoBecMYA5tTrMMcZLg4splPHLxEh588OtI0wzTJAWDSUS69adVg1PWLaoJ89i0XZfPAuI+HOqsyHFWGlGn2qwCX+rSlN0/D5999N4D853/EnL21kBwKK1BcoASAm0MlpYWwTlHJCVCISCCIgiLp0gKKJUQijjVCJmFylJoA9A8g7UWo/UJNtauwGQJMlW4ChDAAoIgGaX696Zy6S4fcqNsMHwqRavSWJ9as1kZDvNVnvhqqvcjbarbhWjvdZ35yt+rf3HTD/0DgGXB2bWMEA64h2iMwdbWFsajEZRWuHTxIihjWL1yBdYYcErcZODAXDvCXLcDAovFXgsmT5HECaZxgixNkGc5AAulNYzWiNMsMTr/5JED8+/58R964dDn/uro0apFUFXy5RNfzTqe+fRZ2+/fm+q3fLsWEULw1//z08n3/MDL/tbm2SXG2SnOeMe6tAMEbuDjOAYBMJ1OYLVGnmWwRu0EcJwxaK1AYLG6sYXJZII4y0GsQq6MU9NYgizPkySePsJN+s6uUO/7oZtfMqzjscsEIU3bmfksFh9/vvNdVThsU0DEBzCoyjf32/jm4//tk8vjNL+tLcPTgeCngkC4AI46rRuhBLC2+L+bFIwRcEpBKcU0SdCSElujMUAYcqWgtYbVChrsbDbd+sLmaPJLt936s2d8uGqfOu06rbpv86A6Audx41u3+qoCAR9dtC/L40vwl2HFv/Dhj0tG7Ml0PPrIgYXeje12G2HAEQQCxgKCOUU2owS50gg4hbYEDAaWCmRpAmI1FJXI0xhpPEVuyBdsNvm51772Nfd6PcwGbGMdNVpnsvcjVplJj9YJEH1aSpVFiHWD5nODdTd928//yic4xS3dTgsH5zvgFK7gQBsEgoNzCqMUGLGYxCm4CKDzFEREyLIcHE73lqYKF8f6z9//5te8rGn/urpJ0cSS+aTCPhR1ZR5ep7kqO6YMTKgrC67L+8vSn70+8/YPfqQvZbC8tNiHznOMRmNMxlMM1zeQZhlG4zGGm2NkxiFy2lgQGPBoDr12hCgUSJMYISfgso0TVx3t/85v/3bfFxHzTWXr7r2qkrcMYi171nv9O6/qVOBbvuLbu8V3Je/Nz+u6KWy/bwwQCNGXUQTJKaJQgFECrRSIVrDG4eNIRzBiDq1WCyqZwGYpUhXA5DlakYTmbZg8RhSKfsaOylk4Q53Muq4syLcdV1XnqzpN+yzLwKuCJR9efD8+rQpqndURyjcn7c93B1mS9I02kDIEYxQqy9DptEGsgS0YL0oDQCUQBKBBAGsM0jQDDyNYykF5iIgKbGVkQJTqA1ip6lLlI+CsMv1lEq+mGncfTJ6XlZ36Fvj7dCCqy699Jp1Pe8nh+ma/22lJwSlC4Va3DAQILAACSimYELBGI8stOAUYY1DWgochYDUIGFSeQ4QtZIlKNhIj66RIVaSTjzK3imZuEvX7AF3cp9OQj6mo8lFNZcxNukntPrfVjvqMMxkEApQxcEbBGXUDbi0IATglsIyBBxHS6RaotaCUwxoFTTlAORgASgyMkIO5jhhU0cF1E9GneVGddqDJs6lzm3RvMFC34qrkTnXN+WYNcBmNV0U0lCFKSqllGQbO51K6+24hBHcdIAhxNKp1hYVcBKCUQoQSxFoIIQDKYUHRYibJ82z5Vz/xF7KOP/AlMOoqb+smU10hQh18TX3SCh883Kd7f9lNNo0d9k6Y7V/BWN8YA0YpKIBIysc+G+4aDBxxYqwF5wzKWBitoI2FkBEEK/YG4QKcEmkIvYGWoJFlK9HnGVaVBfs2/i/TC1ZV7vAqiXCdNKeqOW5VyxAfBU1TMOdX/+sfyjTPbxCCu4cOIFM5KCHgjMFaA8oYKCWAMaCUgsIiFICmFLnSMNDIcuPahOQ5NCi6Usj/+K9vSupacVVZyCZVJHWqoyqXWZYZ7f6hvqBGmVktM1F1jW3KuHIffnfWTX32zr9HGAQDGAPOuRtYCxACGGNAiqCt8OiF6abItQXhApRzEFgEhX7NEgpYg0zbwR13fFj6VML4oIqz3GCZWLNJzl7WmnPvsXTWSU27DFWZJZ+9uMsmTBXQs9ea/OBLvkcaY/ouHrewZrvSghRCht0Pl8IYDUoZBKfI06SQSQmAuIkhKMA5h1K6rwdPlnXa8LI8vSoKbxqt+zCRdbVutK7dZlUHp1kcb1VdedXAz6ICqxSyex/IxYtXJGAHrAjWKKPuHALnvynZAZMJASihbsZT17CPWANCKBhlOxE9IwAPgmVrrKwyn75bhPi286jTCcxCH8teP86k++yhVQfOlyFPVRLcJt2KfFbXJMlACJGUusIBFHo3SikIeYw0sLaI6I0BrAFgEQgOCwJaKF8JpTBgUJagFzK5FCjps/txmTBz1kBVtS4ry719GilVyawIIeVYepW+qoka08fMVEXvZRNm73VcfezQgHPmBoY4fZvW2hn4bYkuZaDETQZSROJhGMCAAoQgyzIQowBCQaFBYCCIlYSLk1XBUxXyVsdPl/n2uglUpkeoQzlpk+5CdQK5OjDm27V/+KyclRIsExC5PajWOCp0e9DdcQam+M4wEDBawVoCSoBACASyBVAGRik4c/+OMtPfnCSyKpKeJc78du8fXtZuxbfa9HFRui/r40Oq1AkT6zRsdbBribvpUwIJa8AYBePUKVl3PeTt17RIw2QYgMC6alOjYFUGAE7SZAyI1bDWJqLdP1mHjJUxWD5xjA8dPYtFqyNlZgWVtK4IwAc798n/qqjSKhLBhzn6zf/2RzJT+pWsEDkoZWC0cYEX5wBsAbwAgDuHMwYhBALBYYwFKAdlTgFDKXE6d1CEgklqspd+8P/83KCKpiyjhMuAmabNfMpinKpzZsU7tIpIb+pX6goZfDZsLzNnVdFrkqY3csZOM7odeW9DqwTG6G10FcZYUEIBWLjJ4fJuLkSxmkmRyAGgHIS6wkNB6ekD0pwq4+KrMpqyTpZVAVuZu/NdSFWLj1aJFcpO9lVm1P2trGJj72eXgQvb72W5/mHOmUShV6OEusYAuzbThQUs4HZOsICxQCgEKOWA0dDW1X9TzgFCQKxCUEwKECDP1St9BZtlaWTZBK9aWFU4h4+wZCbwUqWcrAMMyhihOt1bWXuwqrxzljl95698ZJlT8opA8B1zTAhgrClSMpePu6jdQHAGzhlaoYAlBAQGC/O9opTYwmgDRggI5dAgCDhBWxDwsHXjr3ziLwZlaafv5gFNNQU+SGZdFvUtPryqIrFs8OpE9FWER5WJrgpIZv381h/8sYxkdJoQsswocXDqtv0mBGYn18YOWaKNhdYWyhgIxsA5x3gSI0kVGOcgME6wTwmsVlDa+X8QsqyUOl23mnxkxVVNDqv63VWlYlUytce1z67ryOCTF9flmlV+qUkX4t0PSRvdZ4z+hBBsJ41ilKKIzUAZAymkyM5/k2KFc7SkRChDtKII7cgVEOo8B2XOd1tCYAlFKFwJfcCZPD4XvPr3/vxu2aQBgi8YVYeuVQkumlT60jo4rioybFpHVefbqmjFWTeUptmAc3aSswJQKfwt5xwiCABjHAcOi4JLgTUWucoRBgKkSMEiGSIMQ8ioteP3YQwYKdqAFY6PMH4qHg2XfXPwOn9atZuUryyqbjvPxwVtVfXNPlCdLzDiw+vWzfrd13fzq26TAG7mnA1EwY5tDzyjgNWqEDa5AI2xwpxbi0iGUFqDcwHBObR1/Lgx2pm9gkihBS7PqZtM1qIvOL+lLiOp6m9TF8hWxVBNfH5ZHMDq+oT6iB1mYcCzOjD7ADdlfmlvgPfqn/1PN3HBPyAF73Du5EyUUjBGAFuoWopVTyl1KRZxaVavHUEEAbqdFqw1CMMQsBZxEkODglgLU8QCjFIYUASMQlmCqbKnvv8VP36u0xs8eObev1M+jGFdz7m6HYv3Ox6zfrzbZ1cNVlnxW5MZ7Iujv+zfvkH+6L/99zdZ4HejQAxcauUGWOwCTrZ7kpEi70YhigCATruFtgzAGHOoW67B2XZjPgOzrY6xgDaFhS+cQ8CZzHL1PfNHjj1w56f+8IzvZu915Ibv3+pq1+qeMy2D/aroSh9f3jS69OnqSAjBs5/15JujSN7RabUGjLkUixaBmt2mP3e/Jq7/C+ccQWEJiLUIwxB5ngMgCEMBzrmTORXI3LYpF4yAEwsCC84c8dKWwWDQb9/xsT+58+ayjf6qQCpf3r8OxavD0GddDy0zm1WpQ9XruptvggztNYVvePeHTgecfUCG4mQgGALuuGvBXYROybbKxaUfrmiQFddSfB51kbsxjv+mjIKAIMtSzHXbrg4crmnAtg9HQcjQgoWTnAHAsrLkd9/3O398cxU4NOuefTjxMtyhKjr3WZzUdy/MKji1TrRYh4X7BCXv+tBvDQ4fXLytJeXJMBBFnRh3EOn2ZwPfkovbbUU6pTAWAGEIGIUMRPE+gVYaudIQQrjPMAaCaHBKC1jWlR/TQg4lmDMh3ShAKNhgYX7+tjv+778c+JjzOo68iYi0bp+3soH//8X+4f/yx2+T1pLXWODmIHSR9XZOrQspk7GmWIWPrTbOGSihrrXXdtoGsoOzo+gLI3iR1hUr2FKOXBtw7uKDbeJl23UE3KF3IadoB/R0W9BbPvbpv5dV+r/vlP3DiW+w5Lv3WNN9sutw93fd8dunw3bv1YKYmyNB+5wzCM5BCHFwqDFFsz62E7DRQnu+E5lSBms1KKFoRSE6MkCv19mmSWCMBeMMSZrh8tomUmVgCIOxDno11rUSQSGLyo1D7qyxyLXBVpytxLn9VDdkvw8e3Psz//IFiY8moAlg4lNqXLfpXfF+fSOAKs66DtutyxvLvvdtv/ib/ajdfg3n7NXtVrRsdY5A8J1IXHDns3mxOgngpErW8duCUVDG3Iq2GqZQsIZC4MB8dydC54yBMte6czKJMRwniHPHsOXaAoQB1jj0zTp9XGbcitfaTbZxkiM3SIzKh4kmH728sflfful1/3roW9XTBGXcT8OAPeNWL02uWonfjv3D9373L330D09Ziw8EYXAjJegb5dpydFqR2wqaUhhr0ZIhtNbg7LEgy00GDkIAIQJorVyzH63ARYCQORN+YHEBjALaWBjjriVTCiurm8iUgSUEFC5QywyBhYW2FAwGhnJo5aRQuXbtw7SxyC2FNQaTNPsCZfynbv2R02eresdWxUx1WncfBe2s87+j9g9/6YtfLN/9/g/ekmXZXwL2Zk7QZwRoRYGDRQshgyjSK1gDSpyUCdilaClULdtCRtfDjcOoHEq7c4xWyJV2YA0lsNYgSVKwosCQEDep3PEWFASMmII6dbCrcxcEQRCg3ekgII6NawXsNMnjz/zixz91+jtt/3BaV4hflhPOGvQyCU5dw9nt/z/rhadPk2juA1Ek+5EUEIKDUwJT6M5scb7erhwpeqsRUoAthYl2PdcEgjBEIAS4eCy3NtZCSolMqQJ0yWGsi8LbrQjdVgRiDWCUG1xKXWMfbUApK0SR29dikGUZkskW0ixDJAO0ApcFyKh1stWSv/u+j/3xjT7YhC+ZVLd/eFWA/R21f/gv/B/vXI76g99ud3snwzBAyDmIdSsmCPiOgIFTgkCwQlfukDRKiJMyWQshHA4eBgKMUbcTAmMwWru22pwhkrLYNrrA0o0B4FSrIBRprgFCd6V51nHkBTmzbUmy3O1/1mp3kRgCGXDkxunZXXzA+7D2Od/7wmd+9vOf/dzwO2H/cNoE+qyrkvBt47X3Yn/iR18ht4Ybb4navZOMuUJAYzUoow7TthZB4PxxmitkuS7MeWHC2bZsiYGLAJEM4dprM4RhuAOygAUwIBhPphDM1YGnWV6YcALBObJcIeDF9VvzmKujBBputSulMI2nsMZZhkQZ9EMGajWigINRglAwCM4QyvBUq3vgLR//w9+S+Db+VMmjqggcWsX2VOWHdb3BffcPB4BrT15zqndo+WbKqHSoGRCIAJy5AIxzBhlytKIIgRDQZjtQMg4jNwaEUgRhgEhKCBEgDB3lSSlFGIYgjLmAyxgwzlyUXZjyXDmVKghBIBxIw5kjW1zezsAIYFUOrXLkaQIYgyTL0O3NoddpgVGAMg7BnF9nRWzQCkMQ3r7l81+6tFylafdhFstcoo8s6ltEjLP89v9X+4e/980/KScZ+QkatJYZY+CM7wRSlBJwWqjKrUVHCnTaEQgArTXiOEWcZtBaQWUZsiyDUjmkDJ3JzVzz/DTLivoy4xrrWgOlDTjjO/w359zl9EVRgjYAmHMTJk8QT6eg0MjiMYyxWDp0GFdfvYxWp+viCcbAKXFoHOewAELBIQOGbqfTf8H187eUmeeyZ/PPsX84rerUWzZYZV0Hq3x92Y3x5RcNLNiNgrpeagSFvAiO9KAFRs6o05lbY9BuRYgiCcbcIMZJhjxXmE6m2BwOsba2hitXrmA8HiPL3B6jWmtXNUoLtK2YAK6y1EIpBUoJWiFHL+Kw2QRpPEUcT6C1hlIao/EUglH0FpZw1fGjOHxoCe0oQKsgXwhjCLgDZwRzCB8hFJZQZLz9yg998vODMli0rk6sSpxSJ4B8XH24T7BVR/DXkfFlYrsLFy+dnAvDZUFRqFZc/RcjrhxIW+sa8RTBksU2183BiEuhpkkKpTVEIJFmGZLV1WK/YSdHFoJDawPOAygYMGLBWu7Y7YnEOceVtXUkWY44yWC1Qm4pBGfIkhTzg6vQ7/dxYGmhoFKdW5EycoZyOkGSZm73I0pAjIEiLh5hVkFQ1l89+5WBtXbFRzbWpNFfFei1d4y4T/hfx2z5dFYu06YdPLgk06Hq68llmP4BcCEchUkdtymKFU4IgYaLgAmcuhTEway9jkCWpSDQLiK3tgi4XD6uclU0yFVOq24NrqwNEUoJq3MogyIjoNAWMJZBa425Q0eRTsf4rud/F6yFK08yxnWO0AQBIeh1WgXXbkEpw3gagxELY4s9UrIcyeZFpDYatI495RSAe33boZXl22UToq7fHSHkW7s41QkP6+g7X3HDt5gYxvtsbilZ+9pfybC9CHHgOIoC36KTg4XBNurlerExxiCEY7+01iDE5dbWWhit0Y1C5LlyzfC3/TXn4FxAqwx5liOKQuRKFe0/CIIgRKoMgqiNue485ubmIDhFu/2kQu68+2E7a6OsK1CMpLMWIK5BPwhBrABOLGw+hp5cxNKx5ycZeOKzYV1ZOXad5fVBSnkTcMW3yKBJ266Vy2s4fHBehkvXYnT5QYT9QwjCNqg1O6vGlQY5nFwIXhQBAtY48ESIwO1VYi1k1EKuNRjjkJLuVJw4WExAtrtQWeLwdkF3JE5KG7TDEJYwEJODAEjSDEJkMMZCysAJGhnbcTWsqEE31iCSEirPkXOGOI4RMossz5Gu/hMSegAst/LKcKP/z7F/uE//+h1delkq5bO3d1mBQJP9w1WeJ4SypHvoaqg8x/AbdyOfjmEBMMZ3OjgAFtZoaG1cpwaQnfpvW0TZUdQCrEEYBq6NRxC5TW+CFlggIbhTqopQggoJxjm4CGAJdf8W2DmjFBsbqzs7JW1vl4Xd0S7ZZtpMEZVbpFkGpRQ4JYjTFPn617GxBfQOHEeqkYzidOjT/qRqUdUtrqq0eaZJr5t1vgqLqsKC3eePJ+Mzk8kUiwtz6Bx7JjYf+BwYybH4pOeDtLqghWLFGLd70W5OlzLu8l3mFCwuFw4LgMHl1m57SQuD7Y4QtCgZBkihdtHGghDtVJ1GgwQRAk6QpClMMbHItqCx6BJljEWulOvHnqTY2BhCF8hbv8th4zVcHm+iN7gGioVg2RSJMmfrLKTPHm9lC9Jn0zzatGhgVtrm05mg7O+tVrQyTdKzcZKiNTePpae+FPFoA6v3/wWma4/A6Ny13ihSNBehw+08KDhEICBEgLm5OczN9dGKIrcHKeNoRa3ie0mhXKVFNYqTJetif1FaCBg5YwAsVBojTRKk8RRZEiNNM4zHE2yNJhiNJ1jb2ESuFMaTCeI0w3g8AjE5YHMcPdiCitfw0FfuBp2/Aa1OD0ZrTNL83nS0uVK3oGZJzOraoPiISHZkynUrdz/K0jrJ8e6fucPXq3a7TcJQ3BwGAWTURtA/hjRJEF/4B+STLZCwB8YdmcKYQ97C0A304kIfIhBot1rgXGCu2wFgdypMXNTu+qw6BauL/ikhIIVpdsUGRf82U5AkRQBotMYkjpGnCay1SNMU08kY0ziBscDGxjqoidGJKFqBweVHH8KDD55H+9izIESAJMsxmUySLNcf/cU3/uSnq6Rhdfj6t2P/cNZE91xV5lvVGK6KIfrGP96tnvLsF54NA/E0xui1hBDIKEJ7YYBoYRnTzUvIL92HZOMCgnbfcd2UIZTSbSArJdpRhDAM0W5HjiUTAqGUEIIjz7Piu6jrqkwcgvdY3dljvhgwO4EYKaJtFKmgNm4LjbzY+pJCgeoE3RbAkCCLR/jG/f+I9WwOrf5hMEoQJzGSyRhxmv/Nl//x62+674t3JnXKUt8GiHX69bKJwnxE7XUqjSeyfzghBF/94hfGP/yjr/qH8SS+iVDSAcCFEAiiNrpLx2F4D5xabHzjS1Djy7D5FCAC7XYbjAu0262drkxO+CBcHbi1YAUFyhiDLeRQxpidVl4oSpG2V76xboDNdkBqVJH6AVmaoNdmSMYbOLgQgVOD6Wgd93z+c5iaDkTnIISMoPIUyXQCbYDN0eSM2br4zl9771vv86U1fYKwKgtahX+wKmK9ytzvp1656nM/9+k/WX3OC04/FITBKUbpwBjjInJKIXvzCHqH0Dp4HRRCJOvnEa9+E9nmoxDUggdtqCx2JAfl0EaDM7e9VZ7nSNLMQazGwatuwLFdigbu5gY6oZMzWRBolSEgGlmuwNQYW4+eQRxP0ZYW3/zip3Hu/q/iwuUUW6qFpWPXQsj2zsY6WZIgzzKkWXaGcf5Tf/F399319a/epcpy7qZVolWuoE7hWrnJje9K9+lt7qPFstbille/9dSJ5aPvWuj3bpahkJxR7MiSGUMgOHSeIU+n0NMhJFPoRQTTySZOPPm52Fy/gqgzD9E9CJOOsJUCAVGIMwNlndYNOkVLymJTeIBTC6ZTABpEpeDMvSeMwmRrDZsxsL65Dp1MIY+dAm/1QISEsW7juyyZQuU5VJ4j0wY6S4ejRN2l0uS1b/2515z10fJVQaT7yZhKz6kyBb4SHN8yJN/dkm7+sdfLpz/9hjcsdKPbWlHY54xJwchOTxYnLeY7/tZq7SDSeAt5rsBsAj26iHS0isVDRzBev4J+vw/Z6mD1ygVcc83T0G1JTKZur3CdZxCyi3i0jnZvAYaFSJQFeIRhRmGpcDsdWUfdZVmOXGmoQi2jshRKW6gsQW7IyjRO3pNtXf7UO26/faXJM60z80372VcOuO9g+a70KjLAR3b70lfdKg8t9U8eObhw28J893QrkoPtgafUadoYZ2DUoXCswN65CGC0AjEKxj7WJ50aDRlFSNIMh5b6AIB2u1OYcFcWHEqHizPOoPMchDJMpjGSNMPG5gipMlBKQWWpY+AsQZ5nyNIUgZRnt9ZXP6l7R38/nF46+/qffV3SZFU32V+9ijevkkPvDHhV0cF+TLzPyq6bONvn/syt75DzB5ZOhmHwin47fCVhfLktheRFZ+Ttjkx0V2kQZy794oxCG1sUG3II5vYya7ckOu0WWlGEjeEm5npdKKWQpBkmkwmkDDHcHGESp8jTBBoMRqUwhEOlsRNBWoLxNE5Mnp159MrmXQu91q996f6LZ//7x385adLzxqdPfRPVqsfuRvV7hvlg4j4tsuu2g6iyJi+55fVy0I/6x44fOd2SwQ9zTk/NdTvLlBIIRiWltMivHTRqXP90GGt2/r/dIJ8X4I3Rjg/PtXG+vRBIokDzsiyFNQ4z145oSZIsg7bsrFHpvXGS/V8tGdz7+tf/p7M+i8VnF2WfrcGa7ITwuPTP14TXDbTPXlpNU7mKm5M/9rrbBycO9we9KDitWXADo+TGXjvscy761hop2HbN+E7S5X4p2dHEcc5cuRFcowBaFBcYrcAoS5I0hTZmhRCSKG3vzdLkK+ubk7soIWff8/NvPfsjP/0m+Ucf/2DiSwdXDWqdqX+iGwHuek28BfJ14ogqeLauWsVnBs+aIP/bT/5n+eLnXSPvuf9RXH98YcC5WN6cxKciGR4SoRy0Qt63xgwsoRDcWQJitFTW4cqEINFKQ1ub5Gk6tISepdYMOacPjKfp2a1ptnL0wNzK//ib+4f/85O/njTdhM+3a1OTihTfnHvWtZEmQZdPZFl14/uplmjy0PZ+xsd+53fkZ/7ufhy7+piUeoooEPKB86vyxu+6PknGI/lXXzmH733GVcNWFKLXbSVzvQ4+8v/8L3z2Ex9Oqq6j8X6fDUxzk+C2DjeZeVwVFNo0+ffBgOsay/rqtPfTpHY/+LXPZ1SRSz735NOBuu6Z+o5h7aA0Fc77bHbTpFDBp3i+7Fgfts938Hzr4ps+D5+KFJ9n6LvIZlaRlBUU1N207x7gdcRAHXngO4BlxI/vxKhaIXVWoGrF1e0f3qSXXdUzmcmHlzXBr+JofTef8W0249MqzLdgsez8qkIJH1KiyQ7AZV0dfLiH/Uz4Jto2tl+z7suf+9KuVYNdVVPlq/TY7wNuulOD72fNYriaWEff3RH2Puf/FysPF5WokIRnAAAAAElFTkSuQmCC";

  // public/time-wR.png
  var time_wR_default = "data:image/png;base64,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";

  // public/time-bB.png
  var time_bB_default = "data:image/png;base64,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";

  // public/time-bK.png
  var time_bK_default = "data:image/png;base64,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";

  // public/time-bN.png
  var time_bN_default = "data:image/png;base64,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";

  // public/time-bP.png
  var time_bP_default = "data:image/png;base64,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";

  // public/time-bQ.png
  var time_bQ_default = "data:image/png;base64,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";

  // public/time-bR.png
  var time_bR_default = "data:image/png;base64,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";

  // public/timeline-pieces.js
  var sprites = { wB: time_wB_default, wK: time_wK_default, wN: time_wN_default, wP: time_wP_default, wQ: time_wQ_default, wR: time_wR_default, bB: time_bB_default, bK: time_bK_default, bN: time_bN_default, bP: time_bP_default, bQ: time_bQ_default, bR: time_bR_default };
  var pieceImage = (piece) => sprites[piece.side + piece.kind];

  // public/timeline-share.js
  var promotions = ["", "Q", "R", "B", "N"];
  var symbols = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  function pair(value2) {
    return symbols[value2 >> 6] + symbols[value2 & 63];
  }
  function encodeForkReplay(variant, moves2, branch, index) {
    const name = Object.keys(TIMELINE_VARIANTS).indexOf(variant);
    if (name < 0 || moves2.length > 300 || branch > 300 || index > 300) return "";
    const encoded = moves2.map((move) => {
      var _a3, _b, _c;
      return symbols[move.from] + symbols[move.to] + symbols[promotions.indexOf((_a3 = move.promotion) != null ? _a3 : "")] + pair(((_b = move.jump) != null ? _b : -1) + 1) + pair((_c = move.branch) != null ? _c : 0);
    });
    return "1" + symbols[name] + pair(branch) + pair(index) + encoded.join("");
  }
  function decodeForkReplay(value2) {
    var _a3;
    if (typeof value2 !== "string" || value2.length < 6 || value2.length > 2106 || (value2.length - 6) % 7 || !/^1[A-Za-z0-9_-]+$/.test(value2)) return null;
    const numbers = [...value2].map((symbol) => symbols.indexOf(symbol));
    const read2 = (index2) => numbers[index2] * 64 + numbers[index2 + 1];
    const variant = Object.keys(TIMELINE_VARIANTS)[numbers[1]];
    if (!variant) return null;
    const branch = read2(2), index = read2(4);
    const moves2 = [];
    for (let at = 6; at < value2.length; at += 7) {
      const promotion2 = promotions[numbers[at + 2]];
      if (promotion2 === void 0) return null;
      const source = read2(at + 5);
      moves2.push({
        from: numbers[at],
        to: numbers[at + 1],
        promotion: promotion2 || void 0,
        jump: read2(at + 3) - 1 < 0 ? null : read2(at + 3) - 1,
        ...source ? { branch: source } : {}
      });
    }
    const game2 = replayTimeline(variant, moves2);
    const history2 = game2 && (game2.id === branch ? game2.history : (_a3 = game2.archives.find((archive) => archive.id === branch)) == null ? void 0 : _a3.history);
    return (history2 == null ? void 0 : history2[index]) ? { game: game2, moves: moves2, branch, index, notes: {} } : null;
  }
  function copyReplayPosition(variant, moves2, branch, index) {
    var _a3;
    let game2 = newTimeline(variant);
    const frames = [game2];
    for (const move of moves2) {
      game2 = playTimeline(game2, move, move.jump, move.branch);
      if (!game2) return null;
      frames.push(game2);
    }
    const line = branch === game2.id ? game2.history : (_a3 = game2.archives.find((item) => item.id === branch)) == null ? void 0 : _a3.history;
    const target = line == null ? void 0 : line[index];
    const depth = frames.findIndex((frame2) => present(frame2) === target);
    return depth < 0 ? null : { game: frames[depth], moves: moves2.slice(0, depth), notes: {} };
  }

  // public/timeline-save.js
  function restoreTimeline(record) {
    var _a3, _b;
    if ((record == null ? void 0 : record.version) !== 1 || !["bot", "local"].includes(record.opponent) || !Array.isArray(record.moves) || record.moves.length > 2e3) return null;
    const variant = (_a3 = record.variant) != null ? _a3 : "classic";
    if (!Object.prototype.hasOwnProperty.call(TIMELINE_VARIANTS, variant)) return null;
    const game2 = replayTimeline(variant, record.moves);
    if (!game2) return null;
    const notes2 = Object.fromEntries(Object.entries((_b = record.notes) != null ? _b : {}).filter(([key3, value2]) => /^\d+\/\d+$/.test(key3) && typeof value2 === "string" && value2.length <= 120));
    return { game: game2, opponent: record.opponent, moves: record.moves, notes: notes2 };
  }

  // public/mobile-input.js
  function isBoardDrag(dx, dy) {
    return Math.hypot(dx, dy) >= 10;
  }
  function timelineSwipe(dx, dy) {
    return Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.45 ? Math.sign(-dx) : 0;
  }
  function bindBoardPointer(surface, { accepts, moved, released, cleared }) {
    let gesture;
    let suppressClick = false;
    function clear(event, commit) {
      if ((gesture == null ? void 0 : gesture.id) !== event.pointerId) return;
      const active = gesture;
      gesture = void 0;
      try {
        if (active.dragging) {
          suppressClick = true;
          if (commit) released(event, active.data);
        }
      } finally {
        cleared(active.data);
      }
    }
    surface.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || event.button !== 0 || gesture) return;
      suppressClick = false;
      const data = accepts(event);
      if (!data) return;
      try {
        event.target.setPointerCapture(event.pointerId);
      } catch {
        return;
      }
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, data, dragging: false };
    });
    surface.addEventListener("pointermove", (event) => {
      if ((gesture == null ? void 0 : gesture.id) !== event.pointerId) return;
      const dx = event.clientX - gesture.x, dy = event.clientY - gesture.y;
      if (!gesture.dragging && !isBoardDrag(dx, dy)) return;
      gesture.dragging = true;
      moved(event, gesture.data);
    });
    surface.addEventListener("pointerup", (event) => clear(event, true));
    surface.addEventListener("pointercancel", (event) => clear(event, false));
    surface.addEventListener("lostpointercapture", (event) => clear(event, false));
    surface.addEventListener("click", (event) => {
      if (!suppressClick || !event.detail) return;
      suppressClick = false;
      event.preventDefault();
      event.stopImmediatePropagation();
    }, true);
  }

  // src/http.js
  var codePattern = /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$/;

  // public/rift-net.js
  var lastCode = "chrono-rift-last";
  var roomKeyName = (code) => "chrono-rift-seat-".concat(code);
  function read(key3) {
    try {
      return localStorage.getItem(key3);
    } catch {
      return null;
    }
  }
  function write(key3, value2) {
    try {
      localStorage.setItem(key3, value2);
    } catch {
    }
  }
  var riftErrors = {
    network: "\u0421\u0432\u044F\u0437\u044C \u043F\u0440\u0435\u0440\u0432\u0430\u043B\u0430\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u043A\u043E\u043C\u043D\u0430\u0442\u0443\u2026",
    service_unavailable: "\u0421\u0435\u0440\u0432\u0435\u0440 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D.",
    hosting_blocked: "\u0425\u043E\u0441\u0442\u0438\u043D\u0433 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u043B \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u043A\u043E\u043C\u043D\u0430\u0442\u0435.",
    rate_limited: "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432. \u041F\u0435\u0440\u0435\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0435\u043C\u0441\u044F\u2026",
    invalid_seat: "\u041C\u0435\u0441\u0442\u043E \u0432 \u044D\u0442\u043E\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E.",
    room_expired: "\u0421\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0438\u0441\u0442\u0451\u043A.",
    room_full: "\u0412 \u044D\u0442\u043E\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0443\u0436\u0435 \u0438\u0433\u0440\u0430\u044E\u0442 \u0434\u0432\u043E\u0435.",
    not_found: "\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043A\u043E\u0434.",
    stale: "\u041F\u0430\u0440\u0442\u0438\u044F \u0443\u0436\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0430\u0441\u044C. \u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0445\u043E\u0434\u2026",
    wrong_turn: "\u0421\u0435\u0439\u0447\u0430\u0441 \u0445\u043E\u0434 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430.",
    illegal_move: "\u042D\u0442\u043E\u0442 \u0445\u043E\u0434 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D.",
    secure_browser: "\u0414\u043B\u044F \u043E\u043D\u043B\u0430\u0439\u043D-\u0438\u0433\u0440\u044B \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u0430\u0439\u0442 \u043F\u043E \u0437\u0430\u0449\u0438\u0449\u0451\u043D\u043D\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0435."
  };
  function riftError(error) {
    return riftErrors[error.message] || "\u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0430. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.";
  }
  var recentRift = () => read(lastCode);
  var rememberedRift = (code) => codePattern.test(code) && read(roomKeyName(code));
  var lostSeat = (error) => ["not_found", "room_expired", "invalid_seat"].includes(error.message);
  function forgetRift(code) {
    try {
      localStorage.removeItem(roomKeyName(code));
      if (recentRift() === code) localStorage.removeItem(lastCode);
    } catch {
    }
  }
  function connectRift({ receive, status, busy, ended, onOpponentTurn }) {
    let room2, key3, pending2 = false, connectKey, slowUntil = 0, recovering = false;
    const endpoint = () => "/api/rift/".concat(room2.code);
    function apply2(view) {
      if (!room2 || view.revision > room2.revision) {
        room2 = view;
        receive(view, recovering);
      }
    }
    const poll = roomPoller({
      pull: (signal) => roomRequest("".concat(endpoint(), "?after=").concat(room2.revision), { key: key3, signal, timeout: 5e3 }),
      received(view) {
        slowUntil = 0;
        if (view) apply2(view);
        if (recovering && !pending2) {
          recovering = false;
          status("");
        }
      },
      failed(error) {
        if (lostSeat(error)) {
          forgetRift(room2.code);
          stop();
          ended(riftError(error));
          return;
        }
        slowUntil = error.retryAt || Date.now() + (error.message === "rate_limited" ? 3500 : 1200);
        recovering = true;
        status(riftError(error));
      },
      nextDelay: () => Math.max(slowUntil - Date.now(), document.hidden ? 5500 : onOpponentTurn() ? 425 : 1550)
    });
    async function enter(variant, code) {
      if (pending2) return;
      pending2 = true;
      busy(true);
      status(code ? "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0435\u043C\u0441\u044F\u2026" : "\u0421\u043E\u0437\u0434\u0430\u0451\u043C \u043A\u043E\u043C\u043D\u0430\u0442\u0443\u2026");
      let active = false;
      try {
        if (code && !codePattern.test(code)) throw new Error("not_found");
        const requestId = code || variant;
        if ((connectKey == null ? void 0 : connectKey.id) !== requestId) connectKey = { id: requestId, key: rememberedRift(code || "") || secureRandomKey(window.crypto) };
        const view = await roomRequest(code ? "/api/rift/".concat(code, "/join") : "/api/rift", {
          key: connectKey.key,
          body: code ? {} : { variant }
        });
        key3 = connectKey.key;
        connectKey = null;
        write(roomKeyName(view.code), key3);
        write(lastCode, view.code);
        apply2(view);
        status("");
        active = true;
      } catch (error) {
        if (code && lostSeat(error)) {
          forgetRift(code);
          connectKey = null;
        }
        status(riftError(error));
      } finally {
        pending2 = false;
        busy(false);
      }
      if (active) poll.wake();
    }
    async function action(method, data) {
      if (!room2 || pending2) return;
      pending2 = true;
      busy(true);
      status(method === "move" ? "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C \u0445\u043E\u0434\u2026" : "");
      const activeCode = room2.code;
      try {
        const view = await roomRequest("".concat(endpoint(), "/").concat(method), {
          key: key3,
          body: { ...data, revision: room2.revision },
          timeout: 5500
        });
        if ((room2 == null ? void 0 : room2.code) === activeCode) {
          apply2(view);
          status("");
        }
      } catch (error) {
        if ((room2 == null ? void 0 : room2.code) === activeCode) {
          recovering = ["stale", "network"].includes(error.message);
          status(riftError(error));
        }
      } finally {
        pending2 = false;
        busy(false);
        if ((room2 == null ? void 0 : room2.code) === activeCode) poll.restart();
      }
    }
    function stop() {
      poll.pause();
      room2 = null;
      key3 = null;
      recovering = false;
      slowUntil = 0;
    }
    return {
      enter,
      action,
      stop,
      refresh() {
        if (room2) poll.restart();
      }
    };
  }

  // public/game-sound.js
  var seconds = (power) => powerContact[power] / 1e3;
  var effects = {
    move: [["triangle", 530, 180, 0.07, 0.14, 0]],
    capture: [
      ["triangle", 770, 250, 0.039, 0.16, 0],
      ["triangle", 370, 122, 0.09, 0.26, 4e-3],
      ["sine", 188, 74, 0.16, 0.31, 0.018],
      ["sine", 680, 420, 0.064, 0.12, 0.042]
    ],
    castle: [["triangle", 585, 190, 0.1, 0.17, 0], ["triangle", 450, 138, 0.14, 0.19, 0.085]],
    forge: [["sine", 442, 663, 0.16, 0.2, 0], ["triangle", 880, 1160, 0.23, 0.14, 0.08], ["sine", 330, 165, 0.16, 0.15, 0.12]],
    awaken: [["sine", 660, 760, 0.09, 0.12, 0], ["triangle", 990, 1170, 0.13, 0.11, 0.07]],
    time: [["sine", 630, 120, 0.25, 0.22, 0], ["triangle", 160, 90, 0.13, 0.13, 0.12]],
    branch: [
      ["triangle", 980, 590, 0.09, 0.16, 0],
      ["sine", 412, 330, 0.135, 0.12, 0.028],
      ["triangle", 180, 90, 0.22, 0.18, 0.148],
      ["triangle", 622, 932, 0.27, 0.17, 0.148],
      ["sine", 1245, 930, 0.25, 0.11, 0.178]
    ],
    branchReply: [
      ["triangle", 580, 930, 0.075, 0.16, 0],
      ["triangle", 820, 490, 0.068, 0.13, 0.052],
      ["triangle", 535, 802, 0.21, 0.19, 0.148],
      ["sine", 1070, 1420, 0.28, 0.12, 0.195]
    ],
    worldStop: [
      ["triangle", 970, 395, 0.043, 0.2, 0],
      ["triangle", 1180, 480, 0.039, 0.17, 0.071],
      ["sine", 1740, 1560, 0.39, 0.17, timeLock / 1e3],
      ["sine", 2280, 1890, 0.21, 0.095, 0.156],
      ["sine", 108, 39, 0.45, 0.41, 0.15],
      ["triangle", 323, 73, 0.24, 0.21, 0.157],
      ["sine", 493, 466, 0.32, 0.14, 0.191]
    ],
    worldRelease: [
      ["sine", 75, 43, 0.22, 0.37, 0],
      ["triangle", 164, 490, 0.21, 0.19, 0.026],
      ["sine", 620, 920, 0.24, 0.13, 0.081],
      ["sine", 1184, 1170, 0.21, 0.07, 0.12]
    ],
    worldGlance: [["triangle", 810, 294, 0.145, 0.22, 0], ["sine", 1370, 1090, 0.14, 0.13, 0.045]],
    crimson: [
      ["triangle", 1260, 494, 0.041, 0.21, 0],
      ["sine", 278, 75, 0.12, 0.26, seconds("crimson")],
      ["triangle", 530, 870, 0.072, 0.16, 0.218]
    ],
    crimsonGlance: [["triangle", 720, 305, 0.069, 0.19, 0], ["sine", 283, 160, 0.115, 0.15, 0.046]],
    diamond: [
      ["sine", 1107, 1037, 0.25, 0.15, 0.018],
      ["sine", 1568, 1510, 0.34, 0.18, seconds("diamond")],
      ["triangle", 622, 880, 0.28, 0.13, 0.187],
      ["sine", 2175, 1940, 0.23, 0.1, 0.208]
    ],
    diamondBreak: [["triangle", 2041, 715, 0.088, 0.11, 0], ["sine", 1188, 671, 0.12, 0.088, 0.031]],
    unlock: [["triangle", 711, 491, 0.07, 0.13, 0], ["sine", 890, 735, 0.106, 0.1, 0.044]],
    wallFall: [["triangle", 658, 262, 0.105, 0.135, 0], ["sine", 512, 398, 0.13, 0.08, 0.045]],
    zipper: [
      ["triangle", 892, 1360, 0.065, 0.18, 8e-3],
      ["sine", 423, 940, 0.105, 0.13, 0.04],
      ["triangle", 1470, 641, 0.078, 0.22, seconds("zipper")],
      ["sine", 690, 411, 0.14, 0.14, 0.226]
    ],
    shadowOath: [
      ["triangle", 145, 180, 0.21, 0.16, 0.014],
      ["sine", 196, 218, 0.35, 0.29, 0.047],
      ["sine", 390, 433, 0.31, 0.15, 0.062],
      ["sine", 585, 647, 0.27, 0.13, seconds("shadowOath")],
      ["triangle", 280, 127, 0.22, 0.18, 0.185]
    ],
    gold: [
      ["sine", 392, 493, 0.11, 0.13, 0],
      ["sine", 659, 784, 0.16, 0.14, 0.078],
      ["triangle", 988, 1174, 0.26, 0.21, seconds("gold")],
      ["sine", 1397, 1370, 0.28, 0.12, 0.227]
    ],
    portal: [["sine", 310, 730, 0.14, 0.15, 0], ["sine", 740, 330, 0.13, 0.11, 0.085]],
    restore: [["sine", 330, 440, 0.12, 0.13, 0], ["triangle", 554, 660, 0.16, 0.11, 0.075]],
    start: [["triangle", 392, 392, 0.12, 0.12, 0], ["triangle", 523, 523, 0.18, 0.12, 0.085]],
    end: [["sine", 440, 440, 0.15, 0.12, 0], ["triangle", 349, 349, 0.24, 0.12, 0.1]],
    win: [["sine", 392, 392, 0.13, 0.12, 0], ["triangle", 523, 523, 0.16, 0.13, 0.075], ["sine", 659, 659, 0.24, 0.13, 0.155]],
    draw: [["sine", 440, 440, 0.14, 0.1, 0], ["sine", 523, 523, 0.17, 0.1, 0.09]],
    check: [["sine", 480, 440, 0.085, 0.14, 0], ["triangle", 340, 310, 0.105, 0.11, 0.085]],
    turn: [["sine", 400, 610, 0.09, 0.12, 0]]
  };
  var soundPacks = {
    classic: { name: "\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430", pitch: 1 },
    wood: { name: "\u0414\u0435\u0440\u0435\u0432\u043E", oscillator: "sine", pitch: 0.57 },
    arcade: { name: "\u0410\u0440\u043A\u0430\u0434\u0430", oscillator: "square", pitch: 1.18 },
    neon: { name: "\u041D\u0435\u043E\u043D", oscillator: "triangle", pitch: 1.32 }
  };
  var alerts = /* @__PURE__ */ new Set(["start", "end", "win", "draw", "check", "turn"]);
  var cinematicNoise = {
    worldStop: { frequency: 1380, end: 160, delay: 0.085, duration: 0.32, gain: 0.24 },
    worldRelease: { frequency: 220, end: 1900, delay: 0.028, duration: 0.23, gain: 0.18 },
    worldGlance: { frequency: 1550, end: 720, delay: 0.022, duration: 0.12, gain: 0.13 },
    branch: { frequency: 1220, end: 555, delay: 0.07, duration: 0.174, gain: 0.16 },
    branchReply: { frequency: 730, end: 1440, delay: 0.074, duration: 0.17, gain: 0.14 },
    crimson: { frequency: 2180, end: 360, delay: 0.062, duration: 0.14, gain: 0.22 }
  };
  var abilityNoise = {
    diamond: { frequency: 2900, end: 1600, delay: 0.132, duration: 0.16, gain: 0.105 },
    diamondBreak: { frequency: 2580, end: 640, delay: 0, duration: 0.105, gain: 0.13 },
    zipper: { frequency: 1560, end: 3340, delay: 0.026, duration: 0.14, gain: 0.18 },
    shadowOath: { frequency: 640, end: 1320, delay: 0.06, duration: 0.28, gain: 0.14 }
  };
  var captureNoise = { frequency: 1280, end: 360, delay: 0, duration: 0.092, gain: 0.21 };
  var soundDefaults = { pack: "classic", moves: 100, powers: 100, alerts: 100, turn: false };
  function moveCue(move) {
    if (move.power === "world") return move.bonus ? "worldStop" : "worldGlance";
    if (move.power === "crimson") return move.erased ? "crimson" : "crimsonGlance";
    if (move.power) return move.power;
    if (move.portal) return "portal";
    if (move.castle) return "castle";
    if (move.promotion) return "forge";
    if (move.recruit) return "restore";
    if (move.captured) return "capture";
    return "move";
  }
  function createGameSound(button2) {
    const Audio = window.AudioContext || window.webkitAudioContext;
    const preference = "chrono-sound-v1";
    const mixKey = "chrono-sound-mix-v1";
    const settings = { ...soundDefaults };
    let enabled = true, context, master, timeFilter, boardBus, clockBus, hiss, worldPaused = false;
    try {
      enabled = localStorage.getItem(preference) !== "off";
      const saved = JSON.parse(localStorage.getItem(mixKey));
      if (Object.prototype.hasOwnProperty.call(soundPacks, saved == null ? void 0 : saved.pack)) settings.pack = saved.pack;
      for (const key3 of ["moves", "powers", "alerts"]) {
        if (Number.isInteger(saved == null ? void 0 : saved[key3]) && saved[key3] >= 0 && saved[key3] <= 100) settings[key3] = saved[key3];
      }
      settings.turn = (saved == null ? void 0 : saved.turn) === true;
    } catch {
    }
    function renderToggle() {
      button2.textContent = enabled ? "\u0417\u0432\u0443\u043A \u0432\u043A\u043B." : "\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B.";
      button2.setAttribute("aria-pressed", String(enabled));
      updateWorldMix();
    }
    function updateWorldMix() {
      if (!master) return;
      const now = context.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(enabled ? 0.36 : 0, now, 0.023);
      boardBus.gain.cancelScheduledValues(now);
      boardBus.gain.setTargetAtTime(worldPaused ? 0.21 : 1, now, worldPaused ? 0.025 : 0.052);
      timeFilter.frequency.cancelScheduledValues(now);
      timeFilter.frequency.setTargetAtTime(worldPaused ? 1350 : 16e3, now, 0.055);
      if (worldPaused) {
        clockBus.gain.cancelScheduledValues(now);
        clockBus.gain.setTargetAtTime(1, now, 0.012);
      } else {
        clockBus.gain.cancelScheduledValues(now);
        clockBus.gain.setTargetAtTime(0, now, 0.024);
      }
    }
    function playNoise(spec, level, start3, output) {
      if (!hiss) {
        hiss = context.createBuffer(1, Math.ceil(context.sampleRate * 0.35), context.sampleRate);
        const samples = hiss.getChannelData(0);
        let state = 2091455273;
        for (let i = 0; i < samples.length; i++) {
          state = Math.imul(state, 1664525) + 1013904223 >>> 0;
          samples[i] = state / 2147483648 - 1;
        }
      }
      const source = context.createBufferSource(), tone = context.createBiquadFilter(), envelope = context.createGain();
      const ends = start3 + spec.duration;
      tone.type = "bandpass";
      tone.Q.value = 0.77;
      tone.frequency.setValueAtTime(spec.frequency, start3);
      tone.frequency.exponentialRampToValueAtTime(spec.end, ends);
      envelope.gain.setValueAtTime(1e-3, start3);
      envelope.gain.exponentialRampToValueAtTime(Math.max(1e-3, spec.gain * level), start3 + 0.027);
      envelope.gain.exponentialRampToValueAtTime(1e-3, ends);
      source.buffer = hiss;
      source.connect(tone);
      tone.connect(envelope);
      envelope.connect(output);
      source.onended = () => {
        source.disconnect();
        tone.disconnect();
        envelope.disconnect();
      };
      source.start(start3);
      source.stop(ends);
    }
    function play2(name, offset = 0) {
      var _a3, _b, _c, _d, _e;
      if (!enabled || (context == null ? void 0 : context.state) !== "running" || document.hidden) return;
      const group = ["move", "capture", "castle", "forge"].includes(name) ? "moves" : alerts.has(name) ? "alerts" : "powers";
      const gain = settings[group] / 100;
      if (!gain || name === "turn" && !settings.turn) return;
      const cinema = cinematicNoise[name];
      const pack = soundPacks[cinema ? "classic" : settings.pack];
      const output = name === "worldStop" && worldPaused ? clockBus : cinema ? master : timeFilter;
      const score = powerScore(name);
      const noise = (_b = (_a3 = cinema != null ? cinema : abilityNoise[name]) != null ? _a3 : score == null ? void 0 : score.noise) != null ? _b : name === "capture" ? captureNoise : null;
      if (noise) playNoise(noise, gain, context.currentTime + offset + noise.delay, output);
      for (const [type, startHz, endHz, duration, volume, delay] of (_d = (_c = score == null ? void 0 : score.notes) != null ? _c : effects[name]) != null ? _d : []) {
        const start3 = context.currentTime + offset + delay;
        const oscillator = context.createOscillator(), envelope = context.createGain();
        oscillator.type = (_e = pack.oscillator) != null ? _e : type;
        oscillator.frequency.setValueAtTime(startHz * pack.pitch, start3);
        oscillator.frequency.exponentialRampToValueAtTime(endHz * pack.pitch, start3 + duration);
        envelope.gain.setValueAtTime(1e-3, start3);
        envelope.gain.exponentialRampToValueAtTime(Math.max(1e-3, volume * gain * (pack.oscillator === "square" ? 0.4 : 1)), start3 + 8e-3);
        envelope.gain.exponentialRampToValueAtTime(1e-3, start3 + duration);
        oscillator.connect(envelope);
        envelope.connect(output);
        oscillator.onended = () => {
          oscillator.disconnect();
          envelope.disconnect();
        };
        oscillator.start(start3);
        oscillator.stop(start3 + duration + 0.01);
      }
    }
    function unlock() {
      if (!enabled || !Audio) return;
      try {
        if (!context) {
          context = new Audio();
          master = context.createGain();
          boardBus = context.createGain();
          clockBus = context.createGain();
          timeFilter = context.createBiquadFilter();
          timeFilter.type = "lowpass";
          timeFilter.frequency.value = worldPaused ? 1350 : 16e3;
          master.gain.value = enabled ? 0.36 : 0;
          boardBus.gain.value = worldPaused ? 0.21 : 1;
          const limiter = context.createDynamicsCompressor();
          limiter.threshold.value = -15;
          limiter.knee.value = 12;
          limiter.ratio.value = 5;
          timeFilter.connect(boardBus);
          boardBus.connect(master);
          clockBus.connect(master);
          master.connect(limiter);
          limiter.connect(context.destination);
          renderToggle();
        }
        if (context.state !== "running") return context.resume().catch(() => {
        });
      } catch {
      }
    }
    button2.hidden = !Audio;
    renderToggle();
    document.addEventListener("click", unlock, true);
    document.addEventListener("keydown", unlock, true);
    button2.addEventListener("click", async () => {
      var _a3;
      enabled = !enabled;
      if (!enabled) (_a3 = window.speechSynthesis) == null ? void 0 : _a3.cancel();
      renderToggle();
      try {
        localStorage.setItem(preference, enabled ? "on" : "off");
      } catch {
      }
      if (enabled) {
        await unlock();
        play2("move");
      }
    });
    return {
      play: play2,
      settings,
      get enabled() {
        return enabled;
      },
      setWorldPaused(next) {
        if (worldPaused === next) return;
        worldPaused = next;
        updateWorldMix();
      },
      async preview(name) {
        await unlock();
        if (!enabled) return "muted";
        if ((context == null ? void 0 : context.state) !== "running") return "unavailable";
        play2(name);
        if (name === "worldStop") play2("worldRelease", 0.82);
        return "played";
      },
      set(key3, value2) {
        settings[key3] = value2;
        try {
          localStorage.setItem(mixKey, JSON.stringify(settings));
        } catch {
        }
      },
      move(entry, { animate = true, timeResumes = false, shatter = false, expired = [] } = {}) {
        var _a3;
        const cue = moveCue(entry);
        const inMotion = animate && !document.hidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const captured = entry.captured && !entry.power && !entry.portal;
        const contact = inMotion ? captured ? captureContact / 1e3 : (_a3 = { forge: 0.105, castle: 0.09 }[cue]) != null ? _a3 : 0 : 0;
        const ending = inMotion ? 0.105 : 0;
        if (expired.some((status) => ["lock", "mute"].includes(status.kind))) play2("unlock", ending);
        if (expired.some((status) => status.kind === "wall")) play2("wallFall", ending);
        if (timeResumes) play2("worldRelease", inMotion ? timeRelease / 1e3 : 0);
        if (shatter) play2("diamondBreak", inMotion ? 0.105 : 0);
        if (captured && cue !== "capture") play2("capture", contact);
        play2(cue, contact);
        if (entry.awaken) play2("awaken", contact + 0.055);
      },
      finish(result, side, offset = 0) {
        play2(!result.winner ? "draw" : result.winner === side ? "win" : "end", offset);
      }
    };
  }

  // public/game-navigation.js
  function normalizeRoomCode(input) {
    const code = input.trim().toUpperCase().replace(/[\s-]/g, "");
    return codePattern.test(code) ? code : "";
  }
  function gameInvitation(input, mode = "arena") {
    var _a3, _b;
    const code = normalizeRoomCode(input);
    if (code) return { code, mode };
    try {
      const url = new URL(input.trim());
      if (!["https:", "http:", "chronogambit:"].includes(url.protocol)) return null;
      const rift = normalizeRoomCode((_a3 = url.searchParams.get("rift")) != null ? _a3 : "");
      const room2 = normalizeRoomCode((_b = url.searchParams.get("room")) != null ? _b : "");
      if (rift && !room2) return { code: rift, mode: "rift" };
      if (room2 && !rift) {
        const team = url.searchParams.get("team");
        return { code: room2, mode: "arena", team: ["w", "b"].includes(team) ? team : void 0 };
      }
    } catch {
    }
    return null;
  }
  function invitationPath({ code, mode, team }) {
    const query = new URLSearchParams(mode === "rift" ? { rift: code } : { room: code });
    if (mode === "arena" && team) query.set("team", team);
    return (mode === "rift" ? "/timeline?" : "/join?") + query;
  }

  // public/game-result.js
  var counts = {
    mate: "\u041C\u0430\u0442",
    resign: "\u0421\u0434\u0430\u0447\u0430",
    summit: "\u0417\u0430\u0445\u0432\u0430\u0442 \u0446\u0435\u043D\u0442\u0440\u0430",
    race: "\u041F\u0440\u0435\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043F\u0435\u0448\u043A\u0438",
    checks: "\u0422\u0440\u0435\u0442\u0438\u0439 \u0448\u0430\u0445",
    bastion: "\u0417\u0430\u0445\u0432\u0430\u0442 \u0434\u0432\u0443\u0445 \u0431\u0430\u0441\u0442\u0438\u043E\u043D\u043E\u0432",
    stalemate: "\u041F\u0430\u0442",
    quiet: "\u041F\u0440\u0430\u0432\u0438\u043B\u043E 50 \u0445\u043E\u0434\u043E\u0432",
    bare: "\u041D\u0430 \u0434\u043E\u0441\u043A\u0435 \u043E\u0441\u0442\u0430\u043B\u0438\u0441\u044C \u0434\u0432\u0430 \u043A\u043E\u0440\u043E\u043B\u044F",
    repeat: "\u0422\u0440\u043E\u0435\u043A\u0440\u0430\u0442\u043D\u044B\u0439 \u043F\u043E\u0432\u0442\u043E\u0440 \u043F\u043E\u0437\u0438\u0446\u0438\u0438",
    timeout: "\u0412\u0440\u0435\u043C\u044F \u0432\u044B\u0448\u043B\u043E",
    limit: "\u041B\u0438\u043C\u0438\u0442 \u043F\u0430\u0440\u0442\u0438\u0438"
  };
  function resultLabels(result, side, move) {
    var _a3;
    const tone = !result.winner ? "draw" : side ? result.winner === side ? "win" : "loss" : result.winner;
    const title = { draw: "\u041D\u0438\u0447\u044C\u044F", win: "\u041F\u043E\u0431\u0435\u0434\u0430", loss: "\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435", w: "\u0411\u0435\u043B\u044B\u0435 \u043F\u043E\u0431\u0435\u0434\u0438\u043B\u0438", b: "\u0427\u0451\u0440\u043D\u044B\u0435 \u043F\u043E\u0431\u0435\u0434\u0438\u043B\u0438" }[tone];
    const detail = (_a3 = counts[result.reason]) != null ? _a3 : "\u041F\u0430\u0440\u0442\u0438\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430";
    const playedOut = ["mate", "summit", "race", "checks", "bastion", "stalemate", "quiet", "bare", "repeat", "limit"].includes(result.reason);
    let finalMove = "";
    if (playedOut && Number.isInteger(move == null ? void 0 : move.to)) {
      finalMove = "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0445\u043E\u0434 \xB7 ".concat(moveSummary(move));
    }
    return { tone, title, detail, finalMove };
  }
  function moveSummary(move) {
    var _a3;
    if (!Number.isInteger(move == null ? void 0 : move.to)) return "";
    const to = squareName(move.to);
    const path = Number.isInteger(move.from) && move.from !== move.to ? "".concat(squareName(move.from), " ").concat(move.captured ? "\xD7" : "\u2192", " ").concat(to) : to;
    const action = move.castle ? "\u0420\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430" : move.promotion ? "".concat(path, " = ").concat(move.promotion) : move.recruit ? "\u041F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \xB7 ".concat(to) : path;
    return [action, (_a3 = STANDS[move.power]) == null ? void 0 : _a3.name].filter(Boolean).join(" \xB7 ");
  }

  // public/sound-controls.js
  function soundControls(sound, powerCue = "time") {
    const form = document.createElement("div");
    form.className = "setup-form audio-settings";
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    async function preview(cue) {
      const state = await sound.preview(cue);
      status.textContent = state === "muted" ? "\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D." : state === "unavailable" ? "\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442 \u0437\u0432\u0443\u043A." : "";
    }
    const profile = document.createElement("label");
    const pack = document.createElement("select");
    pack.id = "sound-pack";
    for (const [id, value2] of Object.entries(soundPacks)) pack.append(new Option(value2.name, id));
    pack.value = sound.settings.pack;
    pack.addEventListener("change", () => {
      sound.set("pack", pack.value);
      void preview("move");
    });
    profile.append("\u041D\u0430\u0431\u043E\u0440 \u0437\u0432\u0443\u043A\u043E\u0432", pack);
    form.append(profile);
    for (const [key3, label, cue] of [["moves", "\u0425\u043E\u0434\u044B \u0438 \u0432\u0437\u044F\u0442\u0438\u044F", "move"], ["powers", "\u0421\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u0438 \u043F\u0440\u044B\u0436\u043A\u0438", powerCue], ["alerts", "\u0428\u0430\u0445 \u0438 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442", "check"]]) {
      const row = document.createElement("div");
      row.className = "audio-channel";
      const control = document.createElement("label");
      const slider = document.createElement("input");
      const caption = document.createElement("span");
      slider.type = "range";
      slider.min = "0";
      slider.max = "100";
      slider.value = sound.settings[key3];
      caption.textContent = "".concat(label, " \xB7 ").concat(slider.value, "%");
      slider.addEventListener("input", () => {
        sound.set(key3, Number(slider.value));
        caption.textContent = "".concat(label, " \xB7 ").concat(slider.value, "%");
      });
      const demo = document.createElement("button");
      demo.type = "button";
      demo.className = "outline";
      demo.textContent = "\u041F\u0440\u0438\u043C\u0435\u0440";
      demo.setAttribute("aria-label", "\u041F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C: ".concat(label.toLowerCase()));
      demo.addEventListener("click", () => {
        void preview(cue);
      });
      control.append(caption, slider);
      row.append(control, demo);
      form.append(row);
    }
    const turn = document.createElement("label");
    turn.className = "deck-toggle";
    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = sound.settings.turn;
    check.addEventListener("change", () => {
      sound.set("turn", check.checked);
      if (check.checked) void preview("turn");
    });
    turn.append(check, "\u0421\u0438\u0433\u043D\u0430\u043B \xAB\u0442\u0432\u043E\u0439 \u0445\u043E\u0434\xBB");
    form.append(turn, status);
    return form;
  }

  // public/profile-progress.js
  function utcWeek(now = Date.now()) {
    const date = new Date(now);
    date.setUTCDate(date.getUTCDate() - (date.getUTCDay() + 6) % 7);
    return date.toISOString().slice(0, 10);
  }

  // public/weekly-tactics.js
  var key2 = "chrono-weekly-tactics-v1";
  var materialSteps = [
    {
      from: squareIndex("e7"),
      to: squareIndex("f6"),
      activate: true,
      reply: { from: squareIndex("h7"), to: squareIndex("h8") },
      goal: "\u041F\u043E\u043C\u0435\u043D\u044F\u0439 \u043C\u0435\u0441\u0442\u0430\u043C\u0438 \u043A\u043E\u043D\u044F e7 \u0438 \u043B\u0430\u0434\u044C\u044E f6. \u041B\u0430\u0434\u044C\u044F \u0434\u0430\u0441\u0442 \u0448\u0430\u0445 \u0438 \u043D\u0430\u043F\u0430\u0434\u0451\u0442 \u043D\u0430 \u0444\u0435\u0440\u0437\u044F e2."
    },
    {
      from: squareIndex("e7"),
      to: squareIndex("e2"),
      activate: false,
      goal: "\u041A\u043E\u0440\u043E\u043B\u044C \u0443\u0448\u0451\u043B \u043D\u0430 h8. \u0417\u0430\u0431\u0435\u0440\u0438 \u0444\u0435\u0440\u0437\u044F \u043B\u0430\u0434\u044C\u0451\u0439 \u043D\u0430 e2."
    }
  ];
  var weeklyExchange = {
    ...materialSteps[0],
    power: "d4c",
    name: "\u0428\u0430\u0445 \u0438 \u0444\u0435\u0440\u0437\u044C \u0447\u0435\u0440\u0435\u0437 D4C",
    ability: STANDS.d4c,
    pieces: { e7: "wN", f6: "wR", e2: "bQ" },
    charges: {},
    steps: materialSteps,
    solution: "\u041E\u0431\u043C\u0435\u043D \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B \u043B\u0430\u0434\u044C\u044E \u043D\u0430 \u043E\u0434\u043D\u0443 \u043B\u0438\u043D\u0438\u044E \u0441 \u043A\u043E\u0440\u043E\u043B\u0451\u043C \u0438 \u0444\u0435\u0440\u0437\u0451\u043C."
  };
  var weeklyTactics = [
    { id: "shelter", name: "\u041F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u0448\u0430\u0445", goal: "\u0417\u0430\u043A\u0440\u043E\u0439 \u043B\u0438\u043D\u0438\u044E \u0448\u0430\u0445\u0430 \u0441\u0442\u0435\u043D\u043E\u0439.", power: "hierophant" },
    { id: "material", name: "\u0412\u044B\u0438\u0433\u0440\u0430\u0442\u044C \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B", goal: "\u041F\u043E\u043C\u0435\u043D\u044F\u0439 \u043A\u043E\u043D\u044F \u0438 \u043B\u0430\u0434\u044C\u044E, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0448\u0430\u0445 \u0438 \u0432\u044B\u0438\u0433\u0440\u0430\u0442\u044C \u0444\u0435\u0440\u0437\u044F." },
    { id: "archive", name: "\u041C\u0430\u0442 \u0438\u0437 \u0430\u0440\u0445\u0438\u0432\u0430", goal: "\u041E\u0436\u0438\u0432\u0438 \u0432\u0435\u0442\u043A\u0443 \u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u044C \u043C\u0430\u0442." }
  ];
  function readWeeklyTactics(storage2, now = Date.now()) {
    try {
      const saved = JSON.parse(storage2.getItem(key2));
      if ((saved == null ? void 0 : saved.week) === utcWeek(now) && Array.isArray(saved.done)) return new Set(saved.done);
    } catch {
    }
    return /* @__PURE__ */ new Set();
  }
  function completeWeeklyTactic(storage2, id, now = Date.now()) {
    if (!weeklyTactics.some((task) => task.id === id)) return;
    const done = readWeeklyTactics(storage2, now);
    if (!done.has(id)) seasonStamp(storage2, "week-" + utcWeek(now) + "-" + id, new Date(now).toISOString().slice(0, 10));
    done.add(id);
    try {
      storage2.setItem(key2, JSON.stringify({ week: utcWeek(now), done: [...done] }));
    } catch {
    }
  }

  // public/rift-puzzles.js
  var riftPuzzleCycle = [
    ["\u0417\u0430\u043A\u0440\u044B\u0442\u044B\u0439 \u0432\u044B\u0445\u043E\u0434", "classic", "c2c3 c7c5 e2e4 b8c6 b2b3 h7h5 h2h4 c6e5 a2a4 a7a5 g1e2 d7d6 e2g3", 11, "e5d3"],
    ["\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043B\u0430\u0434\u044C\u0438", "paradox", "d2d4 d7d5 g2g3 c8f5 e2e4 c7c5 e4f5 c5c4 f2f3 a7a6 f1c4 d5c4 d4d5 d8d5 d1d5 c4c3 b1d2 c3b2 d5c5 b2a1R c2c3", 20, "c5c8", "c3d2@17"],
    ["\u041F\u043E\u0437\u0434\u043D\u0438\u0439 \u043E\u0442\u0432\u0435\u0442", "classic", "e2e3 b7b5 b2b3 g7g6 f1b5 f7f6 d2d4 g6g5 b1d2 f8g7 b5d7 d8d7", 8, "d1h5"],
    ["\u0414\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u044C \u0438\u0437 \u0430\u0440\u0445\u0438\u0432\u0430", "paradox", "d2d4 f7f5 b1c3 e7e5 d4d5 g8f6 c1d2 f8c5 g2g3 c5f2 e1f2 f6d5 c3d5 f5f4 d2f4 e5f4 d1d3 f4g3 d3g3 c7c6 d5f6 g7f6 g3b8 a8b8 f2g3 d7d5 b2b3 d8d6 g3h4 h7h5 g1f3 a7a5", 31, "d6f4", "g3f3@28"],
    ["\u0421\u043B\u043E\u043C\u0430\u043D\u043D\u0430\u044F \u0437\u0430\u0449\u0438\u0442\u0430", "classic", "h2h4 e7e5 h1h3 d7d6 c2c4 c8h3 g1h3 d8h4 d2d3 h4c4 d3c4 a7a5 c1d2 b7b6 c4c5 e8d7 c5d6 g7g6 g2g4 c7c5 d1c1 d7d6 e1d1 d6d5 g4g5 b8c6 d2c3 f7f5 c1c2 c6d8 c2d2 d5e4 d2d8 a8d8 c3d4 c5d4 f2f4 e5f4 d1d2 f8h6", 36, "f1g2"],
    ["\u041F\u0440\u043E\u043F\u0430\u0432\u0448\u0438\u0439 \u0444\u0435\u0440\u0437\u044C", "paradox", "d2d4 b7b5 a2a3 g8f6 d4d5 g7g6 c1e3 f6h5 g2g4 b8c6 g4h5 g6h5 d5c6 f8h6 e3h6 d7d5 c2c3 c8a6 h2h4 e7e5 e2e3 d8h4 h1h4 b5b4 f1a6 b4c3 d1d5 a8d8 b2c3", 28, "d5e5", "b4b3@25"],
    ["\u0422\u0440\u0438 \u0445\u043E\u0434\u0430 \u0442\u0438\u0448\u0438\u043D\u044B", "cascade", "e2e3 g7g5 b1a3 f7f5 e3e4 f5e4 d2d4 g5g4 f1b5 e7e6 h2h3 e6e5", 6, "d1h5"],
    ["\u041F\u0440\u043E\u0440\u044B\u0432 \u0432 \u0434\u0435\u0431\u044E\u0442\u0435", "classic", "h2h3 c7c6 c2c3 f7f5 g2g4 f5f4 e2e4 h7h5 g4h5 h8h5 d1h5 g7g6 h5d5 c6d5", 12, "h5g6"],
    ["\u0427\u0435\u0440\u0435\u0437 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D", "paradox", "d2d4 e7e5 b2b4 f8e7 d4e5 b7b6 d1d3 f7f5 d3f5 g7g5 c1g5 e7g5 f5d7 b8d7 g2g3 d8e7 b1a3 e7e5 a3b5 e5g3", 19, "e5a1", "b1c3@16"],
    ["\u0414\u043B\u0438\u043D\u043D\u0430\u044F \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C", "classic", "a2a4 b7b5 f2f3 d7d5 a4b5 b8c6 b5c6 d8d6 c2c4 d5d4 c4c5 d6c5 d1a4 c5c1 e1f2 c1c6 a4c6 c8d7 c6a8 d7c8 a8a7 c8f5 a7d4 f5b1 d4e3 e7e5 a1b1 e5e4", 24, "a1a8"],
    ["\u0413\u043E\u0440\u044F\u0447\u0430\u044F \u043A\u043B\u0435\u0442\u043A\u0430", "paradox", "e2e3 b8c6 d2d4 e7e6 f1c4 e6e5 d1e2 c6d4 e2f3 d4f3 g1f3 b7b5 f3e5 b5c4 e3e4 f8c5 e5d7 d8d7 g2g4 c5f2 e1f1 d7g4 c1e3 f2e3 b1a3 g4f4 f1g2 e3b6", 27, "f4f2", "b1c3@24"],
    ["\u0414\u0432\u0430 \u0445\u043E\u0434\u0430 \u0434\u043E \u0440\u0430\u0437\u0432\u0438\u043B\u043A\u0438", "classic", "e2e4 d7d5 b2b3 e7e6 e4d5 e6d5 f2f3 c8g4 f1d3 g4f3 g2f3 d8e7 d3e4 d5e4 f3e4 f7f5 g1f3 f5f4 d2d4 e7e4 e1d2 e4e5 d4e5 b8d7 b1c3", 21, "e4e3"],
    ["\u0421\u043C\u0435\u043D\u0430 \u043A\u0430\u0440\u0430\u0443\u043B\u0430", "paradox", "c2c3 b7b6 e2e4 d7d5 e4d5 d8d5 f1c4 d5c4 b1a3 c4a2 a1a2 c7c5 f2f4 c8h3 g1f3 c5c4 g2h3 b6b5 d2d4 c4d3 h1f1 f7f6 a3b5 h7h6 f3h4 g7g5 f4g5 f8g7 d1g4 h6g5 b5a7 g7f8 g4d4 a8a7 a2a7 g5h4 c1e3 f6f5 d4h8 e8d8 h8g8 e7e6 f1f5", 42, "g8f8", "d3d2@39"],
    ["\u041A\u043E\u043D\u0442\u0440\u0443\u0434\u0430\u0440", "cascade", "e2e3 b8c6 d2d4 e7e6 f1c4 e6e5 d1e2 c6d4 e2f3 d4f3 g1f3 b7b5 f3e5 b5c4 e3e4 f8c5 e5d7 d8d7 g2g4 c5f2 e1f1 d7g4 c1e3 f2e3 b1a3 g4f4 f1g2 e3b6 e4e5 c8e6 a3c4 e6c4 a2a3 f7f5 e5f6 f4g5 g2f3 g8e7 f6e7 g5e7 h1g1", 35, "f4g4"],
    ["\u0410\u0440\u0445\u0438\u0432\u043D\u0430\u044F \u043B\u043E\u0432\u0443\u0448\u043A\u0430", "paradox", "a2a4 c7c5 f2f4 d7d6 h2h4 e7e5 d2d3 b7b6 g2g4 c8g4 d3d4 d6d5 d4c5 e5f4 c1d2 g4e2 g1e2 b6c5 e2f4 f7f5 d2e3 f8d6 f1d3 d6f4 e3f4 d8e7 e1d2 c5c4 f4b8 c4d3 c2d3 a8b8 b1c3 g7g6 c3d5 e7d7 d3d4 b8b2 d2d3 d7d5 h1h3 g8e7 d1b3 b2b3", 43, "d5b3", "a1b1@40"],
    ["\u041D\u0430 \u043E\u0434\u0438\u043D \u0445\u043E\u0434 \u0440\u0430\u043D\u044C\u0448\u0435", "classic", "c2c4 d7d5 g2g4 b7b6 c4d5 b8c6 d5c6 d8d7 c6d7 c8d7 d2d3 d7e6 g4g5 a7a6 c1f4 e6a2 a1a2 c7c6 f4e5 b6b5 a2a6 a8a6 d1c2 g8h6 g5h6 a6a3 b1a3 e8d8 h6g7 f7f6 g7h8B f6f5 e5f6 e7f6 c2c6 f8d6 c6d6 d8e8 h8f6 h7h6 a3b5 e8f7", 40, "d6e7"],
    ["\u0423 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u043B\u0438\u043D\u0438\u0438", "paradox", "g1f3 e7e5 f3d4 e5d4 e2e4 f7f6 f1d3 g8e7 e4e5 f6e5 g2g4 e7f5 d3f5 d8f6 f5h7 h8h7 b2b4 f6f4 h1g1 f4g4 g1g4 h7h2 g4h4 h2h4 b1c3 f8b4 d2d3 d7d6 e1f1 b4c3 f2f4 e5f4 d1g4 c8g4 c1a3 g4f5 a3d6 c3a1 d6f4 h4f4 f1e1 f4f3 e1d1 f3g3 c2c3 f5d3 d1c1 d4c3 a2a4 g7g5", 49, "g3g1", "d1e1@46"],
    ["\u0412\u0442\u043E\u0440\u0436\u0435\u043D\u0438\u0435", "classic", "e2e3 b7b5 b2b3 g7g6 f1b5 f7f6 d2d4 g6g5 b1d2 f8g7 b5d7 d8d7 g1e2 a7a5 d2f3 d7e6 f3g5 f6g5 d4d5 g7a1 d5e6 b8c6 e1g1 c8e6 d1d5 e6d5 e2f4 d5b3 a2b3 g5f4 e3f4 a1e5 f4e5 e8c8 c1d2 c6d4 f1c1 e7e6 d2a5 d4b3 a5c7 c8c7 c1d1 d8d2 d1d2", 43, "d8d1"],
    ["\u0428\u0430\u0445 \u0438\u0437 \u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u0435\u0442\u043A\u0438", "paradox", "c2c3 e7e5 c3c4 d7d6 d2d3 c7c6 c1e3 f7f5 g2g4 c8e6 d1b3 e6c4 d3c4 h7h5 e3a7 a8a7 c4c5 h5g4 b3c2 e5e4 b1d2 e4e3 c5d6 e3d2 e1d2 d8e7 d6e7 h8h2 h1h2 e8e7 d2c3 g7g5 f2f4 g4f3 c2b3 f3e2 h2e2 e7f6 b3g8 f8h6 c3d3", 40, "e2e6", "e7d7@37"],
    ["\u041D\u0430 \u043A\u0440\u0430\u044E \u0434\u043E\u0441\u043A\u0438", "classic", "b2b4 c7c5 d2d4 c5d4 h2h4 h7h5 d1d4 b7b5 c1a3 e7e6 d4d7 d8d7 a3c1 g8f6 f2f3 f8b4 b1c3 b4c3 c1d2 d7d2 e1f2 d2e2 f2e2 c3a1 e2e3 e6e5 f3f4 f6d5 e3e4 d5f4 f1b5 c8d7 b5d7 e8d7 e4f5 f4d5 g1e2 d5f6 f5g5 f6e4 g5f5 b8c6 f5e4 f7f6 h1h3 d7c8 g2g3 h8e8 e4d5 a1d4 d5c6 c8b8 e2d4 e8f8 c2c4 e5d4 a2a4 g7g6 h3h2 f8c8 c6d6 d4d3 h2d2 c8c4", 62, "h2b2"],
    ["\u0411\u0435\u043B\u0430\u044F \u0432\u0441\u043F\u044B\u0448\u043A\u0430", "paradox", "h2h3 f7f6 e2e4 g7g5 h3h4 h7h6 c2c4 f6f5 e4f5 e7e5 f2f3 f8c5 h4h5 c5g1 g2g4 d8e7 h1g1 e7b4 f1d3 b4e7 d1c2 e7c5 g1f1 c5c4 c2c4 d7d6 b2b4 c7c6 c4c6 b7c6 b4b5 b8a6 b5a6 e8f8 c1b2 f8e8 b2e5 c8f5 e5h8 f5d3 a2a4 d3b1 h8d4 g8f6 a1b1 f6d5 d4a7 a8a7 b1d1 a7b7 a6b7 d5e3 d2e3 e8f7 d1d6 f7g7 d6c6 g7f8 f3f4 f8g7 b7b8Q g7f7 e1f2 f7g7 c6h6 g7h6 f1d1", 66, "b8h8", "g5f4@63"]
  ];

  // public/rift-trials.js
  var dayMs = 864e5;
  var firstDay = Date.parse("2026-11-26") / dayMs;
  var progressKey = "chrono-rift-trials-v1";
  var themeKey = "chrono-rift-board-v1";
  var riftThemes = [
    { id: "polar", name: "\u041F\u043E\u043B\u044F\u0440\u043D\u0430\u044F \u043D\u043E\u0447\u044C", seals: 3 },
    { id: "equinox", name: "\u0420\u0430\u0432\u043D\u043E\u0434\u0435\u043D\u0441\u0442\u0432\u0438\u0435", seals: 6 },
    { id: "ice", name: "\u041B\u0451\u0434", target: 0 },
    { id: "amber", name: "\u042F\u043D\u0442\u0430\u0440\u044C", target: 1 },
    { id: "violet", name: "\u0410\u043C\u0435\u0442\u0438\u0441\u0442", target: 3 },
    { id: "mint", name: "\u0410\u0432\u0440\u043E\u0440\u0430", target: 7 }
  ];
  function riftDate(at = Date.now(), daysBack = 0) {
    return new Date(Math.floor(at / dayMs) * dayMs - daysBack * dayMs).toISOString().slice(0, 10);
  }
  function dayIndex(date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return -1;
    const parsed = Date.parse(date);
    return Number.isFinite(parsed) && riftDate(parsed) === date ? parsed / dayMs - firstDay : -1;
  }
  function timelineAction(text, jump2 = null) {
    return { from: squareIndex(text.slice(0, 2)), to: squareIndex(text.slice(2, 4)), promotion: text[4], jump: jump2 };
  }
  function riftTrialSummary(date, today = riftDate()) {
    const index = dayIndex(date);
    if (index < 0 || date > today) return null;
    const [name, variant] = riftPuzzleCycle[index % riftPuzzleCycle.length];
    return { date, name, variant };
  }
  function riftTrial(date, today = riftDate()) {
    const summary = riftTrialSummary(date, today);
    if (!summary) return null;
    const { variant } = summary;
    const [, , record, jump2, mate, archiveFork] = riftPuzzleCycle[dayIndex(date) % riftPuzzleCycle.length];
    const moves2 = record.split(" ").map((text) => timelineAction(text));
    if (archiveFork) {
      const [rewind, point] = archiveFork.split("@");
      moves2.push(timelineAction(rewind, Number(point)));
    }
    const game2 = replayTimeline(variant, moves2);
    return {
      ...summary,
      moves: moves2,
      game: game2,
      side: present(game2).position.turn,
      hint: { ...timelineAction(mate, jump2), branch: archiveFork ? 1 : null }
    };
  }
  function riftTrialRank(attempts, hinted) {
    return attempts === 1 && !hinted ? 3 : hinted ? 1 : 2;
  }
  function readRiftProgress(storage2) {
    var _a3;
    try {
      return Object.fromEntries(Object.entries((_a3 = JSON.parse(storage2.getItem(progressKey))) != null ? _a3 : {}).filter(([date, rank]) => dayIndex(date) >= 0 && date <= riftDate() && [1, 2, 3].includes(rank)));
    } catch {
      return {};
    }
  }
  function saveRiftRank(storage2, progress, date, rank) {
    var _a3;
    if (((_a3 = progress[date]) != null ? _a3 : 0) >= rank) return false;
    const isNew = !progress[date];
    progress[date] = rank;
    try {
      storage2.setItem(progressKey, JSON.stringify(progress));
    } catch {
    }
    return isNew;
  }

  // Original game sprites and canvas only; no external media. Refuse oversize output.
  async function recordForkClip(oldMatch,newMatch){
    if(!globalThis.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)throw Error('Запись WebM недоступна на этом устройстве.');
    const mime=['video/webm;codecs=vp8','video/webm'].find(x=>MediaRecorder.isTypeSupported(x));if(!mime)throw Error('Нет поддержки WebM.');
    const canvas=document.createElement('canvas');canvas.width=640;canvas.height=420;const ctx=canvas.getContext('2d');const images={};await Promise.all(['w','b'].flatMap(s=>[...'KQRBNP'].map(k=>new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>{images[s+k]=image;resolve();};image.onerror=()=>reject(Error('Не удалось загрузить фигуру.'));image.src='/'+s+k+'.png';}))));
    function draw(m,x,y,size){const tile=size/8;for(let i=0;i<64;i++){const col=i%8,row=7-(i>>3),xx=x+col*tile,yy=y+row*tile;ctx.fillStyle=((col+row)%2?'#627c84':'#d7cbb4');ctx.fillRect(xx,yy,tile,tile);const p=m.position.board[i];if(p)ctx.drawImage(images[p.side+p.kind],xx+2,yy+2,tile-4,tile-4);}}
    const stream=canvas.captureStream(20);const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:650000});const chunks=[];let total=0,timer,frame;
    try{return await new Promise((resolve,reject)=>{const started=performance.now();recorder.ondataavailable=e=>{if(e.data.size){chunks.push(e.data);total+=e.data.size;if(total>5*1024*1024&&recorder.state==='recording')recorder.stop();}};recorder.onerror=()=>reject(Error('Ошибка записи клипа.'));recorder.onstop=()=>{const blob=new Blob(chunks,{type:'video/webm'});if(performance.now()-started>9500||blob.size>5*1024*1024||!blob.size)reject(Error('Недопустимый размер клипа.'));else resolve(blob);};function paint(){const elapsed=performance.now()-started;ctx.fillStyle='#111927';ctx.fillRect(0,0,640,420);ctx.fillStyle='#f9dd96';ctx.font='bold 22px sans-serif';ctx.fillText('CHRONOGAMBIT · РАЗВИЛКА',20,35);ctx.font='16px sans-serif';ctx.fillStyle='#c6ddd9';ctx.fillText('Прежняя ветка',16,72);ctx.fillText('Новая ветка',336,72);draw(oldMatch,16,85,288);draw(newMatch,336,85,288);ctx.strokeStyle='#ffcb73';ctx.lineWidth=3;ctx.strokeRect(elapsed<2000?15:335,84,290,290);ctx.fillStyle='#94c9b9';ctx.fillText('Одна позиция. Два решения.',16,400);if(elapsed<4200)frame=requestAnimationFrame(paint);else if(recorder.state==='recording')recorder.stop();}paint();recorder.start(250);timer=setTimeout(()=>{if(recorder.state==='recording')recorder.stop();},5500);});}finally{clearTimeout(timer);cancelAnimationFrame(frame);for(const t of stream.getTracks())t.stop();}
  }
  // public/timeline-app.js
  var $ = (id) => document.getElementById(id);
  var sideNames = { w: "\u0411\u0435\u043B\u044B\u0435", b: "\u0427\u0451\u0440\u043D\u044B\u0435" };
  var pieces = { K: "\u041A\u043E\u0440\u043E\u043B\u044C", Q: "\u0424\u0435\u0440\u0437\u044C", R: "\u041B\u0430\u0434\u044C\u044F", B: "\u0421\u043B\u043E\u043D", N: "\u041A\u043E\u043D\u044C", P: "\u041F\u0435\u0448\u043A\u0430" };
  var draws = { stalemate: "\u043F\u0430\u0442", quiet: "\u043F\u0440\u0430\u0432\u0438\u043B\u043E 50 \u0445\u043E\u0434\u043E\u0432", bare: "\u043E\u0441\u0442\u0430\u043B\u0438\u0441\u044C \u0434\u0432\u0430 \u043A\u043E\u0440\u043E\u043B\u044F", repeat: "\u0442\u0440\u043E\u0435\u043A\u0440\u0430\u0442\u043D\u044B\u0439 \u043F\u043E\u0432\u0442\u043E\u0440", limit: "\u043B\u0438\u043C\u0438\u0442 \u043F\u0430\u0440\u0442\u0438\u0438" };
  var squares = [];
  var board = $("time-board");
  var stage = $("time-stage");
  var frame = $("time-frame");
  var dimension = $("time-dimension");
  var scenePanel = $("time-scene");
  var sceneStatus = $("time-scene-status");
  var scenePreferenceKey = "chrono-rift-3d-v1";
  var scene;
  var loader;
  var sceneEnabled = false;
  var sceneWanted = false;
  var scenePreferred = false;
  var sceneLabels = "";
  var motion = createBoardMotion($("time-motion"), pieceImage);
  var audio = createGameSound($("rift-sound"));
  var renderMap = makeTimeMap($("time-branches"), openPosition, pieceImage);
  var game = newTimeline();
  var selected = null;
  var jump = null;
  var jumpBranch = null;
  var inspection = null;
  var promotion = null;
  var timer;
  var opponent = "bot";
  var legal2 = [];
  var saveKey = "chrono-timeline-v1";
  var moves = [];
  var notes = {};
  var replay;
  var comparing = false;
  var replayPractice = false;
  var referral = new URLSearchParams(location.search).get("s") || "";
  var stagedJump;
  var reviewingFork = false;
  var sharedReplay = false;
  var comparisonState;
  var lesson = false;
  var trial = null;
  var storage;
  try {
    storage = window.localStorage;
  } catch {
  }
  try {
    scenePreferred = (storage == null ? void 0 : storage.getItem(scenePreferenceKey)) === "on";
  } catch {
  }
  var trialProgress = readRiftProgress(storage);
  var dayLabel = new Intl.DateTimeFormat("ru", { day: "numeric", month: "short", timeZone: "UTC" });
  var lessonOpening = [
    { from: squareIndex("e2"), to: squareIndex("e4"), jump: null },
    { from: squareIndex("e7"), to: squareIndex("e5"), jump: null }
  ];
  var lessonMoves = [
    { from: squareIndex("d2"), to: squareIndex("d4"), jump: 0, branch: null },
    { from: squareIndex("c7"), to: squareIndex("c5"), jump: 1, branch: 1 }
  ];
  var lessonMove = () => lesson ? lessonMoves[moves.length - lessonOpening.length] : null;
  var phoneView = window.matchMedia("(max-width: 820px)");
  var variantKey = "chrono-rift-variant-v1";
  var practiceRecord;
  var room;
  var pending = false;
  var facing = "w";
  var chosenVariant = "classic";
  var offlineShell = location.hostname === "offline.chronogambit.invalid";
  var network = connectRift({
    receive: receiveRoom,
    status(message) {
      $(room ? "rift-room-status" : "rift-lobby-status").textContent = message;
      if (!room) $("rift-resume").hidden = !recentRift();
    },
    busy(active) {
      pending = active;
      for (const id of ["rift-create", "rift-join-button", "rift-resume", "rift-lobby-back", "rift-resign", "rift-rematch"]) $(id).disabled = active;
      if (room) render(false);
    },
    ended(message) {
      showLobby();
      $("rift-lobby-status").textContent = message;
    },
    onOpponentTurn: () => room && !room.result && (!room.ready || present(game).position.turn !== room.side)
  });
  try {
    const record = JSON.parse(localStorage.getItem(saveKey));
    const restored = restoreTimeline(record);
    if (restored) {
      practiceRecord = JSON.stringify(record);
      chosenVariant = restored.game.variant;
    }
    const preferred = storage == null ? void 0 : storage.getItem(variantKey);
    if (Object.hasOwn(TIMELINE_VARIANTS, preferred)) chosenVariant = preferred;
  } catch {
  }
  function gameRecord() {
    var _a3;
    return JSON.stringify({
      version: 1,
      variant: game.variant,
      opponent: room ? "local" : opponent,
      finished: Boolean((_a3 = room == null ? void 0 : room.result) != null ? _a3 : present(game).result),
      moves,
      notes
    });
  }
  function saveGame() {
    if (room || lesson || trial || sharedReplay || replayPractice) return;
    practiceRecord = gameRecord();
    try {
      localStorage.setItem(saveKey, practiceRecord);
    } catch {
    }
  }
  function button(text, className, action) {
    const control = document.createElement("button");
    control.type = "button";
    control.className = className;
    control.textContent = text;
    control.addEventListener("click", action);
    return control;
  }
  for (let rank = 7; rank >= 0; rank--) {
    for (let file = 0; file < 8; file++) {
      const square = rank * 8 + file;
      const cell = button("", "cell", () => selectSquare(square));
      cell.dataset.dark = String((rank + file) % 2 === 0);
      cell.dataset.square = squareName(square);
      cell.tabIndex = square === 56 ? 0 : -1;
      const image = document.createElement("img");
      image.alt = "";
      image.draggable = false;
      const mark = document.createElement("span");
      mark.className = "mark";
      mark.setAttribute("aria-hidden", "true");
      cell.append(image, mark);
      if (rank === 0 || rank === 7) {
        const label = document.createElement("span");
        label.className = "file";
        label.dataset.facing = rank === 0 ? "w" : "b";
        label.textContent = "abcdefgh"[file];
        cell.append(label);
      }
      if (file === 0 || file === 7) {
        const label = document.createElement("span");
        label.className = "rank";
        label.dataset.facing = file === 0 ? "w" : "b";
        label.textContent = rank + 1;
        cell.append(label);
      }
      board.append(cell);
      squares[square] = { cell, image };
    }
  }
  var whiteOrder = Array.from(board.children);
  function botTurn() {
    return !sharedReplay && !room && !trial && opponent === "bot" && present(game).position.turn === "b" && !present(game).result;
  }
  function canPlay() {
    const current = present(game);
    return !sharedReplay && (!lesson || !!lessonMove()) && !(trial == null ? void 0 : trial.result) && !current.result && !botTurn() && (!room || !room.result && room.ready && room.side === current.position.turn);
  }
  function tellScene(message = "") {
    sceneStatus.textContent = message;
    sceneStatus.hidden = !message;
  }
  function showDimension(on, remember = false) {
    sceneWanted = on;
    sceneEnabled = on && !!scene;
    stage.dataset.dimension = sceneEnabled ? "3d" : "board";
    dimension.setAttribute("aria-pressed", String(sceneEnabled));
    dimension.title = sceneEnabled ? "\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u0434\u043E\u0441\u043A\u0435" : "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u0431\u044A\u0451\u043C\u043D\u044B\u0435 \u0434\u043E\u0441\u043A\u0438";
    scenePanel.hidden = !sceneEnabled;
    scene == null ? void 0 : scene.setVisible(sceneEnabled && !$("time-game").hidden);
    if (remember) {
      scenePreferred = sceneEnabled;
      try {
        storage == null ? void 0 : storage.setItem(scenePreferenceKey, scenePreferred ? "on" : "off");
      } catch {
      }
    }
  }
  function sceneFallback() {
    showDimension(false);
    scene == null ? void 0 : scene.dispose();
    scene = void 0;
    sceneLabels = "";
    tellScene("3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u043D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435. \u041F\u0430\u0440\u0442\u0438\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u0434\u043E\u0441\u043A\u0435.");
  }
  function sceneModule() {
    if (window.ChronoTimeline3D) return Promise.resolve(window.ChronoTimeline3D);
    if (!loader) {
      loader = new Promise((resolve, reject) => {
        const source = document.createElement("script");
        source.src = $("chrono-client").dataset.scene;
        source.onload = () => {
          source.remove();
          if (window.ChronoTimeline3D) resolve(window.ChronoTimeline3D);
          else reject(Error("3D module failed to start"));
        };
        source.onerror = () => {
          source.remove();
          reject(Error("3D module is unavailable"));
        };
        document.head.append(source);
      }).catch((error) => {
        loader = void 0;
        throw error;
      });
    }
    return loader;
  }
  async function openDimension(remember = false) {
    if (sceneWanted && !sceneEnabled) return;
    sceneWanted = true;
    try {
      if (!window.WebGL2RenderingContext) throw Error("WebGL 2 unavailable");
      if (!scene) {
        tellScene("\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C 3D-\u0434\u043E\u0441\u043A\u0438\u2026");
        const module = await sceneModule();
        if (!sceneWanted || $("time-game").hidden) return;
        scene != null ? scene : scene = module.createTimelineStage($("time-scene-viewport"), {
          pick(position, square) {
            if (square === null) openPosition(position.branch, position.index, false);
            else selectSquare(square);
          },
          unavailable: sceneFallback
        });
      }
      if (!sceneWanted || $("time-game").hidden) return;
      showDimension(true, remember);
      motion.clear();
      tellScene();
      render(false);
    } catch {
      if (sceneWanted && !$("time-game").hidden) sceneFallback();
    }
  }
  function describeScenePosition({ branch, index, kind }) {
    if (kind === "live") return "\u041A \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0432\u0435\u0442\u043A\u0435";
    if (kind === "jump") {
      const distance = (game.history.length - 1 - index) / 2;
      return "\u041F\u0440\u044B\u0436\u043E\u043A \xB7 ".concat(distance, " ").concat(distance === 1 ? "\u0445\u043E\u0434" : "\u0445\u043E\u0434\u0430", " \u043D\u0430\u0437\u0430\u0434");
    }
    return "".concat(kind === "revive" ? "\u041E\u0436\u0438\u0432\u0438\u0442\u044C" : branchName(branch), " \xB7 ").concat(halfMoveName(index));
  }
  function syncScene(focus, highlight, available, archived) {
    var _a3;
    if (!sceneEnabled) return;
    const neighbours = neighbouringPositions(game, focus.branch, focus.index, available, archived);
    scene.update({ focus, neighbours, highlight, side: facing, flat: stage.classList.contains("time-top-view"), theme: frame.dataset.theme });
    const key3 = neighbours.map((position) => "".concat(position.kind, "/").concat(position.branch, "/").concat(position.index)).join(" ");
    const labels = $("time-scene-positions");
    labels.hidden = !neighbours.length;
    if (key3 === sceneLabels) return;
    sceneLabels = key3;
    const restoreFocus = labels.contains(document.activeElement);
    labels.textContent = "";
    for (const position of neighbours) {
      const control = button(describeScenePosition(position), "outline", () => openPosition(position.branch, position.index, false));
      control.dataset.kind = position.kind;
      labels.append(control);
    }
    if (restoreFocus) ((_a3 = labels.firstElementChild) != null ? _a3 : dimension).focus({ preventScroll: true });
  }
  function face(side) {
    if (side === facing) return;
    facing = side;
    board.dataset.facing = side;
    board.append(...side === "w" ? whiteOrder : [...whiteOrder].reverse());
    board.querySelector('[tabindex="0"]').tabIndex = -1;
    board.firstElementChild.tabIndex = 0;
  }
  function showPhoneView(view, focus = false) {
    $("time-game").dataset.phoneView = view;
    for (const id of ["board", "map"]) $("time-phone-" + id).setAttribute("aria-pressed", String(id === view));
    if (phoneView.matches) {
      if (focus) $("time-phone-" + view).focus({ preventScroll: true });
      const tabs = $("time-phone-views");
      if (tabs.getBoundingClientRect().top < 0) tabs.scrollIntoView({ block: "start" });
    }
  }
  function showGame() {
    const entering = $("time-game").hidden;
    $("rift-lobby").hidden = true;
    $("time-game").hidden = false;
    $("time-game").dataset.trial = String(!!trial);
    $("rift-session").hidden = !room;
    $("time-new").hidden = !!room || sharedReplay;
    $("time-note-tools").hidden = !!room || lesson || !!trial || sharedReplay;
    $("time-import-tools").hidden = !!room || lesson || !!trial || sharedReplay;
    $("time-export").hidden = !!trial;
    $("time-new").textContent = lesson || trial ? "\u0417\u0430\u043D\u043E\u0432\u043E" : "\u041D\u043E\u0432\u0430\u044F \u043F\u0430\u0440\u0442\u0438\u044F";
    $("time-mode-name").textContent = trial ? "\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435" : lesson ? "\u041F\u0435\u0440\u0432\u044B\u0439 \u043F\u0440\u044B\u0436\u043E\u043A" : TIMELINE_VARIANTS[game.variant].name;
    $("time-match-type").textContent = trial ? "\u041C\u0430\u0442 \u043F\u043E\u0441\u043B\u0435 \u043F\u0440\u044B\u0436\u043A\u0430" : lesson ? "\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430 \u0432 \xAB\u041F\u0430\u0440\u0430\u0434\u043E\u043A\u0441\u0435\xBB" : replayPractice ? "\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043E\u0447\u043D\u0430\u044F \u043A\u043E\u043F\u0438\u044F" : sharedReplay ? "\u041F\u043E\u0432\u0442\u043E\u0440 \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435" : room ? "\u041E\u043D\u043B\u0430\u0439\u043D \u0441 \u0434\u0440\u0443\u0433\u043E\u043C" : opponent === "bot" ? "\u041F\u0430\u0440\u0442\u0438\u044F \u0441 \u0431\u043E\u0442\u043E\u043C" : "\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0430 \u043E\u0434\u043D\u043E\u043C \u044D\u043A\u0440\u0430\u043D\u0435";
    $("rift-lesson").hidden = !lesson;
    $("rift-trial").hidden = !trial;
    $("rift-trial-targets").hidden = !trial;
    if (entering) {
      showPhoneView("board");
      window.scrollTo(0, 0);
      $("time-mode-name").focus({ preventScroll: true });
      if (scenePreferred) void openDimension();
    }
  }
  function showLobby() {
    replayPractice = sharedReplay = reviewingFork = false;
    stagedJump = null;
    const returning = !$("time-game").hidden;
    if (returning && location.hash.startsWith("#fork=")) history.replaceState(null, "", location.pathname);
    clearTimeout(timer);
    stopReplay();
    motion.clear();
    showDimension(false);
    tellScene();
    network.stop();
    room = null;
    lesson = false;
    trial = null;
    $("rift-audio").hidden = true;
    $("rift-options").open = false;
    $("rift-audio-button").setAttribute("aria-expanded", "false");
    resetView();
    $("time-game").hidden = true;
    $("rift-lobby").hidden = false;
    $("time-jump-picker").open = false;
    $("rift-lobby-status").textContent = "";
    $("rift-room-status").textContent = "";
    $("rift-resume").hidden = !recentRift();
    $("rift-practice-resume").hidden = !practiceRecord;
    const query = new URLSearchParams(location.search);
    if (query.has("rift") || query.has("trial") || query.has("resume") || query.has("demo")) history.replaceState(null, "", location.pathname);
    renderTrialLobby();
    if (returning) {
      window.scrollTo(0, 0);
      $("rift-title").focus({ preventScroll: true });
    }
  }
  function transition(before, after, fork) {
    var _a3, _b, _c;
    if (fork) audio.play(((_a3 = game.lastFork) == null ? void 0 : _a3.from) !== ((_b = game.lastFork) == null ? void 0 : _b.archived) ? "branchReply" : "branch");
    else if (after.log[0]) audio.move(after.log[0]);
    if (after.result && !trial) audio.finish(after.result, (_c = room == null ? void 0 : room.side) != null ? _c : "w", fork ? 0.24 : 0.13);
    else if (!after.result && snapshot(after, after.position.turn, false).check !== null) audio.play("check", 0.14);
    if (inspection) return;
    const plan = boardMotion(
      { board: before.position.board, log: before.log, side: facing, ready: true },
      { board: after.position.board, log: after.log, side: facing }
    );
    if (fork) {
      stage.classList.remove("time-branch-created");
      ripple();
      stage.classList.add("time-branch-created");
      $("time-map").classList.remove("time-route-pulse");
      void $("time-map").offsetWidth;
      $("time-map").classList.add("time-route-pulse");
    }
    if (sceneEnabled) { scene.showMove(plan, fork); if(plan) window.ChronoCinema?.motion(stage, {...plan, cinemaName:STANDS[plan.move?.power||plan.move?.awaken]?.name}, facing); }
    else if (plan) motion.play(plan, facing, squares);
  }
  function receiveRoom(view, recovered = false) {
    clearTimeout(timer);
    const previous = room;
    const previousDepth = moves.length;
    const previousGame = game;
    const sameRound = (previous == null ? void 0 : previous.round) === view.round;
    const singleMove = sameRound && view.moves.length === previousDepth + 1;
    const last = singleMove ? view.moves[previousDepth] : null;
    if (!sameRound) {
      reviewingFork = false;
      notes = {};
      stopReplay();
      motion.clear();
      $("rift-link").hidden = true;
    }
    if (view.result && !(previous == null ? void 0 : previous.result) && view.moves.length && (previous == null ? void 0 : previous.round) === view.round) {
      const day = riftDate();
      seasonStamp(storage, "match-" + day);
    }
    if (last && present(previousGame).position.turn === view.side) leagueEvent("move");
    if (sameRound && view.result && !previous.result) leagueEvent("finish");
    if (previous && !sameRound) leagueEvent("again");
    room = view;
    lesson = false;
    trial = null;
    const changed = !sameRound || previousDepth !== view.moves.length;
    if (changed) {
      game = last && playTimeline(previousGame, last, last.jump, last.branch) || replayTimeline(view.variant, view.moves);
      moves = view.moves;
      const watched = sameRound && inspection;
      resetView();
      if (watched) inspection = watched;
    } else if (view.result && !previous.result) {
      resetView();
    }
    const link = new URL(location.pathname, document.querySelector('meta[name="chrono-public-origin"]')?.content || location.origin);
    link.searchParams.set("rift", view.code);
    const localLink = new URL(location.pathname, location.origin);
    localLink.searchParams.set("rift", view.code);
    if (location.href !== localLink.href) history.replaceState(null, "", localLink.href);
    $("rift-link").value = link.href;
    $("rift-room-label").textContent = "\u041A\u043E\u043C\u043D\u0430\u0442\u0430 ".concat(view.code);
    $("rift-session").dataset.waiting = String(!view.ready);
    $("rift-copy").className = view.ready ? "outline" : "rift-primary";
    $("rift-share-room").hidden = view.ready || clientPlatform !== "android" && typeof navigator.share !== "function";
    $("rift-round").textContent = "\u041F\u0430\u0440\u0442\u0438\u044F ".concat(view.round, " \xB7 \u0422\u044B \u0438\u0433\u0440\u0430\u0435\u0448\u044C \u0437\u0430 ").concat(view.side === "w" ? "\u0431\u0435\u043B\u044B\u0445" : "\u0447\u0451\u0440\u043D\u044B\u0445");
    $("rift-resign").hidden = !view.ready || !!view.result;
    $("rift-rematch").hidden = !view.result || view.rematch === view.side;
    $("rift-rematch").textContent = view.rematch ? "\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u0440\u0435\u0432\u0430\u043D\u0448" : "\u0420\u0435\u0432\u0430\u043D\u0448";
    face(view.side);
    showGame();
    render();
    if (last && !recovered) {
      const source = last.branch ? previousGame.archives.find((archive) => archive.id === last.branch).history : previousGame.history;
      const before = last.jump === null ? present(previousGame) : source[last.jump];
      transition(before, present(game), last.jump !== null);
    } else if (!recovered && sameRound && view.result && !previous.result) {
      audio.finish(view.result, view.side);
    }
  }
  function resetView() {
    stagedJump = null;
    selected = null;
    jump = null;
    jumpBranch = null;
    inspection = null;
    promotion = null;
  }
  function start2(nextOpponent = opponent, variant = chosenVariant, restored = null, { guided = false, puzzle = null, readOnly = false, sandbox = false } = {}) {
    var _a3;
    replayPractice = sandbox;
    sharedReplay = readOnly;
    reviewingFork = readOnly;
    clearTimeout(timer);
    stopReplay();
    motion.clear();
    stage.classList.remove("time-ripple", "time-branch-created");
    lesson = guided;
    trial = puzzle ? { ...puzzle, attempts: 0, hinted: false, result: 0, message: "" } : null;
    opponent = nextOpponent;
    ({ game, moves, notes } = restored != null ? restored : { game: newTimeline(variant), moves: [], notes: {} });
    saveGame();
    resetView();
    face((_a3 = trial == null ? void 0 : trial.side) != null ? _a3 : "w");
    showGame();
    showPhoneView("board");
    render();
    scheduleBot();
  }
  function startLesson() {
    start2("local", "paradox", { game: replayTimeline("paradox", lessonOpening), moves: [...lessonOpening], notes: {} }, { guided: true });
  }
  function startTrial(date) {
    const puzzle = riftTrial(date === "today" ? riftDate() : date);
    if (!puzzle) return false;
    history.replaceState(null, "", "?trial=".concat(puzzle.date));
    $("rift-trial-share-fallback").hidden = true;
    $("rift-trial-share-status").textContent = "";
    start2("local", puzzle.variant, { game: puzzle.game, moves: [...puzzle.moves], notes: {} }, { puzzle });
    return true;
  }
  function markTrialMove(next, fromPast) {
    var _a3;
    trial.attempts++;
    if (fromPast === null || ((_a3 = present(next).result) == null ? void 0 : _a3.winner) !== trial.side) {
      trial.message = fromPast === null ? "\u0414\u043B\u044F \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u044B\u0433\u043D\u0438 \u0432 \u0434\u0440\u0443\u0433\u0443\u044E \u043F\u043E\u0437\u0438\u0446\u0438\u044E." : "\u041C\u0430\u0442\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0434\u0440\u0443\u0433\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443 \u0438\u043B\u0438 \u043F\u043E\u0437\u0438\u0446\u0438\u044E.";
      selected = null;
      promotion = null;
      render(false);
      return false;
    }
    trial.result = riftTrialRank(trial.attempts, trial.hinted);
    if (jumpBranch !== null) completeWeeklyTactic(storage, "archive");
    const previous = Object.keys(trialProgress).length;
    const isNew = saveRiftRank(storage, trialProgress, trial.date, trial.result);
    const seal = trial.date === riftDate() && seasonStamp(storage, "daily-" + trial.date);
    const reward = isNew && riftThemes.find((theme) => theme.target === previous + 1);
    trial.message = (trial.result === 3 ? "\u0427\u0438\u0441\u0442\u044B\u0439 \u043C\u0430\u0442 \u0441 \u043F\u0435\u0440\u0432\u043E\u0439 \u043F\u043E\u043F\u044B\u0442\u043A\u0438!" : "\u041C\u0430\u0442 \u043D\u0430\u0439\u0434\u0435\u043D!") + (seal ? " +1 \u043F\u0435\u0447\u0430\u0442\u044C \u0441\u0435\u0437\u043E\u043D\u0430. " + seasonStatus(storage) : "") + (reward ? " \u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435 \xAB".concat(reward.name, "\xBB.") : "");
    return true;
  }
  function finish(action, fromPast, branch = jumpBranch) {
    if (!canPlay() && !botTurn() || pending) return;
    const task = lessonMove();
    if (task && (task.from !== action.from || task.to !== action.to || task.jump !== fromPast || task.branch !== branch)) return;
    if (room) {
      network.action("move", { from: action.from, to: action.to, promotion: action.promotion, jump: fromPast, branch });
      return;
    }
    const next = playTimeline(game, action, fromPast, branch);
    if (!next) return;
    if (trial && !markTrialMove(next, fromPast)) return;
    const watched = botTurn() ? inspection : null;
    const before = fromPast === null ? present(game) : branchHistory(branch != null ? branch : game.id)[fromPast];
    if (replayPractice && referral) leagueEvent("try", { link: referral });
    game = next;
    moves.push({ from: action.from, to: action.to, promotion: action.promotion, jump: fromPast, ...branch === null ? {} : { branch } });
    saveGame();
    resetView();
    inspection = watched;
    render();
    transition(before, present(next), fromPast !== null);
    if (trial == null ? void 0 : trial.result) audio.play("start", 0.18);
    scheduleBot();
  }
  function scheduleBot() {
    if (botTurn()) {
      timer = setTimeout(() => {
        var _a3;
        const reply = timelineBot(game);
        if (reply) finish(reply.action, reply.jump, (_a3 = reply.branch) != null ? _a3 : null);
      }, 350);
    }
  }
  function offerTimelineMove(action) {
    if (game.variant !== "duel" || jump === null) {
      finish(action, jump);
      return;
    }
    const preview = previewTimelineJump(game, action, jump, jumpBranch);
    if (!preview) return;
    promotion = null;
    stagedJump = { action, preview, game };
    render(false);
    if (phoneView.matches) $("time-duel-positions").scrollIntoView({ block: "center" });
    $("time-duel-confirm").focus({ preventScroll: true });
  }
  function selectSquare(square) {
    if (inspection || !canPlay() || pending || promotion) return;
    if (stagedJump) stagedJump = null;
    const options = legal2.filter((move) => move.from === selected && move.to === square);
    if (options.length > 1) {
      promotion = options;
      render(false);
      $("time-promotion-options").firstElementChild.focus();
      return;
    }
    if (options.length === 1) {
      offerTimelineMove(options[0]);
      return;
    }
    selected = selected !== square && legal2.some((move) => move.from === square) ? square : null;
    render(false);
  }
  function ripple() {
    stage.classList.remove("time-ripple");
    void stage.offsetWidth;
    stage.classList.add("time-ripple");
  }
  function branchHistory(branch) {
    return branch === game.id ? game.history : game.archives.find((item) => item.id === branch).history;
  }
  function openPosition(branch, index, keyboard, browse = false, auto = false) {
    var _a3;
    const current = branch === game.id;
    const live = current && index === game.history.length - 1;
    if (promotion && !live) return;
    if (!auto) stopReplay();
    motion.clear();
    resetView();
    const jumpPoints = current ? timelineJumpPoints(game) : archiveJumpPoints(game).get(branch);
    if (!browse && canPlay() && !pending && (jumpPoints == null ? void 0 : jumpPoints.includes(index))) {
      jump = index;
      jumpBranch = current ? null : branch;
    } else if (!live) {
      inspection = { branch, index, match: branchHistory(branch)[index] };
    }
    if (phoneView.matches && !browse && !auto) showPhoneView("board", keyboard);
    const node2 = render(true, browse);
    if (!live) ripple();
    if (keyboard && jump !== null) (_a3 = squares.find((tile) => tile.cell.getAttribute("aria-label").includes(sideNames[present(game).position.turn].toLowerCase()))) == null ? void 0 : _a3.cell.focus();
    else if (keyboard && !phoneView.matches) node2 == null ? void 0 : node2.focus();
  }
  function stopReplay() {
    clearInterval(replay);
    replay = void 0;
    $("time-replay").textContent = "\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u044C";
    $("time-replay").setAttribute("aria-pressed", "false");
  }
  function browseMove(offset, focus = true) {
    var _a3, _b, _c, _d, _e;
    const branch = (_b = (_a3 = inspection == null ? void 0 : inspection.branch) != null ? _a3 : jumpBranch) != null ? _b : game.id;
    const index = (_d = (_c = inspection == null ? void 0 : inspection.index) != null ? _c : jump) != null ? _d : game.history.length - 1;
    const target = index + offset;
    if (promotion || target < 0 || target >= branchHistory(branch).length) return;
    openPosition(branch, target, false, true);
    if (focus && document.activeElement === document.body) {
      const controls = [$("time-prev"), $("time-next"), $("time-return")];
      (_e = controls.find((control) => !control.disabled && !control.hidden)) == null ? void 0 : _e.focus();
    }
  }
  bindBoardPointer(board, {
    accepts: (event) => event.pointerType === "touch" && inspection && !promotion ? { inspection, x: event.clientX, y: event.clientY } : null,
    moved() {
    },
    released(event, data) {
      if (inspection !== data.inspection) return;
      const direction = timelineSwipe(event.clientX - data.x, event.clientY - data.y);
      if (direction) browseMove(direction, false);
    },
    cleared() {
    }
  });
  function duelBoard(title, match, changes) {
    const figure = document.createElement("figure");
    const label = document.createElement("figcaption");
    label.textContent = title;
    const grid = document.createElement("div");
    grid.className = "duel-mini";
    grid.setAttribute("aria-hidden", "true");
    for (const cell of board.children) {
      const square = squareIndex(cell.dataset.square);
      const piece = match.position.board[square];
      const tile = document.createElement("span");
      tile.dataset.dark = cell.dataset.dark;
      if (changes.has(square)) tile.classList.add("duel-changed");
      if (piece) {
        const icon = document.createElement("img");
        icon.src = pieceImage(piece);
        icon.alt = "";
        tile.append(icon);
      }
      grid.append(tile);
    }
    figure.append(label, grid);
    return figure;
  }
  function renderDuelComparison(current, shown) {
    var _a3, _b, _c;
    const selecting = game.variant === "duel" && jump !== null && !inspection;
    const fork = game.lastFork;
    const reviewing = !!fork && (reviewingFork || sharedReplay);
    const comparison = $("time-duel-compare");
    comparison.hidden = !selecting && !reviewing;
    if (comparison.hidden) {
      comparisonState = null;
      return;
    }
    const archive = reviewing && game.archives.find((item) => item.id === fork.archived);
    const old = selecting ? current : (_a3 = archive.history[fork.fork + 1]) != null ? _a3 : archive.match;
    const next = selecting ? (_b = stagedJump == null ? void 0 : stagedJump.preview.match) != null ? _b : shown : game.history[fork.index + 1];
    const leftName = selecting ? "\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u043F\u0430\u0440\u0442\u0438\u044F" : branchName(fork.archived);
    const rightName = selecting ? stagedJump ? "\u041F\u043E\u0441\u043B\u0435 \u043F\u0440\u044B\u0436\u043A\u0430" : "\u041F\u043E\u0437\u0438\u0446\u0438\u044F \u043F\u0440\u044B\u0436\u043A\u0430" : branchName(fork.to);
    if ((comparisonState == null ? void 0 : comparisonState.old) !== old || (comparisonState == null ? void 0 : comparisonState.next) !== next || (comparisonState == null ? void 0 : comparisonState.rightName) !== rightName || (comparisonState == null ? void 0 : comparisonState.facing) !== facing) {
      const changes = new Set(old.position.board.flatMap((piece, square) => {
        const nextPiece = next.position.board[square];
        return (piece == null ? void 0 : piece.side) === (nextPiece == null ? void 0 : nextPiece.side) && (piece == null ? void 0 : piece.kind) === (nextPiece == null ? void 0 : nextPiece.kind) ? [] : [square];
      }));
      $("time-duel-positions").replaceChildren(duelBoard(leftName, old, changes), duelBoard(rightName, next, changes));
      $("league-threats").textContent = explainBranch(old, next);
      comparisonState = { old, next, rightName, facing };
    }
    const preview = stagedJump == null ? void 0 : stagedJump.preview;
    const move = next.log[0];
    const replaced = !selecting && old.log[0];
    const notation = (entry) => "".concat(squareName(entry.from)).concat(entry.captured ? " \xD7 " : " \u2192 ").concat(squareName(entry.to));
    const charges = preview == null ? void 0 : preview.charges;
    $("time-duel-status").textContent = preview ? "".concat(squareName(move.from), " \u2192 ").concat(squareName(move.to), " \xB7 ").concat(next.result ? "\u041F\u0430\u0440\u0442\u0438\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0441\u044F" : "\u0425\u043E\u0434\u044F\u0442 ".concat(sideNames[next.position.turn].toLowerCase()), " \xB7 \u0417\u0430\u0440\u044F\u0434\u044B ").concat(Number(charges.w), "\u2013").concat(Number(charges.b)).concat(preview.counter ? " \xB7 \u0412\u043E\u0437\u043C\u043E\u0436\u0435\u043D \u043E\u0442\u0432\u0435\u0442\u043D\u044B\u0439 \u043F\u0440\u044B\u0436\u043E\u043A" : "") : selecting ? "\u0412\u044B\u0431\u0435\u0440\u0438 \u043D\u043E\u0432\u044B\u0439 \u0445\u043E\u0434 \u043D\u0430 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0434\u043E\u0441\u043A\u0435. \u041F\u0443\u043D\u043A\u0442\u0438\u0440 \u043E\u0442\u043C\u0435\u0447\u0430\u0435\u0442 \u043E\u0442\u043B\u0438\u0447\u0438\u044F \u043C\u0435\u0436\u0434\u0443 \u043F\u043E\u0437\u0438\u0446\u0438\u044F\u043C\u0438." : "\u0420\u0430\u0437\u0432\u0438\u043B\u043A\u0430 \xB7 ".concat(halfMoveName(fork.index), ". ").concat(replaced ? "\u041F\u0440\u0435\u0436\u043D\u0438\u0439 \u0445\u043E\u0434 " + notation(replaced) + ". " : "", "\u041D\u043E\u0432\u044B\u0439 \u0445\u043E\u0434 ").concat(notation(move), ".");
    $("time-duel-confirmation").hidden = !preview;
    $("time-duel-confirm").disabled = pending || !canPlay();
    $("time-duel-review-actions").hidden = !reviewing || selecting;
    $("league-copy").hidden = !sharedReplay;
    $("league-copy").disabled = !!((_c = inspection == null ? void 0 : inspection.match) != null ? _c : current).result;
    $("time-duel-share").hidden = moves.length > 300;
    $("time-duel-challenge").hidden = moves.length > 300 || game.variant !== "duel";
  }
  $("time-duel-confirm").addEventListener("click", () => {
    if ((stagedJump == null ? void 0 : stagedJump.game) === game) finish(stagedJump.action, jump);
  });
  $("time-duel-cancel").addEventListener("click", () => {
    var _a3;
    stagedJump = null;
    render(false);
    if (phoneView.matches) stage.scrollIntoView({ block: "nearest" });
    (_a3 = squares[selected]) == null ? void 0 : _a3.cell.focus({ preventScroll: true });
  });
  $("time-duel-older").addEventListener("click", () => {
    const { archived, fork } = game.lastFork;
    const last = branchHistory(archived).length - 1;
    openPosition(archived, Math.min(last, fork + 1), false, true);
  });
  $("time-duel-newer").addEventListener("click", () => {
    const { to, index } = game.lastFork;
    openPosition(to, index + 1, false, true);
  });
  $("league-copy").addEventListener("click", () => {
    var _a3, _b;
    const copy = copyReplayPosition(game.variant, moves, (_a3 = inspection == null ? void 0 : inspection.branch) != null ? _a3 : game.id, (_b = inspection == null ? void 0 : inspection.index) != null ? _b : game.history.length - 1);
    if (copy && !present(copy.game).result) start2("local", game.variant, copy, { sandbox: true });
  });
  $("time-duel-share").addEventListener("click", async () => {
    var _a3, _b;
    const { to, index } = game.lastFork;
    const code = encodeForkReplay(game.variant, moves, to, index + 1);
    if (!code) return;
    const origin = offlineShell ? "https://chrono-gambit-play.mirroredhamster5.chatgpt.site" : (document.querySelector('meta[name="chrono-public-origin"]')?.content || location.origin);
    const url = new URL("/timeline", origin);
    const share = (_b = (_a3 = globalThis.crypto) == null ? void 0 : _a3.randomUUID) == null ? void 0 : _b.call(_a3);
    if (share) url.searchParams.set("s", share);
    url.hash = "fork=".concat(code);
    $("time-duel-share-status").textContent = "";
    try {
      await navigator.clipboard.writeText(url.href);
      if (share) leagueEvent("share", { link: share });
      $("time-duel-share-status").textContent = "\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430.";
    } catch {
      const input = $("time-duel-link");
      input.hidden = false;
      input.value = url.href;
      input.select();
    }
  });
  $("time-duel-challenge").addEventListener("click",async()=>{
    const fork=game.lastFork;if(!fork||game.variant!=="duel")return;
    const code=encodeForkReplay(game.variant,moves,fork.to,fork.index+1);if(!code)return;
    const origin=document.querySelector('meta[name="chrono-public-origin"]')?.content||location.origin;
    if(!origin.startsWith('https://')||origin.includes('offline.chronogambit.invalid')){$("time-duel-share-status").textContent='Для ссылки другу нужен опубликованный HTTPS-адрес игры.';return;}
    const url=new URL('/challenge.html',origin);url.hash='fork='+code;
    try{if(navigator.share){await navigator.share({title:'Вызов развилки',url:url.href});}else await navigator.clipboard.writeText(url.href);$("time-duel-share-status").textContent='Вызов подготовлен.';}catch(error){if(error.name==='AbortError')return;const input=$("time-duel-link");input.hidden=false;input.value=url.href;input.select();}
  });
  $("time-duel-clip").addEventListener("click",async()=>{
    const fork=game.lastFork,archive=game.archives.find(a=>a.id===fork?.archived),old=archive?.history[fork?.fork+1],next=game.history[fork?.index+1];if(!old||!next)return;
    const button=$("time-duel-clip");button.disabled=true;$("time-duel-share-status").textContent='Запись клипа…';
    try{const blob=await recordForkClip(old,next);const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='chronogambit-fork.webm';a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);$("time-duel-share-status").textContent='Клип создан · '+Math.ceil(blob.size/1024)+' КБ.';}catch(error){$("time-duel-share-status").textContent=error.message;}finally{button.disabled=false;}
  });
  function render(updateMap = true, follow = true) {
    var _a3, _b, _c, _d, _e, _f, _g, _h;
    const current = present(game);
    const shown = (_a3 = inspection == null ? void 0 : inspection.match) != null ? _a3 : jump === null ? current : branchHistory(jumpBranch != null ? jumpBranch : game.id)[jump];
    const { position: { board: occupants, turn } } = shown;
    const result = (_b = room == null ? void 0 : room.result) != null ? _b : current.result;
    const last = shown.log[0];
    const thinking = botTurn();
    const playable = canPlay();
    legal2 = inspection || !playable || pending ? [] : timelineChoices(game, jump, jumpBranch);
    const task = lessonMove();
    if (task) legal2 = task.jump === jump && task.branch === jumpBranch ? legal2.filter((move) => move.from === task.from && move.to === task.to) : [];
    const echo = !inspection && jump === null && !result ? game.echo : null;
    const { check } = snapshot(shown, turn, false);
    const destinations = new Set(legal2.filter((move) => move.from === selected).map((move) => move.to));
    const changedSquares = /* @__PURE__ */ new Set();
    const lessonSquare = task && task.jump === jump && task.branch === jumpBranch && !inspection ? selected === task.from ? task.to : task.from : null;
    for (const [square, { cell, image }] of squares.entries()) {
      const piece = occupants[square];
      const target = destinations.has(square);
      const icon = piece ? pieceImage(piece) : "";
      if (icon && image.getAttribute("src") !== icon) image.src = icon;
      image.hidden = !piece;
      cell.classList.toggle("selected", selected === square);
      cell.classList.toggle("last", (last == null ? void 0 : last.from) === square || (last == null ? void 0 : last.to) === square);
      cell.classList.toggle("last-origin", last?.from === square && last.from !== last.to);
      cell.classList.toggle("last-destination", last?.to === square);
      cell.classList.toggle("check", check === square);
      cell.classList.toggle("target", target);
      cell.classList.toggle("ring", target && !!piece);
      cell.classList.toggle("time-echo", echo === square);
      cell.classList.toggle("time-lesson-target", square === lessonSquare);
      const now = current.position.board[square];
      const changed = comparing && ((piece == null ? void 0 : piece.kind) !== (now == null ? void 0 : now.kind) || (piece == null ? void 0 : piece.side) !== (now == null ? void 0 : now.side));
      if (changed) changedSquares.add(square);
      cell.classList.toggle("time-changed", changed);
      cell.setAttribute("aria-label", [squareName(square), piece && sideNames[piece.side].toLowerCase(), piece && pieces[piece.kind].toLowerCase(), target && "\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430\u044F \u0446\u0435\u043B\u044C", echo === square && "\u042D\u0445\u043E"].filter(Boolean).join(", "));
      cell.setAttribute("aria-disabled", String(!!inspection || !playable || pending || !!promotion));
    }
    const branch = (_d = (_c = inspection == null ? void 0 : inspection.branch) != null ? _c : jumpBranch) != null ? _d : game.id;
    const index = (_f = (_e = inspection == null ? void 0 : inspection.index) != null ? _e : jump) != null ? _f : game.history.length - 1;
    frame.dataset.view = inspection || jump !== null ? branch === game.id ? "past" : "archive" : "present";
    frame.dataset.inspecting = String(!!inspection);
    $("time-swipe-hint").hidden = !inspection;
    $("time-coordinate").textContent = "".concat(branchName(branch), "  /  ").concat(halfMoveName(index));
    const lastAction = moves[moves.length - 1];
    const route = (reviewingFork || Number.isInteger(lastAction == null ? void 0 : lastAction.jump)) && game.lastFork ? { from: game.lastFork.from, to: game.lastFork.to, fork: game.lastFork.index } : null;
    $("time-route").hidden = !route || !!inspection || jump !== null;
    if (route) $("time-route").textContent = "".concat(branchName(route.from), " \u2192 ").concat(branchName(route.to), " \xB7 ").concat(halfMoveName(route.fork));
    $("time-result").hidden = !result || !!trial || !!inspection;
    if (!$("time-result").hidden) {
      const { tone, title, detail, finalMove } = resultLabels(result, (_g = room == null ? void 0 : room.side) != null ? _g : opponent === "bot" ? "w" : null, current.log[0]);
      $("time-result").dataset.tone = tone;
      $("time-result-title").textContent = title;
      $("time-result-detail").textContent = "".concat(detail, " \xB7 \u0432\u0435\u0442\u043E\u043A: ").concat(game.id);
      $("time-result-last").hidden = !finalMove;
      $("time-result-last").textContent = finalMove;
      $("time-result-review").hidden = !game.archives.length;
      $("time-result-replay").hidden = game.history.length < 2;
    }
    $("time-branch-count").textContent = game.id;
    if (lesson) {
      const step = task ? Number(task.branch !== null) + 1 : 3;
      $("rift-lesson-title").textContent = ["\u0428\u0430\u0433 1 \u0438\u0437 2 \xB7 \u041F\u0435\u0440\u0435\u043F\u0438\u0448\u0438 \u0445\u043E\u0434", "\u0428\u0430\u0433 2 \u0438\u0437 2 \xB7 \u0412\u0435\u0440\u043D\u0438 \u0432\u0435\u0442\u043A\u0443", "\u0423\u0440\u043E\u043A \u043F\u0440\u043E\u0439\u0434\u0435\u043D"][step - 1];
      $("rift-lesson-step").textContent = step === 3 ? "\u0422\u044B \u0441\u043E\u0437\u0434\u0430\u043B \u0438 \u043E\u0436\u0438\u0432\u0438\u043B \u0432\u0435\u0442\u043A\u0443. \u0412 \xAB\u041F\u0430\u0440\u0430\u0434\u043E\u043A\u0441\u0435\xBB \u0442\u0430\u043A \u043C\u043E\u0433\u0443\u0442 \u0438\u0433\u0440\u0430\u0442\u044C \u043E\u0431\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B." : jump === task.jump && jumpBranch === task.branch ? step === 1 ? "\u041F\u043E\u0445\u043E\u0434\u0438 \u043F\u0435\u0448\u043A\u043E\u0439 \u0441 d2 \u043D\u0430 d4." : "\u0422\u0435\u043F\u0435\u0440\u044C \u0441\u044B\u0433\u0440\u0430\u0439 \u0437\u0430 \u0447\u0451\u0440\u043D\u044B\u0445. \u041F\u043E\u0445\u043E\u0434\u0438 \u043F\u0435\u0448\u043A\u043E\u0439 \u0441 c7 \u043D\u0430 c5." : step === 1 ? "\u041D\u0430\u0436\u043C\u0438 \xAB\u041F\u0440\u044B\u0436\u043E\u043A \u043D\u0430\u0437\u0430\u0434\xBB, \u0447\u0442\u043E\u0431\u044B \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043F\u0435\u0440\u0432\u043E\u043C\u0443 \u0445\u043E\u0434\u0443 \u0431\u0435\u043B\u044B\u0445." : "\u041D\u0430\u0436\u043C\u0438 \xAB\u041E\u0436\u0438\u0432\u0438\u0442\u044C \u0432\u0435\u0442\u043A\u0443\xBB, \u0447\u0442\u043E\u0431\u044B \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u0435\u0440\u0432\u044B\u0439 \u0445\u043E\u0434 \u0431\u0435\u043B\u044B\u0445.";
      $("rift-lesson-finish").hidden = !!task;
    }
    const waiting = room && !room.ready;
    const turnText = room ? playable ? "\u0422\u0432\u043E\u0439 \u0445\u043E\u0434" : "\u0425\u043E\u0434 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430" : "\u0425\u043E\u0434\u044F\u0442 ".concat(sideNames[turn].toLowerCase());
    $("time-status").textContent = sharedReplay && !inspection ? "\u041F\u043E\u0432\u0442\u043E\u0440 \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435" : inspection ? branch === game.id ? "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043F\u0440\u043E\u0448\u043B\u043E\u0433\u043E" : "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0430\u0440\u0445\u0438\u0432\u0430" : jump !== null ? jumpBranch ? "\u041E\u0436\u0438\u0432\u043B\u0435\u043D\u0438\u0435 \u0432\u0435\u0442\u043A\u0438 \xB7 \u0441\u0434\u0435\u043B\u0430\u0439 \u0445\u043E\u0434" : "\u041F\u0440\u044B\u0436\u043E\u043A \xB7 \u0441\u044B\u0433\u0440\u0430\u0439 \u0434\u0440\u0443\u0433\u043E\u0439 \u0445\u043E\u0434" : result ? result.winner ? "".concat(result.reason === "resign" ? "\u0421\u0434\u0430\u0447\u0430" : "\u041C\u0430\u0442", " \xB7 ").concat(sideNames[result.winner], " \u043F\u043E\u0431\u0435\u0434\u0438\u043B\u0438") : "\u041D\u0438\u0447\u044C\u044F \xB7 ".concat(draws[result.reason] || "\u043F\u0430\u0440\u0442\u0438\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430") : waiting ? "\u0416\u0434\u0451\u043C \u0434\u0440\u0443\u0433\u0430" : thinking ? "\u0411\u043E\u0442 \u0434\u0443\u043C\u0430\u0435\u0442\u2026" : "".concat(turnText).concat(check !== null ? " \xB7 \u0448\u0430\u0445" : "");
    $("time-board-head").dataset.state = inspection ? "review" : jump !== null ? jumpBranch ? "revive" : "jump" : result ? "finished" : room && pending ? "sync" : waiting ? "waiting" : check !== null ? "check" : "active";
    $("time-view-label").textContent = inspection ? branch === game.id ? "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043F\u0430\u0440\u0442\u0438\u0438" : "\u0410\u0440\u0445\u0438\u0432 \u0432\u0435\u0442\u043E\u043A" : jump !== null ? jumpBranch ? "\u0412\u0435\u0442\u043A\u0430 \u0438\u0437 \u0430\u0440\u0445\u0438\u0432\u0430" : "\u041F\u043E\u0437\u0438\u0446\u0438\u044F \u0434\u043B\u044F \u043F\u0440\u044B\u0436\u043A\u0430" : "\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u043F\u0430\u0440\u0442\u0438\u044F";
    const guidance = sharedReplay ? "\u0412\u044B\u0431\u0438\u0440\u0430\u0439 \u043F\u043E\u0437\u0438\u0446\u0438\u0438 \u043D\u0430 \u043A\u0430\u0440\u0442\u0435 \u0438\u043B\u0438 \u0441\u0440\u0430\u0432\u043D\u0438 \u043B\u0438\u043D\u0438\u0438." : game.counterJump && !inspection && jump === null && playable ? "\u0421\u0435\u0439\u0447\u0430\u0441 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0442\u0440\u0430\u0442\u0438\u0442\u044C \u0437\u0430\u0440\u044F\u0434 \u0438 \u043E\u0442\u0432\u0435\u0442\u0438\u0442\u044C \u0445\u043E\u0434\u043E\u043C \u0438\u0437 \u043F\u0440\u0435\u0436\u043D\u0435\u0439 \u0432\u0435\u0442\u043A\u0438." : inspection ? "\u0414\u043B\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0438\u044F \u0432\u0435\u0440\u043D\u0438\u0441\u044C \u043A \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u043F\u0430\u0440\u0442\u0438\u0438." : jump !== null ? jumpBranch ? "\u0425\u043E\u0434 \u0432\u043E\u0437\u0440\u043E\u0434\u0438\u0442 \u044D\u0442\u0443 \u0432\u0435\u0442\u043A\u0443. \u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0432\u0435\u0442\u043A\u0430 \u0443\u0439\u0434\u0451\u0442 \u0432 \u0430\u0440\u0445\u0438\u0432." : "\u0421\u0434\u0435\u043B\u0430\u0439 \u043D\u043E\u0432\u044B\u0439 \u0445\u043E\u0434. \u041F\u0440\u0435\u0436\u043D\u044F\u044F \u043B\u0438\u043D\u0438\u044F \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0432 \u0430\u0440\u0445\u0438\u0432\u0435." : room && pending ? "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C \u0445\u043E\u0434\u2026" : waiting ? "\u041E\u0442\u043F\u0440\u0430\u0432\u044C \u0434\u0440\u0443\u0433\u0443 \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0443." : "";
    $("time-position-hint").textContent = guidance;
    $("time-position-hint").hidden = !guidance;
    $("time-promotion").hidden = !promotion;
    $("time-promotion-options").textContent = "";
    if (promotion) {
      for (const action of promotion) {
        const option = button(pieces[action.promotion], "outline", () => offerTimelineMove(action));
        option.disabled = pending;
        $("time-promotion-options").append(option);
      }
      $("time-promotion-options").append(button("\u041E\u0442\u043C\u0435\u043D\u0430", "text-button", () => {
        const square = selected;
        promotion = null;
        render(false);
        squares[square].cell.focus();
      }));
    }
    $("time-return").hidden = jump === null && !inspection;
    renderDuelComparison(current, shown);
    $("time-prev").disabled = !!promotion || index === 0;
    $("time-next").disabled = !!promotion || index === branchHistory(branch).length - 1;
    $("time-replay").disabled = !!promotion || botTurn() || branchHistory(branch).length < 2;
    $("time-note").value = (_h = notes["".concat(branch, "/").concat(index)]) != null ? _h : "";
    $("time-fork").disabled = !!promotion || !game.archives.length;
    const available = playable ? timelineJumpPoints(game) : [];
    const archived = playable ? archiveJumpPoints(game) : /* @__PURE__ */ new Map();
    const kind = branch !== game.id ? jump !== null ? "revive" : "archive" : shown === current ? "live" : "past";
    if (sceneEnabled) syncScene({ branch, index, match: shown, kind }, {
      selected,
      check,
      echo,
      targets: destinations,
      sources: new Set(legal2.map((move) => move.from)),
      lesson: lessonSquare,
      changed: changedSquares
    }, available, archived);
    const canRevive = [...archived.values()].some((points) => points.length);
    $("time-quick-jump").hidden = !!trial || !available.length || !!inspection || jump !== null;
    $("time-quick-jump").disabled = pending || !!promotion;
    $("time-quick-revive").hidden = !!trial || !canRevive || !!inspection || jump !== null;
    $("time-quick-revive").disabled = pending || !!promotion;
    const jumpPicker = $("time-jump-picker");
    jumpPicker.hidden = !!trial || !!inspection || pending || !!promotion || jump !== null || available.length <= 1 && [...archived.values()].flat().length <= 1;
    if (jumpPicker.hidden) jumpPicker.open = false;
    $("time-branch-actions").hidden = ["time-quick-jump", "time-quick-revive", "time-return", "time-jump-picker"].every((id) => $(id).hidden);
    $("time-echo-hint").hidden = echo === null;
    if (echo !== null) $("time-echo-hint").textContent = "\u042D\u0445\u043E \u043D\u0430 ".concat(squareName(echo), ". \u041A\u043B\u0435\u0442\u043A\u0430 \u0437\u0430\u043A\u0440\u044B\u0442\u0430 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442, \u043F\u043E\u043A\u0430 \u0435\u0441\u0442\u044C \u0434\u0440\u0443\u0433\u0438\u0435 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u044B\u0435 \u0445\u043E\u0434\u044B.");
    if (stagedJump) {
      $("time-position-hint").textContent = $("time-duel-status").textContent;
      $("time-position-hint").hidden = false;
    }
    if (room && !pending) {
      $("rift-rematch").disabled = false;
      $("rift-round").textContent = "\u041F\u0430\u0440\u0442\u0438\u044F ".concat(room.round, " \xB7 \u0422\u044B \u0438\u0433\u0440\u0430\u0435\u0448\u044C \u0437\u0430 ").concat(room.side === "w" ? "\u0431\u0435\u043B\u044B\u0445" : "\u0447\u0451\u0440\u043D\u044B\u0445").concat(room.rematch === room.side ? " \xB7 \u0416\u0434\u0451\u043C \u043E\u0442\u0432\u0435\u0442\u0430 \u043D\u0430 \u0440\u0435\u0432\u0430\u043D\u0448" : "");
    }
    if (trial) {
      $("rift-trial-title").textContent = trial.name;
      $("rift-trial-goal").textContent = trial.result ? "\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043E" : "\u0422\u044B \u0437\u0430 ".concat(trial.side === "w" ? "\u0431\u0435\u043B\u044B\u0445" : "\u0447\u0451\u0440\u043D\u044B\u0445", ". \u041F\u043E\u0441\u0442\u0430\u0432\u044C \u043C\u0430\u0442 \u043E\u0434\u043D\u0438\u043C \u0445\u043E\u0434\u043E\u043C \u043F\u043E\u0441\u043B\u0435 \u043F\u0440\u044B\u0436\u043A\u0430.");
      $("rift-trial-feedback").textContent = trial.message;
      $("rift-trial-hint").hidden = !!trial.result;
      $("rift-trial-hint").textContent = trial.hinted ? "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0443" : "\u041F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430";
      $("rift-trial-share").textContent = trial.result ? "\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u043C" : "\u0412\u044B\u0437\u0432\u0430\u0442\u044C \u0434\u0440\u0443\u0433\u0430";
      $("rift-trial-next").hidden = !trial.result || !nextTrialDate();
      $("rift-trial-review").hidden = !trial.result;
      $("rift-trial").dataset.solved = String(!!trial.result);
    }
    if (!updateMap) return;
    if (trial) renderTrialTargets(available, archived);
    const charges = Object.entries(game.charges).map(([side, charged]) => {
      const chip = document.createElement("span");
      chip.className = "time-charge";
      chip.dataset.side = side;
      chip.dataset.ready = String(!!charged);
      chip.textContent = "".concat(sideNames[side], " \xB7 ").concat(Number(charged));
      return chip;
    });
    $("time-charges").textContent = "";
    $("time-charges").append(...charges);
    $("time-jump-options").textContent = "";
    const jumpOptions = available.map((point) => {
      const distance = (game.history.length - 1 - point) / 2;
      return button("\u041D\u0430 ".concat(distance, " ").concat(distance === 1 ? "\u0445\u043E\u0434" : "\u0445\u043E\u0434\u0430", " \u043D\u0430\u0437\u0430\u0434"), "outline", (event) => openPosition(game.id, point, event.detail === 0));
    });
    for (const [id, points] of [...archived].reverse()) {
      for (const point of points) {
        jumpOptions.push(button("\u041E\u0436\u0438\u0432\u0438\u0442\u044C \xB7 ".concat(branchName(id), " \xB7 ").concat(halfMoveName(point)), "outline", (event) => openPosition(id, point, event.detail === 0)));
      }
    }
    $("time-jump-options").append(...jumpOptions);
    $("time-map-hint").textContent = index === 0 && game.history.length === 1 ? "\u041F\u043E\u0441\u043B\u0435 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0445\u043E\u0434\u0430 \u0437\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0441\u043D\u0438\u043C\u043E\u043A \u0434\u043E\u0441\u043A\u0438." : "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u043D\u0438\u043C\u043E\u043A, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0434\u043E\u0441\u043A\u0443 \u043D\u0430 \u0442\u043E\u0442 \u043C\u043E\u043C\u0435\u043D\u0442.";
    $("time-jump-hint").textContent = jumpBranch !== null ? "\u0421\u044B\u0433\u0440\u0430\u0439 \u0445\u043E\u0434 \u043D\u0430 \u044D\u0442\u043E\u0439 \u0434\u043E\u0441\u043A\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043F\u0430\u0440\u0442\u0438\u044E \u0438\u0437 \u0430\u0440\u0445\u0438\u0432\u0430." : jump !== null ? "\u0421\u044B\u0433\u0440\u0430\u0439 \u0434\u0440\u0443\u0433\u043E\u0439 \u0445\u043E\u0434 \u043D\u0430 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0434\u043E\u0441\u043A\u0435. \u0422\u0430\u043A \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u043D\u043E\u0432\u0430\u044F \u0432\u0435\u0442\u043A\u0430." : canRevive ? "\u0412\u044B\u0431\u0435\u0440\u0438 \xAB\u041E\u0436\u0438\u0432\u0438\u0442\u044C\xBB \u043D\u0430 \u043A\u0430\u0440\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u044B\u0433\u043D\u0443\u0442\u044C \u0432 \u0430\u0440\u0445\u0438\u0432." : available.length ? "\u0412\u044B\u0431\u0435\u0440\u0438, \u043D\u0430 \u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u043B\u043D\u044B\u0445 \u0445\u043E\u0434\u043E\u0432 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F, \u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u041F\u0440\u044B\u0436\u043E\u043A\xBB \u043D\u0430 \u043A\u0430\u0440\u0442\u0435." : result ? "\u041F\u0430\u0440\u0442\u0438\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430. \u0412\u0435\u0442\u043A\u0438 \u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043D\u0430 \u043A\u0430\u0440\u0442\u0435." : TIMELINE_VARIANTS[game.variant].detail;
    const focused = renderMap(game, { id: branch, index }, available, follow, archived, route);
    updateMapPan();
    return focused;
  }
  var mapViewport = $("time-map");
  function updateMapPan() {
    const edge = mapViewport.scrollWidth - mapViewport.clientWidth;
    $("time-map-pan").hidden = mapViewport.clientWidth === 0 || edge <= 2;
    $("time-map-left").disabled = mapViewport.scrollLeft <= 2;
    $("time-map-right").disabled = mapViewport.scrollLeft >= edge - 2;
  }
  mapViewport.addEventListener("scroll", updateMapPan, { passive: true });
  window.addEventListener("resize", updateMapPan);
  for (const [id, step] of [["time-map-left", -1], ["time-map-right", 1]]) {
    $(id).addEventListener("click", () => mapViewport.scrollBy({
      left: step * Math.max(100, mapViewport.clientWidth * 0.6),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    }));
  }
  function renderTrialTargets(active, archived) {
    const targets = $("rift-trial-targets");
    targets.textContent = "";
    function add(label, branch, at) {
      const control = button(label, "outline", () => openPosition(branch, at, false));
      const ownBranch = branch === game.id ? null : branch;
      control.setAttribute("aria-pressed", String(jump === at && jumpBranch === ownBranch));
      targets.append(control);
    }
    for (const point of active) {
      const distance = (game.history.length - 1 - point) / 2;
      add("\u2212".concat(distance, " ").concat(distance === 1 ? "\u0445\u043E\u0434" : "\u0445\u043E\u0434\u0430"), game.id, point);
    }
    for (const [branch, points] of archived) {
      for (const point of points) add("\u0410\u0440\u0445\u0438\u0432 \xB7 \u0445\u043E\u0434 ".concat(Math.ceil(point / 2)), branch, point);
    }
    targets.hidden = !targets.children.length;
  }
  $("time-new").addEventListener("click", () => {
    if (trial) startTrial(trial.date);
    else if (lesson) startLesson();
    else start2(opponent, game.variant);
  });
  $("rift-audio").append(soundControls(audio));
  $("rift-audio-button").addEventListener("click", () => {
    $("rift-options").open = false;
    const panel = $("rift-audio");
    panel.hidden = !panel.hidden;
    $("rift-audio-button").setAttribute("aria-expanded", String(!panel.hidden));
  });
  $("rift-lesson-start").addEventListener("click", () => {
    if (!pending) startLesson();
  });
  $("rift-lesson-finish").addEventListener("click", () => start2("bot", "paradox"));
  $("rift-trial-next").addEventListener("click", () => {
    const date = nextTrialDate();
    if (date && startTrial(date)) {
      window.scrollTo(0, 0);
      $("time-mode-name").focus({ preventScroll: true });
    }
  });
  $("rift-trial-hint").addEventListener("click", () => {
    const { branch, jump: point } = trial.hint;
    trial.hinted = true;
    const distance = (game.history.length - 1 - point) / 2;
    trial.message = branch === null ? "\u0412\u0435\u0440\u043D\u0438\u0441\u044C \u043D\u0430 ".concat(distance, " ").concat(distance === 1 ? "\u0445\u043E\u0434" : "\u0445\u043E\u0434\u0430", " \u043D\u0430\u0437\u0430\u0434. \u0418\u0449\u0438 \u043C\u0430\u0442 \u043D\u0430 \u044D\u0442\u043E\u0439 \u0434\u043E\u0441\u043A\u0435.") : "\u041E\u0442\u043A\u0440\u043E\u0439 \u043F\u043E\u0437\u0438\u0446\u0438\u044E \xAB\u0410\u0440\u0445\u0438\u0432 \xB7 \u0445\u043E\u0434 ".concat(Math.ceil(point / 2), "\xBB. \u0418\u0449\u0438 \u043C\u0430\u0442 \u043D\u0430 \u044D\u0442\u043E\u0439 \u0434\u043E\u0441\u043A\u0435.");
    render(false);
  });
  $("rift-trial-share").addEventListener("click", async () => {
    const active = trial;
    const origin = offlineShell ? "https://chrono-gambit-play.mirroredhamster5.chatgpt.site" : (document.querySelector('meta[name="chrono-public-origin"]')?.content || location.origin);
    const url = new URL("/timeline?trial=".concat(active.date), origin).href;
    const result = active.result === 3 ? "\u041D\u0430\u0448\u0451\u043B \u043C\u0430\u0442 \u0441 \u043F\u0435\u0440\u0432\u043E\u0439 \u043F\u043E\u043F\u044B\u0442\u043A\u0438." : active.result ? "\u041D\u0430\u0448\u0451\u043B \u043C\u0430\u0442." : "\u0421\u043C\u043E\u0436\u0435\u0448\u044C \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043C\u0430\u0442 \u043F\u043E\u0441\u043B\u0435 \u043F\u0440\u044B\u0436\u043A\u0430?";
    const text = "\u0425\u0440\u043E\u043D\u043E\u0433\u0430\u043C\u0431\u0438\u0442 \xB7 ".concat(active.name, "\n").concat(result);
    try {
      if (navigator.share) {
        await navigator.share({ title: "\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u0425\u0440\u043E\u043D\u043E\u0433\u0430\u043C\u0431\u0438\u0442\u0430", text, url });
        return;
      }
    } catch (error) {
      if (error.name === "AbortError") return;
    }
    const share = "".concat(text, "\n").concat(url);
    try {
      await navigator.clipboard.writeText(share);
      if (trial === active) {
        $("rift-trial-share-status").textContent = "\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430.";
      }
    } catch {
      if (trial !== active) return;
      const fallback = $("rift-trial-share-fallback");
      fallback.value = share;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
    }
  });
  $("time-quick-jump").addEventListener("click", () => {
    const [point] = timelineJumpPoints(game);
    if (point !== void 0) openPosition(game.id, point, false);
  });
  $("time-quick-revive").addEventListener("click", () => {
    const latest = [...archiveJumpPoints(game)].reverse().find(([, points]) => points.length);
    if (latest) openPosition(latest[0], latest[1][0], false);
  });
  $("time-prev").addEventListener("click", () => browseMove(-1));
  $("time-next").addEventListener("click", () => browseMove(1));
  $("time-phone-map").addEventListener("click", () => {
    showPhoneView("map");
    render();
  });
  $("time-phone-board").addEventListener("click", () => showPhoneView("board"));
  $("time-live").addEventListener("click", () => openPosition(game.id, game.history.length - 1, false));
  $("time-fork").addEventListener("click", () => {
    var _a3;
    const archived = (_a3 = game.archives.find((item) => item.id === (inspection == null ? void 0 : inspection.branch))) != null ? _a3 : game.archives[game.archives.length - 1];
    if (archived) openPosition(archived.id, archived.fork, false, true);
  });
  function showForkReview() {
    if (!game.lastFork) return;
    reviewingFork = true;
    openPosition(game.lastFork.to, game.lastFork.index + 1, false, true);
    showPhoneView("board");
    $("time-duel-older").focus();
  }
  $("time-result-review").addEventListener("click", showForkReview);
  $("rift-trial-review").addEventListener("click", showForkReview);
  $("time-result-replay").addEventListener("click", () => {
    openPosition(game.id, 0, false, true);
    $("time-return").focus({ preventScroll: true });
  });
  $("time-note").addEventListener("input", ({ currentTarget }) => {
    var _a3, _b, _c, _d;
    const branch = (_b = (_a3 = inspection == null ? void 0 : inspection.branch) != null ? _a3 : jumpBranch) != null ? _b : game.id;
    const index = (_d = (_c = inspection == null ? void 0 : inspection.index) != null ? _c : jump) != null ? _d : game.history.length - 1;
    const key3 = "".concat(branch, "/").concat(index);
    if (currentTarget.value) notes[key3] = currentTarget.value;
    else delete notes[key3];
    saveGame();
  });
  $("time-export").addEventListener("click", () => {
    $("rift-options").open = false;
    const url = URL.createObjectURL(new Blob([gameRecord()], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "chronogambit-timeline.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  });
  $("time-import").addEventListener("change", async ({ currentTarget }) => {
    const file = currentTarget.files[0];
    if (!file) return;
    currentTarget.value = "";
    const status = $("time-file-status");
    try {
      const restored = file.size < 512e3 && restoreTimeline(JSON.parse(await file.text()));
      if (!restored) throw new Error("Invalid timeline");
      if (moves.length && !window.confirm("\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u0432\u043C\u0435\u0441\u0442\u043E \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u043F\u0430\u0440\u0442\u0438\u0438?")) return;
      clearTimeout(timer);
      stopReplay();
      motion.clear();
      start2(restored.opponent, restored.game.variant, restored);
      status.textContent = "\u041F\u0430\u0440\u0442\u0438\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430.";
    } catch {
      status.textContent = "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0444\u0430\u0439\u043B \u043F\u0430\u0440\u0442\u0438\u0438.";
    }
  });
  $("time-zoom").addEventListener("click", ({ currentTarget }) => {
    const compact = $("time-map").classList.toggle("compact");
    currentTarget.setAttribute("aria-pressed", String(compact));
    render();
  });
  $("time-compare").addEventListener("click", ({ currentTarget }) => {
    comparing = !comparing;
    currentTarget.setAttribute("aria-pressed", String(comparing));
    render(false);
  });
  $("time-replay").addEventListener("click", () => {
    var _a3, _b;
    if (replay) {
      stopReplay();
      return;
    }
    const branch = (_b = (_a3 = inspection == null ? void 0 : inspection.branch) != null ? _a3 : jumpBranch) != null ? _b : game.id;
    const end2 = branchHistory(branch).length - 1;
    let index = 0;
    openPosition(branch, index, false, true);
    $("time-replay").textContent = "\u041F\u0430\u0443\u0437\u0430";
    $("time-replay").setAttribute("aria-pressed", "true");
    replay = setInterval(() => {
      openPosition(branch, ++index, false, true, true);
      if (index >= end2) stopReplay();
    }, Number($("time-speed").value));
  });
  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || promotion || event.target.closest("input, select, textarea, [contenteditable]")) return;
    if (event.key === "Escape" && stagedJump) {
      event.preventDefault();
      $("time-duel-cancel").click();
      return;
    }
    if (event.key === "Escape" && !$("time-return").hidden) {
      event.preventDefault();
      $("time-return").click();
    }
    if (!event.target.closest("#time-map, #time-view-controls")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      browseMove(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
  board.addEventListener("keydown", (event) => {
    const delta = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[event.key];
    if (!delta || !event.target.matches(".cell")) return;
    const index = squares.findIndex(({ cell }) => cell === event.target);
    if (index < 0) return;
    event.preventDefault();
    const sign = facing === "b" ? -1 : 1;
    const file = Math.max(0, Math.min(7, index % 8 + delta[0] * sign));
    const rank = Math.max(0, Math.min(7, (index >> 3) + delta[1] * sign));
    const next = squares[rank * 8 + file].cell;
    board.querySelector('[tabindex="0"]').tabIndex = -1;
    next.tabIndex = 0;
    next.focus();
  });
  $("time-return").addEventListener("click", () => {
    stopReplay();
    motion.clear();
    resetView();
    render();
    $("time-mode-name").focus({ preventScroll: true });
  });
  $("time-camera").addEventListener("click", (event) => {
    const flat = stage.classList.toggle("time-top-view");
    event.currentTarget.setAttribute("aria-pressed", String(flat));
    event.currentTarget.textContent = flat ? "\u0412\u0438\u0434 \u0441 \u043D\u0430\u043A\u043B\u043E\u043D\u043E\u043C" : "\u0412\u0438\u0434 \u0441\u0432\u0435\u0440\u0445\u0443";
    if (sceneEnabled) render(false);
  });
  dimension.addEventListener("click", () => {
    if (sceneWanted) {
      showDimension(false, true);
      tellScene();
    } else void openDimension(true);
  });
  board.addEventListener("focusin", (event) => {
    if (!sceneEnabled || !event.target.matches(":focus-visible")) return;
    showDimension(false);
    tellScene("\u0414\u043B\u044F \u0438\u0433\u0440\u044B \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B \u043E\u0442\u043A\u0440\u044B\u0442 \u0432\u0438\u0434 \u0441 \u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u0434\u043E\u0441\u043A\u043E\u0439.");
  });
  $("time-map").addEventListener("animationend", (event) => {
    if (event.animationName === "route-mark") $("time-map").classList.remove("time-route-pulse");
  });
  stage.addEventListener("animationend", (event) => {
    if (event.animationName === "time-new-branch") stage.classList.remove("time-branch-created");
  });
  function selectVariant(id) {
    chosenVariant = id;
    for (const target of ["rift-selected-rule", "rift-practice-rule"]) $(target).textContent = TIMELINE_VARIANTS[id].name;
    $("rift-rule-detail").textContent = TIMELINE_VARIANTS[id].detail;
    try {
      storage == null ? void 0 : storage.setItem(variantKey, id);
    } catch {
    }
    for (const option of $("rift-variants").children) option.dataset.selected = String(option.dataset.variant === id);
  }
  function recentTrialDates() {
    const now = Date.now();
    return Array.from({ length: 7 }, (_, index) => riftDate(now, index));
  }
  function nextTrialDate() {
    return recentTrialDates().find((date) => !trialProgress[date] && riftTrialSummary(date));
  }
  function renderTrialLobby() {
    var _a3;
    const dates = recentTrialDates();
    const [today] = dates;
    const progress = Object.keys(trialProgress).length;
    const archive = $("rift-trial-archive");
    archive.textContent = "";
    for (const date of dates) {
      const entry = riftTrialSummary(date, today);
      if (!entry) continue;
      const status = trialProgress[date] === 3 ? "\u0427\u0438\u0441\u0442\u044B\u0439 \u043C\u0430\u0442" : trialProgress[date] ? "\u0420\u0435\u0448\u0435\u043D\u043E" : TIMELINE_VARIANTS[entry.variant].name;
      if (date === today) $("rift-trial-today-copy").textContent = "\u0421\u0435\u0433\u043E\u0434\u043D\u044F \xB7 ".concat(entry.name, " \xB7 ").concat(status);
      const link = document.createElement("a");
      link.className = "rift-trial-entry";
      link.href = "?trial=".concat(date);
      link.dataset.date = date;
      link.dataset.solved = String(!!trialProgress[date]);
      const title = document.createElement("strong");
      const detail = document.createElement("span");
      title.textContent = entry.name;
      detail.textContent = "".concat(dayLabel.format(new Date(date)), " \xB7 ").concat(status);
      link.append(title, detail);
      archive.append(link);
    }
    $("rift-trial-total").textContent = "\u0420\u0435\u0448\u0435\u043D\u043E \xB7 ".concat(progress);
    const themes = $("rift-themes");
    themes.textContent = "";
    for (const theme of riftThemes) {
      const needed = (_a3 = theme.seals) != null ? _a3 : theme.target;
      const earned = theme.seals ? seasonCount(storage) : progress;
      const control = button(needed > earned ? "".concat(theme.name, " \xB7 ").concat(earned, "/").concat(needed).concat(theme.seals ? " \u043F\u0435\u0447." : "") : theme.name, "outline", () => {
        frame.dataset.theme = theme.id;
        try {
          storage.setItem(themeKey, theme.id);
        } catch {
        }
        updateThemeButtons();
      });
      control.dataset.theme = theme.id;
      control.disabled = needed > earned;
      themes.append(control);
    }
    updateThemeButtons();
  }
  function updateThemeButtons() {
    for (const control of $("rift-themes").children) {
      control.setAttribute("aria-pressed", String(control.dataset.theme === frame.dataset.theme));
    }
  }
  var _a;
  for (const [id, { name, detail }] of Object.entries(TIMELINE_VARIANTS)) {
    const option = document.createElement("label");
    option.className = "rift-option";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "rift-variant";
    radio.value = id;
    radio.checked = chosenVariant === id;
    radio.addEventListener("change", () => selectVariant(id));
    const title = document.createElement("strong");
    const description = document.createElement("span");
    description.className = "rift-option-detail";
    title.textContent = name;
    description.textContent = (_a = {
      duel: "\u041E\u0434\u0438\u043D \u043F\u0440\u044B\u0436\u043E\u043A \u0438 \u0448\u0430\u043D\u0441 \u043E\u0442\u0432\u0435\u0442\u0438\u0442\u044C \u0438\u0437 \u043F\u0440\u0435\u0436\u043D\u0435\u0439 \u0432\u0435\u0442\u043A\u0438.",
      classic: "\u041E\u0434\u0438\u043D \u043F\u0440\u044B\u0436\u043E\u043A. \u0412\u0435\u0440\u043D\u0438\u0441\u044C \u043D\u0430 1\u20132 \u0445\u043E\u0434\u0430.",
      cascade: "\u0414\u0432\u0430 \u043F\u0440\u044B\u0436\u043A\u0430. \u0412\u0435\u0440\u043D\u0438\u0441\u044C \u043D\u0430 1\u20133 \u0445\u043E\u0434\u0430.",
      echo: "\u041E\u0442\u043C\u0435\u043D\u0451\u043D\u043D\u044B\u0439 \u0445\u043E\u0434 \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0437\u0430\u043A\u0440\u044B\u0442\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443.",
      paradox: "\u0414\u0432\u0430 \u043F\u0440\u044B\u0436\u043A\u0430. \u041C\u043E\u0436\u043D\u043E \u043E\u0436\u0438\u0432\u0438\u0442\u044C \u0432\u0435\u0442\u043A\u0443 \u0430\u0440\u0445\u0438\u0432\u0430."
    }[id]) != null ? _a : detail;
    const copy = document.createElement("span");
    copy.append(title, description);
    option.dataset.variant = id;
    option.append(radio, copy);
    $("rift-variants").append(option);
  }
  var requestedVariant = new URLSearchParams(location.search).get("variant");
  if (requestedVariant && Object.hasOwn(TIMELINE_VARIANTS, requestedVariant)) {
    chosenVariant = requestedVariant;
    $("rift-variants").querySelector('[value="'.concat(chosenVariant, '"]')).checked = true;
  }
  selectVariant(chosenVariant);
  for (const control of document.querySelectorAll("[data-rift-practice]")) {
    control.addEventListener("click", () => {
      if (!pending) start2(control.dataset.riftPractice);
    });
  }
  $("rift-practice-resume").addEventListener("click", () => {
    if (pending || !practiceRecord) return;
    const restored = restoreTimeline(JSON.parse(practiceRecord));
    if (restored) start2(restored.opponent, restored.game.variant, restored);
  });
  $("rift-create").addEventListener("click", () => network.enter(chosenVariant));
  $("rift-join").addEventListener("submit", (event) => {
    event.preventDefault();
    const invite = gameInvitation($("rift-code").value, "rift");
    if ((invite == null ? void 0 : invite.mode) === "arena") location.assign(invitationPath(invite));
    else if (invite) network.enter(chosenVariant, invite.code);
    else {
      $("rift-lobby-status").textContent = "\u0412\u0441\u0442\u0430\u0432\u044C \u0441\u0441\u044B\u043B\u043A\u0443-\u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u0438\u043B\u0438 \u043A\u043E\u0434 \u0438\u0437 \u0432\u043E\u0441\u044C\u043C\u0438 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432.";
      $("rift-code").focus();
    }
  });
  $("rift-resume").addEventListener("click", () => network.enter(chosenVariant, recentRift()));
  $("rift-lobby-back").addEventListener("click", showLobby);
  $("rift-resign").addEventListener("click", () => {
    if (confirm("\u0421\u0434\u0430\u0442\u044C\u0441\u044F \u0432 \u044D\u0442\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438?")) network.action("resign");
  });
  $("rift-rematch").addEventListener("click", () => network.action("rematch"));
  $("rift-share-room").addEventListener("click", async () => {
    const url = $("rift-link").value;
    if (clientPlatform === "android" && nativeAction("share", url)) return;
    try {
      await navigator.share({ title: "\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0432 \xAB\u0420\u0430\u0437\u043B\u043E\u043C\u0435\xBB", url });
    } catch (error) {
      if (error.name !== "AbortError") $("rift-copy").click();
    }
  });
  $("rift-copy").addEventListener("click", async () => {
    const link = $("rift-link");
    try {
      await navigator.clipboard.writeText(link.value);
      $("rift-room-status").textContent = "\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E.";
    } catch {
      link.hidden = false;
      link.focus();
      link.select();
    }
  });
  window.addEventListener("online", network.refresh);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) network.refresh();
  });
  var landing = new URLSearchParams(location.search);
  var _a2;
  var inviteCode = normalizeRoomCode((_a2 = landing.get("rift")) != null ? _a2 : "");
  var puzzleDate = landing.get("trial");
  var demo3D = landing.get("demo") === "3d";
  frame.dataset.theme = "ice";
  try {
    const remembered = riftThemes.find((theme) => theme.id === storage.getItem(themeKey));
    if (remembered && (remembered.seals ? seasonCount(storage) >= remembered.seals : Object.keys(trialProgress).length >= remembered.target)) frame.dataset.theme = remembered.id;
    const profile = JSON.parse(storage.getItem("chrono-fame-v1"));
    if (readFameWardrobe(profile == null ? void 0 : profile.wardrobe, profile == null ? void 0 : profile.effect).rift === "rift-dawn") frame.dataset.theme = "dawn";
  } catch {
  }
  $("startup").hidden = true;
  setupClientPlatform(() => !pending, () => {
    if ($("time-game").hidden) return "menu";
    if (!room) return "training";
    return room.result || present(game).result ? "menu" : room.ready ? "rift" : "waiting";
  });
  showLobby();
  if (location.hash.startsWith("#fork=")) {
    const replay2 = decodeForkReplay(location.hash.slice(6));
    if (replay2) {
      if (referral) leagueEvent("open", { link: referral });
      start2("local", replay2.game.variant, replay2, { readOnly: true });
      openPosition(replay2.branch, replay2.index, false, true);
    } else $("rift-lobby-status").textContent = "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u043E\u0432\u0442\u043E\u0440 \u043F\u043E \u0441\u0441\u044B\u043B\u043A\u0435.";
  }
  if (!sharedReplay && !inviteCode && !puzzleDate && demo3D) {
    startLesson();
    history.replaceState(null, "", "?demo=3d");
    void openDimension();
  }
  if (puzzleDate && !inviteCode && !startTrial(puzzleDate)) {
    $("rift-lobby-status").textContent = "\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u0437\u0430 \u044D\u0442\u0443 \u0434\u0430\u0442\u0443 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E.";
  }
  if (!inviteCode && !puzzleDate && landing.get("resume") === "practice") {
    if (practiceRecord) $("rift-practice-resume").click();
    else $("rift-lobby-status").textContent = "\u041D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438.";
  }
  if (offlineShell) {
    $("rift-online").hidden = true;
    $("rift-online-shortcut").hidden = true;
  } else {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {
    });
    if (inviteCode) {
      $("rift-code").value = inviteCode;
      history.replaceState(null, "", "?rift=".concat(encodeURIComponent(inviteCode)));
      if (rememberedRift(inviteCode)) network.enter(chosenVariant, inviteCode);
      else {
        $("rift-lobby-status").textContent = "\u0422\u0435\u0431\u044F \u043F\u0440\u0438\u0433\u043B\u0430\u0441\u0438\u043B\u0438 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0443. \u041D\u0430\u0436\u043C\u0438 \xAB\u0412\u043E\u0439\u0442\u0438\xBB.";
        if (clientPlatform === "browser" && /Android|Windows/.test(navigator.userAgent)) {
          const app = $("rift-open-app");
          const appLink = new URL("chronogambit://invite");
          appLink.searchParams.set("rift", inviteCode);
          app.href = appLink.href;
          app.hidden = false;
        }
      }
    }
  }
})();
