# Guía de auditoría

Receta para auditar una producción **junto a quien mantiene el proyecto**, una por vez. Salió de auditar *Eyes of Wakanda*, la primera.
Para cargar contenido nuevo o corregir un dato suelto, la receta es `docs/CONTENT_GUIDE.md`.

## 0. Qué significa cada estado

| Estado | Qué dice | Validador |
|---|---|---|
| `legacy` | Viene del HTML de 2021. Puede tener datos imperfectos | Solo que no rompa nada |
| `audited` | Cargada o revisada en la v2, con Gemini. **No está garantizada**: hay texto inventado | Estricto con fechas, lugares y personajes |
| `verified: true` | Pasó esta auditoría, con la aprobación de quien mantiene el proyecto | Además, en las series cada evento dice su `segment`, ningún lugar comparte su punto exacto del mapa, los objetos van enlazados y dicen dónde están |

Nunca pongas `verified: true` sin esa aprobación. El orden de trabajo está en `docs/ROADMAP.md`.

## 1. El flujo

**1. Investigá.**

```bash
npm run research -- spider-noir-s1
npm run research -- spider-noir-s1 "Ben Reilly" "Silvermane"    # suma páginas de personajes o lugares
```

Deja todo en `.research/<produccion>/`, que git ignora: lo que dice hoy el archivo (`archive.md`), TMDB (`tmdb.md`) y las wikis (`wiki/`). Corrélo a mano: va lento a propósito, y si lo repetís solo pide las páginas que faltan.

Las páginas de episodios tienen una sección `Items`. Pedí también la página de cada objeto: ahí aparecen conexiones entre episodios. En *Eyes of Wakanda*, el colgante que Nkati pierde en el E1 es el que B'Kai busca en el E2.

**2. Compará cada dato contra las fuentes** (sección 2). Partí de que el texto de la v2 puede estar inventado, aunque suene convincente. En *Eyes of Wakanda* no existían la lanza de Memnon, el laberinto de Cnosos ni la Valquiria de las Nornas.

**3. Presentá una ficha y esperá la aprobación.** No toques el repo antes. La ficha va en el chat y tiene, por evento: fecha y de dónde sale, lugares en orden, personajes, objetos y dónde está cada uno, muertes, qué cambia respecto de la v2 y qué es nuevo. Al final, las dudas numeradas, con tu recomendación en cada una. Si quien mantiene el proyecto no recuerda un dato, decidí con las fuentes, decí qué elegiste y anotá las dudas que queden sin resolver. Si aparece una perlita, como que la película pinta Villa Gesell con montañas nevadas, contala: a quien mantiene el proyecto le gusta.

**4. Aplicá** lo aprobado, con las recetas de `docs/CONTENT_GUIDE.md`, y agregá `verified: true` en `productions.ts`.

**5. Sincronizá y mirá con tus ojos.**

```bash
npm run cast:sync
npm run portraits:sync
npm run content -- unused      # lo que quedó sin usar
npm run build
npm run lint
```

Abrí la app y mirá: la producción filtrada en el timeline, las fichas de cada personaje nuevo, los lugares en el mapa, un recorrido (*Trace this journey*). Revisá las imágenes una por una: las wikis reciclan páginas.

**6. Commit sin publicar.** Directo en `master`, sin ramas, con `content:`. El push publica la página: esperá a que te lo pidan.

## 2. Fuentes, en este orden

1. **Lo que dice la pantalla:** carteles de fecha y lugar, y diálogos. Los transcripts de las wikis son la mejor forma de leerlos. Scraps from the Loft tiene los de series recientes: se leen con la herramienta web, porque el sitio no deja entrar scripts. Para películas, Springfield! Springfield! (`movie_script.php?movie=<slug>`) deja bajar el texto con un cliente identificado. Bajalo y buscá las frases: el resumen de la herramienta web inventó el orden de las escenas de *First Class*. No trae los carteles de pantalla, que siguen saliendo de las wikis.
2. **Wikipedia y fuentes oficiales**, incluidas entrevistas a quienes hicieron la obra. **marvel.com no se usa.**
3. **Wikis de fans.** Marvel Database y la wiki de cada universo se equivocan y se contradicen: citan el episodio cuando pueden, y esa cita es lo que vale.
4. **Recaps escena por escena,** como los de Laughing Place. Cuando no hay transcript son la mejor segunda fuente: cuentan lo que se ve, aunque no siempre identifican los objetos. Una reseña suelta no alcanza: una ponía el Reino del León en el mar Egeo, y las dos wikis dicen océano Índico.

