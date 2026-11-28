// Far below, a great column of smoke rises off the plain like a furnace, lit red beneath.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { summitSet } from '/song/scenes/s53-abraam.js';
export default shot('s55-furnace', {
  sky: { hour: 'morning', az: 80, el: 14, extent: 14, center: [0, 0, 0], gust: 0.6 }, far: 60000,
  build(S, P) { const Z = summitSet(S); return { update(t) { Z.B.set(t); } }; },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0.3, 2.0, 0.4], [0.3, 2.1, 0.0]], look: [[500, -400, -24000], [500, -250, -24000]], fov: [14, 12], handheld: 0.06 }),
});
