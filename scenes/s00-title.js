// Copper dusk over the white salt plain: the black-walled city on its mound, the sea beyond; the camera glides low over the crust towards the gate.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, stones } from '/song/lib/stage.js';
import { angel } from '/song/lib/actors.js';
export default shot('s00-title', {
  sky: { hour: 'copper', az: 258, el: 4, extent: 120, center: [0, TY, 60], gust: 0.5 }, far: 40000,
  build(S, P) {
    const R = cityStage(S, { at: [10, 240] });
    const A = [angel(S, { seed: 1, I: 8 }), angel(S, { seed: 2, I: 8 })];
    return { update(t) { A[0].set(t, [1.6, 2.0, 236 - 1.6 * (t - P.from)], 1.4); A[1].set(t, [-0.6, 2.05, 239 - 1.6 * (t - P.from)], 1.4); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[9, 1.2, 262], [5, 2.2, 252], [2.5, 3.0, 238]], look: [[0, 3, 78], [0, 5, 78], [0, 6, 78]], fov: [40, 34], enter: 'moving', exit: 'moving', handheld: 0.15 }),
});
