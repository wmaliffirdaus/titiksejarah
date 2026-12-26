# What to post: python3 engine/zcard.py <id>...  -> date (UTC), caption and media URLs from build/zup.json, plan/t5_progress.json, plan/t5_captions.json
import json,sys
Z=json.load(open('build/zup.json'));P=json.load(open('plan/t5_progress.json'));C=json.load(open('plan/t5_captions.json'))
R=P if isinstance(P,list) else P.get('items',P)
R={r['id']:r for r in R} if isinstance(R,list) else R
for i in sys.argv[1:]:
    r=R[i];print('##',i,{k:r[k] for k in r if k in('date','time','utc','when')});print(C.get(i,'NO CAPTION'));print(Z.get(i+'.mp4'),Z.get(i+'.jpg'))
