// Inside: the silver light passes over the household one by one: the brass lantern, the alabaster lantern, the two copper lanterns.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, roomStage, TY, W, rest, household } from '/song/lib/stage.js';
import { angel } from '/song/lib/actors.js';
export default shot('s27-anyone-here', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 12, center: [15, TY, 58] },
  build(S, P) {
    cityStage(S, { at: [14, 56] }); const B = roomStage(S, { fill: 0.15 }); const H = household(S, { I: 0.8 });
    const spots = [[13.9, 60.2], [14.75, 60.5], [15.5, 60.8], [16.0, 60.7]], times = [W('sons', P.from), W('sons', P.from, 1), W('daughters', P.from), W('friend', P.from)];
    const A = [angel(S, { seed: 1, I: 2.6, shadow: true }), angel(S, { seed: 2, I: 2 })];
    return { update(t) { B.set(t, 0.25); H.forEach((L, i) => L.set(t, { p: rest(spots[i][0], TY, spots[i][1], L.s), k: 0.75, slack: 1 }));
      let j = 0; while (j < 3 && t > times[j + 1] - 0.3) j++; const k = Math.min(1, Math.max(0, (t - times[j] + 0.3) / 0.6)), a = spots[Math.max(0, j - 1)], b = spots[j], e = k * k * (3 - 2 * k);
      A[0].set(t, [a[0] + (b[0] - a[0]) * e, TY + 1.55, a[1] + (b[1] - a[1]) * e - 0.5], 1.0); A[1].set(t, [16.6, TY + 1.2, 56.4], 0.8); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[13.4, TY + 1.0, 57.2], [14.1, TY + 0.95, 57.0], [15.0, TY + 0.95, 57.1]], look: [[14.5, TY + 0.6, 60.4], [15.0, TY + 0.6, 60.6], [15.6, TY + 0.6, 60.7]], fov: [44, 40], handheld: 0.1 }),
});
