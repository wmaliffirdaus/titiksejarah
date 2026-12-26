# What to post: python3 engine/zcard.py <id>...  -> date (UTC), caption and media URLs from build/zup.json, plan/t5_progress.json, plan/t5_captions.json
import json,sys
Z=json.load(open('build/zup.json'));P=json.load(open('plan/t5_progress.json'));C=json.load(open('plan/t5_captions.json'))
R=P if isinstance(P,list) else P.get('items',P)
R={r['id']:r for r in R} if isinstance(R,list) else R
import os,re
Y=json.load(open('youtube/t5.json')) if os.path.exists('youtube/t5.json') else {}
def yt(i):
    o=Y[i];m={'type':'video','url':Z[i+'.mp4'],'thumbnail':Z[i+'.jpg']}
    if o['kind']=='long': m['subtitles']=[{'url':Z[i+'.srt'],'language':'ms','name':'Bahasa Melayu'}]
    return {'content':o['desc'],'media_items':[m],'platforms':[{'platform':'youtube','accountId':'6b2f4d544587157f540ae201','platformSpecificData':{'title':o['title'],'visibility':'public','madeForKids':False,'categoryId':'27','playlistId':'PLHTfnH_aYpOk' if o['kind']=='long' else 'PLErsscrGY_cQ','defaultLanguage':'ms','defaultAudioLanguage':'ms'}}],'tags':o['tags'],'scheduled_for':o['when'],'timezone':'UTC','external_id':'yt-'+i}
for i in sys.argv[1:]:
    if i in Y: print(json.dumps(yt(i),ensure_ascii=False)); continue
    r=R[i];print('##',i,{k:r[k] for k in r if k in('date','time','utc','when')});print(C.get(i,'NO CAPTION'));print(Z.get(i+'.mp4'),Z.get(i+'.jpg'))
