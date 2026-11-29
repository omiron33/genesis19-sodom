// Night again at the cave mouth; the stars turning; the brass lantern low and dim.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { CAVE, CY, W } from '/song/lib/stage.js';
import { mouthNight } from '/song/scenes/s60-night-one.js';
export default shot('s62-night-two', {
  sky: { hour: 'night', az: 280, moonAz: 300, moonEl: 28, extent: 20, center: [CAVE[0], 0, CAVE[1]], gust: 0.4, rot: 1.2 }, far: 40000,
  build(S, P) { return mouthNight(S, P, W('know', P.from) - 0.5); },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[CAVE[0] - 0.4, CY() + 1.0, CAVE[1] + 7.2], [CAVE[0] - 0.6, CY() + 1.05, CAVE[1] + 6.7]], look: [[CAVE[0] - 1.6, CY() + 1.0, CAVE[1] + 5.2], [CAVE[0] - 1.0, CY() + 1.4, CAVE[1] - 3]], fov: [50, 46], handheld: 0.05 }),
});
