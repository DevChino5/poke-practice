import { describe, it, expect } from "vitest";
import { fetchPokemonList, fetchPokemonByName } from "./pokemon";

describe("fetchPokemonList", () => {
  it("returns the number of results requested", async () => {
    const data = await fetchPokemonList(5, 0);
    expect(data.results).toHaveLength(5);
  });

  it("has a next page URL on the first page", async () => {
    const data = await fetchPokemonList(5, 0);
    expect(data.next).not.toBeNull();
  });
});

describe("fetchPokemonByName", () => {
  it("returns the correct Pokemon data for a given name", async () => {
    const data = await fetchPokemonByName("pikachu");
    expect(data.name).toBe("pikachu");
    expect(data.id).toBe(25);
  });
  it("returns pikachu when the name is all capitalized", async () => {
    const data = await fetchPokemonByName(" PIKACHU ");
    expect(data.name).toBe("pikachu");
    expect(data.id).toBe(25);
  });
  it("throws an error when bad Pokemon name is provided", async () => {
    await expect(fetchPokemonByName("nonexistentpokemon")).rejects.toThrow("404");
  }); 
});