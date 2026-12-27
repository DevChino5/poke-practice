import { db } from "./database";
import type { Pokemon } from "../../../src/types/pokemon";

interface PokemonRow {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprite_url: string | null;
}

interface TypeRow {
  slot: number;
  type_name: string;
}

const selectById = db.prepare("SELECT * FROM pokemon WHERE id = ?");
const selectByName = db.prepare("SELECT * FROM pokemon WHERE name = ?");
const selectTypes = db.prepare(
  "SELECT slot, type_name FROM pokemon_types WHERE pokemon_id = ? ORDER BY slot",
);

const insertPokemon = db.prepare(
  "INSERT OR REPLACE INTO pokemon (id, name, height, weight, sprite_url) VALUES (?, ?, ?, ?, ?)",
);
const insertType = db.prepare(
  "INSERT OR REPLACE INTO pokemon_types (pokemon_id, slot, type_name) VALUES (?, ?, ?)",
);

//Find: return a pokemon, or null if it's not saved
export function findCachedPokemon(key: string): Pokemon | null {
  const isId = /^\d+$/.test(key);
  const row = (isId ? selectById.get(Number(key)) : selectByName.get(key)) as unknown as
    | PokemonRow
    | undefined;
  if (!row) return null;

  const types = selectTypes.all(row.id) as unknown as TypeRow[];
  return {
    id: row.id,
    name: row.name,
    height: row.height,
    weight: row.weight,
    sprites: { front_default: row.sprite_url },
    types: types.map((t) => ({ slot: t.slot, type: { name: t.type_name, url: "" } })),
  };
}

//save pokemon and types
export function cachePokemon(p: Pokemon): void {
  db.exec("BEGIN");
  try {
    insertPokemon.run(p.id, p.name, p.height, p.weight, p.sprites.front_default);
    for (const t of p.types) insertType.run(p.id, t.slot, t.type.name);
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}
