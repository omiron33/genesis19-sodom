// By the door a jug tips and water pours into a stone basin; the silver light trembles in the water.
export const kind = 'three';
import * as THREE from 'three';
import { shot } from '/song/lib/shot.js';
import { rig, spring } from '/kit/motion.js';
import { cityStage, TY, W, vessel, basin, rest, mesh } from '/song/lib/stage.js';
import { M } from '/song/lib/core.js';
import { lantern, angel } from '/song/lib/actors.js';
export default shot('s06-wash-feet', {
  sky: { hour: 'copper', az: 258, el: 2.5, extent: 12, center: [10, TY, 58], gust: 0.5 },
  build(S, P) {
    cityStage(S, { at: [8, 62] }); const sc = S.scene; const B = basin(sc, [10.9, TY, 58.9], { r: 0.34 });
    const jug = new THREE.Group(); sc.add(jug); jug.position.set(11.15, TY + 0.0, 59.55); const jv = vessel(jug, 'jar', [0, 0, 0], 0.75, 'clay');
    const tw = W('wash', P.from), sm = M('plain', { transparent: true, opacity: 0.7, env: 1.8, surf: 'alb = vec3(.55, .62, .66) * (.8 + .4 * fb(p * vec3(40., 4., 40.) - vec3(0., uTime * 8., 0.))); rough = .05;' }); const stream = mesh(new THREE.CylinderGeometry(0.012, 0.018, 1, 10, 6, true), sm, sc); stream.castShadow = false;
    const L = lantern(S, { kind: 'brass', I: 4, s: 1.25 }); const A = [angel(S, { seed: 1, I: 5 }), angel(S, { seed: 2, I: 5 })];
    return { update(t) {
      const k = Math.min(1, Math.max(0, (t - (tw - 0.9)) / 0.7)), tip = 1.2 * (k * k * (3 - 2 * k)) - 0.06 * Math.sin(Math.max(0, t - tw) * 7) * Math.exp(-Math.max(0, t - tw) * 3);
      jug.rotation.set(tip, 0, 0); jug.position.set(11.15, TY + 0.0 + 0.24 * k, 59.55 - 0.18 * k);
      const pour = Math.max(0, Math.min(1, (t - tw + 0.15) / 0.2)); stream.visible = pour > 0.01; stream.scale.set(1.6, 0.40 * pour, 1.6); stream.position.set(11.05, TY + 0.33 - 0.20 * pour, 59.15);
      B.ripple(pour * 0.004); L.set(t, { p: [9.6, TY + 1.55 + 0.03 * Math.sin(t * 1.3), 59.6], tilt: [0.03 * Math.sin(t * 1.7), 0.02 * Math.cos(t * 1.4)], k: 1 });
      A[0].set(t, [8.3, TY + 1.1, 59.8], 1.2); A[1].set(t, [7.8, TY + 1.15, 58.2], 1.2);
    } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[9.6, TY + 0.85, 57.3], [9.75, TY + 0.75, 57.55]], look: [[11.0, TY + 0.15, 59.2], [11.0, TY + 0.12, 59.15]], fov: [42, 38], handheld: 0.1, aperture: 0.01, focus: 1.9 }),
});
