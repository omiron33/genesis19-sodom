// Hot day light at the cave mouth; the jar and the cup on the rock; a shadow crosses them.
export const kind = 'three';
import * as THREE from 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, cave, CAVE, CY, household, vessel, mesh } from '/song/lib/stage.js';
import { M } from '/song/lib/core.js';
import { IN } from '/song/scenes/s58-father-old.js';
export default shot('s61-next-day', {
  sky: { hour: 'morning', az: 300, el: 35, extent: 14, center: [CAVE[0], 0, CAVE[1] + 1], gust: 0.4 }, far: 40000,
  build(S, P) {
    plainStage(S, { at: [CAVE[0], CAVE[1] - 10], cave: true }); cave(S); const I = IN(), sc = S.scene, y = I.y; const H = household(S, { I: 0.5 });
    mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.42, 9), M('sandstone'), sc, [I.jar[0], y + 0.21, I.jar[1]]); vessel(sc, 'cup', [I.jar[0] - 0.12, y + 0.42, I.jar[1] - 0.05], 1.3, 'clay'); const j = vessel(sc, 'jar', [I.jar[0] + 0.25, y + 0.42, I.jar[1] + 0.1], 0.55, 'clay'); j.rotation.z = 1.4;
    return { update(t) { const u = (t - P.from) / (P.to - P.from); S.sky.light.sun.intensity = 4.2 * Math.PI * (1 - 0.75 * Math.exp(-Math.pow((u - 0.55) / 0.12, 2))); H[0].set(t, { p: [I.lot[0], I.y + 1.15, I.lot[2]], k: 0.15 }); H[1].root.visible = false; [2, 3].forEach((i, k) => H[i].set(t, { p: [I.d[k][0], I.y + 0.69 * H[i].s, I.d[k][1]], k: 0.25, slack: 1 })); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[CAVE[0] - 1.2, CY() + 1.0, CAVE[1] + 4.6], [CAVE[0] - 1.0, CY() + 1.05, CAVE[1] + 4.2], [CAVE[0] - 0.7, CY() + 1.1, CAVE[1] + 3.8]], look: [[CAVE[0] + 0.3, CY() + 0.4, CAVE[1] + 2.4], [CAVE[0] + 0.35, CY() + 0.5, CAVE[1] + 2.0], [CAVE[0] + 0.4, CY() + 0.7, CAVE[1] + 1.0]], fov: [42, 50], handheld: 0.08 }),
});
