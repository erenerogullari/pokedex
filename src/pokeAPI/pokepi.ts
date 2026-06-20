import { off } from "node:cluster";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";

    constructor() {}

    async fetchLocations(pageURL?: string): Promise<LocationsResult> {
        const searchURL = pageURL ?? `${PokeAPI.baseURL}/location-area`;
        const result = await fetch(searchURL, {
            method: "GET",
            mode: "cors",
        });
        return (await result.json()) as LocationsResult;
    }

    async fetchLocation(name: string): Promise<Location> {
        const result = await fetch(`${PokeAPI.baseURL}/location-area/${name}`, {
            method: "GET",
            mode: "cors",
        });
        const locationResult = (await result.json()) as LocationResult;
        return locationResult.location;
    }
}

export type LocationsResult = {
    count: number;
    next: string | null;
    previous: string | null;
    results: Location[];
};

export type LocationResult = {
    location: Location;
    name: string;
};

export type Location = {
    name: string;
    url: string;
};
