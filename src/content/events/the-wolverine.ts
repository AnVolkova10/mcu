// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('the-wolverine', [
  {
    id: 'logan-saves-yashida-nagasaki',
    date: { year: 1945, order: 40 },
    title: 'Logan shields Ichirō Yashida from the Nagasaki atomic bomb',
    text: [
      "In August 1945, [Logan](logan-wolverine) is a prisoner of war in a Japanese camp outside Nagasaki, locked at the bottom of a well. When a B-29 flies over, a young officer, [Ichirō Yashida](ichiro-yashida), frees the prisoners and opens the well, but Logan tells him there is no outrunning what is coming. As the other officers kill themselves, Logan pulls Yashida down into the well and covers him while the atomic bomb destroys the city, and Yashida watches Logan's burns heal.",
      'Before they climb out, Yashida offers him his sword, [Danzan](object:danzan), and shows him how to hold it with both hands. Logan gives it back and asks him to keep it safe until he comes for it; outside, Yashida weeps over the ruins of Nagasaki.',
    ],
    locations: [
      'nagasaki-pow-camp',
    ],
    objects: [
      { id: 'danzan', at: ['nagasaki-pow-camp'] },
    ],
  },
  {
    id: 'logan-refuses-yashida-offer',
    date: { year: 2013, order: 16 },
    title: "Logan refuses the dying Yashida's offer to make him mortal",
    branch: 'fox-original',
    text: [
      "[Logan](logan-wolverine) lives alone in the wilderness of the Yukon, haunted by nightmares of Jean Grey, whom he killed. A grizzly maddened by a poisoned arrow kills five people, among them Riley and Eddie; Logan ends the dying animal's pain and, in a bar in Faro, confronts the hunter who shot it with the illegal arrow. [Yukio](yukio), a young mutant who can foresee how people will die, stops the fight with the sword [Danzan](object:danzan) and gives it to him on behalf of her employer, [Ichirō Yashida](ichiro-yashida), who is dying and wants to thank him in person. Logan agrees to fly to Tokyo for one day.",
      "At the Yashida estate in Tokyo, guarded against the Yakuza, Logan watches Yashida's son, [Shingen](shingen-yashida), train, sees his granddaughter, [Mariko](mariko-yashida), at her grandfather's bedside and meets his doctor, [Dr. Green](viper). Yashida, who built Yashida Industries, offers to end Logan's endless life by passing his healing to another, so that he can grow old and die like anyone else; Logan refuses, and Yashida begs him to protect Mariko. Logan then pulls Mariko back from the edge of a ledge after her father hits her.",
      'That night Logan dreams of Jean, and Dr. Green slips a [suppressant bug](object:suppressant-bug) into him; he takes it for part of the dream. Yukio wakes him: Yashida is dead.',
    ],
    locations: [
      'logan-yukon-cave',
      'faro-bar',
      'yashida-estate-tokyo',
    ],
    objects: [
      { id: 'danzan', at: ['faro-bar'] },
      { id: 'suppressant-bug', at: ['yashida-estate-tokyo'] },
    ],
    deaths: [
      { name: 'Riley', note: 'killed by a grizzly maddened by a poisoned arrow' },
      { name: 'Eddie', note: 'killed by a grizzly maddened by a poisoned arrow' },
    ],
    whereabouts: {
      yukio: ['faro-bar', 'yashida-estate-tokyo'],
      'ichiro-yashida': ['yashida-estate-tokyo'],
      'shingen-yashida': ['yashida-estate-tokyo'],
      'mariko-yashida': ['yashida-estate-tokyo'],
      viper: ['yashida-estate-tokyo'],
    },
  },
  {
    id: 'logan-flees-south-with-mariko',
    date: { year: 2013, order: 17 },
    title: 'Logan flees south with Mariko as his healing fails',
    branch: 'fox-original',
    text: [
      "At [Yashida](ichiro-yashida)'s funeral at Zōjō-ji, where the armor of the Silver Samurai stands watch over his coffin, [Logan](logan-wolverine) meets Mariko's fiancé, the Minister of Justice [Noburo Mori](noburo-mori). Yakuza disguised as monks try to seize [Mariko](mariko-yashida): [Yukio](yukio) fights them, [Harada](silver-samurai) shoots them with arrows from the rooftops, and Logan, shot and slow to heal, gets her away through the city to Ueno Station and onto a bullet train heading south. At the temple, Noburo tells reporters that the attack is the Yakuza's answer to his fight against organized crime, and [Shingen](shingen-yashida) tells Yukio that she is only a doll for a child who has outgrown her.",
      'On the train, Logan fights off the Yakuza who followed them, out on its roof. He and Mariko get off and hide in a love hotel, where he collapses from blood loss and Hitoshi, a veterinary student and the grandson of Mieko from the hotel, stitches him up. Elsewhere, [Dr. Green](viper) tells Harada, who serves the House of Yashida, that she has weakened Logan so that he can be taken, and orders him to find the two before the Yakuza do.',
      "The next day they take a bus to the Yashida family's house just outside Nagasaki. Mariko tells Logan that Harada was her childhood sweetheart, that her grandfather has left her his company in a will to be read in three days, and that her father arranged her engagement to Noburo. In Tokyo, Shingen presses the police and Noburo to find her. Helping clear a tree that has fallen across the road, Logan recognizes the camp where he hid from the bomb with Yashida. That night he and Mariko sleep together, and he tells her about Jean, whom he killed.",
      "In the morning, Yakuza drag Mariko away from the house. Logan catches one of them, who names Noburo as the man who hired them, and Yukio, who has had a vision of Logan's death, arrives to find him.",
    ],
    locations: [
      'zojo-ji',
      'ueno-station',
      'bullet-train',
      'love-hotel',
      'yashida-house-nagasaki',
      'yashida-estate-tokyo',
      'nagasaki-pow-camp',
    ],
    whereabouts: {
      'logan-wolverine': ['zojo-ji', 'ueno-station', 'bullet-train', 'love-hotel', 'yashida-house-nagasaki', 'nagasaki-pow-camp', 'yashida-house-nagasaki'],
      'mariko-yashida': ['zojo-ji', 'ueno-station', 'bullet-train', 'love-hotel', 'yashida-house-nagasaki', 'nagasaki-pow-camp', 'yashida-house-nagasaki'],
      yukio: ['zojo-ji', 'yashida-house-nagasaki'],
      'silver-samurai': ['zojo-ji'],
      'noburo-mori': ['zojo-ji', 'yashida-estate-tokyo'],
      'shingen-yashida': ['zojo-ji', 'yashida-estate-tokyo'],
      viper: [],
      'ichiro-yashida': [],
    },
  },
  {
    id: 'logan-kills-shingen-and-yashida',
    date: { year: 2013, order: 18 },
    title: 'Logan kills Shingen, then Yashida in the Silver Samurai armor',
    branch: 'fox-original',
    text: [
      'On the drive to Tokyo, [Yukio](yukio) tells [Logan](logan-wolverine) that she has seen him die, lying on his back and holding his own heart. At his apartment, [Noburo Mori](noburo-mori) confesses that [Shingen](shingen-yashida) promised him a fortune to have the Yakuza kill [Mariko](mariko-yashida): [Yashida](ichiro-yashida) had brought his company to the edge of bankruptcy trying to prolong his life, stockpiling [adamantium](object:adamantium) at his lab in the North, and then left everything to her instead of to Shingen, who had hidden the debt. Logan throws Noburo out of the window into the pool below.',
      "At the Yashida estate, Shingen is about to kill Mariko when [Harada](silver-samurai) and the ninjas of the Black Clan carry her off, and [Dr. Green](viper) poisons Shingen. Logan and Yukio find the house empty and a picture of Yashida's birthplace, 500 kilometers away, where his company built a facility into the mountain. In Yashida's X-ray machine Logan sees the [suppressant bug](object:suppressant-bug) on his heart and cuts it out while Yukio holds off Shingen; his heart stops, his healing returns, and he kills Shingen.",
      "At the facility, Harada and the Black Clan bring Logan down with arrows and ropes, and Dr. Green straps him into a machine in front of a giant suit of adamantium armor, the [Silver Samurai](object:silver-samurai-armor). Mariko escapes from Harada and frees Logan, but the armor's glowing swords cut off his adamantium claws. Harada, appalled, turns on his master and is killed by the armor, and Yukio kills Dr. Green. Inside the armor is Yashida, alive: he drains Logan's healing and grows young again, until Mariko stabs him with Logan's severed claws and Logan, his bone claws grown back, kills him and throws him from the building.",
      'Logan sees Jean one last time and lets her go. Mariko takes over Yashida Industries and says goodbye to him, and he leaves Japan on a private jet with Yukio, who calls herself his bodyguard.',
    ],
    locations: [
      'noburo-mori-apartment',
      'yashida-estate-tokyo',
      'yashida-mountain-facility',
    ],
    objects: [
      { id: 'suppressant-bug', at: ['yashida-estate-tokyo'] },
      { id: 'silver-samurai-armor', at: ['yashida-mountain-facility'] },
    ],
    deaths: [
      'shingen-yashida',
      'silver-samurai',
      'viper',
      'ichiro-yashida',
    ],
    whereabouts: {
      'noburo-mori': ['noburo-mori-apartment'],
      'shingen-yashida': ['yashida-estate-tokyo'],
      'mariko-yashida': ['yashida-estate-tokyo', 'yashida-mountain-facility'],
      'silver-samurai': ['yashida-estate-tokyo', 'yashida-mountain-facility'],
      viper: ['yashida-estate-tokyo', 'yashida-mountain-facility'],
      'ichiro-yashida': ['yashida-mountain-facility'],
    },
  },
  {
    id: 'magneto-xavier-find-logan',
    date: { year: 2015, order: 90 },
    title: 'Magneto and a living Xavier ask Logan for help',
    branch: 'fox-original',
    text: [
      "Two years later, at an airport in the United States, [Logan](logan-wolverine) passes an advertisement for Trask Industries on his way through security. Everyone around him freezes, and [Magneto](erik-lehnsherr), his power back, warns him that humans are building a weapon that could end their kind; when Logan asks why he should trust him, Magneto says he wouldn't. [Charles Xavier](charles-xavier), whom Logan believed dead, joins them and reminds him that, as he told him long ago, Logan is not the only one with gifts.",
    ],
    locations: [
      'us-airport',
    ],
  },
]);
