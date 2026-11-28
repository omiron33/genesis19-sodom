// The ground of Genesis 19. Two places:
//  'plain'  the cities of the plain below sea level: Sodom on its low mound at the origin (gate to +z),
//           white salt crust all round, the Salt Sea to the east (+x), Segor on a knoll at the foot of
//           the southern mountain (+z), the cave high in that mountain, Moab red across the water.
//  'height' the bare limestone summit far to the west where Abraam had stood; the land falls away east (-z)
//           to the plain, a kilometre below.
import * as THREE from 'three';
import { M } from '/song/lib/core.js';
import { rng, fbm2, n2, smooth, clamp, lerp, fbm3 } from '/song/lib/noise.js';

let WORLD = 'plain';
export const setWorld = (w) => { WORLD = w; };
export const world = () => WORLD;

export const SEGOR = [420, 2150];
export const CAVE = [260, 3050];   // the cave mouth, on the mountain's north face, looking back over the plain
function mountain(x, z) {
  const e = 2550 + 260 * (fbm2(x * 0.0011 + 4, 2.3, 4) - 0.5) * 2;           // the foot of the mountain
  const d = z - e; if (d < -400) return 0;
  const k = smooth(-300, 1400, d), rid = fbm2(x * 0.0024 + 7, z * 0.0024, 5), gul = Math.abs(fbm2(x * 0.006 + 1, z * 0.0035 + 3, 4) - 0.5) * 2;
  let h = 620 * Math.pow(k, 1.25) * (0.75 + 0.5 * rid) - 70 * (1 - gul) * smooth(0, 300, d);
  const st = 9, q = h / st, tq = (Math.floor(q) + smooth(0.55, 1, q - Math.floor(q))) * st; h = lerp(h, tq, 0.45 * smooth(50, 200, h));   // ledges of sandstone
  return Math.max(0, h + 6 * (fbm2(x * 0.03, z * 0.03, 3) - 0.5) * smooth(0, 80, d));
}
function plain(x, z) {
  const r = Math.hypot(x, z);
  let h = (fbm2(x * 0.004 + 3, z * 0.004, 4) - 0.5) * 2.4 + (fbm2(x * 0.06, z * 0.06, 3) - 0.5) * 0.25 + (fbm2(x * 0.9, z * 0.9, 2) - 0.5) * 0.02;
  h += 4.2 * (1 - smooth(80, 140, r)) + 0.6 * (fbm2(x * 0.05 + 9, z * 0.05, 3) - 0.5) * (1 - smooth(60, 120, r));   // the mound
  h = lerp(h, 4.2, 1 - smooth(76, 96, r));                                                                         // the town itself stands level
  const sea = 950 + 300 * (fbm2(z * 0.0009 + 2, 7.7, 4) - 0.5) * 2 - x; h -= 5 * smooth(-60, -400, sea);          // the shore falls to the water
  const sg = Math.hypot(x - SEGOR[0], z - SEGOR[1]); h += 16 * Math.pow(1 - smooth(20, 190, sg), 1.4);
  h += mountain(x, z);
  h += smooth(-2600, -5200, x) * 760 * (0.7 + 0.5 * fbm2(x * 0.0006, z * 0.0006 + 5, 4));                        // the western scarp
  h += smooth(7000, 11000, x) * 900 * (0.65 + 0.6 * fbm2(x * 0.0004 + 3, z * 0.0005, 5));                         // the mountains of Moab
  return h;
}
function summit(x, z) {
  const r = Math.hypot(x, z * 0.8);
  let h = -0.06 * r + (fbm2(x * 0.3, z * 0.3, 3) - 0.5) * 0.4 + (fbm2(x * 2.1, z * 2.1, 2) - 0.5) * 0.06;
  h += -1150 * Math.pow(smooth(12, 3000, -z), 0.5) * (0.8 + 0.25 * fbm2(x * 0.0008, z * 0.0008, 4)) - 60 * smooth(60, 3000, r) * (fbm2(x * 0.002, z * 0.002, 4) - 0.3);
  const fl = -1150 + 900 * smooth(15000, 26000, -z) * fbm2(x * 0.0003 + 7, 1, 4); return Math.max(h, fl + (fbm2(x * 0.002, z * 0.002, 3) - 0.5) * 6);
}
export function height(x, z) { return WORLD === 'height' ? summit(x, z) : plain(x, z); }

