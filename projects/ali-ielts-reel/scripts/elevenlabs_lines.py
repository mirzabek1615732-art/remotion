#!/usr/bin/env python3
"""Generate episode lines with ElevenLabs — the default TTS for every Ali episode from Episode 6 on.

usage:
  python3 scripts/elevenlabs_lines.py ep06                 every ElevenLabs line (cached, see below)
  python3 scripts/elevenlabs_lines.py ep06 a03 q01         only these lines (always regenerated)
  python3 scripts/elevenlabs_lines.py ep06 --force         regenerate everything
  python3 scripts/elevenlabs_lines.py ep06 --dry-run       list what would be generated and the character cost
  python3 scripts/elevenlabs_lines.py ep06 --sample qorbobo "Bolam, men Qorboboman!"
                                                           test a voice on a short text -> out/samples/ (no episode files touched)

Voices come from script.json "voices": {role: {engine: "elevenlabs", voice_id, name, settings?, model?}}. Each line
names its role with "voice" (default "narrator"); lines voiced by another engine (e.g. piper) are skipped. The text
sent is the line's "tts" field if present, else "text". Never invent voice ids: copy them from the account
(GET /v2/voices) or the voice library.

Credentials: ELEVENLABS_API_KEY from the environment if set; in a cloud session the proxy injects the key for
api.elevenlabs.io and the variable may be absent. The key is never printed or written to a file.

Cache: public/<ep>/vo_raw/manifest.json stores a hash of (text, voice, model, settings) per line. A line is
regenerated only when that hash changes, so editing one line's text costs only that line's characters. Files from
older episodes that predate the manifest count as cached.

Also saves ElevenLabs' character alignment as vo_raw/<id>.align.json (the with-timestamps endpoint, no extra cost);
scripts/episode_voice.py cross-checks its word timings against it. Then run scripts/episode_voice.py <ep>.
"""
from __future__ import annotations

import base64
import hashlib
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
API = "https://api.elevenlabs.io"
VOICE_ID = "N3JyoAxu35CZFiDzoIoZ"  # "Ali narrator (Javohir clone)" in the ElevenLabs account
MODEL = "eleven_v4"  # supports Uzbek (language_code "uz"); eleven_v3 / multilingual_v2 do not list Uzbek
# defaults used by Episodes 3-5 (kept so re-running them gives the same settings)
DEFAULT_SETTINGS = {"stability": 0.45, "similarity_boost": 0.9, "style": 0.3, "use_speaker_boost": True, "speed": 1.0}
EXPRESSIVE_ROLES = ("ali", "influencer")  # Ep5 used style 0.55 for these
# spoken text: casing/dashes that the display text uses for emphasis are softened so the voice does not spell or shout
TTS = {
    "ep04": {
        "l02": "Bu safar Ali IELTS Listening'dan sakkiz olaman deb o‘tiribdi!",
        "l07": "O‘n uch! Topdim!",
        "l10": "Ali, sorry, degan joyini umuman eshitmabdi!",
        "l11": "Javob o‘n uch emas, o‘ttiz edi!",
        "l14": "Lekin eng muhimi, javobni eshitganingdan keyin ham diqqatni yo‘qotma!",
    },
    "ep03": {"l15b": "Readingda eng katta muammoying nima: vaqtmi yoki notanish so‘zlarmi?", "l17": "Alining keyingi sarguzashtlarini o‘tkazib yubormaslik uchun obuna bo‘l!"},
}


def headers() -> list[str]:
    h = ["-H", "Content-Type: application/json"]
    key = os.environ.get("ELEVENLABS_API_KEY")
    if key:
        h += ["-H", f"xi-api-key: {key}"]
    return h


def gen(text: str, out_wav: Path, voice_id: str = VOICE_ID, lang: str = "uz", style: float = 0.3, settings: dict | None = None, model: str = MODEL) -> dict | None:
    """Synthesize `text` to a 44.1 kHz mono WAV. Returns ElevenLabs' character alignment (or None)."""
    vs = {**DEFAULT_SETTINGS, "style": style, **(settings or {})}
    body = json.dumps({"text": text, "model_id": model, "language_code": lang, "voice_settings": vs})
    with tempfile.TemporaryDirectory() as td:
        resp = Path(td) / "resp.json"
        r = subprocess.run(
            ["curl", "-sS", "-m", "180", "-o", str(resp), "-w", "%{http_code}", "-X", "POST", f"{API}/v1/text-to-speech/{voice_id}/with-timestamps?output_format=mp3_44100_128", *headers(), "-d", body],
            capture_output=True,
            text=True,
        )
        if r.returncode != 0:
            raise SystemExit(f"{out_wav.name}: curl failed: {r.stderr.strip()[:200]}")
        if r.stdout.strip() != "200":
            raise SystemExit(f"{out_wav.name}: HTTP {r.stdout.strip()} {resp.read_text(errors='ignore')[:300]}")
        data = json.loads(resp.read_text())
        mp3 = Path(td) / "a.mp3"
        mp3.write_bytes(base64.b64decode(data["audio_base64"]))
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(mp3), "-ar", "44100", "-ac", "1", str(out_wav)], check=True)
    return data.get("alignment")


