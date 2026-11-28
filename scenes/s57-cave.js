// The red mountain at dusk: the brass lantern and the two copper lanterns go into the mouth of a cave in the sandstone ledges.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, cave, CAVE, CY, keyed, carried, household } from '/song/lib/stage.js';
export default shot('s57-cave', {
  sky: { hour: 'ember', az: 280, el: 3, extent: 24, center: [CAVE[0], 0, CAVE[1]], gust: 0.5 }, far: 40000,
  build(S, P) {
    plainStage(S, { at: [CAVE[0], CAVE[1] - 10], town: true, segor: true, cave: true, rocks: [[CAVE[0] + 6, CAVE[1] - 6, 1.4, 9], [CAVE[0] - 7, CAVE[1] - 4, 1.1, 8]] }); const C = cave(S); const y = CY();
    const H = household(S); const m = C.mouth;
    const go = [0, 2, 3].map((i, j) => carried(H[i], keyed([[P.from - 1, [m[0] - 0.5 + 0.5 * j, y + 1.4, m[2] - 9 - 1.6 * j]], [P.to - 1.5 + 0.5 * j, [m[0] - 0.5 + 0.4 * j, y + 1.45, m[2] + 1.5 - 0.5 * j]], [P.to + 1, [m[0], y + 1.45, m[2] + 3.5]]]), P.from - 3, { damp: 1.4 }));
    return { update(t) { go.forEach((g) => g(t)); H[1].root.visible = false; } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[CAVE[0] + 7, CY() + 3.2, CAVE[1] - 15], [CAVE[0] + 5, CY() + 2.6, CAVE[1] - 12]], look: [[CAVE[0], CY() + 1.6, CAVE[1] - 2], [CAVE[0], CY() + 1.5, CAVE[1] + 0.5]], fov: [44, 40], handheld: 0.12 }),
});
