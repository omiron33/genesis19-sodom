// The torches press in under the porch roof, held high; smoke pours along the beams; the door shudders on its bar.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, DOOR, mob, W } from '/song/lib/stage.js';
export default shot('s16-bring-out', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 14, center: [9, TY, 57] },
  build(S, P) {
    const R = cityStage(S, { at: [8, 57] }); const tb = W('bring', P.from), tl = W('lie', P.from);
    const M = mob(S, P, { shadow: true, n: 44, press: (t) => 0.55 + 0.35 * Math.min(1, Math.max(0, (t - tb) / 1.5)), surge: (t) => 0.5 * Math.exp(-Math.pow((t - tl - 0.2) / 0.35, 2)) });
    return { update(t) { M.set(t); const d = t - tl; R.lotDoor.set(d > 0 ? 0.02 * Math.sin(d * 38) * Math.exp(-d * 3) : 0); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[4.2, TY + 0.9, 61.8], [5.6, TY + 1.0, 60.8]], look: [[10.6, TY + 2.2, 56.6], [11.2, TY + 2.0, 56.8]], fov: [46, 44], handheld: 0.2 }),
});
