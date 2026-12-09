(() => {
  // src/fame.js
  var TROPHIES_PER_WIN = 10;
  var FAME_AVATARS = {
    knight: "\u265E",
    crown: "\u265B",
    tower: "\u265C",
    moon: "\u263E",
    comet: "\u2726",
    lotus: "\u274B"
  };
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
  function fameMilestones(trophies, gain = 0) {
    var _a7;
    const unlocked = FAME_REWARDS.filter((reward) => reward.trophies <= trophies && reward.trophies > trophies - gain);
    const target = (_a7 = FAME_REWARDS.find((reward) => reward.trophies > trophies)) == null ? void 0 : _a7.trophies;
    return { unlocked, next: target ? FAME_REWARDS.filter((reward) => reward.trophies === target) : [], remaining: target ? target - trophies : 0 };
  }
  var fameById = new Map(FAME_REWARDS.map((reward) => [reward.id, reward]));
  var blankWardrobe = { move: "none", selection: "none", board: "none", badge: "none" };
  function normalizeWardrobe(value2) {
    var _a7;
    if (!value2 || typeof value2 !== "object" || Array.isArray(value2)) return null;
    const wardrobe = { ...blankWardrobe };
    for (const [slot, reward] of Object.entries(value2)) {
      if (!Object.prototype.hasOwnProperty.call(FAME_SLOTS, slot) || reward !== "none" && ((_a7 = fameById.get(reward)) == null ? void 0 : _a7.slot) !== slot) return null;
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
  function normalizeFameProfile(input) {
    var _a7;
    if (typeof (input == null ? void 0 : input.name) !== "string" || input.name.length > 100 || typeof input.avatar !== "string") return null;
    const name = input.name.normalize("NFKC").trim().replace(/ +/g, " ");
    if (!/^[\p{L}\p{N}][\p{L}\p{N}_ -]{1,19}$/u.test(name) || !Object.prototype.hasOwnProperty.call(FAME_AVATARS, input.avatar)) return null;
    if (Object.prototype.hasOwnProperty.call(input, "wardrobe")) {
      const wardrobe = normalizeWardrobe(input.wardrobe);
      if (!wardrobe) return null;
      const effect = (_a7 = Object.values(wardrobe).find((reward) => reward !== "none")) != null ? _a7 : "none";
      return { name, avatar: input.avatar, effect, wardrobe };
    }
    if (input.effect !== "none" && !fameById.has(input.effect)) return null;
    return { name, avatar: input.avatar, effect: input.effect };
  }
  function canEquipFame(effect, trophies) {
    var _a7, _b;
    return effect === "none" || trophies >= ((_b = (_a7 = fameById.get(effect)) == null ? void 0 : _a7.trophies) != null ? _b : Infinity);
  }
  function standEvolution(trophies = 0) {
    const count = Number.isFinite(trophies) ? trophies : 0;
    if (count >= 300) return { act: "REQUIEM", rank: "S", level: 4, next: null };
    if (count >= 150) return { act: "ACT 3", rank: "A", level: 3, next: 300 };
    if (count >= 50) return { act: "ACT 2", rank: "B", level: 2, next: 150 };
    return { act: "ACT 1", rank: "C", level: 1, next: 50 };
  }

  // public/profile-transfer.js
  var keys = [
    "chrono-rating-v1",
    "chrono-fame-v1",
    "chrono-player-progress-v1",
    "chrono-practice-saved-v1",
    "chrono-lessons-v1",
    "chrono-feats-v1",
    "chrono-board-v1",
    "chrono-expedition-v1",
    "chrono-timeline-v1",
    "chrono-weekly-tactics-v1",
    "chrono-rift-trials-v1",
    "chrono-league-season-1",
    "chrono-sound-v1",
    "chrono-sound-mix-v1",
    "chrono-bot-results-v1"
  ];
  function exportProfile(storage) {
    const values = {};
    for (const key3 of keys) {
      const value2 = storage.getItem(key3);
      if (value2 !== null) values[key3] = value2;
    }
    return JSON.stringify({ format: "chronogambit-profile", version: 1, values });
  }
  function importProfile(storage, code) {
    if (typeof code !== "string" || code.length > 2e6) throw Error("\u041A\u043E\u0434 \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u043E\u0439.");
    const data = JSON.parse(code);
    if ((data == null ? void 0 : data.format) !== "chronogambit-profile" || data.version !== 1 || !data.values || Array.isArray(data.values)) throw Error("\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0444\u043E\u0440\u043C\u0430\u0442 \u043F\u0440\u043E\u0444\u0438\u043B\u044F.");
    const entries = Object.entries(data.values);
    if (!entries.length || entries.some(([key3, value2]) => !keys.includes(key3) || typeof value2 !== "string")) throw Error("\u041A\u043E\u0434 \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435.");
    const identity = data.values["chrono-rating-v1"];
    if (identity && !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(identity)) throw Error("\u041F\u043E\u0432\u0440\u0435\u0436\u0434\u0451\u043D \u043A\u043B\u044E\u0447 \u043F\u0440\u043E\u0444\u0438\u043B\u044F.");
    for (const [key3, value2] of entries) if (!["chrono-rating-v1", "chrono-sound-v1"].includes(key3)) JSON.parse(value2);
    const old = entries.map(([key3]) => [key3, storage.getItem(key3)]);
    try {
      for (const [key3, value2] of entries) storage.setItem(key3, value2);
    } catch (error) {
      for (const [key3, value2] of old) {
        if (value2 === null) storage.removeItem(key3);
        else storage.setItem(key3, value2);
      }
      throw error;
    }
  }
  function setupProfileTransfer() {
    const field = document.querySelector("#profile-code");
    if (!field) return;
    const status = document.querySelector("#profile-transfer-status");
    document.querySelector("#profile-export").onclick = () => {
      try {
        field.value = exportProfile(localStorage);
        field.select();
        status.textContent = "\u041A\u043E\u0434 \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043B\u0435\u043D. \u0425\u0440\u0430\u043D\u0438 \u0435\u0433\u043E \u043B\u0438\u0447\u043D\u043E \u2014 \u043E\u043D \u0434\u0430\u0451\u0442 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0442\u0432\u043E\u0435\u043C\u0443 \u043F\u0440\u043E\u0444\u0438\u043B\u044E.";
      } catch {
        status.textContent = "\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u0437\u0430\u043F\u0440\u0435\u0442\u0438\u043B \u0447\u0442\u0435\u043D\u0438\u0435 \u0434\u0430\u043D\u043D\u044B\u0445.";
      }
    };
    document.querySelector("#profile-import").onclick = () => {
      try {
        importProfile(localStorage, field.value);
        location.reload();
      } catch (error) {
        status.textContent = "\u041F\u0435\u0440\u0435\u043D\u043E\u0441 \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D. " + error.message;
      }
    };
  }

  // public/league-season.js
  var start = "2026-12-05";
  var end = "2027-01-03";
  var key = "chrono-league-season-1";
  function seasonStamp(storage, task, day = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)) {
    if (day < start || day > end) return false;
    try {
      const earned = JSON.parse(storage.getItem(key)) || {};
      if (earned[task]) return false;
      earned[task] = day;
      storage.setItem(key, JSON.stringify(earned));
      return true;
    } catch {
      return false;
    }
  }
  function seasonCount(storage) {
    try {
      return Object.keys(JSON.parse(storage.getItem(key)) || {}).length;
    } catch {
      return 0;
    }
  }
  function seasonStatus(storage) {
    const count = seasonCount(storage);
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
        var _a7, _b, _c;
        if (response.status === 204) return null;
        if (response.status === 429) throw edgeError(response, "rate_limited");
        if (((_a7 = response.headers) == null ? void 0 : _a7.get("cf-mitigated")) === "challenge") throw edgeError(response, "hosting_blocked");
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
      var _a7;
      if (active || stopped) return;
      const ticket = { controller: typeof AbortController === "function" ? new AbortController() : null };
      active = ticket;
      try {
        let view;
        try {
          view = await pull((_a7 = ticket.controller) == null ? void 0 : _a7.signal);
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
      var _a7;
      clearTimeout(timer);
      const previous = active;
      active = null;
      (_a7 = previous == null ? void 0 : previous.controller) == null ? void 0 : _a7.abort();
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
        var _a7, _b, _c;
        const key3 = await ((_b = (_a7 = navigator.locks) == null ? void 0 : _a7.request(presenceStorage, getKey).catch(getKey)) != null ? _b : getKey());
        let profileKey2;
        try {
          profileKey2 = localStorage.getItem("chrono-rating-v1");
        } catch {
        }
        return roomRequest("/api/presence", { body: { key: key3, profileKey: profileKey2, activity: (_c = getActivity == null ? void 0 : getActivity()) != null ? _c : "menu" }, signal, timeout: 4e3 });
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
      var _a7;
      if (event.data === "chronogambit-native" && ((_a7 = event.ports) == null ? void 0 : _a7[0])) {
        androidPort == null ? void 0 : androidPort.close();
        androidPort = event.ports[0];
      }
    });
  }
  function nativeAction(action, value2 = "") {
    var _a7;
    const message = value2 ? "".concat(action, "\n").concat(value2) : action;
    if (clientPlatform === "android" && androidPort) {
      androidPort.postMessage(message);
      return true;
    }
    if (clientPlatform === "windows" && ((_a7 = window.chrome) == null ? void 0 : _a7.webview) && action !== "haptic") {
      window.chrome.webview.postMessage(message);
      return true;
    }
    return false;
  }
  function inviteLink(origin, code, team) {
    origin = document.querySelector('meta[name="chrono-public-origin"]')?.content || origin;
    const link = new URL("/join", origin);
    link.searchParams.set("room", code);
    if (team) link.searchParams.set("team", team);
    return link;
  }
  function refreshGame() {
    if (bundledOffline) return nativeAction("retry");
    const url = new URL(location.href);
    url.searchParams.set("fresh", "1");
    location.replace(url.href);
    return true;
  }
  function setupClientPlatform(canRefresh = () => true, getActivity) {
    var _a7;
    const region = document.getElementById("client-status");
    if (!region) return;
    document.documentElement.dataset.client = clientPlatform;
    const label = region.querySelector("span");
    const action = region.querySelector("button");
    const version = (_a7 = document.querySelector('meta[name="chrono-build"]')) == null ? void 0 : _a7.content;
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
      var _a8;
      renderStatus();
      if (!version || bundledOffline || !navigator.onLine || document.hidden || request || Date.now() - lastCheck < 12e3) return;
      lastCheck = Date.now();
      request = typeof AbortController === "function" ? new AbortController() : {};
      const timer = setTimeout(() => {
        var _a9;
        return (_a9 = request == null ? void 0 : request.abort) == null ? void 0 : _a9.call(request);
      }, 4e3);
      try {
        const response = await fetch("/api/client-version", { signal: request.signal, cache: "no-store" });
        const info2 = response.ok && await response.json();
        if (/^[a-f0-9]{12}$/.test((_a8 = info2 == null ? void 0 : info2.build) != null ? _a8 : "")) latest = info2.build;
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

  // public/mobile-input.js
  function isBoardDrag(dx, dy) {
    return Math.hypot(dx, dy) >= 10;
  }
  function bindBoardPointer(surface, { accepts, moved: moved2, released, cleared }) {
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
      moved2(event, gesture.data);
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
  function vibrateCue(pattern) {
    if (typeof navigator.vibrate !== "function" || document.hidden) return;
    try {
      navigator.vibrate(pattern);
    } catch {
    }
  }

  // public/lab-progress.js
  var storageKey = "chrono-lab-v1";
  var experimentById = (id) => Number.isInteger(id) ? EXPERIMENTS[id - 1] : void 0;
  var playlistExperiments = (value2) => Array.isArray(value2) ? [...new Set(value2)].filter((id) => experimentById(id)).slice(0, 24) : [];
  function readLabProgress(storage) {
    var _a7, _b;
    try {
      const saved = JSON.parse(storage.getItem(storageKey) || "{}");
      const ids = (list) => new Set(Array.isArray(list) ? list.filter((id) => experimentById(id)) : []);
      const progress = { wins: ids(saved.wins), favorites: ids(saved.favorites), last: (_b = (_a7 = experimentById(saved.last)) == null ? void 0 : _a7.id) != null ? _b : 1 };
      if (saved.levels) progress.levels = Object.fromEntries(["easy", "normal", "hard"].map((level) => [level, ids(saved.levels[level])]));
      return progress;
    } catch {
      return { wins: /* @__PURE__ */ new Set(), favorites: /* @__PURE__ */ new Set(), last: 1 };
    }
  }
  function saveLabProgress(storage, { wins, favorites, last, levels }) {
    try {
      storage.setItem(storageKey, JSON.stringify({
        wins: [...wins],
        favorites: [...favorites],
        last,
        levels: levels && Object.fromEntries(Object.entries(levels).map(([level, ids]) => [level, [...ids]]))
      }));
    } catch {
    }
  }
  function dailyExperiment(now = Date.now()) {
    const day = Math.floor(now / 864e5);
    return EXPERIMENTS[(day * 137 + 19) % EXPERIMENTS.length];
  }
  var normalize = (text) => text.toLowerCase().replace(/ё/g, "\u0435");
  var searchable = EXPERIMENTS.map(({ name, config }) => {
    const { mode, arena, source, rule } = config;
    const entries = [
      MODES[mode],
      ARENAS[arena],
      POWER_SETS[source],
      VARIANTS[rule],
      ...POWER_SETS[source].powers.map((id) => STANDS[id])
    ];
    return normalize([name, ...entries.flatMap(({ name: name2, copy }) => [name2, copy])].join(" "));
  });
  function searchExperiments(query) {
    const words = normalize(query).trim().split(/\s+/).filter(Boolean);
    return words.length ? EXPERIMENTS.filter((_, index) => words.every((word) => searchable[index].includes(word))) : [];
  }
  function filterExperiments({ query = "", progress = "all", exclude = "", wins, favorites }) {
    const candidates = query.trim() ? searchExperiments(query) : EXPERIMENTS;
    return candidates.filter(({ id, config }) => config.mode !== exclude && (progress !== "won" || wins.has(id)) && (progress !== "unplayed" || !wins.has(id)) && (progress !== "favorites" || favorites.has(id)));
  }
  function experimentForDate(date, latest = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < "2026-12-02" || date > latest) return void 0;
    const time = Date.parse("".concat(date, "T00:00:00Z"));
    if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== date) return void 0;
    return dailyExperiment(time);
  }

  // src/room-format.js
  var ROOM_REACTIONS = {
    nice: "\u0425\u043E\u0440\u043E\u0448\u0438\u0439 \u0445\u043E\u0434!",
    oops: "\u0412\u043E\u0442 \u044D\u0442\u043E \u043F\u043E\u0432\u043E\u0440\u043E\u0442!",
    thanks: "\u0421\u043F\u0430\u0441\u0438\u0431\u043E \u0437\u0430 \u0438\u0433\u0440\u0443!",
    rematch: "\u0421\u044B\u0433\u0440\u0430\u0435\u043C \u0435\u0449\u0451?"
  };
  function normalizeRoomFormat(input) {
    if (input === void 0) return { minutes: 0, increment: 0, wins: 1 };
    if (!input || typeof input !== "object" || Array.isArray(input)) return null;
    const { minutes, increment, wins } = input;
    if (!Number.isInteger(minutes) || minutes < 0 || minutes > 60 || !Number.isInteger(increment) || increment < 0 || increment > 60 || !minutes && increment || ![1, 2, 3].includes(wins)) return null;
    return { minutes, increment, wins };
  }

  // src/room-teams.js
  var TEAM_SIDES = ["w", "b"];
  var MAX_TEAM_SIZE = 4;

  // public/practice-record.js
  var practiceMoveLimit = 2e3;
  var square = (value2) => Number.isInteger(value2) && value2 >= 0 && value2 <= 63;
  function seeded(seed) {
    let state = seed >>> 0;
    return () => {
      state = Math.imul(state, 1664525) + 1013904223 >>> 0;
      return state / 4294967296;
    };
  }
  function createPractice(config, previous, settings, side, experiment, seed = Math.floor(Math.random() * 4294967296)) {
    var _a7, _b, _c;
    const prior = {
      mode: previous == null ? void 0 : previous.mode,
      rule: { id: (_a7 = previous == null ? void 0 : previous.rule) == null ? void 0 : _a7.id },
      position: { arena: { id: (_c = (_b = previous == null ? void 0 : previous.position) == null ? void 0 : _b.arena) == null ? void 0 : _c.id } }
    };
    return {
      version: 1,
      id: "".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 10)),
      seed,
      config,
      prior,
      settings,
      side,
      techniqueRules: config?.source === "standsEra" ? 10 : 2,
      experiment,
      moves: [],
      notes: {},
      marks: {}
    };
  }
  function practiceStart(record) {
    return newConfiguredMatch(record.config, record.prior, seeded(record.seed), record.techniqueRules);
  }
  function practicePlay(record, match, action) {
    return play(match, action, seeded(record.seed ^ Math.imul(match.rev + 1, 2654435769)));
  }
  function restorePractice(raw) {
    var _a7, _b, _c, _d, _e;
    if (!raw || raw.version !== 1 || typeof raw.id !== "string" || !/^\d{1,15}-[a-z0-9]{0,8}$/.test(raw.id) || !Number.isInteger(raw.seed) || raw.seed < 0 || raw.seed > 4294967295 || !["w", "b"].includes(raw.side) || !Object.prototype.hasOwnProperty.call(BOT_LEVELS, (_a7 = raw.settings) == null ? void 0 : _a7.level) || !["w", "b", "random"].includes((_b = raw.settings) == null ? void 0 : _b.color) || !["quick", "calm"].includes((_c = raw.settings) == null ? void 0 : _c.pace) || !Array.isArray(raw.moves) || raw.moves.length > practiceMoveLimit) return null;
    const config = normalizeConfig(raw.config);
    if (!config) return null;
    const record = createPractice(config, raw.prior, {
      level: raw.settings.level,
      color: raw.settings.color,
      pace: raw.settings.pace,
      style: Object.prototype.hasOwnProperty.call(BOT_STYLES, raw.settings.style) ? raw.settings.style : "balanced"
    }, raw.side, Number.isInteger(raw.experiment) ? raw.experiment : void 0, raw.seed);
    record.id = raw.id;
    record.techniqueRules = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].includes(raw.techniqueRules) ? raw.techniqueRules : 0;
    record.analysis = raw.analysis === true;
    record.title = typeof raw.title === "string" ? raw.title.trim().slice(0, 60) : "";
    const frames = [practiceStart(record)];
    for (const action of raw.moves) {
      if (!action || typeof action !== "object" || !square(action.to) || !(action.recruit ? ["N", "B", "R", "Q"].includes(action.recruit) : square(action.from))) return null;
      const { from, to, recruit, promotion } = action;
      const next = { from, to, recruit, promotion, activate: action.activate === true, ...(action.taunt===true?{taunt:true}:{}), ...(action.diamondStone===true?{diamondStone:true}:{}), ...(action.intent && square(action.intent.from) && square(action.intent.to) ? {intent:{from:action.intent.from,to:action.intent.to,promotion:action.intent.promotion}} : {}) };
      const position = practicePlay(record, frames[frames.length - 1], next);
      if (!position) return null;
      record.moves.push(next);
      frames.push(position);
    }
    for (const [index, note] of Object.entries((_d = raw.notes) != null ? _d : {})) {
      if (/^\d+$/.test(index) && Number(index) < frames.length && typeof note === "string") record.notes[index] = note.slice(0, 240);
    }
    for (const [index, marks] of Object.entries((_e = raw.marks) != null ? _e : {})) {
      if (!/^\d+$/.test(index) || Number(index) >= frames.length || !Array.isArray(marks)) continue;
      record.marks[index] = marks.filter((mark) => square(mark == null ? void 0 : mark.from) && square(mark == null ? void 0 : mark.to)).slice(0, 24).map(({ from, to }) => ({ from, to }));
    }
    return { record, frames };
  }

  // public/practice-review.js
  var symbols = {
    w: { K: "\u2654", Q: "\u2655", R: "\u2656", B: "\u2657", N: "\u2658", P: "\u2659" },
    b: { K: "\u265A", Q: "\u265B", R: "\u265C", B: "\u265D", N: "\u265E", P: "\u265F" }
  };
  var kinds = { K: "\u041A\u043E\u0440\u043E\u043B\u044C", Q: "\u0424\u0435\u0440\u0437\u044C", R: "\u041B\u0430\u0434\u044C\u044F", B: "\u0421\u043B\u043E\u043D", N: "\u041A\u043E\u043D\u044C", P: "\u041F\u0435\u0448\u043A\u0430" };
  function element(tag, text = "", className = "") {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  }
  function control(text, click) {
    const button = element("button", text, "outline");
    button.type = "button";
    button.addEventListener("click", click);
    return button;
  }
  function spell(entry) {
    var _a7, _b;
    if (!entry) return "\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0437\u0438\u0446\u0438\u044F";
    const from = entry.recruit ? "\u041F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435: ".concat(kinds[entry.recruit]) : squareName(entry.from);
    const event = (_b = STANDS[(_a7 = entry.power) != null ? _a7 : entry.awaken]) == null ? void 0 : _b.name;
    return "".concat(entry.number, ". ").concat(from, " \u2192 ").concat(squareName(entry.to)).concat(event ? " \xB7 ".concat(event) : "");
  }
  function createPracticeReview(record, frames, { persist, resume }) {
    var _a7;
    const panel = element("div", "", "setup-form replay-view");
    const board2 = element("div", "", "replay-board");
    board2.setAttribute("role", "group");
    board2.setAttribute("aria-label", "\u0414\u043E\u0441\u043A\u0430 \u0440\u0430\u0437\u0431\u043E\u0440\u0430");
    const arrows = element("div", "", "review-arrows");
    arrows.setAttribute("aria-hidden", "true");
    const descriptor = element("p");
    descriptor.setAttribute("role", "status");
    const title = element("input");
    title.setAttribute("aria-label", "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u0430");
    title.placeholder = "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u0430";
    title.maxLength = 60;
    title.value = (_a7 = record.title) != null ? _a7 : "";
    title.addEventListener("input", () => {
      record.title = title.value;
      persist();
    });
    const actions = element("div", "", "lab-actions");
    const slider = element("input");
    slider.type = "range";
    slider.min = "0";
    slider.max = String(frames.length - 1);
    slider.setAttribute("aria-label", "\u041D\u043E\u043C\u0435\u0440 \u0445\u043E\u0434\u0430");
    const note = element("textarea");
    note.maxLength = 240;
    note.rows = 2;
    note.placeholder = "\u0417\u0430\u043C\u0435\u0442\u043A\u0430 \u043A \u043F\u043E\u0437\u0438\u0446\u0438\u0438";
    note.setAttribute("aria-label", "\u0417\u0430\u043C\u0435\u0442\u043A\u0430 \u043A \u043F\u043E\u0437\u0438\u0446\u0438\u0438");
    const copy = element("input");
    copy.readOnly = true;
    copy.hidden = true;
    copy.setAttribute("aria-label", "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043F\u043E\u0432\u0442\u043E\u0440");
    const help = element("p");
    help.setAttribute("role", "status");
    let index = frames.length - 1, marking = false, start2 = null, threats = false, flipped2 = false;
    const previous = control("\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439", () => view(index - 1));
    const next = control("\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439", () => view(index + 1));
    const branch = control("\u0418\u0433\u0440\u0430\u0442\u044C \u0441 \u044D\u0442\u043E\u0439 \u043F\u043E\u0437\u0438\u0446\u0438\u0438", () => resume(index));
    const mark = control("\u0420\u0430\u0437\u043C\u0435\u0442\u043A\u0430", () => {
      marking = !marking;
      start2 = null;
      view(index);
    });
    const threat = control("\u041F\u043E\u0434 \u0443\u0434\u0430\u0440\u043E\u043C", () => {
      threats = !threats;
      view(index);
    });
    const clear = control("\u0421\u0442\u0435\u0440\u0435\u0442\u044C \u043E\u0442\u043C\u0435\u0442\u043A\u0438", () => {
      delete record.marks[index];
      start2 = null;
      persist();
      view(index);
    });
    const cells = [];
    function drawMark({ from, to }) {
      function spot(square2) {
        return flipped2 ? [7 - square2 % 8, square2 >> 3] : [square2 % 8, 7 - (square2 >> 3)];
      }
      const [x, y] = spot(from), [a, b] = spot(to);
      const line = element("span", "", from === to ? "review-circle" : "review-line");
      line.style.left = "".concat((x + 0.5) * 12.5, "%");
      line.style.top = "".concat((y + 0.5) * 12.5, "%");
      if (from !== to) {
        line.style.width = "".concat(Math.hypot(a - x, b - y) * 12.5, "%");
        line.style.transform = "translateY(-50%) rotate(".concat(Math.atan2(b - y, a - x), "rad)");
      }
      return line;
    }
    function view(step) {
      var _a8, _b, _c;
      index = Math.max(0, Math.min(step, frames.length - 1));
      if (index !== step || Number(slider.value) !== index) start2 = null;
      const match = frames[index];
      const { board: pieces } = match.position;
      const entry = match.log[0];
      for (const [offset, cell] of cells.entries()) {
        const file = offset % 8, rank = 7 - (offset >> 3);
        const square2 = flipped2 ? 63 - (rank * 8 + file) : rank * 8 + file;
        const piece = pieces[square2];
        cell.dataset.square = String(square2);
        cell.dataset.dark = String((file + rank) % 2 === 0);
        cell.classList.toggle("last", (entry == null ? void 0 : entry.from) === square2 || (entry == null ? void 0 : entry.to) === square2);
        cell.classList.toggle("review-source", start2 === square2);
        cell.classList.toggle("review-threat", !!piece && threats && attacked(pieces, square2, piece.side === "w" ? "b" : "w", match.position));
        cell.textContent = piece ? symbols[piece.side][piece.kind] : "";
        cell.dataset.side = (_a8 = piece == null ? void 0 : piece.side) != null ? _a8 : "";
        cell.setAttribute("aria-label", "".concat(squareName(square2)).concat(piece ? " \xB7 ".concat(kinds[piece.kind], " ").concat(piece.side === "w" ? "\u0431\u0435\u043B\u044B\u0445" : "\u0447\u0451\u0440\u043D\u044B\u0445") : ""));
      }
      slider.value = String(index);
      descriptor.textContent = "".concat(spell(entry), " \xB7 ").concat(index, "/").concat(frames.length - 1);
      note.value = (_b = record.notes[index]) != null ? _b : "";
      previous.disabled = !index;
      next.disabled = index === frames.length - 1;
      branch.disabled = !!match.result;
      mark.setAttribute("aria-pressed", String(marking));
      threat.setAttribute("aria-pressed", String(threats));
      const marks = (_c = record.marks[index]) != null ? _c : [];
      clear.disabled = !marks.length;
      arrows.textContent = "";
      arrows.append(...marks.map(drawMark));
    }
    for (let i = 0; i < 64; i++) {
      const cell = control("", () => {
        var _a8, _b;
        if (!marking) return;
        const to = Number(cell.dataset.square);
        if (start2 === null) start2 = to;
        else {
          const marks = (_b = (_a8 = record.marks)[index]) != null ? _b : _a8[index] = [];
          if (marks.length < 24) marks.push({ from: start2, to });
          start2 = null;
          persist();
        }
        view(index);
      });
      cell.className = "cell";
      cell.tabIndex = i === 0 ? 0 : -1;
      cells.push(cell);
      board2.append(cell);
    }
    board2.append(arrows);
    board2.addEventListener("keydown", (event) => {
      const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[event.key];
      const index2 = cells.indexOf(event.target);
      if (!delta || index2 < 0) return;
      const next2 = index2 + delta;
      if (next2 < 0 || next2 >= 64 || Math.abs(delta) === 1 && next2 >> 3 !== index2 >> 3) return;
      event.preventDefault();
      cells.find((cell) => cell.tabIndex === 0).tabIndex = -1;
      cells[next2].tabIndex = 0;
      cells[next2].focus();
    });
    slider.addEventListener("input", () => {
      start2 = null;
      view(Number(slider.value));
    });
    note.addEventListener("input", () => {
      record.notes[index] = note.value;
      persist();
    });
    const download = control("\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u043F\u043E\u0432\u0442\u043E\u0440", () => {
      const href = URL.createObjectURL(new Blob([JSON.stringify(record)], { type: "application/json" }));
      const link = element("a");
      link.href = href;
      link.download = "chronogambit-replay.json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(href), 1e3);
    });
    const share = control("\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043F\u043E\u0432\u0442\u043E\u0440", async () => {
      const url = new URL("/play", location.origin);
      url.hash = "review=" + encodeURIComponent(JSON.stringify(record));
      if (url.href.length > 24e3) {
        help.textContent = "\u0414\u043B\u044F \u0434\u043B\u0438\u043D\u043D\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438 \u0441\u043A\u0430\u0447\u0430\u0439 \u0444\u0430\u0439\u043B \u043F\u043E\u0432\u0442\u043E\u0440\u0430.";
        return;
      }
      try {
        await navigator.clipboard.writeText(url.href);
        help.textContent = "\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430.";
      } catch {
        copy.value = url.href;
        copy.hidden = false;
        copy.select();
      }
    });
    actions.append(
      previous,
      next,
      control("\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C", () => {
        flipped2 = !flipped2;
        view(index);
      }),
      mark,
      threat,
      clear,
      branch,
      download,
      share
    );
    panel.append(title, board2, descriptor, slider, actions, note, copy, help);
    view(index);
    return panel;
  }

  // public/profile-progress.js
  function utcWeek(now = Date.now()) {
    const date = new Date(now);
    date.setUTCDate(date.getUTCDate() - (date.getUTCDay() + 6) % 7);
    return date.toISOString().slice(0, 10);
  }
  function profileState(raw, now) {
    const ids = (list) => Array.isArray(list) ? [...new Set(list.filter((item) => typeof item === "string"))] : [];
    const week = utcWeek(now);
    const count = (key3) => (raw == null ? void 0 : raw.week) === week && Number.isSafeInteger(raw[key3]) && raw[key3] > 0 ? raw[key3] : 0;
    return {
      techniques: ids(raw == null ? void 0 : raw.techniques).filter((id) => Object.prototype.hasOwnProperty.call(STANDS, id)),
      featured: ids(raw == null ? void 0 : raw.featured).slice(0, 3),
      week,
      matches: count("matches"),
      wins: count("wins"),
      casts: count("casts"),
      top: (raw == null ? void 0 : raw.top) && typeof raw.top === "object" ? raw.top : null
    };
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
    const [start2, hit, tail, delay, texture] = score;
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
        [beginVoice, start2 * (phrase === "draw" ? 1.8 : 0.86), start2, attack, 0.105, 0],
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
  function fill(template, from, to, other2) {
    return template.replace(/\{(from|to|other)\}/g, (_, key3) => {
      const square2 = { from, to, other: other2 }[key3];
      return Number.isInteger(square2) ? squareName(square2) : "\u0441\u043E\u0441\u0435\u0434\u043D\u044E\u044E \u043A\u043B\u0435\u0442\u043A\u0443";
    });
  }
  function previewAbility(id, from, target, rules) {
    if(id==="diamond"&&rules>=10)return ({restore:"DORARARARA! Вернуть фигуру на её предыдущую свободную клетку.",revive:"DORARARARA! Восстановить последнюю взятую союзную фигуру и вернуть атакующую.",stone:"YO, ANGELO! Взятие превращает клетку в постоянный камень; атакующая фигура остаётся на исходной клетке."})[target.diamondKind]??"Восстановление";
    if(id==="cMoon"&&rules>=9)return target.moonChoice?({left:"Наклон к A",right:"Наклон к H",up:"Наклон к 8",down:"Наклон к 1",invert:"Выворачивание",skip:"Завершить ход"})[target.moonChoice]:"Сделай обычный ход, затем выбери вектор гравитации или выворачивание.";
    if(id==="tuskAct4")return target.spinCharge?"Прыжок коня · затем выбери цель Золотого вращения.":"Chumimi~in! Дистанционное взятие на "+squareName(target.to)+" и воронка.";
    if(id==="crimson"&&rules>=7)return "Подготовительный ход "+squareName(from)+" → "+squareName(target.to)+". EPITAPH исполнит предсказание без урона; затем выбери ответ.";
    if(id==="platinum"&&rules>=6)return "Начни остановку времени этим ходом. Затем выбери второй ход; соперник не увидит их до ответа.";
    if(rules>=5&&id==="killerQueen") return "SHEER HEART ATTACK: помести видимый игровой маркер на "+squareName(target.to)+". Расходует ход, но не снимает стенд.";
    var _a7, _b;
    if (rules >= 2) {
      const changes = {
        gravity: "\u0417\u0430\u043F\u0440\u0435\u0442\u0438\u0448\u044C \u0442\u0435\u0445\u043D\u0438\u043A\u0438 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0445 \u0432\u0440\u0430\u0433\u043E\u0432 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442. \u0418\u0445 \u043E\u0431\u044B\u0447\u043D\u044B\u0435 \u0445\u043E\u0434\u044B \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.",
        anchor: "\u041F\u043E\u043B\u0443\u0447\u0438\u0448\u044C \u0449\u0438\u0442 \u043D\u0430 \u0434\u0432\u0430 \u043E\u0442\u0432\u0435\u0442\u0430, \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C \u0431\u0443\u0434\u0435\u0442 \u0441\u043A\u043E\u0432\u0430\u043D \u0432 \u0441\u0432\u043E\u0439 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u0445\u043E\u0434.",
        latch: "\u0423\u0434\u0435\u0440\u0436\u0438\u0448\u044C \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 {to} \u0438 \u0443\u043D\u0438\u0447\u0442\u043E\u0436\u0438\u0448\u044C \u0435\u0451 \u0437\u0430\u0440\u044F\u0434.",
        sentry: "\u041D\u0430 {to} \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0441\u0442\u0435\u043D\u0430 \u043D\u0430 \u0434\u0432\u0430 \u043E\u0442\u0432\u0435\u0442\u0430."
      };
      if (changes[id]) return fill(changes[id], from, target.to, (_a7 = target.pullTo) != null ? _a7 : target.wallTo);
    }
    return fill(abilityFeedback[id][3], from, target.to, (_b = target.pullTo) != null ? _b : target.wallTo);
  }
  function kiraEventText(e) {return ({mine:"Killer Queen уже коснулся этой клетки",rewind:"BITES THE DUST · Откат двух полуходов",fate:"BITES THE DUST · Судьба настигла фигуру",fateEscaped:"BITES THE DUST · Фигура защищена или отсутствует",sheerLaunch:"SHEER HEART ATTACK · Запуск",sheerMove:"SHEER HEART ATTACK · Преследование",sheerHit:"SHEER HEART ATTACK · Цель снята"})[e.kind]+(Number.isInteger(e.square)?" · "+squareName(e.square):"");}
  function abilityResult(move) {
    if(move?.diamondRage)return ({taunt:"CRAZY DIAMOND · Вызов принят",bonus:"ЧТО ТЫ СКАЗАЛ ПРО МОЮ ПРИЧЁСКУ?!",cooldown:"CRAZY DIAMOND · Остывает",skip:"CRAZY DIAMOND · Пропуск хода",defend:"CRAZY DIAMOND · Защита короля",blocked:"CRAZY DIAMOND · Ярость погашена"})[move.diamondRage];
    if(move?.diamondEvent)return ({restore:"DORARARARA! · Восстановление позиции",revive:"DORARARARA! · Союзная фигура восстановлена",stone:"YO, ANGELO! · Каменная клетка"})[move.diamondEvent];
    if(move?.moonEvent&&move.moonEvent!=="skip")return ({left:"C-MOON · Гравитация к A",right:"C-MOON · Гравитация к H",up:"C-MOON · Гравитация к 8",down:"C-MOON · Гравитация к 1",invert:"C-MOON · Выворачивание",repel:"C-MOON · Гравитационное отталкивание"})[move.moonEvent];
    if(move?.spinEvent)return move.spinEvent==="charge"?"Урок №5 · Золотое сечение, выбери цель":"Chumimi~in! Ора-ора-ора! · Воронка на "+squareName(move.to);
    if(move?.spinLosses?.length)return "Бесконечное вращение · сняты фигуры на "+move.spinLosses.map(x=>squareName(x.square)).join(", ");
    if(move?.crimsonEvent)return ({start:"KING CRIMSON! Подготовительный ход",immune:"KING CRIMSON! Угроза прошла сквозь вырезанное время",forced:"Время было вырезано! Намерение исполнено",result:"В этом мире имеет значение только результат!"})[move.crimsonEvent]||"";
    if(move?.platinumEvent) return ({stop:"STAR PLATINUM: THE WORLD! Время остановилось",resume:"Токи ва угокидасу — время снова пошло",reveal:"Реальная позиция раскрыта",miss:"Яре-яре дазе… Фигура уже снята. Ход потерян",retry:"Реальность изменилась. Выбери легальный ход",ora:"ORA ORA ORA! Взятие ферзя или ладьи отражено"})[move.platinumEvent]||"";
    if(move?.kiraEvents?.length) return move.kiraEvents.map(kiraEventText).join(" · ");
    if(move?.heavenEvent) return "MADE IN HEAVEN · "+({reset:"Перезапуск вселенной",dust:"Пешка исчезла: "+squareName(move.heavenDust??0),dustBonus:"Сингулярность · второй ход",bonus:"Ускорение времени · второй ход"}[move.heavenEvent]);
    if(move?.gerEvent) return "GOLD EXPERIENCE REQUIEM · " + (move.gerEvent==="zero" ? "Kore ga... Requiem... da. Ход обнулён, очередь передана." : move.gerEvent==="will" ? "Твоё намерение не достигнет реальности. Выбери другую фигуру." : "Петля Реквиема · союзная пешка на "+squareName(move.gerSpawn));
    var _a7;
    const profile2 = abilityFeedback[move == null ? void 0 : move.power];
    if (!profile2) return "";
    if (move.techniqueRules >= 2 && move.power === "gravity") return "\u0413\u0440\u0430\u0432\u0438\u0442\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0435 \u043A\u043E\u043B\u044C\u0446\u043E \u0437\u0430\u043F\u0440\u0435\u0442\u0438\u043B\u043E \u0441\u043E\u0441\u0435\u0434\u044F\u043C \u0442\u0435\u0445\u043D\u0438\u043A\u0438 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442. \u041E\u0431\u044B\u0447\u043D\u044B\u0435 \u0445\u043E\u0434\u044B \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.";
    if (move.techniqueRules >= 2 && move.power === "latch") return "\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0437\u0430\u0445\u0432\u0430\u0442 \u0443\u0434\u0435\u0440\u0436\u0430\u043B \u0444\u0438\u0433\u0443\u0440\u0443 \u0438 \u0443\u043D\u0438\u0447\u0442\u043E\u0436\u0438\u043B \u0435\u0451 \u0437\u0430\u0440\u044F\u0434.";
    if (move.techniqueRules >= 2 && move.power === "anchor") return "\u042F\u043A\u043E\u0440\u044C \u043F\u0440\u0438\u043A\u0440\u044B\u043B \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u043D\u0430 \u0434\u0432\u0430 \u043E\u0442\u0432\u0435\u0442\u0430. \u0412 \u0441\u0432\u043E\u0439 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0445\u043E\u0434 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C \u0441\u043A\u043E\u0432\u0430\u043D.";
    if (move.techniqueRules >= 2 && move.power === "sentry") return "\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0437\u0430\u0441\u043B\u043E\u043D \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u043B \u043B\u0438\u043D\u0438\u044E \u043D\u0430 \u0434\u0432\u0430 \u043E\u0442\u0432\u0435\u0442\u0430.";
    if (move.power === "world" && !move.bonus) return move.protected ? "THE WORLD \xB7 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u043D\u0430 \u0448\u0430\u0445" : "THE WORLD \xB7 \u0432\u0442\u043E\u0440\u043E\u0439 \u0445\u043E\u0434 \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u043B\u0441\u044F";
    if (move.power === "crimson" && !move.erased) return "KING CRIMSON \xB7 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u043F\u043E \u043E\u0431\u044B\u0447\u043D\u044B\u043C \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C";
    return fill(profile2[4], move.from, move.to, (_a7 = move.pullTo) != null ? _a7 : move.wallTo);
  }
  function abilityUnavailable(view, square2, piece) {
    if(piece?.stand==="tuskAct4")return !view.spin?.[piece.side]?.charges?"Два заряда исчерпаны.":"Нужен ход конём за последние два собственных хода и доступная цель; либо начни прыжок коня с активацией.";
    if(view.techniqueRules>=7&&piece?.stand==="crimson"){if(!view.crimson?.[piece.side])return "Три вырезания исчерпаны. EPITAPH продолжает действовать.";if(!view.epitaph)return "Ожидай предначертанное намерение противника.";if(!view.powerTargets[square2])return "Намерение не угрожает взятием или шахом, носитель отключён либо нет легального подготовительного хода.";}
    if(view.techniqueRules>=6&&piece?.stand==="platinum"&&!view.platinum?.[piece.side]?.stops)return "Остановки времени исчерпаны. Защита ORA действует до расхода её заряда.";
    if(view.techniqueRules>=5&&piece?.stand==="bitesTheDust")return "Пассивный BITES THE DUST: два отката за сторону.";
    if(view.techniqueRules>=5&&piece?.stand==="killerQueen"&&view.kira?.[piece.side]?.sheerUsed)return "Первая и третья бомбы пассивны. SHEER HEART ATTACK уже использован.";
    if(piece?.stand === "madeInHeaven" && view.techniqueRules >= 4) return "Пассивное ускорение: срабатывает автоматически.";
    if(piece?.stand === "goldRequiem" && view.techniqueRules >= 3) return "Пассивная техника: срабатывает автоматически.";
    var _a7, _b;
    const id = piece.stand;
    if (!id) return piece.spent ? "\u0417\u0430\u0440\u044F\u0434 \u0443\u0436\u0435 \u043F\u043E\u0442\u0440\u0430\u0447\u0435\u043D" : "\u0423 \u044D\u0442\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u044B \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0437\u0430\u0440\u044F\u0434\u0430";
    if (view.extra) return "\u0421\u0435\u0439\u0447\u0430\u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0445\u043E\u0434";
    if (view.erased) return "\u0421\u0435\u0439\u0447\u0430\u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0445\u043E\u0434 \u0431\u0435\u0437 \u0432\u0437\u044F\u0442\u0438\u044F";
    if (view.jam === square2 || ((_a7 = view.jammed) == null ? void 0 : _a7.includes(square2))) return "\u042D\u0442\u0430 \u0444\u0438\u0433\u0443\u0440\u0430 \u0441\u043A\u043E\u0432\u0430\u043D\u0430 \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u043E\u0442\u0432\u0435\u0442\u0430";
    if (["gold", "arise"].includes(id) && ((_b = view.reserves) == null ? void 0 : _b[piece.side]) === 0) return "\u0412 \u0437\u0430\u043F\u0430\u0441\u0435 \u043D\u0435\u0442 \u0432\u0437\u044F\u0442\u044B\u0445 \u043F\u0435\u0448\u0435\u043A";
    if (piece.kind === "K" && ["anchor", "retreat", "smoke", "stormVault"].includes(id)) return "\u042D\u0442\u0443 \u0442\u0435\u0445\u043D\u0438\u043A\u0443 \u043A\u043E\u0440\u043E\u043B\u044C \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0442\u044C \u043D\u0435 \u043C\u043E\u0436\u0435\u0442";
    if (view.check !== null && view.check !== void 0) return "\u041D\u0438 \u043E\u0434\u043D\u0430 \u0446\u0435\u043B\u044C \u044D\u0442\u043E\u0439 \u0442\u0435\u0445\u043D\u0438\u043A\u0438 \u043D\u0435 \u0441\u043D\u0438\u043C\u0430\u0435\u0442 \u0448\u0430\u0445";
    return "\u041D\u0435\u0442 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0435\u0439 \u0446\u0435\u043B\u0438. ".concat(STANDS[id].target);
  }
  function boardStatuses(view) {
    var _a7, _b, _c, _d, _e, _f, _g, _h;
    return [
      { squares: [view.shield, ...(_a7 = view.warded) != null ? _a7 : []], kind: "guard", name: "\u0429\u0438\u0442" + (((_b = view.statusDurations) == null ? void 0 : _b.shield) ? " \xB7 \u0435\u0449\u0451 " + view.statusDurations.shield + " \u043F\u043E\u043B\u0443\u0445\u043E\u0434\u0430" : " \xB7 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442") },
      { squares: [view.jam, ...(_c = view.jammed) != null ? _c : []], kind: "lock", name: "\u0421\u043A\u043E\u0432\u0430\u043D\u044B" + (((_d = view.statusDurations) == null ? void 0 : _d.jam) ? " \xB7 \u0435\u0449\u0451 " + view.statusDurations.jam + " \u043F\u043E\u043B\u0443\u0445\u043E\u0434\u0430" : " \xB7 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442") },
      { squares: [view.barrier, ...(_e = view.barriers) != null ? _e : [], view.solidBarrier, ...(_f = view.solidBarriers) != null ? _f : []], kind: "wall", name: "\u0417\u0430\u0441\u043B\u043E\u043D" + (((_g = view.statusDurations) == null ? void 0 : _g.barrier) ? " \xB7 \u0435\u0449\u0451 " + view.statusDurations.barrier + " \u043F\u043E\u043B\u0443\u0445\u043E\u0434\u0430" : " \xB7 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442") },
      { squares: (_h = view.muted) != null ? _h : [], kind: "mute", name: "\u0422\u0435\u0445\u043D\u0438\u043A\u0438 \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u044B \xB7 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442" }
    ].map((status) => ({ ...status, squares: [...new Set(status.squares.filter((square2) => Number.isInteger(square2) && square2 >= 0))] }));
  }
  function abilityInstructions(id, techniqueRules, evolution = 1) {
    if(id==="diamond"&&techniqueRules>=10)return "Три восстановления за сторону. Выбери активного носителя и цель: вернуть фигуру на её предыдущую свободную клетку или отменить последнее обычное взятие союзника. Один раз активируй обычное взятие, чтобы превратить клетку в постоянный камень; атакующий остаётся на исходной. Реплика о причёске перед ходом вызывает одну ярость: два обычных хода, затем пропуск, только если короли в безопасности. Ответ: занять прежнюю клетку, отключить носителя, вынудить ответить на шах.";
    if(id==="cMoon"&&techniqueRules>=9)return "Три наклона всей доски и одно превращение за сторону. Включи способность перед обычным ходом, затем выбери направление или превращение после взятия. Аура короля отражает обычный подход по прямой, кроме коня. Ответ: диагональ, конь, шах и отключение носителя.";
    if(id==="crimson"&&techniqueRules>=7)return "EPITAPH: видишь следующее намерение соперника. Три вырезания за сторону: выбери технику носителя и обычный подготовительный ход, который оставляет опасное намерение допустимым. Затем план соперника исполняется автоматически; шах или взятие отменяются, но ход расходуется. Выбери легальный ответ. Противник увидит только итог. Ответ: тихий план, шах, отключение носителя или расход зарядов. Нелегальное намерение не вынуждает ходить и не расходует заряд.";
    if(id==="platinum"&&techniqueRules>=6)return "STAR PLATINUM: THE WORLD! 4 остановки за сторону. Включи технику носителя, сделай первый обычный ход, затем второй любой союзной фигурой. Соперник видит старую доску до попытки ответа. Если его фигура исчезла, ход теряется (кроме шаха). Если путь изменился, доска раскрывается и можно повторить ход. ORA ORA ORA — одно автоматическое отражение взятия ферзя/ладьи, если оба короля вне шаха. Ответ: шах, отключение носителя или расход зарядов. Только экспериментальная классика JoJo.";
    if(techniqueRules>=5&&id==="killerQueen")return "Первая бомба: одна скрытая клетка появляется при пробуждении и заменяется при потере союзной фигуры. Вражеская некоролевская фигура, попавшая на неё, снимается, взятие отменяется и ход теряется. BITES THE DUST: два отката при шахе или потере ладьи/ферзя. SHEER HEART ATTACK: один раз за сторону выбери свободную клетку, преследователь движется на одну клетку в начале твоего хода к самой ценной вражеской фигуре. Ответ: перемещай цель, защищай её щитом, отключи носителя. Короли и легальность шаха защищены.";
    if(techniqueRules>=5&&id==="bitesTheDust")return "Два автоматических отката за сторону, общих с KILLER QUEEN: шах или взятие ферзя/ладьи возвращает позицию на два полухода назад. Атаковавшая некоролевская фигура снимается при начале своего следующего хода, если это безопасно для королей и нет щита. Ответ: истощи заряды или отключи носителя.";
    if(id === "madeInHeaven" && techniqueRules>=4) return "Пассивное ускорение: ходы 1–5 обычные, 6, 8, 10 — второй легальный ход той же фигурой; с 12-го — каждый ход. Каждый третий ход с 12-го исчезает одна случайная пешка без щита, если её исчезновение не создаёт шаха соперника. Один перезапуск на партию при мате или отставании на 9 очков материала, если носитель активен. После сброса — начальная расстановка, одна ранее взятая союзная фигура на своей половине, если доступна; ускорение начинается заново. Ответ: шах, отключение или взятие носителя, блокировка второго хода. Только новые обычные классические партии JoJo · Эра пробуждения.";
    if(id === "goldRequiem") return techniqueRules>=3 ? "Пассивный REQUIEM. Три автоматических обнуления за сторону: шах, взятие или новая незащищённая угроза ферзю. Один раз — после своего взятия создай союзную пешку рядом; один раз — отклони тихую угрозу ладье/слону/коню, противник должен выбрать другую фигуру. Не отменяет обязательный ответ на шах. Контрплей: истощи заряды, отключи носителя, защищай фигуры. Только новые классические партии JoJo · Эра пробуждения." : "Старые правила: верни к нулю потраченный заряд соседней союзной пешки; она снова сможет пробудиться.";
    const ranges = {
      rasengan: evolution >= 3 ? "\u0426\u0435\u043B\u044C \u0432 \u043E\u0434\u043D\u043E\u0439 \u0438\u043B\u0438 \u0434\u0432\u0443\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445, \u043E\u0442\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u043D\u0438\u0435 \u043D\u0430 \u0434\u0432\u0435. \u0412\u0441\u0435 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B." : "\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u0446\u0435\u043B\u044C \u043E\u0442\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0434\u0432\u0435 \u043A\u043B\u0435\u0442\u043A\u0438.",
      chidori: evolution >= 3 ? "\u0420\u044B\u0432\u043E\u043A \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439 \u043E\u0442 \u043E\u0434\u043D\u043E\u0439 \u0434\u043E \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u043A\u043B\u0435\u0442\u043E\u043A." : evolution === 2 ? "\u0420\u044B\u0432\u043E\u043A \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439 \u043E\u0442 \u043E\u0434\u043D\u043E\u0439 \u0434\u043E \u0442\u0440\u0451\u0445 \u043A\u043B\u0435\u0442\u043E\u043A." : "",
      infinity: evolution >= 3 ? "\u0429\u0438\u0442 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0443 \u0432 \u043E\u0434\u043D\u043E\u0439, \u0434\u0432\u0443\u0445 \u0438\u043B\u0438 \u0442\u0440\u0451\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439." : evolution === 2 ? "\u0429\u0438\u0442 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0443 \u0432 \u043E\u0434\u043D\u043E\u0439 \u0438\u043B\u0438 \u0434\u0432\u0443\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439." : "",
      flameAlchemy: evolution >= 3 ? "\u0423\u043D\u0438\u0447\u0442\u043E\u0436\u044C \u043F\u0435\u0448\u043A\u0443 \u0432 \u043E\u0434\u043D\u043E\u0439, \u0434\u0432\u0443\u0445 \u0438\u043B\u0438 \u0442\u0440\u0451\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438." : evolution === 2 ? "\u0423\u043D\u0438\u0447\u0442\u043E\u0436\u044C \u043F\u0435\u0448\u043A\u0443 \u0432 \u0434\u0432\u0443\u0445 \u0438\u043B\u0438 \u0442\u0440\u0451\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438." : "",
      cMoon: evolution >= 4 ? "\u0421\u0434\u0432\u0438\u043D\u044C \u0432\u0440\u0430\u0433\u0430 \u0432 \u043E\u0434\u043D\u043E\u0439 \u0438\u043B\u0438 \u0434\u0432\u0443\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u0435\u0449\u0451 \u043D\u0430 \u0434\u0432\u0435 \u043F\u043E \u0442\u043E\u0439 \u0436\u0435 \u043B\u0438\u043D\u0438\u0438." : evolution >= 3 ? "\u0421\u0434\u0432\u0438\u043D\u044C \u0432\u0440\u0430\u0433\u0430 \u0432 \u043E\u0434\u043D\u043E\u0439 \u0438\u043B\u0438 \u0434\u0432\u0443\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u0435\u0449\u0451 \u043D\u0430 \u043E\u0434\u043D\u0443 \u043F\u043E \u0442\u043E\u0439 \u0436\u0435 \u043B\u0438\u043D\u0438\u0438." : "\u0421\u0434\u0432\u0438\u043D\u044C \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0433\u043E \u0432\u0440\u0430\u0433\u0430 \u0435\u0449\u0451 \u043D\u0430 \u043E\u0434\u043D\u0443 \u043A\u043B\u0435\u0442\u043A\u0443."
    };
    if (evolution > 1 && ranges[id] !== void 0) {
      const bonus = id === "rasengan" ? evolution === 4 ? " \u0414\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438, \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u0449\u0438\u0442 \u043D\u0430 \u043E\u0442\u0432\u0435\u0442." : " \u0414\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0442\u0430\u043A\u0436\u0435 \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438." : id === "chidori" ? evolution === 4 ? " \u0426\u0435\u043B\u0438 \u2014 \u043F\u0435\u0448\u043A\u0430, \u043A\u043E\u043D\u044C \u0438\u043B\u0438 \u0441\u043B\u043E\u043D. \u0429\u0438\u0442 \u0437\u0430\u0449\u0438\u0449\u0430\u0435\u0442." : " \u0426\u0435\u043B\u044C \u2014 \u043F\u0435\u0448\u043A\u0430. \u0429\u0438\u0442 \u0437\u0430\u0449\u0438\u0449\u0430\u0435\u0442." : id === "infinity" ? evolution === 4 ? " \u0429\u0438\u0442 \u043F\u043E\u043B\u0443\u0447\u0438\u0442 \u0438 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C, \u043A\u0440\u043E\u043C\u0435 \u043A\u043E\u0440\u043E\u043B\u044F." : " \u041A\u043E\u0440\u043E\u043B\u044F \u0437\u0430\u0449\u0438\u0442\u0438\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F." : id === "flameAlchemy" ? evolution === 4 ? " \u0414\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0438 \u043F\u0440\u044F\u043C\u044B\u0435 \u043B\u0438\u043D\u0438\u0438. \u0429\u0438\u0442 \u0437\u0430\u0449\u0438\u0449\u0430\u0435\u0442." : " \u0429\u0438\u0442 \u0437\u0430\u0449\u0438\u0449\u0430\u0435\u0442." : " \u0414\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0442\u0430\u043A\u0436\u0435 \u043F\u0440\u044F\u043C\u044B\u0435 \u043B\u0438\u043D\u0438\u0438. \u041A\u043E\u0440\u043E\u043B\u0438 \u0438 \u0449\u0438\u0442\u044B \u0437\u0430\u0449\u0438\u0449\u0435\u043D\u044B.";
      return ranges[id] + bonus + " \u041F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u044B\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u0434\u043E\u043B\u0436\u043D\u044B \u0431\u044B\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B. \u0417\u0430\u0440\u044F\u0434 \u0440\u0430\u0441\u0445\u043E\u0434\u0443\u0435\u0442\u0441\u044F \u043E\u0434\u0438\u043D \u0440\u0430\u0437.";
    }
    const stand = STANDS[id];
    if (techniqueRules >= 2) {
      const changes = {
        anchor: "\u0417\u0430\u0449\u0438\u0442\u0438 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u043D\u0430 \u0434\u0432\u0430 \u043E\u0442\u0432\u0435\u0442\u0430 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430. \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C \u043D\u0435 \u0441\u043C\u043E\u0436\u0435\u0442 \u0434\u0432\u0438\u0433\u0430\u0442\u044C\u0441\u044F \u0432 \u0441\u0432\u043E\u0439 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u0445\u043E\u0434. \u041E\u0442\u0432\u0435\u0442 \u2014 \u0430\u0442\u0430\u043A\u043E\u0432\u0430\u0442\u044C \u0434\u0440\u0443\u0433\u0438\u0445 \u0438\u043B\u0438 \u0434\u043E\u0436\u0434\u0430\u0442\u044C\u0441\u044F \u0441\u043D\u044F\u0442\u0438\u044F \u0449\u0438\u0442\u0430.",
        gravity: "\u041E\u0442\u043A\u043B\u044E\u0447\u0438 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0445 \u0437\u0430\u0440\u044F\u0436\u0435\u043D\u043D\u044B\u0445 \u0432\u0440\u0430\u0433\u043E\u0432 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442. \u041E\u043D\u0438 \u043C\u043E\u0433\u0443\u0442 \u0445\u043E\u0434\u0438\u0442\u044C \u0438 \u0431\u0440\u0430\u0442\u044C \u043E\u0431\u044B\u0447\u043D\u044B\u043C \u0441\u043F\u043E\u0441\u043E\u0431\u043E\u043C. \u041E\u0442\u0432\u0435\u0442 \u2014 \u0441\u044B\u0433\u0440\u0430\u0442\u044C \u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u043E\u0439 \u0438\u043B\u0438 \u0432\u044B\u0439\u0442\u0438 \u0438\u0437 \u043A\u043E\u043B\u044C\u0446\u0430.",
        latch: "\u0423\u0434\u0435\u0440\u0436\u0438 \u0437\u0430\u0440\u044F\u0436\u0435\u043D\u043D\u043E\u0433\u043E \u0432\u0440\u0430\u0433\u0430 \u0440\u043E\u0432\u043D\u043E \u0432 \u0442\u0440\u0451\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442 \u0438 \u0443\u043D\u0438\u0447\u0442\u043E\u0436\u044C \u0435\u0433\u043E \u0437\u0430\u0440\u044F\u0434. \u041F\u0443\u0442\u044C \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u0435\u043D. \u041E\u0442\u0432\u0435\u0442 \u2014 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u044C \u043B\u0438\u043D\u0438\u044E \u0438\u043B\u0438 \u043F\u043E\u0442\u0440\u0430\u0442\u0438\u0442\u044C \u0437\u0430\u0440\u044F\u0434 \u0437\u0430\u0440\u0430\u043D\u0435\u0435.",
        sentry: "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0441\u0442\u0435\u043D\u0443 \u0432 \u0434\u0432\u0443\u0445 \u0438\u043B\u0438 \u0442\u0440\u0451\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439 \u043D\u0430 \u0434\u0432\u0430 \u043E\u0442\u0432\u0435\u0442\u0430 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430. \u0412\u0435\u0441\u044C \u043F\u0443\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u0435\u043D. \u041E\u0442\u0432\u0435\u0442 \u2014 \u043A\u043E\u043D\u044C, \u043E\u0431\u0445\u043E\u0434 \u0438\u043B\u0438 \u0441\u043C\u0435\u043D\u0430 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0430\u0442\u0430\u043A\u0438.",
        trail: "\u041E\u0431\u044B\u0447\u043D\u044B\u043C \u0442\u0438\u0445\u0438\u043C \u0445\u043E\u0434\u043E\u043C \u043F\u0435\u0440\u0435\u0434\u0432\u0438\u043D\u044C\u0441\u044F \u0440\u043E\u0432\u043D\u043E \u043D\u0430 \u043E\u0434\u043D\u0443 \u043A\u043B\u0435\u0442\u043A\u0443 \u0438 \u043E\u0441\u0442\u0430\u0432\u044C \u0441\u0442\u0435\u043D\u0443 \u043D\u0430 \u0438\u0441\u0445\u043E\u0434\u043D\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0435 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442. \u041E\u0442\u0432\u0435\u0442 \u2014 \u0430\u0442\u0430\u043A\u043E\u0432\u0430\u0442\u044C \u0441 \u0434\u0440\u0443\u0433\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B.",
        domain: "\u041F\u0440\u0438\u043A\u0440\u043E\u0439 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0445 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u043E\u0432 \u043F\u043E \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u0438 \u0438 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442. \u0414\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0438 \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u044B. \u041E\u0442\u0432\u0435\u0442 \u2014 \u0430\u0442\u0430\u043A\u043E\u0432\u0430\u0442\u044C \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u044C\u043D\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443 \u0438\u043B\u0438 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F."
      };
      if (changes[id]) return changes[id];
    }
    if (techniqueRules && id === "smoke") return "\u0423\u0439\u0434\u0438 \u043D\u0430 \u043E\u0434\u043D\u0443 \u043A\u043B\u0435\u0442\u043A\u0443 \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438 \u0438 \u043F\u043E\u043B\u0443\u0447\u0438 \u0449\u0438\u0442 \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u043E\u0442\u0432\u0435\u0442\u0430. \u041A\u043E\u0440\u043E\u043B\u044C \u0442\u0435\u0445\u043D\u0438\u043A\u0443 \u043D\u0435 \u043F\u0440\u0438\u043C\u0435\u043D\u044F\u0435\u0442.";
    if (techniqueRules && id === "prism") return "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430 \u0432 \u043E\u0434\u043D\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0435 \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438. \u041E\u0431\u0435 \u0444\u0438\u0433\u0443\u0440\u044B \u043F\u043E\u043B\u0443\u0447\u0430\u0442 \u0449\u0438\u0442 \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u043E\u0442\u0432\u0435\u0442\u0430. \u041A\u043E\u0440\u043E\u043B\u044C \u043C\u043E\u0436\u0435\u0442 \u043F\u0440\u0438\u043A\u0440\u044B\u0442\u044C \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430, \u043D\u043E \u0441\u0430\u043C \u0449\u0438\u0442 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u0442.";
    return stand.copy;
  }
  var abilityCounters = {
    rasengan: "\u041F\u0435\u0440\u0435\u043A\u0440\u043E\u0439 \u043F\u0443\u0442\u044C \u0437\u0430 \u0446\u0435\u043B\u044C\u044E \u0438\u043B\u0438 \u0434\u0435\u0440\u0436\u0438\u0441\u044C \u0434\u0430\u043B\u044C\u0448\u0435 \u043E\u0434\u043D\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0438 \u043E\u0442 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F.",
    chidori: "\u041F\u0435\u0440\u0435\u043A\u0440\u043E\u0439 \u043F\u0440\u044F\u043C\u0443\u044E \u043B\u0438\u043D\u0438\u044E, \u043E\u0442\u0432\u0435\u0434\u0438 \u043F\u0435\u0448\u043A\u0443 \u0438\u043B\u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u044C \u0449\u0438\u0442. \u041F\u043E\u0441\u043B\u0435 \u0440\u044B\u0432\u043A\u0430 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C \u0443\u044F\u0437\u0432\u0438\u043C.",
    infinity: "\u0410\u0442\u0430\u043A\u0443\u0439 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u0438\u043B\u0438 \u0434\u0440\u0443\u0433\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443. \u0429\u0438\u0442 \u0441\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043E\u0434\u043D\u043E\u0433\u043E \u043E\u0442\u0432\u0435\u0442\u0430.",
    flameAlchemy: "\u041F\u0435\u0440\u0435\u043A\u0440\u043E\u0439 \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u044C, \u0437\u0430\u0449\u0438\u0442\u0438 \u043F\u0435\u0448\u043A\u0443 \u0449\u0438\u0442\u043E\u043C \u0438\u043B\u0438 \u0443\u0439\u0434\u0438 \u0441 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F \u0442\u0440\u0451\u0445 \u043A\u043B\u0435\u0442\u043E\u043A.",
    cMoon: "\u0417\u0430\u0439\u043C\u0438 \u043A\u043B\u0435\u0442\u043A\u0443 \u0437\u0430 \u0446\u0435\u043B\u044C\u044E, \u043F\u0440\u0438\u043A\u0440\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u0443 \u0449\u0438\u0442\u043E\u043C \u0438\u043B\u0438 \u0432\u044B\u0439\u0434\u0438 \u0438\u0437 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0439 \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438.",
    world: "\u0417\u0430\u0449\u0438\u0449\u0430\u0439 \u043A\u043B\u0435\u0442\u043A\u0443 \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u0445\u043E\u0434\u0430 \u0437\u0430\u0440\u0430\u043D\u0435\u0435. \u0415\u0441\u043B\u0438 \u043F\u0435\u0440\u0432\u044B\u0439 \u0445\u043E\u0434 \u0441\u0442\u0430\u0432\u0438\u0442 \u0448\u0430\u0445, \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0448\u044C \u0441\u0440\u0430\u0437\u0443.",
    crimson: "\u041E\u0441\u0442\u0430\u0432\u043B\u044F\u0439 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u044B\u0439 \u0442\u0438\u0445\u0438\u0439 \u043E\u0442\u0432\u0435\u0442. \u041F\u043E\u0434 \u0448\u0430\u0445\u043E\u043C \u0438 \u043F\u0440\u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0438 \u0442\u0438\u0445\u0438\u0445 \u0445\u043E\u0434\u043E\u0432 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442.",
    platinum: "\u0423\u0432\u0435\u0434\u0438 \u0446\u0435\u043B\u044C \u0441 \u043F\u0440\u044F\u043C\u043E\u0439 \u043B\u0438\u043D\u0438\u0438 \u0432 \u0434\u0432\u0443\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u0438\u043B\u0438 \u043F\u0440\u0438\u043A\u0440\u043E\u0439 \u0435\u0451 \u0449\u0438\u0442\u043E\u043C. \u0424\u0438\u0433\u0443\u0440\u0430 \u043C\u0435\u0436\u0434\u0443 \u043D\u0438\u043C\u0438 \u043E\u0442 \u0443\u0434\u0430\u0440\u0430 \u043D\u0435 \u0437\u0430\u0449\u0438\u0449\u0430\u0435\u0442.",
    diamond: "\u0421\u0434\u0435\u043B\u0430\u0439 \u0445\u043E\u0434 \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u043C \u0443\u0447\u0430\u0441\u0442\u043A\u0435. \u041F\u043E\u0441\u043B\u0435 \u043E\u0442\u0432\u0435\u0442\u0430 \u0449\u0438\u0442 \u0441\u043F\u0430\u0434\u0451\u0442 \u0438 \u0444\u0438\u0433\u0443\u0440\u0443 \u043C\u043E\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u0432\u0437\u044F\u0442\u044C.",
    hand: "\u0417\u0430\u0439\u043C\u0438 \u043A\u043B\u0435\u0442\u043A\u0443 \u043C\u0435\u0436\u0434\u0443 \u0444\u0438\u0433\u0443\u0440\u043E\u0439 \u0438 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u0435\u043C \u0438\u043B\u0438 \u0443\u0439\u0434\u0438 \u0441 \u043F\u0440\u044F\u043C\u043E\u0439 \u043B\u0438\u043D\u0438\u0438.",
    d4c: "\u0421\u043B\u0435\u0434\u0438 \u0437\u0430 \u043E\u0431\u0435\u0438\u043C\u0438 \u043A\u043B\u0435\u0442\u043A\u0430\u043C\u0438 \u043E\u0431\u043C\u0435\u043D\u0430. \u041F\u0440\u0438\u0436\u0430\u0442\u0430\u044F \u043A \u043A\u043E\u0440\u043E\u043B\u044E \u0444\u0438\u0433\u0443\u0440\u0430 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0432\u0430\u0435\u0442 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u044B\u0435 \u043F\u043E\u0434\u043C\u0435\u043D\u044B.",
    zipper: "\u0417\u0430\u0439\u043C\u0438 \u043A\u043B\u0435\u0442\u043A\u0443 \u043F\u043E\u0441\u0430\u0434\u043A\u0438. \u0424\u0438\u0433\u0443\u0440\u0430 \u043D\u0430 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0435 \u043F\u0440\u044B\u0436\u043E\u043A \u043D\u0435 \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442.",
    echoes: "\u0414\u0435\u0440\u0436\u0438 \u0430\u0442\u0430\u043A\u0443\u044E\u0449\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443 \u0432\u043D\u0435 \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0445 \u043A\u043B\u0435\u0442\u043E\u043A. \u041D\u0430 \u043E\u0442\u0432\u0435\u0442 \u043C\u043E\u0436\u043D\u043E \u0438\u0433\u0440\u0430\u0442\u044C \u0434\u0440\u0443\u0433\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u043E\u0439.",
    gold: "\u0417\u0430\u0439\u043C\u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u043F\u043E\u044F\u0432\u043B\u0435\u043D\u0438\u044F \u0440\u044F\u0434\u043E\u043C \u0441 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u0435\u043C \u0438\u043B\u0438 \u0434\u0435\u0440\u0436\u0438 \u0435\u0451 \u043F\u043E\u0434 \u0443\u0434\u0430\u0440\u043E\u043C.",
    hierophant: "\u0410\u0442\u0430\u043A\u0443\u0439 \u0441 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0438\u043B\u0438 \u043A\u043E\u043D\u0451\u043C. \u041F\u043E\u0441\u043B\u0435 \u0442\u0432\u043E\u0435\u0433\u043E \u043E\u0442\u0432\u0435\u0442\u0430 \u0441\u0442\u0435\u043D\u0430 \u0438\u0441\u0447\u0435\u0437\u043D\u0435\u0442.",
    shadow: "\u0417\u0430\u0439\u043C\u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0432 \u0434\u0432\u0443\u0445 \u0448\u0430\u0433\u0430\u0445 \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439. \u041F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u0430\u044F \u0444\u0438\u0433\u0443\u0440\u0430 \u0440\u044B\u0432\u043A\u0443 \u043D\u0435 \u043F\u043E\u043C\u0435\u0448\u0430\u0435\u0442.",
    smoke: "\u041F\u0435\u0440\u0435\u043A\u0440\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0438 \u043E\u0442\u0445\u043E\u0434\u0430. \u041F\u043E\u0441\u043B\u0435 \u043F\u043E\u0434\u043C\u0435\u043D\u044B \u043F\u0435\u0440\u0435\u0436\u0434\u0438 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442 \u0438 \u0441\u043D\u043E\u0432\u0430 \u043D\u0430\u0446\u0435\u043B\u044C\u0441\u044F \u043D\u0430 \u0444\u0438\u0433\u0443\u0440\u0443.",
    shadowSwap: "\u0421\u043B\u0435\u0434\u0438 \u0437\u0430 \u0441\u043E\u044E\u0437\u043D\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u043E\u0439 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u0432 \u0434\u0432\u0443\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439. \u0423\u0433\u0440\u043E\u0437\u0430 \u043C\u043E\u0436\u0435\u0442 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043D\u0430 \u0435\u0451 \u043A\u043B\u0435\u0442\u043A\u0443.",
    recall: "\u0417\u0430\u0439\u043C\u0438 \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u0438\u043B\u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u044C \u0435\u0451 \u043F\u043E\u0434 \u0443\u0434\u0430\u0440.",
    repulsion: "\u0417\u0430\u0439\u043C\u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0437\u0430 \u0446\u0435\u043B\u044C\u044E, \u0447\u0442\u043E\u0431\u044B \u043B\u0438\u0448\u0438\u0442\u044C \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u0442\u043E\u043B\u0447\u043A\u0430.",
    domain: "\u0423\u0433\u0440\u043E\u0436\u0430\u0439 \u0441\u0430\u043C\u043E\u043C\u0443 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044E \u0438\u043B\u0438 \u0444\u0438\u0433\u0443\u0440\u0430\u043C \u0437\u0430 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u043C\u0438 \u0435\u0433\u043E \u0441\u043E\u0441\u0435\u0434\u043D\u0438\u0445 \u043A\u043B\u0435\u0442\u043E\u043A.",
    mirror: "\u0414\u0435\u0440\u0436\u0438 \u0437\u0430\u0440\u044F\u0436\u0435\u043D\u043D\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0438 \u0438\u043B\u0438 \u043F\u043E\u0442\u0440\u0430\u0442\u044C \u0437\u0430\u0440\u044F\u0434 \u0434\u043E \u0441\u0431\u043B\u0438\u0436\u0435\u043D\u0438\u044F.",
    reforge: "\u0421\u043B\u0435\u0434\u0438 \u0437\u0430 \u043F\u043E\u043B\u044F\u043C\u0438 \u0445\u043E\u0434\u0430 \u043A\u043E\u043D\u044F \u0432\u043E\u043A\u0440\u0443\u0433 \u043F\u0435\u0448\u043A\u0438. \u041E\u043D\u0430 \u043C\u043E\u0436\u0435\u0442 \u043D\u0430\u0447\u0430\u0442\u044C \u0430\u0442\u0430\u043A\u043E\u0432\u0430\u0442\u044C \u0438\u0445 \u0441 \u043C\u0435\u0441\u0442\u0430.",
    stone: "\u0427\u0435\u0440\u0435\u0437 \u043F\u043B\u0438\u0442\u044B \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0439\u0442\u0438. \u0412\u044B\u0431\u0438\u0440\u0430\u0439 \u043A\u043E\u043D\u0435\u0447\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0437\u0430 \u043D\u0438\u043C\u0438 \u0438\u043B\u0438 \u0434\u043E\u0436\u0434\u0438\u0441\u044C \u0438\u0445 \u0438\u0441\u0447\u0435\u0437\u043D\u043E\u0432\u0435\u043D\u0438\u044F.",
    spring: "\u0417\u0430\u0439\u043C\u0438 \u043A\u043B\u0435\u0442\u043A\u0443 \u0437\u0430 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u043E\u043C \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F. \u0414\u043B\u044F \u043F\u0440\u044B\u0436\u043A\u0430 \u043D\u0443\u0436\u043D\u044B \u0441\u043E\u044E\u0437\u043D\u0438\u043A \u0438 \u043F\u0443\u0441\u0442\u0430\u044F \u043F\u043E\u0441\u0430\u0434\u043A\u0430.",
    retreat: "\u0417\u0430\u0439\u043C\u0438 \u043E\u0434\u043D\u0443 \u0438\u0437 \u0434\u0432\u0443\u0445 \u043A\u043B\u0435\u0442\u043E\u043A \u043F\u043E\u0437\u0430\u0434\u0438 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438 \u0430\u0442\u0430\u043A\u0443, \u043F\u043E\u043A\u0430 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0449\u0438\u0442.",
    trail: "\u0421\u043C\u0435\u043D\u0438 \u043B\u0438\u043D\u0438\u044E \u0430\u0442\u0430\u043A\u0438, \u0435\u0441\u043B\u0438 \u043F\u0440\u0435\u0436\u043D\u044F\u044F \u043A\u043B\u0435\u0442\u043A\u0430 \u0444\u0438\u0433\u0443\u0440\u044B \u0441\u0442\u0430\u043B\u0430 \u0441\u0442\u0435\u043D\u043E\u0439. \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0435\u0451 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E\u0441\u043B\u0435 \u0442\u0438\u0445\u043E\u0433\u043E \u0445\u043E\u0434\u0430.",
    anchor: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438 \u0443\u0433\u0440\u043E\u0437\u0443 \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u043B\u0438\u043D\u0438\u0438. \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 \u0438 \u0442\u0435\u0440\u044F\u0435\u0442 \u0449\u0438\u0442 \u043F\u043E\u0441\u043B\u0435 \u043E\u0442\u0432\u0435\u0442\u0430.",
    relay: "\u041E\u0442\u0441\u043B\u0435\u0436\u0438\u0432\u0430\u0439 \u043D\u043E\u0432\u043E\u0433\u043E \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \xAB\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D\u0430\xBB, \u0435\u043C\u0443 \u043D\u0443\u0436\u043D\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0430\u044F \u043A\u043B\u0435\u0442\u043A\u0430 \u0437\u0430 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u043E\u043C.",
    silence: "\u0423\u0432\u0435\u0434\u0438 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u0437\u0430\u0440\u044F\u0434\u0430 \u0441 \u0434\u0432\u0443\u0445\u043A\u043B\u0435\u0442\u043E\u0447\u043D\u043E\u0439 \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438 \u0438\u043B\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u0437\u0430\u0440\u044F\u0434 \u0440\u0430\u043D\u044C\u0448\u0435.",
    evacuate: "\u0417\u0430\u0439\u043C\u0438 \u043A\u043B\u0435\u0442\u043A\u0443 \u0437\u0430 \u0446\u0435\u043B\u044C\u044E. \u0411\u0435\u0437 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430 \u043D\u0435 \u0441\u0434\u0432\u0438\u043D\u0435\u0442.",
    sentry: "\u0417\u0430\u043A\u0440\u043E\u0439 \u043F\u0440\u043E\u043C\u0435\u0436\u0443\u0442\u043E\u0447\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0438\u043B\u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u0430\u0442\u0430\u043A\u0443 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0441\u0442\u0435\u043D\u0443 \u043D\u0435 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439.",
    falcon: "\u0423\u0432\u0435\u0434\u0438 \u043F\u0435\u0448\u043A\u0443 \u0441 \u043A\u043B\u0435\u0442\u043A\u0438 \u0445\u043E\u0434\u0430 \u043A\u043E\u043D\u044F \u0438\u043B\u0438 \u043F\u0440\u0438\u043A\u0440\u043E\u0439 \u0435\u0451 \u0449\u0438\u0442\u043E\u043C.",
    latch: "\u0417\u0430\u043A\u0440\u043E\u0439 \u043F\u0440\u044F\u043C\u0443\u044E \u043C\u0435\u0436\u0434\u0443 \u0444\u0438\u0433\u0443\u0440\u0430\u043C\u0438 \u0438\u043B\u0438 \u0438\u0437\u043C\u0435\u043D\u0438 \u0434\u0438\u0441\u0442\u0430\u043D\u0446\u0438\u044E. \u0414\u043B\u044F \u0437\u0430\u0445\u0432\u0430\u0442\u0430 \u043D\u0443\u0436\u043D\u044B \u0440\u043E\u0432\u043D\u043E \u0442\u0440\u0438 \u043A\u043B\u0435\u0442\u043A\u0438.",
    greenLattice: "\u0417\u0430\u0439\u043C\u0438 \u043E\u0434\u043D\u0443 \u0438\u0437 \u0434\u0432\u0443\u0445 \u043A\u043B\u0435\u0442\u043E\u043A \u0431\u0443\u0434\u0443\u0449\u0435\u0439 \u0441\u0442\u0435\u043D\u044B. \u041A\u043E\u0433\u0434\u0430 \u0441\u0442\u0435\u043D\u044B \u0432\u0441\u0442\u0430\u043B\u0438, \u0438\u0449\u0438 \u0434\u0440\u0443\u0433\u0443\u044E \u043B\u0438\u043D\u0438\u044E.",
    prism: "\u0420\u0430\u0437\u0432\u0435\u0434\u0438 \u0434\u0432\u0435 \u0446\u0435\u043B\u0438 \u043F\u043E \u0440\u0430\u0437\u043D\u044B\u043C \u043B\u0438\u043D\u0438\u044F\u043C \u0430\u0442\u0430\u043A\u0438. \u041D\u043E\u0432\u0430\u044F \u043F\u0440\u0438\u0437\u043C\u0430 \u043F\u0440\u0438\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043F\u0430\u0440\u0443 \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438.",
    corridor: "\u0417\u0430\u0439\u043C\u0438 \u0432\u0445\u043E\u0434 \u0438\u043B\u0438 \u0432\u044B\u0445\u043E\u0434 \u043D\u0430 \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438. \u0417\u0434\u0435\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u043C\u0438 \u0434\u043E\u043B\u0436\u043D\u044B \u0431\u044B\u0442\u044C \u043E\u0431\u0435 \u043A\u043B\u0435\u0442\u043A\u0438.",
    gravity: "\u041D\u0435 \u0434\u0435\u0440\u0436\u0438 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0432\u0430\u0436\u043D\u044B\u0445 \u0444\u0438\u0433\u0443\u0440 \u0432\u043F\u043B\u043E\u0442\u043D\u0443\u044E \u043A \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044E. \u041A\u043E\u0440\u043E\u043B\u044C \u0438 \u0434\u0430\u043B\u044C\u043D\u0438\u0435 \u0444\u0438\u0433\u0443\u0440\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442 \u0445\u043E\u0434.",
    stormVault: "\u0417\u0430\u0439\u043C\u0438 \u043F\u0440\u0435\u0434\u043F\u043E\u043B\u0430\u0433\u0430\u0435\u043C\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u043F\u0440\u0438\u0437\u0435\u043C\u043B\u0435\u043D\u0438\u044F. \u041F\u043E\u0441\u043B\u0435 \u043F\u0440\u044B\u0436\u043A\u0430 \u0449\u0438\u0442 \u0434\u0435\u0440\u0436\u0438\u0442\u0441\u044F \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442.",
    moonSeal: "\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u0445\u043E\u0434\u0430 \u043A\u043E\u043D\u044F \u0432\u043E\u043A\u0440\u0443\u0433 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F. \u041E\u043D \u043C\u043E\u0436\u0435\u0442 \u0437\u0430\u043A\u0440\u044B\u0442\u044C \u043B\u0438\u043D\u0438\u044E \u0438\u0437\u0434\u0430\u043B\u0435\u043A\u0430.",
    arise: "\u0417\u0430\u0439\u043C\u0438 \u043A\u043B\u0435\u0442\u043A\u0443 \u043F\u0440\u0438\u0437\u044B\u0432\u0430 \u0438\u043B\u0438 \u0434\u0435\u0440\u0436\u0438 \u0435\u0451 \u043F\u043E\u0434 \u0443\u0434\u0430\u0440\u043E\u043C. \u0414\u043B\u044F \u0432\u044B\u0437\u043E\u0432\u0430 \u043D\u0443\u0436\u043D\u0430 \u0432\u0437\u044F\u0442\u0430\u044F \u043F\u0435\u0448\u043A\u0430 \u0432 \u0437\u0430\u043F\u0430\u0441\u0435.",
    shadowOath: "\u041F\u0440\u0438\u043A\u0440\u043E\u0439 \u043F\u0435\u0448\u043A\u0443 \u0441\u0432\u043E\u0435\u0439 \u0444\u0438\u0433\u0443\u0440\u043E\u0439 \u0438\u043B\u0438 \u0449\u0438\u0442\u043E\u043C, \u043B\u0438\u0431\u043E \u0443\u0439\u0434\u0438 \u0441 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0439 \u043A\u043B\u0435\u0442\u043A\u0438 \u043F\u043E \u043F\u0440\u044F\u043C\u043E\u0439."
  };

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
  function attachAbilityStrokes(node, shape, motion2, source) {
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
    node.append(motif);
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
    madeInHeaven: ["dial", "∞", "time"],
    goldRequiem: ["dial", "零", "time"],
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
  // Signature visual profiles for ability casts. These are cosmetic only.
  var standFxThemes = {
    goldRequiem: "golden-requiem", gold: "golden-requiem", madeInHeaven: "heaven-clock", world: "heaven-clock",
    killerQueen: "rose-bomb", bitesTheDust: "rose-rewind",
    d4c: "dimension-cubes", corridor: "dimension-cubes", zipper: "dimension-cubes", kamui: "dimension-cubes", mirror: "dimension-cubes",
    platinum: "violet-ora", boogieWoogie: "violet-ora", repulsion: "violet-ora", crimson: "crimson-erasure", hand: "crimson-erasure",
    tuskAct4: "golden-spin", falcon: "golden-spin", cMoon: "gravity-jade", gravity: "gravity-jade", moon: "gravity-jade", moonSeal: "gravity-jade",
    diamond: "restoration-cyan", reforge: "restoration-cyan", stone: "crystal-break", deconstruction: "crystal-break", philosopherStone: "restoration-cyan",
    rasengan: "chakra-blue", relay: "chakra-blue", spring: "chakra-blue", chidori: "lightning-blue", stormVault: "lightning-blue", storm: "lightning-blue", trail: "lightning-blue",
    infinity: "limitless-violet", domain: "domain-prism", domainExpansion: "domain-prism", prism: "domain-prism", sentry: "domain-prism", anchor: "domain-prism", greenLattice: "domain-prism",
    flameAlchemy: "alchemy-flame", transmutation: "alchemy-flame", amaterasu: "alchemy-flame",
    blackFlash: "black-flash", whitesnake: "disc-mist", silence: "disc-mist", smoke: "toxic-mist", purpleHaze: "toxic-mist",
    softWet: "bubble-orbit", echoes: "bubble-orbit", hierophant: "domain-prism", latch: "disc-mist",
    kageBunshin: "shadow-rise", kawarimi: "dimension-cubes", sharingan: "limitless-violet", cleave: "crimson-erasure", cursedSpeech: "disc-mist",
    shadowOath: "shadow-rise", arise: "shadow-rise", shadow: "shadow-rise", shadowArmy: "shadow-rise", monarch: "shadow-rise", shadowSwap: "dimension-cubes",
    recall: "heaven-clock", evacuate: "chakra-blue", retreat: "chakra-blue", stormVault: "lightning-blue", falcon: "golden-spin"
  };
  var standFxGlyphs = {
    "golden-requiem": "零", "heaven-clock": "∞", "rose-bomb": "✦", "rose-rewind": "↶",
    "dimension-cubes": "◇", "violet-ora": "✹", "crimson-erasure": "╱", "golden-spin": "φ",
    "gravity-jade": "☾", "restoration-cyan": "✧", "chakra-blue": "◉", "lightning-blue": "ϟ",
    "limitless-violet": "∞", "alchemy-flame": "♨", "domain-prism": "⬡", "black-flash": "黒閃",
    "disc-mist": "◌", "bubble-orbit": "○", "toxic-mist": "☁", "crystal-break": "◇",
    "shadow-rise": "♟", "arcane": "✦"
  };
  var standFxSignature = new Set(["goldRequiem", "madeInHeaven", "world", "killerQueen", "bitesTheDust", "d4c", "platinum", "crimson", "tuskAct4", "cMoon", "diamond", "rasengan", "chidori", "infinity", "flameAlchemy"]);
  function standFxTheme(power) { return standFxThemes[power] || "arcane"; }
  function decorateStandImpact(node, power, phase, color) {
    const theme = standFxTheme(power);
    const big = standFxSignature.has(power);
    node.dataset.power = power || "basic";
    node.dataset.fxTheme = theme;
    node.dataset.fxPhase = phase || "impact";
    node.style.setProperty("--impact-color", color || "#d8e7ff");
    node.style.setProperty("--fx-duration", phase === "source" ? "330ms" : "780ms");
    const aura = document.createElement("span"); aura.className = "stand-fx-aura"; node.append(aura);
    const orbit = document.createElement("span"); orbit.className = "stand-fx-orbit"; node.append(orbit);
    const core = document.createElement("span"); core.className = "stand-fx-core"; node.append(core);
    const glyph = document.createElement("span"); glyph.className = "stand-fx-glyph"; glyph.textContent = standFxGlyphs[theme] || "✦"; node.append(glyph);
    const particles = document.createElement("span"); particles.className = "stand-fx-particles";
    const count = phase === "source" ? (big ? 9 : 5) : (big ? 18 : 10);
    for (let i = 0; i < count; i++) {
      const bit = document.createElement("i");
      bit.style.setProperty("--fx-angle", `${(360 / count) * i + (phase === "source" ? 13 : 0)}deg`);
      bit.style.setProperty("--fx-distance", `${big ? 1.65 + (i % 4) * .28 : 1.15 + (i % 3) * .22}em`);
      bit.style.setProperty("--fx-delay", `${(i % 6) * 22}ms`);
      bit.style.setProperty("--fx-size", `${big ? 3 + (i % 3) : 2 + (i % 2)}px`);
      particles.append(bit);
    }
    node.append(particles);
  }
  function decorateBoardBurst(burst, power, color) {
    const theme = standFxTheme(power);
    burst.dataset.fxTheme = theme;
    burst.dataset.power = power || "basic";
    burst.style.setProperty("--impact-color", color || "#d8e7ff");
    for (let i = 0; i < 16; i++) {
      const ray = document.createElement("i");
      ray.style.setProperty("--burst-angle", `${i * 22.5}deg`);
      ray.style.setProperty("--burst-delay", `${(i % 4) * 24}ms`);
      burst.append(ray);
    }
  }

  var jumpShape = (from, to) => {
    const file = Math.abs(from % 8 - to % 8);
    const rank = Math.abs((from >> 3) - (to >> 3));
    return file * rank === 2;
  };
  function boardMotion(before, after) {
    var _a7, _b, _c, _d, _e, _f, _g, _h, _i, _j;
    const entry = after.log[0];
    const move = entry?.moonEvent&&entry.moonEvent!=="skip" ? {...entry,power:"cMoon"} : entry?.heavenEvent ? {...entry,power:"madeInHeaven"} : entry?.gerEvent ? {...entry,power:"goldRequiem"} : entry;
    if (!before.ready || before.side !== after.side || !move || move.number !== ((_b = (_a7 = before.log[0]) == null ? void 0 : _a7.number) != null ? _b : 0) + 1) return null;
    const origins = /* @__PURE__ */ new Map();
    for (const [square2, piece] of before.board.entries()) if (piece) origins.set(piece.id, { square: square2, piece });
    const pieces = [];
    for (const [square2, piece] of after.board.entries()) {
      if (!piece) continue;
      const origin = origins.get(piece.id);
      origins.delete(piece.id);
      if (!origin) pieces.push({ piece, from: square2, to: square2, kind: "appear" });
      else if (origin.square !== square2) pieces.push({
        piece: origin.piece,
        from: origin.square,
        to: square2,
        kind: move.portal || ["recall", "zipper"].includes(move.power) ? "portal" : "glide"
      });
      else if (origin.piece.side !== piece.side) {
        pieces.push(
          { piece: origin.piece, from: square2, to: square2, kind: "dissolve" },
          { piece, from: square2, to: square2, kind: "rising" }
        );
      } else if (origin.piece.kind !== piece.kind) pieces.push({ piece: origin.piece, from: square2, to: square2, kind: "morph" });
    }
    for (const { square: square2, piece } of origins.values()) pieces.unshift({ piece, from: square2, to: square2, kind: "disappear" });
    const stand = STANDS[move.power];
    const capture = move.captured && !move.power && !move.portal;
    const [style, glyph, family] = (_c = powerMotion[move.power]) != null ? _c : move.portal ? ["portal", "", "portal"] : [];
    const color = (_d = stand == null ? void 0 : stand.color) != null ? _d : move.portal ? "#bce6ff" : "#f6edce";
    const targets = /* @__PURE__ */ new Set([move.to, move.pullTo, move.wallTo, move.gerSpawn, move.heavenDust, move.heavenSpawn]);
    if(move.moonChanged)for(const step of move.moonChanged.slice(0,8))targets.add(step.to);
    if (family && move.from !== move.to) targets.add(move.from);
    if (family === "shield") {
      if (Number.isInteger(after.shield) && after.shield >= 0) targets.add(after.shield);
      for (const square2 of (_e = after.warded) != null ? _e : []) targets.add(square2);
    }
    if (family === "jam") for (const square2 of (_f = after.jammed) != null ? _f : []) targets.add(square2);
    const effects2 = [];
    if (family) {
      for (const square2 of targets) if (Number.isInteger(square2)) {
        effects2.push({
          square: square2,
          color,
          style: move.power === "crimson" && !move.erased ? "source" : square2 === move.from && square2 !== move.to && !["portal", "time", "swap"].includes(family) ? "source" : style,
          family,
          glyph: square2 === move.to ? glyph : "",
          delay: square2 === move.from && square2 !== move.to ? 0 : move.power === "world" && move.bonus ? timeLock : (_i = (_h = powerContact[move.power]) != null ? _h : (_g = powerSounds[move.power]) == null ? void 0 : _g[3]) != null ? _i : 90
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
      if (move.castle && pieces.length === 2) {
        const rook = pieces.find((part) => part.piece.kind === "R");
        if (rook) effects2.push({ square: rook.to, color, style: "landing", delay: 175 });
      }
    }
    if (move.awaken && STANDS[move.awaken]) effects2.push({ square: move.to, color: STANDS[move.awaken].color, style: "pulse", glyph: "\u2726", delay: 190 });
    const routeEnd = (_j = move.pullTo) != null ? _j : move.to;
    const routeStart = move.pullTo === void 0 ? move.from : move.to;
    const trail = Number.isInteger(routeStart) && routeStart !== routeEnd && (family || move.captured || move.castle || move.promotion) ? { from: routeStart, to: routeEnd, color, style: move.power === "crimson" && !move.erased ? "strike" : family != null ? family : "strike" } : null;
    const wash = (move.gerEvent || move.heavenEvent ? true : move.power === "crimson" ? move.erased : ["domain", "gravity", "arise", "shadowOath"].includes(move.power)) ? { style, color } : null;
    const oldStatuses = boardStatuses(before);
    const statuses = boardStatuses(after);
    const expired = oldStatuses.flatMap(({ kind, squares }, index) => squares.filter((square2) => !statuses[index].squares.includes(square2)).map((square2) => ({ square: square2, kind })));
    const brokenShield = expired.filter((status) => status.kind === "guard").map((status) => status.square);
    const impact = capture ? { square: move.to, from: move.from } : null;
    const preparation = family && !effects2.some((effect) => effect.square === move.from && effect.style === "source") ? { square: move.from, color, style: "source", family, delay: 0 } : null;
    return { move, pieces, effects: effects2, preparation, trail, wash, family, impact, brokenShield, expired };
  }
  function coordinates(square2, side) {
    const file = square2 % 8;
    const rank = Math.floor(square2 / 8);
    return side === "b" ? [7 - file, rank] : [file, 7 - rank];
  }
  function createBoardMotion(layer, pieceImage = (piece) => "/".concat(piece.side).concat(piece.kind, ".png")) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let playing = [];
    let timer;
    function clear() {
      window.ChronoCinema?.clear(layer);
      clearTimeout(timer);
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
      const element2 = document.createElement("span");
      element2.className = name;
      element2.style.setProperty("--impact-color", color);
      layer.appendChild(element2);
      playing.push({ sprite: element2 });
      element2.addEventListener("animationend", (event) => {
        if (event.target === element2 && !event.pseudoElement) element2.remove();
      });
      return element2;
    }
    return {
      clear,
      releaseTime(square2, side, delay) {
        if (reduced.matches || document.hidden || !Number.isInteger(square2)) return;
        const release = overlay("board-wash wash-release", "#ffc969");
        const [x, y] = coordinates(square2, side);
        release.style.setProperty("--release-x", "".concat((x + 0.5) * 12.5, "%"));
        release.style.setProperty("--release-y", "".concat((y + 0.5) * 12.5, "%"));
        release.style.setProperty("--release-delay", "".concat(delay, "ms"));
      },
      play(plan, side, tiles2, playerSide = side) {
        var _a7, _b, _c;
        clear();
        window.ChronoCinema?.motion(layer, {...plan, cinemaName: STANDS[plan.move?.power||plan.move?.awaken]?.name}, side);
        if (reduced.matches || document.hidden) return;
        for (const { piece, from, to, kind } of plan.pieces) {
          const sprite = document.createElement("img");
          sprite.src = pieceImage(piece);
          sprite.alt = "";
          sprite.draggable = false;
          const jumping = kind === "glide" && (plan.family === "hop" || piece.kind === "N" && jumpShape(from, to));
          const appearance = kind === "appear" ? (_a7 = { arise: "rising", gold: "reborn" }[plan.move.power]) != null ? _a7 : kind : kind === "portal" && plan.move.power === "zipper" ? "zip" : kind;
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
          add(sprite, from, to, side, ["disappear", "dissolve"].includes(kind) ? null : (_b = tiles2[to]) == null ? void 0 : _b.image);
        }
        for (const { square: square2, kind } of plan.expired) {
          const release = document.createElement("span");
          release.className = "board-impact impact-expired expired-".concat(kind).concat(kind === "guard" ? " impact-shatter" : "");
          add(release, square2, square2, side, null);
        }
        const cues = plan.preparation ? [plan.preparation, ...plan.effects] : plan.effects;
        for (const { square: square2, color, style, family, glyph, delay } of cues) {
          const sprite = document.createElement("span");
          sprite.className = "board-impact impact-".concat(style);
          if (style === "strike" && plan.move.captured && layer.closest('[data-fame-capture="shard-capture"]') && plan.move.side === playerSide) sprite.classList.add("fame-shard-impact");
          sprite.style.setProperty("--impact-color", color);
          sprite.style.setProperty("--impact-delay", "".concat(delay != null ? delay : 0, "ms"));
          sprite.textContent = glyph != null ? glyph : "";
          const profile2 = abilityFeedback[plan.move.power];
          if (profile2 && (plan.move.power !== "crimson" || plan.move.erased)) {
            attachAbilityStrokes(sprite, profile2[5], profile2[6], style === "source");
          }
          const impact = style === "strike" && plan.impact;
          if (impact) {
            const [sx, sy] = coordinates(impact.from, side), [tx, ty] = coordinates(impact.square, side);
            sprite.style.setProperty("--strike-angle", "".concat(Math.atan2(ty - sy, tx - sx), "rad"));
          }
          if (family) sprite.dataset.family = family;
          const fxPower = plan.move.power || plan.move.awaken;
          if (fxPower) decorateStandImpact(sprite, fxPower, style === "source" ? "source" : "impact", color);
          if (impact || family && glyph) {
            sprite.dataset.family = family;
            const flecks = document.createElement("span");
            flecks.className = "impact-flecks";
            const [count, start2, sweep, width, height, distance] = (_c = powerSilhouettes[plan.move.power]) != null ? _c : [6, 19, 360, 7, 7, 64];
            flecks.style.setProperty("--shard-width", "".concat(width, "%"));
            flecks.style.setProperty("--shard-height", "".concat(height, "%"));
            flecks.style.setProperty("--shard-flight", "".concat(distance / 38, "em"));
            for (let i = 0; i < count; i++) {
              const particle = document.createElement("i");
              particle.style.setProperty("--ray", "".concat(start2 + i * (sweep / count), "deg"));
              flecks.append(particle);
            }
            sprite.append(flecks);
          }
          add(sprite, square2, square2, side, null);
        }
        const fxPower = plan.move.power || plan.move.awaken;
        const fxColor = plan.effects?.find((effect) => effect.color)?.color || plan.wash?.color || STANDS[fxPower]?.color || "#d8e7ff";
        if (fxPower) {
          const burst = overlay("stand-burst", fxColor);
          decorateBoardBurst(burst, fxPower, fxColor);
          if (standFxSignature.has(fxPower)) {
            const surface = layer.parentElement;
            if (surface) {
              surface.classList.remove("fx-board-thump");
              void surface.offsetWidth;
              surface.classList.add("fx-board-thump");
              const finishThump = (event) => {
                if (event.target !== surface || event.animationName !== "fx-board-thump") return;
                surface.classList.remove("fx-board-thump");
                surface.removeEventListener("animationend", finishThump);
              };
              surface.addEventListener("animationend", finishThump);
            }
          }
        }
        if (plan.trail) {
          const { from, to, color, style } = plan.trail;
          const [x, y] = coordinates(from, side), [endX, endY] = coordinates(to, side);
          const ribbon = overlay("board-trail trail-".concat(style), color);
          if (plan.move.power === "crimson" && plan.move.erased) ribbon.dataset.power = "crimson";
          const fxPower = plan.move.power || plan.move.awaken;
          if (fxPower) {
            ribbon.dataset.fxTheme = standFxTheme(fxPower);
            const echo = overlay("board-trail trail-afterglow", color);
            echo.dataset.fxTheme = standFxTheme(fxPower);
            echo.style.left = "".concat((x + 0.5) * 12.5, "%");
            echo.style.top = "".concat((y + 0.5) * 12.5, "%");
            echo.style.width = "".concat(Math.hypot(endX - x, endY - y) * 12.5, "%");
            echo.style.setProperty("--trail-angle", "".concat(Math.atan2(endY - y, endX - x), "rad"));
          }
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
        timer = setTimeout(clear, 900);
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
  function createGameSound(button) {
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
      button.textContent = enabled ? "\u0417\u0432\u0443\u043A \u0432\u043A\u043B." : "\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B.";
      button.setAttribute("aria-pressed", String(enabled));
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
    function playNoise(spec, level, start2, output) {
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
      const ends = start2 + spec.duration;
      tone.type = "bandpass";
      tone.Q.value = 0.77;
      tone.frequency.setValueAtTime(spec.frequency, start2);
      tone.frequency.exponentialRampToValueAtTime(spec.end, ends);
      envelope.gain.setValueAtTime(1e-3, start2);
      envelope.gain.exponentialRampToValueAtTime(Math.max(1e-3, spec.gain * level), start2 + 0.027);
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
      source.start(start2);
      source.stop(ends);
    }
    function play2(name, offset = 0) {
      var _a7, _b, _c, _d, _e;
      if (!enabled || (context == null ? void 0 : context.state) !== "running" || document.hidden) return;
      const group = ["move", "capture", "castle", "forge"].includes(name) ? "moves" : alerts.has(name) ? "alerts" : "powers";
      const gain = settings[group] / 100;
      if (!gain || name === "turn" && !settings.turn) return;
      const cinema = cinematicNoise[name];
      const pack = soundPacks[cinema ? "classic" : settings.pack];
      const output = name === "worldStop" && worldPaused ? clockBus : cinema ? master : timeFilter;
      const score = powerScore(name);
      const noise = (_b = (_a7 = cinema != null ? cinema : abilityNoise[name]) != null ? _a7 : score == null ? void 0 : score.noise) != null ? _b : name === "capture" ? captureNoise : null;
      if (noise) playNoise(noise, gain, context.currentTime + offset + noise.delay, output);
      for (const [type, startHz, endHz, duration, volume, delay] of (_d = (_c = score == null ? void 0 : score.notes) != null ? _c : effects[name]) != null ? _d : []) {
        const start2 = context.currentTime + offset + delay;
        const oscillator = context.createOscillator(), envelope = context.createGain();
        oscillator.type = (_e = pack.oscillator) != null ? _e : type;
        oscillator.frequency.setValueAtTime(startHz * pack.pitch, start2);
        oscillator.frequency.exponentialRampToValueAtTime(endHz * pack.pitch, start2 + duration);
        envelope.gain.setValueAtTime(1e-3, start2);
        envelope.gain.exponentialRampToValueAtTime(Math.max(1e-3, volume * gain * (pack.oscillator === "square" ? 0.4 : 1)), start2 + 8e-3);
        envelope.gain.exponentialRampToValueAtTime(1e-3, start2 + duration);
        oscillator.connect(envelope);
        envelope.connect(output);
        oscillator.onended = () => {
          oscillator.disconnect();
          envelope.disconnect();
        };
        oscillator.start(start2);
        oscillator.stop(start2 + duration + 0.01);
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
    button.hidden = !Audio;
    renderToggle();
    document.addEventListener("click", unlock, true);
    document.addEventListener("keydown", unlock, true);
    button.addEventListener("click", async () => {
      var _a7;
      enabled = !enabled;
      if (!enabled) (_a7 = window.speechSynthesis) == null ? void 0 : _a7.cancel();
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
        var _a7;
        const cue = moveCue(entry);
        const inMotion = animate && !document.hidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const captured = entry.captured && !entry.power && !entry.portal;
        const contact = inMotion ? captured ? captureContact / 1e3 : (_a7 = { forge: 0.105, castle: 0.09 }[cue]) != null ? _a7 : 0 : 0;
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

  // public/sound-controls.js
  function soundControls(sound2, powerCue = "time") {
    const form = document.createElement("div");
    form.className = "setup-form audio-settings";
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    async function preview(cue) {
      const state = await sound2.preview(cue);
      status.textContent = state === "muted" ? "\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D." : state === "unavailable" ? "\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0438\u0442 \u0437\u0432\u0443\u043A." : "";
    }
    const profile2 = document.createElement("label");
    const pack = document.createElement("select");
    pack.id = "sound-pack";
    for (const [id, value2] of Object.entries(soundPacks)) pack.append(new Option(value2.name, id));
    pack.value = sound2.settings.pack;
    pack.addEventListener("change", () => {
      sound2.set("pack", pack.value);
      void preview("move");
    });
    profile2.append("\u041D\u0430\u0431\u043E\u0440 \u0437\u0432\u0443\u043A\u043E\u0432", pack);
    form.append(profile2);
    for (const [key3, label, cue] of [["moves", "\u0425\u043E\u0434\u044B \u0438 \u0432\u0437\u044F\u0442\u0438\u044F", "move"], ["powers", "\u0421\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u0438 \u043F\u0440\u044B\u0436\u043A\u0438", powerCue], ["alerts", "\u0428\u0430\u0445 \u0438 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442", "check"]]) {
      const row = document.createElement("div");
      row.className = "audio-channel";
      const control2 = document.createElement("label");
      const slider = document.createElement("input");
      const caption = document.createElement("span");
      slider.type = "range";
      slider.min = "0";
      slider.max = "100";
      slider.value = sound2.settings[key3];
      caption.textContent = "".concat(label, " \xB7 ").concat(slider.value, "%");
      slider.addEventListener("input", () => {
        sound2.set(key3, Number(slider.value));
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
      control2.append(caption, slider);
      row.append(control2, demo);
      form.append(row);
    }
    const turn = document.createElement("label");
    turn.className = "deck-toggle";
    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = sound2.settings.turn;
    check.addEventListener("change", () => {
      sound2.set("turn", check.checked);
      if (check.checked) void preview("turn");
    });
    turn.append(check, "\u0421\u0438\u0433\u043D\u0430\u043B \xAB\u0442\u0432\u043E\u0439 \u0445\u043E\u0434\xBB");
    form.append(turn, status);
    return form;
  }

  // public/technique-lab.js
  var drills = [
    ["rasengan", "\u0420\u0430\u0441\u044D\u043D\u0433\u0430\u043D \u043E\u0442\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u043B\u0430\u0434\u044C\u044E", "\u041E\u0442\u0442\u043E\u043B\u043A\u043D\u0438 \u043B\u0430\u0434\u044C\u044E e4 \u043D\u0430 g4.", "d4", "e4", { d4: "wN", e4: "bR" }],
    ["chidori", "\u0420\u044B\u0432\u043E\u043A \u043F\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0439 \u043B\u0438\u043D\u0438\u0438", "\u0412\u043E\u0437\u044C\u043C\u0438 \u043F\u0435\u0448\u043A\u0443 d7 \u0441 d4.", "d4", "d7", { d4: "wN", d7: "bP" }],
    ["infinity", "\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0449\u0438\u0442", "\u041F\u0440\u0438\u043A\u0440\u043E\u0439 \u0441\u043B\u043E\u043D\u0430 f4 \u0438\u0437 d4.", "d4", "f4", { d4: "wN", f4: "wB" }],
    ["flameAlchemy", "\u041E\u0433\u043E\u043D\u044C \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438", "\u0423\u043D\u0438\u0447\u0442\u043E\u0436\u044C \u043F\u0435\u0448\u043A\u0443 g7 \u0438\u0437 d4.", "d4", "g7", { d4: "wN", g7: "bP" }],
    ["cMoon", "\u041F\u0435\u0440\u0435\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u0440\u0438\u0442\u044F\u0436\u0435\u043D\u0438\u0435", "\u0421\u0434\u0432\u0438\u043D\u044C \u043B\u0430\u0434\u044C\u044E e5 \u043D\u0430 f6.", "d4", "e5", { d4: "wN", e5: "bR" }],
    ["spring", "\u041C\u043E\u0441\u0442 \u0438\u0437 \u043F\u0435\u0448\u043A\u0438", "\u041F\u0435\u0440\u0435\u043F\u0440\u044B\u0433\u043D\u0438 \u0447\u0435\u0440\u0435\u0437 \u0441\u0432\u043E\u044E \u043F\u0435\u0448\u043A\u0443 \u0441 d4 \u043D\u0430 d6.", "d4", "d6", { d4: "wR", d5: "wP" }],
    ["retreat", "\u0411\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u044B\u0439 \u043E\u0442\u0445\u043E\u0434", "\u041E\u0442\u0432\u0435\u0434\u0438 \u043B\u0430\u0434\u044C\u044E \u0441 d5 \u043D\u0430 d3 \u0438 \u043F\u043E\u043B\u0443\u0447\u0438 \u0449\u0438\u0442.", "d5", "d3", { d5: "wR", a5: "bP" }],
    ["trail", "\u0421\u0442\u0435\u043D\u0430 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 \u0444\u0438\u0433\u0443\u0440\u044B", "\u0423\u0439\u0434\u0438 \u043B\u0430\u0434\u044C\u0451\u0439 \u043D\u0430 e4, \u043E\u0441\u0442\u0430\u0432\u0438\u0432 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u0443\u044E \u0441\u0442\u0435\u043D\u0443 \u043D\u0430 d4.", "d4", "e4", { d4: "wR", a6: "bP" }],
    ["anchor", "\u041B\u0430\u0434\u044C\u044F \u043F\u043E\u0434 \u0437\u0430\u0449\u0438\u0442\u043E\u0439", "\u041F\u0440\u0438\u043A\u0440\u043E\u0439 \u043B\u0430\u0434\u044C\u044E d4 \u043D\u0430 \u0434\u0432\u0430 \u043E\u0442\u0432\u0435\u0442\u0430. \u0412 \u0441\u0432\u043E\u0439 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u0445\u043E\u0434 \u043E\u043D\u0430 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0441\u043A\u043E\u0432\u0430\u043D\u043D\u043E\u0439.", "d4", "d4", { d4: "wR", d7: "bR" }, { d7: "world" }],
    ["relay", "\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u0437\u0430\u0440\u044F\u0434\u0430", "\u041F\u0435\u0440\u0435\u0434\u0430\u0439 \xAB\u0422\u0440\u0430\u043C\u043F\u043B\u0438\u043D\xBB \u0441\u043E\u044E\u0437\u043D\u043E\u0439 \u043F\u0435\u0448\u043A\u0435 e5.", "d4", "e5", { d4: "wR", e5: "wP" }],
    ["silence", "\u041E\u0431\u0435\u0437\u0432\u0440\u0435\u0434\u0438\u0442\u044C \u0437\u0430\u0440\u044F\u0434", "\u0421\u043D\u0438\u043C\u0438 \u0437\u0430\u0440\u044F\u0434 \u0441 \u043A\u043E\u043D\u044F f6. \u041A\u043E\u043D\u044C \u0434\u043E\u043B\u0436\u0435\u043D \u043E\u0441\u0442\u0430\u0442\u044C\u0441\u044F \u043D\u0430 f6.", "d4", "f6", { d4: "wR", f6: "bN" }, { f6: "world" }],
    ["evacuate", "\u0421\u043F\u0430\u0441\u0442\u0438 \u0441\u043B\u043E\u043D\u0430", "\u041E\u0442\u043E\u0434\u0432\u0438\u043D\u044C \u0441\u043B\u043E\u043D\u0430 \u0441 e5 \u043D\u0430 f6, \u0447\u0442\u043E\u0431\u044B \u0432\u044B\u0432\u0435\u0441\u0442\u0438 \u0435\u0433\u043E \u0441 \u043B\u0438\u043D\u0438\u0438 \u0432\u0440\u0430\u0436\u0435\u0441\u043A\u043E\u0439 \u043B\u0430\u0434\u044C\u0438.", "d4", "e5", { d4: "wR", e5: "wB", e7: "bR" }],
    ["sentry", "\u0421\u0442\u0435\u043D\u0430 \u043D\u0430 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0438", "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0437\u0430\u0441\u043B\u043E\u043D \u043D\u0430 d7 \u0432 \u0442\u0440\u0451\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445 \u043E\u0442 \u043B\u0430\u0434\u044C\u0438.", "d4", "d7", { d4: "wR", a6: "bP" }],
    ["falcon", "\u041B\u0430\u0434\u044C\u044F \u043F\u0440\u044B\u0433\u0430\u0435\u0442 \u043A\u043E\u043D\u0451\u043C", "\u0412\u043E\u0437\u044C\u043C\u0438 \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 f5 \u043F\u0440\u044B\u0436\u043A\u043E\u043C \u043B\u0430\u0434\u044C\u0438 \u0441 d4.", "d4", "f5", { d4: "wR", f5: "bP" }],
    ["latch", "\u0417\u0430\u043C\u043E\u0440\u043E\u0437\u0438\u0442\u044C \u043B\u0430\u0434\u044C\u044E \u0438\u0437\u0434\u0430\u043B\u0435\u043A\u0430", "\u0423\u0434\u0435\u0440\u0436\u0438 \u0437\u0430\u0440\u044F\u0436\u0435\u043D\u043D\u0443\u044E \u043B\u0430\u0434\u044C\u044E \u043D\u0430 d7 \u0438 \u0441\u043D\u0438\u043C\u0438 \u0435\u0451 \u0437\u0430\u0440\u044F\u0434.", "d4", "d7", { d4: "wR", d7: "bR" }, { d7: "world" }],
    ["greenLattice", "\u0414\u0432\u0435 \u0441\u0442\u0435\u043D\u044B \u043E\u0434\u043D\u0438\u043C \u0445\u043E\u0434\u043E\u043C", "\u041D\u0430\u0436\u043C\u0438 d5, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0441\u0442\u0435\u043D\u044B \u043E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043D\u0430 d5 \u0438 d6.", "d4", "d5", { d4: "wR", a6: "bP" }],
    ["prism", "\u0414\u0432\u043E\u0439\u043D\u0430\u044F \u0437\u0430\u0449\u0438\u0442\u0430", "\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u043B\u043E\u043D\u0430 e5 \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438. \u0429\u0438\u0442\u044B \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0443 \u0441\u043B\u043E\u043D\u0430 \u0438 \u043B\u0430\u0434\u044C\u0438 d4.", "d4", "e5", { d4: "wR", e5: "wB", e7: "bR" }],
    ["corridor", "\u041F\u0440\u044B\u0436\u043E\u043A \u0441 \u0437\u0430\u0441\u043B\u043E\u043D\u043E\u043C", "\u041F\u0440\u044B\u0433\u043D\u0438 \u0441 d4 \u043D\u0430 f6 \u0438 \u0437\u0430\u043A\u0440\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0443 e5 \u0441\u0442\u0435\u043D\u043E\u0439.", "d4", "f6", { d4: "wR", a6: "bP" }],
    ["gravity", "\u0417\u0430\u043F\u0440\u0435\u0442\u0438\u0442\u044C \u0442\u0435\u0445\u043D\u0438\u043A\u0438 \u0441\u043E\u0441\u0435\u0434\u044F\u043C", "\u0410\u043A\u0442\u0438\u0432\u0438\u0440\u0443\u0439 \u043A\u043E\u043B\u044C\u0446\u043E \u043D\u0430 d4, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u043F\u0440\u0435\u0442\u0438\u0442\u044C \u0442\u0435\u0445\u043D\u0438\u043A\u0438 \u0434\u0432\u0443\u0445 \u0441\u043E\u0441\u0435\u0434\u0435\u0439 \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442. \u0418\u0445 \u043E\u0431\u044B\u0447\u043D\u044B\u0435 \u0445\u043E\u0434\u044B \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B.", "d4", "d4", { d4: "wR", e4: "bN", d5: "bB" }, { e4: "world", d5: "crimson" }],
    ["world", "\u0414\u0432\u0430 \u0445\u043E\u0434\u0430 \u043E\u0434\u043D\u043E\u0433\u043E \u043A\u043E\u043D\u044F", "\u0412\u043A\u043B\u044E\u0447\u0438 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0443 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0445\u043E\u0434\u043E\u043C b1 \u2192 c3.", "b1", "c3", { b1: "wN", d5: "bQ" }, {}, {
      follow: ["c3", "d5", "\u0422\u0435\u043F\u0435\u0440\u044C \u043E\u0431\u044B\u0447\u043D\u044B\u043C \u0445\u043E\u0434\u043E\u043C \u0442\u043E\u0433\u043E \u0436\u0435 \u043A\u043E\u043D\u044F \u0432\u043E\u0437\u044C\u043C\u0438 \u0444\u0435\u0440\u0437\u044F \u043D\u0430 d5."],
      solution: "\u041F\u0435\u0440\u0432\u044B\u0439 \u0445\u043E\u0434 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B \u0432\u0440\u0435\u043C\u044F. \u0412\u0442\u043E\u0440\u043E\u0439 \u0445\u043E\u0434 \u0442\u043E\u0433\u043E \u0436\u0435 \u043A\u043E\u043D\u044F \u0437\u0430\u0431\u0440\u0430\u043B \u0444\u0435\u0440\u0437\u044F \u0434\u043E \u043E\u0442\u0432\u0435\u0442\u0430 \u0447\u0451\u0440\u043D\u044B\u0445."
    }],
    ["crimson", "\u0412\u044B\u0440\u0435\u0437\u0430\u0442\u044C \u0432\u0437\u044F\u0442\u0438\u0435", "\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u0437\u0430\u0440\u044F\u0434 \u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u044C \u043B\u0430\u0434\u044C\u044E \u043D\u0430 e4 \u043F\u043E\u0434 \u0443\u0434\u0430\u0440 \u0447\u0451\u0440\u043D\u043E\u0439 \u043B\u0430\u0434\u044C\u0438 e7.", "d4", "e4", { d4: "wR", e7: "bR", c6: "bN" }, {}, {
      solution: "\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0443 \u043E\u0441\u0442\u0430\u043B\u0438\u0441\u044C \u0445\u043E\u0434\u044B \u0431\u0435\u0437 \u0432\u0437\u044F\u0442\u0438\u044F. \u041E\u043D \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0441\u0440\u0430\u0437\u0443 \u0437\u0430\u0431\u0440\u0430\u0442\u044C \u043B\u0430\u0434\u044C\u044E \u043D\u0430 e4."
    }],
    ["platinum", "\u0423\u0434\u0430\u0440 \u0441\u043A\u0432\u043E\u0437\u044C \u0444\u0438\u0433\u0443\u0440\u0443", "\u0412\u043E\u0437\u044C\u043C\u0438 \u0441\u043B\u043E\u043D\u0430 \u043D\u0430 d6, \u043F\u0435\u0440\u0435\u043F\u0440\u044B\u0433\u043D\u0443\u0432 \u0447\u0435\u0440\u0435\u0437 \u0441\u0432\u043E\u044E \u043F\u0435\u0448\u043A\u0443 d5.", "d4", "d6", { d4: "wN", d5: "wP", d6: "bB" }],
    ["diamond", "\u041F\u0440\u0438\u043A\u0440\u044B\u0442\u044C \u0444\u0435\u0440\u0437\u044F", "\u0417\u0430\u0449\u0438\u0442\u0438 \u0444\u0435\u0440\u0437\u044F \u043D\u0430 e5 \u0430\u043B\u043C\u0430\u0437\u043D\u044B\u043C \u0449\u0438\u0442\u043E\u043C. \u041E\u0431\u0435 \u0444\u0438\u0433\u0443\u0440\u044B \u0434\u043E\u043B\u0436\u043D\u044B \u043E\u0441\u0442\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435.", "d4", "e5", { d4: "wN", e5: "wQ", e7: "bR" }],
    ["hand", "\u041F\u043E\u0434\u0442\u044F\u043D\u0443\u0442\u044C \u043F\u043E\u0434 \u0443\u0434\u0430\u0440", "\u041F\u0440\u0438\u0442\u044F\u043D\u0438 \u0447\u0451\u0440\u043D\u0443\u044E \u043B\u0430\u0434\u044C\u044E \u0441 e4 \u043D\u0430 d4 \u043F\u043E\u0434 \u0443\u0434\u0430\u0440 \u043F\u0435\u0448\u043A\u0438 c3.", "c4", "e4", { c4: "wB", c3: "wP", e4: "bR" }],
    ["d4c", "\u041E\u0431\u043C\u0435\u043D \u0447\u0435\u0440\u0435\u0437 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u0435", "\u041F\u043E\u043C\u0435\u043D\u044F\u0439 \u043A\u043E\u043D\u044F d4 \u043C\u0435\u0441\u0442\u0430\u043C\u0438 \u0441 \u043B\u0430\u0434\u044C\u0451\u0439 e5.", "d4", "e5", { d4: "wN", e5: "wR" }],
    ["zipper", "\u041F\u0440\u044B\u0436\u043E\u043A \u0447\u0435\u0440\u0435\u0437 \u043F\u0435\u0448\u043A\u0443", "\u041B\u0430\u0434\u044C\u044F d2 \u0434\u043E\u043B\u0436\u043D\u0430 \u043F\u0440\u044B\u0433\u043D\u0443\u0442\u044C \u043D\u0430 f4 \u0447\u0435\u0440\u0435\u0437 \u0437\u0430\u043D\u044F\u0442\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 e3.", "d2", "f4", { d2: "wR", e3: "wP", f7: "bQ" }],
    ["echoes", "\u0421\u043B\u043E\u043D \u043F\u043E\u0434 \u0442\u044F\u0436\u0435\u0441\u0442\u044C\u044E", "\u0423\u0434\u0435\u0440\u0436\u0438 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0433\u043E \u0447\u0451\u0440\u043D\u043E\u0433\u043E \u0441\u043B\u043E\u043D\u0430 \u043D\u0430 e5 \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u0435\u0433\u043E \u0445\u043E\u0434\u0430.", "d4", "e5", { d4: "wN", e5: "bB" }],
    ["gold", "\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u0435\u0448\u043A\u0443", "\u0412\u0435\u0440\u043D\u0438 \u0432\u0437\u044F\u0442\u0443\u044E \u0431\u0435\u043B\u0443\u044E \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 e5.", "d4", "e5", { d4: "wB", c7: "bP" }, {}, { reserve: { w: ["e2"] } }],
    ["hierophant", "\u0421\u0442\u0435\u043D\u0430 \u0441\u043F\u0430\u0441\u0430\u0435\u0442 \u043A\u043E\u0440\u043E\u043B\u044F", "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0441\u0442\u0435\u043D\u0443 \u043D\u0430 a3 \u0438 \u0437\u0430\u043A\u0440\u043E\u0439 \u043A\u043E\u0440\u043E\u043B\u044F a1 \u043E\u0442 \u0448\u0430\u0445\u0430 \u043B\u0430\u0434\u044C\u0438 a8.", "b3", "a3", { b3: "wN", a8: "bR" }],
    ["shadow", "\u041C\u0438\u043C\u043E \u0437\u0430\u0441\u043B\u043E\u043D\u0430", "\u041F\u0440\u044B\u0433\u043D\u0438 \u0441\u043B\u043E\u043D\u043E\u043C \u0441 d4 \u043D\u0430 d6 \u0447\u0435\u0440\u0435\u0437 \u0441\u0432\u043E\u044E \u043F\u0435\u0448\u043A\u0443 d5.", "d4", "d6", { d4: "wB", d5: "wP" }],
    ["smoke", "\u0428\u0430\u0433 \u043F\u043E\u0434 \u043F\u0440\u0438\u043A\u0440\u044B\u0442\u0438\u0435\u043C", "\u0423\u0439\u0434\u0438 \u043B\u0430\u0434\u044C\u0451\u0439 \u0441 d4 \u043D\u0430 e5. \u0414\u044B\u043C\u043E\u0432\u0430\u044F \u043F\u043E\u0434\u043C\u0435\u043D\u0430 \u0438\u0434\u0451\u0442 \u043F\u043E \u0434\u0438\u0430\u0433\u043E\u043D\u0430\u043B\u0438 \u0438 \u0434\u0430\u0451\u0442 \u0449\u0438\u0442.", "d4", "e5", { d4: "wR", e7: "bR" }],
    ["shadowSwap", "\u041F\u043E\u0434\u043C\u0435\u043D\u0430 \u0447\u0435\u0440\u0435\u0437 \u043A\u043B\u0435\u0442\u043A\u0443", "\u041F\u043E\u043C\u0435\u043D\u044F\u0439 \u0441\u043B\u043E\u043D\u0430 d4 \u043C\u0435\u0441\u0442\u0430\u043C\u0438 \u0441 \u043A\u043E\u043D\u0451\u043C f4.", "d4", "f4", { d4: "wB", f4: "wN" }],
    ["recall", "\u0412\u043E\u0437\u0432\u0440\u0430\u0442 \u043D\u0430 \u0441\u0442\u0430\u0440\u0442", "\u0412\u0435\u0440\u043D\u0438 \u043B\u0430\u0434\u044C\u044E \u0441 d4 \u043D\u0430 \u0435\u0451 \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 h1.", "d4", "h1", { d4: "wR", b7: "bP" }, {}, { origins: { d4: "h1" } }],
    ["repulsion", "\u0421\u0431\u0438\u0442\u044C \u0441 \u043B\u0438\u043D\u0438\u0438", "\u0412\u044B\u0442\u043E\u043B\u043A\u043D\u0438 \u0447\u0451\u0440\u043D\u043E\u0433\u043E \u043A\u043E\u043D\u044F \u0441 e4 \u043D\u0430 f4. \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043D\u0430 d4.", "d4", "e4", { d4: "wR", e4: "bN" }],
    ["domain", "\u0429\u0438\u0442 \u0434\u043B\u044F \u0434\u0432\u043E\u0438\u0445", "\u041E\u0442\u043A\u0440\u043E\u0439 \u0434\u043E\u043C\u0435\u043D \u043D\u0430 d4, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0438\u043A\u0440\u044B\u0442\u044C \u043B\u0430\u0434\u044C\u044E e4 \u0438 \u0441\u043B\u043E\u043D\u0430 d5.", "d4", "d4", { d4: "wN", e4: "wR", d5: "wB" }],
    ["mirror", "\u0423\u043A\u0440\u0430\u0441\u0442\u044C \u0447\u0443\u0436\u043E\u0439 \u0445\u043E\u0434", "\u0412\u043E\u0437\u044C\u043C\u0438 \xABKING CRIMSON\xBB \u0443 \u0441\u043B\u043E\u043D\u0430 \u043D\u0430 f5. \u0424\u0438\u0433\u0443\u0440\u044B \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u0441\u0432\u043E\u0438\u0445 \u043A\u043B\u0435\u0442\u043A\u0430\u0445.", "e4", "f5", { e4: "wN", f5: "bB" }, { f5: "crimson" }],
    ["reforge", "\u041F\u0435\u0448\u043A\u0430 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043A\u043E\u043D\u0451\u043C", "\u041F\u0440\u0435\u0432\u0440\u0430\u0442\u0438 \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 e5 \u0432 \u043A\u043E\u043D\u044F. \u041E\u043D\u0430 \u0434\u043E\u043B\u0436\u043D\u0430 \u043E\u0441\u0442\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u0442\u043E\u0439 \u0436\u0435 \u043A\u043B\u0435\u0442\u043A\u0435.", "d4", "e5", { d4: "wR", e5: "wP" }],
    ["stone", "\u0414\u0432\u0435 \u0437\u0430\u043F\u0440\u0435\u0442\u043D\u044B\u0435 \u043A\u043B\u0435\u0442\u043A\u0438", "\u0421\u043E\u0437\u0434\u0430\u0439 \u043F\u0440\u0435\u0433\u0440\u0430\u0434\u0443 \u043D\u0430 d5 \u0438 d6. \u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0432\u044B\u0431\u0435\u0440\u0438 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 d5.", "d4", "d5", { d4: "wR", e7: "bP" }],
    ["stormVault", "\u0413\u0440\u043E\u0437\u043E\u0432\u043E\u0439 \u043F\u0440\u044B\u0436\u043E\u043A", "\u041F\u0440\u044B\u0433\u043D\u0438 \u043B\u0430\u0434\u044C\u0451\u0439 \u0441 d4 \u043D\u0430 f5 \u0438 \u043F\u043E\u043B\u0443\u0447\u0438 \u0449\u0438\u0442.", "d4", "f5", { d4: "wR", f7: "bR" }],
    ["moonSeal", "\u041B\u0443\u043D\u043D\u0430\u044F \u043F\u0435\u0447\u0430\u0442\u044C", "\u041E\u0441\u0442\u0430\u0432\u044C \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u043D\u0430 b4 \u0438 \u043F\u043E\u0441\u0442\u0430\u0432\u044C \u0441\u0442\u0435\u043D\u0443 \u043D\u0430 a6, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u043A\u0440\u044B\u0442\u044C\u0441\u044F \u043E\u0442 \u0448\u0430\u0445\u0430.", "b4", "a6", { b4: "wN", a8: "bR" }],
    ["arise", "\u0422\u0435\u043D\u0435\u0432\u043E\u0439 \u0432\u044B\u0437\u043E\u0432", "\u041F\u0440\u0438\u0437\u043E\u0432\u0438 \u0432\u0437\u044F\u0442\u0443\u044E \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 f5. \u041D\u043E\u0441\u0438\u0442\u0435\u043B\u044C \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043D\u0430 d4.", "d4", "f5", { d4: "wN", g6: "bP" }, {}, { reserve: { w: ["e2"] } }],
    ["shadowOath", "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u044C", "\u041E\u0431\u0440\u0430\u0442\u0438 \u043F\u0435\u0448\u043A\u0443 \u043D\u0430 e4 \u0432 \u0441\u0432\u043E\u044E \u0442\u0435\u043D\u044C. \u041E\u043D\u0430 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043D\u0430 \u0442\u043E\u0439 \u0436\u0435 \u043A\u043B\u0435\u0442\u043A\u0435.", "d4", "e4", { d4: "wN", e4: "bP", c4: "bP", b5: "bB" }]
  ];
  drills.push(...[["madeInHeaven","MADE IN HEAVEN · контрплей","Активируй MADE IN HEAVEN: d4 → d7. Рывок на три пустые клетки вперёд по прямой. Король не участвует, пешка не выходит на последнюю горизонталь. Ответ: перекрой линию или атакуй клетку приземления.","d4","d7",{"d4":"wB","g7":"bR"},{},{"solution":"Ответ соперника: Ладья g7 берёт носителя после рывка.","counter":{"from":54,"to":51,"activate":false}}],["whitesnake","WHITESNAKE · контрплей","Активируй WHITESNAKE: d4 → e4. На один ответ отключи технику соседнего по прямой заряженного противника. Щит защищает. Обычные ходы цели остаются доступны. Ответ: отойди либо возьми носителя.","d4","e4",{"d4":"wB","e4":"bR"},{"e4":"world"},{"solution":"Ответ соперника: Заряженная ладья всё ещё может взять носителя обычным ходом.","counter":{"from":28,"to":27,"activate":false}}],["softWet","SOFT & WET · контрплей","Активируй SOFT & WET: d4 → e5. Сдвинь соседнюю по диагонали фигуру противника на одну клетку по горизонтали: сначала вправо по доске, если нельзя — влево. Щит и король защищены. Ответ: уйди с диагонали или закрой боковые клетки.","d4","e5",{"d4":"wB","e5":"bR","d8":"bR"},{},{"solution":"Ответ соперника: Вторая ладья берёт носителя по открытой линии.","counter":{"from":59,"to":27,"activate":false}}],["kageBunshin","KAGE BUNSHIN · контрплей","Активируй KAGE BUNSHIN: d4 → e5. Шагни на пустую диагональную клетку, оставив временный заслон на прежней. Король не участвует. Ответ: обойди двойника; он исчезнет после ответа.","d4","e5",{"d4":"wR","e8":"bR"},{},{"solution":"Ответ соперника: Противник атакует новую клетку, обходя заслон.","counter":{"from":60,"to":36,"activate":false}}],["kawarimi","KAWARIMI · контрплей","Активируй KAWARIMI: d4 → d6. Обменяй носителя с союзной пешкой через одну пустую клетку по прямой. Король не участвует; пешка не может оказаться на крайней горизонтали. Ответ: перекрой промежуток или атакуй носителя после обмена.","d4","d6",{"d4":"wB","d6":"wP","g6":"bR"},{},{"solution":"Ответ соперника: Ладья берёт носителя на новом месте.","counter":{"from":46,"to":43,"activate":false}}],["sharingan","SHARINGAN · контрплей","Активируй SHARINGAN: d4 → d4. Только атакованный некоролевский носитель может потратить ход на щит до конца ответа. Ответ: усили давление на другую фигуру или дождись исчезновения щита.","d4","d4",{"d4":"wB","d8":"bR","c2":"wP","c7":"bR"},{},{"solution":"Ответ соперника: Пока носитель защищён, соперник атакует другую фигуру.","counter":{"from":50,"to":10,"activate":false}}],["domainExpansion","DOMAIN EXPANSION · контрплей","Активируй DOMAIN EXPANSION: d4 → d4. Отключи способности всех соседних по прямой заряженных противников на один ответ. Их обычные ходы остаются. Щит защищает. Ответ: обычный ход, отступление или взятие носителя.","d4","d4",{"d4":"wB","e4":"bR","d5":"bN"},{"e4":"world","d5":"diamond"},{"solution":"Ответ соперника: Обычное взятие носителя остаётся доступным.","counter":{"from":28,"to":27,"activate":false}}],["blackFlash","BLACK FLASH · контрплей","Активируй BLACK FLASH: d4 → d5. Активируй при обычном легальном взятии пешки некоролевской фигурой; получи щит до конца ответа. Ответ: не подставляй пешку или атакуй другую фигуру.","d4","d5",{"d4":"wR","d5":"bP","c2":"wP","c7":"bR"},{},{"solution":"Ответ соперника: Щит носителя не защищает другие фигуры.","counter":{"from":50,"to":10,"activate":false}}],["boogieWoogie","BOOGIE WOOGIE · контрплей","Активируй BOOGIE WOOGIE: d4 → e4. Обменяйся местами с соседней по прямой вражеской пешкой без взятия. Короли и щиты защищены, пешки не переходят на крайние горизонтали. Ответ: атакуй клетку, куда попал носитель.","d4","e4",{"d4":"wB","e4":"bP","e8":"bR"},{},{"solution":"Ответ соперника: Ладья берёт перемещённого носителя.","counter":{"from":60,"to":28,"activate":false}}],["transmutation","TRANSMUTATION · контрплей","Активируй TRANSMUTATION: d4 → e4. Преобразуй соседнего по прямой союзного коня в слона или слона в коня. Материал сохраняется, заряд носителя тратится. Ответ: атакуй новую фигуру или смени линию атаки.","d4","e4",{"d4":"wB","e4":"wN","e8":"bR"},{},{"solution":"Ответ соперника: Ладья берёт превращённого союзника.","counter":{"from":60,"to":28,"activate":false}}],["philosopherStone","PHILOSOPHER'S STONE · контрплей","Активируй PHILOSOPHER'S STONE: d4 → f6. Защити союзную пешку в двух клетках по диагонали, если промежуток пуст. Щит действует до следующего ответа включительно (3 полухода). Ответ: перекрой диагональ или атакуй другую фигуру.","d4","f6",{"d4":"wB","f6":"wP","d8":"bR"},{},{"solution":"Ответ соперника: Щит пешки не защищает носителя.","counter":{"from":59,"to":27,"activate":false}}],["deconstruction","DECONSTRUCTION · контрплей","Активируй DECONSTRUCTION: d4 → d5. Шагни на соседнюю по прямой клетку вражеского временного заслона и сними его. Король не участвует; постоянные стены арены не затронуты. Ответ: контролируй клетку за заслоном.","d4","d5",{"d4":"wB","d8":"bR"},{},{"barrier":{"square":35,"side":"b","solid":true},"solution":"Ответ соперника: ладья берёт носителя на открытой клетке d5.","counter":{"from":59,"to":35,"activate":false}}],["killerQueen","KILLER QUEEN · контрплей","Активируй KILLER QUEEN: d4 → d5. Сними соседнюю по прямой незащищённую вражескую пешку, не перемещая носителя. Короли и щиты защищены. Ответ: защищай пешку другой фигурой или атакуй носителя.","d4","d5",{"d4":"wB","d5":"bP","e4":"bR"},{},{"solution":"Ответ соперника: Ладья берёт носителя после применения.","counter":{"from":28,"to":27,"activate":false}}],["purpleHaze","PURPLE HAZE · контрплей","Активируй PURPLE HAZE: d4 → d4. На один ответ обездвижь соседние по диагонали вражеские пешки без щита. Другие фигуры и короли не затронуты. Ответ: используй другую фигуру.","d4","d4",{"d4":"wB","e5":"bP","c5":"bP","d8":"bR"},{},{"solution":"Ответ соперника: Ладья берёт носителя, пока пешки скованы.","counter":{"from":59,"to":27,"activate":false}}],["bitesTheDust","BITES THE DUST · контрплей","Активируй BITES THE DUST: d4 → e4. Верни соседнего союзника на его исходную клетку, если она свободна. Короли не участвуют; пешки не возвращаются на крайние горизонтали. Ответ: контролируй исходную клетку.","d4","e4",{"d4":"wB","e4":"wN","g8":"bR"},{},{"origins":{"e4":"g1"},"solution":"Ответ соперника: Ладья берёт союзника на его исходной клетке.","counter":{"from":62,"to":6,"activate":false}}],["goldRequiem","GOLD EXPERIENCE REQUIEM · контрплей","Активируй GOLD EXPERIENCE REQUIEM: d4 → e4. Верни к нулю потраченный заряд соседней союзной пешки: она снова сможет пробудиться на новом ходе, но не получает готовый стенд. Ответ: атакуй пешку до нового пробуждения.","d4","e4",{"d4":"wB","e4":"wP","e8":"bR"},{},{"spent":["e4"],"solution":"Ответ соперника: Ладья берёт пешку до её нового пробуждения.","counter":{"from":60,"to":28,"activate":false}}],["kamui","KAMUI · контрплей","Активируй KAMUI: d4 → g7. Переместись на три клетки по диагонали, если на пути есть фигура и клетка назначения пуста. Не для короля; пешка не выходит на край. Ответ: контролируй место выхода.","d4","g7",{"d4":"wR","e5":"wP","g8":"bR"},{},{"solution":"Ответ соперника: Ладья забирает носителя в точке выхода.","counter":{"from":62,"to":54,"activate":false}}],["amaterasu","AMATERASU · контрплей","Активируй AMATERASU: d4 → f6. Сковывай вражескую пешку в двух клетках по диагонали на два ответа, если промежуток свободен. Щит защищает. Ответ: закрыть диагональ или использовать другие фигуры.","d4","f6",{"d4":"wB","f6":"bP","d8":"bR"},{},{"solution":"Ответ соперника: Ладья атакует носителя вместо заблокированной пешки.","counter":{"from":59,"to":27,"activate":false}}],["cleave","CLEAVE · контрплей","Активируй CLEAVE: d4 → e5. Некоролевский носитель (не пешка) может взять соседнего по диагонали незащищённого коня или слона, если обычный ход туда недоступен. Ответ: защищай лёгкие фигуры.","d4","e5",{"d4":"wR","e5":"bN","c2":"wP","c8":"bR"},{},{"solution":"Ответ соперника: Противник отвечает взятием другой фигуры.","counter":{"from":58,"to":10,"activate":false}}],["cursedSpeech","СТОЙ · контрплей","Активируй СТОЙ: d4 → d6. На один ответ обездвижь вражеского коня в двух клетках по прямой, если промежуток пуст. Щит защищает. Ответ: используй другую фигуру или убери коня с линии заранее.","d4","d6",{"d4":"wB","d6":"bN","e4":"bR"},{},{"solution":"Ответ соперника: Ладья берёт носителя, не используя скованного коня.","counter":{"from":28,"to":27,"activate":false}}]]);
  var LESSONS = drills.map(([power, name, goal, from, to, pieces, charges = {}, extras = {}]) => {
    const first = { from: squareIndex(from), to: squareIndex(to), activate: true, goal, ...(extras.counter ? {reply: extras.counter} : {}) };
    const steps = [first];
    if (extras.follow) {
      const [start2, end2, instruction] = extras.follow;
      steps.push({ from: squareIndex(start2), to: squareIndex(end2), activate: false, goal: instruction });
    }
    return { ...first, power, name, pieces, charges, steps, ability: STANDS[power], ...extras };
  });
  const gerLesson=LESSONS.find(l=>l.power==="goldRequiem");
  Object.assign(gerLesson,{name:"GOLD EXPERIENCE REQUIEM · Возвращение к нулю",goal:"Сыграй королём a1 → b1. Чёрная ладья попытается взять пешку d4. GER обнулит её ход.",from:squareIndex("a1"),to:squareIndex("b1"),activate:false,pieces:{d4:"wP",f3:"wN",d7:"bR"},charges:{f3:"goldRequiem"},spent:[],solution:"Пешка остаётся d4, ладья возвращается d7; очередь белых, осталось 2 заряда. Контрплей: истощить заряды или отключить носителя.",steps:[{from:squareIndex("a1"),to:squareIndex("b1"),activate:false,goal:"Король a1 → b1; наблюдай автоматическое обнуление взятия.",reply:{from:squareIndex("d7"),to:squareIndex("d4"),activate:false}}]});
  const heavenLesson=LESSONS.find(l=>l.power==="madeInHeaven");
  Object.assign(heavenLesson,{name:"MADE IN HEAVEN · Ускорение времени",goal:"Шестой ход: слон d4 → e5 → f6. Затем чёрная ладья ответит g7 → g6.",from:squareIndex("d4"),to:squareIndex("e5"),activate:false,pieces:{d4:"wB",g7:"bR"},charges:{d4:"madeInHeaven"},solution:"Два обычных хода одной фигурой. Контрплей: шах, блокировка пути или отключение носителя.",steps:[{from:squareIndex("d4"),to:squareIndex("e5"),activate:false,goal:"Шестой ход: слон d4 → e5."},{from:squareIndex("e5"),to:squareIndex("f6"),activate:false,goal:"Ускорение: той же фигурой e5 → f6.",reply:{from:squareIndex("g7"),to:squareIndex("g6"),activate:false}}]});
  const kiraLesson=LESSONS.find(l=>l.power==="killerQueen");
  Object.assign(kiraLesson,{name:"KILLER QUEEN · Первая и вторая бомба",goal:"Выбери KILLER QUEEN d4, включи технику и поставь SHEER HEART ATTACK на e5. Чёрная пешка с6 попадёт на скрытую клетку c5.",from:squareIndex("d4"),to:squareIndex("e5"),activate:true,pieces:{d4:"wN",c6:"bP",f6:"bQ"},charges:{d4:"killerQueen"},kira:{w:{mine:squareIndex("c5"),armed:true,rewinds:2,sheerUsed:false,tank:null,fate:null}},solution:"Скрытая клетка отменяет ход пешки; видимый преследователь достигает ферзя f6. Ответ: обходить известную опасную клетку, двигать ценную фигуру, ставить щиты или отключить носителя.",steps:[{from:squareIndex("d4"),to:squareIndex("e5"),activate:true,goal:"Запусти SHEER HEART ATTACK на e5.",reply:{from:squareIndex("c6"),to:squareIndex("c5"),activate:false}}]});
  const dustLesson=LESSONS.find(l=>l.power==="bitesTheDust");
  Object.assign(dustLesson,{name:"BITES THE DUST · Откат",goal:"Король a1 → b1. Чёрная ладья возьмёт белую ладью d4. Два полухода откатятся.",from:squareIndex("a1"),to:squareIndex("b1"),activate:false,pieces:{d4:"wR",f3:"wN",d7:"bR"},charges:{f3:"bitesTheDust"},passive:true,solution:"Две позиции отменены. После повторного хода короля атакующая ладья исчезнет; заряд 1/2. Контрплей: истощить два заряда, защитить атакующую фигуру или отключить носителя.",steps:[{from:squareIndex("a1"),to:squareIndex("b1"),activate:false,goal:"Король a1 → b1, наблюдай откат.",reply:{from:squareIndex("d7"),to:squareIndex("d4"),activate:false}},{from:squareIndex("a1"),to:squareIndex("b1"),activate:false,goal:"Повтори ход: срабатывает записанная судьба ладьи."}]});
  const platinumLesson=LESSONS.find(l=>l.power==="platinum");
  Object.assign(platinumLesson,{name:"STAR PLATINUM: THE WORLD · Скрытое время",goal:"Активируй STAR PLATINUM: конь b1 → c3, затем c3 → d5. Чёрные попытаются сделать ход по старой доске.",from:squareIndex("b1"),to:squareIndex("c3"),activate:true,pieces:{b1:"wN",d5:"bN",f6:"bP"},charges:{b1:"platinum"},solution:"Два хода за один раунд, захват d5 скрыт до ответа. Если соперник выбрал исчезнувшую фигуру, он теряет ход вне шаха. Ответ: расходуй четыре заряда, отключай носителя, сохраняй безопасные ходы.",steps:[{from:squareIndex("b1"),to:squareIndex("c3"),activate:true,goal:"Включи остановку времени и перемести коня на c3."},{from:squareIndex("c3"),to:squareIndex("d5"),activate:false,goal:"Второй ход: c3 → d5.",reply:{from:squareIndex("d5"),to:squareIndex("f4"),activate:false}}]});
  const crimsonLesson=LESSONS.find(l=>l.power==="crimson");
  Object.assign(crimsonLesson,{name:"KING CRIMSON · EPITAPH",goal:"EPITAPH видит e7 → e4. Активируй KING CRIMSON ходом d4 → d3; взятие белой пешки не состоится. Затем выбери d3 → d4.",from:squareIndex("d4"),to:squareIndex("d3"),activate:true,pieces:{d4:"wR",e4:"wP",e7:"bR"},charges:{d4:"crimson"},solution:"Пешка сохранена, намерение соперника израсходовано, остались два заряда. Контрплей: тихое намерение, шах или отключение носителя.",steps:[{from:squareIndex("d4"),to:squareIndex("d3"),activate:true,goal:"Вырежи опасное намерение e7 → e4.",revDelta:2},{from:squareIndex("d3"),to:squareIndex("d4"),activate:false,goal:"В мире остаётся только результат. Верни ладью на d4."}]});
  LESSONS.push({power:"tuskAct4",name:"TUSK ACT 4 · Урок №5",goal:"Активируй коня d4 → f3, затем направь вращение на f8, сквозь пешку f6.",from:squareIndex("d4"),to:squareIndex("f3"),activate:true,pieces:{d4:"wN",f6:"bP",f8:"bR",g6:"bP"},charges:{d4:"tuskAct4"},ability:STANDS.tuskAct4,solution:"Конь остаётся f3, ладья снята, на f8 появляется воронка. Ответ: обходи воронку, закрывай линию не пешкой или отключай носителя.",steps:[{from:squareIndex("d4"),to:squareIndex("f3"),activate:true,goal:"Заряд коня: d4 → f3."},{from:squareIndex("f3"),to:squareIndex("f8"),activate:true,goal:"Chumimi~in! Выбери ладью f8.",reply:{from:squareIndex("g6"),to:squareIndex("g5"),activate:false}}]});
  const moonLesson=LESSONS.find(l=>l.power==="cMoon");
  Object.assign(moonLesson,{name:"C-MOON · Вектор гравитации",goal:"Активируй коня d4 → f3, затем выбери направление к A. Белый король на a1.",from:squareIndex("d4"),to:squareIndex("f3"),activate:true,pieces:{d4:"wN",e5:"bR"},charges:{d4:"cMoon"},solution:"Все фигуры скользят к A до препятствия. Контрплей: атака по диагонали или конём, отключение носителя. Наклон не должен оставлять своего короля под шахом.",steps:[{from:squareIndex("d4"),to:squareIndex("f3"),activate:true,goal:"Включи C-MOON и сделай ход d4 → f3."},{from:squareIndex("a1"),to:squareIndex("a4"),activate:true,goal:"Выбери ← К A в панели гравитации."}]});
  const diamondLesson=LESSONS.find(l=>l.power==="diamond");
  Object.assign(diamondLesson,{name:"CRAZY DIAMOND · Восстановление",goal:"Выбери носителя d4 и ладью e5. Верни ладью на e2, откуда она пришла.",from:squareIndex("d4"),to:squareIndex("e5"),activate:true,pieces:{d4:"wB",e5:"bR",g6:"bP"},charges:{d4:"diamond"},diamond:{records:{[squareIndex("e5")]:squareIndex("e2")}},solution:"Ладья возвращается на e2. Осталось два заряда. Ответ: займи предыдущую клетку, отключи носителя или вынуди защищать короля.",steps:[{from:squareIndex("d4"),to:squareIndex("e5"),activate:true,goal:"DORARARARA! Верни ладью на e2.",reply:{from:squareIndex("g6"),to:squareIndex("g5"),activate:false}}]});
  function lessonMatch(lesson) {
    var _a7;
    const board2 = Array(64).fill(null);
    for (const [square2, [side, kind]] of Object.entries({ a1: "wK", h7: "bK", ...lesson.pieces })) {
      const id = squareIndex(square2);
      board2[id] = { side, kind, id: ((_a7 = lesson.origins) == null ? void 0 : _a7[square2]) ? squareIndex(lesson.origins[square2]) : id, moved: true, stand: lesson.charges[square2], ...(lesson.spent?.includes(square2) ? {spent:true} : {}) };
    }
    if(lesson.power!=="goldRequiem"&&!lesson.passive) board2[lesson.from].stand = lesson.power;
    const reserve = lesson.reserve && Object.fromEntries(Object.entries(lesson.reserve).map(([side, files]) => [side, files.map(squareIndex)]));
    return newMatch({ board: board2, turn: "w", halfmove: 0, reserve, techniqueRules: lesson.power==="diamond"?10:lesson.power==="cMoon"?9:lesson.power==="tuskAct4"?8:lesson.power==="crimson"?7:lesson.power==="platinum"?6:["killerQueen","bitesTheDust"].includes(lesson.power)?5:lesson.power==="madeInHeaven"?4:lesson.power==="goldRequiem"?3:2, ...(lesson.power==="crimson"?{crimson:{charges:{w:3,b:3},plans:{b:{from:squareIndex("e7"),to:squareIndex("e4"),id:squareIndex("e7")}}}}:{}), ...(lesson.power==="madeInHeaven"?{heaven:{w:5,b:5,reset:false}}:{}), ...(lesson.kira?{kira:lesson.kira}:{}), ...(lesson.diamond?{diamond:lesson.diamond}:{}), ...(lesson.barrier ? {barrier:lesson.barrier} : {}) });
  }

  // public/daily-tactics.js
  var dayMs = 864e5;
  var positions = [
    {
      power: "world",
      name: "\u0424\u0435\u0440\u0437\u044C \u0432 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u043E\u043C \u0432\u0440\u0435\u043C\u0435\u043D\u0438",
      goal: "\u0412\u043E\u0437\u044C\u043C\u0438 \u0444\u0435\u0440\u0437\u044F \u043D\u0430 d5 \u043A\u043E\u043D\u0451\u043C b1, \u043F\u043E\u043A\u0430 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u0435\u0442 \u043E\u0442\u0432\u0435\u0442. \u041F\u0440\u044B\u0433\u043D\u0438 \u0447\u0435\u0440\u0435\u0437 c3.",
      moves: [["b1", "c3"], ["c3", "d5", "\u0412\u0440\u0435\u043C\u044F \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u043E\u0441\u044C. \u0412\u043E\u0437\u044C\u043C\u0438 \u0444\u0435\u0440\u0437\u044F \u043E\u0431\u044B\u0447\u043D\u044B\u043C \u0445\u043E\u0434\u043E\u043C \u0442\u043E\u0433\u043E \u0436\u0435 \u043A\u043E\u043D\u044F."]],
      pieces: { b1: "wN", d5: "bQ" },
      solution: "\u041F\u0435\u0440\u0432\u044B\u0439 \u043F\u0440\u044B\u0436\u043E\u043A \u043E\u0441\u0442\u0430\u0432\u0438\u043B \u0445\u043E\u0434 \u0431\u0435\u043B\u044B\u043C. \u0412\u0442\u043E\u0440\u043E\u0439 \u0445\u043E\u0434 \u0442\u043E\u0433\u043E \u0436\u0435 \u043A\u043E\u043D\u044F \u0437\u0430\u0431\u0440\u0430\u043B \u0444\u0435\u0440\u0437\u044F."
    },
    {
      power: "diamond",
      name: "\u041B\u0430\u0434\u044C\u044F \u043F\u043E\u0434 \u043F\u0440\u0438\u0446\u0435\u043B\u043E\u043C",
      goal: "\u0417\u0430\u0449\u0438\u0442\u0438 \u043B\u0430\u0434\u044C\u044E e5 \u0449\u0438\u0442\u043E\u043C. \u0427\u0451\u0440\u043D\u0430\u044F \u043B\u0430\u0434\u044C\u044F \u043F\u0440\u044F\u043C\u043E \u043D\u0430\u0434 \u043D\u0435\u0439 \u0433\u043E\u0442\u043E\u0432\u0430 \u0432\u0437\u044F\u0442\u044C \u0435\u0451 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u043C \u0445\u043E\u0434\u043E\u043C.",
      moves: [["f4", "e5"]],
      pieces: { f4: "wN", e5: "wR", e8: "bR" },
      solution: "\u041A\u043E\u043D\u044C \u0434\u0430\u043B \u0449\u0438\u0442 \u043B\u0430\u0434\u044C\u0435 \u043D\u0430 e5. \u041E\u043D\u0430 \u043E\u0441\u0442\u0430\u043B\u0430\u0441\u044C \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 \u0438 \u0437\u0430\u0449\u0438\u0449\u0435\u043D\u0430 \u043D\u0430 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u0445\u043E\u0434 \u0447\u0451\u0440\u043D\u044B\u0445."
    },
    {
      power: "hand",
      name: "\u041B\u0430\u0434\u044C\u044F \u0432 \u043B\u043E\u0432\u0443\u0448\u043A\u0435",
      goal: "\u041F\u043E\u0434\u0442\u044F\u043D\u0438 \u0447\u0451\u0440\u043D\u0443\u044E \u043B\u0430\u0434\u044C\u044E e4 \u043D\u0430 d4, \u043F\u043E\u0434 \u0443\u0434\u0430\u0440 \u0431\u0435\u043B\u043E\u0439 \u043F\u0435\u0448\u043A\u0438 c3.",
      moves: [["c4", "e4"]],
      pieces: { c4: "wB", c3: "wP", e4: "bR" },
      solution: "THE HAND \u043F\u0440\u0438\u0442\u044F\u043D\u0443\u043B \u043B\u0430\u0434\u044C\u044E \u043D\u0430 d4. \u0422\u0435\u043F\u0435\u0440\u044C \u0431\u0435\u043B\u0430\u044F \u043F\u0435\u0448\u043A\u0430 \u0435\u0451 \u0430\u0442\u0430\u043A\u0443\u0435\u0442."
    },
    {
      power: "zipper",
      name: "\u041F\u0440\u044B\u0436\u043E\u043A \u0447\u0435\u0440\u0435\u0437 \u0441\u0432\u043E\u044E \u043F\u0435\u0448\u043A\u0443",
      goal: "\u041F\u0435\u0440\u0435\u043F\u0440\u044B\u0433\u043D\u0438 \u043B\u0430\u0434\u044C\u0451\u0439 \u0447\u0435\u0440\u0435\u0437 \u043F\u0435\u0448\u043A\u0443 e3 \u0438 \u043D\u0430\u043F\u0430\u0434\u0438 \u043D\u0430 \u0447\u0451\u0440\u043D\u043E\u0433\u043E \u0444\u0435\u0440\u0437\u044F f7.",
      moves: [["d2", "f4"]],
      pieces: { d2: "wR", e3: "wP", f7: "bQ" },
      solution: "\u041C\u043E\u043B\u043D\u0438\u044F \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u043B\u0430 \u043B\u0430\u0434\u044C\u044E \u043D\u0430 f4. \u041E\u0442\u0442\u0443\u0434\u0430 \u043E\u043D\u0430 \u0430\u0442\u0430\u043A\u0443\u0435\u0442 \u0444\u0435\u0440\u0437\u044F \u043F\u043E \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438."
    },
    {
      power: "hierophant",
      name: "\u0421\u0442\u0435\u043D\u0430 \u043F\u0440\u043E\u0442\u0438\u0432 \u0448\u0430\u0445\u0430",
      goal: "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u0443\u044E \u0441\u0442\u0435\u043D\u0443 \u043D\u0430 a3, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u0440\u043E\u043B\u044F \u043E\u0442 \u0447\u0451\u0440\u043D\u043E\u0439 \u043B\u0430\u0434\u044C\u0438 \u043D\u0430 a8.",
      moves: [["b3", "a3"]],
      pieces: { b3: "wN", a8: "bR" },
      solution: "\u0421\u0442\u0435\u043D\u0430 \u043D\u0430 a3 \u043F\u0440\u0435\u0440\u0432\u0430\u043B\u0430 \u043B\u0438\u043D\u0438\u044E \u043B\u0430\u0434\u044C\u0438. \u0411\u0435\u043B\u044B\u0439 \u043A\u043E\u0440\u043E\u043B\u044C \u0432\u044B\u0448\u0435\u043B \u0438\u0437-\u043F\u043E\u0434 \u0448\u0430\u0445\u0430."
    },
    {
      power: "mirror",
      name: "\u0427\u0443\u0436\u043E\u0439 \u0437\u0430\u043F\u0430\u0441 \u0432\u0440\u0435\u043C\u0435\u043D\u0438",
      goal: "\u0417\u0430\u0431\u0435\u0440\u0438 KING CRIMSON \u0443 \u0447\u0451\u0440\u043D\u043E\u0433\u043E \u0441\u043B\u043E\u043D\u0430 f5 \u0438 \u043E\u0441\u0442\u0430\u0432\u044C \u043E\u0431\u0435 \u0444\u0438\u0433\u0443\u0440\u044B \u043D\u0430 \u043C\u0435\u0441\u0442\u0435.",
      moves: [["e4", "f5"]],
      pieces: { e4: "wN", f5: "bB" },
      charges: { f5: "crimson" },
      solution: "\u0427\u0451\u0440\u043D\u044B\u0439 \u0441\u043B\u043E\u043D \u043F\u043E\u0442\u0435\u0440\u044F\u043B \u0437\u0430\u0440\u044F\u0434. \u0411\u0435\u043B\u044B\u0439 \u043A\u043E\u043D\u044C \u0441\u043C\u043E\u0436\u0435\u0442 \u043E\u0434\u0438\u043D \u0440\u0430\u0437 \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C KING CRIMSON."
    },
    {
      power: "crimson",
      name: "\u0425\u043E\u0434 \u0431\u0435\u0437 \u043E\u0442\u0432\u0435\u0442\u0430 \u0441\u043E \u0432\u0437\u044F\u0442\u0438\u0435\u043C",
      goal: "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u043B\u0430\u0434\u044C\u044E \u043D\u0430 e4 \u043F\u043E\u0434 \u0443\u0434\u0430\u0440 \u0447\u0451\u0440\u043D\u043E\u0439 \u043B\u0430\u0434\u044C\u0438 e7. \u041F\u0440\u0438\u043C\u0435\u043D\u0438 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C, \u0447\u0442\u043E\u0431\u044B \u0447\u0451\u0440\u043D\u044B\u0435 \u043D\u0435 \u0441\u043C\u043E\u0433\u043B\u0438 \u0432\u0437\u044F\u0442\u044C \u0435\u0451 \u0432 \u043E\u0442\u0432\u0435\u0442.",
      moves: [["d4", "e4"]],
      pieces: { d4: "wR", e7: "bR", c6: "bN" },
      solution: "\u041D\u0430 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0438\u0439 \u0445\u043E\u0434 \u0443 \u0447\u0451\u0440\u043D\u044B\u0445 \u043E\u0441\u0442\u0430\u043B\u0438\u0441\u044C \u043E\u0431\u044B\u0447\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u044F \u0431\u0435\u0437 \u0432\u0437\u044F\u0442\u0438\u044F. \u041B\u0430\u0434\u044C\u044E \u043D\u0430 e4 \u0432\u0437\u044F\u0442\u044C \u043D\u0435\u043B\u044C\u0437\u044F."
    }
  ];
  var tactics = positions.map(({ moves, charges = {}, ...position }) => {
    const steps = moves.map(([from, to, copy], index) => ({
      from: squareIndex(from),
      to: squareIndex(to),
      activate: index === 0,
      goal: copy != null ? copy : position.goal
    }));
    return { ...position, steps, charges, from: steps[0].from, ability: STANDS[position.power] };
  });
  function dailyTactic(at = Date.now(), daysBack = 0) {
    const day = Math.floor(at / dayMs) - daysBack;
    const date = new Date(day * dayMs).toISOString().slice(0, 10);
    const index = (day % tactics.length + tactics.length) % tactics.length;
    return { date, drill: tactics[index] };
  }

  // public/game-feats.js
  var center = RESONANCE_SQUARES;
  var moved = (event, kind) => {
    var _a7;
    return ((_a7 = event.piece) == null ? void 0 : _a7.kind) === kind;
  };
  var win = (event) => event.winner === event.side;
  var feats = [
    ["first-capture", "\u041F\u0435\u0440\u0432\u043E\u0435 \u0432\u0437\u044F\u0442\u0438\u0435", "\u0412\u043E\u0437\u044C\u043C\u0438 \u043B\u044E\u0431\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443.", (e) => {
      var _a7;
      return !!((_a7 = e.move) == null ? void 0 : _a7.captured);
    }],
    ["take-queen", "\u0424\u0435\u0440\u0437\u044C \u043F\u043E\u0434 \u0443\u0434\u0430\u0440\u043E\u043C", "\u0412\u043E\u0437\u044C\u043C\u0438 \u0444\u0435\u0440\u0437\u044F.", (e) => {
      var _a7;
      return ((_a7 = e.move) == null ? void 0 : _a7.captured) === "Q";
    }],
    ["take-rook", "\u0411\u0430\u0448\u043D\u044F \u043F\u0430\u043B\u0430", "\u0412\u043E\u0437\u044C\u043C\u0438 \u043B\u0430\u0434\u044C\u044E.", (e) => {
      var _a7;
      return ((_a7 = e.move) == null ? void 0 : _a7.captured) === "R";
    }],
    ["power-capture", "\u0423\u0434\u0430\u0440 \u0442\u0435\u0445\u043D\u0438\u043A\u043E\u0439", "\u0412\u043E\u0437\u044C\u043C\u0438 \u0444\u0438\u0433\u0443\u0440\u0443 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C\u044E.", (e) => {
      var _a7;
      return !!(((_a7 = e.move) == null ? void 0 : _a7.power) && e.move.captured);
    }],
    ["take-charged", "\u041E\u0445\u043E\u0442\u0430 \u0437\u0430 \u0437\u0430\u0440\u044F\u0434\u043E\u043C", "\u0412\u043E\u0437\u044C\u043C\u0438 \u0444\u0438\u0433\u0443\u0440\u0443 \u0441 \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u043C \u0437\u0430\u0440\u044F\u0434\u043E\u043C.", (e) => {
      var _a7, _b;
      return !!(((_a7 = e.move) == null ? void 0 : _a7.captured) && ((_b = e.target) == null ? void 0 : _b.stand));
    }],
    ["awaken", "\u041F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u0435", "\u041F\u0440\u043E\u0431\u0443\u0434\u0438 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u043E\u0431\u044B\u0447\u043D\u044B\u043C \u0445\u043E\u0434\u043E\u043C.", (e) => {
      var _a7;
      return !!((_a7 = e.move) == null ? void 0 : _a7.awaken);
    }],
    ["trophy-awaken", "\u0422\u0440\u043E\u0444\u0435\u0439\u043D\u0430\u044F \u0438\u0441\u043A\u0440\u0430", "\u0420\u0430\u0437\u0431\u0443\u0434\u0438 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u0432\u0437\u044F\u0442\u0438\u0435\u043C \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \xAB\u041F\u0435\u0440\u0432\u044B\u0439 \u0442\u0440\u043E\u0444\u0435\u0439\xBB.", (e) => {
      var _a7;
      return e.rule === "trophy" && !!(((_a7 = e.move) == null ? void 0 : _a7.awaken) && e.move.captured);
    }],
    ["portal", "\u0421 \u0434\u0440\u0443\u0433\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B", "\u041F\u0440\u043E\u0439\u0434\u0438 \u0447\u0435\u0440\u0435\u0437 \u043F\u0430\u0440\u043D\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B.", (e) => {
      var _a7;
      return !!((_a7 = e.move) == null ? void 0 : _a7.portal);
    }],
    ["recruit", "\u0412 \u0431\u043E\u0439 \u0438\u0437 \u0440\u0435\u0437\u0435\u0440\u0432\u0430", "\u0412\u044B\u0441\u0442\u0430\u0432\u044C \u043F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u043D\u0430 \u0434\u043E\u0441\u043A\u0443.", (e) => {
      var _a7;
      return !!((_a7 = e.move) == null ? void 0 : _a7.recruit);
    }],
    ["recruit-knight", "\u0412\u0441\u0430\u0434\u043D\u0438\u043A \u0438\u0437 \u0440\u0435\u0437\u0435\u0440\u0432\u0430", "\u0412\u044B\u0441\u0442\u0430\u0432\u044C \u043A\u043E\u043D\u044F \u0438\u0437 \u043F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0439.", (e) => {
      var _a7;
      return ((_a7 = e.move) == null ? void 0 : _a7.recruit) === "N";
    }],
    ["castle-short", "\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u043F\u0435\u0440\u0435\u0435\u0437\u0434", "\u0421\u0434\u0435\u043B\u0430\u0439 \u043A\u043E\u0440\u043E\u0442\u043A\u0443\u044E \u0440\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0443.", (e) => {
      var _a7;
      return ((_a7 = e.move) == null ? void 0 : _a7.castle) && e.move.to > e.move.from;
    }],
    ["castle-long", "\u0414\u043B\u0438\u043D\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0435\u0437\u0434", "\u0421\u0434\u0435\u043B\u0430\u0439 \u0434\u043B\u0438\u043D\u043D\u0443\u044E \u0440\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0443.", (e) => {
      var _a7;
      return ((_a7 = e.move) == null ? void 0 : _a7.castle) && e.move.to < e.move.from;
    }],
    ["knight-promotion", "\u041F\u0435\u0448\u043A\u0430 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043A\u043E\u043D\u0451\u043C", "\u041F\u0440\u0435\u0432\u0440\u0430\u0442\u0438 \u043F\u0435\u0448\u043A\u0443 \u0432 \u043A\u043E\u043D\u044F.", (e) => {
      var _a7;
      return ((_a7 = e.move) == null ? void 0 : _a7.promotion) === "N";
    }],
    ["rook-promotion", "\u041F\u0435\u0448\u043A\u0430 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u043B\u0430\u0434\u044C\u0451\u0439", "\u041F\u0440\u0435\u0432\u0440\u0430\u0442\u0438 \u043F\u0435\u0448\u043A\u0443 \u0432 \u043B\u0430\u0434\u044C\u044E.", (e) => {
      var _a7;
      return ((_a7 = e.move) == null ? void 0 : _a7.promotion) === "R";
    }],
    ["bishop-promotion", "\u041F\u0435\u0448\u043A\u0430 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0441\u043B\u043E\u043D\u043E\u043C", "\u041F\u0440\u0435\u0432\u0440\u0430\u0442\u0438 \u043F\u0435\u0448\u043A\u0443 \u0432 \u0441\u043B\u043E\u043D\u0430.", (e) => {
      var _a7;
      return ((_a7 = e.move) == null ? void 0 : _a7.promotion) === "B";
    }],
    ["queen-promotion", "\u041F\u0435\u0448\u043A\u0430 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0444\u0435\u0440\u0437\u0451\u043C", "\u041F\u0440\u0435\u0432\u0440\u0430\u0442\u0438 \u043F\u0435\u0448\u043A\u0443 \u0432 \u0444\u0435\u0440\u0437\u044F.", (e) => {
      var _a7;
      return ((_a7 = e.move) == null ? void 0 : _a7.promotion) === "Q";
    }],
    ["pawn-center", "\u0417\u0430\u044F\u0432\u043A\u0430 \u043D\u0430 \u0446\u0435\u043D\u0442\u0440", "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u043F\u0435\u0448\u043A\u0443 \u0432 \u0446\u0435\u043D\u0442\u0440.", (e) => {
      var _a7;
      return moved(e, "P") && center.includes((_a7 = e.move) == null ? void 0 : _a7.to);
    }],
    ["knight-center", "\u041A\u043E\u043D\u044C \u0432 \u0446\u0435\u043D\u0442\u0440\u0435", "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u043A\u043E\u043D\u044F \u0432 \u0446\u0435\u043D\u0442\u0440.", (e) => {
      var _a7;
      return moved(e, "N") && center.includes((_a7 = e.move) == null ? void 0 : _a7.to);
    }],
    ["edge-knight", "\u041A\u043E\u043D\u044C \u043D\u0430 \u043A\u0440\u0430\u044E", "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u043A\u043E\u043D\u044F \u043D\u0430 a4 \u0438\u043B\u0438 h5.", (e) => {
      var _a7;
      return moved(e, "N") && [squareIndex("a4"), squareIndex("h5")].includes((_a7 = e.move) == null ? void 0 : _a7.to);
    }],
    ["escape-check", "\u0418\u0437-\u043F\u043E\u0434 \u0448\u0430\u0445\u0430", "\u041E\u0442\u0432\u0435\u0442\u044C \u043D\u0430 \u0448\u0430\u0445 \u0442\u0430\u043A, \u0447\u0442\u043E\u0431\u044B \u0442\u0432\u043E\u0439 \u043A\u043E\u0440\u043E\u043B\u044C \u043E\u043A\u0430\u0437\u0430\u043B\u0441\u044F \u0432\u043D\u0435 \u0448\u0430\u0445\u0430.", (e) => !!(e.move && e.escapedCheck)],
    ["give-check", "\u041F\u0435\u0440\u0432\u044B\u0439 \u0448\u0430\u0445", "\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0443 \u0448\u0430\u0445.", (e) => !!(e.move && e.givesCheck)],
    ["mate", "\u041C\u0430\u0442", "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 \u043C\u0430\u0442\u043E\u043C.", (e) => win(e) && e.reason === "mate"],
    ["summit", "\u041A\u043E\u0440\u043E\u043B\u044C \u0434\u043E\u0448\u0451\u043B", "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 \u0437\u0430\u0445\u0432\u0430\u0442\u043E\u043C \u0446\u0435\u043D\u0442\u0440\u0430.", (e) => win(e) && e.reason === "summit"],
    ["race", "\u0424\u0438\u043D\u0438\u0448 \u043F\u0435\u0448\u043A\u0438", "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 \u0433\u043E\u043D\u043A\u0443 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435\u043C.", (e) => win(e) && e.reason === "race"],
    ["checks", "\u0422\u0440\u0435\u0442\u0438\u0439 \u0448\u0430\u0445", "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 \u0442\u0440\u0435\u043C\u044F \u0448\u0430\u0445\u0430\u043C\u0438.", (e) => win(e) && e.reason === "checks"],
    ["bastion", "\u0411\u0435\u0437 \u0431\u0430\u0441\u0442\u0438\u043E\u043D\u043E\u0432", "\u0412\u044B\u0438\u0433\u0440\u0430\u0439 \u0432\u0437\u044F\u0442\u0438\u0435\u043C \u0434\u0432\u0443\u0445 \u0431\u0430\u0441\u0442\u0438\u043E\u043D\u043E\u0432.", (e) => win(e) && e.reason === "bastion"],
    ["draw-repeat", "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442\u0441\u044F", "\u0414\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u0440\u0442\u0438\u044E \u0434\u043E \u043D\u0438\u0447\u044C\u0435\u0439 \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u0438\u0435\u043C \u043F\u043E\u0437\u0438\u0446\u0438\u0438.", (e) => e.reason === "repeat"]
  ];
  var GAME_FEATS = [
    ...feats.map(([id, name, goal, earned]) => ({ id, name, goal, earned })),
    ...Object.entries(STANDS).map(([id, ability]) => ({
      id: "cast-" + id,
      name: ability.name,
      goal: "\u041F\u0440\u0438\u043C\u0435\u043D\u0438 \u044D\u0442\u0443 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u0432 \u043F\u0430\u0440\u0442\u0438\u0438.",
      earned: (e) => {
        var _a7;
        return ((_a7 = e.move) == null ? void 0 : _a7.power) === id;
      }
    }))
  ];
  function featsAfterTurn(before, after) {
    var _a7, _b, _c;
    const side = after.side;
    const last = after.log[0];
    const move = (last == null ? void 0 : last.side) === side && (!after.teams || last.teamSeat === after.teams.self) && last.number === ((_b = (_a7 = before.log[0]) == null ? void 0 : _a7.number) != null ? _b : 0) + 1 ? last : null;
    const result = before.result ? null : after.result;
    if (!move && !result) return [];
    const event = {
      side,
      move,
      piece: before.board[move == null ? void 0 : move.from],
      target: before.board[move == null ? void 0 : move.to],
      rule: (_c = after.rule) == null ? void 0 : _c.id,
      winner: result == null ? void 0 : result.winner,
      reason: result == null ? void 0 : result.reason,
      escapedCheck: before.canMove && before.check != null && (after.turn !== side || after.check == null),
      givesCheck: after.turn !== side && after.check != null
    };
    return GAME_FEATS.filter((feat) => feat.earned(event));
  }

  // public/expedition.js
  var missions = [
    { name: "\u0417\u0430\u0431\u0440\u0430\u0442\u044C \u043C\u0430\u044F\u043A", goal: "reach", squares: ["d5"], limit: 6, pieces: { g1: "wK", c3: "wN", e2: "wB", a2: "wR", d3: "wP", g8: "bK", f6: "bN", d7: "bR", e6: "bP", c6: "bB" }, hero: "c3", rival: "f6" },
    { name: "\u041F\u0435\u0440\u0435\u0445\u0432\u0430\u0442 \u0434\u043E\u0437\u043E\u0440\u043D\u043E\u0433\u043E", goal: "capture", squares: ["e5"], limit: 6, pieces: { g1: "wK", f3: "wN", d2: "wR", c4: "wB", f2: "wP", g8: "bK", e5: "bN", e7: "bR", g7: "bB", h6: "bP" }, hero: "f3", rival: "e7" },
    { name: "\u0423\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u0443", goal: "hold", squares: ["b4", "f4"], limit: 8, pieces: { a1: "wK", b2: "wR", d3: "wN", c2: "wB", b3: "wP", h8: "bK", c7: "bR", g6: "bB", e7: "bN", f6: "bP" }, hero: "d3", rival: "e7" },
    { name: "\u0410\u0440\u043A\u0430 \u043D\u0430\u0434 \u0443\u0449\u0435\u043B\u044C\u0435\u043C", goal: "reach", squares: ["f6"], limit: 6, pieces: { a1: "wK", d4: "wR", c3: "wB", g3: "wN", h8: "bK", b7: "bR", f7: "bN", e6: "bP" }, hero: "d4", rival: "f7", walls: ["d5", "e4"] },
    { name: "\u0413\u043E\u043D\u0435\u0446 \u0441 \u043F\u0435\u0447\u0430\u0442\u044C\u044E", goal: "capture", squares: ["d6"], limit: 7, pieces: { h1: "wK", e3: "wN", b2: "wR", e4: "wB", a3: "wP", a8: "bK", d6: "bB", f7: "bR", c7: "bP", g6: "bN" }, hero: "e4", rival: "g6" },
    { name: "\u0424\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0435 \u0432\u043E\u0440\u043E\u0442\u0430", goal: "hold", squares: ["d4", "e5"], limit: 8, pieces: { h1: "wK", d2: "wR", f3: "wN", g2: "wB", e3: "wP", a8: "bK", d8: "bR", c7: "bB", f7: "bN", f6: "bP" }, hero: "f3", rival: "f7", walls: ["c4", "f5"] }
  ];
  var contracts = [
    { name: "\u041E\u0442\u0437\u0432\u0443\u043A \u0441\u0442\u0435\u043D", player: "trail", opponent: "sentry" },
    { name: "\u0417\u0430\u0440\u044F\u0434 \u043D\u0430\u043F\u0440\u043E\u043A\u0430\u0442", player: "relay", opponent: "anchor" },
    { name: "\u0414\u0432\u0430 \u0449\u0438\u0442\u0430", player: "prism", opponent: "latch" },
    { name: "\u0428\u0430\u0433 \u0447\u0435\u0440\u0435\u0437 \u043F\u0443\u0441\u0442\u043E\u0442\u0443", player: "corridor", opponent: "smoke" },
    { name: "\u0412\u044B\u0442\u0430\u0449\u0438\u0442\u044C \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430", player: "evacuate", opponent: "repulsion" },
    { name: "\u0420\u044B\u0432\u043E\u043A \u0438\u0437 \u043E\u043A\u043E\u043F\u0430", player: "shadow", opponent: "greenLattice" }
  ];
  function expeditionRoute(seed) {
    const first = seed % 2, second = 2 + Math.floor(seed / 2) % 2, finale = 4 + Math.floor(seed / 4) % 2;
    return [first, second, finale].map((index, chapter) => {
      const offer = (seed + chapter * 3) % contracts.length;
      return { ...missions[index], offers: [contracts[offer], contracts[(offer + 1 + chapter) % contracts.length]] };
    });
  }
  function riskyRoute(run, chapter) {
    const alternate = expeditionRoute((run.seed ^ 1 << chapter) >>> 0)[chapter];
    return run.route.map((mission, index) => index === chapter ? { ...alternate, limit: alternate.limit - 1, risky: true } : mission);
  }
  function expeditionHeroSaved(mission, match) {
    return match.position.board.some((piece) => (piece == null ? void 0 : piece.side) === "w" && piece.id === squareIndex(mission.hero));
  }
  function expeditionDate(now = /* @__PURE__ */ new Date()) {
    const date = now.toISOString().slice(0, 10);
    let seed = 0;
    for (const digit of date.replace(/-/g, "")) seed = seed * 31 + Number(digit) >>> 0;
    return { date, seed };
  }
  function expeditionMatch(mission, contract) {
    const board2 = Array(64).fill(null);
    for (const [square2, [side, kind]] of Object.entries(mission.pieces)) {
      const id = squareIndex(square2);
      board2[id] = { side, kind, id, moved: true };
    }
    board2[squareIndex(mission.hero)].stand = contract.player;
    board2[squareIndex(mission.rival)].stand = contract.opponent;
    const match = newMatch({
      board: board2,
      turn: "w",
      halfmove: 0,
      arena: mission.walls ? { id: "maze", walls: mission.walls.map(squareIndex) } : void 0
    });
    return {
      ...match,
      config: { mode: "classic", source: "workshop", rule: "none", arena: mission.walls ? "maze" : "ordinary" },
      expedition: { goal: mission.goal, squares: mission.squares.map(squareIndex) }
    };
  }
  function expeditionGoal(match) {
    const { expedition: { goal, squares }, position: { board: board2 } } = match;
    if (goal === "capture") return !board2.some((piece) => (piece == null ? void 0 : piece.id) === squares[0]);
    return squares.every((square2) => {
      var _a7;
      return ((_a7 = board2[square2]) == null ? void 0 : _a7.side) === "w" && board2[square2].kind !== "K";
    });
  }
  function expeditionMarkers(mission, match) {
    const targets = mission.squares.map(squareIndex);
    if (mission.goal !== "capture") return targets;
    return [match.position.board.findIndex((piece) => (piece == null ? void 0 : piece.id) === targets[0])].filter((square2) => square2 >= 0);
  }
  function expeditionResult(match, moves, limit) {
    var _a7;
    if (expeditionGoal(match) || ((_a7 = match.result) == null ? void 0 : _a7.winner) === "w") return { winner: "w", reason: "expedition_goal" };
    if (match.result) return { winner: "b", reason: "expedition_lost" };
    if (moves >= limit) return { winner: "b", reason: "expedition_limit" };
    return void 0;
  }
  function expeditionDescription(mission, match) {
    if (mission.goal === "capture") {
      const wanted = squareIndex(mission.squares[0]);
      const location2 = match ? match.position.board.findIndex((piece) => (piece == null ? void 0 : piece.id) === wanted) : wanted;
      return location2 < 0 ? "\u0414\u043E\u0437\u043E\u0440\u043D\u044B\u0439 \u0432\u0437\u044F\u0442." : "\u0412\u043E\u0437\u044C\u043C\u0438 \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u043D\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443. \u0421\u0435\u0439\u0447\u0430\u0441 \u043E\u043D\u0430 \u043D\u0430 ".concat(squareName(location2), ".");
    }
    const cells = mission.squares.join(" \u0438 ");
    return mission.goal === "hold" ? "\u0417\u0430\u0439\u043C\u0438 \u043E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E ".concat(cells, " \u0434\u0432\u0443\u043C\u044F \u0441\u0432\u043E\u0438\u043C\u0438 \u0444\u0438\u0433\u0443\u0440\u0430\u043C\u0438. \u041A\u043E\u0440\u043E\u043B\u044C \u043D\u0435 \u0437\u0430\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F.") : "\u0417\u0430\u0439\u043C\u0438 \u043A\u043B\u0435\u0442\u043A\u0443 ".concat(cells, " \u043B\u044E\u0431\u043E\u0439 \u0441\u0432\u043E\u0435\u0439 \u0444\u0438\u0433\u0443\u0440\u043E\u0439, \u043A\u0440\u043E\u043C\u0435 \u043A\u043E\u0440\u043E\u043B\u044F.");
  }
  function contractDetails(contract) {
    return [STANDS[contract.player], STANDS[contract.opponent]];
  }
  function expeditionCheckpoint(run) {
    var _a7;
    return {
      version: 1,
      seed: run.seed,
      date: run.date,
      chapter: run.chapter,
      routeMask: run.routeMask,
      contract: run.route[run.chapter].offers.indexOf(run.contract),
      baseTotal: run.baseTotal,
      baseEscorts: run.baseEscorts,
      retries: (_a7 = run.retries) != null ? _a7 : 0,
      journal: run.journal
    };
  }
  function restoreExpedition(raw) {
    if ((raw == null ? void 0 : raw.version) !== 1 || !Number.isInteger(raw.seed) || raw.seed < 0 || raw.seed >= 2 ** 32 || ![0, 1, 2].includes(raw.chapter) || ![0, 1].includes(raw.contract) || ![0, 2, 4, 6].includes(raw.routeMask) || raw.routeMask >= 2 << raw.chapter || !Number.isSafeInteger(raw.baseTotal) || raw.baseTotal < 0 || !Number.isInteger(raw.baseEscorts) || raw.baseEscorts < 0 || raw.baseEscorts > raw.chapter || !Number.isSafeInteger(raw.retries) || raw.retries < 0 || !Array.isArray(raw.journal) || raw.journal.length > 32) return null;
    if (raw.date !== void 0) {
      const date = new Date(raw.date);
      if (typeof raw.date !== "string" || !Number.isFinite(date.getTime()) || raw.routeMask) return null;
      const daily = expeditionDate(date);
      if (daily.date !== raw.date || daily.seed !== raw.seed) return null;
    }
    const { seed, chapter } = raw;
    let route = expeditionRoute(seed);
    for (let i = 1; i <= chapter; i++) {
      if (raw.routeMask & 1 << i) route = riskyRoute({ route, seed }, i);
    }
    const mission = route[chapter];
    const contract = mission.offers[raw.contract];
    let match = expeditionMatch(mission, contract);
    let moves = 0, result;
    const journal = [];
    for (const action of raw.journal) {
      if (!action || result) return null;
      const { from, to, promotion, activate } = action;
      moves += Number(match.position.turn === "w");
      const move = { from, to, promotion, activate: activate === true };
      match = play(match, move, () => 1);
      if (!match) return null;
      journal.push(move);
      result = expeditionResult(match, moves, mission.limit);
    }
    if ((result == null ? void 0 : result.winner) === "w" && chapter === route.length - 1) return null;
    const escorts = raw.baseEscorts + Number((result == null ? void 0 : result.winner) === "w" && expeditionHeroSaved(mission, match));
    return {
      run: { ...raw, route, contract, journal, moves, total: raw.baseTotal + moves, escorts },
      match: result ? { ...match, result } : match
    };
  }

  // src/http.js
  var codePattern = /^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$/;

  // public/game-navigation.js
  var expeditionCheckpointKey = "chrono-expedition-checkpoint-v1";
  function normalizeRoomCode(input) {
    const code = input.trim().toUpperCase().replace(/[\s-]/g, "");
    return codePattern.test(code) ? code : "";
  }
  function gameInvitation(input, mode = "arena") {
    var _a7, _b;
    const code = normalizeRoomCode(input);
    if (code) return { code, mode };
    try {
      const url = new URL(input.trim());
      if (!["https:", "http:", "chronogambit:"].includes(url.protocol)) return null;
      const rift = normalizeRoomCode((_a7 = url.searchParams.get("rift")) != null ? _a7 : "");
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
    var _a7;
    const tone = !result.winner ? "draw" : side ? result.winner === side ? "win" : "loss" : result.winner;
    const title = { draw: "\u041D\u0438\u0447\u044C\u044F", win: "\u041F\u043E\u0431\u0435\u0434\u0430", loss: "\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435", w: "\u0411\u0435\u043B\u044B\u0435 \u043F\u043E\u0431\u0435\u0434\u0438\u043B\u0438", b: "\u0427\u0451\u0440\u043D\u044B\u0435 \u043F\u043E\u0431\u0435\u0434\u0438\u043B\u0438" }[tone];
    const detail = (_a7 = counts[result.reason]) != null ? _a7 : "\u041F\u0430\u0440\u0442\u0438\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430";
    const playedOut = ["mate", "summit", "race", "checks", "bastion", "stalemate", "quiet", "bare", "repeat", "limit"].includes(result.reason);
    let finalMove = "";
    if (playedOut && Number.isInteger(move == null ? void 0 : move.to)) {
      finalMove = "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0445\u043E\u0434 \xB7 ".concat(moveSummary(move));
    }
    return { tone, title, detail, finalMove };
  }
  function moveSummary(move) {
    var _a7;
    if (!Number.isInteger(move == null ? void 0 : move.to)) return "";
    const to = squareName(move.to);
    const path = Number.isInteger(move.from) && move.from !== move.to ? "".concat(squareName(move.from), " ").concat(move.captured ? "\xD7" : "\u2192", " ").concat(to) : to;
    const action = move.castle ? "\u0420\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430" : move.promotion ? "".concat(path, " = ").concat(move.promotion) : move.recruit ? "\u041F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \xB7 ".concat(to) : path;
    return [action, (_a7 = STANDS[move.power]) == null ? void 0 : _a7.name].filter(Boolean).join(" \xB7 ");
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
  var dayMs2 = 864e5;
  var firstDay = Date.parse("2026-11-26") / dayMs2;
  var progressKey = "chrono-rift-trials-v1";
  function riftDate(at = Date.now(), daysBack = 0) {
    return new Date(Math.floor(at / dayMs2) * dayMs2 - daysBack * dayMs2).toISOString().slice(0, 10);
  }
  function dayIndex(date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return -1;
    const parsed = Date.parse(date);
    return Number.isFinite(parsed) && riftDate(parsed) === date ? parsed / dayMs2 - firstDay : -1;
  }
  function weeklyArchiveDate() {
    const now = Date.now();
    for (let offset = 0; offset < riftPuzzleCycle.length; offset++) {
      const date = riftDate(now, offset);
      const index = dayIndex(date);
      if (index >= 0 && riftPuzzleCycle[index % riftPuzzleCycle.length][5]) return date;
    }
    return riftDate(now);
  }
  function readRiftProgress(storage) {
    var _a7;
    try {
      return Object.fromEntries(Object.entries((_a7 = JSON.parse(storage.getItem(progressKey))) != null ? _a7 : {}).filter(([date, rank]) => dayIndex(date) >= 0 && date <= riftDate() && [1, 2, 3].includes(rank)));
    } catch {
      return {};
    }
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
  function readWeeklyTactics(storage, now = Date.now()) {
    try {
      const saved = JSON.parse(storage.getItem(key2));
      if ((saved == null ? void 0 : saved.week) === utcWeek(now) && Array.isArray(saved.done)) return new Set(saved.done);
    } catch {
    }
    return /* @__PURE__ */ new Set();
  }
  function completeWeeklyTactic(storage, id, now = Date.now()) {
    if (!weeklyTactics.some((task) => task.id === id)) return;
    const done = readWeeklyTactics(storage, now);
    if (!done.has(id)) seasonStamp(storage, "week-" + utcWeek(now) + "-" + id, new Date(now).toISOString().slice(0, 10));
    done.add(id);
    try {
      storage.setItem(key2, JSON.stringify({ week: utcWeek(now), done: [...done] }));
    } catch {
    }
  }
  function techniqueWeeklyTactic(move) {
    if ((move == null ? void 0 : move.escapedCheck) && ["hierophant", "sentry", "moonSeal", "greenLattice", "trail", "corridor"].includes(move.power)) return "shelter";
    return null;
  }

  const techniqueGroups = {
    era: {name: "Эра пробуждения · новые", ids: ["tuskAct4","madeInHeaven","whitesnake","softWet","kageBunshin","kawarimi","sharingan","domainExpansion","blackFlash","boogieWoogie","transmutation","philosopherStone","deconstruction","killerQueen","purpleHaze","bitesTheDust","goldRequiem","kamui","amaterasu","cleave","cursedSpeech"]},
    tempo: {name: "Темп и взятия", ids: ["world", "crimson", "platinum", "falcon", "chidori", "flameAlchemy"]},
    shields: {name: "Щиты", ids: ["diamond", "smoke", "domain", "retreat", "anchor", "prism", "infinity", "stormVault"]},
    barriers: {name: "Стены и заслоны", ids: ["hierophant", "stone", "trail", "sentry", "greenLattice", "corridor", "moonSeal"]},
    movement: {name: "Перемещение", ids: ["hand", "d4c", "zipper", "shadow", "shadowSwap", "recall", "repulsion", "spring", "retreat", "evacuate", "corridor", "rasengan", "cMoon", "stormVault"]},
    disabling: {name: "Блокировки", ids: ["echoes", "crimson", "latch", "silence", "gravity"]},
    conversion: {name: "Призыв, превращения и заряды", ids: ["shadowOath", "arise", "gold", "reforge", "mirror", "relay"]}
  };
  function techniqueProgress(done) {
    const completed = LESSONS.filter(x => done.has(x.power)).length;
    return {completed, total: LESSONS.length, next: LESSONS.findIndex(x => !done.has(x.power))};
  }
  function filterTechniques({query = "", group = "all", progress = "all", ranked = false} = {}, done = new Set()) {
    const normalize = value => String(value ?? "").toLocaleLowerCase("ru").replace(/ё/g, "е");
    const words = normalize(query).trim().split(/\s+/).filter(Boolean);
    const ids = techniqueGroups[group]?.ids ?? Object.keys(STANDS);
    return [...new Set(ids)].filter(id => {
      const a = STANDS[id];
      if (!a || (ranked && !RANKED_CORE.includes(id))) return false;
      if (progress === "done" && !done.has(id) || progress === "todo" && done.has(id)) return false;
      return words.every(w => normalize([id, a.name, a.power, a.copy, abilityInstructions(id, ["killerQueen","bitesTheDust"].includes(id)?5:2, 1)].join(" ")).includes(w));
    });
  }
  // public/app.js
  var $ = (id) => document.getElementById(id);
  var board = $("board");
  var table = $("table");
  var modal = $("modal");
  var motion = createBoardMotion($("board-motion"));
  var sound = createGameSound($("sound"));
  var boardDefaults = {
    theme: "default",
    atmosphere: "classic",
    pieces: "original",
    frame: "classic",
    markers: "dots",
    lightColor: "#b39c7e",
    darkColor: "#46595a",
    targets: true,
    coordinates: true,
    last: true,
    motion: true,
    fullHistory: false,
    size: "normal",
    confirmMove: false,
    promotion: "pick",
    randomSkin: false,
    leftHand: false,
    landscape: true,
    scale: "standard",
    outlines: false,
    speech: false,
    lightMode: false,
    coach: false,
    phoneBar: true,
    dragMoves: true,
    vibration: true
  };
  var boardPrefs = boardDefaults;
  var flipped = false;
  var lessonState = null;
  var botUndo = [];
  var powerPreview = null;
  var historyMove = null;
  var lastExpiry = "";
  var lessonEffect = null;
  try {
    boardPrefs = { ...boardDefaults, ...JSON.parse(localStorage.getItem("chrono-board-v1") || "{}") };
  } catch {
  }
  var lessonDone = /* @__PURE__ */ new Set();
  var expedition = null;
  var expeditionRecords = {};
  var savedExpedition = null;
  try {
    savedExpedition = restoreExpedition(JSON.parse(localStorage.getItem(expeditionCheckpointKey)));
  } catch {
  }
  var _a;
  try {
    expeditionRecords = (_a = JSON.parse(localStorage.getItem("chrono-expedition-v1") || "{}")) != null ? _a : {};
  } catch {
  }
  try {
    lessonDone = new Set(JSON.parse(localStorage.getItem("chrono-lessons-v1") || "[]"));
  } catch {
  }
  var tacticProgressKey = "chrono-daily-tactics-v1";
  var solvedTactics = /* @__PURE__ */ new Set();
  try {
    solvedTactics = new Set(JSON.parse(localStorage.getItem(tacticProgressKey) || "[]"));
  } catch {
  }
  var collectedFeats = /* @__PURE__ */ new Set();
  try {
    collectedFeats = new Set(JSON.parse(localStorage.getItem("chrono-feats-v1") || "[]"));
  } catch {
  }
  var pieceNames = { P: "\u043F\u0435\u0448\u043A\u0430", N: "\u043A\u043E\u043D\u044C", B: "\u0441\u043B\u043E\u043D", R: "\u043B\u0430\u0434\u044C\u044F", Q: "\u0444\u0435\u0440\u0437\u044C", K: "\u043A\u043E\u0440\u043E\u043B\u044C" };
  var outcomes = {
    mate: "\u041C\u0430\u0442",
    resign: "\u041F\u0430\u0440\u0442\u0438\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430 \u0441\u0434\u0430\u0447\u0435\u0439",
    summit: "\u041A\u043E\u0440\u043E\u043B\u044C \u0434\u043E\u0441\u0442\u0438\u0433 \u0446\u0435\u043D\u0442\u0440\u0430",
    race: "\u041F\u0435\u0448\u043A\u0430 \u0434\u043E\u0448\u043B\u0430 \u0434\u043E \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F",
    checks: "\u0422\u0440\u0435\u0442\u0438\u0439 \u0448\u0430\u0445",
    bastion: "\u041E\u0431\u0430 \u0431\u0430\u0441\u0442\u0438\u043E\u043D\u0430 \u0432\u0437\u044F\u0442\u044B",
    stalemate: "\u041F\u0430\u0442",
    quiet: "\u041F\u0440\u0430\u0432\u0438\u043B\u043E 50 \u0445\u043E\u0434\u043E\u0432",
    bare: "\u041D\u0430 \u0434\u043E\u0441\u043A\u0435 \u043E\u0441\u0442\u0430\u043B\u0438\u0441\u044C \u0434\u0432\u0430 \u043A\u043E\u0440\u043E\u043B\u044F",
    repeat: "\u0422\u0440\u043E\u0435\u043A\u0440\u0430\u0442\u043D\u044B\u0439 \u043F\u043E\u0432\u0442\u043E\u0440 \u043F\u043E\u0437\u0438\u0446\u0438\u0438",
    expedition_goal: "\u0411\u043E\u0439 \u0432\u044B\u0438\u0433\u0440\u0430\u043D",
    expedition_limit: "\u0425\u043E\u0434\u044B \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u043B\u0438\u0441\u044C",
    expedition_lost: "\u0411\u043E\u0439 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D \u0431\u0435\u0437 \u043F\u043E\u0431\u0435\u0434\u044B",
    timeout: "\u0412\u0440\u0435\u043C\u044F \u0432\u044B\u0448\u043B\u043E"
  };
  var messages = {
    bad_profile: "\u0412\u0432\u0435\u0434\u0438 \u043D\u0438\u043A \u043E\u0442 2 \u0434\u043E 20 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432. \u041F\u043E\u0434\u043E\u0439\u0434\u0443\u0442 \u0431\u0443\u043A\u0432\u044B, \u0446\u0438\u0444\u0440\u044B, \u043F\u0440\u043E\u0431\u0435\u043B, \u0434\u0435\u0444\u0438\u0441 \u0438 \u043F\u043E\u0434\u0447\u0451\u0440\u043A\u0438\u0432\u0430\u043D\u0438\u0435.",
    reward_locked: "\u0414\u043B\u044F \u044D\u0442\u043E\u0439 \u043D\u0430\u0433\u0440\u0430\u0434\u044B \u043F\u043E\u043A\u0430 \u043D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u0442\u0440\u043E\u0444\u0435\u0435\u0432.",
    room_expired: "\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430 \u0438\u043B\u0438 \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u0430. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043A\u043E\u0434 \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439 \u043D\u043E\u0432\u0443\u044E.",
    room_full: "\u041E\u0431\u0430 \u043C\u0435\u0441\u0442\u0430 \u0432 \u044D\u0442\u043E\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0443\u0436\u0435 \u0437\u0430\u043D\u044F\u0442\u044B.",
    invalid_seat: "\u042D\u0442\u043E \u043C\u0435\u0441\u0442\u043E \u0437\u0430\u043D\u044F\u0442\u043E \u0434\u0440\u0443\u0433\u0438\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E\u043C. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0441 \u0442\u043E\u0433\u043E \u0436\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430.",
    stale: "\u041F\u0430\u0440\u0442\u0438\u044F \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0430\u0441\u044C. \u041E\u0431\u043D\u043E\u0432\u043B\u044F\u044E \u0434\u043E\u0441\u043A\u0443.",
    wrong_turn: "\u0421\u0435\u0439\u0447\u0430\u0441 \u0445\u043E\u0434 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430.",
    captain_only: "\u0421\u0434\u0430\u0447\u0443 \u0438 \u0440\u0435\u0432\u0430\u043D\u0448 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u044E\u0442 \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u044B.",
    cannot_pass: "\u041F\u0435\u0440\u0435\u0434\u0430\u0442\u044C \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u043B\u044C\u0437\u044F.",
    illegal_move: "\u042D\u0442\u043E\u0442 \u0445\u043E\u0434 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0435\u043D\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443.",
    waiting: "\u0414\u043E\u0436\u0434\u0438\u0441\u044C, \u043F\u043E\u043A\u0430 \u0438\u0433\u0440\u043E\u043A\u0438 \u0437\u0430\u0439\u043C\u0443\u0442 \u0441\u0432\u043E\u0438 \u043C\u0435\u0441\u0442\u0430.",
    active_game: "\u041F\u0430\u0440\u0442\u0438\u044F \u0443\u0436\u0435 \u043D\u0430\u0447\u0430\u043B\u0430\u0441\u044C. \u041D\u043E\u0432\u044B\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043C\u043E\u0436\u043D\u043E \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0432 \u0440\u0435\u0432\u0430\u043D\u0448\u0435.",
    host_only: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043C\u0435\u043D\u044F\u0435\u0442 \u0441\u043E\u0437\u0434\u0430\u0442\u0435\u043B\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u044B.",
    service_unavailable: "\u0421\u0435\u0440\u0432\u0435\u0440 \u043F\u043E\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.",
    hosting_blocked: "\u0425\u043E\u0441\u0442\u0438\u043D\u0433 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u043B \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u043A\u043E\u043C\u043D\u0430\u0442\u0435. \u0415\u0441\u043B\u0438 \u0438\u0433\u0440\u0430 \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432\u043D\u0443\u0442\u0440\u0438 \u043C\u0435\u0441\u0441\u0435\u043D\u0434\u0436\u0435\u0440\u0430, \u043F\u0440\u043E\u0432\u0435\u0440\u044C \u044D\u0442\u0443 \u0436\u0435 \u0441\u0441\u044B\u043B\u043A\u0443 \u0432 \u043E\u0431\u044B\u0447\u043D\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.",
    rate_limited: "\u0421\u0435\u0440\u0432\u0435\u0440 \u043F\u0440\u043E\u0441\u0438\u0442 \u043F\u043E\u0434\u043E\u0436\u0434\u0430\u0442\u044C \u043F\u0435\u0440\u0435\u0434 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u043C \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u043C. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0435\u043C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u0441\u043D\u043E\u0432\u0430.",
    network: "\u041F\u0435\u0440\u0435\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0435\u043C\u0441\u044F \u043A \u043A\u043E\u043C\u043D\u0430\u0442\u0435\u2026",
    secure_browser: "\u0414\u043B\u044F \u043A\u043E\u043C\u043D\u0430\u0442 \u043E\u0442\u043A\u0440\u043E\u0439 \u0438\u0433\u0440\u0443 \u043F\u043E HTTPS \u0432 \u043E\u0431\u044B\u0447\u043D\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435. \u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0432 \u044D\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435.",
    rating_profile_required: "\u0414\u043B\u044F \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u0430 \u043D\u0443\u0436\u0435\u043D \u043A\u043B\u044E\u0447 \u0438\u0433\u0440\u043E\u043A\u0430. \u041E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0441\u043D\u043E\u0432\u0430.",
    rating_same_player: "\u0412 \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u043E\u0432\u043E\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0434\u043E\u043B\u0436\u043D\u044B \u0438\u0433\u0440\u0430\u0442\u044C \u0434\u0432\u0430 \u0440\u0430\u0437\u043D\u044B\u0445 \u0438\u0433\u0440\u043E\u043A\u0430.",
    ranked_settings: "\u0412 \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u043E\u0432\u044B\u0445 \u043F\u0430\u0440\u0442\u0438\u044F\u0445 \u0443 \u0432\u0441\u0435\u0445 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u0430.",
    draft_choice: "\u042D\u0442\u0430 \u0442\u0435\u0445\u043D\u0438\u043A\u0430 \u0443\u0436\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u0430 \u0438\u043B\u0438 \u0441\u0435\u0439\u0447\u0430\u0441 \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430.",
    draft_pending: "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0437\u0430\u043A\u043E\u043D\u0447\u0438 \u0432\u044B\u0431\u043E\u0440 \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0445 \u0442\u0435\u0445\u043D\u0438\u043A.",
    series_settings: "\u0412 \u0441\u0435\u0440\u0438\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u0430\u0440\u0442\u0438\u0438.",
    reaction_cooldown: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0443\u044E \u0440\u0435\u0430\u043A\u0446\u0438\u044E \u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0447\u0435\u0440\u0435\u0437 \u043F\u0430\u0440\u0443 \u0441\u0435\u043A\u0443\u043D\u0434.",
    queue_other_tab: "\u041F\u043E\u0438\u0441\u043A \u0443\u0436\u0435 \u0437\u0430\u043F\u0443\u0449\u0435\u043D \u0441 \u044D\u0442\u043E\u0433\u043E \u043F\u0440\u043E\u0444\u0438\u043B\u044F. \u0412\u0435\u0440\u043D\u0438\u0441\u044C \u0432 \u0442\u0443 \u0432\u043A\u043B\u0430\u0434\u043A\u0443 \u0438\u043B\u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0441\u043D\u043E\u0432\u0430 \u0447\u0435\u0440\u0435\u0437 \u043F\u043E\u043B\u043C\u0438\u043D\u0443\u0442\u044B.",
    queue_expired: "\u041F\u043E\u0438\u0441\u043A \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u0441\u044F \u0438\u0437-\u0437\u0430 \u043F\u0430\u0443\u0437\u044B \u0432 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u0438\u0438. \u041C\u043E\u0436\u043D\u043E \u043D\u0430\u0447\u0430\u0442\u044C \u0441\u043D\u043E\u0432\u0430."
  };
  var sideName = (side) => side === "w" ? "\u0411\u0435\u043B\u044B\u0435" : "\u0427\u0451\u0440\u043D\u044B\u0435";
  var other = (side) => side === "w" ? "b" : "w";
  var storageKey2 = "chrono-session-v1";
  var configKey = "chrono-setup-v1";
  var botKey = "chrono-bot-v1";
  var ratingKey = "chrono-rating-v1";
  var queueKey = "chrono-queue-v1";
  var rankIdentity;
  var matchmakingSearch;
  var leagues = [
    { floor: 1e3, name: "\u0411\u0440\u043E\u043D\u0437\u0430", color: "#ffc394" },
    { floor: 1100, name: "\u0421\u0435\u0440\u0435\u0431\u0440\u043E", color: "#c4dbe8" },
    { floor: 1250, name: "\u0417\u043E\u043B\u043E\u0442\u043E", color: "#ffe28c" },
    { floor: 1450, name: "\u0410\u043B\u043C\u0430\u0437", color: "#9aeade" },
    { floor: 1650, name: "\u0425\u0440\u043E\u043D\u043E\u043C\u0430\u0441\u0442\u0435\u0440", color: "#d9bbff" }
  ];
  var botColors = {
    w: { name: "\u0411\u0435\u043B\u044B\u043C\u0438", copy: "\u0422\u044B \u0445\u043E\u0434\u0438\u0448\u044C \u043F\u0435\u0440\u0432\u044B\u043C." },
    b: { name: "\u0427\u0451\u0440\u043D\u044B\u043C\u0438", copy: "\u0411\u043E\u0442 \u0434\u0435\u043B\u0430\u0435\u0442 \u043F\u0435\u0440\u0432\u044B\u0439 \u0445\u043E\u0434." },
    random: { name: "\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0439 \u0446\u0432\u0435\u0442", copy: "\u0426\u0432\u0435\u0442 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u0442\u0441\u044F \u0432 \u043D\u0430\u0447\u0430\u043B\u0435 \u043F\u0430\u0440\u0442\u0438\u0438." }
  };
  var botPaces = {
    quick: { name: "\u0411\u044B\u0441\u0442\u0440\u044B\u0439", delay: 270 },
    calm: { name: "\u0421 \u043F\u0430\u0443\u0437\u043E\u0439", delay: 850 }
  };
  var defaultBot = { level: "normal", color: "w", pace: "quick", style: "balanced" };
  var botConfig = defaultBot;
  var practiceSide = "w";
  var botWorker;
  var botJob;
  var botJobId = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(botKey) || "null");
    if (saved && BOT_LEVELS[saved.level] && botColors[saved.color] && botPaces[saved.pace]) botConfig = { ...defaultBot, ...saved };
  } catch {
  }
  var modeOptions = { ...MODES, random: { name: "\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C", copy: "\u0420\u0435\u0436\u0438\u043C \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u0442\u0441\u044F \u043F\u0435\u0440\u0435\u0434 \u0441\u0442\u0430\u0440\u0442\u043E\u043C." } };
  var arenaOptions = { ...ARENAS, random: { name: "\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u0430\u044F \u0430\u0440\u0435\u043D\u0430", copy: "\u041F\u0435\u0440\u0435\u0434 \u0441\u0442\u0430\u0440\u0442\u043E\u043C \u0432\u044B\u043F\u0430\u0434\u0443\u0442 \u043F\u043E\u0440\u0442\u0430\u043B\u044B, \u043B\u0430\u0431\u0438\u0440\u0438\u043D\u0442 \u0438\u043B\u0438 \u043F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F." } };
  var ruleOptions = {
    random: { name: "\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u043E\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u043E", copy: "\u0412\u044B\u043F\u0430\u0434\u0435\u0442 \u043E\u0434\u043D\u043E \u0438\u0437 \u043F\u0440\u0430\u0432\u0438\u043B \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u044F. \u041F\u0440\u0438 \u0440\u0435\u0432\u0430\u043D\u0448\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u043E \u0441\u043C\u0435\u043D\u0438\u0442\u0441\u044F." },
    none: { name: "\u041E\u0431\u044B\u0447\u043D\u043E\u0435 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u0435", copy: "\u0414\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432\u0435\u0441\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u043D\u0430\u0431\u043E\u0440. \u0428\u0430\u043D\u0441 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u044F \u043D\u0430 \u043D\u043E\u0432\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0435 \u2014 30%." },
    ...Object.fromEntries(Object.entries(VARIANTS).filter(([id]) => !["open", "draft"].includes(id)))
  };
  var stage = { mode: "home", ui: snapshot(newMatch(), "w", false), selected: null, inspected: null, armed: false, recruit: null, pending: false, connection: true };
  var labProgress = readLabProgress({ getItem: (key3) => localStorage.getItem(key3) });
  var _a2;
  (_a2 = labProgress.levels) != null ? _a2 : labProgress.levels = { easy: /* @__PURE__ */ new Set(), normal: /* @__PURE__ */ new Set(), hard: /* @__PURE__ */ new Set() };
  var playlist = [];
  try {
    playlist = playlistExperiments(JSON.parse(localStorage.getItem("chrono-playlist-v1")));
  } catch {
  }
  var activeExperiment;
  var fameProfile;
  try {
    fameProfile = JSON.parse(localStorage.getItem("chrono-fame-v1"));
  } catch {
  }
  function rememberFame(player) {
    if (!player) return;
    fameProfile = player;
    try {
      localStorage.setItem("chrono-fame-v1", JSON.stringify(player));
    } catch {
    }
  }
  var profileKey = "chrono-player-progress-v1";
  var profile = profileState();
  try {
    profile = profileState(JSON.parse(localStorage.getItem(profileKey)));
  } catch {
  }
  function storeProfile() {
    try {
      localStorage.setItem(profileKey, JSON.stringify(profile));
    } catch {
    }
  }
  var practiceKey = "chrono-practice-saved-v1";
  var practiceJournal;
  var practiceFrames = [];
  var practiceArchive = [];
  var resumablePractice;
  var hintStage = 0;
  var hintText = "";
  var rolledTheme;
  try {
    const saved = JSON.parse(localStorage.getItem(practiceKey));
    if (Array.isArray(saved)) practiceArchive = saved.filter((item) => item && typeof item.id === "string").slice(0, 8);
  } catch {
  }
  var botStatsKey = "chrono-bot-results-v1";
  var botStats = {};
  var _a3;
  try {
    botStats = (_a3 = JSON.parse(localStorage.getItem(botStatsKey))) != null ? _a3 : {};
  } catch {
  }
  var botResultRecorded = false;
  var room = null;
  var localMatch = null;
  var roomSync;
  var roomMutation;
  var botTimer;
  var castTimer;
  var joinKey;
  var orientation;
  var previousPractice;
  var roomTicker;
  var roomSampleAt = 0;
  var reactionRequest;
  var moveDelivery;
  var inviteFormat = normalizeRoomFormat();
  var _a4;
  try {
    inviteFormat = (_a4 = normalizeRoomFormat(JSON.parse(localStorage.getItem("chrono-invite-format-v1")))) != null ? _a4 : inviteFormat;
  } catch {
  }
  var createKeys = { casual: null, ranked: null, team: null };
  var teamCreateSignature;
  var tabSession = null;
  var roomIssue = null;
  var retryRoomAt = 0;
  var homeConfig = DEFAULT_CONFIG;
  var _a5;
  try {
    homeConfig = (_a5 = normalizeConfig(JSON.parse(localStorage.getItem(configKey) || "null") || void 0)) != null ? _a5 : DEFAULT_CONFIG;
  } catch {
  }
  var tiles = [];
  var recruitButtons = new Map(RECRUIT_KINDS.map((kind) => {
    const button = makeButton("", "outline recruit-button");
    const image = document.createElement("img");
    const count = document.createElement("span");
    image.alt = "";
    button.append(image, count);
    button.addEventListener("click", () => {
      stage.recruit = stage.recruit === kind ? null : kind;
      stage.selected = null;
      stage.armed = false;
      render();
    });
    $("reserve-actions").append(button);
    return [kind, { button, image, count }];
  }));
  function configLabel(config) {
    var _a7, _b;
    const rule = config.deck ? "\u0421\u0432\u043E\u044F \u043A\u043E\u043B\u043E\u0434\u0430" : ruleOptions[config.rule].name;
    const arena = config.arena && config.arena !== "ordinary" ? arenaOptions[config.arena].name : null;
    return [modeOptions[config.mode].name, POWER_SETS[(_a7 = config.source) != null ? _a7 : "stands"].name, rule, arena, (_b = RELICS[config.relic]) == null ? void 0 : _b.name, config.evolution && ["", "ACT 1", "ACT 2", "ACT 3", "REQUIEM"][config.evolution]].filter(Boolean).join(" \xB7 ");
  }
  function saveHomeConfig(config) {
    if (JSON.stringify(config) !== JSON.stringify(homeConfig)) createKeys.casual = null;
    homeConfig = config;
    try {
      localStorage.setItem(configKey, JSON.stringify(config));
    } catch {
    }
    render();
  }
  var teamSeatKey = "chrono-team-seats-v1";
  function savedTeamSeats() {
    try {
      const saved = JSON.parse(localStorage.getItem(teamSeatKey));
      if (Array.isArray(saved)) return saved.filter((session) => (session == null ? void 0 : session.code) && (session == null ? void 0 : session.key)).slice(0, 8);
    } catch {
    }
    return [];
  }
  function saveTeamSeat(session) {
    try {
      const previous = savedTeamSeats().filter((seat) => seat.code !== session.code);
      localStorage.setItem(teamSeatKey, JSON.stringify([session, ...previous].slice(0, 8)));
    } catch {
    }
  }
  function forgetRoomSeat(code) {
    var _a7;
    if (((_a7 = readSession()) == null ? void 0 : _a7.code) === code) saveSession(null);
    if ((joinKey == null ? void 0 : joinKey.code) === code) joinKey = null;
    try {
      localStorage.setItem(teamSeatKey, JSON.stringify(savedTeamSeats().filter((seat) => seat.code !== code)));
    } catch {
    }
  }
  function readSession(code) {
    if (code && (tabSession == null ? void 0 : tabSession.code) === code) return tabSession;
    for (const storage of ["localStorage", "sessionStorage"]) {
      try {
        const session = JSON.parse(window[storage].getItem(storageKey2) || "null");
        if ((session == null ? void 0 : session.code) && (session == null ? void 0 : session.key) && (!code || session.code === code)) return session;
      } catch {
      }
    }
    return code ? savedTeamSeats().find((session) => session.code === code) : tabSession;
  }
  function saveSession(value2) {
    tabSession = value2;
    for (const storage of ["localStorage", "sessionStorage"]) {
      try {
        if (value2) window[storage].setItem(storageKey2, JSON.stringify(value2));
        else window[storage].removeItem(storageKey2);
      } catch {
      }
    }
  }
  function getRankIdentity(create = false) {
    try {
      rankIdentity = localStorage.getItem(ratingKey) || rankIdentity;
    } catch {
    }
    if (!rankIdentity && create) {
      rankIdentity = secureRandomKey(window.crypto);
      try {
        localStorage.setItem(ratingKey, rankIdentity);
      } catch {
      }
    }
    return rankIdentity;
  }
  function rememberQueue(value2) {
    try {
      if (value2) sessionStorage.setItem(queueKey, value2);
      else sessionStorage.removeItem(queueKey);
    } catch {
    }
  }
  function notify(text = "", isError = false) {
    const notice = $("notice");
    notice.textContent = text;
    notice.hidden = !text;
    notice.dataset.error = isError;
  }
  function accessMessage(error) {
    if (error.message === "relic_locked") return "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0442\u043A\u0440\u043E\u0439 \u044D\u0442\u0443 \u0440\u0435\u043B\u0438\u043A\u0432\u0438\u044E \u0432 \u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435.";
    if (error.message === "wrong_turn" && stage.ui.teams) return "\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u0435\u0439\u0447\u0430\u0441 \u0443 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u0438\u0433\u0440\u043E\u043A\u0430.";
    const message = messages[error.message] || "\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.";
    return error.ray ? "".concat(message, " Cloudflare Ray ID ").concat(error.ray, ".") : message;
  }
  function pauseForHost(error) {
    var _a7;
    if (error.message !== "hosting_blocked" && error.message !== "rate_limited") return false;
    roomIssue = error;
    const now = Date.now();
    retryRoomAt = error.message === "rate_limited" && error.retryAt != null ? Math.max(now + 1e3, error.retryAt) : Math.max(now + (error.message === "rate_limited" ? 1e4 : 3e4), (_a7 = error.retryAt) != null ? _a7 : 0);
    stage.connection = false;
    return true;
  }
  var roomPath = (current) => "/api/rooms/".concat(current.code);
  function update(next, reset = false, recovered = false) {
    var _a7, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z;
    if (!reset && next.rev < stage.ui.rev) return;
    const before = stage.ui;
    const revised = reset || ((_a7 = next.actionRev) != null ? _a7 : next.rev) !== ((_b = before.actionRev) != null ? _b : before.rev);
    const plan = revised && !reset && !recovered && !next.platinumHidden && !before.platinumHidden && !next.crimsonHidden && !before.crimsonHidden ? boardMotion(before, next) : null;
    if (!reset && revised && ["bot", "room"].includes(stage.mode)) {
      if (((_d = (_c = next.log) == null ? void 0 : _c[0]) == null ? void 0 : _d.number) !== ((_f = (_e = before.log) == null ? void 0 : _e[0]) == null ? void 0 : _f.number) && ((_h = (_g = next.log) == null ? void 0 : _g[0]) == null ? void 0 : _h.side) === next.side) leagueEvent("move");
      if (next.result && !before.result) {
        leagueEvent("finish");
        try {
          localStorage.setItem("league-finished", "1");
        } catch {
        }
      }
    }
    stage.ui = next;
    if (revised) {
      historyMove = null;
      powerPreview = null;
      lastExpiry = ((_i = plan == null ? void 0 : plan.expired) == null ? void 0 : _i.length) ? [...new Set(plan.expired.map((status) => ({ guard: "\u0449\u0438\u0442 \u0441\u043D\u044F\u0442", lock: "\u0444\u0438\u0433\u0443\u0440\u0430 \u043E\u0441\u0432\u043E\u0431\u043E\u0436\u0434\u0435\u043D\u0430", wall: "\u0437\u0430\u0441\u043B\u043E\u043D \u0438\u0441\u0447\u0435\u0437", mute: "\u0442\u0435\u0445\u043D\u0438\u043A\u0438 \u0441\u043D\u043E\u0432\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B" })[status.kind]))].join(" \xB7 ") : "";
    }
    if (reset) {
      lessonEffect = null;
      motion.clear();
    }
    const stoppedTime = ((_j = next.extra) == null ? void 0 : _j.stand) === "world" && !next.result;
    const wasStopped = ((_k = before.extra) == null ? void 0 : _k.stand) === "world" && !before.result;
    sound.setWorldPaused(stoppedTime || !!next.platinumCasting || !!next.platinumHidden || !!next.crimsonHidden || !!next.crimsonCasting);
    if (next.ranking) {
      const { name, avatar, effect, wardrobe, trophies } = next.ranking;
      rememberFame({ name, avatar, effect, wardrobe, trophies });
    }
    if (revised) {
      hintStage = 0;
      hintText = "";
    }
    if (boardPrefs.randomSkin && next.ready && !next.result && (reset || !before.ready || before.result)) {
      const palette = ["default", "forest", "frost", "ember", "sand", "dusk"].filter((item) => item !== rolledTheme);
      rolledTheme = palette[Math.floor(Math.random() * palette.length)];
      updateBoardPrefs();
    }
    if (stage.mode === "room") roomSampleAt = performance.now();
    if (revised || !next.canMove) {
      stage.selected = next.canMove ? (_m = (_l = next.extra) == null ? void 0 : _l.from) != null ? _m : null : null;
      stage.inspected = null;
      stage.armed = false;
      stage.recruit = null;
    }
    render();
    if(!recovered&&!reset&&revised&&next.crimsonHidden&&!before.crimsonHidden){if(!boardPrefs.lightMode)showCast("crimson",false);if(sound.enabled)sound.move({power:"crimson",erased:true},{animate:false});}
    if(!recovered&&!reset&&revised&&!next.crimsonHidden&&next.log[0]?.crimsonEvent){if(!boardPrefs.lightMode)showCast("crimson",false);if(sound.enabled)sound.move({...next.log[0],power:"crimson",erased:true},{animate:false});}
    if(!recovered&&!reset&&revised&&!boardPrefs.lightMode&&next.platinumHidden&&!before.platinumHidden) showCast("platinum",true);
    if(!recovered&&!reset&&revised&&next.log[0]?.platinumEvent==="ora"&&!next.platinumHidden){if(!boardPrefs.lightMode)showCast("platinum",false);if(sound.enabled)sound.move({...next.log[0],power:"platinum"},{animate:false});}
    if (!recovered && next.ready && !next.result && (reset && !next.log.length || !reset && (!before.ready || before.result))) sound.play("start");
    if (revised && !reset) {
      if (plan) {
        const animate = boardPrefs.motion && !boardPrefs.lightMode;
        const timeResumes = wasStopped && !stoppedTime;
        if (animate) motion.play(plan, orientation, tiles, next.side);
        if (stage.mode === "lesson" && plan.move.power) lessonEffect = plan;
        if (timeResumes) {
          if (animate) motion.releaseTime(plan.move.to, orientation, timeRelease);
          $("cast-flash").hidden = true;
        }
        sound.move(plan.move.kiraEvents?.length&&!plan.move.power?{...plan.move,power:plan.move.kiraEvents.some(e=>e.kind==="rewind"||e.kind==="fate")?"bitesTheDust":"killerQueen"}:plan.move, { animate, timeResumes, shatter: plan.brokenShield.length > 0, expired: plan.expired });
        if (boardPrefs.vibration && !document.hidden && (plan.move.side === next.side || next.canMove)) {
          const cue = plan.move.side !== next.side ? "turn" : plan.move.power ? "power" : plan.move.captured ? "capture" : "move";
          if (!nativeAction("haptic", cue)) vibrateCue({ turn: 12, power: [14, 30, 18], capture: 23, move: 10 }[cue]);
        }
        if (animate && plan.move.awaken && STANDS[plan.move.awaken]) {
          const awakenedTile = tiles[plan.move.to]?.button;
          if (awakenedTile) {
            awakenedTile.style.setProperty("--awakening-color", STANDS[plan.move.awaken].color);
            awakenedTile.classList.add("pulse", "awakening-ring");
          }
        }
        if (!boardPrefs.lightMode && (plan.move.power||plan.move.kiraEvents?.length)) showCast(plan.move.power||(plan.move.kiraEvents.some(e=>e.kind==="rewind"||e.kind==="fate")?"bitesTheDust":"killerQueen"), plan.move.bonus);
        if (sound.enabled && boardPrefs.speech && window.speechSynthesis && !document.hidden) {
          const { move } = plan;
          const words = move.kiraEvents?.length ? move.kiraEvents.map(kiraEventText).join(". ") : move.heavenEvent ? "MADE IN HEAVEN!" : move.gerEvent ? "Kore ga... Requiem... da." : [
            sideName(move.gerOwner || move.side),
            move.from === void 0 ? "\u043F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435" : squareName(move.from),
            move.captured ? "\u0431\u0435\u0440\u0443\u0442" : "\u043D\u0430",
            squareName(move.to),
            (_o = STANDS[move.power]) == null ? void 0 : _o.name,
            next.check !== null ? "\u0448\u0430\u0445" : ""
          ].filter(Boolean).join(" ");
          try {
            window.speechSynthesis.cancel();
            const voice = new SpeechSynthesisUtterance(words);
            voice.lang = "ru-RU";
            window.speechSynthesis.speak(voice);
          } catch {
          }
        }
      } else if (((_p = before.log[0]) == null ? void 0 : _p.number) !== ((_q = next.log[0]) == null ? void 0 : _q.number)) {
        motion.clear();
      }
      if (!recovered && next.result && !before.result) sound.finish(next.result, next.side, plan ? 0.2 : 0);
      else if (plan && next.check !== null && next.check !== before.check) sound.play("check", 0.14);
      else if (!recovered && next.canMove && !before.canMove && before.ready) sound.play("turn", plan ? 0.12 : 0);
      const recordsProgress = stage.mode === "room" || stage.mode === "bot" && !(practiceJournal == null ? void 0 : practiceJournal.analysis);
      if (recordsProgress && profile.week !== utcWeek()) profile = profileState(profile);
      const scoredMove = next.log[0];
      const tactic = techniqueWeeklyTactic(scoredMove);
      if (tactic && recordsProgress && scoredMove.side === next.side && scoredMove.number > ((_s = (_r = before.log[0]) == null ? void 0 : _r.number) != null ? _s : 0) && (!next.teams || scoredMove.teamSeat === next.teams.self)) {
        completeWeeklyTactic(window.localStorage, tactic);
      }
      if (recordsProgress && (scoredMove == null ? void 0 : scoredMove.power) && scoredMove.side === next.side && (!next.teams || scoredMove.teamSeat === next.teams.self) && scoredMove.number > ((_u = (_t = before.log[0]) == null ? void 0 : _t.number) != null ? _u : 0)) {
        profile.casts++;
        if (!profile.techniques.includes(scoredMove.power)) profile.techniques.push(scoredMove.power);
        storeProfile();
      }
      if (recordsProgress && next.result && !before.result && (stage.mode !== "bot" || !botResultRecorded)) {
        profile.matches++;
        if (next.result.winner === next.side) {
          profile.wins++;
          const moves = (_v = scoredMove == null ? void 0 : scoredMove.number) != null ? _v : 0;
          if (moves && next.result.reason !== "resign" && (!profile.top || moves < profile.top.moves)) {
            const openingMoves = stage.mode === "bot" ? practiceFrames.slice(1, 3).map((frame) => frame.log[0]) : before.log.slice().reverse().filter((move) => move.number <= 2);
            const opening = openingMoves.filter((move) => (move == null ? void 0 : move.from) !== void 0).map((move) => "".concat(squareName(move.from), " \u2192 ").concat(squareName(move.to))).join(", ");
            profile.top = {
              moves,
              mode: next.mode,
              rule: next.config.rule,
              opening,
              finish: scoredMove.from === void 0 ? squareName(scoredMove.to) : "".concat(squareName(scoredMove.from), " \u2192 ").concat(squareName(scoredMove.to))
            };
          }
        }
        storeProfile();
      }
      if (stage.mode === "bot" && next.result && !botResultRecorded && !(practiceJournal == null ? void 0 : practiceJournal.analysis)) {
        botResultRecorded = true;
        const { level } = botConfig;
        const modes = (_w = botStats[level]) != null ? _w : botStats[level] = {};
        const score = (_y = modes[_x = next.mode]) != null ? _y : modes[_x] = { win: 0, draw: 0, loss: 0 };
        score[next.result.winner === practiceSide ? "win" : next.result.winner ? "loss" : "draw"]++;
        try {
          localStorage.setItem(botStatsKey, JSON.stringify(botStats));
        } catch {
        }
      }
      if (stage.mode === "room" || stage.mode === "bot" && !(practiceJournal == null ? void 0 : practiceJournal.analysis)) {
        const unlocked = featsAfterTurn(before, next).filter((feat) => !collectedFeats.has(feat.id));
        if (unlocked.length) {
          for (const feat of unlocked) collectedFeats.add(feat.id);
          try {
            localStorage.setItem("chrono-feats-v1", JSON.stringify([...collectedFeats]));
          } catch {
          }
          notify("\u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u0435 \xB7 ".concat(unlocked.map((feat) => feat.name).join(" \xB7 ")));
        }
      }
      if (activeExperiment && ((_z = next.result) == null ? void 0 : _z.winner) === practiceSide && !labProgress.levels[botConfig.level].has(activeExperiment.id)) {
        labProgress.wins.add(activeExperiment.id);
        labProgress.levels[botConfig.level].add(activeExperiment.id);
        storeLab();
        notify("\u042D\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442 \u2116".concat(activeExperiment.id, " \u043F\u0440\u043E\u0439\u0434\u0435\u043D \xB7 ").concat(labProgress.wins.size, " \u0438\u0437 ").concat(EXPERIMENTS.length));
      }
    }
  }
  function stopTimers() {
    var _a7;
    clearInterval(roomTicker);
    reactionRequest = void 0;
    if (roomSync) roomSync.stop();
    roomSync = null;
    const request = roomMutation;
    roomMutation = null;
    (_a7 = request == null ? void 0 : request.controller) == null ? void 0 : _a7.abort();
    clearTimeout(botTimer);
    if (botJob) clearTimeout(botJob.timer);
    botJob = null;
    clearTimeout(castTimer);
    $("cast-flash").hidden = true;
    motion.clear();
  }
  function showCast(id, bonus) {
    const cast = $("cast-flash");
    const stand = STANDS[id];
    if (!stand) return;
    clearTimeout(castTimer);
    cast.hidden = true;
    void cast.offsetWidth;
    cast.style.setProperty("--cast-color", stand.color);
    cast.dataset.cast = id;
    cast.dataset.fxTheme = standFxTheme(id);
    cast.dataset.platinumStop = String(id==="platinum"&&!!bonus&&stage.ui.techniqueRules>=6);
    cast.textContent = stand.name;
    if(id==="platinum"&&stage.ui.techniqueRules>=6){cast.textContent=bonus?"STAR PLATINUM: THE WORLD!":"ORA ORA ORA!";const detail=document.createElement("span");detail.textContent=bonus?"スタープラチナ · Время остановилось":"スタープラチナ · Точность";cast.append(detail);}
    if(id==="tuskAct4"){cast.textContent="CHUMIMI~IN!";const detail=document.createElement("span");detail.textContent="タスク ACT4 · ЗОЛОТОЕ ВРАЩЕНИЕ";cast.append(detail);}
    if(id==="crimson"&&stage.ui.techniqueRules>=7){const detail=document.createElement("span");detail.textContent="キング・クリムゾン · Время было вырезано!";cast.append(detail);}
    if(id === "goldRequiem") {const detail=document.createElement("span");detail.textContent="ゴゴゴ · Kore ga... Requiem... da.";cast.append(detail);}
    if (id === "world" && bonus) {
      const detail = document.createElement("span");
      detail.textContent = "\u0412\u0440\u0435\u043C\u044F \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E";
      cast.append(detail);
    }
    cast.hidden = false;
    castTimer = setTimeout(() => {
      cast.hidden = true;
    }, id==="platinum"&&bonus&&stage.ui.techniqueRules>=6?5000:1250);
  }
  function setMode(mode) {
    stopTimers();
    moveDelivery = void 0;
    botResultRecorded = false;
    table.classList.remove("board-focus");
    activeExperiment = void 0;
    practiceJournal = void 0;
    practiceFrames = [];
    rolledTheme = void 0;
    updateBoardPrefs();
    if (mode !== "lesson") lessonState = null;
    if (mode !== "expedition") expedition = null;
    botUndo = [];
    stage.mode = mode;
    stage.pending = false;
    stage.connection = true;
    roomIssue = null;
    retryRoomAt = 0;
    stage.selected = null;
    stage.inspected = null;
    stage.armed = false;
    stage.recruit = null;
    notify();
  }
  function enterRoom(data, key3) {
    try {
      if (localStorage.getItem("league-finished")) leagueEvent("again");
    } catch {
    }
    const next = { code: data.code, key: key3 };
    room = next;
    saveSession(next);
    if (data.teams) saveTeamSeat(next);
    setMode("room");
    history.replaceState(null, "", "/?room=".concat(next.code));
    update(data, true);
    window.scrollTo(0, 0);
    watchRoom(next);
  }
  function startBot(config = homeConfig, experiment) {
    try {
      if (localStorage.getItem("league-finished")) leagueEvent("again");
    } catch {
    }
    room = null;
    history.replaceState(null, "", "/play");
    setMode("bot");
    activeExperiment = experiment;
    practiceSide = botConfig.color === "random" ? Math.random() < 0.5 ? "w" : "b" : botConfig.color;
    practiceJournal = createPractice(config, previousPractice, { ...botConfig }, practiceSide, experiment == null ? void 0 : experiment.id);
    localMatch = practiceStart(practiceJournal);
    practiceFrames = [localMatch];
    savePractice(practiceJournal);
    previousPractice = { mode: localMatch.mode, rule: localMatch.rule, position: { arena: localMatch.position.arena } };
    update(snapshot(localMatch, practiceSide), true);
    window.scrollTo(0, 0);
    tickBot();
  }
  function savePractice(record, position) {
    var _a7;
    const index = practiceArchive.findIndex((item) => item.id === record.id);
    record.finished = position ? Boolean(position.result) : Boolean(record.finished || ((_a7 = practiceArchive[index]) == null ? void 0 : _a7.finished));
    if (index >= 0) practiceArchive[index] = record;
    else practiceArchive = [record, ...practiceArchive].slice(0, 8);
    try {
      localStorage.setItem(practiceKey, JSON.stringify(practiceArchive));
    } catch {
    }
  }
  function restoreBot(record, frames, branchAt) {
    closeDialog();
    room = null;
    history.replaceState(null, "", "/play");
    setMode("bot");
    practiceJournal = record;
    practiceFrames = frames;
    if (branchAt !== void 0) {
      const fork = createPractice(record.config, record.prior, record.settings, record.side, void 0, record.seed);
      practiceJournal = { ...fork, techniqueRules: record.techniqueRules, analysis: true, moves: record.moves.slice(0, branchAt) };
      practiceFrames = frames.slice(0, branchAt + 1);
    }
    botConfig = { ...practiceJournal.settings };
    practiceSide = practiceJournal.side;
    activeExperiment = experimentById(practiceJournal.experiment);
    localMatch = practiceFrames[practiceFrames.length - 1];
    botResultRecorded = !!localMatch.result;
    previousPractice = { mode: localMatch.mode, rule: localMatch.rule, position: { arena: localMatch.position.arena } };
    botUndo = practiceFrames.filter((frame) => frame !== localMatch && frame.position.turn === practiceSide && !frame.extra).slice(-12);
    savePractice(practiceJournal, localMatch);
    update(snapshot(localMatch, practiceSide), true);
    window.scrollTo(0, 0);
    tickBot();
  }
  function practiceAction(current, action) {
    const recorded = practiceJournal && practiceJournal.moves.length < practiceMoveLimit;
    const next = recorded ? practicePlay(practiceJournal, current, action) : play(current, action);
    if (next && recorded) {
      practiceJournal.moves.push(action);
      practiceFrames.push(next);
      savePractice(practiceJournal, next);
    }
    return next;
  }
  function reviewPractice(record, frames) {
    showDialog("\u0420\u0430\u0437\u0431\u043E\u0440 \u043F\u0430\u0440\u0442\u0438\u0438", [createPracticeReview(record, frames, {
      persist: () => savePractice(record),
      resume: (index) => restoreBot(record, frames, index)
    })]);
  }
  function openPracticeArchive() {
    var _a7, _b, _c;
    const form = document.createElement("div");
    form.className = "setup-form";
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    if (!practiceArchive.length) form.append(info("\u041F\u043E\u0432\u0442\u043E\u0440\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442", "\u0421\u044B\u0433\u0440\u0430\u0439 \u043F\u0430\u0440\u0442\u0438\u044E \u0441 \u0431\u043E\u0442\u043E\u043C \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0439 \u043F\u043E\u0432\u0442\u043E\u0440."));
    for (const record of practiceArchive) {
      const number = Array.isArray(record.moves) ? record.moves.length : 0;
      const item = makeButton(record.title || "".concat((_c = (_b = MODES[(_a7 = record.config) == null ? void 0 : _a7.mode]) == null ? void 0 : _b.name) != null ? _c : "\u041F\u0430\u0440\u0442\u0438\u044F \u0441 \u0431\u043E\u0442\u043E\u043C", " \xB7 \u0445\u043E\u0434\u043E\u0432: ").concat(number), "outline");
      item.addEventListener("click", () => {
        const restored = restorePractice(record);
        if (restored) reviewPractice(restored.record, restored.frames);
        else status.textContent = "\u042D\u0442\u043E\u0442 \u043F\u043E\u0432\u0442\u043E\u0440 \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C.";
      });
      form.append(item);
    }
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json,application/json";
    label.append("\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0444\u0430\u0439\u043B \u043F\u043E\u0432\u0442\u043E\u0440\u0430", input);
    input.addEventListener("change", async () => {
      const file = input.files[0];
      if (!file) return;
      try {
        const restored = file.size < 512e3 && restorePractice(JSON.parse(await file.text()));
        if (!restored) throw new Error("Invalid replay");
        restored.record.id = createPractice().id;
        restored.record.analysis = true;
        restored.record.experiment = void 0;
        savePractice(restored.record);
        reviewPractice(restored.record, restored.frames);
      } catch {
        status.textContent = "\u042D\u0442\u043E\u0442 \u0444\u0430\u0439\u043B \u043F\u043E\u0432\u0442\u043E\u0440\u0430 \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C.";
      }
    });
    form.append(label, status);
    showDialog("\u0420\u0430\u0437\u0431\u043E\u0440 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u044B", [form]);
  }
  function goHome(notice = "") {
    room = null;
    localMatch = null;
    history.replaceState(null, "", currentHubSection === "arena" ? "/play" : "/play?tab=" + currentHubSection);
    setMode("home");
    $("friend-room-copy").textContent = "\u0414\u0443\u044D\u043B\u044C \u0438\u043B\u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u043D\u0430\u044F \u043F\u0430\u0440\u0442\u0438\u044F \u043F\u043E \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044E.";
    refreshPracticeResume();
    update(snapshot(newMatch(), "w", false), true);
    notify(notice, !!notice);
    window.scrollTo(0, 0);
  }
  var failedPolls = 0;
  var lastRoomSuccess = 0;
  var lastPollStarted = 0;
  function receiveRoom(next, renderOnUnchanged = false) {
    var _a7, _b;
    lastRoomSuccess = performance.now();
    failedPolls = 0;
    const recovered = !stage.connection;
    stage.connection = true;
    roomIssue = null;
    retryRoomAt = 0;
    if (recovered) {
      leagueEvent("restored");
      notify();
    }
    if (next && next.rev > stage.ui.rev) {
      if (moveDelivery && ["waiting", "sending"].includes(moveDelivery.status) && ((_a7 = next.actionRev) != null ? _a7 : next.rev) > moveDelivery.rev) {
        const accepted = next.log.some((move) => move.number > moveDelivery.lastMove && move.side === stage.ui.side && move.from === moveDelivery.action.from && move.to === moveDelivery.action.to && move.recruit === moveDelivery.action.recruit && move.promotion === moveDelivery.action.promotion && !!move.power === !!moveDelivery.action.activate);
        moveDelivery.status = accepted ? "confirmed" : "missing";
      }
      if (roomMutation && ((_b = next.actionRev) != null ? _b : next.rev) > roomMutation.actionRev) finishRoomAction(roomMutation);
      update(next, false, recovered);
    } else {
      if ((next == null ? void 0 : next.clock) && next.rev === stage.ui.rev) {
        stage.ui = { ...stage.ui, clock: next.clock, reactions: next.reactions };
        roomSampleAt = performance.now();
        renderRoomLive();
      }
      if (recovered || renderOnUnchanged) render();
    }
  }
  function watchRoom(current) {
    failedPolls = 0;
    lastRoomSuccess = performance.now();
    roomTicker = setInterval(renderRoomLive, 200);
    roomSync = roomPoller({
      pull(signal) {
        var _a7;
        lastPollStarted = performance.now();
        const needsClock = ((_a7 = stage.ui.clock) == null ? void 0 : _a7.running) && performance.now() - roomSampleAt > 7e3;
        const query = needsClock ? "" : "?after=".concat(stage.ui.rev);
        return roomRequest("".concat(roomPath(current)).concat(query), { key: current.key, timeout: 2400, signal });
      },
      received(next) {
        if (room === current) receiveRoom(next);
      },
      failed(error) {
        if (room !== current) return;
        if (["invalid_seat", "room_expired"].includes(error.message)) {
          forgetRoomSeat(current.code);
          goHome(messages[error.message]);
          return;
        }
        if (lastRoomSuccess > lastPollStarted) return;
        if (pauseForHost(error)) {
          render();
          return;
        }
        if (++failedPolls < 2 || !stage.connection) return;
        if (stage.connection) leagueEvent("lost");
        stage.connection = false;
        render();
      },
      nextDelay() {
        if (retryRoomAt > Date.now()) return Math.min(2147483647, retryRoomAt - Date.now());
        if (document.hidden) return 6500;
        if (failedPolls) return Math.min(3e3, 220 * 2 ** Math.min(failedPolls - 1, 4));
        if (!stage.ui.ready || stage.ui.result) return 950;
        if (stage.pending) return 140;
        const { side, canMove, teams } = stage.ui;
        if (canMove) return 1e3;
        if (teams && teams.next[side] !== teams.self) return 500;
        return 180;
      }
    });
    roomSync.wake();
  }
  function wakeRoom(interrupt = false) {
    if (!roomSync || document.hidden || Date.now() < retryRoomAt) return;
    if (interrupt) roomSync.restart();
    else roomSync.wake();
  }
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) wakeRoom(true);
  });
  window.addEventListener("online", () => wakeRoom(true));
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) wakeRoom(true);
  });
  window.addEventListener("focus", () => wakeRoom());
  async function homeRequest(fn, onError) {
    if (stage.pending || matchmakingSearch) return;
    if (bundledOffline) {
      notify("\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0441\u044C \u043A \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0443, \u0447\u0442\u043E\u0431\u044B \u0438\u0433\u0440\u0430\u0442\u044C \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435.", true);
      return;
    }
    stage.pending = true;
    notify();
    render();
    try {
      const [data, key3] = await fn();
      if (stage.mode === "home") enterRoom(data, key3);
    } catch (error) {
      if (stage.mode === "home" && !(onError == null ? void 0 : onError(error))) {
        if (error.message === "network") notify("\u0421\u0432\u044F\u0437\u044C \u0441 \u043A\u043E\u043C\u043D\u0430\u0442\u043E\u0439 \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u0430\u0441\u044C. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.", true);
        else notify(accessMessage(error), true);
      }
    } finally {
      stage.pending = false;
      render();
    }
  }
  function createRoom(ranked, team, config = homeConfig) {
    return homeRequest(async () => {
      const type = ranked ? "ranked" : team ? "team" : "casual";
      if (team) {
        const signature = JSON.stringify([team, homeConfig, inviteFormat]);
        if (teamCreateSignature !== signature) createKeys.team = null;
        teamCreateSignature = signature;
      }
      const keySlot = config.relic ? "relic-".concat(config.relic) : config !== homeConfig ? "preset-".concat(config.source, "-").concat(config.rule) : type;
      const key3 = createKeys[keySlot] || (createKeys[keySlot] = secureRandomKey(window.crypto));
      const body = ranked ? { key: key3, ranked: true, profileKey: getRankIdentity(true) } : { key: key3, config, format: config.rule === "draft" ? { ...inviteFormat, wins: 1 } : inviteFormat, profileKey: getRankIdentity(), team };
      try {
        const data = await roomRequest("/api/rooms", { body });
        createKeys[keySlot] = null;
        return [data, key3];
      } catch (error) {
        if (error.message === "room_expired") createKeys[keySlot] = null;
        throw error;
      }
    });
  }
  $("create").addEventListener("click", () => createRoom(false));
  for (const control2 of document.querySelectorAll("[data-arena-preset]")) {
    control2.addEventListener("click", () => createRoom(false, void 0, ARENA_PRESETS[control2.dataset.arenaPreset].config));
  }
  $("ranked-rules").textContent = "".concat(POWER_SETS[RANKED_CONFIG.source].name, ". ").concat(VARIANTS[RANKED_CONFIG.rule].copy, " \u0421\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0439 \u043F\u0443\u043B: ").concat(POWER_SETS[RANKED_CONFIG.source].starters.map((id) => STANDS[id].name).join(", "), ". \u041F\u0440\u0438 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B: ").concat(POWER_SETS[RANKED_CONFIG.source].powers.map((id) => STANDS[id].name).join(", "), ".");
  async function openRelicVault(only) {
    const vault = document.createElement("div");
    vault.className = "relic-vault";
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    const cards = document.createElement("div");
    cards.className = "relic-cards";
    const copy = document.createElement("p");
    copy.textContent = only ? "\u041E\u0434\u0438\u043D \u043A\u0435\u0439\u0441 \u0437\u0430 ".concat(RELICS[only].cost, " \u043F\u0435\u0447\u0430\u0442\u0435\u0439. \u041D\u0430\u0433\u0440\u0430\u0434\u0430 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0443 \u043E\u0431\u043E\u0438\u0445 \u0438\u0433\u0440\u043E\u043A\u043E\u0432.") : "\u0417\u0430 \u043F\u043E\u0431\u0435\u0434\u0443, \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043D\u043D\u0443\u044E \u0432 \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u0435, \u043D\u0430\u0447\u0438\u0441\u043B\u044F\u0435\u0442\u0441\u044F ".concat(SIGILS_PER_WIN, " \u043F\u0435\u0447\u0430\u0442\u0435\u0439. \u041A\u0430\u0436\u0434\u0430\u044F \u0440\u0435\u043B\u0438\u043A\u0432\u0438\u044F \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0434\u0438\u043D \u0440\u0430\u0437 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0443 \u043E\u0431\u0435\u0438\u0445 \u0441\u0442\u043E\u0440\u043E\u043D.");
    vault.append(status, copy, cards);
    showDialog(only ? "\u041A\u0435\u0439\u0441 \u043A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u0441\u0442\u0435\u043D\u0434\u043E\u0432" : "\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 \u0440\u0435\u043B\u0438\u043A\u0432\u0438\u0439", [vault]);
    if (bundledOffline) {
      status.textContent = "\u0414\u043B\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u044F \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0430 \u043D\u0443\u0436\u043D\u043E \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043A \u0438\u0433\u0440\u0435.";
      return;
    }
    const key3 = getRankIdentity(true);
    const configFor = (relic) => {
      var _a7;
      return { ...DEFAULT_CONFIG, mode: "classic", source: (_a7 = RELICS[relic].source) != null ? _a7 : "mixed", rule: "none", arena: "ordinary", relic };
    };
    function draw(wallet, revealed) {
      status.textContent = "\u041F\u0435\u0447\u0430\u0442\u0438: ".concat(wallet.balance);
      cards.textContent = "";
      let reward;
      for (const [id, item] of Object.entries(RELICS)) {
        if (only && id !== only) continue;
        const unlocked = wallet.unlocked.includes(id);
        const card = document.createElement("article");
        card.className = "relic-card";
        card.style.setProperty("--relic-color", item.color);
        if (revealed === id) card.classList.add("relic-reveal");
        const sigil = document.createElement("span");
        sigil.className = "relic-sigil";
        sigil.setAttribute("aria-hidden", "true");
        sigil.textContent = item.glyph;
        if (id === "worldCase") {
          card.classList.add("stand-case");
          const exhibit = document.createElement("div");
          exhibit.className = "stand-case-display";
          exhibit.setAttribute("aria-hidden", "true");
          const seal = document.createElement("span");
          seal.textContent = item.glyph;
          exhibit.append(seal);
          card.append(exhibit);
        }
        const heading = document.createElement("h2");
        heading.textContent = item.name;
        const summary = document.createElement("p");
        summary.textContent = item.copy;
        const label = document.createElement("p");
        label.textContent = "".concat(item.kind, " \xB7 ").concat(unlocked ? "\u041E\u0442\u043A\u0440\u044B\u0442\u043E" : item.cost + " \u043F\u0435\u0447\u0430\u0442\u0435\u0439");
        const actions = document.createElement("div");
        actions.className = "hub-actions";
        if (unlocked) {
          const practice = makeButton("\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430", "outline");
          practice.addEventListener("click", () => {
            closeDialog();
            startBot(configFor(id));
          });
          const invite2 = makeButton("\u041F\u043E\u0437\u0432\u0430\u0442\u044C \u0434\u0440\u0443\u0433\u0430", "outline");
          invite2.addEventListener("click", () => {
            closeDialog();
            createRoom(false, void 0, configFor(id));
          });
          actions.append(practice, invite2);
          if (revealed === id) reward = practice;
        } else {
          const unlock = makeButton("\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0435\u0439\u0441", "primary");
          unlock.disabled = wallet.balance < item.cost;
          unlock.addEventListener("click", async () => {
            for (const button of cards.querySelectorAll("button")) button.disabled = true;
            card.classList.add("relic-opening");
            status.textContent = "\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u043C \u043A\u0435\u0439\u0441\u2026";
            try {
              const next = await roomRequest("/api/relics", { key: key3, body: { relic: id } });
              if (currentHubSection === "profile") void showProfileWallet();
              if (vault.isConnected && modal.hasAttribute("open")) {
                sound.play(id === "worldCase" ? "time" : "awaken");
                draw(next, id);
              }
            } catch (issue) {
              if (!vault.isConnected) return;
              draw(wallet);
              status.textContent = issue.message === "insufficient_sigils" ? "\u041F\u0435\u0447\u0430\u0442\u0435\u0439 \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u043B\u043E. \u041E\u0442\u043A\u0440\u043E\u0439 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 \u0437\u0430\u043D\u043E\u0432\u043E, \u0447\u0442\u043E\u0431\u044B \u0441\u0432\u0435\u0440\u0438\u0442\u044C \u0431\u0430\u043B\u0430\u043D\u0441." : "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435. \u041F\u043E\u0432\u0442\u043E\u0440\u0438 \u043F\u043E\u043F\u044B\u0442\u043A\u0443, \u0434\u0432\u043E\u0439\u043D\u043E\u0433\u043E \u0441\u043F\u0438\u0441\u0430\u043D\u0438\u044F \u043D\u0435 \u0431\u0443\u0434\u0435\u0442.";
            }
          });
          actions.append(unlock);
        }
        card.append(sigil, label, heading, summary, actions);
        cards.append(card);
      }
      if (revealed) {
        status.textContent = "\u0420\u0435\u043B\u0438\u043A\u0432\u0438\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \xB7 ".concat(RELICS[revealed].name, " \xB7 \u041F\u0435\u0447\u0430\u0442\u0438: ").concat(wallet.balance);
        reward == null ? void 0 : reward.focus();
      }
    }
    status.textContent = "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435\u2026";
    try {
      const wallet = await roomRequest("/api/relics", { key: key3 });
      if (vault.isConnected) draw(wallet);
    } catch {
      if (vault.isConnected) status.textContent = "\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0435\u0433\u043E \u0441\u043D\u043E\u0432\u0430.";
    }
  }
  $("relic-vault").addEventListener("click", () => void openRelicVault());
  $("stand-case").addEventListener("click", () => void openRelicVault("worldCase"));
  var teamSetup = { w: 2, b: 2, hostSide: "w" };
  $("create-team").addEventListener("click", () => {
    const form = document.createElement("form");
    form.className = "setup-form";
    const fields = document.createElement("div");
    fields.className = "team-rosters";
    const sizes = Object.fromEntries(Array.from({ length: MAX_TEAM_SIZE }, (_, index) => [index + 1, { name: String(index + 1) }]));
    const white = setupField(fields, "team-white-size", "\u0411\u0435\u043B\u044B\u0435", sizes, teamSetup.w);
    const black = setupField(fields, "team-black-size", "\u0427\u0451\u0440\u043D\u044B\u0435", sizes, teamSetup.b);
    form.append(fields);
    const side = setupField(form, "team-host-side", "\u0422\u0432\u043E\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u0430", { w: { name: "\u0411\u0435\u043B\u044B\u0435" }, b: { name: "\u0427\u0451\u0440\u043D\u044B\u0435" } }, teamSetup.hostSide);
    const start2 = makeButton("", "primary wide");
    start2.type = "submit";
    const refresh = () => {
      start2.textContent = "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043C\u0430\u0442\u0447 ".concat(white.value, " \xD7 ").concat(black.value);
    };
    form.addEventListener("change", refresh);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      teamSetup = { w: Number(white.value), b: Number(black.value), hostSide: side.value };
      closeDialog();
      void createRoom(false, teamSetup);
    });
    refresh();
    form.append(start2);
    showDialog("\u041A\u043E\u043C\u0430\u043D\u0434\u043D\u044B\u0439 \u043C\u0430\u0442\u0447", [
      info("\u041E\u0434\u043D\u0430 \u0434\u043E\u0441\u043A\u0430 \u043D\u0430 \u0434\u0432\u0435 \u043A\u043E\u043C\u0430\u043D\u0434\u044B", "\u0411\u0435\u043B\u044B\u0435 \u0438 \u0447\u0451\u0440\u043D\u044B\u0435 \u0445\u043E\u0434\u044F\u0442 \u043F\u043E \u043E\u0447\u0435\u0440\u0435\u0434\u0438. \u0412\u043D\u0443\u0442\u0440\u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u043A\u0430\u0436\u0434\u044B\u0439 \u0438\u0433\u0440\u043E\u043A \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043F\u043E \u043A\u0440\u0443\u0433\u0443."),
      form
    ]);
  });
  function chooseRoomTeam(code, roster, preferred, full) {
    const white = roster.w;
    const black = roster.b;
    const start2 = document.createElement("div");
    start2.className = "team-rosters team-join";
    let highlighted;
    for (const side of TEAM_SIDES) {
      const team = roster[side];
      const button = makeButton("", side === preferred ? "primary" : "outline");
      const name = document.createElement("strong");
      name.textContent = sideName(side);
      const places = document.createElement("small");
      places.textContent = "".concat(team.open, " \u0438\u0437 ").concat(team.size, " \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E");
      button.append(name, places);
      button.disabled = !team.open;
      if (side === preferred && team.open) highlighted = button;
      button.addEventListener("click", () => {
        closeDialog();
        void joinRoom(code, { side, preferred: side });
      });
      start2.append(button);
    }
    const copy = !white.open && !black.open ? "\u0412\u0441\u0435 \u043C\u0435\u0441\u0442\u0430 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0437\u0430\u043D\u044F\u0442\u044B." : full ? "\u0412 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u0435 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435\u0442 \u043C\u0435\u0441\u0442." : "\u0412\u044B\u0431\u0435\u0440\u0438 \u0446\u0432\u0435\u0442 \u0438 \u0437\u0430\u0439\u043C\u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E.";
    showDialog("\u041A\u043E\u043C\u043D\u0430\u0442\u0430 ".concat(white.size, " \xD7 ").concat(black.size), [info("\u0412\u043E\u0439\u0442\u0438 \u0432 \u043A\u043E\u043C\u0430\u043D\u0434\u0443", copy), start2]);
    highlighted == null ? void 0 : highlighted.focus();
  }
  function joinRoom(code, { ranked = false, side, preferred = side } = {}) {
    return homeRequest(async () => {
      const existing = readSession(code);
      if (!joinKey || joinKey.code !== code) joinKey = { code, key: (existing == null ? void 0 : existing.code) === code ? existing.key : secureRandomKey(window.crypto) };
      const key3 = joinKey.key;
      const body = ranked ? { key: key3, ranked: true, profileKey: getRankIdentity(true) } : { key: key3, profileKey: getRankIdentity(), side };
      return [await roomRequest("".concat(roomPath({ code }), "/join"), { body }), key3];
    }, (error) => {
      var _a7;
      if (["choose_team", "team_full"].includes(error.message) && ((_a7 = error.details) == null ? void 0 : _a7.teams)) {
        chooseRoomTeam(code, error.details.teams, preferred, error.message === "team_full");
        return true;
      }
      if (error.message !== "ranked_join" || ranked) return false;
      const button = makeButton("\u0418\u0433\u0440\u0430\u0442\u044C \u043D\u0430 \u0440\u0435\u0439\u0442\u0438\u043D\u0433", "primary wide");
      button.addEventListener("click", () => {
        closeDialog();
        void joinRoom(code, { ranked: true });
      });
      showDialog("\u0420\u0435\u0439\u0442\u0438\u043D\u0433\u043E\u0432\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430", [
        info("\u041F\u0430\u0440\u0442\u0438\u044F \u0432\u043B\u0438\u044F\u0435\u0442 \u043D\u0430 \u0440\u0435\u0439\u0442\u0438\u043D\u0433", "\u041F\u0440\u0430\u0432\u0438\u043B\u0430 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u044B \u0434\u043B\u044F \u0432\u0441\u0435\u0445. \u0417\u0430 \u0438\u0442\u043E\u0433 \u043F\u0430\u0440\u0442\u0438\u0438 \u0440\u0435\u0439\u0442\u0438\u043D\u0433 \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u0440\u0430\u0441\u0442\u0438 \u0438\u043B\u0438 \u0441\u043D\u0438\u0437\u0438\u0442\u044C\u0441\u044F."),
        button
      ]);
      return true;
    });
  }
  $("join").addEventListener("submit", (event) => {
    var _a7;
    event.preventDefault();
    const value2 = $("code").value;
    const incoming = gameInvitation(value2);
    if ((incoming == null ? void 0 : incoming.mode) === "rift") location.assign(invitationPath(incoming));
    else if (incoming) void joinRoom(incoming.code, { preferred: (_a7 = incoming.team) != null ? _a7 : invite === incoming.code ? inviteTeam : void 0 });
    else {
      notify("\u0412\u0432\u0435\u0434\u0438 \u043A\u043E\u0434 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0438\u0437 \u0432\u043E\u0441\u044C\u043C\u0438 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432 \u0438\u043B\u0438 \u0441\u0441\u044B\u043B\u043A\u0443 \u0434\u0440\u0443\u0433\u0430.", true);
      $("code").focus();
    }
  });
  function resumeRoom(existing = readSession()) {
    return homeRequest(async () => {
      if (!existing) throw new Error("room_expired");
      try {
        return [await roomRequest(roomPath(existing), { key: existing.key }), existing.key];
      } catch (error) {
        if (["room_expired", "invalid_seat"].includes(error.message)) forgetRoomSeat(existing.code);
        throw error;
      }
    });
  }
  $("resume").addEventListener("click", () => resumeRoom());
  $("practice").addEventListener("click", () => showBotSetup(homeConfig));
  $("home").addEventListener("click", () => goHome());
  $("setup").addEventListener("click", () => showSetup(homeConfig, saveHomeConfig, "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438"));
  $("room-setup").addEventListener("click", () => {
    showSetup(stage.ui.config, (config) => void roomAction("settings", { config }), "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443");
  });
  $("invite-format").addEventListener("click", () => showRoomFormat(inviteFormat, (format) => {
    inviteFormat = format;
    createKeys.casual = null;
    try {
      localStorage.setItem("chrono-invite-format-v1", JSON.stringify(format));
    } catch {
    }
    render();
  }));
  $("room-format").addEventListener("click", () => showRoomFormat(stage.ui.format, (format) => void roomAction("settings", { config: stage.ui.config, format })));
  async function copyRoomLink(side) {
    if (!room) return;
    const link = inviteLink(location.origin, room.code, side).href;
    try {
      await navigator.clipboard.writeText(link);
      leagueEvent("invite");
      notify(side ? "\u0421\u0441\u044B\u043B\u043A\u0430 \u0437\u0430 ".concat(side === "w" ? "\u0431\u0435\u043B\u044B\u0445" : "\u0447\u0451\u0440\u043D\u044B\u0445", " \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430.") : "\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430. \u041E\u0442\u043F\u0440\u0430\u0432\u044C \u0435\u0451 \u0434\u0440\u0443\u0433\u0443.");
    } catch {
      const field = document.createElement("input");
      field.value = link;
      field.readOnly = true;
      field.setAttribute("aria-label", "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u0443");
      showDialog("\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u0443", [field]);
      field.select();
    }
  }
  async function shareRoomLink(side) {
    if (!room) return;
    const url = inviteLink(location.origin, room.code, side).href;
    if (clientPlatform === "android" && nativeAction("share", url)) return;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: "\u0425\u0440\u043E\u043D\u043E\u0433\u0430\u043C\u0431\u0438\u0442", url });
        leagueEvent("invite");
        return;
      } catch (issue) {
        if (issue.name === "AbortError") return;
      }
    }
    await copyRoomLink(side);
  }
  $("copy").addEventListener("click", () => copyRoomLink());
  $("share-room").addEventListener("click", () => shareRoomLink());
  $("copy-team-white").addEventListener("click", () => shareRoomLink("w"));
  $("copy-team-black").addEventListener("click", () => shareRoomLink("b"));
  $("team-pass").addEventListener("click", () => void roomAction("pass"));
  function finishRoomAction(request) {
    var _a7;
    if (roomMutation !== request) return false;
    roomMutation = null;
    stage.pending = false;
    (_a7 = request.controller) == null ? void 0 : _a7.abort();
    return true;
  }
  async function roomAction(action, body = {}) {
    var _a7, _b, _c, _d;
    if (!room || stage.pending || !stage.connection) return;
    const current = room;
    const request = {
      rev: stage.ui.rev,
      actionRev: (_a7 = stage.ui.actionRev) != null ? _a7 : stage.ui.rev,
      controller: typeof AbortController === "function" ? new AbortController() : null
    };
    roomMutation = request;
    stage.pending = true;
    if (action === "move") moveDelivery = { action: body, rev: request.actionRev, lastMove: (_c = (_b = stage.ui.log[0]) == null ? void 0 : _b.number) != null ? _c : 0, status: "sending" };
    notify();
    try {
      const response = roomRequest("".concat(roomPath(current), "/").concat(action), { body: { ...body, rev: request.rev, actionRev: request.actionRev }, key: current.key, timeout: 3200, signal: (_d = request.controller) == null ? void 0 : _d.signal });
      wakeRoom();
      render();
      const next = await response;
      if (room === current && finishRoomAction(request)) {
        receiveRoom(next, true);
        if (!next.canMove && !next.result && next.ready) wakeRoom(true);
      }
    } catch (error) {
      if (room === current && finishRoomAction(request)) {
        const hostPause = pauseForHost(error);
        if (action === "move" && (moveDelivery == null ? void 0 : moveDelivery.status) === "sending") {
          moveDelivery.status = ["illegal_move", "wrong_turn", "bad_request"].includes(error.message) ? "missing" : "waiting";
        }
        if (!hostPause && error.message !== "network" && error.message !== "stale") notify(accessMessage(error), true);
        render();
        if (hostPause) roomSync.defer(retryRoomAt - Date.now());
        else wakeRoom(true);
      }
    }
  }
  function botTurn(current) {
    return (stage.mode === "bot" || stage.mode === "expedition") && current === localMatch && !current.result && current.position.turn !== practiceSide;
  }
  function playBot(current, action) {
    if (!botTurn(current)) return;
    const next = action && (expedition ? play(current, action, () => 1) : practiceAction(current, action));
    if (!next) return;
    if (expedition) {
      showExpeditionTurn(next, action, false);
      return;
    }
    localMatch = next;
    update(snapshot(localMatch, practiceSide));
    tickBot();
  }
  function finishBotJob(id, action) {
    if (!botJob || botJob.id !== id) return;
    const { current, timer } = botJob;
    clearTimeout(timer);
    botJob = null;
    if (botTurn(current)) playBot(current, action || botMove(current, Math.random, "hard", botConfig.style));
  }
  function pickBot(current) {
    if (expedition) {
      playBot(current, botMove(current, () => 0.5));
      return;
    }
    if (botConfig.level !== "hard" || typeof Worker !== "function") {
      playBot(current, botMove(current, Math.random, botConfig.level, botConfig.style));
      return;
    }
    try {
      if (!botWorker) {
        botWorker = new Worker($("chrono-client").dataset.bot);
        botWorker.addEventListener("message", (event) => finishBotJob(event.data.id, event.data.action));
        botWorker.addEventListener("error", () => {
          botWorker == null ? void 0 : botWorker.terminate();
          botWorker = null;
          if (botJob) finishBotJob(botJob.id);
        });
      }
      const id = ++botJobId;
      botJob = { id, current, timer: setTimeout(() => finishBotJob(id), 2800) };
      botWorker.postMessage({ id, match: current, level: botConfig.level, style: botConfig.style });
    } catch {
      if (botJob) finishBotJob(botJob.id);
      else playBot(current, botMove(current, Math.random, botConfig.level, botConfig.style));
    }
  }
  function tickBot() {
    clearTimeout(botTimer);
    const current = localMatch;
    if (!current || !botTurn(current)) return;
    botTimer = setTimeout(() => {
      if (botTurn(current)) pickBot(current);
    }, botPaces[botConfig.pace].delay);
  }
  function confirmThenMove(action) {
    var _a7;
    if (!boardPrefs.confirmMove || stage.mode === "lesson" || action.activate && powerPreview === action.to) {
      submitMove(action);
      return;
    }
    const { mode, ui } = stage;
    const currentRoom = room;
    const currentMatch = localMatch;
    const destination = squareName(action.to);
    const target = action.activate && ((_a7 = ui.powerTargets[action.from]) == null ? void 0 : _a7.find((move) => move.to === action.to));
    const description = action.recruit ? "\u0412\u044B\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u043D\u0430 ".concat(destination, "?") : target ? previewAbility(target.power||ui.board[action.from].stand, action.from, target, ui.techniqueRules) : "".concat(squareName(action.from), " \u2192 ").concat(destination).concat(action.promotion ? " \xB7 ".concat(pieceNames[action.promotion]) : "");
    const confirm = makeButton("\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0445\u043E\u0434", "primary");
    const cancel = makeButton("\u041E\u0442\u043C\u0435\u043D\u0430", "outline");
    const controls = document.createElement("div");
    controls.className = "board-actions";
    controls.append(cancel, confirm);
    cancel.addEventListener("click", closeDialog);
    confirm.addEventListener("click", () => {
      var _a8, _b;
      closeDialog();
      if (stage.mode === mode && room === currentRoom && localMatch === currentMatch && ((_a8 = stage.ui.actionRev) != null ? _a8 : stage.ui.rev) === ((_b = ui.actionRev) != null ? _b : ui.rev) && stage.ui.canMove && !stage.pending && stage.connection) {
        submitMove(action);
      }
    });
    showDialog("\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0445\u043E\u0434\u0430", [info("\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u0445\u043E\u0434", description), controls]);
    cancel.focus();
  }
  function submitMove(action) {
    var _a7;
    // Epitaph: before sending the selected move, commit a future ordinary move.
    const view=stage.ui;
    if(!action.epitaphConfirmed && view.extra?.stand!=="cMoon" && view.techniqueRules>=7 && !view.platinumHidden && !view.crimsonCasting && ["bot","room"].includes(stage.mode) && view.board.some(p=>p?.side!==view.side&&p?.stand==="crimson")){
      const currentRoom=room,currentMatch=localMatch,revision=view.actionRev??view.rev;
      const form=document.createElement("div");form.className="setup-form";
      const input=document.createElement("input");input.type="text";input.placeholder="e2e4";input.maxLength=5;input.autocomplete="off";input.setAttribute("aria-label","Следующий ход в координатах");
      const label=document.createElement("p");label.textContent="EPITAPH видит следующее намерение после текущего хода. Укажи начальную и конечную клетки (например e4e5). Для превращения допиши q, r, b или n. Если план станет невозможным, игра запишет допустимое намерение автоматически.";
      const controls=document.createElement("div");controls.className="board-actions";
      const cancel=makeButton("Отмена","outline"),auto=makeButton("Автовыбор","outline"),ok=makeButton("Записать намерение","primary");controls.append(cancel,auto,ok);form.append(label,input,controls);
      const send=intent=>{closeDialog();if(room!==currentRoom||localMatch!==currentMatch||(stage.ui.actionRev??stage.ui.rev)!==revision||!stage.ui.canMove||stage.pending)return;submitMove({...action,epitaphConfirmed:true,...(intent?{intent}:{})});};
      const confirm=()=>{const text=input.value.trim().toLowerCase();if(!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(text)||text.slice(0,2)===text.slice(2,4)){input.setCustomValidity("Введи ход в формате e4e5");input.reportValidity();return;}input.setCustomValidity("");send({from:squareIndex(text.slice(0,2)),to:squareIndex(text.slice(2,4)),...(text[4]?{promotion:text[4].toUpperCase()}:{})});};
      input.addEventListener("input",()=>input.setCustomValidity(""));input.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();confirm();}});cancel.addEventListener("click",closeDialog);auto.addEventListener("click",()=>send());ok.addEventListener("click",confirm);showDialog("EPITAPH · Предначертанный ход",[form]);input.focus();return;
    }
    if(action.epitaphConfirmed){const {epitaphConfirmed,...clean}=action;action=clean;}
    if(!action.activate&&!action.recruit&&document.getElementById("diamond-taunt-check")?.checked&&view.diamond?.[view.side==="w"?"b":"w"]?.rage==="ready")action={...action,taunt:true};
    if (stage.mode === "room") {
      void roomAction("move", action);
    } else if (stage.mode === "bot") {
      const before = localMatch;
      const after = practiceAction(before, action);
      if (!after) return;
      if (!localMatch.extra) {
        botUndo.push(localMatch);
        if (botUndo.length > 12) botUndo.shift();
      }
      localMatch = after;
      update(snapshot(localMatch, practiceSide));
      tickBot();
    } else if (stage.mode === "lesson" && !lessonState.complete) {
      const { drill, step, steps, day } = lessonState;
      const objective = steps[step];
      if (Boolean(action.activate) !== objective.activate) {
        lessonState.feedback = objective.activate ? "\u0412\u044B\u0431\u0435\u0440\u0438 \u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044F \u0437\u0430\u0440\u044F\u0434\u0430 \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0446\u0435\u043B\u0438 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438\xBB." : "\u0422\u0435\u043F\u0435\u0440\u044C \u043D\u0443\u0436\u0435\u043D \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0445\u043E\u0434.";
        render();
        return;
      }
      if (action.from !== objective.from || action.to !== objective.to) {
        lessonState.feedback = "\u042D\u0442\u043E\u0442 \u0445\u043E\u0434 \u0432\u043E\u0437\u043C\u043E\u0436\u0435\u043D. \u0414\u043B\u044F \u0440\u0435\u0448\u0435\u043D\u0438\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u044C \u0446\u0435\u043B\u044C \u0437\u0430\u0434\u0430\u043D\u0438\u044F \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0443.";
        render();
        return;
      }
      const solved = play(localMatch, action, () => 1);
      if (!solved) return;
      localMatch = solved;
      lessonState.feedback = "";
      lessonState.step++;
      lessonState.complete = lessonState.step === steps.length;
      const view = snapshot(solved, "w");
      if (lessonState.complete) {
        leagueEvent("lesson");
        const tactic = (_a7 = lessonState.weekly) != null ? _a7 : techniqueWeeklyTactic(solved.log[0]);
        if (tactic) completeWeeklyTactic(window.localStorage, tactic);
        if (!lessonState.weekly) {
          const progress = day ? solvedTactics : lessonDone;
          progress.add(day != null ? day : drill.power);
          try {
            localStorage.setItem(day ? tacticProgressKey : "chrono-lessons-v1", JSON.stringify([...progress].slice(day ? -30 : -LESSONS.length)));
          } catch {
          }
        }
        view.result = void 0;
        view.canMove = false;
      }
      update(view);
      if (objective.reply) {
        const session = lessonState;
        botTimer = setTimeout(() => {
          if (lessonState !== session || localMatch !== solved) return;
          const reply = play(solved, objective.reply, () => 1);
          if (!reply) return;
          localMatch = reply;
          const replyView = snapshot(reply, "w");
          if(session.complete) { replyView.result = void 0; replyView.canMove = false; }
          update(replyView);
        }, 360);
      }
      $("lesson-replay").hidden = !lessonState.complete || !lessonEffect;
    } else if (stage.mode === "expedition") {
      const next = play(localMatch, action, () => 1);
      if (next) showExpeditionTurn(next, action, true);
    }
  }
  function chooseSquare(square2) {
    var _a7, _b, _c, _d, _e;
    const view = stage.ui;
    if (!view.canMove || stage.pending || !stage.connection) {
      if (stage.mode === "room") wakeRoom();
      if (!stage.pending && ((_a7 = view.board[square2]) == null ? void 0 : _a7.stand)) {
        stage.inspected = stage.inspected === square2 ? null : square2;
        render();
      }
      return;
    }
    if (stage.recruit) {
      if ((_c = (_b = view.recruitTargets) == null ? void 0 : _b[stage.recruit]) == null ? void 0 : _c.includes(square2)) {
        confirmThenMove({ recruit: stage.recruit, to: square2 });
        return;
      }
      stage.recruit = null;
    }
    const destinations = stage.armed ? view.powerTargets : view.targets;
    const candidates = (_d = destinations[stage.selected]) != null ? _d : [];
    const move = candidates.find((candidate) => candidate.to === square2);
    if (move) {
      if (stage.armed && stage.mode !== "lesson" && powerPreview !== move.to) {
        powerPreview = move.to;
        render();
        return;
      }
      commitBoardTarget(stage.selected, move, stage.armed);
      return;
    }
    if (stage.armed && candidates.some((candidate) => {
      var _a8;
      return (_a8 = candidate.effects) == null ? void 0 : _a8.includes(square2);
    })) return;
    const piece = view.board[square2];
    const canInspect = ((_e = view.extra) == null ? void 0 : _e.from) === void 0 && (piece == null ? void 0 : piece.side) === view.side;
    powerPreview = null;
    stage.selected = stage.selected !== square2 && (view.targets[square2] || view.powerTargets[square2] || canInspect) ? square2 : null;
    stage.inspected = stage.selected === null && (piece == null ? void 0 : piece.stand) ? square2 : null;
    stage.armed = false;
    render();
  }
  function commitBoardTarget(from, move, activate = false) {
    const action = { from, to: move.to, activate };
    if (move.promotion) showPromotion(action);
    else confirmThenMove(action);
  }
  function interactiveBoardStamp() {
    var _a7;
    return (_a7 = stage.ui.actionRev) != null ? _a7 : stage.ui.rev;
  }
  function draggableBoard() {
    return boardPrefs.dragMoves && stage.mode !== "lesson" && stage.ui.canMove && !stage.pending && stage.connection && !stage.armed && !stage.recruit;
  }
  var dragPiece = document.createElement("img");
  dragPiece.className = "drag-piece";
  dragPiece.alt = "";
  function draggedTile(event) {
    var _a7;
    const cell = (_a7 = document.elementFromPoint(event.clientX, event.clientY)) == null ? void 0 : _a7.closest("[data-square]");
    return cell && board.contains(cell) ? cell : null;
  }
  bindBoardPointer(board, {
    accepts(event) {
      const tile = event.target.closest('.cell[data-draggable="true"]');
      if (!tile || !board.contains(tile) || !draggableBoard()) return null;
      return { from: squareIndex(tile.dataset.square), tile, rev: interactiveBoardStamp(), mode: stage.mode, room };
    },
    moved(event, data) {
      var _a7, _b;
      if (!draggableBoard() || interactiveBoardStamp() !== data.rev || stage.mode !== data.mode || room !== data.room) return;
      if (!dragPiece.isConnected) {
        dragPiece.src = tiles[data.from].image.src;
        dragPiece.style.width = "".concat(data.tile.getBoundingClientRect().width, "px");
        document.body.append(dragPiece);
        stage.selected = data.from;
        stage.inspected = null;
        render();
        data.tile.classList.add("drag-origin");
      }
      dragPiece.style.left = "".concat(event.clientX, "px");
      dragPiece.style.top = "".concat(event.clientY, "px");
      (_a7 = data.hover) == null ? void 0 : _a7.classList.remove("drag-hover");
      data.hover = draggedTile(event);
      const to = data.hover && squareIndex(data.hover.dataset.square);
      if ((_b = stage.ui.targets[data.from]) == null ? void 0 : _b.some((move) => move.to === to)) data.hover.classList.add("drag-hover");
    },
    released(event, data) {
      var _a7;
      if (!dragPiece.isConnected || !draggableBoard() || interactiveBoardStamp() !== data.rev || stage.mode !== data.mode || room !== data.room) return;
      const tile = draggedTile(event);
      const to = tile && squareIndex(tile.dataset.square);
      const target = (_a7 = stage.ui.targets[data.from]) == null ? void 0 : _a7.find((move) => move.to === to);
      if (target) commitBoardTarget(data.from, target);
    },
    cleared(data) {
      var _a7;
      dragPiece.remove();
      data.tile.classList.remove("drag-origin");
      (_a7 = data.hover) == null ? void 0 : _a7.classList.remove("drag-hover");
    }
  });
  $("board-power").addEventListener("click", () => {
    const entry = guideAbility();
    if (!entry || !stage.ui.canMove || stage.pending || !stage.connection || !stage.ui.powerTargets[entry.square]) return;
    stage.selected = entry.square;
    stage.inspected = null;
    stage.armed = !stage.armed;
    powerPreview = null;
    render();
  });
  function pendingPowerTarget() {
    var _a7;
    return stage.armed && stage.connection && !stage.pending && stage.ui.canMove ? (_a7 = stage.ui.powerTargets[stage.selected]) == null ? void 0 : _a7.find((move) => move.to === powerPreview) : null;
  }
  function renderAbilityPreview() {
    const panel = $("power-preview");
    const target = pendingPowerTarget();
    panel.hidden = !target;
    if (target) $("power-preview-copy").textContent = previewAbility(target.power||stage.ui.board[stage.selected].stand, stage.selected, target, stage.ui.techniqueRules);
  }
  $("power-preview-confirm").addEventListener("click", () => {
    const target = pendingPowerTarget();
    if (target) commitBoardTarget(stage.selected, target, true);
  });
  $("power-preview-cancel").addEventListener("click", () => {
    powerPreview = null;
    stage.armed = false;
    render();
    if (!$("board-power").hidden) $("board-power").focus({ preventScroll: true });
  });
  function phoneAction() {
    for (const [id, label] of [
      ["expedition-next", "\u0414\u0430\u043B\u044C\u0448\u0435"],
      ["expedition-retry", "\u041F\u043E\u0432\u0442\u043E\u0440"],
      ["lesson-next", "\u0414\u0430\u043B\u044C\u0448\u0435"],
      ["power-preview-confirm", "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C"],
      ["board-power", stage.armed ? "\u041E\u0442\u043C\u0435\u043D\u0430" : "\u0422\u0435\u0445\u043D\u0438\u043A\u0430"],
      ["team-pass", "\u0421\u043E\u044E\u0437\u043D\u0438\u043A\u0443"]
    ]) {
      const node = $(id);
      if (!node.hidden && !node.disabled && !node.closest("[hidden]")) return { node, label };
    }
    return null;
  }
  $("phone-board").addEventListener("click", () => {
    board.closest(".board-frame").scrollIntoView({ block: "center" });
  });
  $("phone-action").addEventListener("click", () => {
    var _a7;
    return (_a7 = phoneAction()) == null ? void 0 : _a7.node.click();
  });
  $("arena-options").querySelector(".action-menu-items").addEventListener("click", (event) => {
    if (event.target.closest("button:not(#sound)")) $("arena-options").open = false;
  });
  $("phone-settings").addEventListener("click", () => {
    const form = document.createElement("div");
    form.className = "setup-form";
    const actions = document.createElement("div");
    actions.className = "arena-quick-menu";
    for (const id of ["sound", "sound-settings", "flip-board", "board-focus", "effect-legend", "rules", "copy-moves"]) {
      const source = $(id);
      if (source.hidden) continue;
      const item = makeButton(source.textContent, "outline");
      item.addEventListener("click", () => {
        if (id !== "sound") closeDialog();
        source.click();
        item.textContent = source.textContent;
      });
      actions.append(item);
    }
    form.append(actions);
    for (const [key3, label] of [
      ["dragMoves", "\u0425\u043E\u0434 \u043F\u0435\u0440\u0435\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u043D\u0438\u0435\u043C"],
      ["confirmMove", "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0442\u044C \u0445\u043E\u0434"],
      ["vibration", "\u0412\u0438\u0431\u0440\u043E\u043E\u0442\u043A\u043B\u0438\u043A"],
      ["leftHand", "\u041F\u0430\u043D\u0435\u043B\u044C \u043F\u043E\u0434 \u043B\u0435\u0432\u0443\u044E \u0440\u0443\u043A\u0443"],
      ["phoneBar", "\u041D\u0438\u0436\u043D\u044F\u044F \u043F\u0430\u043D\u0435\u043B\u044C"]
    ]) {
      const row = document.createElement("label");
      row.className = "deck-toggle";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = boardPrefs[key3];
      checkbox.addEventListener("change", () => {
        boardPrefs = { ...boardPrefs, [key3]: checkbox.checked };
        if (key3 === "vibration" && checkbox.checked) vibrateCue(15);
        updateBoardPrefs();
        render();
      });
      row.append(checkbox, label);
      form.append(row);
    }
    const all = makeButton("\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435 \u0434\u043E\u0441\u043A\u0438", "outline");
    all.addEventListener("click", openBoardSettings);
    const done = makeButton("\u0413\u043E\u0442\u043E\u0432\u043E", "primary");
    done.addEventListener("click", closeDialog);
    form.append(all, done);
    showDialog("\u041C\u0435\u043D\u044E \u043F\u0430\u0440\u0442\u0438\u0438", [form]);
  });
  $("sync").addEventListener("click", () => wakeRoom(true));
  $("guide-help").addEventListener("click", () => {
    const entry = guideAbility();
    if (entry) showPowerDetails(entry.id);
  });
  $("rematch").addEventListener("click", () => {
    var _a7;
    if (stage.mode === "bot") {
      if (activeExperiment) showBotSetup(activeExperiment.config, activeExperiment);
      else showSetup(stage.ui.config, (config) => showBotSetup(config), "\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0440\u0435\u0432\u0430\u043D\u0448");
    } else if (stage.mode === "room" && stage.ui.isHost && !stage.ui.ranking && !stage.ui.series) {
      showSetup((_a7 = stage.ui.rematchConfig) != null ? _a7 : stage.ui.config, (config) => void roomAction("rematch", { config }), "\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0438\u0442\u044C \u0440\u0435\u0432\u0430\u043D\u0448");
    } else if (stage.mode === "room") {
      void roomAction("rematch");
    }
  });
  $("resign").addEventListener("click", () => {
    const prompt = document.createElement("p");
    prompt.textContent = stage.ui.teams ? "\u0422\u044B \u0441\u0434\u0430\u0451\u0448\u044C \u043F\u0430\u0440\u0442\u0438\u044E \u0437\u0430 \u0432\u0441\u044E \u043A\u043E\u043C\u0430\u043D\u0434\u0443. \u041F\u043E\u0431\u0435\u0434\u0430 \u0434\u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0434\u0440\u0443\u0433\u043E\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u0435." : "\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0443 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0431\u0435\u0434\u0430.";
    const confirm = makeButton("\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0441\u0434\u0430\u0447\u0443", "secondary");
    confirm.addEventListener("click", () => {
      closeDialog();
      void roomAction("resign");
    });
    showDialog("\u0421\u0434\u0430\u0442\u044C\u0441\u044F?", [prompt, confirm]);
  });
  function makeButton(text, css) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = css;
    button.textContent = text;
    return button;
  }
  function replaceContents(element2, ...children) {
    element2.textContent = "";
    element2.append(...children);
  }
  function mountBoard(side) {
    if (orientation === side) return;
    motion.clear();
    orientation = side;
    tiles = [];
    const fragment = document.createDocumentFragment();
    const screenCells = [];
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const file = side === "b" ? 7 - col : col;
        const rank = side === "b" ? row : 7 - row;
        const square2 = file + rank * 8;
        const button = makeButton("", "cell");
        button.dataset.square = squareName(square2);
        button.dataset.dark = (file + rank) % 2 === 0;
        button.tabIndex = row === 0 && col === 0 ? 0 : -1;
        const marker = document.createElement("span");
        const image = document.createElement("img");
        const gem = document.createElement("span");
        const effect = document.createElement("span");
        const objective = document.createElement("span");
        const arenaMark = document.createElement("span");
        const ward = document.createElement("span");
        const kiraMarker = document.createElement("span"); kiraMarker.className="kira-marker"; kiraMarker.setAttribute("aria-hidden","true");
        marker.className = "mark";
        gem.className = "gem";
        effect.className = "tile-effect";
        effect.setAttribute("aria-hidden", "true");
        objective.className = "square-objective";
        objective.setAttribute("aria-hidden", "true");
        arenaMark.className = "arena-mark";
        arenaMark.setAttribute("aria-hidden", "true");
        ward.className = "ward-mark";
        ward.setAttribute("aria-hidden", "true");
        image.alt = "";
        image.draggable = false;
        button.append(image, marker, gem, effect, objective, arenaMark, ward, kiraMarker);
        for (const [needed, name, value2] of [[col === 0, "rank", rank + 1], [row === 7, "file", "abcdefgh"[file]]]) {
          if (!needed) continue;
          const coordinate = document.createElement("span");
          coordinate.className = name;
          coordinate.textContent = value2;
          coordinate.setAttribute("aria-hidden", "true");
          button.append(coordinate);
        }
        button.addEventListener("click", () => chooseSquare(square2));
        screenCells.push(button);
        button.addEventListener("keydown", (event) => {
          const delta = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[event.key];
          if (!delta) return;
          event.preventDefault();
          const r = Math.max(0, Math.min(7, row + delta[0]));
          const c = Math.max(0, Math.min(7, col + delta[1]));
          const next = screenCells[r * 8 + c];
          button.tabIndex = -1;
          next.tabIndex = 0;
          next.focus();
        });
        tiles[square2] = { button, image };
        fragment.append(button);
      }
    }
    replaceContents(board, fragment);
  }
  function renderBoard() {
    var _a7, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z;
    const view = stage.ui;
    mountBoard(flipped ? other(view.side) : view.side);
    const world = ["world","madeInHeaven"].includes((_a7 = view.extra) == null ? void 0 : _a7.stand) && !view.result ? view.extra.from : null;
    board.dataset.world = String(world !== null);
    const wave = $("world-wave");
    wave.hidden = world === null;
    if (world !== null) {
      const file = world % 8, rank = world >> 3;
      wave.style.setProperty("--world-x", "".concat((orientation === "b" ? 7.5 - file : file + 0.5) * 12.5, "%"));
      wave.style.setProperty("--world-y", "".concat((orientation === "b" ? rank + 0.5 : 7.5 - rank) * 12.5, "%"));
      wave.style.setProperty("--time-lock", "".concat(timeLock, "ms"));
    }
    const destinations = stage.armed ? view.powerTargets : view.targets;
    const activeTargets = stage.recruit ? ((_c = (_b = view.recruitTargets) == null ? void 0 : _b[stage.recruit]) != null ? _c : []).map((to) => ({ to })) : (_d = destinations[stage.selected]) != null ? _d : [];
    const targets = new Map(activeTargets.map((target) => [target.to, target]));
    const focusPower = pendingPowerTarget();
    const effects2 = new Set(stage.armed ? (focusPower ? [focusPower] : activeTargets).flatMap((target) => {
      var _a8;
      return (_a8 = target.effects) != null ? _a8 : [];
    }) : []);
    const journal = view.log.find((move) => move.number === historyMove);
    const highlighted = [journal == null ? void 0 : journal.from, journal == null ? void 0 : journal.to, journal == null ? void 0 : journal.pullTo, journal == null ? void 0 : journal.wallTo, ...(_e = journal == null ? void 0 : journal.affected) != null ? _e : []];
    const last = view.log[0];
    const selectedPiece = view.board[stage.selected];
    const color = (_f = STANDS[selectedPiece == null ? void 0 : selectedPiece.stand]) == null ? void 0 : _f.color;
    const missionTargets = expedition ? expeditionMarkers(expedition.route[expedition.chapter], localMatch) : [];
    board.style.setProperty("--stand", color || "var(--gold)");
    const allowDrag = draggableBoard();
    for (const [idx, { button, image }] of tiles.entries()) {
      const piece = view.board[idx];
      const evolution = standEvolution((piece == null ? void 0 : piece.side) === view.side ? (_h = (_g = view.ranking) == null ? void 0 : _g.trophies) != null ? _h : fameProfile == null ? void 0 : fameProfile.trophies : (_i = view.ranking) == null ? void 0 : _i.opponentTrophies);
      const activeAct = ["rasengan", "chidori", "infinity", "flameAlchemy", "cMoon"].includes(piece == null ? void 0 : piece.stand) ? (_j = view.evolution) != null ? _j : 1 : 1;
      button.dataset.evolution = (piece == null ? void 0 : piece.stand) ? String(view.evolution > 1 ? view.evolution : evolution.level) : "";
      button.dataset.draggable = String(allowDrag && !!((_k = view.targets[idx]) == null ? void 0 : _k.length));
      const target = targets.get(idx);
      const resonance = ((_l = view.rule) == null ? void 0 : _l.id) === "resonance" && RESONANCE_SQUARES.includes(idx);
      const missionTarget = missionTargets.includes(idx);
      const goal = missionTarget || view.mode === "summit" && RESONANCE_SQUARES.includes(idx);
      const bastion = (_m = view.bastions) == null ? void 0 : _m.includes(idx);
      const warded = idx === view.shield || ((_n = view.warded) == null ? void 0 : _n.includes(idx));
      const blocked = idx === view.barrier || ((_o = view.barriers) == null ? void 0 : _o.includes(idx));
      const wall = ((_q = (_p = view.arena) == null ? void 0 : _p.walls) == null ? void 0 : _q.includes(idx)) || idx === view.solidBarrier || ((_r = view.solidBarriers) == null ? void 0 : _r.includes(idx));
      const frozen = idx === view.jam || ((_s = view.jammed) == null ? void 0 : _s.includes(idx));
      const portal = (_v = (_u = (_t = view.arena) == null ? void 0 : _t.gates) == null ? void 0 : _u.findIndex((pair) => pair.includes(idx))) != null ? _v : -1;
      const lastCell = [last == null ? void 0 : last.from, last == null ? void 0 : last.to, last == null ? void 0 : last.pullTo, last == null ? void 0 : last.wallTo, ...(_w = last == null ? void 0 : last.affected) != null ? _w : []].includes(idx);
      button.className = [
        "cell",
        idx === stage.selected && "selected",
        lastCell && "last",
        last?.from === idx && last.from !== last.to && "last-origin",
        last?.to === idx && "last-destination",
        lastCell && last.side === view.side && "own-last",
        idx === world && "world-carrier",
        (last == null ? void 0 : last.power) && lastCell && "ability-recent",
        (focusPower == null ? void 0 : focusPower.to) === idx && "pending-target",
        highlighted.includes(idx) && "journal-cell",
        (piece == null ? void 0 : piece.shadow) && "shadow-unit",
        ((_x = view.muted) == null ? void 0 : _x.includes(idx)) && "muted-unit",
        idx === view.check && "check",
        warded && "shield",
        frozen && "jammed",
        blocked && "barrier",
        resonance && "resonance",
        goal && "goal",
        missionTarget && "expedition-target",
        bastion && "bastion",
        target && "target",
        effects2.has(idx) && !target && "effect-preview",
        wall && "wall",
        portal >= 0 && "portal-".concat(portal),
        ((target == null ? void 0 : target.capture) || (target == null ? void 0 : target.mark)) && "ring",
        target && stage.armed && "power-target",
        (piece == null ? void 0 : piece.stand) && "charged"
      ].filter(Boolean).join(" ");
      const tankSide=["w","b"].find(side=>view.kira?.[side]?.tank===idx);
      button.dataset.kiraTank=tankSide??"";
      const vortex=view.spin?.vortices?.find(v=>v.square===idx);button.dataset.spinVortex=vortex?.owner??"";
      const stone=view.diamond?.stones?.includes(idx);button.dataset.diamondStone=String(!!stone);
      const marker=button.querySelector(".kira-marker"); if(marker)marker.textContent=stone?"🗿":tankSide?"💣":vortex?"🌀":"";
      button.dataset.kiraMine=String(view.kira?.[view.side]?.mine===idx);
      const icon = piece ? "/".concat(piece.side).concat(piece.kind, ".png") : "";
      if (icon && image.getAttribute("src") !== icon) image.src = icon;
      image.hidden = !piece;
      if (piece == null ? void 0 : piece.stand) button.style.setProperty("--gem", STANDS[piece.stand].color);
      let label = squareName(idx);
      if(tankSide)label+=", SHEER HEART ATTACK";
      if(vortex)label+=", Воронка бесконечного вращения";
      if(stone)label+=", YO, ANGELO! Непроходимая клетка";
      if(view.kira?.[view.side]?.mine===idx)label+=", твоя скрытая клетка KILLER QUEEN";
      if (piece) label += ", ".concat(piece.side === "w" ? "\u0431\u0435\u043B\u044B\u0435" : "\u0447\u0451\u0440\u043D\u044B\u0435", ", ").concat(pieceNames[piece.kind]);
      if (piece == null ? void 0 : piece.stand) label += ", ".concat(STANDS[piece.stand].name, ", \u0438\u0433\u0440\u043E\u0432\u043E\u0439 ACT ").concat(activeAct, ", \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435 ").concat(evolution.act, ", \u0440\u0430\u043D\u0433 ").concat(evolution.rank);
      if ((_y = view.muted) == null ? void 0 : _y.includes(idx)) label += ", \u0442\u0435\u0445\u043D\u0438\u043A\u0438 \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u044B \u043D\u0430 \u043E\u0434\u0438\u043D \u043E\u0442\u0432\u0435\u0442, \u043E\u0431\u044B\u0447\u043D\u044B\u0435 \u0445\u043E\u0434\u044B \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B";
      if (piece == null ? void 0 : piece.shadow) label += ", \u043F\u0440\u0438\u0437\u0432\u0430\u043D\u043D\u0430\u044F \u0442\u0435\u043D\u044C";
      if (idx === world) label += ", \u0434\u0435\u043B\u0430\u0435\u0442 \u0432\u0442\u043E\u0440\u043E\u0439 \u0445\u043E\u0434 THE WORLD";
      if (target) label += ", \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430\u044F \u0446\u0435\u043B\u044C";
      if ((focusPower == null ? void 0 : focusPower.to) === idx) label += ", \u0446\u0435\u043B\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u0430, \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u043D\u0430\u0436\u0430\u0442\u0438\u0435 \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C";
      if (highlighted.includes(idx)) label += ", \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u0430 \u0432 \u0436\u0443\u0440\u043D\u0430\u043B\u0435";
      if (effects2.has(idx) && !target) label += ", \u043A\u043B\u0435\u0442\u043A\u0430 \u044D\u0444\u0444\u0435\u043A\u0442\u0430";
      if (warded) label += ", \u043F\u043E\u0434 \u0449\u0438\u0442\u043E\u043C";
      if (frozen) label += ((_z = view.statusDurations) == null ? void 0 : _z.jam) ? ", \u0441\u043A\u043E\u0432\u0430\u043D\u044B \u0435\u0449\u0451 " + view.statusDurations.jam + " \u043F\u043E\u043B\u0443\u0445\u043E\u0434\u0430" : ", \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0445\u043E\u0434\u0438\u0442\u044C \u0434\u043E \u043A\u043E\u043D\u0446\u0430 \u043E\u0442\u0432\u0435\u0442\u0430";
      if (blocked) label += ", \u043F\u043E\u0434 \u0437\u0430\u0441\u043B\u043E\u043D\u043E\u043C";
      if (resonance) label += ", \u0443\u0441\u0438\u043B\u0435\u043D\u043D\u043E\u0435 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u0435";
      if (goal) label += missionTarget ? ", \u0446\u0435\u043B\u044C \u044D\u043A\u0441\u043F\u0435\u0434\u0438\u0446\u0438\u0438" : ", \u0446\u0435\u043B\u044C \u0434\u043B\u044F \u043A\u043E\u0440\u043E\u043B\u044F";
      if (bastion) label += ", \u0431\u0430\u0441\u0442\u0438\u043E\u043D";
      if (wall) label += ", \u0441\u0442\u0435\u043D\u0430";
      if (portal >= 0) label += ", \u043F\u043E\u0440\u0442\u0430\u043B ".concat(portal === 0 ? "\u0444\u0438\u043E\u043B\u0435\u0442\u043E\u0432\u043E\u0439" : "\u0431\u0438\u0440\u044E\u0437\u043E\u0432\u043E\u0439", " \u043F\u0430\u0440\u044B");
      button.setAttribute("aria-label", label);
      button.setAttribute("aria-pressed", String(idx === stage.selected));
    }
  }
  function renderPlayer(id, side, caption, status, active) {
    var _a7, _b, _c, _d, _e, _f;
    const player = $(id);
    player.dataset.side = side;
    player.classList.toggle("active", active);
    player.querySelector(".player-name").textContent = caption;
    const { teams, ranking, rival } = stage.ui;
    const avatar = teams ? (_a7 = teams.players[side][teams.next[side]]) == null ? void 0 : _a7.avatar : id === "you" ? (_b = ranking == null ? void 0 : ranking.avatar) != null ? _b : fameProfile == null ? void 0 : fameProfile.avatar : (_c = ranking == null ? void 0 : ranking.opponentAvatar) != null ? _c : rival == null ? void 0 : rival.avatar;
    player.querySelector(".player-token").textContent = (_d = FAME_AVATARS[avatar]) != null ? _d : "";
    player.querySelector(".player-state").textContent = status;
    const symbols2 = { Q: "\u265B", R: "\u265C", B: "\u265D", N: "\u265E", P: "\u265F" };
    const taken = (_f = (_e = stage.ui.taken) == null ? void 0 : _e[side]) != null ? _f : [];
    let captures = player.querySelector(".taken-pieces");
    if (!captures) {
      captures = document.createElement("span");
      captures.className = "taken-pieces";
      player.append(captures);
    }
    const text = Object.keys(symbols2).flatMap((kind) => {
      const count = taken.filter((piece) => piece === kind).length;
      return count ? ["".concat(symbols2[kind]).concat(count > 1 ? count : "")] : [];
    }).join(" ");
    captures.hidden = !text;
    captures.textContent = text;
    captures.setAttribute("aria-label", "\u0412\u0437\u044F\u0442\u044B\u0435 \u0444\u0438\u0433\u0443\u0440\u044B: ".concat(taken.map((kind) => pieceNames[kind]).join(", ")));
  }
  function teamPlayerName(teams, side, index) {
    var _a7;
    return ((_a7 = teams.players[side][index]) == null ? void 0 : _a7.name) || "\u0418\u0433\u0440\u043E\u043A ".concat(index + 1);
  }
  var lastTeamRoster;
  function renderTeamRoom(view) {
    const teams = view.teams;
    $("team-room").hidden = !teams;
    $("team-share").hidden = !teams || view.ready;
    $("team-pass").hidden = !teams || !view.canMove || !!view.extra || teams.players[view.side].length < 2;
    $("team-pass").disabled = stage.pending || !stage.connection;
    if (!teams) {
      $("team-turn-order").hidden = true;
      return;
    }
    const missing = (side) => teams.players[side].filter((player) => !player).length;
    $("team-code").textContent = view.code;
    $("copy-team-white").disabled = missing("w") === 0;
    $("copy-team-black").disabled = missing("b") === 0;
    const status = $("team-room-status");
    const copy = !view.ready ? "\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0445 \u043C\u0435\u0441\u0442 \xB7 ".concat(missing("w") + missing("b")) : view.result ? view.rematchRequested || view.opponentRequestsRematch ? "\u041A\u0430\u043F\u0438\u0442\u0430\u043D \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0438\u043B \u0440\u0435\u0432\u0430\u043D\u0448." : "\u0420\u0435\u0432\u0430\u043D\u0448 \u043C\u043E\u0433\u0443\u0442 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0438\u0442\u044C \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u044B." : "";
    status.hidden = !copy;
    if (status.textContent !== copy) status.textContent = copy;
    const active = view.ready && !view.result;
    const order = $("team-turn-order");
    order.hidden = !active;
    if (active) {
      const current = teamPlayerName(teams, view.turn, teams.next[view.turn]);
      const followingSide = other(view.turn);
      const following = teamPlayerName(teams, followingSide, teams.next[followingSide]);
      order.textContent = "\u0421\u0435\u0439\u0447\u0430\u0441 \u0445\u043E\u0434\u0438\u0442 ".concat(current, " \xB7 \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0437\u0430 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u043E\u0432: ").concat(following);
      const size = teams.players[view.turn].length;
      if (size > 1) order.textContent += " \xB7 \u041F\u043E \u043E\u0447\u0435\u0440\u0435\u0434\u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u044B: ".concat(teamPlayerName(teams, view.turn, (teams.next[view.turn] + 1) % size));
    }
    const stamp = JSON.stringify([teams, view.side, active, view.turn]);
    if (lastTeamRoster === stamp) return;
    lastTeamRoster = stamp;
    const cards = TEAM_SIDES.map((side) => {
      var _a7;
      const card = document.createElement("section");
      card.className = "team-roster";
      card.dataset.side = side;
      const heading = document.createElement("h3");
      const size = teams.players[side].length;
      heading.textContent = "".concat(sideName(side), " \xB7 ").concat(size - missing(side), "/").concat(size);
      const list = document.createElement("ol");
      for (const [index, player] of teams.players[side].entries()) {
        const row = document.createElement("li");
        const self = view.side === side && index === teams.self;
        const current = active && view.turn === side && teams.next[side] === index;
        if (current) row.setAttribute("aria-current", "true");
        row.dataset.seat = player ? "taken" : "open";
        const token = document.createElement("span");
        token.className = "team-token";
        token.setAttribute("aria-hidden", "true");
        token.textContent = player ? (_a7 = FAME_AVATARS[player.avatar]) != null ? _a7 : side === "w" ? "\u2658" : "\u265E" : "\u25CB";
        const name = document.createElement("div");
        const nickname = document.createElement("strong");
        nickname.textContent = player ? teamPlayerName(teams, side, index) : "\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E";
        const tag = [self && "\u0422\u044B", player && index === 0 && "\u041A\u0430\u043F\u0438\u0442\u0430\u043D", current && "\u0425\u043E\u0434\u0438\u0442"].filter(Boolean).join(" \xB7 ");
        name.append(nickname);
        if (tag) {
          const detail = document.createElement("small");
          detail.textContent = tag;
          name.append(detail);
        }
        row.append(token, name);
        list.append(row);
      }
      card.append(heading, list);
      return card;
    });
    replaceContents($("team-rosters"), ...cards);
  }
  function timeControlLabel(format) {
    return format.minutes ? "".concat(format.minutes, " \u043C\u0438\u043D + ").concat(format.increment, " \u0441\u0435\u043A") : "\u0411\u0435\u0437 \u0442\u0430\u0439\u043C\u0435\u0440\u0430";
  }
  function inviteFormatLabel(format) {
    return "".concat(timeControlLabel(format), " \xB7 ").concat(format.wins > 1 ? "\u0434\u043E ".concat(format.wins, " \u043F\u043E\u0431\u0435\u0434") : "\u041E\u0434\u043D\u0430 \u043F\u0430\u0440\u0442\u0438\u044F");
  }
  var reactionButtons = Object.entries(ROOM_REACTIONS).map(([key3, text]) => {
    const control2 = makeButton(text, "outline");
    control2.addEventListener("click", () => void sendReaction(key3));
    $("reaction-buttons").append(control2);
    return control2;
  });
  async function sendReaction(key3) {
    const current = room;
    if (!current || reactionRequest || !stage.connection || !stage.ui.reactions) return;
    const request = {};
    reactionRequest = request;
    renderRoomLive();
    try {
      const next = await roomRequest("".concat(roomPath(current), "/reaction"), { key: current.key, body: { reaction: key3 }, timeout: 2400 });
      if (room === current && reactionRequest === request) receiveRoom(next);
    } catch (error) {
      if (room === current && reactionRequest === request) notify(accessMessage(error), true);
    } finally {
      if (reactionRequest === request) {
        reactionRequest = void 0;
        renderRoomLive();
      }
    }
  }
  function renderRoomLive() {
    const { clock, side, reactions } = stage.ui;
    const elapsed = Math.max(0, performance.now() - roomSampleAt);
    for (const [id, player] of [["you-clock", side], ["opponent-clock", other(side)]]) {
      const display = $(id);
      display.hidden = !clock;
      if (!clock) continue;
      const running = clock.running === player;
      const seconds2 = Math.max(0, Math.ceil((clock.remaining[player] - (running ? elapsed : 0)) / 1e3));
      const label = "".concat(Math.floor(seconds2 / 60), ":").concat(String(seconds2 % 60).padStart(2, "0"));
      if (display.textContent !== label) display.textContent = label;
      display.dataset.running = String(running);
      display.dataset.low = String(seconds2 <= 15);
    }
    $("invite-reactions").hidden = !reactions;
    const incoming = reactions == null ? void 0 : reactions.opponent;
    const outgoing = reactions == null ? void 0 : reactions.self;
    const incomingVisible = incoming && incoming.age + elapsed < 7500;
    const outgoingVisible = outgoing && outgoing.age + elapsed < 3500;
    const line = outgoingVisible && (!incomingVisible || outgoing.at >= incoming.at) ? "\u0422\u044B \xB7 ".concat(ROOM_REACTIONS[outgoing.key]) : incomingVisible ? "\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A \xB7 ".concat(ROOM_REACTIONS[incoming.key]) : "";
    if ($("reaction-status").textContent !== line) $("reaction-status").textContent = line;
    const cooldown = outgoing && outgoing.age + elapsed < 2e3;
    for (const button of reactionButtons) button.disabled = !!reactionRequest || !stage.connection || !!cooldown;
  }
  function renderInviteFormat(view, online) {
    $("room-format").hidden = !online || !view.format || view.ready || !view.isHost;
    $("room-format").disabled = stage.pending || !stage.connection;
    $("invite-score").hidden = !online || !view.format;
    if (view.format) $("invite-clock-summary").textContent = inviteFormatLabel(view.format);
    const series = view.series;
    const score = $("invite-series-score");
    score.hidden = !series;
    if (series) {
      const isTeam = !!view.teams;
      const hostTeam = isTeam ? view.teams.hostSide === view.side : view.isHost;
      const yourRole = hostTeam ? "host" : "guest";
      const theirRole = hostTeam ? "guest" : "host";
      let message = "\u041F\u0430\u0440\u0442\u0438\u044F ".concat(series.rounds + 1);
      if (series.winner) {
        const won = series.winner === yourRole;
        message = isTeam ? won ? "\u0421\u0435\u0440\u0438\u044F \u0432\u044B\u0438\u0433\u0440\u0430\u043D\u0430" : "\u0421\u0435\u0440\u0438\u044F \u043F\u0440\u043E\u0438\u0433\u0440\u0430\u043D\u0430" : won ? "\u0422\u044B \u0432\u044B\u0438\u0433\u0440\u0430\u043B \u0441\u0435\u0440\u0438\u044E" : "\u0414\u0440\u0443\u0433 \u0432\u044B\u0438\u0433\u0440\u0430\u043B \u0441\u0435\u0440\u0438\u044E";
      } else if (view.result) {
        message = isTeam ? "\u041A\u0430\u043F\u0438\u0442\u0430\u043D\u044B \u043C\u043E\u0433\u0443\u0442 \u043D\u0430\u0447\u0430\u0442\u044C \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0443\u044E \u043F\u0430\u0440\u0442\u0438\u044E" : "\u0426\u0432\u0435\u0442\u0430 \u043F\u043E\u043C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u0432 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439 \u043F\u0430\u0440\u0442\u0438\u0438";
      }
      const label = "".concat(isTeam ? "\u0422\u0432\u043E\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u0430" : "\u0422\u044B", " ").concat(series[yourRole], " : ").concat(series[theirRole], " ").concat(isTeam ? "\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0438" : "\u0414\u0440\u0443\u0433", " \xB7 ").concat(message);
      if (score.textContent !== label) score.textContent = label;
    }
    renderRoomLive();
  }
  function renderRecruits() {
    var _a7, _b, _c, _d, _e;
    const view = stage.ui;
    const active = ((_a7 = view.arena) == null ? void 0 : _a7.id) === "reserve";
    $("reserve-tray").hidden = !active;
    if (!active) return;
    const stock = (_c = (_b = view.recruits) == null ? void 0 : _b[view.side]) != null ? _c : [];
    $("reserve-state").textContent = stage.recruit ? "\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0435\u043D\u043D\u0443\u044E \u043A\u043B\u0435\u0442\u043A\u0443 \u0434\u043B\u044F \u043F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F." : stock.length ? "\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u0438\u0433\u0443\u0440\u0443 \u0438\u0437 \u0437\u0430\u043F\u0430\u0441\u0430." : "\u0417\u0430\u043F\u0430\u0441 \u043F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442.";
    for (const [kind, { button, image, count }] of recruitButtons) {
      const quantity = stock.filter((piece) => piece === kind).length;
      button.hidden = !quantity;
      button.disabled = !((_e = (_d = view.recruitTargets) == null ? void 0 : _d[kind]) == null ? void 0 : _e.length) || stage.pending || !stage.connection;
      button.setAttribute("aria-label", "\u0412\u044B\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0438\u0437 \u0437\u0430\u043F\u0430\u0441\u0430 \xB7 ".concat(pieceNames[kind], " \xD7").concat(quantity));
      button.setAttribute("aria-pressed", String(stage.recruit === kind));
      if (quantity) {
        const icon = "/".concat(view.side).concat(kind, ".png");
        if (image.getAttribute("src") !== icon) image.src = icon;
        count.textContent = "\xD7".concat(quantity);
      }
    }
  }
  function renderStand() {
    var _a7, _b, _c, _d, _e, _f, _g, _h;
    const view = stage.ui;
    const source = (_b = (_a7 = stage.mode === "home" ? homeConfig : view.config) == null ? void 0 : _a7.source) != null ? _b : "stands";
    const set = POWER_SETS[source];
    const selected = view.board[(_c = stage.selected) != null ? _c : stage.inspected];
    const last = view.log[0];
    const id = (view.powerTargets[stage.selected]?.some(t=>t.power==="diamond")?"diamond":undefined) || (view.powerTargets[stage.selected]?.some(t=>t.power==="cMoon")?"cMoon":undefined) || (view.powerTargets[stage.selected]?.some(t=>t.power==="tuskAct4")?"tuskAct4":undefined) || (selected == null ? void 0 : selected.stand) || ((_d = view.extra) == null ? void 0 : _d.stand) || (last == null ? void 0 : last.awaken) || (last == null ? void 0 : last.power);
    const stand = STANDS[id];
    const hasTargets = !!selected && view.canMove && !!view.powerTargets[stage.selected];
    $("stand").style.setProperty("--stand", (stand == null ? void 0 : stand.color) || "var(--gold)");
    $("stand-title").textContent = (stand == null ? void 0 : stand.name) || set.name;
    let detail = stand ? abilityInstructions(id, view.techniqueRules, view.evolution) : set.copy;
    if(id==="cMoon"&&view.moon&&selected)detail+=` · Наклон ${view.moon[selected.side].tilts}/3 · Превращение ${view.moon[selected.side].invert}/1`;
    if(id==="tuskAct4"&&view.spin&&selected)detail+=` · Заряды ${view.spin[selected.side].charges}/2`;
    if(id === "goldRequiem" && view.ger && selected) {const b=view.ger[selected.side];detail+=` · RTZ ${b.zero}/3, Петля ${b.loop}/1, Воля ${b.will}/1`; }
    if (stage.armed && stand) detail = id==="cMoon"&&view.techniqueRules>=9 ? "Выбери обычный ход, затем направление гравитации." : id==="crimson"&&view.techniqueRules>=7 ? "Выбери подготовительный ход носителя. Затем EPITAPH исполнит намерение." : stand.target;
    else if ((selected == null ? void 0 : selected.stand) && !hasTargets && view.canMove) detail += " ".concat(abilityUnavailable(view, (_e = stage.selected) != null ? _e : stage.inspected, selected));
    else if (!(selected == null ? void 0 : selected.stand) && (last == null ? void 0 : last.awaken) && !view.extra) detail = "\u041F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u0435 \u043D\u0430 ".concat(squareName(last.to), ". \u0426\u0432\u0435\u0442\u043D\u043E\u0439 \u0440\u043E\u043C\u0431 \u043E\u0442\u043C\u0435\u0447\u0430\u0435\u0442 \u0444\u0438\u0433\u0443\u0440\u0443 \u0441\u043E \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C\u044E.");
    else if (!(selected == null ? void 0 : selected.stand) && (last == null ? void 0 : last.protected)) detail = "\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A \u043F\u043E\u0434 \u0448\u0430\u0445\u043E\u043C \u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0445\u043E\u0434.";
    if ((selected == null ? void 0 : selected.stand) === "gold" && !stage.armed) detail += " \u041F\u0435\u0448\u0435\u043A \u0432 \u0437\u0430\u043F\u0430\u0441\u0435: ".concat((_g = (_f = view.reserves) == null ? void 0 : _f[view.side]) != null ? _g : 0, ".");
    $("stand-description").textContent = detail;
    const list = $("stand-list");
    list.style.setProperty("--stand-columns", Math.min(5, set.powers.length));
    for (const button of list.children) {
      button.hidden = !set.powers.includes(button.dataset.stand);
      const outsideDeck = !!((_h = view.rule) == null ? void 0 : _h.deck) && !view.rule.deck.includes(button.dataset.stand);
      button.classList.toggle("outside-deck", outsideDeck);
      button.setAttribute("aria-label", "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435 \u043F\u0440\u043E ".concat(STANDS[button.dataset.stand].name).concat(outsideDeck ? ", \u0432\u043D\u0435 \u043A\u043E\u043B\u043E\u0434\u044B \u044D\u0442\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438" : ""));
    }
  }
  function guideAbility() {
    var _a7;
    const { board: board2, log, side } = stage.ui;
    const square2 = (_a7 = stage.selected) != null ? _a7 : stage.inspected;
    const piece = board2[square2];
    if(stage.ui.powerTargets[square2]?.some(t=>t.power==="diamond"))return {id:"diamond",square:square2,selected:stage.selected===square2,own:piece?.side===side};
    if(stage.ui.powerTargets[square2]?.some(t=>t.power==="cMoon"))return {id:"cMoon",square:square2,selected:stage.selected===square2,own:piece?.side===side};
    if(stage.ui.powerTargets[square2]?.some(t=>t.power==="tuskAct4"))return {id:"tuskAct4",square:square2,selected:stage.selected===square2,own:piece?.side===side};
    if (piece == null ? void 0 : piece.stand) return { id: piece.stand, square: square2, selected: stage.selected === square2, own: piece.side === side };
    const last = log[0];
    const awakened = (last == null ? void 0 : last.awaken) && board2[last.to];
    if (stage.selected === null && (awakened == null ? void 0 : awakened.side) === side && awakened.stand === last.awaken) {
      return { id: last.awaken, square: last.to, selected: false, own: true };
    }
    return null;
  }
  function renderGuide() {
    var _a7;
    const entry = guideAbility();
    const stand = STANDS[entry == null ? void 0 : entry.id];
    const guide = $("board-guide");
    guide.hidden = !stand || stage.mode === "home";
    if (guide.hidden) return;
    const view = stage.ui;
    guide.style.setProperty("--guide-color", stand.color);
    $("guide-title").textContent = stand.name;
    const targets = (_a7 = view.powerTargets[entry.square]) != null ? _a7 : [];
    const available = !!targets.length;
    const selectable = entry.selected && entry.own && view.canMove && available && !stage.recruit;
    const button = $("board-power");
    button.hidden = !selectable;
    button.disabled = stage.pending || !stage.connection;
    button.textContent = stage.armed ? "\u041E\u0442\u043C\u0435\u043D\u0430" : "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C";
    const hasPreview = targets.some((target) => {
      var _a8;
      return (_a8 = target.effects) == null ? void 0 : _a8.length;
    });
    $("guide-copy").textContent = stage.armed && entry.id==="cMoon" && view.techniqueRules>=9 ? "Сделай обычный ход, затем выбери вектор гравитации." : stage.armed && entry.id==="crimson" && view.techniqueRules>=7 ? "Выбери подготовительный ход, чтобы вырезать предсказанное намерение." : stage.armed && entry.id==="platinum" && view.techniqueRules>=6 ? "Выбери первый ход носителя для остановки времени." : stage.armed ? "".concat(stand.target).concat(hasPreview ? " \u041F\u0443\u043D\u043A\u0442\u0438\u0440 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043A\u043B\u0435\u0442\u043A\u0438 \u044D\u0444\u0444\u0435\u043A\u0442\u0430." : "") : abilityInstructions(entry.id, view.techniqueRules, view.evolution);
    const status = $("guide-status");
    status.dataset.ready = String(selectable);
    status.textContent = !entry.own ? "\u0421\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430" : stage.pending ? "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0435\u043C \u0445\u043E\u0434" : !stage.connection ? "\u0412\u043E\u0441\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u043C \u0441\u0432\u044F\u0437\u044C" : !view.canMove ? "\u0417\u0430\u0440\u044F\u0434 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D \u0434\u043E \u0442\u0432\u043E\u0435\u0433\u043E \u0445\u043E\u0434\u0430" : available ? "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0446\u0435\u043B\u0435\u0439: ".concat(targets.length) : abilityUnavailable(view, entry.square, view.board[entry.square]);
  }
  function renderRule() {
    var _a7, _b, _c;
    const view = stage.ui;
    const rule = view.rule;
    const active = VARIANTS[rule == null ? void 0 : rule.id];
    const mode = stage.mode !== "home" && view.mode !== "classic" ? MODES[view.mode] : null;
    const source = stage.mode !== "home" && ((_a7 = view.config) == null ? void 0 : _a7.source) && view.config.source !== "stands" ? POWER_SETS[view.config.source] : null;
    const arena = view.arena && ARENAS[view.arena.id];
    const relic = stage.mode !== "home" && RELICS[(_b = view.config) == null ? void 0 : _b.relic];
    const note = $("match-rule");
    note.hidden = !active && !mode && !source && !arena && !relic;
    $("active-relic").hidden = !relic;
    if (relic) {
      $("active-relic").style.setProperty("--rule-color", relic.color);
      $("relic-title").textContent = relic.name;
      $("relic-text").textContent = relic.copy;
    }
    $("active-source").hidden = !source;
    $("active-arena").hidden = !arena;
    if (arena) {
      $("active-arena").style.setProperty("--rule-color", arena.color);
      $("arena-title").textContent = arena.name;
      $("arena-text").textContent = arena.copy;
    }
    if (source) {
      $("source-title").textContent = source.name;
      $("source-text").textContent = source.copy;
    }
    $("active-mode").hidden = !mode;
    $("active-rule").hidden = !active;
    if (mode) {
      $("active-mode").style.setProperty("--rule-color", mode.color);
      $("mode-title").textContent = mode.name;
      $("mode-text").textContent = mode.copy;
    }
    if (!active) return;
    $("active-rule").style.setProperty("--rule-color", active.color);
    $("rule-title").textContent = active.name;
    let detail = active.copy;
    if (rule.opening) detail = "\u041E\u0431\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442 \u0441 ".concat(STANDS[rule.opening.stand].name, " \u0443 \u043A\u043E\u043D\u044F.");
    if (rule.charges) detail += " \u041D\u0430 \u0441\u0442\u0430\u0440\u0442\u0435: ".concat([...new Set(rule.charges.map((charge) => STANDS[charge.stand].name))].join(" \u0438 "), ".");
    if (rule.id === "trophy" && ((_c = rule.claimed) == null ? void 0 : _c[stage.ui.side])) detail = "\u0422\u044B \u0443\u0436\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B \u0441\u0432\u043E\u0439 \u0442\u0440\u043E\u0444\u0435\u0439. \u041E\u0431\u044B\u0447\u043D\u044B\u0439 \u0448\u0430\u043D\u0441 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u044F \u0441\u043D\u043E\u0432\u0430 30%.";
    $("rule-text").textContent = detail;
  }
  function renderHistory() {
    const { log, teams } = stage.ui;
    $("history").hidden = !log.length;
    replaceContents($("moves"), ...log.slice(0, boardPrefs.fullHistory ? 8 : 4).map((move) => {
      const row = document.createElement("li");
      const text = abilityResult(move) || (move.recruit ? "\u041F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435: ".concat(pieceNames[move.recruit], " \u043D\u0430 ").concat(squareName(move.to)) : moveSummary(move));
      const author = teams && Number.isInteger(move.teamSeat) ? teamPlayerName(teams, move.side, move.teamSeat) : sideName(move.side);
      const button = makeButton("".concat(move.number, ". ").concat(author, " \xB7 ").concat(text), "history-move");
      button.dataset.move = String(move.number);
      button.setAttribute("aria-pressed", String(historyMove === move.number));
      button.addEventListener("click", () => {
        var _a7;
        historyMove = historyMove === move.number ? null : move.number;
        for (const item of $("moves").querySelectorAll("button")) {
          item.setAttribute("aria-pressed", String(Number(item.dataset.move) === historyMove));
        }
        const coordinates2 = [.../* @__PURE__ */ new Set([move.from, move.to, move.pullTo, move.wallTo, ...(_a7 = move.affected) != null ? _a7 : []])].filter(Number.isInteger).map(squareName);
        const note = $("move-location");
        note.hidden = historyMove === null;
        note.textContent = "\u041D\u0430 \u0434\u043E\u0441\u043A\u0435 \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u044B ".concat(coordinates2.join(", "));
        renderBoard();
      });
      row.append(button);
      return row;
    }));
    $("move-location").hidden = historyMove === null;
  }
  function resultAction() {
    if (stage.mode === "bot") return $("practice-review").hidden ? $("rematch") : $("practice-review");
    if ($("rematch").hidden) return $("home");
    return $("rematch");
  }
  function renderResult(view) {
    var _a7, _b;
    const panel = $("game-result");
    panel.hidden = !view.result || !["room", "bot"].includes(stage.mode);
    table.classList.toggle("has-result", !panel.hidden);
    if (panel.hidden) return;
    const day = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    if (stage.mode === "room" && view.log.length && !["early_resign"].includes((_a7 = view.ranking) == null ? void 0 : _a7.status)) seasonStamp(window.localStorage, "match-" + day);
    $("league-result").textContent = "\u041B\u0438\u0433\u0430 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \xB7 " + seasonCount(window.localStorage) + " \u043F\u0435\u0447. " + seasonStatus(window.localStorage);
    const { tone, title, detail, finalMove } = resultLabels(view.result, view.side, view.log[0]);
    panel.dataset.tone = tone;
    $("game-result-title").textContent = title;
    const count = (_b = view.log[0]) == null ? void 0 : _b.number;
    $("game-result-detail").textContent = count ? "".concat(detail, " \xB7 \u0445\u043E\u0434\u043E\u0432: ").concat(count) : detail;
    const last = $("game-result-last");
    last.textContent = finalMove;
    last.hidden = !finalMove;
    const action = resultAction();
    const primary = $("game-result-action");
    primary.disabled = action.disabled;
    primary.textContent = action.textContent;
    $("game-result-history").hidden = !view.log.length;
    const rewards = $("game-result-rewards");
    const rank = view.ranking;
    rewards.hidden = !rank;
    $("game-result-fame").hidden = !(rank == null ? void 0 : rank.trophyGain);
    if (rank) {
      const path = fameMilestones(rank.trophies, rank.trophyGain);
      const ranked = rank.status === "scored" ? "".concat(rank.points - rank.delta, " \u2192 ").concat(rank.points, " (").concat(rank.delta > 0 ? "+" : "").concat(rank.delta, " \u043A \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u0443)") : rank.status === "early_resign" ? "\u0420\u0435\u0439\u0442\u0438\u043D\u0433 \u0431\u0435\u0437 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \xB7 \u0441\u0434\u0430\u0447\u0430 \u0434\u043E \u0448\u0435\u0441\u0442\u043E\u0433\u043E \u0445\u043E\u0434\u0430" : "\u0420\u0435\u0439\u0442\u0438\u043D\u0433 \u0431\u0435\u0437 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \xB7 \u043F\u0430\u0440\u0442\u0438\u044F \u0441 \u044D\u0442\u0438\u043C \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u043E\u043C \u0443\u0436\u0435 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043D\u0430";
      rewards.textContent = [
        ranked,
        rank.trophyGain ? "+".concat(rank.trophyGain, " \u0442\u0440\u043E\u0444\u0435\u0435\u0432 \u0438 +").concat(SIGILS_PER_WIN, " \u043F\u0435\u0447\u0430\u0442\u0435\u0439") : "+0 \u0442\u0440\u043E\u0444\u0435\u0435\u0432",
        path.unlocked.length ? "\u041E\u0442\u043A\u0440\u044B\u0442\u043E \xB7 ".concat(path.unlocked.map((reward) => reward.name).join(" \u0438\u043B\u0438 ")) : "",
        path.remaining ? "\u0414\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439 \u043D\u0430\u0433\u0440\u0430\u0434\u044B ".concat(path.remaining, " \u0442\u0440\u043E\u0444\u0435\u0435\u0432") : "\u0412\u0441\u0435 \u043D\u0430\u0433\u0440\u0430\u0434\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044B"
      ].filter(Boolean).join(" \xB7 ");
    }
  }
  $("game-result-action").addEventListener("click", () => resultAction().click());
  $("game-result-fame").addEventListener("click", () => $("fame").click());
  $("game-result-history").addEventListener("click", () => {
    $("history").scrollIntoView({ block: "center" });
    $("history-title").focus({ preventScroll: true });
  });
  function saveExpedition() {
    var _a7;
    const finished = expedition.chapter === expedition.route.length - 1 && ((_a7 = localMatch.result) == null ? void 0 : _a7.winner) === "w";
    savedExpedition = finished ? null : { run: expedition, match: localMatch };
    try {
      if (savedExpedition) localStorage.setItem(expeditionCheckpointKey, JSON.stringify(expeditionCheckpoint(expedition)));
      else localStorage.removeItem(expeditionCheckpointKey);
    } catch {
    }
  }
  function showExpeditionTurn(next, action, playerMoved) {
    var _a7, _b;
    const mission = expedition.route[expedition.chapter];
    const { from, to, promotion, activate } = action;
    expedition.journal.push({ from, to, promotion, activate: activate === true });
    if (playerMoved) {
      expedition.moves++;
      expedition.total++;
    }
    const result = expeditionResult(next, expedition.moves, mission.limit);
    localMatch = result ? { ...next, result } : next;
    if ((result == null ? void 0 : result.winner) === "w" && expeditionHeroSaved(mission, next)) expedition.escorts = ((_a7 = expedition.escorts) != null ? _a7 : 0) + 1;
    if ((result == null ? void 0 : result.winner) === "w" && expedition.chapter === expedition.route.length - 1 && !expedition.retries) {
      const record = expedition.date && ((_b = expeditionRecords.daily) == null ? void 0 : _b.date) === expedition.date ? expeditionRecords.daily.moves : !expedition.date ? expeditionRecords.best : void 0;
      const score = Math.min(record != null ? record : Infinity, expedition.total);
      if (expedition.date) expeditionRecords.daily = { date: expedition.date, moves: score };
      else expeditionRecords.best = score;
      try {
        localStorage.setItem("chrono-expedition-v1", JSON.stringify(expeditionRecords));
      } catch {
      }
    }
    saveExpedition();
    update(snapshot(localMatch, "w"));
    tickBot();
  }
  function enterExpedition(run, match) {
    closeDialog();
    room = null;
    history.replaceState(null, "", "/play");
    setMode("expedition");
    expedition = run;
    practiceSide = "w";
    localMatch = match;
    saveExpedition();
    update(snapshot(localMatch, "w"), true);
    window.scrollTo(0, 0);
    tickBot();
  }
  function startExpeditionBattle(run, chapter, contract) {
    var _a7;
    enterExpedition({
      ...run,
      chapter,
      moves: 0,
      contract,
      journal: [],
      baseTotal: run.total,
      baseEscorts: (_a7 = run.escorts) != null ? _a7 : 0
    }, expeditionMatch(run.route[chapter], contract));
  }
  function resumeExpedition() {
    if (savedExpedition) enterExpedition(savedExpedition.run, savedExpedition.match);
  }
  function chooseContract(run, chapter) {
    const mission = run.route[chapter];
    const cards = document.createElement("div");
    cards.className = "contract-cards";
    for (const contract of mission.offers) {
      const [player, opponent] = contractDetails(contract);
      const card = document.createElement("section");
      const select = makeButton(contract.name, "primary wide");
      select.addEventListener("click", () => startExpeditionBattle(run, chapter, contract));
      card.append(
        info("\u0422\u0435\u0431\u0435 \xB7 ".concat(player.name), player.copy, player.color),
        info("\u0411\u043E\u0442\u0443 \xB7 ".concat(opponent.name), opponent.copy, opponent.color),
        select
      );
      cards.append(card);
    }
    const route = document.createElement("ol");
    route.className = "expedition-route";
    for (const [index, stop] of run.route.entries()) {
      const item = document.createElement("li");
      item.textContent = stop.name;
      if (index === chapter) item.setAttribute("aria-current", "step");
      route.append(item);
    }
    showDialog("\u0411\u043E\u0439 ".concat(chapter + 1, " \u0438\u0437 ").concat(run.route.length), [
      route,
      info(mission.name, "".concat(expeditionDescription(mission), " \u041B\u0438\u043C\u0438\u0442: ").concat(mission.limit, " \u0442\u0432\u043E\u0438\u0445 \u0445\u043E\u0434\u043E\u0432. \u041C\u0430\u0442 \u0442\u043E\u0436\u0435 \u043F\u0440\u0438\u043D\u043E\u0441\u0438\u0442 \u043F\u043E\u0431\u0435\u0434\u0443.")),
      cards
    ]);
  }
  function openExpedition() {
    var _a7;
    const day = expeditionDate();
    const records = [];
    if (expeditionRecords.best) records.push("\u0420\u0435\u043A\u043E\u0440\u0434 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u043E\u0433\u043E \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0430 \u2014 ".concat(expeditionRecords.best, " \u0445\u043E\u0434\u043E\u0432."));
    if (((_a7 = expeditionRecords.daily) == null ? void 0 : _a7.date) === day.date) records.push("\u0421\u0435\u0433\u043E\u0434\u043D\u044F\u0448\u043D\u0438\u0439 \u0440\u0435\u043A\u043E\u0440\u0434 \u2014 ".concat(expeditionRecords.daily.moves, " \u0445\u043E\u0434\u043E\u0432."));
    const random = makeButton("\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0439 \u043C\u0430\u0440\u0448\u0440\u0443\u0442", "primary wide");
    const daily = makeButton("\u041C\u0430\u0440\u0448\u0440\u0443\u0442 \u0434\u043D\u044F", "secondary wide");
    random.addEventListener("click", () => {
      const seed = Math.floor(Math.random() * 2 ** 32);
      chooseContract({ route: expeditionRoute(seed), seed, routeMask: 0, total: 0 }, 0);
    });
    daily.addEventListener("click", () => chooseContract({ route: expeditionRoute(day.seed), seed: day.seed, routeMask: 0, date: day.date, total: 0 }, 0));
    const content = [info("\u0422\u0440\u0438 \u0431\u043E\u044F \u0441 \u0431\u043E\u0442\u043E\u043C", "\u041F\u0435\u0440\u0435\u0434 \u0431\u043E\u0435\u043C \u0432\u044B\u0431\u0435\u0440\u0438 \u0434\u043E\u0433\u043E\u0432\u043E\u0440. \u0417\u0430\u0440\u044F\u0434 \u043F\u043E\u043B\u0443\u0447\u0430\u0442 \u043E\u0431\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B. \u0417\u0430\u0439\u043C\u0438 \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u043D\u044B\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u0438\u043B\u0438 \u043F\u043E\u0439\u043C\u0430\u0439 \u0446\u0435\u043B\u044C \u0437\u0430 \u043E\u0442\u0432\u0435\u0434\u0451\u043D\u043D\u044B\u0435 \u0445\u043E\u0434\u044B.")];
    if (savedExpedition) {
      const { chapter, route } = savedExpedition.run;
      content.push(makeButtonAndClick("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \xB7 \u0431\u043E\u0439 ".concat(chapter + 1, " \u0438\u0437 ").concat(route.length), resumeExpedition));
      const note = document.createElement("p");
      note.textContent = "\u041A\u043E\u0433\u0434\u0430 \u043D\u0430\u0447\u043D\u0451\u0448\u044C \u043D\u043E\u0432\u044B\u0439 \u043C\u0430\u0440\u0448\u0440\u0443\u0442, \u043E\u043D \u0437\u0430\u043C\u0435\u043D\u0438\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0439.";
      content.push(note);
    }
    content.push(random, daily);
    if (records.length) content.push(info("\u041B\u0438\u0447\u043D\u044B\u0435 \u0440\u0435\u043A\u043E\u0440\u0434\u044B", records.join(" ")));
    showDialog("\u042D\u043A\u0441\u043F\u0435\u0434\u0438\u0446\u0438\u044F", content);
  }
  $("expedition").addEventListener("click", openExpedition);
  $("expedition-resume").addEventListener("click", resumeExpedition);
  $("expedition-restart").addEventListener("click", openExpedition);
  $("expedition-next").addEventListener("click", () => {
    const run = expedition;
    const chapter = run.chapter + 1;
    if (run.date || run.seed === void 0) {
      chooseContract(run, chapter);
      return;
    }
    const direct = run.route[chapter];
    const route = riskyRoute(run, chapter);
    const risk = route[chapter];
    const normalButton = makeButton("\u041E\u0431\u044B\u0447\u043D\u044B\u0439 \u043F\u0443\u0442\u044C \xB7 ".concat(direct.name), "primary wide");
    const riskButton = makeButton("\u0420\u0438\u0441\u043A\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043F\u0443\u0442\u044C \xB7 ".concat(risk.name), "outline wide");
    normalButton.addEventListener("click", () => chooseContract(run, chapter));
    riskButton.addEventListener("click", () => chooseContract({ ...run, route, routeMask: run.routeMask | 1 << chapter }, chapter));
    showDialog("\u0412\u044B\u0431\u043E\u0440 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0430", [
      info("\u041E\u0431\u044B\u0447\u043D\u044B\u0439 \u043F\u0443\u0442\u044C", "\u041B\u0438\u043C\u0438\u0442 \u0445\u043E\u0434\u043E\u0432: ".concat(direct.limit, ".")),
      normalButton,
      info("\u0420\u0438\u0441\u043A\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u043F\u0443\u0442\u044C", "\u0414\u0440\u0443\u0433\u0430\u044F \u043C\u0438\u0441\u0441\u0438\u044F \u0438 \u0441\u043E\u043A\u0440\u0430\u0449\u0451\u043D\u043D\u044B\u0439 \u043B\u0438\u043C\u0438\u0442 \u0445\u043E\u0434\u043E\u0432: ".concat(risk.limit, ".")),
      riskButton
    ]);
  });
  $("expedition-retry").addEventListener("click", () => {
    var _a7;
    if (!expedition || ((_a7 = localMatch.result) == null ? void 0 : _a7.winner) !== "b") return;
    const { chapter, contract, retries = 0 } = expedition;
    startExpeditionBattle({ ...expedition, retries: retries + 1 }, chapter, contract);
  });
  function renderExpedition() {
    var _a7;
    $("expedition-panel").hidden = !expedition;
    if (!expedition) return;
    const mission = expedition.route[expedition.chapter], result = localMatch.result;
    const finished = expedition.chapter === expedition.route.length - 1;
    $("expedition-title").textContent = "\u0411\u043E\u0439 ".concat(expedition.chapter + 1, "/").concat(expedition.route.length, " \xB7 ").concat(mission.name);
    const replay = expedition.retries ? " \u041F\u043E\u0432\u0442\u043E\u0440\u043E\u0432: ".concat(expedition.retries, ".") : "";
    $("expedition-goal").textContent = (result == null ? void 0 : result.winner) === "w" ? finished ? "\u042D\u043A\u0441\u043F\u0435\u0434\u0438\u0446\u0438\u044F \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u0430. \u0425\u043E\u0434\u043E\u0432: ".concat(expedition.total, ".").concat(replay, " \u0421\u043F\u0430\u0441\u0435\u043D\u043E \u0437\u0430\u0440\u044F\u0436\u0435\u043D\u043D\u044B\u0445 \u0444\u0438\u0433\u0443\u0440: ").concat((_a7 = expedition.escorts) != null ? _a7 : 0, "/").concat(expedition.route.length, ".") : expeditionHeroSaved(mission, localMatch) ? "\u0417\u0430\u0434\u0430\u0447\u0430 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0430. \u0417\u0430\u0440\u044F\u0436\u0435\u043D\u043D\u0430\u044F \u0444\u0438\u0433\u0443\u0440\u0430 \u0441\u043F\u0430\u0441\u0435\u043D\u0430." : "\u0417\u0430\u0434\u0430\u0447\u0430 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0430. \u041C\u043E\u0436\u043D\u043E \u0438\u0434\u0442\u0438 \u0434\u0430\u043B\u044C\u0448\u0435." : result ? "\u041C\u043E\u0436\u043D\u043E \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u044D\u0442\u043E\u0442 \u0431\u043E\u0439 \u0441 \u0442\u0435\u043C \u0436\u0435 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u043E\u043C. \u041B\u0438\u0447\u043D\u044B\u0435 \u0440\u0435\u043A\u043E\u0440\u0434\u044B \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0442 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u044B \u0441 \u043F\u0435\u0440\u0432\u043E\u0439 \u043F\u043E\u043F\u044B\u0442\u043A\u0438." : "".concat(expeditionDescription(mission, localMatch), " \u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C \u0445\u043E\u0434\u043E\u0432: ").concat(mission.limit - expedition.moves, ".").concat(expeditionHeroSaved(mission, localMatch) ? " \u0411\u043E\u043D\u0443\u0441\u043D\u0430\u044F \u0446\u0435\u043B\u044C \u2014 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0441\u0432\u043E\u044E \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u0443\u044E \u0437\u0430\u0440\u044F\u0436\u0435\u043D\u043D\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443." : "");
    $("expedition-next").hidden = (result == null ? void 0 : result.winner) !== "w" || finished;
    $("expedition-retry").hidden = (result == null ? void 0 : result.winner) !== "b";
    $("expedition-restart").hidden = !result;
  }
  function startLesson(index, daily, weekly) {
    var _a7, _b;
    room = null;
    history.replaceState(null, "", "/play");
    setMode("lesson");
    const drill = (_a7 = daily == null ? void 0 : daily.drill) != null ? _a7 : LESSONS[index];
    lessonState = { index, drill, steps: (_b = drill.steps) != null ? _b : [{ ...drill, activate: true }], step: 0, day: daily == null ? void 0 : daily.date, weekly, complete: false, feedback: "" };
    practiceSide = "w";
    localMatch = lessonMatch(drill);
    update(snapshot(localMatch, "w"), true);
    window.scrollTo(0, 0);
  }
  function renderTrainingProgress() {
    const p = techniqueProgress(lessonDone);
    $("training-count").textContent = `${p.completed} / ${p.total} техник освоено`;
    const bar = $("training-progress"); bar.max = p.total; bar.value = p.completed;
    $("training-next").textContent = p.next < 0 ? "Повторить техники" : `Продолжить: ${STANDS[LESSONS[p.next].power].name}`;
  }
  $("training-next").addEventListener("click", () => {
    const next = techniqueProgress(lessonDone).next;
    if (next < 0) openLab(); else startLesson(next);
  });
  const cinemaPortraits={goldRequiem:'ger',madeInHeaven:'heaven',killerQueen:'kira',bitesTheDust:'kira',d4c:'d4c',platinum:'platinum',crimson:'crimson',tuskAct4:'tusk',cMoon:'moon',diamond:'diamond'};
  const cinemaMoves={goldRequiem:['zero','life'],madeInHeaven:['boost','reset'],killerQueen:['mine','detonate','sheer'],bitesTheDust:['bites'],d4c:['shift','pull','body'],platinum:['stop','ora','release'],crimson:['epitaph','erase'],tuskAct4:['spin'],cMoon:['gravity','repel','invert'],diamond:['restore','stone','rage']};
  function cinemaPreview(id){
    const ability=STANDS[id],wrap=document.createElement('section'),scene=document.createElement('div'),copy=document.createElement('div');wrap.className='cinema-preview';scene.className='cinema-preview-stage cg-vfx-stage';scene.style.setProperty('--technique-color',ability.color);
    if(cinemaPortraits[id]){const art=document.createElement('img');art.src='/stand-art/'+cinemaPortraits[id]+'.png';art.alt='';scene.append(art);}
    const glyph=document.createElement('span');glyph.className='cinema-preview-glyph';glyph.textContent=powerMotion[id]?.[1]||'✦';scene.append(glyph);
    copy.className='cinema-preview-copy';const cap=document.createElement('small');cap.textContent='STAND LAB / ПРЕДПРОСМОТР';const title=document.createElement('strong');title.textContent=ability.name;const desc=document.createElement('span');desc.textContent=ability.power;copy.append(cap,title,desc);scene.append(copy);wrap.append(scene);
    const row=document.createElement('div');row.className='cinema-preview-actions';for(const effect of cinemaMoves[id]||[id]){const data=window.ChronoCinema?.profile(effect,{title:ability.name,color:ability.color,family:powerMotion[id]?.[2]});const b=makeButton(cinemaMoves[id]?data?.[1]||effect:'Показать эффект','outline');b.addEventListener('click',()=>window.ChronoCinema?.play(scene,effect,{title:ability.name,color:ability.color,family:powerMotion[id]?.[2],exactName:cinemaMoves[id]?null:ability.name,exactColor:cinemaMoves[id]?null:ability.color,exactSubtitle:cinemaMoves[id]?null:ability.power,from:[25,75],to:[65,40],dir:'left'}));row.append(b);}wrap.append(row);return wrap;
  }
  function openLab(selected = 0) {
    const form=document.createElement('div');form.className='setup-form cinema-training';const progress=techniqueProgress(lessonDone);
    const headline=document.createElement('div');headline.className='cinema-training-progress';const label=document.createElement('strong');label.textContent=`${progress.completed} / ${progress.total} техник освоено`;const bar=document.createElement('progress');bar.max=progress.total;bar.value=progress.completed;headline.append(label,bar);form.append(headline);
    const search=document.createElement('input');search.type='search';search.placeholder='Найти стенд или технику';search.setAttribute('aria-label','Поиск уроков');form.append(search);
    const stage=document.createElement('div'),cards=document.createElement('div'),status=document.createElement('p');stage.className='cinema-training-stage';cards.className='cinema-training-grid';status.setAttribute('role','status');form.append(stage,status,cards);
    const start=makeButton('Начать урок','primary wide');form.append(start);let chosen=LESSONS[selected]?selected:0;
    function select(index){chosen=index;const drill=LESSONS[index];stage.replaceChildren(cinemaPreview(drill.power),info('Задача урока',drill.goal));start.textContent='Начать урок · '+STANDS[drill.power].name;for(const b of cards.children)b.setAttribute('aria-pressed',String(Number(b.dataset.index)===chosen));}
    function draw(){const q=search.value.toLocaleLowerCase('ru').trim();cards.replaceChildren();let count=0;for(const [i,drill] of LESSONS.entries()){const ability=STANDS[drill.power];if(q&&!`${ability.name} ${ability.power} ${drill.goal}`.toLocaleLowerCase('ru').includes(q))continue;count++;const b=makeButton('','outline');b.dataset.index=i;b.style.setProperty('--technique-color',ability.color);const icon=document.createElement('span');icon.className='training-glyph';icon.textContent=lessonDone.has(drill.power)?'✓':powerMotion[drill.power]?.[1]||'✦';const text=document.createElement('strong');text.textContent=ability.name;b.append(icon,text);b.setAttribute('aria-pressed',String(i===chosen));b.addEventListener('click',()=>select(i));cards.append(b);}status.textContent=`Найдено ${count} уроков`;}
    search.addEventListener('input',draw);start.addEventListener('click',()=>{closeDialog();startLesson(chosen);});draw();select(chosen);showDialog('Тренажёр техник · Stand Lab',[form]);
  }
  $("technique-lab").addEventListener("click", () => openLab());
  $("arise-lesson").addEventListener("click", () => startLesson(LESSONS.findIndex((lesson) => lesson.power === "shadowOath")));
  $("world-lesson").addEventListener("click", () => startLesson(LESSONS.findIndex((lesson) => lesson.power === "world")));
  $("arise-invite").addEventListener("click", () => createRoom(false, void 0, {
    ...DEFAULT_CONFIG,
    source: "shadowArmy",
    rule: "opening"
  }));
  $("profile-train").addEventListener("click", () => {
    const next = LESSONS.findIndex((lesson) => !lessonDone.has(lesson.power));
    openLab(Math.max(0, next));
  });
  $("daily-tactic").addEventListener("click", () => startLesson(null, dailyTactic()));
  function openTacticArchive() {
    const list = document.createElement("div");
    list.className = "tactic-archive";
    const format = new Intl.DateTimeFormat("ru-RU", { weekday: "short", day: "numeric", month: "long", timeZone: "UTC" });
    for (let daysBack = 0, now = Date.now(); daysBack < 7; daysBack++) {
      const daily = dailyTactic(now, daysBack);
      const heading = daysBack === 0 ? "\u0421\u0435\u0433\u043E\u0434\u043D\u044F" : format.format(new Date(daily.date));
      const row = makeButton("", "outline");
      const name = document.createElement("strong");
      const detail = document.createElement("small");
      name.textContent = daily.drill.name;
      detail.textContent = "".concat(heading, " \xB7 ").concat(solvedTactics.has(daily.date) ? "\u0420\u0435\u0448\u0435\u043D\u043E" : daily.drill.ability.name);
      row.append(name, detail);
      row.addEventListener("click", () => {
        closeDialog();
        startLesson(null, daily);
      });
      list.append(row);
    }
    showDialog("\u0410\u0440\u0445\u0438\u0432 \u0442\u0430\u043A\u0442\u0438\u043A\u0438 \u0434\u043D\u044F", [list]);
  }
  $("tactic-calendar").addEventListener("click", openTacticArchive);
  $("lesson-retry").addEventListener("click", () => {
    const { index, day, drill, weekly } = lessonState;
    startLesson(index, day || weekly ? { date: day, drill } : void 0, weekly);
  });
  $("lesson-replay").addEventListener("click", () => {
    if (!lessonEffect || !(lessonState == null ? void 0 : lessonState.complete)) return;
    const animate = boardPrefs.motion && !boardPrefs.lightMode;
    if (animate) motion.play(lessonEffect, orientation, tiles);
    sound.move(lessonEffect.move, { animate });
  });
  $("lesson-next").addEventListener("click", () => {
    if (lessonState.weekly) {
      goHome();
      const url = new URL(location.href);
      url.searchParams.set("tab", "profile");
      history.replaceState(null, "", url.href);
      openHubSection("profile");
      return;
    }
    if (lessonState.day) {
      goHome();
      openHubSection("training");
      openTacticArchive();
      return;
    }
    const next = lessonState.index + 1;
    if (next < LESSONS.length) startLesson(next);
    else openLab(lessonState.index);
  });
  $("lesson-hint").addEventListener("click", () => {
    const objective = lessonState.steps[lessonState.step];
    stage.selected = objective.from;
    stage.armed = objective.activate;
    stage.inspected = null;
    lessonState.feedback = "\u0424\u0438\u0433\u0443\u0440\u0430 \u043D\u0430 ".concat(squareName(objective.from), " \u0443\u0436\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u0430. \u041D\u0430\u0436\u043C\u0438 ").concat(squareName(objective.to), ".");
    render();
  });
  $("flip-board").addEventListener("click", () => {
    motion.clear();
    flipped = !flipped;
    render();
  });
  $("board-focus").addEventListener("click", () => {
    table.classList.toggle("board-focus");
    render();
  });
  $("undo-bot").addEventListener("click", () => {
    if (stage.mode !== "bot" || !botUndo.length) return;
    stopTimers();
    localMatch = botUndo.pop();
    if (practiceJournal) {
      practiceJournal.moves.length = Math.min(localMatch.rev, practiceJournal.moves.length);
      practiceFrames.length = Math.min(localMatch.rev + 1, practiceFrames.length);
      for (const collection of [practiceJournal.notes, practiceJournal.marks]) {
        for (const index of Object.keys(collection)) if (Number(index) > localMatch.rev) delete collection[index];
      }
      savePractice(practiceJournal, localMatch);
    }
    update(snapshot(localMatch, practiceSide), true);
  });
  $("practice-review").addEventListener("click", () => {
    if (practiceJournal) reviewPractice(practiceJournal, practiceFrames.slice());
  });
  $("effect-legend").addEventListener("click", () => {
    var _a7, _b, _c, _d, _e, _f, _g, _h;
    const view = stage.ui;
    const active = [];
    function legend(title, detail, squares, color) {
      const marked = [...new Set(squares.filter(Number.isInteger))].filter((square2) => square2 >= 0);
      if (marked.length) active.push(info(title, "".concat(marked.map(squareName).join(", "), " \xB7 ").concat(detail), color));
    }
    legend("\u0429\u0438\u0442 \xB7 1 \u043E\u0442\u0432\u0435\u0442\u043D\u044B\u0439 \u0445\u043E\u0434", "\u0417\u0430\u0449\u0438\u0449\u0430\u0435\u0442 \u043E\u0442 \u0432\u0437\u044F\u0442\u0438\u044F.", [view.shield, ...(_a7 = view.warded) != null ? _a7 : []], "#8af0cb");
    legend("\u041E\u0433\u043B\u0443\u0448\u0435\u043D\u0438\u0435 \xB7 1 \u043E\u0442\u0432\u0435\u0442\u043D\u044B\u0439 \u0445\u043E\u0434", "\u0424\u0438\u0433\u0443\u0440\u0430 \u043D\u0435 \u0445\u043E\u0434\u0438\u0442 \u0438 \u043D\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C.", [view.jam, ...(_b = view.jammed) != null ? _b : []], "#f0df89");
    legend("\u041F\u0440\u0435\u0433\u0440\u0430\u0434\u0430 \xB7 1 \u043E\u0442\u0432\u0435\u0442\u043D\u044B\u0439 \u0445\u043E\u0434", "\u041C\u0435\u0448\u0430\u0435\u0442 \u0437\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C \u0445\u043E\u0434 \u043D\u0430 \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u043D\u043E\u0439 \u043A\u043B\u0435\u0442\u043A\u0435. \u0421\u043F\u043B\u043E\u0448\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \u0442\u0430\u043A\u0436\u0435 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043B\u0438\u043D\u0438\u0438 \u0430\u0442\u0430\u043A\u0438.", [
      view.barrier,
      view.solidBarrier,
      ...(_c = view.barriers) != null ? _c : [],
      ...(_d = view.solidBarriers) != null ? _d : []
    ], "#b6efaf");
    legend("\u0421\u0442\u0435\u043D\u044B \u0430\u0440\u0435\u043D\u044B", "\u041F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0435. \u041A\u043E\u043D\u0438 \u0438 \u043F\u0440\u044B\u0433\u0430\u044E\u0449\u0438\u0435 \u0442\u0435\u0445\u043D\u0438\u043A\u0438 \u043C\u043E\u0433\u0443\u0442 \u0438\u0445 \u043F\u0435\u0440\u0435\u0441\u0435\u043A\u0430\u0442\u044C.", (_f = (_e = view.arena) == null ? void 0 : _e.walls) != null ? _f : [], "#aeb8a6");
    for (const [index, pair] of ((_h = (_g = view.arena) == null ? void 0 : _g.gates) != null ? _h : []).entries()) {
      legend("\u041F\u043E\u0440\u0442\u0430\u043B\u044B \u043F\u0430\u0440\u044B ".concat(index + 1), "\u041F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u043A\u043B\u0435\u0442\u043A\u0430\u043C\u0438 \u043E\u0434\u043D\u043E\u0439 \u043F\u0430\u0440\u044B \u0437\u0430\u043D\u0438\u043C\u0430\u0435\u0442 \u0445\u043E\u0434.", pair, index ? "#9af9e6" : "#d4c1ff");
    }
    showDialog("\u041C\u0435\u0442\u043A\u0438 \u0434\u043E\u0441\u043A\u0438", [
      ...active.length ? active : [info("\u041D\u0430 \u0434\u043E\u0441\u043A\u0435 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435\u0442 \u0441\u0442\u0435\u043D, \u043F\u043E\u0440\u0442\u0430\u043B\u043E\u0432 \u0438\u043B\u0438 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0445 \u044D\u0444\u0444\u0435\u043A\u0442\u043E\u0432", "\u041A\u043E\u0433\u0434\u0430 \u043E\u043D\u0438 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F, \u0437\u0434\u0435\u0441\u044C \u0431\u0443\u0434\u0443\u0442 \u0432\u0438\u0434\u043D\u044B \u043E\u0442\u043C\u0435\u0447\u0435\u043D\u043D\u044B\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u0438 \u0441\u0440\u043E\u043A \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F.")],
      info("\u0420\u043E\u043C\u0431 \u043D\u0430 \u0444\u0438\u0433\u0443\u0440\u0435", "\u0423 \u0444\u0438\u0433\u0443\u0440\u044B \u0435\u0441\u0442\u044C \u0437\u0430\u0440\u044F\u0434. \u0412\u044B\u0431\u0435\u0440\u0438 \u0435\u0451, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0438 \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0435 \u0446\u0435\u043B\u0438.")
    ]);
  });
  $("practice-hint").addEventListener("click", () => {
    if (stage.mode !== "bot" || !stage.ui.canMove || stage.ui.platinumHidden) return;
    const action = botMove(localMatch, () => 0.5);
    if (!action) return;
    hintStage = Math.min(3, hintStage + 1);
    const subject = action.recruit ? "\u043F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435" : pieceNames[localMatch.position.board[action.from].kind];
    if (hintStage === 1) hintText = "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438, \u0447\u0442\u043E \u043C\u043E\u0436\u0435\u0442 \u0441\u0434\u0435\u043B\u0430\u0442\u044C ".concat(subject, ".");
    else if (hintStage === 2) hintText = action.recruit ? "\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u0441\u0432\u043E\u0435\u0439 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u044B." : "\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0438 \u0444\u0438\u0433\u0443\u0440\u0443 \u043D\u0430 ".concat(squareName(action.from), ".");
    else hintText = "".concat(action.recruit ? "\u041F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435" : squareName(action.from), " \u2192 ").concat(squareName(action.to)).concat(action.activate ? " \u0441\u043E \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C\u044E" : "", ".");
    render();
  });
  $("bot-last-move").addEventListener("click", () => {
    const move = stage.ui.log.find((entry) => entry.side !== practiceSide);
    if (!move) return;
    const description = move.power ? "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u043B ".concat(STANDS[move.power].name, ".") : move.captured ? "\u0417\u0430\u0431\u0440\u0430\u043B \u0444\u0438\u0433\u0443\u0440\u0443: ".concat(pieceNames[move.captured], ".") : move.recruit ? "\u0412\u044B\u0441\u0442\u0430\u0432\u0438\u043B \u043F\u043E\u0434\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435: ".concat(pieceNames[move.recruit], ".") : "\u0418\u0437\u043C\u0435\u043D\u0438\u043B \u043F\u043E\u0437\u0438\u0446\u0438\u044E \u0431\u0435\u0437 \u0432\u0437\u044F\u0442\u0438\u044F. \u0412 \u0440\u0430\u0437\u0431\u043E\u0440\u0435 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C, \u043A\u0430\u043A\u0438\u0435 \u043A\u043B\u0435\u0442\u043A\u0438 \u043E\u043A\u0430\u0437\u0430\u043B\u0438\u0441\u044C \u043F\u043E\u0434 \u0443\u0434\u0430\u0440\u043E\u043C.";
    hintText = "\u0425\u043E\u0434 \u0431\u043E\u0442\u0430: ".concat(move.from === void 0 ? "" : squareName(move.from) + " \u2192 ").concat(squareName(move.to), ". ").concat(description);
    render();
  });
  $("practice-archive").addEventListener("click", openPracticeArchive);
  function refreshPracticeResume() {
    var _a7;
    resumablePractice = null;
    for (const record of practiceArchive) {
      if (record.analysis || ((_a7 = record.moves) == null ? void 0 : _a7.length) >= practiceMoveLimit) continue;
      const saved = restorePractice(record);
      if (saved && !saved.frames[saved.frames.length - 1].result) {
        resumablePractice = saved;
        break;
      }
    }
  }
  $("practice-resume").addEventListener("click", () => {
    if (resumablePractice) restoreBot(resumablePractice.record, resumablePractice.frames);
  });
  $("copy-moves").addEventListener("click", async () => {
    const text = [...$("moves").children].reverse().map((row) => row.textContent).join("\n");
    try {
      await navigator.clipboard.writeText(text);
      notify("\u0425\u043E\u0434\u044B \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u044B.");
    } catch {
      const box = document.createElement("textarea");
      box.value = text;
      box.readOnly = true;
      box.setAttribute("aria-label", "\u0425\u043E\u0434\u044B \u0434\u043B\u044F \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F");
      showDialog("\u0425\u043E\u0434\u044B \u043F\u0430\u0440\u0442\u0438\u0438", [box]);
      box.select();
    }
  });
  function updateBoardPrefs() {
    for (const [key3, value2] of Object.entries(boardPrefs)) table.dataset[key3] = value2;
    if (boardPrefs.randomSkin && rolledTheme) table.dataset.theme = rolledTheme;
    applyBoardColors(table);
    document.body.dataset.atmosphere = boardPrefs.atmosphere;
    document.documentElement.dataset.uiScale = boardPrefs.scale;
    try {
      localStorage.setItem("chrono-board-v1", JSON.stringify(boardPrefs));
    } catch {
    }
  }
  function applyBoardColors(element2) {
    for (const [key3, name] of [["lightColor", "--light-tile"], ["darkColor", "--dark-tile"]]) {
      if (element2.dataset.theme === "custom" && /^#[\da-f]{6}$/i.test(boardPrefs[key3])) {
        element2.style.setProperty(name, boardPrefs[key3]);
      } else element2.style.removeProperty(name);
    }
  }
  function openBoardSettings() {
    const form = document.createElement("div");
    form.className = "setup-form customization";
    const preview = document.createElement("div");
    preview.className = "skin-preview";
    preview.setAttribute("aria-hidden", "true");
    const sample = document.createElement("div");
    sample.className = "skin-sample board-frame";
    for (const [index, icon] of ["wN", "", "", "bK", "bP", "", "", "wQ"].entries()) {
      const tile = document.createElement("span");
      tile.className = "cell";
      tile.dataset.dark = String((index + Math.floor(index / 4)) % 2 !== 0);
      if (icon) {
        const piece = document.createElement("img");
        piece.src = "/".concat(icon, ".png");
        piece.alt = "";
        tile.append(piece);
      }
      if (index === 2) {
        const mark = document.createElement("span");
        mark.className = "mark";
        tile.classList.add("target");
        tile.append(mark);
      }
      sample.append(tile);
    }
    preview.append(sample);
    form.append(preview);
    const fields = document.createElement("div");
    fields.className = "lab-filters";
    form.append(fields);
    const styles = {
      theme: ["\u0426\u0432\u0435\u0442 \u0434\u043E\u0441\u043A\u0438", {
        default: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0430\u044F",
        contrast: "\u041A\u043E\u043D\u0442\u0440\u0430\u0441\u0442\u043D\u0430\u044F",
        dusk: "\u0421\u0443\u043C\u0435\u0440\u043A\u0438",
        forest: "\u041B\u0435\u0441",
        frost: "\u041B\u0451\u0434",
        ember: "\u0423\u0433\u043E\u043B\u044C \u0438 \u043C\u0435\u0434\u044C",
        sand: "\u041F\u0435\u0441\u043E\u043A",
        custom: "\u0421\u0432\u043E\u044F \u043F\u0430\u043B\u0438\u0442\u0440\u0430",
        ...collectedFeats.size >= 5 ? { champion: "\u041B\u0430\u0443\u0440\u0435\u0430\u0442" } : {}
      }],
      atmosphere: ["\u0424\u043E\u043D \u0438\u0433\u0440\u044B", { classic: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439", midnight: "\u041D\u043E\u0447\u043D\u043E\u0435 \u043D\u0435\u0431\u043E", plum: "\u0421\u043B\u0438\u0432\u0430", pine: "\u0425\u0432\u043E\u0439\u043D\u044B\u0439", black: "\u0427\u0451\u0440\u043D\u044B\u0439" }],
      pieces: ["\u041E\u0442\u0434\u0435\u043B\u043A\u0430 \u0444\u0438\u0433\u0443\u0440", { original: "\u041E\u0440\u0438\u0433\u0438\u043D\u0430\u043B", silver: "\u0421\u0435\u0440\u0435\u0431\u0440\u043E", bronze: "\u0411\u0440\u043E\u043D\u0437\u0430", neon: "\u0425\u043E\u043B\u043E\u0434\u043D\u043E\u0435 \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435" }],
      frame: ["\u0420\u0430\u043C\u043A\u0430 \u0434\u043E\u0441\u043A\u0438", { classic: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0430\u044F", minimal: "\u0422\u043E\u043D\u043A\u0430\u044F", steel: "\u0421\u0442\u0430\u043B\u044C\u043D\u0430\u044F", glow: "\u0421 \u043F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u043E\u0439" }],
      markers: ["\u041C\u0435\u0442\u043A\u0438 \u0445\u043E\u0434\u043E\u0432", { dots: "\u0422\u043E\u0447\u043A\u0438", corners: "\u0423\u0433\u043E\u043B\u043A\u0438", squares: "\u041A\u0432\u0430\u0434\u0440\u0430\u0442\u044B" }],
      size: ["\u0420\u0430\u0437\u043C\u0435\u0440 \u0444\u0438\u0433\u0443\u0440", { small: "\u041C\u0435\u043D\u044C\u0448\u0435", normal: "\u041E\u0431\u044B\u0447\u043D\u044B\u0439", large: "\u041A\u0440\u0443\u043F\u043D\u0435\u0435" }],
      promotion: ["\u041F\u0440\u0435\u0434\u043F\u043E\u0447\u0442\u0435\u043D\u0438\u0435 \u043F\u0440\u0438 \u043F\u0440\u0435\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0438", { pick: "\u0412\u044B\u0431\u0438\u0440\u0430\u0442\u044C \u043A\u0430\u0436\u0434\u044B\u0439 \u0440\u0430\u0437", Q: "\u0424\u0435\u0440\u0437\u044C", R: "\u041B\u0430\u0434\u044C\u044F", B: "\u0421\u043B\u043E\u043D", N: "\u041A\u043E\u043D\u044C" }],
      scale: ["\u0420\u0430\u0437\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430", { compact: "\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439", standard: "\u041E\u0431\u044B\u0447\u043D\u044B\u0439", larger: "\u041A\u0440\u0443\u043F\u043D\u044B\u0439" }]
    };
    const custom = document.createElement("div");
    custom.className = "lab-filters";
    function applyPrefs() {
      for (const [key3, value2] of Object.entries(boardPrefs)) preview.dataset[key3] = value2;
      custom.hidden = boardPrefs.theme !== "custom";
      applyBoardColors(preview);
      if (!boardPrefs.motion || boardPrefs.lightMode) motion.clear();
      updateBoardPrefs();
      render();
    }
    for (const [key3, label] of [["lightColor", "\u0421\u0432\u0435\u0442\u043B\u044B\u0435 \u043A\u043B\u0435\u0442\u043A\u0438"], ["darkColor", "\u0422\u0451\u043C\u043D\u044B\u0435 \u043A\u043B\u0435\u0442\u043A\u0438"]]) {
      const row = document.createElement("label");
      const control2 = document.createElement("input");
      control2.type = "color";
      control2.value = /^#[\da-f]{6}$/i.test(boardPrefs[key3]) ? boardPrefs[key3] : boardDefaults[key3];
      control2.addEventListener("input", () => {
        boardPrefs = { ...boardPrefs, [key3]: control2.value };
        applyPrefs();
      });
      row.append(label, control2);
      custom.append(row);
    }
    form.append(custom);
    for (const [key3, [title, options]] of Object.entries(styles)) {
      const items = Object.fromEntries(Object.entries(options).map(([id, name]) => [id, { name }]));
      const value2 = Object.prototype.hasOwnProperty.call(options, boardPrefs[key3]) ? boardPrefs[key3] : boardDefaults[key3];
      const select = setupField(fields, key3 === "theme" ? "board-theme" : "skin-".concat(key3), title, items, value2);
      select.addEventListener("change", () => {
        boardPrefs = { ...boardPrefs, [key3]: select.value };
        applyPrefs();
      });
    }
    for (const [key3, label] of Object.entries({
      targets: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043E\u0431\u044B\u0447\u043D\u044B\u0435 \u0445\u043E\u0434\u044B",
      coordinates: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u044B",
      last: "\u041F\u043E\u0434\u0441\u0432\u0435\u0447\u0438\u0432\u0430\u0442\u044C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0445\u043E\u0434",
      motion: "\u0410\u043D\u0438\u043C\u0430\u0446\u0438\u044F \u0444\u0438\u0433\u0443\u0440",
      fullHistory: "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C \u0432\u043E\u0441\u0435\u043C\u044C \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0445 \u0445\u043E\u0434\u043E\u0432",
      confirmMove: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0442\u044C \u0445\u043E\u0434 \u043F\u0435\u0440\u0435\u0434 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u043E\u0439",
      randomSkin: "\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u0430\u044F \u043F\u0430\u043B\u0438\u0442\u0440\u0430 \u043D\u0430 \u043D\u043E\u0432\u0443\u044E \u043F\u0430\u0440\u0442\u0438\u044E",
      leftHand: "\u041A\u043D\u043E\u043F\u043A\u0438 \u043F\u043E\u0434 \u043B\u0435\u0432\u0443\u044E \u0440\u0443\u043A\u0443",
      landscape: "\u0414\u043E\u0441\u043A\u0430 \u0438 \u043C\u0435\u043D\u044E \u0440\u044F\u0434\u043E\u043C \u0432 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E\u043C \u0440\u0435\u0436\u0438\u043C\u0435",
      outlines: "\u041A\u043E\u043D\u0442\u0440\u0430\u0441\u0442\u043D\u044B\u0435 \u043A\u043E\u043D\u0442\u0443\u0440\u044B",
      speech: "\u041E\u0437\u0432\u0443\u0447\u0438\u0432\u0430\u0442\u044C \u0445\u043E\u0434\u044B",
      lightMode: "\u041B\u0451\u0433\u043A\u0438\u0439 \u0440\u0435\u0436\u0438\u043C \u0431\u0435\u0437 \u044D\u0444\u0444\u0435\u043A\u0442\u043E\u0432",
      coach: "\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0430\u0442\u044C \u043E\u0431 \u0443\u0433\u0440\u043E\u0437\u0430\u0445 \u0432 \u0438\u0433\u0440\u0435 \u0441 \u0431\u043E\u0442\u043E\u043C",
      phoneBar: "\u041F\u0430\u043D\u0435\u043B\u044C \u0431\u044B\u0441\u0442\u0440\u043E\u0433\u043E \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435",
      dragMoves: "\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C \u0445\u043E\u0434\u044B \u043F\u0435\u0440\u0435\u0442\u0430\u0441\u043A\u0438\u0432\u0430\u043D\u0438\u0435\u043C",
      vibration: "\u0412\u0438\u0431\u0440\u043E\u043E\u0442\u043A\u043B\u0438\u043A \u043D\u0430 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430\u0445"
    })) {
      const row = document.createElement("label");
      row.className = "deck-toggle";
      const check = document.createElement("input");
      check.type = "checkbox";
      check.checked = boardPrefs[key3];
      check.addEventListener("change", () => {
        boardPrefs = { ...boardPrefs, [key3]: check.checked };
        applyPrefs();
      });
      row.append(check, label);
      form.append(row);
    }
    const slots = Object.fromEntries([1, 2, 3].map((id) => [id, { name: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C ".concat(id) }]));
    const profile2 = setupField(form, "skin-profile", "\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u044F", slots, "1");
    const profiles = document.createElement("div");
    profiles.className = "lab-actions";
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    const profileKey2 = () => "chrono-board-profile-".concat(profile2.value);
    const save = makeButton("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C", "outline");
    const load = makeButton("\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C", "outline");
    save.addEventListener("click", () => {
      try {
        localStorage.setItem(profileKey2(), JSON.stringify(boardPrefs));
        status.textContent = "\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D.";
      } catch {
        status.textContent = "\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E.";
      }
    });
    load.addEventListener("click", () => {
      try {
        const saved = JSON.parse(localStorage.getItem(profileKey2()));
        if (!saved) {
          status.textContent = "\u042D\u0442\u043E\u0442 \u043F\u0440\u043E\u0444\u0438\u043B\u044C \u043F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442.";
          return;
        }
        const slot = profile2.value;
        boardPrefs = { ...boardDefaults, ...saved };
        openBoardSettings();
        $("skin-profile").value = slot;
        $("skin-profile").focus();
      } catch {
        status.textContent = "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C.";
      }
    });
    profiles.append(save, load);
    form.append(profiles, status);
    const reset = makeButton("\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E", "outline wide");
    reset.addEventListener("click", () => {
      boardPrefs = boardDefaults;
      openBoardSettings();
      $("board-theme").focus();
    });
    const transfer = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "\u041F\u0435\u0440\u0435\u043D\u043E\u0441 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A";
    const data = document.createElement("textarea");
    data.setAttribute("aria-label", "\u041A\u043E\u0434 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A");
    data.placeholder = "\u0412\u0441\u0442\u0430\u0432\u044C \u043A\u043E\u0434 \u0441 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430";
    data.rows = 3;
    const exportPrefs = makeButton("\u041F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043A\u043E\u0434", "outline");
    const importPrefs = makeButton("\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u043A\u043E\u0434", "outline");
    exportPrefs.addEventListener("click", () => {
      data.value = JSON.stringify({ version: 1, settings: boardPrefs });
      data.select();
    });
    importPrefs.addEventListener("click", () => {
      try {
        if (data.value.length > 2e3) throw new Error("Invalid settings");
        const { version, settings } = JSON.parse(data.value);
        if (version !== 1 || !settings || typeof settings !== "object" || Array.isArray(settings)) throw new Error("Invalid settings");
        const next = { ...boardDefaults };
        for (const [key3, fallback] of Object.entries(boardDefaults)) {
          if (typeof fallback === "boolean" && typeof settings[key3] === "boolean") next[key3] = settings[key3];
          else if (["lightColor", "darkColor"].includes(key3) && typeof settings[key3] === "string" && /^#[\da-f]{6}$/i.test(settings[key3])) next[key3] = settings[key3];
          else if (typeof settings[key3] === "string" && styles[key3] && Object.prototype.hasOwnProperty.call(styles[key3][1], settings[key3])) next[key3] = settings[key3];
        }
        boardPrefs = next;
        openBoardSettings();
        $("board-theme").focus();
      } catch {
        status.textContent = "\u042D\u0442\u043E\u0442 \u043A\u043E\u0434 \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C.";
        status.scrollIntoView({ block: "nearest" });
      }
    });
    const transferButtons = document.createElement("div");
    transferButtons.className = "lab-actions";
    transferButtons.append(exportPrefs, importPrefs);
    transfer.append(summary, data, transferButtons);
    form.append(transfer, reset);
    applyPrefs();
    showDialog("\u041F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F", [form]);
  }
  $("board-settings").addEventListener("click", openBoardSettings);
  $("in-game-settings").addEventListener("click", openBoardSettings);
  $("sound-settings").addEventListener("click", () => showDialog("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0437\u0432\u0443\u043A\u0430", [soundControls(sound, "worldStop")]));
  $("bot-stats").addEventListener("click", () => {
    const content = Object.entries(BOT_LEVELS).map(([level, difficulty]) => {
      var _a7;
      const rows = Object.entries((_a7 = botStats[level]) != null ? _a7 : {}).map(([mode, score]) => {
        var _a8, _b;
        return "".concat((_b = (_a8 = MODES[mode]) == null ? void 0 : _a8.name) != null ? _b : mode, ": ").concat(score.win, " \u043F\u043E\u0431\u0435\u0434, ").concat(score.draw, " \u043D\u0438\u0447\u044C\u0438\u0445, ").concat(score.loss, " \u043F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0439.");
      });
      return info(difficulty.name, rows.join(" ") || "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u044B\u0445 \u043F\u0430\u0440\u0442\u0438\u0439.");
    });
    showDialog("\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430 \u043F\u0440\u043E\u0442\u0438\u0432 \u0431\u043E\u0442\u0430", content);
  });
  $("game-feats").addEventListener("click", () => {
    const content = document.createElement("div");
    const filter = makeButton("\u0422\u043E\u043B\u044C\u043A\u043E \u043D\u0435\u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0435", "outline wide");
    filter.setAttribute("aria-pressed", "false");
    const list = document.createElement("ul");
    list.className = "game-feat-list";
    let missingOnly = false;
    function showFeats() {
      filter.setAttribute("aria-pressed", String(missingOnly));
      replaceContents(list, ...GAME_FEATS.flatMap((feat) => {
        const done = collectedFeats.has(feat.id);
        if (done && missingOnly) return [];
        const item = document.createElement("li");
        item.append(info("".concat(done ? "\u2713 " : "").concat(feat.name), feat.goal, done ? "#8be0cf" : void 0));
        return [item];
      }));
      if (!list.children.length) {
        const item = document.createElement("li");
        item.textContent = "\u0412\u0441\u0435 \u0434\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u044B.";
        list.append(item);
      }
    }
    filter.addEventListener("click", () => {
      missingOnly = !missingOnly;
      showFeats();
    });
    content.append(filter, list);
    showFeats();
    showDialog("\u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F", [info("\u041B\u0438\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441", "\u041E\u0442\u043A\u0440\u044B\u0442\u043E ".concat(GAME_FEATS.filter((feat) => collectedFeats.has(feat.id)).length, " \u0438\u0437 ").concat(GAME_FEATS.length, ". \u0417\u0430\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u0430\u0440\u0442\u0438\u0438 \u0441 \u0431\u043E\u0442\u043E\u043C \u0438 \u0434\u0440\u0443\u0433\u0438\u043C\u0438 \u0438\u0433\u0440\u043E\u043A\u0430\u043C\u0438. \u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0432 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.")), content]);
  });
  $("player-progress").addEventListener("click", () => {
    var _a7, _b, _c, _d;
    if (profile.week !== utcWeek()) profile = profileState(profile);
    const top = profile.top;
    const items = [
      info("\u0417\u0430\u0434\u0430\u0447\u0438 \u043D\u0435\u0434\u0435\u043B\u0438", "\u0421\u044B\u0433\u0440\u0430\u0442\u044C 3 \u043F\u0430\u0440\u0442\u0438\u0438: ".concat(Math.min(3, profile.matches), "/3. \u0412\u044B\u0438\u0433\u0440\u0430\u0442\u044C 2 \u043F\u0430\u0440\u0442\u0438\u0438: ").concat(Math.min(2, profile.wins), "/2. \u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C 5 \u0442\u0435\u0445\u043D\u0438\u043A: ").concat(Math.min(5, profile.casts), "/5.")),
      info("\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0442\u0435\u0445\u043D\u0438\u043A", "\u041F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u043E ".concat(profile.techniques.length, " \u0438\u0437 ").concat(Object.keys(STANDS).length, ". ").concat(profile.techniques.map((id) => STANDS[id].name).join(", "))),
      info("\u041A\u043E\u0441\u043C\u0435\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043D\u0430\u0433\u0440\u0430\u0434\u0430", collectedFeats.size >= 5 ? "\u041F\u0430\u043B\u0438\u0442\u0440\u0430 \xAB\u041B\u0430\u0443\u0440\u0435\u0430\u0442\xBB \u043E\u0442\u043A\u0440\u044B\u0442\u0430 \u0432 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u0438." : "\u041F\u0430\u043B\u0438\u0442\u0440\u0430 \xAB\u041B\u0430\u0443\u0440\u0435\u0430\u0442\xBB \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043F\u044F\u0442\u0438 \u0434\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u0439. \u0421\u0435\u0439\u0447\u0430\u0441: ".concat(collectedFeats.size, "/5.")),
      info("\u0421\u0430\u043C\u0430\u044F \u0431\u044B\u0441\u0442\u0440\u0430\u044F \u043F\u043E\u0431\u0435\u0434\u0430", top ? "".concat(top.moves, " \u043F\u043E\u043B\u0443\u0445\u043E\u0434\u043E\u0432 \xB7 ").concat((_b = (_a7 = MODES[top.mode]) == null ? void 0 : _a7.name) != null ? _b : "\u041F\u0430\u0440\u0442\u0438\u044F", " \xB7 ").concat((_d = (_c = VARIANTS[top.rule]) == null ? void 0 : _c.name) != null ? _d : "\u041E\u0431\u044B\u0447\u043D\u043E\u0435 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u0435", ". ").concat(top.opening ? "\u0414\u0435\u0431\u044E\u0442: ".concat(top.opening, ". ") : "", "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0445\u043E\u0434: ").concat(top.finish, ".") : "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u043D\u043E\u0433\u043E \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430.")
    ];
    const holder = document.createElement("div");
    holder.className = "setup-form";
    const earned = GAME_FEATS.filter((feat) => collectedFeats.has(feat.id));
    const choices2 = { "": { name: "\u041F\u0443\u0441\u0442\u043E" }, ...Object.fromEntries(earned.map((feat) => [feat.id, { name: feat.name }])) };
    const featured = document.createElement("p");
    function show() {
      featured.textContent = profile.featured.map((id) => {
        var _a8;
        return (_a8 = choices2[id]) == null ? void 0 : _a8.name;
      }).filter(Boolean).join(" \xB7 ") || "\u0417\u0430\u043A\u0440\u0435\u043F\u0438 \u0434\u043E \u0442\u0440\u0451\u0445 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0445 \u0434\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u0439.";
    }
    const pickers = Array.from({ length: 3 }, (_, index) => {
      var _a8;
      return setupField(holder, "profile-feat-".concat(index), "\u041C\u0435\u0441\u0442\u043E ".concat(index + 1), choices2, (_a8 = profile.featured[index]) != null ? _a8 : "");
    });
    for (const picker of pickers) picker.addEventListener("change", () => {
      var _a8;
      profile.featured = [...new Set(pickers.map((control2) => control2.value).filter(Boolean))];
      for (const [index, control2] of pickers.entries()) control2.value = (_a8 = profile.featured[index]) != null ? _a8 : "";
      storeProfile();
      show();
    });
    show();
    const display = info("\u0412\u0438\u0442\u0440\u0438\u043D\u0430 \u0434\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u0439", "");
    display.append(featured, holder);
    showDialog("\u041B\u0438\u0447\u043D\u044B\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C", [...items, display]);
  });
  board.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      stage.selected = stage.inspected = stage.recruit = null;
      stage.armed = false;
      render();
    } else if (event.key.toLowerCase() === "p" || event.key.toLowerCase() === "\u0437") {
      event.preventDefault();
      $("board-power").click();
    }
  });
  function leagueIndex(points) {
    let index = 0;
    for (let i = 1; i < leagues.length; i++) if (points >= leagues[i].floor) index = i;
    return index;
  }
  function renderMatchRating(ranking) {
    const line = $("rank-match");
    line.hidden = !ranking || !!stage.ui.result;
    if (line.hidden) return;
    const title = "".concat(leagues[leagueIndex(ranking.points)].name, " \xB7 ").concat(ranking.points);
    let copy = "\u0422\u0432\u043E\u0439 \u0440\u0435\u0439\u0442\u0438\u043D\u0433 \xB7 ".concat(title);
    if (ranking.status === "scored") copy = "".concat(ranking.delta > 0 ? "+" : "").concat(ranking.delta, " \u043A \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u0443 \xB7 ").concat(title);
    else if (ranking.status === "early_resign") copy = "\u0411\u0435\u0437 \u043E\u0447\u043A\u043E\u0432 \xB7 \u0441\u0434\u0430\u0447\u0430 \u0434\u043E \u0448\u0435\u0441\u0442\u043E\u0433\u043E \u0445\u043E\u0434\u0430";
    else if (ranking.status === "same_opponent") copy = "\u0411\u0435\u0437 \u043E\u0447\u043A\u043E\u0432 \xB7 \u043F\u0430\u0440\u0442\u0438\u044F \u0441 \u044D\u0442\u0438\u043C \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u043E\u043C \u0443\u0436\u0435 \u0437\u0430\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u0437\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 24 \u0447\u0430\u0441\u0430";
    else if (ranking.blockedUntil > Date.now() / 1e3) copy = "\u042D\u0442\u0430 \u043F\u0430\u0440\u0430 \u043F\u043E\u043A\u0430 \u0431\u0435\u0437 \u043E\u0447\u043A\u043E\u0432 \xB7 \u043E\u0434\u043D\u0430 \u0437\u0430\u0447\u0451\u0442\u043D\u0430\u044F \u043F\u0430\u0440\u0442\u0438\u044F \u0437\u0430 24 \u0447\u0430\u0441\u0430";
    else if (ranking.opponent) copy += " \xB7 \u0443 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430 ".concat(ranking.opponentPoints);
    if (ranking.trophyGain) copy += " \xB7 +".concat(ranking.trophyGain, " \u0442\u0440\u043E\u0444\u0435\u0435\u0432");
    copy += " \xB7 \u0422\u0440\u043E\u0444\u0435\u0438: ".concat(ranking.trophies);
    if (line.textContent !== copy) line.textContent = copy;
  }
  function resetSearch() {
    var _a7;
    (_a7 = matchmakingSearch == null ? void 0 : matchmakingSearch.poll) == null ? void 0 : _a7.stop();
    matchmakingSearch = null;
    rememberQueue(null);
  }
  function searchStatus(copy) {
    const message = $("rank-search-status");
    if (message.textContent !== copy) message.textContent = copy;
  }
  function receiveSearch(ticket, packet) {
    if (matchmakingSearch !== ticket) return;
    if (packet.code) {
      leagueEvent(ticket.mode, { ms: Date.now() - ticket.beganAt });
      resetSearch();
      enterRoom(packet, ticket.key);
    } else {
      ticket.started = true;
      ticket.retryAt = 0;
      searchStatus(ticket.mode === "casual" ? "\u0418\u0449\u0435\u043C \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430 \u0434\u043B\u044F \u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438\u2026" : Date.now() - ticket.beganAt < 2e4 ? "\u0418\u0449\u0435\u043C \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430 \u0431\u043B\u0438\u0437\u043A\u043E\u0433\u043E \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u0430\u2026" : "\u0420\u0430\u0441\u0448\u0438\u0440\u044F\u0435\u043C \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u0430\u2026");
    }
  }
  function watchMatchmaking(ticket) {
    ticket.poll = roomPoller({
      pull(signal) {
        return roomRequest("/api/matchmaking", { key: ticket.profile, body: { key: ticket.key, mode: ticket.mode, start: !ticket.started }, timeout: 5e3, signal });
      },
      received(packet) {
        receiveSearch(ticket, packet);
      },
      failed(error) {
        var _a7;
        if (matchmakingSearch !== ticket) return;
        if (error.userError && !["rate_limited", "hosting_blocked", "service_unavailable"].includes(error.message)) {
          resetSearch();
          notify(accessMessage(error), true);
          render();
        } else {
          ticket.retryAt = (_a7 = error.retryAt) != null ? _a7 : 0;
          searchStatus(error.userError ? accessMessage(error) : "\u0421\u0432\u044F\u0437\u044C \u043F\u0440\u0435\u0440\u0432\u0430\u043B\u0430\u0441\u044C. \u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0435\u043C \u043F\u043E\u0438\u0441\u043A\u2026");
        }
      },
      nextDelay: () => {
        var _a7;
        return Math.min(2147483647, Math.max(document.hidden ? 4200 : 2250, ((_a7 = ticket.retryAt) != null ? _a7 : 0) - Date.now()));
      }
    });
    ticket.poll.wake();
  }
  function startMatchmaking(mode = "ranked", key3) {
    if (bundledOffline || stage.pending || stage.mode !== "home" || matchmakingSearch) return;
    try {
      const profile2 = getRankIdentity(true);
      const seat = key3 || secureRandomKey(window.crypto);
      matchmakingSearch = { key: seat, profile: profile2, mode, beganAt: Date.now(), started: false, cancelling: false };
      rememberQueue(JSON.stringify({ mode, key: seat }));
      notify();
      $("rank-cancel").disabled = false;
      searchStatus(mode === "casual" ? "\u0418\u0449\u0435\u043C \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430 \u0434\u043B\u044F \u043E\u0431\u044B\u0447\u043D\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438\u2026" : "\u0418\u0449\u0435\u043C \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430 \u0431\u043B\u0438\u0437\u043A\u043E\u0433\u043E \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u0430\u2026");
      render();
      watchMatchmaking(matchmakingSearch);
    } catch (error) {
      resetSearch();
      notify(accessMessage(error), true);
      render();
    }
  }
  $("queue-ranked").addEventListener("click", () => startMatchmaking());
  $("queue-casual").addEventListener("click", () => startMatchmaking("casual"));
  $("rank-cancel").addEventListener("click", async () => {
    const ticket = matchmakingSearch;
    if (!ticket || ticket.cancelling) return;
    ticket.cancelling = true;
    ticket.poll.stop();
    $("rank-cancel").disabled = true;
    try {
      const packet = await roomRequest("/api/matchmaking/cancel", { key: ticket.profile, body: { key: ticket.key, mode: ticket.mode }, timeout: 5e3 });
      if (packet.code) receiveSearch(ticket, packet);
      else {
        resetSearch();
        render();
      }
    } catch {
      ticket.cancelling = false;
      $("rank-cancel").disabled = false;
      searchStatus("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u0438\u0441\u043A. \u041C\u043E\u0436\u043D\u043E \u043F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437.");
      watchMatchmaking(ticket);
    }
  });
  function renderLeaderboard(section, { player, leaders }) {
    var _a7, _b, _c;
    const points = (_a7 = player == null ? void 0 : player.rating) != null ? _a7 : 1e3;
    const index = leagueIndex(points);
    const league = leagues[index], next = leagues[index + 1];
    const stats = document.createElement("p");
    stats.textContent = player ? "".concat(player.name, " \xB7 ").concat(player.wins, " \u043F\u043E\u0431\u0435\u0434 \xB7 ").concat(player.draws, " \u043D\u0438\u0447\u044C\u0438\u0445 \xB7 ").concat(player.games - player.wins - player.draws, " \u043F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0439") : "\u041D\u0430\u0447\u043D\u0438 \u043F\u0435\u0440\u0432\u0443\u044E \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u043E\u0432\u0443\u044E \u043F\u0430\u0440\u0442\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C.";
    const progress = document.createElement("progress");
    progress.className = "league-progress";
    progress.hidden = !next;
    if (next) {
      progress.max = next.floor - league.floor;
      progress.value = Math.max(0, points - league.floor);
      progress.setAttribute("aria-label", "\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0434\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439 \u043B\u0438\u0433\u0438");
    }
    const goal = document.createElement("p");
    goal.textContent = next ? "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u043B\u0438\u0433\u0430 \xB7 ".concat(next.name, ", \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ").concat(next.floor - points, " \u043E\u0447\u043A\u043E\u0432") : "\u0412\u044B\u0441\u0448\u0430\u044F \u043B\u0438\u0433\u0430";
    const list = document.createElement("ol");
    list.className = "rank-leaders";
    for (const entry of leaders) {
      const row = document.createElement("li");
      const score = document.createElement("strong");
      score.textContent = entry.rating;
      row.append((_b = FAME_AVATARS[entry.avatar]) != null ? _b : "", " ", entry.name, " \xB7 ", score, " \xB7 \u{1F3C6} ".concat(entry.trophies));
      list.append(row);
    }
    const heading = document.createElement("h3");
    heading.textContent = "\u0422\u043E\u043F-20";
    const tip = document.createElement("p");
    tip.textContent = player && player.games >= 3 ? "" : "\u0414\u043B\u044F \u043C\u0435\u0441\u0442\u0430 \u0432 \u0442\u043E\u043F\u0435 \u043D\u0443\u0436\u043D\u044B \u0442\u0440\u0438 \u0437\u0430\u0447\u0451\u0442\u043D\u044B\u0435 \u043F\u0430\u0440\u0442\u0438\u0438 (".concat((_c = player == null ? void 0 : player.games) != null ? _c : 0, "/3).");
    if (!leaders.length) list.hidden = true;
    replaceContents(section, info("".concat(league.name, " \xB7 ").concat(points), stats.textContent, league.color), progress, goal, heading, tip, list);
  }
  function applyFameWardrobe(element2, wardrobe) {
    var _a7, _b;
    element2.dataset.fameMove = wardrobe.move;
    element2.dataset.fameSelection = wardrobe.selection;
    element2.dataset.fameBoard = wardrobe.board;
    element2.dataset.fameBadge = wardrobe.badge;
    element2.dataset.fameCapture = (_a7 = wardrobe.capture) != null ? _a7 : "none";
    element2.dataset.fameRift = (_b = wardrobe.rift) != null ? _b : "none";
  }
  function showFame(player) {
    var _a7, _b, _c, _d;
    const form = document.createElement("form");
    form.className = "fame-form";
    const fields = document.createElement("fieldset");
    fields.className = "setup-form fame-fields";
    const trophies = (_a7 = player == null ? void 0 : player.trophies) != null ? _a7 : 0;
    const creatorRewards = (player == null ? void 0 : player.creatorRewards) === true;
    const path = fameMilestones(trophies);
    const next = creatorRewards ? void 0 : path.next[0];
    const counter = info("\u{1F3C6} ".concat(trophies), next ? "\u0427\u0435\u0440\u0435\u0437 ".concat(path.remaining, " \u0442\u0440\u043E\u0444\u0435\u0435\u0432 \xB7 ").concat(path.next.map((reward) => reward.name).join(" \u0438\u043B\u0438 "), ".") : "\u0412\u0441\u0435 \u043D\u0430\u0433\u0440\u0430\u0434\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044B.");
    counter.className = "fame-counter";
    const progress = document.createElement("progress");
    progress.max = (_b = next == null ? void 0 : next.trophies) != null ? _b : FAME_REWARDS[FAME_REWARDS.length - 1].trophies;
    progress.value = Math.min(trophies, progress.max);
    progress.setAttribute("aria-label", "\u0422\u0440\u043E\u0444\u0435\u0438 \u0434\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439 \u043D\u0430\u0433\u0440\u0430\u0434\u044B");
    const earn = document.createElement("p");
    earn.textContent = "+".concat(TROPHIES_PER_WIN, " \u0442\u0440\u043E\u0444\u0435\u0435\u0432 \u0437\u0430 \u0437\u0430\u0447\u0451\u0442\u043D\u0443\u044E \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u043E\u0432\u0443\u044E \u043F\u043E\u0431\u0435\u0434\u0443.");
    if (creatorRewards) progress.hidden = true;
    fields.append(counter, progress, earn);
    const identity = document.createElement("div");
    identity.className = "fame-options";
    const nameLabel = document.createElement("label");
    nameLabel.textContent = "\u041F\u0443\u0431\u043B\u0438\u0447\u043D\u044B\u0439 \u043D\u0438\u043A";
    const name = document.createElement("input");
    name.id = "fame-name";
    name.required = true;
    name.minLength = 2;
    name.maxLength = 20;
    name.placeholder = "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u041B\u0443\u043D\u043D\u044B\u0439\u041A\u043E\u043D\u044C";
    name.value = (_c = player == null ? void 0 : player.name) != null ? _c : "";
    nameLabel.append(name);
    identity.append(nameLabel);
    const titles = { knight: "\u041A\u043E\u043D\u044C", crown: "\u041A\u043E\u0440\u043E\u043D\u0430", tower: "\u0411\u0430\u0448\u043D\u044F", moon: "\u041B\u0443\u043D\u0430", comet: "\u041A\u043E\u043C\u0435\u0442\u0430", lotus: "\u041B\u043E\u0442\u043E\u0441" };
    const avatars = Object.fromEntries(Object.entries(FAME_AVATARS).map(([id, icon]) => [id, { name: "".concat(icon, " ").concat(titles[id]) }]));
    const avatar = setupField(identity, "fame-avatar", "\u0410\u0432\u0430\u0442\u0430\u0440", avatars, (_d = player == null ? void 0 : player.avatar) != null ? _d : "knight");
    fields.append(identity);
    const gallery = document.createElement("div");
    gallery.className = "fame-gallery";
    const preview = document.createElement("div");
    preview.className = "skin-preview fame-showcase";
    preview.dataset.lightMode = String(boardPrefs.lightMode || !boardPrefs.motion);
    for (const setting of ["theme", "frame", "pieces"]) preview.dataset[setting] = boardPrefs[setting];
    applyBoardColors(preview);
    const display = document.createElement("div");
    display.className = "fame-display";
    display.setAttribute("aria-hidden", "true");
    const playerCard = document.createElement("div");
    playerCard.className = "player";
    const token = document.createElement("span");
    token.className = "player-token";
    const previewName = document.createElement("span");
    previewName.className = "player-name";
    playerCard.append(token, previewName);
    const sample = document.createElement("div");
    sample.className = "skin-sample board-frame";
    for (const [index, icon] of ["wN", "", "", "bK", "bP", "", "", "wQ"].entries()) {
      const tile = document.createElement("span");
      tile.className = "cell";
      tile.dataset.dark = String((index + Math.floor(index / 4)) % 2 !== 0);
      if (index === 0) tile.classList.add("selected");
      if (index >= 6) tile.classList.add("last", "own-last");
      if (index === 7) tile.classList.add("fame-capture-sample");
      if (icon) {
        const piece = document.createElement("img");
        piece.src = "/".concat(icon, ".png");
        piece.alt = "";
        tile.append(piece);
      }
      sample.append(tile);
    }
    display.append(playerCard, sample);
    const animateCapture = makeButton("\u041F\u0440\u043E\u0438\u0433\u0440\u0430\u0442\u044C \u0432\u0437\u044F\u0442\u0438\u0435", "text-button");
    animateCapture.hidden = true;
    animateCapture.addEventListener("click", () => {
      sample.classList.remove("fame-capture-preview");
      void sample.offsetWidth;
      sample.classList.add("fame-capture-preview");
    });
    const description = info("", "");
    description.setAttribute("aria-live", "polite");
    const details = document.createElement("div");
    details.className = "fame-preview-details";
    const addReward = makeButton("\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0434\u043B\u044F \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430", "outline");
    const reset = makeButton("\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442", "text-button");
    details.append(description, animateCapture, addReward, reset);
    preview.append(display, details);
    const rewards = document.createElement("ol");
    rewards.className = "fame-rewards";
    const available = readFameWardrobe(player == null ? void 0 : player.wardrobe, player == null ? void 0 : player.effect);
    const slots = document.createElement("div");
    slots.className = "fame-options";
    const slotHeading = document.createElement("h3");
    slotHeading.textContent = "\u0422\u0432\u043E\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442";
    const controls = {};
    for (const [slot, label] of Object.entries(FAME_SLOTS)) {
      const options = Object.fromEntries(FAME_REWARDS.filter((reward) => reward.slot === slot && (creatorRewards || canEquipFame(reward.id, trophies))).map((reward) => [reward.id, { name: reward.name }]));
      controls[slot] = setupField(
        slots,
        "fame-".concat(slot),
        label,
        { none: { name: "\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E" }, ...options },
        available[slot] in options ? available[slot] : "none"
      );
      controls[slot].addEventListener("change", () => {
        selectedReward = null;
        refresh();
      });
    }
    const chosen = () => Object.fromEntries(Object.entries(controls).map(([slot, control2]) => [slot, control2.value]));
    let selectedReward;
    const toggles = FAME_REWARDS.map((reward) => {
      const item = document.createElement("li");
      const button = makeButton("", "fame-reward");
      const heading = document.createElement("strong");
      const state = document.createElement("small");
      heading.textContent = reward.name;
      button.append(heading, state);
      item.append(button);
      rewards.append(item);
      button.addEventListener("click", () => {
        selectedReward = reward;
        refresh();
      });
      return { reward, button, state };
    });
    function refresh() {
      var _a8, _b2, _c2;
      const wardrobe = chosen();
      const trial = selectedReward ? { ...wardrobe, [selectedReward.slot]: selectedReward.id } : wardrobe;
      applyFameWardrobe(preview, trial);
      preview.dataset.previewSlot = (_a8 = selectedReward == null ? void 0 : selectedReward.slot) != null ? _a8 : "";
      animateCapture.hidden = (selectedReward == null ? void 0 : selectedReward.slot) !== "capture";
      sample.classList.remove("fame-capture-preview");
      token.textContent = (_b2 = FAME_AVATARS[avatar.value]) != null ? _b2 : "\u265E";
      previewName.textContent = name.value.trim() || "\u0422\u0432\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C";
      description.querySelector("h3").textContent = (_c2 = selectedReward == null ? void 0 : selectedReward.name) != null ? _c2 : "\u041F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430";
      const missing = !creatorRewards && selectedReward && Math.max(0, selectedReward.trophies - trophies);
      description.querySelector("p").textContent = selectedReward ? "".concat(selectedReward.copy).concat(missing ? " \u041D\u0443\u0436\u043D\u043E \u0435\u0449\u0451 ".concat(missing, " \u{1F3C6}.") : "") : "\u0412\u044B\u0431\u0435\u0440\u0438 \u043D\u0430\u0433\u0440\u0430\u0434\u0443, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0435\u0451 \u043D\u0430 \u0434\u043E\u0441\u043A\u0435.";
      addReward.hidden = !selectedReward || wardrobe[selectedReward.slot] === selectedReward.id || !!missing;
      reset.hidden = !selectedReward;
      for (const { reward, button, state } of toggles) {
        const equipped = wardrobe[reward.slot] === reward.id;
        button.setAttribute("aria-pressed", String((selectedReward == null ? void 0 : selectedReward.id) === reward.id));
        const unlocked = creatorRewards || trophies >= reward.trophies;
        button.dataset.unlocked = String(unlocked);
        const label = equipped ? "\u0412 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0435" : unlocked ? "\u041E\u0442\u043A\u0440\u044B\u0442\u043E" : "\u0417\u0430\u043A\u0440\u044B\u0442\u043E";
        state.textContent = "".concat(reward.trophies, " \u{1F3C6} \xB7 ").concat(label);
      }
    }
    addReward.addEventListener("click", () => {
      controls[selectedReward.slot].value = selectedReward.id;
      selectedReward = null;
      refresh();
    });
    reset.addEventListener("click", () => {
      selectedReward = null;
      refresh();
    });
    avatar.addEventListener("change", refresh);
    name.addEventListener("input", refresh);
    gallery.append(preview, rewards);
    const save = makeButton("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u0440\u043E\u0444\u0438\u043B\u044C", "primary wide");
    save.type = "submit";
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    const presenceNote = document.createElement("p");
    presenceNote.textContent = "\u041F\u043E\u043A\u0430 \u0442\u044B \u0432 \u0441\u0435\u0442\u0438, \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A \u0432\u0438\u0434\u0438\u0442 \u0442\u0432\u043E\u0439 \u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u043D\u0438\u043A \u0438 \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u0440\u0435\u0436\u0438\u043C.";
    fields.append(gallery, slotHeading, slots, presenceNote, save);
    form.append(fields, status);
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const body = normalizeFameProfile({ name: name.value, avatar: avatar.value, wardrobe: chosen() });
      if (!body) {
        status.textContent = messages.bad_profile;
        return;
      }
      fields.disabled = true;
      status.textContent = "\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u043C \u043F\u0440\u043E\u0444\u0438\u043B\u044C\u2026";
      try {
        rememberFame(await roomRequest("/api/profile", { key: getRankIdentity(true), body }));
        render();
        status.textContent = "\u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D.";
      } catch (error) {
        status.textContent = accessMessage(error);
      } finally {
        fields.disabled = false;
      }
    });
    refresh();
    showDialog("\u041F\u0443\u0442\u044C \u0441\u043B\u0430\u0432\u044B", [form]);
  }
  $("fame").addEventListener("click", async () => {
    const loading = info("\u0422\u0440\u043E\u0444\u0435\u0438 \u0438 \u043D\u0430\u0433\u0440\u0430\u0434\u044B", "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043F\u0440\u043E\u0444\u0438\u043B\u044C\u2026");
    showDialog("\u041F\u0443\u0442\u044C \u0441\u043B\u0430\u0432\u044B", [loading]);
    try {
      const { player } = await roomRequest("/api/rating", { key: getRankIdentity() });
      rememberFame(player);
      if (stage.mode === "home") render();
      if (loading.isConnected && modal.hasAttribute("open")) showFame(player);
    } catch (error) {
      if (loading.isConnected) loading.querySelector("p").textContent = accessMessage(error);
    }
  });
  $("rating").addEventListener("click", async () => {
    const invite2 = makeButton("\u0420\u0435\u0439\u0442\u0438\u043D\u0433\u043E\u0432\u0430\u044F \u043A\u043E\u043C\u043D\u0430\u0442\u0430 \u0434\u043B\u044F \u0434\u0440\u0443\u0433\u0430", "outline wide");
    invite2.addEventListener("click", () => {
      closeDialog();
      void createRoom(true);
    });
    const summary = document.createElement("section");
    summary.className = "rank-summary";
    const loading = document.createElement("p");
    loading.textContent = "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u2026";
    summary.append(loading);
    showDialog("\u041B\u0438\u0433\u0438 \u0438 \u0442\u0430\u0431\u043B\u0438\u0446\u0430 \u043B\u0438\u0434\u0435\u0440\u043E\u0432", [
      summary,
      invite2,
      info("\u041F\u0440\u0430\u0432\u0438\u043B\u0430 \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u043E\u0432\u044B\u0445 \u043F\u0430\u0440\u0442\u0438\u0439", "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0440\u0435\u0436\u0438\u043C, \u043E\u0431\u044B\u0447\u043D\u0430\u044F \u0434\u043E\u0441\u043A\u0430 \u0438 \u0441\u0442\u0430\u0440\u0442\u043E\u0432\u044B\u0439 \u0437\u0430\u0440\u044F\u0434 \u0438\u0437 \xAB\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u043C\u0438\u043A\u0441\u0430\xBB. \u0421 \u043E\u0434\u043D\u0438\u043C \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u043E\u043C \u0437\u0430\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0434\u043D\u0430 \u043F\u0430\u0440\u0442\u0438\u044F \u0437\u0430 24 \u0447\u0430\u0441\u0430. \u0421\u0434\u0430\u0447\u0430 \u0434\u043E \u0448\u0435\u0441\u0442\u043E\u0433\u043E \u0445\u043E\u0434\u0430 \u043D\u0435 \u043C\u0435\u043D\u044F\u0435\u0442 \u043E\u0447\u043A\u0438. \u041F\u0440\u043E\u0444\u0438\u043B\u044C \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.")
    ]);
    try {
      const data = await roomRequest("/api/rating", { key: getRankIdentity() });
      rememberFame(data.player);
      if (summary.isConnected) renderLeaderboard(summary, data);
      if (stage.mode === "home") render();
    } catch {
      loading.textContent = "\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430.";
    }
  });
  var lastChallenge = CHALLENGES[0];
  $("challenges").addEventListener("click", () => {
    const form = document.createElement("div");
    form.className = "setup-form";
    const sources = Object.fromEntries([...new Set(CHALLENGES.map((item) => item.config.source))].map((id) => [id, { name: POWER_SETS[id].name }]));
    const source = setupField(form, "challenge-source", "\u041D\u0430\u0431\u043E\u0440 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0435\u0439", sources, lastChallenge.config.source);
    const choices2 = setupField(form, "challenge-select", "\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435", {}, "");
    const rules = document.createElement("div");
    const random = makeButton("\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u043E\u0435 \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435", "outline wide");
    const friend = makeButton("\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0441 \u0434\u0440\u0443\u0433\u043E\u043C", "primary wide");
    const bot = makeButton("\u0421\u044B\u0433\u0440\u0430\u0442\u044C \u0441 \u0431\u043E\u0442\u043E\u043C", "secondary wide");
    function showRules() {
      lastChallenge = CHALLENGES[Number(choices2.value)];
      const { mode, arena, rule } = lastChallenge.config;
      replaceContents(rules, ...[MODES[mode], ARENAS[arena], VARIANTS[rule]].map((item) => info(item.name, item.copy, item.color)));
    }
    function filterChallenges() {
      replaceContents(choices2, ...CHALLENGES.flatMap((challenge, index) => {
        if (challenge.config.source !== source.value) return [];
        const option = document.createElement("option");
        option.value = index;
        option.textContent = challenge.name.split(" \xB7 ")[0];
        return [option];
      }));
      if (lastChallenge.config.source === source.value) choices2.value = CHALLENGES.indexOf(lastChallenge);
      showRules();
    }
    source.addEventListener("change", filterChallenges);
    choices2.onchange = showRules;
    random.addEventListener("click", () => {
      const current = CHALLENGES.indexOf(lastChallenge);
      const offset = 1 + Math.floor(Math.random() * (CHALLENGES.length - 1));
      lastChallenge = CHALLENGES[(current + offset) % CHALLENGES.length];
      source.value = lastChallenge.config.source;
      filterChallenges();
    });
    friend.addEventListener("click", () => {
      closeDialog();
      saveHomeConfig(lastChallenge.config);
      void createRoom(false);
    });
    bot.addEventListener("click", () => showBotSetup(lastChallenge.config));
    form.append(random, rules, friend, bot);
    filterChallenges();
    showDialog("100 \u0438\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0439", [form]);
  });
  function storeLab() {
    saveLabProgress({ setItem: (key3, value2) => localStorage.setItem(key3, value2) }, labProgress);
  }
  function updatePlaylist(next) {
    playlist = playlistExperiments(next);
    try {
      localStorage.setItem("chrono-playlist-v1", JSON.stringify(playlist));
    } catch {
    }
  }
  function openPlaylist(ids = playlist, shared = false) {
    const form = document.createElement("div");
    form.className = "setup-form";
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    if (!ids.length) status.textContent = "\u0414\u043E\u0431\u0430\u0432\u044C \u0432 \u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u0438 \u0434\u043E 24 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u043E\u0432, \u0447\u0442\u043E\u0431\u044B \u0441\u043E\u0431\u0440\u0430\u0442\u044C \u0441\u0432\u043E\u044E \u0441\u0435\u0440\u0438\u044E.";
    form.append(status);
    for (const [index, id] of ids.entries()) {
      const item = experimentById(id);
      const row = document.createElement("div");
      row.className = "lab-actions";
      const open = makeButton("".concat(index + 1, ". \u2116").concat(id, " \xB7 ").concat(item.name), "outline");
      open.addEventListener("click", () => openLabCatalog(id));
      row.append(open);
      if (!shared) {
        const remove = makeButton("\u0423\u0431\u0440\u0430\u0442\u044C", "text-button");
        remove.setAttribute("aria-label", "\u0423\u0431\u0440\u0430\u0442\u044C \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u2116".concat(id));
        remove.addEventListener("click", () => {
          updatePlaylist(playlist.filter((entry) => entry !== id));
          openPlaylist();
        });
        row.append(remove);
      }
      form.append(row);
    }
    if (shared) {
      const add = makeButton("\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043A \u043C\u043E\u0435\u043C\u0443 \u0441\u043F\u0438\u0441\u043A\u0443", "primary");
      add.addEventListener("click", () => {
        updatePlaylist([...playlist, ...ids]);
        openPlaylist();
      });
      form.append(add);
    } else if (ids.length) {
      const share = makeButton("\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442", "outline");
      const field = document.createElement("input");
      field.hidden = true;
      field.readOnly = true;
      field.setAttribute("aria-label", "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442");
      share.addEventListener("click", async () => {
        const url = new URL("/play", document.querySelector('meta[name="chrono-public-origin"]')?.content || location.origin);
        url.searchParams.set("playlist", ids.join(","));
        try {
          await navigator.clipboard.writeText(url.href);
          status.textContent = "\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430.";
        } catch {
          field.value = url.href;
          field.hidden = false;
          field.select();
        }
      });
      form.append(share, field);
    }
    const back = makeButton("\u041A \u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u0438", "secondary");
    back.addEventListener("click", () => openLabCatalog());
    form.append(back);
    showDialog(shared ? "\u041F\u043B\u0435\u0439\u043B\u0438\u0441\u0442 \u0434\u0440\u0443\u0433\u0430" : "\u041C\u043E\u0439 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442", [form]);
  }
  function openLabCatalog(first = labProgress.last) {
    var _a7;
    const form = document.createElement("div");
    form.className = "setup-form lab-catalog";
    const count = document.createElement("p");
    const progress = document.createElement("progress");
    progress.max = EXPERIMENTS.length;
    progress.value = labProgress.wins.size;
    progress.setAttribute("aria-label", "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0435 \u044D\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442\u044B");
    count.textContent = "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043E \u0441 \u0431\u043E\u0442\u043E\u043C \xB7 ".concat(progress.value, " \u0438\u0437 ").concat(progress.max);
    form.append(count, progress);
    const filters = document.createElement("div");
    filters.className = "lab-filters";
    form.append(filters);
    const boards = {}, powers = {}, rules = {};
    for (const { name, config } of EXPERIMENTS) {
      boards["".concat(config.mode, "/").concat(config.arena)] = { name };
      powers[config.source] = { name: POWER_SETS[config.source].name };
      rules[config.rule] = { name: VARIANTS[config.rule].name };
    }
    const board2 = setupField(filters, "lab-board", "\u0421\u0446\u0435\u043D\u0430\u0440\u0438\u0439", boards, "");
    const power = setupField(filters, "lab-powers", "\u041D\u0430\u0431\u043E\u0440 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0435\u0439", powers, "");
    const rule = setupField(filters, "lab-rule", "\u041F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u0435", rules, "");
    const numberLabel = document.createElement("label");
    numberLabel.htmlFor = "lab-number";
    numberLabel.textContent = "\u041D\u043E\u043C\u0435\u0440 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430";
    const number = document.createElement("input");
    number.id = "lab-number";
    number.type = "number";
    number.min = 1;
    number.max = EXPERIMENTS.length;
    number.inputMode = "numeric";
    const numberField = document.createElement("div");
    numberField.append(numberLabel, number);
    filters.append(numberField);
    const saved = setupField(form, "lab-favorites", "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435", {}, "");
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    const details = document.createElement("div");
    details.className = "lab-rules";
    const actions = document.createElement("div");
    actions.className = "lab-actions";
    const random = makeButton("\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0439 \u0438\u0437 \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0438", "outline");
    const daily = makeButton("\u0412\u0430\u0440\u0438\u0430\u043D\u0442 \u0434\u043D\u044F", "outline");
    const nextUnplayed = makeButton("\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043D\u0435\u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0439", "outline");
    const favorite = makeButton("\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435", "outline");
    const playlistAdd = makeButton("\u0412 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442", "outline");
    const playlistOpen = makeButton("\u041C\u043E\u0439 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442", "outline");
    const copy = makeButton("\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443", "outline");
    const linkField = document.createElement("input");
    linkField.readOnly = true;
    linkField.hidden = true;
    linkField.setAttribute("aria-label", "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0432\u0430\u0440\u0438\u0430\u043D\u0442");
    const friend = makeButton("\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443", "secondary wide");
    const bot = makeButton("\u0418\u0433\u0440\u0430\u0442\u044C \u0441 \u0431\u043E\u0442\u043E\u043C", "primary wide");
    actions.append(random, daily, nextUnplayed, favorite, playlistAdd, playlistOpen, copy);
    const search = document.createElement("input");
    search.type = "search";
    search.placeholder = "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \xAB\u043F\u043E\u0440\u0442\u0430\u043B \u0449\u0438\u0442\xBB";
    search.id = "lab-search";
    const searchLabel = document.createElement("label");
    searchLabel.htmlFor = search.id;
    searchLabel.textContent = "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C \u0438 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044F\u043C";
    const matches = setupField(form, "lab-matches", "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u043F\u043E\u0438\u0441\u043A\u0430", {}, "");
    const searchStatus2 = document.createElement("p");
    searchStatus2.setAttribute("role", "status");
    matches.parentElement.before(searchLabel, search, searchStatus2);
    const refine = document.createElement("div");
    refine.className = "lab-filters";
    searchStatus2.before(refine);
    const completion = setupField(refine, "lab-completion", "\u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441", {
      all: { name: "\u041B\u044E\u0431\u043E\u0439" },
      unplayed: { name: "\u041D\u0435\u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0435" },
      won: { name: "\u041F\u0440\u043E\u0439\u0434\u0435\u043D\u043D\u044B\u0435" },
      favorites: { name: "\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435" }
    }, "all");
    const exclude = setupField(refine, "lab-exclude", "\u0418\u0441\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0435\u0436\u0438\u043C", { "": { name: "\u0411\u0435\u0437 \u0438\u0441\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0439" }, ...MODES }, "");
    const browse = document.createElement("div");
    browse.className = "lab-actions";
    const previous = makeButton("\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u0432 \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0435", "outline");
    const following = makeButton("\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0432 \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0435", "outline");
    browse.append(previous, following);
    matches.parentElement.after(browse);
    const calendar = document.createElement("input");
    calendar.type = "date";
    calendar.id = "lab-date";
    calendar.min = "2026-12-02";
    calendar.max = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    calendar.value = calendar.max;
    const dateLabel = document.createElement("label");
    dateLabel.htmlFor = calendar.id;
    dateLabel.textContent = "\u0410\u0440\u0445\u0438\u0432 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430 \u0434\u043D\u044F \xB7 UTC";
    form.append(dateLabel, calendar);
    form.append(actions, linkField, status, details, bot, friend);
    let selected = (_a7 = experimentById(first)) != null ? _a7 : EXPERIMENTS[0];
    let results = [];
    function renderMatches() {
      results = filterExperiments({ query: search.value, progress: completion.value, exclude: exclude.value, ...labProgress });
      const index = results.findIndex((item) => item.id === selected.id);
      const pageSize = 40;
      const start2 = index < 0 ? 0 : Math.floor(index / pageSize) * pageSize;
      const options = results.slice(start2, start2 + pageSize).map(({ id, name, config }) => new Option(
        "\u2116".concat(id, " \xB7 ").concat(name, " \xB7 ").concat(POWER_SETS[config.source].name, " \xB7 ").concat(VARIANTS[config.rule].name),
        String(id)
      ));
      replaceContents(matches, new Option("\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0430\u0440\u0438\u0430\u043D\u0442", ""), ...options);
      matches.value = index < 0 ? "" : String(selected.id);
      matches.parentElement.hidden = !options.length;
      searchStatus2.textContent = results.length ? index < 0 ? "\u0412 \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0435: ".concat(results.length, ". \u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u0432\u043D\u0435 \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0438.") : "\u0412\u0430\u0440\u0438\u0430\u043D\u0442 ".concat(index + 1, " \u0438\u0437 ").concat(results.length, " \u0432 \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0435.") : "\u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E.";
      previous.disabled = !results.length || index === 0;
      following.disabled = !results.length || index === results.length - 1;
      random.disabled = !results.length || results.length === 1 && index === 0;
    }
    function show(next) {
      selected = next;
      labProgress.last = next.id;
      storeLab();
      const config = selected.config;
      board2.value = "".concat(config.mode, "/").concat(config.arena);
      power.value = config.source;
      rule.value = config.rule;
      number.value = selected.id;
      linkField.hidden = true;
      const starred = labProgress.favorites.has(selected.id);
      favorite.textContent = starred ? "\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E" : "\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435";
      favorite.setAttribute("aria-pressed", String(starred));
      playlistAdd.disabled = playlist.includes(selected.id) || playlist.length >= 24;
      playlistAdd.textContent = playlist.includes(selected.id) ? "\u0423\u0436\u0435 \u0432 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442\u0435" : "\u0412 \u043F\u043B\u0435\u0439\u043B\u0438\u0441\u0442";
      const options = [new Option("\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442", "")];
      for (const id of [...labProgress.favorites].sort((a, b) => a - b)) {
        options.push(new Option("\u2116".concat(id, " \xB7 ").concat(experimentById(id).name), String(id)));
      }
      replaceContents(saved, ...options);
      if (starred) saved.value = String(selected.id);
      saved.parentElement.hidden = labProgress.favorites.size === 0;
      const levels = Object.entries(BOT_LEVELS).filter(([level]) => labProgress.levels[level].has(selected.id)).map(([, level]) => level.name.toLowerCase());
      const completed = levels.length ? "\u041F\u0440\u043E\u0439\u0434\u0435\u043D \xB7 ".concat(levels.join(", ")) : labProgress.wins.has(selected.id) ? "\u041F\u0440\u043E\u0439\u0434\u0435\u043D \xB7 \u0441\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C \u043D\u0435 \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u0430" : "\u0415\u0449\u0451 \u043D\u0435 \u043F\u0440\u043E\u0439\u0434\u0435\u043D";
      status.textContent = "\u2116".concat(selected.id, " \xB7 ").concat(completed);
      replaceContents(details, ...[MODES[config.mode], ARENAS[config.arena], VARIANTS[config.rule], POWER_SETS[config.source]].map((item) => info(item.name, item.copy, item.color)));
      renderMatches();
    }
    function fromFilters() {
      const [mode, arena] = board2.value.split("/");
      show(EXPERIMENTS.find(({ config }) => config.mode === mode && config.arena === arena && config.source === power.value && config.rule === rule.value));
    }
    for (const field of [board2, power, rule]) field.addEventListener("change", fromFilters);
    const fromNumber = () => {
      const next = experimentById(Number(number.value));
      if (next) show(next);
      else {
        status.textContent = "\u0412\u0432\u0435\u0434\u0438 \u043D\u043E\u043C\u0435\u0440 \u043E\u0442 1 \u0434\u043E ".concat(EXPERIMENTS.length, ".");
        number.value = selected.id;
      }
    };
    number.addEventListener("change", fromNumber);
    number.addEventListener("keydown", (event) => {
      if (event.key === "Enter") fromNumber();
    });
    saved.addEventListener("change", () => {
      if (saved.value) show(experimentById(Number(saved.value)));
    });
    random.addEventListener("click", () => {
      const pool = results.filter((item) => item.id !== selected.id);
      if (pool.length) show(pool[Math.floor(Math.random() * pool.length)]);
    });
    daily.addEventListener("click", () => {
      calendar.value = calendar.max;
      show(dailyExperiment());
    });
    calendar.addEventListener("change", () => {
      const experiment = experimentForDate(calendar.value, calendar.max);
      if (experiment) show(experiment);
      else status.textContent = "\u0412\u044B\u0431\u0435\u0440\u0438 \u0434\u0430\u0442\u0443 \u0432 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u0445 \u0430\u0440\u0445\u0438\u0432\u0430.";
    });
    search.addEventListener("input", renderMatches);
    completion.addEventListener("change", renderMatches);
    exclude.addEventListener("change", renderMatches);
    previous.addEventListener("click", () => {
      const index = results.indexOf(selected);
      const item = index < 0 ? results[results.length - 1] : results[index - 1];
      if (item) show(item);
    });
    following.addEventListener("click", () => {
      const item = results[results.indexOf(selected) + 1];
      if (item) show(item);
    });
    matches.addEventListener("change", () => {
      const experiment = experimentById(Number(matches.value));
      if (experiment) show(experiment);
    });
    nextUnplayed.disabled = labProgress.wins.size === EXPERIMENTS.length;
    nextUnplayed.addEventListener("click", () => {
      const later = EXPERIMENTS.find((item) => item.id > selected.id && !labProgress.wins.has(item.id));
      const next = later != null ? later : EXPERIMENTS.find((item) => !labProgress.wins.has(item.id));
      if (next) show(next);
    });
    favorite.addEventListener("click", () => {
      if (!labProgress.favorites.delete(selected.id)) labProgress.favorites.add(selected.id);
      show(selected);
    });
    playlistAdd.addEventListener("click", () => {
      updatePlaylist([...playlist, selected.id]);
      show(selected);
    });
    playlistOpen.addEventListener("click", () => openPlaylist());
    copy.addEventListener("click", async () => {
      const url = new URL("/play?experiment=".concat(selected.id), document.querySelector('meta[name="chrono-public-origin"]')?.content || location.origin).href;
      try {
        await navigator.clipboard.writeText(url);
        status.textContent = "\u0421\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430.";
      } catch {
        linkField.value = url;
        linkField.hidden = false;
        linkField.select();
      }
    });
    bot.addEventListener("click", () => showBotSetup(selected.config, selected));
    friend.addEventListener("click", () => {
      closeDialog();
      saveHomeConfig(selected.config);
      void createRoom(false);
    });
    show(selected);
    showDialog("\u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F", [form]);
  }
  $("experiment-lab").addEventListener("click", () => openLabCatalog());
  $("daily-shortcut").addEventListener("click", () => openLabCatalog(dailyExperiment().id));
  var shortcutLabels = {
    practice: "\u0411\u043E\u0442",
    expedition: "\u042D\u043A\u0441\u043F\u0435\u0434\u0438\u0446\u0438\u044F",
    rating: "\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u043B\u0438\u0434\u0435\u0440\u043E\u0432",
    challenges: "\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u044F",
    "experiment-lab": "\u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F",
    "daily-shortcut": "\u0412\u0430\u0440\u0438\u0430\u043D\u0442 \u0434\u043D\u044F",
    "technique-lab": "\u0422\u0440\u0435\u043D\u0430\u0436\u0451\u0440",
    "game-feats": "\u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F",
    "board-settings": "\u041F\u0435\u0440\u0441\u043E\u043D\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F",
    "bot-stats": "\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043A\u0430",
    "daily-tactic": "\u0422\u0430\u043A\u0442\u0438\u043A\u0430 \u0434\u043D\u044F",
    fame: "\u041F\u0443\u0442\u044C \u0441\u043B\u0430\u0432\u044B"
  };
  var shortcutLimit = 4;
  var shortcutKey = "chrono-shortcuts-v1";
  function validShortcuts(list) {
    return Array.isArray(list) ? [...new Set(list.filter((id) => typeof id === "string" && Object.prototype.hasOwnProperty.call(shortcutLabels, id)))].slice(0, shortcutLimit) : [];
  }
  var pinnedShortcuts = ["practice", "experiment-lab"];
  var recentShortcuts = [];
  var renderedShortcuts;
  try {
    const saved = JSON.parse(localStorage.getItem(shortcutKey));
    if (saved) {
      pinnedShortcuts = validShortcuts(saved.pinned);
      recentShortcuts = validShortcuts(saved.recent);
    }
  } catch {
  }
  function saveShortcuts() {
    try {
      localStorage.setItem(shortcutKey, JSON.stringify({ pinned: pinnedShortcuts, recent: recentShortcuts }));
    } catch {
    }
  }
  function renderShortcuts(busy) {
    var _a7, _b;
    const recent = recentShortcuts.filter((id) => !pinnedShortcuts.includes(id));
    const state = JSON.stringify([busy, pinnedShortcuts, recent]);
    if (state === renderedShortcuts) return;
    renderedShortcuts = state;
    const focused = (_a7 = document.activeElement) == null ? void 0 : _a7.dataset.shortcut;
    function buttons(ids) {
      return ids.map((id) => {
        const shortcut = makeButton(shortcutLabels[id], "outline");
        shortcut.dataset.shortcut = id;
        shortcut.disabled = busy;
        shortcut.addEventListener("click", () => $(id).click());
        return shortcut;
      });
    }
    replaceContents($("pinned-shortcuts"), ...buttons(pinnedShortcuts));
    replaceContents($("recent-shortcuts"), ...buttons(recent));
    $("recent-title").hidden = !recent.length;
    $("edit-shortcuts").disabled = busy;
    if (focused && !busy) (_b = document.querySelector('[data-shortcut="'.concat(focused, '"]'))) == null ? void 0 : _b.focus();
  }
  for (const id of Object.keys(shortcutLabels)) {
    $(id).addEventListener("click", () => {
      recentShortcuts = validShortcuts([id, ...recentShortcuts]);
      saveShortcuts();
      renderShortcuts(stage.pending || !!matchmakingSearch);
    });
  }
  $("edit-shortcuts").addEventListener("click", () => {
    const form = document.createElement("div");
    form.className = "setup-form";
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    const inputs = [];
    function refresh() {
      status.textContent = "\u0417\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u043E ".concat(pinnedShortcuts.length, " \u0438\u0437 ").concat(shortcutLimit, ".");
      for (const input of inputs) input.disabled = !input.checked && pinnedShortcuts.length >= shortcutLimit;
    }
    for (const [id, label] of Object.entries(shortcutLabels)) {
      const row = document.createElement("label");
      row.className = "deck-toggle";
      const check = document.createElement("input");
      check.type = "checkbox";
      check.checked = pinnedShortcuts.includes(id);
      check.addEventListener("change", () => {
        pinnedShortcuts = check.checked ? validShortcuts([...pinnedShortcuts, id]) : pinnedShortcuts.filter((item) => item !== id);
        saveShortcuts();
        refresh();
        renderShortcuts(stage.pending || !!matchmakingSearch);
      });
      row.append(check, label);
      form.append(row);
      inputs.push(check);
    }
    const done = makeButton("\u0413\u043E\u0442\u043E\u0432\u043E", "primary");
    done.addEventListener("click", closeDialog);
    form.append(status, done);
    refresh();
    showDialog("\u0411\u044B\u0441\u0442\u0440\u044B\u0439 \u0434\u043E\u0441\u0442\u0443\u043F", [form]);
  });
  var hubSections = {
    arena: ["\u0410\u0440\u0435\u043D\u0430", "\u041D\u0430\u0439\u0434\u0438 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430 \u0438\u043B\u0438 \u043F\u0440\u0438\u0433\u043B\u0430\u0441\u0438 \u0434\u0440\u0443\u0433\u0430 \u043D\u0430 \u0441\u0432\u043E\u044E \u0434\u043E\u0441\u043A\u0443.", "wN"],
    adventures: ["\u041F\u0440\u0438\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F", "\u0421\u043E\u0431\u0435\u0440\u0438 \u043C\u0430\u0440\u0448\u0440\u0443\u0442 \u0438\u043B\u0438 \u043F\u043E\u043C\u0435\u043D\u044F\u0439 \u0441\u0430\u043C\u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u0430 \u0448\u0430\u0445\u043C\u0430\u0442.", "wB"],
    training: ["\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430", "\u0420\u0430\u0437\u0431\u0435\u0440\u0438 \u043F\u0430\u0440\u0442\u0438\u044E \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0442\u0435\u0445\u043D\u0438\u043A\u0438 \u043D\u0430 \u0433\u043E\u0442\u043E\u0432\u044B\u0445 \u043F\u043E\u0437\u0438\u0446\u0438\u044F\u0445.", "wR"],
    profile: ["\u041F\u0440\u043E\u0444\u0438\u043B\u044C", "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0438 \u043D\u0430\u0441\u0442\u0440\u043E\u0439 \u0441\u0432\u043E\u0439 \u0432\u0438\u0434 \u043D\u0430 \u0434\u043E\u0441\u043A\u0435.", "wQ"]
  };
  var hubTabs = Array.from(document.querySelectorAll("[data-hub-tab]"));
  var currentHubSection = "arena";
  var walletRequest = 0;
  async function showProfileWallet() {
    var _a7;
    const stamp = ++walletRequest;
    const label = $("profile-wallet");
    const key3 = getRankIdentity();
    label.hidden = false;
    if (!key3 || bundledOffline) {
      label.textContent = "\u041F\u0435\u0447\u0430\u0442\u0438 \u0437\u0430 \u0437\u0430\u0447\u0451\u0442\u043D\u044B\u0435 \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u043E\u0432\u044B\u0435 \u043F\u043E\u0431\u0435\u0434\u044B \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u0440\u0435\u043B\u0438\u043A\u0432\u0438\u0438.";
      return;
    }
    label.textContent = "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043F\u0435\u0447\u0430\u0442\u0438\u2026";
    try {
      const wallet = await roomRequest("/api/relics", { key: key3 });
      if (stamp !== walletRequest) return;
      const next = (_a7 = Object.entries(RELICS).filter(([id]) => !wallet.unlocked.includes(id)).sort(([, first], [, second]) => first.cost - second.cost)[0]) == null ? void 0 : _a7[1];
      label.textContent = "".concat(wallet.balance, " \u043F\u0435\u0447\u0430\u0442\u0435\u0439 \xB7 ").concat(wallet.unlocked.length, "/").concat(Object.keys(RELICS).length, " \u0440\u0435\u043B\u0438\u043A\u0432\u0438\u0439. ") + (next ? "".concat(next.name, " \xB7 ").concat(next.cost <= wallet.balance ? "\u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u044C" : "\u0435\u0449\u0451 ".concat(next.cost - wallet.balance, " \u043F\u0435\u0447\u0430\u0442\u0435\u0439"), ".") : "\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \u0441\u043E\u0431\u0440\u0430\u043D\u0430.");
    } catch {
      if (stamp === walletRequest) label.textContent = "\u0425\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E.";
    }
  }
  function openHubSection(section) {
    currentHubSection = section;
    if (section === "training") renderTrainingProgress();
    if (section === "profile") {
      void showProfileWallet();
      renderWeeklyTactics();
    }
    const [title, description, art] = hubSections[section];
    const hero = $("hub-hero");
    hero.dataset.section = section;
    hero.querySelector("img").src = "/".concat(art, ".png");
    $("hub-title").textContent = title;
    $("hub-description").textContent = description;
    for (const tab of hubTabs) {
      const active = tab.dataset.hubTab === section;
      tab.setAttribute("aria-pressed", String(active));
      $(tab.getAttribute("aria-controls")).hidden = !active;
    }
  }
  function syncHubSection() {
    const section = new URLSearchParams(location.search).get("tab");
    openHubSection(Object.prototype.hasOwnProperty.call(hubSections, section) ? section : "arena");
  }
  for (const tab of hubTabs) tab.addEventListener("click", () => {
    const section = tab.dataset.hubTab;
    const url = new URL(location.href);
    if (section === "arena") url.searchParams.delete("tab");
    else url.searchParams.set("tab", section);
    history.replaceState(null, "", url.href);
    openHubSection(section);
  });
  function renderWeeklyTactics() {
    $("league-progress").textContent = seasonCount(window.localStorage) + " \u043F\u0435\u0447. " + seasonStatus(window.localStorage);
    const done = readWeeklyTactics(window.localStorage);
    replaceContents($("weekly-tactic-list"), ...weeklyTactics.map((task) => {
      const row = document.createElement("li");
      row.dataset.complete = String(done.has(task.id));
      const label = document.createElement("strong");
      label.textContent = "".concat(task.name, " \xB7 ").concat(done.has(task.id) ? "\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u043E" : task.goal);
      const action = document.createElement("a");
      action.className = "text-button";
      action.textContent = "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443";
      action.href = task.power ? "/play?lesson=".concat(task.power) : task.id === "material" ? "/play?weekly=material" : "/timeline?trial=".concat(weeklyArchiveDate());
      row.append(label, " ", action);
      return row;
    }));
  }
  var draftUIStamp;
  function renderDraft(view, draft) {
    const panel = $("arena-draft");
    panel.hidden = !draft || !view.ready;
    if (panel.hidden) return;
    const active = draft.turn === view.side && !stage.pending && stage.connection;
    $("arena-draft-status").textContent = draft.turn === view.side ? "\u0412\u044B\u0431\u0435\u0440\u0438 \u0442\u0435\u0445\u043D\u0438\u043A\u0443 \u0434\u043B\u044F \u043A\u043E\u043D\u044F \u043D\u0430 ".concat(draft[view.side].length ? "g" : "b").concat(view.side === "w" ? 1 : 8) : "".concat(sideName(draft.turn), " \u0432\u044B\u0431\u0438\u0440\u0430\u044E\u0442 \u0442\u0435\u0445\u043D\u0438\u043A\u0443");
    $("arena-draft-picks").textContent = ["w", "b"].map((side) => "".concat(sideName(side), " \xB7 ").concat(draft[side].map((id) => STANDS[id].name).join(", ") || "\u0436\u0434\u0443\u0442 \u0432\u044B\u0431\u043E\u0440\u0430")).join(" / ");
    const stamp = JSON.stringify([view.code, draft, active]);
    if (stamp === draftUIStamp) return;
    draftUIStamp = stamp;
    const picked = /* @__PURE__ */ new Set([...draft.w, ...draft.b]);
    replaceContents($("arena-draft-options"), ...DRAFT_POOL.map((power) => {
      const button = makeButton(STANDS[power].name, "outline");
      button.title = STANDS[power].copy;
      button.dataset.power = power;
      button.disabled = !active || picked.has(power);
      button.addEventListener("click", () => void roomAction("draft", { power }));
      return button;
    }));
  }
  function renderHub() {
    var _a7, _b;
    const busy = stage.pending || !!matchmakingSearch;
    const connectionRequired = ["create", "create-team", "resume", "queue-ranked", "queue-casual", "rating", "fame", "arise-invite"];
    for (const id of [
      "practice-resume",
      "setup",
      "invite-format",
      "practice",
      "practice-archive",
      "expedition",
      "expedition-resume",
      "challenges",
      "experiment-lab",
      "daily-shortcut",
      "daily-tactic",
      "tactic-calendar",
      "technique-lab",
      "technique-codex",
      "profile-train",
      "game-feats",
      "player-progress",
      "bot-stats",
      "board-settings"
    ]) {
      $(id).disabled = busy;
    }
    for (const id of connectionRequired) $(id).disabled = busy || bundledOffline;
    for (const control2 of document.querySelectorAll("[data-arena-preset]")) control2.disabled = busy || bundledOffline;
    $("setup-summary").textContent = configLabel(homeConfig);
    $("invite-format-summary").textContent = inviteFormatLabel(inviteFormat);
    $("join").querySelector("button").disabled = busy || bundledOffline;
    $("resume").hidden = !readSession();
    $("practice-resume").hidden = !resumablePractice;
    $("expedition-resume").hidden = !savedExpedition;
    $("hub-resume").hidden = $("resume").hidden && $("practice-resume").hidden && $("expedition-resume").hidden;
    $("rank-search").hidden = !matchmakingSearch;
    const { date, drill } = dailyTactic();
    const solved = solvedTactics.has(date);
    $("daily-tactic-copy").textContent = "".concat(drill.name, " \xB7 ").concat(solved ? "\u0420\u0435\u0448\u0435\u043D\u043E" : drill.ability.name);
    $("daily-tactic").textContent = solved ? "\u0420\u0435\u0448\u0438\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437" : "\u0420\u0435\u0448\u0438\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443";
    if (fameProfile == null ? void 0 : fameProfile.name) {
      const trophies = (_a7 = fameProfile.trophies) != null ? _a7 : 0;
      const path = fameMilestones(trophies);
      $("hub-fame-copy").textContent = "".concat(fameProfile.name, " \xB7 \u{1F3C6} ").concat(trophies).concat(path.remaining ? " \xB7 \u0434\u043E \u043D\u0430\u0433\u0440\u0430\u0434\u044B ".concat(path.remaining) : "");
      $("hub-avatar").textContent = (_b = FAME_AVATARS[fameProfile.avatar]) != null ? _b : "\u265B";
    }
    if (currentHubSection === "profile") renderWeeklyTactics();
    const growth = standEvolution(fameProfile == null ? void 0 : fameProfile.trophies);
    $("stand-evolution").textContent = growth.act + " \xB7 \u0440\u0430\u043D\u0433 " + growth.rank + (growth.next ? " \xB7 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u0440\u0438 " + growth.next + " \u0442\u0440\u043E\u0444\u0435\u044F\u0445" : " \xB7 \u0432\u044B\u0441\u0448\u0438\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C") + ". \u0412 \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u0435 \u044D\u0432\u043E\u043B\u044E\u0446\u0438\u044F \u043C\u0435\u043D\u044F\u0435\u0442 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435.";
    $("profile-wins").textContent = profile.wins;
    $("profile-techniques").textContent = "".concat(LESSONS.filter((lesson) => lessonDone.has(lesson.power)).length, "/").concat(LESSONS.length);
    $("profile-time-trials").textContent = Object.keys(readRiftProgress({ getItem: (key3) => localStorage.getItem(key3) })).length;
    $("profile-route-record").hidden = !expeditionRecords.best;
    $("profile-route-record").textContent = expeditionRecords.best ? "\u0420\u0435\u043A\u043E\u0440\u0434 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u043E\u0439 \u044D\u043A\u0441\u043F\u0435\u0434\u0438\u0446\u0438\u0438 \xB7 ".concat(expeditionRecords.best, " \u0445\u043E\u0434\u043E\u0432") : "";
    renderShortcuts(busy);
  }
  function render() {
    var _a7, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r;
    const view = stage.ui;
    const teams = view.teams;
    const teamLobby = !!teams && !view.ready;
    const captain = !teams || teams.self === 0;
    const draft = (_a7 = view.rule) == null ? void 0 : _a7.draft;
    const drafting = !!(draft == null ? void 0 : draft.turn) && !view.result;
    const home = stage.mode === "home";
    const online = stage.mode === "room";
    const started = !home && view.ready;
    $("arena-options").dataset.inGame = String(!home);
    $("copy-moves").hidden = !view.log.length;
    if (!started || view.result) table.classList.remove("board-focus");
    const focused = table.classList.contains("board-focus");
    $("board-focus").setAttribute("aria-pressed", String(focused));
    $("board-focus").textContent = focused ? "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u0438" : "\u0424\u043E\u043A\u0443\u0441 \u043D\u0430 \u0434\u043E\u0441\u043A\u0435";
    $("board-focus").hidden = !!view.result;
    table.classList.toggle("started", started);
    table.classList.toggle("waiting-room", online && !view.ready);
    table.classList.toggle("is-lobby", home);
    table.classList.toggle("team-lobby", teamLobby);
    $("lobby").hidden = !home;
    $("playing").hidden = home;
    $("stand").hidden = home || teamLobby;
    board.closest(".board-pane").hidden = home || teamLobby;
    if (home) {
      table.classList.remove("has-result");
      $("history").hidden = true;
      $("phone-controls").hidden = true;
      renderHub();
      renderTrainingProgress();
      return;
    }
    $("practice-review").hidden = stage.mode !== "bot" || practiceFrames.length < 2 || !!view.platinumHidden;
    $("board-actions").hidden = !started;
    $("flip-board").setAttribute("aria-pressed", String(flipped));
    $("undo-bot").hidden = stage.mode !== "bot";
    $("undo-bot").disabled = !botUndo.length;
    const training = stage.mode === "bot";
    $("practice-hint").hidden = !training || !view.canMove || !!view.platinumHidden;
    $("bot-last-move").hidden = !training || !view.log.some((move) => move.side !== practiceSide);
    const coach = $("practice-coach");
    let coachLine = hintText;
    if (!coachLine && training && boardPrefs.coach && view.canMove && localMatch && !view.platinumHidden) {
      const position = localMatch.position;
      const threatened = position.board.flatMap((piece, index) => (piece == null ? void 0 : piece.side) === practiceSide && piece.kind !== "K" && attacked(position.board, index, other(practiceSide), position) ? [squareName(index)] : []);
      if (threatened.length) coachLine = "\u041F\u043E\u0434 \u0443\u0434\u0430\u0440\u043E\u043C: ".concat(threatened.join(", "), ".");
    }
    coach.hidden = !training || !coachLine;
    if (coach.textContent !== coachLine) coach.textContent = coachLine;
    $("lesson-guide").hidden = !lessonState;
    if (lessonState) {
      const { drill, step, steps, complete, feedback, day } = lessonState;
      $("lesson-title").textContent = drill.name;
      $("lesson-guide").dataset.complete = String(complete);
      const objective = (_b = steps[step]) == null ? void 0 : _b.goal;
      const prefix = steps.length > 1 ? "".concat(step + 1, "/").concat(steps.length, " \xB7 ") : "";
      $("lesson-goal").textContent = complete ? ["\u0420\u0435\u0448\u0435\u043D\u043E!", drill.solution].filter(Boolean).join(" ") : prefix + objective;
      $("lesson-feedback").textContent = feedback;
      $("lesson-feedback").hidden = !feedback;
      $("lesson-hint").hidden = complete;
      $("lesson-next").hidden = !complete;
      $("lesson-replay").hidden = !complete || !lessonEffect;
      $("lesson-next").textContent = day || lessonState.weekly ? "\u041A \u0437\u0430\u0434\u0430\u0447\u0430\u043C" : "\u0414\u0430\u043B\u044C\u0448\u0435";
    }
    $("room-setup").hidden = !online || view.ready || !view.isHost || !!view.ranking;
    $("room-setup").disabled = stage.pending || !stage.connection;
    $("share").hidden = !online || view.ready || !!teams;
    $("share-room").hidden = $("share").hidden || clientPlatform !== "android" && typeof navigator.share !== "function";
    $("resign").hidden = !online || !view.ready || !!view.result || !captain;
    $("resign").disabled = stage.pending || !stage.connection;
    $("rematch").hidden = !started || !view.result || !!expedition || !captain;
    $("rematch").disabled = stage.pending || !stage.connection || !!view.rematchRequested;
    $("rematch").textContent = view.rematchRequested ? "\u0416\u0434\u0451\u043C \u0441\u043E\u0433\u043B\u0430\u0441\u0438\u044F" : view.series ? view.opponentRequestsRematch ? "\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435" : view.series.winner ? "\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0438\u0442\u044C \u043D\u043E\u0432\u0443\u044E \u0441\u0435\u0440\u0438\u044E" : "\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0438\u0442\u044C \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0443\u044E \u043F\u0430\u0440\u0442\u0438\u044E" : view.opponentRequestsRematch ? "\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u0440\u0435\u0432\u0430\u043D\u0448" : "\u0420\u0435\u0432\u0430\u043D\u0448";
    $("rematch-details").hidden = !online || !view.result || !view.rematchConfig || !!view.series;
    $("rematch-details").textContent = view.rematchConfig ? "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u043F\u0430\u0440\u0442\u0438\u044F \xB7 ".concat(configLabel(view.rematchConfig)) : "";
    $("room-code").textContent = online ? view.code : "";
    $("match-title").textContent = teams ? "\u041A\u043E\u043C\u0430\u043D\u0434\u043D\u044B\u0439 \u043C\u0430\u0442\u0447 ".concat(teams.players.w.length, " \xD7 ").concat(teams.players.b.length) : online ? view.ranking ? "\u041F\u0430\u0440\u0442\u0438\u044F \u043D\u0430 \u0440\u0435\u0439\u0442\u0438\u043D\u0433" : view.matched ? "\u041F\u0430\u0440\u0442\u0438\u044F \u0431\u0435\u0437 \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u0430" : view.ready ? "\u041C\u0430\u0442\u0447 \u0441 \u0434\u0440\u0443\u0433\u043E\u043C" : "\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0430" : (lessonState == null ? void 0 : lessonState.day) ? "\u0422\u0430\u043A\u0442\u0438\u043A\u0430 \u0434\u043D\u044F" : lessonState ? "\u0422\u0440\u0435\u043D\u0430\u0436\u0451\u0440 \u0442\u0435\u0445\u043D\u0438\u043A" : "\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430";
    $("match-description").textContent = online ? teams ? "\u0422\u044B \u0437\u0430 ".concat(view.side === "w" ? "\u0431\u0435\u043B\u044B\u0445" : "\u0447\u0451\u0440\u043D\u044B\u0445", " \xB7 \u043C\u0435\u0441\u0442\u043E ").concat(teams.self + 1).concat(captain ? " \xB7 \u043A\u0430\u043F\u0438\u0442\u0430\u043D" : "", ".") : view.ready ? "\u0422\u044B \u0438\u0433\u0440\u0430\u0435\u0448\u044C \u0437\u0430 ".concat(view.side === "w" ? "\u0431\u0435\u043B\u044B\u0445" : "\u0447\u0451\u0440\u043D\u044B\u0445", ".") : "\u041E\u0442\u043F\u0440\u0430\u0432\u044C \u0434\u0440\u0443\u0433\u0443 \u0441\u0441\u044B\u043B\u043A\u0443 \u0438\u043B\u0438 \u043A\u043E\u0434 \u043A\u043E\u043C\u043D\u0430\u0442\u044B." : lessonState ? lessonState.drill.ability.name : "\u0423\u0440\u043E\u0432\u0435\u043D\u044C \xAB".concat(BOT_LEVELS[botConfig.level].name, "\xBB \xB7 \u0442\u044B \u0437\u0430 ").concat(view.side === "w" ? "\u0431\u0435\u043B\u044B\u0445" : "\u0447\u0451\u0440\u043D\u044B\u0445", ".");
    if (expedition) {
      $("match-title").textContent = "\u042D\u043A\u0441\u043F\u0435\u0434\u0438\u0446\u0438\u044F";
      $("match-description").textContent = expedition.date ? "\u041C\u0430\u0440\u0448\u0440\u0443\u0442 \u0434\u043D\u044F" : "\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0439 \u043C\u0430\u0440\u0448\u0440\u0443\u0442";
    }
    if (activeExperiment) $("match-title").textContent = "\u2116".concat(activeExperiment.id, " \xB7 ").concat(activeExperiment.name);
    if (training && (practiceJournal == null ? void 0 : practiceJournal.analysis)) $("match-title").textContent = "\u0422\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0430 \u0438\u0437 \u043F\u043E\u0432\u0442\u043E\u0440\u0430";
    const yourTurn = started && view.canMove;
    const alliedTurn = started && view.turn === view.side && !view.result;
    const enemyTurn = started && view.turn !== view.side && !view.result;
    const withScore = (status2, side) => {
      const score = view.checks ? "\u0428\u0430\u0445\u0438 ".concat(view.checks[side], "/3") : view.bastions ? "\u0411\u0430\u0441\u0442\u0438\u043E\u043D\u044B ".concat(view.bastions.filter((square2) => view.board[square2].side === side).length, "/2") : "";
      return [status2, score].filter(Boolean).join(" \xB7 ");
    };
    const opponentSide = other(view.side);
    renderPlayer(
      "you",
      view.side,
      "".concat(teams ? "\u0422\u0432\u043E\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u0430" : "\u0422\u044B", " \xB7 ").concat(sideName(view.side)),
      withScore(yourTurn ? "\u0425\u043E\u0434\u0438\u0448\u044C" : teams && alliedTurn ? teamPlayerName(teams, view.side, teams.next[view.side]) : "", view.side),
      alliedTurn
    );
    const opponent = teams ? "\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0438 \xB7 ".concat(sideName(opponentSide)) : stage.mode === "bot" || expedition ? "\u0411\u043E\u0442 \xB7 ".concat(sideName(opponentSide)) : started ? "\u0414\u0440\u0443\u0433 \xB7 ".concat(sideName(opponentSide)) : "\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A";
    renderPlayer("opponent", opponentSide, opponent, withScore(enemyTurn ? "\u0425\u043E\u0434\u0438\u0442" : online && !view.ready ? "\u0416\u0434\u0451\u043C \u0434\u0440\u0443\u0433\u0430" : "", opponentSide), enemyTurn);
    const rivalName = (_e = (_c = view.ranking) == null ? void 0 : _c.opponent) != null ? _e : (_d = view.rival) == null ? void 0 : _d.name;
    if (rivalName) $("opponent").querySelector(".player-name").textContent = rivalName;
    if (!teams && (fameProfile == null ? void 0 : fameProfile.name)) $("you").querySelector(".player-name").textContent = "".concat(fameProfile.name, " \xB7 ").concat(sideName(view.side));
    const wardrobe = readFameWardrobe((_g = (_f = view.ranking) == null ? void 0 : _f.wardrobe) != null ? _g : fameProfile == null ? void 0 : fameProfile.wardrobe, (_i = (_h = view.ranking) == null ? void 0 : _h.effect) != null ? _i : fameProfile == null ? void 0 : fameProfile.effect);
    applyFameWardrobe(table, wardrobe);
    $("opponent").dataset.fameBadge = (_m = (_l = (_j = view.ranking) == null ? void 0 : _j.opponentBadge) != null ? _l : (_k = view.rival) == null ? void 0 : _k.badge) != null ? _m : "none";
    renderTeamRoom(view);
    renderDraft(view, drafting ? draft : null);
    renderInviteFormat(view, online);
    let status = "";
    if (!stage.connection) status = roomIssue ? accessMessage(roomIssue) : messages.network;
    else if (stage.pending && online) status = "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u0443\u0435\u043C \u043F\u0430\u0440\u0442\u0438\u044E\u2026";
    else if (view.result && !expedition) status = "".concat(view.result.winner ? view.result.winner === view.side ? "\u041F\u043E\u0431\u0435\u0434\u0430" : "\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435" : "\u041D\u0438\u0447\u044C\u044F", " \xB7 ").concat(outcomes[view.result.reason]);
    else if (view.result) status = outcomes[view.result.reason];
    else if (teams && started && !yourTurn) {
      const name = teamPlayerName(teams, view.turn, teams.next[view.turn]);
      status = "".concat(view.extra ? "\u0411\u043E\u043D\u0443\u0441\u043D\u044B\u0439 \u0445\u043E\u0434" : alliedTurn ? "\u0425\u043E\u0434 \u0441\u043E\u044E\u0437\u043D\u0438\u043A\u0430" : "\u0425\u043E\u0434 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u043E\u0432", " \xB7 ").concat(name);
      if (view.check !== null) status += alliedTurn ? " \xB7 \u0428\u0430\u0445 \u0432\u0430\u0448\u0435\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u0435" : " \xB7 \u0428\u0430\u0445 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430\u043C";
    } else if (drafting && view.ready) status = draft.turn === view.side ? "\u0422\u0432\u043E\u0439 \u0432\u044B\u0431\u043E\u0440 \u0442\u0435\u0445\u043D\u0438\u043A\u0438" : "\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u0442\u0435\u0445\u043D\u0438\u043A\u0443";
    else if (view.extra?.stand === "madeInHeaven") status = yourTurn ? "MADE IN HEAVEN · второй ход той же фигурой" : "MADE IN HEAVEN · соперник ускоряет время";
    else if (view.extra) status = view.extra.stand ? yourTurn ? "\u0422\u0432\u043E\u0439 \u0431\u043E\u043D\u0443\u0441\u043D\u044B\u0439 \u0445\u043E\u0434" : "\u0411\u043E\u043D\u0443\u0441\u043D\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430" : yourTurn ? "\u0412\u0442\u043E\u0440\u043E\u0439 \u0445\u043E\u0434 \xB7 \u0432\u044B\u0431\u0435\u0440\u0438 \u0434\u0440\u0443\u0433\u0443\u044E \u0444\u0438\u0433\u0443\u0440\u0443" : "\u0412\u0442\u043E\u0440\u043E\u0439 \u0445\u043E\u0434 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430";
    else if (view.erased) status = yourTurn ? "\u0412\u044B\u0440\u0435\u0437\u0430\u043D\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442 \xB7 \u0441\u0434\u0435\u043B\u0430\u0439 \u043E\u0431\u044B\u0447\u043D\u044B\u0439 \u0445\u043E\u0434 \u0431\u0435\u0437 \u0432\u0437\u044F\u0442\u0438\u044F" : "KING CRIMSON \xB7 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0443 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0445\u043E\u0434 \u0431\u0435\u0437 \u0432\u0437\u044F\u0442\u0438\u044F";
    else if (online && !view.ready) status = "\u0416\u0434\u0451\u043C \u0434\u0440\u0443\u0433\u0430";
    else if (started && view.check !== null) status = yourTurn ? "\u0428\u0430\u0445! \u0417\u0430\u0449\u0438\u0442\u0438 \u043A\u043E\u0440\u043E\u043B\u044F." : "\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A \u043F\u043E\u0434 \u0448\u0430\u0445\u043E\u043C";
    else if (started && !lessonState) status = yourTurn ? "\u0422\u0432\u043E\u0439 \u0445\u043E\u0434" : "\u0425\u043E\u0434 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430";
    const worldState = $("world-state");
    $("crimson-state").hidden = !view.erased || !!view.result;
    worldState.hidden = ((_n = view.extra) == null ? void 0 : _n.stand) !== "world" || !!view.result;
    if (!worldState.hidden) {
      $("world-step").textContent = yourTurn ? "\u0412\u0442\u043E\u0440\u043E\u0439 \u0445\u043E\u0434 \u0442\u043E\u0439 \u0436\u0435 \u0444\u0438\u0433\u0443\u0440\u043E\u0439 \xB7 ".concat(squareName(view.extra.from)) : view.turn === view.side ? "\u0421\u043E\u044E\u0437\u043D\u0438\u043A \u0434\u0435\u043B\u0430\u0435\u0442 \u0432\u0442\u043E\u0440\u043E\u0439 \u0445\u043E\u0434" : "\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A \u0434\u0435\u043B\u0430\u0435\u0442 \u0432\u0442\u043E\u0440\u043E\u0439 \u0445\u043E\u0434";
    }
    $("game-state").dataset.alert = !stage.connection || started && view.check !== null;
    $("game-state").dataset.yourTurn = String(yourTurn && stage.connection && !stage.pending);
    const delivery = $("move-delivery");
    delivery.hidden = !online || !moveDelivery && stage.connection;
    delivery.dataset.state = stage.connection ? (_o = moveDelivery == null ? void 0 : moveDelivery.status) != null ? _o : "" : "missing";
    const label = !stage.connection ? "\u0421\u0432\u044F\u0437\u044C \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u0430 \xB7 \u043F\u0435\u0440\u0435\u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0430\u0435\u043C\u0441\u044F" : (_p = {
      sending: "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C \u0445\u043E\u0434\u2026",
      waiting: "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u043E \xB7 \u0441\u0432\u0435\u0440\u044F\u0435\u043C \u0434\u043E\u0441\u043A\u0443",
      confirmed: "\u0425\u043E\u0434 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C",
      missing: "\u0425\u043E\u0434 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C"
    }[moveDelivery == null ? void 0 : moveDelivery.status]) != null ? _p : "";
    if (delivery.textContent !== label) delivery.textContent = label;
    if ($("game-state").textContent !== status) $("game-state").textContent = status;
    const selection = $("board-selection");
    const selectedPiece = view.board[stage.selected];
    selection.hidden = !selectedPiece;
    if (selectedPiece) selection.textContent = [
      squareName(stage.selected),
      pieceNames[selectedPiece.kind],
      (_r = (_q = STANDS[selectedPiece.stand]) == null ? void 0 : _q.name) != null ? _r : abilityUnavailable(view, stage.selected, selectedPiece)
    ].filter(Boolean).join(" \xB7 ");
    const recent = $("board-last-event");
    const entry = view.log[0];
    const battleEvent = $("battle-event");
    const kiraEvent=entry?.kiraEvents?.[entry.kiraEvents.length-1];
    const technique = entry && STANDS[entry.diamondEvent||entry.diamondRage ? "diamond" : entry.moonEvent&&entry.moonEvent!=="skip" ? "cMoon" : entry.crimsonEvent ? "crimson" : entry.platinumEvent ? "platinum" : kiraEvent ? (["rewind","fate","fateEscaped"].includes(kiraEvent.kind)?"bitesTheDust":"killerQueen") : entry.heavenEvent ? "madeInHeaven" : entry.gerEvent ? "goldRequiem" : entry.power || entry.awaken];
    battleEvent.hidden = !technique || !!view.result;
    if (technique) {
      battleEvent.dataset.kind = entry.diamondEvent || entry.diamondRage || entry.moonEvent || entry.crimsonEvent || entry.platinumEvent || entry.power || entry.gerEvent || entry.heavenEvent || kiraEvent ? "cast" : "awaken";
      battleEvent.style.setProperty("--event-color", technique.color);
      $("battle-event-type").textContent = entry.diamondEvent||entry.diamondRage ? abilityResult(entry) : entry.moonEvent&&entry.moonEvent!=="skip" ? abilityResult(entry) : entry.crimsonEvent ? ({immune:"ВРЕМЯ ВЫРЕЗАНО · УРОН ОТМЕНЁН",forced:"ВРЕМЯ ВЫРЕЗАНО · НАМЕРЕНИЕ ИСПОЛНЕНО",result:"В МИРЕ ОСТАЁТСЯ ТОЛЬКО РЕЗУЛЬТАТ"}[entry.crimsonEvent]) : entry.platinumEvent ? abilityResult(entry) : kiraEvent ? kiraEventText(kiraEvent) : entry.heavenEvent ? ({reset:"ПЕРЕЗАПУСК ВСЕЛЕННОЙ",dust:"СИНГУЛЯРНОСТЬ",dustBonus:"СИНГУЛЯРНОСТЬ · ВТОРОЙ ХОД",bonus:"УСКОРЕНИЕ ВРЕМЕНИ"}[entry.heavenEvent]) : entry.gerEvent ? ({zero:"ВОЗВРАЩЕНИЕ К НУЛЮ",will:"ОТРИЦАНИЕ ВОЛИ",loop:"ПЕТЛЯ РЕКВИЕМА"}[entry.gerEvent]) : entry.power ? "Техника применена" : "Пробуждение";
      $("battle-event-name").textContent = entry.platinumEvent ? "STAR PLATINUM: THE WORLD" : technique.name;
      const animeCalls={tuskAct4:"タスク ACT4 · CHUMIMI~IN!",world:"ザ・ワールド · ZA WARUDO",platinum:"スタープラチナ · ORA ORA",crimson:"キング・クリムゾン",diamond:"クレイジー・ダイヤモンド",gold:"ゴールド・エクスペリエンス · MUDA MUDA",hand:"ザ・ハンド",d4c:"D4C",zipper:"スティッキィ・フィンガーズ",echoes:"エコーズ ACT 3",hierophant:"ハイエロファントグリーン",rasengan:"螺旋丸 · Расэнган!",chidori:"千鳥",infinity:"無限",cMoon:"シー・ムーン · СМЕНА ВЕКТОРА ГРАВИТАЦИИ!"};
      $("battle-event-square").textContent = [sideName(entry.crimsonOwner || kiraEvent?.owner || entry.heavenOwner || entry.gerOwner || entry.side), Number.isInteger(entry.to) ? squareName(entry.to) : "", (entry.heavenEvent ? "メイド・イン・ヘブン · MADE IN HEAVEN!" : entry.gerEvent ? "ゴゴゴ · Kore ga... Requiem... da." : animeCalls[entry.power || entry.awaken]) || [technique.japanese, technique.phrase].filter(Boolean).join(" · ")].filter(Boolean).join(" · ");
    }
    const powerResult = abilityResult(entry);
    const last = powerResult ? "".concat(sideName(entry.side), " \xB7 ").concat(powerResult) : moveSummary(entry);
    recent.hidden = !last || !!view.result;
    if (last) recent.textContent = "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \xB7 ".concat(last).concat(lastExpiry ? " \xB7 ".concat(lastExpiry) : "");
    const strip = $("board-status-strip");
    const labels = boardStatuses(view).filter((status2) => status2.squares.length).map((status2) => "".concat(status2.name, ": ").concat(status2.squares.map(squareName).join(", ")));
    if(view.ger) for(const side of ["w","b"]) if(view.board.some(p=>p?.side===side&&p.stand==="goldRequiem")) {const b=view.ger[side];labels.push(`${sideName(side)} GER · RTZ ${b.zero}/3 · Петля ${b.loop}/1 · Воля ${b.will}/1`);}
    if(view.heaven) for(const side of ["w","b"]) if(view.board.some(p=>p?.side===side&&p.stand==="madeInHeaven")) {const n=view.heaven[side];const prime=[2,3,5,7,11][Math.min(n,4)];labels.push(`${sideName(side)} MADE IN HEAVEN · ${n<5?"Отсчёт "+prime:n<11?"Ускорение":"Сингулярность"} · Ход ${n+1} · Сброс ${view.heaven.reset?0:1}/1`);}
    if(view.kira) for(const side of ["w","b"]) {const b=view.kira[side];if(view.board.some(p=>p?.side===side&&["killerQueen","bitesTheDust"].includes(p.stand))||b.tank!=null)labels.push(`${sideName(side)} KILLER QUEEN · BTD ${b.rewinds}/2 · SHA ${b.sheerUsed?0:1}/1${b.tank!=null?" · SHA "+squareName(b.tank):""}${b.mine!=null?" · Скрытая клетка "+squareName(b.mine):""}`);}
    if(view.platinum) for(const side of ["w","b"]) if(view.board.some(p=>p?.side===side&&p.stand==="platinum")) {const b=view.platinum[side];labels.push(`${sideName(side)} STAR PLATINUM · TIME STOP ${b.stops}/4 · ORA ${b.guard}/1`);}
    if(view.diamond)for(const side of ["w","b"])if(view.board.some(p=>p?.side===side&&p.stand==="diamond")){const b=view.diamond[side];labels.push(`${sideName(side)} CRAZY DIAMOND · DORARARARA ${b.restores}/3 · ANGELO ${b.stone}/1 · Ярость ${({ready:"готова",pending:"ожидает",active:"второй ход",cooldown:"остывает",spent:"израсходована"})[b.rage]}`);}
    if(view.extra?.diamondRage)labels.unshift("ЧТО ТЫ СКАЗАЛ ПРО МОЮ ПРИЧЁСКУ?! · Сделай второй обычный ход.");
    if(view.moon)for(const side of ["w","b"])if(view.board.some(p=>p?.side===side&&p.stand==="cMoon")){const b=view.moon[side];labels.push(`${sideName(side)} C-MOON · Наклон ${b.tilts}/3 · Выворачивание ${b.invert}/1`);}
    if(view.extra?.stand==="cMoon")labels.unshift("C-MOON · Выбери вектор гравитации или заверши ход.");
    if(view.spin)for(const side of ["w","b"])if(view.board.some(p=>p?.side===side&&p.stand==="tuskAct4")||view.spin.vortices.some(v=>v.owner===side)){const b=view.spin[side];labels.push(`${sideName(side)} TUSK ACT 4 · ${b.charges}/2 · ${b.age<2?"Вращение готово":"Нужен ход конём"}`);}
    if(view.extra?.stand==="tuskAct4")labels.unshift("УРОК №5 · Выбери цель вращения, включив способность.");
    if(view.crimson) for(const side of ["w","b"]) if(view.board.some(p=>p?.side===side&&p.stand==="crimson")) labels.push(`${sideName(side)} KING CRIMSON · ${view.crimson[side]}/3`);
    if(view.epitaph) labels.push(`EPITAPH · Предвидение ${squareName(view.epitaph.from)} → ${squareName(view.epitaph.to)}`);
    if(view.ownIntent) labels.push(`Твоё намерение ${squareName(view.ownIntent.from)} → ${squareName(view.ownIntent.to)}`);
    if(view.crimsonHidden) labels.unshift("Время было вырезано! Ожидается результат.");
    if(view.crimsonCasting) labels.unshift("KING CRIMSON! Выбери обычный ответный ход.");
    if(view.platinumHidden) labels.unshift(view.platinumWaiting?"STAR PLATINUM: THE WORLD! Время остановилось…":"Токи ва угокидасу. Сделай ход по старой позиции вслепую.");
    if(view.platinumCasting&&view.extra?.stand==="platinum")labels.unshift("Время остановлено · выбери второй обычный ход");
    if(view.gerDenied!=null) labels.push("Отрицание воли: выбери другую фигуру");
    strip.hidden = !labels.length || !!view.result;
    let moonControls=document.getElementById("moon-controls");
    if(!moonControls){moonControls=document.createElement("div");moonControls.id="moon-controls";moonControls.className="moon-controls";strip.after(moonControls);}
    moonControls.replaceChildren();moonControls.hidden=view.extra?.stand!=="cMoon"||!view.canMove||!!view.result;
    if(!moonControls.hidden){
      const names={left:"← К A",right:"К H →",up:"↑ К 8",down:"↓ К 1",invert:"Вывернуть",skip:"Без эффекта"};
      const from=view.extra.from;
      for(const choice of view.powerTargets[from]??[]){if(!choice.moonChoice)continue;const button=makeButton(names[choice.moonChoice],choice.moonChoice==="skip"?"outline":"primary");button.disabled=stage.pending||!stage.connection;button.addEventListener("click",()=>submitMove({from,to:choice.to,activate:true}));moonControls.append(button);}
    }
    let stoneControls=document.getElementById("diamond-stone-controls");
    if(!stoneControls){stoneControls=document.createElement("div");stoneControls.id="diamond-stone-controls";stoneControls.className="moon-controls";moonControls.after(stoneControls);}
    stoneControls.replaceChildren();const stoneChoices=(view.diamondStoneTargets??[]).filter(m=>m.from===stage.selected);stoneControls.hidden=!view.canMove||!stoneChoices.length||!!view.result;
    if(!stoneControls.hidden)for(const m of stoneChoices){const b=makeButton("YO, ANGELO! · "+squareName(m.to),"outline");b.disabled=stage.pending||!stage.connection;b.addEventListener("click",()=>submitMove({...m,activate:true,diamondStone:true}));stoneControls.append(b);}
    let tauntBox=document.getElementById("diamond-taunt");
    if(!tauntBox){tauntBox=document.createElement("label");tauntBox.id="diamond-taunt";tauntBox.className="diamond-taunt";const check=document.createElement("input");check.type="checkbox";check.id="diamond-taunt-check";tauntBox.append(check,document.createTextNode(" Реплика: «Странная причёска!» (вызвать ярость соперника)"));moonControls.after(tauntBox);}
    const foe=view.side==="w"?"b":"w";tauntBox.hidden=!(view.canMove&&!view.extra&&!view.result&&!view.platinumHidden&&!view.crimsonCasting&&["bot","room"].includes(stage.mode)&&view.diamond?.[foe]?.rage==="ready"&&view.board.some(p=>p?.side===foe&&p.stand==="diamond"));
    if(tauntBox.dataset.rev!==String(view.rev)||tauntBox.hidden){tauntBox.querySelector("input").checked=false;tauntBox.dataset.rev=String(view.rev);}
    strip.textContent = labels.length ? "".concat(labels.join(" \xB7 ")) : "";
    renderAbilityPreview();
    $("sync").hidden = !online || !!view.result || view.canMove && stage.connection && !stage.pending;
    $("sync").disabled = !!roomIssue;
    renderMatchRating(online ? view.ranking : null);
    renderExpedition();
    renderResult(view);
    renderBoard();
    renderGuide();
    $("phone-controls").hidden = !started || !boardPrefs.phoneBar;
    $("phone-controls").dataset.leftHand = String(boardPrefs.leftHand);
    $("phone-controls").dataset.yourTurn = String(yourTurn && stage.connection && !stage.pending);
    $("phone-controls").dataset.alert = String(!stage.connection || yourTurn && view.check !== null);
    const phoneTurn = $("phone-turn");
    if (phoneTurn.textContent !== status) phoneTurn.textContent = status;
    phoneTurn.hidden = !status;
    const quickAction = phoneAction();
    $("phone-action").hidden = !quickAction;
    if (quickAction) {
      $("phone-action").textContent = quickAction.label;
      $("phone-action").setAttribute("aria-pressed", String(stage.armed && quickAction.node.id === "board-power"));
    }
    renderRecruits();
    renderRule();
    renderStand();
    renderHistory();
  }
  function showDialog(title, children) {
    $("modal-title").textContent = title;
    replaceContents($("modal-body"), ...children);
    if (!modal.hasAttribute("open")) {
      if (typeof modal.showModal === "function") modal.showModal();
      else {
        $("dialog-overlay").hidden = false;
        modal.classList.add("dialog-fallback");
        modal.setAttribute("open", "");
        $("close").focus();
      }
    }
  }
  function closeDialog() {
    if (typeof modal.close === "function") modal.close();
    else {
      modal.removeAttribute("open");
      $("dialog-overlay").hidden = true;
    }
  }
  $("close").addEventListener("click", closeDialog);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("dialog-fallback")) closeDialog();
  });
  function info(title, description, color) {
    const block = document.createElement("section");
    const heading = document.createElement("h3");
    const text = document.createElement("p");
    heading.textContent = title;
    text.textContent = description;
    if (color) heading.style.setProperty("--gem", color);
    block.append(heading, text);
    return block;
  }
  function setupField(form, id, caption, items, selected) {
    const section = document.createElement("div");
    const label = document.createElement("label");
    const control2 = document.createElement("select");
    const detail = document.createElement("p");
    label.htmlFor = id;
    label.textContent = caption;
    control2.id = id;
    detail.id = "".concat(id, "-detail");
    control2.setAttribute("aria-describedby", detail.id);
    for (const [value2, item] of Object.entries(items)) {
      const option = document.createElement("option");
      option.value = value2;
      option.textContent = item.name;
      control2.append(option);
    }
    control2.value = selected;
    const describe = () => {
      var _a7;
      detail.textContent = ((_a7 = items[control2.value]) == null ? void 0 : _a7.copy) || "";
      detail.hidden = !detail.textContent;
    };
    control2.addEventListener("change", describe);
    describe();
    section.append(label, control2, detail);
    form.append(section);
    return control2;
  }
  function showRoomFormat(initial, save) {
    const form = document.createElement("form");
    form.className = "setup-form";
    const presets = {
      none: { name: "\u0411\u0435\u0437 \u0442\u0430\u0439\u043C\u0435\u0440\u0430", minutes: 0, increment: 0 },
      blitz: { name: "\u0411\u043B\u0438\u0446 \xB7 3 \u043C\u0438\u043D + 2 \u0441\u0435\u043A", minutes: 3, increment: 2 },
      quick: { name: "\u0411\u044B\u0441\u0442\u0440\u0430\u044F \xB7 5 \u043C\u0438\u043D + 3 \u0441\u0435\u043A", minutes: 5, increment: 3 },
      rapid: { name: "\u0420\u0430\u043F\u0438\u0434 \xB7 10 \u043C\u0438\u043D + 5 \u0441\u0435\u043A", minutes: 10, increment: 5 }
    };
    const chosen = Object.keys(presets).find((key3) => presets[key3].minutes === initial.minutes && presets[key3].increment === initial.increment);
    const preset = setupField(form, "clock-preset", "\u041A\u043E\u043D\u0442\u0440\u043E\u043B\u044C \u0432\u0440\u0435\u043C\u0435\u043D\u0438", { ...presets, custom: { name: "\u0421\u0432\u043E\u0439 \u0442\u0430\u0439\u043C\u0435\u0440" } }, chosen != null ? chosen : "custom");
    const custom = document.createElement("div");
    custom.className = "lab-filters";
    function numberField(id, caption, value2, min) {
      const row = document.createElement("label");
      row.textContent = caption;
      const input = document.createElement("input");
      input.id = id;
      input.type = "number";
      input.inputMode = "numeric";
      input.min = String(min);
      input.max = "60";
      input.value = String(value2);
      input.required = true;
      row.append(input);
      custom.append(row);
      return input;
    }
    const minutes = numberField("clock-minutes", "\u041C\u0438\u043D\u0443\u0442 \u043D\u0430 \u0438\u0433\u0440\u043E\u043A\u0430", initial.minutes || 5, 1);
    const increment = numberField("clock-increment", "\u0421\u0435\u043A\u0443\u043D\u0434 \u043F\u043E\u0441\u043B\u0435 \u043E\u0447\u0435\u0440\u0435\u0434\u0438", initial.increment, 0);
    function showFields() {
      custom.hidden = preset.value !== "custom";
      minutes.disabled = increment.disabled = custom.hidden;
    }
    preset.addEventListener("change", showFields);
    showFields();
    form.append(custom);
    const series = setupField(form, "series-wins", "\u0424\u043E\u0440\u043C\u0430\u0442 \u043C\u0430\u0442\u0447\u0430", {
      1: { name: "\u041E\u0434\u043D\u0430 \u043F\u0430\u0440\u0442\u0438\u044F" },
      2: { name: "\u0414\u043E \u0434\u0432\u0443\u0445 \u043F\u043E\u0431\u0435\u0434" },
      3: { name: "\u0414\u043E \u0442\u0440\u0451\u0445 \u043F\u043E\u0431\u0435\u0434" }
    }, String(initial.wins));
    const done = makeButton("\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0444\u043E\u0440\u043C\u0430\u0442", "primary wide");
    done.type = "submit";
    form.append(info("\u041A\u0430\u043A \u0438\u0434\u0451\u0442 \u0432\u0440\u0435\u043C\u044F", "\u0427\u0430\u0441\u044B \u0441\u0442\u0430\u0440\u0442\u0443\u044E\u0442, \u043A\u043E\u0433\u0434\u0430 \u0434\u0440\u0443\u0433 \u0437\u0430\u0445\u043E\u0434\u0438\u0442 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0443. \u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0430\u0447\u0438\u0441\u043B\u044F\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u043E\u0447\u0435\u0440\u0435\u0434\u0438. \u041D\u0438\u0447\u044C\u044F \u043D\u0435 \u0434\u0430\u0451\u0442 \u043F\u043E\u0431\u0435\u0434\u0443 \u0432 \u0441\u0435\u0440\u0438\u0438."), done);
    form.addEventListener("submit", (event) => {
      var _a7;
      event.preventDefault();
      const clock = (_a7 = presets[preset.value]) != null ? _a7 : { minutes: Number(minutes.value), increment: Number(increment.value) };
      const format = normalizeRoomFormat({ ...clock, wins: Number(series.value) });
      if (!format) return;
      closeDialog();
      save(format);
    });
    showDialog("\u0422\u0430\u0439\u043C\u0435\u0440 \u0438 \u0441\u0435\u0440\u0438\u044F", [form]);
  }
  function showSetup(initial = DEFAULT_CONFIG, save, buttonLabel) {
    var _a7, _b, _c;
    initial = (_a7 = normalizeConfig(initial)) != null ? _a7 : DEFAULT_CONFIG;
    const form = document.createElement("form");
    form.className = "setup-form";
    const mode = setupField(form, "setup-mode", "\u0420\u0435\u0436\u0438\u043C \u0438\u0433\u0440\u044B", modeOptions, initial.mode);
    const arena = setupField(form, "setup-arena", "\u0410\u0440\u0435\u043D\u0430", arenaOptions, initial.arena);
    const selectableSources = Object.fromEntries(Object.entries(POWER_SETS).filter(([id]) => id !== "monarch" || initial.source === id));
    const source = setupField(form, "setup-source", "\u041D\u0430\u0431\u043E\u0440 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0435\u0439", selectableSources, initial.source);
    const rule = setupField(form, "setup-rule", "\u041F\u0440\u0430\u0432\u0438\u043B\u043E \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u044F", ruleOptions, initial.rule);
    const evolution = setupField(form, "setup-evolution", "\u042D\u0432\u043E\u043B\u044E\u0446\u0438\u044F \u043D\u043E\u0432\u044B\u0445 \u0442\u0435\u0445\u043D\u0438\u043A \xB7 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u0430\u044F \u0434\u043B\u044F \u0441\u0442\u043E\u0440\u043E\u043D", {
      "1": { name: "ACT 1 \xB7 \u0431\u0430\u0437\u043E\u0432\u044B\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u0430" },
      "2": { name: "ACT 2 \xB7 \u043D\u043E\u0432\u044B\u0435 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F" },
      "3": { name: "ACT 3 \xB7 \u0434\u0430\u043B\u044C\u043D\u0438\u0435 \u0446\u0435\u043B\u0438" },
      "4": { name: "REQUIEM \xB7 \u043E\u0441\u043E\u0431\u044B\u0435 \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u0430" }
    }, String((_b = initial.evolution) != null ? _b : 1));
    const evolutionCopy = document.createElement("p");
    evolutionCopy.textContent = "\u0423\u0441\u0438\u043B\u0438\u0432\u0430\u0435\u0442 RASENGAN, CHIDORI, INFINITY, FLAME ALCHEMY \u0438 C-MOON. \u0423\u0440\u043E\u0432\u0435\u043D\u044C \u043E\u0431\u0449\u0438\u0439 \u0434\u043B\u044F \u043E\u0431\u0435\u0438\u0445 \u0441\u0442\u043E\u0440\u043E\u043D. \u0412 \u0440\u0435\u0439\u0442\u0438\u043D\u0433\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 ACT 1.";
    form.append(evolutionCopy);
    const experiment = makeButton("\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0439 \u044D\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442", "outline experiment");
    experiment.addEventListener("click", () => {
      for (const [control2, choice] of [[mode, "random"], [arena, "random"], [source, "mixed"], [rule, "random"]]) {
        control2.value = choice;
        control2.dispatchEvent(new Event("change"));
      }
    });
    form.prepend(experiment);
    const deckBox = document.createElement("div");
    const toggle = document.createElement("label");
    const manual = document.createElement("input");
    const toggleText = document.createElement("span");
    const choices2 = document.createElement("fieldset");
    const count = document.createElement("legend");
    const selected = new Set((_c = initial.deck) != null ? _c : []);
    manual.type = "checkbox";
    manual.checked = !!initial.deck;
    toggle.className = "deck-toggle";
    toggleText.textContent = "\u0421\u043E\u0431\u0440\u0430\u0442\u044C \u0441\u0432\u043E\u044E \u043A\u043E\u043B\u043E\u0434\u0443";
    toggle.append(manual, toggleText);
    choices2.className = "deck-fieldset";
    choices2.append(count);
    const grid = document.createElement("div");
    grid.className = "deck-grid";
    const checks = /* @__PURE__ */ new Map();
    for (const [id, stand] of Object.entries(STANDS)) {
      const label = document.createElement("label");
      const check = document.createElement("input");
      check.type = "checkbox";
      check.checked = selected.has(id);
      check.addEventListener("change", () => {
        if (check.checked) selected.add(id);
        else selected.delete(id);
        refreshDeck();
      });
      label.style.setProperty("--stand-color", stand.color);
      label.append(check, stand.name);
      grid.append(label);
      checks.set(id, { check, label });
    }
    choices2.append(grid);
    deckBox.append(toggle, choices2);
    form.append(deckBox);
    const feedback = document.createElement("p");
    feedback.className = "setup-error";
    feedback.setAttribute("role", "status");
    const apply2 = makeButton(buttonLabel, "primary wide");
    apply2.type = "submit";
    form.append(feedback, apply2);
    function refreshDeck() {
      const pool = POWER_SETS[source.value].powers;
      const size = deckSize(source.value);
      for (const id of selected) if (!pool.includes(id)) selected.delete(id);
      deckBox.hidden = rule.value !== "deck";
      choices2.hidden = !manual.checked;
      count.textContent = "\u0412\u044B\u0431\u0440\u0430\u043D\u043E ".concat(selected.size, " \u0438\u0437 ").concat(size);
      for (const [id, { check, label }] of checks) {
        label.hidden = !pool.includes(id);
        check.checked = selected.has(id);
        check.disabled = selected.size >= size && !check.checked;
      }
      feedback.textContent = "";
    }
    source.addEventListener("change", refreshDeck);
    rule.addEventListener("change", refreshDeck);
    manual.addEventListener("change", refreshDeck);
    refreshDeck();
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = { mode: mode.value, rule: rule.value, source: source.value, arena: arena.value, evolution: Number(evolution.value) };
      if (rule.value === "deck" && manual.checked) input.deck = [...selected];
      const config = normalizeConfig(input);
      if (!config) {
        feedback.textContent = "\u0414\u043B\u044F \u0441\u0432\u043E\u0435\u0439 \u043A\u043E\u043B\u043E\u0434\u044B \u043D\u0443\u0436\u043D\u043E \u0432\u044B\u0431\u0440\u0430\u0442\u044C ".concat(deckSize(source.value), " \u0438\u0437 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0435\u0439.");
        return;
      }
      closeDialog();
      save(config);
    });
    showDialog("\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u043F\u0430\u0440\u0442\u0438\u044E", [form]);
  }
  function showBotSetup(config, experiment) {
    const form = document.createElement("form");
    form.className = "setup-form";
    const level = setupField(form, "bot-level", "\u0421\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C", BOT_LEVELS, botConfig.level);
    const color = setupField(form, "bot-color", "\u0418\u0433\u0440\u0430\u0442\u044C", botColors, botConfig.color);
    const pace = setupField(form, "bot-pace", "\u0422\u0435\u043C\u043F \u0431\u043E\u0442\u0430", botPaces, botConfig.pace);
    const style = setupField(
      form,
      "bot-style",
      "\u0421\u0442\u0438\u043B\u044C \u0431\u043E\u0442\u0430",
      BOT_STYLES,
      Object.prototype.hasOwnProperty.call(BOT_STYLES, botConfig.style) ? botConfig.style : "balanced"
    );
    const start2 = makeButton("\u041D\u0430\u0447\u0430\u0442\u044C \u0442\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0443", "primary wide");
    start2.type = "submit";
    form.append(start2);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      botConfig = { level: level.value, color: color.value, pace: pace.value, style: style.value };
      try {
        localStorage.setItem(botKey, JSON.stringify(botConfig));
      } catch {
      }
      closeDialog();
      startBot(config, experiment);
    });
    showDialog("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0431\u043E\u0442\u0430", [form]);
  }
  function showPowerDetails(id, onBack = openTechniqueLibrary) {
    const ability = STANDS[id];
    if (!ability) return;
    const index = LESSONS.findIndex((item) => item.power === id);
    const demo = index >= 0 ? abilityDemo(LESSONS[index]) : null;
    showDialog(ability.name, [
      cinemaPreview(id),
      info(ability.power, abilityInstructions(id, stage.mode === "home" ? (id==="diamond"?10:id==="cMoon"?9:id==="tuskAct4"?8:id==="crimson"?7:id==="platinum"?6:["killerQueen","bitesTheDust"].includes(id)?5:id === "madeInHeaven" ? 4 : id === "goldRequiem" ? 3 : 2) : stage.ui.techniqueRules, stage.mode === "home" ? homeConfig.evolution : stage.ui.evolution), ability.color),
      info("\u041A\u0430\u043A \u043F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C", "\u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u0438\u0433\u0443\u0440\u0443 \u0441 \u0446\u0432\u0435\u0442\u043D\u044B\u043C \u0440\u043E\u043C\u0431\u043E\u043C \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C\xBB. ".concat(ability.target)),
      info("После применения", id==="diamond" ? "Возврат фигуры, восстановление последнего взятия или постоянная каменная клетка." : id==="cMoon" ? "Доска сдвигается целиком; при взятии можно вместо этого превратить фигуру в союзную." : abilityFeedback[id][2]),
      info("Как ответить", id==="diamond" ? "Займи клетку возврата, отключи носителя или вынуди ответить на шах." : id==="cMoon" ? "Конь и диагональный подход обходят отталкивание. Отключи носителя или заставь его защищать короля." : abilityCounters[id]),
      ...demo ? [info("Пример · ACT 1", "Учебная позиция использует актуальные правила 2 и базовую ступень эволюции."), demo] : [],
      ...index >= 0 && (stage.mode === "home" || stage.ui.result) ? [
        makeButtonAndClick("\u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u043D\u0430 \u0434\u043E\u0441\u043A\u0435", () => {
          closeDialog();
          startLesson(index);
        })
      ] : [],
      makeButtonAndClick("\u041A \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0443", onBack)
    ]);
  }
  function makeButtonAndClick(text, listener) {
    const button = makeButton(text, "outline");
    button.addEventListener("click", listener);
    return button;
  }
  function abilityDemo(lesson) {
    var _a7, _b, _c, _d;
    const before = lessonMatch(lesson);
    let after = play(before, { from: lesson.from, to: lesson.to, activate: lesson.activate ?? true }, () => 1);
    if(lesson.power==="cMoon"&&after?.extra?.stand==="cMoon")after=play(after,{from:after.extra.from,to:squareIndex("a4"),activate:true},()=>1);
    if (!after) return null;
    const figures = { w: "\u2659\u2658\u2657\u2656\u2655\u2654", b: "\u265F\u265E\u265D\u265C\u265B\u265A" };
    const wrapper = document.createElement("div");
    wrapper.className = "lab-filters";
    for (const [caption, match] of [["\u0414\u043E \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u044F", before], ["\u041F\u043E\u0441\u043B\u0435 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u044F", after]]) {
      const block = document.createElement("section");
      const label = document.createElement("h3");
      const grid = document.createElement("div");
      label.textContent = caption;
      grid.className = "ability-demo";
      const view = snapshot(match, "w", false);
      for (let rank = 7; rank >= 0; rank--) for (let file = 0; file < 8; file++) {
        const square2 = rank * 8 + file;
        const cell = document.createElement("span");
        const piece = view.board[square2];
        cell.className = "cell";
        cell.dataset.dark = String((rank + file) % 2 === 0);
        cell.classList.toggle("last", square2 === lesson.from || square2 === lesson.to);
        cell.classList.toggle("shield", square2 === view.shield || !!((_a7 = view.warded) == null ? void 0 : _a7.includes(square2)));
        cell.classList.toggle("wall", square2 === view.solidBarrier || !!((_b = view.solidBarriers) == null ? void 0 : _b.includes(square2)));
        cell.classList.toggle("jammed", square2 === view.jam || !!((_c = view.jammed) == null ? void 0 : _c.includes(square2)));
        cell.dataset.side = (_d = piece == null ? void 0 : piece.side) != null ? _d : "";
        cell.textContent = piece ? figures[piece.side]["PNBRQK".indexOf(piece.kind)] : "";
        grid.append(cell);
      }
      block.append(label, grid);
      wrapper.append(block);
    }
    wrapper.setAttribute("aria-label", lesson.goal);
    return wrapper;
  }
  function openTechniqueLibrary(remembered = {}) {
    var _a7, _b;
    const form = document.createElement("div");
    form.className = "setup-form codex";
    const searchLabel = document.createElement("label");
    const search = document.createElement("input");
    search.id = "technique-search";
    search.type = "search";
    search.placeholder = "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, THE WORLD \u0438\u043B\u0438 \u0449\u0438\u0442";
    search.value = (_a7 = remembered.query) != null ? _a7 : "";
    searchLabel.htmlFor = search.id;
    searchLabel.textContent = "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044E \u0438\u043B\u0438 \u044D\u0444\u0444\u0435\u043A\u0442\u0443";
    form.append(searchLabel, search);
    const group = setupField(form, "technique-group", "\u0422\u0438\u043F \u0442\u0435\u0445\u043D\u0438\u043A\u0438", { all: { name: "\u0412\u0441\u0435 \u0442\u0435\u0445\u043D\u0438\u043A\u0438" }, ...techniqueGroups }, (_b = remembered.group) != null ? _b : "all");
    const filters = document.createElement("div");
    filters.className = "codex-filters";
    const completion = setupField(filters, "technique-progress", "Уроки", {all:{name:"Все"}, todo:{name:"Не пройдены"}, done:{name:"Пройдены"}}, remembered.progress ?? "all");
    const pool = setupField(filters, "technique-pool", "Набор", {all:{name:`Все ${Object.keys(STANDS).length} техники`}, ranked:{name:"Рейтинговые 15"}}, remembered.ranked ? "ranked" : "all");
    form.append(filters);
    const status = document.createElement("p");
    status.setAttribute("role", "status");
    const cards = document.createElement("ul");
    cards.className = "codex-grid";
    form.append(status, cards);
    const compareTools = document.createElement("details");
    const compareTitle = document.createElement("summary");
    compareTitle.textContent = "\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0434\u0432\u0435 \u0442\u0435\u0445\u043D\u0438\u043A\u0438";
    compareTools.append(compareTitle);
    const primary = setupField(compareTools, "technique-primary", "\u041F\u0435\u0440\u0432\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", STANDS, "world");
    const compare = setupField(compareTools, "technique-compare", "\u0412\u0442\u043E\u0440\u0430\u044F \u0442\u0435\u0445\u043D\u0438\u043A\u0430", STANDS, "crimson");
    const comparison = document.createElement("div");
    comparison.className = "lab-filters";
    compareTools.append(comparison);
    form.append(compareTools);
    function showComparison() {
      replaceContents(comparison, ...[.../* @__PURE__ */ new Set([primary.value, compare.value])].map((id) => {
        const ability = STANDS[id];
        return info(ability.name, ability.copy, ability.color);
      }));
    }
    function show() {
      const visible = filterTechniques({query: search.value, group: group.value, progress: completion.value, ranked: pool.value === "ranked"}, lessonDone);
      status.textContent = `Найдено: ${visible.length} / ${Object.keys(STANDS).length} · ${techniqueProgress(lessonDone).completed} уроков пройдено`;
      if (!visible.length) status.textContent += ". Измени фильтры или запрос.";
      replaceContents(cards, ...visible.map((id) => {
        const { name, power, color } = STANDS[id];
        const row = document.createElement("li");
        const title = document.createElement("strong");
        title.textContent = name;
        const detail = document.createElement("span");
        detail.textContent = lessonDone.has(id) ? "".concat(power, " \xB7 \u0443\u0440\u043E\u043A \u043F\u0440\u043E\u0439\u0434\u0435\u043D") : power;
        const open = makeButtonAndClick("", () => showPowerDetails(id, () => {
          openTechniqueLibrary({group: group.value, query: search.value, progress: completion.value, ranked: pool.value === "ranked"});
          $("technique-search").focus();
        }));
        open.style.setProperty("--technique-color", color);
        const meta = document.createElement("span");
        meta.className = "codex-meta";
        meta.textContent = (RANKED_CORE.includes(id) ? "Рейтинг · " : "Свободная игра · ") + (lessonDone.has(id) ? "Пройдено" : "Не пройдено");
        const visual=document.createElement("span");visual.className="codex-glyph";visual.textContent=powerMotion[id]?.[1]||"✦";if(cinemaPortraits[id]){const image=document.createElement("img");image.src="/stand-art/"+cinemaPortraits[id]+".png";image.alt="";visual.replaceChildren(image);}open.append(visual,title, detail, meta);
        row.append(open);
        return row;
      }));
    }
    search.addEventListener("input", show);
    group.addEventListener("change", show);
    completion.addEventListener("change", show);
    pool.addEventListener("change", show);
    primary.addEventListener("change", showComparison);
    compare.addEventListener("change", showComparison);
    show();
    showComparison();
    showDialog("\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0435\u0439", [form]);
  }
  $("technique-codex").addEventListener("click", () => openTechniqueLibrary());
  $("rules").addEventListener("click", () => {
    const sets = Object.values(POWER_SETS).map((set) => info(set.name, set.copy));
    const variants = Object.values(VARIANTS).map((rule) => info(rule.name, rule.copy, rule.color));
    const modes = Object.values(MODES).filter((mode) => mode !== MODES.classic).map((mode) => info(mode.name, mode.copy, mode.color));
    const arenas = Object.values(ARENAS).filter((arena) => arena !== ARENAS.ordinary).map((arena) => info(arena.name, arena.copy, arena.color));
    function section(caption, items) {
      const panel = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = caption;
      panel.className = "rules-section";
      panel.append(summary, ...items);
      return panel;
    }
    showDialog("\u0421\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u0430", [
      makeButtonAndClick("\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0435\u0439", () => openTechniqueLibrary()),
      info("\u041F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u0435", "\u041E\u0431\u044B\u0447\u043D\u044B\u0439 \u0448\u0430\u043D\u0441 ".concat(Math.round(STAND_CHANCE * 100), "% \u043F\u0440\u0438 \u0445\u043E\u0434\u0435 \u043D\u0430 \u043D\u043E\u0432\u0443\u044E \u0434\u043B\u044F \u0444\u0438\u0433\u0443\u0440\u044B \u043A\u043B\u0435\u0442\u043A\u0443. \u0412\u044B\u0431\u0435\u0440\u0438 \u0444\u0438\u0433\u0443\u0440\u0443 \u0441 \u0446\u0432\u0435\u0442\u043D\u044B\u043C \u0440\u043E\u043C\u0431\u043E\u043C, \u043D\u0430\u0436\u043C\u0438 \u043A\u043D\u043E\u043F\u043A\u0443 \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0438 \u0432\u044B\u0431\u0435\u0440\u0438 \u0446\u0435\u043B\u044C.")),
      info("\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u043F\u0430\u0440\u0442\u0438\u0438", "\u0420\u0435\u0436\u0438\u043C, \u0430\u0440\u0435\u043D\u0430, \u043D\u0430\u0431\u043E\u0440 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0435\u0439 \u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u043E \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u044F \u0441\u043E\u0447\u0435\u0442\u0430\u044E\u0442\u0441\u044F. \xAB\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0439 \u044D\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442\xBB \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C \u0438 \u0430\u0440\u0435\u043D\u0443 \u0441\u043E \u0432\u0441\u0435\u043C\u0438 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044F\u043C\u0438."),
      info("\u041E\u0434\u0438\u043D \u0437\u0430\u0440\u044F\u0434 \u043D\u0430 \u0444\u0438\u0433\u0443\u0440\u0443", "\u0412 \u0431\u043E\u043D\u0443\u0441\u043D\u044B\u0439 \u0445\u043E\u0434 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442 \u043E\u0431\u044B\u0447\u043D\u044B\u0435 \u0445\u043E\u0434\u044B. \u0422\u0430 \u0436\u0435 \u0444\u0438\u0433\u0443\u0440\u0430 \u043D\u0435 \u043C\u043E\u0436\u0435\u0442 \u0441\u0440\u0430\u0437\u0443 \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043E\u0431\u0440\u0430\u0442\u043D\u043E. \u0415\u0441\u043B\u0438 \u043F\u0435\u0440\u0432\u044B\u0439 \u0445\u043E\u0434 \u0441\u043E \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C\u044E \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u0441\u0442\u0430\u0432\u0438\u0442 \u0448\u0430\u0445, \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u043A\u0430\u043A \u043E\u0431\u044B\u0447\u043D\u043E."),
      section("\u0420\u0435\u0436\u0438\u043C\u044B \u043F\u043E\u0431\u0435\u0434\u044B", modes),
      section("\u0410\u0440\u0435\u043D\u044B", arenas),
      section("\u041F\u0440\u0430\u0432\u0438\u043B\u0430 \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u044F", variants),
      section("\u041D\u0430\u0431\u043E\u0440\u044B \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0435\u0439", sets),
      section("\u0428\u0430\u0445, \u043D\u0438\u0447\u044C\u044F \u0438 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435", [
        info("\u0428\u0430\u0445 \u0438 \u043D\u0438\u0447\u044C\u044F", "\u0414\u043B\u044F \u0437\u0430\u0449\u0438\u0442\u043D\u043E\u0433\u043E \u0445\u043E\u0434\u0430 \u043C\u043E\u0436\u043D\u043E \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u044C \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438. \u0422\u0440\u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0430 \u043F\u043E\u0437\u0438\u0446\u0438\u0438 \u0434\u0430\u044E\u0442 \u043D\u0438\u0447\u044C\u044E."),
        info("\u041A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430", "\u0421\u0442\u0440\u0435\u043B\u043A\u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u044E\u0442 \u0444\u043E\u043A\u0443\u0441 \u043F\u043E \u0434\u043E\u0441\u043A\u0435, Enter \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u043A\u043B\u0435\u0442\u043A\u0443. A \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0446\u0435\u043B\u0438 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438, Escape \u0441\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u0432\u044B\u0431\u043E\u0440.")
      ])
    ]);
  });
  for (const [id, stand] of Object.entries(STANDS)) {
    const button = makeButton("", "stand-info");
    button.title = stand.name;
    button.dataset.stand = id;
    button.setAttribute("aria-label", "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435 \u043F\u0440\u043E ".concat(stand.name));
    button.style.setProperty("--gem", stand.color);
    button.addEventListener("click", () => showPowerDetails(id));
    $("stand-list").append(button);
  }
  function showPromotion(action) {
    var _a7;
    const options = document.createElement("div");
    options.className = "promotion";
    const revision = (_a7 = stage.ui.actionRev) != null ? _a7 : stage.ui.rev;
    let preferred;
    for (const kind of ["Q", "R", "B", "N"]) {
      const isPreferred = boardPrefs.promotion === kind;
      const button = makeButton(pieceNames[kind], isPreferred ? "primary" : "outline");
      if (isPreferred) preferred = button;
      const image = document.createElement("img");
      image.alt = "";
      image.src = "/".concat(stage.ui.side).concat(kind, ".png");
      button.prepend(image);
      button.addEventListener("click", () => {
        var _a8;
        closeDialog();
        if (((_a8 = stage.ui.actionRev) != null ? _a8 : stage.ui.rev) === revision && stage.ui.canMove) confirmThenMove({ ...action, promotion: kind });
      });
      if (isPreferred) options.prepend(button);
      else options.append(button);
    }
    showDialog("\u041F\u0440\u0435\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435 \u043F\u0435\u0448\u043A\u0438", [options]);
    preferred == null ? void 0 : preferred.focus();
  }
  var boardKeys = { KeyF: "flip-board", KeyA: "board-power", KeyG: "board-focus" };
  document.addEventListener("keydown", (event) => {
    var _a7, _b;
    if (!stage.ui.ready || modal.hasAttribute("open") || event.repeat || event.altKey || event.ctrlKey || event.metaKey || ((_b = (_a7 = event.target).closest) == null ? void 0 : _b.call(_a7, 'input, textarea, select, [contenteditable="true"]'))) return;
    if (event.key === "Escape" && (stage.selected !== null || stage.armed || stage.recruit)) {
      event.preventDefault();
      powerPreview = null;
      stage.selected = stage.inspected = stage.recruit = null;
      stage.armed = false;
      render();
      return;
    }
    const key3 = event.code === "F2" ? board.querySelector('.cell[tabindex="0"]') : $(boardKeys[event.code]);
    if (!key3 || key3.disabled || key3.closest("[hidden]")) return;
    event.preventDefault();
    if (event.code === "F2") key3.focus();
    else key3.click();
  });
  $("keys-help").addEventListener("click", () => showDialog("\u041A\u043B\u0430\u0432\u0438\u0448\u0438", [
    info("\u0414\u043E\u0441\u043A\u0430", "F2 \u2014 \u043F\u0435\u0440\u0435\u0439\u0442\u0438 \u043D\u0430 \u0434\u043E\u0441\u043A\u0443. \u0421\u0442\u0440\u0435\u043B\u043A\u0438 \u2014 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u043B\u0435\u0442\u043A\u0443. Enter \u0438\u043B\u0438 \u043F\u0440\u043E\u0431\u0435\u043B \u2014 \u043D\u0430\u0436\u0430\u0442\u044C \u0435\u0451."),
    info("\u0411\u044B\u0441\u0442\u0440\u044B\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F", "A \u2014 \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0439 \u0444\u0438\u0433\u0443\u0440\u044B, F \u2014 \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0434\u043E\u0441\u043A\u0443, G \u2014 \u0444\u043E\u043A\u0443\u0441 \u043D\u0430 \u0434\u043E\u0441\u043A\u0435, Esc \u2014 \u0441\u043D\u044F\u0442\u044C \u0432\u044B\u0431\u043E\u0440."),
    ...clientPlatform === "windows" ? [info("\u041E\u043A\u043D\u043E \u0438\u0433\u0440\u044B", "F11 \u2014 \u043F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D. Ctrl+R \u2014 \u043F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u0433\u0440\u0443.")] : []
  ]));
  var landing = new URLSearchParams(location.search);
  var invite = normalizeRoomCode(landing.get("room") || "");
  var inviteTeam = TEAM_SIDES.includes(landing.get("team")) ? landing.get("team") : void 0;
  var sharedExperiment = experimentById(Number(landing.get("experiment")));
  var _a6;
  var playlistParam = (_a6 = landing.get("playlist")) != null ? _a6 : "";
  var sharedPlaylist = playlistParam.length <= 150 ? playlistExperiments(playlistParam.split(",").map(Number)) : [];
  var replayLink = !invite && location.hash.startsWith("#review=") ? location.hash.slice(8) : "";
  if (invite) {
    $("hub-arena").prepend($("join").closest(".hub-card"));
    $("code").value = invite;
    $("friend-room-copy").textContent = inviteTeam ? "\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u0437\u0430 ".concat(inviteTeam === "w" ? "\u0431\u0435\u043B\u044B\u0445" : "\u0447\u0451\u0440\u043D\u044B\u0445", ". \u041D\u0430\u0436\u043C\u0438 \xAB\u0412\u043E\u0439\u0442\u0438\xBB.") : "\u041A\u043E\u0434 \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044F \u0443\u0436\u0435 \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u043B\u0435\u043D. \u041D\u0430\u0436\u043C\u0438 \xAB\u0412\u043E\u0439\u0442\u0438\xBB.";
    if (clientPlatform === "browser" && /Android|Windows/.test(navigator.userAgent)) {
      const app = $("open-in-app");
      const url = new URL("chronogambit://invite");
      url.search = inviteLink(location.origin, invite, inviteTeam).search;
      app.href = url.href;
      app.hidden = false;
    }
  }
  refreshPracticeResume();
  if (!invite) syncHubSection();
  setupClientPlatform(() => !stage.pending, () => {
    if (stage.mode === "room") return stage.ui.result ? "menu" : stage.ui.ready ? "arena" : "waiting";
    return stage.mode === "home" ? "menu" : "training";
  });
  updateBoardPrefs();
  render();
  $("startup").hidden = true;
  table.hidden = false;
  var invitedSeat = invite && readSession(invite);
  if (invitedSeat) void resumeRoom(invitedSeat);
  var requestedLesson = LESSONS.findIndex((lesson) => lesson.power === landing.get("lesson"));
  if (!invite && landing.get("weekly") === "material") startLesson(null, { drill: weeklyExchange }, "material");
  else if (!invite && requestedLesson >= 0) startLesson(requestedLesson);
  if (!invite && landing.get("league") === "bot") startBot();
  if (!invite && !bundledOffline && landing.get("league") === "friend") createRoom(false);
  if (landing.get("quick") === "casual" && !invite && !bundledOffline) {
    history.replaceState(null, "", "/play");
    startMatchmaking("casual");
  }
  if (!invite && !replayLink && !sharedExperiment && !sharedPlaylist.length && landing.has("resume")) {
    if (landing.get("resume") === "room" && !bundledOffline) void resumeRoom();
    if (landing.get("resume") === "bot") {
      if (resumablePractice) $("practice-resume").click();
      else {
        openHubSection("training");
        notify("\u041D\u0435\u0442 \u043D\u0435\u0437\u0430\u043A\u043E\u043D\u0447\u0435\u043D\u043D\u043E\u0439 \u043F\u0430\u0440\u0442\u0438\u0438 \u0441 \u0431\u043E\u0442\u043E\u043C. \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0447\u0430\u0442\u044C \u043D\u043E\u0432\u0443\u044E.");
      }
    }
    if (landing.get("resume") === "expedition") {
      openHubSection("adventures");
      if (savedExpedition) resumeExpedition();
      else notify("\u041D\u0430 \u044D\u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0439 \u044D\u043A\u0441\u043F\u0435\u0434\u0438\u0446\u0438\u0438.");
    }
  }
  if (replayLink) {
    try {
      const restored = replayLink.length <= 24e3 && restorePractice(JSON.parse(decodeURIComponent(replayLink)));
      if (!restored) throw new Error("Invalid replay");
      restored.record.id = createPractice().id;
      restored.record.analysis = true;
      restored.record.experiment = void 0;
      reviewPractice(restored.record, restored.frames);
    } catch {
      notify("\u041F\u043E \u044D\u0442\u043E\u0439 \u0441\u0441\u044B\u043B\u043A\u0435 \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u043E\u0432\u0442\u043E\u0440.", true);
    }
  }
  if (!invite && !replayLink && sharedPlaylist.length) openPlaylist(sharedPlaylist, true);
  else if (!invite && !replayLink && sharedExperiment) openLabCatalog(sharedExperiment.id);
  if (!invite && !replayLink && !sharedExperiment && !sharedPlaylist.length && !landing.has("resume")) {
    try {
      const savedQueue = sessionStorage.getItem(queueKey);
      if (savedQueue) {
        const ticket = savedQueue.startsWith("{") ? JSON.parse(savedQueue) : { mode: "ranked", key: savedQueue };
        startMatchmaking(ticket.mode, ticket.key);
      }
    } catch {
    }
  }
  if (!bundledOffline && "serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {
  });
  setupProfileTransfer();
})();
