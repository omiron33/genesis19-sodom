// The places of Genesis 19 as sets to film in, and the small things that dress them.
import * as THREE from 'three';
import { M } from '/song/lib/core.js';
import { rng, fbm3, smooth } from '/song/lib/noise.js';
import { land, setWorld, height, stones, instances } from '/song/lib/land.js';
import { town, TY, DOOR, KIN, GATE, CISTERN, door } from '/song/lib/city.js';
import { mesh, mat, sweep, turned } from '/song/lib/props.js';
import { flame, flames, glow, smoke, flick } from '/song/lib/fire.js';
import lyrics from '/timing.js';

export { TY, DOOR, KIN, GATE, CISTERN, height };
// time on the sung word: the start of the k-th word w at or after t0
const nw = (s) => s.toLowerCase().replace(/[^a-z]/g, '');
export const W = (w, t0 = 0, k = 0) => { const m = lyrics.words.filter((x) => x.start >= t0 - 0.08 && nw(x.w) === nw(w)); return (m[k] ?? m[0] ?? { start: t0 + 1 }).start; };
export const at = (x, z, dy = 0) => [x, height(x, z) + dy, z];
// a lantern's hang point so that its foot rests at height y (chain 0.18, scale s)
export const rest = (x, y, z, s = 1) => [x, y + 0.69 * s, z];
export const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
// a point along a polyline of points at 0..1 by length
export function along(pts, u) {
  const L = []; let tot = 0; for (let i = 0; i + 1 < pts.length; i++) { const l = Math.hypot(...pts[i + 1].map((v, k) => v - pts[i][k])); L.push(l); tot += l; }
  let d = Math.max(0, Math.min(1, u)) * tot, i = 0; while (i < L.length - 1 && d > L[i]) { d -= L[i]; i++; } const k = L[i] ? Math.min(1, d / L[i]) : 0; return lerp3(pts[i], pts[i + 1], k);
}

