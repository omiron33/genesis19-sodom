// Her glow dies; salt crystals climb over the alabaster and close over it into a tall white pillar.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, W, scrubAt } from '/song/lib/stage.js';
import { lantern } from '/song/lib/actors.js';
import { burning, saltPillar } from '/song/lib/judgment.js';
import { WP } from '/song/scenes/s51-looked-back.js';
export default shot('s52-pillar', {
  sky: { hour: 'sulphur', az: 95, el: 9, extent: 10, center: [WP[0], WP[1], WP[2]], gust: 1.4 }, far: 40000,
  build(S, P) {
    plainStage(S, { at: [WP[0], WP[2]], scrub: scrubAt(WP[0], WP[2], 1.2) }); const L = lantern(S, { kind: 'alabaster', I: 0.12, s: 1.15 }); const B = burning(S, { c: [0, 0], R: 75, k: () => 1, h: 16 });
    const Pl = saltPillar(S, [WP[0], WP[1] - 0.05, WP[2]], { h: 2.1, r: 0.24 }); const tp = W('pillar', P.from);
    return { update(t) { B.set(t); const g = Math.min(1, Math.max(0, (t - tp + 1.1) / 2.0)); Pl.grow(g); L.set(t, { p: [WP[0], WP[1] + 1.45, WP[2]], yaw: Math.PI, k: 1.6 * Math.max(0, 1 - g * 1.4) }); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[WP[0] + 3.0, WP[1] + 1.0, WP[2] + 2.0], [WP[0] + 3.4, WP[1] + 1.4, WP[2] + 2.6]], look: [[WP[0] - 1.2, WP[1] + 1.1, WP[2] - 1.0], [WP[0] - 1.4, WP[1] + 1.2, WP[2] - 1.2]], fov: [38, 38], handheld: 0.1 }),
});
