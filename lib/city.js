// Sodom: a walled town of sun-dried brick on its level mound, bitumen-black at the foot of every wall.
// The gate faces south (+z). Inside it, the square with the cistern and the palms; on its east side Lot's
// house with the porch and the cedar door; a lane runs west from the square to the sons-in-law's door.
import * as THREE from 'three';
import { mergeGeometries } from '/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';
import { M } from '/song/lib/core.js';
import { rng, fbm3, smooth } from '/song/lib/noise.js';
import { height, instances } from '/song/lib/land.js';
import { mesh, mat, sweep, turned } from '/song/lib/props.js';

export const TY = 4.2;            // the town's level
export const GATE = [0, 78];      // the middle of the gate passage
export const DOOR = [12, 57];     // Lot's door, in the wall plane x = 12, facing west (-x)
export const PORCH = [10.4, 57];  // under the porch roof, before the door
export const LANE_Z = 40;         // the lane that runs west from the square
export const KIN = [-28, 38.6];   // the sons-in-law's door, in the wall plane z = 38.6, facing south (+z)
export const CISTERN = [-6.5, 60];
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const box = (x0, y0, z0, x1, y1, z1) => { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0, Math.max(1, Math.round((x1 - x0) / 1.2)), Math.max(1, Math.round((y1 - y0) / 1.2)), Math.max(1, Math.round((z1 - z0) / 1.2))); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g; };
// soften a box's edges a little (worn mud corners): push vertices along noise
const worn = (g, k = 0.05, seed = 1) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), d = k * (fbm3(x * 0.6 + seed, y * 0.6, z * 0.6, 3) - 0.5); p.setXYZ(i, x + d, y + d * 0.3, z + d); } g.computeVertexNormals(); return g; };
const brick = (o = {}) => mat('mudbrick', { u: { uPlaster: o.plaster ?? 0.5, uBit: o.bit ?? 0.95, uBase: TY } }, 'mb' + (o.plaster ?? 0.5) + (o.bit ?? 0.95));

// a house: a block x0..x1, z0..z1, h high, with a parapet; beams out of the street faces; doors and windows
function house(G, B, D, Wn, r, x0, z0, x1, z1, h, faces) {
  G.push(worn(box(x0, TY - 0.6, z0, x1, TY + h, z1), 0.06, r() * 9));
  const lip = 0.22; G.push(worn(box(x0, TY + h, z0, x1, TY + h + 0.32, z0 + lip), 0.04)); G.push(worn(box(x0, TY + h, z1 - lip, x1, TY + h + 0.32, z1), 0.04)); G.push(worn(box(x0, TY + h, z0, x0 + lip, TY + h + 0.32, z1), 0.04)); G.push(worn(box(x1 - lip, TY + h, z0, x1, TY + h + 0.32, z1), 0.04));
  for (const f of faces) {
    const [ax, az, len, nx, nz] = f === 'n' ? [x0, z0, x1 - x0, 0, -1] : f === 's' ? [x0, z1, x1 - x0, 0, 1] : f === 'w' ? [x0, z0, z1 - z0, -1, 0] : [x1, z0, z1 - z0, 1, 0];
    const along = (u) => (nx ? [ax, az + u] : [ax + u, az]);
    for (let u = 0.45; u < len - 0.3; u += 0.62 + 0.1 * r()) if (r() < 0.8) { const [x, z] = along(u); B.push({ p: [x + nx * 0.16, TY + h - 0.28, z + nz * 0.16], s: [1, 1, 1], r: nx ? [0, 0, Math.PI / 2] : [Math.PI / 2, 0, 0], c: [0.8 + 0.4 * r(), 1, 1] }); }
    if (r() < 0.55 && len > 3) { const u = 0.8 + r() * (len - 2.2), [x, z] = along(u); D.push({ p: [x + nx * 0.03, TY + 0.95, z + nz * 0.03], s: nx ? [0.06, 1.9, 1.0] : [1.0, 1.9, 0.06] }); }
    if (r() < 0.7 && len > 2.5) { const u = 0.6 + r() * (len - 1.2), [x, z] = along(u); Wn.push({ p: [x + nx * 0.02, TY + h * (0.55 + 0.2 * r()), z + nz * 0.02], s: nx ? [0.05, 0.36, 0.5] : [0.5, 0.36, 0.05] }); }
  }
}

