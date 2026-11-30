import math
from PIL import Image, ImageDraw, ImageFilter, ImageChops
def fgmask(fw,fh,fe_side,fe_top,base,tipx,tipy,erx,ery,out):
    # horizontal profile
    h=Image.new('L',(fw+800,1),0); ImageDraw.Draw(h).rectangle([400+fe_side,0,400+fw-fe_side,1],fill=255)
    h=h.resize((fw+800,40)).filter(ImageFilter.GaussianBlur(max(1,fe_side/2.2))).crop((400,20,400+fw,21)).resize((fw,fh))
    v=Image.new('L',(1,fh+800),0); ImageDraw.Draw(v).rectangle([0,400+fe_top,1,fh+800],fill=255)
    v=v.resize((40,fh+800)).filter(ImageFilter.GaussianBlur(fe_top/2.2)).crop((20,400,21,400+fh)).resize((fw,fh))
    m=ImageChops.multiply(h,v)
    e=Image.new('L',(fw,fh),0); ImageDraw.Draw(e).ellipse([tipx-erx,tipy-ery*0.25,tipx+erx,tipy+ery*1.75],fill=255)
    e=e.filter(ImageFilter.GaussianBlur(erx*0.35))
    r=Image.new('L',(1,fh),0); rp=r.load()
    for y in range(fh): t=min(1,y/40.0); rp[0,y]=int(255*t*t*(3-2*t))
    e=ImageChops.multiply(e,r.resize((fw,fh)))
    m=ImageChops.lighter(m,e)
    px=m.load(); L=fh-base
    for y in range(base+6,fh):
        k=max(0,1-(y-base)/L*1.1)**1.5
        for x in range(fw): px[x,y]=int(px[x,y]*(0.55+0.45*k)*k)
    m.save(out)
def beam(W,H,tx,ty,w0,w1,amax,out):
    im=Image.new('RGB',(W,H),(0,0,0)); px=im.load()
    for y in range(0,int(ty)+60):
        f=min(1,y/ty); hw=w0+(w1-w0)*f
        ay=amax*(f**0.8)*(1 if y<=ty else max(0,1-(y-ty)/60))
        for x in range(max(0,int(tx-hw*3)),min(W,int(tx+hw*3))):
            a=ay*math.exp(-((x-tx)/hw)**2)
            px[x,y]=(int(255*a),int(243*a),int(207*a))
    # halo at tip
    hl=Image.new('RGB',(W,H),(0,0,0)); d=ImageDraw.Draw(hl); r=w1*1.6
    d.ellipse([tx-r,ty-r,tx+r,ty+r],fill=(int(255*amax*0.8),int(243*amax*0.8),int(207*amax*0.8)))
    hl=hl.filter(ImageFilter.GaussianBlur(r*0.6))
    ImageChops.add(im.filter(ImageFilter.GaussianBlur(8)),hl).save(out)
# 16:9 fg 1652x1100, tip in fg = (939-134, 127-113)=(805,14)
fgmask(1652,1100,140,190,912,805,14,170,300,'fgmask16c.png')
beam(1920,1080,939,127,26,70,0.32,'beam16c.png')
# 9:16 fg 1080x1280 at y0=420, tip in fg = (540,16)
fgmask(1080,1280,10,240,1060,540,16,190,330,'fgmask916c.png')
beam(1080,1920,540,436,28,80,0.30,'beam916c.png')
