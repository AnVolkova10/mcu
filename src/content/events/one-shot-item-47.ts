// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('one-shot-item-47', [
  {
    id: 'bennie-claire-chitauri-gun',
    date: { year: 2012, order: 20 },
    title: 'Bennie and Claire rob banks with a Chitauri gun',
    text: [
      'Five days after the Battle of New York, in a car in Allentown, Pennsylvania, [Bennie Pollack](bennie-pollack) wants to back out, but [Claire Wise](claire-wise) talks him into it: the [Chitauri gun](object:item-47) fell out of the sky into their laps, he got it working, and they deserve better. They rob the Farmers & Merchants Bank with it, and in the following days they hit banks in Richmond, Greensboro, Charleston and Savannah.',
      'At S.H.I.E.L.D., Agent [Felix Blake](felix-blake) shows Agent [Jasper Sitwell](jasper-sitwell) the footage and asks why the one piece of alien tech Sitwell failed to capture now works. Sitwell has traced a couple matching their description to a used boat they paid for in cash in Key West, which leaves dry dock in 24 hours. Blake slips and calls him Agent [Coulson](coulson), out of habit, and orders him to retrieve the weapon and neutralize the two outlaws.',
      "In a motel in Key West, Bennie goes next door to complain about the music and walks into Sitwell's trap; Claire fires the gun, and the fight wrecks the room and destroys the stolen money. Sitwell tells them that 47 known alien objects hit the ground after the portal closed above Manhattan, all of them dead except theirs, and Claire says Bennie got it working. When they beg not to go to jail, he answers that he was sent to retrieve the weapon and to neutralize them.",
      "Ten hours late with his report, with $42,000 of damage to the motel and [Nick Fury](fury) breathing down Blake's neck, Sitwell walks into Blake's office with the couple: Bennie is the newest member of S.H.I.E.L.D.'s R&D think tank, there to help reverse-engineer the alien tech, and Claire is Blake's new assistant. Sitwell leaves, and Blake asks Claire whether she knows how to make coffee. She doesn't.",
    ],
    locations: [
      'farmers-merchants-bank',
      'felix-blake-office',
      'bennie-claire-motel',
    ],
    objects: [
      { id: 'item-47', at: ['farmers-merchants-bank', 'bennie-claire-motel'] },
    ],
    whereabouts: {
      'bennie-pollack': ['farmers-merchants-bank', 'bennie-claire-motel', 'felix-blake-office'],
      'claire-wise': ['farmers-merchants-bank', 'bennie-claire-motel', 'felix-blake-office'],
      'jasper-sitwell': ['felix-blake-office', 'bennie-claire-motel', 'felix-blake-office'],
      'felix-blake': ['felix-blake-office'],
      coulson: [],
      fury: [],
    },
  },
]);
