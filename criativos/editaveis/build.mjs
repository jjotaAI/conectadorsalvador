// Gera os criativos da campanha Conecta Dor Salvador (Meta Ads).
//
//   node criativos/editaveis/build.mjs                 → gera tudo
//   node criativos/editaveis/build.mjs --so=c1,c3      → só alguns criativos
//   node criativos/editaveis/build.mjs --zonas=pasta   → cópias com as zonas seguras marcadas (conferência)
//   node criativos/editaveis/build.mjs --saida=pasta   → gera em outra pasta (não sobrescreve os finais)
//   node criativos/editaveis/build.mjs --legal="texto" --saida=pasta
//                                                      → pré-visualiza a linha de identificação legal
//
// Saídas:
//   criativos/editaveis/svg/<slug>-<formato>.svg        (editável: abre no navegador, Figma, Illustrator, Inkscape)
//   criativos/finais/feed-4x5/<slug>-feed-1080x1350.png
//   criativos/finais/stories-reels-9x16/<slug>-stories-1080x1920.png
//
// Requisitos: Node 18+ e Playwright com Chromium. Na primeira vez, dentro de criativos/editaveis:
//   npm install && npx playwright install chromium
// Para editar os SVGs no Figma/Illustrator, instale Plus Jakarta Sans e Inter (Google Fonts, licença OFL).
// Detalhes em criativos/editaveis/README.md.

import { createRequire } from 'node:module';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { MARCA, CRIATIVOS } from './conteudo.mjs';
import { ILUSTRACOES, listaSinais } from './ilustracoes.mjs';

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  console.error('Playwright não encontrado. Em criativos/editaveis, rode: npm install && npx playwright install chromium');
  process.exit(1);
}

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..');
const SAIDA = {
  svg: path.join(AQUI, 'svg'),
  feed: path.join(RAIZ, 'finais', 'feed-4x5'),
  stories: path.join(RAIZ, 'finais', 'stories-reels-9x16'),
};

// Paleta: cores da marca (site/logotipo) + verde-menta, versão clara do verde-azulado
// do logotipo para destaque sobre fundo escuro.
export const COR = {
  fundo0: '#020B18',
  fundo1: '#011A36', // navy-950 do site
  fundo2: '#0B3A66', // navy-800 do site
  menta: '#34D5B5',
  tealClaro: '#7CC4C2', // teal-300 do site
  coral: '#FF654C', // coral-500 do site / ponto do logotipo
  creme: '#FBF9F4', // cream-50 do site
};

const FORMATOS = {
  feed: { w: 1080, h: 1350, sufixo: 'feed-1080x1350' },
  // Zona segura adotada para Stories + Reels: 14% no topo (270 px), 35% na base
  // (texto essencial até y = 1250) e 6% nas laterais.
  stories: { w: 1080, h: 1920, sufixo: 'stories-1080x1920', seguro: { topo: 270, base: 1250, lado: 65 } },
};

const MARGEM = 80;
const WHATSAPP_PATH = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z';

const r = (v, d = 1) => Number(v.toFixed(d));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ------------------------------------------------------------------ medição
async function abrirMedidor(browser) {
  const page = await browser.newPage();
  const ler = (f) => fs.readFile(path.join(AQUI, 'fontes', f)).then((b) => b.toString('base64'));
  const [pjs, inter] = await Promise.all([ler('plus-jakarta-sans-latin-wght-normal.woff2'), ler('inter-latin-wght-normal.woff2')]);
  await page.evaluate(async ([a, b]) => {
    const buf = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer;
    const f1 = new FontFace('Plus Jakarta Sans', buf(a), { weight: '200 800' });
    const f2 = new FontFace('Inter', buf(b), { weight: '100 900' });
    await Promise.all([f1.load(), f2.load()]);
    document.fonts.add(f1);
    document.fonts.add(f2);
    window.__ctx = document.createElement('canvas').getContext('2d');
  }, [pjs, inter]);
  const cache = new Map();
  return async function medir(texto, { familia, peso, tamanho, ls = 0 }) {
    const k = `${texto}|${familia}|${peso}|${tamanho}|${ls}`;
    if (!cache.has(k)) {
      cache.set(k, await page.evaluate(([t, fa, pe, ta, l]) => {
        const c = window.__ctx;
        c.font = `${pe} ${ta}px "${fa}"`;
        c.letterSpacing = `${l}px`;
        const m = c.measureText(t);
        return { w: m.width, asc: m.actualBoundingBoxAscent, desc: m.actualBoundingBoxDescent };
      }, [texto, familia, peso, tamanho, ls]));
    }
    return cache.get(k);
  };
}

