// The column, and at its edge, small and far, one amber spark moving away into the hills: Lot brought out.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { summitSet } from '/song/scenes/s53-abraam.js';
import { flames } from '/song/lib/fire.js';
import { height } from '/song/lib/land.js';
export default shot('s56-remembered', {
  sky: { hour: 'morning', az: 80, el: 14, extent: 14, center: [0, 0, 0], gust: 0.6 }, far: 60000,
  build(S, P) { const Z = summitSet(S); const F = flames(S.scene, [{ p: [0, 0, 0], h: 110, seed: 3 }], { gain: 6, color: [1, 0.66, 0.3] });
    return { update(t) { Z.B.set(t); const u = (t - P.from) / (P.to - P.from); const x = 2000 + 900 * u, z = -23200 + 400 * u; F.set(0, 1.4, [x, height(x, z) + 15, z]); } }; },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0.3, 2.6, 0.3], [0.4, 2.6, 0.2]], look: [[1500, -650, -23500], [2300, -640, -23200]], fov: [9, 8], handheld: 0.05 }),
});
