import sys
from PIL import Image, ImageDraw, ImageFilter
fw,fh,fe,base=map(int,sys.argv[1:5])   # base: row of tree base in fg
m=Image.new('L',(fw,fh),0); d=ImageDraw.Draw(m)
d.rectangle([fe,fe,fw-fe,fh+200],fill=255)
m=m.filter(ImageFilter.GaussianBlur(fe/2.2))
# fade below base (reflection): 255 at base -> 0 at base+L
px=m.load(); L=fh-base
for y in range(base,fh):
  k=max(0,1-(y-base)/L*1.1)**1.5
  for x in range(fw): px[x,y]=int(px[x,y]*(0.55+0.45*k)*k if y>base+6 else px[x,y])
m.save(sys.argv[5])
