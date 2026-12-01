/**
 * Práctica de la Guía (lógica pura): decide cuándo una tarjeta se marca «¡Bien!» a partir de lo que lee
 * el detector (letra estable) y del conteo de dedos (src/radio/dedos.ts).
 */
import { AJUSTES_GUIA } from './ajustes';

export class Practica {
  /** Claves ya logradas ('F', 'C', '3'…). */
  readonly bien = new Set<string>();
  /** Lo que el detector lee ahora (letra), para resaltar su tarjeta. */
  leyendo: string | null = null;
  private dedos: number | null = null;
  private dedosDesde = 0;

  constructor(
    /** Claves que tienen tarjeta: solo esas se pueden marcar. */
    private readonly claves: ReadonlySet<string>,
    private readonly msLetra: number = AJUSTES_GUIA.practica.msLetra,
    private readonly msNumero: number = AJUSTES_GUIA.practica.msNumero,
  ) {}

  /**
   * Un cuadro de lectura. `letra`/`msEstable`: StablePrediction del motor LSM; `dedos`: conteo 0–5
   * (null sin mano). Devuelve las claves que se marcaron en este cuadro.
   */
  actualizar(letra: string | null, msEstable: number, dedos: number | null, ahora: number): string[] {
    const nuevas: string[] = [];
    this.leyendo = letra && this.claves.has(letra) ? letra : null;
    if (letra && this.claves.has(letra) && msEstable >= this.msLetra && !this.bien.has(letra)) {
      this.bien.add(letra);
      nuevas.push(letra);
    }
    if (dedos !== this.dedos) {
      this.dedos = dedos;
      this.dedosDesde = ahora;
    }
    const n = dedos !== null && dedos >= 1 && dedos <= 5 ? String(dedos) : null;
    if (n && this.claves.has(n) && ahora - this.dedosDesde >= this.msNumero && !this.bien.has(n)) {
      this.bien.add(n);
      nuevas.push(n);
    }
    return nuevas;
  }

  reiniciarLectura(): void {
    this.leyendo = null;
    this.dedos = null;
  }
}
