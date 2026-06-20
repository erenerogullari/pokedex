import { off } from "node:cluster";
import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private locationCache = new Cache<LocationsResult>(100000);
    private pokemonCache = new Cache<PokemonEncounterResult>(100000);

    constructor() {}

    async fetchLocations(pageURL?: string): Promise<LocationsResult> {
        // Retrieve from cache if exists
        const cached = pageURL ? this.locationCache.get(pageURL) : undefined;
        if (cached) {
            return cached.val;
        }

        // Fetch data
        const searchURL = pageURL ?? `${PokeAPI.baseURL}/location-area`;
        const result = await fetch(searchURL, {
            method: "GET",
            mode: "cors",
        });

        // Store in cache
        const locationsResult = (await result.json()) as LocationsResult;
        this.locationCache.add(searchURL, locationsResult);

        return locationsResult;
    }

    async fetchLocation(name: string): Promise<PokemonEncounterResult> {
        // Retrieve from cache if exists
        const cached = this.pokemonCache.get(name);
        if (cached) {
            return cached.val;
        }

        // Fetch data
        const result = await fetch(`${PokeAPI.baseURL}/location-area/${name}`, {
            method: "GET",
            mode: "cors",
        });

        // Store in cache
        const pokemonEncounterResult = (await result.json()) as PokemonEncounterResult;
        this.pokemonCache.add(name, pokemonEncounterResult);
        return pokemonEncounterResult;
    }
}

export type LocationsResult = {
    count: number;
    next: string | null;
    previous: string | null;
    results: Location[];
};

export type PokemonEncounterResult = {
    location: Location;
    name: string;
    pokemon_encounters: PokemonEncounter[];
};

export type Location = {
    name: string;
    url: string;
};

export type PokemonEncounter = {
    pokemon: Pokemon;
};

export type Pokemon = {
    name: string;
    url: string;
};
