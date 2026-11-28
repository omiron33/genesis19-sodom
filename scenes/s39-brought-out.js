// Out of the gate onto the white plain; the procession goes on before the camera, the dark gate behind.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, procession, ROAD, along } from '/song/lib/stage.js';
const pts = ROAD.slice(0, 3);
export default shot('s39-brought-out', {
  sky: { hour: 'ash', az: 100, el: 3, extent: 24, center: [2, 4, 98], gust: 0.8 }, far: 40000,
  build(S, P) {
    plainStage(S, { at: [3, 110], segor: false }); const u = (t) => 0.03 + 0.045 * (t - P.from) / (P.to - P.from);
    const Q = procession(S, P, pts, u); return { update(t) { Q.set(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[2.5, 4.6, 104], [3.3, 4.4, 113]], look: [[0.0, 4.4, 88], [1.0, 4.0, 96]], fov: [44, 42], handheld: 0.15 }),
});
