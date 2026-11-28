// Two steady silver flames come up the white road towards the gate out of the dusk; their cold light runs over the crust and the towers.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, W, stones } from '/song/lib/stage.js';
import { angel } from '/song/lib/actors.js';
import { bareField } from '/song/lib/land.js';
export default shot('s01-two-came', {
  sky: { hour: 'copper', az: 258, el: 3.5, extent: 40, center: [0, TY, 86], gust: 0.5 },
  build(S, P) {
    const R = cityStage(S, { at: [0, 100] }); stones(S.scene, { at: [[7, 104, 0.5, 7], [-8, 96, 0.35, 6]], seed: 9 });
    const tc = W('came', P.from), A = [angel(S, { seed: 1, I: 7, shadow: true }), angel(S, { seed: 2, I: 7 })];
    const z = (t, o) => 110 + o - 17 * Math.min(1, Math.max(0, (t - P.from) / (tc + 0.6 - P.from)) ** 0.85) - 0.8 * Math.max(0, t - tc - 0.6);
    return { update(t) { A[0].set(t, [0.9, 4.15 + 0.62, z(t, 0)], 1.3); A[1].set(t, [-0.5, 4.15 + 0.65, z(t, 1.4)], 1.3); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[6.5, TY + 0.5, 104], [5.2, TY + 0.8, 98], [3.8, TY + 1.0, 93]], look: [[-1, TY + 1.6, 106], [-0.5, TY + 2.2, 90], [0, TY + 3.2, 80]], fov: [40, 42], handheld: 0.15 }),
});
