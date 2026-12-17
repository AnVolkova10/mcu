// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('i-am-groot-s1', [
  {
    id: 'groot-takes-first-steps',
    date: { year: 2014, order: 85 },
    title: 'Baby Groot takes his first steps aboard the Milano',
    segment: 'E1',
    text: [
      "After Ronan's defeat, [Baby Groot](groot) still lives in a pot aboard [the Milano](object:milano), where two robots clean and tend him. When he outgrows the pot and it cracks, the robots set a bonsai tree in his place. Jealous, he throws a Yaro Root at it, which bounces back at him, then stretches his arms to fight it, until both trees fall to the floor and their pots shatter. Groot finds he has legs, learns to walk, and ends up sharing cheese balls with the bonsai.",
    ],
    locations: [
      'milano',
    ],
    objects: [
      { id: 'milano', at: ['milano'] },
    ],
  },
  {
    id: 'groot-runs-wild',
    date: { year: 2014, order: 92 },
    title: 'Baby Groot runs wild on two planets and aboard the Quadrant',
    segment: 'E2–E5',
    text: [
      'After the fight with Ego, the Guardians land on a desert planet and [Groot](groot) wanders off alone. A Vyloo and a huge bird wreck the twig fort he builds, and he throws a tantrum. Under a rock he finds a colony of tiny blue Grunds, who open fire on him until a frightened Groot farts out a leaf that turns out to be their food; running back with more leaves, he steps on the colony, puts the rock back and leaves, and a few Grunds pop up alive.',
      "One night aboard [the Quadrant](object:quadrant), the Ravager ship the Guardians now call home, a crash of breaking glass wakes Groot. With a wrist watch strapped to his head as a flashlight, he follows a trail of shiny liquid to [Iwua](iwua), a shapeshifter that has escaped its jar and taken Groot's own shape. They settle who is the real Groot with a dance-off; Iwua stops to coach him (\"It's not step, step, turn. It's step, step, pirouette\"), and Groot dances him into the airlock and ejects him into space.",
      'On a jungle planet, Groot takes a bath in a pool of mud that makes leaves sprout all over him, and he keeps going back for more mud to grow and style new ones. His noise annoys a Gangalorian squirrel bird, which attacks him and laughs at him; with the mud used up, Groot shears off its fur and wears it as a scarf, leaving the bird shivering.',
      "Back aboard the Quadrant, while [Rocket](rocket) sleeps, Groot gathers supplies for a family portrait: a page of an ALF comic, a snip of Rocket's tail fur, and [Drax](drax)'s soap, taken while Drax is in the shower. For glitter he blows up a circuit board with a small bomb and tears a hole in the floor, which he patches with duct tape. Rocket wakes up scolding him until Groot hands him his drawing of the Guardians (\"We gotta get this framed\"); a second blast nearly sucks Rocket out through the hole, and Groot pulls him back.",
    ],
    locations: [
      'grunds-planet',
      'quadrant',
      'gangalor',
    ],
    objects: [
      { id: 'quadrant', at: ['quadrant'] },
    ],
    deaths: [
      { character: 'iwua', presumed: true },
    ],
    whereabouts: {
      iwua: ['quadrant'],
      rocket: ['quadrant'],
      drax: ['quadrant'],
    },
  },
]);
