import React from "react";

function PokemonCard({ pokemon }) {
  return (
    <div className="pokemon-card">
      <h2>{pokemon.name}</h2>
      {pokemon.sprites && (
        <img src={pokemon.sprites.front_default} alt={pokemon.name} />
      )}
      <p>ID: {pokemon.id}</p>
    </div>
  );
}

export default PokemonCard;
