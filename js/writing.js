/* ✍️ Writing module (ELA): read a short original text, then write short answers to 2 prompts
   (3–5 sentences at grade 3, 4–6 at grades 4–5, 5–7 at grade 6+).
   Answers are scored 1-4 on ideas/evidence, organization, character insight, grammar and word choice —
   by Claude when AI is on, otherwise by a built-in checklist. One revision per answer is allowed.

   Session shape: { id, subject: "write" (older sessions: "ela"), writing: true, kidId, status, startedAt, updatedAt, finishedAt, stars,
     rounds: [{ kind: "write", grade, phase: "write", responses: [], teachResults: {},
       w: { textId, step: "read"|"answer"|"feedback"|"done", idx, answers: [{ text, sentences, at, sec, score, first }] } }] } */
K.writing = (function () {
  const BANK = () => window.KIDS_WRITING || [];
  const TRAITS = [["ideas", "Ideas & evidence"], ["organization", "Organization"], ["character", "Character insight"], ["grammar", "Grammar & spelling"], ["vocabulary", "Word choice"]];

  const all = kd => BANK().concat(Object.values(kd.aiWriting || {}));
  const getText = (kd, id) => BANK().find(t => t.id === id) || (kd.aiWriting || {})[id] || null;
  const available = kd => all(kd).length > 0 || K.ai.ready();
  const usedAt = kd => {
    const m = {};
    kd.sessions.filter(s => s.writing).forEach(s => { const id = s.rounds[0].w.textId; m[id] = Math.max(m[id] || 0, s.startedAt); });
    return m;
  };

  /* Nearest unused text at the kid's level (prefers at-or-just-below); AI writes a new one when none fits. */
  async function pickText(kd, grade) {
    const used = usedAt(kd);
    const dist = t => Math.abs(t.grade - grade) + (t.grade > grade ? 0.75 : 0);   // never jump up a grade when an exact match exists
    const fresh = all(kd).filter(t => !used[t.id]).sort((a, b) => dist(a) - dist(b));
    if (fresh[0] && dist(fresh[0]) <= 1) return fresh[0];
    if (K.ai.ready()) {
      try { return await K.ai.generateWriting(kd, grade, all(kd).map(t => t.title)); }
      catch (e) { console.warn("writing generation failed", e); K.lastAiError = e.message; }
    }
    if (fresh[0]) return fresh[0];
    return all(kd).sort((a, b) => (used[a.id] || 0) - (used[b.id] || 0) || dist(a) - dist(b))[0] || null;
  }

  function newSession(kd, kidId, text, grade) {
    const sess = {
      id: K.uid(), subject: "write", writing: true, kidId, startedAt: Date.now(), updatedAt: Date.now(), finishedAt: null,
      status: "active", baseGrade: grade, maxGrade: grade, roundIdx: 0, usedItems: [], stars: 0, focus: [],
      rounds: [{ kind: "write", grade, phase: "write", responses: [], missedSkills: [], teachResults: {},
        w: { textId: text.id, step: "read", idx: 0, answers: [] } }],
    };
    kd.sessions.push(sess);
    K.save();
    return sess;
  }

  function sentences(txt) {
    return String(txt || "").replace(/\b(Mr|Mrs|Ms|Dr|St|vs|etc|e\.g|i\.e)\./gi, "$1").split(/(?<=[.!?])["'”’)]*\s+/)
      .map(x => x.trim()).filter(x => /[a-z0-9]/i.test(x)).length;
  }

  /* Built-in checklist scoring (no AI): mechanics are checked directly; ideas from key words of the prompt. */
  /* How many sentences an answer should have, by writing grade. */
  function range(grade) { return grade <= 3 ? [3, 5] : grade <= 5 ? [4, 6] : [5, 7]; }

  function offlineScore(text, prompt, answer, grade = 5) {
    const [lo, hi] = range(grade);
    const ans = String(answer || "").trim();
    const sents = ans.split(/(?<=[.!?])\s+/).map(x => x.trim()).filter(Boolean);
    const n = sentences(ans);
    const fixes = [];
    sents.forEach(x => { if (/^[a-z]/.test(x)) fixes.push({ wrong: x.slice(0, 30), right: x[0].toUpperCase() + x.slice(1, 30), rule: "Start every sentence with a capital letter." }); });
    if (/(^|\s)i(\s|'|’|$)/.test(ans)) fixes.push({ wrong: "i", right: "I", rule: "The word I is always a capital letter." });
    if (ans && !/[.!?]["'”’)]*$/.test(ans)) fixes.push({ wrong: ans.slice(-20), right: ans.slice(-20) + ".", rule: "End every sentence with a period, question mark, or exclamation point." });
    const words = ans.toLowerCase().match(/[a-z']+/g) || [];
    const kw = (prompt.keywords || []).map(k => k.toLowerCase());
    const hits = kw.filter(k => words.some(w => w.startsWith(k.slice(0, Math.max(4, k.length - 2))))).length;
    const textWords = new Set((String(text.html).replace(/<[^>]+>/g, " ").toLowerCase().match(/[a-z']{5,}/g) || []));
    const fromText = new Set(words.filter(w => w.length >= 5 && textWords.has(w))).size;
    const varied = words.length ? new Set(words).size / words.length : 0;
    const clamp = v => Math.max(1, Math.min(4, Math.round(v)));
    const ideas = !ans ? 1 : clamp(1 + Math.min(2, hits * 0.8) + (fromText >= 3 ? 1 : 0));
    const organization = clamp(n >= lo && n <= hi ? 3 + (/\b(first|then|next|because|so|finally|in the end|also|however|for example)\b/i.test(ans) ? 1 : 0) : n >= 3 ? 2 : 1);
    const grammar = clamp(4 - Math.min(3, fixes.length));
    const vocabulary = clamp(1 + (varied > 0.6 ? 1 : 0) + (words.some(w => w.length >= 8) ? 1 : 0) + (fromText >= 4 ? 1 : 0));
    const character = prompt.type === "character" ? ideas : 0;
    return {
      onTopic: hits > 0 || fromText >= 2, ideas, organization, character, grammar, vocabulary, fixes: fixes.slice(0, 5), offline: true,
      praise: n >= lo ? "You wrote a full answer with " + n + " sentences." : "You got started — good!",
      improve: hits < 2 ? "Use more details from the text. Check the “A strong answer includes” list." : n < lo ? "Add more sentences that explain your details." : "Check each sentence for capitals and end marks.",
    };
  }
  function overall(sc) {
    const vals = TRAITS.map(([k]) => sc[k]).filter(v => v > 0);
    return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
  }

  async function score(kd, sess, answer, previous) {
    const r = sess.rounds[0], text = getText(kd, r.w.textId), prompt = text.prompts[r.w.idx];
    if (K.ai.ready()) {
      try { return Object.assign(await K.ai.gradeWriting({ grade: r.grade, text, prompt, answer, previous }), { ai: true }); }
      catch (e) { console.warn("AI grading failed", e); K.lastAiError = e.message; }
    }
    return offlineScore(text, prompt, answer, r.grade);
  }

  /* Save one answer (first try or revision). Stars: 5 per answer, +2 if a revision raises the score. */
  function saveAnswer(kd, sess, answer, sc, { revision, sec, timedOut } = {}) {
    const r = sess.rounds[0];
    const a = r.w.answers[r.w.idx] = r.w.answers[r.w.idx] || {};
    if (revision) { a.first = { text: a.text, score: a.score }; }
    Object.assign(a, { text: answer, sentences: sentences(answer), at: Date.now(), sec: (a.sec || 0) + (sec || 0), score: sc, timedOut: !!timedOut, revised: !!revision });
    let stars = revision ? (overall(sc) > overall(a.first.score || {}) ? 2 : 0) : (String(answer).trim() ? 5 : 0);
    if (stars) { kd.stars += stars; sess.stars = (sess.stars || 0) + stars; }
    r.w.step = "feedback";
    sess.updatedAt = Date.now();
    K.save();
    return stars;
  }

  function nextPrompt(kd, sess) {
    const r = sess.rounds[0], text = getText(kd, r.w.textId);
    r.w.coach = null; r.w.coachDone = false;
    r.w.idx++;
    if (r.w.only || r.w.idx >= text.prompts.length) { r.w.step = "done"; sess.status = "done"; sess.finishedAt = Date.now(); }
    else r.w.step = "answer";
    sess.updatedAt = Date.now();
    K.save();
  }

  /* Every scored answer, oldest first: for the parent's trait trends. */
  function history(kd) {
    const out = [];
    kd.sessions.filter(s => s.writing).sort((a, b) => a.startedAt - b.startedAt).forEach(s => {
      const r = s.rounds[0], t = getText(kd, r.w.textId);
      (r.w.answers || []).forEach((a, i) => { if (a && a.score) out.push({ sess: s, idx: (r.w.only ? r.w.idx : i), text: t, prompt: t && t.prompts[r.w.only ? r.w.idx : i], a }); });
    });
    return out;
  }

  /* Writing has its own level (kids often read above the level they write at): it starts at the school grade,
     goes up a grade after 3 strong answers in a row (average 3+ of 4), down after 2 weak ones (average below 2). */
  function level(kd, kid) {
    let g = Math.max(3, Math.min(9, +kid.grade || 3)), streakHi = 0, streakLo = 0;
    for (const h of history(kd)) {
      if (h.a.revised) continue;                       // a revision isn't a fresh attempt
      const o = overall(h.a.score);
      if (o >= 3) { streakHi++; streakLo = 0; } else if (o < 2) { streakLo++; streakHi = 0; } else { streakHi = 0; streakLo = 0; }
      if (streakHi >= 3) { g = Math.min(9, g + 1); streakHi = 0; }
      if (streakLo >= 2) { g = Math.max(3, g - 1); streakLo = 0; }
    }
    return g;
  }

  /* Review: the weakest answer of the last 30 days that scored below "on grade level" and hasn't been rewritten. */
  function reviewCandidate(kd) {
    const since = Date.now() - 30 * 864e5;
    const redone = new Set(kd.sessions.filter(s => s.writing && s.rounds[0].w.review).map(s => s.rounds[0].w.review.key));
    return history(kd).filter(h => h.a.at >= since && h.text && h.prompt && overall(h.a.score) < 3 && !redone.has(h.sess.id + ":" + h.idx))
      .sort((a, b) => overall(a.a.score) - overall(b.a.score))[0] || null;
  }
  function reviewedToday(kd) {
    const d0 = new Date(); d0.setHours(0, 0, 0, 0);
    return kd.sessions.some(s => s.writing && s.rounds[0].w.review && s.startedAt >= d0.getTime());
  }
  function newReviewSession(kd, kidId, h) {
    const sess = newSession(kd, kidId, h.text, h.sess.rounds[0].grade);
    Object.assign(sess.rounds[0].w, { idx: h.idx, only: true, step: "answer",
      review: { key: h.sess.id + ":" + h.idx, text: h.a.text, score: h.a.score } });
    sess.module = "fix";
    K.save();
    return sess;
  }

  return { range, level, reviewCandidate, reviewedToday, newReviewSession, TRAITS, available, getText, pickText, newSession, sentences, score, saveAnswer, nextPrompt, overall, history, offlineScore };
})();
