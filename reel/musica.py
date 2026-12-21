"""Música original para el reel de Ousia (30 s, 120 BPM, Do mayor).

Pista sintetizada desde cero (sin samples ni derechos de terceros):
bombo, palmas, shaker, tamborim y surdo con aire de samba, bajo,
acordes tipo piano eléctrico y una melodía alegre. Los "whooshes"
caen justo antes de cada cambio de escena del reel.

Uso: python3 reel/musica.py  ->  reel/build/musica.wav
"""
import wave
from pathlib import Path

import numpy as np

SR = 44100
BPM = 120
BEAT = 60 / BPM            # 0,5 s
BAR = BEAT * 4             # 2 s
DUR = 30.0
N = int(SR * DUR)
rng = np.random.default_rng(7)

L = np.zeros(N)
R = np.zeros(N)


def add(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N:
        return
    sig = sig[: N - i]
    L[i:i + len(sig)] += sig * gain * (1 - max(pan, 0))
    R[i:i + len(sig)] += sig * gain * (1 + min(pan, 0))


def env(n, a=0.005, d=0.2):
    t = np.arange(n) / SR
    e = np.exp(-t / d)
    na = max(1, int(a * SR))
    e[:na] *= np.linspace(0, 1, na)
    return e


def onepole(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    s = 0.0
    for i, v in enumerate(x):
        s = (1 - a) * v + a * s
        y[i] = s
    return y


def midi(n):
    return 440 * 2 ** ((n - 69) / 12)


# ---------- instrumentos ----------
def kick():
    n = int(0.35 * SR)
    t = np.arange(n) / SR
    f = 50 + 110 * np.exp(-t / 0.035)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * env(n, 0.001, 0.13) + 0.3 * np.sin(ph * 2) * env(n, 0.001, 0.02)


def clap():
    n = int(0.25 * SR)
    noise = rng.standard_normal(n)
    hp = noise - onepole(noise, 900)
    e = np.zeros(n)
    for off in (0, 0.011, 0.022):
        e += np.roll(env(n, 0.0005, 0.012), int(off * SR))
    e += 0.6 * np.roll(env(n, 0.0005, 0.09), int(0.03 * SR))
    return hp * e * 0.5


def hat(d=0.03):
    n = int(0.12 * SR)
    noise = rng.standard_normal(n)
    return (noise - onepole(noise, 7000)) * env(n, 0.0005, d) * 0.5


def tamborim():
    n = int(0.08 * SR)
    t = np.arange(n) / SR
    tone = np.sin(2 * np.pi * 1180 * t) + 0.5 * np.sin(2 * np.pi * 1730 * t)
    noise = rng.standard_normal(n)
    return (0.6 * tone + 0.5 * (noise - onepole(noise, 3000))) * env(n, 0.0005, 0.018)


def surdo():
    n = int(0.5 * SR)
    t = np.arange(n) / SR
    f = 75 + 25 * np.exp(-t / 0.05)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, 0.22)


def bass(note, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = midi(note)
    saw = 2 * ((t * f) % 1) - 1
    s = 0.7 * np.sin(2 * np.pi * f * t) + 0.35 * onepole(saw, 500)
    e = np.minimum(1, env(n, 0.004, dur * 1.4))
    e[-200:] *= np.linspace(1, 0, 200)
    return s * e


def epiano(notes, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for k in notes:
        f = midi(k)
        s += np.sin(2 * np.pi * f * t + 0.8 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t / 0.15))
    e = env(n, 0.003, 0.28)
    e[-300:] *= np.linspace(1, 0, 300)
    return s * e / len(notes)


def pluck(note, dur=0.4):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = midi(note)
    s = (np.sin(2 * np.pi * f * t) + 0.45 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t / 0.06)
         + 0.2 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t / 0.03))
    e = env(n, 0.002, 0.22)
    e[-300:] *= np.linspace(1, 0, 300)
    return s * e


def whoosh(length=0.5):
    n = int(length * SR)
    noise = rng.standard_normal(n)
    out = np.zeros(n)
    s = 0.0
    for i in range(n):          # filtro que se abre: efecto "subida"
        c = 300 + 6000 * (i / n) ** 2
        a = np.exp(-2 * np.pi * c / SR)
        s = (1 - a) * noise[i] + a * s
        out[i] = s
    e = np.linspace(0, 1, n) ** 2
    e[-int(0.02 * SR):] *= np.linspace(1, 0, int(0.02 * SR))
    return out * e * 1.6


