// The plain below at dawn, the sea, the white pillar small on the empty road; the title again.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, height, scrubAt } from '/song/lib/stage.js';
import { saltPillar, plume } from '/song/lib/judgment.js';
import { WP } from '/song/scenes/s51-looked-back.js';
export default shot('s66-end', {
  sky: { hour: 'east', az: 88, el: 4, extent: 20, center: [WP[0], WP[1], WP[2]], gust: 0.6 }, far: 60000,
  build(S, P) { plainStage(S, { at: [WP[0], WP[2]], scrub: scrubAt(WP[0], WP[2], 1.2) }); saltPillar(S, [WP[0], WP[1] - 0.05, WP[2]], { h: 2.1, r: 0.24 }).grow(1); const pl = plume(S, { base: [0, height(0, 0), 0], h: 900, w: 300 }); pl.set(0, 0.5); return { update(t) {} }; },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[WP[0] + 3.5, WP[1] + 1.4, WP[2] + 5], [WP[0] + 6, WP[1] + 4.5, WP[2] + 12]], look: [[WP[0] - 2, WP[1] + 1.8, WP[2] - 20], [WP[0] - 40, WP[1] + 20, WP[2] - 600]], fov: [44, 50], handheld: 0.08 }),
});
