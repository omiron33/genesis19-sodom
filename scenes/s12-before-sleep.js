// The room at night: the lantern turned low, the flames still; an orange glow begins to move on the ceiling.
export const kind = 'three';
import * as THREE from 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, roomStage, ROOM, TY, W, rest, flick } from '/song/lib/stage.js';
import { lantern, angel } from '/song/lib/actors.js';
export default shot('s12-before-sleep', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 12, center: [15, TY, 57] },
  build(S, P) {
    cityStage(S, { at: [14, 56] }); const B = roomStage(S, { fill: 0.9 }); const T = ROOM.table;
    const L = lantern(S, { kind: 'brass', I: 2.0, s: 1.1 }); const A = [angel(S, { seed: 1, I: 2 }), angel(S, { seed: 2, I: 2 })];
    const glo = new THREE.PointLight(new THREE.Color(1.0, 0.42, 0.14), 0, 0, 2); S.scene.add(glo); const tm = W('men', P.from);
    return { update(t) { B.set(t, 0.25); L.set(t, { p: rest(T[0] - 0.62, B.top, T[1] + 0.2, 1.1), k: 0.55, slack: 1 }); A[0].set(t, [16.9, TY + 1.0, 54.6], 0.8); A[1].set(t, [17.2, TY + 1.0, 56.3], 0.8);
      const k = Math.min(1, Math.max(0, (t - P.from + 0.2) / 1.4)); glo.position.set(12.7, TY + 2.9, 53.0 + 2.5 * Math.sin(t * 0.8)); glo.intensity = 6 * k * flick(t, 4) * (0.7 + 0.3 * Math.sin(t * 2.3)); } };
  },
  exposure: 1.35,
  camera: (P) => rig({ from: P.from, to: P.to, path: [[18.1, TY + 1.1, 60.6], [18.0, TY + 1.3, 60.3]], look: [[14.5, TY + 1.3, 55.0], [14.0, TY + 2.2, 54.5]], fov: [50, 48], handheld: 0.1 }),
});
