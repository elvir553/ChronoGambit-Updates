CREATE TABLE rift_rooms (
    code TEXT PRIMARY KEY,
    host_key TEXT NOT NULL UNIQUE,
    guest_key TEXT,
    variant TEXT NOT NULL CHECK (variant IN ('classic', 'cascade', 'echo', 'paradox')),
    host_side TEXT NOT NULL DEFAULT 'w' CHECK (host_side IN ('w', 'b')),
    turn TEXT NOT NULL DEFAULT 'w' CHECK (turn IN ('w', 'b')),
    revision INTEGER NOT NULL DEFAULT 0,
    round INTEGER NOT NULL DEFAULT 1,
    moves TEXT NOT NULL DEFAULT '[]',
    result TEXT,
    rematch_side TEXT CHECK (rematch_side IN ('w', 'b')),
    updated INTEGER NOT NULL
);

CREATE INDEX rift_rooms_updated ON rift_rooms (updated);
