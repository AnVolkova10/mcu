/**
 * Doors to other dimensions with a look of their own. Every door starts as the family's swirl; on entering the Cosmos
 * it unwinds in a spiral into its own look, in its own color (`Portal`, in CosmicBody.tsx, times the opening).
 * Guards as in shaders.ts: atan() only away from the center, no pow() of a negative base, and smoothstep() always with
 * its first edge below the second.
 */
import type { CosmosStyle, PortalStyle } from '@/domain/schema';
import { noise } from './shaders';

/** The family's swirl: what every door looks like while closed. */
const swirl = /* glsl */ `
  vec4 swirl(vec2 p, float r) {
    float a = r > 0.001 ? atan(p.y, p.x) : 0.0;
    float arms = sin(a * 5.0 + r * 15.0 - uTime * 1.8) * 0.5 + 0.5;
    float inner = 1.0 - smoothstep(0.0, 0.92, r);
    vec3 color = mix(uColor * 0.5, vec3(1.0), inner * inner * inner) + uColor * arms * 0.55;
    float alpha = (1.0 - smoothstep(0.82, 1.0, r)) * (0.3 + 0.7 * mix(arms, 1.0, inner));
    return vec4(color, alpha);
  }
`;

/** Each look is a function `own(p, r)` that returns color and alpha; p runs from -1 to 1 across the door. */
const LOOKS = {
  /** A mind: clouds that drift and turn slowly around a soft light. */
  nebula: /* glsl */ `
    vec4 own(vec2 p, float r) {
      float turn = uTime * 0.06;
      vec2 q = vec2(p.x * cos(turn) - p.y * sin(turn), p.x * sin(turn) + p.y * cos(turn));
      float t = uTime * 0.12;
      float clouds = fbm(vec3(q * 2.2, t));
      float wisps = fbm(vec3(q * 4.6 + clouds * 1.6, t * 1.6 + 4.0));
      float shape = smoothstep(0.42, 0.78, clouds * 0.55 + wisps * 0.55);
      float glow = 1.0 - smoothstep(0.0, 0.7, r);
      vec3 color = mix(uColor * 0.3, uColor * 1.3, shape) + vec3(1.0) * glow * glow * glow * 0.55;
      return vec4(color, (1.0 - smoothstep(0.82, 1.0, r)) * (0.3 + 0.7 * max(shape, glow)));
    }`,
  /** Time: a slow ring of doors to other moments. */
  doors: /* glsl */ `
    vec4 own(vec2 p, float r) {
      float a = r > 0.001 ? atan(p.y, p.x) : 0.0;
      float sector = 6.2831853 / 12.0;
      float turn = a + uTime * 0.12;
      float slot = mod(floor(turn / sector), 12.0);
      float aside = abs(mod(turn, sector) - sector * 0.5);
      float door = (1.0 - smoothstep(0.075, 0.105, aside)) * smoothstep(0.5, 0.54, r) * (1.0 - smoothstep(0.76, 0.8, r));
      float lit = 0.55 + 0.45 * sin(slot * 7.31 + uTime * 1.2);
      float core = 1.0 - smoothstep(0.0, 0.45, r);
      vec3 color = uColor * 0.1 + uColor * 1.7 * door * lit + vec3(0.85, 0.92, 1.0) * core * core * core * core * 0.45;
      return vec4(color, (1.0 - smoothstep(0.82, 1.0, r)) * (0.6 + 0.4 * door));
    }`,
  /** Antimatter: a dark door crossed by lightning. Ridged noise draws thin lines where the field crosses its middle. */
  crackle: /* glsl */ `
    vec4 own(vec2 p, float r) {
      float ridge = 1.0 - abs(fbm(vec3(p * 2.4, uTime * 0.3)) * 2.0 - 1.0);
      float fine = 1.0 - abs(fbm(vec3(p * 4.8 + 7.0, uTime * 0.45)) * 2.0 - 1.0);
      float bolts = pow(ridge, 14.0) + pow(fine, 18.0) * 0.6;
      float rim = smoothstep(0.55, 0.95, r);
      vec3 color = vec3(0.005, 0.0, 0.02) + uColor * 1.6 * bolts + uColor * rim * rim * 0.6;
      return vec4(color, (1.0 - smoothstep(0.82, 1.0, r)) * 0.9);
    }`,
  /** A demon's domain: more fire at the bottom, with tongues that lick upward. */
  flames: /* glsl */ `
    vec4 own(vec2 p, float r) {
      vec2 q = vec2(p.x * 2.2, p.y * 1.6 - uTime * 0.9);
      float heat = fbm(vec3(q, uTime * 0.3)) * 0.85 + (0.55 - p.y * 0.45) * 0.6;
      float flame = smoothstep(0.5, 0.8, heat);
      float tips = smoothstep(0.78, 0.95, heat);
      vec3 color = mix(uColor * 0.12, uColor * 1.3, flame) + vec3(1.0, 0.75, 0.95) * tips * 0.7;
      return vec4(color, (1.0 - smoothstep(0.82, 1.0, r)) * (0.35 + 0.65 * flame));
    }`,
  /** The void between dimensions: an empty dark door with fine dust. */
  hollow: /* glsl */ `
    vec4 own(vec2 p, float r) {
      float dust = smoothstep(0.9, 0.94, noise(vec3(p * 26.0, uTime * 0.12))) * smoothstep(0.15, 0.7, r);
      vec3 color = vec3(0.012) + uColor * smoothstep(0.62, 0.86, r) + vec3(0.85) * dust * 0.5;
      return vec4(color, (1.0 - smoothstep(0.82, 1.0, r)) * 0.94);
    }`,
  /** Television: static, scanlines and a rolling band. */
  snow: /* glsl */ `
    float grainOf(vec2 cell) { return fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453); }
    vec4 own(vec2 p, float r) {
      vec2 uv = p * 0.5 + 0.5;
      float grain = grainOf(floor(uv * 80.0) + floor(uTime * 12.0) * 1.37);
      float lines = 0.75 + 0.25 * sin(uv.y * 200.0);
      float band = 1.0 - smoothstep(0.0, 0.05, abs(fract(uv.y - uTime * 0.2) - 0.5));
      vec3 color = uColor * (0.2 + grain * 0.95) * lines + uColor * band * 0.7;
      return vec4(color, (1.0 - smoothstep(0.82, 1.0, r)) * 0.92);
    }`,
  /** A hidden city: a gate against golden light, with rays turning behind it and motes rising. */
  gate: /* glsl */ `
    float block(vec2 p, vec2 center, vec2 size) {
      vec2 d = abs(p - center) - size;
      return 1.0 - smoothstep(0.0, 0.02, max(d.x, d.y));
    }
    vec4 own(vec2 p, float r) {
      float a = r > 0.001 ? atan(p.y, p.x) : 0.0;
      float pillars = max(block(p, vec2(-0.3, -0.16), vec2(0.045, 0.4)), block(p, vec2(0.3, -0.16), vec2(0.045, 0.4)));
      float beams = max(block(p, vec2(0.0, 0.3), vec2(0.5, 0.05)), block(p, vec2(0.0, 0.14), vec2(0.38, 0.03)));
      float gate = max(pillars, beams);
      float mist = fbm(vec3(p * 2.4, uTime * 0.1));
      float ray = 0.5 + 0.5 * sin(a * 9.0 + uTime * 0.5);
      float rays = ray * ray * ray * ray * ray * ray * (1.0 - smoothstep(0.1, 0.95, r));
      float pulse = (1.0 - smoothstep(0.0, 0.6, r)) * (0.8 + 0.2 * sin(uTime * 1.6));
      float motes = smoothstep(0.93, 0.96, noise(vec3(p.x * 18.0, p.y * 18.0 - uTime * 0.9, 1.0)));
      vec3 light = uColor * (0.35 + mist * 0.7) * (0.45 + pulse) + uColor * rays * 0.6 + vec3(1.0, 0.92, 0.6) * motes * 0.8;
      vec3 color = mix(light, vec3(0.07, 0.035, 0.0), gate * 0.88);
      return vec4(color, (1.0 - smoothstep(0.82, 1.0, r)) * 0.85);
    }`,
  /**
   * Shrinking without end: a six-sided kaleidoscope whose layers are born in the middle and grow outward, made of the
   * rounded waves and motes of the films' Quantum Realm, in its colors. At the bottom, the Quantum Void.
   */
  kaleidoscope: /* glsl */ `
    // The realm's colors besides its own: violet, magenta and amber, over a deep indigo.
    vec3 realm(float t) {
      vec3 violet = vec3(0.42, 0.2, 1.0);
      vec3 magenta = vec3(1.0, 0.18, 0.6);
      vec3 amber = vec3(1.0, 0.5, 0.1);
      float s = fract(t) * 4.0;
      return s < 1.0 ? mix(uColor, violet, s) : s < 2.0 ? mix(violet, magenta, s - 1.0) : s < 3.0 ? mix(magenta, amber, s - 2.0) : mix(amber, uColor, s - 3.0);
    }
    const vec3 DEEP = vec3(0.012, 0.006, 0.04);
    vec4 own(vec2 p, float r) {
      float a = r > 0.001 ? atan(p.y, p.x) : 0.0;
      float wedge = abs(fract(a * 6.0 / 6.2831853) - 0.5) * 2.0;
      float z = log(max(r, 0.002)) * 1.3 - uTime * 0.4;
      // Three wave sources move inside the mirrored wedge; their pattern repeats with every layer of the fall.
      float w = 0.0;
      for (int i = 0; i < 3; i++) {
        float f = float(i);
        vec2 s = vec2(0.5 + 0.4 * sin(uTime * (0.3 + f * 0.07) + f * 2.1), f * 0.33 + 0.15 * sin(uTime * (0.25 + f * 0.05) + f));
        vec2 d = vec2(wedge - s.x, fract(z - s.y + 0.5) - 0.5);
        w += sin(length(d) * 17.0 - uTime * 2.2);
      }
      float crest = smoothstep(0.6, 2.4, w);
      float peak = smoothstep(2.1, 2.9, w);
      float motes = smoothstep(0.9, 0.96, noise(vec3(p * 24.0, uTime * 0.5)));
      vec3 tint = mix(uColor, realm(floor(z) * 0.23 + wedge * 0.15), 0.5);
      vec3 color = DEEP + mix(realm(z * 0.12 + 0.25) * 0.2, tint * 1.15, crest) + realm(z * 0.12 + 0.75) * peak * 0.9 + vec3(1.0, 0.85, 0.6) * motes * 0.8;
      float inside = 1.0 - smoothstep(0.08, 0.22, r);
      float pockets = smoothstep(0.55, 0.85, noise(vec3(p * 18.0, uTime * 0.2)));
      color = mix(color, DEEP + realm(uTime * 0.03) * pockets * 0.5, inside);
      return vec4(color, (1.0 - smoothstep(0.82, 1.0, r)) * 0.96);
    }`,
} as const satisfies Record<PortalStyle, string>;

