# Especificacao de Layout - Pokédex

Este documento resume o contrato visual da aplicacao para orientar a implementacao manual.

## Direcao Visual

A aplicacao deve parecer um dashboard moderno:

- TopBar vermelha.
- Sidebar lateral no desktop.
- Bottom navigation no mobile.
- Cards brancos com borda leve.
- Sombras discretas.
- Cantos arredondados.
- Identidade forte baseada em vermelho, sem exagero.

## Tokens de Cor

| Token | Uso | Valor |
| --- | --- | --- |
| Primary | Header, ativo, paginacao | `#EF3434` |
| Primary Dark | Hover e gradiente | `#D9272E` |
| Primary Light | Fundo ativo suave | `#FFECEC` |
| Background | Fundo geral | `#F6F7F9` |
| Surface | Cards e paineis | `#FFFFFF` |
| Border | Bordas suaves | `#E6E8EC` |
| Text Strong | Titulos | `#101318` |
| Text Default | Texto geral | `#2F3542` |
| Text Muted | Labels e subtitulos | `#7A8291` |
| Icon Muted | Icones inativos | `#98A1B2` |
| Success | Sucesso | `#52C41A` |
| Warning | Avisos | `#FAAD14` |
| Error | Erros | `#FF4D4F` |

## Cores dos Tipos

| Tipo | Cor |
| --- | --- |
| Normal | `#A8A77A` |
| Fire | `#EE8130` |
| Water | `#6390F0` |
| Electric | `#F7D02C` |
| Grass | `#7AC74C` |
| Ice | `#96D9D6` |
| Fighting | `#C22E28` |
| Poison | `#A33EA1` |
| Ground | `#E2BF65` |
| Flying | `#A98FF3` |
| Psychic | `#F95587` |
| Bug | `#A6B91A` |
| Rock | `#B6A136` |
| Ghost | `#735797` |
| Dragon | `#6F35FC` |
| Dark | `#705746` |
| Steel | `#B7B7CE` |
| Fairy | `#D685AD` |

## Tipografia

| Elemento | Tamanho | Peso |
| --- | --- | --- |
| H1 | 28px a 32px | 700 |
| H2 | 24px | 700 |
| H3 | 18px a 20px | 600 |
| Body | 14px a 16px | 400 |
| Label | 12px a 13px | 500 |
| Caption | 11px a 12px | 500 |

Fonte sugerida: Inter, Roboto ou system font.

## Espacamento

| Token | Valor |
| --- | --- |
| XS | 4px |
| SM | 8px |
| MD | 12px |
| LG | 16px |
| XL | 24px |
| XXL | 32px |

Regras:

- Gap entre cards: 16px.
- Padding dos cards: 16px a 20px.
- Padding da pagina no desktop: 24px.
- Padding da pagina no mobile: 16px.

## Layout Desktop

Referencia: telas de 1280px a 1440px.

| Area | Medida |
| --- | --- |
| TopBar | 64px de altura |
| Sidebar | 88px de largura |
| Painel de tipos | 260px a 300px |
| Padding da pagina | 24px |
| Gap entre areas | 24px |

Grid:

- 4 colunas no desktop completo.
- 3 colunas no desktop compacto.
- 5 colunas apenas em telas muito largas, se o conteudo respirar bem.

## Layout Mobile

Referencia: 375px a 430px.

| Area | Medida |
| --- | --- |
| Header | 56px a 64px |
| Bottom navigation | 64px a 72px |
| Padding lateral | 16px |
| Grid | 2 colunas |
| Gap | 12px |

No mobile:

- Sidebar desaparece.
- Painel lateral de tipos vira botao de filtros ou drawer.
- Bottom navigation fica ativa.
- Cards ficam mais compactos.

## Estados Obrigatorios

Listagem:

- Loading com skeleton de cards.
- Erro com acao de tentar novamente.
- Busca sem resultado.
- Paginacao.

Detalhes:

- Loading da imagem e dados principais.
- Erro de carregamento.
- Estado base com imagem, nome, tipos, medidas e stats.

