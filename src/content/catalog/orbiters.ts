// Content of the MCU Archive. See docs/CONTENT_GUIDE.md before editing.
import type { OrbiterInput } from '@/domain/schema';

/**
 * What floats in Low Earth orbit in each event there. The Cosmos draws one thing per entry going round the paths of the
 * orbit; an event of Low Earth orbit that no entry names goes round as a plain satellite.
 */
export const orbiters: readonly OrbiterInput[] = [
  // The Skrull flagship where Talos searches Vers's memories.
  { look: 'skrull-battleship', events: ['captain-marvel.vers-captured-on-torfa'] },
  // Ronan's Accuser warships, of the Dark Aster's class, which Carol stops.
  { look: 'accuser-fleet', events: ['captain-marvel.carol-danvers-full-power'] },
  // Victor von Doom's space station, struck by the cosmic storm that gives the four their powers.
  { look: 'von-doom-station', events: ['fantastic-four-2005.cosmic-storm-hits-von-doom-station'] },
  // Galactus, a whirlpool of cosmic debris around a core of fire, and the Silver Surfer flying into him.
  { look: 'galactus-cloud', events: ['fantastic-four-rise-of-the-silver-surfer.surfer-turns-on-galactus'] },
  // Doom fires the Hulk into space, and he leaps back to Earth from asteroid to asteroid ("Hollywood Rocks").
  { look: 'hulk-on-asteroid', events: ['incredible-hulk-tas-s2.she-hulk-reunion'] },
  // Tony hides in a Stark communications satellite to reach the Mandarin ("Data In, Chaos Out").
  { look: 'iron-man-satellite', events: ['iron-man-tas-s1.hypnotized-sailors-channel-tunnel'] },
  // Dearborn's hidden station, long and covered with reflective panels as in the comic the episode adapts.
  { look: 'star-well', events: ['iron-man-tas-s2.firebrand-blacks-out-los-angeles'] },
  // Division 3's airship, after the Super Guppy: the same ship in both events, raised to low orbit to escape David.
  { look: 'airship', events: ['legion-s3.david-recruits-switch', 'legion-s3.time-eaters-break-loose'] },
  // The Endeavour, struck by the Phoenix Force.
  { look: 'burning-shuttle', events: ['x-men-dark-phoenix.jean-absorbs-cosmic-entity'] },
  // Jean carries Vuk into space and becomes a phoenix of fire.
  { look: 'fire-bird', events: ['x-men-dark-phoenix.jean-destroys-vuk'] },
  // The Starcore, the shuttle Jean shields on its way back from the Eagle 1 station.
  { look: 'starcore', events: ['x-men-tas-s3.phoenix-rises-jamaica-bay'] },
];
