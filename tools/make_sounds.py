"""Simulated heart and lung sounds for the Step 1 app. Everything is generated from math, no recordings.
usage: python3 synth.py OUTDIR
Writes OUTDIR/<name>.wav; convert to mp3 afterwards.
"""
import sys, os, wave
import numpy as np

SR = 22050
rng = np.random.default_rng(7)
out = sys.argv[1]; os.makedirs(out, exist_ok=True)


def bandnoise(n, lo, hi):
    """White noise band-limited to lo..hi Hz with an FFT mask."""
    x = rng.standard_normal(n)
    X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR)
    m = np.clip(np.minimum((f - lo) / (lo * 0.3 + 1), (hi - f) / (hi * 0.3 + 1)), 0, 1)
    y = np.fft.irfft(X * m, n)
    return y / (np.abs(y).max() + 1e-9)


def thump(f0, dur, amp=1.0, decay=28):
    """A heart sound: a few damped low sinusoids plus a little noise."""
    t = np.arange(int(dur * SR)) / SR
    env = (1 - np.exp(-t * 400)) * np.exp(-t * decay)
    y = (np.sin(2 * np.pi * f0 * t) + 0.6 * np.sin(2 * np.pi * f0 * 1.9 * t + 1) + 0.35 * np.sin(2 * np.pi * f0 * 3.1 * t + 2))
    y = y + 0.25 * bandnoise(len(t), 40, 400)
    return amp * env * y


def add(buf, sig, at):
    i = int(at * SR); j = min(len(buf), i + len(sig))
    if i < len(buf):
        buf[i:j] += sig[:j - i]


def heart(name, beats=8, hr=72, s1=1.0, s2=0.8, split=0.0, systole=0.32, murmur=None, s3=0.0, single_s2=False):
    cyc = 60 / hr
    n = int(SR * (beats * cyc + 0.4)); buf = np.zeros(n)
    for b in range(beats):
        t0 = 0.2 + b * cyc
        add(buf, thump(60, 0.12, s1, 30) + 0.0, t0)          # S1 (mitral + tricuspid)
        add(buf, thump(70, 0.10, s1 * 0.5, 34), t0 + 0.025)
        t2 = t0 + systole
        add(buf, thump(95, 0.08, s2, 40), t2)                  # A2
        if not single_s2:
            add(buf, thump(85, 0.08, s2 * 0.55, 40), t2 + 0.03 + split)  # P2
        if s3:
            add(buf, thump(38, 0.14, s3, 22), t2 + 0.15)       # S3
        if murmur:
            murmur(buf, t0, t2, cyc)
    buf += 0.01 * bandnoise(n, 20, 300)  # stethoscope hiss
    save(name, buf)


def env_shape(n, kind):
    u = np.linspace(0, 1, n)
    if kind == 'diamond':
        return np.minimum(u / 0.45, (1 - u) / 0.55).clip(0, 1) ** 1.2
    if kind == 'plateau':
        return np.minimum(1, np.minimum(u / 0.06, (1 - u) / 0.06)).clip(0, 1)
    if kind == 'decrescendo':
        return (1 - u) ** 1.6 * np.minimum(1, u / 0.04)
    raise ValueError(kind)


def murmur_seg(lo, hi, kind, amp, start, end):
    def f(buf, t0, t2, cyc):
        a = t0 + start(t0, t2, cyc); b = t0 + end(t0, t2, cyc)
        n = int((b - a) * SR)
        add(buf, amp * env_shape(n, kind) * bandnoise(n, lo, hi), a)
    return f


