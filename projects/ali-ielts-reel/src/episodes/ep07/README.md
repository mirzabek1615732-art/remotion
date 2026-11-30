# Episode 7: "Ali va IELTS Listening: spelling tuzog‘i"

1080×1920 · 30 fps · 67.8 s · composition `Ep07AliListening2`, thumbnail still `Ep07Thumbnail`.
Outputs: `output/ep07_ali_listening2.mp4`, `output/ep07_thumbnail.png`; caption `CAPTION.md` (as supplied).

## Teaching point (no band promises)
In Listening the spelling must be correct for the mark: names are spelled letter by letter, "double T" means TT,
G/J and E/I sound alike when spelled, and (callback to Ep4) 13 vs 30. Nothing else is presented as an official rule.

## Scenes (start · beat)
| scene | start | beat |
|---|---|---|
| hook | 0.0 s | frame-0 text "TO‘G‘RI ESHITDI. LEKIN XATO YOZDI?!" + badge "7-QISM · LISTENING"; Ali bursts in with headphones; the names he heard turn into "???" |
| form | 6.7 s | hotel booking form; receptionist (Piper en_GB) spells W-H-I-T-F-I-E-L-D; Ali, smug, writes "Witfeld" |
| trap | 17.4 s | "Pettigrew… double T": Ali freezes, clock ticks, writes "Petigrew"; "Bitta T-mi, ikkita-mi?!" with T / TT tiles; both answers get a red underline |
| cost | 30.0 s | two red crosses, score 32 → 30 with "-2", chip "IMLO XATO = 0 · javob hisoblanmaydi" |
| reveal | 34.3 s | Ustoz at the board: W-H-I-T-F-I-E-L-D lights up letter by letter, then P-E-T-T-I-G-R-E-W with "double T = TT"; numbered steps 1–3; replay icon |
| nuance | 45.7 s | G ≠ J ("ji" / "jey"), E ≠ I ("i" / "ay"), chip "13 / 30 · 4-QISMNI ESLA", warning sign |
| improve | 50.5 s | Ali writes Whitfield / Pettigrew in green, two ticks, card "5/5 ISM TO‘G‘RI" |
| ending | 58.3 s | "HARFLAR yoki RAQAMLAR?" A/B cards, comment bubbles, follow tap; "ALI BILAN IELTS O‘RGAN!"; next-episode card (8-QISM, 190-word essay); "ALI XATOSI #7: tovushni yozdi" |

Running "MOCK TEST: 11-QISMDA" tag and the school logo watermark on every frame.

## Length: 67.8 s, not 50–55 s
The supplied script is 60.7 s of speech even after speeding the voices up (narrator ×1.18, Ustoz ×1.12, Ali ×1.1,
all pitch-preserving). No line was cut. To reach about 55 s, drop or merge (≈ 13 s): l04 "Ro‘yxatga olish formasi…"
(2.6 s, the form shows it), l07 (2.1 s, the "IMLO XATO = 0" chip says it), t01 (2.7 s), l08 (2.6 s, the writing shows
it), and shorten e01/e02 to just the spelling ("Whitfield. W, H, I…": ≈ 1.5 s each).

## Voices
| role | lines | voice | processing |
|---|---|---|---|
| narrator | l01–l11 | ElevenLabs "Ali narrator (Javohir clone)" `N3JyoAxu35CZFiDzoIoZ` (from ep06) | tempo 1.18 |
| ali | a01–a03 | ElevenLabs "Akmal" `xYNr7ASOv9x4zO9QtMy8` (from ep06) | +4 st with formants, tempo 1.1 |
| teacher | t01–t04 | ElevenLabs "Mirjalol" `cfWx14ZbaEUT4BjIA5tH` (from ep05) | tempo 1.12 |
| en | e01, e02 | Piper `en_GB-alan-medium` | length-scale 1.05 / 1.3 |

ElevenLabs: about 980 characters (686 for the full pass, about 290 for test takes); the account counter read
17 677 of 40 000 used afterwards (it updates with a delay). All lines checked with ElevenLabs Scribe; short lines in context.

### Lines that read wrongly, and what was done (display text unchanged)
- **t04** "G bilan J, E bilan I": the first take used the Uzbek letter names (English Scribe heard "E" as E). The `tts`
  now spells the English letter names, "Ji bilan Jey, I bilan Ay", which is the confusion being taught. On screen the
  cards show the letters plus how they sound: “ji”, “jey”, “i”, “ay”.
- **e02** (Piper, "…Pettigrew. P, E, double T, I, G…"): at the usual speed Scribe heard "Pettidrew… I-D-R-E-W" in one of
  two runs. At length-scale 1.3 it was "Pettigrew, P-E-double T-I-G-R-E-W" in 3 runs out of 3, so that line is slower.
- **l02, l03, a03** were misheard only as isolated clips ("Alil esiningda", "bol", "Poulard") and read correctly in
  context, so the original takes stayed.
- **a02** "Bitta T-mi" is heard as "team-mi" (the English letter T); intended.
- **l11** caption shows "190"; the voice says "bir yuz to‘qson".

## Sound and mix
- Music: `music_main` until the cost, `music_tension` under the lost marks, `music_main` from the lesson to the end.
- Mistake / fix sounds from the brand pack: `wrong_buzzer` (the cost), `correct` (each fixed name).
- Stems (`scripts/measure_mix.py`): speech −17.6 LUFS; music median 22.7 dB under speech (the lowest readings are
  silent pauses inside lines, where the music is ducked); effects median 31.1 dB under speech, minimum 20.6 dB.
- Master (`scripts/master_episode.py`): −16.0 LUFS, −3.0 dBTP, linear. Checked by numbers only; not listened to.

## Checks
- Contact sheets of the whole video and ±8 frames around every cut, the next-episode card and the end card.
- `claude-code-video-toolkit/tools/qc.py --render`: PASS, one warning (top-centre of the trap scene still for 2.0 s
  at 23–25 s: the spotlight over the dark background; Ali is moving below). No black frames or freezes (ffmpeg).

## Rebuild
```bash
python3 scripts/elevenlabs_lines.py ep07 --dry-run    # 0 characters: cached
python3 scripts/piper_lines.py ep07                   # English lines (lengthScale per line)
python3 scripts/episode_voice.py ep07
npx remotion render src/index.ts Ep07AliListening2 out/ep07_raw.mp4 --codec=h264 --crf=18 --audio-bitrate=320k
python3 scripts/master_episode.py out/ep07_raw.mp4 output/ep07_ali_listening2.mp4 --lufs -16 --tp -1.5
npx remotion still src/index.ts Ep07Thumbnail output/ep07_thumbnail.png
```
