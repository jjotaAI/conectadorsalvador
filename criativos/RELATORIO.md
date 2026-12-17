# Relatório · Remodelagem dos criativos de Meta Ads · Conecta Dor Salvador

Cinco criativos remodelados, cada um em **Feed 1080 × 1350** e **Stories/Reels 1080 × 1920**, com arquivos editáveis e um painel de visão geral.

> **Antes de publicar:** os pontos da seção 7 precisam de validação humana. O primeiro, a identificação legal exigida pelo CFO, é **bloqueante**.

![Painel da campanha](painel-campanha.jpg)

## 1. Entregáveis

| Pasta / arquivo | Conteúdo |
|---|---|
| `referencias/` | As 5 artes originais, sem alteração (`ref-01` a `ref-05`). |
| `finais/feed-4x5/` | 5 PNGs de 1080 × 1350 px. |
| `finais/stories-reels-9x16/` | 5 PNGs de 1080 × 1920 px. |
| `editaveis/` | Textos (`conteudo.mjs`), gerador, ilustrações vetoriais, 10 SVGs com camadas nomeadas, fontes e selo do logotipo. Instruções em `editaveis/README.md`. |
| `painel-campanha.jpg` | Visão geral das 10 peças, para revisão da equipe. |

| Criativo | Feed | Stories/Reels |
|---|---|---|
| C1 · Cansaço ao acordar e apneia | `c1-sono-reparador-feed-1080x1350.png` | `c1-sono-reparador-stories-1080x1920.png` |
| C2 · Cirurgia para apneia e planos | `c2-cirurgia-apneia-feed-1080x1350.png` | `c2-cirurgia-apneia-stories-1080x1920.png` |
| C3 · Bruxismo e ranger dos dentes | `c3-bruxismo-ranger-feed-1080x1350.png` | `c3-bruxismo-ranger-stories-1080x1920.png` |
| C4 · Dor na mandíbula e ATM | `c4-mandibula-atm-feed-1080x1350.png` | `c4-mandibula-atm-stories-1080x1920.png` |
| C5 · Dor de cabeça ao acordar e bruxismo | `c5-dor-de-cabeca-ao-acordar-feed-1080x1350.png` | `c5-dor-de-cabeca-ao-acordar-stories-1080x1920.png` |

## 2. Análise das referências

As cinco artes seguiam o mesmo modelo, com cerca de dez elementos disputando atenção:

1. faixa branca com o logotipo;
2. faixa verde com a headline e palavras em "pílulas" verdes;
3. personagem em estilo cartum (expressões de dor ou cansaço);
4. selo estrelado amarelo ("PAGO PELO SEU PLANO", "SEM PAGAR DO BOLSO");
5. etiquetas "Cirurgiões bucomaxilofaciais" e "Atendimento em Salvador";
6. "Planos com cobertura hospitalar" com os logotipos de cinco operadoras;
7. botão com duas chamadas ("AGENDE PELO SEU PLANO / CHAME NO WHATSAPP");
8. rodapé em letra miúda com nome e CRO de um responsável técnico e a ressalva "Cirurgia depende de indicação e autorização do plano".

O plano de saúde aparecia três vezes em cada peça (selo, faixa de operadoras e botão).

| Ref. | Headline original | Visual | Principais problemas |
|---|---|---|---|
| 01 | "Acordar exausto todo dia pode ser apneia do sono" | homem abatido ao notebook, relógio, bateria em 3% | associa cansaço a apneia de forma direta; selo de cobertura |
| 02 | "Cirurgia de apneia paga pelo seu plano" | mulher acordando sorridente, sol, selo "sem pagar do bolso" | promessa de cobertura apresentada como regra |
| 03 | "Ranger os dentes dormindo pode ser bruxismo" | mulher com expressão de dor, raios, lupa sobre os dentes | sofrimento como apelo; selo de cobertura |
| 04 | "Dor na mandíbula e na ATM · Tratamento pago pelo seu plano" | homem segurando o rosto, lista com 3 sinais | promessa de cobertura na própria headline |
| 05 | "Dor de cabeça ao acordar pode ser bruxismo" | mulher na cama com as mãos na cabeça, "dente desgastado" | associação direta de causa; sofrimento como apelo |

