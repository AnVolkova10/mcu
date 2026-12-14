/**
 * Finds an image of each character in each universe on that universe's fan wiki, through the public MediaWiki API,
 * and stores its address in src/content/catalog/portraits.ts. The images stay on Fandom: the app links to them.
 *
 *   npm run portraits:sync             only what is missing
 *   npm run portraits:sync -- --force  look everything up again
 *
 * Wrong person? Name the right page in PAGES. Right person, bad framing? Name a better file in FILES.
 * Read "Si la página se hace pública" in docs/ROADMAP.md before relying on this in public.
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { portraits } from '../src/content/catalog/portraits';
import { characterList, type Character } from '../src/domain/catalog';
import type { CharacterPortraits } from '../src/domain/schema';
import { askWiki, WIKIS } from './fandom';
import { loadArchive } from './load-archive';

const ROOT = join(import.meta.dirname, '..');
const FORCE = process.argv.includes('--force');
const BATCH = 45;

/** Characters with no events yet, so nothing says which wiki to ask. */
const HOME: Record<string, string> = {
  azazel: 'earth-10005',
};

/**
 * The page of a character whose name does not find it, or finds whoever holds that title now, per universe.
 * When several actors play a character in one universe, the image is of the latest one: on the Fox wiki, the "/Revised Timeline" pages.
 */
