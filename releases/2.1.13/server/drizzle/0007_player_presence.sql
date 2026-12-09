CREATE TABLE player_presence (
    id TEXT PRIMARY KEY NOT NULL,
    seen INTEGER NOT NULL
);

CREATE INDEX player_presence_seen ON player_presence (seen);
