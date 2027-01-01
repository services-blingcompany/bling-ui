# @blingcompany/bling-ui

Sistema visual y **núcleo de marca** del ecosistema Bling. Es la **fuente de verdad** del tema
(antes se copiaba desde el repo `bling` con `theme:sync`) y de los componentes
CSS que nacieron en Bling Contable.

| Pieza | Qué es |
|---|---|
| `css/tema.css` | Los 6 temas del ecosistema (corporate, light, dark, daltonico, horizon, amoled) como variables `--nc-*` / `--bling-*` sobre la clase del `<html>` |
| `css/tokens.css` | Roles derivados (rampa neutra `--rama-*`, `--color-ink/surface/line/strong…`, semánticos `--color-success-*`…), medidas (`--esp-*`, `--radio-*`, `--texto-*`) y el acento |
| `css/identidad.css` | `.identidad`, `.verificado`, `.afiliacion` (aparte para llevarlo solo, como hace el chat) |
| `css/componentes.css` | `.tarjeta`, `.boton-*`, `.insignia-*`, `.campo`, `.selector`, `.pestana(s)`, `.cifra`, `.rotulo-mayus`, `.item-menu`, `.modal`, `.barra-lateral` y `.menu-flotante`, cargadores (`.cargador-*`) y `.esqueleto`, foco visible con teclado |
| `css/fuentes.css` + `fuentes/` | Obel Mono (cifras y rótulos), servida desde el paquete |
| `tailwind/preset.cjs` | Preset para **Tailwind 3**: roles como utilidades (`bg-surface`, `text-ink`, `border-line`, `bg-strong`…), grises y familias de color que siguen al tema, escala del sistema |
| `tailwind/v4.css` | Lo mismo para **Tailwind 4** (`@theme inline`) |
| `colors.cjs` | Paleta institucional `BlingColors` (`bling-*`, `nc-*`); antes en `internal/packages/ui` |
| `marca/` | **Fuente única de la marca**: `marca.json` (nombre, colores), `campana.png` y `logo.svg`. `marca/iconos/` son los favicons y el manifest generados; `marca/apps/`, los íconos de cada app |
| `tema/` | Los temas en JS: `TEMAS`, `aplicarTema`, `temaGuardado`/`guardarTema` (cookie `bling-theme` de `.bling.uy`), `escucharTema`/`enviarTema` y `scriptTemaInicial` para el `<head>` sin destello |
| `react/` | Componentes React comunes: `<Logo>`, `<IconoApp>`, `<Cargador>`, `<PantallaDeCarga>`, `<ReportarProblema>` + `crearClienteReportes`, `<Identidad>` |
| `identidad/` | Tipos de verificado, insignias (SVG) y afiliación a empresa, sin React (para HTML a mano y React Native) |
| `arte/` | Diez fondos dibujados por código, sin imágenes ni dependencias; en React, `<Arte>` y `<TirasApps>`. Estilos en `css/arte.css` |
| `assets/logos/` | `BlingBellNoBg.png` y los logos `BlingLogoBlack/White.svg` |

## Instalación

Repo público. Se instala como tarball del tag (sin git ni token, anda igual en
los builds de Cloudflare):

```bash
npm install "@blingcompany/bling-ui@https://codeload.github.com/services-blingcompany/bling-ui/tar.gz/refs/tags/v0.4.2"
```

### Tailwind 3 (dashboard, shop, internal)

```ts
// tailwind.config.ts
import blingUi from '@blingcompany/bling-ui/tailwind/preset';
export default { presets: [blingUi], content: ['./src/**/*.{ts,tsx}'] };
```

```ts
// layout raíz — ANTES que el CSS con @tailwind utilities
import '@blingcompany/bling-ui/index.css';
import '../styles/globals.css';
```

### Tailwind 4 (contable)

```css
@import "tailwindcss";
@import "@blingcompany/bling-ui/index.css";
@import "@blingcompany/bling-ui/tailwind/v4.css";
```

### Repos que no pueden sumar dependencias (contable)

```bash
node scripts/vendorizar.mjs ../contable/src/styles              # copia en src/styles/bling-ui/
node scripts/vendorizar.mjs ../contable/src/styles --comprobar  # falla si la copia quedó vieja
```

## Barra lateral

