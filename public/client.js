/* ============================================================
   BLUFF MASTER · 吹水王 — Neon Ice-Room Client
   Progressive disclosure + inline SVG icon system + WebSocket
   ============================================================ */
(function () {
  const { t, pickLoc, setLang, toggleLang } = window.I18N;

  const SESSION_KEY = "bluffmaster-session-v2";
  const NAME_KEY = "bluffmaster-name-v2";
  const KOFI_URL = "https://ko-fi.com/incensestudio";
  const PRESET_TIMERS = [60, 90, 120];

  // Crisp unified 2px stroke neon line icons (inherit currentColor)
  const ICONS = {
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    door: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>',
    share: '<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h3M20 18v3h-1"/>',
    crown: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    flip: '<path d="m21 12-4-4v3H7V8l-4 4 4 4v-3h10v3z"/>',
    cards: '<rect x="4" y="6" width="12" height="15" rx="2"/><path d="M8 3h10a2 2 0 0 1 2 2v13"/>',
    refresh: '<path d="M3 12a9 9 0 0 1 15.5-6.36L21 8"/><polyline points="21 3 21 8 16 8"/><path d="M21 12a9 9 0 0 1-15.5 6.36L3 16"/><polyline points="3 21 3 16 8 16"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"/>',
    micOff: '<path d="m2 2 20 20"/><path d="M18.89 13.23A7.12 7.12 0 0 0 19 12v-2"/><path d="M5 10v2a7 7 0 0 0 12 5"/><path d="M15 9.34V5a3 3 0 0 0-5.68-1.33"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/><path d="M12 19v3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    shieldCheck: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    mask: '<path d="M3 7c4-2 14-2 18 0v4c0 5-4 9-9 9s-9-4-9-9V7z"/><path d="M8 11h.01M16 11h.01"/><path d="M9 15c1.5 1.2 4.5 1.2 6 0"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    trophy: '<path d="M6 9H4a2 2 0 0 1-2-2V5h4"/><path d="M18 9h2a2 2 0 0 0 2-2V5h-4"/><path d="M6 4h12v6a6 6 0 0 1-12 0V4z"/><path d="M12 16v4M8 20h8"/>',
    coffee: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    arrowRight: '<path d="M5 12h14"/><polyline points="12 5 19 12 12 19"/>'
  };

  function icon(name, cls = "ic") {
    const body = ICONS[name] || "";
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function roleIcon(role, cls = "ic-sm") {
    if (role === "guesser") return icon("target", cls);
    if (role === "truth") return icon("shieldCheck", cls);
    if (role === "liar") return icon("mask", cls);
    return icon("eye", cls);
  }

  const stageEl = document.getElementById("stage");
  const roomPillEl = document.getElementById("room-pill");
  const roomPillCodeEl = document.getElementById("room-pill-code");
  const connDotEl = document.getElementById("conn-dot");
  const connBannerEl = document.getElementById("conn-banner");
  const stampOverlayEl = document.getElementById("stamp-overlay");
  const stampOverlayWordEl = document.getElementById("stamp-overlay-word");
  const stampOverlayNameEl = document.getElementById("stamp-overlay-name");
  const modalBackdropEl = document.getElementById("modal-backdrop");
  const modalTitleEl = document.getElementById("modal-title");
  const modalBodyEl = document.getElementById("modal-body");
  const toastRegionEl = document.getElementById("toast-region");

  const ui = {
    view: "landing", // "landing" | "invite" | "room"
    inviteCode: "",
    inviteMeta: null,
    inviteStatus: "idle",
    nameDraft: "",
    joinCodeDraft: "",
    session: null,
    state: null,
    ws: null,
    wsStatus: "disconnected",
    reconnectAttempts: 0,
    reconnectTimer: null,
    pingTimer: null,
    timerTick: null,
    clockOffset: 0,
    busy: false,

    // Progressive disclosure states
    joinOpen: false,
    settingsOpen: false,
    customTimerOpen: false,
    buzzerOpen: false,

    // Per-round local UI state
    lastRoundNumber: 0,
    lastQuestionId: null,
    lastPhase: null,
    lastEnoughPlayedAt: null,
    roleFlipped: false,
    backOpen: false,
    discPeekOpen: false,
    pickTargetId: null,
    enoughTargetId: null,
    kofiOpen: false
  };

  try {
    ui.nameDraft = localStorage.getItem(NAME_KEY) || "";
  } catch {
    ui.nameDraft = "";
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initialChar(name) {
    const chars = Array.from(String(name || "?").trim());
    return chars[0] ? chars[0].toUpperCase() : "?";
  }

  function normalizeCode(raw) {
    return String(raw || "")
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 4);
  }

  function saveSession(session) {
    ui.session = session;
    try {
      if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      else localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.code && parsed.playerId && parsed.token) return parsed;
    } catch {
      return null;
    }
    return null;
  }

  function saveName(name) {
    ui.nameDraft = name;
    try {
      localStorage.setItem(NAME_KEY, name);
    } catch {
      // ignore
    }
  }

  function inviteUrlFor(code) {
    return `${window.location.origin}/r/${encodeURIComponent(code)}`;
  }

  function showToast(msg, isError = false) {
    const el = document.createElement("div");
    el.className = isError ? "toast error" : "toast";
    el.textContent = msg;
    toastRegionEl.appendChild(el);
    setTimeout(() => el.remove(), 2500);
  }

  function showErrorCode(code, fallback) {
    const key = `err.${code}`;
    const localized = t(key);
    showToast(localized !== key ? localized : fallback || code, true);
  }

  function updateHeader() {
    const inRoom = ui.view === "room" && ui.state;
    roomPillEl.hidden = !inRoom;
    if (inRoom) {
      roomPillCodeEl.textContent = ui.state.code;
      connDotEl.classList.toggle("offline", ui.wsStatus !== "open");
    }
    const showOffline = inRoom && ui.wsStatus !== "open" && ui.reconnectAttempts > 0;
    connBannerEl.hidden = !showOffline;
    if (showOffline) connBannerEl.textContent = t("common.reconnecting");
  }

  function openModal(title, htmlContent, onMount) {
    modalTitleEl.textContent = title;
    modalBodyEl.innerHTML = htmlContent;
    modalBackdropEl.hidden = false;
    if (onMount) onMount(modalBodyEl);
  }

  function closeModal() {
    modalBackdropEl.hidden = true;
    modalBodyEl.innerHTML = "";
  }

  function triggerStampOverlay(targetName) {
    if (stampOverlayWordEl) stampOverlayWordEl.textContent = t("stamp.word");
    stampOverlayNameEl.textContent = targetName;
    stampOverlayEl.hidden = false;
    const inner = stampOverlayEl.querySelector(".neon-burst");
    if (inner) {
      inner.style.animation = "none";
      void inner.offsetWidth;
      inner.style.animation = "";
    }
    if (navigator.vibrate) {
      try {
        navigator.vibrate([80, 40, 140]);
      } catch {
        // ignore
      }
    }
    clearTimeout(triggerStampOverlay._timer);
    triggerStampOverlay._timer = setTimeout(() => {
      stampOverlayEl.hidden = true;
    }, 1450);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(successMsg);
      } catch {
        showToast(text);
      } finally {
        ta.remove();
      }
    }
  }

  async function shareInvite(code) {
    const url = inviteUrlFor(code);
    if (navigator.share) {
      try {
        await navigator.share({
          title: t("lobby.shareTitle"),
          text: t("lobby.shareText", { code }),
          url
        });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    await copyText(url, t("lobby.copiedLink"));
  }

  function openQrModal(code) {
    const url = inviteUrlFor(code);
    const svg = window.QRCodeSVG ? window.QRCodeSVG.toSvg(url) : "";
    openModal(
      t("lobby.qrTitle", { code }),
      `
        <div class="qr-box">${svg}</div>
        <button id="qr-copy-btn" class="btn btn-cyan-outline btn-sm" type="button">${icon("link", "ic-sm")} ${esc(t("lobby.copyLink"))}</button>
      `,
      (body) => {
        body.querySelector("#qr-copy-btn").addEventListener("click", () => {
          copyText(url, t("lobby.copiedLink"));
        });
      }
    );
  }

  function openRulesModal() {
    openModal(
      t("rules.title"),
      `
        <div class="rules-step"><strong>00</strong><span>${esc(t("rules.1"))}</span></div>
        <div class="rules-step"><strong>01</strong><span>${esc(t("rules.2"))}</span></div>
        <div class="rules-step"><strong>02</strong><span>${esc(t("rules.3"))}</span></div>
        <div class="rules-step"><strong>03</strong><span>${esc(t("rules.4"))}</span></div>
        <div class="rules-step"><strong>04</strong><span>${esc(t("rules.5"))}</span></div>
      `
    );
  }

  function openConfirmModal(title, message, confirmLabel, onConfirm) {
    openModal(
      title,
      `
        <p style="font-size:14px;color:var(--text-dim);">${esc(message)}</p>
        <div class="row-gap" style="margin-top:4px;">
          <button id="confirm-cancel" class="btn btn-ghost btn-sm" type="button" style="flex:1;">${esc(t("common.cancel"))}</button>
          <button id="confirm-ok" class="btn btn-magenta btn-sm" type="button" style="flex:1;">${esc(confirmLabel)}</button>
        </div>
      `,
      (body) => {
        body.querySelector("#confirm-cancel").addEventListener("click", closeModal);
        body.querySelector("#confirm-ok").addEventListener("click", () => {
          closeModal();
          onConfirm();
        });
      }
    );
  }

  // ---------- Networking ----------

  function disconnectWs() {
    if (ui.reconnectTimer) {
      clearTimeout(ui.reconnectTimer);
      ui.reconnectTimer = null;
    }
    if (ui.pingTimer) {
      clearInterval(ui.pingTimer);
      ui.pingTimer = null;
    }
    if (ui.ws) {
      const old = ui.ws;
      ui.ws = null;
      old.onclose = null;
      old.onmessage = null;
      old.onerror = null;
      old.onopen = null;
      try {
        old.close(1000, "Client closing");
      } catch {
        // ignore
      }
    }
    ui.wsStatus = "disconnected";
    ui.reconnectAttempts = 0;
  }

  function send(msg) {
    if (ui.ws && ui.ws.readyState === WebSocket.OPEN) {
      ui.ws.send(JSON.stringify(msg));
    } else {
      showToast(t("common.reconnecting"), true);
    }
  }

  function connectWs() {
    if (!ui.session) return;
    disconnectWs();
    ui.wsStatus = "connecting";
    updateHeader();

    const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
    const { code, playerId, token } = ui.session;
    const wsUrl = `${proto}//${window.location.host}/ws/${encodeURIComponent(code)}?playerId=${encodeURIComponent(playerId)}&token=${encodeURIComponent(token)}`;
    const ws = new WebSocket(wsUrl);
    ui.ws = ws;

    ws.onopen = () => {
      if (ui.ws !== ws) return;
      const wasRetry = ui.reconnectAttempts > 0;
      ui.wsStatus = "open";
      ui.reconnectAttempts = 0;
      updateHeader();
      if (wasRetry) showToast(t("common.connected"));

      ui.pingTimer = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: "ping" }));
        }
      }, 25000);
    };

    ws.onmessage = (ev) => {
      if (ui.ws !== ws) return;
      let msg;
      try {
        msg = JSON.parse(ev.data);
      } catch {
        return;
      }
      if (msg.type === "pong") {
        if (typeof msg.now === "number") ui.clockOffset = msg.now - Date.now();
        return;
      }
      if (msg.type === "error") {
        showErrorCode(msg.code, msg.message);
        if (msg.code === "KICKED" || msg.code === "ROOM_NOT_FOUND") {
          exitRoomLocally();
        }
        return;
      }
      if (msg.type === "state" && msg.state) {
        applyServerState(msg.state);
      }
    };

    ws.onclose = (ev) => {
      if (ui.ws !== ws) return;
      if (ui.pingTimer) {
        clearInterval(ui.pingTimer);
        ui.pingTimer = null;
      }
      ui.wsStatus = "disconnected";
      if (ev.code === 4001 || ev.code === 4002 || ev.code === 4004) {
        exitRoomLocally();
        return;
      }
      if (ev.code === 4000) return;
      ui.reconnectAttempts++;
      updateHeader();
      const delay = Math.min(8000, 600 * Math.pow(1.6, ui.reconnectAttempts - 1));
      ui.reconnectTimer = setTimeout(() => {
        if (ui.session && ui.view === "room") connectWs();
      }, delay);
    };

    ws.onerror = () => {};
  }

  function applyServerState(state) {
    if (typeof state.serverNow === "number") {
      ui.clockOffset = state.serverNow - Date.now();
    }

    if (state.roundNumber !== ui.lastRoundNumber) {
      ui.lastRoundNumber = state.roundNumber;
      ui.roleFlipped = false;
      ui.backOpen = false;
      ui.discPeekOpen = false;
      ui.pickTargetId = null;
      ui.enoughTargetId = null;
      ui.buzzerOpen = false;
      ui.lastEnoughPlayedAt = null;
      ui.kofiOpen = false;
    }

    const qId = state.topic ? state.topic.id : null;
    if (qId !== ui.lastQuestionId) {
      ui.lastQuestionId = qId;
      ui.backOpen = false;
      ui.discPeekOpen = false;
    }

    if (state.phase !== ui.lastPhase) {
      ui.lastPhase = state.phase;
      if (state.phase === "picking") ui.pickTargetId = null;
      if (state.phase === "discussion") {
        ui.enoughTargetId = null;
        ui.buzzerOpen = false;
      }
      if (state.phase !== "lobby") {
        ui.settingsOpen = false;
        ui.customTimerOpen = false;
      }
    }

    const enoughAt = state.round?.enoughPlayedAt ?? null;
    const enoughTargetId = state.round?.enoughTargetId ?? null;
    if (enoughAt && enoughAt !== ui.lastEnoughPlayedAt && state.phase === "discussion") {
      ui.lastEnoughPlayedAt = enoughAt;
      ui.buzzerOpen = false;
      ui.enoughTargetId = null;
      const target = state.players.find((p) => p.id === enoughTargetId);
      if (target) triggerStampOverlay(target.name);
    } else if (!enoughAt) {
      ui.lastEnoughPlayedAt = null;
    }

    ui.state = state;
    ui.view = "room";
    history.replaceState(null, "", `/r/${encodeURIComponent(state.code)}`);
    updateHeader();
    syncReadingTimerLoop();
    render();
  }

  function exitRoomLocally() {
    disconnectWs();
    stopReadingTimerLoop();
    saveSession(null);
    ui.state = null;
    ui.view = "landing";
    ui.inviteCode = "";
    ui.inviteMeta = null;
    ui.joinOpen = false;
    ui.settingsOpen = false;
    ui.buzzerOpen = false;
    ui.lastRoundNumber = 0;
    ui.lastQuestionId = null;
    ui.lastPhase = null;
    ui.lastEnoughPlayedAt = null;
    history.replaceState(null, "", "/");
    updateHeader();
    render();
  }

  async function createRoom(name) {
    if (ui.busy) return;
    const trimmed = name.trim();
    if (!trimmed) {
      showErrorCode("INVALID_NAME");
      return;
    }
    saveName(trimmed);
    ui.busy = true;
    try {
      const res = await fetch("/api/rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerName: trimmed })
      });
      const data = await res.json();
      if (!res.ok) {
        showErrorCode(data.error, data.message);
        return;
      }
      saveSession({ code: data.code, playerId: data.playerId, token: data.token, name: trimmed });
      ui.view = "room";
      history.replaceState(null, "", `/r/${encodeURIComponent(data.code)}`);
      connectWs();
    } catch {
      showToast(t("common.reconnecting"), true);
    } finally {
      ui.busy = false;
    }
  }

  async function joinRoom(code, name, existingSession = null) {
    if (ui.busy) return false;
    const normCode = normalizeCode(code);
    if (normCode.length !== 4) {
      showErrorCode("INVALID_ROOM_CODE");
      return false;
    }
    const trimmed = (name || existingSession?.name || "").trim();
    if (!trimmed) {
      showErrorCode("INVALID_NAME");
      return false;
    }
    saveName(trimmed);
    ui.busy = true;
    try {
      const payload = { playerName: trimmed };
      if (existingSession && existingSession.code === normCode) {
        payload.playerId = existingSession.playerId;
        payload.token = existingSession.token;
      }
      const res = await fetch(`/api/rooms/${encodeURIComponent(normCode)}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        if (!existingSession) showErrorCode(data.error, data.message);
        return false;
      }
      saveSession({ code: data.code, playerId: data.playerId, token: data.token, name: trimmed });
      ui.view = "room";
      history.replaceState(null, "", `/r/${encodeURIComponent(data.code)}`);
      connectWs();
      return true;
    } catch {
      if (!existingSession) showToast(t("common.reconnecting"), true);
      return false;
    } finally {
      ui.busy = false;
    }
  }

  async function loadInviteMeta(code) {
    const norm = normalizeCode(code);
    ui.view = "invite";
    ui.inviteCode = norm;
    ui.inviteStatus = "loading";
    ui.inviteMeta = null;
    render();
    if (norm.length !== 4) {
      ui.inviteStatus = "not_found";
      render();
      return;
    }
    try {
      const res = await fetch(`/api/rooms/${encodeURIComponent(norm)}`);
      if (!res.ok) {
        ui.inviteStatus = "not_found";
        render();
        return;
      }
      const meta = await res.json();
      ui.inviteMeta = meta;
      ui.inviteStatus = meta.playerCount >= meta.maxPlayers ? "full" : "ready";
      render();
    } catch {
      ui.inviteStatus = "not_found";
      render();
    }
  }

  // ---------- Reading Countdown Loop ----------

  function stopReadingTimerLoop() {
    if (ui.timerTick) {
      clearInterval(ui.timerTick);
      ui.timerTick = null;
    }
  }

  function updateReadingTimerDom() {
    const s = ui.state;
    if (!s || s.phase !== "reading" || !s.round?.phaseEndsAt) return;
    const nowServer = Date.now() + ui.clockOffset;
    const remainMs = Math.max(0, s.round.phaseEndsAt - nowServer);
    const remainSec = Math.ceil(remainMs / 1000);
    const totalMs = (s.prepSeconds || 60) * 1000;
    const pct = Math.max(0, Math.min(100, (remainMs / totalMs) * 100));

    const strip = document.getElementById("timer-row");
    const numEl = document.getElementById("timer-num");
    const barEl = document.getElementById("timer-bar");
    if (numEl) numEl.textContent = `${String(remainSec).padStart(2, "0")}s`;
    if (barEl) barEl.style.width = `${pct}%`;
    if (strip) strip.classList.toggle("is-urgent", remainSec <= 10);
  }

  function syncReadingTimerLoop() {
    if (ui.state && ui.state.phase === "reading" && ui.state.round?.phaseEndsAt) {
      if (!ui.timerTick) ui.timerTick = setInterval(updateReadingTimerDom, 200);
      requestAnimationFrame(updateReadingTimerDom);
    } else {
      stopReadingTimerLoop();
    }
  }

  // ---------- Shared Fragments ----------

  function playerById(id) {
    return ui.state?.players.find((p) => p.id === id) || null;
  }

  function renderPhaseBar(num, roundNumber, rightHtml = "") {
    return `
      <div class="phase-bar">
        <div class="phase-chip"><span class="phase-num">${esc(num)}</span></div>
        ${rightHtml || `<span class="round-num">R${String(roundNumber).padStart(2, "0")}</span>`}
      </div>
    `;
  }

  function renderHintTags(topic, highlightReal = false) {
    if (!topic) return "";
    if (!topic.publicHints || topic.publicHints.length === 0) {
      return `<div class="tags-row"><span class="hint-tag none">${esc(t("p2.noHints"))}</span></div>`;
    }
    return `
      <div class="tags-row">
        ${topic.publicHints
          .map((h) => {
            const isReal = highlightReal && topic.realHint && h.zh === topic.realHint.zh;
            return `<span class="hint-tag${isReal ? " real" : ""}">${esc(pickLoc(h))}</span>`;
          })
          .join("")}
      </div>
    `;
  }

  function renderKofiLink() {
    return `<div class="kofi-block"><span class="kofi-prompt">${esc(t("kofi.prompt"))}</span><a class="kofi-link" href="${KOFI_URL}" target="_blank" rel="noopener noreferrer">${icon("coffee", "ic-sm")} <span>${esc(t("kofi.link"))}</span></a></div>`;
  }

  function renderAvatarStrip(s, mode) {
    return `
      <div class="ready-strip">
        ${s.players
          .map((p) => {
            const done = mode === "ack" ? p.ackedRole : p.readyReading;
            const dim = !p.inRound || !p.connected;
            return `
              <div class="ready-dot-wrap${dim ? " dim" : ""}" title="${esc(p.name)}">
                <div class="av av-${p.colorIdx % 10}">${esc(initialChar(p.name))}</div>
                ${done ? `<span class="ready-check">${icon("check", "ic-sm")}</span>` : ""}
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderSeatCard(p, opts = {}) {
    const s = ui.state;
    const isMe = p.id === s.me.id;
    const isGuesser = opts.showGuesser && s.round?.guesserId === p.id;
    const isSilenced = opts.showEnough && s.round?.enoughTargetId === p.id;
    const classes = [
      "seat",
      isMe ? "is-me" : "",
      !p.connected ? "is-offline" : "",
      opts.dimSpectator && !p.inRound ? "is-spectator" : "",
      isGuesser ? "is-guesser" : "",
      isSilenced ? "is-silenced" : ""
    ]
      .filter(Boolean)
      .join(" ");

    const canKick = opts.allowKick && s.me.isHost && !isMe;

    return `
      <div class="${classes}">
        <div class="av av-${p.colorIdx % 10}">${esc(initialChar(p.name))}</div>
        <div class="seat-info">
          <div class="seat-name">
            ${p.isHost && opts.showHost ? `<span class="crown-ic" style="display:inline-flex;">${icon("crown", "ic-sm")}</span>` : ""}
            ${isGuesser ? `<span style="color:var(--volt);display:inline-flex;">${icon("target", "ic-sm")}</span>` : ""}
            <span style="overflow:hidden;text-overflow:ellipsis;">${esc(p.name)}</span>
          </div>
          ${opts.showScore ? `<div class="seat-sub">${p.score}pt</div>` : ""}
        </div>
        ${isSilenced ? `<span class="stamp-mini">${esc(t("p3.enoughWord"))}</span>` : ""}
        ${canKick ? `<button class="seat-kick" data-kick="${esc(p.id)}" type="button" aria-label="Remove">${icon("x", "ic-sm")}</button>` : ""}
      </div>
    `;
  }

  // ---------- Views ----------

  function renderLanding() {
    stageEl.classList.remove("top-align");
    stageEl.innerHTML = `
      <div class="hero-sign">
        <h1 class="hero-en">BLUFF<br>MASTER</h1>
        <span class="hero-zh">${esc(t("landing.titleZh"))}</span>
      </div>

      <section class="glass-card stack-sm">
        <div class="input-wrap">
          <span class="input-ic">${icon("user", "ic")}</span>
          <input id="player-name-input" class="neon-input" type="text" maxlength="16"
                 placeholder="${esc(t("landing.namePlaceholder"))}" value="${esc(ui.nameDraft)}" autocomplete="nickname">
        </div>

        <button id="create-room-btn" class="btn btn-magenta" type="button">
          ${icon("plus", "ic")} ${esc(t("landing.createBtn"))}
        </button>

        ${
          ui.joinOpen
            ? `<form id="join-form" class="drawer-reveal">
                 <input id="room-code-input" class="neon-input code-input" type="text" maxlength="4"
                        placeholder="${esc(t("landing.codePlaceholder"))}" value="${esc(ui.joinCodeDraft)}"
                        autocapitalize="characters" autocomplete="off" spellcheck="false">
                 <button class="btn btn-cyan-outline" type="submit" style="width:60px;padding:0;" aria-label="${esc(t("invite.joinBtn"))}">
                   ${icon("arrowRight", "ic")}
                 </button>
               </form>`
            : `<button id="toggle-join-btn" class="btn btn-ghost" type="button">
                 ${icon("door", "ic")} ${esc(t("landing.joinToggle"))}
               </button>`
        }
      </section>
    `;

    const nameInput = document.getElementById("player-name-input");
    nameInput.addEventListener("input", () => (ui.nameDraft = nameInput.value));

    document.getElementById("create-room-btn").addEventListener("click", () => {
      createRoom(nameInput.value);
    });

    const toggleJoin = document.getElementById("toggle-join-btn");
    if (toggleJoin) {
      toggleJoin.addEventListener("click", () => {
        ui.joinOpen = true;
        renderLanding();
        const codeEl = document.getElementById("room-code-input");
        if (codeEl) codeEl.focus();
      });
    }

    const joinForm = document.getElementById("join-form");
    if (joinForm) {
      const codeInput = document.getElementById("room-code-input");
      codeInput.addEventListener("input", () => {
        const clean = normalizeCode(codeInput.value);
        codeInput.value = clean;
        ui.joinCodeDraft = clean;
      });
      joinForm.addEventListener("submit", (e) => {
        e.preventDefault();
        joinRoom(codeInput.value, nameInput.value);
      });
    }
  }

  function renderInvite() {
    stageEl.classList.remove("top-align");
    if (ui.inviteStatus === "loading") {
      stageEl.innerHTML = `<div class="code-vault"><div class="code-digits">${esc(ui.inviteCode)}</div></div>`;
      return;
    }
    if (ui.inviteStatus === "not_found") {
      stageEl.innerHTML = `
        <section class="glass-card rim-magenta stack-md" style="text-align:center;">
          <div style="font-size:20px;font-weight:900;">${esc(t("invite.notFound", { code: ui.inviteCode }))}</div>
          <button id="invite-home-btn" class="btn btn-magenta" type="button">${esc(t("invite.backHome"))}</button>
        </section>
      `;
      document.getElementById("invite-home-btn").addEventListener("click", () => {
        ui.view = "landing";
        history.replaceState(null, "", "/");
        render();
      });
      return;
    }

    const meta = ui.inviteMeta;
    const isFull = ui.inviteStatus === "full";
    const midRound = meta && meta.phase !== "lobby";

    stageEl.innerHTML = `
      <div class="hero-sign" style="padding-top:8px;">
        <h1 class="hero-en" style="font-size:32px;">BLUFF MASTER</h1>
      </div>

      <section class="glass-card rim-cyan stack-md">
        <div class="invite-head">
          <div class="invite-code">${esc(ui.inviteCode)}</div>
          <div class="invite-badges">
            ${icon("crown", "ic-sm")} <span>${esc(meta.hostName)}</span>
            <span style="opacity:0.4;">·</span>
            <span>${esc(t("invite.players", { count: meta.playerCount, max: meta.maxPlayers }))}</span>
          </div>
        </div>

        ${midRound && !isFull ? `<div class="center-dim" style="color:var(--volt);">${esc(t("invite.midRound"))}</div>` : ""}

        ${
          isFull
            ? `<div class="center-dim" style="color:#ff7ab5;font-weight:800;">${esc(t("invite.full"))}</div>
               <button id="invite-home-btn" class="btn btn-ghost btn-sm" type="button">${esc(t("invite.backHome"))}</button>`
            : `<div class="input-wrap">
                 <span class="input-ic">${icon("user", "ic")}</span>
                 <input id="invite-name-input" class="neon-input" type="text" maxlength="16"
                        placeholder="${esc(t("landing.namePlaceholder"))}" value="${esc(ui.nameDraft)}" autocomplete="nickname">
               </div>
               <button id="invite-join-btn" class="btn btn-magenta" type="button">${icon("door", "ic")} ${esc(t("invite.joinBtn"))}</button>`
        }
      </section>
    `;

    const homeBtn = document.getElementById("invite-home-btn");
    if (homeBtn) {
      homeBtn.addEventListener("click", () => {
        ui.view = "landing";
        history.replaceState(null, "", "/");
        render();
      });
    }
    const joinBtn = document.getElementById("invite-join-btn");
    if (joinBtn) {
      const nameInput = document.getElementById("invite-name-input");
      nameInput.addEventListener("input", () => (ui.nameDraft = nameInput.value));
      joinBtn.addEventListener("click", () => joinRoom(ui.inviteCode, nameInput.value));
      nameInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") joinRoom(ui.inviteCode, nameInput.value);
      });
    }
  }

  function renderLobby(s) {
    stageEl.classList.add("top-align");
    const count = s.players.length;
    const canStart = s.me.isHost && count >= 3;
    const ghostCount = Math.max(0, 3 - count);
    const diffShort = t(`lobby.diff${s.difficulty}Short`);

    stageEl.innerHTML = `
      <div class="code-vault">
        <button id="tap-copy-code" class="code-tap-btn" type="button" aria-label="Copy room code">
          <span class="code-digits">${esc(s.code)}</span>
          <span class="code-copy-ic">${icon("copy", "ic")}</span>
        </button>
        <div class="share-row">
          <button id="share-btn" class="btn btn-magenta btn-sm" type="button">${icon("share", "ic-sm")} ${esc(t("lobby.shareBtn"))}</button>
          <button id="copy-link-btn" class="btn btn-ghost btn-sm" type="button">${icon("link", "ic-sm")} ${esc(t("lobby.copyLink"))}</button>
          <button id="qr-btn" class="btn btn-ghost btn-sm" type="button">${icon("qr", "ic-sm")} ${esc(t("lobby.qrBtn"))}</button>
        </div>
      </div>

      <div class="roster-grid">
        ${s.players.map((p) => renderSeatCard(p, { showHost: true, showScore: s.roundNumber > 0, allowKick: true })).join("")}
        ${Array.from({ length: ghostCount })
          .map(() => `<div class="seat-ghost">${icon("plus", "ic")}</div>`)
          .join("")}
      </div>

      <button id="settings-toggle" class="settings-pill${s.me.isHost ? " interactive" : ""}" type="button" ${s.me.isHost ? "" : "disabled"}>
        ${icon("sliders", "ic-sm")}
        <span>${esc(diffShort)} · ${s.prepSeconds}s · ${count}/10</span>
      </button>

      ${
        ui.settingsOpen && s.me.isHost
          ? `<div class="glass-card stack-sm" style="animation:slide-fade 0.16s ease;">
               <div class="setting-row">
                 <span class="setting-label">${esc(t("lobby.hintsLabel"))}</span>
                 <div class="seg-group">
                   ${[1, 2, 3]
                     .map(
                       (d) =>
                         `<button class="seg-btn${s.difficulty === d ? " active" : ""}" data-diff="${d}" type="button">${esc(t(`lobby.diff${d}`))}</button>`
                     )
                     .join("")}
                 </div>
               </div>
               <div class="setting-row">
                 <span class="setting-label">${esc(t("lobby.timerLabel"))}</span>
                 <div class="seg-group-4">
                   ${PRESET_TIMERS.map(
                     (sec) =>
                       `<button class="seg-btn${s.prepSeconds === sec && !ui.customTimerOpen ? " active" : ""}" data-timer="${sec}" type="button">${esc(t("lobby.timerUnit", { s: sec }))}</button>`
                   ).join("")}
                   <button id="custom-timer-toggle" class="seg-btn${ui.customTimerOpen || !PRESET_TIMERS.includes(s.prepSeconds) ? " active" : ""}" type="button">${esc(t("lobby.timerCustom"))}</button>
                 </div>
                 ${
                   ui.customTimerOpen
                     ? `<form id="custom-timer-form" class="custom-timer-row">
                          <input id="custom-timer-input" class="custom-timer-input" type="number" min="15" max="300" step="1"
                                 value="${s.prepSeconds}" placeholder="${esc(t("lobby.customPlaceholder"))}">
                          <button class="btn btn-cyan-outline btn-sm" type="submit" style="width:48px;min-height:38px;padding:0;" aria-label="${esc(t("common.confirm"))}">
                            ${icon("check", "ic-sm")}
                          </button>
                        </form>`
                     : ""
                 }
               </div>
             </div>`
          : ""
      }

      ${
        s.me.isHost
          ? `<button id="start-round-btn" class="btn btn-volt" type="button" ${canStart ? "" : "disabled"}>${icon("play", "ic")} ${esc(t("lobby.startBtn"))}</button>`
          : `<div class="center-dim">${esc(t("lobby.waitHost"))}</div>`
      }
      <div class="footer-links">
        ${renderKofiLink()}
        <button id="leave-room-btn" class="subtle-link" type="button">${esc(t("common.leave"))}</button>
      </div>
    `;

    document.getElementById("tap-copy-code").addEventListener("click", () =>
      copyText(s.code, t("lobby.copiedCode", { code: s.code }))
    );
    document.getElementById("share-btn").addEventListener("click", () => shareInvite(s.code));
    document.getElementById("copy-link-btn").addEventListener("click", () =>
      copyText(inviteUrlFor(s.code), t("lobby.copiedLink"))
    );
    document.getElementById("qr-btn").addEventListener("click", () => openQrModal(s.code));

    const settingsBtn = document.getElementById("settings-toggle");
    if (settingsBtn && s.me.isHost) {
      settingsBtn.addEventListener("click", () => {
        ui.settingsOpen = !ui.settingsOpen;
        if (!ui.settingsOpen) ui.customTimerOpen = false;
        renderLobby(ui.state);
      });
    }

    stageEl.querySelectorAll("[data-diff]").forEach((btn) => {
      btn.addEventListener("click", () =>
        send({ type: "update_settings", difficulty: Number(btn.dataset.diff) })
      );
    });
    stageEl.querySelectorAll("[data-timer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.customTimerOpen = false;
        send({ type: "update_settings", prepSeconds: Number(btn.dataset.timer) });
      });
    });
    const customToggle = document.getElementById("custom-timer-toggle");
    if (customToggle) {
      customToggle.addEventListener("click", () => {
        ui.customTimerOpen = !ui.customTimerOpen;
        renderLobby(ui.state);
        if (ui.customTimerOpen) {
          const inp = document.getElementById("custom-timer-input");
          if (inp) {
            inp.focus();
            inp.select();
          }
        }
      });
    }
    const customForm = document.getElementById("custom-timer-form");
    if (customForm) {
      customForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const val = Number(document.getElementById("custom-timer-input").value);
        if (!Number.isInteger(val) || val < 15 || val > 300) {
          showErrorCode("INVALID_TIMER");
          return;
        }
        ui.customTimerOpen = false;
        send({ type: "update_settings", prepSeconds: val });
      });
    }
    stageEl.querySelectorAll("[data-kick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = playerById(btn.dataset.kick);
        if (!target) return;
        openConfirmModal(t("common.confirm"), t("lobby.kickConfirm", { name: target.name }), t("common.confirm"), () =>
          send({ type: "kick_player", targetId: target.id })
        );
      });
    });

    const startBtn = document.getElementById("start-round-btn");
    if (startBtn) startBtn.addEventListener("click", () => send({ type: "start_round" }));

    document.getElementById("leave-room-btn").addEventListener("click", () => {
      openConfirmModal(t("common.leave"), t("lobby.leaveConfirm"), t("common.leave"), () => {
        send({ type: "leave_room" });
        exitRoomLocally();
      });
    });
  }

  function renderRoles(s) {
    stageEl.classList.add("top-align");
    const role = s.me.role;
    const isAcked = s.round.ackedRoleIds.includes(s.me.id);

    if (role === "spectator") {
      stageEl.innerHTML = `
        ${renderPhaseBar("01", s.roundNumber)}
        <div class="glass-card center-dim" style="padding:28px;">${esc(t("p1.spectatorCopy"))}</div>
        ${renderAvatarStrip(s, "ack")}
      `;
      return;
    }

    stageEl.innerHTML = `
      ${renderPhaseBar("01", s.roundNumber)}

      <div id="role-flip" class="flip-scene" role="button" tabindex="0">
        <div class="flip-inner${ui.roleFlipped ? " is-flipped" : ""}">
          <div class="flip-face flip-front">
            <div class="flip-q">?</div>
            <span class="flip-tap-pill">${icon("flip", "ic-sm")} ${esc(t("p1.tapToFlip"))}</span>
          </div>
          <div class="flip-face flip-back role-${esc(role)}">
            ${roleIcon(role, "ic-role")}
            <div class="role-title">${esc(t(`role.${role}`))}</div>
            <p class="role-line">${esc(t(`p1.${role}Desc`))}</p>
          </div>
        </div>
      </div>

      ${renderAvatarStrip(s, "ack")}

      ${
        role === "guesser"
          ? `<button id="draw-topic-btn" class="btn btn-volt" type="button">${icon("cards", "ic")} ${esc(t("p1.drawBtn"))}</button>`
          : `<button id="ack-role-btn" class="btn ${isAcked ? "btn-ghost" : "btn-emerald"}" type="button" ${isAcked ? "disabled" : ""}>
               ${isAcked ? icon("check", "ic") : ""} ${esc(t(isAcked ? "p1.ackedBtn" : "p1.ackBtn"))}
             </button>
             <div class="center-dim">${esc(t("p1.waitGuesser"))}</div>`
      }
    `;

    const flipEl = document.getElementById("role-flip");
    const toggleFlip = () => {
      ui.roleFlipped = !ui.roleFlipped;
      const inner = flipEl.querySelector(".flip-inner");
      if (inner) inner.classList.toggle("is-flipped", ui.roleFlipped);
    };
    flipEl.addEventListener("click", toggleFlip);
    flipEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });

    const drawBtn = document.getElementById("draw-topic-btn");
    if (drawBtn) {
      drawBtn.addEventListener("click", () => {
        ui.roleFlipped = true;
        send({ type: "draw_topic" });
      });
    }
    const ackBtn = document.getElementById("ack-role-btn");
    if (ackBtn) ackBtn.addEventListener("click", () => send({ type: "ack_role" }));
  }

  function renderReading(s) {
    stageEl.classList.add("top-align");
    const role = s.me.role;
    const topic = s.topic;
    const isReady = s.round.readyReadingIds.includes(s.me.id);

    let rolePanelHtml = "";
    if (role === "guesser") {
      rolePanelHtml = `
        <div class="row-gap">
          <button id="reroll-btn" class="btn btn-ghost" type="button" style="flex:0.85;">${icon("refresh", "ic")} ${esc(t("p2.rerollBtn"))}</button>
          <button id="start-disc-btn" class="btn btn-volt" type="button" style="flex:1.4;">${icon("chat", "ic")} ${esc(t("p2.startDiscBtn"))}</button>
        </div>
      `;
    } else if (role === "truth" || role === "liar") {
      const isTruth = role === "truth";
      const backBody = isTruth
        ? pickLoc(topic?.desc)
        : topic?.publicHints?.length
          ? t("p2.liarBackHint")
          : t("p2.liarNoHint");
      const openCls = ui.backOpen ? (isTruth ? " truth-open" : " liar-open") : "";

      rolePanelHtml = `
        <button id="secret-drawer" class="peek-btn${openCls}" type="button">
          ${
            ui.backOpen
              ? `<span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;color:${isTruth ? "var(--emerald)" : "#ff7ab5"};">
                   ${icon(isTruth ? "shieldCheck" : "sparkles", "ic-sm")} ${esc(t(isTruth ? "p2.truthBackBtn" : "p2.liarBackBtn"))}
                 </span>
                 <span class="peek-body">${esc(backBody)}</span>`
              : `${icon(isTruth ? "lock" : "sparkles", "ic")} <span>${esc(t(isTruth ? "p2.truthBackBtn" : "p2.liarBackBtn"))}</span>`
          }
        </button>
        <button id="ready-reading-btn" class="btn ${isReady ? "btn-ghost" : "btn-emerald"}" type="button" ${isReady ? "disabled" : ""}>
          ${isReady ? icon("check", "ic") : ""} ${esc(t(isReady ? "p2.readyDone" : "p2.readyBtn"))}
        </button>
      `;
    } else {
      rolePanelHtml = `<div class="glass-card center-dim">${esc(t("p1.spectatorCopy"))}</div>`;
    }

    stageEl.innerHTML = `
      ${renderPhaseBar("02", s.roundNumber)}

      <div id="timer-row" class="timer-row">
        <span class="timer-num" id="timer-num">--s</span>
        <div class="timer-track"><div class="timer-bar" id="timer-bar" style="width:100%;"></div></div>
      </div>

      <section class="glass-card rim-cyan">
        <div class="word-display">${esc(pickLoc(topic?.word))}</div>
        ${renderHintTags(topic)}
      </section>

      ${rolePanelHtml}
      ${renderAvatarStrip(s, "ready")}
    `;

    updateReadingTimerDom();

    const drawer = document.getElementById("secret-drawer");
    if (drawer) {
      drawer.addEventListener("click", () => {
        ui.backOpen = !ui.backOpen;
        renderReading(ui.state);
      });
    }
    const rerollBtn = document.getElementById("reroll-btn");
    if (rerollBtn) rerollBtn.addEventListener("click", () => send({ type: "reroll_topic" }));
    const startDiscBtn = document.getElementById("start-disc-btn");
    if (startDiscBtn) startDiscBtn.addEventListener("click", () => send({ type: "start_discussion" }));
    const readyBtn = document.getElementById("ready-reading-btn");
    if (readyBtn) readyBtn.addEventListener("click", () => send({ type: "ready_reading" }));
  }

  function renderDiscussion(s) {
    stageEl.classList.add("top-align");
    const role = s.me.role;
    const topic = s.topic;
    const enoughTargetId = s.round.enoughTargetId;
    const enoughTarget = enoughTargetId ? playerById(enoughTargetId) : null;
    const iAmSilenced = enoughTargetId === s.me.id;

    const speakers = s.round.participantIds
      .filter((id) => id !== s.round.guesserId)
      .map((id) => playerById(id))
      .filter(Boolean);

    let buzzerHtml = "";
    if (role === "guesser") {
      if (enoughTarget) {
        buzzerHtml = `<div class="used-pill">${icon("micOff", "ic-sm")} ${esc(t("p3.enoughUsed", { name: enoughTarget.name }))}</div>`;
      } else if (!ui.buzzerOpen) {
        buzzerHtml = `
          <div class="buzzer-zone">
            <button id="open-buzzer-btn" class="buzzer-btn" type="button">
              ${icon("micOff", "ic")}
              <span>${esc(t("p3.enoughWord"))}</span>
              <span class="buzzer-once">1×</span>
            </button>
          </div>
        `;
      } else {
        const picked = ui.enoughTargetId ? playerById(ui.enoughTargetId) : null;
        buzzerHtml = `
          <div class="glass-card rim-magenta stack-sm">
            <div class="phase-bar">
              <span style="font-size:13px;font-weight:800;color:#ff86b8;display:inline-flex;align-items:center;gap:6px;">
                ${icon("micOff", "ic-sm")} ${esc(t("p3.enoughPick"))}
              </span>
              <button id="close-buzzer-btn" class="seat-kick" style="position:static;" type="button" aria-label="Close">${icon("x", "ic-sm")}</button>
            </div>
            <div class="target-chips">
              ${speakers
                .map(
                  (sp) =>
                    `<button class="target-chip${ui.enoughTargetId === sp.id ? " selected" : ""}" data-enough-target="${esc(sp.id)}" type="button">${esc(sp.name)}</button>`
                )
                .join("")}
            </div>
            ${
              picked
                ? `<button id="play-enough-btn" class="btn btn-magenta btn-sm" type="button">
                     ${icon("micOff", "ic-sm")} ${esc(t("p3.enoughConfirm", { name: picked.name }))}
                   </button>`
                : ""
            }
          </div>
        `;
      }
    } else if (enoughTarget && !iAmSilenced) {
      buzzerHtml = `<div class="used-pill">${icon("micOff", "ic-sm")} ${esc(t("p3.enoughUsed", { name: enoughTarget.name }))}</div>`;
    }

    let peekHtml = "";
    if (role === "truth" || role === "liar") {
      const isTruth = role === "truth";
      const content = isTruth
        ? pickLoc(topic?.desc)
        : topic?.publicHints?.length
          ? t("p2.liarBackHint")
          : t("p2.liarNoHint");
      peekHtml = `
        <button id="disc-peek-btn" class="settings-pill interactive" type="button">
          ${icon("eye", "ic-sm")} ${esc(t(ui.discPeekOpen ? "p3.hideBtn" : "p3.peekBtn"))}
        </button>
        ${
          ui.discPeekOpen
            ? `<div class="glass-card ${isTruth ? "rim-emerald" : "rim-magenta"}" style="font-size:15px;line-height:1.58;">${esc(content)}</div>`
            : ""
        }
      `;
    }

    stageEl.innerHTML = `
      ${renderPhaseBar("03", s.roundNumber)}

      ${
        iAmSilenced
          ? `<div class="silenced-banner">
               ${icon("micOff", "ic-lg")}
               <div class="silenced-title">${esc(t("p3.silencedTitle"))}</div>
             </div>`
          : ""
      }

      <section class="glass-card">
        <div class="word-display" style="font-size:28px;">${esc(pickLoc(topic?.word))}</div>
        ${renderHintTags(topic)}
      </section>

      ${buzzerHtml}
      ${peekHtml}

      <div class="roster-grid">
        ${s.players.map((p) => renderSeatCard(p, { showGuesser: true, showEnough: true, dimSpectator: true })).join("")}
      </div>

      ${
        role === "guesser"
          ? `<button id="enter-picking-btn" class="btn btn-volt" type="button">${icon("target", "ic")} ${esc(t("p3.enterPickBtn"))}</button>`
          : `<div class="center-dim">${esc(t("p3.waitGuesser"))}</div>`
      }
    `;

    const openBuzzer = document.getElementById("open-buzzer-btn");
    if (openBuzzer) {
      openBuzzer.addEventListener("click", () => {
        ui.buzzerOpen = true;
        renderDiscussion(ui.state);
      });
    }
    const closeBuzzer = document.getElementById("close-buzzer-btn");
    if (closeBuzzer) {
      closeBuzzer.addEventListener("click", () => {
        ui.buzzerOpen = false;
        ui.enoughTargetId = null;
        renderDiscussion(ui.state);
      });
    }
    stageEl.querySelectorAll("[data-enough-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.enoughTargetId = btn.dataset.enoughTarget;
        renderDiscussion(ui.state);
      });
    });
    const playEnoughBtn = document.getElementById("play-enough-btn");
    if (playEnoughBtn) {
      playEnoughBtn.addEventListener("click", () => {
        if (!ui.enoughTargetId) return;
        send({ type: "play_enough", targetId: ui.enoughTargetId });
      });
    }
    const peekBtn = document.getElementById("disc-peek-btn");
    if (peekBtn) {
      peekBtn.addEventListener("click", () => {
        ui.discPeekOpen = !ui.discPeekOpen;
        renderDiscussion(ui.state);
      });
    }
    const pickBtn = document.getElementById("enter-picking-btn");
    if (pickBtn) pickBtn.addEventListener("click", () => send({ type: "enter_picking" }));
  }

  function renderPicking(s) {
    stageEl.classList.add("top-align");
    const role = s.me.role;
    const guesser = playerById(s.round.guesserId);
    const topic = s.topic;

    if (role !== "guesser") {
      stageEl.innerHTML = `
        ${renderPhaseBar("04", s.roundNumber)}
        <section class="glass-card">
          <div class="word-display" style="font-size:28px;">${esc(pickLoc(topic?.word))}</div>
          ${renderHintTags(topic)}
        </section>
        <div class="glass-card rim-volt center-dim" style="color:var(--volt);font-size:17px;font-weight:900;padding:24px;">
          ${esc(t("p4.waitingTitle", { name: guesser?.name || "" }))}
        </div>
      `;
      return;
    }

    const candidates = s.round.participantIds
      .filter((id) => id !== s.me.id)
      .map((id) => playerById(id))
      .filter(Boolean);
    const selected = ui.pickTargetId ? playerById(ui.pickTargetId) : null;

    stageEl.innerHTML = `
      ${renderPhaseBar("04", s.roundNumber)}
      <div style="font-size:24px;font-weight:900;color:var(--volt);text-align:center;padding:4px 0;">
        ${esc(t("p4.guesserTitle"))}
      </div>
      <div class="stack-sm">
        ${candidates
          .map(
            (p) => `
              <button class="pick-option${ui.pickTargetId === p.id ? " selected" : ""}" data-pick="${esc(p.id)}" type="button">
                <div class="av av-${p.colorIdx % 10}">${esc(initialChar(p.name))}</div>
                <span style="font-size:16px;font-weight:800;">${esc(p.name)}</span>
                ${s.round.enoughTargetId === p.id ? `<span class="role-pill liar">${esc(t("p3.enoughWord"))}</span>` : ""}
                <span class="pick-ring">${ui.pickTargetId === p.id ? icon("check", "ic-sm") : ""}</span>
              </button>
            `
          )
          .join("")}
      </div>
      <button id="submit-pick-btn" class="btn btn-magenta" type="button" ${selected ? "" : "disabled"}>
        ${icon("check", "ic")} ${esc(selected ? t("p4.lockBtn", { name: selected.name }) : t("p4.pickPrompt"))}
      </button>
    `;

    stageEl.querySelectorAll("[data-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.pickTargetId = btn.dataset.pick;
        renderPicking(ui.state);
      });
    });
    document.getElementById("submit-pick-btn").addEventListener("click", () => {
      if (!ui.pickTargetId) return;
      send({ type: "submit_pick", targetId: ui.pickTargetId });
    });
  }

  function renderReveal(s) {
    stageEl.classList.add("top-align");
    const rev = s.reveal;
    const topic = s.topic;
    const truthWon = rev.outcome === "truth_found";
    const ranked = [...s.players].sort((a, b) => b.score - a.score || a.joinedAt - b.joinedAt);

    stageEl.innerHTML = `
      ${renderPhaseBar("05", s.roundNumber)}

      <div class="outcome-banner ${truthWon ? "truth-won" : "bluff-won"}">
        ${icon(truthWon ? "trophy" : "mask", "ic")}
        <span>${esc(t(truthWon ? "p5.truthFound" : "p5.bluffWon"))}</span>
      </div>

      <section class="glass-card rim-emerald stack-xs">
        <div class="word-display" style="font-size:26px;">${esc(pickLoc(topic?.word))}</div>
        ${renderHintTags(topic, true)}
        <p style="font-size:14px;line-height:1.58;color:rgba(255,255,255,0.9);margin-top:8px;">${esc(pickLoc(topic?.desc))}</p>
      </section>

      <div class="stack-xs">
        ${ranked
          .map((p, idx) => {
            const pRole = rev.roles[p.id];
            const delta = rev.scoreDeltas[p.id] || 0;
            const isPicked = rev.pickedPlayerId === p.id;
            const isEnough = s.round?.enoughTargetId === p.id;
            return `
              <div class="score-row${isPicked ? " is-picked" : ""}">
                <div class="av av-${p.colorIdx % 10}">${esc(initialChar(p.name))}</div>
                <div class="seat-info">
                  <div class="seat-name">
                    ${idx === 0 && p.score > 0 ? `<span class="crown-ic" style="display:inline-flex;">${icon("crown", "ic-sm")}</span>` : ""}
                    <span>${esc(p.name)}</span>
                  </div>
                  <div class="seat-sub" style="flex-wrap:wrap;gap:4px;">
                    ${pRole ? `<span class="role-pill ${pRole}">${roleIcon(pRole, "ic-sm")} ${esc(t(`role.${pRole}`))}</span>` : `<span class="role-pill spec">${esc(t("role.spectator"))}</span>`}
                    ${isPicked ? `<span class="role-pill picked">${esc(t("p5.pickedBadge"))}</span>` : ""}
                    ${isEnough ? `<span class="role-pill liar">${esc(t("p5.enoughBadge"))}</span>` : ""}
                  </div>
                </div>
                <div class="score-nums">
                  <div class="score-total">${p.score}</div>
                  ${delta > 0 ? `<div class="score-delta">+${delta}</div>` : ""}
                </div>
              </div>
            `;
          })
          .join("")}
      </div>

      ${
        s.me.isHost
          ? `<div class="row-gap">
               <button id="back-lobby-btn" class="btn btn-ghost btn-sm" type="button" style="flex:0.7;">${esc(t("p5.backLobbyBtn"))}</button>
               <button id="next-round-btn" class="btn btn-volt" type="button" style="flex:1.5;" ${s.players.length >= 3 ? "" : "disabled"}>
                 ${icon("play", "ic")} ${esc(t("p5.nextRoundBtn"))}
               </button>
             </div>`
          : `<div class="center-dim">${esc(t("p5.waitHostNext"))}</div>`
      }

      <div class="footer-links">
        ${renderKofiLink()}
      </div>
    `;

    const nextBtn = document.getElementById("next-round-btn");
    if (nextBtn) nextBtn.addEventListener("click", () => send({ type: "next_round" }));
    const lobbyBtn = document.getElementById("back-lobby-btn");
    if (lobbyBtn) lobbyBtn.addEventListener("click", () => send({ type: "return_lobby" }));
  }

  function render() {
    updateHeader();
    if (ui.view === "invite") {
      renderInvite();
      return;
    }
    if (ui.view === "room" && ui.state) {
      switch (ui.state.phase) {
        case "lobby": return renderLobby(ui.state);
        case "roles": return renderRoles(ui.state);
        case "reading": return renderReading(ui.state);
        case "discussion": return renderDiscussion(ui.state);
        case "picking": return renderPicking(ui.state);
        case "reveal": return renderReveal(ui.state);
      }
    }
    renderLanding();
  }

  // ---------- Global Events ----------

  document.getElementById("lang-btn").addEventListener("click", () => {
    toggleLang();
    render();
  });
  document.getElementById("rules-btn").addEventListener("click", openRulesModal);
  document.getElementById("room-pill").addEventListener("click", () => {
    if (ui.state?.code) openQrModal(ui.state.code);
  });
  document.getElementById("brand-btn").addEventListener("click", () => {
    if (ui.view === "room") {
      openConfirmModal(t("common.leave"), t("lobby.leaveConfirm"), t("common.leave"), () => {
        send({ type: "leave_room" });
        exitRoomLocally();
      });
    } else {
      ui.view = "landing";
      ui.joinOpen = false;
      history.replaceState(null, "", "/");
      render();
    }
  });
  document.getElementById("modal-close").addEventListener("click", closeModal);
  modalBackdropEl.addEventListener("click", (e) => {
    if (e.target === modalBackdropEl) closeModal();
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && ui.session && ui.view === "room" && ui.wsStatus !== "open") {
      connectWs();
    }
  });

  // ---------- Boot ----------

  async function boot() {
    setLang(window.I18N.getLang());

    const pathMatch = window.location.pathname.match(/^\/r\/([^/]+)\/?$/i);
    const queryRoom = new URLSearchParams(window.location.search).get("room");
    const targetCode = normalizeCode(pathMatch ? decodeURIComponent(pathMatch[1]) : queryRoom);
    const saved = loadSession();

    if (targetCode) {
      if (saved && saved.code === targetCode) {
        const ok = await joinRoom(saved.code, saved.name, saved);
        if (ok) return;
        saveSession(null);
      }
      await loadInviteMeta(targetCode);
      return;
    }

    if (saved) {
      const ok = await joinRoom(saved.code, saved.name, saved);
      if (ok) return;
      saveSession(null);
    }

    ui.view = "landing";
    render();
  }

  boot();
})();
