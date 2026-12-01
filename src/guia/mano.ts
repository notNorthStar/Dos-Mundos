/**
 * Esquema de la mano en SVG (texto puro, sin DOM: se puede probar en Node).
 * Adaptado de ECOS (ecos-lsm/src/adapters/phaser/HandDiagram.ts): dibuja SOLO lo que dicen los datos de
 * src/lsm/data/letters.json (estado de cada dedo, giro, cruce, separación y movimiento). No inventa formas.
 * Mano derecha con la palma al frente, vista por quien la mira: el pulgar queda a la izquierda.
 */
import type { FingerState, LetterDef } from '../lsm/core/letters';

/** Lo mínimo del esquema: los cinco dedos y los extras opcionales de letters.json. */
export type FormaMano = Pick<LetterDef, 'fingers'> & Partial<Pick<LetterDef, 'rotation' | 'crossed' | 'spread' | 'motion'>>;

const PIEL = '#d9a07e';
const PIEL_CLARA = '#f0c8a8';
const PIEL_OSCURA = '#a8684e';
const CONTORNO = '#2a1a14';
const MANGA = '#3a4a3a';
const ACENTO = '#f2b84b';

const r = (x: number, y: number, w: number, h: number, fill: string, trazo = true) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${trazo ? ` stroke="${CONTORNO}" stroke-width="0.8"` : ''}/>`;

/** SVG del esquema. `titulo` va como <title> para lectores de pantalla. */
export function svgMano(forma: FormaMano, titulo = ''): string {
  const partes: string[] = [];
  const palmX = -12;
  const palmY = 2;
  const palmW = 24;
  const palmH = 22;
  const dedoW = 5;
  const dedoX = (i: number) => palmX + 1 + i * 6;
  const largos = [17, 19, 17, 13];
  const f = forma.fingers;
  const dedos: FingerState[] = [f.index, f.middle, f.ring, f.pinky];

  const dedo = (i: number, estado: FingerState) => {
    let x = dedoX(i);
    const largo = largos[i];
    if (forma.spread && estado === 'ext') x += (i - 1) * 2;
    if (estado === 'ext') {
      const giro = forma.crossed && i <= 1 ? (i === 0 ? 3 : -3) : 0;
      partes.push(r(x + giro, palmY - largo, dedoW, largo + 2, PIEL), r(x + giro + 0.4, palmY - largo + 0.4, 1, largo - 1, PIEL_CLARA, false));
    } else if (estado === 'bent') {
      partes.push(r(x, palmY - 7, dedoW, 9, PIEL), r(x + 0.4, palmY - 6.6, dedoW - 0.8, 3, PIEL_OSCURA, false));
    } else if (estado === 'touch') {
      partes.push(r(x, palmY - 9, dedoW, 11, PIEL), r(x + 0.4, palmY - 8.6, dedoW - 0.8, 2, PIEL_OSCURA, false));
    } else {
      // curl (o cualquier otro): nudillo doblado sobre la palma
      partes.push(r(x, palmY - 2, dedoW, 6, PIEL_OSCURA));
    }
  };

  // Manga, palma y dedos (en la R el medio va encima del índice: el índice se dibuja primero).
  partes.push(r(palmX + 3, palmY + palmH, palmW - 6, 8, MANGA));
  partes.push(r(palmX, palmY, palmW, palmH, PIEL), r(palmX + 0.4, palmY + 0.4, palmW - 0.8, 2, PIEL_CLARA, false));
  partes.push(r(palmX + 0.4, palmY + palmH - 3.4, palmW - 0.8, 3, PIEL_OSCURA, false));
  dedos.forEach((e, i) => dedo(i, e));

  const t = f.thumb;
  if (t === 'ext') partes.push(r(palmX - 9, palmY + 4, 10, 5, PIEL));
  else if (t === 'across') partes.push(r(palmX + 2, palmY + 9, 16, 5, PIEL));
  else if (t === 'touch') {
    partes.push(r(palmX - 2, palmY - 6, 6, 12, PIEL));
    partes.push(`<circle cx="${palmX + 4}" cy="${palmY - 7}" r="3" fill="none" stroke="${ACENTO}" stroke-width="0.8"/>`);
  } else partes.push(r(palmX - 1, palmY + 6, 5, 8, PIEL));
  if (f.index === 'touch' && t === 'touch') {
    partes.push(`<circle cx="${palmX + 2}" cy="${palmY - 6}" r="4" fill="none" stroke="${ACENTO}" stroke-width="0.8"/>`);
  }

  let cuerpo = partes.join('');
  if (forma.rotation) cuerpo = `<g transform="rotate(${forma.rotation})">${cuerpo}</g>`;
  if (forma.motion === 'Z') {
    // Trayectoria de la Z sobre la punta del índice, con flecha al final.
    const arriba = palmY - 30;
    cuerpo +=
      `<polyline points="-10,${arriba} 12,${arriba} -10,${arriba + 16} 12,${arriba + 16}" fill="none" stroke="${ACENTO}" stroke-width="1.5"/>` +
      `<polygon points="15,${arriba + 16} 10,${arriba + 13} 10,${arriba + 19}" fill="${ACENTO}"/>`;
  }
  const tit = titulo ? `<title>${titulo.replace(/[<&>]/g, '')}</title>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -32 60 66" role="img" class="guia-svg">${tit}${cuerpo}</svg>`;
}

/**
 * Números 1–5 del radio (src/radio/dedos.ts): cuenta los dedos ESTIRADOS, sin importar cuáles.
 * El esquema muestra una forma cómoda para cada número (1 índice, 2 índice y medio, … 5 mano abierta);
 * no es una seña de LSM, es un conteo.
 */
export function formaNumero(n: 1 | 2 | 3 | 4 | 5): FormaMano {
  const e = (k: number): FingerState => (n >= k ? 'ext' : 'curl');
  return {
    fingers: { thumb: n === 5 ? 'ext' : 'across', index: e(1), middle: e(2), ring: e(3), pinky: e(4) },
    spread: true,
  };
}