La navegación de las apps del ecosistema. Clases CSS, así sirve igual en
React, en HTML o en cualquier framework; cada app pone sus enlaces:

```html
<aside class="barra-lateral" data-compacta="false">
  <div class="barra-lateral-marca"><!-- logo y botón para plegar --></div>
  <nav class="barra-lateral-nav sidebar-scroll">
    <div class="barra-lateral-grupo">
      <p class="barra-lateral-titulo">Cuenta</p>
      <a class="barra-lateral-item" href="/perfil" aria-current="page">
        <svg><!-- ícono de 16 px --></svg>
        <span class="barra-lateral-texto">Mi perfil</span>
      </a>
    </div>
  </nav>
  <div class="barra-lateral-pie">
    <button class="barra-lateral-cuenta" aria-haspopup="menu"><!-- avatar, nombre, email --></button>
  </div>
</aside>
```

- `aria-current="page"` marca la sección activa.
- `data-compacta="true"` la pliega a 64 px: quedan los íconos y se ocultan
  `.barra-lateral-texto`, `.barra-lateral-titulo` y `.barra-lateral-ocultable`,
  así que cada ítem lleva `title` o `aria-label`.
- El menú de la cuenta va en `.menu-flotante` con filas `.item-menu`.
- Fondo blanco en el tema claro (`--nc-bg-100`); el alto lo da el contenedor.

## Identidad y verificados (0.10)

Una sola forma de mostrar a una cuenta en todas las apps: foto, nombre y
apellido, descripción, la **insignia de verificado** y, del mismo tamaño, el
**logo de la empresa** cuando la cuenta es del equipo de una empresa con plan
de equipo (como las afiliaciones de X).

```jsx
import { Identidad, NombreVerificado, InsigniaVerificado, Afiliacion } from '@blingcompany/bling-ui/react';

<Identidad foto={u.avatar} nombre="Lucía" apellido="Fernández" alias="luciaf"
           descripcion="Contadora pública" verificado={u.verificado} empresa={u.empresa}
           tam="md" href="/u/luciaf" />

<NombreVerificado nombre={autor} verificado="empresa" />   {/* una línea, sigue al texto */}
```

| `verificado` | Insignia | Roles del backend |
|---|---|---|
| `persona` | Roseta azul | `USER_PERSONAL_VERIFIED`, `USER_PERSONAL_APPROVED` |
| `premium` | Roseta violeta de 12 puntas | `USER_PERSONAL_PREMIUM` |
| `empresa` | Cuadrado dorado (y foto cuadrada) | `USER_BUSINESS_VERIFIED`, `_APPROVED`, `_PREMIUM` |
| `oficial` | Escudo grafito | staff de Bling |

- El backend manda `verificado` y `empresa` (`{ nombre, alias, logo }`) ya
  resueltos. Para respuestas que sólo traen el rol: `tipoVerificado(rol, tipoCuenta)`
  de `@blingcompany/bling-ui/identidad`. `is_verified` es el correo confirmado y
  **no** cuenta como verificado.
- Degradados fijos en los seis temas (`--verificado-<tipo>-desde/-medio/-hasta/-tilde`),
  sin borde: la insignia se reconoce igual en todas partes. Cada tipo tiene además su forma.
- Tamaños: `sm` (foto 24, insignia 12), `md` (32 y 14) y `lg` (48 y 18). Sin
  `.identidad` alrededor, la insignia mide 1em del texto.
- El nombre se recorta con «…»; la insignia y el logo nunca.
- HTML a mano: `insigniaSVG(tipo, { tam })`. React Native: `INSIGNIAS[tipo]`
  trae el trazado (caja de 24) y el degradado en hex.

## Cargadores

Varios estilos para que esperar no sea siempre el mismo círculo. Toman el
color del texto; `.cargador-marca` los pinta con el amarillo de Bling, y
`.cargador-sm` / `.cargador-lg` cambian el tamaño.

| Clase | Hijos `<i>` | Qué hace |
|---|---|---|
| `cargador-rayas` | 12 | Rayitas en ronda que se van apagando |
| `cargador-barras` | 5 | Barras que suben y bajan en ola |
| `cargador-puntos` | 3 | Puntos que saltan |
| `cargador-anillo` | 0 | Arco que gira |
| `cargador-onda` | 2 | Círculos que se expanden desde el centro |
| `cargador-linea` | 0 | Avance indeterminado a lo ancho |

