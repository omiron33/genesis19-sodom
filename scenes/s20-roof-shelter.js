// Up into the roof beams over the two silver flames in the room: the shelter of the roof.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, roomStage, TY } from '/song/lib/stage.js';
import { angel } from '/song/lib/actors.js';
export default shot('s20-roof-shelter', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 12, center: [15, TY, 57] },
  build(S, P) { cityStage(S, { at: [14, 56] }); const B = roomStage(S, { fill: 0.1 }); const A = [angel(S, { seed: 1, I: 3.5, shadow: true }), angel(S, { seed: 2, I: 3.5 })];
    return { update(t) { B.set(t, 0.2); A[0].set(t, [15.3, TY + 1.2, 56.2], 1.0); A[1].set(t, [16.2, TY + 1.2, 57.6], 1.0); } }; },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[13.6, TY + 0.6, 59.8], [13.9, TY + 1.0, 59.0]], look: [[15.7, TY + 1.7, 56.8], [15.9, TY + 3.2, 56.2]], fov: [52, 54], handheld: 0.1 }),
});
