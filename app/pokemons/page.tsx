"use client";

import { Pokemon } from "@/types/pokemon";
import { NextPage } from "next";
import { useEffect, useMemo, useState } from "react";
import PokemonItem from "./pokemonItem";
import "./page.scss";

const Pokemons: NextPage = () => {
  const [pokemonsList, setPokemonsList] = useState<Pokemon[]>([]);

  useEffect(() => {
    fetch("https://tyradex.vercel.app/api/v1/pokemon")
      .then((response) => response.json())
      .then((data) => {
        setPokemonsList(data);
      });
  }, []);

  const list = useMemo(() => {
    return (
      <ul id="pokemons_list">
        {pokemonsList.map((pokemonItem, _index) => (
          <PokemonItem
            pokemon={pokemonItem}
            key={`pokemon_${pokemonItem.name.en}_no_${pokemonItem.pokedex_id}`}
          />
        ))}
      </ul>
    );
  }, [pokemonsList]);

  return <div id="pokemons_list_page">{list}</div>;
};

export default Pokemons;
