// The lantern rises and swings towards the square; its star light runs ahead along the wall to the cedar door under the porch.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, rest, W, keyed, carried } from '/song/lib/stage.js';
import { lantern, angel } from '/song/lib/actors.js';
export default shot('s05-come-home', {
  sky: { hour: 'copper', az: 258, el: 3, extent: 26, center: [4, TY, 66], gust: 0.6 },
  build(S, P) {
    cityStage(S, { at: [4, 66] }); const L = lantern(S, { kind: 'brass', I: 4.5, s: 1.25 }); const A = [angel(S, { seed: 1, I: 5 }), angel(S, { seed: 2, I: 5 })];
    const th = W('home', P.from), p0 = rest(-0.55, TY, 79.6, 1.25);
    const path = keyed([[P.from - 1, p0], [P.from + 0.1, p0], [P.from + 0.8, [0.0, TY + 1.5, 76.5]], [th + 0.3, [5.5, TY + 1.55, 66.5]], [P.to + 0.6, [9.2, TY + 1.5, 59.8]]]);
    const go = carried(L, path, P.from - 1, { damp: 2.2, slack: (t) => Math.max(0, 1 - (t - P.from) / 0.4) });
    const fa = (o) => keyed([[P.from + 0.6, [0.8 + o, TY + 1.15, 82.6 + o]], [P.to + 0.8, [3.5 + o, TY + 1.15, 70 + o * 1.5]]]);
    const f0 = fa(0), f1 = fa(-1.3);
    return { update(t) { go(t); A[0].set(t, f0(t), 1.2); A[1].set(t, f1(t), 1.2); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-3.5, TY + 1.9, 70.0], [-1.5, TY + 1.8, 67.5], [1.5, TY + 1.7, 64.0]], look: [[0.0, TY + 1.5, 76.5], [3.5, TY + 1.5, 70.0], [7.6, TY + 1.5, 62.5]], fov: [44, 46], handheld: 0.15 }),
});