// ------------------------------------------------------------- blocos de texto
function segmentos(linha) {
  const out = [];
  let destaque = false;
  for (const parte of linha.split('*')) {
    if (parte) out.push({ t: parte, destaque });
    destaque = !destaque;
  }
  return out;
}

// Kerning óptico: na Plus Jakarta Sans 800, a pontuação fica afastada de letras de
// lado reto ou redondo ("sinais .", "casos ,", "cirurgia ?"). Aproxima ponto, vírgula,
// interrogação e exclamação, exceto depois de letras abertas à direita
// (r, f, t, v, w, y, k), onde a pontuação já encaixa.
const PONTUACAO = /(?<=[^\srftvwykRFTVWYK])[.,?!]/g;
const KERN_PONTUACAO = 0.07; // em
const kernTexto = (t, dx) => esc(t).replace(PONTUACAO, (p) => `<tspan dx="${-dx}">${p}</tspan>`);
const kernLargura = (t, dx) => (t.match(PONTUACAO) || []).length * dx;

// Título: Plus Jakarta Sans 800, ajustado para caber na largura; trecho em destaque
// em verde-menta com sublinhado coral (o mesmo recurso do .highlight do site).
async function titulo(medir, { linhas, larguraMax, tamanhoMax, lh = 1.04, ls = -0.034 }) {
  let tamanho = tamanhoMax;
  const fonte = (t) => ({ familia: 'Plus Jakarta Sans', peso: 800, tamanho: t, ls: r(ls * t, 2) });
  for (;;) {
    let maior = 0;
    for (const l of linhas) maior = Math.max(maior, (await medir(l.replace(/\*/g, ''), fonte(tamanho))).w);
    if (maior <= larguraMax || tamanho <= 40) break;
    tamanho -= 1;
  }
  const f = fonte(tamanho);
  const dx = r(KERN_PONTUACAO * tamanho, 1);
  const cap = (await medir('H', f)).asc;
  const passo = tamanho * lh;
  const altura = cap + passo * (linhas.length - 1);
  const desenhar = async (x, y) => {
    let txt = '';
    let sub = '';
    for (let i = 0; i < linhas.length; i++) {
      const base = y + cap + i * passo;
      const segs = segmentos(linhas[i]);
      let acumulado = '';
      let tsp = '';
      for (const s of segs) {
        const x0 = acumulado ? (await medir(acumulado, f)).w - kernLargura(acumulado, dx) : 0;
        acumulado += s.t;
        tsp += s.destaque ? `<tspan fill="${COR.menta}">${kernTexto(s.t, dx)}</tspan>` : kernTexto(s.t, dx);
        if (s.destaque) {
          const t = s.t.replace(/\s+$/, '');
          const w = (await medir(t, f)).w + f.ls - kernLargura(t, dx);
          const sx = x + x0 + (s.t.match(/^\s*/)[0] ? (await medir(s.t.match(/^\s*/)[0], f)).w : 0);
          const sy = base + tamanho * 0.2;
          const h = tamanho * 0.11;
          sub += `<path d="M${r(sx + w * 0.01)} ${r(sy + h * 0.7)} C${r(sx + w * 0.24)} ${r(sy + h * 0.2)} ${r(sx + w * 0.75)} ${r(sy + h * 0.15)} ${r(sx + w * 0.99)} ${r(sy + h * 0.6)}" fill="none" stroke="${COR.coral}" stroke-width="${r(tamanho * 0.058)}" stroke-linecap="round"/>`;
        }
      }
      txt += `<text x="${r(x)}" y="${r(base)}" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="${tamanho}" letter-spacing="${f.ls}" fill="${COR.creme}">${tsp}</text>`;
    }
    return `<g id="titulo">${sub}${txt}</g>`;
  };
  return { altura, descida: tamanho * 0.24, tamanho, desenhar };
}

