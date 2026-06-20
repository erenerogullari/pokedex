import { State } from "../state.js";

export async function commandCatch(state: State, pokemon?: string): Promise<void> {
    if (!pokemon) {
        throw new Error("Usage: catch <pokemon>");
    }

    console.log(`Throwing a Pokeball at ${pokemon}...`);
    const pokemonObj = await state.pokeAPI.fetchPokemon(pokemon);

    if (Math.random() * 200 > pokemonObj.base_experience) {
        if (!Object.hasOwn(state.pokedex, pokemonObj.name)) {
            // Add to pokedex
            console.log(`${pokemon} was caught!`);
            state.pokedex[pokemonObj.name] = pokemonObj;
        } else {
            console.log(`${pokemon} was already caught.`);
        }
    } else {
        console.log(`${pokemon} escaped!`);
    }
}
