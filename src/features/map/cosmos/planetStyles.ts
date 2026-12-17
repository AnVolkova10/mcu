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

/** Turns a point about the vertical axis: the ground of a world goes round under its light. */
const spin = /* glsl */ `
  vec3 spinY(vec3 p, float a) { return vec3(p.x * cos(a) + p.z * sin(a), p.y, -p.x * sin(a) + p.z * cos(a)); }
`;

/** Distance to the nearest and the second-nearest scattered point: the edges between cells are streets and cracks. */
const cells = /* glsl */ `
  vec2 cells(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    float d1 = 8.0;
    float d2 = 8.0;
    for (int x = -1; x <= 1; x++) {
      for (int y = -1; y <= 1; y++) {
        for (int z = -1; z <= 1; z++) {
          vec3 g = vec3(float(x), float(y), float(z));
          vec3 o = vec3(hash(i + g), hash(i + g + 19.1), hash(i + g + 47.3));
          float d = length(g + o - f);
          if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
        }
      }
    }
    return vec2(d1, d2);
  }
`;

/** A sun from the side: a third of the world stays in the dark, where its lights show. */
const sideSun = /* glsl */ `
  float sideLightOf(vec3 normal) { return clamp(dot(normal, normalize(vec3(-0.8, 0.32, 0.25))), 0.0, 1.0); }
`;

/** Sanctuary's rock: dark basalt, broken by fissures that glow in its color and pulse slowly, lit at the rim. */
const sanctuaryRock = /* glsl */ `
  ${cells}
  void main() {
    float stone = fbm(vPos * 3.0 + uSeed);
    vec2 c = cells(vPos * 3.4 + uSeed);
    float crack = (1.0 - smoothstep(0.0, 0.035, c.y - c.x)) * smoothstep(0.45, 0.7, fbm(vPos * 2.0 + uSeed + 5.0));
    vec3 col = mix(vec3(0.025, 0.02, 0.04), uColor * 0.3 + vec3(0.04, 0.035, 0.05), stone);
    float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    col *= 0.35 + light;
    float pulse = 0.65 + 0.35 * sin(uTime * 0.8 + c.x * 7.0);
    vec3 glow = mix(uColor, vec3(0.8, 0.7, 1.0), 0.2) * crack * 1.2 * pulse;
    float edge = pow(rimOf(vNormal, vView), 2.5);
    gl_FragColor = vec4((col + glow + uColor * edge * 0.6) * uDim, 1.0);
  }
`;

/**
 * The Dark World: black volcanic sand and gravel, dunes combed by the wind, ash blowing across it and, here and there,
 * a lava field still glowing. `uStill` stops its ground from turning, for the shapes that turn the whole world instead.
 */
const ashWaste = /* glsl */ `
  uniform float uStill;
  ${spin}
  ${cells}
  void main() {
    vec3 n = normalize(vPos);
    vec3 g = spinY(n, uTime * 0.008 * (1.0 - uStill));
    float ground = fbm(g * 3.5 + uSeed);
    float dunes = fbm(vec3(g.x * 9.0, g.y * 2.5, g.z * 9.0) + uSeed * 2.0);
    vec3 sand = mix(vec3(0.01, 0.01, 0.012), vec3(0.06, 0.056, 0.062), ground);
    sand = mix(sand, vec3(0.1, 0.095, 0.1), smoothstep(0.55, 0.8, dunes) * 0.5);
    vec2 c = cells(g * 5.0 + uSeed);
    float lava = (1.0 - smoothstep(0.0, 0.045, c.y - c.x)) * smoothstep(0.6, 0.72, fbm(g * 2.4 + uSeed + 3.0));
    float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    vec3 col = sand * (0.18 + 0.9 * light);
    float ash = smoothstep(0.55, 0.85, fbm(vec3(g.x * 2.0 + uTime * 0.03, g.y * 6.0, g.z * 2.0) + uSeed + 9.0));
    col = mix(col, vec3(0.16, 0.155, 0.165) * (0.3 + 0.7 * light), ash * 0.25);
    vec3 ember = vec3(1.0, 0.3, 0.05) * lava * (0.75 + 0.35 * sin(uTime * 1.3 + c.x * 9.0)) * 1.3;
    float edge = pow(rimOf(vNormal, vView), 3.0);
    gl_FragColor = vec4((col + ember + uColor * edge * 0.4) * uDim, 1.0);
  }
`;

