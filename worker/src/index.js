/* Learning Quest server (Cloudflare Worker).

   Static app files are served from the ASSETS binding; everything under /api/v1 is handled here.

   Sign-in (once per device): the server emails a random 8-character code to NOTIFY_EMAIL (the parent) -> device token.
   Only someone who can read that inbox can approve a device. (An optional FAMILY_PIN secret adds a PIN step first.)
   The token is random (256 bits); only its SHA-256 hash is stored, and a parent can revoke any device.
   The Anthropic key and every other secret stay on this server — devices never receive them. */
import Anthropic from "@anthropic-ai/sdk";

const FAMILY = "default";                 // single family today; every row carries family_id
const CODE_TTL = 10 * 60e3;               // emailed code lifetime
const CODE_TRIES = 5;                     // wrong codes allowed per sign-in
const PIN_FAILS_PER_15M = 5;              // wrong PINs per IP before a 15-minute lockout
const CODES_PER_HOUR = 6;                 // emails sent per hour (all devices)
const CHUNK = 900_000;                    // characters per D1 row for large documents
const MAX_DOC = 20_000_000;               // largest document accepted
const FALLBACK_MODELS = ["claude-opus-5-5", "claude-sonnet-5-5"];

/* ---------------- helpers ---------------- */
const json = (obj, status = 200) => new Response(JSON.stringify(obj), {
  status, headers: { "content-type": "application/json", "cache-control": "no-store" },
});
const err = (status, error, extra = {}) => json(Object.assign({ error }, extra), status);
const enc = new TextEncoder();
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
const sha256 = async s => hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));
const randHex = n => hex(crypto.getRandomValues(new Uint8Array(n)));
/* 8 characters from 31 easy-to-read symbols (no 0/O, 1/I/L): 31^8 ≈ 850 billion possible codes. Uniform (rejection sampling). */
const CODE_ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
function newCode() {
  let out = "";
  while (out.length < 8) for (const b of crypto.getRandomValues(new Uint8Array(16))) if (b < 248 && out.length < 8) out += CODE_ABC[b % 31];
  return out;
}
const normCode = c => String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
function sameText(a, b) {          // constant-time comparison of two hex digests
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
const ipOf = req => req.headers.get("cf-connecting-ip") || "unknown";
async function body(req) { try { return await req.json(); } catch (e) { return {}; } }

async function checkPin(env, pin) {
  if (!env.FAMILY_PIN) return false;
  return sameText(await sha256("pin|" + String(pin || "").trim()), await sha256("pin|" + String(env.FAMILY_PIN).trim()));
}
async function pinLocked(env, ip) {
  const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM auth_attempts WHERE ip = ? AND kind = 'pin' AND ok = 0 AND at > ?")
    .bind(ip, Date.now() - 15 * 60e3).first();
  return r.n >= PIN_FAILS_PER_15M;
}
const noteAttempt = (env, ip, kind, ok) =>
  env.DB.prepare("INSERT INTO auth_attempts (family_id, ip, kind, ok, at) VALUES (?, ?, ?, ?, ?)").bind(FAMILY, ip, kind, ok ? 1 : 0, Date.now()).run();

async function sendCode(env, code, deviceName, req) {
  const where = [req.cf && req.cf.city, req.cf && req.cf.region, req.cf && req.cf.country].filter(Boolean).join(", ");
  const pretty = code.slice(0, 4) + "-" + code.slice(4);
  const text = `Someone wants to connect a device to Learning Quest.\n\nCode: ${pretty}\n\nDevice: ${deviceName}\nLocation (approximate): ${where || "unknown"}\nTime: ${new Date().toUTCString()}\n\nType the code on that device to approve it. It works for 10 minutes.\nIf this wasn't you or the kids, ignore this email: nobody can connect without the code.`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ from: "Learning Quest <onboarding@resend.dev>", to: [env.NOTIFY_EMAIL], subject: `Learning Quest code ${pretty} for ${deviceName}`, text }),
  });
  if (!r.ok) throw new Error("email failed: HTTP " + r.status + " " + (await r.text()).slice(0, 200));
}

/* ---------------- documents (chunked JSON) ---------------- */
async function readDoc(env, key) {
  const meta = await env.DB.prepare("SELECT version, chunks, updated_at FROM docs WHERE family_id = ? AND key = ?").bind(FAMILY, key).first();
  if (!meta) return null;
  const rows = await env.DB.prepare("SELECT data FROM doc_chunks WHERE family_id = ? AND key = ? ORDER BY idx").bind(FAMILY, key).all();
  return { data: JSON.parse(rows.results.map(r => r.data).join("")), version: meta.version, updatedAt: meta.updated_at };
}
async function writeDoc(env, key, text, baseVersion, deviceId) {
  const meta = await env.DB.prepare("SELECT version FROM docs WHERE family_id = ? AND key = ?").bind(FAMILY, key).first();
  const cur = meta ? meta.version : 0;
  if ((baseVersion || 0) !== cur) return { conflict: true, version: cur };
  const next = cur + 1, parts = [];
  for (let i = 0; i < text.length; i += CHUNK) parts.push(text.slice(i, i + CHUNK));
  // version check + write in one batch (a transaction): a concurrent writer makes the UPDATE match 0 rows
  const stmts = [
    meta
      ? env.DB.prepare("UPDATE docs SET version = ?, chunks = ?, bytes = ?, updated_at = ?, updated_by = ? WHERE family_id = ? AND key = ? AND version = ?")
        .bind(next, parts.length, text.length, Date.now(), deviceId, FAMILY, key, cur)
      : env.DB.prepare("INSERT INTO docs (family_id, key, version, chunks, bytes, updated_at, updated_by) VALUES (?, ?, ?, ?, ?, ?, ?)")
        .bind(FAMILY, key, next, parts.length, text.length, Date.now(), deviceId),
    env.DB.prepare("DELETE FROM doc_chunks WHERE family_id = ? AND key = ?").bind(FAMILY, key),
    ...parts.map((p, i) => env.DB.prepare("INSERT INTO doc_chunks (family_id, key, idx, data) VALUES (?, ?, ?, ?)").bind(FAMILY, key, i, p)),
  ];
  try {
    const res = await env.DB.batch(stmts);
    if (meta && !res[0].meta.changes) return { conflict: true, version: cur };
  } catch (e) {
    if (!meta && /UNIQUE|constraint/i.test(String(e))) return { conflict: true, version: cur };
    throw e;
  }
  return { version: next };
}

/* ---------------- Read-aloud voice (Workers AI text-to-speech) ----------------
   Own daily cap in characters (DAILY_TTS_CHARS), separate from the AI-call cap. Returns audio/mpeg. */
const TTS_VOICES = ["luna", "asteria", "athena", "aurora", "callista", "cora", "delia", "hera", "iris", "juno", "minerva", "ophelia", "phoebe", "thalia", "vesta",
  "apollo", "arcas", "atlas", "draco", "hermes", "hyperion", "janus", "jupiter", "mars", "neptune", "odysseus", "orion", "orpheus", "pluto", "saturn", "zeus",
  "amalthea", "andromeda", "aries", "cordelia", "electra", "harmonia", "helena", "pandora", "theia"];
async function ttsCall(env, device, b) {
  if (!env.AI) return err(503, "AI voice isn't set up on the server.");
  const text = String(b.text || "").replace(/\s+/g, " ").trim().slice(0, 1800);
  if (!text) return err(400, "text required");
  const speaker = TTS_VOICES.includes(b.voice) ? b.voice : "luna";
  const key = await sha256(speaker + "|" + text);
  const hdr = hit => ({ "content-type": "audio/mpeg", "cache-control": "private, max-age=86400", "x-tts-cache": hit ? "hit" : "miss" });
  // made before (any kid, any device): instant and free
  const cached = await env.DB.prepare("SELECT audio FROM tts_cache WHERE key = ?").bind(key).first();
  if (cached) {
    env.DB.prepare("UPDATE tts_cache SET used_at = ? WHERE key = ?").bind(Date.now(), key).run().catch(() => {});
    return new Response(cached.audio, { headers: hdr(true) });
  }
  if (b.cacheOnly) return new Response(null, { status: 204 });
  const since = new Date(); since.setUTCHours(0, 0, 0, 0);
  const used = await env.DB.prepare("SELECT COALESCE(SUM(input_tokens), 0) AS n FROM ai_usage WHERE family_id = ? AND at > ? AND purpose = 'tts'").bind(FAMILY, since.getTime()).first();
  if (used.n + text.length > (+env.DAILY_TTS_CHARS || 60000)) return err(429, "Today's AI voice limit is reached. Using the computer's voice instead.");
  const log = ok => env.DB.prepare("INSERT INTO ai_usage (family_id, device_id, model, purpose, input_tokens, output_tokens, ok, at) VALUES (?, ?, ?, 'tts', ?, NULL, ?, ?)")
    .bind(FAMILY, device ? device.id : "routine", "aura-2-en", text.length, ok ? 1 : 0, Date.now()).run();
  let audio;
  try {
    audio = await env.AI.run("@cf/deepgram/aura-2-en", { text, speaker, encoding: "mp3" }, { returnRawResponse: true });
  } catch (e) { await log(false); return err(502, "AI voice error: " + (e.message || e)); }
  if (audio instanceof Response) {
    if (!audio.ok) {
      await log(false);
      // upstream rate limit: answer 429 so devices back off (built-in voice for 30 min) instead of retrying every 2 min
      if (audio.status === 429) return err(429, "The AI voice is busy. Using the computer's voice for a while.");
      return err(502, "AI voice error: HTTP " + audio.status);
    }
    audio = audio.body;
  }
  // stream to the device right away, and keep a copy for next time
  const [toKid, toCache] = audio.tee();
  const save = new Response(toCache).arrayBuffer().then(buf => env.DB.prepare("INSERT OR REPLACE INTO tts_cache (key, voice, chars, audio, created_at, used_at) VALUES (?, ?, ?, ?, ?, ?)")
    .bind(key, speaker, text.length, buf, Date.now(), Date.now()).run()).then(() => log(true), () => log(true));
  if (b._ctx) b._ctx.waitUntil(save);
  return new Response(toKid, { headers: hdr(false) });
}

