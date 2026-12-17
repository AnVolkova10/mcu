/** Where every world sits in the 3D scene. A new node only needs its zone; its seat is computed here. */
import { cosmosNodes, type CosmosNode, type Location } from '@/domain/catalog';
import { LOW_ORBIT } from './stationStyles';

export type Vec3 = [number, number, number];

/** A number from 0 to 49 of each world, so two worlds with the same look still get different surfaces. */
export const seedOf = (id: string) => [...id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % 50;

export interface Body {
  node: CosmosNode;
  position: Vec3;
  radius: number;
}

export const EARTH_RADIUS = 2.2;

/** Norse cosmology: Asgard on top, Midgard (Earth) at the middle, the underworlds below. */
const REALMS: Record<string, Vec3> = {
  asgard: [0, 17, 0],
  vanaheim: [-8, 12, 3],
  alfheim: [8, 12, -3],
  jotunheim: [-12.5, 3.5, -4],
  nidavellir: [12.5, 3.5, 4],
  svartalfheim: [-8.5, -7.5, 3],
  muspelheim: [8.5, -8.5, -3],
  niflheim: [0, -15, 2],
};

const ORBITS: Record<string, [angle: number, radius: number]> = {
  'mar-vell-lab': [2.5, 4.2],
  'asteroid-m': [4.1, 4.9],
  'saber-station': [5.6, 5.6],
  moon: [3.3, 8],
  sun: [5.13, 22],
};

/** Bodies of the orbit zone bigger than a station or the Moon. The Sun outgrows every world of deep space (2.8 at most). */
const ORBIT_SIZES: Record<string, number> = { sun: 3.2 };

/**
 * Worlds of one family sit side by side, in this order; a world not listed goes after the others, in catalog order. Chosen by eye.
 * Deep space: the Kree, the Skrulls, the Shi'ar and the Phoenix, Elysian, then the worlds of the films, with Ego among the
 * Guardians' (it is also their planet in Vol. 2). In the zone view a world's label covers part of the world behind it: Ego
 * before Elysian hid a sun, and Ego after it lost half its face, so Xandar goes behind Elysian. The Guardians' ships sit by
 * the worlds of their film: the Kyln after Xandar, the Milano and Yondu's ship after Knowhere, and Ronan's Dark Aster
 * before Sanctuary, where he takes Thanos's orders. I Am Groot's worlds come after Vol. 2's: the Quadrant, then the planet
 * of the Grunds and Gangalor.
 * Dimensions: the very small, other universes and hidden cities, the Beyonder's Battleworld, the mind, and time.
 * Another Earth is not a world of the Cosmos: it is a branch of the Multiverse, and its places go on the globe.
 */
const ORDER: Partial<Record<CosmosNode['zone'], readonly string[]>> = {
  'deep-space': ['hala', 'torfa', 'skrull-homeworld', 'shiar-empire', 'd-bari', 'elysian', 'xandar', 'kyln', 'ego', 'knowhere', 'milano', 'eclector', 'morag', 'sovereign', 'contraxia', 'quadrant', 'grunds-planet', 'gangalor', 'sakaar', 'statesman', 'dark-aster', 'sanctuary', 'titan', 'vormir', 'maveth'],
  dimensions: ['quantum-realm', 'negative-zone', 'polemachus', 'kun-lun', 'ta-lo', 'mojoverse', 'battleworld', 'interdimensional-limbo', 'dark-dimension', 'astral-plane', 'time-between-time', 'tva'],
};

const rank = (node: CosmosNode) => {
  const at = ORDER[node.zone]?.indexOf(node.id) ?? -1;
  return at < 0 ? Infinity : at;
};

function hashRadius(id: string, min: number, max: number) {
  const h = [...id].reduce((sum, c) => sum + c.charCodeAt(0), 0);
  return min + ((h * 37) % 100) / 100 * (max - min);
}

/**
 * Deep space is one long spiral arm, r = start + growth·θ, that starts in front of the galaxy's middle, a little to the
 * right (`from`, the angle of its first world), and winds back around it. The worlds sit along it in ORDER, one every
 * `spacing` of arm, so a family stays side by side; at the back, where the camera sees things smaller, a world takes up
 * to `back` more arm. The arm is stretched `stretch` times across the screen, and every other world rises `lift` above
 * the plane while the rest sink as far below it. The numbers were searched against the real labels of every stage up to
 * the second season of I Am Groot (29 worlds) at seven window sizes: no label covers another, and every world stays clear
 * of the filters, the time bar and the zone list. A new world lengthens the arm and moves every world after it in ORDER
 * one seat along, and a label grows when its world gets its first events, so each production that adds a world, or
 * events to a deep-space world, means measuring the zone view again.
 */
const SPIRAL = { start: 34.6, growth: 5.3, spacing: 21.4, back: 0.82, stretch: 1.14, lift: 1.25, from: 1.45 };

/** Where the world at this place of the deep-space order sits on the spiral. */
function spiralSeat(index: number): Vec3 {
  // Walks the arm in small steps until it has covered this world's share of it.
  const arc = index * SPIRAL.spacing;
  let theta = 0;
  let walked = 0;
  while (walked < arc) {
    const r = SPIRAL.start + SPIRAL.growth * theta;
    walked += (Math.hypot(r, SPIRAL.growth) * 0.01) / (1 + SPIRAL.back * Math.max(0, -Math.sin(SPIRAL.from - theta)));
    theta += 0.01;
  }
  const r = SPIRAL.start + SPIRAL.growth * theta;
  const angle = SPIRAL.from - theta;
  return [Math.cos(angle) * r * SPIRAL.stretch, index % 2 ? SPIRAL.lift : -SPIRAL.lift, Math.sin(angle) * r];
}

/** Stations of deep space, the ships among them, are big enough to show their shape from the zone's view. */
const DEEP_STATION = 1.2;

function place(node: CosmosNode, index: number, count: number): Body {
  switch (node.zone) {
    case 'orbit': {
      // Low Earth orbit is not an object on an orbit: its paths wrap the Earth, so it sits at the Earth's center, as big as its outermost path.
      if (node.style === 'orbits') return { node, position: [0, 0, 0], radius: LOW_ORBIT.outer };
      const [angle, r] = ORBITS[node.id] ?? [index * 1.3, 6.5 + index * 0.3];
      return { node, position: [Math.cos(angle) * r, 0, Math.sin(angle) * r], radius: ORBIT_SIZES[node.id] ?? (node.look === 'moon' ? 0.75 : 0.32) };
    }
    case 'realms':
      return { node, position: REALMS[node.id] ?? [0, 20 + index, 0], radius: node.id === 'asgard' ? 2 : 1.25 };
    case 'deep-space':
      return { node, position: spiralSeat(index), radius: node.look === 'station' ? DEEP_STATION : hashRadius(node.id, 1.5, 2.8) };
    case 'dimensions': {
      // An arch of doors behind the galaxy: seen from the front, none hides another.
      const angle = (count > 1 ? index / (count - 1) - 0.5 : 0) * Math.PI * 0.8;
      // Toward its ends the arch bunches up, so there neighbors step further apart in height and their labels stay clear.
      const step = (index % 2 ? 7 : -4) * (1 + 0.8 * (1 - Math.cos(angle)));
      return { node, position: [Math.sin(angle) * 88, 28 + Math.cos(angle) * 16 + step, -30 - Math.cos(angle) * 30], radius: 3 };
    }
  }
}

const allNodes = (Object.values(cosmosNodes) as CosmosNode[]).sort((a, b) => rank(a) - rank(b));
const zoneCounts = new Map<string, number>();

export const bodies: Body[] = allNodes.map((node) => {
  const index = zoneCounts.get(node.zone) ?? 0;
  zoneCounts.set(node.zone, index + 1);
  return place(node, index, allNodes.filter((n) => n.zone === node.zone).length);
});

export const bodyById = new Map(bodies.map((b) => [b.node.id as string, b]));

export const orbitRadius = ({ position: [x, , z] }: Body) => Math.hypot(x, z);

/** Earth locations all share the Earth at the center of the scene. */
export const positionOf = (location: Location): Vec3 => (location.node && bodyById.get(location.node)?.position) || [0, 0, 0];

export interface Zone {
  id: string;
  label: string;
  position: Vec3;
  target: Vec3;
}

export const ZONES = [
  // Far enough back, and aimed a little forward, that the front of the deep-space spiral stays clear of the time bar.
  { id: 'overview', label: 'Everything', position: [0, 116, 206], target: [0, 9, 8] },
  { id: 'orbit', label: 'Earth orbit', position: [0, 6, 19], target: [0, 0, 0] },
  // A little above Asgard, which stays level: from below it would show only its rock.
  { id: 'realms', label: 'The Nine Realms', position: [0, 30, 60], target: [0, 3, 0] },
  // High enough above the spiral that its back opens up, with its far end clear of the filters and its front of the time bar.
  { id: 'deep-space', label: 'Deep space', position: [0, 155, 159], target: [0, -4.5, 6] },
  { id: 'dimensions', label: 'Dimensions', position: [0, 36, 112], target: [0, 34, -40] },
] as const satisfies readonly Zone[];

export type ZoneId = (typeof ZONES)[number]['id'];