/** Vanaheim's forest: dense canopy, winding rivers, meadows and low mist; `fires` adds its burning villages. */
const forestOf = (fires: boolean) => /* glsl */ `
  ${spin}
  void main() {
    vec3 n = normalize(vPos);
    vec3 g = spinY(n, uTime * 0.01);
    float canopy = fbm(g * 6.0 + uSeed);
    float fine = fbm(g * 22.0 + uSeed * 1.7);
    vec3 leaf = mix(vec3(0.05, 0.2, 0.07), uColor * 0.45, 0.3);
    vec3 col = mix(vec3(0.015, 0.07, 0.03), leaf, smoothstep(0.3, 0.75, canopy * 0.7 + fine * 0.3));
    float river = 1.0 - smoothstep(0.0, 0.011, abs(fbm(g * 2.2 + uSeed + 5.0) - 0.5));
    col = mix(col, vec3(0.03, 0.09, 0.13), river * 0.8);
    col = mix(col, vec3(0.22, 0.28, 0.1), smoothstep(0.72, 0.86, fbm(g * 4.0 + uSeed + 11.0)) * 0.45);
    float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    col *= 0.2 + light;
    ${fires ? `float camps = step(0.6, fbm(g * 3.0 + uSeed + 7.0));
    float smoke = smoothstep(0.5, 0.8, fbm(vec3(g.x * 7.0 + uTime * 0.05, g.y * 7.0 + uTime * 0.03, g.z * 7.0) + uSeed + 13.0)) * camps;
    col = mix(col, vec3(0.14, 0.13, 0.13) * (0.3 + 0.7 * light), smoke * 0.7);
    float heat = noise(g * 18.0 + uSeed);
    float spark = smoothstep(0.76, 0.9, heat) * camps;
    float flicker = 0.65 + 0.35 * sin(uTime * 6.0 + hash(floor(g * 18.0 + uSeed)) * 6.28);
    col += vec3(1.0, 0.35, 0.05) * smoothstep(0.62, 0.9, heat) * camps * 0.3;
    col += vec3(1.0, 0.5, 0.12) * spark * flicker * 2.2;` : ''}
    float mist = smoothstep(0.55, 0.85, fbm(vec3(g.x * 3.0 + uTime * 0.02, g.y * 3.0, g.z * 3.0) + uSeed + 2.0));
    col = mix(col, vec3(0.7, 0.78, 0.75) * (0.25 + 0.75 * light), mist * 0.3);
    float edge = pow(rimOf(vNormal, vView), 3.0);
    gl_FragColor = vec4((col + uColor * edge * 0.55) * uDim, 1.0);
  }
`;

/**
 * Knowhere: the severed head of a Celestial, dark bone and rock, with the lights of its mining city in its cracks, its eye
 * sockets and the open neck it is mined through. vPos is the head in its own space, its face along +z.
 */
const celestialRock = /* glsl */ `
  ${cells}
  float eyeGlow(vec3 q, vec3 at) { return 1.0 - smoothstep(0.05, 0.2, length(q - at)); }
  void main() {
    vec3 q = vPos;
    float bone = fbm(q * 4.0 + uSeed);
    vec3 col = mix(vec3(0.1, 0.07, 0.06), vec3(0.42, 0.33, 0.26), bone);
    vec2 c = cells(q * 9.0 + uSeed);
    float crack = 1.0 - smoothstep(0.0, 0.05, c.y - c.x);
    float lightsOn = smoothstep(0.5, 0.75, fbm(q * 3.0 + uSeed + 7.0));
    float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    col *= 0.18 + light * 0.9;
    vec3 warm = mix(vec3(1.0, 0.45, 0.18), vec3(1.0, 0.85, 0.4), fbm(q * 20.0 + uSeed));
    float eyes = max(eyeGlow(q, vec3(0.3, 0.15, 0.78)), eyeGlow(q, vec3(-0.3, 0.15, 0.78)));
    float neck = 1.0 - smoothstep(-0.7, -0.64, q.y);
    vec3 glow = warm * (crack * lightsOn * 0.8 + eyes * 1.4 + neck * (0.5 + crack * 1.2));
    glow += uColor * crack * 0.12;
    float edge = pow(rimOf(vNormal, vView), 2.6);
    gl_FragColor = vec4((col + glow + uColor * edge * 0.45) * uDim, 1.0);
  }
`;

/**
 * Morag: the pale chalk of an abandoned desert under a bright sky, broken by dark jagged rock, with pools in the hollows.
 * `uStill` holds the ground still, for when the whole world turns with its ruins (Worlds.tsx).
 */
const chalkDesert = /* glsl */ `
  ${cells}
  ${spin}
  uniform float uStill;
  void main() {
    vec3 p = spinY(normalize(vPos), uTime * 0.01 * (1.0 - uStill));
    float ground = fbm(p * 3.6 + uSeed);
    vec2 c = cells(p * 8.0 + uSeed);
    float spires = (1.0 - smoothstep(0.0, 0.16, c.y - c.x)) * smoothstep(0.45, 0.7, ground);
    float jag = smoothstep(0.62, 0.86, fbm(p * 15.0 + uSeed * 2.0));
    vec3 chalk = mix(vec3(0.5, 0.47, 0.42), vec3(0.74, 0.71, 0.64), fbm(p * 9.0 + uSeed + 3.0));
    vec3 col = mix(chalk, vec3(0.13, 0.12, 0.13), clamp(spires + jag * 0.55, 0.0, 1.0));
    float pool = smoothstep(0.6, 0.64, 1.0 - ground);
    col = mix(col, uColor * 0.75 + vec3(0.02, 0.05, 0.06), pool * 0.85);
    float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    col *= 0.2 + light * 0.9;
    float edge = pow(rimOf(vNormal, vView), 2.2);
    gl_FragColor = vec4((col + uColor * edge * 0.7) * uDim, 1.0);
  }
`;

