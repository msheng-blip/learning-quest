/* Optional AI fill-in (Claude). Used only when the parent enables it and enters an API key.
   - extra practice questions when the bank runs out for a skill
   - whole rounds for grades beyond the bank (e.g. grade 8)
   - "explain it another way" in lessons
   The key is stored only in this browser's localStorage and requests go straight from the browser to Anthropic. */
K.ai = (function () {
  // Official Anthropic TypeScript/JS SDK, loaded as an ES module on first use.
  const SDK_URL = "https://esm.sh/@anthropic-ai/sdk";
  // Models that accept server-side refusal fallbacks ("default" routing).
  const FALLBACK_MODELS = ["claude-opus-5-5", "claude-opus-5", "claude-fable-5-2", "claude-fable-5-1", "claude-sonnet-5-5"];
  let sdkPromise = null;

  const cfg = () => K.state.settings.ai;
  const ready = () => !!(cfg().enabled && cfg().apiKey);

  async function client() {
    if (!sdkPromise) sdkPromise = import(SDK_URL);
    const { default: Anthropic } = await sdkPromise;
    return new Anthropic({ apiKey: cfg().apiKey, dangerouslyAllowBrowser: true, maxRetries: 2 });
  }

  async function call({ system, prompt, schema, maxTokens = 16000, effort = "medium" }) {
    const c = await client();
    const model = cfg().model || "claude-opus-5-5";
    const params = {
      model, max_tokens: maxTokens, system,
      messages: [{ role: "user", content: prompt }],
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
    const it = {
      id: "ai-" + K.uid(), ai: true, subject, grade,
      skill: raw.skill, standard: raw.standard || raw.skill,
      difficulty: Math.max(1, Math.min(3, raw.difficulty | 0 || 2)),
      type: raw.type, stem: raw.stem, explain: raw.explain, hint: raw.hint,
    };
    if (passageId && raw.usesPassage !== false) it.passage = passageId;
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

  function skillList(subject, grade) {
    const sk = window.KIDS_BANK.skillsFor(subject, grade);
    if (sk.length) return sk.map(s => `${s.id} — ${s.name}: ${s.desc}`).join("\n");
    if (subject === "math" && grade === 8) {
      return ["MA.8.NSO.1 — Real numbers, exponents, scientific notation", "MA.8.AR.1 — Expressions & polynomials", "MA.8.AR.2 — Linear equations & inequalities", "MA.8.AR.3 — Linear relationships & slope", "MA.8.AR.4 — Systems of equations", "MA.8.F.1 — Functions", "MA.8.GR.1 — Pythagorean theorem & angle relationships", "MA.8.GR.2 — Transformations", "MA.8.DP.1 — Bivariate data", "MA.8.DP.2 — Probability"].join("\n");
    }
    if (subject === "ela") {
      return [`ELA.${grade}.R.1.1 — Literary elements`, `ELA.${grade}.R.1.2 — Theme`, `ELA.${grade}.R.1.3 — Perspective/point of view`, `ELA.${grade}.R.2.1 — Text structure`, `ELA.${grade}.R.2.2 — Central idea`, `ELA.${grade}.R.2.3 — Author's purpose & perspective`, `ELA.${grade}.R.2.4 — Arguments & claims`, `ELA.${grade}.R.3.1 — Figurative language`, `ELA.${grade}.R.3.2 — Summarize/paraphrase`, `ELA.${grade}.V.1.2 — Morphology`, `ELA.${grade}.V.1.3 — Context clues`].join("\n");
    }
    return `Florida B.E.S.T. Grade ${grade} math benchmarks (use real MA.${grade}.* cluster codes)`;
  }

  function store(kd, items) { items.forEach(it => { kd.aiItems[it.id] = it; }); K.save(); return items.map(i => i.id); }

  function storePassage(kd, grade, p) {
    if (!p || p.genre === "none" || !p.html || p.html.length < 80) return null;
    const id = "ai-p-" + K.uid();
    kd.aiPassages[id] = { id, grade, ai: true, title: p.title, genre: p.genre, html: p.html, author: "AI-generated" };
    return id;
  }

  /* Whole round for a grade beyond the bank. Returns item ids. */
  async function generateRound(kd, subject, grade, n) {
    if (subject === "math") {
      const out = await call({
        system: SYSTEM, schema: ITEMS,
        prompt: `Create ${n} Grade ${grade} math questions spread across these skills (use the code before "—" as the skill field):\n${skillList(subject, grade)}\n\nMix difficulty (about 3 at level 1, 4 at level 2, 3 at level 3) and types (mostly mc, some numeric, 1 multi).\n\n${FORMAT_RULES}`,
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
  async function generatePractice(kd, subject, grade, skill, count, missedItems) {
    const s = window.KIDS_BANK.skill(subject, skill);
    const desc = s ? `${s.id} — ${s.name}: ${s.desc}` : skill;
    const examples = (missedItems || []).filter(Boolean).slice(0, 2).map(i => `- ${i.stem.replace(/<[^>]+>/g, " ").slice(0, 300)}`).join("\n");
    if (subject === "math") {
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

  async function generateLesson(kd, subject, grade, skill) {
    if (kd.aiLessons[skill]) return kd.aiLessons[skill];
    const s = window.KIDS_BANK.skill(subject, skill);
    const out = await call({
      system: SYSTEM, schema: LESSON,
      prompt: `Write a short lesson (120-300 words in html) teaching this Grade ${grade} ${subject === "math" ? "math" : "reading"} skill to a child: ${s ? `${s.id} — ${s.name}: ${s.desc}` : skill}. Include the big idea, how to do it step by step, common mistakes, a worked example with steps, and 2-3 tips.\n\n${FORMAT_RULES}`,
    });
    out.skill = skill; out.ai = true;
    kd.aiLessons[skill] = out; K.save();
    return out;
  }

  async function explainAgain(item, given, passageText) {
    return call({
      system: SYSTEM, effort: "low", maxTokens: 4000,
      prompt: `A student answered this question incorrectly. Explain, in a different way than a textbook would, why the correct answer is right and what thinking led to their answer. Speak directly to the student, be encouraging, use a simple analogy or picture-in-words, and keep it under 150 words. Use simple HTML (<p>, <b>, <ul>) and {{a/b}} for fractions.\n\n${passageText ? "Passage (excerpt): " + passageText.replace(/<[^>]+>/g, " ").slice(0, 2500) + "\n\n" : ""}Question: ${item.stem.replace(/<[^>]+>/g, " ")}\n${item.choices ? "Choices: " + item.choices.map((c, i) => `(${i + 1}) ${c}`).join("  ") : ""}\nStudent's answer: ${K.answerText(item, given)}\nCorrect answer: ${K.correctText(item)}\nExplanation key: ${String(item.explain).replace(/<[^>]+>/g, " ")}`,
    });
  }

  async function test() {
    const out = await call({ system: "Reply with the single word OK.", prompt: "Say OK.", maxTokens: 200, effort: "low" });
    return String(out).trim();
  }

  return { ready, generateRound, generatePractice, generateLesson, explainAgain, test };
})();
