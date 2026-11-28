"""Evidence-based fixes to data/lyrics.json, after tools/timing.py. Two local CTC models (base, large) agree
within 0.15 s on 798 of 810 words. Line starts after a pause were checked against the separated vocal's
onset (energy rise of 12 dB over the gap). Only lines where the onset AND in-order Whisper both put the
first word earlier than CTC are moved, to the onset:
  line 18 'Lot went out' 66.36 -> 66.10 (onset 66.09, Whisper 65.88)
  line 55 'Save your life' 182.21 -> 181.86 (onset 181.85, Whisper 181.72)
  line 56 "don't stop" 185.21 -> 184.75 (onset 184.71, Whisper 184.78)
Nobody has checked the timing by ear."""
import json
p = 'data/lyrics.json'; L = json.load(open(p))
FIX = {18: 66.10, 55: 181.86, 56: 184.75}
for i, t in FIX.items():
    l = L['lines'][i]; w = next(w for w in L['words'] if abs(w['start'] - l['start']) < 1e-3); w['start'] = t; l['start'] = t
L['timingChecks'] = __doc__.replace('\n', ' '); json.dump(L, open(p, 'w'), indent=0); print('fixed', len(FIX))
