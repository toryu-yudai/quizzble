import json,os,urllib.request
D=os.path.dirname(os.path.abspath(__file__))
ok=json.load(open(D+"/visuals_ok.json")); cand=json.load(open(D+"/logo_cand.json"))
DROP={"logo":"Shell Toyota Mitsubishi Pepsi Starbucks Lacoste Chevrolet Renault Peugeot Citroën Mazda Subaru Hyundai Xbox TikTok Discord Reddit Airbnb Mastercard Puma Jordan Safari Honda|Nintendo Switch",
"bandeira":"Brasil|Bolívia|Costa Rica|Afeganistão|Irã|Iraque|Arábia Saudita","figura":"Johannes Kepler|Leonardo da Vinci|Confúcio|Luís de Camões|Tiradentes",
"lugar":"Torre CN|Torres Petronas|Burj Khalifa|Cidade Proibida|Escadaria Selarón","planta":"Crisântemo|Carvalho|Coqueiro|Jasmim|Dente-de-leão|Pau-brasil|Jabuticabeira|Orquídea-borboleta",
"cao":"Akita|Yorkshire Terrier","mlbb":"Chou","cod":"Kar98k|MP40"}
drop={k:set(v.replace(" ","|").split("|") if k=="logo" else v.split("|")) for k,v in DROP.items()}
drop["logo"]|={"Nintendo Switch"}
out=[x for x in ok if x[3] not in drop.get(x[0],())]
logos={x[3]:x for x in ok if x[0]=="logo"}
PICK={"Toyota":2,"TikTok":2,"Reddit":1,"Mastercard":0,"Puma":1,"Honda":0,"Mitsubishi":1}
for k,i in PICK.items():
    t,u=cand[k][i]; x=list(logos[k]); x[5]=u; x[6]=x[6].rsplit(".",1)[0]+".png"; out.append(x)
    p=D+"/cache/"+x[6].replace("/","_"); open(p,"wb").write(urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"Quizzble/1.0"})).read())
json.dump(out,open(D+"/visuals_final.json","w"),ensure_ascii=False,indent=0)
from collections import Counter; c=Counter(x[0] for x in out); print(c, sum(c.values()))
assert len({x[6] for x in out})==len(out)
