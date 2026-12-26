import sys,json,collections,numpy as np,soundfile as sf,soxr
sys.path.insert(0,'/home/user/titiksejarah/engine'); import audio
SR=audio.SR
def loud(x):
    k=int(.05*SR); x=np.pad(x,(0,max(0,k-len(x)))); e=np.convolve(x**2,np.ones(k)/k,'valid'); return np.sqrt(e.max())
old={k:audio.sfx(k) for k in ['stamp','page','paper','pencil','scribble','tick','pop','whoosh','swish']}
src=dict(stamp='stamp',page='page',paper='paper',pencil='pencil',scribble='pencil',tick='tick',pop='pop',whoosh='whoosh',swish='whoosh')
maxd=dict(scribble=.5,pencil=.8,tick=.2,pop=.2)
new={}
for k,f in src.items():
    x,r=sf.read(f'new/{f}.wav',always_2d=True); x=soxr.resample(x.mean(1),r,SR)
    if k in maxd:
        n=int(maxd[k]*SR); x=x[:n].copy(); q=int(.04*SR); x[-q:]*=np.linspace(1,0,q)
    new[k]=x*loud(old[k])/loud(x)
    sf.write(f'old/{k}.wav',old[k],SR); sf.write(f'new/lv_{k}.wav',new[k],SR)
job=json.load(open('/home/user/titiksejarah/build/epB10v2/audio.json')); a,b=float(sys.argv[1]),float(sys.argv[2])
j=dict(job,duration=b-a,narration=[dict(c,t=c['t']-a) for c in job['narration'] if a<=c['t']<b-1],events=[dict(e,t=e['t']-a) for e in job['events'] if a<=e['t']<b],musicSegments=[dict(job['musicSegments'][0],t0=0,t1=b-a)])
print(collections.Counter(e['sfx'] for e in j['events']))
orig=audio.sfx
for tag,fn in (('A',orig),('B',lambda k: new[k] if k in new else orig(k))):
    audio.sfx=fn; j['out']=f'{sys.argv[3]}_{tag}.wav'; json.dump(j,open('job.json','w')); sys.argv[1]='job.json'; audio.main()
