KIDS_BANK.register({
 "subject": "comp",
 "grade": 3,
 "benchmarks": {
  "COMP.3.AR.1": "Mental math shortcuts: making tens, pairing and compensation",
  "COMP.3.AR.2": "Order of operations",
  "COMP.3.AR.3": "Missing numbers, number diagrams and made-up operations",
  "COMP.3.NT.1": "Digits and place value",
  "COMP.3.NT.2": "Missing digits and letter puzzles (cryptarithms)",
  "COMP.3.NT.3": "Odd, even, multiples and leftovers",
  "COMP.3.WP.1": "Heads and legs (two or three kinds)",
  "COMP.3.WP.2": "Age problems",
  "COMP.3.WP.3": "Money, deals and trades",
  "COMP.3.WP.4": "Working backwards, sum and difference",
  "COMP.3.LG.1": "True and false statements, truth-tellers and liars",
  "COMP.3.LG.2": "Ordering and positions in a line",
  "COMP.3.LG.3": "Clues, matching and being sure",
  "COMP.3.CT.1": "Organized lists and arrangements",
  "COMP.3.CT.2": "Handshakes and games",
  "COMP.3.CT.3": "Counting digits",
  "COMP.3.CT.4": "Counting shapes in figures",
  "COMP.3.GE.1": "Perimeter and area of squares and rectangles",
  "COMP.3.GE.2": "Segments on a line",
  "COMP.3.GE.3": "Symmetry, dice and visual puzzles",
  "COMP.3.PA.1": "Repeating patterns and calendars",
  "COMP.3.PA.2": "Number sequences",
  "COMP.3.PA.3": "Growing patterns"
 },
 "skills": [
  {
   "id": "COMP.3.AR",
   "strand": "Clever arithmetic",
   "name": "Clever arithmetic",
   "desc": "Use shortcuts like making tens and pairing, follow the order of operations, and work with missing numbers and made-up operations."
  },
  {
   "id": "COMP.3.NT",
   "strand": "Number puzzles",
   "name": "Number puzzles",
   "desc": "Solve puzzles about digits and place value, missing digits and letter sums, and odd, even and multiples."
  },
  {
   "id": "COMP.3.WP",
   "strand": "Word problems",
   "name": "Word problems",
   "desc": "Solve contest word problems: heads and legs, ages, money deals and trades, and working backwards."
  },
  {
   "id": "COMP.3.LG",
   "strand": "Logic",
   "name": "Logic",
   "desc": "Use clues to find who is telling the truth, put things in order, and match people to things."
  },
  {
   "id": "COMP.3.CT",
   "strand": "Counting",
   "name": "Counting",
   "desc": "Count carefully with lists, handshakes, digits and shapes hidden in figures."
  },
  {
   "id": "COMP.3.GE",
   "strand": "Geometry & spatial",
   "name": "Geometry & spatial",
   "desc": "Find perimeters and areas of shapes made of squares and rectangles, segment lengths on a line, and solve symmetry and dice puzzles."
  },
  {
   "id": "COMP.3.PA",
   "strand": "Patterns & sequences",
   "name": "Patterns & sequences",
   "desc": "Continue repeating patterns and calendars, find terms of number sequences, and grow picture patterns."
  }
 ],
 "lessons": [
  {
   "skill": "COMP.3.AR",
   "title": "Be a Clever Calculator",
   "bigIdea": "Before you calculate, look for a shortcut: friendly pairs, rounding to a nice number, or a rule you can follow step by step.",
   "html": "<p>Contest problems often look long and scary, but they are built to have a <b>shortcut</b>. Your first job is to <i>look</i> before you calculate.</p><div class='callout'>Look for pairs that make 10, 100 or 1000. Look for numbers close to a round number. Look for plus-and-minus pairs that cancel.</div><p><b>Making friendly pairs.</b> In 37 + 85 + 63 + 15, notice 37 + 63 = 100 and 85 + 15 = 100. You can add in any order, so the answer is 200.</p><p><b>Compensation.</b> 99 is 100 − 1. So 4 × 99 is 4 × 100 minus 4, which is 396.</p><p><b>Order of operations.</b> Do × and ÷ before + and −, unless there are parentheses. Work inside parentheses first.</p><p><b>Made-up operations.</b> If a problem invents a symbol like ♦, it always tells you the rule. Copy the rule, replace the letters with the numbers, and work slowly.</p><p><b>Number diagrams.</b> When every circle is used twice, add all the boxes and split the total in half.</p><p>Common mistakes: working left to right when a × is waiting, and forgetting to finish the second step of a made-up operation.</p>",
   "example": {
    "problem": "Find 48 + 26 + 52 + 74 + 100.",
    "steps": [
     "Look for pairs that make 100: 48 + 52 = 100.",
     "26 + 74 = 100.",
     "Now add: 100 + 100 + 100 = 300."
    ],
    "answer": "300"
   },
   "tips": [
    "Scan the whole problem before you start.",
    "Rounding then fixing is often faster than adding digit by digit.",
    "Check made-up operations by doing the example in the problem first."
   ]
  },
  {
   "skill": "COMP.3.NT",
   "title": "Digit Detective",
   "bigIdea": "Treat digits like clues: work one place at a time, starting where you know the most.",
   "html": "<p>Number puzzles are mysteries. Each digit is a suspect, and the clues tell you which digit it can be.</p><div class='callout'>In addition puzzles, start in the <b>ones column</b> and remember to carry. In 'biggest number' puzzles, start on the <b>left</b>.</div><p><b>Missing digits.</b> In 3□8 + 4△ = 4○5, look at the ones first: 8 + something ends in 5, so it is 7 and you carry 1.</p><p><b>Letter puzzles.</b> Each letter is a different digit. A great first clue: the sum of two 2-digit numbers is less than 200, so if the answer has three digits, it starts with 1.</p><p><b>Biggest and smallest.</b> To make a number big, put big digits on the left. To make it small, put small digits on the left, but a number can't start with 0.</p><p><b>Leftovers.</b> If something always has 1 left over in groups of 2, 3 and 4, take that 1 away. What is left is a multiple of 12.</p><p>Common mistakes: forgetting to carry, starting a number with 0, and stopping after one answer without checking it works.</p>",
   "example": {
    "problem": "Find the two missing digits: 4□ + △6 = 83. What is □ + △?",
    "steps": [
     "Ones column: □ + 6 ends in 3, so □ = 7 (7 + 6 = 13). Write 3, carry 1.",
     "Tens column: 4 + △ + 1 = 8, so △ = 3.",
     "Check: 47 + 36 = 83 ✓.",
     "□ + △ = 7 + 3 = 10."
    ],
    "answer": "10"
   },
   "tips": [
    "Always check your answer by putting the digits back in.",
    "List possibilities in order so you don't skip any.",
    "Use the biggest-possible-sum trick to find the first digit."
   ]
  },
  {
   "skill": "COMP.3.WP",
   "title": "Word Problem Toolbox",
   "bigIdea": "Pick a strategy first: pretend-and-fix, make a table, or work backwards. Then check your answer in the story.",
   "html": "<p>Contest word problems are puzzles in disguise. Good problem solvers carry a <b>toolbox</b> of strategies.</p><p><b>Pretend and fix (heads and legs).</b> Pretend every animal is the kind with fewer legs. Count the missing legs. Each animal of the other kind adds the same number of extra legs.</p><p><b>Make a table (ages).</b> Write both ages now, then in 1 year, 2 years, and so on. Remember: everyone gets older by the same amount!</p><p><b>Work backwards.</b> If you know the end, undo each step in reverse order: undo + with −, undo doubling with halving.</p><p><b>Sum and difference.</b> If two numbers add to 20 and one is 6 more, take away the 6, split the rest in half, then add the 6 back to the bigger one.</p><div class='callout'>Always put your answer back into the story to check it.</div><p>Common mistakes: answering a different question than the one asked (pigs, not chickens!), and forgetting that free items in a deal are extra.</p>",
   "example": {
    "problem": "Ducks and goats have 9 heads and 26 legs. How many goats?",
    "steps": [
     "Pretend all 9 are ducks: 9 × 2 = 18 legs.",
     "We need 26, so 26 − 18 = 8 legs are missing.",
     "Each goat adds 2 more legs than a duck: 8 ÷ 2 = 4 goats.",
     "Check: 4 goats (16 legs) + 5 ducks (10 legs) = 26 ✓."
    ],
    "answer": "4 goats"
   },
   "tips": [
    "Underline what the question asks for.",
    "Tables keep your guesses organized.",
    "Check with the story, not just the math."
   ]
  },
  {
   "skill": "COMP.3.LG",
   "title": "Think Like a Detective",
   "bigIdea": "Try each possibility and test it against every clue. If a case breaks a clue, cross it out.",
   "html": "<p>Logic puzzles don't need hard arithmetic. They need careful thinking, one clue at a time.</p><div class='callout'>The detective's rule: <b>try a case, test every clue</b>. If a clue breaks, that case is impossible.</div><p><b>Ordering puzzles.</b> Draw a line or row of spots. Place the people you are sure about first, then fill in the rest.</p><p><b>Matching puzzles.</b> Make a grid with names on one side and things on the other. Put an X where a clue says no. When a row has only one empty box, that's the match.</p><p><b>“Only one is true.”</b> Test each suspect: if this one did it, which sentences are true? Count them. Keep the case where the count matches.</p><p><b>Knights and knaves.</b> Suppose someone is a knight and follow the chain. If you reach a contradiction, they must be a knave.</p><p><b>Being sure.</b> Imagine the unluckiest picks possible. One more pick guarantees what you want.</p><p>Common mistake: stopping after finding one case that works without checking that it fits <i>all</i> the clues.</p>",
   "example": {
    "problem": "A ball is under cup 1, 2 or 3. Cup 1 says “The ball is here.” Cup 2 says “The ball is not here.” Cup 3 says “The ball is not under cup 1.” Exactly one sentence is true. Where is the ball?",
    "steps": [
     "Try cup 1: sentences 1 and 2 are true. That is 2 true, so no.",
     "Try cup 2: only sentence 3 is true. That is exactly 1 ✓.",
     "Try cup 3: sentences 2 and 3 are true. That is 2, so no.",
     "Only cup 2 works."
    ],
    "answer": "Cup 2"
   },
   "tips": [
    "Write each case as a row and mark T or F for each sentence.",
    "Look for two people who always say the same thing (or opposite things).",
    "Check your final answer against every clue."
   ]
  },
  {
   "skill": "COMP.3.CT",
   "title": "Count Without Missing Any",
   "bigIdea": "Counting is about being organized: make a list in order, sort by size, or multiply choices.",
   "html": "<p>The hardest part of counting is not missing anything and not counting anything twice. The secret is to be <b>organized</b>.</p><div class='callout'>Choose an order and stick to it: smallest to largest, first digit 1, then 2, then 3...</div><p><b>Organized lists.</b> To list numbers made from 1, 2, 3, write all that start with 1, then all that start with 2, and so on.</p><p><b>Multiply choices.</b> If you choose a shirt (3 ways) and then pants (2 ways), there are 3 × 2 = 6 outfits.</p><p><b>Handshakes and games.</b> With 6 people, the first shakes 5 hands, the next 4 new ones, then 3, 2, 1. Total 15.</p><p><b>Counting digits.</b> Split numbers by how many digits they have: 1–9 use 1 digit each, 10–99 use 2 each.</p><p><b>Shapes in figures.</b> Sort by size: count the small ones, then shapes made of 2 pieces, then 3, and so on.</p><p>Common mistakes: counting a handshake from both sides, and forgetting the big shape that is the whole figure.</p>",
   "example": {
    "problem": "How many 2-digit numbers can you make from 4, 5, 6 if digits may repeat?",
    "steps": [
     "Start with 4: 44, 45, 46.",
     "Start with 5: 54, 55, 56.",
     "Start with 6: 64, 65, 66.",
     "3 groups of 3 = 9."
    ],
    "answer": "9"
   },
   "tips": [
    "Write lists in a pattern so a missing one stands out.",
    "Check a list by multiplying the choices.",
    "In figures, label points so you can name each shape."
   ]
  },
  {
   "skill": "COMP.3.GE",
   "title": "Shape Sense",
   "bigIdea": "Draw a picture, label every length you know, and look for what stays the same or overlaps.",
   "html": "<p>Geometry puzzles become much easier when you <b>draw and label</b>. Even a rough sketch helps.</p><div class='callout'>Perimeter is the distance <b>around</b>. Area is the number of unit squares <b>inside</b>.</div><p><b>Squares and rectangles.</b> A square's 4 sides are equal, so side = perimeter ÷ 4. For a row of squares, count how many square sides go around the outside.</p><p><b>Big minus pieces.</b> To find the area of a hole or a missing part, find the area of the whole thing and subtract the pieces.</p><p><b>Segments on a line.</b> Draw the points in order. If two segments overlap, the overlap gets counted twice when you add them.</p><p><b>Symmetry and dice.</b> A line of symmetry is a fold where both halves match. On a die, opposite faces add to 7.</p><p>Common mistakes: mixing up perimeter and area, and thinking that cutting a corner out of a shape always makes its perimeter smaller. Sometimes it stays the same!</p>",
   "example": {
    "problem": "A rectangle is made of 2 equal squares side by side. Its perimeter is 24 cm. What is the area of one square?",
    "steps": [
     "Going around, you pass 6 square sides.",
     "6 sides = 24 cm, so 1 side = 4 cm.",
     "One square's area is 4 × 4 = 16."
    ],
    "answer": "16 square cm"
   },
   "tips": [
    "Write every length on your drawing.",
    "Units squared for area, plain units for perimeter.",
    "Check symmetry by imagining a fold."
   ]
  },
  {
   "skill": "COMP.3.PA",
   "title": "Pattern Power",
   "bigIdea": "Find the rule or the repeating block. Then use division or jumps to reach far-away terms without writing them all.",
   "html": "<p>Patterns are everywhere: beads, calendars, number lists and growing pictures. Once you find the <b>rule</b>, you can predict far ahead.</p><div class='callout'>For a repeating block of length 4, the 30th item is found by 30 ÷ 4 = 7 remainder 2: the 2nd item of the block.</div><p><b>Repeating patterns.</b> Find the block that repeats and how long it is. Divide to see how many full blocks fit, then look at the leftover.</p><p><b>Calendars.</b> Days of the week repeat every 7 days. Jump by 7s, or divide by 7 and use the remainder.</p><p><b>Number sequences.</b> Check the jumps between numbers. Same jump each time? Then the 10th number is the first plus 9 jumps. Jumps growing? Look for squares or sums.</p><p><b>Growing pictures.</b> Ask what each new step adds. A row of toothpick squares adds 3 toothpicks each time.</p><p>Common mistakes: using the remainder 0 wrong (remainder 0 means the <i>last</i> item of the block) and counting 10 jumps when you need 9.</p>",
   "example": {
    "problem": "A pattern repeats red, yellow, green. What color is the 20th light?",
    "steps": [
     "The block is 3 colors long.",
     "20 ÷ 3 = 6 remainder 2.",
     "After 6 full blocks, the 2nd color in the block comes next: yellow."
    ],
    "answer": "yellow"
   },
   "tips": [
    "Write the first block with position numbers 1, 2, 3 under it.",
    "From the 1st to the nth term there are n − 1 jumps.",
    "Check with a small case you can count by hand."
   ]
  }
 ],
 "passages": [],
 "items": [
  {
   "id": "cp3-001",
   "skill": "COMP.3.AR",
   "standard": "COMP.3.AR.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Find the sum the quick way: <b>98 + 47 + 2 + 53</b>. Enter your answer as a number.",
   "answer": "200",
   "explain": "Strategy: make friendly numbers. Pair numbers that make hundreds: 98 + 2 = 100 and 47 + 53 = 100. So the sum is 100 + 100 = <b>200</b>.",
   "hint": "Look for two numbers that add up to exactly 100."
  },
  {
   "id": "cp3-002",
   "skill": "COMP.3.AR",
   "standard": "COMP.3.AR.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Compute: <b>10 + 20 + 30 + 40 + 50 − 5 − 15 − 25 − 35 − 45</b>. Enter your answer as a number.",
   "answer": "25",
   "explain": "Strategy: pair each plus with a minus. (10 − 5) + (20 − 15) + (30 − 25) + (40 − 35) + (50 − 45) = 5 + 5 + 5 + 5 + 5 = <b>25</b>.",
   "hint": "Match 10 with 5, 20 with 15, and so on. What does each pair give?"
  },
  {
   "id": "cp3-003",
   "skill": "COMP.3.AR",
   "standard": "COMP.3.AR.2",
   "difficulty": 1,
   "type": "mc",
   "stem": "What is <b>20 − 3 × 4</b>?",
   "choices": [
    "68",
    "32",
    "8",
    "12"
   ],
   "answer": 2,
   "why": [
    "You subtracted first (20 − 3 = 17) and then multiplied. Multiplication comes before subtraction.",
    "You added 12 to 20 instead of subtracting it.",
    null,
    "12 is only 3 × 4. You still have to subtract it from 20."
   ],
   "explain": "Strategy: order of operations. Multiply before you add or subtract: 3 × 4 = 12. Then 20 − 12 = <b>8</b>.",
   "hint": "Which do you do first, the × or the −?"
  },
  {
   "id": "cp3-004",
   "skill": "COMP.3.AR",
   "standard": "COMP.3.AR.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Compute: <b>99 + 99 + 99 + 99 + 99</b>. Enter your answer as a number.",
   "answer": "495",
   "explain": "Strategy: compensation. Each 99 is 1 less than 100. Five 100s make 500, and we took away 1 five times: 500 − 5 = <b>495</b>.",
   "hint": "Pretend each 99 is 100, then fix your answer."
  },
  {
   "id": "cp3-005",
   "skill": "COMP.3.AR",
   "standard": "COMP.3.AR.3",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Each box is the <b>sum</b> of the two circles at the ends of its side. What number goes in the top circle?<br><svg viewBox='0 0 160 130' width='190' xmlns='http://www.w3.org/2000/svg' font-family='sans-serif' font-size='14' text-anchor='middle'><line x1='80' y1='20' x2='20' y2='110' stroke='black'/><line x1='80' y1='20' x2='140' y2='110' stroke='black'/><line x1='20' y1='110' x2='140' y2='110' stroke='black'/><circle cx='80' cy='20' r='13' fill='white' stroke='black'/><text x='80' y='25'>?</text><circle cx='20' cy='110' r='13' fill='white' stroke='black'/><circle cx='140' cy='110' r='13' fill='white' stroke='black'/><rect x='36' y='53' width='26' height='20' fill='white' stroke='black'/><text x='49' y='68'>9</text><rect x='98' y='53' width='26' height='20' fill='white' stroke='black'/><text x='111' y='68'>13</text><rect x='67' y='100' width='26' height='20' fill='white' stroke='black'/><text x='80' y='115'>10</text></svg> Enter your answer as a number.",
   "answer": "6",
   "explain": "Strategy: add everything. Every circle is used in two boxes, so 9 + 13 + 10 = 32 is twice the total of the circles. The three circles add to 16. The bottom box (10) is the two bottom circles, so the top circle is 16 − 10 = <b>6</b>. Check: bottom-left = 9 − 6 = 3, bottom-right = 13 − 6 = 7, and 3 + 7 = 10. ✓",
   "hint": "Try adding all three boxes. How many times is each circle counted?"
  },
  {
   "id": "cp3-006",
   "skill": "COMP.3.AR",
   "standard": "COMP.3.AR.3",
   "difficulty": 2,
   "type": "numeric",
   "stem": "In Puzzleland, <b>a ♦ b</b> means (a + b) × 2. For example, 3 ♦ 5 = (3 + 5) × 2 = 16. What is <b>(2 ♦ 1) ♦ 4</b>? Enter your answer as a number.",
   "answer": "20",
   "explain": "Strategy: follow the rule, inside parentheses first. 2 ♦ 1 = (2 + 1) × 2 = 6. Then 6 ♦ 4 = (6 + 4) × 2 = <b>20</b>.",
   "hint": "Work out 2 ♦ 1 first, then use that answer in the second ♦."
  },
  {
   "id": "cp3-007",
   "skill": "COMP.3.AR",
   "standard": "COMP.3.AR.3",
   "difficulty": 2,
   "type": "numeric",
   "stem": "What number goes in the box? <b>36 + □ = 100 − 28</b> Enter your answer as a number.",
   "answer": "36",
   "explain": "Strategy: make both sides balance. The right side is 100 − 28 = 72. So 36 + □ = 72, and □ = 72 − 36 = <b>36</b>.",
   "hint": "Work out the right side first. Then ask: 36 plus what makes that?"
  },
  {
   "id": "cp3-008",
   "skill": "COMP.3.AR",
   "standard": "COMP.3.AR.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Compute: <b>(2 + 4 + 6 + … + 20) − (1 + 3 + 5 + … + 19)</b>. Enter your answer as a number.",
   "answer": "10",
   "explain": "Strategy: pair them up. There are 10 even numbers and 10 odd numbers. Match them: (2 − 1) + (4 − 3) + … + (20 − 19). Each pair is 1, and there are 10 pairs, so the answer is <b>10</b>.",
   "hint": "Do not add everything! Match 2 with 1, 4 with 3, ..."
  },
  {
   "id": "cp3-009",
   "skill": "COMP.3.AR",
   "standard": "COMP.3.AR.1",
   "difficulty": 2,
   "type": "mc",
   "stem": "Which product is the <b>largest</b>?",
   "choices": [
    "9 × 9",
    "8 × 10",
    "7 × 11",
    "6 × 12"
   ],
   "answer": 0,
   "why": [
    null,
    "8 × 10 = 80, which is 1 less than 81.",
    "7 × 11 = 77, which is less than 81.",
    "6 × 12 = 72. The bigger number got bigger, but the smaller number got smaller by the same amount, so the product shrank."
   ],
   "explain": "Strategy: compute and compare. 9 × 9 = 81, 8 × 10 = 80, 7 × 11 = 77, 6 × 12 = 72. Notice each pair adds to 18, and the product is biggest when the two numbers are closest together. The answer is <b>9 × 9</b>.",
   "hint": "All four pairs add up to 18. Work out each product."
  },
  {
   "id": "cp3-010",
   "skill": "COMP.3.AR",
   "standard": "COMP.3.AR.3",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Sophie wrote <b>1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9</b>. Then she changed exactly one + sign into a − sign. Now the answer is 33. Which number now has a − sign in front of it? Enter your answer as a number.",
   "answer": "6",
   "explain": "Strategy: think about how much the total changed. With all + signs, the total is 45. Changing +6 into −6 takes away 6 <i>and</i> loses the 6 we had added, so the total drops by 2 × 6 = 12. We need a drop of 45 − 33 = 12, so the number is 12 ÷ 2 = <b>6</b>. Check: 45 − 12 = 33 ✓.",
   "hint": "What is the total with all + signs? When a number switches from + to −, how much does the total go down?"
  },
  {
   "id": "cp3-011",
   "skill": "COMP.3.NT",
   "standard": "COMP.3.NT.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "What is the <b>smallest</b> 3-digit number whose three digits are all different? Enter your answer as a number.",
   "answer": "102",
   "explain": "Strategy: make each place as small as possible, from the left. The hundreds digit cannot be 0, so use 1. The tens digit can be 0. The ones digit must be different from 1 and 0, so use 2. The answer is <b>102</b>.",
   "hint": "Start with the hundreds place. Can it be 0?"
  },
  {
   "id": "cp3-012",
   "skill": "COMP.3.NT",
   "standard": "COMP.3.NT.3",
   "difficulty": 1,
   "type": "mc",
   "stem": "How many <b>odd</b> numbers are between 10 and 30?",
   "choices": [
    "20",
    "10",
    "11",
    "9"
   ],
   "answer": 1,
   "why": [
    "20 is how many numbers there are from 11 to 30 in all, odd and even.",
    null,
    "You may have counted 31 or started at 9. The odd numbers between 10 and 30 run from 11 to 29.",
    "You may have left out 29 or 11. List them to check."
   ],
   "explain": "Strategy: make a list. 11, 13, 15, 17, 19, 21, 23, 25, 27, 29. That is <b>10</b> odd numbers. (Every ten numbers have 5 odd ones, and 11 to 30 is twenty numbers.)",
   "hint": "List them: 11, 13, 15, ... and stop before 30."
  },
  {
   "id": "cp3-013",
   "skill": "COMP.3.NT",
   "standard": "COMP.3.NT.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "What is the <b>largest</b> 3-digit number whose digits add up to 5? Enter your answer as a number.",
   "answer": "500",
   "explain": "Strategy: make the leftmost digit as big as possible. The digits add to 5, so the hundreds digit can be 5, leaving 0 and 0. The answer is <b>500</b>.",
   "hint": "To make a number large, which place should get the most?"
  },
  {
   "id": "cp3-014",
   "skill": "COMP.3.NT",
   "standard": "COMP.3.NT.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Each box hides one digit:<br><table class='data'><tr><td></td><td>4</td><td>□</td><td>7</td></tr><tr><td>+</td><td>2</td><td>5</td><td>△</td></tr><tr><td></td><td>7</td><td>2</td><td>3</td></tr></table>What is □ + △? Enter your answer as a number.",
   "answer": "12",
   "explain": "Strategy: work column by column from the right. Ones: 7 + △ ends in 3, so △ = 6 (7 + 6 = 13, carry 1). Tens: □ + 5 + 1 ends in 2, so □ = 6 (6 + 5 + 1 = 12, carry 1). Hundreds: 4 + 2 + 1 = 7 ✓. So □ + △ = 6 + 6 = <b>12</b>.",
   "hint": "Start with the ones column. What digit plus 7 ends in 3? Don't forget to carry."
  },
  {
   "id": "cp3-015",
   "skill": "COMP.3.NT",
   "standard": "COMP.3.NT.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Use the digits <b>3, 5 and 8</b>, each exactly once, to make the largest possible 3-digit number and the smallest possible 3-digit number. What is the largest minus the smallest? Enter your answer as a number.",
   "answer": "495",
   "explain": "Strategy: order the digits. Largest: put the biggest digit first, 853. Smallest: put the smallest first, 358. Difference: 853 − 358 = <b>495</b>.",
   "hint": "For the largest number, which digit goes in the hundreds place?"
  },
  {
   "id": "cp3-016",
   "skill": "COMP.3.NT",
   "standard": "COMP.3.NT.3",
   "difficulty": 2,
   "type": "mc",
   "stem": "Which number is a multiple of <b>both</b> 3 and 4?",
   "choices": [
    "18",
    "32",
    "46",
    "36"
   ],
   "answer": 3,
   "why": [
    "18 is a multiple of 3 (3 × 6), but 18 ÷ 4 leaves a remainder.",
    "32 is a multiple of 4 (4 × 8), but not of 3.",
    "46 is not a multiple of 3 or of 4.",
    null
   ],
   "explain": "Strategy: test each choice. 36 = 3 × 12 and 36 = 4 × 9, so <b>36</b> works. A number that is a multiple of both 3 and 4 is a multiple of 12: 12, 24, 36, 48, ...",
   "hint": "Check each number: does it divide evenly by 3? By 4?"
  },
  {
   "id": "cp3-017",
   "skill": "COMP.3.NT",
   "standard": "COMP.3.NT.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "I am a 2-digit number. My tens digit is 3 more than my ones digit. My two digits add up to 11. What number am I? Enter your answer as a number.",
   "answer": "74",
   "explain": "Strategy: guess and check with a list. Numbers whose tens digit is 3 more than the ones digit: 30, 41, 52, 63, 74, 85, 96. Their digit sums are 3, 5, 7, 9, 11, 13, 15. Only <b>74</b> has digit sum 11.",
   "hint": "List numbers like 30, 41, 52, ... and add their digits."
  },
  {
   "id": "cp3-018",
   "skill": "COMP.3.NT",
   "standard": "COMP.3.NT.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "How many 2-digit numbers have digits that add up to <b>9</b>? Enter your answer as a number.",
   "answer": "9",
   "explain": "Strategy: make an organized list by tens digit. 18, 27, 36, 45, 54, 63, 72, 81, 90. Tens digit 1 through 9 each gives one number, so there are <b>9</b>.",
   "hint": "Go through tens digits 1, 2, 3, ... For each, what must the ones digit be?"
  },
  {
   "id": "cp3-019",
   "skill": "COMP.3.NT",
   "standard": "COMP.3.NT.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "In this addition, each letter stands for a different digit, and the same letter always means the same digit:<br><table class='data'><tr><td></td><td></td><td>A</td><td>A</td></tr><tr><td>+</td><td></td><td>B</td><td>B</td></tr><tr><td></td><td>C</td><td>B</td><td>C</td></tr></table>What 3-digit number is <b>CBC</b>? Enter your answer as a number.",
   "answer": "121",
   "explain": "Strategy: think about the largest possible sum. Two 2-digit numbers add to at most 99 + 99 = 198, so C = 1. Now the ones column: A + B ends in C = 1, so A + B = 11 (carry 1). Tens column: A + B + 1 = 12, which ends in 2, so B = 2. Then A = 11 − 2 = 9. Check: 99 + 22 = 121 ✓. So CBC = <b>121</b>.",
   "hint": "Two 2-digit numbers can't add up to more than 198. What does that tell you about C?"
  },
  {
   "id": "cp3-020",
   "skill": "COMP.3.NT",
   "standard": "COMP.3.NT.3",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Lena has between 50 and 100 marbles. When she puts them into groups of 2, there is 1 left over. The same happens with groups of 3, groups of 4 and groups of 5: always exactly 1 left over. How many marbles does she have? Enter your answer as a number.",
   "answer": "61",
   "explain": "Strategy: take away the leftover. If we remove 1 marble, the rest split evenly into 2s, 3s, 4s and 5s. A number that divides evenly by 3, 4 and 5 is a multiple of 60 (and 60 is also even). Between 49 and 99 the only multiple of 60 is 60, so she has 60 + 1 = <b>61</b>.",
   "hint": "Put 1 marble aside. What can you say about the marbles that are left?"
  },
  {
   "id": "cp3-021",
   "skill": "COMP.3.WP",
   "standard": "COMP.3.WP.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "At the market, 1 pumpkin can be traded for 3 melons, and 1 melon can be traded for 2 apples. How many apples is <b>2 pumpkins</b> worth? Enter your answer as a number.",
   "answer": "12",
   "explain": "Strategy: trade one step at a time. 2 pumpkins = 2 × 3 = 6 melons. 6 melons = 6 × 2 = <b>12</b> apples.",
   "hint": "First change the pumpkins into melons."
  },
  {
   "id": "cp3-022",
   "skill": "COMP.3.WP",
   "standard": "COMP.3.WP.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Tom is 8 years old. His sister is 3 years older than Tom. How old will his sister be <b>in 4 years</b>? Enter your answer as a number.",
   "answer": "15",
   "explain": "Strategy: one step at a time. The sister is 8 + 3 = 11 now. In 4 years she will be 11 + 4 = <b>15</b>.",
   "hint": "First find the sister's age today."
  },
  {
   "id": "cp3-023",
   "skill": "COMP.3.WP",
   "standard": "COMP.3.WP.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "A farmer has 3 chickens and 4 cows. How many legs do the animals have altogether? Enter your answer as a number.",
   "answer": "22",
   "explain": "Strategy: count each kind. Chickens: 3 × 2 = 6 legs. Cows: 4 × 4 = 16 legs. Total: 6 + 16 = <b>22</b>.",
   "hint": "Chickens have 2 legs, cows have 4."
  },
  {
   "id": "cp3-024",
   "skill": "COMP.3.WP",
   "standard": "COMP.3.WP.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "A farm has only chickens and pigs. Together they have 10 heads and 28 legs. How many <b>pigs</b> are there? Enter your answer as a number.",
   "answer": "4",
   "explain": "Strategy: pretend, then fix. If all 10 animals were chickens, there would be 20 legs. We have 28, which is 8 extra legs. Each pig adds 2 extra legs, so there are 8 ÷ 2 = <b>4</b> pigs (and 6 chickens: 12 + 16 = 28 ✓).",
   "hint": "Imagine every animal is a chicken. How many legs are missing?"
  },
  {
   "id": "cp3-025",
   "skill": "COMP.3.WP",
   "standard": "COMP.3.WP.4",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Ella thought of a number. She doubled it, then added 6, and got 30. What number did she think of? Enter your answer as a number.",
   "answer": "12",
   "explain": "Strategy: work backwards and undo each step. The last step was +6, so undo it: 30 − 6 = 24. Before that she doubled, so undo it: 24 ÷ 2 = <b>12</b>.",
   "hint": "Start from 30 and undo the steps in reverse order."
  },
  {
   "id": "cp3-026",
   "skill": "COMP.3.WP",
   "standard": "COMP.3.WP.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Leo is 6 years old and his mom is 30. In how many years will his mom be exactly <b>4 times</b> as old as Leo? Enter your answer as a number.",
   "answer": "2",
   "explain": "Strategy: make a table. Now: 6 and 30 (30 ÷ 6 = 5 times). In 1 year: 7 and 31 (not 4 times). In 2 years: 8 and 32, and 4 × 8 = 32 ✓. The answer is <b>2</b> years.",
   "hint": "Make a table: Leo's age and Mom's age each year from now. Both get older by 1 each year."
  },
  {
   "id": "cp3-027",
   "skill": "COMP.3.WP",
   "standard": "COMP.3.WP.3",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Juice boxes cost 50 cents each. The store has a deal: for every 4 juice boxes you buy, you get 1 more free. How many juice boxes can you take home with $5? Enter your answer as a number.",
   "answer": "12",
   "explain": "Strategy: buy first, then count freebies. $5 = 500 cents buys 500 ÷ 50 = 10 juice boxes. For every 4 bought you get 1 free: 10 bought contains 2 groups of 4, so 2 free. Total: 10 + 2 = <b>12</b>.",
   "hint": "How many can you buy? Then how many groups of 4 is that?"
  },
  {
   "id": "cp3-028",
   "skill": "COMP.3.WP",
   "standard": "COMP.3.WP.4",
   "difficulty": 2,
   "type": "mc",
   "stem": "Ann and Ben have 20 stickers together. Ann has 6 more stickers than Ben. How many stickers does Ann have?",
   "choices": [
    "14",
    "7",
    "13",
    "10"
   ],
   "answer": 2,
   "why": [
    "14 is 20 − 6. That would mean Ben has 6, but then Ann has 8 more, not 6 more.",
    "7 is how many Ben has. The question asks about Ann.",
    null,
    "10 is half of 20. That would only work if they had the same number."
   ],
   "explain": "Strategy: sum and difference. Take away Ann's extra 6: 20 − 6 = 14 is shared equally, so Ben has 7. Ann has 7 + 6 = <b>13</b>. Check: 13 + 7 = 20 and 13 − 7 = 6 ✓.",
   "hint": "If you took away Ann's 6 extra stickers, they would have the same number."
  },
  {
   "id": "cp3-029",
   "skill": "COMP.3.WP",
   "standard": "COMP.3.WP.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "At a backyard nature fair there are birds (2 legs), dogs (4 legs) and beetles (6 legs). There are 12 animals with 48 legs in all. There are as many dogs as birds. How many <b>beetles</b> are there? Enter your answer as a number.",
   "answer": "4",
   "explain": "Strategy: group and guess-and-check. A bird and a dog together have 6 legs, the same as a beetle! So think of each bird-dog pair as one 'team' with 6 legs. Every team or beetle has 6 legs, and 48 ÷ 6 = 8 groups. Teams have 2 animals and beetles have 1. With 8 groups and 12 animals, there are 12 − 8 = 4 teams (4 birds and 4 dogs) and 8 − 4 = <b>4</b> beetles. Check: 8 + 16 + 24 = 48 legs ✓, 4 + 4 + 4 = 12 animals ✓.",
   "hint": "Try a table: if there are 1 bird and 1 dog, how many beetles? 2 birds and 2 dogs? Check the legs each time."
  },
  {
   "id": "cp3-030",
   "skill": "COMP.3.WP",
   "standard": "COMP.3.WP.4",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Grace had some apples. She gave half of them, plus 1 more, to Sam. Then she gave half of what was left, plus 1 more, to Tia. Now Grace has 3 apples. How many apples did she have at the start? Enter your answer as a number.",
   "answer": "18",
   "explain": "Strategy: work backwards. At the end she has 3. Before giving 1 extra to Tia she had 3 + 1 = 4, which was half, so she had 8 before Tia. Before giving 1 extra to Sam she had 8 + 1 = 9, which was half, so she started with <b>18</b>. Check: 18 → Sam gets 9 + 1 = 10, leaving 8 → Tia gets 4 + 1 = 5, leaving 3 ✓.",
   "hint": "Start with the 3 apples at the end and undo each step: add back the 1, then double."
  },
  {
   "id": "cp3-031",
   "skill": "COMP.3.LG",
   "standard": "COMP.3.LG.2",
   "difficulty": 1,
   "type": "mc",
   "stem": "Four friends ran a race. Ava finished ahead of Ben but behind Cal. Dan finished last. Who finished <b>second</b>?",
   "choices": [
    "Ava",
    "Ben",
    "Cal",
    "Dan"
   ],
   "answer": 0,
   "why": [
    null,
    "Ben finished behind Ava, so he is third.",
    "Cal finished ahead of Ava, so Cal won the race.",
    "The problem says Dan finished last."
   ],
   "explain": "Strategy: draw a line. Cal is ahead of Ava, and Ava is ahead of Ben: Cal, Ava, Ben. Dan is last. Order: Cal, Ava, Ben, Dan. Second place is <b>Ava</b>.",
   "hint": "Write the names in a row from first to last as you read each clue."
  },
  {
   "id": "cp3-032",
   "skill": "COMP.3.LG",
   "standard": "COMP.3.LG.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "I am thinking of a number from 1 to 20. It is odd. It is greater than 12. It is a multiple of 5. What is my number? Enter your answer as a number.",
   "answer": "15",
   "explain": "Strategy: cross out. Multiples of 5 up to 20: 5, 10, 15, 20. Greater than 12: 15, 20. Odd: <b>15</b>.",
   "hint": "Start with the clue that leaves the fewest numbers."
  },
  {
   "id": "cp3-033",
   "skill": "COMP.3.LG",
   "standard": "COMP.3.LG.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Four friends sit in chairs numbered 1, 2, 3, 4 in a row. Ana sits in chair 1. Ben sits next to Ana. Cora does <b>not</b> sit next to Ben. In which chair does Dev sit? Enter your answer as a number.",
   "answer": "3",
   "explain": "Strategy: fill in what you know. Ana is in chair 1, so Ben (next to her) is in chair 2. Chair 3 is next to Ben, so Cora must be in chair 4. Dev is in chair <b>3</b>.",
   "hint": "Ana is in chair 1. Which chair must Ben be in?"
  },
  {
   "id": "cp3-034",
   "skill": "COMP.3.LG",
   "standard": "COMP.3.LG.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Kids are standing in a line. Kim is 4th from the front and 6th from the back. How many kids are in the line? Enter your answer as a number.",
   "answer": "9",
   "explain": "Strategy: draw it. 4th from the front means 3 kids are in front of Kim. 6th from the back means 5 kids are behind Kim. Total: 3 + 1 + 5 = <b>9</b>. (Adding 4 + 6 = 10 counts Kim twice!)",
   "hint": "How many kids are in front of Kim? Behind Kim? Don't forget Kim."
  },
  {
   "id": "cp3-035",
   "skill": "COMP.3.LG",
   "standard": "COMP.3.LG.3",
   "difficulty": 2,
   "type": "numeric",
   "stem": "A drawer has 5 red socks and 5 blue socks, all mixed up. In the dark, what is the smallest number of socks you must take out to be <b>sure</b> you have two of the same color? Enter your answer as a number.",
   "answer": "3",
   "explain": "Strategy: think about the unluckiest case. You could take 1 red and then 1 blue, with no match. The 3rd sock must be red or blue, so it matches one of them. The answer is <b>3</b>.",
   "hint": "Imagine being as unlucky as possible. How many socks could you take without a match?"
  },
  {
   "id": "cp3-036",
   "skill": "COMP.3.LG",
   "standard": "COMP.3.LG.3",
   "difficulty": 2,
   "type": "mc",
   "stem": "Lily, Max and Nora each have a different pet: a cat, a dog or a fish. Lily's pet does not live in water and does not bark. Max is allergic to cats, so he does not have the cat. Nora walks her pet on a leash. Who has the <b>fish</b>?",
   "choices": [
    "Lily",
    "Nora",
    "Max",
    "Can't tell"
   ],
   "answer": 2,
   "why": [
    "Lily's pet does not live in water, so it is not the fish.",
    "Nora walks her pet on a leash, so she has the dog.",
    null,
    "The clues are enough: Lily has the cat and Nora has the dog."
   ],
   "explain": "Strategy: use a grid and cross out. Lily's pet can't swim (not fish) and doesn't bark (not dog), so Lily has the cat. Nora walks hers on a leash, so Nora has the dog. That leaves the fish for <b>Max</b>.",
   "hint": "Make a 3-by-3 grid of names and pets, and cross out what each clue rules out."
  },
  {
   "id": "cp3-037",
   "skill": "COMP.3.LG",
   "standard": "COMP.3.LG.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A coin is hidden in one of three boxes.<br>Box 1 says: “The coin is in this box.”<br>Box 2 says: “The coin is not in this box.”<br>Box 3 says: “The coin is in box 1.”<br>Only <b>one</b> of the three sentences is true. Which box has the coin? Enter the box number. Enter your answer as a number.",
   "answer": "3",
   "explain": "Strategy: try every case. Coin in box 1: sentences 1, 2 and 3 are all true (3 true). Coin in box 2: all three are false (0 true). Coin in box 3: only sentence 2 is true (1 true) ✓. The coin is in box <b>3</b>.",
   "hint": "Pretend the coin is in box 1 and count the true sentences. Then try box 2, then box 3."
  },
  {
   "id": "cp3-038",
   "skill": "COMP.3.LG",
   "standard": "COMP.3.LG.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Four kids, Ed, Flo, Gia and Hal, stand in a row. Flo is at one end and Hal is at the other end. Gia stands right next to Ed. Ed is <b>not</b> next to Hal. Counting from Flo's end (Flo is 1st), in what position is Ed? Enter your answer as a number.",
   "answer": "2",
   "explain": "Strategy: draw four spots. Flo is in spot 1 and Hal in spot 4. Ed and Gia fill spots 2 and 3. Spot 3 is next to Hal, so Ed can't be there. Ed is in spot <b>2</b>.",
   "hint": "Put Flo and Hal at the ends first. Which spots are left?"
  },
  {
   "id": "cp3-039",
   "skill": "COMP.3.LG",
   "standard": "COMP.3.LG.1",
   "difficulty": 3,
   "type": "mc",
   "stem": "One of four friends ate the last cookie.<br>Ari says: “It was Bea or Cal.”<br>Bea says: “It wasn't me.”<br>Cal says: “Ari did it.”<br>Dee says: “Bea is telling the truth.”<br>Only <b>one</b> of them is telling the truth. Who ate the cookie?",
   "choices": [
    "Bea",
    "Ari",
    "Cal",
    "Dee"
   ],
   "answer": 0,
   "why": [
    null,
    "If Ari ate it, both Bea and Cal would be telling the truth (and Dee too), which is more than one.",
    "If Cal ate it, Ari and Bea would both be telling the truth, and Dee too.",
    "If Dee ate it, Bea and Dee would both be telling the truth."
   ],
   "explain": "Strategy: test each suspect and count true sentences. Notice Bea and Dee always say the same thing, so they are both true or both false. Only one person is truthful, so Bea and Dee must both be lying: Bea's “It wasn't me” is false, so <b>Bea</b> ate it. Check: Ari's “Bea or Cal” is true, and Cal's “Ari did it” is false. Exactly one true ✓.",
   "hint": "Look at Bea and Dee. Can exactly one of them be telling the truth?"
  },
  {
   "id": "cp3-040",
   "skill": "COMP.3.LG",
   "standard": "COMP.3.LG.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "On Fib Island, knights always tell the truth and knaves always lie. You meet three islanders.<br>Pip says: “Quin is a knave.”<br>Quin says: “Ros is a knave.”<br>Ros says: “Pip and Quin are both knaves.”<br>How many of the three are <b>knights</b>? Enter your answer as a number.",
   "answer": "1",
   "explain": "Strategy: suppose and check. Suppose Pip is a knight. Then Quin is a knave, so Quin's sentence is false and Ros is a knight. But Ros says Pip is a knave, which would be false. A knight can't lie, so this doesn't work. So Pip is a knave. His sentence is false, so Quin is a knight. Quin tells the truth: Ros is a knave. Check Ros: “Pip and Quin are both knaves” is false (Quin is a knight), and Ros is a knave, so that works ✓. Only Quin is a knight: <b>1</b>.",
   "hint": "Pretend Pip is a knight and follow what that means. Do you get stuck?"
  },
  {
   "id": "cp3-041",
   "skill": "COMP.3.CT",
   "standard": "COMP.3.CT.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "How many different 2-digit numbers can you make using the digits 1, 2 and 3 if a digit cannot be used twice in the same number? Enter your answer as a number.",
   "answer": "6",
   "explain": "Strategy: make an organized list. Tens digit 1: 12, 13. Tens digit 2: 21, 23. Tens digit 3: 31, 32. That is <b>6</b> numbers (3 choices for tens × 2 for ones).",
   "hint": "Start with all the numbers that begin with 1, then 2, then 3."
  },
  {
   "id": "cp3-042",
   "skill": "COMP.3.CT",
   "standard": "COMP.3.CT.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Mia has 3 shirts, 2 pairs of pants and 2 hats. An outfit is one shirt, one pair of pants and one hat. How many different outfits can she make? Enter your answer as a number.",
   "answer": "12",
   "explain": "Strategy: multiply the choices. 3 shirts × 2 pants = 6 shirt-and-pants combos. Each can go with 2 hats: 6 × 2 = <b>12</b>.",
   "hint": "For each shirt, how many ways to pick pants? Then hats?"
  },
  {
   "id": "cp3-043",
   "skill": "COMP.3.CT",
   "standard": "COMP.3.CT.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Five kids meet at the park. Each kid shakes hands once with every other kid. How many handshakes are there? Enter your answer as a number.",
   "answer": "10",
   "explain": "Strategy: count new handshakes. The 1st kid shakes 4 hands. The 2nd shakes 3 new ones, the 3rd 2 new ones, the 4th 1 new one: 4 + 3 + 2 + 1 = <b>10</b>.",
   "hint": "Don't count the same handshake twice. How many new handshakes does each kid add?"
  },
  {
   "id": "cp3-044",
   "skill": "COMP.3.CT",
   "standard": "COMP.3.CT.3",
   "difficulty": 2,
   "type": "numeric",
   "stem": "A booklet has pages numbered 1 to 30. How many digits are printed to number all the pages? Enter your answer as a number.",
   "answer": "51",
   "explain": "Strategy: split by number of digits. Pages 1–9 use 9 digits. Pages 10–30 are 21 pages with 2 digits each: 42 digits. Total: 9 + 42 = <b>51</b>.",
   "hint": "One-digit page numbers and two-digit page numbers use different amounts."
  },
  {
   "id": "cp3-045",
   "skill": "COMP.3.CT",
   "standard": "COMP.3.CT.3",
   "difficulty": 2,
   "type": "numeric",
   "stem": "How many times do you write the digit <b>7</b> when you write all the numbers from 1 to 100? Enter your answer as a number.",
   "answer": "20",
   "explain": "Strategy: count by place. In the ones place: 7, 17, 27, ..., 97 is 10 times. In the tens place: 70, 71, ..., 79 is 10 times. (77 counts once in each list, which is right because it has two 7s.) Total: <b>20</b>.",
   "hint": "Count the 7s in the ones place and in the tens place separately."
  },
  {
   "id": "cp3-046",
   "skill": "COMP.3.CT",
   "standard": "COMP.3.CT.4",
   "difficulty": 2,
   "type": "mc",
   "stem": "How many triangles of any size are in this figure?<br><svg viewBox='0 0 130 105' width='170' xmlns='http://www.w3.org/2000/svg'><line x1='65' y1='8' x2='8' y2='95' stroke='black' stroke-width='2'/><line x1='65' y1='8' x2='45' y2='95' stroke='black' stroke-width='2'/><line x1='65' y1='8' x2='88' y2='95' stroke='black' stroke-width='2'/><line x1='65' y1='8' x2='122' y2='95' stroke='black' stroke-width='2'/><line x1='8' y1='95' x2='122' y2='95' stroke='black' stroke-width='2'/></svg>",
   "choices": [
    "3",
    "6",
    "4",
    "5"
   ],
   "answer": 1,
   "why": [
    "You counted only the three small triangles.",
    null,
    "You counted the three small triangles and the big one, but missed the ones made of two small triangles.",
    "Almost! There are two triangles made of two small ones. Did you find both?"
   ],
   "explain": "Strategy: count by size. Every triangle has its top point at the top and its bottom side on the base line. Small triangles: 3. Made of 2 small ones: 2. Made of all 3: 1. Total: 3 + 2 + 1 = <b>6</b>.",
   "hint": "Count small triangles first, then triangles made of 2 pieces, then 3 pieces."
  },
  {
   "id": "cp3-047",
   "skill": "COMP.3.CT",
   "standard": "COMP.3.CT.2",
   "difficulty": 2,
   "type": "mc",
   "stem": "Seven teams are in a soccer tournament. Every team plays every other team exactly once. How many games are played?",
   "choices": [
    "42",
    "21",
    "49",
    "7"
   ],
   "answer": 1,
   "why": [
    "42 counts every game twice (Team A vs. B and Team B vs. A are the same game).",
    null,
    "49 is 7 × 7. A team doesn't play itself, and each game was counted twice.",
    "7 is just the number of teams."
   ],
   "explain": "Strategy: handshake counting. Team 1 plays 6 games. Team 2 has 5 new games, then 4, 3, 2, 1, 0: 6 + 5 + 4 + 3 + 2 + 1 = <b>21</b>. (Or 7 × 6 = 42 and divide by 2 because each game has two teams.)",
   "hint": "This is like a handshake problem. Be careful not to count a game twice."
  },
  {
   "id": "cp3-048",
   "skill": "COMP.3.CT",
   "standard": "COMP.3.CT.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "How many 2-digit numbers have a tens digit that is <b>larger</b> than the ones digit? (For example, 52 counts but 25 and 33 do not.) Enter your answer as a number.",
   "answer": "45",
   "explain": "Strategy: organized list by tens digit. Tens digit 1: only 10 (1 number). Tens digit 2: 20, 21 (2). Tens digit 3: 3 numbers ... Tens digit 9: 9 numbers. Total: 1 + 2 + 3 + … + 9 = <b>45</b>.",
   "hint": "If the tens digit is 4, how many choices are there for the ones digit?"
  },
  {
   "id": "cp3-049",
   "skill": "COMP.3.CT",
   "standard": "COMP.3.CT.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "How many 3-digit numbers have digits that add up to <b>5</b>? (For example, 104 and 230.) Enter your answer as a number.",
   "answer": "15",
   "explain": "Strategy: organized list by hundreds digit. Hundreds 1: the other two digits add to 4: 04, 13, 22, 31, 40 (5 numbers). Hundreds 2: add to 3 (4 numbers). Hundreds 3: add to 2 (3). Hundreds 4: add to 1 (2). Hundreds 5: 500 (1). Total: 5 + 4 + 3 + 2 + 1 = <b>15</b>.",
   "hint": "Fix the hundreds digit first. If it is 1, what must the other two digits add to?"
  },
  {
   "id": "cp3-050",
   "skill": "COMP.3.CT",
   "standard": "COMP.3.CT.4",
   "difficulty": 3,
   "type": "numeric",
   "stem": "How many rectangles of any size are in this figure? (Squares count as rectangles.)<br><svg viewBox='0 0 100 70' width='150' xmlns='http://www.w3.org/2000/svg' stroke='black' stroke-width='2' fill='none'><rect x='5' y='5' width='90' height='60'/><line x1='35' y1='5' x2='35' y2='65'/><line x1='65' y1='5' x2='65' y2='65'/><line x1='5' y1='35' x2='95' y2='35'/></svg> Enter your answer as a number.",
   "answer": "18",
   "explain": "Strategy: count by shape size. The figure is 3 squares wide and 2 tall. 1×1: 6. 2×1 (wide): 4. 3×1: 2. 1×2 (tall): 3. 2×2: 2. 3×2: 1. Total: 6 + 4 + 2 + 3 + 2 + 1 = <b>18</b>.",
   "hint": "Sort the rectangles by size: 1 square, 2 squares side by side, 2 squares stacked, and so on."
  },
  {
   "id": "cp3-051",
   "skill": "COMP.3.GE",
   "standard": "COMP.3.GE.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "A square has a perimeter of 20 cm. What is its area in square centimeters? Enter your answer as a number.",
   "answer": "25",
   "explain": "Strategy: find the side first. A square has 4 equal sides, so each side is 20 ÷ 4 = 5 cm. Area = 5 × 5 = <b>25</b> square cm.",
   "hint": "How long is one side of the square?"
  },
  {
   "id": "cp3-052",
   "skill": "COMP.3.GE",
   "standard": "COMP.3.GE.3",
   "difficulty": 1,
   "type": "mc",
   "stem": "Which letter has a line of symmetry?",
   "choices": [
    "F",
    "N",
    "S",
    "H"
   ],
   "answer": 3,
   "why": [
    "F has no line of symmetry. Its arms only point one way.",
    "N looks the same when you turn it upside down, but you can't fold it so the halves match.",
    "S looks the same when turned upside down, but no fold makes the halves match.",
    null
   ],
   "explain": "Strategy: imagine folding. Fold H down the middle (top to bottom or side to side) and the halves match exactly. <b>H</b> has two lines of symmetry. F, N and S have none.",
   "hint": "Picture folding each letter in half. Do both halves line up?"
  },
  {
   "id": "cp3-053",
   "skill": "COMP.3.GE",
   "standard": "COMP.3.GE.3",
   "difficulty": 1,
   "type": "numeric",
   "stem": "On a standard die, opposite faces add up to 7. You can see three faces of a die showing 1, 2 and 3. What is the sum of the three faces you <b>cannot</b> see? Enter your answer as a number.",
   "answer": "15",
   "explain": "Strategy: use opposite pairs. The hidden faces are opposite the visible ones: opposite 1 is 6, opposite 2 is 5, opposite 3 is 4. Sum: 6 + 5 + 4 = <b>15</b>. (Or: all faces add to 21, and 21 − 6 = 15.)",
   "hint": "What number is opposite the 1? Opposite the 2? Opposite the 3?"
  },
  {
   "id": "cp3-054",
   "skill": "COMP.3.GE",
   "standard": "COMP.3.GE.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Points A, B, C and D are on a line in that order. AB = 3 cm, BC = 5 cm and CD = 4 cm. What is AC + BD, in cm? Enter your answer as a number.",
   "answer": "17",
   "explain": "Strategy: draw the line and label lengths. AC = AB + BC = 3 + 5 = 8. BD = BC + CD = 5 + 4 = 9. AC + BD = 8 + 9 = <b>17</b>.",
   "hint": "Draw the four points and write each length on your sketch."
  },
  {
   "id": "cp3-055",
   "skill": "COMP.3.GE",
   "standard": "COMP.3.GE.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Six squares, each with sides 2 cm long, are placed side by side in a row to make a rectangle. What is the perimeter of the rectangle in cm? Enter your answer as a number.",
   "answer": "28",
   "explain": "Strategy: find the big rectangle's sides. It is 6 × 2 = 12 cm long and 2 cm tall. Perimeter = 12 + 2 + 12 + 2 = <b>28</b> cm.",
   "hint": "How long and how tall is the new rectangle?"
  },
  {
   "id": "cp3-056",
   "skill": "COMP.3.GE",
   "standard": "COMP.3.GE.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "A 4-by-4 square is made of 16 tiles, each 1 unit on a side. You remove one corner tile. What is the perimeter of the new shape, in units? Enter your answer as a number.",
   "answer": "16",
   "explain": "Strategy: look at what changed. Removing the corner takes away 2 outside edges of length 1, but uncovers 2 new edges of length 1 where the tile used to be. The perimeter stays 4 × 4 = <b>16</b>.",
   "hint": "Draw it. Which edges disappear and which new edges appear?"
  },
  {
   "id": "cp3-057",
   "skill": "COMP.3.GE",
   "standard": "COMP.3.GE.3",
   "difficulty": 2,
   "type": "mc",
   "stem": "How many squares of any size are in this 3-by-3 grid?<br><svg viewBox='0 0 70 70' width='100' xmlns='http://www.w3.org/2000/svg' stroke='black' stroke-width='2' fill='none'><rect x='5' y='5' width='60' height='60'/><line x1='25' y1='5' x2='25' y2='65'/><line x1='45' y1='5' x2='45' y2='65'/><line x1='5' y1='25' x2='65' y2='25'/><line x1='5' y1='45' x2='65' y2='45'/></svg>",
   "choices": [
    "9",
    "14",
    "10",
    "13"
   ],
   "answer": 1,
   "why": [
    "You only counted the small squares.",
    null,
    "You counted the small squares and the big one, but missed the 2-by-2 squares.",
    "You found the 2-by-2 squares but forgot either the big square or some of the small ones."
   ],
   "explain": "Strategy: count by size. 1-by-1 squares: 9. 2-by-2 squares: 4 (top-left, top-right, bottom-left, bottom-right). 3-by-3: 1. Total: 9 + 4 + 1 = <b>14</b>.",
   "hint": "Sort by size: small, medium (2 by 2) and the whole thing."
  },
  {
   "id": "cp3-058",
   "skill": "COMP.3.GE",
   "standard": "COMP.3.GE.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "A rectangle is made of 3 equal squares in a row. The perimeter of the rectangle is 40 cm. What is the <b>area of the rectangle</b> in square cm? Enter your answer as a number.",
   "answer": "75",
   "explain": "Strategy: count the square sides around the outside. Going around the rectangle you pass 3 + 1 + 3 + 1 = 8 square sides. 8 sides = 40 cm, so each side is 5 cm. Each square has area 25, so the rectangle has area 3 × 25 = <b>75</b> square cm.",
   "hint": "How many square sides make up the outside of the rectangle?"
  },
  {
   "id": "cp3-059",
   "skill": "COMP.3.GE",
   "standard": "COMP.3.GE.1",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Four identical rectangles, each 7 cm by 3 cm, are arranged to make a big square with a square hole in the middle (shaded). What is the area of the hole, in square cm?<br><svg viewBox='0 0 110 110' width='150' xmlns='http://www.w3.org/2000/svg' stroke='black' stroke-width='2' fill='white' font-family='sans-serif' font-size='10' text-anchor='middle'><rect x='5' y='5' width='70' height='30'/><rect x='75' y='5' width='30' height='70'/><rect x='35' y='75' width='70' height='30'/><rect x='5' y='35' width='30' height='70'/><rect x='35' y='35' width='40' height='40' fill='#ddd'/><text x='40' y='24' stroke='none' fill='black'>7 by 3</text></svg> Enter your answer as a number.",
   "answer": "16",
   "explain": "Strategy: big minus pieces. Each side of the big square is one long side plus one short side: 7 + 3 = 10 cm, so its area is 100. The four rectangles cover 4 × 21 = 84. The hole is 100 − 84 = <b>16</b> square cm. (Check: the hole's side is 7 − 3 = 4, and 4 × 4 = 16 ✓.)",
   "hint": "How long is a side of the big square?"
  },
  {
   "id": "cp3-060",
   "skill": "COMP.3.GE",
   "standard": "COMP.3.GE.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Points A, B, C and D are on a line in that order. AC = 10 cm, BD = 12 cm and AD = 17 cm. How long is BC, in cm? Enter your answer as a number.",
   "answer": "5",
   "explain": "Strategy: find the overlap. AC and BD together cover the whole segment AD, but BC is covered twice. So AC + BD = AD + BC: 10 + 12 = 17 + BC, and BC = 22 − 17 = <b>5</b> cm.",
   "hint": "Draw AC and BD as two bars. Which part do they share?"
  },
  {
   "id": "cp3-061",
   "skill": "COMP.3.PA",
   "standard": "COMP.3.PA.1",
   "difficulty": 1,
   "type": "numeric",
   "stem": "Ruby repeats this pattern of shapes: ★ ● ▲ ■ ★ ● ▲ ■ ... How many ▲ are in the first 30 shapes? Enter your answer as a number.",
   "answer": "7",
   "explain": "Strategy: count full cycles. Each cycle has 4 shapes with one ▲. 30 = 7 × 4 + 2, so there are 7 full cycles (7 triangles) and then ★ ● (no triangle). The answer is <b>7</b>.",
   "hint": "How many full groups of 4 fit into 30? What is left over?"
  },
  {
   "id": "cp3-062",
   "skill": "COMP.3.PA",
   "standard": "COMP.3.PA.2",
   "difficulty": 1,
   "type": "numeric",
   "stem": "What is the 7th number in this pattern? <b>2, 5, 8, 11, …</b> Enter your answer as a number.",
   "answer": "20",
   "explain": "Strategy: find the rule. Add 3 each time: 2, 5, 8, 11, 14, 17, <b>20</b>. (From the 1st to the 7th number there are 6 jumps of 3: 2 + 18 = 20.)",
   "hint": "What do you add to get from one number to the next?"
  },
  {
   "id": "cp3-063",
   "skill": "COMP.3.PA",
   "standard": "COMP.3.PA.1",
   "difficulty": 1,
   "type": "mc",
   "stem": "The 3rd day of a month is a Tuesday. What day of the week is the 26th day of that month?",
   "choices": [
    "Thursday",
    "Wednesday",
    "Friday",
    "Tuesday"
   ],
   "answer": 0,
   "why": [
    null,
    "You may have counted 22 days instead of 23. 26 − 3 = 23.",
    "You may have counted 24 days. Count again from the 3rd to the 26th.",
    "That would be true for the 24th, which is exactly 21 days (3 weeks) later."
   ],
   "explain": "Strategy: jump by weeks. Every 7 days is the same weekday: the 3rd, 10th, 17th and 24th are Tuesdays. The 25th is Wednesday and the 26th is <b>Thursday</b>.",
   "hint": "Add 7 again and again: 3, 10, 17, ... Which of these is closest to 26?"
  },
  {
   "id": "cp3-064",
   "skill": "COMP.3.PA",
   "standard": "COMP.3.PA.1",
   "difficulty": 2,
   "type": "mc",
   "stem": "Today is Monday. What day of the week will it be 100 days from today?",
   "choices": [
    "Tuesday",
    "Thursday",
    "Monday",
    "Wednesday"
   ],
   "answer": 3,
   "why": [
    "You may have found a remainder of 1. 100 ÷ 7 = 14 remainder 2.",
    "You may have found a remainder of 3. 100 ÷ 7 = 14 remainder 2, so move 2 days ahead.",
    "100 is not a multiple of 7, so it won't land on Monday again.",
    null
   ],
   "explain": "Strategy: weeks repeat. 100 = 14 × 7 + 2. After 14 full weeks (98 days) it is Monday again. 2 more days gives <b>Wednesday</b>.",
   "hint": "How many full weeks are in 100 days? How many days are left over?"
  },
  {
   "id": "cp3-065",
   "skill": "COMP.3.PA",
   "standard": "COMP.3.PA.3",
   "difficulty": 2,
   "type": "numeric",
   "stem": "Toothpicks make squares in a row. 1 square uses 4 toothpicks, 2 squares use 7, and 3 squares use 10. How many toothpicks are needed for <b>10</b> squares in a row? Enter your answer as a number.",
   "answer": "31",
   "explain": "Strategy: find what each new square adds. Each new square shares one side with the one before, so it adds 3 toothpicks. 10 squares: 4 + 9 × 3 = <b>31</b>.",
   "hint": "How many more toothpicks does each new square need?"
  },
  {
   "id": "cp3-066",
   "skill": "COMP.3.PA",
   "standard": "COMP.3.PA.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "In this pattern, each number is the sum of the two before it: <b>1, 1, 2, 3, 5, 8, …</b> What is the 10th number? Enter your answer as a number.",
   "answer": "55",
   "explain": "Strategy: keep going with the rule. 1, 1, 2, 3, 5, 8, 13, 21, 34, <b>55</b>. (8 + 13 = 21, 13 + 21 = 34, 21 + 34 = 55.)",
   "hint": "Add the last two numbers to get the next one. Count carefully to the 10th."
  },
  {
   "id": "cp3-067",
   "skill": "COMP.3.PA",
   "standard": "COMP.3.PA.1",
   "difficulty": 2,
   "type": "numeric",
   "stem": "A necklace repeats 2 red beads then 3 blue beads: red, red, blue, blue, blue, red, red, ... How many <b>blue</b> beads are in the first 23 beads? Enter your answer as a number.",
   "answer": "13",
   "explain": "Strategy: count full cycles. Each cycle has 5 beads (3 blue). 23 = 4 × 5 + 3, so 4 full cycles give 12 blue. The 3 leftover beads are red, red, blue: 1 more. Total: <b>13</b>.",
   "hint": "How many full groups of 5 are in 23? Then look at the leftover beads."
  },
  {
   "id": "cp3-068",
   "skill": "COMP.3.PA",
   "standard": "COMP.3.PA.2",
   "difficulty": 2,
   "type": "numeric",
   "stem": "What is the 8th number in this pattern? <b>1, 4, 9, 16, 25, …</b> Enter your answer as a number.",
   "answer": "64",
   "explain": "Strategy: look for a rule. 1 = 1 × 1, 4 = 2 × 2, 9 = 3 × 3, ... The 8th number is 8 × 8 = <b>64</b>. (Also: the jumps are 3, 5, 7, 9, ... the odd numbers.)",
   "hint": "Look at 1, 4, 9: what number times itself gives each?"
  },
  {
   "id": "cp3-069",
   "skill": "COMP.3.PA",
   "standard": "COMP.3.PA.2",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Write the counting numbers one after another with no spaces: <b>123456789101112131415…</b> What is the 25th digit? Enter your answer as a number.",
   "answer": "7",
   "explain": "Strategy: count digits in groups. 1–9 use 9 digits. We need 25 − 9 = 16 more digits from 2-digit numbers, and 16 ÷ 2 = 8 numbers: 10, 11, 12, 13, 14, 15, 16, 17. The 25th digit is the last digit of 17, which is <b>7</b>.",
   "hint": "How many digits do 1 through 9 use? Then each number after that uses 2 digits."
  },
  {
   "id": "cp3-070",
   "skill": "COMP.3.PA",
   "standard": "COMP.3.PA.3",
   "difficulty": 3,
   "type": "numeric",
   "stem": "Numbers are arranged in rows:<br>Row 1: 1<br>Row 2: 2 3<br>Row 3: 4 5 6<br>Row 4: 7 8 9 10<br>…<br>What is the <b>first</b> number in Row 10? Enter your answer as a number.",
   "answer": "46",
   "explain": "Strategy: count how many numbers come before. Rows 1 to 9 hold 1 + 2 + … + 9 = 45 numbers. So Row 10 starts with <b>46</b>.",
   "hint": "Each row has one more number than the row before. How many numbers are in rows 1 through 9?"
  }
 ]
});
