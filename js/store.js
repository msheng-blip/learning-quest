/* Persistence: everything lives in this browser's localStorage. Parent view can export/import a backup. */
K.STORE_KEY = "kidsLearn.v1";

K.defaultState = () => ({
  version: 1,
  settings: {
    parentPin: "0000",
    testLength: 24,      // on-grade check-up length (20-30)
    climbLength: 15,     // each harder-grade round
    autoLevel: true,     // start each new mission at the kid's level (highest grade passed)
    testMode: "explore", // "explore" = adaptive, no set length; "classic" = fixed check-up + challenge rounds
    exploreMax: 80,      // safety cap on explorer test length
    teachMax: 6,         // skills taught after an explorer test (the rest go to "Train my weak spots")
    practiceCount: 3,    // practice questions per missed skill
    keepClimbingAt: 0.8, // after the 2 required stretch grades, keep climbing while score >= this
    partMinutes: 40,     // explorer tests are split into parts of at most this many active minutes
    flow: "cycle",       // "cycle" = test -> analysis -> teaching -> training -> review -> test; "free" = kid picks
    retestDays: 14,      // in the cycle, start a new explorer test at least this often
    calendarKids: true,  // show the goal calendar on the kids' home screen
    qTimer: { on: true, math: 120, ela: 90, passage: 240, write: 10 }, // seconds per question (+ passage reading); writing in minutes
    ai: { enabled: false, apiKey: "", model: "claude-sonnet-5-5", quickModel: "claude-haiku-5-5" },
    kids: K.DEFAULT_KIDS,
  },
  data: {},
});

K.loadState = function () {
  let st;
  try { st = JSON.parse(localStorage.getItem(K.STORE_KEY) || "null"); } catch (e) { st = null; }
  if (!st || st.version !== 1) st = K.defaultState();
  const d = K.defaultState();
  st.settings = Object.assign({}, d.settings, st.settings);
  st.settings.ai = Object.assign({}, d.settings.ai, st.settings.ai);
  st.settings.qTimer = Object.assign({}, d.settings.qTimer, st.settings.qTimer);
  if (!Array.isArray(st.settings.kids) || !st.settings.kids.length) st.settings.kids = d.settings.kids;
  K.migrateSettings(st.settings);
  st.settings.kids.forEach(k => {
    const def = (K.DEFAULT_KIDS || []).find(d => d.id === k.id);
    if (!k.focus) k.focus = def && def.focus ? JSON.parse(JSON.stringify(def.focus)) : { math: [], ela: [] };
    const kd = K.kidData(st, k.id);
    K.migrateStars(kd);
    K.migrateWriting(kd);
  });
  return st;
};

/* Sessions saved before per-session stars existed: rebuild their stars from the answers
   (same rules as the engine: test right +1, practice right +2, finished test +3, skill passed +5). */
K.migrateStars = function (kd) {
  for (const s of kd.sessions || []) {
    if (typeof s.stars === "number") continue;
    let n = 0;
    for (const r of s.rounds || []) {
      for (const x of r.responses || []) if (x.correct) n += x.phase === "practice" ? 2 : 1;
      if (r.kind !== "train" && r.phase && r.phase !== "quiz") n += 3;
      n += Object.values(r.teachResults || {}).filter(v => v === "passed").length * 5;
    }
    s.stars = n;
  }
};

/* One-time upgrade of older settings (v2: longer challenge rounds + auto-level).
   Never touches updatedAt, so an upgraded-but-stale device can't overwrite newer cloud settings. */
/* Writing tasks started before Writing had its own box were filed under "ela" — move them to "write"
   (updatedAt bumps so the change syncs to every device). */
K.migrateWriting = function (kd) {
  for (const s of kd.sessions || []) if (s.writing && s.subject !== "write") { s.subject = "write"; s.updatedAt = Date.now(); }
};

