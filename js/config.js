/* First-run defaults. Everything here can be changed later in the Parent view (Settings),
   and changes there are what the app actually uses. */
K.DEFAULT_KIDS = [
  {
    id: "evie", name: "Evie", avatar: "🦊", pin: "1111", grade: 5,
    // start = grade of the on-grade check-up; max = highest grade the app will climb to
    subjects: { math: { start: 5, max: 9 }, ela: { start: 5, max: 9 }, cs: { start: 5, max: 7 } },
    // Benchmarks missed on the FAST PM1 report (Aug/Sep 2026). The test and practice lean toward these.
    focus: {
      math: ["MA.5.AR.3.1", "MA.5.AR.3.2", "MA.5.AR.1.1", "MA.5.AR.2.3", "MA.5.AR.2.4", "MA.5.NSO.2.2", "MA.5.NSO.2.5",
        "MA.5.NSO.1.4", "MA.5.NSO.1.5", "MA.5.FR.2.4", "MA.5.AR.1.3", "MA.5.AR.1.2", "MA.5.M.2.1", "MA.5.DP.1.1",
        "MA.5.DP.1.2", "MA.5.GR.3.3"],
      ela: ["ELA.5.R.1.3", "ELA.5.R.1.2", "ELA.5.R.2.4", "ELA.5.R.2.2", "ELA.5.R.2.1", "ELA.5.R.3.1", "ELA.5.R.3.2",
        "ELA.5.R.3.3", "ELA.5.V.1.3", "ELA.5.V.1.2"],
    },
  },
  {
    id: "edison", name: "Edison", avatar: "🚀", pin: "2222", grade: 3,
    subjects: { math: { start: 3, max: 9 }, ela: { start: 3, max: 9 }, cs: { start: 3, max: 7 } },
    focus: {
      math: ["MA.3.AR.3.3", "MA.3.FR.2.1", "MA.3.FR.2.2", "MA.3.GR.2.1", "MA.3.GR.2.3"],
      ela: ["ELA.3.R.3.1", "ELA.3.R.3.2", "ELA.3.R.1.4", "ELA.3.R.1.3", "ELA.3.R.1.1", "ELA.3.R.1.2", "ELA.3.R.2.1",
        "ELA.3.R.3.3", "ELA.3.V.1.3", "ELA.3.V.1.2"],
    },
  },
  {
    // Test account for trying features without touching the kids' progress.
    id: "tester", name: "July", avatar: "🧪", pin: "9999", grade: 5,
    subjects: { math: { start: 5, max: 9 }, ela: { start: 5, max: 9 }, cs: { start: 5, max: 7 } },
    focus: { math: [], ela: [] },
  },
];

/* Daily goal in minutes per subject, Sunday..Saturday (0 = rest day). Editable per kid in Settings. */
K.DEFAULT_GOALS = () => ({ math: [60, 30, 30, 30, 30, 30, 60], ela: [60, 30, 30, 30, 30, 30, 60],
  write: [0, 0, 0, 0, 0, 0, 0],            // writing: as time permits
  cs: [30, 0, 0, 0, 0, 0, 30],             // computer science: 30 min on weekend days
  comp: [0, 0, 0, 0, 0, 0, 0] });          // math competitions: as time permits (set per kid)

/* Private GitHub repo used for cloud sync of progress + settings (token is entered per device in Parent → Settings). */
K.DEFAULT_DATA_REPO = "msheng-blip/learning-quest-data";

/* Where the app lives now. The old GitHub Pages copy saves its last progress, then sends everyone here. */
K.HOME_URL = "https://learning-quest.learning-quest-worker.workers.dev/";

/* kind: "bank" = question-bank subject (placement test, lessons, practice); "write" = writing module; "cs" = coding hub */
K.SUBJECTS = {
  math: { name: "Math", icon: "🔢", color: "var(--math)", kind: "bank", levels: true, focus: true },
  ela: { name: "Reading (ELA)", icon: "📚", color: "var(--ela)", kind: "bank", levels: true, focus: true },
  write: { name: "Writing (ELA)", icon: "✍️", color: "#c2589b", kind: "write" },
  cs: { name: "Computer Science", icon: "💻", color: "#3b82c4", kind: "cs", levels: true },
  comp: { name: "Math Competitions", icon: "🏆", color: "#c99a06", kind: "bank", levels: true },
};
/* Subjects that use the question engine (tests, lessons, practice, reviews). */
K.BANK_SUBJECTS = ["math", "ela", "cs", "comp"];