**O que foi mantido:**
- os cinco temas, na mesma ordem;
- o logotipo oficial, sem alterar o desenho, e as cores da marca (azul-marinho, verde-azulado e coral);
- a metáfora da bateria (ref. 01) e a lista de sinais (ref. 04), redesenhadas;
- o WhatsApp como canal;
- a ressalva sobre indicação e plano, reescrita no texto de apoio do C2.

**O que foi retirado:**
- selos estrelados;
- faixa e logotipos de operadoras;
- etiquetas "Cirurgiões bucomaxilofaciais" e "Atendimento em Salvador";
- personagens em cartum;
- chamada dupla no botão;
- rodapé com nome e CRO.

A localização continua presente no nome "Conecta Dor Salvador" e na segmentação do anúncio.

## 3. Direção visual

**Conceito: um sinal no escuro.** Cada peça tem um único objeto, desenhado em traço claro sobre azul-marinho quase preto. Um ponto coral, o mesmo do logotipo, marca onde está o sinal:

| Criativo | Objeto | Onde fica o ponto coral |
|---|---|---|
| C1 | bateria | o único segmento com carga, quase vazia |
| C2 | perfil com a via aérea | o ponto de estreitamento da via aérea |
| C3 | arcada | o pico da onda sonora entre os dentes |
| C4 | mandíbula | a articulação (ATM) |
| C5 | relógio às 06:30 sobre um amanhecer | os dois-pontos do relógio |

As cinco peças são diferentes entre si, mas a gramática é a mesma, o que as torna reconhecíveis como uma campanha.

Não há fotos nem pessoas. Isso evita explorar sofrimento, não sugere que uma pessoa específica seja o profissional e não traz questões de direito de imagem. As ilustrações são vetoriais e foram desenhadas para esta campanha (`editaveis/ilustracoes.mjs`).

| Papel | Cor | Origem | Contraste sobre `#011A36` |
|---|---|---|---|
| Fundo | `#020B18` → `#011A36` → `#0B3A66` (gradiente radial, vinheta e grão leve) | navy-950 e navy-800 do site | — |
| Texto principal | creme `#FBF9F4` | cream-50 do site | 16,6 : 1 |
| Destaque (palavra-chave e botão) | verde-menta `#34D5B5` | versão clara do verde-azulado do logotipo, para funcionar no escuro | 9,4 : 1 |
| Acento | coral `#FF654C` | ponto do logotipo / coral do site | 6,0 : 1 |
| "SALVADOR" | teal claro `#7CC4C2` | teal-300 do site | 8,8 : 1 |

**Tipografia.** São as mesmas fontes do site, com licença OFL:
- **Headline:** Plus Jakarta Sans 800, de 88 a 108 px, com entrelinha justa. A palavra-chave vai em verde-menta com sublinhado coral, uma releitura do `.highlight` do site. Ponto, vírgula e interrogação recebem kerning óptico, porque a fonte os afasta demais nesse peso.
- **Apoio:** Inter 500, de 34 a 36 px.
- **CTA:** Inter 700, em pílula verde-menta com o ícone do WhatsApp.

O verde aparece só na palavra-chave e no botão.

**Hierarquia no Feed:** marca, headline, objeto, apoio, CTA e nota sobre plano, de cima para baixo. A margem lateral é de 80 px.

## 4. Os cinco criativos

Em todos, a **headline A** é a usada na peça. A **headline B** é a alternativa para teste.

### C1 · Cansaço ao acordar e apneia do sono
- **Headline A (usada):** "Dormir a noite toda não é o mesmo que *descansar*."
- **Headline B:** "8 horas na cama não garantem um sono reparador."
- **Apoio:** "Cansaço frequente ao acordar pode ter várias causas, como a apneia do sono. Vale investigar."
- **CTA:** Agende pelo WhatsApp · **Nota:** "Consulte as condições de atendimento e cobertura do seu plano."
- **Visual:** bateria com um único segmento coral, sob a etiqueta "8 horas de sono".
- **Por quê:** o gancho é o contraste entre o tempo dormido e a energia ao acordar. Ninguém recebe um diagnóstico. A apneia aparece como *uma* das causas. A frase evita marcar gênero ("cansaço frequente" no lugar de "acordar cansado").

