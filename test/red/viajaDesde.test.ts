import { describe, expect, it } from 'vitest';
import { viajaDesde } from '../../src/shared/red';

describe('viajaDesde (avisos nuevos para Vista)', () => {
  it('audio/radioDicho y sim/puertaRechazada viajan de la PC de Oído a la de Vista', () => {
    expect(viajaDesde('oido', 'audio/radioDicho')).toBe(true);
    expect(viajaDesde('oido', 'sim/puertaRechazada')).toBe(true);
  });

  it('la PC de Vista no los manda (su monitor de audio no los emite)', () => {
    expect(viajaDesde('vista', 'audio/radioDicho')).toBe(false);
    expect(viajaDesde('vista', 'sim/puertaRechazada')).toBe(false);
  });
});
