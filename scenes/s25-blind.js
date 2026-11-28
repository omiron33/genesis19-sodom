// A hard silver flash bursts from every crack of the door; every torch in the square goes out at once to a red smoulder.
export const kind = 'three';
import * as THREE from 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, mob, W } from '/song/lib/stage.js';
import { SILVER } from '/song/lib/actors.js';
export default shot('s25-blind', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 20, center: [6, TY, 57] },
  build(S, P) {
    cityStage(S, { at: [6, 57] }); const tb = W('struck', P.from) - 0.05;
    const M = mob(S, P, { shadow: false, n: 44, press: () => 0.8, blind: tb });
    const fl = new THREE.PointLight(new THREE.Color(...SILVER), 0, 0, 2); fl.position.set(11.6, TY + 1.4, 57.0); fl.castShadow = true; fl.shadow.mapSize.set(1024, 1024); fl.shadow.camera.near = 0.1; fl.shadow.camera.far = 50; S.scene.add(fl);
    return { update(t) { M.set(t); const d = t - tb; fl.intensity = d < 0 ? 1.4 + 6 * Math.max(0, 1 + d / 0.6) ** 3 : 400 * Math.exp(-d * 5) + 3 * Math.exp(-d * 0.8); } };
  },
  post: (t) => ({}),
  camera: (P) => rig({ from: P.from, to: P.to, path: [[1.5, TY + 2.4, 63.5], [1.0, TY + 2.6, 64.0]], look: [[9.5, TY + 1.4, 57.0], [9.5, TY + 1.3, 57.0]], fov: [46, 44], handheld: 0.15 }),
});
