/**
 * Detalles HUD en React (0.15): las piezas de css/hud.css que necesitan
 * cálculo o teclado. Todo sigue el color del tema activo (--nc-primary).
 *
 *   import { HudMedidor, HudProgreso, HudPestanas, HudInterruptor, HudPerilla } from '@blingcompany/bling-ui/react';
 */
import { useId, useRef } from 'react';

const unir = (...c) => c.filter(Boolean).join(' ');
const acotar = (v, min, max) => Math.min(max, Math.max(min, v));

/* ── 01 y 02: rótulos ─────────────────────────────────────────────────── */

/** Rótulo pastilla en Obel Mono, con punto del color del tema. */
export function HudRotulo({ children, sinPunto = false, className = '', ...resto }) {
  return (
    <span className={unir('hud-rotulo', className)} data-sin-punto={sinPunto || undefined} {...resto}>
      {children}
    </span>
  );
}

/** Rótulo de dos tramos: `app` lleno y `seccion` de línea (CLOUD | mis_archivos). */
export function HudRotuloDoble({ app, seccion, className = '' }) {
  return (
    <span className={unir('hud-rotulo-doble', className)}>
      <span>{app}</span>
      <span>{seccion}</span>
    </span>
  );
}

/** Encabezado de bloque: // TÍTULO ───── valor. `destacado` pinta el valor del color del tema. */
export function HudEncabezado({ children, valor, destacado = false, nivel = 2, className = '' }) {
  const Etiqueta = `h${acotar(nivel, 1, 6)}`;
  return (
    <Etiqueta className={unir('hud-encabezado', className)}>
      <span>{children}</span>
      {valor != null && (
        <span className="hud-encabezado-valor" data-destacado={destacado || undefined}>
          {valor}
        </span>
      )}
    </Etiqueta>
  );
}

/* ── 05: progreso rayado y aviso ──────────────────────────────────────── */

/** Barra rayada. `valor` de 0 a 100; `andando` mueve las rayas (no con movimiento reducido). */
export function HudProgreso({ valor = 0, etiqueta, andando = false, className = '' }) {
  const v = acotar(Number(valor) || 0, 0, 100);
  return (
    <div className={className}>
      {etiqueta && (
        <div className="hud-progreso-pie" aria-hidden="true">
          <span>{etiqueta}</span>
          <span>{Math.round(v)}%</span>
        </div>
      )}
      <div
        className="hud-progreso"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(v)}
        aria-label={etiqueta || 'Progreso'}
        data-andando={andando || undefined}
      >
        <span className="hud-progreso-relleno" style={{ '--valor': `${v}%` }} />
      </div>
    </div>
  );
}

/** Aviso con triángulo redondeado. `tono="peligro"` lo pasa al rojo del tema. */
export function HudAviso({ children, tono, className = '' }) {
  return (
    <div className={unir('hud-aviso', className)} role={tono === 'peligro' ? 'alert' : 'status'} data-tono={tono}>
      <svg className="hud-aviso-icono" width="20" height="18" viewBox="0 0 22 20" aria-hidden="true">
        <path d="M11 2L20 18H2Z" fill="currentColor" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <rect className="hud-aviso-icono-marca" x="10" y="7" width="2" height="6" rx="1" />
        <circle className="hud-aviso-icono-marca" cx="11" cy="15.5" r="1.1" />
      </svg>
      <span>{children}</span>
    </div>
  );
}

/* ── 06: medidor circular ─────────────────────────────────────────────── */

/**
 * Arco de 270° con marcas finas por dentro. `valor` y `maximo` en las mismas
 * unidades; `cifra` y `unidad` van al centro (por defecto, el porcentaje).
 */
export function HudMedidor({ valor = 0, maximo = 100, tamano = 130, grosor = 8, cifra, unidad, etiqueta, marcas = true, className = '' }) {
  const r = 50 - grosor / 2 - 1;
  const largo = 2 * Math.PI * r;
  const arco = largo * 0.75;
  const parte = maximo > 0 ? acotar(valor / maximo, 0, 1) : 0;
  const pct = Math.round(parte * 100);
  return (
    <div
      className={unir('hud-medidor', className)}
      style={{ width: tamano, height: tamano }}
      role="meter"
      aria-valuemin={0}
      aria-valuemax={maximo}
      aria-valuenow={valor}
      aria-label={etiqueta || `${pct}%`}
    >
      <svg width={tamano} height={tamano} viewBox="0 0 100 100" aria-hidden="true">
        <circle className="hud-medidor-pista" cx="50" cy="50" r={r} fill="none" strokeWidth={grosor} strokeLinecap="round" strokeDasharray={`${arco} ${largo}`} transform="rotate(135 50 50)" />
        {parte > 0 && (
          <circle className="hud-medidor-valor" cx="50" cy="50" r={r} fill="none" strokeWidth={grosor} strokeLinecap="round" strokeDasharray={`${arco * parte} ${largo}`} transform="rotate(135 50 50)" />
        )}
        {marcas && <circle className="hud-medidor-marcas" cx="50" cy="50" r={r - grosor - 2} fill="none" strokeWidth="1" strokeDasharray="1.2 4" />}
      </svg>
      <span className="hud-medidor-centro" aria-hidden="true">
        <span className="hud-medidor-cifra">{cifra ?? `${pct}%`}</span>
        {unidad && <span className="hud-medidor-unidad">{unidad}</span>}
      </span>
    </div>
  );
}

