# Logos
O logo da Thinkng: um balão de fala com um **T** e um **ponto magenta** dentro, ao lado do wordmark **Thinkng** ("ng" em magenta). SVGs vetoriais com as letras em contorno (Inter 700/800), sem depender da fonte instalada.

## Qual usar

| Fundo | Logo completo | Símbolo | Wordmark |
|---|---|---|---|
| **Escuro** — carbon, preto, fotos escuras | `thinkng-logo-on-dark.svg` (**padrão**) | `thinkng-symbol-on-dark.svg` | `thinkng-wordmark-on-dark.svg` |
| **Claro** — areia, branco, impressão | `thinkng-logo.svg` | `thinkng-symbol.svg` | `thinkng-wordmark.svg` |

| Arquivo | Uso |
|---|---|
| `thinkng-logo-on-dark.svg` | **Padrão.** Logo completo sobre carbon (`bg`, `surface`) ou preto. Balão e "Think" em areia #F5F0E8; ponto e "ng" em magenta #FB1A48; T em carbon. |
| `thinkng-symbol-on-dark.svg` | **Padrão** do símbolo (120×120) sobre fundo escuro. Balão em areia. |
| `thinkng-logo.svg` | Para `.light-section`, fundo branco e impressão. Balão e "Think" em carbon #26282B; T em areia. |
| `thinkng-symbol.svg` | Símbolo para fundo claro e impressão. |
| `thinkng-wordmark-on-dark.svg` · `thinkng-wordmark.svg` | Só o wordmark, quando o balão já aparece por perto. |
| `thinkng-app-icon.svg` | Ícone de app e favicon: quadrado carbon arredondado com o símbolo. É o favicon do site. Funciona em abas claras e escuras. |
| `thinkng-app-icon-light.svg` | Ícone de app em areia, para lojas e superfícies que pedem fundo claro. |

## PNG em vários tamanhos (`png/`)

Gerados dos SVGs por `node scripts/export-logos.mjs`. **Fundo transparente**: só o balão, o T, o ponto e as letras têm cor; o entorno fica vazio. Use as pastas *on-dark* sobre fundo escuro ou preto e as *on-light* sobre fundo claro ou branco. Ícones de app e avatares têm fundo sólido de propósito.

| Pasta | Tamanhos |
|---|---|
| `png/logo-on-dark/`, `png/logo-on-light/` | altura 24, 32, 40, 48, 64, 80, 120, 160, 240 e 320 px (`-h40` = 40px de altura) |
| `png/symbol-on-dark/`, `png/symbol-on-light/` | 16, 32, 48, 64, 128, 256, 512 e 1024 px |
| `png/wordmark-on-dark/`, `png/wordmark-on-light/` | altura 24, 40, 80 e 160 px |
| `png/app-icon/` | 16, 32, 48, 180 (Apple touch), 192 e 512 (PWA), 256, 1024 px e `favicon.ico` (16/32/48) |
| `png/app-icon-light/` | 180, 192, 512 e 1024 px |
| `png/avatar/` | 400 e 800 px, fundo sólido carbon (`dark`) ou areia (`light`), para foto de perfil em redes sociais |

Para telas de alta densidade, use o PNG com o dobro da altura exibida (ex.: exibir a 40px → `-h80`). Sempre que puder, prefira o SVG.

## Regras

- No header e no footer o logo completo tem 40px de altura (`logo-height`). Mínimo: 24px de altura para o logo completo, 16px para o símbolo.
- Respiro: deixe em volta do logo pelo menos o diâmetro do ponto.
- Não recolorir, não separar o ponto do T, não usar as cores de apoio (blue, green, amber, cyan) no logo, não aplicar sobre fotos com muito detalhe.
- Fundo preto: use as versões *on-dark*. Fundo branco: use as versões sem sufixo.
