const m = await import('../tema/tema.js');

function correr(cookie, ls) {
  const cls = new Set();
  globalThis.document = { cookie, documentElement: { classList: { remove: (...a) => a.forEach((x) => cls.delete(x)), add: (x) => cls.add(x) }, style: {} } };
  globalThis.localStorage = { getItem: () => ls };
  globalThis.matchMedia = () => ({ matches: false });
  new Function(m.scriptTemaInicial('light'))();
  return [...cls].join(',');
}

const casos = [
  ['a=1; bling-theme=corporate', 'light', 'corporate'],
  ['bling-theme=amoled', null, 'amoled'],
  ['', 'dark', 'dark'],
  ['', null, 'light'],
  ['bling-theme=raro', 'amoled', 'light'],
  ['xbling-theme=dark', null, 'light'],
];
let mal = 0;
for (const [c, l, esperado] of casos) {
  const r = correr(c, l);
  if (r !== esperado) { mal++; console.log('MAL', c, l, r, esperado); }
}

// temaGuardado: cookie primero
globalThis.document = { cookie: 'x=1; bling-theme=horizon' };
globalThis.localStorage = { getItem: () => 'light' };
if (m.temaGuardado() !== 'horizon') { mal++; console.log('MAL temaGuardado', m.temaGuardado()); }
globalThis.document = { cookie: '' };
if (m.temaGuardado() !== 'light') { mal++; console.log('MAL respaldo'); }

// escucharTema: mensajes de un marco de Bling, localStorage de otra pestaña y la cookie al volver
{
  const oyentes = {};
  const en = (o) => ({ addEventListener: (t, f) => ((oyentes[o + t] = f)), removeEventListener: (t) => delete oyentes[o + t] });
  globalThis.window = { ...en('w:') };
  globalThis.location = { origin: 'https://chat.bling.uy', hostname: 'chat.bling.uy', protocol: 'https:' };
  globalThis.document = { cookie: 'bling-theme=light', visibilityState: 'visible', ...en('d:') };
  const guardados = {};
  globalThis.localStorage = { getItem: () => null, setItem: (k, v) => (guardados[k] = v) };
  const vistos = [];
  const dejar = m.escucharTema((t) => vistos.push(t));
  oyentes['w:message']({ origin: 'https://malo.com', data: { tipo: 'bling-tema', tema: 'dark' } });
  oyentes['w:message']({ origin: 'https://contable.bling.uy', data: { tipo: 'otro', tema: 'dark' } });
  oyentes['w:message']({ origin: 'https://contable.bling.uy', data: { tipo: 'bling-tema', tema: 'dark' } });
  oyentes['w:message']({ origin: 'https://contable.bling.uy', data: { tipo: 'bling-tema', tema: 'dark' } });
  if (guardados['bling-theme'] !== 'dark' || !/bling-theme=dark;.*Domain=\.bling\.uy/.test(document.cookie)) { mal++; console.log('MAL guardar desde mensaje', document.cookie); }
  oyentes['w:storage']({ key: 'bling-theme', newValue: 'horizon' });
  oyentes['w:storage']({ key: 'otra', newValue: 'light' });
  document.cookie = 'bling-theme=corporate';
  oyentes['d:visibilitychange']();
  oyentes['w:focus']();
  if (vistos.join() !== 'dark,horizon,corporate') { mal++; console.log('MAL escucharTema', vistos); }
  dejar();
  if (Object.keys(oyentes).length) { mal++; console.log('MAL dejar de escuchar', Object.keys(oyentes)); }
  if (m.origenDeBling('https://bling.uy.malo.com') || !m.origenDeBling('https://www.bling.uy')) { mal++; console.log('MAL origenDeBling'); }
  const enviados = [];
  m.enviarTema({ postMessage: (d, o) => enviados.push([d, o]) }, 'black', 'https://chat.bling.uy');
  if (JSON.stringify(enviados) !== '[[{"tipo":"bling-tema","tema":"amoled"},"https://chat.bling.uy"]]') { mal++; console.log('MAL enviarTema', enviados); }
}

console.log(mal ? `${mal} fallas` : 'tema: ok');
process.exit(mal ? 1 : 0);
