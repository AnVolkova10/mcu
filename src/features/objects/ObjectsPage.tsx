import { useCallback, useMemo } from 'react';
import { Box, Gem, Plane } from 'lucide-react';
import { archive } from '@/content';
import { normalize, type ArchiveEvent } from '@/domain/archive';
import { getProduction, isVehicleKind, objectKindList, objectList, type ArchiveObject, type ObjectKind, type Production } from '@/domain/catalog';
import type { UniverseId } from '@/domain/schema';
import { href, navigate, useRoute, withQuery } from '@/app/router';
import { PanelLink } from '@/features/archive/PanelLink';
import { StonesView } from '@/features/stones/StonesView';
import { rememberRealities, toggleReality, useUniverses } from '@/shared/lib/realities';
import { useFitRows } from '@/shared/lib/useFitRows';
import { FilterButton } from '@/shared/ui/FilterButton';
import { PageHeader } from '@/shared/ui/PageHeader';
import { SearchBox } from '@/shared/ui/SearchBox';
import { SearchSelect, type SelectItem } from '@/shared/ui/SearchSelect';
import { UniverseToggles } from '@/shared/ui/UniverseToggles';
import { ViewSwitch, type ViewLink } from '@/shared/ui/ViewSwitch';

const ROW_HEIGHT = 58;
/** The colored line and the name of a column, above its first object. */
const HEADING_HEIGHT = 40;

/**
 * Objects has three views: the items, one column per kind; the vehicles, one column per class (land, water, air and
 * space); and the six Infinity Stones, the most special objects, with their own layout.
 */
const VIEWS: ViewLink[] = [
  { id: 'items', label: 'Items', icon: <Box className="size-4" />, href: href('objects') },
  { id: 'vehicles', label: 'Vehicles', icon: <Plane className="size-4" />, href: href('objects', {}, ['vehicles']) },
  { id: 'stones', label: 'Infinity Stones', icon: <Gem className="size-4" />, href: href('objects', {}, ['stones']) },
];

type Mode = 'items' | 'vehicles';

interface ModeCopy {
  /** The columns, one per kind. */
  kinds: ObjectKind[];
  objects: ArchiveObject[];
  /** The grid of columns: written out whole, so Tailwind finds the classes. */
  grid: string;
  kicker: string;
  title: string;
  intro: string;
  search: string;
  one: string;
  many: string;
}

const MODES: Record<Mode, ModeCopy> = {
  items: {
    kinds: objectKindList.filter((kind) => !isVehicleKind(kind.id)),
    objects: objectList.filter((o) => !isVehicleKind(o.kind)),
    grid: 'sm:grid-cols-3 lg:grid-cols-6',
    kicker: 'Things that changed history',
    title: 'Items',
    intro: 'What changes the story or passes from hand to hand, the weapons and suits you know on sight, and the looks that say who is there.',
    search: 'Search by name, kind or story…',
    one: 'item',
    many: 'items',
  },
  vehicles: {
    kinds: objectKindList.filter((kind) => isVehicleKind(kind.id)),
    objects: objectList.filter((o) => isVehicleKind(o.kind)),
    grid: 'sm:grid-cols-2 lg:grid-cols-4',
    kicker: 'Wheels, wings and starships',
    title: 'Vehicles',
    intro: 'The cars, jets and starships you know on sight, and the ships where the story happens, by land, water, air and space.',
    search: 'Search by name, class or story…',
    one: 'vehicle',
    many: 'vehicles',
  },
};

interface Entry {
  object: ArchiveObject;
  dates: string;
  events: number;
  first: number;
  productions: Production[];
  search: string;
}

function entryOf(object: ArchiveObject, events: readonly ArchiveEvent[]): Entry {
  const productions = [...new Set(events.flatMap((e) => [e.production, ...e.alsoIn]))];
  return {
    object,
    dates: [...new Set([events[0]?.dateLabel, events.at(-1)?.dateLabel])].filter(Boolean).join(' – '),
    events: events.length,
    first: events[0]?.sortKey ?? Infinity,
    productions,
    search: normalize(`${object.name} ${object.kindLabel} ${object.description} ${productions.map((p) => p.title).join(' ')}`),
  };
}

const eventsOf = (object: ArchiveObject) => archive.byObject.get(object.id) ?? [];

/**
 * With realities chosen, an object counts only its events there, so its dates and its count say what happened in
 * them, and an object that never appears in them leaves the list.
 */
function entriesIn(objects: readonly ArchiveObject[], universes: readonly string[]): Entry[] {
  if (!universes.length) return objects.map((object) => entryOf(object, eventsOf(object)));
  return objects
    .map((object) => entryOf(object, eventsOf(object).filter((e) => universes.includes(e.universe.id))))
    .filter((e) => e.events > 0);
}

const productionItemsOf = (list: readonly Entry[]): SelectItem[] =>
  [...new Set(list.flatMap((e) => e.productions))]
    .sort((a, b) => a.title.localeCompare(b.title))
    .map((p) => ({ id: p.id, label: p.title, hint: p.released, color: p.color }));

const SORTS = [
  { id: 'story', label: 'Story order' },
  { id: 'name', label: 'A–Z' },
  { id: 'events', label: 'Most events' },
];

const byName = (a: Entry, b: Entry) => a.object.name.localeCompare(b.object.name);
const comparators: Record<string, (a: Entry, b: Entry) => number> = {
  story: (a, b) => a.first - b.first || byName(a, b),
  name: byName,
  events: (a, b) => b.events - a.events || byName(a, b),
};

