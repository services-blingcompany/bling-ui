/**
 * Temas de Bling en JavaScript: la misma lista que css/tema.css y una sola
 * forma de aplicarlos y recordarlos en todas las apps.
 *
 *   import { aplicarTema, temaGuardado, guardarTema } from '@blingcompany/bling-ui/tema';
 *   aplicarTema(temaGuardado() ?? 'light');
 *
 * El tema se aplica como clase en <html> (lo que lee css/tema.css) y se guarda
 * en una cookie `bling-theme` para todo `.bling.uy` (así www, dashboard, jobs e
 * internal muestran el mismo) y en localStorage['bling-theme'] de respaldo.
 * Ojo: localStorage es por subdominio, no se comparte entre apps.
 */

/** Los 7 temas oficiales, en el orden en que se muestran. */
export const TEMAS = [
  { id: 'light', nombre: 'Claro', detalle: 'Fondo blanco, ideal de día', claro: true, muestra: { fondo: '#f8f9fa', superficie: '#ffffff', acento: '#3b82f6', texto: '#0b0c0d' } },
  { id: 'dark', nombre: 'Oscuro', detalle: 'Gris oscuro, descansa la vista', claro: false, muestra: { fondo: '#0a0b0d', superficie: '#111317', acento: '#4d7fe0', texto: '#ffffff' } },
  { id: 'amoled', nombre: 'AMOLED', detalle: 'Negro puro, ahorra batería', claro: false, muestra: { fondo: '#000000', superficie: '#0a0a0a', acento: '#4d7fe0', texto: '#ffffff' } },
  { id: 'corporate', nombre: 'Corporate', detalle: 'Oscuro cálido con verde esmeralda', claro: false, muestra: { fondo: '#0c0d0f', superficie: '#151618', acento: '#10b981', texto: '#ffffff' } },
  { id: 'horizon', nombre: 'Horizon', detalle: 'El de la web de Bling', claro: false, muestra: { fondo: '#020305', superficie: '#05080f', acento: '#4a5a74', texto: '#ffffff' } },
  { id: 'daltonico', nombre: 'Daltónico', detalle: 'Colores seguros para daltonismo', claro: false, muestra: { fondo: '#0a1628', superficie: '#0f1f38', acento: '#0077bb', texto: '#ffffff' } },
  { id: 'hud', nombre: 'Naranja HUD', detalle: 'Negro con naranja, líneas finas', claro: false, muestra: { fondo: '#0b0b0c', superficie: '#141416', acento: '#ff6a1a', texto: '#f1eee9' } },
];

export const IDS_TEMAS = TEMAS.map((t) => t.id);
export const CLAVE_GUARDADO = 'bling-theme';

/** Normaliza un valor guardado (incluye 'black', el nombre viejo de AMOLED). */
export function normalizarTema(valor) {
  if (!valor) return null;
  if (valor === 'black') return 'amoled';
  if (valor === 'system' || IDS_TEMAS.includes(valor)) return valor;
  return null;
}

/** 'system' → 'light' o 'dark' según el equipo. */
export function resolverTema(tema) {
  if (tema !== 'system') return tema;
  const oscuro = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  return oscuro ? 'dark' : 'light';
}

export const esTemaClaro = (tema) => TEMAS.find((t) => t.id === resolverTema(tema))?.claro ?? false;

/** Pone la clase del tema en <html> (y color-scheme para los controles nativos). */
export function aplicarTema(tema, html = typeof document !== 'undefined' ? document.documentElement : null) {
  if (!html) return;
  const resuelto = resolverTema(normalizarTema(tema) ?? 'light');
  html.classList.remove('black', ...IDS_TEMAS);
  html.classList.add(resuelto);
  html.style.colorScheme = esTemaClaro(resuelto) ? 'light' : 'dark';
}

/** Dominio de la cookie compartida: `.bling.uy` en producción; en local, ninguno (sólo ese host). */
export function dominioCompartido(host = typeof location !== 'undefined' ? location.hostname : '') {
  return host === 'bling.uy' || host.endsWith('.bling.uy') ? '.bling.uy' : '';
}

