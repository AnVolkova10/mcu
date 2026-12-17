# MCU Archive — guía para agentes

Cronología **in-universe** del multiverso Marvel: cada evento va en el año en que ocurre dentro de la historia, no en el año de estreno. Abarca el MCU (Earth-616), las películas X-Men de Fox (Earth-10005), el universo animado de los 90 y X-Men '97 (Earth-92131), Spider-Noir (Earth-62533), Legion (Earth-19264), las películas y la serie de Blade (Earth-26320), las de Spider-Man de Sam Raimi (Earth-96283), las de Daredevil y Elektra de Fox (Earth-701306), el universo de Spider-Man de Sony (Earth-688), las de Fantastic Four de Tim Story (Earth-121698) y las de The Amazing Spider-Man de Marc Webb (Earth-120703).

App personal: React 19 + TypeScript + Vite + Tailwind 4, publicada en GitHub Pages (`/mcu/`) con cada push a `master`.

## Las dos reglas del contenido

1. **Fecha in-universe siempre.** Si un episodio de 1997 transcurre en 1888, el evento va en 1888. Si una película de 2014 tiene un prólogo en 3600 a. C., ese prólogo es un evento aparte en 3600 a. C.
2. **Auditado vs. legacy.** Cada producción tiene `status`:
   - `audited`: revisada por quien mantiene el proyecto. Tiene que estar 100 % bien; el validador es estricto con ella.
   - `legacy`: heredada de la v1 (HTML de 2021). Puede tener datos imperfectos, pero nunca puede romper la app.

Una producción `audited` puede tener además `verified: true`: pasó la auditoría de `docs/AUDIT_GUIDE.md`. Las `audited` sin verificar vienen de la v2, hecha con Gemini, y pueden tener contenido inventado.

Si una fecha o un dato de canon es dudoso, **preguntá a quien mantiene el proyecto; no inventes**.

## Comandos

| Comando | Para qué |
|---|---|
| `npm run dev` | App local en http://localhost:5173/mcu/ |
| `npm run dev:phone` | Igual, pero visible desde el celu en la misma red: abrí la URL `Network` que imprime la terminal |
| `npm run build` | Valida el contenido, chequea tipos y compila. Correlo antes de terminar cualquier tarea |
| `npm run validate` | Solo valida el contenido (menos de 1 segundo) |
| `npm run content -- find "storm"` | Busca IDs de personajes, objetos, lugares, producciones y facciones |
| `npm run content -- year 1994` | Lista los eventos de un año con su `order` |
| `npm run content -- status` | Producciones auditadas y legacy, con su cantidad de eventos y si están verificadas |
| `npm run content -- unused` | Personajes, objetos y lugares que nada usa |
| `npm run research -- spider-noir-s1` | Junta en `.research/` lo que dicen el archivo, TMDB y las wikis sobre una producción |
| `npm run posters:sync` | Busca en TMDB los pósters que falten y guarda sus rutas en los catálogos |
| `npm run cast:sync` | Busca en los créditos de TMDB quién interpreta a cada personaje en cada universo y lo guarda en `catalog/cast.ts` |
| `npm run portraits:sync` | Busca en las wikis de cada universo la imagen de cada personaje y guarda su dirección en `catalog/portraits.ts` |
| `npm run lint` | ESLint (incluye las reglas de hooks de React) |

## Dónde está cada cosa

