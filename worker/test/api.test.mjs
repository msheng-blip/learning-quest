// End-to-end tests against a local `wrangler dev` (TEST_ECHO_CODE=1, FAMILY_PIN=246810 in .dev.vars).
// Run: npx wrangler dev --port 8799   then   BASE=http://127.0.0.1:8799 node --test test/
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

// fresh slate for the local test database: the server only sends 6 codes per hour, and repeated test runs use them up
execFileSync(process.platform === "win32" ? "npx.cmd" : "npx", ["wrangler", "d1", "execute", "learning-quest", "--local", "--command",
  process.platform === "win32" ? '"DELETE FROM login_codes; DELETE FROM auth_attempts"' : "DELETE FROM login_codes; DELETE FROM auth_attempts"],
  { shell: process.platform === "win32", stdio: "pipe" });

const BASE = process.env.BASE || "http://127.0.0.1:8799";
const PIN = process.env.PIN || "246810";
const call = async (path, { method = "GET", body, token, ip } = {}) => {
  const headers = { "content-type": "application/json" };
  if (token) headers.authorization = "Bearer " + token;
  if (ip) headers["cf-connecting-ip"] = ip;
  const r = await fetch(BASE + "/api/v1/" + path, { method, headers, body: body == null ? undefined : JSON.stringify(body) });
  return { status: r.status, j: await r.json().catch(() => ({})) };
};
async function signIn(name = "Test device") {
  const s = await call("auth/start", { method: "POST", body: { device: name } });
  assert.equal(s.status, 200, JSON.stringify(s.j));
  const v = await call("auth/verify", { method: "POST", body: { challenge: s.j.challenge, code: s.j.testCode } });
  assert.equal(v.status, 200, JSON.stringify(v.j));
  return v.j;
}

test("health", async () => {
  const { status, j } = await call("health");
  assert.equal(status, 200);
  assert.equal(j.api, 1);
});

test("serves the app, but never the worker source or secrets", async () => {
  const r = await fetch(BASE + "/");
  assert.equal(r.status, 200);
  assert.match(await r.text(), /Learning Quest/);
  for (const p of ["/worker/src/index.js", "/worker/.dev.vars", "/worker/wrangler.toml", "/tools/test.html", "/README.md", "/.git/config"]) {
    const x = await fetch(BASE + p);
    const t = await x.text();
    assert.ok(!/FAMILY_PIN=|TEST_ECHO_CODE|export default \{/.test(t), "leaked " + p);
  }
});

test("no access without a device token", async () => {
  assert.equal((await call("docs/settings")).status, 401);
  assert.equal((await call("docs/settings", { token: "0".repeat(64) })).status, 401);
  assert.equal((await call("ai/messages", { method: "POST", body: { messages: [] } })).status, 401);
});

test("code is 8 easy-to-read characters; lowercase and dashes accepted", async () => {
  const s = await call("auth/start", { method: "POST", body: { device: "fmt" } });
  assert.match(s.j.testCode, /^[A-HJ-KM-NP-Z2-9]{8}$/);
  const typed = (s.j.testCode.slice(0, 4) + "-" + s.j.testCode.slice(4)).toLowerCase();
  const v = await call("auth/verify", { method: "POST", body: { challenge: s.j.challenge, code: typed } });
  assert.equal(v.status, 200);
});

test("only 6 code emails per hour (stops email spam)", async () => {
  // earlier tests used some; keep asking until refused, and it must be refused by the 7th
  let refused = false;
  for (let i = 0; i < 7 && !refused; i++) refused = (await call("auth/start", { method: "POST", body: { device: "spam" } })).status === 429;
  assert.ok(refused);
  execFileSync(process.platform === "win32" ? "npx.cmd" : "npx", ["wrangler", "d1", "execute", "learning-quest", "--local", "--command",
    process.platform === "win32" ? '"DELETE FROM login_codes"' : "DELETE FROM login_codes"], { shell: process.platform === "win32", stdio: "pipe" });
});

test("wrong code is refused; 5 wrong codes kill the sign-in", async () => {
  const s = await call("auth/start", { method: "POST", body: { device: "x" } });
  const wrong = s.j.testCode === "AAAAAAAA" ? "BBBBBBBB" : "AAAAAAAA";
  for (let i = 0; i < 5; i++) assert.equal((await call("auth/verify", { method: "POST", body: { challenge: s.j.challenge, code: wrong } })).status, 401);
  const late = await call("auth/verify", { method: "POST", body: { challenge: s.j.challenge, code: s.j.testCode } });
  assert.equal(late.status, 400, "right code no longer works");
});

test("sign in, save and load documents, conflicts, revoke", async () => {
  const a = await signIn("Device A"), b = await signIn("Device B");
  const key = "progress-test" + Date.now();
  assert.equal((await call("docs/" + key, { token: a.token })).status, 404);
  const big = { sessions: Array.from({ length: 3000 }, (_, i) => ({ id: "s" + i, note: "x".repeat(400) })) };  // > 1 MB -> several chunks
  const w1 = await call("docs/" + key, { method: "PUT", token: a.token, body: { data: big, version: 0 } });
  assert.equal(w1.status, 200); assert.equal(w1.j.version, 1);
  const r1 = await call("docs/" + key, { token: b.token });
  assert.equal(r1.j.version, 1); assert.equal(r1.j.data.sessions.length, 3000); assert.equal(r1.j.data.sessions[2999].id, "s2999");
  const stale = await call("docs/" + key, { method: "PUT", token: a.token, body: { data: { x: 1 }, version: 0 } });
  assert.equal(stale.status, 409, "stale write rejected");
  const w2 = await call("docs/" + key, { method: "PUT", token: b.token, body: { data: { small: true }, version: 1 } });
  assert.equal(w2.j.version, 2);
  assert.deepEqual((await call("docs/" + key, { token: a.token })).j.data, { small: true });
  // revoke B from A (needs PIN), then B is locked out
  const list = await call("devices", { token: a.token });
  assert.ok(list.j.devices.some(d => d.id === b.deviceId));
  assert.ok(!JSON.stringify(list.j).includes("token_hash"), "hashes never sent");
  assert.equal((await call(`devices/${b.deviceId}/revoke`, { method: "POST", token: a.token, body: {} })).status, 200);
  const after = await call("docs/" + key, { token: b.token });
  assert.equal(after.status, 401); assert.equal(after.j.signIn, true);
  // a device can sign itself out without the PIN
  assert.equal((await call(`devices/${a.deviceId}/revoke`, { method: "POST", token: a.token, body: {} })).status, 200);
  assert.equal((await call("me", { token: a.token })).status, 401);
});

test("bad document keys and bodies are refused", async () => {
  const a = await signIn("Device C");
  assert.equal((await call("docs/..%2Fsecrets", { token: a.token })).status, 404);
  const r = await fetch(BASE + "/api/v1/docs/settings", { method: "PUT", headers: { authorization: "Bearer " + a.token }, body: "not json" });
  assert.equal(r.status, 400);
});

test("read-aloud voice: needs sign-in and text (no paid AI call)", async () => {
  assert.equal((await call("tts", { method: "POST", body: { text: "hi" } })).status, 401);
  const { token } = await signIn("TTS test device");
  const r = await call("tts", { method: "POST", token, body: { text: "   " } });
  assert.equal(r.status, 400);
});
