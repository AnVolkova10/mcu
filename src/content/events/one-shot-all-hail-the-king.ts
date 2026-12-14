// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('one-shot-all-hail-the-king', [
  {
    id: 'ten-rings-capture-slattery',
    date: { year: 2014, order: 20 },
    title: 'Ten Rings agent captures Slattery for the real Mandarin',
    text: [
      "[Trevor Slattery](trevor-slattery), the actor the world took for a terrorist called the Mandarin, is held in Seagate Prison (which shares also with [Justin Hammer](justin-hammer)). He is a celebrity there: an inmate, [Herman](herman), is his butler and bodyguard, and a fan club of inmates protects him from Dave, who tells him he isn't even a real criminal. At lunch Trevor does the Mandarin's voice for his fans. At another table, Hammer can't see what is so special about him when Hammer had an army of robots; over a magazine with [Pepper Potts](pepper-potts) on the cover, he calls himself and [Tony Stark](tony-stark) brothers in arms, and hushes his prison boyfriend: \"Not here, baby.\"",
      'In his cell, Trevor gives his last interview to a documentary filmmaker, [Jackson Norriss](jackson-norriss), and puts his VIP treatment down to informing on others. They have covered how [Aldrich Killian](aldrich-killian) recruited him, so Norriss asks about the man behind the mask. He shows him a photo from the Liverpool Echo of him and his mother on the day he landed his first role, reminds him that he was in America for his big break when she died, and plays footage of that break: Caged Heat, a CBS pilot about a Russian cop in Los Angeles, with a monkey drinking vodka, that the network never picked up.',
      "Then Norriss warns him about the Ten Rings, the terrorist group historically associated with the Mandarin, officially dormant but growing more active; Trevor didn't even know they were real. When he shrugs off [the Mandarin](mandarin) himself, a warrior-king who inspired men through the Middle Ages, Norriss promises him a hole in his body for every ring of their faith, takes a gun out of his camera and kills the guards and, after a fight, Herman. Trevor grabs a guard's gun, and Norriss takes it from him and calls in his extraction unit: he hasn't come to kill Trevor but to break him out, because someone whose name Trevor took wants to meet him, and wants it back. Trevor still doesn't get it.",
    ],
    locations: [
      'seagate-prison',
    ],
    deaths: [
      'herman',
      { name: 'Seagate guards', note: 'shot by Jackson Norriss during the interview' },
    ],
    whereabouts: {
      'aldrich-killian': [],
      mandarin: [],
      'pepper-potts': [],
      'tony-stark': [],
    },
  },
]);
