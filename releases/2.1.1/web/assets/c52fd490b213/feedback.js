(() => {
  // src/feedback.js
  var FEEDBACK_TOPICS = {
    modes: "\u0420\u0435\u0436\u0438\u043C\u044B \u0438\u0433\u0440\u044B",
    abilities: "\u0421\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u0438 \u0438 \u0431\u0430\u043B\u0430\u043D\u0441",
    interface: "\u0418\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441 \u0438 \u0443\u0434\u043E\u0431\u0441\u0442\u0432\u043E",
    other: "\u0414\u0440\u0443\u0433\u043E\u0435"
  };
  var FEEDBACK_MIN = 6;
  var FEEDBACK_MAX = 600;
  var feedbackWindow = 10 * 60 * 1e3;
  var feedbackEncoder = new TextEncoder();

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
    } catch (error2) {
      if (error2.userError) throw error2;
      throw new Error("network");
    } finally {
      clearTimeout(timer);
      if (signal) signal.removeEventListener("abort", cancel);
    }
  }

  // public/feedback-page.js
  var find = (id) => document.getElementById(id);
  function showFeedbackStatus(node, text, failed = false) {
    node.textContent = text;
    node.hidden = !text;
    node.dataset.error = String(failed);
  }
  function addFeedbackTopics(select) {
    for (const [value, name] of Object.entries(FEEDBACK_TOPICS)) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = name;
      select.append(option);
    }
  }
  function setupFeedbackForm(form) {
    const fields = find("feedback-fields");
    const topic = find("feedback-topic");
    const message = find("feedback-message");
    const counter = find("feedback-length");
    const status = find("feedback-status");
    let submission;
    addFeedbackTopics(topic);
    message.minLength = FEEDBACK_MIN;
    message.maxLength = FEEDBACK_MAX;
    const updateCount = () => {
      counter.textContent = "".concat(message.value.length, " / ").concat(FEEDBACK_MAX);
    };
    const edit = () => {
      updateCount();
      showFeedbackStatus(status, "");
    };
    message.addEventListener("input", edit);
    topic.addEventListener("change", edit);
    form.addEventListener("submit", async (event) => {
      var _a;
      event.preventDefault();
      if (fields.disabled) return;
      const text = message.value.trim();
      if (text.length < FEEDBACK_MIN || !/[\p{L}\p{N}]/u.test(text)) {
        showFeedbackStatus(status, "\u041E\u043F\u0438\u0448\u0438 \u0438\u0434\u0435\u044E \u0445\u043E\u0442\u044F \u0431\u044B \u0432 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u0438\u0445 \u0441\u043B\u043E\u0432\u0430\u0445.", true);
        message.focus();
        return;
      }
      fields.disabled = true;
      showFeedbackStatus(status, "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C\u2026");
      try {
        if ((submission == null ? void 0 : submission.topic) !== topic.value || (submission == null ? void 0 : submission.message) !== text) {
          submission = { id: secureRandomKey(window.crypto), topic: topic.value, message: text };
        }
        await roomRequest("/api/feedback", { body: submission });
        form.reset();
        submission = void 0;
        updateCount();
        showFeedbackStatus(status, "\u0418\u0434\u0435\u044F \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430. \u0421\u043F\u0430\u0441\u0438\u0431\u043E!");
      } catch (issue) {
        const copy = (_a = {
          bad_feedback: "\u041F\u0440\u043E\u0432\u0435\u0440\u044C \u0442\u0435\u043A\u0441\u0442 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0441\u043D\u043E\u0432\u0430.",
          rate_limited: "\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u043D\u043E\u0433\u043E \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0439 \u0437\u0430 \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0435 \u0432\u0440\u0435\u043C\u044F. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0447\u0443\u0442\u044C \u043F\u043E\u0437\u0436\u0435.",
          secure_browser: "\u041E\u0442\u043A\u0440\u043E\u0439 \u0438\u0433\u0440\u0443 \u043F\u043E HTTPS, \u0447\u0442\u043E\u0431\u044B \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0435."
        }[issue.message]) != null ? _a : "\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C. \u0422\u0435\u043A\u0441\u0442 \u043E\u0441\u0442\u0430\u043B\u0441\u044F \u0432 \u0444\u043E\u0440\u043C\u0435, \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.";
        if (issue.message === "feedback_conflict") submission = void 0;
        showFeedbackStatus(status, copy, true);
      } finally {
        fields.disabled = false;
      }
    });
    updateCount();
    fields.disabled = false;
  }
  function setupFeedbackInbox() {
    const access = find("inbox-access");
    const signin = find("inbox-signin");
    const signout = find("inbox-signout");
    const retry = find("inbox-retry");
    const content = find("inbox-content");
    const topic = find("inbox-topic");
    const status = find("inbox-status");
    const list = find("inbox-list");
    const refresh = find("inbox-refresh");
    const more = find("inbox-more");
    const view = new URLSearchParams(location.search).get("view");
    const online = view === "online";
    const rewards = view === "rewards";
    const creatorPanel = find("creator-rewards");
    const grant = find("creator-grant");
    let creatorKey;
    const activityNames = { menu: "\u0412 \u043C\u0435\u043D\u044E", training: "\u041D\u0430 \u0442\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0435", arena: "\u041C\u0430\u0442\u0447 \xB7 \u0410\u0440\u0435\u043D\u0430", rift: "\u041C\u0430\u0442\u0447 \xB7 \u0420\u0430\u0437\u043B\u043E\u043C", waiting: "\u0416\u0434\u0451\u0442 \u043D\u0430\u0447\u0430\u043B\u0430 \u043C\u0430\u0442\u0447\u0430" };
    const dateFormat = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
    let cursor = null;
    let loading = false;
    if (online || rewards) {
      find("developer-inbox").removeAttribute("aria-current");
      find(online ? "developer-online" : "developer-rewards").setAttribute("aria-current", "page");
      if (online) {
        topic.parentElement.hidden = true;
        content.setAttribute("aria-label", "\u0418\u0433\u0440\u043E\u043A\u0438 \u043E\u043D\u043B\u0430\u0439\u043D");
      }
      for (const link of [signin, signout]) {
        const target = new URL(link.href);
        target.searchParams.set("return_to", "/feedback/inbox?view=".concat(view));
        link.href = target.href;
      }
    } else addFeedbackTopics(topic);
    function suggestionItem(suggestion) {
      var _a;
      const row = document.createElement("li");
      const heading = document.createElement("div");
      heading.className = "feedback-item-head";
      const subject = document.createElement("strong");
      subject.textContent = (_a = FEEDBACK_TOPICS[suggestion.topic]) != null ? _a : "\u0414\u0440\u0443\u0433\u043E\u0435";
      const date = document.createElement("time");
      date.dateTime = new Date(suggestion.submittedAt).toISOString();
      date.textContent = dateFormat.format(suggestion.submittedAt);
      const text = document.createElement("p");
      text.textContent = suggestion.message;
      heading.append(subject, date);
      row.append(heading, text);
      return row;
    }
    async function loadInbox(append = false, applyGrant = false) {
      if (loading) return;
      loading = true;
      const query = new URLSearchParams();
      if (topic.value) query.set("topic", topic.value);
      if (append && cursor) query.set("before", String(cursor));
      for (const control of [topic, refresh, more, retry]) control.disabled = true;
      access.hidden = true;
      if (!online || content.hidden) showFeedbackStatus(status, rewards ? "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u043F\u0440\u043E\u0444\u0438\u043B\u044C\u2026" : online ? "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u0441\u043F\u0438\u0441\u043E\u043A \u0438\u0433\u0440\u043E\u043A\u043E\u0432\u2026" : "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u043C \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F\u2026");
      try {
        if (rewards) {
          grant.disabled = true;
          if (!applyGrant) {
            try {
              creatorKey = localStorage.getItem("chrono-rating-v1");
            } catch {
              creatorKey = null;
            }
          }
          const { name, hasRewards } = await roomRequest("/api/feedback/creator-rewards", {
            key: creatorKey,
            body: applyGrant ? {} : void 0
          });
          find("creator-profile").textContent = "\u0418\u0433\u0440\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0444\u0438\u043B\u044C \xB7 ".concat(name);
          creatorPanel.hidden = false;
          grant.disabled = hasRewards;
          showFeedbackStatus(status, hasRewards ? "\u0412\u0441\u0435 \u043D\u0430\u0433\u0440\u0430\u0434\u044B \u043E\u0442\u043A\u0440\u044B\u0442\u044B \u043D\u0430 \u044D\u0442\u043E\u043C \u043F\u0440\u043E\u0444\u0438\u043B\u0435." : "");
          return;
        }
        if (online) {
          const { total, entries } = await roomRequest("/api/presence/online");
          list.textContent = "";
          list.append(...entries.map((entry) => {
            var _a;
            const row = document.createElement("li");
            const heading = document.createElement("div");
            heading.className = "feedback-item-head";
            const name = document.createElement("strong");
            name.textContent = entry.name || "\u0413\u043E\u0441\u0442\u044C";
            const activity = document.createElement("span");
            activity.textContent = (_a = activityNames[entry.activity]) != null ? _a : "\u0421\u0442\u0430\u0442\u0443\u0441 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u0435\u043D";
            heading.append(name, activity);
            row.append(heading);
            return row;
          }));
          content.hidden = false;
          const count = total > entries.length ? "\u0412 \u0441\u0435\u0442\u0438 ".concat(total, " \xB7 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 ").concat(entries.length, " \u043F\u043E \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u0438") : "\u0421\u0435\u0439\u0447\u0430\u0441 \u0432 \u0441\u0435\u0442\u0438 ".concat(total);
          if (status.textContent !== count || status.hidden) showFeedbackStatus(status, count);
          return;
        }
        const { suggestions, next } = await roomRequest("/api/feedback/inbox?".concat(query));
        if (!append) list.textContent = "";
        list.append(...suggestions.map(suggestionItem));
        cursor = next;
        more.hidden = !cursor;
        content.hidden = false;
        showFeedbackStatus(status, !list.children.length ? "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u0439 \u043F\u043E \u044D\u0442\u043E\u0439 \u0442\u0435\u043C\u0435." : "");
      } catch (issue) {
        content.hidden = true;
        creatorPanel.hidden = true;
        if (rewards && issue.message === "rating_profile_required") {
          creatorPanel.hidden = false;
          grant.disabled = true;
          find("creator-profile").textContent = "";
          showFeedbackStatus(status, "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0438 \u043D\u0438\u043A \u0432 \xAB\u041F\u0443\u0442\u0438 \u0441\u043B\u0430\u0432\u044B\xBB \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435, \u0437\u0430\u0442\u0435\u043C \u0432\u0435\u0440\u043D\u0438\u0441\u044C \u0441\u044E\u0434\u0430.");
          return;
        }
        signin.hidden = issue.message !== "feedback_signin";
        signout.hidden = issue.message !== "feedback_owner_only";
        retry.hidden = !signin.hidden || !signout.hidden;
        if (retry.hidden) {
          list.textContent = "";
          cursor = null;
        }
        access.hidden = false;
        const copy = !signin.hidden ? "\u0412\u043E\u0439\u0434\u0438 \u0441 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u043E\u043C \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0430 \u0438\u0433\u0440\u044B." : !signout.hidden ? "\u042D\u0442\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0443 \u0438\u0433\u0440\u044B." : "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435.";
        showFeedbackStatus(status, copy, !retry.hidden);
      } finally {
        loading = false;
        for (const control of [topic, refresh, more, retry]) control.disabled = false;
      }
    }
    topic.addEventListener("change", () => void loadInbox());
    refresh.addEventListener("click", () => void loadInbox());
    retry.addEventListener("click", () => void loadInbox());
    more.addEventListener("click", () => void loadInbox(true));
    grant.addEventListener("click", () => void loadInbox(false, true));
    if (online) {
      const updateOnline = () => {
        if (!document.hidden && !content.hidden) void loadInbox();
      };
      setInterval(updateOnline, 15e3);
      document.addEventListener("visibilitychange", updateOnline);
    }
    void loadInbox();
  }
  var feedbackForm = find("feedback-form");
  if (feedbackForm) setupFeedbackForm(feedbackForm);
  else if (find("feedback-inbox")) setupFeedbackInbox();
})();
