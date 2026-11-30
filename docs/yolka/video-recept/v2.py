import math, random
from PIL import Image, ImageDraw, ImageFilter
def beam(W,H,tx,ty,w0,w1,amax,out):
    im=Image.new('RGBA',(W,H),(0,0,0,0)); px=im.load()
    for y in range(0,int(ty)+40):
        f=y/ty if ty else 1; hw=w0+(w1-w0)*min(1,f)
        a_y=amax*(0.35+0.65*min(1,f))*(1 if y<=ty else max(0,1-(y-ty)/40))
        for x in range(max(0,int(tx-hw*2.5)),min(W,int(tx+hw*2.5))):
            a=a_y*math.exp(-((x-tx)/hw)**2)
            if a>0.004: px[x,y]=(255,226,165,int(255*a))
    im.filter(ImageFilter.GaussianBlur(6)).save(out)
def fgmask(fw,fh,fe_side,fe_top,base,out):
    m=Image.new('L',(fw+800,fh+800),0)
    ImageDraw.Draw(m).rectangle([400+fe_side,400+fe_top,400+fw-fe_side,400+fh+400],fill=255)
    m=m.filter(ImageFilter.GaussianBlur(fe_side/2.2))
    m2=Image.new('L',(fw+800,fh+800),0); ImageDraw.Draw(m2).rectangle([0,400+fe_top,fw+800,fh+800],fill=255)
    m2=m2.filter(ImageFilter.GaussianBlur(max(1,fe_top/2.2)))
    # side mask from m (horizontal only): take row in the middle
    mid=m.crop((0,400+fh//2,fw+800,400+fh//2+1)).resize((fw+800,fh+800))
    from PIL import ImageChops
    m=ImageChops.multiply(mid,m2).crop((400,400,400+fw,400+fh))
    px=m.load(); L=fh-base
    for y in range(base+6,fh):
        k=max(0,1-(y-base)/L*1.1)**1.5
        for x in range(fw): px[x,y]=int(px[x,y]*(0.55+0.45*k)*k)
    m.save(out)
def vign(W,H,cx,cy,sx,sy,r0,amax,top,out):
    v=Image.new('RGBA',(W,H)); p=v.load()
    for y in range(H):
        t=max(0,(H*top-y)/(H*top))*0.5 if top else 0
        for x in range(W):
            r=math.hypot((x-cx)/(W*sx),(y-cy)/(H*sy))
            a=min(1,min(1,max(0,(r-r0)/0.6))**1.4+t)
            p[x,y]=(2,5,22,int(a*amax))
    v.save(out)
def stars(bg,out,y1,n,seed=7):
    im=Image.open(bg).convert('RGB'); W,H=im.size
    L=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(L); random.seed(seed)
    for i in range(n):
        x=random.random()*W; y=random.random()**0.8*y1; r=random.choice([0.6,0.8,1,1,1.3,1.8]); a=int(random.uniform(60,200)*(0.5+0.5*y/y1))
        d.ellipse([x-r,y-r,x+r,y+r],fill=(200,205,255,a))
    L=L.filter(ImageFilter.GaussianBlur(0.6)); im.paste(L,(0,0),L); im.save(out)
# 16:9: s=.86
beam(1920,1080,939,127,14,40,0.30,'beam16.png')
fgmask(1652,1100,140,10,912,'fgmask16b.png')
vign(1920,1080,960,560,0.62,0.75,0.42,225,0.10,'vign16b.png')
# 9:16: s=1.0, crop x0=396, y0=420, tip 436
beam(1080,1920,540,436,16,46,0.26,'beam916.png')
fgmask(1080,1280,10,10,1060,'fgmask916b.png')
vign(1080,1920,540,1000,0.75,0.65,0.5,215,0,'vign916b.png')
