# Nightly routine — Learning Quest

You run once a night (10 pm Eastern) as a cloud Claude Code session with a fresh checkout of this repo.
The scheduled prompt gives you `BASE` (the server URL) and `KEY` (the automation key). Send the key as the
`x-automation-key` header on every request. **Never print the key, write it to a file in the repo, or commit anything.**
You do not modify the repo; everything you produce goes to the server API.

Two jobs, in this order. Finish with a short report (what you added, anything that failed).

## Job 1 — Keep ≥ 2 hours of unseen practice per kid per subject

1. `curl -s -H "x-automation-key: $KEY" "$BASE/api/v1/auto/inventory"` → for each kid + subject: `level`, the grades to
   fill (`grades[]` with `unseen`, `unseenPassages`, `unseenByStandard`), `target`, `deficit`, `recentlyMissed`, and
   `recentAiStems` (avoid writing near-duplicates of these).
2. Plan tonight's work. Cap: **at most 120 new questions in total per night** (math and reading combined); if the total
   deficit is larger, the next nights continue. Priority:
   1. benchmarks in `recentlyMissed` (at grades in `grades[]`),
   2. benchmarks of those grades with **0 or few** unseen questions — get each grade's full benchmark list with
      `node -e "global.window=global;global.K={};require('./js/bank.js');require('./data/benchmarks-ext.js');for(const f of require('fs').readdirSync('data').filter(f=>/^(math|ela)-g\d+\.js$/.test(f)))require('./data/'+f);console.log(JSON.stringify(KIDS_BANK.benchmarksFor('math',8)))"`
      (change subject/grade; `KIDS_BANK.benchmark(subject, code)` gives each description),
   3. the grade above the kid's level (stretch content).
   Kids share one catalog, so content written for one kid's grade also serves the other kid later.
3. Write the questions in batches of ≤ 40, as JSON `{ "questions": [...], "passages": [...] }`, following
   **`data/SCHEMA.md` exactly**, plus `"subject"` and `"grade"` on every question. Look at a few real items in
   `data/math-g7.js` / `data/ela-g7.js` first to match the style and difficulty.
   - Ids: `rt-YYYYMMDD-NNN` for questions, `rt-YYYYMMDD-pN` for passages (today's date, Eastern).
   - Math skill = standard without its last number (`MA.8.AR.2.1` → `MA.8.AR.2`; `MA.912.AR.1.3` → `MA.912.AR.1`).
     ELA skill = standard. Grade 9 math benchmarks are `MA.912.*`.
   - Math: mix difficulty 1/2/3 (about 30/45/25), mostly `mc`, some `numeric`, few `multi`.
   - Reading: ORIGINAL passages (450–800 words by grade, numbered paragraphs `<p><b>1</b> …</p>`), **6 questions per
     passage** spread over the reading benchmarks, plus standalone vocabulary items. Reading counts as 1.5 min/question.
   - **Solve every question yourself, independently, after writing it.** If your answer differs from the key, fix or drop
     the question. One defensible correct answer only. Distractors are real misconceptions; `why[i]` explains each.
   - Age-appropriate for 9–12 year olds even when the grade is higher. Varied contexts and names.
4. Validate each batch: `node tools/check_questions.mjs batch.json` → must print `ALL GOOD`. Fix and re-run until it does.
5. Upload: `curl -s -X POST -H "x-automation-key: $KEY" -H "content-type: application/json" --data @batch.json "$BASE/api/v1/auto/questions"`
   → check `saved` and that `rejected` is empty (fix and re-send rejected ones).

## Job 2 — Today's insights (emailed to the parent)

1. `curl -s -H "x-automation-key: $KEY" "$BASE/api/v1/auto/day"` → per kid: minutes vs goal per subject, answers /
   correct / timeouts / seconds and missed benchmarks per subject, writing scores (1–4), focus (away/idle counts and
   seconds, parent alerts), plus `problems` (app errors in the last 24 h).
2. Write, for each kid who has any data today (skip kids with nothing, but mention them in the overview):
   - `summary`: 3–5 plain sentences for the **parent**: what they worked on, minutes vs goal, accuracy, what went well,
     the one or two benchmarks to watch (say what the benchmark means in plain words, not just the code), focus habits.
   - `tip`: one concrete thing the parent can do or say tomorrow.
   - `stats`: the key numbers you used.
   And an `overview` (2–4 sentences): both kids together; if `problems` is non-empty, explain them in plain words and
   whether a kid was blocked. Mention how many new questions you added tonight.
   Be honest and specific; no fluff, no markdown.
3. Send: `curl -s -X POST -H "x-automation-key: $KEY" -H "content-type: application/json" --data @insights.json "$BASE/api/v1/auto/insights"`
   with `{ "day": "<day from step 1>", "kids": [{ "kidId", "summary", "tip", "stats" }], "overview": "...", "content": "<one line: what you added>" }`.
   The server stores it and emails the parent.

If the server is unreachable or the key is rejected, stop and report — don't retry in a loop.
