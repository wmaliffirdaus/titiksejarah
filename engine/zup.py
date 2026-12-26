"""Upload every file whose Zernio upload link is in this session's transcript: python3 engine/zup.py
Local file is found by name (output/<name>.mp4, output/covers/<name>.jpg) or by episode id (<id>.mp4 / <id>.jpg).
Writes build/zup.json {name: publicUrl}. Already uploaded names are skipped. Prints name -> url tail."""
import json, glob, re, os, time, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
T = max(glob.glob(os.path.expanduser('~/.claude/projects/-home-user-titiksejarah/*.jsonl')), key=os.path.getmtime)
S = open(T, errors='ignore').read().replace('\\', '')
D = json.load(open('build/zup.json')) if os.path.exists('build/zup.json') else {}
def local(n):
    b, e = os.path.splitext(n)
    for p in ([f'output/{n}'] if e == '.mp4' else [f'output/covers/{n}']):
        if os.path.exists(p): return p
    f = f'episodes/ep{b}.js'
    if os.path.exists(f):
        m = re.search(r"file: '([^']*)'", open(f).read())
        if m and e == '.srt': return f'output/subtitles/{m[1]}.srt'
        if m and '16x9' in m[1] and e == '.jpg': return f'output/covers/{m[1]}_thumbnail.jpg'
        if m: return f'output/{m[1]}.mp4' if e == '.mp4' else f'output/covers/{m[1]}_cover.jpg'
J = {}
for m in re.finditer(r'"uploadUrl":"(https://[^"]+)","publicUrl":"(https://media\.zernio\.com/temp/\d+_[0-9a-f]+_([^"]+))"', S):
    if time.time() * 1000 - int(re.search(r'/temp/(\d+)_', m[2])[1]) < 3.5e6: J[m[3]] = (m[1].replace('u0026', '&') if '\\u0026' in m[1] else m[1], m[2])
def up(k):
    u, p = J[k]
    if D.get(k) == p: return
    f = local(k)
    if not f or not os.path.exists(f): return f'{k} NO FILE'
    ct = 'video/mp4' if k.endswith('.mp4') else 'application/x-subrip' if k.endswith('.srt') else 'image/jpeg'
    r = subprocess.run(['curl', '-s', '-o', '/dev/null', '-w', '%{http_code}', '-T', f, '-H', f'Content-Type: {ct}', u], capture_output=True, text=True).stdout
    if r != '200': return f'{k} FAILED {r}'
    D[k] = p; return f'{k} ok {os.path.getsize(f)}'
with ThreadPoolExecutor(4) as x:
    for r in x.map(up, J):
        if r: print(r)
json.dump(D, open('build/zup.json', 'w'), indent=1)