// ---- the city
export function cityStage(S, o = {}) {
  setWorld('plain'); const R = { land: land(S.scene, { center: o.at ?? [0, 60], salt: o.salt ?? 1, tint: o.tint ?? (S.sky?.H.stars > 0.5 ? [0.5, 0.5, 0.55] : [1, 1, 1]) }) }; Object.assign(R, town(S, o)); return R;
}
// ---- Lot's room (inside the house: x 12.5..18.6, z 50.1..63.9, floor TY, ceiling TY + 3.25)
export const ROOM = { table: [15.4, 57.6], hearth: [13.3, 51.2], lattice: 61.7 };
export function roomStage(S, o = {}) {
  const sc = S.scene, r = rng(7);
  // a floor of beaten earth and a woven mat
  const fl = mesh(new THREE.PlaneGeometry(6.1, 13.8, 30, 60), M('plain', { surf: 'float f = fb(p * 2.), g = fb(p * 14.); alb = mix(vec3(.30, .24, .18), vec3(.44, .36, .27), f) * (.8 + .3 * g); rough = .95; h = .004 * g;' }), sc, [15.55, TY + 0.005, 57]); fl.rotation.x = -Math.PI / 2;
  mat2(sc, [15.4, TY + 0.012, 57.6], 2.6, 1.9);
  // the low table
  const T = new THREE.Group(); T.position.set(ROOM.table[0], TY, ROOM.table[1]); sc.add(T); const cd = mat('cedar');
  mesh(new THREE.BoxGeometry(1.5, 0.07, 0.85, 6, 1, 4), cd, T, [0, 0.36, 0]); for (const [x, z] of [[-0.66, -0.34], [0.66, -0.34], [-0.66, 0.34], [0.66, 0.34]]) mesh(new THREE.BoxGeometry(0.08, 0.34, 0.08), cd, T, [x, 0.17, z]);
  const top = TY + 0.395;
  // bowls, a jug, a round of bread on the table
  const B = { bread: [], top };
  B.bread.push(bread(sc, [ROOM.table[0] - 0.2, top, ROOM.table[1] + 0.05], { r: 0.16 }));
  vessel(sc, 'bowl', [ROOM.table[0] + 0.35, top, ROOM.table[1] - 0.2], 0.9, 'clay'); vessel(sc, 'bowl', [ROOM.table[0] + 0.45, top, ROOM.table[1] + 0.22], 0.7, 'clay');
  vessel(sc, 'cup', [ROOM.table[0] - 0.55, top, ROOM.table[1] - 0.25], 1.1, 'bronze');
  // the hearth: a ring of stones, a hot griddle stone, embers
  stonesRing(sc, [ROOM.hearth[0], TY, ROOM.hearth[1]], 0.45);
  mesh(new THREE.CylinderGeometry(0.38, 0.40, 0.05, 40), mat('bitumen'), sc, [ROOM.hearth[0], TY + 0.17, ROOM.hearth[1]]);
  B.fire = flames(sc, [...Array(5)].map((_, i) => ({ p: [ROOM.hearth[0] + 0.18 * Math.cos(i * 1.3), TY + 0.05, ROOM.hearth[1] + 0.18 * Math.sin(i * 1.3)], h: 0.16, seed: i })), { wide: 1, gain: 1.1 });
  B.fireL = glow(sc, [ROOM.hearth[0], TY + 0.5, ROOM.hearth[1]], { color: [1, 0.5, 0.2], I: 3 });
  // jars along the wall, a basin and a jug by the door, a hanging rug
  for (const [x, z, s, k] of [[18.2, 51.0, 1.3, 'jar'], [17.7, 50.6, 1.0, 'jar'], [18.25, 52.0, 0.8, 'pot'], [12.9, 62.9, 1.1, 'jar'], [13.5, 63.3, 0.9, 'pot']]) vessel(sc, k, [x, TY, z], s, 'clay');
  B.basin = basin(sc, [13.2, TY, 55.6]); B.jug = vessel(sc, 'jar', [13.25, TY, 54.9], 0.8, 'clay');
  hanging(sc, [18.55, TY + 2.6, 55.2], 1.6, 1.8);
  // the lattice before the alcove where the daughters are
  if (o.lattice !== false) { const lm = mat('cedar'); for (let x = 15.3; x <= 18.6; x += 0.16) mesh(new THREE.BoxGeometry(0.035, 2.2, 0.035), lm, sc, [x, TY + 1.1, ROOM.lattice]); for (let y = 0.2; y <= 2.2; y += 0.16) mesh(new THREE.BoxGeometry(3.3, 0.035, 0.035), lm, sc, [16.95, TY + y, ROOM.lattice]); mesh(new THREE.BoxGeometry(3.4, 0.08, 0.1), lm, sc, [16.95, TY + 2.24, ROOM.lattice]); }
  // a little cold light from the high window in the night scenes, and the ceiling's bounce
  B.fill = new THREE.PointLight(new THREE.Color(0.9, 0.7, 0.5), o.fill ?? 0.6, 0, 2); B.fill.position.set(15.5, TY + 2.4, 57); sc.add(B.fill);
  B.set = (t, k = 1) => { for (let i = 0; i < 5; i++) B.fire.set(i, k * flick(t, i + 3)); B.fireL.intensity = 3.2 * k * flick(t, 9); };
  return B;
}
const mat2 = (sc, p, w, d) => { const g = new THREE.PlaneGeometry(w, d, 40, 30); g.rotateX(-Math.PI / 2); const q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setY(i, 0.006 * fbm3(q.getX(i) * 5, 0, q.getZ(i) * 5, 2)); g.computeVertexNormals(); return mesh(g, M('rug', { u: { uBands: 9, uSeed: 4, uColA: [0.30, 0.10, 0.05], uColB: [0.08, 0.06, 0.05], uColC: [0.60, 0.48, 0.30] } }), sc, p); };
export function vessel(sc, kind, p, s = 1, mt = 'clay', rot = 0) { const g = new THREE.Group(); g.position.set(...p); g.scale.setScalar(s); g.rotation.y = rot; mesh(turned(kind, 56, s * 7), mat(mt, { side: THREE.DoubleSide }), g); sc.add(g); return g; }
export function basin(sc, p, { r = 0.3 } = {}) {
  const pr = [[0, 0.02], [r * 0.6, 0.0], [r, 0.03], [r * 1.08, 0.12], [r * 1.12, 0.18], [r * 1.02, 0.19], [r * 0.92, 0.15], [r * 0.6, 0.08], [0, 0.07]].map((q) => new THREE.Vector2(...q));
  const grp = new THREE.Group(); grp.position.set(...p); sc.add(grp); mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(40), 56), mat('limestone', { side: THREE.DoubleSide }), grp);
  const w = mesh(new THREE.CircleGeometry(r * 0.95, 48), M('water', { env: 1.6, vertHead: ' ', vert: 'transformed.z += uAmp * sin(length(position.xy) * 70. - uTime * 9.) * exp(-length(position.xy) * 4.);', u: { uAmp: 0 } }), grp, [0, 0.11, 0]); w.rotation.x = -Math.PI / 2;
  return { grp, water: w, ripple(a) { w.material.userData.u.uAmp.value = a; } };
}
const stonesRing = (sc, c, R) => { const l = []; const r = rng(3); for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283; l.push({ p: [c[0] + Math.cos(a) * R, c[1] + 0.03, c[2] + Math.sin(a) * R], s: [0.09 + 0.04 * r(), 0.07, 0.08], r: [0, r() * 6, 0] }); } instances(sc, new THREE.IcosahedronGeometry(1, 3), mat('plain', { uvless: true, surf: 'alb = vec3(.10, .08, .07) * (.7 + .6 * fb(p * 30.)); rough = .9; h = .004 * fb(p * 30.);' }, 'hearthstone'), l); };
const hanging = (sc, p, w, h) => { const g = new THREE.PlaneGeometry(w, h, 30, 30); const q = g.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, 0.03 * Math.sin(q.getX(i) * 9) * (0.4 + 0.6 * (0.5 - q.getY(i) / h))); g.computeVertexNormals(); g.rotateY(-Math.PI / 2); const m = mesh(g, M('rug', { side: THREE.DoubleSide, u: { uBands: 15, uSeed: 9, uColA: [0.06, 0.08, 0.20], uColB: [0.40, 0.08, 0.04], uColC: [0.64, 0.52, 0.30] } }), sc, [p[0], p[1] - h / 2, p[2]]); return m; };
// a flat round of unleavened bread with docking pricks and blisters; puff(k) raises it, split() breaks it
export function bread(sc, p, { r = 0.15 } = {}) {
  const grp = new THREE.Group(); grp.position.set(...p); sc.add(grp);
  const bm = M('plain', { surf: 'float f = fb(p * 30.), g = fb3(p * 120.); vec2 d = fract(p.xz * 26.) - .5; float prick = smoothstep(.12, .05, length(d)) * step(.6, nh1(floor(p.xz * 26.))); float bl = smoothstep(.62, .78, fb(p * 18. + 5.)); alb = mix(vec3(.80, .68, .46), vec3(.62, .42, .20), f * .6 + bl * .5) * (.85 + .25 * g); alb = mix(alb, vec3(.18, .10, .05), prick * .7 + bl * smoothstep(.75, .9, fb(p * 18. + 5.)) * .8); rough = .8; h = .003 * bl - .002 * prick + .001 * g;' });
  const halves = [0, 1].map((i) => { const g = new THREE.CylinderGeometry(r, r * 0.98, 0.018, 48, 2, false, i * Math.PI + 0.01, Math.PI - 0.02), q = g.attributes.position; for (let k = 0; k < q.count; k++) { const x = q.getX(k), z = q.getZ(k), y = q.getY(k); q.setY(k, y + (y > 0 ? 0.006 * fbm3(x * 25, 0, z * 25, 2) : 0)); } g.computeVertexNormals(); return mesh(g, bm, grp, [0, 0.009, 0]); });
  return { grp, puff(k) { halves.forEach((m) => m.scale.set(1, 1 + 1.6 * k, 1)); }, split(k) { halves.forEach((m, i) => { const s = i ? 1 : -1; m.position.set(Math.sin(0) * 0, 0.009 + 0.01 * k, 0); m.position.x = s * 0.07 * k; m.rotation.z = -s * 0.2 * k; }); } };
}
export { mesh, mat, sweep, turned, flame, flames, glow, smoke, flick, door, rng, fbm3, smooth, stones, instances, land, setWorld };
// a lantern carried along path(t), swinging on its chain from t0 on; set(t, k)
import { swing } from '/song/lib/actors.js';
export function carried(L, path, t0, o = {}) { const sw = swing(path, t0, { L: 0.3 * L.s, ...o }); return (t, k = 1) => L.set(t, { p: path(t), tilt: sw(t), k, yaw: o.yaw ?? 0, slack: o.slack?.(t) ?? 0 }); }
// smooth travel between keyed points: keys [[t, [x,y,z]], ...] with eased segments
export function keyed(keys, w = (x) => x * x * (3 - 2 * x)) { return (t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i + 1 < keys.length; i++) { const [a, p] = keys[i], [b, q] = keys[i + 1]; if (t <= b) return lerp3(p, q, w((t - a) / (b - a))); } return keys[keys.length - 1][1]; }; }
// ---- the men of the city as a crowd of torches round Lot's porch
// o: { n, press(t) 0..1 towards the porch, surge(t) extra lunge, blind (time they go out), arrive(i) -> fn(t) returning a path point or null, wanderFrom }
import { torches } from '/song/lib/actors.js';
import { fbm2 } from '/song/lib/noise.js';
export function mob(S, P, o = {}) {
  const n = o.n ?? 44, r = rng(o.seed ?? 12), base = [...Array(n)].map((_, i) => { const a = r() * 6.283, d = Math.sqrt(r()); return { x: 4.6 + Math.cos(a) * d * 4.3, z: 57 + Math.sin(a) * d * 6.8, h: r() < 0.35 ? 1.35 + 0.25 * r() : 1.85 + 0.45 * r(), ph: r() * 6.28 }; });
  const press = o.press ?? (() => 0), surge = o.surge ?? (() => 0), blind = o.blind ?? 1e9;
  const at = (i, t) => {
    const b = base[i]; let x = b.x, z = b.z; const pr = press(t) + surge(t) * (0.5 + 0.5 * Math.sin(b.ph)); x += Math.min(1, pr) * Math.max(0, 9.1 - 0.06 * Math.abs(z - 57) * 6 - x) * 0.75;
    let y = TY + b.h + 0.07 * Math.sin(t * (2.4 + b.ph * 0.2) + b.ph) + 0.12 * surge(t);
    x += 0.15 * Math.sin(t * 0.9 + b.ph * 3); z += 0.15 * Math.cos(t * 0.7 + b.ph * 2);
    if (o.arrive) { const q = o.arrive(i, t, [x, y, z]); if (q) return q; }
    if (t > blind) { const w = t - blind; x += 7.0 * (fbm2(i * 3.1, w * 0.35, 2) - 0.5) * Math.min(1, w * 0.6) * 2; z += 7.0 * (fbm2(i * 1.7 + 9, w * 0.35, 2) - 0.5) * Math.min(1, w * 0.6) * 2; y -= 0.35 * Math.min(1, w * 2) + 0.05 * Math.sin(w * 3 + i); x = Math.min(x, 9.0); }
    return [x, y, z];
  };
  const lit = (i, t) => (t < blind ? 1 : 0.16 + 0.08 * Math.max(0, Math.sin(t * 1.3 + i)));
  return torches(S, n, { at, lit, lights: o.lights ?? 6, smokeN: o.smoke ?? 4, len: (i) => 0.75 + 0.25 * ((i * 0.37) % 1), shadow: o.shadow });
}
// ---- Lot's household together: brass (Lot), alabaster (his wife), two copper (the daughters)
import { lantern, angel, thread, arc } from '/song/lib/actors.js';
export function household(S, { shadow = true, I = 1 } = {}) {
  const L = [lantern(S, { kind: 'brass', I: 4.5 * I, s: 1.25, shadow }), lantern(S, { kind: 'alabaster', I: 0.1 * I, s: 1.15, seed: 3 }), lantern(S, { kind: 'copper', I: 1.8 * I, s: 0.85, shadow: false, seed: 4 }), lantern(S, { kind: 'copper', I: 1.8 * I, s: 0.85, shadow: false, seed: 5 })];
  return L;
}
// a procession along pts (polyline) : lead u(t) in 0..1 of its length; gaps in metres behind
export function procession(S, P, pts, u, { angels = true, threads = true, gaps = [0, 1.3, 2.5, 3.4], spread = [0, 0.35, -0.3, 0.35], hk = 1, I = 1 } = {}) {
  const tot = pts.slice(1).reduce((a, p, i) => a + Math.hypot(...p.map((v, k) => v - pts[i][k])), 0);
  const L = household(S, { I }), A = angels ? [angel(S, { seed: 1, I: 4 }), angel(S, { seed: 2, I: 4 })] : [], T = threads ? L.map(() => thread(S)) : [];
  const pos = (t, g, side) => { const q = along(pts, Math.max(0, u(t) - g / tot)), q2 = along(pts, Math.min(1, Math.max(0, u(t) - g / tot) + 0.002)); const dx = q2[0] - q[0], dz = q2[2] - q[2], l = Math.hypot(dx, dz) || 1; const x = q[0] - dz / l * side, z = q[2] + dx / l * side; return [x, height(x, z), z]; };
  const go = L.map((x, i) => carried(x, (t) => { const p = pos(t, gaps[i] + 1.6, spread[i]); return [p[0], p[1] + 1.45 + 0.04 * Math.sin(t * 5.5 + i), p[2]]; }, P.from - 3, { damp: 4.0 }));
  return { L, A, set(t, k = [1, 1, 1, 1], thr = 1) {
    go.forEach((g, i) => g(t, k[i]));
    A.forEach((a, j) => { const p = pos(t, -0.2 + 0.9 * j, j ? 0.6 : -0.6); a.set(t, [p[0], p[1] + 1.55, p[2]], 1.1 * hk); });
    T.forEach((th, i) => { if (!A.length) return; const a = A[i < 2 ? 0 : 1].pos(), r = L[i].ring(); th.set(arc([a.x, a.y + 0.25, a.z], [r.x, r.y, r.z], -0.12), typeof thr === 'function' ? thr(i) : thr, 0.9); });
  } };
}
// ---- the courtyard behind the room (x 19.1..23.9, z 50.1..63.9): jars, a quern, a washing cloth on a line
import { hang, clothMesh, woolMat } from '/song/lib/cloth.js';
export function courtyard(S, P) {
  const sc = S.scene;
  for (const [x, z, s, k] of [[23.4, 50.8, 1.2, 'jar'], [22.8, 50.6, 0.9, 'jar'], [23.5, 51.7, 0.8, 'pot'], [23.3, 63.2, 1.1, 'jar']]) vessel(sc, k, [x, TY, z], s, 'clay');
  const q = mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.16, 32), mat('sandstone'), sc, [22.9, TY + 0.08, 61.5]); mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.1, 32), mat('sandstone'), sc, [22.9, TY + 0.21, 61.5]);
  const a = [19.4, TY + 2.3, 62.6], b = [23.6, TY + 2.25, 60.4]; mesh(sweep([new THREE.Vector3(...a), new THREE.Vector3((a[0] + b[0]) / 2, TY + 2.2, (a[2] + b[2]) / 2), new THREE.Vector3(...b)], 0.006, { S: 6 }), mat('rope'), sc);
  const C = hang({ a, b, h: 1.1, t0: P.from - 3, nx: 26, ny: 22, gather: 1.1, wind: (t) => [0.6 * (0.6 + 0.5 * Math.sin(t * 0.7) + 0.3 * Math.sin(t * 2.3)), 0, 0.4], seed: 3 });
  const cm = clothMesh(sc, C, woolMat([0.62, 0.55, 0.42], { threads: 120 }));
  return { set(t) { cm.set(t); } };
}
// ---- the road out of the gate across the plain to Segor
export const SEG = [420, 2150];
export const ROAD = [[0, 82], [3, 140], [20, 400], [90, 900], [220, 1500], [330, 1950], [405, 2085], [418, 2112]].map(([x, z]) => [x, height(x, z), z]);
// Segor: a little town of white lime-plastered houses on its knoll, a low wall and a gate facing the road (north)
export function segor(S) {
  const sc = S.scene, r = rng(31), G = [], wm = M('mudbrick', { u: { uPlaster: 1.6, uBit: -9, uBase: 0 }, surf: 'alb = mix(alb, vec3(.92, .90, .84) * (.92 + .1 * fb(p * 3.)), .92);' });
  const cx = SEG[0], cz = SEG[1], y0 = height(cx, cz);
  for (let i = 0; i < 48; i++) { const a = r() * 6.283, d = 4 + 24 * Math.sqrt(r()); const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, w = 4.5 + 3.5 * r(), dd = 4.5 + 3.5 * r(), h = 5.2 + 3.2 * r() * (1 - d / 40), y = height(x, z); const g = new THREE.BoxGeometry(w, h + 2, dd); g.translate(x, y - 1 + h / 2, z); G.push(g); }
  for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283; if (Math.abs(((a - 4.71 + Math.PI) % 6.283) - Math.PI) < 0.09) continue; const x = cx + Math.cos(a) * 32, z = cz + Math.sin(a) * 32, y = height(x, z); const g = new THREE.BoxGeometry(5.2, 3.6, 1.2); g.rotateY(-a + Math.PI / 2); g.translate(x, y + 0.2, z); G.push(g); }
  const merged = mergeGeometries(G.map((g) => g.toNonIndexed())); return mesh(merged, wm, sc);
}
import { mergeGeometries } from '/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';
// the plain as a set: land round `at`, a few tamarisks and stones in clusters
export function plainStage(S, o = {}) {
  setWorld('plain'); const c = o.at ?? [0, 300]; const bare = bareField([], [ROAD.map((p) => [p[0], p[2]]).flat()].length ? ROAD.slice(0, -1).map((p, i) => [p[0], p[2], ROAD[i + 1][0], ROAD[i + 1][2], 3.2]) : []);
  const R = { land: land(S.scene, { center: c, bare, r0: o.r0 ?? 60, surf: (o.cave ? 'if (length((p - uCave) / vec3(3.2, 2.4, 5.3)) < 1.) discard;' : '') + (o.surf ?? ''), u: { uCave: o.cave ? [CAVE[0], height(CAVE[0], CAVE[1]) + 0.2 + 0.9, CAVE[1] + 4.4] : [0, -9999, 0], ...(o.u ?? {}) } }) };
  if (o.town !== false) Object.assign(R, town(S, { lot: o.lot ?? true, kin: false }));
  if (o.segor !== false) R.segor = segor(S);
  if (o.rocks) stones(S.scene, { at: o.rocks, seed: 5 });
  if (o.scrub) tamarisks(S, o.scrub);
  return R;
}
import { bareField } from '/song/lib/land.js';
import { tamarisks } from '/song/lib/judgment.js';
// clusters of scrub round a point on the road
export const scrubAt = (x, z, s = 1) => [[x - 4.5, z + 3, 1.1 * s], [x - 5.2, z + 2.1, 0.8 * s], [x + 9, z - 14, 1.5 * s], [x - 12, z - 18, 1.6 * s], [x - 10.5, z - 17, 1.0 * s], [x + 15, z + 6, 1.2 * s]];
// ---- the cave high in the mountain: a hollow of rippled red sandstone, its mouth facing north over the plain
import { CAVE } from '/song/lib/land.js';
export { CAVE };
export const CY = () => height(CAVE[0], CAVE[1]) + 0.2;
export function cave(S, o = {}) {
  const sc = S.scene, g = new THREE.SphereGeometry(1, 120, 80), q = g.attributes.position;
  for (let i = 0; i < q.count; i++) { let x = q.getX(i), y = q.getY(i), z = q.getZ(i); y = Math.max(y, -0.32); const f = 1 + 0.18 * (fbm3(x * 1.6, y * 1.6, z * 1.6, 4) - 0.5) + 0.05 * (fbm3(x * 6, y * 6, z * 6, 3) - 0.5); q.setXYZ(i, x * 3.4 * f, (y + 0.32) * 2.6 * (y > -0.31 ? f : 1), z * 5.6 * f); }
  g.computeVertexNormals();
  const m = M('sandstone', { side: THREE.DoubleSide, surf: 'if (p.z < -4.6 && p.y > .05 && length(vec2(p.x / 2.2, (p.y - 1.2) / 1.5)) < 1.) discard; float rip = sin(p.y * 14. + 2. * sin(p.x * 1.3 + p.z * .9)) * .5 + .5; alb *= .75 + .35 * rip; h += .006 * rip;' });
  const cv = mesh(g, m, sc, [CAVE[0], CY(), CAVE[1] + 4.4]);
  if (o.mass !== false) { const h = new THREE.SphereGeometry(1, 90, 60), r = h.attributes.position; for (let i = 0; i < r.count; i++) { const x = r.getX(i), y = r.getY(i), z = r.getZ(i), f = 1 + 0.25 * (fbm3(x * 1.3 + 4, y * 1.3, z * 1.3, 4) - 0.5); const yy = y * 6.5 * f, st = 1.1, q = yy / st; r.setXYZ(i, x * 9 * f * 3.3, ((Math.floor(q) + smooth(0.5, 1, q - Math.floor(q))) * st * 0.6 + yy * 0.4) * 3.4, z * 6.2 * f * 4.2 + 20); } h.computeVertexNormals();
    mesh(h, M('sandstone', { side: THREE.DoubleSide, surf: 'if (p.z < 0. && length(vec2(p.x / 2.25, (p.y - 1.2) / 1.55)) < 1.) discard;' }), sc, [CAVE[0], CY(), CAVE[1] + 4.4]); }
  return { mesh: cv, floor: CY(), mouth: [CAVE[0], CY(), CAVE[1] - 1.0] };
}
