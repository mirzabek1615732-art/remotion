# Episode 7: "Ali va IELTS Listening: spelling tuzog‘i"

1080×1920 · 30 fps · 54.7 s · composition `Ep07AliListening2`, thumbnail still `Ep07Thumbnail`.
Outputs: `output/ep07_ali_listening2.mp4`, `output/ep07_thumbnail.png`; caption `CAPTION.md` (as supplied).

## Teaching point (no band promises)
In Listening the spelling must be correct for the mark: names are spelled letter by letter, "double T" means TT,
G/J and E/I sound alike when spelled, and (callback to Ep4) 13 vs 30. Nothing else is presented as an official rule.

## Cold open (first test of the new Hook rule in SERIES.md)
Frame 0 shows Ali (landing from his burst-in), the hook text "TO‘G‘RI ESHITDI. LEKIN XATO YOZDI?!" and the badge
"7-QISM · LISTENING". The first word is spoken at 0.07 s and the first line is the problem: "Bugun Ali Listening'da
hamma ismni to‘g‘ri eshitdi! Lekin ball baribir ketdi. Nega?". "MANA BU ALI!" follows it.

## Scenes (start · beat)
| scene | start | beat |
|---|---|---|
| hook | 0.0 s | cold open above; the names he heard turn into "???"; "MANA BU ALI!" |
| form | 6.5 s | hotel booking form; the receptionist (Piper en_GB) spells "Whitfield. W, H, I, T, F, I, E, L, D."; Ali, smug, writes "Witfeld" |
| trap | 13.5 s | "Pettigrew. P, E, double T…": Ali freezes, clock ticks, writes "Petigrew"; "Bitta T-mi, ikkita-mi?!" with T / TT tiles; red underlines |
| cost | 24.6 s | two red crosses, score 32 → 30 with "-2", chip "IMLO XATO = 0 · javob hisoblanmaydi" |
| reveal | 26.6 s | Ustoz at the board: W-H-I-T-F-I-E-L-D lights up letter by letter, then P-E-T-T-I-G-R-E-W with "double T = TT"; numbered steps 1–3; mid-video "SAQLAB QO‘Y!" bookmark stamp on the steps card |
| nuance | 35.0 s | G ≠ J ("ji" / "jey"), E ≠ I ("i" / "ay"), chip "13 / 30 · 4-QISMNI ESLA", warning sign |
| improve | 39.6 s | Ali spells Whitfield / Pettigrew letter by letter as he says them; ticks; card "5/5 ISM TO‘G‘RI" |
| ending | 44.9 s | next-episode teaser right after the lesson (8-QISM: 190-word essay, "190 / 250 SO‘Z"); "HARFLAR yoki RAQAMLAR?" A/B cards, comment bubbles, follow tap; "ALI BILAN IELTS O‘RGAN!"; "ALI XATOSI #7: tovushni yozdi" |

Running "MOCK TEST: 11-QISMDA" tag and the school logo watermark on every frame.

## Script changes agreed with the owner
- Cut: l04 "Ro‘yxatga olish formasi. Familiya aytilyapti.", l07 "Imlo xato bo‘lsa, javob hisoblanmaydi." (the
  cost chip shows it), t01 "Ali, ism aytilsa, harf-harf yoz." (the board title shows it), l08 "Ali mashq qildi: har
  harfni alohida yozdi." (the writing shows it).
- e01 / e02 shortened to the spelled names: "Whitfield. W, H, I, T, F, I, E, L, D." and "Pettigrew. P, E, double T,
  I, G, R, E, W."
- Order: l01/l02 (problem) before l03 "MANA BU ALI!"; l11 (teaser) before l10 (question).

## Voices
| role | lines | voice | processing |
|---|---|---|---|
| narrator | l01–l03, l05, l06, l09–l11 | ElevenLabs "Ali narrator (Javohir clone)" `N3JyoAxu35CZFiDzoIoZ` (from ep06) | tempo 1.2 |
| ali | a01–a03 | ElevenLabs "Akmal" `xYNr7ASOv9x4zO9QtMy8` (from ep06) | +4 st with formants, tempo 1.1 |
| teacher | t02–t04 | ElevenLabs "Mirjalol" `cfWx14ZbaEUT4BjIA5tH` (from ep05) | tempo 1.15 |
| en | e01, e02 | Piper `en_GB-alan-medium` | length-scale 1.0 / 1.2 |

All lines checked with ElevenLabs Scribe (Uzbek lines with `uzb`, English with `eng`, short lines also in context;
the new opening order reads "Bugun Ali listeningda hamma ismni to‘g‘ri eshitdi, lekin ball baribir ketdi. Nega? Mana
bu Ali."). No new ElevenLabs characters were needed for this version: the cut lines' takes were removed and the hook
takes were reused under their new ids.

### Lines that read wrongly, and what was done (display text unchanged)
- **t04** "G bilan J, E bilan I": the plain text was read with the Uzbek letter names. The `tts` spells the English
  letter names, "Ji bilan Jey, I bilan Ay"; the cards show “ji”, “jey”, “i”, “ay”.
- **e02** (Piper): at length-scale 1.12 the G was sometimes heard as D; at 1.2 Scribe read "P-E-T-T-I-G-R-E-W" /
  "P-E-double T-I-G-R-E-W" in 3 of 3 runs.
- **l01, l02, a03** were misheard only as isolated clips and read correctly in context.
- **a02** "Bitta T-mi" is heard as "team-mi" (the English letter T); intended.
- **l11** caption shows "190"; the voice says "bir yuz to‘qson".

## Sound and mix
- Music: `music_main` until the cost, `music_tension` under the lost marks, `music_main` from the lesson to the end.
- Mistake / fix sounds from the brand pack: `wrong_buzzer` (the cost), `correct` (the fixed names).
- Stems (`scripts/measure_mix.py`): speech −17.7 LUFS; music median 22.7 dB under speech (the lowest readings are
  silent pauses inside lines, where the music is ducked); effects median 31.1 dB under speech, minimum 23.4 dB.
- Master (`scripts/master_episode.py`): −16.0 LUFS, −2.9 dBTP, linear. Checked by numbers only; not listened to.

## Checks
- Contact sheets of the whole video and ±8 frames around every cut, the save stamp, the question and the end card.
- `claude-code-video-toolkit/tools/qc.py --render`: PASS, no warnings. ffmpeg black/freeze detection: nothing.

## Rebuild
```bash
python3 scripts/elevenlabs_lines.py ep07 --dry-run    # 0 characters: cached
python3 scripts/piper_lines.py ep07 --force           # English lines (lengthScale per line)
python3 scripts/episode_voice.py ep07
npx remotion render src/index.ts Ep07AliListening2 out/ep07_raw.mp4 --codec=h264 --crf=18 --audio-bitrate=320k
python3 scripts/master_episode.py out/ep07_raw.mp4 output/ep07_ali_listening2.mp4 --lufs -16 --tp -1.5
npx remotion still src/index.ts Ep07Thumbnail output/ep07_thumbnail.png
```
