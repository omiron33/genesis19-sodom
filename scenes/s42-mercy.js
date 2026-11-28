// The silver light comes over the brass lantern until every star in it burns.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, scrubAt, W } from '/song/lib/stage.js';
import { lantern, angel } from '/song/lib/actors.js';
import { RP } from '/song/scenes/s41-please-lord.js';
export default shot('s42-mercy', {
  sky: { hour: 'ash', az: 100, el: 3, extent: 10, center: [RP[0], RP[1], RP[2]], gust: 0.8 }, far: 40000,
  build(S, P) {
    plainStage(S, { at: [RP[0], RP[2]], segor: false, town: false, scrub: scrubAt(RP[0], RP[2]), rocks: [[RP[0] - 7, RP[2] - 9, 0.9, 8], [RP[0] + 12, RP[2] + 4, 0.6, 6]] }); const L = lantern(S, { kind: 'brass', I: 5, s: 1.25 }); const A = angel(S, { seed: 1, I: 6, shadow: true }); const tm = W('mercy', P.from);
    const x = RP[0] + 0.4, y = RP[1], z = RP[2] - 1.0;
    return { update(t) { const k = Math.min(1, Math.max(0, (t - tm + 0.5) / 4)); L.set(t, { p: [x, y + 1.3 + 0.03 * Math.sin(t * 1.5), z], tilt: [0.02 * Math.sin(t * 1.2), 0.015 * Math.sin(t)], k: 1 + 1.3 * k }); A.set(t, [x - 0.9, y + 0.95, z - 0.9 + 0.3 * k], 1.0 + 0.6 * k); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[RP[0] + 2.2, RP[1] + 1.0, RP[2] + 0.4], [RP[0] + 1.6, RP[1] + 1.05, RP[2] - 0.2], [RP[0] + 1.3, RP[1] + 1.1, RP[2] - 0.6]], look: [[RP[0] + 0.3, RP[1] + 1.0, RP[2] - 1.2], [RP[0] + 0.3, RP[1] + 1.05, RP[2] - 1.2], [RP[0] + 0.2, RP[1] + 1.1, RP[2] - 1.4]], fov: [40, 34], handheld: 0.1, aperture: 0.008, focus: 1.6 }),
});
