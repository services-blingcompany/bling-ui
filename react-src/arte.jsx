/**
 * Arte en React. En el servidor sale el color de base; el dibujo aparece al montar.
 *
 *   <Arte app="contable" calma="texto" encender className="arte-portada">…</Arte>
 *   <TirasApps apps={['contable', 'jobs', 'chat']} href={(app) => `/suite/${app}`} />
 */
import { useEffect, useRef } from 'react';
import { baseArte, montarArte, montarDetalle, resolverArte } from '../arte/arte.js';
import { ICONOS_APPS } from './iconosApps.js';
import { IconoApp } from './index.jsx';

export { ARTE_POR_APP, ROTULOS_ARTE, TIPOS_ARTE } from '../arte/arte.js';

/** Un contenedor con arte detrás. `como` cambia la etiqueta; el resto de las propiedades pasan a ella. */
export function Arte({ app, tipo, desde, hasta, modo, calma, semilla, encender = false, como: Etiqueta = 'div', className, style, children, ...resto }) {
  const ref = useRef(null);
  const montado = useRef(null);
  const opciones = { app, tipo, desde, hasta, modo, calma, semilla };

  useEffect(() => {
    montado.current = montarArte(ref.current, opciones);
    return () => montado.current.destruir();
    // Se monta una vez; los cambios entran por el efecto de abajo.
  }, []);
  useEffect(() => {
    montado.current.actualizar(opciones);
  }, [app, tipo, desde, hasta, modo, calma, semilla]);

  return (
    <Etiqueta
      {...resto}
      ref={ref}
      className={['arte', className].filter(Boolean).join(' ')}
      style={{ '--arte-base': baseArte(opciones), ...style }}
      data-modo={resolverArte(opciones).modo}
      data-encender={encender ? '' : undefined}
    >
      {children}
    </Etiqueta>
  );
}

/** El dibujo de la app asomando en un menú o una barra (position: relative e isolation: isolate). `lado`: 'arriba', 'abajo' o 'derecha'. */
export function ArteDetalle({ app, tipo, desde, hasta, semilla, lado = 'arriba', className, style }) {
  const ref = useRef(null);
  useEffect(() => {
    const detalle = montarDetalle(ref.current, { app, tipo, desde, hasta, semilla, lado });
    return () => detalle.destruir();
  }, [app, tipo, desde, hasta, semilla, lado]);
  return <span ref={ref} aria-hidden="true" className={['arte', 'arte-detalle', className].filter(Boolean).join(' ')} data-lado={lado} style={style} />;
}

/** Las apps en tiras, cada una con su dibujo. Con `href` son enlaces; con `onElegir`, botones. */
export function TirasApps({ apps, actual, href, onElegir, modo, className }) {
  return (
    <nav className={['arte-tiras', className].filter(Boolean).join(' ')} aria-label="Apps de Bling">
      {apps
        .filter((app) => ICONOS_APPS[app])
        .map((app) => (
          <Arte
            key={app}
            app={app}
            modo={modo}
            calma="centro"
            como={href ? 'a' : 'button'}
            {...(href ? { href: href(app) } : { type: 'button' })}
            onClick={onElegir ? () => onElegir(app) : undefined}
            aria-current={app === actual ? 'true' : undefined}
            className="arte-tira"
          >
            <IconoApp app={app} tam={32} />
            <span className="arte-tira-nombre">{ICONOS_APPS[app].nombre.replace(/^Bling /, '')}</span>
          </Arte>
        ))}
    </nav>
  );
}
