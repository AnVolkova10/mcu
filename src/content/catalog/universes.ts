// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import type { BranchInput, UniverseInput } from '@/domain/schema'

export const universes = {
  'earth-616': {
    name: 'Earth-616',
    label: 'Sacred Timeline',
    short: '616',
    color: '#f5a524',
    description:
      'The main reality of the Marvel Cinematic Universe, from the dawn of the Infinity Stones to the present day.',
  },
  'earth-10005': {
    name: 'Earth-10005',
    label: 'Fox X-Men',
    short: '10005',
    color: '#38bdf8',
    description:
      'The reality of the 20th Century Fox X-Men films, rewritten in 1973 by the events of Days of Future Past.',
  },
  'earth-92131': {
    name: 'Earth-92131',
    label: 'Animated 90s',
    short: '92131',
    color: '#e879f9',
    description:
      "The shared reality of the 1990s Marvel animated series and its continuation, X-Men '97.",
  },
  'earth-62533': {
    name: 'Earth-62533',
    label: 'Noir',
    short: '62533',
    color: '#c7c7cf',
    description:
      'A darker, Depression-era reality where The Spider prowls 1930s New York.',
  },
  'earth-19264': {
    name: 'Earth-19264',
    label: 'Legion',
    short: '19264',
    color: '#fb7185',
    description:
      'The reality of the FX series Legion, rewritten around 1955 when the adult David Haller goes back to his infancy and his father makes peace with the Shadow King. Marvel Database keeps Earth-17040 for the timeline that is erased.',
  },
  'earth-26320': {
    name: 'Earth-26320',
    label: 'Blade',
    short: '26320',
    color: '#dc2626',
    description:
      'The reality of the New Line Blade films and of Blade: The Series, where vampires rule the night from the shadows and the half-vampire Blade hunts them.',
  },
  'earth-96283': {
    name: 'Earth-96283',
    label: 'Raimi Spider-Man',
    short: '96283',
    color: '#2563eb',
    description:
      "The reality of Sam Raimi's Spider-Man films, where a genetically engineered spider makes Peter Parker Spider-Man and Norman Osborn becomes the Green Goblin.",
  },
  'earth-701306': {
    name: 'Earth-701306',
    label: 'Fox Daredevil',
    short: '701306',
    color: '#b5179e',
    description:
      "The reality of the Fox Daredevil and Elektra films, where Matt Murdock, blinded as a boy, defends Hell's Kitchen as Daredevil.",
  },
  'earth-688': {
    name: 'Earth-688',
    label: "Sony's Spider-Man",
    short: '688',
    color: '#22c55e',
    description:
      "The reality of Sony's Spider-Man films, where in 2003 Cassandra Webb, a New York paramedic, comes back from drowning able to see the future.",
  },
  'earth-121698': {
    name: 'Earth-121698',
    label: 'Fox Fantastic Four',
    short: '121698',
    color: '#0d9488',
    description:
      "The reality of Tim Story's Fantastic Four films, where a cosmic storm on Victor von Doom's space station gives Reed Richards, Sue and Johnny Storm and Ben Grimm their powers and turns Victor's body to metal.",
  },
  'earth-120703': {
    name: 'Earth-120703',
    label: 'Amazing Spider-Man',
    short: '120703',
    color: '#9333ea',
    description:
      "The reality of Marc Webb's The Amazing Spider-Man films, where a spider bred from Richard Parker's research at Oscorp bites his son, Peter, years after Richard and his wife, Mary, left the boy with his uncle and aunt and vanished.",
  },
} as const satisfies Record<string, UniverseInput>

export type UniverseId = keyof typeof universes

