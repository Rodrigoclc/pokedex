# Contrato Visual e Funcional - PokemonCard

Este documento define o primeiro componente recomendado para estudo: `PokemonCard`. Ele deve nascer como componente reutilizavel, nao como uma parte presa a uma pagina especifica.

## Intencao

Representar um Pokemon na listagem, favoritos ou blocos relacionados. O componente deve ser presentational: recebe dados prontos, renderiza a interface e dispara eventos.

## O Que o Card Mostra

- Numero formatado, como `#001`.
- Nome do Pokemon com destaque.
- Imagem principal.
- Lista de tipos.
- Estado de favorito, quando essa fase existir.

## Modelo de Entrada

O card nao deve receber DTO cru da PokeAPI. Ele deve receber um modelo de UI com apenas os dados necessarios:

- `id`
- `number`
- `name`
- `imageUrl`
- `types`
- `isFavorite`

Esse modelo pode ser chamado de `PokemonCardModel` quando voce for implementar.

## Eventos Esperados

- Clique no card: seleciona ou navega para detalhes.
- Clique no favorito: alterna favorito sem disparar o clique principal do card.

A pagina ou container decide o que esses eventos fazem. O card nao deve chamar router, store ou service diretamente.

## Responsabilidades

O card deve:

- Renderizar informacoes recebidas por props.
- Exibir tipos usando `PokemonTypeBadge`.
- Ter hover visual discreto.
- Ser responsivo.
- Ter estado de imagem ausente.
- Ter estado desabilitado, se necessario.
- Ser acessivel por teclado quando clicavel.

O card nao deve:

- Fazer chamada HTTP.
- Usar `useEffect` para buscar dados.
- Instanciar Axios.
- Ler diretamente a store.
- Conhecer filtros, paginacao ou ordenacao.
- Montar URL de imagem a partir de DTO.

## Subcomponentes Mentais

Mesmo que voce implemente em poucos arquivos no inicio, pense no card dividido assim:

- `PokemonCard`
- `PokemonNumber`
- `PokemonImage`
- `PokemonName`
- `PokemonTypeBadgeList`
- `PokemonTypeBadge`
- `FavoriteButton`

O componente mais reutilizavel desde o inicio e `PokemonTypeBadge`.

## Especificacao Visual

Card desktop:

- Altura: 220px a 240px.
- Largura minima: 170px.
- Padding: 16px.
- Radius: 12px.
- Fundo: branco.
- Borda: cinza clara.
- Sombra: leve.
- Imagem: 110px a 130px.
- Nome: 15px a 16px, peso forte.
- Numero: 12px, cor discreta.
- Badges: 11px, uppercase.

Card mobile:

- Altura: 150px a 170px.
- Padding menor.
- Imagem: 80px a 95px.
- Nome: 13px a 14px.
- Badges: 9px a 10px.

## Estados Visuais

Obrigatorios para a primeira versao:

- Normal.
- Hover.
- Sem imagem.
- Loading, mesmo que inicialmente em prototipo.

Posteriores:

- Favoritado.
- Desabilitado.
- Focado por teclado.

## Criterio de Pronto

Considere o componente pronto quando:

- Renderizar numero, nome, imagem e tipos.
- Usar props tipadas.
- Usar Emotion para layout.
- Nao depender de DTO da PokeAPI.
- Nao conter logica de API, store ou navegacao direta.
- Usar `PokemonTypeBadge`.
- Funcionar em grid desktop e mobile.
- Ter hover discreto.
- Ter fallback para imagem ausente.

## Sequencia de Implementacao Manual

1. Criar `PokemonTypeBadge` com tipos fixos e mapa de cores.
2. Criar `PokemonCard` com dados mockados.
3. Trocar dados fixos por props.
4. Testar quatro Pokemons mockados: Bulbasaur, Charmander, Squirtle e Pikachu.
5. Colocar os cards em um grid simples.
6. Ajustar responsividade antes de conectar API.

