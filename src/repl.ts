import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";
import { initState } from "./state.js";

export function cleanInput(input: string): string[] {
    return input.trim().toLowerCase().split(/\s+/).filter(Boolean);
}

export async function startREPL() {
    const state = initState();

    state.interface.on("line", async (input) => {
        const inputArray = cleanInput(input);

        if (inputArray.length === 0) {
            state.interface.prompt();
            return;
        }

        if (inputArray[0] in state.commands) {
            try {
                await state.commands[inputArray[0]].callback(state, ...inputArray.slice(1));
            } catch (err) {
                if (err instanceof Error) {
                    console.log(err);
                } else {
                    console.log("Unknown error occured.");
                }
            }
        } else {
            console.log("Unknown command");
        }
        state.interface.prompt();
    });

    state.interface.prompt();
    return;
}
