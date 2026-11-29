-- Focus monitor: each kid's live state (heartbeat from the device every minute during a session),
-- and a log of away/idle periods for daily focus numbers.
CREATE TABLE IF NOT EXISTS presence (
  family_id   TEXT NOT NULL,
  kid_id      TEXT NOT NULL,
  state       TEXT NOT NULL,         -- working | idle | away | stopped
  state_since INTEGER NOT NULL,      -- when the current state began
  subject     TEXT,
  session_id  TEXT,
  screen      TEXT,
  goal_left   INTEGER,               -- minutes still needed for today's goal (0 = done)
  device_id   TEXT,
  updated_at  INTEGER NOT NULL,      -- last heartbeat
  alerted_at  INTEGER,               -- last parent alert for this kid
  PRIMARY KEY (family_id, kid_id)
);

CREATE TABLE IF NOT EXISTS focus_log (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  family_id TEXT NOT NULL,
  kid_id    TEXT NOT NULL,
  kind      TEXT NOT NULL,           -- away | idle | alert
  seconds   INTEGER,
  subject   TEXT,
  at        INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS focus_log_kid ON focus_log(family_id, kid_id, at);
