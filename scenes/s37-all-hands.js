// More threads run out: to the alabaster lantern, to each copper lantern; all four are held.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, courtyard, TY, W, household } from '/song/lib/stage.js';
import { angel, thread, arc } from '/song/lib/actors.js';
import { SPOT } from '/song/scenes/s36-took-hand.js';
export default shot('s37-all-hands', {
  sky: { hour: 'ash', az: 100, el: 2, extent: 12, center: [21, TY, 57], gust: 0.7 },
  build(S, P) {
    cityStage(S, { at: [20, 56] }); const C = courtyard(S, P); const H = household(S); const A = [angel(S, { seed: 1, I: 4 }), angel(S, { seed: 2, I: 4 })]; const T = H.map(() => thread(S));
    const at = [P.from - 2, W('wife', P.from), W('two', P.from) - 0.2, W('daughters', P.from) + 0.1];
    return { update(t) { C.set(t); H.forEach((L, i) => { const s = SPOT[i]; L.set(t, { p: [s[0], TY + s[1] + 0.03 * Math.sin(t * 2 + i), s[2]], k: 1 }); });
      A[0].set(t, [22.6, TY + 1.4, 55.4], 1.2); A[1].set(t, [22.9, TY + 1.4, 59.0], 1.2);
      T.forEach((th, i) => { const a = A[i % 2 === 0 ? 0 : 1].pos(), r = H[i].ring(); th.set(arc([a.x, a.y + 0.3, a.z], [r.x, r.y, r.z], 0.15), Math.min(1, Math.max(0, (t - at[i]) / 0.5)), 1); }); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[23.3, TY + 1.3, 60.6], [23.2, TY + 1.4, 60.2]], look: [[21.0, TY + 1.4, 56.6], [21.0, TY + 1.4, 56.8]], fov: [48, 46], handheld: 0.1 }),
});
