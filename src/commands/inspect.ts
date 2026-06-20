import { State } from "../state.js";

export async function commandInspect(state: State, pokemon?: string): Promise<void> {
    if (!pokemon) {
        throw new Error(`Usage: inspect <pokemon>`);
    }

    if (!Object.hasOwn(state.pokedex, pokemon)) {
        console.log("you have not caught that pokemon");
        return;
    }

    const caughtPokemon = state.pokedex[pokemon];
    const stats = caughtPokemon.stats
        .map(({ base_stat, stat }) => `  -${stat.name}: ${base_stat}`)
        .join("\n");
    const types = caughtPokemon.types
        .map(({ type }) => `  - ${type.name}`)
        .join("\n");

    console.log([
        `Name: ${caughtPokemon.name}`,
        `Height: ${caughtPokemon.height}`,
        `Weight: ${caughtPokemon.weight}`,
        "Stats:",
        stats,
        "Types:",
        types,
    ].join("\n"));
}
