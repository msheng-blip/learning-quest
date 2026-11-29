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
  cs: [30, 0, 0, 0, 0, 0, 30] });          // computer science: 30 min on weekend days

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
};
/* Subjects that use the question engine (tests, lessons, practice, reviews). */
K.BANK_SUBJECTS = ["math", "ela", "cs"];

K.AVATARS = ["🦊", "🚀", "🦄", "🐉", "🐼", "🦁", "🐬", "🦖", "🌟", "⚡", "🐙", "🦉"];
