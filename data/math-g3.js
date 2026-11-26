KIDS_BANK.register({
  "subject": "math",
  "grade": 3,
  "skills": [
    {
      "id": "MA.3.NSO.1",
      "strand": "Number Sense & Operations",
      "name": "Place value to 10,000",
      "desc": "Read, write, compose and decompose four-digit numbers; plot, compare and order them; round to the nearest 10 or 100."
    },
    {
      "id": "MA.3.NSO.2",
      "strand": "Number Sense & Operations",
      "name": "Add, subtract, multiply, divide",
      "desc": "Add and subtract multi-digit whole numbers; multiply and divide within 144; multiply a one-digit number by a multiple of 10 or 100."
    },
    {
      "id": "MA.3.FR.1",
      "strand": "Fractions",
      "name": "Understand fractions",
      "desc": "Represent unit fractions and fractions (including greater than one) as sums of unit fractions; read and write fractions in word form."
    },
    {
      "id": "MA.3.FR.2",
      "strand": "Fractions",
      "name": "Compare & equivalent fractions",
      "desc": "Plot, order and compare fractions with the same numerator or the same denominator; identify equivalent fractions."
    },
    {
      "id": "MA.3.AR.1",
      "strand": "Algebraic Reasoning",
      "name": "Word problems & properties",
      "desc": "Use the distributive and associative properties to multiply, and solve one- and two-step real-world problems with all four operations."
    },
    {
      "id": "MA.3.AR.2",
      "strand": "Algebraic Reasoning",
      "name": "Equations: multiply & divide",
      "desc": "Restate division as a missing factor problem, decide if equations are true or false, and find the unknown number in multiplication and division equations."
    },
    {
      "id": "MA.3.AR.3",
      "strand": "Algebraic Reasoning",
      "name": "Odd, even & number patterns",
      "desc": "Decide if a number is even or odd, decide if a number is a multiple of a one-digit number, and extend numerical patterns."
    },
    {
      "id": "MA.3.M.1",
      "strand": "Measurement",
      "name": "Measure length, mass & volume",
      "desc": "Measure length, temperature, liquid volume and mass with the right tools and units, and solve word problems with measurements."
    },
    {
      "id": "MA.3.M.2",
      "strand": "Measurement",
      "name": "Time & elapsed time",
      "desc": "Tell time to the nearest minute using a.m. and p.m., and solve one- and two-step elapsed time problems."
    },
    {
      "id": "MA.3.GR.1",
      "strand": "Geometric Reasoning",
      "name": "Lines, quadrilaterals, symmetry",
      "desc": "Describe points, lines, segments, rays, and parallel or perpendicular lines; classify quadrilaterals; find lines of symmetry."
    },
    {
      "id": "MA.3.GR.2",
      "strand": "Geometric Reasoning",
      "name": "Area & perimeter",
      "desc": "Find area by tiling and multiplying, and solve perimeter and area problems for rectangles and shapes made of rectangles."
    },
    {
      "id": "MA.3.DP.1",
      "strand": "Data & Probability",
      "name": "Graphs & data",
      "desc": "Collect and represent data in tables, scaled pictographs, scaled bar graphs and line plots, and use them to answer questions."
    }
  ],
  "lessons": [
    {
      "skill": "MA.3.NSO.1",
      "title": "Place Value Power",
      "bigIdea": "Where a digit sits tells you how much it is worth: ones, tens, hundreds, or thousands.",
      "html": "<p>Every digit in a number has a job, and its <b>place</b> tells you how much it is worth. In 4,682, the 4 means 4 thousands (4,000), the 6 means 6 hundreds (600), the 8 means 8 tens (80), and the 2 means 2 ones.</p><p>You can break numbers apart in different ways. 5,280 is 5 thousands + 2 hundreds + 8 tens, but it is also 52 hundreds + 8 tens, or 528 tens. Same amount, different groups!</p><p><b>Comparing:</b> Line up the places and start at the <b>biggest</b> place. The first place where the digits are different decides which number is greater.</p><p><b>Rounding:</b> To round to the nearest hundred, find the two hundreds your number is between. Look at the tens digit. If it is 5 or more, round up. If it is 4 or less, round down.</p><div class='callout'>Common mistakes: comparing the ones digits first, forgetting that a 0 still holds a place (3,059 is not 359), and rounding to the wrong place.</div>",
      "example": {
        "problem": "Round 746 to the nearest hundred.",
        "steps": [
          "746 is between 700 and 800.",
          "Look at the tens digit: it is 4.",
          "4 is less than 5, so round down.",
          "746 rounds to 700."
        ],
        "answer": "700"
      },
      "tips": [
        "Compare from the LEFT (biggest place) first.",
        "Use 0 to hold an empty place.",
        "When rounding, look one place to the right of the place you are rounding to."
      ]
    },
    {
      "skill": "MA.3.NSO.2",
      "title": "Adding, Subtracting and Multiplying Big Numbers",
      "bigIdea": "Line up places to add and subtract, and use facts you know to multiply by tens and hundreds.",
      "html": "<p>When you add or subtract big numbers, line up the ones, tens, hundreds, and thousands. Work from the <b>ones place</b> to the left.</p><ul><li><b>Adding:</b> If a place adds to 10 or more, regroup 10 of them into 1 of the next place.</li><li><b>Subtracting:</b> If the top digit is too small, regroup 1 from the next place to the left. Remember to make that place 1 less!</li></ul><p><b>Multiplying by tens:</b> 4 × 60 means 4 groups of 6 tens. 4 × 6 = 24, so 4 × 6 tens = 24 tens = 240. In the same way, 3 × 500 = 3 × 5 hundreds = 15 hundreds = 1,500.</p><p>Multiplication facts up to 12 × 12 are your tools. If you forget one, use a fact you know: 7 × 8 is 7 × 4 doubled, so 28 + 28 = 56.</p><div class='callout'>Common mistakes: subtracting the smaller digit from the bigger one in each place (that is not allowed!), forgetting to reduce a place after regrouping, and adding extra zeros when multiplying by tens.</div><p>Check your work: for subtraction, add your answer back to the number you took away.</p>",
      "example": {
        "problem": "5,003 − 1,476 = ?",
        "steps": [
          "There are no tens or hundreds to regroup from, so regroup 1 thousand: 5,003 becomes 4 thousands, 9 hundreds, 9 tens, 13 ones.",
          "13 − 6 = 7 ones; 9 − 7 = 2 tens; 9 − 4 = 5 hundreds; 4 − 1 = 3 thousands.",
          "Check: 3,527 + 1,476 = 5,003."
        ],
        "answer": "3,527"
      },
      "tips": [
        "Always start in the ones place.",
        "Check subtraction by adding.",
        "7 × 90 is 7 × 9 tens = 63 tens = 630."
      ]
    },
    {
      "skill": "MA.3.FR.1",
      "title": "What Is a Fraction?",
      "bigIdea": "A fraction names equal parts of a whole: the bottom number says how many equal parts, the top number says how many parts you have.",
      "html": "<p>Imagine a pizza cut into 8 <b>equal</b> slices. One slice is {{1/8}} of the pizza. A fraction with 1 on top, like {{1/8}}, is called a <b>unit fraction</b>.</p><ul><li>The <b>denominator</b> (bottom) tells how many equal parts make one whole.</li><li>The <b>numerator</b> (top) tells how many of those parts you are counting.</li></ul><p>Any fraction is a bunch of unit fractions added together. {{3/4}} is {{1/4}} + {{1/4}} + {{1/4}}. If you keep adding fourths, you can pass one whole: {{5/4}} is five fourths, which is more than 1.</p><p>We read {{3/4}} as <b>three-fourths</b> and {{5/3}} as <b>five-thirds</b>.</p><div class='callout'>The parts MUST be equal! If a sandwich is cut into 4 pieces of different sizes, the pieces are not fourths.</div><p>Common mistakes: flipping the top and bottom numbers, counting the parts that are not shaded, or forgetting that the parts have to be the same size.</p>",
      "example": {
        "problem": "A muffin recipe uses {{1/4}} cup of flour. Lena makes 7 batches. How much flour does she use?",
        "steps": [
          "Each batch is one fourth of a cup.",
          "7 batches means 7 fourths: {{1/4}} added 7 times.",
          "7 fourths is written {{7/4}}."
        ],
        "answer": "{{7/4}} cups"
      },
      "tips": [
        "Bottom number = how many equal parts in the whole.",
        "Top number = how many parts you are talking about.",
        "Check that the parts are equal before naming a fraction."
      ]
    },
    {
      "skill": "MA.3.FR.2",
      "title": "Comparing Fractions and Finding Equal Ones",
      "bigIdea": "Compare fractions by thinking about the size of the pieces and how many pieces there are.",
      "html": "<p><b>Same denominator:</b> The pieces are the same size, so compare how many pieces. {{5/8}} &gt; {{3/8}} because 5 eighths is more than 3 eighths.</p><p><b>Same numerator:</b> You have the same number of pieces, so compare the SIZE of the pieces. The bigger the denominator, the smaller each piece! A cake cut into 8 pieces has smaller slices than the same cake cut into 4. So {{1/8}} &lt; {{1/4}} and {{2/8}} &lt; {{2/4}}.</p><div class='callout'>Big mistake: thinking {{1/8}} is bigger than {{1/4}} because 8 is bigger than 4. More pieces means SMALLER pieces. Only compare fractions of the same-size whole.</div><p><b>Number lines:</b> The denominator tells how many equal jumps make 1 whole. The numerator tells how many jumps from 0. Keep counting past 1: on a line marked in fourths, {{4/4}} = 1 and {{6/4}} is 2 jumps past 1. Do not use the total number of jumps on the whole line as the denominator!</p><p><b>Equivalent fractions</b> name the same amount and land on the same point. {{1/2}} = {{2/4}} = {{3/6}} = {{4/8}}. Why? If you cut every piece into 2 equal smaller pieces, there are twice as many pieces in the whole and twice as many shaded, but the shaded amount does not change: {{3/4}} = {{6/8}}. It works backward too: put sixths together in pairs and {{4/6}} = {{2/3}}.</p><p>Whole numbers can be fractions: {{3/3}} = 1 and {{6/2}} = 3.</p><div class='callout'>Mistake to avoid: adding the same number to the top and bottom. {{2/3}} is NOT equal to {{4/5}}. You must split (or group) every piece evenly.</div>",
      "example": {
        "problem": "Order {{2/3}}, {{2/8}}, {{2/4}} from least to greatest.",
        "steps": [
          "All numerators are 2, so compare the piece sizes.",
          "Eighths are the smallest pieces, then fourths, then thirds.",
          "Least to greatest: {{2/8}}, {{2/4}}, {{2/3}}."
        ],
        "answer": "{{2/8}}, {{2/4}}, {{2/3}}"
      },
      "tips": [
        "Same bottom? Compare the tops.",
        "Same top? The smaller bottom number means bigger pieces.",
        "Equivalent fractions sit at the same spot on a number line.",
        "Explain equivalence by splitting or grouping pieces, never by adding."
      ]
    },
    {
      "skill": "MA.3.AR.1",
      "title": "Solving Word Problems and Breaking Apart Facts",
      "bigIdea": "Figure out what the story is doing (joining, separating, equal groups, or sharing), then pick the operation that matches.",
      "html": "<p>Word problems tell a story. Ask yourself: what is happening?</p><ul><li><b>Joining</b> things together? Add.</li><li><b>Taking away</b> or finding a difference? Subtract.</li><li><b>Equal groups</b>? Multiply.</li><li><b>Sharing equally</b> or making equal groups from a total? Divide.</li></ul><p>A <b>two-step</b> problem needs two operations. Solve the first step, then use that answer in the second step. Always ask: did I answer the question that was asked?</p><p><b>Breaking apart (distributive property):</b> 7 × 6 is hard? Break 6 into 5 + 1. Then 7 × 6 = (7 × 5) + (7 × 1) = 35 + 7 = 42.</p><p><b>Grouping (associative property):</b> When you multiply three numbers, you can multiply any two first. 2 × 4 × 5 = 2 × (4 × 5) = 2 × 20 = 40, or (2 × 5) × 4 = 10 × 4 = 40.</p><div class='callout'>Common mistakes: grabbing all the numbers and adding them, stopping after step one, and breaking apart a number but only multiplying one of the parts.</div>",
      "example": {
        "problem": "Theo has 48 baseball cards. He makes 6 equal piles, then gives away 2 piles. How many cards does he have left?",
        "steps": [
          "Step 1: 48 ÷ 6 = 8 cards in each pile.",
          "Step 2: He keeps 6 − 2 = 4 piles.",
          "4 × 8 = 32 cards."
        ],
        "answer": "32 cards"
      },
      "tips": [
        "Underline the question before you start.",
        "Two-step problems: answer the hidden question first.",
        "When you break a number apart, multiply BOTH parts."
      ]
    },
    {
      "skill": "MA.3.AR.2",
      "title": "Multiplication and Division Equations",
      "bigIdea": "The equal sign means both sides have the same value, and every division fact has a matching multiplication fact.",
      "html": "<p>Multiplication and division are a family. If 6 × 9 = 54, then 54 ÷ 6 = 9 and 54 ÷ 9 = 6. So to solve 54 ÷ 6, ask: <b>6 times what equals 54?</b></p><p>The equal sign (=) does not mean \"the answer is next.\" It means <b>the same as</b>. Both sides must balance like a scale. So 4 × 6 = 3 × 8 is TRUE, because both sides equal 24.</p><p><b>Finding a missing number:</b></p><ul><li>5 × □ = 40: think 5 times what is 40? □ = 8.</li><li>□ ÷ 7 = 6: the missing number is the total, so multiply: 7 × 6 = 42.</li><li>6 × □ = 3 × 12: first find the right side, 36. Then 6 × □ = 36, so □ = 6.</li></ul><div class='callout'>To check if an equation is true, find the value of EACH side, then see if they match.</div><p>Common mistakes: writing the product in the box instead of the missing factor, and thinking the number right after = must be the answer to the left side.</p>",
      "example": {
        "problem": "48 ÷ □ = 24 ÷ 3",
        "steps": [
          "Find the right side: 24 ÷ 3 = 8.",
          "Now solve 48 ÷ □ = 8.",
          "Think: 8 times what is 48? 8 × 6 = 48.",
          "□ = 6."
        ],
        "answer": "6"
      },
      "tips": [
        "Turn division into a missing-factor question.",
        "Equal sign = both sides balance.",
        "Plug your answer back in to check."
      ]
    },
    {
      "skill": "MA.3.AR.3",
      "title": "Odd, Even, Multiples and Patterns",
      "bigIdea": "Look at the ones digit to tell odd from even, and find the rule to keep a pattern going.",
      "html": "<p><b>Even numbers</b> make pairs with none left over and end in 0, 2, 4, 6, or 8. <b>Odd numbers</b> have one left over and end in 1, 3, 5, 7, or 9. Only the ones digit matters. Odd + odd is always even, because the two leftovers make a new pair.</p><p><b>Multiples:</b> 54 is a multiple of 6 because 6 × 9 = 54. Ending in 6 is not enough (46 is not a multiple of 6).</p><p><b>Patterns:</b> Find the rule by checking how you get from each number to the next. Test the rule on EVERY pair, not just the first one. 4, 8, 12, 16 looks like \"times 2\" at first, but 8 × 2 = 16, not 12. The rule is add 4.</p><ul><li><b>Two-step rules</b> like \"multiply by 2, then subtract 1\" use both steps every time: 3, 5, 9, 17, ...</li><li><b>Finding the 9th number:</b> Number your terms. If you start at 12 and add 3, the 9th number comes after 8 jumps of 3: 12 + 24 = 36.</li><li><b>Spotting errors:</b> Check each step. The numbers after a mistake may follow the rule from the wrong number, so find the FIRST mistake.</li></ul><p>Patterns have features you can use. Counting back by 5 from 50 always gives numbers that end in 0 or 5, so 12 can never appear.</p><div class='callout'>Common mistakes: checking only the first step, counting the starting number as a jump (the 9th number has only 8 jumps), and doing only one step of a two-step rule.</div>",
      "example": {
        "problem": "Start at 3 and add 4 each time. What is the 6th number?",
        "steps": [
          "1st: 3",
          "2nd: 7, 3rd: 11, 4th: 15",
          "5th: 19, 6th: 23"
        ],
        "answer": "23"
      },
      "tips": [
        "Only the ones digit decides odd or even.",
        "Test a pattern rule on every pair of numbers.",
        "The nth number has n − 1 jumps after the first number.",
        "Find the FIRST number that breaks the rule."
      ]
    },
    {
      "skill": "MA.3.M.1",
      "title": "Measuring Length, Mass and Liquid Volume",
      "bigIdea": "Choose the right tool and unit, measure carefully from zero, then use the four operations to solve measurement problems.",
      "html": "<p>Different things need different units:</p><ul><li><b>Length:</b> inches, feet, centimeters, meters (use a ruler).</li><li><b>Mass:</b> grams for light things like a paper clip, kilograms for heavy things like a watermelon (use a scale).</li><li><b>Liquid volume:</b> milliliters for a little bit, like a spoonful of medicine, liters for a lot, like a fish tank.</li><li><b>Temperature:</b> degrees on a thermometer.</li></ul><p><b>Measuring length:</b> Each inch on a ruler can be split into 4 quarter inches. If an object does not start at 0, subtract! A crayon from 1 inch to {{4 1/2}} inches is {{3 1/2}} inches long.</p><p><b>Word problems:</b> Measurements work just like numbers. If 3 boxes each have a mass of 8 kilograms, the total is 3 × 8 = 24 kilograms. If a ribbon is 72 cm and you cut 8 equal pieces, each is 72 ÷ 8 = 9 cm.</p><div class='callout'>Common mistakes: reading only the end of the object when it does not start at 0, and mixing up mass units (grams, kilograms) with volume units (milliliters, liters).</div>",
      "example": {
        "problem": "A 72 cm ribbon is cut into 8 equal pieces. Nia uses 3 pieces. How many centimeters does she use?",
        "steps": [
          "Each piece: 72 ÷ 8 = 9 cm.",
          "3 pieces: 3 × 9 = 27 cm."
        ],
        "answer": "27 cm"
      },
      "tips": [
        "Line up the end of the object with 0 when you can.",
        "Light thing: grams. Heavy thing: kilograms.",
        "Small amount of liquid: milliliters. Large amount: liters."
      ]
    },
    {
      "skill": "MA.3.M.2",
      "title": "Telling Time and Elapsed Time",
      "bigIdea": "Read the hour hand and minute hand carefully, and count forward or back by hours and minutes to find how much time passed.",
      "html": "<p><b>Reading a clock:</b> The short hand shows the hour. If it is <b>between</b> two numbers, use the smaller one (between 3 and 4 means it is 3-something). The long hand shows minutes: each number is 5 minutes, so the 9 means 45 minutes.</p><p><b>a.m. and p.m.:</b> a.m. is from midnight until noon (breakfast time). p.m. is from noon until midnight (afternoon and dinner).</p><p><b>Elapsed time</b> is how much time passes. Use a number line and jump to friendly times:</p><ul><li>4:15 to 5:00 is 45 minutes.</li><li>5:00 to 5:40 is 40 minutes.</li><li>Total: 45 + 40 = 85 minutes.</li></ul><div class='callout'>One hour is 60 minutes, NOT 100! You cannot subtract times like regular numbers. 8:10 minus 45 minutes is not 7:65; jump back 10 minutes to 8:00, then 35 more minutes to 7:25.</div><p>To find a start time, count backward. To find an end time, count forward. Watch for times that cross noon, where a.m. changes to p.m.</p>",
      "example": {
        "problem": "A movie starts at 2:35 p.m. and lasts 1 hour 50 minutes. When does it end?",
        "steps": [
          "Add 1 hour: 3:35 p.m.",
          "Add 25 minutes to get to 4:00 p.m.",
          "25 more minutes (50 − 25): 4:25 p.m."
        ],
        "answer": "4:25 p.m."
      },
      "tips": [
        "Jump to the next o'clock first.",
        "60 minutes = 1 hour.",
        "Check a.m. and p.m. when you cross noon."
      ]
    },
    {
      "skill": "MA.3.GR.1",
      "title": "Lines, Shapes and Symmetry",
      "bigIdea": "Name lines and shapes by their attributes: how they go, whether sides are parallel, and whether angles are right angles.",
      "html": "<p><b>Lines and parts of lines:</b></p><ul><li>A <b>line</b> goes on forever in both directions.</li><li>A <b>ray</b> has one endpoint and goes on forever in one direction.</li><li>A <b>line segment</b> has two endpoints.</li><li><b>Parallel</b> lines never cross. <b>Perpendicular</b> lines cross and make square corners (right angles).</li></ul><p><b>Quadrilaterals</b> have 4 sides. A <b>parallelogram</b> has 2 pairs of parallel sides. A <b>rectangle</b> is a parallelogram with 4 right angles. A <b>rhombus</b> has 4 equal sides. A <b>square</b> has 4 equal sides AND 4 right angles, so a square is a rectangle and a rhombus too! A <b>trapezoid</b> has at least one pair of parallel sides.</p><p><b>Symmetry:</b> A line of symmetry folds a shape into two matching halves. A square has 4 lines of symmetry. A rectangle that is not a square has only 2, because folding on a diagonal does not make the halves match.</p><div class='callout'>Common mistakes: thinking every rhombus is a square (it does not need right angles) and counting diagonals as lines of symmetry in a rectangle.</div>",
      "example": {
        "problem": "How many lines of symmetry does a rectangle that is not a square have?",
        "steps": [
          "Fold top to bottom: the halves match.",
          "Fold left to right: the halves match.",
          "Fold on a diagonal: the corners do not line up.",
          "So there are 2 lines of symmetry."
        ],
        "answer": "2"
      },
      "tips": [
        "Use the most specific name for a shape.",
        "Right angles look like the corner of a sheet of paper.",
        "Imagine folding to test symmetry."
      ]
    },
    {
      "skill": "MA.3.GR.2",
      "title": "Area and Perimeter",
      "bigIdea": "Perimeter is the distance around a shape; area is how many square units cover it.",
      "html": "<p><b>Area</b> is how much space covers a flat shape. We measure it with <b>unit squares</b>. To find area by covering, place same-size squares with <b>no gaps and no overlaps</b>, then count them. Gaps leave space out, and overlaps count the same space twice.</p><p>Units matter: a square inch is bigger than a square centimeter, so 12 square inches is more area than 12 square centimeters.</p><p>For a rectangle, the squares make equal rows, so multiply: <b>area = length × width</b>. A 6 cm by 4 cm rectangle has 4 rows of 6, so its area is 24 square centimeters.</p><p><b>Perimeter</b> is the distance around the edge. Add ALL the sides: 6 + 4 + 6 + 4 = 20 cm.</p><p><b>Missing sides:</b> If the area is 36 square inches and one side is 9 inches, think 9 × □ = 36, so □ = 4. If the perimeter is 26 feet and the length is 8 feet, the two lengths use 16 feet. That leaves 10 feet for the two widths, so each width is 5 feet.</p><p><b>Shapes made of rectangles:</b> Split them into rectangles that do not overlap, find each area, then add.</p><div class='callout'>Area = squares INSIDE (square units). Perimeter = distance AROUND (plain units). Rectangles with the same area can have different perimeters: 2 by 8 and 4 by 4 both have area 16, but their perimeters are 20 and 16. Rectangles with the same perimeter can have different areas, too!</div><p>Common mistakes: multiplying when the question asks for perimeter, adding only two sides, counting squares along the edge instead of inside, and forgetting square units.</p>",
      "example": {
        "problem": "An L-shaped room is made of a 8 ft by 5 ft rectangle and a 3 ft by 4 ft rectangle. What is the area?",
        "steps": [
          "First rectangle: 8 × 5 = 40 square feet.",
          "Second rectangle: 3 × 4 = 12 square feet.",
          "Add: 40 + 12 = 52 square feet."
        ],
        "answer": "52 square feet"
      },
      "tips": [
        "Perimeter: add all sides.",
        "Area: multiply length × width.",
        "Composite shapes: split, find each area, add."
      ]
    },
    {
      "skill": "MA.3.DP.1",
      "title": "Reading Graphs and Tables",
      "bigIdea": "Graphs and tables organize data; read the key and the scale carefully before answering.",
      "html": "<p>Data is information we collect, like votes for a favorite animal. We can show it in a <b>table</b>, a <b>pictograph</b>, a <b>bar graph</b>, or a <b>line plot</b>.</p><ul><li><b>Pictograph:</b> Always read the <b>key</b>. If each ★ = 5 books, then 6 stars means 6 × 5 = 30 books, not 6! Half a picture is half the key.</li><li><b>Bar graph:</b> Read the <b>scale</b>. If it counts by 2, a bar ending halfway between 8 and 10 shows 9.</li><li><b>Line plot:</b> Each X is one piece of data. Count the X's to find how many.</li></ul><p>Questions use key words:</p><ul><li><b>\"How many more / fewer\"</b> means subtract.</li><li><b>\"In all / total\"</b> means add.</li><li><b>\"Most / least\"</b> means find the biggest or smallest.</li></ul><div class='callout'>Common mistakes: counting pictures instead of using the key, reading the wrong row, and adding when the question asks how many more.</div><p>Read the title and labels first so you know what the graph is about.</p>",
      "example": {
        "problem": "Key: each ● = 4 cans. Class A has ●●●●●● and Class B has ●●●● and half a ●. How many more cans did Class A collect?",
        "steps": [
          "Class A: 6 × 4 = 24 cans.",
          "Class B: 4 × 4 = 16, plus half of 4 is 2, so 18 cans.",
          "24 − 18 = 6."
        ],
        "answer": "6 more cans"
      },
      "tips": [
        "Read the key or scale first.",
        "How many more = subtract.",
        "Check your row before you count."
      ]
    }
  ],
  "passages": [],
  "items": [
    {
      "id": "m3-001",
      "skill": "MA.3.NSO.1",
      "standard": "MA.3.NSO.1.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "What is the value of the digit 6 in the number 4,682?",
      "choices": [
        "6",
        "60",
        "600",
        "6,000"
      ],
      "answer": 2,
      "why": [
        "That is just the digit. Its place (hundreds) makes it worth more.",
        "The 6 is in the hundreds place, not the tens place.",
        null,
        "The thousands place is the 4, not the 6."
      ],
      "explain": "In 4,682 the digits are 4 thousands, 6 hundreds, 8 tens, 2 ones. The 6 is in the hundreds place, so it is worth 600.",
      "hint": "Name the place of each digit, starting from the ones on the right."
    },
    {
      "id": "m3-002",
      "skill": "MA.3.NSO.1",
      "standard": "MA.3.NSO.1.1",
      "difficulty": 1,
      "type": "numeric",
      "stem": "Write this number in standard form: 3 thousands + 0 hundreds + 5 tens + 9 ones. Enter your answer as a number.",
      "answer": "3059",
      "explain": "3 thousands = 3,000, 0 hundreds = 0, 5 tens = 50, 9 ones = 9. 3,000 + 50 + 9 = 3,059. The 0 holds the hundreds place.",
      "hint": "Do not skip the hundreds place. Use a 0 to hold it."
    },
    {
      "id": "m3-003",
      "skill": "MA.3.NSO.1",
      "standard": "MA.3.NSO.1.4",
      "difficulty": 2,
      "type": "mc",
      "stem": "Round 746 to the nearest hundred.",
      "choices": [
        "700",
        "750",
        "800",
        "1,000"
      ],
      "answer": 0,
      "why": [
        null,
        "That is rounding to the nearest ten, not the nearest hundred.",
        "The tens digit is 4, which is less than 5, so you round down, not up.",
        "That is rounding to the nearest thousand."
      ],
      "explain": "746 is between 700 and 800. The tens digit is 4, so it is closer to 700. Round down to 700.",
      "hint": "Which two hundreds is 746 between? Look at the tens digit."
    },
    {
      "id": "m3-004",
      "skill": "MA.3.NSO.1",
      "standard": "MA.3.NSO.1.3",
      "difficulty": 2,
      "type": "mc",
      "stem": "Which comparison is true?",
      "choices": [
        "5,309 &gt; 5,390",
        "7,021 &lt; 7,012",
        "4,856 &gt; 4,865",
        "6,104 &lt; 6,140"
      ],
      "answer": 3,
      "why": [
        "The tens digits are 0 and 9, so 5,309 is less than 5,390.",
        "The tens digits are 2 and 1, so 7,021 is greater than 7,012.",
        "The tens digits are 5 and 6, so 4,856 is less than 4,865.",
        null
      ],
      "explain": "In 6,104 and 6,140, the thousands and hundreds match. The tens digits are 0 and 4. 0 tens is less than 4 tens, so 6,104 &lt; 6,140 is true.",
      "hint": "Compare place by place from the left. Stop at the first place where the digits are different."
    },
    {
      "id": "m3-005",
      "skill": "MA.3.NSO.1",
      "standard": "MA.3.NSO.1.2",
      "difficulty": 3,
      "type": "multi",
      "stem": "Which show the same value as 5,280? Select ALL that apply.",
      "choices": [
        "5 thousands + 2 hundreds + 8 tens",
        "52 hundreds + 8 tens",
        "5 thousands + 28 ones",
        "528 tens",
        "5 thousands + 2 hundreds + 8 ones"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "why": [
        null,
        null,
        "28 ones is only 28, so this is 5,028.",
        null,
        "8 ones is not 8 tens. This equals 5,208."
      ],
      "explain": "5,000 + 200 + 80 = 5,280. 52 hundreds = 5,200, plus 80 = 5,280. 528 tens = 5,280. But 5,000 + 28 = 5,028 and 5,000 + 200 + 8 = 5,208.",
      "hint": "Turn each choice into a regular number and compare it to 5,280."
    },
    {
      "id": "m3-006",
      "skill": "MA.3.NSO.1",
      "standard": "MA.3.NSO.1.4",
      "difficulty": 3,
      "type": "numeric",
      "stem": "Mystery number clues:<ul><li>It rounds to 650 when rounded to the nearest ten.</li><li>It rounds to 600 when rounded to the nearest hundred.</li><li>Its ones digit is 7.</li></ul>What is the mystery number? Enter your answer as a number.",
      "answer": "647",
      "explain": "Numbers that round to 650 (nearest ten) are 645 to 654. Of those, only 645 to 649 round to 600 (nearest hundred). The one with a 7 in the ones place is 647.",
      "hint": "List the numbers that round to 650. Which of them round down to 600?"
    },
    {
      "id": "m3-007",
      "skill": "MA.3.NSO.1",
      "standard": "MA.3.NSO.1.3",
      "difficulty": 2,
      "type": "mc",
      "stem": "Order these numbers from least to greatest: 3,407 &nbsp; 3,470 &nbsp; 3,047 &nbsp; 3,740",
      "choices": [
        "3,740; 3,470; 3,407; 3,047",
        "3,470; 3,740; 3,047; 3,407",
        "3,047; 3,407; 3,470; 3,740",
        "3,047; 3,407; 3,740; 3,470"
      ],
      "answer": 2,
      "why": [
        "This is greatest to least. The question asks for least to greatest.",
        "You compared the ones digits first. Start with the biggest place.",
        null,
        "You compared the tens digits before the hundreds. 3,740 has 7 hundreds, so it is greatest."
      ],
      "explain": "All have 3 thousands. Compare hundreds: 0 (3,047), 4 (3,407 and 3,470), 7 (3,740). Between 3,407 and 3,470, compare tens: 0 &lt; 7. Order: 3,047; 3,407; 3,470; 3,740.",
      "hint": "All four have 3 thousands. Look at the hundreds digits next."
    },
    {
      "id": "m3-008",
      "skill": "MA.3.NSO.2",
      "standard": "MA.3.NSO.2.4",
      "difficulty": 1,
      "type": "mc",
      "stem": "What is 7 × 8?",
      "choices": [
        "15",
        "54",
        "56",
        "64"
      ],
      "answer": 2,
      "why": [
        "You added 7 + 8 instead of multiplying.",
        "54 is 6 × 9. Check your fact: 7 × 8 is 7 × 4 doubled.",
        null,
        "64 is 8 × 8. You need 7 groups of 8, not 8 groups."
      ],
      "explain": "7 × 8 = 56. One way: 7 × 4 = 28, and doubling gives 28 + 28 = 56.",
      "hint": "Try 7 × 4 and then double it."
    },
    {
      "id": "m3-009",
      "skill": "MA.3.NSO.2",
      "standard": "MA.3.NSO.2.3",
      "difficulty": 1,
      "type": "mc",
      "stem": "What is 60 × 4?",
      "choices": [
        "24",
        "240",
        "2,400",
        "64"
      ],
      "answer": 1,
      "why": [
        "You found 6 × 4 but forgot that 60 is 6 tens.",
        null,
        "You added too many zeros. 6 tens × 4 = 24 tens = 240.",
        "You wrote the digits 6 and 4 next to each other instead of multiplying."
      ],
      "explain": "60 is 6 tens. 6 tens × 4 = 24 tens, and 24 tens = 240.",
      "hint": "Think of 60 as 6 tens."
    },
    {
      "id": "m3-010",
      "skill": "MA.3.NSO.2",
      "standard": "MA.3.NSO.2.1",
      "difficulty": 2,
      "type": "numeric",
      "stem": "The Florida Aquarium in Tampa had 3,465 visitors on Saturday and 2,878 visitors on Sunday. How many visitors came on both days in all? Enter your answer as a number.",
      "answer": "6343",
      "explain": "3,465 + 2,878: ones 5 + 8 = 13 (write 3, regroup 1); tens 6 + 7 + 1 = 14 (write 4, regroup 1); hundreds 4 + 8 + 1 = 13 (write 3, regroup 1); thousands 3 + 2 + 1 = 6. Total: 6,343.",
      "hint": "Line up the places and add from the ones. Remember to regroup."
    },
    {
      "id": "m3-011",
      "skill": "MA.3.NSO.2",
      "standard": "MA.3.NSO.2.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "What is 5,003 − 1,476?",
      "choices": [
        "4,473",
        "6,479",
        "3,527",
        "4,527"
      ],
      "answer": 2,
      "why": [
        "You subtracted the smaller digit from the larger digit in each place. You must regroup instead.",
        "You added instead of subtracting.",
        null,
        "You regrouped but forgot to take 1 away from the thousands place."
      ],
      "explain": "Regroup 5,003 as 4 thousands, 9 hundreds, 9 tens, 13 ones. 13 − 6 = 7, 9 − 7 = 2, 9 − 4 = 5, 4 − 1 = 3. The answer is 3,527. Check: 3,527 + 1,476 = 5,003.",
      "hint": "You need to regroup across the zeros. Check by adding your answer to 1,476."
    },
    {
      "id": "m3-012",
      "skill": "MA.3.NSO.2",
      "standard": "MA.3.NSO.2.2",
      "difficulty": 2,
      "type": "multi",
      "stem": "Which expressions are equal to 24? Select ALL that apply.",
      "choices": [
        "3 × 8",
        "5 × 5",
        "2 × 12",
        "4 × 7",
        "6 × 4"
      ],
      "answer": [
        0,
        2,
        4
      ],
      "why": [
        null,
        "5 × 5 = 25, not 24.",
        null,
        "4 × 7 = 28, not 24.",
        null
      ],
      "explain": "3 × 8 = 24, 2 × 12 = 24, and 6 × 4 = 24. But 5 × 5 = 25 and 4 × 7 = 28.",
      "hint": "Find the product of each one. You can skip count to check."
    },
    {
      "id": "m3-013",
      "skill": "MA.3.NSO.2",
      "standard": "MA.3.NSO.2.3",
      "difficulty": 3,
      "type": "mc",
      "stem": "Maria says 7 × 90 = 6,300 because 7 × 9 = 63 and she adds two zeros. Which statement is correct?",
      "choices": [
        "Maria is right.",
        "Maria is wrong. 7 × 90 = 63 tens, which is 630.",
        "Maria is wrong. 7 × 90 = 97.",
        "Maria is wrong. 7 × 90 = 63."
      ],
      "answer": 1,
      "why": [
        "90 has only one zero. 7 × 90 is 7 groups of 9 tens, which is 63 tens, not 63 hundreds.",
        null,
        "97 comes from writing 9 and 7 side by side. That is not multiplying.",
        "63 is 7 × 9. 90 is 9 tens, so the answer is 63 tens."
      ],
      "explain": "90 = 9 tens. 7 × 9 tens = 63 tens = 630. Maria added one zero too many.",
      "hint": "How many tens are in 90?"
    },
    {
      "id": "m3-014",
      "skill": "MA.3.NSO.2",
      "standard": "MA.3.NSO.2.1",
      "difficulty": 3,
      "type": "numeric",
      "stem": "A school library had 4,250 books. It gave away 1,385 old books and then bought 960 new books. How many books does the library have now? Enter your answer as a number.",
      "answer": "3825",
      "explain": "Step 1: 4,250 − 1,385 = 2,865. Step 2: 2,865 + 960 = 3,825. The library has 3,825 books.",
      "hint": "First subtract the books given away. Then add the new books."
    },
    {
      "id": "m3-015",
      "skill": "MA.3.FR.1",
      "standard": "MA.3.FR.1.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "A pizza is cut into 8 equal slices. What fraction of the pizza is one slice?",
      "choices": [
        "{{1/8}}",
        "{{8/1}}",
        "{{1/7}}",
        "{{7/8}}"
      ],
      "answer": 0,
      "why": [
        null,
        "You flipped the fraction. The 8 equal parts go on the bottom.",
        "There are 8 equal slices, not 7.",
        "{{7/8}} is the rest of the pizza after one slice is taken, not one slice."
      ],
      "explain": "The whole pizza has 8 equal parts, so the denominator is 8. One slice is 1 part, so it is {{1/8}}.",
      "hint": "How many equal parts make the whole pizza?"
    },
    {
      "id": "m3-016",
      "skill": "MA.3.FR.1",
      "standard": "MA.3.FR.1.3",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which is the word form of {{3/4}}?",
      "choices": [
        "four-thirds",
        "three-fourths",
        "thirty-four",
        "one-fourth"
      ],
      "answer": 1,
      "why": [
        "You read the fraction upside down. The top number comes first.",
        null,
        "A fraction is not a two-digit number.",
        "One-fourth is {{1/4}}. This fraction has 3 fourths."
      ],
      "explain": "Read the numerator first, then the name of the parts: 3 fourths, written three-fourths.",
      "hint": "Say the top number, then the size of the pieces."
    },
    {
      "id": "m3-017",
      "skill": "MA.3.FR.1",
      "standard": "MA.3.FR.1.2",
      "difficulty": 2,
      "type": "numeric",
      "stem": "{{1/6}} + {{1/6}} + {{1/6}} + {{1/6}} + {{1/6}} = ? Enter your answer as a fraction.",
      "answer": "5/6",
      "explain": "You are adding 5 sixths. 5 sixths is {{5/6}}. The size of the pieces (sixths) stays the same.",
      "hint": "Count how many sixths there are. Do not add the bottom numbers."
    },
    {
      "id": "m3-018",
      "skill": "MA.3.FR.1",
      "standard": "MA.3.FR.1.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Jamal cut a sandwich into 4 pieces. Two pieces are big and two pieces are small. Is each piece {{1/4}} of the sandwich?",
      "choices": [
        "Yes, because there are 4 pieces.",
        "No, because the pieces are not equal, so they are not fourths.",
        "Yes, because 2 + 2 = 4.",
        "No, because each piece is {{1/2}} of the sandwich."
      ],
      "answer": 1,
      "why": [
        "Having 4 pieces is not enough. Fourths must be 4 EQUAL parts.",
        null,
        "Counting pieces does not matter if the pieces are different sizes.",
        "There are 4 pieces, not 2, and they are not equal halves."
      ],
      "explain": "A fraction like {{1/4}} means one of 4 EQUAL parts. Jamal's pieces are different sizes, so they are not fourths.",
      "hint": "What must be true about the parts in a fraction?"
    },
    {
      "id": "m3-019",
      "skill": "MA.3.FR.1",
      "standard": "MA.3.FR.1.2",
      "difficulty": 2,
      "type": "multi",
      "stem": "Which are equal to {{5/3}}? Select ALL that apply.",
      "choices": [
        "{{1/3}} + {{1/3}} + {{1/3}} + {{1/3}} + {{1/3}}",
        "5 copies of {{1/3}}",
        "five-thirds",
        "{{1/5}} + {{1/5}} + {{1/5}}",
        "three-fifths"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "why": [
        null,
        null,
        null,
        "This is 3 fifths, or {{3/5}}. The pieces are fifths, not thirds.",
        "Three-fifths is {{3/5}}. You switched the top and bottom numbers."
      ],
      "explain": "{{5/3}} means 5 parts that are each {{1/3}}. That is {{1/3}} added 5 times, 5 copies of {{1/3}}, or five-thirds in words.",
      "hint": "{{5/3}} is made of how many unit fractions? What size is each one?"
    },
    {
      "id": "m3-020",
      "skill": "MA.3.FR.1",
      "standard": "MA.3.FR.1.2",
      "difficulty": 3,
      "type": "numeric",
      "stem": "Lena uses {{1/4}} cup of flour for each batch of muffins. She makes 7 batches. How many cups of flour does she use in all? Enter your answer as a fraction.",
      "answer": "7/4",
      "explain": "Each batch uses one fourth. 7 batches means {{1/4}} added 7 times, which is 7 fourths, or {{7/4}} cups. (That is the same as {{1 3/4}} cups.)",
      "hint": "Count the fourths. Can a fraction be more than one whole?"
    },
    {
      "id": "m3-021",
      "skill": "MA.3.FR.1",
      "standard": "MA.3.FR.1.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "A garden is divided into 6 equal sections. Ana plants tomatoes in 4 sections and beans in 1 section. What fraction of the garden is NOT planted?",
      "choices": [
        "{{5/6}}",
        "{{1/6}}",
        "{{4/6}}",
        "{{1/5}}"
      ],
      "answer": 1,
      "why": [
        "{{5/6}} is the part that IS planted. The question asks what is not planted.",
        null,
        "{{4/6}} is only the tomato part.",
        "The whole has 6 equal sections, so the denominator is 6, not 5."
      ],
      "explain": "4 + 1 = 5 sections are planted. 6 − 5 = 1 section is not planted. 1 of 6 equal sections is {{1/6}}.",
      "hint": "First find how many sections are planted."
    },
    {
      "id": "m3-022",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which symbol makes this true? &nbsp; {{3/8}} ___ {{5/8}}",
      "choices": [
        "&lt;",
        "&gt;",
        "=",
        "You cannot compare them."
      ],
      "answer": 0,
      "why": [
        null,
        "3 eighths is fewer pieces than 5 eighths, so it is smaller.",
        "They have different numerators, so they are not equal.",
        "They have the same denominator, so you can compare the numerators."
      ],
      "explain": "Both fractions are eighths, so the pieces are the same size. 3 pieces is less than 5 pieces, so {{3/8}} &lt; {{5/8}}.",
      "hint": "The pieces are the same size. Which has more pieces?"
    },
    {
      "id": "m3-023",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which fraction is equivalent to {{1/2}}?",
      "choices": [
        "{{1/4}}",
        "{{2/3}}",
        "{{3/6}}",
        "{{2/1}}"
      ],
      "answer": 2,
      "why": [
        "{{1/4}} is smaller than {{1/2}}. Fourths are smaller pieces.",
        "{{2/3}} is more than {{1/2}}. Half of 3 thirds is not 2 thirds.",
        null,
        "{{2/1}} means 2 wholes."
      ],
      "explain": "3 is half of 6, so {{3/6}} is half of the whole. {{3/6}} = {{1/2}}.",
      "hint": "Which fraction has a top number that is half of the bottom number?"
    },
    {
      "id": "m3-024",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Ben says {{1/8}} is greater than {{1/4}} because 8 is greater than 4. Which statement is correct?",
      "choices": [
        "Ben is right.",
        "Ben is wrong. Eighths are smaller pieces than fourths, so {{1/8}} &lt; {{1/4}}.",
        "Ben is wrong. They are equal because both have a 1 on top.",
        "Ben is wrong. {{1/8}} and {{1/4}} cannot be compared."
      ],
      "answer": 1,
      "why": [
        "A bigger denominator means the whole is cut into MORE pieces, so each piece is SMALLER.",
        null,
        "Same numerator does not mean equal. The size of the pieces is different.",
        "Fractions of the same whole can always be compared."
      ],
      "explain": "If one whole is cut into 8 equal pieces, each piece is smaller than if it is cut into 4. So {{1/8}} &lt; {{1/4}}.",
      "hint": "Picture a cake cut into 8 pieces and the same cake cut into 4 pieces."
    },
    {
      "id": "m3-025",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.2",
      "difficulty": 2,
      "type": "numeric",
      "stem": "How many eighths are equal to {{3/4}}? Enter the number of eighths.",
      "answer": "6",
      "explain": "Cut each fourth into 2 equal pieces. Then there are 8 pieces in the whole, and 3 fourths become 6 eighths. {{3/4}} = {{6/8}}.",
      "hint": "How many eighths fit in one fourth?"
    },
    {
      "id": "m3-026",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.1",
      "difficulty": 2,
      "type": "multi",
      "stem": "Which fractions are greater than {{3/6}}? Select ALL that apply.",
      "choices": [
        "{{5/6}}",
        "{{3/4}}",
        "{{3/8}}",
        "{{1/6}}",
        "{{3/3}}"
      ],
      "answer": [
        0,
        1,
        4
      ],
      "why": [
        null,
        null,
        "Eighths are smaller than sixths, so 3 eighths is less than 3 sixths.",
        "1 sixth is less than 3 sixths.",
        null
      ],
      "explain": "{{5/6}} &gt; {{3/6}} (more sixths). {{3/4}} &gt; {{3/6}} (fourths are bigger than sixths). {{3/3}} is one whole, which is more than {{3/6}}. {{3/8}} and {{1/6}} are less.",
      "hint": "Same bottom: compare the tops. Same top: the smaller bottom is the bigger fraction."
    },
    {
      "id": "m3-027",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "Order these fractions from least to greatest: {{2/3}}, {{2/8}}, {{2/4}}",
      "choices": [
        "{{2/3}}, {{2/4}}, {{2/8}}",
        "{{2/8}}, {{2/4}}, {{2/3}}",
        "{{2/4}}, {{2/3}}, {{2/8}}",
        "{{2/8}}, {{2/3}}, {{2/4}}"
      ],
      "answer": 1,
      "why": [
        "You thought a bigger denominator means a bigger fraction. It is the opposite.",
        null,
        "Fourths are smaller than thirds, and eighths are the smallest.",
        "Thirds are bigger pieces than fourths, so {{2/3}} is the greatest."
      ],
      "explain": "All have 2 pieces. Eighths are the smallest pieces, then fourths, then thirds. Least to greatest: {{2/8}}, {{2/4}}, {{2/3}}.",
      "hint": "The numerators are the same. Which pieces are biggest?"
    },
    {
      "id": "m3-028",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.2",
      "difficulty": 3,
      "type": "numeric",
      "stem": "Jada ate {{2/3}} of a pan of lasagna. Leo ate the same amount from a same-size pan that was cut into sixths. How many sixths did Leo eat? Enter the number of sixths.",
      "answer": "4",
      "explain": "Cut each third into 2 equal pieces to make sixths. 2 thirds become 4 sixths. {{2/3}} = {{4/6}}, so Leo ate 4 sixths.",
      "hint": "How many sixths are in one third?"
    },
    {
      "id": "m3-029",
      "skill": "MA.3.AR.1",
      "standard": "MA.3.AR.1.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "There are 6 tables in the art room. Each table has 4 students. How many students are in the art room?",
      "choices": [
        "10",
        "24",
        "2",
        "20"
      ],
      "answer": 1,
      "why": [
        "You added 6 + 4. Equal groups mean multiply.",
        null,
        "You subtracted. Equal groups mean multiply.",
        "20 is 5 groups of 4. There are 6 tables."
      ],
      "explain": "6 equal groups of 4: 6 × 4 = 24 students.",
      "hint": "Equal groups mean multiply."
    },
    {
      "id": "m3-030",
      "skill": "MA.3.AR.1",
      "standard": "MA.3.AR.1.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "Kenji has 35 stickers. He shares them equally among 5 friends. How many stickers does each friend get?",
      "choices": [
        "7",
        "30",
        "40",
        "175"
      ],
      "answer": 0,
      "why": [
        null,
        "You subtracted 5. Sharing equally means divide.",
        "You added 5. Sharing equally means divide.",
        "You multiplied. Sharing makes each group smaller, so divide."
      ],
      "explain": "Sharing 35 equally into 5 groups: 35 ÷ 5 = 7, because 5 × 7 = 35.",
      "hint": "Sharing equally is division."
    },
    {
      "id": "m3-031",
      "skill": "MA.3.AR.1",
      "standard": "MA.3.AR.1.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Which shows a correct way to find 7 × 6 by breaking apart the 6?",
      "choices": [
        "(7 × 5) + 1",
        "(7 × 3) + (7 × 2)",
        "(7 × 5) + (7 × 1)",
        "(7 + 5) × (7 + 1)"
      ],
      "answer": 2,
      "why": [
        "You broke 6 into 5 + 1 but forgot to multiply the 1 by 7.",
        "3 + 2 = 5, not 6. The parts must add to 6.",
        null,
        "Breaking apart means multiplying 7 by each part, then adding."
      ],
      "explain": "6 = 5 + 1, so 7 × 6 = (7 × 5) + (7 × 1) = 35 + 7 = 42.",
      "hint": "The parts must add up to 6, and 7 must multiply BOTH parts."
    },
    {
      "id": "m3-032",
      "skill": "MA.3.AR.1",
      "standard": "MA.3.AR.1.2",
      "difficulty": 2,
      "type": "numeric",
      "stem": "A pack of juice boxes has 8 boxes. Mrs. Lopez buys 4 packs. Her class drinks 19 juice boxes at a party. How many juice boxes are left? Enter your answer as a number.",
      "answer": "13",
      "explain": "Step 1: 4 × 8 = 32 juice boxes. Step 2: 32 − 19 = 13 juice boxes left.",
      "hint": "First find how many juice boxes she bought."
    },
    {
      "id": "m3-033",
      "skill": "MA.3.AR.1",
      "standard": "MA.3.AR.1.1",
      "difficulty": 2,
      "type": "multi",
      "stem": "Which expressions are equal to 2 × 4 × 5? Select ALL that apply.",
      "choices": [
        "(2 × 4) × 5",
        "2 × 9",
        "2 × (4 × 5)",
        "6 × 5",
        "10 × 4"
      ],
      "answer": [
        0,
        2,
        4
      ],
      "why": [
        null,
        "You added 4 + 5 instead of multiplying.",
        null,
        "You added 2 + 4 instead of multiplying.",
        null
      ],
      "explain": "2 × 4 × 5 = 40. You can group in any order: (2 × 4) × 5 = 8 × 5 = 40, 2 × (4 × 5) = 2 × 20 = 40, and (2 × 5) × 4 = 10 × 4 = 40. But 2 × 9 = 18 and 6 × 5 = 30.",
      "hint": "Multiply any two numbers first, then multiply by the third."
    },
    {
      "id": "m3-034",
      "skill": "MA.3.AR.1",
      "standard": "MA.3.AR.1.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "Theo has 48 baseball cards. He puts them into 6 equal piles. Then he gives away 2 of the piles. How many cards does Theo have left?",
      "choices": [
        "40",
        "46",
        "16",
        "32"
      ],
      "answer": 3,
      "why": [
        "You took away only one pile of 8. He gave away 2 piles.",
        "You subtracted 2 cards, but he gave away 2 PILES.",
        "16 is how many cards he gave away, not how many he has left.",
        null
      ],
      "explain": "48 ÷ 6 = 8 cards in each pile. He keeps 6 − 2 = 4 piles. 4 × 8 = 32 cards left.",
      "hint": "First find how many cards are in each pile."
    },
    {
      "id": "m3-035",
      "skill": "MA.3.AR.1",
      "standard": "MA.3.AR.1.2",
      "difficulty": 3,
      "type": "numeric",
      "stem": "Tickets to a science museum in Miami cost $9 for each kid and $12 for each adult. A group of 4 kids and 2 adults buys tickets. They pay with a $100 bill. How many dollars do they get back in change? Enter your answer as a number.",
      "answer": "40",
      "explain": "Kids: 4 × 9 = 36 dollars. Adults: 2 × 12 = 24 dollars. Total: 36 + 24 = 60 dollars. Change: 100 − 60 = 40 dollars.",
      "hint": "Find the cost for kids and for adults, add, then subtract from 100."
    },
    {
      "id": "m3-036",
      "skill": "MA.3.AR.2",
      "standard": "MA.3.AR.2.3",
      "difficulty": 1,
      "type": "mc",
      "stem": "5 × □ = 40. What number goes in the box?",
      "choices": [
        "35",
        "200",
        "45",
        "8"
      ],
      "answer": 3,
      "why": [
        "You subtracted 40 − 5. The box is the factor that times 5 makes 40.",
        "You multiplied 5 × 40. The box times 5 must equal 40.",
        "You added 40 + 5.",
        null
      ],
      "explain": "5 times what equals 40? 5 × 8 = 40, so □ = 8.",
      "hint": "Skip count by 5 until you reach 40."
    },
    {
      "id": "m3-037",
      "skill": "MA.3.AR.2",
      "standard": "MA.3.AR.2.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which multiplication fact can help you solve 54 ÷ 6?",
      "choices": [
        "6 × 8 = 48",
        "6 × 9 = 54",
        "54 − 6 = 48",
        "6 + 48 = 54"
      ],
      "answer": 1,
      "why": [
        "6 × 8 is 48, not 54.",
        null,
        "This is subtraction. Division is related to multiplication.",
        "This is addition. Look for 6 × □ = 54."
      ],
      "explain": "54 ÷ 6 asks: 6 times what is 54? Since 6 × 9 = 54, 54 ÷ 6 = 9.",
      "hint": "Think: 6 × □ = 54."
    },
    {
      "id": "m3-038",
      "skill": "MA.3.AR.2",
      "standard": "MA.3.AR.2.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "Which equation is true?",
      "choices": [
        "36 ÷ 4 = 8",
        "7 × 7 = 47",
        "4 × 6 = 3 × 8",
        "5 × 6 = 6 + 5"
      ],
      "answer": 2,
      "why": [
        "36 ÷ 4 = 9, not 8.",
        "7 × 7 = 49, not 47.",
        null,
        "5 × 6 = 30, but 6 + 5 = 11."
      ],
      "explain": "4 × 6 = 24 and 3 × 8 = 24. Both sides equal 24, so the equation is true.",
      "hint": "Find the value of each side and see if they match."
    },
    {
      "id": "m3-039",
      "skill": "MA.3.AR.2",
      "standard": "MA.3.AR.2.3",
      "difficulty": 2,
      "type": "numeric",
      "stem": "□ ÷ 7 = 6. What number goes in the box? Enter your answer as a number.",
      "answer": "42",
      "explain": "The box is the total being divided. 7 × 6 = 42, so 42 ÷ 7 = 6. □ = 42.",
      "hint": "What number split into 7 equal groups gives 6 in each group?"
    },
    {
      "id": "m3-040",
      "skill": "MA.3.AR.2",
      "standard": "MA.3.AR.2.2",
      "difficulty": 2,
      "type": "multi",
      "stem": "Which equations are true? Select ALL that apply.",
      "choices": [
        "3 × 8 = 6 × 4",
        "24 ÷ 3 = 8",
        "9 × 2 = 3 × 3",
        "40 ÷ 5 = 2 × 4",
        "7 × 3 = 20"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "why": [
        null,
        null,
        "9 × 2 = 18, but 3 × 3 = 9.",
        null,
        "7 × 3 = 21, not 20."
      ],
      "explain": "3 × 8 = 24 and 6 × 4 = 24 (true). 24 ÷ 3 = 8 (true). 40 ÷ 5 = 8 and 2 × 4 = 8 (true). 9 × 2 = 18 is not 9, and 7 × 3 = 21 is not 20.",
      "hint": "Work out both sides of each equation."
    },
    {
      "id": "m3-041",
      "skill": "MA.3.AR.2",
      "standard": "MA.3.AR.2.3",
      "difficulty": 3,
      "type": "mc",
      "stem": "6 × □ = 3 × 12. What number goes in the box?",
      "choices": [
        "36",
        "6",
        "9",
        "72"
      ],
      "answer": 1,
      "why": [
        "36 is the value of 3 × 12. The box is the number that times 6 makes 36.",
        null,
        "You subtracted 12 − 3. Both sides must have the same value.",
        "You multiplied 6 × 12. The box must make 6 × □ equal 36."
      ],
      "explain": "3 × 12 = 36. So 6 × □ = 36. Since 6 × 6 = 36, □ = 6.",
      "hint": "First find the value of the right side."
    },
    {
      "id": "m3-042",
      "skill": "MA.3.AR.2",
      "standard": "MA.3.AR.2.3",
      "difficulty": 3,
      "type": "numeric",
      "stem": "48 ÷ □ = 24 ÷ 3. What number goes in the box? Enter your answer as a number.",
      "answer": "6",
      "explain": "24 ÷ 3 = 8. So 48 ÷ □ = 8. Since 8 × 6 = 48, □ = 6.",
      "hint": "Find 24 ÷ 3 first. Then make the left side equal that."
    },
    {
      "id": "m3-043",
      "skill": "MA.3.AR.3",
      "standard": "MA.3.AR.3.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which number is odd?",
      "choices": [
        "348",
        "512",
        "790",
        "627"
      ],
      "answer": 3,
      "why": [
        "348 ends in 8, so it is even.",
        "512 ends in 2, so it is even. Only the ones digit matters.",
        "790 ends in 0, so it is even.",
        null
      ],
      "explain": "Odd numbers end in 1, 3, 5, 7, or 9. 627 ends in 7, so it is odd.",
      "hint": "Look only at the ones digit."
    },
    {
      "id": "m3-044",
      "skill": "MA.3.AR.3",
      "standard": "MA.3.AR.3.3",
      "difficulty": 1,
      "type": "mc",
      "stem": "What number comes next in the pattern? &nbsp; 5, 10, 15, 20, ___",
      "choices": [
        "25",
        "21",
        "30",
        "40"
      ],
      "answer": 0,
      "why": [
        null,
        "The pattern adds 5 each time, not 1.",
        "30 comes after 25. You skipped a number.",
        "You doubled 20. The rule is add 5."
      ],
      "explain": "The rule is add 5. 20 + 5 = 25.",
      "hint": "How much does the pattern grow each time?"
    },
    {
      "id": "m3-045",
      "skill": "MA.3.AR.3",
      "standard": "MA.3.AR.3.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "Which number is a multiple of 6?",
      "choices": [
        "46",
        "54",
        "62",
        "16"
      ],
      "answer": 1,
      "why": [
        "46 ends in 6, but 6 × 7 = 42 and 6 × 8 = 48, so 46 is not a multiple of 6.",
        null,
        "6 × 10 = 60 and 6 × 11 = 66, so 62 is not a multiple of 6.",
        "16 ends in 6, but 6 × 2 = 12 and 6 × 3 = 18."
      ],
      "explain": "6 × 9 = 54, so 54 is a multiple of 6.",
      "hint": "Skip count by 6: 6, 12, 18, ..."
    },
    {
      "id": "m3-046",
      "skill": "MA.3.AR.3",
      "standard": "MA.3.AR.3.3",
      "difficulty": 2,
      "type": "numeric",
      "stem": "A pattern starts at 3. The rule is add 4. What is the 6th number in the pattern? Enter your answer as a number.",
      "answer": "23",
      "explain": "The numbers are 3, 7, 11, 15, 19, 23. The 6th number is 23.",
      "hint": "Write the numbers and count them: 3 is the 1st number."
    },
    {
      "id": "m3-047",
      "skill": "MA.3.AR.3",
      "standard": "MA.3.AR.3.1",
      "difficulty": 2,
      "type": "multi",
      "stem": "Which numbers are even? Select ALL that apply.",
      "choices": [
        "406",
        "135",
        "1,000",
        "777",
        "98"
      ],
      "answer": [
        0,
        2,
        4
      ],
      "why": [
        null,
        "135 ends in 5, so it is odd.",
        null,
        "777 ends in 7, so it is odd.",
        null
      ],
      "explain": "Even numbers end in 0, 2, 4, 6, or 8. 406 ends in 6, 1,000 ends in 0, and 98 ends in 8, so they are even.",
      "hint": "Check the ones digit of each number."
    },
    {
      "id": "m3-048",
      "skill": "MA.3.AR.3",
      "standard": "MA.3.AR.3.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "Sofia adds two odd numbers. Which statement about the sum is true?",
      "choices": [
        "The sum is always odd.",
        "The sum is sometimes odd and sometimes even.",
        "The sum is always even.",
        "The sum is always a multiple of 4."
      ],
      "answer": 2,
      "why": [
        "Try 3 + 5 = 8. That sum is even, not odd.",
        "Try many examples: 1 + 1 = 2, 3 + 5 = 8, 7 + 9 = 16. It is even every time.",
        null,
        "3 + 3 = 6, and 6 is not a multiple of 4."
      ],
      "explain": "Each odd number has one left over when you make pairs. The two leftovers make a new pair, so nothing is left over. Odd + odd is always even.",
      "hint": "Try a few examples, like 3 + 5 and 7 + 9."
    },
    {
      "id": "m3-049",
      "skill": "MA.3.AR.3",
      "standard": "MA.3.AR.3.3",
      "difficulty": 3,
      "type": "numeric",
      "stem": "Look at this pattern: 100, 92, 84, 76, ... What is the 7th number in the pattern? Enter your answer as a number.",
      "answer": "52",
      "explain": "The rule is subtract 8. The numbers are 100, 92, 84, 76, 68, 60, 52. The 7th number is 52.",
      "hint": "Find the rule, then keep going and count carefully."
    },
    {
      "id": "m3-050",
      "skill": "MA.3.M.1",
      "standard": "MA.3.M.1.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which unit is the best choice for measuring the mass of a watermelon?",
      "choices": [
        "kilograms",
        "grams",
        "liters",
        "centimeters"
      ],
      "answer": 0,
      "why": [
        null,
        "Grams are for light things, like a paper clip. A watermelon is heavy.",
        "Liters measure liquid volume, not mass.",
        "Centimeters measure length, not mass."
      ],
      "explain": "A watermelon is heavy, so kilograms are the best unit for its mass.",
      "hint": "Is a watermelon light or heavy? Which units measure mass?"
    },
    {
      "id": "m3-051",
      "skill": "MA.3.M.1",
      "standard": "MA.3.M.1.2",
      "difficulty": 1,
      "type": "numeric",
      "stem": "The temperature in Orlando was 68°F in the morning. By afternoon it was 15 degrees warmer. What was the temperature in the afternoon, in °F? Enter your answer as a number.",
      "answer": "83",
      "explain": "Warmer means the temperature went up. 68 + 15 = 83°F.",
      "hint": "Warmer means add."
    },
    {
      "id": "m3-052",
      "skill": "MA.3.M.1",
      "standard": "MA.3.M.1.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "A crayon is placed on a ruler. One end is at the 1-inch mark and the other end is at the {{4 1/2}}-inch mark. How long is the crayon?",
      "choices": [
        "{{4 1/2}} inches",
        "{{3 1/2}} inches",
        "{{5 1/2}} inches",
        "{{3 1/4}} inches"
      ],
      "answer": 1,
      "why": [
        "The crayon does not start at 0, so you cannot just read the end.",
        null,
        "You added 1 instead of subtracting it.",
        "From 4 to {{4 1/2}} is a half inch, not a quarter inch."
      ],
      "explain": "Count from 1 to 4: that is 3 inches. Then 4 to {{4 1/2}} is {{1/2}} inch more. The crayon is {{3 1/2}} inches long.",
      "hint": "The crayon starts at 1, not 0. How far is it from 1 to the end?"
    },
    {
      "id": "m3-053",
      "skill": "MA.3.M.1",
      "standard": "MA.3.M.1.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "A fish tank has 36 liters of water. Dad adds 4 buckets of water. Each bucket holds 5 liters. How many liters of water are in the tank now?",
      "choices": [
        "45 liters",
        "20 liters",
        "56 liters",
        "41 liters"
      ],
      "answer": 2,
      "why": [
        "You added 36 + 4 + 5. The 4 buckets each hold 5 liters, so multiply first.",
        "20 liters is just the water in the buckets. Add the 36 liters already in the tank.",
        null,
        "You added only one bucket of 5 liters. There are 4 buckets."
      ],
      "explain": "4 buckets × 5 liters = 20 liters. 36 + 20 = 56 liters.",
      "hint": "First find how much water the 4 buckets hold."
    },
    {
      "id": "m3-054",
      "skill": "MA.3.M.1",
      "standard": "MA.3.M.1.1",
      "difficulty": 2,
      "type": "multi",
      "stem": "Which amounts would be best measured in milliliters? Select ALL that apply.",
      "choices": [
        "a spoonful of medicine",
        "the water in a swimming pool",
        "the juice in a small cup",
        "the length of a pencil",
        "the mass of a cat"
      ],
      "answer": [
        0,
        2
      ],
      "why": [
        null,
        "A swimming pool holds a LOT of water. Liters are better.",
        null,
        "Length is measured in inches or centimeters, not milliliters.",
        "Mass is measured in grams or kilograms, not milliliters."
      ],
      "explain": "Milliliters measure small amounts of liquid. A spoonful of medicine and a small cup of juice are small amounts of liquid.",
      "hint": "Milliliters measure small amounts of liquid."
    },
    {
      "id": "m3-055",
      "skill": "MA.3.M.1",
      "standard": "MA.3.M.1.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "A wagon can safely carry 30 kilograms. Carlos puts 3 boxes in the wagon. Each box has a mass of 8 kilograms. How many more kilograms can the wagon safely carry?",
      "choices": [
        "22 kilograms",
        "54 kilograms",
        "6 kilograms",
        "24 kilograms"
      ],
      "answer": 2,
      "why": [
        "You subtracted only one box. There are 3 boxes.",
        "You added instead of finding how much room is left.",
        null,
        "24 kilograms is the mass of the boxes, not how much more the wagon can carry."
      ],
      "explain": "The boxes: 3 × 8 = 24 kilograms. Room left: 30 − 24 = 6 kilograms.",
      "hint": "First find the mass of all 3 boxes."
    },
    {
      "id": "m3-056",
      "skill": "MA.3.M.1",
      "standard": "MA.3.M.1.2",
      "difficulty": 3,
      "type": "numeric",
      "stem": "A ribbon is 72 centimeters long. Nia cuts it into 8 equal pieces. She uses 3 of the pieces for a craft. How many centimeters of ribbon does she use? Enter your answer as a number.",
      "answer": "27",
      "explain": "Each piece: 72 ÷ 8 = 9 cm. Three pieces: 3 × 9 = 27 cm.",
      "hint": "Find the length of one piece first."
    },
    {
      "id": "m3-057",
      "skill": "MA.3.M.2",
      "standard": "MA.3.M.2.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "On a clock, the hour hand is between the 3 and the 4. The minute hand points to the 9. What time is it?",
      "choices": [
        "3:45",
        "4:45",
        "3:09",
        "9:15"
      ],
      "answer": 0,
      "why": [
        null,
        "The hour hand has not reached 4 yet, so the hour is still 3.",
        "Each number on the clock means 5 minutes. The 9 means 45 minutes.",
        "You switched the hands. The short hand shows the hour."
      ],
      "explain": "The hour hand between 3 and 4 means it is 3-something. The minute hand on the 9 means 9 × 5 = 45 minutes. The time is 3:45.",
      "hint": "Count by 5s to the number the minute hand points to."
    },
    {
      "id": "m3-058",
      "skill": "MA.3.M.2",
      "standard": "MA.3.M.2.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which activity most likely happens at 7:30 a.m.?",
      "choices": [
        "Eating dinner",
        "Eating breakfast before school",
        "Watching fireworks at night",
        "Eating lunch at school"
      ],
      "answer": 1,
      "why": [
        "Dinner is in the evening, which is p.m.",
        null,
        "Night is p.m.",
        "Lunch is around noon, not 7:30 in the morning."
      ],
      "explain": "a.m. times are from midnight until noon. 7:30 a.m. is early morning, a good time for breakfast.",
      "hint": "Does a.m. mean morning or evening?"
    },
    {
      "id": "m3-059",
      "skill": "MA.3.M.2",
      "standard": "MA.3.M.2.2",
      "difficulty": 2,
      "type": "numeric",
      "stem": "Soccer practice starts at 4:15 p.m. and ends at 5:40 p.m. How many minutes long is practice? Enter your answer as a number.",
      "answer": "85",
      "explain": "4:15 to 5:00 is 45 minutes. 5:00 to 5:40 is 40 minutes. 45 + 40 = 85 minutes.",
      "hint": "Jump to 5:00 first, then to 5:40."
    },
    {
      "id": "m3-060",
      "skill": "MA.3.M.2",
      "standard": "MA.3.M.2.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "A movie starts at 2:35 p.m. It lasts 1 hour 50 minutes. What time does the movie end?",
      "choices": [
        "3:25 p.m.",
        "4:25 p.m.",
        "3:85 p.m.",
        "4:25 a.m."
      ],
      "answer": 1,
      "why": [
        "You added the 50 minutes but forgot the 1 hour.",
        null,
        "There is no 3:85. 60 minutes make a new hour.",
        "An afternoon movie that ends 2 hours later is still p.m."
      ],
      "explain": "2:35 + 1 hour = 3:35. 3:35 + 25 minutes = 4:00. 25 more minutes = 4:25 p.m.",
      "hint": "Add the hour first. Then add minutes, jumping to the next o'clock."
    },
    {
      "id": "m3-061",
      "skill": "MA.3.M.2",
      "standard": "MA.3.M.2.1",
      "difficulty": 2,
      "type": "multi",
      "stem": "Which show the same time as quarter past 6? Select ALL that apply.",
      "choices": [
        "6:15",
        "15 minutes after 6",
        "6:25",
        "45 minutes before 7:00",
        "6:45"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "why": [
        null,
        null,
        "A quarter hour is 15 minutes, not 25.",
        null,
        "6:45 is quarter TO 7, not quarter past 6."
      ],
      "explain": "Quarter past 6 means 15 minutes after 6:00, which is 6:15. Also, 45 minutes before 7:00 is 6:15.",
      "hint": "A quarter of an hour is 15 minutes."
    },
    {
      "id": "m3-062",
      "skill": "MA.3.M.2",
      "standard": "MA.3.M.2.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "Ava finished reading at 8:10 p.m. She read for 45 minutes. What time did she start reading?",
      "choices": [
        "8:55 p.m.",
        "7:65 p.m.",
        "7:25 p.m.",
        "7:25 a.m."
      ],
      "answer": 2,
      "why": [
        "You added 45 minutes. To find a start time, count backward.",
        "There is no 7:65. You treated an hour like 100 minutes.",
        null,
        "She read in the evening, so it is still p.m."
      ],
      "explain": "Count back 10 minutes from 8:10 to 8:00. That leaves 45 − 10 = 35 more minutes. 8:00 back 35 minutes is 7:25 p.m.",
      "hint": "Count backward. Jump back to 8:00 first."
    },
    {
      "id": "m3-063",
      "skill": "MA.3.M.2",
      "standard": "MA.3.M.2.2",
      "difficulty": 3,
      "type": "numeric",
      "stem": "A class arrives at the Kennedy Space Center visitor complex at 9:40 a.m. and leaves at 1:15 p.m. How many minutes is the class there? Enter your answer as a number.",
      "answer": "215",
      "explain": "9:40 a.m. to 12:40 p.m. is 3 hours = 180 minutes. 12:40 p.m. to 1:00 p.m. is 20 minutes. 1:00 to 1:15 is 15 minutes. 180 + 20 + 15 = 215 minutes.",
      "hint": "Count whole hours first (each is 60 minutes), then the extra minutes."
    },
    {
      "id": "m3-064",
      "skill": "MA.3.GR.1",
      "standard": "MA.3.GR.1.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which has one endpoint and goes on forever in one direction?",
      "choices": [
        "line segment",
        "ray",
        "line",
        "point"
      ],
      "answer": 1,
      "why": [
        "A line segment has TWO endpoints and stops at both ends.",
        null,
        "A line goes on forever in BOTH directions and has no endpoints.",
        "A point is just one location. It does not go in any direction."
      ],
      "explain": "A ray starts at one endpoint and goes on forever in one direction, like a flashlight beam.",
      "hint": "Think of a flashlight beam."
    },
    {
      "id": "m3-065",
      "skill": "MA.3.GR.1",
      "standard": "MA.3.GR.1.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "A quadrilateral has 4 right angles and 4 sides that are all the same length. What is the MOST specific name for it?",
      "choices": [
        "trapezoid",
        "rhombus",
        "rectangle",
        "square"
      ],
      "answer": 3,
      "why": [
        "That name is true, but it does not tell about the right angles or equal sides.",
        "A rhombus has 4 equal sides, but this name does not tell about the right angles.",
        "A rectangle has 4 right angles, but this name does not tell that all sides are equal.",
        null
      ],
      "explain": "A square has 4 equal sides AND 4 right angles. It is also a rectangle and a rhombus, but square is the most specific name.",
      "hint": "Which shape has BOTH equal sides and right angles?"
    },
    {
      "id": "m3-066",
      "skill": "MA.3.GR.1",
      "standard": "MA.3.GR.1.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Two lines cross each other and make square corners (right angles). What are these lines called?",
      "choices": [
        "perpendicular lines",
        "parallel lines",
        "line segments",
        "rays"
      ],
      "answer": 0,
      "why": [
        null,
        "Parallel lines never cross.",
        "Line segments have endpoints. These are lines that cross at right angles.",
        "Rays have one endpoint. These are lines that cross at right angles."
      ],
      "explain": "Lines that cross to form right angles are perpendicular lines.",
      "hint": "Which word describes lines that meet at square corners?"
    },
    {
      "id": "m3-067",
      "skill": "MA.3.GR.1",
      "standard": "MA.3.GR.1.2",
      "difficulty": 2,
      "type": "multi",
      "stem": "Which shapes ALWAYS have two pairs of parallel sides? Select ALL that apply.",
      "choices": [
        "rectangle",
        "trapezoid",
        "rhombus",
        "square",
        "triangle"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "why": [
        null,
        "A trapezoid only needs one pair of parallel sides.",
        null,
        null,
        "A triangle has only 3 sides, so it cannot have two pairs of parallel sides."
      ],
      "explain": "Rectangles, rhombuses, and squares are all parallelograms, so they always have two pairs of parallel sides. A trapezoid only has to have one pair.",
      "hint": "Which shapes are parallelograms?"
    },
    {
      "id": "m3-068",
      "skill": "MA.3.GR.1",
      "standard": "MA.3.GR.1.3",
      "difficulty": 2,
      "type": "numeric",
      "stem": "How many lines of symmetry does a square have? Enter your answer as a number.",
      "answer": "4",
      "explain": "A square can be folded into matching halves 4 ways: up-and-down, side-to-side, and along both diagonals.",
      "hint": "Do not forget the diagonal folds."
    },
    {
      "id": "m3-069",
      "skill": "MA.3.GR.1",
      "standard": "MA.3.GR.1.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "Mia says, \"Every rhombus is a square.\" Which statement is correct?",
      "choices": [
        "Mia is right, because all rhombuses have 4 equal sides like a square.",
        "Mia is wrong. A rhombus has 4 equal sides but does not need right angles. Every square is a rhombus, but not every rhombus is a square.",
        "Mia is wrong, because a rhombus has no equal sides.",
        "Mia is right, because both shapes are quadrilaterals."
      ],
      "answer": 1,
      "why": [
        "Equal sides are not enough. A square also needs 4 right angles.",
        null,
        "A rhombus DOES have 4 equal sides.",
        "Many quadrilaterals are not squares. Being a quadrilateral is not enough."
      ],
      "explain": "A rhombus needs 4 equal sides. A square needs 4 equal sides AND 4 right angles. A tilted rhombus with no right angles is not a square, so Mia is wrong.",
      "hint": "Can you draw a rhombus that does not have right angles?"
    },
    {
      "id": "m3-070",
      "skill": "MA.3.GR.1",
      "standard": "MA.3.GR.1.3",
      "difficulty": 3,
      "type": "numeric",
      "stem": "How many lines of symmetry does a rectangle that is NOT a square have? Enter your answer as a number.",
      "answer": "2",
      "explain": "Folding top to bottom or left to right makes matching halves. Folding on a diagonal does not, because the corners do not line up. So there are 2 lines of symmetry.",
      "hint": "Imagine folding a sheet of paper along each diagonal. Do the halves match?"
    },
    {
      "id": "m3-071",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.2",
      "difficulty": 1,
      "type": "numeric",
      "stem": "A rectangle is covered with unit squares with no gaps or overlaps. There are 5 rows with 3 squares in each row. What is the area of the rectangle in square units? Enter your answer as a number.",
      "answer": "15",
      "explain": "5 rows of 3 squares: 5 × 3 = 15 square units.",
      "hint": "Rows of equal squares: multiply."
    },
    {
      "id": "m3-072",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.3",
      "difficulty": 1,
      "type": "mc",
      "stem": "A rectangle is 6 centimeters long and 4 centimeters wide. What is its perimeter?",
      "choices": [
        "10 centimeters",
        "24 centimeters",
        "20 centimeters",
        "14 centimeters"
      ],
      "answer": 2,
      "why": [
        "You added only two sides. A rectangle has 4 sides.",
        "You multiplied to find the area. Perimeter is the distance around.",
        null,
        "You added only three sides."
      ],
      "explain": "Add all 4 sides: 6 + 4 + 6 + 4 = 20 centimeters.",
      "hint": "Perimeter is the distance all the way around."
    },
    {
      "id": "m3-073",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.3",
      "difficulty": 2,
      "type": "mc",
      "stem": "A vegetable garden is a rectangle 7 feet long and 8 feet wide. What is the area of the garden?",
      "choices": [
        "15 square feet",
        "30 feet",
        "56 square feet",
        "56 feet"
      ],
      "answer": 2,
      "why": [
        "You added the side lengths. Area means multiply.",
        "30 feet is the perimeter, not the area.",
        null,
        "The number is right, but area is measured in square units."
      ],
      "explain": "Area = length × width = 7 × 8 = 56 square feet.",
      "hint": "Area of a rectangle: multiply the side lengths. Watch the units."
    },
    {
      "id": "m3-074",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.3",
      "difficulty": 2,
      "type": "numeric",
      "stem": "A rectangle has an area of 36 square inches. Its length is 9 inches. What is its width in inches? Enter your answer as a number.",
      "answer": "4",
      "explain": "Area = length × width, so 9 × □ = 36. Since 9 × 4 = 36, the width is 4 inches.",
      "hint": "9 times what equals 36?"
    },
    {
      "id": "m3-075",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.3",
      "difficulty": 2,
      "type": "multi",
      "stem": "Which rectangles have an area of 24 square units? Select ALL that apply.",
      "choices": [
        "3 units by 8 units",
        "10 units by 2 units",
        "4 units by 6 units",
        "5 units by 5 units",
        "2 units by 12 units"
      ],
      "answer": [
        0,
        2,
        4
      ],
      "why": [
        null,
        "10 × 2 = 20. Its PERIMETER is 24, but its area is 20 square units.",
        null,
        "5 × 5 = 25, not 24.",
        null
      ],
      "explain": "3 × 8 = 24, 4 × 6 = 24, and 2 × 12 = 24. But 10 × 2 = 20 and 5 × 5 = 25.",
      "hint": "Multiply the side lengths for each rectangle."
    },
    {
      "id": "m3-076",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.4",
      "difficulty": 3,
      "type": "numeric",
      "stem": "An L-shaped room is made of two rectangles that do not overlap. One rectangle is 8 feet by 5 feet. The other is 3 feet by 4 feet. What is the total area of the room in square feet? Enter your answer as a number.",
      "answer": "52",
      "explain": "8 × 5 = 40 square feet. 3 × 4 = 12 square feet. 40 + 12 = 52 square feet.",
      "hint": "Find the area of each rectangle, then add."
    },
    {
      "id": "m3-077",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.3",
      "difficulty": 3,
      "type": "mc",
      "stem": "Rectangle A is 6 units by 2 units. Rectangle B is 4 units by 4 units. Which statement is true?",
      "choices": [
        "They have the same area but different perimeters.",
        "They have the same perimeter and the same area.",
        "Rectangle A has a greater area because it is longer.",
        "They have the same perimeter, but Rectangle B has a greater area."
      ],
      "answer": 3,
      "why": [
        "A has area 12 and B has area 16, so the areas are different.",
        "The perimeters match (16 units each), but the areas do not (12 and 16).",
        "Being longer does not mean more area. 6 × 2 = 12 is less than 4 × 4 = 16.",
        null
      ],
      "explain": "A: perimeter 6 + 2 + 6 + 2 = 16, area 6 × 2 = 12. B: perimeter 4 + 4 + 4 + 4 = 16, area 4 × 4 = 16. Same perimeter, but B has more area.",
      "hint": "Find the perimeter AND the area of each rectangle."
    },
    {
      "id": "m3-078",
      "skill": "MA.3.DP.1",
      "standard": "MA.3.DP.1.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "Students voted for their favorite Florida animal.<table class='data'><tr><th>Animal</th><th>Votes</th></tr><tr><td>Manatee</td><td>12</td></tr><tr><td>Alligator</td><td>9</td></tr><tr><td>Dolphin</td><td>15</td></tr><tr><td>Panther</td><td>6</td></tr></table>Which animal got the most votes?",
      "choices": [
        "Manatee",
        "Alligator",
        "Dolphin",
        "Panther"
      ],
      "answer": 2,
      "why": [
        "Manatee got 12 votes, but Dolphin got 15.",
        "Alligator got 9 votes, which is not the most.",
        null,
        "Panther got the FEWEST votes."
      ],
      "explain": "The greatest number in the table is 15, for Dolphin.",
      "hint": "Find the biggest number in the Votes column."
    },
    {
      "id": "m3-079",
      "skill": "MA.3.DP.1",
      "standard": "MA.3.DP.1.2",
      "difficulty": 1,
      "type": "numeric",
      "stem": "Students voted for their favorite Florida animal.<table class='data'><tr><th>Animal</th><th>Votes</th></tr><tr><td>Manatee</td><td>12</td></tr><tr><td>Alligator</td><td>9</td></tr><tr><td>Dolphin</td><td>15</td></tr><tr><td>Panther</td><td>6</td></tr></table>How many more votes did Manatee get than Panther? Enter your answer as a number.",
      "answer": "6",
      "explain": "How many more means subtract: 12 − 6 = 6 more votes.",
      "hint": "How many more means subtract."
    },
    {
      "id": "m3-080",
      "skill": "MA.3.DP.1",
      "standard": "MA.3.DP.1.2",
      "difficulty": 2,
      "type": "numeric",
      "stem": "Students voted for their favorite Florida animal.<table class='data'><tr><th>Animal</th><th>Votes</th></tr><tr><td>Manatee</td><td>12</td></tr><tr><td>Alligator</td><td>9</td></tr><tr><td>Dolphin</td><td>15</td></tr><tr><td>Panther</td><td>6</td></tr></table>How many students voted in all? Enter your answer as a number.",
      "answer": "42",
      "explain": "Add all the votes: 12 + 9 + 15 + 6 = 42 students.",
      "hint": "In all means add every row."
    },
    {
      "id": "m3-081",
      "skill": "MA.3.DP.1",
      "standard": "MA.3.DP.1.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "This pictograph shows books read in March.<table class='data'><tr><th>Student</th><th>Books Read</th></tr><tr><td>Priya</td><td>★★★★</td></tr><tr><td>Diego</td><td>★★★★★★</td></tr></table>Key: each ★ = 5 books.<br>How many books did Diego read?",
      "choices": [
        "6",
        "11",
        "30",
        "20"
      ],
      "answer": 2,
      "why": [
        "You counted the stars, but each star stands for 5 books.",
        "You added 6 + 5. Each star is 5 books, so multiply.",
        null,
        "20 is how many books Priya read. Check the row."
      ],
      "explain": "Diego has 6 stars. Each star = 5 books, so 6 × 5 = 30 books.",
      "hint": "Use the key. What is each star worth?"
    },
    {
      "id": "m3-082",
      "skill": "MA.3.DP.1",
      "standard": "MA.3.DP.1.2",
      "difficulty": 2,
      "type": "multi",
      "stem": "A line plot shows how many pets each student has. Each X is one student.<table class='data'><tr><th>Number of Pets</th><th>Students</th></tr><tr><td>0</td><td>X X</td></tr><tr><td>1</td><td>X X X X</td></tr><tr><td>2</td><td>X X X</td></tr><tr><td>3</td><td>X</td></tr></table>Which statements are true? Select ALL that apply.",
      "choices": [
        "10 students answered the survey.",
        "Most students have 2 pets.",
        "4 students have exactly 1 pet.",
        "More students have 0 pets than have 3 pets.",
        "3 students have more than 1 pet."
      ],
      "answer": [
        0,
        2,
        3
      ],
      "why": [
        null,
        "The tallest stack is at 1 pet (4 students), not 2.",
        null,
        null,
        "Students with 2 pets (3) and 3 pets (1) make 4 students with more than 1 pet."
      ],
      "explain": "Count the X's: 2 + 4 + 3 + 1 = 10 students. 4 students have 1 pet, which is the most. 2 students have 0 pets and 1 has 3 pets, so 0 pets is more. 3 + 1 = 4 students have more than 1 pet, not 3.",
      "hint": "Each X is one student. Count carefully for each statement."
    },
    {
      "id": "m3-083",
      "skill": "MA.3.DP.1",
      "standard": "MA.3.DP.1.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "A bar graph shows favorite sports. The scale counts by 2s: 0, 2, 4, 6, 8, 10, 12. The bar for Basketball ends halfway between 8 and 10. How many students chose Basketball?",
      "choices": [
        "8",
        "9",
        "10",
        "18"
      ],
      "answer": 1,
      "why": [
        "The bar goes past 8, so it is more than 8.",
        null,
        "The bar stops before 10.",
        "You doubled the value because the scale counts by 2. Halfway between 8 and 10 is just 9."
      ],
      "explain": "The number halfway between 8 and 10 is 9. So 9 students chose Basketball.",
      "hint": "What number is halfway between 8 and 10?"
    },
    {
      "id": "m3-084",
      "skill": "MA.3.DP.1",
      "standard": "MA.3.DP.1.2",
      "difficulty": 3,
      "type": "numeric",
      "stem": "A pictograph shows cans collected for a food drive. Key: each ● = 4 cans, and half a circle ◐ = 2 cans.<table class='data'><tr><th>Class</th><th>Cans</th></tr><tr><td>Class A</td><td>●●●●●●</td></tr><tr><td>Class B</td><td>●●●●◐</td></tr></table>How many more cans did Class A collect than Class B? Enter your answer as a number.",
      "answer": "6",
      "explain": "Class A: 6 × 4 = 24 cans. Class B: 4 × 4 = 16, plus 2 for the half circle = 18 cans. 24 − 18 = 6 more cans.",
      "hint": "Find each class's total using the key, then subtract."
    },
    {
      "id": "m3-085",
      "skill": "MA.3.AR.3",
      "standard": "MA.3.AR.3.3",
      "difficulty": 2,
      "type": "mc",
      "stem": "Which rule makes this pattern? &nbsp; 4, 8, 12, 16, 20",
      "choices": [
        "Add 4",
        "Multiply by 2",
        "Add 8",
        "Add 2"
      ],
      "answer": 0,
      "why": [
        null,
        "4 × 2 = 8 works for the first step, but 8 × 2 = 16, not 12. Test the rule on every step.",
        "The numbers go up by 4 each time, not 8.",
        "The numbers go up by 4 each time, not 2."
      ],
      "explain": "Each number is 4 more than the one before: 4 + 4 = 8, 8 + 4 = 12, 12 + 4 = 16, 16 + 4 = 20. The rule is add 4.",
      "hint": "Check the rule on EVERY pair of numbers, not just the first two."
    },
    {
      "id": "m3-086",
      "skill": "MA.3.AR.3",
      "standard": "MA.3.AR.3.3",
      "difficulty": 3,
      "type": "mc",
      "stem": "Rosa's pattern rule is \"start at 9 and add 6.\" She wrote: &nbsp; 9, 15, 21, 28, 34. Which is the FIRST number that is wrong?",
      "choices": [
        "15",
        "21",
        "28",
        "34"
      ],
      "answer": 2,
      "why": [
        "9 + 6 = 15, so 15 is correct.",
        "15 + 6 = 21, so 21 is correct.",
        null,
        "34 is 28 + 6, so Rosa used the rule from 28. The first mistake happened before 34."
      ],
      "explain": "Correct pattern: 9, 15, 21, 27, 33. 21 + 6 = 27, not 28, so 28 is the first mistake. 34 is wrong too, but only because it was built from 28.",
      "hint": "Check each step: add 6 to each number and compare."
    },
    {
      "id": "m3-087",
      "skill": "MA.3.AR.3",
      "standard": "MA.3.AR.3.3",
      "difficulty": 3,
      "type": "numeric",
      "stem": "A pattern starts at 3. The rule is \"multiply by 2, then subtract 1.\" What is the 5th number in the pattern? Enter your answer as a number.",
      "answer": "33",
      "explain": "1st: 3. 2nd: 3 × 2 − 1 = 5. 3rd: 5 × 2 − 1 = 9. 4th: 9 × 2 − 1 = 17. 5th: 17 × 2 − 1 = 33.",
      "hint": "Use BOTH steps of the rule each time. The starting number is the 1st number."
    },
    {
      "id": "m3-088",
      "skill": "MA.3.AR.3",
      "standard": "MA.3.AR.3.3",
      "difficulty": 3,
      "type": "numeric",
      "stem": "In a theater, row 1 has 12 seats. Each row has 3 more seats than the row in front of it. How many seats are in row 9? Enter your answer as a number.",
      "answer": "36",
      "explain": "Row 1 has 12 seats. Row 9 comes after 8 jumps of 3 seats: 8 × 3 = 24. 12 + 24 = 36 seats. (Check: 12, 15, 18, 21, 24, 27, 30, 33, 36.)",
      "hint": "How many jumps of 3 are there from row 1 to row 9?"
    },
    {
      "id": "m3-089",
      "skill": "MA.3.AR.3",
      "standard": "MA.3.AR.3.3",
      "difficulty": 2,
      "type": "multi",
      "stem": "Look at this pattern: 7, 14, 21, 28, ... Which statements are true? Select ALL that apply.",
      "choices": [
        "The rule is add 7.",
        "Every number in the pattern is a multiple of 7.",
        "The 10th number is 70.",
        "Every number in the pattern is odd.",
        "The next number is 34."
      ],
      "answer": [
        0,
        1,
        2
      ],
      "why": [
        null,
        null,
        null,
        "14 and 28 are even, so not every number is odd.",
        "28 + 7 = 35, not 34."
      ],
      "explain": "The rule is add 7, so the numbers are 7 × 1, 7 × 2, 7 × 3, ... They are all multiples of 7, and the 10th number is 7 × 10 = 70. The next number is 35.",
      "hint": "Write a few more numbers in the pattern and test each statement."
    },
    {
      "id": "m3-090",
      "skill": "MA.3.AR.3",
      "standard": "MA.3.AR.3.3",
      "difficulty": 3,
      "type": "mc",
      "stem": "A pattern starts at 50 and the rule is subtract 5: 50, 45, 40, 35, ... Will the number 12 ever be in this pattern?",
      "choices": [
        "Yes, because the numbers keep getting smaller and 12 is less than 50.",
        "No, because every number in the pattern ends in 0 or 5.",
        "No, because 12 is even and every number in the pattern is odd.",
        "Yes, because 50 − 12 = 38."
      ],
      "answer": 1,
      "why": [
        "Getting smaller is not enough. The pattern jumps by 5 and skips over 12.",
        null,
        "50 and 40 are in the pattern and they are even.",
        "38 is not a jump of 5s, so that does not show 12 is in the pattern."
      ],
      "explain": "Subtracting 5 from a number that ends in 0 or 5 always gives a number that ends in 5 or 0. The pattern goes 15, 10, 5, 0, so it skips 12.",
      "hint": "Look at the ones digits of the numbers in the pattern."
    },
    {
      "id": "m3-091",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "A number line goes from 0 to 2. Each whole is divided into 4 equal parts. Point P is at the 6th tick mark after 0. Which fraction names point P?",
      "choices": [
        "{{6/4}}",
        "{{6/8}}",
        "{{4/6}}",
        "{{1/6}}"
      ],
      "answer": 0,
      "why": [
        null,
        "You used all 8 parts on the line as the denominator. The denominator is how many parts make ONE whole.",
        "You flipped the fraction. The denominator is the number of parts in one whole.",
        "P is 6 jumps from 0, not 1 jump."
      ],
      "explain": "Each whole has 4 equal parts, so each jump is {{1/4}}. Six jumps from 0 is {{6/4}}, which is past 1.",
      "hint": "How many equal parts are in ONE whole?"
    },
    {
      "id": "m3-092",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "Which comparison is NOT true?",
      "choices": [
        "{{5/6}} &gt; {{5/8}}",
        "{{7/4}} &gt; {{5/4}}",
        "{{3/10}} &gt; {{3/12}}",
        "{{2/5}} &gt; {{2/3}}"
      ],
      "answer": 3,
      "why": [
        "This one is true: sixths are bigger pieces than eighths, so 5 sixths is more than 5 eighths.",
        "This one is true: same-size pieces, and 7 fourths is more than 5 fourths.",
        "This one is true: tenths are bigger pieces than twelfths.",
        null
      ],
      "explain": "{{2/5}} and {{2/3}} both have 2 pieces. Fifths are smaller pieces than thirds, so {{2/5}} &lt; {{2/3}}. The statement {{2/5}} &gt; {{2/3}} is not true.",
      "hint": "Check each one. Same top: smaller bottom means bigger pieces."
    },
    {
      "id": "m3-093",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "Kai ran {{4/3}} miles. Mia ran {{4/6}} mile. Who ran farther, and why?",
      "choices": [
        "Mia, because 6 is greater than 3.",
        "Kai, because thirds are bigger than sixths, so 4 thirds is more than 4 sixths.",
        "They ran the same distance, because both fractions have 4 on top.",
        "Mia, because {{4/6}} has more pieces in the whole."
      ],
      "answer": 1,
      "why": [
        "A bigger denominator means SMALLER pieces, not a bigger fraction.",
        null,
        "Same numerator does not mean equal. The pieces are different sizes.",
        "More pieces in the whole means each piece is smaller."
      ],
      "explain": "Both ran 4 pieces of a mile. A third of a mile is longer than a sixth of a mile, so {{4/3}} &gt; {{4/6}}. Kai ran farther. In fact, {{4/3}} is more than 1 mile, and {{4/6}} is less than 1.",
      "hint": "The numerators are the same. Compare the size of the pieces."
    },
    {
      "id": "m3-094",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.1",
      "difficulty": 2,
      "type": "numeric",
      "stem": "A number line from 0 to 1 is marked in eighths. Point A is at {{3/8}}. Point B is 4 eighths to the right of point A. What fraction is at point B? Enter your answer as a fraction.",
      "answer": "7/8",
      "explain": "Start at 3 eighths and jump 4 more eighths: 3 + 4 = 7 eighths. Point B is at {{7/8}}.",
      "hint": "Count jumps of one eighth from {{3/8}}."
    },
    {
      "id": "m3-095",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "Which fraction is equal to the whole number 3?",
      "choices": [
        "{{3/3}}",
        "{{6/2}}",
        "{{3/6}}",
        "{{1/3}}"
      ],
      "answer": 1,
      "why": [
        "{{3/3}} is 3 thirds, which makes just 1 whole.",
        null,
        "{{3/6}} is half of one whole.",
        "{{1/3}} is less than 1."
      ],
      "explain": "{{6/2}} means 6 halves. Every 2 halves make 1 whole, so 6 halves make 3 wholes. {{6/2}} = 3.",
      "hint": "How many wholes do the pieces make?"
    },
    {
      "id": "m3-096",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "Why is {{2/3}} equivalent to {{4/6}}?",
      "choices": [
        "Because you can add the same number to the top and the bottom.",
        "Because if each third is cut into 2 equal pieces, the 2 thirds become 4 sixths, which is the same amount.",
        "Because 4 and 6 are bigger numbers than 2 and 3.",
        "Because both fractions have an even number on top."
      ],
      "answer": 1,
      "why": [
        "Adding the same number does not work: 2 + 2 = 4 and 3 + 2 = 5, and {{4/5}} is not equal to {{2/3}}.",
        null,
        "Bigger numbers do not make fractions equal. {{4/8}} has bigger numbers but is not equal to {{2/3}}.",
        "{{2/8}} also has an even top, but it is not equal to {{2/3}}."
      ],
      "explain": "Cutting every third into 2 equal pieces makes 6 pieces in the whole. The shaded 2 thirds become 4 of those pieces. The amount shaded did not change, so {{2/3}} = {{4/6}}.",
      "hint": "Think about cutting each piece into smaller equal pieces."
    },
    {
      "id": "m3-097",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.2",
      "difficulty": 2,
      "type": "multi",
      "stem": "Which fractions are equivalent to {{2/4}}? Select ALL that apply.",
      "choices": [
        "{{2/8}}",
        "{{1/2}}",
        "{{4/6}}",
        "{{4/8}}",
        "{{3/6}}"
      ],
      "answer": [
        1,
        3,
        4
      ],
      "why": [
        "Eighths are smaller than fourths, so 2 eighths is less than 2 fourths.",
        null,
        "{{4/6}} is more than half, but {{2/4}} is exactly half.",
        null,
        null
      ],
      "explain": "{{2/4}} is one half. {{1/2}}, {{4/8}} and {{3/6}} are each exactly half of a whole, so they are all equivalent to {{2/4}}.",
      "hint": "{{2/4}} is half. Which fractions are also exactly half?"
    },
    {
      "id": "m3-098",
      "skill": "MA.3.FR.2",
      "standard": "MA.3.FR.2.2",
      "difficulty": 3,
      "type": "numeric",
      "stem": "Ted shaded {{4/6}} of a rectangle. Alma has a same-size rectangle divided into 3 equal parts. She shades the same amount as Ted. How many thirds does Alma shade? Enter the number of thirds.",
      "answer": "2",
      "explain": "Put Ted's sixths together in pairs: every 2 sixths make 1 third. 4 sixths make 2 thirds, so {{4/6}} = {{2/3}}. Alma shades 2 thirds.",
      "hint": "How many sixths fit in one third?"
    },
    {
      "id": "m3-099",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Which is the correct way to find the area of a shape using square tiles?",
      "choices": [
        "Cover the shape with same-size squares with no gaps or overlaps, and count the squares.",
        "Line up squares along the outside edge of the shape and count them.",
        "Cover the shape with squares that overlap so no space shows, and count them.",
        "Cover the shape with squares of different sizes and count them."
      ],
      "answer": 0,
      "why": [
        null,
        "Counting around the edge is like measuring perimeter, not area.",
        "Overlapping squares count the same space twice.",
        "Unit squares must all be the same size, or the count does not mean anything."
      ],
      "explain": "Area is the number of same-size unit squares that cover a shape with no gaps and no overlaps.",
      "hint": "Area is about the space INSIDE the shape."
    },
    {
      "id": "m3-100",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.1",
      "difficulty": 2,
      "type": "numeric",
      "stem": "Jordan covered a shape with unit squares, with no gaps or overlaps. The top row has 5 squares, the middle row has 5 squares, and the bottom row has 3 squares. What is the area of the shape in square units? Enter your answer as a number.",
      "answer": "13",
      "explain": "Count all the unit squares: 5 + 5 + 3 = 13 square units.",
      "hint": "Add up the squares in every row."
    },
    {
      "id": "m3-101",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "Lily covered a rectangle with 14 square tiles, but some of the tiles overlapped each other. She says the area is 14 square units. Which statement is true?",
      "choices": [
        "The area is 14 square units, because she used 14 tiles.",
        "The area is less than 14 square units, because overlapping tiles cover some of the same space twice.",
        "The area is more than 14 square units, because overlapping tiles hide some space.",
        "Overlapping does not change the count, so it does not matter."
      ],
      "answer": 1,
      "why": [
        "Counting tiles only gives the area when there are no overlaps.",
        null,
        "Overlaps make the count too BIG, not too small.",
        "Overlaps count the same space twice, so the count is too big."
      ],
      "explain": "When tiles overlap, some space is counted twice. So 14 tiles cover LESS than 14 square units. Lily's area is too big.",
      "hint": "What happens to the count when two tiles cover the same space?"
    },
    {
      "id": "m3-102",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "Shape A is covered exactly by 12 square centimeters. Shape B is covered exactly by 12 square inches. Which statement is true?",
      "choices": [
        "They have the same area, because both are covered by 12 squares.",
        "Shape B has a greater area, because a square inch is bigger than a square centimeter.",
        "Shape A has a greater area, because centimeters are better units.",
        "You can never compare areas measured with different units."
      ],
      "answer": 1,
      "why": [
        "The squares are different sizes, so 12 of them do not cover the same amount of space.",
        null,
        "Square centimeters are SMALLER than square inches, so 12 of them cover less space.",
        "You can compare them by thinking about the size of each unit square."
      ],
      "explain": "Both shapes use 12 unit squares, but each square inch is bigger than a square centimeter. So Shape B covers more space and has the greater area.",
      "hint": "Which unit square is bigger?"
    },
    {
      "id": "m3-103",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.1",
      "difficulty": 3,
      "type": "numeric",
      "stem": "Ivan is covering a rectangle with unit squares. He put one row of 4 squares across the top. Then he put one column of squares down the left side. The column has 6 squares in all, counting the corner square. How many unit squares will cover the whole rectangle? Enter your answer as a number.",
      "answer": "24",
      "explain": "The rectangle is 4 squares wide and 6 squares tall. That makes 6 rows of 4 squares: 6 × 4 = 24 unit squares.",
      "hint": "How many rows will there be, and how many squares are in each row?"
    },
    {
      "id": "m3-104",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Shape P is covered by 3 rows of 4 unit squares. Shape Q is covered by 2 rows of 7 unit squares. Which statement is true?",
      "choices": [
        "Shape P has 2 more square units of area.",
        "Shape Q has 2 more square units of area.",
        "They have the same area.",
        "Shape Q has 3 more square units of area."
      ],
      "answer": 1,
      "why": [
        "Shape P has 12 square units, which is less than Shape Q's 14.",
        null,
        "12 and 14 are not the same.",
        "You compared the row lengths (7 − 4 = 3). Compare the total squares instead."
      ],
      "explain": "Shape P: 3 × 4 = 12 square units. Shape Q: 2 × 7 = 14 square units. Q has 14 − 12 = 2 more square units.",
      "hint": "Find the total number of squares in each shape."
    },
    {
      "id": "m3-105",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.1",
      "difficulty": 3,
      "type": "multi",
      "stem": "Which statements about area are true? Select ALL that apply.",
      "choices": [
        "Area is measured in square units.",
        "Two shapes covered by the same number of same-size unit squares have the same area.",
        "The area of a shape is the number of squares along its edge.",
        "Tiles can overlap when you measure area, as long as you count carefully.",
        "Two shapes can look different and still have the same area."
      ],
      "answer": [
        0,
        1,
        4
      ],
      "why": [
        null,
        null,
        "Squares along the edge do not count the inside. Area counts ALL the squares that cover the shape.",
        "Overlapping tiles count the same space twice, so there must be no overlaps.",
        null
      ],
      "explain": "Area counts the same-size unit squares that cover a shape with no gaps or overlaps, and it is measured in square units. An L-shape and a rectangle can both be covered by 12 unit squares, so different-looking shapes can have the same area.",
      "hint": "Think about how you cover a shape with tiles."
    },
    {
      "id": "m3-106",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.3",
      "difficulty": 3,
      "type": "numeric",
      "stem": "A rectangle has a perimeter of 26 feet. Its length is 8 feet. What is its width in feet? Enter your answer as a number.",
      "answer": "5",
      "explain": "The two lengths use 8 + 8 = 16 feet. That leaves 26 − 16 = 10 feet for the two widths. Each width is 10 ÷ 2 = 5 feet. Check: 8 + 5 + 8 + 5 = 26.",
      "hint": "A rectangle has TWO lengths and TWO widths."
    },
    {
      "id": "m3-107",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.3",
      "difficulty": 3,
      "type": "mc",
      "stem": "Ms. Park wants a rectangular garden with an area of 16 square feet. She wants to use the LEAST amount of fence around it. Which size should she choose?",
      "choices": [
        "1 foot by 16 feet",
        "2 feet by 8 feet",
        "4 feet by 4 feet",
        "3 feet by 5 feet"
      ],
      "answer": 2,
      "why": [
        "This has area 16, but its perimeter is 1 + 16 + 1 + 16 = 34 feet. That is a lot of fence.",
        "This has area 16, but its perimeter is 2 + 8 + 2 + 8 = 20 feet, more than 16 feet.",
        null,
        "3 × 5 = 15, so the area is not 16 square feet."
      ],
      "explain": "The rectangles 1 by 16, 2 by 8 and 4 by 4 all have area 16 square feet. Their perimeters are 34, 20 and 16 feet. The 4 by 4 garden needs the least fence. Same area does not mean same perimeter!",
      "hint": "Check that the area is 16, then find each perimeter."
    },
    {
      "id": "m3-108",
      "skill": "MA.3.GR.2",
      "standard": "MA.3.GR.2.3",
      "difficulty": 2,
      "type": "numeric",
      "stem": "A square sign has sides that are each 9 inches long. What is the perimeter of the sign in inches? Enter your answer as a number.",
      "answer": "36",
      "explain": "A square has 4 equal sides: 9 + 9 + 9 + 9 = 36 inches (or 4 × 9 = 36).",
      "hint": "How many sides does a square have?"
    }
  ]
});
