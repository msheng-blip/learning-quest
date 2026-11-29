# Learning Quest — adaptive FAST practice for Evie & Edison

A no-install web app: each kid logs in (name + PIN), picks **Math** or **Reading (ELA)**, and goes on a "mission":

1. **Check-up** — ~24 adaptive on-grade questions (difficulty rises after right answers and drops after misses; no hints, like the real FAST).
2. **Review** — every missed question: their answer, *why it's wrong* (each wrong choice has a misconception explanation), and a worked solution.
3. **Learn** — a short lesson per missed skill (big idea, step-by-step worked example, tips).
4. **Practice** — 3 new questions on that skill with instant feedback and hints. 2 of 3 right = skill passed.
5. **Level up** — a 10-question round at the next grade, then the grade after (each with its own review → learn → practice). After those two, it keeps climbing while they score ≥ 80%.

Kids can **Pause** anytime; progress is saved and resumes where they left off.

## Daily learning cycle (default)
Each subject card shows **today's minutes vs. the daily goal** and the **next module**. Pressing it runs the cycle:
**🧭 Explorer test** (analytics, split into parts of at most 40 active minutes) → **🔍 results + mistake review** (analysis) → **📖 learning path** (teaching) → **🎯 training** on everything else the test found → **🔁 memory reviews** (days 1, 3, 7, 21) → new Explorer test (when training is done, or every 14 days). Reading also gets one **✍️ writing task** a day: a short original text, then 4–6 sentence answers scored 1–4 for ideas/evidence, organization, character insight, grammar and word choice (by Claude when AI is on, otherwise a checklist), with one revision.

- **Question timer:** after a reasonable time (math 2 min, reading 1.5 min, +4 min for a new passage, writing 10 min) the kid is asked "15 more seconds / Cancel"; Cancel is automatic after 10 s and the question counts as not answered (⏰ in the log).
- **Goals calendar** (parent and kid screens): minutes per subject per day vs. goal (default 30 min weekdays, 60 min weekends; set per kid, per subject, per weekday in Settings).
- **Activity log + AI analysis:** every login, screen, timeout, test part and writing answer is logged and synced. Parent view → 🤖 *Analyze with AI* sends the full record to Claude; ⬇ *Download full record* saves it as JSON.
- **Cloud check:** a kid computer that isn't connected to cloud sync shows a "connect this computer" screen at login (continuing offline needs the parent PIN). Parent → Settings → Cloud sync → **Copy setup link** sets up another computer in one click.
- **🧪 July** test user (PIN 9999) for trying things without touching the kids' progress.

## Defaults (change in Parent view → Settings)

| | PIN | Check-up grade | Climbs up to |
|---|---|---|---|
| Evie 🦊 | 1111 | Math 5, Reading 5 | Grade 8 |
| Edison 🚀 | 2222 | Math 3, Reading 3 | Math 8, Reading 7 |
| Parent 👪 | 0000 | | |

**Change the PINs on first use.** Edison's math is at a grade 6+ level, so the climb rounds will take him well past grade 3 fast. You can also set his math check-up grade higher in Settings.

### FAST report focus areas
Each kid has a **focus list**: the benchmarks they missed on the Fall 2026 FAST PM1 reports. The check-up and practice pull those benchmarks more often. The parent view has a **"FAST report focus areas"** table tracking how each one is going. You can edit the lists in Settings, e.g. after PM2.

## Parent view
- Accuracy by grade level, the highest grade passed at ≥ 70%, and stars.
- **Skills table**: every skill tried, with % right and a status (Strong / Learned (was missed) / Still learning / **Needs improvement**). It can be filtered.
- **Session log**: every question answered, in the test or in practice. Each row shows the question (tap to expand), their answer, the correct answer, and ✅/❌.
- Print button for a paper report. Backup export/import.

## Question bank
`data/math-g3..g7.js` and `data/ela-g3..g7.js` hold original, FAST-style questions written to Florida B.E.S.T. benchmarks. Every question has a difficulty level, a per-choice misconception explanation and a worked solution. Every skill has a lesson. The format is in `data/SCHEMA.md`.

```
python tools/validate_bank.py      # checks every bank file (answers in range, ids, counts, lessons…)
sh tools/run_test.sh               # headless-Chrome self-test: simulated sessions for both kids + UI click-through
```

## Optional: AI practice (Claude)
In Settings, turn on AI practice and paste an Anthropic API key (console.anthropic.com). The app then:
- writes fresh practice questions when a skill's built-in questions run out,
- builds rounds for grades beyond the bank (e.g. grade 8),
- adds an **"Explain my mistake another way"** button in lessons.

The key is saved with the settings in the private data repo, so every connected device uses it (set a monthly spend limit for it in the Anthropic console). Requests go straight from the browser to Anthropic. Two models: the **main model** (`claude-sonnet-5-5`) writes questions, grades writing, builds lessons and reports; the **quick model** (`claude-haiku-5-5`) runs the tutor chat and "explain another way". A practice set costs a few cents.

## Putting it on the other computer / iPad

Progress is saved **in the browser on that device**. Each device has its own progress, so pick one device per kid, or use Export/Import backup to move it.

**Option A — host it (best for iPad):** drag the whole `Kids` folder onto <https://app.netlify.com/drop> (free), or use GitHub Pages. Open the URL in Safari on the iPad, tap **Share → Add to Home Screen**, and launch it from that icon from then on. That makes it full-screen and keeps its storage from being cleared. Note: the files are public to anyone with the URL. They contain the kids' first names and their focus benchmark codes, but no grades, scores, DOB or IDs. Progress never leaves the iPad.

**Option B — run it from the other computer on home Wi-Fi:**
```
cd Kids
python -m http.server 8080
```
Then on the iPad open `http://<that-computer's-IP>:8080`. The computer has to be on whenever the kids use it.

**Option C — that computer only:** double-click `index.html` (Chrome/Edge).

**Back up now and then** (Parent → Settings → Export backup), especially before clearing Safari data.
