-- Read-aloud audio made once and reused by every kid and device (same text + voice = same audio).
CREATE TABLE IF NOT EXISTS tts_cache (
  key        TEXT PRIMARY KEY,       -- sha256(voice | text)
  voice      TEXT NOT NULL,
  chars      INTEGER NOT NULL,
  audio      BLOB NOT NULL,          -- mp3
  created_at INTEGER NOT NULL,
  used_at    INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS tts_cache_used ON tts_cache (used_at);

-- CS Academy content written by the nightly routine: lessons for the syllabus in data/csa.js, and project templates.
CREATE TABLE IF NOT EXISTS csa_content (
  id         TEXT PRIMARY KEY,       -- lesson id from the syllabus (e.g. "py-5-2") or "tpl-<name>"
  family_id  TEXT NOT NULL,
  kind       TEXT NOT NULL,          -- lesson | project
  branch     TEXT,
  body       TEXT NOT NULL,          -- lesson: {id, title, steps:[...], easy?: {steps}}  project: template object
  created_at INTEGER NOT NULL
);
