import { Router } from "express";
import { cachePokemon, findCachedPokemon } from "../db/pokemonRepo";
import type { Pokemon } from "../../../src/types/pokemon";

const router = Router();

router.get("/:idOrName", async (req, res) => {
  const key = req.params.idOrName.trim().toLowerCase();
  const cached = findCachedPokemon(key);
  if (cached) {
    res.set("X-Cache", "HIT").json(cached);
    return;
  }

  const apiRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(key)}`);
  if (apiRes.status === 404) {
    res.status(404).json({ error: `No Pokemon found for "${key}"` });
    return;
  }
  if (!apiRes.ok) {
    res.status(502).json({ error: `PokeAPI error: ${apiRes.status}` });
    return;
  }

  const pokemon = (await apiRes.json()) as Pokemon;
  cachePokemon(pokemon);
  res.set("X-Cache", "MISS").json(findCachedPokemon(String(pokemon.id)));
});

export default router;
