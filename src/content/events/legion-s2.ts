// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('legion-s2', [
  {
    id: 'david-returns-from-the-orb',
    date: { year: 1987, order: 10, approx: true },
    segment: 'E1–E4',
    branch: 'legion-original',
    title: 'David returns from a year in the orb and helps the Shadow King',
    text: [
      "After 362 days, which to him are a few hours, [David](david-haller) turns up in a nightclub. Summerland has joined the Division 3 of [Admiral Fukyama](admiral-fukyama), who speaks through his androids, the Vermillion, and together they hunt [Farouk](shadow-king-amahl-farouk), who travels the world in [Oliver](oliver-bird)'s body looking for his own. Meanwhile a psychic plague, the Catalyst, freezes people inside their minds.",
      'David makes a pact with Farouk and visits the [Syd](syd-barrett) of the future in her own time: there, she tells him, about a week from now he kills Farouk in the desert and goes on to end the world. The last monk of the Mi-Go order, which hid [Farouk\'s body](object:farouks-body), throws himself off the roof of the headquarters to keep the secret, and the frozen people wake up.',
    ],
    cast: ['lenny-busker', 'melanie-bird', 'ptonomy-wallace', 'cary-loudermilk', 'kerry-loudermilk', 'clark-debussy'],
    locations: ['division-3-headquarters'],
    objects: [
      { id: 'farouks-body', at: [] },
      'fukyama-basket',
    ],
    deaths: [{ name: 'Division 3 soldiers', note: "eleven, in Farouk's attack" }, { name: 'The last Mi-Go monk' }],
  },
  {
    id: 'david-kills-the-shadow-king',
    date: { year: 1987, order: 15, approx: true },
    segment: 'E2–E11',
    branch: 'world-killer-future',
    title: 'David kills the Shadow King and becomes the world killer',
    text: [
      'In the future that [Syd](syd-barrett) comes from, [David](david-haller) kills [Farouk](shadow-king-amahl-farouk) in the desert about a week after he first visits her there ("You bashed his brains in") and becomes Legion, the world killer.',
    ],
    locations: ['le-desole'],
    deaths: ['shadow-king-amahl-farouk'],
  },
  {
    id: 'farouk-remakes-amy-as-lenny',
    date: { year: 1987, order: 20, approx: true },
    segment: 'E5–E7',
    branch: 'legion-original',
    title: 'The Shadow King turns Amy Haller into a new body for Lenny',
    text: [
      "[Oliver](oliver-bird) and [Farouk](shadow-king-amahl-farouk) dig up [Lenny](lenny-busker)'s corpse in the desert. With a device of Division 3 they turn [Amy](amy-haller) into a new body for Lenny, who keeps Amy's blue eyes.",
      "[David](david-haller) breaks down, and his mind runs through lives he could have had: the richest man in the world (Earth-TRN1622), a homeless man whom Kerry kills (Earth-18606), an overmedicated man in Amy's care (Earth-TRN1618), an office worker turned addict (Earth-TRN1620), a happy father (Earth-TRN1619), a physics teacher (Earth-TRN1647) and one whose hanging succeeded (Earth-TRN1621).",
      "A paranoia spreads through Division 3's headquarters, and [Ptonomy](ptonomy-wallace)'s body dies; his mind lives on in [Admiral Fukyama](admiral-fukyama)'s mainframe.",
    ],
    cast: ['syd-barrett', 'melanie-bird', 'clark-debussy'],
    locations: ['division-3-headquarters'],
    deaths: ['amy-haller'],
  },
  {
    id: 'farouk-regains-his-body',
    date: { year: 1987, order: 30, approx: true },
    segment: 'E8–E11',
    branch: 'legion-original',
    title: 'Farouk regains his body and David turns against Division 3',
    text: [
      '[Ptonomy](ptonomy-wallace) finds the hiding place: Le Désolé, "this no place", where time and space shift. [Farouk](shadow-king-amahl-farouk) reaches the monastery first and, through [Melanie](melanie-bird), takes back [his body](object:farouks-body). [Kerry](kerry-loudermilk) kills the Minotaur born of Melanie\'s mind, and [Oliver](oliver-bird) survives David\'s torture.',
      'On the hill, [David](david-haller) defeats Farouk. [Syd](syd-barrett), convinced that David is the one who ends the world, stops him at gunpoint; [Lenny](lenny-busker) deflects the bullet, and David erases Syd\'s memory and sleeps with her.',
      "At what was meant to be Farouk's trial, Division 3 locks up David instead. Syd accuses him, and David escapes with Lenny.",
    ],
    cast: ['cary-loudermilk', 'clark-debussy', 'admiral-fukyama'],
    locations: ['le-desole', 'division-3-headquarters'],
    objects: [{ id: 'farouks-body', at: ['le-desole'] }],
    whereabouts: {
      'ptonomy-wallace': ['division-3-headquarters'],
      'oliver-bird': ['le-desole'],
    },
  },
  {
    id: 'oliver-and-melanie-in-the-cube',
    date: { year: 1990, order: 10, approx: true },
    segment: 'E11',
    branch: 'legion-original',
    title: 'Oliver and Melanie live on in the ice cube',
    text: [
      'Three years later, [Oliver](oliver-bird) and [Melanie](melanie-bird) live together in the ice cube on the astral plane, their bodies hidden away, and wonder whether the world has ended.',
    ],
    locations: ['astral-plane'],
  },
]);
