-- Daily insights written by the nightly Claude Code routine (one row per kid per day, plus a family overview).
CREATE TABLE IF NOT EXISTS insights (
  family_id  TEXT NOT NULL,
  day        TEXT NOT NULL,          -- YYYY-MM-DD (America/New_York)
  kid_id     TEXT NOT NULL,          -- '_family' for the overview
  summary    TEXT NOT NULL,
  tip        TEXT,
  stats      TEXT,                   -- JSON numbers the summary was based on
  created_at INTEGER NOT NULL,
  PRIMARY KEY (family_id, day, kid_id)
);
