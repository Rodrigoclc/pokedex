import styled from "@emotion/styled";

export type PokemonTypeBadgeModel = {
  type: string;
  color: string;
};

type PokemonTypeBadgeProps = {
  pokemonType: PokemonTypeBadgeModel;
};

const PokemonTypeBadge = ({ pokemonType }: PokemonTypeBadgeProps) => {
  return (
    <PokemonTypeBadgeContainer $color={pokemonType.color}>
      <TypeBadge>{pokemonType.type}</TypeBadge>
    </PokemonTypeBadgeContainer>
  );
};

const TypeBadge = styled.span`
  font-size: var(--font-size-body);
  color: white;
  padding: 10px;
  text-transform: uppercase;
`;

const PokemonTypeBadgeContainer = styled.div<{ $color: string }>`
  background-color: ${({ $color }) => $color};
  padding: 3px;
  border-radius: 12px;
  margin-top: 5px;
`;
export default PokemonTypeBadge;