/* ---------------- AI proxy ---------------- */
async function aiCall(env, device, b) {
  const allowed = String(env.ALLOWED_MODELS || "").split(",").map(s => s.trim()).filter(Boolean);
  const model = allowed.includes(b.model) ? b.model : allowed[0];
  const since = new Date(); since.setUTCHours(0, 0, 0, 0);
  const used = await env.DB.prepare("SELECT COUNT(*) AS n FROM ai_usage WHERE family_id = ? AND at > ? AND purpose != 'tts'").bind(FAMILY, since.getTime()).first();
  if (used.n >= (+env.DAILY_AI_CALLS || 300)) return err(429, "Today's AI limit is reached. It resets tomorrow.");
  if (!Array.isArray(b.messages) || !b.messages.length) return err(400, "messages required");
  const params = {
    model, max_tokens: Math.min(+b.maxTokens || 16000, 16000), system: typeof b.system === "string" ? b.system : undefined,
    messages: b.messages,
    output_config: Object.assign({ effort: ["low", "medium", "high"].includes(b.effort) ? b.effort : "medium" }, b.schema ? { format: { type: "json_schema", schema: b.schema } } : {}),
  };
  if (FALLBACK_MODELS.includes(model)) { params.betas = ["server-side-fallback-2026-07-01"]; params.fallbacks = "default"; }
  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, maxRetries: 2 });
  const log = (ok, usage) => env.DB.prepare("INSERT INTO ai_usage (family_id, device_id, model, purpose, input_tokens, output_tokens, ok, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
    .bind(FAMILY, device.id, model, String(b.purpose || "").slice(0, 40), usage ? usage.input_tokens : null, usage ? usage.output_tokens : null, ok ? 1 : 0, Date.now()).run();
  let resp;
  try {
    resp = await client.beta.messages.create(params);
  } catch (e) {
    await log(false);
    if (e instanceof Anthropic.RateLimitError) return err(429, "The AI is busy right now. Try again in a minute.");
    if (e instanceof Anthropic.AuthenticationError) return err(502, "The server's AI key was rejected.");
    if (e instanceof Anthropic.BadRequestError) return err(400, "AI request error: " + e.message);
    if (e instanceof Anthropic.APIError) return err(502, "AI error: " + e.message);
    throw e;
  }
  await log(true, resp.usage);
  const text = resp.content.filter(c => c.type === "text").map(c => c.text).join("");
  return json({ text, stop_reason: resp.stop_reason, model: resp.model });
}