```html
<span class="cargador cargador-rayas cargador-lg" role="status" aria-label="Cargando">
  <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
</span>
```

`.esqueleto` marca el lugar de un dato que todavía no llegó, con un brillo que
pasa. Con «reducir movimiento» todo sigue animando, más lento.

## Estados y componentes (0.6)

**Regla de estados.** «Elegido» se marca con la tinta del tema (neutro), como la
pestaña activa y la sección actual de la barra lateral; el foco, con el anillo
común (`--nc-border-focus`). El amarillo de marca queda para la marca (logo,
`.cargador-marca`), nunca para un estado.

Estados de los controles: `:active` (presionado), `aria-busy="true"` en `.boton`
(anillo de carga sin cambiar el ancho), `aria-invalid="true"` en `.campo` y
`.selector`, `aria-pressed` en `.opcion` y `.chip`, `aria-current="page"` en la
paginación y las migas.

| Clase | Para qué |
|---|---|
| `.boton-pildora` | Botón con extremos redondos y compensación óptica |
| `.interruptor` | `<input type="checkbox" role="switch">` |
| `.campo-con-icono` | Campo con un ícono a la izquierda |
| `.grupo-campo`, `.ayuda`, `.ayuda-error` | Rótulo, campo y ayuda o error debajo |
| `.aviso` (+ `-info`, `-exito`, `-alerta`, `-peligro`, `.aviso-titulo`) | Aviso dentro de la página |
| `.notificaciones`, `.notificacion` (+ `-exito`, `-peligro`) | Notificación flotante |
| `data-pista="Texto"` | Pista (tooltip) con el puntero o el foco |
| `.avatar` (+ `-sm`, `-lg`) | Iniciales o imagen |
| `.paginacion` | Páginas, con la actual en `aria-current="page"` |
| `.vacio`, `.vacio-icono`, `.vacio-titulo`, `.vacio-texto` | Estado vacío |
| `.progreso` (+ `-exito`) | `<progress>` con valor |
| `.acordeon` | `<details>` con `<summary>` |
| `.migas` | Migas de pan |
| `.chip` | Filtro que se activa con `aria-pressed` |
| `.atajo` | Atajo de teclado (`<kbd>`) |
| `.separador`, `.item-menu-peligro` | Línea sólida; ítem de menú de peligro |

**Demo.** `npm run demo` compila la parte React y abre http://localhost:4173/demo/:
un catálogo con la barra lateral nueva, todos los componentes, sus estados, las
dos densidades y los seis temas. `npm test` comprueba que cada clase
de la demo exista en `css/componentes.css`. Las correcciones ópticas siguen
`docs/precision-grafica.md`.

## Densidad y controles (0.7)

**Dos densidades.** Compacta por defecto (controles de 32 px, texto de 12 px)
para paneles y tablas; cómoda con `data-densidad="comoda"` en `<html>` o en un
contenedor (40 px, texto de 14 px). Los paddings, alturas e íconos salen de los
tokens (`--alto-control`, `--alto-control-compacto`, `--alto-control-lg`,
`--esp-control`, `--icono-control`, `--alto-fila`), nunca de números sueltos.
Tamaños: `.boton-sm` / `.boton-lg`, `.campo-lg`.

**Foco y elegido.** Foco: borde y anillo con el color de foco del tema
(`--anillo-campo`). Elegido: la tinta del tema. Están en `css/controles.css`,
que `index.css` ya importa.

| Clase | Para qué |
|---|---|
| `.grupo-botones`, `.contador` | Botones pegados; contador dentro de botones, pestañas o la barra lateral |
| `.campo-compuesto` (+ `.campo-prefijo`, `.campo-sufijo`, `.campo-accion`) | Campo con ícono, prefijo, sufijo y acciones (limpiar, ver contraseña, ±) |
| `.select-*` | Las piezas del `<Select>` de React |
| `.buscador`, `.paleta-*` | Disparador de búsqueda y paleta de comandos |
| `.barra-lateral-buscar`, `.barra-lateral-sub`, `summary.barra-lateral-titulo` | Barra lateral con buscador, subítems y grupos que se pliegan; el activo lleva una barrita |
| `.barra-superior` (+ `-titulo`, `-acciones`) | Barra de arriba de cada vista |
| `.pestanas-linea`, `.pestana-linea` | Pestañas subrayadas |
| `.tarjeta-interactiva` | Tarjeta que responde al puntero |

