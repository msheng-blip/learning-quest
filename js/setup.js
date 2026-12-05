/* "Set it up first": before a math word problem can be answered, the kid picks (or builds with
   tiles) the number sentence / formula that models it. Setups are written by Claude on first use
   and cached per kid in kd.aiSetups[itemId]. Records how it went: "first" | "retry" | "shown". */
K.setup = (function () {
  const OPS = { "+": "+", "-": "−", "*": "×", "/": "÷" };

  /* ---------- tiny arithmetic evaluator over tokens {k:"n",v}|{k:"op",v}|{k:"("}|{k:")"} ---------- */
  function tokenize(str) {
    const out = [];
    const s = String(str).replace(/×/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-");
    const re = /\s*(\d+(?:\.\d+)?|\.\d+|[-+*/()])/y;
    let m, i = 0;
    while (i < s.length) {
      re.lastIndex = i;
      m = re.exec(s);
      if (!m) { if (/^\s*$/.test(s.slice(i))) break; return null; }
      const t = m[1];
      if (/[\d.]/.test(t[0])) out.push({ k: "n", v: +t });
      else if (t === "(" || t === ")") out.push({ k: t });
      else out.push({ k: "op", v: t });
      i = re.lastIndex;
    }
    return out;
  }
  function evalTokens(toks) {
    let i = 0;
    const peek = () => toks[i];
    function primary() {
      const t = toks[i++];
      if (!t) throw 0;
      if (t.k === "n") return t.v;
      if (t.k === "op" && t.v === "-") return -primary();
      if (t.k === "(") { const v = expr(); if (!toks[i] || toks[i++].k !== ")") throw 0; return v; }
      throw 0;
    }
    function term() {
      let v = primary();
      while (peek() && peek().k === "op" && (peek().v === "*" || peek().v === "/")) {
        const op = toks[i++].v, r = primary();
        if (op === "/" && r === 0) throw 0;
        v = op === "*" ? v * r : v / r;
      }
      return v;
    }
    function expr() {
      let v = term();
      while (peek() && peek().k === "op" && (peek().v === "+" || peek().v === "-")) { const op = toks[i++].v; const r = term(); v = op === "+" ? v + r : v - r; }
      return v;
    }
    try { const v = expr(); return i === toks.length && isFinite(v) ? v : null; } catch (e) { return null; }
  }
  const evalExpr = s => { const t = tokenize(s); return t && t.length ? evalTokens(t) : null; };
  const same = (a, b) => a != null && b != null && Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b));
  const plain = h => String(h || "").replace(/<[^>]+>/g, " ").replace(/\{\{\s*(-?\d+)?\s*(-?\d+)\/(\d+)\s*\}\}/g, (m, w, n, d) => (w ? w + " " : "") + n + "/" + d).replace(/\s+/g, " ").trim();

  function target(item) {
    if (item.type === "numeric") return K.parseNum(item.answer);
    if (item.type === "mc") return K.parseNum(plain(item.choices[item.answer]));
    return null;
  }

  /* Numbers the correct expression uses — they must all be tiles, or the setup can't be built. */
  function exprNumbers(expr) {
    const t = tokenize(expr || "");
    return t ? t.filter(x => x.k === "n").map(x => String(x.v)) : [];
  }
  function withAllTiles(st) {
    if (!st || !st.applicable || !st.expr) return st;
    const have = new Set((st.numbers || []).map(x => String(K.parseNum(x))));
    const missing = exprNumbers(st.expr).filter(n => !have.has(String(K.parseNum(n))));
    return missing.length ? Object.assign({}, st, { numbers: [...new Set((st.numbers || []).concat(missing))] }) : st;
  }

  /* Validate what the AI wrote; decide whether tile-building is safe for this item. */
  function clean(item, st) {
    if (!st || !st.applicable) return { applicable: false };
    const a = st.answer | 0;
    if (!Array.isArray(st.choices) || st.choices.length !== 4 || a < 0 || a > 3) return { applicable: false };
    const numbers = [...new Set((st.numbers || []).map(x => String(x).trim()).filter(x => K.parseNum(x) != null).concat(exprNumbers(st.expr)))].slice(0, 10);
    const uses = (st.uses || []).map(x => String(x).trim()).filter(x => numbers.includes(x));
    const v = st.expr ? evalExpr(st.expr) : null;
    const build = !!(numbers.length >= 2 && uses.length >= 2 && same(v, target(item)));
    return {
      applicable: true, prompt: st.prompt || "Which setup matches the problem?",
      choices: st.choices, answer: a, why: (st.why || []).slice(0, 4), expr: st.expr || "", uses, numbers, build,
    };
  }

  const cfgMode = () => (K.state.settings.setupMode || "all");
  function enabledFor(subject, mode) {
    if (subject !== "math") return false;
    const m = cfgMode();
    if (m === "off") return false;
    return mode === "test" ? m === "all" : true;
  }

  function prefetch(kd, items, subject) {
    if (!enabledFor(subject, "practice") || !K.ai.ready()) return;
    const list = items.filter(Boolean).filter(it => !(kd.aiSetups || {})[it.id]);
    if (list.length) K.ai.generateSetups(kd, list).catch(e => console.warn("setup prefetch", e));
  }

  /* Insert the setup step into the rendered question. Calls onLock(true/false) and onDone(status). */
  async function attach({ kd, item, subject, mode, root, onLock, onDone }) {
    if (!enabledFor(subject, mode) || !item || (item.type !== "mc" && item.type !== "numeric" && item.type !== "multi")) return;
    let st = withAllTiles((kd.aiSetups || {})[item.id]);
    if (st && !st.applicable) return;
    if (!st && !K.ai.ready()) return;
    const q = root.querySelector(".question");
    const ans = q && q.querySelector(".choices, .numeric");
    if (!ans) return;
    const card = document.createElement("div");
    card.className = "setup-card";
    ans.parentNode.insertBefore(card, ans);
    ans.classList.add("locked");
    onLock(true);
    const unlock = () => { ans.classList.remove("locked"); onLock(false); };
    if (!st) {
      card.innerHTML = `<p class="muted small"><span class="spinner tiny"></span> Getting your “set it up” step ready…</p>`;
      const timeout = new Promise(r => setTimeout(r, mode === "test" ? 9000 : 20000));
      try { await Promise.race([K.ai.generateSetups(kd, [item]), timeout]); } catch (e) { console.warn(e); }
      if (!card.isConnected) return;
      st = withAllTiles((kd.aiSetups || {})[item.id]);
      if (!st || !st.applicable) { card.remove(); unlock(); return; }
    }
    let tries = 0;
    const finish = status => {
      onDone(status); unlock();
      card.classList.add("done");
      const note = card.querySelector(".setup-msg");
      if (note) note.innerHTML = status === "shown"
        ? `👉 Here's the right setup. Use it to solve the problem below.`
        : `✅ Great setup! Now solve it below.`;
      const inp = root.querySelector("#numIn"); if (inp && status !== "shown") inp.focus({ preventScroll: true });
    };
    const head = `<h4>📝 Set it up first</h4>`;
    if (st.build && mode !== "test") return buildUI();
    return pickUI();

    function pickUI() {
      card.innerHTML = `${head}<p>${K.html(st.prompt, true)}</p>
        <div class="setup-choices">${st.choices.map((c, i) => `<button class="setup-choice" data-si="${i}">${K.html(c, true)}</button>`).join("")}</div>
        <div class="row" style="justify-content:flex-start"><button class="btn small ghost" id="setupStuck">😕 I'm stuck — show me</button></div>
        <div class="setup-msg small"></div>`;
      card.querySelector("#setupStuck").addEventListener("click", () => {
        if (card.classList.contains("done")) return;
        card.querySelector(`[data-si="${st.answer}"]`).classList.add("right");
        lockChoices(); finish("shown");
      });
      card.querySelectorAll(".setup-choice").forEach(b => b.addEventListener("click", () => {
        if (card.classList.contains("done")) return;
        const i = +b.dataset.si;
        const msg = card.querySelector(".setup-msg");
        if (i === st.answer) { b.classList.add("right"); lockChoices(); return finish(tries ? "retry" : "first"); }
        tries++;
        b.classList.add("wrong"); b.disabled = true;
        if (tries >= 2) {
          card.querySelector(`[data-si="${st.answer}"]`).classList.add("right");
          lockChoices();
          finish("shown");
          msg.insertAdjacentHTML("afterbegin", st.why[i] ? `🤔 ${K.html(st.why[i], true)}<br>` : "");
        } else {
          msg.innerHTML = `🤔 ${st.why[i] ? K.html(st.why[i], true) : "That setup doesn't match the problem."} <b>Read the problem again and try once more.</b>`;
        }
      }));
      function lockChoices() { card.querySelectorAll(".setup-choice").forEach(x => { x.disabled = true; }); }
    }

    function buildUI() {
      let toks = [];
      const tileLabel = t => t.k === "n" ? K.fmt(/\//.test(t.s) ? `{{${t.s}}}` : K.esc(t.s)) : t.k === "op" ? OPS[t.v] : t.k;   // "=", "?", "(", ")" show as themselves
      const nums = K.shuffle(st.numbers);
      card.innerHTML = `${head}<p>Build the number sentence that solves the problem — no calculating yet! Some problems also need a fact you know (like 16 ounces in a pound or 60 minutes in an hour).</p>
        <div class="build-expr" aria-live="polite"></div>
        <div class="tiles">${nums.map(n => `<button class="tile num" data-n="${K.esc(n)}">${tileLabel({ k: "n", s: n })}</button>`).join("")}<button class="tile ctl" data-c="type" title="Type another number">✏️ Number</button></div>
        <div class="tiles">${["+", "-", "*", "/"].map(o => `<button class="tile op" data-o="${o}">${OPS[o]}</button>`).join("")}<button class="tile op" data-p="(">(</button><button class="tile op" data-p=")">)</button><button class="tile op" data-p="=">=</button><button class="tile op var" data-p="x" title="the unknown number (the answer)">x</button><button class="tile op var" data-p="?" title="the answer we're looking for">?</button><button class="tile ctl" data-c="back">⌫</button><button class="tile ctl" data-c="clear">Clear</button></div>
        <div class="row" style="justify-content:flex-start"><button class="btn small primary" id="buildCheck" disabled>Check my setup ✓</button><button class="btn small ghost" id="setupStuck">😕 I'm stuck — show me</button></div>
        <div class="setup-msg small"></div>`;
      const show = () => {
        card.querySelector(".build-expr").innerHTML = toks.length ? toks.map(t => `<span>${tileLabel(t)}</span>`).join(" ") : `<span class="muted">tap the tiles…</span>`;
        card.querySelector("#buildCheck").disabled = !toks.length || card.classList.contains("done");
      };
      show();
      card.addEventListener("click", e => {
        const b = e.target.closest("button.tile");
        if (!b || card.classList.contains("done")) return;
        if (b.dataset.n) toks.push({ k: "n", v: K.parseNum(b.dataset.n), s: b.dataset.n });
        else if (b.dataset.o) toks.push({ k: "op", v: b.dataset.o });
        else if (b.dataset.p) toks.push({ k: b.dataset.p });
        else if (b.dataset.c === "back") toks.pop();
        else if (b.dataset.c === "clear") toks = [];
        else if (b.dataset.c === "type") {
          const v = (window.prompt ? window.prompt("Type a number (like 16):") : "") || "";
          if (K.parseNum(v.trim()) != null) toks.push({ k: "n", v: K.parseNum(v.trim()), s: v.trim() });
        }
        show();
      });
      card.querySelector("#setupStuck").addEventListener("click", () => {
        if (card.classList.contains("done")) return;
        card.querySelector(".build-expr").insertAdjacentHTML("afterend", `<div class="build-expr right">${K.html(st.choices[st.answer], true)}</div>`);
        finish("shown");
      });
      card.querySelector("#buildCheck").addEventListener("click", () => {
        const msg = card.querySelector(".setup-msg");
        // An expression, or an equation with an unknown (x or ?) anywhere: "? = 6 × 16 − 12 × 5", "3x + 5 = 20".
        // An equation is right when it is true with the answer in place of the unknown, and false for other numbers.
        const isVar = t => t.k === "x" || t.k === "?";
        const implicit = list => list.reduce((out, t) => {           // 3x -> 3 × x, 2(4) -> 2 × (4)
          const prev = out[out.length - 1];
          if (prev && (prev.k === "n" || prev.k === ")" || isVar(prev)) && (isVar(t) || t.k === "(" || (t.k === "n" && isVar(prev)))) out.push({ k: "op", v: "*" });
          out.push(t); return out;
        }, []);
        const at = (side, val) => evalTokens(implicit(side.map(t => isVar(t) ? { k: "n", v: val } : t)));
        const eqs = toks.filter(t => t.k === "=").length, hasVar = toks.some(isVar);
        let v = null;
        if (eqs > 1) { msg.innerHTML = "Use only one <b>=</b> sign."; return; }
        if (eqs === 1) {
          if (!hasVar) { msg.innerHTML = "Put <b>x</b> (or <b>?</b>) where the unknown number goes, like <b>3 × x + 5 = 20</b>."; return; }
          const i = toks.findIndex(t => t.k === "="), L = toks.slice(0, i), R = toks.slice(i + 1), tv = target(item);
          if (!L.length || !R.length) { msg.innerHTML = "Put something on both sides of the <b>=</b>."; return; }
          const l1 = at(L, tv), r1 = at(R, tv);
          if (l1 == null || r1 == null) { msg.innerHTML = "That isn't a complete number sentence yet — check your operations and parentheses."; return; }
          v = same(l1, r1) && !same(at(L, tv + 7), at(R, tv + 7)) ? tv : NaN;
        } else {
          if (hasVar) { msg.innerHTML = "Use <b>=</b> with the unknown, like <b>x = 6 × 2</b> — or leave it out."; return; }
          v = evalTokens(implicit(toks));
        }
        if (v == null) { msg.innerHTML = "That isn't a complete number sentence yet — check your operations and parentheses."; return; }
        // Every number the problem needs must appear (compared by value, so 42.5 = 42.50). A different but equivalent
        // build also passes: e.g. 42.50 × 0.06 with a typed 0.06 instead of the tiles 6 ÷ 100 — as long as it uses at
        // least as many numbers as the model setup and never just types the final answer.
        const nTok = toks.filter(t => t.k === "n");
        const usedAll = st.uses.every(u => nTok.some(t => same(t.v, K.parseNum(u))))
          || (nTok.length >= Math.max(2, st.uses.length) && !nTok.some(t => same(t.v, target(item))));
        if (same(v, target(item)) && usedAll) { card.querySelector(".build-expr").classList.add("right"); return finish(tries ? "retry" : "first"); }
        tries++;
        if (same(v, target(item))) msg.innerHTML = "That makes the right number, but it skips some of the numbers the problem needs. Show every step!";
        if (tries >= 2) {
          card.querySelector(".build-expr").classList.add("wrong");
          card.querySelector(".build-expr").insertAdjacentHTML("afterend", `<div class="build-expr right">${K.html(st.choices[st.answer], true)}</div>`);
          finish("shown");
        } else if (!same(v, target(item))) {
          msg.innerHTML = "🤔 That setup doesn't match the story. Read it again: what is being combined, split or compared — and what happens first? Try once more.";
        }
      });
    }
  }

  return { withAllTiles, clean, attach, prefetch, enabledFor, evalExpr, evalTokens, tokenize };
})();