/** The whole door: the swirl, its own look, and the spiral that turns one into the other as uOpen goes from 0 to 1. */
const door = (look: string) => /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uDim;
  uniform float uOpen;
  varying vec2 vUv;
  ${noise}
  ${swirl}
  ${look}
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float a = r > 0.001 ? atan(p.y, p.x) : 0.0;
    // The edge of the opening follows the swirl's arms, so the door seems to unwind.
    float border = uOpen * 1.25 - 0.1 + 0.07 * sin(a * 5.0 + r * 15.0 - uTime * 1.8);
    float reveal = 1.0 - smoothstep(border - 0.08, border + 0.02, r);
    vec4 color = mix(swirl(p, r), own(p, r), reveal);
    float flash = exp(-abs(r - border) * 28.0) * uOpen * (1.0 - uOpen) * 4.0 * (1.0 - smoothstep(0.85, 1.0, r));
    color.rgb += mix(uColor, vec3(1.0), 0.5) * flash;
    gl_FragColor = vec4(color.rgb * uDim, color.a * uDim);
  }
`;

/** Keyed by every style, so a world's style can be looked up whatever its family; only door styles are here. */
export const PORTAL_SHADERS: Partial<Record<CosmosStyle, string>> = Object.fromEntries(Object.entries(LOOKS).map(([style, look]) => [style, door(look)]));
