import { describe, expect, it } from 'vitest';
import type { Ficha, Sena } from '../../src/shared/contratos';
import { HistorialRadio } from '../../src/radio/historial';
import { propuestaDeLectura } from '../../src/radio/mensaje';

const s = (sena: Sena): Ficha => ({ tipo: 'sena', sena });
const n = (valor: 1 | 2 | 3 | 4 | 5): Ficha => ({ tipo: 'numero', valor });

describe('HistorialRadio', () => {
  it('guarda los últimos N, del más reciente al más viejo, como «enviados»', () => {
    const h = new HistorialRadio(3);
    for (const t of ['Uno', 'Dos', 'Tres', 'Cuatro']) h.registrar(t, false);
    expect(h.entradas.map((e) => e.texto)).toEqual(['Cuatro', 'Tres', 'Dos']);
    expect(h.entradas.every((e) => !e.escuchado)).toBe(true);
  });

  it('marca como escuchado el más viejo sin escuchar con ese texto', () => {
    const h = new HistorialRadio(4);
    h.registrar('Avanza', false);
    h.registrar('Gira a la derecha', false);
    h.registrar('Avanza', false);
    expect(h.marcarEscuchado('Avanza', false)).toBe(true);
    expect(h.entradas.map((e) => e.escuchado)).toEqual([false, false, true]);
    expect(h.marcarEscuchado('Avanza', false)).toBe(true);
    expect(h.entradas.map((e) => e.escuchado)).toEqual([true, false, true]);
    expect(h.marcarEscuchado('Avanza', false)).toBe(false);
  });

  it('no confunde una emergencia con un mensaje normal del mismo texto', () => {
    const h = new HistorialRadio(3);
    h.registrar('Quieto, no hagas ruido', false);
    expect(h.marcarEscuchado('Quieto, no hagas ruido', true)).toBe(false);
    expect(h.marcarEscuchado('Quieto, no hagas ruido', false)).toBe(true);
  });

  it('las entradas son copias', () => {
    const h = new HistorialRadio(3);
    h.registrar('Avanza', false);
    h.entradas[0]!.escuchado = true;
    expect(h.entradas[0]!.escuchado).toBe(false);
  });
});

describe('propuestaDeLectura (qué ficha entrará ANTES de agregarla)', () => {
  it('una seña habilitada propone su ficha', () => {
    expect(propuestaDeLectura([], { letra: 'R' }, 6)).toEqual({ ficha: s('R') });
  });

  it('la U no se propone: se rechaza con la pista de la R', () => {
    const p = propuestaDeLectura([], { letra: 'U' }, 6);
    expect(p?.ficha).toBeUndefined();
    expect(p?.rechazo).toMatch(/R/);
  });

  it('una letra que no es del radio o sin lectura no propone nada', () => {
    expect(propuestaDeLectura([], { letra: 'C' }, 6)).toBeNull();
    expect(propuestaDeLectura([], { letra: null }, 6)).toBeNull();
    expect(propuestaDeLectura([s('F')], { dedos: null }, 6)).toBeNull();
    expect(propuestaDeLectura([s('F')], { dedos: 0 }, 6)).toBeNull();
  });

  it('dedos tras F o B proponen el número; sin F/B se rechaza', () => {
    expect(propuestaDeLectura([s('F')], { dedos: 2 }, 6)).toEqual({ ficha: n(2) });
    expect(propuestaDeLectura([s('L')], { dedos: 2 }, 6)?.rechazo).toBeTruthy();
  });

  it('con el mensaje lleno se rechaza', () => {
    const lleno = [s('L'), s('L'), s('R'), s('R'), s('A'), s('D')];
    expect(propuestaDeLectura(lleno, { letra: 'F' }, 6)?.rechazo).toMatch(/lleno/i);
  });
});
