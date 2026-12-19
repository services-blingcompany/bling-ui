// Parte React de la demo: selects, buscador y paleta de comandos.
// Se compila con `npm run build:demo` a demo/demo-react.js (con React adentro).
import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import { APPS_CON_ICONO, Buscador, IconoApp, PaletaComandos, Select, usarAtajo, Identidad, InsigniaVerificado, HudRotulo, HudRotuloDoble, HudEncabezado, HudProgreso, HudAviso, HudMedidor, HudSegmentos, HudPuntos, HudGuia, HudAnillo, HudInterruptor, HudPerilla, HudPestanas, HudCifra, HudLineaTiempo } from '../react-src/index.jsx';
import { ICONOS_APPS } from '../react-src/iconosApps.js';
import { ROTULOS_VERIFICADO, TIPOS_VERIFICADO } from '../identidad/identidad.js';
import { TEMAS } from '../tema/tema.js';
import './demo-datos.jsx';

const METRO = ['Montevideo', 'Canelones', 'San José'];
const DEPARTAMENTOS = [
  'Artigas', 'Canelones', 'Cerro Largo', 'Colonia', 'Durazno', 'Flores', 'Florida', 'Lavalleja', 'Maldonado',
  'Montevideo', 'Paysandú', 'Río Negro', 'Rivera', 'Rocha', 'Salto', 'San José', 'Soriano', 'Tacuarembó', 'Treinta y Tres',
]
  .map((d) => ({ valor: d, etiqueta: d, grupo: METRO.includes(d) ? 'Área metropolitana' : 'Interior' }))
  .sort((a, b) => (a.grupo === b.grupo ? a.etiqueta.localeCompare(b.etiqueta, 'es') : a.grupo === 'Área metropolitana' ? -1 : 1));

const MODALIDADES = [
  { valor: 'presencial', etiqueta: 'Presencial', detalle: '128' },
  { valor: 'hibrido', etiqueta: 'Híbrido', detalle: '64' },
  { valor: 'remoto', etiqueta: 'Remoto', detalle: '31' },
  { valor: 'temporada', etiqueta: 'Por temporada', detalle: '0', deshabilitada: true },
];
const IDIOMAS = ['Español', 'Inglés', 'Portugués', 'Francés', 'Italiano', 'Alemán'].map((i) => ({ valor: i, etiqueta: i }));

function SelectDemo({ inicial, ...props }) {
  const [valor, setValor] = useState(inicial);
  return <Select {...props} valor={valor} onCambio={setValor} />;
}

function montar(id, elemento) {
  const el = document.getElementById(id);
  if (el) createRoot(el).render(elemento);
}

montar('r-select-simple', <SelectDemo aria-label="Modalidad" opciones={MODALIDADES} inicial="hibrido" />);
montar('r-select-buscable', <SelectDemo aria-label="Departamento" opciones={DEPARTAMENTOS} buscable placeholder="Elegí un departamento" />);
montar('r-select-multiple', <SelectDemo aria-label="Idiomas" opciones={IDIOMAS} multiple inicial={['Español', 'Inglés', 'Portugués']} />);
montar('r-select-invalido', <SelectDemo aria-label="Jornada" opciones={MODALIDADES} invalido placeholder="Falta elegir la jornada" />);
montar('r-select-deshabilitado', <SelectDemo aria-label="Moneda" opciones={[{ valor: 'UYU', etiqueta: 'Pesos uruguayos' }]} inicial="UYU" deshabilitado />);

// Buscador (en la barra lateral y en su sección) y paleta: una sola app con portales.
function Paleta() {
  const [abierta, setAbierta] = useState(false);
  usarAtajo('k', () => setAbierta((a) => !a));

  const secciones = [...document.querySelectorAll('.demo-nav a.barra-lateral-item')].map((a) => ({
    id: a.getAttribute('href'),
    etiqueta: a.querySelector('.barra-lateral-texto')?.textContent ?? a.textContent,
    detalle: a.closest('details')?.querySelector('summary')?.textContent ?? '',
    onElegir: () => document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
  }));
  const temas = TEMAS.map((t) => ({
    id: `tema-${t.id}`,
    etiqueta: `Tema ${t.nombre.toLowerCase()}`,
    detalle: t.detalle,
    palabras: ['tema', 'color', t.id],
    onElegir: () => window.dispatchEvent(new CustomEvent('demo-tema', { detail: t.id })),
  }));
  const densidades = [
    { id: 'densidad-compacta', etiqueta: 'Densidad compacta', detalle: '32 px', palabras: ['densidad', 'tamaño'], onElegir: () => window.dispatchEvent(new CustomEvent('demo-densidad', { detail: 'compacta' })) },
    { id: 'densidad-comoda', etiqueta: 'Densidad cómoda', detalle: '40 px', palabras: ['densidad', 'tamaño'], onElegir: () => window.dispatchEvent(new CustomEvent('demo-densidad', { detail: 'comoda' })) },
  ];
  const grupos = [
    { titulo: 'Secciones', items: secciones },
    { titulo: 'Densidad', items: densidades },
    { titulo: 'Tema', items: temas },
  ];
  const abrir = () => setAbierta(true);

  return (
    <>
      {[...document.querySelectorAll('[data-buscador]')].map((el) =>
        createPortal(<Buscador onAbrir={abrir} texto={el.dataset.buscador} />, el, el.id)
      )}
      <PaletaComandos abierta={abierta} onCerrar={() => setAbierta(false)} grupos={grupos} />
    </>
  );
}
montar('r-paleta', <Paleta />);


