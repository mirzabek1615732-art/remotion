# "ALI va IELTS" — animated series bible

Read this before making a new episode. Brand rules in `../CLAUDE.md` still apply (never promise a band score). Cadence from 1 Dec 2026: an Ali episode every 2 days, the teacher's own videos in between.

## Episodes
| # | Title (Uzbek) | Skill | Status | Files |
|---|---|---|---|---|
| 1 | Ali — IELTS (first episode) | General / motivation | Posted | `src/Reel.tsx`, `src/episode/`, `src/scenes/` |
| 2 | "Ali qaytdi!" — Speaking'dan 7.0 olmoqchi | Speaking (memorised answers vs real speaking practice) | Made outside this repo; reference copy only | `reference/ep02_ali_speaking.mp4` |
| 3 | "Ali va IELTS Reading: Vaqt qayerga ketdi?!" | Reading (don't translate every word → question → keywords → scan; paraphrase) | Rendered, fully narrated (last 2 lines use the ElevenLabs Javohir clone) | `src/episodes/ep03/`, `output/ep03_*` |
| 4 | "Ali va IELTS Listening: thirteenmi yoki thirty?!" | Listening (thirTEEN/THIRty stress; corrections — keep listening) | Rendered, fully narrated with the ElevenLabs Javohir clone; English lines via Piper en_GB | `src/episodes/ep04/`, `output/ep04_*` |
| 5 | "Ali va IELTS Writing: professor bo‘lib ketgan Ali!" | Writing (clarity over showy words; use vocabulary accurately) | Rendered (64.5 s); voices ElevenLabs (Javohir clone narrator, Abror = Ali, Mirjalol = teacher) | `src/episodes/ep05/` |
| 6 | New Year special: "Ali Qorbobodan IELTS 8.0 so‘radi!" | Motivation (no shortcut to a band score; practise every day) | Rendered (63.1 s); all voices ElevenLabs (Javohir clone narrator, Akmal +4 st = childish Ali, Farruh = Qorbobo); ElevenLabs SFX + music | `src/episodes/ep06/`, `output/ep06_*` |
| 7 | "Ali va IELTS Listening: spelling tuzog‘i" | Listening (spelling must be correct: names letter by letter, "double T" = TT, G/J and E/I; callback to Ep4's 13/30) | Rendered (54.7 s); first cold-open test (problem line first, "MANA BU ALI!" after it); ElevenLabs (Javohir clone, Akmal +4 st = Ali, Mirjalol = Ustoz); English examples Piper; first episode with the follow hooks below | `src/episodes/ep07/`, `output/ep07_*` |

Next: Ep8 Writing Task 2 (promised on screen in Ep7: "Ali essay'ni 190 so‘zda tugatdi. Examiner nima deydi?"), Ep11 the mock test (promised by the running tag). Other ideas: Vocabulary ("Ali va 'very good' kasalligi").

## Follow hooks (every episode from Ep7 on)
Views-to-follows has been weak, so every episode ends with reasons to follow, all in `src/components/SeriesCards.tsx`:
1. **`<MockTestTag />`**, a small running tag top-left on every frame ("MOCK TEST: 11-QISMDA"), level with the school
   watermark, never animated. Render it just before `<SchoolWatermark />`. Change the text when Ep11 airs.
2. **`<OpenLoopCard />`**: the named cliffhanger of the next episode ("KEYINGI QISM · 8-QISM"), voiced by the narrator.
   Keep the promise: the next episode must open on it.
3. **`<AliXatosiCard n mistake wrong right fix episode />`**: the last card, made to be screenshotted and collected:
   "ALI XATOSI #N", the mistake in two or three words, one ✗/✓ example (SVG marks, no emoji), the fix, "SAQLAB QO‘Y".
   Numbered #7–#10 across Ep7–Ep10.

## Recurring cast
- **Ustoz** (the writing teacher), `src/components/TeacherCharacter.tsx`: grey hair, glasses, moustache, brown jacket, calm and serious. Voice: ElevenLabs "Mirjalol - Calm, Confident".
- Ali's own voice (when he speaks in-scene): **from Episode 6 on, ElevenLabs "Akmal - Reels & Shorts" `xYNr7ASOv9x4zO9QtMy8` raised +4 semitones with formants** (`"pitch": 4` in the `ali` voice of `script.json`), a younger, childish Ali. Episode 5 used "Abror - Casual" unprocessed. ElevenLabs has no Uzbek child voice; the pitch-and-formant raise keeps native Uzbek pronunciation. The narrator stays Javohir / the Javohir clone.
- **Qorbobo** (New Year, Episode 6), `src/components/QorboboCharacter.tsx`: long red coat with white fur trim, round fur hat, huge cloud beard, big expressive eyes; faces jolly / warm / deadpan / proud / nervous / scared / panic / dizzy, `tremble` for the beard, `runQorbobo()` run cycle, `flip`, `QorboboHat` on its own. Voice: ElevenLabs library "Farruh - Confident" (low, warm; the account has no "old" Uzbek male voice).
- New Year set pieces in `src/components/Festive.tsx` (snow, night sky, window, tree, garland, gift box, light beams, letter, envelope, books, headphones, note, golden 8.0 medal, wish bubbles, fireworks, task sheet). Model sheet: still `Ep06Sheet`.

## Character — never redesign
- Ali = rigged SVG in `src/components/AliCharacter.tsx`: navy hair, blue hoodie with yellow button, dark trousers, white sneakers. Extend with new poses/expressions/items; don't change the drawing.
- Expressions: neutral, excited, lazy, distracted, shocked, disappointed, motivated, confident, sheepish, panic, idea, focused, proud.
- Ep2 also used sunglasses ("ustasi farang" bravado), an examiner woman, headphones, a microphone — reuse that look if they come back.

## Episode formula (≤ 55 s, 1080×1920, 30 fps)
1. **Hook = cold open (TEST from Ep7):** Ali and the hook text are on screen from frame 0 (no establishing shot, no
   walk-in from off screen), and the first spoken line, within ~0.3 s, is the problem or conflict ("Bugun Ali …
   hamma ismni to‘g‘ri eshitdi! Lekin ball baribir ketdi. Nega?"). "MANA BU ALI!" comes right after that hook line,
   not first. Badge "N-QISM · SKILL". Why: Ep6 opened with scene-setting ("Mana bu Ali. Yangi yil yaqinlashdi,
   kimdir pul…") and about half the viewers left in the first ~5 s. Keep or drop the rule by the retention table
   below. Old rule (Ep1–Ep6): text on frame 0 + Ali bursts in with "MANA BU ALI!" as the first line.
2. **Problem:** Ali does the common wrong thing, confidently.
3. **Escalation / disaster:** time, examiner, chaos; a freeze-frame or "HMM…" beat.
4. **Reveal:** the fix as 2–3 numbered steps, with an original English example on screen (passage, answer, phrase).
   Mid-video **"SAQLAB QO‘Y!"** beat: a bookmark stamp on the numbered-steps card once all steps are up (a save cue).
5. **Trap / nuance:** one honest caveat (e.g. paraphrase), shown visually.
6. **Improvement:** Ali practises → measurable progress (correct answers, minutes spoken) — never a guaranteed band.
7. **Ending (from Ep7):** the next-episode teaser right after the lesson (`OpenLoopCard`, voiced), then the
   two-choice question ("HARFLAR yoki RAQAMLAR?"), comment bubbles, follow-button tap, "ALI BILAN IELTS O‘RGAN!",
   and last the "ALI XATOSI #N" card. (Ep3–Ep6 ended with the question, the follow tap and "Keyingi qism: tez orada!".)

## Retention notes (Instagram Insights, fill in after posting)
| Episode | Opening | Still watching at 3 s | Average watch time | Length | Notes |
|---|---|---|---|---|---|
| Ep6 | scene-setting ("Mana bu Ali. Yangi yil yaqinlashdi…") | TODO | TODO | 63.1 s | about half the viewers gone in the first ~5 s (owner's reading of Insights) |
| Ep7 | cold open (problem line first) | TODO after posting | TODO after posting | 54.7 s | first test of the cold-open hook rule |
Compare Ep7 with Ep6 on the same two numbers before keeping the rule for Ep8 onward.

## Look
- **Watermark on every episode (required) = the OFFICIAL school logo** (`public/brand/logo-watermark.png`, copied from the school brand rules in `claude-code-video-toolkit/brands/bakhriddinov-school`): `<SchoolWatermark />` from `src/components/Watermark.tsx`, rendered as the very last layer, outside the camera. Top-right, `top:104 right:44 width:252` on 1080×1920, opacity 0.85 + drop-shadow, no box, every frame, never animated. Keep titles' top edge below y≈210 so they clear it. Never redraw/retype it. (Ep3 shipped with an older text pill; Ep1/Ep2 predate the rule. From Ep4 on, always the logo.)
- Mistake and fix sounds come from the brand pack (`claude-code-video-toolkit/brands/mirzabek/sfx/`): always
  `wrong_buzzer` for a mistake and `correct` for the fix (copied into `public/audio/sfx/` from Ep7 on).
- Theme colours from `src/theme.ts` (navy #111827, blue #2563EB, yellow #FACC15, orange #FB923C, green #22C55E), Montserrat 900.
- Big kinetic headlines at the top (y≈150–400); captions in the 1290 band, or 1460 where Ali's face sits there (see `LOW_CAPTION_SCENES` in ep03 `composition.tsx`). Keep the right edge clear of Instagram's buttons.
- No emoji in renders (headless Chrome has no emoji font) — use SVG icons.

## Audio rules (shared system: `src/audio/EpisodeAudio.tsx`)
- **Voices: ElevenLabs only from Episode 6 on** (`eleven_v4`, the model that lists Uzbek). No VoiceLab, no Edge TTS for new episodes; their old clips stay in Episodes 1, 3 and 4 and must not be deleted. Each role is a `voices` entry in `script.json` with its ElevenLabs `voice_id`, `settings` and an optional `tempo`. Never invent voice ids: copy them from the account (`GET /v2/voices`) or the voice library.
- Narrator is always loudest: narration −17 LUFS; music 20–25 dB under speech; SFX 10–18 dB under speech; auto-ducking from line spans.
- Master to ≈ −16 LUFS integrated, true peak ≤ −1 dBTP (linear 2-pass loudnorm). Verify with stems + `scripts/measure_mix.py`.
- English example lines: Piper `en_GB-alan-medium` (free, local; `pip install piper-tts`), one WAV per line in `vo_raw/` like any other line (`"lang": "en"` in script.json).
- Narrator: ElevenLabs "Ali narrator (Javohir clone)" `N3JyoAxu35CZFiDzoIoZ`; Ali: "Akmal" `xYNr7ASOv9x4zO9QtMy8` with `"pitch": 4` (Ep5: "Abror" `nXdUXfIGcAbTyJ2kC04t`); teacher: "Mirjalol" `cfWx14ZbaEUT4BjIA5tH`; Qorbobo: "Farruh" `9TwIsobDB8LwfbmaVTlt`. Budget ≈ 1 credit per character (~900 per episode; the Starter plan has 40 000 a month). No Higgsfield credits. The key comes from `ELEVENLABS_API_KEY` or the session proxy, never a file.
- `speed` in the ElevenLabs settings barely moves the Javohir clone; pace it with `tempo` (pitch-preserving atempo in `episode_voice.py`, 0.9–1.2). Ep6 used narrator 1.12, Ali 1.06, Qorbobo 1.0.
- `pitch` (semitones, −6…+6) raises or lowers a voice with its formants (rubberband), so it sounds smaller or bigger, not just higher; timing is unchanged. Keep it within ±5: beyond that it starts to sound processed.
- Check pronunciation before building scenes: transcribe each clip with ElevenLabs Scribe (`/v1/speech-to-text`, `language_code=uzb`). Short clips (one or two words) are misheard on their own; transcribe them between their neighbours. Ep6 needed "Lekin... Ali-chi?" and "IELTS... sakkiz!" (a pause) before they read cleanly.
- Recorded SFX and music beds: `scripts/elevenlabs_sfx.py` reads `public/audio/elevenlabs_audio.json` (cached), then `scripts/normalize_audio_assets.py`. Ep6 added sleigh_bells, magic_sparkle, window_thump, box_open, cartoon_run, pencil_scribble, gulp, fireworks_far and `music_newyear` (66 s, ends on a held chord at ~63.9 s; `MusicBed trimBefore` lands that ending on the last frame).

## Workflow for a new episode
1. Copy the latest episode (`src/episodes/ep06/`) → `epNN/`; write `script.json` (lines, voices, highlight words, scenes).
2. Voices (ElevenLabs): `python3 scripts/elevenlabs_lines.py epNN --dry-run` (cost), `--sample <role> "text"` to try a voice, then `python3 scripts/elevenlabs_lines.py epNN` (cached per line by a text+voice+settings hash) and `python3 scripts/episode_voice.py epNN` (trim, tempo, −17 LUFS, word alignment cross-checked against ElevenLabs' own timestamps).
3. Build scenes against word timings (`wordAt`), register in `src/Root.tsx`.
4. QA: `node scripts/qa-frames.mjs <Comp> <dir> 0.25 <from:to:step>` for every scene and ±8 frames around every cut.
5. Stems → measure → render → master → thumbnail → caption (template below) → commit.

## Caption template
```
<hook question>? 😅
Ali <mistake>… <consequence>!

✅ <step 1>
✅ <step 2>
✅ <step 3>

Sen-chi? <two-choice question> — izohlarda yoz 👇
📌 Saqlab qo‘y, imtihondan oldin kerak bo‘ladi.
🔔 Ali bilan IELTS o‘rgan — keyingi qism tez orada!

#ielts #ieltsuzbekistan #ielts<skill> ...
```
