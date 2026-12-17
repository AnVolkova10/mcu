/**
 * The Guardians' ships that are worlds of deep space, with their GLSL in stationStyles.ts: the Kyln, the Dark Aster, the
 * Milano, Yondu's ship and the Quadrant. Each is built in its own units, two to three long, and scaled by the station's radius; nothing
 * rises above one radius, where the label sits. Like every world of the Cosmos they light themselves: the scene has no lights.
 */
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { seedOf } from './layout';
import { portalVertex, surfaceVertex } from './shaders';
import type { ShapeProps } from './Stations';
import { beamFragment, darkPlateFragment, hullFragment, trailFragment, windowsFragment } from './stationStyles';
import { Glow } from './Worlds';

/** Light that adds up and shows from both sides: the searchlights and the Milano's trail. */
const LIGHT = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide } as const;

/** Painted plates: `top` above `split` and `bottom` below, in the part's own units, with seams, grime and, at `wear` 1, rust. */
const hull = (accent: string, top: string, bottom = top, split = 0, panel = 7, seed = 0, wear = 0) => ({
  uniforms: {
    uColor: { value: new THREE.Color(accent) }, uTop: { value: new THREE.Color(top) }, uBottom: { value: new THREE.Color(bottom) },
    uSplit: { value: split }, uPanel: { value: panel }, uDim: { value: 1 }, uSeed: { value: seed }, uWear: { value: wear },
  },
  vertexShader: surfaceVertex,
  fragmentShader: hullFragment,
});

/** A black Kree hull whose seams glow in `slit`. */
const plates = (accent: string, slit: string, seed: number) => ({
  uniforms: { uColor: { value: new THREE.Color(accent) }, uSlit: { value: new THREE.Color(slit) }, uDim: { value: 1 }, uTime: { value: 0 }, uSeed: { value: seed } },
  vertexShader: surfaceVertex,
  fragmentShader: darkPlateFragment,
});

/** A wall with `grid` rows and columns of cell windows, most of them lit. */
const windows = (accent: string, base: string, lit: string, grid: [number, number], seed: number) => ({
  uniforms: {
    uColor: { value: new THREE.Color(accent) }, uBase: { value: new THREE.Color(base) }, uLit: { value: new THREE.Color(lit).multiplyScalar(1.7) },
    uGrid: { value: new THREE.Vector2(...grid) }, uDim: { value: 1 }, uSeed: { value: seed }, uTime: { value: 0 },
  },
  vertexShader: surfaceVertex,
  fragmentShader: windowsFragment,
  side: THREE.DoubleSide,
});

