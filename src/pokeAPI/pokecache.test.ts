import { expect, test } from "vitest";
import { Cache } from "./pokecache.js";

const cacheCases = [
    { key: "location-area?page=1", value: "kanto", interval: 20 },
    { key: "location-area?page=2", value: "hoenn", interval: 30 },
];

test.concurrent.each(cacheCases)(
    "stores and expires $key",
    async ({ key, value, interval }) => {
        const cache = new Cache<string>(interval);

        try {
            cache.add(key, value);
            expect(cache.get(key)?.val).toBe(value);

            await new Promise((resolve) => setTimeout(resolve, interval * 3));

            expect(cache.get(key)).toBeUndefined();
        } finally {
            cache.stopReapLoop();
        }
    },
);
