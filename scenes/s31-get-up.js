// The brass lantern swings hard before the two dark lanterns; its stars flash over them and over the door.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, KIN, W, carried } from '/song/lib/stage.js';
import { lantern } from '/song/lib/actors.js';
import { kinLanterns } from '/song/scenes/s30-to-kin.js';
export default shot('s31-get-up', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 14, center: [-28, TY, 39] },
  async build(S, P) {
    const R = cityStage(S, { at: [-24, 42] }); R.kinDoor.set(-0.25); const D = kinLanterns(S); { const fl = new (await import('three')).PointLight(0x9fb6e0, 14, 0, 2); fl.position.set(KIN[0] + 1.5, TY + 3.2, KIN[1] + 2.2); S.scene.add(fl); } const tg = W('get', P.from), tl = W('lord', P.from);
    const imp = (t) => 1.6 * Math.exp(-Math.pow((t - tg) / 0.25, 2)) - 1.4 * Math.exp(-Math.pow((t - tg - 0.6) / 0.25, 2)) + 1.4 * Math.exp(-Math.pow((t - tl) / 0.25, 2));
    const L = lantern(S, { kind: 'brass', I: 6, s: 1.25 }); const go = carried(L, (t) => [KIN[0] + 0.05, TY + 1.55, KIN[1] + 1.25], P.from - 2, { damp: 0.9, push: (t) => [imp(t) * 6, 0] });
    return { update(t) { go(t); D.forEach((d, i) => d.set(t, { p: [KIN[0] + (i ? 1.0 : -1.0), TY + 2.2, KIN[1] + 0.28], tilt: [0.03 * Math.sin(t * 1.1 + i), 0.02 * Math.sin(t * 0.9 + i * 2)] })); } };
  },
  exposure: 1.25,
  camera: (P) => rig({ from: P.from, to: P.to, path: [[-24.4, TY + 1.4, 41.15], [-24.9, TY + 1.45, 41.2]], look: [[KIN[0], TY + 1.7, KIN[1]], [KIN[0] - 0.2, TY + 1.75, KIN[1]]], fov: [50, 48], handheld: 0.15 }),
});
