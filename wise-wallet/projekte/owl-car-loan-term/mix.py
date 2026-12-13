"""Musik, Geräusche und Stimme für ein Wise-Wallet-Eulen-Short → out/mix.wav (48 kHz Stereo).
Run with the library's Python:  $LIB/.venv/bin/python mix.py"""
import json, os, sys
import numpy as np, soundfile as sf, soxr
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.environ.get('LIB', os.path.join(HERE, '../../werkzeuge/lib'))
sys.path.insert(0, f'{LIB}/core/audio')
from sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, whoosh, thump, compress

TL = json.load(open(f'{HERE}/timeline.json')); EVJ = json.load(open(f'{HERE}/events.json'))
DUR = TL['dur']; N = int(DUR * SR) + SR
LN = {l['id']: l for l in TL['lines']}
def T(i): return LN[i]['t0']
def E(i): return LN[i]['t0'] + LN[i]['dur']
rng = np.random.default_rng(11)

def st(n=N): return np.zeros((n, 2), np.float32)
def put(buf, x, at, g=1.0, pan=0.0):
    i = int(at * SR); x = np.asarray(x, np.float32)
    if i >= len(buf): return
    if i < 0: x = x[-i:]; i = 0
    x = x[:len(buf) - i]; l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[i:i + len(x), 0] += x * g * l * 1.414; buf[i:i + len(x), 1] += x * g * r * 1.414
def mtof(m): return 440 * 2 ** ((m - 69) / 12)

# ---------------- music: bouncy pizzicato + marimba, 104 bpm, F major ----------------
BPM = 104; B = 60 / BPM; BAR = 4 * B
mus = st()
def pluck(m, v=.2, d=.6):   # Karplus-Strong-ish pizzicato
    f = mtof(m); n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n): out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .996
    return out * v
def marimba(m, v=.15):
    d = .7; tt = t_(d); f = mtof(m)
    return (np.sin(2 * np.pi * f * tt) * env_exp(d, .18) + .3 * np.sin(2 * np.pi * f * 4 * tt) * env_exp(d, .03)) * v
def bass(m, d, v=.3):
    tt = t_(d); ph = 2 * np.pi * mtof(m) * tt
    return (np.sin(ph) + .35 * np.sin(2 * ph) + .12 * np.sin(3 * ph)) * np.minimum(1, tt / .005) * np.exp(-tt / .25) * v
def tick(v=.08): d = .04; return bp(noise(d), 4000, 9000) * env_exp(d, .008) * v
cache = {}
def P(m, v):
    if m not in cache: cache[m] = pluck(m, 1)
    return cache[m] * v
prog = [(53, [0, 4, 7]), (50, [0, 3, 7]), (58, [0, 4, 7]), (60, [0, 4, 7])]   # F Dm Bb C
melody = [12, 16, 19, 16, 14, 12, 7, 9]
MINOR = json.load(open(f'{HERE}/caps.json')).get('minor')   # z. B. ["l06", "l07"]: Moll-Abschnitt
sad0, sad1 = (T(MINOR[0]), T(MINOR[1]) - .1) if MINOR else (-10, -10)
bar = 0; t0 = 0.0
while t0 < DUR - 1.2:
    root, ch = prog[bar % 4]; sad = sad0 - .1 <= t0 < sad1
    if sad:   # minor, slower feel: only marimba on beats 1 and 3
        for s, k in [(0, 0), (2, 1)]: put(mus, marimba(root - 1 + ch[k] + 12, .1), t0 + s * B)
        put(mus, bass(root - 25, B * 2, .22), t0)
    else:
        for s in range(4):
            put(mus, bass(root - 24 + (7 if s == 2 else 0), B * .9, .26), t0 + s * B)
            for j, k in enumerate(ch): put(mus, P(root + k, .045), t0 + s * B + B / 2 + j * .008, pan=(j - 1) * .4)
            put(mus, tick(.06), t0 + s * B + B / 2, pan=.3)
        if bar % 2 == 0:
            for i, iv in enumerate(melody): put(mus, marimba(root + iv, .09), t0 + i * B / 2, pan=-.2)
    bar += 1; t0 += BAR
# final cadence
for m in [65, 69, 72, 77]: put(mus, marimba(m, .14), DUR - 1.6 + (m - 65) * .015)

