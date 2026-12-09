// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('fantastic-four-rise-of-the-silver-surfer', [
  {
    id: 'silver-surfer-reaches-earth',
    date: { year: 2007, order: 10 },
    title: 'The Silver Surfer reaches Earth and wakes Victor von Doom',
    text: [
      'Far out in space a world is destroyed, and a silver streak leaves it for Earth. Wherever the [Silver Surfer](silver-surfer) passes on his [board](object:silver-surfer-board), strange things happen: the water of Suruga Bay, in Japan, hardens around a fishing boat, snow covers the pyramids of Giza, and Los Angeles loses its power. Over Hassenstadt, in Latveria, his energy wakes [Victor von Doom](victor-von-doom), a metal statue since the Fantastic Four defeated him; he is cut out of his [armor](object:doctor-doom-armor) and hides his scarred face under a hood.',
    ],
    locations: [
      'suruga-bay',
      'pyramids-of-giza',
      'downtown-los-angeles',
      { id: 'castle-doom-and-haasenstadt-citadel', note: 'Hassenstadt' },
    ],
    objects: [
      { id: 'silver-surfer-board', at: ['suruga-bay', 'pyramids-of-giza', 'downtown-los-angeles', 'castle-doom-and-haasenstadt-citadel'] },
      { id: 'doctor-doom-armor', at: ['castle-doom-and-haasenstadt-citadel'] },
    ],
    whereabouts: {
      'victor-von-doom': ['castle-doom-and-haasenstadt-citadel'],
    },
  },
  {
    id: 'surfer-interrupts-reed-and-sue-wedding',
    date: { year: 2007, order: 20 },
    title: "The Silver Surfer interrupts Reed and Sue's wedding",
    text: [
      "[Reed Richards](reed-richards) and [Sue Storm](sue-storm) are about to marry, at the fourth try, when [General Hager](general-hager), whose missile-defense system Reed once testified against, asks Reed for a sensor to track the cause of the disturbances. Reed turns him down because of the wedding and builds it in secret on the roof of the Baxter Building, where [Ben Grimm](ben-grimm) catches him; outside a club, Captain [Frankie Raye](frankie-raye), of Hager's staff, turns [Johnny Storm](johnny-storm) down.",
      'On the wedding day, on the roof, the guards turn away [Stan Lee](stan-lee-creator), and [Alicia Masters](alicia-masters) steadies Sue. As the sensor goes online, a blackout brings a helicopter down on the party. Johnny chases the [Silver Surfer](silver-surfer) and his [board](object:silver-surfer-board) from Manhattan to Washington, where the Surfer drags him so high that his flame goes out, and he lands in a desert beside some Bedouins.',
      'Since that touch, Johnny swaps powers with whoever he touches: Sue bursts into flame and ends up naked in the street. Reed and Sue decide to leave the team once the crisis is over, without telling Ben and Johnny yet.',
    ],
    locations: [
      'baxter-building-57th-street',
      'washington-monument',
    ],
    objects: [
      { id: 'silver-surfer-board', at: ['baxter-building-57th-street', 'washington-monument'] },
    ],
    whereabouts: {
      'reed-richards': ['baxter-building-57th-street'],
      'sue-storm': ['baxter-building-57th-street'],
      'general-hager': ['baxter-building-57th-street'],
      'ben-grimm': ['baxter-building-57th-street'],
      'frankie-raye': [],
      'johnny-storm': ['baxter-building-57th-street', 'washington-monument', 'baxter-building-57th-street'],
      'stan-lee-creator': ['baxter-building-57th-street'],
      'alicia-masters': ['baxter-building-57th-street'],
      'silver-surfer': ['baxter-building-57th-street', 'washington-monument'],
    },
  },
  {
    id: 'army-hunts-silver-surfer',
    date: { year: 2007, order: 30 },
    title: 'The army captures the Silver Surfer, and Victor steals his board',
    text: [
      "At the Russell Glacier, in Greenland, the hooded [Victor von Doom](victor-von-doom) offers the [Silver Surfer](silver-surfer) an alliance; the Surfer blasts him through the ice, and the blast heals his body. At the Baxter Building, [Reed Richards](reed-richards) works out that every planet the Surfer visited, Altair 7, Rigel 3 and Vega 6, died eight days later, and where he will strike next. In London the Thames drains into a whirlpool and the London Eye nearly falls, until Reed, who has swapped powers with [Johnny Storm](johnny-storm) by accident, welds it with Johnny's flame.",
      "[General Hager](general-hager) brings Victor into the hunt, and Victor's recording of the glacier shows that the Surfer's power comes from his [board](object:silver-surfer-board). Reed designs a [tachyon pulse](object:tachyon-pulse-generator) to separate them, and in the Black Forest, where [Ben Grimm](ben-grimm) runs into a bear, [Sue Storm](sue-storm) talks to the Surfer as the army opens fire; he shields her from a missile, and the pulse knocks him off his board.",
      "At Inyeptuk Station, an army base in Siberia, the Surfer is tortured. Invisible, Sue learns from him that he serves [Galactus](galactus), the Devourer of Worlds, to spare his world and the woman he loves, and that the board is the beacon that brings Galactus. Victor, in a new [armor](object:doctor-doom-armor), ties himself to the board, kills Hager and flies off, and Captain [Frankie Raye](frankie-raye) lets the four escape with the Surfer in Reed's new [flying car](object:fantasticar).",
    ],
    locations: [
      'russell-glacier',
      'baxter-building-57th-street',
      'london-eye',
      'black-forest',
      'inyeptuk-station',
    ],
    objects: [
      { id: 'silver-surfer-board', at: ['russell-glacier', 'london-eye', 'black-forest', 'inyeptuk-station'] },
      { id: 'tachyon-pulse-generator', at: ['black-forest', 'inyeptuk-station'] },
      { id: 'doctor-doom-armor', at: ['inyeptuk-station'] },
      { id: 'fantasticar', at: ['inyeptuk-station'] },
    ],
    deaths: [
      'general-hager',
    ],
    whereabouts: {
      'victor-von-doom': ['russell-glacier', 'inyeptuk-station'],
      'silver-surfer': ['russell-glacier', 'london-eye', 'black-forest', 'inyeptuk-station'],
      'reed-richards': ['baxter-building-57th-street', 'london-eye', 'black-forest', 'inyeptuk-station'],
      'johnny-storm': ['baxter-building-57th-street', 'london-eye', 'black-forest', 'inyeptuk-station'],
      'general-hager': ['black-forest', 'inyeptuk-station'],
      'ben-grimm': ['baxter-building-57th-street', 'london-eye', 'black-forest', 'inyeptuk-station'],
      'sue-storm': ['baxter-building-57th-street', 'london-eye', 'black-forest', 'inyeptuk-station'],
      galactus: [],
      'frankie-raye': ['black-forest', 'inyeptuk-station'],
    },
  },
  {
    id: 'surfer-turns-on-galactus',
    date: { year: 2007, order: 40 },
    title: 'Johnny defeats Victor, and the Silver Surfer turns on Galactus',
    text: [
      "The four follow [Victor von Doom](victor-von-doom), in his [armor](object:doctor-doom-armor), over southeast China, past the Great Wall, which he blasts. In Shanghai [Sue Storm](sue-storm) puts herself between Victor and the [Silver Surfer](silver-surfer), and Victor's spear runs her through. [Reed Richards](reed-richards) sees that a [pulse emitter](object:tachyon-pulse-generator) on Victor's wrist links him to the [board](object:silver-surfer-board): [Johnny Storm](johnny-storm) takes the powers of all four and tears Victor off it, and [Ben Grimm](ben-grimm), human for a while, knocks Victor into the harbor with a crane, where he is last seen sinking.",
      'The Surfer brings Sue back to life and, with a boost from Johnny, flies into [Galactus](galactus) above the Earth; both disappear in a blast of energy. Johnny stops swapping powers, and Reed and Sue decide to stay with the team. After the credits, the Surfer floats in space, opens his eyes, and his board flies back to him.',
    ],
    locations: [
      'great-wall-of-china',
      'shanghai-waterfront',
      'low-earth-orbit-and-exosphere-space',
    ],
    objects: [
      { id: 'silver-surfer-board', at: ['great-wall-of-china', 'shanghai-waterfront', 'low-earth-orbit-and-exosphere-space'] },
      { id: 'tachyon-pulse-generator', at: ['shanghai-waterfront'] },
      { id: 'doctor-doom-armor', at: ['great-wall-of-china', 'shanghai-waterfront'] },
      { id: 'fantasticar', at: ['great-wall-of-china', 'shanghai-waterfront'] },
    ],
    deaths: [
      { character: 'galactus', presumed: true },
    ],
    whereabouts: {
      'victor-von-doom': ['great-wall-of-china', 'shanghai-waterfront'],
      'sue-storm': ['great-wall-of-china', 'shanghai-waterfront'],
      'silver-surfer': ['great-wall-of-china', 'shanghai-waterfront', 'low-earth-orbit-and-exosphere-space'],
      'reed-richards': ['great-wall-of-china', 'shanghai-waterfront'],
      'johnny-storm': ['great-wall-of-china', 'shanghai-waterfront'],
      'ben-grimm': ['great-wall-of-china', 'shanghai-waterfront'],
      galactus: ['low-earth-orbit-and-exosphere-space'],
    },
  },
  {
    id: 'reed-and-sue-marry-in-japan',
    date: { year: 2007, order: 50 },
    title: 'Reed and Sue marry in Japan',
    text: [
      '[Reed Richards](reed-richards) and [Sue Storm](sue-storm) marry in Japan, beside a torii over a pond, before the same minister; when news comes that Venice is sinking into the Adriatic, they skip to the end and fly off in their [flying car](object:fantasticar). [Johnny Storm](johnny-storm) burns the bouquet before Captain [Frankie Raye](frankie-raye) can catch it.',
    ],
    locations: [
      'japanese-wedding-garden',
    ],
    objects: [
      { id: 'fantasticar', at: ['japanese-wedding-garden'] },
    ],
  },
]);
