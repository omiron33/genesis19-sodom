// The lantern lifts off the bench and swings out towards the two flames; on "bowed" it dips right down to the paving and knocks once.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig, spring } from '/kit/motion.js';
import { cityStage, TY, rest, W, keyed, carried } from '/song/lib/stage.js';
import { lantern, angel } from '/song/lib/actors.js';
export default shot('s03-rose-bowed', {
  sky: { hour: 'copper', az: 258, el: 3.5, extent: 20, center: [0, TY, 79], gust: 0.6 },
  build(S, P) {
    cityStage(S, { at: [0, 80] }); const L = lantern(S, { kind: 'brass', I: 4, s: 1.25 }); const A = [angel(S, { seed: 1, I: 6 }), angel(S, { seed: 2, I: 6 })];
    const tb = W('bowed', P.from), s0 = rest(-1.95, TY + 0.5, 76.6, 1.25), up = [-0.9, TY + 1.65, 78.6], low = rest(-0.55, TY, 79.6, 1.25);
    const base = keyed([[P.from - 1, s0], [P.from + 0.05, s0], [P.from + 0.75, up], [tb - 0.25, [-0.7, TY + 1.75, 79.2]], [tb + 0.35, low]]);
    const path = (t) => { const p = base(t); return t > tb + 0.35 ? [p[0], p[1] + 0.05 * Math.abs(Math.sin((t - tb - 0.35) * 14)) * Math.exp(-(t - tb - 0.35) * 6), p[2]] : p; };
    const go = carried(L, path, P.from - 1, { damp: 2.4, slack: (t) => t < P.from + 0.1 ? 1 : t < P.from + 0.45 ? 1 - (t - P.from - 0.1) / 0.35 : t > tb + 0.4 ? Math.min(1, (t - tb - 0.4) / 0.4) : 0 });
    return { update(t) { go(t); A[0].set(t, [0.8, TY + 1.15, 82.6], 1.2); A[1].set(t, [-0.5, TY + 1.2, 83.8], 1.2); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[2.0, TY + 1.5, 75.2], [1.9, TY + 1.1, 75.8]], look: [[-0.9, TY + 1.2, 79.0], [-0.4, TY + 0.6, 80.0]], fov: [44, 42], handheld: 0.12 }),
});
