-- Ramazan Ajandası 2027 — İsteğe Bağlı Üyelik ve Kişisel Kayıt Şeması (schema_version = 1)
-- UYARI: Üretim D1 (msklabsdesk_db) üzerinde çalıştırmadan önce CORE.md PII ve kota ölçümü onayını doğrulayın.

CREATE TABLE IF NOT EXISTS rmz_meta (
  key TEXT PRIMARY KEY,
  value INTEGER NOT NULL
);

INSERT OR IGNORE INTO rmz_meta (key, value) VALUES ('user_count', 0);
INSERT OR IGNORE INTO rmz_meta (key, value) VALUES ('user_limit', 3000);

CREATE TABLE IF NOT EXISTS rmz_users (
  id TEXT PRIMARY KEY,
  username_norm TEXT NOT NULL UNIQUE,
  pass_hash TEXT NOT NULL,
  pass_salt TEXT NOT NULL,
  recovery_hash TEXT NOT NULL,
  recovery_salt TEXT NOT NULL,
  fail_count INTEGER NOT NULL DEFAULT 0,
  lock_until INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS rmz_sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (user_id) REFERENCES rmz_users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_rmz_sessions_user ON rmz_sessions(user_id);

CREATE TABLE IF NOT EXISTS rmz_agendas (
  user_id TEXT NOT NULL,
  season TEXT NOT NULL DEFAULT '2027-1448',
  revision INTEGER NOT NULL DEFAULT 0,
  location_id TEXT NOT NULL DEFAULT '',
  bookmark INTEGER NOT NULL DEFAULT 1,
  completed_days_json TEXT NOT NULL DEFAULT '[]',
  fields_json TEXT NOT NULL DEFAULT '{}',
  last_op_id TEXT NOT NULL DEFAULT '',
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, season),
  FOREIGN KEY (user_id) REFERENCES rmz_users(id) ON DELETE CASCADE
);