```
src/content/            ← DATOS (lo único que se edita para agregar contenido)
  catalog/              universos, series, producciones, personajes, elenco e imágenes (generados), facciones, lugares, cosmos, lo que orbita en Low Earth orbit, gemas, objetos
  events/<produccion>.ts  un archivo por película o temporada
  mergedEvents.ts       ids de eventos unidos a otro: los guardados y los links los siguen
src/domain/             lógica pura sin React: esquema, fechas, sintaxis del texto, índices, filtros, búsqueda
src/features/           pantallas y paneles (timeline, archive, library, search, objects, map…)
  map/earth/            globo con MapLibre GL
  map/cosmos/           escena 3D (React Three Fiber): la posición de cada mundo sale de `layout.ts`
  map/multiverse/       realidades y ramas en SVG
src/shared/ui/          componentes reutilizables (Sheet, Chip, FilterButton, Avatar, SearchSelect…)
src/app/                App, encabezado y router (la URL guarda página, filtros y panel abierto)
scripts/content.ts      herramienta de contenido (validate / find / year / status / unused), solo lectura
scripts/posters.ts      pósters desde TMDB
scripts/cast.ts         elenco desde TMDB; las correcciones van en `CREDITED_AS` y `NOT_THEM`
scripts/portraits.ts    imágenes desde las wikis; las correcciones van en `PAGES` y `FILES`
scripts/research.ts     investigación de una producción, en `.research/` (git la ignora)
scripts/fandom.ts       cliente de las wikis: identificado y lento a propósito
docs/CONTENT_GUIDE.md   receta paso a paso para agregar o corregir contenido
docs/AUDIT_GUIDE.md     cómo auditar una producción con quien mantiene el proyecto
docs/ROADMAP.md         lo que falta
```

## Reglas de trabajo

