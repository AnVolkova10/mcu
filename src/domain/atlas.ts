/** Data for the three map views: which places are active for a date and reality, and traced journeys. */
import type { Archive, ArchiveEvent, DateGroup } from './archive';
import { getCharacter, getLocation, getObject, getStone, hasJourney, locationList, orbiterList, type CosmosNode, type Location, type Universe } from './catalog';
import { formatDate } from './dates';
import type { OrbiterLook } from './schema';

export interface MapFilters {
  /** Only this date; null shows all of history. */
  group: DateGroup | null;
  universes: readonly string[];
  /** Only what audited productions put on the map. */
  audited?: boolean;
}

export const inView = (event: ArchiveEvent, { group, universes, audited }: MapFilters) =>
  (!group || event.dateLabel === group.label) && (!universes.length || universes.includes(event.universe.id)) && (!audited || event.status === 'audited');

export interface Place {
  location: Location;
  events: ArchiveEvent[];
  /** Reality with most events here: it colors the pin. */
  universe: Universe;
}

function dominantUniverse(events: ArchiveEvent[]): Universe {
  const counts = new Map<Universe, number>();
  events.forEach((e) => counts.set(e.universe, (counts.get(e.universe) ?? 0) + 1));
  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0];
}

export function earthPlaces(archive: Archive, filters: MapFilters): Place[] {
  const places: Place[] = [];
  for (const location of locationList) {
    if (location.kind !== 'earth' || !location.coords) continue;
    const events = (archive.byLocation.get(location.id) ?? []).filter((e) => inView(e, filters));
    if (events.length) places.push({ location, events, universe: dominantUniverse(events) });
  }
  return places;
}

/** Events on every location attached to one Cosmos node, in timeline order. */
export function nodeEvents(archive: Archive, node: CosmosNode['id']): ArchiveEvent[] {
  const seen = new Set<ArchiveEvent>();
  locationList.filter((l) => l.node === node).forEach((l) => archive.byLocation.get(l.id)?.forEach((e) => seen.add(e)));
  return [...seen].sort((a, b) => a.date.year - b.date.year || a.sortKey - b.sortKey);
}

/** An event of the selected realities, at any date. */
export const inReality = (event: ArchiveEvent, universes: readonly string[], audited = false) =>
  (!universes.length || universes.includes(event.universe.id)) && (!audited || event.status === 'audited');

/** The map marks milestones, not everything that exists: a reality only shows the worlds where something happened in it. */
export const hasMilestone = (archive: Archive, node: CosmosNode['id'], universes: readonly string[], audited = false) =>
  (!universes.length && !audited) || nodeEvents(archive, node).some((e) => inReality(e, universes, audited));

/** Something going round Low Earth orbit: what floats there in its events, or a plain satellite for an event nothing names. */
export interface Orbiter {
  look: OrbiterLook | 'satellite';
  events: ArchiveEvent[];
}

/**
 * The things going round a world of orbit paths: one per entry of the orbiters catalog with events there, and a plain
 * satellite for each event no entry names, in the order of their first event.
 */
export function orbitersAt(archive: Archive, node: CosmosNode['id']): Orbiter[] {
  const here = nodeEvents(archive, node);
  const named: Orbiter[] = orbiterList.map((o) => ({ look: o.look, events: here.filter((e) => o.events.includes(e.id)) })).filter((o) => o.events.length > 0);
  const claimed = new Set(named.flatMap((o) => o.events));
  const plain: Orbiter[] = here.filter((e) => !claimed.has(e)).map((e) => ({ look: 'satellite', events: [e] }));
  return [...named, ...plain].sort((a, b) => here.indexOf(a.events[0]) - here.indexOf(b.events[0]));
}

// ── Journeys ──────────────────────────────────────────────────────────────────

export interface TraceStop {
  key: string;
  date: string;
  title: string;
  detail?: string;
  location: Location;
  eventId?: string;
}

export interface Trace {
  ref: string;
  kind: 'stone' | 'character' | 'object';
  name: string;
  color: string;
  stops: TraceStop[];
}

function stoneTrace(id: string): Trace | null {
  const stone = getStone(id);
  if (!stone) return null;
  const stops = stone.journey.flatMap((stop, i): TraceStop[] => {
    const location = getLocation(stop.location);
    return location ? [{ key: String(i), date: formatDate(stop.date), title: stop.holder, detail: stop.note, location, eventId: stop.event }] : [];
  });
  return { ref: `stone:${id}`, kind: 'stone', name: stone.name, color: stone.color, stops };
}

const eventStops = (event: ArchiveEvent, places: readonly Location[]) =>
  places.map((location, i): TraceStop => ({
    key: `${event.id}:${i}`,
    date: event.dateLabel,
    title: event.title,
    detail: event.production.shortTitle,
    location,
    eventId: event.id,
  }));

function characterTrace(archive: Archive, id: string): Trace | null {
  const character = getCharacter(id);
  if (!character) return null;
  // Only the places where the character is seen, when the event says so; otherwise every place of the event.
  const stops = (archive.byCharacter.get(id) ?? []).flatMap((event) => eventStops(event, event.characterPlaces.get(id) ?? event.locations.map((l) => l.location)));
  return { ref: `character:${id}`, kind: 'character', name: character.label, color: character.color, stops };
}

function objectTrace(archive: Archive, id: string): Trace | null {
  const object = getObject(id);
  if (!object) return null;
  // A material is everywhere at once and a cosmetic goes with whoever wears it, so neither has a journey.
  const events = hasJourney(object.kind) ? archive.byObject.get(id) ?? [] : [];
  const stops = events.flatMap((event) => eventStops(event, event.objectPlaces.get(id) ?? event.locations.map((l) => l.location)));
  return { ref: `object:${id}`, kind: 'object', name: object.name, color: object.color, stops };
}

/** `ref` looks like "stone:space", "character:thor" or "object:vibranium-ax". */
export function buildTrace(archive: Archive, ref: string | null): Trace | null {
  if (!ref) return null;
  const [kind, id] = ref.split(':');
  if (kind === 'stone') return stoneTrace(id);
  if (kind === 'character') return characterTrace(archive, id);
  if (kind === 'object') return objectTrace(archive, id);
  return null;
}
