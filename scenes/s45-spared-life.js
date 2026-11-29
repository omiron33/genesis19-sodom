// The brass lantern bows low before the two flames on the road.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, scrubAt, W, carried } from '/song/lib/stage.js';
import { lantern, angel } from '/song/lib/actors.js';
import { RP } from '/song/scenes/s41-please-lord.js';
export default shot('s45-spared-life', {
  sky: { hour: 'ash', az: 100, el: 3, extent: 10, center: [RP[0], RP[1], RP[2]], gust: 0.8 }, far: 40000,
  build(S, P) {
    plainStage(S, { at: [RP[0], RP[2]], segor: false, town: false, scrub: scrubAt(RP[0], RP[2]), rocks: [[RP[0] - 7, RP[2] - 9, 0.9, 8], [RP[0] + 12, RP[2] + 4, 0.6, 6]] }); const L = lantern(S, { kind: 'brass', I: 5, s: 1.25 }); const A = [angel(S, { seed: 1, I: 5 }), angel(S, { seed: 2, I: 5 })]; const tb = W('because', P.from);
    const x = RP[0] + 0.4, y = RP[1], z = RP[2] - 1.0; const go = carried(L, (t) => { const k = Math.exp(-Math.pow((t - tb - 0.9) / 0.9, 2)); return [x, y + 1.35 - 0.42 * k, z - 0.3 * k]; }, P.from - 2, { damp: 2.6 });
    return { update(t) { go(t); { const k = Math.exp(-Math.pow((t - tb - 0.9) / 0.9, 2)); L.root.rotation.x += 0.6 * k; } A[0].set(t, [x + 0.6, y + 1.55, z - 1.8], 1.1); A[1].set(t, [x - 0.7, y + 1.6, z - 2.2], 1.1); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[RP[0] - 2.4, RP[1] + 0.7, RP[2] - 0.2], [RP[0] - 2.1, RP[1] + 0.6, RP[2] - 0.5]], look: [[RP[0] + 0.3, RP[1] + 0.9, RP[2] - 1.6], [RP[0] + 0.3, RP[1] + 0.7, RP[2] - 1.6]], fov: [44, 42], handheld: 0.1 }),
});
