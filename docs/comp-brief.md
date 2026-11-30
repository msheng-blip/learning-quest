# Brief: original math-competition problems for Learning Quest

Write ORIGINAL problems in the style of US elementary math contests — **Continental Math League (CML)** grades 3–5,
**MOEMS Division E** (grades 4–6) and **Math Kangaroo** (levels 1–2, 3–4, 5–6). Never copy or lightly reword real
contest problems (they're copyrighted); invent new situations, numbers and figures. Students are 8–11.

## Output file
`data/comp-g{L}.js` containing exactly one call `KIDS_BANK.register({ ...STRICT JSON... });` following
`data/SCHEMA.md`, with `"subject": "comp"` and `"grade": L` (L = level band: 3, 4, 5 or 6), plus a `"benchmarks"` object
`{ code: short description }`. `"passages": []`.

Levels: **3** = CML Grade 3 / Kangaroo Levels 1–2 · **4** = CML Grade 4 / Kangaroo 3–4 · **5** = CML Grade 5 / easier MOEMS E
(MOEMS items that 45–75% of students solve) · **6** = harder MOEMS E / Kangaroo 5–6 (MOEMS items that 15–45% solve).

## Skills (7 per level) — id `COMP.{L}.{CODE}`, with 2–4 benchmarks each `COMP.{L}.{CODE}.{n}`
| CODE | strand / name | examples of benchmarks |
|---|---|---|
| AR | Clever arithmetic | distributive shortcuts (47×8+8×27+26×8), order of operations, defined operations (a △ b = a×b−b), estimation |
| NT | Number puzzles | digits & place value, cryptarithms (ABC + … ), divisibility & multiples, primes/factors, remainders & cycles |
| WP | Word problems | heads-and-legs / two kinds, ages, rates & work, money & deals ("1 free for every 5"), working backwards, guess & check |
| LG | Logic | true/false statements ("only one is true"), ordering clues, grids, truth-tellers |
| CT | Counting | systematic lists, arrangements, handshakes, painted cubes, page/digit counting, simple probability (L5–6) |
| GE | Geometry & spatial | composite area & perimeter, segments & midpoints, angles, cube nets & folding, symmetry, visual puzzles (Kangaroo) |
| PA | Patterns & sequences | repeating cycles (bead patterns, day of week), growing patterns, number sequences, Fibonacci-like rules |
Skill "strand" field = the strand name above. Skill "name" ≤ 40 chars.

## Items — 70 per level, at least 8 per skill, ids `cp{L}-001` …
- Mostly `"type": "numeric"` (CML/MOEMS are short-answer); about 20% `"mc"` in Kangaroo style (4 choices, often visual).
- Difficulty 1/2/3 ≈ 30/45/25 within each skill; difficulty 3 at L6 should be genuinely hard (MOEMS ~15–25% level).
- `stem` HTML; small inline `<svg>` (viewBox, black strokes, labeled) for figures when needed. Fractions `{{3/4}}`.
- `explain`: a full solution that NAMES the strategy ("Strategy: make a table" / "Strategy: work backwards" …) and shows every
  step. `hint`: a strategy nudge, not the answer. `why` for mc: the specific mistake each wrong choice reflects.
- Numeric answers must be a single number (no units, no lists). If a problem's answer would be several numbers, ask for
  their sum/product or one specific value.
- One unambiguous answer. Problems must be self-contained and fair for the age (no algebra notation below L6 unless defined).

## Lessons — exactly one per skill (120–300 words)
Teach the STRATEGY with a worked example (steps) and tips, kid-friendly, like a good math-circle coach.

## Verify everything
For EVERY item compute the answer independently in Python (brute force is ideal for counting, digit puzzles, logic,
cycles: enumerate all cases) and confirm it equals the key; for mc confirm exactly one choice is correct. Then check the
file: strict JSON inside the register call, ids unique, every item's skill exists, one lesson per skill, mc answers 0–3
with why[answer] = null, numeric answers parse as numbers. Write a short verification log to
`C:\Users\mshen\AppData\Local\Temp\claude\004648705597ee29\cd0e25fc-13cc-46af-9ef9-161585aa1aa6\scratchpad\comp-verify-L{L}.txt`.
Edit no other repo files.