interface Column {
  id: string;
  label: string;
  color: string;
  entries: Entry[];
  /** What an empty column says: whether nothing matches, or there is nothing of its kind yet. */
  empty: string;
}

export function ObjectsPage() {
  const route = useRoute();
  const view = route.rest[0] === 'stones' ? 'stones' : route.rest[0] === 'vehicles' ? 'vehicles' : 'items';

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <ViewSwitch label="Objects views" views={VIEWS} active={view} labels className="mt-5" />
      {view === 'stones' ? <StonesView /> : <ObjectIndex key={view} mode={view} />}
    </div>
  );
}

/** The items or the vehicles, one column per kind. */
function ObjectIndex({ mode }: { mode: Mode }) {
  const route = useRoute();
  const index = useFitRows<HTMLDivElement>(ROW_HEIGHT, 0, Infinity, HEADING_HEIGHT);
  const q = route.query.get('q') ?? '';
  const universes: string[] = useUniverses(route.query);
  const production = getProduction(route.query.get('production'))?.id;
  const sort = route.query.get('sort') ?? 'story';
  const copy = MODES[mode];

  const update = useCallback(
    (changes: Record<string, string | undefined>) => navigate(withQuery(route, changes), { replace: true }),
    [route],
  );
  const onSearch = useCallback((value: string) => update({ q: value || undefined }), [update]);
  const toggleUniverse = (id: UniverseId) => update({ u: toggleReality(universes, id) });

  const scoped = useMemo(() => entriesIn(copy.objects, universes), [copy, universes]);
  const productionItems = useMemo(() => productionItemsOf(scoped), [scoped]);
  const columns = useMemo((): Column[] => {
    const term = normalize(q.trim());
    const visible = scoped
      .filter((e) => (!term || e.search.includes(term)) && (!production || e.productions.some((p) => p.id === production)))
      .sort(comparators[sort] ?? comparators.story);
    return copy.kinds.map((kind) => ({
      id: kind.id,
      label: kind.label,
      color: kind.color,
      entries: visible.filter((e) => e.object.kind === kind.id),
      empty: copy.objects.some((o) => o.kind === kind.id) ? 'No matches' : 'Nothing yet',
    }));
  }, [copy, scoped, q, production, sort]);
  const count = columns.reduce((n, c) => n + c.entries.length, 0);

  return (
    <>
      <PageHeader kicker={copy.kicker} title={copy.title}>
        {copy.intro}
      </PageHeader>

      <div className="sticky top-[104px] z-30 -mx-4 mt-4 space-y-2 border-b border-line/70 bg-bg/85 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:top-16">
        <div className="flex flex-wrap items-center gap-2">
          <SearchBox value={q} onChange={onSearch} placeholder={copy.search} label={`Search ${copy.many}`} className="lg:max-w-72" />
          <UniverseToggles selected={universes} onToggle={toggleUniverse} className="order-last w-full lg:order-none lg:w-auto lg:flex-1" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
            {SORTS.map((s) => (
              <FilterButton key={s.id} active={sort === s.id} onClick={() => update({ sort: s.id === 'story' ? undefined : s.id })}>{s.label}</FilterButton>
            ))}
          </div>
          <div className="ml-auto w-full sm:w-64">
            <SearchSelect label="Movie or series" hideLabel placeholder="Any movie or series" items={productionItems} value={production} onChange={(id) => update({ production: id })} />
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs text-ink-faint">{count} {count === 1 ? copy.one : copy.many}</p>

      <div ref={index} className="mt-3">
        {count === 0 ? (
          <div className="rounded-3xl border border-dashed border-line p-12 text-center">
            {mode === 'vehicles' ? <Plane className="mx-auto size-10 text-ink-faint" /> : <Box className="mx-auto size-10 text-ink-faint" />}
            <p className="mt-4 text-ink-muted">No {copy.many} match these filters.</p>
            <a href={href('objects', {}, mode === 'vehicles' ? ['vehicles'] : [])} onClick={() => rememberRealities([])} className="mt-4 inline-block text-sm font-semibold text-accent-strong hover:underline">Clear filters</a>
          </div>
        ) : (
          <div className={`grid gap-x-6 gap-y-6 ${copy.grid}`}>
            {columns.map((column) => (
              <section key={column.id} className={column.entries.length ? 'min-w-0' : 'min-w-0 max-lg:hidden'} style={{ borderTop: `2px solid ${column.color}` }}>
                <h2 className="mb-1 mt-2.5 flex h-6 items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink-muted">
                  {column.label} <span className="text-ink-faint">{column.entries.length}</span>
                </h2>
                {column.entries.length === 0 && <p className="py-1.5 text-xs text-ink-faint">{column.empty}</p>}
                <ul>
                  {column.entries.map(({ object, dates, events }) => (
                    <li key={object.id} className="lg:h-[var(--row)]">
                      <PanelLink panel={{ kind: 'object', id: object.id }} className="group block py-1.5" title={object.name}>
                        <span className="block truncate text-sm font-bold leading-7 text-ink">
                          <span className="underline decoration-2 underline-offset-[5px] group-hover:decoration-[3px]" style={{ textDecorationColor: object.color }}>{object.name}</span>
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-ink-faint transition group-hover:text-ink-muted">
                          {[dates, `${events} ${events === 1 ? 'event' : 'events'}`].filter(Boolean).join(' · ')}
                        </span>
                      </PanelLink>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