/* ---------------- router ---------------- */
async function route(req, env, url, ctx) {
  const p = url.pathname.replace(/\/+$/, "");
  const m = req.method;

  if (p === "/api/v1/health") return json({ ok: true, api: 1, signIn: !!(env.RESEND_API_KEY && env.NOTIFY_EMAIL), pin: !!env.FAMILY_PIN, ai: !!env.ANTHROPIC_API_KEY });

  /* ---- sign-in step 1: email a code to the parent (optional family PIN first) ---- */
  if (p === "/api/v1/auth/start" && m === "POST") {
    const ip = ipOf(req), b = await body(req);
    if (!env.RESEND_API_KEY || !env.NOTIFY_EMAIL) return err(503, "Sign-in isn't set up on the server yet.");
    if (env.FAMILY_PIN) {
      if (await pinLocked(env, ip)) return err(429, "Too many wrong PINs. Wait 15 minutes and try again.");
      const ok = await checkPin(env, b.pin);
      await noteAttempt(env, ip, "pin", ok);
      if (!ok) return err(401, "That family PIN isn't right.");
    }
    const sent = await env.DB.prepare("SELECT COUNT(*) AS n FROM login_codes WHERE family_id = ? AND created_at > ?").bind(FAMILY, Date.now() - 3600e3).first();
    if (sent.n >= CODES_PER_HOUR) return err(429, "Too many codes were sent this hour. Try again later.");
    const id = randHex(16), code = newCode();
    const name = String(b.device || "Device").replace(/[^\w .,'()&+-]/g, "").slice(0, 60) || "Device";
    await env.DB.prepare("INSERT INTO login_codes (id, family_id, device_name, code_hash, ip, attempts, expires_at, created_at) VALUES (?, ?, ?, ?, ?, 0, ?, ?)")
      .bind(id, FAMILY, name, await sha256(id + "|" + code), ip, Date.now() + CODE_TTL, Date.now()).run();
    // local testing only: never emails, returns the code — refuses to run anywhere but localhost
    if (env.TEST_ECHO_CODE === "1" && ["localhost", "127.0.0.1"].includes(new URL(req.url).hostname)) return json({ challenge: id, sentTo: "test", testCode: code });
    await sendCode(env, code, name, req);
    return json({ challenge: id, sentTo: String(env.NOTIFY_EMAIL).replace(/^(.).*?(@.*)$/, "$1•••$2") });
  }

  /* ---- sign-in step 2: code -> device token ---- */
  if (p === "/api/v1/auth/verify" && m === "POST") {
    const ip = ipOf(req), b = await body(req);
    const row = await env.DB.prepare("SELECT * FROM login_codes WHERE id = ? AND family_id = ?").bind(String(b.challenge || ""), FAMILY).first();
    if (!row || row.expires_at < Date.now() || row.attempts >= CODE_TRIES) return err(400, "That code expired. Start again to get a new one.");
    const ok = sameText(await sha256(row.id + "|" + normCode(b.code)), row.code_hash);
    await noteAttempt(env, ip, "code", ok);
    if (!ok) {
      await env.DB.prepare("UPDATE login_codes SET attempts = attempts + 1 WHERE id = ?").bind(row.id).run();
      return err(401, `That code isn't right (${CODE_TRIES - row.attempts - 1} tries left).`);
    }
    const token = randHex(32), id = randHex(8);
    await env.DB.batch([
      env.DB.prepare("DELETE FROM login_codes WHERE id = ?").bind(row.id),
      env.DB.prepare("INSERT INTO devices (id, family_id, name, user_agent, token_hash, created_at, last_seen) VALUES (?, ?, ?, ?, ?, ?, ?)")
        .bind(id, FAMILY, row.device_name, (req.headers.get("user-agent") || "").slice(0, 200), await sha256(token), Date.now(), Date.now()),
    ]);
    return json({ token, deviceId: id, name: row.device_name });
  }

  const auth = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const device = /^[0-9a-f]{64}$/.test(auth)
    ? await env.DB.prepare("SELECT * FROM devices WHERE token_hash = ? AND family_id = ? AND revoked_at IS NULL").bind(await sha256(auth), FAMILY).first()
    : null;

  /* ---- error reports: accepted before sign-in too (a device that can't connect still needs to report why) ---- */
  if (p === "/api/v1/errors" && m === "POST") {
    const ip = ipOf(req), b = await body(req);
    const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM errors WHERE family_id = ? AND source = 'client' AND at > ? AND (device_id = ? OR detail LIKE ?)")
      .bind(FAMILY, Date.now() - 3600e3, device ? device.id : "-", `%"ip":"${ip}"%`).first();
    if (recent.n >= 120) return json({ ok: true, dropped: true });           // a runaway loop shouldn't flood the table
    const list = (Array.isArray(b.errors) ? b.errors : []).slice(0, 25);
    await saveErrors(env, list.map(e => Object.assign({}, e, { source: "client", deviceId: device ? device.id : null, ip })));
    return json({ ok: true, saved: list.length });
  }

  /* ---- nightly routine (Claude Code): limited automation key — stats in, questions + insights out ---- */
  if (p.startsWith("/api/v1/auto/")) {
    const key = req.headers.get("x-automation-key") || "";
    if (!env.AUTOMATION_KEY_HASH || !sameText(await sha256(key), env.AUTOMATION_KEY_HASH)) return err(401, "Bad automation key.");
    const res = await automation(req, env, url, p, m);
    // every upload the server turns down is logged, so the 6-hour doctor sees it
    if (m === "POST" && res.ok && /^\/api\/v1\/auto\/(questions|lessons|writing|python|csa)$/.test(p)) {
      try {
        const j = await res.clone().json();
        if (j.rejected && j.rejected.length) await saveErrors(env, [{ source: "routine", kind: "content", message: `Routine upload to ${p.split("/").pop()}: ${j.rejected.length} rejected`,
          detail: { rejected: j.rejected.slice(0, 20), saved: j.saved } }]);
      } catch (e) {}
    }
    if (!res.ok && p.startsWith("/api/v1/auto/")) {
      try { await saveErrors(env, [{ source: "routine", kind: "routine", message: `Routine call ${m} ${p} failed: HTTP ${res.status}`, detail: { body: (await res.clone().text()).slice(0, 500) } }]); } catch (e) {}
    }
    return res;
  }

  /* ---- everything below needs an approved device ---- */
  if (!/^[0-9a-f]{64}$/.test(auth)) return err(401, "This device isn't signed in.", { signIn: true });
  if (!device) return err(401, "This device was signed out. Sign in again.", { signIn: true });
  if (Date.now() - device.last_seen > 5 * 60e3) await env.DB.prepare("UPDATE devices SET last_seen = ? WHERE id = ?").bind(Date.now(), device.id).run();

  if (p === "/api/v1/me") return json({ deviceId: device.id, name: device.name, since: device.created_at });

  let mm;
  if ((mm = p.match(/^\/api\/v1\/docs\/([a-z0-9._-]{1,64})$/))) {
    const key = mm[1];
    if (m === "GET") {
      const d = await readDoc(env, key);
      return d ? json(d) : err(404, "not found", { missing: true });
    }
    if (m === "PUT") {
      const text = await req.text();
      if (text.length > MAX_DOC) return err(413, "Document too large.");
      let parsed;
      try { parsed = JSON.parse(text); } catch (e) { return err(400, "Bad JSON."); }
      if (!parsed || typeof parsed.data !== "object") return err(400, "Expected { data, version }.");
      const r = await writeDoc(env, key, JSON.stringify(parsed.data), +parsed.version || 0, device.id);
      return r.conflict ? err(409, "conflict", { version: r.version }) : json({ version: r.version });
    }
  }

  if (p === "/api/v1/ai/messages" && m === "POST") return aiCall(env, device, await body(req));
  if (p === "/api/v1/tts" && m === "POST") return ttsCall(env, device, Object.assign(await body(req), { _ctx: ctx }));

  /* ---- parent: devices + AI usage (revoking needs the family PIN again) ---- */
  if (p === "/api/v1/devices" && m === "GET") {
    const rows = await env.DB.prepare("SELECT id, name, user_agent, created_at, last_seen, revoked_at FROM devices WHERE family_id = ? ORDER BY last_seen DESC").bind(FAMILY).all();
    return json({ devices: rows.results, current: device.id });
  }
  if ((mm = p.match(/^\/api\/v1\/devices\/([0-9a-f]{16})\/revoke$/)) && m === "POST") {
    const ip = ipOf(req), b = await body(req);
    if (mm[1] !== device.id && env.FAMILY_PIN) {   // with an optional family PIN set, revoking another device needs it
      if (await pinLocked(env, ip)) return err(429, "Too many wrong PINs. Wait 15 minutes.");
      const ok = await checkPin(env, b.pin);
      await noteAttempt(env, ip, "pin", ok);
      if (!ok) return err(401, "That family PIN isn't right.");
    }
    await env.DB.prepare("UPDATE devices SET revoked_at = ? WHERE id = ? AND family_id = ?").bind(Date.now(), mm[1], FAMILY).run();
    return json({ ok: true });
  }
  if (p === "/api/v1/ai/usage" && m === "GET") {
    const rows = await env.DB.prepare(`SELECT substr(datetime(at / 1000, 'unixepoch'), 1, 10) AS day, model, COUNT(*) AS calls,
        SUM(input_tokens) AS input_tokens, SUM(output_tokens) AS output_tokens FROM ai_usage WHERE family_id = ? AND at > ? GROUP BY day, model ORDER BY day DESC`)
      .bind(FAMILY, Date.now() - 31 * 864e5).all();
    return json({ usage: rows.results, dailyLimit: +env.DAILY_AI_CALLS || 300 });
  }

  /* ---- question catalog ---- */
  if (p === "/api/v1/questions" && m === "GET") {
    const q = url.searchParams, where = ["(family_id IS NULL OR family_id = ?)", "status = 'active'"], args = [FAMILY];
    for (const f of ["subject", "skill", "standard", "source"]) if (q.get(f)) { where.push(`${f} = ?`); args.push(q.get(f)); }
    if (q.get("grade")) { where.push("grade = ?"); args.push(+q.get("grade")); }
    if (q.get("exclude")) {                       // ids the kid has already seen
      const ex = q.get("exclude").split(",").filter(x => /^[\w.-]{1,80}$/.test(x)).slice(0, 400);
      // one JSON parameter: D1 allows only 100 bound variables per query
      if (ex.length) { where.push("id NOT IN (SELECT value FROM json_each(?))"); args.push(JSON.stringify(ex)); }
    }
    const limit = Math.min(+q.get("limit") || 20, 100);
    if (q.get("passageSet")) {               // reading: one passage the kid hasn't used, with all its questions
      const pick = await env.DB.prepare(`SELECT passage_id FROM questions WHERE ${where.join(" AND ")} AND passage_id IS NOT NULL GROUP BY passage_id HAVING COUNT(*) >= 3 ORDER BY RANDOM() LIMIT 1`).bind(...args).first();
      if (!pick) return json({ questions: [], passages: [] });
      where.push("passage_id = ?"); args.push(pick.passage_id);
    }
    const rows = await env.DB.prepare(`SELECT id, body, passage_id FROM questions WHERE ${where.join(" AND ")} ORDER BY RANDOM() LIMIT ${limit}`).bind(...args).all();
    const pids = [...new Set(rows.results.map(r => r.passage_id).filter(Boolean))];
    const passages = pids.length
      ? (await env.DB.prepare(`SELECT id, body FROM passages WHERE id IN (${pids.map(() => "?").join(",")})`).bind(...pids).all()).results.map(r => JSON.parse(r.body))
      : [];
    return json({ questions: rows.results.map(r => JSON.parse(r.body)), passages });
  }
  if (p === "/api/v1/questions" && m === "POST") {      // AI-written questions, shared with the whole family
    const b = await body(req);
    return json({ ok: true, received: await saveQuestions(env, b.questions, b.passages, "ai") });
  }
  if (p === "/api/v1/questions/flag" && m === "POST") {  // "this question looks wrong"
    const b = await body(req);
    if (!/^[\w.-]{1,80}$/.test(b.id || "")) return err(400, "Bad id.");
    await env.DB.prepare("UPDATE questions SET status = 'flagged', updated_at = ? WHERE id = ? AND (family_id IS NULL OR family_id = ?)").bind(Date.now(), b.id, FAMILY).run();
    await saveErrors(env, [{ source: "client", deviceId: device.id, kidId: b.kidId, kind: "question", message: "Question flagged as wrong: " + b.id, detail: String(b.note || "").slice(0, 500) }]);
    return json({ ok: true });
  }

  /* ---- answers: one row each (client ids make re-sends harmless) ---- */
  if (p === "/api/v1/answers" && m === "POST") {
    const b = await body(req);
    const list = (Array.isArray(b.answers) ? b.answers : []).slice(0, 200);
    const stmts = list.filter(a => a && /^[\w.-]{1,80}$/.test(a.id || "") && a.questionId && a.kidId).map(a =>
      env.DB.prepare(`INSERT OR IGNORE INTO answers (id, family_id, kid_id, session_id, question_id, subject, grade, skill, standard, difficulty, phase, given, correct, timed_out, seconds, device_id, at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
        .bind(a.id, FAMILY, String(a.kidId).slice(0, 40), a.sessionId || null, String(a.questionId).slice(0, 80), a.subject || null, +a.grade || null, a.skill || null, a.standard || null,
          +a.difficulty || null, a.phase || null, a.given == null ? null : JSON.stringify(a.given).slice(0, 500), a.correct ? 1 : 0, a.timedOut ? 1 : 0,
          a.seconds == null ? null : Math.round(+a.seconds), device.id, +a.at || Date.now()));
    for (let i = 0; i < stmts.length; i += 50) await env.DB.batch(stmts.slice(i, i + 50));
    return json({ ok: true, saved: stmts.length });
  }

  /* ---- focus monitor: heartbeat from a kid's session (every minute + on every state change) ---- */
  if (p === "/api/v1/presence" && m === "POST") {
    const b = await body(req);
    const kid = String(b.kidId || "").slice(0, 40), state = ["working", "idle", "away", "stopped"].includes(b.state) ? b.state : "working";
    if (!kid) return err(400, "kidId required");
    const prev = await env.DB.prepare("SELECT state, state_since FROM presence WHERE family_id = ? AND kid_id = ?").bind(FAMILY, kid).first();
    const now = Date.now(), since = prev && prev.state === state ? prev.state_since : now;
    const stmts = [env.DB.prepare(`INSERT INTO presence (family_id, kid_id, state, state_since, subject, session_id, screen, goal_left, device_id, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (family_id, kid_id) DO UPDATE SET state = excluded.state, state_since = excluded.state_since,
        subject = excluded.subject, session_id = excluded.session_id, screen = excluded.screen, goal_left = excluded.goal_left, device_id = excluded.device_id, updated_at = excluded.updated_at`)
      .bind(FAMILY, kid, state, since, b.subject || null, b.sessionId || null, String(b.screen || "").slice(0, 80) || null, b.goalLeft == null ? null : Math.round(+b.goalLeft), device.id, now)];
    // closing an away/idle stretch: log how long it lasted
    if (prev && prev.state !== state && (prev.state === "away" || prev.state === "idle") && now - prev.state_since > 15e3)
      stmts.push(env.DB.prepare("INSERT INTO focus_log (family_id, kid_id, kind, seconds, subject, at) VALUES (?, ?, ?, ?, ?, ?)")
        .bind(FAMILY, kid, prev.state, Math.round((now - prev.state_since) / 1000), b.subject || null, prev.state_since));
    await env.DB.batch(stmts);
    return json({ ok: true });
  }
  if (p === "/api/v1/presence" && m === "GET") {
    const rows = await env.DB.prepare("SELECT kid_id, state, state_since, subject, screen, goal_left, updated_at, alerted_at FROM presence WHERE family_id = ?").bind(FAMILY).all();
    const since = new Date(); since.setHours(0, 0, 0, 0);
    const today = await env.DB.prepare("SELECT kid_id, kind, COUNT(*) AS n, SUM(seconds) AS secs FROM focus_log WHERE family_id = ? AND at > ? GROUP BY kid_id, kind")
      .bind(FAMILY, Date.now() - 24 * 3600e3).all();
    return json({ kids: rows.results, last24h: today.results, now: Date.now() });
  }

  /* ---- catalog content written overnight: lessons, writing tasks, Python challenges ---- */
  if (p === "/api/v1/lessons" && m === "GET") {
    const r = await env.DB.prepare("SELECT body FROM lessons WHERE family_id = ? AND subject = ? AND skill = ?").bind(FAMILY, url.searchParams.get("subject") || "", url.searchParams.get("skill") || "").first();
    return json({ lesson: r ? JSON.parse(r.body) : null });
  }
  if (p === "/api/v1/writing" && m === "GET") {
    const g = +url.searchParams.get("grade") || 5;
    const rows = await env.DB.prepare("SELECT body FROM writing_texts WHERE family_id = ? AND grade BETWEEN ? AND ? ORDER BY created_at DESC LIMIT 40").bind(FAMILY, g - 1, g + 1).all();
    return json({ texts: rows.results.map(r => JSON.parse(r.body)) });
  }
  if (p === "/api/v1/csa" && m === "GET") {
    const rows = await env.DB.prepare("SELECT kind, body FROM csa_content WHERE family_id = ? ORDER BY id LIMIT 500").bind(FAMILY).all();
    const all = rows.results.map(r => Object.assign(JSON.parse(r.body), { kind: r.kind }));
    return json({ lessons: all.filter(x => x.kind === "lesson"), projects: all.filter(x => x.kind === "project") });
  }
  if (p === "/api/v1/python" && m === "GET") {
    const rows = await env.DB.prepare("SELECT body FROM py_challenges WHERE family_id = ? ORDER BY level, id LIMIT 300").bind(FAMILY).all();
    return json({ challenges: rows.results.map(r => JSON.parse(r.body)) });
  }

  if (p === "/api/v1/insights" && m === "GET") {
    const rows = await env.DB.prepare("SELECT day, kid_id, summary, tip, stats FROM insights WHERE family_id = ? ORDER BY day DESC, kid_id LIMIT 60").bind(FAMILY).all();
    return json({ insights: rows.results.map(r => Object.assign(r, { stats: r.stats ? JSON.parse(r.stats) : null })) });
  }

  /* ---- parent: problems + question quality + check-up history ---- */
  if (p === "/api/v1/errors" && m === "GET") {
    const days = Math.min(+url.searchParams.get("days") || 7, 60);
    const rows = await env.DB.prepare(`SELECT fingerprint, kind, source, MAX(message) AS message, COUNT(*) AS n, MAX(at) AS last, MIN(handled_at IS NOT NULL) AS handled,
        GROUP_CONCAT(DISTINCT kid_id) AS kids, GROUP_CONCAT(DISTINCT screen) AS screens FROM errors WHERE family_id = ? AND at > ? GROUP BY fingerprint ORDER BY last DESC LIMIT 50`)
      .bind(FAMILY, Date.now() - days * 864e5).all();
    const run = await env.DB.prepare("SELECT * FROM job_runs WHERE job = 'checkup' ORDER BY id DESC LIMIT 1").first();
    return json({ problems: rows.results, lastCheckup: run || null });
  }
  if (p === "/api/v1/questions/stats" && m === "GET") {
    const rows = await env.DB.prepare(`SELECT a.question_id AS id, q.source, q.status, a.subject, a.grade, a.standard, COUNT(*) AS n, SUM(a.correct) AS correct_n, SUM(a.timed_out) AS timeouts, AVG(a.seconds) AS secs
        FROM answers a LEFT JOIN questions q ON q.id = a.question_id WHERE a.family_id = ? GROUP BY a.question_id HAVING n >= 3 ORDER BY (1.0 * SUM(a.correct) / COUNT(*)) ASC LIMIT 30`)
      .bind(FAMILY).all();
    const totals = await env.DB.prepare("SELECT (SELECT COUNT(*) FROM questions) AS questions, (SELECT COUNT(*) FROM questions WHERE source = 'ai') AS ai, (SELECT COUNT(*) FROM answers WHERE family_id = ?) AS answers").bind(FAMILY).first();
    return json({ hardest: rows.results, totals });
  }

  return err(404, "Unknown API route.");
}

/* ---------------- question catalog writes (devices and the nightly routine) ---------------- */
const NUM_RE = /^-?(\d+(\.\d+)?|\.\d+|\d+\/\d+|\d+ \d+\/\d+)$/;
function questionProblem(it) {
  if (!it || !/^[\w.-]{1,80}$/.test(it.id || "")) return "bad id";
  if (!["math", "ela", "cs", "comp"].includes(it.subject)) return "bad subject";
  if (!(+it.grade >= 3 && +it.grade <= 12)) return "bad grade";
  if (!it.stem || !it.explain) return "stem and explain required";
  if (it.type === "mc") {
    if (!Array.isArray(it.choices) || it.choices.length !== 4) return "mc needs 4 choices";
    if (!Number.isInteger(it.answer) || it.answer < 0 || it.answer > 3) return "mc answer must be 0-3";
  } else if (it.type === "multi") {
    if (!Array.isArray(it.choices) || it.choices.length < 4 || it.choices.length > 6) return "multi needs 4-6 choices";
    if (!Array.isArray(it.answer) || it.answer.length < 2 || it.answer.some(a => !Number.isInteger(a) || a < 0 || a >= it.choices.length)) return "multi answer invalid";
  } else if (it.type === "numeric") {
    if (!NUM_RE.test(String(it.answer).trim().replace(/,/g, ""))) return "numeric answer must be a number";
  } else return "bad type";
  return null;
}
async function saveQuestions(env, qsIn, psIn, source) {
  const qs = (Array.isArray(qsIn) ? qsIn : []).slice(0, 150), ps = (Array.isArray(psIn) ? psIn : []).slice(0, 20);
  const stmts = [], rejected = [];
  for (const pz of ps) {
    if (!pz || !/^[\w.-]{1,80}$/.test(pz.id || "") || !pz.html) { rejected.push({ id: pz && pz.id, why: "bad passage" }); continue; }
    stmts.push(env.DB.prepare("INSERT OR IGNORE INTO passages (id, family_id, subject, grade, source, body, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .bind(pz.id, FAMILY, pz.subject || "ela", +pz.grade || 0, source, JSON.stringify(pz).slice(0, 80000), Date.now()));
  }
  for (const it of qs) {
    const why = questionProblem(it);
    if (why) { rejected.push({ id: it && it.id, why }); continue; }
    const hash = await sha256([it.subject, it.grade, it.stem, JSON.stringify(it.choices || []), String(it.answer)].join("|"));
    stmts.push(env.DB.prepare(`INSERT OR IGNORE INTO questions (id, family_id, subject, grade, skill, standard, difficulty, type, passage_id, source, content_hash, body, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .bind(it.id, FAMILY, it.subject, +it.grade, it.skill || null, it.standard || null, +it.difficulty || null, it.type, it.passage || null,
        "ai", hash, JSON.stringify(Object.assign({}, it, { ai: true, by: source })).slice(0, 60000), Date.now(), Date.now()));
  }
  for (let i = 0; i < stmts.length; i += 50) await env.DB.batch(stmts.slice(i, i + 50));
  return source === "routine" ? { saved: stmts.length, rejected } : stmts.length;
}

/* Same rule as the app (js/writing.js level()): start at the school grade; +1 after 3 strong answers in a row
   (average 3+ of 4), -1 after 2 weak ones (average below 2). Revisions don't count. */
function writingLevel(sessions, kid) {
  let g = Math.max(3, Math.min(9, +kid.grade || 3)), hi = 0, lo = 0;
  const traits = ["ideas", "organization", "character", "grammar", "vocabulary"];
  const answers = sessions.filter(s => s.writing).sort((a, b) => a.startedAt - b.startedAt).flatMap(s => (s.rounds[0].w.answers || []).filter(a => a && a.score && !a.revised));
  for (const a of answers) {
    const v = traits.map(t => a.score[t]).filter(x => x > 0), o = v.length ? v.reduce((x, y) => x + y, 0) / v.length : 0;
    if (o >= 3) { hi++; lo = 0; } else if (o < 2) { lo++; hi = 0; } else { hi = 0; lo = 0; }
    if (hi >= 3) { g = Math.min(9, g + 1); hi = 0; }
    if (lo >= 2) { g = Math.max(3, g - 1); lo = 0; }
  }
  return g;
}

/* ---------------- nightly routine API ---------------- */
const etDay = (t = Date.now()) => new Date(t).toLocaleDateString("en-CA", { timeZone: "America/New_York" });
const MIN_PER_Q = { math: 1, ela: 1.5, cs: 1, comp: 4 };   // contest problems take ~4 minutes
/* Two hours of content per box: questions at ~1-1.5 min each; a writing task ~20 min; a Python challenge ~10 min.
   CS splits its 2 hours: quiz questions (1 h) + Python challenges (1 h); robot puzzles generate themselves. */
const TARGET = { math: 120, ela: 80, cs: 60, writeTexts: 6, pyChallenges: 6 };
async function automation(req, env, url, p, m) {
  const settings = (await readDoc(env, "settings").catch(() => null) || {}).data || {};
  const kids = (settings.kids || []).filter(k => k.id !== "tester");      // insights and emails: real kids only
  const contentKids = (settings.kids || []).slice().sort((a, b) => (a.id === "tester") - (b.id === "tester"));   // content: July too, last
  const targetMin = +((settings.content || {}).targetMinutes) || 120;

  /* What to write tonight: per kid + subject, the unseen questions at their level and one grade up vs. the 2-hour target,
     plus the benchmarks they missed recently. */
  /* ---- routine runs: check in at the start, report at the end (a run that never reports shows up as crashed) ---- */
  if (p === "/api/v1/auto/run" && m === "POST") {
    const b = await body(req);
    const kind = ["nightly", "doctor"].includes(b.kind) ? b.kind : "nightly";
    if (b.phase === "start") {
      const id = crypto.randomUUID();
      await env.DB.prepare("INSERT INTO routine_runs (id, family_id, kind, started_at, status) VALUES (?, ?, ?, ?, 'running')").bind(id, FAMILY, kind, Date.now()).run();
      return json({ ok: true, id });
    }
    const status = ["ok", "partial", "failed"].includes(b.status) ? b.status : "ok";
    const report = b.report && typeof b.report === "object" ? b.report : {};
    await env.DB.prepare("UPDATE routine_runs SET ended_at = ?, status = ?, report = ? WHERE id = ? AND family_id = ?")
      .bind(Date.now(), status, JSON.stringify(report).slice(0, 20000), String(b.id || ""), FAMILY).run();
    if (status !== "ok") await saveErrors(env, [{ source: "routine", kind: "routine", message: `The ${kind} routine finished as "${status}": ${String(report.summary || "").slice(0, 300)}`, detail: { failures: report.failures || null } }]);
    // the doctor emails the parent only when something was fixed, rerun, or needs a person
    if (kind === "doctor" && report.email && env.RESEND_API_KEY && env.NOTIFY_EMAIL) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
        body: JSON.stringify({ from: "Learning Quest <onboarding@resend.dev>", to: [env.NOTIFY_EMAIL], subject: String(report.subject || "Learning Quest: check-up report").slice(0, 120), text: String(report.email).slice(0, 12000) }),
      });
      if (!r.ok) await saveErrors(env, [{ source: "job", kind: "email", message: "Doctor report email failed: HTTP " + r.status }]);
    }
    return json({ ok: true });
  }

  /* ---- what the 6-hour doctor reviews: open problems (with samples), recent routine runs, and alerts ---- */
  if (p === "/api/v1/auto/problems" && m === "GET") {
    const groups = (await env.DB.prepare(`SELECT fingerprint, kind, source, MAX(message) AS message, GROUP_CONCAT(DISTINCT kid_id) AS kids, GROUP_CONCAT(DISTINCT app_ver) AS vers,
        GROUP_CONCAT(DISTINCT screen) AS screens, COUNT(*) AS n, MIN(at) AS first, MAX(at) AS last FROM errors WHERE family_id = ? AND handled_at IS NULL GROUP BY fingerprint ORDER BY last DESC LIMIT 40`).bind(FAMILY).all()).results;
    for (const g of groups) {
      g.samples = (await env.DB.prepare("SELECT message, detail, screen, app_ver, kid_id, at FROM errors WHERE family_id = ? AND fingerprint = ? AND handled_at IS NULL ORDER BY at DESC LIMIT 3").bind(FAMILY, g.fingerprint).all()).results
        .map(r => Object.assign(r, { detail: (() => { try { const d = JSON.parse(r.detail || "{}"); delete d.ip; return d; } catch (e) { return r.detail; } })() }));
    }
    const runs = (await env.DB.prepare("SELECT id, kind, started_at, ended_at, status, report FROM routine_runs WHERE family_id = ? AND started_at > ? ORDER BY started_at DESC LIMIT 12")
      .bind(FAMILY, Date.now() - 4 * 864e5).all()).results.map(r => Object.assign(r, { report: r.report ? JSON.parse(r.report) : null }));
    const resolved = (await env.DB.prepare(`SELECT fingerprint, MAX(message) AS message, MAX(resolution) AS resolution, MAX(handled_at) AS at FROM errors WHERE family_id = ? AND handled_at > ? AND resolution IS NOT NULL GROUP BY fingerprint ORDER BY at DESC LIMIT 30`)
      .bind(FAMILY, Date.now() - 7 * 864e5).all()).results;
    const lastNightly = runs.find(r => r.kind === "nightly");
    const alerts = [];
    if (!lastNightly || Date.now() - lastNightly.started_at > 26 * 3600e3) alerts.push("No nightly routine run in the last 26 hours.");
    else if (lastNightly.status === "running" && Date.now() - lastNightly.started_at > 4 * 3600e3) alerts.push("The last nightly run never reported back (crashed or timed out).");
    else if (lastNightly.status !== "ok" && lastNightly.status !== "running") alerts.push(`The last nightly run finished as "${lastNightly.status}".`);
    return json({ now: Date.now(), open: groups, runs, recentlyResolved: resolved, alerts });
  }

  /* ---- mark problem groups handled, with what was done ---- */
  if (p === "/api/v1/auto/resolve" && m === "POST") {
    const b = await body(req), stmts = [];
    for (const it of (Array.isArray(b.items) ? b.items : []).slice(0, 60)) {
      if (!it || !/^[0-9a-f]{16}$/.test(it.fingerprint || "")) continue;
      stmts.push(env.DB.prepare("UPDATE errors SET handled_at = ?, resolution = ? WHERE family_id = ? AND fingerprint = ? AND handled_at IS NULL")
        .bind(Date.now(), String(it.resolution || "reviewed").slice(0, 300), FAMILY, it.fingerprint));
    }
    if (stmts.length) await env.DB.batch(stmts);
    return json({ ok: true, resolved: stmts.length });
  }

  /* ---- retire (or restore) a catalog question, e.g. one a kid flagged as wrong that the doctor confirmed ---- */
  if (p === "/api/v1/auto/question-status" && m === "POST") {
    const b = await body(req);
    if (!["retired", "active"].includes(b.status) || !b.id) return err(400, "needs id and status retired|active");
    const r = await env.DB.prepare("UPDATE questions SET status = ?, updated_at = ? WHERE id = ? AND (family_id IS NULL OR family_id = ?)").bind(b.status, Date.now(), String(b.id), FAMILY).run();
    return json({ ok: true, changed: r.meta.changes });
  }

  if (p === "/api/v1/auto/inventory" && m === "GET") {
    const out = [];
    const poolGrades = { math: new Set(), ela: new Set() };
    for (const k of contentKids) for (const subject of ["math", "ela", "cs", "comp"]) {
      const start = ((k.subjects || {})[subject] || {}).start || k.grade || 5;
      const byGrade = (await env.DB.prepare(`SELECT grade, COUNT(*) AS n, SUM(correct) AS c FROM answers WHERE family_id = ? AND kid_id = ? AND subject = ? AND phase = 'test' AND at > ? GROUP BY grade`)
        .bind(FAMILY, k.id, subject, Date.now() - 60 * 864e5).all()).results;
      let level = start;
      byGrade.forEach(g => { if (g.n >= 6 && g.c / g.n >= 0.7) level = Math.max(level, g.grade); });
      const grades = (subject === "cs" ? [level, level + 2] : [level, level + 1]).filter(g => g <= (subject === "comp" ? 7 : 9));
      // leveled pools: mastery work starts at the enrolled grade and moves up from there
      if (poolGrades[subject]) for (let g = Math.max(3, start); g <= Math.min(9, Math.max(start + 1, level)); g++) poolGrades[subject].add(g);
      const target = Math.ceil((subject === "cs" ? targetMin / 2 : targetMin) / MIN_PER_Q[subject]);
      let unseen = 0;
      const perGrade = [];
      for (const g of grades) {
        const r = await env.DB.prepare(`SELECT COUNT(*) AS n, COUNT(DISTINCT passage_id) AS passages FROM questions q WHERE subject = ? AND grade = ? AND status = 'active' AND (family_id IS NULL OR family_id = ?)
            AND NOT EXISTS (SELECT 1 FROM answers a WHERE a.family_id = ? AND a.kid_id = ? AND a.question_id = q.id)`).bind(subject, g, FAMILY, FAMILY, k.id).first();
        const std = (await env.DB.prepare(`SELECT standard, COUNT(*) AS n FROM questions q WHERE subject = ? AND grade = ? AND status = 'active' AND (family_id IS NULL OR family_id = ?)
            AND NOT EXISTS (SELECT 1 FROM answers a WHERE a.family_id = ? AND a.kid_id = ? AND a.question_id = q.id) GROUP BY standard`).bind(subject, g, FAMILY, FAMILY, k.id).all()).results;
        unseen += r.n;
        perGrade.push({ grade: g, unseen: r.n, unseenPassages: r.passages, unseenByStandard: Object.fromEntries(std.map(x => [x.standard, x.n])) });
      }
      const missed = (await env.DB.prepare(`SELECT standard, grade, COUNT(*) AS misses FROM answers WHERE family_id = ? AND kid_id = ? AND subject = ? AND correct = 0 AND at > ?
          GROUP BY standard, grade ORDER BY misses DESC LIMIT 12`).bind(FAMILY, k.id, subject, Date.now() - 14 * 864e5).all()).results;
      out.push({ kidId: k.id, name: k.name, test: k.id === "tester", subject, level, enrolled: start, grades: perGrade, unseen, target, deficit: Math.max(0, target - unseen), recentlyMissed: missed });
    }
    /* per benchmark, how many questions exist at each level (difficulty 1 basic / 2 intermediate / 3 advanced); target 8 each */
    const pools = [];
    for (const subject of ["math", "ela"]) for (const g of [...poolGrades[subject]].sort((a, b) => a - b)) {
      const rows = (await env.DB.prepare(`SELECT standard, difficulty, COUNT(*) AS n FROM questions WHERE subject = ? AND grade = ? AND status = 'active' AND (family_id IS NULL OR family_id = ?) GROUP BY standard, difficulty`)
        .bind(subject, g, FAMILY).all()).results;
      const by = {};
      rows.forEach(r => { const b = by[r.standard] = by[r.standard] || [0, 0, 0]; const d = Math.min(3, Math.max(1, +r.difficulty || 2)); b[d - 1] += r.n; });
      pools.push({ subject, grade: g, perLevelTarget: 8, byStandard: by });
    }
    /* tonight's concrete work list: every benchmark × level under 8 questions, lowest grade first, advanced first,
       emptiest first. (Benchmarks with no questions at all aren't in the catalog: the routine adds them from the bank.) */
    const LV = ["basic", "intermediate", "advanced"];
    const workList = [];
    for (const pl of pools) for (const [std, c] of Object.entries(pl.byStandard)) for (const L of [3, 2, 1]) {
      const need = 8 - c[L - 1];
      if (need > 0) workList.push({ subject: pl.subject, grade: pl.grade, standard: std, level: L, levelName: LV[L - 1], have: c[L - 1], need });
    }
    workList.sort((a, b) => a.grade - b.grade || b.level - a.level || b.need - a.need || (a.subject === "math" ? -1 : 1));
    const workTotal = workList.reduce((a, w) => a + w.need, 0);
    const recent = (await env.DB.prepare("SELECT body FROM questions WHERE source = 'ai' AND family_id = ? ORDER BY created_at DESC LIMIT 60").bind(FAMILY).all()).results
      .map(r => { const b = JSON.parse(r.body); return `${b.subject} g${b.grade} ${b.standard}: ${String(b.stem).replace(/<[^>]+>/g, " ").slice(0, 100)}`; });
    // writing + python per kid (what they've used/solved), and the catalog lessons that already exist
    const extra = [];
    const textRows = (await env.DB.prepare("SELECT id, grade FROM writing_texts WHERE family_id = ?").bind(FAMILY).all()).results;
    const pyRows = (await env.DB.prepare("SELECT id, level FROM py_challenges WHERE family_id = ?").bind(FAMILY).all()).results;
    for (const k of contentKids) {
      const prog = ((await readDoc(env, "progress-" + k.id).catch(() => null)) || {}).data || {};
      const sess = prog.sessions || [];
      const usedTexts = [...new Set(sess.filter(s => s.writing).map(s => s.rounds[0].w.textId))];
      const solved = [...new Set(sess.filter(s => s.cs === "python").flatMap(s => (s.rounds[0].log || []).filter(l => l.ok).map(l => l.id)))];
      const elaLevel = writingLevel(sess, k);
      extra.push({ kidId: k.id, name: k.name,
        writing: { level: elaLevel, target: TARGET.writeTexts, usedTextIds: usedTexts, catalogTexts: textRows.filter(t => Math.abs(t.grade - elaLevel) <= 1) },
        python: { target: TARGET.pyChallenges, solvedIds: solved, catalogChallenges: pyRows },
        csa: (() => { const its = Object.values((prog.csa && prog.csa.items) || {});
          return { grade: k.grade, done: its.filter(i => i.status === "done").map(i => i.ref), open: its.filter(i => i.status === "open").map(i => i.ref),
            projects: its.filter(i => i.branch === "studio").map(i => ({ title: i.title, tpl: i.data && i.data.tpl, step: i.step })) }; })() });
    }
    const lessons = (await env.DB.prepare("SELECT subject, skill FROM lessons WHERE family_id = ?").bind(FAMILY).all()).results;
    const csa = (await env.DB.prepare("SELECT id, kind FROM csa_content WHERE family_id = ?").bind(FAMILY).all()).results;
    return json({ day: etDay(), targetMinutes: targetMin, minutesPerQuestion: MIN_PER_Q, targets: TARGET, kids: out, kidsExtra: extra, catalogLessons: lessons, recentAiStems: recent, pools, workList: workList.slice(0, 400), workTotal,
      csaCatalog: { lessons: csa.filter(r => r.kind === "lesson").map(r => r.id), projects: csa.filter(r => r.kind === "project").map(r => r.id) } });
  }

  if (p === "/api/v1/auto/lessons" && m === "POST") {
    const b = await body(req), saved = [], rejected = [];
    for (const l of (Array.isArray(b.lessons) ? b.lessons : []).slice(0, 40)) {
      if (!l || !["math", "ela", "cs", "comp"].includes(l.subject) || !/^[\w.-]{3,40}$/.test(l.skill || "") || !l.title || !l.html || String(l.html).length < 200) { rejected.push({ skill: l && l.skill, why: "needs subject, skill, title and html (120+ words)" }); continue; }
      saved.push(env.DB.prepare("INSERT INTO lessons (family_id, subject, skill, body, created_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (family_id, subject, skill) DO UPDATE SET body = excluded.body, created_at = excluded.created_at")
        .bind(FAMILY, l.subject, l.skill, JSON.stringify(Object.assign({}, l, { ai: true })).slice(0, 60000), Date.now()));
    }
    if (saved.length) await env.DB.batch(saved);
    return json({ ok: true, saved: saved.length, rejected });
  }
  if (p === "/api/v1/auto/writing" && m === "POST") {
    const b = await body(req), saved = [], rejected = [];
    for (const t of (Array.isArray(b.texts) ? b.texts : []).slice(0, 12)) {
      const okT = t && /^[\w.-]{3,60}$/.test(t.id || "") && t.title && String(t.html || "").length > 400 && Array.isArray(t.prompts) && t.prompts.length >= 1
        && t.prompts.every(pr => pr.id && pr.text && pr.sample && Array.isArray(pr.lookFor));
      if (!okT) { rejected.push({ id: t && t.id, why: "needs id, title, html and prompts with id/text/sample/lookFor" }); continue; }
      saved.push(env.DB.prepare("INSERT OR IGNORE INTO writing_texts (id, family_id, grade, body, created_at) VALUES (?, ?, ?, ?, ?)")
        .bind(t.id, FAMILY, +t.grade || 5, JSON.stringify(Object.assign({}, t, { ai: true })).slice(0, 60000), Date.now()));
    }
    if (saved.length) await env.DB.batch(saved);
    return json({ ok: true, saved: saved.length, rejected });
  }
  /* CS Academy: lessons for syllabus ids (data/csa.js) and project templates, checked by tools/check_csa.mjs first */
  if (p === "/api/v1/auto/csa" && m === "POST") {
    const b = await body(req), saved = [], rejected = [];
    const KINDS = ["read", "trace", "predict", "fix", "write", "quiz", "mcq", "bits"];
    for (const l of (Array.isArray(b.lessons) ? b.lessons : []).slice(0, 12)) {
      const okL = l && /^[a-z]{2}-[\w-]{1,20}$/.test(l.id || "") && l.title && Array.isArray(l.steps) && l.steps.length >= 3 && l.steps.length <= 12
        && l.steps.every(st => st && KINDS.includes(st.kind) && st.title) && (!l.easy || (Array.isArray(l.easy.steps) && l.easy.steps.every(st => st && KINDS.includes(st.kind))));
      if (!okL) { rejected.push({ id: l && l.id, why: "needs a syllabus id, title and 3-12 steps of known kinds" }); continue; }
      saved.push(env.DB.prepare("INSERT OR REPLACE INTO csa_content (id, family_id, kind, branch, body, created_at) VALUES (?, ?, 'lesson', ?, ?, ?)")
        .bind(l.id, FAMILY, String(l.branch || ""), JSON.stringify(l).slice(0, 60000), Date.now()));
    }
    for (const t of (Array.isArray(b.projects) ? b.projects : []).slice(0, 10)) {
      const okT = t && /^[\w-]{2,30}$/.test(t.id || "") && t.title && t.pitch && ["older", "younger"].includes(t.age) && Array.isArray(t.features) && Array.isArray(t.parts) && Array.isArray(t.tests) && Array.isArray(t.needs);
      if (!okT) { rejected.push({ id: t && t.id, why: "needs id, age (older|younger), title, pitch, features, parts, tests, needs" }); continue; }
      saved.push(env.DB.prepare("INSERT OR REPLACE INTO csa_content (id, family_id, kind, branch, body, created_at) VALUES (?, ?, 'project', 'studio', ?, ?)")
        .bind("tpl-" + t.id, FAMILY, JSON.stringify(t).slice(0, 20000), Date.now()));
    }
    if (saved.length) await env.DB.batch(saved);
    return json({ ok: true, saved: saved.length, rejected });
  }

  if (p === "/api/v1/auto/python" && m === "POST") {
    const b = await body(req), saved = [], rejected = [];
    for (const c of (Array.isArray(b.challenges) ? b.challenges : []).slice(0, 20)) {
      const okC = c && /^[\w.-]{3,40}$/.test(c.id || "") && +c.level >= 1 && c.title && c.prompt && c.solution && Array.isArray(c.tests) && c.tests.length >= 1
        && c.tests.every(t => (t.type === "stdout" || (t.type === "expr" && t.expr)) && typeof t.expect === "string");
      if (!okC) { rejected.push({ id: c && c.id, why: "needs id, level, title, prompt, solution and tests" }); continue; }
      saved.push(env.DB.prepare("INSERT OR IGNORE INTO py_challenges (id, family_id, level, body, created_at) VALUES (?, ?, ?, ?, ?)")
        .bind(c.id, FAMILY, +c.level, JSON.stringify(c).slice(0, 30000), Date.now()));
    }
    if (saved.length) await env.DB.batch(saved);
    return json({ ok: true, saved: saved.length, rejected });
  }

  if (p === "/api/v1/auto/questions" && m === "POST") {
    const b = await body(req);
    return json(Object.assign({ ok: true }, await saveQuestions(env, b.questions, b.passages, "routine")));
  }

  /* Today's numbers per kid (for the insights) — computed here so the routine never sees raw progress. */
  if (p === "/api/v1/auto/day" && m === "GET") {
    const day = url.searchParams.get("day") || etDay();
    const t0 = Date.parse(day + "T00:00:00-05:00") - 2 * 3600e3, t1 = t0 + 28 * 3600e3;   // generous window; filtered by ET day below
    const out = [];
    for (const k of kids) {
      const rows = (await env.DB.prepare("SELECT subject, grade, standard, phase, correct, timed_out, seconds, at FROM answers WHERE family_id = ? AND kid_id = ? AND at BETWEEN ? AND ?")
        .bind(FAMILY, k.id, t0, t1).all()).results.filter(r => etDay(r.at) === day);
      const subj = {};
      for (const r of rows) {
        const s = subj[r.subject] = subj[r.subject] || { answers: 0, correct: 0, timeouts: 0, secs: 0, missed: {} };
        s.answers++; if (r.correct) s.correct++; if (r.timed_out) s.timeouts++; s.secs += r.seconds || 0;
        if (!r.correct) s.missed[r.standard] = (s.missed[r.standard] || 0) + 1;
      }
      const prog = await readDoc(env, "progress-" + k.id).catch(() => null);
      const days = prog && prog.data && prog.data.days && prog.data.days[day] || {};
      const minutes = {}, goals = {};
      for (const s of ["math", "ela"]) {
        minutes[s] = Math.round(Object.values(days[s] || {}).reduce((a, b) => a + b, 0) / 60);
        goals[s] = ((k.goals || {})[s] || [])[new Date(day + "T12:00:00").getDay()] || 0;
      }
      const writing = ((prog && prog.data && prog.data.sessions) || []).filter(s => s.writing && etDay(s.startedAt) === day)
        .flatMap(s => (s.rounds[0].w.answers || []).filter(Boolean).map(a => ({ sentences: a.sentences, scores: a.score && { ideas: a.score.ideas, organization: a.score.organization, grammar: a.score.grammar, vocabulary: a.score.vocabulary, character: a.score.character } })));
      const focus = (await env.DB.prepare("SELECT kind, COUNT(*) AS n, SUM(seconds) AS secs FROM focus_log WHERE family_id = ? AND kid_id = ? AND at BETWEEN ? AND ? GROUP BY kind")
        .bind(FAMILY, k.id, t0, t1).all()).results;
      out.push({ kidId: k.id, name: k.name, schoolGrade: k.grade, minutes, goals, subjects: subj, writing, focus });
    }
    const problems = (await env.DB.prepare(`SELECT kind, MAX(message) AS message, COUNT(*) AS n FROM errors WHERE family_id = ? AND at > ? GROUP BY fingerprint ORDER BY n DESC LIMIT 10`)
      .bind(FAMILY, Date.now() - 24 * 3600e3).all()).results;
    return json({ day, kids: out, problems });
  }

  /* Insights from the routine: stored for the parent view and emailed as one digest. */
  if (p === "/api/v1/auto/insights" && m === "POST") {
    const b = await body(req);
    const day = /^\d{4}-\d{2}-\d{2}$/.test(b.day || "") ? b.day : etDay();
    const list = (Array.isArray(b.kids) ? b.kids : []).slice(0, 10).filter(x => x && x.kidId && x.summary);
    if (b.overview) list.push({ kidId: "_family", summary: b.overview });
    await env.DB.batch(list.map(x => env.DB.prepare(`INSERT INTO insights (family_id, day, kid_id, summary, tip, stats, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT (family_id, day, kid_id) DO UPDATE SET summary = excluded.summary, tip = excluded.tip, stats = excluded.stats, created_at = excluded.created_at`)
      .bind(FAMILY, day, String(x.kidId).slice(0, 40), String(x.summary).slice(0, 4000), x.tip ? String(x.tip).slice(0, 1000) : null, x.stats ? JSON.stringify(x.stats).slice(0, 4000) : null, Date.now())));
    let emailed = false;
    if (b.email !== false && env.RESEND_API_KEY && env.NOTIFY_EMAIL && list.length) {
      const names = Object.fromEntries(kids.map(k => [k.id, k.name]));
      const text = `Learning Quest — ${day}\n\n` + list.map(x => `${x.kidId === "_family" ? "Overall" : (names[x.kidId] || x.kidId)}\n${x.summary}${x.tip ? "\nTip: " + x.tip : ""}`).join("\n\n")
        + (b.content ? `\n\nNew content tonight: ${String(b.content).slice(0, 500)}` : "") + "\n\nMore in Parent view → Insights.";
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
        body: JSON.stringify({ from: "Learning Quest <onboarding@resend.dev>", to: [env.NOTIFY_EMAIL], subject: `Learning Quest daily: ${day}`, text }),
      });
      emailed = r.ok;
      if (!r.ok) await saveErrors(env, [{ source: "job", kind: "email", message: "Daily insights email failed: HTTP " + r.status }]);
    }
    return json({ ok: true, saved: list.length, emailed });
  }

  return err(404, "Unknown automation route.");
}

