-- Every Claude Code routine run (nightly content, 6-hour doctor) checks in at the start and reports at the end,
-- so a run that crashed, timed out or never started is visible.
CREATE TABLE IF NOT EXISTS routine_runs (
  id         TEXT PRIMARY KEY,
  family_id  TEXT NOT NULL,
  kind       TEXT NOT NULL,          -- nightly | doctor
  started_at INTEGER NOT NULL,
  ended_at   INTEGER,
  status     TEXT NOT NULL,          -- running | ok | partial | failed
  report     TEXT                    -- JSON: { added, rejected, failures, fixed, reran, needsHuman, summary }
);
CREATE INDEX IF NOT EXISTS routine_runs_recent ON routine_runs (family_id, kind, started_at);

-- What happened to each error: "noise", "fixed: <branch/PR>", "retired question", "reran content", "emailed" …
ALTER TABLE errors ADD COLUMN resolution TEXT;
