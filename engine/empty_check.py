# near-empty picture area (between header and captions): streams small frames, low memory. usage: empty.py video | empty.py stills <id> <step>
import subprocess,sys,glob,re,numpy as np
W,H=192,108
def ink(f):
    f=f[14:88].astype(np.int16); bg=np.median(f.reshape(-1,3),axis=0); return float((np.abs(f-bg).max(-1)>36).mean())
if sys.argv[1]=='stills':
    from PIL import Image
    fs=sorted(glob.glob(f'/home/user/titiksejarah/build/stills/ep{sys.argv[2]}_*.jpg')); step=float(sys.argv[3]); T=[float(re.search(r'_([\d.]+)\.jpg',f)[1]) for f in fs]
    fs=[(t,f) for t,f in zip(T,fs) if abs(t/step-round(t/step))<1e-6]; fr=[ink(np.asarray(Image.open(f).convert('RGB').resize((W,H)))) for t,f in fs]; t0=fs[0][0]
else:
    step=.5; t0=0; p=subprocess.Popen(['ffmpeg','-v','error','-threads','2','-i',sys.argv[1],'-vf',f'fps=2,scale={W}:{H}:flags=area','-pix_fmt','rgb24','-f','rawvideo','-'],stdout=subprocess.PIPE); fr=[]
    while len(b:=p.stdout.read(W*H*3))==W*H*3: fr.append(ink(np.frombuffer(b,np.uint8).reshape(H,W,3)))
run=None
for i,x in enumerate([v<0.012 for v in fr]+[False]):
    if x and run is None: run=i
    if not x and run is not None:
        if (i-run)*step>=2: a=t0+run*step; print(f"{int(a//60)}:{a%60:04.1f} ({a:.1f}) for {(i-run)*step:.1f}s  ink {min(fr[run:i]):.4f}")
        run=None
print('checked',len(fr)*step,'s')
