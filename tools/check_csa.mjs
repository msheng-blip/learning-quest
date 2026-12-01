// Checks CS Academy content before upload: node tools/check_csa.mjs batch.json  ->  prints ALL GOOD or the problems.
// batch.json = { "lessons": [...], "projects": [...] } (format: top of data/csa.js and tools/routine/NIGHTLY.md, Job 1e).
// Every code example is RUN with python: trace code must run, predict answers must match the real output,
// buggy code must fail its tests, solutions must pass, starters must not pass.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

global.window = global;
eval(readFileSync(new URL("../data/csa.js", import.meta.url), "utf8"));
const SYL = window.KIDS_CSA;
const syllabus = new Map(), unitIds = new Map();
for (const b of SYL.branches) for (const u of b.units || []) { unitIds.set(u.id, b.id); for (const l of u.lessons) syllabus.set(l.id, { branch: b.id, built: !!l.steps }); }

const batch = JSON.parse(readFileSync(process.argv[2], "utf8"));
const problems = [];
const bad = (where, msg) => problems.push(`${where}: ${msg}`);
const dir = mkdtempSync(join(tmpdir(), "csa"));
const PY = process.platform === "win32" ? "python" : "python3";

function run(code, stdin = "", expr = null) {
  const f = join(dir, "prog.py");
  const wrap = `import sys\n__src = open(sys.argv[1], encoding="utf-8").read()\n__ns = {"__name__": "__main__"}\nexec(compile(__src, "your_code.py", "exec"), __ns)\n` +
    (expr ? `print("@@EXPR@@" + repr(eval(${JSON.stringify(expr)}, __ns)))\n` : "");
  writeFileSync(f, code); writeFileSync(join(dir, "wrap.py"), wrap);
  try {
    const out = execFileSync(PY, ["-I", join(dir, "wrap.py"), f], { input: stdin, timeout: 5000, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] });
    if (expr) { const m = out.split("@@EXPR@@"); return { out: m[0], val: (m[1] || "").trim(), err: null }; }
    return { out, err: null };
  } catch (e) { return { out: String(e.stdout || ""), err: String(e.stderr || e.message).trim().split("\n").slice(-1)[0] || "error" }; }
}
const clean = s => String(s || "").split("\n").map(l => l.replace(/\s+$/, "")).join("\n").replace(/\n+$/, "");
function passes(code, tests) {
  for (const t of tests) {
    const r = run(code, t.stdin || "", t.type === "expr" ? t.expr : null);
    if (r.err) return false;
    const got = t.type === "expr" ? r.val : clean(r.out);
    if (got !== clean(t.expect)) return false;
  }
  return true;
}
const html = (w, v, name) => { if (typeof v !== "string" || !v.trim()) bad(w, `${name} missing`); else if (/<script|onerror=|javascript:/i.test(v)) bad(w, `${name} has unsafe HTML`); };
const choicesOk = (w, s) => {
  if (!Array.isArray(s.choices) || s.choices.length < 2 || s.choices.length > 4) bad(w, "needs 2-4 choices");
  else if (!(Number.isInteger(s.answer) && s.answer >= 0 && s.answer < s.choices.length)) bad(w, "answer must be the index of a choice");
  else if (new Set(s.choices.map(String)).size !== s.choices.length) bad(w, "choices repeat");
};

