/**
 * Shapes of the hand-written content in `src/content`.
 * Every reference between entities is an ID, so TypeScript flags a typo the moment it is written.
 */
import type { UniverseId, BranchId } from '@/content/catalog/universes';
import type { SeriesId } from '@/content/catalog/series';
import type { ProductionId, StudioId } from '@/content/catalog/productions';
import type { FactionId } from '@/content/catalog/factions';
import type { CharacterId } from '@/content/catalog/characters';
import type { LocationId } from '@/content/catalog/locations';
import type { CosmosNodeId } from '@/content/catalog/cosmos';
import type { StoneId } from '@/content/catalog/stones';
import type { ObjectId, ObjectKindId } from '@/content/catalog/objects';

export type { UniverseId, BranchId, SeriesId, ProductionId, StudioId, FactionId, CharacterId, LocationId, CosmosNodeId, StoneId, ObjectId, ObjectKindId };

// ─── Universes ────────────────────────────────────────────────────────────────

export interface UniverseInput {
  /** Official designation, e.g. "Earth-616". */
  name: string;
  /** Friendly name shown in the UI, e.g. "Sacred Timeline". */
  label: string;
  /** Tiny badge text, e.g. "616". */
  short: string;
  /** Identity color used for badges, map pins and multiverse strands. */
  color: string;
  description: string;
}

export interface BranchInput {
  universe: UniverseId;
  name: string;
  /** In-universe year where this branch splits from its universe. */
  divergence: number;
  /** The work itself wipes this timeline out, as when someone undoes the change that made it. */
  erased?: boolean;
  /** The branch it splits from, when it splits from another branch instead of from its universe. The validator checks it. */
  parent?: string;
  /** Number Marvel Database gives this reality, e.g. "Earth-17040" or "Earth-TRN1067". */
  designation?: string;
  description: string;
}

// ─── Productions ──────────────────────────────────────────────────────────────

export type Network =
  | 'Marvel Studios'
  | 'ABC'
  | 'Netflix'
  | 'Freeform'
  | 'Hulu'
  | 'Disney+'
  | 'Prime Video'
  | 'FX'
  | '20th Century Fox'
  | 'Fox Kids'
  | 'Syndication'
  | 'UPN'
  | 'Marvel One-Shot'
  | 'New Line Cinema'
  | 'Columbia Pictures'
  | 'Spike';

export type Phase = 'Phase 1' | 'Phase 2' | 'Phase 3' | 'Phase 4' | 'Phase 5' | 'Phase 6';

/** Who makes or releases a production, grouped as on Aaron Perris's list. */
export interface StudioInput {
  label: string;
  /** Color of the studio badge, and of every production of the studio. */
  color: string;
}

/**
 * audited: reviewed under the in-universe rules; the validator is strict with it.
 * legacy:  inherited from v1 (2021 HTML); shown as-is and only required not to break anything.
 */
export type AuditStatus = 'audited' | 'legacy';

export interface SeriesInput {
  title: string;
  /** Short label for chips, e.g. "X-Men: TAS". */
  shortTitle: string;
  network: Network;
  animated?: boolean;
  /** TMDB TV id, used only by the poster sync script. */
  tmdbId?: number;
}

export interface ProductionInput {
  kind: 'movie' | 'season' | 'special' | 'short';
  title: string;
  /** Seasons only. */
  series?: SeriesId;
  season?: number;
  /** Release year or range as printed, e.g. "2013" or "2013–2014". */
  released: string;
  network: Network;
  /** MCU phase, only for Marvel Studios / Marvel Television productions. */
  phase?: Phase;
  universe: UniverseId;
  status: AuditStatus;
  animated?: boolean;
  description?: string;
  /** TMDB movie id (movies, specials, shorts). Seasons use their series' tmdbId. */
  tmdbId?: number;
  /** Filled by `npm run posters:sync`. Path on image.tmdb.org, e.g. "/abc123.jpg". */
  poster?: string;
  /** Passed the audit of docs/AUDIT_GUIDE.md, and the validator holds it to its rules. */
  verified?: boolean;
}

// ─── Characters & factions ────────────────────────────────────────────────────

export type CharacterRole = 'hero' | 'villain' | 'anti-hero' | 'secondary' | 'civilian' | 'cosmic';
export type CharacterStatus = 'alive' | 'deceased' | 'presumably-dead' | 'variable';

