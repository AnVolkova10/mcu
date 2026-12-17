/**
 * Stations with a look of their own. Unlike doors and planets they are shapes, not only surfaces, so their components
 * live in Stations.tsx, and the Guardians' ships in Ships.tsx. This module stays plain (names, sizes and GLSL), so the
 * validator can read the style names. Guards as in shaders.ts: no pow() of a negative base.
 */
import type { StationStyle } from '@/domain/schema';
import { noise, rim } from './shaders';

const STYLES: Record<StationStyle, true> = { asteroid: true, cloaked: true, orbits: true, panopticon: true, 'stone-warship': true, 'in-flight': true, mothership: true, 'lit-section': true };
export const STATION_STYLES = Object.keys(STYLES) as StationStyle[];

/**
 * Low Earth orbit as the paths of ships and satellites just above the atmosphere: thin lines around the Earth
 * (radius 2.2), all in the plane of the other orbits. The world takes the outermost path as its radius.
 */
export const LOW_ORBIT = {
  /** Inside the orbit of Mar-Vell's laboratory (4.2). */
  radii: [2.5, 2.8, 3.1, 3.4, 3.7],
  outer: 3.7,
  /** The plane of the orbit lines drawn around the Earth (Backdrop.tsx). */
  tilt: [Math.PI / 2, 0, 0] as [number, number, number],
};

/** Asteroid M: stone in shades of its color, lit like the planets. */
export const rockFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uSeed;
  uniform float uDim;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vView;
  ${noise}
  ${rim}
  void main() {
    float grain = fbm(vPos * 3.0 + uSeed);
    vec3 stone = mix(vec3(0.13, 0.12, 0.15), uColor * 0.3, 0.3) * (0.7 + 0.6 * grain);
    stone *= 0.25 + 1.25 * clamp(dot(vNormal, normalize(vec3(-0.45, 0.5, 0.74))), 0.0, 1.0);
    float edge = pow(rimOf(vNormal, vView), 3.0);
    gl_FragColor = vec4((stone + uColor * edge * 0.7) * uDim, 1.0);
  }
`;

/**
 * Mar-Vell's laboratory, cloaked: only its edges catch the light, with a shimmer running over it. uShow brings it out
 * as a solid station; uSize keeps the shimmer the same at any size.
 */
export const cloakFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uSolid;
  uniform float uTime;
  uniform float uDim;
  uniform float uShow;
  uniform float uSize;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vView;
  void main() {
    vec3 q = vPos / uSize;
    float edge = clamp(1.0 - abs(dot(vNormal, vView)), 0.0, 1.0);
    float shimmer = 0.5 + 0.5 * sin(q.y * 22.0 + uTime * 3.0 + sin(q.x * 11.0 + uTime * 1.3) * 2.0);
    // Almost invisible: only a faint trace of its edges, too dim to glow.
    vec3 ghost = uColor * (0.3 + 0.8 * edge) + vec3(1.0) * edge * edge * edge * 0.25;
    float alpha = (edge * edge * (0.45 + 0.55 * shimmer) + 0.02) * 0.12;
    gl_FragColor = vec4(mix(ghost, uSolid, uShow) * uDim, mix(alpha, 1.0, uShow) * uDim);
  }
`;

/** The light every world of the Cosmos lights itself with, as in planetStyles.ts. */
const sun = /* glsl */ `vec3 sunDir() { return normalize(vec3(-0.45, 0.5, 0.74)); }`;

/** The Guardians' ships: painted plates, one paint above `uSplit` (in the part's own units) and another below, with seams, grime, a rim and, at `uWear` 1, patches of rust. */
export const hullFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uTop;
  uniform vec3 uBottom;
  uniform float uSplit;
  uniform float uPanel;
  uniform float uDim;
  uniform float uSeed;
  uniform float uWear;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vView;
  ${noise}
  ${rim}
  ${sun}
  void main() {
    float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    vec3 paint = mix(uBottom, uTop, smoothstep(uSplit - 0.015, uSplit + 0.015, vPos.y));
    vec3 g = abs(fract(vPos * uPanel) - 0.5);
    float seam = 1.0 - 0.14 * smoothstep(0.485, 0.5, max(g.x, g.z));
    float grime = 0.82 + 0.18 * noise(vPos * 11.0 + uSeed);
    float wear = mix(1.0, 0.3 + 1.0 * noise(vPos * 3.4 + uSeed * 1.7) * (0.75 + 0.5 * noise(vPos * 13.0)), uWear);
    vec3 col = paint * (0.25 + 0.95 * light) * seam * grime * wear;
    col += uColor * pow(rimOf(vNormal, vView), 2.5) * 0.4;
    gl_FragColor = vec4(col * uDim, 1.0);
  }
