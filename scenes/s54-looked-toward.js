// Over the standing stone: the land falling away east to the plain, far below in haze.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { summitSet } from '/song/scenes/s53-abraam.js';
export default shot('s54-looked-toward', {
  sky: { hour: 'morning', az: 80, el: 14, extent: 14, center: [0, 0, 0], gust: 0.6 }, far: 60000,
  build(S, P) { const Z = summitSet(S); return { update(t) { Z.B.set(t); } }; },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0.9, 1.9, 2.4], [0.5, 2.3, 1.6]], look: [[200, -900, -22000], [400, -1000, -24000]], fov: [46, 40], handheld: 0.1 }),
});
