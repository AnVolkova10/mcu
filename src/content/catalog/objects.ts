// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import type { ObjectInput, ObjectKindInput } from '@/domain/schema';

/**
 * What an object is. Its color is the color of the object's underline in the text. The vehicles come in four classes,
 * by what they are made to cross, and have their own view.
 */
export const objectKinds = {
  weapon: { label: 'Weapon', color: '#fb7185' },
  relic: { label: 'Relic', color: '#e8b94a' },
  technology: { label: 'Technology', color: '#22d3ee' },
  material: { label: 'Material', color: '#a78bfa' },
  record: { label: 'Record', color: '#86efac' },
  cosmetic: { label: 'Cosmetic', color: '#e879f9' },
  'land-vehicle': { label: 'Land vehicle', color: '#c37902', vehicle: true },
  watercraft: { label: 'Watercraft', color: '#1b8abd', vehicle: true },
  aircraft: { label: 'Aircraft', color: '#a6adba', vehicle: true },
  spacecraft: { label: 'Spacecraft', color: '#5f5bf6', vehicle: true },
} as const satisfies Record<string, ObjectKindInput>;

export type ObjectKindId = keyof typeof objectKinds;

/** Named objects that move the plot, special weapons and suits you know on sight, iconic looks (cosmetics) and the vehicles you know whose they are. Sorted by id. */
export const objects = {
  'abby-warrior-beads': {
    name: "Abby's Warrior Beads",
    kind: 'weapon',
    description: "Warrior beads from Indonesia that Abby Miller wears and fights with. Long ago you had to be the best fighter in your village to earn them; she bought hers off eBay. In 2004 she fights off Tattoo's wolves with them.",
  },
  'abigail-whistler-bow': {
    name: "Abigail's Bow",
    kind: 'weapon',
    description: "The bow of Abigail Whistler, the Nightstalkers' archer. In 2004 she uses it to rescue Blade from the police, to kill Asher Talos and to fire the Daystar arrow.",
  },
  adamantium: {
    name: 'Adamantium',
    kind: 'material',
    description: 'Nearly unbreakable metal that William Stryker makes from a meteorite Team X finds in Nigeria. He bonds it to the skeleton of Logan, arms Weapon XI with it and uses it in the bullets that take Logan\'s memory. Around 2004, in the original timeline, Logan kills Lady Deathstrike with it in liquid form in the lab where he got his skeleton. In the animated series, Wolverine\'s skeleton is laced with it too, and Canada\'s Department H wants to learn how, or cut it out of him.',
  },
  'air-force-one': {
    name: 'Air Force One',
    kind: 'aircraft',
    description: "The President's plane. In 2013 Savin boards it in the Iron Patriot armor, kills the President's guards, sends President Ellis away inside the armor and blows a hole in it over Miami; Tony Stark catches the thirteen people sucked out.",
  },
  'alien-costume': {
    name: 'Alien Costume',
    kind: 'weapon',
    description: 'A living alien symbiote that comes back from space with John Jameson and bonds with Peter Parker as a black suit, until a church bell tears it off and it joins Eddie Brock as Venom. Baron Mordo brings it back from space, and its offspring becomes Carnage. In the Raimi films it falls with a meteorite in Central Park in 2005, bonds with Peter Parker as a black suit and, after he tears it off in a bell tower, takes Eddie Brock as Venom, until a pumpkin bomb destroys it.',
  },
  'alistair-smythe-hoverchair': {
    name: "Alistair Smythe's Hoverchair",
    kind: 'cosmetic',
    description: "The floating chair of Alistair Smythe, who cannot walk. Norman Osborn offers to build it if Alistair's father, Spencer, destroys Spider-Man, and Alistair moves in it as he builds Spider-Slayers for the Kingpin.",
  },
  'arc-reactor': {
    name: 'Arc Reactor',
    kind: 'technology',
    description: "Stark Industries' power source. A big one, built as a publicity stunt, powers the company's factory in Long Beach. In 2008, in a Ten Rings cave, Tony Stark builds a miniature one to keep the shrapnel out of his heart and power his first armor; back home he builds a stronger one, and Pepper Potts keeps the first in a glass case. Obadiah Stane steals the new one for his own armor, Tony survives with the first, and Pepper overloads the big one to stop Stane. In 2010 the palladium in Tony's reactor is poisoning him; Ivan Vanko, who has built one from his father's blueprints, powers his whips with it, and Tony replaces the palladium with a new element his father hid in the model of the 1974 Stark Expo. In 2012 one powers Stark Tower in New York, and Selvig's portal device draws on it until it runs on its own; the one in Tony's chest stops Loki's scepter from enslaving him. In 2014, after surgery to take out the shrapnel, Tony throws the one in his chest into the sea at the ruins of his Malibu house.",
  },
  'asgardian-skiff': {
    name: 'Asgardian Skiff',
    kind: 'aircraft',
    description: "The flying boats of Asgard's army, with anti-gravity engines and rotary guns. In 2013 they defend the city against the Dark Elves' Harrows, and Fandral flies one out of the palace for Thor, Jane Foster and Loki, who steers it through a secret crack in the mountains to the Dark World.",
  },
  aurora: {
    name: 'Aurora',
    kind: 'material',
    description: "Marcus Van Sciver's project in Detroit, which the Pure Bloods of the House of Chthon fund as a vaccine against garlic, silver and sunlight. In 2006 Shen finds that it is a virus that kills only Pure Bloods: Marcus tests it on the Pure Blood Alex, and Blade releases it on the Pure Bloods of Chthon at their Conclave in Toronto.",
  },
  'battle-staves': {
    name: "Bobbi Morse's Battle Staves",
    kind: 'weapon',
    description: "Bobbi Morse's pair of fighting batons, which she draws as Hydra's head of security in 2015 and uses through the season.",
  },
  'berserker-staff': {
    name: 'Berserker Staff',
    kind: 'weapon',
    description: "An Asgardian staff that gives great strength and rage, split in three and hidden centuries ago by Elliot Randolph. In 2013 S.H.I.E.L.D. recovers it from Norway, Seville and Ireland; in 2014 Hydra takes it from the Fridge, and Melinda May uses it to bring down Garrett's base in Havana.",
  },
  bifrost: {
    name: 'Bifröst',
    kind: 'technology',
    description: "The way between the realms, which Heimdall, the gatekeeper, opens and closes from Asgard's Rainbow Bridge; left open, its full power tears a world apart. In 2010 Odin banishes Thor to Earth through it, and Loki turns it on Jotunheim, until Thor breaks the bridge to save the giants. In 2013, rebuilt, it carries Thor to Vanaheim and back, and to London to bring Jane Foster to Asgard; after the Dark Elves' attack Odin has it closed.",
  },
  blackbird: {
    name: 'Blackbird',
    kind: 'aircraft',
    description: "The X-Men's jet. In the animated series Charles Xavier flies it, packed with explosives, into Master Mold. In the Fox films it is the X-Jet that Hank McCoy designs: it crashes on a Cuban beach in 1962, in 1992 it takes the X-Men into space to rescue the shuttle Endeavour, and around 2004, in the original timeline, it flies them to the Statue of Liberty. Weeks later fighter jets shoot it down on its way back to the school and Magneto brings it down safely, and at Alkali Lake Jean Grey lifts it out of the flood before she dies. Around 2006, in the original timeline, the X-Men fly it to Alcatraz to stop Magneto.",
  },
  'blade-dodge-charger': {
    name: "Blade's Dodge Charger",
    kind: 'land-vehicle',
    description: "Blade's car: a modified 1968 Dodge Charger with blacked-out windows, in which he takes Karen Jenson home from his hideout. In 1999, in Prague, Scud fits it with nitrous.",
  },
  'blade-machine-pistol': {
    name: "Blade's Machine Pistol",
    kind: 'weapon',
    description: "Blade's machine pistol, loaded with silver rounds. He opens fire with it on the vampires of Deacon Frost's blood club.",
  },
  'blade-serum': {
    name: "Blade's Serum",
    kind: 'material',
    description: "Whistler's serum, which holds back Blade's thirst for blood. His body is starting to reject it, and after defeating Deacon Frost he asks Karen Jenson for a better one. In 2004 Sommerfield, of the Nightstalkers, makes him an effervescent inhaler for it. In 2006 his weaponsmith, Shen, makes it in Detroit, and Blade gives it to Krista Starr, a vampire who spies for him.",
  },
  'blade-silver-stakes': {
    name: "Blade's Silver Stakes",
    kind: 'weapon',
    description: "The silver stakes Blade carries strapped to his thigh. At Deacon Frost's blood club he pins Quinn to a wall with them before setting him on fire.",
  },
  'blade-sunglasses': {
    name: "Blade's Sunglasses",
    kind: 'cosmetic',
    description: "The dark glasses Blade wears day and night. In the Temple of Eternal Night, Deacon Frost takes them for himself: \"Thanks for the shades.\" In 2006 Steppin' Razor, the leader of the gang Blade ran with as a boy, tells him he still dresses like one of them: \"With the coat, the glasses.\"",
  },
  'blade-sword': {
    name: "Blade's Sword",
    kind: 'weapon',
    description: "The sword Blade carries as he hunts vampires. In the animated series he goes after Morbius in New York, and after his own mother, Miriam, back to her castle in Europe. In the Blade films it is titanium and acid-etched, with a trap in its hilt that costs Crease a hand, and in the Temple of Eternal Night Deacon Frost takes it for himself. In 1999, in Prague, Nomak drives it into his own heart, and in London Blade kills Rush with it. In 2006 a hilt of it, with Marcus Van Sciver's bomb inside, brings down Charlotte's jet, and at the Conclave in Toronto Blade fights Marcus with it.",
  },
  'blade-uv-bomb': {
    name: 'UV Bomb',
    kind: 'weapon',
    description: "A bomb of ultraviolet light, which the Reapers cannot take, built by Scud and Whistler at Blade's hideout in Prague in 1999. Blade sets it off in their nest in the sewers and wipes them out, all but Nomak.",
  },
  'book-of-erebus': {
    name: 'Book of Erebus',
    kind: 'record',
    description: "The vampires' bible, written in blood in a dead language. The archivist Pearl decodes its prophecy of La Magra for Deacon Frost; Blade takes some of its pages, and in them Whistler reads of the blood god and the twelve.",
  },
  'bruce-banner-blood': {
    name: "Bruce Banner's Blood",
    kind: 'material',
    description: "Bruce Banner's gamma-charged blood. In 2010 a drop of it falls into a soda bottled in Brazil, gives a man in Milwaukee gamma sickness and leads General Ross to Banner. Samuel Sterns turns the samples Banner sent him into a large supply; Emil Blonsky has it injected and becomes the Abomination, and a drop that falls into a cut on Sterns' forehead starts to change him too.",
  },
  'captain-america-motorcycle': {
    name: "Captain America's Motorcycle",
    kind: 'land-vehicle',
    description: "The motorcycles Steve Rogers rides. In March 1945 he rides his wartime one alone into Hydra's headquarters in the Alps and uses it to blow up the doors, and Colonel Phillips storms the base behind him. In 2014 he escapes the Triskelion on a modern one, bringing down a Quinjet with his shield.",
  },
  'captain-america-shield': {
    name: "Captain America's Shield",
    kind: 'weapon',
    description: "Round Vibranium shield that Howard Stark gives Steve Rogers in London in 1943. It goes down with him in the Valkyrie and is found in the ice in 2011. Howard keeps a prototype of it: in 2010 Coulson finds it among Howard's things in Tony Stark's house, and Tony uses it to level his particle accelerator. In 2012 Steve carries it again: he fights Loki with it in Stuttgart, it stops a blow of Mjolnir in a forest, and he fights with it in the Battle of New York. In the animated universe Captain America carries it in occupied France, against the Red Skull's Doomsday Device and on the Beyonder's Battleworld.",
  },
  'captain-america-trading-cards': {
    name: 'Captain America Trading Cards',
    kind: 'record',
    description: "Phil Coulson's vintage set of Captain America trading cards, near mint, which took him a couple of years to collect. In 2012 he never gets Steve Rogers to sign them: after his death Nick Fury throws them, stained with his blood, in front of Steve and Tony Stark to pull the team together, though Maria Hill points out they were in Coulson's locker, not his jacket.",
  },
  'casket-of-ancient-winters': {
    name: 'Casket of Ancient Winters',
    kind: 'relic',
    description: "The source of the Frost Giants' power, which can bury a world in ice. In 965 Laufey turns it on Earth, until Odin takes it from Jotunheim to his Weapons Vault in Asgard. In 2010 three Frost Giants try to steal it back; it shows Loki that he is a Frost Giant, and he uses it to freeze Heimdall and to hold the Bifröst open on Jotunheim, until Thor breaks the bridge.",
  },
  'centipede-serum': {
    name: 'Centipede Serum',
    kind: 'material',
    description: "Centipede's blend of alien metal, gamma radiation, the super-soldier serum and Extremis, worn in a device on the forearm. In 2013 and 2014 it makes its subjects strong, and unstabilized it makes them explode.",
  },
  cerebro: {
    name: 'Cerebro',
    kind: 'technology',
    description: "Machine built by Hank McCoy that amplifies Charles Xavier's telepathy to locate mutants. The first one he builds, at Division X, is destroyed in Sebastian Shaw's attack. Around 2004, in the original timeline, Mystique sabotages it and leaves Xavier in a coma, and Jean Grey uses it to find Magneto. Weeks later William Stryker takes parts of it from the school and builds a copy at Alkali Lake, where he makes Xavier use it against every mutant and Magneto turns it against humans. In the animated series, Xavier uses it to show Bishop's memories of 2055, and Jean Grey wears one of its helmets to break into the Juggernaut's mind. With Xavier gone, Jean uses it to find a tear in the astral plane, to search for him and to calm Rogue's mind, and a portable projector shows Graydon Creed a hologram of his father. Later it picks up the signal of a Shi'ar prison ship buried under Manhattan. In the reality of Legion, around 1955, Charles uses a machine of his own, a forerunner of it, to find Amahl Farouk in Morocco.",
  },
  'chitauri-helmet': {
    name: 'Chitauri Helmet',
    kind: 'relic',
    description: "A helmet kept by volunteer firemen from the clean-up of New York, which carries a Chitauri virus. In 2013 it kills three of them in Pennsylvania, infects Jemma Simmons and goes with Coulson's team to the Sandbox, where she and Leo Fitz make a cure from it.",
  },
  'chitauri-mothership': {
    name: 'Chitauri Mothership',
    kind: 'spacecraft',
    description: 'The ship that commands the Chitauri army beyond the portal Loki opens over Manhattan. In 2012 Tony Stark flies a nuclear missile through the portal into it, and when it explodes every Chitauri on Earth falls dead.',
  },
  'cloak-of-levitation': {
    name: 'Cloak of Levitation',
    kind: 'relic',
    description: 'The cloak of Doctor Strange, worn when he and Spider-Man stop Baron Mordo from freeing Dormammu and when he leads She-Hulk into the mind of Bruce Banner.',
  },
  'cosmic-control-rod': {
    name: 'Cosmic Control Rod',
    kind: 'technology',
    description: 'The rod of Annihilus, one of the two warlords who come out of the Negative Zone through a portal Reed Richards opens by accident and fight their war over the Earth.',
  },
  'cosmic-storm-machine': {
    name: 'Storm Machine',
    kind: 'technology',
    description: 'The machine Reed Richards builds at the Baxter Building in the Fox films to re-create the cosmic storm and cure the four. In 2005 Victor von Doom powers it with his own electricity to make Ben Grimm human, and Ben goes back into it to become the Thing again.',
  },
  'crimson-gem-of-cyttorak': {
    name: 'Crimson Gem of Cyttorak',
    kind: 'relic',
    description: 'The gem that gives Cain Marko the power of the Juggernaut. A stranger takes that power with it, and once Cain gets it back he throws the gem into space.',
  },
  'cross-species-formula': {
    name: 'Cross-Species Formula',
    kind: 'material',
    description: "Curt Connors's formula with lizard DNA, completed with Richard Parker's decay rate algorithm. In 2012 it regrows a three-legged mouse's leg at Oscorp; Rajit Ratha takes it to test on veterans, Connors injects himself with it and becomes the Lizard, and he tries to spread it over New York from Oscorp Tower.",
  },
  'cyclops-motorcycle': {
    name: "Cyclops' Motorcycle",
    kind: 'land-vehicle',
    description: 'The motorcycle of Scott Summers, Cyclops, kept at the Xavier mansion. Around 2004, in the original timeline, Logan takes it without asking to reach Rogue at the train station, and again when he leaves for Alkali Lake; he brings it back out of gas. Around 2006, in the same timeline, Scott rides it back to Alkali Lake, where he dies.',
  },
  'cyclops-visor': {
    name: "Cyclops' Visor",
    kind: 'cosmetic',
    description: 'The ruby-quartz visor and glasses that hold back the optic blasts of Scott Summers, Cyclops. He is almost never seen without one.',
  },
  'damaskinos-ring': {
    name: 'Damaskinos Ring',
    kind: 'relic',
    description: "The family ring of the Damaskinos, a gift from Eli Damaskinos to his son Nomak. In 1999 Nomak hands it to Whistler in the sewers of Prague, so that Blade will learn the truth: the Reapers are Damaskinos's work.",
  },
  danzan: {
    name: 'Danzan',
    kind: 'weapon',
    description: "Centuries-old sword whose name means \"separator\". Ichirō Yashida offers it to Logan in 1945, after Logan saves him from the bomb on Nagasaki, and Logan asks him to keep it; in 2013 Yukio wields it in a bar in the Yukon and gives it to Logan on Yashida's behalf.",
  },
  'daredevil-billy-club': {
    name: "Daredevil's Billy Club",
    kind: 'weapon',
    description: "Matt Murdock's white cane, which opens into the billy club he fights with as Daredevil in the Fox films. In 2002 Bullseye catches it and kills Nikolaos Natchios with it, so that Elektra blames Daredevil, and Ben Urich works out that the club is a blind man's cane.",
  },
  'daredevil-suit': {
    name: 'Daredevil Suit',
    kind: 'weapon',
    description: 'Red leather suit with a horned mask that Matt Murdock wears as Daredevil in the Fox films. In 2002 he fights Bullseye and Wilson Fisk in it, and Elektra stabs him through it with her sai.',
  },
  'dark-aster': {
    name: 'Dark Aster',
    kind: 'spacecraft',
    description: "Ronan's Kree warship, some four kilometers wide. In 2014 he kills a Nova Corps officer aboard it and sets the Power Stone in his hammer there, and brings it down on Xandar, where the Guardians board it, Rocket crashes a Ravager ship into its flight deck and it falls on the city.",
  },
  'dark-elf-ark': {
    name: 'Dark Elf Ark',
    kind: 'spacecraft',
    description: "The great warships of the Dark Elves, which carry their Harrow fighters and can cloak themselves even from Heimdall. Around 2988 BC Malekith escapes Bor's army in the last of them, where he and his people sleep for five thousand years; in 2013 he attacks Asgard from it, leaves the Dark World in it with the Aether and lands it in Greenwich, where, sent after him to the Dark World by Erik Selvig, it falls on Malekith and crushes him.",
  },
  'dark-elf-harrow': {
    name: 'Dark Elf Harrow',
    kind: 'spacecraft',
    description: "The blade-shaped fighters of the Dark Elves, launched from their Ark. In 2013 they attack Asgard, and Malekith's crashes into the throne room; Thor steals that one to escape with Jane Foster and Loki, and knocks the head off a statue of his grandfather Bor with it.",
  },
  daystar: {
    name: 'Daystar',
    kind: 'material',
    description: "A synthetic virus against vampires made by Sommerfield, of the Nightstalkers, which needs Dracula's blood to work. In 2004 Blade drives the only arrow of it into Drake, and it kills him, Danica Talos and the vampires around them, though not the whole race.",
  },
  'deadpool-katanas': {
    name: "Deadpool's Katanas",
    kind: 'weapon',
    description: 'The two katanas of Wade Wilson, the mercenary of Team X, who fights with them when the team storms the office of a diamond trafficker in Lagos.',
  },
  'death-seed': {
    name: 'Death Seed',
    kind: 'relic',
    description: 'A gift of the Celestial Eson the Searcher. Aboard Ship, in ancient Egypt, it gives En Sabah Nur the power that makes him Apocalypse.',
  },
  'decay-rate-algorithm': {
    name: 'Decay Rate Algorithm',
    kind: 'record',
    description: "Richard Parker's equation, the piece Curt Connors's cross-species work was missing. In 2012 Peter finds it in his father's briefcase and gives it to Connors, whose formula works with it.",
  },
  destroyer: {
    name: 'Destroyer',
    kind: 'weapon',
    description: "The enchanted metal giant that guards Odin's Weapons Vault in Asgard. In 2010 it kills three Frost Giants who break in, and King Loki sends it to Earth to kill Thor; it lays waste to Puente Antiguo, New Mexico, until Thor, with Mjolnir back in his hand, destroys it.",
  },
  diviner: {
    name: 'Diviner',
    kind: 'relic',
    description: 'A Kree obelisk, called the Obelisk, that turns to stone anyone who touches it unless they carry Inhuman genes, and holds Terrigen crystals inside. Werner Reinhardt digs one up in Chaves and tests it in 1945, the SSR seizes it, and in 2014–2015 Hydra and S.H.I.E.L.D. fight over it until it opens in the temple of the Kree city and changes Skye and Raina. Afterlife keeps others of its kind.',
  },
  'division-3-airship': {
    name: 'Division 3 Airship',
    kind: 'aircraft',
    description: 'The airship from which Division 3 hunts David Haller, sure that he will end the world, until his other selves take it over.',
  },
  'dken-imperial-cruiser': {
    name: "D'Ken's Imperial Cruiser",
    kind: 'spacecraft',
    description: "The ship of D'Ken, emperor of the Shi'ar, in orbit around the Moon. Aboard it he breaches the M'Kraan Crystal, until the Phoenix stops him.",
  },
  'doctor-doom-armor': {
    name: "Doctor Doom's Armor",
    kind: 'weapon',
    description: "The armor and mask of Victor von Doom, ruler of Latveria. He wears it as he traps the Fantastic Four in his castle, seals Washington under a dome and fights on the Beyonder's Battleworld. In the Fox films it is only a metal mask, a gift from the people of Latveria, which Victor puts on in 2005, when his body has turned to metal. In 2007 he wakes inside it in Latveria, and later puts on a full new armor to steal the Silver Surfer's board.",
  },
  'doctor-octopus-arms': {
    name: "Doctor Octopus' Arms",
    kind: 'weapon',
    description: "The four mechanical arms of Doctor Octopus, Spider-Man's enemy from the kidnapping of Felicia Hardy to the Beyonder's Battleworld. In the Raimi films they are Otto Octavius's smart arms, worked through a neural link; in 2004 his demonstration fuses them to his spine and, with the inhibitor chip gone, they bend his mind, until he drowns with them in the Hudson.",
  },
  'doom-flying-fortress': {
    name: "Doctor Doom's Flying Fortress",
    kind: 'aircraft',
    description: 'The flying fortress of Doctor Doom, ruler of Latveria. It appears while he holds Sue Storm at Castle Doom.',
  },
  doombots: {
    name: 'Doombots',
    kind: 'technology',
    description: 'Robot doubles of Doctor Doom that fight for him or stand in for him. They guard his castle in Latveria, and they attack Bruce Banner and his cousin Jennifer Walters.',
  },
  'dooms-time-platform': {
    name: "Doom's Time Platform",
    kind: 'technology',
    description: "The time machine in Doctor Doom's castle in Latveria. With it he sends Reed, Johnny and Ben to ancient Greece for a coffin, then pulls them back.",
  },
  'doomsday-device-keys': {
    name: 'Doomsday Device Keys',
    kind: 'technology',
    description: "The keys to the Red Skull's Doomsday Device, which the Six American Warriors divide among themselves in World War II after Captain America and the Skull are trapped in its vortex. Decades later the Device is opened again.",
  },
  dwarfs: {
    name: 'D.W.A.R.F.s',
    kind: 'technology',
    description: "Leo Fitz and Jemma Simmons's small flying drones, named after the seven dwarfs. In 2013 they help take back the Bus from Camilla Reyes's soldiers.",
  },
  eclector: {
    name: "Yondu's Ship",
    kind: 'spacecraft',
    description: "The great ship of Yondu Udonta's Ravagers, from which their small ships fly. In 2014 it picks Quill and Gamora out of open space outside Knowhere, and from it Yondu leads his Ravagers against Ronan over Xandar.",
  },
  edta: {
    name: 'EDTA',
    kind: 'material',
    description: 'An anticoagulant that Karen Jenson finds makes vampire blood explode. Blade kills Deacon Frost with syringes of it. In 1999 Scud builds it into a punch that injects it.',
  },
  'elektra-necklace': {
    name: "Elektra's Necklace",
    kind: 'relic',
    description: "A pendant that Elektra Natchios's mother gave her before she died, which Elektra shows Matt Murdock on his rooftop. After Elektra's death in 2002 he finds it there, with her name in braille. By Christmas 2004 Elektra has it again, and Abby Miller tries to steal it.",
  },
  'elektra-red-outfit': {
    name: "Elektra's Red Outfit",
    kind: 'weapon',
    description: 'The red outfit Elektra Natchios wears as a contract killer, part of her legend along with her sai. In 2004 she wears it to kill DeMarco.',
  },
  'elektra-sai': {
    name: "Elektra's Sai",
    kind: 'weapon',
    description: "Elektra Natchios's pair of sai. In 2002 she stabs Daredevil through the shoulder with one, and Bullseye kills her with one of them. Brought back to life, in 2004 she kills DeMarco, Kirigi and Typhoid with them.",
  },
  'exo-7-falcon': {
    name: 'EXO-7 Falcon',
    kind: 'weapon',
    description: 'The mechanical wings Sam Wilson flew as a pararescueman. In 2014 he takes the last pair from Fort Meade to help Captain America, catches Jasper Sitwell in mid-air and fights on the Insight Helicarriers until the Winter Soldier wrecks them.',
  },
  extremis: {
    name: 'Extremis',
    kind: 'material',
    description: "Maya Hansen's treatment that recodes the brain's repair system so that a living thing regrows what it has lost. In 1999 it makes a plant regrow and then explode. A.I.M. turns it into a cure for injured veterans that lets them heal and burn, but bodies that reject it explode, and Aldrich Killian passes the explosions off as the Mandarin's bombings. In 2013 Killian injects Pepper Potts with it, and Tony Stark stabilizes her.",
  },
  'eye-implant': {
    name: 'Eye Implant',
    kind: 'technology',
    description: "A bionic eye that lets a handler see what its wearer sees, give orders and kill them. In 2013 Akela Amador and Centipede's soldiers wear one, and Mike Peterson wakes with one after his supposed death.",
  },
  'eye-of-agamotto': {
    name: 'Eye of Agamotto',
    kind: 'relic',
    description: 'The amulet of Doctor Strange, worn when he and Spider-Man stop Baron Mordo and when he leads She-Hulk into the mind of Bruce Banner. In Earth-616 it holds the Time Stone.',
  },
  'ezekiel-suit': {
    name: "Ezekiel's Suit",
    kind: 'weapon',
    description: 'The spider suit Ezekiel Sims wears in 2003 to hunt Julia Cornwall, Mattie Franklin and Anya Corazón, at Grand Central, at the 4 Star Diner and at the Pepsi-Cola bottling plant where he dies.',
  },
  'fantastic-four-uniforms': {
    name: 'Fantastic Four Uniforms',
    kind: 'weapon',
    description: "Blue suits of unstable molecules that Victor von Doom designs for the crew of his space station in the Fox films. Exposed to the cosmic storm like the four, in 2005 they turn invisible with Sue, stretch with Reed and withstand Johnny's flames.",
  },
  fantasticar: {
    name: 'Fantasticar',
    kind: 'aircraft',
    description: 'The flying car of the Fantastic Four. In it the four escape from Castle Doom, in Latveria. In the Fox films Reed builds it in 2007: the four escape Siberia in it, and Reed and Sue fly off in it after their wedding in Japan.',
  },
  'farouks-body': {
    name: "Farouk's Body",
    kind: 'relic',
    description: 'The body of Amahl Farouk, the Shadow King. Charles Xavier drives him out of it in Morocco and the Mi-Go monks hide it; Farouk searches for it from mind to mind until he takes it back at Le Désolé.',
  },
  'fukyama-basket': {
    name: "Fukyama's Basket",
    kind: 'cosmetic',
    description: 'The basket that Admiral Fukyama, head of Division 3, wears over his head, speaking through his androids, the Vermillion.',
  },
  'furys-pager': {
    name: "Fury's Pager",
    kind: 'technology',
    description: 'Two-way pager that Nick Fury carries in 1995. Carol Danvers takes it at Pegasus, then upgrades it to reach her across galaxies and gives it back for emergencies only. In 2018 the Avengers find it after the Snap, and Carol answers.',
  },
  'furys-suv': {
    name: "Fury's SUV",
    kind: 'land-vehicle',
    description: "Nick Fury's armored S.H.I.E.L.D. SUV, with a talking computer, autopilot and a hidden gun. In 2014 Hydra gunmen and the Winter Soldier ambush him in it in Washington, and a grenade flips it over.",
  },
  'galactus-ship': {
    name: "Galactus's Ship",
    kind: 'spacecraft',
    description: 'The ship in which Galactus crosses space. It appears over Manhattan when he comes for Earth, and the Human Torch reaches it to bring back the weapon that saves the planet.',
  },
  'gambit-staff': {
    name: "Gambit's Staff",
    kind: 'weapon',
    description: 'The bo staff that Remy LeBeau, Gambit, fights with alongside his charged cards.',
  },
  'gamma-cannon': {
    name: 'Gamma Cannon',
    kind: 'weapon',
    description: 'The cannon that Peggy Carter and Howard Stark fire at Stark Pictures to drive the Zero Matter out of Whitney Frost.',
  },
  'gamora-sword': {
    name: "Gamora's Sword",
    kind: 'weapon',
    description: "Gamora's folding sword. In 2014 she cuts off Groot's arms with it on Xandar and beats Nebula with it on the Dark Aster.",
  },
  'ganali-device': {
    name: 'Ganali Device',
    kind: 'technology',
    description: "Oscorp's machine to turn a serum into a cloud over a neighbourhood or a whole city, shelved because it could spread a toxin. In 2012 the Lizard loads it with his formula on the roof of Oscorp Tower, and Peter Parker swaps in the antidote.",
  },
  'gh-325': {
    name: 'GH-325',
    kind: 'material',
    description: 'The drug, taken from the body of a blue-skinned alien kept at the Guest House, that brings Phil Coulson back from the dead in 2012 and saves Skye in 2014; Raina makes a copy of it for John Garrett.',
  },
  'goblin-glider': {
    name: 'Goblin Glider',
    kind: 'aircraft',
    description: "The glider of the Goblins. The Hobgoblin flies one when Norman Osborn hires him to kill the Kingpin, and the Green Goblin, Osborn's second self, tows a tied-up Peter Parker behind his to the George Washington Bridge. In the Raimi films it is a military prototype built by Oscorp; in 2002 Norman Osborn takes it as the Green Goblin, and on Roosevelt Island it impales him when Spider-Man dodges it. In 2004 Harry Osborn finds one in a secret room of the Osborn penthouse. In 2005 Harry Osborn rides a board-shaped one, and Venom impales him on it.",
  },
  'gravimetric-spikes': {
    name: 'Gravimetric Spikes',
    kind: 'technology',
    description: 'The devices Erik Selvig builds in London to steady the focal point of the Convergence. In 2013, taped together and planted around the Old Royal Naval College in Greenwich, they let Jane Foster and Selvig throw the Dark Elves across the worlds, send Malekith back to the Dark World piece by piece and then send his falling ship after him.',
  },
  gravitonium: {
    name: 'Gravitonium',
    kind: 'material',
    description: "A rare element that distorts gravity. In 2013 Ian Quinn's supply swallows Franklin Hall, and S.H.I.E.L.D. hides it under the Fridge, where Hydra takes it for Quinn in 2014.",
  },
  'green-goblin-armor': {
    name: 'Green Goblin Armor',
    kind: 'weapon',
    description: 'Flight armor that Oscorp builds for the military, with a monstrous green helmet that Norman Osborn puts in place of the original. In 2002 it disappears from Oscorp the night the performance enhancers give him his second self, and he wears it as the Green Goblin until he dies on Roosevelt Island. In 2004 Harry Osborn finds it in a secret room of the Osborn penthouse.',
  },
  gungnir: {
    name: 'Gungnir',
    kind: 'weapon',
    description: 'The spear of the king of Asgard. Odin carries it against the Frost Giants in 965 and in 2010, when he rescues Thor in Jotunheim and banishes him; Loki takes it with the throne, kills Laufey with it and fights Thor with it on the Bifröst.',
  },
  'hadron-enforcer': {
    name: 'Hadron Enforcer',
    kind: 'weapon',
    description: "The big gun Rocket builds in 2014 from parts of the Milano, 'for if you wanna blow up moons'. Drax threatens Yondu's ship with it, it does nothing to Ronan on the Dark Aster, and on Xandar Drax shatters Ronan's hammer with it.",
  },
  'hammer-drones': {
    name: 'Hammer Drones',
    kind: 'technology',
    description: 'The armored suits Justin Hammer builds to replace Iron Man, which Ivan Vanko turns into unmanned drones, one line for each branch of the U.S. military. In 2010 Vanko takes control of them at the Stark Expo; Iron Man and War Machine destroy them, and the rest blow up.',
  },
  'hank-mccoy-serum': {
    name: "Hank McCoy's Serum",
    kind: 'material',
    description: "The cure Hank McCoy makes from Raven's blood; when he takes it alone it covers him in blue fur. In 1973 Charles Xavier takes a serum of his that lets him walk but shuts off his telepathy, until he stops.",
  },
  'hawkeye-bow': {
    name: "Hawkeye's Bow",
    kind: 'weapon',
    description: "The bow of Clint Barton, Hawkeye. In 2010 he covers Thor with it from above at S.H.I.E.L.D.'s crater site in New Mexico. In 2012, under Loki's spell, he blows up an engine of the Helicarrier with an explosive arrow; freed, he calls out targets from a rooftop in the Battle of New York. In the animated series he fights with Force Works.",
  },
  'haztech-exoskeleton': {
    name: 'HazTech Exoskeleton',
    kind: 'technology',
    description: 'Exoskeleton developed by AccuTech, a Stark Industries subsidiary, based on the technology of the Iron Man armor. In 2010 a video for the Stark Expo shows its prototype arm in the AccuTech lab and announces the full exoskeleton for the Expo.',
  },
  'heart-of-darkness': {
    name: 'Heart of Darkness',
    kind: 'relic',
    description: "A crystal in the Mandarin's lair that, fed by his ten rings, covers Manhattan in a mist that kills all power, until Iron Man destroys it.",
  },
  helion: {
    name: 'Helion',
    kind: 'spacecraft',
    description: "The ship of the Kree Starforce. It takes the team to the ambush on Torfa and to Mar-Vell's laboratory in orbit, where the Quadjet destroys it on its way out of the hangar.",
  },
  'hulkbuster-armor': {
    name: 'Hulkbuster Armor',
    kind: 'weapon',
    description: 'The heavy armor Tony Stark wears against the Hulk in Los Angeles and to stop the neutron bomb of Firepower.',
  },
  iliad: {
    name: 'Iliad',
    kind: 'watercraft',
    description: "S.H.I.E.L.D.'s aircraft carrier. On the day S.H.I.E.L.D. falls in 2014 its loyal agents retake it from Hydra instead of sinking it, and it becomes the base of Gonzales's faction; in 2015 Jiaying's Inhumans seize it.",
  },
  'inhibitor-collars': {
    name: 'Inhibitor Collars',
    kind: 'technology',
    description: "Collars that shut off a mutant's powers. Genosha puts them on the mutants it enslaves, and in 1992 the soldiers who take the X-Men away put them on their prisoners.",
  },
  iridium: {
    name: 'Iridium',
    kind: 'material',
    description: "A rare metal found in meteorites. In 2012, under Loki's spell, Clint Barton steals it from a lab in Stuttgart so that Erik Selvig's device can hold its portal open as wide and as long as Loki wants.",
  },
  'iron-man-armor': {
    name: 'Iron Man Armor',
    kind: 'weapon',
    description: "The armor of Tony Stark, Iron Man, rebuilt again and again. In 2008 he builds the first one with Ho Yinsen in a Ten Rings cave in Afghanistan and flies out in it; back home he builds a second one and a third in gold-titanium alloy painted hot rod red, and frees Gulmira in it, while Obadiah Stane has his own built from the wreck of the first. In 2010 he drops into the Stark Expo in one, fights Ivan Vanko in Monaco in a briefcase armor, wears one drunk at his birthday party, where James Rhodes takes the second one, and fights Vanko's drones at the Stark Expo in a new one. In 2012 he flies one to Stuttgart, fights Thor in a forest and restarts a Helicarrier engine in it; at Stark Tower a new one, the Mark VII, catches him when Loki throws him out of a window, and in it he carries a nuclear missile through the portal over Manhattan. In the animated series its stolen designs end up in the armors of his enemies, and the Mandarin learns who he is when it fails at the Heart of Darkness. By 2013 Tony has built dozens more, up to the Mark 42, whose pieces fly to him on command and which he can also pilot from afar; it carries him from his collapsing house in Malibu to Tennessee. On the Roxxon Norco, at his House Party Protocol, Jarvis flies all the others into battle, and then destroys them all in the Clean Slate Protocol.",
  },
  'iron-monger-armor': {
    name: 'Iron Monger Armor',
    kind: 'weapon',
    description: "The giant armor Obadiah Stane has built in Sector 16, under the big arc reactor of Stark Industries, from the wreck of Tony Stark's first one. In 2008, powered by the reactor he tears out of Tony's chest, it fights Iron Man until Pepper Potts overloads the big reactor and Stane dies.",
  },
  'item-47': {
    name: 'Item 47',
    kind: 'weapon',
    description: 'A Chitauri gun left over from the Battle of New York: of the 47 known alien objects that hit the ground after the portal closed above Manhattan, the only one that still works, because Bennie Pollack got it working. In 2012 he and Claire Wise rob five banks with it, from Allentown to Savannah, until Jasper Sitwell catches them in a motel in Key West.',
  },
  'jane-foster-van': {
    name: "Jane Foster's Van",
    kind: 'land-vehicle',
    description: 'The van in which Jane Foster, Erik Selvig and Darcy Lewis chase atmospheric anomalies in New Mexico. In 2010 they run over Thor with it the night he falls from the sky, Jane hits him again the next morning, and that night she drives him to the crater where his hammer lies.',
  },
  'jericho-missile': {
    name: 'Jericho Missile',
    kind: 'weapon',
    description: "Stark Industries' new missile, the first to use its repulsor technology. In 2008 Tony Stark demonstrates it in Kunar Province, and the Ten Rings, who already have his guns, want him to build them one.",
  },
  'karen-jenson-cure': {
    name: "Karen Jenson's Cure",
    kind: 'material',
    description: 'A gene therapy that Karen Jenson designs to cure vampirism caught from a bite. It cures her, but not Blade, who was born with it; he turns it down to keep his strength.',
  },
  'kingpin-stealth-sky-ship': {
    name: "Kingpin's Stealth Sky Ship",
    kind: 'aircraft',
    description: "The Kingpin's stealth airship. It carries John Hardesky away from S.H.I.E.L.D., and the Kingpin's men are about to execute the Black Cat and Spider-Man, disguised as Hardesky, aboard it when S.H.I.E.L.D. attacks; it goes down in the Hudson, and everyone aboard escapes.",
  },
  'legacy-virus': {
    name: 'Legacy Virus',
    kind: 'material',
    description: "The plague that Apocalypse brews for Graydon Creed in 1993, to be blamed on mutants. Bishop comes from 2055 to destroy it and Cable from 3999 to stop him, because the antibodies Wolverine makes against it save mutants in Cable's future.",
  },
  'lemurian-star': {
    name: 'Lemurian Star',
    kind: 'watercraft',
    description: "S.H.I.E.L.D.'s mobile satellite launch ship, which puts Project Insight's satellites in orbit. In 2014 Batroc's pirates take it in the Indian Ocean, and Captain America, Black Widow and S.T.R.I.K.E. retake it.",
  },
  'lemurian-star-drive': {
    name: 'Lemurian Star Drive',
    kind: 'record',
    description: "The flash drive onto which Black Widow copies the Lemurian Star's files in 2014. Nick Fury cannot open it and gives it to Steve Rogers before he is shot; Steve hides it in a hospital vending machine, Natasha takes it, and it leads them to Camp Lehigh, where it wakes Arnim Zola's mind.",
  },
  'light-speed-engine': {
    name: 'Light-Speed Engine',
    kind: 'technology',
    description: 'The engine Mar-Vell builds at Project Pegasus as Dr. Wendy Lawson, powered by the Tesseract. Carol Danvers shoots it in 1989 and absorbs its energy, and the Skrulls later search her memories for it.',
  },
  'lilandra-starcruiser': {
    name: "Lilandra's Starcruiser",
    kind: 'spacecraft',
    description: "The ship of Lilandra, princess and later Majestrix of the Shi'ar. In the Phoenix Saga the Starjammers take the M'Kraan Crystal from it, and on the Moon Jean Grey runs into its beam and dies.",
  },
  'lizard-antidote': {
    name: 'Lizard Antidote',
    kind: 'material',
    description: "The cure for Curt Connors's formula. In 2012 Gwen Stacy makes it in Oscorp's lab, her father carries it to the roof of Oscorp Tower, and its cloud turns Connors and the police officers back into men.",
  },
  lola: {
    name: 'Lola',
    kind: 'land-vehicle',
    description: "Phil Coulson's red Corvette, which can fly. He drives it off the Bus in 2013, and in 2014 he escapes in it with Skye until Deathlok shoots it. Repaired, in 2015 Coulson drives Skye to the Retreat in it.",
  },
  'magneto-helmet': {
    name: "Magneto's Helmet",
    kind: 'technology',
    description: 'Helmet made by the Soviets for Sebastian Shaw that blocks telepathy. Erik Lehnsherr takes it from him in Cuba and keeps it. Around 2004, in the original timeline, Mystique brings it to him after his escape from his plastic prison, and he wears it at Alkali Lake. Around 2006, in the same timeline, he wears it to free Mystique from a prison convoy and to attack Alcatraz.',
  },
  'magneto-machine': {
    name: "Magneto's Machine",
    kind: 'technology',
    description: 'Machine built by Magneto whose radiation turns humans into mutants, though their bodies reject the mutation and die, and which nearly kills him to run. Around 2004, in the original timeline, he tests it on Senator Kelly and sets it in the torch of the Statue of Liberty, with Rogue running it on his power, to turn the world leaders at Ellis Island; Logan breaks it.',
  },
  'mandarins-rings': {
    name: "Mandarin's Rings",
    kind: 'relic',
    description: "The ten rings of the Mandarin. He loses them when Fin Fang Foom's portal is destroyed, hunts them down one by one, and with all ten feeds the Heart of Darkness.",
  },
  'mar-vells-laboratory': {
    name: "Mar-Vell's Laboratory",
    kind: 'spacecraft',
    description: "Mar-Vell's Kree cruiser, cloaked in orbit around Earth, where she worked on the Tesseract and hid Skrull refugees. Carol Danvers finds it in 1995, with Talos's family and the Tesseract still aboard.",
  },
  'midnight-oil': {
    name: 'Midnight Oil',
    kind: 'material',
    description: 'A gas made by Howard Stark that destroyed Soviet soldiers at Finow. Johann Fennhoff tries it on a cinema audience and hypnotizes Howard into flying it over Times Square.',
  },
  milano: {
    name: 'Milano',
    kind: 'spacecraft',
    description: "Peter Quill's orange and blue ship. In 2014 he flies it to Morag for the Orb; the Nova Corps hold it at the Kyln, where his band escapes in it; Rocket builds the Hadron Enforcer from its parts; it threatens Yondu's ship, breaches the Dark Aster over Xandar and is wrecked in the crash, and the Nova Corps rebuild it for the Guardians.",
  },
  'mind-control-serum': {
    name: 'Mind Control Serum',
    kind: 'material',
    description: 'Fluid drawn from the brain of Jason Stryker, which his father, William Stryker, uses to control mutants. Around 2004, in the original timeline of the Fox films, it sends Nightcrawler to attack the President, makes Magneto tell Stryker about Cerebro, and turns Cyclops and Lady Deathstrike into his soldiers.',
  },
  mjolnir: {
    name: 'Mjolnir',
    kind: 'weapon',
    description: "The hammer of Thor, forged in the heart of a dying star. In 2010 Odin casts it after the banished Thor with a spell that lets only the worthy lift it; it lands in a crater in the New Mexico desert, where S.H.I.E.L.D. builds a compound around it and Thor fails to lift it, until his sacrifice before the Destroyer brings it back to his hand. In 2012 Thor brings it to Earth after Loki: Captain America's shield stops a blow of it in a forest, and in the Battle of New York Thor calls down lightning with it from the spire of the Chrysler Building. In 2013 Thor ends the war for the Nine Realms with it on Vanaheim, scars Malekith with its lightning when he kills Frigga, strikes the Aether with it on the Dark World in vain, and fights Malekith across the worlds in Greenwich. In the animated series its power fuels the blast of Galactus that destroys Ego, and Thor carries it when he and the Hulk stop a gamma plague under Detroit.",
  },
  'mkraan-crystal': {
    name: "M'Kraan Crystal",
    kind: 'relic',
    description: "Shi'ar crystal with a whole galaxy inside. Lilandra steals it to keep it from her brother D'Ken, the Starjammers take it from her ship, D'Ken breaches it, and the Phoenix carries it into the heart of the Sun, where no one can reach it again.",
  },
  monolith: {
    name: 'Monolith',
    kind: 'relic',
    description: 'A Kree rock, a weapon against the Inhumans, kept in the hold of the Iliad; in 2015 it breaks out at the Playground and swallows Jemma Simmons.',
  },
  'mutant-cure': {
    name: 'Mutant Cure',
    kind: 'material',
    description: 'A mutant antibody that suppresses the X gene, which Worthington Labs makes from the DNA of a mutant boy, Jimmy, in the original timeline of the Fox films. Around 2006 it is offered to mutants as a cure and loaded into darts by the government; it takes away the powers of Mystique, Magneto and Rogue.',
  },
  'mutant-registration-act': {
    name: 'Mutant Registration Act',
    kind: 'record',
    description: "The registration of mutants run by Henry Gyrich's Mutant Control Agency. The X-Men break into the agency and destroy its files, and the President shuts the program down.",
  },
  nanomask: {
    name: 'Nanomask',
    kind: 'technology',
    description: "A Hydra mask that copies a face and voice. Bakshi wears Talbot's and Agent 33 May's until May fuses it to her face in 2015; repaired by its maker, it lets Kara Palamas take any face, and she dies wearing May's.",
  },
  'neogenic-recombinator': {
    name: 'Neogenic Recombinator',
    kind: 'technology',
    description: "Curt Connors' machine for rewriting DNA. It turns him into the Lizard and Mac Gargan into the Scorpion and makes Michael Morbius a living vampire, until Farley Stillwell blows up all neogenic research.",
  },
  neutralizer: {
    name: 'Neutralizer',
    kind: 'weapon',
    description: "A weapon that takes a mutant's powers away, built by the Defense Department from Forge's early designs. The X-Cutioner fires one at Magneto at the United Nations, and Storm takes the blast.",
  },
  'night-night-gun': {
    name: 'Night-Night Gun',
    kind: 'weapon',
    description: "Leo Fitz and Jemma Simmons's sleep gun, later made a pistol. In 2013 Grant Ward stops Mike Peterson with it at Union Station, and Simmons knocks out Jasper Sitwell with one at the Hub.",
  },
  nitramene: {
    name: 'Nitramene',
    kind: 'material',
    description: 'An explosive among the inventions stolen from Howard Stark; one destroys a Roxxon refinery.',
  },
  'nova-starblaster': {
    name: 'Starblaster',
    kind: 'spacecraft',
    description: "The fighters of the Nova Corps, whose tractor beams subdue Quill's band on Xandar. In 2014, led by Denarian Saal, they lock together into an energy net under the Dark Aster until Ronan destroys them with the Power Stone.",
  },
  'octavius-fusion-reactor': {
    name: "Octavius's Fusion Reactor",
    kind: 'technology',
    description: 'The fusion reactor Otto Octavius designs to run on tritium, in the Raimi films. In 2004 the first one runs out of control at his demonstration and kills his wife; as Doctor Octopus he builds a bigger one on an abandoned Hudson pier and, back in his right mind, drowns it in the river.',
  },
  'overkill-device': {
    name: 'Overkill Device',
    kind: 'weapon',
    description: 'A weapon of South Ossetian separatists that fires enemy weapons from afar; in 2013 Grant Ward and Leo Fitz disable it. In 2014 Fitz and Mack rebuild it, and Coulson turns Carl Creel to stone with it.',
  },
  'panther-habit': {
    name: 'Panther Habit',
    kind: 'weapon',
    description: 'The suit of the Black Panther, worn by the last queen of Wakanda five centuries ahead and when she comes back to 1896 to change history.',
  },
  'performance-enhancers': {
    name: 'Performance Enhancers',
    kind: 'material',
    description: "Oscorp's human performance enhancers, a vapor that gives rats an 800 percent increase in strength and, in one trial, drives a rat to violence and insanity. In 2002 Norman Osborn breathes it to save Oscorp's military contract, and it makes him stronger and gives him a second self, the Green Goblin. In 2004 Harry Osborn finds them in his father's secret room. In 2005 Harry Osborn breathes them to fight Peter.",
  },
  'peruvian-0-8-4': {
    name: 'Peruvian 0-8-4',
    kind: 'weapon',
    description: 'A Hydra weapon powered by Tesseract technology, found in an Inca temple in Peru in 2013 and sent to the Slingshot, which only pretends to shoot such things into the sun. In 2014 Hydra takes it from the Fridge, and Phil Coulson vaporizes John Garrett with it.',
  },
  'peter-parker-skateboard': {
    name: "Peter's Skateboard",
    kind: 'land-vehicle',
    description: "Peter Parker's skateboard in the Webb films. In 2012 he rides it at Midtown Science High School and carries it to Oscorp, where he is bitten.",
  },
  'pumpkin-bombs': {
    name: 'Pumpkin Bombs',
    kind: 'weapon',
    description: "The Green Goblin's jack-o'-lantern bombs in the Raimi films: some explode, some reduce people to bones and some open into blades. In 2002 he kills Oscorp's board with them in Times Square, slices Spider-Man's arm with the blades at a burning building, and blows off half of his mask on Roosevelt Island. In 2004 Harry Osborn finds them in a secret room of the Osborn penthouse. In 2005 one that Peter throws back scars Harry Osborn, and another destroys the symbiote and kills Eddie Brock.",
  },
  'punisher-battle-van': {
    name: "Punisher's Battle Van",
    kind: 'land-vehicle',
    description: "The Punisher's armored van, full of weapons, which he commands by voice. It drives into a burning warehouse to pull him away from the Man-Spider, and it blows up when the Man-Spider jumps on its hood and the Punisher drives it off a cliff.",
  },
  quadjet: {
    name: 'Quadjet',
    kind: 'aircraft',
    description: "The S.H.I.E.L.D. jet that Vers and Nick Fury take from Project Pegasus to Louisiana. Refitted by Talos, it carries them to Mar-Vell's laboratory in orbit, and on the way back Maria Rambeau shoots down Minn-Erva from it over the Mojave.",
  },
  quadrant: {
    name: 'The Quadrant',
    kind: 'spacecraft',
    description: "The third Quadrant of Yondu's Ravager ship, which breaks away when the ship explodes. After the Milano is lost and Yondu dies, the Guardians live aboard it.",
  },
  'quantum-scanner': {
    name: 'Quantum Scanner',
    kind: 'technology',
    description: 'Device of a future Wakanda that looks across history and other realities. The last Black Panther uses it to find the moment that could save her world.',
  },
  'quill-walkman': {
    name: "Quill's Walkman",
    kind: 'technology',
    description: "The Walkman Peter Quill takes from Earth in 1988, with his mother's mixtape, Awesome Mix Vol. 1. In 2014 a Kyln guard takes it and Quill goes back for it during the breakout, and on Knowhere he lets Gamora listen to it. His mother's last present, a second tape, Awesome Mix Vol. 2, waits unopened until after the Battle of Xandar.",
  },
  quinjet: {
    name: 'Quinjet',
    kind: 'aircraft',
    description: "S.H.I.E.L.D.'s jets. In 2012 Phil Coulson flies Steve Rogers to the Helicarrier in one; in another Natasha Romanoff flies Loki out of Stuttgart as a prisoner, until Thor pulls him out over the mountains; Clint Barton attacks the Helicarrier from one and Loki escapes in it; and Steve, Natasha and Barton fly one to New York, where it is shot down.",
  },
  'reaper-pheromones': {
    name: 'Reaper Pheromones',
    kind: 'material',
    description: "Pheromones harvested from a Reaper's adrenal glands, which draw the others in. In the sewers of Prague, in 1999, Whistler releases them when Chupa turns on him, and the Reapers devour Chupa.",
  },
  'reinhardt-head-bomb': {
    name: "Reinhardt's Bomb",
    kind: 'weapon',
    description: "A silver nitrate explosive built by Scud, which Blade sticks to the back of Reinhardt's head in Prague in 1999 to keep the Bloodpack in line. Scud says it is a dud, but when Reinhardt pulls it off and tosses it to him, Blade sets it off and kills him.",
  },
  'roxxon-norco': {
    name: 'Roxxon Norco',
    kind: 'watercraft',
    description: "A Roxxon oil tanker that spilled a million gallons of crude off Pensacola, impounded in a ship graveyard. In 2013 Aldrich Killian uses it to stage President Ellis's execution, and the battle with Iron Man's armors wrecks it.",
  },
  'selvig-portal-device': {
    name: "Selvig's Portal Device",
    kind: 'technology',
    description: "The device Erik Selvig builds around the Tesseract under Loki's spell, with iridium to keep its portal stable. In 2012, on the roof of Stark Tower, it opens the portal over Manhattan for the Chitauri behind a barrier nothing can break, until Natasha Romanoff shuts it down with Loki's scepter, through a safeguard Selvig built in.",
  },
  sentinels: {
    name: 'Sentinels',
    kind: 'technology',
    description: "Robots designed by Bolivar Trask to hunt mutants. In the Fox films, Magneto laces the first ones with steel and turns them on the White House in 1973; in the future of 2023, built from Mystique's DNA, they adapt to any mutant power. In the animated series, Trask builds them for Henry Gyrich, Master Mold makes them on its own, and by 2055 they rule over mutants and humans.",
  },
  'shield-helicarrier': {
    name: 'S.H.I.E.L.D. Helicarrier',
    kind: 'aircraft',
    description: "The flying aircraft carrier of S.H.I.E.L.D. In 2012 Nick Fury gathers the Avengers on it and holds Loki in a cell built for the Hulk, until Loki's agents knock out one of its engines and he escapes; during the Battle of New York a jet takes off from it with a nuclear missile for Manhattan. In 2014 three new ones, built in bays under the Triskelion for Project Insight, rise to kill Hydra's targets, until Captain America swaps their blades and they shoot each other down over the Potomac. Coulson's Theta Protocol refits one in 2014, which the Avengers use in Sokovia. In the animated series it hovers over New York Harbor, Nick Fury runs his agents from it, and Electro takes it over and demands to rule the world.",
  },
  ship: {
    name: 'Ship',
    kind: 'spacecraft',
    description: 'Living starship of beings from the stars, buried in the Egyptian desert as a lost temple. In the animated series, around 3000 BC, it gives En Sabah Nur the power that makes him Apocalypse. In 3960 it bonds with the young Nathan Summers and sends the X-Men home, and in 1998 Rogue wakes it again to save Gambit.',
  },
  'silver-samurai-armor': {
    name: 'Silver Samurai Armor',
    kind: 'weapon',
    description: "Giant suit of samurai armor made of adamantium, with swords that glow with heat, that keeps the dying Ichirō Yashida alive at his mountain facility. In 2013 it cuts off Logan's adamantium claws and drains his healing, until Logan tears it open and kills Yashida inside it.",
  },
  'silver-surfer-board': {
    name: "Silver Surfer's Board",
    kind: 'spacecraft',
    description: 'The board on which the Silver Surfer, herald of Galactus, crosses space. He comes to Earth on it, and later Doctor Doom drains his Power Cosmic in Latveria. In the Fox films, in 2007, it is the source of his power and the beacon that guides Galactus; Victor von Doom steals it in Siberia, and it flies back to the Surfer in space.',
  },
  'skrull-mothership': {
    name: 'Skrull Mothership',
    kind: 'spacecraft',
    description: 'The ship of the Skrull Emperor, behind the Moon. While Skrull impostors frame the Fantastic Four, Reed Richards scares the Emperor away from Earth with clips of old monster movies.',
  },
  'spider-man-suit': {
    name: 'Spider-Man Suit',
    kind: 'weapon',
    description: "Red and blue suit with a raised silver web that Peter Parker designs and wears as Spider-Man in the Raimi films. Its first version, in 2002, is a homemade wrestling costume with a red mask, which he still wears when he chases Ben Parker's carjacker; that autumn a Green Goblin bomb blows off half of the mask on Roosevelt Island. In 2004 Peter throws it in a trash can, a garbage man sells it to Jameson, and Peter takes it back from the Bugle to fight Doctor Octopus, losing the mask on an elevated train. In 2005 Peter falls asleep in it the night the symbiote bonds with him, and wears it again for the last fight with Venom and the Sandman. In the Webb films Peter makes his own in 2012, a spandex suit with a mask modeled on a luchador poster, which he lends to a boy on the Williamsburg Bridge.",
  },
  'spider-slayers': {
    name: 'Spider-Slayers',
    kind: 'technology',
    description: "Robots built to hunt Spider-Man: Spencer Smythe's first Slayer, paid for by Norman Osborn, and the ones his son Alistair builds for the Kingpin.",
  },
  'spider-suit': {
    name: 'Spider Suit',
    kind: 'weapon',
    description: "Masked black suit that Ben Reilly wears as The Spider. He walls it up in his apartment when Ruby dies in 1928, takes it back five years later, and Robbie Robertson wears it once to pass for him.",
  },
  'splinter-bomb': {
    name: 'Splinter Bomb',
    kind: 'weapon',
    description: 'A Hydra bomb from the 1940s that breaks its targets apart; Toshiro Mori builds them for the mercenaries who attack the U.N. in 2015, and one kills Sunil Bakshi.',
  },
  'star-lord-mask': {
    name: "Star-Lord's Mask",
    kind: 'cosmetic',
    description: "The mask that closes over Peter Quill's face from behind his ears and lets him breathe in space. In 2014 he puts it on Gamora to keep her alive in open space outside Knowhere.",
  },
  starcore: {
    name: 'Starcore',
    kind: 'spacecraft',
    description: 'The space shuttle the X-Men take from Cape Canaveral to the Eagle One space station. On the way back Jean Grey shields it from radiation, and it crashes into Jamaica Bay, where she rises as the Phoenix.',
  },
  starjammer: {
    name: 'Starjammer',
    kind: 'spacecraft',
    description: "The ship of Corsair and his space pirates, the Starjammers. In it they take the M'Kraan Crystal from Lilandra's ship, and later they crash it by the X-Men's mansion.",
  },
  'stark-expo-model': {
    name: 'Stark Expo Model',
    kind: 'record',
    description: 'The model of the 1974 Stark Expo beside which Howard Stark films his message for Tony, with the structure of a new element hidden in its layout. In 2010 Tony takes it from Stark Industries, scans it with Jarvis and synthesizes the element.',
  },
  'sterns-antidote': {
    name: "Samuel Sterns' Antidote",
    kind: 'material',
    description: "The antidote that Samuel Sterns develops online with Bruce Banner, who sends him data and blood as \"Mr. Green\". In 2010, in his lab at Grayburn College, it brings Banner back from a transformation, but Sterns can't tell whether it cured him or only stopped that one change; Banner jumps into Harlem not knowing whether he can still turn into the Hulk.",
  },
  'steve-rogers-blood': {
    name: "Vial of Steve Rogers' Blood",
    kind: 'relic',
    description: "A vial of Steve Rogers' blood that Howard Stark kept among his inventions. Peggy Carter finds it and hides it, and pours the last of it into the East River from the Brooklyn Bridge.",
  },
  'super-soldier-serum': {
    name: 'Super Soldier Serum',
    kind: 'material',
    description: "Formula created by Dr. Abraham Erskine. An imperfect version turns Johann Schmidt into the Red Skull, the finished one makes Steve Rogers a super-soldier, and the last vial is lost the day Erskine is killed. Decades later the Army revives the program: in 2010 General Ross has Emil Blonsky injected with one of its serums, which makes him faster and stronger and heals his broken bones, until he mixes it with Bruce Banner's blood and becomes the Abomination.",
  },
  'suppressant-bug': {
    name: 'Suppressant Bug',
    kind: 'technology',
    description: "Robotic bug made by Dr. Green, Ichirō Yashida's doctor. In 2013 she slips one into Logan, where it latches onto his heart and stifles his healing, until he cuts it out at the Yashida estate.",
  },
  'tablet-of-time': {
    name: 'Tablet of Time',
    kind: 'relic',
    description: 'An ancient tablet whose secret can give back youth. Silvermane and the Kingpin fight over it until it turns Silvermane into a baby, and with its technology Adrian Toomes becomes the Vulture.',
  },
  'tachyon-pulse-generator': {
    name: 'Tachyon Pulse Generator',
    kind: 'technology',
    description: "Reed Richards's device to separate the Silver Surfer from his board, in the Fox films. In 2007 the army uses it to bring the Surfer down in the Black Forest, and Victor von Doom wears a pulse emitter on his wrist that links him to the stolen board.",
  },
  'techno-organic-virus': {
    name: 'Techno-Organic Virus',
    kind: 'material',
    description: 'A virus that turns flesh into machine. Mister Sinister infects baby Nathan Summers with it, and Bastion makes his Prime Sentinels with it.',
  },
  'terrax-axe': {
    name: "Terrax's Axe",
    kind: 'weapon',
    description: 'The cosmic axe of Terrax, the herald of Galactus who lifts Manhattan into the sky.',
  },
  'terrigen-mist': {
    name: 'Terrigen Mist',
    kind: 'material',
    description: "The mist that gives the Inhumans of Attilan their powers. On Earth-616 it comes from Terrigen crystals: those inside the Diviner change Skye and Raina in 2015, Afterlife grows its own, and Jiaying's, laced with Diviner metal, turn humans to stone.",
  },
  'the-bus': {
    name: 'The Bus',
    kind: 'aircraft',
    description: "S.H.I.E.L.D.'s Airborne Mobile Command Station, refitted in 2013 as the plane of Phil Coulson's team. In 2014 Grant Ward flies it off for Hydra, and the team gets it back at Cybertek's factory. In 2015 it is shot down over a Hydra base in the Arctic.",
  },
  'time-dilation-accelerator': {
    name: 'Time-Dilation Accelerator',
    kind: 'technology',
    description: "A machine that opens portals between dimensions, first shown by Tony Stark as an inter-dimensional probe. Carnage steals it to open the way for Dormammu, and in the hands of the Green Goblin it drops Mary Jane Watson into limbo from the George Washington Bridge.",
  },
  'time-machines': {
    name: 'Time Machines',
    kind: 'technology',
    description: "Machines for crossing time. In the X-Men's animated series there are five: Forge's Time Portal, which sends Bishop and his sister Shard from 2055 into the past; the travelers' bracelets, the Temporal Transceivers that keep them in existence while history changes and send them home if broken, and the time bands Bishop brings to ancient Egypt to take the X-Men home; Cable's time computer, which Apocalypse takes in 3999 to reach the Axis of Time; the time ship Cable steals to follow him; and the ship in which Rama-Tut leaves ancient Egypt for another age.",
  },
  toolbox: {
    name: "Fury's Toolbox",
    kind: 'technology',
    description: "Nick Fury's box of secrets, given to Coulson in 2014. In 2015 Bobbi Morse steals it for Gonzales's faction, Fitz and Simmons swap it for a fake, and Coulson hands it to Gonzales.",
  },
  tritium: {
    name: 'Tritium',
    kind: 'material',
    description: "The fuel of Otto Octavius's fusion reactor in the Raimi films, of which there are only 25 pounds on the planet, from Oscorp. In 2004 Harry Osborn trades more of it to Doctor Octopus for Spider-Man.",
  },
  'universal-weapon': {
    name: 'Universal Weapon',
    kind: 'weapon',
    description: 'The hammer of the Kree Accusers. In 1995 Ronan carries it when Carol Danvers destroys his warheads and he retreats. In 2014 he kills a captive Nova Corps officer and the Other with it, sets the Power Stone in it and destroys the Nova Corps fleet over Xandar, until Drax shatters it with the Hadron Enforcer.',
  },
  'valkyrie-bomber': {
    name: 'Valkyrie',
    kind: 'aircraft',
    description: "Johann Schmidt's bomber, loaded with weapons for New York and other American cities. Steve Rogers crashes it in the Arctic in 1945, and in 2011 a team finds it buried in the ice, with him inside.",
  },
  'vanko-armor': {
    name: "Vanko's Armor",
    kind: 'weapon',
    description: "The harness with two electrified whips that Ivan Vanko builds in Moscow around his own arc reactor. In 2010 he cuts Tony Stark's race car in half with it in Monaco, until Tony tears out the reactor; at Hammer Industries he builds a full armor with stronger whips, fights Iron Man and War Machine at the Stark Expo, and blows it up with himself.",
  },
  vibranium: {
    name: 'Vibranium',
    kind: 'material',
    description: 'Nearly indestructible metal that reached Earth in meteorites millions of years ago. Wakanda is built on it, and the War Dogs travel the world to bring back what leaves the country.',
  },
  'vibranium-ax': {
    name: 'Vibranium Ax',
    kind: 'weapon',
    description: 'Ancient Wakandan mining tool. Left in Adwa on purpose in 1896, it passes through Benin and British soldiers to the Museum of Great Britain, where Killmonger finds it in 2016.',
  },
  'war-machine-armor': {
    name: 'War Machine Armor',
    kind: 'weapon',
    description: "Tony Stark's second armor, the Mark II, which James Rhodes takes from Tony's birthday party in 2010 and flies to Edwards Air Force Base. There Justin Hammer loads it with weapons, and Rhodes wears it at the Stark Expo, where Ivan Vanko takes control of it until Natasha Romanoff gives it back to him; he keeps it. In 2013 it is painted red, white and blue and renamed the Iron Patriot. A.I.M. takes it from Rhodes, Savin wears it aboard Air Force One and sends President Ellis to the Roxxon Norco inside it, and Rhodes gets it back there.",
  },
  'web-shooters': {
    name: 'Web-Shooters',
    kind: 'weapon',
    description: "The devices on Peter Parker's wrists that shoot his webs as Spider-Man. In the Webb films Peter builds a pair in 2012 that fire biocable, the spider silk Oscorp developed.",
  },
  'whistler-garlic-spray': {
    name: "Whistler's Garlic Spray",
    kind: 'weapon',
    description: 'Vampire mace of silver nitrate and garlic that Whistler gives Karen Jenson. She sprays Officer Krieger with it, and kills Mercury with it in the Temple of Eternal Night.',
  },
  'winter-soldier-arm': {
    name: "Winter Soldier's Arm",
    kind: 'weapon',
    description: "The metal arm with a red star that Hydra gave Bucky Barnes in place of the one he lost when he fell from the train. In 2014, as the Winter Soldier, he tears open Nick Fury's armored SUV with it, catches Captain America's shield, and has it repaired in a Hydra vault in Washington.",
  },
  'wolverine-dog-tag': {
    name: "Wolverine's Dog Tag",
    kind: 'record',
    description: 'The military tag stamped "Wolverine" that Logan asks for before the Weapon X procedure in 1979, after a story Kayla told him. He still wears it once his memory is gone, and around 2004, in the original timeline, he leaves it with Rogue and promises to come back for it. He has it again at Alkali Lake, where he gets rid of it after chaining Stryker to a helicopter.',
  },
  'xavier-chair': {
    name: "Xavier's Chair",
    kind: 'cosmetic',
    description: 'The chair of Charles Xavier: a wheelchair after the bullet that costs him his legs in 1962, and a hoverchair in the animated series.',
  },
  'yondu-arrow': {
    name: "Yondu's Arrow",
    kind: 'weapon',
    description: "The arrow Yondu Udonta steers by whistling. In 2014 he frightens the Broker with it, nearly kills Quill with it aboard his ship, and cuts down Ronan's soldiers with it on Xandar.",
  },
  'zero-matter': {
    name: 'Zero Matter',
    kind: 'material',
    description: 'Extra-dimensional black substance found by Isodyne Energy. It freezes and consumes what it touches, leaves Jason Wilkes intangible and gives Whitney Frost her powers, until a rift sends it back in 1947.',
  },
  zodiac: {
    name: 'Zodiac',
    kind: 'material',
    description: 'A formula the SSR hunts a year after Steve Rogers is lost, whose vial Peggy Carter recovers alone.',
  },
} as const satisfies Record<string, ObjectInput>;

export type ObjectId = keyof typeof objects;