def save(name, y):
    y = y / (np.abs(y).max() + 1e-9) * 0.89
    fade = int(0.05 * SR); y[:fade] *= np.linspace(0, 1, fade); y[-fade:] *= np.linspace(1, 0, fade)
    pcm = (y * 32767).astype(np.int16)
    with wave.open(f'{out}/{name}.wav', 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    print(name, round(len(y) / SR, 1), 's')


# --- heart ---
# Aortic stenosis: harsh crescendo-decrescendo systolic murmur, soft single-ish S2
heart('aortic-stenosis', hr=70, s2=0.45, single_s2=True,
      murmur=murmur_seg(90, 600, 'diamond', 0.55, lambda t0, t2, c: 0.07, lambda t0, t2, c: t2 - t0 - 0.02))
# Hypertrophic cardiomyopathy: crescendo-decrescendo systolic murmur at the left sternal border, normal S2
heart('hcm-murmur', hr=78, s2=0.7,
      murmur=murmur_seg(80, 450, 'diamond', 0.45, lambda t0, t2, c: 0.08, lambda t0, t2, c: t2 - t0 - 0.03))
# Aortic regurgitation: high-pitched blowing early diastolic decrescendo murmur
heart('aortic-regurgitation', hr=72, s2=0.8,
      murmur=murmur_seg(250, 900, 'decrescendo', 0.4, lambda t0, t2, c: t2 - t0 + 0.02, lambda t0, t2, c: t2 - t0 + 0.42))
# Tricuspid regurgitation: holosystolic blowing murmur from S1 to S2
heart('holosystolic-murmur', hr=96, systole=0.29, s2=0.6,
      murmur=murmur_seg(150, 650, 'plateau', 0.35, lambda t0, t2, c: 0.04, lambda t0, t2, c: t2 - t0 + 0.01))
# Tetralogy of Fallot: harsh systolic ejection murmur, single S2
heart('tetralogy-murmur', hr=110, systole=0.25, s2=0.7, single_s2=True,
      murmur=murmur_seg(100, 650, 'diamond', 0.6, lambda t0, t2, c: 0.05, lambda t0, t2, c: t2 - t0 - 0.03))


def pda(buf, t0, t2, cyc):
    """Continuous machinery murmur: rises through systole, peaks at S2, fades in diastole."""
    n = int(cyc * SR); u = np.arange(n) / SR
    peak = t2 - t0
    e = np.where(u < peak, 0.35 + 0.65 * (u / peak) ** 1.5, np.exp(-(u - peak) * 3.2))
    rough = 1 + 0.35 * np.sin(2 * np.pi * 28 * u) * rng.uniform(0.6, 1, n)   # machinery-like grind
    add(buf, 0.45 * e * rough * bandnoise(n, 120, 600), t0)
heart('pda-continuous', beats=9, hr=120, systole=0.24, s2=0.7, murmur=pda)
# Third heart sound (S3) gallop in heart failure
heart('s3-gallop', hr=92, systole=0.28, s3=0.85)


# --- lungs ---
def breaths(name, n_breaths=3, insp=1.3, exp=2.0, pause=0.4, extra=None, loud=0.5):
    cyc = insp + exp + pause
    n = int(SR * (n_breaths * cyc + 0.6)); buf = np.zeros(n)
    for b in range(n_breaths):
        t0 = 0.3 + b * cyc
        ni, ne = int(insp * SR), int(exp * SR)
        add(buf, loud * np.sin(np.linspace(0, np.pi, ni)) ** 1.5 * bandnoise(ni, 100, 700), t0)
        add(buf, 0.6 * loud * np.sin(np.linspace(0, np.pi, ne)) ** 2 * (1 - np.linspace(0, 0.6, ne)) * bandnoise(ne, 100, 500), t0 + insp)
        if extra:
            extra(buf, t0, insp, exp)
    buf += 0.01 * bandnoise(n, 50, 1500)
    save(name, buf)


def tone(f, dur, amp, vib=0.0):
    t = np.arange(int(dur * SR)) / SR
    ph = 2 * np.pi * np.cumsum(f * (1 + vib * np.sin(2 * np.pi * 5 * t))) / SR
    y = np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)
    e = np.minimum(1, np.minimum(t / 0.12, (t[-1] - t) / 0.2))
    return amp * e * y


def wheezes(buf, t0, insp, exp):
    for f, a, s, d in [(420, 0.22, 0.15, 1.6), (560, 0.16, 0.35, 1.3), (690, 0.12, 0.25, 1.5)]:
        add(buf, tone(f * rng.uniform(0.95, 1.05), d, a, 0.01), t0 + insp + s)
breaths('wheezes', insp=1.1, exp=2.4, extra=wheezes)


def crackle(width_ms, amp):
    """One crackle: a short sharp deflection followed by a few damped wiggles."""
    n = int(width_ms / 1000 * SR * 4); t = np.arange(n) / SR
    f = 1000 / (width_ms * 2)
    return amp * np.sin(2 * np.pi * f * t) * np.exp(-t * f * 2.2)


def fine_crackles(buf, t0, insp, exp):
    for _ in range(rng.integers(14, 20)):   # late inspiration, like Velcro
        add(buf, crackle(rng.uniform(0.8, 1.6), rng.uniform(0.35, 0.6)), t0 + insp * rng.uniform(0.5, 0.98))
breaths('fine-crackles', loud=0.35, extra=fine_crackles)


def coarse_crackles(buf, t0, insp, exp):
    for _ in range(rng.integers(7, 11)):    # early inspiration and in expiration, lower pitched
        add(buf, crackle(rng.uniform(4, 7), rng.uniform(0.4, 0.7)), t0 + insp * rng.uniform(0.05, 0.6))
    for _ in range(rng.integers(3, 6)):
        add(buf, crackle(rng.uniform(4, 7), rng.uniform(0.3, 0.5)), t0 + insp + exp * rng.uniform(0.05, 0.5))
breaths('coarse-crackles', insp=1.0, exp=1.4, pause=0.2, n_breaths=4, extra=coarse_crackles)


def stridor(buf, t0, insp, exp):
    add(buf, tone(780 * rng.uniform(0.97, 1.03), insp * 0.85, 0.45, 0.004), t0 + insp * 0.08)  # loud, single pitch, inspiratory
    wheezes(buf, t0, insp, exp * 0.8)
breaths('stridor-wheeze', insp=0.9, exp=1.3, pause=0.15, n_breaths=4, extra=stridor)


def rub(buf, t0, t2, cyc):
    """Pericardial friction rub: three scratchy squeaks per beat (atrial systole, ventricular systole, early diastole)."""
    for at, d, a in [(-0.10, 0.07, 0.45), (0.06, 0.12, 0.6), (t2 - t0 + 0.08, 0.09, 0.45)]:
        n = int(d * SR); e = np.sin(np.linspace(0, np.pi, n))
        grain = (rng.random(n) < 0.08) * rng.standard_normal(n) * 3
        add(buf, a * e * (0.6 * bandnoise(n, 300, 1400) + 0.4 * grain), t0 + at)
heart('friction-rub', hr=96, systole=0.29, murmur=rub)
