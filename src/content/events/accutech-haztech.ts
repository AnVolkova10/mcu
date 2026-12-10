// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('accutech-haztech', [
  {
    id: 'haztech-prototype-arm',
    date: { year: 2010, order: 5 },
    title: 'AccuTech shows a prototype arm of the HazTech Exoskeleton',
    text: [
      'In a video for the Stark Expo 2010, AccuTech, a research and development subsidiary of Stark Industries, introduces its CEO, Charles Healey, and its newest product, the [HazTech Exoskeleton](object:haztech-exoskeleton).',
      "In the AccuTech lab, the prototype arm is fitted on a young man and shown in action, and the video loads the data of Iron Man's Mark IV armor. The head of research and development, Klaus Haas, explains how it can be used in rehabilitation, and the full exoskeleton is to be unveiled at the Expo.",
    ],
    locations: [
      'accutech-lab',
    ],
    objects: [
      { id: 'haztech-exoskeleton', at: ['accutech-lab'] },
    ],
  },
]);
