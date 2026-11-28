// The brass lantern is shoved back against the door, swinging hard and ringing on its chain.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, mob, W, keyed, carried } from '/song/lib/stage.js';
import { lantern } from '/song/lib/actors.js';
export default shot('s22-pressed', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 14, center: [10, TY, 57] },
  build(S, P) {
    const R = cityStage(S, { at: [8, 57] }); const tp = W('pressed', P.from);
    const M = mob(S, P, { shadow: true, n: 44, press: (t) => 0.7 + 0.3 * Math.min(1, Math.max(0, (t - tp + 0.3) / 0.6)) });
    const L = lantern(S, { kind: 'brass', I: 5, s: 1.25 }); const go = carried(L, keyed([[P.from, [10.4, TY + 1.55, 57.1]], [tp - 0.1, [10.5, TY + 1.55, 57.1]], [tp + 0.25, [11.75, TY + 1.5, 57.0]]], (x) => 1 - (1 - x) ** 3), P.from - 1.5, { damp: 0.6 });
    return { update(t) { M.set(t); go(t); const d = t - tp - 0.25; R.lotDoor.set(d > 0 ? 0.015 * Math.sin(d * 40) * Math.exp(-d * 5) : 0); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[10.9, TY + 1.0, 59.4], [11.0, TY + 1.05, 59.2]], look: [[11.7, TY + 1.15, 57.0], [11.75, TY + 1.15, 57.0]], fov: [46, 44], handheld: 0.2 }),
});
