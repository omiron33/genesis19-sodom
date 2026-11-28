// Low in the square: torches of every height, tall and short, crowding in, thick smoke rolling, their light scrubbing the walls.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, mob } from '/song/lib/stage.js';
export default shot('s14-young-old', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 20, center: [5, TY, 57] },
  build(S, P) { cityStage(S, { at: [4, 57] }); const M = mob(S, P, { n: 44, press: (t) => 0.15 + 0.1 * Math.min(1, (t - P.from) / 3) }); return { update(t) { M.set(t); } }; },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-1.5, TY + 1.0, 52.5], [0.2, TY + 1.15, 54.0], [1.2, TY + 1.3, 55.6]], look: [[6.5, TY + 1.7, 58.5], [7.5, TY + 1.8, 58.0], [9.5, TY + 1.9, 57.4]], fov: [46, 44], handheld: 0.2 }),
});