- **Los guiños se quedan:** los comentarios personales de quien mantiene el proyecto, como *(Dottie I love you)*, no se borran al reescribir un texto. En las producciones `legacy`, que escribió a mano, tampoco se borran sus toques: apartes, caritas, ironías, puteadas y humor, aunque el texto quede medio mezclado. El resto de la redacción se reescribe.
- **Solo lo que se ve en pantalla:** películas y series, con sus flashbacks. Los cómics son otro multiverso, aunque sean oficiales.
- **Para agregar o modificar contenido, seguí `docs/CONTENT_GUIDE.md` paso a paso.** Para auditar una producción, `docs/AUDIT_GUIDE.md`.
- No leas archivos de datos enteros: buscá con `npm run content -- find` o con la búsqueda del editor.
- **Nunca cambies el `id` de un evento, personaje, lugar o producción que ya existe.** Romperías los guardados y los links compartidos. Si unís eventos, el que queda conserva su `id`, y el de cada evento que desaparece va en `src/content/mergedEvents.ts`, que lleva sus guardados y sus links al evento nuevo.
- No edites `src/features/library/legacyEventIds.ts`: es el mapa de migración de los guardados de v2.
- Los colores de personajes, universos y gemas vienen de los datos; la legibilidad del texto se calcula sola (`src/domain/colors.ts`). No agregues CSS por personaje.
- Las producciones no tienen color propio: toman el de su productora (`studios`, en `catalog/productions.ts`), agrupadas como en la lista de Aaron Perris.
- Los pósters se muestran solo en la sección Movies & Series y en la ficha de cada producción. **Nunca en el timeline.**
- Las imágenes de personajes se muestran solo en Characters y en la ficha del personaje. **Nunca en el timeline.** Se muestra al personaje, no al actor: hay una imagen por universo, y quien lo interpreta va en la lista "Played by". Si varios actores lo interpretan en el mismo universo, la imagen es la de la interpretación más reciente. Si falta la imagen, se ve la foto del actor; si falta eso, una silueta.
- **Objetos:** lleva ficha lo que tiene nombre y mueve la trama (alguien lo busca, lo roba, lo usa para algo grande o vuelve en varios episodios), aunque solo pese en su serie; las armas y los trajes especiales, los que ves y sabés de quién son; lo icónico de cómo se ve alguien, como `cosmetic`: el visor de Cyclops, los anteojos de Blade; y los vehículos que sabés de quién son o que mueven la trama: el Blackbird, el Charger de Blade, el Helicarrier. Cada vehículo va en una de cuatro clases, según lo que está hecho para cruzar y no dónde aparece: `land-vehicle`, `watercraft`, `aircraft` o `spacecraft`; el Blackbird llega al espacio y sigue siendo `aircraft`. Una nave donde pasan cosas es un lugar y además lleva ficha de vehículo, y el evento dice que la nave está en ese lugar (`at`). El vestuario común y lo de una sola escena quedan como texto. Un objeto va en los eventos donde hace algo, no en cada aparición. En el texto, las personas van en color de letra y los objetos en color de subrayado, con un color por tipo (`objectKinds`, en `catalog/objects.ts`). Por ahora no llevan imagen. Cada evento dice dónde está cada objeto (`at`), para que su recorrido solo pase por lugares donde estuvo; los materiales y los cosméticos no tienen recorrido propio y no lo llevan. Objects tiene tres vistas: Items, con una columna por tipo; Vehicles (`#/objects/vehicles`), con una columna por clase (tierra, agua, aire y espacio); y las seis gemas del Infinito (`#/objects/stones`), con su propio catálogo. En las producciones `verified` no se usa `==`.
- **Personajes en eventos con varios lugares:** quien no estuvo en todos dice dónde se lo ve (`whereabouts`), para que su recorrido no pase por donde no estuvo. Quien estuvo en todos no lleva entrada.
- `catalog/portraits.ts` y `catalog/cast.ts` se generan: no los edites a mano. Las imágenes son enlaces a Fandom y **nunca se copian al repo**. Tampoco corras `portraits:sync` ni `research` en tareas automáticas: leé "Si la página se hace pública" en `docs/ROADMAP.md`.
- **No uses marvel.com como fuente.** Bloquea a los programas y los términos de Disney prohíben extraer contenido con scripts.
- El estado del mapa vive en la URL (`src/features/map/useMapState.ts`), igual que el del resto de la app.
- **Cada lugar tiene su propio punto en el mapa, y un punto gana a un anillo.** Si la obra solo nombra una zona, o no dice dónde pasó, se elige un punto puntual verosímil y se cuenta en la ficha. `approximate: true` dibuja un anillo y queda solo en los lugares que ya lo tienen.
- **Una casa es un solo lugar.** Lo que cambia con los años va en el texto del evento: la mansión Xavier es una sola entrada, aunque en 1944 todavía no sea escuela.
- **El mapa marca hitos, no todo lo que existe.** Al elegir un universo solo quedan los mundos y las ramas donde pasó algo en ese universo (`hasMilestone` en `src/domain/atlas.ts`). Sin universo elegido se ven todos. La barra de fechas atenúa en vez de ocultar, porque casi ninguna fecha tiene eventos fuera de la Tierra. "Audited only" apaga lo que solo ponen en el mapa producciones sin auditar.
- **Cada mundo del Cosmos tiene su forma.** `look` es la familia (qué tipo de lugar es) y `style` lo distingue dentro de ella. Las puertas (`portalStyles.ts`) arrancan todas en el remolino de la familia y, al entrar al Cosmos, cada una se abre en espiral en su estilo, en un orden al azar. Los planetas y los reinos toman el suyo de `planetStyles.ts`, y los que son más que una superficie (D'Bari en pedazos, Elysian con sus soles y sus lunas, Ego con su cara, que gira para mirar a la cámara, Knowhere, la cabeza cortada de un Celestial, derecha y delante de una nebulosa roja y ámbar, Asgard, la isla que flota con sus cascadas y el Bifröst, con el plato siempre derecho aunque la cámara gire, Jotunheim, que se desmorona, Svartalfheim, un páramo negro sembrado de naves élficas caídas, Sanctuary, el trono de Thanos sobre su roca, delante de una nebulosa, Morag, un desierto de tiza con las ruinas del templo del Orbe, y Xandar, rodeado por los Starblasters de los Nova, y Gangalor, con su barro violeta que brilla) tienen su forma en `Worlds.tsx`. Las estaciones toman el suyo de `stationStyles.ts`, con sus formas en `Stations.tsx`; las naves de Guardians (el Kyln, el Dark Aster, la Milano, la nave de Yondu y la Quadrant) tienen las suyas en `Ships.tsx`. Los nexos toman el suyo de `nexusStyles.ts`: el Imperio Shi'ar es el Cristal M'Kraan, con una galaxia adentro, y se da vuelta entero para mirar a la cámara (su forma también está en `Worlds.tsx`). El validador controla que cada estilo sea de la familia de su mundo. Low Earth orbit son las órbitas de naves y satélites alrededor de la Tierra: líneas finas en el mismo plano que las demás órbitas, no un objeto en una órbita. Por ellas da vueltas una cosita por lo que flota ahí en cada evento, fiel a su obra (`catalog/orbiters.ts`, con las formas en `orbiters.ts` del Cosmos): dos eventos en la misma nave comparten la cosita, y un evento sin entrada da vueltas como un satélite simple. Los filtros las tratan como a los mundos: otra realidad las oculta y otra fecha las atenúa. Los grupos se ordenan en `ORDER`, en `src/features/map/cosmos/layout.ts`. El espacio profundo es una espiral larga y cada mundo nuevo la alarga y corre un asiento a los que van después de él: con cada producción que sume un mundo, o eventos a un mundo del espacio profundo (su nombre crece con la cuenta), volvé a medir que no se tapen los nombres y que ningún mundo quede debajo de los filtros, de la barra de fechas o de la lista de zonas. Otra Tierra no va en el Cosmos: es una rama del Multiverso, y sus lugares van en el globo. Un mundo con dos nombres es uno solo: el Microverso es el Quantum Realm.
- `three` está fijo en `0.186.1` porque `postprocessing` exige `<0.187`. No lo actualices sin revisar eso.
- `.env.local` guarda el token de TMDB. Nunca lo imprimas, lo copies ni lo subas; la app publicada no lo necesita.
- Estilos: tokens en `src/styles/global.css` (`bg`, `surface`, `ink`, `accent`…). Reutilizá `src/shared/ui` antes de crear componentes nuevos.
- Cada página que lista cosas de varios universos lleva el filtro de universos (`UniverseToggles`, con `u` en la URL). La elección sigue de página en página (`useUniverses`, en `src/shared/lib/realities.ts`): una dirección con `u` manda, y si no la tiene, vale la última elegida. Va siempre en un solo renglón: los universos se ordenan de más a menos eventos, y los que no entran pasan al menú «N more» del final (el mapa lo achica con `fit`). En el celular el renglón se desliza de costado, sin menú. Un universo que se suma después de una elección guardada arranca prendido (`known`, en `realities.ts`).
- Todo lo que filtra u ordena es `FilterButton`, en todas las páginas: misma altura, radio y letra. `Chip` es una etiqueta, no un control.
- Títulos: `font-display` es Bebas Neue, que solo tiene mayúsculas y una variante; no le pongas `font-bold`.
- El footer es fijo y su alto es `--spacing-footer`. Todo lo que se fije abajo de la pantalla tiene que dejarle ese lugar.
- En pantallas anchas la primera pantalla termina en una fila entera, a cualquier alto de ventana: las grillas usan `useFitRows` (`src/shared/lib/useFitRows.ts`) y el timeline ajusta su encabezado. Para probar un cambio de layout, mirá varios altos de ventana, no solo el tuyo.
- **Tests:** no agregues suites de tests. La red de seguridad es TypeScript estricto (los IDs están tipados) más el validador de contenido. Es un proyecto personal y los agentes cobran por correrlos.
- Antes de dar algo por terminado: `npm run build` y `npm run lint` sin errores.
- **Git:** se trabaja directo en `master`, sin ramas. Nunca hagas commit ni push sin que te lo pidan. Mensajes en inglés con Conventional Commits (`feat:`, `fix:`, `content:`…).
