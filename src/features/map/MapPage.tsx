import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Globe2, Orbit, Sparkles } from 'lucide-react';
import { archive } from '@/content';
import { earthPlaces, inView, nodeEvents, type TraceStop } from '@/domain/atlas';
import type { DateGroup } from '@/domain/archive';
import { getCosmosNode, getLocation } from '@/domain/catalog';
import type { UniverseId } from '@/domain/schema';
import { href } from '@/app/router';
import { ErrorBoundary } from '@/shared/ui/ErrorBoundary';
import { FilterButton } from '@/shared/ui/FilterButton';
import { UniverseToggles } from '@/shared/ui/UniverseToggles';
import { cn } from '@/shared/lib/cn';
import { PlaceCard, TraceCard } from './SideCards';
import { TimeBar } from './TimeBar';
import { useMapState, type MapView } from './useMapState';

const EarthView = lazy(() => import('./earth/EarthView').then((m) => ({ default: m.EarthView })));
const CosmosView = lazy(() => import('./cosmos/CosmosView').then((m) => ({ default: m.CosmosView })));
const MultiverseView = lazy(() => import('./multiverse/MultiverseView').then((m) => ({ default: m.MultiverseView })));

const VIEWS: { id: MapView; label: string; icon: React.ReactNode }[] = [
  { id: 'earth', label: 'Earth', icon: <Globe2 className="size-4" /> },
  { id: 'cosmos', label: 'Cosmos', icon: <Orbit className="size-4" /> },
  { id: 'multiverse', label: 'Multiverse', icon: <Sparkles className="size-4" /> },
];

const STOP_MS = 2800;
/** Extra time on a stop that crosses from the globe to the Cosmos or back, while the new view loads. */
const CROSSING_MS = 1500;

/** The view that shows a stop: the globe for places on Earth, the Cosmos for the rest. */
const viewOf = (stop: TraceStop): MapView => (stop.location.kind === 'earth' ? 'earth' : 'cosmos');