const PAGES: Record<string, Record<string, string>> = {
  'abby-miller': { 'earth-701306': 'Abigail Miller' },
  'abraham-whistler': { 'earth-92131': 'Whistler' },
  achilles: { 'earth-616': 'Achilles' },
  'agent-zero': { 'earth-92131': 'Maverick' },
  akeya: { 'earth-616': 'Akeya' },
  'alicia-masters': { 'earth-121698': 'Alicia Masters' },
  'anton-vanko': { 'earth-616': 'Anton Vanko' },
  'anya-corazon': { 'earth-688': 'Anya Corazon' },
  basha: { 'earth-616': 'Basha (War Dog)' },
  'ben-grimm': { 'earth-121698': 'Benjamin Grimm (Earth-121698)' },
  'ben-parker': { 'earth-96283': 'Benjamin Parker (Earth-96283)', 'earth-120703': 'Benjamin Parker (Earth-120703)' },
  'ben-urich': { 'earth-701306': 'Benjamin Urich (Earth-701306)' },
  'bennie-pollack': { 'earth-616': 'Benjamin Pollack' },
  'black-panther': { 'earth-616': "T'Challa" },
  'black-tom-cassidy': { 'earth-92131': 'Black Tom Cassidy' },
  'black-widow': { 'earth-616': 'Natasha Romanoff', 'earth-92131': 'Black Widow (Age of Apocalypse)' },
  'blade-eric-brooks': { 'earth-26320': 'Eric Brooks (Earth-26320)' },
  cal: { 'earth-616': 'Calvin Zabo' },
  'captain-stacy': { 'earth-96283': 'George Stacy (Earth-96283)', 'earth-120703': 'George Stacy' },
  chase: { 'earth-26320': 'Chase' },
  'christine-everhart': { 'earth-616': 'Christine Everhart' },
  'claire-wise': { 'earth-616': 'Claire Weiss' },
  'corpsman-dey': { 'earth-616': 'Rhomann Dey' },
  crease: { 'earth-26320': 'Crease (Norrington series)' },
  'crusher-creel': { 'earth-92131': 'Absorbing Man' },
  'curt-connors-lizard': { 'earth-96283': 'Curtis Connors (Earth-96283)', 'earth-120703': 'Curtis Connors (Earth-120703)' },
  'cyclops-scott-summers': { 'earth-10005': 'Cyclops/Revised Timeline' },
  'd-ken-neramani': { 'earth-92131': "D'Ken" },
  daredevil: { 'earth-701306': 'Matthew Murdock (Earth-701306)' },
  'denarian-saal': { 'earth-616': 'Garthan Saal' },
  'david-haller': { 'earth-19264': 'David Haller' },
  'debbie-mcilvane': { 'earth-121698': 'Debbie McIlvane' },
  'doctor-octopus': { 'earth-96283': 'Otto Octavius (Earth-96283)' },
  dracula: { 'earth-26320': 'Dagon' },
  ebo: { 'earth-616': 'Ebo' },
  'eddie-brock-venom': { 'earth-96283': 'Edward Brock, Jr. (Earth-96283)' },
  elektra: { 'earth-701306': 'Elektra Natchios (Earth-701306)' },
  'erik-killmonger': { 'earth-616': 'Erik Killmonger' },
  fallon: { 'earth-701306': 'Edward Fallon' },
  'father-everett': { 'earth-701306': 'Everett' },
  'flash-thompson': { 'earth-96283': 'Eugene Thompson (Earth-96283)', 'earth-120703': 'Eugene Thompson (Earth-120703)' },
  'frankie-raye': { 'earth-121698': 'Frankie Raye' },
  'franklin-nelson': { 'earth-701306': 'Franklin Nelson (Earth-701306)' },
  galactus: { 'earth-121698': 'Galactus (Earth-121698)' },
  'general-hager': { 'earth-121698': 'G. Hager' },
  'general-slocum': { 'earth-96283': 'Slocum' },
  'graydon-creed': { 'earth-92131': 'Graydon Creed, Jr.' },
  'gwen-stacy': { 'earth-96283': 'Gwendolyne Stacy (Earth-96283)', 'earth-120703': 'Gwendolyne Stacy (Earth-120703)' },
  'happy-hogan': { 'earth-616': 'Happy Hogan' },
  'harry-osborn': { 'earth-96283': 'Harold Osborn (Earth-96283)' },
  helen: { 'earth-616': 'Helen of Troy' },
  'henry-gyrich': { 'earth-10005': 'Henry Gyrich' },
  hulk: { 'earth-92131': 'Hulk' },
  'ivan-vanko': { 'earth-616': 'Whiplash' },
  'j-jonah-jameson': { 'earth-96283': 'John Jonah Jameson (Earth-96283)' },
  'jack-murdock': { 'earth-701306': 'Jack Murdock (Earth-701306)' },
  'jarvis-ai': { 'earth-616': 'J.A.R.V.I.S.' },
  'jean-grey': { 'earth-10005': 'Jean Grey/Revised Timeline', 'earth-92131': 'Jean Grey' },
  'john-jameson': { 'earth-96283': 'John Jameson (Earth-96283)' },
  'johnny-storm': { 'earth-121698': 'Jonathan Storm (Earth-121698)' },
  jorani: { 'earth-616': 'Jorani' },
  'justin-hammer': { 'earth-616': 'Justin Hammer' },
  'karel-kounen': { 'earth-26320': 'Karl Kounen' },
  'karen-page': { 'earth-701306': 'Karen Page (Earth-701306)' },
  'kathleen-sparr': { 'earth-616': 'Kathleen Sparr' },
  'kavita-rao': { 'earth-10005': 'Kavita Rao' },
  'kayla-silverfox': { 'earth-92131': 'Silver Fox' },
  kinkou: { 'earth-701306': 'Kinkou' },
  kirigi: { 'earth-701306': 'Kirigi' },
  'krista-starr': { 'earth-26320': 'Krista Starr' },
  leech: { 'earth-10005': 'Leech' },
  'leonard-kirk': { 'earth-121698': 'Leonard Kirk' },
  'marcus-van-sciver': { 'earth-26320': 'Marcus Van Sciver' },
  'mark-miller': { 'earth-701306': 'Mark Miller' },
  'mary-jane-clone': { 'earth-92131': 'Mary Jane Watson (Clone)' },
  'kraven-the-hunter': { 'earth-92131': 'Kraven the Hunter' },
  'kree-sentry-459': { 'earth-92131': 'Sentry 459' },
  'last-black-panther': { 'earth-616': 'Black Panther (Future)' },
  'lilandra-neramani': { 'earth-92131': 'Lilandra' },
  'maria-rambeau': { 'earth-616': 'Maria Rambeau' },
  'mary-jane-watson': { 'earth-96283': 'Mary Jane Watson (Earth-96283)' },
  'mary-parker': { 'earth-688': 'Mary Parker (Earth-688)', 'earth-120703': 'Mary Fitzpatrick (Earth-120703)' },
  'maximilian-fargas': { 'earth-96283': 'Maximillian Fargas' },
  'may-parker': { 'earth-96283': 'Maybelle Reilly (Earth-96283)', 'earth-120703': 'Maybelle Reilly (Earth-120703)' },
  mccabe: { 'earth-701306': 'McCabe' },
  'miss-allure': { 'earth-92131': 'Miss Allure' },
  'multiple-man-james-madrox': { 'earth-10005': 'Multiple Man' },
  'ned-cecil': { 'earth-121698': 'Ned Cecil' },
  'nikolaos-natchios': { 'earth-701306': 'Nikolas Natchios' },
  'norman-osborn': { 'earth-96283': 'Norman Osborn (Earth-96283)', 'earth-120703': 'Norman Osborn (Earth-120703)' },
  'obadiah-stane': { 'earth-616': 'Obadiah Stane' },
  odysseus: { 'earth-616': 'Odysseus' },
  paris: { 'earth-616': 'Paris of Troy' },
  'pepper-potts': { 'earth-616': 'Pepper Potts' },
  'president-ellis': { 'earth-616': 'Matthew Ellis' },
  quinn: { 'earth-26320': 'Quinn (Earth-26320)' },
  rakim: { 'earth-616': 'Rakim (War Dogs)' },
  raza: { 'earth-616': 'Raza Hamidmi al-Wazar' },
  'reed-richards': { 'earth-121698': 'Reed Richards (Earth-121698)' },
  richard: { 'earth-616': 'Richard Madison' },
  'robbie-robertson-noir': { 'earth-96283': 'Joseph Robertson' },
  'rosalie-octavius': { 'earth-96283': 'Rosalie Octavius' },
  roshi: { 'earth-701306': 'Roshi' },
  'ruby-williams-noir': { 'earth-62533': 'Ruby J. Williams' },
  savin: { 'earth-616': 'Eric Savin' },
  'senator-stern': { 'earth-616': 'Stern' },
  'sharon-carter': { 'earth-616': 'Sharon Carter' },
  'shen-lu-wei': { 'earth-26320': 'Shen' },
  'silver-samurai': { 'earth-10005': 'Kenuichio Harada' },
  'silver-surfer': { 'earth-121698': 'Norrin Radd' },
  'spider-man': { 'earth-96283': 'Peter Parker (Earth-96283)', 'earth-120703': 'Peter Parker (Earth-120703)' },
  'stan-lee-creator': { 'earth-96283': 'Stan Lee (Earth-96283)', 'earth-121698': 'Willie Lumpkin', 'earth-701306': 'Stan Lee (Earth-701306)', 'earth-120703': 'Stan Lee (Earth-120703)' },
  'steve-rogers': { 'earth-616': 'Steve Rogers' },
  stick: { 'earth-701306': 'Stick (Earth-701306)' },
  stone: { 'earth-701306': 'Stone (Earth-701306)' },
  'sue-storm': { 'earth-121698': 'Susan Storm (Earth-121698)' },
  'syd-barrett': { 'earth-19264': 'Sydney Barrett' },
  tattoo: { 'earth-701306': 'Tudo Sokuto' },
  'the-punisher': { 'earth-616': 'Punisher' },
  'trish-walker': { 'earth-616': 'Hellcat' },
  'typhoid-mary': { 'earth-701306': 'Mary Walker (Earth-701306)' },
  'ulysses-klaw': { 'earth-92131': 'Klaw' },
  'vice-president-rodriguez': { 'earth-616': 'Gil Rodriguez' },
  'victor-von-doom': { 'earth-121698': 'Victor von Doom (Earth-121698)' },
  'warren-worthington-ii': { 'earth-10005': 'Warren Worthington II' },
  'zoe-sommerfield': { 'earth-26320': 'Zoe' },
};