**React** (`@blingcompany/bling-ui/react`, sin dependencias nuevas):

```tsx
<Select opciones={[{ valor: 'mvd', etiqueta: 'Montevideo', grupo: 'Área metropolitana' }]} valor={v} onCambio={setV} buscable />
<Select multiple opciones={idiomas} valor={elegidos} onCambio={setElegidos} />
<Buscador onAbrir={() => setAbierta(true)} />
<PaletaComandos abierta={abierta} onCerrar={() => setAbierta(false)} grupos={[{ titulo: 'Secciones', items }]} />
usarAtajo('k', () => setAbierta(true)); // Ctrl K (⌘ K en Mac)
```

El select se maneja con el teclado (flechas, Inicio, Fin, Enter, Esc y la
primera letra), busca sin importar los acentos y se abre hacia arriba si no hay
lugar abajo.

## Gráficas, indicadores y tablas (0.8)

`css/datos.css` (ya en `index.css`) y componentes React en SVG propio, sin
dependencias. Siguen la guía de visualización de datos:

- **Paleta de series** `--grafica-1` a `--grafica-8`, validada contra las
  superficies de los seis temas: en los oscuros pasa todos los controles; en el
  claro, agua, amarillo y magenta quedan debajo de 3:1, así que cada gráfica
  lleva leyenda, pista y la tabla «Ver los datos». Las series se asignan en ese
  orden y nunca se reciclan: una novena va a «Otros».
- Un solo eje, marcas finas (barras de hasta 24 px con punta redondeada, líneas
  de 2 px, área al 10 %), cuadrícula de 1 px, el texto siempre en la tinta del
  tema (nunca en el color de la serie).
- Pista con el puntero y con el teclado (Tab y flechas), etiqueta accesible con
  el resumen y «Ver los datos» en tabla.

```tsx
<TarjetaIndicador etiqueta="Vacantes activas" valor={1284} delta={8.4} periodo="vs. octubre" tendencia={ultimos12} />
<GraficoLineas categorias={semanas} series={[{ nombre: 'Montevideo', valores }]} area />
<GraficoBarras categorias={deptos} series={[{ nombre: 'Octubre', valores: oct }, { nombre: 'Noviembre', valores: nov }]} />
<BarraSegmentada partes={[{ nombre: 'Presencial', valor: 728 }, { nombre: 'Remoto', valor: 176 }]} alta />
<Sparkline valores={ultimos12} />
<Tabla columnas={columnas} filas={filas} seleccionable altoMaximo={320} acciones={(ids) => <button className="boton boton-secundario boton-sm">Pausar</button>} />
```

| Pieza | Qué hace |
|---|---|
| `TarjetaIndicador` (`.indicador`) | Número, variación con flecha (verde o rojo según si subir es bueno) y tendencia |
| `GraficoLineas` | Evolución en el tiempo, una o varias series, con área opcional |
| `GraficoBarras` | Comparar categorías; agrupadas con varias series; `etiquetas` con una sola |
| `BarraSegmentada` | Partes de un total: fina (8 px) o alta (28 px) con el porcentaje adentro si entra |
| `Sparkline` | Tendencia chica: gris, con el último tramo en el color 1 |
| `Tabla` (`.tabla-contenedor`, `.tabla-orden`, `.tabla-acciones`) | Orden por columna (`aria-sort`), selección de filas con «elegir todas» y encabezado fijo |

## Marca: íconos, logo, tema y reportes

Todas las apps usan lo mismo; nadie guarda su propia copia a mano.

**Favicons.** Copiar los íconos a la carpeta pública (y sumar el chequeo a las pruebas):

```bash
node node_modules/@blingcompany/bling-ui/scripts/instalar-marca.mjs public
node node_modules/@blingcompany/bling-ui/scripts/instalar-marca.mjs public --comprobar
```

