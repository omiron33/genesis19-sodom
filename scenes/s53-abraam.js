// Cool morning on a bare limestone height far to the west: a single standing stone; the camera rises past it.
export const kind = 'three';
import * as THREE from 'three';
import { shot } from '/song/lib/shot.js';
import { rig } from '/kit/motion.js';
import { land, setWorld, height, stones, mesh, mat } from '/song/lib/stage.js';
import { rockGeo } from '/song/lib/land.js';
import { plume } from '/song/lib/judgment.js';
export function summitSet(S, o = {}) {
  setWorld('height'); land(S.scene, { center: [0, 0], rMax: 40000 }); stones(S.scene, { kind: 'lime', at: [[4, 3, 0.5, 9], [-5, -2, 0.4, 7], [2, -9, 0.7, 10], [-9, 6, 0.6, 8]], seed: 21 });
  const g = rockGeo(77, 5, 1); g.scale(0.42, 1.25, 0.3); const st = mesh(g, mat('limestone', { uvless: true }), S.scene, [0, height(0, 0) + 1.05, 0]); st.rotation.set(0.04, 0.6, -0.03);
  const B = plume(S, { base: [500, height(500, -24000) - 300, -24000], h: 2600, w: 2200 }); return { B, stone: st };
}
export default shot('s53-abraam', {
  sky: { hour: 'morning', az: 80, el: 14, extent: 14, center: [0, 0, 0], gust: 0.6 }, far: 60000,
  build(S, P) { const Z = summitSet(S); return { update(t) { Z.B.set(t); } }; },
  camera: (P) => rig({ from: P.from, to: P.to, path: [[2.2, 0.6, 3.5], [1.4, 1.6, 2.6], [0.6, 2.6, 2.0]], look: [[0, 1.4, 0], [0, 1.9, -2], [0, 1.0, -30]], fov: [40, 44], handheld: 0.1 }),
});
