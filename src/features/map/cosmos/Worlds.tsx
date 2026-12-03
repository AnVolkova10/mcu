/**
 * Planets that are more than a surface: D'Bari in pieces around its burning core, Elysian with its two suns and its
 * moons, and Ego, whose face turns to whoever looks at it. Their surfaces are planet styles (planetStyles.ts), so the
 * validator knows their names; their shapes are here. Like every world of the Cosmos they light themselves: the scene
 * has no lights.
 */
import { useEffect, useMemo, useRef } from 'react';
import { Billboard } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { seedOf, type Body } from './layout';
import { moonRockFragment, PLANET_SHADERS } from './planetStyles';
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
 */
function Glow({ color, size, dim }: { color: string; size: number; dim: number }) {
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
        <shaderMaterial args={[shader]} uniforms-uDim-value={dim} />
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