/** A file, plus the square to keep when its figure is small: left, top and side as fractions of its width and height. */
type FilePick = string | readonly [file: string, left: number, top: number, side: number];

/** The Days of Future Past posters share a layout: a small figure in front of an X. */
const poster = (name: string): FilePick => [`XMDOFP ${name} Character Poster.jpg`, 0.3, 0.17, 0.4];

/** A better file than the page's lead image, per universe. */
const FILES: Record<string, Record<string, FilePick>> = {
  'alistair-smythe': { 'earth-92131': ['Smythehuman.jpg', 0.38, 0, 0.5] },
  'ana-jarvis': { 'earth-616': ['Agent Carter Season 2 Promo 10.jpg', 0.32, 0.01, 0.34] },
  'angie-martinelli': { 'earth-616': ['Angie Martinelli.jpg', 0.45, 0, 0.34] },
  'anya-corazon': { 'earth-688': 'Anya Corazon MW.png' },
  'bishop-lucas-bishop': { 'earth-10005': poster('Bishop') },
  'blink-clarice-ferguson': { 'earth-10005': poster('Blink') },
  'calvin-chadwick': { 'earth-616': ['Calvin Chadwick.jpg', 0.2, 0.03, 0.42] },
  'carol-danvers': { 'earth-92131': 'Ms Marvel.jpg' },
  'colossus-piotr-rasputin': { 'earth-10005': 'Colossus.jpg' },
  coulson: { 'earth-616': ['Phil Coulson Infobox.jpg', 0.2, 0.02, 0.6] },
  'daniel-sousa': { 'earth-616': ['Daniel Sousa.jpg', 0.25, 0.04, 0.5] },
  'emil-blonsky-abomination': { 'earth-616': ['Abomination (Emil Blonsky).png', 0.12, 0.02, 0.4] }, // the owner wants the Abomination, not Tim Roth
  'ezekiel-sims': { 'earth-688': 'Ezekiel Sims MW.png' },
  falcon: { 'earth-616': 'Falcon-DontThankMe.jpg' },
  'father-everett': { 'earth-701306': ['Father Everett.jpg', 0.6, 0.09, 0.375] },
  'high-evolutionary': { 'earth-92131': 'High Evolutionary XM.jpg' },
  'fred-dukes': { 'earth-10005': ['469px-Frederick Dukes (Earth-10005)-1-.jpg', 0.14, 0, 0.45] },
  'iceman-bobby-drake': { 'earth-10005': ['740full-iceman-(shawn-ashmore).jpg', 0.3, 0.05, 0.4] },
  'iron-fist': { 'earth-616': 'DRand-AskingForFruitRollUps.png' },
  'ivan-vanko': { 'earth-616': ['Whiplash Profile.png', 0.3, 0, 0.4] }, // the poster: head and reactor
  'jack-thompson': { 'earth-616': ['Jack Thompson.jpg', 0.27, 0, 0.4] },
  'jason-stryker': { 'earth-10005': ['X2-Jason-Stryker.png', 0.35, 0.04, 0.42] },
  'johann-fennhoff': { 'earth-616': 'Fennhoff-Controls-Dooley-Snafu.jpg' },
  'john-flynn': { 'earth-616': ['Flynn.jpg', 0.24, 0, 0.55] },
  'joseph-manfredi': { 'earth-616': ['Joseph Manfredi.jpg', 0.12, 0, 0.8] },
  'julia-cornwall': { 'earth-688': 'Julia Cornwall MW.png' },
  'kitty-pryde': { 'earth-10005': poster('Kitty Pryde') },
  kraglin: { 'earth-616': 'Kraglin Obfonteri Infobox.jpg' },
  laufey: { 'earth-616': ['Laufey Infobox.jpg', 0.24, 0, 0.5] }, // the dark full figure: his head
  'logan-wolverine': { 'earth-10005': 'Logan at Alkali Lake (X2 - 2003).png' },
  'madame-web': { 'earth-688': 'Cassandra Webb MW.png' },
  'mattie-franklin': { 'earth-688': 'Mattie Franklin MW.jpg' },
  'mother-askani-rachel-summers': { 'earth-92131': ['Captive Psychics Attack.jpg', 0.79, 0.1, 0.2] },
  'norman-osborn': { 'earth-120703': 'Norman Osborn TAS2.png' },
  'oliver-bird': { 'earth-19264': 'OliverFX.png' },
  'psylocke-betsy-braddock': { 'earth-10005': 'Psylocke-XMen-Apocalypse.png' },
  'roger-dooley': { 'earth-616': ['Roger Dooley.jpg', 0.2, 0, 0.45] },
  'sandman-noir': { 'earth-96283': 'Flint Marko S3.png' }, // the page leads with a near-black No Way Home still
  shuri: { 'earth-616': "BP-Shuri (In Contact With T'Challa).jpg" },
  'silver-surfer': { 'earth-92131': ['Surferff.jpg', 0.12, 0, 0.5] },
  skye: { 'earth-616': ['Quake.jpg', 0.3, 0.05, 0.4] },
  // Its infobox now shows a promo of a later film; the archive reaches Infinity War.
  'stan-lee-creator': { 'earth-121698': 'Stan Lee FFRotSS.png', 'earth-701306': ['StanLee-DD.jpg', 0.62, 0, 0.22] },
  'steve-rogers': { 'earth-616': ['Steve Rogers (Infinity War).png', 0.146, 0, 0.27] },
  'storm-ororo-munroe': { 'earth-10005': ['Storm XMOW.png', 0.26, 0.02, 0.45] },
  'sunspot-roberto-da-costa': { 'earth-10005': ['XMDOFP Sunspot Character Poster.jpg', 0.3, 0.27, 0.4] },
  'warpath-james-proudstar': { 'earth-10005': poster('Warpath') },
  'wesley-welch': { 'earth-701306': 'Wesley Welch D.png' },
  'william-stryker': { 'earth-10005': ['Major William Stryker (Days of Future Past).jpg', 0.33, 0.15, 0.3] },
  'wilson-fisk-kingpin': { 'earth-701306': 'Kingpin D.png' },
  'young-nathan-summers': { 'earth-92131': "Nathan Summers (Earth-92131) from X-Men '97 Season 1 5 001.webp" },
};