// town(S, { lot: true, kin: true, far: true, keep(x,z) }) -> { lotDoor, kinDoor, gateLeaves, ... }
export function town(S, o = {}) {
  const sc = S.scene, r = rng(o.seed ?? 19), G = [], B = [], D = [], Wn = [];
  // the wall, with square towers, open at the gate
  const RW = 78, segs = 96;
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * 2 * Math.PI, a1 = ((i + 1) / segs) * 2 * Math.PI, am = (a0 + a1) / 2; let d = ((am + Math.PI) % (2 * Math.PI)) - Math.PI; if (Math.abs(d) < 0.075) continue;
    const L = RW * (a1 - a0) + 0.2, g = worn(box(-L / 2, TY - 1.2, -1.4, L / 2, TY + 7.4 + 0.4 * Math.sin(i * 1.7), 1.4), 0.08, i); g.rotateY(am); g.translate(Math.sin(am) * RW, 0, Math.cos(am) * RW); G.push(g);
    if (i % 8 === 4) { const t = worn(box(-2.7, TY - 1.2, -2.7, 2.7, TY + 9.2, 2.7), 0.1, i); t.rotateY(am); t.translate(Math.sin(am) * (RW + 0.6), 0, Math.cos(am) * (RW + 0.6)); G.push(t); }
  }
  // the gatehouse: two towers, a roofed passage with benches, cedar lintels
  for (const s of [-1, 1]) { G.push(worn(box(s * 2.4 - (s > 0 ? 0 : 6.2), TY - 1.2, GATE[1] - 4.2, s * 2.4 + (s > 0 ? 6.2 : 0), TY + 10.4, GATE[1] + 4.2), 0.09, 3 + s)); G.push(worn(box(s > 0 ? 1.55 : -2.4, TY - 0.05, GATE[1] - 3.8, s > 0 ? 2.4 : -1.55, TY + 0.5, GATE[1] + 3.0), 0.03, 9 + s)); }
  G.push(worn(box(-2.6, TY + 4.6, GATE[1] - 4.2, 2.6, TY + 10.0, GATE[1] + 4.2), 0.07, 5));
  for (let z = GATE[1] - 4.0; z <= GATE[1] + 4.0; z += 0.42) B.push({ p: [0, TY + 4.5, z], s: [1, 26, 1], r: [0, 0, Math.PI / 2], c: [1, 1, 1] });
  // the houses, block by block, leaving the street, the square, the lanes and the places we film
  const lanesX = [[-2.6, 2.6]], lanesZ = [[LANE_Z - 1.4, LANE_Z + 1.4], [14, 16.4], [-10, -7.6], [-36, -33.6]], cross = [[-27.6, -25.2], [25.2, 27.6]];
  const free = (x0, z0, x1, z1) => {
    if (z1 > 46 && x1 > -14 && x0 < 12 && z0 < 74) return false;                      // the square
    if (x0 < 2.6 && x1 > -2.6) return false; for (const [a, b] of lanesZ) if (z0 < b && z1 > a) return false; for (const [a, b] of cross) if (x0 < b && x1 > a) return false;
    for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) if (Math.hypot(x, z) > RW - 3.5) return false;
    if (o.kin !== false && x0 < KIN[0] + 5.5 && x1 > KIN[0] - 5.5 && z0 < KIN[1] + 0.2 && z1 > KIN[1] - 7.5) return false;
    if (o.lot !== false && x0 < 24.5 && x1 > 11.9 && z0 < 64.5 && z1 > 49.5) return false;   // Lot's house is built by hand
    return o.keep ? o.keep(x0, z0, x1, z1) : true;
  };
  for (let gz = -72; gz < 74; gz += 7.6) for (let gx = -74; gx < 74; gx += 0) {
    const w = 5 + 4.5 * r(), d = 6.8 + 0.8 * r(), x0 = gx, x1 = gx + w; gx += w;
    if (!free(x0, gz, x1, gz + d)) continue;
    const h = 3.2 + 1.6 * r() + (r() < 0.15 ? 2.2 : 0), faces = ['n', 's', 'e', 'w'].filter(() => true);
    house(G, B, D, Wn, r, x0, gz, x1, gz + d, h, faces);
  }
  // Lot's house: a front wall on the square with the porch and the door; a room; a courtyard behind
  const R = {};
  if (o.lot !== false) {
    const H = 4.4, bm = brick({ plaster: 0.75 }); const L = [];
    L.push(box(12, TY - 0.6, 49.6, 12.5, TY + H, DOOR[1] - 0.58), box(12, TY - 0.6, DOOR[1] + 0.58, 12.5, TY + H, 64.4), box(12, TY + 2.05, DOOR[1] - 0.6, 12.5, TY + H, DOOR[1] + 0.6));   // front, door gap
    L.push(box(12, TY - 0.6, 49.6, 24.4, TY + H, 50.1), box(12, TY - 0.6, 63.9, 24.4, TY + H, 64.4), box(23.9, TY - 0.6, 49.6, 24.4, TY + H, 64.4));                              // sides and back
    L.push(box(18.6, TY - 0.6, 50.1, 19.1, TY + H - 0.2, DOOR[1] - 0.6), box(18.6, TY - 0.6, DOOR[1] + 0.6, 19.1, TY + H - 0.2, 63.9), box(18.6, TY + 2.1, DOOR[1] - 0.6, 19.1, TY + H - 0.2, DOOR[1] + 0.6));   // the room's back wall to the courtyard
    L.push(box(12.4, TY + 3.25, 50.0, 18.7, TY + 3.55, 64.0));                                                                                                       // the room's roof
    L.push(box(12, TY + H, 49.6, 24.4, TY + H + 0.35, 49.9), box(12, TY + H, 64.1, 24.4, TY + H + 0.35, 64.4), box(12, TY + H, 49.6, 12.3, TY + H + 0.35, 64.4));
    // niches for lamps inside the room (dark recesses are boxes set slightly proud of the wall)
    const room = mesh(mergeGeometries(L.map((g) => worn(g.toNonIndexed(), 0.035, 7))), bm, sc); R.room = room;
    for (let z = 50.3; z < 63.9; z += 0.5) B.push({ p: [15.55, TY + 3.2, z], s: [1, 15.5, 1], r: [0, 0, Math.PI / 2], c: [0.9, 1, 1] });     // ceiling beams of the room
    for (let z = 49.9; z < 64.3; z += 0.62) B.push({ p: [11.8, TY + H - 0.3, z], s: [1, 1.2, 1], r: [0, 0, Math.PI / 2], c: [1, 1, 1] });
    // the porch: two posts, a beam, a reed roof
    const cd = mat('cedar');
    for (const z of [DOOR[1] - 1.6, DOOR[1] + 1.6]) mesh(sweep([V(9.7, TY, z), V(9.72, TY + 1.4, z + 0.01), V(9.7, TY + 2.55, z)], (u) => 0.085 - 0.01 * u, { S: 12 }), cd, sc);
    mesh(new THREE.BoxGeometry(0.18, 0.2, 4.0), cd, sc, [9.7, TY + 2.62, DOOR[1]]);
    for (let z = DOOR[1] - 1.9; z <= DOOR[1] + 1.9; z += 0.34) mesh(sweep([V(9.55, TY + 2.70, z), V(10.9, TY + 2.80, z), V(12.05, TY + 2.92, z)], 0.045, { S: 8 }), cd, sc);
    const reed = M('plain', { side: THREE.DoubleSide, surf: 'float s = sin(p.z * 260. + 3. * fb(p * 4.)) * .5 + .5; alb = mix(vec3(.30, .24, .14), vec3(.52, .44, .28), s * .7 + .3 * fb(p * 9.)); rough = .9; h = .002 * s;' });
    { const g = new THREE.PlaneGeometry(2.6, 4.4, 16, 24); g.rotateX(-Math.PI / 2); g.rotateZ(-0.1); g.translate(10.8, TY + 2.92, DOOR[1]); const q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setY(i, q.getY(i) + 0.03 * fbm3(q.getX(i) * 3, 0, q.getZ(i) * 3, 2)); g.computeVertexNormals(); mesh(g, reed, sc); }
    // the threshold stone and the step
    mesh(worn(box(11.5, TY - 0.1, DOOR[1] - 0.75, 12.6, TY + 0.06, DOOR[1] + 0.75), 0.02), mat('limestone'), sc);
    // the cedar door, hinged on its north edge, with bronze studs and an iron bar inside
    R.lotDoor = door(sc, [12.25, TY + 0.06, DOOR[1] - 0.55], { w: 1.1, h: 1.98, studs: true });
    R.bar = mesh(new THREE.BoxGeometry(0.09, 0.12, 1.5), cd, sc, [12.62, TY + 1.05, DOOR[1]]);
    for (const z of [DOOR[1] - 0.7, DOOR[1] + 0.7]) mesh(new THREE.BoxGeometry(0.12, 0.2, 0.08), mat('bronze'), sc, [12.6, TY + 1.05, z]);
  }
  // the sons-in-law's door on the lane (the house is one of the blocks; the door is set in its wall)
  if (o.kin !== false) {
    R.kinDoor = door(sc, [KIN[0] - 0.55, TY + 0.02, KIN[1] + 0.02], { w: 1.1, h: 1.95, axis: 'x' });
    G.push(worn(box(KIN[0] - 5, TY - 0.6, KIN[1] - 7, KIN[0] + 5, TY + 3.9, KIN[1] - 0.5), 0.05, 4));
    G.push(worn(box(KIN[0] - 5, TY - 0.6, KIN[1] - 0.5, KIN[0] - 0.6, TY + 3.9, KIN[1]), 0.05, 5), worn(box(KIN[0] + 0.6, TY - 0.6, KIN[1] - 0.5, KIN[0] + 5, TY + 3.9, KIN[1]), 0.05, 6), worn(box(KIN[0] - 0.6, TY + 2.0, KIN[1] - 0.5, KIN[0] + 0.6, TY + 3.9, KIN[1]), 0.05, 6));
  }
  // one merged mesh for all the brick
  const all = mergeGeometries(G.map((g) => (g.index ? g.toNonIndexed() : g)));
  R.brick = mesh(all, brick(), sc);
  const beam = new THREE.CylinderGeometry(0.085, 0.095, 0.42, 9); R.beams = instances(sc, beam, mat('cedar'), B);
  R.doors = instances(sc, new THREE.BoxGeometry(1, 1, 1, 2, 4, 2), mat('cedar'), D); R.windows = instances(sc, new THREE.BoxGeometry(1, 1, 1), M('bitumen'), Wn, { cast: false });
  // the square: a cistern, palms, a trough, jars by the gate
  if (o.square !== false) {
    const cu = new THREE.LatheGeometry([[0.0, 0], [1.25, 0], [1.3, 0.5], [1.25, 0.62], [1.05, 0.6], [1.0, 0.2]].map(([x, y]) => new THREE.Vector2(x, y)), 48); mesh(worn(cu, 0.04), mat('limestone', { side: THREE.DoubleSide }), sc, [CISTERN[0], TY, CISTERN[1]]);
    R.cisternWater = mesh(new THREE.CircleGeometry(1.0, 40), M('water', { env: 1.4 }), sc, [CISTERN[0], TY + 0.2, CISTERN[1]]); R.cisternWater.rotation.x = -Math.PI / 2;
    R.palms = [[7.5, 68.5, 7.2], [-10.5, 70.5, 8.4], [-13.5, 51, 6.5], [30, 56, 7], [-40, 12, 8], [40, -20, 9], [-20, -45, 7.5]].map(([x, z, h], i) => palm(sc, [x, TY, z], { h, seed: i }));
    for (const [x, z, s] of [[2.9, 72.5, 1.0], [3.4, 71.9, 0.8], [-3.1, 72.2, 0.9]]) { const g = new THREE.Group(); g.position.set(x, TY, z); g.scale.setScalar(s); mesh(turned('jar', 48, 2), mat('clay', { side: THREE.DoubleSide }), g); sc.add(g); }
  }
  return R;
}