**Solo lo que se ve.** Cuentan la obra y sus flashbacks. Los cómics no entran, aunque sean oficiales: son otro multiverso. Si una wiki cita un cómic o un libro, ese dato no vale, y una escena que solo existe ahí no es un evento.

**El orden de los episodios es el de Disney+,** que es el de producción. Marvel Database y uncannyxmen numeran por fecha de emisión, así que mapeá cada episodio por su título antes de usarlos: en *X-Men: The Animated Series* T3 entran tres episodios que se emitieron dos años tarde, y otros tres pasan a la T4.

Un dato que no aparece en dos fuentes es una duda y va a la ficha. Si la memoria de quien mantiene el proyecto choca con una fuente, gana esa memoria. **Nunca completes un dato con lo que suena probable.**

## 3. Reglas

### Eventos

- Un evento es un conjunto de sucesos unidos por tiempo, lugar o relato. Tiene que poder intercalarse con los eventos de otras producciones.
- **El tiempo manda.** Seis semanas no cortan un evento; seis meses sí. Una película que abarca años tiene muchos eventos.
- **Unos días en la misma ciudad son un evento, aunque pasen muchas cosas.** El texto va en párrafos cortos, uno por día o por noche. Se parte por un año nuevo o porque la historia se va a otra ciudad o a otro mundo, sin irse al otro extremo: *Blade* (1998) tiene tres eventos, el nacimiento de Eric en 1967, los tres días en Los Ángeles y el epílogo en Moscú.
- **Un viaje en el tiempo son eventos separados:** uno en cada época.
- **Si la obra muestra dos versiones del mismo momento, la que se borra es una rama con `erased: true`,** aunque dure un solo año, y sus muertes van en ella. En *X-Men: The Animated Series* T2, el primer 1993, el que Cable deshace, es la rama `first-1993`. Las reglas son las de cada obra: en el MCU cambiar el pasado no borra nada, abre una rama.
- **Cada realidad lleva su número.** El que le da Marvel Database, fijo (`Earth-17040`) o provisorio (`Earth-TRN1067`), va en `designation`: todos cuentan. Una rama que sale de otra rama lleva `parent`: en *Legion*, el futuro de la Syd del futuro cuelga de la línea original. Una realidad que la obra no fecha, como las vidas del capítulo 14 de *Legion*, queda en el texto con su número.
- **Otra Tierra es una rama, no un mundo del Cosmos.** Si la obra visita otra realidad, sus eventos van en una rama de su universo, con su número, y sus lugares van en el globo, en su ciudad. Si la obra no dice cuándo se separa, la rama sale el año en que la vemos y su `description` lo aclara: así están los tres mundos de las Spider Wars, en 1997.
- **Los flashbacks se deciden caso por caso.** Si solo recuerdan algo que ya está contado, no suman. Si muestran algo que no está en otro lado, proponé un evento en la ficha. Un recuerdo sin fecha no entra, ni siquiera en el texto: en *X-Men: The Animated Series* T1 quedaron afuera Xavier conociendo a Magnus "después de una guerra" y el primer beso de Rogue.
- **Las versiones oficiales de una película también cuentan.** Lo que solo pasa en una de ellas, como el Rogue Cut de *Days of Future Past*, entra al texto diciendo de qué versión es. Las muertes y los lugares siguen a la versión de cines.
- **Lo que pasa en otro año va en su propio evento, siempre.** El texto de un evento no cuenta sucesos de otro año, ni de pasada: en *Legion*, Charles y Gabrielle se conocen en el hospital en un evento de c. 1946, no en una oración del de 1955. Un epílogo que cae en otro año también es otro evento. Si otra producción lo muestra, usá `alsoIn`.
- **Una producción menor se condensa, sin perder información.** Si pasa todo en pocas semanas, juntá episodios en un mismo evento, con un párrafo por episodio. *Spider-Noir* tiene cuatro eventos en 1933 para sus ocho episodios, y conserva lugares, personajes y muertes.
- **Las series de episodios sueltos, como las animadas de los 90, van con un evento por historia que cambia algo.** Queda sola la historia que deja algo distinto: una muerte que importa, un secreto de familia, un casamiento, alguien que aparece y vuelve. También la que le importa al multiverso: viajes en el tiempo, otras realidades, amenazas cósmicas. Los episodios de "villano de la semana" de una temporada van todos en un evento, con una oración cada uno. Lo que pasa en otro año o en otra rama sigue aparte. Los personajes, lugares, muertes y objetos no se pierden: los que el texto ya no nombra pasan a `cast` y `objects`. Una serie que cuenta una sola historia, como *X-Men '97*, conserva un evento por arco.

