/* Optional AI fill-in (Claude). Used only when the parent enables it and enters an API key.
   - extra practice questions when the bank runs out for a skill
   - whole rounds for grades beyond the bank (e.g. grade 8)
   - "explain it another way" in lessons
   On the Learning Quest server (sync mode "api") every call goes through the server, which holds the key —
   devices never see it. The legacy GitHub Pages copy calls Anthropic from the browser with a key in Settings. */
K.ai = (function () {
  // Official Anthropic TypeScript/JS SDK, loaded as an ES module on first use.
  const SDK_URL = "https://esm.sh/@anthropic-ai/sdk";
  // Models that accept server-side refusal fallbacks ("default" routing).
  const FALLBACK_MODELS = ["claude-opus-5-5", "claude-opus-5", "claude-fable-5-2", "claude-fable-5-1", "claude-sonnet-5-5"];
  let sdkPromise = null;

  const cfg = () => K.state.settings.ai;
  const viaServer = () => K.sync && K.sync.mode() === "api";
  const ready = () => !!(cfg().enabled && (viaServer() ? K.sync.enabled() : cfg().apiKey));

  async function client() {
    if (!sdkPromise) sdkPromise = import(SDK_URL);
    const { default: Anthropic } = await sdkPromise;
    return new Anthropic({ apiKey: cfg().apiKey, dangerouslyAllowBrowser: true, maxRetries: 2 });
  }

  /* quick: true uses the cheaper "quick model" (tutor chat, explanations); everything else uses the main model. */
  async function call(opts) {
    try { return await callModel(opts); }
    catch (e) { K.report("ai", e.message || String(e), { quick: !!opts.quick, schema: !!opts.schema }); throw e; }
  }
  async function callModel({ system, prompt, messages, schema, maxTokens = 16000, effort = "medium", quick = false }) {
    const model = (quick && cfg().quickModel) || cfg().model || "claude-sonnet-5-5";
    if (viaServer()) {
      let r;
      try {
        r = await K.sync.api("ai/messages", { method: "POST", body: { model, system, messages: messages || [{ role: "user", content: prompt }], schema, maxTokens, effort, purpose: quick ? "quick" : "main" } });
      } catch (e) { throw new Error(e.message || "Could not reach the AI."); }
      if (r.stop_reason === "refusal") throw new Error("The AI declined this request.");
      if (r.stop_reason === "max_tokens") throw new Error("The AI response was cut off.");
      return schema ? JSON.parse(r.text) : r.text;
    }
    const c = await client();
    const params = {
      model, max_tokens: maxTokens, system,
      messages: messages || [{ role: "user", content: prompt }],
      output_config: Object.assign({ effort }, schema ? { format: { type: "json_schema", schema } } : {}),
    };
    if (FALLBACK_MODELS.includes(model)) {
      params.betas = ["server-side-fallback-2026-07-01"];
      params.fallbacks = "default";
    }
    let resp;
    try {
      resp = await c.beta.messages.create(params);
    } catch (e) {
      const st = e && e.status;
      if (st === 401) throw new Error("The AI key was rejected. Ask a parent to check Settings.");
      if (st === 429 || st === 529) throw new Error("The AI is busy right now. Try again in a minute.");
      if (st === 400) throw new Error("AI request error: " + (e.message || "bad request"));
      throw new Error("Could not reach the AI: " + (e && e.message || e));
    }
    if (resp.stop_reason === "refusal") throw new Error("The AI declined this request.");
    if (resp.stop_reason === "max_tokens") throw new Error("The AI response was cut off.");
    const text = resp.content.filter(b => b.type === "text").map(b => b.text).join("");
    return schema ? JSON.parse(text) : text;
  }

  /* ---------- schemas (strict JSON schema; answer is always a string, converted below) ---------- */
  const ITEM = {
    type: "object", additionalProperties: false,
    required: ["skill", "standard", "difficulty", "type", "stem", "choices", "answer", "why", "explain", "hint"],
    properties: {
      skill: { type: "string" }, standard: { type: "string" },
      difficulty: { type: "integer", enum: [1, 2, 3] },
      type: { type: "string", enum: ["mc", "multi", "numeric"] },
      stem: { type: "string" },
      choices: { type: "array", items: { type: "string" } },
      answer: { type: "string", description: "mc: 0-based index like \"2\"; multi: comma list like \"0,3\"; numeric: the number like \"4.25\" or \"3/4\"" },
      why: { type: "array", items: { type: "string" }, description: "one per choice; empty string for correct choices; [] for numeric" },
      explain: { type: "string" }, hint: { type: "string" },
    },
  };
  const ITEMS = { type: "object", additionalProperties: false, required: ["items"], properties: { items: { type: "array", items: ITEM } } };
  const PASSAGE_ITEMS = {
    type: "object", additionalProperties: false, required: ["passage", "items"],
    properties: {
      passage: {
        type: "object", additionalProperties: false, required: ["title", "genre", "html"],
        properties: { title: { type: "string" }, genre: { type: "string", enum: ["literary", "informational", "poem", "none"] }, html: { type: "string" } },
      },
      items: { type: "array", items: Object.assign({}, ITEM, { required: ITEM.required.concat(["usesPassage"]), properties: Object.assign({ usesPassage: { type: "boolean" } }, ITEM.properties) }) },
    },
  };
  const LESSON = {
    type: "object", additionalProperties: false, required: ["title", "bigIdea", "html", "example", "tips"],
    properties: {
      title: { type: "string" }, bigIdea: { type: "string" }, html: { type: "string" },
      example: { type: "object", additionalProperties: false, required: ["problem", "steps", "answer"], properties: { problem: { type: "string" }, steps: { type: "array", items: { type: "string" } }, answer: { type: "string" } } },
      tips: { type: "array", items: { type: "string" } },
    },
  };

  const FORMAT_RULES = `Formatting rules for all text fields (HTML allowed: <p>, <b>, <i>, <ol>, <ul>, <li>, <br>, <sup>, <table class="data">):
- Write fractions as {{3/4}} and mixed numbers as {{2 3/4}}. Use ×, ÷, − symbols.
- mc: exactly 4 choices, answer = index as a string ("0".."3"). Distractors must be real misconceptions; why[i] explains each wrong choice in kid language ("" for the correct one).
- multi: 4-6 choices, stem says "Select TWO answers." or "Select ALL that apply.", answer like "0,3".
- numeric: choices [], why [], answer is the exact number (integer, decimal, a/b, or "a b/c"), stem ends with what to enter. No units in the answer.
- Solve every question yourself before finalizing. Exactly one defensible correct answer. Double-check arithmetic.
- explain: a clear worked solution for a child. hint: a nudge, not the answer.`;

  const SYSTEM = `You write practice questions and lessons for a Florida student preparing for the FAST test, aligned to Florida B.E.S.T. standards. Questions are original, accurate, age-appropriate for a 8-11 year old (even when the content is above grade), warm in tone, and FAST-style (not contest math). Return only the requested JSON.`;

  function convert(raw, subject, grade, passageId) {
    const std = raw.standard || raw.skill;
    let skill = raw.skill;
    if (!window.KIDS_BANK.skill(subject, skill)) skill = subject === "math" ? String(std).split(".").slice(0, 4).join(".") : std;
    const it = {
      id: "ai-" + K.uid(), ai: true, subject, grade,
      skill, standard: std,
      difficulty: Math.max(1, Math.min(3, raw.difficulty | 0 || 2)),
      type: raw.type, stem: raw.stem, explain: raw.explain, hint: raw.hint,
    };
    if (passageId && raw.usesPassage !== false) it.passage = passageId;
    if (Array.isArray(raw.steps) && raw.steps.length) it.steps = raw.steps;
    if (raw.type === "mc") {
      const a = parseInt(raw.answer, 10);
      if (!Array.isArray(raw.choices) || raw.choices.length !== 4 || !(a >= 0 && a < 4)) return null;
      it.choices = raw.choices; it.answer = a;
      it.why = raw.choices.map((_, i) => i === a ? null : (raw.why && raw.why[i]) || "That one doesn't fit — compare it with the question again.");
    } else if (raw.type === "multi") {
      const a = String(raw.answer).split(/[,\s]+/).filter(Boolean).map(x => parseInt(x, 10)).sort((x, y) => x - y);
      if (!Array.isArray(raw.choices) || raw.choices.length < 4 || a.length < 2 || a.some(x => !(x >= 0 && x < raw.choices.length))) return null;
      it.choices = raw.choices; it.answer = a;
      it.why = raw.choices.map((_, i) => a.includes(i) ? null : (raw.why && raw.why[i]) || "That one doesn't fit.");
    } else if (raw.type === "numeric") {
      if (K.parseNum(raw.answer) == null) return null;
      it.answer = String(raw.answer).trim();
    } else return null;
    return it;
  }

  function benchList(subject, grade, filter) {
    return window.KIDS_BANK.benchmarksFor(subject, grade).filter(filter || (() => true))
      .map(c => `${c} — ${window.KIDS_BANK.benchmark(subject, c) || ""}`).join("\n");
  }
  function skillList(subject, grade) {
    const sk = window.KIDS_BANK.skillsFor(subject, grade);
    if (sk.length) return sk.map(s => `${s.id} — ${s.name}: ${s.desc}`).join("\n");
    const bl = benchList(subject, grade);
    if (bl) return bl;
    if (subject === "math" && grade === 8) {
      return ["MA.8.NSO.1 — Real numbers, exponents, scientific notation", "MA.8.AR.1 — Expressions & polynomials", "MA.8.AR.2 — Linear equations & inequalities", "MA.8.AR.3 — Linear relationships & slope", "MA.8.AR.4 — Systems of equations", "MA.8.F.1 — Functions", "MA.8.GR.1 — Pythagorean theorem & angle relationships", "MA.8.GR.2 — Transformations", "MA.8.DP.1 — Bivariate data", "MA.8.DP.2 — Probability"].join("\n");
    }
    if (subject === "ela") {
      return [`ELA.${grade}.R.1.1 — Literary elements`, `ELA.${grade}.R.1.2 — Theme`, `ELA.${grade}.R.1.3 — Perspective/point of view`, `ELA.${grade}.R.2.1 — Text structure`, `ELA.${grade}.R.2.2 — Central idea`, `ELA.${grade}.R.2.3 — Author's purpose & perspective`, `ELA.${grade}.R.2.4 — Arguments & claims`, `ELA.${grade}.R.3.1 — Figurative language`, `ELA.${grade}.R.3.2 — Summarize/paraphrase`, `ELA.${grade}.V.1.2 — Morphology`, `ELA.${grade}.V.1.3 — Context clues`].join("\n");
    }
    return `Florida B.E.S.T. Grade ${grade} math benchmarks (use real MA.${grade}.* cluster codes)`;
  }

  const strip = h => String(h || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const getPassage = (kd, id) => (window.KIDS_BANK.passage(id) || (kd.aiPassages || {})[id]);

  function store(kd, items) { items.forEach(it => { kd.aiItems[it.id] = it; }); K.save(); share(kd, items); return items.map(i => i.id); }

  /* ---------- the shared question catalog (server mode) ----------
     Every AI-written question is saved to the server's catalog, so both kids can use it; before writing new
     questions, the app takes unseen ones from the catalog first (saves AI cost and time). */
  const catalogOn = () => K.sync && K.sync.mode() === "api" && K.sync.enabled();
  function share(kd, items) {
    if (!catalogOn() || !items.length) return;
    const pids = [...new Set(items.map(i => i.passage).filter(Boolean))];
    const passages = pids.map(id => kd.aiPassages[id] && Object.assign({ subject: "ela" }, kd.aiPassages[id])).filter(Boolean);
    K.sync.api("questions", { method: "POST", body: { questions: items, passages } }).catch(e => K.report("ai", "Couldn't save AI questions to the catalog: " + e.message));
  }
  async function fromCatalog(kd, query, want, keep) {
    if (!catalogOn() || want <= 0) return [];
    try {
      const mine = new Set(Object.keys(kd.aiItems));
      const exclude = Object.keys(kd.seen || {}).filter(id => id.startsWith("ai-")).concat([...mine]).slice(-300);
      const qs = new URLSearchParams(Object.assign({ source: "ai", limit: String(Math.min(60, want * 3)) }, query));
      if (exclude.length) qs.set("exclude", exclude.join(","));
      const j = await K.sync.api("questions?" + qs.toString());
      (j.passages || []).forEach(p => { if (p && p.id && !kd.aiPassages[p.id]) kd.aiPassages[p.id] = p; });
      const got = (j.questions || []).filter(q => q && q.id && !mine.has(q.id) && (!keep || keep(q))).slice(0, want);
      got.forEach(q => { kd.aiItems[q.id] = q; });
      if (got.length) K.save();
      return got.map(q => q.id);
    } catch (e) { K.report("ai", "Question catalog unavailable: " + e.message); return []; }
  }

  function storePassage(kd, grade, p) {
    if (!p || p.genre === "none" || !p.html || p.html.length < 80) return null;
    const id = "ai-p-" + K.uid();
    kd.aiPassages[id] = { id, grade, ai: true, title: p.title, genre: p.genre, html: p.html, author: "AI-generated" };
    return id;
  }

  /* Whole round for a grade beyond the bank. Returns item ids. */
  async function generateRound(kd, subject, grade, n) {
    if (subject !== "ela") {
      const out = await call({
        system: SYSTEM, schema: ITEMS,
        prompt: `Create ${n} Grade ${grade} ${subject === "cs" ? "computer science (use short Python or plain-word programs in <pre> blocks where helpful)" : subject === "comp" ? "math competition (original problems in the style of CML, MOEMS and Math Kangaroo; mostly short numeric answers)" : "math"} questions spread across these skills (use the code before "—" as the skill field):\n${skillList(subject, grade)}\n\nMix difficulty (about 3 at level 1, 4 at level 2, 3 at level 3) and types (mostly mc, some numeric, 1 multi).\n\n${FORMAT_RULES}`,
      });
      return store(kd, out.items.map(r => convert(r, subject, grade)).filter(Boolean));
    }
    const out = await call({
      system: SYSTEM, schema: PASSAGE_ITEMS,
      prompt: `Write one ORIGINAL Grade ${grade} reading passage (450-700 words, literary or informational, numbered paragraphs like <p><b>1</b> ...</p>) and ${n} FAST-style questions. Most questions use the passage (usesPassage true); 2 may be standalone vocabulary/conventions questions (usesPassage false). Skills (use the code before "—" as the skill field):\n${skillList(subject, grade)}\n\n${FORMAT_RULES}`,
    });
    const pid = storePassage(kd, grade, out.passage);
    return store(kd, out.items.map(r => convert(r, subject, grade, pid)).filter(Boolean));
  }

  /* Extra practice questions for one skill. Returns item ids. */
  /* Keep about 2 hours of unseen catalog questions on this device for each subject (the kid's level and one grade up),
     so new questions written overnight are ready offline and the app rarely has to write questions mid-test. */
  async function prefetchCatalog(kidId) {
    if (!catalogOn()) return 0;
    const kd = K.kidData(K.state, kidId);
    const seen = new Set(Object.keys(kd.seen || {}));
    let added = 0;
    // writing tasks near the kid's reading level, and every catalog Python challenge (cached for offline use)
    try {
      const wl = K.writing.level(kd, (K.state.settings.kids || []).find(k => k.id === kidId) || { grade: 5 });
      const wj = await K.sync.api("writing?grade=" + wl);
      kd.aiWriting = kd.aiWriting || {};
      (wj.texts || []).forEach(t => { if (t && t.id && !kd.aiWriting[t.id]) { kd.aiWriting[t.id] = t; added++; } });
      const pj = await K.sync.api("python");
      if (pj.challenges && pj.challenges.length) { try { localStorage.setItem("kidsLearn.pyExtra", JSON.stringify(pj.challenges)); } catch (e) {} }
    } catch (e) { K.report("ai", "Catalog prefetch (writing/python) failed: " + e.message); }
    for (const subject of ["math", "ela", "cs"]) {
      const level = K.engine.kidLevel(kd, kidId, subject);
      const target = subject === "math" ? 120 : 80;
      for (const grade of [level, level + 1].filter(g => g <= 9)) {
        const have = Object.values(kd.aiItems).filter(i => i.subject === subject && i.grade === grade && !seen.has(i.id)).length;
        if (have >= target / 2) continue;
        if (subject === "ela") {
          for (let i = 0; i < 4; i++) added += (await fromCatalog(kd, { subject, grade: String(grade), passageSet: "1" }, 8)).length;
          added += (await fromCatalog(kd, { subject, grade: String(grade) }, 20, q => !q.passage)).length;
        } else added += (await fromCatalog(kd, { subject, grade: String(grade) }, Math.min(60, target / 2 - have))).length;
      }
    }
    return added;
  }

  async function generatePractice(kd, subject, grade, skill, count, missedItems) {
    const reused = await fromCatalog(kd, { subject, skill }, count);
    if (reused.length >= count) return reused;
    const fresh = await generatePracticeNew(kd, subject, grade, skill, count - reused.length, missedItems);
    return reused.concat(fresh);
  }
  async function generatePracticeNew(kd, subject, grade, skill, count, missedItems) {
    const s = window.KIDS_BANK.skill(subject, skill);
    const desc = s ? `${s.id} — ${s.name}: ${s.desc}` : skill;
    const examples = (missedItems || []).filter(Boolean).slice(0, 2).map(i => `- ${i.stem.replace(/<[^>]+>/g, " ").slice(0, 300)}`).join("\n");
    if (subject !== "ela") {
      const out = await call({
        system: SYSTEM, schema: ITEMS,
        prompt: `The student missed questions on this Grade ${grade} skill:\n${desc}\n\nQuestions they missed:\n${examples || "(none recorded)"}\n\nCreate ${count} NEW practice questions on exactly this skill (skill field = "${skill}"), starting a little easier and building up (difficulty 1, 2, then 2-3). Do not copy the missed questions.\n\n${FORMAT_RULES}`,
      });
      return store(kd, out.items.map(r => convert(r, subject, grade)).filter(Boolean).slice(0, count));
    }
    const out = await call({
      system: SYSTEM, schema: PASSAGE_ITEMS,
      prompt: `The student missed questions on this Grade ${grade} reading skill:\n${desc}\n\nCreate ${count} NEW practice questions on exactly this skill (skill field = "${skill}"). If the skill needs a passage, write one short ORIGINAL passage (250-450 words, numbered paragraphs) and set usesPassage true; if it is a vocabulary/conventions skill that works with standalone sentences, set passage.genre "none", passage.html "" and usesPassage false. Start a little easier and build up.\n\n${FORMAT_RULES}`,
    });
    const pid = storePassage(kd, grade, out.passage);
    return store(kd, out.items.map(r => convert(r, subject, grade, pid)).filter(Boolean).slice(0, count));
  }

  /* Questions for one area ("strand") at a benchmarks-only grade (e.g. Grade 8, Algebra 1). */
  async function generateStrand(kd, subject, grade, code, n) {
    const strandOf = q => subject === "math" ? String(q.standard || q.skill).split(".")[2] === code : (code === "READ" ? !!q.passage : !q.passage);
    const reused = code === "READ"
      ? await fromCatalog(kd, { subject, grade: String(grade), passageSet: "1" }, 8)          // a whole passage with its questions
      : await fromCatalog(kd, { subject, grade: String(grade) }, n, strandOf);
    if (reused.length >= Math.min(n, 3)) return reused;
    return reused.concat(await generateStrandNew(kd, subject, grade, code, n));
  }
  async function generateStrandNew(kd, subject, grade, code, n) {
    const label = window.KIDS_BANK.gradeLabel(subject, grade);
    if (subject !== "ela") {
      const list = benchList(subject, grade, c => K.strandCode(c) === code);
      const out = await call({
        system: SYSTEM, schema: ITEMS,
        prompt: `Create ${n} Florida B.E.S.T. ${label} math questions, each on a DIFFERENT benchmark from this list (put the exact code in "standard"; "skill" = the code without its last number):\n${list}\n\nMix difficulty 1–3 and types (mostly mc, some numeric). These are used to find the student's level, so make them clean and unambiguous.\n\n${FORMAT_RULES}`,
      });
      return store(kd, out.items.map(r => convert(r, subject, grade)).filter(Boolean));
    }
    if (code === "READ") {
      const list = benchList(subject, grade, c => /\.R\./.test(c));
      const out = await call({
        system: SYSTEM, schema: PASSAGE_ITEMS,
        prompt: `Write one ORIGINAL ${label} reading passage (550–800 words, literary or informational, grade-level text complexity, age-appropriate for a 9–12 year old reader, numbered paragraphs like <p><b>1</b> ...</p>) and ${n} FAST-style questions about it (usesPassage true), each on a different benchmark from this list (exact code in "standard" and "skill"):\n${list}\n\n${FORMAT_RULES}`,
      });
      const pid = storePassage(kd, grade, out.passage);
      return store(kd, out.items.map(r => convert(r, subject, grade, pid)).filter(Boolean));
    }
    const list = benchList(subject, grade, c => /\.V\./.test(c));
    const out = await call({
      system: SYSTEM, schema: PASSAGE_ITEMS,
      prompt: `Create ${n} standalone ${label} vocabulary questions (context clues in a sentence or two, Greek/Latin roots and affixes, word relationships), each tagged with one benchmark from this list (exact code in "standard" and "skill"):\n${list}\n\nNo passage: set passage.genre "none", passage.html "" and usesPassage false.\n\n${FORMAT_RULES}`,
    });
    return store(kd, out.items.map(r => convert(r, subject, grade)).filter(Boolean));
  }

  const PACK = {
    type: "object", additionalProperties: false, required: ["examples", "mistakes", "guided"],
    properties: {
      examples: { type: "array", items: { type: "object", additionalProperties: false, required: ["variation", "problem", "steps", "answer"],
        properties: { variation: { type: "string" }, problem: { type: "string" }, steps: { type: "array", items: { type: "string" } }, answer: { type: "string" } } } },
      mistakes: { type: "array", items: { type: "string" } },
      guided: { type: "array", items: Object.assign({}, ITEM, { required: ITEM.required.concat(["steps"]), properties: Object.assign({ steps: { type: "array", items: { type: "string" } } }, ITEM.properties) }) },
    },
  };

  /* Teaching pack for one benchmark: worked examples across variations, common mistakes, guided questions. */
  async function generateTeachPack(kd, subject, grade, skill, standard, missedItems) {
    const label = window.KIDS_BANK.gradeLabel(subject, grade);
    const desc = window.KIDS_BANK.benchmark(subject, standard) || (window.KIDS_BANK.skill(subject, skill) || {}).desc || standard;
    const missed = (missedItems || []).slice(0, 2).map(i => {
      const p = i.passage ? (getPassage(kd, i.passage) || {}) : null;
      return `- ${strip(i.stem).slice(0, 400)}${i.choices ? "  Choices: " + i.choices.map(strip).join(" | ") : ""}${p && p.html ? `  (about a passage titled "${p.title}")` : ""}`;
    }).join("\n");
    const reading = subject === "ela";
    const out = await call({
      system: SYSTEM, schema: PACK, effort: "medium",
      prompt: `A student missed ${label} ${reading ? "reading" : "math"} questions on this Florida B.E.S.T. benchmark:\n${standard} — ${desc}\n\nQuestions they missed:\n${missed || "(none recorded)"}\n\nBuild a teaching pack:\n1. "examples": 3 worked examples, each a DIFFERENT variation of the skill (e.g. ${reading ? "a story vs. an informational text vs. a poem; a stated vs. implied answer; a different question wording" : "the unknown in a different position; a word problem vs. a bare equation; whole numbers vs. fractions/decimals/negatives; a different representation such as a table or number line"}). "variation" is a short label naming what is different. ${reading ? "Each problem includes its own short excerpt (2–5 sentences) and a question." : ""} "steps" are 3–6 short think-aloud steps a child can follow; "answer" is the final answer. Start easier than the missed questions and build up.\n2. "mistakes": 2–4 common mistakes on this benchmark, each one sentence starting with what the student might do wrong.\n3. "guided": 2 practice questions on the same benchmark (skill "${skill}", standard "${standard}"), each with "steps" (2–4 scaffolded steps that lead to the answer without stating it outright), a hint, and a full explanation.${reading ? " Guided questions must be standalone (include any excerpt in the stem)." : ""}\n\n${FORMAT_RULES}`,
    });
    const guidedIds = store(kd, out.guided.map(r => convert(r, subject, grade)).filter(Boolean));
    const pack = { examples: out.examples.slice(0, 4), mistakes: out.mistakes.slice(0, 4), guided: guidedIds, ai: true };
    kd.aiLessons["pack|" + standard] = pack;
    K.save();
    return pack;
  }

  async function generateLesson(kd, subject, grade, skill) {
    if (kd.aiLessons[skill]) return kd.aiLessons[skill];
    const s = window.KIDS_BANK.skill(subject, skill);
    const out = await call({
      system: SYSTEM, schema: LESSON,
      prompt: `Write a short lesson (120-300 words in html) teaching this Grade ${grade} ${subject === "math" ? "math" : subject === "cs" ? "computer science" : subject === "comp" ? "math competition problem-solving strategy" : "reading"} skill to a child: ${s ? `${s.id} — ${s.name}: ${s.desc}` : skill}. Include the big idea, how to do it step by step, common mistakes, a worked example with steps, and 2-3 tips.\n\n${FORMAT_RULES}`,
    });
    out.skill = skill; out.ai = true;
    kd.aiLessons[skill] = out; K.save();
    return out;
  }

  async function explainAgain(item, given, passageText) {
    return call({ quick: true,
      system: SYSTEM, effort: "low", maxTokens: 4000,
      prompt: `A student answered this question incorrectly. Explain, in a different way than a textbook would, why the correct answer is right and what thinking led to their answer. Speak directly to the student, be encouraging, use a simple analogy or picture-in-words, and keep it under 150 words. Use simple HTML (<p>, <b>, <ul>) and {{a/b}} for fractions.\n\n${passageText ? "Passage (excerpt): " + passageText.replace(/<[^>]+>/g, " ").slice(0, 2500) + "\n\n" : ""}Question: ${item.stem.replace(/<[^>]+>/g, " ")}\n${item.choices ? "Choices: " + item.choices.map((c, i) => `(${i + 1}) ${c}`).join("  ") : ""}\nStudent's answer: ${K.answerText(item, given)}\nCorrect answer: ${K.correctText(item)}\nExplanation key: ${String(item.explain).replace(/<[^>]+>/g, " ")}`,
    });
  }

  /* ---------- "Set it up" step for math word problems ---------- */
  const SETUP = {
    type: "object", additionalProperties: false, required: ["setups"],
    properties: { setups: { type: "array", items: {
      type: "object", additionalProperties: false,
      required: ["id", "applicable", "prompt", "choices", "answer", "why", "expr", "uses", "numbers"],
      properties: {
        id: { type: "string" }, applicable: { type: "boolean" }, prompt: { type: "string" },
        choices: { type: "array", items: { type: "string" } }, answer: { type: "integer" },
        why: { type: "array", items: { type: "string" } },
        expr: { type: "string" }, uses: { type: "array", items: { type: "string" } }, numbers: { type: "array", items: { type: "string" } },
      } } } },
  };
  const inflight = new Map();
  /* Writes a setup for each item (cached per kid in kd.aiSetups). Resolves when all are done. */
  function generateSetups(kd, items) {
    kd.aiSetups = kd.aiSetups || {};
    const todo = items.filter(it => it && !kd.aiSetups[it.id] && !inflight.has(it.id)).slice(0, 6);
    const waits = items.filter(it => it && inflight.has(it.id)).map(it => inflight.get(it.id));
    if (todo.length) {
      const list = todo.map(it => `### id: ${it.id}\nQuestion: ${strip(it.stem).slice(0, 1200)}${it.choices ? "\nChoices: " + it.choices.map((c, i) => `(${String.fromCharCode(65 + i)}) ${strip(c)}`).join("  ") : ""}\nCorrect answer: ${strip(K.correctText(it))}\nWorked solution: ${strip(it.explain).slice(0, 800)}`).join("\n\n");
      const job = call({
        system: SYSTEM, schema: SETUP, effort: "low", maxTokens: 8000,
        prompt: `Students tend to jump straight into calculating. Before they may answer, they must first SET UP the problem: choose the number sentence, equation or formula (with the problem's values put in) that models it. For each question below, write that "setup" step.

Rules:
- applicable = false when there is nothing to set up: a bare computation ("What is {{3/4}} + {{1/8}}?"), naming/identifying (shapes, place value, properties), reading a value off a graph, or a question that depends on a picture you cannot see. When false, fill the other fields with "" / [] / 0.
- applicable = true for word problems, multi-step problems, formulas (area, perimeter, volume, rate, percent, unit price), and writing equations from a situation.
- prompt: a short kid-friendly question, e.g. "Which number sentence matches the problem?" or "Which formula setup fits?"
- choices: exactly 4 setups, written like "(48 − 6) ÷ 3", "n = 4 × 2 + 7", or "Area = 12 × 5". Use × ÷ − and {{a/b}} for fractions. Do NOT include the computed result. Exactly one is correct; the other three are real mistakes (wrong operation, wrong order/missing parentheses, using the wrong numbers, skipping a step). answer = index 0-3 of the correct one. Vary which index is correct.
- why: one short kid-friendly sentence per choice explaining what is wrong with it ("" for the correct one).
- expr: if the final answer equals one arithmetic expression built only from the problem's numbers, write it in plain ASCII (digits, decimals, + - * / and parentheses; write a fraction like (3/4)). Otherwise "".
- uses: the numbers (as written in "numbers") that the correct setup needs.
- numbers: every number given in the problem, as plain ASCII ("48", "2.5", "3/4"), including any extra numbers that are not needed, PLUS any known fact the setup needs that isn't written in the problem (e.g. "16" ounces in a pound, "12" inches in a foot, "60" minutes in an hour, "100" centimeters in a meter). Every number in expr must appear in numbers.

${list}

Return one entry per id, same ids.`,
      }).then(out => {
        for (const st of out.setups || []) {
          const it = todo.find(x => x.id === st.id);
          if (it) kd.aiSetups[it.id] = K.setup.clean(it, st);
        }
        todo.forEach(it => { if (!kd.aiSetups[it.id]) kd.aiSetups[it.id] = { applicable: false }; });
        K.save();
      }).finally(() => todo.forEach(it => inflight.delete(it.id)));
      todo.forEach(it => inflight.set(it.id, job));
      waits.push(job);
    }
    return Promise.all(waits);
  }

  /* ---------- tutor chat ---------- */
  function tutorSystem(ctx) {
    const reading = ctx.subject === "ela";
    const rules = {
      test: `RIGHT NOW the student is taking a placement test and has NOT answered yet. You may only clarify: explain what the question is asking, what a word means, or rephrase it more simply. Do NOT hint at the method, do NOT solve any part, do NOT say or suggest which choice is right or wrong. If they ask for the answer or a hint, kindly say this is a test question so you can't help with that part, and that they will get to learn it afterwards.`,
      before: `The student has NOT answered yet. Coach them like a great tutor: ask one guiding question at a time, help them notice what the problem gives and asks${reading ? ", and point them to look closely at a part of the passage" : ", and help them set it up before calculating"}. NEVER give the final answer and never say which choice is correct. If they tell you an answer, don't confirm or deny it; ask them to explain why, then tell them to try it in the answer box.`,
      after: `The student has already answered (their answer and the correct answer are below). Now you may explain fully. Help them understand WHY, connect it to their own thinking, and check understanding by asking them to explain a step back to you or try a tiny similar example.`,
      lesson: `The student is reading a lesson or worked example. Help them understand the idea. You can explain, give a tiny example, or quiz them with a quick question.`,
    }[ctx.mode] || "";
    return `You are a warm, patient tutor talking with a child (about 8-12 years old, ${reading ? "reading" : "math"} at a ${ctx.gradeLabel} level) inside a Florida B.E.S.T./FAST learning app.
Style: short replies (1-4 sentences, under 70 words), simple words, encouraging but honest. Usually end with ONE question that makes them think. Never lecture. Plain text only; you may use <b> for emphasis and {{3/4}} for fractions.
${rules}
Stay on this schoolwork. If the child goes off-topic, gently steer back. Never ask for or repeat personal information (full name, address, school, phone). If the child seems upset or mentions something unsafe, respond kindly and suggest they talk with a parent or trusted adult. No links.

${ctx.context}`;
  }
  async function chat(ctx, history) {
    const messages = history.map(m => ({ role: m.r === "k" ? "user" : "assistant", content: m.t }));
    return call({ system: tutorSystem(ctx), messages, effort: "low", maxTokens: 2000, quick: true });
  }

  /* ---------- writing module ---------- */
  const L4 = { type: "integer", enum: [1, 2, 3, 4] };
  const WGRADE = {
    type: "object", additionalProperties: false,
    required: ["onTopic", "ideas", "organization", "character", "grammar", "vocabulary", "praise", "improve", "fixes"],
    properties: {
      onTopic: { type: "boolean" },
      ideas: L4, organization: L4, grammar: L4, vocabulary: L4,
      character: { type: "integer", enum: [0, 1, 2, 3, 4], description: "0 when the prompt is not about a character" },
      praise: { type: "string" }, improve: { type: "string" },
      fixes: { type: "array", items: { type: "object", additionalProperties: false, required: ["wrong", "right", "rule"],
        properties: { wrong: { type: "string" }, right: { type: "string" }, rule: { type: "string" } } } },
    },
  };
  /* Score a 4-6 sentence answer with a 1-4 rubric per trait (Florida B.E.S.T. writing expectations). */
  async function gradeWriting({ grade, text, prompt, answer, previous }) {
    return call({
      system: `You are a kind, precise writing teacher scoring a Grade ${grade} student's short written response (${K.writing.range(grade).join("-")} sentences) for Florida B.E.S.T. ELA writing practice. Score against what is expected at Grade ${grade}, not adult writing. Return only the requested JSON.`,
      schema: WGRADE, effort: "medium", maxTokens: 6000,
      prompt: `The student read this ${text.genre} text, "${text.title}":
${strip(text.html).slice(0, 4000)}

Prompt (${prompt.type}): ${prompt.text}
A strong answer includes: ${(prompt.lookFor || []).join("; ")}

${previous ? `This is a REVISION. Their first try was:
"""${previous}"""

` : ""}Student's answer:
"""${answer}"""

Score each trait 1-4 (4 = strong for Grade ${grade}, 3 = on grade level, 2 = partly there, 1 = not yet):
- ideas: answers the prompt and supports it with accurate details/evidence from the text, with explanation
- organization: clear opening/topic sentence, logical order, transitions, a closing sentence
- character: ONLY for prompts about a character (how/why a character changes, feels, or what their choices show); otherwise 0
- grammar: complete sentences, capitalization, punctuation, spelling, subject-verb agreement, verb tense
- vocabulary: precise, varied words; uses words from the text where helpful
If the answer is off-topic or nearly empty, set onTopic false and score 1s.
praise: one or two sentences, specific, speaking to the student ("you").
improve: the single most useful next step, specific, one or two sentences${previous ? ", and say what got better in the revision" : ""}.
fixes: up to 5 grammar/spelling/punctuation corrections, each quoting the exact words they wrote ("wrong"), the corrected version ("right") and the rule in kid language ("rule"). [] if none.`,
    });
  }
  const WTEXT = {
    type: "object", additionalProperties: false, required: ["title", "genre", "html", "prompts"],
    properties: {
      title: { type: "string" }, genre: { type: "string", enum: ["literary", "informational"] }, html: { type: "string" },
      prompts: { type: "array", items: { type: "object", additionalProperties: false, required: ["type", "skill", "text", "tips", "lookFor", "keywords", "sample"],
        properties: { type: { type: "string", enum: ["character", "main-idea", "opinion", "explain", "narrative", "compare"] }, skill: { type: "string" },
          text: { type: "string" }, tips: { type: "array", items: { type: "string" } }, lookFor: { type: "array", items: { type: "string" } },
          keywords: { type: "array", items: { type: "string" } }, sample: { type: "string" } } } },
    },
  };
  async function generateWriting(kd, grade, avoidTitles) {
    const lit = Math.random() < 0.5;
    const out = await call({
      system: SYSTEM, schema: WTEXT, effort: "medium",
      prompt: `Write one ORIGINAL ${lit ? "literary (a short story where a character faces a problem and changes)" : "informational (science, history, nature or how something works)"} text for Grade ${grade} writing practice (${grade <= 4 ? "150-250" : grade <= 6 ? "250-350" : "300-450"} words, only <p>, <b>, <i> tags), and exactly 2 prompts of different types that each require a ${K.writing.range(grade).join("-")} sentence answer using details from the text. ${lit ? 'One prompt must be type "character" (how/why the character changes or what their choices show).' : 'Use types such as "main-idea", "explain", "opinion" or "compare".'} skill = the Florida B.E.S.T. benchmark: ELA.${grade}.C.1.2 (narrative), ELA.${grade}.C.1.3 (${grade <= 5 ? "opinion" : "argument"}), or ELA.${grade}.C.1.4 (expository/explain with evidence). tips: 2-3 short kid-friendly tips. lookFor: 3-5 points a strong answer includes. keywords: 3-8 lowercase words a strong answer likely uses. sample: a model answer of exactly ${K.writing.range(grade).join("-")} sentences with perfect grammar, written the way a strong Grade ${grade} student would (not an adult).${avoidTitles && avoidTitles.length ? " Do not reuse these topics: " + avoidTitles.slice(-20).join("; ") + "." : ""}`,
    });
    if (!out.html || out.prompts.length < 1) throw new Error("The AI writing task was incomplete.");
    const id = "ai-w-" + K.uid();
    const t = { id, grade, ai: true, genre: out.genre, title: out.title, html: out.html,
      prompts: out.prompts.slice(0, 2).map((p, i) => Object.assign({}, p, { id: id + "-" + "ab"[i] })) };
    kd.aiWriting = kd.aiWriting || {};
    kd.aiWriting[id] = t;
    K.save();
    return t;
  }

  /* Parent report: Claude reads a compact JSON record of everything the kid did and writes an analysis. */
  async function analyzeKid(name, data) {
    return call({
      system: "You are an experienced elementary/middle-school learning specialist helping a parent understand their child's practice data from a Florida FAST / B.E.S.T. prep app. Be specific, evidence-based (cite numbers, benchmarks, dates), honest about weak spots, and practical. Write for a parent, not a child.",
      effort: "high", maxTokens: 12000,
      prompt: `Here is ${name}'s complete activity record as JSON. It includes per-subject explorer test results (highest grade passed per area), skill accuracy, missed benchmarks, minutes practiced per day vs. goals, timed-out questions, writing rubric scores (1-4) and an event log.

${JSON.stringify(data).slice(0, 180000)}

Write the analysis as simple HTML (<h3>, <p>, <ul>, <li>, <b>, <table class="data">). Sections: 1) Summary (3-4 sentences). 2) Math: level by area, strengths, top gaps with benchmark codes. 3) Reading & writing: same, plus writing traits (grammar, organization, evidence, character insight). 4) Effort & habits: time vs. goals, consistency, signs of rushing or getting stuck (timeouts, very fast wrong answers, long gaps). 5) Recommended plan for the next 2 weeks (specific skills, order, and how many minutes). 6) Questions to ask ${name} or the teacher. Note anything in the data that looks wrong or missing.`,
    });
  }

  /* Checks both models; returns e.g. "main ✓ · quick ✓". */
  async function test() {
    const ping = quick => call({ system: "Reply with the single word OK.", prompt: "Say OK.", maxTokens: 200, effort: "low", quick });
    await ping(false);
    if (cfg().quickModel && cfg().quickModel !== cfg().model) {
      try { await ping(true); } catch (e) { throw new Error("Main model works, but the quick model failed: " + e.message); }
    }
    return "main + quick models OK";
  }

  return { prefetchCatalog, ready, generateSetups, chat, analyzeKid, gradeWriting, generateWriting, generateRound, generatePractice, generateLesson, generateStrand, generateTeachPack, explainAgain, test };
})();
