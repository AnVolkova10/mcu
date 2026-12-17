/**
 * Worlds that are more than a surface. Six planets: D'Bari in pieces around its burning core, Elysian with its two
 * suns and its moons, Ego, whose face turns to whoever looks at it, Knowhere, a Celestial's severed head before a red
 * and amber nebula, Svartalfheim, a black waste sown with fallen Dark Elf ships, and Sanctuary, Thanos's throne on its
 * rock before a nebula. Two realms: Asgard, the floating island with its
 * falls and the Bifröst, and Jotunheim, falling to pieces. And a nexus: the M'Kraan Crystal of the Shi'ar, with a whole
 * galaxy inside. Their styles live in plain modules (planetStyles.ts, nexusStyles.ts), so the validator
 * knows their names; their shapes are here. Like every world of the Cosmos they light themselves: the scene has no lights.
 */
import { useEffect, useMemo, useRef } from 'react';
import { Billboard } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { seedOf, type Body } from './layout';
import { galaxyFragment, galaxyVertex, glassFragment, MKRAAN } from './nexusStyles';
import { bifrostFragment, darkHullFragment, emberNebulaFragment, fallsFragment, islandRockFragment, moonRockFragment, nebulaFragment, PLANET_SHADERS, spireFragment, starblasterFragment, throneFragment } from './planetStyles';
import { glowFragment, portalVertex, surfaceVertex } from './shaders';

interface WorldProps {
  body: Body;
  dim: number;
}

/**
 * A lumpy, faceted rock about two units across, with lumps of its own for each seed. An icosahedron shares no points
 * between its faces, so the normals come out flat, one per face.
 */