/** Realities that split from a universe at a given year. */
export const branches = {
  'chronicom-war': {
    universe: 'earth-616',
    name: 'Chronicom time war',
    designation: 'Earth-19859',
    divergence: 1931,
    description:
      'Agents of S.H.I.E.L.D. chase the Chronicoms through the 20th century, splitting off a branched reality.',
  },
  'shattered-earth-2091': {
    universe: 'earth-616',
    name: 'Shattered Earth',
    designation: 'Earth-17516',
    divergence: 2018,
    description:
      'The possible future where Earth is broken apart and the survivors live under Kree rule in the Lighthouse.',
  },
  'last-panther-future': {
    universe: 'earth-616',
    name: "The Last Panther's future",
    designation: 'Earth-TRN1663',
    divergence: 1896,
    description:
      'A future in which an isolated Wakanda falls to the Horde, until its last Black Panther travels back to 1896.',
  },
  'fox-original': {
    universe: 'earth-10005',
    name: 'Original timeline',
    designation: 'Earth-41578',
    divergence: 1973,
    erased: true,
    description:
      "The timeline erased by Days of Future Past: Weapon X, Three Mile Island, Magneto's machine on the Statue of Liberty, the battle over the mutant cure on Alcatraz, Logan's fight with the Yashida family in Japan and the Sentinel apocalypse of 2023.",
  },
  'moscow-ambush-2023': {
    universe: 'earth-10005',
    parent: 'fox-original',
    name: 'The Moscow ambush',
    designation: 'Earth-TRN1942',
    divergence: 2023,
    erased: true,
    description:
      "The days of 2023 in which the Sentinels find the mutants hiding in Moscow and kill them, until Kitty Pryde sends Bishop's mind back to warn them and the attack never happens.",
  },
  'bishop-future': {
    universe: 'earth-92131',
    name: "Bishop's future",
    designation: 'Earth-31393',
    divergence: 1992,
    description:
      'The 2055 that Bishop comes from: a killing in Washington in the 1990s is blamed on mutants, and the Sentinels round them up and then turn on humans too. Once Kelly survives, a plague sweeps it instead, until Bishop and Cable stop the virus in 1993. Later Forge sends Bishop and his sister Shard after Trevor Fitzroy, and then Shard alone after Bishop when he is lost in time.',
  },
  'first-1993': {
    universe: 'earth-92131',
    name: 'The first 1993',
    designation: 'Earth-121193',
    divergence: 1993,
    erased: true,
    description:
      "The 1993 in which Bishop destroys Apocalypse's plague before Wolverine's healing can make the antibodies, and Apocalypse kills the X-Men. Cable erases it by going back to the moment Bishop arrives.",
  },
  'xavier-dies-1959': {
    universe: 'earth-92131',
    name: 'A world without Xavier',
    designation: 'Earth-95099',
    divergence: 1959,
    erased: true,
    description:
      "The timeline in which Trevor Fitzroy's bomb kills the young Charles Xavier in 1959: there are no X-Men, Magneto's rebels fight a war in the ruins of New York, and Master Mold rules 2055. Bishop and the married Wolverine and Storm of this world erase it by going back and saving Xavier.",
  },
  'cable-future': {
    universe: 'earth-92131',
    name: "Cable's future",
    designation: 'Earth-13393',
    divergence: 1998,
    description:
      'The far future Cable comes from, where Apocalypse rules the Earth. Around 3960 Clan Askani raises the boy Nathan, and in 3999 Cable fights Apocalypse with the Clan Chosen.',
  },
  'destroyed-universe-1997': {
    universe: 'earth-92131',
    name: 'The destroyed universe',
    designation: 'Earth-33489',
    divergence: 1997,
    erased: true,
    description:
      "The 1997 in which Spider-Carnage's bomb destroys every reality, until the Beyonder and Madame Web turn back time and gather Spider-Men from other realities to stop him.",
  },
  'spider-carnage-world': {
    universe: 'earth-92131',
    name: "Spider-Carnage's world",
    designation: 'Earth-98311',
    divergence: 1997,
    description:
      'A reality whose New York lies in ruins under Spider-Carnage, a Peter Parker bonded with a Carnage symbiote, and its Kingpin, Alistair Smythe, Hobgoblin and Green Goblin. The Scarlet Spider comes from here. The show never says when it parted from Earth-92131, so here it starts in 1997, when Spider-Man goes there.',
  },
  'armored-spider-man-world': {
    universe: 'earth-92131',
    name: "The armored Spider-Man's world",
    designation: 'Earth-31198',
    divergence: 1997,
    description:
      'A reality whose Peter Parker is a billionaire in high-tech armor, known to everyone, engaged to Gwen Stacy, with Mary Jane and Uncle Ben alive. Spider-Carnage dies here. The show never says when it parted from Earth-92131: with Uncle Ben alive, it is different since before his death. Here it starts in 1997, when Spider-Man goes there.',
  },
  'actor-world': {
    universe: 'earth-92131',
    name: "The actor's world",
    designation: 'Earth-38119',
    divergence: 1997,
    description:
      'A reality where Spider-Man is a comic-book character, home of the actor who plays him and of his creator, Stan Lee. The show never says when it parted from Earth-92131, so here it starts in 1997, when Spider-Man goes there.',
  },
  'legion-original': {
    universe: 'earth-19264',
    name: 'Original timeline',
    designation: 'Earth-17040',
    divergence: 1955,
    erased: true,
    description:
      "David Haller's first life: the Shadow King hides in him as a baby and haunts him for three decades, through Clockworks, Summerland and Division 3, until David goes back to his infancy and erases it.",
  },
  'world-killer-future': {
    universe: 'earth-19264',
    parent: 'legion-original',
    name: "The world killer's future",
    designation: 'Earth-TRN1067',
    divergence: 1987,
    erased: true,
    description:
      'The future Syd comes from: David kills the Shadow King in the desert and ends the world as Legion, the world killer. It is erased when Syd stops David from killing Farouk.',
  },
} as const satisfies Record<string, BranchInput>

export type BranchId = keyof typeof branches
