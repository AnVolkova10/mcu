/**
 * The things that go round Low Earth orbit (catalog/orbiters.ts): simple shapes of what floats there in each work,
 * built once with three.js, about two units long with the nose toward +x. The Cosmos has no lights, so they light
 * themselves: faceted faces lit from the upper left of the view, with a soft rim. Lights and flames are plain colors
 * a little past white, which the bloom makes glow. Guards as in shaders.ts: no pow() of a negative base.
 */
import * as THREE from 'three';
import type { Orbiter } from '@/domain/atlas';

const orbiterVertex = /* glsl */ `
  varying vec3 vViewPos;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vViewPos = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

const orbiterFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uDim;
  varying vec3 vViewPos;
  void main() {
    // Faceted: each face takes its own normal, from how its position changes across the screen.
    vec3 normal = normalize(cross(dFdx(vViewPos), dFdy(vViewPos)));
    float light = 0.3 + clamp(dot(normal, normalize(vec3(-0.45, 0.5, 0.74))), 0.0, 1.0);
    float edge = pow(clamp(1.0 - abs(dot(normal, normalize(-vViewPos))), 0.0, 1.0), 3.0);
    gl_FragColor = vec4(uColor * (light + edge * 0.5) * uDim, 1.0);
  }
`;

/** A surface of one color that lights itself. */
const lit = (color: string) =>
  new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) }, uDim: { value: 1 } },
    vertexShader: orbiterVertex,
    fragmentShader: orbiterFragment,
    side: THREE.DoubleSide,
  });

/** A light or a flame: its color a little past white's brightness, so it glows. */
const glow = (color: string, strength = 1.2) => {
  const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(strength), side: THREE.DoubleSide, toneMapped: false });
  material.userData.base = material.color.clone();
  return material;
};

const mesh = (geometry: THREE.BufferGeometry, material: THREE.Material) => new THREE.Mesh(geometry, material);
const box = (width: number, height: number, depth: number, material: THREE.Material) => mesh(new THREE.BoxGeometry(width, height, depth), material);
const cylinder = (top: number, bottom: number, height: number, material: THREE.Material, segments = 14) => mesh(new THREE.CylinderGeometry(top, bottom, height, segments), material);
const ball = (radius: number, material: THREE.Material) => mesh(new THREE.SphereGeometry(radius, 18, 14), material);

/** Puts a part in place: position, rotation and scale, in the units of the thing. */
function at<T extends THREE.Object3D>(part: T, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, scale?: number | [number, number, number]): T {
  part.position.set(x, y, z);
  part.rotation.set(rx, ry, rz);
  if (Array.isArray(scale)) part.scale.set(...scale);
  else if (scale) part.scale.setScalar(scale);
  return part;
}

function group(...parts: (THREE.Object3D | THREE.Object3D[])[]) {
  const whole = new THREE.Group();
  for (const part of parts.flat()) whole.add(part);
  return whole;
}

/** A flat shape pushed out thin, lying in the plane of the orbit: wings, fins and flames. Its points are [x, z]. */
function plate(points: [number, number][], thickness: number, material: THREE.Material) {
  const geometry = new THREE.ExtrudeGeometry(new THREE.Shape(points.map(([x, z]) => new THREE.Vector2(x, z))), { depth: thickness, bevelEnabled: false });
  geometry.rotateX(Math.PI / 2);
  geometry.translate(0, thickness / 2, 0);
  return mesh(geometry, material);
}

/** A lumpy rock: a sphere pushed in and out by a few waves, a little flattened. */
function rock(seed: number, material: THREE.Material) {
  const geometry = new THREE.IcosahedronGeometry(1, 1);
  const points = geometry.attributes.position;
  const point = new THREE.Vector3();
  for (let i = 0; i < points.count; i++) {
    point.fromBufferAttribute(points, i).normalize();
    const bump = 1 + 0.22 * Math.sin(3.1 * point.x + seed) * Math.sin(2.3 * point.y + seed * 0.7) * Math.sin(2.9 * point.z + seed * 1.3) + 0.08 * Math.sin(7 * point.x + 4 * point.z + seed);
    points.setXYZ(i, point.x * bump, point.y * bump * 0.8, point.z * bump);
  }
  return mesh(geometry, material);
}

