import { Atom, BookOpen, Car, Cpu, Gem, Glasses, Plane, Rocket, Ship, Swords, type LucideIcon } from 'lucide-react';
import type { ObjectKindId } from '@/domain/schema';

const ICONS: Record<ObjectKindId, LucideIcon> = {
  weapon: Swords,
  relic: Gem,
  technology: Cpu,
  material: Atom,
  record: BookOpen,
  cosmetic: Glasses,
  'land-vehicle': Car,
  watercraft: Ship,
  aircraft: Plane,
  spacecraft: Rocket,
};

/** The line drawing of an object's kind. */
export function ObjectIcon({ kind, className }: { kind: ObjectKindId; className?: string }) {
  const Icon = ICONS[kind];
  return <Icon aria-hidden className={className} />;
}
