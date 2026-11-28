// The four lanterns tremble; on "took his hand" a thread of silver light runs from a flame to the brass lantern's ring.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, courtyard, TY, W, household } from '/song/lib/stage.js';
import { angel, thread, arc } from '/song/lib/actors.js';
export const SPOT = [[20.4, 1.55, 57.2], [20.9, 1.6, 58.2], [21.1, 1.45, 56.5], [21.5, 1.45, 57.4]];
export default shot('s36-took-hand', {
  sky: { hour: 'ash', az: 100, el: 2, extent: 12, center: [21, TY, 57], gust: 0.7 },
  build(S, P) {
    cityStage(S, { at: [20, 56] }); const C = courtyard(S, P); const H = household(S); const A = [angel(S, { seed: 1, I: 4 }), angel(S, { seed: 2, I: 4 })]; const T = thread(S); const tt = W('took', P.from);
    return { update(t) { C.set(t); H.forEach((L, i) => { const s = SPOT[i], tr = 0.025 * Math.sin(t * 17 + i * 2) * (t < tt + 0.5 ? 1 : 0.4); L.set(t, { p: [s[0] + tr, TY + s[1], s[2]], tilt: [tr * 1.5, tr], k: 1 }); });
      A[0].set(t, [22.6, TY + 1.4, 55.4], 1.2); A[1].set(t, [22.9, TY + 1.4, 59.0], 1.2); const a = A[0].pos(), r = H[0].ring(); T.set(arc([a.x, a.y + 0.3, a.z], [r.x, r.y, r.z], 0.15), Math.min(1, Math.max(0, (t - tt) / 0.5)), 1); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[19.4, TY + 1.9, 54.2], [19.6, TY + 1.8, 54.5]], look: [[21.3, TY + 1.2, 57.2], [21.3, TY + 1.2, 57.2]], fov: [46, 42], handheld: 0.1 }),
});
