// The two dark lanterns sway idly and stay dark; the door swings shut in the light.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, KIN, W, carried } from '/song/lib/stage.js';
import { lantern } from '/song/lib/actors.js';
import { kinLanterns } from '/song/scenes/s30-to-kin.js';
export default shot('s32-nonsense', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 14, center: [-28, TY, 39] },
  async build(S, P) {
    const R = cityStage(S, { at: [-24, 42] }); const D = kinLanterns(S); { const fl = new (await import('three')).PointLight(0x9fb6e0, 14, 0, 2); fl.position.set(KIN[0] + 1.5, TY + 3.2, KIN[1] + 2.2); S.scene.add(fl); } const tn = W('nonsense', P.from);
    const L = lantern(S, { kind: 'brass', I: 6, s: 1.25 }); const go = carried(L, (t) => [KIN[0] + 0.05, TY + 1.55 - 0.15 * Math.min(1, Math.max(0, (t - tn) / 1.2)), KIN[1] + 1.25 + 0.3 * Math.min(1, Math.max(0, (t - tn) / 1.2))], P.from - 2, { damp: 1.6 });
    return { update(t) { go(t); const c = Math.min(1, Math.max(0, (t - tn + 0.2) / 0.5)); const d = t - tn - 0.3; R.kinDoor.set(-0.6 * (1 - c * c) + (d > 0 ? 0.02 * Math.sin(d * 25) * Math.exp(-d * 8) : 0));
      D.forEach((d2, i) => d2.set(t, { p: [KIN[0] + (i ? 1.0 : -1.0), TY + 2.2, KIN[1] + 0.28], tilt: [0.08 * Math.sin(t * 1.4 + i * 1.3), 0.03 * Math.sin(t * 1.1 + i * 2)] })); } };
  },
  exposure: 1.25,
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-31.2, TY + 1.0, 41.15], [-30.9, TY + 1.05, 41.2]], look: [[KIN[0] + 0.3, TY + 1.8, KIN[1]], [KIN[0], TY + 1.6, KIN[1]]], fov: [50, 46], handheld: 0.12 }),
});
