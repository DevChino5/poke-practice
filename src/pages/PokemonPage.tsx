import { useState, useEffect } from "react";
import { fetchPokemonList } from "../api/pokemon";
import type { PokemonListResponse } from "../types/pokemon";

export default function PokemonPage() {
    // State to hold fetched data
    const [data, setData] = useState<PokemonListResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch data when the component mounts
    useEffect(() => {
        fetchPokemonList(20, 0)
            .then((result) => setData(result))
            .catch((err) => {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("An unknown error occurred");
                }
            })
            .finally(() => setLoading(false));
    }, []);

    // Error handling and loading state
    if (loading) {
        return <p>Loading...</p>;
    }
    if (error) {
        return <p>Error: {error}</p>;
    }
    // another way to handle the case when data is null or undefined
    if (!data) {
        return <p>No data available</p>;
    }

    return (
        <div>
            <h1>Pokeman</h1>
            <div>
                <input    /> 
                <ul>
                    {data.results.map((pokemon) => (
                        <li key={pokemon.name}>{pokemon.name}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}