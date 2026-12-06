// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('legion-s1', [
  {
    id: 'david-escapes-clockworks',
    date: { year: 1986, order: 10, approx: true },
    segment: 'E1–E4',
    branch: 'legion-original',
    title: 'David Haller escapes Clockworks and joins the mutants of Summerland',
    text: [
      "[David Haller](david-haller) has spent six years at Clockworks, diagnosed with schizophrenia, and falls in love with a new patient, [Syd Barrett](syd-barrett), who swaps bodies with anyone she touches. On the day she is discharged he kisses her; Syd, in David's body, unleashes his power, and his friend [Lenny Busker](lenny-busker) ends up inside a wall.",
      'On Halloween Division 3 captures David, and [Clark](clark-debussy) interrogates him. The mutants of [Melanie Bird](melanie-bird) rescue him and take him to Summerland, where [Ptonomy](ptonomy-wallace) and [Cary](cary-loudermilk) find that what he has is power, not schizophrenia. Division 3 takes his sister, [Amy](amy-haller).',
      'On the astral plane David meets [Oliver](oliver-bird), Melanie\'s husband, lost there for twenty years. [Walter](walter-the-eye), "the Eye", sets a trap disguised as David\'s old psychiatrist, and [Kerry](kerry-loudermilk) is wounded.',
    ],
    locations: ['clockworks-psychiatric-hospital', 'division-3-headquarters', 'summerland', 'astral-plane'],
    deaths: ['lenny-busker', { name: 'Division 3 soldiers', note: 'in the rescue' }],
    whereabouts: {
      'lenny-busker': ['clockworks-psychiatric-hospital'],
      'clark-debussy': ['division-3-headquarters'],
      'melanie-bird': ['clockworks-psychiatric-hospital', 'division-3-headquarters', 'summerland'],
      'ptonomy-wallace': ['clockworks-psychiatric-hospital', 'division-3-headquarters', 'summerland'],
      'cary-loudermilk': ['summerland'],
      'amy-haller': ['clockworks-psychiatric-hospital', 'division-3-headquarters'],
      'oliver-bird': ['astral-plane', 'summerland'],
      'walter-the-eye': ['division-3-headquarters', 'clockworks-psychiatric-hospital'],
      'kerry-loudermilk': ['clockworks-psychiatric-hospital', 'division-3-headquarters', 'summerland'],
    },
  },
  {
    id: 'shadow-king-leaves-david',
    date: { year: 1986, order: 20, approx: true },
    segment: 'E5–E8',
    branch: 'legion-original',
    title: 'Summerland drives the Shadow King out of David',
    text: [
      "The thing that lives in [David](david-haller) takes over his body and kills the agents holding [Amy](amy-haller). It traps the group in a fake Clockworks on the astral plane, run by \"Dr. Lenny Busker\", while time freezes in David's childhood home.",
      "[Oliver](oliver-bird) and [Cary](cary-loudermilk) get them out, and the parasite, wearing Lenny's face, kills [Walter](walter-the-eye). Cary gives it a name: [Amahl Farouk](shadow-king-amahl-farouk), the Shadow King, who has lived off David since he was a baby, disguised as his dog King and as the Devil with the Yellow Eyes.",
      "In a truce with [Clark](clark-debussy), Cary's machine pulls him out. Farouk jumps from David to [Syd](syd-barrett), from Syd to [Kerry](kerry-loudermilk) and from Kerry to Oliver, and heads south with \"Lenny\" to find [his body](object:farouks-body). That night an orb takes David away; inside it, a Syd from the future, older and unable to speak, draws for him what she needs: that he help Farouk find his body.",
    ],
    cast: ['melanie-bird', 'ptonomy-wallace'],
    locations: ['haller-house', 'division-3-headquarters', 'astral-plane', 'summerland'],
    objects: [{ id: 'farouks-body', at: [] }],
    deaths: ['walter-the-eye', { name: 'Division 3 agents' }],
    alsoIn: ['legion-s2'],
    whereabouts: {
      'amy-haller': ['haller-house', 'astral-plane', 'summerland'],
      'oliver-bird': ['astral-plane', 'haller-house', 'summerland'],
      'cary-loudermilk': ['summerland', 'haller-house', 'astral-plane'],
      'walter-the-eye': ['haller-house', 'astral-plane'],
      'clark-debussy': ['division-3-headquarters', 'summerland'],
      'kerry-loudermilk': ['summerland', 'haller-house', 'astral-plane'],
    },
  },
]);
