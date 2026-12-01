import sys, json
from PIL import Image, ImageDraw
im=Image.open(sys.argv[1]).convert('RGB'); H=json.load(open(sys.argv[2])); d=ImageDraw.Draw(im)
C={'ball':(240,240,255),'her':(255,150,40),'all':(255,215,110)}
for i,h in enumerate(H):
    x,y=h['x'],h['y']; c=C[h['k']]; r=7 if h['k']!='all' else 5
    d.ellipse([x-r,y-r,x+r,y+r],outline=c,width=2); d.text((x+7,y-5),str(i),fill=c)
box=[int(v) for v in sys.argv[4].split(',')]
im.crop(box).resize((int((box[2]-box[0])*float(sys.argv[5])),int((box[3]-box[1])*float(sys.argv[5])))).save(sys.argv[3])
