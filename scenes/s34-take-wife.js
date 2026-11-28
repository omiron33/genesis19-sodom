// The alabaster lantern and the two copper lanterns, lit, come out into the courtyard into the silver light.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, courtyard, TY, W, keyed, carried, household } from '/song/lib/stage.js';
import { angel } from '/song/lib/actors.js';
export default shot('s34-take-wife', {
  sky: { hour: 'ash', az: 100, el: 2, extent: 14, center: [21, TY, 57], gust: 0.6 },
  build(S, P) {
    cityStage(S, { at: [20, 56] }); const C = courtyard(S, P); const tw = W('wife', P.from), td = W('daughters', P.from);
    const H = household(S); const A = [angel(S, { seed: 1, I: 4 }), angel(S, { seed: 2, I: 4 })];
    const go = [[P.from - 1, 58.2, 2.15, 19.7], [tw - 0.6, 57.0, 1.55, 20.6], [td - 0.7, 56.6, 1.45, 20.2], [td - 0.4, 57.5, 1.45, 20.4]].map(([t0, z, y, x], i) => carried(H[i], keyed([[t0, [17.6, TY + y, 57.0]], [t0 + 1.8, [x, TY + y, z]]]), P.from - 2, { damp: 4.5 }));
    return { update(t) { C.set(t); go.forEach((g) => g(t)); A[0].set(t, [21.8, TY + 1.25, 59.6], 1.1); A[1].set(t, [22.6, TY + 1.3, 58.2], 1.1); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[23.0, TY + 1.5, 54.0], [22.8, TY + 1.4, 54.5]], look: [[19.2, TY + 1.2, 57.4], [19.6, TY + 1.15, 57.2]], fov: [46, 44], handheld: 0.12 }),
});
