// The plain shudders: palms and tamarisks bow in a hot blast; the salt crust lights from beneath, orange.
export const kind = 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { plainStage, height, W } from '/song/lib/stage.js';
import { fireRain, burning } from '/song/lib/judgment.js';
import { palm } from '/song/lib/city.js';
import { U } from '/song/lib/core.js';
export default shot('s50-overthrew', {
  sky: { hour: 'sulphur', az: 95, el: 9, extent: 40, center: [30, 2, 330], gust: 2.0 }, far: 40000,
  build(S, P) {
    const R = plainStage(S, { at: [30, 330], segor: false, scrub: [[34, 318, 1.6], [40, 322, 1.2], [26, 326, 1.4], [52, 300, 1.8], [12, 300, 1.3]], surf: 'emit += vec3(1., .32, .06) * rim * uGlow * (.5 + fb(w * .05)) * smoothstep(900., 150., length(w));', u: { uGlow: 0 } });
    for (const [x, z, h] of [[48, 285, 7.5], [22, 262, 8.5], [60, 250, 7]]) palm(S.scene, [x, height(x, z), z], { h, seed: x });
    const tw = W('overthrew', P.from); const F = fireRain(S, { c: [0, 0], R: 100, n: 30, t0: P.from - 5, t1: P.to + 3, top: 900, size: 22, light: 2500 }); const B = burning(S, { c: [0, 0], R: 75, k: () => 1, h: 16, light: 3000 });
    return { update(t) { F.set(t); B.set(t); const k = Math.min(1, Math.max(0, (t - tw) / 1.2)); R.land.mat.userData.u.uGlow.value = 0.22 * k; U.uGust.value = 1.0 + 1.6 * k; } };
  },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[36, 2.4, 340], [33, 2.0, 333]], look: [[10, 25, 0], [6, 30, 0]], fov: [42, 46], handheld: 0.25 }),
});
