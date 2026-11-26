# Question Bank Schema

Every bank file is `data/<subject>-g<grade>.js` (e.g. `data/math-g5.js`, `data/ela-g5.js`) and contains
exactly ONE call:

```js
KIDS_BANK.register({ ...STRICT JSON... });
```

The object inside the parentheses MUST be strict JSON (double quotes, no comments, no trailing commas,
no JS expressions) so `tools/validate_bank.py` can parse it. Run the validator after writing:

```
python tools/validate_bank.py data/math-g5.js
```

## Top-level object

```json
{
  "subject": "math",            // "math" | "ela"
  "grade": 5,                   // 3..7
  "skills":   [ Skill, ... ],
  "lessons":  [ Lesson, ... ],  // exactly one lesson per skill
  "passages": [ Passage, ... ], // ELA only (math: [])
  "items":    [ Item, ... ]
}
```

## Skill

```json
{ "id": "MA.5.FR.2", "strand": "Fractions", "name": "Add & subtract fractions",
  "desc": "Add and subtract fractions and mixed numbers with unlike denominators, including word problems." }
```

- `id`: Florida B.E.S.T. benchmark or cluster code. Math: cluster level, e.g. `MA.5.NSO.2`, `MA.5.FR.2`.
  ELA: benchmark level, e.g. `ELA.5.R.1.2`, `ELA.5.V.1.3`, `ELA.5.C.3.1`.
- `strand`: math one of `Number Sense & Operations`, `Fractions`, `Algebraic Reasoning`, `Measurement`,
  `Geometric Reasoning`, `Data & Probability`. ELA one of `Literary Text`, `Informational Text`,
  `Reading Across Genres`, `Vocabulary`, `Conventions`.
- `name`: short kid-readable label (≤ 40 chars).

## Lesson (the teaching module shown after a miss)

```json
{
  "skill": "MA.5.FR.2",
  "title": "Adding Fractions With Different Denominators",
  "bigIdea": "You can only add fractions when the pieces are the same size, so first make the denominators match.",
  "html": "<p>...</p><ol><li>...</li></ol>",
  "example": {
    "problem": "{{2/3}} + {{1/4}} = ?",
    "steps": ["Find a common denominator: 12.", "{{2/3}} = {{8/12}} and {{1/4}} = {{3/12}}.", "{{8/12}} + {{3/12}} = {{11/12}}."],
    "answer": "{{11/12}}"
  },
  "tips": ["Never add the denominators!", "Check: is your answer bigger than each fraction you added?"]
}
```

- `html`: 120–300 words, warm, kid-friendly, speaks to the student ("you"). Short paragraphs, lists, a
  `<div class="callout">` for the key rule is welcome. Explain the concept AND the common mistakes.
- ELA lessons: `example.problem` can contain a short excerpt (2–5 sentences) plus a question; `steps` are a
  think-aloud of how a good reader finds the answer.

## Passage (ELA only)

```json
{ "id": "e5-p1", "title": "The Lighthouse Keeper's Daughter", "genre": "literary",  // literary | informational | poem
  "author": "Original", "html": "<p>Paragraph 1...</p><p>Paragraph 2...</p>" }
```

- Paragraphs should be numbered in the text when questions refer to them: `<p><b>1</b> ...</p>`.
- Poems: `<p class="poem">line<br>line</p>`, stanzas as separate `<p>`.
- Passages must be ORIGINAL (do not copy published text).

## Item

```json
{
  "id": "m5-031",                 // unique across ALL files: m<grade>-NNN / e<grade>-NNN
  "skill": "MA.5.FR.2",           // must match a skill id in this file
  "standard": "MA.5.FR.2.1",      // most specific B.E.S.T. benchmark
  "difficulty": 2,                // 1 = easier, 2 = typical on-grade, 3 = hardest on-grade
  "type": "mc",                   // "mc" | "multi" | "numeric"
  "passage": "e5-p1",             // ELA passage-based items only; omit otherwise
  "passage2": "e5-p2",            // optional: paired-text items (R.3.3) – both passages are shown side by side
  "stem": "HTML question text",
  "choices": ["A text", "B text", "C text", "D text"],   // mc & multi (4 choices; multi may have 5–6)
  "answer": 2,                    // mc: index; multi: [0, 3]; numeric: "4.25"
  "why": [ "why A is wrong", "why B is wrong", null, "why D is wrong" ],  // mc & multi: one per choice, null for correct ones
  "explain": "HTML: full worked explanation of the correct answer",
  "hint": "a nudge, not the answer"
}
```

Rules:
- `mc`: exactly 4 choices, `answer` is a 0-based index. Distractors must reflect REAL misconceptions, and
  `why[i]` names that misconception in kid language ("You added the denominators too...").
- `multi`: stem must say "Select TWO answers." / "Select ALL that apply."; `answer` is a sorted index array
  of length ≥ 2.
- `numeric`: `answer` is a string that is an integer, decimal, fraction `a/b`, or mixed number `a b/c`.
  The app accepts any numerically equal answer, so any equivalent form is fine. Stem must end with what to
  enter, e.g. "Enter your answer as a number." Optional `"accept": ["..."]` for extra accepted strings.
  No units in the answer. `why` is omitted for numeric.
- Formatting: write fractions as `{{3/4}}` and mixed numbers as `{{2 3/4}}` (the app renders them stacked).
  Use `×`, `÷`, `−`, `<sup>` for exponents, `<table class="data">` for tables. Simple inline `<svg>` is allowed
  for figures/graphs/number lines (keep it small, viewBox-based, black strokes, labeled) – only when needed.
- Every item must have exactly one defensible correct answer. Double-check all arithmetic.
- Vary contexts (sports, animals, space, cooking, Florida places, games). Use diverse names.
- Distribute difficulty roughly 30% / 45% / 25% (1 / 2 / 3) **within each skill**.
- FAST style: clear, standards-aligned, on-grade; difficulty 3 = the hardest items a strong student sees on
  FAST for that grade (multi-step, reasoning, error analysis), NOT contest math.

## Minimums per file

- Math: 10–14 skills covering the grade's B.E.S.T. benchmarks; **≥ 6 items per skill** (aim 70–85 items).
- ELA: 10–15 skills (benchmark level, Reading + Vocabulary, plus 1 Conventions skill);
  6–8 passages (≥ 3 literary incl. ≥ 1 poem, ≥ 3 informational; one pair of passages on a shared topic for
  R.3.3 compare/contrast if on-grade), 4–7 items per passage, plus standalone vocab/conventions items;
  **≥ 5 items per skill** (aim 60–75 items).
- One lesson per skill.
