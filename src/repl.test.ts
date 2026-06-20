import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

const testCases = [
    {
        input: "hello world",
        expected: ["hello", "world"],
    },

    {
        input: "Hello world",
        expected: ["hello", "world"],
    },

    {
        input: "hello WORLD",
        expected: ["hello", "world"],
    },

    {
        input: " hello world ",
        expected: ["hello", "world"],
    },

    {
        input: "heLLo world frOm mars ",
        expected: ["hello", "world", "from", "mars"],
    },
];

describe.each(testCases)("cleanInput($input)", ({ input, expected }) => {
    test(`Expected: ${expected}`, () => {
        const result = cleanInput(input);
        expect(result).toHaveLength(expected.length);
        for (const i in expected) {
            expect(result[i]).toBe(expected[i]);
        }
    });
});
