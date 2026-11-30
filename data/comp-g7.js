KIDS_BANK.register({
 "subject": "comp",
 "grade": 7,
 "benchmarks": {
  "COMP.7.AR.1": "Integers, number-line distance and defined operations",
  "COMP.7.AR.2": "Telescoping sums/products and factoring shortcuts",
  "COMP.7.NT.1": "Divisors, primes, LCM/GCD and remainders",
  "COMP.7.NT.2": "Digits, digit sums, divisibility rules and place value",
  "COMP.7.WP.1": "Age, work-rate and mixture problems",
  "COMP.7.WP.2": "Ratio, percent and mean/median puzzles",
  "COMP.7.LG.1": "Knights and knaves and true/false statements",
  "COMP.7.LG.2": "Ordering clues and 4×4 Latin-square grids",
  "COMP.7.CT.1": "Counting with constraints, painted cubes and paths",
  "COMP.7.CT.2": "Probability as a fraction",
  "COMP.7.GE.1": "Pythagorean theorem, triangles and areas",
  "COMP.7.GE.2": "Solids: unfolding, slicing, surface area and paths",
  "COMP.7.PA.1": "Cycles: units digits, days and repeating blocks",
  "COMP.7.PA.2": "Arithmetic and recursive sequences and their sums"
 },
 "skills": [
  {
   "id": "COMP.7.AR",
   "strand": "Clever arithmetic",
   "name": "Integers, telescoping & shortcuts",
   "desc": "Use number-line distance, defined operations, factoring tricks like (n − 1)(n + 1) and telescoping sums to compute without brute force."
  },
  {
   "id": "COMP.7.NT",
   "strand": "Number puzzles",
   "name": "Divisibility, digits & remainders",
   "desc": "Use prime factorization, divisor counting, divisibility rules, remainders and place value to solve digit and number puzzles."
  },
  {
   "id": "COMP.7.WP",
   "strand": "Word problems",
   "name": "Rates, ages, mixtures & percents",
   "desc": "Solve age, work-rate and mixture problems, and ratio, percent and mean/median puzzles, including greatest/least possible values."
  },
  {
   "id": "COMP.7.LG",
   "strand": "Logic",
   "name": "Truth-tellers, statements & grids",
   "desc": "Reason with knights and knaves, self-referring statements, ordering clues and 4×4 Latin-square/sudoku grids."
  },
  {
   "id": "COMP.7.CT",
   "strand": "Counting",
   "name": "Counting & probability",
   "desc": "Count with constraints (complements, organized lists, painted cubes, grid paths) and find probabilities as fractions."
  },
  {
   "id": "COMP.7.GE",
   "strand": "Geometry & spatial",
   "name": "Pythagoras, nets & solids",
   "desc": "Use the Pythagorean theorem, similar triangles and angle facts, and unfold or slice solids to find shortest paths, areas and counts."
  },
  {
   "id": "COMP.7.PA",
   "strand": "Patterns & sequences",
   "name": "Cycles & sequences",
   "desc": "Use cycles (units digits, days, recursive rules) and arithmetic or Fibonacci-like sequences to find far-away terms and sums."
  }
 ],
 "lessons": [
  {
   "skill": "COMP.7.AR",
   "title": "Compute Smart, Not Hard",
   "bigIdea": "Contest arithmetic is built so that a clever rewrite makes the giant calculation collapse.",
   "html": "<p>When a contest asks for 2026 × 2026 − 2025 × 2027 or a sum of 20 fractions, it is NOT asking you to grind. It is asking you to spot a structure. Here are the three tools you will use most at this level.</p><ol><li><b>Name the big number.</b> Let n = 2026. Then 2025 × 2027 = (n − 1)(n + 1) = n² − 1. Suddenly the problem is tiny.</li><li><b>Telescoping.</b> Split each fraction into a difference: 1/(k(k + 1)) = 1/k − 1/(k + 1). When you add them, the middle terms cancel like a folding telescope and only the first and last survive. If the two factors differ by d, put a 1/d in front.</li><li><b>Number line thinking.</b> The distance between a and b is |a − b|. When a problem says “distance 7”, remember it can go left OR right, so list both cases.</li></ol><div class=\"callout\">Before you calculate, ask: “What would make this easy?” Then rewrite the problem that way.</div><p>Common mistakes: forgetting the second case on a number line, dropping a negative sign when subtracting a negative, and forgetting the 1/d factor in telescoping sums.</p>",
   "example": {
    "problem": "Find 1/(1×4) + 1/(4×7) + 1/(7×10).",
    "steps": [
     "The factors in each denominator differ by 3, so 1/(k(k + 3)) = {{1/3}}(1/k − 1/(k + 3)).",
     "The sum is {{1/3}}[(1 − 1/4) + (1/4 − 1/7) + (1/7 − 1/10)].",
     "The middle terms cancel: {{1/3}}(1 − 1/10) = {{1/3}} × {{9/10}} = {{3/10}}."
    ],
    "answer": "{{3/10}}"
   },
   "tips": [
    "Look for pairs that make (n − 1)(n + 1) or a² − b².",
    "Check telescoping by testing the first term.",
    "Distance problems: draw the number line and list both directions."
   ]
  },
  {
   "skill": "COMP.7.NT",
   "title": "Unlocking Number Puzzles",
   "bigIdea": "Primes, remainders and digits follow rules; use the rules instead of guessing.",
   "html": "<p>Number puzzles look different every time, but the same few keys open them.</p><ul><li><b>Prime factorization.</b> 72 = 2³ × 3². The number of divisors is (3 + 1)(2 + 1) = 12: add one to each exponent and multiply.</li><li><b>Divisibility rules.</b> 4: last two digits. 9: digit sum. For 36 or 72, split into coprime parts like 4 × 9 or 8 × 9.</li><li><b>Remainders.</b> If two numbers leave the same remainder when divided by N, then N divides their <i>difference</i>. That turns a remainder puzzle into a GCD problem.</li><li><b>Place value.</b> A three-digit number with digits a, b, c is 100a + 10b + c. Writing it this way turns a riddle into an equation you can test.</li></ul><div class=\"callout\">Remainder by 9 (or 3) = remainder of the digit sum.</div><p>Watch out: a remainder must be smaller than the divisor, and digits must be 0–9 (with the first digit not 0).</p>",
   "example": {
    "problem": "Find the largest N so that 100, 172 and 280 all leave the same remainder when divided by N.",
    "steps": [
     "N divides the differences: 172 − 100 = 72 and 280 − 172 = 108.",
     "The largest such N is GCD(72, 108) = 36.",
     "Check: 100, 172 and 280 all leave remainder 28 when divided by 36."
    ],
    "answer": "36"
   },
   "tips": [
    "Factor into primes early.",
    "Use differences for 'same remainder' problems.",
    "For digit puzzles, bound the first digit first."
   ]
  },
  {
   "skill": "COMP.7.WP",
   "title": "Taming Word Problems",
   "bigIdea": "Turn the story into totals, rates or parts, and find the quantity that does not change.",
   "html": "<p>Most hard word problems become easy once you pick the right thing to track.</p><ul><li><b>Averages:</b> switch to totals. Mean 84 on 5 tests means 420 points.</li><li><b>Work and pipes:</b> use rates per hour. A job done in 6 hours is {{1/6}} job per hour. Rates add; a drain's rate is negative.</li><li><b>Mixtures:</b> find what stays the same. Adding juice doesn't change the water.</li><li><b>Ratios:</b> use parts. Boys : girls = 3 : 5 means 3k boys and 5k girls.</li><li><b>Greatest median or mean puzzles:</b> make everything you don't care about as small as allowed, then see how big the target can be.</li></ul><div class=\"callout\">Ask: what is the TOTAL, what is the RATE, and what never changes?</div><p>Classic traps: percent up then down does not cancel; averages can't be averaged; in age problems, everyone ages the same number of years (unless someone wasn't born yet!).</p>",
   "example": {
    "problem": "Five positive whole numbers have mean 10. What is the greatest possible median?",
    "steps": [
     "Total = 5 × 10 = 50.",
     "The median is the 3rd number. Make the two smallest 1 and 1.",
     "The 3rd, 4th and 5th are each at least the median m, so 2 + 3m ≤ 50 and m ≤ 16.",
     "Example: 1, 1, 16, 16, 16 has sum 50."
    ],
    "answer": "16"
   },
   "tips": [
    "Convert means to totals.",
    "Write rates as 'jobs per hour'.",
    "Check your answer in the original story."
   ]
  },
  {
   "skill": "COMP.7.LG",
   "title": "Thinking Like a Detective",
   "bigIdea": "Assume a case, follow the consequences, and throw out any case that contradicts itself.",
   "html": "<p>Logic problems reward patience. The main tool is <b>case testing</b>: assume something, follow it, and see whether everything fits.</p><ul><li><b>“Exactly one is telling the truth”:</b> test each suspect and count the true statements.</li><li><b>Knights and knaves:</b> a knight's statement must be true; a knave's must be false. Look for statements that contradict each other, since at most one of those can be true.</li><li><b>Self-referring statements:</b> call the number of true statements T, write which statements would be true, and solve for T.</li><li><b>Latin squares and sudoku:</b> look for a row, column or box that is missing only one or two numbers. If stuck, try one option and look for a contradiction.</li><li><b>Ordering:</b> glue together people who are “right before/after” each other into blocks.</li></ul><div class=\"callout\">A contradiction is good news: it eliminates a case.</div><p>Always check your final answer against EVERY clue.</p>",
   "example": {
    "problem": "Statement 1: “Exactly 1 of these 3 statements is false.” Statement 2: “Exactly 2 are false.” Statement 3: “Exactly 3 are false.” How many are true?",
    "steps": [
     "The statements contradict each other, so at most one is true.",
     "If none were true, 3 would be false and Statement 3 would be true. Contradiction.",
     "So exactly one is true and 2 are false, which makes Statement 2 the true one. ✓"
    ],
    "answer": "1"
   },
   "tips": [
    "List all cases when there are only a few.",
    "Find the most restrictive clue first.",
    "Verify with every clue at the end."
   ]
  },
  {
   "skill": "COMP.7.CT",
   "title": "Counting Without Missing Anything",
   "bigIdea": "Organize the count: multiply choices, split into cases, or count the opposite and subtract.",
   "html": "<p>Counting problems are about being <i>organized</i>. Choose the method that fits.</p><ul><li><b>Multiplication principle:</b> fill positions one at a time and multiply the choices.</li><li><b>Organized list / cases:</b> fix the first digit or the biggest number, then count each case.</li><li><b>Complement:</b> if “at least one” or “avoiding” is messy, count everything and subtract the bad ones.</li><li><b>Painted cubes:</b> sort cubes by where they are: corners (3 faces), edges (2), face centers (1), inside (0). The inside of an a × b × c block is (a − 2)(b − 2)(c − 2).</li><li><b>Probability:</b> favorable ÷ total, where every outcome is equally likely. Reduce to lowest terms.</li></ul><div class=\"callout\">P(even product) = 1 − P(both odd). The opposite is often easier!</div><p>Mistakes to avoid: counting the same thing twice, forgetting that 2 is prime, and treating unequal outcomes (like dice sums) as equally likely.</p>",
   "example": {
    "problem": "Two different cards are picked from cards 1–6. What is the probability that their sum is odd?",
    "steps": [
     "Total pairs: C(6, 2) = 15.",
     "Odd sum means one odd and one even: 3 × 3 = 9 pairs.",
     "Probability = 9/15 = 3/5."
    ],
    "answer": "{{3/5}}"
   },
   "tips": [
    "Write C(n, k) for choosing k things when order doesn't matter.",
    "Check with a small case you can list by hand.",
    "Reduce probabilities to lowest terms."
   ]
  },
  {
   "skill": "COMP.7.GE",
   "title": "Flatten It, Then Use Pythagoras",
   "bigIdea": "Many 3-D questions become 2-D right-triangle questions once you unfold or slice the solid.",
   "html": "<p>The Pythagorean theorem, a² + b² = c², is your power tool. Learn the families 3-4-5, 5-12-13, 8-15-17 and 7-24-25 and their multiples.</p><ul><li><b>Shortest path on a cylinder:</b> unroll the side into a rectangle (width = circumference, height = height). The path is the rectangle's diagonal.</li><li><b>Shortest path on a box:</b> unfold the two faces the path crosses into one rectangle. Try all three pairings: (a + b, c), (a + c, b), (b + c, a), and take the smallest diagonal.</li><li><b>Surface area of a solid with holes:</b> start with the original, subtract the openings, add the new inside walls.</li><li><b>Slices:</b> each side of a cross-section lies on a different face of the solid.</li></ul><div class=\"callout\">Unfold → draw the flat picture → find the right triangle.</div><p>A common trap is assuming the 'obvious' unfolding is shortest. Always compare all of them.</p>",
   "example": {
    "problem": "A box is 4 × 4 × 6. What is the shortest path on its surface between opposite corners?",
    "steps": [
     "Option (4 + 4, 6): √(64 + 36) = √100 = 10.",
     "Option (4 + 6, 4): √(100 + 16) = √116, which is more than 10.",
     "The other pairing is the same, so the shortest is 10."
    ],
    "answer": "10"
   },
   "tips": [
    "Memorize Pythagorean triples.",
    "Draw the net, not the 3-D picture.",
    "Area two ways gives altitudes fast."
   ]
  },
  {
   "skill": "COMP.7.PA",
   "title": "Find the Cycle, Find the Rule",
   "bigIdea": "Far-away terms are found by spotting a repeating cycle or a simple rule, never by listing thousands of terms.",
   "html": "<p>When you see a huge position like the 2026th term, look for a <b>cycle</b> or a <b>formula</b>.</p><ul><li><b>Units digits</b> of powers repeat with period 1, 2 or 4. Divide the exponent by 4 and use the remainder (remainder 0 means the 4th in the cycle).</li><li><b>Last two digits:</b> look for a power ending in 01; after that the pattern restarts.</li><li><b>Days of the week:</b> only the remainder when dividing by 7 matters.</li><li><b>Arithmetic sequences:</b> term n = first + (n − 1) × step. Sum = (number of terms) × (first + last) ÷ 2.</li><li><b>Recursive rules:</b> compute the first several terms; they often repeat or can be run backwards.</li></ul><div class=\"callout\">Position ÷ cycle length → the remainder tells you where you land.</div><p>Off-by-one errors are the most common mistake: from term 1 to term 50 there are 49 steps, and a count from k = 0 to 142 has 143 terms.</p>",
   "example": {
    "problem": "What is the units digit of 7<sup>2027</sup>?",
    "steps": [
     "Units digits of powers of 7: 7, 9, 3, 1, then repeat (cycle of 4).",
     "2027 = 4 × 506 + 3, remainder 3.",
     "So 7<sup>2027</sup> ends like 7³ = 343: units digit 3."
    ],
    "answer": "3"
   },
   "tips": [
    "Write out terms until something repeats.",
    "Check the cycle length carefully.",
    "Count terms with (last − first) ÷ step + 1."
   ]
  }
 ],
 "passages": [],
 "items": [
  {
   "id": "cp7-001",
   "skill": "COMP.7.AR",
   "standard": "COMP.7.AR.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "On a number line, point P is at −7 and point Q is at 15. Point M is exactly halfway between P and Q. What number is at M? Enter your answer as a number.",
   "answer": "4",
   "explain": "Strategy: use distance on the number line. The distance from P to Q is 15 − (−7) = 22. Half of 22 is 11. Starting at P and moving 11 to the right: −7 + 11 = 4. (Shortcut: the midpoint is the average, (−7 + 15) ÷ 2 = 4.)",
   "hint": "Find the distance from P to Q first, then go half that far from P."
  },
  {
   "id": "cp7-002",
   "skill": "COMP.7.AR",
   "standard": "COMP.7.AR.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Compute 1 − 2 + 3 − 4 + 5 − 6 + … + 99 − 100. Enter your answer as a number.",
   "answer": "-50",
   "explain": "Strategy: group into pairs. (1 − 2) + (3 − 4) + … + (99 − 100). Each pair equals −1, and there are 100 ÷ 2 = 50 pairs. Total: 50 × (−1) = −50.",
   "hint": "Group the terms two at a time. What does each pair equal?"
  },
  {
   "id": "cp7-003",
   "skill": "COMP.7.AR",
   "standard": "COMP.7.AR.2",
   "difficulty": 1,
   "type": "mc",
   "stem": "What is the value of 2026 × 2026 − 2025 × 2027?",
   "choices": [
    "0",
    "−1",
    "2026",
    "1"
   ],
   "answer": 3,
   "why": [
    "The two products look alike, but they are not equal: 2025 × 2027 is a little smaller than 2026 × 2026.",
    "Right size, wrong sign. 2026 × 2026 is the BIGGER product, so the difference is positive.",
    "You may have thought the products differ by one whole 2026. Try writing 2025 = 2026 − 1 and 2027 = 2026 + 1.",
    null
   ],
   "explain": "Strategy: let a letter stand for the big number. Let n = 2026. Then 2025 × 2027 = (n − 1)(n + 1) = n² − 1. So n² − (n² − 1) = 1.",
   "hint": "Write 2025 and 2027 using 2026."
  },
  {
   "id": "cp7-004",
   "skill": "COMP.7.AR",
   "standard": "COMP.7.AR.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "For any numbers a and b, define a ◆ b = a × b − a − b. What is (3 ◆ (−2)) ◆ 4? Enter your answer as a number.",
   "answer": "-25",
   "explain": "Strategy: follow the rule exactly, inside parentheses first.<br>3 ◆ (−2) = 3 × (−2) − 3 − (−2) = −6 − 3 + 2 = −7.<br>(−7) ◆ 4 = (−7)(4) − (−7) − 4 = −28 + 7 − 4 = −25.",
   "hint": "Do the inner operation first, and be careful subtracting negative numbers."
  },
  {
   "id": "cp7-005",
   "skill": "COMP.7.AR",
   "standard": "COMP.7.AR.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Find the sum 1/(1×2) + 1/(2×3) + 1/(3×4) + … + 1/(19×20). Enter your answer as a fraction in lowest terms.",
   "answer": "19/20",
   "explain": "Strategy: telescoping. Each fraction splits: 1/(k(k + 1)) = 1/k − 1/(k + 1). The sum becomes (1 − 1/2) + (1/2 − 1/3) + … + (1/19 − 1/20). Everything in the middle cancels, leaving 1 − 1/20 = 19/20.",
   "hint": "Check that 1/2 − 1/3 equals 1/(2×3). Can every term be split like that?"
  },
  {
   "id": "cp7-006",
   "skill": "COMP.7.AR",
   "standard": "COMP.7.AR.1",
   "difficulty": 2,
   "type": "mc",
   "stem": "Numbers a, b and c sit on a number line. The distance between a and b is 7, the distance between b and c is 4, and a = −2. What is the greatest possible value of c?",
   "choices": [
    "9",
    "11",
    "5",
    "1"
   ],
   "answer": 0,
   "why": [
    null,
    "You added 7 + 4 = 11 but forgot that a starts at −2, not at 0.",
    "5 is the greatest possible value of b, not c. You still have to move 4 more.",
    "You moved right 7 and then LEFT 4. To make c as big as possible, move right both times."
   ],
   "explain": "Strategy: list the cases. b is 7 away from −2, so b = 5 or b = −9. Then c is 4 away from b: c = 9, 1, −5 or −13. The greatest is 9.",
   "hint": "Each distance can go left OR right. List all possibilities."
  },
  {
   "id": "cp7-007",
   "skill": "COMP.7.AR",
   "standard": "COMP.7.AR.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Find the product (1 − {{1/2}})(1 − {{1/3}})(1 − {{1/4}}) × … × (1 − {{1/40}}). Enter your answer as a fraction in lowest terms.",
   "answer": "1/40",
   "explain": "Strategy: rewrite and cancel (telescoping product). Each factor is (k − 1)/k: 1/2 × 2/3 × 3/4 × … × 39/40. Every numerator cancels the denominator before it, leaving 1/40.",
   "hint": "Write each factor as one fraction. What cancels?"
  },
  {
   "id": "cp7-008",
   "skill": "COMP.7.AR",
   "standard": "COMP.7.AR.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Find the sum 1/(2×5) + 1/(5×8) + 1/(8×11) + … + 1/(29×32). Enter your answer as a fraction in lowest terms.",
   "answer": "5/32",
   "explain": "Strategy: telescoping with a correction factor. The two numbers in each denominator differ by 3, so 1/(k(k + 3)) = {{1/3}} × (1/k − 1/(k + 3)). The sum is {{1/3}} × [(1/2 − 1/5) + (1/5 − 1/8) + … + (1/29 − 1/32)] = {{1/3}} × (1/2 − 1/32) = {{1/3}} × 15/32 = 5/32.",
   "hint": "1/2 − 1/5 = 3/10, which is 3 times 1/(2×5). Use that to split each term."
  },
  {
   "id": "cp7-009",
   "skill": "COMP.7.AR",
   "standard": "COMP.7.AR.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A point X is on a number line. The distance from X to 3 plus the distance from X to −5 is exactly 8. How many INTEGER positions are possible for X? Enter your answer as a number.",
   "answer": "9",
   "explain": "Strategy: think about the picture. The distance from −5 to 3 is exactly 8. If X is anywhere between −5 and 3 (including the ends), its two distances add up to the whole gap, 8. If X is outside, the total is more than 8. So X can be −5, −4, …, 3: that is 3 − (−5) + 1 = 9 integers.",
   "hint": "How far apart are 3 and −5? What happens when X is between them?"
  },
  {
   "id": "cp7-010",
   "skill": "COMP.7.AR",
   "standard": "COMP.7.AR.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Compute 2025² − 2024² + 2023² − 2022² + … + 3² − 2². Enter your answer as a number.",
   "answer": "2051324",
   "explain": "Strategy: difference of squares. a² − b² = (a + b)(a − b), and each pair has a − b = 1. So 2025² − 2024² = 2025 + 2024, 2023² − 2022² = 2023 + 2022, and so on down to 3 + 2. The total is 2 + 3 + … + 2025 = (2025 × 2026 ÷ 2) − 1 = 2,051,325 − 1 = 2,051,324.",
   "hint": "Use a² − b² = (a + b)(a − b) on each pair."
  },
  {
   "id": "cp7-011",
   "skill": "COMP.7.NT",
   "standard": "COMP.7.NT.1",
   "difficulty": 1,
   "type": "mc",
   "stem": "How many positive whole numbers divide 72 exactly (including 1 and 72)?",
   "choices": [
    "6",
    "10",
    "12",
    "7"
   ],
   "answer": 2,
   "why": [
    "6 is the number of divisor PAIRS (1×72, 2×36, …). Each pair has two divisors.",
    "You left out 1 and 72 themselves; they count too.",
    null,
    "You added (3 + 1) + (2 + 1) = 7. Multiply them instead: (3 + 1) × (2 + 1) = 12."
   ],
   "explain": "Strategy: prime factorization. 72 = 2³ × 3². A divisor uses 2 zero to three times (4 choices) and 3 zero to two times (3 choices), so there are 4 × 3 = 12 divisors. Check by pairs: 1×72, 2×36, 3×24, 4×18, 6×12, 8×9.",
   "hint": "Factor 72 into primes, or list divisors in pairs."
  },
  {
   "id": "cp7-012",
   "skill": "COMP.7.NT",
   "standard": "COMP.7.NT.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "What is the sum of the digits of 2027 × 10001? Enter your answer as a number.",
   "answer": "22",
   "explain": "Strategy: look for a pattern instead of multiplying the long way. 2027 × 10001 = 2027 × 10000 + 2027 = 20,272,027. The digits are 2,0,2,7 twice, so the sum is 2 × 11 = 22.",
   "hint": "Multiplying by 10001 is like multiplying by 10000 and adding one more copy."
  },
  {
   "id": "cp7-013",
   "skill": "COMP.7.NT",
   "standard": "COMP.7.NT.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "The product of three consecutive positive whole numbers is 2730. What is their sum? Enter your answer as a number.",
   "answer": "42",
   "explain": "Strategy: estimate, then check. The middle number is close to the cube root of 2730; 14³ = 2744, so try 13 × 14 × 15 = 2730. It works, so the sum is 13 + 14 + 15 = 42.",
   "hint": "The three numbers are close together, so each is near the cube root of 2730."
  },
  {
   "id": "cp7-014",
   "skill": "COMP.7.NT",
   "standard": "COMP.7.NT.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "What is the smallest positive whole number that leaves a remainder of 1 when divided by 2, 3, 4, 5 or 6, and is divisible by 7? Enter your answer as a number.",
   "answer": "301",
   "explain": "Strategy: use the LCM. A number that leaves remainder 1 for 2, 3, 4, 5, 6 is 1 more than a multiple of LCM(2,3,4,5,6) = 60: so 61, 121, 181, 241, 301, … Test for 7: 61, 121, 181 and 241 are not multiples of 7, but 301 = 7 × 43.",
   "hint": "Subtract 1: then the number is divisible by 2, 3, 4, 5 and 6."
  },
  {
   "id": "cp7-015",
   "skill": "COMP.7.NT",
   "standard": "COMP.7.NT.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "The four-digit number 7A2B (A and B are digits) is divisible by 36. How many different numbers 7A2B are possible? Enter your answer as a number.",
   "answer": "4",
   "explain": "Strategy: split 36 = 4 × 9 and use divisibility rules. Divisible by 4: the last two digits 2B must be a multiple of 4, so B = 0, 4 or 8. Divisible by 9: 7 + A + 2 + B = 9 + A + B must be a multiple of 9, so A + B = 0, 9 or 18.<br>B = 0: A = 0 or 9 (7020, 7920). B = 4: A = 5 (7524). B = 8: A = 1 (7128). That is 4 numbers.",
   "hint": "36 = 4 × 9. Use the rule for 4 and the rule for 9."
  },
  {
   "id": "cp7-016",
   "skill": "COMP.7.NT",
   "standard": "COMP.7.NT.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Each of the 30 numbers 101, 102, 103, …, 130 is divided by 7. What is the sum of all 30 remainders? Enter your answer as a number.",
   "answer": "91",
   "explain": "Strategy: use the repeating cycle of remainders. 101 = 7 × 14 + 3, so the remainders go 3, 4, 5, 6, 0, 1, 2, then repeat. Each full block of 7 numbers adds 0 + 1 + … + 6 = 21. 30 numbers = 4 full blocks (28 numbers, sum 84) plus 2 more numbers, 129 and 130, with remainders 3 and 4. Total: 84 + 3 + 4 = 91.",
   "hint": "Remainders of consecutive numbers cycle 0, 1, 2, …, 6. Find where the cycle starts."
  },
  {
   "id": "cp7-017",
   "skill": "COMP.7.NT",
   "standard": "COMP.7.NT.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "How many three-digit numbers have digits whose product is 24? Enter your answer as a number.",
   "answer": "21",
   "explain": "Strategy: list the digit groups, then count arrangements. Three digits multiplying to 24: {1, 3, 8}, {1, 4, 6}, {2, 3, 4} and {2, 2, 6}. Three different digits can be arranged 3 × 2 × 1 = 6 ways; {2, 2, 6} has only 3 arrangements (226, 262, 622). Total: 6 + 6 + 6 + 3 = 21.",
   "hint": "First find every set of three digits with product 24 (a 1 is allowed!)."
  },
  {
   "id": "cp7-018",
   "skill": "COMP.7.NT",
   "standard": "COMP.7.NT.2",
   "difficulty": 2,
   "type": "mc",
   "stem": "The number N is written with 2026 ones: N = 111…1. What is the remainder when N is divided by 9?",
   "choices": [
    "0",
    "1",
    "6",
    "4"
   ],
   "answer": 1,
   "why": [
    "Having all digits equal does not make a number a multiple of 9. 2025 ones would work, but here there are 2026.",
    null,
    "6 is the last digit of 2026. The remainder by 9 depends on the digit SUM, not the last digit.",
    "4 is what you get when 2026 is divided by 6, not by 9."
   ],
   "explain": "Strategy: a number has the same remainder by 9 as its digit sum. N's digit sum is 2026. 2026 = 9 × 225 + 1, so the remainder is 1.",
   "hint": "Use the digit-sum rule for 9."
  },
  {
   "id": "cp7-019",
   "skill": "COMP.7.NT",
   "standard": "COMP.7.NT.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "When each of 1625, 2471 and 3740 is divided by the whole number N (N > 1), all three leave the SAME remainder. What is the largest possible value of N? Enter your answer as a number.",
   "answer": "423",
   "explain": "Strategy: use differences. If two numbers leave the same remainder, N divides their difference. 2471 − 1625 = 846 and 3740 − 2471 = 1269. The largest N dividing both is GCD(846, 1269). 1269 − 846 = 423, and 846 = 2 × 423, so the GCD is 423. Check: all three leave remainder 356.",
   "hint": "Subtract the numbers. What must N divide?"
  },
  {
   "id": "cp7-020",
   "skill": "COMP.7.NT",
   "standard": "COMP.7.NT.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A three-digit number is exactly 21 times the sum of its own digits. What is the number? Enter your answer as a number.",
   "answer": "378",
   "explain": "Strategy: write the number with place value. If the digits are a, b, c, then 100a + 10b + c = 21(a + b + c), so 79a = 11b + 20c. The right side is at most 11 × 9 + 20 × 9 = 279, so a ≤ 3.<br>a = 1: 11b + 20c = 79 → no digit solution. a = 2: 11b + 20c = 158 → none. a = 3: 11b + 20c = 237 → b = 7, c = 8. The number is 378. Check: 3 + 7 + 8 = 18 and 21 × 18 = 378.",
   "hint": "Use 100a + 10b + c and simplify. How big can a be?"
  },
  {
   "id": "cp7-021",
   "skill": "COMP.7.WP",
   "standard": "COMP.7.WP.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Maya is 3 times as old as her brother Leo. In 8 years, Maya will be twice as old as Leo. How old is Maya now? Enter your answer as a number.",
   "answer": "24",
   "explain": "Strategy: guess and check (or one equation). If Leo is L, Maya is 3L. In 8 years: 3L + 8 = 2(L + 8) = 2L + 16, so L = 8 and Maya is 24. Check: in 8 years they are 32 and 16. ✓",
   "hint": "Let Leo's age be L and write both ages 8 years from now."
  },
  {
   "id": "cp7-022",
   "skill": "COMP.7.WP",
   "standard": "COMP.7.WP.2",
   "difficulty": 1,
   "type": "mc",
   "stem": "A $250 bike's price is raised by 20%. A month later the new price is lowered by 20%. What is the final price, in dollars?",
   "choices": [
    "250",
    "240",
    "200",
    "260"
   ],
   "answer": 1,
   "why": [
    "Up 20% then down 20% does not cancel: the 20% decrease is taken from a BIGGER price.",
    null,
    "You took off 20% twice. The first change was an increase.",
    "You took 20% of $200 instead of 20% of $300: 300 − 40 = 260. The decrease is 20% of the NEW price, $300."
   ],
   "explain": "Strategy: use multipliers. +20% means × 1.2 and −20% means × 0.8. 250 × 1.2 = 300, then 300 × 0.8 = 240. (Overall × 0.96, a 4% drop.)",
   "hint": "Do one step at a time. What is the price after the raise?"
  },
  {
   "id": "cp7-023",
   "skill": "COMP.7.WP",
   "standard": "COMP.7.WP.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Rina's mean (average) score on 5 tests is 84. After her 6th test, her mean is 86. What did she score on the 6th test? Enter your answer as a number.",
   "answer": "96",
   "explain": "Strategy: work with totals, not averages. 5 tests × 84 = 420 points. 6 tests × 86 = 516 points. The 6th test added 516 − 420 = 96.",
   "hint": "Turn each mean into a total."
  },
  {
   "id": "cp7-024",
   "skill": "COMP.7.WP",
   "standard": "COMP.7.WP.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Pipe A fills a tank in 6 hours and pipe B fills it in 3 hours. A drain empties the full tank in 4 hours. If the tank starts empty and both pipes and the drain are all open, how many hours does it take to fill the tank? Enter your answer as a number.",
   "answer": "4",
   "explain": "Strategy: add rates (tanks per hour). A: {{1/6}}, B: {{1/3}}, drain: −{{1/4}}. Together: {{2/12}} + {{4/12}} − {{3/12}} = {{3/12}} = {{1/4}} tank per hour, so it takes 4 hours.",
   "hint": "How much of the tank does each pipe fill (or drain) in ONE hour?"
  },
  {
   "id": "cp7-025",
   "skill": "COMP.7.WP",
   "standard": "COMP.7.WP.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "A 30-liter jug of punch is 20% juice and the rest water. How many liters of pure juice must be added so that the punch becomes 40% juice? Enter your answer as a number.",
   "answer": "10",
   "explain": "Strategy: track the part that changes. Juice now: 20% of 30 = 6 L. Add x liters of juice: (6 + x)/(30 + x) = 40%. Water stays 24 L, and water must be 60% of the new total, so the new total is 24 ÷ 0.6 = 40 L. Add 40 − 30 = 10 L.",
   "hint": "The amount of water never changes. What fraction of the new mix is water?"
  },
  {
   "id": "cp7-026",
   "skill": "COMP.7.WP",
   "standard": "COMP.7.WP.2",
   "difficulty": 2,
   "type": "mc",
   "stem": "Seven positive whole numbers have a mean of 12. What is the greatest possible value of their median?",
   "choices": [
    "20",
    "12",
    "21",
    "27"
   ],
   "answer": 0,
   "why": [
    null,
    "The median does not have to equal the mean. Make the small numbers tiny to free up room.",
    "84 ÷ 4 = 21 forgets that the three smallest numbers must still be at least 1 each.",
    "You let only the median and the numbers below it count. The three numbers ABOVE the median must be at least as big as the median."
   ],
   "explain": "Strategy: push the extremes. The total is 7 × 12 = 84. In order, the median is the 4th number. Make the three smallest as small as possible (1, 1, 1). The 4th, 5th, 6th and 7th numbers are all at least the median m, so 3 + 4m ≤ 84, m ≤ 20.25, so m ≤ 20. Example: 1, 1, 1, 20, 20, 20, 21 has sum 84 and median 20.",
   "hint": "The median is the middle (4th) number. Which numbers can you make small?"
  },
  {
   "id": "cp7-027",
   "skill": "COMP.7.WP",
   "standard": "COMP.7.WP.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "In a band, the ratio of boys to girls is 3 : 5. After 6 more boys join, the ratio becomes 3 : 4. How many students were in the band at first? Enter your answer as a number.",
   "answer": "64",
   "explain": "Strategy: use a unit (parts). At first: 3k boys and 5k girls. After: (3k + 6) : 5k = 3 : 4, so 4(3k + 6) = 15k, 12k + 24 = 15k, k = 8. At first there were 24 boys + 40 girls = 64 students. Check: 30 : 40 = 3 : 4. ✓",
   "hint": "The number of girls stays the same. Call one 'part' k."
  },
  {
   "id": "cp7-028",
   "skill": "COMP.7.WP",
   "standard": "COMP.7.WP.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Ana and Ben can paint a fence together in 6 hours. One day Ana paints alone for 4 hours, then Ben finishes the job alone in 9 more hours. How many hours would Ana take to paint the whole fence alone? Enter your answer as a number.",
   "answer": "10",
   "explain": "Strategy: use rates and regroup. Let Ana paint a fence per hour and Ben b fence per hour. Together: a + b = {{1/6}}. Also 4a + 9b = 1. Write 4a + 9b = 4(a + b) + 5b = {{4/6}} + 5b = 1, so 5b = {{1/3}} and b = {{1/15}}. Then a = {{1/6}} − {{1/15}} = {{1/10}}. Ana alone takes 10 hours.",
   "hint": "Rewrite 4a + 9b as 4(a + b) + 5b."
  },
  {
   "id": "cp7-029",
   "skill": "COMP.7.WP",
   "standard": "COMP.7.WP.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A mom and her three children have ages that add up to 64. The three children all have different ages. Six years ago, the sum of the ages of everyone who was alive then was 42. How old is the youngest child now? Enter your answer as a number.",
   "answer": "4",
   "explain": "Strategy: find the 'missing years'. If all four people had been alive 6 years ago, the sum would have dropped by 4 × 6 = 24, to 40. It only dropped to 42, which is 2 too many. Could two children have been unborn? Then mom and one child lost 12 years, so the two youngest would add to 64 − 12 − 42 = 10 while both are under 6 and different — impossible (5 + 4 = 9 at most). Three unborn is impossible too. So exactly the youngest child was not yet born: the mom and two older kids lost 18 years, so the youngest's age y satisfies 64 − 18 − y = 42, giving y = 4. (4 < 6, so the youngest really was not born yet. ✓)",
   "hint": "If everyone had been alive six years ago, what would the sum have been?"
  },
  {
   "id": "cp7-030",
   "skill": "COMP.7.WP",
   "standard": "COMP.7.WP.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "In a club, 60% of the members are girls. 25% of the girls and 50% of the boys play chess. If 12 new boys who all play chess joined, exactly half of the club would play chess. How many members does the club have now? Enter your answer as a number.",
   "answer": "40",
   "explain": "Strategy: work with percents of n. Chess players now: 25% of 60% = 15% plus 50% of 40% = 20%, so 35% of n. After 12 chess-playing boys join: 0.35n + 12 = half of (n + 12) = 0.5n + 6. So 0.15n = 6 and n = 40. Check: 24 girls (6 chess), 16 boys (8 chess); 14 + 12 = 26, which is half of 52. ✓",
   "hint": "What percent of the whole club plays chess right now?"
  },
  {
   "id": "cp7-031",
   "skill": "COMP.7.LG",
   "standard": "COMP.7.LG.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Fill the 4×4 grid so that every row, every column and each of the four 2×2 corner boxes contains 1, 2, 3 and 4 exactly once. What number goes in the square marked ?<table class=\"data\"><tr><td>1</td><td>&nbsp;</td><td>&nbsp;</td><td>4</td></tr><tr><td>&nbsp;</td><td>4</td><td>1</td><td>&nbsp;</td></tr><tr><td>2</td><td>&nbsp;</td><td>&nbsp;</td><td>3</td></tr><tr><td>?</td><td>3</td><td>2</td><td>&nbsp;</td></tr></table>Enter your answer as a number.",
   "answer": "4",
   "explain": "Strategy: find a forced square. The bottom row already has 3 and 2, so ? is 1 or 4. The first column already has 1 (top), so ? cannot be 1. Therefore ? = 4. (The full solution is 1 2 3 4 / 3 4 1 2 / 2 1 4 3 / 4 3 2 1.)",
   "hint": "Look at the row and the column that the ? sits in."
  },
  {
   "id": "cp7-032",
   "skill": "COMP.7.LG",
   "standard": "COMP.7.LG.1",
   "difficulty": 1,
   "type": "mc",
   "stem": "One of Ada, Bo and Cy ate the last cookie. Ada says, “Bo did it.” Bo says, “I didn't do it.” Cy says, “I didn't do it.” Exactly ONE of them is telling the truth. Who ate the cookie?",
   "choices": [
    "Ada",
    "Bo",
    "It can't be determined",
    "Cy"
   ],
   "answer": 3,
   "why": [
    "If Ada did it, then Bo and Cy are BOTH telling the truth. That is two truths, not one.",
    "If Bo did it, then Ada and Cy are both telling the truth. That is two truths.",
    "Test each person as the culprit: exactly one case gives exactly one true statement.",
    null
   ],
   "explain": "Strategy: test every case. If Ada did it: Ada false, Bo true, Cy true (2 truths). If Bo did it: Ada true, Bo false, Cy true (2 truths). If Cy did it: Ada false, Bo true, Cy false (1 truth). ✓ So Cy ate it.",
   "hint": "Try each person as the culprit and count the true statements."
  },
  {
   "id": "cp7-033",
   "skill": "COMP.7.LG",
   "standard": "COMP.7.LG.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Five friends ran a race with no ties. Cy finished ahead of Ava. Ben finished right after Ava. Eli finished right before Cy. Dot did not finish first, and Dot finished ahead of Ben. In what place did Ava finish? Enter your answer as a number (1 = first).",
   "answer": "4",
   "explain": "Strategy: build blocks. 'Eli right before Cy' makes a block E-C, and 'Ben right after Ava' makes a block A-B. Cy is ahead of Ava, so E-C comes before A-B. Dot is ahead of Ben but not first, so Dot cannot be in front of E-C and cannot be last; Dot must go between the blocks: Eli, Cy, Dot, Ava, Ben. Ava is 4th.",
   "hint": "Glue together the people who finished right next to each other."
  },
  {
   "id": "cp7-034",
   "skill": "COMP.7.LG",
   "standard": "COMP.7.LG.1",
   "difficulty": 2,
   "type": "mc",
   "stem": "On an island, knights always tell the truth and knaves always lie. Four islanders A, B, C and D speak.<br>A: “Exactly one of us four is a knight.”<br>B: “Exactly two of us are knights.”<br>C: “Exactly three of us are knights.”<br>D: “All four of us are knaves.”<br>Who is a knight?",
   "choices": [
    "Only B",
    "A and D",
    "Nobody",
    "Only A"
   ],
   "answer": 3,
   "why": [
    "If only B were a knight, there would be exactly ONE knight, so B's statement would be false.",
    "D can never be a knight: a knight who says 'we are all knaves' would be calling himself a knave.",
    "If nobody were a knight, D's statement would be TRUE, but D would be a knave. Knaves cannot say true things.",
    null
   ],
   "explain": "Strategy: the statements contradict each other, so at most one is true, meaning at most one knight. Zero knights is impossible (then D would be telling the truth). So there is exactly one knight, and the only statement that says so is A's. A is the knight; B, C, D are knaves, and their statements are indeed false. ✓",
   "hint": "At most one of these statements can be true. Why?"
  },
  {
   "id": "cp7-035",
   "skill": "COMP.7.LG",
   "standard": "COMP.7.LG.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Fill the grid so that each row and each column contains 1, 2, 3 and 4 exactly once (there are no box rules). What is the sum of the four numbers on the diagonal from the top-left corner to the bottom-right corner?<table class=\"data\"><tr><td>2</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td>2</td><td>1</td></tr><tr><td>&nbsp;</td><td>1</td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>3</td></tr></table>Enter your answer as a number.",
   "answer": "12",
   "explain": "Strategy: chase forced squares. Top-right: column 4 has 1 and 3, and row 1 has 2, so it is 4. Row 1 still needs 1 and 3; column 2 already has a 1, so row 1 reads 2 3 1 4. Row 2 needs 3 and 4 in its first two squares; column 2 now has a 3, so row 2 is 3 4 2 1. Column 4 is missing 2, so row 3 ends in 2; row 3 then needs 3 and 4, and column 1 already has 3, so row 3 is 4 1 3 2. Row 4 takes what each column is missing. The unique grid:<br>2 3 1 4 / 3 4 2 1 / 4 1 3 2 / 1 2 4 3.<br>Diagonal: 2 + 4 + 3 + 3 = 12.",
   "hint": "Find a row or column with two numbers already placed and see what is missing."
  },
  {
   "id": "cp7-036",
   "skill": "COMP.7.LG",
   "standard": "COMP.7.LG.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "N is a two-digit number. Exactly three of these four statements are true:<br>(1) N is a multiple of 4.<br>(2) N is a perfect square.<br>(3) N is odd.<br>(4) N is a multiple of 7.<br>What is N? Enter your answer as a number.",
   "answer": "49",
   "explain": "Strategy: find the statements that cannot both be true. (1) and (3) contradict each other (a multiple of 4 is even), so exactly one of them is false, and (2) and (4) are both true. N is a two-digit perfect square that is a multiple of 7, so N = 49. Then (3) is true and (1) is false: exactly three true. ✓",
   "hint": "Two of the statements can never be true together. Which ones?"
  },
  {
   "id": "cp7-037",
   "skill": "COMP.7.LG",
   "standard": "COMP.7.LG.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Six lockers in a row are numbered 1 to 6. Fay, Gus, Hal, Ivy, Jo and Kim each get one. Hal's number is twice Ivy's. Ivy's number is odd. Kim's number is one more than Gus's. Fay's locker is at one end of the row. Jo's number is greater than Hal's. Gus's locker is not next to Hal's. What is Kim's locker number? Enter your answer as a number.",
   "answer": "5",
   "explain": "Strategy: start with the most restrictive clue. Ivy is odd and Hal = 2 × Ivy ≤ 6, so (Ivy, Hal) = (1, 2) or (3, 6). Jo > Hal rules out Hal = 6, so Ivy = 1 and Hal = 2. Fay is at an end, and locker 1 is taken, so Fay = 6. Left: 3, 4, 5 for Gus, Kim, Jo with Kim = Gus + 1. Gus is not next to Hal (2), so Gus ≠ 3. Then Gus = 4, Kim = 5, Jo = 3.",
   "hint": "Which clue has the fewest possibilities? Start there."
  },
  {
   "id": "cp7-038",
   "skill": "COMP.7.LG",
   "standard": "COMP.7.LG.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A board shows seven statements:<br>Statement 1: “At most 1 of these seven statements is true.”<br>Statement 2: “At most 2 of these seven statements are true.”<br>…and so on, up to…<br>Statement 7: “At most 7 of these seven statements are true.”<br>How many of the seven statements are true? Enter your answer as a number.",
   "answer": "4",
   "explain": "Strategy: let T be the number of true statements and test consistency. Statement k is true exactly when T ≤ k, so statements T, T + 1, …, 7 are true and 1, …, T − 1 are false. That makes 8 − T true statements. We need 8 − T = T, so T = 4. Check: statements 4, 5, 6, 7 are true (4 ≤ 4, 5, 6, 7) and 1, 2, 3 are false (4 is not ≤ 3). ✓",
   "hint": "If T statements are true, which ones are they? Count them in terms of T."
  },
  {
   "id": "cp7-039",
   "skill": "COMP.7.LG",
   "standard": "COMP.7.LG.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Fill the 4×4 grid so that every row, every column and each of the four 2×2 corner boxes contains 1, 2, 3 and 4 exactly once. Only four numbers are given. What is the PRODUCT of the four numbers in the corner squares of the finished grid?<table class=\"data\"><tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>2</td></tr><tr><td>&nbsp;</td><td>3</td><td>&nbsp;</td><td>&nbsp;</td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td>1</td><td>&nbsp;</td></tr><tr><td>4</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr></table>Enter your answer as a number.",
   "answer": "24",
   "explain": "Strategy: chase what each box still needs. The top-left box needs 1, 2, 4. Row 1 already has a 2, so the box's 2 goes in row 2, column 1. Column 1 has a 4 at the bottom, so row 1 starts 1, 4, and row 1 is 1 4 3 2. The top-right box needs 1 and 4 in row 2; column 3 already has a 1, so row 2 is 2 3 4 1. Column 1 is missing 3, so row 3 starts with 3. The bottom-left box needs 1 and 2 in column 2; row 3 already has a 1, so row 3 is 3 2 1 4 and row 4 is 4 1 2 3. The only solution:<br>1 4 3 2 / 2 3 4 1 / 3 2 1 4 / 4 1 2 3.<br>Corners: 1 × 2 × 4 × 3 = 24.",
   "hint": "If you get stuck, pick a square with two options, try one, and see if it leads to a contradiction."
  },
  {
   "id": "cp7-040",
   "skill": "COMP.7.LG",
   "standard": "COMP.7.LG.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Ten people sit around a round table. Each is either a knight (always tells the truth) or a knave (always lies). Every one of them says, “Both of my neighbors are knaves.” What is the SMALLEST possible number of knights at the table? Enter your answer as a number.",
   "answer": "4",
   "explain": "Strategy: turn the statements into seating rules. A knight's statement is true, so no two knights sit together. A knave's statement is false, so every knave has at least one knight neighbor. So you can never have three knaves in a row. Around 10 seats, each knight 'covers' itself and at most one knave on each side, i.e. at most 3 seats, so you need at least 10 ÷ 3, i.e. 4 knights. Four works: K N N K N N K N K N.",
   "hint": "What does each statement tell you about a knight's neighbors? About a knave's neighbors?"
  },
  {
   "id": "cp7-041",
   "skill": "COMP.7.CT",
   "standard": "COMP.7.CT.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "A 4×4×4 cube is painted on all six faces and then cut into 64 small unit cubes. How many of the small cubes have paint on exactly TWO faces? Enter your answer as a number.",
   "answer": "24",
   "explain": "Strategy: sort by location. Cubes with exactly 2 painted faces lie on the edges but not at the corners. Each of the 12 edges has 4 − 2 = 2 such cubes: 12 × 2 = 24.",
   "hint": "Where on the big cube are the cubes with two painted faces?"
  },
  {
   "id": "cp7-042",
   "skill": "COMP.7.CT",
   "standard": "COMP.7.CT.2",
   "difficulty": 1,
   "type": "mc",
   "stem": "Two fair six-sided dice are rolled. What is the probability that the sum of the two numbers is a prime number?",
   "choices": [
    "{{7/18}}",
    "{{19/36}}",
    "{{5/12}}",
    "{{1/2}}"
   ],
   "answer": 2,
   "why": [
    "That is 14/36: you forgot that 2 (a 1 and a 1) is prime.",
    "That counts 9 as a prime, but 9 = 3 × 3.",
    null,
    "Primes and non-primes are not equally likely. Count the 36 outcomes."
   ],
   "explain": "Strategy: count outcomes in a table. Prime sums possible: 2, 3, 5, 7, 11. Ways: 2 → 1, 3 → 2, 5 → 4, 7 → 6, 11 → 2. Total 15 of 36, so the probability is 15/36 = 5/12.",
   "hint": "List which sums from 2 to 12 are prime and count the ways to roll each."
  },
  {
   "id": "cp7-043",
   "skill": "COMP.7.CT",
   "standard": "COMP.7.CT.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "How many three-digit numbers have all digits odd and all digits different? Enter your answer as a number.",
   "answer": "60",
   "explain": "Strategy: multiplication principle. Odd digits: 1, 3, 5, 7, 9. Hundreds: 5 choices, tens: 4 left, ones: 3 left. 5 × 4 × 3 = 60.",
   "hint": "Fill the places one at a time and count the choices left."
  },
  {
   "id": "cp7-044",
   "skill": "COMP.7.CT",
   "standard": "COMP.7.CT.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "How many four-digit numbers have digits that add up to 5? Enter your answer as a number.",
   "answer": "35",
   "explain": "Strategy: organized list by the first digit. First digit 5: 5000 (1). First digit 4: the other three digits sum to 1 (3 ways). First 3: sum 2 (6 ways). First 2: sum 3 (10 ways). First 1: sum 4 (15 ways). Total 1 + 3 + 6 + 10 + 15 = 35.",
   "hint": "Fix the first digit (it can't be 0) and count how the rest can add up."
  },
  {
   "id": "cp7-045",
   "skill": "COMP.7.CT",
   "standard": "COMP.7.CT.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "A card is drawn at random from 30 cards numbered 1 to 30. What is the probability that its number is prime OR a multiple of 4? Enter your answer as a fraction in lowest terms.",
   "answer": "17/30",
   "explain": "Strategy: count each group and check for overlap. Primes up to 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 (10). Multiples of 4: 4, 8, …, 28 (7). No number is in both (a multiple of 4 isn't prime). 17 cards, probability 17/30.",
   "hint": "Count primes and multiples of 4 separately. Can a number be both?"
  },
  {
   "id": "cp7-046",
   "skill": "COMP.7.CT",
   "standard": "COMP.7.CT.1",
   "difficulty": 2,
   "type": "mc",
   "stem": "A 3 × 4 × 5 rectangular block is painted on the outside and cut into 60 unit cubes. How many unit cubes have NO paint at all?",
   "choices": [
    "6",
    "24",
    "22",
    "60"
   ],
   "answer": 0,
   "why": [
    null,
    "You subtracted 1 from each dimension, but a layer comes off BOTH sides: subtract 2.",
    "22 is the number of cubes with exactly ONE painted face.",
    "60 is all the cubes. The outside cubes all have some paint."
   ],
   "explain": "Strategy: peel off the outer layer. The unpainted cubes form an inner block (3 − 2) × (4 − 2) × (5 − 2) = 1 × 2 × 3 = 6.",
   "hint": "Remove the painted outer layer from both sides of each dimension."
  },
  {
   "id": "cp7-047",
   "skill": "COMP.7.CT",
   "standard": "COMP.7.CT.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Two different cards are drawn at random from eight cards numbered 1 through 8. What is the probability that the product of the two numbers is even? Enter your answer as a fraction in lowest terms.",
   "answer": "11/14",
   "explain": "Strategy: count the complement. The product is odd only when both cards are odd. Pairs of odd cards: choose 2 of {1, 3, 5, 7} = 6. All pairs: choose 2 of 8 = 28. P(odd) = 6/28 = 3/14, so P(even) = 1 − 3/14 = 11/14.",
   "hint": "It is easier to count when the product is ODD."
  },
  {
   "id": "cp7-048",
   "skill": "COMP.7.CT",
   "standard": "COMP.7.CT.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "On a grid of streets, you walk from corner (0, 0) to corner (4, 3), each block going either 1 unit right (east) or 1 unit up (north). The corner (2, 1) is closed for construction, so you cannot pass through it. How many different routes are there? Enter your answer as a number.",
   "answer": "17",
   "explain": "Strategy: count all, then subtract the bad ones. All routes: choose which 3 of the 7 blocks go up: C(7, 3) = 35. Routes through (2, 1): to get there, choose 1 up among 3 blocks (3 ways); from there to (4, 3), choose 2 ups among 4 blocks (6 ways): 3 × 6 = 18. Good routes: 35 − 18 = 17.",
   "hint": "Count every route, then count the routes that DO pass through (2, 1)."
  },
  {
   "id": "cp7-049",
   "skill": "COMP.7.CT",
   "standard": "COMP.7.CT.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A 5×5×5 cube is painted on the outside and cut into 125 unit cubes. One small cube is picked at random and rolled like a die. What is the probability that the face landing on top is painted? Enter your answer as a fraction in lowest terms.",
   "answer": "1/5",
   "explain": "Strategy: count faces, not cubes. Every small face is equally likely to end up on top. There are 125 × 6 = 750 small faces in all. The painted ones are exactly the outside of the big cube: 6 × 25 = 150. Probability = 150/750 = 1/5.",
   "hint": "Every face of every small cube is equally likely to end up on top. How many small faces are painted?"
  },
  {
   "id": "cp7-050",
   "skill": "COMP.7.CT",
   "standard": "COMP.7.CT.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "How many ways can you choose 3 numbers from 1, 2, 3, …, 20 so that no two of the chosen numbers are consecutive? (The order you choose them in does not matter.) Enter your answer as a number.",
   "answer": "816",
   "explain": "Strategy: transform into an easier count. If a < b < c with gaps of at least 2, then a, b − 1, c − 2 are three DIFFERENT numbers from 1 to 18, and every choice from 1–18 turns back into a valid choice. So the answer is C(18, 3) = 18 × 17 × 16 ÷ 6 = 816.",
   "hint": "Try squeezing the chosen numbers together: subtract 0 from the smallest, 1 from the middle, 2 from the largest."
  },
  {
   "id": "cp7-051",
   "skill": "COMP.7.GE",
   "standard": "COMP.7.GE.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "A right triangle has legs 9 cm and 12 cm. How long is its hypotenuse, in cm? Enter your answer as a number.",
   "answer": "15",
   "explain": "Strategy: Pythagorean theorem. 9² + 12² = 81 + 144 = 225 = 15². (It is the 3-4-5 triangle scaled by 3.)",
   "hint": "a² + b² = c²."
  },
  {
   "id": "cp7-052",
   "skill": "COMP.7.GE",
   "standard": "COMP.7.GE.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "A 3×3×3 cube is cut into 27 unit cubes. The total surface area of all the small cubes is how many times the surface area of the big cube? Enter your answer as a number.",
   "answer": "3",
   "explain": "Strategy: compare totals. Big cube: 6 faces × 9 = 54 square units. Small cubes: 27 × 6 = 162 square units. 162 ÷ 54 = 3.",
   "hint": "Find both surface areas in square units."
  },
  {
   "id": "cp7-053",
   "skill": "COMP.7.GE",
   "standard": "COMP.7.GE.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "The angles of a triangle are in the ratio 2 : 3 : 7. How many degrees is the largest angle? Enter your answer as a number.",
   "answer": "105",
   "explain": "Strategy: parts. 2 + 3 + 7 = 12 parts make 180°, so 1 part = 15°. The largest angle is 7 × 15° = 105°.",
   "hint": "The three angles add to 180°."
  },
  {
   "id": "cp7-054",
   "skill": "COMP.7.GE",
   "standard": "COMP.7.GE.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "A 25-foot ladder leans against a wall with its foot 7 feet from the wall. The top slides 4 feet down the wall. How many feet does the foot of the ladder slide away from the wall? Enter your answer as a number.",
   "answer": "8",
   "explain": "Strategy: Pythagorean theorem twice. At first the top is √(25² − 7²) = √576 = 24 ft high. After sliding it is 20 ft high, so the foot is √(25² − 20²) = √225 = 15 ft out. It moved 15 − 7 = 8 feet. (Not 4!)",
   "hint": "Find the height of the top before and after, then the new distance of the foot."
  },
  {
   "id": "cp7-055",
   "skill": "COMP.7.GE",
   "standard": "COMP.7.GE.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "A can (cylinder) is 7 cm tall and its distance all the way around (circumference) is 24 cm. An ant walks on the outside from point A on the bottom rim to point B on the top rim directly above A, going around the can exactly once. What is the length of the shortest such path, in cm?<br><svg viewBox=\"0 0 120 130\" width=\"110\"><ellipse cx=\"60\" cy=\"20\" rx=\"40\" ry=\"10\" fill=\"none\" stroke=\"black\"/><path d=\"M20 20 V110 M100 20 V110\" stroke=\"black\"/><path d=\"M20 110 A40 10 0 0 0 100 110\" fill=\"none\" stroke=\"black\"/><path d=\"M20 110 A40 10 0 0 1 100 110\" fill=\"none\" stroke=\"black\" stroke-dasharray=\"3 3\"/><circle cx=\"60\" cy=\"120\" r=\"2.5\"/><text x=\"64\" y=\"128\" font-size=\"10\">A</text><circle cx=\"60\" cy=\"30\" r=\"2.5\"/><text x=\"64\" y=\"40\" font-size=\"10\">B</text><text x=\"104\" y=\"68\" font-size=\"10\">7</text></svg><br>Enter your answer as a number.",
   "answer": "25",
   "explain": "Strategy: unroll the surface. Cut the side of the can along line AB and flatten it into a rectangle 24 cm wide and 7 cm tall. Going around once means going from one bottom corner to the opposite top corner: a straight diagonal of length √(24² + 7²) = √625 = 25 cm.",
   "hint": "Unroll the can into a flat rectangle. What shape does the shortest path become?"
  },
  {
   "id": "cp7-056",
   "skill": "COMP.7.GE",
   "standard": "COMP.7.GE.1",
   "difficulty": 2,
   "type": "mc",
   "stem": "A square has a diagonal of length 10 cm. What is its area, in square cm?",
   "choices": [
    "100",
    "25",
    "50",
    "40"
   ],
   "answer": 2,
   "why": [
    "100 = 10 × 10 is the square built ON the diagonal; the actual square is half of that.",
    "25 would be the area if the SIDE were 5. The diagonal is longer than the side; the area is half of 10², not a quarter.",
    null,
    "40 would be the area if each side were about 6.3 cm. Use s² + s² = 10²."
   ],
   "explain": "Strategy: Pythagorean theorem (or rhombus area). If the side is s, then s² + s² = 10², so 2s² = 100 and the area s² = 50. Also: area of a square = (diagonal²) ÷ 2.",
   "hint": "The diagonal is the hypotenuse of a right triangle whose legs are two sides of the square."
  },
  {
   "id": "cp7-057",
   "skill": "COMP.7.GE",
   "standard": "COMP.7.GE.2",
   "difficulty": 2,
   "type": "mc",
   "stem": "A solid cube is sliced by ONE flat cut. The cut face (cross-section) is a polygon. What is the greatest number of sides this polygon can have?",
   "choices": [
    "4",
    "6",
    "5",
    "8"
   ],
   "answer": 1,
   "why": [
    "Squares and rectangles are possible, but a tilted cut can cross more faces.",
    null,
    "Pentagons are possible, but you can do better.",
    "Each side of the polygon lies on a different face of the cube, and a cube has only 6 faces."
   ],
   "explain": "Strategy: count faces. Each side of the cross-section is where the cut meets one face of the cube, and the cut can meet each face at most once, so there are at most 6 sides. A cut through the midpoints of six edges (perpendicular to a long diagonal) gives a regular hexagon, so 6 is possible.",
   "hint": "Each side of the cross-section lies on one face of the cube."
  },
  {
   "id": "cp7-058",
   "skill": "COMP.7.GE",
   "standard": "COMP.7.GE.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A right triangle has legs 15 and 20. The altitude from the right angle to the hypotenuse divides the hypotenuse into two pieces. How long is the LONGER piece? Enter your answer as a number.",
   "answer": "16",
   "explain": "Strategy: similar triangles. The hypotenuse is √(15² + 20²) = 25. The altitude is 15 × 20 ÷ 25 = 12 (area two ways). The piece next to the leg 20 is √(20² − 12²) = √256 = 16, and the other piece is 25 − 16 = 9. (Shortcut: leg² = piece × hypotenuse, so 20² = 25 × 16.)",
   "hint": "Find the hypotenuse, then the altitude using area two ways."
  },
  {
   "id": "cp7-059",
   "skill": "COMP.7.GE",
   "standard": "COMP.7.GE.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A 4×4×4 cube is built from 64 unit cubes. A straight square tunnel 2 units by 2 units is cut through the exact center, from the front face to the back face, removing 16 unit cubes. What is the total surface area of the remaining solid, inside and out, in square units? Enter your answer as a number.",
   "answer": "120",
   "explain": "Strategy: track what is lost and what is gained. The original cube has 6 × 16 = 96. The tunnel removes a 2 × 2 hole from the front and from the back: −8. The tunnel's four inside walls are each 2 × 4: +32. Total: 96 − 8 + 32 = 120.",
   "hint": "Start from the original surface area. What disappears, and what new surface appears inside the tunnel?"
  },
  {
   "id": "cp7-060",
   "skill": "COMP.7.GE",
   "standard": "COMP.7.GE.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A closed box is 6 cm long, 5 cm wide and 3 cm tall. A spider crawls on the OUTSIDE of the box from corner A to the opposite corner B (the corner farthest from A). What is the length of the shortest possible path, in cm?<br><svg viewBox=\"0 0 170 110\" width=\"160\"><path d=\"M10 40 H120 V100 H10 Z M10 40 L40 15 H150 L120 40 M150 15 V75 L120 100\" fill=\"none\" stroke=\"black\"/><circle cx=\"10\" cy=\"100\" r=\"2.5\"/><text x=\"2\" y=\"96\" font-size=\"10\">A</text><circle cx=\"150\" cy=\"15\" r=\"2.5\"/><text x=\"153\" y=\"14\" font-size=\"10\">B</text><text x=\"60\" y=\"108\" font-size=\"10\">6</text><text x=\"138\" y=\"98\" font-size=\"10\">5</text><text x=\"0\" y=\"72\" font-size=\"10\">3</text></svg><br>Enter your answer as a number.",
   "answer": "10",
   "explain": "Strategy: unfold the box into a flat net; the shortest path is a straight line on the net. The path crosses two faces, and there are three ways to pair them. Unfolding gives a rectangle with sides (sum of two dimensions) and (the third):<br>(6 + 5) and 3: √(121 + 9) = √130 ≈ 11.4<br>(6 + 3) and 5: √(81 + 25) = √106 ≈ 10.3<br>(5 + 3) and 6: √(64 + 36) = √100 = 10<br>The shortest is 10 cm.",
   "hint": "Flatten two faces of the box into one rectangle. Try all three ways to do it."
  },
  {
   "id": "cp7-061",
   "skill": "COMP.7.PA",
   "standard": "COMP.7.PA.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "What is the ones (units) digit of 3<sup>2026</sup>? Enter your answer as a number.",
   "answer": "9",
   "explain": "Strategy: find the cycle. Units digits of 3, 3², 3³, 3⁴, … go 3, 9, 7, 1, 3, 9, 7, 1, … (cycle of 4). 2026 = 4 × 506 + 2, so 3<sup>2026</sup> ends like 3², in 9.",
   "hint": "Write the units digits of the first few powers of 3 and look for a repeat."
  },
  {
   "id": "cp7-062",
   "skill": "COMP.7.PA",
   "standard": "COMP.7.PA.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "The sequence 7, 11, 15, 19, … goes up by 4 each time. What is its 50th term? Enter your answer as a number.",
   "answer": "203",
   "explain": "Strategy: count the jumps. From the 1st term to the 50th term there are 49 jumps of 4: 7 + 49 × 4 = 7 + 196 = 203.",
   "hint": "How many steps of +4 do you take to get from term 1 to term 50?"
  },
  {
   "id": "cp7-063",
   "skill": "COMP.7.PA",
   "standard": "COMP.7.PA.1",
   "difficulty": 1,
   "type": "mc",
   "stem": "Today is Tuesday. What day of the week will it be 1000 days from today?",
   "choices": [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Sunday"
   ],
   "answer": 0,
   "why": [
    null,
    "That would need 1000 to be a multiple of 7. It is not: 1000 = 7 × 142 + 6.",
    "You moved forward 1 day; 1000 ÷ 7 leaves remainder 6, not 1.",
    "You moved 5 days forward. Recheck the remainder: 7 × 142 = 994, and 1000 − 994 = 6."
   ],
   "explain": "Strategy: use remainders for cycles. Days repeat every 7. 1000 = 7 × 142 + 6, so it is the same as 6 days after Tuesday, which is Monday (or 1 day before Tuesday).",
   "hint": "Only the remainder of 1000 ÷ 7 matters."
  },
  {
   "id": "cp7-064",
   "skill": "COMP.7.PA",
   "standard": "COMP.7.PA.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Find the sum 1 + 4 + 7 + 10 + … + 100. Enter your answer as a number.",
   "answer": "1717",
   "explain": "Strategy: pair first and last (Gauss's trick). The terms are 1 + 3k up to 100, so there are (100 − 1) ÷ 3 + 1 = 34 terms. Pair 1 + 100 = 101, 4 + 97 = 101, …: 17 pairs × 101 = 1717.",
   "hint": "How many terms are there? Then pair the first with the last."
  },
  {
   "id": "cp7-065",
   "skill": "COMP.7.PA",
   "standard": "COMP.7.PA.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "The sequence 1, 2, 3, 4, 5, 4, 3, 2, 1, 2, 3, 4, 5, 4, 3, 2, 1, 2, … keeps going up to 5 and back down to 1. What is the sum of the first 100 terms? Enter your answer as a number.",
   "answer": "298",
   "explain": "Strategy: find the repeating block. The block 1, 2, 3, 4, 5, 4, 3, 2 (8 terms, sum 24) repeats. 100 = 8 × 12 + 4, so the sum is 12 × 24 + (1 + 2 + 3 + 4) = 288 + 10 = 298.",
   "hint": "Find the shortest block that repeats. Careful: 1 is not repeated at the turn."
  },
  {
   "id": "cp7-066",
   "skill": "COMP.7.PA",
   "standard": "COMP.7.PA.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "In a sequence of positive whole numbers, every term after the second is the sum of the two terms before it. The 6th term is 47 and the 8th term is 123. What is the 1st term? Enter your answer as a number.",
   "answer": "4",
   "explain": "Strategy: work backwards. The 7th term is 123 − 47 = 76 (since 6th + 7th = 8th). Then 5th = 7th − 6th = 76 − 47 = 29, 4th = 47 − 29 = 18, 3rd = 29 − 18 = 11, 2nd = 18 − 11 = 7, 1st = 11 − 7 = 4. Check: 4, 7, 11, 18, 29, 47, 76, 123. ✓",
   "hint": "Find the 7th term first, then keep subtracting backwards."
  },
  {
   "id": "cp7-067",
   "skill": "COMP.7.PA",
   "standard": "COMP.7.PA.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "What is the ones digit of 2<sup>2026</sup> + 3<sup>2026</sup>? Enter your answer as a number.",
   "answer": "3",
   "explain": "Strategy: cycles of units digits. Powers of 2 end in 2, 4, 8, 6 (repeat); powers of 3 end in 3, 9, 7, 1 (repeat). 2026 leaves remainder 2 when divided by 4, so 2<sup>2026</sup> ends in 4 and 3<sup>2026</sup> ends in 9. 4 + 9 = 13, which ends in 3.",
   "hint": "Both cycles have length 4. Where does 2026 land?"
  },
  {
   "id": "cp7-068",
   "skill": "COMP.7.PA",
   "standard": "COMP.7.PA.2",
   "difficulty": 2,
   "type": "mc",
   "stem": "How many terms of the sequence 5, 12, 19, 26, … are less than 1000?",
   "choices": [
    "142",
    "143",
    "144",
    "995"
   ],
   "answer": 1,
   "why": [
    "You counted the jumps (142), not the terms. Add 1 for the starting term 5.",
    null,
    "The 144th term is 5 + 143 × 7 = 1006, which is more than 1000.",
    "995 = 1000 − 5 is a distance along the number line, not a count of terms. Divide by the step, 7."
   ],
   "explain": "Strategy: nth-term formula. The terms are 5 + 7k for k = 0, 1, 2, …. We need 5 + 7k < 1000, so 7k < 995, k ≤ 142 (7 × 142 = 994; the term is 999). k runs from 0 to 142: that is 143 terms.",
   "hint": "Write the general term as 5 + 7k and remember k starts at 0."
  },
  {
   "id": "cp7-069",
   "skill": "COMP.7.PA",
   "standard": "COMP.7.PA.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "What are the last two digits of 7<sup>2026</sup>? Enter the two-digit number formed by them (for example, if the number ended in …07, you would enter 7).",
   "answer": "49",
   "explain": "Strategy: look for a power that ends in 01. 7² = 49, 7³ = 343 (ends 43), 7⁴ = 2401 (ends 01). Since 7⁴ ends in 01, multiplying by 7⁴ never changes the last two digits, so the last two digits cycle every 4: 07, 49, 43, 01. 2026 = 4 × 506 + 2, so 7<sup>2026</sup> ends like 7², in 49.",
   "hint": "Compute 7², 7³, 7⁴ and watch the last two digits."
  },
  {
   "id": "cp7-070",
   "skill": "COMP.7.PA",
   "standard": "COMP.7.PA.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A sequence starts a<sub>1</sub> = 3, and each next term is found by the rule a<sub>next</sub> = 1 ÷ (1 − a<sub>previous</sub>). Find the sum of the first 2026 terms. Enter your answer as a fraction in lowest terms.",
   "answer": "4281/2",
   "explain": "Strategy: compute a few terms and find the cycle. a<sub>1</sub> = 3, a<sub>2</sub> = 1 ÷ (1 − 3) = −{{1/2}}, a<sub>3</sub> = 1 ÷ (1 + {{1/2}}) = {{2/3}}, a<sub>4</sub> = 1 ÷ (1 − {{2/3}}) = 3. It repeats every 3 terms, and each block sums to 3 − {{1/2}} + {{2/3}} = {{19/6}}. 2026 = 3 × 675 + 1, so the sum is 675 × {{19/6}} + 3 = {{4275/2}} + 3 = {{4281/2}}.",
   "hint": "Compute the first four terms. Do you notice anything?"
  }
 ]
});
