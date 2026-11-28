// In the open square by the cistern the two silver flames stand still; the lantern circles them, swinging.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, CISTERN, carried } from '/song/lib/stage.js';
import { lantern, angel } from '/song/lib/actors.js';
export default shot('s08-sleep-street', {
  sky: { hour: 'copper', az: 255, el: 1.5, extent: 22, center: [-4, TY, 62], gust: 0.6 },
  build(S, P) {
    cityStage(S, { at: [-4, 62] }); const L = lantern(S, { kind: 'brass', I: 5, s: 1.25 }); const A = [angel(S, { seed: 1, I: 6, shadow: true }), angel(S, { seed: 2, I: 6 })];
    const c = [-3.6, 63.4], path = (t) => { const a = 0.7 + (t - P.from) * 1.15; return [c[0] + Math.cos(a) * 2.3, TY + 1.5 + 0.08 * Math.sin(a * 2), c[1] + Math.sin(a) * 2.0]; };
    const go = carried(L, path, P.from - 2, { damp: 1.2 });
    return { update(t) { go(t); A[0].set(t, [c[0] - 0.4, TY + 1.15, c[1] + 0.3], 1.3); A[1].set(t, [c[0] + 0.5, TY + 1.2, c[1] - 0.4], 1.3); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[4.5, TY + 2.6, 71], [3.2, TY + 2.4, 72], [1.6, TY + 2.2, 72.4]], look: [[-3.6, TY + 1.0, 63.4], [-3.6, TY + 1.0, 63.4], [-3.8, TY + 1.0, 63.2]], fov: [40, 38], handheld: 0.15 }),
});
