/* Adaptive engine: builds rounds, picks questions, scores, decides what to teach and when to climb.

Session shape (stored in kd.sessions):
{ id, subject, startedAt, updatedAt, finishedAt, status: "active"|"done",
  baseGrade, maxGrade, roundIdx, usedItems: [ids],
  rounds: [{ grade, kind: "check"|"climb", length, phase: "quiz"|"results"|"review"|"teach"|"next",
             responses: [Response], current: itemId|null,
             // adaptive state
             target, order, ptr, queue, aiPlan,
             // teaching
             missedSkills: [skillId], teachIdx, teachStep: "lesson"|"practice"|"result",
             practice: { skill, items: [ids], idx, responses: [Response] }, teachResults: {skill: "passed"|"needs"} }] }

Response: { itemId, skill, standard, grade, difficulty, phase: "test"|"practice", given, correct, at }
*/
K.engine = (function () {
  const B = () => window.KIDS_BANK;
  const S = () => K.state.settings;

  /* Stars are tracked per session too, so progress from two computers can be merged. */
  /* The kid is waiting while AI writes content the nightly routine should have had ready: log it for the doctor. */
  function liveContent(sess, what) { if (K.report) K.report("content", `Had to write ${what} live while the kid waited (ready content ran out)`, { subject: sess.subject }); }
  function addStars(sess, kd, n) { if (!n) return; kd.stars += n; sess.stars = (sess.stars || 0) + n; }

  function kidCfg(kidId) { return S().kids.find(k => k.id === kidId); }

  function getItem(kd, id) { return B().item(id) || kd.aiItems[id] || null; }
  function getPassage(kd, id) { return B().passage(id) || kd.aiPassages[id] || null; }

  /* Can we run a round at this grade? (bank, or AI enabled) */
  function gradeAvailable(subject, grade) {
    return B().has(subject, grade) || (B().known(subject, grade) && K.ai.ready());
  }
  const kdOf = sess => K.kidData(K.state, sess.kidId);
  const cur = sess => sess.rounds[sess.roundIdx];

  /* The kid's current level: highest grade passed (test ≥ 80%, 8+ questions), never below the
     check-up grade set by the parent; drops back one grade after a check-up below 60%. */
  function kidLevel(kd, kidId, subject) {
    const cfg = kidCfg(kidId).subjects[subject];
    let level = cfg.start;
    const sessions = kd.sessions.filter(s => s.subject === subject && !s.training).sort((a, b) => a.startedAt - b.startedAt);
    for (const s of sessions) for (const r of s.rounds) {
      if (r.kind === "mastery") continue;                 // daily mastery work doesn't move the reach level
      if (r.kind === "explore") {
        if (r.phase === "quiz" || !r.ex) continue;
        const tops = r.ex.strands.filter(st => st.passed.length).map(st => Math.max(...st.passed)).sort((a, b) => a - b);
        if (tops.length) level = Math.max(cfg.start, tops[Math.floor((tops.length - 1) / 2)]);   // median area level
        continue;
      }
      const sc = score({ responses: r.responses.filter(x => x.phase === "test") });
      if (sc.n < 8 || r.phase === "quiz") continue;
      if (sc.pct >= S().keepClimbingAt) level = Math.max(level, r.grade);
      else if (r.kind === "check" && sc.pct < 0.6 && r.grade === level) level = Math.max(cfg.start, level - 1);
    }
    return Math.min(level, Math.max(cfg.start, cfg.max));
  }

  function newSession(kd, kidId, subject) {
    const cfg = kidCfg(kidId).subjects[subject];
    let base = S().autoLevel === false ? cfg.start : kidLevel(kd, kidId, subject);
    if (!B().has(subject, base)) {
      // fall back to nearest bank grade if start grade has no bank and no AI
      const gs = B().grades(subject);
      if (!K.ai.ready() && gs.length) base = gs.reduce((p, g) => Math.abs(g - base) < Math.abs(p - base) ? g : p, gs[0]);
    }
    const sess = {
      id: K.uid(), subject, startedAt: Date.now(), updatedAt: Date.now(), finishedAt: null, status: "active",
      baseGrade: base, maxGrade: Math.max(base, cfg.max), roundIdx: 0, usedItems: [], rounds: [],
      kidId, focus: ((kidCfg(kidId).focus || {})[subject] || []).slice(),
    };
    // the adaptive explorer covers math + reading; other bank subjects (CS) use a 12-question check-up
    const explore = S().testMode !== "classic" && (subject === "math" || subject === "ela");
    const first = explore ? newExploreRound(kd, kidId, subject, base, sess.maxGrade) : newRound(base, "check");
    if (!explore && subject === "cs") first.length = 12;
    if (!explore && subject === "comp") first.length = 10;
    sess.rounds.push(first);
    kd.sessions.push(sess);
    return sess;
  }

  function newRound(grade, kind) {
    return {
      grade, kind, length: kind === "check" ? S().testLength : S().climbLength, phase: "quiz",
      responses: [], current: null, target: 2, order: null, ptr: 0, queue: [], unitResults: [],
      missedSkills: [], teachIdx: 0, teachStep: "start", practice: null, teachResults: {},
    };
  }

  /* Training-only session: lessons + practice on chosen skills, no test. */
  /* ---------- 🔁 Review: mistakes from the last 30 days ----------
     A benchmark missed in the last 30 days stays open until it is answered right twice after the last miss. */
  function mistakeQueue(kd, subject, days = 30) {
    const since = Date.now() - days * 864e5, by = {};
    const resp = kd.sessions.filter(s => s.subject === subject).flatMap(s => s.rounds.flatMap(r => r.responses || [])).sort((a, b) => a.at - b.at);
    for (const r of resp) {
      if (!r.standard) continue;
      const b = by[r.standard] = by[r.standard] || { standard: r.standard, skill: r.skill, grade: r.grade, misses: 0, lastMiss: 0, rightAfter: 0, items: [] };
      if (!r.correct) {
        if (r.at >= since) { b.misses++; b.lastMiss = r.at; b.rightAfter = 0; b.items.push(r.itemId); }
      } else if (b.lastMiss) b.rightAfter++;
    }
    const all = Object.values(by).filter(b => b.lastMiss);
    // foundations first: lower-grade gaps (e.g. Grade 4 geometry) before higher-grade misses; then most-missed, most recent
    return { open: all.filter(b => b.rightAfter < 2).sort((a, b) => (a.grade || 0) - (b.grade || 0) || b.misses - a.misses || b.lastMiss - a.lastMiss), fixed: all.filter(b => b.rightAfter >= 2) };
  }
  /* ---------- 🗺️ Benchmark check: every benchmark gets tested ----------
     The explorer finds the level quickly and samples only a few benchmarks per grade. This covers the rest:
     the school grade first (FAST report focus benchmarks at the front), then the kid's level and one above. */
  function coverageGrades(kd, kidId, subject) {
    const k = kidCfg(kidId), school = Math.max(3, Math.min(9, +k.grade || 3));
    const lvl = kidLevel(kd, kidId, subject);
    const out = [];
    for (let g = school; g <= Math.max(school, lvl + 1); g++) if (B().has(subject, g)) out.push(g);   // every grade from school grade to one above level
    return out;
  }
  function testedStandards(kd, subject) {
    const set = new Set();
    kd.sessions.filter(s => s.subject === subject).forEach(s => s.rounds.forEach(r => (r.responses || []).forEach(x => { if (x.standard) set.add(x.standard); })));
    return set;
  }
  function coverage(kd, kidId, subject) {
    const tested = testedStandards(kd, subject);
    const focus = (kidCfg(kidId).focus || {})[subject] || [];
    return coverageGrades(kd, kidId, subject).map(g => {
      const all = B().benchmarksFor(subject, g).filter(c => B().itemsForGrade(subject, g).some(i => i.standard === c));
      const untested = all.filter(c => !tested.has(c)).sort((a, b) => (focus.includes(b) ? 1 : 0) - (focus.includes(a) ? 1 : 0));
      return { grade: g, total: all.length, tested: all.length - untested.length, untested };
    });
  }
  function coveredToday(kd, subject) {
    const d0 = new Date(); d0.setHours(0, 0, 0, 0);
    return kd.sessions.some(s => s.subject === subject && s.module === "cover" && s.startedAt >= d0.getTime());
  }
  function newCoverSession(kd, kidId, subject, max = 10) {
    const g = coverage(kd, kidId, subject).find(x => x.untested.length);
    if (!g) return null;
    const used = new Set(), plan = [];
    const items = B().itemsForGrade(subject, g.grade);
    if (subject === "ela") {
      // reading: whole passages, choosing the ones that cover the most untested benchmarks; then vocabulary items
      const want = new Set(g.untested);
      const passages = B().passagesFor(subject, g.grade).map(p => ({ p, its: items.filter(i => i.passage === p.id) }))
        .map(x => Object.assign(x, { hits: new Set(x.its.map(i => i.standard).filter(c => want.has(c))).size })).filter(x => x.hits).sort((a, b) => b.hits - a.hits);
      for (const x of passages.slice(0, 2)) { x.its.slice(0, 6).forEach(i => { plan.push(i.id); used.add(i.id); want.delete(i.standard); }); }
      for (const c of [...want]) {
        if (plan.length >= max + 2) break;
        const it = pickFrom(items.filter(i => i.standard === c && !i.passage), 2, kd, used);
        if (it) { plan.push(it.id); used.add(it.id); }
      }
    } else {
      for (const c of g.untested) {
        if (plan.length >= max) break;
        const it = pickFrom(items.filter(i => i.standard === c), 2, kd, used);
        if (it) { plan.push(it.id); used.add(it.id); }
      }
    }
    if (!plan.length) return null;
    const r = newRound(g.grade, "check");
    r.plan = plan; r.length = plan.length; r.fix = true; r.cover = true;
    const sess = {
      id: K.uid(), subject, startedAt: Date.now(), updatedAt: Date.now(), finishedAt: null, status: "active", module: "cover",
      baseGrade: g.grade, maxGrade: g.grade, roundIdx: 0, usedItems: [], rounds: [r], kidId, focus: ((kidCfg(kidId).focus || {})[subject] || []).slice(),
    };
    kd.sessions.push(sess);
    K.save();
    return sess;
  }

  /* ---------- 📝 mock contests (Math Competitions) ----------
     A contest-format set at the kid's level (± one level), unseen problems first, difficulties per the contest's mix,
     spread over different strands. One clock for the whole contest; no climbing. */
  function newMockSession(kd, kidId, kind) {
    const M = K.MOCKS[kind];
    if (!M) return null;
    const lvl = kidLevel(kd, kidId, "comp");
    const grades = [lvl, lvl - 1, lvl + 1].filter(g => B().has("comp", g));
    const pool = grades.flatMap(g => B().itemsForGrade("comp", g)).filter(i => !M.mcOnly || i.type === "mc");
    const used = new Set(), plan = [], strandN = {};
    const strand = i => String(i.standard || i.skill).split(".")[2];
    for (const d of M.mix) {
      const c = pool.filter(i => !used.has(i.id) && i.difficulty === d);
      const pick = c.map(i => [i, (kd.seen[i.id] ? 100 : 0) + (i.grade !== lvl ? 10 : 0) + (strandN[strand(i)] || 0) * 3 + Math.random()]).sort((a, b) => a[1] - b[1])[0];
      if (pick) { plan.push(pick[0].id); used.add(pick[0].id); strandN[strand(pick[0])] = (strandN[strand(pick[0])] || 0) + 1; }
    }
    if (!plan.length) return null;
    const r = newRound(lvl, "check");
    r.plan = plan; r.length = plan.length; r.fix = true;
    r.mock = { kind, minutes: M.minutes, endsAt: null };
    const sess = {
      id: K.uid(), subject: "comp", startedAt: Date.now(), updatedAt: Date.now(), finishedAt: null, status: "active", module: "mock",
      baseGrade: lvl, maxGrade: lvl, roundIdx: 0, usedItems: [], rounds: [r], kidId, focus: [],
    };
    kd.sessions.push(sess);
    K.save();
    return sess;
  }
  /* Kangaroo-style points for a finished mock round. */
  function mockScore(round) {
    const M = K.MOCKS[round.mock.kind], tests = round.responses.filter(x => x.phase === "test");
    const right = tests.filter(x => x.correct).length;
    const points = M.points ? tests.reduce((a, x) => a + (x.correct ? M.points[x.difficulty] || 3 : 0), 0) : null;
    const max = M.points ? tests.reduce((a, x) => a + (M.points[x.difficulty] || 3), 0) : null;
    return { right, n: tests.length, points, max };
  }

  function fixedToday(kd, subject) {
    const d0 = new Date(); d0.setHours(0, 0, 0, 0);
    return kd.sessions.some(s => s.subject === subject && s.module === "fix" && s.startedAt >= d0.getTime());
  }
  /* Up to 8 questions: a fresh question on each open benchmark (same skill as a fallback); the exact missed
     question only once a week has passed since it was seen. Then the normal results -> review -> lessons flow. */
  function newFixSession(kd, kidId, subject, max = 8) {
    const { open } = mistakeQueue(kd, subject);
    const used = new Set(), plan = [];
    const pool = std => B().itemsForSkill(subject, (open.find(o => o.standard === std) || {}).skill).concat(Object.values(kd.aiItems || {}).filter(i => i.subject === subject));
    for (const o of open) {
      if (plan.length >= max) break;
      const cands = pool(o.standard).filter(i => !used.has(i.id) && !o.items.includes(i.id));
      let it = pickFrom(cands.filter(i => i.standard === o.standard && !kd.seen[i.id]), 2, kd, used)
        || pickFrom(cands.filter(i => i.standard === o.standard), 2, kd, used)
        || pickFrom(cands.filter(i => !kd.seen[i.id]), 2, kd, used);
      if (!it) {                                     // nothing new: re-ask the missed question if it's been a week
        const old = o.items.map(id => getItem(kd, id)).find(i => i && !i.passage && Date.now() - (kd.seen[i.id] || 0) > 7 * 864e5);
        if (old) it = old;
      }
      if (it && !it.passage) { plan.push(it.id); used.add(it.id); }
    }
    if (!plan.length) return null;
    const r = newRound(Math.min(...plan.map(id => getItem(kd, id).grade)), "check");
    r.plan = plan; r.length = plan.length; r.fix = true;
    const sess = {
      id: K.uid(), subject, startedAt: Date.now(), updatedAt: Date.now(), finishedAt: null, status: "active", module: "fix",
      baseGrade: r.grade, maxGrade: r.grade, roundIdx: 0, usedItems: [], rounds: [r], kidId, focus: ((kidCfg(kidId).focus || {})[subject] || []).slice(),
    };
    kd.sessions.push(sess);
    K.save();
    return sess;
  }

  /* 🌱 Today's mastery session: due reviews, benchmarks in progress, up to 3 new ones (pre-tests), a little mixed review. */
  function newMasterySession(kd, kidId, subject) {
    const m = K.mastery.newRound(kd, kidId, subject);
    if (!m) return null;
    const r = newRound(m.grade, "mastery");
    r.m = m; r.length = m.tasks.length * 3; r.id = K.uid();
    const sess = {
      id: K.uid(), subject, startedAt: Date.now(), updatedAt: Date.now(), finishedAt: null, status: "active", module: "mastery",
      baseGrade: m.grade, maxGrade: m.grade, roundIdx: 0, usedItems: [], rounds: [r], kidId,
      focus: ((kidCfg(kidId).focus || {})[subject] || []).slice(),
    };
    kd.sessions.push(sess);
    return sess;
  }

  function newTrainSession(kd, kidId, subject, skills) {
    const grade = K.gradeOf(skills[0]) || kidCfg(kidId).subjects[subject].start;
    const r = newRound(grade, "train");
    r.length = 0; r.phase = "teach"; r.missedSkills = skills.slice(); r.teachStep = "start";
    const due = new Set(dueReviews(kd, subject));
    r.reviewSkills = skills.filter(x => due.has(x));
    const sess = {
      id: K.uid(), subject, startedAt: Date.now(), updatedAt: Date.now(), finishedAt: null, status: "active",
      baseGrade: grade, maxGrade: grade, roundIdx: 0, usedItems: [], rounds: [r], kidId, training: true,
      focus: ((kidCfg(kidId).focus || {})[subject] || []).slice(),
    };
    kd.sessions.push(sess);
    return sess;
  }

  /* Skills to train: needs-improvement first, then still-learning, then untested FAST focus skills. */
  function dueReviews(kd, subject) {
    const now = Date.now();
    return Object.values(kd.reviews || {}).filter(r => r.subject === subject && r.due <= now).sort((a, b) => a.due - b.due).map(r => r.skill);
  }
  function trainingSkills(kd, kidId, subject, max = 4) {
    const stats = Object.values(K.skillStats(kd, subject));
    const pick = dueReviews(kd, subject);
    stats.filter(s => s.status === "needs").sort((a, b) => a.acc - b.acc).forEach(s => pick.push(s.skill));
    stats.filter(s => s.status === "learning").sort((a, b) => a.acc - b.acc).forEach(s => pick.push(s.skill));
    const focus = (kidCfg(kidId).focus || {})[subject] || [];
    const start = kidCfg(kidId).subjects[subject].start;
    B().skillsFor(subject, start).forEach(sk => {
      if (!stats.find(s => s.skill === sk.id) && focus.some(f => f === sk.id || f.startsWith(sk.id + "."))) pick.push(sk.id);
    });
    return [...new Set(pick)].filter(id => B().lesson(subject, id) || K.ai.ready()).slice(0, max);
  }

  /* The unfinished session for a box. Writing tasks belong only to the Writing box (older ones were filed under "ela"). */
  function activeSession(kd, subject) {
    if (subject === "write") return kd.sessions.find(s => s.writing && s.status === "active") || null;
    return kd.sessions.find(s => s.subject === subject && !s.writing && s.status === "active") || null;
  }

  /* ---------- focus (benchmarks missed on the real FAST report) ---------- */
  function isFocusStd(sess, std) { return !!std && (sess.focus || []).includes(std); }
  function isFocusSkill(sess, skill) { return (sess.focus || []).some(f => f === skill || f.startsWith(skill + ".")); }

  /* ---------- item selection ---------- */
  function pickFrom(cands, target, kd, used, sess) {
    let best = null, bestScore = Infinity;
    for (const it of cands) {
      if (used.has(it.id)) continue;
      const seenAt = kd.seen[it.id];
      // prefer never-seen; among seen, prefer least recently seen
      const seenPenalty = seenAt ? 100 + (seenAt / 1e13) : 0;
      const focusBonus = sess && isFocusStd(sess, it.standard) ? -6 : 0;
      const sc = seenPenalty + Math.abs(it.difficulty - target) * 10 + Math.random() * 3 + focusBonus;
      if (sc < bestScore) { bestScore = sc; best = it; }
    }
    return best;
  }

  /* Math: one question per FAST benchmark, cycling through every benchmark of the grade
     (benchmarks the kid has seen least come first), then focus benchmarks get a second turn. */
  function nextMath(sess, round, kd) {
    const subject = sess.subject;
    const used = new Set(sess.usedItems);
    const items = B().itemsForGrade(subject, round.grade);
    // (re)build when missing, or when an older round still holds topic-level ids (4 parts) instead of benchmarks (5 parts)
    if (!round.order || !round.order.length || round.order.some(x => String(x).split(".").length < 5)) {
      const stds = [...new Set(items.map(i => i.standard))];
      const seenCount = std => items.filter(i => i.standard === std && kd.seen[i.id]).length;
      const fresh = K.shuffle(stds).sort((a, b) => seenCount(a) - seenCount(b));
      round.order = fresh.concat(K.shuffle(stds.filter(s2 => isFocusStd(sess, s2) || isFocusSkill(sess, s2))));
      round.ptr = 0;
    }
    for (let tries = 0; tries < round.order.length; tries++) {
      const std = round.order[round.ptr % round.order.length];
      round.ptr++;
      const it = pickFrom(items.filter(i => i.standard === std), round.target, kd, used, sess);
      if (it) return it.id;
    }
    const any = pickFrom(items, round.target, kd, used, sess);
    return any ? any.id : null;
  }

  function nextEla(sess, round, kd) {
    if (round.queue.length) return round.queue.shift();
    const subject = sess.subject, g = round.grade;
    const used = new Set(sess.usedItems);
    const remaining = round.length - round.responses.length;
    // adapt target after each finished unit
    const all = B().itemsForGrade(subject, g);
    const usedPassages = new Set(sess.usedItems.map(id => (getItem(kd, id) || {}).passage).filter(Boolean));
    const lastWasPassage = round.responses.length && getItem(kd, round.responses[round.responses.length - 1].itemId).passage;
    if (remaining >= 4 && !(lastWasPassage && Math.random() < 0.5)) {
      // choose a passage near target difficulty; prefer unseen
      let best = null, bestScore = Infinity;
      for (const p of B().passagesFor(subject, g)) {
        if (usedPassages.has(p.id)) continue;
        const its = all.filter(i => i.passage === p.id && !used.has(i.id));
        if (its.length < 3) continue;
        const avg = its.reduce((s, i) => s + i.difficulty, 0) / its.length;
        const seen = its.some(i => kd.seen[i.id]) ? 50 : 0;
        const focusHits = its.filter(i => isFocusStd(sess, i.standard) || isFocusSkill(sess, i.skill)).length;
        const sc = seen + Math.abs(avg - round.target) * 10 + Math.random() * 4 - focusHits * 1.5;
        if (sc < bestScore) { bestScore = sc; best = { p, its }; }
      }
      if (best) {
        round.queue = best.its.slice(0, Math.min(remaining, 6)).map(i => i.id);
        round.lastUnitLen = round.queue.length;
        return round.queue.shift();
      }
    }
    // standalone item (vocab / conventions etc.), skill round-robin
    const standalone = all.filter(i => !i.passage);
    if (!round.order) {
      const ids = [...new Set(standalone.map(i => i.skill))];
      round.order = K.shuffle(ids).concat(K.shuffle(ids.filter(id => isFocusSkill(sess, id))));
    }
    for (let t = 0; t < round.order.length; t++) {
      const sk = round.order[round.ptr % round.order.length]; round.ptr++;
      const it = pickFrom(standalone.filter(i => i.skill === sk), round.target, kd, used, sess);
      if (it) { round.lastUnitLen = 1; return it.id; }
    }
    // anything left at all
    const any = pickFrom(all, round.target, kd, used);
    return any ? any.id : null;
  }


  /* ======================= EXPLORER TEST =======================
     No fixed length. Each area ("strand") climbs grade by grade until it finds the point of failure:
       pass a grade:  4-7 questions with at most 1 wrong, and at least one right at every level (basic,
                      intermediate, advanced) the grade has questions for -> move up a grade
       fail a grade:  a 2nd miss at that grade                          -> failure point found
       reading:       a passage block (~6 questions) with at most 1 wrong, every level asked answered right once
       cap:           at most 4 grades above where the area started, per test (the 1-miss bar is strict) 
       (if the very first grade fails, check one grade lower once to find the floor)
     Math strands: NSO, FR, AR, M, GR, DP (one question per benchmark, least-used first).
     Reading: passage blocks (pass >= 80%, fail < 60%, else another passage), plus a vocabulary strand. */
  const STRAND_NAMES = {
    NSO: "Number Sense & Operations", FR: "Fractions", AR: "Algebraic Reasoning", M: "Measurement",
    GR: "Geometry", DP: "Data & Probability", F: "Functions", READ: "Reading passages", VOCAB: "Vocabulary & word meaning",
  };
  const MIN_GRADE = 3;
  const strandOf = (subject, item) => subject === "math" ? String(item.standard || item.skill).split(".")[2] : (item.passage ? "READ" : "VOCAB");
  /* Stored questions for an area at a grade: the bank plus any AI-made ones already saved for this kid. */
  function strandItems(subject, grade, code, kd) {
    const bank = B().itemsForGrade(subject, grade).filter(i => strandOf(subject, i) === code);
    if (!kd) return bank;
    return bank.concat(Object.values(kd.aiItems || {}).filter(i => i.subject === subject && i.grade === grade && strandOf(subject, i) === code));
  }
  function strandBenchmarks(subject, grade, code) {
    return B().benchmarksFor(subject, grade).filter(c => subject === "math" ? K.strandCode(c) === code : (code === "READ" ? /\.R\./.test(c) : /\.V\./.test(c)));
  }
  /* A grade with a benchmark list but no question bank: questions can be written on the fly. */
  /* Questions can be written on the fly for an area whose grade has benchmarks but little or no stored content
     (no bank at all, or a partial bank — e.g. Algebra 1 areas a chatbot batch hasn't covered yet). */
  function canGenerate(subject, grade, code) {
    return K.ai.ready() && B().known(subject, grade) && strandBenchmarks(subject, grade, code).length > 0
      && (!B().has(subject, grade) || strandItems(subject, grade, code).length < 4);
  }
  function hasContent(subject, grade, code, kd) {
    return strandItems(subject, grade, code, kd).length > 0 || canGenerate(subject, grade, code);
  }

  /* Highest grade passed per strand in the most recent finished explorer rounds. */
  function strandLevels(kd, subject) {
    const out = {};
    const sessions = kd.sessions.filter(s => s.subject === subject).sort((a, b) => a.startedAt - b.startedAt);
    for (const s of sessions) for (const r of s.rounds) {
      if (r.kind !== "explore" || !r.ex || r.phase === "quiz") continue;
      r.ex.strands.forEach(st => {
        if (st.passed.length) out[st.code] = Math.max(...st.passed);
        else if (st.failedAt) out[st.code] = Math.max(MIN_GRADE, st.failedAt - 1);
      });
    }
    return out;
  }

  function newExploreRound(kd, kidId, subject, level, maxGrade) {
    const r = newRound(level, "explore");
    r.length = 0;
    const last = strandLevels(kd, subject);
    const codes = subject === "math" ? ["NSO", "FR", "AR", "M", "GR", "DP", "F"] : ["READ", "VOCAB"];
    const strands = codes.map(code => {
      let g = last[code] != null ? Math.max(last[code], kidCfg(kidId).subjects[subject].start) : level;
      g = Math.min(g, maxGrade);
      while (g > MIN_GRADE && !hasContent(subject, g, code, kd)) g--;
      if (!hasContent(subject, g, code, kd)) {
        // some areas (e.g. Functions) only begin in a later grade
        const up = [level + 1, level + 2].find(x => x <= maxGrade && hasContent(subject, x, code, kd));
        if (!up) return null;
        g = up;
      }
      return { code, name: STRAND_NAMES[code] || code, start: g, grade: g, right: 0, wrong: 0, passed: [], failedAt: null,
               floorChecked: false, done: false, missed: [], asked: 0 };
    }).filter(Boolean);
    r.ex = { strands, max: maxGrade, cap: S().exploreMax || 120, part: 1, partSec: 0, parts: [] };
    return r;
  }

  function exStrand(round) { return round.ex.strands.find(st => !st.done) || null; }

  /* Likely next questions in the current explorer area (used to prepare "set it up" steps early). */
  function upcomingItems(sess, kd, n) {
    const round = cur(sess);
    if (!round || round.kind !== "explore" || !round.ex) return [];
    const st = exStrand(round);
    if (!st) return [];
    const used = new Set(sess.usedItems);
    return strandItems(sess.subject, st.grade, st.code, kd).filter(i => !used.has(i.id) && !kd.seen[i.id]).slice(0, n || 6);
  }

  async function nextExplore(sess, round, kd) {
    const ex = round.ex;
    const used = new Set(sess.usedItems);
    const testN = round.responses.filter(r => r.phase === "test").length;
    if (testN >= ex.cap) return null;
    if (round.queue.length) return round.queue.shift();
    for (let guard = 0; guard < 30; guard++) {
      const st = exStrand(round);
      if (!st) return null;
      const pool = strandItems(sess.subject, st.grade, st.code, kd).filter(i => !used.has(i.id));
      if (st.code === "READ") {
        let best = null, bestScore = Infinity;
        const passages = B().passagesFor(sess.subject, st.grade).concat(Object.values(kd.aiPassages || {}).filter(p => p.grade === st.grade));
        for (const p of passages) {
          const its = pool.filter(i => i.passage === p.id);
          if (its.length < 3 || sess.usedItems.some(id => (getItem(kd, id) || {}).passage === p.id)) continue;
          const sc = (its.some(i => kd.seen[i.id]) ? 50 : 0) + Math.random() * 5;
          if (sc < bestScore) { bestScore = sc; best = its; }
        }
        if (best) {
          round.queue = best.slice(0, 6).map(i => i.id);
          st.block = round.queue.slice();
          return round.queue.shift();
        }
      } else if (pool.length) {
        const askedStd = {};
        round.responses.forEach(r => { askedStd[r.standard] = (askedStd[r.standard] || 0) + 1; });
        const weight = std => (askedStd[std] || 0) - (isFocusStd(sess, std) ? 0.5 : 0) + Math.random() * 0.4;
        const stds = [...new Set(pool.map(i => i.standard))].map(x => [x, weight(x)]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
        // aim at a level not yet answered right at this grade: intermediate, then advanced, then basic
        const lv = st.lv || {}, has = L => pool.some(i => (i.difficulty || 2) === L);
        const target = [2, 3, 1].find(L => !lv[L] && has(L)) || (st.right > st.wrong ? 3 : 2);
        const it = pickFrom(pool.filter(i => i.standard === stds[0]), target, kd, used, sess) || pickFrom(pool, target, kd, used, sess);
        if (it) return it.id;
      }
      // out of stored questions here: write some on the fly for benchmarks-only grades
      ex.gen = ex.gen || {};
      const gk = st.grade + "|" + st.code;
      if (canGenerate(sess.subject, st.grade, st.code) && (ex.gen[gk] || 0) < 3) {
        ex.gen[gk] = (ex.gen[gk] || 0) + 1;
        liveContent(sess, `${sess.subject} grade ${st.grade} ${st.code} test questions`);
        try { await K.ai.generateStrand(kd, sess.subject, st.grade, st.code, st.code === "READ" ? 6 : 4); continue; }
        catch (e) { console.warn("AI generation failed", e); K.lastAiError = e.message; }
      }
      // ran out of questions for this strand at this grade
      const okLv = Object.keys(st.seenLv || {}).every(k => (st.lv || {})[k]);
      if (st.right + st.wrong >= 3 && st.wrong <= 1 && okLv && !st.passed.includes(st.grade)) st.passed.push(st.grade);
      st.done = true;
    }
    return null;
  }

  function climbStrand(sess, st, ex) {
    const g = st.grade + 1;
    if (st.failedAt && g >= st.failedAt) { st.done = true; return; }   // was checking the floor; now confirmed
    if (g > ex.max || g > st.start + 4 || !hasContent(sess.subject, g, st.code, kdOf(sess))) { st.done = true; return; }
    st.grade = g; st.right = 0; st.wrong = 0; st.lv = {};
  }

  function failStrand(sess, st) {
    const below = st.grade - 1;
    if (st.grade === st.start && !st.floorChecked && below >= MIN_GRADE && hasContent(sess.subject, below, st.code, kdOf(sess)) && !st.passed.includes(below)) {
      st.floorChecked = true; st.failedAt = st.grade; st.grade = below; st.right = 0; st.wrong = 0; st.lv = {};
      return;
    }
    if (st.failedAt == null || st.grade < st.failedAt) st.failedAt = st.grade;
    st.done = true;
  }

  function answerExplore(sess, round, resp) {
    const st = exStrand(round);
    if (!st) return;
    resp.strand = st.code;
    st.asked++;
    if (!resp.correct) st.missed.push(resp.standard);
    st.lv = st.lv || {}; st.seenLv = st.seenLv || {};
    const L = resp.difficulty || 2;
    st.seenLv[L] = true;
    if (resp.correct) st.lv[L] = (st.lv[L] || 0) + 1;
    if (st.code === "READ") {
      if (round.queue.length) return;            // judge a passage block once it is finished
      const block = round.responses.filter(r => (st.block || []).includes(r.itemId));
      st.right += block.filter(r => r.correct).length;
      st.wrong += block.filter(r => !r.correct).length;
      st.blocks = (st.blocks || 0) + 1;
      const acc = st.right / Math.max(1, st.right + st.wrong);
      const allLevels = Object.keys(st.seenLv).every(k => st.lv[k]);     // a right answer at every level asked
      const blockWrong = block.filter(r => !r.correct).length;
      if (blockWrong <= 1 && allLevels) { st.passed.push(st.grade); climbStrand(sess, st, round.ex); }
      else if (blockWrong >= 2 || st.blocks >= 2) failStrand(sess, st);
      return;
    }
    if (resp.correct) st.right++; else st.wrong++;
    const n = st.right + st.wrong, MAXQ = 7;
    const pool = strandItems(sess.subject, st.grade, st.code, kdOf(sess));
    const need = [1, 2, 3].filter(x => pool.some(i => (i.difficulty || 2) === x));   // levels this grade has questions for
    const allLevels = need.every(x => st.lv[x]);
    if (n >= 4 && st.wrong <= 1 && allLevels) { st.passed.push(st.grade); climbStrand(sess, st, round.ex); }
    else if (st.wrong >= 2 || n >= MAXQ) failStrand(sess, st);              // a 2nd miss ends the climb here
  }

  /* ---------- explorer parts: each sitting is at most partMinutes of active time ---------- */
  const partLimit = () => (S().partMinutes || 40) * 60;
  /* Rounds started before parts existed: estimate the time already spent from answer timestamps. */
  function estimateSec(resps) {
    let s = resps.length ? 60 : 0;
    for (let i = 1; i < resps.length; i++) s += Math.min(240, Math.max(0, (resps[i].at - resps[i - 1].at) / 1000));
    return Math.round(s);
  }
  function ensurePart(round) {
    const ex = round.ex;
    if (ex.part == null) { ex.part = 1; ex.parts = ex.parts || []; if (ex.partSec == null) ex.partSec = round.responses.length ? estimateSec(round.responses) : 0; }
    return ex;
  }
  /* True when this part's time is used up and we're at a clean stopping point (no half-done passage). */
  function partOver(sess) {
    const r = cur(sess);
    if (!r || r.kind !== "explore" || r.phase !== "quiz" || !r.ex) return false;
    const ex = ensurePart(r);
    return !r.current && !(r.queue || []).length && ex.partSec >= partLimit() && !!exStrand(r);
  }
  function partInfo(sess) {
    const r = cur(sess);
    if (!r || r.kind !== "explore" || !r.ex) return null;
    const ex = ensurePart(r);
    return { part: ex.part, sec: ex.partSec || 0, left: Math.max(0, partLimit() - (ex.partSec || 0)), limit: partLimit(),
             parts: ex.parts || [], asked: r.responses.filter(x => x.phase === "test").length };
  }
  function startNextPart(sess) {
    const r = cur(sess);
    const ex = ensurePart(r);
    ex.parts.push({ n: ex.part, sec: ex.partSec, q: r.responses.length, at: Date.now() });
    ex.part++; ex.partSec = 0;
    sess.updatedAt = Date.now();
    K.save();
  }

  /* Skills to teach after an explorer test: misses from the lowest grades first, capped. */
  function exploreTeachList(round) {
    const wrong = round.responses.filter(r => r.phase === "test" && !r.correct).sort((a, b) => a.grade - b.grade);
    const list = [];
    wrong.forEach(r => { if (!list.includes(r.skill)) list.push(r.skill); });
    return list.slice(0, S().teachMax || 6);
  }

  /* Returns next item id for the quiz, or null when the round is complete. May call AI (async). */
  async function nextQuestion(sess, kd) {
    const round = sess.rounds[sess.roundIdx];
    if (round.current) return round.current;
    let id = null;
    if (round.kind === "explore") {
      id = await nextExplore(sess, round, kd);
      if (!id) { finishQuiz(sess, kd); K.save(); return null; }
      round.current = id; sess.usedItems.push(id); sess.updatedAt = Date.now(); K.save();
      return id;
    }
    if (round.kind === "mastery") {
      id = K.mastery.next(sess, round, kd, pickFrom);
      if (!id) { finishQuiz(sess, kd); K.save(); return null; }
      round.current = id; sess.usedItems.push(id); sess.updatedAt = Date.now(); K.save();
      return id;
    }
    if (round.responses.length >= round.length) return null;
    if (round.plan) {
      id = round.plan.find(i => !sess.usedItems.includes(i)) || null;
    } else if (B().has(sess.subject, round.grade)) {
      id = sess.subject === "ela" ? nextEla(sess, round, kd) : nextMath(sess, round, kd);
    } else {
      // AI-generated round for grades beyond the bank
      if (!round.aiPlan && !K.ai.ready()) { round.length = round.responses.length; return null; }
      if (!round.aiPlan) {
        const n = round.length;
        liveContent(sess, `${sess.subject} grade ${round.grade} test round`);
        const made = await K.ai.generateRound(kd, sess.subject, round.grade, n);
        round.aiPlan = made;
        round.length = Math.min(round.length, made.length);
      }
      id = round.aiPlan.find(i => !sess.usedItems.includes(i)) || null;
    }
    if (!id) { round.length = round.responses.length; return null; }
    round.current = id;
    sess.usedItems.push(id);
    sess.updatedAt = Date.now();
    K.save();
    return id;
  }

  /* meta: { setup: "first"|"retry"|"shown"|null, chat: bool, timeout: bool }. When the setup had to be shown,
     a right answer still doesn't count as correct (the kid didn't model the problem themselves).
     timeout: the kid ran out of time (recorded as not answered). */
  function record(sess, kd, item, given, phase, meta) {
    const m = meta || {};
    if (m.timeout) given = null;
    const ok = K.isCorrect(item, given);
    const correct = ok && m.setup !== "shown";
    const resp = {
      itemId: item.id, skill: item.skill, standard: item.standard, grade: item.grade, difficulty: item.difficulty,
      phase, given, correct, at: Date.now(),
    };
    if (m.setup) { resp.setup = m.setup; resp.ok = ok; }
    if (m.chat) resp.chat = true;
    if (m.timeout) resp.timedOut = true;
    if (K.qShownAt && K.qShownItem === item.id) resp.secs = Math.round((Date.now() - K.qShownAt) / 1000);
    kd.seen[item.id] = Date.now();
    addStars(sess, kd, correct ? (phase === "practice" ? 2 : 1) : 0);
    sess.updatedAt = Date.now();
    return resp;
  }

  function answerQuiz(sess, kd, given, meta) {
    const round = sess.rounds[sess.roundIdx];
    const item = getItem(kd, round.current);
    const resp = record(sess, kd, item, given, "test", meta);
    if (round.kind === "mastery") K.mastery.tag(round, resp);
    round.responses.push(resp);
    round.current = null;
    if (round.kind === "mastery") { K.mastery.answered(sess, round, kd, resp); K.save(); return resp; }
    if (round.kind === "explore") { answerExplore(sess, round, resp); round.length = round.responses.length; K.save(); return resp; }
    // adapt difficulty
    if (sess.subject === "math") {
      round.target = Math.max(1, Math.min(3, round.target + (resp.correct ? 1 : -1)));
    } else if (!round.queue.length) {
      // end of an ELA unit: adjust by unit accuracy
      const recent = round.responses.slice(-Math.max(1, round.lastUnitLen || 1));
      const acc = recent.filter(r => r.correct).length / recent.length;
      round.target = Math.max(1, Math.min(3, round.target + (acc >= 0.8 ? 1 : acc < 0.5 ? -1 : 0)));
    }
    if (round.responses.length >= round.length) finishQuiz(sess, kd);
    K.save();
    return resp;
  }

  function finishQuiz(sess, kd) {
    const round = sess.rounds[sess.roundIdx];
    if (round.phase !== "quiz") return;
    round.phase = "results";
    const missed = [];
    round.responses.forEach(r => { if (!r.correct && !missed.includes(r.skill)) missed.push(r.skill); });
    round.missedSkills = round.kind === "explore" ? exploreTeachList(round) : round.kind === "mastery" ? round.m.teach.slice(0, 3) : missed;
    if (round.kind === "explore") {
      round.length = round.responses.length;
      round.ex.strands.forEach(st => { if (!st.done) st.unfinished = true; });
    }
    addStars(sess, kd, 3);
  }

  function score(round) {
    const n = round.responses.length;
    const c = round.responses.filter(r => r.correct).length;
    return { n, c, pct: n ? c / n : 0 };
  }

  /* ---------- teaching: the learning path ----------
     start -> foundation (2 warm-ups one grade lower) -> lesson -> worked examples (variations)
     -> guided ("try it together") -> practice to mastery (N in a row) -> result -> spaced review */
  const REVIEW_DAYS = [1, 3, 7, 21];
  const isReview = (round, skill) => (round.reviewSkills || []).includes(skill);

  function lowerSkillOf(skill) {
    const g = K.gradeOf(skill);
    if (!g || g <= MIN_GRADE || !/^(MA|ELA)\./.test(skill)) return null;   // CS has no grade-by-grade ladder
    return skill.replace(/^(MA|ELA)\.(\d+)\./, (m, a) => `${a}.${g - 1}.`);
  }

  function foundationPick(sess, kd, skill) {
    const lower = lowerSkillOf(skill);
    if (!lower) return [];
    const used = new Set(sess.usedItems);
    let cands = B().itemsForSkill(sess.subject, lower);
    if (!cands.length && sess.subject === "math") {
      cands = B().itemsForGrade("math", K.gradeOf(lower)).filter(i => K.strandCode(i.standard) === K.strandCode(skill));
    }
    const out = [];
    for (const t of [1, 2]) {
      const it = pickFrom(cands.filter(c => !used.has(c.id)), t, kd, used, sess);
      if (it) { out.push(it.id); used.add(it.id); }
    }
    return out;
  }

  function startFoundation(sess, kd) {
    const round = cur(sess);
    const skill = round.missedSkills[round.teachIdx];
    const items = foundationPick(sess, kd, skill);
    items.forEach(id => sess.usedItems.push(id));
    round.found = { skill, items, idx: 0, responses: [], lower: lowerSkillOf(skill), weak: false };
    round.pack = null; round.exIdx = 0; round.gIdx = 0;
    round.teachStep = items.length ? "foundation" : "lesson";
    K.save();
    return round.found;
  }

  function answerStep(sess, kd, itemId, given, phase, meta) {
    const round = cur(sess);
    const resp = record(sess, kd, getItem(kd, itemId), given, phase, meta);
    round.responses.push(resp);
    if (phase === "foundation") round.found.responses.push(resp);
    K.save();
    return resp;
  }

  function finishFoundation(sess) {
    const round = cur(sess);
    round.found.weak = round.found.responses.some(r => !r.correct);
    round.teachStep = "lesson";
    K.save();
  }

  /* Worked examples + guided questions for one skill. AI-written variations when available,
     otherwise other bank questions on the same benchmark shown as worked examples. */
  async function teachPack(sess, kd) {
    const round = cur(sess);
    const skill = round.missedSkills[round.teachIdx];
    if (round.pack && round.pack.skill === skill) return round.pack;
    const missed = round.responses.filter(r => r.skill === skill && !r.correct && r.phase === "test");
    const std = (missed[0] || {}).standard || skill;
    let pack = kd.aiLessons["pack|" + std] || null;
    if (!pack && K.ai.ready()) {
      try { pack = await K.ai.generateTeachPack(kd, sess.subject, K.gradeOf(skill) || round.grade, skill, std, missed.map(r => getItem(kd, r.itemId)).filter(Boolean)); }
      catch (e) { console.warn("teach pack failed", e); K.lastAiError = e.message; }
    }
    if (!pack) {
      const used = new Set(sess.usedItems);
      const same = B().itemsForSkill(sess.subject, skill).filter(i => !used.has(i.id));
      const ordered = same.filter(i => i.standard === std).concat(same.filter(i => i.standard !== std));
      const ex = ordered.slice(0, 2), guided = ordered.slice(2, 3);
      ex.concat(guided).forEach(i => sess.usedItems.push(i.id));
      pack = { examples: ex.map(i => ({ variation: "Worked example", itemId: i.id })), guided: guided.map(i => i.id), mistakes: [], bank: true };
    }
    round.pack = Object.assign({}, pack, { skill });
    K.save();
    return round.pack;
  }

  function relearn(sess) {
    const round = cur(sess);
    const skill = round.missedSkills[round.teachIdx];
    round.reviewSkills = (round.reviewSkills || []).filter(x => x !== skill);
    round.practice = null;
    round.teachStep = "start";
    K.save();
  }

  function practiceStreak(p) {
    let n = 0;
    for (let i = p.responses.length - 1; i >= 0 && p.responses[i].correct; i--) n++;
    return n;
  }
  function masteryTarget(round, skill) { return isReview(round, skill) ? 2 : (S().masteryStreak || 3); }

  async function startPractice(sess, kd) {
    const round = sess.rounds[sess.roundIdx];
    const skill = round.missedSkills[round.teachIdx];
    const missedHere = round.responses.filter(r => r.skill === skill && !r.correct);
    const minD = missedHere.length ? Math.min(...missedHere.map(r => r.difficulty || 2)) : 3;
    const base = Math.max(1, minD - 1);
    const used = new Set(sess.usedItems);
    const targets = [base, base + 1, base + 1, 2, 3, 3, 2, 3, 3, 3].map(t => Math.min(3, t));
    const want = isReview(round, skill) ? 3 : (S().practiceMax || 6);
    const picked = [];
    const cands = B().itemsForSkill(sess.subject, skill).concat(Object.values(kd.aiItems).filter(i => i.skill === skill));
    // pass 0: the exact benchmarks that were missed, never seen
    const missedStds = new Set(missedHere.map(r => r.standard).filter(Boolean));
    for (let i = 0; i < want - 1; i++) {
      const it = pickFrom(cands.filter(c => missedStds.has(c.standard) && !kd.seen[c.id] && !used.has(c.id)), targets[i], kd, used, sess);
      if (it) { picked.push(it.id); used.add(it.id); }
    }
    // pass 1: never seen
    for (let i = picked.length; i < want; i++) {
      const it = pickFrom(cands.filter(c => !kd.seen[c.id]), targets[i], kd, used, sess);
      if (it) { picked.push(it.id); used.add(it.id); }
    }
    // pass 2: AI for the remainder
    if (picked.length < want && K.ai.ready()) {
      try {
        liveContent(sess, `${sess.subject} practice for ${skill}`);
        const ids = await K.ai.generatePractice(kd, sess.subject, round.grade, skill, want - picked.length, missedHere.map(r => getItem(kd, r.itemId)));
        ids.forEach(id => { picked.push(id); used.add(id); });
      } catch (e) { console.warn("AI practice failed", e); K.lastAiError = e.message; }
    }
    // pass 3: same benchmark from the grade below (an easier step back), never seen
    const lower = lowerSkillOf(skill);
    const lowerCands = lower ? B().itemsForSkill(sess.subject, lower) : [];
    for (let i = picked.length; i < want; i++) {
      const it = pickFrom(lowerCands.filter(c => !kd.seen[c.id]), 3, kd, used, sess);
      if (it) { picked.push(it.id); used.add(it.id); }
    }
    // pass 4: reuse items seen in earlier sessions (not this one)
    for (let i = picked.length; i < want; i++) {
      const it = pickFrom(cands.concat(lowerCands), targets[i], kd, used, sess);
      if (it) { picked.push(it.id); used.add(it.id); }
    }
    // pass 5: last resort – items from this session that were answered correctly (never the missed ones)
    const missedIds = new Set(round.responses.filter(r => !r.correct).map(r => r.itemId));
    const pool = cands.filter(c => !missedIds.has(c.id) && !picked.includes(c.id));
    for (let i = picked.length; i < want && pool.length; i++) {
      const it = pickFrom(pool, targets[i], kd, new Set(picked), sess);
      if (it) { picked.push(it.id); pool.splice(pool.indexOf(it), 1); } else break;
    }
    picked.forEach(id => sess.usedItems.push(id));
    round.practice = { skill, items: picked, idx: 0, responses: [] };
    round.teachStep = "practice";
    K.save();
    return round.practice;
  }

  function answerPractice(sess, kd, given, meta) {
    const round = sess.rounds[sess.roundIdx];
    const p = round.practice;
    const item = getItem(kd, p.items[p.idx]);
    const resp = record(sess, kd, item, given, "practice", meta);
    p.responses.push(resp);
    round.responses.push(resp); // keep in round log (phase marks it as practice)
    if (!resp.correct) {
      // a "twin": bring the next question on the same benchmark forward
      const rest = p.items.slice(p.idx + 1);
      const j = rest.findIndex(id => (getItem(kd, id) || {}).standard === item.standard);
      if (j > 0) { const [t] = rest.splice(j, 1); rest.unshift(t); p.items = p.items.slice(0, p.idx + 1).concat(rest); }
    }
    resp.streak = practiceStreak(p);
    resp.mastered = resp.streak >= masteryTarget(round, p.skill);
    K.save();
    return resp;
  }

  function finishPractice(sess, kd) {
    const round = sess.rounds[sess.roundIdx];
    const p = round.practice;
    const c = p.responses.filter(r => r.correct).length, n = p.responses.length;
    const review = isReview(round, p.skill);
    const passed = n > 0 && (practiceStreak(p) >= masteryTarget(round, p.skill) || (n >= 3 && c / n >= 0.8));
    round.teachResults[p.skill] = passed ? "passed" : "needs";
    if (passed) addStars(sess, kd, review ? 3 : 5);
    // spaced review schedule
    kd.reviews = kd.reviews || {};
    const key = sess.subject + "|" + p.skill;
    const prev = kd.reviews[key];
    let stage = passed ? (review && prev ? prev.stage + 1 : 0) : 0;
    if (passed && stage >= REVIEW_DAYS.length) delete kd.reviews[key];
    else kd.reviews[key] = { subject: sess.subject, skill: p.skill, stage, due: Date.now() + REVIEW_DAYS[stage] * 864e5, at: Date.now() };
    p.review = review; p.nextReviewDays = kd.reviews[key] ? REVIEW_DAYS[stage] : null;
    round.teachStep = "result";
    K.save();
    return { passed, c, n };
  }

  function nextSkill(sess) {
    const round = sess.rounds[sess.roundIdx];
    round.teachIdx++;
    round.practice = null;
    round.found = null; round.pack = null; round.exIdx = 0; round.gIdx = 0;
    round.teachStep = "start";
    if (round.teachIdx >= round.missedSkills.length) round.phase = "next";
    K.save();
  }

  /* ---------- climbing ---------- */
  function nextGradeOffer(sess) {
    const round = sess.rounds[sess.roundIdx];
    if (round.kind === "train" || round.kind === "explore" || round.kind === "mastery" || round.fix) return null;
    let g = round.grade + 1;
    while (sess.subject === "cs" && g <= sess.maxGrade && !gradeAvailable("cs", g)) g++;   // CS banks are in bands (3, 5, 7)
    if (g > sess.maxGrade) return null;
    if (!gradeAvailable(sess.subject, g)) return null;
    const stretchDone = sess.rounds.filter(r => r.kind === "climb").length;
    // Always offer the first two stretch grades; after that keep climbing only while scoring well.
    const testScore = score({ responses: round.responses.filter(x => x.phase === "test") });
    if (stretchDone < 2 || testScore.pct >= S().keepClimbingAt) return g;
    return null;
  }

  function climb(sess) {
    const g = nextGradeOffer(sess);
    sess.rounds.push(newRound(g, "climb"));
    sess.roundIdx = sess.rounds.length - 1;
    K.save();
  }

  function finish(sess) {
    sess.status = "done";
    sess.finishedAt = Date.now();
    K.save();
  }

  return {
    partOver, partInfo, startNextPart, mistakeQueue, fixedToday, newFixSession, coverage, coveredToday, newCoverSession, newMockSession, mockScore,
    getItem, getPassage, newSession, newMasterySession, kidLevel, strandLevels, STRAND_NAMES, dueReviews,
    upcomingItems, startFoundation, answerStep, finishFoundation, teachPack, relearn, practiceStreak, masteryTarget, isReview, lowerSkillOf, newTrainSession, trainingSkills, isFocusSkill, isFocusStd, activeSession, nextQuestion, answerQuiz, score,
    startPractice, answerPractice, finishPractice, nextSkill, nextGradeOffer, climb, finish, gradeAvailable,
  };
})();

/* ---------- skill mastery (used by parent view + kid home) ---------- */
K.skillStats = function (kd, subject) {
  const stats = {};
  const sessions = kd.sessions.filter(s => s.subject === subject).sort((a, b) => a.startedAt - b.startedAt);
  for (const sess of sessions) {
    for (const round of sess.rounds) {
      for (const r of round.responses) {
        const st = stats[r.skill] = stats[r.skill] || { skill: r.skill, grade: r.grade, n: 0, c: 0, testN: 0, testC: 0, pracN: 0, pracC: 0, last: 0, teach: null, missedEver: false };
        st.n++; if (r.correct) st.c++;
        if (r.phase === "test") { st.testN++; if (r.correct) st.testC++; else st.missedEver = true; }
        else { st.pracN++; if (r.correct) st.pracC++; }
        st.last = Math.max(st.last, r.at);
        st.lastTestCorrect = r.phase === "test" ? r.correct : st.lastTestCorrect;
      }
      Object.entries(round.teachResults || {}).forEach(([sk, res]) => { if (stats[sk]) stats[sk].teach = res; });
    }
  }
  Object.values(stats).forEach(st => {
    const acc = st.n ? st.c / st.n : 0;
    if (st.teach === "needs" || (st.n >= 2 && acc < 0.6 && st.teach !== "passed")) st.status = "needs";
    else if (st.missedEver && st.teach === "passed") st.status = "improved";
    else if (acc >= 0.8 || (st.n === 1 && st.c === 1)) st.status = "strong";
    else st.status = "learning";
    st.acc = acc;
  });
  return stats;
};

K.STATUS = {
  strong: { label: "Strong", cls: "ok", icon: "✅" },
  improved: { label: "Learned (was missed)", cls: "info", icon: "📈" },
  learning: { label: "Still learning", cls: "warn", icon: "🟡" },
  needs: { label: "Needs improvement", cls: "bad", icon: "🔴" },
};
