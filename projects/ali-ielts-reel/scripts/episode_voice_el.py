#!/usr/bin/env python3
"""Episode narration pipeline using ElevenLabs' own word timings instead of the MMS aligner.

usage: python3 scripts/episode_voice_el.py ep08

Same processing as episode_voice.py (trim, pitch, tempo, -17 LUFS). Word timings come from
public/<ep>/vo_raw/<line>.words.json ({"words": [{text, start, end}]}, seconds in the raw clip, as the
ElevenLabs generation returned them), shifted by the leading trim and divided by the tempo.
A line's optional "groups" (list of ints, one per display token) says how many spoken words make one
caption token, e.g. "190" = "bir yuz to‘qson" -> 3.
"""
from __future__ import annotations

import json
import sys

import re
import subprocess

from episode_voice import ROOT, SR, process, wav_seconds


def tighten(dst, keep: float):
    """Shorten every internal pause longer than `keep` to `keep` (cut from its middle).

    Returns a function mapping old seconds -> new seconds, so word timings follow the cut."""
    out = subprocess.run(["ffmpeg", "-i", str(dst), "-af", "silencedetect=n=-38dB:d=0.1", "-f", "null", "-"], capture_output=True, text=True).stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    dur = wav_seconds(dst)
    cuts = []  # (cut_start, cut_end) in old seconds
    for a, b in zip(starts, ends):
        if a <= 0.01 or b >= dur - 0.01 or b - a <= keep:
            continue
        mid = (a + b) / 2
        cuts.append((mid - (b - a - keep) / 2, mid + (b - a - keep) / 2))
    if cuts:
        keep_parts, t = [], 0.0
        for a, b in cuts:
            keep_parts.append((t, a))
            t = b
        keep_parts.append((t, dur))
        expr = "+".join(f"between(t,{a:.4f},{b:.4f})" for a, b in keep_parts)
        tmp = dst.with_suffix(".cut.wav")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(dst), "-af", f"aselect='{expr}',asetpts=N/SR/TB", "-ar", str(SR), str(tmp)], check=True)
        tmp.replace(dst)

    def remap(x: float) -> float:
        removed = 0.0
        for a, b in cuts:
            if x >= b:
                removed += b - a
            elif x > a:
                removed += x - a
        return x - removed

    return remap


def main() -> None:
    ep = sys.argv[1]
    script = json.loads((ROOT / "src/episodes" / ep / "script.json").read_text())
    raw_dir, out_dir = ROOT / "public" / ep / "vo_raw", ROOT / "public" / ep / "vo"
    out_dir.mkdir(parents=True, exist_ok=True)
    lines, total = [], 0.0
    for line in script["lines"]:
        lid, display = line["id"], line["text"].split()
        voice = script["voices"][line.get("voice", "narrator")]
        tempo = float(line.get("tempo", voice.get("tempo", 1.0)))
        pitch = float(line.get("pitch", voice.get("pitch", 0.0)))
        if not 0.9 <= tempo <= 1.2:
            raise SystemExit(f"{lid}: tempo {tempo} outside 0.9-1.2")
        dst = out_dir / f"{lid}.wav"
        lead = process(raw_dir / f"{lid}.wav", dst, tempo, pitch)
        remap = tighten(dst, float(line.get("maxPause", script.get("maxPause", 1e9))))
        dur = wav_seconds(dst)
        el = json.loads((raw_dir / f"{lid}.words.json").read_text())["words"]
        groups = line.get("groups") or [1] * len(display)
        if len(groups) != len(display) or sum(groups) != len(el):
            raise SystemExit(f"{lid}: {len(display)} tokens/{sum(groups)} grouped words vs {len(el)} spoken words")
        words, j = [], 0
        for tok, g in zip(display, groups):
            a, b = el[j], el[j + g - 1]
            j += g
            s = max(0.0, remap((a["start"] - lead) / tempo))
            e = min(dur, max(s + 0.05, remap((b["end"] - lead) / tempo)))
            words.append({"text": tok, "start": round(s, 3), "end": round(e, 3)})
        lines.append({"id": lid, "file": f"{ep}/vo/{lid}.wav", "duration": round(dur, 3), "placeholder": False, "words": words})
        total += dur + line.get("gapAfter", 0)
        print(f"{lid:4s} {dur:5.2f}s lead {lead:.2f}  x{tempo} {pitch:+g}st  {line['text']}")
    total += sum(s.get("pre", 0) for s in script["scenes"])
    (ROOT / "src/episodes" / ep / "timing.json").write_text(json.dumps({"lines": lines}, ensure_ascii=False, indent=1))
    print(f"\nnarration + pauses = {total:.2f}s")


if __name__ == "__main__":
    main()