### Fechas

- **Siempre exacta si se puede.** Si estamos al menos 60 % seguros del año, va sin `approx`, aunque no aparezca en un cartel: la muerte de Ruby es 1928 por su tumba y por "hace cinco años", y *Blade II* es 1999 porque a Whistler se lo llevaron "hace dos años", en 1997.
- Año dicho en pantalla: exacto, sin `approx`.
- **El guion manda, no el año de estreno.** Si la obra nunca dice el año, se deduce de lo que muestra y dice (épocas, edades, "hace 30 años") y de cómo la lee la gente (wikis, TV Tropes). El año de estreno no es la fecha por defecto: *Legion* se ve de posguerra y va en c. 1955 y c. 1986–1988, aunque se estrenó en 2017.
- **`approx: true` queda para lo que no llega a ese 60 %:** una época sin año, como *Legion*; un número grande y redondo, como "500 años después"; o un año que da una sola wiki y la obra contradice, como el c. 2004 de *X-Men*.
- Fecha relativa: se calcula desde una fecha firme y se escribe el año calculado, no un número redondo. Un número chico dicho en la obra da el año exacto: "hace diez años" pone la muerte de T'Chaka en 1985. Uno grande y redondo lleva `approx`: *Eyes of Wakanda* tiene 1896 + 500 = `{ year: 2396, approx: true }`.

### Lugares

- **Todos los lugares del evento, en el orden del relato.** Así pasa por ellos *Trace this journey*.
- **Solo lo que la obra nombra.** Si dice *Creta*, el lugar es Creta, no el palacio de Cnosos.
- **Dos lugares nunca comparten un punto exacto.** Un pin compartido hace parecer que todo pasó en el mismo sitio. Si son lugares distintos, cada uno lleva su coordenada, aunque la ciudad sea la misma.
- **Un punto gana a un anillo.** Si la obra solo nombra una zona, elegí un punto puntual verosímil, aunque no se sepa tan exacto. Si una fuente dice el lugar, va ese lugar: la playa de *First Class* es Bahía de Cochinos porque lo dicen las wikis. `approximate: true` dibuja un anillo y queda solo en los lugares que ya lo tienen.
- **Una casa es un solo lugar.** Lo que cambia con los años va en el texto del evento: la mansión Xavier es una sola entrada, aunque en 1944 todavía no sea escuela.
- **Mirá en el mapa qué queda alrededor de cada pin nuevo.** Las Seychelles parecían un buen lugar para el Reino del León, en el océano Índico, pero ahí está Genosha. El validador solo detecta puntos idénticos: dos lugares casi iguales se ven como uno.
- **Un lugar que la obra no sitúa se deduce.** Elegí un punto verosímil y contalo en la ficha. Lo que no se sabe no puede terminar todo en el mismo punto.
- **Wakanda** está al norte del lago Turkana, según el *Marvel Atlas*.
- Un lugar fuera de la Tierra usa `node`. Si tiene una puerta conocida en la Tierra, esa puerta es otro lugar: *K'un-Lun* tiene `kun-lun-gate`, en el Himalaya, y `kun-lun-heavenly-gate` en el Cosmos. Otra Tierra no es un lugar fuera de la Tierra: sus lugares llevan coordenadas, como la Nueva York de Spider-Carnage.
- **Un mundo con dos nombres es un solo mundo del Cosmos.** Antes de crear uno, fijate si ya está con otro nombre. El lugar conserva el nombre que le da su obra, y el mundo, el más conocido: el Microverso de *Fantastic Four* es el Quantum Realm, y el Axis of Time de *X-Men* es The Time Between Time.
- **Cada mundo del Cosmos tiene su propia forma.** La familia (`look`) dice qué tipo de lugar es: planeta, puerta a una dimensión, cristal, estación o estrella. El estilo (`style`) dice cuál es: una puerta arranca en el remolino de la familia y, al entrar al Cosmos, se abre en su estilo. Si la producción que auditás usa un mundo que todavía no tiene el suyo, se elige con quien mantiene el proyecto en una hoja de opciones dibujadas. El mundo va junto a los de su grupo, en `ORDER` (`src/features/map/cosmos/layout.ts`).

