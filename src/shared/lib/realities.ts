/** The realities the visitor chose last, kept in this browser, so the choice follows them from page to page. */
import { useMemo } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getUniverse, universeList } from '@/domain/catalog';
import { universesFromQuery } from '@/domain/filters';
import type { UniverseId } from '@/domain/schema';

const isUniverse = (id: string): id is UniverseId => Boolean(getUniverse(id));
const everyReality = (): string[] => universeList.map((u) => u.id);

/** The realities there were when the choice started to be saved (8a9a3c2): an older choice was made among these. */
const FIRST_REALITIES = ['earth-616', 'earth-10005', 'earth-92131', 'earth-62533', 'earth-19264'];

interface RealitiesState {
  chosen: UniverseId[];
  /** The realities that existed when `chosen` was saved. One added later starts on: an old choice never hides it. */
  known: string[];
  choose: (ids: readonly string[]) => void;
}

type Saved = Pick<RealitiesState, 'chosen' | 'known'>;

export const useRealities = create<RealitiesState>()(
  persist(
    (set) => ({
      chosen: [],
      known: everyReality(),
      choose: (ids) => set({ chosen: ids.filter(isUniverse), known: everyReality() }),
    }),
    {
      name: 'mcu-realities',
      version: 1,
      partialize: (s): Saved => ({ chosen: s.chosen, known: s.known }),
      migrate: (saved, version): Saved =>
        version === 0 ? { chosen: (saved as Pick<RealitiesState, 'chosen'>).chosen ?? [], known: FIRST_REALITIES } : (saved as Saved),
    },
  ),
);

/** The saved choice, plus every reality added after it was made. An empty choice means all of them. */
function shown(chosen: readonly UniverseId[], known: readonly string[]): UniverseId[] {
  if (!chosen.length) return [];
  return [...chosen.filter(isUniverse), ...everyReality().filter((id) => !known.includes(id)).filter(isUniverse)];
}

/**
 * The realities a page shows. An address that names them (`u`) wins, so a shared link opens what it says; otherwise
 * the page shows the ones chosen last, on whatever page, so hiding a reality once hides it everywhere.
 */
export function useUniverses(query: URLSearchParams): UniverseId[] {
  const chosen = useRealities((s) => s.chosen);
  const known = useRealities((s) => s.known);
  return useMemo(() => (query.has('u') ? universesFromQuery(query) : shown(chosen, known)), [query, chosen, known]);
}

/** The realities a page shows right now, outside React: for handlers that read the address themselves. */
export const universesNow = (query: URLSearchParams): UniverseId[] => {
  const { chosen, known } = useRealities.getState();
  return query.has('u') ? universesFromQuery(query) : shown(chosen, known);
};

/** Remembers a choice for every page and returns it as the value of `u`. */
export function rememberRealities(next: readonly string[]): string | undefined {
  useRealities.getState().choose(next);
  return next.length ? next.join(',') : undefined;
}

/** Turns one reality on or off, remembers the result for every page, and returns it as the value of `u`. */
export const toggleReality = (universes: readonly string[], id: UniverseId) =>
  rememberRealities(universes.includes(id) ? universes.filter((u) => u !== id) : [...universes, id]);