// a plank door hinged at p (its hinge foot), w wide along +z (or +x), h high; set(a) opens it (radians)
export function door(sc, p, { w = 1.1, h = 1.98, studs = false, axis = 'z' } = {}) {
  const grp = new THREE.Group(); grp.position.set(...p); sc.add(grp); const leaf = new THREE.Group(); grp.add(leaf); const cd = mat('cedar');
  for (let i = 0; i < 5; i++) { const g = new THREE.BoxGeometry(0.075, h - 0.02 * (i % 2), w / 5 - 0.008, 1, 8, 2); g.translate(0, h / 2, (i + 0.5) * w / 5); mesh(g, cd, leaf); }
  for (const y of [0.32, h - 0.35]) mesh(new THREE.BoxGeometry(0.05, 0.14, w * 0.96), cd, leaf, [-0.06, y, w / 2]);
  if (studs) { const sg = new THREE.SphereGeometry(0.018, 10, 6), list = []; for (let y = 0.25; y < h - 0.1; y += 0.26) for (let k = 0; k < 4; k++) list.push({ p: [-0.045, y, 0.14 + k * (w - 0.28) / 3] }); const im = instances(leaf, sg, mat('bronze'), list); leaf.add(im); mesh(new THREE.TorusGeometry(0.06, 0.012, 8, 24), mat('bronze'), leaf, [-0.06, h * 0.5, w - 0.16]).rotation.y = Math.PI / 2; }
  if (axis === 'x') grp.rotation.y = Math.PI / 2;
  return { grp, leaf, set(a, push = 0) { leaf.rotation.y = a; leaf.position.x = push; } };
}