export interface FactionInput {
  name: string;
}

export interface CharacterInput {
  name: string;
  /** Codename or best-known name, e.g. "Captain America". */
  alias?: string;
  /** Identity color. Text contrast is computed automatically, any hue works. */
  color: string;
  role: CharacterRole;
  status: CharacterStatus;
  factions: readonly FactionId[];
  origin?: string;
  bio: string;
  /** Notes for versions of the character in other universes. */
  variants?: Partial<Record<UniverseId, string>>;
}

/** Written by `npm run cast:sync`: someone who plays the character in one universe. */
export interface CharacterCredit {
  actor: string;
  universe: UniverseId;
  productions: readonly ProductionId[];
  /** An animated or digital role: the actor's face is not the character's. */
  voice?: boolean;
  /** Path on image.tmdb.org, e.g. "/abc123.jpg". */
  photo?: string;
}

/** Written by `npm run portraits:sync`: address of an image of the character, per universe. */
export type CharacterPortraits = Partial<Record<UniverseId, string>>;

// ─── Places ───────────────────────────────────────────────────────────────────

export type LocationKind = 'earth' | 'orbit' | 'space' | 'dimension';

export interface LocationInput {
  name: string;
  /** City or region. */
  place?: string;
  /** Country, realm or galaxy. */
  country?: string;
  kind: LocationKind;
  /** [latitude, longitude]. Required for kind "earth". */
  coords?: readonly [number, number];
  /** The story only names an area: the pin marks a zone, not an exact spot. */
  approximate?: boolean;
  /** Node of the Cosmos map. Required for every kind except "earth". */
  node?: CosmosNodeId;
}

export type CosmosZone = 'orbit' | 'realms' | 'deep-space' | 'dimensions';

/** What a door to another dimension becomes as it opens; a door without one stays the plain swirl. */
export type PortalStyle = 'nebula' | 'doors' | 'crackle' | 'flames' | 'hollow' | 'snow' | 'gate' | 'kaleidoscope';

/**
 * What a planet, moon or realm shows instead of the plain banded sphere. `shattered`, `twin-suns`, `face`, `island`,
 * `crumbling`, `throne`, `ship-graveyard`, `head-in-nebula`, `temple-ruins`, `nova-fleet` and `glowing-mud` are more than a surface:
 * D'Bari in pieces around its burning core, Elysian with its two suns and its moons, Ego, whose face turns to whoever
 * looks at it, Asgard floating with its falls and the Bifröst, Jotunheim falling to pieces, Sanctuary, Thanos's throne on
 * its rock before a nebula, Svartalfheim, the Dark World, strewn with the wrecks of the Dark Elf fleet, Knowhere, a
 * Celestial's severed head before its nebula, Morag, a chalk desert with the ruins of the temple that held the Orb,
 * Xandar, ringed by the Nova Corps' Starblasters, and Gangalor, whose mud pools glow violet (Worlds.tsx).
 */
export type PlanetStyle = 'paradise' | 'cyclones' | 'blue-area' | 'city' | 'fog-fires' | 'toxic' | 'shattered' | 'twin-suns' | 'face' | 'island' | 'crumbling' | 'throne' | 'ship-graveyard' | 'burning-forest' | 'head-in-nebula' | 'temple-ruins' | 'nova-fleet' | 'red-desert' | 'glowing-mud';

/**
 * What a station is instead of the plain ring: Asteroid M's rock, Mar-Vell's cloak, the paths of Low Earth orbit, and
 * the Guardians' ships (Ships.tsx): the Kyln's ring of cells around its watchtower, the Dark Aster with the Power Stone
 * aboard, the Milano in flight, Yondu's ship with its M-ships, and the Quadrant, a section of that ship with its windows lit.
 */
export type StationStyle = 'asteroid' | 'cloaked' | 'orbits' | 'panopticon' | 'stone-warship' | 'in-flight' | 'mothership' | 'lit-section';

/** What a nexus is instead of the plain wire crystal: the M'Kraan Crystal of the Shi'ar, with a whole galaxy inside. */
export type NexusStyle = 'mkraan';

/** A world's own look inside its family. */
export type CosmosStyle = PortalStyle | PlanetStyle | StationStyle | NexusStyle;

