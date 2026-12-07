# Roadmap

## v3

- [x] **Bloque 1 · Cimientos y timeline.** Modelo de datos nuevo (todo por ID), migración de los 220 eventos, títulos, auditoría de colores y personajes, validador, router por URL, sistema de diseño, timeline nuevo, paneles, buscador ⌘K, guardados y documentación.
- [x] **Bloque 2 · El resto de la app.** Películas y series con pósters de TMDB (solo en esa sección y en la ficha), personajes, gemas con su recorrido en el tiempo y archivo (progreso y cobertura de auditoría).
- [x] **Bloque 3 · Mapa v3.** Tierra (globo con MapLibre GL), Cosmos (escena 3D de reinos, galaxia y dimensiones) y Multiverso (realidades y ramas, estilo TVA). Los recorridos de gemas y personajes se ven en el globo y en el Cosmos.
- [x] **Pulido antes de publicar.** Footer fijo, Bebas Neue en los títulos, eras con nombre, fechas unificadas, dibujos en las gemas y mapa que muestra solo los hitos del universo elegido.
- [x] **Imágenes de personajes.** Una imagen por universo, enlazada desde las wikis de Fandom, y lista "Played by" con actores y voces desde TMDB.
- [x] **Objetos.** Ficha propia, subrayado por tipo en el texto, sección Objects, filtro en el timeline y recorrido en el mapa. Se llena con las auditorías.

## Contenido

Estado actual: `npm run content -- status` (43 producciones auditadas, 43 verificadas, 49 legacy de la v1).

