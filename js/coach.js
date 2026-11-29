/* ✍️ Writing coach: teach -> drill -> repeat -> rewrite, focused on the weakest trait of one answer.
   Everything is built from the kid's own answer, the feedback's grammar fixes, the model answer and the text,
   and checked here (no extra AI calls).

   coach = { trait, drills: [Drill], idx, results: [{ ok, tries, shown }] }
   Drill: { kind: "copy"|"fix"|"fill"|"rephrase", prompt, given?, expect?, blanks?, accept?, mustAny?, mustWords?, avoid?, rule?, model? } */
K.coach = (function () {
  const LESSONS = {
    ideas: {
      title: "Use evidence: R.A.C.E.",
      html: `<p>A strong answer doesn't just give an opinion — it <b>proves</b> it with the text. Use <b>R.A.C.E.</b>:</p>
        <ol><li><b>R</b>estate the question in your first sentence.</li><li><b>A</b>nswer it clearly.</li>
        <li><b>C</b>ite a detail from the text: "In the story, …" / "The article says …"</li>
        <li><b>E</b>xplain how the detail proves your answer: "This shows … because …"</li></ol>`,
      before: "Theo is nice. He was nice to his sister.",
      after: "Theo is caring. When Rosie broke his telescope, he asked if she was okay instead of yelling. This shows he cares more about his sister than about his things.",
    },
    organization: {
      title: "Build it in order: first, middle, last",
      html: `<p>Readers follow your thinking when it comes in order:</p>
        <ul><li><b>First sentence</b> answers the question (use words from the question).</li>
        <li><b>Middle sentences</b> give details, joined with linking words: <i>first, also, for example, because, then, however</i>.</li>
        <li><b>Last sentence</b> wraps up: <i>"That is why …"</i> / <i>"In the end, …"</i></li></ul>`,
      before: "He saved money. The telescope broke. He was sad. Rosie said sorry.",
      after: "Theo learns that people matter more than things. First, he saves for eight months to buy a telescope. Then Rosie breaks it by accident, and he feels upset. However, he asks if she is okay. In the end, he cares more about his sister than his telescope.",
    },
    grammar: {
      title: "Clean sentences: capitals, end marks, complete thoughts",
      html: `<ul><li>Every sentence <b>starts with a capital letter</b> and <b>ends with . ? or !</b></li>
        <li>The word <b>I</b> is always a capital.</li>
        <li>A sentence needs a <b>who</b> (subject) and a <b>did what</b> (verb): "Because he was sad." is not complete — "He cried because he was sad." is.</li>
        <li>Read your answer out loud: where you pause, you probably need a period.</li></ul>`,
      before: "i think theo was mad but he didnt yell he asked rosie if she was ok",
      after: "I think Theo was mad, but he didn't yell. He asked Rosie if she was okay.",
    },
    vocabulary: {
      title: "Pick strong, exact words",
      html: `<p>Plain words like <i>good, bad, nice, sad, stuff, things, a lot, very</i> don't tell the reader much. Choose a word that paints a picture, and use words from the text.</p>
        <ul><li>good → <i>kind, helpful, patient, brave</i></li><li>sad → <i>disappointed, heartbroken, upset</i></li><li>very big → <i>enormous, huge</i></li></ul>`,
      before: "Theo was very sad and the telescope was a nice thing.",
      after: "Theo was heartbroken because the telescope was his most treasured possession.",
    },
    character: {
      title: "What does it SHOW about the character?",
      html: `<p>Authors don't always say what a character is like — they <b>show</b> it through actions, words and choices. Name the trait and prove it:</p>
        <ul><li>"When [character] [action], it <b>shows</b> that they are [trait]."</li>
        <li>Then explain <b>how they change</b>: "At first … but by the end …"</li></ul>`,
      before: "Theo asked Rosie if she was okay.",
      after: "When Theo asks Rosie if she is okay instead of yelling, it shows that he is caring. At first he only thinks about his telescope, but by the end he cares more about his sister.",
    },
  };
  const NAMES = { ideas: "Ideas & evidence", organization: "Organization", grammar: "Grammar & spelling", vocabulary: "Word choice", character: "Character insight" };
  const PLAIN = ["good", "bad", "nice", "stuff", "things", "thing", "a lot", "very", "really", "sad", "happy", "mad", "big", "fun"];

  const strip = h => String(h || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const sentencesOf = t => String(t || "").split(/(?<=[.!?]["'”’)]*)\s+/).map(s => s.trim()).filter(s => /[a-z]/i.test(s));
  const norm = s => String(s || "").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
  const words = s => (String(s).toLowerCase().match(/[a-z']+/g) || []);

  /* The trait to coach: lowest score; ties go to the order below. */
  function weakest(score) {
    const order = ["ideas", "grammar", "organization", "character", "vocabulary"];
    return order.filter(t => score[t] > 0).sort((a, b) => score[a] - score[b] || order.indexOf(a) - order.indexOf(b))[0] || "ideas";
  }

  function build(text, prompt, answer, score) {
    const trait = weakest(score);
    const drills = [];
    const model = sentencesOf(prompt.sample);
    const mine = sentencesOf(answer);
    const textWords = new Set(words(strip(text.html)).filter(w => w.length >= 5));
    // 1. FIX: their own mistakes from the feedback (repeat the correct form)
    (score.fixes || []).filter(f => f.wrong && f.right && norm(f.wrong) !== norm(f.right)).slice(0, trait === "grammar" ? 3 : 1).forEach(f =>
      drills.push({ kind: "fix", prompt: "Fix this part of your answer:", given: f.wrong, expect: f.right, rule: f.rule }));
    // 2. COPY: a strong model sentence, typed exactly (muscle memory for structure + punctuation)
    const copySrc = trait === "organization" ? model[0]
      : trait === "character" ? (model.find(s => /shows|because|at first|by the end/i.test(s)) || model[0])
      : trait === "ideas" ? (model.find(s => /because|shows|in the (story|article|text)|says/i.test(s)) || model[1] || model[0])
      : model.find(s => s.length > 40) || model[0];
    if (copySrc) drills.push({ kind: "copy", prompt: "Type this strong sentence exactly — capitals, commas and period too:", expect: copySrc });
    // 3. FILL: a model sentence with key words blanked
    const kw = (prompt.keywords || []).map(k => k.toLowerCase());
    const fillSrc = model.find(s => s !== copySrc && kw.some(k => words(s).some(w => w.startsWith(k.slice(0, 4))))) || model.find(s => s !== copySrc);
    if (fillSrc) {
      const ws = fillSrc.split(" ");
      let blanks = ws.map((w, i) => ({ i, w: w.replace(/[^A-Za-z'’-]/g, "") })).filter(x => x.w.length >= 4 && (kw.some(k => x.w.toLowerCase().startsWith(k.slice(0, 4))) || (trait === "vocabulary" && x.w.length >= 7)));
      if (!blanks.length) blanks = ws.map((w, i) => ({ i, w: w.replace(/[^A-Za-z'’-]/g, "") })).filter(x => x.w.length >= 6);
      blanks = blanks.slice(0, 2);
      if (blanks.length) drills.push({ kind: "fill", prompt: "Fill in the missing words of this strong sentence:", template: ws.map((w, i) => blanks.find(b => b.i === i) ? w.replace(blanks.find(b => b.i === i).w, "___") : w).join(" "), accept: blanks.map(b => b.w), model: fillSrc });
    }
    // 4. REPHRASE: improve one of their own sentences toward the trait
    const plainOne = mine.find(s => PLAIN.some(p => new RegExp(`\\b${p}\\b`, "i").test(s)));
    const shortest = mine.slice().sort((a, b) => a.length - b.length)[0];
    const pick = trait === "vocabulary" ? (plainOne || shortest) : trait === "organization" ? mine[0] : shortest;
    if (pick) {
      const R = {
        ideas: { prompt: "Make this sentence stronger: add a detail from the text and explain it. Use “because” or “for example”.", mustAny: ["because", "for example", "this shows", "since"], needText: true },
        organization: { prompt: "Turn this into a strong FIRST sentence that answers the question. Use words from the question.", mustWords: words(strip(prompt.text)).filter(w => w.length >= 5).slice(0, 8), minHits: 2 },
        grammar: { prompt: "Rewrite this sentence correctly: capital at the start, end mark, a complete thought.", grammar: true },
        vocabulary: { prompt: "Swap the plain words (good, nice, sad, very, a lot, things…) for stronger, exact words.", avoid: PLAIN },
        character: { prompt: "Say what this shows about the character: use “shows that … is …” or explain how they change.", mustAny: ["shows", "at first", "by the end", "learns", "changes"] },
      }[trait];
      drills.push(Object.assign({ kind: "rephrase", given: pick, model: copySrc || prompt.sample, textWords: R.needText ? [...textWords] : null }, R));
    }
    return { trait, name: NAMES[trait], drills, idx: 0, results: [] };
  }

  /* Word-level diff of what they typed vs. the expected text: [{w, ok}] for the expected words. */
  function diff(typed, expect) {
    const a = norm(typed).split(" "), b = norm(expect).split(" ");
    const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const out = []; let i = 0, j = 0;
    while (j < b.length) {
      if (i < a.length && a[i] === b[j]) { out.push({ w: b[j], ok: true }); i++; j++; }
      else if (i < a.length && dp[i + 1][j] >= dp[i][j + 1]) i++;
      else { out.push({ w: b[j], ok: false }); j++; }
    }
    return out;
  }

  /* Check one drill answer. Returns { ok, msg }. */
  function check(d, typed) {
    const t = norm(typed);
    if (!t) return { ok: false, msg: "Type your answer first." };
    if (d.kind === "copy" || d.kind === "fix") {
      if (t === norm(d.expect)) return { ok: true };
      if (t.toLowerCase() === norm(d.expect).toLowerCase()) return { ok: false, msg: "So close! Check your capital letters." };
      if (t.replace(/[^\w\s]/g, "") === norm(d.expect).replace(/[^\w\s]/g, "")) return { ok: false, msg: "The words are right — check the punctuation (commas, apostrophes, period)." };
      return { ok: false, msg: "Not quite — compare it word by word." };
    }
    if (d.kind === "fill") {
      const got = t.toLowerCase();
      const miss = d.accept.filter(w => !got.includes(w.toLowerCase().slice(0, Math.max(4, w.length - 2))));
      return miss.length ? { ok: false, msg: `Missing ${miss.length} word${miss.length > 1 ? "s" : ""}. Look back at the text.` } : { ok: true };
    }
    // rephrase
    const w = words(t);
    if (norm(t).toLowerCase() === norm(d.given).toLowerCase()) return { ok: false, msg: "That's the same sentence — change it!" };
    if (!/^[A-Z"“]/.test(t)) return { ok: false, msg: "Start with a capital letter." };
    if (!/[.!?]["”’)]*$/.test(t)) return { ok: false, msg: "End with a period, question mark or exclamation point." };
    if (/(^|\s)i(\s|'|’)/.test(t)) return { ok: false, msg: "The word I is always a capital." };
    if (w.length < 6) return { ok: false, msg: "Make it a full, detailed sentence." };
    if (d.mustAny && !d.mustAny.some(m => t.toLowerCase().includes(m))) return { ok: false, msg: `Use one of: ${d.mustAny.map(m => `“${m}”`).join(", ")}.` };
    if (d.textWords && !w.some(x => d.textWords.includes(x) && !words(d.given).includes(x))) return { ok: false, msg: "Add a detail from the text (a fact, name or event you didn't use yet)." };
    if (d.mustWords && d.mustWords.filter(m => w.some(x => x.startsWith(m.slice(0, 5)))).length < (d.minHits || 1)) return { ok: false, msg: "Use words from the question so the reader knows what you're answering." };
    if (d.avoid) { const left = d.avoid.filter(p => new RegExp(`\\b${p}\\b`, "i").test(t)); if (left.length) return { ok: false, msg: `Still plain: ${left.map(x => `“${x}”`).join(", ")}. Try a stronger word.` }; }
    return { ok: true };
  }

  return { LESSONS, NAMES, weakest, build, check, diff };
})();
