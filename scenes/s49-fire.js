// From the road above the plain: the sky over the city turns sulphur; burning stones fall far off out of a low cloud onto the black walls.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, SEG, height, W } from '/song/lib/stage.js';
import { fireRain, burning } from '/song/lib/judgment.js';
export default shot('s49-fire', {
  sky: { hour: 'sulphur', az: 95, el: 9, extent: 60, center: [SEG[0], 14, SEG[1] - 60], gust: 1.2 }, far: 40000,
  build(S, P) {
    plainStage(S, { at: [SEG[0] - 60, SEG[1] - 200], scrub: [[360, 1960, 1.6], [368, 1964, 1.1], [352, 1972, 1.3]] }); const tf = W('fire', P.from);
    const F = fireRain(S, { c: [0, 0], R: 100, n: 70, t0: P.from - 3.5, t1: P.to + 4, top: 900, size: 34 }); const B = burning(S, { c: [0, 0], R: 70, k: (t) => Math.min(1, Math.max(0, (t - tf) / 4)), h: 14 });
    return { update(t) { F.set(t); B.set(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[372, height(372, 1975) + 3.0, 1975], [369, height(369, 1965) + 3.2, 1965]], look: [[30, 60, 0], [10, 90, 0]], fov: [22, 20], handheld: 0.12 }),
});
