// The sun's rim over the mountains of Moab: the first gold light runs across the plain and strikes Segor's white walls as the lanterns pass in.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, procession, ROAD, SEG } from '/song/lib/stage.js';
import { palm } from '/song/lib/city.js';
const pts = ROAD.slice(5);
export default shot('s48-sunrise', {
  sky: { hour: 'sunrise', az: 92, el: 2.5, extent: 40, center: [SEG[0], 14, SEG[1] - 40], gust: 0.6 }, far: 40000,
  build(S, P) { plainStage(S, { at: [SEG[0], SEG[1] - 60], town: false }); const Q = procession(S, P, pts, (t) => 0.86 + 0.14 * (t - P.from) / (P.to - P.from), { hk: 0.8 });
    return { update(t) { Q.set(t); const u = (t - P.from) / (P.to - P.from), e = (0.5 + 4.5 * u) * Math.PI / 180, a = 92 * Math.PI / 180; S.sky.setSun([Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)]); S.sky.light.sun.intensity = Math.PI * 4.2 * Math.min(1, 0.15 + 1.2 * u); } }; },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[SEG[0] - 14, 13, SEG[1] - 70], [SEG[0] - 9, 14, SEG[1] - 62]], look: [[SEG[0] + 1, 16, SEG[1] - 34], [SEG[0] + 2, 17, SEG[1] - 30]], fov: [44, 42], handheld: 0.1 }),
});