/* ── 07: segmentos y puntos ───────────────────────────────────────────── */

/** Barra en bloques de punta redonda: `llenos` de `total`. */
export function HudSegmentos({ llenos = 0, total = 12, etiqueta, className = '' }) {
  return (
    <div
      className={unir('hud-segmentos', className)}
      style={{ '--cantidad': total }}
      role="meter"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={llenos}
      aria-label={etiqueta || `${llenos} de ${total}`}
    >
      {Array.from({ length: total }, (_, i) => (
        <span key={i} data-lleno={i < llenos || undefined} />
      ))}
    </div>
  );
}

/** Pasos como puntos: los anteriores a `actual` llenos, el actual en la tinta del tema. */
export function HudPuntos({ actual = 0, total = 8, etiqueta, className = '' }) {
  return (
    <div className={unir('hud-puntos', className)} role="img" aria-label={etiqueta || `Paso ${actual + 1} de ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} data-lleno={i < actual || undefined} data-actual={i === actual || undefined} />
      ))}
    </div>
  );
}

/* ── 08: marcador con línea guía ──────────────────────────────────────── */

/** Círculo numerado, línea quebrada y rótulo (recorridos de bienvenida). */
export function HudGuia({ numero = 1, titulo, texto, ancho = 360, className = '' }) {
  const fin = ancho - 20;
  return (
    <svg className={unir('hud-guia', className)} width="100%" height="110" viewBox={`0 0 ${ancho} 110`} preserveAspectRatio="xMinYMid meet" role="img" aria-label={[titulo, texto].filter(Boolean).join('. ')}>
      <circle className="hud-guia-halo" cx="20" cy="88" r="19" />
      <circle className="hud-guia-punto" cx="20" cy="88" r="13" />
      <text className="hud-guia-numero" x="20" y="92" textAnchor="middle">{numero}</text>
      <path className="hud-guia-linea" d={`M33 76 L72 40 H${fin}`} />
      <circle className="hud-guia-fin" cx={fin} cy="40" r="3" />
      {titulo && <text className="hud-guia-titulo" x="80" y="30">{titulo}</text>}
      {texto && <text className="hud-guia-texto" x="80" y="60">{texto}</text>}
    </svg>
  );
}

/* ── 09: anillo de estado ─────────────────────────────────────────────── */

const ESTADOS = { activo: 'Activo', ausente: 'Ausente', ocupado: 'Ocupado', desconectado: 'Desconectado' };

/** Envuelve una foto o iniciales con el anillo del estado (activo, ausente, ocupado, desconectado). */
export function HudAnillo({ estado = 'desconectado', children, className = '' }) {
  return (
    <span className={unir('hud-anillo', className)} data-estado={estado} title={ESTADOS[estado]}>
      {children}
      <span className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
        {ESTADOS[estado]}
      </span>
    </span>
  );
}

/* ── 10: interruptor y perilla ────────────────────────────────────────── */

/** Interruptor con el estado escrito al lado («AVISOS · SÍ»). */
export function HudInterruptor({ activo = false, onCambio, children, textoSi = 'SÍ', textoNo = 'NO', disabled, className = '' }) {
  return (
    <button type="button" role="switch" aria-checked={activo} disabled={disabled} className={unir('hud-interruptor', className)} onClick={() => onCambio?.(!activo)}>
      <span className="hud-interruptor-pista" aria-hidden="true" />
      <span>
        {children}
        {children ? ' · ' : ''}
        {activo ? textoSi : textoNo}
      </span>
    </button>
  );
}

/**
 * Perilla circular (slider). Se mueve con las flechas, Inicio, Fin, RePág y
 * AvPág, o arrastrando.
 */
export function HudPerilla({ valor = 0, min = 0, max = 10, paso = 0.1, onCambio, etiqueta = 'Valor', tamano = 86, formato = (v) => String(v).replace('.', ','), className = '' }) {
  const ref = useRef(null);
  const id = useId();
  const parte = max > min ? acotar((valor - min) / (max - min), 0, 1) : 0;
  const angulo = (-225 + parte * 270) * (Math.PI / 180);
  const ajustar = (v) => {
    const redondeado = Math.round(acotar(v, min, max) / paso) * paso;
    onCambio?.(Number(redondeado.toFixed(6)));
  };
  const alTeclado = (e) => {
    const grande = (max - min) / 10;
    const mapa = { ArrowUp: paso, ArrowRight: paso, ArrowDown: -paso, ArrowLeft: -paso, PageUp: grande, PageDown: -grande };
    if (e.key in mapa) ajustar(valor + mapa[e.key]);
    else if (e.key === 'Home') ajustar(min);
    else if (e.key === 'End') ajustar(max);
    else return;
    e.preventDefault();
  };
  const alArrastrar = (e) => {
    const svg = ref.current;
    if (!svg || (e.type === 'pointermove' && !e.buttons)) return;
    const caja = svg.getBoundingClientRect();
    let a = (Math.atan2(e.clientY - (caja.top + caja.height / 2), e.clientX - (caja.left + caja.width / 2)) * 180) / Math.PI;
    a = (a + 225 + 360) % 360;
    if (a > 270) a = a > 315 ? 0 : 270;
    ajustar(min + (a / 270) * (max - min));
  };
  return (
    <div
      className={unir('hud-perilla', className)}
      role="slider"
      tabIndex={0}
      aria-label={etiqueta}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={valor}
      aria-valuetext={formato(valor)}
      aria-describedby={id}
      onKeyDown={alTeclado}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); alArrastrar(e); }}
      onPointerMove={alArrastrar}
    >
      <svg ref={ref} width={tamano} height={tamano} viewBox="0 0 86 86" aria-hidden="true">
        <circle className="hud-perilla-marcas" cx="43" cy="43" r="40" strokeDasharray="1.5 4.5" />
        <circle className="hud-perilla-cuerpo" cx="43" cy="43" r="30" />
        <circle className="hud-perilla-tapa" cx="43" cy="43" r="22" />
        <line className="hud-perilla-aguja" x1="43" y1="43" x2={43 + 19 * Math.cos(angulo)} y2={43 + 19 * Math.sin(angulo)} />
        <circle className="hud-perilla-eje" cx="43" cy="43" r="3" />
      </svg>
      <span className="hud-perilla-valor" id={id}>
        {formato(valor)}
        <small> /{formato(max)}</small>
      </span>
    </div>
  );
}

/* ── 11: pestañas pastilla ────────────────────────────────────────────── */

/** Control segmentado. `opciones`: [{ valor, etiqueta, contador? }]. Flechas para moverse. */
export function HudPestanas({ opciones = [], valor, onCambio, etiqueta = 'Vista', className = '' }) {
  const lista = useRef(null);
  const alTeclado = (e) => {
    const i = opciones.findIndex((o) => o.valor === valor);
    const paso = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!paso || i < 0) return;
    e.preventDefault();
    const sig = opciones[(i + paso + opciones.length) % opciones.length];
    onCambio?.(sig.valor);
    lista.current?.querySelector(`[data-valor="${CSS.escape(String(sig.valor))}"]`)?.focus();
  };
  return (
    <div ref={lista} className={unir('hud-pestanas', className)} role="tablist" aria-label={etiqueta} onKeyDown={alTeclado}>
      {opciones.map((o) => {
        const elegida = o.valor === valor;
        return (
          <button key={o.valor} type="button" role="tab" data-valor={o.valor} aria-selected={elegida} tabIndex={elegida ? 0 : -1} className="hud-pestana" onClick={() => onCambio?.(o.valor)}>
            {o.etiqueta}
            {o.contador != null && <span className="hud-pestana-contador">{o.contador}</span>}
          </button>
        );
      })}
    </div>
  );
}

/* ── 12: cifra grande ─────────────────────────────────────────────────── */

/** Número grande en Obel Mono con un detalle chico apilado al lado. */
export function HudCifra({ rotulo, valor, detalle, destacada = false, className = '' }) {
  return (
    <div className={unir('hud-cifra', className)} data-destacada={destacada || undefined}>
      {rotulo && <span className="hud-cifra-rotulo">{rotulo}</span>}
      <span className="hud-cifra-numero">
        {valor}
        {detalle && <span className="hud-cifra-detalle">{detalle}</span>}
      </span>
    </div>
  );
}

/* ── 13: línea de tiempo ──────────────────────────────────────────────── */

/** `hitos`: [{ cuando, texto, estado: 'actual' | 'hecho' | 'pendiente', fecha? (ISO para <time>) }]. */
export function HudLineaTiempo({ hitos = [], className = '' }) {
  return (
    <ol className={unir('hud-linea-tiempo', className)}>
      {hitos.map((h, i) => (
        <li key={i} data-estado={h.estado || 'pendiente'}>
          <time dateTime={h.fecha}>{h.cuando}</time>
          <span>{h.texto}</span>
        </li>
      ))}
    </ol>
  );
}
