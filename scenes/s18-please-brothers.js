// The brass lantern alone under the porch before the sea of torches, its stars thrown over the smoke.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { cityStage, TY, mob, W, carried } from '/song/lib/stage.js';
import { lantern } from '/song/lib/actors.js';
export default shot('s18-please-brothers', {
  sky: { hour: 'night', az: 250, moonAz: 120, moonEl: 34, extent: 14, center: [9, TY, 57] },
  build(S, P) {
    cityStage(S, { at: [8, 57] }); const tp = W('please', P.from), tw = W('wicked', P.from);
    const M = mob(S, P, { shadow: true, n: 44, press: () => 0.45 });
    const L = lantern(S, { kind: 'brass', I: 5, s: 1.25 });
    const path = (t) => [10.3 - 0.35 * Math.exp(-Math.pow((t - tp - 0.2) / 0.5, 2)) - 0.3 * Math.exp(-Math.pow((t - tw - 0.1) / 0.5, 2)), TY + 1.55 - 0.15 * Math.exp(-Math.pow((t - tp - 0.2) / 0.5, 2)), 57.1];
    const go = carried(L, path, P.from - 1.5, { damp: 1.5 });
    return { update(t) { M.set(t); go(t); } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[11.7, TY + 1.75, 58.3], [11.6, TY + 1.7, 58.6], [11.5, TY + 1.65, 58.9]], look: [[6.0, TY + 1.5, 56.0], [6.0, TY + 1.5, 56.4], [6.0, TY + 1.55, 56.8]], fov: [48, 44], handheld: 0.15 }),
});