### C2 · Cirurgia para apneia do sono e planos de saúde
- **Headline A (usada):** "Apneia do sono tem cirurgia? *Em alguns casos, sim.*"
- **Headline B:** "Cirurgia para apneia pelo plano de saúde: quando é possível?"
- **Apoio:** "A indicação depende de avaliação profissional. A cobertura, das regras do seu plano."
- **CTA:** Consulte pelo WhatsApp · **Nota:** não usada, porque o apoio já trata de cobertura.
- **Visual:** perfil de cabeça em traço, com a via aérea em verde e um ponto coral no estreitamento.
- **Por quê:** pergunta e resposta curta prendem a atenção e são honestas. "Em alguns casos" deixa claro que nem todo caso é cirúrgico. A cobertura fica condicionada às regras do plano, sem "pago pelo plano" nem "sem pagar nada". O CTA "Consulte" combina com o pedido do briefing de conversar com a equipe e consultar condições.

### C3 · Bruxismo e ranger dos dentes
- **Headline A (usada):** "Ranger os dentes dormindo pode passar *despercebido*."
- **Headline B:** "Ranger ou apertar os dentes à noite pode ser bruxismo."
- **Apoio:** "Mandíbula cansada ao acordar e dentes sensíveis podem estar ligados ao bruxismo. Vale avaliar."
- **CTA:** Agende pelo WhatsApp · **Nota:** de plano.
- **Visual:** arcadas superior e inferior com uma onda sonora entre elas, verde nas pontas e coral no centro (o ruído do atrito).
- **Por quê:** o gancho é a ideia de algo que acontece sem a pessoa perceber, sem alarmismo. Os sinais vêm como possibilidade ("podem estar ligados"), sem afirmar que todo desgaste ou dor é bruxismo.

### C4 · Dor na mandíbula e ATM
- **Headline A (usada):** "A mandíbula também *dá sinais*."
- **Headline B:** "Dor ao mastigar e estalos na mandíbula merecem avaliação."
- **Sinais (lista numerada):** 01 Dor ao mastigar · 02 Estalos ao abrir a boca · 03 Desconforto perto do ouvido.
- **Apoio:** "Esses sinais podem ter diferentes causas e merecem avaliação."
- **CTA:** Agende pelo WhatsApp · **Nota:** de plano.
- **Visual:** mandíbula em traço, com a ATM marcada por um ponto coral. No Feed a lista fica ao lado do desenho; nos Stories ela entra no bloco de texto, dentro da zona segura.
- **Por quê:** a headline curta funciona como título da lista. A lista da referência foi mantida, mas limpa, com numeração no lugar de ícones de "check" (que sugeriam confirmação). O apoio deixa claro que os sinais não confirmam uma condição.

### C5 · Dor de cabeça ao acordar e bruxismo
- **Headline A (usada):** "Acordar com dor de cabeça não deveria ser *rotina*."
- **Headline B:** "06:30. O despertador toca. E a dor de cabeça já chegou."
- **Apoio:** "Ela pode ter várias causas. O bruxismo é uma delas e merece investigação."
- **CTA:** Agende pelo WhatsApp · **Nota:** de plano.
- **Visual:** "06:30" em tipografia fina e grande, com os dois-pontos em coral, sobre um amanhecer.
- **Por quê:** a palavra "rotina" gera identificação sem presumir doença. O bruxismo entra como *uma* das causas, sem afirmar que toda dor de cabeça matinal vem dele. A headline B aproveita o mesmo visual, o que facilita um teste A/B.

## 5. Formatos e zonas seguras

- **Feed (4:5):** a composição foi feita para o formato.
- **Stories/Reels (9:16):** é uma nova diagramação, não um esticamento. O bloco de texto (marca, headline, apoio, CTA e nota) fica na faixa visível. O objeto ocupa a parte de baixo, com headlines quebradas em mais linhas e maiores.
- **Zona segura adotada:**
  - 14% no topo: o texto começa depois de y = 270 px;
  - 35% na base: o texto essencial termina antes de y = 1250 px;
  - 6% nas laterais: 65 px de cada lado.

  É a margem mais restritiva entre as fontes consultadas, para servir a Stories e Reels ao mesmo tempo. As fontes divergem entre si (algumas indicam 20% na base para Stories), então foi usada a regra mais conservadora.
