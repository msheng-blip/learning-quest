/* 🏫 CS Academy: the Computer Science area. Home → Academy hub → branches → lessons / projects.
   Many things can be open at once; every step saves as it goes, so a kid can pause anything and come back weeks later.

   Saved per kid in kd.csa = { items: { [id]: item } } (synced; merged item-by-item by updatedAt):
     item = { id, branch, ref, title, icon, status: "open"|"done", step, data, stars, sec, startedAt, updatedAt, doneAt }
     lessons: id "lesson:<lessonId>"   projects: id "project:<uid>"
   Stars earned here live on the items (sync adds them to the kid's total). */
K.csa = (function () {
  const A = () => K.app;
  const C = () => window.KIDS_CSA;
  const enabledFor = k => !!k && (k.id === "tester" || k.csAcademy === true);   // look-and-feel sample: July only for now

  /* ---------------- state ---------------- */
  function st() { const d = A().kd(); d.csa = d.csa || { items: {} }; d.csa.items = d.csa.items || {}; return d.csa; }
  const items = () => Object.values(st().items);
  function touch(it) { it.updatedAt = Date.now(); K.save(); }
  function award(it, n) { if (!n) return; it.stars = (it.stars || 0) + n; A().kd().stars += n; touch(it); }
  /* lessons and project ideas written overnight (cached on this device; refreshed when the Academy opens) */
  const XKEY = "kidsLearn.csaExtra";
  let extra = (() => { try { return JSON.parse(localStorage.getItem(XKEY) || "null") || { lessons: [], projects: [] }; } catch (e) { return { lessons: [], projects: [] }; } })();
  let fetchedAt = 0;
  function refreshCatalog() {
    if (Date.now() - fetchedAt < 10 * 60e3 || !(K.sync.mode() === "api" && K.sync.enabled())) return;
    fetchedAt = Date.now();
    K.sync.api("csa").then(j => {
      extra = { lessons: j.lessons || [], projects: j.projects || [] };
      try { localStorage.setItem(XKEY, JSON.stringify(extra)); } catch (e) {}
    }).catch(e => K.report("cs", "CS Academy catalog failed: " + e.message));
  }
  const younger = () => ((A().kid() || {}).grade || 5) <= 3;
  const stepsOf = x => younger() && x.easy && x.easy.steps ? x.easy.steps : x.steps;
  /* the syllabus (data/csa.js) with overnight lessons filled in; overnight lessons can also add to an existing unit */
  function units(b) {
    return (b.units || []).map(u => {
      const ls = u.lessons.map(l => { const x = extra.lessons.find(e => e.id === l.id); return l.steps ? l : x ? Object.assign({}, l, { steps: stepsOf(x), title: x.title || l.title }) : l; });
      extra.lessons.filter(e => e.unit === u.id && !u.lessons.some(l => l.id === e.id)).forEach(e => ls.push({ id: e.id, title: e.title, steps: stepsOf(e) }));
      return Object.assign({}, u, { lessons: ls });
    });
  }
  const allLessons = () => C().branches.flatMap(b => units(b).flatMap(u => u.lessons.map(l => Object.assign({ branch: b.id, unit: u.title }, l))));
  const lessonById = id => allLessons().find(l => l.id === id);
  const branchById = id => C().branches.find(b => b.id === id);
  function lessonItem(lesson, create) {
    const id = "lesson:" + lesson.id, s = st();
    if (!s.items[id] && create) {
      const b = branchById(lesson.branch);
      s.items[id] = { id, branch: lesson.branch, ref: lesson.id, title: lesson.title, icon: b.icon, status: "open", step: 0, data: {}, stars: 0, sec: 0, startedAt: Date.now(), updatedAt: Date.now() };
      A().logEv("csa-start", { s: "cs", id: lesson.id });
    }
    return s.items[id] || null;
  }
  const isDone = lid => { const it = st().items["lesson:" + lid]; return !!(it && it.status === "done"); };
  const xp = () => items().filter(i => i.status === "done").length * 3 + items().reduce((a, i) => a + Object.keys(i.data.s || {}).filter(k => i.data.s[k].done).length, 0);
  function rank() {
    const x = xp(), R = C().ranks;
    let i = 0; while (i + 1 < R.length && x >= R[i + 1].xp) i++;
    return { r: R[i], next: R[i + 1] || null, xp: x, pct: R[i + 1] ? (x - R[i].xp) / (R[i + 1].xp - R[i].xp) : 1 };
  }
  const ago = t => { const m = Math.round((Date.now() - t) / 60e3); return m < 2 ? "just now" : m < 60 ? m + " min ago" : m < 1440 ? Math.round(m / 60) + " h ago" : Math.round(m / 1440) + " days ago"; };

  /* time on task: counts toward the CS minutes like any other subject */
  function working(it) {
    if (!it) return K.plan.setWork(null);
    const proxy = { id: it.id, rounds: [], roundIdx: 0, get activeSec() { return it.sec || 0; }, set activeSec(v) { it.sec = v; }, set updatedAt(v) { it.updatedAt = v; }, get updatedAt() { return it.updatedAt; } };
    K.plan.setWork({ kidId: A().kid().id, subject: "cs", sess: proxy });
  }

  /* ---------------- shared bits ---------------- */
  function topbar(icon, title, extra = "") {
    return `<header class="topbar csa-top"><span class="rtitle">${icon} ${K.esc(title)}</span>${extra}${A().speakBtn()}<button class="btn small ghost" id="pausesw">⏸ Pause &amp; switch</button></header>`;
  }
  function bindTop() { A().on("#pausesw", "click", () => { K.save(); hub(); }); }
  const progressOf = it => {
    if (it.ref && it.id.startsWith("project:")) return `Step ${Math.min(it.step + 1, STUDIO.length)} of ${STUDIO.length}: ${STUDIO[Math.min(it.step, STUDIO.length - 1)][1]}`;
    const l = lessonById(it.ref); if (!l || !l.steps) return "";
    return `Step ${Math.min(it.step + 1, l.steps.length)} of ${l.steps.length}: ${K.esc(l.steps[Math.min(it.step, l.steps.length - 1)].title.replace(/^\S+\s/, ""))}`;
  };

  /* friendly Python errors */
  function friendly(err) {
    const e = String(err || ""), m = [];
    if (/expected ':'/.test(e)) m.push("Python expected a colon <code>:</code> at the end of a line. Lines that start a block (<code>for</code>, <code>if</code>, <code>while</code>, <code>def</code>) end with <code>:</code>.");
    else if (/IndentationError|unindent|expected an indented block/.test(e)) m.push("A spacing problem. The lines inside a loop or <code>if</code> must be pushed in (indented) by the same amount, usually 4 spaces.");
    else if (/NameError: name '([^']+)'/.test(e)) m.push(`Python has never heard of <code>${K.esc(e.match(/NameError: name '([^']+)'/)[1])}</code>. Is it a typo, or did you use it before giving it a value?`);
    else if (/can only concatenate str/.test(e)) m.push("You tried to glue text and a number together with <code>+</code>. Use a comma in <code>print</code>, or turn the number into text with <code>str()</code>.");
    else if (/unterminated string|EOL while scanning/.test(e)) m.push("Some text is missing its closing quote mark <code>\"</code>.");
    else if (/ZeroDivisionError/.test(e)) m.push("You divided by zero. Nobody can do that, not even a computer!");
    else if (/SyntaxError/.test(e)) m.push("Python couldn't read this line. Look for a missing bracket, quote or colon.");
    const line = (e.match(/line (\d+)/) || [])[1];
    return `<div class="feedback bad"><p>🐛 ${m[0] || "Python found a problem."}${line ? ` <b>(line ${line})</b>` : ""}</p><details><summary class="small">What Python said</summary><pre class="code small">${K.esc(e)}</pre></details></div>`;
  }

  /* code editor block (textarea + Run + optional Check) */
  function editorHTML(code, { check = true, rows = 6 } = {}) {
    return `<textarea id="code" class="code" spellcheck="false" autocapitalize="off" autocomplete="off" rows="${rows}">${K.esc(code)}</textarea>
      <div class="row" style="justify-content:flex-start"><button class="btn" id="runpy">▶ Run</button>${check ? `<button class="btn primary" id="check">✅ Check</button><button class="btn ghost" id="hint">💡 Hint</button><button class="btn ghost hidden" id="sol">👀 Show a solution</button>` : ""}</div>
      <p class="small muted" id="pystatus">${K.cs.pyReady() ? "" : "⏳ Starting Python (the first time takes a little while)…"}</p>
      <pre class="pyout" id="out"></pre><div id="res"></div>`;
  }
  function bindEditor(onChange) {
    const { $, on } = A(), ta = $("#code");
    K.cs.warmPython();
    ta.addEventListener("keydown", e => { if (e.key === "Tab") { e.preventDefault(); const s = ta.selectionStart; ta.value = ta.value.slice(0, s) + "    " + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 4; } });
    ta.addEventListener("input", () => onChange && onChange(ta.value));
    on("#runpy", "click", async () => {
      $("#out").textContent = "Running…"; $("#res").innerHTML = "";
      const m = await K.cs.pyCall({ code: ta.value, stdin: "" });
      if (!$("#out")) return;
      $("#out").textContent = m.timeout ? "⏱ Your program ran too long and was stopped. Is there a loop that never ends?" : (m.stdout || (m.error ? "" : "(nothing was printed)"));
      if (m.error) $("#res").innerHTML = friendly(m.error);
    });
    return ta;
  }
  async function checkCode(code, tests) {
    const m = await K.cs.pyCall({ code, tests });
    if (m.timeout) return { ok: false, html: `<div class="feedback bad"><p>⏱ Your program ran too long and was stopped. Is there a loop that never ends?</p></div>` };
    if (m.error) return { ok: false, html: friendly(m.error) };
    const ok = m.results.every(r => r.pass);
    const firstErr = m.results.find(r => r.error);
    if (!ok && firstErr) return { ok: false, html: friendly(firstErr.error) };
    return { ok, html: ok ? "" : `<div class="feedback bad"><h3>Not quite yet</h3><div class="cmp"><div><b>Expected</b><pre class="code small">${K.esc(m.results[0].expect)}</pre></div><div><b>Your program printed</b><pre class="code small">${K.esc(m.results[0].got || "(nothing)")}</pre></div></div></div>` };
  }

  /* ================= Hub ================= */
  function hub() {
    const { render, on } = A(), k = A().kid(), d = A().kd();
    working(null); K.voice.stop();
    const all = items().filter(i => i.status === "open").sort((a, b) => b.updatedAt - a.updatedAt);
    const recent = all.filter(i => Date.now() - i.updatedAt < 14 * 864e5), old = all.filter(i => Date.now() - i.updatedAt >= 14 * 864e5);
    const R = rank(), rec = recommend();
    const card = it => `<button class="csa-cont" data-open="${K.esc(it.id)}" style="--c:${branchById(it.branch).color}">
        <span class="ic">${it.icon}</span><span class="tx"><b>${K.esc(it.title)}</b><span class="small">${progressOf(it)}</span><span class="small muted">${ago(it.updatedAt)}</span></span><span class="go">▶</span></button>`;
    refreshCatalog();
    const tiles = C().branches.map(b => {
      const ready = units(b).flatMap(u => u.lessons).filter(l => l.steps), done = ready.filter(l => isDone(l.id)).length;
      const open = items().filter(i => i.branch === b.id && i.status === "open").length;
      const meta = b.id === "robot" ? `Level ${K.cs.robotLevel(d)}` : b.id === "studio" ? `${items().filter(i => i.branch === "studio").length} project${items().filter(i => i.branch === "studio").length === 1 ? "" : "s"}`
        : b.soon ? "Coming soon" : b.launch ? "Ready" : !ready.length ? "✍️ Lessons on the way" : `${done} of ${ready.length} ready lesson${ready.length === 1 ? "" : "s"} done`;
      return `<button class="csa-tile${b.soon ? " soon" : ""}" data-branch="${b.id}" style="--c:${b.color}"><span class="ic">${b.icon}</span><b>${K.esc(b.name)}</b>
        <span class="small">${K.esc(b.tagline)}</span><span class="small meta">${meta}${open ? ` · <b>${open} open</b>` : ""}</span></button>`;
    }).join("");
    const projects = items().filter(i => i.branch === "studio");
    render(`<div class="page csa">
      <header class="kidbar"><button class="btn small ghost" id="home">← Home</button><span class="who">💻 CS Academy</span>
        <span class="csa-rank" title="${K.esc(R.r.about)}">${R.r.icon} ${R.r.name}</span><span class="stars">⭐ ${d.stars}</span></header>
      <div class="callout small">🧪 <b>Preview:</b> lessons marked ✨ are ready. New lessons are written every night, so the map fills in over the next couple of weeks.</div>
      <section><h3>▶ Pick up where you left off</h3>
        ${recent.length ? `<div class="csa-conts">${recent.map(card).join("")}</div>` : `<p class="muted">Nothing in progress. Start anything below, and you can pause it any time.</p>`}
        ${old.length ? `<details class="small"><summary>Paused a while ago (${old.length})</summary><div class="csa-conts">${old.map(card).join("")}</div></details>` : ""}</section>
      ${rec ? `<button class="csa-rec" data-rec="1"><span class="small">🧭 RECOMMENDED NEXT</span><b>${rec.icon} ${K.esc(rec.label)}</b><span class="small muted">${K.esc(rec.why)}</span></button>` : ""}
      <section><h3>🗺️ Branches</h3><div class="csa-tiles">${tiles}</div></section>
      <div class="csa-bottom">
        <div class="card"><h3>🗺️ My journey</h3>
          <div class="csa-ladder">${C().ranks.map(r => `<span class="${r.name === R.r.name ? "now" : R.xp >= r.xp ? "past" : ""}" title="${K.esc(r.about)}">${r.icon}<small>${r.name}</small></span>`).join("")}</div>
          <div class="goalbar"><span style="width:${Math.round(R.pct * 100)}%"></span></div>
          <p class="small muted">${R.next ? `${R.next.xp - R.xp} more XP to ${R.next.icon} ${R.next.name}. Finish lessons and projects to earn XP.` : "Top rank!"} This path runs from grade 3 all the way to contest coding.</p></div>
        <div class="card"><h3>📁 My projects</h3>${projects.length ? `<ul class="csa-list">${projects.map(p => `<li><button class="btn link" data-open="${K.esc(p.id)}">${p.icon} ${K.esc(p.title)}</button> <span class="small muted">${progressOf(p)}</span></li>`).join("")}</ul>` : `<p class="small muted">No projects yet.</p>`}
          <button class="btn small" data-branch="studio">🛠️ Start a project</button></div>
      </div></div>`);
    on("#home", "click", A().home);
    on("[data-open]", "click", e => openItem(e.currentTarget.dataset.open));
    on("[data-branch]", "click", e => branch(e.currentTarget.dataset.branch));
    on("[data-rec]", "click", () => rec.go());
    A().logEv("csa-hub", { s: "cs" });
  }

  /* what to do next: an open project's missing skill → the newest open item → the next ready lesson */
  function recommend() {
    const proj = items().filter(i => i.branch === "studio" && i.status === "open").sort((a, b) => b.updatedAt - a.updatedAt)[0];
    if (proj && proj.data.tpl) {
      const need = (projTemplate(proj) || { needs: [] }).needs.map(lessonById).find(l => l && l.steps && !isDone(l.id));
      if (need) return { icon: branchById(need.branch).icon, label: need.title, why: `Your ${proj.title} needs it`, go: () => lesson(need, proj.id) };
    }
    const next = allLessons().find(l => l.steps && !isDone(l.id) && !lessonItem(l));
    if (next) return { icon: branchById(next.branch).icon, label: next.title, why: `${branchById(next.branch).name} · ${next.unit}`, go: () => lesson(next) };
    return null;
  }
  function openItem(id) {
    const it = st().items[id]; if (!it) return hub();
    if (id.startsWith("project:")) return studio(it);
    const l = lessonById(it.ref); return l ? lesson(l) : hub();
  }

  /* ================= Branch map ================= */
  function branch(bid) {
    const { render, on } = A(), b = branchById(bid);
    if (bid === "studio") return studioHome();
    if (b.launch) {
      render(`<div class="page narrow csa">${topbar(b.icon, b.name)}
        <div class="card"><p>${K.esc(b.about)}</p><div class="row"><button class="btn ghost" id="back">← Academy</button><button class="btn primary big" id="go">Start ${b.icon}</button></div></div></div>`);
      bindTop(); on("#back", "click", hub);
      on("#go", "click", () => K.app.startModule("cs", { kind: b.launch, subject: "cs" }));
      return;
    }
    const node = l => {
      const it = lessonItem(l), done = isDone(l.id), st2 = done ? "done" : it ? "open" : l.steps ? "ready" : "soon";
      return `<button class="csa-node ${st2}" ${l.steps ? `data-lesson="${l.id}"` : "disabled"} title="${st2 === "soon" ? "Coming soon" : ""}">
        <span class="dot">${done ? "✅" : it ? "▶" : l.steps ? "✨" : "🔒"}</span><span>${K.esc(l.title)}</span>${it && !done ? `<span class="small muted">${progressOf(it)}</span>` : ""}</button>`;
    };
    render(`<div class="page csa">${topbar(b.icon, b.name)}
      <p class="muted">${K.esc(b.tagline)}</p>
      ${b.soon ? `<div class="card"><h3>Coming soon</h3><ul>${b.soon.map(s => `<li>${K.esc(s)}</li>`).join("")}</ul></div>` : ""}
      ${units(b).map(u => `<div class="card csa-unit" style="--c:${b.color}"><h3>${K.esc(u.title)}</h3><div class="csa-nodes">${u.lessons.map(node).join("")}</div></div>`).join("")}
      ${b.extra ? `<button class="btn" id="extra">${K.esc(b.extra.label)}</button>` : ""}
      <div class="row"><button class="btn ghost" id="back">← Academy</button></div></div>`);
    bindTop(); on("#back", "click", hub);
    on("[data-lesson]", "click", e => lesson(lessonById(e.currentTarget.dataset.lesson)));
    on("#extra", "click", () => K.app.startModule("cs", { kind: b.extra.launch, subject: "cs" }));
  }

  /* ================= Lesson runner ================= */
  function lesson(l, returnTo) {
    const it = lessonItem(l, true);
    if (returnTo) it.data.returnTo = returnTo;
    if (it.status === "done" && it.step >= l.steps.length) it.step = 0;     // revisit from the top
    it.data.s = it.data.s || {};
    touch(it); working(it);
    showStep(l, it);
  }
  function showStep(l, it) {
    const { render, on, $ } = A(), b = branchById(l.branch);
    if (it.step >= l.steps.length) return lessonDone(l, it);
    const i = it.step, s = l.steps[i], sd = it.data.s[i] = it.data.s[i] || {};
    const dots = l.steps.map((x, j) => `<button class="sdot ${j === i ? "cur" : it.data.s[j] && it.data.s[j].done ? "ok" : ""}" ${j <= Math.max(i, maxReached(it)) ? `data-goto="${j}"` : "disabled"} title="${K.esc(x.title)}"></button>`).join("");
    render(`<div class="page narrow csa">${topbar(b.icon, l.title, `<span class="sdots">${dots}</span>`)}
      <div class="card lesson csa-step"><h2>${K.esc(s.title)}</h2><div id="body"></div>
      <div class="row"><button class="btn ghost" id="prev" ${i === 0 ? "disabled" : ""}>← Back</button><button class="btn primary big" id="next" ${sd.done || s.kind === "read" || s.kind === "trace" ? "" : "disabled"}>${i + 1 === l.steps.length ? "Finish ✅" : "Next →"}</button></div></div></div>`);
    bindTop();
    const ready = () => { sd.done = true; touch(it); const n = $("#next"); if (n) n.disabled = false; };
    on("[data-goto]", "click", e => { it.step = +e.currentTarget.dataset.goto; touch(it); showStep(l, it); });
    on("#prev", "click", () => { it.step = Math.max(0, i - 1); touch(it); showStep(l, it); });
    on("#next", "click", () => { if (s.kind === "read" || s.kind === "trace") sd.done = true; it.data.max = Math.max(maxReached(it), i + 1); it.step = i + 1; touch(it); showStep(l, it); });
    const body = $("#body");
    STEPS[s.kind](body, s, sd, it, ready);
  }
  const maxReached = it => it.data.max || 0;

  function lessonDone(l, it) {
    const { render, on } = A(), first = it.status !== "done";
    if (first) { it.status = "done"; it.doneAt = Date.now(); award(it, 5); A().logEv("csa-done", { s: "cs", id: l.id, stars: it.stars }); }
    const back = it.data.returnTo && st().items[it.data.returnTo];
    working(null);
    render(`<div class="page narrow csa"><div class="card results">
      <div class="big-emoji">🎉</div><h2>${K.esc(l.title)}: done!</h2>
      <p class="bigstars">${it.stars} ⭐</p>${first ? `<p class="small muted">Includes a +5 ⭐ finishing bonus and +3 XP toward your next rank.</p>` : ""}
      <div class="row">${back ? `<button class="btn primary big" id="proj">${back.icon} Back to your ${K.esc(back.title)}</button>` : ""}
        <button class="btn ${back ? "" : "primary big"}" id="hub">Back to the Academy</button></div></div></div>`);
    on("#hub", "click", hub);
    on("#proj", "click", () => studio(back));
  }

  /* ---------------- step screens ---------------- */
  const STEPS = {
    read(body, s) { body.innerHTML = `<div class="lesson-body">${s.html}</div>`; },

    trace(body, s, sd) {
      const lines = s.code.split("\n");
      body.innerHTML = `<p>${K.esc(s.intro)}</p>
        <div class="tracer"><ol class="tcode">${lines.map((t, n) => `<li data-ln="${n + 1}"><code>${K.esc(t) || " "}</code></li>`).join("")}</ol>
          <div class="tside"><h4>📦 Memory</h4><div class="tvars" id="tvars"><span class="muted small">(empty)</span></div>
            <h4>🖥️ Output</h4><pre class="pyout" id="tout"></pre></div></div>
        <p class="tnote" id="tnote">Press ▶ Step to start.</p>
        <div class="row tctl"><button class="btn small" id="t0">⏮</button><button class="btn small" id="tb">◀ Back</button><button class="btn primary" id="tf">▶ Step</button><button class="btn small" id="tp">⏩ Play</button><span class="small muted" id="tcount"></span></div>`;
      const { $, on } = A();
      let steps = null, pos = -1, iv = null;
      const show = () => {
        if (!$("#tvars")) { clearInterval(iv); return; }
        A().$$(".tcode li").forEach(li => li.classList.remove("cur"));
        if (pos < 0) { $("#tvars").innerHTML = `<span class="muted small">(empty)</span>`; $("#tout").textContent = ""; $("#tnote").textContent = "Press ▶ Step to start."; $("#tcount").textContent = ""; return; }
        const st2 = steps[pos], prev = pos > 0 ? steps[pos - 1].vars : {};
        const li = app().querySelector(`.tcode li[data-ln="${st2.line}"]`); if (li) li.classList.add("cur");
        $("#tvars").innerHTML = Object.keys(st2.vars).length ? Object.entries(st2.vars).map(([k, v]) => `<span class="tbox ${prev[k] !== v ? "chg" : ""}"><small>${K.esc(k)}</small><b>${K.esc(v)}</b></span>`).join("") : `<span class="muted small">(empty)</span>`;
        $("#tout").textContent = st2.out;
        $("#tnote").innerHTML = st2.ret ? `↩ The function sends back <b>${K.esc(st2.ret)}</b>.` : `Line ${st2.line} ran. ${K.esc((s.notes || {})[st2.line] || "")}`;
        $("#tcount").textContent = `Step ${pos + 1} of ${steps.length}`;
        if (pos === steps.length - 1) { $("#tnote").innerHTML += " <b>🏁 The program is finished.</b>"; sd.done = true; }
      };
      const load = async () => {
        if (steps) return true;
        $("#tnote").textContent = K.cs.pyReady() ? "Running…" : "⏳ Starting Python (the first time takes a little while)…";
        const m = await K.cs.pyCall({ code: s.code, trace: true });
        if (!$("#tnote")) return false;
        if (m.timeout || !m.steps) { $("#tnote").textContent = "😕 Couldn't run the program. Check the internet connection and try again."; return false; }
        steps = m.steps; return true;
      };
      const step = async d => { if (!(await load())) return; pos = Math.max(-1, Math.min(steps.length - 1, pos + d)); show(); };
      on("#tf", "click", () => step(1));
      on("#tb", "click", () => step(-1));
      on("#t0", "click", () => { pos = -1; show(); });
      on("#tp", "click", async e => {
        const btn = e.currentTarget;
        if (iv) { clearInterval(iv); iv = null; btn.textContent = "⏩ Play"; return; }
        if (!(await load())) return;
        if (pos >= steps.length - 1) pos = -1;
        btn.textContent = "⏸ Stop";
        iv = setInterval(() => { if (!$("#tvars") || pos >= steps.length - 1) { clearInterval(iv); iv = null; if ($("#tp")) $("#tp").textContent = "⏩ Play"; return; } pos++; show(); }, 1100);
      });
      K.cs.warmPython();
    },

    predict(body, s, sd, it, ready) {
      const { $, on } = A();
      const draw = () => {
        body.innerHTML = `<p>${K.esc(s.question)}</p><pre class="code">${K.esc(s.code)}</pre>
          ${sd.pick == null ? `<p class="small"><b>Bet your stars:</b> how sure are you? Win the bet if you're right (no stars lost if you're wrong).</p>
            <div class="row bets" style="justify-content:flex-start">${[1, 2, 3].map(n => `<button class="btn small ${sd.bet === n ? "primary" : ""}" data-bet="${n}">${"⭐".repeat(n)} ${["Maybe", "Pretty sure", "Totally sure"][n - 1]}</button>`).join("")}</div>` : ""}
          <div class="choices">${s.choices.map((c, j) => `<button class="choice ${sd.pick == null ? "" : j === s.answer ? "right" : j === sd.pick ? "wrong" : ""}" data-pick="${j}" ${sd.pick == null && sd.bet ? "" : "disabled"}><span class="letter">${"ABCD"[j]}</span><pre class="code small">${K.esc(c)}</pre></button>`).join("")}</div>
          ${sd.pick == null ? (sd.bet ? "" : `<p class="small muted">Pick a bet first.</p>`) : `<div class="feedback ${sd.pick === s.answer ? "good" : "bad"}"><h3>${sd.pick === s.answer ? `🎉 Right! You won your bet: +${sd.bet} ⭐` : "Not this time. Here's why:"}</h3><p>${s.explain}</p>
            <button class="btn small" id="runit">▶ Run it to check</button><pre class="pyout" id="out"></pre></div>`}`;
        on("[data-bet]", "click", e => { sd.bet = +e.currentTarget.dataset.bet; touch(it); draw(); });
        on("[data-pick]", "click", e => {
          sd.pick = +e.currentTarget.dataset.pick;
          if (sd.pick === s.answer) award(it, sd.bet); else touch(it);
          A().logEv("csa-predict", { s: "cs", ok: sd.pick === s.answer, bet: sd.bet });
          ready(); draw();
        });
        on("#runit", "click", async () => { $("#out").textContent = "Running…"; const m = await K.cs.pyCall({ code: s.code, stdin: "" }); if ($("#out")) $("#out").textContent = m.stdout || m.error || ""; });
      };
      K.cs.warmPython(); draw();
    },

    fix(body, s, sd, it, ready) { codeTask(body, s, sd, it, ready, true); },
    write(body, s, sd, it, ready) { codeTask(body, s, sd, it, ready, false); },

    quiz(body, s, sd, it, ready) {
      sd.ans = sd.ans || {};
      const draw = () => {
        body.innerHTML = s.qs.map((q, n) => {
          const a = sd.ans[n];
          return `<div class="csa-q"><p><b>${n + 1}.</b> ${q.q}</p>${q.code ? `<pre class="code small">${K.esc(q.code)}</pre>` : ""}
            <div class="choices inline">${q.choices.map((c, j) => `<button class="choice ${a == null ? "" : j === q.answer ? "right" : j === a ? "wrong" : ""}" data-q="${n}" data-a="${j}" ${a == null ? "" : "disabled"}>${K.esc(c)}</button>`).join("")}</div>
            ${a == null ? "" : `<p class="small ${a === q.answer ? "ok-text" : ""}">${a === q.answer ? "✅ +1 ⭐ " : "💡 "}${q.explain}</p>`}</div>`;
        }).join("");
        A().on("[data-q]", "click", e => {
          const n = +e.currentTarget.dataset.q, j = +e.currentTarget.dataset.a;
          sd.ans[n] = j; if (j === s.qs[n].answer) award(it, 1); else touch(it);
          if (Object.keys(sd.ans).length === s.qs.length) ready();
          draw();
        });
      };
      draw();
    },

    mcq(body, s, sd, it, ready) {
      const draw = () => {
        body.innerHTML = `<p>${s.story}</p>${s.visual ? `<div class="pz-visual">${s.visual}</div>` : ""}<p><b>${s.q}</b></p>
          <div class="choices inline">${s.choices.map((c, j) => `<button class="choice ${sd.pick == null ? "" : j === s.answer ? "right" : j === sd.pick ? "wrong" : ""}" data-pick="${j}" ${sd.pick == null ? "" : "disabled"}>${K.esc(c)}</button>`).join("")}</div>
          ${sd.pick == null ? "" : `<div class="feedback ${sd.pick === s.answer ? "good" : "bad"}"><h3>${sd.pick === s.answer ? "🎉 Yes! +2 ⭐" : "Not quite."}</h3><p>${s.explain}</p></div>
            <div class="callout big-idea">🔬 <b>The CS idea inside:</b> ${s.idea}</div>`}`;
        A().on("[data-pick]", "click", e => {
          sd.pick = +e.currentTarget.dataset.pick;
          if (sd.pick === s.answer) award(it, 2); else touch(it);
          ready(); draw();
        });
      };
      draw();
    },

    bits(body, s, sd, it, ready) {
      sd.on = sd.on || s.bulbs.map(() => false); sd.t = sd.t || 0;
      const draw = () => {
        const val = s.bulbs.reduce((a, v, j) => a + (sd.on[j] ? v : 0), 0), target = s.targets[sd.t];
        body.innerHTML = `<p>${K.esc(s.intro)}</p>
          ${target != null ? `<p class="bits-target">Make <b>${target}</b> <span class="small muted">(${sd.t + 1} of ${s.targets.length})</span></p>` : `<div class="feedback good"><h3>🎉 You made them all!</h3></div>`}
          <div class="bits">${s.bulbs.map((v, j) => `<button class="bulb ${sd.on[j] ? "on" : ""}" data-b="${j}" aria-pressed="${sd.on[j]}"><span class="glow">💡</span><b>${v}</b><small>${sd.on[j] ? "1" : "0"}</small></button>`).join("")}</div>
          <p class="bits-sum">Binary <code>${sd.on.map(x => x ? 1 : 0).join("")}</code> = ${s.bulbs.filter((v, j) => sd.on[j]).join(" + ") || "0"} = <b>${val}</b></p>`;
        A().on("[data-b]", "click", e => {
          if (target == null) return;
          const j = +e.currentTarget.dataset.b; sd.on[j] = !sd.on[j];
          const v2 = s.bulbs.reduce((a, v, q) => a + (sd.on[q] ? v : 0), 0);
          if (v2 === target) { award(it, 1); A().toast(`✅ ${target}! +1 ⭐`); sd.t++; sd.on = s.bulbs.map(() => false); if (sd.t >= s.targets.length) ready(); }
          touch(it); draw();
        });
      };
      draw();
    },
  };
  const app = () => document.getElementById("app");

  function codeTask(body, s, sd, it, ready, isFix) {
    const { $, on } = A();
    body.innerHTML = `${isFix ? `<p>${s.intro}</p><p class="bugs">${"🐛".repeat(s.bugs || 1)}</p>` : s.prompt}${editorHTML(sd.code != null ? sd.code : (isFix ? s.code : s.starter))}`;
    bindEditor(v => { sd.code = v; touch(it); });
    if (sd.done) $("#res").innerHTML = `<div class="feedback good"><h3>${isFix ? "🐛 Bugs squashed!" : "🎉 It works!"}</h3><p>${s.explain}</p></div>`;
    on("#hint", "click", () => { $("#res").innerHTML = `<div class="callout hint">💡 ${s.hint}</div>`; });
    on("#sol", "click", () => { $("#res").innerHTML = `<div class="explain"><h4>One way to do it</h4><pre class="code">${K.esc(s.solution)}</pre><p>${s.explain}</p></div>`; ready(); });
    on("#check", "click", async () => {
      $("#check").disabled = true; $("#res").innerHTML = `<p class="muted">Checking…</p>`;
      const r = await checkCode($("#code").value, s.tests);
      if (!$("#check")) return;
      $("#check").disabled = false;
      sd.tries = (sd.tries || 0) + 1;
      if (r.ok) {
        const first = !sd.passed; sd.passed = true;
        if (first) award(it, isFix ? 3 : 5);
        $("#res").innerHTML = `<div class="feedback good"><h3>${isFix ? "🐛 Bugs squashed!" : "🎉 All tests passed!"}${first ? ` +${isFix ? 3 : 5} ⭐` : ""}</h3><p>${s.explain}</p></div>`;
        A().logEv("csa-code", { s: "cs", ok: true, tries: sd.tries, fix: isFix });
        ready();
      } else {
        $("#res").innerHTML = r.html; touch(it);
        if (sd.tries >= 3) $("#sol").classList.remove("hidden");
      }
    });
  }

  /* ================= 🛠️ Project Studio ================= */
  const STUDIO = [["💭", "Dream it"], ["🙋", "Who & why"], ["📋", "Version 1, 2, Dream"], ["🧩", "Parts list"], ["✅", "Test first"], ["🔨", "Build"]];
  const LATER = [["🔍", "Debug"], ["🎮", "Playtest"], ["🚀", "Version 2"]];
  const templates = () => younger() ? C().projects.younger.concat(extra.projects.filter(t => t.age === "younger")) : C().projects.older.concat(extra.projects.filter(t => t.age === "older"));
  const projTemplate = p => C().projects.older.concat(C().projects.younger, extra.projects).find(t => t.id === p.data.tpl);

  function studioHome() {
    const { render, on } = A(), b = branchById("studio");
    const mine = items().filter(i => i.branch === "studio").sort((a, c) => c.updatedAt - a.updatedAt);
    render(`<div class="page csa">${topbar(b.icon, b.name)}
      <p class="muted">${K.esc(b.tagline)} Every project goes through the same steps real software teams use:</p>
      <div class="loop">${STUDIO.concat(LATER).map(([i, n]) => `<span>${i} ${n}</span>`).join("<b>→</b>")}</div>
      ${mine.length ? `<div class="card"><h3>📁 My projects</h3><div class="csa-conts">${mine.map(p => `<button class="csa-cont" data-open="${K.esc(p.id)}" style="--c:${b.color}"><span class="ic">${p.icon}</span><span class="tx"><b>${K.esc(p.title)}</b><span class="small">${progressOf(p)}</span><span class="small muted">${ago(p.updatedAt)}</span></span><span class="go">▶</span></button>`).join("")}</div></div>` : ""}
      <div class="row"><button class="btn ghost" id="back">← Academy</button><button class="btn primary big" id="new">➕ Start a new project</button></div></div>`);
    bindTop(); on("#back", "click", hub);
    on("[data-open]", "click", e => openItem(e.currentTarget.dataset.open));
    on("#new", "click", () => {
      const id = "project:" + K.uid();
      const it = st().items[id] = { id, branch: "studio", ref: id, title: "New project", icon: "🛠️", status: "open", step: 0, data: {}, stars: 0, sec: 0, startedAt: Date.now(), updatedAt: Date.now() };
      A().logEv("csa-project-new", { s: "cs" }); touch(it); studio(it);
    });
  }

  function studio(p) {
    const { render, on, $ } = A(), b = branchById("studio"), d = p.data;
    working(p);
    const i = Math.min(p.step, STUDIO.length - 1), t = projTemplate(p);
    const bar = STUDIO.map(([ic, n], j) => `<button class="phase ${j === i ? "cur" : j < (d.max || 0) + 1 ? "ok" : ""}" ${j <= (d.max || 0) ? `data-ph="${j}"` : "disabled"}>${ic}<small>${n}</small></button>`).join("") +
      LATER.map(([ic, n]) => `<span class="phase later" title="Coming in the full version">${ic}<small>${n}</small></span>`).join("");
    render(`<div class="page narrow csa">${topbar(p.icon, p.title)}<div class="phases">${bar}</div>
      <div class="card lesson csa-step"><h2>${STUDIO[i][0]} ${STUDIO[i][1]}</h2><div id="body"></div>
      <div class="row"><button class="btn ghost" id="prev" ${i === 0 ? "disabled" : ""}>← Back</button><button class="btn primary big" id="next">${i === STUDIO.length - 1 ? "Save & go to the Academy" : "Next →"}</button></div></div></div>`);
    bindTop();
    const go = j => { p.step = j; d.max = Math.max(d.max || 0, j); touch(p); studio(p); };
    on("[data-ph]", "click", e => go(+e.currentTarget.dataset.ph));
    on("#prev", "click", () => go(i - 1));
    on("#next", "click", () => {
      const err = PHASES[i].check && PHASES[i].check(d);
      if (err) return A().toast(err);
      if (i === STUDIO.length - 1) { touch(p); return hub(); }
      if (!d.awarded || !d.awarded[i]) { d.awarded = d.awarded || {}; d.awarded[i] = true; award(p, 2); }
      go(i + 1);
    });
    PHASES[i].draw($("#body"), p, d, t);
  }
  const inp = (key, val, ph, cls = "") => `<input class="csa-in ${cls}" data-k="${key}" value="${K.esc(val || "")}" placeholder="${K.esc(ph || "")}" maxlength="120">`;
  function bindInputs(p, set) { A().$$(".csa-in").forEach(el => el.addEventListener("input", () => { set(el.dataset.k, el.value); touch(p); })); }

  const PHASES = [
    { // 💭 pick a project
      check: d => d.tpl ? "" : "Pick a project idea first.",
      draw(body, p, d) {
        body.innerHTML = `<p>What do you want to build? Pick one to start, or make up your own. You can change everything later.</p>
          <div class="csa-tpls">${templates().map(t => `<button class="csa-tpl ${d.tpl === t.id ? "sel" : ""}" data-t="${t.id}"><span class="ic">${t.icon}</span><b>${K.esc(t.title)}</b><span class="small">${K.esc(t.pitch)}</span></button>`).join("")}
            <button class="csa-tpl ${d.tpl === "own" ? "sel" : ""}" data-t="own"><span class="ic">💡</span><b>My own idea</b><span class="small">Anything you want. We'll shrink it down to a first version you can finish.</span></button></div>
          ${d.tpl === "own" ? `<label class="full">Name your project ${inp("ownTitle", d.ownTitle, "e.g. Minecraft fact finder")}</label><label class="full">What does it do? ${inp("ownPitch", d.ownPitch, "One sentence")}</label>` : ""}`;
        A().on("[data-t]", "click", e => {
          const id = e.currentTarget.dataset.t, t = templates().find(x => x.id === id);
          d.tpl = id;
          p.title = t ? t.title : (d.ownTitle || "My own idea"); p.icon = t ? t.icon : "💡";
          if (t) { d.features = t.features.map(f => ({ f, b: "" })); d.parts = t.parts.map(x => x.slice()); d.tests = t.tests.map(x => x.slice()); d.who = d.who || ["", "", ""]; }
          else { d.features = d.features || []; d.parts = d.parts || []; d.tests = d.tests || []; d.who = d.who || ["", "", ""]; }
          touch(p); studio(p);
        });
        bindInputs(p, (k, v) => { d[k] = v; if (k === "ownTitle") p.title = v || "My own idea"; });
      } },
    { // 🙋 user story
      check: d => (d.who || []).every(x => x && x.trim()) ? "" : "Fill in all three blanks.",
      draw(body, p, d, t) {
        d.who = d.who || ["", "", ""];
        const ex = t ? t.who : ["My family", "have fun", "it's boring when it rains"];
        body.innerHTML = `<p>Real software teams start with the <b>person</b> they're building for, not the code. Fill in the card:</p>
          <div class="story-card"><p><b>Who</b> is it for? ${inp("0", d.who[0], "e.g. " + ex[0])}</p>
            <p>They want to ${inp("1", d.who[1], "e.g. " + ex[1])}</p><p><b>because</b> ${inp("2", d.who[2], "e.g. " + ex[2])}</p></div>
          <p class="small muted">💡 This is called a <b>user story</b>. When you're stuck later, ask: "Does this help my person?"</p>`;
        bindInputs(p, (k, v) => { d.who[+k] = v; });
      } },
    { // 📋 MVP sorter
      check: d => { const v1 = (d.features || []).filter(f => f.b === "v1").length; return v1 < 1 ? "Put at least one idea in Version 1." : v1 > 4 ? "Version 1 has too much! Keep it to 4 or fewer, so you can finish it." : ""; },
      draw(body, p, d) {
        d.features = d.features || [];
        const B = [["v1", "🥇 Version 1", "The smallest version that still works and is fun"], ["v2", "🥈 Version 2", "Cool next things"], ["dream", "🌈 Dream version", "Someday!"]];
        const chip = (f, j) => `<span class="fchip ${f.b || "none"}">${K.esc(f.f)} <span class="fbtns">${B.map(([k, n]) => `<button class="${f.b === k ? "on" : ""}" data-f="${j}" data-b="${k}" title="${n}">${n.split(" ")[0]}</button>`).join("")}<button data-del="${j}" title="Remove">✕</button></span></span>`;
        body.innerHTML = `<p>Sort every idea into a box. The secret of finishing projects: <b>Version 1 is tiny.</b> Pros call it the <b>MVP</b> (minimum viable product).</p>
          <div class="mvp">${B.map(([k, n, h]) => `<div class="mvp-col ${k}"><h4>${n}</h4><p class="small muted">${h}</p>${d.features.map((f, j) => f.b === k ? chip(f, j) : "").join("") || `<p class="small muted">(empty)</p>`}</div>`).join("")}</div>
          ${d.features.some(f => !f.b) ? `<h4>Ideas to sort</h4><div class="unsorted">${d.features.map((f, j) => f.b ? "" : chip(f, j)).join("")}</div>` : ""}
          <div class="row" style="justify-content:flex-start"><input class="csa-in" id="newf" placeholder="Add your own idea" maxlength="60"><button class="btn small" id="addf">➕ Add</button></div>`;
        const { on, $ } = A();
        on("[data-f]", "click", e => { const f = d.features[+e.currentTarget.dataset.f], k = e.currentTarget.dataset.b; f.b = f.b === k ? "" : k; touch(p); this.draw(body, p, d); });
        on("[data-del]", "click", e => { d.features.splice(+e.currentTarget.dataset.del, 1); touch(p); this.draw(body, p, d); });
        const add = () => { const v = $("#newf").value.trim(); if (!v) return; d.features.push({ f: v, b: "" }); touch(p); this.draw(body, p, d); };
        on("#addf", "click", add); $("#newf").addEventListener("keydown", e => { if (e.key === "Enter") add(); });
      } },
    { // 🧩 parts
      check: d => (d.parts || []).filter(x => x[0].trim()).length ? "" : "List at least one part.",
      draw(body, p, d) {
        d.parts = d.parts || [];
        body.innerHTML = `<p>Big programs are built from small <b>parts</b>. Each part does <b>one job</b>. In Python, each part will become a <b>function</b>.</p>
          <div class="parts">${d.parts.map((x, j) => `<div class="part">🧩 ${inp(j + ".0", x[0], "part_name", "pname")} <span>→</span> ${inp(j + ".1", x[1], "its one job")}<button class="btn small ghost" data-del="${j}">✕</button></div>`).join("")}</div>
          <button class="btn small" id="addp">➕ Add a part</button>
          <p class="small muted">💡 Thinking in parts is what <b>software architects</b> do. Each part can be built and tested on its own.</p>`;
        bindInputs(p, (k, v) => { const [j, c] = k.split(".").map(Number); d.parts[j][c] = v; });
        A().on("[data-del]", "click", e => { d.parts.splice(+e.currentTarget.dataset.del, 1); touch(p); this.draw(body, p, d); });
        A().on("#addp", "click", () => { d.parts.push(["", ""]); touch(p); this.draw(body, p, d); });
      } },
    { // ✅ tests first
      check: d => (d.tests || []).filter(x => x[0].trim() && x[1].trim()).length >= 2 ? "" : "Write at least 2 test cards.",
      draw(body, p, d) {
        d.tests = d.tests || [];
        body.innerHTML = `<p>Before building, decide what <b>"working"</b> means. Write test cards: what should happen in each situation? Include a tricky one!</p>
          <div class="tests-cards">${d.tests.map((x, j) => `<div class="tcard"><span>✅ When</span>${inp(j + ".0", x[0], "something happens")}<span>it should</span>${inp(j + ".1", x[1], "what the program does")}<button class="btn small ghost" data-del="${j}">✕</button></div>`).join("")}</div>
          <button class="btn small" id="addt">➕ Add a test card</button>
          <p class="small muted">💡 Pros write tests first so they know when they're done, and so they notice when something breaks later.</p>`;
        bindInputs(p, (k, v) => { const [j, c] = k.split(".").map(Number); d.tests[j][c] = v; });
        A().on("[data-del]", "click", e => { d.tests.splice(+e.currentTarget.dataset.del, 1); touch(p); this.draw(body, p, d); });
        A().on("#addt", "click", () => { d.tests.push(["", ""]); touch(p); this.draw(body, p, d); });
      } },
    { // 🔨 build
      draw(body, p, d, t) {
        const needs = (t ? t.needs : ["py-5-1"]).map(lessonById).filter(Boolean);
        const v1 = (d.features || []).filter(f => f.b === "v1");
        body.innerHTML = `<div class="build-sum"><p>🎯 <b>${K.esc(p.title)}</b> for <b>${K.esc((d.who || [])[0] || "…")}</b></p>
            <p class="small">🥇 Version 1: ${v1.map(f => K.esc(f.f)).join(" · ") || "—"}</p></div>
          <h4>📚 Skills this project needs</h4>
          <div class="csa-nodes">${needs.map(l => `<button class="csa-node ${isDone(l.id) ? "done" : l.steps ? "ready" : "soon"}" ${l.steps ? `data-need="${l.id}"` : "disabled"}><span class="dot">${isDone(l.id) ? "✅" : l.steps ? "✨" : "🔒"}</span><span>${K.esc(l.title)}</span><span class="small muted">${branchById(l.branch).icon} ${K.esc(l.unit)}</span></button>`).join("")}</div>
          <p class="small muted">Lessons open right here and bring you back to your project when you finish.</p>
          <h4>💻 Build space</h4><p class="small">Try out pieces of your program here. It's saved with your project.</p>
          ${editorHTML(d.code != null ? d.code : `# ${p.title}: Version 1\n`, { check: false, rows: 8 })}`;
        bindEditor(v => { d.code = v; touch(p); });
        A().on("[data-need]", "click", e => lesson(lessonById(e.currentTarget.dataset.need), p.id));
      } },
  ];

  return { enabledFor, hub, openItem, branch, lesson, rank, xp };
})();
