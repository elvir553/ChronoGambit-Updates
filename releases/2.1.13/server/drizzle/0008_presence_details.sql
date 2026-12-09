ALTER TABLE player_presence ADD COLUMN profile_id TEXT REFERENCES rating_players (id);
ALTER TABLE player_presence ADD COLUMN activity TEXT NOT NULL DEFAULT 'unknown';
