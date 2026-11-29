# Content for the Claude chatbot — Learning Quest

The app is missing question banks for **grades 8 and 9**. Today the app has to ask Claude for those questions *during* a test (slow and the most expensive AI use). These batches fill that gap once, checked in advance.

## How to use this

1. Start a **new chat** in Claude.ai (a Project works well — put this whole document in the project knowledge).
2. Paste the **Master instructions** below as the first message.
3. Then send the batches **one at a time** (just copy the batch block). Each answer is one JSON object.
4. Save each answer as a file in `Kids\data\incoming\` named exactly as the batch says (e.g. `math-g8-b01.json`).
   Tip: ask Claude to "put the JSON in a code block" and use its copy button; paste into Notepad and save with that name.
5. Tell Claude Code "import the chatbot batches". It validates every file (answers in range, ids unique, lessons per skill…), merges them into the app, and reports anything to fix.

Do the batches in order of value: **Math Grade 8 → ELA Grade 8 → Algebra 1 → ELA Grade 9.**

---

## Master instructions (paste first)

````
You are writing question-bank content for a kids' Florida FAST practice app aligned to Florida B.E.S.T. standards.
The students are 9–12 years old working ABOVE grade level, so content is on-grade for grades 8–9 but warm and clear.

For every batch I send, reply with ONE JSON object in a single code block and nothing else:
{ "subject": "math" | "ela", "grade": 8 | 9, "skills": [...], "lessons": [...], "passages": [...], "items": [...] }

Format rules (follow exactly — a program checks them):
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

Batch rules:
- Use ONLY the benchmarks listed in the batch. Put the most specific benchmark code in "standard".
- Math skills are cluster level: the benchmark code without its last number (MA.8.AR.2.1 -> skill "MA.8.AR.2"; MA.912.AR.1.3 -> "MA.912.AR.1").
  ELA skills are benchmark level (skill = standard).
- Every skill used by an item must appear in "skills" with exactly one lesson in "lessons" — but a skill already
  sent in an earlier batch can be skipped (I'll tell you which ones are done).
- Item ids: use exactly the id prefix given in the batch, numbered 01, 02, … (e.g. m8-b01-01). Passage ids too.
- Solve every question yourself before writing it. Exactly one defensible correct answer. Double-check arithmetic and answer indexes.
- Strict JSON: double quotes, no comments, no trailing commas.
````

---

## Math Grade 8 — 40 benchmarks

### Batch `math-g8-b01`

````
Batch math-g8-b01. Save-as name: math-g8-b01.json. Subject math, grade 8.
Item id prefix: m8-b01-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.8.AR.1.1 — Apply Laws of Exponents to write equivalent expressions with integer exponents, monomial bases
- MA.8.AR.1.2 — Apply properties of operations to multiply two linear expressions with rational coefficients
- MA.8.AR.1.3 — Factor out a common monomial factor from the sum of two algebraic expressions
- MA.8.AR.2.1 — Solve multi-step linear equations in one variable, including variables on both sides
- MA.8.AR.2.2 — Solve two-step linear inequalities in one variable; show solutions algebraically and graphically
````

### Batch `math-g8-b02`

````
Batch math-g8-b02. Save-as name: math-g8-b02.json. Subject math, grade 8.
Item id prefix: m8-b02-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.8.AR.2.3 — Find real solutions of equations of the form x^2 = p and x^3 = q
- MA.8.AR.3.1 — Determine if a linear relationship is also a proportional relationship
- MA.8.AR.3.2 — Determine the slope of a linear relationship from a table, graph or written description
- MA.8.AR.3.3 — Write a slope-intercept equation from a table, graph or description of a linear relationship
- MA.8.AR.3.4 — Graph a two-variable linear equation from a description, table or slope-intercept equation
````

### Batch `math-g8-b03`

````
Batch math-g8-b03. Save-as name: math-g8-b03.json. Subject math, grade 8.
Item id prefix: m8-b03-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.8.AR.3.5 — Determine and interpret the slope and y-intercept of a linear equation in a real-world context
- MA.8.AR.4.1 — Determine which ordered pairs satisfy a system of two linear equations
- MA.8.AR.4.2 — Use a graph to tell if a system of two linear equations has one, none or infinite solutions
- MA.8.AR.4.3 — Solve systems of two linear equations by graphing in mathematical or real-world contexts
````

### Batch `math-g8-b04`

````
Batch math-g8-b04. Save-as name: math-g8-b04.json. Subject math, grade 8.
Item id prefix: m8-b04-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.8.DP.1.1 — Construct a scatter plot or line graph for real-world bivariate numerical data
- MA.8.DP.1.2 — Describe patterns of association in a scatter plot in a real-world context
- MA.8.DP.1.3 — Informally fit a straight line to a scatter plot with a linear association
- MA.8.DP.2.1 — Determine the sample space for a simple experiment
- MA.8.DP.2.2 — Find the theoretical probability of an event related to a simple experiment
````

### Batch `math-g8-b05`

````
Batch math-g8-b05. Save-as name: math-g8-b05.json. Subject math, grade 8.
Item id prefix: m8-b05-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.8.DP.2.3 — Solve real-world probability problems for single or repeated experiments; make predictions
````

### Batch `math-g8-b06`

````
Batch math-g8-b06. Save-as name: math-g8-b06.json. Subject math, grade 8.
Item id prefix: m8-b06-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.8.F.1.1 — Determine whether a relation is a function; identify its domain and range
- MA.8.F.1.2 — Determine whether a function given by a graph, equation or table is linear
- MA.8.F.1.3 — Identify where a function is increasing, decreasing or constant in a real-world context
````

### Batch `math-g8-b07`

````
Batch math-g8-b07. Save-as name: math-g8-b07.json. Subject math, grade 8.
Item id prefix: m8-b07-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.8.GR.1.1 — Apply the Pythagorean Theorem to find unknown side lengths in right triangles
- MA.8.GR.1.2 — Apply the Pythagorean Theorem to find the distance between two points in a coordinate plane
- MA.8.GR.1.3 — Use the Triangle Inequality and converse of the Pythagorean Theorem to classify triangles
- MA.8.GR.1.4 — Solve problems with supplementary, complementary, vertical or adjacent angles
- MA.8.GR.1.5 — Solve problems involving interior and exterior angles of a triangle
````

### Batch `math-g8-b08`

````
Batch math-g8-b08. Save-as name: math-g8-b08.json. Subject math, grade 8.
Item id prefix: m8-b08-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.8.GR.1.6 — Develop and use formulas for the sum of interior angles of regular polygons
- MA.8.GR.2.1 — Identify the single transformation that maps a preimage to its image
- MA.8.GR.2.2 — Identify the scale factor of a dilation given a preimage and image
- MA.8.GR.2.3 — Describe and apply the effect of a single transformation using coordinates
- MA.8.GR.2.4 — Solve problems involving proportional relationships between similar triangles
````

### Batch `math-g8-b09`

````
Batch math-g8-b09. Save-as name: math-g8-b09.json. Subject math, grade 8.
Item id prefix: m8-b09-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.8.NSO.1.1 — Define irrational numbers; locate approximate values of irrational expressions on a number line
- MA.8.NSO.1.2 — Plot, order and compare rational and irrational numbers in various forms
- MA.8.NSO.1.3 — Apply Laws of Exponents with integer exponents and rational bases to numerical expressions
- MA.8.NSO.1.4 — Use scientific notation for very large or small numbers; compare how many times larger
- MA.8.NSO.1.5 — Add, subtract, multiply and divide numbers expressed in scientific notation
````

### Batch `math-g8-b10`

````
Batch math-g8-b10. Save-as name: math-g8-b10.json. Subject math, grade 8.
Item id prefix: m8-b10-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.8.NSO.1.6 — Solve real-world problems with operations on numbers in scientific notation
- MA.8.NSO.1.7 — Solve multi-step problems using order of operations with rationals, exponents and radicals
````

## ELA Grade 8 — 14 benchmarks

### Batch `ela-g8-b01`

````
Batch ela-g8-b01. Save-as name: ela-g8-b01.json. Subject ela, grade 8.
Item id prefix: e8-b01-   Passage id prefix: e8-b01-p
Write 2 ORIGINAL literary passages (one story, one poem or drama excerpt) of 550–800 words with numbered paragraphs, and 7 items per passage. Cover every benchmark below at least 3 times.
Also the skill + lesson for each benchmark below.
Benchmarks:
- ELA.8.R.1.1 — Analyze the interaction between character development, setting, and plot in a literary text
- ELA.8.R.1.2 — Analyze two or more themes and their development throughout a literary text
- ELA.8.R.1.3 — Analyze how an author develops and contrasts points of view of characters or narrators
- ELA.8.R.1.4 — Analyze how poetic forms and structures contribute to meaning in poetry
````

### Batch `ela-g8-b02`

````
Batch ela-g8-b02. Save-as name: ela-g8-b02.json. Subject ela, grade 8.
Item id prefix: e8-b02-   Passage id prefix: e8-b02-p
Write 2 ORIGINAL informational passages (science/history/technology; one with a text feature such as a table or headings) of 550–800 words with numbered paragraphs, and 7 items per passage. Cover every benchmark below at least 3 times.
Also the skill + lesson for each benchmark below.
Benchmarks:
- ELA.8.R.2.1 — Analyze how text structures and features convey purpose in informational texts
- ELA.8.R.2.2 — Analyze two or more central ideas and their development throughout a text
- ELA.8.R.2.3 — Analyze how an author establishes purpose and perspective in a text
- ELA.8.R.2.4 — Track the development of an argument, evaluating its claims, reasoning, and evidence
````

### Batch `ela-g8-b03`

````
Batch ela-g8-b03. Save-as name: ela-g8-b03.json. Subject ela, grade 8.
Item id prefix: e8-b03-   Passage id prefix: e8-b03-p
Write 2 ORIGINAL passages that form a PAIR on one shared topic (one literary or argumentative, one informational; 450–700 words each, numbered paragraphs), and 6 items for each passage (paired-text items use "passage" and "passage2"). Cover every benchmark below at least 3 times.
Also the skill + lesson for each benchmark below.
Benchmarks:
- ELA.8.R.3.1 — Analyze how figurative language contributes to mood, tone, and meaning in texts
- ELA.8.R.3.2 — Paraphrase content from grade-level texts
- ELA.8.R.3.3 — Compare and contrast how texts treat similar themes, topics, or events
````

### Batch `ela-g8-b04`

````
Batch ela-g8-b04. Save-as name: ela-g8-b04.json. Subject ela, grade 8.
Item id prefix: e8-b04-   Passage id prefix: e8-b04-p
Write 6 standalone items per benchmark (context clues in 1–3 sentences, Greek/Latin roots and affixes, word relationships, figurative language). No passages ("passages": []).
Also the skill + lesson for each benchmark below.
Benchmarks:
- ELA.8.V.1.1 — Integrate academic vocabulary appropriate to grade level in speaking and writing
- ELA.8.V.1.2 — Apply knowledge of Greek and Latin roots and affixes to determine word meanings
- ELA.8.V.1.3 — Use context clues, word relationships, and references to find meanings of unknown words
````

## Math Grade 9 (Algebra 1) — 50 benchmarks

### Batch `math-g9-b01`

````
Batch math-g9-b01. Save-as name: math-g9-b01.json. Subject math, grade 9.
Item id prefix: m9-b01-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.912.AR.1.1 — Identify and interpret parts of an expression or equation in a real-world context
- MA.912.AR.1.2 — Rearrange equations or formulas to isolate a quantity of interest
- MA.912.AR.1.3 — Add, subtract and multiply polynomials
- MA.912.AR.1.4 — Divide a polynomial expression by a monomial expression
- MA.912.AR.1.7 — Rewrite (factor) a polynomial expression as a product of polynomials over the reals
````

### Batch `math-g9-b02`

````
Batch math-g9-b02. Save-as name: math-g9-b02.json. Subject math, grade 9.
Item id prefix: m9-b02-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.912.AR.2.1 — Write and solve one-variable multi-step linear equations in a real-world context
- MA.912.AR.2.2 — Write a linear two-variable equation from a graph, written description or table
- MA.912.AR.2.3 — Write the equation of a line parallel or perpendicular to a given line through a point
- MA.912.AR.2.4 — Graph a linear function and determine and interpret its key features
- MA.912.AR.2.5 — Solve and graph problems modeled with linear functions; interpret key features and constraints
````

### Batch `math-g9-b03`

````
Batch math-g9-b03. Save-as name: math-g9-b03.json. Subject math, grade 9.
Item id prefix: m9-b03-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.912.AR.2.6 — Write and solve one-variable linear inequalities, including compound inequalities
- MA.912.AR.2.7 — Write two-variable linear inequalities from a graph or written description
- MA.912.AR.2.8 — Graph the solution set to a two-variable linear inequality
- MA.912.AR.3.1 — Write and solve one-variable quadratic equations over the real number system
- MA.912.AR.3.4 — Write a quadratic function from a graph, written description or table of values
````

### Batch `math-g9-b04`

````
Batch math-g9-b04. Save-as name: math-g9-b04.json. Subject math, grade 9.
Item id prefix: m9-b04-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.912.AR.3.7 — Graph a quadratic function and determine and interpret its key features
- MA.912.AR.3.8 — Solve and graph problems modeled with quadratic functions; interpret key features
- MA.912.AR.4.1 — Write and solve one-variable absolute value equations
- MA.912.AR.4.3 — Graph an absolute value function and determine its key features
- MA.912.AR.5.3 — Classify an exponential function as representing growth or decay
````

### Batch `math-g9-b05`

````
Batch math-g9-b05. Save-as name: math-g9-b05.json. Subject math, grade 9.
Item id prefix: m9-b05-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.912.AR.5.4 — Write an exponential function from a graph, written description or table of values
- MA.912.AR.5.6 — Graph an exponential function and determine its key features
- MA.912.AR.9.1 — Write and solve a system of two-variable linear equations
- MA.912.AR.9.4 — Graph the solution set of a system of two-variable linear inequalities
- MA.912.AR.9.6 — Represent constraints as linear systems; interpret solutions as viable or non-viable
````

### Batch `math-g9-b06`

````
Batch math-g9-b06. Save-as name: math-g9-b06.json. Subject math, grade 9.
Item id prefix: m9-b06-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.912.DP.1.1 — Select an appropriate display for numerical or categorical, univariate or bivariate data
- MA.912.DP.1.2 — Interpret data distributions shown in various displays
- MA.912.DP.1.3 — Explain the difference between correlation and causation
- MA.912.DP.2.4 — Fit a linear function to bivariate data; interpret slope and y-intercept in context
- MA.912.DP.2.5 — Assess the fit of a linear function to a scatter plot by plotting and analyzing residuals
````

### Batch `math-g9-b07`

````
Batch math-g9-b07. Save-as name: math-g9-b07.json. Subject math, grade 9.
Item id prefix: m9-b07-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.912.DP.2.6 — Determine and interpret the strength and direction of a correlation
- MA.912.DP.2.8 — Fit a quadratic function to bivariate data and interpret key features
- MA.912.DP.2.9 — Fit an exponential function to bivariate data and use it to solve problems
- MA.912.DP.3.1 — Construct a two-way frequency table; interpret joint and marginal frequencies
- MA.912.DP.3.2 — Construct a two-way relative frequency table from marginal and conditional frequencies
````

### Batch `math-g9-b08`

````
Batch math-g9-b08. Save-as name: math-g9-b08.json. Subject math, grade 9.
Item id prefix: m9-b08-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.912.DP.3.3 — Interpret joint, marginal and conditional relative frequencies in a real-world context
````

### Batch `math-g9-b09`

````
Batch math-g9-b09. Save-as name: math-g9-b09.json. Subject math, grade 9.
Item id prefix: m9-b09-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.912.F.1.1 — Classify a function type from an equation, graph or input-output table
- MA.912.F.1.2 — Evaluate a function in function notation and interpret the output in context
- MA.912.F.1.3 — Calculate and interpret the average rate of change over a specified interval
- MA.912.F.1.5 — Compare key features of two functions represented in different ways
- MA.912.F.1.6 — Compare key features of linear and nonlinear functions
````

### Batch `math-g9-b10`

````
Batch math-g9-b10. Save-as name: math-g9-b10.json. Subject math, grade 9.
Item id prefix: m9-b10-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.912.F.1.8 — Determine whether a linear, quadratic or exponential function best models a situation
- MA.912.F.2.1 — Identify the effect on a graph or table of f(x)+k, kf(x), f(kx) and f(x+k)
````

### Batch `math-g9-b11`

````
Batch math-g9-b11. Save-as name: math-g9-b11.json. Subject math, grade 9.
Item id prefix: m9-b11-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.912.FL.3.2 — Solve real-world problems involving simple, compound and continuous interest
- MA.912.FL.3.4 — Relate simple interest to linear growth and compound interest to exponential growth
````

### Batch `math-g9-b12`

````
Batch math-g9-b12. Save-as name: math-g9-b12.json. Subject math, grade 9.
Item id prefix: m9-b12-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.912.LT.4.3 — Interpret if-then, all and not statements; find converse, inverse and contrapositive
- MA.912.LT.4.10 — Judge the validity of arguments and give counterexamples to disprove statements
````

### Batch `math-g9-b13`

````
Batch math-g9-b13. Save-as name: math-g9-b13.json. Subject math, grade 9.
Item id prefix: m9-b13-
Write 5 items per benchmark (difficulty mix 1/2/3; mostly mc, some numeric, 1 multi per benchmark at most), plus the skill + lesson for each new skill.
Benchmarks:
- MA.912.NSO.1.1 — Apply the Laws of Exponents with rational exponents to numerical expressions
- MA.912.NSO.1.2 — Generate equivalent algebraic expressions using the properties of exponents
- MA.912.NSO.1.4 — Add, subtract, multiply and divide numerical radicals
````

## ELA Grade 9 — 15 benchmarks

### Batch `ela-g9-b01`

````
Batch ela-g9-b01. Save-as name: ela-g9-b01.json. Subject ela, grade 9.
Item id prefix: e9-b01-   Passage id prefix: e9-b01-p
Write 2 ORIGINAL literary passages (one story, one poem or drama excerpt) of 550–800 words with numbered paragraphs, and 7 items per passage. Cover every benchmark below at least 3 times.
Also the skill + lesson for each benchmark below.
Benchmarks:
- ELA.9.R.1.1 — Explain how key elements enhance or add layers of meaning and/or style in a literary text
- ELA.9.R.1.2 — Analyze universal themes and their development throughout a literary text
- ELA.9.R.1.3 — Analyze the influence of the narrator's perspective and point of view in a literary text
- ELA.9.R.1.4 — Analyze how poets use poetic forms, structures, and devices to create meaning
````

### Batch `ela-g9-b02`

````
Batch ela-g9-b02. Save-as name: ela-g9-b02.json. Subject ela, grade 9.
Item id prefix: e9-b02-   Passage id prefix: e9-b02-p
Write 2 ORIGINAL informational passages (science/history/technology; one with a text feature such as a table or headings) of 550–800 words with numbered paragraphs, and 7 items per passage. Cover every benchmark below at least 3 times.
Also the skill + lesson for each benchmark below.
Benchmarks:
- ELA.9.R.2.1 — Analyze how multiple text structures and features convey purpose and meaning
- ELA.9.R.2.2 — Analyze the central idea(s), implied or explicit, and their development in a text
- ELA.9.R.2.3 — Analyze how an author's choices in language and rhetoric convey purpose and perspective
- ELA.9.R.2.4 — Evaluate an argument's claims, reasoning, and the relevance and sufficiency of evidence
````

### Batch `ela-g9-b03`

````
Batch ela-g9-b03. Save-as name: ela-g9-b03.json. Subject ela, grade 9.
Item id prefix: e9-b03-   Passage id prefix: e9-b03-p
Write 2 ORIGINAL passages that form a PAIR on one shared topic (one literary or argumentative, one informational; 450–700 words each, numbered paragraphs), and 6 items for each passage (paired-text items use "passage" and "passage2"). Cover every benchmark below at least 3 times.
Also the skill + lesson for each benchmark below.
Benchmarks:
- ELA.9.R.3.1 — Explain how figurative language creates mood, tone, and meaning in texts
- ELA.9.R.3.2 — Paraphrase content from grade-level texts
- ELA.9.R.3.3 — Compare and contrast how authors treat related themes, topics, or source material
- ELA.9.R.3.4 — Explain an author's use of rhetoric, including rhetorical appeals and devices
````

### Batch `ela-g9-b04`

````
Batch ela-g9-b04. Save-as name: ela-g9-b04.json. Subject ela, grade 9.
Item id prefix: e9-b04-   Passage id prefix: e9-b04-p
Write 6 standalone items per benchmark (context clues in 1–3 sentences, Greek/Latin roots and affixes, word relationships, figurative language). No passages ("passages": []).
Also the skill + lesson for each benchmark below.
Benchmarks:
- ELA.9.V.1.1 — Integrate academic vocabulary appropriate to grade level in speaking and writing
- ELA.9.V.1.2 — Apply knowledge of Greek and Latin roots and affixes to determine word meanings
- ELA.9.V.1.3 — Use context clues, word relationships, and references to find meanings of unknown words
````

---

## After grade 8–9: optional extras

- **More reading passages for grades 5–7** (Evie's levels), to give practice more variety:
  `Batch extra-ela-g6-b01. Subject ela, grade 6. Item id prefix: e6-x01-  Passage id prefix: e6-x01-p. Write 2 ORIGINAL passages (one literary, one informational, 450–650 words) with 6 items each, spread across the grade 6 reading benchmarks.`
- **More writing texts** for the ✍️ Writing module: ask for texts in the format of `data/writing.js` (title, genre, html, 2 prompts with tips, lookFor, keywords and a 4–6 sentence model answer).