/* Math Competitions levels (stored as grade 3-6) and the contests they prepare for. */
K.COMP_LEVELS = {
  3: "Level 1 · CML Grade 3 · Kangaroo 1–2",
  4: "Level 2 · CML Grade 4 · Kangaroo 3–4",
  5: "Level 3 · CML Grade 5 · MOEMS E (easier)",
  6: "Level 4 · MOEMS E (harder) · Kangaroo 5–6",
  7: "Level 5 · MOEMS Division M · Kangaroo 7–8",
};
K.levelName = (subject, g) => subject === "comp" ? (K.COMP_LEVELS[g] || "Level " + (g - 2)) : (g === 0 ? "K" : "Grade " + g);
/* Mock contests (original problems, contest format). */
K.MOCKS = {
  cml: { name: "Mock CML", icon: "📝", n: 6, minutes: 30, mix: [1, 1, 2, 2, 3, 3], note: "6 problems · 30 minutes · short answers" },
  moems: { name: "Mock MOEMS Olympiad", icon: "🥇", n: 5, minutes: 25, mix: [1, 2, 2, 3, 3], perProblem: [3, 4, 5, 6, 7], note: "5 problems · suggested 3–7 minutes each" },
  kangaroo: { name: "Mock Kangaroo", icon: "🦘", n: 12, minutes: 40, mix: [1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3], points: { 1: 3, 2: 4, 3: 5 }, mcOnly: true, note: "12 multiple-choice · 40 minutes · 3/4/5 points" },
};

K.AVATARS = ["🦊", "🚀", "🦄", "🐉", "🐼", "🦁", "🐬", "🦖", "🌟", "⚡", "🐙", "🦉"];

/* 📏 Conversion facts shown on math questions that mention units (like the FAST reference sheet).
   Only the groups whose words appear in the question are shown. */
K.CONVERSIONS = [
  { name: "Weight", re: /\b(pounds?|lbs?|ounces?|oz|tons?)\b/i, rows: ["1 pound (lb) = 16 ounces (oz)", "1 ton = 2,000 pounds"] },
  { name: "Length", re: /\b(inch(es)?|in\.|f(oo|ee)t|ft|yards?|yd|miles?|mi)\b/i, rows: ["1 foot (ft) = 12 inches (in)", "1 yard (yd) = 3 feet = 36 inches", "1 mile (mi) = 5,280 feet = 1,760 yards"] },
  { name: "Liquid volume", re: /\b(cups?|pints?|pt|quarts?|qt|gallons?|gal|fluid ounces?|fl\.? ?oz)\b/i, rows: ["1 cup (c) = 8 fluid ounces (fl oz)", "1 pint (pt) = 2 cups", "1 quart (qt) = 2 pints = 4 cups", "1 gallon (gal) = 4 quarts = 8 pints = 16 cups"] },
  { name: "Time", re: /\b(seconds?|minutes?|min|hours?|hr|days?|weeks?|months?|years?)\b/i, rows: ["1 minute = 60 seconds", "1 hour = 60 minutes", "1 day = 24 hours", "1 week = 7 days", "1 year = 12 months = 52 weeks = 365 days"] },
  { name: "Metric length", re: /\b(millimet(er|re)s?|mm|centimet(er|re)s?|cm|met(er|re)s?|kilomet(er|re)s?|km)\b/i, rows: ["1 centimeter (cm) = 10 millimeters (mm)", "1 meter (m) = 100 centimeters = 1,000 millimeters", "1 kilometer (km) = 1,000 meters"] },
  { name: "Metric mass", re: /\b(grams?|g|kilograms?|kg|milligrams?|mg)\b/i, rows: ["1 kilogram (kg) = 1,000 grams (g)", "1 gram = 1,000 milligrams (mg)"] },
  { name: "Metric volume", re: /\b(lit(er|re)s?|L|millilit(er|re)s?|mL)\b/, rows: ["1 liter (L) = 1,000 milliliters (mL)"] },
  { name: "Money", re: /\b(cents?|dimes?|nickels?|quarters?|pennies|penny)\b/i, rows: ["1 dollar = 100 cents", "1 quarter = 25¢ · 1 dime = 10¢ · 1 nickel = 5¢ · 1 penny = 1¢"] },
];
K.conversionsFor = function (item) {
  if (!item || !/^(MA|COMP)\./.test(item.skill || item.standard || "")) return [];
  const txt = [item.stem].concat(item.choices || []).join(" ").replace(/<[^>]+>/g, " ");
  // "quarter" in a fraction question isn't money; "min" inside words is handled by \b
  return K.CONVERSIONS.filter(c => c.re.test(txt) && !(c.name === "Money" && !/\$|cents?|¢|coins?|dollars?/i.test(txt)));
};
