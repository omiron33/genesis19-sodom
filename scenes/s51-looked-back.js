// On the road the alabaster lantern stops and turns its open side back towards the burning city; the fire's light pours into it.
export const kind = 'three';
import * as THREE from 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, ROAD, along, W, household, scrubAt } from '/song/lib/stage.js';
import { burning } from '/song/lib/judgment.js';
export const WP = along(ROAD, 0.86);   // where she stopped
export default shot('s51-looked-back', {
  sky: { hour: 'sulphur', az: 95, el: 9, extent: 14, center: [WP[0], WP[1], WP[2]], gust: 1.4 }, far: 40000,
  build(S, P) {
    plainStage(S, { at: [WP[0], WP[2]], scrub: scrubAt(WP[0], WP[2], 1.2) }); const H = household(S); const tl = W('looked', P.from); const B = burning(S, { c: [0, 0], R: 75, k: () => 1, h: 16 });
    const fl = new THREE.PointLight(new THREE.Color(1, 0.5, 0.15), 0, 0, 2); S.scene.add(fl);
    const x = WP[0], y = WP[1], z = WP[2];
    return { update(t) { B.set(t); const k = Math.min(1, Math.max(0, (t - tl + 0.2) / 0.8));
      H[1].set(t, { p: [x, y + 1.45, z], yaw: Math.PI * (k * k * (3 - 2 * k)), tilt: [0.06 * k, -0.28 * (k * k * (3 - 2 * k))], k: 1 });
      [0, 2, 3].forEach((i, j) => H[i].set(t, { p: [x + 0.4 * (j - 1), y + 1.45, z + 2.5 + j * 0.9 + 1.2 * (t - P.from)], k: 1 }));
      fl.position.set(x - 1, y + 2, z - 3); fl.intensity = 2 * k; } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[WP[0] + 2.0, WP[1] + 1.2, WP[2] + 1.6], [WP[0] + 1.7, WP[1] + 1.25, WP[2] + 1.3]], look: [[WP[0] - 0.5, WP[1] + 1.1, WP[2] - 1.5], [WP[0] - 0.4, WP[1] + 1.1, WP[2] - 1.2]], fov: [42, 38], handheld: 0.12 }),
});
