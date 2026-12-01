import math
def mk(M, W, H):
    tx, ty, lx, ly, rx, ry = M[0]*W, M[1]*H, M[2]*W, M[3]*H, M[4]*W, M[5]*H
    mx, my = (lx+rx)/2, (ly+ry)/2; th = math.atan2(tx-mx, my-ty)
    a = 0 if abs(th) <= 0.0035 else -max(-0.105, min(0.105, th)); c, s = math.cos(a), math.sin(a)
    R = lambda x, y: (x*c - y*s, x*s + y*c); Ri = lambda x, y: (x*c + y*s, -x*s + y*c)
    T, L, Rr = R(tx, ty), R(lx, ly), R(rx, ry); base = (L[1]+Rr[1])/2
    def uv(px, py):
        x, y = R(px, py); v = (y-T[1])/(base-T[1]); xl = T[0]+v*(L[0]-T[0]); xr = T[0]+v*(Rr[0]-T[0])
        return (x-(xl+xr)/2)/((xr-xl)/2), v
    def xy(u, v):
        y = T[1]+v*(base-T[1]); xl = T[0]+v*(L[0]-T[0]); xr = T[0]+v*(Rr[0]-T[0]); return Ri((xl+xr)/2+u*(xr-xl)/2, y)
    return uv, xy
