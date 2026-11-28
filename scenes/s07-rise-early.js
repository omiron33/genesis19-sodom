// Through the gate: the road going out across the darkening plain towards the far mountains, empty.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY } from '/song/lib/stage.js';
export default shot('s07-rise-early', {
  sky: { hour: 'copper', az: 252, el: 2, extent: 30, center: [0, TY, 80], gust: 0.6 }, far: 40000,
  build(S, P) { cityStage(S, { at: [0, 110] }); return { update(t) {} }; },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-0.8, TY + 1.5, 72.5], [-0.3, TY + 1.45, 76.5]], look: [[0.5, TY + 1.2, 200], [0.8, TY + 1.0, 200]], fov: [46, 44], handheld: 0.15 }),
});
