/** The realities the visitor chose last, kept in this browser, so the choice follows them from page to page. */
import { useMemo } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getUniverse } from '@/domain/catalog';
import { universesFromQuery } from '@/domain/filters';
import type { UniverseId } from '@/domain/schema';

const isUniverse = (id: string): id is UniverseId => Boolean(getUniverse(id));

interface RealitiesState {
  chosen: UniverseId[];
  choose: (ids: readonly string[]) => void;
}

export const useRealities = create<RealitiesState>()(
  persist(
    (set) => ({
      chosen: [],
      choose: (ids) => set({ chosen: ids.filter(isUniverse) }),
    }),
    { name: 'mcu-realities', partialize: (s) => ({ chosen: s.chosen }) },
  ),
);

/**
 * The realities a page shows. An address that names them (`u`) wins, so a shared link opens what it says; otherwise
 * the page shows the ones chosen last, on whatever page, so hiding a reality once hides it everywhere.
 */
export function useUniverses(query: URLSearchParams): UniverseId[] {
  const chosen = useRealities((s) => s.chosen);
  return useMemo(() => (query.has('u') ? universesFromQuery(query) : chosen.filter(isUniverse)), [query, chosen]);
}

/** The realities a page shows right now, outside React: for handlers that read the address themselves. */
export const universesNow = (query: URLSearchParams): UniverseId[] =>
  query.has('u') ? universesFromQuery(query) : useRealities.getState().chosen.filter(isUniverse);

/** Remembers a choice for every page and returns it as the value of `u`. */
export function rememberRealities(next: readonly string[]): string | undefined {
  useRealities.getState().choose(next);
  return next.length ? next.join(',') : undefined;
}

/** Turns one reality on or off, remembers the result for every page, and returns it as the value of `u`. */
export const toggleReality = (universes: readonly string[], id: UniverseId) =>
  rememberRealities(universes.includes(id) ? universes.filter((u) => u !== id) : [...universes, id]);
