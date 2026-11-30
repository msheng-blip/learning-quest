KIDS_BANK.register({
 "subject": "comp",
 "grade": 6,
 "benchmarks": {
  "COMP.6.AR.1": "Grouping, canceling and distributive shortcuts",
  "COMP.6.AR.2": "Defined (made-up) operations",
  "COMP.6.AR.3": "Clever sums, estimation and comparing numbers",
  "COMP.6.NT.1": "Digits, place value and cryptarithms",
  "COMP.6.NT.2": "Divisibility, primes and digit-placement grids",
  "COMP.6.NT.3": "Remainders and cycles with very large numbers",
  "COMP.6.WP.1": "Rates, work with extra workers, and motion",
  "COMP.6.WP.2": "Two kinds, ages and averages",
  "COMP.6.WP.3": "Money deals, working backwards and optimization",
  "COMP.6.LG.1": "Truth-tellers, liars and 'exactly one is true'",
  "COMP.6.LG.2": "Ordering, grids, days and tournament tables",
  "COMP.6.CT.1": "Painted cubes and 3-D counting",
  "COMP.6.CT.2": "Counting multiples, numbers and page digits",
  "COMP.6.CT.3": "Arrangements, handshakes and probability",
  "COMP.6.GE.1": "Area and perimeter of irregular right-angled figures",
  "COMP.6.GE.2": "Cube nets, folding and solids",
  "COMP.6.GE.3": "Angles, segments, clocks and counting figures",
  "COMP.6.PA.1": "Repeating cycles: beads, days, digits, last digits",
  "COMP.6.PA.2": "Growing patterns and number sequences"
 },
 "skills": [
  {
   "id": "COMP.6.AR",
   "strand": "Clever arithmetic",
   "name": "Clever shortcuts & made-up operations",
   "desc": "Use grouping, the distributive property, canceling, defined operations, clever sums and estimation to compute quickly."
  },
  {
   "id": "COMP.6.NT",
   "strand": "Number puzzles",
   "name": "Digits, primes & remainders",
   "desc": "Solve digit puzzles and cryptarithms, use divisibility and primes, and find remainders of very large numbers using cycles."
  },
  {
   "id": "COMP.6.WP",
   "strand": "Word problems",
   "name": "Rates, two-kinds & backwards",
   "desc": "Solve multi-step contest word problems: work and rates with extra workers, motion, ages, averages, deals and working backwards."
  },
  {
   "id": "COMP.6.LG",
   "strand": "Logic",
   "name": "Logic with many clues",
   "desc": "Untangle truth-teller puzzles, 'exactly one is true' statements, ordering and grid clues, and tournament tables."
  },
  {
   "id": "COMP.6.CT",
   "strand": "Counting",
   "name": "Painted cubes, multiples & arrangements",
   "desc": "Count painted unit cubes, multiples in a range, page digits, arrangements with restrictions, and simple probability."
  },
  {
   "id": "COMP.6.GE",
   "strand": "Geometry & spatial",
   "name": "Irregular area, nets & angles",
   "desc": "Find area and perimeter of right-angled figures, fold cube nets, count squares, and reason about angles and segments."
  },
  {
   "id": "COMP.6.PA",
   "strand": "Patterns & sequences",
   "name": "Cycles & growing patterns",
   "desc": "Use repeating cycles (beads, days, last digits, decimals) and growing patterns to find far-away terms."
  }
 ],
 "lessons": [
  {
   "skill": "COMP.6.AR",
   "title": "Compute Like a Contest Champion",
   "bigIdea": "Before you grind through arithmetic, look for structure: common factors, pairs that cancel, and patterns that make hard sums easy.",
   "html": "<p>Contest arithmetic problems are designed so that brute-force calculating is slow and risky, but there is almost always a <b>clever shortcut</b>. Your first job is to <i>look</i> before you calculate.</p><div class='callout'>Ask: Is something repeated? Do things cancel? Can I pair numbers up? Can I round?</div><p><b>Shortcut toolbox:</b></p><ul><li><b>Common factor:</b> 37 × 6 + 63 × 6 = (37 + 63) × 6 = 600.</li><li><b>Near neighbors:</b> 2025 × 2025 − 2024 × 2026: write both as 2024 × 2025 plus a little, and the big parts cancel.</li><li><b>Telescoping:</b> in {{1/2}} × {{2/3}} × {{3/4}} … each top cancels the bottom before it.</li><li><b>Pairing:</b> group a long list into pairs or blocks that each give the same value.</li><li><b>Made-up operations:</b> a ◊ b is just a rule. Copy it exactly, replace a and b, and do the inside parentheses first.</li><li><b>Estimation:</b> round to friendly numbers; dividing by about {{1/2}} doubles!</li></ul><p><b>Common mistakes:</b> applying a made-up rule in the wrong order (a ◊ b may not equal b ◊ a), and forgetting a leftover term when you pair or group.</p>",
   "example": {
    "problem": "Compute 99 × 47 + 47.",
    "steps": [
     "Notice 47 appears twice: 99 × 47 + 1 × 47.",
     "Pull out the 47: (99 + 1) × 47.",
     "100 × 47 = 4700."
    ],
    "answer": "4700"
   },
   "tips": [
    "Look for a number that appears in every product.",
    "When terms come in a repeating sign pattern, group by the pattern.",
    "With a defined operation, write out the rule with the numbers plugged in."
   ]
  },
  {
   "skill": "COMP.6.NT",
   "title": "Digit Detectives and Remainder Cycles",
   "bigIdea": "Use place value, divisibility rules and repeating remainders to crack number puzzles without testing everything blindly.",
   "html": "<p>Number puzzles reward <b>smart elimination</b>. Here are your best tools:</p><ul><li><b>Place value:</b> the two-digit number AB means 10 × A + B. Writing puzzles this way turns letters into arithmetic.</li><li><b>Last digits:</b> in a multiplication like BAD × D = ABCD, the last digit of D × D must be D. That leaves only 0, 1, 5, 6!</li><li><b>Divisibility rules:</b> 3 and 9 → digit sum; 4 → last two digits; 5 → ends in 0 or 5.</li><li><b>Primes:</b> two-digit primes end in 1, 3, 7 or 9. To test a number under 121, try dividing by 2, 3, 5 and 7.</li><li><b>Remainder cycles:</b> remainders of powers repeat. Find the cycle length, then divide the big exponent by it.</li><li><b>Casting out nines:</b> a number leaves the same remainder as its digit sum when divided by 9.</li></ul><div class='callout'>Big number? Look for a cycle. Letter puzzle? Start with the last digit or the first digit, where choices are fewest.</div><p><b>Watch out:</b> using a common multiple when you need the LEAST common multiple, and forgetting that letters must be different digits.</p>",
   "example": {
    "problem": "What is the remainder when 3<sup>50</sup> is divided by 5?",
    "steps": [
     "Remainders of 3, 9, 27, 81 divided by 5: 3, 4, 2, 1. Then it repeats.",
     "The cycle length is 4. 50 = 4 × 12 + 2.",
     "Position 2 of the cycle is 4."
    ],
    "answer": "4"
   },
   "tips": [
    "Write AB as 10A + B.",
    "List powers until a remainder repeats.",
    "Digit sum tells you the remainder for 3 and 9."
   ]
  },
  {
   "skill": "COMP.6.WP",
   "title": "Taming Tough Word Problems",
   "bigIdea": "Pick the right model: worker-days for jobs, totals for averages, fractions per hour for pipes, and working backwards for 'what did they start with'.",
   "html": "<p>Hard word problems are usually ordinary ideas stacked together. Name the type, then use its tool.</p><ul><li><b>Work with extra workers:</b> count the job in <i>worker-days</i>. 6 workers × 10 days = 60 worker-days, no matter how the crew changes.</li><li><b>Pipes and rates:</b> write what each pipe does in ONE hour as a fraction of the job. Add fill rates, subtract drain rates.</li><li><b>Average speed:</b> total distance ÷ total time. Never just average the two speeds! Pick an easy distance.</li><li><b>Averages:</b> turn averages into totals (average × count), then subtract.</li><li><b>Two kinds (heads and legs):</b> pretend everything is the cheaper or smaller kind, then fix the difference.</li><li><b>Ages:</b> the age difference never changes.</li><li><b>Working backwards:</b> start at the end and undo each step in reverse (\"spent half plus 2\" undoes as \"add 2, then double\").</li></ul><div class='callout'>Before answering, check your result against EVERY sentence of the problem.</div>",
   "example": {
    "problem": "8 workers can finish a job in 9 days. After 3 days, 4 workers leave. How many days does the whole job take?",
    "steps": [
     "Job = 8 × 9 = 72 worker-days.",
     "First 3 days: 8 × 3 = 24 done; 48 left.",
     "4 workers left: 48 ÷ 4 = 12 more days.",
     "Total 3 + 12 = 15 days."
    ],
    "answer": "15"
   },
   "tips": [
    "Units like worker-days make crew changes easy.",
    "Average speed is never just the average of the speeds.",
    "Undo steps in reverse order when working backwards."
   ]
  },
  {
   "skill": "COMP.6.LG",
   "title": "Thinking Like a Logician",
   "bigIdea": "Organize the possibilities and let each clue eliminate cases; when stuck, assume one case and look for a contradiction.",
   "html": "<p>Logic puzzles feel hard because there are so many clues. The secret is to <b>organize</b> and to <b>test cases</b>.</p><ul><li><b>Start with the strongest clue</b>, the one that leaves the fewest options (\"Cy is the youngest\", \"the pens are in an end box\").</li><li><b>Use a grid or a timeline</b> so you can see what's been ruled out.</li><li><b>Case testing:</b> if a clue gives two options, try each. If one leads to a contradiction, the other must be right.</li><li><b>Knights and knaves:</b> a knight's statement must be true and a knave's must be false. Assume someone is a knight and follow the consequences.</li><li><b>\"Exactly one is true\":</b> test each possibility and count how many statements come out true.</li><li><b>Tournaments:</b> a win hands out 3 points but a draw only 2, so the total points tell you how many draws happened.</li></ul><div class='callout'>A contradiction is good news: it eliminates a case!</div><p><b>Common mistake:</b> stopping as soon as one arrangement works. Make sure your answer is the ONLY one.</p>",
   "example": {
    "problem": "A says: 'B is lying.' B says: 'C is lying.' C says: 'A and B are both lying.' Who is telling the truth?",
    "steps": [
     "Assume C is truthful: then A and B both lie. But if B lies, C is truthful... and A lying means B is truthful. Contradiction.",
     "So C lies. Then B (who says C lies) tells the truth.",
     "A says B lies, which is false, so A lies. Check C: 'A and B both lie' is false. ✓"
    ],
    "answer": "Only B"
   },
   "tips": [
    "Write each clue in short form.",
    "Try the case with the fewest options first.",
    "Check your final answer against every clue."
   ]
  },
  {
   "skill": "COMP.6.CT",
   "title": "Counting Without Missing Anything",
   "bigIdea": "Count in an organized way: by location, by blocks, by subtracting the unwanted cases, and by fixing any double counting.",
   "html": "<p>Counting problems are about being <b>systematic</b>. Pick a method that guarantees you count everything exactly once.</p><ul><li><b>Painted cubes (n × n × n):</b> 3 faces = the 8 corners; 2 faces = edges minus corners, 12 × (n − 2); 1 face = face centers, 6 × (n − 2) × (n − 2); 0 faces = the inner cube, (n − 2) × (n − 2) × (n − 2).</li><li><b>Multiples in a range:</b> count up to the top, subtract the count below the range. Multiples of 7 from 100 to 999: 142 − 14.</li><li><b>Not / at least one:</b> often easier to count the opposite and subtract (numbers with NO 7).</li><li><b>Both:</b> multiples of 6 and 9 are multiples of 18 (the LCM).</li><li><b>Arrangements:</b> place the fussy people first. For \"must be together\", glue them into a block; for \"not together\", count all and subtract the together cases.</li><li><b>Probability:</b> use equally likely outcomes; two dice give 36 pairs, not 11 sums.</li></ul><div class='callout'>If each object was counted twice (like handshakes), divide by 2.</div>",
   "example": {
    "problem": "A 5 × 5 × 5 painted cube is cut into unit cubes. How many have exactly one painted face?",
    "steps": [
     "On each face, the one-face cubes are the 3 × 3 middle.",
     "That's 9 per face.",
     "6 faces × 9 = 54."
    ],
    "answer": "54"
   },
   "tips": [
    "Draw or list in a fixed order.",
    "Count the opposite when 'at least one' appears.",
    "Watch for double counting."
   ]
  },
  {
   "skill": "COMP.6.GE",
   "title": "Seeing Shapes Cleverly",
   "bigIdea": "Rearrange, subtract and fold in your head: hard-looking figures usually become simple rectangles, triangles and cubes.",
   "html": "<p>Geometry contest problems hide simple shapes inside complicated ones.</p><ul><li><b>Staircase perimeter:</b> slide the steps outward; the perimeter equals that of the surrounding rectangle.</li><li><b>Area by subtraction:</b> take a big rectangle and subtract the missing pieces or the unshaded right triangles (each is {{1/2}} × leg × leg).</li><li><b>Missing lengths:</b> in right-angled figures, opposite sides add up: the whole top equals the pieces of the top.</li><li><b>Cube nets:</b> squares that touch in the net become neighbors. In a straight row of three, the two ends are opposite. To be sure, choose a bottom face and fold neighbors up one at a time.</li><li><b>Segments:</b> when two segments overlap, AC + BD = AD + BC.</li><li><b>Clocks:</b> the minute hand moves 6° per minute; the hour hand moves 30° per hour and {{1/2}}° per minute.</li><li><b>Counting squares:</b> count upright squares by size, then remember tilted squares hiding inside bigger frames.</li></ul><div class='callout'>If a shape is hard to measure, measure what's around it instead.</div>",
   "example": {
    "problem": "A square of side 10 has a right triangle with legs 4 and 6 cut from one corner. What area remains?",
    "steps": [
     "Square area: 10 × 10 = 100.",
     "Triangle: {{1/2}} × 4 × 6 = 12.",
     "Remaining: 100 − 12 = 88."
    ],
    "answer": "88"
   },
   "tips": [
    "Sketch and label every length you know.",
    "Subtract the unshaded parts.",
    "On a net, neighbors can never be opposite."
   ]
  },
  {
   "skill": "COMP.6.PA",
   "title": "Cracking Cycles and Patterns",
   "bigIdea": "Find what repeats (and how often), then use division with remainder to jump far ahead without listing everything.",
   "html": "<p>When a problem asks about the 2025th something, nobody expects you to list them all. Find the <b>pattern</b> and jump.</p><ul><li><b>Repeating cycles:</b> find the cycle length L. Divide the position by L; the <i>remainder</i> tells you where you land (remainder 0 means the LAST item of the cycle).</li><li><b>Days of the week:</b> cycle length 7. 364 days is exactly 52 weeks.</li><li><b>Last digits of powers:</b> they cycle (3, 9, 7, 1 for powers of 3).</li><li><b>Repeating decimals:</b> {{1/7}} repeats 142857, a cycle of 6.</li><li><b>Arithmetic sequences:</b> the nth term = first term + (n − 1) × step. Count jumps, not terms!</li><li><b>Fibonacci-like rules:</b> name an unknown term, build forward, and match the clue.</li><li><b>Digit counting:</b> count digits in blocks (1-digit, 2-digit, 3-digit numbers).</li></ul><div class='callout'>Act out the first few steps; patterns often appear only after a short warm-up.</div><p><b>Common mistake:</b> being off by one, like using n instead of n − 1 jumps.</p>",
   "example": {
    "problem": "Shapes repeat: circle, star, square, star, circle, star, square, star, … What is the 50th shape?",
    "steps": [
     "The cycle is circle, star, square, star: length 4.",
     "50 = 4 × 12 + 2.",
     "Position 2 of the cycle is a star."
    ],
    "answer": "star"
   },
   "tips": [
    "Remainder 0 means the last item of the cycle.",
    "Check your cycle with the first few terms.",
    "Count jumps: from term 1 to term n is n − 1 jumps."
   ]
  }
 ],
 "passages": [],
 "items": [
  {
   "id": "cp6-001",
   "skill": "COMP.6.AR",
   "standard": "COMP.6.AR.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Compute 48 × 13 + 52 × 13 + 13 × 100. Enter your answer as a number.",
   "answer": "2600",
   "explain": "<p><b>Strategy: look for a common factor.</b></p><p>Every product has a 13 in it, so use the distributive property: 48 × 13 + 52 × 13 + 13 × 100 = 13 × (48 + 52 + 100).</p><p>48 + 52 = 100, so the parentheses hold 100 + 100 = 200.</p><p>13 × 200 = <b>2600</b>.</p>",
   "hint": "What number appears in all three products? Pull it out first."
  },
  {
   "id": "cp6-002",
   "skill": "COMP.6.AR",
   "standard": "COMP.6.AR.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "For whole numbers, a ◊ b means a × b − a − b. For example, 6 ◊ 2 = 12 − 6 − 2 = 4.<br>What is (5 ◊ 4) ◊ 3? Enter your answer as a number.",
   "answer": "19",
   "explain": "<p><b>Strategy: follow the rule, innermost first.</b></p><p>5 ◊ 4 = 5 × 4 − 5 − 4 = 20 − 9 = 11.</p><p>Now 11 ◊ 3 = 11 × 3 − 11 − 3 = 33 − 14 = <b>19</b>.</p>",
   "hint": "Work out the parentheses first, then use that answer as the new a."
  },
  {
   "id": "cp6-003",
   "skill": "COMP.6.AR",
   "standard": "COMP.6.AR.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Compute 100 − 99 + 98 − 97 + 96 − 95 + … + 4 − 3 + 2 − 1. Enter your answer as a number.",
   "answer": "50",
   "explain": "<p><b>Strategy: group into pairs.</b></p><p>Pair the numbers: (100 − 99) + (98 − 97) + … + (2 − 1). Each pair equals 1.</p><p>The numbers 1 to 100 make 100 ÷ 2 = 50 pairs, so the total is 50 × 1 = <b>50</b>.</p>",
   "hint": "Put the numbers into pairs. What is each pair worth, and how many pairs are there?"
  },
  {
   "id": "cp6-004",
   "skill": "COMP.6.AR",
   "standard": "COMP.6.AR.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Compute 2025 × 2025 − 2024 × 2026. Enter your answer as a number.",
   "answer": "1",
   "explain": "<p><b>Strategy: rewrite the products so they share a piece.</b></p><p>2025 × 2025 = 2024 × 2025 + 1 × 2025 = 2024 × 2025 + 2025.</p><p>2024 × 2026 = 2024 × 2025 + 2024 × 1 = 2024 × 2025 + 2024.</p><p>Subtract: the big 2024 × 2025 parts cancel, leaving 2025 − 2024 = <b>1</b>.</p>",
   "hint": "Write 2025 × 2025 and 2024 × 2026 each as 2024 × 2025 plus a little extra."
  },
  {
   "id": "cp6-005",
   "skill": "COMP.6.AR",
   "standard": "COMP.6.AR.3",
   "difficulty": 2,
   "type": "mc",
   "stem": "Which is closest to 4.98 × 20.1 ÷ 0.49?",
   "choices": [
    "200",
    "50",
    "100",
    "2,000"
   ],
   "answer": 0,
   "why": [
    null,
    "You multiplied by 0.5 instead of dividing by it. Dividing by about {{1/2}} doubles a number.",
    "You ignored the ÷ 0.49 part. Dividing by 0.49 (about {{1/2}}) roughly doubles the answer.",
    "Decimal slip: 0.49 is about 0.5, not 0.05, so the answer is 10 times smaller than this."
   ],
   "explain": "<p><b>Strategy: round to friendly numbers.</b></p><p>4.98 ≈ 5, 20.1 ≈ 20 and 0.49 ≈ 0.5.</p><p>5 × 20 = 100, and 100 ÷ 0.5 = 200 (dividing by one half doubles).</p><p>The exact value is about 204.3, so the closest choice is <b>200</b>.</p>",
   "hint": "Round each number, and remember that dividing by about one half doubles."
  },
  {
   "id": "cp6-006",
   "skill": "COMP.6.AR",
   "standard": "COMP.6.AR.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "For whole numbers, a ⊕ b means a × b + a + b. For example, 2 ⊕ 5 = 10 + 2 + 5 = 17.<br>If 3 ⊕ n = 31, what is n? Enter your answer as a number.",
   "answer": "7",
   "explain": "<p><b>Strategy: write out the rule, then guess and check (or undo).</b></p><p>3 ⊕ n = 3 × n + 3 + n = 4 × n + 3.</p><p>So 4 × n + 3 = 31, which means 4 × n = 28 and n = <b>7</b>.</p><p>Check: 3 ⊕ 7 = 21 + 3 + 7 = 31. ✓</p>",
   "hint": "Write 3 ⊕ n using the rule. How many n's do you have altogether?"
  },
  {
   "id": "cp6-007",
   "skill": "COMP.6.AR",
   "standard": "COMP.6.AR.3",
   "difficulty": 2,
   "type": "mc",
   "stem": "Which fraction is the greatest?",
   "choices": [
    "{{2026/2027}}",
    "{{2025/2026}}",
    "{{2023/2024}}",
    "{{2024/2025}}"
   ],
   "answer": 0,
   "why": [
    null,
    "This is 1 − {{1/2026}}. Its missing piece is bigger than the missing piece of {{2026/2027}}.",
    "This is 1 − {{1/2024}}, the biggest missing piece of all, so it is actually the smallest.",
    "This is 1 − {{1/2025}}. Its missing piece is bigger than {{1/2027}}, so it is not the greatest."
   ],
   "explain": "<p><b>Strategy: compare how far each fraction is from 1.</b></p><p>Each fraction is 1 minus a tiny piece: {{2023/2024}} = 1 − {{1/2024}}, {{2024/2025}} = 1 − {{1/2025}}, {{2025/2026}} = 1 − {{1/2026}}, {{2026/2027}} = 1 − {{1/2027}}.</p><p>{{1/2027}} is the smallest missing piece, so {{2026/2027}} is closest to 1 and is the <b>greatest</b>.</p>",
   "hint": "How much does each fraction need to reach 1? Smaller gap means bigger fraction."
  },
  {
   "id": "cp6-008",
   "skill": "COMP.6.AR",
   "standard": "COMP.6.AR.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Compute (1 − {{1/2}}) × (1 − {{1/3}}) × (1 − {{1/4}}) × … × (1 − {{1/20}}). Enter your answer as a fraction.",
   "answer": "1/20",
   "explain": "<p><b>Strategy: simplify each factor, then watch things cancel (telescoping).</b></p><p>1 − {{1/2}} = {{1/2}}, 1 − {{1/3}} = {{2/3}}, 1 − {{1/4}} = {{3/4}}, …, 1 − {{1/20}} = {{19/20}}.</p><p>So the product is {{1/2}} × {{2/3}} × {{3/4}} × … × {{19/20}}. Each numerator cancels the denominator just before it: the 2s cancel, the 3s cancel, … the 19s cancel.</p><p>Only the first numerator 1 and the last denominator 20 are left: <b>{{1/20}}</b>.</p>",
   "hint": "Rewrite each parentheses as a single fraction, then look for numbers that cancel."
  },
  {
   "id": "cp6-009",
   "skill": "COMP.6.AR",
   "standard": "COMP.6.AR.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Let [n] mean the sum of the digits of n. For example, [47] = 4 + 7 = 11 and [8] = 8.<br>What is [1] + [2] + [3] + … + [99]? Enter your answer as a number.",
   "answer": "900",
   "explain": "<p><b>Strategy: count how often each digit appears in each place.</b></p><p>Think of 1 to 99 as 01, 02, …, 99 (adding 00 changes nothing).</p><p>Ones place: each digit 0–9 appears 10 times, so the ones digits add to 10 × (0 + 1 + … + 9) = 10 × 45 = 450.</p><p>Tens place: each digit 0–9 also appears 10 times, giving another 450.</p><p>Total: 450 + 450 = <b>900</b>.</p>",
   "hint": "Don't add 99 sums one at a time. How many times does the digit 7 show up in the ones place? In the tens place?"
  },
  {
   "id": "cp6-010",
   "skill": "COMP.6.AR",
   "standard": "COMP.6.AR.3",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Compute 1 − 2 − 3 + 4 + 5 − 6 − 7 + 8 + 9 − 10 − 11 + 12 + … + 2025.<br>(The signs keep repeating in the pattern +, −, −, +.) Enter your answer as a number.",
   "answer": "2025",
   "explain": "<p><b>Strategy: group by the repeating pattern.</b></p><p>Group the numbers in fours: (1 − 2 − 3 + 4) = 0, (5 − 6 − 7 + 8) = 0, (9 − 10 − 11 + 12) = 0, … Every group of four is 0, because the two outside numbers add to the same as the two inside numbers.</p><p>2024 = 4 × 506, so the groups use up 1 through 2024 exactly and add to 0.</p><p>Only 2025 is left, and it starts a new group, so it gets a + sign. The total is <b>2025</b>.</p>",
   "hint": "Add up the first four terms, then the next four. What do you notice?"
  },
  {
   "id": "cp6-011",
   "skill": "COMP.6.NT",
   "standard": "COMP.6.NT.2",
   "difficulty": 1,
   "type": "mc",
   "stem": "What is the smallest whole number greater than 1 that leaves a remainder of 1 when it is divided by 2, by 3, by 4, by 5 and by 6?",
   "choices": [
    "31",
    "121",
    "61",
    "721"
   ],
   "answer": 2,
   "why": [
    "31 ÷ 4 = 7 R 3, not remainder 1. The number minus 1 must be a multiple of 4 too.",
    "121 does work, but it is 2 × 60 + 1. There is a smaller one.",
    null,
    "720 = 2 × 3 × 4 × 5 × 6 is a common multiple, but not the LEAST common multiple, so 721 is not the smallest."
   ],
   "explain": "<p><b>Strategy: subtract the remainder, then use the least common multiple.</b></p><p>If the number leaves remainder 1 every time, then (number − 1) is divisible by 2, 3, 4, 5 and 6.</p><p>The least common multiple of 2, 3, 4, 5, 6 is 60 (4 × 3 × 5 covers all of them).</p><p>So the number is 60 + 1 = <b>61</b>. Check: 61 = 6 × 10 + 1 = 4 × 15 + 1. ✓</p>",
   "hint": "What can you say about the number minus 1?"
  },
  {
   "id": "cp6-012",
   "skill": "COMP.6.NT",
   "standard": "COMP.6.NT.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "What is the smallest 4-digit number whose four digits are all different and add up to 30? Enter your answer as a number.",
   "answer": "6789",
   "explain": "<p><b>Strategy: think about the biggest possible digit sum.</b></p><p>The largest four different digits are 9, 8, 7, 6, and 9 + 8 + 7 + 6 = 30. So the digits MUST be exactly 6, 7, 8, 9: no other set of four different digits reaches 30.</p><p>To make the smallest number, put the smallest digit first: <b>6789</b>.</p>",
   "hint": "What is the largest sum four different digits can possibly have?"
  },
  {
   "id": "cp6-013",
   "skill": "COMP.6.NT",
   "standard": "COMP.6.NT.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "What is the remainder when 1 + 2 + 3 + … + 100 is divided by 7? Enter your answer as a number.",
   "answer": "3",
   "explain": "<p><b>Strategy: find the sum with the pairing trick, then divide.</b></p><p>Pair 1 + 100, 2 + 99, …, 50 + 51: that's 50 pairs of 101, so the sum is 5050.</p><p>7 × 700 = 4900, and 5050 − 4900 = 150. 7 × 21 = 147 and 150 − 147 = 3.</p><p>The remainder is <b>3</b>.</p>",
   "hint": "First find the sum quickly by pairing the first and last numbers."
  },
  {
   "id": "cp6-014",
   "skill": "COMP.6.NT",
   "standard": "COMP.6.NT.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "In the addition below, A and B stand for two different nonzero digits, and AB and BA are two-digit numbers.<br><table class='data'><tr><td></td><td>A</td><td>B</td></tr><tr><td>+</td><td></td><td>B</td></tr><tr><td></td><td>B</td><td>A</td></tr></table>What is the two-digit number AB? Enter your answer as a number.",
   "answer": "89",
   "explain": "<p><b>Strategy: use place value.</b></p><p>AB means 10 × A + B. So the puzzle says 10A + B + B = 10B + A.</p><p>Move things around: 10A − A = 10B − 2B, so 9 × A = 8 × B.</p><p>Since 9 and 8 share no factor, A must be a multiple of 8 and B a multiple of 9. With digits 1–9, A = 8 and B = 9.</p><p>Check: 89 + 9 = 98. ✓ The number AB is <b>89</b>.</p>",
   "hint": "Write AB as 10 × A + B and BA as 10 × B + A."
  },
  {
   "id": "cp6-015",
   "skill": "COMP.6.NT",
   "standard": "COMP.6.NT.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "What is the greatest 3-digit multiple of 9 whose three digits are all odd and all different? Enter your answer as a number.",
   "answer": "531",
   "explain": "<p><b>Strategy: use the divisibility rule for 9.</b></p><p>A number is a multiple of 9 exactly when its digit sum is a multiple of 9.</p><p>Three odd digits add to an odd number, so the sum must be 9 or 27 (18 is even). The sum 27 needs 9 + 9 + 9, which repeats a digit.</p><p>So the digits add to 9. The only three different odd digits with sum 9 are 1, 3, 5. The greatest arrangement is <b>531</b> (531 = 9 × 59).</p>",
   "hint": "Use the digit-sum test for 9. Can three odd digits add to an even number?"
  },
  {
   "id": "cp6-016",
   "skill": "COMP.6.NT",
   "standard": "COMP.6.NT.3",
   "difficulty": 2,
   "type": "numeric",
   "stem": "What is the remainder when 2<sup>100</sup> is divided by 7? Enter your answer as a number.",
   "answer": "2",
   "explain": "<p><b>Strategy: find the remainder cycle.</b></p><p>Remainders of powers of 2 divided by 7: 2<sup>1</sup> = 2 → 2; 2<sup>2</sup> = 4 → 4; 2<sup>3</sup> = 8 → 1; 2<sup>4</sup> = 16 → 2; 2<sup>5</sup> = 32 → 4; 2<sup>6</sup> = 64 → 1. The remainders repeat 2, 4, 1 every 3 powers.</p><p>100 = 3 × 33 + 1, so 2<sup>100</sup> is at position 1 of the cycle: remainder <b>2</b>.</p>",
   "hint": "Find the remainders of 2, 4, 8, 16, 32, 64 when divided by 7 and look for a repeat."
  },
  {
   "id": "cp6-017",
   "skill": "COMP.6.NT",
   "standard": "COMP.6.NT.2",
   "difficulty": 2,
   "type": "mc",
   "stem": "How many of these numbers are prime?<br>51, 87, 91, 97, 119, 133",
   "choices": [
    "2",
    "3",
    "1",
    "4"
   ],
   "answer": 2,
   "why": [
    "One of the 'tricky' numbers slipped past you. Test each one by dividing by 3 and by 7.",
    "Several of these only look prime. 91 = 7 × 13, 119 = 7 × 17 and 133 = 7 × 19.",
    null,
    "Numbers ending in 1, 7 or 3 aren't automatically prime: 51 = 3 × 17 and 87 = 3 × 29."
   ],
   "explain": "<p><b>Strategy: test small primes (2, 3, 5, 7) on each number.</b></p><p>51: digit sum 6, so divisible by 3 (51 = 3 × 17).<br>87: digit sum 15, divisible by 3 (87 = 3 × 29).<br>91 = 7 × 13.<br>119 = 7 × 17.<br>133 = 7 × 19.<br>97: not divisible by 2, 3, 5 or 7, and 11 × 11 = 121 > 97, so 97 is prime.</p><p>Only <b>1</b> number (97) is prime.</p>",
   "hint": "Try dividing by 3 (digit-sum test) and by 7. Many of these are sneaky."
  },
  {
   "id": "cp6-018",
   "skill": "COMP.6.NT",
   "standard": "COMP.6.NT.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Fill a 2 × 2 grid with four different digits (no zeros) so that both rows, read left to right, and both columns, read top to bottom, are two-digit prime numbers.<br>What is the greatest possible sum of these four primes? Enter your answer as a number.",
   "answer": "306",
   "explain": "<p><b>Strategy: use the last digits of primes, then make the heavy digits big.</b></p><p>Call the grid a b / c d. The primes are ab, cd (rows) and ac, bd (columns).</p><p>Two-digit primes end in 1, 3, 7 or 9, so b, c and d are each 1, 3, 7 or 9.</p><p>The sum is 20a + 11b + 11c + 2d, so the top-left digit a matters most. Try a = 9: then 9b and 9c are both primes, but the only prime 9_ with an allowed ending is 97, and b and c can't both be 7. So a ≠ 9.</p><p>Try a = 8: the primes 8_ are 83 and 89, so b and c are 3 and 9. Then d is 1 or 7. With c = 9, b = 3: rows 83 and 9d, columns 89 and 3d. d = 7 gives 97 and 37, both prime! (d = 1 gives 91 = 7 × 13, not prime.)</p><p>Can a = 7 or less beat this? Even a = 7 gives no valid grid at all (the primes 7_ force b and c into {1, 3, 9}, and no d then makes both 9d/3d/1d prime with different digits), and a ≤ 6 makes the sum at most 246. So a = 8 is best.</p><p>Grid 8 3 / 9 7: 83 + 97 + 89 + 37 = <b>306</b>. (Swapping b and c gives the same sum.)</p>",
   "hint": "Which digits can appear in the ones place of a two-digit prime? Which grid square counts the most in the sum?"
  },
  {
   "id": "cp6-019",
   "skill": "COMP.6.NT",
   "standard": "COMP.6.NT.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "In the division ABCD ÷ D = BAD, each letter stands for a different digit. ABCD is a 4-digit number and BAD is a 3-digit number.<br>What is the 4-digit number ABCD? Enter your answer as a number.",
   "answer": "1296",
   "explain": "<p><b>Strategy: turn the division into a multiplication and look at the last digit.</b></p><p>ABCD ÷ D = BAD means BAD × D = ABCD. Both numbers end in D, so D × D must end in D. That only happens for D = 0, 1, 5 or 6. D = 0 is impossible (can't divide by 0) and D = 1 would make ABCD = BAD, but one has 4 digits and one has 3.</p><p>D = 5: BA5 × 5 ends in 25 or 75, so C would be 2 or 7, and checking B = 2 to 9 gives no number whose first digits match A and B.</p><p>D = 6: BA6 × 6 must be about 6 times as big as B hundred, and its first digit must be A. Try B = 2: 2A6 × 6 is between 1200 and 1800, so A = 1, and 216 × 6 = 1296. (Other values of B give a product whose first digit doesn't match A.) The digits A = 1, B = 2, C = 9, D = 6 are all different. ✓</p><p>ABCD = <b>1296</b>.</p>",
   "hint": "Rewrite it as BAD × D = ABCD. Which digits D make D × D end in D?"
  },
  {
   "id": "cp6-020",
   "skill": "COMP.6.NT",
   "standard": "COMP.6.NT.3",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Maya writes the whole numbers from 1 to 2026 in order, side by side, making one giant number:<br>12345678910111213…20252026<br>What is the remainder when this giant number is divided by 9? Enter your answer as a number.",
   "answer": "1",
   "explain": "<p><b>Strategy: a number and its digit sum have the same remainder when divided by 9.</b></p><p>So we need the remainder of the giant number's digit sum. And each piece we wrote (like 2025) has the same remainder as its own digits, so the digit sum has the same remainder as 1 + 2 + 3 + … + 2026.</p><p>1 + 2 + … + 2026 = 2026 × 2027 ÷ 2 = 1013 × 2027.</p><p>1013 has digit sum 5 and 2027 has digit sum 11 → 2, so the remainders are 5 and 2. Multiply: 5 × 2 = 10, which leaves remainder <b>1</b> when divided by 9.</p>",
   "hint": "Casting out nines: a number leaves the same remainder as its digit sum when divided by 9."
  },
  {
   "id": "cp6-021",
   "skill": "COMP.6.WP",
   "standard": "COMP.6.WP.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "A farmer has some chickens and some goats. Together they have 30 heads and 84 legs.<br>How many goats are there? Enter your answer as a number.",
   "answer": "12",
   "explain": "<p><b>Strategy: pretend everyone is a chicken.</b></p><p>If all 30 animals were chickens, there would be 30 × 2 = 60 legs.</p><p>There are 84 − 60 = 24 extra legs. Each goat adds 2 extra legs, so there are 24 ÷ 2 = <b>12</b> goats (and 18 chickens).</p><p>Check: 12 × 4 + 18 × 2 = 48 + 36 = 84. ✓</p>",
   "hint": "Imagine every animal has 2 legs. How many legs are missing?"
  },
  {
   "id": "cp6-022",
   "skill": "COMP.6.WP",
   "standard": "COMP.6.WP.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Mia spent half of her money plus $2 at the bookstore. Then she spent half of what was left plus $2 at the snack bar. She had $5 left.<br>How many dollars did Mia start with? Enter your answer as a number.",
   "answer": "32",
   "explain": "<p><b>Strategy: work backwards, undoing each step.</b></p><p>At the snack bar she spent half plus 2 and kept 5. Undo the \"+2\": 5 + 2 = 7 is half of what she had, so before the snack bar she had 14.</p><p>At the bookstore: 14 + 2 = 16 is half of her starting money, so she started with <b>32</b>.</p><p>Check: 32 − (16 + 2) = 14; 14 − (7 + 2) = 5. ✓</p>",
   "hint": "Start from the $5 at the end and undo each step in reverse order."
  },
  {
   "id": "cp6-023",
   "skill": "COMP.6.WP",
   "standard": "COMP.6.WP.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Ana is 3 times as old as her cousin Ben. In 10 years, Ana will be only twice as old as Ben.<br>How old is Ana now? Enter your answer as a number.",
   "answer": "30",
   "explain": "<p><b>Strategy: use the age difference (it never changes).</b></p><p>Now: Ana = 3 Bens, so the difference is 2 Bens.</p><p>In 10 years, Ana is twice Ben's future age, so the difference equals Ben's future age.</p><p>So 2 × (Ben now) = Ben now + 10, which means Ben is 10 now, and Ana is 3 × 10 = <b>30</b>.</p><p>Check: in 10 years Ana is 40 and Ben is 20. ✓</p>",
   "hint": "The difference between their ages stays the same forever. Use it in both sentences."
  },
  {
   "id": "cp6-024",
   "skill": "COMP.6.WP",
   "standard": "COMP.6.WP.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Six workers can build a fence in 10 days. They work together for 4 days, and then 3 more workers, who work at the same rate, join them.<br>How many days does the whole job take, counting from the first day? Enter your answer as a number.",
   "answer": "8",
   "explain": "<p><b>Strategy: count the job in worker-days.</b></p><p>The fence takes 6 × 10 = 60 worker-days.</p><p>In the first 4 days, 6 workers do 6 × 4 = 24 worker-days, leaving 60 − 24 = 36.</p><p>Now 9 workers share the rest: 36 ÷ 9 = 4 more days.</p><p>Total: 4 + 4 = <b>8</b> days.</p>",
   "hint": "How many 'worker-days' does the whole fence need?"
  },
  {
   "id": "cp6-025",
   "skill": "COMP.6.WP",
   "standard": "COMP.6.WP.3",
   "difficulty": 2,
   "type": "numeric",
   "stem": "At a party store, juice boxes cost $0.75 each, and for every 4 boxes you buy, you get 1 more box free. Mr. Diaz needs at least 50 juice boxes.<br>What is the least amount of money, in dollars, he must pay? Enter your answer as a number.",
   "answer": "30",
   "explain": "<p><b>Strategy: think in bundles.</b></p><p>Buying 4 boxes gives a bundle of 5 boxes for 4 × $0.75 = $3.</p><p>50 boxes = 10 bundles of 5, so he buys 40 boxes and gets 10 free.</p><p>Could he buy fewer? Buying 39 gives only 9 free (48 boxes), not enough.</p><p>Cost: 40 × $0.75 = <b>$30</b>.</p>",
   "hint": "Each time he pays for 4 boxes, how many boxes does he actually take home?"
  },
  {
   "id": "cp6-026",
   "skill": "COMP.6.WP",
   "standard": "COMP.6.WP.2",
   "difficulty": 2,
   "type": "mc",
   "stem": "Leo's average score on his first 5 quizzes was 84. After his 6th quiz, his average for all 6 quizzes was 86.<br>What did Leo score on the 6th quiz?",
   "choices": [
    "96",
    "86",
    "88",
    "98"
   ],
   "answer": 0,
   "why": [
    null,
    "That's the new average, not the 6th score. To pull the average up, the 6th score must be well above 86.",
    "You added the 2-point rise only once. The new quiz has to add 2 points to EACH of the 6 quizzes' share.",
    "You added 2 points for 6 quizzes to 86. The rise only has to cover the 5 old quizzes, added to 86."
   ],
   "explain": "<p><b>Strategy: compare totals, not averages.</b></p><p>First 5 quizzes: 5 × 84 = 420 points.</p><p>All 6 quizzes: 6 × 86 = 516 points.</p><p>The 6th quiz: 516 − 420 = <b>96</b>.</p><p>Another way: the 6th quiz is 86 plus 2 extra points for each of the 5 old quizzes: 86 + 10 = 96.</p>",
   "hint": "Turn each average into a total number of points."
  },
  {
   "id": "cp6-027",
   "skill": "COMP.6.WP",
   "standard": "COMP.6.WP.1",
   "difficulty": 2,
   "type": "mc",
   "stem": "Priya bikes from home to the park at 12 miles per hour. She bikes back home along the same path at 6 miles per hour.<br>What is her average speed for the whole round trip?",
   "choices": [
    "6 miles per hour",
    "8 miles per hour",
    "9 miles per hour",
    "18 miles per hour"
   ],
   "answer": 1,
   "why": [
    "6 mph is only her slower speed. Part of the trip was faster.",
    null,
    "Averaging 12 and 6 ignores that she spends MORE time going slowly, which pulls the average down.",
    "You added the two speeds. An average speed must be between 6 and 12."
   ],
   "explain": "<p><b>Strategy: pick a convenient distance and use total distance ÷ total time.</b></p><p>Suppose the park is 12 miles away (any distance works).</p><p>Going: 12 ÷ 12 = 1 hour. Returning: 12 ÷ 6 = 2 hours.</p><p>Total: 24 miles in 3 hours, so the average speed is 24 ÷ 3 = <b>8 miles per hour</b>.</p>",
   "hint": "Average speed = total distance ÷ total time. Choose an easy distance for the park."
  },
  {
   "id": "cp6-028",
   "skill": "COMP.6.WP",
   "standard": "COMP.6.WP.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Pipe A can fill a tank in 6 hours. Pipe B can fill it in 4 hours. Drain C can empty a full tank in 12 hours. The tank starts empty. Pipe A is opened alone for 1 hour; then pipe B and drain C are opened too, and all three stay open.<br>How many hours after pipe A was opened is the tank full? Enter your answer as a number (a decimal or mixed number is fine).",
   "answer": "3.5",
   "explain": "<p><b>Strategy: think about the fraction of the tank filled per hour.</b></p><p>Per hour: A fills {{1/6}}, B fills {{1/4}}, C empties {{1/12}}.</p><p>After the first hour (A alone), {{1/6}} of the tank is full, so {{5/6}} is left.</p><p>All three together: {{1/6}} + {{1/4}} − {{1/12}} = {{2/12}} + {{3/12}} − {{1/12}} = {{4/12}} = {{1/3}} of a tank per hour.</p><p>Time for the rest: {{5/6}} ÷ {{1/3}} = {{5/6}} × 3 = {{5/2}} = 2.5 hours.</p><p>Total: 1 + 2.5 = <b>3.5</b> hours.</p>",
   "hint": "Write each pipe's work as a fraction of the tank per hour. A 12-part tank makes the fractions easy."
  },
  {
   "id": "cp6-029",
   "skill": "COMP.6.WP",
   "standard": "COMP.6.WP.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "The four members of the Okafor family have ages that add up to 73 years. Five years ago, their ages added up to 54 years.<br>How old is the youngest member of the family now? Enter your answer as a number.",
   "answer": "4",
   "explain": "<p><b>Strategy: notice what doesn't fit, then reason it out.</b></p><p>If all four people had been alive 5 years ago, the total would have dropped by 4 × 5 = 20 years, to 53. But it only dropped by 73 − 54 = 19.</p><p>So someone wasn't born yet 5 years ago, and that person's age didn't count back then. With three people dropping 5 each (15 years), the baby's whole age makes up the rest of the drop: 19 − 15 = 4.</p><p>Could two people be under 5? Then the drop would be 10 + (their two ages) = 19, so their ages would add to 9, but two ages under 5 add to at most 8. So exactly one person is under 5, and the youngest is <b>4</b> years old.</p>",
   "hint": "If all four were alive five years ago, how much should the total have dropped?"
  },
  {
   "id": "cp6-030",
   "skill": "COMP.6.WP",
   "standard": "COMP.6.WP.3",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Fair tickets cost $7 for an adult and $4 for a child. A group of adults and children spent exactly $100 on tickets. The group had at least one adult, and more children than adults.<br>What is the smallest possible number of people in the group? Enter your answer as a number.",
   "answer": "19",
   "explain": "<p><b>Strategy: make an organized list.</b></p><p>The children's tickets cost a multiple of $4, and $100 is a multiple of 4, so the adults' cost 7 × (adults) must also be a multiple of 4. That means the number of adults is a multiple of 4.</p><table class='data'><tr><th>Adults</th><th>Adult cost</th><th>Left for kids</th><th>Children</th><th>More kids?</th><th>People</th></tr><tr><td>4</td><td>28</td><td>72</td><td>18</td><td>yes</td><td>22</td></tr><tr><td>8</td><td>56</td><td>44</td><td>11</td><td>yes</td><td>19</td></tr><tr><td>12</td><td>84</td><td>16</td><td>4</td><td>no</td><td>–</td></tr></table><p>Each extra adult replaces almost two children, so more adults means fewer people, but 12 adults breaks the \"more children\" rule. The smallest group has <b>19</b> people.</p>",
   "hint": "The number of adults must make 7 × adults leave a multiple of 4. List the cases."
  },
  {
   "id": "cp6-031",
   "skill": "COMP.6.LG",
   "standard": "COMP.6.LG.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Five friends ran a race, and there were no ties. Cole finished ahead of Ava, and Ava finished ahead of Ben. Dee crossed the line right after Ben. Eli was neither first nor last. Ava did not finish second.<br>In what place did Ava finish? Enter your answer as a number.",
   "answer": "3",
   "explain": "<p><b>Strategy: build the order clue by clue.</b></p><p>From the clues: Cole … Ava … Ben, Dee (Dee right behind Ben). So Cole, Ava, Ben, Dee appear in that order, and Eli fits in somewhere.</p><p>Eli is not first and not last. Since Dee is right behind Ben, Eli can't go between them, and Eli can't be after Dee (that would be last). So Eli goes between Cole and Ava, or between Ava and Ben.</p><p>If Eli were between Ava and Ben, the order would be Cole, Ava, Eli, Ben, Dee, and Ava would be second, which isn't allowed.</p><p>So the order is Cole, Eli, Ava, Ben, Dee, and Ava finished <b>3rd</b>.</p>",
   "hint": "Write down the order you're sure of (Cole, Ava, Ben, Dee), then decide where Eli can go."
  },
  {
   "id": "cp6-032",
   "skill": "COMP.6.LG",
   "standard": "COMP.6.LG.1",
   "difficulty": 1,
   "type": "mc",
   "stem": "One of Kim, Leo and Max ate the last cookie.<br>Kim says, “Leo ate it.”<br>Leo says, “I didn't eat it.”<br>Max says, “I didn't eat it.”<br>Exactly one of them is telling the truth. Who ate the cookie?",
   "choices": [
    "Kim",
    "Leo",
    "Max",
    "It can't be decided."
   ],
   "answer": 2,
   "why": [
    "If Kim ate it, then Leo and Max are both telling the truth: two true statements, not one.",
    "If Leo ate it, then Kim is telling the truth and so is Max: two true statements, not one.",
    null,
    "Testing each person shows only one works, so it can be decided."
   ],
   "explain": "<p><b>Strategy: test each possibility.</b></p><table class='data'><tr><th>If the eater is…</th><th>Kim</th><th>Leo</th><th>Max</th><th>True count</th></tr><tr><td>Kim</td><td>false</td><td>true</td><td>true</td><td>2</td></tr><tr><td>Leo</td><td>true</td><td>false</td><td>true</td><td>2</td></tr><tr><td>Max</td><td>false</td><td>true</td><td>false</td><td>1 ✓</td></tr></table><p>Only <b>Max</b> gives exactly one true statement.</p>",
   "hint": "Suppose each person in turn is the cookie-eater, and count the true statements."
  },
  {
   "id": "cp6-033",
   "skill": "COMP.6.LG",
   "standard": "COMP.6.LG.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Ana, Bo and Cy are 8, 9 and 10 years old, in some order. Each owns a different pet: a cat, a dog or a fish.<br>• The dog's owner is older than Ana.<br>• Cy is the youngest.<br>• The fish's owner is 9 years old.<br>• Bo does not own the cat.<br>How old is the dog's owner? Enter your answer as a number.",
   "answer": "10",
   "explain": "<p><b>Strategy: use a logic grid and the strongest clue first.</b></p><p>Cy is the youngest, so Cy is 8. Ana and Bo are 9 and 10.</p><p>The dog's owner is older than Ana, so Ana isn't 10 (nobody would be older) and Ana doesn't own the dog. So Ana is 9 and Bo is 10.</p><p>The fish's owner is 9, so Ana has the fish. Bo doesn't own the cat, so Bo has the dog, and Cy has the cat.</p><p>The dog's owner is Bo, who is <b>10</b>.</p>",
   "hint": "Start with Cy's age. Then ask: could Ana be the oldest?"
  },
  {
   "id": "cp6-034",
   "skill": "COMP.6.LG",
   "standard": "COMP.6.LG.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "On Truth Island, knights always tell the truth and knaves always lie. Four islanders each make one statement:<br>Pia: “Exactly one of us four is a knave.”<br>Quin: “Exactly two of us four are knaves.”<br>Rafe: “Exactly three of us four are knaves.”<br>Sol: “All four of us are knaves.”<br>How many of the four are knights? Enter your answer as a number.",
   "answer": "1",
   "explain": "<p><b>Strategy: the statements contradict each other, so at most one can be true.</b></p><p>The four statements give four different counts, so at most one of them is true. That means at most one knight.</p><p>Could there be zero knights? Then all four are knaves, which makes Sol's statement true, but a knave can't say something true. Impossible.</p><p>So there is exactly one knight and three knaves. That matches Rafe's statement, so Rafe is the knight and everyone else lies. Check: Pia, Quin and Sol say 1, 2 and 4 knaves, all false. ✓</p><p>There is <b>1</b> knight.</p>",
   "hint": "Can two of these statements be true at the same time?"
  },
  {
   "id": "cp6-035",
   "skill": "COMP.6.LG",
   "standard": "COMP.6.LG.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Five boxes stand in a row, numbered 1 to 5 from left to right. They hold pens, glue, tape, clips and rulers, one item per box.<br>• The pens are in a box at one end.<br>• The tape is somewhere to the left of the glue, but the tape is not in box 1.<br>• The glue is exactly two boxes away from the pens.<br>• The clips are right next to the rulers, and the clips are not in box 5.<br>• The rulers are not in box 2.<br>In which box are the rulers? Enter your answer as a number.",
   "answer": "5",
   "explain": "<p><b>Strategy: try the cases for the strongest clue.</b></p><p>The pens are in box 1 or box 5.</p><p>If the pens are in box 5, the glue is in box 3, and the tape (left of the glue, not box 1) must be in box 2. Then clips and rulers take boxes 1 and 4, which are not next to each other. Impossible.</p><p>So the pens are in box 1 and the glue is in box 3. The tape is left of the glue and not in box 1, so it's in box 2. Clips and rulers fill boxes 4 and 5, and the clips aren't in box 5.</p><p>So the clips are in box 4 and the rulers are in box <b>5</b>.</p>",
   "hint": "The pens have only two possible spots. Test each one."
  },
  {
   "id": "cp6-036",
   "skill": "COMP.6.LG",
   "standard": "COMP.6.LG.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "I am a two-digit number. Exactly four of these five statements about me are true:<br>(1) I am a multiple of 4.<br>(2) I am greater than 50.<br>(3) The sum of my digits is a multiple of 9.<br>(4) My tens digit is smaller than my ones digit.<br>(5) I am a multiple of 7.<br>What number am I? Enter your answer as a number.",
   "answer": "56",
   "explain": "<p><b>Strategy: decide which statement is the false one.</b></p><p>Only one statement is false. If (1) and (5) are both true, I'm a multiple of 28: 28, 56 or 84.<br>• 28: (2) false and (3) false. Two false: no.<br>• 56: (2) true, (3) false (5 + 6 = 11), (4) true. One false: yes!<br>• 84: (3) false and (4) false: no.</p><p>If (1) is the false one, the others are true: a multiple of 9 (digit-sum rule) and of 7, so 63, but 6 &gt; 3 breaks (4). No.</p><p>If (5) is the false one: a multiple of 4 and 9, so 36 or 72; (2) needs 72, but 7 &gt; 2 breaks (4). No.</p><p>The number is <b>56</b>.</p>",
   "hint": "Either (1) or (5) is true, maybe both. What numbers are multiples of both 4 and 7?"
  },
  {
   "id": "cp6-037",
   "skill": "COMP.6.LG",
   "standard": "COMP.6.LG.2",
   "difficulty": 2,
   "type": "mc",
   "stem": "If the day before yesterday was two days after Monday, what day of the week will it be the day after tomorrow?",
   "choices": [
    "Friday",
    "Saturday",
    "Monday",
    "Sunday"
   ],
   "answer": 3,
   "why": [
    "Friday is TODAY. The question asks for the day after tomorrow.",
    "Saturday is tomorrow. You need to go one more day.",
    "You counted one day too many. From Friday, the day after tomorrow is two days later.",
    null
   ],
   "explain": "<p><b>Strategy: translate each phrase into a step on a timeline.</b></p><p>Two days after Monday is Wednesday, so the day before yesterday was Wednesday.</p><p>The day before yesterday is 2 days before today, so today is Friday.</p><p>The day after tomorrow is 2 days after today: <b>Sunday</b>.</p>",
   "hint": "Draw a little timeline: day before yesterday, yesterday, today, tomorrow, day after tomorrow."
  },
  {
   "id": "cp6-038",
   "skill": "COMP.6.LG",
   "standard": "COMP.6.LG.1",
   "difficulty": 3,
   "type": "mc",
   "stem": "On Truth Island, knights always tell the truth and knaves always lie. You meet Ari, Bea and Cal.<br>Ari says, “Bea is a knave.”<br>Bea says, “Exactly two of us three are knights.”<br>Cal says, “Ari and Bea are different types.”<br>Who are the knights?",
   "choices": [
    "Bea only",
    "Bea and Cal",
    "Ari and Cal",
    "All three"
   ],
   "answer": 1,
   "why": [
    "If only Bea were a knight, Cal would be a knave, but Cal's statement (Ari and Bea differ) would be true. A knave can't say something true.",
    null,
    "If Ari were a knight, Bea would be a knave and Cal's statement would be true, making 2 knights (Ari, Cal). But then Bea's statement 'exactly two knights' would be true, and a knave can't say that.",
    "Ari says Bea is a knave. If everyone were a knight, Ari's statement would be false. Impossible."
   ],
   "explain": "<p><b>Strategy: Ari and Bea must be different, so test the two cases.</b></p><p>Ari says Bea is a knave. If Ari is a knight, Bea is a knave; if Ari is a knave, Bea is a knight. Either way they are different types, so Cal's statement is TRUE, and Cal is a knight.</p><p><b>Case 1:</b> Ari knight, Bea knave. Knights are Ari and Cal, exactly two, so Bea's statement would be true. A knave can't tell the truth. ✗</p><p><b>Case 2:</b> Ari knave, Bea knight. Knights are Bea and Cal, exactly two, so Bea tells the truth. ✓ Ari's claim \"Bea is a knave\" is false. ✓</p><p>The knights are <b>Bea and Cal</b>.</p>",
   "hint": "Ari's statement forces Ari and Bea to be different types. What does that tell you about Cal?"
  },
  {
   "id": "cp6-039",
   "skill": "COMP.6.LG",
   "standard": "COMP.6.LG.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Five houses stand in a row, numbered 1 to 5 from left to right. Each is painted a different color (red, blue, green, yellow, white), and each family has a different pet (cat, dog, bird, fish, horse).<br>• The green house is immediately to the right of the white house.<br>• The blue house and the red house are the two end houses.<br>• The yellow house is not next to the blue house.<br>• The dog lives in the red house, and the horse lives in the blue house.<br>• The bird lives next door to the blue house.<br>• The fish lives in house 3.<br>• The cat lives in a lower-numbered house than the bird.<br>In which house does the cat live? Enter your answer as a number.",
   "answer": "2",
   "explain": "<p><b>Strategy: place the colors first, then the pets.</b></p><p>Blue and red are the ends (1 and 5), so houses 2, 3, 4 are white, green, yellow. Green is right after white, so white–green is 2–3 or 3–4, and yellow takes the other spot (4 or 2).</p><p>Yellow is not next to blue. If blue were house 1, yellow couldn't be house 2, so the order would be blue, white, green, yellow, red. If blue is house 5, yellow can't be house 4, so the order is red, yellow, white, green, blue.</p><p>Pets: the horse is in the blue house, the dog in the red house, the fish in house 3, and the bird next to blue.</p><p>• Blue, White, Green, Yellow, Red: horse 1, bird 2, fish 3, dog 5, so the cat is in house 4, which is NOT lower than the bird's house 2. ✗</p><p>• Red, Yellow, White, Green, Blue: dog 1, fish 3, horse 5, bird 4, cat 2. The cat's house 2 is lower than the bird's house 4. ✓</p><p>The cat lives in house <b>2</b>.</p>",
   "hint": "Blue and red are on the ends. Where can the white–green pair fit, and where does yellow go?"
  },
  {
   "id": "cp6-040",
   "skill": "COMP.6.LG",
   "standard": "COMP.6.LG.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Four soccer teams, the Ants, Bees, Crabs and Ducks, each played every other team exactly once. A win earns 3 points, a draw earns 1 point for each team, and a loss earns 0 points. At the end, the Ants had 7 points, the Bees had 5 points and the Crabs had 3 points.<br>How many points did the Ducks have? Enter your answer as a number.",
   "answer": "1",
   "explain": "<p><b>Strategy: count the draws.</b></p><p>There are 6 games. A game with a winner gives out 3 points; a draw gives out 2. So the total points = 18 − (number of draws).</p><p>Each team plays 3 games. Ants 7 = 3 + 3 + 1: 1 draw. Bees 5 = 3 + 1 + 1: 2 draws. Crabs 3 = one win (0 draws) or three draws.</p><p>Ducks' points = 18 − draws − 15 = 3 − draws.</p><p>If the Crabs drew all 3 games, the Crabs drew with the Ducks, so the Ducks have at least 1 draw. Counting each draw once for each of its two teams: 1 + 2 + 3 + (Ducks' draws) = 2 × draws, so with at least 1 Ducks draw there are at least 4 draws, making the Ducks' points 3 − 4 &lt; 0. Impossible.</p><p>So the Crabs have 0 draws: 1 + 2 + 0 + (Ducks' draws) = 2 × draws. If the Ducks have 1 draw, there are 2 draws and the Ducks have 3 − 2 = 1 point, which fits (1 point = 1 draw). If the Ducks had 3 draws, there would be 3 draws and the Ducks would have 0 points, but 3 draws give 3 points. ✗</p><p>The Ducks had <b>1</b> point.</p>",
   "hint": "Each draw gives out 2 points instead of 3. Find how many games each team drew."
  },
  {
   "id": "cp6-041",
   "skill": "COMP.6.CT",
   "standard": "COMP.6.CT.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "A 4 × 4 × 4 cube is painted red on all six faces and then cut into 64 small 1 × 1 × 1 cubes.<br>How many small cubes have red paint on exactly two faces? Enter your answer as a number.",
   "answer": "24",
   "explain": "<p><b>Strategy: find where each kind of cube lives.</b></p><p>Cubes with exactly 2 painted faces sit along the edges of the big cube, but not at the corners (corners have 3).</p><p>Each edge has 4 cubes; removing the 2 corners leaves 2. A cube has 12 edges, so there are 12 × 2 = <b>24</b> such cubes.</p>",
   "hint": "Where on the big cube do the two-painted-face cubes sit? How many per edge?"
  },
  {
   "id": "cp6-042",
   "skill": "COMP.6.CT",
   "standard": "COMP.6.CT.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "How many 3-digit whole numbers are multiples of 7? Enter your answer as a number.",
   "answer": "128",
   "explain": "<p><b>Strategy: count the multiples up to the top, then subtract the ones that are too small.</b></p><p>Multiples of 7 up to 999: 999 ÷ 7 = 142 R 5, so there are 142.</p><p>Multiples of 7 up to 99 (not 3-digit): 99 ÷ 7 = 14 R 1, so 14.</p><p>3-digit multiples: 142 − 14 = <b>128</b> (from 105 = 7 × 15 up to 994 = 7 × 142).</p>",
   "hint": "How many multiples of 7 are there from 1 to 999? From 1 to 99?"
  },
  {
   "id": "cp6-043",
   "skill": "COMP.6.CT",
   "standard": "COMP.6.CT.3",
   "difficulty": 1,
   "type": "mc",
   "stem": "Four pairs of partners, 8 people in all, come to a math-team party. Everyone shakes hands once with everyone else except their own partner.<br>How many handshakes are there?",
   "choices": [
    "28",
    "24",
    "48",
    "56"
   ],
   "answer": 1,
   "why": [
    "28 counts every pair of the 8 people, including the 4 partner pairs who don't shake.",
    null,
    "48 counts each handshake twice (once for each person). Divide by 2.",
    "56 is 8 × 7: it counts partners AND counts every handshake twice."
   ],
   "explain": "<p><b>Strategy: count from each person, then fix the double counting.</b></p><p>Each person shakes hands with 8 − 2 = 6 people (not themselves, not their partner).</p><p>8 × 6 = 48, but each handshake was counted twice (once by each person), so there are 48 ÷ 2 = <b>24</b> handshakes.</p><p>Check another way: all pairs of 8 people = 28, minus the 4 partner pairs = 24.</p>",
   "hint": "How many hands does each person shake? Did you count each handshake twice?"
  },
  {
   "id": "cp6-044",
   "skill": "COMP.6.CT",
   "standard": "COMP.6.CT.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "A 3 × 4 × 5 box made of 60 unit cubes is painted on its whole outside surface and then taken apart.<br>How many unit cubes have paint on exactly one face? Enter your answer as a number.",
   "answer": "22",
   "explain": "<p><b>Strategy: the one-face cubes are in the middle of each face.</b></p><p>On each face, remove the border row of cubes all around; what's left in the middle has exactly one painted face.</p><p>Faces 3 × 4 (two of them): middle is 1 × 2 = 2 each → 4.<br>Faces 4 × 5 (two of them): middle is 2 × 3 = 6 each → 12.<br>Faces 3 × 5 (two of them): middle is 1 × 3 = 3 each → 6.</p><p>Total: 4 + 12 + 6 = <b>22</b>.</p>",
   "hint": "On each face, the cubes along the edges have 2 or 3 painted faces. What's left in the middle?"
  },
  {
   "id": "cp6-045",
   "skill": "COMP.6.CT",
   "standard": "COMP.6.CT.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Every page in a book is numbered, starting with page 1. Printing all the page numbers uses exactly 600 digits.<br>How many pages does the book have? Enter your answer as a number.",
   "answer": "236",
   "explain": "<p><b>Strategy: count digits in blocks.</b></p><p>Pages 1–9: 9 digits.<br>Pages 10–99: 90 pages × 2 = 180 digits. Running total: 189.</p><p>Digits left: 600 − 189 = 411. Each 3-digit page uses 3 digits, so there are 411 ÷ 3 = 137 three-digit pages: pages 100 through 236.</p><p>The book has <b>236</b> pages.</p>",
   "hint": "How many digits do pages 1–99 use altogether?"
  },
  {
   "id": "cp6-046",
   "skill": "COMP.6.CT",
   "standard": "COMP.6.CT.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "How many 3-digit whole numbers are multiples of 6 but NOT multiples of 9? Enter your answer as a number.",
   "answer": "100",
   "explain": "<p><b>Strategy: count all, then subtract the ones you don't want.</b></p><p>3-digit multiples of 6: 999 ÷ 6 = 166 R 3 and 99 ÷ 6 = 16 R 3, so 166 − 16 = 150.</p><p>A multiple of 6 that is also a multiple of 9 is a multiple of 18. 3-digit multiples of 18: 999 ÷ 18 = 55 R 9 and 99 ÷ 18 = 5 R 9, so 55 − 5 = 50.</p><p>Answer: 150 − 50 = <b>100</b>.</p>",
   "hint": "Which numbers are multiples of both 6 and 9? Count them and take them away."
  },
  {
   "id": "cp6-047",
   "skill": "COMP.6.CT",
   "standard": "COMP.6.CT.3",
   "difficulty": 2,
   "type": "mc",
   "stem": "Two fair six-sided dice are rolled. What is the probability that the sum of the two numbers is a prime number?",
   "choices": [
    "{{5/11}}",
    "{{5/12}}",
    "{{1/2}}",
    "{{7/18}}"
   ],
   "answer": 1,
   "why": [
    "There are 11 possible sums, but they are not equally likely. Count the 36 equally likely pairs instead.",
    null,
    "Exactly half would be 18 of 36 pairs. Count again: only 15 pairs give a prime sum.",
    "That's 14 out of 36. You probably forgot that 2 (from 1 + 1) is a prime."
   ],
   "explain": "<p><b>Strategy: list the 36 equally likely outcomes by sum.</b></p><p>Prime sums possible: 2, 3, 5, 7, 11.</p><p>Ways: sum 2 → 1 way, sum 3 → 2 ways, sum 5 → 4 ways, sum 7 → 6 ways, sum 11 → 2 ways. Total 1 + 2 + 4 + 6 + 2 = 15.</p><p>Probability = {{15/36}} = <b>{{5/12}}</b>.</p>",
   "hint": "There are 6 × 6 = 36 equally likely pairs. Which sums are prime, and how many pairs make each?"
  },
  {
   "id": "cp6-048",
   "skill": "COMP.6.CT",
   "standard": "COMP.6.CT.3",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Ana, Ben, Cy, Dov and Eva line up in a row for a photo. Cy must stand at one of the two ends, and Ana and Ben refuse to stand next to each other.<br>How many different line-ups are possible? Enter your answer as a number.",
   "answer": "24",
   "explain": "<p><b>Strategy: place the fussy person first, then subtract the bad cases.</b></p><p>Cy has 2 choices (left end or right end). The other 4 people fill the remaining 4 spots in a row: 4 × 3 × 2 × 1 = 24 ways, for 2 × 24 = 48 line-ups in all.</p><p>Bad line-ups (Ana next to Ben): with Cy at an end, the other 4 spots are in a row. Glue Ana and Ben into one block: the block, Dov and Eva can be ordered 3 × 2 × 1 = 6 ways, and the block can be Ana–Ben or Ben–Ana, so 12 ways. For both ends: 2 × 12 = 24 bad line-ups.</p><p>Good line-ups: 48 − 24 = <b>24</b>.</p>",
   "hint": "First count all line-ups with Cy at an end. Then count the ones where Ana and Ben are stuck together."
  },
  {
   "id": "cp6-049",
   "skill": "COMP.6.CT",
   "standard": "COMP.6.CT.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A large cube is built from small unit cubes. The outside of the large cube is painted, and then it is taken apart. Exactly 96 of the small cubes have paint on exactly one face.<br>How many small cubes have no paint at all? Enter your answer as a number.",
   "answer": "64",
   "explain": "<p><b>Strategy: work backwards from the one-face count.</b></p><p>Suppose the big cube is n cubes on each edge. On each face, the one-face cubes form an (n − 2) × (n − 2) square in the middle, and there are 6 faces.</p><p>So 6 × (n − 2) × (n − 2) = 96, which means (n − 2) × (n − 2) = 16 and n − 2 = 4, so n = 6.</p><p>The unpainted cubes form the hidden inner cube of size (n − 2) × (n − 2) × (n − 2) = 4 × 4 × 4 = <b>64</b>.</p>",
   "hint": "Where are the one-painted-face cubes on each face? Divide 96 by 6 first."
  },
  {
   "id": "cp6-050",
   "skill": "COMP.6.CT",
   "standard": "COMP.6.CT.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "How many whole numbers from 1 to 1000 contain the digit 7 at least once? Enter your answer as a number.",
   "answer": "271",
   "explain": "<p><b>Strategy: count the opposite (numbers with NO 7) and subtract.</b></p><p>Write the numbers 0 to 999 with three digits (like 007, 042). A number with no 7 has 9 choices (0–9 except 7) for each digit: 9 × 9 × 9 = 729 numbers, including 000.</p><p>So from 1 to 999 there are 729 − 1 = 728 numbers with no 7, and 1000 has no 7 either, giving 729 numbers from 1 to 1000 without a 7.</p><p>Numbers with at least one 7: 1000 − 729 = <b>271</b>.</p>",
   "hint": "It's easier to count the numbers that have no 7 at all."
  },
  {
   "id": "cp6-051",
   "skill": "COMP.6.GE",
   "standard": "COMP.6.GE.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "In the staircase figure below, every corner is a right angle. The figure is 12 cm wide along the bottom and 8 cm tall along the left side.<br><svg viewBox='0 0 260 200' width='260' style='max-width:100%'><polygon points='40,160 220,160 220,130 175,130 175,100 130,100 130,70 85,70 85,40 40,40' fill='#dbeafe' stroke='black' stroke-width='2'/><text x='130' y='179.5' font-size='13' text-anchor='middle'>12 cm</text><text x='16.0' y='104.5' font-size='13' text-anchor='middle'>8 cm</text></svg><br>What is the perimeter of the figure, in centimeters? Enter your answer as a number.",
   "answer": "40",
   "explain": "<p><b>Strategy: slide the steps to make a rectangle.</b></p><p>Slide each little horizontal step up to the top edge and each vertical step out to the right edge. Together the horizontal steps make exactly 12 cm, and the vertical steps make exactly 8 cm.</p><p>So the perimeter is the same as a 12 × 8 rectangle: 2 × (12 + 8) = <b>40</b> cm.</p><p>You don't need to know the size of each step!</p>",
   "hint": "Imagine pushing every step out to make a rectangle. Does the perimeter change?"
  },
  {
   "id": "cp6-052",
   "skill": "COMP.6.GE",
   "standard": "COMP.6.GE.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "In a triangle, one angle measures 60°. Of the other two angles, one is twice as large as the other.<br>What is the measure, in degrees, of the largest angle of the triangle? Enter your answer as a number.",
   "answer": "80",
   "explain": "<p><b>Strategy: use the 180° rule and parts.</b></p><p>The angles of a triangle add to 180°, so the other two angles add to 180 − 60 = 120°.</p><p>One is twice the other: that's 1 part + 2 parts = 3 parts = 120°, so 1 part = 40°. The angles are 40° and 80°.</p><p>The angles are 60°, 40° and 80°, so the largest is <b>80</b>°.</p>",
   "hint": "The three angles add to 180°. Split what's left into 3 equal parts."
  },
  {
   "id": "cp6-053",
   "skill": "COMP.6.GE",
   "standard": "COMP.6.GE.2",
   "difficulty": 1,
   "type": "mc",
   "stem": "The net below is folded to make a cube. Which number ends up on the face opposite the 2?<br><svg viewBox='0 0 168 128' width='168' style='max-width:100%'><rect x='44' y='4' width='40' height='40' fill='white' stroke='black' stroke-width='2'/><text x='64.0' y='31.0' font-size='20' text-anchor='middle'>5</text><rect x='4' y='44' width='40' height='40' fill='white' stroke='black' stroke-width='2'/><text x='24.0' y='71.0' font-size='20' text-anchor='middle'>1</text><rect x='44' y='44' width='40' height='40' fill='white' stroke='black' stroke-width='2'/><text x='64.0' y='71.0' font-size='20' text-anchor='middle'>2</text><rect x='84' y='44' width='40' height='40' fill='white' stroke='black' stroke-width='2'/><text x='104.0' y='71.0' font-size='20' text-anchor='middle'>3</text><rect x='124' y='44' width='40' height='40' fill='white' stroke='black' stroke-width='2'/><text x='144.0' y='71.0' font-size='20' text-anchor='middle'>4</text><rect x='44' y='84' width='40' height='40' fill='white' stroke='black' stroke-width='2'/><text x='64.0' y='111.0' font-size='20' text-anchor='middle'>6</text></svg>",
   "choices": [
    "1",
    "3",
    "4",
    "6"
   ],
   "answer": 2,
   "why": [
    "1 is right next to 2 in the net, so it folds to a neighboring face, not the opposite one.",
    "3 is right next to 2 in the net, so it is a neighboring face.",
    null,
    "6 is attached to 2 (below it), so it becomes a neighboring face."
   ],
   "explain": "<p><b>Strategy: in a straight row of squares, skip one to find opposites.</b></p><p>The middle row 1, 2, 3, 4 wraps around the cube like a belt. In a belt of 4, faces that are two apart are opposite: 1 is opposite 3, and 2 is opposite <b>4</b>.</p><p>The 5 and 6 fold up and down to become the top and bottom, so they are opposite each other.</p>",
   "hint": "Faces touching 2 in the net can't be opposite it. In a row of four, which square is two steps away?"
  },
  {
   "id": "cp6-054",
   "skill": "COMP.6.GE",
   "standard": "COMP.6.GE.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "In the figure below, every corner is a right angle. The lengths shown are in centimeters (the 5 is the depth of the notch).<br><svg viewBox='0 0 212 180' width='212' style='max-width:100%'><polygon points='26,26 74,26 74,106 138,106 138,26 186,26 186,154 26,154' fill='#dbeafe' stroke='black' stroke-width='2'/><text x='106' y='173.2' font-size='13' text-anchor='middle'>10</text><text x='10.0' y='94.8' font-size='13' text-anchor='middle'>8</text><text x='50.0' y='19.6' font-size='13' text-anchor='middle'>3</text><text x='162.0' y='19.6' font-size='13' text-anchor='middle'>3</text><text x='64.4' y='70.8' font-size='13' text-anchor='middle'>5</text></svg><br>What is the area of the figure, in square centimeters? Enter your answer as a number.",
   "answer": "60",
   "explain": "<p><b>Strategy: take the big rectangle and subtract the missing notch.</b></p><p>The whole outline fits in a 10 × 8 rectangle with area 80.</p><p>The notch is cut from the top. Its width is 10 − 3 − 3 = 4 and its depth is 5, so its area is 4 × 5 = 20.</p><p>Area of the figure: 80 − 20 = <b>60</b> square centimeters.</p>",
   "hint": "Find the width of the notch first: the top edge is 10 cm long."
  },
  {
   "id": "cp6-055",
   "skill": "COMP.6.GE",
   "standard": "COMP.6.GE.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "The net below is folded to make a cube. What number is on the face opposite the 1?<br><svg viewBox='0 0 168 128' width='168' style='max-width:100%'><rect x='4' y='4' width='40' height='40' fill='white' stroke='black' stroke-width='2'/><text x='24.0' y='31.0' font-size='20' text-anchor='middle'>1</text><rect x='44' y='4' width='40' height='40' fill='white' stroke='black' stroke-width='2'/><text x='64.0' y='31.0' font-size='20' text-anchor='middle'>2</text><rect x='44' y='44' width='40' height='40' fill='white' stroke='black' stroke-width='2'/><text x='64.0' y='71.0' font-size='20' text-anchor='middle'>3</text><rect x='84' y='44' width='40' height='40' fill='white' stroke='black' stroke-width='2'/><text x='104.0' y='71.0' font-size='20' text-anchor='middle'>4</text><rect x='84' y='84' width='40' height='40' fill='white' stroke='black' stroke-width='2'/><text x='104.0' y='111.0' font-size='20' text-anchor='middle'>5</text><rect x='124' y='84' width='40' height='40' fill='white' stroke='black' stroke-width='2'/><text x='144.0' y='111.0' font-size='20' text-anchor='middle'>6</text></svg> Enter your answer as a number.",
   "answer": "4",
   "explain": "<p><b>Strategy: use the zigzag (Z-shape) rule, then check by folding.</b></p><p>Squares that touch in the net become neighbors, so 2 and 3 can't be opposite 1.</p><p>Squares 1, 2, 3, 4 form a zigzag of four squares. When a zigzag folds up, its two END squares land on opposite faces, so 1 is opposite 4.</p><p>Check by folding: put 3 on the bottom. 2 (above 3) folds up to be the back wall, and 1 (attached to the left of 2) wraps around to be the left wall. 4 (to the right of 3) folds up to be the right wall, 5 (below 4) becomes the front wall, and 6 closes the top.</p><p>Left and right walls are opposite, so the face opposite 1 is <b>4</b>. (Also 2 is opposite 5, and 3 is opposite 6.)</p>",
   "hint": "Choose one square to be the bottom and fold its neighbors up, one at a time."
  },
  {
   "id": "cp6-056",
   "skill": "COMP.6.GE",
   "standard": "COMP.6.GE.3",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Points A, B, C and D lie on a straight line in that order. AC = 13 cm, BD = 17 cm and AD = 24 cm.<br>How long is BC, in centimeters? Enter your answer as a number.",
   "answer": "6",
   "explain": "<p><b>Strategy: notice the overlap.</b></p><p>AC and BD together cover the whole segment AD, but the middle piece BC is covered twice.</p><p>So AC + BD = AD + BC, which means 13 + 17 = 24 + BC, so BC = 30 − 24 = <b>6</b> cm.</p><p>Check: AB = 24 − 17 = 7, CD = 24 − 13 = 11, and 7 + 6 + 11 = 24. ✓</p>",
   "hint": "Draw the line. Which piece gets counted twice when you add AC and BD?"
  },
  {
   "id": "cp6-057",
   "skill": "COMP.6.GE",
   "standard": "COMP.6.GE.3",
   "difficulty": 2,
   "type": "mc",
   "stem": "What is the smaller angle between the hour hand and the minute hand of a clock at 7:20?",
   "choices": [
    "80°",
    "90°",
    "110°",
    "100°"
   ],
   "answer": 3,
   "why": [
    "You moved the hour hand the wrong way. After 7:00 it moves toward the 8, away from the minute hand.",
    "That would be true if the hour hand stayed exactly on the 7. In 20 minutes it moves 10° further.",
    "The hour hand moves only {{1/2}}° per minute, so in 20 minutes it moves 10°, not 20°.",
    null
   ],
   "explain": "<p><b>Strategy: find where each hand points, in degrees from 12.</b></p><p>The minute hand at 20 minutes points at the 4: 20 × 6° = 120°.</p><p>The hour hand moves 30° per hour and {{1/2}}° per minute. At 7:20 it is at 7 × 30 + 20 × {{1/2}} = 210 + 10 = 220°.</p><p>Angle between: 220 − 120 = <b>100°</b>.</p>",
   "hint": "Don't forget that the hour hand keeps moving between the 7 and the 8."
  },
  {
   "id": "cp6-058",
   "skill": "COMP.6.GE",
   "standard": "COMP.6.GE.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Rectangle ABCD is 12 cm long (AB) and 8 cm tall (BC). Point E is the midpoint of side BC and point F is the midpoint of side CD.<br><svg viewBox='0 0 260 188' width='260' style='max-width:100%'><polygon points='22,22 238,22 238,166 22,166' fill='white' stroke='black' stroke-width='2'/><polygon points='22,22 238,94 130,166' fill='#fde68a' stroke='black' stroke-width='2'/><text x='11.200000000000001' y='16.6' font-size='13' text-anchor='middle'>A</text><text x='248.79999999999998' y='16.6' font-size='13' text-anchor='middle'>B</text><text x='248.79999999999998' y='180.4' font-size='13' text-anchor='middle'>C</text><text x='11.200000000000001' y='180.4' font-size='13' text-anchor='middle'>D</text><text x='252.4' y='99.39999999999999' font-size='13' text-anchor='middle'>E</text><text x='130' y='184.0' font-size='13' text-anchor='middle'>F</text></svg><br>What is the area of the shaded triangle AEF, in square centimeters? Enter your answer as a number.",
   "answer": "36",
   "explain": "<p><b>Strategy: subtract the unshaded right triangles from the rectangle.</b></p><p>Rectangle area: 12 × 8 = 96.</p><p>The three white corner triangles are right triangles:<br>• ABE: legs AB = 12 and BE = 4 → {{1/2}} × 12 × 4 = 24.<br>• ECF: legs EC = 4 and CF = 6 → {{1/2}} × 4 × 6 = 12.<br>• FDA: legs FD = 6 and DA = 8 → {{1/2}} × 6 × 8 = 24.</p><p>Shaded area: 96 − 24 − 12 − 24 = <b>36</b> square centimeters.</p>",
   "hint": "The shaded triangle is hard to measure directly. What's left when you remove it from the rectangle?"
  },
  {
   "id": "cp6-059",
   "skill": "COMP.6.GE",
   "standard": "COMP.6.GE.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A 3 × 3 × 3 cube is made of 27 small cubes. Three square tunnels are drilled straight through the big cube: one from the center of the front face to the center of the back face, one from the center of the left face to the center of the right face, and one from the center of the top face to the center of the bottom face. Each tunnel removes a whole row of small cubes.<br>How many small cubes are left? Enter your answer as a number.",
   "answer": "20",
   "explain": "<p><b>Strategy: count the removed cubes carefully, without double counting.</b></p><p>Each tunnel is a row of 3 small cubes, so 3 tunnels would seem to remove 9 cubes. But all three tunnels pass through the very center cube, so it was counted 3 times.</p><p>Removed: the center cube plus the 6 face-center cubes = 7 cubes.</p><p>Left: 27 − 7 = <b>20</b>.</p>",
   "hint": "Which small cube is part of all three tunnels?"
  },
  {
   "id": "cp6-060",
   "skill": "COMP.6.GE",
   "standard": "COMP.6.GE.3",
   "difficulty": 3,
   "type": "numeric",
   "stem": "The 16 dots below form a 4 × 4 square grid.<br><svg viewBox='0 0 130 130' width='130'><circle cx='20' cy='20' r='4' fill='black'/><circle cx='20' cy='50' r='4' fill='black'/><circle cx='20' cy='80' r='4' fill='black'/><circle cx='20' cy='110' r='4' fill='black'/><circle cx='50' cy='20' r='4' fill='black'/><circle cx='50' cy='50' r='4' fill='black'/><circle cx='50' cy='80' r='4' fill='black'/><circle cx='50' cy='110' r='4' fill='black'/><circle cx='80' cy='20' r='4' fill='black'/><circle cx='80' cy='50' r='4' fill='black'/><circle cx='80' cy='80' r='4' fill='black'/><circle cx='80' cy='110' r='4' fill='black'/><circle cx='110' cy='20' r='4' fill='black'/><circle cx='110' cy='50' r='4' fill='black'/><circle cx='110' cy='80' r='4' fill='black'/><circle cx='110' cy='110' r='4' fill='black'/></svg><br>How many squares of any size have all four corners on these dots? Count tilted squares too. Enter your answer as a number.",
   "answer": "20",
   "explain": "<p><b>Strategy: count by size, then look for tilted squares inside each frame.</b></p><p>Upright squares: 1 × 1: 9, 2 × 2: 4, 3 × 3: 1. That's 14.</p><p>Tilted squares: every tilted square fits snugly inside an upright \"frame\" square, touching each side once. A 2 × 2 frame holds 1 tilted square (corners at the side midpoints) and there are 4 such frames: 4. A 3 × 3 frame holds 2 tilted squares (corners 1 or 2 steps along each side), and there is 1 such frame: 2.</p><p>Total: 14 + 4 + 2 = <b>20</b>.</p>",
   "hint": "First count upright squares of each size. Then look for squares standing on a corner like a diamond."
  },
  {
   "id": "cp6-061",
   "skill": "COMP.6.PA",
   "standard": "COMP.6.PA.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Zoe strings beads in this repeating pattern: red, red, blue, green, green, green, red, red, blue, green, green, green, …<br>How many blue beads are among the first 100 beads? Enter your answer as a number.",
   "answer": "17",
   "explain": "<p><b>Strategy: find the cycle length and count full cycles.</b></p><p>The pattern repeats every 6 beads and has 1 blue bead per cycle.</p><p>100 = 6 × 16 + 4, so the first 96 beads are 16 full cycles with 16 blue beads.</p><p>Beads 97–100 are red, red, blue, green: one more blue.</p><p>Total: 16 + 1 = <b>17</b>.</p>",
   "hint": "How long is one cycle? How many full cycles fit in 100 beads, and what's left over?"
  },
  {
   "id": "cp6-062",
   "skill": "COMP.6.PA",
   "standard": "COMP.6.PA.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "The sequence 3, 7, 11, 15, 19, … keeps adding 4.<br>What is the 50th number in the sequence? Enter your answer as a number.",
   "answer": "199",
   "explain": "<p><b>Strategy: count the jumps, not the terms.</b></p><p>From the 1st term to the 50th term there are 49 jumps of 4.</p><p>50th term = 3 + 49 × 4 = 3 + 196 = <b>199</b>.</p>",
   "hint": "To get from the 1st term to the 50th, how many times do you add 4?"
  },
  {
   "id": "cp6-063",
   "skill": "COMP.6.PA",
   "standard": "COMP.6.PA.1",
   "difficulty": 1,
   "type": "mc",
   "stem": "January 1 of a certain year is a Monday, and the year is NOT a leap year (it has 365 days).<br>On what day of the week is December 31 of that same year?",
   "choices": [
    "Sunday",
    "Tuesday",
    "Saturday",
    "Monday"
   ],
   "answer": 3,
   "why": [
    "You went back a day. 364 days is exactly 52 weeks, so the day doesn't change.",
    "Tuesday would be January 1 of the NEXT year (365 days after January 1).",
    "You went back two days. 364 = 7 × 52, so December 31 is the same day as January 1.",
    null
   ],
   "explain": "<p><b>Strategy: use full weeks.</b></p><p>December 31 is day number 365, which is 364 days after January 1.</p><p>364 = 7 × 52, exactly 52 weeks, so December 31 is the same day of the week as January 1: <b>Monday</b>.</p>",
   "hint": "How many days after January 1 is December 31? Is that a whole number of weeks?"
  },
  {
   "id": "cp6-064",
   "skill": "COMP.6.PA",
   "standard": "COMP.6.PA.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "What is the ones digit of 3<sup>2026</sup>? Enter your answer as a number.",
   "answer": "9",
   "explain": "<p><b>Strategy: find the cycle of ones digits.</b></p><p>Ones digits of powers of 3: 3<sup>1</sup> = 3, 3<sup>2</sup> = 9, 3<sup>3</sup> = 27 → 7, 3<sup>4</sup> = 81 → 1, 3<sup>5</sup> → 3 again. The cycle is 3, 9, 7, 1 (length 4).</p><p>2026 = 4 × 506 + 2, so 3<sup>2026</sup> is in position 2 of the cycle: ones digit <b>9</b>.</p>",
   "hint": "Write the ones digits of 3, 9, 27, 81, 243, … What repeats?"
  },
  {
   "id": "cp6-065",
   "skill": "COMP.6.PA",
   "standard": "COMP.6.PA.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "A 1 × 1 grid of squares uses 4 toothpicks, a 2 × 2 grid uses 12 toothpicks, and a 3 × 3 grid uses 24 toothpicks (each toothpick is one side of a small square, and shared sides use only one toothpick).<br>How many toothpicks are needed for a 10 × 10 grid? Enter your answer as a number.",
   "answer": "220",
   "explain": "<p><b>Strategy: count horizontal and vertical toothpicks separately.</b></p><p>A 10 × 10 grid has 11 horizontal lines, each made of 10 toothpicks: 11 × 10 = 110.</p><p>It also has 11 vertical lines of 10 toothpicks each: another 110.</p><p>Total: 110 + 110 = <b>220</b>. (Check the rule on 3 × 3: 2 × 4 × 3 = 24. ✓)</p>",
   "hint": "How many horizontal lines does the grid have, and how long is each one?"
  },
  {
   "id": "cp6-066",
   "skill": "COMP.6.PA",
   "standard": "COMP.6.PA.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "In a sequence of whole numbers, each number after the second is the sum of the two numbers before it. The 3rd number is 7 and the 6th number is 31.<br>What is the 8th number? Enter your answer as a number.",
   "answer": "81",
   "explain": "<p><b>Strategy: work the sequence backwards (or guess and check).</b></p><p>Call the 4th number x. Then the 5th is 7 + x and the 6th is x + (7 + x) = 2x + 7.</p><p>2x + 7 = 31, so x = 12. The 5th number is 19.</p><p>Continue: 7th = 19 + 31 = 50, 8th = 31 + 50 = <b>81</b>.</p><p>(Going back: the 2nd is 12 − 7 = 5 and the 1st is 7 − 5 = 2, so the sequence is 2, 5, 7, 12, 19, 31, 50, 81.)</p>",
   "hint": "Guess the 4th number and build forward to see if you reach 31."
  },
  {
   "id": "cp6-067",
   "skill": "COMP.6.PA",
   "standard": "COMP.6.PA.1",
   "difficulty": 2,
   "type": "mc",
   "stem": "As a decimal, {{1/7}} = 0.142857142857…, where the six digits 142857 repeat forever.<br>What digit is in the 2025th place after the decimal point?",
   "choices": [
    "2",
    "4",
    "8",
    "7"
   ],
   "answer": 0,
   "why": [
    null,
    "4 is in place 2 of the cycle. 2025 leaves remainder 3 when divided by 6, so you're one place early.",
    "8 is in place 4 of the cycle. You're one place too far: 2025 leaves remainder 3.",
    "7 ends the cycle (place 6). That would be right only if 2025 were a multiple of 6, but it isn't."
   ],
   "explain": "<p><b>Strategy: divide by the cycle length and use the remainder.</b></p><p>The cycle 1, 4, 2, 8, 5, 7 has length 6.</p><p>2025 = 6 × 337 + 3, so after 337 full cycles we need the 3rd digit of the cycle: <b>2</b>.</p>",
   "hint": "Divide 2025 by 6. The remainder tells you which spot in the cycle you land on."
  },
  {
   "id": "cp6-068",
   "skill": "COMP.6.PA",
   "standard": "COMP.6.PA.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Ivan writes the counting numbers in a row with no spaces: 123456789101112131415…<br>What is the 2025th digit he writes? Enter your answer as a number.",
   "answer": "1",
   "explain": "<p><b>Strategy: count digits block by block.</b></p><p>1–9 use 9 digits. 10–99 use 90 × 2 = 180 digits. Together: 189 digits.</p><p>Digits still needed: 2025 − 189 = 1836. Three-digit numbers use 3 digits each, and 1836 ÷ 3 = 612 exactly.</p><p>So the 2025th digit is the LAST digit of the 612th three-digit number. The three-digit numbers start at 100, so the 612th is 100 + 611 = 711.</p><p>The last digit of 711 is <b>1</b>.</p>",
   "hint": "How many digits do the one-digit and two-digit numbers use together?"
  },
  {
   "id": "cp6-069",
   "skill": "COMP.6.PA",
   "standard": "COMP.6.PA.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "The counting numbers are arranged in rows like this:<br>Row 1: 1<br>Row 2: 2 3<br>Row 3: 4 5 6<br>Row 4: 7 8 9 10<br>…<br>Each row has one more number than the row before. In which row is the number 2025? Enter your answer as a number.",
   "answer": "64",
   "explain": "<p><b>Strategy: the last number of each row is a triangular number.</b></p><p>Row n ends at 1 + 2 + … + n = n × (n + 1) ÷ 2.</p><p>Try n = 63: 63 × 64 ÷ 2 = 2016. Try n = 64: 64 × 65 ÷ 2 = 2080.</p><p>Row 63 ends at 2016 and row 64 runs from 2017 to 2080, so 2025 is in row <b>64</b>.</p>",
   "hint": "What's the last number in row 4? Row 5? Row n?"
  },
  {
   "id": "cp6-070",
   "skill": "COMP.6.PA",
   "standard": "COMP.6.PA.1",
   "difficulty": 3,
   "type": "mc",
   "stem": "Five lily pads, numbered 1 to 5, sit in a circle in order (after pad 5 comes pad 1). A frog starts on pad 5. On every jump, if the frog is on an odd-numbered pad it jumps 1 pad forward, and if it is on an even-numbered pad it jumps 2 pads forward.<br>Which pad is the frog on after 2025 jumps?",
   "choices": [
    "Pad 1",
    "Pad 2",
    "Pad 3",
    "Pad 4"
   ],
   "answer": 3,
   "why": [
    "The frog is on pad 1 after jumps 1, 4, 7, … (one more than a multiple of 3). 2025 is a multiple of 3.",
    "The frog is on pad 2 after jumps 2, 5, 8, … 2025 is a multiple of 3, not 2 more than one.",
    "The frog never lands on pad 3: from pad 2 it jumps straight to pad 4.",
    null
   ],
   "explain": "<p><b>Strategy: act it out until it repeats.</b></p><p>Start on 5 (odd) → jump 1 → pad 1 (after jump 1).<br>Pad 1 (odd) → pad 2 (jump 2).<br>Pad 2 (even) → pad 4 (jump 3).<br>Pad 4 (even) → 4 + 2 = 6 → pad 1 (jump 4).</p><p>From then on the frog cycles 1, 2, 4, 1, 2, 4, … After jumps 1, 2, 3 it is on pads 1, 2, 4, so after any multiple of 3 jumps it is on pad 4.</p><p>2025 = 3 × 675, so the frog is on <b>pad 4</b>.</p>",
   "hint": "Act out the first several jumps and look for a repeating loop."
  }
 ]
});
