import { stdin, stdout } from "node:process";
import { createInterface, type Interface } from "node:readline";
import { commandHelp } from "./commands/help.js";
import { commandExit } from "./commands/exit.js";
import { commandMap, commandMapBack } from "./commands/map.js";
import { PokeAPI, Pokemon } from "./pokeAPI/pokepi.js";
import { commandExplore } from "./commands/explore.js";
import { commandCatch } from "./commands/catch.js";
import { commandInspect } from "./commands/inspect.js";
import { commandPokedex } from "./commands/pokedex.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    interface: Interface;
    commands: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    nextLocationsURL?: string;
    prevLocationsURL?: string;
    pokedex: Record<string, Pokemon>;
};

export function getCommands(): Record<string, CLICommand> {
    return {
        help: {
            name: "help",
            description: "Displays a help message.",
            callback: commandHelp,
        },
        exit: {
            name: "exit",
            description: "Exits the pokedex.",
            callback: commandExit,
        },
        map: {
            name: "map",
            description: "Display next 20 location areas.",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Display previous 20 location areas.",
            callback: commandMapBack,
        },
        explore: {
            name: "explore",
            description: "Explore the map.",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Catch a pokemon",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Inspect a caught pokemon",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "List your pokedex",
            callback: commandPokedex,
        },
    };
}

export function initState() {
    const rl = createInterface({
        input: stdin,
        output: stdout,
        prompt: "Pokedex > ",
    });

    const commands = getCommands();

    return {
        interface: rl,
        commands: commands,
        pokeAPI: new PokeAPI(),
        nextLocationsURL: undefined,
        prevLocationsURL: undefined,
        pokedex: {},
    } as State;
}
