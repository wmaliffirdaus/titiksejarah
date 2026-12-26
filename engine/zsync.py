"""After scheduling: python3 engine/zsync.py
Reads Zernio's replies from this session's transcript, checks each Form 5 post against plan/t5_progress.json and plan/t5_captions.json
(time, caption, hashtags, video, cover, own-product label), marks correct ones done in the tracker and rewrites docs/t5/BabNN_Thumbnail_Caption.md."""
import json, glob, os, re, datetime as dt, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); sys.path.insert(0, 'plan')
import t5_track as K
TAGS = '#TitikSejarah #SejarahSPM #SPM2027 #SejarahTingkatan5'
C = json.load(open('plan/t5_captions.json')); P = K.load(); X = {}
T = max(glob.glob(os.path.expanduser('~/.claude/projects/-home-user-titiksejarah/*.jsonl')), key=os.path.getmtime)
def walk(o):
    if isinstance(o, dict):
        for v in o.values(): yield from walk(v)
    elif isinstance(o, list):
        for v in o: yield from walk(v)
    elif isinstance(o, str) and '"externalId' in o and 'accountId' in o: yield o
for line in open(T, errors='ignore'):
    if 'externalId' not in line: continue
    for s in walk(json.loads(line)):
        try:
            d = json.loads(s); d = json.loads(d['result']) if isinstance(d.get('result'), str) else d.get('result', d)
            p = d.get('post', d)
            if str(p.get('externalId', '')).startswith('tt-'): X[p['externalId'][3:]] = p
        except Exception: pass
def fil(i):
    m = re.search(r"file: '([^']*)'", open(f'episodes/ep{i}.js').read()); return m[1]
bad = 0
for i, p in X.items():
    if i not in P: print(i, 'not in plan'); continue
    e = []; q = P[i]; t = p['platforms'][0]; s = t['platformSpecificData'].get('tiktokSettings') or t['platformSpecificData']
    want = (dt.datetime.fromisoformat(f"{q['date']}T{q['time']}") - dt.timedelta(hours=8)).strftime('%Y-%m-%dT%H:%M:00.000Z')
    if p['scheduledFor'] != want: e.append(f"time {p['scheduledFor']} != {want}")
    if p['content'].strip() != C[i].strip() + '\n\n' + TAGS: e.append('caption')
    n = [fil(i), i]
    if not re.search(r'_(%s)(_v\d+)?\.mp4$' % '|'.join(map(re.escape, n)), p['mediaItems'][0]['url']): e.append('video ' + p['mediaItems'][0]['url'])
    if not re.search(r'_(%s)(_v\d+)?(_cover)?\.jpg$' % '|'.join(map(re.escape, n)), s.get('videoCoverImageUrl', '')): e.append('cover')
    if s.get('commercialContentType') != 'brand_organic': e.append('label')
    if p['status'] not in ('scheduled', 'published'): e.append(p['status'])
    if e: bad += 1; print('BAD', i, e); continue
    for k in K.STEPS: q['steps'][k] = 'done'
    q['zernio'] = p['_id']
K.save(P); K.report(P)
B = {}
for i, q in P.items():
    if q['steps']['scheduled'] == 'done' and i in C:
        b = 'Extras' if i == 't5_trailer' or i[0] == 'r' else ('Kertas' if i[0] == 'k' else 'Bab' + i.split('_')[1]); B.setdefault(b, []).append((q['date'], q['time'], i, q))
for b, v in B.items():
    L = [f'# {b} – thumbnail dan kapsyen (TikTok, automatik melalui Zernio)', '', 'Ditulis oleh `engine/zsync.py`. Masa = waktu Malaysia.', '']
    for d, t, i, q in sorted(v):
        f = fil(i); L += [f"## {q['title'].replace('#', 'Siri ')}", '', f"- Tarikh: {d}, {t}", f'- Video: `output/{f}.mp4`', f'- Thumbnail: `output/covers/{f}_cover.jpg`', f"- Zernio: `{q['zernio']}`", '', C[i], '', TAGS, '']
    open(f'docs/t5/{b}_Thumbnail_Caption.md', 'w').write('\n'.join(L))
print(len(X), 'replies,', bad, 'bad,', sum(q['steps']['scheduled'] == 'done' for q in P.values()), 'of', len(P), 'scheduled')
