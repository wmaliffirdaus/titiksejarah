# strip.sh <out.jpg> ids...
cd /home/user/titiksejarah; O=$1; shift; D=$(mktemp -d); 
for id in "$@"; do f=$(sed -n "s/^\/\/ file: '\(.*\)'/\1/p" episodes/ep$id.js); d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 output/$f.mp4); ffmpeg -loglevel error -y -i output/$f.mp4 -vf "fps=12/$d,scale=150:-1,tile=12x1" -frames:v 1 $D/$id.jpg; done
python3 - $O $D "$@" <<'P'
import sys
from PIL import Image
o,d,*ids=sys.argv[1:]
im=[Image.open(f'{d}/{i}.jpg') for i in ids]
O=Image.new('RGB',(max(i.width for i in im),sum(i.height for i in im)));y=0
for i in im:O.paste(i,(0,y));y+=i.height
O.save(o)
P