interface ApiPage {
  title: string;
  missing?: string;
  thumbnail?: { source: string };
  imageinfo?: { url: string; thumburl?: string; width: number; height: number }[];
}

interface ApiAnswer {
  query?: {
    normalized?: { from: string; to: string }[];
    redirects?: { from: string; to: string }[];
    pages?: Record<string, ApiPage>;
  };
}

const ask = (wiki: string, params: Record<string, string>) => askWiki<ApiAnswer>(wiki, { action: 'query', ...params });

/** Lead image of each title, following redirects. */
async function leadImages(wiki: string, titles: readonly string[]) {
  const images = new Map<string, string>();
  for (let i = 0; i < titles.length; i += BATCH) {
    const batch = titles.slice(i, i + BATCH);
    const { query } = await ask(wiki, { titles: batch.join('|'), prop: 'pageimages', pithumbsize: '300', pilimit: String(BATCH) });
    const hops = new Map([...(query?.normalized ?? []), ...(query?.redirects ?? [])].map((hop) => [hop.from, hop.to]));
    const pages = new Map(Object.values(query?.pages ?? {}).map((page) => [page.title, page]));
    for (const title of batch) {
      let end = title;
      for (let hop = 0; hop < 4 && hops.has(end); hop++) end = hops.get(end)!;
      const source = pages.get(end)?.thumbnail?.source;
      if (source) images.set(title, source);
    }
  }
  return images;
}

