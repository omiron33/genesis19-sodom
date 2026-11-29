// The door opens a crack; a thread of silver light reaches out, draws the lantern in, and the door slams. Then the torches press again, and light gathers at the cracks.
export const kind = 'three';
import * as THREE from 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, DOOR, mob, W, keyed, carried } from '/song/lib/stage.js';
import { lantern, thread, arc, SILVER } from '/song/lib/actors.js';
export default shot('s24-pulled-in', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 14, center: [10, TY, 57] },
  build(S, P) {
    const R = cityStage(S, { at: [8, 57] }); const tr = W('reached', P.from), tp = W('pulled', P.from), ts = W('shut', P.from);
    const M = mob(S, P, { shadow: true, n: 44, press: (t) => 0.8 - 0.3 * Math.exp(-Math.pow((t - tp) / 0.8, 2)) });
    const L = lantern(S, { kind: 'brass', I: 5, s: 1.25 }); const path = keyed([[P.from, [11.7, TY + 1.5, 57.2]], [tp - 0.1, [11.6, TY + 1.5, 57.25]], [tp + 0.7, [13.4, TY + 1.5, 57.0]]], (x) => x * x * (3 - 2 * x)); const go = carried(L, path, P.from - 1.5, { damp: 1.2 });
    const T = thread(S); const sl = new THREE.PointLight(new THREE.Color(...SILVER), 0, 0, 2); sl.position.set(11.9, TY + 1.2, 57.3); S.scene.add(sl);
    return { update(t) { M.set(t); go(t);
      const o = Math.min(1, Math.max(0, (t - tr + 0.4) / 0.4)), c = Math.min(1, Math.max(0, (t - ts + 0.05) / 0.2)); const d = t - ts - 0.15; R.lotDoor.set(0.5 * o * (1 - c) + (d > 0 ? 0.03 * Math.sin(d * 30) * Math.exp(-d * 8) : 0));
      const r = L.ring(), show = Math.min(1, Math.max(0, (t - tr) / 0.45)); T.set(arc([12.6, TY + 1.4, 57.4], [r.x, r.y, r.z], 0.05), show, t < tp + 0.8 ? 1 : 0);
      sl.intensity = 2.5 * o * (1 - c) + (t > ts + 1 ? 5 * Math.min(1, (t - ts - 1) / 5) ** 2 : 0); sl.position.x = t > ts ? 12.1 : 11.9; } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[9.4, TY + 1.55, 60.4], [8.4, TY + 1.7, 61.2], [10.2, TY + 1.4, 58.6]], look: [[12.0, TY + 1.3, 57.1], [11.8, TY + 1.3, 57.1], [12.1, TY + 1.2, 57.0]], fov: [42, 34], handheld: 0.15 }),
});
