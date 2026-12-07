import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

export interface ViewLink {
  id: string;
  label: string;
  icon: ReactNode;
  href: string;
}

/**
 * The pill that switches between the views of a page: Earth, Cosmos and Multiverse on the map; Items, Vehicles and
 * Infinity Stones in Objects. Each view is a link, so the URL says which one is open. On narrow screens only the icons show,
 * unless `labels` asks to keep the names, where an icon alone would not say where it leads.
 */
export function ViewSwitch({ label, views, active, labels = false, className }: { label: string; views: ViewLink[]; active: string; labels?: boolean; className?: string }) {
  return (
    <nav aria-label={label} className={cn('flex w-fit rounded-2xl border border-line bg-bg/80 p-1 backdrop-blur-xl', className)}>
      {views.map((v) => (
        <a
          key={v.id}
          href={v.href}
          aria-current={active === v.id ? 'page' : undefined}
          aria-label={v.label}
          className={cn('inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition', active === v.id ? 'bg-ink text-bg' : 'text-ink-muted hover:text-ink')}
        >
          {v.icon}
          <span className={labels ? undefined : 'hidden sm:inline'}>{v.label}</span>
        </a>
      ))}
    </nav>
  );
}
