import { useState } from 'react';
import { archive } from '@/content';
import type { DateGroup } from '@/domain/archive';
import { href } from '@/app/router';
import { cn } from '@/shared/lib/cn';
import { PlaceCard } from '../SideCards';
import { HEIGHT, LABEL_BELOW, LABEL_LEFT, periodMarks, strands, WIDTH, xOf, type Bead, type Strand } from './strands';

interface MultiverseViewProps {
  group: DateGroup | null;
  universes: readonly string[];
  onPickDate: (group: DateGroup | null) => void;
}

interface Picked {
  strand: Strand;
  bead: Bead;
}

const beadRadius = (count: number) => 3 + Math.sqrt(count) * 1.5;

/** The Sacred Timeline and everything that splits from it, with time flowing left to right. */
export function MultiverseView({ group, universes, onPickDate }: MultiverseViewProps) {
  const [hovered, setHovered] = useState<Picked | null>(null);
  const [picked, setPicked] = useState<Picked | null>(null);
  const playhead = group ? xOf(archive.groups.indexOf(group)) : null;
  const visible = universes.length ? strands.filter((s) => universes.includes(s.universe.id)) : strands;
  const card = picked && visible.includes(picked.strand) ? picked : null;

  return (
    <div className="absolute inset-0 overflow-x-auto overflow-y-hidden bg-[radial-gradient(ellipse_at_40%_45%,#10131f_0%,#030407_75%)]">
      <div className="relative mx-auto h-full min-w-[68rem]">
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMidYMid meet" className="absolute inset-x-0 bottom-28 top-16 h-[calc(100%-11rem)] w-full" role="img" aria-label="Realities and branches of the multiverse across time">
          <defs>
            <filter id="strand-glow" x="-5%" y="-40%" width="110%" height="180%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
            <filter id="bead-glow" x="-150%" y="-150%" width="400%" height="400%">
              <feGaussianBlur stdDeviation="3.5" />
            </filter>
          </defs>

          {periodMarks.map((mark) => (
            <g key={mark.id}>
              <line x1={mark.x} x2={mark.x} y1={34} y2={HEIGHT - 14} stroke="#ffffff" strokeOpacity={0.06} />
              <text x={mark.x + 6} y={26} fill="#6c6c78" fontSize={13} fontWeight={700} letterSpacing={1.4}>{mark.label.toUpperCase()}</text>
            </g>
          ))}

          {visible.map((strand) => {
            const main = !strand.branch;
            const erased = Boolean(strand.branch?.erased);
            const strong = strand.universe.id === 'earth-616' && main;
            const color = strand.universe.color;
            return (
              <g key={strand.id}>
                <path d={strand.path} fill="none" stroke={color} strokeWidth={strong ? 15 : 10} strokeOpacity={erased ? 0.15 : 0.4} filter="url(#strand-glow)" />
                {erased ? (
                  // A timeline the story wipes out: a broken line with nothing flowing through it.
                  <path d={strand.path} fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeDasharray="5 6" strokeOpacity={0.85} className="[animation:fade-in_1.8s_ease-out_both]" />
                ) : (
                  <>
                    <path d={strand.path} fill="none" stroke={color} strokeWidth={strong ? 3.4 : main ? 2.4 : 1.8} strokeLinecap="round" pathLength={1} className="[animation:strand-draw_1.8s_ease-out_both] [stroke-dasharray:1]" />
                    <path d={strand.path} fill="none" stroke="#ffffff" strokeOpacity={0.75} strokeWidth={1.3} strokeLinecap="round" strokeDasharray="2 58" className="[animation:strand-flow_7s_linear_infinite]" />
                  </>
                )}
                {main ? (
                  <a href={href('timeline', { u: strand.universe.id })}>
                    <text x={18} y={strand.beads[0].y - 12} fill="#ececf0" fontSize={15} fontWeight={700}>{strand.universe.name}</text>
                    <text x={18} y={strand.beads[0].y + 6} fill={color} fontSize={13} fontWeight={600}>{strand.universe.label}</text>
                  </a>
                ) : (
                  <text
                    x={LABEL_LEFT.has(strand.id) ? strand.start.x - 6 : strand.stub ? strand.end.x + 8 : Math.min(strand.end.x, WIDTH - 12)}
                    y={strand.stub ? strand.end.y + 4 : LABEL_BELOW.has(strand.id) ? strand.end.y + 24 : strand.end.y - 12}
                    textAnchor={strand.stub && !LABEL_LEFT.has(strand.id) ? 'start' : 'end'}
                    fill={color}
                    fontSize={12}
                    fontWeight={600}
                  >
                    {strand.label}
                    {strand.branch?.designation && <tspan fill="#8b8b96" fontWeight={500}> · {strand.branch.designation}</tspan>}
                    {erased && <tspan fill="#8b8b96" fontWeight={500}> · erased</tspan>}
                  </text>
                )}
              </g>
            );
          })}

          {playhead !== null && (
            <g>
              <line x1={playhead} x2={playhead} y1={34} y2={HEIGHT - 14} stroke="var(--color-accent-strong)" strokeWidth={1.5} />
              <circle cx={playhead} cy={34} r={4} fill="var(--color-accent-strong)" />
            </g>
          )}

          {visible.map((strand) => (
            <g key={strand.id}>
              {strand.beads.map((bead) => {
                const active = group ? bead.group === group : true;
                const r = beadRadius(bead.events.length);
                const erased = Boolean(strand.branch?.erased);
                return (
                  <g
                    key={bead.group.key}
                    className="cursor-pointer"
                    opacity={active ? 1 : 0.28}
                    onMouseEnter={() => setHovered({ strand, bead })}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => { setPicked({ strand, bead }); onPickDate(bead.group); }}
                  >
                    <circle cx={bead.x} cy={bead.y} r={r + 3.5} fill={strand.universe.color} opacity={erased ? 0.3 : 0.65} filter="url(#bead-glow)" />
                    {/* The events of an erased timeline still happened there: hollow beads, not missing ones. */}
                    <circle cx={bead.x} cy={bead.y} r={r} fill={erased ? '#07080d' : strand.universe.color} stroke={erased ? strand.universe.color : '#ffffff'} strokeWidth={erased ? 1.5 : 0.8} />
                    <circle cx={bead.x} cy={bead.y} r={14} fill="transparent" />
                  </g>
                );
              })}
            </g>
          ))}
        </svg>

        {hovered && (
          <div
            className="pointer-events-none absolute z-10 w-72 -translate-x-1/2 rounded-xl border border-line-strong bg-surface/95 p-3 shadow-2xl backdrop-blur"
            // Kept inside the map, so a bead near the edge does not widen the page.
            style={{ left: `clamp(9.5rem, ${(hovered.bead.x / WIDTH) * 100}%, calc(100% - 9.5rem))`, top: '4.6rem' }}
          >
            <p className="text-xs font-bold text-ink">{hovered.bead.group.label} · {hovered.strand.branch?.name ?? hovered.strand.universe.name}</p>
            <ul className="mt-1 space-y-0.5 text-xs text-ink-muted">
              {hovered.bead.events.slice(0, 4).map((e) => <li key={e.id} className="truncate">{e.title}</li>)}
              {hovered.bead.events.length > 4 && <li className="text-ink-faint">+{hovered.bead.events.length - 4} more</li>}
            </ul>
          </div>
        )}
      </div>

      {card && (
        <div className={cn('pointer-events-none fixed bottom-28 right-3 top-[8.8rem] z-20 flex w-[calc(100%-1.5rem)] max-w-sm flex-col sm:bottom-[calc(7rem+var(--spacing-footer))] lg:top-[6.2rem]')}>
          <PlaceCard
            kicker={card.strand.branch ? `Branch of ${card.strand.universe.name}` : card.strand.universe.name}
            title={card.bead.group.label}
            subtitle={card.strand.branch?.name ?? card.strand.universe.label}
            description={card.strand.branch?.description}
            color={card.strand.universe.color}
            events={card.bead.events}
            onClose={() => setPicked(null)}
          />
        </div>
      )}
    </div>
  );
}
