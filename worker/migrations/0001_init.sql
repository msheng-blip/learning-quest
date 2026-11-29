-- Learning Quest database. Every table carries family_id so more families/apps can be added later.

CREATE TABLE IF NOT EXISTS families (
  id         TEXT PRIMARY KEY,
  name       TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
INSERT OR IGNORE INTO families (id, name, created_at) VALUES ('default', 'Family', 0);

-- Approved devices. Only a SHA-256 hash of each device token is stored.
CREATE TABLE IF NOT EXISTS devices (
  id         TEXT PRIMARY KEY,
  family_id  TEXT NOT NULL REFERENCES families(id),
  name       TEXT NOT NULL,
  user_agent TEXT,
  token_hash TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL,
  last_seen  INTEGER NOT NULL,
  revoked_at INTEGER
);
CREATE INDEX IF NOT EXISTS devices_family ON devices(family_id);

-- Pending sign-ins: family PIN accepted, waiting for the emailed 6-digit code.
CREATE TABLE IF NOT EXISTS login_codes (
  id          TEXT PRIMARY KEY,
  family_id   TEXT NOT NULL,
  device_name TEXT NOT NULL,
  code_hash   TEXT NOT NULL,
  ip          TEXT,
  attempts    INTEGER NOT NULL DEFAULT 0,
  expires_at  INTEGER NOT NULL,
  created_at  INTEGER NOT NULL
);

-- Every PIN attempt (for rate limiting and the parent's security log).
CREATE TABLE IF NOT EXISTS auth_attempts (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  family_id TEXT NOT NULL,
  ip        TEXT,
  kind      TEXT NOT NULL,      -- pin | code
  ok        INTEGER NOT NULL,
  at        INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS auth_attempts_ip ON auth_attempts(ip, at);

-- JSON documents (settings, progress-<kid>), versioned for safe merging between devices.
-- Large documents are split across doc_chunks (D1 rows are limited in size).
CREATE TABLE IF NOT EXISTS docs (
  family_id  TEXT NOT NULL,
  key        TEXT NOT NULL,
  version    INTEGER NOT NULL,
  chunks     INTEGER NOT NULL,
  bytes      INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  updated_by TEXT,
  PRIMARY KEY (family_id, key)
);
CREATE TABLE IF NOT EXISTS doc_chunks (
  family_id TEXT NOT NULL,
  key       TEXT NOT NULL,
  idx       INTEGER NOT NULL,
  data      TEXT NOT NULL,
  PRIMARY KEY (family_id, key, idx)
);

-- AI calls made through the server (for limits and the parent view).
CREATE TABLE IF NOT EXISTS ai_usage (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  family_id     TEXT NOT NULL,
  device_id     TEXT,
  model         TEXT,
  purpose       TEXT,
  input_tokens  INTEGER,
  output_tokens INTEGER,
  ok            INTEGER NOT NULL,
  at            INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS ai_usage_at ON ai_usage(family_id, at);
