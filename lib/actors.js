// The actors of Genesis 19, all objects. Lot: a pierced brass lantern. His wife: a lantern of white
// alabaster. The daughters: two small pierced copper lanterns. The sons-in-law: two dark lanterns. The
// angels: two steady silver flames burning on nothing. The men of the city: smoky pitch torches.
import * as THREE from 'three';
import { M, U } from '/song/lib/core.js';
import { GLSL_NOISE } from '/song/lib/noise.js';
import { mesh, mat, sweep, liveTube } from '/song/lib/props.js';
import { flames, smoke, flick } from '/song/lib/fire.js';
import { fractal } from '/kit/motion.js';
import { SIGNAL } from '/song/lib/look.js';

export const SILVER = SIGNAL.split(',').map((v) => +v / 255);
export const AMBER = [1.0, 0.62, 0.28];
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---- the piercing: a tile of eight-pointed stars and teardrops, as an alpha map
let PIERCE = null;
function pierce() {
  if (PIERCE) return PIERCE;
  const W = 1024, H = 512, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.fillStyle = '#000';
  const star = (x, y, r) => { c.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, q = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q * 1.0); } c.closePath(); c.fill(); };
  const drop = (x, y, r, up) => { c.beginPath(); c.ellipse(x, y, r * 0.42, r, 0, 0, Math.PI * 2); c.fill(); c.beginPath(); c.moveTo(x - r * 0.3, y + (up ? -r * 0.6 : r * 0.6)); c.lineTo(x, y + (up ? -r * 1.7 : r * 1.7)); c.lineTo(x + r * 0.3, y + (up ? -r * 0.6 : r * 0.6)); c.fill(); };
  const cols = 12;
  for (let i = 0; i < cols; i++) { const x = (i + 0.5) * W / cols; star(x, H * 0.5, 22); star(x + W / cols / 2, H * 0.24, 11); star(x + W / cols / 2, H * 0.76, 11); drop(x, H * 0.14, 9, false); drop(x, H * 0.86, 9, true); for (const y of [0.36, 0.64]) { c.beginPath(); c.arc(x + W / cols / 2, H * y, 5, 0, 6.283); c.fill(); } }
  c.fillStyle = '#fff'; c.fillRect(0, 0, W, 14); c.fillRect(0, H - 14, W, 14);
  PIERCE = new THREE.CanvasTexture(cv); PIERCE.wrapS = THREE.RepeatWrapping; PIERCE.colorSpace = THREE.NoColorSpace; return PIERCE;
}

// ---- swing: a hanging thing carried along path(t) -> [x,y,z]; integrated from t0 so frame t depends only on t
export function swing(path, t0, { L = 0.35, damp = 1.6, push = () => [0, 0] } = {}) {
  const DT = 1 / 240, S = [[0, 0, 0, 0]], g = 9.81;
  let ax = 0, az = 0, vx = 0, vz = 0;
  const acc = (t) => { const e = 1 / 60, a = path(t - e), b = path(t), c = path(t + e); return [(a[0] - 2 * b[0] + c[0]) / (e * e), (a[2] - 2 * b[2] + c[2]) / (e * e)]; };
  return (t) => {
    const k = Math.max(0, (t - t0) / DT); const n = Math.floor(k);
    while (S.length < n + 2) { const tt = t0 + (S.length - 1) * DT, [hx, hz] = acc(tt), [px, pz] = push(tt); vx += (-(g / L) * Math.sin(ax) - hx / L * Math.cos(ax) - damp * vx + px) * DT; vz += (-(g / L) * Math.sin(az) - hz / L * Math.cos(az) - damp * vz + pz) * DT; ax += vx * DT; az += vz * DT; S.push([ax, az, vx, vz]); }
    const a = S[n], b = S[n + 1], f = k - n; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  };
}