/** One Accuser warship, of the Dark Aster's class: a long blade of a hull, just curved, with wings of plates fanned open. */
function accuser() {
  const hull = lit('#6b6f76');
  const wing = lit('#4f535a');
  // Its side profile, pushed out thin.
  const profile = new THREE.Shape();
  profile.moveTo(1.1, 0);
  profile.quadraticCurveTo(0.05, 0.42, -1.05, 0.14);
  profile.lineTo(-1.1, 0);
  profile.quadraticCurveTo(0, 0.14, 1.1, 0);
  const blade = new THREE.ExtrudeGeometry(profile, { depth: 0.22, bevelEnabled: false });
  blade.translate(0, -0.1, -0.11);
  // Six plates a side, from a little forward to straight back: 120 degrees in all.
  const fan = (side: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const plateGeometry = new THREE.BoxGeometry(0.13, 0.02, 0.7);
      plateGeometry.translate(0, 0, 0.35);
      const sweep = -0.5 + (i / 5) * 2.1;
      return at(mesh(plateGeometry, wing), 0.1, 0.02 + i * 0.02, side * 0.1, 0, side > 0 ? -sweep : Math.PI + sweep, 0);
    });
  return group(mesh(blade, hull), fan(1), fan(-1));
}

/** A satellite: a gold body, two blue solar panels and a dish on top. */
function satellite(body: string, panels: string) {
  const gold = lit(body);
  const panel = lit(panels);
  const white = lit('#e5e7eb');
  return group(
    box(0.45, 0.45, 0.45, gold),
    [-1, 1].map((side) => at(box(0.06, 0.02, 0.22, white), 0, 0, side * 0.33)),
    [-1, 1].map((side) => at(box(0.5, 0.02, 0.6, panel), 0, 0, side * 0.73)),
    at(cylinder(0.18, 0.04, 0.12, white), 0, 0.3, 0),
  );
}

/** A space shuttle: white, with a black nose and a black belly under its delta wing. */
function shuttle() {
  const white = lit('#f5f5f4');
  const black = lit('#1f1c1a');
  return group(
    at(cylinder(0.16, 0.16, 1.25, white), -0.05, 0, 0, 0, 0, Math.PI / 2),
    at(cylinder(0.02, 0.16, 0.38, black), 0.75, 0, 0, 0, 0, -Math.PI / 2),
    at(plate([[0.25, 0], [-0.65, 0.62], [-0.68, 0], [-0.65, -0.62]], 0.04, white), 0, -0.1, 0),
    at(plate([[0.2, 0], [-0.62, 0.58], [-0.64, 0], [-0.62, -0.58]], 0.02, black), 0, -0.13, 0),
    at(box(0.32, 0.38, 0.03, white), -0.55, 0.3, 0, 0, 0, 0.35),
    [-0.07, 0.07].map((z) => at(cylinder(0.05, 0.07, 0.1, black, 10), -0.72, 0.02, z, 0, 0, Math.PI / 2)),
  );
}

