CREATE TABLE rating_players (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    rating INTEGER NOT NULL DEFAULT 1000,
    games INTEGER NOT NULL DEFAULT 0,
    wins INTEGER NOT NULL DEFAULT 0,
    draws INTEGER NOT NULL DEFAULT 0
);

ALTER TABLE rooms ADD COLUMN host_profile TEXT REFERENCES rating_players (id);
ALTER TABLE rooms ADD COLUMN guest_profile TEXT REFERENCES rating_players (id);
ALTER TABLE rooms ADD COLUMN rank_round TEXT;

CREATE INDEX rating_leaders ON rating_players (rating DESC, games DESC, name) WHERE games >= 3;

CREATE TABLE rating_results (
    game_id TEXT PRIMARY KEY,
    host TEXT NOT NULL REFERENCES rating_players (id),
    guest TEXT NOT NULL REFERENCES rating_players (id),
    pair_first TEXT NOT NULL,
    pair_second TEXT NOT NULL,
    finished INTEGER NOT NULL,
    host_score REAL NOT NULL,
    host_delta INTEGER NOT NULL
);

CREATE INDEX rating_pair_finished ON rating_results (pair_first, pair_second, finished DESC);

-- Settle the score in the same write as the authoritative game result.
CREATE TRIGGER settle_rated_game AFTER UPDATE OF state ON rooms
WHEN NEW.rank_round IS NOT NULL AND NEW.host_profile <> NEW.guest_profile
    AND json_extract(OLD.state, '$.result.reason') IS NULL
    AND json_extract(NEW.state, '$.result.reason') IS NOT NULL
    AND (json_extract(NEW.state, '$.result.reason') <> 'resign' OR json_extract(NEW.state, '$.rev') >= 6)
BEGIN
    INSERT OR IGNORE INTO rating_results (game_id, host, guest, pair_first, pair_second, finished, host_score, host_delta)
    SELECT NEW.rank_round, h.id, g.id, min(h.id, g.id), max(h.id, g.id), NEW.updated,
        s.score, CAST(round(32 * (s.score - 1.0 / (1.0 + pow(10.0, (g.rating - h.rating) / 400.0)))) AS INTEGER)
    FROM rating_players AS h JOIN rating_players AS g
    CROSS JOIN (SELECT CASE json_extract(NEW.state, '$.result.winner')
        WHEN NEW.host_side THEN 1.0
        WHEN 'w' THEN 0.0
        WHEN 'b' THEN 0.0
        ELSE 0.5
    END AS score) AS s
    WHERE h.id = NEW.host_profile AND g.id = NEW.guest_profile
       AND NOT EXISTS (
           SELECT 1 FROM rating_results AS previous
           WHERE previous.pair_first = min(h.id, g.id)
               AND previous.pair_second = max(h.id, g.id)
               AND previous.finished > NEW.updated - 86400
       );
END;

CREATE TRIGGER apply_rated_game AFTER INSERT ON rating_results
BEGIN
    UPDATE rating_players
    SET rating = rating + CASE WHEN id = NEW.host THEN NEW.host_delta ELSE -NEW.host_delta END,
        games = games + 1,
        wins = wins + CASE WHEN id = NEW.host THEN NEW.host_score = 1 ELSE NEW.host_score = 0 END,
        draws = draws + (NEW.host_score = 0.5)
    WHERE id IN (NEW.host, NEW.guest);
END;

CREATE TABLE rating_queue (
    player TEXT PRIMARY KEY REFERENCES rating_players (id),
    seat_key TEXT NOT NULL UNIQUE,
    joined INTEGER NOT NULL,
    seen INTEGER NOT NULL,
    cancelled INTEGER NOT NULL DEFAULT 0,
    room_code TEXT
);

CREATE INDEX rating_queue_active ON rating_queue (seen) WHERE room_code IS NULL AND cancelled = 0;

-- A room and both tickets are committed together, so competing polls cannot double-match a player.
CREATE TRIGGER mark_rating_pair AFTER INSERT ON rooms
WHEN NEW.rank_round IS NOT NULL AND NEW.guest_profile IS NOT NULL
BEGIN
    UPDATE rating_queue SET room_code = NEW.code, seen = NEW.updated
    WHERE room_code IS NULL AND cancelled = 0 AND (
        (player = NEW.host_profile AND seat_key = NEW.host_key) OR
        (player = NEW.guest_profile AND seat_key = NEW.guest_key)
    );
END;
