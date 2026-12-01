/* UI: login, kid home, quiz → results → review → teach → practice → climb, summary, parent view. */
(function () {
  const app = document.getElementById("app");
  const E = K.engine;
  const UI = { kidId: null, sel: null, parentTab: null, parentSubject: "math", parentFilter: "all" };

  const kid = () => K.state.settings.kids.find(k => k.id === UI.kidId);
  const kd = () => K.kidData(K.state, UI.kidId);
  const $ = s => app.querySelector(s);
  const $$ = s => [...app.querySelectorAll(s)];
  const on = (sel, ev, fn) => $$(sel).forEach(el => el.addEventListener(ev, fn));
  function render(html) { clearInterval(UI.mockIv); K.plan.clearTimer(); K.voice.stop(); if (K.tutor) K.tutor.close(); UI.chatCtx = null; app.innerHTML = html; window.scrollTo(0, 0); prefetchPage(); }
  /* Leave session screens: stop counting active time. */
  function idle() { K.plan.setWork(null); UI.sessNow = null; }
  const logEv = (ev, d) => K.logEvent(UI.kidId, ev, d);
  const FRAMED = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
  /* In-page replacements for alert/confirm (blocked in some embedded viewers). */
  function toast(msg) {
    const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
  }
  function ask(msg, yes = "Yes") {
    return new Promise(res => {
      const o = document.createElement("div"); o.className = "modal";
      o.innerHTML = `<div class="card"><p>${K.esc(msg)}</p><div class="row"><button class="btn ghost" data-a="0">Cancel</button><button class="btn primary" data-a="1">${K.esc(yes)}</button></div></div>`;
      o.addEventListener("click", e => { const a = e.target.dataset && e.target.dataset.a; if (a != null) { o.remove(); res(a === "1"); } });
      document.body.appendChild(o);
    });
  }
  const strip = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/\{\{\s*(-?\d+)?\s*(-?\d+)\/(\d+)\s*\}\}/g, (m, w, n, d) => (w ? w + " " : "") + n + "/" + d).replace(/\s+/g, " ").trim();
  const fmtDate = t => new Date(t).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  const gradeName = g => g === 0 ? "K" : "Grade " + g;
  const skillName = (subject, id) => { const s = KIDS_BANK.skill(subject, id); return s ? s.name : id; };

  function loading(msg) {
    render(`<div class="center-screen"><div class="spinner"></div><p class="muted">${K.esc(msg)}</p></div>`);
  }
  function errorScreen(msg, back) {
    render(`<div class="center-screen"><div class="big-emoji">😕</div><p>${K.esc(msg)}</p><button class="btn primary" id="back">OK</button></div>`);
    on("#back", "click", back);
  }

  /* ================= cloud sync badge ================= */
  function syncBadge() {
    if (!K.sync.enabled()) return `<span class="sync-badge error" id="syncbadge" title="This computer is not connected to cloud sync">⚠️ Not saving to cloud</span>`;
    const s = K.sync.status;
    const label = s.state === "ok" ? "☁️ Saved" : s.state === "syncing" ? "☁️ Saving…" : s.state === "error" ? "⚠️ Not saved to cloud" : "☁️";
    return `<span class="sync-badge ${s.state}" id="syncbadge" title="${K.esc(s.msg || "")}">${label}</span>`;
  }
  K.onSyncStatus = () => { const b = document.getElementById("syncbadge"); if (b) b.outerHTML = syncBadge(); const r = document.getElementById("cloudres"); if (r) r.innerHTML = cloudStatusText(); };
  function cloudStatusText() {
    const s = K.sync.status;
    if (!K.sync.enabled()) return "Cloud sync is off on this device.";
    if (s.state === "ok") return `✅ Synced ${new Date(s.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`;
    if (s.state === "syncing") return "⏳ Syncing…";
    if (s.state === "error") return "❌ " + K.esc(s.msg);
    return "";
  }

  /* ================= PIN pad ================= */
  function pinPad({ title, avatar, onOk, onCancel }) {
    let pin = "";
    const draw = (shake) => {
      render(`<div class="center-screen pin-screen">
        ${avatar ? `<div class="big-emoji">${avatar}</div>` : ""}
        <h2>${K.esc(title)}</h2>
        <div class="pin-dots ${shake ? "shake" : ""}">${[0, 1, 2, 3].map(i => `<span class="${i < pin.length ? "on" : ""}"></span>`).join("")}</div>
        <div class="pinpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map(k => k === "" ? "<span></span>" : `<button class="key" data-k="${k}">${k}</button>`).join("")}</div>
        <button class="btn link" id="cancel">← Back</button></div>`);
      on(".key", "click", e => press(e.currentTarget.dataset.k));
      on("#cancel", "click", onCancel);
    };
    const press = k => {
      if (k === "⌫") pin = pin.slice(0, -1);
      else if (pin.length < 4) pin += k;
      if (pin.length === 4) {
        if (onOk(pin)) return;
        pin = ""; draw(true); return;
      }
      draw(false);
    };
    draw(false);
  }

  /* ================= Login ================= */
  function login() {
    UI.kidId = null;
    const kids = K.state.settings.kids;
    render(`<div class="login">
      <h1 class="brand">Learning Quest <span>✨</span></h1>
      <p class="muted">Who's learning today?</p>
      <div class="kid-cards">${kids.map(k => `<button class="kid-card" data-kid="${k.id}">
        <span class="avatar">${k.avatar}</span><span class="name">${K.esc(k.name)}</span><span class="sub">${gradeName(k.grade)}</span></button>`).join("")}</div>
      <button class="btn link" id="parent">👪 Parent view</button>
    </div>`);
    on(".kid-card", "click", e => {
      const k = kids.find(x => x.id === e.currentTarget.dataset.kid);
      pinPad({
        title: `Hi ${k.name}! Enter your PIN`, avatar: k.avatar, onCancel: login,
        onOk: p => {
          if (p !== String(k.pin)) return false;
          UI.kidId = k.id;
          logEv("login", { name: k.name });
          if (!K.sync.enabled() && !UI.offlineOk) { cloudGate(home); return true; }
          if (K.sync.enabled()) {
            loading("Getting your latest progress…");
            Promise.race([K.sync.now(), new Promise(r => setTimeout(r, 8000))]).finally(home);
          } else home();
          return true;
        },
      });
    });
    on("#parent", "click", () => pinPad({
      title: "Parent PIN", avatar: "👪", onCancel: login,
      onOk: p => { if (p !== String(K.state.settings.parentPin)) return false; UI.parentTab = K.state.settings.kids[0].id; parentOpen(); return true; },
    }));
  }

  /* ================= Cloud gate: every device must save to the cloud =================
     who: "start" (app opened), "kid" (kid logged in), "parent" (parent view).
     On the Learning Quest server: family PIN -> 6-digit code emailed to the parent -> this device is approved for good.
     On the legacy GitHub copy: paste a setup link or GitHub token. */
  function cloudGate(cont, who = "kid") {
    idle();
    const api = K.sync.mode() === "api";
    const what = /iPad|iPhone|Android/i.test(navigator.userAgent) ? "device" : "computer";
    const bottom = `<hr>
      <div class="row">${who === "start" ? `<button class="btn ghost" id="gateskip">Not now</button>` : `<button class="btn ghost" id="gatelogout">← Back</button>`}
        ${who === "kid" ? `<button class="btn ghost" id="gateoff">Continue offline (parent PIN)</button>` : who === "parent" ? `<button class="btn ghost" id="gateoff">View this device only</button>` : ""}</div>
      ${who === "kid" ? `<p class="small muted">Offline work stays only on this device and parents can't see it.</p>` : ""}`;
    if (api) {
      render(`<div class="page narrow"><div class="card">
        <div class="big-emoji">👪🔐</div>
        <h2>Connect this ${what}</h2>
        <p>Done once per ${what}: we email a code to your parent, and typing it here connects this ${what} for good. After that it shares the same progress and settings as every other device.</p>
        <div id="step1">
          ${(K.sync.health() || {}).pin ? `<label class="full">Family PIN <input id="gatepin" type="password" inputmode="numeric" autocomplete="off" placeholder="family PIN"></label>` : ""}
          <label class="full">Name for this ${what} <input id="gatename" maxlength="40" placeholder="e.g. Evie's laptop" value="${K.esc(guessDeviceName())}"></label>
          <div class="row"><button class="btn primary big" id="gatego">📧 Email a code to my parent</button></div>
        </div>
        <div id="step2" class="hidden">
          <p>📧 We emailed an 8-character code to <b id="sentto"></b>. It works for 10 minutes.</p>
          <label class="full">Code <input id="gatecode" autocomplete="one-time-code" autocapitalize="characters" spellcheck="false" maxlength="9" placeholder="ABCD-2345" style="text-transform:uppercase;letter-spacing:2px"></label>
          <div class="row"><button class="btn ghost" id="gateagain">Start over</button><button class="btn primary big" id="gateok">Connect</button></div>
        </div>
        <p id="gateres" class="small"></p>
        ${bottom}
      </div></div>`);
      let challenge = null;
      const res = t => { $("#gateres").textContent = t; };
      const step1 = async () => {
        const pin = $("#gatepin") ? $("#gatepin").value.trim() : "";
        if ($("#gatepin") && !pin) return;
        $("#gatego").disabled = true; res("⏳ Sending a code…");
        try {
          const j = await K.sync.startSignIn(pin, $("#gatename").value.trim() || guessDeviceName());
          challenge = j.challenge;
          $("#sentto").textContent = j.sentTo || "the parent's email";
          $("#step1").classList.add("hidden"); $("#step2").classList.remove("hidden"); res("");
          $("#gatecode").focus();
        } catch (e) { res("❌ " + e.message); $("#gatego").disabled = false; }
      };
      const step2 = async () => {
        const code = $("#gatecode").value.toUpperCase().replace(/[^A-Z0-9]/g, "");
        if (code.length !== 8) return res("Enter the 8 letters and numbers from the email.");
        $("#gateok").disabled = true; res("⏳ Connecting…");
        try {
          await K.sync.finishSignIn(challenge, code);
          res("⏳ Syncing progress…");
          await K.sync.now();
          toast("✅ Connected! This device now shares progress with all the others.");
          cont();
        } catch (e) { res("❌ " + e.message); $("#gateok").disabled = false; }
      };
      on("#gatego", "click", step1);
      on("#gateok", "click", step2);
      on("#gateagain", "click", () => cloudGate(cont, who));
      if ($("#gatepin")) $("#gatepin").addEventListener("keydown", e => { if (e.key === "Enter") step1(); });
      $("#gatecode").addEventListener("keydown", e => { if (e.key === "Enter") step2(); });
      ($("#gatepin") || $("#gatego")).focus();
    } else {
      render(`<div class="page narrow"><div class="card">
        <div class="big-emoji">☁️⚠️</div>
        <h2>This ${what} isn't saving to the cloud</h2>
        <p>Progress made here stays only on this ${what}. Parents can't see it, and it can be lost if the browser is cleared.</p>
        <p><b>Parent:</b> paste a setup link (Parent view → Settings → Cloud sync → Copy setup link on a connected computer) or a GitHub token.</p>
        <label class="full">Setup link or token <input id="gatein" autocomplete="off" placeholder="https://…#cloud=…  or  github_pat_…"></label>
        <div class="row"><button class="btn primary" id="gatego">Connect</button></div>
        <p id="gateres" class="small"></p>
        ${bottom}
      </div></div>`);
      on("#gatego", "click", async () => {
        if (!K.sync.applySetup($("#gatein").value)) { $("#gateres").textContent = "❌ That isn't a setup link or GitHub token."; return; }
        $("#gateres").textContent = "⏳ Connecting and uploading progress…";
        await K.sync.now();
        if (K.sync.status.state === "ok") { toast("Connected! Progress is saved to the cloud."); cont(); }
        else $("#gateres").textContent = "❌ " + (K.sync.status.msg || "Could not connect.");
      });
    }
    on("#gatelogout", "click", login);
    on("#gateskip", "click", () => { UI.skipGate = true; cont(); });
    on("#gateoff", "click", () => {
      if (who === "parent") { UI.parentOffline = true; return cont(); }
      const kidId = UI.kidId;
      pinPad({ title: "Parent PIN to continue offline", avatar: "👪", onCancel: () => cloudGate(cont, who),
        onOk: p => { if (p !== String(K.state.settings.parentPin)) return false; UI.kidId = kidId; UI.offlineOk = true; K.logEvent(kidId, "offline-ok"); cont(); return true; } });
    });
  }
  function guessDeviceName() {
    const ua = navigator.userAgent;
    const kind = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? "iPad" : /iPhone/.test(ua) ? "iPhone" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows PC" : /Mac/.test(ua) ? "Mac" : "Device";
    const browser = /Edg\//.test(ua) ? "Edge" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : /Firefox\//.test(ua) ? "Firefox" : "";
    return (kind + (browser ? " · " + browser : "")).slice(0, 40);
  }
  K.onSignedOut = () => { toast("This device was signed out of the cloud."); };

  /* ================= Kid home ================= */
  function home() {
    idle();
    const k = kid(), d = kd();
    if (UI.prefetched !== UI.kidId && K.ai.prefetchCatalog) {        // once per login: top up offline questions from the catalog
      UI.prefetched = UI.kidId;
      K.ai.prefetchCatalog(UI.kidId).catch(e => K.report("ai", "Catalog prefetch failed: " + e.message));
    }
    const cyc = K.state.settings.flow !== "free";
    const cards = Object.entries(K.SUBJECTS).map(([sid, s]) => {
      const act = E.activeSession(d, sid);
      const stats = Object.values(K.skillStats(d, sid));
      const strong = stats.filter(x => x.status === "strong" || x.status === "improved").length;
      const needs = stats.filter(x => x.status === "needs").length;
      const t = K.plan.today(k, d, sid);
      const ds = cyc ? K.plan.describe(K.plan.nextModule(d, UI.kidId, sid)) : null;
      const due = E.dueReviews(d, sid).length;
      return `<div class="subject-col"><button class="subject-card" data-subject="${sid}" style="--c:${s.color}">
        <span class="icon">${s.icon}</span><span class="title">${s.name}</span>
        ${t.goal ? `<span class="goalbar" title="Today's goal"><span style="width:${Math.round(t.pct * 100)}%"></span></span>` : ""}
        <span class="meta small">${t.goal ? (t.met ? `✅ Today's goal done! (${t.min} min)` : `Today: <b>${t.min}</b> of ${t.goal} min`) : `As time permits${t.min ? ` · ${t.min} min today` : ""}`}</span>
        <span class="meta">${cyc ? `<b class="pill">${act ? "▶ " : ""}${ds.icon} ${act ? "Continue" : "Next"}: ${K.esc(ds.label)}</b>` : act ? `<b class="pill">▶ Continue (${gradeName(act.rounds[act.roundIdx].grade)})</b>` : "Start a new mission"}</span>
        ${s.levels && (sid === "math" || sid === "ela") && K.mastery.on() ? masteryBar(d, sid, true) : ""}
        ${s.levels && !((sid === "math" || sid === "ela") && K.mastery.on()) ? `<span class="meta small">Level: ${K.levelName(sid, K.state.settings.autoLevel === false ? kid().subjects[sid].start : E.kidLevel(d, UI.kidId, sid))} · ${strong} skills strong${needs ? ` · ${needs} to work on` : ""}</span>` : ""}
        ${sid === "cs" && K.csa.enabledFor(k) ? `<span class="meta"><b class="pill">🏫 Open the CS Academy</b></span>` : ""}
        ${sid === "cs" ? `<span class="meta small">🤖 Robot level ${K.cs.robotLevel(d)} · 🐍 ${K.cs.pySolved(d).size} challenges solved</span>` : ""}
        ${sid === "write" ? `<span class="meta small">${K.writing.history(d).length} answers written</span>` : ""}</button>
        ${sid === "comp" ? contestCountdown() : ""}
        ${sid === "comp" && !act ? `<div class="cs-quick">${Object.entries(K.MOCKS).map(([mk, M]) => `<button class="btn small" data-mock="${mk}" title="${K.esc(M.note)}">${M.icon} ${K.esc(M.name)}</button>`).join("")}</div>` : ""}
        ${sid === "cs" && !act && !K.csa.enabledFor(k) ? `<div class="cs-quick"><button class="btn small" data-csgo="robot">🤖 Robots</button><button class="btn small" data-csgo="test">🧠 Quiz</button><button class="btn small" data-csgo="python">🐍 Python</button></div>` : ""}
        ${!act && !cyc && E.trainingSkills(d, UI.kidId, sid).length ? `<button class="btn train-btn" data-train="${sid}" style="--c:${s.color}">${due ? `🔁 ${due} review${due > 1 ? "s" : ""} due · ` : ""}🎯 Train my weak spots</button>` : ""}
      </div>`;
    }).join("");
    render(`<div class="page">
      <header class="kidbar"><span class="who"><span class="avatar sm">${k.avatar}</span> ${K.esc(k.name)}</span>
        <span class="stars">⭐ ${d.stars}</span>${syncBadge()}<button class="btn small ghost" id="logout">Log out</button></header>
      ${K.sync.enabled() ? "" : `<div class="callout warn-banner">⚠️ This computer is <b>not saving to the cloud</b>. Ask a parent to connect it (Parent view → Settings → Cloud sync).</div>`}
      <h2 class="greet">What do you want to work on?</h2>
      <div class="subject-cards">${cards}</div>
      ${K.state.settings.calendarKids !== false ? `<div class="card"><h3>📅 My practice calendar</h3>${K.plan.calendarHTML(k, d, UI.calOff || 0)}</div>` : ""}
    </div>`);
    on("#logout", "click", () => { logEv("logout"); login(); });
    on("[data-cal]", "click", e => { UI.calOff = +e.currentTarget.dataset.cal; home(); });
    on(".subject-card", "click", e => { const sid = e.currentTarget.dataset.subject; if (sid === "cs" && K.csa.enabledFor(k)) return K.csa.hub(); openSubject(sid); });
    on("[data-write]", "click", () => startWriting());
    on("[data-csgo]", "click", e => startModule("cs", { kind: e.currentTarget.dataset.csgo, subject: "cs" }));
    on("[data-mock]", "click", e => startMock(e.currentTarget.dataset.mock));
    on("[data-train]", "click", e => {
      const subject = e.currentTarget.dataset.train;
      const skills = E.trainingSkills(d, UI.kidId, subject);
      render(`<div class="page narrow"><div class="card mission">
        <div class="big-emoji">🎯</div><h2>Training time!</h2>
        <p>Let's practice ${skills.length} skill${skills.length > 1 ? "s" : ""} you're still working on:</p>
        <ul class="skill-list">${skills.map(s2 => `<li>${K.esc(skillName(subject, s2))}</li>`).join("")}</ul>
        <p class="muted small">Reviews are a quick check. New skills get the full path: warm-up, lesson, worked examples, try it together, then practice until you get ${K.state.settings.masteryStreak || 3} in a row.</p>
        <div class="row"><button class="btn ghost" id="back">← Back</button><button class="btn primary big" id="go">Let's train! 💪</button></div>
      </div></div>`);
      on("#back", "click", home);
      on("#go", "click", () => { const s2 = E.newTrainSession(d, UI.kidId, subject, skills); s2.starsStart = d.stars; K.save(); logEv("start", { s: subject, kind: "train", sess: s2.id }); run(s2); });
    });
  }

  /* 📝 Mock contest: rules screen, then one clock for the whole contest. */
  function startMock(kind) {
    const M = K.MOCKS[kind], d = kd();
    const act = E.activeSession(d, "comp");
    if (act) return run(act);
    render(`<div class="page narrow"><div class="card mission">
      <div class="big-emoji">${M.icon}</div><h2>${K.esc(M.name)}</h2>
      <p>${K.esc(M.note)}. ${M.points ? "Harder problems are worth more points." : "Write your answers like on the real contest."}</p>
      <ul class="small"><li>One clock for the whole contest — it keeps running even if you pause.</li><li>No hints during the contest. Skip a problem and come back? Not here — answer each one, then move on (like a real meet).</li>
        <li>Afterwards you'll see every solution and learn the strategies you missed.</li></ul>
      <p class="small muted">These are original practice problems in the contest's style, at your level.</p>
      <div class="row"><button class="btn ghost" id="back">← Back</button><button class="btn primary big" id="go">Start the clock ⏱</button></div></div></div>`);
    on("#back", "click", home);
    on("#go", "click", () => {
      const s = E.newMockSession(d, UI.kidId, kind);
      if (!s) { toast("Not enough contest problems at this level yet."); return home(); }
      s.starsStart = d.stars; K.save();
      logEv("start", { s: "comp", kind: "mock-" + kind, sess: s.id });
      run(s);
    });
  }
  function mockClock(round, n) {
    const bar = app.querySelector(".page .topbar"); if (!bar) return;
    const M = K.MOCKS[round.mock.kind];
    const pill = document.createElement("span"); pill.className = "qtimer"; pill.title = "Time left for the whole contest";
    bar.insertBefore(pill, bar.querySelector("#speak, #pause, #chat") || null);
    if (M.perProblem && M.perProblem[n]) { const tip = document.createElement("span"); tip.className = "count"; tip.textContent = `suggested ${M.perProblem[n]} min`; bar.insertBefore(tip, pill); }
    const show = () => {
      const left = Math.max(0, Math.ceil((round.mock.endsAt - Date.now()) / 1000));
      pill.textContent = `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")} left`;
      pill.classList.toggle("low", left <= 120);
      if (left <= 0) { clearInterval(UI.mockIv); run(UI.sessNow); }
    };
    show(); UI.mockIv = setInterval(show, 1000);
  }

  function contestCountdown() {
    const list = (K.state.settings.contests || []).filter(c => c.date).map(c => Object.assign({}, c, { days: Math.ceil((new Date(c.date + "T09:00:00") - Date.now()) / 864e5) })).filter(c => c.days >= 0).sort((a, b) => a.days - b.days);
    if (!list.length) return `<span class="meta small muted">📅 Add contest dates in Parent view → Settings</span>`;
    return `<span class="meta small">📅 ${list.slice(0, 3).map(c => `${K.esc(c.name)} ${c.days === 0 ? "<b>today!</b>" : `in <b>${c.days}</b> day${c.days === 1 ? "" : "s"}`}`).join(" · ")}</span>`;
  }

  /* Start the module the cycle picked (or continue the active session). */
  async function startModule(subject, mod) {
    const d = kd();
    if (mod.kind === "continue") return run(mod.sess);
    let sess;
    if (mod.kind === "write") return startWriting();
    if (mod.kind === "robot" || mod.kind === "python") { const s = K.cs.newSession(d, UI.kidId, mod.kind); s.starsStart = d.stars; logEv("start", { s: "cs", kind: mod.kind, sess: s.id }); return run(s); }
    if (mod.kind === "done") return home();
    if (mod.kind === "mastery") { sess = E.newMasterySession(d, UI.kidId, subject); if (!sess) return moduleIntro(subject); }
    else if (mod.kind === "test") sess = E.newSession(d, UI.kidId, subject);
    else if (mod.kind === "fix" && subject === "write") {
      const h = K.writing.reviewCandidate(d);
      if (!h) return startWriting();
      sess = K.writing.newReviewSession(d, UI.kidId, h);
      Object.assign(sess.rounds[0].w, { coach: K.coach.build(h.text, h.prompt, h.a.text, h.a.score), coachFor: h.idx, step: "coach-lesson" });
      K.save();
    }
    else if (mod.kind === "fix") { sess = E.newFixSession(d, UI.kidId, subject); if (!sess) return moduleIntro(subject); }
    else if (mod.kind === "cover") { sess = E.newCoverSession(d, UI.kidId, subject); if (!sess) return moduleIntro(subject); }
    else { sess = E.newTrainSession(d, UI.kidId, subject, mod.skills); sess.module = mod.kind; }
    sess.starsStart = d.stars;
    K.save();
    logEv("start", { s: subject, kind: mod.kind, sess: sess.id });
    run(sess);
  }

  /* Cycle mode: one card that explains where the kid is in the cycle and starts the next module. */
  function moduleIntro(subject) {
    const d = kd(), k = kid();
    const mod = K.plan.nextModule(d, UI.kidId, subject);
    if (mod.kind === "continue") return run(mod.sess);
    const ds = K.plan.describe(mod);
    const t = K.plan.today(k, d, subject);
    const mm = (subject === "math" || subject === "ela") && K.mastery.on();
    const stages = subject === "cs" ? [["test", "🧠 Check-up"], ["teach", "📖 Learn"], ["train", "🎯 Train"], ["robot", "🤖 Robots"], ["python", "🐍 Python"]]
      : subject === "write" ? [] : mm ? [["test", "🧭 Placement (monthly)"], ["mastery", "🌱 Today's skills"], ["teach", "📖 Learn"], ["train", "🎯 Extra practice"]]
      : [["fix", "🔁 Review"], ["cover", "🗺️ Check"], ["test", "🧭 Test"], ["analysis", "🔍 Analysis"], ["teach", "📖 Learn"], ["train", "🎯 Train"]];
    const here = mod.kind === "review" ? "fix" : mod.kind;
    render(`<div class="page narrow"><div class="card mission">
      <div class="big-emoji">${ds.icon}</div>
      <h2>Next: ${K.esc(ds.label)}</h2>
      <p>${K.esc(ds.desc)}</p>
      ${mod.skills ? `<ul class="skill-list">${mod.skills.map(s2 => `<li>${K.esc(skillName(subject, s2))}</li>`).join("")}</ul>` : ""}
      ${mm ? masteryBar(d, subject) : ""}
      <div class="cycle ${stages.length ? "" : "hidden"}">${stages.map(([key, label]) => `<span class="${key === here ? "now" : ""}">${label}</span>`).join("<i>→</i>")}</div>
      <p class="muted small">Today: ${t.min} of ${t.goal} min${t.met ? " — goal done! 🎉" : ""}. You can press Pause any time — your progress is saved.</p>
      <div class="row"><button class="btn ghost" id="back">← Back</button>${mod.kind === "done" ? "" : `<button class="btn primary big" id="go">Start! 🚀</button>`}</div>
    </div></div>`);
    on("#back", "click", home);
    on("#go", "click", () => startModule(subject, mod));
  }
  /* 🌱 "Grade 5 math: 12 of 36 skills learned" bar */
  function masteryBar(d, subject, small) {
    const g = K.mastery.workingGrade(d, UI.kidId, subject), gp = K.mastery.gradeProgress(d, UI.kidId, subject, g);
    const pct = Math.round(gp.pct * 100), mpct = gp.total ? Math.round(gp.mastered / gp.total * 100) : 0;
    return `<div class="mbar ${small ? "small" : ""}"><span>${gradeName(g)} ${K.esc(K.SUBJECTS[subject].name)}: <b>${gp.mastered + gp.learned} of ${gp.total}</b> skills learned${gp.mastered ? ` · ${gp.mastered} mastered 🏆` : ""}</span>
      <span class="goalbar"><span style="width:${pct}%"></span><i style="width:${mpct}%"></i></span></div>`;
  }

  function openSubject(subject) {
    const d = kd();
    const act = E.activeSession(d, subject);
    if (act) return run(act);
    if (K.state.settings.flow !== "free") return moduleIntro(subject);
    const cfg = kid().subjects[subject];
    if (!KIDS_BANK.grades(subject).length && !K.ai.ready()) return errorScreen("No questions are loaded for this subject yet.", home);
    const level = K.state.settings.autoLevel === false ? cfg.start : E.kidLevel(d, UI.kidId, subject);
    render(`<div class="page narrow">
      <div class="card mission">
        <div class="big-emoji">${K.SUBJECTS[subject].icon}</div>
        <h2>Today's ${K.SUBJECTS[subject].name} Mission</h2>
        ${K.state.settings.testMode === "classic" ? `<ol class="steps">
          <li><b>Check-up:</b> about ${K.state.settings.testLength} questions at ${gradeName(level)}${level > cfg.start ? " — your level! ⭐" : ""}. Do your best — no hints in this part!</li>
          <li><b>Learn:</b> we'll look at anything you missed and learn it together.</li>
          <li><b>Practice:</b> a few questions to lock it in.</li>
          <li><b>Level up:</b> try harder questions from the next grades! ⬆️</li>
        </ol>` : `<ol class="steps">
          <li><b>Explorer test:</b> in each area, the questions get harder — a grade at a time — until we find what's tricky for you. There's no set number of questions. No hints in this part!</li>
          <li><b>Learn:</b> we'll look at what you missed and learn it together.</li>
          <li><b>Practice:</b> a few questions to lock it in.</li>
        </ol>`}
        <p class="muted small">You can press Pause any time — your progress is saved.</p>
        <div class="row"><button class="btn ghost" id="back">← Back</button><button class="btn primary big" id="go">Start! 🚀</button></div>
      </div></div>`);
    on("#back", "click", home);
    on("#go", "click", () => {
      const s = E.newSession(d, UI.kidId, subject);
      s.starsStart = d.stars;
      K.save();
      logEv("start", { s: subject, kind: "test", sess: s.id });
      run(s);
    });
  }

  /* ================= Session router ================= */
  function run(sess) {
    if (sess.status === "done") return summary(sess);
    const round = sess.rounds[sess.roundIdx];
    UI.sessNow = sess;
    K.kidNow = UI.kidId; K.screenNow = `${sess.subject}/${round.kind}/${round.phase}${round.teachStep && round.phase === "teach" ? "/" + round.teachStep : ""}`;
    K.plan.setWork({ kidId: UI.kidId, subject: sess.subject, sess });
    const sig = [sess.id, round.phase, round.teachStep, round.teachIdx, round.w && round.w.step, round.w && round.w.idx].join("|");
    if (sig !== UI.lastSig) { UI.lastSig = sig; logEv("screen", { s: sess.subject, sess: sess.id, kind: round.kind, ph: round.phase, step: (round.w && round.w.step) || round.teachStep, skill: round.missedSkills && round.missedSkills[round.teachIdx] }); }
    if (sess.cs) return K.cs.run(sess);
    if (sess.writing) return writingScreen(sess);
    ({ quiz: quiz, results: results, review: review, teach: teach, next: nextLevel })[round.phase](sess);
  }

  function roundTitle(round) {
    if (round.kind === "train") return "Training 🎯";
    if (round.kind === "mastery") return "Today's skills 🌱";
    if (round.kind === "explore") return "Explorer test 🧭";
    return round.kind === "check" ? `${gradeName(round.grade)} Check-up` : `${gradeName(round.grade)} Challenge ⬆️`;
  }

  /* ================= Question rendering ================= */
  function questionHTML(item, { review } = {}) {
    const d = kd();
    const p = item.passage ? E.getPassage(d, item.passage) : null;
    const untrusted = !!item.ai;
    let answer = "";
    if (item.type === "mc" || item.type === "multi") {
      answer = `<div class="choices ${item.type}">${item.choices.map((c, i) => `<button class="choice" data-i="${i}" ${review ? "disabled" : ""}>
        <span class="letter">${item.type === "multi" ? "☐" : String.fromCharCode(65 + i)}</span><span class="ctext">${K.html(c, untrusted)}</span></button>`).join("")}</div>`;
      if (item.type === "multi" && !/select/i.test(item.stem)) answer = `<p class="muted small">Select all that apply.</p>` + answer;
    } else {
      answer = `<div class="numeric">
        <input id="numIn" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer" ${review ? "disabled" : ""}>
        ${review ? "" : `<div class="keypad">${["7", "8", "9", "/", "4", "5", "6", ".", "1", "2", "3", "−", "0", "space", "⌫"].map(k => `<button class="nkey ${k === "space" ? "wide" : ""}" data-k="${k}">${k === "space" ? "space (mixed #)" : k}</button>`).join("")}</div>`}
        <p class="muted small">Fractions like 3/4, mixed numbers like 2 1/2, or decimals.</p></div>`;
    }
    const conv = K.conversionsFor(item);
    const chart = conv.length && !review ? `<details class="refsheet"><summary>📏 Conversion chart</summary>
      <div class="ref-groups">${conv.map(c => `<div><b>${K.esc(c.name)}</b><ul>${c.rows.map(r => `<li>${K.esc(r)}</li>`).join("")}</ul></div>`).join("")}</div></details>` : "";
    const q = `<div class="question"><div class="stem">${K.html(item.stem, untrusted)}</div>${chart}${answer}</div>`;
    if (!p) return `<div class="qwrap">${q}</div>`;
    const p2 = item.passage2 ? E.getPassage(d, item.passage2) : null;
    const one = x => `<h3>${K.esc(x.title)}</h3>${x.author && x.author !== "Original" ? `<p class="muted small">${K.esc(x.author)}</p>` : ""}<div class="ptext ${x.genre}">${K.html(x.html, !!x.ai)}</div>`;
    return `<div class="qwrap has-passage">
      <div class="passage">${one(p)}${p2 ? `<hr class="pair-sep"><p class="muted small">Passage 2</p>${one(p2)}` : ""}</div>
      ${q}</div>`;
  }

  function bindAnswer(item, onChange) {
    UI.sel = item.type === "multi" ? [] : null;
    if (item.type === "mc") {
      on(".choice", "click", e => {
        $$(".choice").forEach(b => b.classList.remove("selected"));
        e.currentTarget.classList.add("selected");
        UI.sel = +e.currentTarget.dataset.i; onChange();
      });
    } else if (item.type === "multi") {
      on(".choice", "click", e => {
        const i = +e.currentTarget.dataset.i;
        const b = e.currentTarget;
        if (UI.sel.includes(i)) { UI.sel = UI.sel.filter(x => x !== i); b.classList.remove("selected"); b.querySelector(".letter").textContent = "☐"; }
        else { UI.sel.push(i); b.classList.add("selected"); b.querySelector(".letter").textContent = "☑"; }
        onChange();
      });
    } else {
      const inp = $("#numIn");
      const upd = () => { UI.sel = inp.value.trim() || null; onChange(); };
      inp.addEventListener("input", upd);
      inp.addEventListener("keydown", e => { if (e.key === "Enter") { const s = $("#submit"); if (s && !s.disabled) s.click(); } });
      on(".nkey", "click", e => {
        const k = e.currentTarget.dataset.k;
        if (k === "⌫") inp.value = inp.value.slice(0, -1);
        else if (k === "space") inp.value += " ";
        else if (k === "−") inp.value += "-";
        else inp.value += k;
        upd();
      });
    }
  }

  function canSubmit(item) {
    if (UI.locked) return false;
    if (item.type === "multi") return UI.sel && UI.sel.length >= 1;
    if (item.type === "numeric") return UI.sel != null && K.parseNum(UI.sel) != null;
    return UI.sel != null;
  }

  /* Marks choices green/red and returns a feedback block. */
  function markAnswer(item, given) {
    if (item.type === "mc" || item.type === "multi") {
      const correct = item.type === "mc" ? [item.answer] : item.answer;
      const chosen = item.type === "mc" ? [given] : (given || []);
      $$(".choice").forEach(b => {
        const i = +b.dataset.i;
        b.disabled = true;
        if (correct.includes(i)) b.classList.add("right");
        else if (chosen.includes(i)) b.classList.add("wrong");
        if (chosen.includes(i)) b.classList.add("selected");
      });
    } else {
      const inp = $("#numIn");
      if (inp) { inp.value = given || ""; inp.disabled = true; inp.classList.add(K.isCorrect(item, given) ? "right" : "wrong"); }
      const kp = $(".keypad"); if (kp) kp.remove();
    }
  }

  function whyBlock(item, given) {
    const untrusted = !!item.ai;
    const parts = [];
    if (item.type === "mc" && item.why && item.why[given]) parts.push(K.html(item.why[given], untrusted));
    if (item.type === "multi" && item.why) {
      (given || []).filter(i => !item.answer.includes(i)).forEach(i => item.why[i] && parts.push(`<b>${K.html(item.choices[i], untrusted)}:</b> ${K.html(item.why[i], untrusted)}`));
      item.answer.filter(i => !(given || []).includes(i)).forEach(i => parts.push(`You missed <b>${K.html(item.choices[i], untrusted)}</b> — that one is also correct.`));
    }
    if (item.type === "numeric") parts.push(`You entered <b>${K.esc(given)}</b>, but the answer is <b>${K.html(K.correctText(item))}</b>.`);
    return parts.length ? `<div class="why"><h4>🤔 Why your answer isn't right</h4>${parts.map(p => `<p>${p}</p>`).join("")}</div>` : "";
  }

  function explainBlock(item) {
    return `<div class="explain"><h4>💡 How to solve it</h4>${K.html(item.explain, !!item.ai)}
      <p class="answer-line">Correct answer: <b>${K.html(K.correctText(item), !!item.ai)}</b></p></div>`;
  }

  /* ================= "Set it up first" + tutor chat ================= */
  function qPrep(sess, item, mode) {
    UI.locked = false; UI.setupStatus = null; UI.chatUsed = false;
    const upd = () => { const b = $("#submit"); if (b) b.disabled = !canSubmit(item); };
    K.setup.attach({ kd: kd(), item, subject: sess.subject, mode, root: app, onLock: l => { UI.locked = l; upd(); }, onDone: st => { UI.setupStatus = st; } });
    setChat(sess, item, mode === "test" ? "test" : "before");
  }
  const qMeta = () => ({ setup: UI.setupStatus, chat: UI.chatUsed });

  function tutorOn(mode) {
    const t = K.state.settings.tutor || {};
    return K.ai.ready() && t.enabled !== false && (mode !== "test" || t.inTests !== false);
  }
  function chatBtn() { return `<button class="btn small ghost" id="chat" title="Talk it through" aria-label="Talk it through" hidden>💬</button>`; }
  const talkBtn = () => UI.chatCtx ? `<button class="btn ghost" data-chat>💬 Talk it through</button>` : "";
  app.addEventListener("click", e => { if (e.target.closest && e.target.closest("#chat, [data-chat]") && UI.chatCtx) K.tutor.open(UI.chatCtx); });

  function itemContext(sess, item, mode, given) {
    const d = kd();
    const p = item.passage ? E.getPassage(d, item.passage) : null;
    const p2 = item.passage2 ? E.getPassage(d, item.passage2) : null;
    let c = "";
    if (p) c += `Passage "${p.title}":\n${strip(p.html).slice(0, 7000)}\n\n`;
    if (p2) c += `Passage 2 "${p2.title}":\n${strip(p2.html).slice(0, 5000)}\n\n`;
    c += `Question: ${strip(item.stem)}\n`;
    if (item.choices) c += `Choices: ${item.choices.map((x, i) => `(${String.fromCharCode(65 + i)}) ${strip(x)}`).join("  ")}\n`;
    const bm = KIDS_BANK.benchmark(sess.subject, item.standard);
    if (bm) c += `Benchmark: ${item.standard} - ${bm}\n`;
    const su = (d.aiSetups || {})[item.id];
    if (mode === "before") c += `\n(SECRET - never tell the student before they answer) Correct answer: ${strip(K.correctText(item))}. Solution notes: ${strip(item.explain).slice(0, 1200)}${su && su.applicable ? ` Correct setup: ${strip(su.choices[su.answer])}` : ""}\n`;
    if (mode === "after") {
      c += `\nStudent's answer: ${strip(K.answerText(item, given))} (${K.isCorrect(item, given) ? "correct" : "incorrect"})\nCorrect answer: ${strip(K.correctText(item))}\nSolution: ${strip(item.explain).slice(0, 1500)}\n`;
      if (item.type === "mc" && item.why && item.why[given]) c += `Why their choice is wrong: ${strip(item.why[given])}\n`;
    }
    return c;
  }
  function setChat(sess, item, mode, given) {
    const b = $("#chat");
    if (!tutorOn(mode)) { UI.chatCtx = null; K.tutor.close(); if (b) b.hidden = true; return; }
    const ela = sess.subject === "ela";
    const right = mode === "after" && K.isCorrect(item, given);
    const t = {
      test: ["This is a test question, so I can't help solve it, but I can explain what it's asking or what a word means. What's confusing?", ["What is this question asking?", "What does a word mean?"]],
      before: ["Hi! What part is tricky? Tell me what you're thinking so far.", ela ? ["What is this asking?", "Where in the passage should I look?", "What does a word mean?"] : ["Where do I start?", "What is this asking?", "Help me set it up"]],
      after: right ? ["Nice work! Can you tell me how you figured it out?", ["Why is that the answer?", "Explain it another way", "Give me one like it to try"]]
        : ["Let's figure it out together. What were you thinking when you chose your answer?", ["Why is my answer wrong?", "Explain it another way", "Give me one like it to try"]],
    }[mode];
    UI.chatCtx = {
      key: sess.id + "|" + item.id, kd: kd(), subject: sess.subject, sessId: sess.id, itemId: item.id, skill: item.skill, mode,
      gradeLabel: KIDS_BANK.gradeLabel(sess.subject, item.grade || K.gradeOf(item.standard) || 5),
      context: itemContext(sess, item, mode, given), opener: t[0], chips: t[1],
      onKidMessage: () => { if (mode !== "after") UI.chatUsed = true; },
    };
    if (b) b.hidden = false;
    K.tutor.update(UI.chatCtx);
  }
  function setLessonChat(sess, skill, key, text) {
    const b = $("#chat");
    if (!tutorOn("lesson")) { if (b) b.hidden = true; return; }
    UI.chatCtx = {
      key: sess.id + "|lesson|" + skill + "|" + key, kd: kd(), subject: sess.subject, sessId: sess.id, skill, mode: "lesson",
      gradeLabel: KIDS_BANK.gradeLabel(sess.subject, K.gradeOf(skill) || sess.rounds[sess.roundIdx].grade),
      context: `Skill: ${skillName(sess.subject, skill)} (${skill})\n${strip(text).slice(0, 6000)}`,
      opener: "Any questions about this? Ask me anything, or say \"quiz me\"!", chips: ["Explain it another way", "Give me an example", "Quiz me!"],
    };
    if (b) b.hidden = false;
  }

  /* Feedback after a checked question (warm-up, guided, practice). */
  function feedbackHTML(item, given, resp, goodTitle, badTitle, extra = "") {
    let note = "";
    if (resp.setup === "shown" && resp.ok) note = `<div class="callout">📝 Right answer! But we had to show you the setup, so this one doesn't count yet. Next time, set it up yourself first.</div>`;
    else if (resp.setup && resp.setup !== "shown" && !resp.ok) note = `<div class="callout hint">📝 Your setup was right ✅. The slip happened while calculating, so redo the math carefully, step by step.</div>`;
    if (resp.correct) return `<div class="feedback good"><h3>${goodTitle}</h3><details><summary>See the explanation</summary>${K.html(item.explain, !!item.ai)}</details></div>`;
    if (resp.ok) return `<div class="feedback bad"><h3>Right answer, but the setup needed help.</h3>${note}${explainBlock(item)}${extra}</div>`;
    return `<div class="feedback bad"><h3>${badTitle}</h3>${note}${whyBlock(item, given)}${explainBlock(item)}${extra}</div>`;
  }

  function pauseBtn() { return `<button class="btn small ghost" id="pause">⏸ Pause</button>`; }
  function bindPause() { on("#pause", "click", () => { K.save(); home(); }); }

  /* ================= Quiz ================= */
  async function quiz(sess) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    if (E.partOver(sess)) return partBreak(sess);
    if (round.mock && round.phase === "quiz") {
      if (!round.mock.endsAt) { round.mock.endsAt = Date.now() + round.mock.minutes * 60e3; K.save(); }
      if (Date.now() >= round.mock.endsAt) {                       // time's up: the rest count as not answered
        for (let g = 0; g < 30 && round.phase === "quiz"; g++) { const id = await E.nextQuestion(sess, kd()); if (!id) break; E.answerQuiz(sess, kd(), null, { timeout: true }); }
        toast("⏰ Time's up!");
        return run(sess);
      }
    }
    let id;
    try {
      if (!round.current && !KIDS_BANK.has(sess.subject, round.grade) && !round.aiPlan) loading(`Creating ${gradeName(round.grade)} questions just for you…`);
      id = await E.nextQuestion(sess, d);
    } catch (e) {
      return errorScreen("Couldn't create questions: " + e.message, () => { round.length = round.responses.length; round.phase = "results"; if (!round.length) { sess.rounds.pop(); sess.roundIdx--; sess.rounds[sess.roundIdx].phase = "next"; } K.save(); run(sess); });
    }
    if (!id) {
      if (round.phase === "quiz" && round.kind !== "explore") { round.phase = "results"; round.missedSkills = [...new Set(round.responses.filter(r => !r.correct).map(r => r.skill))]; K.save(); }
      return run(sess);
    }
    const item = E.getItem(d, id);
    const n = round.responses.length;
    let header;
    if (round.kind === "explore") {
      const sts = round.ex.strands, cur = sts.find(x => !x.done) || sts[sts.length - 1];
      const doneN = sts.filter(x => x.done).length;
      const pi = E.partInfo(sess);
      header = `<header class="topbar"><span class="rtitle">🧭 Part ${pi.part} · ${K.esc(cur.name)} · ${gradeName(cur.grade)}</span>
        <div class="progress" title="Areas finished"><div style="width:${(doneN / sts.length) * 100}%"></div></div>
        <span class="count">Area ${Math.min(doneN + 1, sts.length)} of ${sts.length} · Q${n + 1} · ⏱ ${Math.ceil(pi.left / 60)} min left</span>${chatBtn()}${speakBtn()}${pauseBtn()}</header>`;
    } else {
      header = `<header class="topbar"><span class="rtitle">${roundTitle(round)}</span>
        <div class="progress"><div style="width:${(n / round.length) * 100}%"></div></div>
        <span class="count">${n + 1} / ${round.length}</span>${chatBtn()}${speakBtn()}${pauseBtn()}</header>`;
    }
    render(`<div class="page quiz">
      ${header}
      ${questionHTML(item)}
      <div class="actions"><button class="btn primary big" id="submit" disabled>Submit ✓</button></div>
    </div>`);
    bindPause();
    bindAnswer(item, () => { $("#submit").disabled = !canSubmit(item); });
    qPrep(sess, item, "test");
    K.setup.prefetch(d, E.upcomingItems(sess, d, 6), sess.subject);
    const prev = round.responses.length ? E.getItem(d, round.responses[round.responses.length - 1].itemId) : null;
    if (round.mock) mockClock(round, n);
    K.plan.startTimer(round.mock ? 0 : K.plan.seconds(item, { newPassage: item.passage && (!prev || prev.passage !== item.passage) }), () => {
      E.answerQuiz(sess, d, null, { timeout: true });
      logEv("timeout", { s: sess.subject, sess: sess.id, item: item.id, ph: "test" });
      toast("⏰ Moved on to the next question.");
      run(sess);
    }, item.id);
    on("#submit", "click", () => {
      if (!canSubmit(item)) return;
      K.plan.clearTimer();
      E.answerQuiz(sess, d, UI.sel, qMeta());
      $("#submit").disabled = true;
      app.querySelector(".quiz").classList.add("fade-out");
      setTimeout(() => run(sess), 180);
    });
  }

  /* ================= Explorer: end of a part ================= */
  function partBreak(sess) {
    const round = sess.rounds[sess.roundIdx];
    const pi = E.partInfo(sess);
    if (UI.lastPartLog !== sess.id + pi.part) { UI.lastPartLog = sess.id + pi.part; logEv("part-done", { s: sess.subject, sess: sess.id, part: pi.part, min: Math.round(pi.sec / 60), q: pi.asked }); K.save(); }
    render(`<div class="page narrow"><div class="card results">
      <div class="big-emoji">🏁</div>
      <h2>Part ${pi.part} done — great focus!</h2>
      <p>You've worked about ${Math.round(pi.sec / 60)} minutes and answered ${pi.asked} questions so far. Here's your map so far:</p>
      <div style="overflow-x:auto"><table class="data wide"><thead><tr><th>Area</th><th>Passed up to</th><th>Where it got tricky</th><th>Missed</th></tr></thead>
        <tbody>${strandRows(sess.subject, round)}</tbody></table></div>
      <p class="muted">Take a break! Part ${pi.part + 1} picks up right where you left off.</p>
      <div class="row"><button class="btn ghost" id="home">Take a break 🏠</button><button class="btn primary big" id="go">Start Part ${pi.part + 1} →</button></div>
    </div></div>`);
    on("#home", "click", home);
    on("#go", "click", () => { E.startNextPart(sess); logEv("part-start", { s: sess.subject, sess: sess.id, part: pi.part + 1 }); run(sess); });
  }

  /* ================= Results ================= */
  function results(sess) {
    const round = sess.rounds[sess.roundIdx];
    const { n, c, pct } = E.score({ responses: round.responses.filter(r => r.phase === "test") });
    const starsN = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.4 ? 1 : 0;
    const msg = pct >= 0.9 ? "Amazing work! 🎉" : pct >= 0.7 ? "Great job! 💪" : pct >= 0.5 ? "Nice effort! Let's make it even better." : round.kind === "climb" ? "That was tough stuff — above your grade! Let's learn it." : "Good try! Let's learn from these together.";
    const missed = round.missedSkills;
    if (round.kind === "explore") return exploreResults(sess, round, n, c);
    const mLines = round.kind === "mastery" ? `<ul class="mout">${K.mastery.outcomes(kd(), sess.subject, round).map(o => `<li><span>${o.icon}</span><span><b>${K.esc(o.name)}</b><br><span class="small muted">${o.ok}/${o.n} right · ${K.esc(o.msg)}</span></span></li>`).join("")}</ul>${masteryBar(kd(), sess.subject)}` : "";
    const mockLine = round.mock ? (() => { const ms = E.mockScore(round), M = K.MOCKS[round.mock.kind]; return `<p><b>${K.esc(M.name)}:</b> ${ms.right} of ${ms.n} correct${ms.points != null ? ` · <b>${ms.points}</b> of ${ms.max} points` : ""}</p>`; })() : "";
    render(`<div class="page narrow"><div class="card results">
      <p class="muted">${roundTitle(round)} complete</p>
      <div class="score">${c} <span>/ ${n}</span></div>
      <div class="bigstars">${"⭐".repeat(starsN)}${"☆".repeat(3 - starsN)}</div>
      ${mockLine}
      <h2>${msg}</h2>${mLines}
      ${missed.length ? `<p>Let's dig into the ${round.responses.filter(r => r.phase === "test" && !r.correct).length} question(s) you missed, covering:</p>
        <ul class="skill-list">${missed.map(s => `<li>${K.esc(skillName(sess.subject, s))}</li>`).join("")}</ul>` : `<p>You didn't miss a single one! 🏆</p>`}
      <div class="row"><button class="btn primary big" id="go">${missed.length ? "Review my mistakes →" : "Keep going →"}</button></div>
    </div></div>`);
    on("#go", "click", () => {
      round.phase = missed.length ? "review" : "next";
      round.reviewIdx = 0;
      K.save(); run(sess);
    });
  }

  /* Explorer results: where each area topped out. */
  function hasStrand(subject, g, code) {
    return KIDS_BANK.itemsForGrade(subject, g).some(i => subject === "math" ? String(i.standard).split(".")[2] === code : (code === "READ" ? !!i.passage : !i.passage));
  }
  function strandRows(subject, round) {
    return round.ex.strands.map(st => {
      const top = st.passed.length ? Math.max(...st.passed) : null;
      const stop = st.failedAt;
      const verdict = !st.done && round.phase === "quiz" ? `⏳ testing ${gradeName(st.grade)}` : st.unfinished ? "⏸ not finished" : stop ? `stopped at ${gradeName(stop)}` : top ? (hasStrand(subject, top + 1, st.code) && top + 1 <= round.ex.max ? "🏆 nothing tricky yet!" : "🏆 finished this area") : "";
      const missed = [...new Set(st.missed)].map(code => KIDS_BANK.benchmark(subject, code) || code);
      return `<tr><td><b>${K.esc(st.name)}</b></td><td>${top ? `✅ ${gradeName(top)}` : "—"}</td><td>${verdict}</td><td class="small">${missed.slice(0, 4).map(K.esc).join("; ")}${missed.length > 4 ? "…" : ""}</td></tr>`;
    }).join("");
  }
  function exploreResults(sess, round, n, c) {
    const missed = round.missedSkills;
    const extra = new Set(round.responses.filter(r => r.phase === "test" && !r.correct).map(r => r.skill)).size - missed.length;
    render(`<div class="page narrow"><div class="card results">
      <p class="muted">Explorer test complete · ${c} of ${n} right</p>
      <div class="big-emoji">🧭</div>
      <h2>Here's your map!</h2>
      <div style="overflow-x:auto"><table class="data wide"><thead><tr><th>Area</th><th>Passed up to</th><th>Where it got tricky</th><th>Missed</th></tr></thead>
        <tbody>${strandRows(sess.subject, round)}</tbody></table></div>
      ${missed.length ? `<p>Next: let's learn ${missed.length} skill${missed.length > 1 ? "s" : ""}, starting with the most important:</p>
        <ul class="skill-list">${missed.map(s2 => `<li>${K.esc(skillName(sess.subject, s2))}</li>`).join("")}</ul>
        ${extra > 0 ? `<p class="muted small">${extra} more will be waiting in 🎯 Train my weak spots.</p>` : ""}` : `<p>You didn't miss a single one! 🏆</p>`}
      <div class="row"><button class="btn primary big" id="go">${missed.length ? "Review my mistakes →" : "Finish →"}</button></div>
    </div></div>`);
    on("#go", "click", () => {
      round.phase = missed.length ? "review" : "next";
      round.reviewIdx = 0;
      K.save(); run(sess);
    });
  }

  /* ================= Review missed ================= */
  function review(sess) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    const wrong = round.responses.filter(r => r.phase === "test" && !r.correct && (round.kind !== "explore" || round.missedSkills.includes(r.skill)));
    const i = Math.min(round.reviewIdx || 0, wrong.length - 1);
    const r = wrong[i];
    const item = E.getItem(d, r.itemId);
    render(`<div class="page review">
      <header class="topbar"><span class="rtitle">Reviewing mistakes</span>
        <div class="progress"><div style="width:${((i + 1) / wrong.length) * 100}%"></div></div>
        <span class="count">${i + 1} / ${wrong.length}</span>${speakBtn()}${pauseBtn()}</header>
      <p class="skill-tag">${K.esc(skillName(sess.subject, r.skill))}${KIDS_BANK.benchmark(sess.subject, r.standard) && KIDS_BANK.benchmark(sess.subject, r.standard) !== skillName(sess.subject, r.skill) ? " · " + K.esc(KIDS_BANK.benchmark(sess.subject, r.standard)) : ""}</p>
      ${questionHTML(item, { review: true })}
      ${whyBlock(item, r.given)}
      ${explainBlock(item)}
      <div class="actions"><button class="btn ghost" id="prev" ${i === 0 ? "disabled" : ""}>← Back</button>
        <button class="btn primary big" id="next">${i + 1 < wrong.length ? "Next mistake →" : "Start learning 🎓"}</button></div>
    </div>`);
    markAnswer(item, r.given);
    bindPause();
    on("#prev", "click", () => { round.reviewIdx = i - 1; K.save(); review(sess); });
    on("#next", "click", () => {
      if (i + 1 < wrong.length) { round.reviewIdx = i + 1; K.save(); return review(sess); }
      round.phase = "teach"; round.teachIdx = 0; round.teachStep = "lesson"; K.save(); run(sess);
    });
  }

  /* ================= Teach: the learning path =================
     start -> Foundation warm-up -> Lesson -> Worked examples -> Try it together -> Practice to mastery -> result */
  const STEPS = [["foundation", "Warm-up"], ["lesson", "Lesson"], ["examples", "Examples"], ["guided", "Try it together"], ["practice", "Practice"]];
  function stepper(round, skill) {
    if (E.isReview(round, skill) && (round.teachStep === "practice" || round.teachStep === "result")) return `<div class="stepper"><span class="now">🔁 Quick review</span></div>`;
    const curStep = round.teachStep === "result" ? "practice" : round.teachStep;
    const idx = STEPS.findIndex(x => x[0] === curStep);
    return `<div class="stepper">${STEPS.map(([k, label], i) => `<span class="${i < idx ? "done" : i === idx ? "now" : ""}">${i < idx ? "✓ " : ""}${label}</span>`).join("")}</div>`;
  }
  function teachHeader(sess, round, skill, right = "") {
    return `<header class="topbar"><span class="rtitle">${round.kind === "train" ? "Training" : "Learning"} ${round.teachIdx + 1} of ${round.missedSkills.length}: ${K.esc(skillName(sess.subject, skill))}</span>${right}${chatBtn()}${speakBtn()}${pauseBtn()}</header>${stepper(round, skill)}`;
  }

  async function getLesson(sess, skill) {
    const d = kd();
    let l = KIDS_BANK.lesson(sess.subject, skill) || d.aiLessons[skill];
    if (!l && K.sync.mode() === "api" && K.sync.enabled()) {          // a lesson written overnight for the catalog
      try { const j = await K.sync.api(`lessons?subject=${encodeURIComponent(sess.subject)}&skill=${encodeURIComponent(skill)}`); if (j.lesson) { l = d.aiLessons[skill] = j.lesson; K.save(); } } catch (e) {}
    }
    if (!l && K.ai.ready()) {
      try { loading("Getting your lesson ready…"); l = await K.ai.generateLesson(d, sess.subject, K.gradeOf(skill) || sess.rounds[sess.roundIdx].grade, skill); } catch (e) { console.warn(e); }
    }
    if (!l) {
      const round = sess.rounds[sess.roundIdx];
      const its = round.responses.filter(r => r.skill === skill && !r.correct).map(r => E.getItem(d, r.itemId)).filter(Boolean);
      l = { title: skillName(sess.subject, skill), bigIdea: (KIDS_BANK.skill(sess.subject, skill) || {}).desc || "", html: its.map(it => `<div class="mini">${K.html(it.explain, !!it.ai)}</div>`).join(""), example: null, tips: [], ai: true };
    }
    return l;
  }

  async function teach(sess) {
    const round = sess.rounds[sess.roundIdx];
    if (round.teachIdx >= round.missedSkills.length) { round.phase = "next"; K.save(); return run(sess); }
    const skill = round.missedSkills[round.teachIdx];
    switch (round.teachStep) {
      case "foundation": return foundationStep(sess);
      case "lesson": return lessonStep(sess);
      case "examples": return examplesStep(sess);
      case "guided": return guidedStep(sess);
      case "practice": return practice(sess);
      case "result": return practiceResult(sess);
      default:
        if (E.isReview(round, skill)) { loading("Getting your review ready…"); await E.startPractice(sess, kd()); return practice(sess); }
        E.startFoundation(sess, kd());
        return teach(sess);
    }
  }

  /* --- one question with instant feedback (used by warm-up and guided steps) --- */
  function stepQuestion(sess, { item, title, intro, phase, showHint, onDone }) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    const skill = round.missedSkills[round.teachIdx];
    const steps = item.steps || [];
    render(`<div class="page practice">
      ${teachHeader(sess, round, skill, `<span class="count">${K.esc(title)}</span>`)}
      ${intro ? `<div class="callout">${intro}</div>` : ""}
      ${questionHTML(item)}
      ${showHint && item.hint ? `<div class="callout hint">💭 ${K.html(item.hint, !!item.ai)}</div>` : ""}
      ${showHint ? `<ol class="ex-steps guided-steps">${steps.map(s2 => `<li class="hidden">${K.html(s2, !!item.ai)}</li>`).join("")}</ol>` : ""}
      <div id="fb"></div>
      <div class="actions">${showHint ? `<button class="btn ghost" id="nextstep">🪜 Show me ${steps.length ? "the next step" : "how"}</button>` : item.hint ? `<button class="btn ghost" id="hint">💭 Hint</button>` : ""}<button class="btn primary big" id="submit" disabled>Check ✓</button></div>
    </div>`);
    bindPause();
    bindAnswer(item, () => { const b = $("#submit"); if (b) b.disabled = !canSubmit(item); });
    qPrep(sess, item, phase);
    on("#hint", "click", e => { $("#fb").innerHTML = `<div class="callout hint">💭 ${K.html(item.hint, !!item.ai)}</div>`; e.currentTarget.remove(); });
    on("#nextstep", "click", e => {
      const next = app.querySelector(".guided-steps li.hidden");
      if (next) next.classList.remove("hidden");
      else { $("#fb").innerHTML = `<div class="explain"><h4>💡 How to solve it</h4>${K.html(item.explain, !!item.ai)}</div>`; }
      if (!app.querySelector(".guided-steps li.hidden") && steps.length) e.currentTarget.textContent = "💡 Show the full explanation";
    });
    const submit = timeout => {
      const given = timeout ? null : UI.sel;
      if (!timeout && !canSubmit(item)) return;
      K.plan.clearTimer();
      const resp = E.answerStep(sess, d, item.id, given, phase, timeout ? { timeout: true } : qMeta());
      if (timeout) logEv("timeout", { s: sess.subject, sess: sess.id, item: item.id, ph: phase });
      markAnswer(item, given);
      setChat(sess, item, "after", given);
      $("#fb").innerHTML = timeout ? `<div class="feedback bad"><h3>⏰ Time's up — here's how to solve it.</h3>${explainBlock(item)}</div>` : feedbackHTML(item, given, resp, "🎉 Correct!", "Not quite — let's see why.");
      $(".actions").innerHTML = `${talkBtn()}<button class="btn primary big" id="next">Next →</button>`;
      on("#next", "click", onDone);
      $("#fb").scrollIntoView({ behavior: "smooth", block: "start" });
    };
    on("#submit", "click", () => submit(false));
    K.plan.startTimer(K.plan.seconds(item, { newPassage: !!item.passage, guided: phase === "guided" }), () => submit(true), item.id);
  }

  function foundationStep(sess) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    const f = round.found;
    if (!f || f.idx >= f.items.length) { E.finishFoundation(sess); return lessonStep(sess); }
    const item = E.getItem(d, f.items[f.idx]);
    K.setup.prefetch(d, f.items.slice(f.idx + 1).map(id => E.getItem(d, id)), sess.subject);
    stepQuestion(sess, {
      item, phase: "foundation", title: `Warm-up ${f.idx + 1} of ${f.items.length}`,
      intro: f.idx === 0 ? `🧱 <b>Warm-up:</b> two quick questions on the building blocks from ${gradeName(K.gradeOf(f.lower) || round.grade - 1)}. If these are shaky, we'll fix them first.` : "",
      onDone: () => { f.idx++; K.save(); foundationStep(sess); },
    });
  }

  async function lessonStep(sess) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    const skill = round.missedSkills[round.teachIdx];
    const l = await getLesson(sess, skill);
    const u = !!l.ai;
    const ex = l.example;
    const f = round.found;
    const base = f && f.weak && f.lower ? (KIDS_BANK.lesson(sess.subject, f.lower) || null) : null;
    render(`<div class="page narrow teach">
      ${teachHeader(sess, round, skill)}
      ${f && f.items.length ? `<div class="callout ${f.weak ? "" : "hint"}">${f.weak ? "🧱 The warm-up showed a shaky building block, so we'll start there." : "✅ Warm-up done — your building blocks are solid!"}</div>` : ""}
      ${base ? `<div class="card lesson foundation-lesson"><p class="skill-tag">Building block · ${gradeName(K.gradeOf(f.lower))}</p>
        <h2>${K.html(base.title)}</h2>${base.bigIdea ? `<div class="callout big-idea">💡 ${K.html(base.bigIdea)}</div>` : ""}<div class="lesson-body">${K.html(base.html)}</div></div>` : ""}
      <div class="card lesson">
        <p class="skill-tag">${K.esc(skillName(sess.subject, skill))} · ${gradeName(K.gradeOf(skill) || round.grade)}</p>
        <h2>${K.html(l.title, u)}</h2>
        ${l.bigIdea ? `<div class="callout big-idea">💡 ${K.html(l.bigIdea, u)}</div>` : ""}
        <div class="lesson-body">${K.html(l.html, u)}</div>
        ${ex ? `<div class="example"><h4>👀 Watch how it's done</h4><div class="ex-problem">${K.html(ex.problem, u)}</div>
          <ol class="ex-steps">${ex.steps.map((s2, i) => `<li class="${i === 0 ? "" : "hidden"}">${K.html(s2, u)}</li>`).join("")}</ol>
          <div class="ex-answer hidden">✅ ${K.html(ex.answer, u)}</div>
          <button class="btn small" id="step">Show next step ▶</button></div>` : ""}
        ${l.tips && l.tips.length ? `<div class="tips"><h4>⭐ Tips</h4><ul>${l.tips.map(t => `<li>${K.html(t, u)}</li>`).join("")}</ul></div>` : ""}
        <div id="ai-out"></div>
        <div class="row">
          ${K.ai.ready() && round.responses.some(x => x.skill === skill && !x.correct) ? `<button class="btn ghost" id="again">🤖 Explain my mistake another way</button>` : ""}
          <button class="btn primary big" id="go">See more examples →</button></div>
      </div></div>`);
    bindPause();
    setLessonChat(sess, skill, "lesson", `Lesson: ${l.title}\nBig idea: ${l.bigIdea || ""}\n${l.html}${ex ? `\nWorked example: ${ex.problem}\nSteps: ${ex.steps.join(" | ")}\nAnswer: ${ex.answer}` : ""}`);
    on("#step", "click", () => {
      const next = app.querySelector(".ex-steps li.hidden");
      if (next) next.classList.remove("hidden");
      if (!app.querySelector(".ex-steps li.hidden")) { $(".ex-answer").classList.remove("hidden"); $("#step").remove(); }
    });
    on("#again", "click", async e => {
      const btn = e.currentTarget; btn.disabled = true; btn.textContent = "Thinking…";
      const r = round.responses.find(x => x.skill === skill && !x.correct);
      const item = E.getItem(d, r.itemId);
      const p = item.passage ? E.getPassage(d, item.passage) : null;
      const out = $("#ai-out");
      try {
        const txt = await K.ai.explainAgain(item, r.given, p && p.html);
        if (!out.isConnected) return;          // kid moved on while the AI was thinking
        out.innerHTML = `<div class="callout ai">🤖 ${K.html(txt, true)}</div>`;
        btn.remove();
      } catch (err) {
        if (!out.isConnected) return;
        out.innerHTML = `<p class="muted">${K.esc(err.message)}</p>`; btn.disabled = false; btn.textContent = "🤖 Try again";
      }
    });
    on("#go", "click", () => { round.teachStep = "examples"; round.exIdx = 0; K.save(); examplesStep(sess); });
  }

  async function examplesStep(sess) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    const skill = round.missedSkills[round.teachIdx];
    if (!round.pack || round.pack.skill !== skill) loading("Making worked examples for you…");
    const pack = await E.teachPack(sess, d);
    const exs = pack.examples || [];
    const i = round.exIdx || 0;
    if (i >= exs.length) { round.teachStep = "guided"; round.gIdx = 0; K.save(); return guidedStep(sess); }
    const ex = exs[i];
    const last = i + 1 >= exs.length;
    let body;
    if (ex.itemId) {
      const item = E.getItem(d, ex.itemId);
      body = `${questionHTML(item, { review: true })}
        <div class="explain hidden" id="sol"><h4>💡 How to solve it</h4>${K.html(item.explain, !!item.ai)}<p class="answer-line">Answer: <b>${K.html(K.correctText(item), !!item.ai)}</b></p></div>
        <div class="row"><button class="btn small" id="reveal">Show the solution ▶</button></div>`;
    } else {
      body = `<div class="question"><div class="ex-problem">${K.html(ex.problem, true)}</div>
        <ol class="ex-steps">${(ex.steps || []).map((s2, k) => `<li class="${k === 0 ? "" : "hidden"}">${K.html(s2, true)}</li>`).join("")}</ol>
        <div class="ex-answer hidden">✅ ${K.html(ex.answer, true)}</div>
        <div class="row" style="justify-content:flex-start"><button class="btn small" id="step">Show next step ▶</button></div></div>`;
    }
    render(`<div class="page narrow teach">
      ${teachHeader(sess, round, skill, `<span class="count">Example ${i + 1} of ${exs.length}</span>`)}
      <p class="skill-tag">🔀 ${K.esc(ex.variation || "Worked example")}</p>
      ${body}
      ${last && pack.mistakes && pack.mistakes.length ? `<div class="callout"><h4>⚠️ Watch out for</h4><ul>${pack.mistakes.map(m => `<li>${K.html(m, true)}</li>`).join("")}</ul></div>` : ""}
      <div class="actions"><button class="btn ghost" id="prev" ${i === 0 ? "disabled" : ""}>← Back</button>
        <button class="btn primary big" id="next">${last ? "Try one together →" : "Next example →"}</button></div>
    </div>`);
    bindPause();
    if (ex.itemId) markAnswer(E.getItem(d, ex.itemId), null);
    { const it = ex.itemId && E.getItem(d, ex.itemId);
      setLessonChat(sess, skill, "ex" + i, it ? `Worked example question: ${it.stem}\nAnswer: ${K.correctText(it)}\nSolution: ${it.explain}` : `Worked example (${ex.variation || ""}): ${ex.problem}\nSteps: ${(ex.steps || []).join(" | ")}\nAnswer: ${ex.answer}`); }
    K.setup.prefetch(d, (pack.guided || []).map(id => E.getItem(d, id)), sess.subject);
    on("#reveal", "click", e => { $("#sol").classList.remove("hidden"); e.currentTarget.remove(); });
    on("#step", "click", () => {
      const next = app.querySelector(".ex-steps li.hidden");
      if (next) next.classList.remove("hidden");
      if (!app.querySelector(".ex-steps li.hidden")) { $(".ex-answer").classList.remove("hidden"); $("#step").remove(); }
    });
    on("#prev", "click", () => { round.exIdx = i - 1; K.save(); examplesStep(sess); });
    on("#next", "click", () => { round.exIdx = i + 1; K.save(); examplesStep(sess); });
  }

  async function guidedStep(sess) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    const pack = await E.teachPack(sess, d);
    const ids = (pack.guided || []).filter(id => E.getItem(d, id));
    const i = round.gIdx || 0;
    if (i >= ids.length) {
      loading("Picking practice questions…");
      await E.startPractice(sess, d);
      return practice(sess);
    }
    stepQuestion(sess, {
      item: E.getItem(d, ids[i]), phase: "guided", showHint: true, title: `Together ${i + 1} of ${ids.length}`,
      intro: i === 0 ? "🤝 <b>Let's try it together.</b> Use the hint and the step-by-step help as much as you like — these don't count against you." : "",
      onDone: () => { round.gIdx = i + 1; K.save(); guidedStep(sess); },
    });
  }

  function practice(sess) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    const p = round.practice;
    const need = E.masteryTarget(round, p && p.skill);
    const done = p && (p.idx >= p.items.length || (p.responses.length && p.responses[p.responses.length - 1].mastered && p.idx >= p.responses.length));
    if (!p || done) { E.finishPractice(sess, d); return practiceResult(sess); }
    const item = E.getItem(d, p.items[p.idx]);
    const streak = E.practiceStreak(p);
    const meter = Array.from({ length: need }, (_, k) => k < streak ? "🔥" : "⚪").join("");
    render(`<div class="page practice">
      ${teachHeader(sess, round, p.skill, `<span class="count" title="Get ${need} in a row">${meter}</span>`)}
      <p class="muted small">${E.isReview(round, p.skill) ? `Quick check: get ${need} in a row.` : `Get ${need} in a row to master it · question ${p.idx + 1} of up to ${p.items.length}`}</p>
      ${questionHTML(item)}
      <div id="fb"></div>
      <div class="actions">${item.hint ? `<button class="btn ghost" id="hint">💭 Hint</button>` : ""}<button class="btn primary big" id="submit" disabled>Check ✓</button></div>
    </div>`);
    bindPause();
    bindAnswer(item, () => { const b = $("#submit"); if (b) b.disabled = !canSubmit(item); });
    qPrep(sess, item, "practice");
    K.setup.prefetch(d, p.items.slice(p.idx + 1).map(id => E.getItem(d, id)), sess.subject);
    on("#hint", "click", e => { $("#fb").innerHTML = `<div class="callout hint">💭 ${K.html(item.hint, !!item.ai)}</div>`; e.currentTarget.remove(); });
    const submit = timeout => {
      const given = timeout ? null : UI.sel;
      if (!timeout && !canSubmit(item)) return;
      K.plan.clearTimer();
      const resp = E.answerPractice(sess, d, given, timeout ? { timeout: true } : qMeta());
      if (timeout) logEv("timeout", { s: sess.subject, sess: sess.id, item: item.id, ph: "practice" });
      markAnswer(item, given);
      setChat(sess, item, "after", given);
      $("#fb").innerHTML = timeout ? `<div class="feedback bad"><h3>⏰ Time's up — here's how to solve it.</h3>${explainBlock(item)}<p class="muted small">Next up: a similar question so you can try it again.</p></div>`
        : feedbackHTML(item, given, resp, resp.mastered ? "🏅 That's " + need + " in a row — mastered!" : "🎉 Correct! +2 ⭐", "Not quite — that's how we learn!", `<p class="muted small">Next up: a similar question so you can try it again.</p>`);
      $(".actions").innerHTML = `${talkBtn()}<button class="btn primary big" id="next">${resp.mastered ? "Finish →" : "Next →"}</button>`;
      on("#next", "click", () => { p.idx++; K.save(); practice(sess); });
      $("#fb").scrollIntoView({ behavior: "smooth", block: "start" });
    };
    on("#submit", "click", () => submit(false));
    const prevIt = p.idx ? E.getItem(d, p.items[p.idx - 1]) : null;
    K.plan.startTimer(K.plan.seconds(item, { newPassage: item.passage && (!prevIt || prevIt.passage !== item.passage) }), () => submit(true), item.id);
  }

  function practiceResult(sess) {
    const round = sess.rounds[sess.roundIdx];
    const p = round.practice;
    const c = p ? p.responses.filter(r => r.correct).length : 0, n = p ? p.responses.length : 0;
    const passed = round.teachResults[p && p.skill] === "passed";
    const review = p && p.review;
    const last = round.teachIdx + 1 >= round.missedSkills.length;
    const days = p && p.nextReviewDays;
    render(`<div class="page narrow"><div class="card results">
      <div class="big-emoji">${passed ? "🏅" : "🌱"}</div>
      <h2>${passed ? (review ? "Still got it! +3 ⭐" : "Mastered! +5 ⭐") : n ? "Good work — this one needs a bit more practice." : "No more practice questions for this skill right now."}</h2>
      ${n ? `<p>You got <b>${c} of ${n}</b> right.</p>` : ""}
      ${days ? `<p class="muted">🔁 We'll check this skill again in ${days} day${days > 1 ? "s" : ""} to make sure it sticks.</p>` : passed ? `<p class="muted">🎓 You've kept this one through every review — it's yours for good!</p>` : ""}
      <div class="row">
        ${!passed && review ? `<button class="btn ghost" id="relearn">📖 Learn it again step by step</button>` : ""}
        ${!passed && !review && n ? `<button class="btn ghost" id="again">📖 Go through the lesson again</button>` : ""}
        <button class="btn primary big" id="next">${last ? "Finish →" : "Next skill →"}</button></div>
    </div></div>`);
    on("#relearn", "click", () => { E.relearn(sess); teach(sess); });
    on("#again", "click", () => { round.teachStep = "lesson"; K.save(); teach(sess); });
    on("#next", "click", () => { E.nextSkill(sess); run(sess); });
  }

  /* ================= Read aloud ================= */
  function speakBtn() { return K.voice.supported() ? `<button class="btn small ghost" id="speak" title="Read aloud" aria-label="Read aloud">🔊</button>` : ""; }
  function pageText() {
    return [...app.querySelectorAll(".passage, .stem, .choices, .lesson, .ex-problem, .ex-steps li:not(.hidden), .ex-answer:not(.hidden), .feedback, .why, .explain:not(.hidden), .callout")]
      .filter(el => !el.closest(".hidden") && !(el.parentElement && el.parentElement.closest(".lesson, .feedback")))
      .map(el => el.innerText.replace(/\s+/g, " ").trim()).filter(Boolean).join(". ");
  }
  /* lessons and explanations: have the opening audio ready before the kid presses 🔊 */
  function prefetchPage() { clearTimeout(UI.pfT); UI.pfT = setTimeout(() => { if (app.querySelector(".lesson, .explain:not(.hidden), .feedback") && app.querySelector("#speak")) K.voice.prefetch(pageText()); }, 300); }
  function speakPage() {
    if (K.voice.isSpeaking()) return K.voice.stop();
    K.voice.speak(pageText());
  }
  app.addEventListener("click", e => { if (e.target.closest && e.target.closest("#speak")) speakPage(); });
  app.addEventListener("toggle", e => { if (e.target.classList && e.target.classList.contains("refsheet") && e.target.open) logEv("conversion-chart", { s: UI.sessNow && UI.sessNow.subject }); }, true);

  /* ================= Climb / finish ================= */
  function nextLevel(sess) {
    const round = sess.rounds[sess.roundIdx];
    const g = E.nextGradeOffer(sess);
    if (!g) { E.finish(sess); return summary(sess); }
    const stretch = sess.rounds.filter(r => r.kind === "climb").length;
    render(`<div class="page narrow"><div class="card results">
      <div class="big-emoji">⬆️</div>
      <h2>Ready for a ${gradeName(g)} challenge?</h2>
      <p>${stretch === 0 ? "Now let's see how you do with harder questions from the next grade." : stretch === 1 ? "One more level up — these are two grades ahead!" : `You're crushing it! Want to try ${gradeName(g)}?`}</p>
      <p class="muted">${K.state.settings.climbLength} questions. It's okay to miss some — that's how we find what to learn next.</p>
      <div class="row"><button class="btn ghost" id="stop">I'm done for today</button><button class="btn primary big" id="go">Let's go! 🚀</button></div>
    </div></div>`);
    on("#stop", "click", () => { E.finish(sess); summary(sess); });
    on("#go", "click", () => { E.climb(sess); run(sess); });
  }

  function summary(sess) {
    idle();
    const d = kd();
    if (UI.lastDone !== sess.id) { UI.lastDone = sess.id; logEv("finish", { s: sess.subject, sess: sess.id, min: Math.round((sess.activeSec || 0) / 60) }); K.save(); }
    if (sess.writing) return writingSummary(sess);
    if (sess.cs) return K.cs.summary(sess);
    const t = K.plan.today(kid(), d, sess.subject);
    const cyc = K.state.settings.flow !== "free";
    const nx = cyc ? K.plan.describe(K.plan.nextModule(d, UI.kidId, sess.subject)) : null;
    const learned = [], needs = [];
    sess.rounds.forEach(r => Object.entries(r.teachResults || {}).forEach(([s, v]) => (v === "passed" ? learned : needs).push(s)));
    const starsEarned = d.stars - (sess.starsStart || d.stars);
    render(`<div class="page narrow"><div class="card results">
      <div class="big-emoji">🏆</div><h2>Mission complete!</h2>
      ${starsEarned > 0 ? `<p class="bigstars">+${starsEarned} ⭐</p>` : ""}
      <table class="data wide"><tr><th>Level</th><th>Score</th></tr>
        ${sess.rounds.map(r => { const t = r.kind === "train"; const s = E.score({ responses: r.responses.filter(x => x.phase === (t ? "practice" : "test")) }); return `<tr><td>${roundTitle(r)}${t ? " (practice)" : ""}</td><td>${s.c} / ${s.n}</td></tr>`; }).join("")}</table>
      ${sess.rounds.filter(r => r.kind === "explore" && r.ex).map(r => `<h4>🧭 Your map</h4><div style="overflow-x:auto"><table class="data wide"><thead><tr><th>Area</th><th>Passed up to</th><th>Where it got tricky</th><th>Missed</th></tr></thead><tbody>${strandRows(sess.subject, r)}</tbody></table></div>`).join("")}
      ${learned.length ? `<h4>📈 Skills you learned today</h4><ul class="skill-list">${learned.map(s => `<li>${K.esc(skillName(sess.subject, s))}</li>`).join("")}</ul>` : ""}
      ${needs.length ? `<h4>🌱 Still working on</h4><ul class="skill-list">${needs.map(s => `<li>${K.esc(skillName(sess.subject, s))}</li>`).join("")}</ul>` : ""}
      ${goalLine(t)}
      <div class="row"><button class="btn ghost" id="home">Back home</button>${nx ? `<button class="btn primary big" id="nextmod">Next: ${nx.icon} ${K.esc(nx.label)} →</button>` : ""}</div>
    </div></div>`);
    on("#home", "click", home);
    on("#nextmod", "click", () => moduleIntro(sess.subject));
  }
  function goalLine(t) {
    if (!t.goal) return "";
    return t.met ? `<p class="callout hint">🎉 Today's goal is done (${t.min} of ${t.goal} min)! Extra practice is a bonus.</p>`
      : `<p class="callout">⏳ Today: ${t.min} of ${t.goal} minutes — ${t.goal - t.min} more to reach today's goal.</p>`;
  }

  /* ================= ✍️ Writing ================= */
  async function startWriting() {
    const d = kd();
    const act = E.activeSession(d, "write");
    if (act) return run(act);
    loading("Finding something good to read…");
    const grade = K.writing.level(d, kid());
    const text = await K.writing.pickText(d, grade);
    if (!text) return errorScreen("No writing tasks are available right now.", home);
    const sess = K.writing.newSession(d, UI.kidId, text, Math.min(grade, Math.max(text.grade, grade - 1)));
    sess.starsStart = d.stars;
    logEv("start", { s: "write", kind: "write", sess: sess.id, text: text.id });
    run(sess);
  }

  function articleHTML(text) {
    return `<div class="passage"><h3>${K.esc(text.title)}</h3><div class="ptext ${text.genre}">${K.html(text.html, !!text.ai)}</div></div>`;
  }

  const PROMPT_LABEL = { character: "Character", "main-idea": "Main idea", opinion: "Opinion", explain: "Explain", narrative: "Narrative", compare: "Compare" };

  function writingScreen(sess) {
    const d = kd(), r = sess.rounds[0], w = r.w;
    const text = K.writing.getText(d, w.textId);
    if (!text) { sess.status = "done"; K.save(); return home(); }
    const prompt = text.prompts[w.idx];
    const head = (right = "") => `<header class="topbar"><span class="rtitle">✍️ Writing</span>${right}${speakBtn()}${pauseBtn()}</header>`;
    if (w.step === "read") {
      render(`<div class="page narrow">${head(`<span class="count">Read first</span>`)}
        <div class="callout">📖 Read this ${text.genre === "literary" ? "story" : "article"} carefully. Next you'll write ${text.prompts.length} short answers (${K.writing.range(r.grade).join("–")} sentences each) using details from it.</div>
        ${articleHTML(text)}
        <div class="actions"><button class="btn primary big" id="go">I've read it → Start writing</button></div></div>`);
      bindPause();
      on("#go", "click", () => { w.step = "answer"; K.save(); run(sess); });
      return;
    }
    if (w.step === "feedback") return writingFeedback(sess, text, prompt);
    if (w.step === "coach-lesson") return coachLesson(sess, text, prompt);
    if (w.step === "coach-drill") return coachDrill(sess, text, prompt);
    // answer: first try, or a revision when w.revising
    const a = w.answers[w.idx];
    const revising = !!w.revising && !!a;
    const draftKey = "kidsLearn.draft." + sess.id + "." + w.idx + (revising ? "r" : "");
    let draft = "";
    try { draft = localStorage.getItem(draftKey) || ""; } catch (e) {}
    if (!draft && revising) draft = a.text;
    if (!draft && w.review && !a) draft = w.review.text;
    const started = Date.now();
    const label = prompt.type === "opinion" && r.grade >= 6 ? "Argument" : PROMPT_LABEL[prompt.type] || "Writing";
    render(`<div class="page quiz">${head(`<span class="count">Answer ${w.idx + 1} of ${text.prompts.length}${revising ? " · revising" : ""}</span>`)}
      <div class="qwrap has-passage">${articleHTML(text)}
        <div class="question">
          <p class="skill-tag">${K.esc(label)}</p>
          <div class="stem"><b>${K.html(prompt.text, !!text.ai)}</b></div>
          ${prompt.tips && prompt.tips.length ? `<ul class="small muted">${prompt.tips.map(x => `<li>${K.html(x, !!text.ai)}</li>`).join("")}</ul>` : ""}
          ${revising ? `<div class="callout hint">✏️ Make it better: ${K.esc(a.score.improve || "")}</div>` : ""}
          ${w.review && !a ? `<div class="callout hint">🔁 <b>Review:</b> here's what you wrote before. ${K.esc(w.review.score.improve || "")}<br><i>${K.esc(w.review.text)}</i></div>` : ""}
          <textarea id="wtext" class="wtext" rows="8" placeholder="Write ${K.writing.range(r.grade).join("–")} sentences…">${K.esc(draft)}</textarea>
          <p class="small" id="wcount"></p>
        </div></div>
      <div class="actions"><button class="btn primary big" id="submit" disabled>Submit ✓</button></div></div>`);
    bindPause();
    const ta = $("#wtext");
    const upd = () => {
      const n = K.writing.sentences(ta.value);
      const [lo, hi] = K.writing.range(r.grade);
      $("#wcount").innerHTML = n < lo ? `Sentences: <b>${n}</b> — write at least ${lo}.` : n > hi ? `Sentences: <b>${n}</b> — too many! Keep it to ${hi}.` : `Sentences: <b>${n}</b> ✅`;
      $("#submit").disabled = n < lo || n > hi;
      try { localStorage.setItem(draftKey, ta.value); } catch (e) {}
    };
    ta.addEventListener("input", upd);
    upd();
    const submit = async timeout => {
      K.plan.clearTimer();
      const ans = ta.value.trim();
      $("#submit").disabled = true;
      if (timeout) logEv("timeout", { s: "write", sess: sess.id, ph: "write", prompt: prompt.id });
      loading(K.ai.ready() ? "Your teacher is reading your answer…" : "Checking your answer…");
      const sc = await K.writing.score(d, sess, ans, revising ? a.text : null);
      const stars = K.writing.saveAnswer(d, sess, ans, sc, { revision: revising, sec: Math.round((Date.now() - started) / 1000), timedOut: timeout });
      w.revising = false;
      K.save();
      try { localStorage.removeItem(draftKey); } catch (e) {}
      logEv("write-answer", { s: "write", sess: sess.id, prompt: prompt.id, revision: revising, score: Math.round(K.writing.overall(sc) * 10) / 10, n: K.writing.sentences(ans) });
      if (stars) toast(`+${stars} ⭐`);
      run(sess);
    };
    on("#submit", "click", () => submit(false));
    K.plan.startTimer((+(K.state.settings.qTimer || {}).write || 10) * 60, () => submit(true));
  }

  function scoreTable(sc) {
    return `<table class="data wide rubric">${K.writing.TRAITS.filter(([k]) => sc[k] > 0).map(([k, label]) =>
      `<tr><td>${label}</td><td class="rstars">${"★".repeat(sc[k])}${"☆".repeat(4 - sc[k])}</td><td class="small muted">${["", "not yet", "partly there", "on grade level", "strong"][sc[k]]}</td></tr>`).join("")}</table>`;
  }

  /* ================= ✍️ Writing coach screens ================= */
  function startCoach(sess, text, prompt, a) {
    const w = sess.rounds[0].w;
    w.coach = K.coach.build(text, prompt, a.text, a.score);
    w.coachFor = w.idx;
    w.step = "coach-lesson";
    K.save();
    logEv("coach-start", { s: "write", sess: sess.id, trait: w.coach.trait });
    run(sess);
  }

  function coachLesson(sess, text, prompt) {
    const w = sess.rounds[0].w, c = w.coach, L = K.coach.LESSONS[c.trait];
    const mine = (w.answers[w.idx] && w.answers[w.idx].text) || (w.review && w.review.text) || "";
    render(`<div class="page narrow teach">
      <header class="topbar"><span class="rtitle">✍️ Coach: ${K.esc(c.name)}</span>${speakBtn()}${pauseBtn()}</header>
      <div class="stepper"><span class="now">📖 Learn</span><span>🏋️ Practice ${c.drills.length}</span><span>✏️ Rewrite</span></div>
      <div class="card lesson">
        <h2>${K.esc(L.title)}</h2>
        <div class="lesson-body">${L.html}</div>
        <div class="example"><h4>👀 See the difference</h4>
          <p class="small muted">Weaker:</p><div class="callout">${K.esc(L.before)}</div>
          <p class="small muted">Stronger:</p><div class="callout hint">${K.esc(L.after)}</div></div>
      </div>
      <div class="card">
        <h3>Your answer vs. a strong answer</h3>
        <div class="compare"><div><p class="small muted">You wrote:</p><div class="callout">${K.esc(mine)}</div></div>
          <div><p class="small muted">A strong answer:</p><div class="callout hint">${K.esc(prompt.sample || "")}</div></div></div>
        <p class="small">Notice how the strong answer ${{ ideas: "names a detail from the text and explains it", organization: "opens by answering the question and ends with a wrap-up", grammar: "starts every sentence with a capital and ends with an end mark", vocabulary: "uses exact, picture words", character: "says what the action SHOWS about the character" }[c.trait]}.</p>
      </div>
      <div class="actions"><button class="btn primary big" id="go">Practice it →</button></div></div>`);
    bindPause();
    on("#go", "click", () => { w.step = "coach-drill"; K.save(); run(sess); });
  }

  function coachDrill(sess, text, prompt) {
    const r = sess.rounds[0], w = r.w, c = w.coach, d = c.drills[c.idx];
    if (!d) return coachDone(sess);
    const res = c.results[c.idx] = c.results[c.idx] || { ok: false, tries: 0, shown: false };
    const showMode = res.shown;                                   // after 2 misses: type the right version to move on
    const target = showMode ? (d.kind === "rephrase" ? d.model : d.kind === "fill" ? d.model : d.expect) : null;
    const label = { copy: "⌨️ Type it", fix: "🔧 Fix it", fill: "🧩 Fill it in", rephrase: "🔄 Rephrase it" }[d.kind];
    let body;
    if (showMode) body = `<p>Here's the right version. <b>Type it exactly</b> to lock it in:</p><div class="callout hint big-text">${K.esc(target)}</div>
      <textarea id="ans" class="wtext" rows="3" spellcheck="false"></textarea>`;
    else if (d.kind === "fill") body = `<p>${K.esc(d.prompt)}</p><div class="callout big-text">${K.esc(d.template).replace(/___/g, (m, i) => "<span class='blank'>____</span>")}</div>
      ${d.accept.map((_, i) => `<label>Missing word ${i + 1} <input class="fillin" data-i="${i}" autocomplete="off" spellcheck="false"></label>`).join("")}`;
    else body = `<p>${K.esc(d.prompt)}</p>${d.given || d.kind === "copy" ? `<div class="callout big-text">${K.esc(d.kind === "copy" ? d.expect : d.given)}</div>` : ""}
      ${d.rule ? `<p class="small muted">Rule: ${K.esc(d.rule)}</p>` : ""}<textarea id="ans" class="wtext" rows="3" spellcheck="false"></textarea>`;
    render(`<div class="page narrow">
      <header class="topbar"><span class="rtitle">✍️ Coach: ${K.esc(c.name)}</span><span class="count">${label} · ${c.idx + 1} of ${c.drills.length}</span>${speakBtn()}${pauseBtn()}</header>
      <div class="stepper"><span class="done">✓ Learn</span><span class="now">🏋️ Practice ${c.idx + 1}/${c.drills.length}</span><span>✏️ Rewrite</span></div>
      <div class="card">${body}<div id="fb"></div>
        <div class="actions"><button class="btn primary big" id="check">Check ✓</button></div></div></div>`);
    bindPause();
    const input = () => d.kind === "fill" && !showMode ? $$(".fillin").map(i => i.value.trim()).join(" ") : ($("#ans") || {}).value || "";
    const first = $("#ans") || $(".fillin"); if (first) first.focus();
    on("#check", "click", () => {
      const out = showMode ? K.coach.check({ kind: "copy", expect: target }, input()) : K.coach.check(d, input());
      res.tries++;
      if (out.ok) {
        res.ok = !showMode;
        if (!showMode) { kd().stars += 1; sessAddStar(sess); }
        logEv("coach-drill", { s: "write", sess: sess.id, kind: d.kind, ok: !showMode, tries: res.tries });
        K.save();
        $("#fb").innerHTML = `<div class="feedback good"><h3>${showMode ? "✅ Got it — now you know it!" : "🎉 Yes! +1 ⭐"}</h3>${d.kind === "rephrase" && !showMode ? `<p class="small">One more way to say it: <i>${K.esc(d.model)}</i></p>` : ""}</div>`;
        $(".actions").innerHTML = `<button class="btn primary big" id="next">Next →</button>`;
        on("#next", "click", () => { c.idx++; K.save(); run(sess); });
        return;
      }
      const diffHTML = (d.kind === "copy" || showMode) ? `<p class="diff">${K.coach.diff(input(), target || d.expect).map(x => `<span class="${x.ok ? "" : "miss"}">${K.esc(x.w)}</span>`).join(" ")}</p><p class="small muted">Highlighted words are missing or different.</p>` : "";
      $("#fb").innerHTML = `<div class="feedback bad"><p>${K.esc(out.msg)}</p>${diffHTML}</div>`;
      if (!showMode && res.tries >= 2) {
        res.shown = true; K.save();
        $(".actions").innerHTML = `<button class="btn primary big" id="show">Show me the right way →</button>`;
        on("#show", "click", () => run(sess));
      }
      K.save();
    });
  }
  function sessAddStar(sess) { sess.stars = (sess.stars || 0) + 1; }

  function coachDone(sess) {
    const r = sess.rounds[0], w = r.w, c = w.coach;
    const right = c.results.filter(x => x && x.ok).length;
    const a = w.answers[w.idx];
    const canRewrite = !a || !a.first;
    render(`<div class="page narrow"><div class="card results">
      <div class="big-emoji">🏋️</div><h2>Practice done: ${right} of ${c.drills.length} on the first tries!</h2>
      <p>${canRewrite ? `Now use what you practiced — <b>${K.esc(c.name.toLowerCase())}</b> — and rewrite your answer. It gets scored again so you can see how much better it is.` : "Great practice. You'll use it in your next answer."}</p>
      <div class="row"><button class="btn primary big" id="go">${canRewrite ? "✏️ Rewrite my answer →" : "Continue →"}</button></div></div></div>`);
    on("#go", "click", () => {
      w.coachDone = true;
      if (canRewrite) { w.revising = !!a; w.step = "answer"; }
      else w.step = "feedback";
      K.save(); run(sess);
    });
  }

  function writingFeedback(sess, text, prompt) {
    const r = sess.rounds[0], w = r.w, a = w.answers[w.idx], sc = a.score;
    const last = w.idx + 1 >= text.prompts.length;
    const better = a.first && K.writing.overall(sc) > K.writing.overall(a.first.score || {});
    const needCoach = !(w.coachDone && w.coachFor === w.idx) && K.writing.TRAITS.some(([t]) => sc[t] > 0 && sc[t] < 3);
    render(`<div class="page narrow">
      <header class="topbar"><span class="rtitle">✍️ Feedback ${w.idx + 1} of ${text.prompts.length}</span>${speakBtn()}${pauseBtn()}</header>
      <div class="card">
        <p class="skill-tag">${K.html(prompt.text, !!text.ai)}</p>
        <div class="callout"><b>You wrote:</b><br>${K.esc(a.text || "(nothing)")}</div>
        ${a.first ? `<p class="small muted">${better ? "📈 Your revision scored higher — nice work!" : "Your revision is saved."}</p>` : ""}
        ${scoreTable(sc)}
        ${sc.praise ? `<div class="feedback good"><h4>🌟 What you did well</h4><p>${K.esc(sc.praise)}</p></div>` : ""}
        ${sc.improve ? `<div class="callout hint"><h4>✏️ Make it even better</h4><p>${K.esc(sc.improve)}</p></div>` : ""}
        ${sc.fixes && sc.fixes.length ? `<div class="why"><h4>🔧 Grammar &amp; spelling fixes</h4><ul>${sc.fixes.map(f => `<li><s>${K.esc(f.wrong)}</s> → <b>${K.esc(f.right)}</b> <span class="muted small">(${K.esc(f.rule)})</span></li>`).join("")}</ul></div>` : ""}
        ${sc.offline ? `<div class="callout"><h4>✅ Check your answer: a strong answer includes…</h4><ul>${(prompt.lookFor || []).map(x => `<li>${K.esc(x)}</li>`).join("")}</ul></div>` : ""}
        ${a.first || sc.offline ? `<details ${a.first ? "open" : ""}><summary>📝 See a model answer</summary><p>${K.esc(prompt.sample || "")}</p></details>` : ""}
      </div>
      <div class="actions">${!a.first && !needCoach ? `<button class="btn ghost" id="revise">✏️ Revise my answer</button>` : ""}
        ${needCoach ? `<button class="btn primary big" id="coach">🎓 Coach me: ${K.esc(K.coach.NAMES[K.coach.weakest(sc)])} →</button>` : ""}
        <button class="btn ${needCoach ? "ghost" : "primary big"}" id="next">${last ? "Finish →" : "Next question →"}</button></div></div>`);
    on("#coach", "click", () => startCoach(sess, text, prompt, a));
    bindPause();
    on("#revise", "click", () => { w.revising = true; w.step = "answer"; K.save(); run(sess); });
    on("#next", "click", () => { K.writing.nextPrompt(kd(), sess); run(sess); });
  }

  function writingSummary(sess) {
    const d = kd(), r = sess.rounds[0], text = K.writing.getText(d, r.w.textId);
    const starsEarned = d.stars - (sess.starsStart || d.stars);
    const t = K.plan.today(kid(), d, "write");
    const nx = K.state.settings.flow !== "free" ? K.plan.describe(K.plan.nextModule(d, UI.kidId, "write")) : null;
    render(`<div class="page narrow"><div class="card results">
      <div class="big-emoji">✍️</div><h2>Writing done!</h2>
      ${starsEarned > 0 ? `<p class="bigstars">+${starsEarned} ⭐</p>` : ""}
      <p class="muted">${K.esc(text ? text.title : "")}</p>
      ${r.w.answers.map((a, i) => a && a.score ? `<h4>Answer ${i + 1}</h4>${scoreTable(a.score)}` : "").join("")}
      ${goalLine(t)}
      <div class="row"><button class="btn ghost" id="home">Back home</button>${nx ? `<button class="btn primary big" id="nextmod">Next: ${nx.icon} ${K.esc(nx.label)} →</button>` : ""}</div>
    </div></div>`);
    on("#home", "click", home);
    on("#nextmod", "click", () => moduleIntro("write"));
  }

  /* ================= Parent view ================= */
  /* Parent view pulls the latest progress from the cloud when opened, and every minute while open. */
  function parentOpen() {
    UI.kidId = null;
    if (!K.sync.enabled()) return UI.parentOffline ? parent() : cloudGate(parentOpen, "parent");
    loading("Getting the latest progress from the cloud…");
    Promise.race([K.sync.now(), new Promise(r => setTimeout(r, 10000))]).finally(parent);
    clearInterval(UI.parentTimer);
    UI.parentTimer = setInterval(async () => {
      if (!document.querySelector(".page.parent")) { clearInterval(UI.parentTimer); return; }
      if (UI.parentTab === "settings" || document.querySelector(".page.parent :focus")) return;
      const changed = await K.sync.now();
      if (changed && document.querySelector(".page.parent") && UI.parentTab !== "settings") { const y = window.scrollY; parent(); window.scrollTo(0, y); }
    }, 60000);
  }

  function parent() {
    idle();
    const kids = K.state.settings.kids;
    const tabs = kids.map(k => `<button class="tab ${UI.parentTab === k.id ? "on" : ""}" data-tab="${k.id}">${k.avatar} ${K.esc(k.name)}</button>`).join("")
      + `<button class="tab ${UI.parentTab === "settings" ? "on" : ""}" data-tab="settings">⚙️ Settings</button>`;
    render(`<div class="page parent">
      <header class="kidbar"><span class="who">👪 Parent view</span><span></span>${syncBadge()}<button class="btn small ghost noprint" id="refresh" title="Get the latest progress from the cloud">🔄 Refresh</button>
        ${FRAMED ? "" : `<button class="btn small ghost noprint" id="print">🖨 Print</button>`}<button class="btn small ghost noprint" id="logout">Exit</button></header>
      ${K.sync.enabled() ? "" : `<div class="callout warn-banner noprint">⚠️ This computer is <b>not connected to cloud sync</b>, so this report only shows progress made on this computer. Set it up in ⚙️ Settings → Cloud sync.</div>`}
      <nav class="tabs noprint">${tabs}</nav>
      <div id="pbody"></div></div>`);
    on("#refresh", "click", async e => { e.currentTarget.disabled = true; e.currentTarget.textContent = "⏳"; await K.sync.now(); parent(); toast(K.sync.status.state === "ok" ? "Up to date." : "Couldn't sync: " + K.sync.status.msg); });
    on(".tab", "click", e => { UI.parentTab = e.currentTarget.dataset.tab; parent(); });
    on("#logout", "click", login);
    on("#print", "click", () => window.print());
    if (UI.parentTab === "settings") settings(); else kidReport(UI.parentTab);
  }

  function kidReport(kidId) {
    const k = K.state.settings.kids.find(x => x.id === kidId);
    const d = K.kidData(K.state, kidId);
    const subject = UI.parentSubject;
    const sessions = d.sessions.filter(s => s.subject === subject).sort((a, b) => b.startedAt - a.startedAt);
    const stats = Object.values(K.skillStats(d, subject));
    const tests = sessions.flatMap(s => s.rounds.flatMap(r => r.responses.filter(x => x.phase === "test")));
    const acc = tests.length ? Math.round(100 * tests.filter(r => r.correct).length / tests.length) : null;
    // highest grade with a round scoring >= 70%
    let reached = null;
    sessions.forEach(s => s.rounds.forEach(r => { const sc = E.score({ responses: r.responses.filter(x => x.phase === "test") }); if (sc.n >= 5 && sc.pct >= 0.7) reached = Math.max(reached || 0, r.grade); }));
    const byGrade = {};
    tests.forEach(r => { const g = byGrade[r.grade] = byGrade[r.grade] || { n: 0, c: 0 }; g.n++; if (r.correct) g.c++; });
    const counts = { strong: 0, improved: 0, learning: 0, needs: 0 };
    stats.forEach(s => counts[s.status]++);
    const focus = stats.filter(s => s.status === "needs").sort((a, b) => a.acc - b.acc).slice(0, 8);
    const filt = UI.parentFilter;
    const rows = stats.filter(s => filt === "all" || s.status === filt).sort((a, b) => a.grade - b.grade || a.skill.localeCompare(b.skill));

    $("#pbody").innerHTML = `
      <div class="subj-toggle noprint">${Object.entries(K.SUBJECTS).map(([sid, s]) => `<button class="tab ${sid === subject ? "on" : ""}" data-subj="${sid}">${s.icon} ${s.name}</button>`).join("")}</div>
      <h2 class="print-only">${K.esc(k.name)} — ${K.SUBJECTS[subject].name} report (${new Date().toLocaleDateString()})</h2>
      <div class="stat-grid">
        <div class="stat"><b>${sessions.length}</b><span>sessions</span></div>
        <div class="stat"><b>${tests.length}</b><span>test questions</span></div>
        <div class="stat"><b>${acc == null ? "—" : acc + "%"}</b><span>test accuracy</span></div>
        <div class="stat"><b>${reached ? gradeName(reached) : "—"}</b><span>highest grade ≥70%</span></div>
        <div class="stat"><b>⭐ ${d.stars}</b><span>stars</span></div>
      </div>
      ${(subject === "math" || subject === "ela") && K.mastery.on() ? masteryCard(k, d, subject) : ""}
      ${liveCard(k, d)}
      <div class="card"><h3>📅 Practice calendar</h3>${K.plan.calendarHTML(k, d, UI.pCalOff || 0)}</div>
      ${aiCard(k, d)}
      ${subject === "write" ? writingCard(d) : ""}
      ${subject === "cs" ? csCard(d) : ""}
      ${K.SUBJECTS[subject].kind !== "write" ? fixCard(d, subject) : ""}
      ${Object.keys(byGrade).length ? `<div class="card"><h3>Accuracy by grade level (test questions)</h3>
        <p class="small muted">Only questions answered in tests, all time — lessons and practice don't change these bars. A lower grade appears when a test checks the building blocks below a skill that was tricky. Progress after lessons shows in 🔁 Review and the Skills table.</p><div class="bars">${Object.entries(byGrade).sort((a, b) => a[0] - b[0]).map(([g, v]) => {
        const p = Math.round(100 * v.c / v.n); return `<div class="barrow"><span>${gradeName(+g)}</span><div class="bar"><div style="width:${p}%" class="${p >= 80 ? "ok" : p >= 60 ? "warn" : "bad"}"></div></div><span>${p}% (${v.c}/${v.n})</span></div>`;
      }).join("")}</div></div>` : ""}
      ${levelsCard(d, subject)}
      ${setupCard(subject, sessions)}
      ${fastFocusCard(k, d, subject, sessions)}
      ${chatsCard(k, d, subject)}
      <div class="card"><h3>🎯 Focus list — needs improvement</h3>${focus.length ? `<ul class="focus">${focus.map(s => `<li><b>${K.esc(skillName(subject, s.skill))}</b> <span class="muted">${gradeName(s.grade)} · ${s.skill} · ${s.c}/${s.n} correct</span></li>`).join("")}</ul>` : `<p class="muted">Nothing flagged yet.</p>`}</div>
      <div class="card"><h3>Skills</h3>
        <div class="subj-toggle noprint"><button class="tab ${UI.parentView !== "bench" ? "on" : ""}" data-view="topic">By topic</button><button class="tab ${UI.parentView === "bench" ? "on" : ""}" data-view="bench">By FAST benchmark</button></div>
        ${UI.parentView === "bench" ? coverageNote(d, kidId, subject) + benchmarkTable(subject, sessions) : `<div class="legend">${Object.entries(K.STATUS).map(([key, v]) => `<button class="badge ${v.cls} ${filt === key ? "sel" : ""}" data-filter="${key}">${v.icon} ${v.label}: ${counts[key]}</button>`).join("")}<button class="badge ${filt === "all" ? "sel" : ""}" data-filter="all">All: ${stats.length}</button></div>
        ${rows.length ? `<table class="data wide"><thead><tr><th>Grade</th><th>Skill</th><th>Tried</th><th>Right</th><th>Status</th><th>Last</th></tr></thead><tbody>
        ${rows.map(s => { const st = K.STATUS[s.status]; const sk = KIDS_BANK.skill(subject, s.skill); return `<tr><td>${s.grade}</td><td><b>${K.esc(sk ? sk.name : s.skill)}</b><br><span class="muted small">${s.skill}${sk ? " · " + K.esc(sk.strand) : ""}</span></td><td>${s.n}</td><td>${Math.round(s.acc * 100)}%</td><td><span class="badge ${st.cls}">${st.icon} ${st.label}</span></td><td class="small">${fmtDate(s.last)}</td></tr>`; }).join("")}
        </tbody></table>` : `<p class="muted">No skills yet.</p>`}`}</div>
      <div class="card"><h3>Session log</h3>${sessions.length ? sessions.map(s => sessionLog(d, s)).join("") : `<p class="muted">No sessions yet.</p>`}</div>
      ${activityCard(d)}`;
    app.querySelectorAll("[data-cal]").forEach(b => b.addEventListener("click", e => { UI.pCalOff = +e.currentTarget.dataset.cal; kidReport(kidId); }));
    const ab = $("#aianalyze");
    if (ab) ab.addEventListener("click", async () => {
      ab.disabled = true; ab.textContent = "🤖 Analyzing… (about a minute)";
      try {
        const html = await K.ai.analyzeKid(k.name, analysisData(k, d));
        d.analysis = { at: Date.now(), html };
        K.saveLocal();
      } catch (err) { d.analysis = { at: Date.now(), html: `<p>❌ ${K.esc(err.message)}</p>`, error: true }; }
      kidReport(kidId);
    });
    const dl = $("#dldata");
    if (dl) dl.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(analysisData(k, d), null, 1)], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
      a.download = `${k.id}-learning-record-${K.plan.dayKey()}.json`; document.body.appendChild(a); a.click(); a.remove();
    });
    app.querySelectorAll("[data-subj]").forEach(b => b.addEventListener("click", e => { UI.parentSubject = e.currentTarget.dataset.subj; kidReport(kidId); }));
    app.querySelectorAll("[data-view]").forEach(b => b.addEventListener("click", e => { UI.parentView = e.currentTarget.dataset.view; kidReport(kidId); }));
    app.querySelectorAll("[data-filter]").forEach(b => b.addEventListener("click", e => { UI.parentFilter = e.currentTarget.dataset.filter; kidReport(kidId); }));
  }

  /* Setup errors (didn't understand the problem) vs calculation slips (set up right, computed wrong). */
  function setupCard(subject, sessions) {
    if (subject !== "math") return "";
    const rs = sessions.flatMap(s => s.rounds.flatMap(r => r.responses)).filter(r => r.setup);
    if (!rs.length) return "";
    const pct = x => Math.round(100 * x / rs.length) + "%";
    const first = rs.filter(r => r.setup === "first").length;
    const shown = rs.filter(r => r.setup === "shown").length;
    const calc = rs.filter(r => r.setup !== "shown" && r.ok === false).length;
    const by = {};
    rs.forEach(r => { const b = by[r.skill] = by[r.skill] || { skill: r.skill, grade: r.grade, n: 0, shown: 0, calc: 0 }; b.n++; if (r.setup === "shown") b.shown++; if (r.setup !== "shown" && r.ok === false) b.calc++; });
    const rows = Object.values(by).filter(b => b.shown || b.calc).sort((a, b) => (b.shown + b.calc) - (a.shown + a.calc)).slice(0, 8);
    return `<div class="card"><h3>📝 Setting up problems</h3>
      <div class="stat-grid"><div class="stat"><b>${pct(first)}</b><span>set up right first try</span></div>
        <div class="stat"><b>${shown}</b><span>setup errors (had to be shown)</span></div>
        <div class="stat"><b>${calc}</b><span>calculation slips (setup right, answer wrong)</span></div>
        <div class="stat"><b>${rs.length}</b><span>word problems set up</span></div></div>
      <p class="small muted">Setup errors mean the problem itself wasn't understood, so re-teach the idea. Calculation slips mean the thinking was right and the arithmetic slipped, so build a check-your-work habit.</p>
      ${rows.length ? `<table class="data wide"><thead><tr><th>Skill</th><th>Set up</th><th>Setup errors</th><th>Calc slips</th></tr></thead><tbody>${rows.map(b => `<tr><td><b>${K.esc(skillName(subject, b.skill))}</b><br><span class="muted small">${gradeName(b.grade)} · ${b.skill}</span></td><td>${b.n}</td><td>${b.shown}</td><td>${b.calc}</td></tr>`).join("")}</tbody></table>` : ""}</div>`;
  }

  function chatsCard(k, d, subject) {
    const cs = Object.values(d.chats || {}).filter(c => c.subject === subject && (c.msgs || []).some(m => m.r === "k")).sort((a, b) => b.at - a.at);
    if (!cs.length) return "";
    const modeName = { test: "during a test", before: "while solving", after: "after answering", lesson: "during a lesson" };
    return `<div class="card"><h3>💬 Tutor conversations</h3><p class="small muted">${cs.length} conversation${cs.length > 1 ? "s" : ""}. Read what ${K.esc(k.name)} asked and how the tutor answered.</p>
      ${cs.slice(0, 25).map(c => `<details class="session"><summary><b>${fmtDate(c.at)}</b> · ${K.esc(c.skill ? skillName(subject, c.skill) : "")} · ${modeName[c.mode] || ""} · ${c.msgs.filter(m => m.r === "k").length} message${c.msgs.filter(m => m.r === "k").length > 1 ? "s" : ""}</summary>
        <div class="tlist static">${c.msgs.map(m => m.r === "k" ? `<div class="tmsg kid">${K.esc(m.t)}</div>` : `<div class="tmsg bot">${K.html(m.t, true)}</div>`).join("")}</div></details>`).join("")}</div>`;
  }

  const ago = t => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? "just now" : m < 60 ? m + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : fmtDate(t); };
  const EV = { login: "🔑 Logged in", logout: "🚪 Logged out", start: "▶ Started", screen: "📄 Screen", timeout: "⏰ Timed out", "part-done": "🏁 Test part done",
    "part-start": "🧭 Test part started", finish: "✅ Finished", "attention-check": "👀 Attention check passed", away: "🚪 Left the app", idle: "💤 Idle", "write-answer": "✍️ Wrote an answer", "offline-ok": "⚠️ Continued without cloud" };

  /* What's happening right now: active sessions, explorer part progress, last activity. */
  function liveCard(k, d) {
    const act = d.sessions.filter(s => s.status === "active");
    const last = (d.log || []).length ? d.log[d.log.length - 1] : null;
    const lastAns = Math.max(0, ...d.sessions.flatMap(s => s.rounds.flatMap(r => r.responses.map(x => x.at))));
    const lastT = Math.max(last ? last.t : 0, lastAns);
    const rows = act.map(s => {
      const r = s.rounds[s.roundIdx];
      const pi = r.kind === "explore" ? E.partInfo(s) : null;
      const what = s.writing ? "✍️ Writing" : s.training ? (s.module === "review" ? "🔁 Memory review" : "🎯 Training") : r.kind === "explore" ? (r.phase === "quiz" ? `🧭 Explorer test — Part ${pi.part}` : r.phase === "teach" ? "📖 Learning after the test" : "🔍 Test results / review") : roundTitle(r);
      const sc = E.score({ responses: r.responses.filter(x => x.phase === "test") });
      return `<tr><td>${K.SUBJECTS[s.subject].icon} <b>${what}</b></td><td>${sc.n ? `${sc.c}/${sc.n} right` : "—"}</td>
        <td>${Math.round((s.activeSec || 0) / 60)} min active${pi && r.phase === "quiz" ? ` · ${Math.round(pi.sec / 60)} of ${Math.round(pi.limit / 60)} min this part` : ""}</td><td class="small">updated ${ago(s.updatedAt)}</td></tr>`;
    }).join("");
    return `<div class="card live"><h3>🟢 Right now</h3>
      <p class="small">Last activity: <b>${lastT ? ago(lastT) : "never"}</b>${K.sync.enabled() ? ` · this page refreshes from the cloud every minute` : ""}.</p>
      ${rows ? `<div style="overflow-x:auto"><table class="data wide"><thead><tr><th>In progress</th><th>Score</th><th>Time</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>` : `<p class="muted small">Nothing in progress.</p>`}
      ${(d.log || []).some(e => e.ev === "offline-ok" && Date.now() - e.t < 7 * 864e5) ? `<p class="small">⚠️ ${K.esc(k.name)} recently used a computer that was not connected to the cloud — work from there only shows up after that computer is connected.</p>` : ""}
    </div>`;
  }

  /* Everything a reviewer (or Claude) needs to analyze the kid's learning, as compact JSON. */
  function analysisData(k, d) {
    const subj = {};
    for (const sid of Object.keys(K.SUBJECTS)) {
      const sessions = d.sessions.filter(s => s.subject === sid);
      const stats = Object.values(K.skillStats(d, sid)).map(x => ({ skill: x.skill, name: skillName(sid, x.skill), grade: x.grade, tried: x.n, pct: Math.round(x.acc * 100), status: x.status }));
      const tests = sessions.filter(s => !s.training && !s.writing).map(s => ({
        date: new Date(s.startedAt).toISOString(), status: s.status, activeMin: Math.round((s.activeSec || 0) / 60),
        rounds: s.rounds.map(r => ({ kind: r.kind, grade: r.grade, phase: r.phase,
          right: r.responses.filter(x => x.phase === "test" && x.correct).length, asked: r.responses.filter(x => x.phase === "test").length,
          timedOut: r.responses.filter(x => x.timedOut).length,
          parts: r.ex ? (r.ex.parts || []).concat([{ n: r.ex.part, min: Math.round((r.ex.partSec || 0) / 60) }]) : undefined,
          areas: r.ex ? r.ex.strands.map(st => ({ area: st.name, passedUpTo: st.passed.length ? Math.max(...st.passed) : null, stoppedAt: st.failedAt, done: st.done, missed: [...new Set(st.missed)] })) : undefined,
          taught: r.teachResults })),
      }));
      const answers = sessions.flatMap(s => s.rounds.flatMap(r => r.responses.map(x => ({ at: new Date(x.at).toISOString(), ph: x.phase, std: x.standard, g: x.grade, d: x.difficulty, ok: x.correct, to: x.timedOut || undefined }))));
      subj[sid] = { level: E.kidLevel(d, k.id, sid), levelByArea: E.strandLevels(d, sid), skills: stats, tests, answers: answers.slice(-600),
        reviewsDue: E.dueReviews(d, sid), focusFromFAST: (k.focus || {})[sid] || [] };
    }
    subj.ela.writing = K.writing.history(d).map(h => ({ date: new Date(h.a.at).toISOString(), title: h.text && h.text.title, grade: h.sess.rounds[0].grade, prompt: h.prompt && h.prompt.text, type: h.prompt && h.prompt.type,
      answer: h.a.text, sentences: h.a.sentences, scores: Object.fromEntries(K.writing.TRAITS.map(([t]) => [t, h.a.score[t]])), revised: h.a.revised, firstScores: h.a.first && h.a.first.score ? Object.fromEntries(K.writing.TRAITS.map(([t]) => [t, h.a.first.score[t]])) : undefined }));
    const days = [];
    for (let i = 59; i >= 0; i--) {
      const dt = new Date(); dt.setDate(dt.getDate() - i);
      const key = K.plan.dayKey(dt.getTime());
      const row = { day: key, weekday: dt.toLocaleDateString("en-US", { weekday: "short" }) };
      Object.keys(K.SUBJECTS).forEach(sid => { row[sid + "Min"] = Math.round(K.plan.minutes(d, key, sid)); row[sid + "Goal"] = K.plan.goal(k, sid, dt); });
      if (Object.keys(K.SUBJECTS).some(sid => row[sid + "Min"] || row[sid + "Goal"])) days.push(row);
    }
    return { kid: { name: k.name, schoolGrade: k.grade, settings: k.subjects }, exportedAt: new Date().toISOString(), stars: d.stars,
      subjects: subj, dailyMinutes: days, events: (d.log || []).slice(-800).map(e => Object.assign({}, e, { t: new Date(e.t).toISOString() })) };
  }

  function aiCard(k, d) {
    const a = d.analysis;
    return `<div class="card noprint-btns"><h3>🤖 AI analysis</h3>
      <p class="small muted">Sends ${K.esc(k.name)}'s full record (tests, every answer, time per day, writing, activity log) to Claude and gets back a report with strengths, gaps and a 2-week plan. You can also download the same record as a file.</p>
      <div class="row" style="justify-content:flex-start">${K.ai.ready() ? `<button class="btn small primary" id="aianalyze">${a ? "🔄 Run a new analysis" : "🤖 Analyze with AI"}</button>` : `<span class="small">Turn on AI in ⚙️ Settings to use this.</span>`}
        <button class="btn small" id="dldata">⬇ Download full record (JSON)</button></div>
      ${a ? `<p class="small muted">Analysis from ${fmtDate(a.at)}</p><div class="ai-report">${K.html(a.html, true)}</div>` : ""}</div>`;
  }

  /* 🌱 Mastery: reach vs. mastered, per-grade progress, reviews and pace */
  function masteryCard(k, d, subject) {
    const sts = K.mastery.states(d, subject), now = Date.now();
    const start = K.mastery.enrolled(k.id, subject), work = K.mastery.workingGrade(d, k.id, subject, sts), reach = E.kidLevel(d, k.id, subject);
    const pc = K.mastery.pace(d, k.id, subject);
    const due = Object.values(sts).filter(x => x.status === "learned" && x.due != null && x.due <= now).length;
    const inLadder = Object.values(sts).filter(x => x.status === "learned").length;
    const rows = [];
    for (let g = start; g <= Math.min(9, Math.max(work + 1, reach)); g++) {
      const gp = K.mastery.gradeProgress(d, k.id, subject, g, sts);
      if (!gp.total) continue;
      const w = n => Math.round(n / gp.total * 100);
      rows.push(`<tr class="${g === work ? "now" : ""}"><td><b>${gradeName(g)}</b>${g === work ? " ← working" : ""}</td><td>${gp.total}</td><td>${gp.mastered}</td><td>${gp.learned}</td><td>${gp.started}</td><td>${gp.fresh}</td>
        <td style="min-width:120px"><span class="stack"><span class="m" style="width:${w(gp.mastered)}%"></span><span class="l" style="width:${w(gp.learned)}%"></span><span class="s" style="width:${w(gp.started)}%"></span></span></td></tr>`);
    }
    return `<div class="card"><h3>🌱 Mastery</h3>
      <div class="stat-grid">
        <div class="stat"><b>${gradeName(work)}</b><span>working on (mastery)</span></div>
        <div class="stat"><b>${gradeName(reach)}</b><span>reach (placement test)</span></div>
        <div class="stat"><b>${inLadder}</b><span>skills in review</span></div>
        <div class="stat"><b>${due}</b><span>reviews due now</span></div>
        <div class="stat"><b>${pc.perWeek ? pc.perWeek.toFixed(1) : "—"}</b><span>skills learned / week</span></div>
        <div class="stat"><b>${pc.weeksLeft ? "~" + pc.weeksLeft + " wk" : "—"}</b><span>to finish ${gradeName(work)} at this pace</span></div>
      </div>
      <div style="overflow-x:auto"><table class="data wide"><thead><tr><th>Grade</th><th>Skills</th><th>🏆 Mastered</th><th>🌟 Learned</th><th>🌱 Started</th><th>Not yet</th><th></th></tr></thead><tbody>${rows.join("")}</tbody></table></div>
      <p class="small muted"><b>Reach</b> is how high the placement test could go; <b>working on</b> is where mastery work happens. A skill is <b>learned</b> after passing basic, intermediate and advanced questions, and <b>mastered</b> after spaced reviews (${K.mastery.LADDER.known.join(", ")} days if it was already known; ${K.mastery.LADDER.taught.join(", ")} days if it had to be taught). Up to ${K.mastery.newPerDay()} new skills a day per subject (Settings).</p></div>`;
  }

  function csCard(d) {
    const lvl = K.cs.robotLevel(d), stars = K.cs.robotStars(d), solved = K.cs.pySolved(d);
    const py = K.cs.challenges();
    const tier = K.robot.tierOf(lvl);
    const pyByLevel = [...new Set(py.map(c => c.level))].map(l => { const cs = py.filter(c => c.level === l); return `L${l}: ${cs.filter(c => solved.has(c.id)).length}/${cs.length}`; }).join(" · ");
    return `<div class="card"><h3>💻 Coding progress</h3>
      <div class="stat-grid"><div class="stat"><b>${lvl - 1}</b><span>robot levels solved (now: ${K.esc(tier.name)})</span></div>
        <div class="stat"><b>${Object.values(stars).filter(s => s === 3).length}</b><span>perfect (3⭐) solutions</span></div>
        <div class="stat"><b>${solved.size} / ${py.length}</b><span>Python challenges</span></div></div>
      <p class="small">Python by level — ${pyByLevel || "none yet"}. Robot tiers: sequences → turns → loops → loop patterns → nested loops → conditionals. Quiz results ("think like a coder") are in the tables below.</p></div>`;
  }

  function writingCard(d) {
    const h = K.writing.history(d);
    if (!h.length) return `<div class="card"><h3>✍️ Writing</h3><p class="muted small">No writing yet. ELA's learning cycle includes one short writing task a day (or use ✍️ Writing practice on the ELA card).</p></div>`;
    const avg = (list, t) => { const v = list.map(x => x.a.score[t]).filter(x => x > 0); return v.length ? (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1) : "—"; };
    const recent = h.slice(-6), earlier = h.slice(0, -6);
    return `<div class="card"><h3>✍️ Writing (scored 1–4; 3 = on grade level)</h3>
      <table class="data wide"><thead><tr><th>Trait</th><th>Recent (last ${recent.length})</th>${earlier.length ? "<th>Earlier</th>" : ""}</tr></thead><tbody>
      ${K.writing.TRAITS.map(([t, label]) => `<tr><td>${label}</td><td><b>${avg(recent, t)}</b></td>${earlier.length ? `<td>${avg(earlier, t)}</td>` : ""}</tr>`).join("")}</tbody></table>
      ${h.slice().reverse().slice(0, 20).map(x => `<details class="session"><summary><b>${fmtDate(x.a.at)}</b> — ${K.esc(x.text ? x.text.title : "")}: ${K.writing.overall(x.a.score).toFixed(1)}/4${x.a.revised ? " (revised)" : ""}${x.a.timedOut ? " ⏰" : ""}${x.a.score.offline ? " · checklist" : ""}</summary>
        <p class="small"><b>Prompt:</b> ${K.esc(x.prompt ? x.prompt.text : "")}</p>
        <div class="callout small">${K.esc(x.a.text)}</div>
        ${x.a.first ? `<p class="small muted"><b>First try:</b> ${K.esc(x.a.first.text)}</p>` : ""}
        <p class="small">${K.writing.TRAITS.filter(([t]) => x.a.score[t] > 0).map(([t, l]) => `${l}: <b>${x.a.score[t]}</b>`).join(" · ")}</p>
        ${x.a.score.improve ? `<p class="small"><b>Next step:</b> ${K.esc(x.a.score.improve)}</p>` : ""}
        ${(x.a.score.fixes || []).length ? `<p class="small"><b>Fixes:</b> ${x.a.score.fixes.map(f => `${K.esc(f.wrong)} → ${K.esc(f.right)}`).join("; ")}</p>` : ""}</details>`).join("")}</div>`;
  }

  function activityCard(d) {
    const log = (d.log || []).slice(-150).reverse();
    if (!log.length) return "";
    return `<div class="card"><details><summary><b>🗒 Activity log</b> (last ${log.length} events)</summary>
      <div style="overflow-x:auto"><table class="data wide log"><thead><tr><th>When</th><th>What</th><th>Details</th></tr></thead><tbody>
      ${log.map(e => {
        const det = [e.s ? (K.SUBJECTS[e.s] || {}).icon : "", e.kind, e.ph, e.step, e.part ? "part " + e.part : "", e.min != null ? e.min + " min" : "", e.q != null ? e.q + " questions" : "", e.score != null ? "score " + e.score : "", e.skill ? skillName(e.s, e.skill) : ""].filter(Boolean).join(" · ");
        return `<tr><td class="small">${fmtDate(e.t)}</td><td>${EV[e.ev] || K.esc(e.ev)}</td><td class="small">${K.esc(det)}</td></tr>`;
      }).join("")}</tbody></table></div></details></div>`;
  }

  /* Mistakes from the last 30 days: open until answered right twice after the last miss. */
  function fixCard(d, subject) {
    const { open, fixed } = E.mistakeQueue(d, subject);
    if (!open.length && !fixed.length) return "";
    const row = b => `<tr><td><b>${K.esc(KIDS_BANK.benchmark(subject, b.standard) || skillName(subject, b.skill))}</b><br><span class="muted small">${b.standard} · ${gradeName(b.grade)}</span></td>
      <td>${b.misses}</td><td>${fmtDate(b.lastMiss)}</td><td>${b.rightAfter >= 2 ? `<span class="badge ok">✅ fixed</span>` : `<span class="badge ${b.rightAfter ? "warn" : "bad"}">${b.rightAfter}/2 right since</span>`}</td></tr>`;
    return `<div class="card"><h3>🔁 Review — mistakes from the last 30 days</h3>
      <p class="small">${open.length} still open · ${fixed.length} fixed. Each day starts with a short Review round on the open ones; a benchmark counts as fixed after two right answers since the last miss.</p>
      <div style="overflow-x:auto"><table class="data wide"><thead><tr><th>Benchmark</th><th>Misses</th><th>Last missed</th><th>Status</th></tr></thead>
      <tbody>${open.slice(0, 15).map(row).join("")}${fixed.slice(0, 10).map(row).join("")}</tbody></table></div></div>`;
  }

  function levelsCard(d, subject) {
    const lv = E.strandLevels(d, subject);
    const keys = Object.keys(lv);
    if (!keys.length) return "";
    return `<div class="card"><h3>🧭 Level by area (latest explorer tests)</h3><div class="stat-grid">${keys.map(code => `<div class="stat"><b>${gradeName(lv[code])}</b><span>${K.esc(E.STRAND_NAMES[code] || code)}</span></div>`).join("")}</div>
      <p class="small muted">Highest grade passed in each area. The next explorer test starts each area here.</p></div>`;
  }

  /* Every benchmark of each grade the kid has been tested on, including ones not tried yet. */
  function coverageNote(d, kidId, subject) {
    if (subject !== "math" && subject !== "ela") return "";
    const cov = E.coverage(d, kidId, subject);
    if (!cov.length) return "";
    return `<p class="small">🗺️ <b>Benchmark coverage:</b> ${cov.map(c => `${gradeName(c.grade)} ${c.tested}/${c.total}`).join(" · ")}. The explorer test only samples a few benchmarks per grade to find the level; a daily <b>Benchmark check</b> (about 10 questions) tests the rest — school grade first, FAST focus benchmarks at the front.</p>`;
  }

  function benchmarkTable(subject, sessions) {
    const resp = sessions.flatMap(s => s.rounds.flatMap(r => r.responses));
    const grades = [...new Set(resp.map(r => r.grade))].sort((a, b) => a - b);
    if (!grades.length) return `<p class="muted">No questions answered yet.</p>`;
    return grades.map(g => {
      const codes = KIDS_BANK.benchmarksFor(subject, g);
      let tried = 0;
      const rows = codes.map(code => {
        const rs = resp.filter(r => r.standard === code);
        const c = rs.filter(r => r.correct).length;
        if (rs.length) tried++;
        const pct = rs.length ? c / rs.length : null;
        const badge = pct == null ? `<span class="badge">not tried yet</span>` : pct >= 0.8 ? `<span class="badge ok">✅ Strong</span>` : pct >= 0.6 ? `<span class="badge warn">🟡 Learning</span>` : `<span class="badge bad">🔴 Needs work</span>`;
        return `<tr><td><b>${code.replace(/^(MA|ELA)\.\d+\./, "")}</b></td><td>${K.esc(KIDS_BANK.benchmark(subject, code) || "")}</td><td>${rs.length ? `${c}/${rs.length}` : "—"}</td><td>${badge}</td></tr>`;
      }).join("");
      return `<details class="session" ${g === grades[grades.length - 1] ? "open" : ""}><summary><b>${gradeName(g)}</b> — ${tried} of ${codes.length} benchmarks tried</summary>
        <div style="overflow-x:auto"><table class="data wide"><thead><tr><th>Benchmark</th><th>What it is</th><th>Right</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div></details>`;
    }).join("");
  }

  function fastFocusCard(k, d, subject, sessions) {
    const codes = (k.focus && k.focus[subject]) || [];
    if (!codes.length) return "";
    const resp = sessions.flatMap(s => s.rounds.flatMap(r => r.responses));
    const rows = codes.map(code => {
      const rs = resp.filter(r => r.standard === code || (r.standard || "").split(/[,;\s]+/).includes(code));
      const c = rs.filter(r => r.correct).length;
      const skill = KIDS_BANK.skillsFor(subject, +((code.match(/\.(\d+)\./) || [])[1])).find(s2 => code === s2.id || code.startsWith(s2.id + "."));
      const st = !rs.length ? `<span class="badge">not practiced yet</span>`
        : c / rs.length >= 0.8 && rs.length >= 2 ? `<span class="badge ok">✅ improving</span>`
        : c / rs.length >= 0.6 ? `<span class="badge warn">🟡 getting there</span>` : `<span class="badge bad">🔴 still weak</span>`;
      return `<tr><td><b>${code}</b><br><span class="muted small">${skill ? K.esc(skill.name) : ""}</span></td><td>${rs.length}</td><td>${rs.length ? Math.round(100 * c / rs.length) + "%" : "—"}</td><td>${st}</td></tr>`;
    }).join("");
    return `<div class="card"><h3>📋 FAST report focus areas</h3><p class="small muted">Benchmarks missed on the school FAST test. The app shows these more often; this tracks how ${K.esc(k.name)} does on them here.</p>
      <table class="data wide"><thead><tr><th>Benchmark</th><th>Tried</th><th>Right</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  function sessionLog(d, s) {
    if (s.writing) {
      const t = K.writing.getText(d, s.rounds[0].w.textId);
      return `<details class="session"><summary><b>${fmtDate(s.startedAt)}</b> ${s.status === "active" ? `<span class="badge warn">in progress</span>` : ""} — ✍️ Writing: ${K.esc(t ? t.title : "")}</summary>
        ${(s.rounds[0].w.answers || []).map((a, i) => a ? `<p class="small"><b>${K.esc(t && t.prompts[i] ? t.prompts[i].text : "")}</b><br>${K.esc(a.text)}<br>${K.writing.TRAITS.filter(([k2]) => a.score && a.score[k2] > 0).map(([k2, l]) => `${l}: ${a.score[k2]}`).join(" · ")}</p>` : "").join("")}</details>`;
    }
    const head = s.rounds.map(r => { const sc = E.score({ responses: r.responses.filter(x => x.phase === "test") }); return r.kind === "explore" ? `Explorer ${sc.c}/${sc.n}` : r.kind === "train" ? (s.module === "review" ? "Review" : "Training") : `${gradeName(r.grade)} ${r.kind === "check" ? "check-up" : "challenge"} ${sc.c}/${sc.n}`; }).join(" → ");
    return `<details class="session"><summary><b>${fmtDate(s.startedAt)}</b> ${s.status === "active" ? `<span class="badge warn">in progress</span>` : ""} — ${head}</summary>
      ${s.rounds.map(r => `<h4>${roundTitle(r)}</h4>
        ${r.kind === "explore" && r.ex ? `<div style="overflow-x:auto"><table class="data wide"><thead><tr><th>Area</th><th>Passed up to</th><th>Where it got tricky</th><th>Missed</th></tr></thead><tbody>${strandRows(s.subject, r)}</tbody></table></div>` : ""}
        <table class="data wide log"><thead><tr><th>#</th><th>Part</th><th>Skill</th><th>Question</th><th>Their answer</th><th>Correct answer</th><th></th></tr></thead><tbody>
        ${r.responses.map((x, i) => {
          const it = E.getItem(d, x.itemId);
          if (!it) return `<tr><td>${i + 1}</td><td colspan="6" class="muted">(question no longer available: ${x.itemId})</td></tr>`;
          return `<tr class="${x.correct ? "" : "miss"}"><td>${i + 1}</td><td>${x.phase === "test" ? "Test" : "Practice"}${x.setup ? ` <span title="Set-up step: ${x.setup === "first" ? "right first try" : x.setup === "retry" ? "right on 2nd try" : "had to be shown"}">📝${x.setup === "first" ? "✓" : x.setup === "retry" ? "↻" : "✗"}</span>` : ""}${x.chat ? ` <span title="Talked with the tutor before answering">💬</span>` : ""}</td>
            <td class="small">${K.esc(skillName(s.subject, x.skill))}<br><span class="muted">${x.standard || ""} · D${x.difficulty}${it.ai ? " · AI" : ""}</span></td>
            <td class="small"><details><summary>${K.esc(strip(it.stem).slice(0, 110))}${strip(it.stem).length > 110 ? "…" : ""}</summary>
              <div class="logq">${K.html(it.stem, !!it.ai)}${it.choices ? `<ol type="A">${it.choices.map(c => `<li>${K.html(c, !!it.ai)}</li>`).join("")}</ol>` : ""}<div class="muted">${K.html(it.explain, !!it.ai)}</div></div></details></td>
            <td class="small">${x.timedOut ? "(ran out of time)" : K.esc(strip(K.answerText(it, x.given)))}</td><td class="small">${K.esc(strip(K.correctText(it)))}</td>
            <td>${x.timedOut ? "⏰" : x.correct ? "✅" : "❌"}</td></tr>`;
        }).join("")}</tbody></table>
        ${Object.keys(r.teachResults || {}).length ? `<p class="small">Taught: ${Object.entries(r.teachResults).map(([sk, v]) => `${K.esc(skillName(s.subject, sk))} — ${v === "passed" ? "✅ passed practice" : "🔴 needs more work"}`).join("; ")}</p>` : ""}`).join("")}
    </details>`;
  }

  /* ---- server mode: approved devices + AI usage ---- */
  function askText(msg, { type = "text", yes = "OK" } = {}) {
    return new Promise(res => {
      const o = document.createElement("div"); o.className = "modal";
      o.innerHTML = `<div class="card"><p>${K.esc(msg)}</p><input type="${type}" class="full" id="asktext" autocomplete="off"><div class="row"><button class="btn ghost" data-a="0">Cancel</button><button class="btn primary" data-a="1">${K.esc(yes)}</button></div></div>`;
      const done = v => { o.remove(); res(v); };
      o.addEventListener("click", e => { const a = e.target.dataset && e.target.dataset.a; if (a != null) done(a === "1" ? o.querySelector("#asktext").value : null); });
      o.querySelector("#asktext").addEventListener("keydown", e => { if (e.key === "Enter") done(e.target.value); });
      document.body.appendChild(o); o.querySelector("#asktext").focus();
    });
  }
  async function loadDevices() {
    const box = document.getElementById("devlist");
    if (!box) return;
    try {
      const { devices, current } = await K.sync.api("devices");
      const live = devices.filter(x => !x.revoked_at), gone = devices.filter(x => x.revoked_at);
      box.innerHTML = `<h4>Approved devices (${live.length})</h4>
        <div style="overflow-x:auto"><table class="data wide"><thead><tr><th>Device</th><th>Approved</th><th>Last used</th><th></th></tr></thead><tbody>
        ${live.map(x => `<tr><td><b>${K.esc(x.name)}</b>${x.id === current ? ` <span class="badge ok">this one</span>` : ""}</td><td class="small">${fmtDate(x.created_at)}</td><td class="small">${fmtDate(x.last_seen)}</td>
          <td><button class="btn small danger" data-revoke="${x.id}" data-self="${x.id === current ? 1 : 0}">${x.id === current ? "Sign out" : "Revoke"}</button></td></tr>`).join("")}</tbody></table></div>
        ${gone.length ? `<p class="small muted">${gone.length} revoked device${gone.length > 1 ? "s" : ""}: ${gone.map(x => K.esc(x.name)).join(", ")}</p>` : ""}`;
      box.querySelectorAll("[data-revoke]").forEach(b => b.addEventListener("click", async e => {
        const id = e.currentTarget.dataset.revoke, self = e.currentTarget.dataset.self === "1";
        let pin = "";
        if (self) { if (!(await ask("Sign this device out of the cloud? Connecting again needs the family PIN and an emailed code.", "Sign out"))) return; }
        else if ((K.sync.health() || {}).pin) { pin = await askText("Family PIN to revoke this device:", { type: "password", yes: "Revoke" }); if (pin == null) return; }
        else if (!(await ask("Revoke this device? It's cut off right away; reconnecting needs a new emailed code.", "Revoke"))) return;
        try {
          if (self) await K.sync.signOut(); else await K.sync.api(`devices/${id}/revoke`, { method: "POST", body: { pin } });
          toast(self ? "Signed out." : "Device revoked — it's cut off now.");
          if (self) login(); else loadDevices();
        } catch (err) { toast("❌ " + err.message); }
      }));
    } catch (e) { box.innerHTML = `<p class="small">❌ ${K.esc(e.message)}</p>`; }
    try {
      const u = await K.sync.api("ai/usage");
      const today = new Date().toISOString().slice(0, 10);
      const calls = u.usage.filter(r => r.day === today).reduce((a, r) => a + r.calls, 0);
      const out = document.getElementById("aiusage");
      if (out) out.innerHTML = `<h4>AI use</h4><p class="small">Today: <b>${calls}</b> of ${u.dailyLimit} calls allowed. Last 31 days:
        ${Object.entries(u.usage.reduce((m, r) => { m[r.model] = (m[r.model] || 0) + r.calls; return m; }, {})).map(([mdl, n]) => `${K.esc(mdl)} ${n}`).join(" · ") || "none yet"}.</p>`;
    } catch (e) {}
  }

  /* 🔊 Read-aloud voice settings (shared by every device; a device without the chosen built-in voice uses its best one) */
  function voiceSettingsHTML(st) {
    const v = K.voice.cfg(), ai = K.voice.canAI();
    return `<div class="voiceset"><label>🔊 Read-aloud voice <select id="vmode">
        <option value="ai" ${v.mode === "ai" ? "selected" : ""}>AI voice — sounds like a real person${ai ? "" : " (needs the Learning Quest server)"}</option>
        <option value="device" ${v.mode === "device" ? "selected" : ""}>This computer's built-in voice (free, works offline)</option></select></label>
      <label>AI voice <select id="vai">${K.voice.AI_VOICES.map(([id, name]) => `<option value="${id}" ${v.ai === id ? "selected" : ""}>${K.esc(name)}</option>`).join("")}</select></label>
      <label>Built-in voice <select id="vdev"><option value="">Automatic — the most natural one available</option></select></label>
      <p class="small muted">The built-in voice is also the backup when the AI voice can't be reached. The AI voice costs about $0.03 per 1,000 characters read (capped at about $1.80 a day).</p>
      <button type="button" class="btn small" id="vprev">▶ Preview</button></div>`;
  }
  function bindVoiceSettings() {
    const fill = () => {
      const sel = $("#vdev"); if (!sel) return;
      const want = K.voice.cfg().device, cur = sel.value || want;
      sel.innerHTML = `<option value="">Automatic — the most natural one available${K.voice.deviceVoice("") ? ` (${K.esc(K.voice.deviceVoice("").name)})` : ""}</option>` +
        K.voice.deviceVoices().map(x => `<option value="${K.esc(x.voiceURI)}" ${x.voiceURI === cur ? "selected" : ""}>${K.esc(x.name)}</option>`).join("");
    };
    fill();
    if (window.speechSynthesis) speechSynthesis.onvoiceschanged = fill;
    on("#vprev", "click", () => {
      if (K.voice.isSpeaking()) return K.voice.stop();
      K.voice.speak("Hi! I'm your reading buddy. Let's figure out this problem together, one step at a time.", { mode: $("#vmode").value, voice: $("#vai").value, device: $("#vdev").value });
    });
  }

  function settings() {
    const st = K.state.settings;
    const gradeOpts = (v, lo = 1, hi = 8) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).map(g => `<option ${g === +v ? "selected" : ""}>${g}</option>`).join("");
    $("#pbody").innerHTML = `
      <div class="card"><h3>Kids</h3>
        ${st.kids.map((k, ki) => `<fieldset class="kidset"><legend>${k.avatar} ${K.esc(k.name)}</legend>
          <label>Name <input data-k="${ki}" data-f="name" value="${K.esc(k.name)}"></label>
          <label>Avatar <select data-k="${ki}" data-f="avatar">${K.AVATARS.map(a => `<option ${a === k.avatar ? "selected" : ""}>${a}</option>`).join("")}</select></label>
          <label>PIN <input data-k="${ki}" data-f="pin" value="${K.esc(k.pin)}" maxlength="4" inputmode="numeric" pattern="[0-9]{4}"></label>
          <label>School grade <select data-k="${ki}" data-f="grade">${gradeOpts(k.grade, 1, 8)}</select></label>
          ${Object.entries(K.SUBJECTS).filter(([, s]) => s.levels).map(([sid, s]) => `<label>${s.name}: check-up grade <select data-k="${ki}" data-s="${sid}" data-f="start">${gradeOpts(k.subjects[sid].start, 3, 8)}</select></label>
            <label>${s.name}: climb up to grade <select data-k="${ki}" data-s="${sid}" data-f="max">${gradeOpts(k.subjects[sid].max, 3, 10)}</select></label>`).join("")}
          ${Object.entries(K.SUBJECTS).filter(([, s]) => s.focus).map(([sid, s]) => `<label class="full">${s.name} focus benchmarks (from FAST report, comma-separated)
            <textarea data-focus="${ki}" data-s="${sid}" rows="2">${K.esc(((k.focus || {})[sid] || []).join(", "))}</textarea></label>`).join("")}
          <div class="full"><b>Daily goal (minutes per subject; 0 = rest day)</b>
            <div style="overflow-x:auto"><table class="data goals"><thead><tr><th></th>${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>
            ${Object.entries(K.SUBJECTS).map(([sid, s]) => `<tr><td>${s.icon} ${s.name}</td>${((k.goals || K.DEFAULT_GOALS())[sid] || []).map((m, di) => `<td><input type="number" min="0" max="240" step="5" data-goal="${ki}" data-s="${sid}" data-day="${di}" value="${m}"></td>`).join("")}</tr>`).join("")}
            </tbody></table></div></div>
          <button class="btn small danger" data-reset="${k.id}">Reset ${K.esc(k.name)}'s progress…</button>
        </fieldset>`).join("")}
        <p class="muted small">Grades with a built-in question bank: Math ${KIDS_BANK.grades("math").join(", ") || "none"} · Reading ${KIDS_BANK.grades("ela").join(", ") || "none"}. Higher grades need AI practice turned on.</p>
      </div>
      <div class="card"><h3>Test settings</h3>
        <label>Parent PIN <input id="ppin" value="${K.esc(st.parentPin)}" maxlength="4" inputmode="numeric"></label>
        <label>Learning flow <select id="flow"><option value="cycle" ${st.flow !== "free" ? "selected" : ""}>Cycle (recommended): test → analysis → teaching → training → memory review → test</option><option value="free" ${st.flow === "free" ? "selected" : ""}>Free choice: kids pick a mission or training</option></select></label>
        <label>Cycle: start a new explorer test at least every <input id="retest" type="number" min="3" max="60" value="${st.retestDays || 14}"> days</label>
        <label>Explorer test: each part is at most <input id="partmin" type="number" min="10" max="90" value="${st.partMinutes || 40}"> minutes</label>
        <label><input type="checkbox" id="calkids" ${st.calendarKids !== false ? "checked" : ""}> Show the goal calendar on the kids' home screen</label>
        <h4>🏆 Contest dates (shown as a countdown on the Math Competitions card)</h4>
        ${[0, 1, 2].map(i => { const c = (st.contests || [])[i] || {}; return `<label>Contest <input data-contest="${i}" data-f="name" value="${K.esc(c.name || ["CML", "MOEMS", "Math Kangaroo"][i])}" style="max-width:12em"> on <input type="date" data-contest="${i}" data-f="date" value="${K.esc(c.date || "")}"></label>`; }).join("")}
        <h4>👀 Focus monitor</h4>
        <label>Nudge a kid ("Still there?") after <input id="fnudge" type="number" min="30" max="600" value="${(st.focus || {}).nudgeSec || 90}"> seconds without touching the screen</label>
        <label><input type="checkbox" id="falerts" ${(st.focus || {}).alerts !== false ? "checked" : ""}> Email me when a kid stops working mid-session (idle, another tab, or app closed) and today's goal isn't done</label>
        <label>…after <input id="falert" type="number" min="2" max="60" value="${(st.focus || {}).alertMin || 5}"> minutes (at most one email per kid every 30 minutes)</label>
        <label><input type="checkbox" id="fcheck" ${(st.focus || {}).check !== false ? "checked" : ""}> Attention check: to get back to work the kid must <b>type a number</b> shown on screen — after being in another tab/app for <input id="fawaycheck" type="number" min="20" max="600" value="${(st.focus || {}).awayCheckSec || 60}"> seconds, or when a "still there?" nudge is ignored</label>
        <label><input type="checkbox" id="qtvis" ${(st.qTimer || {}).visible !== false ? "checked" : ""}> Show the question countdown (⏱) on screen</label>
        <label><input type="checkbox" id="qton" ${(st.qTimer || {}).on !== false ? "checked" : ""}> Question timer: after this time, ask “15 more seconds or cancel?” (cancel is automatic after 10 s)</label>
        <label>Timer: math question (seconds) <input id="qtmath" type="number" min="30" max="600" value="${(st.qTimer || {}).math || 120}"></label>
        <label>Timer: reading question (seconds) <input id="qtela" type="number" min="30" max="600" value="${(st.qTimer || {}).ela || 90}"></label>
        <label>Timer: extra time to read a new passage (seconds) <input id="qtpass" type="number" min="0" max="900" value="${(st.qTimer || {}).passage || 240}"></label>
        <label>Timer: each writing answer (minutes) <input id="qtwrite" type="number" min="3" max="30" value="${(st.qTimer || {}).write || 10}"></label>
        <label>Test style <select id="tmode"><option value="explore" ${st.testMode !== "classic" ? "selected" : ""}>Explorer — adaptive, keeps going until it finds the tricky spots (recommended)</option><option value="classic" ${st.testMode === "classic" ? "selected" : ""}>Classic — fixed check-up, then challenge rounds</option></select></label>
        <label>Explorer: safety cap on questions in one whole test (all parts) <input id="xmax" type="number" min="20" max="200" value="${st.exploreMax || 120}"></label>
        <label>Explorer: skills to teach right after the test <input id="tmax" type="number" min="1" max="15" value="${st.teachMax || 6}"></label>
        <label>Classic: check-up length (questions) <input id="tlen" type="number" min="10" max="30" value="${st.testLength}"></label>
        <label>Classic: challenge round length <input id="clen" type="number" min="5" max="25" value="${st.climbLength}"></label>
        <label><input type="checkbox" id="autolvl" ${st.autoLevel !== false ? "checked" : ""}> Start each mission at the kid's level (highest grade passed). Untick to always start at the check-up grade.</label>
        <label>📝 “Set it up first” on math word problems <select id="setupm"><option value="all" ${(st.setupMode || "all") === "all" ? "selected" : ""}>During tests and practice</option><option value="practice" ${st.setupMode === "practice" ? "selected" : ""}>Practice only</option><option value="off" ${st.setupMode === "off" ? "selected" : ""}>Off</option></select></label>
        <label><input type="checkbox" id="tutoron" ${(st.tutor || {}).enabled !== false ? "checked" : ""}> 💬 Tutor chat on questions and lessons (needs AI turned on)</label>
        <label><input type="checkbox" id="tutortest" ${(st.tutor || {}).inTests !== false ? "checked" : ""}> Allow the tutor during tests. It only explains what a question is asking, and those answers are marked 💬 in the report.</label>
        ${voiceSettingsHTML(st)}
        <label>Practice questions per missed skill <input id="plen" type="number" min="2" max="6" value="${st.practiceCount}"></label>
        <label><input type="checkbox" id="mastery" ${st.masteryMode !== false ? "checked" : ""}> 🌱 Mastery mode for Math and Reading: three levels per skill, spaced reviews, monthly placement test</label>
        <label>New skills per day, per subject <input id="newpd" type="number" min="1" max="6" value="${st.newPerDay || 3}"></label>
        <label>After 2 challenge grades, keep climbing while score ≥ <input id="keep" type="number" min="50" max="100" value="${Math.round(st.keepClimbingAt * 100)}">%</label>
      </div>
${K.sync.mode() === "api" ? `      <div class="card"><h3>☁️ Cloud &amp; devices</h3>
        <p class="small muted">Progress and settings are saved on the Learning Quest server. A new device connects once with a code emailed to you; the AI key and other secrets never leave the server.</p>
        <p class="small">${cloudStatusText()}</p>
        <div id="devlist"><p class="muted small">Loading approved devices…</p></div>
        <div id="aiusage"></div>
      </div>
` : `      <div class="card"><h3>☁️ Cloud sync</h3>
        <p class="small muted">Saves progress and settings to your private GitHub repo so every computer shares them. Enter this once on each computer. The token stays on this device only.</p>
        <label>Data repo <input id="cloudrepo" value="${K.esc(K.sync.cfg().repo)}" placeholder="owner/repo"></label>
        <label>GitHub token <input id="cloudtoken" type="password" value="${K.esc(K.sync.cfg().token)}" placeholder="github_pat_..." autocomplete="off"></label>
        <p class="small muted">Create one at github.com → Settings → Developer settings → Fine-grained tokens: Repository access “Only select repositories” → <b>${K.esc(K.sync.cfg().repo || "your data repo")}</b>; Permissions → Contents: <b>Read and write</b>.</p>
        <button class="btn small" id="cloudsave">Save &amp; sync now</button> <span id="cloudres" class="small">${cloudStatusText()}</span>
        ${K.sync.enabled() ? `<p class="small"><b>Set up another computer:</b> <button class="btn small" id="cloudlink">📋 Copy setup link</button> then open that link on the other computer (or paste it into its cloud screen). <span class="muted">The link contains the token — send it only to yourself.</span> <span id="linkres"></span></p>` : ""}
      </div>
`}
      <div class="card"><h3>🤖 AI practice (optional)</h3>
        ${FRAMED ? `<p class="small"><b>Note:</b> AI practice can't connect from inside the claude.ai page. It works when the app is opened from its own web address or from the files on a computer.</p>` : ""}
        <p class="small muted">When on, the app asks Claude to write extra practice questions when the built-in bank runs out for a skill, builds rounds for grades beyond the bank, writes the “set it up first” steps for math word problems, powers the 💬 tutor chat, and adds an “explain my mistake another way” button. Needs an Anthropic API key (console.anthropic.com). The key is saved with the settings in your private data repo, so every connected device uses it — set a monthly spend limit for it in the Anthropic console.</p>
        <label><input type="checkbox" id="aion" ${st.ai.enabled ? "checked" : ""}> Turn on AI practice</label>
        ${K.sync.mode() === "api" ? `<p class="small">🔒 The AI key is kept on the Learning Quest server; devices never see it.</p>` : `<label>API key <input id="aikey" type="password" value="${K.esc(st.ai.apiKey)}" placeholder="sk-ant-..." autocomplete="off"></label>`}
        <label>Main model — questions, grading, lessons, reports <input id="aimodel" value="${K.esc(st.ai.model)}" placeholder="claude-sonnet-5-5"></label>
        <label>Quick model — tutor chat, “explain another way” <input id="aiquick" value="${K.esc(st.ai.quickModel || "")}" placeholder="claude-haiku-5-5"></label>
        <p class="small muted">Recommended: <b>claude-sonnet-5-5</b> as main (reliable answer keys) and <b>claude-haiku-5-5</b> as quick (about 1/20th of Sonnet's price).</p>
        <button class="btn small" id="aitest">Test connection</button> <span id="aires" class="small"></span>
      </div>
      <div class="card"><h3>Backup</h3>
        <p class="small muted">Progress is saved in this browser only. Make a backup now and then (and before clearing Safari data).</p>
        <div class="row" style="justify-content:flex-start">
          ${FRAMED ? "" : `<button class="btn small" id="exp">⬇ Download backup file</button>`}
          <button class="btn small" id="copybk">📋 Copy backup text</button>
          <label class="btn small">⬆ Restore from file <input type="file" id="imp" accept="application/json,.json" hidden></label>
        </div>
        <label class="full">Or paste backup text here to restore <textarea id="bktext" rows="3" placeholder="Paste the copied backup text"></textarea></label>
        <button class="btn small" id="restoretxt">Restore pasted backup</button> <span id="bkres" class="small"></span>
      </div>
      <div class="row"><button class="btn primary big" id="save">Save settings</button></div>`;
    on("[data-reset]", "click", e => {
      const id = e.currentTarget.dataset.reset;
      const name = st.kids.find(k => k.id === id).name;
      ask(`Erase ALL of ${name}'s progress and history? This can't be undone (make a backup first).`, "Erase").then(yes => {
        if (!yes) return;
        delete K.state.data[id]; K.kidData(K.state, id).resetAt = Date.now(); K.save(); toast("Progress erased."); settings();
      });
    });
    on("#exp", "click", K.exportBackup);
    if (K.sync.mode() === "api") loadDevices();
    on("#cloudlink", "click", () => {
      const link = K.sync.setupLink();
      const done = () => { $("#linkres").textContent = "✅ Copied."; };
      const fallback = () => { const ta = $("#bktext"); ta.value = link; ta.focus(); ta.select(); $("#linkres").textContent = "Selected in the box below — press Copy."; };
      try { navigator.clipboard.writeText(link).then(done, fallback); } catch (e) { fallback(); }
    });
    on("#copybk", "click", () => {
      const txt = JSON.stringify(K.state);
      const done = () => { $("#bkres").textContent = "✅ Copied. Paste it into a note or email to keep it safe."; };
      const fallback = () => { const ta = $("#bktext"); ta.value = txt; ta.focus(); ta.select(); $("#bkres").textContent = "Selected — press Copy."; };
      try { navigator.clipboard.writeText(txt).then(done, fallback); } catch (e) { fallback(); }
    });
    on("#restoretxt", "click", () => {
      const txt = $("#bktext").value.trim(); if (!txt) return;
      ask("Replace everything on this device with the pasted backup?", "Restore").then(yes => {
        if (!yes) return;
        try {
          const stt = JSON.parse(txt);
          if (stt.version !== 1 || !stt.settings || !stt.data) throw new Error("That isn't a Learning Quest backup.");
          localStorage.setItem(K.STORE_KEY, JSON.stringify(stt)); K.state = K.loadState(); toast("Backup restored."); parent();
        } catch (e) { $("#bkres").textContent = "❌ " + e.message; }
      });
    });
    on("#imp", "change", e => {
      const f = e.target.files[0]; if (!f) return;
      ask("Replace everything on this device with the backup file?", "Restore").then(yes => {
        if (yes) K.importBackup(f, err => { toast(err ? "Restore failed: " + err.message : "Backup restored."); parent(); });
      });
    });
    on("#cloudsave", "click", async () => {
      K.sync.setCfg({ repo: $("#cloudrepo").value.trim(), token: $("#cloudtoken").value.trim() });
      const res = $("#cloudres");
      res.textContent = "⏳ Syncing…";
      const changed = await K.sync.now();
      if (res.isConnected) res.innerHTML = cloudStatusText();
      if (changed) toast("Pulled progress from the cloud.");
      if (K.sync.status.state === "ok") setTimeout(parent, 800);
    });
    on("#aitest", "click", async () => {
      collect(); K.state.settings.updatedAt = Date.now(); K.save();
      const out = $("#aires"); out.textContent = "Testing…";
      if (!K.ai.ready()) { out.textContent = "Turn AI on and enter a key first."; return; }
      try { const r = await K.ai.test(); out.textContent = "✅ " + r; } catch (e) { out.textContent = "❌ " + e.message; }
    });
    function collect() {
      app.querySelectorAll("[data-k]").forEach(el => {
        const k = st.kids[+el.dataset.k], f = el.dataset.f;
        let v = el.value;
        if (["grade", "start", "max"].includes(f)) v = +v;
        if (el.dataset.s) k.subjects[el.dataset.s][f] = v; else k[f] = v;
      });
      app.querySelectorAll("[data-focus]").forEach(el => {
        const k = st.kids[+el.dataset.focus];
        k.focus = k.focus || {};
        k.focus[el.dataset.s] = el.value.split(/[,\s]+/).map(x => x.trim()).filter(Boolean);
      });
      st.kids.forEach(k => Object.values(k.subjects).forEach(s => { if (s.max < s.start) s.max = s.start; }));
      app.querySelectorAll("[data-goal]").forEach(el => {
        const k = st.kids[+el.dataset.goal];
        k.goals = k.goals || K.DEFAULT_GOALS();
        k.goals[el.dataset.s][+el.dataset.day] = Math.max(0, Math.min(240, Math.round(+el.value || 0)));
      });
      st.flow = $("#flow").value;
      st.retestDays = Math.max(3, Math.min(60, +$("#retest").value || 14));
      st.partMinutes = Math.max(10, Math.min(90, +$("#partmin").value || 40));
      st.calendarKids = $("#calkids").checked;
      st.contests = [0, 1, 2].map(i => ({ name: (app.querySelector(`[data-contest="${i}"][data-f="name"]`) || {}).value || "", date: (app.querySelector(`[data-contest="${i}"][data-f="date"]`) || {}).value || "" })).filter(c => c.name);
      st.focus = { nudgeSec: Math.max(30, Math.min(600, +$("#fnudge").value || 90)), alertMin: Math.max(2, Math.min(60, +$("#falert").value || 5)), alerts: $("#falerts").checked,
        check: $("#fcheck").checked, awayCheckSec: Math.max(20, Math.min(600, +$("#fawaycheck").value || 60)) };
      st.qTimer = { on: $("#qton").checked, math: Math.max(30, Math.min(600, +$("#qtmath").value || 120)), ela: Math.max(30, Math.min(600, +$("#qtela").value || 90)),
        passage: Math.max(0, Math.min(900, +$("#qtpass").value || 0)), write: Math.max(3, Math.min(30, +$("#qtwrite").value || 10)), visible: $("#qtvis").checked };
      st.parentPin = $("#ppin").value.trim() || st.parentPin;
      st.testLength = Math.max(10, Math.min(30, +$("#tlen").value || 24));
      st.climbLength = Math.max(5, Math.min(25, +$("#clen").value || 15));
      st.autoLevel = $("#autolvl").checked;
      st.testMode = $("#tmode").value;
      st.exploreMax = Math.max(20, Math.min(200, +$("#xmax").value || 120));
      st.teachMax = Math.max(1, Math.min(15, +$("#tmax").value || 6));
      st.practiceCount = Math.max(2, Math.min(6, +$("#plen").value || 3));
      st.keepClimbingAt = Math.max(0.5, Math.min(1, (+$("#keep").value || 80) / 100));
      st.setupMode = $("#setupm").value;
      st.masteryMode = $("#mastery").checked;
      st.newPerDay = Math.max(1, Math.min(6, +$("#newpd").value || 3));
      st.tutor = { enabled: $("#tutoron").checked, inTests: $("#tutortest").checked };
      st.voice = { mode: $("#vmode").value, ai: $("#vai").value, device: $("#vdev").value };
      st.ai.enabled = $("#aion").checked;
      if ($("#aikey")) st.ai.apiKey = $("#aikey").value.trim();
      st.ai.model = $("#aimodel").value.trim() || "claude-sonnet-5-5";
      st.ai.quickModel = $("#aiquick").value.trim() || "claude-haiku-5-5";
    }
    bindVoiceSettings();
    on("#save", "click", () => {
      const bad = st.kids.length && [...app.querySelectorAll('[data-f="pin"]')].some(i => !/^\d{4}$/.test(i.value)) || !/^\d{4}$/.test($("#ppin").value);
      if (bad) return toast("PINs must be exactly 4 digits.");
      collect(); K.state.settings.updatedAt = Date.now(); K.save(); toast("Settings saved."); parent();
    });
  }

  /* helpers for screens that live in other files (js/cs.js) */
  K.app = { render, on, $, $$, toast, ask, home, run, summary, logEv, kd, kid, speakBtn, pauseBtn, bindPause, moduleIntro, startModule };

  /* ================= boot ================= */
  K.state = K.loadState();
  K.saveLocal();
  /* The old address (GitHub Pages): save this device's last progress to the old cloud, then move to the new site. */
  function moved() {
    render(`<div class="center-screen"><div class="card" style="max-width:520px;text-align:center">
      <div class="big-emoji">🚚✨</div><h2>Learning Quest has moved!</h2>
      <p id="mvmsg">⏳ Saving your progress first…</p>
      <div class="row" style="justify-content:center"><a class="btn primary big hidden" id="mvgo" href="${K.HOME_URL}">Go to the new Learning Quest →</a></div>
      <p class="small muted" id="mvnote"></p></div></div>`);
    const go = () => { $("#mvgo").classList.remove("hidden"); setTimeout(() => { location.href = K.HOME_URL; }, 2500); };
    const hasData = Object.values(K.state.data || {}).some(d => (d.sessions || []).length);
    if (!K.sync.enabled()) {
      $("#mvmsg").textContent = hasData ? "This computer wasn't saving to the cloud, so first download a backup of its progress." : "Nothing to save on this computer.";
      if (hasData) { $("#mvnote").innerHTML = `<button class="btn" id="mvbk">⬇ Download backup file</button> — a parent can load it on the new site (Parent view → Settings → Backup).`; on("#mvbk", "click", () => { K.exportBackup(); go(); }); }
      else go();
      return;
    }
    K.sync.now().then(() => {
      const ok = K.sync.status.state === "ok";
      $("#mvmsg").textContent = ok ? "✅ Progress saved. Taking you to the new site…" : "⚠️ Couldn't save to the cloud (" + K.sync.status.msg + ").";
      if (!ok) { $("#mvnote").innerHTML = `<button class="btn" id="mvbk">⬇ Download backup file</button> to keep this computer's progress safe, then continue.`; on("#mvbk", "click", () => { K.exportBackup(); go(); }); }
      else go();
    });
  }
  if (/github\.io$/.test(location.hostname)) { moved(); return; }

  K.sync.detect().then(() => {
    const linked = K.sync.mode() === "github" && K.sync.takeSetupLink();
    if (!K.sync.enabled()) cloudGate(login, "start"); else login();
    if (linked) toast("☁️ Cloud sync is set up on this computer.");
    if (K.sync.enabled()) K.sync.now().then(changed => { if (changed && !UI.kidId && document.querySelector(".login")) login(); });
  });
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
