# Nightly routine — Learning Quest

You run once a night (10 pm Eastern) as a cloud Claude Code session with a fresh checkout of this repo.
The scheduled prompt gives you `BASE` (the server URL) and `KEY` (the automation key). Send the key as the
`x-automation-key` header on every request. **Never print the key, write it to a file in the repo, or commit anything.**
You do not modify the repo; everything you produce goes to the server API. Work in a temp directory (e.g. `/tmp/lq`).

**Goal: every kid always has at least 2 hours of unseen, ready-to-use progression in every box** — Math, Reading,
Writing and Computer Science — including the teaching (lessons), not just questions. Then write today's insights.

Order: check in → Job 1 → Job 2 → report. Finish with a short report (what you added per box, anything rejected or failed).

## Required work every run (don't stop early)
A full run takes **1–3 hours**. Before Job 2 you must have uploaded, unless the list runs out first:
1. **At least 200 leveled Math/Reading questions from `inventory.workList`**, in its order (lowest grade first, advanced
   level first). `workTotal` is everything still missing; each item says `subject`, `grade`, `standard`, `level`, `need`.
   Work in batches of about 30–40: write → solve each independently → `check_questions.mjs` → upload → next batch.
   `deficit: 0` for a kid does **not** mean there's nothing to do. The leveled pools are the main job.
2. **6 CS Academy lessons** (Job 1e) plus up to 2 project ideas, if any syllabus lessons are still unwritten.
3. Then the smaller boxes (CS quiz, Math Competitions, writing, Python) where `deficit > 0`.
If a batch fails a checker, fix it and continue; don't drop the rest of the run. Report honestly in the end report how
much of each quota you finished and why if not.

## Check in first, report last (so a crashed run is noticed)
- **First thing:** `curl -s -X POST -H "x-automation-key: $KEY" -H "content-type: application/json" -d '{"kind":"nightly","phase":"start"}' "$BASE/api/v1/auto/run"`
  → keep the returned `id`.
- **Last thing (always, even after failures):** POST `{"kind":"nightly","phase":"end","id":"<id>","status":"ok|partial|failed",
  "report":{"summary":"<2-3 sentences>","added":{"<kid>/<subject>/g<grade>":<n>,"csa":<n>,…},"rejected":<n>,"failures":["<what failed and why>"]}}`
  to the same URL. `partial` = some boxes couldn't be filled; `failed` = Job 1 or Job 2 didn't complete.
- Every rejected upload and every failed call is logged by the server automatically; the 6-hour doctor routine
  (`tools/routine/DOCTOR.md`) reviews them, fixes what it can and re-runs content when needed.

## Job 1 — Top up every box to ≥ 2 hours

`curl -s -H "x-automation-key: $KEY" "$BASE/api/v1/auto/inventory"` returns:
- `kids[]` — per kid × subject (`math`, `ela`, `cs`): `level`, `grades[]` (with `unseen`, `unseenPassages`, `unseenByStandard`),
  `target`, `deficit`, `recentlyMissed`. Targets: math 120 unseen questions (~1 min each), reading 80 (~1.5 min each incl.
  reading), CS 60 quiz questions (the other CS hour is Python + robot puzzles), Math Competitions (`comp`) 30 problems
  (~4 min each; levels 3–7 = CML Gr 3 / Kangaroo 1–2 … MOEMS E hard / Kangaroo 5–6, 7 = MOEMS Division M — see `docs/comp-brief.md`).
- `kidsExtra[]` — per kid: `writing` (`level`, `target` 6 unused tasks, `usedTextIds`, `catalogTexts`) and `python`
  (`target` 6 unsolved challenges ahead, `solvedIds`, `catalogChallenges`).
- `catalogLessons` — lessons already written overnight; `recentAiStems` — avoid near-duplicates of these.

