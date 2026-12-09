// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('i-want-your-cray-cray', [
  {
    id: 'trish-cray-cray-video',
    date: { year: 2005, order: 5 },
    title: 'Trish Walker releases her video for "I Want Your Cray Cray"',
    text: [
      "[Trish Walker](trish-walker), the former child star of It's Patsy, dances with her backup dancers, among them Kourtney, on a soundstage in the video for her single \"I Want Your Cray Cray\".",
      "Her mother and manager, Dorothy, also represents Kourtney, and dates the male dancer after telling him that she is Trish's sister. Soon after the video comes out, Trish checks into rehab, and more than a hundred venues sue her over her cancelled tour.",
    ],
    locations: ['cray-cray-soundstage'],
    alsoIn: ['jessica-jones-s2'],
  },
]);