- **Conferência:** cópias com as zonas pintadas de vermelho confirmaram que nenhum texto essencial invade a interface. O gerador também avisa no terminal se isso acontecer.
- **Fora da zona segura:** só partes da ilustração, que podem ficar sob a legenda dos Reels sem prejuízo. Exemplos são a parte de baixo dos desenhos e o rótulo "ATM" no C4.

## 6. Regras de texto aplicadas

- **Atributos pessoais (política da Meta):**
  - nenhuma frase pergunta ou afirma algo sobre a saúde de quem vê ("você tem…", "você sofre…");
  - as headlines são afirmações gerais.
- **Sem promessas:** nada de diagnóstico, cura, resultado, eficácia ou cobertura garantida.
- **Sem pressão ou números:** nada de urgência, escassez, estatística ou superlativo.
- **Linguagem de possibilidade:** "pode", "várias causas", "uma delas", "merece avaliação", "vale investigar".
- **Um CTA por peça.** O WhatsApp é o canal que já existe no site. Nenhum número ou link foi impresso nas peças, e nenhum foi inventado.
- **Planos de saúde:** só a formulação genérica pedida no briefing. Não há operadoras, preços nem condições comerciais.
- **Profissionais:** nenhum nome, CRO, especialidade ou foto de profissional aparece nas peças.

## 7. Pontos para validação humana (antes de publicar)

1. **Identificação legal: bloqueante.**
   - **A norma:** segundo as fontes secundárias consultadas, o Código de Ética Odontológica (Resolução CFO-118/2012, art. 43) exige que anúncios odontológicos tragam o nome e o número de inscrição da pessoa física ou jurídica. Para pessoa jurídica, exige também o nome e a inscrição do responsável técnico.
   - **O limite desta análise:** não foi possível abrir o texto oficial do CFO neste ambiente. Trate isto como alerta, não como parecer.
   - **O que mudou:** as referências traziam "Resp. técnico + CRO-BA" no rodapé. Pelo briefing, isso foi retirado e nada foi inventado no lugar.
   - **O campo pronto:** `MARCA.identificacaoLegal`, em `editaveis/conteudo.mjs`, já foi testado com um texto fictício. A linha cabe nos dois formatos e respeita a zona segura dos Stories.
   - **O que decidir:**
     - (a) se a identificação é obrigatória para este anunciante;
     - (b) quem é o anunciante perante o CRO-BA: pelo site, a Conecta Dor é um serviço de agendamento com cinco especialistas parceiros em três unidades;
     - (c) o texto exato da linha.
2. **Revisão clínica dos textos.**
   - **Revisão por um especialista:** confirmar cada afirmação:
     - apneia como uma das causas de cansaço ao acordar (C1);
     - cirurgia como opção para apneia "em alguns casos" (C2);
     - mandíbula cansada e dentes sensíveis como sinais possíveis de bruxismo (C3);
     - os três sinais de ATM (C4);
     - bruxismo como uma das causas de dor de cabeça ao acordar (C5).
   - **Apneia fora do site:** o site atual não menciona apneia (fala de ortognática, ATM, DTM e bruxismo). Confirmar que os parceiros fazem avaliação e tratamento cirúrgico de apneia e que o atendimento no WhatsApp está preparado para esse tema.
3. **Especialidade.**
   - **Nas peças:** "Cirurgiões bucomaxilofaciais" foi retirado, como pede o briefing.
   - **No site:** a expressão continua em uso, e um comentário interno do próprio site pede confirmar o registro de especialidade antes de publicar.
   - **Para voltar a usar:** a expressão só deve voltar às peças se a equipe confirmar que vale para todos os profissionais e serviços anunciados.
4. **Plano de saúde.**
   - **Onde aparece:** a nota "Consulte as condições de atendimento e cobertura do seu plano." está em C1, C3, C4 e C5. O C2 trata do assunto no apoio.
   - **Por que sem operadoras:** no site, os planos variam por profissional, e mostrar marcas de operadoras pode sugerir credenciamento ou cobertura.
   - **O que validar:** a formulação, com a equipe comercial e jurídica.
