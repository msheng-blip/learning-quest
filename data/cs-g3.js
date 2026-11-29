KIDS_BANK.register({
  "subject": "cs",
  "grade": 3,
  "benchmarks": {
    "CS.3.AP.1": "Follow and write step-by-step sequences (robot programs)",
    "CS.3.AP.2": "Use repeat loops to shorten programs",
    "CS.3.AP.3": "Use if/then rules and events to make choices",
    "CS.3.AP.4": "Find and fix bugs in a program",
    "CS.3.CSY.1": "Tell input devices from output devices",
    "CS.3.CSY.2": "Hardware, software and simple troubleshooting",
    "CS.3.DA.1": "Store numbers with on/off bits (binary light bulbs)",
    "CS.3.DA.2": "Collect, organize and read data",
    "CS.3.NI.1": "How messages travel across a network",
    "CS.3.NI.2": "Strong passwords and keeping accounts safe",
    "CS.3.IC.1": "Stay safe online and protect private information",
    "CS.3.IC.2": "Be a kind, fair digital citizen and make tech work for everyone"
  },
  "skills": [
    {
      "id": "CS.3.AP",
      "strand": "Algorithms & Programming",
      "name": "Robot programs, loops & bugs",
      "desc": "Follow and write step-by-step programs, use repeat loops, if/then rules and events, and find and fix bugs."
    },
    {
      "id": "CS.3.CSY",
      "strand": "Computing Systems",
      "name": "Computers: parts & problems",
      "desc": "Tell input from output devices, hardware from software, and try simple fixes when a device is not working."
    },
    {
      "id": "CS.3.DA",
      "strand": "Data",
      "name": "Bits & data",
      "desc": "Use on/off bits to show numbers, and collect, organize and read data in tables and graphs."
    },
    {
      "id": "CS.3.NI",
      "strand": "Networks & the Internet",
      "name": "Networks & passwords",
      "desc": "Understand that messages travel in pieces across networks, and make and protect strong passwords."
    },
    {
      "id": "CS.3.IC",
      "strand": "Impacts of Computing",
      "name": "Safe & kind online",
      "desc": "Protect private information, make safe choices online, be kind, give credit, and help technology work for everyone."
    }
  ],
  "lessons": [
    {
      "skill": "CS.3.AP",
      "title": "Think Like a Robot",
      "bigIdea": "A computer does exactly what the steps say, in order, so a good program has the right steps in the right order.",
      "html": "<p>A <b>program</b> is a list of steps a computer follows. A robot is not smart on its own: it does <i>exactly</i> what you tell it, one step at a time, from top to bottom.</p><p><b>Directions are tricky!</b> <i>Turn left</i> and <i>turn right</i> do not move the robot. They only change which way it faces. Then <i>forward</i> moves one square the way it is facing. Pretend you ARE the robot and turn your own body.</p><div class='callout'><b>Loop:</b> <code>repeat 3 times [ forward, beep ]</code> means do everything inside the brackets, then do it again, and again: 3 times in all.</div><p><b>If/then rules</b> let a program choose: <i>if the light is red, then stop, otherwise go</i>. <b>Events</b> start code when something happens, like <i>when the green flag is clicked</i>.</p><p>A <b>bug</b> is a mistake in a program. To <b>debug</b>, act out the steps one at a time and find the first step where things go wrong.</p><p><b>Common mistakes:</b></p><ul><li>Thinking a turn also moves the robot.</li><li>Mixing up left and right when the robot faces down or left.</li><li>Doing the steps inside a loop only once.</li></ul>",
      "example": {
        "problem": "The robot faces right. Program: forward, forward, turn left, forward. Where does it end?",
        "steps": [
          "Start facing right. Forward, forward: the robot moves 2 squares right.",
          "Turn left: now it faces up (it does not move).",
          "Forward: it moves 1 square up."
        ],
        "answer": "2 squares right and 1 square up from the start"
      },
      "tips": [
        "Use your finger on a grid, or stand up and act out each step.",
        "Count the steps inside a loop, then multiply by how many times it repeats."
      ]
    },
    {
      "skill": "CS.3.CSY",
      "title": "Computers In, Computers Out",
      "bigIdea": "Computers take in information (input), work on it, and send out results (output), and hardware and software must work together.",
      "html": "<p>Every computer does three jobs: it takes in <b>input</b>, it <b>processes</b> (works on) the information, and it gives <b>output</b>.</p><ul><li><b>Input devices</b> send information INTO the computer: keyboard, mouse, microphone, camera, touchscreen.</li><li><b>Output devices</b> bring information OUT to you: screen, speakers, headphones, printer.</li></ul><p>A touchscreen is both! You touch it (input) and it shows pictures (output).</p><p><b>Hardware</b> is the parts you can touch, like the keyboard and screen. <b>Software</b> is the instructions, like apps and games, that tell the hardware what to do.</p><div class='callout'><b>Troubleshooting:</b> When something is not working, start with the easy fixes. Is it plugged in or charged? Is the volume up? Is the cable connected? Try restarting.</div><p><b>Think like a detective:</b> if the mouse works but the keyboard does not, the computer is fine, so the problem is probably the keyboard or its cable.</p><p><b>Common mistakes:</b> calling a speaker an input (sound comes OUT), or jumping to \"it's broken\" before trying simple fixes.</p>",
      "example": {
        "problem": "You press a key and a letter shows up on the screen. Which part is input and which is output?",
        "steps": [
          "Pressing the key sends information INTO the computer, so the keyboard is input.",
          "The computer processes the key press.",
          "The letter comes OUT on the screen, so the screen is output."
        ],
        "answer": "Keyboard = input, screen = output"
      },
      "tips": [
        "Ask: does information go IN or come OUT?",
        "Try the simplest fix first."
      ]
    },
    {
      "skill": "CS.3.DA",
      "title": "Bits, Bulbs and Data",
      "bigIdea": "Computers store everything using bits that are only on (1) or off (0), and we collect and organize data to answer questions.",
      "html": "<p>Inside a computer, everything is stored with tiny switches called <b>bits</b>. A bit is either <b>on (1)</b> or <b>off (0)</b>, just like a light bulb.</p><p>Line up bulbs and give each one a value. From right to left the values double: <b>1, 2, 4, 8</b>. To read the number, add the values of the bulbs that are ON.</p><div class='callout'><b>Key rule:</b> Only ON bulbs count. Add up their values.</div><p>To <i>make</i> a number, start with the biggest bulb that fits. For 6: 8 is too big, 4 fits (6 - 4 = 2), then 2 fits (2 - 2 = 0). So 4 and 2 are ON: off, on, on, off.</p><p><b>Data</b> is information we collect, like votes for a class pet. We can count with <b>tally marks</b>, put the counts in a <b>table</b>, and draw a <b>graph</b> to compare. Always read the key on a picture graph, because one picture might stand for 2 or more!</p><p><b>Common mistakes:</b> adding the OFF bulbs too, or forgetting what each picture in a graph is worth.</p>",
      "example": {
        "problem": "Bulbs are worth 8, 4, 2, 1. The pattern is ON, OFF, ON, ON. What number is it?",
        "steps": [
          "The ON bulbs are worth 8, 2 and 1.",
          "The OFF bulb (4) does not count.",
          "8 + 2 + 1 = 11."
        ],
        "answer": "11"
      },
      "tips": [
        "Write the value above each bulb before you start.",
        "Check the key before reading a picture graph."
      ]
    },
    {
      "skill": "CS.3.NI",
      "title": "How Messages Travel (and Stay Safe)",
      "bigIdea": "Messages travel across networks in small numbered pieces, and passwords lock your accounts so only you can get in.",
      "html": "<p>A <b>network</b> is a group of computers connected so they can share information. The <b>internet</b> is a giant network that connects networks all over the world. Devices can connect with cables or without wires using <b>Wi-Fi</b>.</p><p>When you send a photo, it does not travel in one big chunk. It is cut into small pieces called <b>packets</b>. Each packet is numbered. The packets may take different paths and arrive out of order, so the receiving computer uses the numbers to put them back together.</p><div class='callout'><b>Password rule:</b> A strong password is long, hard to guess, and secret. Share it only with a parent or trusted adult.</div><p><b>Strong:</b> mix words, numbers and symbols, like <code>Blue!Otter9Swims</code>. <b>Weak:</b> <code>password</code>, <code>12345</code>, or your pet's name with your birthday, because people who know you could guess it.</p><p>Always <b>log out</b> on shared computers, and never type your password into a message or pop-up from someone you don't know.</p>",
      "example": {
        "problem": "Packets arrive like this: #3 \"T\", #1 \"C\", #2 \"A\". What was the message?",
        "steps": [
          "The numbers show the order, not the arrival order.",
          "Put them in order 1, 2, 3: C, A, T."
        ],
        "answer": "CAT"
      },
      "tips": [
        "Packets are put back together by their numbers.",
        "If a friend could guess it, it is not a strong password."
      ]
    },
    {
      "skill": "CS.3.IC",
      "title": "Be Safe, Be Kind Online",
      "bigIdea": "Keep private information private, ask a trusted adult when something feels wrong, and treat people online the way you want to be treated.",
      "html": "<p><b>Private information</b> is anything that could help a stranger find you or pretend to be you: your full name, home address, phone number, school, passwords, and photos that show where you live.</p><p>It is OK to share things like your favorite color, game level, or book.</p><div class='callout'><b>Stop, Think, Tell:</b> If something online makes you feel uncomfortable, asks for private information, or says you won a prize, STOP, don't click, and TELL a trusted adult.</div><p><b>Digital citizenship</b> means being a good person online:</p><ul><li>Be kind. Before you post, ask: would I say this to the person's face?</li><li>If you see someone being mean, don't join in. Support the person and tell an adult.</li><li>Ask permission and give credit when you use someone else's picture, music or work.</li></ul><p>Technology should work for <b>everyone</b>. Captions help people who can't hear well. Screen readers read words aloud for people who can't see well. That is called <b>accessibility</b>.</p>",
      "example": {
        "problem": "A game chat player you don't know asks what school you go to. What should you do?",
        "steps": [
          "Your school's name is private: it helps a stranger find you.",
          "Don't answer the question.",
          "Tell a trusted adult what happened."
        ],
        "answer": "Don't share it, and tell a trusted adult."
      },
      "tips": [
        "When in doubt, don't give it out.",
        "Stop, think, tell."
      ]
    }
  ],
  "passages": [],
  "items": [
    {
      "id": "c3-001",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "A robot faces <b>right</b>. Program:<br><code>forward, forward, turn left, forward</code><br>Where does the robot end?",
      "choices": [
        "2 squares right and 1 square up from the start",
        "3 squares right from the start",
        "2 squares right and 1 square down from the start",
        "1 square right and 2 squares up from the start"
      ],
      "answer": 0,
      "why": [
        null,
        "The turn changes the direction. The last forward goes up, not right.",
        "Turn left from facing right points the robot UP, not down.",
        "The first two forwards happen BEFORE the turn, so they go right."
      ],
      "explain": "Two forwards move the robot 2 squares right. Turn left makes it face up. One more forward moves it 1 square up. It ends 2 right and 1 up.",
      "hint": "Turn your own body. If you face right and turn left, which way do you face?"
    },
    {
      "id": "c3-002",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which list of steps is in the right order to plant a seed?",
      "choices": [
        "Drop in the seed, dig a hole, water it, cover it with dirt",
        "Dig a hole, drop in the seed, cover it with dirt, water it",
        "Cover it with dirt, dig a hole, drop in the seed, water it",
        "Water it, cover it with dirt, drop in the seed, dig a hole"
      ],
      "answer": 1,
      "why": [
        "You can't drop the seed into a hole that isn't dug yet.",
        null,
        "There is nothing to cover until the seed is in the hole.",
        "This list is backwards."
      ],
      "explain": "An algorithm only works if the steps are in an order that makes sense: dig, drop the seed in, cover it, then water it.",
      "hint": "Act it out. What must happen before you can drop the seed in?"
    },
    {
      "id": "c3-003",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "A robot faces <b>up</b>. Program:<br><code>forward, turn right, forward, forward, turn right, forward</code><br>Where does the robot end?",
      "choices": [
        "2 squares right and 1 square up from the start",
        "2 squares right, in the same row it started in",
        "1 square right and 2 squares up from the start",
        "Back at the start"
      ],
      "answer": 1,
      "why": [
        "You forgot the last forward. After the second turn right the robot faces down and moves back down 1.",
        null,
        "Only one forward goes up. The two forwards in the middle go right.",
        "The robot moved right 2 squares and never came back left."
      ],
      "explain": "Up 1. Turn right: face right. Forward 2: now 2 right, 1 up. Turn right: face down. Forward 1: back to the starting row. It ends 2 squares right of the start.",
      "hint": "After you face right and turn right again, which way are you facing?"
    },
    {
      "id": "c3-004",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.1",
      "difficulty": 2,
      "type": "numeric",
      "stem": "In a game, the variable <b>score</b> starts at 0. The program runs these steps in order:<br><code>add 5 to score<br>add 3 to score<br>subtract 2 from score<br>add 4 to score</code><br>What is <b>score</b> at the end? Enter a number.",
      "answer": "10",
      "explain": "0 + 5 = 5, 5 + 3 = 8, 8 − 2 = 6, 6 + 4 = 10. A variable keeps its value and changes one step at a time.",
      "hint": "Keep track of the score after every step."
    },
    {
      "id": "c3-005",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "A robot faces <b>right</b>. A star is 3 squares right and 2 squares up from the robot. Which program gets the robot to the star?",
      "choices": [
        "forward, forward, forward, turn right, forward, forward",
        "forward, forward, turn left, forward, forward, forward",
        "forward, forward, forward, turn left, forward, forward",
        "turn left, forward, forward, forward, turn right, forward, forward"
      ],
      "answer": 2,
      "why": [
        "Turn right from facing right points the robot down, so it ends below the star.",
        "This goes 2 right and 3 up. The numbers are swapped.",
        null,
        "This goes up 3 and then right 2. The numbers are swapped."
      ],
      "explain": "Three forwards go 3 squares right. Turn left points the robot up. Two forwards go 2 squares up. That reaches the star.",
      "hint": "Which way must the robot turn to go up when it faces right?"
    },
    {
      "id": "c3-006",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "A robot faces <b>right</b>. Program:<br><code>forward, turn left, forward, turn left, forward, turn left, forward</code><br>Where does the robot end?",
      "choices": [
        "4 squares right of the start",
        "1 square right and 1 square up from the start",
        "Back at the start",
        "1 square left of the start"
      ],
      "answer": 2,
      "why": [
        "Turns change direction. The forwards don't all go right.",
        "That is where it is after the first three steps, but the program keeps going.",
        null,
        "Check each turn: after three left turns the robot faces down, not left."
      ],
      "explain": "Right 1, turn to face up, up 1, turn to face left, left 1, turn to face down, down 1. The robot walked around a little square and is back where it started.",
      "hint": "Draw it on graph paper, one step at a time."
    },
    {
      "id": "c3-007",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.2",
      "difficulty": 1,
      "type": "numeric",
      "stem": "How many times will the robot clap?<br><code>repeat 3 times [ clap, clap ]</code><br>Enter a number.",
      "answer": "6",
      "explain": "The loop runs 3 times and there are 2 claps inside. 3 × 2 = 6 claps.",
      "hint": "Count the claps inside the brackets, then multiply."
    },
    {
      "id": "c3-008",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which program does the same thing as<br><code>jump, jump, jump, jump, jump</code>?",
      "choices": [
        "repeat 4 times [ jump ]",
        "repeat 5 times [ jump, jump ]",
        "repeat 5 times [ jump ]",
        "repeat 1 time [ jump ]"
      ],
      "answer": 2,
      "why": [
        "Count again: there are 5 jumps, not 4.",
        "That makes 10 jumps, because there are 2 jumps inside the loop.",
        null,
        "That is only 1 jump."
      ],
      "explain": "There are 5 jumps in a row, so repeat 5 times with one jump inside does the same thing with less typing.",
      "hint": "Count the jumps."
    },
    {
      "id": "c3-009",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "A robot holds a pen and draws as it moves.<br><code>repeat 4 times [ forward, turn right ]</code><br>What shape does it draw?",
      "choices": [
        "A triangle",
        "A straight line",
        "A square",
        "A circle"
      ],
      "answer": 2,
      "why": [
        "A triangle has 3 sides. This loop draws 4.",
        "The robot turns after every forward, so the path bends.",
        null,
        "The robot makes sharp corners, not a smooth curve."
      ],
      "explain": "Each time through the loop the robot draws one side and turns a corner. 4 equal sides and 4 square corners make a square.",
      "hint": "How many sides does it draw? Does it turn at each corner?"
    },
    {
      "id": "c3-010",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "Which loop does the same as this program?<br><code>forward, forward, beep, forward, forward, beep, forward, forward, beep</code>",
      "choices": [
        "repeat 3 times [ forward, beep ]",
        "repeat 3 times [ forward, forward, beep ]",
        "repeat 6 times [ forward, forward, beep ]",
        "repeat 3 times [ beep, forward, forward ]"
      ],
      "answer": 1,
      "why": [
        "Each part has TWO forwards before the beep, not one.",
        null,
        "The pattern happens 3 times, not 6.",
        "This beeps BEFORE moving, so the robot beeps at the start and ends without a beep."
      ],
      "explain": "Find the part that repeats: forward, forward, beep. It happens 3 times.",
      "hint": "Find the chunk that repeats and count how many times you see it."
    },
    {
      "id": "c3-011",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.2",
      "difficulty": 2,
      "type": "numeric",
      "stem": "The variable <b>stars</b> starts at 0.<br><code>repeat 5 times [ add 2 to stars ]</code><br>What is <b>stars</b> at the end? Enter a number.",
      "answer": "10",
      "explain": "Each time through the loop, stars goes up by 2: 2, 4, 6, 8, 10.",
      "hint": "Count by 2s, five times."
    },
    {
      "id": "c3-012",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "A robot faces <b>right</b>.<br><code>repeat 2 times [ forward, forward, turn left ]</code><br>Where does the robot end?",
      "choices": [
        "4 squares right of the start",
        "2 squares right and 2 squares up from the start",
        "2 squares up from the start",
        "Back at the start"
      ],
      "answer": 1,
      "why": [
        "After the first time through, the robot turned, so the next forwards go up.",
        null,
        "The first two forwards go right before any turn.",
        "The loop runs only 2 times, so the robot walks just 2 sides of a square."
      ],
      "explain": "First time: right 2, turn to face up. Second time: up 2, turn to face left. It ends 2 right and 2 up.",
      "hint": "Act out the steps inside the brackets twice."
    },
    {
      "id": "c3-013",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.3",
      "difficulty": 1,
      "type": "mc",
      "stem": "A robot follows this rule:<br><code>if it is raining, then take an umbrella, otherwise wear sunglasses</code><br>Today it is sunny. What does the robot do?",
      "choices": [
        "Takes an umbrella",
        "Wears sunglasses",
        "Takes an umbrella and wears sunglasses",
        "Does nothing"
      ],
      "answer": 1,
      "why": [
        "It only takes an umbrella when it IS raining.",
        null,
        "Only one part runs: the 'then' part OR the 'otherwise' part.",
        "The 'otherwise' part tells it what to do when it is not raining."
      ],
      "explain": "It is not raining, so the 'then' part is skipped and the 'otherwise' part runs: wear sunglasses.",
      "hint": "Is the 'if' part true or false today?"
    },
    {
      "id": "c3-014",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.3",
      "difficulty": 1,
      "type": "mc",
      "stem": "In a game, this code is on the cat:<br><code>when the green flag is clicked: say \"Hello!\"</code><br>What makes the cat say Hello?",
      "choices": [
        "Clicking on the cat",
        "Pressing the space key",
        "Clicking the green flag",
        "Nothing, it says Hello all the time"
      ],
      "answer": 2,
      "why": [
        "The code starts with the green flag, not with clicking the cat.",
        "No code here is waiting for the space key.",
        null,
        "The code waits for its event before it runs."
      ],
      "explain": "'When the green flag is clicked' is an <b>event</b>. The code under it runs only when that event happens.",
      "hint": "Look at the first part of the code: when does it start?"
    },
    {
      "id": "c3-015",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.3",
      "difficulty": 2,
      "type": "numeric",
      "stem": "A sorting robot follows this rule:<br><code>if the ball is red, then put it in Box A, otherwise put it in Box B</code><br>The balls are: red, blue, red, yellow, red, green. How many balls go in Box B? Enter a number.",
      "answer": "3",
      "explain": "Box B gets every ball that is NOT red: blue, yellow, green. That is 3 balls.",
      "hint": "Which balls are not red?"
    },
    {
      "id": "c3-016",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.3",
      "difficulty": 3,
      "type": "numeric",
      "stem": "Game rules:<br><code>if the player touches a coin, then add 1 to score<br>if the player touches lava, then the game ends</code><br>Score starts at 0. The player touches: coin, coin, lava, coin. What is the score at the end of the game? Enter a number.",
      "answer": "2",
      "explain": "Coin: 1. Coin: 2. Lava: the game ends, so the last coin never counts. The score is 2.",
      "hint": "What happens as soon as the player touches lava?"
    },
    {
      "id": "c3-017",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.3",
      "difficulty": 3,
      "type": "mc",
      "stem": "A room robot follows these rules:<br><code>if the room is colder than 20 degrees, then turn on the heater<br>if the room is warmer than 25 degrees, then turn on the fan</code><br>It checks three rooms: 18 degrees, 23 degrees, 27 degrees. What does it do in each room, in order?",
      "choices": [
        "heater, heater, fan",
        "heater, nothing, fan",
        "fan, nothing, heater",
        "heater, fan, fan"
      ],
      "answer": 1,
      "why": [
        "23 is not colder than 20, so the heater stays off.",
        null,
        "18 is cold, so it needs the heater, not the fan.",
        "23 is not warmer than 25, so the fan stays off."
      ],
      "explain": "18 is colder than 20, so heater. 23 is not colder than 20 and not warmer than 25, so neither rule is true: nothing. 27 is warmer than 25, so fan.",
      "hint": "Check each room against both rules."
    },
    {
      "id": "c3-018",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.4",
      "difficulty": 1,
      "type": "mc",
      "stem": "Sam wants the robot to move forward 3 squares. His program is:<br><code>forward, forward</code><br>What is the bug?",
      "choices": [
        "It needs one more forward.",
        "It has one forward too many.",
        "It needs a turn left.",
        "There is no bug."
      ],
      "answer": 0,
      "why": [
        null,
        "Two forwards move only 2 squares, so it needs more, not less.",
        "The robot should go straight, so no turn is needed.",
        "The robot stops after 2 squares, so it does not do what Sam wants."
      ],
      "explain": "Each forward moves 1 square, so 3 squares needs 3 forwards. The program is missing one.",
      "hint": "Count the forwards."
    },
    {
      "id": "c3-019",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.4",
      "difficulty": 2,
      "type": "mc",
      "stem": "Lemonade steps:<br>1. Pour water in a cup<br>2. Drink the lemonade<br>3. Add lemon juice and sugar<br>4. Stir<br>Which step is the bug?",
      "choices": [
        "Step 1",
        "Step 2",
        "Step 3",
        "Step 4"
      ],
      "answer": 1,
      "why": [
        "You do need water first.",
        null,
        "Adding lemon and sugar after the water makes sense.",
        "Stirring after adding everything makes sense."
      ],
      "explain": "You can't drink the lemonade before it is made. Step 2 is in the wrong place and should move to the end.",
      "hint": "Which step happens too early?"
    },
    {
      "id": "c3-020",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.4",
      "difficulty": 2,
      "type": "mc",
      "stem": "The robot faces <b>right</b>. The star is 2 squares right and 1 square up. The program is:<br><code>forward, forward, turn right, forward</code><br>How do you fix the bug?",
      "choices": [
        "Add another forward at the end.",
        "Take away one forward at the start.",
        "Change turn right to turn left.",
        "Move turn right to the very start."
      ],
      "answer": 2,
      "why": [
        "The robot would go even farther down.",
        "Then the robot would only go 1 square right.",
        null,
        "Then the robot would go down first and never reach the star."
      ],
      "explain": "After 2 forwards the robot is below the star. Turn right points it DOWN. Turn left points it UP, so it reaches the star.",
      "hint": "After turn right, which way does the robot face?"
    },
    {
      "id": "c3-021",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.4",
      "difficulty": 3,
      "type": "mc",
      "stem": "Pia wants the robot to draw a square.<br><code>repeat 3 times [ forward, turn right ]</code><br>What is wrong?",
      "choices": [
        "It should say turn left.",
        "It should repeat 4 times.",
        "It needs two forwards inside.",
        "It should repeat 2 times."
      ],
      "answer": 1,
      "why": [
        "Turning left would still draw only 3 sides.",
        null,
        "That makes the sides longer, but there would still be only 3 sides.",
        "That draws even fewer sides."
      ],
      "explain": "A square has 4 sides. Each time through the loop draws one side, so the loop must repeat 4 times.",
      "hint": "How many sides does a square have?"
    },
    {
      "id": "c3-022",
      "skill": "CS.3.AP",
      "standard": "CS.3.AP.4",
      "difficulty": 3,
      "type": "mc",
      "stem": "Alex wants the robot to beep 3 times and THEN move forward once. His program:<br><code>repeat 3 times [ beep, forward ]</code><br>What is the bug?",
      "choices": [
        "The forward is inside the loop, so the robot moves 3 times.",
        "The loop should repeat 4 times.",
        "The beep should come after the forward.",
        "There is no bug."
      ],
      "answer": 0,
      "why": [
        null,
        "That would make even more beeps and moves.",
        "Changing the order still moves the robot 3 times.",
        "The robot moves 3 squares, not 1."
      ],
      "explain": "Everything inside the brackets repeats. The fix is <code>repeat 3 times [ beep ], forward</code>, with the forward outside the loop.",
      "hint": "Which steps should repeat, and which should happen only once?"
    },
    {
      "id": "c3-023",
      "skill": "CS.3.CSY",
      "standard": "CS.3.CSY.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which one is an <b>input</b> device?",
      "choices": [
        "Speaker",
        "Printer",
        "Keyboard",
        "Monitor"
      ],
      "answer": 2,
      "why": [
        "Sound comes OUT of a speaker, so it is output.",
        "Paper comes OUT of a printer, so it is output.",
        null,
        "A monitor shows pictures OUT to you, so it is output."
      ],
      "explain": "Input devices send information INTO the computer. When you type on a keyboard, the letters go in.",
      "hint": "Does information go into the computer or come out?"
    },
    {
      "id": "c3-024",
      "skill": "CS.3.CSY",
      "standard": "CS.3.CSY.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which one is an <b>output</b> device?",
      "choices": [
        "Mouse",
        "Microphone",
        "Headphones",
        "Camera"
      ],
      "answer": 2,
      "why": [
        "A mouse sends your clicks into the computer: input.",
        "A microphone sends your voice into the computer: input.",
        null,
        "A camera sends pictures into the computer: input."
      ],
      "explain": "Headphones bring sound OUT of the computer to your ears, so they are output.",
      "hint": "Which one gives you something to see or hear?"
    },
    {
      "id": "c3-025",
      "skill": "CS.3.CSY",
      "standard": "CS.3.CSY.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "You ask a smart speaker, \"What's the weather?\" and it answers, \"Sunny and warm.\" What is the input and what is the output?",
      "choices": [
        "Input: the answer. Output: your question.",
        "Input: your question. Output: the answer.",
        "Both are input.",
        "Both are output."
      ],
      "answer": 1,
      "why": [
        "This is backwards. Your voice goes in first.",
        null,
        "The answer comes out of the speaker, so it is output.",
        "Your voice goes INTO the microphone, so it is input."
      ],
      "explain": "Your spoken question goes in through the microphone (input). The device processes it and plays the answer out loud (output).",
      "hint": "What goes in first? What comes out?"
    },
    {
      "id": "c3-026",
      "skill": "CS.3.CSY",
      "standard": "CS.3.CSY.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Which device is <b>both</b> an input and an output device?",
      "choices": [
        "Touchscreen",
        "Keyboard",
        "Speaker",
        "Mouse"
      ],
      "answer": 0,
      "why": [
        null,
        "A keyboard only sends information in.",
        "A speaker only sends sound out.",
        "A mouse only sends information in."
      ],
      "explain": "On a touchscreen you tap to give input, and the same screen shows you pictures, which is output.",
      "hint": "Which device do you touch AND look at?"
    },
    {
      "id": "c3-027",
      "skill": "CS.3.CSY",
      "standard": "CS.3.CSY.1",
      "difficulty": 3,
      "type": "multi",
      "stem": "Mateo plays a racing game with a controller. Select ALL that are <b>inputs</b> to the game.",
      "choices": [
        "Pressing a button to jump",
        "The screen showing the car",
        "Tilting the controller to steer",
        "The controller shaking when you crash",
        "Music playing from the TV"
      ],
      "answer": [
        0,
        2
      ],
      "why": [
        null,
        "The screen shows you the game: output.",
        null,
        "The shaking is the game telling you something: output.",
        "Sound comes out to you: output."
      ],
      "explain": "Pressing buttons and tilting the controller send information into the game, so they are inputs. The picture, the shaking and the music all come out to the player, so they are outputs.",
      "hint": "Is the player telling the game something, or is the game telling the player something?"
    },
    {
      "id": "c3-028",
      "skill": "CS.3.CSY",
      "standard": "CS.3.CSY.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which one is <b>software</b>?",
      "choices": [
        "A keyboard",
        "A drawing app",
        "A mouse",
        "A screen"
      ],
      "answer": 1,
      "why": [
        "A keyboard is a part you can touch: hardware.",
        null,
        "A mouse is a part you can touch: hardware.",
        "A screen is a part you can touch: hardware."
      ],
      "explain": "Software is the set of instructions that tells the computer what to do, like apps and games. You can't hold software in your hand.",
      "hint": "Which one can't you touch?"
    },
    {
      "id": "c3-029",
      "skill": "CS.3.CSY",
      "standard": "CS.3.CSY.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "You are watching a video but you hear no sound. What should you check first?",
      "choices": [
        "Whether the volume is muted or turned down",
        "Whether the keyboard is plugged in",
        "Whether you need a new computer",
        "Whether the screen is too bright"
      ],
      "answer": 0,
      "why": [
        null,
        "The keyboard doesn't make sound.",
        "Try simple fixes before deciding something is broken.",
        "Screen brightness doesn't change sound."
      ],
      "explain": "Start troubleshooting with the simplest thing connected to the problem. No sound? Check the volume and mute button first.",
      "hint": "Which choice is connected to sound?"
    },
    {
      "id": "c3-030",
      "skill": "CS.3.CSY",
      "standard": "CS.3.CSY.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "A tablet will not turn on. What is the best thing to try first?",
      "choices": [
        "Throw it away.",
        "Plug it in to charge, then try again.",
        "Download a new game.",
        "Clean the screen."
      ],
      "answer": 1,
      "why": [
        "It may just need power. Try simple fixes first.",
        null,
        "You can't download anything if it won't turn on.",
        "A dirty screen doesn't stop a tablet from turning on."
      ],
      "explain": "A dead battery is the most common reason a tablet won't turn on. Charging it is a quick, easy fix to try first.",
      "hint": "What does a tablet need to run?"
    },
    {
      "id": "c3-031",
      "skill": "CS.3.CSY",
      "standard": "CS.3.CSY.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "Ava's mouse works and she can see her screen, but nothing happens when she types on her keyboard. What is the most likely problem?",
      "choices": [
        "The whole computer is broken.",
        "The internet is down.",
        "The keyboard is unplugged or its batteries are dead.",
        "The screen is broken."
      ],
      "answer": 2,
      "why": [
        "The mouse and screen work, so the computer is running.",
        "Typing letters into the computer doesn't need the internet.",
        null,
        "She can see the screen, so it works."
      ],
      "explain": "Use clues: the computer, screen and mouse all work. Only the keyboard isn't working, so check the keyboard's cable or batteries.",
      "hint": "What do the parts that DO work tell you?"
    },
    {
      "id": "c3-032",
      "skill": "CS.3.DA",
      "standard": "CS.3.DA.1",
      "difficulty": 1,
      "type": "numeric",
      "stem": "Each light bulb is worth the number above it.<table class='data'><tr><th>4</th><th>2</th><th>1</th></tr><tr><td>ON</td><td>OFF</td><td>ON</td></tr></table>What number do the bulbs show? Enter a number.",
      "answer": "5",
      "explain": "Add the values of the ON bulbs: 4 + 1 = 5. The OFF bulb (2) doesn't count.",
      "hint": "Only ON bulbs count."
    },
    {
      "id": "c3-033",
      "skill": "CS.3.DA",
      "standard": "CS.3.DA.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "Bulbs are worth 8, 4, 2, 1. Which pattern shows the number <b>6</b>?",
      "choices": [
        "OFF, ON, ON, OFF",
        "ON, ON, OFF, OFF",
        "OFF, ON, OFF, ON",
        "OFF, OFF, ON, ON"
      ],
      "answer": 0,
      "why": [
        null,
        "That is 8 + 4 = 12.",
        "That is 4 + 1 = 5.",
        "That is 2 + 1 = 3."
      ],
      "explain": "6 = 4 + 2, so the 4 and 2 bulbs are ON and the 8 and 1 bulbs are OFF: OFF, ON, ON, OFF.",
      "hint": "Which two bulb values add to 6?"
    },
    {
      "id": "c3-034",
      "skill": "CS.3.DA",
      "standard": "CS.3.DA.1",
      "difficulty": 2,
      "type": "numeric",
      "stem": "Bulbs are worth 8, 4, 2, 1.<table class='data'><tr><th>8</th><th>4</th><th>2</th><th>1</th></tr><tr><td>ON</td><td>ON</td><td>OFF</td><td>ON</td></tr></table>What number do they show? Enter a number.",
      "answer": "13",
      "explain": "8 + 4 + 1 = 13. The 2 bulb is OFF.",
      "hint": "Add only the ON bulbs."
    },
    {
      "id": "c3-035",
      "skill": "CS.3.DA",
      "standard": "CS.3.DA.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "You have 3 bulbs worth 4, 2, 1. Which number can you <b>NOT</b> show?",
      "choices": [
        "0",
        "5",
        "7",
        "8"
      ],
      "answer": 3,
      "why": [
        "All bulbs OFF shows 0.",
        "4 + 1 = 5.",
        "4 + 2 + 1 = 7, all bulbs ON.",
        null
      ],
      "explain": "The biggest number is all bulbs ON: 4 + 2 + 1 = 7. You'd need another bulb (worth 8) to show 8.",
      "hint": "What is the biggest number with all bulbs ON?"
    },
    {
      "id": "c3-036",
      "skill": "CS.3.DA",
      "standard": "CS.3.DA.1",
      "difficulty": 3,
      "type": "numeric",
      "stem": "Bulbs are worth 8, 4, 2, 1. Turn bulbs ON to show <b>11</b>. How many bulbs are ON? Enter a number.",
      "answer": "3",
      "explain": "11 = 8 + 2 + 1. So 3 bulbs are ON (8, 2 and 1) and the 4 bulb is OFF.",
      "hint": "Start with the biggest bulb that fits, then see what's left."
    },
    {
      "id": "c3-037",
      "skill": "CS.3.DA",
      "standard": "CS.3.DA.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "Kai wants to know the favorite fruit of the students in his class. What is the best way to collect the data?",
      "choices": [
        "Guess what most kids like.",
        "Ask each student and make a tally mark for each answer.",
        "Ask only his best friend.",
        "Count the fruit in the cafeteria."
      ],
      "answer": 1,
      "why": [
        "A guess isn't data.",
        null,
        "One person can't tell you about the whole class.",
        "That shows what the cafeteria has, not what students like."
      ],
      "explain": "A survey collects an answer from everyone in the group. Tally marks keep the count organized.",
      "hint": "How can you hear from everyone?"
    },
    {
      "id": "c3-038",
      "skill": "CS.3.DA",
      "standard": "CS.3.DA.2",
      "difficulty": 1,
      "type": "numeric",
      "stem": "Class pet votes:<table class='data'><tr><th>Pet</th><th>Votes</th></tr><tr><td>Dog</td><td>9</td></tr><tr><td>Cat</td><td>5</td></tr><tr><td>Fish</td><td>3</td></tr></table>How many more votes did Dog get than Cat? Enter a number.",
      "answer": "4",
      "explain": "Dog has 9 and Cat has 5. 9 − 5 = 4 more votes.",
      "hint": "Subtract to compare."
    },
    {
      "id": "c3-039",
      "skill": "CS.3.DA",
      "standard": "CS.3.DA.2",
      "difficulty": 2,
      "type": "numeric",
      "stem": "In a picture graph, each ★ stands for <b>2</b> students.<br>Rabbits: ★ ★ ★ ★<br>How many students chose rabbits? Enter a number.",
      "answer": "8",
      "explain": "There are 4 stars and each one is worth 2 students. 4 × 2 = 8.",
      "hint": "Read the key: what is each star worth?"
    },
    {
      "id": "c3-040",
      "skill": "CS.3.DA",
      "standard": "CS.3.DA.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "A weather station records the sky every morning: sunny, cloudy, rainy, sunny, cloudy, rainy, sunny, cloudy. If the pattern keeps going, what comes next?",
      "choices": [
        "Sunny",
        "Cloudy",
        "Rainy",
        "Snowy"
      ],
      "answer": 2,
      "why": [
        "Sunny comes after rainy, not after cloudy.",
        "Cloudy just happened. Look at the repeating group.",
        null,
        "Snowy is not part of the pattern."
      ],
      "explain": "The data repeats in groups of three: sunny, cloudy, rainy. The last day was cloudy, so rainy comes next.",
      "hint": "Find the part that repeats."
    },
    {
      "id": "c3-041",
      "skill": "CS.3.DA",
      "standard": "CS.3.DA.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "A robot counted cars by color: red 5, blue 7, white 7, black 3. Which statement is true?",
      "choices": [
        "Blue had the most cars.",
        "Blue and white tied for the most cars.",
        "There were 20 cars in all.",
        "Black had 3 more cars than red."
      ],
      "answer": 1,
      "why": [
        "White had 7 too, so blue didn't have the most by itself.",
        null,
        "5 + 7 + 7 + 3 = 22, not 20.",
        "Black had fewer cars than red: 5 − 3 = 2 fewer."
      ],
      "explain": "Blue and white both have 7, the largest count, so they tie. The total is 22.",
      "hint": "Check each statement against the numbers."
    },
    {
      "id": "c3-042",
      "skill": "CS.3.NI",
      "standard": "CS.3.NI.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "What is a computer <b>network</b>?",
      "choices": [
        "A computer game with nets",
        "Computers connected so they can share information",
        "A single computer with a big screen",
        "A list of passwords"
      ],
      "answer": 1,
      "why": [
        "It has nothing to do with real nets.",
        null,
        "One computer alone isn't a network. It needs connections.",
        "Passwords keep accounts safe, but they aren't a network."
      ],
      "explain": "A network is two or more devices connected (with wires or Wi-Fi) so they can send information to each other. The internet is a huge network of networks.",
      "hint": "Think of a spider web connecting many points."
    },
    {
      "id": "c3-043",
      "skill": "CS.3.NI",
      "standard": "CS.3.NI.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "When you send a photo to your grandma over the internet, the photo is split into small pieces called packets. What happens when the packets reach her computer?",
      "choices": [
        "They are put back together in the right order.",
        "Each packet shows up as a different photo.",
        "They are thrown away.",
        "She has to put them together by hand."
      ],
      "answer": 0,
      "why": [
        null,
        "The pieces belong to one photo, so they are joined back into one.",
        "Then she'd never see the photo.",
        "Her computer does it automatically."
      ],
      "explain": "Each packet has a number. Her computer uses the numbers to put the pieces back in order and rebuild the photo.",
      "hint": "Why would each piece have a number?"
    },
    {
      "id": "c3-044",
      "skill": "CS.3.NI",
      "standard": "CS.3.NI.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "What does Wi-Fi let a laptop do?",
      "choices": [
        "Connect to a network without a cable",
        "Charge its battery",
        "Print without paper",
        "Play sound louder"
      ],
      "answer": 0,
      "why": [
        null,
        "Charging needs a power cable or charger.",
        "Printing always needs paper.",
        "Wi-Fi doesn't change volume."
      ],
      "explain": "Wi-Fi uses radio waves so devices can join a network without plugging in a cable.",
      "hint": "'Wireless' is the clue."
    },
    {
      "id": "c3-045",
      "skill": "CS.3.NI",
      "standard": "CS.3.NI.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "The word <b>HELLO</b> was sent in numbered packets. They arrived in this order: #2 \"E\", #4 \"L\", #1 \"H\", #5 \"O\", #3 \"L\". What does the computer show?",
      "choices": [
        "ELHOL",
        "HELLO",
        "OLLEH",
        "HLELO"
      ],
      "answer": 1,
      "why": [
        "That is the order they ARRIVED, not the order of their numbers.",
        null,
        "That is the message backwards.",
        "Put the packets in number order 1, 2, 3, 4, 5."
      ],
      "explain": "Packets can take different paths and arrive mixed up. The computer sorts them by number: #1 H, #2 E, #3 L, #4 L, #5 O = HELLO.",
      "hint": "Sort the packets by their numbers, not by when they arrived."
    },
    {
      "id": "c3-046",
      "skill": "CS.3.NI",
      "standard": "CS.3.NI.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "Who is it OK to share your password with?",
      "choices": [
        "Your best friend",
        "A parent or trusted adult",
        "A player in your game",
        "Anyone who asks nicely"
      ],
      "answer": 1,
      "why": [
        "Even good friends can share it by accident, or argue and use it.",
        null,
        "You don't really know who people online are.",
        "Asking nicely doesn't make it safe."
      ],
      "explain": "Passwords stay secret. Only a parent, guardian or trusted adult who helps keep you safe should know them.",
      "hint": "Who helps keep you safe?"
    },
    {
      "id": "c3-047",
      "skill": "CS.3.NI",
      "standard": "CS.3.NI.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "Why should you log out when you finish using a shared school computer?",
      "choices": [
        "So the computer runs faster",
        "So the next person can't use your account",
        "So the screen turns off",
        "So your password changes"
      ],
      "answer": 1,
      "why": [
        "Logging out is about keeping your account safe, not speed.",
        null,
        "The screen might stay on. That isn't the reason.",
        "Logging out doesn't change your password."
      ],
      "explain": "If you stay logged in, the next person could see your work or send messages as you. Logging out locks your account.",
      "hint": "Who uses the computer after you?"
    },
    {
      "id": "c3-048",
      "skill": "CS.3.NI",
      "standard": "CS.3.NI.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "Which password is the <b>strongest</b>?",
      "choices": [
        "password",
        "123456",
        "Mia2017",
        "Purple!Tiger7Jumps"
      ],
      "answer": 3,
      "why": [
        "This is one of the first passwords people guess.",
        "Simple number patterns are easy to guess.",
        "A name plus a year is easy for people who know you to guess.",
        null
      ],
      "explain": "Purple!Tiger7Jumps is long and mixes uppercase and lowercase letters, a number and a symbol, and it isn't about you. That makes it hard to guess.",
      "hint": "Long and hard to guess wins."
    },
    {
      "id": "c3-049",
      "skill": "CS.3.NI",
      "standard": "CS.3.NI.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "A message pops up: \"You won 1,000 game coins! Type your username and password to claim them!\" What should you do?",
      "choices": [
        "Type your password fast before the prize goes away.",
        "Close it and tell a trusted adult.",
        "Send it to your friends so they win too.",
        "Type only your password, not your username."
      ],
      "answer": 1,
      "why": [
        "This is a trick to steal your account. Real games don't ask for passwords this way.",
        null,
        "That would put your friends at risk too.",
        "Never type your password into a pop-up like this."
      ],
      "explain": "Messages that promise prizes and ask for passwords are tricks called phishing. Close it and tell a trusted adult.",
      "hint": "Would a real game ask for your password in a pop-up?"
    },
    {
      "id": "c3-050",
      "skill": "CS.3.NI",
      "standard": "CS.3.NI.2",
      "difficulty": 3,
      "type": "mc",
      "stem": "Leo's dog is named Max, and Leo was born in 2016. Why is <code>Max2016</code> a weak password?",
      "choices": [
        "It is too long.",
        "People who know Leo could guess it.",
        "It has a number in it.",
        "It starts with a capital letter."
      ],
      "answer": 1,
      "why": [
        "It's actually short. Longer passwords are stronger.",
        null,
        "Numbers can make passwords stronger. The problem is which number.",
        "Capital letters are fine."
      ],
      "explain": "Pet names and birthdays are easy for friends, classmates and strangers who look at your posts to guess. A strong password isn't about you.",
      "hint": "Who knows your dog's name?"
    },
    {
      "id": "c3-051",
      "skill": "CS.3.IC",
      "standard": "CS.3.IC.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Which is <b>private</b> information you should not share online?",
      "choices": [
        "Your favorite color",
        "Your home address",
        "Your favorite animal",
        "Your favorite book"
      ],
      "answer": 1,
      "why": [
        "Favorite colors can't help a stranger find you.",
        null,
        "Favorite animals are fine to share.",
        "Favorite books are fine to share."
      ],
      "explain": "Your home address tells people where to find you. Keep it private.",
      "hint": "Which one could help a stranger find you?"
    },
    {
      "id": "c3-052",
      "skill": "CS.3.IC",
      "standard": "CS.3.IC.1",
      "difficulty": 1,
      "type": "mc",
      "stem": "Someone you met in an online game asks to meet you in person. What should you do?",
      "choices": [
        "Say yes if they seem nice.",
        "Meet them at the park.",
        "Don't agree, and tell a trusted adult.",
        "Ask them to bring a friend."
      ],
      "answer": 2,
      "why": [
        "People online can pretend to be anyone.",
        "You don't know who they really are.",
        null,
        "More strangers doesn't make it safer."
      ],
      "explain": "Never agree to meet someone you only know online. Tell a trusted adult right away.",
      "hint": "Do you really know who they are?"
    },
    {
      "id": "c3-053",
      "skill": "CS.3.IC",
      "standard": "CS.3.IC.1",
      "difficulty": 2,
      "type": "multi",
      "stem": "Select ALL the things that are safe to share in a game chat.",
      "choices": [
        "Your favorite game level",
        "Your school's name",
        "A tip for beating the boss",
        "Your phone number",
        "Your full name and town"
      ],
      "answer": [
        0,
        2
      ],
      "why": [
        null,
        "Your school tells strangers where you are every day.",
        null,
        "A phone number lets strangers contact you.",
        "Your full name and town can help someone find you."
      ],
      "explain": "Game talk like favorite levels and tips is safe. Your school, phone number, full name and town are private.",
      "hint": "Could it help someone find or contact you?"
    },
    {
      "id": "c3-054",
      "skill": "CS.3.IC",
      "standard": "CS.3.IC.1",
      "difficulty": 2,
      "type": "mc",
      "stem": "A pop-up says: \"Congratulations! You won a free tablet! Type your home address so we can mail it.\" What is the best choice?",
      "choices": [
        "Type your address quickly.",
        "Close it without typing anything and tell an adult.",
        "Type a friend's address instead.",
        "Click the pop-up to see more."
      ],
      "answer": 1,
      "why": [
        "This is a trick to get your private information.",
        null,
        "That puts your friend at risk.",
        "Clicking could take you to an unsafe site."
      ],
      "explain": "If something online seems too good to be true, it probably is. Don't click or type. Close it and tell an adult.",
      "hint": "Stop, think, tell."
    },
    {
      "id": "c3-055",
      "skill": "CS.3.IC",
      "standard": "CS.3.IC.1",
      "difficulty": 3,
      "type": "mc",
      "stem": "Lena wants to post a selfie in front of her house. The house number and street sign are easy to read. What is the problem?",
      "choices": [
        "The photo might be blurry.",
        "The photo shows where she lives.",
        "Selfies are not allowed online.",
        "There is no problem."
      ],
      "answer": 1,
      "why": [
        "Blurry or not, the real problem is the address.",
        null,
        "Many people post selfies. The problem is what's IN this one.",
        "Anyone who sees the photo could find her house."
      ],
      "explain": "Photos can share private information without words. Lena should ask an adult and choose a photo that doesn't show her address.",
      "hint": "What could a stranger learn from the background?"
    },
    {
      "id": "c3-056",
      "skill": "CS.3.IC",
      "standard": "CS.3.IC.2",
      "difficulty": 1,
      "type": "mc",
      "stem": "Before you post a comment, which question is the best one to ask yourself?",
      "choices": [
        "Will this get lots of likes?",
        "Would I say this to the person's face?",
        "Is my spelling perfect?",
        "Is it really long?"
      ],
      "answer": 1,
      "why": [
        "Likes don't tell you if a comment is kind.",
        null,
        "Spelling is nice, but kindness matters more.",
        "Length doesn't make a comment kind."
      ],
      "explain": "Words online can hurt as much as words in person. If you wouldn't say it face to face, don't post it.",
      "hint": "Think about the other person's feelings."
    },
    {
      "id": "c3-057",
      "skill": "CS.3.IC",
      "standard": "CS.3.IC.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "In a class chat, some kids are posting mean jokes about a classmate. What should you do?",
      "choices": [
        "Add a joke so you fit in.",
        "Don't join in, be kind to the classmate, and tell a trusted adult.",
        "Share the jokes with other friends.",
        "Ignore it because it's only online."
      ],
      "answer": 1,
      "why": [
        "Joining in makes the bullying worse.",
        null,
        "Sharing spreads the hurt.",
        "Online bullying hurts real people."
      ],
      "explain": "Being an upstander means you don't join in, you support the person being hurt, and you tell an adult who can help.",
      "hint": "What would help the classmate?"
    },
    {
      "id": "c3-058",
      "skill": "CS.3.IC",
      "standard": "CS.3.IC.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "Noor found a great drawing online and wants to use it in her class slideshow. What should she do?",
      "choices": [
        "Use it and say she drew it.",
        "Use it only if she changes the colors.",
        "Check if she may use it and give credit to the artist.",
        "Copy it without telling anyone."
      ],
      "answer": 2,
      "why": [
        "Taking credit for someone else's work isn't fair.",
        "Changing colors doesn't make it her work.",
        null,
        "The artist deserves credit for their work."
      ],
      "explain": "Other people's pictures, music and writing belong to them. Ask or check if you may use them, and always give credit.",
      "hint": "Who made the drawing?"
    },
    {
      "id": "c3-059",
      "skill": "CS.3.IC",
      "standard": "CS.3.IC.2",
      "difficulty": 2,
      "type": "mc",
      "stem": "A student has trouble seeing small words on a screen. Which tool helps most?",
      "choices": [
        "A screen reader or zoom tool",
        "A louder mouse click",
        "A darker room",
        "A faster internet connection"
      ],
      "answer": 0,
      "why": [
        null,
        "Click sounds don't help reading.",
        "A darker room doesn't make words bigger.",
        "Speed doesn't change the size of the words."
      ],
      "explain": "Accessibility tools help everyone use technology. Zoom makes words bigger, and a screen reader reads words aloud.",
      "hint": "Which tool changes how the words are shown or heard?"
    },
    {
      "id": "c3-060",
      "skill": "CS.3.IC",
      "standard": "CS.3.IC.2",
      "difficulty": 3,
      "type": "multi",
      "stem": "Captions show the words being spoken in a video. Select ALL the people captions can help.",
      "choices": [
        "Someone who is deaf or hard of hearing",
        "Someone watching on a noisy bus",
        "Someone who can't use a mouse",
        "Someone learning English"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "why": [
        null,
        null,
        "Captions are about hearing and reading words, not about using a mouse.",
        null
      ],
      "explain": "Captions help people who can't hear the sound, people in noisy places, and people learning a language. Good design helps many people at once.",
      "hint": "Who might not hear or understand the spoken words?"
    }
  ]
});
