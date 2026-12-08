/**
 * Identidad de una cuenta: foto, nombre y apellido, descripción, insignia de
 * verificado y, del mismo tamaño, el logo de la empresa cuando la cuenta es
 * del equipo de una empresa con plan de equipo.
 *
 *   <Identidad foto={u.avatar} nombre="Ana" apellido="Pérez" alias="ana"
 *              descripcion="Contadora" verificado="persona"
 *              empresa={{ nombre: 'Estudio Gómez', logo: '…' }} />
 *
 * Clases en css/componentes.css (.identidad, .verificado, .afiliacion).
 */
import {
  INSIGNIAS,
  ROTULOS_VERIFICADO,
  TILDE_INSIGNIA,
  inicialesDe,
  normalizarAfiliacion,
  normalizarVerificado,
} from '../identidad/identidad.js';

import { useId } from 'react';

const unir = (...clases) => clases.filter(Boolean).join(' ');

/** Insignia de verificado. Sin `tam` toma el tamaño del texto que la rodea. */
export function InsigniaVerificado({ tipo, tam, titulo, className }) {
  const idUnico = useId();
  const t = normalizarVerificado(tipo);
  if (!t) return null;
  const i = INSIGNIAS[t];
  const rotulo = titulo ?? ROTULOS_VERIFICADO[t];
  const estilo = tam ? { width: tam, height: tam } : undefined;
  const id = `verificado-${t}-${idUnico.replace(/:/g, '')}`;
  return (
    <svg className={unir('verificado', `verificado-${t}`, className)} viewBox="0 0 24 24" style={estilo} role="img" aria-label={rotulo}>
      <title>{rotulo}</title>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: i.desde }} />
          <stop offset="0.5" style={{ stopColor: i.medio }} />
          <stop offset="1" style={{ stopColor: i.hasta }} />
        </linearGradient>
      </defs>
      <path d={i.forma} fill={`url(#${id})`} style={{ stroke: 'none' }} />
      <path d={TILDE_INSIGNIA} fill="none" style={{ stroke: i.tilde }} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Logo de la empresa a la que pertenece la cuenta, del tamaño de la insignia. */
export function Afiliacion({ empresa, tam, className }) {
  const e = normalizarAfiliacion(empresa);
  if (!e) return null;
  const rotulo = `Integrante de ${e.nombre}`;
  const estilo = tam ? { width: tam, height: tam, fontSize: Math.max(7, Math.round(tam * 0.45)) } : undefined;
  const contenido = e.logo ? <img src={e.logo} alt="" loading="lazy" /> : <span aria-hidden="true">{inicialesDe(e.nombre).slice(0, 1)}</span>;
  const props = { className: unir('afiliacion', !e.logo && 'afiliacion-inicial', className), style: estilo, title: rotulo, 'aria-label': rotulo };
  return e.href ? (
    <a {...props} href={e.href}>
      {contenido}
    </a>
  ) : (
    <span role="img" {...props}>
      {contenido}
    </span>
  );
}

/** Nombre con su insignia y su afiliación, en una línea que recorta el nombre y nunca las insignias. */
export function NombreVerificado({ nombre, apellido, verificado, empresa, como: Etiqueta = 'span', className }) {
  const completo = [nombre, apellido].filter(Boolean).join(' ').trim() || 'Sin nombre';
  return (
    <Etiqueta className={unir('identidad-linea', className)}>
      <span className="identidad-nombre" title={completo}>
        {completo}
      </span>
      <InsigniaVerificado tipo={verificado} />
      <Afiliacion empresa={empresa} />
    </Etiqueta>
  );
}

/** Foto de perfil, o iniciales. Las empresas verificadas van cuadradas (como las organizaciones en X). */
export function FotoPerfil({ foto, nombre, tam = 32, cuadrada = false, className }) {
  const estilo = { width: tam, height: tam, fontSize: Math.max(10, Math.round(tam * 0.36)) };
  return (
    <span className={unir('avatar', 'identidad-foto', cuadrada && 'identidad-foto-cuadrada', className)} style={estilo}>
      {foto ? <img src={foto} alt="" loading="lazy" /> : <span aria-hidden="true">{inicialesDe(nombre)}</span>}
    </span>
  );
}

const FOTO = { sm: 24, md: 32, lg: 48 };

/**
 * Identidad completa. tam: sm (listas densas), md (bandejas, comentarios) o
 * lg (cabecera de perfil o de conversación). `href` la vuelve enlace.
 */
export function Identidad({
  nombre,
  apellido,
  alias,
  descripcion,
  foto,
  verificado,
  empresa,
  tam = 'md',
  sinFoto = false,
  href,
  extra,
  className,
}) {
  const completo = [nombre, apellido].filter(Boolean).join(' ').trim() || alias || 'Sin nombre';
  const segunda = [alias ? `@${alias}` : null, descripcion || null].filter(Boolean).join(' · ');
  const Raiz = href ? 'a' : 'div';
  return (
    <Raiz className={unir('identidad', `identidad-${FOTO[tam] ? tam : 'md'}`, className)} href={href}>
      {sinFoto ? null : <FotoPerfil foto={foto} nombre={completo} tam={FOTO[tam] ?? FOTO.md} cuadrada={normalizarVerificado(verificado) === 'empresa'} />}
      <span className="identidad-texto">
        <NombreVerificado nombre={completo} verificado={verificado} empresa={href ? { ...normalizarAfiliacion(empresa), href: null } : empresa} />
        {segunda ? <span className="identidad-descripcion">{segunda}</span> : null}
      </span>
      {extra ?? null}
    </Raiz>
  );
}
