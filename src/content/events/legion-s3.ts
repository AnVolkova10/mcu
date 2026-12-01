// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('legion-s3', [
  {
    id: 'charles-meets-gabrielle',
    date: { year: 1946, order: 50, approx: true },
    segment: 'E3',
    title: 'Charles Xavier meets Gabrielle in a mental hospital',
    text: [
      'Back from the war, [Charles Xavier](charles-xavier) is a patient in a mental hospital, where he meets [Gabrielle](gabrielle-xavier), a survivor of "the camps" who no longer speaks. With his telepathy he reaches her, and the two fall in love and leave the hospital together. The adult [David](david-haller), brought from 1988 by [Switch](switch-jia-yi), watches how his parents met.',
    ],
    locations: ['postwar-mental-hospital'],
  },
  {
    id: 'farouk-hides-in-baby-david',
    date: { year: 1955, order: 10, approx: true },
    segment: 'E3',
    branch: 'legion-original',
    title: 'The Shadow King hides in baby David, who is given up for adoption',
    text: [
      "[Charles Xavier](charles-xavier) uses a machine, a forerunner of [Cerebro](object:cerebro), to find another telepath like him in Morocco: [Amahl Farouk](shadow-king-amahl-farouk). He fights him on the astral plane and drives him out of his body, which ends up hidden with the Mi-Go monks; but Farouk's mind slips into baby [David](david-haller), at the Xavier house.",
      'The adult David and [Switch](switch-jia-yi), arrived from 1988, watch almost unseen and cannot stop it. [Gabrielle](gabrielle-xavier) collapses.',
      'To protect him, they give him up for adoption. At night a man takes him to the Haller house, and four-year-old [Amy](amy-haller) watches from the stairs.',
    ],
    locations: ['xaviers-school-for-gifted-youngsters', 'farouks-palace', 'astral-plane', 'le-desole', 'haller-house'],
    objects: [{ id: 'cerebro', at: ['xaviers-school-for-gifted-youngsters'] }],
    alsoIn: ['legion-s1', 'legion-s2'],
  },
  {
    id: 'charles-makes-peace-with-farouk',
    date: { year: 1955, order: 20, approx: true },
    segment: 'E7–E8',
    title: 'David warns his father and Charles makes peace with the Shadow King',
    text: [
      "[Charles Xavier](charles-xavier) lands in Morocco and dines at [Farouk](shadow-king-amahl-farouk)'s palace. The adult [David](david-haller), arrived from 1988 with [Switch](switch-jia-yi), shows him the original story and, passing as an old army friend, plans to kill Farouk with him.",
      'But the Farouk of 1988 arrives too, and the two Farouks and the two Xaviers agree to leave each other in peace.',
      'At the house, [Syd](syd-barrett), [Cary](cary-loudermilk) and [Kerry](kerry-loudermilk) protect [Gabrielle](gabrielle-xavier) and the baby from the Time Eaters, and Syd convinces her to keep him and love him. Switch leads the Time Eaters away and leaves with her father, turned into time.',
      'Charles comes home and says he always wanted to be a teacher. The adult David and Syd say goodbye by the crib and fade away, and the baby grows up with his parents (*kind of a lame resolution...*).',
    ],
    locations: ['farouks-palace', 'astral-plane', 'time-between-time', 'xaviers-school-for-gifted-youngsters'],
  },
  {
    id: 'david-recruits-switch',
    date: { year: 1988, order: 10, approx: true },
    segment: 'E1–E3',
    branch: 'legion-original',
    title: "David's commune recruits Switch, a time traveler",
    text: [
      '[David](david-haller) runs a commune with [Lenny](lenny-busker), among blue drugs. Division 3, convinced that he will end the world, hunts him from an airship, with [Syd](syd-barrett), [Clark](clark-debussy), [Cary](cary-loudermilk), [Kerry](kerry-loudermilk) and [Farouk](shadow-king-amahl-farouk) as an ally.',
      '[Jia-yi](switch-jia-yi), a teenage time traveler, joins him as Switch. When Syd kills David in the raid, Switch rewinds the day twice, until David takes the whole house away.',
      'With Cary captured and won over to amplify her power, Switch leads David down her hallway of doors to his infancy.',
    ],
    cast: ['ptonomy-wallace'],
    locations: ['davids-commune', 'division-3-airship', 'astral-plane'],
  },
  {
    id: 'time-eaters-break-loose',
    date: { year: 1988, order: 20, approx: true },
    segment: 'E4–E6',
    branch: 'legion-original',
    title: 'The Time Eaters break loose and Lenny takes her own life',
    text: [
      'Every trip opens doors to the Time Eaters, demons that eat time, and moments start to repeat (*visually spectacular*).',
      '[Lenny](lenny-busker) watches her daughter Violet be born, grow up and die in a few minutes (*what happens to Lenny is terrible...*). The Time Eaters trap [David](david-haller) in an illusion: a cell in "the camps", where his mother was.',
      '[Farouk](shadow-king-amahl-farouk), [Clark](clark-debussy) and [Kerry](kerry-loudermilk) fight them in the Time Between Time, a rift in the astral plane where they sleep.',
      "Lenny, shattered, takes her own life :'(.",
      'David\'s other selves, "Legion", take the airship. Clark dies thrown into space and [Syd](syd-barrett) is left without a mind. [Switch](switch-jia-yi) traps Farouk in the Time Between Time.',
      'Syd lives a second childhood on the astral plane with [Melanie](melanie-bird) and [Oliver](oliver-bird), in twenty minutes, and then follows David into the past with [Cary](cary-loudermilk) and Kerry.',
    ],
    cast: ['ptonomy-wallace'],
    locations: ['davids-commune', 'time-between-time', 'division-3-airship', 'astral-plane'],
    deaths: ['lenny-busker', 'clark-debussy', { name: 'Division 3 agents' }, { name: "David's followers" }],
  },
]);