def crash():
    n = int(1.6 * SR)
    noise = rng.standard_normal(n)
    return (noise - onepole(noise, 5000)) * env(n, 0.001, 0.45) * 0.35


# ---------- armonía: C  G  Am  F ----------
CHORDS = [
    (48, [60, 64, 67, 72]),   # C
    (43, [59, 62, 67, 71]),   # G
    (45, [60, 64, 69, 72]),   # Am
    (41, [57, 60, 65, 69]),   # F
]

# melodía por compás (corcheas: 8 pasos, None = silencio)
HOOK = [
    [76, None, 79, 76, None, 74, 72, None],
    [74, None, 71, 74, None, 79, None, 74],
    [72, None, 76, 72, None, 69, 72, 76],
    [77, None, 76, 74, None, 72, None, None],
]
HOOK2 = [
    [79, 79, None, 76, 79, None, 84, None],
    [83, None, 79, None, 74, 76, 79, None],
    [81, None, 76, 72, None, 76, 81, None],
    [77, 79, 81, None, 79, None, 76, None],
]

TAMB = [1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0]   # 16avos, a lo samba
BASS_PAT = [(0, 0.45), (1.5, 0.4), (2, 0.45), (3.5, 0.4)]  # (tiempo, duración en beats)

bars = int(DUR / BAR)  # 15
for b in range(bars):
    t0 = b * BAR
    root, chord = CHORDS[b % 4]
    last = b == bars - 1
    intro = b < 1

    # percusión
    for beat in range(4):
        tb = t0 + beat * BEAT
        if not intro and not (last and beat > 0):
            add(kick(), tb, 0.9)
        if beat in (1, 3) and not last:
            add(clap(), tb, 0.45 if not intro else 0.25, 0.1)
        if beat in (1, 3) and not last:
            add(surdo(), tb + (BEAT * 0.75 if beat == 3 else 0), 0.35)
    for s in range(16):
        ts = t0 + s * BEAT / 4
        if last and s > 3:
            break
        add(hat(0.018), ts, 0.10 + (0.08 if s % 4 == 2 else 0), -0.4)
        if TAMB[s] and b >= 2:
            add(tamborim(), ts, 0.16, 0.45)

    # bajo
    if not intro:
        for (bt, d) in BASS_PAT:
            if last and bt > 0:
                break
            add(bass(root + (12 if bt == 1.5 else 0), d * BEAT), t0 + bt * BEAT, 0.5)

    # acordes en contratiempo (skank)
    for e in range(8):
        if e % 2 == 1 or e == 0:
            if last and e > 0:
                break
            add(epiano(chord, BEAT * 0.45), t0 + e * BEAT / 2, 0.22 if e else 0.3, 0.2)

    # melodía
    if 1 <= b < bars - 1:
        mel = (HOOK if (b // 4) % 2 == 0 else HOOK2)[b % 4]
        for e, note in enumerate(mel):
            if note is not None:
                add(pluck(note), t0 + e * BEAT / 2, 0.22, -0.15)
                add(pluck(note + 12, 0.25), t0 + e * BEAT / 2 + 0.003, 0.05, 0.3)

# final: acorde largo
add(epiano([48, 60, 64, 67, 72, 76], 2.0) * 1.6, 28.0, 0.35)
add(pluck(84, 1.2), 28.0, 0.2)
add(crash(), 28.0, 0.8)

# transiciones de escena (deben coincidir con reel.html)
for cut in (4, 8, 12, 18, 22, 26):
    add(whoosh(0.5), cut - 0.5, 0.18, 0.0)
    add(crash(), cut, 0.35)

# mezcla
mix = np.stack([L, R], 1)
mix /= np.max(np.abs(mix)) + 1e-9
mix = np.tanh(mix * 1.6) / np.tanh(1.6)
fade_in = int(0.05 * SR)
mix[:fade_in] *= np.linspace(0, 1, fade_in)[:, None]
fade_out = int(1.2 * SR)
mix[-fade_out:] *= np.linspace(1, 0, fade_out)[:, None] ** 1.5
mix *= 0.89

out = Path(__file__).parent / "build" / "musica.wav"
out.parent.mkdir(exist_ok=True)
with wave.open(str(out), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
print("ok", out)
