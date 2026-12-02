/** Stations with a look of their own (stationStyles.ts): Asteroid M's rock, Mar-Vell's cloak and the paths of Low Earth orbit. */
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { archive } from '@/content';
import { inReality, inView, orbitersAt, type MapFilters } from '@/domain/atlas';
import { seedOf, type Body, type Vec3 } from './layout';
import { buildOrbiter, dimOrbiter, disposeOrbiter } from './orbiters';
import { surfaceVertex } from './shaders';
import { cloakFragment, LOW_ORBIT, rockFragment } from './stationStyles';

export interface ShapeProps {
  body: Body;
  dim: number;
  filters: MapFilters;
}

/** A lumpy, faceted rock: a sphere whose points are pushed in and out by a few waves, a little flattened. */
function rockGeometry() {
  const geometry = new THREE.IcosahedronGeometry(1, 3);
  const p = geometry.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const n = v.fromBufferAttribute(p, i).normalize();
    const bump = 1 + 0.2 * Math.sin(3.1 * n.x + 1.7) * Math.sin(2.3 * n.y + 0.4) * Math.sin(2.9 * n.z + 2.2) + 0.07 * Math.sin(9 * n.x + 4 * n.z) + 0.05 * Math.sin(11 * n.y - 3 * n.x);
    p.setXYZ(i, n.x * bump, n.y * bump * 0.72, n.z * bump);
  }
  const faceted = geometry.toNonIndexed();
  faceted.computeVertexNormals();
  geometry.dispose();
  return faceted;
}

/** Magneto's citadel on top of the rock: towers around a dome. [x, y, z, radius, height], in radii of the rock. */
const TOWERS: [number, number, number, number, number][] = [[0, 0.62, 0, 0.09, 0.5], [0.22, 0.55, 0.1, 0.06, 0.34], [-0.2, 0.55, -0.08, 0.06, 0.3], [0.05, 0.56, -0.25, 0.05, 0.26], [-0.12, 0.57, 0.22, 0.05, 0.24]];

