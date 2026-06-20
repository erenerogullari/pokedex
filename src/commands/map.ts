import { State } from "../state.js";

export async function commandMap(state: State): Promise<void> {
    const locationsResult = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
    state.nextLocationsURL = locationsResult.next ?? undefined;
    state.prevLocationsURL = locationsResult.previous ?? undefined;
    const results = locationsResult.results.map((loc) => loc.name).join("\n") + "\n";
    console.log(results);
}

export async function commandMapBack(state: State): Promise<void> {
    if (!state.prevLocationsURL) {
        console.log("you're on the first page\n");
        return;
    }
    const locationsResult = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
    state.nextLocationsURL = locationsResult.next ?? undefined;
    state.prevLocationsURL = locationsResult.previous ?? undefined;
    const results = locationsResult.results.map((loc) => loc.name).join("\n") + "\n";
    console.log(results);
}
