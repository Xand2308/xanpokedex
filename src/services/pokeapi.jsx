// src/services/pokeapi.jsx

const BASE_URL = "https://pokeapi.co/api/v2";

export async function getPokemonList(offset = 0, limit = 10 ) {
    const response = await fetch(`${BASE_URL}/pokemon?offset=${offset}&limit=${limit}`);
    const data = await response.json();
    return data.results; // retorna apenas a lista
}

export async function getPokemonDetails(name) {
    const response = await fetch(`${BASE_URL}/pokemon/${name}`);
    const data = await response.json();
    return data;
}
