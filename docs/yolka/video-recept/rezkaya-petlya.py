# Петля ёлки без «двоения»: ёлка — один резкий кадр, прожилки дышат кодом; фон (туман, снег) — из ролика.
import sys, subprocess, numpy as np
from PIL import Image, ImageFilter
src, still, out, W, H, fps = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5]), sys.argv[6]
N = int(float(fps) * 10)
st = Image.open(still).convert('RGB'); S = np.asarray(st).astype(np.float32)
lum = S[..., 0] * 0.3 + S[..., 1] * 0.6 + S[..., 2] * 0.1
m = Image.fromarray(((lum > 33) * 255).astype(np.uint8))
m = m.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MinFilter(5))  # закрыть дырки, чуть внутрь
m = m.filter(ImageFilter.GaussianBlur(5))
M = (np.asarray(m).astype(np.float32) / 255.0)[..., None]
m.save(out + '.mask.png')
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
