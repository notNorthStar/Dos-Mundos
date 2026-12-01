/**
 * Guía de señas: panel superpuesto con una tarjeta por cada seña del radio (dibujo de la mano por código
 * a partir de src/lsm/data/letters.json, texto de cómo hacerla y, si existen, fotos de public/senas/),
 * los números 1–5 con los dedos y el abecedario completo que reconoce el módulo.
 *
 * Práctica con cámara: con un LsmEngine conectado, la tarjeta de la letra que el detector lee se marca
 * «¡Bien!». Lee el motor por la misma vía que el radio (src/radio/index.ts) sin interferir:
 *   - con el radio ABIERTO, el radio es quien llama a `lsm.read()`; la guía solo mira `lsm.last`;
 *   - con el radio CERRADO, la guía enciende la detección, llama a `lsm.read()` y la apaga al cerrarse.
 *
 * Uso: const guia = crearGuia(); guia.abrir(); guia.conectarLsm(lsm); guia.ponerLetrero(divDeVista);
 */
import type { LsmEngine } from '../lsm/core/LsmEngine';
import { AJUSTES_RADIO } from '../radio/ajustes';
import { contarDedos } from '../radio/dedos';
import { AJUSTES_GUIA } from './ajustes';
import { tarjetasAbecedario, tarjetasNumeros, tarjetasOrdenes, type Tarjeta } from './contenido';
import { ESTILOS_GUIA } from './estilos';
import { svgMano } from './mano';
import { Practica } from './practica';

export interface Guia {
  abrir(): void;
  cerrar(): void;
  alternar(): void;
  readonly abierta: boolean;
  /** Conecta el motor LSM (o null sin cámara) para la práctica. */
  conectarLsm(lsm: LsmEngine | null): void;
  /** Letrero pequeño y permanente «F1 · Guía de señas» dentro de `contenedor`. */
  ponerLetrero(contenedor: HTMLElement): void;
  /** Activa o desactiva la tecla F1 (Escape siempre cierra). */
  teclaActiva: boolean;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, clase: string, texto?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (clase) e.className = clase;
  if (texto !== undefined) e.textContent = texto;
  return e;
}

function poner(e: HTMLElement, texto: string): void {
  if (e.textContent !== texto) e.textContent = texto;
}

const radioAbierto = (): boolean => document.body.dataset.radioAbierto === '1';

