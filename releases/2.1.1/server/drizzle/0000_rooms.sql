CREATE TABLE rooms (
    code TEXT PRIMARY KEY,
    host_key TEXT NOT NULL UNIQUE,
    guest_key TEXT,
    host_side TEXT NOT NULL DEFAULT 'w' CHECK (host_side IN ('w', 'b')),
    revision INTEGER NOT NULL DEFAULT 0,
    host_ready INTEGER NOT NULL DEFAULT 0,
    guest_ready INTEGER NOT NULL DEFAULT 0,
    state TEXT NOT NULL,
    updated INTEGER NOT NULL
);

CREATE INDEX rooms_updated ON rooms (updated);