/** A flat shape in the x–y plane, extruded `depth` along z and centered on it. */
function extruded(points: [number, number][], depth: number, bevel = 0.03) {
  const geometry = new THREE.ExtrudeGeometry(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y))), {
    depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 4,
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

/** The same outline mirrored across the x axis: the top view of a ship symmetric about its keel. */
const mirrored = (half: [number, number][]): [number, number][] => [...half, ...half.slice(1, -1).reverse().map(([x, y]) => [x, -y] as [number, number])];

/**
 * The Kyln, the Nova Corps prison. Inside, a block of cells rings a watchtower in the middle, as the film builds it: a
 * panopticon. Seen from outside it is a ring of lit windows around a tower with a lamp on top, whose searchlights sweep
 * over the cells while the hover-bots circle.
 */
export function Panopticon({ body, dim }: ShapeProps) {
  const group = useRef<THREE.Group>(null);
  const beams = useRef<THREE.Group>(null);
  const bots = useRef<THREE.Group>(null);
  const seed = seedOf(body.node.id);
  const steel = useMemo(() => hull(body.node.color, '#465163', '#465163', 0, 9, seed), [body.node.color, seed]);
  const deck = useMemo(() => hull(body.node.color, '#3a4352', '#3a4352', 0, 6, seed + 1), [body.node.color, seed]);
  const outer = useMemo(() => windows(body.node.color, '#3a4250', '#ffd27a', [44, 4], seed), [body.node.color, seed]);
  const inner = useMemo(() => windows(body.node.color, '#2c333e', '#ffe0a0', [30, 4], seed + 7), [body.node.color, seed]);
  const beam = useMemo(() => ({ uniforms: { uColor: { value: new THREE.Color('#fff2c4').multiplyScalar(1.6) }, uDim: { value: 1 } }, vertexShader: portalVertex, fragmentShader: beamFragment, ...LIGHT }), []);
  const lamp = useMemo(() => new THREE.Color('#fff1b8').multiplyScalar(2.4 * dim), [dim]);
  const botLight = useMemo(() => new THREE.Color('#cfe7ff').multiplyScalar(1.2 * dim), [dim]);
  useFrame(({ clock }, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.12;
    if (beams.current) beams.current.rotation.y -= delta * 0.7;
    if (bots.current) bots.current.rotation.y += delta * 0.6;
    for (const s of [outer, inner]) s.uniforms.uTime.value = clock.elapsedTime;
  });
  return (
    <group scale={body.radius}>
      <group ref={group} rotation={[0.12, 0, 0]}>
        {/* The block of cells: an outer wall of windows, the inner one facing the tower, and a deck on top and below. */}
        <mesh>
          <cylinderGeometry args={[0.95, 0.95, 0.42, 64, 1, true]} />
          <shaderMaterial args={[outer]} uniforms-uDim-value={dim} />
        </mesh>
        <mesh>
          <cylinderGeometry args={[0.62, 0.62, 0.42, 64, 1, true]} />
          <shaderMaterial args={[inner]} uniforms-uDim-value={dim} />
        </mesh>
        {[0.21, -0.21].map((y) => (
          <mesh key={y} position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.62, 0.95, 64]} />
            <shaderMaterial args={[deck]} uniforms-uDim-value={dim} side={THREE.DoubleSide} />
          </mesh>
        ))}
        {/* The watchtower in the middle, its bridges to the cells, and the lamp on top. */}
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.05, 0.09, 0.85, 12]} />
          <shaderMaterial args={[steel]} uniforms-uDim-value={dim} />
        </mesh>
        <mesh position={[0, 0.52, 0]}>
          <cylinderGeometry args={[0.13, 0.08, 0.1, 16]} />
          <shaderMaterial args={[steel]} uniforms-uDim-value={dim} />
        </mesh>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[0, (i * Math.PI) / 2, 0]} position={[0, 0.05, 0]}>
            <boxGeometry args={[1.24, 0.025, 0.04]} />
            <shaderMaterial args={[steel]} uniforms-uDim-value={dim} />
          </mesh>
        ))}
        <mesh position={[0, -0.42, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.5, 0.42, 32, 1]} />
          <shaderMaterial args={[deck]} uniforms-uDim-value={dim} />
        </mesh>
        <mesh position={[0, 0.6, 0]}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshBasicMaterial color={lamp} toneMapped={false} />
        </mesh>
      </group>
      <group position={[0, 0.6, 0]}>
        <Glow color="#fff1b8" size={0.55} dim={dim} />
      </group>
      <group ref={beams} position={[0, 0.6, 0]}>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[0, (i * Math.PI * 2) / 3, 0]}>
            {/* Tip at the lamp, opening down and out over the cells. */}
            <mesh rotation={[0, 0, 2.05]} position={[0.42, -0.24, 0]}>
              <coneGeometry args={[0.22, 1.0, 24, 1, true]} />
              <shaderMaterial args={[beam]} uniforms-uDim-value={dim} />
            </mesh>
          </group>
        ))}
      </group>
      <group ref={bots}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[Math.cos(i * 1.57) * 1.12, 0.34 + 0.06 * (i % 2), Math.sin(i * 1.57) * 1.12]}>
            <sphereGeometry args={[0.018, 8, 8]} />
            <meshBasicMaterial color={botLight} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Half the Dark Aster seen from above, nose along +x: a broad, jagged blade, wider toward its back. */
const ASTER: [number, number][] = [[1.35, 0], [0.55, 0.26], [-0.1, 0.62], [-0.78, 0.98], [-1.02, 0.86], [-0.82, 0.46], [-1.08, 0.3], [-0.95, 0]];
/** The Power Stone's purple, in its seams and its heart. */
const STONE = '#b14cff';

/**
 * The Dark Aster, Ronan's Kree warship, some four kilometers wide: a black, jagged blade with a row of fins down its
 * spine. The Power Stone is aboard, set in Ronan's hammer, so its seams, its engines and its heart glow purple; without
 * that light the black ship would be lost against the black of space.
 */
