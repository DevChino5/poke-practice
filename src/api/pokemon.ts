import type { Pokemon, PokemonListResponse } from "../types/pokemon";

const POKEAPI_URL = "https://pokeapi.co/api/v2";
const API_BASE_URL = "http://localhost:3000/api";

export async function fetchPokemonList(
  limit: number,
  offset: number,
): Promise<PokemonListResponse> {
  const res = await fetch(`${POKEAPI_URL}/pokemon?limit=${limit}&offset=${offset}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch Pokemon list: ${res.status} ${res.statusText}`);
  }
  const data: PokemonListResponse = await res.json();
  return data;
}

export async function fetchPokemonByName(name: string): Promise<Pokemon> {
  const res = await fetch(`${API_BASE_URL}/pokemon/${name.trim().toLowerCase()}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch Pokemon: ${res.status} ${res.statusText}`);
  }
  const data: Pokemon = await res.json();
  return data;
}

export async function fetchPokemonByID(id: number): Promise<Pokemon | Error> {
  const lastPokemonID = 1025;

  if (id === 0) {
    return new Error(`You're the reason for this error, No Pokemon with ID: ${id}`);
  }
  // if 1025 > -1025 || 1025 > 1025
  //make a folder system that saves a pokemon that is pulled from the api i.e. if the pokemon exist in the db, i dont need to call the api again
  if (id < -lastPokemonID || id > lastPokemonID) {
    return new Error(`You're out of range, keep it between ${lastPokemonID} and ${-lastPokemonID}`);
  }

  if (id < 0) {
    id = lastPokemonID + id + 1;
  }

  const res = await fetch(`${API_BASE_URL}/pokemon/${id}`);
  if (res.ok) {
    try {
      const data: Pokemon = await res.json();
      return data;
    } catch (error) {
      return new Error(`Failed to parse Pokemon data: ${error}`);
    }
  }

  // if (id <= 0){
  //     return new Error(`you failed to enter a positive number: ${res.status} ${res.statusText}`);
  // }

  return new Error(`Failed to fetch your fucking Pokemon: ${res.status} ${res.statusText}`);
}

// crud I need:
// createNewPokemon
// getAllPokemon
// getPokemonById
// getPokemonByName
// updatePokemonById
// updatePokemonByName
// deletePokemonById