// a date palm: a leaning ringed trunk and a crown of arching fronds that answer the wind
export function palm(sc, p, { h = 7, seed = 0 } = {}) {
  const r = rng(40 + seed), grp = new THREE.Group(); grp.position.set(...p); sc.add(grp); const lx = (r() - 0.5) * 0.9, lz = (r() - 0.5) * 0.9;
  const P = []; for (let i = 0; i <= 30; i++) { const k = i / 30; P.push(V(lx * k * k * h * 0.12, k * h, lz * k * k * h * 0.12)); }
  mesh(sweep(P, (u) => 0.21 - 0.06 * u + 0.03 * Math.exp(-u * 30), { S: 14 }), mat('palm'), grp);
  const top = P[30]; const frondM = M('plain', { side: THREE.DoubleSide, transl: 0.5, surf: `float lf = fract(uv.y * 46.); float edge = abs(uv.x - .5) * 2.; if (edge > .12 && (lf > .78 || edge > .98 - .5 * uv.y)) discard; alb = mix(vec3(.16, .19, .08), vec3(.34, .32, .14), fb(p * 3.)) * (.7 + .4 * uv.y); alb = mix(alb, vec3(.33, .26, .14), smoothstep(.6, .9, fb(vec3(uv * 8., ih)))*.6); rough = .7;`, vertHead: ' ', vert: `{ float k = uv.y; vec3 wp = (modelMatrix * vec4(position, 1.)).xyz; float gw = vn(wp.xz * .3 - uWind.xz * uTime * .6); transformed += (inverse(mat3(modelMatrix)) * uWind) * uGust * k * k * (.25 + .5 * gw) * .5; transformed.y += -.12 * k * k * uGust * gw; }` });
  const fronds = [];
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * 6.283 + r() * 0.3, el = 0.55 - 1.1 * (i % 3) / 2 + (r() - 0.5) * 0.3, L = 2.6 + 0.9 * r(); const Q = [];
    for (let k = 0; k <= 16; k++) { const u = k / 16, d = u * L; Q.push([Math.cos(a) * d * Math.cos(el), d * Math.sin(el) - 0.9 * u * u * L * 0.35, Math.sin(a) * d * Math.cos(el)]); }
    const pos = [], uv = [], idx = [];
    for (let k = 0; k <= 16; k++) { const u = k / 16, wd = 0.42 * Math.sin(Math.min(1, u * 1.2) * Math.PI) + 0.02, q = Q[k], sx = -Math.sin(a), sz = Math.cos(a); pos.push(q[0] - sx * wd, q[1] + 0.05 * wd, q[2] - sz * wd, q[0] + sx * wd, q[1] + 0.05 * wd, q[2] + sz * wd); uv.push(0, u, 1, u); if (k) { const b = k * 2; idx.push(b - 2, b - 1, b, b - 1, b + 1, b); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); fronds.push(g);
  }
  const fm = mesh(mergeGeometries(fronds), frondM, grp, [top.x, top.y, top.z]);
  return grp;
}
