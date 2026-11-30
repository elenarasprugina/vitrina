# 🎄 Видео ёлки для Kling — задание (30.11.2026)

Первый ролик Kling (её, 30.11): ёлка из лазурита с золотыми прожилками — нравится. Не так: ёлка слишком близко (макушка у края, звезде нет места),
фон серый вместо индиго декабря, нет петли (к концу появляются звёзды и туман), 15 с, 27 МБ, есть звук. Нужны 16:9 и 9:16.
Образец ёлки — `docs/yolka/kling-obrazec-elki.jpg` (кадр из того ролика).

**Порядок:** 1) картинка 16:9 по образцу (Kling → Image, образец — как reference) → 2) видео из картинки: она же — первый И последний кадр (петля), 10 с
→ 3) то же для 9:16. Звезду на ролике не рисовать — её рисует сайт. Звук, длину, вес, первый кадр — делает Claude.

## Картинка 16:9 (prompt)
Wide shot of a tall Christmas tree made of polished lapis lazuli stone with glowing golden veins, exactly like the reference image, standing alone in the
center of a vast frozen plain at night. The camera is far away: the tree takes about half of the frame height, with a lot of empty dark sky above its top
(about one third of the frame) and some frozen ground below it. Deep indigo night: the sky is dark indigo blue, fading into almost black indigo at the
top and edges of the frame. A soft beam of warm light falls on the tree from above. The ground is dark indigo ice with a faint blue sheen, low dark
horizon line. No grey tones, no fog. Calm, magical, minimalist, cinematic, high detail.

**Negative prompt:** grey sky, grey fog, mist, star on top of the tree, ornaments, decorations, garland, people, animals, buildings, text, watermark, frame, close-up, cropped tree

## Картинка 9:16 — то же, но первые фразы так
Vertical shot. A tall Christmas tree made of polished lapis lazuli stone with glowing golden veins, exactly like the reference image, standing alone in
the center of a frozen plain at night. The tree takes about half of the frame height and about two thirds of the frame width, fully visible with space on
both sides, a lot of empty dark sky above its top (about one third of the frame) and some frozen ground below.
(дальше — как в 16:9, со слов «Deep indigo night…»)

## Видео из картинки (prompt; первый и последний кадр — одна и та же картинка; 10 с)
Static camera, no camera movement, no zoom. The golden veins of the stone tree softly pulse with warm light. Gentle light snowfall. Tiny faint stars
twinkle in the indigo sky. The tree and the composition stay exactly the same. Calm, slow, seamless loop.

**Negative prompt:** camera movement, zoom, pan, fog, mist, grey, star on top of the tree, ornaments, new objects, flicker, text, watermark

## Сделано вместо Kling (30.11, её выбор — «доработай тот ролик»)
Claude доработал её первый ролик сам (туман и снег оставлены — она просила). Петля 10 с, без звука; фон индиго, края уходят в `#020516`;
под ёлкой отражение во льду; сверху мягкий светлый луч к макушке. **Вторая версия** (её «маленькая, много пустого сверху») проверена на самой странице
с заголовком и звездой: 16:9 — ёлка 0,76 (крупнее нельзя: компьютер обрезает видео по бокам, звезда налезает на заголовок); 9:16 — ёлка 1,0, над ней звёзды и луч.
Итог: `elka2-16x9.mp4` (~5 МБ), `elka2-9x16.mp4` (3,1 МБ) + первые кадры JPG — отданы ей файлами (в репозиторий не кладём; загружает в панели → «Ёлка»).
**Разметка 3 точками** (ориентир): 16:9 — макушка 0,49 / 0,191, низ 0,353 и 0,627 / 0,883; 9:16 — макушка 0,5 / 0,227, низ 0,18 и 0,819 / 0,74.
Как собрано — `docs/yolka/video-recept/README.md`.
