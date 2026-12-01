/**
 * Historial breve de los mensajes que Vista mandó por el radio, con su estado:
 * «enviado» al mandarlo y «escuchado» cuando el radio de Oído terminó de decirlo
 * (`audio/radioDicho`). Lógica pura, sin DOM (test/radio/historial.test.ts).
 */
export interface EntradaHistorial {
  texto: string;
  emergencia: boolean;
  escuchado: boolean;
}

export class HistorialRadio {
  private lista: EntradaHistorial[] = [];

  constructor(private readonly max: number) {}

  /** Del más reciente al más viejo (copias). */
  get entradas(): EntradaHistorial[] {
    return this.lista.map((e) => ({ ...e }));
  }

  registrar(texto: string, emergencia: boolean): void {
    this.lista.unshift({ texto, emergencia, escuchado: false });
    if (this.lista.length > this.max) this.lista.length = this.max;
  }

  /**
   * Marca como escuchado el mensaje MÁS VIEJO aún sin escuchar con ese texto (la cola del radio
   * los dice en orden). Devuelve si encontró alguno.
   */
  marcarEscuchado(texto: string, emergencia: boolean): boolean {
    for (let i = this.lista.length - 1; i >= 0; i--) {
      const e = this.lista[i]!;
      if (!e.escuchado && e.texto === texto && e.emergencia === emergencia) {
        e.escuchado = true;
        return true;
      }
    }
    return false;
  }

  limpiar(): void {
    this.lista = [];
  }
}
