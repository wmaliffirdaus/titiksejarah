"""Tighten over-long internal pauses in stored voice lines. usage: python3 engine/tighten.py <build-dir>/tts.json ..."""
import sys, os, json, subprocess, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tts
tot = 0
for tj in sys.argv[1:]:
    for it in json.load(open(tj))["items"]:
        f = os.path.join(tts.VOICE_STORE, "lines", f"eleven_{it['key']}.flac")
        if not os.path.exists(f): continue
        with tempfile.TemporaryDirectory() as d:
            w = os.path.join(d, "a.wav"); m = w + ".json"
            tts.restore_line("eleven", it["key"], w, m)
            r = tts.tighten_line(w, m)
            if r > 0:
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", w, "-c:a", "flac", "-compression_level", "8", f], check=True)
                json.dump(json.load(open(m)), open(f[:-5] + ".json", "w"))
                for c in (f"build/tts-cache/eleven_{it['key']}.wav", f"build/tts-cache/eleven_{it['key']}.wav.json"):
                    if os.path.exists(c): os.remove(c)
                print(f"{it['id']}: -{r:.2f}s"); tot += r
print("total removed", round(tot, 1), "s")