Load the app's own content to compute what exists (built-in banks count too):
```
node -e "global.window=global;global.K={};require('./js/bank.js');require('./data/benchmarks-ext.js');const fs=require('fs');for(const f of fs.readdirSync('data').filter(f=>/^(math|ela|cs)-g\d+\.js$/.test(f)))require('./data/'+f);require('./data/writing.js');require('./data/cs-python.js');/* now use KIDS_BANK, KIDS_WRITING, KIDS_PY */ console.log(JSON.stringify(KIDS_BANK.benchmarksFor('math',8)))"
```
`KIDS_BANK.benchmarksFor(subject, grade)`, `KIDS_BANK.benchmark(subject, code)` (description), `KIDS_BANK.lesson(subject, skill)`
(built-in lesson or undefined), `KIDS_WRITING` (built-in writing tasks), `KIDS_PY` (built-in Python challenges).

**Nightly caps** (the next nights continue if more is needed): 300 questions (most of them leveled Math/Reading pools), 15 lessons, 4 writing tasks, 6 Python challenges,
6 CS Academy lessons + 2 project ideas (Job 1e).

**Never let any box run dry, for any kid (July/`tester` included).** When a kid runs out of ready questions the app writes
them live with AI while the kid waits, which takes many seconds per question. Ready content is what keeps the app fast.
Priorities inside each cap: the box with the biggest deficit first; within it, `recentlyMissed` benchmarks first.

