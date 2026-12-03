export interface NamedAPIResource {
    name: string;
    url: string;
}

export interface PokemonListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: NamedAPIResource[];
}

export interface Pokemon {
    id: number;
    name: string;
    height: number;
    weight: number;
    sprites: {
        front_default: string | null;
    };
    types: PokemonTypeSlot[];
}

export interface PokemonTypeSlot {
    slot: number;
    type: NamedAPIResource;
}

const name: Pokemon = {
    id: Math.floor(Math.random() * 50) + 1,
    name: "bulbasaur",
    height: 7,
    weight: 69,
    sprites: {
        front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    },
    types: [
        {
            slot: 1,
            type: {
                name: "grass",
                url: "https://pokeapi.co/api/v2/type/12/"
            }
        }
    ]
}
