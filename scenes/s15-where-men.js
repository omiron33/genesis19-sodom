// The torches swing towards the porch; their shadows thrash across the cedar door; dust shakes from the lintel.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, DOOR, mob, W } from '/song/lib/stage.js';
import { puff } from '/song/lib/fire.js';
export default shot('s15-where-men', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 14, center: [9, TY, 57] },
  build(S, P) {
    const R = cityStage(S, { at: [8, 57] }); const tw = W('where', P.from), tt = W('tonight', P.from);
    const M = mob(S, P, { shadow: true, n: 40, press: (t) => 0.3 + 0.35 * Math.min(1, Math.max(0, (t - tw + 0.3) / 1.2)) });
    const D = puff(S.scene, { at: () => [12.1, TY + 2.0, DOOR[1]], t0: tt, n: 30, spread: 0.4, size: 0.12, a: 0.2, up: -0.4, life: 1.6, color: [0.45, 0.38, 0.30] });
    return { update(t) { M.set(t); D.set(t); R.lotDoor.set(0.012 * Math.sin(t * 40) * Math.exp(-Math.max(0, t - tt) * 4) * (t > tt ? 1 : 0)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[6.2, TY + 1.0, 52.4], [7.2, TY + 1.1, 53.2]], look: [[11.8, TY + 1.5, 57.6], [12.0, TY + 1.4, 57.3]], fov: [50, 46], handheld: 0.15 }),
});
