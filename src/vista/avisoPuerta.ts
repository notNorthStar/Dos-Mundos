/**
 * Texto del aviso que ve Vista cuando la tecla de puerta no pudo hacer nada (`sim/puertaRechazada`).
 * Lógica pura (test/vista/avisoPuerta.test.ts). No revela al monstruo: dice «algo bloquea».
 */
import type { Mapa, Mensajes } from '../shared/contratos';

export function textoPuertaRechazada(
  mapa: Mapa,
  camaraActiva: number,
  rechazo: Mensajes['sim/puertaRechazada'],
): string {
  const def = rechazo.id ? mapa.puertas.find((p) => p.id === rechazo.id) : undefined;
  const nombre = (def?.nombre ?? 'la puerta').toUpperCase();
  switch (rechazo.motivo) {
    case 'oidoEnMedio':
      return `NO SE PUEDE CERRAR ${nombre}: OÍDO ESTÁ EN LA PUERTA`;
    case 'obstruida':
      return `NO SE PUEDE CERRAR ${nombre}: ALGO LA BLOQUEA`;
    case 'sinPuerta': {
      const cam = mapa.camaras.find((c) => c.numero === camaraActiva);
      const salida = mapa.puertas.find((p) => p.esSalida && cam && p.entre.includes(cam.cuartoId));
      return salida
        ? `${salida.nombre.toUpperCase()}: SOLO SE ABRE CON LA LLAVE (LA USA OÍDO)`
        : 'ESTA CÁMARA NO CONTROLA PUERTAS: CAMBIA DE CÁMARA (1–5)';
    }
  }
}
