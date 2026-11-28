// The silver light runs out under the door and along the dark lane, showing the way.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, along } from '/song/lib/stage.js';
import { angel } from '/song/lib/actors.js';
export default shot('s28-out-of-place', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 30, center: [-6, TY, 46] },
  build(S, P) {
    cityStage(S, { at: [-5, 48] }); const A = angel(S, { seed: 3, I: 7, h: 0.42, shadow: true });
    const pts = [[12.0, TY + 0.25, 57.0], [3.0, TY + 0.25, 48.0], [-2.0, TY + 0.25, 41.5], [-30, TY + 0.25, 40.0]];
    return { update(t) { const u = Math.min(1, Math.max(0, (t - P.from + 0.3) / (P.to - P.from + 0.6))); A.set(t, along(pts, 0.1 + 0.62 * Math.min(1, u * 1.3)), 1.2); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-9.5, TY + 0.9, 39.8], [-10.5, TY + 0.85, 40.4]], look: [[3.0, TY + 0.5, 48.0], [-6.0, TY + 0.4, 40.6]], fov: [46, 44], handheld: 0.12 }),
});
