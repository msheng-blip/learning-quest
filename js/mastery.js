/* 🌱 Benchmark mastery: every benchmark earns "mastered" through three levels and spaced repetition.

   Levels (question `difficulty`): 1 basic · 2 intermediate · 3 advanced.
   A level is PASSED when the last 2 answers at that level were right (or 3+ right at 75%+). Passing a level implies the
   ones below it. A benchmark is LEARNED when all three levels are passed, then climbs a review ladder:
     known material (never missed before learning): checks after 2, 7, 21 days
     taught material (missed at some point):        checks after 1, 3, 7, 21, 60 days
   Each check is 2 questions (intermediate + advanced); both right → next rung; a miss → relearn (advanced must be
   passed again, then the ladder restarts). Finishing the ladder = MASTERED. A wrong answer on a learned benchmark
   anywhere else (tests, mixed practice) pulls its next check forward to now.

   Everything is derived from the answer history (which already syncs), so there is no extra state to merge.
   Work starts at the kid's enrolled grade; the "working grade" is the lowest grade (from there up) under 85% learned.
   Up to `settings.newPerDay` (default 3) new benchmarks per subject per day. */
K.mastery = (function () {
  const LADDER = { known: [2, 7, 21], taught: [1, 3, 7, 21, 60] };
  const DAY = 864e5;
  const S = () => K.state.settings;
  const B = () => KIDS_BANK;
  const kidCfg = id => S().kids.find(k => k.id === id);
  const dayKey = t => { const d = new Date(t); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); };
  const lvlOf = r => Math.min(3, Math.max(1, +r.difficulty || 2));
  const on = () => S().masteryMode !== false;
  const newPerDay = () => Math.max(1, Math.min(6, +S().newPerDay || 3));

  function responses(kd, subject) {
    const out = [];
    for (const s of kd.sessions) if (s.subject === subject && !s.writing) for (const r of s.rounds) for (const x of r.responses || []) if (x.standard) out.push(x);
    return out.sort((a, b) => a.at - b.at);
  }

  /* state of every benchmark the kid has answered: { std, grade, hist:{1:[],2:[],3:[]}, passed:[_,b,b,b], wrongEver,
     status: started|learned|mastered, track, stage, due, learnedAt, masteredAt, first, last, n, c } */
  function states(kd, subject) {
    const out = {};
    for (const r of responses(kd, subject)) {
      const st = out[r.standard] = out[r.standard] || { std: r.standard, grade: r.grade, hist: { 1: [], 2: [], 3: [] }, passed: [true, false, false, false],
        wrongEver: false, status: "started", track: null, stage: 0, due: null, learnedAt: null, masteredAt: null, first: r.at, last: r.at, n: 0, c: 0, rv: {} };
      const L = lvlOf(r);
      st.n++; if (r.correct) st.c++; st.last = r.at;
      if (r.task === "review" && st.status === "learned" && r.rv === st.stage) {
        // a ladder check: 2 right in this round moves up a rung; a miss means relearn
        const key = r.rv + "|" + (r.round || "");
        const k = st.rv[key] = st.rv[key] || { ok: 0 };
        if (!r.correct) { relearn(st, r.at); }
        else if (++k.ok >= 2) {
          st.stage++;
          if (st.stage >= LADDER[st.track].length) { st.status = "mastered"; st.masteredAt = r.at; st.due = null; }
          else st.due = r.at + LADDER[st.track][st.stage] * DAY;
        }
        st.hist[L].push(r.correct);
        continue;
      }
      st.hist[L].push(r.correct);
      if (!r.correct) {
        if (st.status === "learned" || st.status === "mastered") {
          // slipped on something already learned: check it again now (a second slip in that check means relearn)
          if (st.status === "mastered") { st.status = "learned"; st.stage = Math.max(0, LADDER[st.track].length - 2); }
          st.due = r.at;
        } else st.wrongEver = true;
      }
      // test-out: right on a placement/check-up test and never missed -> known; only the confirmation checks remain
      if (r.correct && !r.task && r.phase === "test" && st.status === "started" && !st.wrongEver) {
        learn(st, r.at, "known"); st.testedOut = true;
        continue;
      }
      if (st.status === "started" || st.status === "relearn") {
        updatePassed(st);
        if (st.passed[3]) {
          st.track = st.status === "relearn" || st.wrongEver ? "taught" : "known";
          st.status = "learned"; st.stage = 0; st.learnedAt = r.at; st.due = r.at + LADDER[st.track][0] * DAY;
        }
      }
    }
    for (const st of Object.values(out)) { if (st.status === "relearn") st.status = "started"; updatePassed(st); }
    if (subject === "ela") carryDown(out, responses(kd, subject));
    return out;
  }
  function learn(st, at, track) { st.status = "learned"; st.track = track; st.stage = 0; st.learnedAt = at; st.due = at + LADDER[track][0] * DAY; }
  /* Reading benchmarks are the same skill at every grade (ELA.7.R.1.1 is ELA.5.R.1.1 with harder text): a right answer
     on a test at a higher grade, with no miss on that skill at or below that grade, makes the lower grades' version known. */
  function carryDown(out, resps) {
    const fam = std => std.replace(/^ELA\.\d+\./, "");
    const missAt = {};                                   // family -> lowest grade with a miss
    resps.forEach(r => { if (!r.correct) { const f = fam(r.standard); missAt[f] = Math.min(missAt[f] || 99, r.grade); } });
    for (const r of resps) {
      if (!r.correct || r.task || r.phase !== "test") continue;
      const f = fam(r.standard);
      if ((missAt[f] || 99) <= r.grade) continue;
      for (let g = 3; g < r.grade; g++) {
        const std = `ELA.${g}.${f}`;
        if (!B().benchmarksFor("ela", g).includes(std)) continue;
        const st = out[std];
        if (!st) {
          out[std] = { std, grade: g, hist: { 1: [], 2: [], 3: [] }, passed: [true, true, true, true], wrongEver: false, status: "started", track: null, stage: 0,
            due: null, learnedAt: null, masteredAt: null, first: r.at, last: r.at, n: 0, c: 0, rv: {}, carried: r.standard };
          learn(out[std], r.at, "known");
        } else if (st.status === "started" && !st.wrongEver) { learn(st, r.at, "known"); st.carried = r.standard; }
      }
    }
  }
  function relearn(st, at) { st.status = "relearn"; st.track = "taught"; st.stage = 0; st.due = null; st.passed[3] = false; st.hist[3] = []; st.wrongEver = true; }
  function updatePassed(st) {
    for (const L of [1, 2, 3]) {
      const h = st.hist[L], last2 = h.slice(-2), ok = h.filter(Boolean).length;
      if ((last2.length === 2 && last2.every(Boolean)) || (ok >= 3 && ok / h.length >= 0.75)) for (let j = 1; j <= L; j++) st.passed[j] = true;
    }
  }
  /* a level with no questions anywhere can't be required */
  function pool(kd, subject, std, L) {
    const g = K.gradeOf(std);
    return B().itemsForGrade(subject, g).concat(Object.values(kd.aiItems || {}).filter(i => i.subject === subject && i.grade === g))
      .filter(i => i.standard === std && (L == null || lvlOf(i) === L));
  }
  const levelReady = (kd, subject, st, L) => st.passed[L] || !pool(kd, subject, st.std, L).length;

  /* ---------- grade progress ---------- */
  function gradeProgress(kd, kidId, subject, grade, sts) {
    sts = sts || states(kd, subject);
    const bms = B().benchmarksFor(subject, grade);
    const c = { total: bms.length, mastered: 0, learned: 0, started: 0, fresh: 0 };
    for (const b of bms) { const st = sts[b]; if (!st) c.fresh++; else c[st.status === "mastered" ? "mastered" : st.status === "learned" ? "learned" : "started"]++; }
    c.pct = c.total ? (c.mastered + c.learned) / c.total : 0;
    return c;
  }
  function enrolled(kidId, subject) { const k = kidCfg(kidId); return ((k.subjects || {})[subject] || {}).start || k.grade || 3; }
  function workingGrade(kd, kidId, subject, sts) {
    sts = sts || states(kd, subject);
    const max = Math.max(enrolled(kidId, subject), ((kidCfg(kidId).subjects || {})[subject] || {}).max || 9);
    for (let g = enrolled(kidId, subject); g <= Math.min(9, max); g++) {
      if (!B().benchmarksFor(subject, g).length) continue;
      if (gradeProgress(kd, kidId, subject, g, sts).pct < 0.85) return g;
    }
    return Math.min(9, max);
  }
  /* the daily limit paces TEACHING: skills first met today that turned out to need teaching (aced checks are free) */
  const startedToday = (sts) => Object.values(sts).filter(st => dayKey(st.first) === dayKey(Date.now()) && st.status === "started").length;

  /* ---------- today's plan ---------- */
  function plan(kd, kidId, subject) {
    const sts = states(kd, subject), now = Date.now();
    const g = workingGrade(kd, kidId, subject, sts);
    const focus = ((kidCfg(kidId).focus || {})[subject] || []);
    const reviews = Object.values(sts).filter(st => st.status === "learned" && st.due != null && st.due <= now).sort((a, b) => a.due - b.due).map(st => st.std).slice(0, 6);
    // started but not learned: anywhere from the enrolled grade up to the working grade, lowest first
    const cont = Object.values(sts).filter(st => st.status === "started" && st.grade >= enrolled(kidId, subject) && st.grade <= g)
      .sort((a, b) => a.grade - b.grade || a.last - b.last).map(st => st.std).filter(s => !reviews.includes(s)).slice(0, 3);
    const room = Math.max(0, newPerDay() - startedToday(sts));
    // check a few more than the room left: the ones she aces don't count toward today's teaching limit
    const fresh = room ? B().benchmarksFor(subject, g).filter(b => !sts[b] && pool(kd, subject, b).length)
      .sort((a, b) => (focus.includes(b) - focus.includes(a))).slice(0, room + 3) : [];
    const mixed = Object.values(sts).filter(st => (st.status === "learned" || st.status === "mastered") && !reviews.includes(st.std))
      .sort(() => Math.random() - 0.5).slice(0, 2).map(st => st.std);
    return { grade: g, reviews, cont, fresh, mixed, room, empty: !reviews.length && !cont.length && !fresh.length };
  }

  /* ---------- the session round ---------- */
  function newRound(kd, kidId, subject) {
    const p = plan(kd, kidId, subject);
    if (p.empty) return null;
    const sts = states(kd, subject);
    const tasks = [];
    p.reviews.forEach(std => tasks.push({ std, type: "review", rv: sts[std].stage, levels: [2, 3], asked: [], step: 0 }));
    p.cont.forEach(std => tasks.push({ std, type: "level", asked: [] }));
    p.fresh.forEach(std => tasks.push({ std, type: "pretest", lvl: 2, asked: [], seq: [] }));
    p.mixed.forEach(std => tasks.push({ std, type: "mixed", asked: [] }));
    return { tasks, idx: 0, grade: p.grade, teach: [], room: p.room };
  }
  /* estimated questions left (for the progress bar) */
  const estimate = m => m.tasks.slice(m.idx).reduce((a, t) => a + ({ review: 2, level: 2, pretest: 6, mixed: 1 }[t.type] - (t.asked || []).length), 0);

  /* level to ask next for a task, or null when the task is finished */
  function nextLevel(kd, subject, t, sts) {
    const st = sts[t.std];
    if (t.type === "review") return t.asked.length < 2 ? t.levels[t.asked.length] : null;
    if (t.type === "mixed") return t.asked.length < 1 ? (Math.random() < 0.5 ? 2 : 3) : null;
    if (t.type === "level") {
      if (t.asked.length >= 2) return null;
      if (!st) return 2;
      const L = [1, 2, 3].find(x => !levelReady(kd, subject, st, x));
      return L || null;
    }
    // pretest: start at intermediate; 2/2 → advanced (3 questions); a miss → one more, then basic if needed
    return t.lvl || null;
  }
  function pretestStep(kd, subject, t, correct) {
    t.seq.push([t.lvl, correct]);
    const at = L => t.seq.filter(x => x[0] === L), ok = L => at(L).filter(x => x[1]).length;
    const avail = L => pool(kd, subject, t.std, L).length > at(L).length;
    if (t.lvl === 2) {
      const n = at(2).length, c = ok(2);
      if (n === 2 && c === 2) t.lvl = avail(3) ? 3 : null;
      else if (n === 2 && c === 0) t.lvl = avail(1) ? 1 : (t.out = "teach", null);
      else if (n === 3) t.lvl = c >= 2 ? (avail(3) ? 3 : null) : avail(1) ? 1 : (t.out = "teach", null);
      if (t.lvl === 2 && !avail(2)) t.lvl = c >= 1 && avail(3) ? 3 : null;
    } else if (t.lvl === 1) {
      if (at(1).length >= 2) { t.lvl = null; t.out = "teach"; }
      else if (!avail(1)) { t.lvl = null; t.out = "teach"; }
    } else if (t.lvl === 3) {
      // advanced counts as passed on 2 right in a row (same rule as mastery); up to 4 tries, 2 misses ends it
      const h = at(3).map(x => x[1]), n = h.length, miss = h.filter(x => !x).length;
      if (n >= 2 && h[n - 1] && h[n - 2]) { t.lvl = null; t.out = "known"; }
      else if (miss >= 2 || n >= 4 || !avail(3)) { t.lvl = null; t.out = "teach"; }
    }
    if (t.lvl == null && !t.out) t.out = "teach";
  }

  /* pick the next question for a mastery round; returns an item id or null when the round is done */
  function next(sess, round, kd, pickFrom) {
    const m = round.m, sts = states(kd, sess.subject), used = new Set(sess.usedItems);
    for (let guard = 0; guard < 40 && m.idx < m.tasks.length; guard++) {
      const t = m.tasks[m.idx];
      // enough skills to teach today already: don't start more new checks (keeps a hard day short)
      if (t.type === "pretest" && !t.asked.length && m.room != null && m.tasks.filter(x => x.type === "pretest" && x.out === "teach").length >= m.room) { m.idx++; continue; }
      const L = nextLevel(kd, sess.subject, t, sts);
      if (L == null) { m.idx++; continue; }
      const cands = pool(kd, sess.subject, t.std).filter(i => !used.has(i.id));
      const exact = cands.filter(i => lvlOf(i) === L);
      const it = pickFrom(exact.length ? exact : cands, L, kd, used, sess);
      if (!it) { m.idx++; continue; }
      t.cur = { id: it.id, L };
      round.length = round.responses.length + Math.max(1, estimate(m));
      return it.id;
    }
    return null;
  }
  /* tag a response before it's stored (so the history knows it was a ladder check) */
  function tag(round, resp) {
    const t = round.m.tasks[round.m.idx];
    if (!t) return;
    resp.task = t.type; resp.round = round.id || (round.id = K.uid());
    if (t.type === "review") resp.rv = t.rv;
  }
  function answered(sess, round, kd, resp) {
    const m = round.m, t = m.tasks[m.idx];
    if (!t) return;
    t.asked.push([t.cur && t.cur.L, resp.correct]); t.cur = null;
    if (t.type === "pretest") pretestStep(kd, sess.subject, t, resp.correct);
    if (t.type === "review" && !resp.correct) t.out = "teach";
    if (t.type === "level" && t.asked.length >= 2 && t.asked.some(x => !x[1])) t.out = "teach";
    if (t.out === "teach" && t.type !== "mixed") { const sk = resp.skill; if (sk && !m.teach.includes(sk)) m.teach.push(sk); }
    round.length = round.responses.length + estimate(m);
  }
  /* summary lines for the results screen */
  function outcomes(kd, subject, round) {
    const sts = states(kd, subject);
    return round.m.tasks.filter(t => t.asked && t.asked.length).map(t => {
      const st = sts[t.std], name = B().benchmark(subject, t.std) || t.std;
      const ok = t.asked.filter(x => x[1]).length;
      let icon, msg;
      if (t.type === "review") { icon = t.out === "teach" ? "📖" : "🔁"; msg = t.out === "teach" ? "slipped: let's relearn it" : st && st.status === "mastered" ? "MASTERED! 🏆" : "remembered: next check in " + nextIn(st); }
      else if (t.type === "mixed") { icon = ok ? "✅" : "📌"; msg = ok ? "still strong" : "slipped: it will come back soon"; }
      else if (st && st.status === "learned") { icon = "🌟"; msg = "all three levels done! Now it goes into review"; }
      else { const top = st ? [3, 2, 1].find(L => st.passed[L]) || 0 : 0; icon = t.out === "teach" ? "📖" : "⬆️"; msg = top ? `passed up to ${["", "basic", "intermediate", "advanced"][top]}` + (t.out === "teach" ? ", let's learn the next level" : "") : "let's learn it"; }
      return { icon, name, msg, ok, n: t.asked.length, std: t.std };
    });
  }
  const nextIn = st => !st || st.due == null ? "" : Math.max(1, Math.round((st.due - Date.now()) / DAY)) + " days";

  /* pace: benchmarks learned per week (last 28 days) and a projected finish for the working grade */
  function pace(kd, kidId, subject) {
    const sts = states(kd, subject), now = Date.now();
    const learned28 = Object.values(sts).filter(st => st.learnedAt && st.learnedAt > now - 28 * DAY).length;
    const g = workingGrade(kd, kidId, subject, sts), gp = gradeProgress(kd, kidId, subject, g, sts);
    const left = gp.total - gp.mastered - gp.learned, perWeek = learned28 / 4;
    return { perWeek, weeksLeft: perWeek > 0 ? Math.ceil(left / perWeek) : null, grade: g, gp };
  }

  return { on, states, plan, newRound, next, tag, answered, outcomes, gradeProgress, workingGrade, enrolled, pace, newPerDay, LADDER };
})();
