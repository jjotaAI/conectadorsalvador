# Editáveis · criativos Meta Ads da Conecta Dor Salvador

As peças são geradas por código: os textos ficam em um arquivo, as ilustrações são vetoriais e cada peça sai como **SVG editável** e como **PNG final** no tamanho exato. Alterar um texto e regerar leva alguns segundos e mantém o alinhamento, os tamanhos e as zonas seguras.

## O que tem nesta pasta

| Arquivo / pasta | Para que serve |
|---|---|
| `conteudo.mjs` | **Todos os textos**: as duas headlines de cada tema (com a usada marcada), o título quebrado em linhas, o texto de apoio, o CTA, a nota sobre plano e a linha de identificação legal. |
| `build.mjs` | Gerador: monta os SVGs e exporta os PNGs. Também define cores, formatos e espaçamentos. |
| `ilustracoes.mjs` | As cinco ilustrações vetoriais (bateria, via aérea, dentes com onda, mandíbula com ATM, 06:30 ao amanhecer), desenhadas para esta campanha. |
| `svg/` | Os 10 SVGs gerados (5 criativos × 2 formatos), com camadas nomeadas. |
| `fontes/` | Plus Jakarta Sans e Inter em woff2, com as licenças OFL. São as mesmas fontes do site. |
| `marca/logo-selo-288.png` | Selo do logotipo oficial, recortado de `assets/logo.png` sem mudar o desenho. Vai embutido em cada SVG. |
| `package.json` | Dependência do gerador (Playwright) e o atalho `npm run build`. |

## Como regerar as peças

Requisitos: Node 18 ou mais recente e o Chromium do Playwright. Na primeira vez:

```bash
cd criativos/editaveis
```

```bash
npm install
```

```bash
npx playwright install chromium
```

Depois, sempre que mudar algo:

```bash
npm run build
```

Ou, a partir da raiz do repositório:

```bash
node criativos/editaveis/build.mjs
```

Isso **sobrescreve** `svg/`, `../finais/feed-4x5/`, `../finais/stories-reels-9x16/` e `../painel-campanha.jpg`. As referências em `../referencias/` nunca são tocadas.

### Opções

| Opção | O que faz |
|---|---|
| `--so=c1,c3` | Gera só os criativos indicados. Não refaz o painel. |
| `--zonas=pasta` | Também salva cópias com as zonas inseguras de Stories/Reels pintadas de vermelho, para conferência. |
| `--saida=pasta` | Gera em outra pasta, sem tocar nos finais. Útil para testar textos. |
| `--legal="texto"` | Pré-visualiza a linha de identificação legal sem editar `conteudo.mjs`. Use junto com `--saida`. |

Exemplo, para ver como as peças ficam com a identificação do responsável técnico antes de aprovar o texto. Rodado da raiz do repositório, gera a prévia na pasta `previa-criativos`, ao lado do repositório, fora dele:

```bash
node criativos/editaveis/build.mjs --legal="TEXTO VALIDADO PELA EQUIPE" --saida=../previa-criativos --zonas=../previa-criativos/zonas
```

Se algum texto de Stories/Reels terminar abaixo da zona segura (y = 1250 px), o gerador avisa no terminal: `texto passa da zona segura`.

## Como editar textos

Tudo fica em `conteudo.mjs`.

- **Título**: cada item do array é uma linha. A quebra é manual, para controlar a tipografia. O trecho entre `*asteriscos*` recebe o destaque verde-menta com sublinhado coral. Quando existe `titulo.stories`, ele substitui a quebra do feed no formato 9:16.
- **Tamanho do título**: o gerador reduz a fonte automaticamente se uma linha não couber. Para fixar um tamanho, use `tamanhoTitulo: { feed: 96, stories: 104 }`.
- **Trocar para a headline B**: copie o texto de `headlines[1]` para `titulo`, quebre em linhas e marque o destaque. Atualize `usada: true`.
- **Nota sobre plano**: `MARCA.notaPlano` vale para todas as peças. Em cada criativo, `notaPlano: false` a desliga (o C2 já fala de cobertura no texto de apoio).
- **Identificação legal**: `MARCA.identificacaoLegal` está **vazia de propósito**. Preencha só com o texto validado pela equipe responsável (ver `../RELATORIO.md`, validação 1). Quando preenchida, aparece no rodapé de todas as peças, nos dois formatos. Nos Stories, os espaçamentos encolhem para tudo continuar dentro da zona segura.
- **WhatsApp**: `MARCA.whatsapp` guarda o link já usado no site. O número **não** aparece nas peças: o botão desenhado é visual, e o destino real se configura no Gerenciador de Anúncios.

## Como editar à mão (Figma, Illustrator, Inkscape)

1. Instale **Plus Jakarta Sans** e **Inter** no computador. Estão em `fontes/` e também no Google Fonts.
2. Abra o SVG de `svg/`. No navegador ele já aparece com as fontes certas, porque aponta para `../fontes/`.
3. As camadas têm nomes: `fundo`, `ilustracao-…`, `marca`, `titulo`, `apoio`, `cta`, `nota-plano` e, quando houver, `identificacao-legal`. Nas ilustrações há subcamadas como `bateria`, `ponto-atm`, `lista-sinais` e `sinal-01`.
4. Exporte em 1080 × 1350 px (feed) ou 1080 × 1920 px (Stories/Reels), sem redimensionar.

Edição manual em um SVG é perdida na próxima vez que alguém rodar o gerador. Se a mudança for definitiva, leve-a para `conteudo.mjs` ou salve o arquivo editado com outro nome.

## Sistema visual (resumo)

| Elemento | Valor |
|---|---|
| Fundo | gradiente radial `#0B3A66` → `#011A36` → `#020B18`, vinheta e grão leve |
| Destaque | verde-menta `#34D5B5`, versão clara do verde-azulado do logotipo para fundo escuro |
| Acento | coral `#FF654C`, o mesmo ponto do logotipo, em sublinhados e no ponto de atenção de cada ilustração |
| Texto | creme `#FBF9F4` (apoio a 80% de opacidade, notas a cerca de 60%); "SALVADOR" em teal claro `#7CC4C2` |
| Título | Plus Jakarta Sans 800, entrelinha 1,04, espaçamento −0,034 em |
| Apoio e notas | Inter 500 |
| CTA | Inter 700 sobre pílula verde-menta, com o ícone do WhatsApp |
| Margens | 80 px nas laterais |
| Zona segura 9:16 | texto entre y = 270 e y = 1250 px, laterais de 65 px |
