import React, { useState, useEffect } from "react";
import PokemonCard from "../components/PokemonCard";
import { getPokemonDetails, getPokemonList } from "../services/pokeapi";

function Home() {
  const [pokemonList, setPokemonList] = useState([]);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    async function fetchPokemon() {
      const pokemonData = await getPokemonList(offset);

      const detailsPromises = pokemonData.map(async (pokemon) => {
        const details = await getPokemonDetails(pokemon.name);
        return details;
      });

      const detailsList = await Promise.all(detailsPromises);

      setPokemonList((prevList) => [...prevList, ...detailsList]);
    }

    fetchPokemon();
  }, [offset]);

  const loadMore = () => {
    setOffset((prevOffset) => prevOffset + 10);
  };

  return (
    <div>
      <h1>Lista de Pokémon</h1>
      <div className="pokemon-list">
        {pokemonList.map((pokemon) => (
          <PokemonCard key={pokemon.id || pokemon.name} pokemon={pokemon} />
        ))}
      </div>
      <button onClick={loadMore}>Carregar Mais</button>
    </div>
  );
}

export default Home;