export interface CosmosNodeInput {
  name: string;
  zone: CosmosZone;
  /** Visual archetype for the 3D scene. */
  look: 'planet' | 'moon' | 'station' | 'realm' | 'portal' | 'nexus' | 'star';
  color: string;
  description: string;
  /** Its own look inside its family: a door's, a planet's, a station's or a nexus's. The validator checks that it belongs to the world's `look`. */
  style?: CosmosStyle;
}

/** The shape of what floats in Low Earth orbit in an event; each one is drawn in `orbiters.ts` of the Cosmos. */
export type OrbiterLook =
  | 'skrull-battleship'
  | 'accuser-fleet'
  | 'von-doom-station'
  | 'galactus-cloud'
  | 'hulk-on-asteroid'
  | 'iron-man-satellite'
  | 'star-well'
  | 'airship'
  | 'burning-shuttle'
  | 'fire-bird'
  | 'starcore';

/** One thing going round Low Earth orbit: what floats there in its events. */
export interface OrbiterInput {
  look: OrbiterLook;
  /** Full ids of its events ("production.event"). Events that share the thing, like two aboard the same ship, list it once. */
  events: readonly string[];
}

// ─── Infinity Stones ──────────────────────────────────────────────────────────

export interface StoneStopInput {
  date: EventDateInput;
  location: LocationId;
  holder: string;
  vessel?: string;
  note: string;
  /** Full event id (production.slug) where this happens, when the timeline has it. */
  event?: string;
}

export interface StoneInput {
  name: string;
  vessel: string;
  color: string;
  power: string;
  firstAppearance: string;
  status: string;
  journey: readonly StoneStopInput[];
}

// ─── Objects ──────────────────────────────────────────────────────────────────

export interface ObjectKindInput {
  label: string;
  /** Color of the underline in the text. Text contrast is computed automatically. */
  color: string;
  /** A class of vehicle, by what it is made to cross: its objects go in the Vehicles view, not in Items. */
  vehicle?: true;
}

export interface ObjectInput {
  name: string;
  kind: ObjectKindId;
  /** One or two sentences: what it is and where it ends up. */
  description: string;
}

// ─── Events ───────────────────────────────────────────────────────────────────

/**
 * In-universe date. The year (negative = BC) is what orders the whole timeline.
 * - `end`: last year of a range (e.g. 1861–1865).
 * - `approx`: shows "c." before the year.
 * - `label`: replaces the printed date, only past 10,000 years ago ("1,000,000 years ago", "Eons ago").
 * - `order`: position among events of the same year (lower first). Leave gaps: 10, 20, 30…
 */
export interface EventDateInput {
  year: number;
  end?: number;
  approx?: boolean;
  label?: string;
  order?: number;
}

export type LocationRef = LocationId | { id: LocationId; note?: string };

/** `at`: the places of the event where the object is, in story order. Empty if it is only seen or mentioned. */
export type ObjectRef = ObjectId | { id: ObjectId; at: readonly LocationId[] };

export type DeathRef =
  | CharacterId
  | { character: CharacterId; presumed?: boolean; note?: string }
  | { name: string; presumed?: boolean; note?: string };

export interface EventInput {
  /** Short slug, unique inside its production file. The full id becomes "<production>.<id>". */
  id: string;
  date: EventDateInput;
  title: string;
  /**
   * Paragraphs written in the archive markup:
   *   [Label](character-id)   link to a character
   *   [Label](stone:space)    link to an Infinity Stone
   *   [Label](object:vibranium-ax)  link to an object
   *   **bold**  *italic*  ==key item==
   */
  text: readonly string[];
  /** Episodes or part of the production this event covers, e.g. "E1–E7". */
  segment?: string;
  /** Overrides the production's universe (crossovers). */
  universe?: UniverseId;
  branch?: BranchId;
  /** Characters present but not linked in the text. */
  cast?: readonly CharacterId[];
  locations?: readonly LocationRef[];
  deaths?: readonly DeathRef[];
  stones?: readonly StoneId[];
  /** Objects not linked in the text, and where any object is in this event. */
  objects?: readonly ObjectRef[];
  /**
   * Where a character is seen in this event, when not at every place of it: their places in story order, or [] if they
   * are only named. A character left out was at every place. Their journey on the map follows this.
   */
  whereabouts?: Partial<Record<CharacterId, readonly LocationId[]>>;
  /** Other productions that also show this event. */
  alsoIn?: readonly ProductionId[];
}
