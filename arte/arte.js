/**
 * Arte de Bling: diez fondos dibujados por código, para portadas, accesos,
 * tarjetas de app y estados vacíos. Sin imágenes ni dependencias: se pintan una
 * vez en un <canvas>, del tamaño justo y con el color de cada app.
 *
 *   import { montarArte } from '@blingcompany/bling-ui/arte';
 *   const arte = montarArte(elemento, { app: 'contable', calma: 'texto' });
 *   arte.actualizar({ modo: 'claro' });
 *   arte.destruir();
 *
 * El mismo `semilla` da siempre el mismo dibujo. En React: <Arte app="contable">.
 */

export const TIPOS_ARTE = ['ondas', 'deriva', 'trama', 'mosaico', 'haz', 'corriente', 'horizonte', 'cinta', 'agua', 'puntos'];

export const ROTULOS_ARTE = {
  ondas: 'Ondas',
  deriva: 'Deriva',
  trama: 'Trama',
  mosaico: 'Mosaico',
  haz: 'Haz',
  corriente: 'Corriente',
  horizonte: 'Horizonte',
  cinta: 'Cinta',
  agua: 'Agua',
  puntos: 'Puntos',
};

/** Dibujo y colores de cada app. Los colores son los de marca/apps/colores.json (lo comprueba npm test). */
export const ARTE_POR_APP = {
  bling: { tipo: 'ondas', desde: '#ffcc00', hasta: '#e08600' },
  suite: { tipo: 'haz', desde: '#ffcc00', hasta: '#e08600' },
  contable: { tipo: 'mosaico', desde: '#e3700f', hasta: '#cf5a08' },
  jobs: { tipo: 'deriva', desde: '#3b82f6', hasta: '#1f5fdb' },
  chat: { tipo: 'cinta', desde: '#0f97bd', hasta: '#0a7da3' },
  cloud: { tipo: 'corriente', desde: '#8790a0', hasta: '#6f7987' },
  alias: { tipo: 'trama', desde: '#5a55d6', hasta: '#3a33a8' },
  social: { tipo: 'agua', desde: '#9a6cf0', hasta: '#7443d2' },
  pay: { tipo: 'puntos', desde: '#22a558', hasta: '#12803f' },
  shop: { tipo: 'horizonte', desde: '#ea4a80', hasta: '#c62760' },
};

/* ── Color y azar ─────────────────────────────────────────────────────── */

const aRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mezclar = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const limitar = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const suave = (a, b, v) => {
  const t = limitar((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const TAU = Math.PI * 2;

/** Azar repetible (mulberry32). */
function azar(semilla) {
  let s = semilla >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Ruido suave de 0 a 1, repetible. */
function crearRuido(rnd) {
  const tabla = Float32Array.from({ length: 4096 }, rnd);
  const punto = (x, y) => tabla[(Math.imul(x, 73) + Math.imul(y, 1031)) & 4095];
  const ruido = (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    let u = x - xi;
    let v = y - yi;
    u = u * u * (3 - 2 * u);
    v = v * v * (3 - 2 * v);
    const a = punto(xi, yi);
    const c = punto(xi, yi + 1);
    const arriba = a + (punto(xi + 1, yi) - a) * u;
    return arriba + (c + (punto(xi + 1, yi + 1) - c) * u - arriba) * v;
  };
  const nube = (x, y) => ruido(x, y) * 0.55 + ruido(x * 2.1 + 9, y * 2.1 + 4) * 0.3 + ruido(x * 4.3 + 2, y * 4.3 + 17) * 0.15;
  return { ruido, nube };
}

function paleta(desde, hasta, claro) {
  const d = aRgb(desde);
  const h = aRgb(hasta);
  const blanco = [255, 255, 255];
  const negro = [3, 3, 4];
  const base = claro ? mezclar(blanco, d, 0.05) : mezclar(negro, h, 0.05);
  const bajo = claro ? mezclar(d, blanco, 0.35) : h;
  const alto = claro ? mezclar(h, negro, 0.12) : mezclar(d, blanco, 0.62);
  const medio = d;
  const fuerza = claro ? 0.8 : 1;
  /** v: de apagado (0) a encendido (1). a: opacidad. */
  const tono = (v, a = 1) => {
    const c = v < 0.5 ? mezclar(bajo, medio, v * 2) : mezclar(medio, alto, v * 2 - 1);
    return `rgba(${c[0]},${c[1]},${c[2]},${limitar(a * fuerza).toFixed(3)})`;
  };
  return { base, tono, claro, rgb: (v) => (v < 0.5 ? mezclar(bajo, medio, v * 2) : mezclar(medio, alto, v * 2 - 1)), fuerza };
}

/* ── Dibujos ──────────────────────────────────────────────────────────────
   Todos dibujan en un marco vertical (A de ancho, L de largo) con lo intenso
   arriba. Si el lugar es apaisado, el marco se gira: lo intenso queda a la
   derecha y el texto va a la izquierda. */

const resplandor = (c, p, x, y, r, v, a) => {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  // Cae de a poco: con dos paradas se nota el borde del círculo.
  for (const [t, k] of [[0, 1], [0.25, 0.56], [0.5, 0.25], [0.75, 0.06], [1, 0]]) g.addColorStop(t, p.tono(v, a * k));
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
};

/** Dibuja por píxel a `escala` del tamaño real y lo vuelca en el marco. `f` devuelve [brillo, opacidad]. */
function porPixel(c, p, A, L, escala, f) {
  const w = Math.max(1, Math.round(A * escala));
  const h = Math.max(1, Math.round(L * escala));
  const hoja = document.createElement('canvas');
  hoja.width = w;
  hoja.height = h;
  const hc = hoja.getContext('2d');
  const img = hc.createImageData(w, h);
  const rampa = Array.from({ length: 65 }, (_, i) => p.rgb(i / 64));
  const sal = [0, 0];
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i += 4) {
      f(x / escala, y / escala, sal);
      if (sal[1] <= 0) continue;
      const col = rampa[Math.round(limitar(sal[0]) * 64)];
      img.data[i] = col[0];
      img.data[i + 1] = col[1];
      img.data[i + 2] = col[2];
      img.data[i + 3] = limitar(sal[1] * p.fuerza) * 255;
    }
  }
  hc.putImageData(img, 0, 0);
  c.drawImage(hoja, 0, 0, A, L);
}

const DIBUJOS = {
  /* Una grilla ordenada que se va soltando. */
  deriva(c, p, A, L, { rnd, nube }) {
    const paso = 13;
    for (let y = L + paso; y > -paso; y -= paso) {
      const suelto = suave(0.72, 0.1, y / L);
      for (let x = paso / 2; x < A + paso; x += paso) {
        if (rnd() < 0.8 * suelto) continue;
        const px = x + (rnd() - 0.5) * suelto * paso * 3;
        const py = y + (rnd() - 0.5) * suelto * paso * 3;
        const lado = paso * (0.62 - rnd() * 0.14 * suelto);
        const n = nube(px / 90, py / 90);
        const v = limitar(n * 0.95 + (rnd() - 0.35) * 0.6);
        const a = (0.3 + v * 0.75) * (0.35 + 0.65 * suave(1.02, 0.66, y / L));
        const llena = rnd() < 0.24;
        c.save();
        c.translate(px, py);
        c.rotate((rnd() - 0.5) * suelto * 1.5);
        if (llena && v > 0.5 && !p.claro) resplandor(c, p, 0, 0, lado * 1.5, 0.5, 0.3 * a);
        c.beginPath();
        if (c.roundRect) c.roundRect(-lado / 2, -lado / 2, lado, lado, lado * 0.28);
        else c.rect(-lado / 2, -lado / 2, lado, lado);
        if (llena) {
          c.fillStyle = p.tono(v + 0.2, a);
          c.fill();
        } else {
          c.strokeStyle = p.tono(v, a * 0.9);
          c.lineWidth = 1;
          c.stroke();
        }
        c.restore();
      }
    }
  },

  /* Medios tonos de puntitos cuadrados, como una imagen impresa. */
  trama(c, p, A, L, { nube }) {
    const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const paso = 5;
    for (let j = 0, y = 1; y < L; y += paso, j++) {
      const caida = 0.5 + 0.5 * suave(1, 0.15, y / L);
      for (let i = 0, x = 1; x < A; x += paso, i++) {
        const d = (0.12 + 0.88 * suave(0.27, 0.62, nube(x / 105, y / 105))) * caida;
        if (d * 1.06 < (BAYER[(j % 4) * 4 + (i % 4)] + 0.5) / 16) continue;
        c.fillStyle = p.tono(0.35 + d * 0.75, 0.4 + d * 0.6);
        c.fillRect(x, y, 2.8, 2.8);
      }
    }
  },

  /* Casilleros encendidos sobre una cuadrícula fina, con cruces. */
  mosaico(c, p, A, L, { rnd, nube }) {
    const paso = 26;
    resplandor(c, p, A * 0.6, L * 0.08, Math.max(A * 1.3, L * 0.5), 0.1, p.claro ? 0.22 : 0.42);
    c.strokeStyle = p.tono(0.6, 0.09);
    c.lineWidth = 1;
    c.beginPath();
    for (let x = 0.5; x < A; x += paso) c.moveTo(x, 0), c.lineTo(x, L);
    for (let y = 0.5; y < L; y += paso) c.moveTo(0, y), c.lineTo(A, y);
    c.stroke();
    for (let y = 0; y < L; y += paso) {
      const caida = 0.25 + 0.75 * suave(1, 0.2, y / L);
      for (let x = 0; x < A; x += paso) {
        const n = nube(x / 95 + 3, y / 95);
        const azarCelda = rnd();
        if (n > 0.52 && azarCelda < 0.82) {
          c.fillStyle = p.tono(0.2 + (n - 0.5) * 2 + azarCelda * 0.15, (0.1 + (n - 0.52) * 2.4) * caida);
          c.fillRect(x + 1, y + 1, paso - 1, paso - 1);
        }
        if (rnd() < 0.045) {
          c.strokeStyle = p.tono(0.85, 0.45 * caida);
          c.strokeRect(x + 0.5, y + 0.5, paso, paso);
        } else if (rnd() < 0.045) {
          c.strokeStyle = p.tono(1, 0.7 * caida);
          c.beginPath();
          c.moveTo(x - 3, y + 0.5), c.lineTo(x + 4, y + 0.5);
          c.moveTo(x + 0.5, y - 3), c.lineTo(x + 0.5, y + 4);
          c.stroke();
        }
      }
    }
  },

  /* Muchas líneas que salen de un punto y terminan en una sola luz. */
  haz(c, p, A, L) {
    const ox = A * 0.97;
    const oy = -4;
    const borde = Math.max(5, A * 0.035);
    const n = Math.round(limitar(A / 7, 24, 64));
    c.globalCompositeOperation = p.claro ? 'source-over' : 'lighter';
    const trazo = (x, ancho, v, a) => {
      const g = c.createLinearGradient(0, 0, 0, L);
      g.addColorStop(0, p.tono(v, a));
      g.addColorStop(0.35, p.tono(v, a * 0.75));
      g.addColorStop(1, p.tono(v, a * 0.12));
      c.strokeStyle = g;
      c.lineWidth = ancho;
      c.beginPath();
      c.moveTo(ox, oy);
      c.bezierCurveTo(A * 0.45, L * 0.012, x, L * 0.02, x, L * 0.16 + (x / A) * L * 0.3);
      c.lineTo(x * 0.92, L);
      c.stroke();
    };
    for (let i = 1; i < n; i++) trazo(borde + (A * 0.86 - borde) * (i / n) ** 1.12, 1, 0.12, 0.85 * (1 - (i / n) * 0.72));
    for (const [ancho, v, a] of [[18, 0, 0.12], [9, 0.05, 0.24], [3.5, 0.4, 0.65], [1.4, 1, 0.95]]) {
      c.strokeStyle = p.tono(v, a);
      const g = c.createLinearGradient(0, 0, 0, L);
      g.addColorStop(0, p.tono(v, a * 0.7));
      g.addColorStop(0.5, p.tono(v, a));
      g.addColorStop(1, p.tono(v, a * 0.45));
      c.strokeStyle = g;
      c.lineWidth = ancho;
      c.beginPath();
      c.moveTo(ox, oy);
      c.bezierCurveTo(A * 0.45, L * 0.012, borde, L * 0.02, borde, L * 0.16);
      c.lineTo(borde, L);
      c.stroke();
    }
    resplandor(c, p, ox, 0, A * 0.9, 0.05, 0.6);
    resplandor(c, p, ox, 0, A * 0.22, 1, 0.9);
  },

  /* Hilos que siguen un mismo viento. */
  corriente(c, p, A, L, { rnd, ruido }) {
    const hilos = Math.round(limitar((A * L) / 52, 400, 6500));
    c.lineWidth = 0.8;
    for (let i = 0; i < hilos; i++) {
      let x = rnd() * A;
      let y = rnd() * L;
      const brillo = ruido(x / 120 + 31, y / 170 + 7);
      const caida = 0.35 + 0.65 * suave(1, 0.1, y / L);
      c.strokeStyle = p.tono(brillo * 1.15, (0.1 + brillo * brillo * 0.7) * caida);
      c.beginPath();
      c.moveTo(x, y);
      for (let k = 0; k < 20; k++) {
        const t = ruido(x / 130, y / 190) * TAU * 1.1;
        x += Math.cos(t) * 6;
        y += Math.sin(t) * 6;
        c.lineTo(x, y);
      }
      c.stroke();
    }
  },

  /* El borde de un planeta que se enciende. */
  horizonte(c, p, A, L, { rnd }) {
    const r = Math.max(A * 1.7, L * 1.1);
    const cima = L * (L > A ? 0.16 : 0.34);
    const arco = (y) => {
      c.beginPath();
      c.arc(A / 2, y - r, r, 0, TAU);
    };
    for (let i = 0; i < (A * L) / 5200; i++) {
      c.fillStyle = p.tono(1, 0.08 + rnd() * 0.3);
      c.fillRect(rnd() * A, rnd() * cima, 1, 1);
    }
    c.save();
    c.beginPath();
    c.rect(0, 0, A, L);
    c.arc(A / 2, cima - r, r, 0, TAU, true);
    c.clip();
    const g = c.createLinearGradient(0, cima - 30, 0, L);
    g.addColorStop(0, p.tono(0.35, p.claro ? 0.5 : 0.66));
    g.addColorStop(0.4, p.tono(0.1, 0.24));
    g.addColorStop(1, p.tono(0, 0));
    c.fillStyle = g;
    c.fillRect(0, 0, A, L);
    for (let x = rnd() * 6; x < A; x += 3 + rnd() * 6) {
      const gl = c.createLinearGradient(0, cima - 30, 0, L * 0.8);
      const a = 0.05 + rnd() * 0.17;
      gl.addColorStop(0, p.tono(0.75, a));
      gl.addColorStop(1, p.tono(0.5, 0));
      c.fillStyle = gl;
      c.fillRect(x, 0, 1, L);
    }
    c.restore();
    c.lineWidth = 1;
    for (const [k, a] of [[0.09, 0.22], [0.2, 0.3], [0.42, 0.18], [0.66, 0.1]]) {
      c.strokeStyle = p.tono(0.6, a);
      arco(cima + (L - cima) * k);
      c.stroke();
    }
    for (const [ancho, v, a] of [[9, 0.4, 0.13], [4, 0.6, 0.28], [1.3, 1, 0.95]]) {
      c.strokeStyle = p.tono(v, a);
      c.lineWidth = ancho;
      arco(cima);
      c.stroke();
    }
  },

  /* El sonido de la campana: anillos de grano que se alejan. */
  ondas(c, p, A, L, { rnd, ruido, densidad }) {
    const cx = A * 0.2;
    const cy = L * 0.13;
    const paso = limitar(Math.min(A, L) * 0.2, 30, 62);
    const centro = paso * 0.85;
    const escala = Math.min(densidad, Math.sqrt(1.4e6 / (A * L)));
    porPixel(c, p, A, L, escala, (x, y, sal) => {
      const d = Math.hypot(x - cx, y - cy);
      let lleno = 0;
      if (d < centro) lleno = 0.25 + 0.6 * limitar(0.5 - (y - cy) / (centro * 2));
      else if (d > paso * 1.4) {
        const fase = d / paso;
        const anillo = Math.floor(fase);
        const dentro = Math.abs(fase - anillo - 0.5);
        const ancho = 0.17 + 0.07 * Math.sin(anillo * 2.4);
        if (dentro < ancho) {
          const tenue = 0.35 + 0.65 * ruido(anillo * 1.7 + 5, 3);
          lleno = tenue * (0.62 - 0.3 * suave(0, L * 0.95, d)) * suave(ancho, ancho * 0.7, dentro);
        }
      }
      const g = rnd();
      sal[1] = g < lleno ? 0.35 + rnd() * 0.65 : g > 0.9994 ? 0.3 : 0;
      sal[0] = 0.35 + lleno * 0.9;
    });
  },

  /* Un manojo de hilos que se junta y se abre. */
  cinta(c, p, A, L, { rnd }) {
    const n = 84;
    const fase = rnd() * 0.5;
    c.globalCompositeOperation = p.claro ? 'source-over' : 'lighter';
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const filo = Math.abs(Math.sin(u * 9.5 + 0.6)) ** 5;
      const a = 0.14 + 0.5 * filo + (i === 0 || i === n - 1 ? 0.25 : 0);
      c.strokeStyle = p.tono(u * 0.72 + filo * 0.28, a);
      c.lineWidth = 0.7 + filo * 0.9;
      c.beginPath();
      for (let k = 0; k <= 90; k++) {
        const t = k / 90;
        const eje = A * (0.5 + 0.24 * Math.sin(t * 7.2 + 0.7 + fase) + 0.05 * Math.sin(t * 13));
        const abre = A * (0.16 + 0.62 * Math.abs(Math.cos(t * 3.3 + 0.1)) ** 1.8);
        const giro = (u - 0.5) * abre + Math.sin(t * 6 + u * 2.6) * A * 0.045;
        c.lineTo(eje + giro, t * L);
      }
      c.stroke();
    }
  },

  /* La luz en el fondo del agua. */
  agua(c, p, A, L, { nube, ruido, densidad }) {
    const escala = Math.min(densidad * 0.6, Math.sqrt(4.2e5 / (A * L)));
    porPixel(c, p, A, L, escala, (x, y, sal) => {
      const wx = (nube(x / 75, y / 75) - 0.5) * 95;
      const wy = (nube(x / 75 + 40, y / 75 + 12) - 0.5) * 95;
      const r1 = 1 - Math.abs(ruido((x + wx) / 48, (y + wy) / 48) * 2 - 1);
      const r2 = 1 - Math.abs(ruido((x - wy) / 62 + 70, (y + wx) / 62 + 8) * 2 - 1);
      const luz = limitar(r1 ** 15 * 0.85 + r2 ** 17 * 0.7);
      const fondo = ruido(x / 110 + 5, y / 110 + 60);
      const caida = 0.4 + 0.6 * suave(1, 0.05, y / L);
      sal[0] = 0.1 + luz * 0.85;
      sal[1] = (0.06 + fondo * 0.22 + luz * 0.8) * caida;
    });
  },

  /* Puntos que crecen donde pasa algo; algunos, marcados. */
  puntos(c, p, A, L, { rnd, nube }) {
    const paso = 13;
    resplandor(c, p, A * 0.3, L * 0.18, Math.max(A, L * 0.42), 0, p.claro ? 0.16 : 0.3);
    for (let y = paso / 2; y < L; y += paso) {
      const caida = 0.3 + 0.7 * suave(1, 0.15, y / L);
      for (let x = paso / 2; x < A; x += paso) {
        const d = suave(0.34, 0.72, nube(x / 100 + 12, y / 170)) * caida;
        c.fillStyle = p.tono(d * 0.95, 0.16 + d * 0.84);
        c.beginPath();
        c.arc(x, y, 0.7 + d * 2.3, 0, TAU);
        c.fill();
        if (rnd() < 0.012 + d * 0.045) {
          c.strokeStyle = p.tono(0.8, 0.3 + d * 0.45);
          c.lineWidth = 1;
          c.beginPath();
          c.arc(x, y, paso * 0.74, 0, TAU);
          c.stroke();
        }
      }
    }
  },
};

/* Los que no se giran: el horizonte siempre va acostado. */
const SIN_GIRAR = new Set(['horizonte']);

/** Baja el dibujo donde va el contenido, para que se lea. */
function calmar(c, p, w, h, calma) {
  if (calma !== 'texto' && calma !== 'centro') return;
  const [r, g, b] = p.base;
  const capa = (a) => `rgba(${r},${g},${b},${a})`;
  let d;
  if (calma === 'centro') {
    d = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    d.addColorStop(0, capa(0.9));
    d.addColorStop(0.45, capa(0.78));
    d.addColorStop(1, capa(0));
    c.save();
    c.translate(w / 2, h / 2);
    // Ocupa lo que suele ocupar el contenido: un óvalo ancho, no toda la pieza.
    c.scale(Math.min(w * 0.62, 420), h > w * 1.5 ? Math.min(h * 0.24, 130) : Math.min(h * 0.72, 260));
    c.fillStyle = d;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
    return;
  }
  d = w > h * 1.15 ? c.createLinearGradient(0, 0, w, 0) : c.createLinearGradient(0, h, 0, 0);
  d.addColorStop(0, capa(0.92));
  d.addColorStop(0.45, capa(0.84));
  d.addColorStop(0.8, capa(0));
  c.fillStyle = d;
  c.fillRect(0, 0, w, h);
}

const ES_HEX = /^#[0-9a-f]{6}$/i;

/** Completa las opciones: la app pone dibujo y color; `tipo`, `desde` y `hasta` mandan sobre ella. */
export function resolverArte({ app, tipo, desde, hasta, modo = 'oscuro', calma = 'ninguna', semilla = 7 } = {}) {
  const deApp = ARTE_POR_APP[app] ?? ARTE_POR_APP.bling;
  const d = ES_HEX.test(desde ?? '') ? desde : deApp.desde;
  return {
    tipo: TIPOS_ARTE.includes(tipo) ? tipo : deApp.tipo,
    desde: d,
    hasta: ES_HEX.test(hasta ?? '') ? hasta : d === deApp.desde ? deApp.hasta : d,
    modo: modo === 'claro' ? 'claro' : 'oscuro',
    calma,
    semilla,
  };
}

/** Color liso de base, para mostrar antes de que el dibujo esté listo. */
export function baseArte(opciones) {
  const o = resolverArte(opciones);
  return `rgb(${paleta(o.desde, o.hasta, o.modo === 'claro').base.join(',')})`;
}

/** Pinta el arte en un <canvas> de `ancho` × `alto` px CSS. */
export function pintarArte(canvas, { ancho, alto, densidad = 1, ...opciones }) {
  const o = resolverArte(opciones);
  const w = Math.round(ancho);
  const h = Math.round(alto);
  if (w < 2 || h < 2) return;
  const dpr = Math.min(densidad, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const c = canvas.getContext('2d');
  const p = paleta(o.desde, o.hasta, o.modo === 'claro');
  const rnd = azar(o.semilla * 7919 + 13);
  const girado = w > h && !SIN_GIRAR.has(o.tipo);
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.fillStyle = `rgb(${p.base.join(',')})`;
  c.fillRect(0, 0, w, h);
  c.save();
  // La deriva es densa abajo: con texto se da vuelta, para que lo denso quede lejos del texto.
  const invertir = o.tipo === 'deriva' && o.calma === 'texto';
  if (girado) c.transform(0, 1, invertir ? 1 : -1, 0, invertir ? 0 : w, 0);
  else if (invertir) c.transform(1, 0, 0, -1, 0, h);
  DIBUJOS[o.tipo](c, p, girado ? h : w, girado ? w : h, { rnd, ...crearRuido(rnd), densidad: dpr });
  c.restore();
  calmar(c, p, w, h, o.calma);
}

/**
 * Pone el arte detrás del contenido de `elemento` y lo mantiene al día: se
 * pinta cuando está por verse y se vuelve a pintar si cambia de tamaño.
 * Devuelve { actualizar(opciones), destruir() }.
 */
export function montarArte(elemento, opciones = {}) {
  let o = { ...opciones };
  const canvas = document.createElement('canvas');
  canvas.className = 'arte-lienzo';
  canvas.setAttribute('aria-hidden', 'true');
  elemento.prepend(canvas);
  let espera = 0;
  let visible = typeof IntersectionObserver === 'undefined';
  let pintado = '';

  const pintar = () => {
    if (!visible) return;
    const ancho = canvas.clientWidth;
    const alto = canvas.clientHeight;
    const densidad = window.devicePixelRatio || 1;
    const clave = JSON.stringify([ancho, alto, densidad, resolverArte(o)]);
    if (clave === pintado || ancho < 2 || alto < 2) return;
    pintado = clave;
    try {
      // Con `escala` 0.5 se pinta el doble de superficie y se muestra a la mitad: el mismo dibujo, más chico.
      const { escala = 1 } = o;
      pintarArte(canvas, { ...o, ancho: ancho / escala, alto: alto / escala, densidad: densidad * escala });
      canvas.dataset.listo = '';
    } catch {
      /* sin dibujo queda el color de base */
    }
  };
  const vestir = () => {
    elemento.classList.add('arte');
    elemento.dataset.modo = resolverArte(o).modo;
    elemento.style.setProperty('--arte-base', baseArte(o));
  };
  // El arte es un adorno: donde falta ResizeObserver o canvas (navegadores viejos,
  // pruebas con jsdom) queda el color de base y la página sigue.
  const medidas =
    typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(() => {
          clearTimeout(espera);
          espera = setTimeout(pintar, pintado ? 140 : 0);
        });
  const vista = visible
    ? null
    : new IntersectionObserver(
        (entradas) => {
          if (!entradas.some((e) => e.isIntersecting)) return;
          visible = true;
          vista.disconnect();
          pintar();
        },
        { rootMargin: '200px' },
      );
  vestir();
  medidas?.observe(canvas);
  if (!medidas) pintar();
  vista?.observe(elemento);

  return {
    actualizar(nuevas) {
      o = { ...o, ...nuevas };
      vestir();
      pintar();
    },
    destruir() {
      clearTimeout(espera);
      medidas?.disconnect();
      vista?.disconnect();
      canvas.remove();
    },
  };
}

/* ── Detalle: el dibujo asomando en un borde ──────────────────────────── */

/** Dibujos de pieza grande: en un detalle van a la mitad, para que entren varias. */
const ACHICAR = new Set(['mosaico']);
const LADOS = ['arriba', 'abajo', 'derecha'];

/** ¿El fondo que se ve detrás de `elemento` es claro? Busca el primer antepasado con color opaco. */
function fondoClaro(elemento) {
  for (let e = elemento.parentElement; e; e = e.parentElement) {
    const [r, g, b, a = 1] = (getComputedStyle(e).backgroundColor.match(/[\d.]+/g) ?? []).map(Number);
    if (r !== undefined && a > 0.5) {
      // color(srgb …) viene de 0 a 1; rgb(…), de 0 a 255.
      const tope = getComputedStyle(e).backgroundColor.startsWith('color(') ? 1 : 255;
      return (0.2126 * r + 0.7152 * g + 0.0722 * b) / tope > 0.5;
    }
  }
  return true;
}

/**
 * Un toque del arte de la app en un menú o una barra que está siempre a la
 * vista. El dibujo asoma por un lado, se funde con el fondo que haya y no tapa
 * ni frena nada. Sigue el tema solo: mira si el fondo es claro u oscuro.
 *
 *   <aside style="position: relative"><span></span>…</aside>
 *   const detalle = montarDetalle(span, { app: 'chat', lado: 'abajo' });
 *   detalle.destruir();
 */
export function montarDetalle(elemento, { lado = 'arriba', ...opciones } = {}) {
  const modo = () => (fondoClaro(elemento) ? 'claro' : 'oscuro');
  elemento.classList.add('arte-detalle');
  elemento.dataset.lado = LADOS.includes(lado) ? lado : 'arriba';
  elemento.setAttribute('aria-hidden', 'true');
  const escala = ACHICAR.has(resolverArte(opciones).tipo) ? 0.5 : 1;
  const arte = montarArte(elemento, { ...opciones, escala, calma: 'ninguna', modo: modo() });
  let espera = 0;
  // El tema se cambia en <html> o <body>. Se espera a que termine la transición de color.
  const alCambiar = () => {
    clearTimeout(espera);
    espera = setTimeout(() => arte.actualizar({ modo: modo() }), 250);
  };
  const tema = typeof MutationObserver === 'undefined' ? null : new MutationObserver(alCambiar);
  for (const n of [document.documentElement, document.body]) {
    if (n) tema?.observe(n, { attributes: true, attributeFilter: ['class', 'style', 'data-theme', 'data-tema'] });
  }
  return {
    actualizar(nuevas) {
      arte.actualizar(nuevas);
    },
    destruir() {
      clearTimeout(espera);
      tema?.disconnect();
      arte.destruir();
    },
  };
}
