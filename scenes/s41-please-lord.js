// On the road the brass lantern stops, swings round to the flames and bows.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, scrubAt, ROAD, along, W, household, carried } from '/song/lib/stage.js';
import { angel } from '/song/lib/actors.js';
export const RP = along(ROAD, 0.2);   // the place on the road where Lot pleads
export default shot('s41-please-lord', {
  sky: { hour: 'ash', az: 100, el: 3, extent: 14, center: [RP[0], RP[1], RP[2]], gust: 0.8 }, far: 40000,
  build(S, P) {
    plainStage(S, { at: [RP[0], RP[2]], segor: false, town: false, scrub: scrubAt(RP[0], RP[2]), rocks: [[RP[0] - 7, RP[2] - 9, 0.9, 8], [RP[0] + 12, RP[2] + 4, 0.6, 6]], rocks: [[RP[0] + 6, RP[2] - 4, 0.7, 7]] }); const H = household(S); const A = [angel(S, { seed: 1, I: 5 }), angel(S, { seed: 2, I: 5 })]; const tp = W('please', P.from), tl = W('lord', P.from);
    const x = RP[0], y = RP[1], z = RP[2];
    const go = carried(H[0], (t) => { const b = Math.exp(-Math.pow((t - tl - 0.3) / 0.5, 2)); const k = Math.min(1, Math.max(0, (t - tp + 0.6) / 0.8)); return [x + 0.4 * k, y + 1.45 - 0.45 * b, z - 1.0 * k]; }, P.from - 2, { damp: 2.6 });
    return { update(t) { go(t); [[-0.6, 1.4], [0.5, 2.3], [-0.4, 2.8]].forEach(([dx, dz], i) => H[i + 1].set(t, { p: [x + dx, y + 1.45 + 0.03 * Math.sin(t * 2 + i), z + dz], k: 1 })); A[0].set(t, [x + 0.8, y + 1.55, z - 2.6], 1.1); A[1].set(t, [x - 0.6, y + 1.6, z - 3.1], 1.1); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[RP[0] + 3.4, RP[1] + 1.3, RP[2] - 0.5], [RP[0] + 3.0, RP[1] + 1.2, RP[2] - 1.0]], look: [[RP[0] - 0.2, RP[1] + 1.2, RP[2] - 0.8], [RP[0] - 0.2, RP[1] + 1.0, RP[2] - 1.4]], fov: [44, 40], handheld: 0.12 }),
});
