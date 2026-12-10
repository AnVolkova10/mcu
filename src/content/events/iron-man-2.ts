// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('iron-man-2', [
  {
    id: 'anton-vanko-dies',
    date: { year: 2008, order: 40 },
    title: 'Anton Vanko dies in Moscow, and Ivan starts building an arc reactor',
    text: [
      'In Moscow, Russian television shows [Tony Stark](tony-stark) telling the world that he is Iron Man. [Anton Vanko](anton-vanko), old and dying, tells his son [Ivan](ivan-vanko): "That should be you." All he can leave him is his knowledge.',
      'When Anton dies, Ivan takes out the [arc reactor](object:arc-reactor) blueprints that his father signed with [Howard Stark](howard-stark) and starts building one of his own.',
    ],
    locations: [
      'vanko-workshop',
    ],
    objects: [
      { id: 'arc-reactor', at: ['vanko-workshop'] },
    ],
    deaths: [
      'anton-vanko',
    ],
    whereabouts: {
      'tony-stark': [],
      'howard-stark': [],
    },
  },
  {
    id: 'stark-opens-the-expo',
    date: { year: 2010, order: 10 },
    title: 'Tony Stark opens the Stark Expo and keeps his armor from the Senate',
    text: [
      'In Queens, [Tony Stark](tony-stark) drops from a plane in his [armor](object:iron-man-armor) to open the Stark Expo, which a 1974 film of his father, [Howard](howard-stark), introduces and which will run for a whole year. He boasts that the world is enjoying its longest period of uninterrupted peace, but backstage he checks the blood poisoning caused by the palladium in his [arc reactor](object:arc-reactor). On the way out with [Happy Hogan](happy-hogan), he greets Larry Ellison and [Stan Lee](stan-lee-creator), whom he calls "Larry King", and a U.S. Marshal orders him to appear before the Senate Armed Services Committee the next morning.',
      "At the Capitol, Senator [Stern](senator-stern) demands that he hand the \"Iron Man weapon\" over to the government. Tony refuses: the suit is part of him. Stern calls in [Justin Hammer](justin-hammer), the military's new weapons contractor, and Lieutenant Colonel [James Rhodes](war-machine); Tony takes over the screens to show that other countries, and Hammer, are years away from copying his armor, and boasts that he has privatized world peace.",
      'Back home in Malibu, [Jarvis](jarvis-ai) confirms that the palladium core is poisoning him and that no other element can replace it. Without telling anyone, Tony makes [Pepper Potts](pepper-potts) CEO of Stark Industries and hires as his new assistant [Natalie Rushman](black-widow), from the legal department, who floors Happy in the boxing ring.',
    ],
    locations: [
      'stark-world-exposition-of-tomorrow',
      'united-states-capitol-building',
      'stark-malibu-mansion',
    ],
    objects: [
      { id: 'iron-man-armor', at: ['stark-world-exposition-of-tomorrow'] },
      { id: 'arc-reactor', at: ['stark-world-exposition-of-tomorrow', 'stark-malibu-mansion'] },
    ],
    whereabouts: {
      'howard-stark': [],
      'happy-hogan': ['stark-world-exposition-of-tomorrow', 'stark-malibu-mansion'],
      'stan-lee-creator': ['stark-world-exposition-of-tomorrow'],
      'senator-stern': ['united-states-capitol-building'],
      'justin-hammer': ['united-states-capitol-building'],
      'war-machine': ['united-states-capitol-building'],
      'pepper-potts': ['united-states-capitol-building', 'stark-malibu-mansion'],
      'jarvis-ai': ['stark-malibu-mansion'],
      'black-widow': ['stark-malibu-mansion'],
    },
  },
  {
    id: 'vanko-attacks-in-monaco',
    date: { year: 2010, order: 13 },
    title: 'Ivan Vanko attacks Tony Stark at the Historic Grand Prix of Monaco',
    text: [
      "In Russia, a Ten Rings gangster hands [Ivan Vanko](ivan-vanko) forged papers for the Historic Grand Prix of Monaco. There, [Tony Stark](tony-stark) arrives with [Pepper Potts](pepper-potts), now CEO, [Happy Hogan](happy-hogan) and [Natalie Rushman](black-widow); at the hotel by the track he runs into [Justin Hammer](justin-hammer), who is giving an interview to [Christine Everhart](christine-everhart), and then takes the wheel of his own team's car.",
      "Disguised as a mechanic, Vanko walks onto the circuit with two [electrified whips](object:vanko-armor) powered by his own [arc reactor](object:arc-reactor), wrecks the cars and cuts Tony's in half. Happy and Pepper ram him with their car, Pepper gets Tony his [briefcase armor](object:iron-man-armor), and Tony tears the reactor out of Vanko's chest; as the police drag him away, Vanko laughs: \"You lose.\"",
      "In prison, Vanko tells Tony that the Starks are a family of thieves and that he has shown the world Iron Man can be beaten: \"If you can make God bleed, the people will cease to believe in him.\" Hammer has a bomb smuggled into his cell to fake his death, takes him to his private plane and hires him to build armored suits that will outshine Tony's; Vanko asks only for his bird.",
    ],
    locations: [
      'circuit-de-monaco',
      'monaco-prison',
    ],
    objects: [
      { id: 'vanko-armor', at: ['circuit-de-monaco'] },
      { id: 'arc-reactor', at: ['circuit-de-monaco'] },
      { id: 'iron-man-armor', at: ['circuit-de-monaco'] },
    ],
    whereabouts: {
      'pepper-potts': ['circuit-de-monaco'],
      'happy-hogan': ['circuit-de-monaco'],
      'black-widow': ['circuit-de-monaco'],
      'justin-hammer': ['circuit-de-monaco'],
      'christine-everhart': ['circuit-de-monaco'],
    },
  },
  {
    id: 'stark-synthesizes-new-element',
    date: { year: 2010, order: 25 },
    title: 'Tony Stark loses the Mark II to Rhodes and synthesizes a new element',
    text: [
      "In Malibu, [James Rhodes](war-machine) warns [Tony Stark](tony-stark) that the military wants his suits. At what he believes is his last birthday party, Tony gets drunk in his [armor](object:iron-man-armor) and fires it among the guests, until Rhodes puts on Tony's old Mark II. They fight through the house, and Rhodes flies the [suit](object:war-machine-armor) to Edwards Air Force Base, where the Air Force has [Justin Hammer](justin-hammer) load it with weapons.",
      "The next morning, [Nick Fury](fury) finds Tony, still in his armor, sitting in the giant donut of Randy's Donuts, in Inglewood. Natalie turns out to be S.H.I.E.L.D. agent [Natasha Romanoff](black-widow), who eases his poisoning with lithium dioxide; Fury, who has \"bigger problems in the southwest region\", tells him that his father helped found S.H.I.E.L.D., leaves him a box of [Howard](howard-stark)'s things and has Agent [Phil Coulson](coulson) keep him at home.",
      "In one of Howard's old films, Tony finds a message for him. At Stark Industries, where [Pepper](pepper-potts) is leaving for New York with Natasha and [Happy](happy-hogan) for Hammer's presentation at the Expo, he takes [the model of the 1974 Stark Expo](object:stark-expo-model), and [Jarvis](jarvis-ai) helps him see that its layout is the structure of a new element. He builds a particle accelerator in the house and synthesizes it as the new core of his [arc reactor](object:arc-reactor), ending his palladium dependency (with the help of [Captain America's shield prototype](object:captain-america-shield)), while Coulson leaves: Director Fury wants him in New Mexico. Then [Ivan Vanko](ivan-vanko) calls to tell him he is alive, and Tony flies to New York in a new armor.",
    ],
    locations: [
      'stark-malibu-mansion',
      'edwards-air-force-base',
      'randys-donuts',
      'stark-industries-headquarters',
    ],
    objects: [
      { id: 'iron-man-armor', at: ['stark-malibu-mansion', 'randys-donuts', 'stark-malibu-mansion'] },
      { id: 'war-machine-armor', at: ['stark-malibu-mansion', 'edwards-air-force-base'] },
      { id: 'arc-reactor', at: ['stark-malibu-mansion'] },
      { id: 'stark-expo-model', at: ['stark-industries-headquarters', 'stark-malibu-mansion'] },
      { id: 'captain-america-shield', at: [] },
    ],
    whereabouts: {
      'tony-stark': ['stark-malibu-mansion', 'randys-donuts', 'stark-malibu-mansion', 'stark-industries-headquarters', 'stark-malibu-mansion'],
      'war-machine': ['stark-malibu-mansion', 'edwards-air-force-base'],
      'justin-hammer': ['edwards-air-force-base'],
      fury: ['randys-donuts', 'stark-malibu-mansion'],
      'black-widow': ['stark-malibu-mansion', 'randys-donuts', 'stark-malibu-mansion', 'stark-industries-headquarters'],
      coulson: ['stark-malibu-mansion'],
      'pepper-potts': ['stark-malibu-mansion', 'stark-industries-headquarters'],
      'happy-hogan': ['stark-industries-headquarters'],
      'jarvis-ai': ['stark-malibu-mansion'],
      'howard-stark': [],
      'ivan-vanko': [],
    },
  },
  {
    id: 'stark-vanko-palladium',
    date: { year: 2010, order: 55 },
    title: 'Tony Stark and James Rhodes defeat Ivan Vanko at the Stark Expo',
    text: [
      "At Hammer Industries in Queens, [Ivan Vanko](ivan-vanko) turns [Justin Hammer](justin-hammer)'s armored suits into [drones](object:hammer-drones) and secretly builds a new [armor](object:vanko-armor) for himself. When Hammer, left with nothing to show at his presentation, takes his things away, Vanko kills his guards.",
      "That evening, at the Stark Expo, Hammer presents the drones and Rhodes in the Mark II, now armed to the teeth as [War Machine](object:war-machine-armor). [Tony Stark](tony-stark) arrives in his new [armor](object:iron-man-armor) to warn Rhodes, but Vanko takes control of the drones and of Rhodes's suit. Tony leads them away from the crowd, and on the way he saves a young [Peter Parker](spider-man), who stands up to a drone in an Iron Man mask. [Pepper Potts](pepper-potts) has Hammer arrested, and [Natasha Romanoff](black-widow) and [Happy Hogan](happy-hogan) break into Hammer's facility, where she gives Rhodes back his armor.",
      'Together, Tony and [Rhodes](war-machine) destroy the drones and beat Vanko in his new armor; dying, he says "You lose" and blows up his suit and the drones around them. Tony saves Pepper, who quits as CEO, and they kiss on a rooftop.',
      'At a debriefing, while the news shows [the Hulk](hulk) fighting at Culver University, [Nick Fury](fury) tells Tony that Iron Man is fit for the Avengers Initiative but Tony Stark is not, and that S.H.I.E.L.D. will only use him as a consultant. Tony accepts on one condition: in Washington, Senator [Stern](senator-stern) has to pin the medals on him and Rhodes, and Stern pricks him with the pin.',
    ],
    locations: [
      'hammer-industries-queens',
      'stark-world-exposition-of-tomorrow',
      'united-states-capitol-building',
    ],
    objects: [
      { id: 'hammer-drones', at: ['hammer-industries-queens', 'stark-world-exposition-of-tomorrow'] },
      { id: 'vanko-armor', at: ['hammer-industries-queens', 'stark-world-exposition-of-tomorrow'] },
      { id: 'war-machine-armor', at: ['stark-world-exposition-of-tomorrow'] },
      { id: 'iron-man-armor', at: ['stark-world-exposition-of-tomorrow'] },
    ],
    deaths: [
      'ivan-vanko',
    ],
    cast: ['jarvis-ai'],
    whereabouts: {
      'tony-stark': ['stark-world-exposition-of-tomorrow', 'united-states-capitol-building'],
      'ivan-vanko': ['hammer-industries-queens', 'stark-world-exposition-of-tomorrow'],
      'justin-hammer': ['hammer-industries-queens', 'stark-world-exposition-of-tomorrow'],
      'war-machine': ['stark-world-exposition-of-tomorrow', 'united-states-capitol-building'],
      'spider-man': ['stark-world-exposition-of-tomorrow'],
      'pepper-potts': ['stark-world-exposition-of-tomorrow'],
      'black-widow': ['stark-world-exposition-of-tomorrow', 'hammer-industries-queens'],
      'happy-hogan': ['stark-world-exposition-of-tomorrow', 'hammer-industries-queens'],
      'jarvis-ai': ['stark-world-exposition-of-tomorrow'],
      fury: [],
      hulk: [],
      'senator-stern': ['united-states-capitol-building'],
    },
  },
]);
