// The overthrow, shown from far off and with restraint: burning stones falling out of a low sulphur
// cloud onto the city, fire over the roofs and smoke going up like a furnace. And the pillar of salt.
import * as THREE from 'three';
import { M, U } from '/song/lib/core.js';
import { GLSL_NOISE, rng, fbm3 } from '/song/lib/noise.js';
import { flames, smoke, flick } from '/song/lib/fire.js';
import { height } from '/song/lib/land.js';
import { mesh } from '/song/lib/props.js';
import { mergeGeometries } from '/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';

const hash = (k) => { const s = Math.sin(k * 127.1) * 43758.5453; return s - Math.floor(s); };
// falling fire: n stones over the target disc (c, R) between t0 and t1; each a white-gold head with a dark trail
export function fireRain(S, { c = [0, 0], R = 80, n = 40, t0 = 0, t1 = 10, top = 700, dur = 3.2, size = 9, lean = [0.35, 0.15], light = 3e4 } = {}) {
  const sc = S.scene, F = flames(sc, [...Array(n)].map((_, i) => ({ p: [0, -999, 0], h: size, seed: i * 2.1 })), { wide: 1, gain: 2.4, color: [1.0, 0.72, 0.30] });
  const trails = [...Array(Math.min(n, 12))].map((_, k) => smoke(sc, { at: (b) => { const i = k + 12 * Math.floor(hash(Math.floor(b * 2) + k) * (n / 12)); return pos(i % n, b); }, n: 40, life: 3.5, size: [size * 0.4, size * 2.2], color: [0.12, 0.09, 0.07], a: 0.22, rise: 2, wind: () => [3, 0, 1], seed: 70 + k, on: (b) => (alive(k, b) ? 1 : 0) }));
  const st = (i) => t0 + (t1 - t0) * (i / n + 0.6 * (hash(i + 3) - 0.5) / n), land = (i) => { const a = hash(i) * 6.283, r = R * Math.sqrt(hash(i + 9)); return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]; };
  function pos(i, t) { const s = st(i), u = Math.min(1, Math.max(0, (t - s) / dur)), [x, z] = land(i), y = height(x, z) + 4; const h = top * (1 - u * u); return [x - lean[0] * h, y + h, z - lean[1] * h]; }
  function alive(i, t) { const s = st(i); return t > s && t < s + dur; }
  const Ls = [0, 1, 2].map(() => { const l = new THREE.PointLight(new THREE.Color(1, 0.55, 0.18), 0, 0, 1.2); sc.add(l); return l; });
  return { set(t) { for (let i = 0; i < n; i++) { const on = alive(i, t); F.set(i, on ? 1.2 : 0, pos(i, t)); } trails.forEach((s) => s.set(t)); Ls.forEach((l, j) => { l.position.set(c[0] + 40 * (j - 1), 60, c[1]); l.intensity = light * flick(t, j); }); } };
}
// the city burning: fire over the roofs inside radius R and great columns of smoke; k(t) 0..1
export function burning(S, { c = [0, 0], R = 70, n = 60, k = () => 1, h = 8, smokeN = 5, y0 = 8, sc: SC = 1, light = 4e4, size = null } = {}) {
  const sc = S.scene, r = rng(5), P = [...Array(n)].map(() => { const a = r() * 6.283, d = R * Math.sqrt(r()); return [c[0] + Math.cos(a) * d, y0 + r() * 3, c[1] + Math.sin(a) * d]; });
  const F = flames(sc, P.map((p, i) => ({ p, h: h * (0.6 + 0.8 * r()), seed: i * 1.7 })), { wide: 1, gain: 1.6, color: [1.0, 0.45, 0.12] });
  const Pl = smokeN ? [0, 1, 2].map((j) => plume(S, { base: [c[0] + (j - 1) * R * 0.5, y0, c[1] + (j - 1) * 20], h: 260 * SC * (1 + 0.3 * j), w: 110 * SC })) : [];
  const Sm = [...Array(0)].map((_, j) => smoke(sc, { at: (b) => { const p = P[(j * 7 + Math.floor(b * 1.3) * 3) % n]; return [p[0], p[1] + 6 * SC, p[2]]; }, n: 60, life: 14, size: size ?? [10 * SC, 120 * SC], color: [0.13, 0.10, 0.08], a: 0.12, rise: 14 * SC, wind: () => [4 * SC, 0, 1.5 * SC], seed: 90 + j, on: (b) => k(b) }));
  const Ls = [0, 1, 2, 3].map((j) => { const l = new THREE.PointLight(new THREE.Color(1, 0.45, 0.14), 0, 0, 1.3); l.position.set(c[0] + 50 * Math.cos(j * 1.57), y0 + 30, c[1] + 50 * Math.sin(j * 1.57)); sc.add(l); return l; });
  return { set(t) { const kk = k(t); P.forEach((_, i) => F.set(i, kk * flick(t, i))); Pl.forEach((p) => p.set(t, Math.min(1, kk * 1.5))); Ls.forEach((l, j) => { l.intensity = light * kk * flick(t, j + 5); }); } };
}
// the pillar of salt: crystals that climb from the ground and close over what stands there. grow(k) 0..1
export function saltPillar(S, p, { h = 1.9, r = 0.32 } = {}) {
  const R = rng(17), G = [];
  // a cluster of leaning hexagonal salt prisms round a core, each with a broken slanted top, on a wide crusted foot
  const prism = (x, z, rr, hh, lx, lz, rot) => { const g = new THREE.CylinderGeometry(rr * 0.85, rr, hh, 6, 4, false); g.translate(0, hh / 2, 0); const q = g.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i); if (y > hh - 0.01) q.setY(i, y - (q.getX(i) * 1.3 + q.getZ(i) * 0.6) * 0.9 - 0.08 * R()); } g.computeVertexNormals(); g.rotateY(rot); g.rotateX(lz); g.rotateZ(-lx); g.translate(x, 0, z); return g; };
  G.push(prism(0, 0, r * 0.95, h, 0.02, -0.03, 0.3));
  for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283 + R() * 0.4, d = r * (0.55 + 0.35 * R()); G.push(prism(Math.cos(a) * d, Math.sin(a) * d, r * (0.28 + 0.25 * R()), h * (0.35 + 0.5 * R()), Math.cos(a) * 0.18, Math.sin(a) * 0.18, R() * 3)); }
  const foot = new THREE.CylinderGeometry(r * 1.2, r * 2.4, 0.22, 9, 2); foot.translate(0, 0.08, 0); G.push(foot);
  const g = mergeGeometries(G.map((x) => x.toNonIndexed())); g.computeVertexNormals();
  const m = M('salt', { transl: 0.1, side: THREE.DoubleSide, surf: 'if (p.y > uGrow * ' + h.toFixed(2) + ' * 1.08 + .08 * (fb(p * 18.) - .5)) discard;', u: { uGrow: 0 } });
  const o = mesh(g, m, S.scene, p); o.material.flatShading = true;
  return { mesh: o, grow(k) { m.userData.u.uGrow.value = k; o.visible = k > 0.002; } };
}
// a tamarisk: a low grey-green feathery bush that bows in the wind (gust uniform)
export function tamarisks(S, list) {
  const g = new THREE.BufferGeometry(), r = rng(9), P = [], I = [];
  for (let k = 0; k < 900; k++) { const a = r() * 6.283, el = 0.3 + r() * 1.1, L = 0.5 + 0.9 * r(), b = P.length / 3, x = Math.cos(a) * Math.cos(el) * L, y = Math.sin(el) * L + 0.2, z = Math.sin(a) * Math.cos(el) * L, w = 0.05; P.push(x * 0.2, y * 0.2, z * 0.2, x - w, y, z, x + w, y + 0.1, z + w); I.push(b, b + 1, b + 2); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
  const mt = M('plain', { side: THREE.DoubleSide, transl: 0.4, surf: 'alb = mix(vec3(.16, .20, .14), vec3(.32, .34, .26), fb(p * 4.)); rough = .8;', vertHead: ' ', vert: '{ float k = max(position.y, 0.); transformed.x += uGust * k * k * .35 * (1. + .3 * sin(uTime * 3. + position.z * 4.)); }' });
  const im = new THREE.InstancedMesh(g, mt, list.length), m4 = new THREE.Matrix4(); list.forEach(([x, z, s], i) => { m4.compose(new THREE.Vector3(x, height(x, z) - 0.05, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, i * 2.3, 0)), new THREE.Vector3(s, s, s)); im.setMatrixAt(i, m4); }); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; S.scene.add(im); return im;
}
// a column of smoke seen from far off: a tall billboard of rolling dark smoke, widening as it rises, red at its root
export function plume(S, { base = [0, 0, 0], h = 2500, w = 700 } = {}) {
  const g = new THREE.PlaneGeometry(1, 1, 1, 1); g.translate(0, 0.5, 0);
  const u = { uB: { value: new THREE.Vector3(...base) }, uS: { value: new THREE.Vector2(w, h) }, uTime: U.uTime, uK: { value: 1 } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u,
    vertexShader: `varying vec2 vUv; uniform vec3 uB; uniform vec2 uS; void main() { vUv = uv; vec3 f = cameraPosition - uB; f.y = 0.; f = normalize(f); vec3 r = normalize(cross(vec3(0., 1., 0.), f)); gl_Position = projectionMatrix * viewMatrix * vec4(uB + r * (uv.x - .5) * uS.x + vec3(0., 1., 0.) * uv.y * uS.y, 1.); }`,
    fragmentShader: `varying vec2 vUv; uniform float uTime, uK; ${GLSL_NOISE} void main() { float y = vUv.y, x = vUv.x - .5; float wid = .30 + .30 * pow(y, .7); float lean = .18 * y * y;
      vec2 q = vec2((x - lean) / wid, y); float n = fb(vec3(q.x * 2.2, y * 4. - uTime * .09, 1.3)), n2 = fb(vec3(q.x * 5., y * 9. - uTime * .16, 4.));
      float body = smoothstep(1., .35, abs(q.x) + .45 * (n - .5)) * smoothstep(1., .75, y) * smoothstep(0., .03, y);
      float a = body * (.55 + .5 * n2) * .92; vec3 c = mix(vec3(.10, .085, .075), vec3(.30, .27, .25), n2 * smoothstep(.2, 1., y)); c = mix(vec3(.9, .30, .06) * 1.8, c, smoothstep(.0, .22, y + .06 * n));
      gl_FragColor = vec4(c, a * uK); }` }));
  m.frustumCulled = false; m.renderOrder = 15; S.scene.add(m); return { set(t, k = 1) { u.uK.value = k; } };
}