En el `<head>` (en Next, `metadata.icons` + `manifest`):

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
```

**Tema.** `scriptTemaInicial('light')` en el `<head>` y, al cambiar, `aplicarTema(t)` + `guardarTema(t)`.
El tema elegido se guarda en la cookie `bling-theme` de `.bling.uy`: lo comparten www, dashboard, jobs e
internal (localStorage es por subdominio y queda sólo de respaldo).
Para que una pestaña abierta siga el cambio hecho en otra app sin recargar:
`useEffect(() => escucharTema((t) => { setTema(t); aplicarTema(t); }), [])` (cookie al instante donde hay
`cookieStore`, si no al volver a la pestaña). Una app que muestra otra en un marco (el minichat de Contable)
le pasa el tema con `enviarTema(iframe.contentWindow, t)`; el marco lo toma con el mismo `escucharTema`.
La lista `TEMAS` trae nombre, detalle y colores de muestra para el selector.

**Reportes.** El mismo modal en todas las apps, contra `/api/v1/reports`:

```tsx
import { ReportarProblema, crearClienteReportes } from '@blingcompany/bling-ui/react';
const cliente = crearClienteReportes(process.env.NEXT_PUBLIC_API_URL ?? '');
<ReportarProblema abierto={abierto} onCerrar={() => setAbierto(false)} app="dashboard" cliente={cliente} />
```

`pedirEmail` suma el campo de correo para quien no inició sesión. Se manda solo
la ruta, el navegador, la resolución y el tema en `meta` (con `meta.app`).

**Logo y cargadores.** `<Logo alto={28} />` (texto en el color del tema, campana
en `--nc-brand`), `<Cargador variante="rayas" />`, `<PantallaDeCarga mensaje="…" />`.

**Íconos de las apps (0.11; Alias y Suite desde 0.12; Social, Pay y Shop desde
0.14).** Chat, Cloud, Jobs, Contable, Alias, Suite, Social, Pay y Shop tienen ícono propio
en `marca/apps/` (24×24, en `currentColor`: siguen el color del texto en los
seis temas, sin variantes clara y oscura). Van donde hoy hay un ícono genérico
que representa a la app: catálogos, accesos, el lanzador.

```tsx
import { IconoApp, APPS_CON_ICONO } from '@blingcompany/bling-ui/react';
<IconoApp app="jobs" tam={20} />                    // decorativo, junto al nombre escrito
<IconoApp app="chat" titulo="Abrir Bling Chat" />   // solo, lo anuncian los lectores de pantalla
```

- Sin `titulo` lleva `aria-hidden`; con `titulo`, `role="img"` y `<title>`.
- Cada copia usa su propio id de máscara, así se puede repetir en la página.
- Contable se lee desde 20 px y Suite desde 24; más chicos se empastan.
- Sin React: `@blingcompany/bling-ui/marca/apps/<app>.svg` (en `<img>` toma el
  color negro; en línea, el del texto).
- Para sumar o cambiar uno: su SVG en `marca/apps/`, su nombre en
  `marca/apps/apps.json`, `npm run marca` y el tipo `AppConIcono` en
  `react/index.d.ts`. El editable del diseño (Forma) está en
  `docs/marca/bling-company-logos.pack.forma.json`.

**Íconos para el celular (0.14).** Un color por app, en degradé suave, con el
dibujo en trazo blanco. Los colores están en `marca/apps/colores.json` y no se
repiten. La app principal (Bling) sigue con la campana amarilla sobre negro.

```bash
npm run marca:movil -- chat ../mi-app/assets
```

Deja `icon.png` y los tres de Android (`android-icon-foreground`, `-background` y
`-monochrome`), para `icon` y `android.adaptiveIcon` en `app.json`. Para una app
que no va en este repo, se le pasa su SVG y los dos colores.

## Arte y detalles (0.15)

Diez dibujos hechos por código en un `<canvas>`: se pintan una vez, al estar por
verse, con el tamaño y los colores justos. La misma `semilla` da siempre el mismo.

| App | Dibujo | App | Dibujo |
|---|---|---|---|
| Bling (por defecto) | `ondas` | Cloud | `corriente` |
| Suite | `haz` | Alias | `trama` |
| Contable | `mosaico` | Social | `agua` |
| Jobs | `deriva` | Pay | `puntos` |
| Chat | `cinta` | Shop | `horizonte` |

```tsx
import { Arte, TirasApps } from '@blingcompany/bling-ui/react';

<Arte app="contable" calma="texto" encender className="arte-portada">
  <h2 className="arte-titulo">Título</h2>
  <p className="arte-texto">Una línea de apoyo.</p>
  <div className="arte-acciones"><button className="boton boton-primario">Empezar</button></div>