function checkStep(w, s) {
  if (!s || typeof s.title !== "string" || !s.title.trim()) return bad(w, "step needs a title");
  switch (s.kind) {
    case "read": html(w, s.html, "html"); break;
    case "trace": {
      if (!s.code) return bad(w, "trace needs code");
      const r = run(s.code); if (r.err) bad(w, "trace code errors: " + r.err);
      if (s.code.split("\n").length > 14) bad(w, "trace code too long for the player (max 14 lines)");
      break;
    }
    case "predict": {
      choicesOk(w, s); html(w, s.explain, "explain");
      const r = run(s.code || "");
      if (r.err) bad(w, "predict code errors: " + r.err);
      else if (Array.isArray(s.choices) && clean(r.out) !== clean(s.choices[s.answer])) bad(w, `predict answer doesn't match the real output ${JSON.stringify(clean(r.out))}`);
      else if (Array.isArray(s.choices) && s.choices.some((c, j) => j !== s.answer && clean(c) === clean(r.out))) bad(w, "a wrong choice equals the real output");
      break;
    }
    case "fix": case "write": {
      if (!Array.isArray(s.tests) || !s.tests.length) return bad(w, "needs tests");
      html(w, s.hint, "hint"); html(w, s.explain, "explain");
      if (s.kind === "fix") { html(w, s.intro, "intro"); if (!(s.bugs >= 1)) bad(w, "fix needs bugs (count)"); if (passes(s.code || "", s.tests)) bad(w, "the buggy code already passes its tests"); }
      else { html(w, s.prompt, "prompt"); if (passes(s.starter || "", s.tests)) bad(w, "the starter alone passes the tests"); }
      if (!passes(s.solution || "", s.tests)) bad(w, "the solution fails its own tests");
      break;
    }
    case "quiz":
      if (!Array.isArray(s.qs) || s.qs.length < 2) return bad(w, "quiz needs 2+ questions");
      s.qs.forEach((q, n) => { html(`${w} q${n + 1}`, q.q, "q"); choicesOk(`${w} q${n + 1}`, q); html(`${w} q${n + 1}`, q.explain, "explain");
        if (q.code && /print/.test(q.code) && /What (does|will) this print/i.test(q.q)) { const r = run(q.code); if (r.err) bad(`${w} q${n + 1}`, "code errors: " + r.err); } });
      break;
    case "mcq": choicesOk(w, s); html(w, s.story, "story"); html(w, s.q, "q"); html(w, s.explain, "explain"); html(w, s.idea, "idea"); break;
    case "bits":
      if (!Array.isArray(s.bulbs) || !Array.isArray(s.targets)) return bad(w, "bits needs bulbs and targets");
      if (s.targets.some(t => t < 0 || t > s.bulbs.reduce((a, b) => a + b, 0))) bad(w, "a target can't be made with these bulbs");
      break;
    default: bad(w, "unknown step kind " + s.kind);
  }
}

for (const l of batch.lessons || []) {
  const w = `lesson ${l.id}`;
  const syl = syllabus.get(l.id);
  if (!syl && !unitIds.has(l.unit)) { bad(w, "id isn't in the syllabus (data/csa.js) and unit isn't a syllabus unit id"); continue; }
  if (syl && syl.built) bad(w, "this lesson is already built into the app");
  if (!l.title) bad(w, "title missing");
  if (!Array.isArray(l.steps) || l.steps.length < 3 || l.steps.length > 12) { bad(w, "needs 3-12 steps"); continue; }
  l.steps.forEach((s, i) => checkStep(`${w} step ${i + 1} (${s && s.kind})`, s));
  if (l.easy) (l.easy.steps || []).forEach((s, i) => checkStep(`${w} easy step ${i + 1} (${s && s.kind})`, s));
  if ((syl ? syl.branch : unitIds.get(l.unit)) === "code" && !l.steps.some(s => s.kind === "write")) bad(w, "Code Path lessons need a write step");
}
for (const t of batch.projects || []) {
  const w = `project ${t.id}`;
  if (!["older", "younger"].includes(t.age)) bad(w, "age must be older or younger");
  for (const k of ["title", "pitch", "icon"]) if (!t[k]) bad(w, k + " missing");
  if (!Array.isArray(t.who) || t.who.length !== 3) bad(w, "who needs 3 example answers");
  if (!Array.isArray(t.features) || t.features.length < 4) bad(w, "needs 4+ feature ideas");
  if (!Array.isArray(t.parts) || !t.parts.every(p => Array.isArray(p) && p.length === 2)) bad(w, "parts are [name, job] pairs");
  if (!Array.isArray(t.tests) || !t.tests.every(p => Array.isArray(p) && p.length === 2)) bad(w, "tests are [when, should] pairs");
  if (!Array.isArray(t.needs) || !t.needs.every(id => syllabus.has(id))) bad(w, "needs must be syllabus lesson ids");
}
console.log(problems.length ? problems.join("\n") + `\n${problems.length} problem(s)` : "ALL GOOD");
process.exit(problems.length ? 1 : 0);
