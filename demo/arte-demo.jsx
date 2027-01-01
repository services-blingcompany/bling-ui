// Muestra del arte y los detalles (0.15). Se compila con `npm run build:demo`.
import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Arte, IconoApp, ROTULOS_ARTE, TIPOS_ARTE, TirasApps } from '../react-src/index.jsx';
import { ICONOS_APPS } from '../react-src/iconosApps.js';

const APPS = ['contable', 'jobs', 'chat', 'cloud', 'alias', 'social', 'pay', 'shop', 'suite'];
const TEMAS = [['light', 'Claro'], ['dark', 'Oscuro']];
const corto = (app) => ICONOS_APPS[app].nombre.replace(/^Bling /, '');

function Muestra() {
  const [tema, setTema] = useState('light');
  const [app, setApp] = useState('contable');
  const [tipo, setTipo] = useState(null);
  const [modo, setModo] = useState('oscuro');
  const [semilla, setSemilla] = useState(7);

  const elegirTema = (t) => {
    document.documentElement.className = t;
    setTema(t);
  };
  const elegirApp = (a) => {
    setApp(a);
    setTipo(null);
  };

  return (
    <main className="demo-arte">
      <header className="demo-arte-cabeza">
        <div>
          <h1>Arte y detalles de bling-ui</h1>
          <p className="demo-arte-bajada">Diez dibujos hechos por código, con el color de cada app. Tocá una tira para verla en las piezas de abajo.</p>
        </div>
        <div className="pestanas" role="tablist" aria-label="Tema de la página">
          {TEMAS.map(([id, nombre]) => (
            <button key={id} className="pestana" role="tab" aria-selected={tema === id} onClick={() => elegirTema(id)}>{nombre}</button>
          ))}
        </div>
      </header>

      <section id="tiras">
        <TirasApps apps={APPS} actual={app} onElegir={elegirApp} modo={modo} />
      </section>

      <section id="portada">
        <div>
          <h2>Portada</h2>
          <p className="demo-arte-bajada">Para encabezar una sección o dar la bienvenida. El dibujo se apaga donde va el texto.</p>
        </div>
        <Arte app={app} tipo={tipo ?? undefined} modo={modo} semilla={semilla} calma="texto" encender className="arte-portada" key={`${app}${tipo}${modo}${semilla}`}>
          <IconoApp app={app} tam={28} />
          <h3 className="arte-titulo">Todo listo para empezar el mes en {corto(app)}</h3>
          <p className="arte-texto">Dejaste tres cosas pendientes en diciembre. Podés retomarlas donde quedaron.</p>
          <div className="arte-acciones">
            <button className="boton boton-primario">Ver pendientes</button>
            <button className="boton boton-secundario">Ahora no</button>
          </div>
        </Arte>
        <div className="demo-arte-mandos" role="group" aria-label="Dibujo">
          {TIPOS_ARTE.map((t) => (
            <button key={t} className="chip" aria-pressed={tipo === t} onClick={() => setTipo(tipo === t ? null : t)}>{ROTULOS_ARTE[t]}</button>
          ))}
        </div>
        <div className="demo-arte-mandos">
          <button className="boton boton-secundario" onClick={() => setModo(modo === 'oscuro' ? 'claro' : 'oscuro')}>{modo === 'oscuro' ? 'Ver sobre claro' : 'Ver sobre oscuro'}</button>
          <button className="boton boton-secundario" onClick={() => setSemilla(semilla + 1)}>Dibujar otra versión</button>
        </div>
      </section>

      <section id="aviso">
        <div>
          <h2>Aviso y estado vacío</h2>
          <p className="demo-arte-bajada">El aviso compacto entra en cualquier panel. El vacío acompaña cuando todavía no hay datos.</p>
        </div>
        <Arte app={app} tipo={tipo ?? undefined} modo={modo} calma="texto" className="arte-portada arte-portada-compacta">
          <h3 className="arte-titulo">Ya podés compartir con tu equipo</h3>
          <p className="arte-texto">Invitá a quien quieras desde Ajustes.</p>
        </Arte>
        <div className="demo-arte-par">
          <Arte app={app} tipo={tipo ?? undefined} modo={modo} calma="centro" className="vacio">
            <IconoApp app={app} tam={32} />
            <p className="vacio-titulo">Todavía no hay nada por acá</p>
            <p className="vacio-texto">Cuando cargues lo primero, lo vas a ver en esta lista.</p>
            <button className="boton boton-primario">Cargar el primero</button>
          </Arte>
          <Arte modo={modo} calma="centro" className="vacio">
            <IconoApp app="suite" tam={32} />
            <p className="vacio-titulo">No encontramos esa página</p>
            <p className="vacio-texto">Puede que el enlace haya cambiado.</p>
            <button className="boton boton-primario">Ir al inicio</button>
          </Arte>
        </div>
      </section>

      <section id="acceso">
        <div>
          <h2>Acceso</h2>
          <p className="demo-arte-bajada">Para iniciar sesión o crear la cuenta, con el dibujo de la app desde la que se entra.</p>
        </div>
        <div className="arte-acceso">
          <Arte app={app} tipo={tipo ?? undefined} modo={modo}>
            <IconoApp app={app} tam={40} />
          </Arte>
          <div className="arte-acceso-formulario">
            <h3>Entrá a {corto(app)}</h3>
            <label className="demo-arte-campo"><span className="rotulo">Correo</span><input className="campo campo-lg" type="email" readOnly placeholder="nombre@empresa.uy" /></label>
            <label className="demo-arte-campo"><span className="rotulo">Contraseña</span><input className="campo campo-lg" type="password" readOnly /></label>
            <button className="boton boton-primario boton-lg">Iniciar sesión</button>
          </div>
        </div>
      </section>

      <section id="detalles">
        <div>
          <h2>Detalles para tarjetas</h2>
          <p className="demo-arte-bajada">Una clase sobre la tarjeta que ya existe. Sirven dentro del trabajo diario, donde un dibujo entero molestaría.</p>
        </div>
        <div className="demo-arte-tarjetas">
          <div className="tarjeta detalle-luz demo-arte-tarjeta"><span className="rotulo">Línea de luz</span><strong className="cifra">128</strong><span className="demo-arte-nota">detalle-luz</span></div>
          <div className="tarjeta detalle-cruces demo-arte-tarjeta"><span className="rotulo">Cruces</span><strong className="cifra">42</strong><span className="demo-arte-nota">detalle-cruces</span></div>
          <div className="tarjeta detalle-puntos demo-arte-tarjeta"><span className="rotulo">Puntos</span><strong className="cifra">7</strong><span className="demo-arte-nota">detalle-puntos</span></div>
          <div className="tarjeta detalle-cuadricula demo-arte-tarjeta"><span className="rotulo">Cuadrícula</span><strong className="cifra">365</strong><span className="demo-arte-nota">detalle-cuadricula</span></div>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('arte-demo')).render(<Muestra />);
