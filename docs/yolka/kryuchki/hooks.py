# Стартовые крючки: места под нижними краями каменных лап (светло сверху — темно снизу), в координатах ёлки (u, v)
import sys, math, json, numpy as np
from PIL import Image, ImageFilter, ImageDraw
img, maskf, out = sys.argv[1], sys.argv[2], sys.argv[3]
M = [float(v) for v in sys.argv[4].split(',')]  # tx,ty,lx,ly,rx,ry (доли кадра)
N = int(sys.argv[5]); dmin = float(sys.argv[6])
im = Image.open(img).convert('RGB'); W, H = im.size
S = np.asarray(im).astype(np.float32); lum = S[..., 0] * .3 + S[..., 1] * .6 + S[..., 2] * .1
mask = np.asarray(Image.open(maskf).convert('L').resize((W, H))).astype(np.float32) / 255
def upr(m):
    tx, ty, lx, ly, rx, ry = m[0]*W, m[1]*H, m[2]*W, m[3]*H, m[4]*W, m[5]*H
    mx, my = (lx+rx)/2, (ly+ry)/2; th = math.atan2(tx-mx, my-ty)
    a = 0 if abs(th) <= 0.0035 else -max(-0.105, min(0.105, th)); c, s = math.cos(a), math.sin(a)
    R = lambda x, y: (x*c - y*s, x*s + y*c)
    return R, (R(tx, ty), R(lx, ly), R(rx, ry))
R, (T, L, Rr) = upr(M)
def uv(px, py):
    x, y = R(px, py); base = (L[1]+Rr[1])/2; v = (y-T[1])/(base-T[1])
    xl = T[0]+v*(L[0]-T[0]); xr = T[0]+v*(Rr[0]-T[0]); return (x-(xl+xr)/2)/((xr-xl)/2), v
k = 6
up = np.zeros_like(lum); dn = np.zeros_like(lum)
for d in range(1, k+1):
    up += np.roll(lum, d, axis=0); dn += np.roll(lum, -d-2, axis=0)
E = (up - dn) / k
E = np.asarray(Image.fromarray(np.clip(E * 3, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3))).astype(np.float32)
mup = np.roll(mask, 4, axis=0)   # сверху — ёлка
E = E * (mup > 0.5)
# под краем лапы — тень или небо (темно), над ним — светлый камень
bl = np.asarray(Image.fromarray(np.clip(lum, 0, 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(4))).astype(np.float32)
below = np.roll(bl, -10, axis=0); above = np.roll(bl, 7, axis=0)
E = E * (below < float(sys.argv[7])) * (above > 55) * (mask > 0.3)
ys, xs = np.nonzero(E > 25)
order = np.argsort(-E[ys, xs])
pts = []
if len(sys.argv) > 8:   # сначала свои (вручную), потом найденные
    for a in json.load(open(sys.argv[8])):
        u, v = uv(a[0], a[1]); pts.append((a[0], a[1], u, v))
for i in order:
    x, y = int(xs[i]), int(ys[i]); u, v = uv(x, y)
    if not (0.1 < v < 0.93 and abs(u) < 0.98): continue
    if all((x-a)**2 + (y-b)**2 > dmin*dmin for a, b, _, _ in pts):
        pts.append((x, y, u, v))
        if len(pts) >= N: break
json.dump([{'x': p[0], 'y': p[1], 'u': round(p[2], 4), 'v': round(p[3], 4)} for p in pts], open(out, 'w'))
d = ImageDraw.Draw(im)
for i, (x, y, u, v) in enumerate(pts):
    d.ellipse([x-5, y-5, x+5, y+5], outline=(255, 220, 120), width=2); d.text((x+6, y-6), str(i), fill=(255, 255, 0))
im.save(out + '.png')
print(len(pts))
