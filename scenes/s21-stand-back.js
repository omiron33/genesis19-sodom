// The torches surge forward at once; a pole cracks across the porch post in a burst of sparks.
export const kind = 'three';
import * as THREE from 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, mob, W, carried } from '/song/lib/stage.js';
import { lantern } from '/song/lib/actors.js';
import { puff } from '/song/lib/fire.js';
export default shot('s21-stand-back', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 14, center: [9, TY, 57] },
  build(S, P) {
    cityStage(S, { at: [8, 57] }); const ts = W('stand', P.from), th = W('harm', P.from);
    const sg = (t) => 0.9 * Math.exp(-Math.pow((t - ts - 0.15) / 0.4, 2)) + 0.7 * Math.exp(-Math.pow((t - th - 0.1) / 0.4, 2));
    const M = mob(S, P, { shadow: true, n: 44, press: (t) => 0.55 + 0.2 * Math.min(1, (t - P.from) / 4), surge: sg });
    const sp = puff(S.scene, { at: () => [9.65, TY + 1.9, 58.6], t0: ts + 0.12, n: 40, spread: 0.9, size: 0.05, a: 0.9, up: 0.6, life: 0.9, color: [1.0, 0.55, 0.15] });
    const fl = new THREE.PointLight(new THREE.Color(1, 0.6, 0.2), 0, 0, 2); fl.position.set(9.6, TY + 1.9, 58.8); S.scene.add(fl);
    const L = lantern(S, { kind: 'brass', I: 5, s: 1.25 }); const go = carried(L, (t) => [10.35 + 0.25 * sg(t), TY + 1.55, 57.1], P.from - 1.5, { damp: 1.2 });
    return { update(t) { M.set(t); sp.set(t); go(t); const d = t - ts - 0.12; fl.intensity = d > 0 ? 8 * Math.exp(-d * 6) : 0; } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[11.6, TY + 1.2, 61.5], [11.3, TY + 1.3, 61.0]], look: [[7.5, TY + 1.7, 57.5], [8.0, TY + 1.7, 57.3]], fov: [50, 46], handheld: 0.25 }),
});
