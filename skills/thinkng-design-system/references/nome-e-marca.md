# Nome e marca

Como escrever, falar e apresentar o nome Thinkng. Esta seção não muda cores, tipografia, espaçamento nem componentes: ela só usa os tokens que já existem.

## De onde vem o nome

**Thinkng = think + ng.**

- **Think** é pensar o problema: descoberta e arquitetura.
- **ng** vem de *engineering*, lido como "eng". É o mesmo padrão de Nginx, que se lê "engine-x".

Duas leituras erradas para corrigir sempre que aparecerem:

- Não é "thinking" com uma letra faltando.
- "ng" não é sigla. Não significa "next generation" nem qualquer outra expressão.

## Frase de origem

Para a página "sobre" e para apresentações, use exatamente:

> Think, de pensar o problema. ng, de engineering.

## Pronúncia

**"think-eng"**. Duas sílabas, com o "ng" dito como "eng".

## Grafia em texto corrido

Escreva **Thinkng**: T maiúsculo e o resto em minúsculas, inclusive em início de frase, títulos e assinaturas.

| Correto | Incorreto | Por quê |
|---|---|---|
| Thinkng | ThinkNG | "ng" não é sigla e fica sempre em minúsculas |
| Thinkng | Think NG | o nome é uma palavra só |
| Thinkng | Think-ng | sem hífen na escrita; o hífen só aparece para ensinar a pronúncia |
| Thinkng | Thinking | é outro nome, e apaga o "ng" de engineering |
| Thinkng | THINKNG | caixa alta transforma o "ng" em maiúsculas |

Exceções técnicas, que não são o nome em texto: o domínio `thinkng.co`, endereços de e-mail, nomes de arquivo (`thinkng-logo.svg`) e identificadores em código ficam em minúsculas.

## O "ng" em destaque

Sempre que o nome aparece com cor disponível (logotipo, títulos, texto corrido, slides, site e documentos), "Think" e "ng" recebem tratamento visual distinto, para que as duas partes do nome sejam lidas: "Think" na cor do texto ao redor e "ng" em `accent`. O "ng" fica sempre em minúsculas.

Use só o que já existe no sistema:

| Fundo | "Think" | "ng" | Distinção |
|---|---|---|---|
| Carbon (`bg`, `surface`) — padrão | `fg` (areia) | `accent` | cor |
| Areia (`.light-section`) | `ink` (carbon) | `accent` | cor |
| Texto pequeno (abaixo de 24px, ou de 19px em negrito) | cor do texto | `accent` | cor. Sinalizado: o magenta fica abaixo de 4.5:1 em texto pequeno; aceito porque são duas letras de um nome conhecido e o "Think" mantém a leitura |
| Uma cor só (impressão, gravação, bordado) | peso 400 | peso 700 | peso |

- O logotipo oficial já segue a regra: wordmark em Inter 700 (estilo `logo-word`), "Think" em areia e "ng" em `accent` sobre carbon. Use os SVGs de [Logos](../assets/logos/README.md) em vez de recompor o nome em texto.
- Nunca use as duas distinções ao mesmo tempo, nem cores fora dos tokens acima.
- Onde não há cor (texto simples de e-mail, notas de apresentação, mensagens), escreva só "Thinkng", sem marcação.
- Em HTML, marque o "ng" com `<span class="ng">ng</span>` e a regra `.ng { color: var(--accent); }`.

## Tagline

**Consultoria especializada em IA** acompanha o nome na primeira aparição de cada página ou documento. É a mesma tagline do site oficial.

- Primeira aparição: "Thinkng · Consultoria especializada em IA" (como no topo e no rodapé do site), "Thinkng, consultoria especializada em IA" em texto corrido, ou o nome com a tagline logo abaixo.
- Nas aparições seguintes, só "Thinkng".
- Não troque por sinônimos nem por taglines antigas: nada de "boutique de engenharia de IA", "software house", "estúdio de IA" ou "da descoberta ao deploy".
- Quem explica o "ng" é a frase de origem ("Think, de pensar o problema. ng, de engineering."), que fica no rodapé e na página "sobre".

## Exemplos de uso

**Correto**

- "A Thinkng é uma consultoria especializada em IA. Avaliamos a maturidade da sua empresa em dados e IA e conduzimos a transição para AI-first."
- "Think, de pensar o problema. ng, de engineering."
- "Fale com a Thinkng." (segunda aparição na página, sem tagline)
- Ao apresentar o nome em voz alta: "Thinkng, que se fala think-eng."

**Incorreto**

- "A ThinkNG é uma consultoria especializada em IA." (sigla que não existe)
- "A Think NG avalia a maturidade da sua empresa." (duas palavras)
- "A Thinkng é uma boutique de engenharia de IA." (tagline antiga)
- "Somos a Thinking, sem o i." (leitura errada da origem)
- "ng, de next generation." (o "ng" vem de engineering)
- "THINKNG" em um rótulo em caixa alta. (o "ng" sai das minúsculas)
- "A Thinkng ativa a IA dentro da sua empresa." como primeira frase de um documento, sem a tagline por perto.
