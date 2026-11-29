KIDS_BANK.register({
  "subject": "cs",
  "grade": 5,
  "benchmarks": {
    "CS.5.AP.1": "Predict what loops do and count how many times they run",
    "CS.5.AP.2": "Trace how variables change as a program runs",
    "CS.5.AP.3": "Use if / elif / else and choose the right condition",
    "CS.5.AP.4": "Define and call functions with parameters",
    "CS.5.AP.5": "Store, change and loop through lists",
    "CS.5.CSY.1": "Hardware, software, input-process-output and troubleshooting",
    "CS.5.DA.1": "Binary numbers up to 4 bits",
    "CS.5.DA.2": "Collect, clean and display data fairly",
    "CS.5.NI.1": "How data travels in packets with addresses and routers",
    "CS.5.NI.2": "Strong passwords, phishing and protecting accounts",
    "CS.5.IC.1": "Privacy, digital footprints and citing sources",
    "CS.5.IC.2": "Accessibility, fairness and who technology helps or leaves out"
  },
  "skills": [
    {
      "id": "CS.5.AP",
      "strand": "Algorithms & Programming",
      "name": "Code: loops, variables, functions, lists",
      "desc": "Read and predict Python and pseudocode with loops, variables, if/elif/else, functions with parameters and lists, and find bugs."
    },
    {
      "id": "CS.5.CSY",
      "strand": "Computing Systems",
      "name": "How computers work",
      "desc": "Explain what hardware parts and software do, follow input-process-output, and troubleshoot problems step by step."
    },
    {
      "id": "CS.5.DA",
      "strand": "Data",
      "name": "Binary & data",
      "desc": "Convert 4-bit binary numbers, and collect, clean and display data in fair, honest ways."
    },
    {
      "id": "CS.5.NI",
      "strand": "Networks & the Internet",
      "name": "Packets & cybersecurity",
      "desc": "Describe how data travels in packets through routers to IP addresses, and protect accounts with strong passwords and by spotting phishing."
    },
    {
      "id": "CS.5.IC",
      "strand": "Impacts of Computing",
      "name": "Privacy, credit & fairness",
      "desc": "Protect privacy, manage your digital footprint, cite sources, and think about accessibility and who technology might leave out."
    }
  ],
  "lessons": [
    {
      "skill": "CS.5.AP",
      "title": "Reading Code Like a Computer",
      "bigIdea": "To predict what code does, trace it line by line and keep track of every variable, exactly the way the computer does.",
      "html": "<p>Computers run code <b>one line at a time, top to bottom</b>. To predict the output, be the computer: keep a little table of each variable and update it every time a line changes it.</p><p><b>Variables</b> are labeled boxes. <code>score = score + 5</code> means: take what's in the box, add 5, put the result back.</p><p><b>Loops:</b> <code>for i in range(4):</code> runs 4 times, with i = 0, 1, 2, 3. <code>range(1, 4)</code> gives 1, 2, 3: it stops BEFORE the last number.</p><p><b>Conditions:</b> with <code>if / elif / else</code>, Python checks from the top and runs only the FIRST block that is true.</p><p><b>Functions</b> are named mini-programs. Values you pass in, like <code>greet(\"Ana\")</code>, fill the <b>parameters</b>. A function does nothing until it is called.</p><p><b>Lists</b> hold many values. The first item is at index 0, so <code>pets[0]</code> is the first pet.</p><div class='callout'><b>Common mistakes:</b> thinking range(4) includes 4, forgetting a list starts at index 0, and running every elif instead of just the first true one.</div>",
      "example": {
        "problem": "What does this print?<pre>total = 0\nfor i in range(3):\n    total = total + 4\nprint(total)</pre>",
        "steps": [
          "Before the loop, total = 0.",
          "range(3) runs the loop 3 times.",
          "total becomes 4, then 8, then 12.",
          "print runs once, after the loop."
        ],
        "answer": "12"
      },
      "tips": [
        "Make a trace table: one column per variable.",
        "Count loop runs from the range: range(n) runs n times."
      ]
    },
    {
      "skill": "CS.5.CSY",
      "title": "Inside the Machine",
      "bigIdea": "Hardware and software work together to take input, process it and produce output, and good troubleshooting tests one possible cause at a time.",
      "html": "<p>Every computer follows the same pattern: <b>input → process → output</b>, plus <b>storage</b> to save things for later.</p><ul><li><b>Processor (CPU):</b> the part that follows instructions and does calculations.</li><li><b>Memory (RAM):</b> holds what you are working on right now. It is cleared when the power goes off.</li><li><b>Storage:</b> a drive that keeps your files even when the computer is off.</li><li><b>Software:</b> the programs. The <b>operating system</b> runs the hardware and the apps; <b>apps</b> do specific jobs.</li></ul><p>A smart thermostat is a computer too: its sensor gives input (the temperature), its chip processes (is it too cold?), and it outputs (turn the heater on).</p><div class='callout'><b>Troubleshoot like a scientist:</b> Notice what works and what doesn't. Guess the most likely cause. Try the simplest fix first. Change ONE thing at a time, and test again.</div><p>Clues matter. If the printer works for one laptop but not another, the printer is fine, so look at the laptop that has the problem.</p>",
      "example": {
        "problem": "A game freezes on Kai's tablet but other apps work fine. What should he try first?",
        "steps": [
          "Notice the clue: other apps work, so the tablet itself is OK.",
          "The problem is likely the game app.",
          "Simplest fix first: close the game and open it again.",
          "If that fails, restart the tablet or update the game."
        ],
        "answer": "Close and reopen the game"
      },
      "tips": [
        "Simple fixes first, then bigger ones.",
        "Use what DOES work as a clue."
      ]
    },
    {
      "skill": "CS.5.DA",
      "title": "Binary and Honest Data",
      "bigIdea": "Each binary place is worth double the one to its right, and good data is collected fairly, checked for mistakes and shown honestly.",
      "html": "<p>Computers store numbers in <b>binary</b>, using only 0 and 1. In a 4-bit number the places are worth <b>8, 4, 2, 1</b>, from left to right.</p><div class='callout'><b>Binary to decimal:</b> add the place values that have a 1. <b>Decimal to binary:</b> take the biggest place value that fits, subtract, and keep going.</div><p>With 4 bits the biggest number is 1111 = 8 + 4 + 2 + 1 = 15. Since 0000 = 0 also counts, 4 bits can make 16 different patterns.</p><p><b>Data</b> helps us answer questions, but only if we handle it well:</p><ul><li><b>Collect fairly:</b> ask a group that represents everyone, not just your friends.</li><li><b>Clean it:</b> a value that makes no sense (a classroom at 99 degrees) is probably a mistake.</li><li><b>Show it honestly:</b> line graphs show change over time, bar graphs compare groups. Watch for graphs whose axis doesn't start at 0, which makes small differences look huge.</li></ul>",
      "example": {
        "problem": "Write 13 in 4-bit binary.",
        "steps": [
          "The biggest place that fits in 13 is 8. 13 − 8 = 5.",
          "4 fits in 5. 5 − 4 = 1.",
          "2 doesn't fit in 1, so that place is 0.",
          "1 fits. 1 − 1 = 0. Places 8, 4, 2, 1 → 1, 1, 0, 1."
        ],
        "answer": "1101"
      },
      "tips": [
        "Write 8 4 2 1 above the bits every time.",
        "Check the axis of every graph before you compare bars."
      ]
    },
    {
      "skill": "CS.5.NI",
      "title": "Packets, Routers and Safe Accounts",
      "bigIdea": "Data travels in small addressed packets that routers pass along, and your accounts stay safe with strong, unique passwords and a sharp eye for tricks.",
      "html": "<p>When you send a video, it is chopped into thousands of small <b>packets</b>. Each packet is labeled with the <b>IP address</b> of where it is going, where it came from, and its number in the order.</p><p><b>Routers</b> are like mail sorters. Each router looks at a packet's address and sends it one step closer. Packets from the same video can take different routes and arrive out of order. The receiving computer puts them back in order and asks again for any that got lost.</p><div class='callout'><b>Account safety:</b> long passwords, a different password for each account, two-step verification, and never typing your password because a message told you to.</div><p><b>Phishing</b> messages try to trick you into giving away passwords. Clues: they rush you (\"act in 24 hours!\"), ask for your password, have strange sender addresses or links, or offer prizes that are too good to be true.</p><p>Installing <b>updates</b> matters too, because updates fix security holes attackers could use.</p>",
      "example": {
        "problem": "A file is split into 6 packets. Packets 2 and 5 are lost. How many packets are sent in all?",
        "steps": [
          "First, all 6 packets are sent.",
          "The receiver notices numbers 2 and 5 are missing and asks for them again.",
          "2 more packets are sent.",
          "6 + 2 = 8."
        ],
        "answer": "8"
      },
      "tips": [
        "Routers forward packets one hop at a time toward the IP address.",
        "Urgent + asks for password = phishing."
      ]
    },
    {
      "skill": "CS.5.IC",
      "title": "Your Footprint, Their Work, Everyone's Tech",
      "bigIdea": "What you post can last forever, other people's work deserves credit, and technology should be designed so it works for everyone.",
      "html": "<p>Everything you do online leaves a <b>digital footprint</b>: posts, photos, comments, even searches. It can be copied and saved, so think before you post. Ask permission before posting photos of friends.</p><p>Apps often ask for <b>permissions</b> like your location, camera or contacts. Only allow what the app really needs to do its job.</p><div class='callout'><b>Give credit:</b> When you use facts, pictures or words from someone else, <b>cite</b> the source (author, title, website, date). Copying someone's words as if they were yours is <b>plagiarism</b>. Put their ideas in your own words or use quotation marks, and cite them either way.</div><p><b>Technology for everyone:</b> Designers make choices that help or leave people out. Alt text lets screen readers describe pictures. Using shapes as well as colors helps color-blind players. A voice app tested only on adults may not understand kids. That is a kind of <b>bias</b>.</p><p>Ask: <i>Who is this for? Who might it leave out?</i></p>",
      "example": {
        "problem": "A game shows friends in green and enemies in red. Who might have trouble, and how can you fix it?",
        "steps": [
          "Some people are red-green color-blind and see both colors as similar.",
          "Those players can't tell friends from enemies.",
          "Add a second clue that doesn't need color, like a shape or a label."
        ],
        "answer": "Color-blind players; add shapes or labels"
      },
      "tips": [
        "Only allow the permissions an app truly needs.",
        "Own words + citation = honest work."
      ]
    }
  ],
  "passages": [],
  "items": [
    {
      "id": "c5-001",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.1",
      "difficulty": 1,
      "type": "numeric",
      "stem": "How many times does this program print <code>Hi</code>?<pre>for i in range(4):\n    print(\"Hi\")</pre>Enter a number.",
      "answer": "4",
      "explain": "range(4) gives i = 0, 1, 2, 3. That is 4 times through the loop, so Hi prints 4 times.",
      "hint": "range(n) runs n times."
    },
    {
      "id": "c5-002",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.1",
      "difficulty": 1,
      "type": "numeric",
      "stem": "What does this program print?<pre>total = 0\nfor i in range(5):\n    total = total + 3\nprint(total)</pre>Enter a number.",
      "answer": "15",
      "explain": "The loop runs 5 times and adds 3 each time: 3, 6, 9, 12, 15. The print is not indented, so it runs once, after the loop.",
      "hint": "How many times does 3 get added?"
    },
    {
      "id": "c5-003",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "What does this program print?<pre>for i in range(1, 4):\n    print(i)</pre>",
      "choices": [
        "1 2 3 4 (one per line)",
        "0 1 2 3 (one per line)",
        "1 2 3 (one per line)",
        "0 1 2 (one per line)"
      ],
      "answer": 2,
      "why": [
        "range stops BEFORE the second number, so 4 is not included.",
        "range(1, 4) starts at 1, not 0.",
        null,
        "This range starts at 1, not 0."
      ],
      "explain": "range(1, 4) starts at 1 and stops before 4, so i is 1, then 2, then 3.",
      "hint": "Where does the range start, and where does it stop?"
    },
    {
      "id": "c5-004",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Which loop prints <code>*</code> exactly 6 times?",
      "choices": [
        "<pre>for i in range(1, 6):\n    print(\"*\")</pre>",
        "<pre>for i in range(6):\n    print(\"*\")</pre>",
        "<pre>for i in range(7):\n    print(\"*\")</pre>",
        "<pre>for i in range(0, 6, 2):\n    print(\"*\")</pre>"
      ],
      "answer": 1,
      "why": [
        "range(1, 6) is 1, 2, 3, 4, 5: only 5 times.",
        null,
        "range(7) runs 7 times.",
        "Counting by 2 gives 0, 2, 4: only 3 times."
      ],
      "explain": "range(6) gives 0, 1, 2, 3, 4, 5: six values, so six stars.",
      "hint": "List out the numbers each range makes."
    },
    {
      "id": "c5-005",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.1",
      "difficulty": 3,
      "type": "numeric",
      "stem": "How many numbers does this program print?<pre>for i in range(2, 11, 2):\n    print(i)</pre>Enter a number.",
      "answer": "5",
      "explain": "range(2, 11, 2) starts at 2, counts by 2, and stops before 11: 2, 4, 6, 8, 10. That is 5 numbers.",
      "hint": "The third number in range is the step size."
    },
    {
      "id": "c5-006",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.1",
      "difficulty": 3,
      "type": "numeric",
      "stem": "What does this program print?<pre>x = 1\nfor i in range(4):\n    x = x * 2\nprint(x)</pre>Enter a number.",
      "answer": "16",
      "explain": "x doubles each time through the loop: 1 → 2 → 4 → 8 → 16. The loop runs 4 times.",
      "hint": "Make a table: write x after each loop."
    },
    {
      "id": "c5-007",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.2",
      "difficulty": 1,
      "type": "numeric",
      "stem": "What does this program print?<pre>a = 5\na = a + 2\nprint(a)</pre>Enter a number.",
      "answer": "7",
      "explain": "a starts as 5. The line a = a + 2 takes the old value 5, adds 2, and stores 7 back in a.",
      "hint": "Work out the right side first, then store it in the variable."
    },
    {
      "id": "c5-008",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "What does the line <code>coins = 10</code> do in Python?",
      "choices": [
        "Checks whether coins is equal to 10",
        "Stores the value 10 in a variable named coins",
        "Prints the number 10",
        "Adds 10 to coins"
      ],
      "answer": 1,
      "why": [
        "Checking for equal uses two equal signs: ==.",
        null,
        "Nothing is printed without print().",
        "To add 10 you'd write coins = coins + 10."
      ],
      "explain": "One equal sign means <b>assign</b>: put the value on the right into the variable on the left.",
      "hint": "In code, = means 'store', not 'is equal to'."
    },
    {
      "id": "c5-009",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.2",
      "difficulty": 2,
      "type": "numeric",
      "stem": "What does this program print?<pre>x = 4\ny = x + 3\nx = 10\nprint(y)</pre>Enter a number.",
      "answer": "7",
      "explain": "When y = x + 3 runs, x is 4, so y gets 7. Changing x to 10 later does NOT go back and change y.",
      "hint": "y is calculated once, when its line runs."
    },
    {
      "id": "c5-010",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "What does this program print?<pre>score = 0\nlives = 3\nscore = score + 50\nlives = lives - 1\nscore = score + 25\nlives = lives - 1\nprint(score, lives)</pre>",
      "choices": [
        "75 3",
        "75 1",
        "50 1",
        "1 75"
      ],
      "answer": 1,
      "why": [
        "lives goes down by 1 twice, so it doesn't stay at 3.",
        null,
        "score gets 50 AND 25 added.",
        "print shows score first, then lives."
      ],
      "explain": "score: 0 → 50 → 75. lives: 3 → 2 → 1. print(score, lives) shows 75 1.",
      "hint": "Track each variable in its own column."
    },
    {
      "id": "c5-011",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "Jada wants to swap the values of a and b. What does her program print?<pre>a = 3\nb = 8\na = b\nb = a\nprint(a, b)</pre>",
      "choices": [
        "8 3",
        "3 8",
        "8 8",
        "3 3"
      ],
      "answer": 2,
      "why": [
        "That's what Jada wanted, but after a = b the old 3 is gone.",
        "The values do change: a = b copies 8 into a.",
        null,
        "b is never set to 3. a becomes 8 first."
      ],
      "explain": "a = b makes a equal 8. Now both are 8, so b = a just copies 8 into b. The 3 is lost! To swap you need a third variable: temp = a, a = b, b = temp.",
      "hint": "After the line a = b, what is in a?"
    },
    {
      "id": "c5-012",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.3",
      "difficulty": 1,
      "type": "mc",
      "stem": "What does this program print?<pre>temp = 30\nif temp &gt; 25:\n    print(\"Shorts\")\nelse:\n    print(\"Jacket\")</pre>",
      "choices": [
        "Shorts",
        "Jacket",
        "Shorts and Jacket",
        "Nothing"
      ],
      "answer": 0,
      "why": [
        null,
        "30 > 25 is true, so the else part is skipped.",
        "Only one of the two blocks runs.",
        "One of the two blocks always runs with if/else."
      ],
      "explain": "30 is greater than 25, so the condition is true and the if block prints Shorts.",
      "hint": "Is 30 &gt; 25 true or false?"
    },
    {
      "id": "c5-013",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.3",
      "difficulty": 2,
      "type": "mc",
      "stem": "A ride lets you on if you are <b>at least</b> 48 inches tall. Which condition is correct?",
      "choices": [
        "<code>height &gt; 48</code>",
        "<code>height &gt;= 48</code>",
        "<code>height &lt;= 48</code>",
        "<code>height == 48</code>"
      ],
      "answer": 1,
      "why": [
        "This leaves out someone who is exactly 48 inches.",
        null,
        "This lets on short riders and keeps out tall ones.",
        "This only lets on people who are exactly 48 inches."
      ],
      "explain": "'At least 48' means 48 or more, which is height &gt;= 48.",
      "hint": "Should someone exactly 48 inches tall get on?"
    },
    {
      "id": "c5-014",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.3",
      "difficulty": 2,
      "type": "mc",
      "stem": "What does this program print?<pre>score = 85\nif score &gt;= 90:\n    print(\"A\")\nelif score &gt;= 80:\n    print(\"B\")\nelse:\n    print(\"C\")</pre>",
      "choices": [
        "A",
        "B",
        "C",
        "B and C"
      ],
      "answer": 1,
      "why": [
        "85 is not &gt;= 90.",
        null,
        "else only runs if every condition above it is false, but 85 &gt;= 80 is true.",
        "Once one block runs, the rest are skipped."
      ],
      "explain": "85 &gt;= 90 is false, so Python checks the elif. 85 &gt;= 80 is true, so it prints B and skips the else.",
      "hint": "Check the conditions from the top."
    },
    {
      "id": "c5-015",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.3",
      "difficulty": 2,
      "type": "numeric",
      "stem": "What does this program print?<pre>count = 0\nfor n in [3, 8, 12, 5, 10]:\n    if n &gt; 6:\n        count = count + 1\nprint(count)</pre>Enter a number.",
      "answer": "3",
      "explain": "Check each number: 3 no, 8 yes, 12 yes, 5 no, 10 yes. count goes up 3 times.",
      "hint": "Which numbers are greater than 6?"
    },
    {
      "id": "c5-016",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.3",
      "difficulty": 3,
      "type": "mc",
      "stem": "Mila wants a score of 95 to print A. What does her program print, and why?<pre>score = 95\nif score &gt;= 80:\n    print(\"B\")\nelif score &gt;= 90:\n    print(\"A\")</pre>",
      "choices": [
        "A, because 95 &gt;= 90",
        "B, because the first true condition runs and the rest are skipped",
        "A and B, because both conditions are true",
        "Nothing, because the conditions are in the wrong order"
      ],
      "answer": 1,
      "why": [
        "Python never reaches the elif, because the if was already true.",
        null,
        "With if/elif, only ONE block runs.",
        "Something does print: the first true block."
      ],
      "explain": "95 &gt;= 80 is true, so B prints and the elif is skipped. Fix: check the bigger number first (score &gt;= 90 on top).",
      "hint": "Python stops at the first true condition."
    },
    {
      "id": "c5-017",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.4",
      "difficulty": 1,
      "type": "mc",
      "stem": "What does this program print?<pre>def greet(name):\n    print(\"Hello, \" + name + \"!\")\n\ngreet(\"Ana\")</pre>",
      "choices": [
        "Hello, Ana!",
        "Hello, name!",
        "greet(Ana)",
        "Nothing is printed"
      ],
      "answer": 0,
      "why": [
        null,
        "name is a parameter. It holds the value passed in, \"Ana\".",
        "The function runs the code inside it, it doesn't print its own call.",
        "The last line calls the function, so it runs."
      ],
      "explain": "Calling greet(\"Ana\") puts \"Ana\" into the parameter name, then prints Hello, Ana!",
      "hint": "What value goes into name?"
    },
    {
      "id": "c5-018",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.4",
      "difficulty": 2,
      "type": "numeric",
      "stem": "In Python, <code>\"*\" * 3</code> makes <code>***</code>. How many stars does this program print in all?<pre>def stars(n):\n    print(\"*\" * n)\n\nstars(3)\nstars(2)</pre>Enter a number.",
      "answer": "5",
      "explain": "stars(3) prints *** and stars(2) prints **. 3 + 2 = 5 stars.",
      "hint": "Each call uses its own value of n."
    },
    {
      "id": "c5-019",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.4",
      "difficulty": 2,
      "type": "numeric",
      "stem": "How many times does this program print <code>Go team!</code>?<pre>def cheer():\n    print(\"Go team!\")\n\nfor i in range(3):\n    cheer()\ncheer()</pre>Enter a number.",
      "answer": "4",
      "explain": "cheer() is called 3 times inside the loop, and once more after the loop (it's not indented). 3 + 1 = 4.",
      "hint": "Look at the indentation of the last line."
    },
    {
      "id": "c5-020",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.4",
      "difficulty": 2,
      "type": "mc",
      "stem": "What does this program print?<pre>def say_bye():\n    print(\"Bye\")\n\nprint(\"Hi\")</pre>",
      "choices": [
        "Hi",
        "Bye",
        "Bye, then Hi",
        "Hi, then Bye"
      ],
      "answer": 0,
      "why": [
        null,
        "say_bye is defined but never called.",
        "Defining a function does not run it.",
        "The function is never called, so Bye never prints."
      ],
      "explain": "<code>def</code> only teaches Python the function. The code inside runs only when you call say_bye(), and this program never does.",
      "hint": "Is say_bye() ever called?"
    },
    {
      "id": "c5-021",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.4",
      "difficulty": 3,
      "type": "numeric",
      "stem": "What does this program print?<pre>def total_legs(dogs, birds):\n    print(dogs * 4 + birds * 2)\n\ntotal_legs(3, 2)</pre>Enter a number.",
      "answer": "16",
      "explain": "Arguments fill parameters in order: dogs = 3, birds = 2. 3 × 4 + 2 × 2 = 12 + 4 = 16.",
      "hint": "The first value goes into the first parameter."
    },
    {
      "id": "c5-022",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.5",
      "difficulty": 1,
      "type": "mc",
      "stem": "What does this program print?<pre>pets = [\"cat\", \"dog\", \"fish\"]\nprint(pets[0])</pre>",
      "choices": [
        "cat",
        "dog",
        "fish",
        "0"
      ],
      "answer": 0,
      "why": [
        null,
        "dog is at index 1. Lists start counting at 0.",
        "fish is at index 2.",
        "pets[0] gives the item at index 0, not the number 0."
      ],
      "explain": "List positions (indexes) start at 0, so pets[0] is the first item, cat.",
      "hint": "What index does the first item have?"
    },
    {
      "id": "c5-023",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.5",
      "difficulty": 1,
      "type": "mc",
      "stem": "What does this program print?<pre>colors = [\"red\", \"blue\", \"green\", \"yellow\"]\nprint(colors[2])</pre>",
      "choices": [
        "red",
        "blue",
        "green",
        "yellow"
      ],
      "answer": 2,
      "why": [
        "red is at index 0.",
        "blue is the 2nd item, but it's at index 1.",
        null,
        "yellow is at index 3."
      ],
      "explain": "Counting from 0: red is 0, blue is 1, green is 2.",
      "hint": "Start counting at 0."
    },
    {
      "id": "c5-024",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.5",
      "difficulty": 2,
      "type": "numeric",
      "stem": "<code>len()</code> tells how many items are in a list. What does this program print?<pre>nums = [4, 7, 1]\nnums.append(9)\nprint(len(nums))</pre>Enter a number.",
      "answer": "4",
      "explain": "The list starts with 3 items. append(9) adds one more to the end: [4, 7, 1, 9]. len is 4.",
      "hint": "append adds one item."
    },
    {
      "id": "c5-025",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.5",
      "difficulty": 2,
      "type": "numeric",
      "stem": "What does this program print?<pre>total = 0\nfor n in [2, 5, 3, 6]:\n    total = total + n\nprint(total)</pre>Enter a number.",
      "answer": "16",
      "explain": "The loop visits each item: 0 + 2 = 2, + 5 = 7, + 3 = 10, + 6 = 16.",
      "hint": "n takes each value in the list, one at a time."
    },
    {
      "id": "c5-026",
      "skill": "CS.5.AP",
      "standard": "CS.5.AP.5",
      "difficulty": 3,
      "type": "mc",
      "stem": "What does this program print?<pre>snacks = [\"apple\", \"chips\", \"grapes\"]\nsnacks[1] = \"carrots\"\nsnacks.append(\"nuts\")\nprint(snacks)</pre>",
      "choices": [
        "<code>['carrots', 'chips', 'grapes', 'nuts']</code>",
        "<code>['apple', 'carrots', 'grapes', 'nuts']</code>",
        "<code>['apple', 'chips', 'carrots', 'grapes', 'nuts']</code>",
        "<code>['nuts', 'apple', 'carrots', 'grapes']</code>"
      ],
      "answer": 1,
      "why": [
        "Index 1 is the second item, chips, not the first.",
        null,
        "snacks[1] = ... REPLACES the item, it doesn't insert a new one.",
        "append adds to the END of the list."
      ],
      "explain": "snacks[1] = \"carrots\" replaces chips (index 1). append adds nuts at the end.",
      "hint": "Which item is at index 1?"
    },
    {
      "id": "c5-027",
      "skill": "CS.5.CSY",
      "standard": "CS.5.CSY.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which part of a computer keeps your saved files even when the power is off?",
      "choices": [
        "Memory (RAM)",
        "Storage drive",
        "Processor (CPU)",
        "Monitor"
      ],
      "answer": 1,
      "why": [
        "RAM holds what you're using right now and is cleared when the power goes off.",
        null,
        "The CPU follows instructions. It doesn't keep files.",
        "A monitor shows output. It doesn't save anything."
      ],
      "explain": "A storage drive (like an SSD or hard drive) keeps files saved even when the computer is turned off.",
      "hint": "Which part is for saving long-term?"
    },
    {
      "id": "c5-028",
      "skill": "CS.5.CSY",
      "standard": "CS.5.CSY.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "What is the main job of the processor (CPU)?",
      "choices": [
        "To show pictures",
        "To follow instructions and do calculations",
        "To connect to Wi-Fi",
        "To keep the computer cool"
      ],
      "answer": 1,
      "why": [
        "Pictures come out on the screen, an output device.",
        null,
        "A network chip handles Wi-Fi.",
        "Fans keep it cool."
      ],
      "explain": "The CPU is the 'brain' that carries out each instruction in a program, very fast.",
      "hint": "Which part does the thinking?"
    },
    {
      "id": "c5-029",
      "skill": "CS.5.CSY",
      "standard": "CS.5.CSY.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "A smart thermostat measures the room, decides if it is too cold, and turns on the heater. Which step is <b>processing</b>?",
      "choices": [
        "Measuring the temperature with a sensor",
        "Deciding whether the room is too cold",
        "Turning on the heater",
        "Plugging in the thermostat"
      ],
      "answer": 1,
      "why": [
        "Measuring is input: information comes in.",
        null,
        "Turning on the heater is output: an action goes out.",
        "That gives it power, but it isn't a step of input-process-output."
      ],
      "explain": "Input: the sensor reads the temperature. Process: the chip compares it to the setting. Output: it turns the heater on or off.",
      "hint": "Processing is when the computer works on the information."
    },
    {
      "id": "c5-030",
      "skill": "CS.5.CSY",
      "standard": "CS.5.CSY.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "A drawing app freezes, but other apps on the tablet work fine. What is the best first step?",
      "choices": [
        "Buy a new tablet.",
        "Close the drawing app and open it again.",
        "Delete all the other apps.",
        "Turn the brightness down."
      ],
      "answer": 1,
      "why": [
        "The tablet works fine, so it isn't broken.",
        null,
        "The other apps aren't the problem; they work.",
        "Brightness has nothing to do with a frozen app."
      ],
      "explain": "Other apps work, so the problem is just the drawing app. The simplest fix is to close and reopen it. If that fails, restart or update it.",
      "hint": "Which part is NOT working?"
    },
    {
      "id": "c5-031",
      "skill": "CS.5.CSY",
      "standard": "CS.5.CSY.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Rosa's laptop says <i>Storage full</i> when she tries to save a video. Which fix makes sense?",
      "choices": [
        "Turn up the screen brightness",
        "Delete files she doesn't need or move them to the cloud",
        "Plug in a different mouse",
        "Type the file name faster"
      ],
      "answer": 1,
      "why": [
        "Brightness doesn't change storage space.",
        null,
        "A mouse doesn't add space.",
        "Speed doesn't change how much space there is."
      ],
      "explain": "The error tells you the cause: no room left in storage. Freeing up space or moving files elsewhere fixes it.",
      "hint": "Read the error message: what is full?"
    },
    {
      "id": "c5-032",
      "skill": "CS.5.CSY",
      "standard": "CS.5.CSY.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "The class printer prints from Jay's laptop but not from Kim's laptop. Both are on the same Wi-Fi. Where should they look first?",
      "choices": [
        "The printer is broken.",
        "The Wi-Fi is down for everyone.",
        "Kim's laptop, such as its printer settings or connection",
        "Jay's laptop"
      ],
      "answer": 2,
      "why": [
        "It printed for Jay, so the printer works.",
        "Jay's laptop reached the printer over the same Wi-Fi.",
        null,
        "Jay's laptop works fine."
      ],
      "explain": "Compare what works and what doesn't. The printer and Wi-Fi worked for Jay, so the difference must be something about Kim's laptop.",
      "hint": "What is different between the case that works and the one that doesn't?"
    },
    {
      "id": "c5-033",
      "skill": "CS.5.DA",
      "standard": "CS.5.DA.1",
      "difficulty": 1,
      "type": "numeric",
      "stem": "Convert the binary number <code>0101</code> to decimal. Enter a number.",
      "answer": "5",
      "explain": "Place values 8 4 2 1. The 1s are at 4 and 1: 4 + 1 = 5.",
      "hint": "Write 8 4 2 1 above the bits."
    },
    {
      "id": "c5-034",
      "skill": "CS.5.DA",
      "standard": "CS.5.DA.1",
      "difficulty": 2,
      "type": "numeric",
      "stem": "Convert the binary number <code>1011</code> to decimal. Enter a number.",
      "answer": "11",
      "explain": "8 + 0 + 2 + 1 = 11.",
      "hint": "Add the place values with a 1 under them."
    },
    {
      "id": "c5-035",
      "skill": "CS.5.DA",
      "standard": "CS.5.DA.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Which is 9 in 4-bit binary?",
      "choices": [
        "1001",
        "1100",
        "0110",
        "1010"
      ],
      "answer": 0,
      "why": [
        null,
        "1100 = 8 + 4 = 12.",
        "0110 = 4 + 2 = 6.",
        "1010 = 8 + 2 = 10."
      ],
      "explain": "9 = 8 + 1, so the 8 and 1 places are 1: 1001.",
      "hint": "Biggest place that fits in 9 first."
    },
    {
      "id": "c5-036",
      "skill": "CS.5.DA",
      "standard": "CS.5.DA.1",
      "difficulty": 2,
      "type": "numeric",
      "stem": "What is the largest number you can show with 4 bits? Enter it in decimal.",
      "answer": "15",
      "explain": "The largest is 1111 = 8 + 4 + 2 + 1 = 15.",
      "hint": "Turn every bit on."
    },
    {
      "id": "c5-037",
      "skill": "CS.5.DA",
      "standard": "CS.5.DA.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "Binary <code>0011</code> is 3. If you shift every bit one place left to get <code>0110</code>, what happens to the number?",
      "choices": [
        "It goes up by 1.",
        "It doubles.",
        "It goes up by 10.",
        "It stays the same."
      ],
      "answer": 1,
      "why": [
        "0110 is 6, which is 3 more, not 1 more.",
        null,
        "Binary places are worth 2 times the place to the right, not 10.",
        "0110 = 4 + 2 = 6, which is different from 3."
      ],
      "explain": "0110 = 4 + 2 = 6, which is 2 × 3. Each bit moved to a place worth twice as much, so the number doubled.",
      "hint": "Convert 0110 to decimal."
    },
    {
      "id": "c5-038",
      "skill": "CS.5.DA",
      "standard": "CS.5.DA.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "A temperature sensor in a classroom saved these readings each hour: 21, 22, 22, 99, 23 (degrees Celsius). What is most likely true about the 99?",
      "choices": [
        "The classroom really got that hot for an hour.",
        "It is probably an error and should be checked.",
        "It is the most important reading.",
        "All the other readings are wrong."
      ],
      "answer": 1,
      "why": [
        "99 °C is almost boiling; people would have noticed!",
        null,
        "A reading that doesn't fit is a warning sign, not the most important one.",
        "Four readings agree with each other. The odd one out is the suspect."
      ],
      "explain": "Data cleaning means checking for values that don't make sense. 99 is far from the others and impossible for a classroom, so it is likely a sensor or typing error.",
      "hint": "Does that reading make sense?"
    },
    {
      "id": "c5-039",
      "skill": "CS.5.DA",
      "standard": "CS.5.DA.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which display best shows how a bean plant's height changed over 6 weeks?",
      "choices": [
        "A line graph",
        "A pie chart",
        "A single number",
        "A list of names"
      ],
      "answer": 0,
      "why": [
        null,
        "Pie charts show parts of a whole, not change over time.",
        "One number can't show change over 6 weeks.",
        "Names don't show heights."
      ],
      "explain": "Line graphs show how something changes over time, so you can see the plant grow week by week.",
      "hint": "Which graph shows change over time?"
    },
    {
      "id": "c5-040",
      "skill": "CS.5.DA",
      "standard": "CS.5.DA.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "The student council wants to know what lunch the whole school likes best. Which survey plan gives the fairest data?",
      "choices": [
        "Ask only the soccer team.",
        "Ask 5 random students from every grade.",
        "Ask only the student council members.",
        "Ask the lunch staff what they like."
      ],
      "answer": 1,
      "why": [
        "One team doesn't represent the whole school.",
        null,
        "A small group of friends isn't the whole school.",
        "The question is what students like."
      ],
      "explain": "A fair sample includes students from every part of the group you're asking about, chosen randomly so no group is left out.",
      "hint": "Who does the question ask about?"
    },
    {
      "id": "c5-041",
      "skill": "CS.5.DA",
      "standard": "CS.5.DA.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "A bar graph's vertical axis starts at 90 instead of 0. Team A scored 95 points and Team B scored 100, so Team B's bar looks about twice as tall. What is true?",
      "choices": [
        "Team B scored about twice as many points.",
        "Team B scored only 5 more points, about 5% more.",
        "Team A scored more points.",
        "The graph shows the data exactly fairly."
      ],
      "answer": 1,
      "why": [
        "The tall bar is a trick of the axis. 100 is not double 95.",
        null,
        "95 is less than 100.",
        "Starting the axis at 90 makes a small difference look huge."
      ],
      "explain": "100 − 95 = 5 points. Because the axis starts at 90, the bars show 5 and 10 above the bottom, so B looks twice as tall. Always check where the axis starts.",
      "hint": "Read the actual numbers, not just the bar heights."
    },
    {
      "id": "c5-042",
      "skill": "CS.5.NI",
      "standard": "CS.5.NI.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Every device on the internet has a number address so data can find it. What is this address called?",
      "choices": [
        "A password",
        "An IP address",
        "A username",
        "A file name"
      ],
      "answer": 1,
      "why": [
        "A password protects an account; it isn't an address.",
        null,
        "A username is for logging in, not for delivering data.",
        "A file name labels a file, not a device."
      ],
      "explain": "An IP address (like 192.168.1.20) tells routers where to deliver packets, the way a street address tells the mail carrier where to go.",
      "hint": "Think of a home address, but for computers."
    },
    {
      "id": "c5-043",
      "skill": "CS.5.NI",
      "standard": "CS.5.NI.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "What does a <b>router</b> do with a packet?",
      "choices": [
        "It reads the packet's address and sends it toward where it's going.",
        "It deletes packets that are too big.",
        "It turns the packet into a password.",
        "It prints the packet."
      ],
      "answer": 0,
      "why": [
        null,
        "Routers forward packets; they don't throw out normal ones.",
        "Passwords have nothing to do with routing.",
        "Routers pass data along; they don't print."
      ],
      "explain": "Routers are like mail sorters. Each router looks at the destination IP address and passes the packet one step closer.",
      "hint": "Think of a mail sorting center."
    },
    {
      "id": "c5-044",
      "skill": "CS.5.NI",
      "standard": "CS.5.NI.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Why are big files split into small packets before they travel over the internet?",
      "choices": [
        "So only the first packet has to arrive",
        "So pieces can take different routes, and if one is lost only that small piece is sent again",
        "So the file gets bigger",
        "So the file can't be put back together"
      ],
      "answer": 1,
      "why": [
        "Every packet must arrive to rebuild the whole file.",
        null,
        "Splitting doesn't make the file bigger on purpose.",
        "The packets are numbered so they CAN be put back together."
      ],
      "explain": "Small packets share the network well, can each find a good path, and if one gets lost, only that piece must be resent, not the whole file.",
      "hint": "What happens if something goes wrong in the middle?"
    },
    {
      "id": "c5-045",
      "skill": "CS.5.NI",
      "standard": "CS.5.NI.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Packets for a video call arrive at Lucas's computer numbered 1, 2, 4, 5, 3. What does his computer do?",
      "choices": [
        "Plays them in the order they arrived",
        "Puts them back in order 1, 2, 3, 4, 5 using their numbers",
        "Throws away packet 3 because it is late",
        "Asks for the whole video to be sent again"
      ],
      "answer": 1,
      "why": [
        "That would scramble the sound and picture.",
        null,
        "Packet 3 arrived, so it can be used.",
        "All the packets arrived; they just need sorting."
      ],
      "explain": "Packets can take different routes and arrive out of order. Their numbers let the computer rebuild the data in the right order.",
      "hint": "What are the numbers on packets for?"
    },
    {
      "id": "c5-046",
      "skill": "CS.5.NI",
      "standard": "CS.5.NI.1",
      "difficulty": 3,
      "type": "numeric",
      "stem": "A photo is 2,400 KB. Each packet carries 300 KB of the photo. Two packets get lost and must be sent again. How many packets are sent in all? Enter a number.",
      "answer": "10",
      "explain": "2,400 ÷ 300 = 8 packets. 2 are resent: 8 + 2 = 10 packets.",
      "hint": "First find how many packets the photo needs."
    },
    {
      "id": "c5-047",
      "skill": "CS.5.NI",
      "standard": "CS.5.NI.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which password is the strongest?",
      "choices": [
        "soccer",
        "soccer123",
        "Jan2015",
        "7Soccer!Moon$Kite"
      ],
      "answer": 3,
      "why": [
        "One common word is easy to guess.",
        "Adding 123 is one of the first things people try.",
        "A month and year is short and easy to guess.",
        null
      ],
      "explain": "7Soccer!Moon$Kite is long and mixes upper and lowercase letters, numbers and symbols. Length matters most.",
      "hint": "Longer and less guessable wins."
    },
    {
      "id": "c5-048",
      "skill": "CS.5.NI",
      "standard": "CS.5.NI.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "Why should you install software updates?",
      "choices": [
        "They often fix security holes that attackers could use.",
        "They make your password shorter.",
        "They delete your files.",
        "They turn off your Wi-Fi."
      ],
      "answer": 0,
      "why": [
        null,
        "Updates don't change your password.",
        "Updates are meant to keep your files and device safe.",
        "Updates don't turn off Wi-Fi."
      ],
      "explain": "Companies find security holes and send updates to close them. An old version can leave your device open to attack.",
      "hint": "What do updates repair?"
    },
    {
      "id": "c5-049",
      "skill": "CS.5.NI",
      "standard": "CS.5.NI.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "Ty uses the same password for his game, his email and his school account. Why is this risky?",
      "choices": [
        "It's hard to remember one password.",
        "If one site leaks it, all of his accounts can be opened.",
        "Websites don't allow the same password.",
        "It makes his computer slower."
      ],
      "answer": 1,
      "why": [
        "One password is easy to remember. That's why people do it, but it's risky.",
        null,
        "Sites usually don't know you reuse passwords. That's the danger.",
        "Passwords don't change computer speed."
      ],
      "explain": "If any one site gets hacked, attackers try that password everywhere. A different password for each account keeps the damage small.",
      "hint": "What if one site gets hacked?"
    },
    {
      "id": "c5-050",
      "skill": "CS.5.NI",
      "standard": "CS.5.NI.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "After typing her password, Zoe's school app also asks for a code sent to her parent's phone. Why does this help?",
      "choices": [
        "It makes her password longer.",
        "Someone who steals only her password still can't log in.",
        "It lets anyone log in faster.",
        "It shares her password with her parent."
      ],
      "answer": 1,
      "why": [
        "Her password stays the same.",
        null,
        "It adds a step, so it's slower but safer.",
        "The code is separate; her password is not shared."
      ],
      "explain": "This is two-step verification. A thief would need her password AND the phone, which is much harder.",
      "hint": "What would a thief need now?"
    },
    {
      "id": "c5-051",
      "skill": "CS.5.NI",
      "standard": "CS.5.NI.2",
      "difficulty": 3,
      "type": "multi",
      "stem": "An email says: <i>\"URGENT! Your game account will be deleted in 24 hours. Click here and type your password to keep it.\"</i> It's from <code>support@fr33-prizes-now.biz</code>. Select ALL the clues that this is phishing.",
      "choices": [
        "It rushes you with a 24-hour deadline.",
        "It asks you to type your password.",
        "The sender's address looks strange.",
        "It was written in English.",
        "It mentions a game account."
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
        "Real emails are in English too, so that isn't a clue.",
        "Real emails can mention accounts. That alone isn't a clue."
      ],
      "explain": "Phishing messages rush you, ask for passwords, and come from strange addresses. Don't click. Go to the real site yourself or ask an adult.",
      "hint": "Look for pressure, password requests and odd addresses."
    },
    {
      "id": "c5-052",
      "skill": "CS.5.IC",
      "standard": "CS.5.IC.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "What is a <b>digital footprint</b>?",
      "choices": [
        "A picture of your foot online",
        "The trail of things you post and do online",
        "A type of computer mouse",
        "A password manager"
      ],
      "answer": 1,
      "why": [
        "It's not a real footprint.",
        null,
        "A mouse is hardware.",
        "A password manager stores passwords."
      ],
      "explain": "Your digital footprint is everything you leave online: posts, photos, comments, likes. It can last a long time, so think before you post.",
      "hint": "Footprints show where you've been."
    },
    {
      "id": "c5-053",
      "skill": "CS.5.IC",
      "standard": "CS.5.IC.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Tara wants to post a group photo from a sleepover. What should she do first?",
      "choices": [
        "Post it right away.",
        "Ask everyone in the photo if it's OK.",
        "Add funny captions about each friend.",
        "Post it and delete it later if someone complains."
      ],
      "answer": 1,
      "why": [
        "Friends may not want the photo online.",
        null,
        "Captions could embarrass them more.",
        "Once it's posted, people may have already saved it."
      ],
      "explain": "Other people's images are part of THEIR digital footprints. Ask permission before posting photos of others.",
      "hint": "Whose picture is it?"
    },
    {
      "id": "c5-054",
      "skill": "CS.5.IC",
      "standard": "CS.5.IC.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Ravi used facts from a science website in his report. What should he include?",
      "choices": [
        "Nothing, facts don't need credit",
        "A citation with the website name, title, author if listed and date he visited",
        "Only the words \"from the internet\"",
        "His own name as the source"
      ],
      "answer": 1,
      "why": [
        "When you use someone else's research, you show where it came from.",
        null,
        "That's too vague: readers can't find the source.",
        "He found the facts; he isn't the source."
      ],
      "explain": "A citation lets readers check where information came from and gives credit to the people who did the work.",
      "hint": "Could a reader find the same page?"
    },
    {
      "id": "c5-055",
      "skill": "CS.5.IC",
      "standard": "CS.5.IC.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "A free flashlight app asks to use your location, contacts and microphone. What is the best choice?",
      "choices": [
        "Allow everything so it works best.",
        "Deny the permissions a flashlight doesn't need, or choose a different app.",
        "Give it your password too.",
        "Share the app with friends first."
      ],
      "answer": 1,
      "why": [
        "A flashlight doesn't need your contacts or microphone.",
        null,
        "Never give apps extra private information.",
        "Sharing it spreads the privacy risk."
      ],
      "explain": "Only grant permissions an app needs for its job. Asking for much more than it needs is a warning sign.",
      "hint": "What does a flashlight really need?"
    },
    {
      "id": "c5-056",
      "skill": "CS.5.IC",
      "standard": "CS.5.IC.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "Which of these is <b>plagiarism</b>?",
      "choices": [
        "Summarizing an article in your own words and citing it",
        "Copying two paragraphs from a website into your report with no quotation marks or citation",
        "Quoting one sentence in quotation marks and citing the author",
        "Using an idea you thought of yourself"
      ],
      "answer": 1,
      "why": [
        "Own words plus a citation is honest.",
        null,
        "Quotation marks and a citation give credit.",
        "Your own idea isn't someone else's work."
      ],
      "explain": "Plagiarism is presenting someone else's words or ideas as your own. Copying without quotation marks or a citation does that.",
      "hint": "Which one hides where the words came from?"
    },
    {
      "id": "c5-057",
      "skill": "CS.5.IC",
      "standard": "CS.5.IC.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "A website adds <b>alt text</b>, short written descriptions of each picture, that screen readers read aloud. Who does this help most?",
      "choices": [
        "People who are blind or have low vision",
        "People with slow internet only",
        "People who type fast",
        "Nobody, it's just extra text"
      ],
      "answer": 0,
      "why": [
        null,
        "Alt text can help there too, but it's mainly for people who can't see the image.",
        "Typing speed doesn't matter here.",
        "It helps people use the site who otherwise couldn't."
      ],
      "explain": "Screen readers turn text into speech. Alt text lets blind and low-vision users know what's in each picture.",
      "hint": "Who uses a screen reader?"
    },
    {
      "id": "c5-058",
      "skill": "CS.5.IC",
      "standard": "CS.5.IC.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "A game shows teammates in green and enemies in red, with no other difference. Which change helps the most players?",
      "choices": [
        "Make the green brighter.",
        "Add a different shape or label for teammates and enemies.",
        "Make the game faster.",
        "Add more red enemies."
      ],
      "answer": 1,
      "why": [
        "Red-green color-blind players still can't tell them apart well.",
        null,
        "Speed doesn't help players who can't tell the colors apart.",
        "More red doesn't solve the problem."
      ],
      "explain": "Many people can't easily tell red from green. Adding a shape or label gives a second clue that doesn't depend on color.",
      "hint": "Who might see red and green as the same?"
    },
    {
      "id": "c5-059",
      "skill": "CS.5.IC",
      "standard": "CS.5.IC.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "A voice assistant was tested only with adults' voices. What problem might happen?",
      "choices": [
        "It may not understand kids well.",
        "It will understand everyone perfectly.",
        "It will only work at night.",
        "It will refuse to play music."
      ],
      "answer": 0,
      "why": [
        null,
        "It was never tested on many kinds of voices, so it may make mistakes.",
        "Testing voices has nothing to do with time of day.",
        "This isn't about music."
      ],
      "explain": "When technology is built and tested with only some kinds of people, it can work worse for others. That is called bias.",
      "hint": "Whose voices were left out of testing?"
    },
    {
      "id": "c5-060",
      "skill": "CS.5.IC",
      "standard": "CS.5.IC.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "A town replaces its bus ticket booth with an app-only ticket system. Which group is most likely to be left out?",
      "choices": [
        "People who already have the app",
        "People without a smartphone",
        "Bus drivers",
        "People who ride bikes instead"
      ],
      "answer": 1,
      "why": [
        "They can buy tickets easily.",
        null,
        "Drivers don't buy tickets to work.",
        "They don't need bus tickets."
      ],
      "explain": "Technology can make things easier for many people but harder for others. People without smartphones can't buy tickets anymore unless there's another option.",
      "hint": "Who can't use an app?"
    }
  ]
});
