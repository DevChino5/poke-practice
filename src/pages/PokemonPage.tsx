import { useState, useEffect, type SubmitEvent } from "react";
import { fetchPokemonByID, fetchPokemonByName, fetchPokemonList } from "../api/pokemon";
import type { PokemonListResponse, Pokemon } from "../types/pokemon";

export default function PokemonPage() {
    // State to hold fetched data
    const [data, setData] = useState<PokemonListResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [query, setQuery] = useState("");
    const [pokemon, setPokemon] = useState<Pokemon | null>(null);
    const [searchError, setSearchError] = useState<string | null>(null);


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

    //searchs based on user input
    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

         const value = query.trim().toLowerCase();
         if (value === "") return;

         setPokemon(null);
         setSearchError(null);

         const asNumber = Number(value);

         try{
            if (Number.isInteger(asNumber)){
                const result = await fetchPokemonByID(asNumber);
                if (result instanceof Error){
                    setSearchError(result.message);
                } else {
                    setPokemon(result);
                }     
            } else {
                const result = await fetchPokemonByName(value);
                setPokemon(result);
            }
         } catch (err) {
            setSearchError(err instanceof Error ? err.message : "Something fucked up!")
         } 
    }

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
                <form onSubmit={handleSubmit}>
                    <input 
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Pokemon Name or ID "   
                        /> 
                    <button type="submit">Find it!</button>
                </form>
                
                {searchError && <p>Error: {searchError}</p>}
                {pokemon && (
                    <>
                        <h2>#{pokemon.id} {pokemon.name}</h2>
                        {pokemon.sprites.front_default && (
                            <img src={pokemon.sprites.front_default} alt={pokemon.name} />
                        )}
                        <p>Height: {pokemon.height}</p>
                        <p>Weight: {pokemon.weight}</p>
                    </>
                )}
                
                    {/* <ul>
                        {data.results.map((pokemon) => (
                            <li key={pokemon.name}>{pokemon.name}</li>
                        ))}
                    </ul> */}
            </div>
        </div>
    );
}