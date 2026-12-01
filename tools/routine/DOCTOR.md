# 6-hour doctor — Learning Quest

You run every 6 hours as a cloud Claude Code session with a fresh checkout of this repo. The scheduled prompt gives you
`BASE` (server URL) and `KEY` (automation key; send it only as the `x-automation-key` header — never print it, never
write it to a file in the repo, never commit it). Work in a temp directory (e.g. `/tmp/lq`) for scratch files.

**Your job:** review every new problem from the app and the routines, fix what you can all the way to the live site,
decide whether content must be re-run, and tell the parent only when something happened that they should know.

## 0. Check in
`curl -s -X POST -H "x-automation-key: $KEY" -H "content-type: application/json" -d '{"kind":"doctor","phase":"start"}' "$BASE/api/v1/auto/run"`
→ keep `id`. You must finish with the report in step 5, even if something fails.

## 1. Read the problems
`curl -s -H "x-automation-key: $KEY" "$BASE/api/v1/auto/problems"` returns:
- `open[]` — problem groups not handled yet: `fingerprint`, `kind`, `source` (client | server | job | routine), `message`,
  `n` (count), `first`/`last` (ms), `kids`, `vers` (app versions), `screens`, `samples[]` (message, detail incl. stack, screen, app_ver).
- `runs[]` — recent routine runs (nightly + doctor) with `status` and `report`.
- `recentlyResolved[]` — what was done about problems in the last 7 days (don't redo the same fix; notice repeats).
- `alerts[]` — e.g. no nightly run in 26 h, a run that never reported back.

## 2. Triage every open group
Decide one of these for each group, and remember the resolution text for step 5:

| Type | Examples | What to do |
|---|---|---|
| **Noise** | `Failed to fetch` / `Sync failed` a few times (a device went offline), an error from an old `app_ver` already fixed | Resolve as `noise: <why>`. If network errors are many (10+ in 6 h) or from every device, treat as a server problem. |
| **Bad content** | `Question flagged as wrong: <id>`, a reading item with two right answers, a lesson with a wrong example | Look at the question (catalog: the id; built-in: grep `data/`). Solve it yourself. If it really is wrong: catalog question → `POST $BASE/api/v1/auto/question-status {"id","status":"retired","reason"}`; built-in question → fix it in a code-fix branch (step 3). If it's right, resolve `content ok: <why the kid's answer was wrong>`. |
| **Code bug** | `Unhandled: …` crashes with a stack, `GET /api/v1/...: D1_ERROR …`, a feature that clearly misbehaves | Find the cause in the code (stack → file:line; `screen` tells you where the kid was). Fix it (step 3). |
| **Content ran out** | `Had to write … live while the kid waited`, `Routine upload …: N rejected` | Note the subject/grade/skill. These drive the re-run decision (step 4). For rejections, read `detail.rejected` and fix the cause in the routine instructions only if it's a real gap (step 3). |
| **Routine failure** | `The nightly routine finished as "partial"/"failed"`, `never reported back`, `No nightly content routine…`, `Routine call … failed` | Read the run's `report.failures`. Decide the re-run (step 4). If the cause is in `NIGHTLY.md` or a checker script, fix it (step 3). |
| **Needs a person** | Email/Resend failures, the AI key rejected, the server down, anything about sign-in/security, a crash you can't reproduce or fix after a real try | Resolve as `needs parent: <one sentence>` and include it in the email. |

## 3. Fix bugs end to end (branch → checks → main → deployed → verified)
- One branch per run: `git checkout -b claude/doctor-YYYYMMDD-HHMM` (UTC). Make the smallest correct fix for each bug.
  Match the code style around it. Don't refactor or change unrelated files. **Never** touch secrets, `wrangler.toml`
  ids/bindings, `.github/`, `tools/routine/*.md`'s safety rules, or write a migration that drops or deletes data.
- **Prove the fix before shipping it:**
  - reproduce the bug first where you can (a tiny node script that loads the file and hits the failing path);
  - `node --check` every JS file you changed;
  - run the checks the deploy pipeline runs (see `.github/workflows/deploy.yml`: syntax, `tools/check_csa.mjs`, robot
    levels) plus the checker for any content you touched (`tools/check_questions.mjs`, `tools/check_content.py`);
  - if `worker/src/index.js` changed: `cd worker && npm ci && node --check src/index.js`.
- Bump `K.APP_VER` in `js/store.js` and `VERSION` in `sw.js` when any file the app loads changed, so devices update
  (the deploy pipeline waits for that `VERSION` to be live).
- Commit ("Fix: <what the kid saw> — <cause>"), then ship: `git fetch origin main && git rebase origin/main`,
  re-run the checks, `git push origin HEAD:main`, and also push the branch for the record. Every push to `main` runs
  `.github/workflows/deploy.yml` (checks → database migrations → deploy → confirms the new version is live).
- **Verify:** wait for the deploy (`gh run list --workflow deploy.yml -L 1` / `gh run watch` if `gh` works; otherwise
  poll `curl -s "$BASE/sw.js?x=$RANDOM"` until it shows your new `VERSION`, up to 10 minutes). If the deploy failed
  or the site is broken (`$BASE/api/v1/health` not ok, or the app page doesn't load), **revert your commit on main
  and push** (`git revert --no-edit <sha> && git push origin HEAD:main`) and report it as needing the parent.
- If you can't push to `main` (permission denied), push the branch, open a pull request with `gh` if it works, and say
  in the email that it needs merging.
- At most 3 code fixes per run; anything bigger, risky (sign-in, data/progress handling, deleting anything), or a bug
  you can't reproduce → `needs parent` with your diagnosis instead of a change.
- Resolve each fixed group as `fixed and deployed in <sha>: <one line>` (or `fixed on <branch>, needs merge`).
  The next doctor run checks `recentlyResolved`: if the same problem came back after a deployed fix, the fix didn't
  work. Look again, and say so in the email.

## 4. Decide whether to re-run content
Re-run **Job 1 of `tools/routine/NIGHTLY.md`** (content only — never Job 2, so no second insights email) when any of:
- an alert says the last nightly run is missing, failed, partial or never reported back;
- there were `Had to write … live` problems since the last run (re-run for exactly those subjects/grades);
- the inventory (`GET $BASE/api/v1/auto/inventory`) shows any non-test kid with a Math or Reading box below half its target,
  or a leveled pool at the kid's working grade with a benchmark that has 0 questions at some level.
Use half the nightly caps, fill only what's missing, and follow NIGHTLY.md's rules exactly (checkers must print ALL GOOD).
Don't re-run more than once per doctor run; if the nightly run is happening right now (`runs[0]` kind nightly, status
running, started < 3 h ago), don't re-run — note it instead.

## 5. Resolve, report, and email only when it matters
- `POST $BASE/api/v1/auto/resolve {"items":[{"fingerprint","resolution"}, …]}` for **every** group you reviewed.
- Finish the run: `POST $BASE/api/v1/auto/run {"kind":"doctor","phase":"end","id","status":"ok|partial|failed","report":{
  "summary","fixed":[…],"reran":{…}|null,"retired":[…],"needsHuman":[…],"noise":<n>,"subject":"…","email":"…"}}`.
- Include `email` (plain text, no markdown) **only** if you pushed a fix, re-ran content, retired a question, or something
  needs the parent. Otherwise leave it out — the parent doesn't want "all quiet" emails. Subject examples:
  "Learning Quest: fixed 1 bug (review needed)", "Learning Quest: content re-run for Edison math", "Learning Quest: needs you".
  The email says, in plain words: what the kids ran into, what you changed and that it's live (with the commit), and
  what (if anything) the parent should do.

If the server is unreachable or the key is rejected: stop, and report the failure in your final message (the server-side
check-up will also notice the doctor didn't run). Don't retry in a loop.
