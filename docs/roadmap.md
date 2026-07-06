# Roadmap de Estudo e Implementacao

Este roadmap prioriza aprendizado progressivo. A meta e evitar comecar pela API e acabar misturando responsabilidades cedo demais.

## Fase 0 - Preparacao

Objetivo: deixar claro o contrato antes de codar.

Checklist:

- Ler `docs/architecture-guide.md`.
- Ler `docs/layout-spec.md`.
- Ler `docs/component-contracts/pokemon-card.md`.
- Confirmar dependencias que serao instaladas.
- Decidir se `src/pages/podemon` sera renomeado para `src/pages/pokemon`.

Resultado esperado:

- Voce sabe quais arquivos vai criar e por que eles existem.

## Fase 1 - Primeiro Componente

Objetivo: criar componentes visuais isolados com dados mockados.

Checklist:

- Definir tokens globais.
- Criar `PokemonTypeBadge`.
- Criar `PokemonCard`.
- Usar dados mockados.
- Testar desktop e mobile.
- Adicionar estado de imagem ausente.
- Adicionar hover e foco.

Nao fazer ainda:

- Chamar PokeAPI.
- Criar store.
- Criar paginacao.
- Criar tela de detalhes.

Resultado esperado:

- Um card reutilizavel, bonito, responsivo e sem dependencia de API.

## Fase 2 - Grid e Layout

Objetivo: compor a primeira tela sem dados reais.

Checklist:

- Criar `AppLayout`.
- Criar `HeaderBar`.
- Criar `DesktopSidebar`.
- Criar `MobileBottomNav`.
- Criar `PageContainer`.
- Criar grid responsivo de cards mockados.

Resultado esperado:

- A aplicacao ja parece uma Pokédex, mesmo sem API.

## Fase 3 - HTTP e Service

Objetivo: conectar a PokeAPI mantendo a arquitetura limpa.

Checklist:

- Criar singleton `httpClient`.
- Criar DTOs da PokeAPI com propriedades opcionais.
- Criar service de listagem.
- Criar mapper de DTO para modelo de UI.
- Validar fallback para dados incompletos.

Resultado esperado:

- Dados reais podem ser obtidos sem que a pagina conheca Axios ou endpoints.

## Fase 4 - Store de Listagem

Objetivo: gerenciar estado assincrono.

Checklist:

- Criar estado inicial.
- Criar actions de loading, sucesso e erro.
- Criar thunk de listagem.
- Guardar pagina atual, total e itens.
- Normalizar erro para mensagem amigavel.

Resultado esperado:

- A pagina consome estado pronto e dispara actions.

## Fase 5 - Busca e Paginacao

Objetivo: praticar formularios e estado de tela.

Checklist:

- Criar `SearchInput` interno.
- Usar Formik + Yup na busca.
- Adicionar botao de limpar busca.
- Criar paginacao tradicional.
- Adicionar estado de busca sem resultado.

Resultado esperado:

- Listagem interativa com busca validada e paginacao.

## Fase 6 - Filtros por Tipo

Objetivo: expandir a experiencia sem quebrar a arquitetura.

Checklist:

- Criar painel lateral de tipos no desktop.
- Criar experiencia compacta no mobile.
- Reutilizar `PokemonTypeBadge`.
- Adicionar contador por tipo, se fizer sentido.

Resultado esperado:

- Filtros visuais e funcionais por tipo.

## Fase 7 - Detalhes

Objetivo: criar a primeira tela de detalhe.

Checklist:

- Criar rota ou estado de selecao.
- Criar service de detalhe.
- Criar store de detalhe.
- Criar card de imagem.
- Criar informacoes principais.
- Criar stats.
- Criar botao de voltar.

Resultado esperado:

- O usuario consegue abrir um Pokemon e ver informacoes principais.

## Fase 8 - Favoritos

Objetivo: praticar estado local persistido.

Checklist:

- Adicionar botao de favorito no card.
- Criar pagina de favoritos.
- Criar `EmptyState` especifico.
- Persistir favoritos, se desejado.

Resultado esperado:

- Favoritos funcionam sem misturar regra dentro do card.

## Fase 9 - Evolucoes e Sprites

Objetivo: evoluir a tela de detalhes.

Checklist:

- Criar tabs.
- Criar visualizador de sprites.
- Criar arvore de evolucao.
- Criar estados de loading por aba.

Resultado esperado:

- Tela de detalhes mais completa e parecida com produto final.

