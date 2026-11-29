#!/usr/bin/env python3
"""Master an episode render for Instagram: two-pass *linear* loudnorm, video stream copied, then verify.

usage: python3 scripts/master_episode.py out/ep06_raw.mp4 output/ep06_ali_newyear.mp4 [--lufs -16] [--tp -1.5]

Linear mode applies one gain to the whole mix, so the voice-over-music/SFX balance set in EpisodeAudio stays exactly
as measured from the stems (dynamic loudnorm would pump the music up in pauses). If the requested gain would push the
true peak over the ceiling, ffmpeg falls back to dynamic mode; this script reports that instead of hiding it.
Prints integrated loudness, true peak and loudness range of the result.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys


def measure(path: str, lufs: float, tp: float) -> dict:
    err = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-vn", "-af", f"loudnorm=I={lufs}:TP={tp}:LRA=11:print_format=json", "-f", "null", "-"],
        capture_output=True,
        text=True,
    ).stderr
    return json.loads(re.findall(r"\{[^{}]*\}", err, re.S)[-1])


def main() -> None:
    args = sys.argv[1:]
    src, dst = args[0], args[1]
    lufs = float(args[args.index("--lufs") + 1]) if "--lufs" in args else -16.0
    tp = float(args[args.index("--tp") + 1]) if "--tp" in args else -1.5
    m = measure(src, lufs, tp)
    print(f"input : {m['input_i']} LUFS, true peak {m['input_tp']} dBTP, LRA {m['input_lra']}")
    flt = (
        f"loudnorm=I={lufs}:TP={tp}:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
        f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true:print_format=json"
    )
    err = subprocess.run(
        ["ffmpeg", "-y", "-hide_banner", "-nostats", "-i", src, "-c:v", "copy", "-af", flt, "-ar", "48000", "-c:a", "aac", "-b:a", "320k", "-movflags", "+faststart", dst],
        capture_output=True,
        text=True,
    ).stderr
    second = json.loads(re.findall(r"\{[^{}]*\}", err, re.S)[-1])
    print(f"mode  : {second.get('normalization_type')} (linear keeps the mix balance)")
    v = measure(dst, lufs, tp)
    print(f"output: {v['input_i']} LUFS, true peak {v['input_tp']} dBTP, LRA {v['input_lra']}  -> {dst}")
    if second.get("normalization_type") != "linear":
        print("WARNING: ffmpeg fell back to dynamic normalisation; lower the mix peaks and master again")


if __name__ == "__main__":
    main()
