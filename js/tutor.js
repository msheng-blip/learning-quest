/* 💬 Talk-it-through tutor: a chat panel on question and lesson screens.
   ctx = { key, kd, subject, gradeLabel, mode: "test"|"before"|"after"|"lesson", context, opener, chips,
           itemId, skill, sessId, onKidMessage }
   Conversations are saved in kd.chats so a parent can read them. */
K.tutor = (function () {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let panel = null, convo = null, ctxNow = null, busy = false, voiceTurn = false;

  function close() {
    if (panel) panel.remove();
    panel = null;
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
  }
  const isOpen = () => !!panel;

  function say(text) {
    const ss = window.speechSynthesis; if (!ss) return;
    ss.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, " ").replace(/\{\{\s*(-?\d+)?\s*(-?\d+)\/(\d+)\s*\}\}/g, (m, w, n, d) => (w ? w + " and " : "") + n + " over " + d));
    u.rate = 0.95; ss.speak(u);
  }

  function save() {
    const kd = ctxNow.kd;
    kd.chats = kd.chats || {};
    convo.at = Date.now();
    convo.mode = ctxNow.mode;
    kd.chats[convo.id] = convo;
    const ids = Object.keys(kd.chats);
    if (ids.length > 150) ids.sort((a, b) => kd.chats[a].at - kd.chats[b].at).slice(0, ids.length - 150).forEach(id => delete kd.chats[id]);
    K.save();
  }

  function msgHTML(m, i) {
    if (m.r === "k") return `<div class="tmsg kid">${K.esc(m.t)}</div>`;
    return `<div class="tmsg tutor">${K.html(String(m.t).replace(/\n/g, "<br>"), true)}${"speechSynthesis" in window ? ` <button class="tsay" data-say="${i}" aria-label="Read aloud">🔊</button>` : ""}</div>`;
  }
  function draw() {
    if (!panel) return;
    const list = panel.querySelector(".tlist");
    const all = [{ r: "t", t: ctxNow.opener, local: true }].concat(convo.msgs);
    list.innerHTML = all.map((m, i) => msgHTML(m, i)).join("") + (busy ? `<div class="tmsg tutor typing"><span></span><span></span><span></span></div>` : "");
    list.scrollTop = list.scrollHeight;
    panel.querySelector(".tchips").innerHTML = convo.msgs.length > 2 ? "" : (ctxNow.chips || []).map(c => `<button class="tchip">${K.esc(c)}</button>`).join("");
    panel.querySelector("#tsend").disabled = busy;
    panel._all = all;
  }

  async function send(text) {
    text = String(text || "").trim().slice(0, 600);
    if (!text || busy) return;
    convo.msgs.push({ r: "k", t: text, at: Date.now() });
    if (ctxNow.onKidMessage) ctxNow.onKidMessage();
    busy = true; draw(); save();
    try {
      // the API conversation must start with the kid; the local opener is folded into the context
      const reply = await K.ai.chat(Object.assign({}, ctxNow, { context: ctxNow.context + `\n\n(Your first message, already shown to the student: "${ctxNow.opener}")` }), convo.msgs.slice(-20));
      convo.msgs.push({ r: "t", t: String(reply).trim(), at: Date.now() });
      if (voiceTurn) say(reply);
    } catch (e) {
      convo.msgs.push({ r: "t", t: "Oops — I couldn't think just now (" + (e.message || "error") + "). Try again in a moment.", at: Date.now(), err: true });
    }
    busy = false; voiceTurn = false;
    if (panel) draw();
    save();
  }

  function open(ctx) {
    close();
    ctxNow = ctx;
    const kd = ctx.kd;
    kd.chats = kd.chats || {};
    // continue the conversation for this question/lesson if there is one
    convo = Object.values(kd.chats).find(c => c.key === ctx.key) ||
      { id: "c-" + K.uid(), key: ctx.key, sessId: ctx.sessId, subject: ctx.subject, itemId: ctx.itemId || null, skill: ctx.skill || null, mode: ctx.mode, startedAt: Date.now(), msgs: [] };
    panel = document.createElement("div");
    panel.className = "tutor";
    panel.innerHTML = `<div class="thead"><b>💬 Talk it through</b><span class="muted small">${ctx.mode === "test" ? "Test question: I can explain what it's asking" : "Your learning buddy"}</span><button class="tclose" aria-label="Close">✕</button></div>
      <div class="tlist"></div>
      <div class="tchips"></div>
      <form class="tform"><textarea id="tin" rows="1" placeholder="Type your question or idea…" maxlength="600"></textarea>
        ${SR ? `<button type="button" class="tmic" id="tmic" aria-label="Talk">🎤</button>` : ""}<button class="btn primary small" id="tsend">Send</button></form>`;
    document.body.appendChild(panel);
    const tin = panel.querySelector("#tin");
    panel.querySelector(".tclose").addEventListener("click", close);
    panel.querySelector(".tform").addEventListener("submit", e => { e.preventDefault(); const v = tin.value; tin.value = ""; send(v); });
    tin.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); const v = tin.value; tin.value = ""; send(v); } });
    panel.addEventListener("click", e => {
      const chip = e.target.closest(".tchip");
      if (chip) return send(chip.textContent);
      const s = e.target.closest("[data-say]");
      if (s) return say(panel._all[+s.dataset.say].t);
    });
    const mic = panel.querySelector("#tmic");
    if (mic) mic.addEventListener("click", () => {
      try {
        const rec = new SR(); rec.lang = "en-US"; rec.interimResults = true; rec.maxAlternatives = 1;
        mic.classList.add("on"); tin.placeholder = "Listening…";
        rec.onresult = ev => { tin.value = [...ev.results].map(r => r[0].transcript).join(" "); };
        rec.onend = () => { mic.classList.remove("on"); tin.placeholder = "Type your question or idea…"; if (tin.value.trim()) { voiceTurn = true; const v = tin.value; tin.value = ""; send(v); } };
        rec.onerror = () => { mic.classList.remove("on"); };
        rec.start();
      } catch (e) { mic.remove(); }
    });
    draw();
    if (!window.matchMedia("(pointer: coarse)").matches) tin.focus();
  }

  /* The screen changed state (e.g. the kid submitted): keep the panel, swap the context. */
  function update(ctx) {
    if (!panel || !ctxNow || ctx.key !== ctxNow.key) return;
    ctxNow = ctx;
    panel.querySelector(".thead .muted").textContent = "Your learning buddy";
  }

  return { open, close, update, isOpen };
})();
