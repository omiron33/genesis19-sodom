// A silver flame brightens, and its light goes out over the plain and rests on far Segor.
export const kind = 'three';
import * as THREE from 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, scrubAt, W, SEG, household } from '/song/lib/stage.js';
import { angel, SILVER } from '/song/lib/actors.js';
import { RP } from '/song/scenes/s41-please-lord.js';
export default shot('s46-grant', {
  sky: { hour: 'ash', az: 100, el: 3, extent: 14, center: [RP[0], RP[1], RP[2]], gust: 0.8 }, far: 40000,
  build(S, P) {
    plainStage(S, { at: [RP[0], RP[2] + 40], town: false, scrub: scrubAt(RP[0], RP[2]) }); const A = angel(S, { seed: 1, I: 6 }); const H = household(S); const tg = W('grant', P.from);
    const sp = new THREE.SpotLight(new THREE.Color(...SILVER), 0, 0, 0.05, 0.6, 0); sp.position.set(SEG[0], 900, SEG[1] - 200); sp.target.position.set(SEG[0], 18, SEG[1]); S.scene.add(sp, sp.target);
    const x = RP[0], y = RP[1], z = RP[2];
    return { update(t) { const k = Math.min(1, Math.max(0, (t - tg + 0.3) / 1.5)); A.set(t, [x + 0.2, y + 1.7, z + 1.5], 1.1 + 1.0 * Math.exp(-Math.pow((t - tg) / 0.8, 2)) + 0.4 * k); sp.intensity = 120 * k;
      [[0.4, -1.0], [-0.6, -1.4], [0.5, -2.1], [-0.4, -2.6]].forEach(([dx, dz], i) => H[i].set(t, { p: [x + dx, y + 1.45 + 0.03 * Math.sin(t * 2 + i), z + dz], k: 1 })); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[RP[0] - 1.5, RP[1] + 2.2, RP[2] - 4.5], [RP[0] - 1.0, RP[1] + 2.6, RP[2] - 5.0]], look: [[RP[0] + 2, RP[1] + 1.5, RP[2] + 4], [SEG[0], 20, SEG[1]]], fov: [44, 14], handheld: 0.12 }),
});