K.migrateSettings = function (set) {
  if (!set.v5) {
    set.v5 = true;
    if (!set.setupMode) set.setupMode = "all";     // "Set it up first" on math word problems: all | practice | off
    if (!set.tutor) set.tutor = { enabled: true, inTests: true };
  }
  if (!set.v6) {
    set.v6 = true;
    if (!set.partMinutes) set.partMinutes = 40;
    if (!set.flow) set.flow = "cycle";
    if (!set.retestDays) set.retestDays = 14;
    if (set.calendarKids == null) set.calendarKids = true;
    if (!set.qTimer) set.qTimer = { on: true, math: 120, ela: 90, passage: 240, write: 10 };
    if ((set.exploreMax || 0) < 120) set.exploreMax = 120;   // length is now limited by time (parts), not question count
  }
  if (!set.v7) {
    set.v7 = true;
    // Opus was never needed here: Sonnet for questions/grading/reports, Haiku for tutor chat + explanations.
    set.ai = set.ai || {};
    if (!set.ai.model || set.ai.model === "claude-opus-5-5") set.ai.model = "claude-sonnet-5-5";
    if (!set.ai.quickModel) set.ai.quickModel = "claude-haiku-5-5";
  }
  if (!set.focus) set.focus = { nudgeSec: 90, alertMin: 5, alerts: true };   // focus monitor (kid nudges + parent alerts)
  (set.kids || []).forEach(k => {
    if (!k.goals) k.goals = K.DEFAULT_GOALS();
    const dg = K.DEFAULT_GOALS();
    ["write", "cs", "comp"].forEach(s => { if (!k.goals[s]) k.goals[s] = dg[s]; });          // new subjects (v8, v9)
    k.subjects = k.subjects || {};
    if (!k.subjects.comp) k.subjects.comp = { start: k.grade >= 5 ? 5 : 4, max: 7 };
    if (k.subjects.comp.max < 7) k.subjects.comp.max = 7;                    // MOEMS Division M level added
    if (!k.subjects.cs) k.subjects.cs = { start: Math.min(7, Math.max(3, k.grade >= 5 ? 5 : 3)), max: 7 };
  });
  {
    const t = (K.DEFAULT_KIDS || []).find(k => k.id === "tester");
    if (t && !(set.kids || []).some(k => k.id === "tester")) set.kids.push(Object.assign(JSON.parse(JSON.stringify(t)), { goals: K.DEFAULT_GOALS() }));
  }
  if (!set.v4) {
    set.v4 = true;
    if (!set.practiceMax) set.practiceMax = 6;       // up to this many practice questions per skill
    if (!set.masteryStreak) set.masteryStreak = 3;   // ...stopping once this many are right in a row
    (set.kids || []).forEach(k => Object.values(k.subjects || {}).forEach(sj => { if (sj.max >= 7 && sj.max < 9) sj.max = 9; }));
  }
  if (!set.v3) {
    set.v3 = true;
    if (!set.testMode) set.testMode = "explore";
    if (!set.exploreMax) set.exploreMax = 80;
    if (!set.teachMax) set.teachMax = 6;
  }
  if (set.v2) return;
  set.v2 = true;
  if ((set.climbLength || 10) < 15) set.climbLength = 15;
  if (set.autoLevel == null) set.autoLevel = true;
};

K.kidData = function (st, kidId) {
  // fill in missing fields IN PLACE: screens and the time clock hold on to this object, so it must keep its identity
  const kd = st.data[kidId] = st.data[kidId] || {};
  const defs = { sessions: [], seen: {}, stars: 0, aiItems: {}, aiPassages: {}, aiLessons: {}, aiSetups: {}, chats: {}, reviews: {}, days: {}, aiWriting: {}, log: [] };
  for (const k of Object.keys(defs)) if (kd[k] == null) kd[k] = defs[k];
  return kd;
};

/* Activity log: every login, screen, timeout, test part and writing step (synced; parents and AI can read it). */
K.logEvent = function (kidId, ev, detail) {
  if (!kidId || !K.state) return;
  const kd = K.kidData(K.state, kidId);
  kd.log = kd.log || [];
  const e = { t: Date.now(), ev, dev: K.plan ? K.plan.device() : "" };
  if (detail) Object.assign(e, detail);
  kd.log.push(e);
  if (kd.log.length > 6000) kd.log.splice(0, kd.log.length - 6000);
  K.saveLocal();
};

/* Error reporting: every crash, failed sync and failed AI call is queued here and sent to the server
   (it survives going offline). The server's 6-hour check-up groups them and emails the parent. */
K.APP_VER = "2026.12.01c";
K.report = function (kind, message, detail) {
  try {
    const q = JSON.parse(localStorage.getItem("kidsLearn.errq") || "[]");
    const last = q[q.length - 1];
    if (last && last.message === String(message) && Date.now() - last.at < 60e3) return;   // same error in a loop
    q.push({ kind, message: String(message).slice(0, 500), detail: detail || null, screen: K.screenNow || null,
             kidId: K.kidNow || null, appVer: K.APP_VER, at: Date.now() });
    localStorage.setItem("kidsLearn.errq", JSON.stringify(q.slice(-50)));
  } catch (e) {}
  if (K.sync && K.sync.flushSoon) K.sync.flushSoon();
};
window.addEventListener("error", e => K.report("crash", e.message || "Script error", { file: String(e.filename || "").split("/").pop(), line: e.lineno, col: e.colno, stack: e.error && String(e.error.stack || "").slice(0, 1500) }));
window.addEventListener("unhandledrejection", e => K.report("crash", "Unhandled: " + ((e.reason && e.reason.message) || e.reason), { stack: e.reason && String(e.reason.stack || "").slice(0, 1500) }));

K.save = function () {
  K.saveLocal();
  if (K.sync) K.sync.schedule();
};

K.saveLocal = function () {
  try {
    localStorage.setItem(K.STORE_KEY, JSON.stringify(K.state));
  } catch (e) {
    console.warn("Could not save progress", e);
  }
};

K.exportBackup = function () {
  const blob = new Blob([JSON.stringify(K.state, null, 1)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `kids-learning-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); a.remove();
};

K.importBackup = function (file, done) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const st = JSON.parse(r.result);
      if (st.version !== 1 || !st.settings || !st.data) throw new Error("Not a backup file");
      localStorage.setItem(K.STORE_KEY, JSON.stringify(st));
      K.state = K.loadState();
      done(null);
    } catch (e) { done(e); }
  };
  r.readAsText(file);
};

/* Ask the browser not to evict our storage (helps on iPad). */
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