/** Xandar: blue seas and green continents of garden cities under thin cloud, with warm city lights on its night side. */
const gardenWorld = /* glsl */ `
  ${cells}
  ${spin}
  void main() {
    vec3 p = spinY(normalize(vPos), uTime * 0.012);
    float land = smoothstep(0.47, 0.53, fbm(p * 2.4 + uSeed));
    vec3 sea = mix(uColor * 0.3, uColor * 0.65, fbm(p * 6.0 + uSeed + 2.0));
    vec3 green = mix(vec3(0.1, 0.38, 0.2), vec3(0.36, 0.62, 0.3), fbm(p * 10.0 + uSeed + 5.0));
    vec3 col = mix(sea, green, land);
    float cloud = smoothstep(0.56, 0.82, fbm(spinY(p, uTime * 0.02) * 3.5 + uSeed + 9.0));
    col = mix(col, vec3(0.93), cloud * 0.5);
    float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    vec3 lit = col * (0.14 + light);
    vec2 c = cells(p * 30.0 + uSeed);
    float city = land * (1.0 - smoothstep(0.0, 0.07, c.y - c.x)) * smoothstep(0.5, 0.75, fbm(p * 5.0 + uSeed + 11.0));
    float dark = 1.0 - smoothstep(0.0, 0.35, light);
    vec3 glow = vec3(1.0, 0.78, 0.42) * city * dark * 1.3;
    float edge = pow(rimOf(vNormal, vView), 2.0);
    gl_FragColor = vec4((lit + glow + uColor * edge * 0.8) * uDim, 1.0);
  }
`;

/** The planet of the Grunds: cracked red-brown rock, pink sandstone mesas with their cliffs, dark boulders, and the pale blue of its sky at the edge. */
const redDesert = /* glsl */ `
  ${cells}
  ${spin}
  void main() {
    vec3 p = spinY(normalize(vPos), uTime * 0.012);
    vec2 c = cells(p * 11.0 + uSeed);
    float crack = 1.0 - smoothstep(0.0, 0.05, c.y - c.x);
    vec3 rock = mix(vec3(0.2, 0.04, 0.016), vec3(0.4, 0.085, 0.035), fbm(p * 8.0 + uSeed + 2.0));
    float field = fbm(p * 3.6 + uSeed + 7.0);
    float mesa = smoothstep(0.62, 0.64, field);
    float cliff = smoothstep(0.58, 0.62, field) * (1.0 - mesa);
    vec3 sand = mix(vec3(0.55, 0.16, 0.12), vec3(0.72, 0.27, 0.2), fbm(p * 14.0 + uSeed));
    vec3 col = mix(rock, sand, mesa);
    col = mix(col, vec3(0.09, 0.016, 0.01), cliff * 0.85);
    col *= 1.0 - crack * 0.55 * (1.0 - mesa);
    vec2 b = cells(p * 26.0 + uSeed + 5.0);
    col = mix(col, vec3(0.025, 0.014, 0.012), (1.0 - smoothstep(0.08, 0.14, b.x)) * 0.85 * (1.0 - mesa));
    float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    float edge = pow(rimOf(vNormal, vView), 2.4);
    gl_FragColor = vec4((col * (0.2 + light) + vec3(0.3, 0.52, 0.95) * edge * 0.6) * uDim, 1.0);
  }
`;

/**
 * Gangalor: a jungle canopy in deep greens, yellow and orange flowers, and mud pools that shine violet like oil, more where
 * they are seen at a slant. The pools give off their own violet light, brightest on the night side.
 */
