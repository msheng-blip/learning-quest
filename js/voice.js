/* 🔊 Read-aloud voice.
   "ai" mode: a natural voice from the server (Workers AI, Deepgram Aura-2), when this device is signed in.
   Otherwise — or whenever that fails — the most natural voice built into this browser.
   Settings live in settings.voice = { mode: "ai"|"device", ai: "<speaker>", device: "<voiceURI or ''>" }. */
K.voice = (function () {
  const SS = window.speechSynthesis || null;
  const AI_VOICES = [
    ["luna", "Luna — warm, friendly (female)"], ["asteria", "Asteria — clear, upbeat (female)"], ["thalia", "Thalia — bright, energetic (female)"],
    ["athena", "Athena — calm, steady (female)"], ["cora", "Cora — gentle (female)"], ["iris", "Iris — cheerful (female)"],
    ["apollo", "Apollo — friendly, casual (male)"], ["orion", "Orion — calm, clear (male)"], ["arcas", "Arcas — easygoing (male)"],
    ["hermes", "Hermes — lively (male)"], ["zeus", "Zeus — deep, confident (male)"],
  ];
  let gen = 0, audio = null, speaking = false, pausedUntil = 0, lastReport = 0;
  const cache = new Map();                       // "voice|text" -> Promise<blob url>, so 🔊 twice doesn't pay twice

  const cfg = () => Object.assign({ mode: "ai", ai: "luna", device: "" }, ((K.state || {}).settings || {}).voice || {});
  const canAI = () => !!(K.sync && K.sync.mode && K.sync.mode() === "api" && K.sync.devToken && K.sync.devToken());
  const supported = () => !!SS || canAI();

  /* fractions like {{1 3/4}} -> "1 and 3 over 4"; strip tags */
  const clean = t => String(t || "").replace(/<[^>]+>/g, " ")
    .replace(/\{\{\s*(-?\d+)?\s*(-?\d+)\/(\d+)\s*\}\}/g, (m, w, n, d) => (w ? w + " and " : "") + n + " over " + d)
    .replace(/\s+/g, " ").trim();
  /* Split for fast starts: a short first piece (1-2 sentences) so audio begins within a second, then bigger pieces
     that are fetched while the previous one plays. */
  function chunks(text, first = 180, rest = 300) {
    const sents = text.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [text];
    const out = []; let cur = "";
    const max = () => out.length ? rest : first;
    for (let s of sents) {
      if (cur && (cur + s).length > max()) { out.push(cur.trim()); cur = ""; }
      while (s.length > max()) {                      // a very long sentence: break at a comma or space
        const cut = Math.max(s.lastIndexOf(", ", max()), s.lastIndexOf(" ", max()));
        const at = cut > 40 ? cut + 1 : max();
        out.push(s.slice(0, at).trim()); s = s.slice(at);
      }
      cur += s;
    }
    if (cur.trim()) out.push(cur.trim());
    return out.filter(Boolean);
  }

  /* ---- built-in voices: rank so the natural ones win over the robotic defaults ---- */
  function deviceVoices() { return SS ? SS.getVoices().filter(v => /^en/i.test(v.lang)) : []; }
  function score(v) {
    const n = v.name; let s = 0;
    if (/natural|online|neural|premium|enhanced/i.test(n)) s += 50;      // Edge "… Online (Natural)", Apple "Premium"
    if (/^Google/i.test(n)) s += 30;                                      // Chrome's network voices
    if (/Samantha|Ava|Allison|Aria|Jenny|Emma|Libby|Sonia|Ana\b/i.test(n)) s += 20;
    if (/en[-_]US/i.test(v.lang)) s += 10;
    if (/David|Mark|Zira|George|Hazel|Fred|Albert|Bad News|Bells|Boing|Bubbles|Cellos|Jester|Organ|Trinoids|Whisper|Zarvox|Junior|Ralph|Kathy|Princess/i.test(n)) s -= 40;
    return s;
  }
  function deviceVoice(uri) {
    const vs = deviceVoices(), want = uri != null ? uri : cfg().device;
    return (want && vs.find(v => v.voiceURI === want)) || vs.sort((a, b) => score(b) - score(a))[0] || null;
  }
  function speakDevice(text, g, uri) {
    return new Promise(res => {
      if (!SS || g !== gen) return res();
      const u = new SpeechSynthesisUtterance(text);
      const v = deviceVoice(uri); if (v) { u.voice = v; u.lang = v.lang; }
      u.rate = 0.95; u.onend = u.onerror = () => res();
      SS.speak(u);
    });
  }

  /* ---- AI voice ---- */
  function fetchAudio(text, voice) {
    const key = voice + "|" + text;
    if (cache.has(key)) return cache.get(key);
    const p = (async () => {
      const r = await fetch("api/v1/tts", { method: "POST", cache: "no-store",
        headers: { "content-type": "application/json", Authorization: "Bearer " + K.sync.devToken() }, body: JSON.stringify({ text, voice }) });
      if (!r.ok) { let j = {}; try { j = await r.json(); } catch (e) {} throw Object.assign(new Error(j.error || "HTTP " + r.status), { status: r.status }); }
      return URL.createObjectURL(await r.blob());
    })();
    cache.set(key, p);
    p.catch(() => cache.delete(key));
    if (cache.size > 40) { const k0 = cache.keys().next().value; const old = cache.get(k0); cache.delete(k0); old.then(u => URL.revokeObjectURL(u), () => {}); }
    return p;
  }
  function play(url, g) {
    return new Promise((res, rej) => {
      if (g !== gen) return res();
      audio = new Audio(url); audio._done = res;
      audio.onended = () => res();
      audio.onerror = () => rej(new Error("Couldn't play the AI voice audio"));
      audio.play().catch(rej);
    });
  }
  function noteFail(e) {
    // limit reached / not set up: use the built-in voice for a while; other errors: retry the AI voice soon
    pausedUntil = Date.now() + (e.status === 429 || e.status === 503 ? 30 * 60e3 : 2 * 60e3);
    if (e.status !== 429 && Date.now() - lastReport > 10 * 60e3) { lastReport = Date.now(); K.report && K.report("ai", "AI voice failed: " + e.message); }
  }

  const START_WITHIN = 1000;     // ms: if the AI voice isn't ready by then, start with the built-in voice instead
  const aiActive = (mode, forced) => mode === "ai" && canAI() && (forced || Date.now() > pausedUntil);

  /* opts: { mode, voice (AI speaker), device (voiceURI) } override settings, used by Preview */
  async function speak(text, opts = {}) {
    stop();
    const g = ++gen; speaking = true;
    const c = cfg(), mode = opts.mode || c.mode, voice = opts.voice || c.ai;
    const parts = chunks(clean(text));
    try {
      if (aiActive(mode, !!opts.mode) && parts.length) {
        const first = fetchAudio(parts[0], voice);
        if (parts[1]) fetchAudio(parts[1], voice).catch(() => {});
        first.catch(e => noteFail(e));
        const url = await Promise.race([first.catch(() => null), new Promise(r => setTimeout(() => r(null), START_WITHIN))]);
        if (g !== gen) return;
        if (url) {
          let i = 0;
          try {
            await play(url, g);
            for (i = 1; i < parts.length && g === gen; i++) {
              const cur = fetchAudio(parts[i], voice);
              if (i + 1 < parts.length) fetchAudio(parts[i + 1], voice).catch(() => {});   // next piece loads while this one plays
              await play(await cur, g);
            }
            return;
          } catch (e) {
            if (g !== gen) return;
            noteFail(e);
            for (; i < parts.length && g === gen; i++) await speakDevice(parts[i], g, opts.device);   // finish with the built-in voice
            return;
          }
        }
        // not ready in time: read now with the built-in voice (the AI audio keeps loading, so next time is instant)
      }
      for (let i = 0; i < parts.length && g === gen; i++) await speakDevice(parts[i], g, opts.device);
    } finally { if (g === gen) { speaking = false; audio = null; } }
  }
  /* Get the opening of something likely to be read aloud ready ahead of time (passages, tutor replies). */
  function prefetch(text) {
    const c = cfg();
    if (!aiActive(c.mode)) return;
    const parts = chunks(clean(text));
    if (parts[0]) fetchAudio(parts[0], c.ai).catch(() => {});
  }
  function stop() {
    gen++; speaking = false;
    if (audio) { try { audio.pause(); } catch (e) {} if (audio._done) audio._done(); audio = null; }
    try { SS && SS.cancel(); } catch (e) {}
  }

  if (SS && SS.addEventListener) SS.addEventListener("voiceschanged", () => {});   // nudges Chrome to load its voice list early
  return { speak, prefetch, stop, isSpeaking: () => speaking, supported, canAI, deviceVoices, deviceVoice, AI_VOICES, cfg };
})();
