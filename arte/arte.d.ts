export type TipoArte = 'ondas' | 'deriva' | 'trama' | 'mosaico' | 'haz' | 'corriente' | 'horizonte' | 'cinta' | 'agua' | 'puntos';
export type AppConArte = 'bling' | 'suite' | 'contable' | 'jobs' | 'chat' | 'cloud' | 'alias' | 'social' | 'pay' | 'shop';

export interface OpcionesArte {
  /** Pone el dibujo y los colores de esa app. Por defecto, los de Bling. */
  app?: AppConArte;
  /** Otro dibujo, con los colores de la app. */
  tipo?: TipoArte;
  /** Otros colores (#rrggbb): el encendido y el profundo. */
  desde?: string;
  hasta?: string;
  /** 'oscuro' (por defecto) o 'claro'. */
  modo?: 'oscuro' | 'claro';
  /** Dónde va el contenido, para apagar ahí el dibujo: 'texto' (izquierda, o abajo si es vertical), 'centro' o 'ninguna'. */
  calma?: 'texto' | 'centro' | 'ninguna';
  /** El mismo número da siempre el mismo dibujo. */
  semilla?: number;
}

export declare const TIPOS_ARTE: readonly TipoArte[];
export declare const ROTULOS_ARTE: Record<TipoArte, string>;
export declare const ARTE_POR_APP: Record<AppConArte, { tipo: TipoArte; desde: string; hasta: string }>;
export declare function resolverArte(opciones?: OpcionesArte): Required<Omit<OpcionesArte, 'app'>>;
export declare function baseArte(opciones?: OpcionesArte): string;
export declare function pintarArte(canvas: HTMLCanvasElement, opciones: OpcionesArte & { ancho: number; alto: number; densidad?: number }): void;
export declare function montarArte(elemento: HTMLElement, opciones?: OpcionesArte): { actualizar(opciones: OpcionesArte): void; destruir(): void };

/** Por dónde asoma el detalle: la esquina de arriba, el pie o la punta derecha de una barra. */
export type LadoDetalle = 'arriba' | 'abajo' | 'derecha';
export interface OpcionesDetalle extends Omit<OpcionesArte, 'modo' | 'calma'> {
  lado?: LadoDetalle;
}
export declare function montarDetalle(elemento: HTMLElement, opciones?: OpcionesDetalle): { actualizar(opciones: OpcionesArte): void; destruir(): void };