// Parágrafo com quebra equilibrada (como text-wrap: balance).
async function paragrafo(medir, { texto, larguraMax, tamanho = 34, peso = 500, lh = 1.38, opacidade = 0.8, id = 'apoio', cor = COR.creme }) {
  const f = { familia: 'Inter', peso, tamanho };
  const quebrar = async (largura) => {
    const linhas = [];
    let atual = '';
    for (const p of texto.split(/\s+/)) {
      const t = atual ? `${atual} ${p}` : p;
      if (!atual || (await medir(t, f)).w <= largura) atual = t;
      else { linhas.push(atual); atual = p; }
    }
    if (atual) linhas.push(atual);
    return linhas;
  };
  let linhas = await quebrar(larguraMax);
  let lo = larguraMax * 0.5, hi = larguraMax;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    if ((await quebrar(mid)).length <= linhas.length) hi = mid; else lo = mid;
  }
  linhas = await quebrar(hi);
  const cap = (await medir('H', f)).asc;
  const passo = tamanho * lh;
  const altura = cap + passo * (linhas.length - 1);
  const larguraReal = Math.max(...(await Promise.all(linhas.map((l) => medir(l, f)))).map((m) => m.w));
  const desenhar = (x, y) => `<g id="${id}">${linhas.map((l, i) =>
    `<text x="${r(x)}" y="${r(y + cap + i * passo)}" font-family="Inter, sans-serif" font-weight="${peso}" font-size="${tamanho}" fill="${cor}" fill-opacity="${opacidade}">${esc(l)}</text>`).join('')}</g>`;
  return { altura, descida: tamanho * 0.26, linhas, larguraReal, desenhar };
}

// Botão de chamada (pílula verde-menta com o ícone do WhatsApp).
async function botao(medir, { texto, altura = 104, tamanho = 36 }) {
  const f = { familia: 'Inter', peso: 700, tamanho, ls: -0.3 };
  const m = await medir(texto, f);
  const icone = Math.round(altura * 0.44);
  const padE = altura * 0.38, padD = altura * 0.46, gap = altura * 0.17;
  const largura = padE + icone + gap + m.w + padD;
  const capF = (await medir('H', f)).asc;
  const desenhar = (x, y) => `<g id="cta">
    <rect x="${r(x)}" y="${r(y)}" width="${r(largura)}" height="${altura}" rx="${altura / 2}" fill="${COR.menta}" filter="url(#sombraCta)"/>
    <rect x="${r(x)}" y="${r(y)}" width="${r(largura)}" height="${altura}" rx="${altura / 2}" fill="url(#brilhoCta)"/>
    <path transform="translate(${r(x + padE)} ${r(y + (altura - icone) / 2)}) scale(${r(icone / 24, 4)})" d="${WHATSAPP_PATH}" fill="${COR.fundo1}"/>
    <text x="${r(x + padE + icone + gap)}" y="${r(y + altura / 2 + capF / 2)}" font-family="Inter, sans-serif" font-weight="700" font-size="${tamanho}" letter-spacing="${f.ls}" fill="${COR.fundo1}">${esc(texto)}</text>
  </g>`;
  return { altura, largura, desenhar };
}

// Assinatura: selo oficial (sem alteração) + nome tipografado como no cabeçalho do site.
async function assinatura(medir, { selo = 84 }) {
  const fTit = { familia: 'Plus Jakarta Sans', peso: 800, tamanho: Math.round(selo * 0.4), ls: 0.2 };
  const fLoc = { familia: 'Inter', peso: 700, tamanho: Math.round(selo * 0.17), ls: r(selo * 0.17 * 0.36, 2) };
  const wConecta = (await medir('Conecta ', fTit)).w;
  const capT = (await medir('H', fTit)).asc;
  const capL = (await medir('H', fLoc)).asc;
  const logo = await fs.readFile(path.join(AQUI, 'marca', 'logo-selo-288.png'));
  const href = `data:image/png;base64,${logo.toString('base64')}`;
  const blocoH = capT + 14 + capL;
  const desenhar = (x, y) => {
    const tx = x + selo + selo * 0.22;
    const ty = y + (selo - blocoH) / 2 + capT;
    return `<g id="marca">
    <image x="${r(x)}" y="${r(y)}" width="${selo}" height="${selo}" href="${href}"/>
    <text x="${r(tx)}" y="${r(ty)}" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="${fTit.tamanho}" letter-spacing="${fTit.ls}" fill="${COR.creme}">Conecta <tspan fill="${COR.menta}">Dor</tspan></text>
    <text x="${r(tx + 1)}" y="${r(ty + 14 + capL)}" font-family="Inter, sans-serif" font-weight="700" font-size="${fLoc.tamanho}" letter-spacing="${fLoc.ls}" fill="${COR.tealClaro}">SALVADOR</text>
  </g>`;
  };
  return { altura: selo, largura: selo + selo * 0.22 + wConecta + 60, desenhar };
}

