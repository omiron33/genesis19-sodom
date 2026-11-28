// Dawn over the eastern hills beyond the sea: from one small light, a line of lights goes out along the ridges.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, along, height, W, CAVE, CY } from '/song/lib/stage.js';
import { flames } from '/song/lib/fire.js';
import { plume } from '/song/lib/judgment.js';
export const LINE = (pts, n, t0, dt, S, gain = 3) => { const P = [...Array(n)].map((_, i) => { const q = along(pts.map(([x, z]) => [x, 0, z]), i / (n - 1)); return [q[0], height(q[0], q[2]) + 18, q[2]]; }); const F = flames(S.scene, P.map((p, i) => ({ p, h: 70, seed: i * 1.9 })), { gain, color: [1, 0.66, 0.32] }); return (t) => P.forEach((_, i) => F.set(i, Math.min(1, Math.max(0, (t - t0 - i * dt) / 0.4)))); };
export const MOAB = [[8300, 2300], [8700, 1700], [9300, 1300], [9800, 600], [10300, 200]], AMMAN = [[8600, -1500], [9100, -2300], [9500, -3300], [10200, -3900], [10800, -4800]];
export function eastSet(S) { plainStage(S, { at: [CAVE[0], CAVE[1] - 10], cave: true }); const p = plume(S, { base: [0, height(0, 0), 0], h: 600, w: 200 }); p.set(0, 0.35); }
export default shot('s64-moab', {
  sky: { hour: 'east', az: 85, el: 3, extent: 40, center: [CAVE[0], 0, CAVE[1]], gust: 0.5 }, far: 60000,
  build(S, P) { eastSet(S); const tm = W('moab', P.from); const L = LINE(MOAB, 16, P.from + 0.4, 0.28, S); return { update(t) { L(t); } }; },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[CAVE[0] + 2, CY() + 6, CAVE[1] - 12], [CAVE[0] + 2, CY() + 6.5, CAVE[1] - 12.5]], look: [[8800, 300, 1200], [9200, 300, 1000]], fov: [11, 10], handheld: 0.05 }),
});