### 1a. Questions (Math, Reading, CS quiz)
**Math and Reading first: leveled pools per benchmark.** The app teaches benchmark by benchmark: a 5–10 question pre-test
across three levels, then lessons, practice and reviews at 1, 3, 7, 21 and 60 days. That needs about **8 questions per level
per benchmark** (`difficulty` 1 basic / 2 intermediate / 3 advanced — definitions in `data/SCHEMA.md`, "Levels").
`inventory.pools[]` gives, per subject × grade, `byStandard: { "<benchmark>": [basic, intermediate, advanced] }`
(benchmarks with no questions at all are missing from it — compare with `KIDS_BANK.benchmarksFor(subject, grade)`).
Fill the biggest gaps first, **lowest grade first** (that's where each kid's mastery work happens), advanced level
before the others when it is the emptiest. Advanced items must be genuinely richer (multi-step, edge cases, error
analysis, estimation, working backwards, real situations) — not just bigger numbers.
Kids marked `test: true` (July, the parent's test profile) come last, but do top them up too.

Then CS quiz and Math Competitions: for each kid × subject with `deficit > 0`, write questions at the grades in `grades[]`,
preferring benchmarks that are recently missed, then benchmarks with 0 or few unseen questions (`unseenByStandard`).
- Batches of ≤ 40 as `{ "questions": [...], "passages": [...] }` following **`data/SCHEMA.md` exactly**, plus `"subject"` and
  `"grade"` on every question. Look at real items first (`data/math-g7.js`, `data/ela-g7.js`, `data/cs-g5.js`).
- Ids `rt-YYYYMMDD-NNN`, passages `rt-YYYYMMDD-pN` (today's date, Eastern).
- Math skill = standard minus its last number (`MA.8.AR.2.1` → `MA.8.AR.2`; grade 9 is `MA.912.*`). CS skill = standard minus
  last number (`CS.5.AP.2` → `CS.5.AP`), and so is Math Competitions (`COMP.4.NT.2` → `COMP.4.NT`). Reading skill = standard.
  Competition problems must be ORIGINAL (never copy CML/MOEMS/Kangaroo problems) and verified by brute force in Python.
- Reading: ORIGINAL passages (450–800 words by grade, numbered paragraphs `<p><b>1</b> …</p>`), 6 questions per passage, plus
  standalone vocabulary items. CS: "think like a coder" — trace code in `<pre>`, find the bug, binary, networks, safety.
- **Solve every question yourself, independently, after writing it**; fix or drop any whose key you can't confirm. For any
  question about what Python code prints, run it with `python`.
- Validate: `node tools/check_questions.mjs batch.json` → must print `ALL GOOD`.
- Upload: `curl -s -X POST -H "x-automation-key: $KEY" -H "content-type: application/json" --data @batch.json "$BASE/api/v1/auto/questions"`
  (check `saved`; fix and re-send anything in `rejected`).

### 1b. Lessons (the teaching for every skill)
Every skill at each kid's `grades[]` needs a lesson (lessons drive warm-up → lesson → worked examples → guided → practice).
Missing = skill has no built-in lesson (`KIDS_BANK.lesson`) and isn't in `catalogLessons`. For grades with no built-in bank
(Math 8–9, Reading 8–9), skills are the benchmark codes minus their last number (math/CS) or the benchmark code (reading).
- Format `{ "lessons": [{ "subject", "skill", "title", "bigIdea", "html", "example": {"problem","steps":[...],"answer"}, "tips": [...] }] }`
  — same as the Lesson in `data/SCHEMA.md` (120–300 words, warm, kid-friendly, explains common mistakes).
- Validate: `python tools/check_content.py lessons lessons.json` → `ALL GOOD`.
- Upload to `$BASE/api/v1/auto/lessons`.

### 1c. Writing tasks
For each kid, unused tasks near `writing.level` (±1) = built-in `KIDS_WRITING` + `catalogTexts`, minus `usedTextIds`.
If fewer than `writing.target` (6), write new ones in the `data/writing.js` format (`id` `rt-w-YYYYMMDD-N`, `grade`, `genre`,
`title`, `html`, exactly 2 `prompts` of different types with `id`, `type`, `skill`, `text`, `tips`, `lookFor`, `keywords`,
`sample` written like a strong student of that grade: 3–5 sentences at grade 3, 4–6 at grades 4–5, 5–7 at grade 6+).
ORIGINAL texts; literary texts get a "character" prompt. Grade 3 prompts ask one clear thing (e.g. "How does Maya feel at the
end? Use one detail from the story.").
- Validate: `python tools/check_content.py writing writing.json` → `ALL GOOD`. Upload `{ "texts": [...] }` to `$BASE/api/v1/auto/writing`.

### 1d. Python challenges
For each kid, unsolved = `KIDS_PY` + `catalogChallenges` minus `solvedIds`. If fewer than `python.target` (6) remain at or
above the level of the last solved challenge, write new ones continuing the progression (levels 1–6 exist; go to 7–8 for
dictionaries, while-loop games, simple classes only after 6 is covered). Format exactly like `data/cs-python.js` (`id`
`rt-py-YYYYMMDD-N`, `level`, `concept`, `title`, `prompt`, `starter`, `tests`, `hint`, `solution`, `explain`). Programs that
read input use `input()` with no prompt and 2+ tests with different stdin; functions get edge-case tests.
- Validate: `python tools/check_content.py python python.json` → `ALL GOOD` (it runs every solution against its tests and makes
  sure the starter alone fails). Upload `{ "challenges": [...] }` to `$BASE/api/v1/auto/python`.

Robot puzzles need nothing: levels generate themselves.

### 1e. CS Academy (syllabus lessons and project ideas)
The CS Academy (`js/csa.js`) is a multi-year Computer Science course. **The syllabus is `data/csa.js`**: branches → units →
lessons. Lessons with `steps` are built in; lessons without steps are the syllabus still to write. Your job is to write them,
a few each night, so the course fills in ahead of the kids. `inventory.csaCatalog.lessons` lists what is already written;
`kidsExtra[].csa` shows each kid's `grade`, `done` and `open` lesson ids and their projects (`tpl` = template id).

**What to write next (max 6 lessons a night):**
1. Lessons an open project `needs` (see the project templates in `data/csa.js` and in the catalog) that aren't written yet.
2. Then the next unwritten lessons after each kid's furthest `done` lesson in 🐍 Code Path, going unit by unit (u1 → u9).
3. Then rotate 🧩 Puzzle Lab, 🔢 Under the Hood, 🏆 Contest Prep and 🧠 AI Lab, in syllabus order.
   - Contest Prep: Bebras-style sets are 5–6 `mcq` puzzles (timed feel, mixed topics); ACSL lessons teach the topic then
     drill it like the real short-answer contest; Contest Coder lessons are Python (`read`, `trace`, `write` with hidden-style
     tests that include edge cases). Evie (grade 5) is the main audience.
   - AI Lab: `read` + `mcq`/`quiz` steps; "find the planted bug" uses `fix` steps with AI-written-looking code. Kid-safe,
     practical, honest about what AI gets wrong.
When every syllabus lesson exists, extend the course: new lessons with a new id (`py-5-5`, `uh-3-3`, …) and `"unit": "<unit id>"`
to add to an existing unit, deepening toward the contest goals in `docs/comp-brief.md` (Bebras-style puzzles, ACSL Elementary
topics: binary/hex, Boolean logic, graphs, prefix/postfix; later USACO-Bronze-style Python problems).

**Lesson format** (copy the structure of the built-in lessons `py-5-1`, `uh-1-1`, `pz-1` in `data/csa.js`; step kinds and
fields are documented at the top of that file):
`{ "id": "<syllabus id>", "branch": "code|puzzles|hood", "title": "...", "steps": [...], "easy": { "steps": [...] } }`
- **Code Path** (5–8 steps): `read` the mission (tie it to a kid project when you can) → `read` the idea with a small example →
  `trace` (≤ 14 lines, `notes` per line explaining what happens) → `predict` → `fix` (1–2 bugs, tests) → `write` (tests) →
  `quiz` (3 questions). One new idea per lesson; only use Python the kid has met in earlier units.
- **Puzzle Lab** (3–4 `mcq` steps): ORIGINAL story puzzles (never copy Bebras tasks), each with `explain` (the solution, step by
  step) and `idea` (the real CS concept inside and where it's used in real life). SVG visuals inline are welcome (use the CSS
  classes `pz-graph`, `edge`, `node`, `w`, `wbg`, `nl` like `pz-1`).
- **Under the Hood** (4–6 steps): `read` hook → `read` idea → an interactive step (`bits`, `mcq` or `predict`) → `quiz`.
- **`easy`**: the same lesson for a grade-3 reader (Edison): shorter sentences, smaller numbers, fewer steps (3–5). Required for
  units 1–5 of Code Path, all of Puzzle Lab and Bits & numbers; optional elsewhere.
- Tone: warm, short paragraphs, kid examples (games, pets, space, sports). Explain common mistakes. No markdown, HTML only.
- **Answers must be right.** Solve every puzzle and quiz yourself after writing it. Code is run by the checker.

**Project ideas (max 2 a night)**, until there are about 8 per age group: `{ "id", "age": "older"|"younger", "icon", "title",
"pitch", "who": [who, wants to, because], "features": [6–8 ideas, small to dream-sized], "parts": [[function_name, its one job]],
"tests": [[when, it should]], "needs": [syllabus lesson ids] }`. Fun, buildable in Python with text input/output.

- Validate: `node tools/check_csa.mjs csa.json` → must print `ALL GOOD` (it runs every trace, predict, fix and write with
  python: predictions must equal the real output, bugs must fail, solutions must pass, starters must not).
- Upload `{ "lessons": [...], "projects": [...] }` to `$BASE/api/v1/auto/csa` (check `saved`; fix and re-send `rejected`).

## Job 2 — Today's insights (emailed to the parent)

1. `curl -s -H "x-automation-key: $KEY" "$BASE/api/v1/auto/day"` → per kid: minutes vs goal per subject, answers / correct /
   timeouts / seconds and missed benchmarks per subject, writing scores (1–4), focus (away/idle counts and seconds, alerts),
   plus `problems` (app errors in the last 24 h).
2. For each kid with any data today: `summary` (3–5 plain sentences for the **parent**: what they worked on, minutes vs goal,
   accuracy, what went well, the one or two benchmarks to watch explained in plain words, focus habits), `tip` (one concrete
   thing for tomorrow), `stats` (numbers used). Plus an `overview` (2–4 sentences: both kids; explain any `problems` in plain
   words and whether a kid was blocked; say what content you added tonight per box, including CS Academy lessons by title). Honest, specific, no markdown.
3. POST `{ "day", "kids": [{ "kidId", "summary", "tip", "stats" }], "overview", "content": "<one line per box>" }` to
   `$BASE/api/v1/auto/insights` — the server stores it and emails the parent.

If the server is unreachable or the key is rejected, stop and report — don't retry in a loop.