// ---- a lantern. kind: 'brass' (Lot), 'copper' (a daughter), 'alabaster' (Lot's wife), 'dark' (unlit)
// The group's origin is the top of its ring: set(t, { p, tilt: [ax, az], k, yaw }) hangs it there.
export function lantern(S, { kind = 'brass', s = 1, I = 6, shadow = kind === 'brass', chain = 0.18, seed = 1 } = {}) {
  const sc = S.scene, root = new THREE.Group(), body = new THREE.Group(); root.add(body); sc.add(root);
  const solid = kind === 'alabaster', metal = kind === 'copper' ? 'copper' : kind === 'dark' ? 'bronze' : 'brass';
  const mm = mat(metal, { side: THREE.DoubleSide }, 'lan' + metal), R = 0.11, Hb = 0.27;
  // chain: a few links up to the ring
  const link = new THREE.TorusGeometry(0.012, 0.0028, 6, 14), links = []; for (let i = 0; i < Math.round(chain / 0.022); i++) { const m = mesh(link, mm, root, [0, -0.011 - i * 0.022, 0]); m.rotation.y = i % 2 ? Math.PI / 2 : 0; links.push(m); }
  const top = -chain; mesh(new THREE.TorusGeometry(0.035, 0.005, 8, 28), mm, body, [0, top - 0.035, 0]);
  body.position.y = 0; const y0 = top - 0.07 - 0.44;   // the foot of the lantern
  let wall, roof, glowM = null;
  if (solid) {
    const am = M('alabaster', { side: THREE.DoubleSide, transl: 1.4 }); am.emissive = new THREE.Color(1.0, 0.80, 0.55); am.emissiveIntensity = 0; glowM = am;
    const prof = [[0, 0], [0.09, 0], [0.12, 0.03], [0.118, 0.07], [0.128, 0.2], [0.112, 0.29], [0.07, 0.34], [0.035, 0.39], [0.03, 0.42], [0.0, 0.43]].map(([x, y]) => new THREE.Vector2(x, y));
    wall = mesh(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(60), 64), am, body, [0, y0, 0]);
    mesh(new THREE.CylinderGeometry(0.105, 0.11, 0.02, 40), mat('bronze'), body, [0, y0 + 0.01, 0]);
  } else {
    const tex = pierce(); const pm = M(metal, { side: THREE.DoubleSide }); pm.alphaMap = tex; pm.alphaTest = 0.5; pm.userData.k = 1;
    const dm = new THREE.MeshDistanceMaterial({ alphaMap: tex, alphaTest: 0.5, side: THREE.DoubleSide });
    const wg = new THREE.CylinderGeometry(R, R, Hb, 72, 6, true); wall = mesh(wg, pm, body, [0, y0 + 0.04 + Hb / 2, 0]); wall.customDistanceMaterial = dm;
    const rg = new THREE.CylinderGeometry(0.022, R + 0.01, 0.13, 72, 3, true); roof = mesh(rg, pm, body, [0, y0 + 0.04 + Hb + 0.065, 0]); roof.customDistanceMaterial = dm;
    mesh(new THREE.CylinderGeometry(R + 0.012, R + 0.02, 0.04, 48), mm, body, [0, y0 + 0.02, 0]);
    mesh(new THREE.TorusGeometry(R + 0.006, 0.006, 8, 48), mm, body, [0, y0 + 0.04 + Hb, 0]).rotation.x = Math.PI / 2;
    mesh(new THREE.TorusGeometry(R + 0.004, 0.005, 8, 48), mm, body, [0, y0 + 0.045, 0]).rotation.x = Math.PI / 2;
    mesh(new THREE.SphereGeometry(0.026, 16, 10), mm, body, [0, y0 + 0.44, 0]);
    // the door in its side (a hinged panel outline) and three feet
    for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283; mesh(new THREE.SphereGeometry(0.014, 10, 6), mm, body, [Math.cos(a) * 0.09, y0 - 0.006, Math.sin(a) * 0.09]); }
    if (kind !== 'dark') { glowM = new THREE.MeshBasicMaterial({ color: new THREE.Color(...AMBER), side: THREE.BackSide, toneMapped: false }); const gm = mesh(new THREE.CylinderGeometry(R * 0.9, R * 0.9, Hb * 0.96, 40, 1, false), glowM, body, [0, y0 + 0.04 + Hb / 2, 0]); gm.castShadow = gm.receiveShadow = false; }
    else { const im = mesh(new THREE.CylinderGeometry(R * 0.9, R * 0.9, Hb * 0.96, 40, 1, false), mat('bitumen'), body, [0, y0 + 0.04 + Hb / 2, 0]); im.castShadow = false; }
  }
  const ly = y0 + 0.16;
  let L = null;
  if (kind !== 'dark') {
    L = new THREE.PointLight(new THREE.Color(...(kind === 'alabaster' ? [1.0, 0.82, 0.62] : AMBER)), 0, 0, 2); L.position.set(0, ly, 0); body.add(L);
    if (shadow && !solid) { L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -0.0015; L.shadow.normalBias = 0.0; L.shadow.camera.near = 0.03; L.shadow.camera.far = 40; L.shadow.radius = 1.5; }
  }
  const F = kind !== 'dark' && !solid ? flames(body, [{ p: [0, ly - 0.06, 0], h: 0.075, seed }], { gain: 1.6 }) : null;
  root.scale.setScalar(s);
  const out = { root, body, L, kind, s, centre: () => root.localToWorld(V(0, ly, 0)), ring: () => root.localToWorld(V(0, top - 0.035, 0)),
    set(t, { p, tilt = [0, 0], k = 1, yaw = 0, slack = 0 } = {}) {
      if (p) root.position.set(...p); links.forEach((m, i) => { const a = i * 2.4, q = 0.022 + 0.004 * i; m.position.set(slack * Math.cos(a) * q, -0.011 - i * 0.022 * (1 - slack) + slack * (-chain + 0.006 + 0.004 * (i % 3)), slack * Math.sin(a) * q); m.rotation.set(slack * 1.45, slack * a, 0); }); root.rotation.set(tilt[1], yaw, -tilt[0], 'YXZ');
      const fl = kind === 'alabaster' ? 1 + 0.03 * fractal(t * 2.1 + seed, { seed: 3, octaves: 2 }) : flick(t, seed);
      if (L) L.intensity = I * k * fl * s * s;
      if (glowM) { if (solid) glowM.emissiveIntensity = 0.22 * k * fl; else glowM.color.setRGB(AMBER[0] * 2.2 * k * fl, AMBER[1] * 2.2 * k * fl, AMBER[2] * 2.2 * k * fl); }
      F?.set(0, k * fl);
    } };
  return out;
}

