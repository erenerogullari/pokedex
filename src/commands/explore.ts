import { State } from "../state.js";

export async function commandExplore(state: State, name?: string): Promise<void> {
    if (!name) {
        throw new Error("Usage: explore <location>");
    }

    console.log(`Exploring ${name}...`);
    const pokemonEncounterResult = await state.pokeAPI.fetchLocation(name);
    const message = pokemonEncounterResult.pokemon_encounters.map((p) => " - " + p.pokemon.name).join("\n");
    console.log(message);
}