export function MapPage() {
  const { view, group, universes, audited, filters, place, node, trace, update } = useMapState();
  const [stopIndex, setStopIndex] = useState(0);
  const [playingTrace, setPlayingTrace] = useState(false);

  // A new journey starts from its first stop, before anything follows the old journey's stop.
  const [journey, setJourney] = useState(trace?.ref);
  if (journey !== trace?.ref) {
    setJourney(trace?.ref);
    setStopIndex(0);
    setPlayingTrace(false);
  }

  const places = useMemo(() => earthPlaces(archive, filters), [filters]);
  const selectedPlace = place ? getLocation(place) : undefined;
  const selectedNode = node ? getCosmosNode(node) : undefined;

  const setGroup = useCallback((g: DateGroup | null) => update({ at: g?.label }), [update]);
  const selectPlace = useCallback((id: string | null) => update({ place: id ?? undefined }), [update]);
  const selectNode = useCallback((id: string | null) => update({ node: id ?? undefined }), [update]);
  const toggleAudited = () => update({ audited: audited ? undefined : '1' });
  const toggleUniverse = (id: UniverseId) => {
    const next = universes.includes(id) ? universes.filter((u) => u !== id) : [...universes, id];
    update({ u: next.length ? next.join(',') : undefined });
  };

  // Following a journey, the globe and the Cosmos take turns: the map goes to the view that shows each stop. Only a new
  // stop moves it, so the buttons above still let you look at the other view in the meantime.
  const followed = useRef('');
  useEffect(() => {
    const stop = trace?.stops[stopIndex];
    if (!trace || !stop) return;
    const key = `${trace.ref}|${stopIndex}`;
    if (followed.current === key) return;
    followed.current = key;
    if ((view === 'earth' || view === 'cosmos') && viewOf(stop) !== view) update({}, { view: viewOf(stop) });
  }, [trace, stopIndex, view, update]);

  useEffect(() => {
    if (!playingTrace || !trace) return;
    const crossing = stopIndex > 0 && viewOf(trace.stops[stopIndex]) !== viewOf(trace.stops[stopIndex - 1]);
    const timer = setTimeout(() => {
      if (stopIndex >= trace.stops.length - 1) setPlayingTrace(false);
      else setStopIndex(stopIndex + 1);
    }, STOP_MS + (crossing ? CROSSING_MS : 0));
    return () => clearTimeout(timer);
  }, [playingTrace, trace, stopIndex]);

  const eventsHere = (id: string) => (archive.byLocation.get(id) ?? []).filter((e) => inView(e, filters));

  const card = trace ? (
    <TraceCard
      trace={trace}
      stopIndex={stopIndex}
      playing={playingTrace}
      onStop={(i) => { setPlayingTrace(false); setStopIndex(i); }}
      onTogglePlay={() => {
        if (stopIndex >= trace.stops.length - 1) setStopIndex(0);
        setPlayingTrace((p) => !p);
      }}
      onClose={() => update({ trace: undefined })}
    />
  ) : view === 'earth' && selectedPlace ? (
    <PlaceCard
      kicker="Place on Earth"
      title={selectedPlace.name}
      subtitle={[selectedPlace.place, selectedPlace.country].filter(Boolean).join(', ')}
      description={selectedPlace.approximate ? 'The story only names this area, so the exact spot is unknown.' : undefined}
      events={eventsHere(selectedPlace.id)}
      onClose={() => selectPlace(null)}
    />
  ) : view === 'cosmos' && selectedNode ? (
    <PlaceCard
      kicker={selectedNode.zone.replace('-', ' ')}
      title={selectedNode.name}
      description={selectedNode.description}
      color={selectedNode.color}
      events={nodeEvents(archive, selectedNode.id).filter((e) => inView(e, filters))}
      onClose={() => selectNode(null)}
    />
  ) : null;

  return (
    <div className="relative h-[calc(100dvh-105px)] overflow-hidden bg-[#030407] sm:h-[calc(100dvh-105px-var(--spacing-footer))] lg:h-[calc(100dvh-65px-var(--spacing-footer))]">
      <ErrorBoundary key={view}>
        <Suspense fallback={<div className="grid h-full place-items-center text-sm text-ink-faint">Loading the map…</div>}>
          {view === 'earth' && <EarthView places={places} selected={place} onSelect={selectPlace} trace={trace} stopIndex={stopIndex} />}
          {view === 'cosmos' && <CosmosView filters={filters} selected={node} onSelect={selectNode} trace={trace} stopIndex={stopIndex} />}
          {view === 'multiverse' && <MultiverseView group={group} universes={universes} onPickDate={setGroup} />}
        </Suspense>
      </ErrorBoundary>

      <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-wrap items-start gap-2 p-3">
        <nav aria-label="Map views" className="pointer-events-auto flex rounded-2xl border border-line bg-bg/80 p-1 backdrop-blur-xl">
          {VIEWS.map((v) => (
            <a
              key={v.id}
              href={href('map', { at: group?.label, u: universes.length ? universes.join(',') : undefined, trace: trace?.ref, audited: audited ? '1' : undefined }, [v.id])}
              aria-current={view === v.id ? 'page' : undefined}
              className={cn('inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition', view === v.id ? 'bg-ink text-bg' : 'text-ink-muted hover:text-ink')}
            >
              {v.icon}
              <span className="hidden sm:inline">{v.label}</span>
            </a>
          ))}
        </nav>
        {!trace && (
          <div className="pointer-events-auto flex min-w-0 max-w-full items-center gap-1.5 rounded-2xl border border-line bg-bg/80 p-1 backdrop-blur-xl">
            <UniverseToggles selected={universes} onToggle={toggleUniverse} className="min-w-0" />
            {view !== 'multiverse' && (
              <>
                <span className="h-6 w-px shrink-0 bg-line" aria-hidden />
                <FilterButton active={audited} onClick={toggleAudited} title="Hide what only unaudited productions put on the map">
                  Audited only
                </FilterButton>
              </>
            )}
          </div>
        )}
      </div>

      {card && (
        <div className="pointer-events-none absolute inset-x-3 bottom-3 top-[4.6rem] z-10 flex flex-col justify-end sm:left-auto sm:top-16 sm:w-full sm:max-w-sm sm:justify-start [&>*]:max-h-[46%] sm:[&>*]:max-h-[calc(100%-6.5rem)]">
          {card}
        </div>
      )}

      {!trace && (
        <div className={cn('pointer-events-none absolute inset-x-3 bottom-3', card && 'max-sm:hidden')}>
          <TimeBar group={group} universes={universes} onChange={setGroup} />
        </div>
      )}
    </div>
  );
}