const glowingMud = /* glsl */ `
  ${cells}
  ${spin}
  void main() {
    vec3 p = spinY(normalize(vPos), uTime * 0.01);
    float canopy = fbm(p * 6.0 + uSeed);
    float fine = fbm(p * 22.0 + uSeed * 1.7);
    vec3 leaf = mix(vec3(0.035, 0.15, 0.04), uColor * 0.4, 0.25);
    vec3 col = mix(vec3(0.01, 0.045, 0.016), leaf, smoothstep(0.3, 0.75, canopy * 0.7 + fine * 0.3));
    vec2 f = cells(p * 18.0 + uSeed + 3.0);
    float flower = (1.0 - smoothstep(0.12, 0.3, f.x)) * smoothstep(0.55, 0.62, fbm(p * 7.0 + uSeed + 6.0));
    vec3 bloom = mix(vec3(1.0, 0.55, 0.03), vec3(1.0, 0.22, 0.02), fbm(p * 30.0 + uSeed));
    col = mix(col, bloom * 0.7, flower * 0.8);
    float field = fbm(p * 3.0 + uSeed + 11.0);
    float pool = smoothstep(0.6, 0.63, field);
    float swirl = fbm(p * 12.0 + vec3(uTime * 0.05, 0.0, -uTime * 0.04) + uSeed);
    vec3 oil = 0.5 + 0.5 * cos(6.2832 * (swirl * 1.4 + vec3(0.0, 0.33, 0.67)));
    float slant = rimOf(vNormal, vView);
    vec3 slick = mix(vec3(0.13, 0.015, 0.26), oil * vec3(0.6, 0.22, 0.9), 0.3 + 0.45 * slant);
    col = mix(col, mix(vec3(0.02, 0.01, 0.015), slick, 0.8), pool);
    float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    vec3 lit = col * (0.2 + light);
    float dark = 1.0 - smoothstep(0.0, 0.4, light);
    lit += (vec3(0.5, 0.05, 1.0) + oil * vec3(0.4, 0.15, 0.5)) * pool * (0.3 + 0.8 * dark) * (0.75 + 0.25 * sin(uTime * 1.3 + swirl * 9.0));
    float edge = pow(rimOf(vNormal, vView), 2.6);
    gl_FragColor = vec4((lit + uColor * edge * 0.5) * uDim, 1.0);
  }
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
  // Hala, capital of the Kree: the whole world is one city. Its blocks and streets show by day, and at night, on the
  // dark third, the streets light up.
  city: /* glsl */ `
    ${spin}
    ${cells}
    ${sideSun}
    void main() {
      vec3 n = normalize(vPos);
      vec3 g = spinY(n, uTime * 0.015);
      vec2 big = cells(g * 6.0 + uSeed);
      vec2 small = cells(g * 18.0 + uSeed * 2.0);
      float street = 1.0 - smoothstep(0.02, 0.07, big.y - big.x);
      float lane = 1.0 - smoothstep(0.015, 0.05, small.y - small.x);
      float block = hash(floor(g * 6.0 + uSeed));
      vec3 roofs = mix(uColor * 0.08 + vec3(0.03, 0.035, 0.045), uColor * 0.22 + vec3(0.04), block);
      vec3 surface = mix(roofs, uColor * 0.5, street * 0.5 + lane * 0.2);
      float light = sideLightOf(vNormal);
      surface *= 0.15 + light;
      float night = 1.0 - smoothstep(0.0, 0.35, light);
      vec3 lights = (vec3(1.0, 0.8, 0.5) * street * 1.4 + mix(vec3(1.0, 0.8, 0.5), uColor, 0.5) * lane * 0.6) * night;
      float edge = pow(rimOf(vNormal, vView), 3.0);
      gl_FragColor = vec4((surface + lights + uColor * edge * 1.3) * uDim, 1.0);
    }`,
  // Torfa, the border world where the Skrulls ambush Starforce: dark rock under drifting fog, its settlements still
  // burning from the bombing of Ronan's Accusers, the fires showing through the fog.
  'fog-fires': /* glsl */ `
    ${spin}
    ${cells}
    vec3 torfaGround(vec3 n) {
      vec3 q = n * 2.2 + uSeed;
      float rock = fbm(q * 2.0 + fbm(q));
      return mix(vec3(0.045, 0.05, 0.045), uColor * 0.2, smoothstep(0.3, 0.7, rock));
    }
    vec3 torfaMist() { return mix(vec3(0.6, 0.66, 0.64), uColor * 0.7, 0.2); }
    void main() {
      vec3 n = normalize(vPos);
      float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
      vec2 c = cells(n * 5.0 + uSeed);
      float crater = 1.0 - smoothstep(0.0, 0.28, c.x);
      float settlement = smoothstep(0.62, 0.78, fbm(n * 7.0 + uSeed * 2.0));
      float flicker = 0.6 + 0.4 * sin(uTime * 4.0 + hash(floor(n * 60.0)) * 6.28);
      float embers = settlement * step(0.55, hash(floor(n * 90.0))) * flicker;
      float smoke = smoothstep(0.5, 0.8, fbm(n * 4.0 + vec3(uTime * 0.03, 0.0, 0.0))) * settlement;
      vec3 fire = vec3(1.0, 0.45, 0.12) * (embers * 1.8 + settlement * 0.35);
      float fog = smoothstep(0.38, 0.72, fbm(spinY(n, uTime * 0.025) * 2.6 + vec3(0.0, uTime * 0.01, uSeed)));
      vec3 surface = mix(torfaGround(n) * (1.0 - crater * 0.6 - smoke * 0.4), torfaMist(), fog * 0.7) * (0.22 + 0.9 * light);
      float edge = pow(rimOf(vNormal, vView), 2.0);
      gl_FragColor = vec4((surface + fire * (1.0 - fog * 0.55) + torfaMist() * edge * 0.7) * uDim, 1.0);
    }`,
  // The Skrull homeworld, whose air takes the Fantastic Four's powers away: thick green clouds that swirl and hide the ground.
  toxic: /* glsl */ `
    void main() {
      vec3 n = normalize(vPos);
      float warp = fbm(n * 3.0 + vec3(0.0, uTime * 0.02, uSeed));
      float bands = fbm(vec3(n.x * 1.6, n.y * 6.0 + warp * 1.8, n.z * 1.6) + uSeed);
      vec3 surface = mix(uColor * 0.2, mix(uColor, vec3(0.8, 1.0, 0.55), 0.35), smoothstep(0.3, 0.8, bands));
      surface *= 0.28 + clamp(dot(vNormal, sunDir()), 0.0, 1.0);
      float edge = pow(rimOf(vNormal, vView), 1.8);
      gl_FragColor = vec4((surface + mix(uColor, vec3(0.7, 1.0, 0.5), 0.3) * edge * 1.6) * uDim, 1.0);
    }`,
  // D'Bari, destroyed by the Dark Phoenix: burnt crust over fire, its cracks glowing. The pieces of the world wear it
  // (Worlds.tsx); uHeat says how much the cracks still burn.
  shattered: /* glsl */ `
    uniform float uHeat;
    ${cells}
    void main() {
      vec3 n = normalize(vPos);
      vec2 c = cells(n * 4.0 + uSeed);
      float crack = 1.0 - smoothstep(0.0, 0.06, c.y - c.x);
      vec2 f = cells(n * 11.0 + uSeed * 2.0);
      float fine = 1.0 - smoothstep(0.0, 0.04, f.y - f.x);
      vec3 rock = mix(vec3(0.06, 0.045, 0.04), vec3(0.18, 0.12, 0.09), fbm(n * 6.0 + uSeed));
      vec3 surface = rock * (0.25 + 0.9 * clamp(dot(vNormal, sunDir()), 0.0, 1.0));
      float pulse = 0.75 + 0.25 * sin(uTime * 2.0 + c.x * 6.0);
      vec3 lava = mix(uColor, vec3(1.0, 0.85, 0.4), 0.35) * (crack * 1.6 + fine * 0.5) * pulse * uHeat;
      float edge = pow(rimOf(vNormal, vView), 3.0);
      gl_FragColor = vec4((surface + lava + uColor * edge * 0.8 * uHeat) * uDim, 1.0);
    }`,
  // Elysian, the world of two suns: each lights its own side, warm and cool, with a dark band between. The suns sit in
  // the world's own space (Worlds.tsx), so the light agrees with them from any side.
  'twin-suns': /* glsl */ `
    uniform vec3 uSunA;
    uniform vec3 uSunB;
    ${spin}
    void main() {
      vec3 n = normalize(vPos);
      vec3 q = n * 2.0 + uSeed;
      float height = fbm(q + 0.5 * fbm(q * 2.0));
      float land = smoothstep(0.46, 0.5, height);
      vec3 surface = mix(uColor * 0.12, mix(uColor * 0.55, vec3(0.75, 0.85, 0.6), 0.3), land);
      float clouds = smoothstep(0.6, 0.78, fbm(spinY(n, uTime * 0.02) * 3.0 + uSeed + 5.0));
      surface = mix(surface, vec3(1.0), clouds * 0.6);
      float a = clamp(dot(n, normalize(uSunA)), 0.0, 1.0);
      float b = clamp(dot(n, normalize(uSunB)), 0.0, 1.0);
      vec3 lit = surface * (0.1 + vec3(1.0, 0.8, 0.55) * a + vec3(0.6, 0.75, 1.0) * b * 0.9);
      float edge = pow(rimOf(vNormal, vView), 3.0);
      gl_FragColor = vec4((lit + uColor * edge) * uDim, 1.0);
    }`,
  // Ego, the living planet: a face carved in dark, cracked rock, with angry brows, deep sockets, cheekbones, the nose,
  // the mouth, lines on the forehead and a beard, all drawn as heights that bend the light, and eyes of fire. The face
  // looks out along +z and the world turns it toward the camera (Worlds.tsx); its light sits in the world's own space.
  face: /* glsl */ `
    ${cells}
    float segDist(vec2 p, vec2 a, vec2 b) {
      vec2 pa = p - a;
      vec2 ba = b - a;
      float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
      return length(pa - ba * h);
    }
    float ridge(float d, float w) { return exp(-(d * d) / (w * w)); }
    float blob(vec2 p, vec2 c, vec2 r) { vec2 q = (p - c) / r; return exp(-dot(q, q)); }
    // Hair runs down in strands, bent a little by a slow warp.
    float strands(vec2 p) { return fbm(vec3(p.x * 17.0 + 2.2 * fbm(vec3(p * 3.0, uSeed)), p.y * 2.4, uSeed + 3.0)); }
    // Where the beard grows: chin, jaw, sideburns, and the mustache over the mouth.
    float beardOf(vec2 p) {
      float chin = blob(p, vec2(0.0, -0.68), vec2(0.52, 0.32));
      float jaw = blob(p, vec2(-0.44, -0.42), vec2(0.2, 0.32)) + blob(p, vec2(0.44, -0.42), vec2(0.2, 0.32));
      float side = blob(p, vec2(-0.68, 0.0), vec2(0.14, 0.46)) + blob(p, vec2(0.68, 0.0), vec2(0.14, 0.46));
      float stache = blob(p, vec2(-0.15, -0.31), vec2(0.18, 0.055)) + blob(p, vec2(0.15, -0.31), vec2(0.18, 0.055));
      return clamp((chin + jaw + side) * 1.4 + stache, 0.0, 1.0);
    }
    float faceHeight(vec2 p) {
      float h = 0.0;
      h += 1.15 * ridge(segDist(p, vec2(-0.07, 0.19), vec2(-0.5, 0.34)), 0.07);
      h += 1.15 * ridge(segDist(p, vec2(0.07, 0.19), vec2(0.5, 0.34)), 0.07);
      h -= 0.95 * (blob(p, vec2(-0.27, 0.09), vec2(0.13, 0.07)) + blob(p, vec2(0.27, 0.09), vec2(0.13, 0.07)));
      h += 0.5 * (blob(p, vec2(-0.34, -0.1), vec2(0.15, 0.1)) + blob(p, vec2(0.34, -0.1), vec2(0.15, 0.1)));
      h += 0.85 * ridge(segDist(p, vec2(0.0, 0.17), vec2(0.0, -0.16)), 0.055);
      h += 0.8 * blob(p, vec2(0.0, -0.19), vec2(0.09, 0.07));
      h -= 0.35 * (blob(p, vec2(-0.055, -0.245), vec2(0.03, 0.02)) + blob(p, vec2(0.055, -0.245), vec2(0.03, 0.02)));
      h -= 0.6 * blob(p, vec2(0.0, -0.41), vec2(0.2, 0.04));
      h += 0.08 * sin(p.y * 70.0) * blob(p, vec2(0.0, 0.48), vec2(0.34, 0.08));
      return mix(h, 0.3 + 0.5 * strands(p), beardOf(p) * 0.85);
    }
    float eyesAt(vec2 p, vec2 size) { return blob(p, vec2(-0.27, 0.09), size) + blob(p, vec2(0.27, 0.09), size); }
    void main() {
      vec3 n = normalize(vPos);
      float front = smoothstep(0.3, 0.62, n.z);
      vec2 p = n.xy;
      float e = 0.004;
      float h = faceHeight(p);
      vec3 slope = vec3(faceHeight(p + vec2(e, 0.0)) - h, faceHeight(p + vec2(0.0, e)) - h, 0.0) / e;
      vec3 bent = normalize(n - slope * 0.05 * front);
      // Dark rock, a little pocked, and cracked all over.
      vec2 c = cells(n * 7.0 + uSeed);
      float bowl = 1.0 - smoothstep(0.0, 0.3, c.x);
      float lip = smoothstep(0.24, 0.32, c.x) * (1.0 - smoothstep(0.32, 0.4, c.x));
      float pocks = mix(1.0 - front * 0.85, 1.0, 0.3);
      vec3 surface = mix(uColor * 0.2, uColor * 0.72, fbm(n * 4.0 + uSeed)) * 0.6;
      surface *= 1.0 - (bowl * 0.55 - lip * 0.35) * pocks;
      vec2 k = cells(n * 5.0 + uSeed + 9.0);
      surface *= 1.0 - 0.75 * (1.0 - smoothstep(0.0, 0.035, k.y - k.x));
      vec3 hair = uColor * 0.51 * (0.5 + 0.65 * strands(p));
      surface = mix(surface, hair, beardOf(p) * front);
      surface *= 0.16 + 1.08 * clamp(dot(bent, sunDir()), 0.0, 1.0);
      surface *= 1.0 - 0.45 * eyesAt(p, vec2(0.13, 0.07)) * front;
      float eyes = eyesAt(p, vec2(0.075, 0.034)) * front;
      float pulse = 0.85 + 0.15 * sin(uTime * 1.3);
      vec3 fire = vec3(1.0, 0.55, 0.2) * (smoothstep(0.35, 0.8, eyes) * 2.6 + eyes * 1.4) * pulse;
      float edge = pow(rimOf(vNormal, vView), 3.0);
      gl_FragColor = vec4((surface + fire + uColor * edge * 0.72) * uDim, 1.0);
    }`,
  // Asgard, the city on top of the floating island: blocks of gold, avenues out from the palace, a ring road and two
  // canals, the lamps of its towers, and the stone rim where the water spills over the edge. The island is a disc in its
  // own x-y plane, of radius uR (Worlds.tsx).
  island: /* glsl */ `
    uniform float uR;
    ${cells}
    void main() {
      vec2 p = vPos.xy / uR;
      float r = length(p);
      float a = r > 0.001 ? atan(p.y, p.x) : 0.0;
      vec2 c = cells(vec3(p * 13.0, uSeed));
      float street = 1.0 - smoothstep(0.02, 0.07, c.y - c.x);
      float avenue = (1.0 - smoothstep(0.0, 0.045, abs(sin(a * 4.0)) * r)) * smoothstep(0.12, 0.2, r);
      float ring = 1.0 - smoothstep(0.0, 0.018, abs(r - 0.56));
      float canal = clamp((1.0 - smoothstep(0.0, 0.022, abs(r - 0.38))) + (1.0 - smoothstep(0.0, 0.022, abs(r - 0.76))), 0.0, 1.0);
      float block = hash(floor(vec3(p * 13.0, uSeed)));
      vec3 gold = mix(uColor * 0.42, mix(uColor, vec3(1.0, 0.96, 0.84), 0.38), block);
      vec3 ground = mix(gold, uColor * 0.16, clamp(street * 0.65 + avenue * 0.8 + ring * 0.6, 0.0, 1.0));
      ground = mix(ground, vec3(0.04, 0.12, 0.26), canal);
      float stone = smoothstep(0.9, 0.95, r);
      ground = mix(ground, uColor * 0.22 + vec3(0.05, 0.04, 0.03), stone);
      float palace = 1.0 - smoothstep(0.0, 0.16, r);
      ground = mix(ground, mix(uColor, vec3(1.0, 0.97, 0.88), 0.5), palace);
      ground *= 0.35 + 0.85 * clamp(dot(vNormal, sunDir()), 0.0, 1.0);
      float lamps = smoothstep(0.88, 0.97, noise(vec3(p * 70.0, uSeed))) * (1.0 - stone) * (1.0 - canal);
      float twinkle = 0.7 + 0.3 * sin(uTime * 3.0 + hash(floor(vec3(p * 70.0, uSeed))) * 6.28);
      float spill = (1.0 - smoothstep(0.0, 0.02, abs(r - 0.97))) * (0.6 + 0.4 * noise(vec3(a * 30.0, uTime * 2.0, 0.0)));
      gl_FragColor = vec4((ground + vec3(1.0, 0.88, 0.6) * lamps * twinkle + vec3(0.75, 0.9, 1.0) * spill * 0.45 + uColor * palace * 0.35) * uDim, 1.0);
    }`,
  // Jotunheim: dark ice and rock, frost at the poles, crevasses that glow a cold blue and snow blowing across it. The
  // pieces breaking off it wear the same ice (Worlds.tsx).
  crumbling: /* glsl */ `
    ${spin}
    ${cells}
    void main() {
      vec3 n = normalize(vPos);
      vec3 g = spinY(n, uTime * 0.01);
      vec2 c = cells(g * 4.5 + uSeed);
      float crack = 1.0 - smoothstep(0.0, 0.05, c.y - c.x);
      vec2 f = cells(g * 12.0 + uSeed * 2.0);
      float fine = 1.0 - smoothstep(0.0, 0.03, f.y - f.x);
      float ice = fbm(g * 3.0 + uSeed);
      vec3 frost = mix(uColor * 0.25, vec3(0.7, 0.84, 0.92), 0.3);
      vec3 surface = mix(vec3(0.02, 0.035, 0.06), frost, smoothstep(0.4, 0.85, ice) * 0.4);
      surface = mix(surface, vec3(0.75, 0.86, 0.96), smoothstep(0.75, 0.97, abs(n.y)) * 0.35);
      float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
      surface *= 0.12 + 0.85 * light;
      float pulse = 0.8 + 0.2 * sin(uTime * 0.8 + c.x * 5.0);
      vec3 glow = mix(uColor, vec3(0.85, 0.97, 1.0), 0.3) * (crack * 1.1 + fine * 0.25) * pulse;
      float snow = smoothstep(0.55, 0.85, fbm(vec3(g.x * 2.0 + uTime * 0.05, g.y * 7.0, g.z * 2.0) + uSeed + 7.0));
      surface = mix(surface, vec3(0.8, 0.9, 1.0) * (0.25 + 0.6 * light), snow * 0.25);
      float edge = pow(rimOf(vNormal, vView), 3.0);
      gl_FragColor = vec4((surface + glow * (1.0 - snow * 0.6) + uColor * edge * 0.6) * uDim, 1.0);
    }`,
  // Sanctuary, Thanos's domain at the edge of the stars: the rock under his throne. Its shape, with the throne, the crags,
  // the belt of rocks and the nebula, is in Worlds.tsx.
  throne: sanctuaryRock,
  // Svartalfheim, the Dark World: its ash waste, under the wrecks of the Dark Elf fleet (the wrecks are in Worlds.tsx).
  'ship-graveyard': ashWaste,
  // Vanaheim: its forest, with its villages burning.
  'burning-forest': forestOf(true),
  // Knowhere: the Celestial's head, its city lit in the cracks and the eyes, before its nebula (the shape is in Worlds.tsx).
  'head-in-nebula': celestialRock,
  // Morag: its chalk desert, with the ruined temple of the Orb (the ruins are in Worlds.tsx).
  'temple-ruins': chalkDesert,
  // Xandar: its garden world, ringed by the Nova Corps' Starblasters (the ring is in Worlds.tsx).
  'nova-fleet': gardenWorld,
  // The planet of the Grunds: its red desert of rock and sandstone mesas.
  'red-desert': redDesert,
  // Gangalor: its jungle with the mud pools alight in violet (its glow is in Worlds.tsx).
  'glowing-mud': glowingMud,
} as const satisfies Record<PlanetStyle, string>;

/** Asgard's golden towers and Heimdall's observatory: brighter toward their tips (a cone's and a dome's uv.y is 1 there). */
export const spireFragment = head + /* glsl */ `
  varying vec2 vUv;
  void main() {
    float t = clamp(vUv.y, 0.0, 1.0);
    vec3 col = mix(uColor * 0.5, mix(uColor, vec3(1.0, 0.97, 0.88), 0.55), t);
    float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    float edge = pow(rimOf(vNormal, vView), 2.0);
    gl_FragColor = vec4((col * (0.45 + 0.8 * light) + uColor * edge * 0.8 + vec3(1.0, 0.95, 0.8) * smoothstep(0.85, 1.0, t) * 0.6) * uDim, 1.0);
  }
