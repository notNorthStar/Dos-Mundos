import { describe, expect, it } from 'vitest';
import { tarjetasAbecedario, tarjetasNumeros, tarjetasOrdenes, textoComo } from '../../src/guia/contenido';
import { formaNumero, svgMano } from '../../src/guia/mano';
import { Practica } from '../../src/guia/practica';
import { LETTERS } from '../../src/lsm/core/letters';
import { SENAS_HABILITADAS } from '../../src/radio/mensaje';

describe('contenido de la guía', () => {
  it('una tarjeta por cada seña habilitada del radio, con forma de letters.json', () => {
    const t = tarjetasOrdenes();
    expect(t.map((x) => x.clave)).toEqual([...SENAS_HABILITADAS]);
    for (const x of t) {
      expect(x.forma).toBe(LETTERS[x.clave]);
      expect(x.como.length).toBeGreaterThan(0);
    }
    expect(t.find((x) => x.clave === 'F')!.detalle).toContain('Avanza');
  });

  it('números 1–5 y abecedario sin repetir las órdenes', () => {
    expect(tarjetasNumeros().map((x) => x.clave)).toEqual(['1', '2', '3', '4', '5']);
    const abc = tarjetasAbecedario().map((x) => x.clave);
    for (const s of SENAS_HABILITADAS) expect(abc).not.toContain(s);
    expect(abc.length + SENAS_HABILITADAS.length).toBe(Object.keys(LETTERS).length);
  });

  it('textoComo cae a desc de letters.json y tolera claves desconocidas', () => {
    expect(textoComo('C').como.length).toBeGreaterThan(0);
    expect(textoComo('3').como.length).toBeGreaterThan(0);
    expect(textoComo('?').como).toBe('');
  });
});

describe('esquema de la mano', () => {
  it('genera un SVG para cada letra y número', () => {
    for (const def of Object.values(LETTERS)) expect(svgMano(def)).toMatch(/^<svg[\s\S]*<\/svg>$/);
    expect(svgMano(LETTERS.G)).toContain('rotate(-90)');
    expect(svgMano(LETTERS.Z)).toContain('polyline');
    expect(formaNumero(5).fingers.thumb).toBe('ext');
    expect(formaNumero(2).fingers.ring).toBe('curl');
  });
});

describe('práctica', () => {
  it('marca la letra sostenida y el número de dedos sostenido', () => {
    const p = new Practica(new Set(['F', '3']), 400, 600);
    expect(p.actualizar('F', 100, null, 0)).toEqual([]);
    expect(p.leyendo).toBe('F');
    expect(p.actualizar('F', 450, null, 100)).toEqual(['F']);
    expect(p.actualizar('F', 900, null, 200)).toEqual([]); // ya marcada
    expect(p.actualizar(null, 0, 3, 1000)).toEqual([]);
    expect(p.actualizar(null, 0, 3, 1700)).toEqual(['3']);
    expect(p.actualizar('Q', 2000, 2, 3000)).toEqual([]); // sin tarjeta
    expect(p.leyendo).toBeNull();
  });
});
