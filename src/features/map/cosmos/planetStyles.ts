/**
 * Planets with a look of their own: what sets them apart from the plain banded sphere (`planetFragment`), in their own
 * color and under the same light. Guards as in shaders.ts: atan() only away from the center, no pow() of a negative
 * base, and smoothstep() always with its first edge below the second.
 */
import type { CosmosStyle, PlanetStyle } from '@/domain/schema';
import { noise, rim } from './shaders';

const head = /* glsl */ `
  uniform vec3 uColor;
  uniform float uSeed;
  uniform float uDim;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vView;
  ${noise}
  ${rim}
  vec3 sunDir() { return normalize(vec3(-0.45, 0.5, 0.74)); }
`;

const LOOKS = {
  // The Beyonder's paradise: continents, shallow seas and clouds, all in its own color. He speeds up time there,
  // so its days pass in seconds: the ground spins by under the light and the clouds race over it.
  paradise: /* glsl */ `
    vec3 spinY(vec3 p, float a) { return vec3(p.x * cos(a) + p.z * sin(a), p.y, -p.x * sin(a) + p.z * cos(a)); }
    void main() {
      vec3 p = normalize(vPos);
      float spin = uTime * 0.9;
      vec3 q = spinY(p, spin) * 1.5 + uSeed;
      float height = fbm(q + 0.6 * fbm(q * 2.0));
      float land = smoothstep(0.47, 0.5, height);
      float lush = fbm(q * 4.0 + 11.0);
      float shallow = smoothstep(0.38, 0.47, height) * (1.0 - land);
      vec3 sea = mix(uColor * 0.06, uColor * 0.22 + vec3(0.02, 0.03, 0.05), shallow);
      vec3 meadow = mix(uColor * 0.7, mix(uColor, vec3(1.0, 0.75, 0.6), 0.12), smoothstep(0.3, 0.75, lush));
      vec3 ground = mix(meadow, vec3(1.0, 0.9, 0.78), smoothstep(0.6, 0.7, height) * 0.25);
      vec3 surface = mix(sea, ground, land);
      float clouds = smoothstep(0.61, 0.78, fbm(spinY(p, spin * 1.3) * 3.4 + vec3(uTime * 0.25, 0.0, uTime * 0.12) + 5.0));
      surface = mix(surface, vec3(1.0, 0.96, 0.94), clouds * 0.6);
      vec3 sun = sunDir();
      float light = clamp(dot(vNormal, sun), 0.0, 1.0);
      float glint = pow(clamp(dot(reflect(-sun, vNormal), vView), 0.0, 1.0), 20.0) * (1.0 - land) * (1.0 - clouds);
      surface = surface * (0.2 + 1.1 * light) + vec3(1.0, 0.92, 0.88) * glint * 0.25;
      float edge = pow(rimOf(vNormal, vView), 2.2);
      gl_FragColor = vec4((surface + mix(uColor, vec3(1.0, 0.85, 0.75), 0.2) * edge * 1.5) * uDim, 1.0);
    }`,
  // Storm-torn: cyclones with a clear eye turn over banded storm clouds, spread all around, so the camera finds some
  // from any side. Noise bends their arms, so they read as clouds and not as a drawn spiral; the spiral turns without
  // winding tighter, however long the Cosmos stays open.
  cyclones: /* glsl */ `
    // x: how much the cyclone covers p; y: the cloud of its arms there.
    vec2 cyclone(vec3 p, vec3 c, float reach, float hand, float bend) {
      float d = acos(clamp(dot(p, c), -1.0, 1.0));
      float cover = 1.0 - smoothstep(reach * 0.35, reach, d);
      vec3 ref = abs(c.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
      vec3 u = normalize(cross(ref, c));
      vec3 v = cross(c, u);
      vec2 xy = vec2(dot(p, u), dot(p, v));
      float a = length(xy) > 0.0001 ? atan(xy.y, xy.x) : 0.0;
      float arms = smoothstep(0.15, 0.95, 0.5 + 0.5 * sin(2.0 * a + hand * log(max(d, 0.002)) * 5.0 - hand * uTime * 0.7 + bend));
      float eye = smoothstep(0.025, 0.08, d);
      return vec2(cover, arms * eye);
    }
    float storm(float dens, float base, float grain, vec2 s) {
      return mix(dens, mix(base, s.y, 0.75) * (0.6 + 0.6 * grain), s.x);
    }
    void main() {
      vec3 p = normalize(vPos);
      float base = fbm(vec3(p.x * 2.0, p.y * 4.6, p.z * 2.0) + uSeed + vec3(uTime * 0.015, 0.0, 0.0));
      float grain = fbm(p * 7.0 + uSeed);
      float bend = (fbm(p * 3.0 + uSeed + 3.0) - 0.5) * 5.0;
      float dens = base;
      dens = storm(dens, base, grain, cyclone(p, normalize(vec3(0.3, 0.35, 0.89)), 0.85, 1.0, bend));
      dens = storm(dens, base, grain, cyclone(p, normalize(vec3(-0.62, -0.42, 0.66)), 0.6, -1.0, bend));
      dens = storm(dens, base, grain, cyclone(p, normalize(vec3(-0.35, 0.3, -0.89)), 0.8, 1.0, bend));
      dens = storm(dens, base, grain, cyclone(p, normalize(vec3(0.7, -0.4, -0.6)), 0.6, -1.0, bend));
      dens = storm(dens, base, grain, cyclone(p, normalize(vec3(0.95, 0.25, 0.1)), 0.5, 1.0, bend));
      vec3 surface = mix(uColor * 0.06, uColor * 0.95, smoothstep(0.3, 0.75, dens));
      surface = mix(surface, vec3(0.92, 1.0, 1.0), smoothstep(0.7, 0.95, dens) * 0.5);
      surface *= 0.25 + 1.05 * clamp(dot(vNormal, sunDir()), 0.0, 1.0);
      float edge = pow(rimOf(vNormal, vView), 3.0);
      gl_FragColor = vec4((surface + uColor * edge * 1.5) * uDim, 1.0);
    }`,
  // Earth's Moon: craters and dark seas, and the Blue Area with the lights of its Kree ruins, the Watcher's citadel and
  // Attilan, lit even at night. The Blue Area faces the way both the orbit view and the close-up look at the Moon.
  'blue-area': /* glsl */ `
    // Craters from cellular noise: each cell holds one, a dark bowl inside a bright lip.
    float crater(vec3 p) {
      vec3 i = floor(p);
      vec3 f = fract(p);
      float best = 8.0;
      float id = 0.0;
      for (int x = -1; x <= 1; x++) {
        for (int y = -1; y <= 1; y++) {
          for (int z = -1; z <= 1; z++) {
            vec3 c = vec3(float(x), float(y), float(z));
            vec3 o = vec3(hash(i + c), hash(i + c + 17.0), hash(i + c + 31.0));
            float d = length(c + o - f);
            if (d < best) { best = d; id = hash(i + c + 47.0); }
          }
        }
      }
      float size = 0.22 + 0.3 * id;
      float bowl = 1.0 - smoothstep(size * 0.55, size, best);
      float lip = smoothstep(size * 0.75, size, best) * (1.0 - smoothstep(size, size * 1.3, best));
      return lip * 0.7 - bowl * 0.45;
    }
    void main() {
      vec3 p = normalize(vPos);
      float maria = smoothstep(0.47, 0.62, fbm(p * 1.6 + uSeed));
      float h = crater(p * 3.2) + crater(p * 7.5 + 7.0) * 0.6;
      vec3 ground = mix(uColor * 0.8, uColor * 0.32, maria) * (0.85 + 0.3 * fbm(p * 9.0));
      ground = max(ground + vec3(max(h, 0.0) * 0.32 - max(-h, 0.0) * 0.22), vec3(0.0));
      vec3 at = normalize(vec3(-0.35, 0.3, 0.89));
      float area = 1.0 - smoothstep(0.3, 0.62, acos(clamp(dot(p, at), -1.0, 1.0)));
      ground = mix(ground, vec3(0.2, 0.45, 1.0) * (0.3 + 0.45 * fbm(p * 6.0)), area * 0.75);
      ground *= 0.12 + 1.1 * clamp(dot(vNormal, sunDir()), 0.0, 1.0);
      float lights = smoothstep(0.9, 0.96, noise(p * 46.0)) * area;
      float edge = pow(rimOf(vNormal, vView), 3.0);
      gl_FragColor = vec4((ground + vec3(0.6, 0.85, 1.0) * lights * 1.3 + uColor * edge * 0.5) * uDim, 1.0);
    }`,
} as const satisfies Record<PlanetStyle, string>;

/** Keyed by every style, so a world's style can be looked up whatever its family; only planet styles are here. */
export const PLANET_SHADERS: Partial<Record<CosmosStyle, string>> = Object.fromEntries(Object.entries(LOOKS).map(([style, look]) => [style, head + look]));
