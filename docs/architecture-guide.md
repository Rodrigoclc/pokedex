# Pokédex React - Guia de Arquitetura

Este documento traduz o padrão do projeto em decisões práticas para a Pokédex. A ideia é servir como guia de estudo e implementação manual, sem entregar componentes prontos.

## Objetivo do Projeto

Criar uma Pokédex consumindo a PokeAPI, praticando React com TypeScript e mantendo o fluxo arquitetural usado no ambiente profissional:

Page -> Store -> Service -> HttpClient -> API

O foco do MVP é uma listagem responsiva, visualmente consistente e com dados reais.

## Stack Alvo

Runtime e build:

- React 18.2.0 ou superior
- Vite
- TypeScript com tipagem estrita

UI e estilo:

- Ant Design como biblioteca base
- Emotion para componentes customizados
- CSS variables para tokens globais

Formularios e validacao:

- Formik para estado de formulario
- Yup para contratos de validacao

Estado e HTTP:

- react-simple-reducer para estado global e thunks
- Axios via singleton `httpClient`

## Regras de Ouro

- Paginas nao fazem chamadas HTTP diretamente.
- Paginas nao instanciam Axios.
- Paginas usam componentes internos de `src/components`, nao componentes crus do Ant Design.
- DTOs da API ficam em `src/types` e devem usar propriedades opcionais.
- Services recebem o `httpClient`, chamam endpoints e mapeiam respostas.
- Stores concentram carregamento, erro, estado de tela e thunks.
- Componentes de UI devem ser preferencialmente burros, recebendo dados e disparando eventos.
- Estilos devem usar Emotion e tokens globais, evitando CSS puro e inline complexo.

## Estrutura Alvo de Pastas

```text
src/
  components/
    layout/
    feedback/
    form/
    pokemon/
  pages/
    pokemon/
      list/
      detail/
    favorites/
    about/
  services/
    api/
      pokemon/
    http/
  stores/
    pokemon/
  types/
    api/
    ui/
  utils/
```

Observacao: existe atualmente uma pasta vazia `src/pages/podemon`. Vale decidir depois se ela sera renomeada para `src/pages/pokemon`.

## Fluxo de Dados da Listagem

1. A pagina de listagem renderiza layout, filtros e grid.
2. A pagina dispara uma action/thunk da store.
3. A store chama o service.
4. O service usa o `httpClient`.
5. O `httpClient` chama a PokeAPI.
6. O service transforma DTOs em dados adequados para a store.
7. A store atualiza `isLoading`, `error`, `items`, `pagination` e filtros.
8. A pagina passa modelos de UI para os componentes internos.

## Camadas

### Page

Responsabilidades:

- Compor layout.
- Conectar store e eventos.
- Controlar formulario de busca/filtros com Formik e Yup.
- Mostrar feedbacks padronizados.

Nao deve:

- Chamar API.
- Saber montar URL da PokeAPI.
- Conhecer detalhes de Axios.
- Conter regras de mapeamento de DTO.

### Store

Responsabilidades:

- Guardar estado de listagem, detalhes, loading e erro.
- Executar thunks.
- Normalizar erros para a UI.
- Preparar dados para consumo da pagina.

### Service

Responsabilidades:

- Encapsular endpoints.
- Receber o `httpClient`.
- Validar contratos minimos.
- Mapear DTOs externos para modelos internos.

### HttpClient

Responsabilidades:

- Centralizar Axios.
- Definir base URL.
- Configurar interceptors.
- Concentrar regras futuras de auth ou retry.

### Types

Responsabilidades:

- Centralizar DTOs da PokeAPI.
- Separar DTO externo de modelo de UI.
- Evitar que componentes dependam diretamente da resposta crua da API.

## Ordem Recomendada de Estudo

1. Tokens visuais.
2. `PokemonTypeBadge`.
3. `PokemonCard` com dados mockados.
4. Grid responsivo com cards mockados.
5. Layout base.
6. HttpClient singleton.
7. Service da PokeAPI.
8. Store de listagem.
9. Pagina de listagem integrada.
10. Loading, erro e busca sem resultado.
11. Paginacao.
12. Detalhes do Pokemon.

