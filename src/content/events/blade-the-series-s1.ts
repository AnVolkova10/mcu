// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('blade-the-series-s1', [
  {
    id: 'damek-turns-marcus-van-sciver',
    date: { year: 1906, approx: true, order: 10 },
    segment: 'E10',
    title: 'Damek kills Isabel and turns Marcus Van Sciver',
    text: [
      'In Detroit, [Marcus Van Sciver](marcus-van-sciver) and his wife, Isabel, newly arrived from London, open a store. [Damek](damek), a Pure Blood, demands a weekly sum for protection, and when Marcus refuses he kills Isabel and turns him.',
    ],
    locations: [
      'van-sciver-store',
    ],
    deaths: [
      { name: 'Isabel', note: 'killed by Damek' },
    ],
  },
  {
    id: 'young-eric-brooks-runs-away',
    date: { year: 1977, order: 10 },
    segment: 'E8',
    title: 'Young Eric Brooks kills robbers and runs away from his father',
    text: [
      "In Detroit, [Robert Brooks](robert-brooks) keeps his ten-year-old son, [Eric](blade-eric-brooks), locked up at home and feeds him blood that Viola, a nurse he dates, brings from work. Donny Flannigan, a police officer who brings the boy comic books of the Avengers, calls in [Abraham Whistler](abraham-whistler), who tells Robert that his son is a daywalker and wants to enlist him in the fight. When Eric runs into Mr. Taka's store during a robbery and kills the robbers, one of them shoots Robert, and Eric, sure that his father no longer wants him, runs away.",
    ],
    locations: [
      'brooks-house',
    ],
  },
  {
    id: 'marcus-turns-krista-starr',
    date: { year: 2006, order: 10 },
    segment: 'E1–E7',
    title: "Marcus Van Sciver turns Krista Starr, who becomes Blade's spy",
    text: [
      "In Detroit, [Marcus Van Sciver](marcus-van-sciver), a power in the House of Chthon, kills his familiar Zack Starr at the docks for spying on him for [Blade](blade-eric-brooks). Zack's twin, [Krista Starr](krista-starr), an army sergeant just back from Iraq, tries to shoot Marcus at the reopening of his gallery, and he turns her with an injection of his own blood. Blade and his weaponsmith, [Shen](shen-lu-wei), hold back her thirst with Blade's [serum](object:blade-serum), tell her that Zack worked for them and make her their spy inside Chthon.",
      "Marcus is developing [Aurora](object:aurora), which the Pure Bloods of Chthon fund as a vaccine against garlic, silver and sunlight. Its first success, Fritz, fights Blade, and Krista kills him before Blade can take him. The Bad Bloods, a gang Blade ran with as a boy and turned, capture him, and Shen gets him out. The detective Brian Boone, whom Krista fed on and turned, kills his way across the country, followed by the FBI agent [Collins](ray-collins); Krista and Marcus's lieutenant, [Chase](chase), track him through Oregon to Louisiana, where Chase believes she killed him, but he gets away.",
      "[Charlotte](charlotte), a Pure Blood of Chthon who looks like a child, arrives in Detroit doubting Marcus. Vanessa Sims, pregnant with something of Marcus's, is kept at the Mellinger Institute in Berlin; Blade takes her, leaves Chase burned and, while Krista wipes out the team sent after them, brings her to a doctor in Paris, who finds that she carries only a fluid. She will never have children, and she goes underground.",
    ],
    locations: [
      'blade-hideout-detroit',
      'van-sciver-house-gallery',
      'house-of-chthon-detroit',
      'mellinger-institute',
      'paris-clinic',
    ],
    deaths: [
      { name: 'Zack Starr', note: 'killed by Marcus Van Sciver' },
      { name: 'Fritz', note: 'killed by Krista Starr' },
    ],
    whereabouts: {
      'marcus-van-sciver': ['van-sciver-house-gallery', 'house-of-chthon-detroit'],
      'blade-eric-brooks': ['blade-hideout-detroit', 'mellinger-institute', 'paris-clinic'],
      'krista-starr': ['blade-hideout-detroit', 'van-sciver-house-gallery', 'house-of-chthon-detroit', 'paris-clinic'],
      'shen-lu-wei': ['blade-hideout-detroit'],
      'ray-collins': [],
      chase: ['van-sciver-house-gallery', 'house-of-chthon-detroit', 'mellinger-institute'],
      charlotte: ['house-of-chthon-detroit'],
    },
  },
  {
    id: 'blade-learns-aurora-kills-pure-bloods',
    date: { year: 2006, order: 20 },
    segment: 'E7–E12',
    title: 'Blade learns that Aurora kills only Pure Bloods',
    text: [
      "[Damek](damek), a Pure Blood of the House of Armaya, finds out that Armayan vampires were used to make [Aurora](object:aurora) and blackmails Chthon. Steppin' Razor, the leader of the Bad Bloods, kills the former policeman Donny Flannigan and Mr. Taka, who knew Blade as a boy, and waits for him at the house where he grew up; [Blade](blade-eric-brooks) kills him and turns away his father, [Robert Brooks](robert-brooks).",
      "The mother of [Krista Starr](krista-starr), Lisa, has leukemia, and Krista turns her to save her; Lisa kills Krista's uncle, Pat, and walks into the House of Chthon, and Krista has to kill her. [Chase](chase) seduces Alex, a Pure Blood of the House of Erebus, and she and [Marcus Van Sciver](marcus-van-sciver) kill him with Aurora.",
      "[Shen](shen-lu-wei) finds that Aurora is a virus made to kill only Pure Bloods, and Blade lets Marcus go ahead. Marcus kills Damek, then sends Chase to [Charlotte](charlotte) with a present, a hilt of Blade's [sword](object:blade-sword); a bomb of Marcus's hidden inside it brings Charlotte's jet down over northern Michigan. There Charlotte and her servant, Thorne, survive and slaughter a small town. Charlotte bites the FBI agent [Collins](ray-collins), who has joined Blade; Blade kills Thorne and Charlotte, and then, as Collins asked him, Collins too.",
    ],
    locations: [
      'house-of-chthon-detroit',
      'brooks-house',
      'starr-house',
      'blade-hideout-detroit',
      'charlotte-jet-wreck',
    ],
    objects: [
      { id: 'blade-sword', at: [] },
    ],
    deaths: [
      { name: 'Donny Flannigan', note: "killed by Steppin' Razor" },
      { name: 'Mr. Taka', note: "killed by Steppin' Razor" },
      { name: "Steppin' Razor", note: 'killed by Blade' },
      { name: 'Pat', note: 'killed by Lisa' },
      { name: 'Lisa', note: 'killed by her daughter, Krista Starr' },
      { name: 'Alex', note: 'killed by Aurora' },
      'damek',
      { name: 'Thorne', note: 'killed by Blade' },
      'charlotte',
      'ray-collins',
    ],
    whereabouts: {
      damek: ['house-of-chthon-detroit'],
      'blade-eric-brooks': ['brooks-house', 'blade-hideout-detroit', 'charlotte-jet-wreck'],
      'robert-brooks': ['brooks-house'],
      'krista-starr': ['house-of-chthon-detroit', 'starr-house', 'blade-hideout-detroit', 'house-of-chthon-detroit'],
      chase: ['house-of-chthon-detroit'],
      'marcus-van-sciver': ['house-of-chthon-detroit'],
      'shen-lu-wei': ['blade-hideout-detroit'],
      charlotte: ['house-of-chthon-detroit', 'charlotte-jet-wreck'],
      'ray-collins': ['starr-house', 'house-of-chthon-detroit', 'blade-hideout-detroit', 'charlotte-jet-wreck'],
    },
  },
  {
    id: 'blade-unleashes-aurora-in-toronto',
    date: { year: 2006, order: 30 },
    segment: 'E13',
    title: 'Blade unleashes Aurora on the Chthon Pure Bloods in Toronto',
    text: [
      "[Chase](chase) storms Blade's hideout, and [Blade](blade-eric-brooks) blows it up; [Shen](shen-lu-wei) is captured, and [Marcus Van Sciver](marcus-van-sciver) makes [Krista Starr](krista-starr) torture him, but she slips him a scalpel and he escapes.",
      "At the Conclave of the House of Chthon in Toronto, Chase, who has sided with Charlotte, ruins Marcus's plan to release [Aurora](object:aurora) on the Pure Bloods. Blade throws the vial into the air and shoots it, and the Pure Bloods melt. Blade fights Marcus with his [sword](object:blade-sword); Krista throws Chase down a stairwell a dozen storeys deep and stops Blade from killing Marcus; Shen shoots her in the back, and she and Marcus flee with her cover intact. In the ruins of Blade's hideout, Marcus asks her how long she has been working for Blade.",
    ],
    locations: [
      'blade-hideout-detroit',
      'house-of-chthon-detroit',
      'conclave-site-toronto',
    ],
    objects: [
      { id: 'blade-sword', at: ['conclave-site-toronto'] },
    ],
    deaths: [
      { name: 'Pure Bloods of the House of Chthon', note: 'killed by Aurora' },
      { character: 'chase', presumed: true },
    ],
    whereabouts: {
      chase: ['blade-hideout-detroit', 'house-of-chthon-detroit', 'conclave-site-toronto'],
      'blade-eric-brooks': ['blade-hideout-detroit', 'conclave-site-toronto'],
      'shen-lu-wei': ['blade-hideout-detroit', 'house-of-chthon-detroit', 'conclave-site-toronto'],
      'marcus-van-sciver': ['house-of-chthon-detroit', 'conclave-site-toronto', 'blade-hideout-detroit'],
      'krista-starr': ['house-of-chthon-detroit', 'conclave-site-toronto', 'blade-hideout-detroit'],
    },
  },
]);
