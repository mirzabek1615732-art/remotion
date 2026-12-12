# Episode 8: "Ali va IELTS Writing: 190 so‘z"

1080×1920 · 30 fps · 25.0 s (749 frames) · composition `Ep08AliWriting`, thumbnail still `Ep08Thumbnail`.
Outputs: `output/ep08_ali_writing.mp4` (mastered -16.0 LUFS, true peak -3.2 dBTP; music about 25 dB under the voice),
`output/ep08_thumbnail.png`; caption `CAPTION.md`.

Rendered with Google's Chrome for Testing headless shell 131 (Remotion's own download host was unreachable):
`npx remotion render ... --browser-executable=<path>`; `scripts/qa-frames.mjs` reads the same path from `REMOTION_BROWSER`.

## Owner's changes for this episode
- 25 seconds max (replaces the series' 55-second rule for this episode), a stronger hook, and comedy.
- Narrator: ElevenLabs library voice "Javohir" (the old clone is not in the new ElevenLabs account); Ali = Akmal
  (+4 semitones), Ustoz = Mirjalol; model eleven_v4 with audio tags; one take per line. Voiced and timed by
  `scripts/episode_voice_el.py ep08` (word times come from ElevenLabs; internal pauses capped at 0.07 s).

## Teaching point (no band promises)
Task 2 needs at least 250 words. Plan four paragraphs; every body paragraph = idea + explanation + example (English
example on the board). Padding with repeated words does not help. Task 2 time: 40 minutes.

## Scenes (start · beat)
| scene | start | beat |
|---|---|---|
| hook | 0.0 s | frame 0: Ali scribbling, counter running, hook "190 SO‘Z?! BALL TUSHDI!", badge "8-QISM · WRITING"; "TAYYOR!" sticker, pen flies; "ball tushdi" → counter red, "BALL ↓ 60 SO‘Z KAM", Ali tips backwards off his chair; "MANA BU ALI!" |
| clash | 5.1 s | Ali hangs a golden proverb frame "Qisqalik — iste'dod singlisi!"; Ustoz: "Singlisi emas." (record scratch, frame drops); "250 so‘z kerak!" → 190/250, "60 SO‘Z YETMAYDI!" |
| reveal | 9.6 s | board: INTRO/BODY 1/BODY 2/XULOSA (~40/~90/~90/~40 = 260); FIKR / IZOH / MISOL with English lines; steps 1–2; "SAQLAB QO‘Y!" stamp |
| padding | 14.1 s | "Very, very, very…": the page fills with "very", counter races to 250; "Takrorlama! Examiner ko‘radi!" — examiner magnifier, red circle, counter back to 190, "TAKRORLASH BALL BERMAYDI" |
| improve | 17.2 s | four labelled paragraphs, counter 260 (green); card "260 SO‘Z · 4 PARAGRAF · 40 DAQIQA", confetti |
| ending | 19.6 s | teaser card 9-QISM ("very good" kasalligi); "NIMA QIYIN: G‘OYA YOKI VAQT?" A/B cards, bubbles, follow tap; "ALI BILAN IELTS O‘RGAN!"; "ALI XATOSI #8" slides up from "yoki" |

Running "MOCK TEST: 11-QISMDA" tag and the school watermark on every frame.

## Cut for length
- Step 3 of the lesson (a time plan) is only on the improve card ("40 DAQIQA"), not voiced.
- No spoken English line (Piper is not installed in this environment); English is on screen only.
