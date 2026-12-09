ALTER TABLE rift_rooms ADD COLUMN variant_override TEXT
    CHECK (variant_override = 'duel');
