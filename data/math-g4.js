KIDS_BANK.register({
  "subject": "math",
  "grade": 4,
  "skills": [
    { "id": "MA.4.NSO.1", "strand": "Number Sense & Operations", "name": "Place value, rounding & comparing",
      "desc": "Read, write, round, plot, order and compare whole numbers to 1,000,000 and decimals to the hundredths; explain how a digit's value changes when it moves one place." },
    { "id": "MA.4.NSO.2", "strand": "Number Sense & Operations", "name": "Multiply, divide & decimal +/−",
      "desc": "Multiply multi-digit whole numbers, divide up to four digits by one digit (with remainders), estimate, find 0.1 or 0.01 more or less, and add and subtract decimals." },
    { "id": "MA.4.FR.1", "strand": "Fractions", "name": "Equivalent fractions & decimals",
      "desc": "Write tenths as hundredths, use decimal notation for tenths and hundredths, find equivalent fractions, and compare and order fractions and mixed numbers." },
    { "id": "MA.4.FR.2", "strand": "Fractions", "name": "Add, subtract & multiply fractions",
      "desc": "Decompose fractions, add and subtract fractions and mixed numbers with like denominators, add tenths and hundredths, and multiply a fraction by a whole number." },
    { "id": "MA.4.AR.1", "strand": "Algebraic Reasoning", "name": "Word problems with all operations",
      "desc": "Solve real-world problems with multiplication and division (interpreting remainders), adding and subtracting like fractions, and multiplying fractions by whole numbers." },
    { "id": "MA.4.AR.2", "strand": "Algebraic Reasoning", "name": "True equations & unknowns",
      "desc": "Decide whether equations are true or false and write and solve multiplication or division equations with the unknown in any position." },
    { "id": "MA.4.AR.3", "strand": "Algebraic Reasoning", "name": "Factors, primes & patterns",
      "desc": "Find factor pairs, identify prime and composite numbers, and generate and describe number patterns that follow a rule." },
    { "id": "MA.4.M.1", "strand": "Measurement", "name": "Measure & convert units",
      "desc": "Choose tools to measure, and convert units of length, weight, liquid volume and time within one measurement system." },
    { "id": "MA.4.M.2", "strand": "Measurement", "name": "Time, distance & money problems",
      "desc": "Solve two-step problems about distance and elapsed time, and add and subtract money using decimal notation." },
    { "id": "MA.4.GR.1", "strand": "Geometric Reasoning", "name": "Angles",
      "desc": "Classify angles as acute, right, obtuse or straight, measure with a protractor, and find unknown angle measures by adding and subtracting." },
    { "id": "MA.4.GR.2", "strand": "Geometric Reasoning", "name": "Perimeter & area of rectangles",
      "desc": "Find the perimeter and area of rectangles and find an unknown side length when the area or perimeter is known." },
    { "id": "MA.4.DP.1", "strand": "Data & Probability", "name": "Data: line plots, mode, median",
      "desc": "Read data in tables and line plots (including fractions) and find the mode, median and range to answer questions." }
  ],
  "lessons": [
    {
      "skill": "MA.4.NSO.1",
      "title": "Place Value Power",
      "bigIdea": "Where a digit sits tells you its value: each place is 10 times the place to its right.",
      "html": "<p>Every digit in a number has a job, and its job depends on its <b>place</b>. In 305,042 the 3 means 3 hundred thousands, the 5 means 5 thousands, and the 0s are holding places so the other digits stay put.</p><div class='callout'>Move a digit one place to the <b>left</b> and its value becomes <b>10 times</b> bigger. Move it one place to the right and it becomes 10 times smaller.</div><p><b>Rounding:</b> find the place you are rounding to, then look at the digit just to its right. If that digit is 5 or more, round up. If it is 4 or less, keep the digit the same. Everything after it becomes 0.</p><p><b>Comparing:</b> line the numbers up by place value and compare from the left. For decimals, line up the decimal points. It helps to give every decimal the same number of digits: 0.6 is the same as 0.60, so 0.6 is greater than 0.58.</p><p><b>Watch out for these mistakes:</b></p><ul><li>Thinking a decimal with more digits is bigger. 12.09 is less than 12.1 because 0 tenths is less than 1 tenth.</li><li>Forgetting the zeros in word form. 305,042 is three hundred five thousand, forty-two, not three hundred fifty thousand.</li><li>Rounding to the wrong place. Circle the place first!</li></ul>",
      "example": {
        "problem": "Round 46,382 to the nearest thousand.",
        "steps": ["The thousands digit is 6 (46,382).", "Look one place to the right: the hundreds digit is 3.", "3 is less than 5, so the 6 stays a 6.", "Change all the digits after it to zeros: 46,000."],
        "answer": "46,000"
      },
      "tips": ["Circle the place you are rounding to, then underline the digit to its right.", "Add zeros to decimals (0.6 = 0.60) so they are easy to compare."]
    },
    {
      "skill": "MA.4.NSO.2",
      "title": "Multiplying, Dividing and Adding Decimals",
      "bigIdea": "Break big numbers into place-value parts, work with each part, then put the pieces back together.",
      "html": "<p>Big multiplication problems are really a bunch of small ones. To find 315 × 26, multiply 315 × 20 and 315 × 6, then add the <b>partial products</b>: 6,300 + 1,890 = 8,190.</p><div class='callout'>When you multiply by the tens digit, you are multiplying by <b>tens</b>. 315 × 2 tens = 630 tens = 6,300. Don't forget that zero!</div><p><b>Dividing:</b> share the biggest place first. For 852 ÷ 4, share 8 hundreds (2 hundreds each), then 5 tens (1 ten each with 1 left over), then 12 ones (3 each). The answer is 213. Any leftover amount is the <b>remainder</b>, and it must be smaller than the divisor.</p><p><b>Estimating:</b> round to friendly numbers to check whether an answer makes sense. 3,215 ÷ 8 is close to 3,200 ÷ 8 = 400, so an answer like 40 or 4,000 is way off.</p><p><b>Decimals:</b> to add or subtract, line up the decimal points so tenths go with tenths and hundredths go with hundredths. Write 12 as 12.00 when you subtract a decimal from it.</p><p><b>Common mistakes:</b> forgetting the zero in a partial product, skipping a place when dividing, and lining up decimals by the last digit instead of the decimal point.</p>",
      "example": {
        "problem": "36 × 24 = ?",
        "steps": ["Break 24 into 20 + 4.", "36 × 20 = 720.", "36 × 4 = 144.", "Add the partial products: 720 + 144 = 864."],
        "answer": "864"
      },
      "tips": ["Estimate first so you know about how big the answer should be.", "Check division by multiplying: quotient × divisor + remainder should give the starting number."]
    },
    {
      "skill": "MA.4.FR.1",
      "title": "Same Amount, Different Names",
      "bigIdea": "Equivalent fractions name the same amount; you make them by multiplying or dividing the top and bottom by the same number.",
      "html": "<p><b>Remember from grade 3:</b> you compared fractions with the same numerator or the same denominator, and found equivalent fractions on number lines. Now you'll use multiplying to handle ANY fractions.</p><p>Imagine a pizza cut into 3 slices, and you eat 2. Now imagine the same pizza cut into 12 slices, and you eat 8. You ate the <b>same amount</b>! That is why {{2/3}} = {{8/12}}.</p><div class='callout'>To make an equivalent fraction, <b>multiply (or divide) the numerator and denominator by the same number</b>. Never add the same number to both.</div><p><b>Tenths and hundredths:</b> 1 tenth is the same as 10 hundredths, so {{3/10}} = {{30/100}}. In decimals, {{3/10}} = 0.3 and {{30/100}} = 0.30. Those are equal too.</p><p><b>Comparing fractions:</b></p><ul><li>Same denominator? Compare the numerators.</li><li>Same numerator? The fraction with the <b>smaller</b> denominator is bigger, because its pieces are bigger. {{1/4}} is more than {{1/8}}.</li><li>Different everything? Make a common denominator, or compare each fraction to a benchmark like {{1/2}} or 1.</li></ul><p><b>Watch out:</b> a bigger denominator does not mean a bigger fraction, and an improper fraction like {{9/8}} is just another name for {{1 1/8}}.</p>",
      "example": {
        "problem": "Which is greater, {{3/8}} or {{2/5}}?",
        "steps": ["Find a common denominator: 40.", "{{3/8}} = {{15/40}} (multiply top and bottom by 5).", "{{2/5}} = {{16/40}} (multiply top and bottom by 8).", "16 fortieths is more than 15 fortieths."],
        "answer": "{{2/5}} is greater."
      },
      "tips": ["Whatever you do to the bottom, do to the top.", "Use {{1/2}} as a benchmark: is each fraction more or less than half?"]
    },
    {
      "skill": "MA.4.FR.2",
      "title": "Adding, Subtracting and Multiplying Fractions",
      "bigIdea": "When the pieces are the same size, you just count pieces: add or subtract the numerators and keep the denominator.",
      "html": "<p>A fraction like {{5/8}} means 5 pieces that are each {{1/8}}. So {{5/8}} + {{2/8}} is 5 eighths plus 2 eighths, which is 7 eighths: {{7/8}}. The size of the pieces (the denominator) does not change!</p><div class='callout'>Add or subtract the <b>numerators</b>. Keep the <b>denominator</b> the same.</div><p><b>Mixed numbers:</b> to find {{4 1/6}} − {{2 5/6}}, you can't take 5 sixths from 1 sixth. Trade 1 whole for {{6/6}}: {{4 1/6}} = {{3 7/6}}. Now {{3 7/6}} − {{2 5/6}} = {{1 2/6}}.</p><p><b>Tenths plus hundredths:</b> rename the tenths first. {{3/10}} = {{30/100}}, so {{3/10}} + {{45/100}} = {{75/100}}.</p><p><b>Whole number × fraction:</b> 4 × {{2/3}} means 4 groups of {{2/3}}, which is {{2/3}} + {{2/3}} + {{2/3}} + {{2/3}} = {{8/3}}. Multiply the whole number by the numerator only.</p><p><b>Common mistakes:</b></p><ul><li>Adding the denominators ({{5/8}} + {{2/8}} is NOT {{7/16}}).</li><li>Multiplying the denominator too when you multiply by a whole number.</li><li>Forgetting to regroup a whole when subtracting mixed numbers.</li></ul>",
      "example": {
        "problem": "5 × {{3/4}} = ?",
        "steps": ["5 × {{3/4}} means 5 groups of {{3/4}}.", "Multiply the whole number by the numerator: 5 × 3 = 15.", "Keep the denominator: {{15/4}}.", "{{15/4}} = {{3 3/4}} because 12 fourths make 3 wholes, with 3 fourths left."],
        "answer": "{{15/4}} or {{3 3/4}}"
      },
      "tips": ["The denominator is the name of the piece. Eighths plus eighths are still eighths.", "Check: does your answer make sense? 5 groups of almost 1 should be almost 5."]
    },
    {
      "skill": "MA.4.AR.1",
      "title": "Solving Word Problems Step by Step",
      "bigIdea": "Figure out what is happening in the story, pick the operation that matches, and make sure your answer actually answers the question.",
      "html": "<p>Word problems are stories with numbers. Before you calculate, ask: <i>What is happening? What am I trying to find?</i></p><ul><li><b>Equal groups</b> put together? Multiply.</li><li>Sharing into equal groups, or finding how many groups? Divide.</li><li>Joining or comparing amounts? Add or subtract.</li></ul><div class='callout'>When you divide, the <b>remainder</b> needs thinking! Sometimes you round up, sometimes you ignore it, and sometimes the remainder IS the answer.</div><p>Look at 59 people riding in vans that hold 8 each. 59 ÷ 8 = 7 R3. Seven vans leave 3 people behind, so you need <b>8 vans</b>. But if Ana makes bracelets that use 12 beads each from 250 beads, 250 ÷ 12 = 20 R10, so she can make 20 bracelets, and the question \"how many beads are left?\" has the answer 10.</p><p><b>Fraction stories</b> work the same way. If a recipe uses {{3/4}} cup of oats and you make 6 batches, that is 6 × {{3/4}} = {{18/4}} = {{4 2/4}} cups.</p><p><b>Common mistakes:</b> answering a different question than the one asked, writing a remainder when the story needs a whole number, and adding denominators in fraction problems.</p>",
      "example": {
        "problem": "3 packs of 48 stickers are shared equally by 9 friends. How many stickers does each friend get?",
        "steps": ["Step 1: Find the total. 3 × 48 = 144 stickers.", "Step 2: Share equally. 144 ÷ 9 = 16.", "Check: 9 × 16 = 144. Yes!"],
        "answer": "16 stickers"
      },
      "tips": ["Underline the question so you answer exactly what it asks.", "After dividing, ask: what does the remainder mean in this story?"]
    },
    {
      "skill": "MA.4.AR.2",
      "title": "Balanced Equations and Missing Numbers",
      "bigIdea": "The equal sign means both sides have the same value, like a balanced scale.",
      "html": "<p>The equal sign does not mean \"the answer comes next.\" It means <b>the same as</b>. So 6 × 8 = 50 − 2 is true, because both sides equal 48.</p><div class='callout'>To check if an equation is true, <b>find the value of each side</b>. If the values match, it's true.</div><p><b>Finding unknowns:</b> multiplication and division are a fact family. If 7 × n = 56, ask yourself \"7 times what is 56?\" or use division: 56 ÷ 7 = 8. If 108 ÷ n = 9, then 9 × n = 108, so n = 12.</p><p><b>Writing equations from stories:</b> use a letter for the number you don't know.</p><ul><li>72 fish shared equally in 8 tanks: 8 × f = 72 or 72 ÷ 8 = f.</li><li>Mr. Diaz has 3 times as many stamps as Ken and has 87: 3 × k = 87.</li></ul><p><b>Common mistakes:</b></p><ul><li>Thinking 7 × 3 = 3 + 7 because the same numbers are used. Check the operation!</li><li>Using \"times as many\" and then adding instead of multiplying.</li><li>Solving only one side and calling it true.</li></ul>",
      "example": {
        "problem": "Is 4 × 15 = 6 × 10 true or false?",
        "steps": ["Left side: 4 × 15 = 60.", "Right side: 6 × 10 = 60.", "60 = 60, so both sides match."],
        "answer": "True"
      },
      "tips": ["Find the value of BOTH sides before you decide.", "Use the related fact: if a × b = c, then c ÷ a = b."]
    },
    {
      "skill": "MA.4.AR.3",
      "title": "Factors, Primes and Patterns",
      "bigIdea": "Factors are numbers you multiply to get a product; patterns follow a rule you can use to predict what comes next.",
      "html": "<p><b>Remember from grade 3:</b> you found patterns in addition and multiplication tables and used multiplication facts. Grade 4 builds on that: factors come straight from your facts, and pattern rules can now have two steps.</p><p>A <b>factor pair</b> is two numbers that multiply to make a number. The factor pairs of 24 are 1 × 24, 2 × 12, 3 × 8 and 4 × 6. That's 4 pairs.</p><p>To find them all, start at 1 and work up, checking each number. When the pairs start to repeat (like 6 × 4), you're done.</p><div class='callout'>A <b>prime</b> number has exactly 2 factors: 1 and itself (like 29). A <b>composite</b> number has more than 2 factors (like 27 = 3 × 9).</div><p>Don't mix up factors and multiples. Factors of 36 divide into 36 (like 9). Multiples of 36 are what you get when you multiply 36 (like 72).</p><p><b>Patterns:</b> a rule tells you how to get from one term to the next. With the rule \"multiply by 2, then subtract 1\" starting at 3, you get 3, 5, 9, 17, 33. Apply the <b>whole</b> rule every time!</p><p>You can also explain patterns. If you start at 4 and keep adding 6, every term is even, because even + even is always even.</p><p><b>Common mistakes:</b> forgetting 1 and the number itself as factors, counting each factor instead of each pair, and using only part of a pattern rule.</p>",
      "example": {
        "problem": "Is 21 prime or composite?",
        "steps": ["Check for factors other than 1 and 21.", "21 ÷ 3 = 7, so 3 and 7 are factors.", "21 has more than 2 factors: 1, 3, 7, 21."],
        "answer": "Composite"
      },
      "tips": ["Use divisibility tricks: even numbers have 2 as a factor; if the digits add to a multiple of 3, then 3 is a factor.", "Write out the first few terms of a pattern to check your rule."]
    },
    {
      "skill": "MA.4.M.1",
      "title": "Measuring and Converting Units",
      "bigIdea": "When you change to a smaller unit, you need more of them, so you multiply; changing to a bigger unit, you divide.",
      "html": "<p>Choose the right tool: a ruler or tape measure for <b>length</b>, a scale for <b>weight</b>, a measuring cup or beaker for <b>liquid volume</b>, a thermometer for <b>temperature</b>, and a clock for <b>time</b>.</p><p>Know these facts:</p><ul><li>1 foot = 12 inches, 1 yard = 3 feet = 36 inches</li><li>1 gallon = 4 quarts, 1 quart = 2 pints, 1 pint = 2 cups</li><li>1 pound = 16 ounces, 1 kilogram = 1,000 grams</li><li>1 meter = 100 centimeters, 1 kilometer = 1,000 meters</li><li>1 hour = 60 minutes, 1 minute = 60 seconds</li></ul><div class='callout'><b>Big unit to small unit? Multiply.</b> 4 feet = 4 × 12 = 48 inches. Inches are small, so there are lots of them.</div><p>For mixed units, convert the big part and then add the rest: 3 hours 15 minutes = 3 × 60 + 15 = 195 minutes.</p><p><b>Common mistakes:</b></p><ul><li>Using 10 or 100 for every conversion. Only metric units work in tens; there are 12 inches in a foot and 60 minutes in an hour.</li><li>Writing the same number with a new unit (4 feet is not 4 inches).</li><li>Forgetting the extra minutes or inches in a mixed measurement.</li></ul>",
      "example": {
        "problem": "A ribbon is 3 yards long. How many 9-inch pieces can be cut from it?",
        "steps": ["Change yards to inches: 1 yard = 36 inches.", "3 × 36 = 108 inches.", "Divide into 9-inch pieces: 108 ÷ 9 = 12."],
        "answer": "12 pieces"
      },
      "tips": ["Ask: should my new number be bigger or smaller? Smaller units mean a bigger number.", "Make a quick table: 1 ft = 12 in, 2 ft = 24 in, 3 ft = 36 in..."]
    },
    {
      "skill": "MA.4.M.2",
      "title": "Time, Distance and Money Problems",
      "bigIdea": "Break elapsed time into easy jumps, and line up decimal points when you add or subtract money.",
      "html": "<p><b>Elapsed time</b> is how much time passes. Don't subtract times like regular numbers, because an hour has 60 minutes, not 100. Instead, <b>jump</b> on a timeline.</p><p>A swim meet runs from 9:40 a.m. to 1:15 p.m.:</p><ul><li>9:40 to 10:00 is 20 minutes.</li><li>10:00 to 1:00 is 3 hours (180 minutes).</li><li>1:00 to 1:15 is 15 minutes.</li></ul><p>Total: 20 + 180 + 15 = 215 minutes, or 3 hours 35 minutes.</p><div class='callout'>Time: jump to the next whole hour first. Money: <b>line up the decimal points</b> and regroup carefully.</div><p><b>Money:</b> $5.00 − $1.35 means regrouping. Think of $5.00 as 4 dollars, 9 dimes and 10 pennies: 4.9(10) − 1.35 = $3.65. You can also count up from $1.35: 5 cents makes $1.40, 60 cents makes $2.00, and $3 more makes $5.00. That's $3.65.</p><p><b>Distance:</b> for two-step problems, write down the steps. 3 laps of 2,450 m is 3 × 2,450 = 7,350 m, and then add the extra 875 m.</p><p><b>Common mistakes:</b> writing times like 3:75, doing only one step of a two-step problem, and subtracting the smaller digit from the bigger one instead of regrouping.</p>",
      "example": {
        "problem": "A movie starts at 2:45 p.m. and lasts 1 hour 30 minutes. When does it end?",
        "steps": ["Add the hour: 2:45 + 1 hour = 3:45.", "Add 15 minutes to reach the hour: 4:00.", "Add the last 15 minutes: 4:15."],
        "answer": "4:15 p.m."
      },
      "tips": ["Draw a timeline and make jumps to friendly times.", "Count up to make change, the way a cashier does."]
    },
    {
      "skill": "MA.4.GR.1",
      "title": "All About Angles",
      "bigIdea": "An angle measures how much something turns; angle measures add together like puzzle pieces.",
      "html": "<p>An angle is made by two rays that share an endpoint. We measure angles in <b>degrees (°)</b>.</p><ul><li><b>Acute</b>: less than 90°</li><li><b>Right</b>: exactly 90° (like the corner of a page)</li><li><b>Obtuse</b>: more than 90° but less than 180°</li><li><b>Straight</b>: exactly 180° (a straight line)</li></ul><p><b>Using a protractor:</b> put the center mark on the vertex and line up one ray with 0°. A protractor has two scales, so first decide if the angle is acute or obtuse. If an angle is clearly smaller than a corner, the answer must be less than 90°, so 130° would be the wrong scale. The right reading is 50°.</p><div class='callout'>Angles that fit together without overlapping <b>add up</b>. A right angle is 90°, a straight angle is 180°, and a full turn is 360°.</div><p>If a straight angle is split into 65° and an unknown angle, the unknown is 180° − 65° = 115°.</p><p><b>Common mistakes:</b> reading the wrong protractor scale, using 180° when the whole angle is a right angle (90°), and calling 90° acute.</p>",
      "example": {
        "problem": "A straight angle is split into three angles: 47°, x, and 68°. What is x?",
        "steps": ["A straight angle is 180°.", "Add the known parts: 47° + 68° = 115°.", "Subtract: 180° − 115° = 65°."],
        "answer": "65°"
      },
      "tips": ["Estimate first: is the angle smaller or bigger than a square corner?", "Look for the whole: 90°, 180° or 360°."]
    },
    {
      "skill": "MA.4.GR.2",
      "title": "Perimeter and Area of Rectangles",
      "bigIdea": "Perimeter is the distance around a shape; area is how many square units cover it.",
      "html": "<p><b>Remember from grade 3:</b> you found area by counting unit squares and saw that it equals length × width, and you found perimeter by adding the sides. Now you'll work backward to find missing sides, too.</p><p>Picture a garden. The <b>fence</b> around it is the perimeter. The <b>grass</b> inside is the area.</p><div class='callout'><b>Perimeter</b> = length + width + length + width = 2 × (length + width)<br><b>Area</b> = length × width (in square units)</div><p>A rectangle that is 12 cm by 5 cm has perimeter 12 + 5 + 12 + 5 = 34 cm and area 12 × 5 = 60 square cm.</p><p><b>Finding a missing side:</b></p><ul><li>From area: area 72 square meters, length 9 m. Ask \"9 × what = 72?\" The width is 8 m.</li><li>From perimeter: perimeter 30 in, length 9 in. The two lengths use 18 in, leaving 12 in for the two widths, so each width is 6 in.</li></ul><p>Rectangles with the same area can have different perimeters. 4 × 9, 6 × 6 and 3 × 12 all have area 36 square units, but their perimeters are 26, 24 and 30 units.</p><p><b>Common mistakes:</b></p><ul><li>Adding only two sides for perimeter. A rectangle has four sides!</li><li>Mixing up perimeter (units) and area (square units).</li><li>Subtracting only one length when finding a missing width from the perimeter.</li></ul>",
      "example": {
        "problem": "A rectangle has a perimeter of 26 m and a length of 8 m. What is its area?",
        "steps": ["Two lengths: 8 + 8 = 16 m.", "Two widths: 26 − 16 = 10 m, so one width is 5 m.", "Area: 8 × 5 = 40 square meters."],
        "answer": "40 square meters"
      },
      "tips": ["Sketch the rectangle and label all four sides.", "Area answers are in square units; perimeter answers are in plain units."]
    },
    {
      "skill": "MA.4.DP.1",
      "title": "Making Sense of Data",
      "bigIdea": "Mode, median and range are quick ways to describe a whole set of data with one number.",
      "html": "<p>When you collect data, you can describe it in a few ways:</p><ul><li><b>Mode</b>: the value that shows up <b>most often</b>.</li><li><b>Median</b>: the <b>middle</b> value after you put the data in order from least to greatest.</li><li><b>Range</b>: the <b>greatest value minus the least value</b>. It tells how spread out the data are.</li></ul><div class='callout'>Always put the data <b>in order</b> first! The median of 14, 8, 21, 10, 17 is not 21. In order it is 8, 10, <b>14</b>, 17, 21, so the median is 14.</div><p><b>Line plots</b> show each data value with an X above a number line. Data can be fractions, like caterpillar lengths of {{1/4}}, {{2/4}} or {{3/4}} inch. The number of Xs tells how many, and the place on the line tells the value.</p><p>You can use data to solve problems. If four caterpillars are each {{3/4}} inch long, together they measure 4 × {{3/4}} = {{12/4}} = 3 inches.</p><p><b>Common mistakes:</b></p><ul><li>Giving the count (how many Xs) instead of the value as the mode.</li><li>Finding the median without ordering the data.</li><li>Subtracting the first number in the list instead of the least number for the range.</li></ul>",
      "example": {
        "problem": "Find the range of 12, 15, 9, 20, 15.",
        "steps": ["Find the greatest value: 20.", "Find the least value: 9.", "Subtract: 20 − 9 = 11."],
        "answer": "11"
      },
      "tips": ["Order the data before you do anything else.", "Mode = most, median = middle, range = greatest minus least."]
    }
  ],
  "passages": [],
  "items": [
    {
      "id": "m4-001", "skill": "MA.4.NSO.1", "standard": "MA.4.NSO.1.2", "difficulty": 1, "type": "mc",
      "stem": "Which shows <b>305,042</b> in word form?",
      "choices": ["three hundred five thousand, forty-two", "three hundred fifty thousand, forty-two", "thirty thousand, five hundred forty-two", "three hundred five thousand, four hundred two"],
      "answer": 0,
      "why": [null, "The 5 is in the thousands place, not the ten thousands place. There is a 0 in the ten thousands place, so it's five thousand, not fifty thousand.", "This number only has five digits. 305,042 has six digits, so it is in the hundred thousands.", "The last three digits are 042, which is forty-two, not four hundred two."],
      "explain": "Read the period before the comma (305 = three hundred five) and say <i>thousand</i>, then read the last period (042 = forty-two): <b>three hundred five thousand, forty-two</b>.",
      "hint": "Read the digits before the comma, say 'thousand,' then read the last three digits."
    },
    {
      "id": "m4-002", "skill": "MA.4.NSO.1", "standard": "MA.4.NSO.1.4", "difficulty": 1, "type": "mc",
      "stem": "Round <b>6,748</b> to the nearest hundred.",
      "choices": ["6,800", "6,700", "7,000", "6,750"],
      "answer": 1,
      "why": ["You looked at the 7 in the hundreds place. To round to the nearest hundred, look at the tens digit (4), which tells you to round down.", null, "That is rounding to the nearest thousand, not hundred.", "That is rounding to the nearest ten, not hundred."],
      "explain": "The hundreds digit is 7. The digit to its right (tens) is 4, which is less than 5, so the 7 stays and the rest become zeros: <b>6,700</b>.",
      "hint": "Find the hundreds digit, then look at the digit just to its right."
    },
    {
      "id": "m4-003", "skill": "MA.4.NSO.1", "standard": "MA.4.NSO.1.1", "difficulty": 2, "type": "mc",
      "stem": "In the number <b>4,400</b>, the value of the 4 in the thousands place is how many times the value of the 4 in the hundreds place?",
      "choices": ["4 times", "100 times", "10 times", "1,000 times"],
      "answer": 2,
      "why": ["Both digits are 4, but their values are 4,000 and 400. You need to compare the values, not the digits.", "The thousands place is only one place to the left of the hundreds place, so it's 10 times, not 100 times.", null, "4,000 is not 1,000 times 400. That would be 400,000."],
      "explain": "The first 4 is worth 4,000 and the second 4 is worth 400. 4,000 ÷ 400 = 10. Each place to the left is <b>10 times</b> the place to its right.",
      "hint": "Write the value of each 4. How many 400s make 4,000?"
    },
    {
      "id": "m4-004", "skill": "MA.4.NSO.1", "standard": "MA.4.NSO.1.5", "difficulty": 2, "type": "multi",
      "stem": "Which decimals are <b>greater than 0.6</b>? Select ALL that apply.",
      "choices": ["0.58", "0.61", "0.7", "0.09", "0.65"],
      "answer": [1, 2, 4],
      "why": ["0.58 has 5 tenths, and 0.6 has 6 tenths. 0.58 is less. Don't let 58 being bigger than 6 fool you.", null, null, "0.09 is only 9 hundredths, much less than 6 tenths.", null],
      "explain": "Write each as hundredths: 0.6 = 0.60. Then 0.61, 0.70 and 0.65 are greater than 0.60. 0.58 and 0.09 are less.",
      "hint": "Write 0.6 as 0.60 so every number has two decimal places."
    },
    {
      "id": "m4-005", "skill": "MA.4.NSO.1", "standard": "MA.4.NSO.1.2", "difficulty": 2, "type": "mc",
      "stem": "Which is the expanded form of <b>720,815</b>?",
      "choices": ["70,000 + 2,000 + 800 + 10 + 5", "700,000 + 20,000 + 8,000 + 100 + 5", "7 + 2 + 0 + 8 + 1 + 5", "700,000 + 20,000 + 800 + 10 + 5"],
      "answer": 3,
      "why": ["Each value is too small. The 7 is in the hundred thousands place, so it means 700,000.", "This shows 728,105. The 8 is in the hundreds place and the 1 is in the tens place.", "Expanded form shows the VALUE of each digit, not just the digits.", null],
      "explain": "7 hundred thousands, 2 ten thousands, 0 thousands, 8 hundreds, 1 ten and 5 ones: <b>700,000 + 20,000 + 800 + 10 + 5</b>.",
      "hint": "Write each digit's value using its place."
    },
    {
      "id": "m4-006", "skill": "MA.4.NSO.1", "standard": "MA.4.NSO.1.4", "difficulty": 3, "type": "mc",
      "stem": "A mystery number rounds to <b>9,000</b> when rounded to the nearest thousand and to <b>8,600</b> when rounded to the nearest hundred. Which could be the mystery number?",
      "choices": ["8,549", "8,450", "8,612", "8,661"],
      "answer": 2,
      "why": ["8,549 rounds to 8,500 to the nearest hundred, because the tens digit is 4.", "8,450 rounds to 8,000 to the nearest thousand and 8,500 to the nearest hundred.", null, "8,661 rounds to 8,700 to the nearest hundred, because the tens digit is 6."],
      "explain": "Check both rules. 8,612 has 6 hundreds, so it rounds up to 9,000. Its tens digit is 1, so it rounds down to 8,600. <b>8,612</b> works.",
      "hint": "Test each choice twice: once to the nearest thousand, once to the nearest hundred."
    },
    {
      "id": "m4-007", "skill": "MA.4.NSO.1", "standard": "MA.4.NSO.1.5", "difficulty": 3, "type": "mc",
      "stem": "Four friends ran a race at a Tampa park. Their times were 12.4, 12.09, 12.38 and 12.1 seconds. Which list shows the times from <b>least to greatest</b>?",
      "choices": ["12.1, 12.4, 12.09, 12.38", "12.09, 12.1, 12.38, 12.4", "12.4, 12.38, 12.1, 12.09", "12.1, 12.09, 12.38, 12.4"],
      "answer": 1,
      "why": ["You compared the decimal parts like whole numbers (1, 4, 9, 38). 12.09 has 0 tenths, so it is the smallest.", null, "This is greatest to least, the reverse order.", "12.09 is less than 12.1. Compare tenths first: 0 tenths is less than 1 tenth."],
      "explain": "Write them all with hundredths: 12.40, 12.09, 12.38, 12.10. Now compare: 12.09 &lt; 12.10 &lt; 12.38 &lt; 12.40. The order is <b>12.09, 12.1, 12.38, 12.4</b>.",
      "hint": "Add a zero so each number has two decimal places, then compare."
    },
    {
      "id": "m4-008", "skill": "MA.4.NSO.2", "standard": "MA.4.NSO.2.3", "difficulty": 1, "type": "numeric",
      "stem": "Find the product: <b>36 × 24</b>. Enter your answer as a number.",
      "answer": "864",
      "explain": "36 × 20 = 720 and 36 × 4 = 144. Add the partial products: 720 + 144 = <b>864</b>.",
      "hint": "Break 24 into 20 + 4 and multiply 36 by each part."
    },
    {
      "id": "m4-009", "skill": "MA.4.NSO.2", "standard": "MA.4.NSO.2.6", "difficulty": 1, "type": "mc",
      "stem": "What number is <b>0.1 more</b> than 3.47?",
      "choices": ["3.48", "4.47", "3.57", "3.37"],
      "answer": 2,
      "why": ["That is 0.01 (one hundredth) more. 0.1 is one tenth, so the tenths digit changes.", "That is 1 more. 0.1 is one tenth, not one whole.", null, "That is 0.1 less. You need to add, not subtract."],
      "explain": "0.1 is one tenth. The tenths digit in 3.47 is 4; add 1 tenth to get <b>3.57</b>.",
      "hint": "0.1 means one tenth. Which digit is in the tenths place?"
    },
    {
      "id": "m4-010", "skill": "MA.4.NSO.2", "standard": "MA.4.NSO.2.4", "difficulty": 1, "type": "numeric",
      "stem": "Find the quotient: <b>852 ÷ 4</b>. Enter your answer as a number.",
      "answer": "213",
      "explain": "Share the hundreds: 8 ÷ 4 = 2. Share the tens: 5 ÷ 4 = 1 with 1 ten left over. Share the ones: 12 ÷ 4 = 3. The answer is <b>213</b>. Check: 4 × 213 = 852.",
      "hint": "Divide one place at a time, starting with the hundreds."
    },
    {
      "id": "m4-011", "skill": "MA.4.NSO.2", "standard": "MA.4.NSO.2.2", "difficulty": 2, "type": "mc",
      "stem": "What is <b>315 × 26</b>?",
      "choices": ["2,520", "8,190", "1,890", "7,190"],
      "answer": 1,
      "why": ["You wrote 315 × 2 = 630 instead of 315 × 20 = 6,300. The 2 means 2 tens!", null, "That is only 315 × 6. You still need to add 315 × 20.", "Check your adding: 6,300 + 1,890 = 8,190. It looks like a regrouping slip."],
      "explain": "315 × 20 = 6,300 and 315 × 6 = 1,890. Add: 6,300 + 1,890 = <b>8,190</b>. Estimate check: 300 × 26 = 7,800, which is close.",
      "hint": "Find 315 × 20 and 315 × 6, then add the partial products."
    },
    {
      "id": "m4-012", "skill": "MA.4.NSO.2", "standard": "MA.4.NSO.2.4", "difficulty": 2, "type": "mc",
      "stem": "What is <b>1,437 ÷ 6</b>?",
      "choices": ["239", "240 R3", "39 R3", "239 R3"],
      "answer": 3,
      "why": ["6 × 239 = 1,434, which is 3 short of 1,437. Don't forget the remainder.", "6 × 240 = 1,440, which is more than 1,437, so 240 is too big.", "You skipped the hundreds. 6 × 39 is only 234, way too small.", null],
      "explain": "14 hundreds ÷ 6 = 2 hundreds (2 left), 23 tens ÷ 6 = 3 tens (5 left), 57 ones ÷ 6 = 9 (3 left). The answer is <b>239 R3</b>. Check: 6 × 239 + 3 = 1,437.",
      "hint": "Estimate first: 1,200 ÷ 6 = 200, so the answer is a bit more than 200."
    },
    {
      "id": "m4-013", "skill": "MA.4.NSO.2", "standard": "MA.4.NSO.2.7", "difficulty": 2, "type": "numeric",
      "stem": "Find the sum: <b>4.6 + 2.75</b>. Enter your answer as a decimal.",
      "answer": "7.35",
      "explain": "Line up the decimal points: 4.60 + 2.75. Hundredths: 0 + 5 = 5. Tenths: 6 + 7 = 13, write 3 and carry 1. Ones: 4 + 2 + 1 = 7. The sum is <b>7.35</b>.",
      "hint": "Write 4.6 as 4.60 and line up the decimal points."
    },
    {
      "id": "m4-014", "skill": "MA.4.NSO.2", "standard": "MA.4.NSO.2.2", "difficulty": 2, "type": "multi",
      "stem": "Which expressions are equal to <b>6 × 140</b>? Select ALL that apply.",
      "choices": ["6 × 14 × 10", "(6 × 100) + (6 × 40)", "6 × 100 + 40", "60 × 14", "6 + 140"],
      "answer": [0, 1, 3],
      "why": [null, null, "You must multiply BOTH parts by 6. 6 × 100 + 40 = 640, not 840.", null, "This adds instead of multiplying."],
      "explain": "6 × 140 = 840. 6 × 14 × 10 = 84 × 10 = 840. (6 × 100) + (6 × 40) = 600 + 240 = 840. 60 × 14 = 840. The other choices equal 640 and 146.",
      "hint": "Find the value of 6 × 140 first, then check each expression."
    },
    {
      "id": "m4-015", "skill": "MA.4.NSO.2", "standard": "MA.4.NSO.2.5", "difficulty": 3, "type": "mc",
      "stem": "Mateo says that <b>3,215 ÷ 8</b> is about 40. Which statement is true?",
      "choices": ["Mateo is right because 32 ÷ 8 = 4.", "Mateo is not reasonable; 3,215 ÷ 8 is about 4,000.", "Mateo is not reasonable; 3,200 ÷ 8 = 400, so the quotient is about 400.", "Mateo is right because 8 × 40 = 320, which is close to 3,215."],
      "answer": 2,
      "why": ["32 ÷ 8 = 4 is a good start, but 3,200 is 32 hundreds, so the answer is 4 hundreds.", "8 × 4,000 = 32,000, which is much too big.", null, "320 is not close to 3,215. It's about 10 times too small."],
      "explain": "Round 3,215 to 3,200. 32 hundreds ÷ 8 = 4 hundreds = 400. So the quotient is <b>about 400</b>, and Mateo's estimate of 40 is not reasonable.",
      "hint": "Think of 3,200 as 32 hundreds."
    },
    {
      "id": "m4-016", "skill": "MA.4.NSO.2", "standard": "MA.4.NSO.2.7", "difficulty": 3, "type": "numeric",
      "stem": "Find the difference: <b>12 − 4.38</b>. Enter your answer as a decimal.",
      "answer": "7.62",
      "explain": "Write 12 as 12.00. Regroup: 12.00 = 11 ones, 9 tenths, 10 hundredths. 10 − 8 = 2 hundredths, 9 − 3 = 6 tenths, 11 − 4 = 7 ones. The answer is <b>7.62</b>. Check: 7.62 + 4.38 = 12.00.",
      "hint": "Write 12 as 12.00 so you can line up the decimal points."
    },
    {
      "id": "m4-017", "skill": "MA.4.FR.1", "standard": "MA.4.FR.1.2", "difficulty": 1, "type": "mc",
      "stem": "Which decimal is equal to {{7/10}}?",
      "choices": ["0.07", "0.7", "7.1", "70"],
      "answer": 1,
      "why": ["0.07 is 7 hundredths. {{7/10}} is 7 tenths, so the 7 goes in the tenths place.", null, "You wrote the numerator and denominator side by side. {{7/10}} is less than 1.", "{{7/10}} is less than 1 whole, so it can't be 70."],
      "explain": "{{7/10}} means 7 tenths. The first place after the decimal point is tenths, so {{7/10}} = <b>0.7</b>.",
      "hint": "The first digit after the decimal point is the tenths place."
    },
    {
      "id": "m4-018", "skill": "MA.4.FR.1", "standard": "MA.4.FR.1.1", "difficulty": 1, "type": "numeric",
      "stem": "Fill in the missing numerator: {{3/10}} = <b>?</b> hundredths. Enter your answer as a number.",
      "answer": "30",
      "explain": "1 tenth = 10 hundredths, so 3 tenths = 30 hundredths. Multiply the numerator and denominator by 10: {{3/10}} = {{30/100}}. The answer is <b>30</b>.",
      "hint": "How many hundredths are in one tenth?"
    },
    {
      "id": "m4-019", "skill": "MA.4.FR.1", "standard": "MA.4.FR.1.3", "difficulty": 2, "type": "mc",
      "stem": "Which fraction is equivalent to {{2/3}}?",
      "choices": ["{{4/5}}", "{{2/6}}", "{{12/8}}", "{{8/12}}"],
      "answer": 3,
      "why": ["You added 2 to the top and bottom. To make an equivalent fraction, you multiply, not add.", "You only changed the denominator. You must multiply the top AND bottom by the same number.", "This is upside down. {{12/8}} is more than 1, but {{2/3}} is less than 1.", null],
      "explain": "Multiply the numerator and denominator by 4: {{2/3}} = {{8/12}}. The answer is <b>{{8/12}}</b>.",
      "hint": "What number can you multiply both 2 and 3 by?"
    },
    {
      "id": "m4-020", "skill": "MA.4.FR.1", "standard": "MA.4.FR.1.4", "difficulty": 2, "type": "mc",
      "stem": "Which statement correctly compares {{3/8}} and {{2/5}}?",
      "choices": ["{{3/8}} &gt; {{2/5}} because 3 &gt; 2", "{{3/8}} &gt; {{2/5}} because 8 &gt; 5", "{{3/8}} &lt; {{2/5}} because {{15/40}} &lt; {{16/40}}", "{{3/8}} = {{2/5}} because both are less than {{1/2}}"],
      "answer": 2,
      "why": ["You can't compare just the numerators when the denominators are different.", "A bigger denominator means smaller pieces, not a bigger fraction.", null, "Both are less than {{1/2}}, but that doesn't make them equal. You need a common denominator to tell which is bigger."],
      "explain": "Use the common denominator 40: {{3/8}} = {{15/40}} and {{2/5}} = {{16/40}}. Since 15 &lt; 16, <b>{{3/8}} &lt; {{2/5}}</b>.",
      "hint": "Rename both fractions with a denominator of 40."
    },
    {
      "id": "m4-021", "skill": "MA.4.FR.1", "standard": "MA.4.FR.1.2", "difficulty": 2, "type": "multi",
      "stem": "Which are equal to <b>0.4</b>? Select ALL that apply.",
      "choices": ["{{4/10}}", "{{40/100}}", "{{4/100}}", "0.40", "{{1/4}}"],
      "answer": [0, 1, 3],
      "why": [null, null, "{{4/100}} = 0.04, which is 4 hundredths, not 4 tenths.", null, "{{1/4}} = {{25/100}} = 0.25, not 0.4. The 4 in the denominator doesn't make it 0.4."],
      "explain": "0.4 is 4 tenths = {{4/10}}. That is the same as 40 hundredths: {{40/100}} = 0.40. So {{4/10}}, {{40/100}} and 0.40 are all equal to 0.4.",
      "hint": "0.4 means 4 tenths. How many hundredths is that?"
    },
    {
      "id": "m4-022", "skill": "MA.4.FR.1", "standard": "MA.4.FR.1.4", "difficulty": 3, "type": "mc",
      "stem": "Which comparison is <b>true</b>?",
      "choices": ["{{1 1/8}} &lt; {{7/6}}", "{{5/4}} &lt; {{7/6}}", "{{1 1/8}} &gt; {{5/4}}", "{{9/8}} &gt; {{1 1/8}}"],
      "answer": 0,
      "why": [null, "{{5/4}} = {{1 1/4}} and {{7/6}} = {{1 1/6}}. Fourths are bigger than sixths, so {{5/4}} is greater.", "{{5/4}} = {{1 1/4}}. One eighth is smaller than one fourth, so {{1 1/8}} is less than {{5/4}}.", "{{9/8}} and {{1 1/8}} are the same amount: 8 eighths make 1 whole, plus 1 more eighth."],
      "explain": "Write each as a mixed number: {{7/6}} = {{1 1/6}} and {{5/4}} = {{1 1/4}}. All have 1 whole, so compare the unit fractions: {{1/8}} &lt; {{1/6}} &lt; {{1/4}}. So <b>{{1 1/8}} &lt; {{7/6}}</b> is true.",
      "hint": "Change the improper fractions to mixed numbers, then compare the fraction parts."
    },
    {
      "id": "m4-023", "skill": "MA.4.FR.1", "standard": "MA.4.FR.1.1", "difficulty": 3, "type": "numeric",
      "stem": "Jamal shaded {{1 4/10}} grids. How many <b>hundredths</b> did he shade? Fill in the blank: {{1 4/10}} = <b>?</b> hundredths. Enter your answer as a number.",
      "answer": "140",
      "explain": "1 whole = 100 hundredths, and {{4/10}} = {{40/100}}. 100 + 40 = <b>140</b> hundredths, so {{1 4/10}} = {{140/100}}.",
      "hint": "How many hundredths are in one whole? How many are in {{4/10}}?"
    },
    {
      "id": "m4-024", "skill": "MA.4.FR.2", "standard": "MA.4.FR.2.2", "difficulty": 1, "type": "numeric",
      "stem": "Find the sum: {{5/8}} + {{2/8}}. Enter your answer as a fraction.",
      "answer": "7/8",
      "explain": "The pieces are the same size (eighths). 5 eighths + 2 eighths = 7 eighths = <b>{{7/8}}</b>.",
      "hint": "Add the numerators. Does the size of the pieces change?"
    },
    {
      "id": "m4-025", "skill": "MA.4.FR.2", "standard": "MA.4.FR.2.1", "difficulty": 1, "type": "mc",
      "stem": "Which shows a correct way to decompose {{4/5}}?",
      "choices": ["{{2/3}} + {{2/2}}", "{{1/5}} + {{1/5}} + {{2/5}}", "{{1/5}} + {{3/5}} + {{1/5}}", "{{3/5}} + {{1/10}}"],
      "answer": 1,
      "why": ["You split up the numerator and the denominator. The pieces must all be fifths.", null, "1 + 3 + 1 = 5, so this adds to {{5/5}}, not {{4/5}}.", "Fifths and tenths are different-size pieces. {{3/5}} + {{1/10}} = {{7/10}}, not {{4/5}}."],
      "explain": "{{4/5}} is 4 pieces that are each {{1/5}}. {{1/5}} + {{1/5}} + {{2/5}} = {{4/5}} because 1 + 1 + 2 = 4 fifths.",
      "hint": "All the pieces should be fifths, and the numerators should add to 4."
    },
    {
      "id": "m4-026", "skill": "MA.4.FR.2", "standard": "MA.4.FR.2.2", "difficulty": 2, "type": "numeric",
      "stem": "Find the difference: {{3 1/4}} − {{1 3/4}}. Enter your answer as a fraction or mixed number.",
      "answer": "1 2/4",
      "accept": ["1 1/2", "6/4", "3/2", "1.5"],
      "explain": "You can't take {{3/4}} from {{1/4}}, so regroup: {{3 1/4}} = {{2 5/4}}. Then {{2 5/4}} − {{1 3/4}} = <b>{{1 2/4}}</b>, which is the same as {{1 1/2}}.",
      "hint": "Trade 1 whole for {{4/4}} so you have enough fourths."
    },
    {
      "id": "m4-027", "skill": "MA.4.FR.2", "standard": "MA.4.FR.2.4", "difficulty": 2, "type": "mc",
      "stem": "What is 4 × {{2/3}}?",
      "choices": ["{{8/12}}", "{{6/7}}", "{{8/3}}", "{{6/3}}"],
      "answer": 2,
      "why": ["You multiplied the denominator too. 4 groups of thirds are still thirds.", "You added 4 to both the numerator and denominator. This is multiplication!", null, "You added 4 + 2 instead of multiplying 4 × 2."],
      "explain": "4 × {{2/3}} means 4 groups of {{2/3}}: {{2/3}} + {{2/3}} + {{2/3}} + {{2/3}} = {{8/3}}. The answer is <b>{{8/3}}</b> (or {{2 2/3}}).",
      "hint": "Think of it as adding {{2/3}} four times."
    },
    {
      "id": "m4-028", "skill": "MA.4.FR.2", "standard": "MA.4.FR.2.4", "difficulty": 2, "type": "multi",
      "stem": "Which are equal to 3 × {{2/5}}? Select ALL that apply.",
      "choices": ["{{2/5}} + {{2/5}} + {{2/5}}", "{{6/5}}", "6 × {{1/5}}", "{{6/15}}", "{{5/6}}"],
      "answer": [0, 1, 2],
      "why": [null, null, null, "You multiplied the denominator by 3 too. The pieces are still fifths.", "This is upside down. 3 × {{2/5}} is more than 1, but {{5/6}} is less than 1."],
      "explain": "3 × {{2/5}} = {{6/5}}. Adding {{2/5}} three times gives {{6/5}}, and 6 × {{1/5}} is also {{6/5}}.",
      "hint": "First find 3 × {{2/5}}, then check which choices match."
    },
    {
      "id": "m4-029", "skill": "MA.4.FR.2", "standard": "MA.4.FR.2.3", "difficulty": 2, "type": "mc",
      "stem": "What is {{3/10}} + {{45/100}}?",
      "choices": ["{{48/110}}", "{{48/100}}", "{{75/110}}", "{{75/100}}"],
      "answer": 3,
      "why": ["You added the numerators and the denominators. First rename tenths as hundredths.", "You added 3 hundredths, but {{3/10}} is 30 hundredths.", "You renamed {{3/10}} correctly, but then added the denominators. Hundredths plus hundredths are still hundredths.", null],
      "explain": "Rename {{3/10}} = {{30/100}}. Then {{30/100}} + {{45/100}} = <b>{{75/100}}</b>.",
      "hint": "Change {{3/10}} into hundredths first."
    },
    {
      "id": "m4-030", "skill": "MA.4.FR.2", "standard": "MA.4.FR.2.2", "difficulty": 3, "type": "numeric",
      "stem": "Find the difference: {{4 1/6}} − {{2 5/6}}. Enter your answer as a fraction or mixed number.",
      "answer": "1 2/6",
      "accept": ["1 1/3", "8/6", "4/3"],
      "explain": "Regroup 1 whole as {{6/6}}: {{4 1/6}} = {{3 7/6}}. Then {{3 7/6}} − {{2 5/6}}: 3 − 2 = 1 and {{7/6}} − {{5/6}} = {{2/6}}. The answer is <b>{{1 2/6}}</b> (which equals {{1 1/3}}).",
      "hint": "You can't subtract 5 sixths from 1 sixth, so trade a whole for 6 sixths."
    },
    {
      "id": "m4-031", "skill": "MA.4.FR.2", "standard": "MA.4.FR.2.4", "difficulty": 3, "type": "mc",
      "stem": "Kai says 5 × {{3/4}} = {{15/20}}. Which statement is correct?",
      "choices": ["Kai is correct.", "Kai is wrong; 5 × {{3/4}} = {{15/4}}, which is {{3 3/4}}.", "Kai is wrong; 5 × {{3/4}} = {{8/4}}, which is 2.", "Kai is wrong; 5 × {{3/4}} = {{3/20}}."],
      "answer": 1,
      "why": ["{{15/20}} is less than 1, but 5 groups of {{3/4}} must be more than 1. Kai multiplied the denominator too.", null, "This adds 5 + 3 instead of multiplying.", "This only multiplies the denominator. Multiply the whole number by the numerator."],
      "explain": "5 × {{3/4}} means 5 groups of 3 fourths = 15 fourths = {{15/4}}. 12 fourths make 3 wholes, so {{15/4}} = <b>{{3 3/4}}</b>. Kai wrongly multiplied the denominator by 5.",
      "hint": "Is 5 groups of almost 1 whole going to be less than 1?"
    },
    {
      "id": "m4-032", "skill": "MA.4.AR.1", "standard": "MA.4.AR.1.1", "difficulty": 1, "type": "numeric",
      "stem": "Each box holds 24 crayons. How many crayons are in 15 boxes? Enter your answer as a number.",
      "answer": "360",
      "explain": "15 equal groups of 24: 15 × 24 = 10 × 24 + 5 × 24 = 240 + 120 = <b>360</b> crayons.",
      "hint": "Equal groups means multiply."
    },
    {
      "id": "m4-033", "skill": "MA.4.AR.1", "standard": "MA.4.AR.1.2", "difficulty": 1, "type": "mc",
      "stem": "Maya ate {{2/8}} of a pizza and her brother ate {{3/8}} of the same pizza. What fraction of the pizza did they eat in all?",
      "choices": ["{{5/16}}", "{{5/8}}", "{{6/8}}", "{{1/8}}"],
      "answer": 1,
      "why": ["You added the denominators. The pieces are still eighths.", null, "You multiplied 2 × 3. 'In all' means add.", "You subtracted. 'In all' means put the amounts together."],
      "explain": "{{2/8}} + {{3/8}} = 5 eighths = <b>{{5/8}}</b> of the pizza.",
      "hint": "'In all' means combine. Add the eighths."
    },
    {
      "id": "m4-034", "skill": "MA.4.AR.1", "standard": "MA.4.AR.1.1", "difficulty": 2, "type": "mc",
      "stem": "59 people are going on a field trip to the Kennedy Space Center. Each van holds 8 people. What is the fewest number of vans needed?",
      "choices": ["7", "3", "8", "67"],
      "answer": 2,
      "why": ["7 vans only carry 7 × 8 = 56 people. The other 3 people still need a ride!", "3 is the remainder: the number of people left over, not the number of vans.", null, "You added 59 + 8. Sharing people into vans means divide."],
      "explain": "59 ÷ 8 = 7 R3. Seven full vans carry 56 people, and 3 people are left, so one more van is needed: <b>8 vans</b>.",
      "hint": "Divide, then decide what to do with the people left over."
    },
    {
      "id": "m4-035", "skill": "MA.4.AR.1", "standard": "MA.4.AR.1.3", "difficulty": 2, "type": "numeric",
      "stem": "A granola recipe uses {{3/4}} cup of oats per batch. How many cups of oats are needed for 6 batches? Enter your answer as a fraction or mixed number.",
      "answer": "18/4",
      "accept": ["4 2/4", "4 1/2", "9/2", "4.5"],
      "explain": "6 × {{3/4}} = {{18/4}}. 16 fourths make 4 wholes, with 2 fourths left: <b>{{4 2/4}}</b> = {{4 1/2}} cups.",
      "hint": "Multiply 6 by the numerator. Keep fourths as the denominator."
    },
    {
      "id": "m4-036", "skill": "MA.4.AR.1", "standard": "MA.4.AR.1.1", "difficulty": 2, "type": "mc",
      "stem": "Priya buys 3 packs of stickers with 48 stickers in each pack. She shares all of them equally among 9 friends. How many stickers does each friend get?",
      "choices": ["16", "144", "5 R3", "60"],
      "answer": 0,
      "why": [null, "144 is the total number of stickers. You still need to share them among 9 friends.", "You divided only one pack (48 ÷ 9). There are 3 packs.", "You added 48 + 3 + 9. This is a multiply-then-divide problem."],
      "explain": "Step 1: 3 × 48 = 144 stickers. Step 2: 144 ÷ 9 = <b>16</b> stickers each. Check: 9 × 16 = 144.",
      "hint": "First find the total number of stickers."
    },
    {
      "id": "m4-037", "skill": "MA.4.AR.1", "standard": "MA.4.AR.1.1", "difficulty": 3, "type": "mc",
      "stem": "Ana has 250 beads. Each bracelet needs 12 beads. She makes as many bracelets as she can. How many beads are <b>left over</b>?",
      "choices": ["20", "21", "238", "10"],
      "answer": 3,
      "why": ["20 is the number of bracelets she can make. The question asks for leftover beads.", "She doesn't have enough beads for a 21st bracelet (21 × 12 = 252).", "You subtracted only one bracelet's beads.", null],
      "explain": "250 ÷ 12 = 20 R10, because 20 × 12 = 240 and 250 − 240 = 10. Ana makes 20 bracelets and has <b>10 beads</b> left over.",
      "hint": "Find how many beads 20 bracelets use."
    },
    {
      "id": "m4-038", "skill": "MA.4.AR.1", "standard": "MA.4.AR.1.2", "difficulty": 3, "type": "multi",
      "stem": "Leo walked {{5/6}} mile on Monday and {{4/6}} mile on Tuesday. Which statements are true? Select ALL that apply.",
      "choices": ["Leo walked {{9/6}} miles in all.", "Leo walked {{9/12}} mile in all.", "Leo walked {{1 3/6}} miles in all.", "Leo walked {{1/6}} mile farther on Monday than on Tuesday.", "Leo walked less than 1 mile in all."],
      "answer": [0, 2, 3],
      "why": [null, "You added the denominators. Sixths plus sixths are still sixths.", null, null, "{{9/6}} is more than {{6/6}}, which is 1 whole mile."],
      "explain": "{{5/6}} + {{4/6}} = {{9/6}} = {{1 3/6}} miles, which is more than 1 mile. Monday minus Tuesday: {{5/6}} − {{4/6}} = {{1/6}} mile.",
      "hint": "Find the total and the difference. Remember {{6/6}} = 1."
    },
    {
      "id": "m4-039", "skill": "MA.4.AR.2", "standard": "MA.4.AR.2.1", "difficulty": 1, "type": "mc",
      "stem": "Which equation is <b>true</b>?",
      "choices": ["36 ÷ 4 = 8 + 2", "7 × 3 = 3 + 7", "6 × 8 = 50 − 2", "45 − 5 = 45 ÷ 5"],
      "answer": 2,
      "why": ["36 ÷ 4 = 9 but 8 + 2 = 10. The sides don't match.", "Using the same numbers doesn't make it true. 7 × 3 = 21 but 3 + 7 = 10.", null, "45 − 5 = 40 but 45 ÷ 5 = 9."],
      "explain": "6 × 8 = 48 and 50 − 2 = 48. Both sides equal 48, so <b>6 × 8 = 50 − 2</b> is true.",
      "hint": "Find the value of each side of the equal sign."
    },
    {
      "id": "m4-040", "skill": "MA.4.AR.2", "standard": "MA.4.AR.2.2", "difficulty": 1, "type": "mc",
      "stem": "What number makes this equation true? 7 × <b>?</b> = 56",
      "choices": ["49", "8", "63", "9"],
      "answer": 1,
      "why": ["You subtracted 56 − 7. The equation uses multiplication.", null, "You added 56 + 7. Think: 7 times what is 56?", "7 × 9 = 63, not 56."],
      "explain": "7 × 8 = 56, so the missing number is <b>8</b>. You can also use division: 56 ÷ 7 = 8.",
      "hint": "Use the related division fact: 56 ÷ 7."
    },
    {
      "id": "m4-041", "skill": "MA.4.AR.2", "standard": "MA.4.AR.2.2", "difficulty": 2, "type": "numeric",
      "stem": "Find the value of n: 108 ÷ n = 9. Enter your answer as a number.",
      "answer": "12",
      "explain": "If 108 ÷ n = 9, then 9 × n = 108. 9 × 12 = 108, so <b>n = 12</b>.",
      "hint": "Rewrite it as a multiplication: 9 × n = 108."
    },
    {
      "id": "m4-042", "skill": "MA.4.AR.2", "standard": "MA.4.AR.2.2", "difficulty": 2, "type": "mc",
      "stem": "An aquarium in Florida has 72 fish split equally among 8 tanks. Which equation can be used to find f, the number of fish in each tank?",
      "choices": ["f = 72 × 8", "72 + 8 = f", "f ÷ 8 = 72", "8 × f = 72"],
      "answer": 3,
      "why": ["Multiplying gives a number much bigger than 72. The fish are being split up, so each tank has fewer than 72.", "Adding doesn't show sharing into equal groups.", "This says f is 8 times 72, but 72 is the total, not each tank's amount.", null],
      "explain": "8 tanks with f fish each make 72 fish in all: <b>8 × f = 72</b>. So f = 9.",
      "hint": "8 groups of how many make 72?"
    },
    {
      "id": "m4-043", "skill": "MA.4.AR.2", "standard": "MA.4.AR.2.1", "difficulty": 2, "type": "multi",
      "stem": "Which equations are <b>true</b>? Select ALL that apply.",
      "choices": ["4 × 15 = 6 × 10", "100 − 25 = 25 × 3", "48 ÷ 6 = 4 × 3", "9 × 9 = 80 + 1", "63 ÷ 7 = 7"],
      "answer": [0, 1, 3],
      "why": [null, null, "48 ÷ 6 = 8 but 4 × 3 = 12.", null, "63 ÷ 7 = 9, not 7."],
      "explain": "4 × 15 = 60 = 6 × 10. 100 − 25 = 75 = 25 × 3. 9 × 9 = 81 = 80 + 1. The other two have sides that don't match.",
      "hint": "Work out both sides of every equation."
    },
    {
      "id": "m4-044", "skill": "MA.4.AR.2", "standard": "MA.4.AR.2.2", "difficulty": 3, "type": "mc",
      "stem": "Mr. Diaz has 3 times as many stamps as Ken. Mr. Diaz has 87 stamps. Which equation and answer show k, the number of stamps Ken has?",
      "choices": ["k = 87 × 3; k = 261", "k + 3 = 87; k = 84", "3 × k = 87; k = 29", "3 × k = 87; k = 27"],
      "answer": 2,
      "why": ["Mr. Diaz has MORE stamps than Ken, so Ken must have fewer than 87.", "'3 times as many' means multiply, not add 3.", null, "The equation is right, but 3 × 27 = 81, not 87."],
      "explain": "Mr. Diaz's 87 stamps are 3 times Ken's: 3 × k = 87. 87 ÷ 3 = 29, and 3 × 29 = 87, so <b>k = 29</b>.",
      "hint": "Who has more stamps? Write a multiplication equation and use division to solve."
    },
    {
      "id": "m4-045", "skill": "MA.4.AR.3", "standard": "MA.4.AR.3.1", "difficulty": 1, "type": "mc",
      "stem": "Which number is <b>prime</b>?",
      "choices": ["21", "27", "29", "33"],
      "answer": 2,
      "why": ["21 = 3 × 7, so it has more than two factors. It's composite.", "27 = 3 × 9, so it's composite.", null, "33 = 3 × 11, so it's composite. Odd numbers are not always prime!"],
      "explain": "29 has only two factors: 1 and 29. The others can all be divided by 3. <b>29</b> is prime.",
      "hint": "A prime number has exactly two factors: 1 and itself."
    },
    {
      "id": "m4-046", "skill": "MA.4.AR.3", "standard": "MA.4.AR.3.2", "difficulty": 1, "type": "numeric",
      "stem": "The rule is <b>add 7</b>. The pattern is 5, 12, 19, 26, ... What is the next number? Enter your answer as a number.",
      "answer": "33",
      "explain": "26 + 7 = <b>33</b>.",
      "hint": "Apply the rule to the last number."
    },
    {
      "id": "m4-047", "skill": "MA.4.AR.3", "standard": "MA.4.AR.3.1", "difficulty": 2, "type": "multi",
      "stem": "Which numbers are factors of <b>36</b>? Select ALL that apply.",
      "choices": ["4", "8", "9", "12", "72"],
      "answer": [0, 2, 3],
      "why": [null, "36 ÷ 8 = 4 R4, so 8 is not a factor of 36.", null, null, "72 is a multiple of 36 (36 × 2), not a factor."],
      "explain": "4 × 9 = 36 and 3 × 12 = 36, so 4, 9 and 12 are factors. 8 doesn't divide 36 evenly, and 72 is a multiple, not a factor.",
      "hint": "A factor divides into 36 with no remainder."
    },
    {
      "id": "m4-048", "skill": "MA.4.AR.3", "standard": "MA.4.AR.3.1", "difficulty": 2, "type": "mc",
      "stem": "How many <b>factor pairs</b> does 24 have?",
      "choices": ["3", "8", "4", "5"],
      "answer": 2,
      "why": ["You may have forgotten 1 × 24. Every number has 1 and itself as a pair.", "24 has 8 factors, but they make only 4 pairs.", null, "You may have counted a pair twice, like 4 × 6 and 6 × 4."],
      "explain": "The factor pairs are 1 × 24, 2 × 12, 3 × 8 and 4 × 6. That is <b>4</b> pairs.",
      "hint": "Start with 1 × 24 and work up: 2, 3, 4, ..."
    },
    {
      "id": "m4-049", "skill": "MA.4.AR.3", "standard": "MA.4.AR.3.2", "difficulty": 2, "type": "mc",
      "stem": "A pattern starts at 3. The rule is <b>multiply by 2, then subtract 1</b>. What is the 5th term?",
      "choices": ["48", "25", "35", "33"],
      "answer": 3,
      "why": ["You only multiplied by 2 and forgot to subtract 1 each time.", "You added 8 to 17. The rule is multiply by 2, then subtract 1.", "You added 1 instead of subtracting 1 at the last step.", null],
      "explain": "3, then 3 × 2 − 1 = 5, then 5 × 2 − 1 = 9, then 9 × 2 − 1 = 17, then 17 × 2 − 1 = <b>33</b>.",
      "hint": "Write out all five terms, using the full rule each time."
    },
    {
      "id": "m4-050", "skill": "MA.4.AR.3", "standard": "MA.4.AR.3.2", "difficulty": 3, "type": "mc",
      "stem": "A pattern starts at 4, and the rule is <b>add 6</b>. Which statement about the pattern is true?",
      "choices": ["The terms go even, odd, even, odd.", "Every term is even because 4 is even and adding an even number to an even number gives an even number.", "The 10th term is 60.", "Every term is a multiple of 4."],
      "answer": 1,
      "why": ["Adding 6 (an even number) to an even number always gives an even number, so the pattern never switches to odd.", null, "The 10th term is 4 plus nine jumps of 6: 4 + 54 = 58.", "The second term is 10, which is not a multiple of 4."],
      "explain": "The pattern is 4, 10, 16, 22, 28, ... Even + even = even, so <b>every term is even</b>.",
      "hint": "Write the first few terms and look for something that always stays the same."
    },
    {
      "id": "m4-051", "skill": "MA.4.M.1", "standard": "MA.4.M.1.2", "difficulty": 1, "type": "mc",
      "stem": "How many inches are in <b>4 feet</b>?",
      "choices": ["40", "4", "48", "12"],
      "answer": 2,
      "why": ["There are 12 inches in a foot, not 10.", "Inches are smaller than feet, so you need MORE inches than feet.", null, "12 inches is only 1 foot. You need 4 feet."],
      "explain": "1 foot = 12 inches, so 4 feet = 4 × 12 = <b>48</b> inches.",
      "hint": "How many inches are in 1 foot?"
    },
    {
      "id": "m4-052", "skill": "MA.4.M.1", "standard": "MA.4.M.1.1", "difficulty": 1, "type": "mc",
      "stem": "Which tool is best for measuring the <b>liquid volume</b> of water in a pitcher?",
      "choices": ["a ruler", "a measuring cup", "a bathroom scale", "a thermometer"],
      "answer": 1,
      "why": ["A ruler measures length, not how much liquid there is.", null, "A scale measures weight, not liquid volume.", "A thermometer measures temperature."],
      "explain": "Liquid volume tells how much liquid there is, measured in cups, liters or milliliters. A <b>measuring cup</b> is the right tool.",
      "hint": "What tool has marks for cups or milliliters?"
    },
    {
      "id": "m4-053", "skill": "MA.4.M.1", "standard": "MA.4.M.1.2", "difficulty": 2, "type": "mc",
      "stem": "A road trip to Orlando takes <b>3 hours 15 minutes</b>. How many minutes is that?",
      "choices": ["315", "180", "195", "45"],
      "answer": 2,
      "why": ["You wrote the 3 and the 15 side by side. An hour has 60 minutes, not 100.", "180 minutes is just the 3 hours. Add the extra 15 minutes.", null, "You multiplied 3 × 15. Change the hours to minutes first."],
      "explain": "3 hours = 3 × 60 = 180 minutes. Add 15: 180 + 15 = <b>195</b> minutes.",
      "hint": "Each hour is 60 minutes."
    },
    {
      "id": "m4-054", "skill": "MA.4.M.1", "standard": "MA.4.M.1.2", "difficulty": 2, "type": "numeric",
      "stem": "A bag of potting soil has a mass of 5 kilograms. How many <b>grams</b> is that? Enter your answer as a number.",
      "answer": "5000",
      "explain": "1 kilogram = 1,000 grams, so 5 kilograms = 5 × 1,000 = <b>5,000</b> grams.",
      "hint": "How many grams are in 1 kilogram?"
    },
    {
      "id": "m4-055", "skill": "MA.4.M.1", "standard": "MA.4.M.1.2", "difficulty": 2, "type": "multi",
      "stem": "Which amounts are equal to <b>2 gallons</b>? Select ALL that apply.",
      "choices": ["8 quarts", "16 pints", "32 cups", "4 quarts", "16 cups"],
      "answer": [0, 1, 2],
      "why": [null, null, null, "4 quarts is only 1 gallon.", "16 cups is only 1 gallon."],
      "explain": "1 gallon = 4 quarts = 8 pints = 16 cups. So 2 gallons = 8 quarts = 16 pints = 32 cups.",
      "hint": "Start with 1 gallon = 4 quarts, 1 quart = 2 pints, 1 pint = 2 cups."
    },
    {
      "id": "m4-056", "skill": "MA.4.M.1", "standard": "MA.4.M.1.2", "difficulty": 3, "type": "mc",
      "stem": "Grace has a ribbon that is <b>3 yards</b> long. She cuts it into pieces that are each <b>9 inches</b> long. How many pieces can she cut?",
      "choices": ["4", "12", "36", "108"],
      "answer": 1,
      "why": ["4 pieces only use 36 inches, which is 1 yard. The ribbon is 3 yards long.", null, "36 is the number of inches in 1 yard, not the number of pieces.", "108 is the length of the ribbon in inches. You still need to divide by 9."],
      "explain": "1 yard = 36 inches, so 3 yards = 3 × 36 = 108 inches. 108 ÷ 9 = <b>12</b> pieces.",
      "hint": "Change yards to inches first."
    },
    {
      "id": "m4-057", "skill": "MA.4.M.2", "standard": "MA.4.M.2.2", "difficulty": 1, "type": "mc",
      "stem": "Sam pays for a $1.35 juice with a $5.00 bill. How much change should he get?",
      "choices": ["$4.35", "$3.75", "$6.35", "$3.65"],
      "answer": 3,
      "why": ["You subtracted the smaller digit from the bigger one in each place. You need to regroup.", "Check the regrouping: 10 − 5 = 5 hundredths, and 9 − 3 = 6 tenths.", "You added. Change is the amount paid minus the cost.", null],
      "explain": "$5.00 − $1.35. Regroup $5.00 as 4 dollars, 9 dimes, 10 pennies. 10 − 5 = 5, 9 − 3 = 6, 4 − 1 = 3. The change is <b>$3.65</b>. Check: $3.65 + $1.35 = $5.00.",
      "hint": "Count up from $1.35 to $5.00."
    },
    {
      "id": "m4-058", "skill": "MA.4.M.2", "standard": "MA.4.M.2.1", "difficulty": 1, "type": "mc",
      "stem": "A movie starts at <b>2:45 p.m.</b> and lasts <b>1 hour 30 minutes</b>. What time does it end?",
      "choices": ["3:75 p.m.", "4:15 p.m.", "3:15 p.m.", "4:45 p.m."],
      "answer": 1,
      "why": ["An hour has 60 minutes, so 75 minutes isn't a time on a clock. 75 minutes is 1 hour 15 minutes.", null, "You added only 30 minutes. Don't forget the 1 hour.", "You added 2 hours. The movie is 1 hour 30 minutes."],
      "explain": "2:45 + 1 hour = 3:45. Then add 30 minutes: 15 minutes gets to 4:00, and 15 more gets to <b>4:15 p.m.</b>",
      "hint": "Add the hour first, then jump to the next whole hour."
    },
    {
      "id": "m4-059", "skill": "MA.4.M.2", "standard": "MA.4.M.2.1", "difficulty": 2, "type": "mc",
      "stem": "Diego rides his bike 3 laps around a trail. Each lap is 2,450 meters. Then he rides 875 meters home. How many meters does he ride in all?",
      "choices": ["3,325 meters", "7,350 meters", "8,225 meters", "8,125 meters"],
      "answer": 2,
      "why": ["You added one lap and the ride home. He rode 3 laps.", "That's just the 3 laps. Add the 875 meters home.", null, "Check your adding: 7,350 + 875 = 8,225. Watch the regrouping."],
      "explain": "Step 1: 3 × 2,450 = 7,350 meters. Step 2: 7,350 + 875 = <b>8,225</b> meters.",
      "hint": "First find the distance for 3 laps."
    },
    {
      "id": "m4-060", "skill": "MA.4.M.2", "standard": "MA.4.M.2.2", "difficulty": 2, "type": "numeric",
      "stem": "Ella buys 2 notebooks for $2.49 each and a pen for $0.89. How much does she spend in all, in dollars? Enter your answer as a decimal.",
      "answer": "5.87",
      "explain": "Notebooks: $2.49 + $2.49 = $4.98. Add the pen: $4.98 + $0.89 = <b>$5.87</b>.",
      "hint": "Add the two notebooks first, then the pen."
    },
    {
      "id": "m4-061", "skill": "MA.4.M.2", "standard": "MA.4.M.2.2", "difficulty": 2, "type": "multi",
      "stem": "Jorge has $10.00 to spend at a store.<table class='data'><tr><th>Item</th><th>Price</th></tr><tr><td>Book</td><td>$6.75</td></tr><tr><td>Puzzle</td><td>$4.50</td></tr><tr><td>Cards</td><td>$3.20</td></tr><tr><td>Ball</td><td>$5.60</td></tr></table>Which pairs of items can he buy with his $10.00? Select ALL that apply.",
      "choices": ["Book and Puzzle", "Book and Cards", "Puzzle and Ball", "Cards and Ball", "Puzzle and Cards"],
      "answer": [1, 3, 4],
      "why": ["$6.75 + $4.50 = $11.25, which is more than $10.00.", null, "$4.50 + $5.60 = $10.10. That's 10 cents too much!", null, null],
      "explain": "Book + Cards = $9.95, Cards + Ball = $8.80, Puzzle + Cards = $7.70. These are all $10.00 or less. Book + Puzzle = $11.25 and Puzzle + Ball = $10.10 cost too much.",
      "hint": "Add each pair and compare the total to $10.00."
    },
    {
      "id": "m4-062", "skill": "MA.4.M.2", "standard": "MA.4.M.2.1", "difficulty": 3, "type": "numeric",
      "stem": "A swim meet in Jacksonville started at <b>9:40 a.m.</b> and ended at <b>1:15 p.m.</b> How many minutes long was the swim meet? Enter your answer as a number.",
      "answer": "215",
      "explain": "9:40 to 10:00 is 20 minutes. 10:00 to 1:00 is 3 hours = 180 minutes. 1:00 to 1:15 is 15 minutes. Total: 20 + 180 + 15 = <b>215</b> minutes.",
      "hint": "Jump to 10:00 first, then count whole hours, then the extra minutes."
    },
    {
      "id": "m4-063", "skill": "MA.4.GR.1", "standard": "MA.4.GR.1.1", "difficulty": 1, "type": "mc",
      "stem": "An angle measures <b>120°</b>. What kind of angle is it?",
      "choices": ["acute", "right", "obtuse", "straight"],
      "answer": 2,
      "why": ["Acute angles are less than 90°.", "A right angle is exactly 90°.", null, "A straight angle is exactly 180°."],
      "explain": "120° is more than 90° but less than 180°, so it is <b>obtuse</b>.",
      "hint": "Compare 120° to 90° and 180°."
    },
    {
      "id": "m4-064", "skill": "MA.4.GR.1", "standard": "MA.4.GR.1.3", "difficulty": 1, "type": "mc",
      "stem": "A right angle is split into two angles. One angle measures <b>35°</b>. What is the measure of the other angle?",
      "choices": ["145°", "55°", "65°", "125°"],
      "answer": 1,
      "why": ["You subtracted from 180°. A right angle is 90°.", null, "Check your subtraction: 90 − 35 = 55.", "You added 90 + 35. The parts must add up to 90°."],
      "explain": "The two parts add up to 90°. 90° − 35° = <b>55°</b>.",
      "hint": "How many degrees are in a right angle?"
    },
    {
      "id": "m4-065", "skill": "MA.4.GR.1", "standard": "MA.4.GR.1.3", "difficulty": 2, "type": "mc",
      "stem": "A straight angle is split into two angles. One angle measures <b>65°</b>. What is the measure of the other angle?",
      "choices": ["25°", "125°", "115°", "245°"],
      "answer": 2,
      "why": ["You subtracted from 90°. A straight angle is 180°.", "Check your subtraction: 180 − 65 = 115.", null, "You added 180 + 65. The two parts must add up to 180°."],
      "explain": "A straight angle is 180°. 180° − 65° = <b>115°</b>.",
      "hint": "A straight angle measures 180°."
    },
    {
      "id": "m4-066", "skill": "MA.4.GR.1", "standard": "MA.4.GR.1.1", "difficulty": 2, "type": "multi",
      "stem": "Which angle measures are <b>acute</b>? Select ALL that apply.",
      "choices": ["45°", "89°", "90°", "100°", "15°"],
      "answer": [0, 1, 4],
      "why": [null, null, "90° is a right angle, not acute. Acute means LESS than 90°.", "100° is more than 90°, so it is obtuse.", null],
      "explain": "Acute angles are less than 90°: <b>45°, 89° and 15°</b>.",
      "hint": "Acute means less than a right angle."
    },
    {
      "id": "m4-067", "skill": "MA.4.GR.1", "standard": "MA.4.GR.1.2", "difficulty": 2, "type": "mc",
      "stem": "Ruby measures an angle that is clearly <b>smaller than a right angle</b>. She reads 130° on her protractor. What most likely happened?",
      "choices": ["The angle really is 130°.", "She read the wrong scale; the angle is 50°.", "The angle is 230°.", "She read the wrong scale; the angle is 40°."],
      "answer": 1,
      "why": ["An angle smaller than a right angle must be less than 90°, so it can't be 130°.", null, "A protractor only goes to 180°, and this angle is less than 90°.", "The two scales add to 180°: 180 − 130 = 50, not 40."],
      "explain": "The two scales on a protractor add to 180°. If one scale says 130°, the other says 180° − 130° = 50°. Since the angle is acute, the answer is <b>50°</b>.",
      "hint": "Is the angle acute or obtuse? Use that to pick the right scale."
    },
    {
      "id": "m4-068", "skill": "MA.4.GR.1", "standard": "MA.4.GR.1.3", "difficulty": 3, "type": "numeric",
      "stem": "A straight angle is split into three angles that do not overlap. Two of the angles measure <b>47°</b> and <b>68°</b>. What is the measure of the third angle, in degrees? Enter your answer as a number.",
      "answer": "65",
      "explain": "A straight angle is 180°. 47° + 68° = 115°. 180° − 115° = <b>65°</b>.",
      "hint": "Add the two known angles, then subtract from 180°."
    },
    {
      "id": "m4-069", "skill": "MA.4.GR.2", "standard": "MA.4.GR.2.1", "difficulty": 1, "type": "mc",
      "stem": "A rectangular rug is 9 feet long and 6 feet wide. What is its <b>area</b>?",
      "choices": ["30 square feet", "15 square feet", "54 square feet", "36 square feet"],
      "answer": 2,
      "why": ["30 feet is the perimeter (distance around), not the area.", "You added the length and width. Area means multiply.", null, "You multiplied 6 × 6. Use the length (9) times the width (6)."],
      "explain": "Area = length × width = 9 × 6 = <b>54 square feet</b>.",
      "hint": "Area of a rectangle = length × width."
    },
    {
      "id": "m4-070", "skill": "MA.4.GR.2", "standard": "MA.4.GR.2.1", "difficulty": 1, "type": "mc",
      "stem": "A rectangle is 12 cm long and 5 cm wide. What is its <b>perimeter</b>?",
      "choices": ["60 cm", "17 cm", "22 cm", "34 cm"],
      "answer": 3,
      "why": ["60 is the area (12 × 5). Perimeter is the distance around.", "You added only one length and one width. A rectangle has four sides.", "You added only three sides.", null],
      "explain": "Perimeter = 12 + 5 + 12 + 5 = <b>34 cm</b>.",
      "hint": "Add all four sides."
    },
    {
      "id": "m4-071", "skill": "MA.4.GR.2", "standard": "MA.4.GR.2.1", "difficulty": 2, "type": "numeric",
      "stem": "A rectangular garden has an area of 72 square meters. Its length is 9 meters. What is its width, in meters? Enter your answer as a number.",
      "answer": "8",
      "explain": "Area = length × width, so 9 × width = 72. 72 ÷ 9 = <b>8</b> meters.",
      "hint": "9 times what number equals 72?"
    },
    {
      "id": "m4-072", "skill": "MA.4.GR.2", "standard": "MA.4.GR.2.1", "difficulty": 2, "type": "mc",
      "stem": "A rectangular picture frame has a perimeter of 30 inches. Its length is 9 inches. What is its width?",
      "choices": ["21 inches", "12 inches", "6 inches", "3 inches"],
      "answer": 2,
      "why": ["You subtracted only one length. The rectangle has two lengths and two widths.", "12 inches is the total of BOTH widths. Divide by 2 to get one width.", null, "3 inches is way too small: 9 + 3 + 9 + 3 = 24, not 30. Subtract both lengths from the perimeter, then split what is left between the two widths."],
      "explain": "Two lengths: 9 + 9 = 18 inches. That leaves 30 − 18 = 12 inches for the two widths. 12 ÷ 2 = <b>6 inches</b>.",
      "hint": "Subtract BOTH lengths from the perimeter first."
    },
    {
      "id": "m4-073", "skill": "MA.4.GR.2", "standard": "MA.4.GR.2.2", "difficulty": 2, "type": "multi",
      "stem": "Which rectangles have an <b>area of 36 square units</b>? Select ALL that apply.",
      "choices": ["4 units by 9 units", "6 units by 6 units", "8 units by 10 units", "3 units by 12 units", "2 units by 16 units"],
      "answer": [0, 1, 3],
      "why": [null, null, "8 × 10 = 80. Its PERIMETER is 36 units, but its area is 80 square units.", null, "2 × 16 = 32. Its perimeter is 36 units, but its area is 32 square units."],
      "explain": "4 × 9 = 36, 6 × 6 = 36 and 3 × 12 = 36. The other two have a perimeter of 36, not an area of 36.",
      "hint": "Multiply the length by the width for each rectangle."
    },
    {
      "id": "m4-074", "skill": "MA.4.GR.2", "standard": "MA.4.GR.2.1", "difficulty": 3, "type": "mc",
      "stem": "A rectangular patio has a perimeter of 26 meters and a length of 8 meters. What is the <b>area</b> of the patio?",
      "choices": ["40 square meters", "144 square meters", "208 square meters", "26 square meters"],
      "answer": 0,
      "why": [null, "You subtracted only one length (26 − 8 = 18) and used 18 as the width.", "You multiplied the perimeter by the length. First find the width.", "Area and perimeter are different. The area is not the same as the perimeter."],
      "explain": "Two lengths: 8 + 8 = 16 m. Two widths: 26 − 16 = 10 m, so one width is 5 m. Area = 8 × 5 = <b>40 square meters</b>.",
      "hint": "Use the perimeter to find the width first."
    },
    {
      "id": "m4-075", "skill": "MA.4.DP.1", "standard": "MA.4.DP.1.2", "difficulty": 1, "type": "mc",
      "stem": "Five students counted the shells they found on Clearwater Beach: 12, 15, 9, 20, 15. What is the <b>range</b>?",
      "choices": ["15", "11", "20", "8"],
      "answer": 1,
      "why": ["15 is the mode (the value that shows up most). Range is greatest minus least.", null, "20 is the greatest value. Subtract the least value from it.", "You subtracted the first number (12). Use the least number, 9."],
      "explain": "Greatest = 20, least = 9. Range = 20 − 9 = <b>11</b>.",
      "hint": "Range = greatest value − least value."
    },
    {
      "id": "m4-076", "skill": "MA.4.DP.1", "standard": "MA.4.DP.1.2", "difficulty": 1, "type": "mc",
      "stem": "Here are the goals scored in 7 soccer games: 3, 7, 7, 2, 9, 7, 3. What is the <b>mode</b>?",
      "choices": ["7", "3", "9", "38"],
      "answer": 0,
      "why": [null, "3 appears twice, but 7 appears three times.", "9 is the greatest value, not the most common one.", "38 is the total of all the goals. The mode is the value that appears most often."],
      "explain": "7 appears 3 times, more than any other number. The mode is <b>7</b>.",
      "hint": "Which number appears the most times?"
    },
    {
      "id": "m4-077", "skill": "MA.4.DP.1", "standard": "MA.4.DP.1.2", "difficulty": 2, "type": "numeric",
      "stem": "The heights of five sunflowers, in inches, are 14, 8, 21, 10 and 17. What is the <b>median</b> height? Enter your answer as a number.",
      "answer": "14",
      "explain": "Put the data in order: 8, 10, 14, 17, 21. The middle value is <b>14</b>.",
      "hint": "Put the numbers in order first, then find the middle."
    },
    {
      "id": "m4-078", "skill": "MA.4.DP.1", "standard": "MA.4.DP.1.1", "difficulty": 2, "type": "mc",
      "stem": "A class measured caterpillars. The table shows the data from their line plot.<table class='data'><tr><th>Length (inches)</th><th>Number of caterpillars</th></tr><tr><td>{{1/4}}</td><td>2</td></tr><tr><td>{{2/4}}</td><td>3</td></tr><tr><td>{{3/4}}</td><td>4</td></tr><tr><td>1</td><td>1</td></tr></table>How many caterpillars are <b>longer than {{1/2}} inch</b>?",
      "choices": ["5", "8", "4", "10"],
      "answer": 0,
      "why": [null, "{{2/4}} is equal to {{1/2}}, so those 3 caterpillars are not longer than {{1/2}} inch.", "You counted only the {{3/4}}-inch caterpillars. The 1-inch caterpillar is longer than {{1/2}} too.", "10 is the total number of caterpillars."],
      "explain": "{{3/4}} and 1 are longer than {{1/2}}. 4 + 1 = <b>5</b> caterpillars. ({{2/4}} equals {{1/2}}, so it doesn't count.)",
      "hint": "Which lengths are more than {{1/2}}? Remember {{2/4}} = {{1/2}}."
    },
    {
      "id": "m4-079", "skill": "MA.4.DP.1", "standard": "MA.4.DP.1.2", "difficulty": 2, "type": "multi",
      "stem": "Use the caterpillar data.<table class='data'><tr><th>Length (inches)</th><th>Number of caterpillars</th></tr><tr><td>{{1/4}}</td><td>2</td></tr><tr><td>{{2/4}}</td><td>3</td></tr><tr><td>{{3/4}}</td><td>4</td></tr><tr><td>1</td><td>1</td></tr></table>Which statements are true? Select ALL that apply.",
      "choices": ["10 caterpillars were measured.", "The mode is {{3/4}} inch.", "The range is 1 inch.", "The range is {{3/4}} inch.", "The mode is 4."],
      "answer": [0, 1, 3],
      "why": [null, null, "1 inch is the greatest length. The range is greatest minus least: 1 − {{1/4}}.", null, "4 is how many caterpillars had the most common length. The mode is the length itself, {{3/4}} inch."],
      "explain": "2 + 3 + 4 + 1 = 10 caterpillars. The most common length is {{3/4}} inch (4 caterpillars). Range = 1 − {{1/4}} = {{3/4}} inch.",
      "hint": "Mode is a length, not a count. Range is greatest minus least."
    },
    {
      "id": "m4-080", "skill": "MA.4.DP.1", "standard": "MA.4.DP.1.3", "difficulty": 3, "type": "numeric",
      "stem": "Use the caterpillar data.<table class='data'><tr><th>Length (inches)</th><th>Number of caterpillars</th></tr><tr><td>{{1/4}}</td><td>2</td></tr><tr><td>{{2/4}}</td><td>3</td></tr><tr><td>{{3/4}}</td><td>4</td></tr><tr><td>1</td><td>1</td></tr></table>If all the caterpillars that are <b>{{2/4}} inch or shorter</b> lined up end to end, how many inches long would the line be? Enter your answer as a number, fraction or mixed number.",
      "answer": "2",
      "accept": ["8/4"],
      "explain": "The {{1/4}}-inch caterpillars: 2 × {{1/4}} = {{2/4}}. The {{2/4}}-inch caterpillars: 3 × {{2/4}} = {{6/4}}. Total: {{2/4}} + {{6/4}} = {{8/4}} = <b>2</b> inches.",
      "hint": "Find the total length for each size, then add."
    },
    {
      "id": "m4-081", "skill": "MA.4.AR.3", "standard": "MA.4.AR.3.2", "difficulty": 3, "type": "numeric",
      "stem": "Pattern A starts at 0 and the rule is <b>add 6</b>. Pattern B starts at 0 and the rule is <b>add 4</b>. After 0, what is the first number that appears in <b>both</b> patterns? Enter your answer as a number.",
      "answer": "12",
      "explain": "Pattern A: 0, 6, 12, 18, 24, ... Pattern B: 0, 4, 8, 12, 16, ... The first number after 0 in both lists is <b>12</b>. It is a multiple of both 6 and 4.",
      "hint": "Write the first five terms of each pattern and look for a match."
    },
    {
      "id": "m4-082", "skill": "MA.4.GR.2", "standard": "MA.4.GR.2.2", "difficulty": 3, "type": "mc",
      "stem": "Two rectangular pens each have a perimeter of 20 feet. Pen A is 6 feet by 4 feet. Pen B is 9 feet by 1 foot. Which statement is true?",
      "choices": ["The pens have the same area because they have the same perimeter.", "Pen A has the greater area: 24 square feet compared with 9 square feet.", "Pen B has the greater area because it is longer.", "Each pen has an area of 20 square feet."],
      "answer": 1,
      "why": ["Rectangles with the same perimeter can have different areas. Multiply to check!", null, "Being longer doesn't mean more area. Pen B is very skinny: 9 × 1 = 9 square feet.", "20 feet is the perimeter. Area is length × width, which is different for each pen."],
      "explain": "Pen A: 6 × 4 = 24 square feet. Pen B: 9 × 1 = 9 square feet. Same perimeter, different areas, and <b>Pen A has the greater area</b>.",
      "hint": "Find the area of each pen with length × width."
    },
    {
      "id": "m4-083", "skill": "MA.4.FR.1", "standard": "MA.4.FR.1.3", "difficulty": 2, "type": "multi",
      "stem": "Which fractions are equivalent to {{3/4}}? Select ALL that apply.",
      "choices": ["{{6/8}}", "{{9/12}}", "{{4/5}}", "{{75/100}}", "{{3/8}}"],
      "answer": [0, 1, 3],
      "why": [null, null, "You added 1 to the top and bottom. Equivalent fractions come from multiplying, not adding.", null, "You changed only the denominator. Eighths are smaller pieces, so you need 6 of them, not 3."],
      "explain": "Multiply the top and bottom of {{3/4}} by the same number: × 2 gives {{6/8}}, × 3 gives {{9/12}}, × 25 gives {{75/100}}.",
      "hint": "What did the denominator get multiplied by? Do the same to the numerator."
    }
  ]
});
