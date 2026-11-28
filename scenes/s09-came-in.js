// The lantern swings again and again, urging; the two flames follow it under the porch; the cedar door swings open and closes behind them.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig, spring } from '/kit/motion.js';
import { cityStage, TY, DOOR, W, keyed, carried } from '/song/lib/stage.js';
import { lantern, angel } from '/song/lib/actors.js';
export default shot('s09-came-in', {
  sky: { hour: 'copper', az: 255, el: 1, extent: 14, center: [10, TY, 57], gust: 0.5 },
  build(S, P) {
    const R = cityStage(S, { at: [8, 60] }); const L = lantern(S, { kind: 'brass', I: 5, s: 1.25 }); const A = [angel(S, { seed: 1, I: 5 }), angel(S, { seed: 2, I: 5 })];
    const tu = W('urged', P.from), tin = W('in', P.from + 2);
    const path = keyed([[P.from - 1, [8.4, TY + 1.5, 57.4]], [tu - 0.1, [8.6, TY + 1.5, 57.4]], [tu + 0.25, [10.0, TY + 1.55, 57.2]], [tu + 0.7, [9.2, TY + 1.5, 57.4]], [tu + 1.1, [10.3, TY + 1.55, 57.1]], [tin - 0.6, [11.0, TY + 1.55, 57.0]], [tin + 0.3, [13.4, TY + 1.55, 57.0]]]);
    const go = carried(L, path, P.from - 1.5, { damp: 1.4 });
    const fa = (o, d) => keyed([[P.from, [6.6, TY + 1.15, 57.0 + o]], [tin - 0.4 + d, [9.8, TY + 1.15, 57.0 + o * 0.4]], [tin + 0.5 + d, [13.5, TY + 1.15, 57.0]]]);
    const f0 = fa(0.6, 0), f1 = fa(-0.6, 0.35);
    return { update(t) { go(t); A[0].set(t, f0(t), 1.2); A[1].set(t, f1(t), 1.2);
      const o = Math.min(1, Math.max(0, (t - tin + 1.0) / 0.6)), c = Math.min(1, Math.max(0, (t - tin - 1.2) / 0.5)); R.lotDoor.set(1.45 * (o * o * (3 - 2 * o)) * (1 - c * c) + 0.04 * Math.sin(Math.max(0, t - tin - 1.7) * 20) * Math.exp(-Math.max(0, t - tin - 1.7) * 8) * (c > 0.99 ? 1 : 0)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[5.0, TY + 1.7, 61.5], [6.2, TY + 1.6, 60.0], [7.2, TY + 1.5, 58.9]], look: [[10.0, TY + 1.3, 57.0], [11.0, TY + 1.2, 57.0], [11.8, TY + 1.1, 57.0]], fov: [44, 40], handheld: 0.15 }),
});
