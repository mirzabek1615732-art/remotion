# Episode 6: New Year special, "Ali Qorbobodan IELTS 8.0 so‘radi!"

1080×1920 · 30 fps · 63.1 s · composition `Ep06AliNewYear`, thumbnail still `Ep06Thumbnail`, dev model sheet `Ep06Sheet`.

## Status: finished
- `output/ep06_ali_newyear.mp4` (H.264 CRF 18, AAC 320k 48 kHz) and `output/ep06_thumbnail.png`.
- Instagram caption: `CAPTION.md`.

## Story (8 scenes, each keyed to word timings)
| # | Scene | Beat |
|---|---|---|
| 1 | `hook` | "ALI VA QORBOBO!" + "6-QISM · YANGI YIL MAXSUS" on frame 0; Ali bursts into the festive room; countdown 23:59:57 → 59 |
| 2 | `wish` | TELEFON / PUL / KIYIM wish bubbles; "Lekin… Ali-chi?" Ali pushes them away, a golden IELTS 8.0 medal rises, star eyes |
| 3 | `letter` | "bitta" = a "1" badge; Ali jumps up: "IELTS… 8.0!"; the letter is written word by word as Ali reads it, a giant 8.0 drawn in, folded into an envelope that flies off |
| 4 | `arrive` | Envelope across the snowy night sky; THUMP, Qorbobo's face squashed on the glass; the window bursts open, he tumbles in, gets up with a glowing box; push in on the box |
| 5 | `gift` | Lid pops, light beams; certificate thought bubble stamped "YO‘Q!"; grammar book, Reading practice tests and headphones fly out onto Ali one at a time (ecstatic → devastated); note unfolds: "HAR KUNI SHUG‘ULLAN!" |
| 6 | `punch` | Close-up Ali: "Qorbobo, IELTS 8.0 qani?!"; close-up Qorbobo, deadpan: "Bolam, men Qorboboman, IELTS examiner emasman!"; freeze-frame on "emasman", giant type, music silent |
| 7 | `escape` | Ali holds out a Writing Task 2 sheet; beard trembles, gulp; record-scratch freeze "WRITING TASK 2?!"; "Yo‘q, yo‘q! Writing'ni o‘zing yoz!"; Qorbobo runs, hat flies off; Ali chases him with the paper |
| 8 | `ending` | Ali studies under the lights, 7-day streak ("SEHRLI YO‘L YO‘Q…" → "FAQAT MEHNAT!"); "TELEFONMI YOKI IELTS 8.0?" with A/B cards; "IZOHLARDA YOZ: A YOKI B?"; school logo, follow tap, fireworks; the last frames fade back to the empty room so the reel loops into its opening |

Script changes from the brief, to land near 60 s: dropped "Ali xat yozdi:" (Ali reads his letter aloud on screen) and
"Birdan deraza yonida shovqin eshitildi…" (the window bump is a silent comedy beat), and dropped "Ali hayron:",
"Qorbobo javob berdi:" and "Ali yana so‘radi:" because the characters say those lines themselves. l02 is
"Yangi yil yaqinlashdi!". Added one Qorbobo line while he flees: "Yo‘q, yo‘q! Writing'ni o‘zing yoz!". Captions spell
"ballini" (score) where the brief had "balini"; the voice says it the same way.

## Voices (ElevenLabs only, `eleven_v4`, `script.json` "voices")
| role | lines | voice | tempo |
|---|---|---|---|
| narrator | l01–l18 | "Ali narrator (Javohir clone)" `N3JyoAxu35CZFiDzoIoZ` | 1.12 |
| ali | a01–a04 | "Akmal - Reels & Shorts" (library, Uzbek, young) `xYNr7ASOv9x4zO9QtMy8`, **+4 semitones with formants** for a childish Ali | 1.06 |
| qorbobo | q01, q02 | "Farruh - Confident" (library, Uzbek, low and warm) `9TwIsobDB8LwfbmaVTlt` | 1.0 |

- The account counter rose by 1 985 credits for the whole episode (15 005 → 16 990 of 40 000): first full voice
  pass 873 characters, narrator re-voiced after the cuts 497, Ali re-voiced in the childish voice 194, voice and
  pronunciation tests, sound effects and music.
