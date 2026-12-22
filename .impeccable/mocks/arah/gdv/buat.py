# Membuat 4 GDV placeholder (sumber SVG/PNG) untuk uji arah visual. Bukan kode aplikasi.
import math,random,sys,os
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
here=os.path.dirname(os.path.abspath(__file__))
W,H=800,1130
def page(n,body,css):
    open(f"{here}/{n}.html","w",encoding="utf-8").write(f'<!DOCTYPE html><meta charset=utf-8><link rel=stylesheet href=../fonts.css><style>*{{margin:0;box-sizing:border-box}}html,body{{width:{W}px;height:{H}px;overflow:hidden;position:relative}}svg,img{{position:absolute;inset:0}}p{{position:absolute}}{css}</style>{body}')
# A geometris
page("a",'''<svg width=800 height=1130><rect width=800 height=1130 fill="#f4f4f0"/><rect width=400 height=400 fill="#0057d9"/><path d="M400 0H800V400A400 400 0 0 1 400 0" fill="#ffd000"/><path d="M0 400H400V800A400 400 0 0 1 0 400" fill="#e2231a"/><rect x=400 y=400 width=200 height=400 fill="#111"/><circle cx=700 cy=500 r=100 fill="#0057d9"/><path d="M600 800L800 600V800Z" fill="#e2231a"/><circle cx=200 cy=200 r=110 fill="#f4f4f0"/><rect y=800 width=800 height=20 fill="#111"/></svg><p style="left:40px;top:850px;font:800 92px/0.95 Jost;letter-spacing:-2px">Jazz Aula<br>Barat</p><p style="left:40px;top:1060px;font:500 26px Jost">GDV A, placeholder</p><p style="right:40px;top:1060px;font:500 26px Jost">[TAHUN: PERLU DATA]</p>''',"")
# B simulasi foto hitam putih
rng=np.random.default_rng(4)
im=Image.new("L",(W,H),16);d=ImageDraw.Draw(im)
for i in range(7):
    s=1-i*.125; w=int(470*s);h=int(820*s);cx=430-i*9;base=1010-i*52;v=26+i*24
    d.rectangle([cx-w,base-h,cx+w,base],fill=v)
    d.pieslice([cx-int(w*.8),base-h+20,cx+int(w*.8),base-h+20+int(w*1.6)],180,360,fill=v+22)
    d.rectangle([cx-int(w*.8),base-h+20+int(w*.8),cx+int(w*.8),base],fill=v+22)
d.ellipse([330,430,480,600],fill=235)
im=im.filter(ImageFilter.GaussianBlur(9))
d=ImageDraw.Draw(im)
for x,y,r in [(90,1040,75),(240,1075,90),(410,1050,72),(560,1085,95),(720,1040,80)]:
    d.ellipse([x-r*.6,y-r*1.5,x+r*.6,y],fill=10); d.ellipse([x-r*1.4,y-r*.3,x+r*1.4,y+r*2.5],fill=10)
im=im.filter(ImageFilter.GaussianBlur(4))
a=np.asarray(im).astype(float)
a=a+rng.normal(0,15,a.shape); Image.fromarray(a.clip(0,255).astype("uint8")).convert("RGB").save(f"{here}/b-foto.png")
page("b",'''<img src=b-foto.png><p style="left:44px;top:40px;font:400 17px/1.5 Hanken Grotesk;color:#fff">Jazz Aula Barat<br>GDV B, placeholder (simulasi foto)</p><p style="right:44px;top:40px;font:400 17px/1.5 Hanken Grotesk;color:#fff">[TAHUN: PERLU DATA]</p>''',"")
# C ilustrasi tangan
random.seed(11)
pal=["#ff5a36","#ffc21a","#0fa36b","#2f6bff","#ff8fc0","#7a3df0","#fff6e0","#12b5c9"]
o=[]
def blob(x,y,r,n=9,j=.25):
    p=[(x+r*random.uniform(1-j,1+j)*math.cos(t*2*math.pi/n),y+r*random.uniform(1-j,1+j)*math.sin(t*2*math.pi/n)) for t in range(n)]
    m=lambda a,b:((a[0]+b[0])/2,(a[1]+b[1])/2); s=m(p[-1],p[0]); q=f"M{s[0]:.0f} {s[1]:.0f}"
    for i in range(n): e=m(p[i],p[(i+1)%n]); q+=f"Q{p[i][0]:.0f} {p[i][1]:.0f} {e[0]:.0f} {e[1]:.0f}"
    return q+"Z"
