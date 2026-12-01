# Как собрано видео ёлки (30.11)
1. Петля из её ролика (`loop.mp4`, 10 с):
   ffmpeg -i ИСХОДНИК.mp4 -filter_complex "[0:v]split=2[x][y];[x]trim=start=4:end=14,setpts=PTS-STARTPTS,split=2[a1][a2];[a1]trim=end=7.5,setpts=PTS-STARTPTS[head];[a2]trim=start=7.5,setpts=PTS-STARTPTS,format=gbrp[tail];[y]trim=start=1.5:end=4,setpts=PTS-STARTPTS,format=gbrp[pre];[tail][pre]blend=all_expr='A*(1-T/2.5)+B*(T/2.5)',format=yuv420p[mix];[head][mix]concat=n=2:v=1:a=0[out]" -map "[out]" -an -crf 10 loop.mp4
2. `python3 v2.py` (виньетки `vign16b.png`, `vign916b.png`; фон 9:16 со звёздами — функция `stars`), `python3 v3.py` (маски с макушкой, луч).
   Нужные файлы: 16:9 — `fgmask16d.png`, `vign16b.png`, `beam16d.png` (вызов `fgmask(1460,972,140,190,806,711,12,150,270,…)`, `beam(1920,1080,941,206,26,64,0.30,…)`);
   9:16 — `bg916b.png`, `fgmask916c.png`, `vign916b.png`, `beam916c.png`.
3. ffmpeg -i loop.mp4 -loop 1 -i fgmask16d.png -loop 1 -i vign16b.png -loop 1 -i beam16d.png -filter_complex_script g16d.txt -t 10 -an -crf 20 elka2-16x9.mp4
   ffmpeg -i loop.mp4 -loop 1 -i bg916b.png -loop 1 -i fgmask916c.png -loop 1 -i vign916b.png -loop 1 -i beam916c.png -filter_complex_script g916c.txt -t 10 -an -crf 20 elka2-9x16.mp4

# Резкая петля без двоения (01.12, проба `elka4-…-rezkaya.mp4`)
Причина «дрожит и троится»: в шаге 1 последние 2,5 с петли — наплыв двух разных кусков её ролика; ёлка в них чуть сдвинута,
и при наплыве видны две ёлки сразу (резкость на 8–9-й секунде падала на ~25 %, 9:16 — так же).
Исправление: ёлка — один резкий кадр (0,1 с), золотые прожилки «дышат» волной снизу вверх (петля ровно 10 с), фон (туман, снег) — из ролика.
Вырезка ёлки (вторая проба `elka5-…`, после её «крылья у горизонта»): внутри конуса по разметке; ёлка — где у камня рисунок (грани, прожилки) + дырки залиты;
туман — где ролик сильно меняется за первые 7,2 с (оттуда берётся ролик, мягко). Первая проба брала по яркости и захватила светлый лёд у горизонта —
неподвижные пятна рядом с бегущим туманом выглядели как «крылья самолёта» за ёлкой.
   python3 -I rezkaya-petlya.py ВИДЕО.mp4 КАДР.png ВЫХОД.mp4 1920 1080 24 0.4927,0.1702,0.307,0.9226,0.6766,0.929
   9:16: ... 1080 1920 25 0.5034,0.2115,0.0587,0.775,0.9212,0.772   (числа — разметка из панели: макушка, левый и правый низ; кадр: ffmpeg -ss 0.1 -i ВИДЕО.mp4 -frames:v 1 КАДР.png)