- Ali's voice: the first render used "Abror" as in Episode 5; it was changed to a more childish voice. No Uzbek child
  voice exists in the account or library (the youngest are young adult men), so the youngest-sounding, most melodic
  candidate (Akmal, pitch spread 5.2 st) is raised +4 semitones with its formants: median pitch ~157 Hz (Abror) → ~240 Hz,
  the range of a 10–12-year-old. All four of Ali's lines transcribe correctly in context after the shift.
  Alternatives compared: Abror +3/+4.5/+6, Akmal +3/+4.5/+6, and the library voices Azizbek, Samariddin, Sodiqjon,
  Adizzbek, Dilzoda (female).
  Raw clips, ElevenLabs alignment JSON and the cache manifest are in `public/ep06/vo_raw/`.
- Pronunciation was checked line by line with ElevenLabs Scribe transcripts, short lines inside their neighbours.
  "Lekin Ali-chi?" and "IELTS sakkiz!" first came out as "lekin ali ji" and "ayl sakkiz"; the kept takes say
  "Lekin... Ali-chi?" and "IELTS... sakkiz!". In the childish voice a03 is "Qorbobo! IELTS sakkiz qani?!" (the comma
  version ran together as "sakkiztani"). `Writing'ni` is heard as "rayting(ni)", which is how it is said in Uzbek.
- Word timings: MMS forced aligner on the processed clips, cross-checked against ElevenLabs' own character
  timestamps: largest word-start gap 0.14 s on any line.
- The narrator clone ignores ElevenLabs `speed` (1.1 changed almost nothing), so pace comes from `tempo` (pitch-preserving).
- Qorbobo is a middle-aged library voice: the account and library have no "old" Uzbek male voice. Character comes
  from the low timbre, the slow deadpan read and the animation.

## Sound
- New ElevenLabs sound effects: sleigh_bells, magic_sparkle, window_thump, box_open, cartoon_run, pencil_scribble,
  gulp, fireworks_far; music bed `music_newyear` (66 s instrumental). Spec: `public/audio/elevenlabs_audio.json`.
- Music plan: bed 1 until Ali's "qani?!"; silence under the punchline; a short bed under Ali's request that the
  record scratch cuts; the chase bed then runs to the track's own ending on the last frame (`MusicBed trimBefore`).
- Mix, measured from stems (`--props '{"stem":"voice"|"fx"|"music"|"all"}'` + `scripts/measure_mix.py`):
  speech −17.5 LUFS; music median 25.7 dB under speech; effects median 26.1 dB under speech, minimum 15.2 dB
  (the box opening under "…ochdi."). In the silent comedy beats (window thump, box, freeze) the loudest effect
  moments reach about −26 LUFS momentary against a −18.6 LUFS speech median, so they are heard but never above the voice.
  The one low music reading (7.6 dB) is the silent pause inside "IELTS… sakkiz!", where the bed is ducked.
- Master (`scripts/master_episode.py`, linear two-pass loudnorm): −16.0 LUFS integrated, −3.0 dBTP true peak,
  LRA 4.6, no clipping. Checked by numbers only; not listened to.

## Checks done
- Every scene and ±8 frames around every cut and shot change rendered and inspected (no ghosting, no blank frames,
  transitions cover the cuts); full-video contact sheets before and after fixes.
- `claude-code-video-toolkit/tools/qc.py --render`: PASS, no black gaps, still stretches or frozen motion; audio present.
- ffmpeg blackdetect / freezedetect: nothing found. `tsc --noEmit` clean.

## Rebuild
```bash
npm ci
python3 scripts/elevenlabs_lines.py ep06 --dry-run   # 0 characters: every line is cached
python3 scripts/episode_voice.py ep06                 # needs torch + torchaudio (MMS aligner)
npx remotion render src/index.ts Ep06AliNewYear out/ep06_raw.mp4 --codec=h264 --crf=18 --audio-bitrate=320k
python3 scripts/master_episode.py out/ep06_raw.mp4 output/ep06_ali_newyear.mp4 --lufs -16 --tp -1.5
npx remotion still src/index.ts Ep06Thumbnail output/ep06_thumbnail.png
# mix check
for s in voice fx music all; do npx remotion render src/index.ts Ep06AliNewYear out/ep06stems/$s.wav --codec=wav --props="{\"stem\":\"$s\"}"; done
```
Render the stems one at a time: four in parallel left one hung in this container.

## New reusable pieces
`components/QorboboCharacter.tsx`, `components/Festive.tsx`, `ep06/scenes/common.tsx` (FestiveRoom, CountdownBoard,
ChoiceCard, FreezeOverlay, FollowButton); `EpisodeSubtitles hideRanges`; `MusicBed trimBefore`;
`scripts/elevenlabs_lines.py` (per-voice settings, hash cache, alignment, `--sample`, `--dry-run`),
`scripts/episode_voice.py` (`tempo`, alignment cross-check), `scripts/elevenlabs_sfx.py`, `scripts/master_episode.py`.
