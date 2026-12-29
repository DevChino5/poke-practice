import { writeFileSync } from "node:fs";

// first, get a pokemon name.
// second, fetch the pokemon from PokeAPI.
// third, write the pokemon to a file (save it).

// first
const pokemonName = process.argv[2];
//console.log(pokemonName);

// second

const url = "https://pokeapi.co/api/v2/pokemon/" + pokemonName;
const response = await fetch(url);
//console.log(response.status);

// third

if (response.status === 404) {
  console.error(`${pokemonName} was not found or does not exist, check spelling and try again.`);
} else if (response.ok === false) {
  console.error(
    `Something went wrong fetching ${pokemonName}: ${response.status} ${response.statusText}`,
  );
} else {
  const pokemon = await response.json();
  const fileName = "C:/Users/theta/myPokemon/" + pokemon.name + ".json";
  const fileText = JSON.stringify(pokemon, null, 2);
  writeFileSync(fileName, fileText);
  console.log("Pokemon saved" + " " + fileName);
}
