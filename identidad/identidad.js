/**
 * Identidad de una cuenta de Bling, sin React: los tipos de verificado, sus
 * insignias (SVG) y la afiliación a una empresa con plan de equipo.
 *
 *   import { tipoVerificado, insigniaSVG, ROTULOS_VERIFICADO } from '@blingcompany/bling-ui/identidad';
 *
 * Lo usan el componente <Identidad> de `@blingcompany/bling-ui/react`, las
 * apps que arman HTML a mano y bling-app (React Native, con react-native-svg,
 * a partir de INSIGNIAS).
 *
 * El backend manda `verificado` ya resuelto ('persona' | 'premium' | 'empresa'
 * | 'oficial' | null). tipoVerificado() hace la misma cuenta a partir del rol,
 * para las respuestas viejas que sólo traen `role`.
 */

/** Del menos al más: el orden en que se listan. */
export const TIPOS_VERIFICADO = ['persona', 'premium', 'empresa', 'oficial'];

export const ROTULOS_VERIFICADO = {
  persona: 'Identidad verificada',
  premium: 'Cuenta Premium verificada',
  empresa: 'Empresa verificada',
  oficial: 'Cuenta oficial de Bling',
};

/* Tilde común a las cuatro: trazo redondo, centrado en la caja de 24. */
const TILDE = 'M8.2 12.4l2.6 2.6 5-5.2';

/*
 * Cada tipo tiene forma y color propios, así se distinguen también sin color
 * (tema daltónico). Relleno en degradado, de arriba a la izquierda (desde) a
 * abajo a la derecha (hasta), sin borde. Colores fijos en los seis temas
 * (--verificado-<tipo>-desde/-medio/-hasta/-tilde en css/tokens.css); el valor
 * después de la coma es el respaldo si la app no cargó el CSS de bling-ui, y
 * los *Respaldo en hex son para donde no hay CSS (React Native).
 */
export const INSIGNIAS = {
  // Roseta de 8 puntas.
  persona: {
    forma: 'M15.52 3.50A4.1 4.1 0 0 1 20.50 8.48A4.1 4.1 0 0 1 20.50 15.52A4.1 4.1 0 0 1 15.52 20.50A4.1 4.1 0 0 1 8.48 20.50A4.1 4.1 0 0 1 3.50 15.52A4.1 4.1 0 0 1 3.50 8.48A4.1 4.1 0 0 1 8.48 3.50A4.1 4.1 0 0 1 15.52 3.50Z',
    desde: 'var(--verificado-persona-desde, #7ab8f2)',
    medio: 'var(--verificado-persona-medio, #3f8ae0)',
    hasta: 'var(--verificado-persona-hasta, #2363c4)',
    desdeRespaldo: '#7ab8f2',
    medioRespaldo: '#3f8ae0',
    hastaRespaldo: '#2363c4',
    fondo: 'var(--verificado-persona-medio, #3f8ae0)',
    fondoRespaldo: '#3f8ae0',
    tilde: 'var(--verificado-persona-tilde, #ffffff)',
    tildeRespaldo: '#ffffff',
  },
  // Roseta de 12 puntas, más fina.
  premium: {
    forma: 'M14.43 2.92A2.7 2.7 0 0 1 18.65 5.35A2.7 2.7 0 0 1 21.08 9.57A2.7 2.7 0 0 1 21.08 14.43A2.7 2.7 0 0 1 18.65 18.65A2.7 2.7 0 0 1 14.43 21.08A2.7 2.7 0 0 1 9.57 21.08A2.7 2.7 0 0 1 5.35 18.65A2.7 2.7 0 0 1 2.92 14.43A2.7 2.7 0 0 1 2.92 9.57A2.7 2.7 0 0 1 5.35 5.35A2.7 2.7 0 0 1 9.57 2.92A2.7 2.7 0 0 1 14.43 2.92Z',
    desde: 'var(--verificado-premium-desde, #a56ab4)',
    medio: 'var(--verificado-premium-medio, #6d3f8d)',
    hasta: 'var(--verificado-premium-hasta, #3b2b6a)',
    desdeRespaldo: '#a56ab4',
    medioRespaldo: '#6d3f8d',
    hastaRespaldo: '#3b2b6a',
    fondo: 'var(--verificado-premium-medio, #6d3f8d)',
    fondoRespaldo: '#6d3f8d',
    tilde: 'var(--verificado-premium-tilde, #ffffff)',
    tildeRespaldo: '#ffffff',
  },
  // Cuadrado redondeado (la forma de las organizaciones), dorado (paleta Gold).
  empresa: {
    forma: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z',
    desde: 'var(--verificado-empresa-desde, #f6e7b8)',
    medio: 'var(--verificado-empresa-medio, #ddb866)',
    hasta: 'var(--verificado-empresa-hasta, #a87b2c)',
    desdeRespaldo: '#f6e7b8',
    medioRespaldo: '#ddb866',
    hastaRespaldo: '#a87b2c',
    fondo: 'var(--verificado-empresa-medio, #ddb866)',
    fondoRespaldo: '#ddb866',
    tilde: 'var(--verificado-empresa-tilde, #ffffff)',
    tildeRespaldo: '#ffffff',
  },
  // Escudo, grafito.
  oficial: {
    forma: 'M12 2.2l7.6 2.9a1.4 1.4 0 0 1 .9 1.3v5.1c0 4.8-3.3 8.7-8.1 10.3a1.3 1.3 0 0 1-.8 0C6.8 20.2 3.5 16.3 3.5 11.5V6.4a1.4 1.4 0 0 1 .9-1.3Z',
    desde: 'var(--verificado-oficial-desde, #a9adb2)',
    medio: 'var(--verificado-oficial-medio, #6b7076)',
    hasta: 'var(--verificado-oficial-hasta, #3a3e43)',
    desdeRespaldo: '#a9adb2',
    medioRespaldo: '#6b7076',
    hastaRespaldo: '#3a3e43',
    fondo: 'var(--verificado-oficial-medio, #6b7076)',
    fondoRespaldo: '#6b7076',
    tilde: 'var(--verificado-oficial-tilde, #ffffff)',
    tildeRespaldo: '#ffffff',
  },
};
export const TILDE_INSIGNIA = TILDE;

