// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('one-shot-the-consultant', [
  {
    id: 'blonsky-release-blocked',
    date: { year: 2010, order: 60 },
    title: "Coulson and Sitwell send Stark to block Blonsky's release",
    text: [
      "At a diner, [Phil Coulson](coulson) tells [Jasper Sitwell](jasper-sitwell) that the World Security Council wants [Emil Blonsky](emil-blonsky-abomination) on the Avengers Initiative: it considers him a war hero and pins the Harlem incident on [Banner](hulk). Blonsky is in General [Thaddeus Ross](thaddeus-ross)'s custody, and [Director Fury](fury), who doesn't want him either, can't ignore the Council, so within 24 hours S.H.I.E.L.D. has to send someone to ask Ross for him. Sitwell offers to play a patsy who will make Ross refuse, but what they need is someone \"arrogant and abrasive, with an utter disdain for authority\": the Consultant, [Tony Stark](tony-stark), whom Coulson swears he won't call.",
      'Later, back at the diner, Coulson reports that the Abomination will stay in his cage, for now. Stark outdid himself: Ross got so angry he tried to have him thrown out of the bar, so Stark bought the place, and it is scheduled for demolition on Thursday.',
    ],
    locations: ['coulson-sitwell-diner'],
    whereabouts: {
      'emil-blonsky-abomination': [],
      hulk: [],
      'thaddeus-ross': [],
      fury: [],
      'tony-stark': [],
    },
  },
]);
