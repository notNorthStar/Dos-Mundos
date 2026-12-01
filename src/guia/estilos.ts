/** CSS propio de la Guía de señas (prefijo guia-). Oscuro y sobrio, como la pantalla de inicio. */
export const ESTILOS_GUIA = `
.guia { position: fixed; inset: 0; z-index: 20; display: flex; align-items: center; justify-content: center;
  background: rgba(0, 0, 0, 0.82); font-family: 'Courier New', ui-monospace, monospace; color: #cfd6cf; }
.guia-caja { position: relative; width: min(1100px, 94vw); max-height: 92vh; display: flex; flex-direction: column;
  background: #050705; border: 1px solid #5a665a; box-shadow: 0 0 40px rgba(0, 0, 0, 0.8); }
.guia-cabecera { display: flex; align-items: baseline; gap: 16px; padding: 14px 18px 10px; border-bottom: 1px solid #1a1f1a; }
.guia-cabecera h2 { margin: 0; font-size: 20px; letter-spacing: 4px; font-weight: normal; }
.guia-cabecera .guia-teclas { margin-left: auto; font-size: 12px; opacity: 0.6; white-space: nowrap; }
.guia-cerrar { font: inherit; font-size: 13px; letter-spacing: 2px; padding: 6px 14px; background: #0c0f0c;
  color: #cfd6cf; border: 1px solid #5a665a; cursor: pointer; }
.guia-cerrar:hover { background: #1a201a; }
.guia-avisos { padding: 8px 18px; font-size: 12px; line-height: 1.5; opacity: 0.8; border-bottom: 1px solid #1a1f1a; }
.guia-avisos p { margin: 0; }
.guia-vivo { color: #ffb000; }
.guia-practica { color: #33ff66; }
.guia-cuerpo { overflow-y: auto; padding: 12px 18px 18px; }
.guia-cuerpo h3 { margin: 16px 0 8px; font-size: 13px; letter-spacing: 3px; font-weight: normal; opacity: 0.7; }
.guia-cuerpo h3:first-child { margin-top: 0; }
.guia-rejilla { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 10px; }
.guia-tarjeta { position: relative; display: flex; gap: 10px; padding: 10px; background: #0a0d0a;
  border: 1px solid #2a332a; transition: border-color 0.2s, background 0.2s; }
.guia-tarjeta.guia-leyendo { border-color: #ffb000; }
.guia-tarjeta.guia-bien { border-color: #33ff66; background: #071407; }
.guia-dibujos { flex: 0 0 auto; display: flex; flex-direction: column; gap: 6px; align-items: center; }
.guia-svg { width: 84px; height: 92px; background: #111611; border: 1px solid #1a1f1a; }
.guia-foto { width: 84px; height: auto; border: 1px solid #1a1f1a; background: #111611; }
.guia-texto { min-width: 0; font-size: 12px; line-height: 1.45; }
.guia-titulo { font-size: 16px; letter-spacing: 1px; margin-bottom: 2px; }
.guia-titulo b { font-size: 22px; margin-right: 2px; }
.guia-detalle { opacity: 0.65; margin-bottom: 4px; }
.guia-consejo { margin-top: 4px; color: #b8c4a0; }
.guia-sello { position: absolute; top: 6px; right: 8px; font-size: 12px; letter-spacing: 1px; color: #33ff66; display: none; }
.guia-bien .guia-sello { display: block; }
.guia-abc { margin-top: 16px; border-top: 1px solid #1a1f1a; padding-top: 10px; }
.guia-abc summary { cursor: pointer; font-size: 13px; letter-spacing: 3px; opacity: 0.8; margin-bottom: 8px; }
.guia-abc .guia-tarjeta { padding: 8px; }
.guia-abc .guia-svg { width: 64px; height: 70px; }
.guia-nota { font-size: 11px; opacity: 0.5; margin-top: 12px; }
.guia-letrero { position: absolute; top: 6px; left: 50%; transform: translateX(-50%); z-index: 3; white-space: nowrap; font-family: 'Courier New', monospace;
  font-size: 12px; letter-spacing: 1px; padding: 3px 8px; color: #cfd6cf; background: rgba(0, 0, 0, 0.6);
  border: 1px solid #2a332a; opacity: 0.75; cursor: pointer; }
.guia-letrero:hover { opacity: 1; }
`;
