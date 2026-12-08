// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('fantastic-four-2005', [
  {
    id: 'cosmic-storm-hits-von-doom-station',
    date: { year: 2005, order: 40 },
    title: "A cosmic storm strikes Victor von Doom's space station",
    text: [
      "Broke, with a fourth mortgage on the Baxter Building, [Reed Richards](reed-richards) and his friend [Ben Grimm](ben-grimm), an astronaut, ask Reed's M.I.T. classmate [Victor von Doom](victor-von-doom) for his space station, to study a cosmic cloud that will pass Earth's orbit in six weeks. Victor takes 75 percent and brings in [Sue Storm](sue-storm), his director of genetic research and Reed's ex, and her brother [Johnny](johnny-storm), who washed out of NASA under Ben's command, as the pilot.",
      'On the station they wear [suits](object:fantastic-four-uniforms) of unstable molecules that Victor designed. The cloud comes hours early, while Ben is outside placing the samples: Victor, who was about to propose to Sue, closes the shields, Reed, Sue and Johnny go out for Ben, and the storm strikes all four, and Victor too.',
    ],
    locations: [
      'von-doom-industries',
      'von-doom-space-station',
    ],
    objects: [
      { id: 'fantastic-four-uniforms', at: ['von-doom-space-station'] },
    ],
    whereabouts: {
      'johnny-storm': ['von-doom-space-station'],
    },
  },
  {
    id: 'four-discover-powers-in-quarantine',
    date: { year: 2005, order: 50 },
    title: 'Reed, Sue, Johnny and Ben discover their powers in quarantine',
    text: [
      "Back on Earth, the four wake up in quarantine at Victor's medical facility, in the mountains. In New York, [Ned Cecil](ned-cecil)'s bank gives [Victor](victor-von-doom) a week to turn his company around, and Victor, with a scar on his face, has his assistant, [Leonard](leonard-kirk), get him on the morning shows.",
      '[Johnny](johnny-storm) sneaks out to ski with a nurse and catches fire; [Sue](sue-storm) turns invisible arguing with [Reed](reed-richards), and Reed stretches. [Ben](ben-grimm), turned to rock, wrecks his room and leaves for home.',
    ],
    locations: [
      'von-doom-medical-facility',
    ],
    whereabouts: {
      'ned-cecil': [],
    },
  },
  {
    id: 'fantastic-four-defeat-doom',
    date: { year: 2005, order: 60 },
    title: 'The Fantastic Four defeat Victor von Doom, and Reed proposes to Sue',
    text: [
      'In Brooklyn, [Debbie](debbie-mcilvane), the fiancée of [Ben](ben-grimm), runs at the sight of him. On the Brooklyn Bridge Ben stops a man from jumping and causes a pile-up; [Reed](reed-richards), [Sue](sue-storm) and [Johnny](johnny-storm) save the crew of a fire truck hanging from the bridge, Debbie silently ends the engagement, and the press names them the Fantastic Four.',
      "They move into Reed's lab at the top of the Baxter Building, where the mailman, [Willie Lumpkin](stan-lee-creator), welcomes Reed back. Reed finds that the storm changed their [uniforms](object:fantastic-four-uniforms) too and builds a [machine](object:cosmic-storm-machine) to re-create it and cure them. The bank pulls out of Von Doom Industries, [Victor](victor-von-doom)'s doctor finds his body turning to metal, and in a parking garage Victor kills [Ned Cecil](ned-cecil) with a bolt of electricity.",
      "Johnny shows off at the X Games and names them on television: the Human Torch, the Invisible Girl, Mr. Fantastic and the Thing. At his usual bar Ben meets [Alicia Masters](alicia-masters), a blind artist. Victor makes Ben believe that Reed is stalling the cure to spend time with Sue; Ben fights Reed and walks out, and Johnny leaves too. The extended cut adds Victor's dinner with Sue, Alicia's gallery, Victor offering Johnny a solo career and Reed and Sue's date at the planetarium.",
      "Victor sends [Leonard](leonard-kirk) to bring Ben to the Baxter Building and powers the machine with his own electricity: Ben is human again, and much of Victor's body turns to metal. He takes Reed to his tower and, behind a [mask](object:doctor-doom-armor) the people of Latveria gave him, freezes him and fires a heat-seeking missile at the Baxter Building; Johnny draws it away and sets a garbage barge on fire in the harbor to fool it.",
      'Sue faces him ("Call me Doom"), and Ben, the Thing again through the machine, bursts in. The fight spills into the street, and the four bring Doom down together: Johnny and Sue wrap him in fire, and Reed and Ben douse him with cold water until he freezes into a statue.',
      "At a party on a boat, Ben tells Reed he is fine as he is, with Alicia, and Reed proposes to Sue with \"a broken gasket from space\" for a ring. The statue of Doom sails for Latveria, a twelve-day trip, and the ship's electronics act up around it.",
    ],
    locations: [
      'debbie-mcilvane-apartment',
      'brooklyn-bridge',
      'baxter-building-57th-street',
      'von-doom-industries',
      'jamaica-bay',
    ],
    objects: [
      { id: 'fantastic-four-uniforms', at: ['baxter-building-57th-street', 'jamaica-bay', 'von-doom-industries'] },
      { id: 'cosmic-storm-machine', at: ['baxter-building-57th-street'] },
      { id: 'doctor-doom-armor', at: ['von-doom-industries'] },
    ],
    deaths: [
      'ned-cecil',
    ],
    whereabouts: {
      'ben-grimm': ['debbie-mcilvane-apartment', 'brooklyn-bridge', 'baxter-building-57th-street', 'von-doom-industries'],
      'debbie-mcilvane': ['debbie-mcilvane-apartment', 'brooklyn-bridge'],
      'reed-richards': ['brooklyn-bridge', 'baxter-building-57th-street', 'von-doom-industries'],
      'sue-storm': ['brooklyn-bridge', 'baxter-building-57th-street', 'von-doom-industries'],
      'johnny-storm': ['brooklyn-bridge', 'baxter-building-57th-street', 'jamaica-bay', 'von-doom-industries'],
      'victor-von-doom': ['baxter-building-57th-street', 'von-doom-industries', 'baxter-building-57th-street', 'von-doom-industries'],
      'stan-lee-creator': ['baxter-building-57th-street'],
      'leonard-kirk': ['baxter-building-57th-street'],
      'ned-cecil': [],
      'alicia-masters': [],
    },
  },
]);
