import json, os, sys
from PIL import Image, ImageDraw, ImageFont
D=os.path.dirname(os.path.abspath(__file__)); ok=json.load(open(D+"/visuals_ok.json"))
os.makedirs("/tmp/folhas",exist_ok=True)
fn=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",11)
from collections import defaultdict
g=defaultdict(list)
for x in ok: g[x[0]].append(x)
for sub,xs in g.items():
  for pg in range(0,len(xs),42):
    ch=xs[pg:pg+42]; C=7; R=(len(ch)+C-1)//C; W=170
    im=Image.new("RGB",(C*W,R*(W+16)),"#ccc"); d=ImageDraw.Draw(im)
    for i,x in enumerate(ch):
      p=D+"/cache/"+x[6].replace("/","_")
      try: t=Image.open(p).convert("RGBA")
      except Exception as e: continue
      t.thumbnail((W-6,W-6)); bg=Image.new("RGBA",t.size,"white"); bg.alpha_composite(t)
      cx,cy=(i%C)*W,(i//C)*(W+16); im.paste(bg.convert("RGB"),(cx+3,cy+3))
      d.text((cx+2,cy+W),f"{pg+i}:{x[3]}"[:26],fill="black",font=fn)
    im.save(f"/tmp/folhas/{sub}_{pg//42}.jpg",quality=80)
print(sorted(os.listdir("/tmp/folhas")))