`;

/** The rock under Asgard: dark stone with veins of gold, hanging into the void. */
export const islandRockFragment = head + cells + /* glsl */ `
  void main() {
    float stone = fbm(vPos * 3.0 + uSeed);
    vec2 c = cells(vPos * 4.0 + uSeed);
    float vein = 1.0 - smoothstep(0.0, 0.04, c.y - c.x);
    vec3 col = mix(vec3(0.07, 0.06, 0.06), vec3(0.24, 0.2, 0.16), stone);
    col *= 0.3 + 0.9 * clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    float edge = pow(rimOf(vNormal, vView), 2.5);
    gl_FragColor = vec4((col + uColor * vein * 0.45 + uColor * edge * 0.35) * uDim, 1.0);
  }
`;

/** The water falling off every side of Asgard into the void: streaks running down a cylinder, fading into mist. */
export const fallsFragment = head + /* glsl */ `
  varying vec2 vUv;
  void main() {
    float down = 1.0 - vUv.y;
    float streak = fbm(vec3(vUv.x * 160.0, vUv.y * 3.0 + uTime * 0.9, uSeed));
    float sheet = smoothstep(0.35, 0.75, streak);
    float fade = (1.0 - smoothstep(0.0, 1.0, down)) * smoothstep(0.0, 0.04, vUv.y);
    vec3 col = mix(vec3(0.55, 0.75, 1.0), vec3(1.0), sheet * 0.6);
    float a = (0.18 + 0.7 * sheet) * fade;
    gl_FragColor = vec4(col * a * uDim, a);
  }
