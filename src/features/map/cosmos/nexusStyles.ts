/**
 * Nexuses with a look of their own. Like stations they are shapes, not only surfaces, so their components live in
 * Worlds.tsx. This module stays plain (names, sizes and GLSL), so the validator can read the style names.
 * Guards as in shaders.ts: no pow() of a negative base.
 */
import type { NexusStyle } from '@/domain/schema';

const STYLES: Record<NexusStyle, true> = { mkraan: true };
export const NEXUS_STYLES = Object.keys(STYLES) as NexusStyle[];

/**
 * The M'Kraan Crystal, in radii of its world. It stands taller than a planet: its points are `tip` from its middle, so
 * its label sits on the top one. The galaxy inside reaches `galaxy` from the middle.
 */
export const MKRAAN = { tip: 1.15, width: 0.575, waist: 0.322, galaxy: 0.506 };

/**
 * The crystal's glass: almost clear face-on, bright where it turns away, in its own color. It is drawn as added light,
 * so the galaxy inside shows through, and from both sides, so the facing is taken either way. The options sheet added
 * each face after the conversion to the screen; here light adds up before it, so it takes twice as much to look the same.
 */
export const glassFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uDim;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float turn = clamp(1.0 - abs(dot(normalize(vNormal), vView)), 0.0, 1.0);
    vec3 light = (uColor * (0.025 + 0.28 * turn * turn) + vec3(1.0) * turn * turn * turn * turn * 0.22) * 2.1;
    gl_FragColor = vec4(light * uDim, 1.0);
  }
`;

/**
 * The galaxy's stars: soft round points that keep their size in the world (uScale is the screen's height in pixels for
 * a distance of 1). A star smaller than a few pixels cannot show its round shape, so it shows the shape's average, spread
 * flat, and one smaller than a pixel gives as much less light as it is smaller: seen from far away the galaxy keeps its
 * brightness instead of piling up into a white blot.
 */
export const galaxyVertex = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  uniform float uScale;
  varying vec3 vColor;
  varying float vSize;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float size = aSize * uScale / max(-mv.z, 0.001);
    vColor = aColor * min(size * size, 1.0);
    vSize = size;
    gl_PointSize = max(size, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`;

export const galaxyFragment = /* glsl */ `
  uniform float uDim;
  varying vec3 vColor;
  varying float vSize;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float soft = 1.0 - smoothstep(0.0, 1.0, d);
    // 0.135: the average of soft * soft over the whole point.
    float light = mix(0.135, soft * soft, smoothstep(1.0, 4.0, vSize));
    gl_FragColor = vec4(vColor * light * 0.55 * uDim, 1.0);
  }
`;
