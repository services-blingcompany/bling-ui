export type TipoVerificado = 'persona' | 'premium' | 'empresa' | 'oficial';

/** Empresa con plan de equipo a la que pertenece la cuenta (al estilo de las afiliaciones de X). */
export interface Afiliacion {
  nombre: string;
  /** URL del logo de la empresa; sin logo se muestran sus iniciales. */
  logo?: string | null;
  alias?: string | null;
  /** Adónde lleva al tocarla (perfil de la empresa). */
  href?: string | null;
}

export interface FormaInsignia {
  /** Trazado en una caja de 24 × 24. */
  forma: string;
  /** Degradado del relleno como CSS (variable del tema con respaldo): arriba a la izquierda → abajo a la derecha. */
  desde: string;
  medio: string;
  hasta: string;
  /** Los mismos colores en hex, para donde no hay CSS (React Native). */
  desdeRespaldo: string;
  medioRespaldo: string;
  hastaRespaldo: string;
  /** Color liso (el del medio), para donde no se puede degradar. */
  fondo: string;
  fondoRespaldo: string;
  tilde: string;
  tildeRespaldo: string;
}

export declare const TIPOS_VERIFICADO: readonly TipoVerificado[];
export declare const ROTULOS_VERIFICADO: Record<TipoVerificado, string>;
export declare const INSIGNIAS: Record<TipoVerificado, FormaInsignia>;
export declare const TILDE_INSIGNIA: string;
export declare function tipoVerificado(rol?: string | null, tipoCuenta?: string | null): TipoVerificado | null;
export declare function normalizarVerificado(valor: unknown): TipoVerificado | null;
export declare function normalizarAfiliacion(empresa: unknown): Required<Afiliacion> | null;
export declare function inicialesDe(texto?: string | null): string;
export declare function insigniaSVG(tipo: TipoVerificado | null | undefined, opciones?: { tam?: number; titulo?: string }): string;
