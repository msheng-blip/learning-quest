/* Python challenges: kids write real code; the app runs it (Pyodide) and checks the tests. */
window.KIDS_PY = [
  {
    "id": "py-01",
    "level": 1,
    "concept": "print",
    "title": "Hello, coder!",
    "prompt": "<p>Make the computer say <b>Hello, world!</b></p>",
    "starter": "# Write your code below\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "Hello, world!"
      }
    ],
    "hint": "Use print(\"...\") with the words inside quotes.",
    "solution": "print(\"Hello, world!\")",
    "explain": "<p><code>print()</code> shows text on the screen. Text goes inside quotes.</p>"
  },
  {
    "id": "py-02",
    "level": 1,
    "concept": "print",
    "title": "Rocket countdown",
    "prompt": "<p>Print a rocket countdown, one thing per line: <b>3</b>, then <b>2</b>, then <b>1</b>, then <b>Blast off!</b></p>",
    "starter": "# Use one print() for each line\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "3\n2\n1\nBlast off!"
      }
    ],
    "hint": "Write four print() lines. The last one is print(\"Blast off!\").",
    "solution": "print(3)\nprint(2)\nprint(1)\nprint(\"Blast off!\")",
    "explain": "<p>Each <code>print()</code> starts a new line. Python runs your lines from top to bottom, in order.</p>"
  },
  {
    "id": "py-03",
    "level": 1,
    "concept": "strings",
    "title": "Team cheer",
    "prompt": "<p>Make the crowd cheer! Print <b>Go! Go! Go!</b> using the <code>*</code> trick: a string times a number repeats it.</p>",
    "starter": "# Hint: \"Go! \" * 3 repeats the words 3 times\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "Go! Go! Go!"
      }
    ],
    "hint": "Try print(\"Go! \" * 3).",
    "solution": "print(\"Go! \" * 3)",
    "explain": "<p>Multiplying a string by a number repeats it: <code>\"Go! \" * 3</code> becomes <code>\"Go! Go! Go! \"</code>.</p>"
  },
  {
    "id": "py-04",
    "level": 1,
    "concept": "math",
    "title": "Candy bags",
    "prompt": "<p>You have <b>3</b> bags with <b>12</b> candies in each bag. Print how many candies you have in total. Let Python do the math with <code>*</code>!</p>",
    "starter": "# print the total number of candies\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "36"
      }
    ],
    "hint": "Put the math right inside print: print(12 * 3).",
    "solution": "print(12 * 3)",
    "explain": "<p>Python is a great calculator. <code>*</code> means times, <code>+</code> plus, <code>-</code> minus and <code>/</code> divide.</p>"
  },
  {
    "id": "py-05",
    "level": 1,
    "concept": "math",
    "title": "Cookie sharing",
    "prompt": "<p>17 cookies are shared between 5 friends. On the first line, print how many cookies each friend gets (use <code>//</code>). On the second line, print how many are left over (use <code>%</code>).</p>",
    "starter": "# // gives whole groups, % gives the leftover\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "3\n2"
      }
    ],
    "hint": "print(17 // 5) and then print(17 % 5).",
    "solution": "print(17 // 5)\nprint(17 % 5)",
    "explain": "<p><code>//</code> divides and drops the remainder. <code>%</code> (modulo) gives just the remainder: what is left over.</p>"
  },
  {
    "id": "py-06",
    "level": 1,
    "concept": "print",
    "title": "Space facts",
    "prompt": "<p>Print two lines. First: <b>Planets: 8</b>. Second: <b>Moons of Mars: 2</b>. Use a comma inside <code>print()</code> to put text and a number together.</p>",
    "starter": "# print(\"Planets:\", 8) puts a space between them\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "Planets: 8\nMoons of Mars: 2"
      }
    ],
    "hint": "print(\"Planets:\", 8) - the comma adds a space for you.",
    "solution": "print(\"Planets:\", 8)\nprint(\"Moons of Mars:\", 2)",
    "explain": "<p>Separating things with commas in <code>print()</code> prints them side by side with a space in between.</p>"
  },
  {
    "id": "py-07",
    "level": 2,
    "concept": "input",
    "title": "Say my name",
    "prompt": "<p>The program reads a name with <code>input()</code>. Print <b>Hello, NAME!</b> using that name. For example, if the name is Ada, print <b>Hello, Ada!</b></p>",
    "starter": "name = input()\n# print the greeting below\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "Hello, Ada!",
        "stdin": "Ada"
      },
      {
        "type": "stdout",
        "expect": "Hello, Sam!",
        "stdin": "Sam"
      },
      {
        "type": "stdout",
        "expect": "Hello, Zoe!",
        "stdin": "Zoe"
      }
    ],
    "hint": "Use an f-string: print(f\"Hello, {name}!\")",
    "solution": "name = input()\nprint(f\"Hello, {name}!\")",
    "explain": "<p><code>input()</code> reads what the user types and saves it in a variable. An f-string like <code>f\"Hello, {name}!\"</code> drops the variable into the text.</p>"
  },
  {
    "id": "py-08",
    "level": 2,
    "concept": "f-strings",
    "title": "Pet card",
    "prompt": "<p>Read a pet's name, then the kind of animal (two <code>input()</code> lines). Print <b>NAME is a KIND.</b> For example: <b>Rex is a dog.</b></p>",
    "starter": "name = input()\nkind = input()\n# print the pet card below\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "Rex is a dog.",
        "stdin": "Rex\ndog"
      },
      {
        "type": "stdout",
        "expect": "Luna is a cat.",
        "stdin": "Luna\ncat"
      },
      {
        "type": "stdout",
        "expect": "Bubbles is a goldfish.",
        "stdin": "Bubbles\ngoldfish"
      }
    ],
    "hint": "print(f\"{name} is a {kind}.\") - don't forget the dot at the end.",
    "solution": "name = input()\nkind = input()\nprint(f\"{name} is a {kind}.\")",
    "explain": "<p>You can put as many <code>{variables}</code> in an f-string as you like.</p>"
  },
  {
    "id": "py-09",
    "level": 2,
    "concept": "int",
    "title": "Birthday bot",
    "prompt": "<p>Read your age with <code>input()</code>. Print <b>Next year you will be N.</b> where N is your age plus 1.</p>",
    "starter": "age = input()\n# input() gives text - turn it into a number with int()\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "Next year you will be 11.",
        "stdin": "10"
      },
      {
        "type": "stdout",
        "expect": "Next year you will be 9.",
        "stdin": "8"
      },
      {
        "type": "stdout",
        "expect": "Next year you will be 13.",
        "stdin": "12"
      }
    ],
    "hint": "age = int(input()) makes it a number. Then use {age + 1} in an f-string.",
    "solution": "age = int(input())\nprint(f\"Next year you will be {age + 1}.\")",
    "explain": "<p><code>input()</code> always gives text. <code>int()</code> changes text like <code>\"10\"</code> into the number 10 so you can do math with it.</p>"
  },
  {
    "id": "py-10",
    "level": 2,
    "concept": "int",
    "title": "Fair candy split",
    "prompt": "<p>Read the number of candies, then the number of friends. Print two lines: <b>Each friend gets X</b> and <b>Left over: Y</b></p>",
    "starter": "candies = int(input())\nfriends = int(input())\n# print the two lines below\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "Each friend gets 4\nLeft over: 1",
        "stdin": "13\n3"
      },
      {
        "type": "stdout",
        "expect": "Each friend gets 5\nLeft over: 0",
        "stdin": "20\n4"
      },
      {
        "type": "stdout",
        "expect": "Each friend gets 0\nLeft over: 2",
        "stdin": "2\n5"
      }
    ],
    "hint": "Use candies // friends and candies % friends.",
    "solution": "candies = int(input())\nfriends = int(input())\nprint(f\"Each friend gets {candies // friends}\")\nprint(f\"Left over: {candies % friends}\")",
    "explain": "<p>Variables let you reuse numbers. <code>//</code> finds the fair share and <code>%</code> finds the leftover.</p>"
  },
  {
    "id": "py-11",
    "level": 2,
    "concept": "variables",
    "title": "Rocket trip",
    "prompt": "<p>Read the rocket's speed (km per hour), then the number of hours it flies. Print <b>The rocket flew D km</b> where D is speed times hours.</p>",
    "starter": "speed = int(input())\nhours = int(input())\n# work out the distance and print it\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "The rocket flew 300 km",
        "stdin": "100\n3"
      },
      {
        "type": "stdout",
        "expect": "The rocket flew 2500 km",
        "stdin": "500\n5"
      },
      {
        "type": "stdout",
        "expect": "The rocket flew 0 km",
        "stdin": "750\n0"
      }
    ],
    "hint": "distance = speed * hours, then print(f\"The rocket flew {distance} km\")",
    "solution": "speed = int(input())\nhours = int(input())\ndistance = speed * hours\nprint(f\"The rocket flew {distance} km\")",
    "explain": "<p>You can make a new variable from other variables: <code>distance = speed * hours</code>.</p>"
  },
  {
    "id": "py-12",
    "level": 2,
    "concept": "variables",
    "title": "Cheer machine",
    "prompt": "<p>Read a word, then a number. Print the word that many times on one line, with a space after each one. Example: <b>Yay</b> and <b>3</b> gives <b>Yay Yay Yay</b></p>",
    "starter": "word = input()\ntimes = int(input())\n# print the cheer below\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "Yay Yay Yay",
        "stdin": "Yay\n3"
      },
      {
        "type": "stdout",
        "expect": "Go Go",
        "stdin": "Go\n2"
      },
      {
        "type": "stdout",
        "expect": "Woof Woof Woof Woof Woof",
        "stdin": "Woof\n5"
      }
    ],
    "hint": "Add a space to the word, then multiply: (word + \" \") * times",
    "solution": "word = input()\ntimes = int(input())\nprint((word + \" \") * times)",
    "explain": "<p>Strings can be joined with <code>+</code> and repeated with <code>*</code>. Brackets decide what happens first.</p>"
  },
  {
    "id": "py-13",
    "level": 3,
    "concept": "if",
    "title": "Even or odd?",
    "prompt": "<p>Read a number. If it is even, print <b>even</b>. Otherwise print <b>odd</b>.</p>",
    "starter": "n = int(input())\n# use if and else\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "even",
        "stdin": "4"
      },
      {
        "type": "stdout",
        "expect": "odd",
        "stdin": "7"
      },
      {
        "type": "stdout",
        "expect": "even",
        "stdin": "0"
      },
      {
        "type": "stdout",
        "expect": "odd",
        "stdin": "15"
      }
    ],
    "hint": "A number is even when n % 2 == 0.",
    "solution": "n = int(input())\nif n % 2 == 0:\n    print(\"even\")\nelse:\n    print(\"odd\")",
    "explain": "<p><code>if</code> runs code only when something is True. <code>==</code> asks \"is it equal?\" and <code>else</code> handles everything else.</p>"
  },
  {
    "id": "py-14",
    "level": 3,
    "concept": "comparisons",
    "title": "Roller coaster",
    "prompt": "<p>Read a height in cm. If it is <b>120 or more</b>, print <b>You can ride!</b> Otherwise print <b>Sorry, too short.</b></p>",
    "starter": "height = int(input())\n# check the height\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "You can ride!",
        "stdin": "130"
      },
      {
        "type": "stdout",
        "expect": "Sorry, too short.",
        "stdin": "110"
      },
      {
        "type": "stdout",
        "expect": "You can ride!",
        "stdin": "120"
      }
    ],
    "hint": "Use >= for \"120 or more\": if height >= 120:",
    "solution": "height = int(input())\nif height >= 120:\n    print(\"You can ride!\")\nelse:\n    print(\"Sorry, too short.\")",
    "explain": "<p>Comparisons: <code>&gt;</code> bigger, <code>&lt;</code> smaller, <code>&gt;=</code> bigger or equal, <code>&lt;=</code> smaller or equal, <code>!=</code> not equal.</p>"
  },
  {
    "id": "py-15",
    "level": 3,
    "concept": "elif",
    "title": "Weather report",
    "prompt": "<p>Read the temperature. Print <b>Hot</b> if it is above 25, <b>Nice</b> if it is 15 to 25, and <b>Cold</b> if it is below 15.</p>",
    "starter": "temp = int(input())\n# use if, elif and else\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "Hot",
        "stdin": "30"
      },
      {
        "type": "stdout",
        "expect": "Nice",
        "stdin": "20"
      },
      {
        "type": "stdout",
        "expect": "Cold",
        "stdin": "5"
      },
      {
        "type": "stdout",
        "expect": "Nice",
        "stdin": "15"
      }
    ],
    "hint": "Check the biggest case first: if temp > 25 ... elif temp >= 15 ... else ...",
    "solution": "temp = int(input())\nif temp > 25:\n    print(\"Hot\")\nelif temp >= 15:\n    print(\"Nice\")\nelse:\n    print(\"Cold\")",
    "explain": "<p><code>elif</code> means \"else if\". Python checks each test in order and runs only the first one that is True.</p>"
  },
  {
    "id": "py-16",
    "level": 3,
    "concept": "elif",
    "title": "Who wins?",
    "prompt": "<p>Read Player 1's score, then Player 2's score. Print <b>Player 1 wins</b>, <b>Player 2 wins</b>, or <b>Tie</b>.</p>",
    "starter": "p1 = int(input())\np2 = int(input())\n# decide the winner\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "Player 1 wins",
        "stdin": "10\n7"
      },
      {
        "type": "stdout",
        "expect": "Player 2 wins",
        "stdin": "3\n8"
      },
      {
        "type": "stdout",
        "expect": "Tie",
        "stdin": "5\n5"
      }
    ],
    "hint": "if p1 > p2: ... elif p2 > p1: ... else: ...",
    "solution": "p1 = int(input())\np2 = int(input())\nif p1 > p2:\n    print(\"Player 1 wins\")\nelif p2 > p1:\n    print(\"Player 2 wins\")\nelse:\n    print(\"Tie\")",
    "explain": "<p>With three possible answers, use <code>if</code>, <code>elif</code> and <code>else</code>. If neither player is ahead, it must be a tie.</p>"
  },
  {
    "id": "py-17",
    "level": 3,
    "concept": "and/or",
    "title": "Space camp gate",
    "prompt": "<p>Read an age, then <b>yes</b> or <b>no</b> for having a ticket. If the age is 9 or more <b>and</b> the answer is yes, print <b>Welcome to space camp!</b> Otherwise print <b>Not today.</b></p>",
    "starter": "age = int(input())\nticket = input()\n# both things must be true\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "Welcome to space camp!",
        "stdin": "10\nyes"
      },
      {
        "type": "stdout",
        "expect": "Not today.",
        "stdin": "10\nno"
      },
      {
        "type": "stdout",
        "expect": "Not today.",
        "stdin": "7\nyes"
      },
      {
        "type": "stdout",
        "expect": "Welcome to space camp!",
        "stdin": "9\nyes"
      }
    ],
    "hint": "if age >= 9 and ticket == \"yes\":",
    "solution": "age = int(input())\nticket = input()\nif age >= 9 and ticket == \"yes\":\n    print(\"Welcome to space camp!\")\nelse:\n    print(\"Not today.\")",
    "explain": "<p><code>and</code> is True only when both sides are True. <code>or</code> is True when at least one side is True.</p>"
  },
  {
    "id": "py-18",
    "level": 3,
    "concept": "elif",
    "title": "Pet food helper",
    "prompt": "<p>Read a pet type. Print <b>bones</b> for dog, <b>fish</b> for cat, <b>carrots</b> for rabbit, and <b>I don't know that pet!</b> for anything else.</p>",
    "starter": "pet = input()\n# match the pet to its food\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "bones",
        "stdin": "dog"
      },
      {
        "type": "stdout",
        "expect": "fish",
        "stdin": "cat"
      },
      {
        "type": "stdout",
        "expect": "carrots",
        "stdin": "rabbit"
      },
      {
        "type": "stdout",
        "expect": "I don't know that pet!",
        "stdin": "dragon"
      }
    ],
    "hint": "Compare text with ==, like if pet == \"dog\":",
    "solution": "pet = input()\nif pet == \"dog\":\n    print(\"bones\")\nelif pet == \"cat\":\n    print(\"fish\")\nelif pet == \"rabbit\":\n    print(\"carrots\")\nelse:\n    print(\"I don't know that pet!\")",
    "explain": "<p>You can chain as many <code>elif</code>s as you need. The <code>else</code> at the end catches anything you didn't expect.</p>"
  },
  {
    "id": "py-19",
    "level": 4,
    "concept": "for",
    "title": "Count to N",
    "prompt": "<p>Read a number N. Print the numbers from 1 to N, one per line.</p>",
    "starter": "n = int(input())\n# use a for loop with range()\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "1\n2\n3",
        "stdin": "3"
      },
      {
        "type": "stdout",
        "expect": "1\n2\n3\n4\n5\n6",
        "stdin": "6"
      },
      {
        "type": "stdout",
        "expect": "1",
        "stdin": "1"
      }
    ],
    "hint": "range(1, n + 1) counts from 1 up to n.",
    "solution": "n = int(input())\nfor i in range(1, n + 1):\n    print(i)",
    "explain": "<p><code>for i in range(1, n + 1):</code> repeats the indented code, with <code>i</code> going 1, 2, 3 ... n. The end number of range is not included, so we add 1.</p>"
  },
  {
    "id": "py-20",
    "level": 4,
    "concept": "while",
    "title": "Launch countdown",
    "prompt": "<p>Read a number N. Count down from N to 1, one per line, then print <b>Blast off!</b> Use a <code>while</code> loop.</p>",
    "starter": "n = int(input())\n# while n > 0: ...\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "3\n2\n1\nBlast off!",
        "stdin": "3"
      },
      {
        "type": "stdout",
        "expect": "5\n4\n3\n2\n1\nBlast off!",
        "stdin": "5"
      },
      {
        "type": "stdout",
        "expect": "1\nBlast off!",
        "stdin": "1"
      }
    ],
    "hint": "Inside the loop: print(n), then n = n - 1. Print Blast off! after the loop.",
    "solution": "n = int(input())\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint(\"Blast off!\")",
    "explain": "<p>A <code>while</code> loop keeps going as long as its test is True. Make sure something changes each time, or it never stops!</p>"
  },
  {
    "id": "py-21",
    "level": 4,
    "concept": "totals",
    "title": "Add them all up",
    "prompt": "<p>Read a number N. Add up all the numbers from 1 to N and print the total. (For 4 that is 1+2+3+4 = 10.)</p>",
    "starter": "n = int(input())\ntotal = 0\n# add each number to total\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "10",
        "stdin": "4"
      },
      {
        "type": "stdout",
        "expect": "55",
        "stdin": "10"
      },
      {
        "type": "stdout",
        "expect": "1",
        "stdin": "1"
      },
      {
        "type": "stdout",
        "expect": "5050",
        "stdin": "100"
      }
    ],
    "hint": "Loop with for i in range(1, n + 1): and do total = total + i. Print after the loop.",
    "solution": "n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total = total + i\nprint(total)",
    "explain": "<p>A running total starts at 0 and grows inside the loop. Print it after the loop ends (not indented).</p>"
  },
  {
    "id": "py-22",
    "level": 4,
    "concept": "patterns",
    "title": "Star triangle",
    "prompt": "<p>Read a number N. Print a triangle of stars with N rows: 1 star on the first row, 2 on the second, and so on.</p>",
    "starter": "n = int(input())\n# \"*\" * 3 makes ***\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "*\n**\n***",
        "stdin": "3"
      },
      {
        "type": "stdout",
        "expect": "*\n**\n***\n****\n*****",
        "stdin": "5"
      },
      {
        "type": "stdout",
        "expect": "*",
        "stdin": "1"
      }
    ],
    "hint": "for row in range(1, n + 1): print(\"*\" * row)",
    "solution": "n = int(input())\nfor row in range(1, n + 1):\n    print(\"*\" * row)",
    "explain": "<p>Loops and string repetition together can draw pictures! Each time round the loop, the row number tells how many stars to print.</p>"
  },
  {
    "id": "py-23",
    "level": 4,
    "concept": "for",
    "title": "Times table",
    "prompt": "<p>Read a number. Print its times table from 1 to 5, like <b>3 x 1 = 3</b>, <b>3 x 2 = 6</b> ... <b>3 x 5 = 15</b></p>",
    "starter": "n = int(input())\n# loop i from 1 to 5\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15",
        "stdin": "3"
      },
      {
        "type": "stdout",
        "expect": "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35",
        "stdin": "7"
      },
      {
        "type": "stdout",
        "expect": "10 x 1 = 10\n10 x 2 = 20\n10 x 3 = 30\n10 x 4 = 40\n10 x 5 = 50",
        "stdin": "10"
      }
    ],
    "hint": "for i in range(1, 6): print(f\"{n} x {i} = {n * i}\")",
    "solution": "n = int(input())\nfor i in range(1, 6):\n    print(f\"{n} x {i} = {n * i}\")",
    "explain": "<p>f-strings work great inside loops: each time round, the numbers change.</p>"
  },
  {
    "id": "py-24",
    "level": 4,
    "concept": "while",
    "title": "Doubling coins",
    "prompt": "<p>On day 0 you have 1 coin. Every day your coins double. Read a goal number and print the first day you have <b>at least</b> that many coins. (Goal 10: day 4, because 1, 2, 4, 8, 16.)</p>",
    "starter": "goal = int(input())\ncoins = 1\nday = 0\n# keep doubling while you don't have enough\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "4",
        "stdin": "10"
      },
      {
        "type": "stdout",
        "expect": "7",
        "stdin": "100"
      },
      {
        "type": "stdout",
        "expect": "0",
        "stdin": "1"
      },
      {
        "type": "stdout",
        "expect": "6",
        "stdin": "64"
      }
    ],
    "hint": "while coins < goal: double coins and add 1 to day. Then print(day).",
    "solution": "goal = int(input())\ncoins = 1\nday = 0\nwhile coins < goal:\n    coins = coins * 2\n    day = day + 1\nprint(day)",
    "explain": "<p>Use <code>while</code> when you don't know how many times to repeat: it stops as soon as the test becomes False.</p>"
  },
  {
    "id": "py-25",
    "level": 5,
    "concept": "lists",
    "title": "New pet!",
    "prompt": "<p>The list <code>pets</code> already has three pets. Add <b>\"parrot\"</b> to the end with <code>append</code>. Then print how many pets there are, and on the next line print the last pet.</p>",
    "starter": "pets = [\"dog\", \"cat\", \"hamster\"]\n# add the parrot, then print\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "4\nparrot"
      },
      {
        "type": "expr",
        "expr": "pets",
        "expect": "['dog', 'cat', 'hamster', 'parrot']"
      }
    ],
    "hint": "pets.append(\"parrot\"), then print(len(pets)) and print(pets[-1]).",
    "solution": "pets = [\"dog\", \"cat\", \"hamster\"]\npets.append(\"parrot\")\nprint(len(pets))\nprint(pets[-1])",
    "explain": "<p>A list holds many things in order. <code>append</code> adds to the end, <code>len</code> counts items, and <code>[-1]</code> gets the last one.</p>"
  },
  {
    "id": "py-26",
    "level": 5,
    "concept": "lists",
    "title": "Snack list",
    "prompt": "<p>Read a line of snacks separated by spaces. For each snack, print <b>I like SNACK!</b> on its own line.</p>",
    "starter": "snacks = input().split()\n# loop over the list\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "I like apples!\nI like popcorn!",
        "stdin": "apples popcorn"
      },
      {
        "type": "stdout",
        "expect": "I like chips!\nI like grapes!\nI like cookies!",
        "stdin": "chips grapes cookies"
      },
      {
        "type": "stdout",
        "expect": "I like pretzels!",
        "stdin": "pretzels"
      }
    ],
    "hint": "for snack in snacks: print(f\"I like {snack}!\")",
    "solution": "snacks = input().split()\nfor snack in snacks:\n    print(f\"I like {snack}!\")",
    "explain": "<p><code>.split()</code> chops a line of text into a list of words. <code>for snack in snacks:</code> visits each item one by one.</p>"
  },
  {
    "id": "py-27",
    "level": 5,
    "concept": "sum/max/min",
    "title": "Game scores",
    "prompt": "<p>Read a line of scores separated by spaces. Print three lines: <b>Total: T</b>, <b>Best: B</b> and <b>Worst: W</b></p>",
    "starter": "scores = [int(s) for s in input().split()]\n# use sum(), max() and min()\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "Total: 16\nBest: 9\nWorst: 3",
        "stdin": "3 9 4"
      },
      {
        "type": "stdout",
        "expect": "Total: 50\nBest: 20\nWorst: 5",
        "stdin": "10 20 5 15"
      },
      {
        "type": "stdout",
        "expect": "Total: 7\nBest: 7\nWorst: 7",
        "stdin": "7"
      }
    ],
    "hint": "print(f\"Total: {sum(scores)}\") and the same idea with max and min.",
    "solution": "scores = [int(s) for s in input().split()]\nprint(f\"Total: {sum(scores)}\")\nprint(f\"Best: {max(scores)}\")\nprint(f\"Worst: {min(scores)}\")",
    "explain": "<p><code>sum()</code> adds up a list, <code>max()</code> finds the biggest and <code>min()</code> the smallest. The starter turned each word into a number for you.</p>"
  },
  {
    "id": "py-28",
    "level": 5,
    "concept": "strings",
    "title": "Word detective",
    "prompt": "<p>Read a word. Print three lines: <b>First: X</b> (first letter), <b>Last: Y</b> (last letter) and <b>Letters: N</b> (how many letters).</p>",
    "starter": "word = input()\n# word[0] is the first letter\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "First: s\nLast: e\nLetters: 5",
        "stdin": "snake"
      },
      {
        "type": "stdout",
        "expect": "First: r\nLast: t\nLetters: 6",
        "stdin": "rocket"
      },
      {
        "type": "stdout",
        "expect": "First: o\nLast: o\nLetters: 1",
        "stdin": "o"
      }
    ],
    "hint": "Use word[0], word[-1] and len(word).",
    "solution": "word = input()\nprint(f\"First: {word[0]}\")\nprint(f\"Last: {word[-1]}\")\nprint(f\"Letters: {len(word)}\")",
    "explain": "<p>A string is a sequence of letters, just like a list. Counting starts at 0, and <code>-1</code> means the last one.</p>"
  },
  {
    "id": "py-29",
    "level": 5,
    "concept": "counting",
    "title": "Red candy count",
    "prompt": "<p>Read a line of candy colors separated by spaces. Print <b>Red candies: N</b> where N is how many are <b>red</b>.</p>",
    "starter": "candies = input().split()\ncount = 0\n# count the red ones\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "Red candies: 3",
        "stdin": "red blue red green red"
      },
      {
        "type": "stdout",
        "expect": "Red candies: 0",
        "stdin": "blue green yellow"
      },
      {
        "type": "stdout",
        "expect": "Red candies: 1",
        "stdin": "red"
      }
    ],
    "hint": "Loop over candies and add 1 to count when candy == \"red\".",
    "solution": "candies = input().split()\ncount = 0\nfor candy in candies:\n    if candy == \"red\":\n        count = count + 1\nprint(f\"Red candies: {count}\")",
    "explain": "<p>Mixing a loop with an <code>if</code> lets you count only the items you care about. (Lists also have a shortcut: <code>candies.count(\"red\")</code>.)</p>"
  },
  {
    "id": "py-30",
    "level": 5,
    "concept": "lists",
    "title": "Even numbers only",
    "prompt": "<p>Read a line of numbers separated by spaces. Build a new list with only the <b>even</b> numbers and print the list. Example: <b>2 7 4 9</b> prints <b>[2, 4]</b></p>",
    "starter": "numbers = [int(x) for x in input().split()]\nevens = []\n# append the even ones, then print(evens)\n",
    "tests": [
      {
        "type": "stdout",
        "expect": "[2, 4]",
        "stdin": "2 7 4 9"
      },
      {
        "type": "stdout",
        "expect": "[10, 12, 0]",
        "stdin": "10 12 0 5"
      },
      {
        "type": "stdout",
        "expect": "[]",
        "stdin": "1 3 5"
      }
    ],
    "hint": "for n in numbers: if n % 2 == 0: evens.append(n). Then print(evens).",
    "solution": "numbers = [int(x) for x in input().split()]\nevens = []\nfor n in numbers:\n    if n % 2 == 0:\n        evens.append(n)\nprint(evens)",
    "explain": "<p>Start with an empty list <code>[]</code> and <code>append</code> the items that pass your test. This is called <i>filtering</i>.</p>"
  },
  {
    "id": "py-31",
    "level": 6,
    "concept": "functions",
    "title": "Dog years",
    "prompt": "<p>Write a function <code>dog_years(age)</code> that <b>returns</b> a dog's age in dog years: the age times 7.</p>",
    "starter": "def dog_years(age):\n    # return the answer\n    pass\n",
    "tests": [
      {
        "type": "expr",
        "expr": "dog_years(1)",
        "expect": "7"
      },
      {
        "type": "expr",
        "expr": "dog_years(3)",
        "expect": "21"
      },
      {
        "type": "expr",
        "expr": "dog_years(0)",
        "expect": "0"
      }
    ],
    "hint": "Replace pass with: return age * 7",
    "solution": "def dog_years(age):\n    return age * 7",
    "explain": "<p>A function is a reusable mini-program. The value in brackets (<code>age</code>) is a <i>parameter</i>, and <code>return</code> sends the answer back.</p>"
  },
  {
    "id": "py-32",
    "level": 6,
    "concept": "functions",
    "title": "FizzBuzz",
    "prompt": "<p>Write <code>fizzbuzz(n)</code>. Return <b>\"FizzBuzz\"</b> if n divides by 3 and 5, <b>\"Fizz\"</b> if it divides by 3, <b>\"Buzz\"</b> if it divides by 5, and otherwise the number as a string, like <b>\"7\"</b>.</p>",
    "starter": "def fizzbuzz(n):\n    # your code here\n    pass\n",
    "tests": [
      {
        "type": "expr",
        "expr": "fizzbuzz(9)",
        "expect": "'Fizz'"
      },
      {
        "type": "expr",
        "expr": "fizzbuzz(10)",
        "expect": "'Buzz'"
      },
      {
        "type": "expr",
        "expr": "fizzbuzz(30)",
        "expect": "'FizzBuzz'"
      },
      {
        "type": "expr",
        "expr": "fizzbuzz(7)",
        "expect": "'7'"
      }
    ],
    "hint": "Check FizzBuzz first (n % 15 == 0). For the last case, return str(n).",
    "solution": "def fizzbuzz(n):\n    if n % 15 == 0:\n        return \"FizzBuzz\"\n    elif n % 3 == 0:\n        return \"Fizz\"\n    elif n % 5 == 0:\n        return \"Buzz\"\n    else:\n        return str(n)",
    "explain": "<p>Order matters! 30 divides by 3, so if you checked Fizz first you'd never reach FizzBuzz. <code>str()</code> turns a number into text.</p>"
  },
  {
    "id": "py-33",
    "level": 6,
    "concept": "functions",
    "title": "Prime detector",
    "prompt": "<p>Write <code>is_prime(n)</code> that returns <b>True</b> if n is a prime number and <b>False</b> if not. A prime is bigger than 1 and only divides by 1 and itself (2, 3, 5, 7, 11 ...).</p>",
    "starter": "def is_prime(n):\n    # your code here\n    pass\n",
    "tests": [
      {
        "type": "expr",
        "expr": "is_prime(2)",
        "expect": "True"
      },
      {
        "type": "expr",
        "expr": "is_prime(13)",
        "expect": "True"
      },
      {
        "type": "expr",
        "expr": "is_prime(9)",
        "expect": "False"
      },
      {
        "type": "expr",
        "expr": "is_prime(1)",
        "expect": "False"
      }
    ],
    "hint": "If n < 2 return False. Loop d from 2 to n - 1: if n % d == 0 return False. After the loop return True.",
    "solution": "def is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, n):\n        if n % d == 0:\n            return False\n    return True",
    "explain": "<p><code>return</code> leaves the function straight away. As soon as we find a divisor we know the answer is False; if none is found, it is prime.</p>"
  },
  {
    "id": "py-34",
    "level": 6,
    "concept": "functions",
    "title": "Backwards words",
    "prompt": "<p>Write <code>reverse_word(word)</code> that returns the word spelled backwards. <code>reverse_word(\"rocket\")</code> gives <b>\"tekcor\"</b>.</p>",
    "starter": "def reverse_word(word):\n    # your code here\n    pass\n",
    "tests": [
      {
        "type": "expr",
        "expr": "reverse_word('rocket')",
        "expect": "'tekcor'"
      },
      {
        "type": "expr",
        "expr": "reverse_word('a')",
        "expect": "'a'"
      },
      {
        "type": "expr",
        "expr": "reverse_word('')",
        "expect": "''"
      },
      {
        "type": "expr",
        "expr": "reverse_word('racecar')",
        "expect": "'racecar'"
      }
    ],
    "hint": "Start with result = \"\" and loop: result = letter + result. Or use the slice word[::-1].",
    "solution": "def reverse_word(word):\n    result = \"\"\n    for letter in word:\n        result = letter + result\n    return result",
    "explain": "<p>Adding each letter to the <i>front</i> builds the word backwards. Python's shortcut is <code>word[::-1]</code>. Words that read the same both ways, like racecar, are palindromes!</p>"
  },
  {
    "id": "py-35",
    "level": 6,
    "concept": "functions",
    "title": "Vowel counter",
    "prompt": "<p>Write <code>count_vowels(text)</code> that returns how many vowels (a, e, i, o, u) are in the text. Count capital letters too!</p>",
    "starter": "def count_vowels(text):\n    # your code here\n    pass\n",
    "tests": [
      {
        "type": "expr",
        "expr": "count_vowels('banana')",
        "expect": "3"
      },
      {
        "type": "expr",
        "expr": "count_vowels('Sky')",
        "expect": "0"
      },
      {
        "type": "expr",
        "expr": "count_vowels('AEIOU')",
        "expect": "5"
      },
      {
        "type": "expr",
        "expr": "count_vowels('Outer Space')",
        "expect": "5"
      }
    ],
    "hint": "Loop over text.lower() and check if letter in \"aeiou\".",
    "solution": "def count_vowels(text):\n    count = 0\n    for letter in text.lower():\n        if letter in \"aeiou\":\n            count = count + 1\n    return count",
    "explain": "<p><code>.lower()</code> makes every letter small, so A and a count the same. <code>in</code> checks if a letter is inside a string.</p>"
  },
  {
    "id": "py-36",
    "level": 6,
    "concept": "functions",
    "title": "Rock, paper, scissors",
    "prompt": "<p>Write <code>rps_winner(p1, p2)</code>. Each player picks <b>\"rock\"</b>, <b>\"paper\"</b> or <b>\"scissors\"</b>. Return <b>\"Player 1\"</b>, <b>\"Player 2\"</b> or <b>\"Tie\"</b>. Rock beats scissors, scissors beats paper, paper beats rock.</p>",
    "starter": "def rps_winner(p1, p2):\n    # your code here\n    pass\n",
    "tests": [
      {
        "type": "expr",
        "expr": "rps_winner('rock', 'scissors')",
        "expect": "'Player 1'"
      },
      {
        "type": "expr",
        "expr": "rps_winner('rock', 'paper')",
        "expect": "'Player 2'"
      },
      {
        "type": "expr",
        "expr": "rps_winner('paper', 'paper')",
        "expect": "'Tie'"
      },
      {
        "type": "expr",
        "expr": "rps_winner('scissors', 'paper')",
        "expect": "'Player 1'"
      }
    ],
    "hint": "If p1 == p2 it's a tie. Then use or to list the three ways Player 1 can win.",
    "solution": "def rps_winner(p1, p2):\n    if p1 == p2:\n        return \"Tie\"\n    if (p1 == \"rock\" and p2 == \"scissors\") or (p1 == \"scissors\" and p2 == \"paper\") or (p1 == \"paper\" and p2 == \"rock\"):\n        return \"Player 1\"\n    return \"Player 2\"",
    "explain": "<p>Handle the tie first, then list every way Player 1 can win with <code>and</code> and <code>or</code>. If none match, Player 2 must have won.</p>"
  }
];
