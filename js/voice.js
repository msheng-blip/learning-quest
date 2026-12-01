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
  function chunks(text, max) {
    const out = []; let cur = "";
    for (const s of text.match(/[^.!?]+[.!?]*\s*|.+$/g) || []) {
      if (cur && (cur + s).length > max) { out.push(cur.trim()); cur = ""; }
      cur += s.length > max ? s.slice(0, max) : s;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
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

  /* opts: { mode, voice (AI speaker), device (voiceURI) } override settings — used by Preview */
  async function speak(text, opts = {}) {
    stop();
    const g = ++gen; speaking = true;
    const c = cfg(), mode = opts.mode || c.mode, voice = opts.voice || c.ai;
    const parts = chunks(clean(text), 1500);
    try {
      for (let i = 0; i < parts.length && g === gen; i++) {
        if (mode === "ai" && canAI() && (opts.mode || Date.now() > pausedUntil)) {
          try {
            const cur = fetchAudio(parts[i], voice);
            if (i + 1 < parts.length) fetchAudio(parts[i + 1], voice).catch(() => {});   // fetch the next part while this one plays
            await play(await cur, g);
            continue;
          } catch (e) { if (g !== gen) break; noteFail(e); }
        }
        await speakDevice(parts[i], g, opts.device);
      }
    } finally { if (g === gen) { speaking = false; audio = null; } }
  }
  function stop() {
    gen++; speaking = false;
    if (audio) { try { audio.pause(); } catch (e) {} if (audio._done) audio._done(); audio = null; }
    try { SS && SS.cancel(); } catch (e) {}
  }

  if (SS && SS.addEventListener) SS.addEventListener("voiceschanged", () => {});   // nudges Chrome to load its voice list early
  return { speak, stop, isSpeaking: () => speaking, supported, canAI, deviceVoices, deviceVoice, AI_VOICES, cfg };
})();