// Identidad: fotos y logos de muestra como SVG en línea (sin pedir nada afuera).
const foto = (a, b, letra) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="64" height="64" fill="url(#g)"/><text x="32" y="41" font-family="Arial" font-size="26" font-weight="700" fill="#fff" text-anchor="middle">${letra}</text></svg>`,
  );
const ESTUDIO = { nombre: 'Estudio Rivera & Asoc.', logo: foto('#0f172a', '#334155', 'R') };
const CUENTAS = [
  { nombre: 'Lucía', apellido: 'Fernández', alias: 'luciaf', descripcion: 'Contadora pública', foto: foto('#f59e0b', '#ef4444', 'LF'), verificado: 'persona', empresa: ESTUDIO },
  { nombre: 'Martín', apellido: 'Sosa', alias: 'msosa', descripcion: 'Fotógrafo', foto: foto('#8b5cf6', '#ec4899', 'MS'), verificado: 'premium' },
  { nombre: 'Estudio Rivera & Asoc.', alias: 'estudiorivera', descripcion: 'Estudio contable · Montevideo', foto: ESTUDIO.logo, verificado: 'empresa' },
  { nombre: 'Soporte Bling', alias: 'soporte', descripcion: 'Equipo de Bling', verificado: 'oficial' },
  { nombre: 'Agustina', apellido: 'Pereira Rodríguez de los Santos', alias: 'agus', descripcion: 'Sin verificar, con un nombre largo que se recorta', empresa: { nombre: 'Panadería Sur' } },
];

montar(
  'r-insignias',
  <>
    {TIPOS_VERIFICADO.map((t) => (
      <span key={t} className="demo-insignia">
        <InsigniaVerificado tipo={t} tam={20} />
        <span className="rotulo">{ROTULOS_VERIFICADO[t]}</span>
      </span>
    ))}
  </>,
);
montar(
  'r-iconos-apps',
  <>
    {APPS_CON_ICONO.map((app) => (
      <div key={app} className="demo-icono-app">
        <span className="rotulo">{ICONOS_APPS[app].nombre}</span>
        {[16, 20, 24, 32, 48].map((tam) => (
          <IconoApp key={tam} app={app} tam={tam} />
        ))}
      </div>
    ))}
  </>,
);

for (const tam of ['sm', 'md', 'lg']) {
  montar(
    `r-identidad-${tam}`,
    <div className="demo-identidad">
      <span className="rotulo-mayus">{tam}</span>
      {(tam === 'lg' ? CUENTAS.slice(0, 2) : CUENTAS).map((c) => (
        <Identidad key={c.alias} {...c} tam={tam} href={tam === 'md' ? `#${c.alias}` : undefined} />
      ))}
    </div>,
  );
}

