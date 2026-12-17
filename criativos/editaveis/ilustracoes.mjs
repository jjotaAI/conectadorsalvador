// Ilustrações vetoriais dos criativos (SVG puro, sem imagens de terceiros).
// Estilo comum à campanha: traço creme sobre fundo escuro, verde-menta como
// destaque e coral marcando o ponto de atenção (o "pulso" coral).
//
// Cada função recebe { caixa, F, cor, medir, cr } e devolve { svg, defs, fundo }:
//   svg   → ilustração posicionada na caixa;
//   defs  → gradientes/filtros usados;
//   fundo → elementos que sangram pelo quadro (estrelas, brilhos), desenhados atrás.

const r = (v, d = 1) => Number(v.toFixed(d));
const pt = (p) => `${r(p[0])} ${r(p[1])}`;

// Gerador pseudoaleatório com semente (o resultado é sempre o mesmo a cada build).
function aleatorio(semente) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Curva suave passando pelos pontos (Catmull-Rom convertida em Bézier cúbica).
export function suave(pts, fechado = false) {
  const P = fechado ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${pt(P[1])}`;
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${pt(c1)} ${pt(c2)} ${pt(p2)}`;
  }
  return fechado ? `${d} Z` : d;
}

// Amostras ao longo de uma Catmull-Rom (para o tubo de espessura variável).
function amostrar(pts, n = 24) {
  const P = [pts[0], ...pts, pts[pts.length - 1]];
  const out = [];
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      const f = (k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
      out.push([f(0), f(1)]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

// Contorno de um tubo com espessura variável ao longo do eixo.
function tubo(eixo, espessura) {
  const n = eixo.length, a = [], b = [];
  for (let i = 0; i < n; i++) {
    const p = eixo[Math.max(0, i - 1)], q = eixo[Math.min(n - 1, i + 1)];
    let dx = q[0] - p[0], dy = q[1] - p[1];
    const L = Math.hypot(dx, dy) || 1;
    dx /= L; dy /= L;
    const m = espessura(i / (n - 1)) / 2;
    a.push([eixo[i][0] - dy * m, eixo[i][1] + dx * m]);
    b.push([eixo[i][0] + dy * m, eixo[i][1] - dx * m]);
  }
  return `M${[...a, ...b.reverse()].map(pt).join(' L')} Z`;
}

// Encaixa um desenho de tamanho dw×dh na caixa, centralizado.
function encaixar(caixa, dw, dh, escalaMax = 1.6) {
  const s = Math.min(caixa.w / dw, caixa.h / dh, escalaMax);
  const x = caixa.x + (caixa.w - dw * s) / 2;
  // Nos Stories a ilustração encosta no topo da caixa (mais perto do texto e mais alta no quadro).
  const y = caixa.alinhar === 'topo' ? caixa.y : caixa.y + (caixa.h - dh * s) / 2;
  return { s, x, y, abre: `<g transform="translate(${r(x)} ${r(y)}) scale(${r(s, 4)})">`, fecha: '</g>' };
}

// Pulso coral: ponto de atenção com anéis concêntricos.
export function pulso(cx, cy, raio, cor, id = 'pulso') {
  return `<g id="${id}">
    <circle cx="${r(cx)}" cy="${r(cy)}" r="${r(raio * 5.2)}" fill="url(#brilhoCoral)"/>
    <circle cx="${r(cx)}" cy="${r(cy)}" r="${r(raio * 3.4)}" fill="none" stroke="${cor.coral}" stroke-opacity=".28" stroke-width="${r(raio * 0.28)}"/>
    <circle cx="${r(cx)}" cy="${r(cy)}" r="${r(raio * 2.1)}" fill="none" stroke="${cor.coral}" stroke-opacity=".55" stroke-width="${r(raio * 0.32)}"/>
    <circle cx="${r(cx)}" cy="${r(cy)}" r="${r(raio)}" fill="${cor.coral}"/>
  </g>`;
}

const DEFS_COMUNS = (cor) => `
  <radialGradient id="brilhoCoral"><stop offset="0" stop-color="${cor.coral}" stop-opacity=".55"/><stop offset=".45" stop-color="${cor.coral}" stop-opacity=".16"/><stop offset="1" stop-color="${cor.coral}" stop-opacity="0"/></radialGradient>
  <radialGradient id="brilhoMenta"><stop offset="0" stop-color="${cor.menta}" stop-opacity=".42"/><stop offset=".5" stop-color="${cor.menta}" stop-opacity=".10"/><stop offset="1" stop-color="${cor.menta}" stop-opacity="0"/></radialGradient>
  <filter id="desfoque12" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
  <filter id="desfoque24" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="24"/></filter>`;

function estrelas(F, semente, { yMax, quantidade, evitar = [] }, cor) {
  const rnd = aleatorio(semente);
  let s = '<g id="estrelas">';
  let feitas = 0, tentativas = 0;
  while (feitas < quantidade && tentativas < quantidade * 20) {
    tentativas++;
    const x = rnd() * F.w, y = rnd() * yMax;
    if (evitar.some((b) => x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h)) continue;
    const raio = 0.9 + rnd() * rnd() * 2.6;
    const op = 0.12 + rnd() * 0.5 * (1 - y / yMax / 1.4);
    s += `<circle cx="${r(x)}" cy="${r(y)}" r="${r(raio, 2)}" fill="${cor.creme}" fill-opacity="${r(op, 2)}"/>`;
    feitas++;
  }
  return s + '</g>';
}

// ---------------------------------------------------------------- C1 · bateria
export async function bateria({ caixa, F, cor, texto, zonasTexto = [] }) {
  const DW = 1000, DH = 420;
  const e = encaixar(caixa, DW, DH, 1.25);
  const corpo = { x: 190, y: 122, w: 584, h: 272, rx: 66 };
  const ins = 26;
  const interno = { x: corpo.x + ins, y: corpo.y + ins, w: corpo.w - ins * 2, h: corpo.h - ins * 2 };
  const gap = 16, nSeg = 5;
  const segW = (interno.w - gap * (nSeg - 1)) / nSeg;
  let segs = '';
  for (let i = 0; i < nSeg; i++) {
    const x = interno.x + i * (segW + gap);
    segs += i === 0
      ? `<rect x="${r(x)}" y="${interno.y}" width="${r(segW)}" height="${interno.h}" rx="22" fill="url(#cargaCoral)"/>`
      : `<rect x="${r(x)}" y="${interno.y}" width="${r(segW)}" height="${interno.h}" rx="22" fill="${cor.creme}" fill-opacity=".045" stroke="${cor.creme}" stroke-opacity=".08" stroke-width="2"/>`;
  }
  const seg1 = { cx: interno.x + segW / 2, cy: interno.y + interno.h / 2 };

  // Rótulo "8 horas de sono" (pílula com lua).
  const rot = await texto('8 horas de sono', { familia: 'Inter', peso: 600, tamanho: 30 });
  const pilula = { x: corpo.x, y: 18, h: 64 };
  pilula.w = 26 + 30 + 14 + rot.w + 30;
  const lua = `<path transform="translate(${pilula.x + 24} ${pilula.y + 17}) scale(1.25)" d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="${cor.menta}"/>`;

  const svg = `<g id="ilustracao-bateria">${e.abre}
    <circle cx="${r(seg1.cx)}" cy="${r(seg1.cy)}" r="230" fill="url(#brilhoCoral)"/>
    <g id="rotulo-sono">
      <rect x="${pilula.x}" y="${pilula.y}" width="${r(pilula.w)}" height="${pilula.h}" rx="32" fill="${cor.creme}" fill-opacity=".07" stroke="${cor.creme}" stroke-opacity=".16" stroke-width="2"/>
      ${lua}
      <text x="${r(pilula.x + 26 + 30 + 14)}" y="${pilula.y + 42}" font-family="Inter, sans-serif" font-weight="600" font-size="30" fill="${cor.creme}" fill-opacity=".92">8 horas de sono</text>
    </g>
    <g id="bateria">
      <rect x="${corpo.x}" y="${corpo.y}" width="${corpo.w}" height="${corpo.h}" rx="${corpo.rx}" fill="url(#vidroBateria)" stroke="${cor.creme}" stroke-opacity=".94" stroke-width="12"/>
      <rect x="${corpo.x + corpo.w + 9}" y="${corpo.y + corpo.h / 2 - 48}" width="36" height="96" rx="15" fill="${cor.creme}" fill-opacity=".94"/>
      ${segs}
      <rect x="${r(interno.x)}" y="${interno.y}" width="${r(segW)}" height="${interno.h}" rx="22" fill="${cor.coral}" filter="url(#desfoque12)" opacity=".55"/>
      <rect x="${r(interno.x)}" y="${interno.y}" width="${r(segW)}" height="${interno.h}" rx="22" fill="url(#cargaCoral)"/>
    </g>
  ${e.fecha}</g>`;

  const defs = `${DEFS_COMUNS(cor)}
    <linearGradient id="vidroBateria" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cor.creme}" stop-opacity=".07"/><stop offset="1" stop-color="${cor.creme}" stop-opacity=".015"/></linearGradient>
    <linearGradient id="cargaCoral" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8A73"/><stop offset="1" stop-color="${cor.coral}"/></linearGradient>`;

  const centro = { x: e.x + 480 * e.s, y: e.y + 258 * e.s };
  const fundo = estrelas(F, 11, { yMax: F.h > 1500 ? 1700 : F.h, quantidade: F.h > 1500 ? 110 : 80,
    evitar: [{ x: e.x + 150 * e.s, y: e.y - 10 * e.s, w: 720 * e.s, h: 430 * e.s }, ...zonasTexto] }, cor);
  return { svg, defs, fundo, centro };
}

// ---------------------------------------------------------- C2 · via aérea
export async function viaAerea({ caixa, F, cor }) {
  const DW = 760, DH = 760;
  const e = encaixar(caixa, DW, DH, 1.3);
  const perfil = [
    [244, 800], [236, 650], [208, 545], [160, 452], [128, 350], [138, 242], [188, 150], [266, 90], [366, 60],
    [466, 70], [544, 112], [590, 178], [610, 248], [616, 298], [607, 330], [612, 352], [638, 392], [664, 426],
    [682, 448], [676, 463], [654, 470], [633, 474], [637, 492], [647, 508], [631, 523], [643, 541], [631, 561],
    [614, 574], [622, 600], [628, 621], [612, 648], [580, 664], [530, 673], [482, 686], [470, 724], [474, 800],
  ];
  const contorno = suave(perfil);
  const eixo = amostrar([
    [646, 455], [612, 446], [556, 438], [490, 434], [440, 442], [414, 474], [406, 516], [406, 552],
    [410, 590], [420, 630], [432, 672], [440, 720], [444, 800],
  ], 18);
  const esp = (t) => {
    const base = t < 0.12 ? 6 + (t / 0.12) * 16 : 22;
    const estreito = 15 * Math.exp(-Math.pow((t - 0.6) / 0.07, 2));
    return Math.max(6, base - estreito);
  };
  const forma = tubo(eixo, esp);
  const pEst = eixo[Math.round(0.6 * (eixo.length - 1))];

  const svg = `<g id="ilustracao-via-aerea">${e.abre}
    <mask id="desvanecerPescoco" maskUnits="userSpaceOnUse" x="-100" y="-100" width="${DW + 200}" height="${DH + 300}">
      <rect x="-100" y="-100" width="${DW + 200}" height="${DH + 300}" fill="url(#gradDesvanecer)"/>
    </mask>
    <g mask="url(#desvanecerPescoco)">
      <path d="${contorno} L474 800 L244 800 Z" fill="url(#rostoPreenchimento)"/>
      <path d="${contorno}" fill="none" stroke="${cor.creme}" stroke-opacity=".9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <g id="via-aerea">
        <path d="${forma}" fill="${cor.menta}" opacity=".5" filter="url(#desfoque12)"/>
        <path d="${forma}" fill="url(#viaAereaGrad)"/>
      </g>
    </g>
    ${pulso(pEst[0], pEst[1], 10, cor, 'ponto-estreitamento')}
  ${e.fecha}</g>`;

  const defs = `${DEFS_COMUNS(cor)}
    <linearGradient id="gradDesvanecer" gradientUnits="userSpaceOnUse" x1="0" y1="560" x2="0" y2="760"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
    <linearGradient id="rostoPreenchimento" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${cor.creme}" stop-opacity=".015"/><stop offset="1" stop-color="${cor.creme}" stop-opacity=".07"/></linearGradient>
    <linearGradient id="viaAereaGrad" gradientUnits="userSpaceOnUse" x1="0" y1="430" x2="0" y2="760"><stop offset="0" stop-color="#8FF0DA"/><stop offset=".5" stop-color="${cor.menta}"/><stop offset="1" stop-color="${cor.menta}" stop-opacity=".6"/></linearGradient>`;

  const centro = { x: e.x + 430 * e.s, y: e.y + 500 * e.s };
  return { svg, defs, fundo: '', centro };
}

// ------------------------------------------------- C3 · dentes e onda sonora
export async function dentesOnda({ caixa, F, cor }) {
  const DW = 1000, DH = 470;
  const e = encaixar(caixa, DW, DH, 1.25);
  const cx = 500, k = 0.00046;
  const bordaSup = (x) => 196 - k * (x - cx) ** 2; // bordas incisais (curva do sorriso)
  const bordaInf = (x) => 286 - k * (x - cx) ** 2;
  // [tipo, largura, altura] do canto para o centro; o espelho completa a arcada.
  const sup = [['pm', 50, 84], ['c', 60, 110], ['l', 64, 98], ['i', 84, 116]];
  const inf = [['pm', 52, 80], ['c', 58, 98], ['l', 56, 88], ['i', 52, 84]];
  const fileira = (lista, folga) => {
    const larg = [...lista, ...[...lista].reverse()];
    const total = larg.reduce((a, d) => a + d[1], 0) + folga * (larg.length - 1);
    let x = cx - total / 2;
    return larg.map((d, i) => {
      const o = { tipo: d[0], x0: x, x1: x + d[1], h: d[2], esquerda: i < lista.length };
      x += d[1] + folga;
      return o;
    });
  };
  // Coroa vista de frente: retângulo levemente afunilado para a gengiva, borda incisal
  // reta (incisivos), com cúspide (canino) ou arredondada (pré-molar).
  const coroa = (d, cima) => {
    const s = cima ? 1 : -1;
    const w = d.x1 - d.x0, m = (d.x0 + d.x1) / 2;
    const borda = cima ? bordaSup(m) : bordaInf(m);
    const colo = borda - s * d.h;
    const X = (f) => d.x0 + w * f;
    const Y = (f) => colo + s * d.h * f; // f=0 gengiva, f=1 borda
    const aperto = d.tipo === 'i' ? 0.1 : 0.14;
    const topo = `M${pt([X(aperto), Y(0)])} Q${pt([m, Y(-0.14)])} ${pt([X(1 - aperto), Y(0)])}`;
    const ladoDir = `C${pt([X(1 - aperto * 0.4), Y(0.25)])} ${pt([X(1.0), Y(0.55)])} ${pt([X(1.0), Y(0.8)])}`;
    const ladoEsq = `C${pt([X(0.0), Y(0.55)])} ${pt([X(aperto * 0.4), Y(0.25)])} ${pt([X(aperto), Y(0)])}`;
    let base;
    if (d.tipo === 'c') {
      base = `Q${pt([X(0.98), Y(0.94)])} ${pt([X(0.78), Y(0.97)])} L${pt([X(0.5), Y(1.06)])} L${pt([X(0.22), Y(0.97)])} Q${pt([X(0.02), Y(0.94)])} ${pt([X(0.0), Y(0.8)])}`;
    } else if (d.tipo === 'pm') {
      base = `Q${pt([X(0.98), Y(1.0)])} ${pt([X(0.6), Y(1.02)])} L${pt([X(0.5), Y(1.04)])} L${pt([X(0.4), Y(1.02)])} Q${pt([X(0.02), Y(1.0)])} ${pt([X(0.0), Y(0.8)])}`;
    } else {
      base = `Q${pt([X(1.0), Y(1.0)])} ${pt([X(0.84), Y(1.0)])} L${pt([X(0.16), Y(1.0)])} Q${pt([X(0.0), Y(1.0)])} ${pt([X(0.0), Y(0.8)])}`;
    }
    return `${topo} ${ladoDir} ${base} ${ladoEsq} Z`;
  };
  const supD = fileira(sup, 5), infD = fileira(inf, 4);
  const desenhar = (lista, cima) => lista.map((d) =>
    `<path d="${coroa(d, cima)}" fill="url(#dentePreench)" stroke="${cor.creme}" stroke-opacity=".92" stroke-width="3.6" stroke-linejoin="round"/>`).join('');

  const rnd = aleatorio(7);
  let barras = '';
  for (let x = 36; x <= 964; x += 12) {
    const env = Math.exp(-Math.pow((x - cx) / 220, 2));
    const amp = 3 + 27 * env * (0.3 + 0.7 * rnd());
    const yc = (bordaSup(x) + bordaInf(x)) / 2;
    const op = 0.22 + 0.78 * Math.exp(-Math.pow((x - cx) / 360, 2));
    barras += `<line x1="${x}" y1="${r(yc - amp)}" x2="${x}" y2="${r(yc + amp)}" stroke-opacity="${r(op, 2)}"/>`;
  }
  const svg = `<g id="ilustracao-dentes-onda">${e.abre}
    <ellipse cx="${cx}" cy="241" rx="320" ry="130" fill="url(#brilhoCoral)" opacity=".75"/>
    <g id="onda-sonora" stroke="url(#ondaGrad)" stroke-width="6" stroke-linecap="round">${barras}</g>
    <g id="arcada-superior">${desenhar(supD, true)}</g>
    <g id="arcada-inferior">${desenhar(infD, false)}</g>
  ${e.fecha}</g>`;
  const defs = `${DEFS_COMUNS(cor)}
    <linearGradient id="dentePreench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cor.creme}" stop-opacity=".2"/><stop offset="1" stop-color="${cor.creme}" stop-opacity=".07"/></linearGradient>
    <linearGradient id="ondaGrad" x1="36" y1="0" x2="964" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${cor.menta}"/><stop offset=".36" stop-color="${cor.menta}"/><stop offset=".5" stop-color="${cor.coral}"/><stop offset=".64" stop-color="${cor.menta}"/><stop offset="1" stop-color="${cor.menta}"/></linearGradient>`;
  const centro = { x: e.x + cx * e.s, y: e.y + 241 * e.s };
  return { svg, defs, fundo: '', centro };
}

// ------------------------------------------------ C4 · mandíbula e sinais
// Mandíbula em vista lateral (queixo à direita). O ramo inclina para trás, como na
// anatomia real (ângulo goníaco ~120°), e o côndilo (ATM) recebe o pulso coral.
const OSSO = [
  [88, 84], [114, 90], [124, 112], [128, 140], [150, 168], [178, 180], [206, 160], [226, 122], [238, 98],
  [248, 118], [256, 170], [268, 236], [292, 288], [330, 302], [450, 300], [560, 294], [598, 300], [606, 336],
  [626, 388], [616, 424], [590, 442], [480, 447], [360, 441], [262, 431], [205, 428], [170, 418], [148, 392],
  [134, 330], [116, 240], [97, 160], [79, 120], [76, 98],
];
const CONDILO = [101, 106];

function mandibulaDesenho(cor) {
  const crista = (x) => 300 - (x - 330) * 0.02;
  // [x, largura, altura, tipo]: molares, pré-molares, canino e incisivos (vistos de lado).
  const dentes = [[334, 48, 40, 'm'], [384, 48, 42, 'm'], [434, 46, 42, 'm'], [482, 36, 44, 'p'], [520, 34, 46, 'p'], [556, 26, 54, 'c'], [580, 18, 52, 'i']];
  const ds = dentes.map(([x, w, h, t]) => {
    const b = crista(x + w / 2), topo = b - h;
    if (t === 'm') {
      return `<path d="M${r(x + 3)} ${r(b)} L${r(x)} ${r(topo + 12)} Q${r(x + w * 0.18)} ${r(topo - 3)} ${r(x + w * 0.32)} ${r(topo + 4)} Q${r(x + w * 0.5)} ${r(topo + 9)} ${r(x + w * 0.68)} ${r(topo + 4)} Q${r(x + w * 0.82)} ${r(topo - 3)} ${r(x + w)} ${r(topo + 12)} L${r(x + w - 3)} ${r(b)}"/>`;
    }
    if (t === 'p') {
      return `<path d="M${r(x + 3)} ${r(b)} L${r(x)} ${r(topo + 14)} Q${r(x + w * 0.5)} ${r(topo - 8)} ${r(x + w)} ${r(topo + 14)} L${r(x + w - 3)} ${r(b)}"/>`;
    }
    if (t === 'c') {
      return `<path d="M${r(x + 3)} ${r(b)} L${r(x)} ${r(topo + 18)} L${r(x + w * 0.55)} ${r(topo)} L${r(x + w)} ${r(topo + 20)} L${r(x + w - 3)} ${r(b)}"/>`;
    }
    return `<path d="M${r(x + 2)} ${r(b)} L${r(x + 6)} ${r(topo + 6)} Q${r(x + 10)} ${r(topo - 2)} ${r(x + w + 6)} ${r(topo + 2)} L${r(x + w)} ${r(b)}"/>`;
  }).join('');
  return `<path d="${suave(OSSO, true)}" fill="url(#ossoPreench)" stroke="${cor.creme}" stroke-opacity=".92" stroke-width="5" stroke-linejoin="round"/>
    <path d="${suave([[300, 292], [262, 236], [250, 180]])}" fill="none" stroke="${cor.creme}" stroke-opacity=".22" stroke-width="3" stroke-linecap="round"/>
    <g id="dentes-inferiores" fill="url(#dentePreench)" stroke="${cor.creme}" stroke-opacity=".85" stroke-width="3.6" stroke-linejoin="round">${ds}</g>`;
}

// Lista numerada de sinais (01, 02, 03), no padrão da seção "Sinais" do site.
export async function listaSinais({ sinais, x, y, largura, tamanho, cor, texto, passoLinha = 1.22, folga = 30 }) {
  const f = { familia: 'Inter', peso: 600, tamanho };
  const col = Math.round(tamanho * 1.7);
  const disponivel = largura - col;
  let svg = '', yy = y;
  for (let i = 0; i < sinais.length; i++) {
    const palavras = sinais[i].split(' ');
    let linhas = [sinais[i]];
    if ((await texto(sinais[i], f)).w > disponivel) {
      let melhor = null;
      for (let k = 1; k < palavras.length; k++) {
        const a = palavras.slice(0, k).join(' '), b = palavras.slice(k).join(' ');
        const wa = (await texto(a, f)).w, wb = (await texto(b, f)).w;
        if (wa <= disponivel && wb <= disponivel) {
          const custo = Math.abs(wa - wb);
          if (!melhor || custo < melhor.custo) melhor = { custo, linhas: [a, b] };
        }
      }
      if (melhor) linhas = melhor.linhas;
    }
    const num = String(i + 1).padStart(2, '0');
    const cap = tamanho * 0.73;
    svg += `<g id="sinal-${num}">
      <text x="${r(x)}" y="${r(yy + cap)}" font-family="Inter, sans-serif" font-weight="700" font-size="${r(tamanho * 0.66)}" letter-spacing="2" fill="${cor.coral}">${num}</text>
      ${linhas.map((l, j) => `<text x="${r(x + col)}" y="${r(yy + cap + j * tamanho * passoLinha)}" font-family="Inter, sans-serif" font-weight="600" font-size="${tamanho}" fill="${cor.creme}">${l}</text>`).join('')}
    </g>`;
    yy += cap + (linhas.length - 1) * tamanho * passoLinha;
    if (i < sinais.length - 1) {
      svg += `<line x1="${r(x)}" y1="${r(yy + folga / 2 + 4)}" x2="${r(x + largura)}" y2="${r(yy + folga / 2 + 4)}" stroke="${cor.creme}" stroke-opacity=".13" stroke-width="2"/>`;
      yy += folga + 8;
    }
  }
  return { svg: `<g id="lista-sinais">${svg}</g>`, altura: yy - y };
}

export async function mandibula({ caixa, F, cor, texto, cr, formato }) {
  const DW = 560, DH = 470; // recorte justo do osso (x 70–630, y 0–470)
  const comLista = formato !== 'stories';
  const larguraLista = 360;
  const area = comLista
    ? { x: caixa.x + 104, y: caixa.y + 22, w: caixa.w - 104 - larguraLista - 130, h: caixa.h - 22 }
    : { x: caixa.x + 60, y: caixa.y, w: caixa.w - 120, h: caixa.h };
  const e = encaixar(area, DW, DH, 1.25);
  const ox = -70; // desloca o desenho para começar no x=0 do recorte
  const ab = [e.x + (CONDILO[0] + ox) * e.s, e.y + CONDILO[1] * e.s];

  let lista = '';
  if (comLista) {
    const tmp = await listaSinais({ sinais: cr.sinais, x: 0, y: 0, largura: larguraLista, tamanho: 32, cor, texto });
    const lx = caixa.x + caixa.w - MARGEM_LISTA - larguraLista;
    const ly = caixa.y + (caixa.h - tmp.altura) / 2;
    lista = (await listaSinais({ sinais: cr.sinais, x: lx, y: ly, largura: larguraLista, tamanho: 32, cor, texto })).svg;
  }
  const rot = `<g id="rotulo-atm">
    <line x1="${r(ab[0])}" y1="${r(ab[1] - 30)}" x2="${r(ab[0])}" y2="${r(ab[1] - 58)}" stroke="${cor.creme}" stroke-opacity=".45" stroke-width="2"/>
    <text x="${r(ab[0])}" y="${r(ab[1] - 68)}" text-anchor="middle" font-family="Inter, sans-serif" font-weight="700" font-size="24" letter-spacing="4" fill="${cor.menta}">ATM</text>
  </g>`;
  const svg = `<g id="ilustracao-mandibula">
    <g transform="translate(${r(e.x + ox * e.s)} ${r(e.y)}) scale(${r(e.s, 4)})">${mandibulaDesenho(cor)}</g>
    ${pulso(ab[0], ab[1], 11, cor, 'ponto-atm')}
    ${rot}
    ${lista}
  </g>`;
  const defs = `${DEFS_COMUNS(cor)}
    <linearGradient id="ossoPreench" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${cor.creme}" stop-opacity=".1"/><stop offset="1" stop-color="${cor.creme}" stop-opacity=".03"/></linearGradient>
    <linearGradient id="dentePreench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cor.creme}" stop-opacity=".2"/><stop offset="1" stop-color="${cor.creme}" stop-opacity=".06"/></linearGradient>`;
  return { svg, defs, fundo: '', centro: { x: ab[0] + 160, y: ab[1] + 140 }, rotuloTopo: ab[1] - 92 };
}

const MARGEM_LISTA = 80;

// ---------------------------------------------------- C5 · 06:30 e amanhecer
export async function amanhecer({ caixa, F, cor, texto }) {
  const DW = 1000, DH = 500;
  const e = encaixar(caixa, DW, DH, 1.3);
  const horizonte = 400;
  const tam = 290;
  const pedacos = ['06', ':', '30'];
  const f = { familia: 'Plus Jakarta Sans', peso: 200, tamanho: tam, ls: -0.02 * tam };
  const larg = [];
  for (const p of pedacos) larg.push((await texto(p, f)).w);
  const total = larg.reduce((a, b) => a + b, 0);
  let x = 500 - total / 2;
  let digitos = '';
  pedacos.forEach((p, i) => {
    digitos += `<text x="${r(x)}" y="${horizonte - 86}" font-family="Plus Jakarta Sans, sans-serif" font-weight="200" font-size="${tam}" letter-spacing="${r(-0.02 * tam, 2)}" fill="${p === ':' ? cor.coral : cor.creme}">${p}</text>`;
    x += larg[i];
  });
  const ondas = [[0.18, 300, 0.22], [0.42, 210, 0.16], [0.7, 130, 0.11]].map(([fy, meia, op]) =>
    `<line x1="${500 - meia}" y1="${r(horizonte + 22 + fy * 70)}" x2="${500 + meia}" y2="${r(horizonte + 22 + fy * 70)}" stroke="url(#reflexo)" stroke-opacity="${op * 4}" stroke-width="3" stroke-linecap="round"/>`).join('');
  const svg = `<g id="ilustracao-amanhecer">${e.abre}
    <clipPath id="acimaHorizonte"><rect x="-600" y="-600" width="2200" height="${horizonte + 600}"/></clipPath>
    <g clip-path="url(#acimaHorizonte)">
      <ellipse cx="500" cy="${horizonte}" rx="820" ry="380" fill="url(#ceuAmanhecer)"/>
      <circle cx="500" cy="${horizonte + 52}" r="118" fill="url(#solNucleo)"/>
    </g>
    <rect x="-700" y="${horizonte}" width="2400" height="520" fill="url(#mar)"/>
    <ellipse cx="500" cy="${horizonte + 8}" rx="300" ry="34" fill="url(#brilhoCoral)" opacity=".85"/>
    <g id="reflexos">${ondas}</g>
    <line x1="0" y1="${horizonte}" x2="1000" y2="${horizonte}" stroke="url(#linhaHorizonte)" stroke-width="3"/>
    <g id="horario">${digitos}</g>
  ${e.fecha}</g>`;
  const defs = `${DEFS_COMUNS(cor)}
    <radialGradient id="ceuAmanhecer"><stop offset="0" stop-color="${cor.coral}" stop-opacity=".5"/><stop offset=".3" stop-color="${cor.coral}" stop-opacity=".2"/><stop offset=".65" stop-color="${cor.coral}" stop-opacity=".05"/><stop offset="1" stop-color="${cor.coral}" stop-opacity="0"/></radialGradient>
    <linearGradient id="mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cor.fundo0}" stop-opacity=".92"/><stop offset=".55" stop-color="${cor.fundo0}" stop-opacity=".55"/><stop offset="1" stop-color="${cor.fundo0}" stop-opacity="0"/></linearGradient>
    <radialGradient id="solNucleo" cy=".45"><stop offset="0" stop-color="#FFC2B3"/><stop offset=".6" stop-color="${cor.coral}"/><stop offset="1" stop-color="${cor.coral}" stop-opacity=".0"/></radialGradient>
    <linearGradient id="reflexo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${cor.coral}" stop-opacity="0"/><stop offset=".5" stop-color="#FFB09F" stop-opacity=".25"/><stop offset="1" stop-color="${cor.coral}" stop-opacity="0"/></linearGradient>
    <linearGradient id="linhaHorizonte" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${cor.creme}" stop-opacity="0"/><stop offset=".5" stop-color="${cor.creme}" stop-opacity=".6"/><stop offset="1" stop-color="${cor.creme}" stop-opacity="0"/></linearGradient>`;
  const centro = { x: e.x + 500 * e.s, y: e.y + horizonte * e.s };
  return { svg, defs, fundo: '', centro };
}

export const ILUSTRACOES = { bateria, viaAerea, dentesOnda, mandibula, amanhecer };
