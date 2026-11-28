// Grey-lilac dawn over the flat roofs; in the courtyard the two silver flames burn, and the brass lantern turns towards them.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, courtyard, TY, W } from '/song/lib/stage.js';
import { lantern, angel } from '/song/lib/actors.js';
export default shot('s33-dawn', {
  sky: { hour: 'ash', az: 100, el: 2, extent: 14, center: [21, TY, 57], gust: 0.6 },
  build(S, P) {
    cityStage(S, { at: [20, 56] }); const C = courtyard(S, P); const tu = W('urged', P.from);
    const L = lantern(S, { kind: 'brass', I: 3, s: 1.25 }); const A = [angel(S, { seed: 1, I: 4 }), angel(S, { seed: 2, I: 4 })];
    return { update(t) { C.set(t); const k = Math.min(1, Math.max(0, (t - tu + 0.3) / 0.7)); L.set(t, { p: [19.55, TY + 2.15, 58.4], yaw: 2.4 * k * k * (3 - 2 * k), tilt: [0.05 * Math.sin((t - tu) * 6) * Math.exp(-Math.max(0, t - tu) * 2) * (t > tu ? 1 : 0), 0], k: 0.9 });
      A[0].set(t, [21.3, TY + 1.25, 55.6], 1.2); A[1].set(t, [22.1, TY + 1.3, 57.6], 1.2); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[23.3, TY + 2.6, 52.0], [23.0, TY + 2.2, 52.6]], look: [[20.0, TY + 1.4, 58.0], [20.2, TY + 1.3, 58.0]], fov: [50, 46], handheld: 0.12 }),
});