# ---------------- foley ----------------
fx = st()
def blip(f0, f1, d=.12, v=.3):
    tt = t_(d); f = np.linspace(f0, f1, len(tt)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env_exp(d, d / 3) * v
def clink(v=.3):
    d = .4; tt = t_(d); f = 2400 + rng.random() * 800
    return sum(a * np.sin(2 * np.pi * f * r * tt) * env_exp(d, tau) for r, a, tau in [(1, 1, .09), (2.7, .5, .05), (5.2, .3, .02)]) * v
def scribble(d=.35, v=.12):
    tt = t_(d); return bp(noise(d), 2500, 7000) * (.5 + .5 * np.sign(np.sin(2 * np.pi * 14 * tt))) * np.sin(np.pi * tt / d) * v
def paper(v=.2): d = .3; return bp(noise(d), 800, 5000) * env_exp(d, .07) * v
for e in EVJ['ev']:
    t, ty = e['t'], e['type']
    if ty == 'cut': put(fx, blip(900, 1400, .06, .08), t)
    elif ty == 'shine': [put(fx, marimba(96 + k, .08), t + k * .04) for k in (0, 4, 7)]
    elif ty == 'tap': put(fx, thump(.25, 300), t)
    elif ty == 'beep': put(fx, np.sin(2 * np.pi * 1800 * t_(.16)) * np.minimum(1, (.16 - t_(.16)) / .02) * .18, t)
    elif ty == 'beep_s': put(fx, np.sin(2 * np.pi * 1800 * t_(.08)) * .12, t)
    elif ty == 'swoosh': put(fx, whoosh(.35, .18), t)
    elif ty == 'pop': put(fx, blip(300, 900, .1, .3), t)
    elif ty == 'clink': put(fx, clink(.25), t, pan=rng.uniform(-.4, .4))
    elif ty == 'scribble': put(fx, scribble(), t)
    elif ty == 'twinkle': put(fx, marimba(100 + rng.integers(0, 5), .05), t)
    elif ty == 'paper': put(fx, paper(), t)
    elif ty == 'ticks':
        n = 19
        for i in range(n): put(fx, blip(1200, 1100, .05, .12), t + i * e['dur'] / n)
    elif ty == 'coins':
        for i in range(int(e['dur'] / .07)): put(fx, clink(.12), t + i * .07 + rng.random() * .03, pan=rng.uniform(-.5, .5))
    elif ty == 'sad': put(fx, blip(500, 260, .7, .18), t)
    elif ty == 'stamp': put(fx, thump(.7, 80), t); put(fx, paper(.15), t)
    elif ty == 'wake': put(fx, blip(400, 1200, .25, .25), t)
    elif ty == 'hmm': put(fx, blip(600, 450, .3, .15), t)
    elif ty == 'roll': d = e['dur']; tt = t_(d); put(fx, lp(noise(d), 500) * np.minimum(1, tt / .3) * (.15 + .25 * tt / d), t)
    elif ty == 'bang': put(fx, thump(.9, 55), t); put(fx, lp(noise(.5), 1500) * env_exp(.5, .12) * .5, t)
    elif ty == 'ding': put(fx, marimba(84, .2), t); put(fx, marimba(91, .15), t + .08)

# ---------------- voice ----------------
vo = st()
for l in TL['lines']:
    y, sr = sf.read(f"{HERE}/voice/{l['id']}.wav", dtype='float32')
    if y.ndim > 1: y = y.mean(1)
    y = soxr.resample(y, sr, SR); y = hp(y, 80); y = compress(y, .2, 3.0)
    put(vo, norm(y, .8), l['t0'])
venv = np.abs(vo[:, 0]); k = int(.08 * SR); venv = np.convolve(venv, np.ones(k) / k, 'same')
duck = 1 - .4 * np.clip(venv / .05, 0, 1)
out = vo + mus * duck[:, None] * .38 + fx * .7
out = out[:int(DUR * SR)]
fo = int(.4 * SR); out[-fo:] *= np.linspace(1, 0, fo)[:, None]
out /= max(1e-6, np.abs(out).max()) / .9
os.makedirs(f'{HERE}/out', exist_ok=True)
sf.write(f'{HERE}/out/mix.wav', out, SR, subtype='PCM_24')
rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
print('mix', DUR, 'voice rms', round(rms(vo), 1), 'music rms', round(rms(mus * .38), 1))
