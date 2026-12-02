/**
 * Stations with a look of their own. Unlike doors and planets they are shapes, not only surfaces, so their components
 * live in Stations.tsx. This module stays plain (names, sizes and GLSL), so the validator can read the style names.
 * Guards as in shaders.ts: atan() only away from the center and no pow() of a negative base.
 */
import type { StationStyle } from '@/domain/schema';
import { noise, rim } from './shaders';

const STYLES: Record<StationStyle, true> = { asteroid: true, cloaked: true, band: true };
export const STATION_STYLES = Object.keys(STYLES) as StationStyle[];

/** Low Earth orbit as a band around the Earth (radius 2.2), just above its atmosphere, tilted a little. */
export const BAND = { inner: 2.5, outer: 3.0, tilt: [-Math.PI / 2 + 0.28, 0, 0.12] as [number, number, number] };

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
    vec3 ghost = uColor * (0.5 + 1.4 * edge) + vec3(1.0) * edge * edge * edge * 0.5;
    float alpha = edge * edge * (0.45 + 0.55 * shimmer) + 0.04;
    gl_FragColor = vec4(mix(ghost, uSolid, uShow) * uDim, mix(alpha, 1.0, uShow) * uDim);
  }
`;

export const bandVertex = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/** Low Earth orbit: brightest in its middle, fading at both edges, with a slow drift along it. */
export const bandFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uDim;
  uniform float uInner;
  uniform float uOuter;
  varying vec3 vPos;
  void main() {
    float across = clamp((length(vPos.xy) - uInner) / (uOuter - uInner), 0.0, 1.0);
    float body = smoothstep(0.0, 0.35, across) * (1.0 - smoothstep(0.65, 1.0, across));
    // The band never reaches its center, so the angle is always defined.
    float a = atan(vPos.y, vPos.x);
    float flow = 0.75 + 0.25 * sin(a * 18.0 - uTime * 0.8) * sin(a * 7.0 + uTime * 0.5);
    gl_FragColor = vec4(uColor * 1.6 * flow * uDim, body * 0.55 * uDim);
  }
`;
