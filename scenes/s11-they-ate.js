// The low table in the room: the two silver flames over it, the brass lantern beside; on "ate" a round of bread breaks.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, roomStage, ROOM, TY, W, rest } from '/song/lib/stage.js';
import { lantern, angel } from '/song/lib/actors.js';
export default shot('s11-they-ate', {
  sky: { hour: 'copper', az: 255, el: 1, extent: 12, center: [15, TY, 57], gust: 0.3 },
  build(S, P) {
    cityStage(S, { at: [14, 56] }); const B = roomStage(S); const te = W('ate', P.from);
    const L = lantern(S, { kind: 'brass', I: 3, s: 1.1 }); const A = [angel(S, { seed: 1, I: 2.4 }), angel(S, { seed: 2, I: 2.4 })]; const T = ROOM.table;
    return { update(t) { B.set(t); B.bread[0].split(Math.min(1, Math.max(0, (t - te + 0.05) / 0.3)));
      L.set(t, { p: rest(T[0] - 0.62, B.top, T[1] + 0.2, 1.1), k: 1, slack: 1 }); A[0].set(t, [T[0] + 0.15, TY + 0.95, T[1] - 0.95], 0.9); A[1].set(t, [T[0] + 0.35, TY + 0.95, T[1] + 1.0], 0.9); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[T0()[0] - 2.1, TY + 1.35, T0()[1] + 0.2], [T0()[0] - 1.9, TY + 1.2, T0()[1] + 0.1]], look: [[T0()[0] + 0.3, TY + 0.8, T0()[1]], [T0()[0] + 0.3, TY + 0.7, T0()[1]]], fov: [50, 46], handheld: 0.1 }),
});
function T0() { return ROOM.table; }
