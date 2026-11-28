// A second line of lights goes out along another valley to the north, until the hills are strung with them.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { W, CAVE, CY } from '/song/lib/stage.js';
import { LINE, MOAB, AMMAN, eastSet } from '/song/scenes/s64-moab.js';
export default shot('s65-amman', {
  sky: { hour: 'east', az: 85, el: 5, extent: 40, center: [CAVE[0], 0, CAVE[1]], gust: 0.5 }, far: 60000,
  build(S, P) { eastSet(S); const L1 = LINE(MOAB, 16, P.from - 30, 0, S); const ta = W('amman', P.from); const L2 = LINE(AMMAN, 16, ta - 0.9, 0.28, S); return { update(t) { L1(t); L2(t); } }; },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[CAVE[0] + 2, CY() + 6.5, CAVE[1] - 12.5], [CAVE[0] + 1, CY() + 7.5, CAVE[1] - 14]], look: [[9000, 300, -800], [9300, 300, -1400]], fov: [22, 26], handheld: 0.05 }),
});
