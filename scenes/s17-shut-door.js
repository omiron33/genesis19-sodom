// The door opens a hand's width; the brass lantern comes out under the porch, and the door shuts hard behind it.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, DOOR, mob, W, keyed, carried } from '/song/lib/stage.js';
import { lantern } from '/song/lib/actors.js';
export default shot('s17-shut-door', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 14, center: [10, TY, 57] },
  build(S, P) {
    const R = cityStage(S, { at: [8, 57] }); const tw = W('went', P.from), ts = W('shut', P.from);
    const M = mob(S, P, { n: 40, press: (t) => 0.75 - 0.25 * Math.min(1, Math.max(0, (t - tw) / 1.2)) });
    const L = lantern(S, { kind: 'brass', I: 5, s: 1.25 });
    const go = carried(L, keyed([[P.from, [13.6, TY + 1.5, 57.0]], [tw - 0.3, [13.4, TY + 1.5, 57.0]], [tw + 1.0, [10.6, TY + 1.55, 57.0]], [ts, [10.3, TY + 1.55, 57.1]]]), P.from - 1.5, { damp: 1.6 });
    return { update(t) { M.set(t); go(t); const o = Math.min(1, Math.max(0, (t - tw + 0.6) / 0.5)), c = Math.min(1, Math.max(0, (t - ts + 0.05) / 0.18)); const d = t - ts - 0.13; R.lotDoor.set(0.95 * o * (1 - c) + (d > 0 ? 0.03 * Math.sin(d * 30) * Math.exp(-d * 9) : 0)); R.bar.position.y = TY + 1.05 + (t < ts + 0.4 ? 0.3 : 0.3 * Math.max(0, 1 - (t - ts - 0.4) / 0.25)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[8.2, TY + 1.5, 60.4], [8.6, TY + 1.45, 59.8]], look: [[12.1, TY + 1.3, 57.0], [11.6, TY + 1.4, 57.0]], fov: [44, 40], handheld: 0.15 }),
});