/* ---------------- errors ---------------- */
async function saveErrors(env, list) {
  const stmts = [];
  for (const e of list) {
    if (!e || !e.message) continue;
    const message = String(e.message).slice(0, 500);
    // group by kind + message with numbers/ids stripped
    const fingerprint = await sha256([e.kind || "", message.replace(/[0-9a-f]{8,}|\d+/gi, "#")].join("|"));
    const detail = JSON.stringify(Object.assign({}, typeof e.detail === "object" ? e.detail : { text: e.detail }, e.ip ? { ip: e.ip } : {})).slice(0, 4000);
    stmts.push(env.DB.prepare("INSERT INTO errors (family_id, source, device_id, kid_id, kind, message, detail, screen, app_ver, fingerprint, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(FAMILY, e.source || "client", e.deviceId || null, e.kidId ? String(e.kidId).slice(0, 40) : null, String(e.kind || "other").slice(0, 20), message, detail,
        e.screen ? String(e.screen).slice(0, 80) : null, e.appVer ? String(e.appVer).slice(0, 20) : null, fingerprint.slice(0, 16), +e.at || Date.now()));
  }
  if (stmts.length) await env.DB.batch(stmts);
}

/* ---------------- focus alerts (every minute) ----------------
   Emails the parent when a kid with an open session and an unmet daily goal has been idle, in another tab/app,
   or silent (app closed, laptop shut) for longer than the parent's setting. At most one alert per kid per 30 minutes. */
