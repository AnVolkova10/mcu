// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('iron-man', [
  {
    id: 'stark-becomes-iron-man',
    date: { year: 2008, order: 10 },
    title: 'Tony Stark escapes the Ten Rings in the first Iron Man armor',
    text: [
      "In Las Vegas, [Tony Stark](tony-stark), heir to the weapons company of his father, [Howard Stark](howard-stark), skips the award that his friend and military liaison, Lieutenant Colonel [James Rhodes](war-machine), presents to him, and his father's old partner, [Obadiah Stane](obadiah-stane), accepts it in his place. A Vanity Fair reporter, [Christine Everhart](christine-everhart), calls him the Merchant of Death and spends the night at his house in Malibu, where his assistant, [Pepper Potts](pepper-potts), sees her out in the morning.",
      'Rhodes takes Stark from Bagram Air Base to Kunar Province to show the army his new [Jericho](object:jericho-missile) missile. On the way back the Ten Rings ambush the convoy: the three airmen escorting him are killed, and a missile made by his own company wounds him.',
      "In a cave in the mountains, a fellow prisoner, the doctor [Yinsen](ho-yinsen), keeps the shrapnel away from his heart with an electromagnet. The cell's leader, [Raza](raza), demands a Jericho of his own; instead, over three months, Stark and Yinsen secretly build a miniature [arc reactor](object:arc-reactor) and a [suit of armor](object:iron-man-armor). Yinsen dies buying him time, and Stark fights his way out, burns his company's weapons and flies off, crashing in the desert, where Rhodes finds him.",
    ],
    locations: [
      'caesars-palace',
      'stark-malibu-mansion',
      'bagram-air-base',
      'kunar-province',
      'ten-rings-base',
    ],
    objects: [
      { id: 'jericho-missile', at: ['kunar-province'] },
      { id: 'arc-reactor', at: ['ten-rings-base'] },
      { id: 'iron-man-armor', at: ['ten-rings-base'] },
    ],
    deaths: [
      'ho-yinsen',
      { name: 'Airman Jimmy', note: 'escorting Stark, killed in the ambush' },
      { name: 'Pratt', note: 'airman escorting Stark, killed in the ambush' },
      { name: 'Ramirez', note: 'airman escorting Stark, killed in the ambush' },
    ],
    whereabouts: {
      'howard-stark': [],
      'war-machine': ['caesars-palace', 'bagram-air-base', 'kunar-province'],
      'obadiah-stane': ['caesars-palace'],
      'christine-everhart': ['caesars-palace', 'stark-malibu-mansion'],
      'pepper-potts': ['stark-malibu-mansion'],
      'ho-yinsen': ['ten-rings-base'],
      raza: ['ten-rings-base'],
    },
  },
  {
    id: 'stark-frees-gulmira',
    date: { year: 2008, order: 20 },
    title: 'Tony Stark builds a new armor and frees Gulmira from the Ten Rings',
    text: [
      '[Happy](happy-hogan) is his "bodyguard": he drives [Stark](tony-stark) and [Pepper Potts](pepper-potts) from the plane that brings him home to a cheeseburger and on to Stark Industries, where Stark announces that the company will stop making weapons, against the advice of [Obadiah Stane](obadiah-stane). At the press conference, Agent [Phil Coulson](coulson), of the Strategic Homeland Intervention, Enforcement and Logistics Division, asks Pepper for a debriefing.',
      'In his workshop at home ([Jarvis](jarvis-ai) is his robotic assistant), Stark builds a stronger [arc reactor](object:arc-reactor) and a sleeker [armor](object:iron-man-armor); Pepper helps him swap the reactor in his chest and keeps the first one in a glass case. At Edwards Air Force Base, [Rhodes](war-machine) turns down his offer to join him, and Stane tells him that the board, citing post-traumatic stress, has filed an injunction to lock him out. The new suit ices up on its first high flight, so Stark has Jarvis build a third one in gold-titanium alloy, with "a little hot rod red".',
      'At his benefit for the Firefighters Family Fund, at the Disney Concert Hall, Stark greets [Stan Lee](stan-lee-creator) as "Hef", Coulson books a meeting with him, and he dances with Pepper. [Christine Everhart](christine-everhart) shows him photos of Stark weapons in the hands of the Ten Rings in a town called Gulmira, and Stane admits that he filed the injunction.',
      'That night Stark flies the new armor to Gulmira, kills the Ten Rings fighters holding the villagers, leaves one of their leaders to the villagers and destroys a tank and the weapons, while [Raza](raza) watches. On the way back two F-22 Raptors from Edwards attack him; he tells Rhodes over the phone that it is him and saves a pilot whose parachute is jammed, and Rhodes passes it off as a training exercise.',
    ],
    locations: [
      'stark-industries-headquarters',
      'stark-malibu-mansion',
      'edwards-air-force-base',
      'walt-disney-concert-hall',
      'gulmira',
    ],
    objects: [
      { id: 'arc-reactor', at: ['stark-malibu-mansion'] },
      { id: 'iron-man-armor', at: ['stark-malibu-mansion', 'gulmira', 'stark-malibu-mansion'] },
    ],
    whereabouts: {
      'happy-hogan': ['stark-industries-headquarters'],
      'pepper-potts': ['stark-industries-headquarters', 'stark-malibu-mansion', 'walt-disney-concert-hall', 'stark-malibu-mansion'],
      'obadiah-stane': ['stark-industries-headquarters', 'stark-malibu-mansion', 'walt-disney-concert-hall'],
      coulson: ['stark-industries-headquarters', 'walt-disney-concert-hall'],
      'jarvis-ai': ['stark-malibu-mansion'],
      'war-machine': ['edwards-air-force-base'],
      'stan-lee-creator': ['walt-disney-concert-hall'],
      'christine-everhart': ['walt-disney-concert-hall'],
      raza: ['gulmira'],
    },
  },
  {
    id: 'stark-defeats-obadiah-stane',
    date: { year: 2008, order: 30 },
    title: 'Tony Stark defeats Obadiah Stane and announces he is Iron Man',
    text: [
      'In Afghanistan, [Raza](raza), his face burned in the escape, shows [Obadiah Stane](obadiah-stane) the pieces of the first [armor](object:iron-man-armor), dug out of the desert; Stane had paid the Ten Rings to kill Stark. Stane paralyzes Raza, has his men killed and takes the armor to Stark Industries, where his engineers build a bigger one in Sector 16, under the big arc reactor.',
      "[Pepper Potts](pepper-potts) copies Stane's files and finds that he hired the Ten Rings to kill [Stark](tony-stark), and the plans for the new suit; she gets past Stane and takes it all to Agent [Coulson](coulson) of S.H.I.E.L.D.",
      "Stane paralyzes Stark at his home and tears the [arc reactor](object:arc-reactor) out of his chest, but Stark survives with the first one, the one from the glass case, and [Rhodes](war-machine) finds him. When Pepper and Coulson's agents raid Sector 16, Stane attacks them in his [armor](object:iron-monger-armor); the fight with Stark ends on the roof of Stark Industries, where Pepper overloads the big reactor and the blast kills Stane.",
      'The next day Coulson hands Stark a cover story in which Iron Man is his bodyguard, but at the press conference, in front of [Christine Everhart](christine-everhart), Stark tells the world: "I am Iron Man." Back home, [Nick Fury](fury) is waiting to talk to him about the "Avenger Initiative".',
    ],
    locations: [
      'ten-rings-base',
      'stark-industries-headquarters',
      'stark-malibu-mansion',
    ],
    objects: [
      { id: 'iron-man-armor', at: ['ten-rings-base', 'stark-industries-headquarters', 'stark-malibu-mansion', 'stark-industries-headquarters'] },
      { id: 'arc-reactor', at: ['stark-malibu-mansion', 'stark-industries-headquarters'] },
      { id: 'iron-monger-armor', at: ['stark-industries-headquarters'] },
    ],
    deaths: [
      'obadiah-stane',
      { character: 'raza', presumed: true },
    ],
    whereabouts: {
      raza: ['ten-rings-base'],
      'obadiah-stane': ['ten-rings-base', 'stark-industries-headquarters', 'stark-malibu-mansion', 'stark-industries-headquarters'],
      'pepper-potts': ['stark-malibu-mansion', 'stark-industries-headquarters'],
      'tony-stark': ['stark-malibu-mansion', 'stark-industries-headquarters', 'stark-malibu-mansion'],
      coulson: ['stark-industries-headquarters'],
      'war-machine': ['stark-malibu-mansion', 'stark-industries-headquarters'],
      'christine-everhart': ['stark-industries-headquarters'],
      fury: ['stark-malibu-mansion'],
    },
    alsoIn: ['iron-man-2'],
  },
]);
