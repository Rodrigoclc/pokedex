import PokemonTypeBadge, { type PokemonTypeBadgeModel } from "./PokemonTypeBadge";
import styled from "@emotion/styled";

export type PokemonCardModel = {
  id: number;
  number: number;
  name: string;
  imageUrl: string;
  types: PokemonTypeBadgeModel[];
  isFavorite: boolean;
};

type PokemonCardProps = {
  pokemon: PokemonCardModel;
};

const PokemonCard = ({ pokemon }: PokemonCardProps) => {
  const { number, name, imageUrl, types } = pokemon;

  return (
    <CardContainer>
      <PokemonNumber>#{number}</PokemonNumber>
      <PokemonName>{name}</PokemonName>
      <PokemonImage src={imageUrl} alt={name} />
      <PokemonTypeBadgeList>
        {types.map((x, i) => (
          <PokemonTypeBadge key={i} pokemonType={x} />
        ))}
      </PokemonTypeBadgeList>
    </CardContainer>
  );
};

const PokemonTypeBadgeList = styled.div`
  display: flex;
  justify-content: space-around;
  width: 100%;
`;

const PokemonNumber = styled.span`
  font-size: var(--font-size-label);
  width: 100%;
`;

const PokemonImage = styled.img`
  width: 60px;
`;

const CardContainer = styled.div`
  min-height: 230px;
  max-height: 240px;
  min-width: 170px;
  max-width: 180px;
  padding: 16px;
  border-radius: 12px;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  flex-direction: column;
`;

const PokemonName = styled.h3`
  font-size: var(--font-size-h3);
  width: 100%;
  margin-top: 0px;
`;
{
  /*
  Sombra: leve.
Nome: 15px a 16px, peso forte.
Numero: 12px, cor discreta.
Badges: 11px, uppercase.
  */
}

export default PokemonCard;