async function focusCheck(env) {
  const settings = await readDoc(env, "settings").catch(() => null);
  const f = Object.assign({ alerts: true, alertMin: 5 }, (settings && settings.data && settings.data.focus) || {});
  if (!f.alerts || !env.RESEND_API_KEY || !env.NOTIFY_EMAIL) return;
  const names = Object.fromEntries(((settings && settings.data && settings.data.kids) || []).map(k => [k.id, k.name]));
  const now = Date.now(), limit = Math.max(2, +f.alertMin || 5) * 60e3;
  const rows = (await env.DB.prepare("SELECT * FROM presence WHERE family_id = ? AND state != 'stopped'").bind(FAMILY).all()).results;
  for (const r of rows) {
    if (r.kid_id === "tester") continue;
    if (r.goal_left != null && r.goal_left <= 0) continue;                 // today's goal is done: no nagging
    const silent = now - r.updated_at > Math.max(limit, 3 * 60e3);         // no heartbeat: app closed / device asleep
    const stuck = (r.state === "idle" || r.state === "away") && now - r.state_since > limit;
    if (!silent && !stuck) continue;
    if (r.alerted_at && now - r.alerted_at < 30 * 60e3) continue;
    if (now - r.updated_at > 3 * 3600e3) {                                 // long gone: just close it out quietly
      await env.DB.prepare("UPDATE presence SET state = 'stopped' WHERE family_id = ? AND kid_id = ?").bind(FAMILY, r.kid_id).run();
      continue;
    }
    const name = names[r.kid_id] || r.kid_id;
    const mins = Math.round((now - (silent ? r.updated_at : r.state_since)) / 60e3);
    const what = silent ? `has stopped — the app isn't open any more (closed, switched off, or the device went to sleep)`
      : r.state === "away" ? `left Learning Quest for another tab or app` : `hasn't touched the screen`;
    const subj = r.subject === "math" ? "Math" : r.subject === "ela" ? "Reading" : "";
    const text = `${name} ${what} — ${mins} minute${mins === 1 ? "" : "s"} ago.\n\n${subj ? subj + " · " : ""}${r.goal_left != null ? r.goal_left + " more minutes needed for today's goal." : ""}\nLast screen: ${r.screen || "—"}\n\nYou'll get at most one alert per child every 30 minutes. Change this in Parent view → Settings → Focus.`;
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ from: "Learning Quest <onboarding@resend.dev>", to: [env.NOTIFY_EMAIL], subject: `⏰ ${name} stopped working (${mins} min)`, text }),
    });
    await env.DB.batch([
      env.DB.prepare("UPDATE presence SET alerted_at = ? WHERE family_id = ? AND kid_id = ?").bind(now, FAMILY, r.kid_id),
      env.DB.prepare("INSERT INTO focus_log (family_id, kid_id, kind, seconds, subject, at) VALUES (?, ?, 'alert', ?, ?, ?)").bind(FAMILY, r.kid_id, mins * 60, r.subject, now),
    ]);
    if (!res.ok) await saveErrors(env, [{ source: "job", kind: "email", message: "Focus alert email failed: HTTP " + res.status }]);
  }
}

