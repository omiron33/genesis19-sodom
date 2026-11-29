// A wine jar tips; dark wine pours into a clay cup on the rock.
export const kind = 'three';
import * as THREE from 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, cave, CAVE, CY, household, W, vessel, mesh } from '/song/lib/stage.js';
import { M } from '/song/lib/core.js';
import { IN } from '/song/scenes/s58-father-old.js';
export default shot('s59-wine', {
  sky: { hour: 'ember', az: 280, el: 1.5, extent: 12, center: [CAVE[0], 0, CAVE[1] + 3], gust: 0.4 }, far: 40000,
  build(S, P) {
    plainStage(S, { at: [CAVE[0], CAVE[1] - 10], cave: true }); cave(S); const I = IN(), sc = S.scene, y = I.y; const H = household(S, { I: 0.9 });
    const rock = mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.42, 9), M('sandstone'), sc, [I.jar[0], y + 0.21, I.jar[1]]);
    const top = y + 0.42; const cup = vessel(sc, 'cup', [I.jar[0] - 0.12, top, I.jar[1] - 0.05], 1.3, 'clay');
    const jug = new THREE.Group(); sc.add(jug); jug.position.set(I.jar[0] + 0.2, top, I.jar[1] + 0.05); vessel(jug, 'jar', [0, 0, 0], 0.55, 'clay');
    const wine = M('plain', { surf: 'alb = vec3(.32, .02, .05); rough = .12;' }); const st = mesh(new THREE.CylinderGeometry(0.004, 0.011, 1, 10), wine, sc); st.castShadow = false;
    const surf = mesh(new THREE.CircleGeometry(0.06, 24), wine, sc); surf.rotation.x = -Math.PI / 2; const tw = W('wine', P.from);
    return { update(t) { const k = Math.min(1, Math.max(0, (t - tw + 0.8) / 0.7)), e = k * k * (3 - 2 * k); jug.rotation.set(0, 0, 1.15 * e); jug.position.set(I.jar[0] + 0.24, top + 0.14 * e, I.jar[1] + 0.05);
      const pr = Math.max(0, Math.min(1, (t - tw + 0.1) / 0.2)) * (t < tw + 3.2 ? 1 : 0); st.visible = pr > 0.01; st.scale.set(1, 0.12 * pr, 1); st.position.set(I.jar[0] - 0.105, top + 0.17, I.jar[1] - 0.05); st.rotation.z = 0.12;
      const f = Math.min(1, Math.max(0, (t - tw) / 3)); surf.visible = f > 0.01; surf.position.set(I.jar[0] - 0.12, top + 0.02 + 0.07 * f, I.jar[1] - 0.05); surf.scale.setScalar(0.7 + 0.4 * f);
      H[0].set(t, { p: [I.lot[0], I.y + 1.15, I.lot[2]], k: 0.6 }); H[1].root.visible = false; [2, 3].forEach((i, j) => H[i].set(t, { p: [I.d[j][0], I.y + 0.69 * H[i].s, I.d[j][1]], k: 0.85, slack: 1 })); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[CAVE[0] - 0.6, CY() + 0.9, CAVE[1] + 2.0], [CAVE[0] - 0.5, CY() + 0.8, CAVE[1] + 2.2]], look: [[CAVE[0] + 0.25, CY() + 0.5, CAVE[1] + 3.0], [CAVE[0] + 0.2, CY() + 0.5, CAVE[1] + 3.0]], fov: [36, 32], handheld: 0.08, aperture: 0.006, focus: 1.3 }),
});