`;

/** The Dark Aster: a near-black Kree hull with glowing seams in `uSlit`, sparse, brighter toward the middle of the ship. */
export const darkPlateFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uSlit;
  uniform float uDim;
  uniform float uTime;
  uniform float uSeed;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vView;
  ${noise}
  ${rim}
  ${sun}
  void main() {
    float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    vec3 hull = mix(vec3(0.0025, 0.0025, 0.0035), vec3(0.016, 0.016, 0.019), light) * (0.8 + 0.4 * noise(vPos * 14.0 + uSeed));
    float along = smoothstep(0.95, 0.995, abs(fract(vPos.z * 3.2) - 0.5) * 2.0);
    float across = smoothstep(0.97, 0.998, abs(fract(vPos.x * 2.2) - 0.5) * 2.0) * step(0.6, noise(vec3(floor(vPos.x * 2.2), floor(vPos.z * 3.2), uSeed)));
    float seam = max(along, across);
    float lit = step(0.45, noise(vec3(floor(vPos.x * 6.0), floor(vPos.z * 3.2) * 3.0, uSeed + 4.0)));
    float core = 1.0 - smoothstep(0.1, 1.2, length(vPos.xz * vec2(0.8, 1.2)));
    float pulse = 0.7 + 0.3 * sin(uTime * 1.3 + vPos.x * 2.0);
    vec3 col = hull + uSlit * seam * lit * (0.35 + 1.3 * core) * pulse;
    col += uColor * pow(rimOf(vNormal, vView), 3.0) * 0.08;
    gl_FragColor = vec4(col * uDim, 1.0);
  }
`;

/** The Kyln's walls: rows of cell windows, most of them lit, each flickering at its own pace. */
export const windowsFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uBase;
  uniform vec3 uLit;
  uniform vec2 uGrid;
  uniform float uDim;
  uniform float uSeed;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec2 vUv;
  ${rim}
  ${sun}
  float cellHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    float light = clamp(abs(dot(vNormal, sunDir())), 0.0, 1.0);
    vec2 g = vUv * uGrid;
    vec2 cell = floor(g);
    vec2 f = fract(g);
    float win = step(0.2, f.x) * step(f.x, 0.8) * step(0.3, f.y) * step(f.y, 0.7);
    float h = cellHash(cell + uSeed);
    float on = step(0.28, h) * (0.7 + 0.3 * sin(uTime * (0.3 + h) + h * 40.0));
    vec3 wall = uBase * (0.3 + 0.8 * light);
    vec3 col = mix(wall, uLit * on, win * step(0.28, h));
    col += uColor * pow(rimOf(vNormal, vView), 2.5) * 0.3;
    gl_FragColor = vec4(col * uDim, 1.0);
  }
`;

/** A searchlight's cone over the Kyln's cells: light that fades away from the lamp, at the cone's tip. */
export const beamFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uDim;
  varying vec2 vUv;
  void main() {
    float a = pow(clamp(vUv.y, 0.0, 1.0), 2.0) * 0.8;
    gl_FragColor = vec4(uColor * a * uDim, a);
  }
`;

/** The Milano's trail along its loop: bright at the ship (u = 0), gone at the far end. */
export const trailFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uDim;
  varying vec2 vUv;
  void main() {
    float a = pow(clamp(1.0 - vUv.x, 0.0, 1.0), 1.6) * 0.9;
    gl_FragColor = vec4(uColor * a * uDim, a);
  }
`;