// ------------------------------------------------------------------ fundo
function fundo(F, centro, ilu) {
  const cx = r(centro.x / F.w, 3), cy = r(centro.y / F.h, 3);
  return {
    defs: `
    <radialGradient id="fundoBase" cx="${cx}" cy="${cy}" r="${F.h > 1500 ? 0.62 : 0.78}" gradientTransform="translate(${cx} ${cy}) scale(1 ${r(F.w / F.h, 3)}) translate(${-cx} ${-cy})">
      <stop offset="0" stop-color="${COR.fundo2}"/><stop offset=".42" stop-color="${COR.fundo1}"/><stop offset="1" stop-color="${COR.fundo0}"/>
    </radialGradient>
    <radialGradient id="vinheta" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient>
    <filter id="grao" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
    <filter id="sombraCta" x="-20%" y="-50%" width="140%" height="220%"><feDropShadow dx="0" dy="14" stdDeviation="18" flood-color="${COR.menta}" flood-opacity=".32"/></filter>
    <linearGradient id="brilhoCta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>`,
    svg: `<g id="fundo">
    <rect width="${F.w}" height="${F.h}" fill="${COR.fundo0}"/>
    <rect width="${F.w}" height="${F.h}" fill="url(#fundoBase)"/>
    ${ilu.fundo || ''}
    <rect width="${F.w}" height="${F.h}" fill="url(#vinheta)"/>
    <rect width="${F.w}" height="${F.h}" filter="url(#grao)" opacity=".07" style="mix-blend-mode:overlay"/>
  </g>`,
  };
}