function leerCookie() {
  try {
    const m = document.cookie.match(/(?:^|;\s*)bling-theme=([^;]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  } catch {
    return null;
  }
}

/** El tema elegido: primero la cookie compartida, después el localStorage de esta app. */
export function temaGuardado() {
  const deCookie = normalizarTema(leerCookie());
  if (deCookie) return deCookie;
  try {
    return normalizarTema(localStorage.getItem(CLAVE_GUARDADO));
  } catch {
    return null;
  }
}

/** Lo guarda para todas las apps de Bling (cookie de un año) y en esta (localStorage). */
export function guardarTema(tema) {
  const valor = normalizarTema(tema);
  if (!valor) return;
  try {
    const dominio = dominioCompartido();
    const seguro = typeof location !== 'undefined' && location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${CLAVE_GUARDADO}=${valor}; Path=/; Max-Age=31536000; SameSite=Lax${dominio ? `; Domain=${dominio}` : ''}${seguro}`;
  } catch {
    /* sin cookies */
  }
  try {
    localStorage.setItem(CLAVE_GUARDADO, valor);
  } catch {
    /* sin almacenamiento: sólo esta pestaña */
  }
}

/**
 * Script para el <head>, ANTES de que pinte la página: aplica el tema guardado
 * (cookie compartida o localStorage) y evita el destello del tema equivocado.
 *   <script dangerouslySetInnerHTML={{ __html: scriptTemaInicial('light') }} />
 */
export function scriptTemaInicial(porDefecto = 'light') {
  return `(function(){try{var t=null,m=document.cookie.match(/(?:^|; *)${CLAVE_GUARDADO}=([^;]+)/);if(m)t=decodeURIComponent(m[1]);if(!t)t=localStorage.getItem('${CLAVE_GUARDADO}');if(t==='black')t='amoled';var ids=${JSON.stringify(IDS_TEMAS)};if(t!=='system'&&ids.indexOf(t)<0)t=null;t=t||'${porDefecto}';if(t==='system')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';var h=document.documentElement;ids.forEach(function(i){h.classList.remove(i)});h.classList.add(t);h.style.colorScheme=t==='light'?'light':'dark';}catch(e){}})();`;
}

/** Tipo del mensaje con el que una app le pasa el tema a un marco suyo (el minichat). */
export const MENSAJE_TEMA = 'bling-tema';

/** ¿El origen es de Bling (https://bling.uy o un subdominio) o esta misma página? */
export function origenDeBling(origen) {
  if (typeof location !== 'undefined' && origen === location.origin) return true;
  return /^https:\/\/([a-z0-9-]+\.)*bling\.uy$/.test(origen || '');
}

/**
 * Le pasa el tema a un marco de otra app de Bling (p. ej. chat.bling.uy en el
 * panel de Contable), que lo aplica con `escucharTema`.
 *   enviarTema(iframe.contentWindow, 'dark');
 */
export function enviarTema(ventana, tema, origen = '*') {
  const valor = normalizarTema(tema);
  if (!ventana || !valor) return;
  try {
    ventana.postMessage({ tipo: MENSAJE_TEMA, tema: valor }, origen);
  } catch {
    /* marco cerrado */
  }
}

/**
 * Avisa cuando otra pestaña u otra app de Bling cambió el tema, para aplicarlo
 * sin recargar. Mira la cookie compartida (al instante donde existe
 * cookieStore; si no, al volver a la pestaña), el localStorage de otras
 * pestañas de esta app y los mensajes `enviarTema` de una app de Bling que
 * contiene a esta en un marco. Devuelve la función para dejar de escuchar.
 *   useEffect(() => escucharTema((t) => { setTema(t); aplicarTema(t); }), []);
 */
export function escucharTema(alCambiar) {
  if (typeof window === 'undefined') return () => {};
  let ultimo = temaGuardado();
  const avisar = (tema) => {
    const valor = normalizarTema(tema);
    if (!valor || valor === ultimo) return;
    ultimo = valor;
    alCambiar(valor);
  };
  const releer = () => {
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
    avisar(temaGuardado());
  };
  const alGuardar = (e) => {
    if (e.key === CLAVE_GUARDADO) avisar(e.newValue);
  };
  const alMensaje = (e) => {
    if (e.data?.tipo !== MENSAJE_TEMA || !origenDeBling(e.origin)) return;
    const valor = normalizarTema(e.data.tema);
    if (!valor) return;
    // Queda guardado en este navegador también (la cookie es la misma en .bling.uy).
    if (valor !== temaGuardado()) guardarTema(valor);
    avisar(valor);
  };
  const alCambiarCookie = (e) => {
    const cambio = [...(e.changed || []), ...(e.deleted || [])].some((c) => c.name === CLAVE_GUARDADO);
    if (cambio) avisar(temaGuardado());
  };
  const tienda = window.cookieStore;
  document.addEventListener('visibilitychange', releer);
  window.addEventListener('focus', releer);
  window.addEventListener('storage', alGuardar);
  window.addEventListener('message', alMensaje);
  tienda?.addEventListener?.('change', alCambiarCookie);
  return () => {
    document.removeEventListener('visibilitychange', releer);
    window.removeEventListener('focus', releer);
    window.removeEventListener('storage', alGuardar);
    window.removeEventListener('message', alMensaje);
    tienda?.removeEventListener?.('change', alCambiarCookie);
  };
}
