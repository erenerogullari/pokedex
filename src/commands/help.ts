import { State } from "../state.js";

export async function commandHelp(state: State): Promise<void> {
    const commandsMessage = Object.values(state.commands)
        .map((c) => `${c.name}: ${c.description}`)
        .join("\n");

    console.log(`Welcome to the Pokedex! \nUsage: \n\n${commandsMessage}\n`);
}
