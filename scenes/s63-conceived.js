// In each copper lantern a second small flame kindles beside the first.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, cave, CAVE, CY, household, W } from '/song/lib/stage.js';
import { flames } from '/song/lib/fire.js';
import { IN } from '/song/scenes/s58-father-old.js';
export default shot('s63-conceived', {
  sky: { hour: 'ember', az: 90, el: 1, extent: 12, center: [CAVE[0], 0, CAVE[1] + 4], gust: 0.4 }, far: 40000,
  build(S, P) {
    plainStage(S, { at: [CAVE[0], CAVE[1] - 10], cave: true }); cave(S); const I = IN(); const H = household(S, { I: 0.9 }); const tc = W('conceived', P.from);
    const F = [2, 3].map((i) => flames(H[i].body, [{ p: [0.045, -0.555, 0.035], h: 0.10, seed: 9 + i }], { gain: 3.2, color: [1, 0.7, 0.4] }));
    return { update(t) { H[0].set(t, { p: [I.lot[0], I.y + 1.15, I.lot[2]], k: 0.3 }); H[1].root.visible = false; [2, 3].forEach((i, j) => { H[i].set(t, { p: [I.d[j][0], I.y + 0.69 * H[i].s, I.d[j][1]], k: 0.9 + 0.3 * Math.min(1, Math.max(0, (t - tc - 0.3 * j) / 0.8)), slack: 1 }); F[j].set(0, Math.min(1, Math.max(0, (t - tc - 0.3 * j) / 0.8))); }); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[CAVE[0] + 0.3, CY() + 0.55, CAVE[1] + 3.7], [CAVE[0] + 0.55, CY() + 0.5, CAVE[1] + 3.85]], look: [[CAVE[0] + 1.65, CY() + 0.38, CAVE[1] + 4.45], [CAVE[0] + 1.65, CY() + 0.38, CAVE[1] + 4.45]], fov: [40, 34], handheld: 0.06, aperture: 0.008, focus: 1.6 }),
});
