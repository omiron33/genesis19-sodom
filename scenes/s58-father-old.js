// Inside the cave: the brass lantern hangs low and tarnished on a peg; the two copper lanterns beside the rippled wall; empty land beyond the mouth.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, cave, CAVE, CY, household, rest } from '/song/lib/stage.js';
export const IN = () => { const y = CY(); return { y, lot: [CAVE[0] - 1.6, y, CAVE[1] + 5.2], d: [[CAVE[0] + 1.4, CAVE[1] + 4.0], [CAVE[0] + 1.9, CAVE[1] + 4.9]], jar: [CAVE[0] + 0.3, CAVE[1] + 3.0] }; };
export default shot('s58-father-old', {
  sky: { hour: 'ember', az: 280, el: 2, extent: 16, center: [CAVE[0], 0, CAVE[1] + 4], gust: 0.4 }, far: 40000,
  build(S, P) {
    plainStage(S, { at: [CAVE[0], CAVE[1] - 10], cave: true }); cave(S); const I = IN(); const H = household(S, { I: 0.9 });
    return { update(t) { H[0].set(t, { p: [I.lot[0], I.y + 1.15, I.lot[2]], tilt: [0.015 * Math.sin(t * 0.8), 0], k: 0.6 }); H[1].root.visible = false; [2, 3].forEach((i, j) => H[i].set(t, { p: rest(I.d[j][0], I.y, I.d[j][1], H[i].s), k: 0.85, slack: 1 })); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[CAVE[0] + 0.4, CY() + 1.3, CAVE[1] + 8.2], [CAVE[0] + 0.1, CY() + 1.2, CAVE[1] + 7.4]], look: [[CAVE[0] - 0.4, CY() + 1.0, CAVE[1] + 1.0], [CAVE[0] - 0.4, CY() + 1.1, CAVE[1] - 2.0]], fov: [50, 46], handheld: 0.08 }),
});
