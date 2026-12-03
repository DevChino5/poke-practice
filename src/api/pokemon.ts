import type { Pokemon, PokemonListResponse } from '../types/pokemon';

const API_BASE_URL = 'https://pokeapi.co/api/v2';

export async function fetchPokemonList(limit: number, offset: number): Promise<PokemonListResponse>{
    const res = await fetch(`${API_BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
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

export async function fetchPokemonByID(id: number): Promise<Pokemon | Error>{
    const res = await fetch(`${API_BASE_URL}/pokemon/${id}`);
    if (res.ok) {
        try{
            const data: Pokemon = await res.json();
            return data;
         }catch (error) {
            return new Error(`Failed to parse Pokemon data: ${error}`);
        }
     }

    return new Error(`Failed to fetch Pokemon: ${res.status} ${res.statusText}`);
}

console.log(fetchPokemonByID(-1));

// crud I need:
// createNewPokemon
// getAllPokemon
// getPokemonById
// getPokemonByName
// updatePokemonById
// updatePokemonByName
// deletePokemonById