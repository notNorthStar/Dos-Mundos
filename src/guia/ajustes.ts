/** Valores ajustables de la Guía de señas (src/guia). Nunca Ctrl en los controles (AGENTS.md §2.1). */
export const AJUSTES_GUIA = {
  teclas: {
    /** Abre y cierra la guía (solo quien juega como Vista o en una PC). */
    alternar: 'F1',
    /** Cierra la guía. */
    cerrar: 'Escape',
  },
  practica: {
    /** Milisegundos que el detector debe sostener la letra para marcar la tarjeta «¡Bien!». */
    msLetra: 400,
    /** Milisegundos que debe sostenerse el mismo número de dedos para marcar 1–5. */
    msNumero: 600,
  },
  /** Fotos opcionales de las señas: public/senas/manifest.json → { "A": "A.png", … }. */
  rutaFotos: 'senas/',
} as const;
