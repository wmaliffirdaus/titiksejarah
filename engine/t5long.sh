#!/bin/bash
# Check one finished full-chapter video: bash engine/t5long.sh <chapter> <sheet.jpg>
cd "$(dirname "$0")/.."
F=output/T5_Bab$1_PENUH_16x9.mp4
ffprobe -v error -select_streams v:0 -show_entries stream=width,height:format=duration,size -of csv=p=0 "$F"
ls -la output/subtitles/T5_Bab$1_PENUH_16x9.srt output/covers/T5_Bab$1_PENUH_16x9_thumbnail.jpg
ffmpeg -hide_banner -nostats -i "$F" -vn -af ebur128=peak=true -f null - 2>&1 | tail -14 | grep -E "I:|Peak:"
python3 engine/empty_check.py "$F" | tail -8
ffmpeg -v error -y -i "$F" -vf "fps=1/15,scale=400:-1,tile=7x9" -frames:v 1 -update 1 "$2"
node engine/t5check.mjs T5B$1 | grep -v ^ok
# Refresh minutes and chapter times from the real timeline (before this they are estimates), then show them
node engine/ytmeta.mjs T5B$1 | sed -n '1,16p'
# Contact sheet of the moments empty_check flagged, to look at by eye
python3 - "$F" "${2%.*}_e.png" <<'P'
import subprocess,sys,re
from PIL import Image
f,o=sys.argv[1:]
r=subprocess.run(['python3','engine/empty_check.py',f],capture_output=True,text=True).stdout
ts=[float(x)+1 for x in re.findall(r'\(([\d.]+)\) for',r)][:12]
ims=[]
for t in ts:
    p=subprocess.run(['ffmpeg','-v','error','-ss',str(t),'-i',f,'-frames:v','1','-vf','scale=640:360','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    ims.append(Image.frombytes('RGB',(640,360),p))
s=Image.new('RGB',(1920,360*max(1,-(-len(ims)//3))))
for k,i in enumerate(ims): s.paste(i,(k%3*640,k//3*360))
s.save(o)
P
