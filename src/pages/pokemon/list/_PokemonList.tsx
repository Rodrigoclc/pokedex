import PokemonCard, { type PokemonCardModel } from "../../../components/pokemon/PokemonCard";
import type { PokemonTypeBadgeModel } from "../../../components/pokemon/PokemonTypeBadge";
import { pokemonTypes } from "../../../styles/tokens";

const PokemonList = () => {
  const pokemonTypeBadgeModel: PokemonTypeBadgeModel[] = [
    {
      type: "normal",
      color: pokemonTypes.normal,
    },
    {
      type: "fire",
      color: pokemonTypes.fire,
    },
  ];

  const pokemon: PokemonCardModel = {
    id: 1,
    number: 1,
    name: "cheri",
    imageUrl:
      "https://raw.githubusercontent.com/wellrccity/pokedex-html-js/refs/heads/master/assets/img/pokemons/poke_1.gif",
    types: pokemonTypeBadgeModel,
    isFavorite: false,
  };
  return (
    <>
        <PokemonCard pokemon={pokemon} />
    </>
  );
};

export default PokemonList;