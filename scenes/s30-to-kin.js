// The brass lantern hurries down the dark lane to another door, where two lanterns hang unlit on their hooks.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, KIN, keyed, carried, mesh, mat } from '/song/lib/stage.js';
import { lantern } from '/song/lib/actors.js';
import * as THREE from 'three';
export function kinLanterns(S) { const D = [-1.0, 1.0].map((dx, i) => { const L = lantern(S, { kind: 'dark', s: 1.0, seed: 8 + i }); mesh(new THREE.BoxGeometry(0.03, 0.03, 0.3), mat('bronze'), S.scene, [KIN[0] + dx, TY + 2.25, KIN[1] + 0.15]); return L; }); return D; }
export default shot('s30-to-kin', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 30, center: [-15, TY, 40] },
  async build(S, P) {
    const R = cityStage(S, { at: [-14, 44] }); R.kinDoor.set(-0.25); const D = kinLanterns(S); { const fl = new (await import('three')).PointLight(0x9fb6e0, 14, 0, 2); fl.position.set(KIN[0] + 1.5, TY + 3.2, KIN[1] + 2.2); S.scene.add(fl); }
    const L = lantern(S, { kind: 'brass', I: 6, s: 1.25 }); const go = carried(L, keyed([[P.from - 0.5, [-1.5, TY + 1.5, 41.0]], [P.to - 0.8, [-26.2, TY + 1.5, 40.4]], [P.to + 1, [-27.0, TY + 1.5, 40.1]]], (x) => x), P.from - 2, { damp: 1.4 });
    return { update(t) { go(t); D.forEach((d, i) => d.set(t, { p: [KIN[0] + (i ? 1.0 : -1.0), TY + 2.2, KIN[1] + 0.28], tilt: [0.03 * Math.sin(t * 1.1 + i), 0.02 * Math.sin(t * 0.9 + i * 2)] })); } };
  },
  exposure: 1.25,
  camera: (P) => rig({ from: P.from, to: P.to, path: [[1.0, TY + 1.8, 41.0], [-10, TY + 1.7, 41.0], [-21.5, TY + 1.6, 40.9]], look: [[-4, TY + 1.4, 40.6], [-16, TY + 1.4, 40.3], [-28, TY + 1.6, 39.2]], fov: [44, 42], handheld: 0.18 }),
});
