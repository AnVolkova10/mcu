import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ChevronDown } from 'lucide-react';
import { archive } from '@/content';
import { universeList } from '@/domain/catalog';
import type { UniverseId } from '@/domain/schema';
import { cn } from '@/shared/lib/cn';
import { FilterButton } from '@/shared/ui/FilterButton';

interface UniverseTogglesProps {
  selected: readonly string[];
  onToggle: (id: UniverseId) => void;
  className?: string;
  /** Be as wide as the buttons and shrink when there is no room, for bars that take the width of what they hold (the map's). */
  fit?: boolean;
}

/** Realities from the most events to the fewest: the big ones stay in sight, the small ones go to the menu first. */
const ordered = universeList
  .map((universe, index) => ({ universe, index, count: archive.events.filter((e) => e.universe.id === universe.id).length }))
  .sort((a, b) => b.count - a.count || a.index - b.index);

/** `gap-1.5`, between buttons. */
const GAP = 6;
/** Width the menu needs, to open it towards the side with room. */
const MENU_WIDTH = 240;

const nothing = () => undefined;

/** Tailwind's `sm`: from here up the row folds what does not fit into a menu; below it, on phones, it scrolls sideways. */
const WIDE = '(min-width: 40rem)';
const onWidthChange = (notify: () => void) => {
  const query = window.matchMedia(WIDE);
  query.addEventListener('change', notify);
  return () => query.removeEventListener('change', notify);
};
const isWide = () => window.matchMedia(WIDE).matches;

/**
 * One toggle per reality, each with its identity color and name (never color alone), always in a single row, in order
 * of events. On wider screens the ones that fit stay in sight and the rest wait in a menu at the end of the row; on
 * phones the whole row scrolls sideways.
 */
export function UniverseToggles({ selected, onToggle, className, fit }: UniverseTogglesProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(ordered.length);
  const [full, setFull] = useState<number>();
  const [open, setOpen] = useState(false);
  const [openLeft, setOpenLeft] = useState(false);

  // The row measures every button once, hidden, and keeps as many as its own width allows. That width never depends
  // on how many are showing (the page gives it, or `fit` asks for all of them), so the row can grow back.
  useLayoutEffect(() => {
    const root = rootRef.current;
    const measure = measureRef.current;
    if (!root || !measure) return;
    let live = true;
    const layout = () => {
      if (!live) return;
      const widths = [...measure.children].map((child) => (child as HTMLElement).offsetWidth);
      const more = widths.pop() ?? 0;
      const all = widths.reduce((sum, w) => sum + w, 0) + GAP * (widths.length - 1);
      setFull(all);
      const room = root.clientWidth;
      if (all <= room) {
        setShown(widths.length);
        return;
      }
      let used = more;
      let count = 0;
      while (count < widths.length && used + GAP + widths[count] <= room) used += GAP + widths[count++];
      setShown(count);
    };
    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(root);
    observer.observe(measure);
    void document.fonts?.ready.then(layout);
    return () => {
      live = false;
      observer.disconnect();
    };
  }, []);

  const wide = useSyncExternalStore(onWidthChange, isWide, () => true);
  const visible = wide ? ordered.slice(0, shown) : ordered;
  const hidden = wide ? ordered.slice(shown) : [];
  const hiddenOn = hidden.filter(({ universe }) => selected.includes(universe.id)).length;
  const menuOpen = open && hidden.length > 0;

  useEffect(() => {
    if (!menuOpen) return;
    const away = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', escape);
    };
  }, [menuOpen]);

  const toggleMenu = () => {
    const box = menuRef.current?.getBoundingClientRect();
    setOpenLeft(Boolean(box && box.left + MENU_WIDTH > window.innerWidth - 12));
    setOpen(!open);
  };

  return (
    <div
      ref={rootRef}
      className={cn('relative flex min-w-0 items-center gap-1.5', !wide && 'no-scrollbar overflow-x-auto', className)}
      style={fit && full ? { width: full } : undefined}
      role="group"
      aria-label="Realities"
    >
      <div aria-hidden className="pointer-events-none invisible absolute inset-0 overflow-hidden">
        <div ref={measureRef} className="flex w-max gap-1.5">
          {ordered.map(({ universe }) => (
            <FilterButton key={universe.id} color={universe.color} onClick={nothing}>
              {universe.label}
            </FilterButton>
          ))}
          <FilterButton onClick={nothing}>
            {ordered.length} more
            <ChevronDown className="size-3.5" />
            <span className="rounded-full bg-accent px-1.5 text-[10px] text-white">{ordered.length}</span>
          </FilterButton>
        </div>
      </div>

      {visible.map(({ universe, count }) => (
        <FilterButton
          key={universe.id}
          active={selected.includes(universe.id)}
          color={universe.color}
          title={`${universe.name} · ${universe.label} · ${count} events`}
          onClick={() => onToggle(universe.id)}
        >
          {universe.label}
        </FilterButton>
      ))}

      {hidden.length > 0 && (
        <div ref={menuRef} className="relative shrink-0">
          <FilterButton onClick={toggleMenu} expanded={menuOpen} title="More realities">
            {shown === 0 ? 'Realities' : `${hidden.length} more`}
            <ChevronDown className={cn('size-3.5 transition', menuOpen && 'rotate-180')} />
            {hiddenOn > 0 && <span className="rounded-full bg-accent px-1.5 text-[10px] text-white">{hiddenOn}</span>}
          </FilterButton>
          {menuOpen && (
            <div
              role="group"
              aria-label="More realities"
              className={cn(
                'absolute top-full z-40 mt-2 flex w-max min-w-52 max-w-[calc(100vw-2rem)] flex-col gap-1.5 rounded-2xl border border-line-strong bg-surface-2 p-2 shadow-2xl animate-fade-in',
                openLeft ? 'right-0' : 'left-0',
              )}
            >
              {hidden.map(({ universe, count }) => (
                <FilterButton
                  key={universe.id}
                  active={selected.includes(universe.id)}
                  color={universe.color}
                  title={`${universe.name} · ${universe.label}`}
                  onClick={() => onToggle(universe.id)}
                >
                  {universe.label}
                  <span className="ml-auto pl-4 font-medium opacity-60">{count}</span>
                </FilterButton>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
