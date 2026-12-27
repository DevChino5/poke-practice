CREATE TABLE IF NOT EXISTS pokemon (
    id      INTEGER PRIMARY KEY,
    name    TEXT    NOT NULL UNIQUE,
    height  INTEGER NOT NULL,
    weight  INTEGER NOT NULL,
    sprite_url TEXT,
    fetched_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS pokemon_types (
    pokemon_id INTEGER NOT NULL REFERENCES pokemon(id) ON DELETE CASCADE,
    slot       INTEGER NOT NULL,
    type_name  TEXT NOT NULL,
    PRIMARY KEY (pokemon_id, slot)
);