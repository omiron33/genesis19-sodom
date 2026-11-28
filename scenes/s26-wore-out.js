// The smouldering torches wander the dark square, bumping blank walls, passing the door again and again without finding it.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, mob, W } from '/song/lib/stage.js';
export default shot('s26-wore-out', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 20, center: [6, TY, 57] },
  build(S, P) { cityStage(S, { at: [6, 57] }); const tb = W('struck', P.from - 5) - 0.05; const M = mob(S, P, { n: 44, press: () => 0.8, blind: tb, lights: 3 }); return { update(t) { M.set(t); } }; },
  exposure: 1.4,
  camera: (P) => rig({ from: P.from, to: P.to, path: [[13.5, TY + 2.2, 66.5], [11.5, TY + 2.4, 68.0], [9.0, TY + 2.6, 69.0]], look: [[5.0, TY + 1.0, 56.0], [5.0, TY + 1.0, 56.5], [5.5, TY + 1.0, 57.0]], fov: [44, 42], handheld: 0.12 }),
});
