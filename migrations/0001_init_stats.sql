-- Spirifly vNext: Esquema inicial de estadísticas anónimas pre-agregadas en Cloudflare D1
-- Todas las sentencias son idempotentes para ejecución segura en migraciones.

CREATE TABLE IF NOT EXISTS banner_contributions (
  game_id TEXT NOT NULL,
  banner_id TEXT NOT NULL,
  contributor_hash TEXT NOT NULL,
  server TEXT NOT NULL,
  total_pulls INTEGER NOT NULL CHECK (total_pulls >= 1 AND total_pulls <= 20000),
  five_star_count INTEGER NOT NULL CHECK (five_star_count >= 0),
  four_star_count INTEGER NOT NULL CHECK (four_star_count >= 0),
  pity_5_sum INTEGER NOT NULL CHECK (pity_5_sum >= 0),
  won_5050 INTEGER NOT NULL DEFAULT 0 CHECK (won_5050 >= 0),
  lost_5050 INTEGER NOT NULL DEFAULT 0 CHECK (lost_5050 >= 0),
  guaranteed_5 INTEGER NOT NULL DEFAULT 0 CHECK (guaranteed_5 >= 0),
  capturing_radiance INTEGER NOT NULL DEFAULT 0 CHECK (capturing_radiance >= 0),
  won_7525 INTEGER NOT NULL DEFAULT 0 CHECK (won_7525 >= 0),
  lost_7525 INTEGER NOT NULL DEFAULT 0 CHECK (lost_7525 >= 0),
  pity_5_hist_json TEXT NOT NULL,
  items_5_json TEXT NOT NULL,
  items_4_json TEXT NOT NULL,
  first_pull_time TEXT,
  last_pull_time TEXT,
  schema_version INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  PRIMARY KEY (game_id, banner_id, contributor_hash)
);

CREATE TABLE IF NOT EXISTS banner_aggregates (
  game_id TEXT NOT NULL,
  banner_id TEXT NOT NULL,
  contributors_count INTEGER NOT NULL DEFAULT 0 CHECK (contributors_count >= 0),
  total_pulls INTEGER NOT NULL DEFAULT 0 CHECK (total_pulls >= 0),
  five_star_count INTEGER NOT NULL DEFAULT 0 CHECK (five_star_count >= 0),
  four_star_count INTEGER NOT NULL DEFAULT 0 CHECK (four_star_count >= 0),
  pity_5_sum INTEGER NOT NULL DEFAULT 0 CHECK (pity_5_sum >= 0),
  won_5050 INTEGER NOT NULL DEFAULT 0 CHECK (won_5050 >= 0),
  lost_5050 INTEGER NOT NULL DEFAULT 0 CHECK (lost_5050 >= 0),
  guaranteed_5 INTEGER NOT NULL DEFAULT 0 CHECK (guaranteed_5 >= 0),
  capturing_radiance INTEGER NOT NULL DEFAULT 0 CHECK (capturing_radiance >= 0),
  won_7525 INTEGER NOT NULL DEFAULT 0 CHECK (won_7525 >= 0),
  lost_7525 INTEGER NOT NULL DEFAULT 0 CHECK (lost_7525 >= 0),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  PRIMARY KEY (game_id, banner_id)
);

CREATE TABLE IF NOT EXISTS banner_item_aggregates (
  game_id TEXT NOT NULL,
  banner_id TEXT NOT NULL,
  rarity INTEGER NOT NULL CHECK (rarity IN (4, 5)),
  item_key TEXT NOT NULL,
  pull_count INTEGER NOT NULL DEFAULT 0 CHECK (pull_count >= 0),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  PRIMARY KEY (game_id, banner_id, rarity, item_key)
);

CREATE TABLE IF NOT EXISTS banner_pity_aggregates (
  game_id TEXT NOT NULL,
  banner_id TEXT NOT NULL,
  pity INTEGER NOT NULL CHECK (pity >= 1 AND pity <= 90),
  hit_count INTEGER NOT NULL DEFAULT 0 CHECK (hit_count >= 0),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  PRIMARY KEY (game_id, banner_id, pity)
);

CREATE TABLE IF NOT EXISTS submit_rate_limits (
  ip_hash TEXT NOT NULL,
  window_key TEXT NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0 CHECK (request_count >= 0),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  PRIMARY KEY (ip_hash, window_key)
);

CREATE INDEX IF NOT EXISTS idx_contrib_game_banner ON banner_contributions(game_id, banner_id);
CREATE INDEX IF NOT EXISTS idx_rate_window ON submit_rate_limits(window_key);
