// High over the dark roofs: torches pour out of every lane into the square and close round the house in a ring.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, W, mob, along, rest } from '/song/lib/stage.js';
import { lantern } from '/song/lib/actors.js';
export default shot('s13-surrounded', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 50, center: [0, TY, 55] },
  build(S, P) {
    cityStage(S, { at: [0, 50] }); const L = lantern(S, { kind: 'brass', I: 2, s: 1.1 }); const ts = W('surrounded', P.from);
    const lanes = [[[-40, TY + 1.8, 40], [-6, TY + 1.8, 40], [2, TY + 1.8, 50]], [[0, TY + 1.8, 0], [0, TY + 1.8, 44], [3, TY + 1.8, 52]], [[0, TY + 1.8, 95], [0, TY + 1.8, 72], [3, TY + 1.8, 64]], [[-30, TY + 1.8, 15], [-1, TY + 1.8, 15], [0, TY + 1.8, 46]]];
    const M = mob(S, P, { n: 44, lights: 5, smoke: 3, arrive: (i, t, end) => { const ln = lanes[i % 4], d = 0.15 * Math.floor(i / 4), u = (t - (P.from - 0.5 + d)) / (ts - P.from + 0.9); if (u >= 1) return null; const p = along([...ln, end], Math.max(0, u)); return [p[0], end[1] + 0.06 * Math.sin(t * 6 + i), p[2]]; } });
    return { update(t) { M.set(t); L.set(t, { p: rest(15.0, TY + 0.395, 57.8, 1.1), k: 0.6, slack: 1 }); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-22, TY + 21, 88], [-16, TY + 19, 84]], look: [[2, TY, 52], [4, TY, 55]], fov: [42, 40], handheld: 0.15 }),
});
