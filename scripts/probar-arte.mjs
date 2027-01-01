// Arte: cada app tiene su dibujo y su color (los de marca), las opciones se completan bien y React sale del servidor.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement as h } from 'react';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const m = await import('../arte/arte.js');
const r = await import('../react/index.js');
let mal = 0;
const ok = (cond, texto) => {
  if (!cond) { mal++; console.log('MAL', texto); }
};

// Una fuente para los colores: marca/apps/colores.json.
const colores = JSON.parse(readFileSync(join(raiz, 'marca', 'apps', 'colores.json'), 'utf8'));
for (const [app, c] of Object.entries(colores)) {
  if (app.startsWith('$')) continue;
  ok(m.ARTE_POR_APP[app]?.desde === c.desde && m.ARTE_POR_APP[app]?.hasta === c.hasta, `${app}: los colores son los de colores.json`);
}
for (const app of r.APPS_CON_ICONO) ok(app in m.ARTE_POR_APP, `${app}: tiene arte`);
const usados = Object.values(m.ARTE_POR_APP).map((a) => a.tipo);
ok(new Set(usados).size === usados.length, 'cada app tiene un dibujo distinto');
ok(m.TIPOS_ARTE.every((t) => usados.includes(t) && m.ROTULOS_ARTE[t]), 'todos los dibujos se usan y tienen nombre');

ok(m.resolverArte().tipo === 'ondas' && m.resolverArte({ app: 'nada' }).tipo === 'ondas', 'sin app, el de Bling');
ok(m.resolverArte({ app: 'jobs', tipo: 'agua' }).tipo === 'agua', 'el tipo manda sobre la app');
ok(m.resolverArte({ app: 'jobs', tipo: 'raro' }).tipo === 'deriva', 'tipo desconocido: el de la app');
ok(m.resolverArte({ app: 'jobs', desde: 'red;x' }).desde === '#3b82f6', 'sólo se aceptan colores #rrggbb');
ok(m.resolverArte({ desde: '#112233' }).hasta === '#112233', 'con un solo color, se usa para los dos');

// El texto se lee sobre la base de cada app, en los dos modos (4,5:1 o más).
const luz = (css) => {
  const [a, b, c] = css.match(/\d+/g).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * a + 0.7152 * b + 0.0722 * c;
};
for (const app of Object.keys(m.ARTE_POR_APP)) {
  ok(1.05 / (luz(m.baseArte({ app })) + 0.05) > 12, `${app}: blanco sobre la base oscura`);
  ok((luz(m.baseArte({ app, modo: 'claro' })) + 0.05) / 0.056 > 12, `${app}: negro sobre la base clara`);
}

// Es un adorno: sin ResizeObserver ni canvas no rompe la página.
{
  const nodo = () => ({ dataset: {}, style: { setProperty() {} }, classList: { add() {} }, setAttribute() {}, prepend() {}, remove() {}, clientWidth: 300, clientHeight: 200, getContext: () => null });
  globalThis.document = { createElement: nodo };
  globalThis.window = {};
  try {
    const arte = m.montarArte(nodo(), { app: 'jobs' });
    arte.actualizar({ modo: 'claro' });
    arte.destruir();
  } catch (e) {
    ok(false, `montarArte sin soporte del navegador: ${e.message}`);
  }
  delete globalThis.document;
  delete globalThis.window;
}

const html = renderToStaticMarkup(h(r.Arte, { app: 'pay', como: 'section', className: 'arte-portada', encender: true, id: 'x' }, 'Hola'));
ok(html.startsWith('<section id="x" class="arte arte-portada"') && html.includes('data-modo="oscuro"') && html.includes('data-encender') && html.includes('--arte-base:rgb('), `<Arte> en el servidor (${html})`);
const tiras = renderToStaticMarkup(h(r.TirasApps, { apps: ['jobs', 'nada', 'chat'], actual: 'chat', href: (a) => `/${a}` }));
ok((tiras.match(/<a /g) || []).length === 2 && tiras.includes('href="/jobs"'), '<TirasApps>: un enlace por app conocida');
ok((tiras.match(/aria-current="true"/g) || []).length === 1, '<TirasApps>: una sola actual');

const det = renderToStaticMarkup(h(r.ArteDetalle, { app: 'chat', lado: 'abajo' }));
ok(det.startsWith('<span aria-hidden="true" class="arte arte-detalle" data-lado="abajo"'), `<ArteDetalle> en el servidor (${det})`);

if (mal) { console.log(`arte: ${mal} fallas`); process.exit(1); }
console.log(`arte: ok (${m.TIPOS_ARTE.length} dibujos)`);
