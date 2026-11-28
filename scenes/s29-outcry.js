// From the rooftop: the dark city, and over it the cloud ceiling lit dull red from beneath, lowering; on "destroy" the flames brighten.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, W } from '/song/lib/stage.js';
import { angel } from '/song/lib/actors.js';
export default shot('s29-outcry', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 40, center: [10, TY, 55], cover: 0.5, cloudL: [0.16, 0.04, 0.025], cloudD: [0.012, 0.008, 0.01], stars: 0.6 },
  build(S, P) {
    cityStage(S, { at: [10, 50] }); const A = [angel(S, { seed: 1, I: 6 }), angel(S, { seed: 2, I: 6 })]; const td = W('destroy', P.from), td2 = W('destroy', P.from, 1);
    return { update(t, St) { const lo = Math.min(1, (t - P.from) / (P.to - P.from)); S.sky.u.uCover.value = 0.5 + 0.15 * lo; S.sky.u.uCloudL.value.set(0.16 + 0.12 * lo, 0.04 + 0.015 * lo, 0.025);
      const k = 1.0 + 0.8 * Math.exp(-Math.pow((t - td - 0.3) / 0.6, 2)) + 0.8 * Math.exp(-Math.pow((t - td2 - 0.3) / 0.6, 2)); A[0].set(t, [16.0, TY + 4.75 + 1.0, 55.5], k); A[1].set(t, [17.2, TY + 4.75 + 1.05, 57.4], k); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[21.5, TY + 5.6, 61.0], [21.0, TY + 5.8, 60.0], [20.4, TY + 6.0, 59.0]], look: [[-20, TY + 6, 20], [-24, TY + 9, 18], [-26, TY + 12, 16]], fov: [52, 52], handheld: 0.12 }),
});
