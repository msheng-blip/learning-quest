// Nightly-routine API: key required, inventory, validated question upload, daily numbers, insights.
import { test } from "node:test";
import assert from "node:assert/strict";

const BASE = process.env.BASE || "http://127.0.0.1:8799";
const KEY = process.env.AUTO_KEY || "local-test-automation-key";
const auto = async (path, { method = "GET", body, key = KEY } = {}) => {
  const r = await fetch(BASE + "/api/v1/auto/" + path, { method, headers: { "content-type": "application/json", "x-automation-key": key }, body: body == null ? undefined : JSON.stringify(body) });
  return { status: r.status, j: await r.json().catch(() => ({})) };
};

test("automation key is required and can't touch device routes", async () => {
  assert.equal((await auto("inventory", { key: "wrong" })).status, 401);
  const r = await fetch(BASE + "/api/v1/docs/settings", { headers: { "x-automation-key": KEY } });
  assert.equal(r.status, 401, "automation key does not open progress");
});

test("upload: valid questions saved, broken ones rejected with reasons", async () => {
  const id = "rt-test-" + Date.now();
  const good = { id, subject: "math", grade: 8, skill: "MA.8.AR.2", standard: "MA.8.AR.2.1", difficulty: 2, type: "numeric", stem: "Solve 3x + 5 = 20 " + id, answer: "5", explain: "x = 5", hint: "Undo +5" };
  const bad = { id: id + "b", subject: "math", grade: 8, type: "mc", stem: "x", choices: ["1"], answer: 7, explain: "e" };
  const r = await auto("questions", { method: "POST", body: { questions: [good, bad] } });
  assert.equal(r.j.saved, 1);
  assert.equal(r.j.rejected.length, 1);
  assert.match(r.j.rejected[0].why, /4 choices/);
});

test("inventory: per kid + subject, with target and deficit", async () => {
  const r = await auto("inventory");
  assert.equal(r.status, 200);
  assert.ok(Array.isArray(r.j.workList) && typeof r.j.workTotal === "number", "inventory has the leveled work list");
  for (let i = 1; i < r.j.workList.length; i++) assert.ok(r.j.workList[i - 1].grade <= r.j.workList[i].grade, "work list is lowest grade first");
  assert.ok(Array.isArray(r.j.kids));
  for (const k of r.j.kids) { assert.ok(k.target > 0); assert.ok(k.deficit >= 0); assert.ok(Array.isArray(k.grades)); }
});

test("day numbers + insights stored for the parent", async () => {
  const d = await auto("day");
  assert.equal(d.status, 200);
  assert.match(d.j.day, /^\d{4}-\d{2}-\d{2}$/);
  const s = await auto("insights", { method: "POST", body: { day: d.j.day, kids: [{ kidId: "evie", summary: "Test summary.", tip: "Test tip." }], overview: "Test overview.", email: false } });
  assert.equal(s.j.saved, 2);
});

test("content: lessons, writing tasks and Python challenges round-trip to devices", async () => {
  const stamp = Date.now();
  const lesson = { subject: "math", skill: "MA.8.AR.2", title: "Solving equations", bigIdea: "Undo operations in reverse order.",
    html: "<p>" + "Balance both sides. ".repeat(30) + "</p>", example: { problem: "3x + 5 = 20", steps: ["Subtract 5", "Divide by 3"], answer: "x = 5" }, tips: ["Check by substituting."] };
  const l = await auto("lessons", { method: "POST", body: { lessons: [lesson, { subject: "math", skill: "x" }] } });
  assert.equal(l.j.saved, 1); assert.equal(l.j.rejected.length, 1);
  const text = { id: "rt-w-test-" + stamp, grade: 5, genre: "informational", title: "Bees", html: "<p>" + "Bees make honey. ".repeat(40) + "</p>",
    prompts: [{ id: "rt-w-test-" + stamp + "-a", type: "explain", skill: "ELA.5.C.1.4", text: "Explain.", tips: ["a", "b"], lookFor: ["x", "y", "z"], keywords: ["bee", "honey", "hive"], sample: "One. Two. Three. Four." }] };
  assert.equal((await auto("writing", { method: "POST", body: { texts: [text] } })).j.saved, 1);
  const ch = { id: "rt-py-test-" + stamp, level: 7, concept: "dict", title: "Pets", prompt: "<p>x</p>", starter: "", solution: "print(1)", hint: "h", explain: "e", tests: [{ type: "stdout", expect: "1" }] };
  assert.equal((await auto("python", { method: "POST", body: { challenges: [ch] } })).j.saved, 1);
  // a device reads them back
  const s = await fetch(BASE + "/api/v1/auth/start", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ device: "content test" }) }).then(r => r.json());
  const v = await fetch(BASE + "/api/v1/auth/verify", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ challenge: s.challenge, code: s.testCode }) }).then(r => r.json());
  const get = path => fetch(BASE + "/api/v1/" + path, { headers: { authorization: "Bearer " + v.token } }).then(r => r.json());
  assert.equal((await get("lessons?subject=math&skill=MA.8.AR.2")).lesson.title, "Solving equations");
  assert.ok((await get("writing?grade=5")).texts.some(t => t.id === text.id));
  assert.ok((await get("python")).challenges.some(c => c.id === ch.id));
  const inv = await auto("inventory");
  assert.ok(inv.j.kidsExtra && inv.j.kids.some(k => k.subject === "cs"), "inventory covers CS + writing + python");
});

test("doctor loop: runs check in/out, rejects are logged, problems feed, resolve, retire", async () => {
  const start = await auto("run", { method: "POST", body: { kind: "nightly", phase: "start" } });
  assert.equal(start.status, 200); assert.ok(start.j.id);
  // a rejected upload is logged as a routine problem
  await auto("questions", { method: "POST", body: { questions: [{ id: "rt-bad-" + Date.now(), subject: "math", grade: 5, type: "mc", stem: "x", choices: ["1"], answer: 7, explain: "e" }] } });
  const end = await auto("run", { method: "POST", body: { kind: "nightly", phase: "end", id: start.j.id, status: "partial", report: { summary: "test run", failures: ["reading g5 pool"] } } });
  assert.equal(end.status, 200);
  const pr = await auto("problems");
  assert.equal(pr.status, 200);
  assert.ok(pr.j.runs.some(r => r.id === start.j.id && r.status === "partial" && r.report.summary === "test run"), "run recorded with its report");
  const rej = pr.j.open.find(g => /rejected/.test(g.message) && g.source === "routine");
  const part = pr.j.open.find(g => /finished as "partial"/.test(g.message));
  assert.ok(rej && rej.samples[0].detail.rejected, "rejected upload logged with reasons");
  assert.ok(part, "partial run logged as a problem");
  const res = await auto("resolve", { method: "POST", body: { items: [{ fingerprint: rej.fingerprint, resolution: "noise: test" }, { fingerprint: part.fingerprint, resolution: "reran content" }] } });
  assert.equal(res.j.resolved, 2);
  const pr2 = await auto("problems");
  assert.ok(!pr2.j.open.some(g => g.fingerprint === rej.fingerprint), "resolved group no longer open");
  assert.ok(pr2.j.recentlyResolved.some(g => g.resolution === "noise: test"), "resolution kept for the doctor's memory");
  assert.equal((await auto("question-status", { method: "POST", body: { id: "nope", status: "deleted" } })).status, 400);
});