/* ── Detalles HUD (0.15) ─────────────────────────────────────────────── */
function DemoHud() {
  const [pestana, setPestana] = useState('todos');
  const [avisos, setAvisos] = useState(true);
  const [sonido, setSonido] = useState(false);
  const [nivel, setNivel] = useState(6.8);
  return (
    <div className="demo-hud">
      <div>
        <p className="tarjeta-titulo">01 Rótulos</p>
        <HudRotulo>Mensajes recientes</HudRotulo>
        <HudRotuloDoble app="Cloud" seccion="mis_archivos" />
        <span className="hud-marcas">Estudio Pérez</span>
      </div>
      <div>
        <p className="tarjeta-titulo">02 Encabezado con regla</p>
        <HudEncabezado nivel={3} valor="128">Archivos</HudEncabezado>
        <HudEncabezado nivel={3} valor="03 pend." destacado>Conciliación</HudEncabezado>
      </div>
      <div>
        <p className="tarjeta-titulo">03 Esquinas marcadas</p>
        <div className="hud-esquinas" style={{ padding: 16, background: 'var(--nc-surface-2)' }}>Balance 2026.xlsx</div>
        <div className="hud-esquinas" data-esquinas="dos" style={{ padding: 16 }}>Sólo dos esquinas</div>
      </div>
      <div>
        <p className="tarjeta-titulo">04 Botones redondos</p>
        <div className="demo-hud-fila">
          <button type="button" className="hud-boton-circulo">Subir archivo<span className="hud-boton-circulo-icono" aria-hidden="true">↑</span></button>
          <button type="button" className="hud-boton-redondo" aria-label="Cerrar">×</button>
        </div>
      </div>
      <div>
        <p className="tarjeta-titulo">05 Progreso y aviso</p>
        <HudProgreso valor={62} etiqueta="Subiendo 3 archivos" andando />
        <HudAviso>Falta el extracto de marzo</HudAviso>
      </div>
      <div>
        <p className="tarjeta-titulo">06 Medidor circular</p>
        <HudMedidor valor={7.2} maximo={10} cifra="7,2" unidad="de 10 GB" etiqueta="Almacenamiento: 7,2 de 10 GB" />
      </div>
      <div>
        <p className="tarjeta-titulo">07 Segmentos y puntos</p>
        <HudSegmentos llenos={8} total={12} etiqueta="8 de 12 conciliados" />
        <HudPuntos actual={5} total={16} />
      </div>
      <div>
        <p className="tarjeta-titulo">08 Línea guía</p>
        <HudGuia numero={1} titulo="Escribí acá" texto="El redactor acepta stickers" />
      </div>
      <div>
        <p className="tarjeta-titulo">09 Anillo de estado</p>
        <div className="demo-hud-fila">
          <HudAnillo estado="activo"><span className="demo-hud-foto">MP</span></HudAnillo>
          <HudAnillo estado="ausente"><span className="demo-hud-foto">JR</span></HudAnillo>
          <HudAnillo estado="ocupado"><span className="demo-hud-foto">EC</span></HudAnillo>
          <HudAnillo><span className="demo-hud-foto">LG</span></HudAnillo>
        </div>
      </div>
      <div>
        <p className="tarjeta-titulo">10 Interruptor y perilla</p>
        <HudInterruptor activo={avisos} onCambio={setAvisos}>Avisos</HudInterruptor>
        <HudInterruptor activo={sonido} onCambio={setSonido}>Sonido</HudInterruptor>
        <HudPerilla valor={nivel} onCambio={setNivel} etiqueta="Volumen" />
      </div>
      <div>
        <p className="tarjeta-titulo">11 Pestañas pastilla y casillas</p>
        <HudPestanas valor={pestana} onCambio={setPestana} etiqueta="Conversaciones" opciones={[{ valor: 'todos', etiqueta: 'Todos' }, { valor: 'grupos', etiqueta: 'Grupos' }, { valor: 'empresas', etiqueta: 'Empresas', contador: 3 }]} />
        <div className="demo-hud-fila">
          <label className="demo-hud-fila"><input type="checkbox" className="hud-casilla" defaultChecked />Extracto</label>
          <label className="demo-hud-fila"><input type="radio" name="hud-periodo" className="hud-casilla" defaultChecked />Mensual</label>
          <label className="demo-hud-fila"><input type="checkbox" className="hud-casilla" />Recibos</label>
        </div>
      </div>
      <div>
        <p className="tarjeta-titulo">12 Cifra grande</p>
        <div className="demo-hud-fila">
          <HudCifra rotulo="Movimientos" valor="329" detalle={'35\n031'} />
          <HudCifra rotulo="Conciliados" valor="206" detalle={'80\n912'} destacada />
        </div>
      </div>
      <div>
        <p className="tarjeta-titulo">13 Línea de tiempo</p>
        <HudLineaTiempo hitos={[{ cuando: '19.12 · 14:02', texto: 'Versión 3 subida', estado: 'actual' }, { cuando: '18.12 · 09:40', texto: 'Compartido con 2', estado: 'hecho' }, { cuando: '15.12 · 17:15', texto: 'Creado' }]} />
      </div>
      <div>
        <p className="tarjeta-titulo">14 Fondo de puntos y anillos</p>
        <div className="hud-fondo demo-hud-vacio"><span className="hud-fondo-anillos" aria-hidden="true" /><HudRotulo sinPunto>Sin mensajes todavía</HudRotulo></div>
      </div>
    </div>
  );
}
montar('r-hud', <DemoHud />);
