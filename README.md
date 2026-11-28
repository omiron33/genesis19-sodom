# Sodom (Genesis 19)

Built with the Ark engine: https://github.com/omiron33/ark-video-studio

A code-rendered lyric film of Genesis 19. At evening two angels come to Sodom and Lot takes them in. The men of
the city surround the house; the angels pull Lot inside and strike the men at the door blind. At dawn the angels
take Lot, his wife and his two daughters by the hand and bring them out. Lot asks for the little city of Segor.
Fire and brimstone fall on the cities of the plain; Lot's wife looks back and becomes a pillar of salt. Abraam
sees the smoke from far off. Lot and his daughters live in a cave in the mountain, and Moab and Amman are born.

[Listen at TechnoChristianity](https://technochristianity.com/music/) · [More films on YouTube](https://www.youtube.com/@technochristianity)

## How it is made

67 short scenes cut on measured beats, in one world made for this chapter: a walled town of sun-dried brick,
black with bitumen at the foot of every wall, on a white salt plain below sea level; the road across the plain to
Segor at the foot of a red sandstone mountain; a bare limestone height far to the west; a cave in the mountain;
the hills of Moab across the sea. No person is drawn. Lot is a pierced brass lantern that throws star-shaped light
on every wall. His wife is a lantern of white alabaster. The two daughters are two small copper lanterns, and the
sons-in-law two lanterns that never light. The two angels are two steady silver flames that burn on nothing; when
they take the family by the hand, a thread of their light runs to each lantern's ring. The men of the city are a
crowd of smoky torches. The overthrow is shown from far off, and the cave with restraint: wine, a dimming lantern,
and night passing over the cave mouth.

- `lib/stage.js`: this film's sets: the city, Lot's room and courtyard, the torch crowd, the road, Segor, the cave.
- `lib/city.js`: the town, the gate, Lot's house and its cedar door, palms. `lib/land.js`: the plain, the mountain
  and the height. `lib/actors.js`: the lanterns (with real point-light shadows through their piercing), the
  angels, their threads of light, the torches. `lib/judgment.js`: the falling fire, the burning, the smoke column,
  the pillar of salt, tamarisks.
- `lib/core.js`: the material factory and the light. Each frame averages its sub-frames, and every sub-frame
  samples a point on the sun's disc and one direction of the open sky, so shadows and shade are soft.
  `lib/sky.js`: the hours. `lib/cloth.js`: simulated cloth. `lib/type.js`: the words (Cormorant Garamond and
  Cinzel, both under the SIL Open Font License, in `fonts/`).
- `scenes/sNN-*.js`: one picture each. `scenes/sNN-*.lyric.js`: its words, written by `tools/lyrics.py`.
- `tools/author.py` is the storyboard; `tools/plan.py` cuts it to the beat and writes `film.json`.
- `data/`: the sung words, force-aligned to the separated vocal by two models (they agree within 0.15 s on 798
  of 810 words; three line starts were moved where the vocal onset and Whisper agreed; nobody has checked them by
  ear), and the measured beats (85.7 BPM).

## Rendering

Put the original 48 kHz stereo recording at `media/song.wav`. It is not in this repository. The scenes are
Three.js scenes for the engine's premium page: 1920 × 1080 at 60 fps, 8 sub-frames, CRF 12.

## License

The source code is released under the [MIT License](LICENSE). The song recording and the finished film are
separate media releases. The source-code license grants no rights to the recording, to its lyrics as a
recorded work, or to the rendered film. The fonts keep their own licenses (`fonts/OFL-*.txt`).
