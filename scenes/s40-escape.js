// Wide over the plain at dawn: the small procession on the salt road towards the far mountain.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, procession, ROAD, along } from '/song/lib/stage.js';
const Q0 = along(ROAD, 0.155), Q1 = along(ROAD, 0.17);
export default shot('s40-escape', {
  sky: { hour: 'ash', az: 100, el: 3, extent: 40, center: [10, 2, 330], gust: 0.8 }, far: 40000,
  build(S, P) {
    plainStage(S, { at: [15, 330], rocks: [[30, 300, 1.2, 8], [-12, 360, 0.8, 6]] }); const Q = procession(S, P, ROAD, (t) => 0.155 + 0.0016 * (t - P.from), { hk: 1.6, I: 1.6 });
    return { update(t) { Q.set(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[Q0[0] - 9, Q0[1] + 2.6, Q0[2] - 14], [Q1[0] - 11, Q1[1] + 3.4, Q1[2] - 12]], look: [[Q0[0] + 1, Q0[1] + 1.3, Q0[2] + 2], [Q1[0] + 2, Q1[1] + 1.2, Q1[2] + 6]], fov: [40, 40], handheld: 0.12 }),
});
