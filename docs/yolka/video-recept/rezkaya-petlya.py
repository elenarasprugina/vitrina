# Петля ёлки без «двоения»: ёлка — один резкий кадр, прожилки дышат кодом; фон (туман, снег) — из ролика.
import sys, subprocess, numpy as np
from PIL import Image, ImageFilter
src, still, out, W, H, fps = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5]), sys.argv[6]
N = int(float(fps) * 10)
st = Image.open(still).convert('RGB'); S = np.asarray(st).astype(np.float32)
lum = S[..., 0] * 0.3 + S[..., 1] * 0.6 + S[..., 2] * 0.1
# силуэт ёлки: только внутри конуса по разметке (макушка, два нижних края) с запасом — без льда и тумана у горизонта
tx, ty, lx, ly, rx, ry = [float(v) for v in sys.argv[7].split(',')]
tx, lx, rx = tx * W, lx * W, rx * W; ty, ly, ry = ty * H, ly * H, ry * H
by = (ly + ry) / 2; mg = 0.025 * (rx - lx)
yy0 = np.arange(H, dtype=np.float32)[:, None]; xx0 = np.arange(W, dtype=np.float32)[None, :]
f = np.clip((yy0 - ty) / (by - ty), 0, 1)
cl = tx + (lx - tx) * f - mg * (0.4 + 0.6 * f); cr = tx + (rx - tx) * f + mg * (0.4 + 0.6 * f)
cone = (xx0 >= cl) & (xx0 <= cr) & (yy0 >= ty - 0.03 * H) & (yy0 <= by + 0.004 * H)
# ёлка — то, что в ролике стоит на месте; туман и снег за ней всё время движутся (первые 7,2 с — без наплыва)
hw, hh = W // 2, H // 2
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-t', '7.2', '-vf', 'scale=%d:%d,gblur=sigma=2' % (hw, hh), '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, hh, hw)
mv = Image.fromarray((fr.max(0) - fr.min(0)).astype(np.uint8)).resize((W, H), Image.BILINEAR)
mv = np.asarray(mv.filter(ImageFilter.GaussianBlur(3))).astype(np.float32)
# туман — большие пятна движения (тонкие линии по краям веток — не туман: ёлка в ролике чуть «плывёт»)
fog = Image.fromarray(((mv > 24) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(15)).filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.MaxFilter(5))
fog = np.asarray(fog) > 0
# ёлка — там, где у камня есть рисунок (грани, прожилки); гладкое свечение вокруг — не ёлка
L0 = Image.fromarray(np.clip(lum, 0, 255).astype(np.uint8))
mu = np.asarray(L0.filter(ImageFilter.BoxBlur(5))).astype(np.float32)
sq = np.asarray(Image.fromarray(np.clip(lum * lum / 64, 0, 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(5))).astype(np.float32) * 64
std = np.sqrt(np.maximum(sq - mu * mu, 0))
tex = (std > 14) & (lum > 38)
dens = np.asarray(Image.fromarray((tex * 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(12))).astype(np.float32) / 255
fog = fog & (dens < 0.3)  # туман — только там, где нет каменного рисунка (просветы между лапами, горизонт)
B = Image.fromarray(((tex & cone & ~fog) * 255).astype(np.uint8))
B = B.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MaxFilter(7))
from PIL import ImageDraw, ImageOps
P = ImageOps.expand(B.point(lambda v: 255 if v > 127 else 0), 1, 0)
ImageDraw.floodfill(P, (0, 0), 128)
inside = np.asarray(P)[1:-1, 1:-1] != 128
# только сама ёлка одним куском (без пятнышек на льду)
R = 3  # куски, связанные с ёлкой, оставляем; туман уже убран по движению
Q = Image.fromarray((inside * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(R)).filter(ImageFilter.MinFilter(R)).copy()
cy = int((ty + by) / 2); qa = np.asarray(Q); ys, xs = np.nonzero(qa[cy - 80:cy + 80, int(tx) - 80:int(tx) + 80])
k = np.argmin((ys - 80) ** 2 + (xs - 80) ** 2); ImageDraw.floodfill(Q, (int(tx) - 80 + int(xs[k]), cy - 80 + int(ys[k])), 200)
core = Image.fromarray(((np.asarray(Q) == 200) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(R)).filter(ImageFilter.MaxFilter(R)).filter(ImageFilter.MaxFilter(R))
inside = inside & (np.asarray(core) > 0) & ~fog
m = Image.fromarray((inside * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MinFilter(7)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(2.5))
fade = np.clip((by + 0.004 * H - yy0) / (0.012 * H), 0, 1)  # мягко у подножия, отражение во льду — из ролика
m = Image.fromarray((np.asarray(m).astype(np.float32) * fade).astype(np.uint8))
# плюс всё, что в ролике и так почти неподвижно (у ёлки), — мягко: чем сильнее движется (туман), тем больше берём из ролика
soft = np.clip((30 - mv) / 14.0, 0, 1)
cs = np.asarray(Image.fromarray((cone * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(12))).astype(np.float32) / 255
mm = np.maximum(np.asarray(m).astype(np.float32) / 255.0, soft * cs * fade)
m = Image.fromarray((mm * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))
M = (np.asarray(m).astype(np.float32) / 255.0)[..., None]
m.save(out + '.mask.png')
if len(sys.argv) > 8: sys.exit(0)  # только маска
gold = np.clip((S[..., 0] - S[..., 2] * 0.85 - 20) / 80.0, 0, 1) * np.clip((S[..., 0] - 90) / 100.0, 0, 1)
G = Image.fromarray((gold * 255).astype(np.uint8))
glow = np.asarray(G.filter(ImageFilter.GaussianBlur(6))).astype(np.float32) / 255.0
gold = gold[..., None]; glow = glow[..., None]
warm = np.array([255, 170, 70], np.float32)
yy = (np.arange(H, dtype=np.float32) / H)[:, None, None]
xx = (np.arange(W, dtype=np.float32) / W)[None, :, None]
rd = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', src, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
wr = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '%dx%d' % (W, H), '-r', fps, '-i', '-',
                       '-an', '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], stdin=subprocess.PIPE)
for i in range(N):
    buf = rd.stdout.read(W * H * 3)
    if len(buf) < W * H * 3: break
    F = np.frombuffer(buf, np.uint8).reshape(H, W, 3).astype(np.float32)
    t = i / float(N)
    # волна света бежит снизу вверх, плюс общее тихое дыхание; петля ровно 10 с
    w = 0.5 + 0.5 * np.sin(2 * np.pi * (t * 2 + yy * 1.6 + xx * 0.4))
    br = 0.75 + 0.25 * np.sin(2 * np.pi * t)
    T = S * (1 + gold * (w * br * 0.55 - 0.12)) + warm * glow * (w * br * 0.22)
    O = F * (1 - M) + T * M
    wr.stdin.write(np.clip(O, 0, 255).astype(np.uint8).tobytes())
wr.stdin.close(); wr.wait(); rd.stdout.close()
