// Identidad: tipos de verificado desde el rol, insignias y afiliación.
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement as h } from 'react';

const m = await import('../identidad/identidad.js');
const r = await import('../react/index.js');
let mal = 0;
const igual = (a, b, texto) => {
  if (a !== b) { mal++; console.log('MAL', texto, JSON.stringify(a), '≠', JSON.stringify(b)); }
};

// Igual que app/services/identidad.py del backend.
const ROLES = [
  ['USER_PERSONAL_BASIC', 'PERSONA', null],
  ['USER_PERSONAL_VERIFIED', 'PERSONA', 'persona'],
  ['USER_PERSONAL_APPROVED', 'PERSONA', 'persona'],
  ['USER_PERSONAL_PREMIUM', 'PERSONA', 'premium'],
  ['USER_BUSINESS_BASIC', 'EMPRESA', null],
  ['USER_BUSINESS_VERIFIED', 'EMPRESA', 'empresa'],
  ['USER_BUSINESS_APPROVED', 'EMPRESA', 'empresa'],
  ['USER_BUSINESS_PREMIUM', 'EMPRESA', 'empresa'],
  ['USER_STAFF_MODERATOR', 'STAFF', 'oficial'],
  ['GENERAL', 'STAFF', 'oficial'],
  ['GENERAL', 'PERSONA', null],
  [null, null, null],
  ['user_personal_verified', null, 'persona'],
];
for (const [rol, cuenta, esperado] of ROLES) igual(m.tipoVerificado(rol, cuenta), esperado, `tipoVerificado(${rol}, ${cuenta})`);

for (const t of m.TIPOS_VERIFICADO) {
  igual(typeof m.INSIGNIAS[t]?.forma, 'string', `forma de ${t}`);
  igual(/^#[0-9a-f]{6}$/i.test(m.INSIGNIAS[t].fondoRespaldo), true, `respaldo hex de ${t}`);
  igual(m.insigniaSVG(t).includes(`aria-label="${m.ROTULOS_VERIFICADO[t]}"`), true, `insigniaSVG(${t}) con rótulo`);
}
igual(m.normalizarVerificado('dorado'), null, 'tipo desconocido');
igual(m.insigniaSVG(null), '', 'sin tipo no hay insignia');
igual(m.insigniaSVG('persona', { titulo: '<b>' }).includes('&lt;b&gt;'), true, 'el título se escapa');
igual(m.normalizarAfiliacion({ nombre: '  ' }), null, 'afiliación sin nombre');
igual(m.normalizarAfiliacion({ nombre: 'Estudio' })?.logo, null, 'afiliación sin logo');
igual(m.inicialesDe('Lucía Fernández'), 'LF', 'iniciales');
igual(m.inicialesDe(''), '?', 'iniciales vacías');

// React
const html = renderToStaticMarkup(
  h(r.Identidad, { nombre: 'Lucía', apellido: 'Fernández', alias: 'luciaf', descripcion: 'Contadora', verificado: 'persona', empresa: { nombre: 'Estudio R', logo: 'x.png', href: '/e' }, href: '/u' }),
);
igual(html.startsWith('<a class="identidad identidad-md" href="/u"'), true, 'Identidad con href es un enlace');
igual((html.match(/<a /g) || []).length, 1, 'sin enlaces anidados');
igual(html.includes('Lucía Fernández'), true, 'nombre y apellido');
igual(html.includes('@luciaf · Contadora'), true, 'alias y descripción');
igual(html.includes('verificado-persona'), true, 'insignia');
igual(html.includes('Integrante de Estudio R'), true, 'afiliación');
const sinNada = renderToStaticMarkup(h(r.Identidad, { nombre: 'Ana', verificado: 'raro' }));
igual(sinNada.includes('verificado'), false, 'tipo desconocido no muestra insignia');
igual(sinNada.includes('afiliacion'), false, 'sin empresa no muestra logo');
igual(renderToStaticMarkup(h(r.Identidad, { nombre: 'X', verificado: 'empresa' })).includes('identidad-foto-cuadrada'), true, 'empresa con foto cuadrada');

if (mal) { console.log(`identidad: ${mal} fallas`); process.exit(1); }
console.log('identidad: OK');
