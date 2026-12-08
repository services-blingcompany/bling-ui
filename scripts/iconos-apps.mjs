/**
 * Arma react-src/iconosApps.js desde marca/apps/ (apps.json + un SVG por app).
 * Lo usan scripts/generar-marca.mjs, que lo escribe, y scripts/probar-iconos.mjs,
 * que comprueba que el archivo generado esté al día con los SVG.
 *
 * Los id de las máscaras pasan a llevar ID_ICONO adelante: <IconoApp> lo cambia
 * por un id único por copia, así dos íconos iguales en la misma página no
 * comparten la máscara.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const ID_ICONO = '%ID%';

export function moduloIconosApps(raiz) {
  const carpeta = join(raiz, 'marca', 'apps');
  const lista = JSON.parse(readFileSync(join(carpeta, 'apps.json'), 'utf8'));
  const iconos = {};
  for (const [app, nombre] of Object.entries(lista)) {
    if (app.startsWith('$')) continue;
    const svg = readFileSync(join(carpeta, `${app}.svg`), 'utf8');
    const viewBox = svg.match(/<svg[^>]*\bviewBox="([^"]+)"/)[1];
    let cuerpo = svg
      .replace(/<\?xml[^>]*>/, '')
      .replace(/^[\s\S]*?<svg[^>]*>/, '')
      .replace(/<\/svg>\s*$/, '')
      .replace(/>\s+</g, '><')
      .trim();
    const ids = [...cuerpo.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    ids.forEach((id, i) => {
      cuerpo = cuerpo.replaceAll(`id="${id}"`, `id="${ID_ICONO}-${i}"`).replaceAll(`url(#${id})`, `url(#${ID_ICONO}-${i})`);
    });
    iconos[app] = { nombre, viewBox, cuerpo };
  }
  return (
    '// Generado por scripts/generar-marca.mjs desde marca/apps/. No editar a mano.\n' +
    `export const ID_ICONO = ${JSON.stringify(ID_ICONO)};\n` +
    '// Lista literal (no Object.keys): así el bundler descarta los íconos en las apps que no los usan.\n' +
    `export const APPS_CON_ICONO = ${JSON.stringify(Object.keys(iconos))};\n` +
    `export const ICONOS_APPS = ${JSON.stringify(iconos, null, 2)};\n`
  );
}