export function crearGuia(): Guia {
  const estilo = document.createElement('style');
  estilo.dataset.guia = '1';
  estilo.textContent = ESTILOS_GUIA;
  document.head.appendChild(estilo);

  // ───────────── DOM ─────────────
  const raiz = el('div', 'guia');
  raiz.hidden = true;
  raiz.setAttribute('role', 'dialog');
  raiz.setAttribute('aria-label', 'Guía de señas');
  const caja = el('div', 'guia-caja');

  const cabecera = el('div', 'guia-cabecera');
  const botonCerrar = el('button', 'guia-cerrar', 'CERRAR');
  botonCerrar.type = 'button';
  cabecera.append(el('h2', '', 'GUÍA DE SEÑAS'), el('span', 'guia-teclas', 'F1 o ESC para cerrar'), botonCerrar);

  const avisos = el('div', 'guia-avisos');
  avisos.append(
    el('p', '', 'Vista manda órdenes por el radio con el alfabeto de la Lengua de Señas Mexicana (LSM): TAB abre el detector, haz la seña frente a la cámara y sostenla; ENTER envía. Sin cámara, teclea la letra.'),
    el('p', 'guia-vivo', 'El juego sigue corriendo mientras ves la guía: el edificio no se detiene.'),
  );
  const lineaPractica = el('p', 'guia-practica', '');
  avisos.append(lineaPractica);

  const cuerpo = el('div', 'guia-cuerpo');
  const porClave = new Map<string, HTMLElement>();

  const crearTarjeta = (t: Tarjeta): HTMLElement => {
    const tarjeta = el('div', 'guia-tarjeta');
    const dibujos = el('div', 'guia-dibujos');
    if (t.forma) dibujos.insertAdjacentHTML('beforeend', svgMano(t.forma, `Esquema de la mano: ${t.titulo}`));
    const texto = el('div', 'guia-texto');
    const titulo = el('div', 'guia-titulo');
    const [letra, ...resto] = t.titulo.split(' · ');
    titulo.append(el('b', '', letra), document.createTextNode(resto.length ? ` · ${resto.join(' · ')}` : ''));
    texto.append(titulo, el('div', 'guia-detalle', t.detalle), el('div', '', t.como));
    if (t.consejo) texto.append(el('div', 'guia-consejo', t.consejo));
    tarjeta.append(dibujos, texto, el('span', 'guia-sello', '¡BIEN!'));
    porClave.set(t.clave, tarjeta);
    return tarjeta;
  };
  const rejilla = (lista: Tarjeta[]): HTMLElement => {
    const r = el('div', 'guia-rejilla');
    for (const t of lista) r.appendChild(crearTarjeta(t));
    return r;
  };

  cuerpo.append(
    el('h3', '', 'ÓRDENES DEL RADIO'),
    rejilla(tarjetasOrdenes()),
    el('h3', '', 'NÚMEROS DE PASOS (CON LOS DEDOS)'),
    rejilla(tarjetasNumeros()),
  );
  const abc = el('details', 'guia-abc');
  abc.append(el('summary', '', 'ABECEDARIO COMPLETO (OTRAS LETRAS QUE RECONOCE EL DETECTOR)'), rejilla(tarjetasAbecedario()));
  cuerpo.append(
    abc,
    el('p', 'guia-nota', 'Los dibujos son esquemas: mano derecha con la palma al frente, como la ves en un espejo. Si usas la izquierda, haz lo mismo en espejo.'),
  );

  caja.append(cabecera, avisos, cuerpo);
  raiz.append(caja);
  document.body.appendChild(raiz);

  // Clic fuera de la caja: cierra.
  raiz.addEventListener('click', (e) => {
    if (e.target === raiz) guia.cerrar();
  });
  botonCerrar.addEventListener('click', () => {
    botonCerrar.blur();
    guia.cerrar();
  });

  // Fotos opcionales (public/senas/manifest.json). Si no existen, solo queda el esquema.
  void fetch(`${AJUSTES_GUIA.rutaFotos}manifest.json`)
    .then((r) => (r.ok ? (r.json() as Promise<Record<string, string>>) : null))
    .then((manifiesto) => {
      if (!manifiesto || typeof manifiesto !== 'object') return;
      for (const [clave, archivo] of Object.entries(manifiesto)) {
        const tarjeta = porClave.get(clave.toUpperCase());
        if (!tarjeta || typeof archivo !== 'string') continue;
        const img = el('img', 'guia-foto');
        img.src = `${AJUSTES_GUIA.rutaFotos}${archivo}`;
        img.alt = `Foto de la seña ${clave}`;
        img.loading = 'lazy';
        img.addEventListener('error', () => img.remove());
        tarjeta.querySelector('.guia-dibujos')?.appendChild(img);
      }
    })
    .catch(() => undefined);

  // ───────────── Práctica con cámara ─────────────
  const practica = new Practica(new Set(porClave.keys()));
  let lsm: LsmEngine | null = null;
  /** true si la guía encendió la detección (y debe apagarla al cerrarse). */
  let encendioDeteccion = false;
  let leyendoPintado: string | null = null;
  let rafId = 0;

  const pintarLeyendo = (clave: string | null) => {
    if (clave === leyendoPintado) return;
    if (leyendoPintado) porClave.get(leyendoPintado)?.classList.remove('guia-leyendo');
    if (clave) porClave.get(clave)?.classList.add('guia-leyendo');
    leyendoPintado = clave;
  };

  const soltarDeteccion = () => {
    if (encendioDeteccion && lsm && !radioAbierto()) lsm.setMode('off');
    encendioDeteccion = false;
    practica.reiniciarLectura();
    pintarLeyendo(null);
  };

  const tick = () => {
    rafId = 0;
    if (!guia.abierta) return;
    const ahora = performance.now();
    if (!lsm) {
      poner(lineaPractica, 'Práctica: empieza con cámara (botón EMPEZAR) y las tarjetas se marcan «¡Bien!» cuando el detector reconoce tu seña.');
    } else if (!lsm.cameraReady) {
      poner(lineaPractica, lsm.status === 'cargando' ? 'Práctica: cargando la cámara…' : 'Práctica: no hay cámara disponible.');
    } else {
      let letra: string | null = null;
      let msEstable = 0;
      if (radioAbierto()) {
        // El radio ya lee el motor cada cuadro: aquí solo se mira el resultado.
        encendioDeteccion = false;
        letra = lsm.last?.letter ?? null;
        msEstable = lsm.last?.stableMs ?? 0;
      } else {
        if (lsm.detectionMode === 'off') {
          lsm.setMode(AJUSTES_RADIO.modoDeteccion);
          encendioDeteccion = true;
        }
        const p = lsm.read(ahora);
        letra = p.letter;
        msEstable = p.stableMs;
      }
      const frame = lsm.tracker.lastFrame;
      const dedos = frame ? contarDedos(frame) : null;
      for (const clave of practica.actualizar(letra, msEstable, dedos, ahora)) porClave.get(clave)?.classList.add('guia-bien');
      pintarLeyendo(practica.leyendo);
      const logradas = practica.bien.size;
      poner(
        lineaPractica,
        `Práctica: haz una seña frente a la cámara y sostenla. ${letra ? `Leo: ${letra}` : frame ? 'Leo: —' : 'Sin mano a la vista'}${dedos ? ` · dedos: ${dedos}` : ''} · logradas: ${logradas}`,
      );
    }
    rafId = requestAnimationFrame(tick);
  };

  // ───────────── Teclado ─────────────
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return; // nunca Ctrl (AGENTS.md §2.1)
    if (e.code === AJUSTES_GUIA.teclas.alternar || e.key === AJUSTES_GUIA.teclas.alternar) {
      e.preventDefault(); // F1 abriría la ayuda del navegador
      if (guia.teclaActiva && !e.repeat) guia.alternar();
      return;
    }
    if ((e.code === AJUSTES_GUIA.teclas.cerrar || e.key === AJUSTES_GUIA.teclas.cerrar) && guia.abierta) {
      e.preventDefault();
      guia.cerrar();
    }
  });

  const guia: Guia = {
    teclaActiva: true,
    get abierta() {
      return !raiz.hidden;
    },
    abrir() {
      if (!raiz.hidden) return;
      raiz.hidden = false;
      document.body.dataset.guiaAbierta = '1';
      if (!rafId) rafId = requestAnimationFrame(tick);
    },
    cerrar() {
      if (raiz.hidden) return;
      raiz.hidden = true;
      document.body.dataset.guiaAbierta = '0';
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      soltarDeteccion();
    },
    alternar() {
      if (guia.abierta) guia.cerrar();
      else guia.abrir();
    },
    conectarLsm(motor) {
      soltarDeteccion();
      lsm = motor;
    },
    ponerLetrero(contenedor) {
      const b = el('button', 'guia-letrero', 'F1 · Guía de señas');
      b.type = 'button';
      b.addEventListener('click', () => {
        b.blur();
        guia.alternar();
      });
      contenedor.appendChild(b);
    },
  };
  return guia;
}
