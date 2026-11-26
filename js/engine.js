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
  function addStars(sess, kd, n) { if (!n) return; kd.stars += n; sess.stars = (sess.stars || 0) + n; }

  function kidCfg(kidId) { return S().kids.find(k => k.id === kidId); }

  function getItem(kd, id) { return B().item(id) || kd.aiItems[id] || null; }
  function getPassage(kd, id) { return B().passage(id) || kd.aiPassages[id] || null; }

  /* Can we run a round at this grade? (bank, or AI enabled) */
  function gradeAvailable(subject, grade) {
    return B().has(subject, grade) || K.ai.ready();
  }

  /* The kid's current level: highest grade passed (test ≥ 80%, 8+ questions), never below the
     check-up grade set by the parent; drops back one grade after a check-up below 60%. */
  function kidLevel(kd, kidId, subject) {
    const cfg = kidCfg(kidId).subjects[subject];
    let level = cfg.start;
    const sessions = kd.sessions.filter(s => s.subject === subject && !s.training).sort((a, b) => a.startedAt - b.startedAt);
    for (const s of sessions) for (const r of s.rounds) {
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
    sess.rounds.push(newRound(base, "check"));
    kd.sessions.push(sess);
    return sess;
  }

  function newRound(grade, kind) {
    return {
      grade, kind, length: kind === "check" ? S().testLength : S().climbLength, phase: "quiz",
      responses: [], current: null, target: 2, order: null, ptr: 0, queue: [], unitResults: [],
      missedSkills: [], teachIdx: 0, teachStep: "lesson", practice: null, teachResults: {},
    };
  }

  /* Training-only session: lessons + practice on chosen skills, no test. */
  function newTrainSession(kd, kidId, subject, skills) {
    const grade = +((skills[0].match(/\.(\d+)\./) || [])[1]) || kidCfg(kidId).subjects[subject].start;
    const r = newRound(grade, "train");
    r.length = 0; r.phase = "teach"; r.missedSkills = skills.slice();
    const sess = {
      id: K.uid(), subject, startedAt: Date.now(), updatedAt: Date.now(), finishedAt: null, status: "active",
      baseGrade: grade, maxGrade: grade, roundIdx: 0, usedItems: [], rounds: [r], kidId, training: true,
      focus: ((kidCfg(kidId).focus || {})[subject] || []).slice(),
    };
    kd.sessions.push(sess);
    return sess;
  }

  /* Skills to train: needs-improvement first, then still-learning, then untested FAST focus skills. */
  function trainingSkills(kd, kidId, subject, max = 4) {
    const stats = Object.values(K.skillStats(kd, subject));
    const pick = [];
    stats.filter(s => s.status === "needs").sort((a, b) => a.acc - b.acc).forEach(s => pick.push(s.skill));
    stats.filter(s => s.status === "learning").sort((a, b) => a.acc - b.acc).forEach(s => pick.push(s.skill));
    const focus = (kidCfg(kidId).focus || {})[subject] || [];
    const start = kidCfg(kidId).subjects[subject].start;
    B().skillsFor(subject, start).forEach(sk => {
      if (!stats.find(s => s.skill === sk.id) && focus.some(f => f === sk.id || f.startsWith(sk.id + "."))) pick.push(sk.id);
    });
    return [...new Set(pick)].filter(id => B().lesson(subject, id) || K.ai.ready()).slice(0, max);
  }

  function activeSession(kd, subject) {
    return kd.sessions.find(s => s.subject === subject && s.status === "active") || null;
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

  /* Returns next item id for the quiz, or null when the round is complete. May call AI (async). */
  async function nextQuestion(sess, kd) {
    const round = sess.rounds[sess.roundIdx];
    if (round.current) return round.current;
    if (round.responses.length >= round.length) return null;
    let id = null;
    if (B().has(sess.subject, round.grade)) {
      id = sess.subject === "math" ? nextMath(sess, round, kd) : nextEla(sess, round, kd);
    } else {
      // AI-generated round for grades beyond the bank
      if (!round.aiPlan && !K.ai.ready()) { round.length = round.responses.length; return null; }
      if (!round.aiPlan) {
        const n = round.length;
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

  function record(sess, kd, item, given, phase) {
    const correct = K.isCorrect(item, given);
    const resp = {
      itemId: item.id, skill: item.skill, standard: item.standard, grade: item.grade, difficulty: item.difficulty,
      phase, given, correct, at: Date.now(),
    };
    kd.seen[item.id] = Date.now();
    addStars(sess, kd, correct ? (phase === "practice" ? 2 : 1) : 0);
    sess.updatedAt = Date.now();
    return resp;
  }

  function answerQuiz(sess, kd, given) {
    const round = sess.rounds[sess.roundIdx];
    const item = getItem(kd, round.current);
    const resp = record(sess, kd, item, given, "test");
    round.responses.push(resp);
    round.current = null;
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
    round.phase = "results";
    const missed = [];
    round.responses.forEach(r => { if (!r.correct && !missed.includes(r.skill)) missed.push(r.skill); });
    round.missedSkills = missed;
    addStars(sess, kd, 3);
  }

  function score(round) {
    const n = round.responses.length;
    const c = round.responses.filter(r => r.correct).length;
    return { n, c, pct: n ? c / n : 0 };
  }

  /* ---------- teaching ---------- */
  async function startPractice(sess, kd) {
    const round = sess.rounds[sess.roundIdx];
    const skill = round.missedSkills[round.teachIdx];
    const missedHere = round.responses.filter(r => r.skill === skill && !r.correct);
    const minD = missedHere.length ? Math.min(...missedHere.map(r => r.difficulty || 2)) : 3;
    const base = Math.max(1, minD - 1);
    const used = new Set(sess.usedItems);
    const targets = [base, base + 1, Math.min(3, base + 1), 2, 3].map(t => Math.min(3, t));
    const want = S().practiceCount;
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
        const ids = await K.ai.generatePractice(kd, sess.subject, round.grade, skill, want - picked.length, missedHere.map(r => getItem(kd, r.itemId)));
        ids.forEach(id => { picked.push(id); used.add(id); });
      } catch (e) { console.warn("AI practice failed", e); K.lastAiError = e.message; }
    }
    // pass 3: same benchmark from the grade below (an easier step back), never seen
    const g = +((skill.match(/\.(\d+)\./) || [])[1]) || round.grade;
    const lower = skill.replace(new RegExp(`^(MA|ELA)\\.${g}\\.`), `$1.${g - 1}.`);
    const lowerCands = lower !== skill ? B().itemsForSkill(sess.subject, lower) : [];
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

  function answerPractice(sess, kd, given) {
    const round = sess.rounds[sess.roundIdx];
    const p = round.practice;
    const item = getItem(kd, p.items[p.idx]);
    const resp = record(sess, kd, item, given, "practice");
    p.responses.push(resp);
    round.responses.push(resp); // keep in round log (phase marks it as practice)
    K.save();
    return resp;
  }

  function finishPractice(sess, kd) {
    const round = sess.rounds[sess.roundIdx];
    const p = round.practice;
    const c = p.responses.filter(r => r.correct).length;
    const need = Math.ceil(p.items.length * 2 / 3);
    const passed = p.items.length > 0 && c >= need;
    round.teachResults[p.skill] = passed ? "passed" : "needs";
    if (passed) addStars(sess, kd, 5);
    round.teachStep = "result";
    K.save();
    return { passed, c, n: p.items.length };
  }

  function nextSkill(sess) {
    const round = sess.rounds[sess.roundIdx];
    round.teachIdx++;
    round.practice = null;
    round.teachStep = "lesson";
    if (round.teachIdx >= round.missedSkills.length) round.phase = "next";
    K.save();
  }

  /* ---------- climbing ---------- */
  function nextGradeOffer(sess) {
    const round = sess.rounds[sess.roundIdx];
    if (round.kind === "train") return null;
    const g = round.grade + 1;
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
    getItem, getPassage, newSession, kidLevel, newTrainSession, trainingSkills, isFocusSkill, isFocusStd, activeSession, nextQuestion, answerQuiz, score,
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
