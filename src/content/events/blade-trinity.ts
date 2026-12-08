// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import { defineEvents } from '@/domain/define';

export default defineEvents('blade-trinity', [
  {
    id: 'dracula-woken-in-iraq',
    date: { year: 2004, order: 5 },
    title: "Danica Talos's vampires wake Dracula in his tomb in the Syrian Desert",
    text: [
      'In a tomb about 4,000 years old in the Syrian Desert, in Iraq, [Danica Talos](danica-talos), her brother, [Asher](asher-talos), their bodyguard, [Jarko Grimwood](jarko-grimwood), and other vampires find [Dracula](dracula) and wake him.',
    ],
    locations: [
      'dracula-tomb',
    ],
  },
  {
    id: 'blade-nightstalkers-kill-dracula',
    date: { year: 2004, order: 95 },
    title: 'Blade and the Nightstalkers kill Dracula with the Daystar virus',
    text: [
      'About six months later, in an American city the film never names, [Blade](blade-eric-brooks) stakes a man who does not turn to ash: a human familiar set up as bait, while [Danica Talos](danica-talos) films it. On television the forensic psychiatrist [Edgar Vance](edgar-vance) and the police chief, [Martin Vreede](martin-vreede), call Blade a killer, and at the Talos building [Dracula](dracula), who now goes by Drake, feeds.',
      "The FBI storms Blade's hideout: [Whistler](abraham-whistler), wounded, blows it up and dies, and Blade gives himself up. At police headquarters Vance, himself a familiar, drugs him to hand him to Danica, her brother, [Asher](asher-talos), and [Jarko Grimwood](jarko-grimwood), but [Hannibal King](hannibal-king) and [Abigail Whistler](abigail-whistler), Whistler's daughter, rescue him with her [bow](object:abigail-whistler-bow), and Blade goes back for his [sword](object:blade-sword).",
      "At the Honeycomb Hideout, a barge, Blade meets the Nightstalkers, the hunters Whistler secretly helped: the blind scientist [Sommerfield](sommerfield), who made the inhaler for his [serum](object:blade-serum) and is working on [Daystar](object:daystar), a virus that needs Dracula's blood; her daughter, [Zoe](zoe-sommerfield); and Hedges and Dex. King, who spent five years as Danica's vampire, tells him that Dracula, whom the Babylonians worshipped as Dagon, walks in the sun.",
      'Drake kills Vance and takes his shape, stabs King, and drops a baby from a roof for Blade to catch. At Biomedica Enterprises Blade and Abigail find a blood farm of homeless people kept in comas; Blade shoots Vreede and shuts the machines down.',
      "Meanwhile Drake walks into the barge wearing Whistler's face, kills Sommerfield, Hedges and Dex, and takes King and Zoe. A video Sommerfield left gives Blade enough Daystar, mixed with Drake's blood, for a single arrow.",
      "At the Talos building Abigail kills Asher and King kills Grimwood. Drake catches the Daystar arrow and drops it, and Blade drives it into him: the virus kills him, Danica and the vampires in the building, though not the whole race. Drake dies in Blade's shape, and his body turns back into his own at the FBI autopsy; in the unrated cut the body is Blade's, in a coma, and he wakes up in the morgue.",
    ],
    locations: [
      'blade-trinity-hideout',
      'talos-building',
      'blade-trinity-police-headquarters',
      'honeycomb-hideout',
      'vance-office',
      'biomedica-enterprises',
    ],
    objects: [
      { id: 'abigail-whistler-bow', at: ['blade-trinity-police-headquarters', 'talos-building'] },
      { id: 'blade-sword', at: ['blade-trinity-police-headquarters', 'talos-building'] },
    ],
    deaths: [
      'abraham-whistler',
      'edgar-vance',
      'martin-vreede',
      'sommerfield',
      { name: 'Hedges', note: 'killed by Dracula' },
      { name: 'Dex', note: 'killed by Dracula' },
      'asher-talos',
      'jarko-grimwood',
      'danica-talos',
      'dracula',
    ],
    whereabouts: {
      'blade-eric-brooks': ['blade-trinity-hideout', 'blade-trinity-police-headquarters', 'honeycomb-hideout', 'vance-office', 'honeycomb-hideout', 'biomedica-enterprises', 'honeycomb-hideout', 'talos-building'],
      'abraham-whistler': ['blade-trinity-hideout'],
      'hannibal-king': ['blade-trinity-police-headquarters', 'honeycomb-hideout', 'vance-office', 'honeycomb-hideout', 'talos-building'],
      'abigail-whistler': ['blade-trinity-police-headquarters', 'honeycomb-hideout', 'vance-office', 'honeycomb-hideout', 'biomedica-enterprises', 'honeycomb-hideout', 'talos-building'],
      dracula: ['talos-building', 'vance-office', 'talos-building', 'honeycomb-hideout', 'talos-building'],
      'danica-talos': ['talos-building', 'blade-trinity-police-headquarters', 'talos-building'],
      'asher-talos': ['talos-building', 'blade-trinity-police-headquarters', 'talos-building'],
      'jarko-grimwood': ['talos-building', 'blade-trinity-police-headquarters', 'talos-building'],
      sommerfield: ['honeycomb-hideout'],
      'zoe-sommerfield': ['honeycomb-hideout', 'talos-building'],
      'edgar-vance': ['blade-trinity-police-headquarters', 'vance-office'],
      'martin-vreede': ['blade-trinity-police-headquarters', 'biomedica-enterprises'],
    },
  },
]);
