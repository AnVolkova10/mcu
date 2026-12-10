// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('one-shot-a-funny-thing-happened', [
  {
    id: 'coulson-gas-station-robbery',
    date: { year: 2010, order: 30 },
    title: 'Phil Coulson foils a Roxxon gas station robbery',
    text: [
      "On the drive to his new assignment in New Mexico, [Phil Coulson](coulson) stops at a Roxxon gas station and can't decide which donuts to buy. Two armed robbers come in, take his car keys and make the clerk empty the register. Coulson offers them his gun as well, slides it over, throws a bag of flour at one of them and knocks both out. He pays for his donuts and lets the clerk take the credit: she can tell the police that her Tae Bo tapes really paid off.",
    ],
    locations: ['roxxon-gas-station-new-mexico'],
  },
]);
