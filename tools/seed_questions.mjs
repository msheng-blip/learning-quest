// Loads every built-in bank question and passage into the server's question catalog (D1).
// Safe to re-run: rows are upserted by id. Run from the repo root:
//   node tools/seed_questions.mjs            -> writes tools/.seed.sql and prints counts
//   node tools/seed_questions.mjs --apply    -> also runs it on the remote database
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {}, console };
ctx.window = ctx; ctx.K = {};
vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
run("js/bank.js");
for (const f of fs.readdirSync(path.join(root, "data")).filter(f => /^(math|ela|cs|comp)-g\d+\.js$/.test(f)).sort()) run("data/" + f);

const B = ctx.KIDS_BANK, now = Date.now();
const q = v => v == null ? "NULL" : typeof v === "number" ? String(v) : "'" + String(v).replace(/'/g, "''") + "'";
const sql = [];
let nq = 0, np = 0;
for (const subject of ["math", "ela", "cs", "comp"]) {
  for (const grade of B.grades(subject)) {
    for (const p of B.passagesFor(subject, grade)) {
      sql.push(`INSERT INTO passages (id, family_id, subject, grade, source, body, created_at) VALUES (${q(p.id)}, NULL, ${q(subject)}, ${grade}, 'bank', ${q(JSON.stringify(p))}, ${now})
        ON CONFLICT(id) DO UPDATE SET body = excluded.body;`);
      np++;
    }
    for (const it of B.itemsForGrade(subject, grade)) {
      const body = JSON.stringify(Object.assign({ subject, grade }, it));
      sql.push(`INSERT INTO questions (id, family_id, subject, grade, skill, standard, difficulty, type, passage_id, source, content_hash, body, created_at, updated_at)
        VALUES (${q(it.id)}, NULL, ${q(subject)}, ${grade}, ${q(it.skill)}, ${q(it.standard)}, ${q(it.difficulty)}, ${q(it.type)}, ${q(it.passage || null)}, 'bank', ${q("bank:" + it.id)}, ${q(body)}, ${now}, ${now})
        ON CONFLICT(id) DO UPDATE SET body = excluded.body, skill = excluded.skill, standard = excluded.standard, difficulty = excluded.difficulty, updated_at = excluded.updated_at;`);
      nq++;
    }
  }
}
const out = path.join(root, "tools", ".seed.sql");
fs.writeFileSync(out, sql.join("\n"));
console.log(`${nq} questions, ${np} passages -> ${out}`);
if (process.argv.includes("--apply")) {
  const npx = process.platform === "win32" ? "npx.cmd" : "npx";
  const res = execFileSync(npx, ["wrangler", "d1", "execute", "learning-quest", "--remote", "--yes", "--file", path.relative(path.join(root, "worker"), out)], { cwd: path.join(root, "worker"), shell: process.platform === "win32" });
  console.log(res.toString().split("\n").filter(l => /Executed|queries|error/i.test(l)).join("\n"));
  fs.unlinkSync(out);
}
