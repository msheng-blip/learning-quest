// Validates a batch of new questions before upload (used by the nightly routine; also handy for chatbot output).
//   node tools/check_questions.mjs batch.json
// batch.json: { "questions": [Item...], "passages": [Passage...] }   (Item/Passage as in data/SCHEMA.md, plus "subject" and "grade")
// Exit code 0 = all good; otherwise prints every problem and exits 1.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { console }; ctx.window = ctx; ctx.K = {}; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
run("js/bank.js");
for (const f of fs.readdirSync(path.join(root, "data")).filter(f => /^(math|ela|cs|comp)-g\d+\.js$|^benchmarks-ext\.js$/.test(f)).sort()) run("data/" + f);
const B = ctx.KIDS_BANK, K = ctx.K;

const file = process.argv[2];
if (!file) { console.error("usage: node tools/check_questions.mjs batch.json"); process.exit(2); }
let batch;
try { batch = JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { console.error("Not valid JSON: " + e.message); process.exit(1); }
const qs = batch.questions || batch.items || [], ps = batch.passages || [];
const problems = [];
const bad = (id, msg) => problems.push(`${id || "(no id)"}: ${msg}`);
const pids = new Set(ps.map(p => p.id));
const ids = new Set();

for (const p of ps) {
  if (!/^[\w.-]{1,80}$/.test(p.id || "")) bad(p.id, "passage id invalid");
  if (!p.title || !p.html || p.html.length < 400) bad(p.id, "passage needs a title and at least ~80 words of html");
  if (!["literary", "informational", "poem"].includes(p.genre)) bad(p.id, "passage genre must be literary | informational | poem");
}
for (const it of qs) {
  const id = it.id;
  if (!/^[\w.-]{1,80}$/.test(id || "")) bad(id, "id invalid");
  if (ids.has(id)) bad(id, "duplicate id"); ids.add(id);
  if (!["math", "ela", "cs", "comp"].includes(it.subject)) bad(id, "subject must be math, ela, cs or comp");
  if (!(it.grade >= 3 && it.grade <= 9)) bad(id, "grade must be 3-9 (comp levels: 3-6)");
  const known = B.benchmarksFor(it.subject, it.grade) || [];
  if (!it.standard || (known.length && !known.includes(it.standard))) bad(id, `standard ${it.standard} is not a grade ${it.grade} ${it.subject} benchmark`);
  if (it.subject === "math" && it.skill !== String(it.standard).split(".").slice(0, 4).join(".")) bad(id, `math skill should be ${String(it.standard).split(".").slice(0, 4).join(".")}`);
  if ((it.subject === "cs" || it.subject === "comp") && it.skill !== String(it.standard).split(".").slice(0, 3).join(".")) bad(id, `${it.subject} skill should be ${String(it.standard).split(".").slice(0, 3).join(".")}`);
  if (it.subject === "ela" && it.skill !== it.standard) bad(id, "ela skill should equal standard");
  if (![1, 2, 3].includes(it.difficulty)) bad(id, "difficulty must be 1, 2 or 3");
  for (const f of ["stem", "explain", "hint"]) if (!it[f] || String(it[f]).trim().length < 5) bad(id, `${f} missing`);
  if (it.passage && !pids.has(it.passage) && !B.passage(it.passage)) bad(id, `passage ${it.passage} not in this batch`);
  if (it.type === "mc") {
    if (!Array.isArray(it.choices) || it.choices.length !== 4) bad(id, "mc needs exactly 4 choices");
    else if (new Set(it.choices.map(c => String(c).trim().toLowerCase())).size !== 4) bad(id, "mc choices must all be different");
    if (!Number.isInteger(it.answer) || it.answer < 0 || it.answer > 3) bad(id, "mc answer must be an index 0-3");
    if (!Array.isArray(it.why) || it.why.length !== 4) bad(id, "why needs one entry per choice");
    else it.why.forEach((w, i) => { if (i === it.answer ? w : !w) bad(id, i === it.answer ? "why[answer] must be null" : `why[${i}] missing`); });
  } else if (it.type === "multi") {
    if (!Array.isArray(it.choices) || it.choices.length < 4 || it.choices.length > 6) bad(id, "multi needs 4-6 choices");
    if (!Array.isArray(it.answer) || it.answer.length < 2 || it.answer.some(a => !Number.isInteger(a) || a < 0 || a >= (it.choices || []).length)) bad(id, "multi answer must be 2+ valid indexes");
    else if (JSON.stringify(it.answer) !== JSON.stringify([...it.answer].sort((a, b) => a - b))) bad(id, "multi answer must be sorted");
    if (!/select/i.test(it.stem)) bad(id, "multi stem must say Select TWO / Select ALL");
  } else if (it.type === "numeric") {
    if (K.parseNum(it.answer) == null) bad(id, `numeric answer "${it.answer}" is not a number the app can read`);
  } else bad(id, "type must be mc | multi | numeric");
}
const summary = {};
qs.forEach(q => { const k = `${q.subject} g${q.grade}`; summary[k] = (summary[k] || 0) + 1; });
console.log(`${qs.length} questions, ${ps.length} passages — ${JSON.stringify(summary)}`);
if (problems.length) { console.log(`${problems.length} PROBLEM(S):\n` + problems.join("\n")); process.exit(1); }
console.log("ALL GOOD");
