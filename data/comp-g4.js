KIDS_BANK.register({
 "subject": "comp",
 "grade": 4,
 "benchmarks": {
  "COMP.4.AR.1": "Shortcuts: distributive property, pairing and patterns",
  "COMP.4.AR.2": "Defined operations",
  "COMP.4.AR.3": "Order of operations, missing numbers and number diagrams",
  "COMP.4.NT.1": "Digits, place value and number pairs",
  "COMP.4.NT.2": "Cryptarithms (letter puzzles)",
  "COMP.4.NT.3": "Divisibility, factors and multiples",
  "COMP.4.NT.4": "Remainders",
  "COMP.4.WP.1": "Two kinds (heads and legs, packs)",
  "COMP.4.WP.2": "Ages and age ratios",
  "COMP.4.WP.3": "Money, unit price and exchanges",
  "COMP.4.WP.4": "Rates and working backwards",
  "COMP.4.LG.1": "True/false statements, knights and knaves",
  "COMP.4.LG.2": "Ordering and positions",
  "COMP.4.LG.3": "Clues, matching and being sure",
  "COMP.4.CT.1": "Lists, arrangements and combinations",
  "COMP.4.CT.2": "Handshakes and tournaments",
  "COMP.4.CT.3": "Counting digits and pages",
  "COMP.4.CT.4": "Shapes in figures and painted cubes",
  "COMP.4.GE.1": "Area and perimeter of composite figures",
  "COMP.4.GE.2": "Segments and midpoints",
  "COMP.4.GE.3": "Angles, cubes and nets",
  "COMP.4.PA.1": "Repeating cycles and calendars",
  "COMP.4.PA.2": "Number sequences",
  "COMP.4.PA.3": "Growing patterns"
 },
 "skills": [
  {
   "id": "COMP.4.AR",
   "strand": "Clever arithmetic",
   "name": "Clever arithmetic",
   "desc": "Use the distributive property and pairing shortcuts, work with defined operations (including fraction results), and solve missing-number diagrams."
  },
  {
   "id": "COMP.4.NT",
   "strand": "Number puzzles",
   "name": "Number puzzles",
   "desc": "Solve puzzles about digits and number pairs, letter subtraction puzzles, divisibility and factors, and remainders."
  },
  {
   "id": "COMP.4.WP",
   "strand": "Word problems",
   "name": "Word problems",
   "desc": "Solve two-kinds problems, age problems with ratios, unit price and exchange chains, and rate or work-backwards problems."
  },
  {
   "id": "COMP.4.LG",
   "strand": "Logic",
   "name": "Logic",
   "desc": "Reason about true and false statements, knights and knaves, ordering and positions, and clue puzzles."
  },
  {
   "id": "COMP.4.CT",
   "strand": "Counting",
   "name": "Counting",
   "desc": "Count arrangements, games, digits used to write numbers, and shapes and cubes in figures."
  },
  {
   "id": "COMP.4.GE",
   "strand": "Geometry & spatial",
   "name": "Geometry & spatial",
   "desc": "Find areas and perimeters of composite figures, lengths with midpoints, clock angles, and solve cube and net puzzles."
  },
  {
   "id": "COMP.4.PA",
   "strand": "Patterns & sequences",
   "name": "Patterns & sequences",
   "desc": "Count within repeating cycles and calendars, find terms of number sequences, and extend growing patterns."
  }
 ],
 "lessons": [
  {
   "skill": "COMP.4.AR",
   "title": "Calculate Like a Champion",
   "bigIdea": "Look for structure before you compute: a common factor, pairs with equal sums, or a rule you can run backwards.",
   "html": "<p>Contest arithmetic rewards <b>noticing</b>. The numbers are chosen so that a shortcut exists.</p><div class='callout'>If the same number is in every product, pull it out: 23 × 6 + 77 × 6 = (23 + 77) × 6 = 600.</div><p><b>Pairing.</b> For 1 + 2 + … + 20, pair 1 with 20, 2 with 19, and so on. Each pair is 21 and there are 10 pairs: 210.</p><p><b>Order of operations.</b> Parentheses first. Then × and ÷ from <i>left to right</i>, then + and − from left to right. Multiplication does not always come before division!</p><p><b>Defined operations.</b> A made-up symbol is just a recipe. Write the recipe, swap in the numbers, and do the inside one first. If the answer is a fraction, simplify it.</p><p><b>Working backwards.</b> If □ × □ − 7 = 74, undo the steps in reverse: add 7, then ask which number times itself makes 81.</p><p><b>Number diagrams.</b> When circles are shared by boxes, start with the box that has the fewest possibilities.</p><p>Common mistakes: doing ÷ and × in the wrong order and forgetting to simplify a fraction answer.</p>",
   "example": {
    "problem": "Compute 17 × 25 + 25 × 23 + 60 × 25.",
    "steps": [
     "Every product has a 25.",
     "Pull it out: 25 × (17 + 23 + 60).",
     "17 + 23 + 60 = 100.",
     "25 × 100 = 2500."
    ],
    "answer": "2500"
   },
   "tips": [
    "Scan for a repeated factor or friendly pairs.",
    "Copy defined-operation rules carefully.",
    "Check backwards answers by plugging them in."
   ]
  },
  {
   "skill": "COMP.4.NT",
   "title": "Number Sleuth",
   "bigIdea": "Use number rules as clues: digit sums for 3 and 9, factor pairs, remainders, and column-by-column logic for letter puzzles.",
   "html": "<p>Number puzzles test how well you know how numbers are built.</p><div class='callout'>A number is divisible by 9 (or 3) exactly when its <b>digit sum</b> is.</div><p><b>Factors.</b> List factor pairs from the outside in: 1 × 36, 2 × 18, 3 × 12, ... Stop when the pair meets in the middle.</p><p><b>Number pairs.</b> If you know the sum and the difference, take away the difference and halve. If you know the product and the sum, list factor pairs and test sums.</p><p><b>Remainders.</b> If a number leaves a remainder 1 less than every divisor, the number plus 1 is a common multiple.</p><p><b>Letter puzzles.</b> Turn subtraction into addition: ABC − CB = AC means AC + CB = ABC. Then start with the biggest place (what can the first digit be?) or the ones column.</p><p><b>Reversed digits.</b> AB − BA always equals 9 × (A − B).</p><p>Common mistakes: counting a square factor (like 6 in 6 × 6) twice, and forgetting that different letters must be different digits.</p>",
   "example": {
    "problem": "Two numbers have sum 40 and difference 12. What is the larger one?",
    "steps": [
     "Take away the difference: 40 − 12 = 28.",
     "Split equally: 28 ÷ 2 = 14 (the smaller one).",
     "Add back the difference: 14 + 12 = 26.",
     "Check: 26 + 14 = 40 and 26 − 14 = 12 ✓."
    ],
    "answer": "26"
   },
   "tips": [
    "Check every letter puzzle answer by redoing the arithmetic.",
    "Divisibility rules save lots of long division.",
    "List factor pairs in order so you don't miss one."
   ]
  },
  {
   "skill": "COMP.4.WP",
   "title": "Word Problem Strategies",
   "bigIdea": "Name your strategy before you calculate: pretend-and-fix, unit rate, same difference, or work backwards.",
   "html": "<p>Strong problem solvers decide <b>how</b> to attack a problem before doing any math.</p><p><b>Two kinds (heads and legs).</b> Pretend every item is the smaller kind. Count what is missing, then divide by the difference per item.</p><p><b>Ages.</b> The difference between two people's ages never changes. If Mom is 3 times as old as Mia, the difference is 2 times Mia's age.</p><p><b>Unit price.</b> Change to the same units (16 ounces = 1 pound, cents instead of dollars), then find the price of ONE unit.</p><p><b>Exchange chains.</b> Trade one step at a time: if 5 marbles = 2 shells, make groups of 5 marbles.</p><p><b>Rates.</b> Find what one worker, cat or machine does in one time period, then scale up.</p><p><b>Work backwards.</b> Start from the end. Undo halving by doubling and undo spending by adding back.</p><div class='callout'>Always plug your answer back into the story.</div><p>Common mistakes: mixing ounces and pounds, and answering for the wrong kind (bicycles instead of tricycles).</p>",
   "example": {
    "problem": "Ray is 6 and his aunt is 34. In how many years will his aunt be 3 times his age?",
    "steps": [
     "The difference is always 34 − 6 = 28.",
     "When she is 3 times his age, the difference is 2 times his age.",
     "So Ray will be 28 ÷ 2 = 14.",
     "That is 14 − 6 = 8 years from now (aunt 42 = 3 × 14 ✓)."
    ],
    "answer": "8 years"
   },
   "tips": [
    "Write units next to every number.",
    "A table keeps guess-and-check organized.",
    "Reread the question before you answer."
   ]
  },
  {
   "skill": "COMP.4.LG",
   "title": "Logic Like a Pro",
   "bigIdea": "Find the clue that breaks the puzzle open: a contradiction, an impossible sentence, or the worst-case pick.",
   "html": "<p>Logic problems are solved by careful case checking. You don't need fancy math, just patience and good notes.</p><div class='callout'>Look for two sentences that <b>can't both be true</b>. That tells you right away where the liar or the mistake is.</div><p><b>“Exactly one is true.”</b> Make a table: each case is a row, each sentence is a column. Mark T or F and count.</p><p><b>Knights and knaves.</b> No one on the island can say “I am a knave.” A knight would be lying and a knave would be telling the truth. Use that to start.</p><p><b>Ordering.</b> Turn every clue into a chain like Sam > Ola > Pia. In a race, places ahead plus places behind plus you equals the total.</p><p><b>Circles.</b> Directly across means halfway around.</p><p><b>Being sure.</b> Picture the unluckiest picks. One more than that is guaranteed.</p><p>Common mistakes: forgetting to count the person themselves in a line, and stopping before checking that your answer fits every clue.</p>",
   "example": {
    "problem": "Kai says: “Lu is a knave.” Lu says: “Kai and I are the same type.” Who is a knight?",
    "steps": [
     "Suppose Kai is a knight. Then Lu is a knave, and Lu's sentence is false: they are different types. Kai knight, Lu knave are different ✓.",
     "Suppose Kai is a knave. Then Lu is a knight, so Lu's sentence is true: they are the same type. But they aren't ✗.",
     "Only the first case works."
    ],
    "answer": "Kai is the knight"
   },
   "tips": [
    "Write T/F tables for 'only one true' puzzles.",
    "Try a case, follow it to the end, and look for a contradiction.",
    "Check the final answer against every clue."
   ]
  },
  {
   "skill": "COMP.4.CT",
   "title": "Counting Without Double Counting",
   "bigIdea": "Organize first: multiply independent choices, divide out double counts, and sort shapes by size or position.",
   "html": "<p>Counting problems look easy, but it is easy to miss cases or count some twice.</p><div class='callout'>Choices in a row <b>multiply</b>. If order doesn't matter (games, handshakes), <b>divide</b> by 2.</div><p><b>Arrangements.</b> 4 people in a line: 4 × 3 × 2 × 1 = 24.</p><p><b>Games and handshakes.</b> With n people, each shakes n − 1 hands, but each handshake has two people: n × (n − 1) ÷ 2.</p><p><b>Digits and pages.</b> Pages 1–9 use 9 digits, 10–99 use 180 digits, 100–999 use 3 digits each. To count a digit like 1, count each place separately.</p><p><b>Coins.</b> Make an organized list starting with the biggest coin.</p><p><b>Shapes in figures.</b> Find a feature every shape shares (the same top point, the same base line) and count around it. For painted cubes, think corners (3 faces), edges (2 faces), faces (1 face) and inside (0).</p><p>Common mistakes: counting AB and BA as different games, and forgetting that 2-digit numbers start at 10.</p>",
   "example": {
    "problem": "How many digits are used to number pages 1 through 120?",
    "steps": [
     "Pages 1–9: 9 digits.",
     "Pages 10–99: 90 pages × 2 = 180 digits.",
     "Pages 100–120: 21 pages × 3 = 63 digits.",
     "Total: 9 + 180 + 63 = 252."
    ],
    "answer": "252"
   },
   "tips": [
    "Write the pattern for small cases first.",
    "Check counts two ways when you can.",
    "Label points in a figure so you can name each shape."
   ]
  },
  {
   "skill": "COMP.4.GE",
   "title": "Geometry Tricks",
   "bigIdea": "Draw, label and look for what doesn't change: slid sides keep a perimeter, midpoints make equal halves, and shared heights compare areas.",
   "html": "<p>Geometry problems reward a careful drawing with every length labeled.</p><div class='callout'>For a shape with only right angles, you can <b>slide</b> sides outward to make a rectangle with the same perimeter.</div><p><b>Area and perimeter.</b> Area = length × width. If you know the area and one side, divide to find the other side.</p><p><b>Midpoints.</b> A midpoint cuts a segment into two equal halves. Write the equal parts on your drawing, then add.</p><p><b>Shared sides.</b> Rectangles in the same row share a height, so their areas compare like their widths. That's how you find a missing area in a grid.</p><p><b>Clock angles.</b> Neighboring numbers on a clock are 30° apart.</p><p><b>Cube nets.</b> Faces that touch in the net touch on the cube. In a straight strip, faces one square apart are opposite.</p><p>Common mistakes: adding only the labeled sides of an L-shape and forgetting the unlabeled ones, and thinking a face next to C in the net could be opposite it.</p>",
   "example": {
    "problem": "M is the midpoint of AB and AB = 14. P is on MB with MP = 3. How long is AP?",
    "steps": [
     "M is the midpoint, so AM = 7.",
     "P is past M toward B, so AP = AM + MP.",
     "AP = 7 + 3 = 10."
    ],
    "answer": "10"
   },
   "tips": [
    "Draw the figure big and label everything.",
    "Check perimeters by walking around the whole shape.",
    "Use opposite-face pairs to check net answers."
   ]
  },
  {
   "skill": "COMP.4.PA",
   "title": "Cycles and Sequences",
   "bigIdea": "Repeating things are counted by full cycles plus leftovers; growing lists are found by counting jumps.",
   "html": "<p>Many contest problems hide a pattern. Once you see the <b>cycle</b> or the <b>rule</b>, you can jump far ahead without listing everything.</p><div class='callout'>Position n in a cycle of length k: divide n by k. The remainder tells you the spot in the cycle (remainder 0 means the <b>last</b> spot).</div><p><b>Counting in cycles.</b> Count how many of the thing are in one full cycle, multiply by the number of full cycles, then check the leftovers one by one.</p><p><b>Calendars.</b> Weekdays repeat every 7 days. A 30-day month is 4 weeks + 2 days, so only two weekdays appear 5 times: the weekdays of the 1st and the 2nd.</p><p><b>Two cycles together.</b> Two cycles of length 3 and 5 line up again every 15 steps.</p><p><b>Arithmetic sequences.</b> Same jump each time. The nth number = first + (n − 1) jumps. The count of numbers = jumps + 1.</p><p><b>Growing jumps.</b> If the differences go 4, 6, 8, the next difference is 10.</p><p>Common mistakes: using n jumps instead of n − 1, and ignoring the leftover part of a cycle.</p>",
   "example": {
    "problem": "A light blinks green, green, red, green, green, red, … How many reds in the first 50 blinks?",
    "steps": [
     "The cycle has 3 blinks with 1 red.",
     "50 = 16 × 3 + 2.",
     "16 full cycles give 16 reds.",
     "The 2 leftover blinks are green, green: no more reds. Total 16."
    ],
    "answer": "16"
   },
   "tips": [
    "Write position numbers under the first cycle.",
    "Check with a small case you can count.",
    "Line up two cycles by listing their matching positions."
   ]
  }
 ],
 "passages": [],
 "items": [
  {
   "id": "cp4-001",
   "skill": "COMP.4.AR",
   "standard": "COMP.4.AR.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Compute the clever way: <b>36 × 7 + 7 × 44 + 20 × 7</b>. Enter your answer as a number.",
   "answer": "700",
   "explain": "Strategy: distributive property. Every product has a 7, so pull it out: 7 × (36 + 44 + 20) = 7 × 100 = <b>700</b>.",
   "hint": "What number appears in all three products?"
  },
  {
   "id": "cp4-002",
   "skill": "COMP.4.AR",
   "standard": "COMP.4.AR.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Compute: <b>999 + 999 × 9</b>. Enter your answer as a number.",
   "answer": "9990",
   "explain": "Strategy: distributive property. 999 is 999 × 1, so the sum is 999 × (1 + 9) = 999 × 10 = <b>9990</b>.",
   "hint": "Think of 999 as 999 × 1."
  },
  {
   "id": "cp4-003",
   "skill": "COMP.4.AR",
   "standard": "COMP.4.AR.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "What number goes in the box? <b>(□ − 15) × 4 = 100</b> Enter your answer as a number.",
   "answer": "40",
   "explain": "Strategy: work backwards. Something times 4 is 100, so (□ − 15) = 25. Then □ = 25 + 15 = <b>40</b>.",
   "hint": "First find what (□ − 15) must be."
  },
  {
   "id": "cp4-004",
   "skill": "COMP.4.AR",
   "standard": "COMP.4.AR.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "The operation <b>a ⊕ b</b> means a × b − (a + b). For example, 5 ⊕ 2 = 10 − 7 = 3. What is <b>(3 ⊕ 4) ⊕ 2</b>? Enter your answer as a number.",
   "answer": "3",
   "explain": "Strategy: inside parentheses first. 3 ⊕ 4 = 12 − 7 = 5. Then 5 ⊕ 2 = 10 − 7 = <b>3</b>.",
   "hint": "Find 3 ⊕ 4 first, then use the answer in the next ⊕."
  },
  {
   "id": "cp4-005",
   "skill": "COMP.4.AR",
   "standard": "COMP.4.AR.3",
   "difficulty": 2,
   "type": "mc",
   "stem": "What is <b>48 ÷ 6 × 2 + 4</b>?",
   "choices": [
    "8",
    "20",
    "48",
    "3"
   ],
   "answer": 1,
   "why": [
    "You multiplied 6 × 2 first. Multiplication and division are done left to right, so divide 48 ÷ 6 first.",
    null,
    "You added 2 + 4 first. Addition comes after multiplying and dividing.",
    "You did all of 6 × 2 + 4 = 16 first. There are no parentheses telling you to."
   ],
   "explain": "Strategy: order of operations. × and ÷ go left to right before +: 48 ÷ 6 = 8, then 8 × 2 = 16, then 16 + 4 = <b>20</b>.",
   "hint": "× and ÷ are equal partners: do them from left to right."
  },
  {
   "id": "cp4-006",
   "skill": "COMP.4.AR",
   "standard": "COMP.4.AR.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Compute: <b>2 + 4 + 6 + … + 48 + 50</b> (all the even numbers from 2 to 50). Enter your answer as a number.",
   "answer": "650",
   "explain": "Strategy: pair the ends. 2 + 50 = 52, 4 + 48 = 52, and so on. There are 25 even numbers, which make 12 pairs of 52 with 26 left in the middle: 12 × 52 + 26 = 624 + 26 = <b>650</b>. (Or: 25 numbers with average 26 gives 25 × 26 = 650.)",
   "hint": "Add the first and last numbers. Then the second and second-to-last. Notice anything?"
  },
  {
   "id": "cp4-007",
   "skill": "COMP.4.AR",
   "standard": "COMP.4.AR.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "The operation <b>a ⊘ b</b> means (a + b) ÷ (a × b): add the two numbers, then divide by their product. For example, 2 ⊘ 3 = {{5/6}}. What is <b>4 ⊘ 6</b>? Write your answer as a fraction in simplest form. Enter your answer as a number.",
   "answer": "5/12",
   "explain": "Strategy: follow the rule, then simplify. 4 ⊘ 6 = (4 + 6) ÷ (4 × 6) = {{10/24}}. Divide top and bottom by 2: <b>{{5/12}}</b>.",
   "hint": "Top: add the numbers. Bottom: multiply them. Then simplify."
  },
  {
   "id": "cp4-008",
   "skill": "COMP.4.AR",
   "standard": "COMP.4.AR.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "The operation <b>a ▲ b</b> means a × a − b. For example, 5 ▲ 3 = 25 − 3 = 22. If <b>□ ▲ 7 = 74</b>, what whole number is in the box? Enter your answer as a number.",
   "answer": "9",
   "explain": "Strategy: work backwards. □ × □ − 7 = 74, so □ × □ = 81. Since 9 × 9 = 81, the box is <b>9</b>.",
   "hint": "Undo the − 7 first. What number times itself gives the result?"
  },
  {
   "id": "cp4-009",
   "skill": "COMP.4.AR",
   "standard": "COMP.4.AR.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Notice: 11 × 11 = 121 and 111 × 111 = 12321. What is the <b>sum of the digits</b> of 11111 × 11111? Enter your answer as a number.",
   "answer": "25",
   "explain": "Strategy: find the pattern. 11 × 11 = 121, 111 × 111 = 12321, 1111 × 1111 = 1234321, so 11111 × 11111 = 123454321. Digit sum: 1+2+3+4+5+4+3+2+1 = <b>25</b>. (Another way: the digit sum is 5 × 5 = 25, just like 3 × 3 = 9 for 12321.)",
   "hint": "Write out 1111 × 1111 using the pattern, then 11111 × 11111."
  },
  {
   "id": "cp4-010",
   "skill": "COMP.4.AR",
   "standard": "COMP.4.AR.3",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Each box is the <b>product</b> of the two whole numbers in the circles at the ends of its side. What number goes in the top circle?<br><svg viewBox='0 0 160 130' width='190' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif' font-size='14' text-anchor='middle'><line x1='80' y1='20' x2='20' y2='110' stroke='black'/><line x1='80' y1='20' x2='140' y2='110' stroke='black'/><line x1='20' y1='110' x2='140' y2='110' stroke='black'/><circle cx='80' cy='20' r='13' fill='white' stroke='black'/><text x='80' y='25'>?</text><circle cx='20' cy='110' r='13' fill='white' stroke='black'/><circle cx='140' cy='110' r='13' fill='white' stroke='black'/><rect x='36' y='53' width='26' height='20' fill='white' stroke='black'/><text x='49' y='68'>12</text><rect x='98' y='53' width='26' height='20' fill='white' stroke='black'/><text x='111' y='68'>20</text><rect x='67' y='100' width='26' height='20' fill='white' stroke='black'/><text x='80' y='115'>15</text></svg> Enter your answer as a number.",
   "answer": "4",
   "explain": "Strategy: use the shared circles. The bottom-left circle times the bottom-right circle is 15, so they are 1 and 15, or 3 and 5. The left side is 12 and the right side is 20. Both 12 and 20 must be divisible by these circles: 3 divides 12 and 5 divides 20, so left = 3 and right = 5. Then top = 12 ÷ 3 = <b>4</b>. Check: 4 × 5 = 20 ✓.",
   "hint": "Start with the bottom box, 15. Which pairs of whole numbers multiply to 15?"
  },
  {
   "id": "cp4-011",
   "skill": "COMP.4.NT",
   "standard": "COMP.4.NT.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "What is the largest 4-digit number whose digits are all <b>odd</b> and all <b>different</b>? Enter your answer as a number.",
   "answer": "9753",
   "explain": "Strategy: biggest digits on the left. The odd digits are 1, 3, 5, 7, 9. Use the four biggest in order: <b>9753</b>.",
   "hint": "List the odd digits. Which four should you use, and in what order?"
  },
  {
   "id": "cp4-012",
   "skill": "COMP.4.NT",
   "standard": "COMP.4.NT.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "How many whole numbers divide <b>36</b> evenly (how many factors does 36 have)? Enter your answer as a number.",
   "answer": "9",
   "explain": "Strategy: list factor pairs. 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6. That gives 1, 2, 3, 4, 6, 9, 12, 18, 36: <b>9</b> factors (6 is counted once).",
   "hint": "Write factor pairs that multiply to 36. Be careful with 6 × 6."
  },
  {
   "id": "cp4-013",
   "skill": "COMP.4.NT",
   "standard": "COMP.4.NT.4",
   "difficulty": 1,
   "type": "numeric",
   "stem": "What is the remainder when 100 is divided by 7? Enter your answer as a number.",
   "answer": "2",
   "explain": "Strategy: find the nearest multiple. 7 × 14 = 98, and 100 − 98 = <b>2</b>.",
   "hint": "Which multiple of 7 is just below 100?"
  },
  {
   "id": "cp4-014",
   "skill": "COMP.4.NT",
   "standard": "COMP.4.NT.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "AB and BA are 2-digit numbers made of digits A and B (A and B are different, and neither is 0). <b>AB − BA = 45</b> and <b>A × B = 14</b>. What is the number AB? Enter your answer as a number.",
   "answer": "72",
   "explain": "Strategy: use the 9 pattern. AB − BA is always 9 × (A − B), so 9 × (A − B) = 45 and A − B = 5. Digits that differ by 5 and multiply to 14: 7 and 2. So AB = <b>72</b>. Check: 72 − 27 = 45 ✓.",
   "hint": "Try some examples: 52 − 25, 83 − 38. What do you notice about the answers?"
  },
  {
   "id": "cp4-015",
   "skill": "COMP.4.NT",
   "standard": "COMP.4.NT.3",
   "difficulty": 2,
   "type": "numeric",
   "stem": "What is the smallest whole number (greater than 0) that is divisible by 2, 3, 4, 5 and 6? Enter your answer as a number.",
   "answer": "60",
   "explain": "Strategy: build the least common multiple. It must be a multiple of 4 and of 3 and of 5: 4 × 3 × 5 = 60. 60 is also divisible by 2 and 6. The answer is <b>60</b>.",
   "hint": "A multiple of 4 is already a multiple of 2. A multiple of 4 and 3 is already a multiple of 6."
  },
  {
   "id": "cp4-016",
   "skill": "COMP.4.NT",
   "standard": "COMP.4.NT.3",
   "difficulty": 2,
   "type": "numeric",
   "stem": "The 3-digit number <b>5□2</b> is divisible by 9. What digit is in the box? Enter your answer as a number.",
   "answer": "2",
   "explain": "Strategy: digit-sum test. A number is divisible by 9 when its digits add to a multiple of 9. 5 + □ + 2 = 7 + □. The only digit that makes 9 is <b>2</b> (making 18 would need □ = 11). Check: 522 = 9 × 58 ✓.",
   "hint": "Use the divisibility rule for 9: add the digits."
  },
  {
   "id": "cp4-017",
   "skill": "COMP.4.NT",
   "standard": "COMP.4.NT.3",
   "difficulty": 2,
   "type": "mc",
   "stem": "Which number has <b>exactly 3</b> factors?",
   "choices": [
    "12",
    "15",
    "8",
    "25"
   ],
   "answer": 3,
   "why": [
    "12 has 6 factors: 1, 2, 3, 4, 6, 12.",
    "15 has 4 factors: 1, 3, 5, 15.",
    "8 has 4 factors: 1, 2, 4, 8.",
    null
   ],
   "explain": "Strategy: list factors. 25 has factors 1, 5, 25: exactly 3, so <b>25</b>. Numbers with exactly 3 factors are squares of primes (4, 9, 25, 49, ...).",
   "hint": "List all the factors of each choice."
  },
  {
   "id": "cp4-018",
   "skill": "COMP.4.NT",
   "standard": "COMP.4.NT.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Two whole numbers have a <b>product of 72</b> and a <b>sum of 18</b>. What is the larger number minus the smaller number? Enter your answer as a number.",
   "answer": "6",
   "explain": "Strategy: list factor pairs. 72 = 1 × 72, 2 × 36, 3 × 24, 4 × 18, 6 × 12, 8 × 9. Only 6 + 12 = 18. The difference is 12 − 6 = <b>6</b>.",
   "hint": "List pairs of numbers that multiply to 72 and check their sums."
  },
  {
   "id": "cp4-019",
   "skill": "COMP.4.NT",
   "standard": "COMP.4.NT.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "In this subtraction, each letter stands for a different digit, and no number starts with 0:<br><table class='data'><tr><td></td><td>A</td><td>B</td><td>C</td></tr><tr><td>−</td><td></td><td>C</td><td>B</td></tr><tr><td></td><td></td><td>A</td><td>C</td></tr></table>What is the 3-digit number <b>ABC</b>? Enter your answer as a number.",
   "answer": "109",
   "explain": "Strategy: start with the biggest place. A 3-digit number minus a 2-digit number gives a 2-digit number, so ABC is less than 100 + 99 = 199, which means A = 1. Rewrite as an addition: AC + CB = ABC, that is, 1C + CB = 1BC. Ones: C + B ends in C, so B = 0 (B can't be 10). Tens: 1 + C (plus no carry) = 10, so C = 9. Check: 109 − 90 = 19 ✓. So ABC = <b>109</b>.",
   "hint": "Turn it into an addition: AC + CB = ABC. What must A be?"
  },
  {
   "id": "cp4-020",
   "skill": "COMP.4.NT",
   "standard": "COMP.4.NT.4",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Find the smallest whole number greater than 10 that leaves a remainder of 2 when divided by 3, a remainder of 3 when divided by 4, and a remainder of 4 when divided by 5. Enter your answer as a number.",
   "answer": "59",
   "explain": "Strategy: add 1. Each remainder is 1 less than the divisor, so the number plus 1 is divisible by 3, 4 and 5, which means it is a multiple of 60. The smallest such number greater than 10 is 60 − 1 = <b>59</b>.",
   "hint": "Look at the remainders: 2, 3, 4. Each is one less than what? What happens if you add 1 to the number?"
  },
  {
   "id": "cp4-021",
   "skill": "COMP.4.WP",
   "standard": "COMP.4.WP.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Cheese costs $6 per pound. There are 16 ounces in a pound. How many dollars do <b>24 ounces</b> of cheese cost? Enter your answer as a number.",
   "answer": "9",
   "explain": "Strategy: convert units. 24 ounces = 16 ounces + 8 ounces = 1 pound and a half pound. Cost: $6 + $3 = <b>$9</b>.",
   "hint": "How many pounds is 24 ounces?"
  },
  {
   "id": "cp4-022",
   "skill": "COMP.4.WP",
   "standard": "COMP.4.WP.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "At a trading fair, 5 marbles can be traded for 2 shells, and 3 shells can be traded for 4 stickers. How many stickers can you get for <b>30 marbles</b>? Enter your answer as a number.",
   "answer": "16",
   "explain": "Strategy: trade step by step. 30 marbles is 6 groups of 5, worth 6 × 2 = 12 shells. 12 shells is 4 groups of 3, worth 4 × 4 = <b>16</b> stickers.",
   "hint": "First change marbles to shells, then shells to stickers."
  },
  {
   "id": "cp4-023",
   "skill": "COMP.4.WP",
   "standard": "COMP.4.WP.1",
   "difficulty": 1,
   "type": "mc",
   "stem": "A bike shop has bicycles (2 wheels) and tricycles (3 wheels). There are 12 bicycles and tricycles in all, with 29 wheels. How many <b>tricycles</b> are there?",
   "choices": [
    "5",
    "7",
    "6",
    "9"
   ],
   "answer": 0,
   "why": [
    null,
    "7 is the number of bicycles. The question asks for tricycles.",
    "6 bicycles and 6 tricycles would have 30 wheels, not 29.",
    "9 is about 29 ÷ 3, but some of the bikes have only 2 wheels."
   ],
   "explain": "Strategy: pretend and fix. If all 12 were bicycles: 24 wheels. We have 29, so 5 wheels are extra. Each tricycle adds 1 extra wheel, so there are <b>5</b> tricycles (and 7 bicycles: 14 + 15 = 29 ✓).",
   "hint": "Pretend all are bicycles. How many wheels are missing?"
  },
  {
   "id": "cp4-024",
   "skill": "COMP.4.WP",
   "standard": "COMP.4.WP.3",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A 12-ounce box of cereal costs $3.00. A 1½-pound bag of the same cereal costs $4.32. (1 pound = 16 ounces.) How many <b>cents per ounce</b> do you save by buying the bag? Enter your answer as a number.",
   "answer": "7",
   "explain": "Strategy: unit price. Box: 300 cents ÷ 12 ounces = 25 cents per ounce. Bag: 1½ pounds = 24 ounces, and 432 ÷ 24 = 18 cents per ounce. You save 25 − 18 = <b>7</b> cents per ounce.",
   "hint": "Change everything to ounces and cents, then find the price of 1 ounce of each."
  },
  {
   "id": "cp4-025",
   "skill": "COMP.4.WP",
   "standard": "COMP.4.WP.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Mia is 8 years old and her mom is 38. In how many years will her mom be exactly <b>3 times</b> as old as Mia? Enter your answer as a number.",
   "answer": "7",
   "explain": "Strategy: the age difference never changes. Mom is always 30 years older. When Mom is 3 times Mia's age, the difference is 2 times Mia's age, so Mia is 30 ÷ 2 = 15. That is 15 − 8 = <b>7</b> years from now (Mom 45 = 3 × 15 ✓).",
   "hint": "The difference in their ages is always 30. If Mom is 3 times as old, how many 'Mia ages' is the difference?"
  },
  {
   "id": "cp4-026",
   "skill": "COMP.4.WP",
   "standard": "COMP.4.WP.4",
   "difficulty": 2,
   "type": "numeric",
   "stem": "3 cats eat 3 cans of food in 3 days. At the same rate, how many cans do 6 cats eat in 9 days? Enter your answer as a number.",
   "answer": "18",
   "explain": "Strategy: find the rate for one. 3 cats eat 3 cans in 3 days, so 1 cat eats 1 can in 3 days. In 9 days, 1 cat eats 3 cans. 6 cats eat 6 × 3 = <b>18</b> cans.",
   "hint": "How much does one cat eat in 3 days?"
  },
  {
   "id": "cp4-027",
   "skill": "COMP.4.WP",
   "standard": "COMP.4.WP.3",
   "difficulty": 2,
   "type": "mc",
   "stem": "Pencils cost 25 cents each, or $1.20 for a pack of 6. What is the <b>least</b> it costs to buy exactly 20 pencils?",
   "choices": [
    "$4.10",
    "$4.00",
    "$4.80",
    "$5.00"
   ],
   "answer": 0,
   "why": [
    null,
    "$4.00 would be 20 × 20 cents, but you can only get the 20-cent price in packs of 6, and 20 isn't a multiple of 6.",
    "$4.80 buys 4 packs, which is 24 pencils, not exactly 20, and costs more.",
    "$5.00 is buying all 20 one at a time. Packs are cheaper."
   ],
   "explain": "Strategy: try the options. 3 packs = 18 pencils for $3.60, plus 2 single pencils for $0.50: $4.10. Fewer packs cost more (2 packs + 8 singles = $4.40). So the least is <b>$4.10</b>.",
   "hint": "Use as many packs as you can without going over 20, then buy the rest one at a time."
  },
  {
   "id": "cp4-028",
   "skill": "COMP.4.WP",
   "standard": "COMP.4.WP.4",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Nina spent half her money on a book. Then she spent $4 on lunch. Then she spent half of what was left on a game. She had $5 left. How many dollars did Nina have at the start? Enter your answer as a number.",
   "answer": "28",
   "explain": "Strategy: work backwards. She had $5 after spending half on the game, so before the game she had $10. Before lunch she had $10 + $4 = $14. That was half her money, so she started with <b>$28</b>. Check: 28 → 14 → 10 → 5 ✓.",
   "hint": "Start at $5 and undo each step in reverse."
  },
  {
   "id": "cp4-029",
   "skill": "COMP.4.WP",
   "standard": "COMP.4.WP.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Today Ben's grandpa is 7 times as old as Ben. In 5 years, Grandpa will be 5 times as old as Ben. How old is Ben now? Enter your answer as a number.",
   "answer": "10",
   "explain": "Strategy: make a table. Try Ben = 8: Grandpa 56; in 5 years 13 and 61 (61 ÷ 13 is not 5). Ben = 10: Grandpa 70; in 5 years 15 and 75, and 75 = 5 × 15 ✓. Ben is <b>10</b>. (Shortcut: the difference is 6 Bens now and 4 'future Bens' later, so 6 × Ben = 4 × (Ben + 5), giving Ben = 10.)",
   "hint": "Guess Ben's age, find Grandpa's age, then check both ages 5 years later."
  },
  {
   "id": "cp4-030",
   "skill": "COMP.4.WP",
   "standard": "COMP.4.WP.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A store sells small packs of 3 pens for $2 and big packs of 5 pens for $3. Lena bought exactly 31 pens and paid $19. How many <b>big packs</b> did she buy? Enter your answer as a number.",
   "answer": "5",
   "explain": "Strategy: list and check. The small packs must give the rest of the 31 pens in 3s. Big packs: 2 → 21 pens left = 7 small packs, cost 6 + 14 = $20 (no). Big packs: 5 → 6 pens left = 2 small packs, cost 15 + 4 = $19 ✓. Other numbers of big packs leave pens that can't be split into 3s. Answer: <b>5</b>.",
   "hint": "Try different numbers of big packs. Are the leftover pens a multiple of 3? Then check the cost."
  },
  {
   "id": "cp4-031",
   "skill": "COMP.4.LG",
   "standard": "COMP.4.LG.2",
   "difficulty": 1,
   "type": "mc",
   "stem": "Ola is taller than Pia. Raj is shorter than Pia. Sam is taller than Ola. Tom is shorter than Raj. Who is the <b>third</b> tallest?",
   "choices": [
    "Ola",
    "Raj",
    "Pia",
    "Sam"
   ],
   "answer": 2,
   "why": [
    "Ola is second tallest: only Sam is taller.",
    "Raj is fourth: Sam, Ola and Pia are all taller.",
    null,
    "Sam is the tallest of all."
   ],
   "explain": "Strategy: build a line from tallest to shortest. Sam > Ola > Pia > Raj > Tom. The third tallest is <b>Pia</b>.",
   "hint": "Write the names in a column, tallest at the top, and add each clue."
  },
  {
   "id": "cp4-032",
   "skill": "COMP.4.LG",
   "standard": "COMP.4.LG.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "A box has many socks in 4 colors: red, blue, green and yellow. Without looking, what is the smallest number of socks you must take to be <b>sure</b> to get two of the same color? Enter your answer as a number.",
   "answer": "5",
   "explain": "Strategy: worst case. You could be unlucky and get one of each color: 4 socks, no pair. The 5th sock must match one of them. The answer is <b>5</b>.",
   "hint": "How many socks could you take and still have no matching pair?"
  },
  {
   "id": "cp4-033",
   "skill": "COMP.4.LG",
   "standard": "COMP.4.LG.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Liam's birthday is on a day from 1 to 31. The day is a multiple of 4, and its digits add up to 6. On what day is Liam's birthday? Enter your answer as a number.",
   "answer": "24",
   "explain": "Strategy: list and cross out. Multiples of 4 up to 31: 4, 8, 12, 16, 20, 24, 28. Digit sums: 4, 8, 3, 7, 2, 6, 10. Only <b>24</b> has digit sum 6.",
   "hint": "List the multiples of 4 first."
  },
  {
   "id": "cp4-034",
   "skill": "COMP.4.LG",
   "standard": "COMP.4.LG.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "In a race with 25 runners (no ties), Zoe finished with twice as many runners ahead of her as behind her. In what place did Zoe finish? Enter your answer as a number.",
   "answer": "17",
   "explain": "Strategy: split the others. Besides Zoe, there are 24 runners. Split them so the 'ahead' group is twice the 'behind' group: 16 ahead and 8 behind. With 16 ahead, Zoe is in place <b>17</b>.",
   "hint": "Leave Zoe out. How can 24 runners be split into two groups, one twice the other?"
  },
  {
   "id": "cp4-035",
   "skill": "COMP.4.LG",
   "standard": "COMP.4.LG.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Kids stand equally spaced around a circle and are numbered 1, 2, 3, … in order. Kid number 6 is directly across from kid number 20. How many kids are in the circle? Enter your answer as a number.",
   "answer": "28",
   "explain": "Strategy: halfway around. Going from kid 6 to kid 20 is 14 steps, and that is half the circle. So the whole circle has 2 × 14 = <b>28</b> kids.",
   "hint": "Directly across means halfway around. How many steps from 6 to 20?"
  },
  {
   "id": "cp4-036",
   "skill": "COMP.4.LG",
   "standard": "COMP.4.LG.3",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Ava, Ben and Cal are 8, 9 and 10 years old, one age each. Ava is not 8. Ben is older than Ava. How old is Cal? Enter your answer as a number.",
   "answer": "8",
   "explain": "Strategy: try cases. Ava is 9 or 10. If Ava were 10, no one could be older, so Ben couldn't be older than Ava. So Ava is 9 and Ben is 10. Cal is <b>8</b>.",
   "hint": "Can Ava be 10 if Ben is older than her?"
  },
  {
   "id": "cp4-037",
   "skill": "COMP.4.LG",
   "standard": "COMP.4.LG.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "A treasure is in one of four chests.<br>Chest 1: “The treasure is in chest 2 or chest 3.”<br>Chest 2: “The treasure is not in chest 4.”<br>Chest 3: “The treasure is in chest 1.”<br>Chest 4: “The treasure is in this chest.”<br>Exactly <b>one</b> of these sentences is true. Which chest has the treasure? Enter the chest number. Enter your answer as a number.",
   "answer": "4",
   "explain": "Strategy: test every case. Chest 1: sentences 2 and 3 are true (2 true). Chest 2: sentences 1 and 2 are true. Chest 3: sentences 1 and 2 are true. Chest 4: only sentence 4 is true ✓. The treasure is in chest <b>4</b>.",
   "hint": "Pretend the treasure is in chest 1 and mark each sentence true or false. Repeat for each chest."
  },
  {
   "id": "cp4-038",
   "skill": "COMP.4.LG",
   "standard": "COMP.4.LG.1",
   "difficulty": 2,
   "type": "mc",
   "stem": "On an island, knights always tell the truth and knaves always lie. Ana says: “We are both knaves.” What are Ana and Bo?",
   "choices": [
    "Ana is a knave and Bo is a knight",
    "Both are knights",
    "Both are knaves",
    "Ana is a knight and Bo is a knave"
   ],
   "answer": 0,
   "why": [
    null,
    "A knight would never say “we are both knaves,” because that would be a lie.",
    "If both were knaves, Ana's sentence would be true, and a knave can't tell the truth.",
    "A knight can't say she is a knave."
   ],
   "explain": "Strategy: test Ana. If Ana were a knight, she'd be telling the truth that she is a knave, which is impossible. So Ana is a knave and her sentence is false: they are <b>not</b> both knaves. Since Ana is a knave, Bo must be a knight. Answer: <b>Ana is a knave and Bo is a knight</b>.",
   "hint": "Could a knight ever say “I am a knave”?"
  },
  {
   "id": "cp4-039",
   "skill": "COMP.4.LG",
   "standard": "COMP.4.LG.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Dina, Eli, Fay and Gus ran a race with no ties. Afterward they said:<br>Dina: “Eli won.”<br>Eli: “Fay finished ahead of me.”<br>Fay: “Eli finished third.”<br>Gus: “Dina finished ahead of Fay.”<br>Exactly <b>one</b> of them is wrong. In what place did Fay finish? Enter your answer as a number.",
   "answer": "2",
   "explain": "Strategy: find the conflict. Dina says Eli was 1st and Fay says Eli was 3rd. Both can't be right, so one of them is the wrong one, and Eli's and Gus's sentences are true. Eli is right: Fay is ahead of Eli, so Eli didn't win. That means Dina is the wrong one, and Fay is right: Eli was 3rd. Fay is ahead of Eli and Dina is ahead of Fay, so Dina is 1st, Fay is <b>2nd</b>, Eli 3rd and Gus 4th. Check: only Dina is wrong ✓.",
   "hint": "Look for two sentences that cannot both be true. Then the other two must be true."
  },
  {
   "id": "cp4-040",
   "skill": "COMP.4.LG",
   "standard": "COMP.4.LG.1",
   "difficulty": 3,
   "type": "mc",
   "stem": "On an island, knights always tell the truth and knaves always lie. Three islanders speak.<br>Pip: “Exactly one of us three is a knight.”<br>Quin: “Exactly two of us three are knights.”<br>Ros: “All three of us are knaves.”<br>Who is a knight?",
   "choices": [
    "Only Quin",
    "Only Pip",
    "Pip and Quin",
    "None of them"
   ],
   "answer": 1,
   "why": [
    "If Quin were a knight, there would be two knights, so Pip would also be a knight. But then Pip's sentence (exactly one) would be false.",
    null,
    "Pip and Quin say different numbers of knights, so they can't both be telling the truth.",
    "If all three were knaves, Ros would be telling the truth, which a knave can't do."
   ],
   "explain": "Strategy: start with the sentence that can't be true. Ros can't be a knight (a knight can't say he's a knave), so Ros is a knave and his sentence is false: at least one is a knight. Pip and Quin disagree, so at most one is a knight, which means there is exactly one knight. That makes Pip's sentence true, so <b>only Pip</b> is a knight. Quin's sentence is false ✓.",
   "hint": "Ros says he is a knave. Can Ros be a knight?"
  },
  {
   "id": "cp4-041",
   "skill": "COMP.4.CT",
   "standard": "COMP.4.CT.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "How many different ways can you arrange the four letters of the word <b>MATH</b> in a row? (MATH and HTAM both count.) Enter your answer as a number.",
   "answer": "24",
   "explain": "Strategy: multiply choices. 4 letters can go first, then 3 are left for second, 2 for third and 1 for last: 4 × 3 × 2 × 1 = <b>24</b>.",
   "hint": "How many choices for the first letter? Then the second?"
  },
  {
   "id": "cp4-042",
   "skill": "COMP.4.CT",
   "standard": "COMP.4.CT.2",
   "difficulty": 1,
   "type": "mc",
   "stem": "Eight teams are in a league. Every team plays every other team exactly once. How many games are played?",
   "choices": [
    "56",
    "64",
    "16",
    "28"
   ],
   "answer": 3,
   "why": [
    "56 = 8 × 7 counts every game twice, once for each team.",
    "64 = 8 × 8. A team can't play itself, and each game was counted twice.",
    "16 would be each team playing 2 games.",
    null
   ],
   "explain": "Strategy: handshake counting. Each team plays 7 others: 8 × 7 = 56, but each game has two teams so it was counted twice. 56 ÷ 2 = <b>28</b>.",
   "hint": "Count how many games each team plays, then think about double counting."
  },
  {
   "id": "cp4-043",
   "skill": "COMP.4.CT",
   "standard": "COMP.4.CT.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "How many digits are needed to write all the page numbers of a book from page 1 to page 60? Enter your answer as a number.",
   "answer": "111",
   "explain": "Strategy: group by number of digits. Pages 1–9: 9 digits. Pages 10–60: 51 pages × 2 digits = 102. Total: 9 + 102 = <b>111</b>.",
   "hint": "How many pages have 1 digit? How many have 2 digits?"
  },
  {
   "id": "cp4-044",
   "skill": "COMP.4.CT",
   "standard": "COMP.4.CT.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "How many 3-digit numbers have all digits <b>odd</b> and all digits <b>different</b>? Enter your answer as a number.",
   "answer": "60",
   "explain": "Strategy: multiply choices. There are 5 odd digits (1, 3, 5, 7, 9). Hundreds: 5 choices; tens: 4 left; ones: 3 left. 5 × 4 × 3 = <b>60</b>.",
   "hint": "How many odd digits are there? After using one, how many are left?"
  },
  {
   "id": "cp4-045",
   "skill": "COMP.4.CT",
   "standard": "COMP.4.CT.3",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Ravi numbered the pages of his comic book starting at page 1. He wrote <b>192</b> digits in all. How many pages does the book have? Enter your answer as a number.",
   "answer": "100",
   "explain": "Strategy: use up digits in groups. Pages 1–9 use 9 digits, and pages 10–99 use 90 × 2 = 180. That is 189 digits for 99 pages. The 3 remaining digits are one 3-digit page: page 100. The book has <b>100</b> pages.",
   "hint": "How many digits do pages 1 to 99 use?"
  },
  {
   "id": "cp4-046",
   "skill": "COMP.4.CT",
   "standard": "COMP.4.CT.4",
   "difficulty": 2,
   "type": "mc",
   "stem": "A 4×4×4 cube is painted on all six faces and then cut into 64 small cubes. How many small cubes have paint on <b>exactly two</b> faces?",
   "choices": [
    "12",
    "8",
    "24",
    "48"
   ],
   "answer": 2,
   "why": [
    "12 is the number of edges. Each edge has 2 small cubes with two painted faces, not 1.",
    "8 is the number of corner cubes, and those have 3 painted faces.",
    null,
    "48 counts all 4 cubes on every edge, but the 2 end cubes of each edge are corners with 3 painted faces."
   ],
   "explain": "Strategy: think about where two-face cubes live. They sit along the edges, but not at the corners. A cube has 12 edges, and each edge has 4 small cubes, minus the 2 corners = 2. So 12 × 2 = <b>24</b>.",
   "hint": "Two-face cubes are on the edges. How many are on one edge, not counting the corners?"
  },
  {
   "id": "cp4-047",
   "skill": "COMP.4.CT",
   "standard": "COMP.4.CT.4",
   "difficulty": 2,
   "type": "numeric",
   "stem": "How many triangles of any size are in this figure?<br><svg viewBox='0 0 160 120' width='200' xmlns='http://www.w3.org/2000/svg' stroke='black' stroke-width='2'><line x1='80' y1='10' x2='10' y2='110'/><line x1='80' y1='10' x2='55' y2='110'/><line x1='80' y1='10' x2='105' y2='110'/><line x1='80' y1='10' x2='150' y2='110'/><line x1='10' y1='110' x2='150' y2='110'/><line x1='45' y1='60' x2='115' y2='60'/></svg> Enter your answer as a number.",
   "answer": "12",
   "explain": "Strategy: organize by the base line. Every triangle has the top point as a corner and its bottom side on one of the two horizontal lines. On each horizontal line, pick 2 of the 4 slanted lines: that is 6 pairs (3 + 2 + 1). Two horizontal lines × 6 = <b>12</b> triangles.",
   "hint": "Every triangle uses the top point. Count the triangles that sit on the bottom line, then those on the middle line."
  },
  {
   "id": "cp4-048",
   "skill": "COMP.4.CT",
   "standard": "COMP.4.CT.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "At a party, every person shook hands once with every other person. There were 45 handshakes. How many people were at the party? Enter your answer as a number.",
   "answer": "10",
   "explain": "Strategy: build up the handshake numbers. 2 people: 1, 3: 3, 4: 6, 5: 10, 6: 15, 7: 21, 8: 28, 9: 36, 10: 45. So there were <b>10</b> people. (Check: 10 × 9 ÷ 2 = 45.)",
   "hint": "Each new person shakes hands with everyone already there. Keep a running total."
  },
  {
   "id": "cp4-049",
   "skill": "COMP.4.CT",
   "standard": "COMP.4.CT.3",
   "difficulty": 3,
   "type": "numeric",
   "stem": "How many times is the digit <b>1</b> written when you write all the whole numbers from 1 to 199? Enter your answer as a number.",
   "answer": "140",
   "explain": "Strategy: count by place. Ones place: in each group of ten (0–9, 10–19, ..., 190–199) there's one 1: 20 times. Tens place: 10–19 and 110–119: 20 times. Hundreds place: 100–199: 100 times. Total: 20 + 20 + 100 = <b>140</b>.",
   "hint": "Count the 1s in the ones place, the tens place and the hundreds place separately."
  },
  {
   "id": "cp4-050",
   "skill": "COMP.4.CT",
   "standard": "COMP.4.CT.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "How many different ways can you make <b>60 cents</b> using nickels (5¢), dimes (10¢) and quarters (25¢)? You don't have to use every kind of coin. Enter your answer as a number.",
   "answer": "13",
   "explain": "Strategy: organized list, biggest coin first. 0 quarters: 0 to 6 dimes, with nickels filling the rest: 7 ways. 1 quarter (35¢ left): 0 to 3 dimes: 4 ways. 2 quarters (10¢ left): 0 or 1 dime: 2 ways. Total: 7 + 4 + 2 = <b>13</b>.",
   "hint": "Start by deciding how many quarters. Then how many dimes can fit?"
  },
  {
   "id": "cp4-051",
   "skill": "COMP.4.GE",
   "standard": "COMP.4.GE.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "A rectangle has an area of 48 square cm. One side is 6 cm long. What is its perimeter, in cm? Enter your answer as a number.",
   "answer": "28",
   "explain": "Strategy: find the missing side. 48 ÷ 6 = 8 cm. Perimeter = 6 + 8 + 6 + 8 = <b>28</b> cm.",
   "hint": "Area = length × width. What times 6 is 48?"
  },
  {
   "id": "cp4-052",
   "skill": "COMP.4.GE",
   "standard": "COMP.4.GE.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Segment AB is 20 cm long. M is the midpoint of AB, and N is the midpoint of AM. How long is NB, in cm? Enter your answer as a number.",
   "answer": "15",
   "explain": "Strategy: draw and label. AM = MB = 10 cm. N cuts AM in half, so NM = 5 cm. NB = NM + MB = 5 + 10 = <b>15</b> cm.",
   "hint": "Draw the segment and mark M first, then N."
  },
  {
   "id": "cp4-053",
   "skill": "COMP.4.GE",
   "standard": "COMP.4.GE.3",
   "difficulty": 1,
   "type": "mc",
   "stem": "How many edges does a cube have?",
   "choices": [
    "12",
    "6",
    "8",
    "24"
   ],
   "answer": 0,
   "why": [
    null,
    "6 is the number of faces.",
    "8 is the number of corners (vertices).",
    "24 counts each edge twice, once for each face it touches."
   ],
   "explain": "Strategy: count in groups. A cube has 4 edges around the top, 4 around the bottom and 4 going up the sides: 4 + 4 + 4 = <b>12</b>.",
   "hint": "Count the edges on the top square, the bottom square, and the ones connecting them."
  },
  {
   "id": "cp4-054",
   "skill": "COMP.4.GE",
   "standard": "COMP.4.GE.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "All the corners of this shape are right angles. What is its perimeter, in cm?<br><svg viewBox='0 0 130 110' width='180' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif' font-size='10' text-anchor='middle'><polygon points='10,95 110,95 110,45 70,45 70,15 10,15' fill='none' stroke='black' stroke-width='2'/><text x='60' y='107'>10 cm</text><text x='3' y='58' transform='rotate(-90 3 58)'>8 cm</text><text x='90' y='40'>4 cm</text><text x='121' y='73'>5 cm</text></svg> Enter your answer as a number.",
   "answer": "36",
   "explain": "Strategy: slide the sides. Push the two short top sides up and to the right and they line up with the edges of a 10 cm by 8 cm rectangle. So the perimeter is the same as that rectangle: 10 + 8 + 10 + 8 = <b>36</b> cm. (Or add all six sides: 10 + 5 + 4 + 3 + 6 + 8 = 36.)",
   "hint": "Find the two missing side lengths first, or imagine pushing the notch out to make a rectangle."
  },
  {
   "id": "cp4-055",
   "skill": "COMP.4.GE",
   "standard": "COMP.4.GE.3",
   "difficulty": 2,
   "type": "mc",
   "stem": "What is the smaller angle between the hour hand and the minute hand of a clock at exactly <b>4:00</b>?",
   "choices": [
    "90°",
    "120°",
    "150°",
    "40°"
   ],
   "answer": 1,
   "why": [
    "90° is the angle at 3:00. At 4:00 the hour hand is one more number past 3.",
    null,
    "150° is the angle at 5:00.",
    "You may have used 10° for each number. Each number on a clock is 30° apart."
   ],
   "explain": "Strategy: degrees per number. A full turn is 360° and there are 12 numbers, so each step is 360 ÷ 12 = 30°. At 4:00 the hands point at 12 and 4, which is 4 steps: 4 × 30 = <b>120°</b>.",
   "hint": "How many degrees apart are two neighboring numbers on a clock?"
  },
  {
   "id": "cp4-056",
   "skill": "COMP.4.GE",
   "standard": "COMP.4.GE.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "A square has a perimeter of 36 cm. A rectangle has the same area as the square, and one side of the rectangle is 3 cm. What is the perimeter of the rectangle, in cm? Enter your answer as a number.",
   "answer": "60",
   "explain": "Strategy: area first. The square's side is 36 ÷ 4 = 9 cm, so its area is 81 square cm. The rectangle is 3 cm by 81 ÷ 3 = 27 cm. Its perimeter is 3 + 27 + 3 + 27 = <b>60</b> cm.",
   "hint": "Find the square's area, then the rectangle's missing side."
  },
  {
   "id": "cp4-057",
   "skill": "COMP.4.GE",
   "standard": "COMP.4.GE.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Points A, B, C and D are on a line in that order. B is the midpoint of AC, and C is the midpoint of BD. If AD = 24 cm, how long is AC, in cm? Enter your answer as a number.",
   "answer": "16",
   "explain": "Strategy: equal pieces. B is the midpoint of AC, so AB = BC. C is the midpoint of BD, so BC = CD. All three pieces are equal: 24 ÷ 3 = 8 cm each. AC = 8 + 8 = <b>16</b> cm.",
   "hint": "What do the two midpoint facts tell you about AB, BC and CD?"
  },
  {
   "id": "cp4-058",
   "skill": "COMP.4.GE",
   "standard": "COMP.4.GE.3",
   "difficulty": 2,
   "type": "mc",
   "stem": "This net is folded into a cube. Which face ends up <b>opposite</b> face C?<br><svg viewBox='0 0 100 130' width='110' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif' font-size='14' text-anchor='middle'><rect x='35' y='5' width='30' height='30' fill='white' stroke='black' stroke-width='2'/><text x='50' y='25'>A</text><rect x='5' y='35' width='30' height='30' fill='white' stroke='black' stroke-width='2'/><text x='20' y='55'>B</text><rect x='35' y='35' width='30' height='30' fill='white' stroke='black' stroke-width='2'/><text x='50' y='55'>C</text><rect x='65' y='35' width='30' height='30' fill='white' stroke='black' stroke-width='2'/><text x='80' y='55'>D</text><rect x='35' y='65' width='30' height='30' fill='white' stroke='black' stroke-width='2'/><text x='50' y='85'>E</text><rect x='35' y='95' width='30' height='30' fill='white' stroke='black' stroke-width='2'/><text x='50' y='115'>F</text></svg>",
   "choices": [
    "B",
    "D",
    "E",
    "F"
   ],
   "answer": 3,
   "why": [
    "B shares an edge with C in the net, so they are next to each other on the cube.",
    "D shares an edge with C, so they are neighbors on the cube.",
    "E is right below C in the net, so they share an edge on the cube.",
    null
   ],
   "explain": "Strategy: skip one. In a straight strip of squares, faces that are one square apart become opposite. The column A, C, E, F is a strip: C and F have E between them, so C is opposite <b>F</b>. (Also A is opposite E, and B is opposite D.)",
   "hint": "Faces that touch C in the net can't be opposite C. Which face is left?"
  },
  {
   "id": "cp4-059",
   "skill": "COMP.4.GE",
   "standard": "COMP.4.GE.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Points A, B, C and D are on a line in that order. AD = 30 cm and BC = 6 cm. M is the midpoint of AB and N is the midpoint of CD. How long is MN, in cm? Enter your answer as a number.",
   "answer": "18",
   "explain": "Strategy: add up halves. AB + CD = 30 − 6 = 24. MN is half of AB, plus BC, plus half of CD: (AB + CD) ÷ 2 + 6 = 12 + 6 = <b>18</b> cm. (Surprise: you don't need to know AB and CD separately!)",
   "hint": "MN is made of half of AB, all of BC, and half of CD."
  },
  {
   "id": "cp4-060",
   "skill": "COMP.4.GE",
   "standard": "COMP.4.GE.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A rectangle is cut into four smaller rectangles by one straight line across and one straight line down. The numbers show the areas (in square cm) of three of the small rectangles. What is the area of the fourth (marked ?)<br><svg viewBox='0 0 130 100' width='180' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif' font-size='14' text-anchor='middle'><rect x='5' y='5' width='120' height='90' fill='none' stroke='black' stroke-width='2'/><line x1='50' y1='5' x2='50' y2='95' stroke='black' stroke-width='2'/><line x1='5' y1='40' x2='125' y2='40' stroke='black' stroke-width='2'/><text x='27' y='27'>12</text><text x='87' y='27'>18</text><text x='27' y='72'>?</text><text x='87' y='72'>30</text></svg> (The picture is not drawn to scale.) Enter your answer as a number.",
   "answer": "20",
   "explain": "Strategy: compare neighbors. The top two rectangles have the same height, so their areas compare like their widths: 18 is 1½ times 12, so the right part is 1½ times as wide as the left. The bottom two also share a height, so the bottom-right is 1½ times the bottom-left: 30 ÷ 1½ = <b>20</b>. (Or: 12 × 30 = 18 × ?, so ? = 360 ÷ 18 = 20.)",
   "hint": "Rectangles in the same row have the same height. How do their areas compare?"
  },
  {
   "id": "cp4-061",
   "skill": "COMP.4.PA",
   "standard": "COMP.4.PA.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "What is the 20th number in this list? <b>5, 9, 13, 17, …</b> Enter your answer as a number.",
   "answer": "81",
   "explain": "Strategy: count jumps. The list goes up by 4 each time. From the 1st to the 20th number there are 19 jumps: 5 + 19 × 4 = 5 + 76 = <b>81</b>.",
   "hint": "How many jumps of 4 are there from the 1st number to the 20th?"
  },
  {
   "id": "cp4-062",
   "skill": "COMP.4.PA",
   "standard": "COMP.4.PA.1",
   "difficulty": 1,
   "type": "mc",
   "stem": "A month has 30 days. It has five Saturdays and five Sundays. What day of the week is the <b>20th</b> of that month?",
   "choices": [
    "Friday",
    "Thursday",
    "Wednesday",
    "Saturday"
   ],
   "answer": 1,
   "why": [
    "You may have counted 20 days after the 1st instead of 19. The 20th is 19 days after the 1st.",
    null,
    "Check the 1st again: only the 1st and 2nd of a 30-day month happen 5 times.",
    "The 15th is a Saturday, and the 20th is 5 days later."
   ],
   "explain": "Strategy: find the extra days. 30 days is 4 weeks plus 2 days. Only the weekdays of the 1st and 2nd happen 5 times, so the 1st is Saturday and the 2nd is Sunday. Saturdays are the 1st, 8th, 15th, 22nd, 29th. The 20th is 5 days after the 15th: <b>Thursday</b>.",
   "hint": "30 days is 4 full weeks plus 2 extra days. Which days of the week happen 5 times?"
  },
  {
   "id": "cp4-063",
   "skill": "COMP.4.PA",
   "standard": "COMP.4.PA.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Dots are arranged in triangles: 1 dot, 3 dots, 6 dots, 10 dots, … Each new triangle adds one more row. How many dots are in the <b>8th</b> triangle? Enter your answer as a number.",
   "answer": "36",
   "explain": "Strategy: add the rows. The 8th triangle has rows of 1, 2, 3, …, 8 dots: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 = <b>36</b>.",
   "hint": "The 4th triangle is 1 + 2 + 3 + 4 = 10. What is the 8th?"
  },
  {
   "id": "cp4-064",
   "skill": "COMP.4.PA",
   "standard": "COMP.4.PA.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "This list repeats: <b>1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, …</b> What is the 50th number? Enter your answer as a number.",
   "answer": "2",
   "explain": "Strategy: find the repeating block. The block is 1, 2, 3, 4, 3, 2 (6 numbers). 50 = 8 × 6 + 2, so after 8 blocks we need the 2nd number of the block: <b>2</b>.",
   "hint": "How long is the part that repeats?"
  },
  {
   "id": "cp4-065",
   "skill": "COMP.4.PA",
   "standard": "COMP.4.PA.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "How many numbers are in this list? <b>7, 11, 15, 19, …, 95, 99</b> Enter your answer as a number.",
   "answer": "24",
   "explain": "Strategy: count jumps. From 7 to 99 is 92, and 92 ÷ 4 = 23 jumps. 23 jumps connect 24 numbers, so there are <b>24</b>.",
   "hint": "Count the jumps of 4 from 7 to 99. Then remember: the number of numbers is one more than the number of jumps."
  },
  {
   "id": "cp4-066",
   "skill": "COMP.4.PA",
   "standard": "COMP.4.PA.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "A bead pattern repeats: red, blue, blue, green, green, green, red, blue, blue, … How many <b>green</b> beads are in the first 100 beads? Enter your answer as a number.",
   "answer": "49",
   "explain": "Strategy: full blocks plus leftovers. Each block has 6 beads with 3 green. 100 = 16 × 6 + 4, so 16 blocks give 48 green. The 4 leftover beads are red, blue, blue, green: 1 more. Total: <b>49</b>.",
   "hint": "How many full blocks of 6 fit in 100? Then check the leftover beads one by one."
  },
  {
   "id": "cp4-067",
   "skill": "COMP.4.PA",
   "standard": "COMP.4.PA.3",
   "difficulty": 2,
   "type": "mc",
   "stem": "What number comes next? <b>2, 6, 12, 20, 30, …</b>",
   "choices": [
    "40",
    "36",
    "42",
    "44"
   ],
   "answer": 2,
   "why": [
    "40 adds 10 again. The jumps are growing: 4, 6, 8, 10, so the next jump is 12.",
    "36 adds only 6. The jumps grow by 2 each time.",
    null,
    "44 adds 14, but the next jump is 12."
   ],
   "explain": "Strategy: look at the jumps. 2 → 6 → 12 → 20 → 30 goes up by 4, 6, 8, 10. The next jump is 12: 30 + 12 = <b>42</b>. (Also, the numbers are 1×2, 2×3, 3×4, 4×5, 5×6, so next is 6×7 = 42.)",
   "hint": "Write the differences between neighbors."
  },
  {
   "id": "cp4-068",
   "skill": "COMP.4.PA",
   "standard": "COMP.4.PA.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "In a list, each number (after the first two) is the sum of the two numbers before it. The 3rd number is 7 and the 5th number is 18. What is the <b>1st</b> number? Enter your answer as a number.",
   "answer": "3",
   "explain": "Strategy: work backwards. The 5th = 3rd + 4th, so the 4th = 18 − 7 = 11. The 4th = 2nd + 3rd, so the 2nd = 11 − 7 = 4. The 3rd = 1st + 2nd, so the 1st = 7 − 4 = <b>3</b>. The list is 3, 4, 7, 11, 18 ✓.",
   "hint": "Find the 4th number first, using the 3rd and 5th."
  },
  {
   "id": "cp4-069",
   "skill": "COMP.4.PA",
   "standard": "COMP.4.PA.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Two rows of symbols repeat forever:<br>Top row: A B C D E A B C D E A …<br>Bottom row: 1 2 3 1 2 3 1 2 3 1 2 …<br>In the first 100 columns, how many times is an <b>A</b> directly above a <b>1</b>? Enter your answer as a number.",
   "answer": "7",
   "explain": "Strategy: find when both cycles restart together. A is in columns 1, 6, 11, 16, … (every 5). 1 is in columns 1, 4, 7, 10, 13, 16, … (every 3). They match every 15 columns: 1, 16, 31, 46, 61, 76, 91. That is <b>7</b> times (106 is too far).",
   "hint": "List the columns with A and the columns with 1. How often do they line up?"
  },
  {
   "id": "cp4-070",
   "skill": "COMP.4.PA",
   "standard": "COMP.4.PA.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Write the counting numbers one after another: <b>12345678910111213…</b> What is the 100th digit? Enter your answer as a number.",
   "answer": "5",
   "explain": "Strategy: count digits in groups. 1–9 use 9 digits. That leaves 100 − 9 = 91 digits from 2-digit numbers. 91 = 45 × 2 + 1, so 45 full numbers (10 to 54) use 90 digits and the 100th digit is the first digit of the next number, 55. The answer is <b>5</b>.",
   "hint": "Subtract the 9 one-digit numbers. Then each 2-digit number uses 2 digits."
  }
 ]
});
