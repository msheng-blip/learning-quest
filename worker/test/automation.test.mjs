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