/* ---------------- the 6-hour check-up ----------------
   1. Housekeeping: expired sign-in codes, old auth attempts, errors older than 90 days.
   2. Integrity: every stored document's chunks are present and its JSON parses.
   3. Health: AI failure rate since the last run.
   4. New problems are grouped and emailed to the parent, then marked handled (no AI: costs nothing).
   Nothing is emailed when there's nothing new. */
async function checkup(env) {
  const started = Date.now();
  const runId = (await env.DB.prepare("INSERT INTO job_runs (job, started_at) VALUES ('checkup', ?) RETURNING id").bind(started).first()).id;
  const notes = [];
  try {
    const cleaned = await env.DB.batch([
      env.DB.prepare("DELETE FROM login_codes WHERE expires_at < ?").bind(started - 864e5),
      env.DB.prepare("DELETE FROM auth_attempts WHERE at < ?").bind(started - 30 * 864e5),
      env.DB.prepare("DELETE FROM errors WHERE at < ?").bind(started - 90 * 864e5),
      env.DB.prepare("DELETE FROM tts_cache WHERE used_at < ?").bind(started - 60 * 864e5),
    ]);
    notes.push(`cleaned ${cleaned.reduce((a, r) => a + (r.meta.changes || 0), 0)} old rows`);

    // integrity
    const docs = (await env.DB.prepare("SELECT key, chunks FROM docs WHERE family_id = ?").bind(FAMILY).all()).results;
    for (const d of docs) {
      try {
        const r = await readDoc(env, d.key);
        const n = (await env.DB.prepare("SELECT COUNT(*) AS n FROM doc_chunks WHERE family_id = ? AND key = ?").bind(FAMILY, d.key).first()).n;
        if (n !== d.chunks || !r || typeof r.data !== "object") throw new Error(`chunks ${n}/${d.chunks}`);
      } catch (e) {
        await saveErrors(env, [{ source: "job", kind: "data", message: `Stored document "${d.key}" is damaged: ${e.message}` }]);
      }
    }
    notes.push(`checked ${docs.length} documents`);

    // AI health since the last run
    const last = await env.DB.prepare("SELECT started_at FROM job_runs WHERE job = 'checkup' AND id < ? ORDER BY id DESC LIMIT 1").bind(runId).first();
    const since = last ? last.started_at : started - 6 * 3600e3;
    const ai = await env.DB.prepare("SELECT COUNT(*) AS n, SUM(ok) AS ok FROM ai_usage WHERE family_id = ? AND at > ?").bind(FAMILY, since).first();
    if (ai.n >= 5 && ai.ok / ai.n < 0.7) await saveErrors(env, [{ source: "job", kind: "ai", message: `AI calls failing: ${ai.n - ai.ok} of ${ai.n} failed since the last check-up` }]);
    notes.push(`AI calls ${ai.n} (${ai.n - (ai.ok || 0)} failed)`);

    // routine runs that never reported back (crashed / timed out) and a missing nightly run become problems too
    const stuck = (await env.DB.prepare("SELECT id, kind, started_at FROM routine_runs WHERE family_id = ? AND status = 'running' AND started_at < ?").bind(FAMILY, started - 4 * 3600e3).all()).results;
    for (const r of stuck) {
      await env.DB.prepare("UPDATE routine_runs SET status = 'failed', ended_at = ? WHERE id = ?").bind(started, r.id).run();
      await saveErrors(env, [{ source: "routine", kind: "routine", message: `The ${r.kind} routine started ${new Date(r.started_at).toUTCString()} never reported back (crashed or timed out)` }]);
    }
    const lastNightly = await env.DB.prepare("SELECT MAX(started_at) AS t FROM routine_runs WHERE family_id = ? AND kind = 'nightly'").bind(FAMILY).first();
    const everReported = await env.DB.prepare("SELECT COUNT(*) AS n FROM routine_runs WHERE family_id = ?").bind(FAMILY).first();
    if (everReported.n && (!lastNightly.t || started - lastNightly.t > 26 * 3600e3))
      await saveErrors(env, [{ source: "routine", kind: "routine", message: "No nightly content routine has run in the last 26 hours" }]);

    // new problems -> digest, but only as a fallback: the 6-hour Claude Code doctor reviews, fixes and reports them
    const doctor = await env.DB.prepare("SELECT MAX(ended_at) AS t FROM routine_runs WHERE family_id = ? AND kind = 'doctor' AND status != 'running'").bind(FAMILY).first();
    const doctorActive = doctor.t && started - doctor.t < 8 * 3600e3;
    const open = doctorActive ? [] : (await env.DB.prepare(`SELECT fingerprint, kind, source, MAX(message) AS message, MAX(detail) AS detail, MAX(screen) AS screen, GROUP_CONCAT(DISTINCT kid_id) AS kids, COUNT(*) AS n, MAX(at) AS last
        FROM errors WHERE family_id = ? AND handled_at IS NULL GROUP BY fingerprint ORDER BY n DESC LIMIT 25`).bind(FAMILY).all()).results;
    if (open.length) {
      const triage = "";   // no AI here: the server never spends on its own (the daily Claude Code routine explains problems)
      const lines = open.map(o => `• ${o.n}× [${o.kind}${o.source !== "client" ? ", " + o.source : ""}] ${o.message}${o.screen ? ` (screen: ${o.screen})` : ""}${o.kids ? ` — ${o.kids}` : ""}`).join("\n");
      const text = `Learning Quest check-up — ${new Date(started).toUTCString()}\n\n${open.length} new problem${open.length > 1 ? "s" : ""}:\n${lines}\n\n${triage ? "What it likely means:\n" + triage + "\n\n" : ""}${notes.join(" · ")}\n\nDetails: Parent view → ⚠️ Problems.`;
      if (env.RESEND_API_KEY && env.NOTIFY_EMAIL) {
        const r = await fetch("https://api.resend.com/emails", {
          method: "POST", headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
          body: JSON.stringify({ from: "Learning Quest <onboarding@resend.dev>", to: [env.NOTIFY_EMAIL], subject: `Learning Quest: ${open.length} new problem${open.length > 1 ? "s" : ""}`, text }),
        });
        notes.push(r.ok ? "digest emailed" : "digest email failed " + r.status);
      }
      await env.DB.prepare("UPDATE errors SET handled_at = ?, resolution = 'emailed by the check-up (doctor not running)' WHERE family_id = ? AND handled_at IS NULL").bind(Date.now(), FAMILY).run();
      notes.push(`${open.length} problem groups reported`);
    } else notes.push(doctorActive ? "problems left for the doctor routine" : "no new problems");
    await env.DB.prepare("UPDATE job_runs SET ended_at = ?, ok = 1, summary = ? WHERE id = ?").bind(Date.now(), notes.join(" · "), runId).run();
  } catch (e) {
    await env.DB.prepare("UPDATE job_runs SET ended_at = ?, ok = 0, summary = ? WHERE id = ?").bind(Date.now(), "failed: " + e.message, runId).run();
    throw e;
  }
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(req);
    try { return await route(req, env, url, ctx); }
    catch (e) {
      console.error(e);
      try { await saveErrors(env, [{ source: "server", kind: "api", message: `${req.method} ${url.pathname}: ${e.message || e}`, detail: { stack: String(e.stack || "").slice(0, 1500) } }]); } catch (e2) {}
      return err(500, "Server error.");
    }
  },
  async scheduled(event, env, ctx) {
    const job = event.cron === "0 */6 * * *" ? checkup(env) : focusCheck(env);
    ctx.waitUntil(job.catch(e => saveErrors(env, [{ source: "job", kind: "job", message: `${event.cron} job failed: ${e.message}`, detail: { stack: String(e.stack || "").slice(0, 1500) } }])));
  },
};
