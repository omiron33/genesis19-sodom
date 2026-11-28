// The words of s66-end, on a plane that travels with its camera.
import scene from '/song/scenes/s66-end.js';
import { layer, gauge, titleCard, ease } from '/song/lib/type.js';

export default (P) => layer(P, scene(P), { sy: -0.45, sx: 0, frac: 0.8, shade: 0.7, aspect: 3, words: false, extra: (ctx, t, H) => { titleCard(ctx, H, ease.inOut3((t - P.from - 1.6) / 1.2), ease.inOut3((t - P.from - 0.8) / 1.5), 1 - ease.inOut3((t - 370.6) / 1.4)); } });
