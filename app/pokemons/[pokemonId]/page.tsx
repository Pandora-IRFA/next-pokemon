"use client";

import { Pokemon } from "@/types/pokemon";
import { NextPage } from "next";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const PokemonSingle: NextPage = () => {
  const { pokemonId } = useParams();
  const [pokemon, setPokemon] = useState<Pokemon>();

  useEffect(() => {
    fetch(`https://tyradex.vercel.app/api/v1/pokemon/${pokemonId}`)
      .then((response) => response.json())
      .then((data) => {
        setPokemon(data);
      });
  }, [pokemonId]);

  if (!pokemon) return <p>chargement...</p>;

  return (
    <div id="pokemon_single_page">
      <h1>{pokemon?.name.fr}</h1>
      <h4>
        {pokemon?.name.en} | {pokemon?.name.jp}
      </h4>

      <Image
        width={500}
        height={500}
        src={pokemon?.sprites.regular}
        alt={pokemon?.name.en}
      />
      <Image
        width={500}
        height={500}
        src={pokemon?.sprites.shiny}
        alt={pokemon?.name.en}
      />
    </div>
  );
};

export default PokemonSingle;