def line_hash(text: str, voice_id: str, model: str, settings: dict, lang: str) -> str:
    return hashlib.sha1(json.dumps([text, voice_id, model, settings, lang], sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:16]


def quota() -> str:
    r = subprocess.run(["curl", "-sS", "-m", "30", f"{API}/v1/user/subscription", *headers()], capture_output=True, text=True)
    try:
        d = json.loads(r.stdout)
        return f"{d['character_limit'] - d['character_count']} of {d['character_limit']} characters left this cycle"
    except Exception:
        return "quota unknown"


def role_config(script: dict, role: str) -> tuple[str, dict, str]:
    """(voice_id, settings, model) for a role, falling back to the Episode 3-5 defaults."""
    voices = script.get("voices") or {}
    v = voices.get(role, {})
    model = v.get("model") or (script.get("voice") or {}).get("model") or MODEL
    settings = {**DEFAULT_SETTINGS, "style": 0.55 if role in EXPRESSIVE_ROLES else 0.3, **(v.get("settings") or {})}
    return v.get("voice_id", VOICE_ID), settings, model


def main() -> None:
    argv = sys.argv[1:]
    force, dry = "--force" in argv, "--dry-run" in argv
    if "--sample" in argv:
        i = argv.index("--sample")
        ep, role, text = argv[0], argv[i + 1], argv[i + 2]
        script = json.loads((ROOT / "src" / "episodes" / ep / "script.json").read_text())
        vid, settings, model = role_config(script, role)
        out = ROOT / "out" / "samples"
        out.mkdir(parents=True, exist_ok=True)
        dst = out / f"{ep}_{role}_{hashlib.sha1(text.encode()).hexdigest()[:6]}.wav"
        gen(text, dst, vid, "uz", settings["style"], settings, model)
        print(f"sample -> {dst} ({len(text)} chars); {quota()}")
        return
    args = [a for a in argv if not a.startswith("--")]
    ep, ids = args[0], args[1:]
    script = json.loads((ROOT / "src" / "episodes" / ep / "script.json").read_text())
    raw = ROOT / "public" / ep / "vo_raw"
    raw.mkdir(parents=True, exist_ok=True)
    mpath = raw / "manifest.json"
    manifest = json.loads(mpath.read_text()) if mpath.exists() else {}
    voices = script.get("voices")
    # with a "voices" map, each line names its voice; lines voiced by a non-ElevenLabs engine (e.g. piper) are skipped
    if voices:
        todo = [l for l in script["lines"] if voices.get(l.get("voice", "narrator"), {}).get("engine") == "elevenlabs" and (not ids or l["id"] in ids)]
    else:
        todo = [l for l in script["lines"] if l.get("lang") != "en" and (not ids or l["id"] in ids)]
    chars = 0
    for l in todo:
        dst = raw / f"{l['id']}.wav"
        text = l.get("tts") or TTS.get(ep, {}).get(l["id"], l["text"])
        role = l.get("voice", "narrator")
        vid, settings, model = role_config(script, role)
        settings = {**settings, **(l.get("settings") or {})}
        lang = l.get("lang", "uz")
        h = line_hash(text, vid, model, settings, lang)
        known = manifest.get(l["id"], {}).get("hash")
        if dst.exists() and not force and not ids and (known is None or known == h):
            print(f"{l['id']}: cached"); continue
        if dry:
            print(f"{l['id']}: would generate ({len(text)} chars, {role}) {text}"); chars += len(text); continue
        alignment = gen(text, dst, vid, lang, settings["style"], settings, model)
        if alignment:
            (raw / f"{l['id']}.align.json").write_text(json.dumps({"text": text, **alignment}, ensure_ascii=False))
        manifest[l["id"]] = {"hash": h, "text": text, "voice": role, "voice_id": vid, "model": model}
        mpath.write_text(json.dumps(manifest, ensure_ascii=False, indent=1))
        chars += len(text)
        print(f"{l['id']}: ok ({len(text)} chars, {role}) {text}")
    print(("characters to use: " if dry else "characters used: ") + str(chars) + f"; {quota()}")


if __name__ == "__main__":
    main()
