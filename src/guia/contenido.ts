/**
 * Contenido de la Guía de señas (lógica pura, sin DOM): una tarjeta por cada seña del radio, los
 * números 1–5 con los dedos y el resto del abecedario que reconoce el módulo LSM.
 */
import { LETTERS } from '../lsm/core/letters';
import { SENAS_HABILITADAS, VOCABULARIO } from '../radio/mensaje';
import { DESCRIPCIONES } from './descripciones';
import { formaNumero, type FormaMano } from './mano';

export type ClaveNumero = '1' | '2' | '3' | '4' | '5';

export interface Tarjeta {
  /** 'F', 'A'… o '1'..'5'. */
  clave: string;
  tipo: 'orden' | 'numero' | 'letra';
  /** Encabezado: «F · Avanza», «2 · Dos pasos», «C». */
  titulo: string;
  /** Línea extra: lo que dice el radio, orientación de la mano… */
  detalle: string;
  como: string;
  consejo?: string;
  forma: FormaMano | null;
}

const NUMEROS: readonly ClaveNumero[] = ['1', '2', '3', '4', '5'];
const PALABRAS = ['uno', 'dos', 'tres', 'cuatro', 'cinco'];

/** Texto de «cómo hacerla»: DESCRIPCIONES si tiene la clave; si no, `desc` de letters.json. */
export function textoComo(clave: string): { como: string; consejo?: string } {
  const d = DESCRIPCIONES[clave];
  if (d && d.como) return d;
  const def = LETTERS[clave];
  if (def) return { como: def.desc };
  const n = Number(clave);
  if (n >= 1 && n <= 5) return { como: `Muestra ${PALABRAS[n - 1]} ${n === 1 ? 'dedo estirado' : 'dedos estirados'}; los demás, cerrados.` };
  return { como: '' };
}

const capital = (t: string) => (t ? t[0].toUpperCase() + t.slice(1) : t);

export function tarjetasOrdenes(): Tarjeta[] {
  return SENAS_HABILITADAS.map((s) => {
    const v = VOCABULARIO[s];
    const def = LETTERS[s];
    const pasos = v.verboConNumero ? ` Después puedes mostrar 1–5 dedos: «${v.verboConNumero} dos pasos».` : '';
    return {
      clave: s,
      tipo: 'orden',
      titulo: `${s} · ${v.espanol}`,
      detalle: `El radio dice: «${v.frase}».${pasos}`,
      ...textoComo(s),
      forma: def ?? null,
    };
  });
}

export function tarjetasNumeros(): Tarjeta[] {
  return NUMEROS.map((c) => {
    const n = Number(c) as 1 | 2 | 3 | 4 | 5;
    return {
      clave: c,
      tipo: 'numero',
      titulo: `${c} · ${capital(n === 1 ? 'un paso' : `${PALABRAS[n - 1]} pasos`)}`,
      detalle: 'Justo después de F o B. Cuentan los dedos estirados, no importa cuáles.',
      ...textoComo(c),
      forma: formaNumero(n),
    };
  });
}

/** Resto de letras que reconoce el módulo (las que no son órdenes del radio), en orden alfabético. */
export function tarjetasAbecedario(): Tarjeta[] {
  const ordenes = new Set<string>(SENAS_HABILITADAS);
  return Object.keys(LETTERS)
    .filter((l) => !ordenes.has(l))
    .sort()
    .map((l) => ({
      clave: l,
      tipo: 'letra' as const,
      titulo: l,
      detalle: capital(LETTERS[l].orientation),
      ...textoComo(l),
      forma: LETTERS[l],
    }));
}