### Personajes

- **Ficha para todo personaje con nombre que influye en la trama.**
- **Un cameo también cuenta.** Si el personaje ya tiene ficha, se nombra en el texto con su enlace y su ficha suma una nota para esa versión, como Doctor Strange en *X-Men: The Animated Series* T3. Si no tiene ficha, se nombra sin enlace y no lleva ficha nueva. Lo que solo se ve en una pantalla de otra época no es un cameo de ese momento: las imágenes del pasado cambiado en la computadora de Cable, en 3999, no ponen a Colossus en 3999.
- **Solo se enlaza a quien se ve o se oye en el evento:** en persona, en un video o una pantalla, por radio, por teléfono o en un mensaje de voz. Un holograma cuenta solo si es la persona hablando a través de él; una proyección o una simulación, no: los hologramas de Iron Man, War Machine y Ultimo peleando en *Fantastic Four* quedan como texto. Quien aparece en un flashback se enlaza en el evento de la fecha del flashback, no en el que lo recuerda. Lo que la obra cuenta sin mostrarlo va igual en su fecha, y quienes estuvieron ahí se enlazan con `[]`: la bebé Skye en Hunan, Frost la noche en que muerde a Vanessa. A quien solo se nombra, o aparece en una foto, un retrato, una revista o un expediente, no se lo enlaza: queda como texto, porque el enlace lo suma al elenco del evento y a su recorrido. Las excepciones las decide quien mantiene el proyecto, una por una; por ahora son dos, cada una el tema de su corto: el Mandarín de *All Hail the King* y Blonsky en *The Consultant*. Y al revés: si se sabe quién es alguien que la obra no nombra, se lo nombra y se lo enlaza, como a Gustav Fiers, el hombre de las sombras de *The Amazing Spider-Man*.
- **Una visión, un sueño o una alucinación no enlaza a quien no está, aunque se lo nombre:** queda como texto, y la nota de su ficha lo cuenta. La imagen de Norman Osborn que le pide venganza a Harry en el espejo, en *Spider-Man 2*, no pone a Norman en 2004. En cambio, quien está de verdad, aunque sea de lejos o solo con la mente, como en el plano astral de *Legion*, sí cuenta.
- Personajes sin nombre o que no cambian nada: `**negrita**` o nada.
- **Un evento puede no tener personajes.** Si nadie con nombre aparece, no se enlaza a nadie para llenar: el aviso de turismo de *Come to Wakanda* no tiene personajes, y en la escena de Essex de *Apocalypse* no está Logan, solo su sangre.
- Un mismo nombre puede ser dos personas: Jorani es Iron Fist, pero no la ficha `iron-fist`, que es Danny Rand. Enlazar la ficha equivocada también le suma un crédito falso.
- Y una misma persona en otro universo es la misma ficha, con una nota para esa versión: la Silver Fox animada es `kayla-silverfox`, y su Maverick, `agent-zero`.
- Revisá `status` contra la obra. En la v2 había muertes que nadie vio en pantalla.
- Si la obra deshace una muerte, no va en `deaths`: a Weapon XI le cortan la cabeza, pero en la escena post-créditos abre los ojos.
- Un nombre que solo existe en los cómics no va en la ficha, aunque lo usen las wikis: Wraith no se llama *Kestrel* en *X-Men Origins: Wolverine*.
- **El recorrido de un personaje sale de dónde se lo ve.** En un evento con varios lugares, quien no estuvo en todos lleva `whereabouts` con los suyos, en el orden de la historia. Estar es que se lo vea en pantalla en ese lugar durante el evento, y un cameo cuenta. Si se lo ve o se lo oye en un lugar que no es del evento, como en una llamada o en una pantalla, va con `[]`. Quien estuvo en todos no lleva entrada.
- **Un flashback de otra temporada que muestra el evento también cuenta,** porque va en su fecha: Amy, a los cuatro años, está en la casa de los Haller en 1955 por el recuerdo que abre el capítulo 7 de la T1 de *Legion*.
- **Lo que solo se cuenta no suma lugares al recorrido de nadie,** aunque el lugar quede en el evento. En 1955 nadie pasa por el palacio de Farouk ni por Le Désolé.

