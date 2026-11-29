-- Error reporting, the question catalog, one row per answer, and the scheduled check-up log.

-- Errors from devices (window errors, failed syncs, failed AI calls) and from the server itself.
CREATE TABLE IF NOT EXISTS errors (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  family_id  TEXT NOT NULL,
  source     TEXT NOT NULL,          -- client | server | job
  device_id  TEXT,
  kid_id     TEXT,
  kind       TEXT,                   -- crash | sync | ai | api | other
  message    TEXT NOT NULL,
  detail     TEXT,                   -- stack / context JSON
  screen     TEXT,
  app_ver    TEXT,
  fingerprint TEXT NOT NULL,         -- groups repeats of the same problem
  at         INTEGER NOT NULL,
  handled_at INTEGER                 -- set by the 6-hour check-up once reported
);
CREATE INDEX IF NOT EXISTS errors_at ON errors(family_id, at);
CREATE INDEX IF NOT EXISTS errors_open ON errors(family_id, handled_at);

-- Question catalog: built-in bank questions + AI-written ones (shared by every kid in the family).
CREATE TABLE IF NOT EXISTS questions (
  id          TEXT PRIMARY KEY,
  family_id   TEXT,                  -- NULL = built-in bank (everyone); otherwise AI-written for this family
  subject     TEXT NOT NULL,
  grade       INTEGER NOT NULL,
  skill       TEXT,
  standard    TEXT,
  difficulty  INTEGER,
  type        TEXT,
  passage_id  TEXT,
  source      TEXT NOT NULL,         -- bank | ai
  content_hash TEXT,                 -- de-duplicates AI questions
  body        TEXT NOT NULL,         -- full question JSON (stem, choices, answer, why, explain, hint, steps)
  status      TEXT NOT NULL DEFAULT 'active',   -- active | flagged | retired
  created_at  INTEGER NOT NULL,
  updated_at  INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS questions_lookup ON questions(subject, grade, skill);
CREATE INDEX IF NOT EXISTS questions_standard ON questions(standard);
CREATE UNIQUE INDEX IF NOT EXISTS questions_hash ON questions(family_id, content_hash);

CREATE TABLE IF NOT EXISTS passages (
  id         TEXT PRIMARY KEY,
  family_id  TEXT,
  subject    TEXT NOT NULL,
  grade      INTEGER NOT NULL,
  source     TEXT NOT NULL,
  body       TEXT NOT NULL,          -- {title, genre, html, author}
  created_at INTEGER NOT NULL
);

-- One row per answer (test, practice, warm-up, guided). Append-only; the device's id makes re-sends harmless.
CREATE TABLE IF NOT EXISTS answers (
  id          TEXT PRIMARY KEY,      -- client-generated, so retries don't duplicate
  family_id   TEXT NOT NULL,
  kid_id      TEXT NOT NULL,
  session_id  TEXT,
  question_id TEXT NOT NULL,
  subject     TEXT,
  grade       INTEGER,
  skill       TEXT,
  standard    TEXT,
  difficulty  INTEGER,
  phase       TEXT,                  -- test | practice | foundation | guided
  given       TEXT,
  correct     INTEGER NOT NULL,
  timed_out   INTEGER NOT NULL DEFAULT 0,
  seconds     INTEGER,
  device_id   TEXT,
  at          INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS answers_kid ON answers(family_id, kid_id, at);
CREATE INDEX IF NOT EXISTS answers_question ON answers(question_id);
CREATE INDEX IF NOT EXISTS answers_standard ON answers(family_id, standard);

-- Scheduled check-up runs (every 6 hours).
CREATE TABLE IF NOT EXISTS job_runs (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  job        TEXT NOT NULL,
  started_at INTEGER NOT NULL,
  ended_at   INTEGER,
  ok         INTEGER,
  summary    TEXT
);
