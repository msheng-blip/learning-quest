-- More catalog content written by the nightly routine (shared by every kid in the family).
CREATE TABLE IF NOT EXISTS lessons (
  family_id  TEXT NOT NULL,
  subject    TEXT NOT NULL,
  skill      TEXT NOT NULL,
  body       TEXT NOT NULL,          -- {title, bigIdea, html, example:{problem,steps,answer}, tips:[]}
  created_at INTEGER NOT NULL,
  PRIMARY KEY (family_id, subject, skill)
);
CREATE TABLE IF NOT EXISTS writing_texts (
  id         TEXT PRIMARY KEY,
  family_id  TEXT NOT NULL,
  grade      INTEGER NOT NULL,
  body       TEXT NOT NULL,          -- {id, grade, genre, title, html, prompts:[...]}
  created_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS py_challenges (
  id         TEXT PRIMARY KEY,
  family_id  TEXT NOT NULL,
  level      INTEGER NOT NULL,
  body       TEXT NOT NULL,          -- {id, level, concept, title, prompt, starter, tests, hint, solution, explain}
  created_at INTEGER NOT NULL
);