async function fileImage(wiki: string, pick: FilePick) {
  const [file, left, top, side] = typeof pick === 'string' ? [pick] : pick;
  const { query } = await ask(wiki, { titles: `File:${file}`, prop: 'imageinfo', iiprop: 'url|size', iiurlwidth: '300' });
  const info = Object.values(query?.pages ?? {})[0]?.imageinfo?.[0];
  if (!info || side === undefined) return info?.thumburl;
  // Fandom's image server does the cropping, so the app still only links to the file.
  const [address, version] = info.url.split('/revision/latest');
  const size = Math.round(info.width * side);
  return `${address}/revision/latest/window-crop/width/300/x-offset/${Math.round(info.width * left!)}/y-offset/${Math.round(info.height * top!)}/window-width/${size}/window-height/${size}${version}`;
}

const bare = (name: string) => name.replace(/\s*\(.*?\)/g, '').replace(/\s['"‘“][^'"’”]+['"’”]/g, '').replace(/^(The|Dr\.|Doctor|Professor|Colonel|Senator)\s+/, '').trim();
/** No image in these universes: the wiki's page under this name is someone else, and it has none of this one. The app shows the actor or a silhouette. */
const NONE: Record<string, readonly string[]> = {
  charlotte: ['earth-26320'], // the Marvel Movies wiki's "Charlotte" is the mutant girl of Logan, not Blade: The Series' Pure Blood
  kang: ['earth-92131'], // marvelanimated's "Kang" is the one of The Avengers: United They Stand, not X-Men '97's Rama-Tut
  'la-magra': ['earth-26320'],
  'spider-man': ['earth-688'], // a newborn in Madame Web: the wiki's images are of grown Spider-Men
};