export function StoneWarship({ body, dim }: ShapeProps) {
  const ship = useRef<THREE.Group>(null);
  const heart = useRef<THREE.Mesh>(null);
  const seed = seedOf(body.node.id);
  const blade = useMemo(() => {
    const geometry = extruded(mirrored(ASTER), 0.12, 0.025);
    geometry.rotateX(Math.PI / 2);
    return geometry;
  }, []);
  const fin = useMemo(() => extruded([[0.2, 0], [-0.14, 0], [-0.22, 0.34], [-0.05, 0.3]], 0.025, 0), []);
  const dark = useMemo(() => plates(body.node.color, STONE, seed), [body.node.color, seed]);
  const purple = useMemo(() => new THREE.Color('#c56bff').multiplyScalar(2.4 * dim), [dim]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    dark.uniforms.uTime.value = t;
    if (ship.current) ship.current.rotation.y = 0.35 + Math.sin(t * 0.15) * 0.25;
    if (heart.current) heart.current.scale.setScalar(1 + 0.25 * Math.sin(t * 2.2));
  });
  return (
    <group scale={body.radius}>
      <group ref={ship}>
        <mesh geometry={blade}>
          <shaderMaterial args={[dark]} uniforms-uDim-value={dim} />
        </mesh>
        {/* The stepped upper deck, the same blade smaller. */}
        <mesh geometry={blade} position={[-0.12, 0.09, 0]} scale={[0.62, 0.8, 0.58]}>
          <shaderMaterial args={[dark]} uniforms-uDim-value={dim} />
        </mesh>
        {/* The keel underneath, and the fins down the spine, tallest amidships. */}
        <mesh position={[-0.1, -0.12, 0]} scale={[1.1, 0.18, 0.22]}>
          <octahedronGeometry args={[1, 0]} />
          <shaderMaterial args={[dark]} uniforms-uDim-value={dim} />
        </mesh>
        {[0.75, 0.45, 0.15, -0.15, -0.45].map((x, i) => (
          <mesh key={x} geometry={fin} position={[x, 0.15, 0]} scale={[1, 0.55 + 0.35 * Math.sin(((i + 0.5) / 5) * Math.PI), 1]}>
            <shaderMaterial args={[dark]} uniforms-uDim-value={dim} />
          </mesh>
        ))}
        {[-0.4, 0, 0.4].map((z) => (
          <mesh key={z} position={[-0.98, 0, z * 0.6]}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshBasicMaterial color={purple} toneMapped={false} />
          </mesh>
        ))}
        <mesh ref={heart} position={[0.05, 0.16, 0]}>
          <octahedronGeometry args={[0.07, 0]} />
          <meshBasicMaterial color={purple} toneMapped={false} />
        </mesh>
      </group>
      <group position={[0, 0.16, 0]}>
        <Glow color={STONE} size={1.6} dim={dim} />
      </group>
    </group>
  );
}

/** The Milano from the side, nose along +x. */
const MILANO: [number, number][] = [[1.1, -0.02], [0.86, 0.1], [0.45, 0.2], [-0.2, 0.22], [-0.75, 0.18], [-0.95, 0.08], [-0.95, -0.1], [-0.5, -0.16], [0.4, -0.14], [0.9, -0.08]];
/** One wing from above, root on the hull, tip out and back. */
const WING: [number, number][] = [[0.3, 0], [-0.55, 0], [-0.82, 0.74], [-0.6, 0.8]];
/** How far from its seat the Milano flies its loop, in its own units. */
const LOOP = 0.85;

