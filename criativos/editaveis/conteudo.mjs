// Conteúdo dos criativos · Conecta Dor Salvador · campanha Meta Ads
//
// Este é o arquivo para editar textos. Depois de editar, rode:
//   node criativos/editaveis/build.mjs
//
// Convenções do título:
//   - cada item do array é uma linha (a quebra é manual, para controle tipográfico);
//   - o trecho entre *asteriscos* recebe o destaque verde com sublinhado coral.
//
// Regras de texto adotadas (ver criativos/RELATORIO.md):
//   - nada de "você tem...?" ou frases que afirmem condição de saúde de quem vê
//     (política de atributos pessoais da Meta);
//   - sem promessa de diagnóstico, cura, resultado ou cobertura garantida;
//   - sem nomes, CRO ou especialidade de profissionais individuais.

export const MARCA = {
  // Canal de contato já configurado no site (não é impresso nas peças;
  // use como destino do botão "Enviar mensagem" no Gerenciador de Anúncios).
  whatsapp: 'https://wa.me/5571983498169',

  // Linha discreta sobre plano de saúde (formulação genérica pedida no briefing).
  notaPlano: 'Consulte as condições de atendimento e cobertura do seu plano.',

  // Identificação legal (CFO, Código de Ética Odontológica, art. 43).
  // Fica vazia de propósito: preencha SOMENTE com o texto validado pela equipe
  // responsável (por exemplo, nome e inscrição da pessoa jurídica e do responsável
  // técnico). Quando preenchida, aparece em uma linha no rodapé de todas as peças.
  identificacaoLegal: '',
};

export const CRIATIVOS = [
  {
    id: 'c1',
    slug: 'c1-sono-reparador',
    tema: 'Cansaço ao acordar e apneia do sono',
    headlines: [
      { texto: 'Dormir a noite toda não é o mesmo que descansar.', usada: true },
      { texto: '8 horas na cama não garantem um sono reparador.' },
    ],
    titulo: {
      feed: ['Dormir a noite toda', 'não é o mesmo que', '*descansar.*'],
    },
    apoio: 'Cansaço frequente ao acordar pode ter várias causas, como a apneia do sono. Vale investigar.',
    cta: 'Agende pelo WhatsApp',
    notaPlano: true,
    ilustracao: 'bateria',
  },
  {
    id: 'c2',
    slug: 'c2-cirurgia-apneia',
    tema: 'Cirurgia para apneia do sono e planos de saúde',
    headlines: [
      { texto: 'Apneia do sono tem cirurgia? Em alguns casos, sim.', usada: true },
      { texto: 'Cirurgia para apneia pelo plano de saúde: quando é possível?' },
    ],
    titulo: {
      feed: ['Apneia do sono', 'tem cirurgia?', '*Em alguns casos, sim.*'],
      stories: ['Apneia do sono', 'tem cirurgia?', '*Em alguns*', '*casos, sim.*'],
    },
    apoio: 'A indicação depende de avaliação profissional. A cobertura, das regras do seu plano.',
    cta: 'Consulte pelo WhatsApp',
    // O texto de apoio já trata de cobertura: a nota de plano repetiria a informação.
    notaPlano: false,
    ilustracao: 'viaAerea',
  },
  {
    id: 'c3',
    slug: 'c3-bruxismo-ranger',
    tema: 'Bruxismo e ranger dos dentes',
    headlines: [
      { texto: 'Ranger os dentes dormindo pode passar despercebido.', usada: true },
      { texto: 'Ranger ou apertar os dentes à noite pode ser bruxismo.' },
    ],
    titulo: {
      feed: ['Ranger os dentes', 'dormindo pode passar', '*despercebido.*'],
      stories: ['Ranger os dentes', 'dormindo pode', 'passar', '*despercebido.*'],
    },
    apoio: 'Mandíbula cansada ao acordar e dentes sensíveis podem estar ligados ao bruxismo. Vale avaliar.',
    cta: 'Agende pelo WhatsApp',
    notaPlano: true,
    ilustracao: 'dentesOnda',
  },
  {
    id: 'c4',
    slug: 'c4-mandibula-atm',
    tema: 'Dor na mandíbula e ATM',
    headlines: [
      { texto: 'A mandíbula também dá sinais.', usada: true },
      { texto: 'Dor ao mastigar e estalos na mandíbula merecem avaliação.' },
    ],
    titulo: {
      feed: ['A mandíbula', 'também *dá sinais.*'],
    },
    sinais: ['Dor ao mastigar', 'Estalos ao abrir a boca', 'Desconforto perto do ouvido'],
    apoio: 'Esses sinais podem ter diferentes causas e merecem avaliação.',
    cta: 'Agende pelo WhatsApp',
    notaPlano: true,
    ilustracao: 'mandibula',
  },
  {
    id: 'c5',
    slug: 'c5-dor-de-cabeca-ao-acordar',
    tema: 'Dor de cabeça ao acordar e bruxismo',
    headlines: [
      { texto: 'Acordar com dor de cabeça não deveria ser rotina.', usada: true },
      { texto: '06:30. O despertador toca. E a dor de cabeça já chegou.' },
    ],
    titulo: {
      feed: ['Acordar com dor', 'de cabeça não', 'deveria ser *rotina.*'],
      stories: ['Acordar com', 'dor de cabeça', 'não deveria', 'ser *rotina.*'],
    },
    apoio: 'Ela pode ter várias causas. O bruxismo é uma delas e merece investigação.',
    cta: 'Agende pelo WhatsApp',
    notaPlano: true,
    ilustracao: 'amanhecer',
  },
];
