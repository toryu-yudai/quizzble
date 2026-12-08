import json,urllib.request,urllib.parse,io,os
from PIL import Image,ImageDraw,ImageFont
UA={"User-Agent":"Quizzble/1.0"}
Q={"Toyota":"Toyota carlogo","Shell":"Shell logo pecten svg","Pepsi":"Pepsi globe logo svg","Starbucks":"Starbucks Coffee Logo 2011 svg","Lacoste":"Lacoste logo crocodile svg","Chevrolet":"Chevrolet bowtie emblem svg","Renault":"Renault logo diamond svg","Peugeot":"Peugeot lion logo svg","Mazda":"Mazda emblem svg","Subaru":"Subaru emblem svg","Hyundai":"Hyundai emblem svg","Xbox":"Xbox logo 2019 svg","TikTok":"TikTok icon svg","Discord":"Discord icon svg","Reddit":"Reddit icon svg","Airbnb":"Airbnb Belo svg","Mastercard":"Mastercard symbol svg","Puma":"Puma cat logo svg","Jordan":"Jumpman logo svg","Safari":"Safari browser logo svg","Honda":"Honda logo svg","Mitsubishi":"Mitsubishi three diamonds svg","Nintendo Switch":"Nintendo Switch logo svg icon","Ferrari":"Ferrari logo svg"}
fn=ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",10)
res={};W=130
im=Image.new("RGB",(6*W,len(Q)*(W+14)),"#ccc");d=ImageDraw.Draw(im)
for r,(k,q) in enumerate(Q.items()):
  u="https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode({"action":"query","generator":"search","gsrsearch":q,"gsrnamespace":6,"gsrlimit":6,"prop":"imageinfo","iiprop":"url","iiurlwidth":200,"format":"json"})
  ps=sorted(json.loads(urllib.request.urlopen(urllib.request.Request(u,headers=UA)).read()).get("query",{}).get("pages",{}).values(),key=lambda p:p["index"])
  res[k]=[]
  for c,p in enumerate(ps[:6]):
    try:
      t=Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(p["imageinfo"][0]["thumburl"],headers=UA)).read())).convert("RGBA")
    except Exception: continue
    res[k].append([p["title"],p["imageinfo"][0]["thumburl"]])
    t.thumbnail((W-4,W-4));bg=Image.new("RGBA",t.size,"white");bg.alpha_composite(t);im.paste(bg.convert("RGB"),(c*W+2,r*(W+14)+2))
    d.text((c*W+2,r*(W+14)+W),f"{k[:10]} {len(res[k])-1}",fill="black",font=fn)
json.dump(res,open("logo_cand.json","w"),indent=0)
im.save("/tmp/folhas/cand.jpg",quality=80);print(im.size)
