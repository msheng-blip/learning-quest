/* 🏫 CS Academy content: branches → units → lessons, project templates.
   A lesson is a list of steps; each step kind has its own screen in js/csa.js:
     read    { title, html }                                   explain / hook
     trace   { title, intro, code, notes: { line: "what this line does" } }   watch it run, line by line
     predict { title, code, question, choices, answer, explain }               guess (and bet stars) before running
     fix     { title, intro, code, bugs, tests, hint, solution, explain }     squash the bugs
     write   { title, prompt, starter, tests, hint, solution, explain }       write it yourself
     quiz    { title, qs: [{ q, code?, choices, answer, explain }] }          quick check
     mcq     { title, story, visual, q, choices, answer, explain, idea }      one puzzle
     bits    { title, intro, bulbs, targets }                                 binary light switches
   Lessons without steps are listed on the map as "coming soon". */
window.KIDS_CSA = (function () {
  const L = (id, title, steps) => ({ id, title, steps: steps || null });

  /* ---------------- 🐍 Code Path: Unit 5 · Lesson 1 (For loops) ---------------- */
  const forLoops = [
    { kind: "read", title: "🎯 The mission", html: `
      <p>Your quiz game needs to show <b>Question 1</b>, <b>Question 2</b>, … all the way to <b>Question 5</b>.</p>
      <p>You <i>could</i> type <code>print</code> five times. But what if your quiz had 100 questions? 😩</p>
      <p>Programmers have a trick for "do this again and again": the <b>for loop</b>.</p>` },
    { kind: "read", title: "💡 How a for loop works", html: `
      <pre class="code">for i in range(5):
    print("Hi!")</pre>
      <ul>
        <li><code>for</code> means <b>"repeat this for each number"</b>.</li>
        <li><code>i</code> is a <b>variable</b> that holds the number for this turn of the loop.</li>
        <li><code>range(5)</code> makes the numbers <b>0, 1, 2, 3, 4</b>. That's 5 numbers, so the loop runs 5 times.</li>
        <li>The colon <code>:</code> and the <b>indented</b> lines below it are the part that repeats.</li>
      </ul>
      <div class="callout big-idea">💡 <b>range(start, stop)</b> starts at <i>start</i> and stops <b>just before</b> <i>stop</i>.<br>
        <code>range(1, 6)</code> → 1, 2, 3, 4, 5 &nbsp;·&nbsp; <code>range(0, 3)</code> → 0, 1, 2</div>` },
    { kind: "trace", title: "👀 Watch it run", intro: "Press ▶ Step to run one line at a time. Watch the boxes: that's the computer's memory changing.",
      code: `total = 0
for n in range(1, 5):
    total = total + n
    print(n, total)
print("Done! Total is", total)`,
      notes: {
        1: "Make a box called total and put 0 in it.",
        2: "The loop gives n its next number: 1, then 2, 3, 4.",
        3: "Add n to the total. The new total replaces the old one.",
        4: "Show n and the total so far.",
        5: "The loop is finished (it stopped before 5), so this runs once.",
      } },
    { kind: "predict", title: "🔮 Predict it", question: "What will this print?",
      code: `for i in range(3):
    print("Hip hip")
print("Hooray!")`,
      choices: ["Hip hip\nHip hip\nHip hip\nHooray!", "Hip hip\nHooray!\nHip hip\nHooray!\nHip hip\nHooray!", "Hip hip\nHip hip\nHip hip\nHip hip\nHooray!", "Hooray!\nHooray!\nHooray!"],
      answer: 0,
      explain: `Only the <b>indented</b> line repeats. <code>range(3)</code> gives 3 turns, so "Hip hip" prints 3 times. <code>print("Hooray!")</code> isn't indented, so it runs once, after the loop.` },
    { kind: "fix", title: "🐛 Bug hunt", bugs: 2,
      intro: "This countdown is supposed to print <b>Countdown 1</b> through <b>Countdown 5</b>, but it has <b>2 bugs</b>. Squash them!",
      code: `for i in range(1, 5)
    print("Countdown", i)`,
      tests: [{ type: "stdout", expect: "Countdown 1\nCountdown 2\nCountdown 3\nCountdown 4\nCountdown 5" }],
      hint: "Bug 1: lines that start a loop end with a <code>:</code>. Bug 2: <code>range</code> stops <i>just before</i> the second number.",
      solution: `for i in range(1, 6):
    print("Countdown", i)`,
      explain: "You needed the colon to start the loop, and <code>range(1, 6)</code> so 5 is included." },
    { kind: "write", title: "✍️ Your turn: the quiz header",
      prompt: `<p>Back to your quiz game! Use a <b>for loop</b> to print:</p><pre class="code">Question 1 of 5
Question 2 of 5
Question 3 of 5
Question 4 of 5
Question 5 of 5</pre>`,
      starter: "# Use a for loop. Hint: print(\"Question\", i, \"of 5\")\n",
      tests: [{ type: "stdout", expect: "Question 1 of 5\nQuestion 2 of 5\nQuestion 3 of 5\nQuestion 4 of 5\nQuestion 5 of 5" }],
      hint: "Start with <code>for i in range(1, 6):</code> and indent a <code>print</code> under it.",
      solution: `for i in range(1, 6):
    print("Question", i, "of 5")`,
      explain: "One loop, five lines of output. With 100 questions you'd just change the numbers!" },
    { kind: "quiz", title: "✅ Quick check", qs: [
      { q: "How many times does this loop repeat?", code: "for i in range(4):\n    print(i)", choices: ["3", "4", "5"], answer: 1,
        explain: "<code>range(4)</code> gives 0, 1, 2, 3: four numbers, four turns." },
      { q: "Which numbers does <code>range(2, 6)</code> give?", choices: ["2, 3, 4, 5, 6", "2, 3, 4, 5", "3, 4, 5, 6"], answer: 1,
        explain: "It starts at 2 and stops just before 6." },
      { q: "What does this print?", code: "for x in range(3):\n    print(x * 10)", choices: ["10 20 30", "0 10 20", "0 1 2"], answer: 1,
        explain: "x is 0, 1, 2, and each one is multiplied by 10: 0, 10, 20 (each on its own line)." },
    ] },
  ];

  /* ---------------- 🔢 Under the Hood: Binary ---------------- */
  const binary = [
    { kind: "read", title: "🎯 A secret about computers", html: `
      <p>Deep inside, a computer is made of billions of tiny switches. Each one can only be <b>off</b> or <b>on</b>.</p>
      <p>We write off as <b>0</b> and on as <b>1</b>. So how can a computer store a number like 13, or your name, or a photo?</p>
      <p>The trick: <b>give each switch a value</b>, and add up the ones that are on.</p>` },
    { kind: "read", title: "💡 Light-switch numbers", html: `
      <div class="bits-demo"><span class="bit on">8</span><span class="bit">4</span><span class="bit">2</span><span class="bit on">1</span></div>
      <p>Each bulb is worth <b>double</b> the one to its right: 1, 2, 4, 8.</p>
      <p>Bulbs <b>8</b> and <b>1</b> are on, so this is <b>8 + 1 = 9</b>. In binary we write it <code>1001</code> (on, off, off, on).</p>
      <div class="callout big-idea">💡 Each 0 or 1 is called a <b>bit</b>. Every number, letter, picture and song on a computer is stored as bits.</div>` },
    { kind: "bits", title: "🔦 Make the numbers", intro: "Tap the bulbs to make each number.", bulbs: [8, 4, 2, 1], targets: [5, 12, 7, 15] },
    { kind: "quiz", title: "✅ Quick check", qs: [
      { q: "What number is <code>1010</code>?", choices: ["5", "10", "12"], answer: 1, explain: "Bulbs 8 and 2 are on: 8 + 2 = 10." },
      { q: "What is the biggest number 4 bulbs can make?", choices: ["8", "15", "16"], answer: 1, explain: "All on: 8 + 4 + 2 + 1 = 15." },
      { q: "If you add a 5th bulb on the left, what is it worth?", choices: ["10", "12", "16"], answer: 2, explain: "Each bulb doubles: 1, 2, 4, 8, <b>16</b>." },
    ] },
  ];

  /* ---------------- 🧩 Puzzle Lab: Paths & piles ---------------- */
  const graphSVG = `<svg class="pz-graph" viewBox="0 0 430 220" role="img" aria-label="Map: Home to A 2, Home to B 5, A to B 1, A to C 6, B to C 2, B to Park 6, C to Park 1">
    ${[["H", "A", 2], ["H", "B", 5], ["A", "B", 1], ["A", "C", 6], ["B", "C", 2], ["B", "P", 6], ["C", "P", 1]].map(([a, b, w]) => {
      const P = { H: [40, 110], A: [160, 35], B: [160, 185], C: [290, 110], P: [395, 110] };
      const [x1, y1] = P[a], [x2, y2] = P[b], mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="edge"/><circle cx="${mx}" cy="${my}" r="12" class="wbg"/><text x="${mx}" y="${my + 5}" class="w">${w}</text>`;
    }).join("")}
    ${[["H", 40, 110, "🏠"], ["A", 160, 35, "A"], ["B", 160, 185, "B"], ["C", 290, 110, "C"], ["P", 395, 110, "🌳"]].map(([k, x, y, t]) =>
      `<circle cx="${x}" cy="${y}" r="22" class="node"/><text x="${x}" y="${y + 7}" class="nl">${t}</text>`).join("")}
  </svg>`;
  const puzzles = [
    { kind: "mcq", title: "🗺️ The quickest way to the park", visual: graphSVG,
      story: "Bea the beaver wants to get from her house 🏠 to the park 🌳. The numbers are how many minutes each path takes.",
      q: "What is the <b>fewest minutes</b> it can take?", choices: ["6", "8", "9", "11"], answer: 0,
      explain: "🏠 → A (2) → B (1) → C (2) → 🌳 (1) = <b>6 minutes</b>. The path that looks shortest (🏠 → B → C → 🌳 = 8) isn't the fastest!",
      idea: "This is called a <b>shortest path</b> problem. Map apps solve it millions of times a day to find your fastest route." },
    { kind: "mcq", title: "🍽️ The plate tower",
      visual: `<div class="pz-steps"><span>➕ Red</span><span>➕ Blue</span><span>➖ take top</span><span>➕ Green</span><span>➕ Yellow</span><span>➖ take top</span><span>➖ take top</span></div>`,
      story: "In the beaver café, plates go in one tower. You can only <b>put a plate on top</b> or <b>take the top plate off</b>. The tower starts empty, then these 7 things happen in order:",
      q: "Which plate is on top at the end?", choices: ["🔴 Red", "🔵 Blue", "🟢 Green", "🟡 Yellow"], answer: 0,
      explain: "Red → Red, Blue → (take Blue) Red → Red, Green → Red, Green, Yellow → (take Yellow) → (take Green) → just <b>Red</b>.",
      idea: "A pile where the last thing in is the first thing out is called a <b>stack</b>. Your browser's ⬅ Back button and every app's Undo use one." },
    { kind: "mcq", title: "🤖 Line up the robots",
      visual: `<div class="pz-robots"><span>3</span><span>1</span><span>4</span><span>2</span></div>`,
      story: "Four robots stand in a line wearing the numbers 3, 1, 4, 2. You can only swap <b>two robots standing next to each other</b>.",
      q: "What is the <b>fewest swaps</b> to line them up as 1, 2, 3, 4?", choices: ["2", "3", "4", "5"], answer: 1,
      explain: "Count the pairs that are in the wrong order: (3, 1), (3, 2) and (4, 2). Each swap of neighbors fixes exactly one of those pairs, so it takes <b>3 swaps</b>. For example: 3 1 4 2 → 1 3 4 2 → 1 3 2 4 → 1 2 3 4.",
      idea: "Swapping neighbors until everything is in order is a real sorting method called <b>bubble sort</b>. Computers sort everything: names, scores, search results." },
  ];

  /* ---------------- branches ---------------- */
  const branches = [
    { id: "checkup", icon: "🧭", name: "Check-up", color: "#2f80ed", tagline: "See what you know. Your results choose what's next.",
      launch: "test", about: "A CS quiz on loops, variables, data, networks and more. It runs a placement check the first time, then a check-up every couple of months." },
    { id: "puzzles", icon: "🧩", name: "Puzzle Lab", color: "#e07b00", tagline: "Brain-twisters with a secret CS idea inside (like the Bebras contest).",
      units: [
        { id: "pz1", title: "Paths & piles", lessons: [L("pz-1", "Paths, plates & robots", puzzles)] },
        { id: "pz2", title: "Sorting & searching", lessons: [L("pz-2", "The fastest guesser"), L("pz-3", "Sorting race")] },
        { id: "pz3", title: "Codes & patterns", lessons: [L("pz-4", "Secret messages"), L("pz-5", "Pattern machines")] },
        { id: "pz4", title: "Queues & trees", lessons: [L("pz-6", "Waiting in line"), L("pz-7", "Family trees")] },
      ] },
    { id: "hood", icon: "🔢", name: "Under the Hood", color: "#8e44ad", tagline: "How computers really work, from tiny switches to the internet.",
      units: [
        { id: "uh1", title: "Bits & numbers", lessons: [L("uh-1-1", "Light-switch numbers", binary), L("uh-1-2", "Letters as numbers"), L("uh-1-3", "Hexadecimal")] },
        { id: "uh2", title: "True & false logic", lessons: [L("uh-2-1", "AND, OR, NOT"), L("uh-2-2", "Logic gates")] },
        { id: "uh3", title: "Graphs & networks", lessons: [L("uh-3-1", "Dots and lines"), L("uh-3-2", "How the internet finds you")] },
        { id: "uh4", title: "Inside the computer", lessons: [L("uh-4-1", "Memory, storage and the CPU"), L("uh-4-2", "Expression trees")] },
      ] },
    { id: "robot", icon: "🤖", name: "Robot Lab", color: "#16a085", tagline: "Program a robot with blocks: sequences, loops, decisions.", launch: "robot",
      about: "Your robot puzzle levels. Every level you've solved is kept." },
    { id: "code", icon: "🐍", name: "Code Path", color: "#27ae60", tagline: "Real Python, one idea at a time, all the way to contest problems.",
      units: [
        { id: "u1", title: "1 · Talk to the computer", lessons: [L("py-1-1", "print and your first program"), L("py-1-2", "Comments and reading errors")] },
        { id: "u2", title: "2 · Variables", lessons: [L("py-2-1", "Boxes with names"), L("py-2-2", "Changing a variable"), L("py-2-3", "Types: numbers, text, True/False")] },
        { id: "u3", title: "3 · Input, math & text", lessons: [L("py-3-1", "Asking with input()"), L("py-3-2", "Math operators"), L("py-3-3", "f-strings")] },
        { id: "u4", title: "4 · Decisions", lessons: [L("py-4-1", "if and else"), L("py-4-2", "elif"), L("py-4-3", "and / or / not")] },
        { id: "u5", title: "5 · Loops", lessons: [L("py-5-1", "For loops", forLoops), L("py-5-2", "Running totals"), L("py-5-3", "While loops"), L("py-5-4", "Loops inside loops")] },
        { id: "u6", title: "6 · Lists", lessons: [L("py-6-1", "Making lists"), L("py-6-2", "Looping through a list")] },
        { id: "u7", title: "7 · Functions", lessons: [L("py-7-1", "def: your own commands"), L("py-7-2", "return")] },
        { id: "u8", title: "8 · Dictionaries", lessons: [L("py-8-1", "Keys and values")] },
        { id: "u9", title: "9 · Put it together", lessons: [L("py-9-1", "random and games"), L("py-9-2", "Planning a program")] },
      ],
      extra: { label: "🏆 Practice challenges (36 so far)", launch: "python" } },
    { id: "studio", icon: "🛠️", name: "Project Studio", color: "#d35400", tagline: "Build your own thing: plan it, test it, ship it, improve it." },
    { id: "contest", icon: "🏆", name: "Contest Prep", color: "#c0392b", tagline: "Practice for real CS contests: Bebras, ACSL and USACO-style.",
      units: [
        { id: "cp1", title: "Bebras-style practice sets", lessons: [L("cp-1-1", "Mixed set A: paths and patterns"), L("cp-1-2", "Mixed set B: sorting and codes"), L("cp-1-3", "Mixed set C: stacks, queues and trees"), L("cp-1-4", "Mixed set D: logic and rules")] },
        { id: "cp2", title: "ACSL Elementary topics", lessons: [L("cp-2-1", "Number systems: binary, octal, hex"), L("cp-2-2", "Boolean algebra"), L("cp-2-3", "Graph theory"), L("cp-2-4", "Prefix, infix and postfix")] },
        { id: "cp3", title: "Contest Coder (USACO-style)", lessons: [L("cp-3-1", "Reading a contest problem"), L("cp-3-2", "Simulate it step by step"), L("cp-3-3", "Try every possibility"), L("cp-3-4", "Tricky inputs and edge cases")] },
      ] },
    { id: "ai", icon: "🧠", name: "AI Lab", color: "#5b4bdb", tagline: "Work with AI like a pro: ask clearly, check its work.",
      units: [
        { id: "ai1", title: "Talking to AI", lessons: [L("ai-1-1", "What AI is (and isn't)"), L("ai-1-2", "Clear instructions: say exactly what you mean"), L("ai-1-3", "Give examples and limits")] },
        { id: "ai2", title: "Checking AI's work", lessons: [L("ai-2-1", "Find the planted bug"), L("ai-2-2", "Test it before you trust it"), L("ai-2-3", "When AI makes things up")] },
        { id: "ai3", title: "AI and you", lessons: [L("ai-3-1", "Privacy: what not to share"), L("ai-3-2", "Using AI to learn, not to skip learning")] },
      ] },
  ];

  /* ---------------- 🛠️ Project templates ---------------- */
  const projects = {
    older: [
      { id: "quiz", icon: "🧠", title: "Quiz game", pitch: "A quiz about anything you love. It asks questions and keeps score.",
        who: ["My little brother", "learn facts about space", "he asks me space questions all the time"],
        features: ["Ask 5 questions", "Keep score", "Say if each answer is right or wrong", "Show the final score", "A timer for each question", "Pick a topic", "High-score list", "Sound effects"],
        parts: [["ask_question", "Shows one question and gets the answer"], ["check_answer", "Decides right or wrong"], ["show_score", "Prints the score at the end"]],
        tests: [["the player types the right answer", "add 1 to the score"], ["the player types the wrong answer", "show the right answer, score stays the same"], ["all 5 questions are done", "show the final score"]],
        needs: ["py-5-1", "py-2-2", "py-4-1"] },
      { id: "pet", icon: "🐶", title: "Virtual pet", pitch: "A pet that gets hungry and bored. Feed it and play with it.",
        who: ["My friends", "take care of a pet", "they can't have a real one"],
        features: ["Pet has a name", "Feed the pet", "Play with the pet", "Hunger goes up over time", "Pet gets sad if ignored", "Pet grows up", "Save the pet"],
        parts: [["feed", "Makes the pet less hungry"], ["play", "Makes the pet happier"], ["show_status", "Prints how the pet feels"]],
        tests: [["you feed the pet", "hunger goes down"], ["hunger reaches 10", "the pet says it's starving"]],
        needs: ["py-2-2", "py-4-1", "py-5-3"] },
      { id: "adventure", icon: "🗺️", title: "Choose-your-own-adventure", pitch: "A story where the player's choices change what happens.",
        who: ["My class", "read a story where they decide", "it's more fun than a normal story"],
        features: ["A starting scene", "Two choices per scene", "At least one ending", "Collect items", "Many endings", "A secret path"],
        parts: [["show_scene", "Prints a scene and its choices"], ["get_choice", "Asks which way to go"]],
        tests: [["the player picks the left door", "go to the dragon scene"], ["the player types a choice that isn't on the list", "ask again"]],
        needs: ["py-3-1", "py-4-1", "py-4-2"] },
      { id: "money", icon: "💰", title: "Allowance tracker", pitch: "Track money saved and spent, and how long until you can buy something.",
        who: ["Me", "save up for something big", "I want to know how long it will take"],
        features: ["Add money", "Spend money", "Show the balance", "A savings goal", "Weeks until the goal", "A spending history"],
        parts: [["add_money", "Adds to the balance"], ["spend", "Takes from the balance if there's enough"], ["weeks_to_goal", "Works out how many weeks are left"]],
        tests: [["I add $5 to a $10 balance", "the balance is $15"], ["I try to spend more than I have", "say no and keep the balance the same"]],
        needs: ["py-2-2", "py-3-2", "py-4-1"] },
    ],
    younger: [
      { id: "robotpet", icon: "🤖", title: "Talking robot", pitch: "A robot that says hi, asks your name and tells you something fun.",
        who: ["My family", "talk to a robot", "robots are cool"], features: ["Say hello", "Ask your name", "Say your name back", "Tell a fact", "Tell a joke", "Ask your favorite color"],
        parts: [["greet", "Says hello"], ["ask_name", "Asks for a name"]], tests: [["I type Sam", "the robot says Hi, Sam!"]], needs: ["py-1-1", "py-3-1"] },
      { id: "jokes", icon: "😂", title: "Joke machine", pitch: "Tell a joke, wait, then show the punchline.",
        who: ["My sister", "laugh", "she likes jokes"], features: ["Tell one joke", "Show the punchline", "Many jokes", "Pick a random joke"],
        parts: [["tell_joke", "Prints a joke and its punchline"]], tests: [["the program runs", "a joke and a punchline appear"]], needs: ["py-1-1", "py-2-1"] },
      { id: "mathquiz", icon: "➕", title: "Math quiz for Evie", pitch: "Ask math questions and say if the answer is right.",
        who: ["Evie", "practice math", "she has a test soon"], features: ["Ask one question", "Say right or wrong", "Ask 5 questions", "Keep score"],
        parts: [["ask", "Asks a question"], ["check", "Says right or wrong"]], tests: [["the answer is right", "say Correct!"]], needs: ["py-3-1", "py-4-1", "py-5-1"] },
      { id: "dice", icon: "🎲", title: "Dice game", pitch: "Roll dice against the computer. Highest roll wins.",
        who: ["My friends", "play a game", "it's quick and fun"], features: ["Roll a die", "Computer rolls too", "Say who won", "Best of 3"],
        parts: [["roll", "Picks a number 1 to 6"]], tests: [["I roll 5 and the computer rolls 3", "I win"]], needs: ["py-9-1", "py-4-1"] },
    ],
  };

  const ranks = [
    { name: "Explorer", icon: "🧭", xp: 0, about: "Trying everything out" },
    { name: "Builder", icon: "🧱", xp: 6, about: "Making things that work" },
    { name: "Engineer", icon: "⚙️", xp: 20, about: "Planning, testing and fixing like a pro" },
    { name: "Architect", icon: "🏛️", xp: 45, about: "Designing bigger programs in parts" },
    { name: "Inventor", icon: "🚀", xp: 80, about: "Building your own ideas from scratch" },
  ];

  return { branches, projects, ranks };
})();
