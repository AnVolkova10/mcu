import { useCallback, useMemo } from 'react';
import { href, navigate, useRoute } from '@/app/router';
import { filtersFromQuery, filtersToQuery, type TimelineFilters } from '@/domain/filters';
import { rememberRealities, universesNow, useUniverses } from '@/shared/lib/realities';

/**
 * Timeline filters live in the URL, so every filtered view can be shared or bookmarked. An address without `u` shows
 * the realities chosen last, on any page.
 */
export function useTimelineFilters() {
  const route = useRoute();
  const universes = useUniverses(route.query);
  const filters = useMemo(() => ({ ...filtersFromQuery(route.query), universes }), [route.query, universes]);

  const setFilters = useCallback(
    (patch: Partial<TimelineFilters>) => {
      const query = new URLSearchParams(window.location.hash.split('?')[1] ?? '');
      const next = { ...filtersFromQuery(query), universes: universesNow(query), ...patch };
      if (patch.universes) rememberRealities(patch.universes);
      navigate(href('timeline', filtersToQuery(next)), { replace: true });
    },
    [],
  );

  // Clearing shows every reality again, here and on the other pages.
  const clearFilters = useCallback(() => {
    rememberRealities([]);
    navigate(href('timeline'), { replace: true });
  }, []);

  return { filters, setFilters, clearFilters };
}