def leaf(x,y,c,r):
    return f'<g transform="translate({x},{y}) rotate({r})"><path d="M0 0C-50 -50 -45 -140 0 -190C45 -140 50 -50 0 0Z" fill="{c}"/><path d="M0 0V-170M0 -40L-26 -70M0 -40L26 -70M0 -85L-26 -115M0 -85L26 -115" fill="none"/></g>'
def flower(x,y,c,c2,s):
    return f'<g transform="translate({x},{y}) scale({s})">'+"".join(f'<ellipse cx=0 cy=-42 rx=22 ry=36 fill="{c}" transform="rotate({k*60})"/>' for k in range(6))+f'<circle r=20 fill="{c2}"/></g>'
def fish(x,y,c,c2,f):
    return f'<g transform="translate({x},{y}) scale({f},1)"><path d="M-80 0C-40 -55 40 -50 75 0C40 50 -40 55 -80 0L-130 -40L-118 0L-130 42Z" fill="{c}"/><circle cx=42 cy=-10 r=8 fill="#fff"/><path d="M0 -38Q22 0 0 38M-28 -34Q-6 0 -28 34" stroke="{c2}" fill="none"/></g>'
def house(x,y,c,c2):
    return f'<g transform="translate({x},{y})"><rect x=-55 y=-80 width=110 height=80 fill="{c}"/><path d="M-75 -78L0 -150L76 -80Z" fill="{c2}"/><rect x=-14 y=-44 width=28 height=44 fill="#fff6e0"/></g>'
def face(x,y,c,s):
    return f'<g transform="translate({x},{y}) scale({s})"><path d="{blob(0,0,70,10,.1)}" fill="{c}"/><circle cx=-22 cy=-12 r=6 fill="#1b1430"/><circle cx=24 cy=-12 r=6 fill="#1b1430"/><path d="M-26 22Q0 48 30 20M0 -6L-8 12L4 12" fill="none"/><path d="M-66 -30Q-40 -100 0 -84Q50 -104 68 -26Q30 -52 0 -48Q-36 -52 -66 -30Z" fill="{random.choice(pal)}"/></g>'
for y in range(40,1180,125):
    for x in range(30,860,125):
        o.append(f'<path d="{blob(x,y,88)}" fill="{random.choice(pal)}"/>')
its=[]
for y in range(70,1150,118):
    for x in range(50,820,140):
        X=x+random.randint(-22,22);Y=y+random.randint(-20,20);k=random.random();c,c2=random.sample(pal,2)
        its.append(leaf(X,Y+80,c,random.randint(-50,50)) if k<.3 else flower(X,Y,c,c2,random.uniform(.8,1.3)) if k<.55 else fish(X,Y,c,c2,random.choice([-.8,.8])) if k<.7 else house(X,Y+50,c,c2) if k<.83 else face(X,Y,c,random.uniform(.8,1.1)))
random.shuffle(its)
page("c",f'''<svg width=800 height=1130 stroke="#1b1430" stroke-width=5 stroke-linejoin=round stroke-linecap=round><defs><filter id=w x=0 y=0 width=1 height=1><feTurbulence baseFrequency=.018 numOctaves=2 seed=3 /><feDisplacementMap in=SourceGraphic scale=11 /></filter></defs><rect width=800 height=1130 fill="#ffc21a" stroke=none /><g filter="url(#w)">{"".join(o)}{"".join(its)}<path d="{blob(400,570,265,14,.13)}" fill="#fff6e0"/></g></svg><p style="left:0;width:800px;top:440px;text-align:center;font:400 108px/.88 Caveat Brush;color:#1b1430;transform:rotate(-4deg)">Jazz<br>Aula Barat</p><p style="left:0;width:800px;top:660px;text-align:center;font:400 31px/1.1 Caveat Brush;color:#1b1430;transform:rotate(-3deg)">GDV C, placeholder<br>[TAHUN: PERLU DATA]</p>''',"")
# GDV D ditulis langsung di d.html
