# per-scene lyric placement (exec'd by tools/lyrics.py). sy: -1 bottom .. 1 top
o('s00', words=False, sy=0.42, frac=0.8, shade=0.55, extra="extra: (ctx, t, H) => { titleCard(ctx, H, ease.inOut3((t - P.from - 2.4) / 1.6), ease.inOut3((t - P.from - 0.6) / 1.8), 1 - ease.inOut3((t - P.to + 1.0) / 0.9)); }")
o('s66', words=False, sy=-0.45, frac=0.8, shade=0.7, extra="extra: (ctx, t, H) => { titleCard(ctx, H, ease.inOut3((t - P.from - 1.6) / 1.2), ease.inOut3((t - P.from - 0.8) / 1.5), 1 - ease.inOut3((t - 370.6) / 1.4)); }")
for k in ['s49', 's50', 's51', 's52', 's35']: o(k, shade=0.75)
for k in ['s53', 's54', 's58', 's61', 's64', 's65']: o(k, shade=0.8)
for k in ['s35', 's40', 's43', 's44', 's46', 's47']: o(k, shade=0.85)
o('s65', sy=-0.78, shade=0.9)
o('s64', sy=-0.78, shade=0.9)
