// From the wall: a hot wind lifts salt dust off the plain in long sheets under a yellowing sky.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY } from '/song/lib/stage.js';
import { palm } from '/song/lib/city.js';
import { smoke } from '/song/lib/fire.js';
import { tamarisks } from '/song/lib/judgment.js';
export default shot('s35-sweep-away', {
  sky: { hour: 'ash', az: 100, el: 3, extent: 60, center: [20, TY, 100], gust: 1.8, glow: [1.3, 0.85, 0.35], hor: [0.78, 0.58, 0.40], cloudL: [0.95, 0.66, 0.40], fog: 0.0012 }, far: 40000,
  build(S, P) {
    cityStage(S, { at: [20, 120] }); tamarisks(S, [[22, 96, 1.6], [26, 99, 1.2], [14, 104, 1.4], [35, 112, 1.8], [8, 118, 1.3]]); palm(S.scene, [30, 4.2, 92], { h: 7.5, seed: 3 }); palm(S.scene, [36, 4.0, 95], { h: 6.2, seed: 5 });
    const D = [0, 1, 2, 3, 4, 5].map((k) => smoke(S.scene, { at: (b) => [-30 + 18 * k + 10 * Math.sin(b * 3.1 + k), 4.0, 100 + 25 * k + 8 * Math.cos(b * 2.3 + k * 2)], n: 50, life: 6, size: [0.8, 7], color: [0.86, 0.80, 0.68], a: 0.10, rise: 0.25, wind: () => [11, 0, 3], seed: 50 + k }));
    return { update(t) { D.forEach((d) => d.set(t)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[16, TY + 8.6, 78.5], [21, TY + 8.9, 79.5]], look: [[60, TY - 4, 160], [75, TY - 4, 158]], fov: [46, 44], handheld: 0.2 }),
});
