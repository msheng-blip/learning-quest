/* UI: login, kid home, quiz → results → review → teach → practice → climb, summary, parent view. */
(function () {
  const app = document.getElementById("app");
  const E = K.engine;
  const UI = { kidId: null, sel: null, parentTab: null, parentSubject: "math", parentFilter: "all" };

  const kid = () => K.state.settings.kids.find(k => k.id === UI.kidId);
  const kd = () => K.kidData(K.state, UI.kidId);
  const $ = s => app.querySelector(s);
  const $$ = s => [...app.querySelectorAll(s)];
  const on = (sel, ev, fn) => $$(sel).forEach(el => el.addEventListener(ev, fn));
  function render(html) { try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} if (K.tutor) K.tutor.close(); UI.chatCtx = null; app.innerHTML = html; window.scrollTo(0, 0); }
  const FRAMED = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
  /* In-page replacements for alert/confirm (blocked in some embedded viewers). */
  function toast(msg) {
    const t = document.createElement("div"); t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
  }
  function ask(msg, yes = "Yes") {
    return new Promise(res => {
      const o = document.createElement("div"); o.className = "modal";
      o.innerHTML = `<div class="card"><p>${K.esc(msg)}</p><div class="row"><button class="btn ghost" data-a="0">Cancel</button><button class="btn primary" data-a="1">${K.esc(yes)}</button></div></div>`;
      o.addEventListener("click", e => { const a = e.target.dataset && e.target.dataset.a; if (a != null) { o.remove(); res(a === "1"); } });
      document.body.appendChild(o);
    });
  }
  const strip = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/\{\{\s*(-?\d+)?\s*(-?\d+)\/(\d+)\s*\}\}/g, (m, w, n, d) => (w ? w + " " : "") + n + "/" + d).replace(/\s+/g, " ").trim();
  const fmtDate = t => new Date(t).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  const gradeName = g => g === 0 ? "K" : "Grade " + g;
  const skillName = (subject, id) => { const s = KIDS_BANK.skill(subject, id); return s ? s.name : id; };

  function loading(msg) {
    render(`<div class="center-screen"><div class="spinner"></div><p class="muted">${K.esc(msg)}</p></div>`);
  }
  function errorScreen(msg, back) {
    render(`<div class="center-screen"><div class="big-emoji">😕</div><p>${K.esc(msg)}</p><button class="btn primary" id="back">OK</button></div>`);
    on("#back", "click", back);
  }

  /* ================= cloud sync badge ================= */
  function syncBadge() {
    if (!K.sync.enabled()) return "";
    const s = K.sync.status;
    const label = s.state === "ok" ? "☁️ Saved" : s.state === "syncing" ? "☁️ Saving…" : s.state === "error" ? "⚠️ Not saved to cloud" : "☁️";
    return `<span class="sync-badge ${s.state}" id="syncbadge" title="${K.esc(s.msg || "")}">${label}</span>`;
  }
  K.onSyncStatus = () => { const b = document.getElementById("syncbadge"); if (b) b.outerHTML = syncBadge(); const r = document.getElementById("cloudres"); if (r) r.innerHTML = cloudStatusText(); };
  function cloudStatusText() {
    const s = K.sync.status;
    if (!K.sync.enabled()) return "Cloud sync is off on this device.";
    if (s.state === "ok") return `✅ Synced ${new Date(s.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`;
    if (s.state === "syncing") return "⏳ Syncing…";
    if (s.state === "error") return "❌ " + K.esc(s.msg);
    return "";
  }

  /* ================= PIN pad ================= */
  function pinPad({ title, avatar, onOk, onCancel }) {
    let pin = "";
    const draw = (shake) => {
      render(`<div class="center-screen pin-screen">
        ${avatar ? `<div class="big-emoji">${avatar}</div>` : ""}
        <h2>${K.esc(title)}</h2>
        <div class="pin-dots ${shake ? "shake" : ""}">${[0, 1, 2, 3].map(i => `<span class="${i < pin.length ? "on" : ""}"></span>`).join("")}</div>
        <div class="pinpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "⌫"].map(k => k === "" ? "<span></span>" : `<button class="key" data-k="${k}">${k}</button>`).join("")}</div>
        <button class="btn link" id="cancel">← Back</button></div>`);
      on(".key", "click", e => press(e.currentTarget.dataset.k));
      on("#cancel", "click", onCancel);
    };
    const press = k => {
      if (k === "⌫") pin = pin.slice(0, -1);
      else if (pin.length < 4) pin += k;
      if (pin.length === 4) {
        if (onOk(pin)) return;
        pin = ""; draw(true); return;
      }
      draw(false);
    };
    draw(false);
  }

  /* ================= Login ================= */
  function login() {
    UI.kidId = null;
    const kids = K.state.settings.kids;
    render(`<div class="login">
      <h1 class="brand">Learning Quest <span>✨</span></h1>
      <p class="muted">Who's learning today?</p>
      <div class="kid-cards">${kids.map(k => `<button class="kid-card" data-kid="${k.id}">
        <span class="avatar">${k.avatar}</span><span class="name">${K.esc(k.name)}</span><span class="sub">${gradeName(k.grade)}</span></button>`).join("")}</div>
      <button class="btn link" id="parent">👪 Parent view</button>
    </div>`);
    on(".kid-card", "click", e => {
      const k = kids.find(x => x.id === e.currentTarget.dataset.kid);
      pinPad({
        title: `Hi ${k.name}! Enter your PIN`, avatar: k.avatar, onCancel: login,
        onOk: p => {
          if (p !== String(k.pin)) return false;
          UI.kidId = k.id;
          if (K.sync.enabled()) {
            loading("Getting your latest progress…");
            Promise.race([K.sync.now(), new Promise(r => setTimeout(r, 8000))]).finally(home);
          } else home();
          return true;
        },
      });
    });
    on("#parent", "click", () => pinPad({
      title: "Parent PIN", avatar: "👪", onCancel: login,
      onOk: p => { if (p !== String(K.state.settings.parentPin)) return false; UI.parentTab = K.state.settings.kids[0].id; parent(); return true; },
    }));
  }

  /* ================= Kid home ================= */
  function home() {
    const k = kid(), d = kd();
    const cards = Object.entries(K.SUBJECTS).map(([sid, s]) => {
      const act = E.activeSession(d, sid);
      const stats = Object.values(K.skillStats(d, sid));
      const strong = stats.filter(x => x.status === "strong" || x.status === "improved").length;
      const needs = stats.filter(x => x.status === "needs").length;
      return `<button class="subject-card" data-subject="${sid}" style="--c:${s.color}">
        <span class="icon">${s.icon}</span><span class="title">${s.name}</span>
        <span class="meta">${act ? `<b class="pill">▶ Continue (${gradeName(act.rounds[act.roundIdx].grade)})</b>` : "Start a new mission"}</span>
        <span class="meta small">Level: ${gradeName(K.state.settings.autoLevel === false ? kid().subjects[sid].start : E.kidLevel(d, UI.kidId, sid))} · ${strong} skills strong${needs ? ` · ${needs} to work on` : ""}</span></button>
        ${!act && E.trainingSkills(d, UI.kidId, sid).length ? `<button class="btn train-btn" data-train="${sid}" style="--c:${s.color}">${E.dueReviews(d, sid).length ? `🔁 ${E.dueReviews(d, sid).length} review${E.dueReviews(d, sid).length > 1 ? "s" : ""} due · ` : ""}🎯 Train my weak spots</button>` : ""}`;
    }).join("");
    render(`<div class="page">
      <header class="kidbar"><span class="who"><span class="avatar sm">${k.avatar}</span> ${K.esc(k.name)}</span>
        <span class="stars">⭐ ${d.stars}</span>${syncBadge()}<button class="btn small ghost" id="logout">Log out</button></header>
      <h2 class="greet">What do you want to work on?</h2>
      <div class="subject-cards">${cards}</div>
    </div>`);
    on("#logout", "click", login);
    on(".subject-card", "click", e => openSubject(e.currentTarget.dataset.subject));
    on("[data-train]", "click", e => {
      const subject = e.currentTarget.dataset.train;
      const skills = E.trainingSkills(d, UI.kidId, subject);
      render(`<div class="page narrow"><div class="card mission">
        <div class="big-emoji">🎯</div><h2>Training time!</h2>
        <p>Let's practice ${skills.length} skill${skills.length > 1 ? "s" : ""} you're still working on:</p>
        <ul class="skill-list">${skills.map(s2 => `<li>${K.esc(skillName(subject, s2))}</li>`).join("")}</ul>
        <p class="muted small">Reviews are a quick check. New skills get the full path: warm-up, lesson, worked examples, try it together, then practice until you get ${K.state.settings.masteryStreak || 3} in a row.</p>
        <div class="row"><button class="btn ghost" id="back">← Back</button><button class="btn primary big" id="go">Let's train! 💪</button></div>
      </div></div>`);
      on("#back", "click", home);
      on("#go", "click", () => { const s2 = E.newTrainSession(d, UI.kidId, subject, skills); s2.starsStart = d.stars; K.save(); run(s2); });
    });
  }

  function openSubject(subject) {
    const d = kd();
    const act = E.activeSession(d, subject);
    if (act) return run(act);
    const cfg = kid().subjects[subject];
    if (!KIDS_BANK.grades(subject).length && !K.ai.ready()) return errorScreen("No questions are loaded for this subject yet.", home);
    const level = K.state.settings.autoLevel === false ? cfg.start : E.kidLevel(d, UI.kidId, subject);
    render(`<div class="page narrow">
      <div class="card mission">
        <div class="big-emoji">${K.SUBJECTS[subject].icon}</div>
        <h2>Today's ${K.SUBJECTS[subject].name} Mission</h2>
        ${K.state.settings.testMode === "classic" ? `<ol class="steps">
          <li><b>Check-up:</b> about ${K.state.settings.testLength} questions at ${gradeName(level)}${level > cfg.start ? " — your level! ⭐" : ""}. Do your best — no hints in this part!</li>
          <li><b>Learn:</b> we'll look at anything you missed and learn it together.</li>
          <li><b>Practice:</b> a few questions to lock it in.</li>
          <li><b>Level up:</b> try harder questions from the next grades! ⬆️</li>
        </ol>` : `<ol class="steps">
          <li><b>Explorer test:</b> in each area, the questions get harder — a grade at a time — until we find what's tricky for you. There's no set number of questions. No hints in this part!</li>
          <li><b>Learn:</b> we'll look at what you missed and learn it together.</li>
          <li><b>Practice:</b> a few questions to lock it in.</li>
        </ol>`}
        <p class="muted small">You can press Pause any time — your progress is saved.</p>
        <div class="row"><button class="btn ghost" id="back">← Back</button><button class="btn primary big" id="go">Start! 🚀</button></div>
      </div></div>`);
    on("#back", "click", home);
    on("#go", "click", () => {
      const s = E.newSession(d, UI.kidId, subject);
      s.starsStart = d.stars;
      K.save();
      run(s);
    });
  }

  /* ================= Session router ================= */
  function run(sess) {
    if (sess.status === "done") return summary(sess);
    const round = sess.rounds[sess.roundIdx];
    ({ quiz: quiz, results: results, review: review, teach: teach, next: nextLevel })[round.phase](sess);
  }

  function roundTitle(round) {
    if (round.kind === "train") return "Training 🎯";
    if (round.kind === "explore") return "Explorer test 🧭";
    return round.kind === "check" ? `${gradeName(round.grade)} Check-up` : `${gradeName(round.grade)} Challenge ⬆️`;
  }

  /* ================= Question rendering ================= */
  function questionHTML(item, { review } = {}) {
    const d = kd();
    const p = item.passage ? E.getPassage(d, item.passage) : null;
    const untrusted = !!item.ai;
    let answer = "";
    if (item.type === "mc" || item.type === "multi") {
      answer = `<div class="choices ${item.type}">${item.choices.map((c, i) => `<button class="choice" data-i="${i}" ${review ? "disabled" : ""}>
        <span class="letter">${item.type === "multi" ? "☐" : String.fromCharCode(65 + i)}</span><span class="ctext">${K.html(c, untrusted)}</span></button>`).join("")}</div>`;
      if (item.type === "multi" && !/select/i.test(item.stem)) answer = `<p class="muted small">Select all that apply.</p>` + answer;
    } else {
      answer = `<div class="numeric">
        <input id="numIn" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer" ${review ? "disabled" : ""}>
        ${review ? "" : `<div class="keypad">${["7", "8", "9", "/", "4", "5", "6", ".", "1", "2", "3", "−", "0", "space", "⌫"].map(k => `<button class="nkey ${k === "space" ? "wide" : ""}" data-k="${k}">${k === "space" ? "space (mixed #)" : k}</button>`).join("")}</div>`}
        <p class="muted small">Fractions like 3/4, mixed numbers like 2 1/2, or decimals.</p></div>`;
    }
    const q = `<div class="question"><div class="stem">${K.html(item.stem, untrusted)}</div>${answer}</div>`;
    if (!p) return `<div class="qwrap">${q}</div>`;
    const p2 = item.passage2 ? E.getPassage(d, item.passage2) : null;
    const one = x => `<h3>${K.esc(x.title)}</h3>${x.author && x.author !== "Original" ? `<p class="muted small">${K.esc(x.author)}</p>` : ""}<div class="ptext ${x.genre}">${K.html(x.html, !!x.ai)}</div>`;
    return `<div class="qwrap has-passage">
      <div class="passage">${one(p)}${p2 ? `<hr class="pair-sep"><p class="muted small">Passage 2</p>${one(p2)}` : ""}</div>
      ${q}</div>`;
  }

  function bindAnswer(item, onChange) {
    UI.sel = item.type === "multi" ? [] : null;
    if (item.type === "mc") {
      on(".choice", "click", e => {
        $$(".choice").forEach(b => b.classList.remove("selected"));
        e.currentTarget.classList.add("selected");
        UI.sel = +e.currentTarget.dataset.i; onChange();
      });
    } else if (item.type === "multi") {
      on(".choice", "click", e => {
        const i = +e.currentTarget.dataset.i;
        const b = e.currentTarget;
        if (UI.sel.includes(i)) { UI.sel = UI.sel.filter(x => x !== i); b.classList.remove("selected"); b.querySelector(".letter").textContent = "☐"; }
        else { UI.sel.push(i); b.classList.add("selected"); b.querySelector(".letter").textContent = "☑"; }
        onChange();
      });
    } else {
      const inp = $("#numIn");
      const upd = () => { UI.sel = inp.value.trim() || null; onChange(); };
      inp.addEventListener("input", upd);
      inp.addEventListener("keydown", e => { if (e.key === "Enter") { const s = $("#submit"); if (s && !s.disabled) s.click(); } });
      on(".nkey", "click", e => {
        const k = e.currentTarget.dataset.k;
        if (k === "⌫") inp.value = inp.value.slice(0, -1);
        else if (k === "space") inp.value += " ";
        else if (k === "−") inp.value += "-";
        else inp.value += k;
        upd();
      });
    }
  }

  function canSubmit(item) {
    if (UI.locked) return false;
    if (item.type === "multi") return UI.sel && UI.sel.length >= 1;
    if (item.type === "numeric") return UI.sel != null && K.parseNum(UI.sel) != null;
    return UI.sel != null;
  }

  /* Marks choices green/red and returns a feedback block. */
  function markAnswer(item, given) {
    if (item.type === "mc" || item.type === "multi") {
      const correct = item.type === "mc" ? [item.answer] : item.answer;
      const chosen = item.type === "mc" ? [given] : (given || []);
      $$(".choice").forEach(b => {
        const i = +b.dataset.i;
        b.disabled = true;
        if (correct.includes(i)) b.classList.add("right");
        else if (chosen.includes(i)) b.classList.add("wrong");
        if (chosen.includes(i)) b.classList.add("selected");
      });
    } else {
      const inp = $("#numIn");
      if (inp) { inp.value = given || ""; inp.disabled = true; inp.classList.add(K.isCorrect(item, given) ? "right" : "wrong"); }
      const kp = $(".keypad"); if (kp) kp.remove();
    }
  }

  function whyBlock(item, given) {
    const untrusted = !!item.ai;
    const parts = [];
    if (item.type === "mc" && item.why && item.why[given]) parts.push(K.html(item.why[given], untrusted));
    if (item.type === "multi" && item.why) {
      (given || []).filter(i => !item.answer.includes(i)).forEach(i => item.why[i] && parts.push(`<b>${K.html(item.choices[i], untrusted)}:</b> ${K.html(item.why[i], untrusted)}`));
      item.answer.filter(i => !(given || []).includes(i)).forEach(i => parts.push(`You missed <b>${K.html(item.choices[i], untrusted)}</b> — that one is also correct.`));
    }
    if (item.type === "numeric") parts.push(`You entered <b>${K.esc(given)}</b>, but the answer is <b>${K.html(K.correctText(item))}</b>.`);
    return parts.length ? `<div class="why"><h4>🤔 Why your answer isn't right</h4>${parts.map(p => `<p>${p}</p>`).join("")}</div>` : "";
  }

  function explainBlock(item) {
    return `<div class="explain"><h4>💡 How to solve it</h4>${K.html(item.explain, !!item.ai)}
      <p class="answer-line">Correct answer: <b>${K.html(K.correctText(item), !!item.ai)}</b></p></div>`;
  }

  /* ================= "Set it up first" + tutor chat ================= */
  function qPrep(sess, item, mode) {
    UI.locked = false; UI.setupStatus = null; UI.chatUsed = false;
    const upd = () => { const b = $("#submit"); if (b) b.disabled = !canSubmit(item); };
    K.setup.attach({ kd: kd(), item, subject: sess.subject, mode, root: app, onLock: l => { UI.locked = l; upd(); }, onDone: st => { UI.setupStatus = st; } });
    setChat(sess, item, mode === "test" ? "test" : "before");
  }
  const qMeta = () => ({ setup: UI.setupStatus, chat: UI.chatUsed });

  function tutorOn(mode) {
    const t = K.state.settings.tutor || {};
    return K.ai.ready() && t.enabled !== false && (mode !== "test" || t.inTests !== false);
  }
  function chatBtn() { return `<button class="btn small ghost" id="chat" title="Talk it through" aria-label="Talk it through" hidden>💬</button>`; }
  const talkBtn = () => UI.chatCtx ? `<button class="btn ghost" data-chat>💬 Talk it through</button>` : "";
  app.addEventListener("click", e => { if (e.target.closest && e.target.closest("#chat, [data-chat]") && UI.chatCtx) K.tutor.open(UI.chatCtx); });

  function itemContext(sess, item, mode, given) {
    const d = kd();
    const p = item.passage ? E.getPassage(d, item.passage) : null;
    const p2 = item.passage2 ? E.getPassage(d, item.passage2) : null;
    let c = "";
    if (p) c += `Passage "${p.title}":\n${strip(p.html).slice(0, 7000)}\n\n`;
    if (p2) c += `Passage 2 "${p2.title}":\n${strip(p2.html).slice(0, 5000)}\n\n`;
    c += `Question: ${strip(item.stem)}\n`;
    if (item.choices) c += `Choices: ${item.choices.map((x, i) => `(${String.fromCharCode(65 + i)}) ${strip(x)}`).join("  ")}\n`;
    const bm = KIDS_BANK.benchmark(sess.subject, item.standard);
    if (bm) c += `Benchmark: ${item.standard} - ${bm}\n`;
    const su = (d.aiSetups || {})[item.id];
    if (mode === "before") c += `\n(SECRET - never tell the student before they answer) Correct answer: ${strip(K.correctText(item))}. Solution notes: ${strip(item.explain).slice(0, 1200)}${su && su.applicable ? ` Correct setup: ${strip(su.choices[su.answer])}` : ""}\n`;
    if (mode === "after") {
      c += `\nStudent's answer: ${strip(K.answerText(item, given))} (${K.isCorrect(item, given) ? "correct" : "incorrect"})\nCorrect answer: ${strip(K.correctText(item))}\nSolution: ${strip(item.explain).slice(0, 1500)}\n`;
      if (item.type === "mc" && item.why && item.why[given]) c += `Why their choice is wrong: ${strip(item.why[given])}\n`;
    }
    return c;
  }
  function setChat(sess, item, mode, given) {
    const b = $("#chat");
    if (!tutorOn(mode)) { UI.chatCtx = null; K.tutor.close(); if (b) b.hidden = true; return; }
    const ela = sess.subject === "ela";
    const right = mode === "after" && K.isCorrect(item, given);
    const t = {
      test: ["This is a test question, so I can't help solve it, but I can explain what it's asking or what a word means. What's confusing?", ["What is this question asking?", "What does a word mean?"]],
      before: ["Hi! What part is tricky? Tell me what you're thinking so far.", ela ? ["What is this asking?", "Where in the passage should I look?", "What does a word mean?"] : ["Where do I start?", "What is this asking?", "Help me set it up"]],
      after: right ? ["Nice work! Can you tell me how you figured it out?", ["Why is that the answer?", "Explain it another way", "Give me one like it to try"]]
        : ["Let's figure it out together. What were you thinking when you chose your answer?", ["Why is my answer wrong?", "Explain it another way", "Give me one like it to try"]],
    }[mode];
    UI.chatCtx = {
      key: sess.id + "|" + item.id, kd: kd(), subject: sess.subject, sessId: sess.id, itemId: item.id, skill: item.skill, mode,
      gradeLabel: KIDS_BANK.gradeLabel(sess.subject, item.grade || K.gradeOf(item.standard) || 5),
      context: itemContext(sess, item, mode, given), opener: t[0], chips: t[1],
      onKidMessage: () => { if (mode !== "after") UI.chatUsed = true; },
    };
    if (b) b.hidden = false;
    K.tutor.update(UI.chatCtx);
  }
  function setLessonChat(sess, skill, key, text) {
    const b = $("#chat");
    if (!tutorOn("lesson")) { if (b) b.hidden = true; return; }
    UI.chatCtx = {
      key: sess.id + "|lesson|" + skill + "|" + key, kd: kd(), subject: sess.subject, sessId: sess.id, skill, mode: "lesson",
      gradeLabel: KIDS_BANK.gradeLabel(sess.subject, K.gradeOf(skill) || sess.rounds[sess.roundIdx].grade),
      context: `Skill: ${skillName(sess.subject, skill)} (${skill})\n${strip(text).slice(0, 6000)}`,
      opener: "Any questions about this? Ask me anything, or say \"quiz me\"!", chips: ["Explain it another way", "Give me an example", "Quiz me!"],
    };
    if (b) b.hidden = false;
  }

  /* Feedback after a checked question (warm-up, guided, practice). */
  function feedbackHTML(item, given, resp, goodTitle, badTitle, extra = "") {
    let note = "";
    if (resp.setup === "shown" && resp.ok) note = `<div class="callout">📝 Right answer! But we had to show you the setup, so this one doesn't count yet. Next time, set it up yourself first.</div>`;
    else if (resp.setup && resp.setup !== "shown" && !resp.ok) note = `<div class="callout hint">📝 Your setup was right ✅. The slip happened while calculating, so redo the math carefully, step by step.</div>`;
    if (resp.correct) return `<div class="feedback good"><h3>${goodTitle}</h3><details><summary>See the explanation</summary>${K.html(item.explain, !!item.ai)}</details></div>`;
    if (resp.ok) return `<div class="feedback bad"><h3>Right answer, but the setup needed help.</h3>${note}${explainBlock(item)}${extra}</div>`;
    return `<div class="feedback bad"><h3>${badTitle}</h3>${note}${whyBlock(item, given)}${explainBlock(item)}${extra}</div>`;
  }

  function pauseBtn() { return `<button class="btn small ghost" id="pause">⏸ Pause</button>`; }
  function bindPause() { on("#pause", "click", () => { K.save(); home(); }); }

  /* ================= Quiz ================= */
  async function quiz(sess) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    let id;
    try {
      if (!round.current && !KIDS_BANK.has(sess.subject, round.grade) && !round.aiPlan) loading(`Creating ${gradeName(round.grade)} questions just for you…`);
      id = await E.nextQuestion(sess, d);
    } catch (e) {
      return errorScreen("Couldn't create questions: " + e.message, () => { round.length = round.responses.length; round.phase = "results"; if (!round.length) { sess.rounds.pop(); sess.roundIdx--; sess.rounds[sess.roundIdx].phase = "next"; } K.save(); run(sess); });
    }
    if (!id) {
      if (round.phase === "quiz" && round.kind !== "explore") { round.phase = "results"; round.missedSkills = [...new Set(round.responses.filter(r => !r.correct).map(r => r.skill))]; K.save(); }
      return run(sess);
    }
    const item = E.getItem(d, id);
    const n = round.responses.length;
    let header;
    if (round.kind === "explore") {
      const sts = round.ex.strands, cur = sts.find(x => !x.done) || sts[sts.length - 1];
      const doneN = sts.filter(x => x.done).length;
      header = `<header class="topbar"><span class="rtitle">🧭 ${K.esc(cur.name)} · ${gradeName(cur.grade)}</span>
        <div class="progress" title="Areas finished"><div style="width:${(doneN / sts.length) * 100}%"></div></div>
        <span class="count">Area ${Math.min(doneN + 1, sts.length)} of ${sts.length} · Q${n + 1}</span>${chatBtn()}${speakBtn()}${pauseBtn()}</header>`;
    } else {
      header = `<header class="topbar"><span class="rtitle">${roundTitle(round)}</span>
        <div class="progress"><div style="width:${(n / round.length) * 100}%"></div></div>
        <span class="count">${n + 1} / ${round.length}</span>${chatBtn()}${speakBtn()}${pauseBtn()}</header>`;
    }
    render(`<div class="page quiz">
      ${header}
      ${questionHTML(item)}
      <div class="actions"><button class="btn primary big" id="submit" disabled>Submit ✓</button></div>
    </div>`);
    bindPause();
    bindAnswer(item, () => { $("#submit").disabled = !canSubmit(item); });
    qPrep(sess, item, "test");
    K.setup.prefetch(d, E.upcomingItems(sess, d, 6), sess.subject);
    on("#submit", "click", () => {
      if (!canSubmit(item)) return;
      E.answerQuiz(sess, d, UI.sel, qMeta());
      $("#submit").disabled = true;
      app.querySelector(".quiz").classList.add("fade-out");
      setTimeout(() => run(sess), 180);
    });
  }

  /* ================= Results ================= */
  function results(sess) {
    const round = sess.rounds[sess.roundIdx];
    const { n, c, pct } = E.score({ responses: round.responses.filter(r => r.phase === "test") });
    const starsN = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.4 ? 1 : 0;
    const msg = pct >= 0.9 ? "Amazing work! 🎉" : pct >= 0.7 ? "Great job! 💪" : pct >= 0.5 ? "Nice effort! Let's make it even better." : round.kind === "climb" ? "That was tough stuff — above your grade! Let's learn it." : "Good try! Let's learn from these together.";
    const missed = round.missedSkills;
    if (round.kind === "explore") return exploreResults(sess, round, n, c);
    render(`<div class="page narrow"><div class="card results">
      <p class="muted">${roundTitle(round)} complete</p>
      <div class="score">${c} <span>/ ${n}</span></div>
      <div class="bigstars">${"⭐".repeat(starsN)}${"☆".repeat(3 - starsN)}</div>
      <h2>${msg}</h2>
      ${missed.length ? `<p>Let's dig into the ${round.responses.filter(r => r.phase === "test" && !r.correct).length} question(s) you missed, covering:</p>
        <ul class="skill-list">${missed.map(s => `<li>${K.esc(skillName(sess.subject, s))}</li>`).join("")}</ul>` : `<p>You didn't miss a single one! 🏆</p>`}
      <div class="row"><button class="btn primary big" id="go">${missed.length ? "Review my mistakes →" : "Keep going →"}</button></div>
    </div></div>`);
    on("#go", "click", () => {
      round.phase = missed.length ? "review" : "next";
      round.reviewIdx = 0;
      K.save(); run(sess);
    });
  }

  /* Explorer results: where each area topped out. */
  function hasStrand(subject, g, code) {
    return KIDS_BANK.itemsForGrade(subject, g).some(i => subject === "math" ? String(i.standard).split(".")[2] === code : (code === "READ" ? !!i.passage : !i.passage));
  }
  function strandRows(subject, round) {
    return round.ex.strands.map(st => {
      const top = st.passed.length ? Math.max(...st.passed) : null;
      const stop = st.failedAt;
      const verdict = st.unfinished ? "⏸ not finished" : stop ? `stopped at ${gradeName(stop)}` : top ? (hasStrand(subject, top + 1, st.code) && top + 1 <= round.ex.max ? "🏆 nothing tricky yet!" : "🏆 finished this area") : "";
      const missed = [...new Set(st.missed)].map(code => KIDS_BANK.benchmark(subject, code) || code);
      return `<tr><td><b>${K.esc(st.name)}</b></td><td>${top ? `✅ ${gradeName(top)}` : "—"}</td><td>${verdict}</td><td class="small">${missed.slice(0, 4).map(K.esc).join("; ")}${missed.length > 4 ? "…" : ""}</td></tr>`;
    }).join("");
  }
  function exploreResults(sess, round, n, c) {
    const missed = round.missedSkills;
    const extra = new Set(round.responses.filter(r => r.phase === "test" && !r.correct).map(r => r.skill)).size - missed.length;
    render(`<div class="page narrow"><div class="card results">
      <p class="muted">Explorer test complete · ${c} of ${n} right</p>
      <div class="big-emoji">🧭</div>
      <h2>Here's your map!</h2>
      <div style="overflow-x:auto"><table class="data wide"><thead><tr><th>Area</th><th>Passed up to</th><th>Where it got tricky</th><th>Missed</th></tr></thead>
        <tbody>${strandRows(sess.subject, round)}</tbody></table></div>
      ${missed.length ? `<p>Next: let's learn ${missed.length} skill${missed.length > 1 ? "s" : ""}, starting with the most important:</p>
        <ul class="skill-list">${missed.map(s2 => `<li>${K.esc(skillName(sess.subject, s2))}</li>`).join("")}</ul>
        ${extra > 0 ? `<p class="muted small">${extra} more will be waiting in 🎯 Train my weak spots.</p>` : ""}` : `<p>You didn't miss a single one! 🏆</p>`}
      <div class="row"><button class="btn primary big" id="go">${missed.length ? "Review my mistakes →" : "Finish →"}</button></div>
    </div></div>`);
    on("#go", "click", () => {
      round.phase = missed.length ? "review" : "next";
      round.reviewIdx = 0;
      K.save(); run(sess);
    });
  }

  /* ================= Review missed ================= */
  function review(sess) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    const wrong = round.responses.filter(r => r.phase === "test" && !r.correct && (round.kind !== "explore" || round.missedSkills.includes(r.skill)));
    const i = Math.min(round.reviewIdx || 0, wrong.length - 1);
    const r = wrong[i];
    const item = E.getItem(d, r.itemId);
    render(`<div class="page review">
      <header class="topbar"><span class="rtitle">Reviewing mistakes</span>
        <div class="progress"><div style="width:${((i + 1) / wrong.length) * 100}%"></div></div>
        <span class="count">${i + 1} / ${wrong.length}</span>${speakBtn()}${pauseBtn()}</header>
      <p class="skill-tag">${K.esc(skillName(sess.subject, r.skill))}${KIDS_BANK.benchmark(sess.subject, r.standard) && KIDS_BANK.benchmark(sess.subject, r.standard) !== skillName(sess.subject, r.skill) ? " · " + K.esc(KIDS_BANK.benchmark(sess.subject, r.standard)) : ""}</p>
      ${questionHTML(item, { review: true })}
      ${whyBlock(item, r.given)}
      ${explainBlock(item)}
      <div class="actions"><button class="btn ghost" id="prev" ${i === 0 ? "disabled" : ""}>← Back</button>
        <button class="btn primary big" id="next">${i + 1 < wrong.length ? "Next mistake →" : "Start learning 🎓"}</button></div>
    </div>`);
    markAnswer(item, r.given);
    bindPause();
    on("#prev", "click", () => { round.reviewIdx = i - 1; K.save(); review(sess); });
    on("#next", "click", () => {
      if (i + 1 < wrong.length) { round.reviewIdx = i + 1; K.save(); return review(sess); }
      round.phase = "teach"; round.teachIdx = 0; round.teachStep = "lesson"; K.save(); run(sess);
    });
  }

  /* ================= Teach: the learning path =================
     start -> Foundation warm-up -> Lesson -> Worked examples -> Try it together -> Practice to mastery -> result */
  const STEPS = [["foundation", "Warm-up"], ["lesson", "Lesson"], ["examples", "Examples"], ["guided", "Try it together"], ["practice", "Practice"]];
  function stepper(round, skill) {
    if (E.isReview(round, skill) && (round.teachStep === "practice" || round.teachStep === "result")) return `<div class="stepper"><span class="now">🔁 Quick review</span></div>`;
    const curStep = round.teachStep === "result" ? "practice" : round.teachStep;
    const idx = STEPS.findIndex(x => x[0] === curStep);
    return `<div class="stepper">${STEPS.map(([k, label], i) => `<span class="${i < idx ? "done" : i === idx ? "now" : ""}">${i < idx ? "✓ " : ""}${label}</span>`).join("")}</div>`;
  }
  function teachHeader(sess, round, skill, right = "") {
    return `<header class="topbar"><span class="rtitle">${round.kind === "train" ? "Training" : "Learning"} ${round.teachIdx + 1} of ${round.missedSkills.length}: ${K.esc(skillName(sess.subject, skill))}</span>${right}${chatBtn()}${speakBtn()}${pauseBtn()}</header>${stepper(round, skill)}`;
  }

  async function getLesson(sess, skill) {
    const d = kd();
    let l = KIDS_BANK.lesson(sess.subject, skill) || d.aiLessons[skill];
    if (!l && K.ai.ready()) {
      try { loading("Getting your lesson ready…"); l = await K.ai.generateLesson(d, sess.subject, K.gradeOf(skill) || sess.rounds[sess.roundIdx].grade, skill); } catch (e) { console.warn(e); }
    }
    if (!l) {
      const round = sess.rounds[sess.roundIdx];
      const its = round.responses.filter(r => r.skill === skill && !r.correct).map(r => E.getItem(d, r.itemId)).filter(Boolean);
      l = { title: skillName(sess.subject, skill), bigIdea: (KIDS_BANK.skill(sess.subject, skill) || {}).desc || "", html: its.map(it => `<div class="mini">${K.html(it.explain, !!it.ai)}</div>`).join(""), example: null, tips: [], ai: true };
    }
    return l;
  }

  async function teach(sess) {
    const round = sess.rounds[sess.roundIdx];
    if (round.teachIdx >= round.missedSkills.length) { round.phase = "next"; K.save(); return run(sess); }
    const skill = round.missedSkills[round.teachIdx];
    switch (round.teachStep) {
      case "foundation": return foundationStep(sess);
      case "lesson": return lessonStep(sess);
      case "examples": return examplesStep(sess);
      case "guided": return guidedStep(sess);
      case "practice": return practice(sess);
      case "result": return practiceResult(sess);
      default:
        if (E.isReview(round, skill)) { loading("Getting your review ready…"); await E.startPractice(sess, kd()); return practice(sess); }
        E.startFoundation(sess, kd());
        return teach(sess);
    }
  }

  /* --- one question with instant feedback (used by warm-up and guided steps) --- */
  function stepQuestion(sess, { item, title, intro, phase, showHint, onDone }) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    const skill = round.missedSkills[round.teachIdx];
    const steps = item.steps || [];
    render(`<div class="page practice">
      ${teachHeader(sess, round, skill, `<span class="count">${K.esc(title)}</span>`)}
      ${intro ? `<div class="callout">${intro}</div>` : ""}
      ${questionHTML(item)}
      ${showHint && item.hint ? `<div class="callout hint">💭 ${K.html(item.hint, !!item.ai)}</div>` : ""}
      ${showHint ? `<ol class="ex-steps guided-steps">${steps.map(s2 => `<li class="hidden">${K.html(s2, !!item.ai)}</li>`).join("")}</ol>` : ""}
      <div id="fb"></div>
      <div class="actions">${showHint ? `<button class="btn ghost" id="nextstep">🪜 Show me ${steps.length ? "the next step" : "how"}</button>` : item.hint ? `<button class="btn ghost" id="hint">💭 Hint</button>` : ""}<button class="btn primary big" id="submit" disabled>Check ✓</button></div>
    </div>`);
    bindPause();
    bindAnswer(item, () => { const b = $("#submit"); if (b) b.disabled = !canSubmit(item); });
    qPrep(sess, item, phase);
    on("#hint", "click", e => { $("#fb").innerHTML = `<div class="callout hint">💭 ${K.html(item.hint, !!item.ai)}</div>`; e.currentTarget.remove(); });
    on("#nextstep", "click", e => {
      const next = app.querySelector(".guided-steps li.hidden");
      if (next) next.classList.remove("hidden");
      else { $("#fb").innerHTML = `<div class="explain"><h4>💡 How to solve it</h4>${K.html(item.explain, !!item.ai)}</div>`; }
      if (!app.querySelector(".guided-steps li.hidden") && steps.length) e.currentTarget.textContent = "💡 Show the full explanation";
    });
    on("#submit", "click", () => {
      const given = UI.sel;
      if (!canSubmit(item)) return;
      const resp = E.answerStep(sess, d, item.id, given, phase, qMeta());
      markAnswer(item, given);
      setChat(sess, item, "after", given);
      $("#fb").innerHTML = feedbackHTML(item, given, resp, "🎉 Correct!", "Not quite — let's see why.");
      $(".actions").innerHTML = `${talkBtn()}<button class="btn primary big" id="next">Next →</button>`;
      on("#next", "click", onDone);
      $("#fb").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function foundationStep(sess) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    const f = round.found;
    if (!f || f.idx >= f.items.length) { E.finishFoundation(sess); return lessonStep(sess); }
    const item = E.getItem(d, f.items[f.idx]);
    K.setup.prefetch(d, f.items.slice(f.idx + 1).map(id => E.getItem(d, id)), sess.subject);
    stepQuestion(sess, {
      item, phase: "foundation", title: `Warm-up ${f.idx + 1} of ${f.items.length}`,
      intro: f.idx === 0 ? `🧱 <b>Warm-up:</b> two quick questions on the building blocks from ${gradeName(K.gradeOf(f.lower) || round.grade - 1)}. If these are shaky, we'll fix them first.` : "",
      onDone: () => { f.idx++; K.save(); foundationStep(sess); },
    });
  }

  async function lessonStep(sess) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    const skill = round.missedSkills[round.teachIdx];
    const l = await getLesson(sess, skill);
    const u = !!l.ai;
    const ex = l.example;
    const f = round.found;
    const base = f && f.weak && f.lower ? (KIDS_BANK.lesson(sess.subject, f.lower) || null) : null;
    render(`<div class="page narrow teach">
      ${teachHeader(sess, round, skill)}
      ${f && f.items.length ? `<div class="callout ${f.weak ? "" : "hint"}">${f.weak ? "🧱 The warm-up showed a shaky building block, so we'll start there." : "✅ Warm-up done — your building blocks are solid!"}</div>` : ""}
      ${base ? `<div class="card lesson foundation-lesson"><p class="skill-tag">Building block · ${gradeName(K.gradeOf(f.lower))}</p>
        <h2>${K.html(base.title)}</h2>${base.bigIdea ? `<div class="callout big-idea">💡 ${K.html(base.bigIdea)}</div>` : ""}<div class="lesson-body">${K.html(base.html)}</div></div>` : ""}
      <div class="card lesson">
        <p class="skill-tag">${K.esc(skillName(sess.subject, skill))} · ${gradeName(K.gradeOf(skill) || round.grade)}</p>
        <h2>${K.html(l.title, u)}</h2>
        ${l.bigIdea ? `<div class="callout big-idea">💡 ${K.html(l.bigIdea, u)}</div>` : ""}
        <div class="lesson-body">${K.html(l.html, u)}</div>
        ${ex ? `<div class="example"><h4>👀 Watch how it's done</h4><div class="ex-problem">${K.html(ex.problem, u)}</div>
          <ol class="ex-steps">${ex.steps.map((s2, i) => `<li class="${i === 0 ? "" : "hidden"}">${K.html(s2, u)}</li>`).join("")}</ol>
          <div class="ex-answer hidden">✅ ${K.html(ex.answer, u)}</div>
          <button class="btn small" id="step">Show next step ▶</button></div>` : ""}
        ${l.tips && l.tips.length ? `<div class="tips"><h4>⭐ Tips</h4><ul>${l.tips.map(t => `<li>${K.html(t, u)}</li>`).join("")}</ul></div>` : ""}
        <div id="ai-out"></div>
        <div class="row">
          ${K.ai.ready() && round.responses.some(x => x.skill === skill && !x.correct) ? `<button class="btn ghost" id="again">🤖 Explain my mistake another way</button>` : ""}
          <button class="btn primary big" id="go">See more examples →</button></div>
      </div></div>`);
    bindPause();
    setLessonChat(sess, skill, "lesson", `Lesson: ${l.title}\nBig idea: ${l.bigIdea || ""}\n${l.html}${ex ? `\nWorked example: ${ex.problem}\nSteps: ${ex.steps.join(" | ")}\nAnswer: ${ex.answer}` : ""}`);
    on("#step", "click", () => {
      const next = app.querySelector(".ex-steps li.hidden");
      if (next) next.classList.remove("hidden");
      if (!app.querySelector(".ex-steps li.hidden")) { $(".ex-answer").classList.remove("hidden"); $("#step").remove(); }
    });
    on("#again", "click", async e => {
      const btn = e.currentTarget; btn.disabled = true; btn.textContent = "Thinking…";
      const r = round.responses.find(x => x.skill === skill && !x.correct);
      const item = E.getItem(d, r.itemId);
      const p = item.passage ? E.getPassage(d, item.passage) : null;
      try {
        const txt = await K.ai.explainAgain(item, r.given, p && p.html);
        $("#ai-out").innerHTML = `<div class="callout ai">🤖 ${K.html(txt, true)}</div>`;
        btn.remove();
      } catch (err) { $("#ai-out").innerHTML = `<p class="muted">${K.esc(err.message)}</p>`; btn.disabled = false; btn.textContent = "🤖 Try again"; }
    });
    on("#go", "click", () => { round.teachStep = "examples"; round.exIdx = 0; K.save(); examplesStep(sess); });
  }

  async function examplesStep(sess) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    const skill = round.missedSkills[round.teachIdx];
    if (!round.pack || round.pack.skill !== skill) loading("Making worked examples for you…");
    const pack = await E.teachPack(sess, d);
    const exs = pack.examples || [];
    const i = round.exIdx || 0;
    if (i >= exs.length) { round.teachStep = "guided"; round.gIdx = 0; K.save(); return guidedStep(sess); }
    const ex = exs[i];
    const last = i + 1 >= exs.length;
    let body;
    if (ex.itemId) {
      const item = E.getItem(d, ex.itemId);
      body = `${questionHTML(item, { review: true })}
        <div class="explain hidden" id="sol"><h4>💡 How to solve it</h4>${K.html(item.explain, !!item.ai)}<p class="answer-line">Answer: <b>${K.html(K.correctText(item), !!item.ai)}</b></p></div>
        <div class="row"><button class="btn small" id="reveal">Show the solution ▶</button></div>`;
    } else {
      body = `<div class="question"><div class="ex-problem">${K.html(ex.problem, true)}</div>
        <ol class="ex-steps">${(ex.steps || []).map((s2, k) => `<li class="${k === 0 ? "" : "hidden"}">${K.html(s2, true)}</li>`).join("")}</ol>
        <div class="ex-answer hidden">✅ ${K.html(ex.answer, true)}</div>
        <div class="row" style="justify-content:flex-start"><button class="btn small" id="step">Show next step ▶</button></div></div>`;
    }
    render(`<div class="page narrow teach">
      ${teachHeader(sess, round, skill, `<span class="count">Example ${i + 1} of ${exs.length}</span>`)}
      <p class="skill-tag">🔀 ${K.esc(ex.variation || "Worked example")}</p>
      ${body}
      ${last && pack.mistakes && pack.mistakes.length ? `<div class="callout"><h4>⚠️ Watch out for</h4><ul>${pack.mistakes.map(m => `<li>${K.html(m, true)}</li>`).join("")}</ul></div>` : ""}
      <div class="actions"><button class="btn ghost" id="prev" ${i === 0 ? "disabled" : ""}>← Back</button>
        <button class="btn primary big" id="next">${last ? "Try one together →" : "Next example →"}</button></div>
    </div>`);
    bindPause();
    if (ex.itemId) markAnswer(E.getItem(d, ex.itemId), null);
    { const it = ex.itemId && E.getItem(d, ex.itemId);
      setLessonChat(sess, skill, "ex" + i, it ? `Worked example question: ${it.stem}\nAnswer: ${K.correctText(it)}\nSolution: ${it.explain}` : `Worked example (${ex.variation || ""}): ${ex.problem}\nSteps: ${(ex.steps || []).join(" | ")}\nAnswer: ${ex.answer}`); }
    K.setup.prefetch(d, (pack.guided || []).map(id => E.getItem(d, id)), sess.subject);
    on("#reveal", "click", e => { $("#sol").classList.remove("hidden"); e.currentTarget.remove(); });
    on("#step", "click", () => {
      const next = app.querySelector(".ex-steps li.hidden");
      if (next) next.classList.remove("hidden");
      if (!app.querySelector(".ex-steps li.hidden")) { $(".ex-answer").classList.remove("hidden"); $("#step").remove(); }
    });
    on("#prev", "click", () => { round.exIdx = i - 1; K.save(); examplesStep(sess); });
    on("#next", "click", () => { round.exIdx = i + 1; K.save(); examplesStep(sess); });
  }

  async function guidedStep(sess) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    const pack = await E.teachPack(sess, d);
    const ids = (pack.guided || []).filter(id => E.getItem(d, id));
    const i = round.gIdx || 0;
    if (i >= ids.length) {
      loading("Picking practice questions…");
      await E.startPractice(sess, d);
      return practice(sess);
    }
    stepQuestion(sess, {
      item: E.getItem(d, ids[i]), phase: "guided", showHint: true, title: `Together ${i + 1} of ${ids.length}`,
      intro: i === 0 ? "🤝 <b>Let's try it together.</b> Use the hint and the step-by-step help as much as you like — these don't count against you." : "",
      onDone: () => { round.gIdx = i + 1; K.save(); guidedStep(sess); },
    });
  }

  function practice(sess) {
    const d = kd();
    const round = sess.rounds[sess.roundIdx];
    const p = round.practice;
    const need = E.masteryTarget(round, p && p.skill);
    const done = p && (p.idx >= p.items.length || (p.responses.length && p.responses[p.responses.length - 1].mastered && p.idx >= p.responses.length));
    if (!p || done) { E.finishPractice(sess, d); return practiceResult(sess); }
    const item = E.getItem(d, p.items[p.idx]);
    const streak = E.practiceStreak(p);
    const meter = Array.from({ length: need }, (_, k) => k < streak ? "🔥" : "⚪").join("");
    render(`<div class="page practice">
      ${teachHeader(sess, round, p.skill, `<span class="count" title="Get ${need} in a row">${meter}</span>`)}
      <p class="muted small">${E.isReview(round, p.skill) ? `Quick check: get ${need} in a row.` : `Get ${need} in a row to master it · question ${p.idx + 1} of up to ${p.items.length}`}</p>
      ${questionHTML(item)}
      <div id="fb"></div>
      <div class="actions">${item.hint ? `<button class="btn ghost" id="hint">💭 Hint</button>` : ""}<button class="btn primary big" id="submit" disabled>Check ✓</button></div>
    </div>`);
    bindPause();
    bindAnswer(item, () => { const b = $("#submit"); if (b) b.disabled = !canSubmit(item); });
    qPrep(sess, item, "practice");
    K.setup.prefetch(d, p.items.slice(p.idx + 1).map(id => E.getItem(d, id)), sess.subject);
    on("#hint", "click", e => { $("#fb").innerHTML = `<div class="callout hint">💭 ${K.html(item.hint, !!item.ai)}</div>`; e.currentTarget.remove(); });
    on("#submit", "click", () => {
      const given = UI.sel;
      if (!canSubmit(item)) return;
      const resp = E.answerPractice(sess, d, given, qMeta());
      markAnswer(item, given);
      setChat(sess, item, "after", given);
      $("#fb").innerHTML = feedbackHTML(item, given, resp, resp.mastered ? "🏅 That's " + need + " in a row — mastered!" : "🎉 Correct! +2 ⭐", "Not quite — that's how we learn!", `<p class="muted small">Next up: a similar question so you can try it again.</p>`);
      $(".actions").innerHTML = `${talkBtn()}<button class="btn primary big" id="next">${resp.mastered ? "Finish →" : "Next →"}</button>`;
      on("#next", "click", () => { p.idx++; K.save(); practice(sess); });
      $("#fb").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function practiceResult(sess) {
    const round = sess.rounds[sess.roundIdx];
    const p = round.practice;
    const c = p ? p.responses.filter(r => r.correct).length : 0, n = p ? p.responses.length : 0;
    const passed = round.teachResults[p && p.skill] === "passed";
    const review = p && p.review;
    const last = round.teachIdx + 1 >= round.missedSkills.length;
    const days = p && p.nextReviewDays;
    render(`<div class="page narrow"><div class="card results">
      <div class="big-emoji">${passed ? "🏅" : "🌱"}</div>
      <h2>${passed ? (review ? "Still got it! +3 ⭐" : "Mastered! +5 ⭐") : n ? "Good work — this one needs a bit more practice." : "No more practice questions for this skill right now."}</h2>
      ${n ? `<p>You got <b>${c} of ${n}</b> right.</p>` : ""}
      ${days ? `<p class="muted">🔁 We'll check this skill again in ${days} day${days > 1 ? "s" : ""} to make sure it sticks.</p>` : passed ? `<p class="muted">🎓 You've kept this one through every review — it's yours for good!</p>` : ""}
      <div class="row">
        ${!passed && review ? `<button class="btn ghost" id="relearn">📖 Learn it again step by step</button>` : ""}
        ${!passed && !review && n ? `<button class="btn ghost" id="again">📖 Go through the lesson again</button>` : ""}
        <button class="btn primary big" id="next">${last ? "Finish →" : "Next skill →"}</button></div>
    </div></div>`);
    on("#relearn", "click", () => { E.relearn(sess); teach(sess); });
    on("#again", "click", () => { round.teachStep = "lesson"; K.save(); teach(sess); });
    on("#next", "click", () => { E.nextSkill(sess); run(sess); });
  }

  /* ================= Read aloud ================= */
  function speakBtn() { return "speechSynthesis" in window ? `<button class="btn small ghost" id="speak" title="Read aloud" aria-label="Read aloud">🔊</button>` : ""; }
  function speakPage() {
    const ss = window.speechSynthesis;
    if (!ss) return;
    if (ss.speaking) { ss.cancel(); return; }
    const parts = [...app.querySelectorAll(".passage, .stem, .choices, .lesson, .ex-problem, .ex-steps li:not(.hidden), .ex-answer:not(.hidden), .feedback, .why, .explain:not(.hidden), .callout")]
      .filter(el => !el.closest(".hidden") && !(el.parentElement && el.parentElement.closest(".lesson, .feedback")))
      .map(el => el.innerText.replace(/\s+/g, " ").trim()).filter(Boolean);
    const u = new SpeechSynthesisUtterance(parts.join(". "));
    u.rate = 0.95;
    ss.speak(u);
  }
  app.addEventListener("click", e => { if (e.target.closest && e.target.closest("#speak")) speakPage(); });

  /* ================= Climb / finish ================= */
  function nextLevel(sess) {
    const round = sess.rounds[sess.roundIdx];
    const g = E.nextGradeOffer(sess);
    if (!g) { E.finish(sess); return summary(sess); }
    const stretch = sess.rounds.filter(r => r.kind === "climb").length;
    render(`<div class="page narrow"><div class="card results">
      <div class="big-emoji">⬆️</div>
      <h2>Ready for a ${gradeName(g)} challenge?</h2>
      <p>${stretch === 0 ? "Now let's see how you do with harder questions from the next grade." : stretch === 1 ? "One more level up — these are two grades ahead!" : `You're crushing it! Want to try ${gradeName(g)}?`}</p>
      <p class="muted">${K.state.settings.climbLength} questions. It's okay to miss some — that's how we find what to learn next.</p>
      <div class="row"><button class="btn ghost" id="stop">I'm done for today</button><button class="btn primary big" id="go">Let's go! 🚀</button></div>
    </div></div>`);
    on("#stop", "click", () => { E.finish(sess); summary(sess); });
    on("#go", "click", () => { E.climb(sess); run(sess); });
  }

  function summary(sess) {
    const d = kd();
    const learned = [], needs = [];
    sess.rounds.forEach(r => Object.entries(r.teachResults || {}).forEach(([s, v]) => (v === "passed" ? learned : needs).push(s)));
    const starsEarned = d.stars - (sess.starsStart || d.stars);
    render(`<div class="page narrow"><div class="card results">
      <div class="big-emoji">🏆</div><h2>Mission complete!</h2>
      ${starsEarned > 0 ? `<p class="bigstars">+${starsEarned} ⭐</p>` : ""}
      <table class="data wide"><tr><th>Level</th><th>Score</th></tr>
        ${sess.rounds.map(r => { const t = r.kind === "train"; const s = E.score({ responses: r.responses.filter(x => x.phase === (t ? "practice" : "test")) }); return `<tr><td>${roundTitle(r)}${t ? " (practice)" : ""}</td><td>${s.c} / ${s.n}</td></tr>`; }).join("")}</table>
      ${sess.rounds.filter(r => r.kind === "explore" && r.ex).map(r => `<h4>🧭 Your map</h4><div style="overflow-x:auto"><table class="data wide"><thead><tr><th>Area</th><th>Passed up to</th><th>Where it got tricky</th><th>Missed</th></tr></thead><tbody>${strandRows(sess.subject, r)}</tbody></table></div>`).join("")}
      ${learned.length ? `<h4>📈 Skills you learned today</h4><ul class="skill-list">${learned.map(s => `<li>${K.esc(skillName(sess.subject, s))}</li>`).join("")}</ul>` : ""}
      ${needs.length ? `<h4>🌱 Still working on</h4><ul class="skill-list">${needs.map(s => `<li>${K.esc(skillName(sess.subject, s))}</li>`).join("")}</ul>` : ""}
      <div class="row"><button class="btn primary big" id="home">Back home</button></div>
    </div></div>`);
    on("#home", "click", home);
  }

  /* ================= Parent view ================= */
  function parent() {
    const kids = K.state.settings.kids;
    const tabs = kids.map(k => `<button class="tab ${UI.parentTab === k.id ? "on" : ""}" data-tab="${k.id}">${k.avatar} ${K.esc(k.name)}</button>`).join("")
      + `<button class="tab ${UI.parentTab === "settings" ? "on" : ""}" data-tab="settings">⚙️ Settings</button>`;
    render(`<div class="page parent">
      <header class="kidbar"><span class="who">👪 Parent view</span><span></span>${syncBadge()}
        ${FRAMED ? "" : `<button class="btn small ghost noprint" id="print">🖨 Print</button>`}<button class="btn small ghost noprint" id="logout">Exit</button></header>
      <nav class="tabs noprint">${tabs}</nav>
      <div id="pbody"></div></div>`);
    on(".tab", "click", e => { UI.parentTab = e.currentTarget.dataset.tab; parent(); });
    on("#logout", "click", login);
    on("#print", "click", () => window.print());
    if (UI.parentTab === "settings") settings(); else kidReport(UI.parentTab);
  }

  function kidReport(kidId) {
    const k = K.state.settings.kids.find(x => x.id === kidId);
    const d = K.kidData(K.state, kidId);
    const subject = UI.parentSubject;
    const sessions = d.sessions.filter(s => s.subject === subject).sort((a, b) => b.startedAt - a.startedAt);
    const stats = Object.values(K.skillStats(d, subject));
    const tests = sessions.flatMap(s => s.rounds.flatMap(r => r.responses.filter(x => x.phase === "test")));
    const acc = tests.length ? Math.round(100 * tests.filter(r => r.correct).length / tests.length) : null;
    // highest grade with a round scoring >= 70%
    let reached = null;
    sessions.forEach(s => s.rounds.forEach(r => { const sc = E.score({ responses: r.responses.filter(x => x.phase === "test") }); if (sc.n >= 5 && sc.pct >= 0.7) reached = Math.max(reached || 0, r.grade); }));
    const byGrade = {};
    tests.forEach(r => { const g = byGrade[r.grade] = byGrade[r.grade] || { n: 0, c: 0 }; g.n++; if (r.correct) g.c++; });
    const counts = { strong: 0, improved: 0, learning: 0, needs: 0 };
    stats.forEach(s => counts[s.status]++);
    const focus = stats.filter(s => s.status === "needs").sort((a, b) => a.acc - b.acc).slice(0, 8);
    const filt = UI.parentFilter;
    const rows = stats.filter(s => filt === "all" || s.status === filt).sort((a, b) => a.grade - b.grade || a.skill.localeCompare(b.skill));

    $("#pbody").innerHTML = `
      <div class="subj-toggle noprint">${Object.entries(K.SUBJECTS).map(([sid, s]) => `<button class="tab ${sid === subject ? "on" : ""}" data-subj="${sid}">${s.icon} ${s.name}</button>`).join("")}</div>
      <h2 class="print-only">${K.esc(k.name)} — ${K.SUBJECTS[subject].name} report (${new Date().toLocaleDateString()})</h2>
      <div class="stat-grid">
        <div class="stat"><b>${sessions.length}</b><span>sessions</span></div>
        <div class="stat"><b>${tests.length}</b><span>test questions</span></div>
        <div class="stat"><b>${acc == null ? "—" : acc + "%"}</b><span>test accuracy</span></div>
        <div class="stat"><b>${reached ? gradeName(reached) : "—"}</b><span>highest grade ≥70%</span></div>
        <div class="stat"><b>⭐ ${d.stars}</b><span>stars</span></div>
      </div>
      ${Object.keys(byGrade).length ? `<div class="card"><h3>Accuracy by grade level (test questions)</h3><div class="bars">${Object.entries(byGrade).sort((a, b) => a[0] - b[0]).map(([g, v]) => {
        const p = Math.round(100 * v.c / v.n); return `<div class="barrow"><span>${gradeName(+g)}</span><div class="bar"><div style="width:${p}%" class="${p >= 80 ? "ok" : p >= 60 ? "warn" : "bad"}"></div></div><span>${p}% (${v.c}/${v.n})</span></div>`;
      }).join("")}</div></div>` : ""}
      ${levelsCard(d, subject)}
      ${setupCard(subject, sessions)}
      ${fastFocusCard(k, d, subject, sessions)}
      ${chatsCard(k, d, subject)}
      <div class="card"><h3>🎯 Focus list — needs improvement</h3>${focus.length ? `<ul class="focus">${focus.map(s => `<li><b>${K.esc(skillName(subject, s.skill))}</b> <span class="muted">${gradeName(s.grade)} · ${s.skill} · ${s.c}/${s.n} correct</span></li>`).join("")}</ul>` : `<p class="muted">Nothing flagged yet.</p>`}</div>
      <div class="card"><h3>Skills</h3>
        <div class="subj-toggle noprint"><button class="tab ${UI.parentView !== "bench" ? "on" : ""}" data-view="topic">By topic</button><button class="tab ${UI.parentView === "bench" ? "on" : ""}" data-view="bench">By FAST benchmark</button></div>
        ${UI.parentView === "bench" ? benchmarkTable(subject, sessions) : `<div class="legend">${Object.entries(K.STATUS).map(([key, v]) => `<button class="badge ${v.cls} ${filt === key ? "sel" : ""}" data-filter="${key}">${v.icon} ${v.label}: ${counts[key]}</button>`).join("")}<button class="badge ${filt === "all" ? "sel" : ""}" data-filter="all">All: ${stats.length}</button></div>
        ${rows.length ? `<table class="data wide"><thead><tr><th>Grade</th><th>Skill</th><th>Tried</th><th>Right</th><th>Status</th><th>Last</th></tr></thead><tbody>
        ${rows.map(s => { const st = K.STATUS[s.status]; const sk = KIDS_BANK.skill(subject, s.skill); return `<tr><td>${s.grade}</td><td><b>${K.esc(sk ? sk.name : s.skill)}</b><br><span class="muted small">${s.skill}${sk ? " · " + K.esc(sk.strand) : ""}</span></td><td>${s.n}</td><td>${Math.round(s.acc * 100)}%</td><td><span class="badge ${st.cls}">${st.icon} ${st.label}</span></td><td class="small">${fmtDate(s.last)}</td></tr>`; }).join("")}
        </tbody></table>` : `<p class="muted">No skills yet.</p>`}`}</div>
      <div class="card"><h3>Session log</h3>${sessions.length ? sessions.map(s => sessionLog(d, s)).join("") : `<p class="muted">No sessions yet.</p>`}</div>`;
    app.querySelectorAll("[data-subj]").forEach(b => b.addEventListener("click", e => { UI.parentSubject = e.currentTarget.dataset.subj; kidReport(kidId); }));
    app.querySelectorAll("[data-view]").forEach(b => b.addEventListener("click", e => { UI.parentView = e.currentTarget.dataset.view; kidReport(kidId); }));
    app.querySelectorAll("[data-filter]").forEach(b => b.addEventListener("click", e => { UI.parentFilter = e.currentTarget.dataset.filter; kidReport(kidId); }));
  }

  /* Setup errors (didn't understand the problem) vs calculation slips (set up right, computed wrong). */
  function setupCard(subject, sessions) {
    if (subject !== "math") return "";
    const rs = sessions.flatMap(s => s.rounds.flatMap(r => r.responses)).filter(r => r.setup);
    if (!rs.length) return "";
    const pct = x => Math.round(100 * x / rs.length) + "%";
    const first = rs.filter(r => r.setup === "first").length;
    const shown = rs.filter(r => r.setup === "shown").length;
    const calc = rs.filter(r => r.setup !== "shown" && r.ok === false).length;
    const by = {};
    rs.forEach(r => { const b = by[r.skill] = by[r.skill] || { skill: r.skill, grade: r.grade, n: 0, shown: 0, calc: 0 }; b.n++; if (r.setup === "shown") b.shown++; if (r.setup !== "shown" && r.ok === false) b.calc++; });
    const rows = Object.values(by).filter(b => b.shown || b.calc).sort((a, b) => (b.shown + b.calc) - (a.shown + a.calc)).slice(0, 8);
    return `<div class="card"><h3>📝 Setting up problems</h3>
      <div class="stat-grid"><div class="stat"><b>${pct(first)}</b><span>set up right first try</span></div>
        <div class="stat"><b>${shown}</b><span>setup errors (had to be shown)</span></div>
        <div class="stat"><b>${calc}</b><span>calculation slips (setup right, answer wrong)</span></div>
        <div class="stat"><b>${rs.length}</b><span>word problems set up</span></div></div>
      <p class="small muted">Setup errors mean the problem itself wasn't understood, so re-teach the idea. Calculation slips mean the thinking was right and the arithmetic slipped, so build a check-your-work habit.</p>
      ${rows.length ? `<table class="data wide"><thead><tr><th>Skill</th><th>Set up</th><th>Setup errors</th><th>Calc slips</th></tr></thead><tbody>${rows.map(b => `<tr><td><b>${K.esc(skillName(subject, b.skill))}</b><br><span class="muted small">${gradeName(b.grade)} · ${b.skill}</span></td><td>${b.n}</td><td>${b.shown}</td><td>${b.calc}</td></tr>`).join("")}</tbody></table>` : ""}</div>`;
  }

  function chatsCard(k, d, subject) {
    const cs = Object.values(d.chats || {}).filter(c => c.subject === subject && (c.msgs || []).some(m => m.r === "k")).sort((a, b) => b.at - a.at);
    if (!cs.length) return "";
    const modeName = { test: "during a test", before: "while solving", after: "after answering", lesson: "during a lesson" };
    return `<div class="card"><h3>💬 Tutor conversations</h3><p class="small muted">${cs.length} conversation${cs.length > 1 ? "s" : ""}. Read what ${K.esc(k.name)} asked and how the tutor answered.</p>
      ${cs.slice(0, 25).map(c => `<details class="session"><summary><b>${fmtDate(c.at)}</b> · ${K.esc(c.skill ? skillName(subject, c.skill) : "")} · ${modeName[c.mode] || ""} · ${c.msgs.filter(m => m.r === "k").length} message${c.msgs.filter(m => m.r === "k").length > 1 ? "s" : ""}</summary>
        <div class="tlist static">${c.msgs.map(m => m.r === "k" ? `<div class="tmsg kid">${K.esc(m.t)}</div>` : `<div class="tmsg tutor">${K.html(m.t, true)}</div>`).join("")}</div></details>`).join("")}</div>`;
  }

  function levelsCard(d, subject) {
    const lv = E.strandLevels(d, subject);
    const keys = Object.keys(lv);
    if (!keys.length) return "";
    return `<div class="card"><h3>🧭 Level by area (latest explorer tests)</h3><div class="stat-grid">${keys.map(code => `<div class="stat"><b>${gradeName(lv[code])}</b><span>${K.esc(E.STRAND_NAMES[code] || code)}</span></div>`).join("")}</div>
      <p class="small muted">Highest grade passed in each area. The next explorer test starts each area here.</p></div>`;
  }

  /* Every benchmark of each grade the kid has been tested on, including ones not tried yet. */
  function benchmarkTable(subject, sessions) {
    const resp = sessions.flatMap(s => s.rounds.flatMap(r => r.responses));
    const grades = [...new Set(resp.map(r => r.grade))].sort((a, b) => a - b);
    if (!grades.length) return `<p class="muted">No questions answered yet.</p>`;
    return grades.map(g => {
      const codes = KIDS_BANK.benchmarksFor(subject, g);
      let tried = 0;
      const rows = codes.map(code => {
        const rs = resp.filter(r => r.standard === code);
        const c = rs.filter(r => r.correct).length;
        if (rs.length) tried++;
        const pct = rs.length ? c / rs.length : null;
        const badge = pct == null ? `<span class="badge">not tried yet</span>` : pct >= 0.8 ? `<span class="badge ok">✅ Strong</span>` : pct >= 0.6 ? `<span class="badge warn">🟡 Learning</span>` : `<span class="badge bad">🔴 Needs work</span>`;
        return `<tr><td><b>${code.replace(/^(MA|ELA)\.\d+\./, "")}</b></td><td>${K.esc(KIDS_BANK.benchmark(subject, code) || "")}</td><td>${rs.length ? `${c}/${rs.length}` : "—"}</td><td>${badge}</td></tr>`;
      }).join("");
      return `<details class="session" ${g === grades[grades.length - 1] ? "open" : ""}><summary><b>${gradeName(g)}</b> — ${tried} of ${codes.length} benchmarks tried</summary>
        <div style="overflow-x:auto"><table class="data wide"><thead><tr><th>Benchmark</th><th>What it is</th><th>Right</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div></details>`;
    }).join("");
  }

  function fastFocusCard(k, d, subject, sessions) {
    const codes = (k.focus && k.focus[subject]) || [];
    if (!codes.length) return "";
    const resp = sessions.flatMap(s => s.rounds.flatMap(r => r.responses));
    const rows = codes.map(code => {
      const rs = resp.filter(r => r.standard === code || (r.standard || "").split(/[,;\s]+/).includes(code));
      const c = rs.filter(r => r.correct).length;
      const skill = KIDS_BANK.skillsFor(subject, +((code.match(/\.(\d+)\./) || [])[1])).find(s2 => code === s2.id || code.startsWith(s2.id + "."));
      const st = !rs.length ? `<span class="badge">not practiced yet</span>`
        : c / rs.length >= 0.8 && rs.length >= 2 ? `<span class="badge ok">✅ improving</span>`
        : c / rs.length >= 0.6 ? `<span class="badge warn">🟡 getting there</span>` : `<span class="badge bad">🔴 still weak</span>`;
      return `<tr><td><b>${code}</b><br><span class="muted small">${skill ? K.esc(skill.name) : ""}</span></td><td>${rs.length}</td><td>${rs.length ? Math.round(100 * c / rs.length) + "%" : "—"}</td><td>${st}</td></tr>`;
    }).join("");
    return `<div class="card"><h3>📋 FAST report focus areas</h3><p class="small muted">Benchmarks missed on the school FAST test. The app shows these more often; this tracks how ${K.esc(k.name)} does on them here.</p>
      <table class="data wide"><thead><tr><th>Benchmark</th><th>Tried</th><th>Right</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  function sessionLog(d, s) {
    const head = s.rounds.map(r => { const sc = E.score({ responses: r.responses.filter(x => x.phase === "test") }); return r.kind === "explore" ? `Explorer ${sc.c}/${sc.n}` : r.kind === "train" ? "Training" : `${gradeName(r.grade)} ${r.kind === "check" ? "check-up" : "challenge"} ${sc.c}/${sc.n}`; }).join(" → ");
    return `<details class="session"><summary><b>${fmtDate(s.startedAt)}</b> ${s.status === "active" ? `<span class="badge warn">in progress</span>` : ""} — ${head}</summary>
      ${s.rounds.map(r => `<h4>${roundTitle(r)}</h4>
        ${r.kind === "explore" && r.ex ? `<div style="overflow-x:auto"><table class="data wide"><thead><tr><th>Area</th><th>Passed up to</th><th>Where it got tricky</th><th>Missed</th></tr></thead><tbody>${strandRows(s.subject, r)}</tbody></table></div>` : ""}
        <table class="data wide log"><thead><tr><th>#</th><th>Part</th><th>Skill</th><th>Question</th><th>Their answer</th><th>Correct answer</th><th></th></tr></thead><tbody>
        ${r.responses.map((x, i) => {
          const it = E.getItem(d, x.itemId);
          if (!it) return `<tr><td>${i + 1}</td><td colspan="6" class="muted">(question no longer available: ${x.itemId})</td></tr>`;
          return `<tr class="${x.correct ? "" : "miss"}"><td>${i + 1}</td><td>${x.phase === "test" ? "Test" : "Practice"}${x.setup ? ` <span title="Set-up step: ${x.setup === "first" ? "right first try" : x.setup === "retry" ? "right on 2nd try" : "had to be shown"}">📝${x.setup === "first" ? "✓" : x.setup === "retry" ? "↻" : "✗"}</span>` : ""}${x.chat ? ` <span title="Talked with the tutor before answering">💬</span>` : ""}</td>
            <td class="small">${K.esc(skillName(s.subject, x.skill))}<br><span class="muted">${x.standard || ""} · D${x.difficulty}${it.ai ? " · AI" : ""}</span></td>
            <td class="small"><details><summary>${K.esc(strip(it.stem).slice(0, 110))}${strip(it.stem).length > 110 ? "…" : ""}</summary>
              <div class="logq">${K.html(it.stem, !!it.ai)}${it.choices ? `<ol type="A">${it.choices.map(c => `<li>${K.html(c, !!it.ai)}</li>`).join("")}</ol>` : ""}<div class="muted">${K.html(it.explain, !!it.ai)}</div></div></details></td>
            <td class="small">${K.esc(strip(K.answerText(it, x.given)))}</td><td class="small">${K.esc(strip(K.correctText(it)))}</td>
            <td>${x.correct ? "✅" : "❌"}</td></tr>`;
        }).join("")}</tbody></table>
        ${Object.keys(r.teachResults || {}).length ? `<p class="small">Taught: ${Object.entries(r.teachResults).map(([sk, v]) => `${K.esc(skillName(s.subject, sk))} — ${v === "passed" ? "✅ passed practice" : "🔴 needs more work"}`).join("; ")}</p>` : ""}`).join("")}
    </details>`;
  }

  function settings() {
    const st = K.state.settings;
    const gradeOpts = (v, lo = 1, hi = 8) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).map(g => `<option ${g === +v ? "selected" : ""}>${g}</option>`).join("");
    $("#pbody").innerHTML = `
      <div class="card"><h3>Kids</h3>
        ${st.kids.map((k, ki) => `<fieldset class="kidset"><legend>${k.avatar} ${K.esc(k.name)}</legend>
          <label>Name <input data-k="${ki}" data-f="name" value="${K.esc(k.name)}"></label>
          <label>Avatar <select data-k="${ki}" data-f="avatar">${K.AVATARS.map(a => `<option ${a === k.avatar ? "selected" : ""}>${a}</option>`).join("")}</select></label>
          <label>PIN <input data-k="${ki}" data-f="pin" value="${K.esc(k.pin)}" maxlength="4" inputmode="numeric" pattern="[0-9]{4}"></label>
          <label>School grade <select data-k="${ki}" data-f="grade">${gradeOpts(k.grade, 1, 8)}</select></label>
          ${Object.entries(K.SUBJECTS).map(([sid, s]) => `<label>${s.name}: check-up grade <select data-k="${ki}" data-s="${sid}" data-f="start">${gradeOpts(k.subjects[sid].start, 3, 8)}</select></label>
            <label>${s.name}: climb up to grade <select data-k="${ki}" data-s="${sid}" data-f="max">${gradeOpts(k.subjects[sid].max, 3, 10)}</select></label>`).join("")}
          ${Object.entries(K.SUBJECTS).map(([sid, s]) => `<label class="full">${s.name} focus benchmarks (from FAST report, comma-separated)
            <textarea data-focus="${ki}" data-s="${sid}" rows="2">${K.esc(((k.focus || {})[sid] || []).join(", "))}</textarea></label>`).join("")}
          <button class="btn small danger" data-reset="${k.id}">Reset ${K.esc(k.name)}'s progress…</button>
        </fieldset>`).join("")}
        <p class="muted small">Grades with a built-in question bank: Math ${KIDS_BANK.grades("math").join(", ") || "none"} · Reading ${KIDS_BANK.grades("ela").join(", ") || "none"}. Higher grades need AI practice turned on.</p>
      </div>
      <div class="card"><h3>Test settings</h3>
        <label>Parent PIN <input id="ppin" value="${K.esc(st.parentPin)}" maxlength="4" inputmode="numeric"></label>
        <label>Test style <select id="tmode"><option value="explore" ${st.testMode !== "classic" ? "selected" : ""}>Explorer — adaptive, keeps going until it finds the tricky spots (recommended)</option><option value="classic" ${st.testMode === "classic" ? "selected" : ""}>Classic — fixed check-up, then challenge rounds</option></select></label>
        <label>Explorer: most questions in one test <input id="xmax" type="number" min="20" max="150" value="${st.exploreMax || 80}"></label>
        <label>Explorer: skills to teach right after the test <input id="tmax" type="number" min="1" max="15" value="${st.teachMax || 6}"></label>
        <label>Classic: check-up length (questions) <input id="tlen" type="number" min="10" max="30" value="${st.testLength}"></label>
        <label>Classic: challenge round length <input id="clen" type="number" min="5" max="25" value="${st.climbLength}"></label>
        <label><input type="checkbox" id="autolvl" ${st.autoLevel !== false ? "checked" : ""}> Start each mission at the kid's level (highest grade passed). Untick to always start at the check-up grade.</label>
        <label>📝 “Set it up first” on math word problems <select id="setupm"><option value="all" ${(st.setupMode || "all") === "all" ? "selected" : ""}>During tests and practice</option><option value="practice" ${st.setupMode === "practice" ? "selected" : ""}>Practice only</option><option value="off" ${st.setupMode === "off" ? "selected" : ""}>Off</option></select></label>
        <label><input type="checkbox" id="tutoron" ${(st.tutor || {}).enabled !== false ? "checked" : ""}> 💬 Tutor chat on questions and lessons (needs AI turned on)</label>
        <label><input type="checkbox" id="tutortest" ${(st.tutor || {}).inTests !== false ? "checked" : ""}> Allow the tutor during tests. It only explains what a question is asking, and those answers are marked 💬 in the report.</label>
        <label>Practice questions per missed skill <input id="plen" type="number" min="2" max="6" value="${st.practiceCount}"></label>
        <label>After 2 challenge grades, keep climbing while score ≥ <input id="keep" type="number" min="50" max="100" value="${Math.round(st.keepClimbingAt * 100)}">%</label>
      </div>
      <div class="card"><h3>☁️ Cloud sync</h3>
        <p class="small muted">Saves progress and settings to your private GitHub repo so every computer shares them. Enter this once on each computer. The token stays on this device only.</p>
        <label>Data repo <input id="cloudrepo" value="${K.esc(K.sync.cfg().repo)}" placeholder="owner/repo"></label>
        <label>GitHub token <input id="cloudtoken" type="password" value="${K.esc(K.sync.cfg().token)}" placeholder="github_pat_..." autocomplete="off"></label>
        <p class="small muted">Create one at github.com → Settings → Developer settings → Fine-grained tokens: Repository access “Only select repositories” → <b>${K.esc(K.sync.cfg().repo || "your data repo")}</b>; Permissions → Contents: <b>Read and write</b>.</p>
        <button class="btn small" id="cloudsave">Save &amp; sync now</button> <span id="cloudres" class="small">${cloudStatusText()}</span>
      </div>
      <div class="card"><h3>🤖 AI practice (optional)</h3>
        ${FRAMED ? `<p class="small"><b>Note:</b> AI practice can't connect from inside the claude.ai page. It works when the app is opened from its own web address or from the files on a computer.</p>` : ""}
        <p class="small muted">When on, the app asks Claude to write extra practice questions when the built-in bank runs out for a skill, builds rounds for grades beyond the bank, writes the “set it up first” steps for math word problems, powers the 💬 tutor chat, and adds an “explain my mistake another way” button. Needs an Anthropic API key (console.anthropic.com). The key is stored only on this device.</p>
        <label><input type="checkbox" id="aion" ${st.ai.enabled ? "checked" : ""}> Turn on AI practice</label>
        <label>API key <input id="aikey" type="password" value="${K.esc(st.ai.apiKey)}" placeholder="sk-ant-..." autocomplete="off"></label>
        <label>Model <input id="aimodel" value="${K.esc(st.ai.model)}"></label>
        <button class="btn small" id="aitest">Test connection</button> <span id="aires" class="small"></span>
      </div>
      <div class="card"><h3>Backup</h3>
        <p class="small muted">Progress is saved in this browser only. Make a backup now and then (and before clearing Safari data).</p>
        <div class="row" style="justify-content:flex-start">
          ${FRAMED ? "" : `<button class="btn small" id="exp">⬇ Download backup file</button>`}
          <button class="btn small" id="copybk">📋 Copy backup text</button>
          <label class="btn small">⬆ Restore from file <input type="file" id="imp" accept="application/json,.json" hidden></label>
        </div>
        <label class="full">Or paste backup text here to restore <textarea id="bktext" rows="3" placeholder="Paste the copied backup text"></textarea></label>
        <button class="btn small" id="restoretxt">Restore pasted backup</button> <span id="bkres" class="small"></span>
      </div>
      <div class="row"><button class="btn primary big" id="save">Save settings</button></div>`;
    on("[data-reset]", "click", e => {
      const id = e.currentTarget.dataset.reset;
      const name = st.kids.find(k => k.id === id).name;
      ask(`Erase ALL of ${name}'s progress and history? This can't be undone (make a backup first).`, "Erase").then(yes => {
        if (!yes) return;
        delete K.state.data[id]; K.kidData(K.state, id).resetAt = Date.now(); K.save(); toast("Progress erased."); settings();
      });
    });
    on("#exp", "click", K.exportBackup);
    on("#copybk", "click", () => {
      const txt = JSON.stringify(K.state);
      const done = () => { $("#bkres").textContent = "✅ Copied. Paste it into a note or email to keep it safe."; };
      const fallback = () => { const ta = $("#bktext"); ta.value = txt; ta.focus(); ta.select(); $("#bkres").textContent = "Selected — press Copy."; };
      try { navigator.clipboard.writeText(txt).then(done, fallback); } catch (e) { fallback(); }
    });
    on("#restoretxt", "click", () => {
      const txt = $("#bktext").value.trim(); if (!txt) return;
      ask("Replace everything on this device with the pasted backup?", "Restore").then(yes => {
        if (!yes) return;
        try {
          const stt = JSON.parse(txt);
          if (stt.version !== 1 || !stt.settings || !stt.data) throw new Error("That isn't a Learning Quest backup.");
          localStorage.setItem(K.STORE_KEY, JSON.stringify(stt)); K.state = K.loadState(); toast("Backup restored."); parent();
        } catch (e) { $("#bkres").textContent = "❌ " + e.message; }
      });
    });
    on("#imp", "change", e => {
      const f = e.target.files[0]; if (!f) return;
      ask("Replace everything on this device with the backup file?", "Restore").then(yes => {
        if (yes) K.importBackup(f, err => { toast(err ? "Restore failed: " + err.message : "Backup restored."); parent(); });
      });
    });
    on("#cloudsave", "click", async () => {
      K.sync.setCfg({ repo: $("#cloudrepo").value.trim(), token: $("#cloudtoken").value.trim() });
      $("#cloudres").textContent = "⏳ Syncing…";
      const changed = await K.sync.now();
      $("#cloudres").innerHTML = cloudStatusText();
      if (changed) { toast("Pulled progress from the cloud."); setTimeout(parent, 800); }
    });
    on("#aitest", "click", async () => {
      collect(); K.state.settings.updatedAt = Date.now(); K.save();
      const out = $("#aires"); out.textContent = "Testing…";
      if (!K.ai.ready()) { out.textContent = "Turn AI on and enter a key first."; return; }
      try { const r = await K.ai.test(); out.textContent = "✅ Connected (" + r.slice(0, 20) + ")"; } catch (e) { out.textContent = "❌ " + e.message; }
    });
    function collect() {
      app.querySelectorAll("[data-k]").forEach(el => {
        const k = st.kids[+el.dataset.k], f = el.dataset.f;
        let v = el.value;
        if (["grade", "start", "max"].includes(f)) v = +v;
        if (el.dataset.s) k.subjects[el.dataset.s][f] = v; else k[f] = v;
      });
      app.querySelectorAll("[data-focus]").forEach(el => {
        const k = st.kids[+el.dataset.focus];
        k.focus = k.focus || {};
        k.focus[el.dataset.s] = el.value.split(/[,\s]+/).map(x => x.trim()).filter(Boolean);
      });
      st.kids.forEach(k => Object.values(k.subjects).forEach(s => { if (s.max < s.start) s.max = s.start; }));
      st.parentPin = $("#ppin").value.trim() || st.parentPin;
      st.testLength = Math.max(10, Math.min(30, +$("#tlen").value || 24));
      st.climbLength = Math.max(5, Math.min(25, +$("#clen").value || 15));
      st.autoLevel = $("#autolvl").checked;
      st.testMode = $("#tmode").value;
      st.exploreMax = Math.max(20, Math.min(150, +$("#xmax").value || 80));
      st.teachMax = Math.max(1, Math.min(15, +$("#tmax").value || 6));
      st.practiceCount = Math.max(2, Math.min(6, +$("#plen").value || 3));
      st.keepClimbingAt = Math.max(0.5, Math.min(1, (+$("#keep").value || 80) / 100));
      st.setupMode = $("#setupm").value;
      st.tutor = { enabled: $("#tutoron").checked, inTests: $("#tutortest").checked };
      st.ai.enabled = $("#aion").checked;
      st.ai.apiKey = $("#aikey").value.trim();
      st.ai.model = $("#aimodel").value.trim() || "claude-opus-5-5";
    }
    on("#save", "click", () => {
      const bad = st.kids.length && [...app.querySelectorAll('[data-f="pin"]')].some(i => !/^\d{4}$/.test(i.value)) || !/^\d{4}$/.test($("#ppin").value);
      if (bad) return toast("PINs must be exactly 4 digits.");
      collect(); K.state.settings.updatedAt = Date.now(); K.save(); toast("Settings saved."); parent();
    });
  }

  /* ================= boot ================= */
  K.state = K.loadState();
  K.saveLocal();
  login();
  if (K.sync.enabled()) K.sync.now().then(changed => { if (changed && !UI.kidId && document.querySelector(".login")) login(); });
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