`;

/** The Bifröst: a bridge of light in every color, along its uv.x, with pulses running out toward the observatory. */
export const bifrostFragment = head + /* glsl */ `
  varying vec2 vUv;
  vec3 rainbow(float h) { return 0.5 + 0.5 * cos(6.28318 * (h + vec3(0.0, 0.33, 0.67))); }
  void main() {
    float across = vUv.y;
    vec3 col = rainbow(across * 0.85 + 0.02);
    float pulse = 0.65 + 0.35 * sin(vUv.x * 60.0 - uTime * 4.0);
    float sides = smoothstep(0.0, 0.18, across) * (1.0 - smoothstep(0.82, 1.0, across));
    float a = sides * pulse;
    gl_FragColor = vec4(col * a * 1.4 * uDim, a);
  }
`;

/** Elysian's moons: grey stone lit by its two suns, which the moons see from the same side as the world. */
export const moonRockFragment = head + /* glsl */ `
  uniform vec3 uSunA;
  uniform vec3 uSunB;
  void main() {
    vec3 n = normalize(vPos);
    vec3 stone = mix(vec3(0.22, 0.21, 0.24), vec3(0.55, 0.53, 0.58), fbm(n * 5.0 + uSeed));
    float a = clamp(dot(n, normalize(uSunA)), 0.0, 1.0);
    float b = clamp(dot(n, normalize(uSunB)), 0.0, 1.0);
    gl_FragColor = vec4(stone * (0.08 + a * 0.9 + b * 0.6) * uDim, 1.0);
  }