/** Asteroid M: a rock with Magneto's citadel, held by his magnetic field, which pulses around it. */
export function Asteroid({ body, dim }: ShapeProps) {
  const group = useRef<THREE.Group>(null);
  const loops = useRef<THREE.MeshBasicMaterial[]>([]);
  const geometry = useMemo(rockGeometry, []);
  const shader = useMemo(
    () => ({ uniforms: { uColor: { value: new THREE.Color(body.node.color) }, uSeed: { value: seedOf(body.node.id) }, uDim: { value: 1 } }, vertexShader: surfaceVertex, fragmentShader: rockFragment }),
    [body.node.color, body.node.id],
  );
  const towers = useMemo(() => new THREE.Color(body.node.color).multiplyScalar(1.6 * dim), [body.node.color, dim]);
  const field = useMemo(() => new THREE.Color(body.node.color).multiplyScalar(2 * dim), [body.node.color, dim]);
  useFrame(({ clock }, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.25;
    loops.current.forEach((loop, i) => { loop.opacity = (0.25 + 0.45 * (0.5 + 0.5 * Math.sin(clock.elapsedTime * 1.6 + i * 2.1))) * dim; });
  });
  return (
    <group ref={group} rotation={[0.25, 0, 0]} scale={body.radius * 1.15}>
      <mesh geometry={geometry}>
        <shaderMaterial args={[shader]} uniforms-uDim-value={dim} />
      </mesh>
      {TOWERS.map(([x, y, z, r, h]) => (
        <mesh key={`${x}${z}`} position={[x, y + h / 2, z]}>
          <cylinderGeometry args={[r * 0.7, r, h, 6]} />
          <meshBasicMaterial color={towers} toneMapped={false} />
        </mesh>
      ))}
      <mesh position={[0, 0.6, 0]}>
        <sphereGeometry args={[0.2, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshBasicMaterial color={towers} toneMapped={false} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[Math.PI / 2 + (i - 1) * 0.45, (i - 1) * 0.6, 0]}>
          <torusGeometry args={[1.35 + i * 0.18, 0.05, 6, 96]} />
          <meshBasicMaterial ref={(m) => { if (m) loops.current[i] = m; }} color={field} transparent opacity={0.6} depthWrite={false} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

/** Seconds between two moments when Mar-Vell's laboratory lets its cloak slip. */
const UNCLOAK = 7;
/** How far the cloak slips at most: the ship only just shows. */
const SLIP = 0.2;

/** The cloak over one part of the ship; `solid` is how that part looks when the cloak drops. The ship is built in its own units. */
const cloak = (color: string, solid: THREE.Color) => ({
  uniforms: { uColor: { value: new THREE.Color(color) }, uSolid: { value: solid }, uTime: { value: 0 }, uDim: { value: 1 }, uShow: { value: 0 }, uSize: { value: 1 } },
  vertexShader: surfaceVertex,
  fragmentShader: cloakFragment,
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
});

/** One swept wing, flat and thin: a triangle from the hull back to its tip, in the ship's units. */
function wingGeometry() {
  const shape = new THREE.Shape([new THREE.Vector2(0.3, 0), new THREE.Vector2(-0.65, 0), new THREE.Vector2(-0.8, 0.85)]);
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.035, bevelEnabled: false });
  geometry.translate(0, 0, -0.0175);
  return geometry;
}

/**
 * Mar-Vell's laboratory, her own Kree cruiser: a long, flat hull with a pointed nose, a spine, swept wings and the
 * glow of its light-speed engine at the stern. Cloaked, it is almost invisible, and now and then it only just shows.
 * About three radii long.
 */
export function Cloaked({ body, dim }: ShapeProps) {
  const ship = useRef<THREE.Group>(null);
  const wing = useMemo(wingGeometry, []);
  const hull = useMemo(() => cloak(body.node.color, new THREE.Color(body.node.color).multiplyScalar(1.8)), [body.node.color]);
  const engine = useMemo(() => cloak('#ffffff', new THREE.Color('#dbeafe').multiplyScalar(2)), []);
  useFrame(({ clock }, delta) => {
    // It drifts a little on its orbit, instead of spinning like a station.
    if (ship.current) ship.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.05;
    const show = SLIP * THREE.MathUtils.smoothstep(Math.sin((clock.elapsedTime / UNCLOAK) * Math.PI * 2), 0.55, 0.95);
    for (const shader of [hull, engine]) {
      shader.uniforms.uTime.value += delta;
      shader.uniforms.uShow.value = show;
    }
  });
  return (
    <group rotation={[0.15, 0.45, 0]} scale={body.radius}>
      <group ref={ship}>
        <mesh scale={[1.4, 0.26, 0.4]}>
          <octahedronGeometry args={[1, 0]} />
          <shaderMaterial args={[hull]} uniforms-uDim-value={dim} />
        </mesh>
        <mesh position={[-0.15, 0.17, 0]}>
          <boxGeometry args={[1.5, 0.06, 0.08]} />
          <shaderMaterial args={[hull]} uniforms-uDim-value={dim} />
        </mesh>
        {/* The wing lies flat, from the hull out to its tip on either side. */}
        {[-1, 1].map((side) => (
          <mesh key={side} geometry={wing} position={[-0.1, -0.02, side * 0.2]} rotation={[(side * Math.PI) / 2, 0, 0]}>
            <shaderMaterial args={[hull]} uniforms-uDim-value={dim} />
          </mesh>
        ))}
        <mesh position={[-1.3, 0, 0]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <shaderMaterial args={[engine]} uniforms-uDim-value={dim} />
        </mesh>
      </group>
    </group>
  );
}

/** How fast each path goes round, in radians a second; a negative speed goes the other way. */
const PATH_SPEEDS = [0.32, -0.27, 0.22, -0.19, 0.16];
/** How long a thing going round is, in the units of the scene. */
const ORBITER_LENGTH = 0.4;

/** Where the label of Low Earth orbit sits: on its outermost path, in front and to the right of the Earth, where the orbit view sees it. */
export const LOW_ORBIT_LABEL = new THREE.Vector3(Math.cos(0.35) * LOW_ORBIT.outer, Math.sin(0.35) * LOW_ORBIT.outer, 0).applyEuler(new THREE.Euler(...LOW_ORBIT.tilt)).toArray() as Vec3;

/**
 * Low Earth orbit: the paths of ships and satellites around the Earth, thin lines in the plane of the other orbits.
 * What floats there in its events goes round them, nose first, one thing per entry of catalog/orbiters.ts. The filters
 * treat the things as they treat worlds: another reality hides them, another date dims them.
 */
export function LowOrbit({ body, dim, filters }: ShapeProps) {
  const line = useMemo(() => new THREE.Color(body.node.color).multiplyScalar(1.6 * dim), [body.node.color, dim]);
  const things = useMemo(() => {
    const orbiters = orbitersAt(archive, body.node.id);
    const paths = LOW_ORBIT.radii.length;
    // They take the paths in turns, spread evenly on each, and keep their place whatever the filters hide.
    return orbiters.map((orbiter, i) => {
      const path = i % paths;
      const onPath = Math.ceil((orbiters.length - path) / paths);
      const model = buildOrbiter(orbiter.look);
      model.scale.setScalar(ORBITER_LENGTH / 2);
      return { orbiter, path, start: (Math.floor(i / paths) / onPath) * Math.PI * 2 + path * 1.3, model };
    });
  }, [body.node.id]);
  useEffect(() => () => things.forEach(({ model }) => disposeOrbiter(model)), [things]);

  // Another reality takes a thing off the scene, not just out of sight: hidden, it would still catch the pointer.
  const shown = useMemo(() => things.filter(({ orbiter }) => orbiter.events.some((e) => inReality(e, filters.universes, filters.audited))), [things, filters.universes, filters.audited]);
  // Before the frame is drawn, so a dimmed thing never flashes lit.
  useLayoutEffect(() => {
    const filtering = Boolean(filters.group || filters.universes.length);
    for (const { orbiter, model } of things) dimOrbiter(model, !filtering || orbiter.events.some((e) => inView(e, filters)) ? 1 : 0.22);
  }, [things, filters]);

  useFrame(({ clock }) => {
    for (const { path, start, model } of things) {
      const speed = PATH_SPEEDS[path];
      const angle = clock.elapsedTime * speed + start;
      const radius = LOW_ORBIT.radii[path];
      // The paths lie flat around the Earth, in the plane its other orbits are drawn in.
      model.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
      model.rotation.y = Math.atan2(-Math.cos(angle) * Math.sign(speed), -Math.sin(angle) * Math.sign(speed));
    }
  });

  return (
    <group>
      <group rotation={LOW_ORBIT.tilt}>
        {LOW_ORBIT.radii.map((radius) => (
          // Drawn like the other orbit lines (Backdrop.tsx): a flat ring a hair wide, faint.
          <mesh key={radius}>
            <ringGeometry args={[radius, radius + 0.012, 200]} />
            <meshBasicMaterial color={line} transparent opacity={0.16} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} />
          </mesh>
        ))}
      </group>
      {shown.map(({ orbiter, model }) => <primitive key={orbiter.events[0].id} object={model} />)}
    </group>
  );
}
