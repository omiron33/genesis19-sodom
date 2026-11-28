// Inside, behind a lattice, two small copper lanterns hang side by side in the dark; they shrink back as the torchlight flickers through.
export const kind = 'three';
import * as THREE from 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, roomStage, ROOM, TY, W, flick, carried } from '/song/lib/stage.js';
import { lantern } from '/song/lib/actors.js';
export default shot('s19-two-daughters', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 12, center: [16, TY, 60] },
  build(S, P) {
    cityStage(S, { at: [14, 56] }); const B = roomStage(S, { fill: 0.15 }); const td = W('daughters', P.from);
    const D = [0, 1].map((i) => lantern(S, { kind: 'copper', I: 2.4, s: 0.85, shadow: i === 0, seed: 4 + i }));
    const go = D.map((L, i) => carried(L, (t) => { const k = Math.min(1, Math.max(0, (t - td + 0.2) / 1.2)); return [16.6 + i * 0.55, TY + 1.55 - 0.05 * k, 62.6 + 0.6 * (k * k * (3 - 2 * k))]; }, P.from - 2, { damp: 1.2 }));
    const glo = new THREE.PointLight(new THREE.Color(1.0, 0.42, 0.14), 0, 0, 2); glo.position.set(15.0, TY + 1.6, 58.5); S.scene.add(glo);
    return { update(t) { B.set(t, 0.2); go.forEach((g) => g(t, 0.9)); glo.intensity = 1.6 * flick(t, 2) * (0.6 + 0.4 * Math.sin(t * 3.1) * Math.sin(t * 1.7)); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[16.55, TY + 1.15, 60.7], [16.7, TY + 1.12, 61.05], [16.85, TY + 1.1, 61.3]], look: [[16.95, TY + 1.0, 63.0], [16.95, TY + 0.98, 63.1], [16.95, TY + 0.98, 63.2]], fov: [40, 34], handheld: 0.08, aperture: 0.006, focus: 1.8 }),
});