function chunkGeometry(seed: number) {
  const geometry = new THREE.IcosahedronGeometry(1, 2);
  const p = geometry.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const n = v.fromBufferAttribute(p, i).normalize();
    const bump = 1 + 0.25 * Math.sin(3.1 * n.x + seed) * Math.sin(2.3 * n.y + seed * 0.7) * Math.sin(2.9 * n.z + seed * 1.3) + 0.1 * Math.sin(7 * n.x + 4 * n.z + seed);
    p.setXYZ(i, n.x * bump, n.y * bump * 0.85, n.z * bump);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * A soft glow that always faces the camera. It is only light, so clicks go through it. Its color is taken as already
 * linear, which makes it paler and softer than the same color on a surface: the look picked on the options sheet.
 * `strength` is the opacity the glow had on the sheet. There it dimmed the glow after the conversion to the screen;
 * here light adds up before it, so it counts to the power 2.2.
 */
export function Glow({ color, size, dim, strength = 1 }: { color: string; size: number; dim: number; strength?: number }) {
  const shader = useMemo(
    () => ({
      uniforms: { uColor: { value: new THREE.Color().setStyle(color, THREE.LinearSRGBColorSpace) }, uDim: { value: 1 } },
      vertexShader: portalVertex,
      fragmentShader: glowFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
    [color],
  );
  return (
    <Billboard>
      <mesh raycast={() => null}>
        <planeGeometry args={[size, size]} />
        <shaderMaterial args={[shader]} uniforms-uDim-value={dim * strength ** 2.2} />
      </mesh>
    </Billboard>
  );
}

/** The way out of each piece of D'Bari. */
const CHUNKS: readonly [number, number, number][] = [[1, 0.3, 0.4], [-0.9, 0.5, 0.3], [0.2, -1, 0.35], [-0.4, -0.3, 1], [0.5, 0.9, -0.2], [-0.6, 0.1, -0.9], [0.9, -0.5, -0.4]];

/**
 * D'Bari after the Dark Phoenix: seven pieces of burnt crust, their cracks still glowing, around the core, which is
 * still on fire. They drift out and back a little, as if still flying apart.
 */
export function Shattered({ body, dim }: WorldProps) {
  const { radius } = body;
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const chunks = useMemo(
    () => CHUNKS.map((way, i) => ({
      geometry: chunkGeometry(i * 1.7 + 0.4),
      way: new THREE.Vector3(...way).normalize(),
      size: radius * (0.3 + (i % 3) * 0.06),
      spin: 0.1 + (i % 4) * 0.05,
      turn: [i * 0.9, i * 1.3, i * 0.4] as [number, number, number],
    })),
    [radius],
  );
  useEffect(() => () => chunks.forEach(({ geometry }) => geometry.dispose()), [chunks]);
  const crust = useMemo(
    () => ({
      uniforms: { uColor: { value: new THREE.Color(body.node.color) }, uSeed: { value: seedOf(body.node.id) }, uDim: { value: 1 }, uTime: { value: 0 }, uHeat: { value: 0.8 } },
      vertexShader: surfaceVertex,
      fragmentShader: PLANET_SHADERS.shattered,
    }),
    [body.node.color, body.node.id],
  );
  const core = useMemo(() => new THREE.Color('#fdba74').multiplyScalar(1.7 * dim), [dim]);
  useFrame(({ clock }, delta) => {
    crust.uniforms.uTime.value += delta;
    chunks.forEach(({ way, spin }, i) => {
      const mesh = meshes.current[i];
      if (!mesh) return;
      mesh.position.copy(way).multiplyScalar(radius * (1.2 + 0.08 * Math.sin(clock.elapsedTime * 0.4 + spin * 10)));
      mesh.rotation.y += delta * spin;
    });
  });
  return (
    <group>
      <mesh>
        <sphereGeometry args={[radius * 0.42, 32, 32]} />
        <meshBasicMaterial color={core} toneMapped={false} />
      </mesh>
      <Glow color="#fb923c" size={radius * 2.2} dim={dim} />
      {chunks.map(({ geometry, size, turn }, i) => (
        <mesh key={i} ref={(m) => { meshes.current[i] = m; }} geometry={geometry} scale={size} rotation={turn}>
          <shaderMaterial args={[crust]} uniforms-uDim-value={dim} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Ego, the living planet. Its face looks out along +z, and every frame the world turns it toward the camera, upright,
 * so the face is what anyone sees of it from any side. Its light is in its own space, so the face is always lit the same.
 */
export function Face({ body, dim }: WorldProps) {
  const mesh = useRef<THREE.Mesh>(null);
  const shader = useMemo(
    () => ({
      uniforms: { uColor: { value: new THREE.Color(body.node.color) }, uSeed: { value: seedOf(body.node.id) }, uDim: { value: 1 }, uTime: { value: 0 } },
      vertexShader: surfaceVertex,
      fragmentShader: PLANET_SHADERS.face,
    }),
    [body.node.color, body.node.id],
  );
  useFrame(({ camera }, delta) => {
    shader.uniforms.uTime.value += delta;
    mesh.current?.lookAt(camera.position);
  });
  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[body.radius, 128, 96]} />
      <shaderMaterial args={[shader]} uniforms-uDim-value={dim} />
    </mesh>
  );
}

/** Elysian's suns, in the world's own space: a warm one on its left and a cool one on its right, a little toward the camera. */
const SUNS = [
  { at: new THREE.Vector3(-1, 0.25, 0.4).normalize(), color: '#fde68a' },
  { at: new THREE.Vector3(1, -0.05, 0.3).normalize(), color: '#bfdbfe' },
] as const;

/** In radii of Elysian: how far its suns stand, and the orbits of its moon and of the broken one, which never cross. */
const SUN_DISTANCE = 3.1;
const MOON_ORBIT = 1.55;
const BROKEN_ORBIT = 2.25;
const UP = new THREE.Vector3(0, 1, 0);

/** A surface lit by Elysian's two suns: the world, its moon or a piece of the broken one. */
const sunLit = (body: Body, fragmentShader: string) => ({
  uniforms: {
    uColor: { value: new THREE.Color(body.node.color) },
    uSeed: { value: seedOf(body.node.id) },
    uDim: { value: 1 },
    uTime: { value: 0 },
    uSunA: { value: SUNS[0].at.clone() },
    uSunB: { value: SUNS[1].at.clone() },
  },
  vertexShader: surfaceVertex,
  fragmentShader,
});

/**
 * Elysian with its two suns and its moons: a whole one, and the one Dark Aegis broke, in pieces. The whole system turns
 * about its axis to face the camera, so the suns flank the world from any side, and the light, in the world's own
 * space, always agrees with them.
 */
export function TwinSuns({ body, dim }: WorldProps) {
  const { radius } = body;
  const system = useRef<THREE.Group>(null);
  const moon = useRef<THREE.Mesh>(null);
  const broken = useRef<THREE.Group>(null);
  const world = useMemo(() => sunLit(body, PLANET_SHADERS['twin-suns']), [body]);
  const stone = useMemo(() => sunLit(body, moonRockFragment), [body]);
  // The broken moon tumbles, so its pieces see the suns from a side that turns the other way.
  const shards = useMemo(() => sunLit(body, moonRockFragment), [body]);
  const pieces = useMemo(
    () => Array.from({ length: 6 }, (_, i) => ({
      geometry: chunkGeometry(i * 2.1),
      size: radius * (0.07 + 0.04 * (i % 3)),
      at: [Math.cos(i * 1.1) * radius * 0.13, Math.sin(i * 1.7) * radius * 0.1, Math.sin(i * 2.3) * radius * 0.1] as [number, number, number],
    })),
    [radius],
  );
  useEffect(() => () => pieces.forEach(({ geometry }) => geometry.dispose()), [pieces]);
  const suns = useMemo(() => SUNS.map(({ color }) => new THREE.Color(color).multiplyScalar(1.8 * dim)), [dim]);
  useFrame(({ camera, clock }, delta) => {
    world.uniforms.uTime.value += delta;
    const t = clock.elapsedTime;
    const [x, , z] = body.position;
    if (system.current) system.current.rotation.y = Math.atan2(camera.position.x - x, camera.position.z - z);
    const a = t * 0.3;
    moon.current?.position.set(Math.cos(a) * radius * MOON_ORBIT, Math.sin(a) * radius * 0.35, Math.sin(a) * radius * 1.5);
    if (broken.current) {
      const b = t * 0.22 + 2.6;
      broken.current.position.set(Math.cos(b) * radius * BROKEN_ORBIT, Math.sin(b) * radius * 0.55, Math.sin(b) * radius * 2.18);
      broken.current.rotation.y = t * 0.3;
      shards.uniforms.uSunA.value.copy(SUNS[0].at).applyAxisAngle(UP, -t * 0.3);
      shards.uniforms.uSunB.value.copy(SUNS[1].at).applyAxisAngle(UP, -t * 0.3);
    }
  });
  const sunAt = radius * SUN_DISTANCE;
  return (
    <group ref={system}>
      <mesh>
        <sphereGeometry args={[radius, 48, 48]} />
        <shaderMaterial args={[world]} uniforms-uDim-value={dim} />
      </mesh>
      {SUNS.map(({ at, color }, i) => (
        <group key={color} position={[at.x * sunAt, at.y * sunAt, at.z * sunAt]}>
          <mesh>
            <sphereGeometry args={[radius * 0.3, 24, 24]} />
            <meshBasicMaterial color={suns[i]} toneMapped={false} />
          </mesh>
          <Glow color={color} size={radius * 1.6} dim={dim} />
        </group>
      ))}
      <mesh ref={moon}>
        <sphereGeometry args={[radius * 0.3, 24, 24]} />
        <shaderMaterial args={[stone]} uniforms-uDim-value={dim} />
      </mesh>
      <group ref={broken}>
        {pieces.map(({ geometry, size, at }, i) => (
          <mesh key={i} geometry={geometry} scale={size} position={at}>
            <shaderMaterial args={[shards]} uniforms-uDim-value={dim} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** The M'Kraan Crystal: a long six-sided gem, a short prism between two points. Its faces share no points, so each one is flat. */
function gemGeometry(radius: number) {
  const tip = radius * MKRAAN.tip;
  const ring = (y: number) => Array.from({ length: 6 }, (_, i) => [Math.cos((i * Math.PI) / 3) * radius * MKRAAN.width, y, Math.sin((i * Math.PI) / 3) * radius * MKRAAN.width]);
  const top = [0, tip, 0];
  const bottom = [0, -tip, 0];
  const up = ring(radius * MKRAAN.waist);
  const down = ring(-radius * MKRAAN.waist);
  const points: number[][] = [];
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    points.push(top, up[j], up[i], up[i], up[j], down[j], up[i], down[j], down[i], bottom, down[i], down[j]);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3));
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * The galaxy inside the crystal: two arms in a thin disc, `size` from its heart to its edge, white at the heart, pink and
 * blue along the arms. Its stars come from a fixed seed, so it is always the galaxy of the options sheet.
 */
function galaxyGeometry(size: number) {
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const count = 2000;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const heart = new THREE.Color('#fff4e0');
  const arms = [new THREE.Color('#f9a8d4'), new THREE.Color('#a5b4fc')];
  const color = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const t = Math.pow(random(), 0.65);
    const angle = (i % 2) * Math.PI + t * 3.4 + (random() - 0.5) * 0.6;
    const r = t * size;
    positions.set([Math.cos(angle) * r + (random() - 0.5) * size * 0.07, (random() - 0.5) * size * 0.06 * (1 - t), Math.sin(angle) * r + (random() - 0.5) * size * 0.07], i * 3);
    color.copy(heart).lerp(arms[i % 2], Math.min(1, t * 1.5));
    colors.set([color.r, color.g, color.b], i * 3);
    sizes[i] = size * (0.06 + 0.08 * random()) * (1.5 - t);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  return geometry;
}

/** The options sheet saw the crystal from a little above, and its galaxy leaning back, so the arms show. */
const SHEET_VIEW: [number, number, number] = [0.12, 0, 0];
const GALAXY_TILT: [number, number, number] = [1.2, 0, 0.3];

/**
 * The M'Kraan Crystal, nexus of all realities, with a whole galaxy inside: the gem turns about its axis, its glass almost
 * clear and its edges lit, and the galaxy spins. The whole crystal faces the camera, as the options sheet saw it, so from
 * any side, even from far above, it shows standing at its full height with the galaxy's arms in sight.
 */
export function MKraan({ body, dim }: WorldProps) {
  const { radius } = body;
  const gem = useRef<THREE.Group>(null);
  const facing = useRef<THREE.Group>(null);
  const disc = useRef<THREE.Points>(null);
  const shapes = useMemo(() => {
    const geometry = gemGeometry(radius);
    return { geometry, edges: new THREE.EdgesGeometry(geometry, 1), stars: galaxyGeometry(radius * MKRAAN.galaxy) };
  }, [radius]);
  useEffect(() => () => Object.values(shapes).forEach((geometry) => geometry.dispose()), [shapes]);
  const glass = useMemo(
    () => ({
      uniforms: { uColor: { value: new THREE.Color(body.node.color) }, uDim: { value: 1 } },
      vertexShader: surfaceVertex,
      fragmentShader: glassFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    }),
    [body.node.color],
  );
  const galaxy = useMemo(
    () => ({
      uniforms: { uScale: { value: 1 }, uDim: { value: 1 } },
      vertexShader: galaxyVertex,
      fragmentShader: galaxyFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
    [],
  );
  const edge = useMemo(() => new THREE.Color(body.node.color).multiplyScalar(2.2 * dim), [body.node.color, dim]);
  useFrame(({ camera, size, viewport }, delta) => {
    if (gem.current) gem.current.rotation.y += delta * 0.25;
    if (disc.current) disc.current.rotation.y -= delta * 0.35;
    facing.current?.lookAt(camera.position);
    // The screen's height in pixels for a distance of 1, so the stars keep their size in the world.
    const fov = THREE.MathUtils.degToRad((camera as THREE.PerspectiveCamera).fov);
    galaxy.uniforms.uScale.value = (size.height * viewport.dpr) / (2 * Math.tan(fov / 2));
  });
  return (
    <group>
      <group ref={facing}>
        <group rotation={SHEET_VIEW}>
          <group ref={gem}>
            <mesh geometry={shapes.geometry}>
              <shaderMaterial args={[glass]} uniforms-uDim-value={dim} />
            </mesh>
            <lineSegments geometry={shapes.edges} raycast={() => null}>
              <lineBasicMaterial color={edge} toneMapped={false} />
            </lineSegments>
          </group>
          <group rotation={GALAXY_TILT}>
            <points ref={disc} geometry={shapes.stars} raycast={() => null}>
              <shaderMaterial args={[galaxy]} uniforms-uDim-value={dim} />
            </points>
          </group>
        </group>
      </group>
      <Glow color="#fff1f2" size={radius * MKRAAN.galaxy * 0.9} dim={dim} strength={0.8} />
      <Glow color={body.node.color} size={radius * MKRAAN.tip * 2.2} dim={dim} strength={0.25} />
    </group>
  );
}

/** A surface that lights itself like any world of the Cosmos, in the world's color, with uniforms of its own. */
const selfLit = (body: Body, fragmentShader: string, extra: Record<string, THREE.IUniform> = {}) => ({
  uniforms: { uColor: { value: new THREE.Color(body.node.color) }, uSeed: { value: seedOf(body.node.id) }, uDim: { value: 1 }, uTime: { value: 0 }, ...extra },
  vertexShader: surfaceVertex,
  fragmentShader,
});

/** Light that adds up and shows from both sides: the falls of Asgard and the Bifröst. */
const LIGHT = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide } as const;

/** A fixed random number for each index, so the towers and the pieces are always those of the options sheet. */
const fixed = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** The rock under Asgard: an upturned cone, smooth where it meets the city and ragged toward its roots. */
function rockGeometry(radius: number) {
  const height = radius * 0.95;
  const geometry = new THREE.ConeGeometry(radius * 0.96, height, 48, 8, true);
  const p = geometry.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 1 + 0.22 * Math.sin(v.x * 9 + v.y * 5) * Math.cos(v.z * 7 - v.y * 3) * (0.5 + v.y / height);
    p.setXYZ(i, v.x * k, v.y, v.z * k);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** Asgard's towers: the great one of the palace, two rings around it, and the rest across the city, lower toward the rim. */
function towersOf(radius: number) {
  const towers: { x: number; z: number; height: number; width: number }[] = [{ x: 0, z: 0, height: radius * 0.62, width: radius * 0.07 }];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    towers.push({ x: Math.cos(a) * radius * 0.11, z: Math.sin(a) * radius * 0.11, height: radius * (0.26 + 0.16 * fixed(i + 200)), width: radius * 0.035 });
  }
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + 0.2;
    towers.push({ x: Math.cos(a) * radius * 0.2, z: Math.sin(a) * radius * 0.2, height: radius * (0.14 + 0.1 * fixed(i + 300)), width: radius * 0.03 });
  }
  for (let i = 0; i < 46; i++) {
    const a = fixed(i) * Math.PI * 2;
    const r = radius * (0.2 + 0.68 * Math.sqrt(fixed(i + 50)));
    towers.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, height: radius * (0.07 + 0.16 * fixed(i + 99) * (1 - r / radius)), width: radius * 0.018 });
  }
  return towers;
}

/** The Bifröst leaves the rim at this angle and runs this far, in radii of Asgard, to Heimdall's observatory. */
const BRIDGE = { angle: -0.35, length: 1.0, width: 0.07 };

/**
 * Asgard, as Thor sees it: an island floating in space, a round golden city with the palace of Odin at its heart, the
 * water falling off every side into the void, the rock hanging below, and the Bifröst running from the rim to Heimdall's
 * observatory. The city stays level, like the orbits around it: from above it shows whole, from the side the falls hang
 * under it. It turns slowly on its axis, never toward the camera.
 */
export function Island({ body, dim }: WorldProps) {
  const { radius } = body;
  const turning = useRef<THREE.Group>(null);
  const shapes = useMemo(() => ({ rock: rockGeometry(radius) }), [radius]);
  useEffect(() => () => shapes.rock.dispose(), [shapes]);
  const towers = useMemo(() => towersOf(radius), [radius]);
  const city = useMemo(() => selfLit(body, PLANET_SHADERS.island, { uR: { value: radius } }), [body, radius]);
  const rock = useMemo(() => ({ ...selfLit(body, islandRockFragment), side: THREE.DoubleSide }), [body]);
  const gold = useMemo(() => selfLit(body, spireFragment), [body]);
  const falls = useMemo(() => ({ ...selfLit(body, fallsFragment), ...LIGHT }), [body]);
  const bridge = useMemo(() => ({ ...selfLit(body, bifrostFragment), ...LIGHT }), [body]);
  useFrame((_, delta) => {
    for (const shader of [city, rock, falls, bridge]) shader.uniforms.uTime.value += delta;
    if (turning.current) turning.current.rotation.y += delta * 0.05;
  });
  const length = radius * BRIDGE.length;
  const reach = radius * 0.97 + length;
  const along = (d: number): [number, number, number] => [Math.cos(BRIDGE.angle) * d, 0, -Math.sin(BRIDGE.angle) * d];
  return (
    <group>
      <group ref={turning}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[radius, 96]} />
          <shaderMaterial args={[city]} uniforms-uDim-value={dim} />
        </mesh>
        <mesh geometry={shapes.rock} rotation={[Math.PI, 0, 0]} position={[0, -radius * 0.475, 0]}>
          <shaderMaterial args={[rock]} uniforms-uDim-value={dim} />
        </mesh>
        <mesh position={[0, -radius * 0.45, 0]} raycast={() => null}>
          <cylinderGeometry args={[radius, radius * 1.08, radius * 0.9, 128, 1, true]} />
          <shaderMaterial args={[falls]} uniforms-uDim-value={dim} />
        </mesh>
        {towers.map(({ x, z, height, width }, i) => (
          <mesh key={i} position={[x, height / 2, z]}>
            <coneGeometry args={[width, height, 6]} />
            <shaderMaterial args={[gold]} uniforms-uDim-value={dim} />
          </mesh>
        ))}
        <mesh rotation={[-Math.PI / 2, 0, BRIDGE.angle]} position={along(radius * 0.97 + length / 2)} raycast={() => null}>
          <planeGeometry args={[length, radius * BRIDGE.width]} />
          <shaderMaterial args={[bridge]} uniforms-uDim-value={dim} />
        </mesh>
        <group position={along(reach)}>
          <mesh>
            <sphereGeometry args={[radius * 0.09, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <shaderMaterial args={[gold]} uniforms-uDim-value={dim} />
          </mesh>
          <Glow color="#fde68a" size={radius * 0.55} dim={dim} strength={0.7} />
        </group>
      </group>
      <Glow color={body.node.color} size={radius * 3.4} dim={dim} strength={0.3} />
    </group>
  );
}

/** The pieces breaking off Jotunheim: where each falls from, toward the lower left and the camera's side. */
const FALLING = Array.from({ length: 9 }, (_, i) => ({
  way: new THREE.Vector3(-0.75 + 0.5 * (fixed(i) - 0.5), -0.35 - 0.4 * fixed(i + 7), 0.45 + 0.4 * (fixed(i + 11) - 0.5)).normalize(),
  size: 0.07 + 0.08 * fixed(i + 3),
  phase: fixed(i + 21),
  speed: 0.05 + 0.04 * fixed(i + 31),
}));

/**
 * Jotunheim, as Thor leaves it: a world of dark ice whose crevasses glow, falling to pieces. Shards break off one side,
 * drift out and fall away into the abyss, slowly, one after another.
 */
export function Crumbling({ body, dim }: WorldProps) {
  const { radius } = body;
  const pieces = useRef<(THREE.Mesh | null)[]>([]);
  const shapes = useMemo(() => FALLING.map((_, i) => chunkGeometry(i * 1.9)), []);
  useEffect(() => () => shapes.forEach((geometry) => geometry.dispose()), [shapes]);
  const ice = useMemo(() => selfLit(body, PLANET_SHADERS.crumbling), [body]);
  useFrame(({ clock }, delta) => {
    ice.uniforms.uTime.value += delta;
    const t = clock.elapsedTime;
    FALLING.forEach(({ way, phase, speed }, i) => {
      const mesh = pieces.current[i];
      if (!mesh) return;
      const k = (phase + t * speed) % 1;
      mesh.position.copy(way).multiplyScalar(radius * (0.98 + 0.9 * k));
      mesh.position.y -= radius * 0.6 * k * k;
      mesh.rotation.set(t * 0.3 + phase * 6, t * 0.2, phase * 3);
      mesh.visible = k < 0.96;
    });
  });
  return (
    <group>
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <shaderMaterial args={[ice]} uniforms-uDim-value={dim} />
      </mesh>
      {FALLING.map(({ size }, i) => (
        <mesh key={i} ref={(m) => { pieces.current[i] = m; }} geometry={shapes[i]} scale={radius * size} raycast={() => null}>
          <shaderMaterial args={[ice]} uniforms-uDim-value={dim} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * A jagged, faceted rock about two units across. A mesa has a flat top for a plateau and an underside drawn down into
 * a ragged root; any other is a crag all round.
 */
function jaggedGeometry(seed: number, mesa: boolean) {
  const geometry = new THREE.IcosahedronGeometry(1, 3);
  const p = geometry.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const n = v.fromBufferAttribute(p, i).normalize();
    const crag = 1 + 0.18 * Math.sin(5.1 * n.x + seed) * Math.sin(4.3 * n.z + seed * 0.7) + 0.08 * Math.sin(11 * n.x + 9 * n.z + seed);
    let y = n.y * crag;
    if (mesa && y > 0.3) y = 0.3 + (y - 0.3) * 0.08;
    else if (mesa && y < 0) y *= 1.3 + 0.35 * Math.sin(6 * n.x + seed) * Math.cos(5 * n.z);
    const wide = mesa ? 1.15 : 1;
    p.setXYZ(i, n.x * crag * wide, y, n.z * crag * wide);
  }
  const faceted = geometry.toNonIndexed();
  faceted.computeVertexNormals();
  geometry.dispose();
  return faceted;
}

/** The crags around the plateau of Sanctuary's rock: [angle, distance from the center, height, lean outward]. */
const CRAGS = Array.from({ length: 9 }, (_, i) => [(i / 9) * Math.PI * 2 + 0.5 * fixed(i + 900), 0.78 + 0.2 * fixed(i + 910), 0.22 + 0.4 * fixed(i + 920), 0.15 + 0.25 * fixed(i + 930)] as const);

/** The belt of loose rocks around Sanctuary, the asteroid field where the Chitauri gather. */
const BELT = Array.from({ length: 26 }, (_, i) => ({
  angle: (i / 26) * Math.PI * 2 + 0.2 * fixed(i + 1000),
  distance: 1.75 + 0.5 * fixed(i + 1010),
  height: 0.16 * (fixed(i + 1020) - 0.5),
  size: 0.035 + 0.06 * fixed(i + 1030),
  spin: 0.2 + 0.5 * fixed(i + 1040),
}));

/** Thanos's throne: three steps and the high-backed seat, facing +z, in rock units, on top of the plateau. */
const THRONE: { size: [number, number, number]; at: [number, number, number]; tilt?: number }[] = [
  { size: [0.62, 0.05, 0.62], at: [0, 0.325, 0] },
  { size: [0.44, 0.05, 0.44], at: [0, 0.375, -0.03] },
  { size: [0.28, 0.05, 0.28], at: [0, 0.425, -0.06] },
  { size: [0.17, 0.06, 0.15], at: [0, 0.48, -0.04] },
  { size: [0.18, 0.36, 0.04], at: [0, 0.63, -0.1] },
  { size: [0.03, 0.16, 0.03], at: [0.085, 0.86, -0.1], tilt: -0.35 },
  { size: [0.03, 0.16, 0.03], at: [-0.085, 0.86, -0.1], tilt: 0.35 },
];

/**
 * Sanctuary, Thanos's domain at the edge of the stars, as the films show him on his throne: a floating rock with crags
 * around its plateau and a belt of loose rocks, before the blue and violet nebula of its sky. Like Asgard it stays level
 * and turns slowly; the nebula is only light, so it always faces the camera.
 */
export function ThroneRock({ body, dim }: WorldProps) {
  const { radius } = body;
  const turning = useRef<THREE.Group>(null);
  const belt = useRef<THREE.Group>(null);
  const rocks = useRef<(THREE.Mesh | null)[]>([]);
  const shapes = useMemo(() => ({ mesa: jaggedGeometry(seedOf(body.node.id), true), crag: jaggedGeometry(2.1, false), chunks: [0, 1, 2, 3].map((i) => chunkGeometry(i * 2.3 + 1)) }), [body.node.id]);
  useEffect(() => () => { shapes.mesa.dispose(); shapes.crag.dispose(); shapes.chunks.forEach((g) => g.dispose()); }, [shapes]);
  const rock = useMemo(() => selfLit(body, PLANET_SHADERS.throne), [body]);
  const metal = useMemo(() => selfLit(body, throneFragment), [body]);
  const sky = useMemo(() => ({ ...selfLit(body, nebulaFragment), ...LIGHT }), [body]);
  useFrame((_, delta) => {
    rock.uniforms.uTime.value += delta;
    sky.uniforms.uTime.value += delta;
    if (turning.current) turning.current.rotation.y += delta * 0.04;
    if (belt.current) belt.current.rotation.y += delta * 0.07;
    rocks.current.forEach((m, i) => { if (m) { m.rotation.x += delta * BELT[i].spin; m.rotation.y += delta * BELT[i].spin * 0.7; } });
  });
  return (
    <group>
      <Billboard>
        <mesh raycast={() => null}>
          <planeGeometry args={[radius * 5.5, radius * 5.5]} />
          <shaderMaterial args={[sky]} uniforms-uDim-value={dim} />
        </mesh>
      </Billboard>
      <group scale={radius * 0.9}>
        <group ref={turning}>
          <mesh geometry={shapes.mesa}>
            <shaderMaterial args={[rock]} uniforms-uDim-value={dim} />
          </mesh>
          {CRAGS.map(([angle, distance, height, lean], i) => (
            <mesh key={i} geometry={shapes.crag} position={[Math.cos(angle) * distance, 0.3 + height * 0.45, Math.sin(angle) * distance]} rotation={[Math.sin(angle) * lean, angle, -Math.cos(angle) * lean]} scale={[0.09, height, 0.09]}>
              <shaderMaterial args={[rock]} uniforms-uDim-value={dim} />
            </mesh>
          ))}
          {THRONE.map(({ size, at, tilt = 0 }, i) => (
            <mesh key={i} position={at} rotation={[0, 0, tilt]}>
              <boxGeometry args={size} />
              <shaderMaterial args={[metal]} uniforms-uDim-value={dim} />
            </mesh>
          ))}
          <group position={[0, 0.66, -0.16]}>
            <Glow color={body.node.color} size={0.7} dim={dim} strength={0.55} />
          </group>
        </group>
        <group rotation={[0.22, 0, 0.1]}>
          <group ref={belt}>
            {BELT.map(({ angle, distance, height, size }, i) => (
              <mesh key={i} ref={(m) => { rocks.current[i] = m; }} geometry={shapes.chunks[i % 4]} position={[Math.cos(angle) * distance, height, Math.sin(angle) * distance]} scale={size} raycast={() => null}>
                <shaderMaterial args={[rock]} uniforms-uDim-value={dim} />
              </mesh>
            ))}
          </group>
        </group>
      </group>
      <Glow color={body.node.color} size={radius * 3.6} dim={dim} strength={0.6} />
    </group>
  );
}

/** One Dark Elf ship, its base at the origin and its length along +y: an Ark is a tall hull with a crossbar, a Harrow a blade. */
function DarkShip({ ark, shader, dim }: { ark: boolean; shader: THREE.ShaderMaterialParameters; dim: number }) {
  return ark ? (
    <group>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[0.12, 1, 0.2]} />
        <shaderMaterial args={[shader]} uniforms-uDim-value={dim} />
      </mesh>
      <mesh position={[0, 0.72, 0]}>
        <boxGeometry args={[0.62, 0.08, 0.12]} />
        <shaderMaterial args={[shader]} uniforms-uDim-value={dim} />
      </mesh>
    </group>
  ) : (
    <mesh position={[0, 0.5, 0]}>
      <boxGeometry args={[0.08, 1, 0.015]} />
      <shaderMaterial args={[shader]} uniforms-uDim-value={dim} />
    </mesh>
  );
}

/** The wrecks on the Dark World: where each one stands out of the ground, how far it leans, its size in radii, Ark or Harrow. */
const WRECKS: { way: [number, number, number]; lean: number; size: number; ark: boolean }[] = [
  { way: [0.3, 0.75, 0.6], lean: 0.35, size: 0.32, ark: true },
  { way: [-0.55, 0.5, 0.65], lean: -0.3, size: 0.27, ark: true },
  { way: [0.72, 0.25, 0.65], lean: 0.5, size: 0.24, ark: true },
  { way: [-0.2, 0.9, -0.35], lean: 0.2, size: 0.3, ark: true },
  { way: [-0.4, -0.3, 0.86], lean: 0.45, size: 0.25, ark: true },
  { way: [0.05, 0.62, 0.78], lean: 1.25, size: 0.2, ark: false },
  { way: [-0.75, 0.15, 0.62], lean: 1.3, size: 0.18, ark: false },
  { way: [0.6, 0.6, -0.5], lean: 1.2, size: 0.2, ark: false },
  { way: [0.35, 0.1, 0.93], lean: 1.35, size: 0.17, ark: false },
];

/** How a wreck sits: its +y along the ground's normal, then leaning by `lean` about its own x. */
const sitting = (way: [number, number, number], lean: number) =>
  new THREE.Quaternion().setFromUnitVectors(UP, new THREE.Vector3(...way).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), lean));

/**
 * Svartalfheim: the Dark World's black ash waste, with the wrecks of the Dark Elf fleet standing out of it, the
 * Arks like crosses and the Harrows like blades. The ground turns with the whole world, so the wrecks stay put on it.
 */
export function ShipGraveyard({ body, dim }: WorldProps) {
  const { radius } = body;
  const turning = useRef<THREE.Group>(null);
  const ground = useMemo(() => selfLit(body, PLANET_SHADERS['ship-graveyard'], { uStill: { value: 1 } }), [body]);
  const hull = useMemo(() => selfLit(body, darkHullFragment), [body]);
  const wrecks = useMemo(() => WRECKS.map(({ way, lean, size, ark }) => ({ at: new THREE.Vector3(...way).normalize().multiplyScalar(radius * 0.93), turn: sitting(way, lean), size: size * radius, ark })), [radius]);
  useFrame((_, delta) => {
    ground.uniforms.uTime.value += delta;
    if (turning.current) turning.current.rotation.y += delta * 0.03;
  });
  return (
    <group ref={turning}>
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <shaderMaterial args={[ground]} uniforms-uDim-value={dim} />
      </mesh>
      {wrecks.map(({ at, turn, size, ark }, i) => (
        <group key={i} position={at} quaternion={turn} scale={size}>
          <DarkShip ark={ark} shader={hull} dim={dim} />
        </group>
      ))}
    </group>
  );
}

/** Knowhere: a Celestial's severed head, its face along +z, the cranium broad, the jaw narrowing, the neck cut flat. */
function celestialHeadGeometry() {
  const geometry = new THREE.SphereGeometry(1, 120, 90);
  const p = geometry.attributes.position;
  const v = new THREE.Vector3();
  const socket = (x: number, y: number, cx: number) => Math.exp(-((x - cx) ** 2 + (y - 0.15) ** 2) / 0.014);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    let { x, y, z } = v;
    const chin = y < -0.1 ? Math.min(1, (-0.1 - y) / 0.8) : 0;
    x *= 0.82 * (1 - 0.38 * chin);
    z *= 0.92 * (1 - 0.2 * chin);
    y *= 1.08;
    if (z > 0) {
      z += 0.07 * Math.exp(-((y - 0.32) ** 2) / 0.006) * Math.max(0, 1 - Math.abs(x) * 1.6);
      z -= 0.2 * (socket(x, y, 0.3) + socket(x, y, -0.3)) * z;
      z += 0.08 * Math.exp(-(x ** 2) / 0.004) * Math.exp(-((y + 0.08) ** 2) / 0.03);
      z -= 0.05 * Math.exp(-((y + 0.36) ** 2) / 0.002) * Math.max(0, 1 - Math.abs(x) * 2.5);
    }
    if (y < -0.7) y = -0.7;
    const k = 1 + 0.035 * Math.sin(x * 9.1 + 1.3) * Math.sin(y * 7.7 + 2.1) * Math.sin(z * 8.3 + 0.7);
    p.setXYZ(i, x * k, y, z * k);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** The mining pods that fly in and out of Knowhere's neck: their orbit's tilt, distance, speed and where they start. */
const PODS = Array.from({ length: 9 }, (_, i) => ({ tilt: (fixed(i + 1400) - 0.5) * 1.2, distance: 0.95 + 0.5 * fixed(i + 1410), speed: 0.2 + 0.3 * fixed(i + 1420), start: fixed(i + 1430) * Math.PI * 2 }));

/**
 * Knowhere: the Celestial's head before its red and amber nebula, with its mining pods going round. The head stays level
 * and turns slowly: it is a dead Celestial, not a living face like Ego's, so it never turns to the camera.
 */
export function HeadInNebula({ body, dim }: WorldProps) {
  const { radius } = body;
  const head = useRef<THREE.Group>(null);
  const pods = useRef<(THREE.Group | null)[]>([]);
  const shape = useMemo(celestialHeadGeometry, []);
  useEffect(() => () => shape.dispose(), [shape]);
  const rock = useMemo(() => selfLit(body, PLANET_SHADERS['head-in-nebula']), [body]);
  const sky = useMemo(() => ({ ...selfLit(body, emberNebulaFragment), ...LIGHT }), [body]);
  useFrame((_, delta) => {
    rock.uniforms.uTime.value += delta;
    sky.uniforms.uTime.value += delta;
    if (head.current) head.current.rotation.y += delta * 0.05;
    pods.current.forEach((pod, i) => {
      if (pod) pod.rotation.y += delta * PODS[i].speed;
    });
  });
  return (
    <group>
      <Billboard>
        <mesh raycast={() => null}>
          <planeGeometry args={[radius * 5.5, radius * 5.5]} />
          <shaderMaterial args={[sky]} uniforms-uDim-value={dim} />
        </mesh>
      </Billboard>
      <group ref={head}>
        <mesh geometry={shape} scale={radius}>
          <shaderMaterial args={[rock]} uniforms-uDim-value={dim} />
        </mesh>
      </group>
      {PODS.map(({ tilt, distance, start }, i) => (
        <group key={i} rotation={[tilt, start, 0]}>
          <group ref={(g) => { pods.current[i] = g; }}>
            <group position={[distance * radius, -0.55 * radius, 0]}>
              <Glow color="#ffcf7a" size={0.12 * radius} dim={dim} strength={0.9} />
            </group>
          </group>
        </group>
      ))}
    </group>
  );
}

/** The rotation that stands a shape up on a world: its +y along the ground's normal in that direction. */
const standing = (way: [number, number, number]) => new THREE.Quaternion().setFromUnitVectors(UP, new THREE.Vector3(...way).normalize());

/** A direction on a world, from two fixed random numbers: anywhere but near the poles. */
const wayOf = (i: number): [number, number, number] => {
  const a = fixed(i) * Math.PI * 2;
  const y = fixed(i + 7) * 1.4 - 0.7;
  const r = Math.sqrt(1 - y * y);
  return [Math.cos(a) * r, y, Math.sin(a) * r];
};

/** Morag's ruins: where each stands, how big it is in radii of Morag, and how it turns on the ground. The first is the temple of the Orb. */
const RUINS = Array.from({ length: 6 }, (_, i) => ({ way: wayOf(i + 1300), size: i === 0 ? 0.38 : 0.15 + 0.08 * fixed(i + 1310), turn: fixed(i + 1320) * Math.PI }));

/** One ruined arch, in units of its ruin: two pillars and what is left of the lintel. */
const ARCH: { size: [number, number, number]; at: [number, number, number] }[] = [
  { size: [0.07, 0.3, 0.07], at: [-0.14, 0.15, 0] },
  { size: [0.07, 0.22, 0.07], at: [0.14, 0.11, 0] },
  { size: [0.24, 0.05, 0.08], at: [-0.04, 0.32, 0] },
];

/**
 * Morag: its chalk desert, with ruined arches standing out of the ground. The biggest is the temple that held the Orb,
 * three arches in a row, glowing in the planet's color.
 */
export function TempleRuins({ body, dim }: WorldProps) {
  const { radius } = body;
  const turning = useRef<THREE.Group>(null);
  const ground = useMemo(() => selfLit(body, PLANET_SHADERS['temple-ruins'], { uStill: { value: 1 } }), [body]);
  const stone = useMemo(() => selfLit(body, PLANET_SHADERS.throne), [body]);
  const ruins = useMemo(() => RUINS.map(({ way, size, turn }) => ({ at: new THREE.Vector3(...way).normalize().multiplyScalar(radius * 0.97), stand: standing(way), size: size * radius, turn })), [radius]);
  useFrame((_, delta) => {
    ground.uniforms.uTime.value += delta;
    stone.uniforms.uTime.value += delta;
    // The ground and its ruins turn together.
    if (turning.current) turning.current.rotation.y += delta * 0.03;
  });
  return (
    <group ref={turning}>
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <shaderMaterial args={[ground]} uniforms-uDim-value={dim} />
      </mesh>
      {ruins.map(({ at, stand, size, turn }, i) => (
        <group key={i} position={at} quaternion={stand}>
          <group rotation={[0, turn, 0]} scale={size}>
            {(i === 0 ? [-0.36, 0, 0.36] : [0]).map((x) => ARCH.map(({ size: box, at: where }, j) => (
              <mesh key={`${x}-${j}`} position={[where[0] + x, where[1], where[2]]}>
                <boxGeometry args={box} />
                <shaderMaterial args={[stone]} uniforms-uDim-value={dim} />
              </mesh>
            )))}
            {i === 0 && (
              <group position={[0, 0.18, 0]}>
                <Glow color={body.node.color} size={0.9} dim={dim} strength={0.6} />
              </group>
            )}
          </group>
        </group>
      ))}
    </group>
  );
}

/** How many Starblasters ring Xandar. */
const FLEET = 16;
/** How far out they fly, in radii of Xandar. */
const FLEET_RING = 1.45;

/** Xandar: its garden world, ringed by the Nova Corps' Starblasters, linked by the gold lines of their net. */
export function NovaFleet({ body, dim }: WorldProps) {
  const { radius } = body;
  const ring = useRef<THREE.Group>(null);
  const world = useMemo(() => selfLit(body, PLANET_SHADERS['nova-fleet']), [body]);
  const hull = useMemo(() => selfLit(body, starblasterFragment), [body]);
  const net = useMemo(() => {
    const points: number[] = [];
    for (let i = 0; i < FLEET; i++) {
      const a = (i / FLEET) * Math.PI * 2;
      const b = ((i + 1) / FLEET) * Math.PI * 2;
      points.push(Math.cos(a) * FLEET_RING, 0, Math.sin(a) * FLEET_RING, Math.cos(b) * FLEET_RING, 0, Math.sin(b) * FLEET_RING);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    return geometry;
  }, []);
  useEffect(() => () => net.dispose(), [net]);
  useFrame((_, delta) => {
    world.uniforms.uTime.value += delta;
    if (ring.current) ring.current.rotation.y += delta * 0.12;
  });
  return (
    <group>
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <shaderMaterial args={[world]} uniforms-uDim-value={dim} />
      </mesh>
      <group rotation={[0.35, 0, 0.18]} scale={radius}>
        <group ref={ring}>
          <lineSegments geometry={net} raycast={() => null}>
            <lineBasicMaterial color="#ffd56a" transparent opacity={0.35 * dim} blending={THREE.AdditiveBlending} depthWrite={false} />
          </lineSegments>
          {Array.from({ length: FLEET }, (_, i) => {
            const a = (i / FLEET) * Math.PI * 2;
            return (
              <mesh key={i} position={[Math.cos(a) * FLEET_RING, 0, Math.sin(a) * FLEET_RING]} rotation={[0, -a, Math.PI / 2]} raycast={() => null}>
                <coneGeometry args={[0.035, 0.11, 3]} />
                <shaderMaterial args={[hull]} uniforms-uDim-value={dim} />
              </mesh>
            );
          })}
        </group>
      </group>
    </group>
  );
}

/** Gangalor: its jungle with the mud pools alight in violet, which give the whole world a violet glow. */
export function GlowingMud({ body, dim }: WorldProps) {
  const { radius } = body;
  const world = useMemo(() => selfLit(body, PLANET_SHADERS['glowing-mud']), [body]);
  useFrame((_, delta) => {
    world.uniforms.uTime.value += delta;
  });
  return (
    <group>
      <Glow color="#b26bff" size={radius * 3.2} dim={dim} />
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        <shaderMaterial args={[world]} uniforms-uDim-value={dim} />
      </mesh>
    </group>
  );
}
