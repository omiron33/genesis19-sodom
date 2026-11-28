// The four lanterns are drawn together through the door and across the square towards the gate.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, procession } from '/song/lib/stage.js';
export default shot('s38-spared', {
  sky: { hour: 'ash', az: 100, el: 2, extent: 24, center: [6, TY, 66], gust: 0.7 },
  build(S, P) {
    cityStage(S, { at: [6, 66] }); const pts = [[12.5, TY, 57], [8.5, TY, 60], [3, TY, 68], [0.5, TY, 76], [0, TY, 90]];
    const Q = procession(S, P, pts, (t) => 0.14 + 0.22 * (t - P.from) / (P.to - P.from));
    return { update(t) { Q.set(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-1.5, TY + 2.2, 71.5], [-1.2, TY + 2.0, 72.5]], look: [[6.0, TY + 1.3, 63.0], [3.5, TY + 1.3, 67.5]], fov: [46, 46], handheld: 0.15 }),
});
