// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('madame-web-2024', [
  {
    id: 'ezekiel-sims-steals-amazon-spider',
    date: { year: 1973, order: 80 },
    title: 'Ezekiel Sims steals the spider and leaves Constance Webb to die',
    text: [
      'In the Peruvian Amazon, a pregnant [Constance Webb](constance-webb) searches for a spider whose venom could cure hundreds of diseases, guarded by [Ezekiel Sims](ezekiel-sims), a man she hired for protection. When she finds it, Ezekiel shoots her and runs off with it.',
      '[Santiago](santiago) and Las Arañas, the spider people of the forest that Constance took for a legend, have a spider bite her to save her and her baby. Constance dies after giving birth to a girl, [Cassandra](madame-web).',
    ],
    locations: [
      'las-aranas-jungle',
    ],
    deaths: [
      'constance-webb',
    ],
  },
  {
    id: 'cassie-webb-saves-three-girls',
    date: { year: 2003, order: 10 },
    title: 'Cassie Webb sees the future and saves three girls from Ezekiel',
    text: [
      'Thirty years later, [Cassandra Webb](madame-web), Cassie, is a New York paramedic who grew up in foster care. On a rescue on a bridge she falls into the river with a car and is dead for three minutes, until her partner, [Ben Parker](ben-parker), brings her back. From then on she lives some moments twice.',
      "Called to the old Pepsi-Cola bottling plant by the docks, where people are trapped among stored fireworks, she sees her colleague [O'Neil](o-neil) die in a crash before it happens, and cannot stop it: he dies on the way back.",
      "[Ezekiel Sims](ezekiel-sims), who got powers from the spider and has long dreamed that three women will kill him, poisons an NSA agent for her password. With [Amaria](amaria) watching the agency's cameras, he finds them as teenagers: [Julia Cornwall](julia-cornwall), [Mattie Franklin](mattie-franklin) and [Anya Corazón](anya-corazon).",
      "On her way to O'Neil's funeral, at Grand Central, Cassie foresees Ezekiel, in a spider [suit](object:ezekiel-suit), killing the three girls on a train, and gets them off it. He attacks the police there, and the news names her as the girls' kidnapper. She steals a taxi, hides them in a forest outside the city and, at home, finds in her mother's notes who Ezekiel is.",
      'The girls slip off to the 4 Star Diner on Route 206, in Church Hill, New Jersey, where Ezekiel finds them through a police call. Cassie rams him with the taxi and takes them back to Queens. Before flying to Peru she leaves them with Ben at the house of his pregnant sister-in-law, [Mary Parker](mary-parker), where Ben is staying while her husband, Richard, is away.',
    ],
    locations: [
      'robert-f-kennedy-bridge',
      'cassie-webb-apartment',
      'pepsi-cola-bottling-plant',
      'grand-central-terminal',
      'four-star-diner',
      'mary-and-richard-parker-house',
    ],
    objects: [
      { id: 'ezekiel-suit', at: ['grand-central-terminal', 'four-star-diner'] },
    ],
    deaths: [
      'o-neil',
    ],
    whereabouts: {
      'ben-parker': ['robert-f-kennedy-bridge', 'pepsi-cola-bottling-plant', 'mary-and-richard-parker-house'],
      'o-neil': ['pepsi-cola-bottling-plant'],
      'ezekiel-sims': ['grand-central-terminal', 'four-star-diner'],
      amaria: [],
      'julia-cornwall': ['grand-central-terminal', 'four-star-diner', 'mary-and-richard-parker-house'],
      'mattie-franklin': ['grand-central-terminal', 'four-star-diner', 'mary-and-richard-parker-house'],
      'anya-corazon': ['grand-central-terminal', 'four-star-diner', 'mary-and-richard-parker-house'],
      'mary-parker': ['mary-and-richard-parker-house'],
    },
  },
  {
    id: 'cassie-meets-las-aranas',
    date: { year: 2003, order: 20 },
    title: 'Cassie meets Las Arañas in the Amazon',
    text: [
      '[Cassie](madame-web) flies to Peru and, deep in the forest, finds [Santiago](santiago), who promised her mother he would be there when she came back looking for answers. He shows her where Constance died and Cassie was born, and tells her that Ezekiel used her mother to find Las Arañas and has been running from his fate ever since he stole the spider.',
      "In a ritual Cassie leaves her body and sees her mother, [Constance](constance-webb), in her last months. She learns that Constance went to the Amazon to cure her: before she was born, Cassie had been diagnosed with myasthenia gravis, and the spider's bite healed her. Santiago tells her that when she takes on the responsibility, great power will come.",
    ],
    locations: [
      'las-aranas-jungle',
    ],
    whereabouts: {
      'constance-webb': [],
    },
  },
  {
    id: 'cassie-defeats-ezekiel',
    date: { year: 2003, order: 30 },
    title: 'Cassie stops Ezekiel, and Peter Parker is born',
    text: [
      "Four weeks early, [Mary](mary-parker) goes into labor, and [Ben](ben-parker) drives her, [Julia](julia-cornwall), [Mattie](mattie-franklin) and [Anya](anya-corazon) toward St. Timothy's hospital. [Amaria](amaria) picks up the call and [Ezekiel](ezekiel-sims) chases them; [Cassie](madame-web), back from Peru, gets the girls into an ambulance and draws him off, so Ben and Mary reach the hospital.",
      "Cassie lures Ezekiel, in his [suit](object:ezekiel-suit), to the condemned Pepsi-Cola bottling plant by the docks, still full of fireworks, where she and the girls set traps for him, and calls in a medical helicopter, which he destroys. Seeing ahead, she guides the girls out of his reach and brings the plant's Pepsi sign down on him. Ezekiel is crushed, but a firework hits Cassie in the face, and the girls bring her back.",
      "At St. Timothy's, Mary gives birth to her son, [Peter](spider-man), with Ben beside her. Cassie wakes up blind and unable to walk, yet sees the future more clearly than ever. Later, in a new apartment, she tells Julia, Mattie and Anya that she sees them standing up for what they believe.",
    ],
    locations: [
      'mary-and-richard-parker-house',
      'pepsi-cola-bottling-plant',
      'st-timothys-hospital',
    ],
    objects: [
      { id: 'ezekiel-suit', at: ['pepsi-cola-bottling-plant'] },
    ],
    deaths: [
      'ezekiel-sims',
    ],
    whereabouts: {
      'madame-web': ['pepsi-cola-bottling-plant', 'st-timothys-hospital'],
      'ben-parker': ['mary-and-richard-parker-house', 'st-timothys-hospital'],
      'mary-parker': ['mary-and-richard-parker-house', 'st-timothys-hospital'],
      'ezekiel-sims': ['pepsi-cola-bottling-plant'],
      amaria: [],
      'spider-man': ['st-timothys-hospital'],
    },
  },
]);
