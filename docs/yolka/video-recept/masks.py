import sys
from PIL import Image, ImageDraw, ImageFilter
# args: W H fgw fgh x0 y0 feather
W,H,fw,fh,x0,y0,fe=map(int,sys.argv[1:8])
# fg alpha: feathered rect
m=Image.new('L',(fw,fh),0); d=ImageDraw.Draw(m)
d.rectangle([fe,fe,fw-fe,fh-fe],fill=255)
m=m.filter(ImageFilter.GaussianBlur(fe/2.2)); m.save('fgmask.png')
# vignette: RGBA color #020516, alpha by distance from tree center (horizontal) + top
import math
v=Image.new('RGBA',(W,H)); px=v.load()
cx=W/2; cy=y0+fh*0.45
for y in range(H):
  for x in range(W):
    dx=(x-cx)/(W*0.62); dy=(y-cy)/(H*0.75)
    r=math.sqrt(dx*dx+dy*dy)
    a=min(1,max(0,(r-0.35)/0.6))**1.4
    top=max(0,(H*0.18-y)/(H*0.18))*0.6
    a=min(1,a+top)
    px[x,y]=(2,5,22,int(a*235))
v.save('vign.png')
