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