// trodden places: [x, z, r] spots and [x0, z0, x1, z1, w] paths, as a 0..1 field around the scene centre
export function bareField(spots = [], paths = []) {
  return (x, z) => {
    let b = 0; const w = (fbm2(x * 1.1, z * 1.1 + 7, 3) - 0.5) * 0.9;
    for (const [a, c, r] of spots) b = Math.max(b, 1 - smooth(r * 0.75, r * 1.2, Math.hypot(x - a, z - c) + w * Math.min(1, r * 0.4)));
    for (const [x0, z0, x1, z1, wd] of paths) { const dx = x1 - x0, dz = z1 - z0, k = clamp(((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz)); const d = Math.hypot(x - x0 - dx * k, z - z0 - dz * k); b = Math.max(b, 0.95 * (1 - smooth(wd * 0.5, wd, d + w * 0.35))); }
    return b;
  };
}
// The ground shader. Salt crust in plates with raised white rims; grey mud between; dark bitumen seeps
// near the shore; trodden dust on the mound and the roads; red sandstone in ledges, grey marl bands.
const GROUND = `
  float hgt = p.y; vec2 w = p.xz; float rr = length(w - uC);
  vec2 bq = (w - uC) / 96. + .5; float bare = (bq.x > .0 && bq.x < 1. && bq.y > 0. && bq.y < 1.) ? texture(uBare, bq).r : 0.;
  float f = fb(w * .7), g = fb(w * 4.), k = vn(w * 50.), big = fb(w * .011 + 3.);
  // salt crust
  vec3 pc = cell2(w * 1.15 + .25 * vec2(fb(w * 2.), fb(w * 2. + 5.))); float rim = smoothstep(.10, .0, pc.y - pc.x);
  vec3 pc2 = cell2(w * 5.3 + 11.); float rim2 = smoothstep(.06, .0, pc2.y - pc2.x) * smoothstep(.03, .006, px);
  vec3 mud = mix(vec3(.30, .27, .23), vec3(.44, .40, .34), f) * (.8 + .35 * g);
  vec3 salt = mix(vec3(.70, .68, .63), vec3(.88, .87, .83), g) * (.9 + .12 * k);
  float sk = smoothstep(.35, .62, big + .25 * (f - .5)) * uSalt;
  vec3 crust = mix(mud, salt, clamp(sk * (.55 + .45 * fract(pc.z * 7.)) + rim * .8 * uSalt, 0., 1.)); crust = mix(crust, salt * 1.06, rim2 * .5 * uSalt);
  crust = mix(crust, vec3(.05, .045, .04) * (.7 + .6 * g), smoothstep(.70, .78, fb(w * .05 + 21.)) * smoothstep(300., 900., p.x) * .8);   // bitumen seeps near the sea
  float town0 = (1. - smoothstep(85., 140., length(w))) * uTown; h += (.010 * rim + .004 * rim2 + .006 * f) * smoothstep(.2, .01, px) * (1. - max(bare, town0));
  // trodden dust (the mound, roads, yards)
  vec3 dust = mix(vec3(.36, .31, .25), vec3(.52, .46, .37), f) * (.75 + .4 * g); dust *= 1. - .12 * smoothstep(.55, .8, fb(w * 9.));
  { vec3 c = cell2(w * 7. + .3 * vn(w * 9.)); float st = smoothstep(.16, .06, c.x) * step(.86, c.z) * smoothstep(.04, .01, px); dust = mix(dust, vec3(.42, .38, .33) * (.7 + .5 * fract(c.z * 9.)), st * .7); h += .010 * st; }
  float town = (1. - smoothstep(85., 140., length(w))) * uTown;
  alb = mix(crust, dust, clamp(max(bare, town), 0., 1.));
  // the mountains: sandstone ledges and marl
  float slope = 1. - n.y; float mt = smoothstep(4., 30., hgt) * uRock;
  if (mt > 0.) { float band = fract(hgt / 9.); vec3 sand = mix(vec3(.42, .18, .09), vec3(.66, .36, .20), fb(vec2(hgt * .3, w.x * .02 + w.y * .02))) * (.75 + .4 * vn(vec2(w.x * .5 + w.y * .5, hgt * 3.)));
    vec3 marl = mix(vec3(.55, .50, .43), vec3(.70, .66, .58), g); vec3 rock = mix(sand, marl, smoothstep(.55, .62, fb(vec2(hgt * .11, 3.))) * .8);
    rock *= 1. - .25 * smoothstep(.8, .95, band); alb = mix(alb, rock, mt * clamp(.35 + slope * 2.2, 0., 1.)); }
  alb = mix(alb, vec3(.10, .085, .07), smoothstep(-1.4, -3.5, hgt) * uSalt * .7);   // wet black shore mud
  alb *= uTint; rough = mix(.94, .55, smoothstep(-1.2, -3., hgt));`;
const LIME = `
  float hgt = p.y; vec2 w = p.xz; float f = fb(w * .8), g = fb(w * 6.), k = vn(w * 70.);
  vec3 c = cell2(w * 1.7 + .4 * fb(w)); float crack = smoothstep(.05, .0, c.y - c.x);
  alb = mix(vec3(.48, .45, .40), vec3(.68, .64, .57), f) * (.8 + .3 * g); alb = mix(alb, vec3(.36, .30, .20), smoothstep(.55, .75, fb(w * .4 + 9.)) * .45);
  float soil = smoothstep(.45, .7, fb(w * .25 + 3.)) * smoothstep(.2, .0, 1. - n.y); alb = mix(alb, vec3(.34, .25, .17) * (.8 + .3 * g), soil * .6);
  alb *= 1. - .45 * crack; float far = smoothstep(200., 2000., -p.z); alb = mix(alb, mix(vec3(.62, .55, .46), vec3(.80, .76, .70), fb(w * .004)), far);
  alb *= uTint; rough = .93; h += (.03 * f + .01 * g - .02 * crack) * smoothstep(.15, .01, px);`;
export function land(scene, o = {}) {
  const c = o.center ?? [0, 0], bare = o.bare ?? bareField();
  const NR = o.nr ?? 240, NA = o.na ?? 380, rMax = o.rMax ?? 30000, r0 = o.r0 ?? 60, pos = [], idx = [];
  const rad = (i) => { const k = i / NR; return r0 * k * 2.0 + rMax * Math.pow(k, 6); };
  pos.push(c[0], height(...c), c[1]);
  for (let i = 1; i <= NR; i++) for (let j = 0; j < NA; j++) { const a = j / NA * 2 * Math.PI + (i % 2) * Math.PI / NA, r = rad(i), x = c[0] + Math.cos(a) * r, z = c[1] + Math.sin(a) * r; pos.push(x, height(x, z), z); }
  for (let j = 0; j < NA; j++) idx.push(0, 1 + (j + 1) % NA, 1 + j);
  for (let i = 1; i < NR; i++) for (let j = 0; j < NA; j++) { const a = 1 + (i - 1) * NA + j, b = 1 + (i - 1) * NA + (j + 1) % NA, d = a + NA, e = b + NA; idx.push(a, b, d, b, e, d); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); geo.setIndex(idx); geo.computeVertexNormals();
  const N = 384, D = new Uint8Array(N * N * 4); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const b = bare(c[0] + (i + 0.5) / N * 96 - 48, c[1] + (j + 0.5) / N * 96 - 48); D.fill(clamp(b) * 255, (j * N + i) * 4, (j * N + i) * 4 + 4); }
  const tex = new THREE.DataTexture(D, N, N); tex.magFilter = tex.minFilter = THREE.LinearFilter; tex.needsUpdate = true;
  const surf = (WORLD === 'height' ? LIME : GROUND) + (o.surf ?? '');
  const mat = M('plain', { surf, u: { uBare: tex, uC: c, uSalt: o.salt ?? 1, uTown: o.town ?? 1, uRock: o.rock ?? 1, uTint: o.tint ?? [1, 1, 1], ...(o.u ?? {}) }, fragHead: o.fragHead, bump: 1 });
  const mesh = new THREE.Mesh(geo, mat); mesh.receiveShadow = true; mesh.castShadow = o.cast ?? true; mesh.frustumCulled = false; scene.add(mesh);
  return { mesh, bare, mat };
}
export function rockGeo(seed, detail = 5, flat = 0.72) {
  const g0 = new THREE.IcosahedronGeometry(1, detail * 4), p = g0.attributes.position, r = rng(seed); const ox = r() * 50, oy = r() * 50;
  const cuts = [...Array(14)].map(() => { const v = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(); return [v, 0.66 + 0.26 * r()]; });
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let d = 1; for (const [c, k] of cuts) { const q = v.dot(c); if (q > 0) d = Math.min(d, lerp(d, k / Math.max(q, 1e-3), 0.97)); } d *= 1 + 0.20 * (fbm3(v.x * 1.6 + ox, v.y * 1.6 + oy, v.z * 1.6, 4) - 0.5) + 0.07 * (fbm3(v.x * 7 + ox, v.y * 7, v.z * 7 + oy, 3) - 0.5); v.multiplyScalar(d); p.setXYZ(i, v.x, v.y * flat, v.z); }
  g0.computeVertexNormals(); const n = g0.attributes.normal;
  const map = new Map(); for (let i = 0; i < p.count; i++) { const k = `${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`; const a = map.get(k) ?? [0, 0, 0]; a[0] += n.getX(i); a[1] += n.getY(i); a[2] += n.getZ(i); map.set(k, a); }
  for (let i = 0; i < p.count; i++) { const a = map.get(`${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`), l = Math.hypot(...a) || 1; n.setXYZ(i, a[0] / l, a[1] / l, a[2] / l); }
  return g0;
}
export function instances(scene, geo, mat, list, { cast = true } = {}) {
  const im = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length)), m = new THREE.Matrix4(), q = new THREE.Quaternion();
  list.forEach((o, i) => { q.setFromEuler(new THREE.Euler(...(o.r ?? [0, 0, 0]))); const s = o.s ?? 1; m.compose(new THREE.Vector3(...o.p), q, Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s)); im.setMatrixAt(i, m); });
  if (!list.length) im.count = 0;
  if (list.some((o) => o.c)) { const c = new Float32Array(Math.max(1, list.length) * 3); list.forEach((o, i) => c.set(o.c ?? [1, 1, 1], i * 3)); im.instanceColor = new THREE.InstancedBufferAttribute(c, 3); }
  im.castShadow = cast; im.receiveShadow = true; im.frustumCulled = false; scene.add(im); return im;
}
// stones in families: a big one with smaller ones round it. at: [[x, z, size, n]]; kind 'sand' | 'lime'
export function stones(scene, o) {
  const rnd = rng(o.seed ?? 3), mat = M(o.kind === 'lime' ? 'limestone' : 'sandstone', { uvless: true }); const sets = [[], [], []];
  for (const [x, z, s, n] of o.at) {
    const put = (px, pz, ss, k) => sets[k % 3].push({ p: [px, height(px, pz) + ss * 0.16, pz], s: ss, r: [(rnd() - 0.5) * 0.4, rnd() * 6.28, (rnd() - 0.5) * 0.4] });
    put(x, z, s, Math.floor(rnd() * 3)); for (let i = 0; i < (n ?? 6); i++) { const a = rnd() * 6.283, d = s * (0.9 + 1.6 * rnd()); put(x + Math.cos(a) * d, z + Math.sin(a) * d, s * (0.08 + 0.3 * rnd() * rnd()), i); }
  }
  sets.forEach((l, i) => l.length && instances(scene, rockGeo(11 + i * 7, 4), mat, l));
}
export { smooth, clamp, lerp, fbm2, n2, fbm3, rng };
