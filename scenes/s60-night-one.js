// Night over the cave mouth, the stars turning; inside, the brass lantern's flame sinks to a coal.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, cave, CAVE, CY, household, W } from '/song/lib/stage.js';
import { IN } from '/song/scenes/s58-father-old.js';
export function mouthNight(S, P, tk) {
  plainStage(S, { at: [CAVE[0], CAVE[1] - 10], cave: true, rocks: [[CAVE[0] + 6, CAVE[1] - 6, 1.4, 9], [CAVE[0] - 7, CAVE[1] - 4, 1.1, 8]] }); cave(S); const I = IN(); const H = household(S, { I: 0.9 });
  return { update(t) { const k = 0.9 * (1 - 0.94 * Math.min(1, Math.max(0, (t - P.from - 0.2 * (P.to - P.from)) / (0.65 * (P.to - P.from))))); H[0].set(t, { p: [I.lot[0], I.y + 1.15, I.lot[2]], k }); H[1].root.visible = false; [2, 3].forEach((i, j) => H[i].set(t, { p: [I.d[j][0], I.y + 0.69 * H[i].s, I.d[j][1]], k: 0.3, slack: 1 })); S.sky.u.uSkyRot.value = 0.035 * (t - P.from); } };
}
export default shot('s60-night-one', {
  sky: { hour: 'night', az: 280, moonAz: 60, moonEl: 20, extent: 20, center: [CAVE[0], 0, CAVE[1]], gust: 0.4 }, far: 40000,
  build(S, P) { return mouthNight(S, P, W('know', P.from) - 0.5); },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[CAVE[0] + 0.6, CY() + 1.0, CAVE[1] + 7.6], [CAVE[0] + 0.7, CY() + 1.05, CAVE[1] + 7.3]], look: [[CAVE[0] - 1.2, CY() + 1.4, CAVE[1] - 2], [CAVE[0] - 1.2, CY() + 1.6, CAVE[1] - 3]], fov: [56, 54], handheld: 0.05 }),
});
