import { describe, expect, it } from 'vitest';
import { ALA_ESTE } from '../../src/data/alaEste';
import { textoPuertaRechazada } from '../../src/vista/avisoPuerta';

describe('textoPuertaRechazada', () => {
  it('dice el motivo con el nombre de la puerta', () => {
    const t = textoPuertaRechazada(ALA_ESTE, 1, { id: 'p-cuarto1', motivo: 'oidoEnMedio' });
    expect(t).toMatch(/NO SE PUEDE CERRAR/);
    expect(t).toMatch(/OÍDO/);
  });

  it('obstruida no revela al monstruo', () => {
    const t = textoPuertaRechazada(ALA_ESTE, 2, { id: 'p-guarida', motivo: 'obstruida' });
    expect(t).toMatch(/ALGO LA BLOQUEA/);
    expect(t).not.toMatch(/MONSTRUO/);
  });

  it('en la cámara de la salida explica que se abre con la llave', () => {
    expect(textoPuertaRechazada(ALA_ESTE, 5, { id: null, motivo: 'sinPuerta' })).toMatch(/LLAVE/);
  });
});
