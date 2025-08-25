"use client";

import { Pokemon } from "@/types/pokemon";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

type IProps = {
  pokemon: Pokemon;
};

const PokemonItem: FC<IProps> = ({ pokemon }) => {
  return (
    <li>
      <Link href={`/pokemons/${pokemon.pokedex_id}`}>
        <Image
          src={pokemon.sprites.regular || ""}
          alt={pokemon.name.en}
          width={50}
          height={50}
        />
      </Link>
      <Link href={`/pokemons/${pokemon.pokedex_id}`}>
        <h4>{pokemon.name.fr}</h4>
      </Link>
      <p>{pokemon.category}</p>
    </li>
  );
};

export default PokemonItem;