`;

/** Thanos's throne and its steps: dark metal, lit at the edges in Sanctuary's color. */
export const throneFragment = head + /* glsl */ `
  void main() {
    float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    vec3 metal = mix(vec3(0.015, 0.013, 0.02), vec3(0.09, 0.08, 0.11), light);
    float edge = pow(rimOf(vNormal, vView), 2.0);
    gl_FragColor = vec4((metal + uColor * edge) * uDim, 1.0);
  }
`;

/** The nebula of Sanctuary's sky: wisps of blue and violet that drift slowly, thinning out toward the edge. */
export const nebulaFragment = head + /* glsl */ `
  varying vec2 vUv;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float t = uTime * 0.015;
    vec3 q = vec3(p * 1.6, uSeed);
    float warp = fbm(q + vec3(t, -t, 0.0));
    float cloud = fbm(q * 1.4 + vec3(warp * 1.7, warp * 1.1 + t, 2.0));
    float wisps = smoothstep(0.42, 0.82, cloud);
    float body = 1.0 - smoothstep(0.25, 1.0, r);
    vec3 col = mix(vec3(0.12, 0.2, 0.55), uColor * 1.1, smoothstep(0.45, 0.85, cloud));
    col += vec3(0.9, 0.85, 1.0) * smoothstep(0.78, 0.95, cloud) * 0.35;
    float a = wisps * body * 0.85;
    gl_FragColor = vec4(col * a * uDim, a);
  }
