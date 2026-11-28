// Close on the paving: the lantern down on the stones, its stars spilled flat across the ground towards the silver light.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, rest } from '/song/lib/stage.js';
import { lantern, angel } from '/song/lib/actors.js';
export default shot('s04-face-to-earth', {
  sky: { hour: 'copper', az: 258, el: 3, extent: 16, center: [0, TY, 80], gust: 0.6 },
  build(S, P) {
    cityStage(S, { at: [0, 80] }); const L = lantern(S, { kind: 'brass', I: 4.5, s: 1.25 }); const A = [angel(S, { seed: 1, I: 6, shadow: true }), angel(S, { seed: 2, I: 6 })];
    return { update(t) { L.set(t, { p: [-1.25, TY + 0.15, 79.4], tilt: [-1.45 + 0.03 * Math.exp(-(t - P.from) * 3) * Math.cos((t - P.from) * 11), 0], yaw: 0.35, k: 1, slack: 0.4 }); A[0].set(t, [0.8, TY + 1.15, 82.6], 1.2); A[1].set(t, [-0.5, TY + 1.2, 83.8], 1.2); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-2.0, TY + 0.25, 77.7], [-1.7, TY + 0.32, 78.0]], look: [[0.2, TY + 0.25, 82.0], [0.3, TY + 0.4, 82.2]], fov: [46, 44], handheld: 0.1, aperture: 0.012, focus: 2.3 }),
});
