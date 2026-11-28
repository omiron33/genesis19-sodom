// In the gate passage the brass lantern sits on the stone bench; its star light is thrown over the brick; a palm stirs beyond.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, rest } from '/song/lib/stage.js';
import { lantern } from '/song/lib/actors.js';
export default shot('s02-lot-sat', {
  sky: { hour: 'copper', az: 258, el: 3.5, extent: 20, center: [0, TY, 77], gust: 0.6 },
  build(S, P) {
    cityStage(S, { at: [0, 80] }); const L = lantern(S, { kind: 'brass', I: 4, s: 1.25 });
    return { update(t) { L.set(t, { p: rest(-1.95, TY + 0.5, 76.6, 1.25), k: 1, slack: 1 }); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[0.9, TY + 1.3, 73.4], [0.7, TY + 1.05, 74.1], [0.45, TY + 0.9, 74.6]], look: [[-1.95, TY + 1.0, 76.9], [-1.95, TY + 0.95, 76.8], [-1.95, TY + 0.92, 76.7]], fov: [42, 36], handheld: 0.12 }),
});
