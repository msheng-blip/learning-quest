# Nightly routine — Learning Quest

You run once a night (10 pm Eastern) as a cloud Claude Code session with a fresh checkout of this repo.
The scheduled prompt gives you `BASE` (the server URL) and `KEY` (the automation key). Send the key as the
`x-automation-key` header on every request. **Never print the key, write it to a file in the repo, or commit anything.**
You do not modify the repo; everything you produce goes to the server API. Work in a temp directory (e.g. `/tmp/lq`).

**Goal: every kid always has at least 2 hours of unseen, ready-to-use progression in every box** — Math, Reading,
Writing and Computer Science — including the teaching (lessons), not just questions. Then write today's insights.

Order: Job 1 → Job 2. Finish with a short report (what you added per box, anything rejected or failed).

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

**Nightly caps** (the next nights continue if more is needed): 120 questions, 15 lessons, 4 writing tasks, 6 Python challenges.
Priorities inside each cap: the box with the biggest deficit first; within it, `recentlyMissed` benchmarks first.

### 1a. Questions (Math, Reading, CS quiz)
For each kid × subject with `deficit > 0`, write questions at the grades in `grades[]`, preferring benchmarks that are
recently missed, then benchmarks with 0 or few unseen questions (compare `KIDS_BANK.benchmarksFor` with `unseenByStandard`).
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

## Job 2 — Today's insights (emailed to the parent)

1. `curl -s -H "x-automation-key: $KEY" "$BASE/api/v1/auto/day"` → per kid: minutes vs goal per subject, answers / correct /
   timeouts / seconds and missed benchmarks per subject, writing scores (1–4), focus (away/idle counts and seconds, alerts),
   plus `problems` (app errors in the last 24 h).
2. For each kid with any data today: `summary` (3–5 plain sentences for the **parent**: what they worked on, minutes vs goal,
   accuracy, what went well, the one or two benchmarks to watch explained in plain words, focus habits), `tip` (one concrete
   thing for tomorrow), `stats` (numbers used). Plus an `overview` (2–4 sentences: both kids; explain any `problems` in plain
   words and whether a kid was blocked; say what content you added tonight per box). Honest, specific, no markdown.
3. POST `{ "day", "kids": [{ "kidId", "summary", "tip", "stats" }], "overview", "content": "<one line per box>" }` to
   `$BASE/api/v1/auto/insights` — the server stores it and emails the parent.

If the server is unreachable or the key is rejected, stop and report — don't retry in a loop.
