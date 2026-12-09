CREATE TABLE relic_unlocks (
    player TEXT NOT NULL REFERENCES rating_players (id),
    relic TEXT NOT NULL,
    cost INTEGER NOT NULL CHECK (cost > 0),
    PRIMARY KEY (player, relic)
);
