/** Stations with a look of their own (stationStyles.ts): Asteroid M's rock, Mar-Vell's cloak and the band of Low Earth orbit. */
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { seedOf, type Body, type Vec3 } from './layout';
import { surfaceVertex } from './shaders';
import { BAND, bandFragment, bandVertex, cloakFragment, rockFragment } from './stationStyles';

interface ShapeProps {
  body: Body;
  dim: number;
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

/** Seconds between two moments when Mar-Vell's laboratory drops its cloak. */
const UNCLOAK = 7;

/** The cloak over one part of the station; `solid` is how that part looks when the cloak drops. */
const cloak = (color: string, solid: THREE.Color, size: number) => ({
  uniforms: { uColor: { value: new THREE.Color(color) }, uSolid: { value: solid }, uTime: { value: 0 }, uDim: { value: 1 }, uShow: { value: 0 }, uSize: { value: size } },
  vertexShader: surfaceVertex,
  fragmentShader: cloakFragment,
  transparent: true,
  depthWrite: false,
  side: THREE.DoubleSide,
});

/** Mar-Vell's laboratory: the family's ring and core, cloaked, coming out for a moment now and then. */
export function Cloaked({ body, dim }: ShapeProps) {
  const group = useRef<THREE.Group>(null);
  const ring = useMemo(() => cloak(body.node.color, new THREE.Color(body.node.color).multiplyScalar(1.8), body.radius), [body.node.color, body.radius]);
  const core = useMemo(() => cloak('#ffffff', new THREE.Color('#ffffff'), body.radius), [body.radius]);
  useFrame(({ clock }, delta) => {
    if (group.current) group.current.rotation.z += delta * 0.3;
    const show = THREE.MathUtils.smoothstep(Math.sin((clock.elapsedTime / UNCLOAK) * Math.PI * 2), 0.55, 0.95);
    for (const shader of [ring, core]) {
      shader.uniforms.uTime.value += delta;
      shader.uniforms.uShow.value = show;
    }
  });
  return (
    <group ref={group} rotation={[1.1, 0.4, 0]}>
      <mesh>
        <torusGeometry args={[body.radius, body.radius * 0.16, 16, 64]} />
        <shaderMaterial args={[ring]} uniforms-uDim-value={dim} />
      </mesh>
      <mesh>
        <sphereGeometry args={[body.radius * 0.42, 32, 32]} />
        <shaderMaterial args={[core]} uniforms-uDim-value={dim} />
      </mesh>
    </group>
  );
}

/** Ships and satellites along the band: [radius, speed, start, size, light]. */
const CRAFT: [number, number, number, number, boolean][] = Array.from({ length: 9 }, (_, i) => [2.62 + (i % 4) * 0.08, 0.25 + (i % 5) * 0.07, i * 0.71, i % 3 ? 0.035 : 0.06, i % 3 === 0]);

/** Where the band's label sits: over its front edge, to the right of the Earth, where the orbit view sees it. */
export const BAND_LABEL = new THREE.Vector3(Math.cos(-0.35) * BAND.outer, Math.sin(-0.35) * BAND.outer, 0).applyEuler(new THREE.Euler(...BAND.tilt)).toArray() as Vec3;

/** Low Earth orbit: a band around the Earth, just above its atmosphere, with ships and satellites going round. */
export function Band({ body, dim }: ShapeProps) {
  const craft = useRef<THREE.Mesh[]>([]);
  const shader = useMemo(
    () => ({
      uniforms: { uColor: { value: new THREE.Color(body.node.color) }, uTime: { value: 0 }, uDim: { value: 1 }, uInner: { value: BAND.inner }, uOuter: { value: BAND.outer } },
      vertexShader: bandVertex,
      fragmentShader: bandFragment,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    }),
    [body.node.color],
  );
  const ship = useMemo(() => new THREE.Color(body.node.color).multiplyScalar(2.2 * dim), [body.node.color, dim]);
  const satellite = useMemo(() => new THREE.Color('#ffffff').multiplyScalar(1.4 * dim), [dim]);
  useFrame(({ clock }, delta) => {
    shader.uniforms.uTime.value += delta;
    CRAFT.forEach(([radius, speed, start], i) => {
      const angle = clock.elapsedTime * speed + start;
      craft.current[i]?.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
    });
  });
  return (
    <group rotation={BAND.tilt}>
      <mesh>
        <ringGeometry args={[BAND.inner, BAND.outer, 128, 1]} />
        <shaderMaterial args={[shader]} uniforms-uDim-value={dim} />
      </mesh>
      {CRAFT.map(([, , start, size, light], i) => (
        <mesh key={start} ref={(m) => { if (m) craft.current[i] = m; }}>
          <sphereGeometry args={[size, 8, 8]} />
          <meshBasicMaterial color={light ? ship : satellite} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}