</Arte>
<TirasApps apps={['contable', 'jobs', 'chat']} actual="jobs" href={(app) => `/suite/${app}`} />
```

Sin React: `montarArte(elemento, { app: 'jobs', calma: 'texto' })` de `@blingcompany/bling-ui/arte`.

**En lo que se ve siempre** (menú, riel, barra de arriba) va `<ArteDetalle>` (0.16): el
dibujo asoma por un lado, se funde con el fondo y sigue el tema solo. Va detrás del contenido: el
contenedor lleva `position: relative` y su propio plano (`isolate` o un `z-index`). No recibe clics ni lo leen los lectores de pantalla.

```tsx
<aside className="barra-lateral relative isolate"><ArteDetalle app="chat" lado="arriba" />…</aside>
```

`lado`: `arriba` (esquina de un menú), `abajo` (pie de un riel angosto) o `derecha` (barra
horizontal). Sin React: `montarDetalle(span, { app, lado })`. Es lo único que convive con
datos en pantalla, porque no queda detrás de ellos.

- `calma` apaga el dibujo donde va el contenido: `texto` (izquierda; abajo si es
  vertical), `centro` o `ninguna`. Si hay texto encima, siempre poner una.
- `modo="claro"` para fondos claros; `tipo`, `desde` y `hasta` cambian el dibujo o los colores.
- `encender`: una onda lo descubre una sola vez (se omite con «reducir movimiento»).
- Uno por pantalla como mucho, y nunca detrás de tablas ni formularios.

| Clase | Para qué |
|---|---|
| `.arte-portada` (+ `-compacta`) | Encabezado de sección; compacta, para avisos |
| `.arte.vacio` | Estado vacío con dibujo |
| `.arte-acceso`, `.arte-acceso-formulario` | Inicio de sesión: dibujo y formulario |
| `.arte-tiras`, `.arte-tira` | Una tira por app; en el celular, filas |
| `.detalle-luz`, `.detalle-cruces`, `.detalle-puntos`, `.detalle-cuadricula` | Detalles finos para tarjetas, sólo CSS; color en `--detalle-color` |

La muestra está en `demo/arte.html` (`npm run demo`).

## Cómo hacer un rebrand

1. Cambiar lo que corresponda en `marca/`: `marca.json` (nombre, colores),
   `campana.png` (cuadrada, fondo transparente, ≥ 512 px) y/o `logo.svg`
   (formas del texto en blanco `#fff`, las de marca en `#fc0`).
2. Si cambia el color de marca, también `--nc-brand` en `css/tema.css`.
3. `npm run build` (regenera íconos, logo y el bundle de React) y `npm run verificar`.
4. Mirar `marca/iconos/`, subir `version`, commit y tag `vX.Y.Z`.
5. En cada app web (auth, dashboard, jobs, internal, presentations): subir el
   tag de bling-ui, correr `instalar-marca.mjs` sobre su carpeta pública (sus
   pruebas fallan hasta hacerlo) y desplegar. auth, dashboard e internal llevan
   basePath en `metadata.icons`; presentations usa `public/favicon`.
6. Escritorio: en launcher, copiar la campana nueva a `assets/BlingBellNoBg.png`
   y correr `npm run icons` (mismo cuadrado que acá); copiar `assets/icon.png`
   e `icon.ico` a `contable/assets/`. En contable, además, copiar
   `favicon.ico`, `favicon.svg` y `apple-touch-icon.png` a `src/assets/marca/`
   (contable no suma dependencias).

## Reglas del sistema

- Bordes de un píxel en vez de sombras; las sombras, sólo en lo que flota
  (menús, modales).
- Sin vidrio esmerilado ni degradés decorativos. La excepción es el arte (0.15),
  y sólo en portadas, accesos, avisos y vacíos.
- Las paletas institucionales no se tocan; los colores se piden por rol
  (`text-ink`, `bg-surface`, `text-success-soft`), nunca con hex sueltos.
- Títulos en tipo oración; textos en castellano rioplatense.

## Versionado

Cada cambio publicado lleva un tag `vX.Y.Z` y los repos fijan esa versión.
Verificar antes de etiquetar:

```bash
npm run verificar
```
