"""Builds timeline.json from the voice lines: global start time of every line and the on-screen caption words with their times.
Usage: python prep.py <project dir>   (reads lines.json, voice/dur.json, voice/words.json, caps.json)"""
import json, sys, re, os
P = sys.argv[1]
L = json.load(open(f'{P}/lines.json')); D = json.load(open(f'{P}/voice/dur.json')); W = json.load(open(f'{P}/voice/words.json'))
C = json.load(open(f'{P}/caps.json'))          # {lead, gap, gaps:{id:sec}, tail, mode:'word'|'chunk', caps:{id:"display text with *gold* and !red!"}}
t = C.get('lead', 0.4); out = []
for l in L:
    i = l['id']; dur = D[i]; ww = W.get(i, [])
    disp = C['caps'].get(i, l['text']).split()
    # whisper char map → time
    spans = []; pos = 0
    for w, a, b in ww:
        n = max(1, len(re.sub(r'\W', '', w))); spans.append((pos, pos + n, max(0, a), max(a, b))); pos += n
    tot = max(pos, 1)
    def at(f):
        c = f * tot
        for a, b, ta, tb in spans:
            if c <= b: return ta + (tb - ta) * max(0, min(1, (c - a) / max(1, b - a)))
        return spans[-1][3] if spans else f * dur
    lens = [max(1, len(re.sub(r'[\W_]', '', x))) for x in disp]; dt = sum(lens); acc = 0; words = []
    for x, n in zip(disp, lens):
        st = 'w'
        if x.startswith('*'): st = 'g'
        if x.startswith('!'): st = 'r'
        words.append({'w': x.strip('*!'), 's': st, 't': round(t + (0 if acc == 0 else at(acc / dt)), 3)}); acc += n
    out.append({'id': i, 't0': round(t, 3), 'dur': dur, 'text': l['text'], 'words': words})
    t += dur + C.get('gaps', {}).get(i, C.get('gap', 0.2))
json.dump({'dur': round(t + C.get('tail', 0), 3), 'speech_end': round(t, 3), 'lines': out}, open(f'{P}/timeline.json', 'w'), indent=1)
print('DUR', round(t + C.get('tail', 0), 2))