const ROLES = {
  USER_PERSONAL_VERIFIED: 'persona',
  USER_PERSONAL_APPROVED: 'persona',
  USER_PERSONAL_PREMIUM: 'premium',
  USER_BUSINESS_VERIFIED: 'empresa',
  USER_BUSINESS_APPROVED: 'empresa',
  USER_BUSINESS_PREMIUM: 'empresa',
  USER_ADMIN: 'oficial',
  USER_STAFF_SUPERVISOR: 'oficial',
  USER_STAFF_MODERATOR: 'oficial',
  USER_STAFF_CONTRIBUTOR: 'oficial',
};

/**
 * Tipo de verificado a partir del rol (y del tipo de cuenta, para el staff).
 * Lo mismo que app/services/identidad.py del backend. `is_verified` (correo
 * confirmado) NO cuenta: lo tienen todas las cuentas que entran.
 */
export function tipoVerificado(rol, tipoCuenta) {
  const r = String(rol ?? '').toUpperCase();
  if (ROLES[r]) return ROLES[r];
  if (String(tipoCuenta ?? '').toUpperCase() === 'STAFF') return 'oficial';
  return null;
}

/** El valor tal como llega del backend, o null si no es uno conocido. */
export function normalizarVerificado(valor) {
  return TIPOS_VERIFICADO.includes(valor) ? valor : null;
}

/** Afiliación válida: necesita nombre; el logo es opcional (van las iniciales). */
export function normalizarAfiliacion(empresa) {
  if (!empresa || typeof empresa !== 'object') return null;
  const nombre = String(empresa.nombre ?? '').trim();
  if (!nombre) return null;
  return {
    nombre,
    logo: empresa.logo || null,
    alias: empresa.alias || null,
    href: empresa.href || null,
  };
}

export function inicialesDe(texto) {
  const partes = String(texto ?? '').trim().split(/\s+/).filter(Boolean);
  return ((partes[0]?.[0] ?? '') + (partes.length > 1 ? partes[partes.length - 1][0] : '')).toUpperCase() || '?';
}

const escapar = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

let secuencia = 0;

/** La insignia como texto SVG, para HTML armado a mano. */
export function insigniaSVG(tipo, { tam = 16, titulo } = {}) {
  const t = normalizarVerificado(tipo);
  if (!t) return '';
  const i = INSIGNIAS[t];
  const rotulo = escapar(titulo ?? ROTULOS_VERIFICADO[t]);
  const id = `verificado-${t}-${++secuencia}`;
  return (
    `<svg class="verificado verificado-${t}" viewBox="0 0 24 24" width="${tam}" height="${tam}" role="img" aria-label="${rotulo}">` +
    `<title>${rotulo}</title>` +
    `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:${i.desde}"/><stop offset="0.5" style="stop-color:${i.medio}"/><stop offset="1" style="stop-color:${i.hasta}"/></linearGradient></defs>` +
    `<path d="${i.forma}" fill="url(#${id})" style="stroke:none"/>` +
    `<path d="${TILDE}" fill="none" style="stroke:${i.tilde}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
    `</svg>`
  );
}
