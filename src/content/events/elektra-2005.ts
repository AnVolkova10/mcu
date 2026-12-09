// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('elektra-2005', [
  {
    id: 'stick-revives-elektra',
    date: { year: 2002, order: 16 },
    title: 'Stick brings Elektra Natchios back from the dead',
    text: [
      'At his camp in the mountains, the blind master [Stick](stick) brings [Elektra Natchios](elektra) back from the dead with kimagure, and she wakes up among his warriors.',
    ],
    locations: [
      'stick-camp',
    ],
  },
  {
    id: 'elektra-refuses-to-kill-the-millers',
    date: { year: 2004, order: 100 },
    title: 'Elektra refuses to kill Mark and Abby Miller',
    text: [
      "In her [red outfit](object:elektra-red-outfit), [Elektra Natchios](elektra), a contract killer of legend, kills DeMarco with a [sai](object:elektra-sai) through his chair. In Tokyo, at the council of the Hand, its master, [Roshi](roshi), tells his son, [Kirigi](kirigi), to be patient while Meizumi goes after the Treasure. Elektra's agent, [McCabe](mccabe), brings her an unusually large offer: she must wait a few days on an island before she gets the names.",
      "On the island she rents the Wheelwright house. [Abby Miller](abby-miller) sneaks in and tries to steal the [necklace](object:elektra-necklace) Elektra's mother left her, and Abby's father, [Mark](mark-miller), has Elektra over for Christmas dinner, where Abby shows off her [warrior beads](object:abby-warrior-beads). The next morning the names arrive: Mark and Abby. Elektra spares them and turns the job down, but as a storm reaches the Seattle-Tacoma area she goes back to their cabin and kills two assassins of the Hand, who turn to dust.",
    ],
    locations: [
      'hand-headquarters-tokyo',
      'harbor-island',
    ],
    objects: [
      { id: 'elektra-red-outfit', at: [] },
      { id: 'elektra-sai', at: [] },
      { id: 'elektra-necklace', at: ['harbor-island'] },
      { id: 'abby-warrior-beads', at: ['harbor-island'] },
    ],
    deaths: [
      { name: 'DeMarco', note: 'killed by Elektra' },
    ],
    whereabouts: {
      elektra: ['harbor-island'],
      roshi: ['hand-headquarters-tokyo'],
      kirigi: ['hand-headquarters-tokyo'],
      mccabe: [],
      'abby-miller': ['harbor-island'],
      'mark-miller': ['harbor-island'],
    },
  },
  {
    id: 'elektra-kills-kirigi-and-revives-abby',
    date: { year: 2004, order: 110 },
    title: 'Elektra kills Kirigi and brings Abby Miller back to life',
    text: [
      'In Tokyo, [Kirigi](kirigi) takes over the task, and his father, [Roshi](roshi), promises to step aside if he succeeds. [Elektra](elektra) brings [Mark](mark-miller) and [Abby Miller](abby-miller) to [Stick](stick), who is hustling pool, but he will not take them in, and Mark admits that the Hand killed his wife.',
      "They hide at the farm of Elektra's agent, [McCabe](mccabe), where [Tattoo](tattoo)'s bird finds them. Kirigi kills McCabe, and in the woods Elektra kills [Stone](stone), Abby and Mark kill [Kinkou](kinkou), and Abby fights off Tattoo's wolves with her [warrior beads](object:abby-warrior-beads). [Typhoid](typhoid-mary)'s kiss nearly kills Elektra before Stick and his warriors drive the Hand away.",
      'At his camp, Stick heals Elektra and tells her that Abby is the Treasure, a prodigy the Hand wants; he was the client who hired her. Elektra challenges Kirigi to a fight for Abby at the Natchios mansion, her childhood home, and there she recognizes him as the horned demon she remembers killing her mother.',
      "Abby follows her. Elektra breaks Tattoo's neck and kills Kirigi with her [sai](object:elektra-sai), and Typhoid kills Abby before Elektra kills her with a thrown sai. Elektra brings Abby back to life with kimagure and says goodbye to Mark, Abby and Stick.",
    ],
    locations: [
      'hand-headquarters-tokyo',
      'seattle-pool-hall',
      'mccabe-farm',
      'stick-camp',
      'natchios-mansion',
    ],
    objects: [
      { id: 'abby-warrior-beads', at: ['mccabe-farm', 'natchios-mansion'] },
      { id: 'elektra-sai', at: ['mccabe-farm', 'stick-camp', 'natchios-mansion'] },
    ],
    deaths: [
      'mccabe',
      'stone',
      'kinkou',
      'tattoo',
      'kirigi',
      'typhoid-mary',
    ],
    whereabouts: {
      kirigi: ['hand-headquarters-tokyo', 'mccabe-farm', 'natchios-mansion'],
      roshi: ['hand-headquarters-tokyo'],
      elektra: ['seattle-pool-hall', 'mccabe-farm', 'stick-camp', 'natchios-mansion'],
      'mark-miller': ['seattle-pool-hall', 'mccabe-farm', 'stick-camp', 'natchios-mansion'],
      'abby-miller': ['seattle-pool-hall', 'mccabe-farm', 'stick-camp', 'natchios-mansion'],
      stick: ['seattle-pool-hall', 'mccabe-farm', 'stick-camp', 'natchios-mansion'],
      mccabe: ['mccabe-farm'],
      tattoo: ['mccabe-farm', 'natchios-mansion'],
      stone: ['mccabe-farm'],
      kinkou: ['mccabe-farm'],
      'typhoid-mary': ['mccabe-farm', 'natchios-mansion'],
    },
  },
]);
