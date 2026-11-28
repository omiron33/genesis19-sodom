// The mountain: sheer ledges of red sandstone, gullies, the road climbing out of sight.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, procession, ROAD, along } from '/song/lib/stage.js';
const Q0 = along(ROAD, 0.83);
import { tamarisks } from '/song/lib/judgment.js';
export default shot('s43-cannot-reach', {
  sky: { hour: 'ash', az: 100, el: 4, extent: 60, center: [300, 0, 1900], gust: 0.8 }, far: 40000,
  build(S, P) { plainStage(S, { at: [300, 1950], town: false, segor: true }); tamarisks(S, [[290, 1880, 1.4], [296, 1886, 1.0], [318, 1874, 1.2]]); const Q = procession(S, P, ROAD, (t) => 0.83 + 0.0012 * (t - P.from)); return { update(t) { Q.set(t); } }; },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[Q0[0] - 4, Q0[1] + 1.2, Q0[2] - 12], [Q0[0] - 3, Q0[1] + 1.6, Q0[2] - 10]], look: [[Q0[0] - 10, Q0[1] + 60, Q0[2] + 700], [Q0[0] - 20, Q0[1] + 160, Q0[2] + 800]], fov: [44, 40], handheld: 0.12 }),
});
