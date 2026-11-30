// Errors, question catalog, answers, presence, and the scheduled jobs — against local `wrangler dev --test-scheduled`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const BASE = process.env.BASE || "http://127.0.0.1:8799";
const PIN = process.env.PIN || "246810";
const call = async (path, { method = "GET", body, token } = {}) => {
  const headers = { "content-type": "application/json" };
  if (token) headers.authorization = "Bearer " + token;
  const r = await fetch(BASE + "/api/v1/" + path, { method, headers, body: body == null ? undefined : JSON.stringify(body) });
  return { status: r.status, j: await r.json().catch(() => ({})) };
};
const localSql = sql => execFileSync(process.platform === "win32" ? "npx.cmd" : "npx", ["wrangler", "d1", "execute", "learning-quest", "--local", "--command", process.platform === "win32" ? `"${sql}"` : sql],
  { shell: process.platform === "win32", stdio: "pipe" });
const trigger = cron => fetch(BASE + "/cdn-cgi/local/explorer/api/local/scheduled?worker=learning-quest",
  { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ cron }) });
let token;
test.before(async () => {
  const s = await call("auth/start", { method: "POST", body: { device: "monitor test" } });
  token = (await call("auth/verify", { method: "POST", body: { challenge: s.j.challenge, code: s.j.testCode } })).j.token;
  assert.ok(token);
});

test("errors: accepted before sign-in, grouped for the parent", async () => {
  const tag = "Boom " + Math.random().toString(36).replace(/[^a-z]/g, "").slice(0, 8);
  assert.equal((await call("errors", { method: "POST", body: { errors: [{ kind: "crash", message: tag + " at line 12", screen: "math/explore/quiz", kidId: "evie" }] } })).status, 200);
  await call("errors", { method: "POST", token, body: { errors: [{ kind: "crash", message: tag + " at line 99", kidId: "evie" }] } });
  const g = await call("errors?days=1", { token });
  const grp = g.j.problems.find(p => p.message.startsWith(tag));
  assert.ok(grp, "grouped problem listed");
  assert.equal(grp.n, 2, "numbers ignored when grouping");
  assert.equal((await call("errors")).status, 401, "reading problems needs sign-in");
});

test("question catalog: save AI questions once, fetch unseen ones", async () => {
  const id = "ai-test" + Date.now();
  const qz = { id, subject: "math", grade: 8, skill: "MA.8.AR.1", standard: "MA.8.AR.1.1", difficulty: 2, type: "mc", stem: "What is 2+2? " + id, choices: ["3", "4", "5", "6"], answer: 1, why: ["Too small", null, "Too big", "Too big"], explain: "2 + 2 = 4.", hint: "Count up.", ai: true };
  assert.equal((await call("questions", { method: "POST", token, body: { questions: [qz, Object.assign({}, qz, { id: id + "dup" })] } })).j.received, 2);
  const got = await call(`questions?subject=math&skill=MA.8.AR.1&source=ai&limit=50`, { token });
  const ids = got.j.questions.map(q => q.id);
  assert.ok(ids.includes(id), "saved question comes back");
  assert.ok(!ids.includes(id + "dup"), "duplicate content stored once");
  const ex = await call(`questions?subject=math&skill=MA.8.AR.1&source=ai&exclude=${id}`, { token });
  assert.ok(!ex.j.questions.some(q => q.id === id), "exclude list respected");
  // a long seen-list (D1 allows only 100 bound variables per query)
  const many = Array.from({ length: 300 }, (_, i) => "seen-" + i).concat(id).join(",");
  const big = await call(`questions?subject=math&skill=MA.8.AR.1&source=ai&exclude=${many}`, { token });
  assert.equal(big.status, 200, "300 excluded ids work");
  assert.ok(!big.j.questions.some(q => q.id === id), "long exclude list respected");
});

test("answers: one row each, re-sends ignored, stats", async () => {
  const sid = "sess" + Date.now();
  const rows = [0, 1, 2].map(i => ({ id: `${sid}.${i}`, kidId: "evie", sessionId: sid, questionId: "q-stat-" + sid, subject: "math", grade: 5, standard: "MA.5.NSO.1.1", phase: "test", given: i, correct: i === 2, seconds: 30 + i, at: Date.now() + i }));
  assert.equal((await call("answers", { method: "POST", token, body: { answers: rows } })).j.saved, 3);
  await call("answers", { method: "POST", token, body: { answers: rows } });                        // re-send
  const st = await call("questions/stats", { token });
  const q = st.j.hardest.find(h => h.id === "q-stat-" + sid);
  assert.ok(q, "question stats listed");
  assert.equal(q.n, 3, "re-sent answers not double counted");
  assert.equal(q.correct_n, 1);
});

test("presence: live state + away time logged", async () => {
  await call("presence", { method: "POST", token, body: { kidId: "evie", state: "working", subject: "math", goalLeft: 20 } });
  await call("presence", { method: "POST", token, body: { kidId: "evie", state: "away", subject: "math", goalLeft: 20 } });
  localSql("UPDATE presence SET state_since = state_since - 120000");                              // pretend 2 minutes away
  await call("presence", { method: "POST", token, body: { kidId: "evie", state: "working", subject: "math", goalLeft: 20 } });
  const pr = await call("presence", { token });
  assert.equal(pr.j.kids.find(k => k.kid_id === "evie").state, "working");
  assert.ok(pr.j.last24h.some(r => r.kid_id === "evie" && r.kind === "away" && r.secs >= 100), "away stretch logged");
});

test("focus alert: a kid silent mid-session triggers one alert, then waits 30 minutes", async () => {
  await call("presence", { method: "POST", token, body: { kidId: "evie", state: "idle", subject: "math", goalLeft: 15 } });
  localSql("UPDATE presence SET state_since = state_since - 600000, updated_at = updated_at - 60000, alerted_at = NULL");
  await trigger("* * * * *");
  await new Promise(r => setTimeout(r, 1500));
  const pr = await call("presence", { token });
  const evie = pr.j.kids.find(k => k.kid_id === "evie");
  assert.ok(evie.alerted_at, "alert recorded (email itself fails locally: no real email key)");
  const first = evie.alerted_at;
  await trigger("* * * * *");
  await new Promise(r => setTimeout(r, 1000));
  assert.equal((await call("presence", { token })).j.kids.find(k => k.kid_id === "evie").alerted_at, first, "no second alert within 30 min");
  // a kid whose goal is done is never nagged
  await call("presence", { method: "POST", token, body: { kidId: "edison", state: "idle", subject: "ela", goalLeft: 0 } });
  localSql("UPDATE presence SET state_since = state_since - 600000, alerted_at = NULL WHERE goal_left = 0");
  await trigger("* * * * *");
  await new Promise(r => setTimeout(r, 1000));
  assert.ok(!(await call("presence", { token })).j.kids.find(k => k.kid_id === "edison").alerted_at, "goal done: no alert");
});

test("6-hour check-up: runs, marks problems handled, records the run", async () => {
  await call("errors", { method: "POST", token, body: { errors: [{ kind: "sync", message: "checkup-test " + Date.now() }] } });
  await trigger("0 */6 * * *");
  await new Promise(r => setTimeout(r, 2500));
  const g = await call("errors?days=1", { token });
  assert.ok(g.j.lastCheckup && g.j.lastCheckup.ok === 1, "check-up recorded: " + JSON.stringify(g.j.lastCheckup));
  assert.match(g.j.lastCheckup.summary, /checked \d+ documents/);
  assert.ok(g.j.problems.filter(p => /checkup-test/.test(p.message)).every(p => p.handled === 1), "problems marked handled");
});
