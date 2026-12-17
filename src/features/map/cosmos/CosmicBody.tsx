import { memo, useMemo, useRef, type ReactNode } from 'react';
import { Billboard, Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { MapFilters } from '@/domain/atlas';
import type { CosmosStyle } from '@/domain/schema';
import { seedOf, type Body, type Vec3 } from './layout';
import { MKRAAN } from './nexusStyles';
import { PLANET_SHADERS } from './planetStyles';
import { PORTAL_SHADERS } from './portalStyles';
import { coronaFragment, planetFragment, portalFragment, portalVertex, sunFragment, surfaceVertex } from './shaders';
import { InFlight, LitSection, Mothership, Panopticon, StoneWarship } from './Ships';
import { Asteroid, Cloaked, LOW_ORBIT_LABEL, LowOrbit, type ShapeProps } from './Stations';
import { LOW_ORBIT } from './stationStyles';
import { Crumbling, Face, GlowingMud, HeadInNebula, Island, MKraan, NovaFleet, Shattered, ShipGraveyard, TempleRuins, ThroneRock, TwinSuns } from './Worlds';

/** A drag that begins on a world moves the camera; only a still press counts as a click. */
export const CLICK_TOLERANCE = 4;

interface CosmicBodyProps {
  body: Body;
  /** Number of visible events here; 0 fades the body when a date is selected. */
  activity: number;
  /** The map's filters, for the worlds that draw something per event, like the things of Low Earth orbit. */
  filters: MapFilters;
  filtering: boolean;
  selected: boolean;
  labelled: boolean;
  onHover: (id: string | null) => void;
  onClick: (id: string) => void;
}

/** The gap to the world is measured in pixels, so it holds at any zoom. */
export function WorldLabel({ x = 0, y, z = 0, children }: { x?: number; y: number; z?: number; children: ReactNode }) {
  return (
    <Html position={[x, y, z]} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
      <span className="absolute bottom-1.5 left-0 -translate-x-1/2 whitespace-nowrap rounded-full border border-line-strong bg-bg/90 px-2.5 py-1 text-xs font-semibold text-ink">{children}</span>
    </Html>
  );
}

/** Planets that are more than a surface draw their own shape (Worlds.tsx); any other planet is a sphere in its style. */
const PLANET_SHAPES: Partial<Record<CosmosStyle, (props: { body: Body; dim: number }) => ReactNode>> = { shattered: Shattered, 'twin-suns': TwinSuns, face: Face, island: Island, crumbling: Crumbling, throne: ThroneRock, 'ship-graveyard': ShipGraveyard, 'head-in-nebula': HeadInNebula, 'temple-ruins': TempleRuins, 'nova-fleet': NovaFleet, 'glowing-mud': GlowingMud };

function Planet({ body, dim }: { body: Body; dim: number }) {
  const Shape = body.node.style && PLANET_SHAPES[body.node.style];
  return Shape ? <Shape body={body} dim={dim} /> : <Sphere body={body} dim={dim} />;
}

function Sphere({ body, dim }: { body: Body; dim: number }) {
  const fragment = (body.node.style && PLANET_SHADERS[body.node.style]) || planetFragment;
  const shader = useMemo(
    () => ({
      uniforms: { uColor: { value: new THREE.Color(body.node.color) }, uSeed: { value: seedOf(body.node.id) }, uDim: { value: 1 }, uTime: { value: 0 } },
      vertexShader: surfaceVertex,
      fragmentShader: fragment,
    }),
    [body.node.color, body.node.id, fragment],
  );
  useFrame((_, delta) => { shader.uniforms.uTime.value += delta; });
  return (
    <mesh>
      <sphereGeometry args={[body.radius, 48, 48]} />
      <shaderMaterial args={[shader]} uniforms-uDim-value={dim} />
    </mesh>
  );
}

/** Seconds a door takes to unwind into its own look. */
const OPENING = 1.2;

function Portal({ body, dim }: { body: Body; dim: number }) {
  const fragment = (body.node.style && PORTAL_SHADERS[body.node.style]) || portalFragment;
  const shader = useMemo(
    () => ({
      uniforms: { uColor: { value: new THREE.Color(body.node.color) }, uTime: { value: 0 }, uDim: { value: 1 }, uOpen: { value: 0 } },
      vertexShader: portalVertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
    }),
    [body.node.color, fragment],
  );
  // Entering the Cosmos, every door opens after a short wait of its own, so they open in a random order, close together.
  // The wait is drawn on the first frame, not during render, and long frames count short, so loading never skips the opening.
  const opening = useRef({ wait: -1, time: 0 });
  useFrame((_, delta) => {
    const { uTime, uOpen } = shader.uniforms;
    uTime.value += delta;
    const door = opening.current;
    if (door.wait < 0) door.wait = 0.6 + Math.random() * 0.9;
    door.time += Math.min(delta, 1 / 30);
    uOpen.value = THREE.MathUtils.smoothstep(door.time, door.wait, door.wait + OPENING);
  });
  const ringColor = useMemo(() => new THREE.Color(body.node.color).multiplyScalar(2.2 * dim), [body.node.color, dim]);
  return (
    <Billboard>
      <mesh>
        <circleGeometry args={[body.radius, 64]} />
        <shaderMaterial args={[shader]} uniforms-uDim-value={dim} />
      </mesh>
      <mesh>
        <torusGeometry args={[body.radius, 0.09, 12, 96]} />
        <meshBasicMaterial color={ringColor} toneMapped={false} />
      </mesh>
    </Billboard>
  );
}

/** Nexuses with a look of their own (Worlds.tsx); any other nexus is the family's wire crystal. */
const NEXUSES: Partial<Record<CosmosStyle, (props: { body: Body; dim: number }) => ReactNode>> = { mkraan: MKraan };

function Nexus({ body, dim }: { body: Body; dim: number }) {
  const Shape = body.node.style && NEXUSES[body.node.style];
  return Shape ? <Shape body={body} dim={dim} /> : <Crystal body={body} dim={dim} />;
}

function Crystal({ body, dim }: { body: Body; dim: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  const color = useMemo(() => new THREE.Color(body.node.color).multiplyScalar(1.8 * dim), [body.node.color, dim]);
  useFrame((_, delta) => {
    if (mesh.current) mesh.current.rotation.y += delta * 0.4;
  });
  return (
    <group>
      <mesh ref={mesh}>
        <octahedronGeometry args={[body.radius, 0]} />
        <meshBasicMaterial color={color} wireframe toneMapped={false} />
      </mesh>
      <mesh scale={0.42}>
        <octahedronGeometry args={[body.radius, 0]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Stations with a look of their own; any other station is the family's ring. */
const STATIONS: Partial<Record<CosmosStyle, typeof LowOrbit>> = { asteroid: Asteroid, cloaked: Cloaked, orbits: LowOrbit, panopticon: Panopticon, 'stone-warship': StoneWarship, 'in-flight': InFlight, mothership: Mothership, 'lit-section': LitSection };

function Station({ body, dim, filters }: ShapeProps) {
  const Shape = body.node.style && STATIONS[body.node.style];
  return Shape ? <Shape body={body} dim={dim} filters={filters} /> : <RingStation body={body} dim={dim} />;
}

function RingStation({ body, dim }: { body: Body; dim: number }) {
  const group = useRef<THREE.Group>(null);
  const color = useMemo(() => new THREE.Color(body.node.color).multiplyScalar(1.8 * dim), [body.node.color, dim]);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.z += delta * 0.3;
  });
  return (
    <group ref={group} rotation={[1.1, 0.4, 0]}>
      <mesh>
        <torusGeometry args={[body.radius, body.radius * 0.16, 8, 32]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[body.radius * 0.42, 16, 16]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
    </group>
  );
}

/** How far the corona reaches, in radii of the star. */
const CORONA = 2.6;

function Star({ body, dim }: { body: Body; dim: number }) {
  const surface = useMemo(
    () => ({
      uniforms: { uColor: { value: new THREE.Color(body.node.color) }, uDim: { value: 1 }, uTime: { value: 0 } },
      vertexShader: surfaceVertex,
      fragmentShader: sunFragment,
    }),
    [body.node.color],
  );
  const corona = useMemo(
    () => ({
      uniforms: { uColor: { value: new THREE.Color(body.node.color) }, uDim: { value: 1 }, uTime: { value: 0 }, uInner: { value: 1 / CORONA } },
      vertexShader: portalVertex,
      fragmentShader: coronaFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
    [body.node.color],
  );
  useFrame((_, delta) => {
    surface.uniforms.uTime.value += delta;
    corona.uniforms.uTime.value += delta;
  });
  const size = body.radius * CORONA * 2;
  return (
    <group>
      <mesh>
        <sphereGeometry args={[body.radius, 64, 64]} />
        <shaderMaterial args={[surface]} uniforms-uDim-value={dim} />
      </mesh>
      <Billboard>
        {/* Only light: clicks go through it to the worlds behind. */}
        <mesh raycast={() => null}>
          <planeGeometry args={[size, size]} />
          <shaderMaterial args={[corona]} uniforms-uDim-value={dim} />
        </mesh>
      </Billboard>
    </group>
  );
}

/** Each family's shape. Only stations read the filters, for Low Earth orbit. */
const LOOKS: Record<Body['node']['look'], (props: ShapeProps) => ReactNode> = { planet: Planet, moon: Planet, realm: Planet, portal: Portal, nexus: Nexus, station: Station, star: Star };

/** One world: its shape, a generous hit area, the selection ring and its label. */
export const CosmicBody = memo(function CosmicBody({ body, activity, filters, filtering, selected, labelled, onHover, onClick }: CosmicBodyProps) {
  const pulse = useRef<THREE.Mesh>(null);
  const Shape = LOOKS[body.node.look];
  const dim = filtering && !activity ? 0.22 : 1;

  useFrame(({ clock }) => {
    if (!pulse.current) return;
    const t = (clock.elapsedTime % 2) / 2;
    pulse.current.scale.setScalar(1 + t * 0.9);
    (pulse.current.material as THREE.MeshBasicMaterial).opacity = Math.sin(t * Math.PI) * 0.8;
  });

  const highlight = selected || (filtering && activity > 0);
  // Low Earth orbit wraps the Earth: its label sits on its outermost path, not over the Earth. The M'Kraan Crystal stands
  // taller than its radius: its label sits on its tip.
  const wraps = body.node.style === 'orbits';
  const top = body.node.style === 'mkraan' ? MKRAAN.tip : 1;
  const label: Vec3 = wraps ? LOW_ORBIT_LABEL : [0, body.radius * top, 0];

  return (
    <group
      position={body.position}
      onPointerOver={(e) => { e.stopPropagation(); onHover(body.node.id); }}
      onPointerOut={() => onHover(null)}
      onClick={(e) => {
        e.stopPropagation();
        if (e.delta < CLICK_TOLERANCE) onClick(body.node.id);
      }}
    >
      {wraps ? (
        // The flat ring its paths cover, a little wider: the Earth inside it stays clickable.
        <mesh rotation={LOW_ORBIT.tilt} visible={false}>
          <ringGeometry args={[LOW_ORBIT.radii[0] - 0.12, LOW_ORBIT.outer + 0.15, 64]} />
          <meshBasicMaterial side={THREE.DoubleSide} />
        </mesh>
      ) : (
        <mesh visible={false}>
          <sphereGeometry args={[Math.max(body.radius * 1.5, 1.1), 12, 12]} />
        </mesh>
      )}
      <Shape body={body} dim={dim} filters={filters} />
      {highlight && (
        <Billboard>
          <mesh ref={pulse}>
            <ringGeometry args={[body.radius * 1.3, body.radius * 1.3 + 0.08, 64]} />
            <meshBasicMaterial color={selected ? '#ffffff' : body.node.color} transparent toneMapped={false} />
          </mesh>
        </Billboard>
      )}
      {(labelled || selected) && <WorldLabel x={label[0]} y={label[1]} z={label[2]}>{body.node.name}{activity > 0 ? ` · ${activity}` : ''}</WorldLabel>}
    </group>
  );
});
