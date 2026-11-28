// Inside: the door bows against its bar; the studs rattle; dust falls; the bar bends.
export const kind = 'three';
import * as THREE from 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, roomStage, TY, DOOR, W, flick } from '/song/lib/stage.js';
import { angel } from '/song/lib/actors.js';
import { puff } from '/song/lib/fire.js';
export default shot('s23-break-door', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 12, center: [14, TY, 57] },
  build(S, P) {
    const R = cityStage(S, { at: [14, 56] }); roomStage(S, { fill: 1.6 }); const tb = W('break', P.from);
    const A = [angel(S, { seed: 1, I: 2.5 }), angel(S, { seed: 2, I: 2.5 })];
    const glo = new THREE.PointLight(new THREE.Color(1.0, 0.45, 0.15), 0, 0, 2); glo.position.set(11.4, TY + 1.3, 57); S.scene.add(glo);
    const du = puff(S.scene, { at: () => [12.5, TY + 2.05, DOOR[1]], t0: tb, n: 30, spread: 0.6, size: 0.14, a: 0.22, up: -0.5, life: 1.8, color: [0.5, 0.42, 0.33] });
    return { update(t) { const k = Math.max(0, Math.sin(Math.max(0, t - P.from) * 5.5)) * Math.min(1, (t - P.from) / 0.5); const bk = t > tb ? Math.exp(-(t - tb) * 1.5) : 0;
      R.lotDoor.set(0.03 * k + 0.06 * bk, -0.06 * k - 0.12 * bk); R.bar.rotation.y = 0; R.bar.scale.set(1, 1, 1); R.bar.position.x = 12.62 + 0.04 * k + 0.07 * bk; du.set(t); glo.intensity = 7 * flick(t, 3);
      A[0].set(t, [16.8, TY + 1.0, 55.6], 0.8); A[1].set(t, [17.2, TY + 1.0, 57.2], 0.8); } };
  },
  exposure: 1.3,
  camera: (P) => rig({ from: P.from, to: P.to, path: [[15.6, TY + 1.4, 58.6], [15.2, TY + 1.3, 58.3]], look: [[12.5, TY + 1.1, 56.9], [12.5, TY + 1.1, 56.95]], fov: [44, 42], handheld: 0.22 }),
});
