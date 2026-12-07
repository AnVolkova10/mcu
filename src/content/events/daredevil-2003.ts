// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('daredevil-2003', [
  {
    id: 'matt-murdock-blinded-jack-killed',
    date: { year: 1982, order: 10, approx: true },
    title: 'Matt Murdock is blinded, and his father, Jack, is killed',
    text: [
      "In Hell's Kitchen, the boxer [Jack Murdock](jack-murdock), called The Devil, wants his son [Matt](daredevil) to study instead of fighting, but Matt catches him beating a man for the mob boss [Fallon](fallon). Running off, Matt is splashed with radioactive waste: he goes blind, and his other senses sharpen into a kind of radar, which he trains on the rooftops. He even stops an old man, [Stan Lee](stan-lee-creator), from stepping into traffic.",
      "Jack goes back to the ring, until Fallon tells him that his wins were bought and that now he must take a fall. Jack knocks his opponent out at the Olympic anyway, and Fallon's hitman, a young [Wilson Fisk](wilson-fisk-kingpin), kills him and leaves a red rose; Matt finds the body and swears to seek justice.",
    ],
    locations: [
      'hells-kitchen',
      'the-olympic',
    ],
    deaths: [
      'jack-murdock',
    ],
    whereabouts: {
      'stan-lee-creator': ['hells-kitchen'],
      'wilson-fisk-kingpin': ['the-olympic'],
    },
  },
  {
    id: 'daredevil-brings-down-kingpin',
    date: { year: 2002, order: 15 },
    title: 'Bullseye kills Elektra, and Daredevil brings down the Kingpin',
    text: [
      "[Matt Murdock](daredevil), now a lawyer in Hell's Kitchen with his partner, [Foggy Nelson](franklin-nelson), cannot stop [Jose Quesada](jose-quesada) from being acquitted of rape. That night, as Daredevil in his [suit](object:daredevil-suit), he beats Quesada at Josie's Bar and leaves him on the subway tracks, where the C train kills him; [Ben Urich](ben-urich) of the New York Post chases the story. His girlfriend, Heather, leaves him in a voicemail, and [Father Everett](father-everett) warns him that vengeance is a sin.",
      "Matt meets [Elektra Natchios](elektra) in a café and spars with her in a playground. Her father, [Nikolaos](nikolaos-natchios), tells [Wilson Fisk](wilson-fisk-kingpin), secretly the Kingpin, that he wants out; Fisk has [Wesley](wesley-welch) build a paper trail that frames Natchios as the Kingpin and hires the Irish assassin [Bullseye](bullseye), who flies to New York. On Matt's rooftop Elektra shows him a [necklace](object:elektra-necklace) from her mother, and the rain lets him see her face.",
      "Their secretary, [Karen Page](karen-page), brings Matt and Foggy an invitation to the Black & White Ball at The Grand Hotel, which Natchios owns, and there they meet Fisk. After the ball Bullseye catches Daredevil's [billy club](object:daredevil-billy-club) and kills Natchios in his limousine with it, so Elektra blames Daredevil; with the help of a forensics assistant, Kirby, Urich works out that the club is a blind man's cane.",
      "Elektra ambushes Daredevil on a rooftop, stabs him through the shoulder with her [sai](object:elektra-sai) and unmasks him; Bullseye arrives and kills her with her own sai. Wounded, Matt hides in Father Everett's church, where Bullseye attacks him and lets slip that Fisk is the Kingpin; after a police sniper shoots Bullseye through both hands, Daredevil throws him out of a window onto Urich's car.",
      "Daredevil beats Fisk in his office, and Fisk admits that he killed [Jack Murdock](jack-murdock) on [Fallon](fallon)'s orders. Matt leaves him for the police: if Fisk reveals who he is, he will have to admit that a blind man beat him. Later Matt finds Elektra's necklace on his rooftop, with her name in braille; Urich drops his story on Daredevil, and Bullseye, in a hospital bed, kills a fly with a syringe.",
      "In the director's cut, Matt and Foggy also defend Dante Jackson, a drug addict accused of killing a prostitute who informed for Urich.",
    ],
    locations: [
      'new-york-supreme-court-and-fisk-tower',
      'josies-bar',
      'fiftieth-street-station',
      'matt-murdock-apartment',
      'father-everett-church',
      'fisks-tower',
      'the-grand-hotel',
      'hells-kitchen',
      'new-york-post',
    ],
    objects: [
      { id: 'daredevil-suit', at: ['josies-bar', 'fiftieth-street-station', 'hells-kitchen', 'father-everett-church', 'fisks-tower'] },
      { id: 'elektra-necklace', at: ['matt-murdock-apartment'] },
      { id: 'daredevil-billy-club', at: [] },
      { id: 'elektra-sai', at: ['hells-kitchen'] },
    ],
    deaths: [
      'jose-quesada',
      'nikolaos-natchios',
      'elektra',
    ],
    whereabouts: {
      daredevil: ['new-york-supreme-court-and-fisk-tower', 'josies-bar', 'fiftieth-street-station', 'matt-murdock-apartment', 'father-everett-church', 'matt-murdock-apartment', 'the-grand-hotel', 'hells-kitchen', 'father-everett-church', 'fisks-tower', 'matt-murdock-apartment'],
      'franklin-nelson': ['new-york-supreme-court-and-fisk-tower', 'the-grand-hotel'],
      'jose-quesada': ['new-york-supreme-court-and-fisk-tower', 'josies-bar', 'fiftieth-street-station'],
      'ben-urich': ['fiftieth-street-station', 'the-grand-hotel', 'father-everett-church', 'new-york-post'],
      'father-everett': ['father-everett-church'],
      elektra: ['matt-murdock-apartment', 'the-grand-hotel', 'hells-kitchen'],
      'nikolaos-natchios': ['fisks-tower', 'the-grand-hotel'],
      'wilson-fisk-kingpin': ['fisks-tower', 'the-grand-hotel', 'fisks-tower'],
      'wesley-welch': ['fisks-tower', 'the-grand-hotel', 'fisks-tower'],
      bullseye: ['fisks-tower', 'hells-kitchen', 'father-everett-church'],
      'jack-murdock': [],
      fallon: [],
      'karen-page': [],
    },
  },
]);