### Objetos

- **Ficha para los objetos con nombre que mueven la trama, aunque solo pesen en su serie; para las armas y los trajes especiales, los que ves y sabés de quién son; para lo icónico de cómo se ve alguien (`cosmetic`); y para los vehículos que sabés de quién son o que mueven la trama, también las naves que ya son lugares.** El vestuario común y lo que aparece en una sola escena se quedan en el texto, sin marca. En *Spider-Noir* entra el traje, y no el antídoto ni los billetes marcados. Ante la duda, a las dudas de la ficha.
- Tipos: `weapon`, `relic`, `technology`, `material`, `record` y `cosmetic`, y los vehículos van en una de cuatro clases: `land-vehicle`, `watercraft`, `aircraft` o `spacecraft`. Si ninguno encaja, elegí el más cercano y decilo en la ficha: el traje de la Spider es ropa y quedó como `weapon`.
- **El recorrido sale de `at`: solo los lugares donde estuvo.** Si solo se lo ve o se lo nombra, va con `at: []`. En 2396 el hacha aparece en el escáner, pero no está en Birnin Zana.
- **Seguí cada objeto hasta su última escena.** Si alguien se lo lleva, el recorrido sigue: el hacha de Adwa vuelve a su lugar en 1896 y reaparece en el Museo de Gran Bretaña en 2016.
- Los `==subrayados==` de la v2 se reemplazan: si es un objeto, se enlaza; si no, se saca la marca.

### Texto

- De 2 a 4 oraciones sobrias en inglés, por episodio si el evento junta varios; en una serie de episodios sueltos, por historia, y una por episodio de relleno. Solo lo que pasa, sin adjetivos épicos ni interpretación.
- **Los guiños se quedan.** Los comentarios personales de quien mantiene el proyecto, como *(Dottie I love you)*, se conservan al reescribir un texto, aunque no sean sobrios. Al auditar una producción `legacy`, cuyos textos escribió a mano, también quedan sus toques: los apartes con un comentario suyo, las caritas, las ironías, las puteadas y el humor, aunque el texto quede medio mezclado. El resto de la redacción se reescribe en buen inglés: en *Iron Man* quedaron solo "(Jarvis is his robotic assistant)" y el "bodyguard" de Happy entre comillas.
- Títulos en presente, hasta 70 caracteres, sin punto final.
- En las bios, las fechas antes de Cristo van como `BC`, igual que en la app.

### Contenido inventado

- Si se confirma que no existe y nada lo usa, se borra. `npm run content -- unused` lo muestra.
- Si existe pero está mal, **el `id` se queda igual y se corrige el resto**. `memnon-vibranium-spear` conserva su `id` aunque no haya lanza, y `hatut-zeraze` se muestra como *War Dogs*.
- Un evento que quedó en la producción equivocada se mueve solo si quien mantiene el proyecto lo aprueba: su `id` completo cambia, y quien lo tenía guardado lo pierde. *Bloodlines* pasó así de la T5 a la T4 de *X-Men: The Animated Series*.
- Si unís eventos, el que queda conserva su `id`, y el `id` completo de cada uno que desaparece va en `src/content/mergedEvents.ts`: sus guardados, sus marcas de leído y sus links pasan al evento nuevo.

## 4. Checklist final

- [ ] Cada dato de la ficha salió de una fuente, y lo aprobó quien mantiene el proyecto.
- [ ] Cada evento tiene fecha, lugares en orden, sus personajes si aparece alguno, sus objetos con `at`, y `segment` si es una serie.
- [ ] Ningún `id` existente cambió, y los de eventos unidos están en `src/content/mergedEvents.ts`.
- [ ] Lo inventado se borró, y `npm run content -- unused` no muestra nada nuevo.
- [ ] Miraste en la app el timeline, las fichas, las imágenes, el mapa y un recorrido, en PC y en celu.
- [ ] `npm run build` y `npm run lint` terminan sin errores.
- [ ] `docs/ROADMAP.md` marca la producción como hecha.
- [ ] Commit en `master`, sin push.