5. **Marca.** Aprovar com quem cuida da identidade visual:
   - o selo do logotipo sobre fundo escuro;
   - o nome composto em Plus Jakarta Sans 800, como no cabeçalho do site;
   - o verde-menta `#34D5B5`, que não é uma cor oficial: é uma versão clara do verde-azulado do logotipo.
6. **Destino do anúncio e rastreamento.**
   - **O botão é ilustrativo:** o destino se configura no Gerenciador de Anúncios, com o mesmo número do site (`https://wa.me/5571983498169`).
   - **A mensagem pronta:** a do site diz "Olá! Vim pelo site da Conecta Dor Salvador e quero agendar uma consulta pelo meu plano de saúde." Para anúncios, vale uma versão que identifique a origem, para medir os resultados. O texto é decisão da equipe.
   - **A medição:** o rastreamento (Pixel, GTM, conversas iniciadas) deve seguir o padrão já usado no site.
7. **Prévia no Gerenciador.** Conferir as versões 9:16 na pré-visualização de Stories e de Reels antes de publicar. A interface muda com o tempo e com o posicionamento.
8. **Revisão da Meta e texto do anúncio.**
   - **Revisão mais rigorosa:** anúncios de saúde costumam passar por análise mais criteriosa.
   - **Legenda e título:** o texto principal e o título configurados no Gerenciador devem seguir as mesmas regras da seção 6. Este trabalho não incluiu a legenda.
   - **Segmentação:** não segmentar por condição de saúde.

## 8. Conferência final (seção 9 do briefing)

| Item | Situação |
|---|---|
| Os cinco temas originais estão representados corretamente | ✅ um criativo por tema, na mesma ordem das referências |
| Nomes e registros individuais retirados, observadas as exigências a validar | ✅ retirados · ⚠️ identificação legal pendente (validação 1) |
| Nenhuma atribuição indevida de especialidade ou credencial | ✅ nenhuma especialidade, título ou registro aparece nas peças |
| Sem promessas de diagnóstico, cura, resultado ou cobertura garantida | ✅ ver seção 6 · ⚠️ revisão clínica (validação 2) |
| Peças limpas, com hierarquia e contraste adequados | ✅ um objeto, uma headline, um apoio e um CTA. Contraste: headline 16,6:1, destaque 9,4:1, apoio e notas entre 5:1 e 12:1, todos acima do mínimo de 4,5:1 da WCAG AA |
| Headline compreendida rapidamente no celular | ✅ de 5 a 10 palavras, em 88 a 108 px numa tela de 1080 px |
| Marca reconhecível | ✅ selo oficial, nome "Conecta Dor Salvador" e cores da marca · ⚠️ aprovação de marca (validação 5) |
| CTAs e contatos reais, sem links ou números inventados | ✅ WhatsApp já configurado no site; nada impresso nas peças |
| Arquivos nas dimensões pedidas, sem cortes ou distorções | ✅ 1080 × 1350 e 1080 × 1920 conferidos; arte vetorial exportada no tamanho exato, sem redimensionamento |

## 9. Observação sobre o repositório

A Hostinger publica a branch `main` na raiz do site. Se a pasta `criativos/` for mesclada na `main`, ela fica acessível pelo domínio. Isso inclui as referências antigas, que trazem nome e CRO, e este relatório. Se isso não for desejado, mantenha os criativos nesta branch ou em outro repositório.

## 10. Fontes consultadas

- Meta, Padrões de Publicidade, atributos pessoais: <https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/> e <https://transparency.meta.com/policies/ad-standards/objectionable-content/personal-attributes>
- Zonas seguras de Stories e Reels: <https://adsuploader.com/blog/meta-ads-safe-zones>, <https://blog.adnabu.com/meta-ads/meta-safe-zones/> e <https://billo.app/blog/meta-ads-safe-zones>
- Código de Ética Odontológica, art. 43 (resumos secundários): <https://www.qconcursos.com/questoes-de-concursos/questoes/859f243d-16> e <https://simplesdental.com/blog/?p=2202>
- Texto oficial do Código de Ética Odontológica (não acessado neste ambiente, conferir): <https://website.cfo.org.br/wp-content/uploads/2009/09/codigo_etica_atual.pdf>