**Lo que sigue.** Revisar una por una las 28 producciones auditadas en la v2 junto a quien mantiene el proyecto, con `docs/AUDIT_GUIDE.md`, y recién después seguir con lo demás. Van en el orden de la cronología de Aaron Perris (https://aaronperris.com/mcu/), que intercala piezas legacy de la v1, como *Stark Expo 1974*: se auditan en ese mismo orden.

- [x] *Eyes of Wakanda* T1
- [x] *Spider-Noir* T1
- [x] *Captain America: The First Avenger*
- [x] *Marvel One-Shot: Agent Carter*
- [x] *Agent Carter* T1
- [x] *Agent Carter* T2
- [x] *Peggy Carter's 1953 Smithsonian Interview*
- [x] *X-Men: First Class*
- [x] *Stark Expo 1974* y *Howard Stark S.H.I.E.L.D. Classified Files* (legacy de la v1)
- [x] *X-Men Origins: Wolverine*
- [x] *X-Men: Days of Future Past*
- [x] *X-Men: Apocalypse*
- [x] *Come To Wakanda – Before* (legacy de la v1)
- [x] *Dark Phoenix*
- [x] *X-Men: The Animated Series* T1
- [x] *X-Men: The Animated Series* T2
- [x] *X-Men: The Animated Series* T3
- [x] *Iron Man: The Animated Series* T1
- [x] *Fantastic Four: The Animated Series* T1
- [x] *Spider-Man: The Animated Series* T1
- [x] *Spider-Man: The Animated Series* T2
- [x] *X-Men: The Animated Series* T4
- [x] *Iron Man: The Animated Series* T2
- [x] *Captain Marvel*
- [x] *Spider-Man: The Animated Series* T3
- [x] *X-Men: The Animated Series* T5
- [x] *Fantastic Four: The Animated Series* T2
- [x] *The Incredible Hulk* T1
- [x] *Spider-Man: The Animated Series* T4
- [x] *X-Men '97* T1
- [x] *Spider-Man: The Animated Series* T5
- [x] *The Incredible Hulk* T2
- [x] *X-Men '97* T2
- [x] *Legion* T1–T3 (FX), universo nuevo: Earth-19264
- [x] *Blade* (1998, New Line), universo nuevo: Earth-26320
- [x] *X-Men* (2000, Fox), contenido nuevo en la línea original de Earth-10005
- [x] *Blade II* (2002, New Line), contenido nuevo en Earth-26320
- [x] *Spider-Man* (2002, Sony), universo nuevo: Earth-96283
- [x] *Daredevil* (2003, Fox), universo nuevo: Earth-701306
- [x] *X2* (2003, Fox), contenido nuevo en la línea original de Earth-10005
- [x] *Madame Web* (2024, Sony), universo nuevo: Earth-688, Sony's Spider-Man Universe

**Puntos compartidos del mapa.** 4 puntos exactos siguen repartidos entre 9 lugares. Se separan a medida que se audita cada producción: el validador lo exige en las verificadas y lo muestra como aviso en las demás.

**Dónde se ve a cada personaje.** El recorrido de un personaje pasaba por todos los lugares de cada evento donde aparece, aunque no hubiera estado en todos: Lenny Busker llegaba a The Time Between Time. Ahora un evento puede decir dónde se ve a cada uno (`whereabouts`). Falta llenarlo en las 36 auditadas, que tienen 136 eventos con varios lugares y 1574 apariciones por revisar. Se hizo show por show y solo sobre el paradero: primero *Legion*, después X-Men y lo que más pesa para Doomsday, y al final lo chico. Está completa en las 36 auditadas, con 1408 entradas en 131 eventos. Es una primera versión: las fuentes de algunas series fueron flojas, y la auditoría de lo ya hecho la va a pulir. Las producciones nuevas lo llevan desde el principio.

**Backlog del paradero.** Lo que encontró la pasada y quedó para la auditoría de lo ya hecho.

- **Lugares que faltan:** hay escenas que importan en sitios que el evento no tiene, y esos personajes quedan sin parada.
  - *X-Men '97* T1: el escondite de los Friends of Humanity donde liberan a Roberto (E1); la Casa Blanca, el palacio de Wakanda, la calle de Nueva York y el Manhattan Memorial (E10); la batalla Shi'ar contra los Kree (E6), que deja a Ronan sin lugar.
  - *X-Men '97* T2: el Helicarrier sobre Washington (E2 y E9).
  - *Spider-Man* animado T2 y T4: la guarida de Whistler, donde se lo ve (T2 E9, T4 E6–E7). Por ahora va con `[]`.
  - *X-Men: TAS*:
    - T1: el segundo banco donde pelean con el Juggernaut (E8) y la pelea en las calles de París (E10).
    - T2: el edificio de cuarentena mutante (E7–E8).
    - T3: la nave camuflada de Apocalypse (E9) y Central Park (E16).
    - T4: el aeropuerto JFK, la primera pelea de Proteus en tierra firme y el templo de Cyttorak.
    - T5: la oficina de la agencia en Hidden Agendas.
  - *Fantastic Four*: el departamento de Alicia (T1 E5–E6), el depósito de los Frightful Four (T2 E2), el escondite de los Inhumanos (T2 E3) y dónde arma Galactus su máquina.
  - *Agent Carter*: el Griffith (T1 E5–E6), la casa de Stark en Los Ángeles (T2), la planta de residuos (T2 E9–E10) y la oficina de la SSR en Nueva York (T2 E1).
  - *Captain Marvel*: la Helion.
  - *Spider-Man*:
    - la guarida de Mordo, la mansión de Jason Philips, la clínica falsa y la terraza del hotel de los Insidious Six, y la planta de reciclaje;
    - la mansión de Kingpin y el hospital (T2 E7);
    - el laboratorio de Silvermane en el depósito de pañales (T4 E5), el laboratorio de Landon bajo la morgue, el club Dungeon, el Hall of Freedom y Times Square.
  - *Iron Man* y *Hulk*: el hospital de Detroit (Hulk T1 E9), Manhattan bajo la niebla (Iron Man T2 E12) y el salón de la boda (Iron Man T1 E13).
  - *Spider-Noir*: la parada del convoy, la obra en construcción y la tortura de Donegal; la oficina de campaña de Morris y el departamento de Robbie.
- **Lugares donde no se ve a nadie:**
  - *X-Men: TAS*: la ciudadela de Magneto y St. John's en Phalanx (T5), y el plano astral en la boda (T4).
  - *Captain America*: la base de Hydra en 1942, Times Square en 1946 y el lugar del choque en 2011.
  - *Captain Marvel*: Hala en 1989.
  - *Spider-Man*: Oscorp en el evento del Vulture y el Empire State en el de Black Cat.
  - *Hulk*: el Capitolio y la cueva de los marginados.
- **Choques entre el texto y las fuentes:**
  - *X-Men '97*, 3000 a. C.: el texto dice que Ship borra la ciudad de Rama-Tut, y Marvel Database dice que Magneto y Xavier la salvan.
  - *X-Men '97* T1: las fichas ponen a Ross y a Cap custodiando a Gyrich en la Gamma Base, pero el evento lo pone en México.
  - *X-Men '97* T1: según la ficha, el Rito de M'Dashaa lo pide Deathbird; según el evento, Lilandra.
  - *X-Men: TAS* T4: el texto dice que Rogue frena los misiles de Omega Red, y la wiki de los 90 dice que fueron Storm y Wolverine.
  - *Fantastic Four* T1 E4: la wiki sube a los cuatro a la nave Skrull, y el archivo, solo a Reed.
  - *Eyes of Wakanda*: Uatu mira la huida de Adwa, no el consejo.
  - *Iron Man* T2 E7: `the-sun` puede ser el sol de Elysian.
  - *Spider-Man*, "The Awakening": el laboratorio es la Herbert Foundation y no ESU.
  - *Captain Marvel*: según la wiki de Torfa, Ronan dirige el bombardeo, pero ninguna fuente lo muestra en pantalla.
- **Otros:** el id `the-white-house-lawn-and-rfk-stadium` es la Casa Blanca. Confunde, pero no se cambia.

**Fechas pendientes de auditoría.** `2,000 years ago` (la Mano, *The Defenders*) sigue en texto libre hasta que se audite esa producción. Las dos `Ancient times` del catálogo de gemas (Morag y Agamotto) son recorridos sin fecha en el canon.

**Números de realidad.** Desde *Legion*, cada rama lleva el número que le da Marvel Database (`designation`) y una rama puede salir de otra (`parent`). Ya lo tienen todas las ramas. Los tres mundos de las Spider Wars dejaron el Cosmos: son ramas de Earth-92131 que salen en 1997 (Earth-98311, Earth-31198 y Earth-38119), y sus lugares están en el globo. `bishop-future` muestra Earth-31393, aunque su 2055 sin la plaga es Earth-121893. Desde la pasada también son ramas el ataque a Moscú de *Days of Future Past* (Earth-TRN1942, borrada, cuelga de la original), el futuro de Cable con el 3999 de TAS y el 3960 de *X-Men '97* (Earth-13393) y el universo que destruye Spider-Carnage (Earth-33489, borrada). Quedan afuera a propósito dos sueños con número (Earth-95325 y Earth-TRN1611), y Earth-534834, que Marvel Database da a Iron Man y Fantastic Four de los 90: en el archivo siguen en Earth-92131.

**Por auditar (legacy).** Todo el MCU de la v1: Iron Man → Infinity War, los one-shots, las series de ABC, Netflix y Freeform.

**Por agregar.** Producciones que todavía no están en el archivo:

- *Runaways* T1–T3 y la trama principal de *Ant-Man and the Wasp* (2018). Estaban en el HTML de 2021 y se perdieron en la migración de la v2; el texto original sigue en el historial de git (`git show 57d9a2f:index.html`).
- *Avengers: Endgame* y todo lo posterior a Infinity War (Fase 4 en adelante).
- *Spider-Man Unlimited* (Counter-Earth).

## Ideas

- **Más objetos.** Llegan con cada auditoría. Faltan los grandes del multiverso: el Cristal M'Kraan, los Diez Anillos, el Darkhold, el Libro de los Vishanti.
- **Imágenes de objetos.** Hoy no llevan. Las wikis tienen páginas de objetos con imagen, y valdrían los mismos límites que para los personajes.
- **Versión de cómic en la ficha.** Sumar la imagen del cómic como una versión más del personaje, con Comic Vine: necesita una clave gratuita, es solo para uso no comercial y pide un link de vuelta. Sin medir: conviene contar cuántos personajes cubre antes de decidir.

## Si la página se hace pública

Hoy es un proyecto personal, y estas decisiones lo asumen. Antes de difundirla, revisar:

- **El repo y la página ya son accesibles.** `AnVolkova10/mcu` figura como público y GitHub Pages publica `master`. Nadie los conoce, pero cualquiera con el link entra. Hacer privado el repo en una cuenta gratuita apaga la página.
- **Imágenes de personajes.** Son de Marvel y Disney, sin licencia de reutilización. Se enlazan desde Fandom y no se copian, pero eso no da derechos sobre ellas. No guardarlas en el repo: quedarían redistribuidas desde acá.
- **Términos de Fandom.** Según fuentes secundarias prohíben el acceso automatizado sin permiso, y `portraits:sync` y `research` usan su API pública. No pude leer el texto oficial: leerlo en https://www.fandom.com/terms-of-use, y pedir permiso o cambiar de fuente. No correr esos scripts en tareas automáticas.
- **Enlaces directos.** Dependen de Fandom y solo responden con referer. Con tráfico real se pueden bloquear. Si caen, se ven la foto del actor o una silueta, pero se perdería casi todo el catálogo.
- **TMDB.** Es gratis para uso no comercial, con el logo y el aviso que ya están en Créditos. Publicidad, donaciones o cualquier ingreso piden licencia comercial.
- **Marca Marvel.** El logo del encabezado es una marca registrada, y el aviso de proyecto de fans no da permiso para usarlo. Conviene reemplazarlo por un nombre propio.
- **Fuente URW DIN.** Es una tipografía comercial y está en el repo. Confirmar la licencia o cambiarla por una libre. Bebas Neue no tiene ese problema (OFL).
- **Cronología original.** Pedirle permiso a Aaron Perris antes de difundir una versión basada en su trabajo.
- **marvel.com.** No usarlo como fuente: bloquea a los programas y los términos de Disney prohíben extraer contenido con scripts.