// ------------------------------------------------------------ composição
async function compor(medir, cr, formato) {
  const F = FORMATOS[formato];
  const larguraTexto = F.w - MARGEM * 2;
  const tit = await titulo(medir, {
    linhas: cr.titulo[formato] || cr.titulo.feed,
    larguraMax: formato === 'stories' ? larguraTexto - 20 : larguraTexto,
    tamanhoMax: cr.tamanhoTitulo?.[formato] || (formato === 'stories' ? 108 : 102),
  });
  const apoio = await paragrafo(medir, { texto: cr.apoio, larguraMax: formato === 'stories' ? 860 : 880, tamanho: formato === 'stories' ? 36 : 34 });
  const cta = await botao(medir, { texto: cr.cta, altura: formato === 'stories' ? 108 : 100, tamanho: formato === 'stories' ? 37 : 35 });
  const ass = await assinatura(medir, { selo: formato === 'stories' ? 88 : 80 });
  const nota = cr.notaPlano
    ? await paragrafo(medir, { texto: MARCA.notaPlano, larguraMax: larguraTexto, tamanho: formato === 'stories' ? 27 : 25, opacidade: 0.62, id: 'nota-plano' })
    : null;
  const legal = MARCA.identificacaoLegal
    ? await paragrafo(medir, { texto: MARCA.identificacaoLegal, larguraMax: larguraTexto, tamanho: formato === 'stories' ? 24 : 22, opacidade: 0.6, id: 'identificacao-legal' })
    : null;

  const partes = [];
  const zonasTexto = [];
  const zona = (y, h, w = F.w - MARGEM * 2 + 40) => zonasTexto.push({ x: MARGEM - 30, y: y - 24, w, h: h + 48 });
  let caixa;
  const x = MARGEM;

  if (formato === 'feed') {
    // Topo: assinatura + título. Meio: ilustração. Base: apoio, botão, nota.
    let y = 58;
    partes.push(ass.desenhar(x, y)); zona(y, ass.altura, ass.largura);
    y += ass.altura + 44;
    partes.push(await tit.desenhar(x, y)); zona(y, tit.altura + tit.descida);
    const topoVisual = y + tit.altura + tit.descida + 18;
    let yb = F.h - 58;
    if (legal) { yb -= legal.altura; partes.push(legal.desenhar(x, yb)); yb -= 18 + legal.descida; }
    if (nota) { yb -= nota.altura; partes.push(nota.desenhar(x, yb)); yb -= 30 + nota.descida * 0.4; }
    yb -= cta.altura; partes.push(cta.desenhar(x, yb)); yb -= 38;
    yb -= apoio.altura + apoio.descida * 0.3; partes.push(apoio.desenhar(x, yb)); yb -= 30;
    zona(yb + 30, F.h - yb - 30);
    caixa = { x: 0, y: topoVisual, w: F.w, h: yb - topoVisual };
  } else {
    // Stories/Reels: texto essencial dentro da zona segura (y 270–1250);
    // a ilustração ocupa a parte de baixo e pode sangrar para fora dela.
    // Se o bloco não couber (ex.: C4 com a lista de sinais + linha legal
    // preenchida), os espaçamentos encolhem proporcionalmente — os tamanhos
    // de letra ficam iguais.
    const opcoesLista = cr.sinais && { sinais: cr.sinais, x, largura: larguraTexto - 40, tamanho: 36, cor: COR, texto: medir, folga: 26 };
    const alturaLista = opcoesLista ? (await listaSinais({ ...opcoesLista, y: 0 })).altura + 6 : 0;
    const ocupado = ass.altura + tit.altura + tit.descida + alturaLista + apoio.altura + apoio.descida + cta.altura
      + (nota ? nota.altura + nota.descida : 0) + (legal ? legal.altura + legal.descida : 0);
    const vaos = 42 + 46 + (opcoesLista ? 44 : 0) + 36 + 28 + (nota ? 14 : 0) + (legal ? 10 : 0);
    let y = F.seguro.topo + 26;
    const k = Math.max(0.6, Math.min(1, (F.seguro.base - y - ocupado) / vaos));
    const inicioTexto = y;
    partes.push(ass.desenhar(x, y));
    y += ass.altura + 42 * k;
    partes.push(await tit.desenhar(x, y));
    y += tit.altura + tit.descida + 46 * k;
    if (opcoesLista) {
      const lista = await listaSinais({ ...opcoesLista, y: y + 6 });
      partes.push(lista.svg);
      y += alturaLista + 44 * k;
    }
    partes.push(apoio.desenhar(x, y));
    y += apoio.altura + apoio.descida + 36 * k;
    partes.push(cta.desenhar(x, y));
    y += cta.altura + 28 * k;
    if (nota) { partes.push(nota.desenhar(x, y)); y += nota.altura + nota.descida + 14 * k; }
    if (legal) { partes.push(legal.desenhar(x, y)); y += legal.altura + legal.descida + 10 * k; }
    zona(inicioTexto, y - inicioTexto);
    if (y > F.seguro.base) console.warn(`[${cr.id} stories] texto passa da zona segura: termina em y=${Math.round(y)}`);
    const topo = y + 40;
    caixa = { x: 0, y: topo, w: F.w, h: Math.min(topo + 620, 1780) - topo, alinhar: 'topo' };
  }

  const ilu = await ILUSTRACOES[cr.ilustracao]({ caixa, F, cor: COR, texto: medir, cr, formato, zonasTexto });
  const bg = fundo(F, ilu.centro || { x: caixa.x + caixa.w / 2, y: caixa.y + caixa.h / 2 }, ilu);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${F.w}" height="${F.h}" viewBox="0 0 ${F.w} ${F.h}">
  <title>Conecta Dor Salvador · ${esc(cr.tema)} · ${formato === 'feed' ? 'Feed 1080×1350' : 'Stories/Reels 1080×1920'}</title>
  <defs>
    <style>
      @font-face { font-family: "Plus Jakarta Sans"; font-weight: 200 800; src: url("../fontes/plus-jakarta-sans-latin-wght-normal.woff2") format("woff2"); }
      @font-face { font-family: "Inter"; font-weight: 100 900; src: url("../fontes/inter-latin-wght-normal.woff2") format("woff2"); }
      text { font-kerning: normal; }
    </style>
    ${bg.defs}
    ${ilu.defs}
  </defs>
  ${bg.svg}
  ${ilu.svg}
  ${partes.join('\n  ')}
</svg>
`;
  return { svg, caixa, meta: { tituloTamanho: tit.tamanho, apoioLinhas: apoio.linhas } };
}

// ------------------------------------------------------------------ zonas
function camadaZonas(F) {
  if (!F.seguro) return `<rect x="0" y="0" width="${F.w}" height="${F.h}" fill="none" stroke="#f0f" stroke-width="4"/>`;
  const s = F.seguro;
  return `<g opacity=".38">
    <rect x="0" y="0" width="${F.w}" height="${s.topo}" fill="#f00"/>
    <rect x="0" y="${s.base}" width="${F.w}" height="${F.h - s.base}" fill="#f00"/>
    <rect x="0" y="${s.topo}" width="${s.lado}" height="${s.base - s.topo}" fill="#f00"/>
    <rect x="${F.w - s.lado}" y="${s.topo}" width="${s.lado}" height="${s.base - s.topo}" fill="#f00"/>
  </g>`;
}

// ------------------------------------------------------------------ main
const args = Object.fromEntries(process.argv.slice(2).map((a) => {
  const [k, ...v] = a.replace(/^--/, '').split('=');
  return [k, v.join('=')];
}));
const so = args.so ? args.so.split(',') : null;
if (args.legal !== undefined) MARCA.identificacaoLegal = args.legal;
if (args.saida) {
  const base = path.resolve(args.saida);
  SAIDA.svg = path.join(base, 'svg');
  SAIDA.feed = path.join(base, 'feed-4x5');
  SAIDA.stories = path.join(base, 'stories-reels-9x16');
}

await Promise.all(Object.values(SAIDA).map((d) => fs.mkdir(d, { recursive: true })));
if (args.saida) {
  // Os SVGs apontam para ../fontes: a pasta de prévia leva uma cópia das fontes.
  await fs.cp(path.join(AQUI, 'fontes'), path.join(path.resolve(args.saida), 'fontes'), { recursive: true });
}
const browser = await chromium.launch();
const medir = await abrirMedidor(browser);
const pagina = await browser.newPage({ deviceScaleFactor: 1 });

for (const cr of CRIATIVOS) {
  if (so && !so.includes(cr.id)) continue;
  for (const formato of Object.keys(FORMATOS)) {
    const F = FORMATOS[formato];
    const { svg, meta } = await compor(medir, cr, formato);
    const nomeSvg = path.join(SAIDA.svg, `${cr.slug}-${formato}.svg`);
    await fs.writeFile(nomeSvg, svg);
    await pagina.setViewportSize({ width: F.w, height: F.h });
    await pagina.goto(pathToFileURL(nomeSvg).href);
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.waitForTimeout(80);
    const png = path.join(SAIDA[formato], `${cr.slug}-${F.sufixo}.png`);
    await pagina.screenshot({ path: png, type: 'png', clip: { x: 0, y: 0, width: F.w, height: F.h } });
    if (args.zonas) {
      await fs.mkdir(args.zonas, { recursive: true });
      const tmp = path.join(SAIDA.svg, `.zonas-${cr.slug}-${formato}.svg`);
      await fs.writeFile(tmp, svg.replace('</svg>', `${camadaZonas(F)}</svg>`));
      await pagina.goto(pathToFileURL(tmp).href);
      await pagina.evaluate(() => document.fonts.ready);
      await pagina.screenshot({ path: path.join(args.zonas, `${cr.slug}-${formato}-zonas.png`) });
      await fs.rm(tmp);
    }
    console.log(`${cr.id} ${formato}: título ${meta.tituloTamanho}px, apoio em ${meta.apoioLinhas.length} linha(s) → ${path.relative(RAIZ, png)}`);
  }
}

// Painel de visão geral (todas as peças lado a lado) para revisão da equipe.
if (!so && !args.saida) {
  const rel = (p) => pathToFileURL(p).href;
  const item = (cr, formato) => {
    const F = FORMATOS[formato];
    return `<figure><img src="${rel(path.join(SAIDA[formato], `${cr.slug}-${F.sufixo}.png`))}"><figcaption>${cr.id.toUpperCase()} · ${esc(cr.tema)}</figcaption></figure>`;
  };
  const html = `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:56px;background:#14171c;font:500 22px/1.3 system-ui,sans-serif;color:#cfd6df;width:${5 * 400 + 4 * 32}px}
    h2{font-size:26px;margin:0 0 20px;color:#fff} .linha{display:flex;gap:32px;margin-bottom:56px;align-items:flex-start}
    figure{margin:0;width:400px} img{width:400px;display:block;border-radius:10px} figcaption{margin-top:12px;font-size:19px}
  </style><h2>Feed 1080×1350</h2><div class="linha">${CRIATIVOS.map((c) => item(c, 'feed')).join('')}</div>
  <h2>Stories/Reels 1080×1920</h2><div class="linha">${CRIATIVOS.map((c) => item(c, 'stories')).join('')}</div>`;
  const tmp = path.join(SAIDA.svg, '.painel.html');
  await fs.writeFile(tmp, html);
  const p = await browser.newPage({ viewport: { width: 5 * 400 + 4 * 32 + 112, height: 800 }, deviceScaleFactor: 1 });
  await p.goto(rel(tmp));
  await p.waitForLoadState('load');
  await p.screenshot({ path: path.join(RAIZ, 'painel-campanha.jpg'), type: 'jpeg', quality: 86, fullPage: true });
  await fs.rm(tmp);
  console.log('painel → painel-campanha.jpg');
}
await browser.close();
