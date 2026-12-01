/* 💻 Computer Science hub: 🤖 robot puzzles and 🐍 real Python (the 🧠 quiz uses the normal question engine).

   Sessions: { id, subject: "cs", cs: "robot"|"python", kidId, status, startedAt, updatedAt, finishedAt, stars,
               rounds: [{ kind: "robot"|"python", phase: "play", responses: [], teachResults: {}, missedSkills: [],
                          log: [{ n | id, ok, blocks?, stars?, tries?, at }] }] }
   Progress (next robot level, solved Python challenges) is derived from all CS sessions, so it syncs like everything else. */
K.cs = (function () {
  const A = () => K.app;
  /* built-in challenges + any written overnight (cached on this device), in level order */
  const PY = () => {
    let extra = [];
    try { extra = JSON.parse(localStorage.getItem("kidsLearn.pyExtra") || "[]"); } catch (e) {}
    const base = window.KIDS_PY || [], ids = new Set(base.map(c => c.id));
    return base.concat(extra.filter(c => c && c.id && !ids.has(c.id))).sort((a, b) => a.level - b.level);
  };

  /* ---------------- progress ---------------- */
  const logs = (kd, kind) => kd.sessions.filter(s => s.cs === kind).flatMap(s => (s.rounds[0] && s.rounds[0].log) || []);
  function robotLevel(kd) { return 1 + Math.max(0, ...logs(kd, "robot").filter(l => l.ok).map(l => l.n)); }
  /* stars are re-scored from the blocks used, so a fixed par (e.g. Turns levels before 2026-12) gives the right count */
  function robotStars(kd) { const best = {}; logs(kd, "robot").filter(l => l.ok).forEach(l => { const st = l.blocks ? K.robot.stars(K.robot.level(l.n), l.blocks) : l.stars || 1; best[l.n] = Math.max(best[l.n] || 0, st, l.stars || 1); }); return best; }
  function pySolved(kd) { return new Set(logs(kd, "python").filter(l => l.ok).map(l => l.id)); }
  function nextPy(kd) { const done = pySolved(kd); return PY().find(c => !done.has(c.id)) || null; }

  function newSession(kd, kidId, kind) {
    const sess = { id: K.uid(), subject: "cs", cs: kind, kidId, status: "active", startedAt: Date.now(), updatedAt: Date.now(), finishedAt: null,
      stars: 0, usedItems: [], roundIdx: 0, rounds: [{ kind, phase: "play", responses: [], teachResults: {}, missedSkills: [], log: [] }] };
    kd.sessions.push(sess);
    K.save();
    return sess;
  }
  function addStars(kd, sess, n) { kd.stars += n; sess.stars = (sess.stars || 0) + n; }
  function finish(sess) { sess.status = "done"; sess.finishedAt = Date.now(); K.save(); }

  function run(sess) { return sess.cs === "python" ? python(sess) : robot(sess); }

  /* ================= 🤖 Robot puzzles ================= */
  const OPS = { fwd: "⬆️ Forward", left: "↰ Turn left", right: "↱ Turn right", repeat: "🔁 Repeat", until: "⏳ Repeat until 🏁", ifwall: "❓ If wall ahead" };
  const ARROW = ["⬆", "➡", "⬇", "⬅"];

  function robot(sess) {
    const { render, on, $, logEv } = A();
    const kd = A().kd();
    const n = robotLevel(kd);
    const world = K.robot.level(n);
    const firstOfTier = K.robot.tierOf(n - 1) !== K.robot.tierOf(n) || n === 1;
    let prog = [], path = [];            // path: where new blocks go: [] = top level; [i,"body"|"then"|"else"] pairs
    let tries = 0, playing = null;
    const box = () => path.reduce((list, step, i) => i % 2 ? list : list[step][path[i + 1]], prog);
    const draw = () => {
      render(`<div class="page cs-robot">
        <header class="topbar"><span class="rtitle">🤖 Level ${n} · ${K.esc(world.tier)}</span><span class="count">⭐ par ${world.par} blocks</span>${A().pauseBtn()}</header>
        ${firstOfTier ? `<div class="callout">💡 <b>${K.esc(world.tier)}:</b> ${K.esc(world.teach)}</div>` : ""}
        <div class="robot-wrap">
          <div class="robot-board">${boardSVG(world)}</div>
          <div class="robot-side">
            <p class="small muted">Get the robot to 🏁 and collect every 💎. Tap blocks to build a program; tap ✕ on a block to remove it.</p>
            <div class="palette">${world.blocks.map(b => `<button class="btn small" data-add="${b}">${OPS[b]}</button>`).join("")}
              ${path.length ? `<button class="btn small ghost" data-out="1">⤴ Done with this block</button>` : ""}
              ${path.length && path[path.length - 1] === "then" ? `<button class="btn small ghost" data-else="1">↪ Else…</button>` : ""}</div>
            <div class="prog">${progHTML(prog, [])}</div>
            <p class="small">Blocks used: <b>${K.robot.count(prog)}</b>${world.maxBlocks ? ` of at most ${world.maxBlocks}` : ""}</p>
            <div class="row" style="justify-content:flex-start"><button class="btn primary" id="run" ${prog.length ? "" : "disabled"}>▶ Run</button>
              <button class="btn ghost" id="clear">🗑 Clear</button><button class="btn ghost" id="done">I'm done for today</button></div>
            <div id="msg"></div>
          </div></div></div>`);
      A().bindPause();
      on("[data-add]", "click", e => { add(e.currentTarget.dataset.add); });
      on("[data-out]", "click", () => { path = path.slice(0, -2); draw(); });
      on("[data-else]", "click", () => { path = path.slice(0, -1).concat("else"); draw(); });
      on("[data-del]", "click", e => { e.stopPropagation(); del(JSON.parse(e.currentTarget.dataset.del)); });
      on("[data-n]", "click", e => { e.stopPropagation(); const [p, dlt] = JSON.parse(e.currentTarget.dataset.n); const b = at(p); b.n = Math.max(2, Math.min(12, b.n + dlt)); draw(); });
      on("[data-into]", "click", e => { path = JSON.parse(e.currentTarget.dataset.into); draw(); });
      on("#clear", "click", () => { prog = []; path = []; draw(); });
      on("#run", "click", go);
      on("#done", "click", () => { finish(sess); A().summary(sess); });
    };
    const at = p => p.reduce((list, step, i) => i % 2 ? list : (i === p.length - 1 ? list[step] : list[step][p[i + 1]]), prog);
    function add(op) {
      if (world.maxBlocks && K.robot.count(prog) >= world.maxBlocks) { $("#msg").innerHTML = `<p class="callout">That's the most blocks allowed here. Can a 🔁 loop do it with fewer?</p>`; return; }
      const list = box(), b = { op };
      if (op === "repeat") { b.n = 3; b.body = []; }
      if (op === "until") b.body = [];
      if (op === "ifwall") { b.then = []; b.else = []; }
      list.push(b);
      if (b.body || b.then) path = path.concat([list.length - 1, b.body ? "body" : "then"]);
      draw();
    }
    function del(p) {
      const list = p.length === 1 ? prog : at(p.slice(0, -2))[p[p.length - 2]];
      list.splice(p[p.length - 1], 1);
      path = [];
      draw();
    }
    function go() {
      tries++;
      const res = K.robot.run(world, prog);
      const used = K.robot.count(prog);
      clearInterval(playing);
      let i = 0;
      $("#run").disabled = true;
      playing = setInterval(() => {
        const s = res.trace[i];
        const el = document.getElementById("bot");
        if (el && s) { el.setAttribute("x", s.x * 44 + 22); el.setAttribute("y", s.y * 44 + 30); el.textContent = ARROW[s.d]; if (s.bonk) el.classList.add("bonk"); }
        const g = s && document.getElementById(`gem-${s.x}-${s.y}`); if (g) g.style.opacity = 0.15;
        if (++i >= res.trace.length) { clearInterval(playing); result(res, used); }
      }, 260);
    }
    function result(res, used) {
      const log = sess.rounds[0].log;
      if (res.ok) {
        const st = K.robot.stars(world, used);
        log.push({ n, ok: true, blocks: used, stars: st, tries, at: Date.now() });
        addStars(kd, sess, st);
        sess.updatedAt = Date.now(); K.save();
        logEv("robot-level", { s: "cs", n, stars: st, blocks: used });
        $("#msg").innerHTML = `<div class="feedback good"><h3>${"⭐".repeat(st)} Level ${n} solved!</h3><p>${used <= world.par ? "Perfect — the fewest blocks possible!" : `You used ${used} blocks. It can be done in ${world.par} — try for 3 stars another time.`}</p>
          <div class="row" style="justify-content:flex-start"><button class="btn primary" id="next">Next level →</button></div></div>`;
        A().on("#next", "click", () => robot(sess));
      } else {
        $("#msg").innerHTML = `<div class="feedback bad"><h3>Not yet!</h3><p>${K.esc(res.why)}</p><p class="small muted">Change your program and press Run again.</p></div>`;
        $("#run").disabled = false;
        if (tries === 3) A().toast("💡 Tip: say each step out loud and point at the robot as you go.");
      }
    }
    draw();
  }
  function progHTML(list, base) {
    if (!list.length) return `<div class="pblock empty" data-into='${JSON.stringify(base.length ? base : [])}'>${base.length ? "(empty — add blocks here)" : "Your program is empty. Tap a block above."}</div>`;
    return list.map((b, i) => {
      const p = base.concat(i);
      const del = `<button class="pdel" data-del='${JSON.stringify(p)}' aria-label="Remove">✕</button>`;
      if (b.op === "repeat") return `<div class="pblock loop"><div class="phead">🔁 Repeat <button class="pn" data-n='${JSON.stringify([p, -1])}'>−</button><b>${b.n}</b><button class="pn" data-n='${JSON.stringify([p, 1])}'>+</button> times ${del}</div>
        <div class="pbody" data-into='${JSON.stringify(p.concat("body"))}'>${progHTML(b.body, p.concat("body"))}</div></div>`;
      if (b.op === "until") return `<div class="pblock loop"><div class="phead">⏳ Repeat until 🏁 ${del}</div><div class="pbody" data-into='${JSON.stringify(p.concat("body"))}'>${progHTML(b.body, p.concat("body"))}</div></div>`;
      if (b.op === "ifwall") return `<div class="pblock cond"><div class="phead">❓ If wall ahead ${del}</div><div class="pbody" data-into='${JSON.stringify(p.concat("then"))}'>${progHTML(b.then, p.concat("then"))}</div>
        <div class="phead">else</div><div class="pbody" data-into='${JSON.stringify(p.concat("else"))}'>${progHTML(b.else, p.concat("else"))}</div></div>`;
      return `<div class="pblock">${OPS[b.op]} ${del}</div>`;
    }).join("");
  }
  function boardSVG(w) {
    let s = "";
    for (let y = 0; y < w.h; y++) for (let x = 0; x < w.w; x++) {
      const k = x + "," + y;
      s += `<rect x="${x * 44}" y="${y * 44}" width="44" height="44" class="${w.walls.has(k) ? "wall" : "cell"}"/>`;
      if (w.gems.has(k)) s += `<text id="gem-${x}-${y}" x="${x * 44 + 22}" y="${y * 44 + 30}" text-anchor="middle" font-size="22">💎</text>`;
      if (w.goal === k) s += `<text x="${x * 44 + 22}" y="${y * 44 + 30}" text-anchor="middle" font-size="24">🏁</text>`;
    }
    s += `<text id="bot" class="bot" x="${w.start.x * 44 + 22}" y="${w.start.y * 44 + 30}" text-anchor="middle" font-size="26">${ARROW[w.start.d]}</text>`;
    return `<svg viewBox="0 0 ${w.w * 44} ${w.h * 44}" role="img" aria-label="Robot puzzle board">${s}</svg>`;
  }

  /* ================= 🐍 Python ================= */
  let worker = null, wready = false, reqId = 0;
  const pending = {};
  function getWorker() {
    if (worker) return worker;
    worker = new Worker("js/pyworker.js");
    wready = false;
    worker.onmessage = e => {
      const m = e.data;
      if (m.ready) { wready = true; const s = document.getElementById("pystatus"); if (s) s.textContent = "🐍 Python is ready."; return; }
      if (m.loadError) { K.report("cs", "Python failed to load: " + m.loadError); const s = document.getElementById("pystatus"); if (s) s.textContent = "❌ Python couldn't load (check the internet connection)."; return; }
      if (m.id && pending[m.id]) { pending[m.id](m); delete pending[m.id]; }
    };
    return worker;
  }
  /* Send code to the worker; end it if the program runs too long (an endless loop). */
  function pyCall(msg) {
    return new Promise(resolve => {
      const id = ++reqId, w = getWorker();
      let timer = null;
      pending[id] = m => { clearTimeout(timer); resolve(m); };
      const arm = () => { timer = setTimeout(() => {
        if (!wready) return arm();                             // still downloading Python: keep waiting
        delete pending[id]; worker.terminate(); worker = null;
        resolve({ id, timeout: true });
      }, 6000); };
      arm();
      w.postMessage(Object.assign({ id }, msg));
    });
  }

  function python(sess, pick) {
    const { render, on, $, logEv } = A();
    const kd = A().kd();
    const done = pySolved(kd);
    const ch = pick || nextPy(kd);
    if (!ch) { render(`<div class="page narrow"><div class="card results"><div class="big-emoji">🏆</div><h2>You've solved every Python challenge!</h2><p>New ones are added over time.</p><div class="row"><button class="btn primary" id="h">Back</button></div></div></div>`); on("#h", "click", () => { finish(sess); A().home(); }); return; }
    const draftKey = "kidsLearn.py." + ch.id;
    let code = ""; try { code = localStorage.getItem(draftKey) || ""; } catch (e) {}
    if (!code) code = ch.starter || "";
    const needsInput = /input\(/.test(ch.starter + ch.solution);
    let fails = 0;
    getWorker();
    const levels = [...new Set(PY().map(c => c.level))];
    render(`<div class="page cs-py">
      <header class="topbar"><span class="rtitle">🐍 Level ${ch.level} · ${K.esc(ch.title)}</span><span class="count">${done.size} of ${PY().length} solved</span>${A().pauseBtn()}</header>
      <div class="pylevels">${levels.map(l => { const cs = PY().filter(c => c.level === l); return `<span class="${l === ch.level ? "now" : ""}">L${l} ${cs.map(c => `<button class="pydot ${done.has(c.id) ? "ok" : ""} ${c.id === ch.id ? "cur" : ""}" data-pick="${c.id}" title="${K.esc(c.title)}"></button>`).join("")}</span>`; }).join("")}</div>
      <div class="card">
        <div class="pyprompt">${K.html(ch.prompt)}</div>
        <textarea id="code" class="code" spellcheck="false" autocapitalize="off" autocomplete="off" rows="10">${K.esc(code)}</textarea>
        ${needsInput ? `<label class="full small">Input for ▶ Run (one answer per line) <textarea id="stdin" class="code small" rows="2" placeholder="Type what the program will ask for"></textarea></label>` : ""}
        <div class="row" style="justify-content:flex-start">
          <button class="btn" id="runpy">▶ Run</button><button class="btn primary" id="check">✅ Check</button>
          <button class="btn ghost" id="hint">💡 Hint</button><button class="btn ghost hidden" id="sol">👀 Show a solution</button>
          <button class="btn ghost" id="donepy">I'm done for today</button></div>
        <p class="small muted" id="pystatus">${wready ? "🐍 Python is ready." : "⏳ Starting Python (the first time takes a little while)…"}</p>
        <pre class="pyout" id="out"></pre>
        <div id="res"></div>
      </div></div>`);
    A().bindPause();
    const ta = $("#code");
    ta.addEventListener("keydown", e => {
      if (e.key === "Tab") { e.preventDefault(); const s = ta.selectionStart; ta.value = ta.value.slice(0, s) + "    " + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 4; }
    });
    ta.addEventListener("input", () => { try { localStorage.setItem(draftKey, ta.value); } catch (e) {} });
    on("[data-pick]", "click", e => python(sess, PY().find(c => c.id === e.currentTarget.dataset.pick)));
    on("#hint", "click", () => { $("#res").innerHTML = `<div class="callout hint">💡 ${K.html(ch.hint)}</div>`; });
    on("#sol", "click", () => { $("#res").innerHTML = `<div class="explain"><h4>One way to solve it</h4><pre class="code">${K.esc(ch.solution)}</pre>${K.html(ch.explain || "")}</div>`; logEv("py-solution-shown", { s: "cs", id: ch.id }); });
    on("#donepy", "click", () => { finish(sess); A().summary(sess); });
    on("#runpy", "click", async () => {
      const stdin = needsInput ? $("#stdin").value.replace(/\s+$/, "") : "";
      const asks = (ta.value.replace(/#.*$/gm, "").match(/\binput\s*\(/g) || []).length;
      const given = stdin ? stdin.split("\n").length : 0;
      if (needsInput && asks && given < asks && !/\b(for|while)\b/.test(ta.value)) {
        // the program will ask for answers the kid hasn't typed yet: say so instead of crashing with EOFError
        $("#out").textContent = `⌨️ Your program asks for ${asks} answer${asks > 1 ? "s" : ""} with input(). Type ${asks > 1 ? "them" : "it"} in the "Input for ▶ Run" box above${asks > 1 ? ", one per line" : ""}, then press ▶ Run again.`;
        const box = $("#stdin"); box.focus(); box.classList.add("nudge"); setTimeout(() => box.classList.remove("nudge"), 1500);
        return;
      }
      $("#out").textContent = "Running…";
      const m = await pyCall({ code: ta.value, stdin });
      if (!$("#out")) return;
      const eof = m.error && /EOFError/.test(m.error);
      $("#out").textContent = m.timeout ? "⏱ Your program ran too long and was stopped. Is there a loop that never ends?"
        : eof ? (m.stdout || "") + "\n⌨️ Your program asked for more answers than you typed. Add another line in the \"Input for ▶ Run\" box, then press ▶ Run again."
        : (m.stdout || "") + (m.error ? "\n❌ " + m.error : "") || "(nothing was printed)";
    });
    on("#check", "click", async () => {
      $("#check").disabled = true; $("#res").innerHTML = `<p class="muted">Checking…</p>`;
      const m = await pyCall({ code: ta.value, tests: ch.tests });
      $("#check").disabled = false;
      if (m.timeout || m.error) { $("#res").innerHTML = `<div class="feedback bad"><p>${m.timeout ? "⏱ Your program ran too long and was stopped. Is there a loop that never ends?" : K.esc(m.error)}</p></div>`; return; }
      const ok = m.results.every(r => r.pass);
      sess.rounds[0].log.push({ id: ch.id, ok, tries: ++fails, at: Date.now() });
      sess.updatedAt = Date.now(); K.save();
      if (ok) {
        addStars(kd, sess, 5); K.save();
        logEv("py-solved", { s: "cs", id: ch.id, tries: fails });
        try { localStorage.removeItem(draftKey); } catch (e) {}
        $("#res").innerHTML = `<div class="feedback good"><h3>🎉 All ${m.results.length} tests passed! +5 ⭐</h3>${K.html(ch.explain || "")}<div class="row" style="justify-content:flex-start"><button class="btn primary" id="nextpy">Next challenge →</button></div></div>`;
        on("#nextpy", "click", () => python(sess));
      } else {
        $("#res").innerHTML = `<div class="feedback bad"><h3>${m.results.filter(r => r.pass).length} of ${m.results.length} tests passed</h3><ul class="tests">${m.results.map(r => `<li class="${r.pass ? "ok" : "bad"}">${r.pass ? "✅" : "❌"}
          ${r.expr ? `<code>${K.esc(r.expr)}</code>` : r.stdin ? `input <code>${K.esc(r.stdin.replace(/\n/g, " ⏎ "))}</code>` : "output"} — expected <code>${K.esc(r.expect)}</code>${r.pass ? "" : `, got <code>${K.esc(r.error ? "error: " + r.error : r.got || "(nothing)")}</code>`}</li>`).join("")}</ul></div>`;
        if (fails >= 3) $("#sol").classList.remove("hidden");
      }
    });
  }

  /* ================= summary ================= */
  function summary(sess) {
    const { render, on } = A();
    const log = sess.rounds[0].log || [];
    const solved = log.filter(l => l.ok);
    render(`<div class="page narrow"><div class="card results">
      <div class="big-emoji">${sess.cs === "python" ? "🐍" : "🤖"}</div><h2>Nice coding!</h2>
      ${sess.stars ? `<p class="bigstars">+${sess.stars} ⭐</p>` : ""}
      <p>${sess.cs === "python" ? `You solved ${solved.length} challenge${solved.length === 1 ? "" : "s"} today.` : `You solved ${solved.length} level${solved.length === 1 ? "" : "s"} today.`}</p>
      <div class="row"><button class="btn primary big" id="home">Back home</button></div></div></div>`);
    on("#home", "click", A().home);
  }

  return { run, summary, newSession, robotLevel, robotStars, pySolved, nextPy, challenges: PY, pyCall, warmPython: getWorker, pyReady: () => wready };
})();