`;

/** The Dark Elf ships: black hulls, their edges catching the light, and a dim red glow along their slits. */
export const darkHullFragment = head + /* glsl */ `
  varying vec2 vUv;
  void main() {
    float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    vec3 hull = mix(vec3(0.012, 0.012, 0.016), vec3(0.08, 0.08, 0.09), light);
    float slit = smoothstep(0.47, 0.5, vUv.x) * (1.0 - smoothstep(0.5, 0.53, vUv.x));
    float edge = pow(rimOf(vNormal, vView), 2.0);
    gl_FragColor = vec4((hull + vec3(1.0, 0.18, 0.08) * slit * 0.9 + uColor * edge * 0.35) * uDim, 1.0);
  }
`;

/** Knowhere's sky: a nebula in red and amber, the colours its effects team says matter there. */
export const emberNebulaFragment = head + /* glsl */ `
  varying vec2 vUv;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float t = uTime * 0.015;
    vec3 q = vec3(p * 1.6, uSeed);
    float warp = fbm(q + vec3(t, -t, 0.0));
    float cloud = fbm(q * 1.4 + vec3(warp * 1.7, warp * 1.1 + t, 2.0));
    float wisps = smoothstep(0.34, 0.76, cloud);
    float body = 1.0 - smoothstep(0.3, 1.0, r);
    vec3 col = mix(vec3(0.5, 0.08, 0.06), vec3(0.98, 0.62, 0.12), smoothstep(0.45, 0.85, cloud));
    col += vec3(1.0, 0.9, 0.7) * smoothstep(0.78, 0.95, cloud) * 0.3;
    float a = wisps * body;
    gl_FragColor = vec4(col * a * uDim, a);
  }
`;

/** The Nova Corps' Starblasters around Xandar: gold hulls, bright where they face the light. */
export const starblasterFragment = head + /* glsl */ `
  void main() {
    float light = clamp(dot(vNormal, sunDir()), 0.0, 1.0);
    vec3 gold = vec3(1.0, 0.8, 0.35);
    float edge = pow(rimOf(vNormal, vView), 2.0);
    gl_FragColor = vec4((gold * (0.35 + light * 0.9) + gold * edge * 0.8) * uDim, 1.0);
  }
`;

/** Keyed by every style, so a world's style can be looked up whatever its family; only planet styles are here. */
export const PLANET_SHADERS = Object.fromEntries(Object.entries(LOOKS).map(([style, look]) => [style, head + look])) as Record<PlanetStyle, string> & Partial<Record<CosmosStyle, string>>;
