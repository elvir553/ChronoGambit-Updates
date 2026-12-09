CREATE TABLE creator_rewards (
    player TEXT PRIMARY KEY NOT NULL REFERENCES rating_players (id)
);