const titlesOf = (c: Character, universe: string) => [...new Set([PAGES[c.id]?.[universe], c.alias, c.name, c.alias && bare(c.alias), bare(c.name)].filter((t): t is string => Boolean(t)))];

const { archive } = await loadArchive();
const universesOf = (c: Character) => [...new Set([...(archive.byCharacter.get(c.id) ?? []).map((e) => e.universe.id as string), ...(HOME[c.id] ? [HOME[c.id]] : [])])];

// A character removed from the catalog takes its images with it.
const known = new Set<string>(characterList.map((c) => c.id));
const out = JSON.parse(JSON.stringify(Object.fromEntries(Object.entries(portraits).filter(([id]) => known.has(id))))) as Record<string, Record<string, string>>;
for (const [id, universes] of Object.entries(NONE)) {
  for (const universe of universes) delete out[id]?.[universe];
  if (out[id] && !Object.keys(out[id]).length) delete out[id];
}
const missing: string[] = [];

for (const [universe, wiki] of Object.entries(WIKIS)) {
  const pending = characterList.filter((c) => universesOf(c).includes(universe) && !NONE[c.id]?.includes(universe) && (FORCE || !out[c.id]?.[universe] || PAGES[c.id]?.[universe]));
  const images = await leadImages(wiki, [...new Set(pending.flatMap((c) => titlesOf(c, universe)))]);
  for (const c of pending) {
    const image = titlesOf(c, universe).map((title) => images.get(title)).find(Boolean);
    if (image) (out[c.id] ??= {})[universe] = image;
    else if (!FILES[c.id]?.[universe]) missing.push(`${c.id} (${universe})`);
  }
}

for (const [id, files] of Object.entries(FILES)) {
  for (const [universe, pick] of Object.entries(files)) {
    const image = await fileImage(WIKIS[universe], pick);
    if (image) (out[id] ??= {})[universe] = image;
    else missing.push(`${id} (${universe}): file not found, ${pick}`);
  }
}

const row = ([id, images]: [string, CharacterPortraits]) => `  '${id}': {\n${Object.entries(images).map(([universe, image]) => `    '${universe}': '${image}',`).join('\n')}\n  },`;
const entries = Object.entries(out).sort(([a], [b]) => a.localeCompare(b)).map(row);

writeFileSync(join(ROOT, 'src/content/catalog/portraits.ts'), `// Generated by \`npm run portraits:sync\`. To change an image, edit PAGES or FILES in scripts/portraits.ts and run it again.
import type { CharacterId, CharacterPortraits } from '@/domain/schema';

export const portraits: Partial<Record<CharacterId, CharacterPortraits>> = {
${entries.join('\n')}
};
`);

const count = Object.values(out).reduce((sum, images) => sum + Object.keys(images).length, 0);
console.log(`Portraits: ${count} images for ${entries.length} of ${characterList.length} characters.`);
if (missing.length) console.log(`\nNot found. Name the page in PAGES (${missing.length}):\n  ${missing.join('\n  ')}`);
