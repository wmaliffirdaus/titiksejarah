#!/usr/bin/env python3
"""Repurpose finished episodes for YouTube. No TTS, no credits: cuts scenes out of the final MP4s using build/ep<id>/timeline.json.

python3 engine/yt.py short <id> [...]   build Shorts listed in youtube/shorts.json -> output/youtube/shorts/<id>.mp4 + .srt
python3 engine/yt.py check              every source MP4 must match its timeline (run before cutting)
Timelines missing? TS_TTS=eleven node engine/build.mjs <ep> --docs  (uses the voice cache).
"""
import json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
SK = 0.55            # skip the page transition when a cut does not start at the first scene
END = 'output/_yt_endcard.mp4'

def sh(*a): return subprocess.run(a, check=True, capture_output=True, text=True).stdout
def dur(f): return float(sh('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f))
def tl(ep): return json.load(open(f'build/ep{ep}/timeline.json'))
def src(ep):
    js = open(f'episodes/ep{ep}.js').read()
    m = re.search(r"file: '([^']+)'", js)
    if m: return f'output/{m[1]}.mp4'
    s, p = re.match(r'lk1_s(\d+)_p(\d)', ep).groups()
    return next('output/' + f for f in sorted(os.listdir('output')) if re.match(rf'LK1_Set{s}_(Episod|Bahagian){p}_.*mp4$', f))
def plain(t): return re.sub(r'\*\*|~~', '', t)

def cuts(segs):
    """[{ep, scenes:[..], until?: 'text'}] -> [(file, t0, t1, subs)]; `until` stops just before the line starting with that text."""
    out = []
    for g in segs:
        if 'file' in g:   # {file, from, to}: an old episode without a timeline; subtitles come from output/subtitles
            out.append((f"output/{g['file']}.mp4", g['from'], g['to'], [x for x in srt(g['file']) if g['from'] - 0.3 <= x['start'] < g['to'] - 0.05])); continue
        t = tl(g['ep']); sc = t['scenes']; ids = [s['id'] for s in sc]; want = ids[:-1] if g['scenes'] == '*' else g['scenes']
        run = []
        for i in [ids.index(x) for x in want]:
            if run and i == run[-1][-1] + 1: run[-1].append(i)
            else: run.append([i])
        for r in run:
            a = sc[r[0]]['start'] + (SK if r[0] else 0); b = sc[r[-1]]['end']
            if g.get('until') and r is run[-1]:
                b = next(s['start'] for s in t['subs'] if a < s['start'] < b and plain(s['text']).startswith(g['until'])) - 0.12
            subs = [s for s in t['subs'] if a - 0.3 <= s['start'] < b - 0.05]
            if g.get('stop') and r is run[-1]:   # stop: [seconds, 'text']  cut in a pause inside the last line, before that text
                b, w = g['stop']; subs = subs[:-1] + [{**subs[-1], 'end': b, 'text': plain(subs[-1]['text']).split(w)[0].strip()}]
            fx = ''
            if g.get('hide') and r is run[-1]:   # hide: [x, y, w, h, dy]  cover outdated text in the last scene with the empty paper dy pixels lower
                x, y, w, h, dy = g['hide']; fx = f"split[p][q];[q]crop={w}:{h}:{x}:{y + dy}[q];[p][q]overlay={x}:{y}:enable='gte(t,{sc[r[-1]]['start'] - a + SK:.2f})',"
            out.append((src(g['ep']), a, b, subs, fx))
    return out

def srt(name):
    n = lambda v: sum(float(a) * b for a, b in zip(v.replace(',', '.').split(':'), (3600, 60, 1)))
    return [{'start': n(a), 'end': n(b), 'text': c.replace('\n', ' ')} for a, b, c in re.findall(r'([\d:,]+) --> ([\d:,]+)\n(.+?)(?:\n\n|\Z)', open(f'output/subtitles/{name}.srt').read(), re.S)]

def ts(x): h = int(x // 3600); m = int(x % 3600 // 60); return f'{h:02}:{m:02}:{int(x % 60):02},{int(x * 1000 % 1000):03}'

def join(parts, out, crf='19', extra='', cover=None):
    a, f, n, t, srt = [], '', len(parts), 0, []
    for i, (file, t0, t1, subs, *fx) in enumerate(parts):
        d = t1 - t0; fx = fx[0] if fx else ''; a += ['-ss', f'{t0:.3f}', '-t', f'{d:.3f}', '-i', file]
        f += (f'[{i}:v]setpts=PTS-STARTPTS,fps=30,scale=1080:1920,setsar=1,{fx}format=yuv420p[v{i}];'
              f'[{i}:a]aresample=44100,asetpts=PTS-STARTPTS,afade=t=in:d=0.10,afade=t=out:st={d - 0.18:.3f}:d=0.18,apad,atrim=0:{d:.3f}[a{i}];')
        for s in subs: srt.append((max(t, t + s['start'] - t0), min(t + d, t + s['end'] - t0), plain(s['text'])))
        t += d
    f += ''.join(f'[v{i}][a{i}]' for i in range(n)) + f'concat=n={n}:v=1:a=1[v][a]'
    if cover:   # cover: [jpg, seconds]  a complete first frame when the old episode opens on empty paper
        a += ['-loop', '1', '-t', str(cover[1]), '-i', cover[0]]; f = f[:-6] + f"[v0_][a];[{n}:v]scale=1080:1920,fps=30,setsar=1,format=yuv420p[cv];[v0_][cv]overlay=enable='lt(t,{cover[1]})':eof_action=pass[v]"
    f += extra
    sh('ffmpeg', '-y', '-v', 'error', *a, '-filter_complex', f, '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', crf,
       '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out)
    open(out[:-4] + '.srt', 'w').write('\n'.join(f'{i + 1}\n{ts(x)} --> {ts(y)}\n{z}\n' for i, (x, y, z) in enumerate(srt)))
    return t

def short(s):
    p = cuts(s['segs']) + [(END, 0, dur(END), [])]
    out = f"output/youtube/shorts/{s['id']}.mp4"; join(p, out, cover=[out[:-4] + '.jpg', s['open']] if s.get('open') else None); d = dur(out)
    txt = open(out[:-4] + '.srt').read()
    bad = re.findall(r'(?i)tiktok|follow|profil|\bRM ?\d|\bPM di|esok|episod seterusnya', txt)
    return f"{s['id']:<28}{d:6.1f}s {'OK' if d < 175 else 'TOO LONG'} {('CHECK WORDS ' + str(set(bad))) if bad else ''}"

if __name__ == '__main__':
    cmd, ids = sys.argv[1], sys.argv[2:]
    if cmd == 'check':
        bad = 0
        for e in sorted(os.listdir('build')):
            if e.startswith('ep') and os.path.exists(f'build/{e}/timeline.json') and e != 'epyt_end':
                f = src(e[2:])
                if not os.path.exists(f) or 'PENUH' in f: continue   # full chapters are not cut into Shorts
                x = dur(f) - tl(e[2:])['duration']
                if abs(x) > 0.1: bad += 1; print('MISMATCH', e, f, round(x, 2))
        print('mismatches:', bad)
    if cmd == 'short':
        S = {s['id']: s for s in json.load(open('youtube/shorts.json'))}
        with ThreadPoolExecutor(2) as ex:
            for r in ex.map(lambda i: short(S[i]), ids or S): print(r, flush=True)
