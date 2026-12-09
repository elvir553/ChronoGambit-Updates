ALTER TABLE rating_queue ADD COLUMN mode TEXT NOT NULL DEFAULT 'ranked' CHECK (mode IN ('ranked', 'casual'));

CREATE INDEX matchmaking_waiting ON rating_queue (mode, seen) WHERE room_code IS NULL AND cancelled = 0;

-- Friendly matchmaking uses the same atomic ticket assignment without a rated round.
CREATE TRIGGER mark_casual_pair AFTER INSERT ON rooms
WHEN NEW.rank_round IS NULL AND NEW.host_profile IS NOT NULL AND NEW.guest_profile IS NOT NULL
BEGIN
    UPDATE rating_queue SET room_code = NEW.code, seen = NEW.updated
    WHERE room_code IS NULL AND cancelled = 0 AND mode = 'casual' AND (
        (player = NEW.host_profile AND seat_key = NEW.host_key) OR
        (player = NEW.guest_profile AND seat_key = NEW.guest_key)
    );
END;
