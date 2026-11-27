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
    ai: { enabled: false, apiKey: "", model: "claude-opus-5-5" },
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
  if (!Array.isArray(st.settings.kids) || !st.settings.kids.length) st.settings.kids = d.settings.kids;
  K.migrateSettings(st.settings);
  st.settings.kids.forEach(k => {
    const def = (K.DEFAULT_KIDS || []).find(d => d.id === k.id);
    if (!k.focus) k.focus = def && def.focus ? JSON.parse(JSON.stringify(def.focus)) : { math: [], ela: [] };
    const kd = K.kidData(st, k.id);
    K.migrateStars(kd);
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
K.migrateSettings = function (set) {
  if (!set.v5) {
    set.v5 = true;
    if (!set.setupMode) set.setupMode = "all";     // "Set it up first" on math word problems: all | practice | off
    if (!set.tutor) set.tutor = { enabled: true, inTests: true };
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
  st.data[kidId] = Object.assign({ sessions: [], seen: {}, stars: 0, aiItems: {}, aiPassages: {}, aiLessons: {}, aiSetups: {}, chats: {}, reviews: {} }, st.data[kidId] || {});
  return st.data[kidId];
};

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
