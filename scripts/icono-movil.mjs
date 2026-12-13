#!/usr/bin/env node
/**
 * Genera los íconos de una app móvil (Expo / Android) con el estilo de la suite:
 * un color por app en degradé suave y el dibujo en trazo blanco.
 *
 *   npm run marca:movil -- chat ../mi-app/assets
 *   npm run marca:movil -- ruta/al/dibujo.svg ../mi-app/assets "#16958a" "#0b6b66"
 *
 * Con el nombre de una app usa marca/apps/<app>.svg y sus colores de
 * marca/apps/colores.json. Con un SVG propio (24×24, en currentColor, para apps
 * que no van en este repo) hay que pasar los dos colores.
 *
 * Salida (1024 px): icon.png, android-icon-foreground.png,
 * android-icon-background.png y android-icon-monochrome.png.
 */
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');

/** Lado del dibujo en el lienzo adaptable de 108: Android sólo asegura el círculo de 66. */
const LADO = { contable: 64 };
const LADO_COMUN = 54;

export const coloresApps = () =>
  Object.fromEntries(Object.entries(JSON.parse(readFileSync(join(raiz, 'marca', 'apps', 'colores.json'), 'utf8'))).filter(([k]) => !k.startsWith('$')));

/** Los cuatro SVG del ícono, sobre un lienzo de 108×108. */
export function svgsMovil(dibujo, { desde, hasta }, lado = LADO_COMUN) {
  const cuerpo = dibujo.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replaceAll('currentColor', '#ffffff');
  const svg = (contenido) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108">${contenido}</svg>`;
  const trazo = (l) => `<g transform="translate(${(108 - l) / 2} ${(108 - l) / 2}) scale(${l / 24})">${cuerpo}</g>`;
  const fondo = (a, b) =>
    `<defs><linearGradient id="fondo" gradientUnits="userSpaceOnUse" x1="${a}" y1="${a}" x2="${b}" y2="${b}"><stop offset="0" stop-color="${desde}"/><stop offset="1" stop-color="${hasta}"/></linearGradient></defs><rect width="108" height="108" fill="url(#fondo)"/>`;
  return {
    // Cuadrado entero: el redondeo lo pone la tienda o el sistema.
    'icon.png': svg(fondo(0, 108) + trazo(lado * 1.4)),
    'android-icon-foreground.png': svg(trazo(lado)),
    // Android muestra sólo el centro (72 de 108): el degradé se reparte ahí.
    'android-icon-background.png': svg(fondo(18, 90)),
    // Android lo tiñe con el color del tema del celular.
    'android-icon-monochrome.png': svg(trazo(lado)),
  };
}

function principal([app, destino, desde, hasta]) {
  const propio = app?.endsWith('.svg');
  const colores = propio ? desde && hasta && { desde, hasta } : coloresApps()[app];
  if (!app || !destino || !colores) {
    console.error(`Uso: npm run marca:movil -- <app|dibujo.svg> <carpeta> [desde hasta]\nApps con color: ${Object.keys(coloresApps()).join(', ')}`);
    process.exit(1);
  }
  const dibujo = readFileSync(propio ? app : join(raiz, 'marca', 'apps', `${app}.svg`), 'utf8');
  mkdirSync(destino, { recursive: true });
  const svgs = svgsMovil(dibujo, colores, propio ? undefined : LADO[app]);
  for (const [nombre, svg] of Object.entries(svgs)) {
    writeFileSync(join(destino, nombre), new Resvg(svg, { fitTo: { mode: 'width', value: 1024 } }).render().asPng());
  }
  console.log(`Ícono móvil de ${app}: ${Object.keys(svgs).length} archivos en ${resolve(destino)}.`);
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) principal(process.argv.slice(2));