// ---- an angel: a steady silver-white flame burning on nothing, with the cold light it gives
const ANGEL_FS = `varying vec2 vUv; varying float vDk; uniform float uTime, uSeed, uK; uniform vec3 uCol; ${GLSL_NOISE}
void main() { vec2 q = (vUv - vec2(.5, .0)) * vec2(2.6, 1.0); float y = q.y, k = max(uK, .0);
  float sway = (vn(vec2(y * 1.2 - uTime * .45, uSeed)) - .5) * .10 * y;   // a slow breath, never a flicker
  float x = q.x - sway; float r = .46 * pow(max(y, 0.), .38) * pow(max(1. - y, 0.), .9) * 1.9;
  float core = smoothstep(r, r * .2, abs(x)) * step(0., y) * smoothstep(1., .82, y); float hot = pow(core, 2.2);
  float halo = exp(-(x * x * 7. + (y - .38) * (y - .38) * 7.)) * .7;
  vec3 c = mix(vec3(.45, .62, 1.), uCol, smoothstep(.0, .6, core)) * core * .8 + vec3(1.) * pow(core, 5.) * .9 + uCol * halo * .45 + vec3(.55, .70, 1.) * exp(-(x * x * 2.4 + (y - .4) * (y - .4) * 1.6)) * .10;
  c *= 1. - smoothstep(.55, 1., length((vUv - vec2(.5, .42)) * vec2(2.1, 1.9)));
  gl_FragColor = vec4(c * k * vDk, 1.); }`;
