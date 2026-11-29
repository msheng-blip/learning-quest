KIDS_BANK.register({
  "subject": "cs",
  "grade": 7,
  "benchmarks": {
    "CS.7.AP.1": "Boolean expressions (and, or, not) and compound conditions",
    "CS.7.AP.2": "While loops and nested loops",
    "CS.7.AP.3": "Functions with parameters and return values",
    "CS.7.AP.4": "Lists and classic algorithms: search and sort",
    "CS.7.AP.5": "Decompose problems and debug programs",
    "CS.7.CSY.1": "How hardware, the operating system and apps work together; systematic troubleshooting",
    "CS.7.DA.1": "8-bit binary and hexadecimal",
    "CS.7.DA.2": "Represent text and images as data; interpret data carefully",
    "CS.7.NI.1": "How the internet routes data: IP, DNS, routers, redundancy",
    "CS.7.NI.2": "Encryption and cybersecurity basics",
    "CS.7.IC.1": "Algorithmic bias and fairness",
    "CS.7.IC.2": "Privacy, data collection and intellectual property"
  },
  "skills": [
    {
      "id": "CS.7.AP",
      "strand": "Algorithms & Programming",
      "name": "Python: logic, loops, functions, algorithms",
      "desc": "Trace and write Python with Boolean logic, while and nested loops, functions that return values, lists, searching and sorting, and debug and decompose programs."
    },
    {
      "id": "CS.7.CSY",
      "strand": "Computing Systems",
      "name": "Computer systems",
      "desc": "Explain how the CPU, memory, storage, operating system and apps work together, and troubleshoot by isolating one cause at a time."
    },
    {
      "id": "CS.7.DA",
      "strand": "Data",
      "name": "Binary, hex & data",
      "desc": "Convert 8-bit binary and hexadecimal, calculate how much data text and images take, and draw careful conclusions from data."
    },
    {
      "id": "CS.7.NI",
      "strand": "Networks & the Internet",
      "name": "Internet & encryption",
      "desc": "Explain how DNS, IP addresses and routers move packets across a redundant network, and how encryption and good security habits protect data."
    },
    {
      "id": "CS.7.IC",
      "strand": "Impacts of Computing",
      "name": "Bias, privacy & ownership",
      "desc": "Recognize how algorithms can be biased, how personal data is collected and used, and how to respect copyright and licenses."
    }
  ],
  "lessons": [
    {
      "skill": "CS.7.AP",
      "title": "Tracing Python Like a Pro",
      "bigIdea": "Trace code line by line with a table of variables; evaluate Boolean expressions piece by piece; and remember that return hands a value back.",
      "html": "<p>Good programmers <b>trace</b> code: they keep a table of every variable and update it line by line.</p><p><b>Boolean logic:</b> <code>and</code> is True only if BOTH sides are True. <code>or</code> is True if AT LEAST ONE side is True. <code>not</code> flips True and False. Python does <code>not</code> first, then <code>and</code>, then <code>or</code>.</p><p><b>Loops:</b> a <code>while</code> loop repeats as long as its condition is True, so make sure something changes or it never stops. In <b>nested loops</b>, the inner loop runs completely for EACH pass of the outer loop: 3 outer × 4 inner = 12 runs.</p><p><b>Functions:</b> <code>return</code> sends a value back to where the function was called, so you can store or use it. <code>print</code> only shows it on the screen. A function with no return gives back <code>None</code>.</p><p><b>Algorithms:</b> linear search checks items one by one. Binary search needs a <i>sorted</i> list and cuts the search area in half each check, so 1,000 items take at most 10 checks.</p><div class='callout'><b>Debugging tips:</b> watch for off-by-one ranges, variables reset inside a loop, wrong indentation, and mixing strings with numbers.</div>",
      "example": {
        "problem": "What does this print?<pre>def bonus(points):\n    if points &gt; 50 and points % 2 == 0:\n        return points * 2\n    return points\n\nprint(bonus(60) + bonus(55))</pre>",
        "steps": [
          "bonus(60): 60 &gt; 50 is True and 60 is even, so return 120.",
          "bonus(55): 55 is odd, so the and is False; return 55.",
          "120 + 55 = 175."
        ],
        "answer": "175"
      },
      "tips": [
        "Write each Boolean piece as True or False before combining.",
        "Inner loop runs × outer loop runs = total runs."
      ]
    },
    {
      "skill": "CS.7.CSY",
      "title": "The Computer as a System",
      "bigIdea": "A computer is layers working together (hardware, operating system, apps), and you troubleshoot it by isolating one cause at a time.",
      "html": "<p>Think of a computer as a team:</p><ul><li><b>CPU</b> runs instructions, billions per second.</li><li><b>RAM (memory)</b> holds programs and data being used right now. It is fast but temporary: power off and it's gone.</li><li><b>Storage (SSD/hard drive)</b> keeps files permanently but is slower.</li><li>The <b>operating system</b> (Windows, macOS, ChromeOS, Android, iOS) manages memory, files and devices and lets apps use the hardware.</li><li><b>Apps</b> do specific jobs and ask the OS for what they need.</li></ul><p>When RAM fills up (too many tabs!), the OS moves data to slower storage, so everything feels sluggish.</p><div class='callout'><b>Troubleshoot like a scientist:</b> gather clues (what works, what doesn't, what changed?), form a hypothesis, then change ONE thing at a time and test. If you change three things at once, you won't know which one mattered.</div><p>Use comparisons: if a website fails on every device, the problem is probably the website; if it fails only on one device, look at that device.</p>",
      "example": {
        "problem": "A site won't load on Ana's laptop or her phone, but every other site works. Where is the problem most likely?",
        "steps": [
          "Other sites work, so her internet connection is fine.",
          "Two different devices fail on the same site, so it isn't one device.",
          "The common factor is the website itself."
        ],
        "answer": "The website's server"
      },
      "tips": [
        "Ask: what changed recently?",
        "One change, one test."
      ]
    },
    {
      "skill": "CS.7.DA",
      "title": "Binary, Hex and Data Sense",
      "bigIdea": "Every place in binary is worth twice the place to its right; hex packs 4 bits into one digit; and all data (text, images) is just numbers that need careful interpretation.",
      "html": "<p>An 8-bit <b>byte</b> has place values <b>128, 64, 32, 16, 8, 4, 2, 1</b>. Add the places with a 1. A byte can store 2<sup>8</sup> = 256 values, from 0 to 255.</p><p><b>Hexadecimal</b> uses 16 digits: 0–9 then A=10, B=11, C=12, D=13, E=14, F=15. Each hex digit equals 4 bits, and the left digit is worth 16s. So <code>2F</code> = 2 × 16 + 15 = 47. Web colors like <code>#FF8800</code> are three hex bytes: red, green, blue.</p><p><b>Text</b> is stored as numbers (A = 65, B = 66 ...). <b>Images</b> are grids of pixels; size = width × height × bits per pixel. Divide bits by 8 to get bytes.</p><div class='callout'><b>Data sense:</b> two things rising together (correlation) doesn't prove one causes the other. Look for a hidden cause and for a fair sample.</div>",
      "example": {
        "problem": "Convert 10110100 to decimal.",
        "steps": [
          "Write place values: 128 64 32 16 8 4 2 1.",
          "The 1s are under 128, 32, 16 and 4.",
          "128 + 32 + 16 + 4 = 180."
        ],
        "answer": "180"
      },
      "tips": [
        "Split a byte into two groups of 4 bits to convert to hex.",
        "Bits ÷ 8 = bytes."
      ]
    },
    {
      "skill": "CS.7.NI",
      "title": "How the Internet Delivers (Securely)",
      "bigIdea": "Packets find their way through many routers using IP addresses (found by DNS), and encryption keeps them unreadable to anyone without the key.",
      "html": "<p>When you visit a site, your computer first asks a <b>DNS server</b> to turn the name (like <i>example.org</i>) into an <b>IP address</b>. Then your data is split into <b>packets</b>. Each packet's header holds the source and destination IP addresses and a sequence number.</p><p><b>Routers</b> pass packets hop by hop. The internet has many possible paths (<b>redundancy</b>), so if one link fails, routers send packets around it. That makes the network <b>fault tolerant</b>.</p><p>Packets pass through many machines you don't control, so <b>encryption</b> scrambles data with a key. A simple example is a Caesar cipher: shift each letter by 3, so CAT becomes FDW. Real encryption uses math that would take computers billions of years to guess.</p><div class='callout'><b>HTTPS padlock:</b> your connection to the site is encrypted. It does NOT prove the site is honest. Phishing sites can have padlocks too.</div><p>More possible keys or passwords mean more guesses for an attacker: a 4-digit PIN has 10 × 10 × 10 × 10 = 10,000 options.</p>",
      "example": {
        "problem": "Links: A–B, B–F, A–C, C–D, D–E, E–F. The B–F link fails. What is the shortest path from A to F?",
        "steps": [
          "Without B–F, B is a dead end toward F.",
          "The other route is A → C → D → E → F.",
          "That is 4 hops."
        ],
        "answer": "4 hops (A-C-D-E-F)"
      },
      "tips": [
        "DNS: name → IP address.",
        "Padlock = private, not necessarily trustworthy."
      ]
    },
    {
      "skill": "CS.7.IC",
      "title": "Fair Algorithms and Your Data",
      "bigIdea": "Algorithms learn from data and choices made by people, so they can be unfair; and your personal data and other people's creative work both deserve respect.",
      "html": "<p>An <b>algorithm</b> can seem neutral, but it can be <b>biased</b> when the data it learned from isn't representative, or when designers didn't test it on everyone. A face-recognition system trained mostly on one group of faces may fail more often on others. A hiring tool trained on past hires can copy past unfairness.</p><div class='callout'><b>Check for fairness:</b> don't just ask \"how accurate is it overall?\" Ask \"how accurate is it for <i>each</i> group?\" and fix the data, test widely and keep humans in the loop.</div><p><b>Your data:</b> free apps often earn money by collecting data for ads. Photos can carry hidden <b>metadata</b> such as GPS location. Even a few facts together (birthday, ZIP code, gender) can identify one person.</p><p><b>Ownership:</b> creative work is protected by <b>copyright</b>. <b>Creative Commons</b> licenses let creators share with rules; <i>CC BY</i> means you may use it if you give credit. <b>Open-source</b> code can be used and changed under its license.</p>",
      "example": {
        "problem": "A speech app is 95% accurate for adults but 60% accurate for kids. Is it fair to advertise \"works great for everyone\"?",
        "steps": [
          "Compare groups: 95% vs 60% is a 35-point gap.",
          "Kids' voices were probably underrepresented in training or testing.",
          "The overall number hides the gap, so the claim is misleading."
        ],
        "answer": "No: report accuracy for each group and improve the training data."
      },
      "tips": [
        "Ask who was in the data and who wasn't.",
        "CC BY = use it, credit it."
      ]
    }
  ],
  "passages": [],
  "items": [
    {
      "id": "c7-001",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "What does this print?<pre>a = 5\nb = 10\nprint(a &lt; 7 and b &lt; 7)</pre>",
      "choices": [
        "True",
        "False",
        "5",
        "10"
      ],
      "answer": 1,
      "why": [
        "a &lt; 7 is True, but b &lt; 7 is False, and <code>and</code> needs BOTH.",
        null,
        "A comparison gives True or False, not a number.",
        "A comparison gives True or False, not a number."
      ],
      "explain": "a &lt; 7 → True. b &lt; 7 → False. True and False → False.",
      "hint": "Evaluate each side first."
    },
    {
      "id": "c7-002",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "What does this print?<pre>age = 12\nhas_ticket = False\nif age &gt;= 12 or has_ticket:\n    print(\"Enter\")\nelse:\n    print(\"Wait\")</pre>",
      "choices": [
        "Enter",
        "Wait",
        "Enter Wait",
        "Nothing"
      ],
      "answer": 0,
      "why": [
        null,
        "With <code>or</code>, only one side needs to be True, and age &gt;= 12 is True.",
        "Only one branch of if/else runs.",
        "if/else always runs one branch."
      ],
      "explain": "age &gt;= 12 is True (12 is equal to 12). True or False → True, so it prints Enter.",
      "hint": "Is 12 &gt;= 12?"
    },
    {
      "id": "c7-003",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "What does this print?<pre>print(not (3 &gt; 5) and 4 == 4)</pre>",
      "choices": [
        "True",
        "False",
        "4",
        "An error"
      ],
      "answer": 0,
      "why": [
        null,
        "3 &gt; 5 is False, but <code>not</code> flips it to True.",
        "== compares; it gives True or False.",
        "This is valid Python."
      ],
      "explain": "3 &gt; 5 is False; not False is True. 4 == 4 is True. True and True → True.",
      "hint": "Do the parentheses, then not, then and."
    },
    {
      "id": "c7-004",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "A game gives a bonus if <code>score</code> is from 50 to 100, including both 50 and 100. Which condition is correct?",
      "choices": [
        "<code>score &gt;= 50 or score &lt;= 100</code>",
        "<code>score &gt; 50 and score &lt; 100</code>",
        "<code>score &gt;= 50 and score &lt;= 100</code>",
        "<code>not score &lt; 100</code>"
      ],
      "answer": 2,
      "why": [
        "With or, every number is either &gt;= 50 or &lt;= 100, so every score gets the bonus.",
        "This leaves out exactly 50 and 100.",
        null,
        "This is score &gt;= 100, which only includes 100 and above."
      ],
      "explain": "A range needs BOTH limits to be true: at least 50 AND at most 100.",
      "hint": "Should a score of 500 get the bonus? What about 50?"
    },
    {
      "id": "c7-005",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.1",
      "difficulty": 3,
      "type": "numeric",
      "stem": "<code>%</code> gives the remainder, so <code>n % 3 == 0</code> means n is a multiple of 3. What does this print?<pre>count = 0\nfor n in range(1, 21):\n    if n % 3 == 0 or n % 5 == 0:\n        count = count + 1\nprint(count)</pre>Enter a number.",
      "answer": "9",
      "explain": "Multiples of 3 up to 20: 3, 6, 9, 12, 15, 18. Multiples of 5: 5, 10, 15, 20. 15 is in both, so count it once: 6 + 4 − 1 = 9.",
      "hint": "Watch for a number that is a multiple of both."
    },
    {
      "id": "c7-006",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.2",
      "difficulty": 1,
      "type": "numeric",
      "stem": "What does this print?<pre>total = 0\nfor i in range(1, 6):\n    total = total + i\nprint(total)</pre>Enter a number.",
      "answer": "15",
      "explain": "i is 1, 2, 3, 4, 5. total: 1, 3, 6, 10, 15.",
      "hint": "range(1, 6) stops before 6."
    },
    {
      "id": "c7-007",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.2",
      "difficulty": 2,
      "type": "numeric",
      "stem": "How many stars does this print?<pre>for i in range(3):\n    for j in range(4):\n        print(\"*\")</pre>Enter a number.",
      "answer": "12",
      "explain": "The inner loop prints 4 stars, and it runs completely for each of the 3 outer passes: 3 × 4 = 12.",
      "hint": "Inner runs × outer runs."
    },
    {
      "id": "c7-008",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.2",
      "difficulty": 2,
      "type": "numeric",
      "stem": "What does this print?<pre>count = 0\nn = 10\nwhile n &gt; 0:\n    n = n - 3\n    count = count + 1\nprint(count)</pre>Enter a number.",
      "answer": "4",
      "explain": "n: 10 → 7 → 4 → 1 → −2. The loop body ran 4 times before n &gt; 0 became False.",
      "hint": "Trace n and count after each pass."
    },
    {
      "id": "c7-009",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.2",
      "difficulty": 3,
      "type": "numeric",
      "stem": "What does this print?<pre>count = 0\nfor i in range(4):\n    for j in range(i):\n        count = count + 1\nprint(count)</pre>Enter a number.",
      "answer": "6",
      "explain": "The inner loop runs i times: i = 0 → 0 times, 1 → 1, 2 → 2, 3 → 3. Total 0 + 1 + 2 + 3 = 6.",
      "hint": "How many times does the inner loop run when i = 0?"
    },
    {
      "id": "c7-010",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "What happens when this code runs?<pre>n = 1\nwhile n != 10:\n    n = n + 2</pre>",
      "choices": [
        "It stops when n is 10.",
        "It stops when n is 11.",
        "It never stops (an infinite loop).",
        "It never runs the loop body."
      ],
      "answer": 2,
      "why": [
        "n goes 1, 3, 5, 7, 9, 11, ... it is always odd, so it skips 10.",
        "The condition is n != 10, and 11 != 10 is True, so it keeps going.",
        null,
        "1 != 10 is True, so the body runs."
      ],
      "explain": "n is always odd, so it is never equal to 10 and the condition stays True forever. Safer: <code>while n &lt; 10:</code>.",
      "hint": "List the values n takes."
    },
    {
      "id": "c7-011",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.3",
      "difficulty": 1,
      "type": "numeric",
      "stem": "What does this print?<pre>def triple(n):\n    return n * 3\n\nprint(triple(4) + 1)</pre>Enter a number.",
      "answer": "13",
      "explain": "triple(4) returns 12. Then 12 + 1 = 13 is printed.",
      "hint": "Replace the call with the value it returns."
    },
    {
      "id": "c7-012",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.3",
      "difficulty": 1,
      "type": "mc",
      "stem": "What does <code>return</code> do inside a function?",
      "choices": [
        "Prints a value on the screen",
        "Sends a value back to the code that called the function and ends the function",
        "Restarts the function from the top",
        "Deletes the function's variables forever"
      ],
      "answer": 1,
      "why": [
        "That is print. return hands the value back so it can be stored or used.",
        null,
        "return ends the function; it doesn't loop.",
        "That isn't what return is for."
      ],
      "explain": "return gives the result back to the caller, e.g. <code>x = triple(4)</code> stores 12 in x. Nothing after a return in that function runs.",
      "hint": "Where does the value go?"
    },
    {
      "id": "c7-013",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.3",
      "difficulty": 2,
      "type": "numeric",
      "stem": "What does this print?<pre>def area(w, h):\n    return w * h\n\ntotal = area(3, 4) + area(2, 5)\nprint(total)</pre>Enter a number.",
      "answer": "22",
      "explain": "area(3, 4) returns 12 and area(2, 5) returns 10. 12 + 10 = 22.",
      "hint": "Work out each call separately."
    },
    {
      "id": "c7-014",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.3",
      "difficulty": 2,
      "type": "numeric",
      "stem": "What does this print?<pre>def square(x):\n    return x * x\n\ndef f(x):\n    return square(x) - x\n\nprint(f(5))</pre>Enter a number.",
      "answer": "20",
      "explain": "f(5) calls square(5), which returns 25. Then 25 − 5 = 20.",
      "hint": "Functions can call other functions."
    },
    {
      "id": "c7-015",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.3",
      "difficulty": 3,
      "type": "mc",
      "stem": "What does this print?<pre>def add(a, b):\n    print(a + b)\n\nresult = add(2, 3)\nprint(result)</pre>",
      "choices": [
        "5, then 5",
        "5, then None",
        "None only",
        "5 only"
      ],
      "answer": 1,
      "why": [
        "add prints but doesn't return, so result does not get 5.",
        null,
        "The print inside add still runs and shows 5.",
        "The second print still runs; it shows result."
      ],
      "explain": "Calling add prints 5. Since there is no return, the function gives back None, so result is None and print(result) shows None.",
      "hint": "Does add return anything?"
    },
    {
      "id": "c7-016",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.4",
      "difficulty": 1,
      "type": "numeric",
      "stem": "A list has 8 names in random order. Using linear search (checking one name at a time from the start), what is the greatest number of checks needed to find a name that is in the list? Enter a number.",
      "answer": "8",
      "explain": "In the worst case the name is last, so you check all 8.",
      "hint": "What if the name is at the very end?"
    },
    {
      "id": "c7-017",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.4",
      "difficulty": 1,
      "type": "numeric",
      "stem": "What does this print?<pre>nums = [4, 9, 2, 7]\nbiggest = nums[0]\nfor n in nums:\n    if n &gt; biggest:\n        biggest = n\nprint(biggest)</pre>Enter a number.",
      "answer": "9",
      "explain": "biggest starts at 4. 9 &gt; 4 → biggest = 9. 2 and 7 are not bigger than 9. Prints 9.",
      "hint": "Trace biggest through the loop."
    },
    {
      "id": "c7-018",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.4",
      "difficulty": 2,
      "type": "mc",
      "stem": "This is ONE pass of bubble sort: it compares neighbors and swaps them if the left one is bigger. What does it print?<pre>nums = [5, 2, 8, 1]\nfor i in range(len(nums) - 1):\n    if nums[i] &gt; nums[i + 1]:\n        nums[i], nums[i + 1] = nums[i + 1], nums[i]\nprint(nums)</pre>",
      "choices": [
        "<code>[1, 2, 5, 8]</code>",
        "<code>[2, 5, 1, 8]</code>",
        "<code>[2, 5, 8, 1]</code>",
        "<code>[5, 2, 1, 8]</code>"
      ],
      "answer": 1,
      "why": [
        "That's fully sorted, which takes more than one pass.",
        null,
        "8 and 1 are compared at the end and swapped.",
        "5 and 2 are compared first and swapped."
      ],
      "explain": "Compare 5,2 → swap: [2,5,8,1]. Compare 5,8 → no swap. Compare 8,1 → swap: [2,5,1,8]. One pass moves the largest to the end.",
      "hint": "Do the three comparisons in order."
    },
    {
      "id": "c7-019",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.4",
      "difficulty": 3,
      "type": "numeric",
      "stem": "This binary search counts how many items it checks. <code>//</code> divides and rounds down. What does it print?<pre>nums = [3, 8, 12, 17, 21, 25, 30, 34, 40]\ntarget = 34\nlow = 0\nhigh = len(nums) - 1\nchecks = 0\nwhile low &lt;= high:\n    mid = (low + high) // 2\n    checks = checks + 1\n    if nums[mid] == target:\n        break\n    elif nums[mid] &lt; target:\n        low = mid + 1\n    else:\n        high = mid - 1\nprint(checks)</pre>Enter a number.",
      "answer": "3",
      "explain": "low=0, high=8: mid=4 → 21 &lt; 34, so low=5. mid=(5+8)//2=6 → 30 &lt; 34, so low=7. mid=(7+8)//2=7 → 34 found. 3 checks.",
      "hint": "Trace low, high and mid each pass."
    },
    {
      "id": "c7-020",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.4",
      "difficulty": 3,
      "type": "mc",
      "stem": "A sorted list has 1,000 numbers. Linear search may need 1,000 checks. About how many checks does binary search need in the worst case?",
      "choices": [
        "10",
        "100",
        "500",
        "1,000"
      ],
      "answer": 0,
      "why": [
        null,
        "Binary search halves the list each time, so it's far fewer than 100.",
        "That's only one halving. Keep halving!",
        "That's linear search."
      ],
      "explain": "Each check cuts the list in half: 1000 → 500 → 250 → 125 → 63 → 32 → 16 → 8 → 4 → 2 → 1. Since 2<sup>10</sup> = 1,024 ≥ 1,000, at most 10 checks are needed.",
      "hint": "How many times can you halve 1,000 until 1 is left?"
    },
    {
      "id": "c7-021",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.5",
      "difficulty": 1,
      "type": "mc",
      "stem": "You are building a quiz game. Which is the best way to <b>decompose</b> the problem?",
      "choices": [
        "Write the whole game as one giant block of code",
        "Break it into parts: show a question, check the answer, update the score, show the final score",
        "Start by choosing the colors",
        "Copy a finished game"
      ],
      "answer": 1,
      "why": [
        "One giant block is hard to test and fix.",
        null,
        "Colors are a small detail, not a plan for the program.",
        "That isn't solving the problem yourself."
      ],
      "explain": "Decomposition means breaking a big problem into smaller parts you can build and test one at a time, often as functions.",
      "hint": "What smaller jobs does a quiz game need to do?"
    },
    {
      "id": "c7-022",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.5",
      "difficulty": 1,
      "type": "mc",
      "stem": "Eli wants to print only the final count (3). His program prints 1, 2, 3 on separate lines. How should he fix it?<pre>count = 0\nfor word in [\"sun\", \"moon\", \"star\"]:\n    count = count + 1\n    print(count)</pre>",
      "choices": [
        "Change count = 0 to count = 1",
        "Un-indent print(count) so it runs after the loop",
        "Use range(3) instead of the list",
        "Delete count = count + 1"
      ],
      "answer": 1,
      "why": [
        "Then it would print 2, 3, 4.",
        null,
        "It would still print every time through.",
        "Then count would stay 0."
      ],
      "explain": "Indented code is inside the loop and runs every pass. Moving print(count) left puts it after the loop, so it prints once: 3.",
      "hint": "Which lines are inside the loop?"
    },
    {
      "id": "c7-023",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.5",
      "difficulty": 2,
      "type": "mc",
      "stem": "This should print the numbers 1 through 10, but the last number printed is 9. What is the fix?<pre>for i in range(1, 10):\n    print(i)</pre>",
      "choices": [
        "Change it to range(0, 10)",
        "Change it to range(1, 11)",
        "Change it to range(2, 11)",
        "Change it to range(10)"
      ],
      "answer": 1,
      "why": [
        "That prints 0 to 9.",
        null,
        "That starts at 2 and skips 1.",
        "That prints 0 to 9."
      ],
      "explain": "range stops BEFORE its end value. To include 10, the end must be 11. This is an off-by-one bug.",
      "hint": "range(a, b) stops before b."
    },
    {
      "id": "c7-024",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.5",
      "difficulty": 2,
      "type": "mc",
      "stem": "This should add up the scores and print 240, but it prints 70. What is the bug?<pre>total = 0\nfor s in [80, 90, 70]:\n    total = 0\n    total = total + s\nprint(total)</pre>",
      "choices": [
        "The list is in the wrong order.",
        "total = 0 is inside the loop, so it resets every time.",
        "print should be inside the loop.",
        "It should use total = s + 1."
      ],
      "answer": 1,
      "why": [
        "Order doesn't matter for adding.",
        null,
        "That would print 80, 90, 70, still not 240.",
        "That changes the math completely."
      ],
      "explain": "Each pass sets total back to 0 and then adds only that score, so only the last score (70) is left. Remove the total = 0 inside the loop.",
      "hint": "Trace total through each pass."
    },
    {
      "id": "c7-025",
      "skill": "CS.7.AP",
      "standard": "CS.7.AP.5",
      "difficulty": 3,
      "type": "mc",
      "stem": "This program crashes with a <code>TypeError</code>. Why?<pre>age = \"12\"\nprint(age + 1)</pre>",
      "choices": [
        "The variable name age is not allowed.",
        "\"12\" is text (a string), and Python can't add text and a number.",
        "print can only show one value.",
        "1 should be written as one."
      ],
      "answer": 1,
      "why": [
        "age is a fine variable name.",
        null,
        "print is showing one value here; the problem is the + .",
        "1 is a correct number in Python."
      ],
      "explain": "The quotation marks make \"12\" a string. Python won't add a string and an integer. Fix: <code>int(age) + 1</code>, which prints 13.",
      "hint": "What do the quotation marks do?"
    },
    {
      "id": "c7-026",
      "skill": "CS.7.CSY",
      "standard": "CS.7.CSY.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "The power goes out and Jamal loses the essay he hadn't saved. Why?",
      "choices": [
        "Unsaved work was only in RAM, which is cleared without power.",
        "The CPU deleted it.",
        "The monitor stores your work.",
        "The keyboard forgot it."
      ],
      "answer": 0,
      "why": [
        null,
        "The CPU runs instructions; it doesn't choose to delete files.",
        "The monitor only displays output.",
        "The keyboard is only an input device."
      ],
      "explain": "Open work lives in RAM, which needs power. Saving copies it to storage, which keeps it without power.",
      "hint": "Which kind of memory is temporary?"
    },
    {
      "id": "c7-027",
      "skill": "CS.7.CSY",
      "standard": "CS.7.CSY.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Which job belongs to the <b>operating system</b>?",
      "choices": [
        "Editing a photo's colors",
        "Managing memory and files so apps can share the hardware",
        "Showing a game's levels",
        "Writing your essay for you"
      ],
      "answer": 1,
      "why": [
        "That's the job of a photo app.",
        null,
        "That's done by the game app.",
        "Writing your essay is your job, not the operating system's."
      ],
      "explain": "The OS sits between the hardware and apps. It manages memory, files, devices and which program runs on the CPU.",
      "hint": "Which choice is about managing the whole computer?"
    },
    {
      "id": "c7-028",
      "skill": "CS.7.CSY",
      "standard": "CS.7.CSY.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "A website won't load on Ana's laptop or on her phone, but every other website loads fine. Where is the problem most likely?",
      "choices": [
        "Ana's laptop",
        "Ana's phone",
        "The home internet connection",
        "The website's server"
      ],
      "answer": 3,
      "why": [
        "The phone has the same problem, so it's not just the laptop.",
        "The laptop has the same problem, so it's not just the phone.",
        "Other websites load, so the connection works.",
        null
      ],
      "explain": "Two devices fail on the same site while other sites work. The one thing in common is that website, so its server is the likely problem.",
      "hint": "What do both failures have in common?"
    },
    {
      "id": "c7-029",
      "skill": "CS.7.CSY",
      "standard": "CS.7.CSY.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Mira's laptop becomes very slow when she has 40 browser tabs open. What is the most likely reason?",
      "choices": [
        "The tabs use up RAM, so the system has to swap data to slower storage.",
        "The screen is too small.",
        "The keyboard is overloaded.",
        "Browsers delete files when many tabs are open."
      ],
      "answer": 0,
      "why": [
        null,
        "Screen size doesn't change speed.",
        "The keyboard isn't involved.",
        "Browsers don't delete files because of tabs."
      ],
      "explain": "Each tab takes memory. When RAM fills up, the OS moves data back and forth to storage, which is much slower.",
      "hint": "Where do open programs live?"
    },
    {
      "id": "c7-030",
      "skill": "CS.7.CSY",
      "standard": "CS.7.CSY.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "Max's game keeps crashing. He updates the game, updates his graphics driver and deletes a mod all at once, and now it works. What is the problem with his approach?",
      "choices": [
        "Nothing, it worked.",
        "He can't tell which change fixed it, because he changed three things at once.",
        "He should have bought a new computer.",
        "He should have changed even more things."
      ],
      "answer": 1,
      "why": [
        "It worked, but he learned nothing about the cause, so it may come back.",
        null,
        "The problem was software; buying hardware wasn't needed.",
        "More changes make the cause even harder to find."
      ],
      "explain": "Good troubleshooting changes ONE thing at a time and tests after each change, so you know the real cause.",
      "hint": "How would he know which change mattered?"
    },
    {
      "id": "c7-031",
      "skill": "CS.7.DA",
      "standard": "CS.7.DA.1",
      "difficulty": 1,
      "type": "numeric",
      "stem": "Convert the binary byte <code>00010110</code> to decimal. Enter a number.",
      "answer": "22",
      "explain": "Places with a 1: 16, 4 and 2. 16 + 4 + 2 = 22.",
      "hint": "Use 128 64 32 16 8 4 2 1."
    },
    {
      "id": "c7-032",
      "skill": "CS.7.DA",
      "standard": "CS.7.DA.1",
      "difficulty": 2,
      "type": "numeric",
      "stem": "Convert <code>11001000</code> to decimal. Enter a number.",
      "answer": "200",
      "explain": "128 + 64 + 8 = 200.",
      "hint": "Add the place values under each 1."
    },
    {
      "id": "c7-033",
      "skill": "CS.7.DA",
      "standard": "CS.7.DA.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Which byte is 45 in binary?",
      "choices": [
        "00101101",
        "00101011",
        "00110101",
        "01001101"
      ],
      "answer": 0,
      "why": [
        null,
        "00101011 = 32 + 8 + 2 + 1 = 43.",
        "00110101 = 32 + 16 + 4 + 1 = 53.",
        "01001101 = 64 + 8 + 4 + 1 = 77."
      ],
      "explain": "45 = 32 + 8 + 4 + 1, so the 32, 8, 4 and 1 places are 1: 00101101.",
      "hint": "Biggest place that fits in 45 first."
    },
    {
      "id": "c7-034",
      "skill": "CS.7.DA",
      "standard": "CS.7.DA.1",
      "difficulty": 2,
      "type": "numeric",
      "stem": "How many different values can one byte (8 bits) store? Enter a number.",
      "answer": "256",
      "explain": "Each bit doubles the number of patterns: 2<sup>8</sup> = 256 (the values 0 through 255).",
      "hint": "Not the largest value: the number of different values."
    },
    {
      "id": "c7-035",
      "skill": "CS.7.DA",
      "standard": "CS.7.DA.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Web colors use <code>#RRGGBB</code>: two hex digits each for red, green and blue, from 00 (none) to FF (full). Which color code is pure green?",
      "choices": [
        "#FF0000",
        "#00FF00",
        "#0000FF",
        "#FFFFFF"
      ],
      "answer": 1,
      "why": [
        "The first pair is red, so this is pure red.",
        null,
        "The last pair is blue, so this is pure blue.",
        "All three at full makes white."
      ],
      "explain": "#00FF00 has no red (00), full green (FF) and no blue (00).",
      "hint": "Which pair is green?"
    },
    {
      "id": "c7-036",
      "skill": "CS.7.DA",
      "standard": "CS.7.DA.1",
      "difficulty": 3,
      "type": "numeric",
      "stem": "Convert the hexadecimal number <code>2F</code> to decimal. (Hex digits: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.) Enter a number.",
      "answer": "47",
      "explain": "The left digit is worth 16s: 2 × 16 = 32. The right digit F = 15. 32 + 15 = 47.",
      "hint": "The left hex digit counts 16s."
    },
    {
      "id": "c7-037",
      "skill": "CS.7.DA",
      "standard": "CS.7.DA.2",
      "difficulty": 1,
      "type": "numeric",
      "stem": "Computers store letters as numbers. In ASCII, A = 65, B = 66, C = 67, and so on. What number is E? Enter a number.",
      "answer": "69",
      "explain": "The letters count up by 1: A 65, B 66, C 67, D 68, E 69.",
      "hint": "Keep counting up."
    },
    {
      "id": "c7-038",
      "skill": "CS.7.DA",
      "standard": "CS.7.DA.2",
      "difficulty": 2,
      "type": "numeric",
      "stem": "A black-and-white image is 10 pixels wide and 10 pixels tall. Each pixel uses 1 bit (0 = white, 1 = black). How many bits does the image use? Enter a number.",
      "answer": "100",
      "explain": "10 × 10 = 100 pixels, 1 bit each = 100 bits.",
      "hint": "Count the pixels first."
    },
    {
      "id": "c7-039",
      "skill": "CS.7.DA",
      "standard": "CS.7.DA.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "Data shows that on days when more ice cream is sold, more people get sunburned. What is the best conclusion?",
      "choices": [
        "Eating ice cream causes sunburn.",
        "Sunburn makes people buy ice cream.",
        "Both are probably caused by hot, sunny weather.",
        "The data must be wrong."
      ],
      "answer": 2,
      "why": [
        "Two things rising together doesn't prove one causes the other.",
        "There's no evidence sunburn drives ice cream sales.",
        null,
        "The pattern is real; it just has a hidden cause."
      ],
      "explain": "Correlation isn't causation. A third factor, sunny weather, causes both to go up.",
      "hint": "Is there something that could cause BOTH?"
    },
    {
      "id": "c7-040",
      "skill": "CS.7.DA",
      "standard": "CS.7.DA.2",
      "difficulty": 3,
      "type": "numeric",
      "stem": "A tiny color image is 4 pixels wide and 3 pixels tall. Each pixel uses 24 bits (8 each for red, green and blue). How many <b>bytes</b> does the image use? (8 bits = 1 byte.) Enter a number.",
      "answer": "36",
      "explain": "4 × 3 = 12 pixels. 12 × 24 = 288 bits. 288 ÷ 8 = 36 bytes. (Or: 24 bits = 3 bytes per pixel, 12 × 3 = 36.)",
      "hint": "Pixels × bits per pixel, then divide by 8."
    },
    {
      "id": "c7-041",
      "skill": "CS.7.NI",
      "standard": "CS.7.NI.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "You type <i>library.example.org</i> into your browser. What turns that name into an IP address?",
      "choices": [
        "A DNS server",
        "Your keyboard",
        "The CPU's fan",
        "A password"
      ],
      "answer": 0,
      "why": [
        null,
        "The keyboard only sends the letters you type.",
        "Fans cool the computer.",
        "Passwords don't look up addresses."
      ],
      "explain": "DNS (Domain Name System) works like a phone book: it looks up the name and returns the IP address so packets know where to go.",
      "hint": "Think of a phone book for the internet."
    },
    {
      "id": "c7-042",
      "skill": "CS.7.NI",
      "standard": "CS.7.NI.1",
      "difficulty": 1,
      "type": "numeric",
      "stem": "A game update is 600 MB. Your connection downloads 20 MB per second. How many seconds will the download take? Enter a number.",
      "answer": "30",
      "explain": "600 ÷ 20 = 30 seconds.",
      "hint": "Divide the size by the speed."
    },
    {
      "id": "c7-043",
      "skill": "CS.7.NI",
      "standard": "CS.7.NI.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "A router on the usual path between you and a website breaks. What usually happens?",
      "choices": [
        "The whole internet stops.",
        "Packets are sent along a different path.",
        "Your computer gets a new keyboard.",
        "The website is deleted."
      ],
      "answer": 1,
      "why": [
        "The internet was built with many paths, so one failure doesn't stop it.",
        null,
        "This has nothing to do with your keyboard.",
        "The website is fine; one path is broken."
      ],
      "explain": "The internet is redundant: there are many paths. Routers detect the failure and route packets around it. This is called fault tolerance.",
      "hint": "Are there other roads to the same place?"
    },
    {
      "id": "c7-044",
      "skill": "CS.7.NI",
      "standard": "CS.7.NI.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "What is inside a packet's <b>header</b>?",
      "choices": [
        "The sender's password",
        "The source and destination IP addresses and a sequence number",
        "The whole file being sent",
        "The computer's battery level"
      ],
      "answer": 1,
      "why": [
        "Headers don't carry passwords.",
        null,
        "A packet carries only a small piece of the file.",
        "Battery level isn't part of a packet."
      ],
      "explain": "The header is like an envelope: where it's from, where it's going, and which piece it is so it can be reassembled.",
      "hint": "Think of what an envelope shows."
    },
    {
      "id": "c7-045",
      "skill": "CS.7.NI",
      "standard": "CS.7.NI.1",
      "difficulty": 3,
      "type": "numeric",
      "stem": "Routers are connected by these links: A–B, B–F, A–C, C–D, D–E, E–F. Normally a packet goes A → B → F (2 hops). The link B–F breaks. What is the fewest number of hops from A to F now? Enter a number.",
      "answer": "4",
      "explain": "Without B–F, B can't reach F directly, and B has no other links toward F. The only route is A → C → D → E → F: 4 hops.",
      "hint": "Draw the routers and links, then cross out B–F."
    },
    {
      "id": "c7-046",
      "skill": "CS.7.NI",
      "standard": "CS.7.NI.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "What is the main purpose of <b>encryption</b>?",
      "choices": [
        "To make files smaller",
        "To scramble data so only someone with the key can read it",
        "To make the internet faster",
        "To delete old messages"
      ],
      "answer": 1,
      "why": [
        "That's compression, not encryption.",
        null,
        "Encryption protects data; it doesn't speed things up.",
        "Encryption keeps data, but makes it unreadable to others."
      ],
      "explain": "Encryption turns readable data into scrambled data using a key. Only someone with the right key can turn it back.",
      "hint": "Think of a secret code."
    },
    {
      "id": "c7-047",
      "skill": "CS.7.NI",
      "standard": "CS.7.NI.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "A Caesar cipher shifts each letter forward in the alphabet by 3 (A → D, B → E, ...). What is <b>CAT</b> encrypted?",
      "choices": [
        "FDW",
        "ZXQ",
        "DBU",
        "FDX"
      ],
      "answer": 0,
      "why": [
        null,
        "That shifts BACKWARD by 3.",
        "That shifts by only 1.",
        "T + 3 is W, not X."
      ],
      "explain": "C → F, A → D, T → W. So CAT becomes FDW.",
      "hint": "Count three letters forward from each."
    },
    {
      "id": "c7-048",
      "skill": "CS.7.NI",
      "standard": "CS.7.NI.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "A message was encrypted by shifting each letter forward by 2. The encrypted message is <b>EQFG</b>. What was the original message?",
      "choices": [
        "GSHI",
        "CODE",
        "DPEF",
        "COFE"
      ],
      "answer": 1,
      "why": [
        "That shifts forward again instead of back.",
        null,
        "That only shifts back by 1.",
        "F − 2 is D, not F."
      ],
      "explain": "To decrypt, shift each letter BACK by 2: E → C, Q → O, F → D, G → E. CODE.",
      "hint": "Go backward to undo the shift."
    },
    {
      "id": "c7-049",
      "skill": "CS.7.NI",
      "standard": "CS.7.NI.2",
      "difficulty": 2,
      "type": "numeric",
      "stem": "A phone uses a 4-digit PIN (each digit 0–9). How many different PINs are possible? Enter a number.",
      "answer": "10000",
      "explain": "10 choices for each of 4 digits: 10 × 10 × 10 × 10 = 10,000.",
      "hint": "Multiply the choices for each digit."
    },
    {
      "id": "c7-050",
      "skill": "CS.7.NI",
      "standard": "CS.7.NI.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "A website shows a padlock and its address starts with https://. What does that tell you?",
      "choices": [
        "The website is honest and safe to give your password to.",
        "Your connection to the website is encrypted.",
        "The website has no viruses.",
        "The website is run by the government."
      ],
      "answer": 1,
      "why": [
        "Scam sites can have padlocks too. The padlock is about the connection, not honesty.",
        null,
        "Encryption doesn't check for viruses.",
        "Anyone can get https."
      ],
      "explain": "HTTPS encrypts the data between your device and the site so others on the network can't read it. You still need to check that it's the real site.",
      "hint": "Is the padlock about the connection or about the people?"
    },
    {
      "id": "c7-051",
      "skill": "CS.7.IC",
      "standard": "CS.7.IC.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "What is <b>algorithmic bias</b>?",
      "choices": [
        "When a program runs slowly",
        "When an algorithm gives unfair results for some groups of people",
        "When code has a typo",
        "When a computer runs out of battery"
      ],
      "answer": 1,
      "why": [
        "Speed is a different problem.",
        null,
        "A typo is a bug, but bias is about unfair outcomes.",
        "Battery life isn't bias."
      ],
      "explain": "Algorithmic bias happens when data or design choices make a system work worse or unfairly for certain groups.",
      "hint": "Think about who gets treated unfairly."
    },
    {
      "id": "c7-052",
      "skill": "CS.7.IC",
      "standard": "CS.7.IC.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "A face-recognition system was trained mostly on photos of light-skinned adults. It makes many more mistakes with darker-skinned faces. What is the most likely cause?",
      "choices": [
        "Cameras can't take photos of darker skin.",
        "The training data didn't represent everyone.",
        "The computer is too slow.",
        "People with darker skin used it wrong."
      ],
      "answer": 1,
      "why": [
        "Cameras can capture all skin tones; the problem is what the system learned from.",
        null,
        "Speed doesn't explain errors for one group.",
        "Blaming users ignores the real cause: unbalanced data."
      ],
      "explain": "A system learns from examples. If some groups are rare in the training data, it learns less about them and fails more often for them.",
      "hint": "What did the system learn from?"
    },
    {
      "id": "c7-053",
      "skill": "CS.7.IC",
      "standard": "CS.7.IC.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "A company trains a résumé-sorting program on 10 years of its past hires, who were mostly men. What problem could happen?",
      "choices": [
        "It may unfairly favor men, copying the past pattern.",
        "It will be perfectly fair because computers have no opinions.",
        "It will refuse to read any résumés.",
        "It will only hire people with long names."
      ],
      "answer": 0,
      "why": [
        null,
        "Computers can copy unfair patterns from their data.",
        "It will still work, just unfairly.",
        "Name length isn't the issue here."
      ],
      "explain": "If past decisions were unfair, a program trained on them can learn the same unfairness and repeat it at a large scale.",
      "hint": "What pattern is in the training data?"
    },
    {
      "id": "c7-054",
      "skill": "CS.7.IC",
      "standard": "CS.7.IC.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "A video app recommends more of whatever you already watched. After a while, Lucy only sees one side of every topic. What is this called?",
      "choices": [
        "A filter bubble",
        "A firewall",
        "Encryption",
        "A router loop"
      ],
      "answer": 0,
      "why": [
        null,
        "A firewall blocks network traffic; it isn't about recommendations.",
        "Encryption scrambles data.",
        "That isn't a real term for this."
      ],
      "explain": "Recommendation algorithms can trap you in a filter bubble, showing only what matches past clicks. Seek out different sources on purpose.",
      "hint": "The app filters what you see."
    },
    {
      "id": "c7-055",
      "skill": "CS.7.IC",
      "standard": "CS.7.IC.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "A speech app says it is \"90% accurate.\" Which extra information best shows whether it is <b>fair</b>?",
      "choices": [
        "How fast it responds",
        "Its accuracy for different groups, like kids, adults and people with different accents",
        "How many people downloaded it",
        "What color its logo is"
      ],
      "answer": 1,
      "why": [
        "Speed doesn't show fairness.",
        null,
        "Popularity doesn't show fairness.",
        "Logo color is irrelevant."
      ],
      "explain": "An overall number can hide big gaps. It might be 98% for one group and 60% for another. Checking accuracy by group reveals bias.",
      "hint": "Could the 90% hide a problem for some people?"
    },
    {
      "id": "c7-056",
      "skill": "CS.7.IC",
      "standard": "CS.7.IC.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "A photo online has a <b>CC BY</b> (Creative Commons Attribution) license. What may you do?",
      "choices": [
        "Use it if you give credit to the creator",
        "Never use it in any way",
        "Use it and say you took it",
        "Use it only if you pay $100"
      ],
      "answer": 0,
      "why": [
        null,
        "Creative Commons licenses are designed to let people share.",
        "Claiming it as yours breaks the license and is dishonest.",
        "CC BY doesn't require payment."
      ],
      "explain": "CC BY means you may use, share and even change the work, as long as you credit the creator.",
      "hint": "BY = by whom? Give credit."
    },
    {
      "id": "c7-057",
      "skill": "CS.7.IC",
      "standard": "CS.7.IC.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "Many free apps make money mostly by…",
      "choices": [
        "Collecting data about users to sell or show targeted ads",
        "Charging the phone company",
        "Mailing checks to users",
        "Nothing; they lose money forever"
      ],
      "answer": 0,
      "why": [
        null,
        "Phone companies don't pay for each free app you use.",
        "Apps don't pay users like this.",
        "Companies need income to keep running."
      ],
      "explain": "When an app is free, your attention and data are often the product. Read privacy settings and limit what you share.",
      "hint": "If you're not paying, what is being sold?"
    },
    {
      "id": "c7-058",
      "skill": "CS.7.IC",
      "standard": "CS.7.IC.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "Phones can save the GPS location inside a photo file (called <b>metadata</b>). Why does that matter before posting a photo taken at home?",
      "choices": [
        "It makes the photo blurry.",
        "Someone could find where you live from the file.",
        "It makes the file a virus.",
        "It changes the photo's colors."
      ],
      "answer": 1,
      "why": [
        "Metadata doesn't change the image.",
        null,
        "Metadata isn't a virus.",
        "Metadata doesn't change colors."
      ],
      "explain": "Hidden metadata can include the exact location and time. Turn off location tagging or remove metadata before sharing.",
      "hint": "What can GPS data tell a stranger?"
    },
    {
      "id": "c7-059",
      "skill": "CS.7.IC",
      "standard": "CS.7.IC.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "What does it mean when software is <b>open source</b>?",
      "choices": [
        "Its code can be viewed, used and changed by anyone under its license",
        "It is always unsafe",
        "It has no rules at all",
        "Only one company may see the code"
      ],
      "answer": 0,
      "why": [
        null,
        "Open code can be checked by many people, which often makes it safer.",
        "Open-source licenses do have rules, like giving credit.",
        "That describes closed-source software."
      ],
      "explain": "Open-source code is shared publicly. Its license says how others may use, change and share it.",
      "hint": "'Open' means anyone can look."
    },
    {
      "id": "c7-060",
      "skill": "CS.7.IC",
      "standard": "CS.7.IC.2",
      "difficulty": 3,
      "type": "multi",
      "stem": "Researchers found most people can be identified by just a few facts put together. Select ALL the facts that, combined, can often pinpoint one person.",
      "choices": [
        "Full birthdate",
        "ZIP code",
        "Favorite color",
        "Gender",
        "Favorite pizza topping"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "why": [
        null,
        null,
        "Millions of people share a favorite color.",
        null,
        "Millions of people share a pizza topping."
      ],
      "explain": "Birthdate + ZIP code + gender is a famous combination that identifies most people in the U.S. Data that seems harmless alone can be identifying when combined.",
      "hint": "Which facts narrow it down to very few people?"
    }
  ]
});
