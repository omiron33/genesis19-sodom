// The procession hurries along the road up the knoll towards the little gate.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, procession, ROAD, SEG } from '/song/lib/stage.js';
const pts = ROAD.slice(5);
export default shot('s47-hurry', {
  sky: { hour: 'ash', az: 100, el: 4, extent: 40, center: [SEG[0], 10, SEG[1] - 60], gust: 0.8 }, far: 40000,
  build(S, P) { plainStage(S, { at: [SEG[0] - 20, SEG[1] - 90], town: false }); const Q = procession(S, P, pts, (t) => 0.55 + 0.25 * (t - P.from) / (P.to - P.from)); return { update(t) { Q.set(t); } }; },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[pts[0][0] + 50, pts[0][1] + 4, pts[0][2] + 75], [pts[0][0] + 60, pts[0][1] + 6, pts[0][2] + 100]], look: [[pts[1][0] - 10, pts[1][1] + 2, pts[1][2] - 10], [pts[2][0], pts[2][1] + 4, pts[2][2]]], fov: [40, 36], handheld: 0.12 }),
});
