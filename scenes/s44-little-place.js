// At the foot of the mountain a little white town on its knoll: Segor, a few houses round a gate.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, SEG, height, procession, ROAD } from '/song/lib/stage.js';
import { tamarisks } from '/song/lib/judgment.js';
import { palm } from '/song/lib/city.js';
export default shot('s44-little-place', {
  sky: { hour: 'ash', az: 100, el: 4, extent: 80, center: [SEG[0], 10, SEG[1]], gust: 0.8 }, far: 40000,
  build(S, P) { plainStage(S, { at: [SEG[0], SEG[1] - 120], town: false }); tamarisks(S, [[395, 1985, 1.5], [402, 1990, 1.1], [445, 2012, 1.3], [380, 2040, 1.2]]); for (const [x, z, h] of [[445, 2125, 7], [395, 2130, 8], [430, 2180, 6.5]]) palm(S.scene, [x, height(x, z), z], { h, seed: x }); const Q = procession(S, P, ROAD, (t) => 0.935 + 0.0012 * (t - P.from)); return { update(t) { Q.set(t); } }; },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[398, 9, 2050], [404, 11, 2066]], look: [[420, 19, 2150], [421, 20, 2152]], fov: [44, 40], handheld: 0.1 }),
});