const MODELS: Record<Orbiter['look'], () => THREE.Group> = {
  /** Captain Marvel: the Skrull flagship, plates over a long hull like an insect's shell, with green lights. */
  'skrull-battleship': () => {
    const hull = lit('#3b463c');
    const plates = lit('#56644f');
    const light = glow('#4ade80');
    const dome = new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2);
    return group(
      at(ball(1, hull), 0, 0, 0, 0, 0, 0, [1.15, 0.26, 0.42]),
      [0.62, 0.25, -0.12, -0.49].map((x, i) => at(mesh(dome, plates), x, 0.04, 0, 0, 0, 0.22, [0.3 + i * 0.03, 0.2 + i * 0.02, 0.36 + i * 0.03])),
      [-1, 1].flatMap((side) => [0.4, 0, -0.4].map((x) => at(ball(0.035, light), x, -0.02, side * 0.4))),
      at(ball(0.12, light), -1.12, 0, 0),
    );
  },
  /** Captain Marvel: Ronan's Accuser warships, three in formation. */
  'accuser-fleet': () => group(at(accuser(), 0.45, 0.2, 0, 0, 0, 0, 0.5), at(accuser(), -0.5, 0, 0.75, 0, 0, 0, 0.42), at(accuser(), -0.5, -0.1, -0.75, 0, 0, 0, 0.42)),
  /** Fantastic Four (2005): Victor von Doom's space station, a white sphere with a band on a long arm of modules, swept by the cosmic storm. */
  'von-doom-station': () => {
    const white = lit('#e7e5e4');
    const grey = lit('#a8a29e');
    const dark = lit('#57534e');
    const storm = [glow('#f97316', 1.25), glow('#fde047'), glow('#ef4444')];
    return group(
      at(cylinder(0.045, 0.045, 2, grey, 10), 0, 0, 0, 0, 0, Math.PI / 2),
      at(ball(0.34, white), -0.5, 0, 0),
      at(mesh(new THREE.TorusGeometry(0.345, 0.035, 8, 40), dark), -0.5, 0, 0, Math.PI / 2, 0, 0),
      at(cylinder(0.15, 0.15, 0.42, white, 18), 0.38, 0, 0, 0, 0, Math.PI / 2),
      [0.22, 0.32, 0.42, 0.52].map((x) => at(mesh(new THREE.TorusGeometry(0.155, 0.018, 6, 24), dark), x, 0, 0, 0, Math.PI / 2, 0)),
      at(box(0.2, 0.14, 0.14, white), 0.92, 0, 0),
      at(box(0.16, 0.12, 0.12, white), -0.98, 0, 0),
      at(cylinder(0.03, 0.03, 0.7, grey, 8), 0, 0, 0, Math.PI / 2, 0, 0),
      [-0.36, 0.36].map((z) => at(cylinder(0.07, 0.07, 0.22, white, 12), 0, 0, z, 0, 0, Math.PI / 2)),
      // Streaks of the storm sweeping past it, from its nose toward its tail.
      Array.from({ length: 18 }, (_, i) => {
        const angle = i * 2.39996;
        const length = 0.3 + (0.22 * ((i * 5) % 4)) / 3;
        const x = 0.95 - (i % 6) * 0.36;
        return at(cylinder(0, 0.05, length, storm[i % 3], 6), x - length / 2, Math.sin(angle) * 0.45, Math.cos(angle) * 0.52, 0, 0, Math.PI / 2);
      }),
    );
  },
  /** Fantastic Four: Rise of the Silver Surfer: Galactus, a whirlpool of dark rings around a core of fire, and the Silver Surfer's spark heading in. */
  'galactus-cloud': () => {
    const fire = glow('#f97316', 1.25);
    const silver = glow('#e2e8f0', 1.5);
    return group(
      at(mesh(new THREE.TorusGeometry(0.85, 0.11, 6, 28), lit('#2e1538')), 0, 0, 0, Math.PI / 2 - 0.25, 0, 0),
      at(mesh(new THREE.TorusGeometry(0.6, 0.09, 6, 24), lit('#3b1d52')), 0, 0.02, 0, Math.PI / 2 - 0.15, 0.2, 0),
      at(mesh(new THREE.TorusGeometry(0.38, 0.07, 6, 20), lit('#4a2618')), 0, 0.04, 0, Math.PI / 2 - 0.05, -0.2, 0),
      ball(0.2, glow('#fde047', 1.3)),
      // Flames licking out of the core.
      Array.from({ length: 8 }, (_, i) => at(cylinder(0, 0.05, 0.3, fire, 6), Math.cos(i * 0.785) * 0.24, 0, Math.sin(i * 0.785) * 0.24, 0, -i * 0.785, Math.PI / 2)),
      at(ball(0.065, silver), 1, 0.05, 0),
      at(cylinder(0, 0.032, 0.32, silver, 6), 1.2, 0.05, 0, 0, 0, Math.PI / 2),
    );
  },
  /** The Incredible Hulk: the Hulk of the series, green with purple trousers, crouched on an asteroid. */
  'hulk-on-asteroid': () => {
    const green = lit('#4d9a3a');
    const purple = lit('#6d3aa8');
    return group(
      at(rock(1.3, lit('#77706a')), 0, -0.15, 0, 0.3, 0, 0, 0.62),
      at(box(0.2, 0.2, 0.16, green), 0, 0.5, 0),
      at(ball(0.07, green), 0.02, 0.67, 0),
      [-1, 1].map((side) => at(box(0.07, 0.2, 0.07, green), 0, 0.46, side * 0.13, side * 0.3, 0, 0)),
      [-1, 1].map((side) => at(box(0.08, 0.14, 0.08, purple), 0, 0.35, side * 0.05)),
    );
  },
  /** Iron Man: a Stark satellite with Iron Man of the series, red and gold, holding on to its top. */
  'iron-man-satellite': () => {
    const red = lit('#c81e1e');
    const gold = lit('#e0b43c');
    const ironMan = group(
      box(0.14, 0.18, 0.09, red),
      at(ball(0.06, gold), 0, 0.14, 0),
      [-1, 1].map((side) => at(box(0.05, 0.16, 0.05, gold), side * 0.1, 0.02, 0, 0, 0, side * 0.5)),
      [-1, 1].map((side) => at(box(0.06, 0.18, 0.06, red), side * 0.04, -0.17, 0)),
    );
    return group(satellite('#c9a227', '#2546a8'), at(ironMan, 0.14, 0.5, 0.1, 0, 0.6, -0.25, 1.45));
  },
  /** Iron Man: the Star Well as in the comic the episode adapts, long and covered with reflective panels around its glowing heart. */
  'star-well': () => {
    const truss = lit('#9ca3af');
    const mirror = lit('#e5c158');
    return group(
      box(2, 0.06, 0.06, truss),
      [-0.8, -0.48, -0.16, 0.16, 0.48, 0.8].flatMap((x) => [-1, 1].map((side) => at(box(0.28, 0.02, 0.36, mirror), x, 0, side * 0.24, side * 0.25, 0, 0))),
      ball(0.16, glow('#fbbf24', 1.3)),
    );
  },
  /** Legion: Division 3's airship, after the Super Guppy, kept simple: its bulging body, its wings and its tail. */
  airship: () => {
    const white = lit('#e7e5e4');
    return group(
      at(ball(1, white), 0, 0.05, 0, 0, 0, 0, [0.95, 0.3, 0.26]),
      at(box(0.3, 0.04, 1.9, white), 0.05, -0.08, 0),
      at(box(0.26, 0.3, 0.04, white), -0.78, 0.15, 0),
      at(box(0.2, 0.03, 0.55, white), -0.78, 0, 0),
    );
  },
  /** X-Men: Dark Phoenix: the Endeavour, with the fire of the Phoenix Force trailing from it. */
  'burning-shuttle': () => {
    const fire = glow('#fb923c', 1.25);
    const core = glow('#fde047', 1.25);
    return group(
      shuttle(),
      Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const length = 0.45 + (0.25 * ((i * 7) % 3)) / 2;
        return at(cylinder(0, 0.07, length, i % 2 ? fire : core, 6), -0.35 - length / 2, Math.sin(angle) * 0.22, Math.cos(angle) * 0.45, 0, 0, Math.PI / 2);
      }),
    );
  },
  /** X-Men: Dark Phoenix: the phoenix of fire Jean becomes, its wings open and its trailing edges breaking into flames. */
  'fire-bird': () => {
    const wing = glow('#fb923c');
    const body = glow('#fde047', 1.25);
    const tail = glow('#f97316');
    const WING: [number, number][] = [[0.22, 0.06], [0.32, 0.55], [0.12, 1.15], [-0.02, 0.86], [-0.3, 1], [-0.18, 0.6], [-0.48, 0.58], [-0.2, 0.08]];
    const TAIL: [number, number][] = [[-0.25, 0.05], [-1, 0.32], [-0.8, 0.1], [-1.12, 0], [-0.8, -0.1], [-1, -0.32], [-0.25, -0.05]];
    return group(
      at(ball(1, body), 0.05, 0, 0, 0, 0, 0, [0.42, 0.11, 0.12]),
      at(ball(0.1, body), 0.48, 0.03, 0),
      // The wings rise a little toward their tips.
      at(plate(WING, 0.02, wing), 0, 0.02, 0, -0.2, 0, 0),
      at(plate(WING.map(([x, z]) => [x, -z] as [number, number]).reverse(), 0.02, wing), 0, 0.02, 0, 0.2, 0, 0),
      plate(TAIL, 0.02, tail),
    );
  },
  /** X-Men: The Animated Series: the Starcore, a white shuttle with a blue stripe. */
  starcore: () => {
    const white = lit('#f8fafc');
    const grey = lit('#475569');
    return group(
      at(cylinder(0.17, 0.17, 1.2, white), -0.05, 0, 0, 0, 0, Math.PI / 2),
      at(cylinder(0.03, 0.17, 0.36, white), 0.73, 0, 0, 0, 0, -Math.PI / 2),
      at(box(1, 0.03, 0.05, lit('#1d4ed8')), 0, 0.13, 0.15),
      at(plate([[0.25, 0], [-0.62, 0.6], [-0.66, 0], [-0.62, -0.6]], 0.04, white), 0, -0.1, 0),
      at(box(0.3, 0.36, 0.03, white), -0.52, 0.3, 0, 0, 0, 0.35),
      [-0.07, 0.07].map((z) => at(cylinder(0.05, 0.07, 0.1, grey, 10), -0.7, 0.02, z, 0, 0, Math.PI / 2)),
    );
  },
  /** An event no entry names: a plain satellite, white with grey-blue panels. */
  satellite: () => satellite('#d4d4d8', '#35507a'),
};

/** One thing of Low Earth orbit, about two units long, its nose toward +x. */
export const buildOrbiter = (look: Orbiter['look']) => MODELS[look]();

const materialsOf = (part: THREE.Mesh) => (Array.isArray(part.material) ? part.material : [part.material]);

/** Dims a thing with the filters, from 0 to 1, or lights it back up. */
export function dimOrbiter(thing: THREE.Object3D, dim: number) {
  thing.traverse((part) => {
    if (!(part instanceof THREE.Mesh)) return;
    for (const material of materialsOf(part)) {
      if (material instanceof THREE.ShaderMaterial) material.uniforms.uDim.value = dim;
      else if (material instanceof THREE.MeshBasicMaterial) material.color.copy(material.userData.base as THREE.Color).multiplyScalar(dim);
    }
  });
}

/** Frees what a thing holds on the graphics card. */
export function disposeOrbiter(thing: THREE.Object3D) {
  const freed = new Set<{ dispose: () => void }>();
  thing.traverse((part) => {
    if (part instanceof THREE.Mesh) [part.geometry as THREE.BufferGeometry, ...materialsOf(part)].forEach((resource) => freed.add(resource));
  });
  freed.forEach((resource) => resource.dispose());
}
