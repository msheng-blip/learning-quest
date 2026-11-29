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
  function setWork(w) { work = w; lastInput = Date.now(); }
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
    if (!work || !K.state || document.visibilityState !== "visible") return;
    if (Date.now() - lastInput > IDLE * 1000) return;
    addTime(work, TICK);
  }, TICK * 1000);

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
  const isTest = s => !s.training && !s.writing;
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
    const due = E().dueReviews(kd, subject);
    if (due.length) return { kind: "review", skills: due.slice(0, 4) };
    const t = lastTest(kd, subject);
    if (subject === "ela" && t && K.writing && K.writing.available(kd) && !wroteToday(kd)) return { kind: "write" };
    if (!t || (Date.now() - (t.finishedAt || t.startedAt)) / 864e5 >= (S().retestDays || 14)) return { kind: "test" };
    const q = trainQueue(kd, subject);
    if (q.length) return { kind: "train", skills: q.slice(0, 4) };
    return { kind: "test" };
  }

  function describe(mod) {
    if (mod.kind === "continue") {
      const s = mod.sess, r = s.rounds[s.roundIdx];
      if (s.writing) return { icon: "✍️", label: "Writing", desc: "Finish your writing." };
      if (s.training) return s.module === "review" ? { icon: "🔁", label: "Memory review", desc: "Quick checks so skills stick." } : { icon: "🎯", label: "Training", desc: "Practice the skills the test found." };
      if (r.kind === "explore" && r.phase === "quiz") return { icon: "🧭", label: `Explorer test · Part ${(r.ex && r.ex.part) || 1}`, desc: `Up to ${S().partMinutes || 40} minutes per part.` };
      if (r.phase === "results" || r.phase === "review") return { icon: "🔍", label: "Test results", desc: "See what the test found." };
      if (r.phase === "teach") return { icon: "📖", label: "Learning", desc: "Lessons on what you missed." };
      return { icon: "▶", label: "Continue", desc: "" };
    }
    return {
      test: { icon: "🧭", label: "Explorer test", desc: `Find your level in every area (parts of up to ${S().partMinutes || 40} minutes).` },
      review: { icon: "🔁", label: "Memory review", desc: `${mod.skills ? mod.skills.length : ""} skill${mod.skills && mod.skills.length === 1 ? "" : "s"} due for a quick check so they stick.` },
      train: { icon: "🎯", label: "Training", desc: `${mod.skills ? mod.skills.length : ""} skill${mod.skills && mod.skills.length === 1 ? "" : "s"} the test found.` },
      write: { icon: "✍️", label: "Writing", desc: "Read a short article and write 4–6 sentence answers." },
    }[mod.kind];
  }

  /* ---------------- per-question timer ---------------- */
  let qt = null;
  function clearTimer() {
    if (!qt) return;
    clearTimeout(qt.t); clearInterval(qt.iv);
    if (qt.modal) qt.modal.remove();
    qt = null;
  }
  /* After `sec` seconds: "Still working?" with [15 more seconds] [Cancel]. Cancel is chosen automatically after 10 s. */
  function startTimer(sec, onTimeout) {
    clearTimer();
    if (!sec || !(S().qTimer || {}).on) return;
    const me = qt = {};
    const arm = s => { me.t = setTimeout(ask, s * 1000); };
    function ask() {
      if (qt !== me) return;
      let left = 10;
      const o = document.createElement("div");
      o.className = "modal timer-modal";
      o.innerHTML = `<div class="card"><div class="big-emoji">⏰</div><h3>Still working on this one?</h3>
        <p class="muted small">Cancel moves on (it counts as not answered).</p>
        <div class="row"><button class="btn primary" data-more>15 more seconds</button><button class="btn ghost" data-cancel>Cancel (<span>${left}</span>)</button></div></div>`;
      document.body.appendChild(o);
      me.modal = o;
      const close = () => { clearInterval(me.iv); o.remove(); me.modal = null; };
      const cancel = () => { close(); if (qt === me) { qt = null; onTimeout(); } };
      me.iv = setInterval(() => { left--; const sp = o.querySelector("[data-cancel] span"); if (sp) sp.textContent = left; if (left <= 0) cancel(); }, 1000);
      o.querySelector("[data-more]").addEventListener("click", () => { close(); arm(15); });
      o.querySelector("[data-cancel]").addEventListener("click", cancel);
    }
    arm(sec);
  }
  /* Reasonable time for one question: per subject, plus reading time when a new passage appears. */
  function seconds(item, { newPassage, guided } = {}) {
    const t = S().qTimer || {};
    if (!t.on || !item) return 0;
    let s = /^MA\./.test(item.skill || item.standard || "") ? +t.math || 120 : +t.ela || 90;
    if (item.passage && newPassage) s += +t.passage || 240;
    if (guided) s *= 2;
    return s;
  }

  return { dayKey, setWork, minutes, goal, today, calendarHTML, nextModule, describe, trainQueue, lastTest, wroteToday,
           clearTimer, startTimer, seconds, device: () => dev };
})();
