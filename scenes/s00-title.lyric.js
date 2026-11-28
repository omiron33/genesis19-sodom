// The words of s00-title, on a plane that travels with its camera.
import scene from '/song/scenes/s00-title.js';
import { layer, gauge, titleCard, ease } from '/song/lib/type.js';

export default (P) => layer(P, scene(P), { sy: 0.42, sx: 0, frac: 0.8, shade: 0.55, aspect: 3, words: false, extra: (ctx, t, H) => { titleCard(ctx, H, ease.inOut3((t - P.from - 2.4) / 1.6), ease.inOut3((t - P.from - 0.6) / 1.8), 1 - ease.inOut3((t - P.to + 1.0) / 0.9)); } });
