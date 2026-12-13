// Íconos de las apps: SVG fuente, archivo generado al día y <IconoApp>.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement as h } from 'react';
import { moduloIconosApps } from './iconos-apps.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const r = await import('../react/index.js');
let mal = 0;
const ok = (cond, texto) => {
  if (!cond) { mal++; console.log('MAL', texto); }
};

// Fuente: un SVG por app de apps.json, 24×24 y sin colores fijos fuera de las máscaras.
const carpeta = join(raiz, 'marca', 'apps');
const lista = Object.keys(JSON.parse(readFileSync(join(carpeta, 'apps.json'), 'utf8'))).filter((k) => !k.startsWith('$'));
const svgs = readdirSync(carpeta).filter((n) => n.endsWith('.svg')).map((n) => n.slice(0, -4));
ok(JSON.stringify([...svgs].sort()) === JSON.stringify([...lista].sort()), `apps.json (${lista}) y los SVG (${svgs}) coinciden`);
for (const app of lista) {
  const svg = readFileSync(join(carpeta, `${app}.svg`), 'utf8');
  ok(/<svg[^>]*viewBox="0 0 24 24"/.test(svg), `${app}: viewBox 0 0 24 24`);
  ok(!/<script|\son[a-z]+=|href=|<image|<foreignObject/i.test(svg), `${app}: sin scripts, eventos, enlaces ni imágenes`);
  const sinMascaras = svg.replace(/<mask[\s\S]*?<\/mask>/g, '');
  const colores = [...sinMascaras.matchAll(/(?:fill|stroke)="([^"]+)"/g)].map((m) => m[1]).filter((c) => !['currentColor', 'none'].includes(c));
  ok(colores.length === 0, `${app}: sólo currentColor fuera de las máscaras (aparece ${colores})`);
}

// Colores del ícono móvil: apps conocidas, sin repetir, y el blanco se lee (3:1) en las dos puntas.
const { coloresApps, svgsMovil } = await import('./icono-movil.mjs');
const colores = coloresApps();
const luz = (hex) => {
  const [r1, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r1 + 0.7152 * g + 0.0722 * b;
};
for (const [app, { desde, hasta }] of Object.entries(colores)) {
  ok(lista.includes(app), `colores.json: ${app} está en apps.json`);
  for (const c of [desde, hasta]) ok(/^#[0-9a-f]{6}$/.test(c) && 1.05 / (luz(c) + 0.05) >= 3, `${app}: el blanco se lee sobre ${c}`);
}
ok(new Set(Object.values(colores).map((c) => c.desde)).size === Object.keys(colores).length, 'colores.json: no se repiten');
const movil = svgsMovil(readFileSync(join(carpeta, 'chat.svg'), 'utf8'), colores.chat);
ok(Object.keys(movil).length === 4 && !Object.values(movil).some((s) => s.includes('currentColor')), 'ícono móvil: cuatro archivos, sin currentColor');

// El archivo generado está al día con los SVG (si falla: npm run marca).
ok(readFileSync(join(raiz, 'react-src', 'iconosApps.js'), 'utf8') === moduloIconosApps(raiz), 'react-src/iconosApps.js al día (correr npm run marca)');

// Lista exportada y tipos.
ok(JSON.stringify(r.APPS_CON_ICONO) === JSON.stringify(lista), 'APPS_CON_ICONO sigue a apps.json');
const tipos = readFileSync(join(raiz, 'react', 'index.d.ts'), 'utf8').match(/type AppConIcono = ([^;]+);/)?.[1] ?? '';
ok(lista.every((a) => tipos.includes(`'${a}'`)) && (tipos.match(/'/g) || []).length === lista.length * 2, `AppConIcono en index.d.ts lista las mismas apps (${tipos})`);

// <IconoApp>: tamaño, accesibilidad y colores.
for (const app of lista) {
  const html = renderToStaticMarkup(h(r.IconoApp, { app, tam: 20 }));
  ok(html.startsWith('<svg') && /viewBox="0 0 24 24"/.test(html), `${app}: dibuja un svg`);
  ok(/width="20"/.test(html) && /height="20"/.test(html), `${app}: respeta tam`);
  ok(/aria-hidden="true"/.test(html) && !/role="img"/.test(html) && !/<title>/.test(html), `${app}: sin título es decorativo`);
  ok(!html.includes('%ID%'), `${app}: no quedan marcas de id sin reemplazar`);
  const conTitulo = renderToStaticMarkup(h(r.IconoApp, { app, titulo: 'Abrir <app> & "más"' }));
  ok(/role="img"/.test(conTitulo) && !/aria-hidden/.test(conTitulo), `${app}: con título es una imagen`);
  ok(conTitulo.includes('<title>Abrir &lt;app&gt; &amp; &quot;más&quot;</title>'), `${app}: el título va escapado`);
  ok(/width="24"/.test(conTitulo), `${app}: 24 px por defecto`);
}

// Dos copias del mismo ícono no comparten máscara, y cada url(#…) apunta a su propio svg.
const doble = renderToStaticMarkup(h('div', null, h(r.IconoApp, { app: 'cloud' }), h(r.IconoApp, { app: 'cloud' }), h(r.IconoApp, { app: 'jobs' })));
const ids = [...doble.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
ok(ids.length === 3 && new Set(ids).size === 3, `ids únicos con copias repetidas (${ids})`);
for (const svg of doble.match(/<svg[\s\S]*?<\/svg>/g)) {
  const propios = new Set([...svg.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, ref] of svg.matchAll(/url\(#([^)]+)\)/g)) ok(propios.has(ref), `url(#${ref}) apunta a una máscara del mismo svg`);
}

// Una app sin ícono no rompe: no dibuja nada.
ok(renderToStaticMarkup(h(r.IconoApp, { app: 'no-existe' })) === '', 'app sin ícono → nada');

// Una app que usa sólo <Logo> no carga los íconos en su bundle.
const { build } = await import('esbuild');
const soloLogo = await build({
  stdin: { contents: "import { Logo } from './react/index.js'; console.log(Logo);", resolveDir: raiz, loader: 'js' },
  bundle: true,
  format: 'esm',
  write: false,
  external: ['react', 'react/jsx-runtime'],
  logLevel: 'silent',
});
const salida = soloLogo.outputFiles[0].text;
ok(!salida.includes('%ID%') && !salida.includes('Bling Contable'), 'los íconos se descartan del bundle si no se usan');

console.log(mal ? `iconos: ${mal} fallas` : `iconos: ok (${lista.length} apps)`);
process.exit(mal ? 1 : 0);
