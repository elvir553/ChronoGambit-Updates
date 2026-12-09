CREATE TABLE IF NOT EXISTS league_events (
  day TEXT NOT NULL, player TEXT NOT NULL, platform TEXT NOT NULL, event TEXT NOT NULL,
  link TEXT NOT NULL DEFAULT '', count INTEGER NOT NULL DEFAULT 1, total_ms INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(day, player, platform, event, link)
);
CREATE INDEX IF NOT EXISTS league_player_day ON league_events(player,day);
