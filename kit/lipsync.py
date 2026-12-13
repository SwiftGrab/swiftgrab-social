"""Mouth movement for the presenter: voice-only wav -> JS file with loudness per frame (30 fps).
    python3 kit/lipsync.py voice_only.wav kit/voice/<name>.lips.js
"""
import sys, json, wave
import numpy as np
src, out = sys.argv[1], sys.argv[2]
with wave.open(src) as w:
    sr, ch, n = w.getframerate(), w.getnchannels(), w.getnframes()
    a = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32)
if ch > 1:
    a = a.reshape(-1, ch).mean(axis=1)
hop = sr // 30
rms = np.array([np.sqrt(np.mean(a[i:i + hop] ** 2)) for i in range(0, len(a), hop)])
peak = np.percentile(rms[rms > 0], 95) if (rms > 0).any() else 1
v = np.clip(rms / peak, 0, 1)
v[v < 0.08] = 0                                   # silence: mouth closed
sm = v.copy()                                     # quick open, softer close
for i in range(1, len(v)):
    sm[i] = v[i] if v[i] > sm[i - 1] else sm[i - 1] * 0.55 + v[i] * 0.45
open(out, "w").write("window.LIPS=" + json.dumps([round(float(x), 3) for x in sm]) + ";")
print(out, len(sm), "frames")
