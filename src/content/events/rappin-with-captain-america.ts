// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('rappin-with-captain-america', [
  {
    id: 'captain-america-records-psas',
    date: { year: 2012, order: 35 },
    title: 'Captain America records PSAs for high school students',
    text: [
      "[Steve Rogers](steve-rogers), as Captain America and in the uniform he wore against the Chitauri, records *Rappin' with Cap*, a series of public service announcements for high school students.",
      "In front of pictures of fireworks, a burning house, a school lunch, a chalkboard and an anatomical model, he warns against illegal fireworks, reminds students to stop, drop and roll, praises a hot lunch, math and reading, and talks about puberty: \"So your body's changing. Believe me, I know how that feels.\"",
      'The series also has the Captain America Fitness Challenge for gym classes, a talk for students in detention and one about patience, which ends with him asking: "How many more of these?"',
    ],
    locations: [
      'psa-studio',
    ],
    alsoIn: ['spider-man-homecoming'],
  },
]);
