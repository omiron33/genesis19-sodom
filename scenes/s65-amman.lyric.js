// The words of s65-amman, on a plane that travels with its camera.
import scene from '/song/scenes/s65-amman.js';
import { layer, gauge, titleCard, ease } from '/song/lib/type.js';

export default (P) => layer(P, scene(P), { sy: -0.78, sx: 0, frac: 0.74, shade: 0.9, aspect: 3 });