/** The Milano itself, nose along +x: orange on top and steel blue below, a glass cockpit, swept wings and two engines. */
function MilanoHull({ dim, accent, seed }: { dim: number; accent: string; seed: number }) {
  const fuselage = useMemo(() => extruded(MILANO, 0.36, 0.045), []);
  const wing = useMemo(() => extruded(WING, 0.035, 0.012), []);
  const paint = useMemo(() => hull(accent, '#f2711c', '#2f4f80', 0.02, 7, seed), [accent, seed]);
  const wingPaint = useMemo(() => hull(accent, '#e8661a', '#e8661a', 0, 8, seed + 3), [accent, seed]);
  const engine = useMemo(() => hull(accent, '#41618f', '#2a3f5f', 0, 10, seed + 5), [accent, seed]);
  const glass = useMemo(() => hull('#9bd9ff', '#0c1a2e', '#0c1a2e', 0, 1, seed), [seed]);
  const flame = useMemo(() => new THREE.Color('#bfe6ff').multiplyScalar(2.2 * dim), [dim]);
  return (
    <group>
      <mesh geometry={fuselage}>
        <shaderMaterial args={[paint]} uniforms-uDim-value={dim} />
      </mesh>
      <mesh position={[0.6, 0.17, 0]} scale={[1.7, 0.65, 0.95]}>
        <sphereGeometry args={[0.15, 20, 14]} />
        <shaderMaterial args={[glass]} uniforms-uDim-value={dim} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} rotation={[side * 0.24, 0, 0]}>
          <mesh geometry={wing} position={[-0.05, 0.02, side * 0.17]} rotation={[(side * Math.PI) / 2, 0, 0]}>
            <shaderMaterial args={[wingPaint]} uniforms-uDim-value={dim} />
          </mesh>
        </group>
      ))}
      {[-1, 1].map((side) => (
        <group key={side} position={[-0.68, 0.02, side * 0.3]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.1, 0.12, 0.55, 16]} />
            <shaderMaterial args={[engine]} uniforms-uDim-value={dim} />
          </mesh>
          <mesh position={[-0.29, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <circleGeometry args={[0.085, 16]} />
            <meshBasicMaterial color={flame} toneMapped={false} side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** The Milano, Peter Quill's orange and blue ship, in flight: it loops around its seat, nose first, with its engines' trail behind it. */
export function InFlight({ body, dim }: ShapeProps) {
  const loop = useRef<THREE.Group>(null);
  const seed = seedOf(body.node.id);
  const trail = useMemo(() => ({ uniforms: { uColor: { value: new THREE.Color('#ffb36b').multiplyScalar(2) }, uDim: { value: 1 } }, vertexShader: portalVertex, fragmentShader: trailFragment, ...LIGHT }), []);
  useFrame(({ clock }) => {
    if (loop.current) loop.current.rotation.y = clock.elapsedTime * 0.45;
  });
  return (
    <group scale={body.radius}>
      <group ref={loop}>
        <group position={[0, 0, LOOP]} rotation={[0.18, 0, 0]} scale={0.62}>
          <MilanoHull dim={dim} accent={body.node.color} seed={seed} />
        </group>
        {/* The trail is the arc of the loop just behind the ship. */}
        <mesh rotation={[Math.PI / 2, 0, Math.PI / 2 + 0.08]}>
          <torusGeometry args={[LOOP, 0.04, 8, 64, 1.9]} />
          <shaderMaterial args={[trail]} uniforms-uDim-value={dim} />
        </mesh>
      </group>
    </group>
  );
}

/** Half of Yondu's ship seen from above, nose along +x: a long body whose bow splits into two prongs. */
const RAVAGER_TOP: [number, number][] = [[1.4, 0.34], [1.2, 0.4], [0.6, 0.44], [-0.3, 0.47], [-1.15, 0.4], [-1.3, 0.22], [-1.3, 0]];
/** The bow's notch between the prongs, from the tip of one prong back to the keel. */
const NOTCH: [number, number][] = [[1.4, 0.34], [1.05, 0.14], [0.92, 0]];
/** The M-ships around it: orbit radius, height, speed and start. */
const FIGHTERS = Array.from({ length: 6 }, (_, i) => ({ r: 1.25 + 0.12 * i, y: -0.22 + 0.09 * ((i * 3) % 5), speed: 0.55 - 0.05 * i, start: i * 1.05 }));

/**
 * Yondu's ship, the great ship of his Ravagers: a rust-red hull in three sections, its bow split into two prongs, the
 * bridge raised amidships and three engines astern, with its M-ships flying around it.
 */
export function Mothership({ body, dim }: ShapeProps) {
  const ship = useRef<THREE.Group>(null);
  const fighters = useRef<THREE.Group>(null);
  const seed = seedOf(body.node.id);
  const hullShape = useMemo(() => {
    // From the bottom of the notch: up the left prong, down the left side to the stern, up the right side, back down the notch.
    const left = RAVAGER_TOP.map(([x, z]) => [x, -z] as [number, number]);
    const right = RAVAGER_TOP.slice(0, -1).reverse();
    const geometry = extruded([NOTCH[2], [NOTCH[1][0], -NOTCH[1][1]], ...left, ...right, NOTCH[1]], 0.26, 0.035);
    geometry.rotateX(Math.PI / 2);
    return geometry;
  }, []);
  const rust = useMemo(() => hull(body.node.color, '#63241a', '#2a2629', -0.02, 5, seed, 1), [body.node.color, seed]);
  const steel = useMemo(() => hull(body.node.color, '#3a383d', '#262529', 0, 8, seed + 2), [body.node.color, seed]);
  const fighter = useMemo(() => hull('#ff7a3d', '#8a2a1c', '#3a2a28', 0, 14, seed + 4), [seed]);
  const engineLight = useMemo(() => new THREE.Color('#ff9a4a').multiplyScalar(2.3 * dim), [dim]);
  const running = useMemo(() => new THREE.Color('#ffb070').multiplyScalar(1.8 * dim), [dim]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (ship.current) {
      ship.current.position.y = Math.sin(t * 0.6) * 0.04;
      ship.current.rotation.y = -0.5 + Math.sin(t * 0.15) * 0.2;
    }
    fighters.current?.children.forEach((c, i) => {
      const f = FIGHTERS[i];
      const a = f.start + t * f.speed;
      c.position.set(Math.cos(a) * f.r, f.y, Math.sin(a) * f.r);
      c.rotation.y = -a;
    });
  });
  return (
    <group scale={body.radius}>
      <group ref={ship}>
        <mesh geometry={hullShape}>
          <shaderMaterial args={[rust]} uniforms-uDim-value={dim} />
        </mesh>
        {/* The keel below, the seams between its three sections, the raised stern and the bridge amidships. */}
        <mesh position={[-0.15, -0.17, 0]} scale={[1.05, 0.12, 0.3]}>
          <octahedronGeometry args={[1, 0]} />
          <shaderMaterial args={[steel]} uniforms-uDim-value={dim} />
        </mesh>
        {[0.42, -0.4].map((x) => (
          <mesh key={x} position={[x, 0.02, 0]}>
            <boxGeometry args={[0.09, 0.32, 0.98]} />
            <shaderMaterial args={[steel]} uniforms-uDim-value={dim} />
          </mesh>
        ))}
        <mesh geometry={hullShape} position={[-0.72, 0.13, 0]} scale={[0.42, 0.7, 0.72]}>
          <shaderMaterial args={[rust]} uniforms-uDim-value={dim} />
        </mesh>
        {[-1, 1].flatMap((side) => [0.75, 0.6, 0.12, -0.02, -0.16].map((x, i) => (
          <mesh key={`g${side}${x}`} position={[x, 0.15, side * (0.12 + 0.05 * (i % 2))]}>
            <boxGeometry args={[0.07, 0.035 + 0.02 * (i % 3), 0.05]} />
            <shaderMaterial args={[steel]} uniforms-uDim-value={dim} />
          </mesh>
        )))}
        <mesh position={[0.05, 0.2, 0]} scale={[0.5, 0.11, 0.2]}>
          <octahedronGeometry args={[1, 0]} />
          <shaderMaterial args={[rust]} uniforms-uDim-value={dim} />
        </mesh>
        <mesh position={[0.31, 0.21, 0]}>
          <boxGeometry args={[0.012, 0.025, 0.24]} />
          <meshBasicMaterial color={running} toneMapped={false} />
        </mesh>
        <mesh position={[-0.45, 0.16, 0]} scale={[0.75, 0.06, 0.07]}>
          <octahedronGeometry args={[1, 0]} />
          <shaderMaterial args={[steel]} uniforms-uDim-value={dim} />
        </mesh>
        {[[-0.8, 0.27], [-0.8, -0.27], [0.75, 0.22], [0.75, -0.22]].map(([x, z]) => (
          <mesh key={`${x}${z}`} position={[x, 0.17, z]}>
            <boxGeometry args={[0.16, 0.07, 0.12]} />
            <shaderMaterial args={[steel]} uniforms-uDim-value={dim} />
          </mesh>
        ))}
        {[-0.24, 0, 0.24].map((z) => (
          <group key={z} position={[-1.32, 0, z]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.08, 0.1, 0.2, 14]} />
              <shaderMaterial args={[steel]} uniforms-uDim-value={dim} />
            </mesh>
            <mesh position={[-0.11, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <circleGeometry args={[0.07, 14]} />
              <meshBasicMaterial color={engineLight} toneMapped={false} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
        {/* Running lights along both sides. */}
        {[-1, 1].flatMap((side) => [0.9, 0.5, 0.1, -0.3, -0.7].map((x) => (
          <mesh key={`${side}${x}`} position={[x, 0.02, side * (0.45 + 0.03 * Math.max(0, -x))]}>
            <boxGeometry args={[0.05, 0.02, 0.01]} />
            <meshBasicMaterial color={running} toneMapped={false} />
          </mesh>
        )))}
      </group>
      <group position={[-1.4, 0, 0]}>
        <Glow color="#ff9a4a" size={0.8} dim={dim} />
      </group>
      <group ref={fighters}>
        {FIGHTERS.map((_, i) => (
          <group key={i}>
            <mesh rotation={[0, 0, -Math.PI / 2]} scale={[1, 1.3, 0.45]}>
              <coneGeometry args={[0.075, 0.2, 4]} />
              <shaderMaterial args={[fighter]} uniforms-uDim-value={dim} />
            </mesh>
            <mesh position={[-0.11, 0, 0]}>
              <sphereGeometry args={[0.018, 6, 6]} />
              <meshBasicMaterial color={engineLight} toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/** Half the Quadrant seen from above, the face where it broke away forward along +x: the third section of Yondu's ship. */
const SECTION: [number, number][] = [[0.78, 0], [0.78, 0.4], [0.45, 0.5], [-0.5, 0.52], [-0.86, 0.38], [-0.86, 0]];
/** The red of Yondu's ship at the edges of the Quadrant's hull: it is a piece of that ship. */
const YONDU_RED = '#dc2626';
/** Its lit windows, in two rows along each side, a few of them dark; every third one pink, the rest violet. */
const PORTS = [-1, 1].flatMap((side) => [0.07, -0.04].flatMap((y, row) => Array.from({ length: 7 }, (_, i) => i).flatMap((i) => (
  (i * 7 + row * 3 + (side > 0 ? 1 : 0)) % 5 === 0 ? [] : [{ at: [-0.55 + i * 0.17, y, side * 0.535] as [number, number, number], pink: (i + row) % 3 === 0 }]
))));

/**
 * The Quadrant, the third section of Yondu's ship, which breaks away when the ship explodes and becomes the Guardians'
 * home. Its outside is built from Yondu's ship, the same rust, steel and seams, with the face where it broke away, the
 * raised stern, fins and three engines. Its windows are lit in the violet and pink of its corridors in I Am Groot, and a
 * violet halo sets it apart from far away.
 */
export function LitSection({ body, dim }: ShapeProps) {
  const ship = useRef<THREE.Group>(null);
  const seed = seedOf(body.node.id);
  const block = useMemo(() => {
    const geometry = extruded(mirrored(SECTION), 0.36, 0.035);
    geometry.rotateX(Math.PI / 2);
    return geometry;
  }, []);
  const fin = useMemo(() => extruded([[0.16, 0], [-0.2, 0], [-0.3, 0.26], [-0.08, 0.22]], 0.025, 0), []);
  const rust = useMemo(() => hull(YONDU_RED, '#63241a', '#2a2629', -0.02, 5, seed, 1), [seed]);
  const steel = useMemo(() => hull(YONDU_RED, '#3a383d', '#262529', 0, 8, seed + 2), [seed]);
  const engineLight = useMemo(() => new THREE.Color('#ff9a4a').multiplyScalar(2.3 * dim), [dim]);
  const running = useMemo(() => new THREE.Color('#ffb070').multiplyScalar(1.8 * dim), [dim]);
  const violet = useMemo(() => new THREE.Color('#9d8cff').multiplyScalar(2.2 * dim), [dim]);
  const pink = useMemo(() => new THREE.Color('#ff8fd0').multiplyScalar(2.0 * dim), [dim]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (ship.current) {
      ship.current.position.y = Math.sin(t * 0.6) * 0.04;
      ship.current.rotation.y = 0.5 + Math.sin(t * 0.15) * 0.2;
    }
  });
  return (
    <group scale={body.radius}>
      <Glow color="#9d8cff" size={3.2} dim={dim} />
      <group ref={ship}>
        <mesh geometry={block}>
          <shaderMaterial args={[rust]} uniforms-uDim-value={dim} />
        </mesh>
        <mesh geometry={block} position={[-0.6, 0.14, 0]} scale={[0.4, 0.75, 0.7]}>
          <shaderMaterial args={[rust]} uniforms-uDim-value={dim} />
        </mesh>
        {/* The collar where it broke away from the rest of the ship: girders across it, a docking ring and its lights. */}
        <mesh position={[0.79, 0, 0]}>
          <boxGeometry args={[0.06, 0.34, 0.86]} />
          <shaderMaterial args={[steel]} uniforms-uDim-value={dim} />
        </mesh>
        {[-0.27, 0, 0.27].map((z) => (
          <mesh key={z} position={[0.81, 0, z]}>
            <boxGeometry args={[0.04, 0.4, 0.05]} />
            <shaderMaterial args={[steel]} uniforms-uDim-value={dim} />
          </mesh>
        ))}
        <mesh position={[0.83, 0.02, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.1, 0.014, 8, 32]} />
          <meshBasicMaterial color={running} toneMapped={false} />
        </mesh>
        <mesh position={[0.83, 0, 0]}>
          <boxGeometry args={[0.012, 0.03, 0.7]} />
          <meshBasicMaterial color={running} toneMapped={false} />
        </mesh>
        {[-1, 1].map((side) => (
          <mesh key={side} geometry={fin} position={[-0.5, 0.02, side * 0.47]} rotation={[(side * Math.PI) / 2, 0, 0]}>
            <shaderMaterial args={[steel]} uniforms-uDim-value={dim} side={THREE.DoubleSide} />
          </mesh>
        ))}
        {/* The deck on top, its bridge windows, and the keel. */}
        <mesh position={[0.05, 0.2, 0]} scale={[0.55, 0.1, 0.3]}>
          <octahedronGeometry args={[1, 0]} />
          <shaderMaterial args={[rust]} uniforms-uDim-value={dim} />
        </mesh>
        <mesh position={[0.36, 0.22, 0]}>
          <boxGeometry args={[0.012, 0.03, 0.22]} />
          <meshBasicMaterial color={running} toneMapped={false} />
        </mesh>
        <mesh position={[-0.05, -0.2, 0]} scale={[0.75, 0.1, 0.28]}>
          <octahedronGeometry args={[1, 0]} />
          <shaderMaterial args={[steel]} uniforms-uDim-value={dim} />
        </mesh>
        {[[-0.45, 0.2], [-0.45, -0.2], [0.5, 0.25], [0.5, -0.25], [-0.2, 0.3], [-0.2, -0.3]].map(([x, z]) => (
          <mesh key={`${x}${z}`} position={[x, 0.2, z]}>
            <boxGeometry args={[0.13, 0.06, 0.1]} />
            <shaderMaterial args={[steel]} uniforms-uDim-value={dim} />
          </mesh>
        ))}
        {[-0.26, 0, 0.26].map((z) => (
          <group key={z} position={[-0.9, 0, z]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.08, 0.1, 0.2, 14]} />
              <shaderMaterial args={[steel]} uniforms-uDim-value={dim} />
            </mesh>
            <mesh position={[-0.11, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
              <circleGeometry args={[0.07, 14]} />
              <meshBasicMaterial color={engineLight} toneMapped={false} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
        {/* Running lights along both sides, and the windows of its rooms. */}
        {[-1, 1].flatMap((side) => [0.6, 0.2, -0.2, -0.6].map((x) => (
          <mesh key={`${side}${x}`} position={[x, -0.13, side * 0.52]}>
            <boxGeometry args={[0.05, 0.02, 0.01]} />
            <meshBasicMaterial color={running} toneMapped={false} />
          </mesh>
        )))}
        {PORTS.map(({ at, pink: isPink }) => (
          <mesh key={at.join()} position={at}>
            <boxGeometry args={[0.05, 0.035, 0.012]} />
            <meshBasicMaterial color={isPink ? pink : violet} toneMapped={false} />
          </mesh>
        ))}
      </group>
      <group position={[-1.0, 0, 0]}>
        <Glow color="#ff9a4a" size={0.7} dim={dim} />
      </group>
    </group>
  );
}
