// Inside the room: flat rounds of unleavened bread puff on a hot stone by the hearth; bowls on the low table beyond.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, roomStage, ROOM, TY, W, bread, rest } from '/song/lib/stage.js';
import { lantern, angel } from '/song/lib/actors.js';
export default shot('s10-feast', {
  sky: { hour: 'copper', az: 255, el: 1, extent: 12, center: [15, TY, 56], gust: 0.3 },
  build(S, P) {
    cityStage(S, { at: [14, 56] }); const B = roomStage(S); const h = ROOM.hearth;
    const rounds = [[-0.15, -0.1], [0.16, 0.05], [-0.02, 0.2]].map(([x, z]) => bread(S.scene, [h[0] + x, TY + 0.195, h[1] + z], { r: 0.12 }));
    const tb = W('baked', P.from), tu = W('unleavened', P.from), tbr = W('bread', P.from);
    const L = lantern(S, { kind: 'brass', I: 2.6, s: 1.25 }); const A = [angel(S, { seed: 1, I: 2.5 }), angel(S, { seed: 2, I: 2.5 })];
    return { update(t) { B.set(t); [tb, tu, tbr].forEach((t0, i) => { const k = Math.min(1, Math.max(0, (t - t0 + 0.1) / 0.35)); rounds[i].puff(k * (1 - 0.15 * Math.max(0, Math.min(1, (t - t0 - 0.8))))); });
      L.set(t, { p: rest(12.95, TY, 52.75, 1.25), k: 1, slack: 1 }); A[0].set(t, [16.6, TY + 1.0, 55.2], 0.9); A[1].set(t, [16.0, TY + 1.0, 56.6], 0.9); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[14.4, TY + 0.75, 53.3], [14.1, TY + 0.62, 52.9]], look: [[13.2, TY + 0.15, 51.1], [13.2, TY + 0.2, 51.15]], fov: [44, 40], handheld: 0.1, aperture: 0.01, focus: 2.2 }),
});
