/* Daily plan: active-time tracking, daily goals + calendar, the learning cycle, and the per-question timer.

   Time: while a kid is on a session screen (and has touched/typed/scrolled in the last 3 minutes, page visible),
   seconds are added to kd.days["YYYY-MM-DD"][subject][deviceId]. Per-device counters merge safely across computers.
   Days before tracking existed are estimated from answer timestamps.

   Cycle (default flow): Explorer test (analytics) -> results + review (analysis) -> learning path (teaching)
   -> training on everything else that test found -> spaced reviews (repetition) -> new Explorer test. */
K.plan = (function () {
  const E = () => K.engine;
  const S = () => K.state.settings;
  const TICK = 5, IDLE = 180;

  let dev;
  try { dev = localStorage.getItem("kidsLearn.device"); if (!dev) { dev = "d" + K.uid(); localStorage.setItem("kidsLearn.device", dev); } }
  catch (e) { dev = "d" + K.uid(); }

  const pad = n => String(n).padStart(2, "0");
  const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };

  /* ---------------- active-time clock ---------------- */
  let work = null, lastInput = Date.now(), ticks = 0;
  ["pointerdown", "keydown", "scroll", "touchstart", "mousemove", "wheel", "input"].forEach(ev =>
    window.addEventListener(ev, () => { lastInput = Date.now(); }, { passive: true, capture: true }));
  function setWork(w) {
    const was = work;
    work = w; lastInput = Date.now();
    if (!w && was) focusStop(was);
    if (w && (!was || was.sess !== w.sess)) { focus.state = null; focusTick(); }
  }
  function addTime(w, sec) {
    const kd = K.kidData(K.state, w.kidId);
    const day = kd.days[dayKey()] = kd.days[dayKey()] || {};
    const s = day[w.subject] = day[w.subject] || {};
    s[dev] = (s[dev] || 0) + sec;
    if (w.sess) {
      w.sess.activeSec = (w.sess.activeSec || 0) + sec;
      const r = w.sess.rounds[w.sess.roundIdx];
      if (r && r.kind === "explore" && r.phase === "quiz" && r.ex) r.ex.partSec = (r.ex.partSec || 0) + sec;
      w.sess.updatedAt = Date.now();
    }
    K.saveLocal();
    if (++ticks % 12 === 0 && K.sync) K.sync.schedule(2000);   // push to the cloud about once a minute while working
  }
  setInterval(() => {
    focusTick();
    if (!work || !K.state || document.visibilityState !== "visible") return;
    if (Date.now() - lastInput > IDLE * 1000) return;
    addTime(work, TICK);
  }, TICK * 1000);

  /* ---------------- focus monitor ----------------
     During a session: working | idle (visible, no touch/typing) | away (another tab/app).
     The kid gets a friendly nudge when idle; the tab title calls them back when away; the server gets a
     heartbeat every minute (and on every change) and emails the parent if they stop for too long. */
  const focus = { state: null, since: 0, beat: 0, nudged: 0, warned: false };
  const fcfg = () => Object.assign({ nudgeSec: 90, alertMin: 5, alerts: true, check: true, awayCheckSec: 60 }, (K.state && K.state.settings.focus) || {});
  const TITLE = document.title;
  let titleTimer = null;
  function focusState() {
    if (document.visibilityState !== "visible") return "away";
    if (document.querySelector(".attn")) return "idle";
    return Date.now() - lastInput > fcfg().nudgeSec * 1000 ? "idle" : "working";
  }
  function heartbeat(w, state) {
    if (!K.sync || K.sync.mode() !== "api" || !K.sync.enabled() || !w) return;
    const kid = (K.state.settings.kids || []).find(k => k.id === w.kidId);
    const t = kid ? today(kid, K.kidData(K.state, w.kidId), w.subject) : null;
    const body = { kidId: w.kidId, state, subject: w.subject, sessionId: w.sess && w.sess.id, screen: K.screenNow, goalLeft: t ? Math.max(0, t.goal - t.min) : null };
    fetch("api/v1/presence", { method: "POST", keepalive: true, headers: { "content-type": "application/json", Authorization: "Bearer " + K.sync.devToken() }, body: JSON.stringify(body) }).catch(() => {});
    focus.beat = Date.now();
  }
  function focusTick() {
    if (!work || !K.state) return;
    const st = focusState(), now = Date.now();
    if (st !== focus.state) {
      const prev = focus.state, dur = Math.round((now - focus.since) / 1000);
      if ((prev === "away" || prev === "idle") && dur >= 20) K.logEvent(work.kidId, prev, { s: work.subject, sec: dur });
      if (prev === "away" && dur >= 20) {
        if (fcfg().check && dur >= (fcfg().awayCheckSec || 60)) attentionCheck("away", dur); else welcomeBack(dur);
      }
      if (st === "away") startTitleFlash(); else stopTitleFlash();
      if (st !== "idle") hideNudge();
      focus.state = st; focus.since = now; focus.nudged = 0; focus.warned = false;
      heartbeat(work, st);
    } else if (now - focus.beat > 60e3) heartbeat(work, st);
    if (st === "idle") {
      const idleSec = (now - lastInput) / 1000, c = fcfg();
      if (!focus.nudged) { focus.nudged = now; showNudge(false); }
      if (!focus.warned && idleSec > Math.max(60, c.alertMin * 60 - 60)) { focus.warned = true; if (c.check) attentionCheck("idle", Math.round(idleSec)); else showNudge(true); }
    }
  }
  function focusStop(w) { stopTitleFlash(); hideNudge(); heartbeat(w, "stopped"); focus.state = null; }
  document.addEventListener("visibilitychange", focusTick);
  window.addEventListener("pagehide", () => { if (work) heartbeat(work, "stopped"); });
  ["pointerdown", "keydown", "touchstart"].forEach(ev => window.addEventListener(ev, () => { if (focus.state === "idle") setTimeout(focusTick, 0); }, { passive: true, capture: true }));

  function startTitleFlash() {
    stopTitleFlash();
    let on = false;
    titleTimer = setInterval(() => { on = !on; document.title = on ? "⏰ Come back to Learning Quest!" : TITLE; }, 1000);
  }
  function stopTitleFlash() { clearInterval(titleTimer); titleTimer = null; document.title = TITLE; }
  function chime() {
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      [660, 880].forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + i * 0.18;
        o.frequency.value = f; g.gain.setValueAtTime(0.08, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.3);
        o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + 0.32);
      });
    } catch (e) {}
  }
  function showNudge(warn) {
    hideNudge();
    const o = document.createElement("div");
    o.className = "nudge" + (warn ? " warn" : "");
    o.innerHTML = warn
      ? `<div class="card"><div class="big-emoji">⏳</div><h3>Are you still working?</h3><p>If you don't come back soon, your parent will get a message.</p><button class="btn primary big">I'm back! 💪</button></div>`
      : `<div class="card"><div class="big-emoji">👋</div><h3>Still there?</h3><p>Tap to keep going — you've got this!</p><button class="btn primary big">Keep going 💪</button></div>`;
    o.addEventListener("click", () => { lastInput = Date.now(); hideNudge(); focusTick(); });
    document.body.appendChild(o);
    chime();
  }
  function hideNudge() { document.querySelectorAll(".nudge").forEach(n => n.remove()); }

  /* Attention check: the kid must type the number shown to get back to work (a tap isn't enough).
     Shown after coming back from another tab/app for a while, or when a "still there?" nudge was ignored. */
  function attentionCheck(reason, sec) {
    if (document.querySelector(".attn")) return;
    hideNudge();
    const code = String(1000 + Math.floor(Math.random() * 9000));
    const shownAt = Date.now();
    let misses = 0;
    const o = document.createElement("div");
    o.className = "nudge attn";
    o.innerHTML = `<div class="card"><div class="big-emoji">${reason === "away" ? "👀" : "⏳"}</div>
      <h3>${reason === "away" ? `You were away ${sec >= 90 ? Math.round(sec / 60) + " minutes" : sec + " seconds"}.` : "Are you still working?"}</h3>
      <p>Type this number to get back to your work:</p>
      <div class="attn-code" aria-label="${code.split("").join(" ")}">${code}</div>
      <input class="attn-in" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="Type the number">
      <p class="small muted">${fcfg().alerts ? "If you don't come back soon, your parent gets a message." : ""}</p></div>`;
    document.body.appendChild(o);
    const inp = o.querySelector(".attn-in");
    setTimeout(() => inp.focus(), 50);
    inp.addEventListener("input", () => {
      lastInput = Date.now();
      const v = inp.value.replace(/\D/g, "");
      if (v.length < 4) return;
      if (v === code) {
        o.remove();
        if (work) K.logEvent(work.kidId, "attention-check", { s: work.subject, reason, sec: Math.round((Date.now() - shownAt) / 1000), misses });
        welcomeBack(0, true);
        focusTick();
      } else { misses++; inp.value = ""; o.querySelector(".card").classList.add("shake"); setTimeout(() => o.querySelector(".card").classList.remove("shake"), 400); }
    });
    chime();
  }
  function welcomeBack(sec, checked) {
    const t = document.createElement("div"); t.className = "toast";
    t.textContent = checked ? "👍 Great — back to work!" : `👋 Welcome back! You were away ${sec >= 90 ? Math.round(sec / 60) + " minutes" : sec + " seconds"}. Let's keep going 💪`;
    document.body.appendChild(t); setTimeout(() => t.remove(), 3500);
  }

  /* Estimated seconds per day/subject from answer timestamps (for days before the clock existed). */
  function estimates(kd) {
    const by = {};
    for (const subject of Object.keys(K.SUBJECTS)) {
      const ts = [];
      kd.sessions.filter(s => s.subject === subject).forEach(s => s.rounds.forEach(r => {
        (r.responses || []).forEach(x => ts.push(x.at));
        ((r.w && r.w.answers) || []).forEach(a => a && a.at && ts.push(a.at));
      }));
      ts.sort((a, b) => a - b);
      for (let i = 0; i < ts.length; i++) {
        const k = dayKey(ts[i]);
        const gap = i && dayKey(ts[i - 1]) === k ? Math.min(240, (ts[i] - ts[i - 1]) / 1000) : 60;
        const d = by[k] = by[k] || {};
        d[subject] = (d[subject] || 0) + gap;
      }
    }
    return by;
  }
  function minutes(kd, key, subject, est) {
    const tracked = ((kd.days || {})[key] || {})[subject];
    if (tracked) return Object.values(tracked).reduce((a, b) => a + b, 0) / 60;
    const e = ((est || estimates(kd))[key] || {})[subject];
    return e ? e / 60 : 0;
  }
  function goal(kid, subject, date) {
    const g = (kid.goals || K.DEFAULT_GOALS())[subject] || [];
    return +g[(date instanceof Date ? date : new Date(date)).getDay()] || 0;
  }
  function today(kid, kd, subject) {
    const m = minutes(kd, dayKey(), subject);
    const gl = goal(kid, subject, new Date());
    return { min: Math.floor(m), goal: gl, met: gl > 0 && m >= gl, pct: gl ? Math.min(1, m / gl) : 1 };
  }

  /* ---------------- calendar ---------------- */
  function calendarHTML(kid, kd, offset = 0, opts = {}) {
    const now = new Date();
    const first = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    const daysIn = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const est = estimates(kd);
    const subs = Object.entries(K.SUBJECTS);
    const tally = Object.fromEntries(subs.map(([sid]) => [sid, { met: 0, goalDays: 0 }]));
    const todayKey = dayKey();
    let cells = "";
    for (let i = 0; i < first.getDay(); i++) cells += `<div class="cal-day blank"></div>`;
    for (let d = 1; d <= daysIn; d++) {
      const date = new Date(first.getFullYear(), first.getMonth(), d);
      const key = dayKey(date.getTime());
      const future = key > todayKey;
      let anyGoal = false, allMet = true, any = false;
      const chips = subs.map(([sid, s]) => {
        const m = minutes(kd, key, sid, est), g = goal(kid, sid, date);
        const met = g > 0 && m >= g;
        if (g > 0) { anyGoal = true; if (!met) allMet = false; if (!future) { tally[sid].goalDays++; if (met) tally[sid].met++; } }
        if (m >= 1) any = true;
        const cls = g === 0 ? (m >= 1 ? "extra" : "rest") : met ? "ok" : m >= 1 ? "part" : future ? "" : key === todayKey ? "" : "miss";
        const txt = met ? "✓" : m >= 1 ? Math.round(m) + "m" : "";
        if (g === 0 && m < 1) return "";                     // optional subject, nothing done: no chip
        return `<span class="cal-chip ${cls}" style="--c:${s.color}" title="${s.name}: ${Math.round(m)} of ${g} min">${s.icon}<b>${txt}</b></span>`;
      }).join("");
      const cls = future ? "future" : !anyGoal ? "rest" : allMet ? "ok" : any ? "part" : key === todayKey ? "" : "miss";
      cells += `<div class="cal-day ${cls} ${key === todayKey ? "today" : ""}"><span class="d">${d}</span>${future ? "" : chips}</div>`;
    }
    // streak: consecutive goal days (ending today or yesterday) where every subject goal was met
    let streak = 0;
    for (let back = 0; back < 120; back++) {
      const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - back);
      const key = dayKey(date.getTime());
      const gs = subs.filter(([sid]) => goal(kid, sid, date) > 0);
      if (!gs.length) continue;                                                   // rest day: doesn't break a streak
      const ok = gs.every(([sid]) => minutes(kd, key, sid, est) >= goal(kid, sid, date));
      if (ok) streak++; else if (back > 0) break;
    }
    const month = first.toLocaleDateString([], { month: "long", year: "numeric" });
    return `<div class="cal">
      <div class="cal-head"><button class="btn small ghost" data-cal="${offset - 1}" aria-label="Previous month">‹</button><b>${month}</b>
        <button class="btn small ghost" data-cal="${offset + 1}" ${offset >= 0 ? "disabled" : ""} aria-label="Next month">›</button></div>
      <div class="cal-grid">${["S", "M", "T", "W", "T", "F", "S"].map(x => `<div class="cal-dow">${x}</div>`).join("")}${cells}</div>
      <p class="small cal-sum">${subs.map(([sid, s]) => `${s.icon} ${s.name}: goal met <b>${tally[sid].met}</b> of ${tally[sid].goalDays} day${tally[sid].goalDays === 1 ? "" : "s"}`).join(" · ")}
        ${offset === 0 ? ` · 🔥 streak: <b>${streak}</b> day${streak === 1 ? "" : "s"}` : ""}</p>
      ${opts.legend === false ? "" : `<p class="small muted">Goal per subject: ${subs.map(([sid, s]) => `${s.icon} ${((kid.goals || K.DEFAULT_GOALS())[sid] || []).map((m, i) => ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"][i] + " " + m).join(", ")} min`).join(" · ")}. ✓ = goal met, number = minutes so far.</p>`}
    </div>`;
  }

  /* ---------------- the learning cycle ---------------- */
  const isTest = s => !s.training && !s.writing && !s.cs && s.module !== "fix" && s.module !== "cover" && s.module !== "mastery";
  function lastTest(kd, subject) {
    return kd.sessions.filter(s => s.subject === subject && isTest(s) && s.status === "done").sort((a, b) => a.startedAt - b.startedAt).pop() || null;
  }
  /* Skills the last test found that haven't been passed since (max 2 tries per cycle). */
  function trainQueue(kd, subject) {
    const t = lastTest(kd, subject);
    if (!t) return [];
    const wrong = t.rounds.flatMap(r => r.responses.filter(x => x.phase === "test" && !x.correct)).sort((a, b) => a.grade - b.grade);
    const missed = [...new Set(wrong.map(x => x.skill))];
    const passed = new Set(), tries = {};
    kd.sessions.filter(s => s.subject === subject && s.startedAt >= t.startedAt).forEach(s => s.rounds.forEach(r =>
      Object.entries(r.teachResults || {}).forEach(([sk, v]) => { tries[sk] = (tries[sk] || 0) + 1; if (v === "passed") passed.add(sk); })));
    return missed.filter(sk => !passed.has(sk) && (tries[sk] || 0) < 2 && (KIDS_BANK.lesson(subject, sk) || K.ai.ready()));
  }
  function wroteToday(kd) { return kd.sessions.some(s => s.writing && dayKey(s.startedAt) === dayKey()); }

  function nextModule(kd, kidId, subject) {
    const act = E().activeSession(kd, subject);
    if (act) return { kind: "continue", sess: act };
    if (subject === "write") {
      if (K.writing && !K.writing.reviewedToday(kd) && K.writing.reviewCandidate(kd)) return { kind: "fix", subject };
      return { kind: "write" };
    }
    if ((subject === "math" || subject === "ela") && K.mastery && K.mastery.on()) {
      // mastery mode: a placement check about once a month (it measures reach), otherwise today's mastery work
      const t = lastTest(kd, subject);
      if (!t || (Date.now() - (t.finishedAt || t.startedAt)) / 864e5 >= (S().reachDays || 30)) return { kind: "test", subject };
      const p = K.mastery.plan(kd, kidId, subject);
      if (!p.empty) return { kind: "mastery", subject, plan: p };
      const q = trainQueue(kd, subject);
      if (q.length) return { kind: "train", skills: q.slice(0, 4) };
      return { kind: "done", subject };
    }
    const due = E().dueReviews(kd, subject);
    if (!E().fixedToday(kd, subject) && E().mistakeQueue(kd, subject).open.length)
      return { kind: "fix", subject, open: E().mistakeQueue(kd, subject).open.length };
    if (due.length) return { kind: "review", skills: due.slice(0, 4) };
    if ((subject === "math" || subject === "ela") && !E().coveredToday(kd, subject)) {
      const g = E().coverage(kd, kidId, subject).find(x => x.untested.length);
      if (g) return { kind: "cover", subject, grade: g.grade, left: g.untested.length, total: g.total };
    }
    const t = lastTest(kd, subject);
    if (!t || (Date.now() - (t.finishedAt || t.startedAt)) / 864e5 >= (S().retestDays || 14)) return { kind: "test", subject };
    const q = trainQueue(kd, subject);
    if (q.length) return { kind: "train", skills: q.slice(0, 4) };
    if (subject === "cs") {                // CS: after the check-up and its lessons, hands-on coding
      const lvl = E().kidLevel(kd, kidId, "cs");
      return lvl >= 5 && K.cs && K.cs.nextPy(kd) ? { kind: "python" } : { kind: "robot" };
    }
    return { kind: "test", subject };
  }

  function describe(mod) {
    if (mod.kind === "continue") {
      const s = mod.sess, r = s.rounds[s.roundIdx];
      if (s.writing) return { icon: "✍️", label: "Writing", desc: "Finish your writing." };
      if (s.cs === "robot") return { icon: "🤖", label: "Robot puzzles", desc: "Keep guiding the robot." };
      if (s.cs === "python") return { icon: "🐍", label: "Python coding", desc: "Keep coding." };
      if (s.module === "fix" || s.module === "review") return { icon: "🔁", label: "Review", desc: "Finish your review." };
      if (s.module === "mastery") return { icon: "🌱", label: "Today's skills", desc: "Pick up where you left off." };
      if (s.module === "cover") return { icon: "🗺️", label: "Benchmark check", desc: "Finish your benchmark check." };
      if (s.module === "mock") { const M = K.MOCKS[(r.mock || {}).kind] || {}; return { icon: M.icon || "📝", label: M.name || "Mock contest", desc: "The contest clock is still running!" }; }
      if (s.training) return s.module === "review" ? { icon: "🔁", label: "Review", desc: "Quick checks so skills stick." } : { icon: "🎯", label: "Training", desc: "Practice the skills the test found." };
      if (r.kind === "explore" && r.phase === "quiz") return { icon: "🧭", label: `Explorer test · Part ${(r.ex && r.ex.part) || 1}`, desc: `Up to ${S().partMinutes || 40} minutes per part.` };
      if (r.phase === "results" || r.phase === "review") return { icon: "🔍", label: "Test results", desc: "See what the test found." };
      if (r.phase === "teach") return { icon: "📖", label: "Learning", desc: "Lessons on what you missed." };
      return { icon: "▶", label: "Continue", desc: "" };
    }
    return {
      test: mod.subject === "cs" ? { icon: "🧠", label: "Coding check-up", desc: "12 'think like a coder' questions to find what to learn next." }
        : mod.subject === "comp" ? { icon: "🏆", label: "Contest check-up", desc: "10 contest problems at your level — find which strategies to learn next. About 5 minutes each." } : { icon: "🧭", label: "Explorer test", desc: `Find your level in every area (parts of up to ${S().partMinutes || 40} minutes).` },
      fix: mod.subject === "write"
        ? { icon: "🔁", label: "Review", desc: "Rewrite one of your answers from this month using the feedback — make it even better!" }
        : { icon: "🔁", label: "Review", desc: `${mod.open} skill${mod.open === 1 ? "" : "s"} you missed in the last month. A few quick questions — let's make them stick!` },
      mastery: (() => { const p = mod.plan || { reviews: [], cont: [], fresh: [] }; const bits = [p.reviews.length && `${p.reviews.length} review${p.reviews.length > 1 ? "s" : ""}`, p.cont.length && `${p.cont.length} to level up`, p.fresh.length && `${p.fresh.length} new skill${p.fresh.length > 1 ? "s" : ""}`].filter(Boolean);
        return { icon: "🌱", label: "Today's skills", desc: `Grade ${p.grade}: ${bits.join(" · ") || "practice"}. Short checks at three levels, then lessons where needed.` }; })(),
      done: { icon: "✅", label: "All caught up", desc: "Today's new skills and reviews are done. Come back tomorrow, or try the Explorer test for fun." },
      cover: { icon: "🗺️", label: "Benchmark check", desc: `Grade ${mod.grade}: ${mod.left} of ${mod.total} benchmarks you haven't been tested on yet. A few quick questions to fill in your map!` },
      review: { icon: "🔁", label: "Review", desc: `${mod.skills ? mod.skills.length : ""} skill${mod.skills && mod.skills.length === 1 ? "" : "s"} due for a quick check so they stick.` },
      train: { icon: "🎯", label: "Training", desc: `${mod.skills ? mod.skills.length : ""} skill${mod.skills && mod.skills.length === 1 ? "" : "s"} the test found.` },
      write: { icon: "✍️", label: "Writing", desc: "Read a short article and write 4–6 sentence answers." },
      robot: { icon: "🤖", label: "Robot puzzles", desc: "Program a robot with blocks: sequences, loops and if-then decisions." },
      python: { icon: "🐍", label: "Python coding", desc: "Write real Python code; the app runs it and checks it." },
    }[mod.kind];
  }

  /* ---------------- per-question timer ---------------- */
  let qt = null;
  function clearTimer() {
    if (!qt) return;
    clearTimeout(qt.t); clearInterval(qt.iv); clearInterval(qt.tick);
    if (qt.modal) qt.modal.remove();
    qt = null;
  }
  /* After `sec` seconds: "Still working?" with [45 more seconds] [Cancel]. Cancel is chosen automatically after 10 s. */
  function startTimer(sec, onTimeout, itemId) {
    clearTimer();
    K.qShownAt = Date.now(); K.qShownItem = itemId || null;
    if (!sec || !(S().qTimer || {}).on) return;
    const me = qt = {};
    const arm = s => { me.deadline = Date.now() + s * 1000; me.t = setTimeout(ask, s * 1000); };
    // visible countdown in the header: "⏱ 1:45" (orange in the last 30 seconds)
    if ((S().qTimer || {}).visible !== false) {
      const bar = document.querySelector(".page .topbar");
      if (bar) {
        const pill = document.createElement("span");
        pill.className = "qtimer"; pill.title = "Time for this question";
        bar.insertBefore(pill, bar.querySelector("#speak, #pause, #chat") || null);
        const show = () => {
          const left = Math.max(0, Math.ceil((me.deadline - Date.now()) / 1000));
          pill.textContent = `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
          pill.classList.toggle("low", left <= 30);
        };
        me.tick = setInterval(() => { if (qt !== me) return clearInterval(me.tick); show(); }, 1000);
        setTimeout(show, 0);
      }
    }
    function ask() {
      if (qt !== me) return;
      if (document.querySelector(".attn")) { arm(20); return; }     // answering the attention check first
      if (document.visibilityState !== "visible") {   // never time a question out while the kid is away; 30 s after they return
        const back = () => { if (document.visibilityState === "visible") { document.removeEventListener("visibilitychange", back); if (qt === me) arm(30); } };
        document.addEventListener("visibilitychange", back);
        return;
      }
      let left = 10;
      const o = document.createElement("div");
      o.className = "modal timer-modal";
      o.innerHTML = `<div class="card"><div class="big-emoji">⏰</div><h3>Still working on this one?</h3>
        <p class="muted small">Cancel moves on (it counts as not answered).</p>
        <div class="row"><button class="btn primary" data-more>45 more seconds</button><button class="btn ghost" data-cancel>Cancel (<span>${left}</span>)</button></div></div>`;
      document.body.appendChild(o);
      me.modal = o;
      const close = () => { clearInterval(me.iv); o.remove(); me.modal = null; };
      const cancel = () => { close(); if (qt === me) { qt = null; onTimeout(); } };
      me.iv = setInterval(() => { left--; const sp = o.querySelector("[data-cancel] span"); if (sp) sp.textContent = left; if (left <= 0) cancel(); }, 1000);
      o.querySelector("[data-more]").addEventListener("click", () => { close(); arm(45); });
      o.querySelector("[data-cancel]").addEventListener("click", cancel);
    }
    arm(sec);
  }
  /* Reasonable time for one question: per subject, plus reading time when a new passage appears. */
  function seconds(item, { newPassage, guided } = {}) {
    const t = S().qTimer || {};
    if (!t.on || !item) return 0;
    const code = item.skill || item.standard || "";
    let s = /^COMP\./.test(code) ? +t.comp || 300 : /^MA\./.test(code) ? +t.math || 120 : +t.ela || 90;   // contest problems: ~5 minutes
    if (item.passage && newPassage) s += +t.passage || 240;
    if (guided) s *= 2;
    return s;
  }

  return { attentionCheck, focusState: () => focus.state, dayKey, setWork, minutes, goal, today, calendarHTML, nextModule, describe, trainQueue, lastTest, wroteToday,
           clearTimer, startTimer, seconds, device: () => dev };
})();