export function angel(S, { h = 0.62, I = 5, shadow = false, seed = 1 } = {}) {
  const sc = S.scene, g = new THREE.PlaneGeometry(1, 1); g.translate(0, 0.5, 0);
  const u = { uP: { value: V(0, 0, 0) }, uSize: { value: new THREE.Vector2(h * 1.6, h * 1.4) }, uTime: U.uTime, uSeed: { value: seed }, uK: { value: 1 }, uCol: { value: V(...SILVER) } };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: u,
    vertexShader: `varying vec2 vUv; varying float vDk; uniform vec3 uP; uniform vec2 uSize; void main() { vUv = uv; vDk = clamp(distance(cameraPosition, uP) / 4.5, .35, 1.); vec3 f = normalize(cameraPosition - uP); vec3 r = normalize(cross(vec3(0., 1., 0.), f)); gl_Position = projectionMatrix * viewMatrix * vec4(uP + r * (uv.x - .5) * uSize.x + vec3(0., 1., 0.) * (uv.y - .1) * uSize.y, 1.); }`, fragmentShader: ANGEL_FS }));
  m.frustumCulled = false; m.renderOrder = 22; sc.add(m);
  const L = new THREE.PointLight(new THREE.Color(...SILVER), 0, 0, 2); sc.add(L);
  if (shadow) { L.castShadow = true; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -0.002; L.shadow.camera.near = 0.05; L.shadow.camera.far = 60; L.shadow.radius = 2; }
  return { mesh: m, L, u, pos: () => u.uP.value.clone(), set(t, p, k = 1) { u.uP.value.set(...p); u.uK.value = k; m.visible = k > 0.002; L.position.set(p[0], p[1] + h * 0.4, p[2]); L.intensity = I * k; } };
}
// a thread of their light from a to b (curve(u) -> [x,y,z]); show 0..1 of its length
export function thread(S, { r = 0.007 } = {}) {
  const tm = new THREE.MeshBasicMaterial({ color: new THREE.Color(SILVER[0] * 3, SILVER[1] * 3, SILVER[2] * 3), toneMapped: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const T = liveTube(S.scene, tm, { n: 60, S: 6, r }); T.mesh.castShadow = false; T.mesh.receiveShadow = false;
  return { set(curve, show = 1, k = 1) { tm.color.setRGB(SILVER[0] * 3 * k, SILVER[1] * 3 * k, SILVER[2] * 3 * k); T.set(curve, show); T.mesh.visible = show > 0.002 && k > 0.002; } };
}
export const arc = (a, b, sag = 0.1) => (u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + sag * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u];

// ---- the men of the city: pitch torches on poles. at(i, t) -> head position; lit(i, t) -> 0..1 (0 = a smoulder)
export function torches(S, n, { at, lit = () => 1, lights = 6, smokeN = 4, seed = 5, shadow = false, len = (i) => 1.5 + 0.5 * ((i * 0.618) % 1) } = {}) {
  const sc = S.scene, poleG = new THREE.CylinderGeometry(0.022, 0.03, 1, 7); poleG.translate(0, -0.5, 0);
  const headG = new THREE.SphereGeometry(1, 14, 10); { const q = headG.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), f = 1 + 0.25 * Math.sin(y * 9 + x * 3) * 0.5; q.setXYZ(i, x * 0.055 * f, y * 0.11, z * 0.055 * f); } headG.computeVertexNormals(); }
  const poles = new THREE.InstancedMesh(poleG, mat('wood'), n), heads = new THREE.InstancedMesh(headG, M('plain', { surf: 'float f = fb(p * 60.); alb = mix(vec3(.05, .035, .025), vec3(.16, .10, .06), f); rough = .9; emit = vec3(1., .32, .06) * smoothstep(.5, .9, f) * uEmb;', u: { uEmb: 0.6 } }), n);
  poles.castShadow = heads.castShadow = true; poles.frustumCulled = heads.frustumCulled = false; sc.add(poles, heads);
  const F = flames(sc, [...Array(n)].map((_, i) => ({ p: [0, 0, 0], h: 0.34, seed: i * 1.37 + seed })), { gain: 1.3, wide: 1, color: [1.0, 0.50, 0.16] });
  const Ls = [...Array(lights)].map((_, j) => { const l = new THREE.PointLight(new THREE.Color(1.0, 0.48, 0.18), 0, 0, 2); if (shadow && j === 0) { l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -0.002; l.shadow.camera.near = 0.1; l.shadow.camera.far = 40; l.shadow.radius = 3; } sc.add(l); return l; });
  const Sm = [...Array(smokeN)].map((_, k) => smoke(sc, { at: (b) => { const i = (k + Math.floor(b * 3.7) * smokeN) % n; const p = at(i, b); return [p[0], p[1] + 0.35, p[2]]; }, n: 40, life: 4.5, size: [0.12, 0.9], color: [0.10, 0.085, 0.075], a: 0.16, rise: 0.9, wind: () => [0.25, 0, 0.1], seed: 30 + k, on: (b) => lit(k, b) }));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  return { set(t) {
    const acc = Ls.map(() => [0, 0, 0, 0]);
    for (let i = 0; i < n; i++) {
      const p = at(i, t), k = lit(i, t), L = len(i), lx = 0.18 * Math.sin(i * 2.3), lz = 0.18 * Math.cos(i * 1.7);
      e.set(lz, 0, -lx); q.setFromEuler(e); m4.compose(V(p[0], p[1] - 0.06, p[2]), q, V(1, L, 1)); poles.setMatrixAt(i, m4); m4.compose(V(p[0], p[1], p[2]), q, V(1, 1, 1)); heads.setMatrixAt(i, m4);
      F.set(i, k * flick(t, i + 1), [p[0], p[1] + 0.02, p[2]]);
      const a = acc[i % Ls.length]; a[0] += p[0]; a[1] += p[1]; a[2] += p[2]; a[3] += k;
    }
    poles.instanceMatrix.needsUpdate = heads.instanceMatrix.needsUpdate = true;
    Ls.forEach((l, j) => { const a = acc[j], c = Math.max(1, Math.ceil(n / Ls.length)); l.position.set(a[0] / c, a[1] / c + 0.3, a[2] / c); l.intensity = 2.4 * a[3] * flick(t, j + 7); });
    heads.material.userData.u.uEmb.value = 0.6; Sm.forEach((s) => s.set(t));
  } };
}
