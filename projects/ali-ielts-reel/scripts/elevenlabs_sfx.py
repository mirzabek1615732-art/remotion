#!/usr/bin/env python3
"""Generate recorded-quality sound effects and music beds with ElevenLabs, shared by all episodes.

usage: python3 scripts/elevenlabs_sfx.py                 generate every missing entry of public/audio/elevenlabs_audio.json
       python3 scripts/elevenlabs_sfx.py --force NAME    regenerate one entry
       python3 scripts/elevenlabs_sfx.py --dry-run       list what would be generated

Each entry: {"name", "kind": "sfx" | "music", "prompt", "seconds"}. SFX land in public/audio/sfx/<name>.wav and music
in public/audio/<name>.wav; then run scripts/normalize_audio_assets.py so mixer gains mean the same for every sound.
Cached: an existing file is never regenerated unless --force names it. The API key is injected by the session proxy
(or ELEVENLABS_API_KEY); it is never printed or written to a file.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SPEC = ROOT / "public/audio/elevenlabs_audio.json"
API = "https://api.elevenlabs.io"


def post(path: str, body: dict, out: Path) -> None:
    h = ["-H", "Content-Type: application/json"]
    if os.environ.get("ELEVENLABS_API_KEY"):
        h += ["-H", f"xi-api-key: {os.environ['ELEVENLABS_API_KEY']}"]
    r = subprocess.run(["curl", "-sS", "-m", "300", "-o", str(out), "-w", "%{http_code}", "-X", "POST", f"{API}{path}", *h, "-d", json.dumps(body)], capture_output=True, text=True)
    if r.returncode != 0 or r.stdout.strip() != "200":
        raise SystemExit(f"{path}: HTTP {r.stdout.strip()} {r.stderr.strip()[:200]} {out.read_bytes()[:300] if out.exists() else ''}")


def main() -> None:
    force = [a for a in sys.argv[1:] if not a.startswith("--")] if "--force" in sys.argv else []
    dry = "--dry-run" in sys.argv
    for e in json.loads(SPEC.read_text()):
        dst = ROOT / ("public/audio/sfx" if e["kind"] == "sfx" else "public/audio") / f"{e['name']}.wav"
        if dst.exists() and e["name"] not in force:
            print(f"{e['name']}: cached"); continue
        if dry:
            print(f"{e['name']}: would generate {e['kind']} {e['seconds']}s: {e['prompt']}"); continue
        with tempfile.TemporaryDirectory() as td:
            mp3 = Path(td) / "a.mp3"
            if e["kind"] == "sfx":
                post("/v1/sound-generation?output_format=mp3_44100_192", {"text": e["prompt"], "duration_seconds": e["seconds"], "prompt_influence": e.get("influence", 0.5)}, mp3)
            else:
                post("/v1/music?output_format=mp3_44100_192", {"prompt": e["prompt"], "music_length_ms": int(e["seconds"] * 1000), "force_instrumental": True}, mp3)
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(mp3), "-ar", "48000", "-ac", "2", str(dst)], check=True)
        print(f"{e['name']}: ok -> {dst.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
