# Pokédex CLI

A small TypeScript command-line Pokédex built with the [PokéAPI](https://pokeapi.co/). Browse location areas, discover Pokémon, catch them, and inspect your collection.

## Setup

Requires Node.js and npm.

```sh
npm install
npm run dev
```

## Commands

- `help` — list available commands
- `map` — show the next page of location areas
- `mapb` — show the previous page of location areas
- `explore <location>` — list Pokémon found in a location area
- `catch <pokemon>` — attempt to catch a Pokémon
- `inspect <pokemon>` — show details for a caught Pokémon
- `pokedex` — list caught Pokémon
- `exit` — close the application

Example:

```text
Pokedex > map
Pokedex > explore canalave-city-area
Pokedex > catch pikachu
Pokedex > inspect pikachu
```

The Pokédex collection is stored in memory and resets when the application exits.

## Development

```sh
npm run build
npm test
```
