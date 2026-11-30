/* 13 MIRRORS · «Наряжаем ёлку» — ёлка-флешмоб (её решения 29–30.11.2026, docs/yolka.md). ES5, без библиотек.
   Страница: <div id="yk" data-base="../"> (yolka/index.html; её пишет публикация — данные внутри, window.M13_YK).
   Данные — data/yolka.json (панель → «Ёлка»); в предпросмотре панели — её черновик (window.parent.M13_YK_DRAFT).
   Игрушки людей и письменные пожелания — сервер ёлки рядом с записью (zapis.13mirrors.ru/yolka.php): туда уходит только
   какая игрушка, ярус, место на ветке, номер узора, два цвета, инициал (1 буква, если вписан) и номер печати (если выбран);
   текст пожелания и подпись — только если человек сам нажал «Повесить для всех». Имён, контактов, даты рождения — нет.
   На телефоне: случайный номер устройства (m13yolka-dev), номера своих игрушек (m13yolka-mine), сколько повешено сегодня,
   какое гадание открыто сегодня и какие уже были (m13yolka-oracle), без звука (m13yolka-mute), тайное желание звезде (не хранится).
   Каталог игрушек (window.M13YK.TOYS) и заготовка (M13_YOLKA_DEFAULT) — здесь же; панель рисует игрушки этим же кодом. */
(function () {
  'use strict';

  /* ================= Игрушки: формы в квадрате −50…50 (SVG-пути), h — дырки, l — линии-узоры золотом ================= */
  function flakePath() {
    var d = '', k, a, c, s;
    function P(x, y) { return (x * c - y * s).toFixed(1) + ' ' + (x * s + y * c).toFixed(1); }
    for (k = 0; k < 6; k++) {
      a = k * Math.PI / 3; c = Math.cos(a); s = Math.sin(a);
      d += 'M' + P(-4, 0) + 'L' + P(-4, -42) + 'L' + P(0, -47) + 'L' + P(4, -42) + 'L' + P(4, 0) + 'Z';
      d += 'M' + P(0, -26) + 'L' + P(-15, -38) + 'L' + P(-17, -34) + 'L' + P(0, -19) + 'Z';
      d += 'M' + P(0, -26) + 'L' + P(15, -38) + 'L' + P(17, -34) + 'L' + P(0, -19) + 'Z';
    }
    return d + 'M-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0Z';
  }
  function circ(x, y, r) { return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + (2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0Z'; }
  var TOYS = [
    // Корни — бабушкины, старинные и советские
    { id: 'horse', tier: 'roots', name: 'деревянная лошадка',
      d: 'M-30 8a28 12 0 1 0 56 0a28 12 0 1 0 -56 0Z M12 2L22 -30Q28 -40 40 -34L45 -25Q37 -23 32 -21L26 6Z M23 -33L25 -44L30 -35Z M-27 2Q-46 4 -42 22Q-36 12 -25 11Z' +
        'M-22 14h6v20h-6z M-10 14h6v20h-6z M6 14h6v20h-6z M16 14h6v20h-6z M-44 30Q0 47 44 30L44 36Q0 53 -44 36Z', l: 'M22 -30Q15 -16 13 0 M36 -31a1.5 1.5 0 1 0 0.1 0' },
    { id: 'nut', tier: 'roots', name: 'золочёный орех', d: 'M-30 2a30 36 0 1 0 60 0a30 36 0 1 0 -60 0Z',
      l: 'M0 -33Q5 0 0 38 M-14 -24Q-20 -6 -14 6Q-8 18 -14 30 M14 -24Q20 -6 14 6Q8 18 14 30' },
    { id: 'cone', tier: 'roots', name: 'шишка', d: 'M0 -42C33 -26 30 24 0 44C-30 24 -33 -26 0 -42Z',
      l: 'M-18 -18L0 -8L18 -18 M-23 0L0 12L23 0 M-20 18L0 30L20 18 M-10 -30L0 -24L10 -30' },
    { id: 'apple', tier: 'roots', name: 'красное яблоко', d: 'M0 -22C25 -42 52 -10 35 20C25 42 8 40 0 34C-8 40 -25 42 -35 20C-52 -10 -25 -42 0 -22Z M3 -29Q15 -43 26 -35Q13 -26 3 -29Z',
      l: 'M0 -22Q2 -34 7 -41' },
    { id: 'bow', tier: 'roots', name: 'бант', d: 'M0 0C-20 -36 -50 -26 -46 0C-43 18 -20 15 0 0Z M0 0C20 -36 50 -26 46 0C43 18 20 15 0 0Z M-5 0L-28 44L-15 41L0 8Z M5 0L28 44L15 41L0 8Z' + circ(0, 0, 9),
      l: 'M-8 -3Q-26 -16 -38 -6 M8 -3Q26 -16 38 -6' },
    { id: 'candle', tier: 'roots', name: 'свечка', d: 'M-12 -12h24v52h-24z M0 -44C12 -29 9 -18 0 -16C-9 -18 -12 -29 0 -44Z M-20 38h40v7h-40z', l: 'M-12 2Q0 8 12 2 M0 -16v5' },
    { id: 'pryanik', tier: 'roots', name: 'пряник', d: circ(0, -29, 11) + 'M-13 -19h26l15 10l-5 8l-10 -6v14l10 22l-9 5l-14 -20l-14 20l-9 -5l10 -22v-14l-10 6l-5 -8z',
      l: 'M-4 -31h1 M3 -31h1 M-4 -25Q0 -22 4 -25 M0 -12v1 M0 -4v1 M0 4v1 M-9 -15Q0 -11 9 -15' },
    { id: 'matryoshka', tier: 'roots', name: 'матрёшка', d: 'M0 -44C12 -44 17 -33 14 -22C27 -12 31 10 27 28C23 42 -23 42 -27 28C-31 10 -27 -12 -14 -22C-17 -33 -12 -44 0 -44Z',
      l: 'M-10 -26a10 10 0 1 0 20 0a10 10 0 1 0 -20 0 M-16 -4Q0 6 16 -4 M-12 10a12 12 0 1 0 24 0a12 12 0 1 0 -24 0' },
    { id: 'clock', tier: 'roots', name: 'часики «без пяти двенадцать»', d: circ(0, 6, 34) + 'M-7 -36h14v-9h-14z',
      l: 'M0 6L-11 -14 M0 6L-1.5 -10 M0 -22v4 M0 30v4 M-28 6h4 M24 6h4' },
    { id: 'mushroom', tier: 'roots', name: 'грибок на прищепке', d: 'M-36 -4C-36 -38 36 -38 36 -4Z M-12 -4C-14 14 -12 26 -10 30H10C12 26 14 14 12 -4Z M-4 30h8v15h-8z',
      l: 'M-20 -16a3 3 0 1 0 0.1 0 M2 -24a3 3 0 1 0 0.1 0 M18 -14a3 3 0 1 0 0.1 0 M-6 -12a2 2 0 1 0 0.1 0' },
    { id: 'beads', tier: 'roots', name: 'стеклянные бусы', d: circ(-38, -10, 7) + circ(-27, 4, 7.5) + circ(-14, 13, 8) + circ(0, 16, 9) + circ(14, 13, 8) + circ(27, 4, 7.5) + circ(38, -10, 7),
      l: 'M-44 -22Q0 40 44 -22' },
    { id: 'cockerel', tier: 'roots', name: 'сахарный петушок', d: 'M-6 30L-4 12C-24 10 -34 -6 -26 -22C-20 -10 -12 -6 -6 -8C-10 -20 -6 -34 6 -34C14 -34 18 -28 18 -22L27 -18L18 -14C20 -2 14 10 4 12L6 30Z M1 -33L3 -44L8 -36L12 -44L14 -33Z M-3 30h6v15h-6z',
      l: 'M8 -26a1.5 1.5 0 1 0 0.1 0 M-18 -8Q-10 0 -2 -2' },
    // Ствол — тепло сегодня
    { id: 'bell', tier: 'trunk', name: 'колокольчик', d: 'M0 -38C22 -38 22 -5 25 18L38 30H-38L-25 18C-22 -5 -22 -38 0 -38Z' + circ(0, 36, 7), l: 'M-22 12Q0 18 22 12 M-6 -44h12' },
    { id: 'house', tier: 'trunk', name: 'пряничный домик', d: 'M0 -42L38 -8H30V38H-30V-8H-38Z', h: 'M-8 14h16v24h-16z',
      l: 'M-34 -8L-28 -3L-22 -8L-16 -3L-10 -8L-4 -3L2 -8L8 -3L14 -8L20 -3L26 -8 M-22 2h10v10h-10z M-17 2v10 M-22 7h10' },
    { id: 'heart', tier: 'trunk', name: 'сердце', d: 'M0 -18C15 -48 55 -30 40 0C30 20 8 30 0 42C-8 30 -30 20 -40 0C-55 -30 -15 -48 0 -18Z', l: 'M-20 -14Q-28 0 -16 12' },
    { id: 'mitten', tier: 'trunk', name: 'варежка', d: 'M-20 42L-22 -15C-22 -45 22 -45 22 -15L24 0C42 -12 48 5 25 18L22 42Z', l: 'M-21 28H23 M-21 34H23' },
    { id: 'lantern', tier: 'trunk', name: 'фонарик', d: 'M-10 -44h20v8h-20z M-18 -36H18L26 -26V28L18 38H-18L-26 28V-26Z', l: 'M-26 -10H26 M-26 12H26 M0 -36V38' },
    { id: 'ball', tier: 'trunk', name: 'шар', d: circ(0, 4, 37) + 'M-8 -40h16v8h-16z', l: 'M-36 4Q0 18 36 4' },
    { id: 'cocoa', tier: 'trunk', name: 'чашка какао', d: 'M-30 -8H22V14C22 34 -30 34 -30 14Z M22 -2C40 -4 40 22 22 20V14C31 15 31 3 22 4Z M-40 33H32C28 41 -36 41 -40 33Z',
      l: 'M-14 -14C-20 -22 -8 -28 -14 -36 M0 -14C-6 -22 6 -28 0 -36' },
    { id: 'book', tier: 'trunk', name: 'книжка', d: 'M-38 -26C-19 -33 -6 -31 0 -24C6 -31 19 -33 38 -26V30C19 24 6 26 0 32C-6 26 -19 24 -38 30Z',
      l: 'M0 -24V32 M-30 -14Q-16 -18 -6 -13 M-30 -2Q-16 -6 -6 -1 M6 -13Q16 -18 30 -14 M6 -1Q16 -6 30 -2' },
    { id: 'stocking', tier: 'trunk', name: 'чулок', d: 'M-8 -32H24V6C24 26 10 42 -12 42C-35 42 -38 18 -22 12L-8 4Z M-12 -44h40v14h-40z', l: 'M-26 30Q-18 36 -8 34' },
    { id: 'gift', tier: 'trunk', name: 'коробочка-подарок', d: 'M-32 -10h64v48h-64z M-36 -23h72v14h-72z M0 -23C-10 -42 -32 -38 -18 -24Z M0 -23C10 -42 32 -38 18 -24Z', l: 'M0 -23V38' },
    { id: 'kitten', tier: 'trunk', name: 'котёнок', d: 'M-20 40C-30 20 -24 0 -14 -6C-22 -14 -22 -30 -18 -41L-8 -29C-3 -31 3 -31 8 -29L18 -41C22 -30 22 -14 14 -6C24 0 30 20 20 40Z M18 36C38 34 45 16 35 5C40 18 34 28 18 30Z',
      l: 'M-8 -18l4 2 M8 -18l-4 2 M0 -12v3 M-6 -8l-10 -2 M6 -8l10 -2' },
    { id: 'housekey', tier: 'trunk', name: 'ключик от дома', d: circ(-22, -8, 18) + 'M-6 -13H40V-4H-6Z M28 -4h7v13h-7z M16 -4h7v9h-7z', h: circ(-22, -8, 7) },
    // Крона — мечта, небо
    { id: 'star', tier: 'crown', name: 'звезда', d: (function () { var s = '', i, r, a; for (i = 0; i < 10; i++) { r = i % 2 ? 19 : 47; a = -Math.PI / 2 + i * Math.PI / 5; s += (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r + 3).toFixed(1); } return s + 'Z'; })() },
    { id: 'bird', tier: 'crown', name: 'птичка', d: 'M-33 8a30 18 0 1 0 60 0a30 18 0 1 0 -60 0Z' + circ(25, -10, 12) + 'M35 -11L48 -6L35 -5Z M-27 5L-49 -12L-45 10L-27 15Z M-10 0C0 -40 12 -35 12 -5Z', l: 'M27 -13a1.5 1.5 0 1 0 0.1 0' },
    { id: 'fairy', tier: 'crown', name: 'фея-ангел', d: 'M0 -18L20 42H-20Z' + circ(0, -27, 10) + 'M0 -10C-25 -48 -50 -20 -28 5Z M0 -10C25 -48 50 -20 28 5Z', l: 'M-10 -38Q0 -44 10 -38 M-14 24H14' },
    { id: 'moon', tier: 'crown', name: 'месяц', d: 'M8 -42A42 42 0 1 0 8 42A33 33 0 1 1 8 -42Z', l: 'M-20 -6a2 2 0 1 0 0.1 0' },
    { id: 'icicle', tier: 'crown', name: 'сосулька', d: 'M-15 -40H15L9 -15L6 10L0 48L-6 10L-9 -15Z', l: 'M-6 -30L0 -10L-3 20' },
    { id: 'flake', tier: 'crown', name: 'снежинка', d: flakePath() },
    { id: 'balloon', tier: 'crown', name: 'воздушный шар', d: 'M0 -44C28 -44 36 -14 22 8L9 22H-9L-22 8C-36 -14 -28 -44 0 -44Z M-10 32h20v12h-20z', l: 'M-8 22L-8 32 M8 22L8 32 M0 -44V22 M-16 -38Q-26 -6 -9 22 M16 -38Q26 -6 9 22' },
    { id: 'boat', tier: 'crown', name: 'кораблик', d: 'M-42 14H42L29 34H-29Z M-2 10V-44L32 6Z M-7 10V-30L-32 8Z', l: 'M-4 -44l-6 -4' },
    { id: 'feather', tier: 'crown', name: 'перо', d: 'M24 -46C-12 -32 -26 4 -20 34L-27 47L-22 48L-15 37C11 30 31 -6 24 -46Z', l: 'M22 -40Q2 0 -20 44 M6 -22l12 -4 M0 -8l14 -2 M-6 8l14 0' },
    { id: 'butterfly', tier: 'crown', name: 'бабочка', d: 'M0 -4C-10 -30 -44 -42 -41 -12C-38 2 -18 4 0 0Z M0 -4C10 -30 44 -42 41 -12C38 2 18 4 0 0Z M0 2C-14 6 -37 14 -29 30C-21 41 -6 22 0 6Z M0 2C14 6 37 14 29 30C21 41 6 22 0 6Z M-3 -16h6v36h-6z',
      l: 'M-2 -16Q-8 -28 -12 -32 M2 -16Q8 -28 12 -32' },
    { id: 'comet', tier: 'crown', name: 'комета', d: circ(18, -18, 16) + 'M5 -29C-11 -11 -31 19 -46 42C-22 26 6 6 31 -5Z', l: 'M-4 -14L-30 22 M10 -6L-20 30' },
    { id: 'doorkey', tier: 'crown', name: 'ключ к новой двери', d: circ(0, -28, 16) + 'M-4 -14H4V44H-4Z M4 24h15v7h-15z M4 35h11v7h-11z', h: circ(0, -28, 7), l: 'M-8 -12h16' }
  ];
  var TOY = {}; TOYS.forEach(function (t) { TOY[t.id] = t; });
  var TIERS = [['roots', 'Корни'], ['trunk', 'Ствол'], ['crown', 'Крона']];
  // Ярусы по высоте ёлки (0 — макушка, 1 — нижний край): крона, ствол, корни
  var BAND = { crown: [0.1, 0.38], trunk: [0.38, 0.68], roots: [0.68, 0.96] };
  var SEAL_COL = ['#c0453c', '#ece6d8', '#3f6fc4', '#e2b13a'];

  /* ================= Заготовка (её решения; всё правится в панели → «Ёлка») ================= */
  var DEF = {
    on: false,
    from: '2026-12-15', star: '2026-12-21', balls: '2026-12-25', night: '2026-12-31', to: '2027-01-03',
    video: { wide: '', tall: '' }, poster: { wide: '', tall: '' },
    // Где ёлка на видео/картинке: макушка (t), левый (l) и правый (r) нижние края — доли ширины и высоты кадра
    marks: { wide: { tx: 0.5, ty: 0.16, lx: 0.33, ly: 0.9, rx: 0.67, ry: 0.9 }, tall: { tx: 0.5, ty: 0.2, lx: 0.14, ly: 0.82, rx: 0.86, ry: 0.82 } },
    tiers: { roots: { q: 'Поблагодари тех, кто был до тебя' }, trunk: { q: 'За что ты благодаришь сегодня?' }, crown: { q: 'Чего ты желаешь миру?' } },
    toysOff: [],
    palette: ['#1636b8', '#e8d6a8', '#ff8a1e', '#c33a2b', '#f3f6ff', '#2f7a5a', '#7a3cc8', '#2a9fd6', '#d4af37', '#8fd3ff'],
    perDay: 3,
    ballsN: 13,
    oracles: [],
    her: [{ text: 'Пусть в новом году каждое твоё зеркало отвечает тебе светом.', sign: '' }],
    herSign: 'Елена · 13 MIRRORS',
    wishes: [],
    toys: [],
    sound: 'glass',
    // Снег кодом поверх видео (её решение 30.11 вечер): few / mid / many
    snow: 'mid',
    // Луч сверху — кодом, цвет по печати дня: [красный, белый, синий, жёлтый]; power — яркость %, weak — до звезды, % от полной; width — ширина %
    ray: { colors: ['#ff8fa6', '#dfe6ff', '#8ec8ff', '#ffd27a'], power: 100, weak: 25, width: 100 },
    share: { image: '', title: 'Я наряжаю ёлку в 13 MIRRORS', text: 'Наряжаем ёлку вместе — повесь свою игрушку ✦' },
    texts: {}
  };
  var TX = {
    brand: '13 MIRRORS', title: 'Наряжаем ёлку',
    subBefore: 'Ёлку начнём наряжать {from} ✦', subLive: 'Повесь игрушку и подумай о своём ✦', subNight: 'Ёлка горит — с Новым годом ✦',
    subArchive: 'Ёлка {year} · так мы нарядили её вместе',
    back: '← Витрина', where: '✦ Где мои?', whereNone: 'Твоих игрушек на этой ёлке пока нет.',
    open: '✦ Повесить игрушку', close: 'Свернуть',
    tabStar: '✦ Звезда', colors: 'Цвет', pattern: 'Узор', turn: '↻ Повернуть калейдоскоп', initial: 'Инициал', initialPh: 'буква',
    seal: 'Знак', sealNone: 'без знака', sealFind: 'узнать свой кин', sealDate: 'Дата рождения', sealGo: 'Узнать',
    sealNote: 'Дата рождения остаётся на твоём телефоне — на ёлку уходит только знак.',
    hang: 'Повесить на ветку →', left: 'Сегодня можно повесить ещё {n}', leftNone: 'На сегодня игрушки кончились — завтра будут новые ✦',
    place: 'Нажми на ветку в ярусе «{tier}»', placeHere: 'Повесить здесь ✓', placeCancel: 'Отмена',
    hung: 'Твоя игрушка на ветке ✦', hungNote: 'Она светится золотой ниткой — найдёшь её кнопкой «Где мои?».',
    starQ: 'Загадай желание — и коснись звезды на верхушке', starPh: 'Моё желание…', starGo: 'Отправить к звезде ✦',
    starBefore: 'Звезда загорится {star} — в день зимнего солнцестояния.', starDone: 'Звезда услышала ✦', starSecret: 'Желание осталось между тобой и звездой.',
    wishAll: 'Повесить это желание на ёлку для всех', wishAllQ: 'Пожелание для всех — мандарином на ёлке', wishPh: 'Пожелание всем, кто увидит ёлку…',
    signPh: 'Подпись (если хочешь)', wishSend: 'Повесить для всех', wishDone: 'Пожелание принято ✦',
    wishDoneNote: 'Его прочитают и повесят на ёлку мандарином — в ближайший вечер, в 21:00 по Москве.',
    left200: 'осталось {n}',
    ballBefore: 'Шары-зеркала оттают {balls} ✦', ballToday: 'Пожелание на сегодня', ballOther: 'Сегодняшнее пожелание уже проступило — остальные шары оттают завтра ✦',
    ballAgain: 'Перечитать', ballEmpty: 'Все пожелания уже открылись тебе ✦',
    herMark: '✦ пожелание от 13 MIRRORS', mandarin: 'Пожелание с ёлки',
    toyBy: 'Игрушка с ёлки', toyMine: 'Твоя игрушка', share: 'Поделиться', saveImg: 'Сохранить картинку моей ёлки', copied: 'Ссылка скопирована ✦',
    mute: 'Без звука', unmute: 'Со звуком', ok: 'Хорошо', err: 'Не получилось — проверь интернет и попробуй ещё раз.', many: 'Сегодня с этого телефона уже повешено три игрушки — завтра можно ещё.',
    rayDay: 'Сегодня {seal}', rayKin: 'узнать свой кин',
    closed: 'Ёлку уже не наряжают — она в архиве.', preview: 'Это проверка в панели: игрушка и пожелание никуда не уходят.'
  };
  // 108 пожеланий для шаров-зеркал (написаны для неё 30.11 — метафоры в духе китайской и суфийской мудрости, свои строки)
  var ORACLES = [
    'Река не спорит с камнем — она ему поёт и всё равно находит путь. Пусть и твой путь будет песней.',
    'Луна не торопит прилив — и он приходит в свой час. Пусть всё твоё приходит вовремя.',
    'Протри зеркало сердца тёплым дыханием — и в нём отразится небо.',
    'Даже самой долгой ночью бамбук растёт. Пусть твой рост будет тихим и верным.',
    'Сердце — сад: что поливаешь, то и цветёт. Пусть в твоём саду зацветёт радость.',
    'Чистое зеркало не выбирает, что отражать, — оно просто светится. Пусть тебе будет легко светиться.',
    'Пусть твоя чаша будет полна ровно настолько, чтобы в ней отражалась луна.',
    'Ветер не держит лепестки — и поэтому они танцуют. Пусть отпущенное станет танцем.',
    'Капля за каплей наполняется кувшин. Пусть маленькие шаги приведут тебя к большому.',
    'От одной свечи в окне светлеет вся улица. Пусть твоё тепло будет видно издалека.',
    'Тот, кто смотрит в спокойную воду, видит своё лицо. Пусть тебе будет даровано спокойствие.',
    'Гору не сдвинуть криком, но тропинка её огибает. Пусть ты найдёшь свою тропинку.',
    'Пусть сердце станет таким просторным, чтобы в нём уместились и небо, и чашка чая.',
    'Сосна зимой не жалуется на снег — она держит его, как дар. Пусть и тяжесть обернётся даром.',
    'Зеркало полируют не ради блеска, а ради правды. Пусть правда будет к тебе нежной.',
    'Птица поёт не потому, что знает ответ, а потому, что у неё есть песня. Пой свою.',
    'Пусть дверь, в которую ты постучишь, окажется открытой изнутри.',
    'Самый короткий путь к другому сердцу проходит через своё. Пусть он начнётся с бережности к себе.',
    'Колодец полон не тем, что в него налили, а тем, что бьёт из глубины. Пусть твой родник не иссякнет.',
    'Снег ложится на каждую ветку поровну. Пусть и тебе достанется полная мера тишины.',
    'Пусть в новом году ты встретишь того, в чьих глазах увидишь свой свет.',
    'Мудрый не гонится за луной в реке — он поднимает глаза. Пусть ты увидишь главное.',
    'Шёлк рождается из терпения. Пусть твоё терпение сплетётся в красоту.',
    'Пыль на зеркале — не зеркало. Пусть всё лишнее сдует новогодний ветер.',
    'Пусть каждое утро приносит тебе одну ясную мысль и одну тёплую встречу.',
    'Тростник гнётся под бурей и выпрямляется. Пусть твоя гибкость будет твоей силой.',
    'Сердце, отполированное любовью, отражает Возлюбленного. Пусть в тебе отражается свет.',
    'Чай раскрывается в горячей воде. Пусть трудное раскроет в тебе аромат.',
    'Пусть твои корни будут глубокими, а ветви — свободными.',
    'Гора отражается в озере, не теряя себя. Пусть и ты, отражая других, остаёшься собой.',
    'Пусть радость найдёт тебя даже там, где её не ждали.',
    'Ночь темнее всего перед тем, как зажечь звёзды. Пусть твои звёзды зажгутся.',
    'Путник с фонарём освещает дорогу и тем, кто идёт следом. Неси свой фонарь.',
    'Лотос растёт из ила и остаётся чистым. Пусть пройденное станет почвой для твоего цветения.',
    'Пусть в доме твоём пахнет хлебом, а в сердце — весной.',
    'Тишина — тоже ответ. Пусть ты услышишь в ней своё.',
    'Рыба не замечает воды. Пусть ты заметишь, как много вокруг тебя любви.',
    'Пусть твой год будет как хорошая чашка чая: тёплый, неспешный и с послевкусием благодарности.',
    'Огонь в очаге не кричит о себе — он греет. Пусть твоё тепло будет замечено.',
    'Зеркало, повёрнутое к солнцу, само становится солнцем. Повернись к свету.',
    'Пусть всё, что ты сеешь сегодня, взойдёт в свой срок.',
    'Дракон спит в каждом зерне. Пусть твоё зерно проснётся.',
    'Кто умеет ждать, к тому весна приходит сама. Пусть твоё ожидание будет лёгким.',
    'Пусть твои слова будут как снег: мягкими, чистыми и падающими вовремя.',
    'Облака проходят — небо остаётся. Пусть ты помнишь о своём небе.',
    'Пусть сердце твоё звенит, как стеклянный колокольчик, от каждого доброго прикосновения.',
    'Кувшин ценен пустотой внутри. Пусть в тебе найдётся место для нового.',
    'Пусть каждое «спасибо», сказанное тобой, вернётся к тебе улыбкой.',
    'Мост строят с двух берегов. Пусть тебе навстречу всегда кто-то идёт.',
    'Пусть самое тёмное зеркало в тебе однажды покажет звезду.',
    'Пусть ветер удачи будет попутным, а парус — твоим.',
    'Слива цветёт в снегу, не дожидаясь весны. Пусть твоя радость не ждёт разрешения.',
    'Пусть в новом году ты чаще слышишь своё сердце, чем чужие голоса.',
    'Кто знает дорогу — дойдёт; кто знает себя — засияет. Пусть тебе откроется твой свет.',
    'Солнце не просит у цветка благодарности. Пусть ты будешь щедрым светом и легко принимаешь чужой.',
    'Пусть каждая твоя дорога ведёт домой — к себе.',
    'Звезда далека, но её свет уже у тебя на ладони. Пусть далёкое станет близким.',
    'Пусть трудное станет мудростью, а светлое — опорой.',
    'Пусть зеркало твоего сердца будет ясным, как утро после снегопада.',
    'Вода огибает, но не сдаётся. Пусть у тебя будут её упорство и мягкость.',
    'Пусть у тебя будет время смотреть на огонь, на воду и на тех, кого любишь.',
    'Ласточка возвращается к своему гнезду. Пусть всё доброе возвращается к тебе.',
    'В каждой снежинке — целая зима. Пусть в каждом дне — целое счастье.',
    'Пусть твои шаги будут лёгкими, а следы — тёплыми.',
    'Сад не цветёт весь сразу. Пусть ты радуешься каждому цветку в его время.',
    'Пусть тот, кто ищет тебя с любовью, легко тебя найдёт.',
    'Даже маленький фонарик прогоняет темноту из целой комнаты. Пусть твой свет будет смелым.',
    'Пусть твоё сердце будет домом, в котором хорошо жить.',
    'Река течёт к морю, не сомневаясь. Пусть и твоё течение будет уверенным.',
    'Пусть каждое зеркало, в которое ты посмотришь, улыбнётся тебе в ответ.',
    'Корни пьют из темноты, чтобы крона пила из солнца. Пусть твоё тёмное питает светлое.',
    'Пусть в новом году ты встретишь чудо — и узнаешь его.',
    'Ткач не видит узора, пока ткёт. Пусть узор твоей жизни однажды тебя восхитит.',
    'Пусть твоя тишина будет полной, а не пустой.',
    'Журавль летит высоко, потому что не несёт лишнего. Пусть тебе будет легко отпускать.',
    'Пусть твоя надежда будет как звезда на верхушке ели: видна из любого угла.',
    'Ключ не спорит с замком — он ему подходит. Пусть всё нужное подойдёт тебе.',
    'Пусть то, что ты ищешь, уже ищет тебя.',
    'Клён сбрасывает листья без сожаления — и весной зеленеет. Пусть отпущенное освободит место.',
    'Пусть рядом будут те, с кем можно молчать и чувствовать, что сказано всё.',
    'Луна в каждой луже — целая. Пусть и в малом ты видишь целое.',
    'Пусть твоё сердце будет садом, где гостю всегда найдётся скамейка.',
    'Не ищи воду — береги жажду: она сама приведёт к роднику.',
    'Пусть год будет щедр на рассветы, которые ты успеешь увидеть.',
    'Зеркало не хранит вчерашних отражений. Пусть ты входишь в новый год с чистым сердцем.',
    'Пусть всё, что ты делаешь с любовью, растёт, как ель, — к звезде.',
    'Ветер находит каждую щель, свет — каждое окно. Пусть свет найдёт твоё.',
    'Пусть твоих сил хватит на важное, а неважное отпустит само.',
    'Тигр не прячет полос. Пусть ты не прячешь своей красоты.',
    'Пусть в твоём новом году будет много «впервые».',
    'Горный ручей звенит, потому что встречает камни. Пусть трудности делают тебя звонче.',
    'Пусть твоя благодарность будет мостом между тем, что было, и тем, что будет.',
    'Сердце видит то, что скрыто от глаз. Пусть оно ведёт тебя.',
    'Пусть каждая зима в твоей жизни заканчивается весной.',
    'Мёд собирается по капле с тысячи цветов. Пусть твоя радость собирается из мелочей.',
    'Пусть тебе снятся сны, после которых хочется жить.',
    'Полная луна не спешит убывать. Пусть твоё счастье задерживается подольше.',
    'Пусть в каждом зеркале ты встречаешь друга.',
    'Кто сажает сад, дарит тень тем, кого не встретит. Пусть твоё добро прорастёт далеко.',
    'Пусть всё лишнее растает, как иней на этом шаре, а главное — засияет.',
    'Утренний колокол звучит для всех, но слышит его тот, кто проснулся. Пусть ты услышишь свой.',
    'Пусть твоё сердце будет зеркалом, в котором другим хочется стать лучше.',
    'Снег укрывает землю не навсегда — он хранит её до весны. Пусть и твоя пауза будет бережной.',
    'Пусть удача стучит в твою дверь так часто, что ты привыкнешь её открывать.',
    'Птица садится на тонкую ветку, не боясь: она доверяет крыльям. Доверяй своим.',
    'Пусть твоих чудес хватит и тебе, и тем, кто рядом.',
    'Свет звезды идёт к нам тысячи лет — и всё-таки приходит. Пусть всё, чего ты ждёшь, придёт.',
    'Пусть зеркало твоего сердца отражает то, что делает тебя живым и светлым.'
  ];
  DEF.oracles = ORACLES.slice();

  /* ================= Рисование ================= */
  var P2D = {};
  function path(d) { return P2D[d] || (P2D[d] = new Path2D(d)); }
  function rnd(seed) { var s = (seed >>> 0) % 2147483647 || 7; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function shade(h, k) {
    var n = parseInt(String(h || '#888888').slice(1), 16) || 0;
    return 'rgb(' + ((n >> 16) * k | 0) + ',' + ((n >> 8 & 255) * k | 0) + ',' + ((n & 255) * k | 0) + ')';
  }
  // Игрушка в точке (X, Y), «радиус» s: форма + калейдоскоп внутри (зерно p, цвета c1/c2) + золотой контур, инициал, знак печати
  function drawToy(x, t, X, Y, s, p, c1, c2, o) {
    o = o || {};
    var T = TOY[t] || TOY.ball, k = s / 50;
    x.save(); x.translate(X, Y); x.scale(k, k);
    var sh = path(T.d);
    if (o.mine) { x.shadowColor = 'rgba(255,226,150,.95)'; x.shadowBlur = 30 * (o.glow || 1); } else { x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = 10; }
    x.fillStyle = c1; x.fill(sh); x.shadowBlur = 0;
    x.save(); x.clip(sh);
    // калейдоскоп: n-кратная симметрия с зеркалом, из зерна p
    var r = rnd(p || 1), n = 6 + Math.floor(r() * 3) * 2, i, kk, m;
    var bg = x.createRadialGradient(0, 4, 0, 0, 4, 52); bg.addColorStop(0, c2); bg.addColorStop(0.55, c1); bg.addColorStop(1, shade(c1, 0.42));
    x.fillStyle = bg; x.fillRect(-60, -60, 120, 120);
    var parts = []; for (i = 0; i < 11; i++) parts.push([r() * 46, (r() - 0.5) * 0.5, 4 + r() * 11, r() < 0.5 ? 0 : 1, r()]);
    x.globalAlpha = 0.85;
    for (kk = 0; kk < n; kk++) for (m = 0; m < 2; m++) {
      x.save(); x.translate(0, 4); x.rotate(kk * 2 * Math.PI / n); if (m) x.scale(1, -1);
      parts.forEach(function (q) {
        var a = q[1] * Math.PI / n, d = q[0], rr = q[2], px = Math.cos(a) * d, py = Math.sin(a) * d;
        x.fillStyle = q[3] ? c2 : (q[4] < 0.5 ? 'rgba(255,255,255,.6)' : '#fff6dc');
        x.beginPath();
        if (q[4] < 0.35) x.ellipse(px, py, rr, rr * 0.45, a, 0, 7);
        else if (q[4] < 0.7) x.arc(px, py, rr * 0.5, 0, 7);
        else { x.moveTo(px, py - rr * 0.6); x.lineTo(px + rr * 0.4, py); x.lineTo(px, py + rr * 0.6); x.lineTo(px - rr * 0.4, py); }
        x.fill();
      });
      x.restore();
    }
    x.globalAlpha = 1;
    var hg = x.createRadialGradient(-17, -20, 0, -17, -20, 36); hg.addColorStop(0, 'rgba(255,255,255,.7)'); hg.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = hg; x.fillRect(-60, -60, 120, 120);
    x.restore();
    if (T.h) { x.save(); x.globalCompositeOperation = 'destination-out'; x.fill(path(T.h)); x.restore(); }
    x.lineJoin = 'round'; x.lineCap = 'round';
    x.strokeStyle = o.mine ? '#ffe7a8' : 'rgba(232,214,168,.95)'; x.lineWidth = Math.max(1.1 / k, 2.4); x.stroke(sh);
    if (T.h) x.stroke(path(T.h));
    if (T.l) { x.strokeStyle = 'rgba(255,240,205,.85)'; x.lineWidth = Math.max(0.9 / k, 1.8); x.stroke(path(T.l)); }
    x.restore();
    if (o.ini) {
      x.save(); x.font = Math.round(s * 0.78) + 'px "Marck Script",cursive'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.lineWidth = Math.max(1, s * 0.1); x.strokeStyle = 'rgba(20,14,40,.65)'; x.strokeText(o.ini, X, Y + s * 0.1);
      x.fillStyle = '#fff6dc'; x.shadowColor = 'rgba(255,220,150,.8)'; x.shadowBlur = s * 0.25; x.fillText(o.ini, X, Y + s * 0.1); x.restore();
    }
    if (o.seal) {
      var sr = Math.max(4, s * 0.26), sx = X + s * 0.62, sy = Y + s * 0.62, img = o.sealImg;
      x.save(); x.beginPath(); x.arc(sx, sy, sr, 0, 7); x.fillStyle = SEAL_COL[(o.seal - 1) % 4]; x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 3; x.fill();
      x.shadowBlur = 0; x.lineWidth = Math.max(0.8, sr * 0.14); x.strokeStyle = '#e8d6a8'; x.stroke();
      if (img && img.complete && img.naturalWidth) { x.clip(); x.drawImage(img, sx - sr, sy - sr, sr * 2, sr * 2); }
      else if (sr >= 6) { x.fillStyle = (o.seal - 1) % 4 === 1 || (o.seal - 1) % 4 === 3 ? '#2a2414' : '#fff'; x.font = '600 ' + Math.round(sr * 1.05) + 'px Georgia,serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(o.seal), sx, sy + sr * 0.05); }
      x.restore();
    }
  }
  function drawMandarin(x, X, Y, r, her) {
    x.save();
    var g = x.createRadialGradient(X - r * 0.35, Y - r * 0.4, r * 0.1, X, Y, r);
    g.addColorStop(0, '#ffc372'); g.addColorStop(0.5, '#ff8a1e'); g.addColorStop(1, '#b84a06');
    x.shadowColor = her ? 'rgba(255,200,90,.95)' : 'rgba(255,140,40,.6)'; x.shadowBlur = r * (her ? 1.6 : 0.9);
    x.fillStyle = g; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); x.shadowBlur = 0;
    var rr = rnd(Math.round(X * 7 + Y * 13)), i, a, d;
    for (i = 0; i < r * 2; i++) { a = rr() * 7; d = rr() * r * 0.9; x.fillStyle = 'rgba(120,40,0,.22)'; x.fillRect(X + Math.cos(a) * d, Y + Math.sin(a) * d, 1.1, 1.1); }
    // листик: у её мандаринов — золотой со звёздочкой
    x.fillStyle = her ? '#e6c46a' : '#3f7a4a'; x.beginPath(); x.ellipse(X + r * 0.32, Y - r * 0.98, r * 0.5, r * 0.19, -0.5, 0, 7); x.fill();
    if (her) star4(x, X + r * 0.82, Y - r * 1.2, r * 0.42, 1, '#fff3cf');
    x.restore();
  }
  function star4(x, X, Y, r, a, col) {
    x.save(); x.translate(X, Y); x.globalAlpha = a; x.shadowColor = col || '#fff3cf'; x.shadowBlur = r * 1.3; x.fillStyle = '#fff8e4';
    x.beginPath(); for (var i = 0; i < 8; i++) { var rr = i % 2 ? r * 0.18 : r, an = i * Math.PI / 4 - Math.PI / 2; x.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } x.fill(); x.restore();
  }
  // Шар-зеркало «белое золото»: в инее (frost 0…1), по нему пробегает блик (shine 0…1)
  function drawBall(x, X, Y, r, frost, shine) {
    x.save();
    x.strokeStyle = 'rgba(232,214,168,.6)'; x.lineWidth = 1; x.beginPath(); x.moveTo(X, Y - r); x.lineTo(X, Y - r * 1.7); x.stroke();
    var g = x.createRadialGradient(X - r * 0.35, Y - r * 0.4, r * 0.05, X, Y, r);
    g.addColorStop(0, '#fffdf4'); g.addColorStop(0.35, '#efe2bd'); g.addColorStop(0.75, '#bba373'); g.addColorStop(1, '#6e5d3a');
    x.shadowColor = 'rgba(232,214,168,.55)'; x.shadowBlur = r * 0.9; x.fillStyle = g; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); x.shadowBlur = 0;
    x.save(); x.beginPath(); x.arc(X, Y, r, 0, 7); x.clip();
    var rg = x.createLinearGradient(X, Y + r * 0.1, X, Y + r); rg.addColorStop(0, 'rgba(20,50,170,0)'); rg.addColorStop(0.5, 'rgba(20,50,170,.32)'); rg.addColorStop(1, 'rgba(10,25,90,.55)');
    x.fillStyle = rg; x.fillRect(X - r, Y, 2 * r, r);
    if (frost > 0) {
      var R = rnd(Math.round(X * 3 + Y * 5)), i, a, d;
      x.globalAlpha = frost;
      for (i = 0; i < r * 3; i++) { a = R() * 7; d = Math.sqrt(R()) * r; x.fillStyle = 'rgba(255,255,255,' + (R() * 0.75) + ')'; x.fillRect(X + Math.cos(a) * d, Y + Math.sin(a) * d, R() * 1.6 + 0.4, R() * 1.6 + 0.4); }
      x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = 0.6;
      for (i = 0; i < 5; i++) { a = R() * 7; var px = X + Math.cos(a) * r * 0.6, py = Y + Math.sin(a) * r * 0.6, s2; x.beginPath(); x.moveTo(px, py); for (s2 = 0; s2 < 4; s2++) { px += (R() - 0.5) * r * 0.4; py += (R() - 0.5) * r * 0.4; x.lineTo(px, py); } x.stroke(); }
      x.globalAlpha = 1;
    }
    if (shine > 0 && shine < 1) {
      var sx = X - r * 1.4 + shine * r * 2.8, sg = x.createLinearGradient(sx - r * 0.4, Y - r, sx + r * 0.4, Y + r);
      sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.5, 'rgba(255,255,255,.7)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = sg; x.fillRect(X - r, Y - r, 2 * r, 2 * r);
    }
    x.restore();
    x.fillStyle = '#d1b988'; x.fillRect(X - r * 0.18, Y - r * 1.08, r * 0.36, r * 0.18);
    x.restore();
  }
  // Ёлка, если видео и картинки ещё нет: синяя, лазурит с золотыми прожилками, иней, луч света сверху
  function drawTree(x, W, H, G) {
    var g = x.createRadialGradient(W / 2, H * 0.4, 0, W / 2, H * 0.4, Math.max(W, H) * 0.8);
    g.addColorStop(0, '#0d2068'); g.addColorStop(0.5, '#050d33'); g.addColorStop(1, '#01030d');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    var R = rnd(11), cx = G.tx, top = G.ty, base = (G.ly + G.ry) / 2, S = base - top, hw0 = (G.rx - G.lx) / 2, i, t, k;
    var lg = x.createLinearGradient(0, 0, 0, base);
    lg.addColorStop(0, 'rgba(200,215,255,.2)'); lg.addColorStop(1, 'rgba(200,215,255,0)');
    x.fillStyle = lg; x.beginPath(); x.moveTo(cx - S * 0.06, 0); x.lineTo(cx + S * 0.06, 0); x.lineTo(cx + hw0 * 1.5, base + S * 0.1); x.lineTo(cx - hw0 * 1.5, base + S * 0.1); x.fill();
    for (i = 0; i < 220; i++) { x.fillStyle = 'rgba(232,214,168,' + (R() * 0.4) + ')'; x.fillRect(R() * W, R() * H * 0.85, R() * 1.3 + 0.3, R() * 1.3 + 0.3); }
    // снежный холм
    var sg = x.createLinearGradient(0, base - S * 0.05, 0, H); sg.addColorStop(0, '#b9c8ee'); sg.addColorStop(1, '#3e4f86');
    x.fillStyle = sg; x.beginPath(); x.moveTo(0, H); x.lineTo(0, base + S * 0.06); x.bezierCurveTo(W * 0.3, base - S * 0.02, W * 0.7, base - S * 0.02, W, base + S * 0.06); x.lineTo(W, H); x.fill();
    x.fillStyle = '#1b1430'; x.fillRect(cx - S * 0.035, base - S * 0.04, S * 0.07, S * 0.07);
    var tiers = 7, br = [];
    for (t = 0; t < tiers; t++) {
      var y0 = top + S * (0.0 + t * 0.125), y1 = top + S * (0.2 + t * 0.123), hw = hw0 * (0.22 + t * 0.13);
      var tg = x.createLinearGradient(cx - hw, 0, cx + hw, 0);
      tg.addColorStop(0, '#071750'); tg.addColorStop(0.4, '#1a3cc0'); tg.addColorStop(0.55, '#2146d0'); tg.addColorStop(1, '#061245');
      x.fillStyle = tg; x.beginPath(); x.moveTo(cx, y0); x.quadraticCurveTo(cx - hw * 0.4, (y0 + y1) / 2, cx - hw, y1);
      var n = 4 + t; for (k = 0; k <= n; k++) x.lineTo(cx - hw + 2 * hw * k / n, y1 + (k % 2 ? -S * 0.012 : S * 0.016));
      x.quadraticCurveTo(cx + hw * 0.4, (y0 + y1) / 2, cx, y0); x.fill(); br.push([y0, y1, hw]);
      for (k = 0; k < hw * 1.4; k++) { x.fillStyle = 'rgba(225,236,255,' + (R() * 0.7) + ')'; x.fillRect(cx - hw + R() * 2 * hw, y1 - R() * S * 0.02, R() * 2 + 0.4, R() * 2 + 0.4); }
    }
    // золотые прожилки
    x.save(); x.shadowColor = 'rgba(232,190,110,.9)'; x.shadowBlur = 5;
    for (i = 0; i < 30; i++) {
      var b = br[Math.floor(R() * tiers)], yy = b[0] + (b[1] - b[0]) * (0.3 + R() * 0.65), fr = (yy - b[0]) / (b[1] - b[0]), half = b[2] * fr * 0.9, px = cx - half + R() * 2 * half;
      x.strokeStyle = 'rgba(225,200,130,' + (0.45 + R() * 0.5) + ')'; x.lineWidth = R() * 1.3 + 0.4; x.beginPath(); x.moveTo(px, yy);
      for (k = 0; k < 5; k++) { px += (R() - 0.5) * S * 0.05; yy += (R() - 0.3) * S * 0.02; x.lineTo(px, yy); } x.stroke();
    }
    x.restore();
    return br;
  }

  // Звон: стеклянный колокольчик — синтез (без файлов), только по нажатию. Три вида: glass, crystal, bell.
  var AC = null;
  function chime(kind, when, pitch) {
    if (!kind || kind === 'off') return;
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
    } catch (e) { return; }
    var t0 = AC.currentTime + (when || 0), f0 = (pitch || 1) * (kind === 'bell' ? 1046.5 : kind === 'crystal' ? 1975.5 : 1568);
    var parts = kind === 'bell' ? [[1, 0.5, 2.4], [2.0, 0.22, 1.6], [3.01, 0.14, 1.1], [4.2, 0.08, 0.7], [5.43, 0.05, 0.5]]
      : kind === 'crystal' ? [[1, 0.42, 1.6], [2.76, 0.18, 0.9], [5.4, 0.09, 0.5], [8.93, 0.04, 0.3]]
      : [[1, 0.45, 1.9], [2.32, 0.2, 1.2], [4.25, 0.1, 0.7], [6.63, 0.05, 0.4]];
    var out = AC.createGain(); out.gain.value = 0.22; out.connect(AC.destination);
    parts.forEach(function (p) {
      var o = AC.createOscillator(), g = AC.createGain();
      o.type = 'sine'; o.frequency.value = f0 * p[0] * (1 + (Math.random() - 0.5) * 0.002);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(p[1], t0 + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t0 + p[2]);
      o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + p[2] + 0.05);
    });
  }

  window.M13YK = { TOYS: TOYS, TOY: TOY, TIERS: TIERS, DEF: DEF, TX: TX, ORACLES: ORACLES, drawToy: drawToy, drawMandarin: drawMandarin, drawBall: drawBall, chime: chime };
  window.M13_YOLKA_DEFAULT = DEF;

  /* ================= Страница ================= */
  var root = document.getElementById('yk');
  if (!root) return;
  var BASE = root.getAttribute('data-base') || '../';
  var QS = (function () { var o = {}; location.search.slice(1).split('&').forEach(function (p) { if (!p) return; var k = p.split('='); o[decodeURIComponent(k[0])] = decodeURIComponent((k[1] || '').replace(/\+/g, ' ')); }); return o; })();
  var PANEL = (function () { try { return window.parent !== window && !!window.parent.M13_YK_DRAFT; } catch (e) { return false; } })();
  var REDUCED = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SRV = (window.M13_ZAPIS_URL || 'https://zapis.13mirrors.ru/');
  var Y, T, ST = { tier: 'roots', toy: '', p: 1, c1: '', c2: '', ini: '', seal: 0, open: false, mode: '', ghost: null, sealPick: false },
    toys = [], items = [], SEALIMG = {}, settings = {};

  function ls(k, v) {
    try { if (v === undefined) { var s = localStorage.getItem(k); return s ? JSON.parse(s) : null; } localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; }
  }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; }
  function today() { if (/^\d{4}-\d\d-\d\d$/.test(QS.den || '')) return QS.den; return new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10); }
  var MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  function dateRu(s) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? (+m[3]) + ' ' + MON[+m[2] - 1] : ''; }
  function tx(k, vars) {
    var v = String((Y.texts || {})[k] || '').trim() || TX[k] || '';
    if (vars) Object.keys(vars).forEach(function (n) { v = v.split('{' + n + '}').join(vars[n]); });
    return v;
  }
  function img(v) { return !v ? '' : /^(data:|blob:|https?:)/.test(v) ? v : BASE + v; }
  function plural(n, a, b, c) { n = Math.abs(n) % 100; var k = n % 10; if (n > 10 && n < 20) return c; if (k > 1 && k < 5) return b; if (k === 1) return a; return c; }

  function merge(d) {
    var y = JSON.parse(JSON.stringify(DEF)), k;
    d = d || {};
    for (k in d) if (Object.prototype.hasOwnProperty.call(d, k) && d[k] != null && d[k] !== '') y[k] = d[k];
    ['video', 'poster', 'tiers', 'share', 'ray'].forEach(function (n) { y[n] = Object.assign({}, DEF[n], d[n] || {}); });
    y.marks = { wide: Object.assign({}, DEF.marks.wide, (d.marks || {}).wide || {}), tall: Object.assign({}, DEF.marks.tall, (d.marks || {}).tall || {}) };
    TIERS.forEach(function (t) { y.tiers[t[0]] = Object.assign({}, DEF.tiers[t[0]], (d.tiers || {})[t[0]] || {}); });
    if (!(y.oracles || []).filter(function (s) { return String(s).trim(); }).length) y.oracles = ORACLES.slice();
    if (!(y.palette || []).length) y.palette = DEF.palette.slice();
    y.ray.colors = DEF.ray.colors.map(function (c, i) { var v = ((d.ray || {}).colors || [])[i]; return /^#[0-9a-f]{6}$/i.test(v || '') ? v : c; });
    y.texts = d.texts || {};
    return y;
  }
  function load() {
    if (PANEL) { try { var dr = window.parent.M13_YK_DRAFT(); return Promise.resolve(dr); } catch (e) {} }
    if (window.M13_YK) return Promise.resolve(window.M13_YK);
    function get(f) { return fetch(BASE + 'data/' + f, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
    return Promise.all([get('yolka.json').catch(function () { return {}; }), get('settings.json').catch(function () { return {}; })])
      .then(function (r) { return { yolka: r[0], settings: r[1] }; });
  }

  /* ---------- Фаза: до, идёт, после ---------- */
  function phase() {
    var d = today();
    if (Y.from && d < Y.from) return 'before';
    if (Y.to && d > Y.to) return 'archive';
    return 'live';
  }
  function starOn() { return phase() !== 'before' && (!Y.star || today() >= Y.star); }
  function ballsOn() { return phase() !== 'before' && (!Y.balls || today() >= Y.balls); }
  function nightOn() { return phase() === 'live' && Y.night && today() >= Y.night; }

  /* ---------- Сцена: видео / картинка / нарисованная ёлка + холст поверх ---------- */
  var stage, media, cv, cx, bgc, rayCv, rayTip, rayOn = false, rayHide = 0, W = 0, H = 0, DPR = 1, G = null, fmt = 'wide', mediaW = 0, mediaH = 0, snow = [], lights = [], raf = 0, tLast = 0, focusMine = 0, flight = null, starFlash = 0, hangAnim = {};
  function pickFmt() { var r = stage.clientWidth / Math.max(1, stage.clientHeight); return r < 0.85 && (Y.video.tall || Y.poster.tall) ? 'tall' : (Y.video.wide || Y.poster.wide) ? 'wide' : (Y.video.tall || Y.poster.tall) ? 'tall' : 'wide'; }
  function setMedia() {
    fmt = pickFmt();
    var v = REDUCED ? '' : Y.video[fmt], p = Y.poster[fmt];
    if (media) { media.remove(); media = null; }
    mediaW = mediaH = 0;
    if (v) {
      media = el('video', 'yk-media'); media.muted = true; media.loop = true; media.autoplay = true; media.playsInline = true;
      media.setAttribute('muted', ''); media.setAttribute('playsinline', ''); if (p) media.poster = img(p);
      media.src = img(v);
      media.addEventListener('loadedmetadata', function () { mediaW = media.videoWidth; mediaH = media.videoHeight; layout(); });
      var pl = media.play(); if (pl && pl.catch) pl.catch(function () {});
    } else if (p) {
      media = el('img', 'yk-media'); media.alt = ''; media.decoding = 'async';
      media.addEventListener('load', function () { mediaW = media.naturalWidth; mediaH = media.naturalHeight; layout(); });
      media.src = img(p);
    }
    if (media) stage.insertBefore(media, rayCv);
  }
  // Где ёлка на экране: по разметке кадра (object-fit: cover) или своя, нарисованная
  function geo() {
    if (media && mediaW && mediaH) {
      var k = Math.max(W / mediaW, H / mediaH), ox = (W - mediaW * k) / 2, oy = (H - mediaH * k) / 2, m = Y.marks[fmt] || DEF.marks[fmt];
      function X(f) { return ox + f * mediaW * k; } function Yy(f) { return oy + f * mediaH * k; }
      return { tx: X(m.tx), ty: Yy(m.ty), lx: X(m.lx), ly: Yy(m.ly), rx: X(m.rx), ry: Yy(m.ry), drawn: false };
    }
    var hb = head && head.offsetParent ? head.offsetTop + head.offsetHeight : 46, head0 = Math.min(Math.max(46, hb), H * 0.3), avail = H - head0 - Math.max(30, H * 0.06), h = Math.min(avail, W * 1.35), hw = h * 0.4;
    var top = head0 + 22 + (avail - h) * 0.4;
    return { tx: W / 2, ty: top, lx: W / 2 - hw, ly: top + h, rx: W / 2 + hw, ry: top + h, drawn: true };
  }
  function treeH() { return ((G.ly + G.ry) / 2 - G.ty); }
  function toXY(u, v) {
    var y = G.ty + v * ((G.ly + G.ry) / 2 - G.ty), xl = G.tx + v * (G.lx - G.tx), xr = G.tx + v * (G.rx - G.tx);
    return [(xl + xr) / 2 + u * (xr - xl) / 2, y];
  }
  function toUV(px, py) {
    var v = (py - G.ty) / Math.max(1, (G.ly + G.ry) / 2 - G.ty), xl = G.tx + v * (G.lx - G.tx), xr = G.tx + v * (G.rx - G.tx);
    return [(px - (xl + xr) / 2) / Math.max(1, (xr - xl) / 2), v];
  }
  function tierOf(v) { return v < BAND.crown[1] ? 'crown' : v < BAND.trunk[1] ? 'trunk' : 'roots'; }
  function toyR() { return Math.max(9, treeH() * 0.032); }

  function layout() {
    var r = stage.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height); DPR = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    if (pickFmt() !== fmt && !(media && media.tagName === 'VIDEO' && !Y.video[pickFmt()] && !Y.poster[pickFmt()])) setMedia();
    G = geo();
    bgc = null;
    if (G.drawn) {
      bgc = document.createElement('canvas'); bgc.width = cv.width; bgc.height = cv.height;
      var b = bgc.getContext('2d'); b.scale(DPR, DPR); drawTree(b, W, H, G);
    }
    makeLights(); makeSnow(); drawRay(); place();
  }
  // Снег кодом (гуще, разной величины: крупные — ближе, быстрее и мягче); «мало / средне / много» — в панели
  var FLAKE = null;
  function makeSnow() {
    var R = rnd(5), per = { few: 7000, mid: 3000, many: 1600 }[Y.snow] || 3000, i;
    var n = REDUCED ? 0 : Math.round(Math.min(1000, Math.max({ few: 50, mid: 150, many: 260 }[Y.snow] || 150, W * H / per))), sc = Math.max(0.8, Math.min(1.4, Math.min(W, H) / 700));
    snow = [];
    for (i = 0; i < n; i++) {
      var z = Math.pow(R(), 2.4);   // больше мелких (далеко), немного крупных (близко)
      snow.push({ x: R() * W, y: R() * H, z: z, r: (0.6 + z * 4.2) * sc, v: (10 + z * 62) * sc, ph: R() * 7, sw: 4 + z * 22, a: 0.35 + z * 0.45 });
    }
    if (!FLAKE) {
      FLAKE = document.createElement('canvas'); FLAKE.width = FLAKE.height = 32;
      var fx = FLAKE.getContext('2d'), g = fx.createRadialGradient(16, 16, 0, 16, 16, 16);
      g.addColorStop(0, 'rgba(244,248,255,1)'); g.addColorStop(0.45, 'rgba(236,242,255,.85)'); g.addColorStop(1, 'rgba(236,242,255,0)');
      fx.fillStyle = g; fx.fillRect(0, 0, 32, 32);
    }
  }

  /* ---------- Луч сверху: кодом, цвет — по печати дня (кин дня считается здесь, на телефоне; никуда не уходит) ---------- */
  function dayKin() { try { var k = window.M13KIN && window.M13KIN.kinOf(today()); return k ? window.M13KIN.info(k) : null; } catch (e) { return null; } }
  function rayColor() { var k = dayKin(); return Y.ray.colors[k ? k.color : 1]; }
  // Свет растёт по дням: до звезды — еле заметен, со звезды — полный, в новогоднюю ночь — чуть ярче и мерцает
  function rayPower() {
    var p = Math.max(0, +Y.ray.power >= 0 ? +Y.ray.power : 100) / 100;
    if (!starOn()) p *= Math.max(0, +Y.ray.weak >= 0 ? +Y.ray.weak : 25) / 100;
    else if (nightOn()) p *= 1.25;
    return p;
  }
  // Ширина луча: у макушки и наверху экрана (сужается кверху), g — где ёлка
  function rayW(g) { var hb = (g.rx - g.lx) / 2, k = Math.max(0.3, (+Y.ray.width || 100) / 100); return { w1: hb * 0.46 * k, w0: hb * 0.24 * k }; }
  // Луч — в маленьком холсте (¼ размера; при растяжении он становится мягким, без краёв)
  function rayImage(w, h, g, col, pw) {
    var s = 4, bw = Math.ceil(w / s), tail = (((g.ly + g.ry) / 2) - g.ty) * 0.35, bh = Math.max(2, Math.ceil((g.ty + tail) / s) + 2), ww = rayW(g);
    var c = document.createElement('canvas'); c.width = bw; c.height = bh;
    var x = c.getContext('2d'), im = x.createImageData(bw, bh), D = im.data, A = 0.42 * pw, rh = ww.w1 * 1.5;
    var r = parseInt(col.substr(1, 2), 16), gg = parseInt(col.substr(3, 2), 16), b = parseInt(col.substr(5, 2), 16), X, Y0;
    for (Y0 = 0; Y0 < bh; Y0++) {
      var y = Y0 * s, f = Math.min(1, y / Math.max(1, g.ty)), hw = ww.w0 + (ww.w1 - ww.w0) * f, ay;
      if (y <= g.ty) ay = A * (0.16 + 0.84 * Math.pow(f, 0.9));
      else { var e = Math.max(0, 1 - (y - g.ty) / Math.max(1, tail)); ay = A * 0.7 * e * e; hw = ww.w1 * (1 + (y - g.ty) / Math.max(1, tail) * 0.6); }
      for (X = 0; X < bw; X++) {
        var dx = X * s - g.tx, a1 = ay * Math.exp(-(dx / hw) * (dx / hw)), dd = Math.hypot(dx, y - g.ty), a2 = A * 0.75 * Math.exp(-(dd / rh) * (dd / rh));
        var a = 1 - (1 - a1) * (1 - a2), o = (Y0 * bw + X) * 4;
        D[o] = r; D[o + 1] = gg; D[o + 2] = b; D[o + 3] = Math.min(255, Math.round(a * 255));
      }
    }
    x.putImageData(im, 0, 0);
    return { c: c, w: bw * s, h: bh * s };
  }
  function drawRay() {
    var pw = rayPower();
    rayOn = pw > 0.001 && !!G;
    rayCv.width = Math.round(W * DPR); rayCv.height = Math.round(H * DPR);
    var x = rayCv.getContext('2d'); x.setTransform(DPR, 0, 0, DPR, 0, 0); x.clearRect(0, 0, W, H);
    if (!rayOn) return;
    var R = rayImage(W, H, G, rayColor(), pw);
    x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(R.c, 0, 0, R.w, R.h);
  }
  // Попал ли палец (мышка) в луч
  function onRay(px, py) {
    if (!rayOn || !G || py > G.ty + treeH() * 0.04 || py < 0) return false;
    var ww = rayW(G), f = Math.min(1, py / Math.max(1, G.ty)), hw = ww.w0 + (ww.w1 - ww.w0) * f;
    return Math.abs(px - G.tx) < Math.max(22, hw * 0.9);
  }
  // Подпись к лучу: «Сегодня Красный Дракон» + «узнать свой кин»
  function showRayTip(sticky) {
    var k = dayKin(); if (!k || !G) return;
    clearTimeout(rayHide);
    rayTip.innerHTML = '<p class="yk-p yk-raytx">' + esc(tx('rayDay', { seal: k.seal })) + '</p><a class="yk-link yk-raykin" href="' + esc(BASE + 'kin/') + '">' + esc(tx('rayKin')) + '</a>';
    rayTip.style.setProperty('--ray', rayColor());
    rayTip.hidden = false;
    var hb = head && head.offsetParent ? head.offsetTop + head.offsetHeight : 40, th = rayTip.offsetHeight, tw = rayTip.offsetWidth;
    // сбоку от луча, на высоте макушки (не закрывает звезду); места нет (телефон) — над звездой по центру
    var gap = rayW(G).w1 * 0.9 + 14, top = Math.max(hb + 6, G.ty - th - 4), left = G.tx + gap;
    if (left + tw > W - 8) left = G.tx - gap - tw;
    if (left < 8) { left = Math.max(8, Math.min(W - tw - 8, G.tx - tw / 2)); top = Math.max(hb + 6, G.ty - Math.max(14, treeH() * 0.06) * 1.6 - th - 6); }
    if (top + th > G.ty + treeH() * 0.25) top = G.ty + treeH() * 0.08;
    rayTip.style.left = left + 'px'; rayTip.style.top = top + 'px';
    requestAnimationFrame(function () { rayTip.classList.add('is-on'); });
    if (sticky) rayHide = setTimeout(hideRayTip, 6000);
  }
  function hideRayTip() { clearTimeout(rayHide); if (!rayTip) return; rayTip.classList.remove('is-on'); rayHide = setTimeout(function () { rayTip.hidden = true; }, 300); }
  function makeLights() {
    var R = rnd(23), i, n = 70;
    lights = [];
    for (i = 0; i < n; i++) { var v = 0.08 + R() * 0.88, u = (R() * 2 - 1) * 0.86; lights.push({ u: u, v: v, ph: R() * 7, sp: 0.6 + R() * 1.6 }); }
  }

  /* ---------- Что висит на ёлке: шары-зеркала, мандарины, игрушки ---------- */
  function ballSpots() {
    var n = Math.max(0, Math.min(40, +Y.ballsN || 0)), R = rnd(97), out = [], i, tries;
    for (i = 0; i < n; i++) {
      var best = null, bd = -1;
      for (tries = 0; tries < 30; tries++) {
        var v = 0.16 + R() * 0.76, u = (R() * 2 - 1) * 0.78, dmin = 9;
        out.forEach(function (o) { var d = Math.hypot((o.u - u) * 0.5, o.v - v); if (d < dmin) dmin = d; });
        if (dmin > bd) { bd = dmin; best = { u: u, v: v }; }
      }
      out.push(best);
    }
    return out;
  }
  var BALLS = [];
  function place() {
    if (!G) return;
    var r = toyR();
    items = [];
    BALLS.forEach(function (b, i) { var p = toXY(b.u, b.v); items.push({ k: 'ball', i: i, x: p[0], y: p[1], r: r * 1.05 }); });
    var her = (Y.her || []).filter(function (w) { return w && String(w.text || '').trim(); });
    her.forEach(function (w, i) { var uv = w.u != null ? [w.u, w.v] : herSpot(i); var p = toXY(uv[0], uv[1]); items.push({ k: 'mand', her: true, w: w, x: p[0], y: p[1], r: r * 0.95 }); });
    (Y.wishes || []).forEach(function (w) { if (!w || !String(w.text || '').trim()) return; var p = toXY(+w.u || 0, w.v != null ? +w.v : 0.5); items.push({ k: 'mand', w: w, x: p[0], y: p[1], r: r * 0.82 }); });
    var mine = ls('m13yolka-mine') || [];
    toys.forEach(function (t) {
      var p = toXY(t.u, t.v), me = mine.indexOf(String(t.id)) >= 0;
      items.push({ k: 'toy', t: t, x: p[0], y: p[1], r: r * (me ? 1.15 : 1), mine: me });
    });
  }
  function herSpot(i) { var R = rnd(300 + i * 31); return [(R() * 2 - 1) * 0.55, 0.14 + R() * 0.22]; }
  // Спрайты: игрушка рисуется один раз в свой маленький холст
  var SPR = {};
  function sprite(key, size, draw) {
    var s = SPR[key];
    if (s) return s;
    var c = document.createElement('canvas'), px = Math.ceil(size * DPR);
    c.width = c.height = px; var x = c.getContext('2d'); x.scale(DPR, DPR); draw(x, size / 2);
    SPR[key] = c; return c;
  }
  function toySprite(t, r, mine) {
    var key = [t.t, t.p, t.c1, t.c2, t.ini || '', t.seal || 0, Math.round(r * 10), mine ? 1 : 0, DPR].join('|');
    return sprite(key, r * 3.2, function (x, c) { drawToy(x, t.t, c, c, r, t.p, t.c1, t.c2, { mine: mine, ini: t.ini, seal: t.seal, sealImg: SEALIMG[t.seal] }); });
  }

  /* ---------- Кадр ---------- */
  function frame(now) {
    raf = 0;
    if (document.hidden) return;
    var dt = Math.min(0.1, (now - (tLast || now)) / 1000); tLast = now;
    var x = cx; x.setTransform(DPR, 0, 0, DPR, 0, 0);
    x.clearRect(0, 0, W, H);
    if (bgc) x.drawImage(bgc, 0, 0, W, H);
    var t = now / 1000, night = nightOn(), r = toyR(), i;
    if (rayOn) rayCv.style.opacity = night && !REDUCED ? (0.86 + 0.08 * Math.sin(t * 2.3) + 0.06 * Math.sin(t * 5.7 + 1.3)).toFixed(3) : '1';
    // огоньки гирлянды
    var glow = night ? 1 : 0.75;
    lights.forEach(function (L) {
      var p = toXY(L.u, L.v), a = REDUCED ? 0.8 : (0.45 + 0.55 * Math.max(0, Math.sin(t * L.sp + L.ph))) * glow;
      x.save(); x.globalAlpha = a; x.shadowColor = night ? '#ffd27a' : '#ffe2a0'; x.shadowBlur = night ? 14 : 8;
      x.fillStyle = '#fff1c8'; x.beginPath(); x.arc(p[0], p[1], night ? 2.2 : 1.6, 0, 7); x.fill(); x.restore();
    });
    // ярус для «повесить»: мягкая полоса
    if (ST.mode === 'place') {
      var B = BAND[ST.tier], pa = toXY(0, B[0]), pb = toXY(0, B[1]), wa = (G.rx - G.lx) / 2 * B[0], wb = (G.rx - G.lx) / 2 * B[1];
      x.save(); x.globalAlpha = 0.16 + 0.08 * Math.sin(t * 3);
      x.fillStyle = '#ffe7a8'; x.beginPath(); x.moveTo(pa[0] - wa, pa[1]); x.lineTo(pa[0] + wa, pa[1]); x.lineTo(pb[0] + wb, pb[1]); x.lineTo(pb[0] - wb, pb[1]); x.fill(); x.restore();
    }
    var od = ls('m13yolka-oracle') || {}, bOpen = od.d === today() ? od.b : -1;
    items.forEach(function (it) {
      var sway = REDUCED ? 0 : Math.sin(t * 1.1 + it.x * 0.05) * 0.035, dx = 0, dy = 0, ha = hangAnim[it.t && it.t.id];
      if (ha) { var e = Math.min(1, (now - ha) / 900); dy = -(1 - e) * (1 - e) * r * 6; if (e >= 1) delete hangAnim[it.t.id]; sway += (1 - e) * Math.sin(e * 18) * 0.2; }
      x.save(); x.translate(it.x, it.y - r * 1.6); x.rotate(sway); x.translate(-it.x, -(it.y - r * 1.6));
      if (it.k === 'ball') drawBall(x, it.x, it.y + dy, it.r, it.i === bOpen ? 0 : 1, ((t * 0.12 + it.i * 0.37) % 1.6));
      else if (it.k === 'mand') drawMandarin(x, it.x, it.y + dy, it.r, it.her);
      else {
        var mineGlow = it.mine && focusMine > now;
        // нитка: у своих — золотая, светится
        x.strokeStyle = it.mine ? '#f3dc9c' : 'rgba(200,190,170,.4)'; x.lineWidth = it.mine ? 1.5 : 0.7;
        if (it.mine) { x.shadowColor = '#ffe7a8'; x.shadowBlur = mineGlow ? 12 : 5; }
        x.beginPath(); x.moveTo(it.x, it.y + dy - it.r * 0.95); x.lineTo(it.x, it.y + dy - it.r * 1.75); x.stroke(); x.shadowBlur = 0;
        var sp = toySprite(it.t, it.r, it.mine), sz = it.r * 3.2;
        x.drawImage(sp, it.x - sz / 2, it.y + dy - sz / 2, sz, sz);
        if (mineGlow) {
          var k2 = (focusMine - now) / 4000, pr = it.r * (1.6 + 0.4 * Math.sin(t * 5));
          x.save(); x.globalAlpha = Math.min(1, k2 * 2); x.strokeStyle = '#ffe7a8'; x.lineWidth = 2; x.shadowColor = '#ffe7a8'; x.shadowBlur = 14;
          x.beginPath(); x.arc(it.x, it.y + dy, pr, 0, 7); x.stroke(); x.restore();
        }
      }
      x.restore();
    });
    // призрак игрушки, которую сейчас вешают
    if (ST.mode === 'confirm' && ST.ghost) {
      var gp = toXY(ST.ghost.u, ST.ghost.v), gs = r * 1.15, gsp = toySprite(curToy(), gs, true);
      x.save(); x.globalAlpha = 0.75 + 0.25 * Math.sin(t * 4);
      x.strokeStyle = '#f3dc9c'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(gp[0], gp[1] - gs * 0.95); x.lineTo(gp[0], gp[1] - gs * 1.75); x.stroke();
      x.drawImage(gsp, gp[0] - gs * 1.6, gp[1] - gs * 1.6, gs * 3.2, gs * 3.2); x.restore();
    }
    // звезда на верхушке
    var sOn = starOn(), sr = Math.max(14, treeH() * 0.06) * (night ? 1.25 : 1), pulse = sOn ? 0.85 + 0.15 * Math.sin(t * 2.2) : 0.55;
    if (starFlash > now) { var fk = (starFlash - now) / 1600; pulse += fk * 0.8; sr *= 1 + fk * 0.6; }
    star4(x, G.tx, G.ty, sr * (ST.tab === 'star' && sOn && !REDUCED ? 1 + 0.12 * Math.sin(t * 5) : 1), Math.min(1, pulse), '#fff3cf');
    if (sOn) { x.save(); x.globalAlpha = 0.25 * pulse; var sg2 = x.createRadialGradient(G.tx, G.ty, 0, G.tx, G.ty, sr * 3); sg2.addColorStop(0, '#fff3cf'); sg2.addColorStop(1, 'rgba(255,243,207,0)'); x.fillStyle = sg2; x.fillRect(G.tx - sr * 3, G.ty - sr * 3, sr * 6, sr * 6); x.restore(); }
    // шарик желания летит к звезде
    if (flight) {
      var e2 = Math.min(1, (now - flight.t0) / 2200), u2 = 1 - e2, ex = u2 * u2 * flight.x0 + 2 * u2 * e2 * flight.cx + e2 * e2 * G.tx, ey = u2 * u2 * flight.y0 + 2 * u2 * e2 * flight.cy + e2 * e2 * G.ty;
      flight.tr.push([ex, ey]); if (flight.tr.length > 18) flight.tr.shift();
      flight.tr.forEach(function (q, j) { x.save(); x.globalAlpha = j / flight.tr.length * 0.5; x.fillStyle = '#ffe7a8'; x.beginPath(); x.arc(q[0], q[1], 2 + j * 0.25, 0, 7); x.fill(); x.restore(); });
      x.save(); x.translate(ex, ey); x.rotate(now / 180); var fr2 = 9 * (1 - e2 * 0.4);
      var fg = x.createRadialGradient(0, 0, 0, 0, 0, fr2 * 2.2); fg.addColorStop(0, '#fffbe8'); fg.addColorStop(0.4, 'rgba(255,226,150,.85)'); fg.addColorStop(1, 'rgba(255,226,150,0)');
      x.fillStyle = fg; x.beginPath(); x.arc(0, 0, fr2 * 2.2, 0, 7); x.fill();
      x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 1; for (i = 0; i < 3; i++) { x.beginPath(); x.ellipse(0, 0, fr2, fr2 * 0.35, i * Math.PI / 3, 0, 7); x.stroke(); }
      x.restore();
      if (e2 >= 1) { var done = flight.done; flight = null; starFlash = now + 1600; if (done) done(); }
    }
    // снег кодом
    snow.forEach(function (s) {
      s.y += s.v * dt; s.x += Math.cos(t * 0.55 + s.ph) * s.sw * dt;
      if (s.y > H + 8) { s.y = -8; s.x = Math.random() * W; }
      var d = s.r * 2.6;
      x.globalAlpha = s.a; x.drawImage(FLAKE, s.x - d / 2, s.y - d / 2, d, d);
    });
    x.globalAlpha = 1;
    kick();
  }
  function kick() { if (!raf && !document.hidden) raf = requestAnimationFrame(frame); }

  /* ---------- Надписи и кнопки ---------- */
  var head, sub, box, bar, toast, modal, placeBar, tools, whereBtn, muteBtn;
  function curToy() { return { t: ST.toy, p: ST.p, c1: ST.c1, c2: ST.c2, ini: ST.ini, seal: ST.seal }; }
  function toysOf(tier) { var off = Y.toysOff || []; return TOYS.filter(function (t) { return t.tier === tier && off.indexOf(t.id) < 0; }); }
  function leftToday() {
    var d = ls('m13yolka-day') || {}, n = Math.max(1, +Y.perDay || 3);
    return d.d === today() ? Math.max(0, n - (d.n || 0)) : n;
  }
  function say(msg, ms) {
    toast.textContent = msg; toast.classList.add('is-on');
    clearTimeout(toast._t); toast._t = setTimeout(function () { toast.classList.remove('is-on'); }, ms || 3600);
  }
  function showModal(html, cls) {
    modal.innerHTML = '<div class="yk-card ' + (cls || '') + '" role="dialog" aria-modal="true"><button type="button" class="yk-x" aria-label="Закрыть">✕</button>' + html + '</div>';
    modal.classList.add('is-on');
    modal.querySelector('.yk-x').onclick = hideModal;
    return modal.querySelector('.yk-card');
  }
  function hideModal() { modal.classList.remove('is-on'); modal.innerHTML = ''; }

  function build() {
    document.title = (tx('brand') ? tx('brand') + ' · ' : '') + tx('title');
    root.innerHTML = '';
    root.className = 'yk m13-standalone';
    stage = el('div', 'yk-stage'); rayCv = el('canvas', 'yk-ray'); rayCv.setAttribute('aria-hidden', 'true'); cv = el('canvas', 'yk-cv'); cx = cv.getContext('2d');
    stage.appendChild(rayCv); stage.appendChild(cv); root.appendChild(stage);
    head = el('div', 'yk-head', '<div class="yk-brand">' + esc(tx('brand')) + '</div><h1 class="yk-title">' + esc(tx('title')) + '</h1><div class="yk-sub"></div>');
    sub = head.querySelector('.yk-sub'); root.appendChild(head);
    var backHref = BASE;
    tools = el('div', 'yk-tools');
    tools.innerHTML = '<a class="yk-btn yk-btn--ghost yk-back" href="' + esc(backHref) + '">' + esc(tx('back')) + '</a><span class="yk-sp"></span>' +
      '<button type="button" class="yk-btn yk-btn--ghost yk-mute"></button><button type="button" class="yk-btn yk-btn--ghost yk-share">' + esc(tx('share')) + '</button>';
    root.appendChild(tools);
    muteBtn = tools.querySelector('.yk-mute'); muteBtn.onclick = function () { ls('m13yolka-mute', !ls('m13yolka-mute')); drawMute(); if (!ls('m13yolka-mute')) ring(); };
    drawMute();
    tools.querySelector('.yk-share').onclick = shareMenu;
    whereBtn = el('button', 'yk-btn yk-where', esc(tx('where'))); whereBtn.type = 'button'; whereBtn.onclick = whereMine; root.appendChild(whereBtn);
    box = el('div', 'yk-box'); root.appendChild(box);
    bar = el('div', 'yk-bar'); root.appendChild(bar);
    placeBar = el('div', 'yk-placebar'); placeBar.hidden = true; root.appendChild(placeBar);
    toast = el('div', 'yk-toast'); toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite'); root.appendChild(toast);
    modal = el('div', 'yk-modal'); modal.onclick = function (e) { if (e.target === modal) hideModal(); }; root.appendChild(modal);
    rayTip = el('div', 'yk-raytip'); rayTip.hidden = true; root.appendChild(rayTip);
    rayTip.addEventListener('mouseenter', function () { clearTimeout(rayHide); });
    rayTip.addEventListener('mouseleave', function () { rayHide = setTimeout(hideRayTip, 900); });
    if (PANEL) root.appendChild(el('div', 'yk-panelnote', esc(tx('preview'))));
    cv.addEventListener('click', onTap);
    cv.addEventListener('mousemove', function (e) {
      var h = hit(e), p = pt(e), ry = !h && !ST.mode && !nearStar(e) && onRay(p[0], p[1]);
      cv.style.cursor = h || ry || ST.mode === 'place' || (nearStar(e) && ST.tab === 'star') ? 'pointer' : '';
      if (ry) { if (rayTip.hidden || !rayTip.classList.contains('is-on')) showRayTip(false); else clearTimeout(rayHide); }
      else if (!rayTip.hidden && !ST.rayTap) { clearTimeout(rayHide); rayHide = setTimeout(hideRayTip, 900); }
    });
    cv.addEventListener('mouseleave', function () { if (!ST.rayTap) { clearTimeout(rayHide); rayHide = setTimeout(hideRayTip, 900); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (modal.classList.contains('is-on')) hideModal(); else if (ST.mode) cancelPlace(); } });
    window.addEventListener('resize', function () { clearTimeout(build._r); build._r = setTimeout(function () { SPR = {}; layout(); kick(); }, 120); });
    document.addEventListener('visibilitychange', function () { tLast = 0; kick(); if (media && media.play && !document.hidden) { var p = media.play(); if (p && p.catch) p.catch(function () {}); } });
    // Ёлка меняет размер (коробка открылась или свернулась) — холст пересчитывается каждый кадр перехода, без растянутой картинки
    if (window.ResizeObserver) new ResizeObserver(function () { if (Math.abs(stage.clientWidth - W) > 0.5 || Math.abs(stage.clientHeight - H) > 0.5) { layout(); kick(); } }).observe(stage);
    setMedia();
    drawUI();
    layout();
    kick();
  }
  function drawMute() { var m = !!ls('m13yolka-mute'); muteBtn.textContent = m ? '🔕' : '🔔'; muteBtn.title = m ? tx('unmute') : tx('mute'); muteBtn.setAttribute('aria-label', muteBtn.title); }
  function ring(n) { if (ls('m13yolka-mute')) return; chime(Y.sound || 'glass', 0); if (n === 2) chime(Y.sound || 'glass', 0.22, 1.335); }

  function drawUI() {
    var ph = phase(), year = (Y.from || today()).slice(0, 4);
    sub.textContent = ph === 'before' ? tx('subBefore', { from: dateRu(Y.from) }) : ph === 'archive' ? tx('subArchive', { year: year }) : nightOn() ? tx('subNight') : tx('subLive');
    root.classList.toggle('is-before', ph === 'before'); root.classList.toggle('is-archive', ph === 'archive'); root.classList.toggle('is-live', ph === 'live');
    var wide = window.innerWidth >= 900 && window.innerWidth > window.innerHeight * 1.1;
    root.classList.toggle('is-wide', wide);
    if (ph !== 'live') { box.hidden = true; bar.hidden = true; root.classList.remove('is-open'); stageFit(); return; }
    if (wide) ST.open = true;
    box.hidden = !ST.open || !!ST.mode; bar.hidden = ST.open || !!ST.mode;
    root.classList.toggle('is-open', ST.open && !ST.mode);
    root.classList.toggle('is-placing', !!ST.mode);
    bar.innerHTML = '<button type="button" class="yk-btn yk-btn--gold yk-openbox">' + esc(tx('open')) + '</button>';
    bar.querySelector('.yk-openbox').onclick = function () { ST.open = true; drawUI(); };
    drawBox();
    stageFit();
  }
  // Телефон: коробка открыта — ёлка уменьшается и встаёт над ней; компьютер — ёлка слева, коробка справа
  function stageFit() {
    var wide = root.classList.contains('is-wide'), open = root.classList.contains('is-open');
    stage.style.right = wide && open ? (box.offsetWidth + 24) + 'px' : '0';
    stage.style.bottom = !wide && open ? Math.min(window.innerHeight * 0.62, box.offsetHeight + 8) + 'px' : '0';
    whereBtn.hidden = phase() === 'before' || !!ST.mode;
    clearTimeout(stageFit._t); stageFit._t = setTimeout(function () { layout(); kick(); }, 30);
  }
  function drawBox() {
    var tabs = TIERS.map(function (t) { return '<button type="button" class="yk-tab' + (ST.tab === t[0] ? ' is-on' : '') + '" data-t="' + t[0] + '">' + esc(tx('tab_' + t[0]) || t[1]) + '</button>'; }).join('') +
      '<button type="button" class="yk-tab' + (ST.tab === 'star' ? ' is-on' : '') + '" data-t="star">' + esc(tx('tabStar')) + '</button>';
    var h = '<div class="yk-tabs">' + tabs + '</div>' + (root.classList.contains('is-wide') ? '' : '<button type="button" class="yk-fold" aria-label="' + esc(tx('close')) + '">⌄</button>');
    if (ST.tab === 'star') h += starHTML();
    else h += toyHTML();
    box.innerHTML = h;
    box.querySelectorAll('.yk-tab').forEach(function (b) { b.onclick = function () { ST.tab = b.getAttribute('data-t'); if (ST.tab !== 'star') { ST.tier = ST.tab; pickDefault(); } drawBox(); stageFit(); }; });
    var f = box.querySelector('.yk-fold'); if (f) f.onclick = function () { ST.open = false; drawUI(); };
    if (ST.tab === 'star') bindStar(); else bindToy();
  }
  function pickDefault() {
    var list = toysOf(ST.tier);
    if (!list.some(function (t) { return t.id === ST.toy; })) ST.toy = (list[0] || TOYS[0]).id;
    var pal = Y.palette;
    if (!ST.c1) { var R = rnd(Date.now() % 100000); ST.c1 = pal[Math.floor(R() * pal.length)]; ST.c2 = pal[(pal.indexOf(ST.c1) + 1 + Math.floor(R() * (pal.length - 1))) % pal.length]; ST.p = 1 + Math.floor(R() * 999998); }
  }
  function toyHTML() {
    var list = toysOf(ST.tier), n = leftToday();
    var pal = Y.palette.map(function (c) { return c; });
    function sw(key) { return pal.map(function (c) { return '<button type="button" class="yk-sw' + (ST[key] === c ? ' is-on' : '') + '" data-k="' + key + '" data-c="' + esc(c) + '" style="--c:' + esc(c) + '" aria-label="' + esc(c) + '"></button>'; }).join(''); }
    var seal = ST.seal ? '<span class="yk-seal" style="--c:' + SEAL_COL[(ST.seal - 1) % 4] + '">' + ST.seal + '</span><span class="yk-sealname">' + esc(sealName(ST.seal)) + '</span>' : '<span class="yk-seal yk-seal--none">?</span><span class="yk-sealname">' + esc(tx('sealFind')) + '</span>';
    return '<p class="yk-q">' + esc((Y.tiers[ST.tier] || {}).q || '') + '</p>' +
      '<div class="yk-grid">' + list.map(function (t) { return '<button type="button" class="yk-cell' + (t.id === ST.toy ? ' is-on' : '') + '" data-id="' + t.id + '" title="' + esc(t.name) + '" aria-label="' + esc(t.name) + '"><canvas></canvas></button>'; }).join('') + '</div>' +
      '<div class="yk-mid"><canvas class="yk-big"></canvas><div class="yk-opts">' +
      '<div class="yk-name">' + esc((TOY[ST.toy] || {}).name || '') + '</div>' +
      '<div class="yk-row"><span class="yk-lbl">' + esc(tx('colors')) + '</span><div class="yk-sws">' + sw('c1') + '</div></div>' +
      '<div class="yk-row"><span class="yk-lbl">' + esc(tx('pattern')) + '</span><div class="yk-sws">' + sw('c2') + '</div></div>' +
      '<button type="button" class="yk-btn yk-btn--ghost yk-turn">' + esc(tx('turn')) + '</button>' +
      '<div class="yk-row"><span class="yk-lbl">' + esc(tx('initial')) + '</span><input class="yk-ini" maxlength="1" autocomplete="off" placeholder="' + esc(tx('initialPh')) + '" value="' + esc(ST.ini) + '">' +
      '<span class="yk-lbl yk-lbl2">' + esc(tx('seal')) + '</span><button type="button" class="yk-sealbtn">' + seal + '</button></div>' +
      '</div></div>' +
      (ST.sealPick ? sealPickHTML() : '') +
      (n ? '<button type="button" class="yk-btn yk-btn--gold yk-hang">' + esc(tx('hang')) + '</button><p class="yk-note">' + esc(tx('left', { n: n + ' ' + plural(n, 'игрушку', 'игрушки', 'игрушек') })) + '</p>'
        : '<p class="yk-note yk-note--done">' + esc(tx('leftNone')) + '</p>');
  }
  function sealName(n) { try { return window.M13KIN ? window.M13KIN.sealName(n) : '№ ' + n; } catch (e) { return '№ ' + n; } }
  function sealPickHTML() {
    var h = '<div class="yk-seals"><div class="yk-sealgrid">', i;
    for (i = 1; i <= 20; i++) h += '<button type="button" class="yk-sealopt' + (ST.seal === i ? ' is-on' : '') + '" data-s="' + i + '" title="' + esc(sealName(i)) + '"><span class="yk-seal" style="--c:' + SEAL_COL[(i - 1) % 4] + '">' +
      (SEALIMG[i] && SEALIMG[i].src ? '<img src="' + esc(SEALIMG[i].src) + '" alt="">' : i) + '</span><small>' + esc(sealName(i).split(' ').slice(1).join(' ')) + '</small></button>';
    h += '</div><div class="yk-row yk-birth"><span class="yk-lbl">' + esc(tx('sealDate')) + '</span><input type="date" class="yk-bd" min="1900-01-01" max="2026-12-31"><button type="button" class="yk-btn yk-btn--ghost yk-bdgo">' + esc(tx('sealGo')) + '</button>' +
      '<button type="button" class="yk-btn yk-btn--ghost yk-nos">' + esc(tx('sealNone')) + '</button></div><p class="yk-note">' + esc(tx('sealNote')) + '</p></div>';
    return h;
  }
  function bindToy() {
    var c0 = box.querySelector('.yk-cell'), cs = Math.round(c0 ? c0.clientWidth * 0.86 : 44) || 44, dpr = Math.min(2, window.devicePixelRatio || 1);
    box.querySelectorAll('.yk-cell').forEach(function (b, i) {
      var c = b.querySelector('canvas'), id = b.getAttribute('data-id'), R = rnd(1234 + i * 77), pal = Y.palette;
      c.width = c.height = cs * dpr; c.style.width = c.style.height = cs + 'px';
      var x = c.getContext('2d'); x.scale(dpr, dpr);
      var col = id === ST.toy ? [ST.c1, ST.c2] : [pal[(i * 3) % pal.length], pal[(i * 3 + 1) % pal.length]];
      drawToy(x, id, cs / 2, cs / 2, cs * 0.4, id === ST.toy ? ST.p : 1000 + i * 977, col[0], col[1]);
      b.onclick = function () { ST.toy = id; drawBox(); };
    });
    drawBig();
    box.querySelectorAll('.yk-sw').forEach(function (b) { b.onclick = function () { ST[b.getAttribute('data-k')] = b.getAttribute('data-c'); drawBox(); }; });
    box.querySelector('.yk-turn').onclick = function () { ST.p = 1 + Math.floor(Math.random() * 999998); drawBig(); var cell = box.querySelector('.yk-cell.is-on canvas'); if (cell) { var x = cell.getContext('2d'), w = cell.width / dpr; x.clearRect(0, 0, w, w); drawToy(x, ST.toy, w / 2, w / 2, w * 0.4, ST.p, ST.c1, ST.c2); } };
    var ini = box.querySelector('.yk-ini');
    ini.oninput = function () { var v = (ini.value || '').replace(/[^A-Za-zА-Яа-яЁё]/g, '').slice(0, 1).toUpperCase(); ini.value = v; ST.ini = v; drawBig(); };
    box.querySelector('.yk-sealbtn').onclick = function () { ST.sealPick = !ST.sealPick; drawBox(); stageFit(); };
    box.querySelectorAll('.yk-sealopt').forEach(function (b) { b.onclick = function () { ST.seal = +b.getAttribute('data-s'); ST.sealPick = false; drawBox(); stageFit(); }; });
    var bd = box.querySelector('.yk-bdgo');
    if (bd) bd.onclick = function () {
      var v = box.querySelector('.yk-bd').value, k = window.M13KIN && window.M13KIN.days(v, 1)[0];
      if (!k || !k.sealN) { say('Проверь дату — например, 15.03.1985.'); return; }
      ST.seal = k.sealN; ST.sealPick = false; drawBox(); stageFit(); say(k.kinName ? 'Твой кин — ' + k.kinName + ' ✦' : sealName(ST.seal));
    };
    var nos = box.querySelector('.yk-nos'); if (nos) nos.onclick = function () { ST.seal = 0; ST.sealPick = false; drawBox(); stageFit(); };
    var hb = box.querySelector('.yk-hang'); if (hb) hb.onclick = startPlace;
  }
  function drawBig() {
    var c = box.querySelector('.yk-big'); if (!c) return;
    var bs = root.classList.contains('is-wide') ? 150 : 104, dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = c.height = bs * dpr; c.style.width = c.style.height = bs + 'px';
    var x = c.getContext('2d'); x.scale(dpr, dpr); x.clearRect(0, 0, bs, bs);
    drawToy(x, ST.toy, bs / 2, bs / 2, bs * 0.36, ST.p, ST.c1, ST.c2, { mine: true, glow: 0.6, ini: ST.ini, seal: ST.seal, sealImg: SEALIMG[ST.seal] });
  }

  /* ---------- Повесить: выбрать место на ветке ---------- */
  function startPlace() {
    if (!leftToday()) { say(tx('leftNone')); return; }
    ST.mode = 'place'; ST.ghost = null; drawUI(); drawPlace(); stageFit();
  }
  function drawPlace() {
    placeBar.hidden = !ST.mode;
    if (!ST.mode) { placeBar.innerHTML = ''; return; }
    var tn = (TIERS.filter(function (t) { return t[0] === ST.tier; })[0] || [])[1] || '';
    placeBar.innerHTML = '<span class="yk-placeq">' + esc(tx('place', { tier: tn })) + '</span><span class="yk-placebtns">' +
      (ST.mode === 'confirm' ? '<button type="button" class="yk-btn yk-btn--gold yk-here">' + esc(tx('placeHere')) + '</button>' : '') +
      '<button type="button" class="yk-btn yk-btn--ghost yk-cancel">' + esc(tx('placeCancel')) + '</button></span>';
    placeBar.querySelector('.yk-cancel').onclick = cancelPlace;
    var h = placeBar.querySelector('.yk-here'); if (h) h.onclick = hang;
  }
  function cancelPlace() { ST.mode = ''; ST.ghost = null; drawPlace(); drawUI(); }
  // Ближайшее свободное место в ярусе (занято — сдвиг по спирали)
  function freeSpot(u, v) {
    var B = BAND[ST.tier], r = toyR(), best = null, k, a, uu, vv, p;
    v = Math.max(B[0] + 0.02, Math.min(B[1] - 0.01, v)); u = Math.max(-0.88, Math.min(0.88, u));
    function ok(uu2, vv2) {
      if (vv2 < B[0] + 0.02 || vv2 > B[1] - 0.01 || Math.abs(uu2) > 0.9) return false;
      var q = toXY(uu2, vv2);
      return !items.some(function (it) { return Math.hypot(it.x - q[0], it.y - q[1]) < r * 1.9; });
    }
    if (ok(u, v)) return { u: u, v: v };
    for (k = 1; k < 40 && !best; k++) for (a = 0; a < 12 && !best; a++) {
      p = toXY(u, v); var px = p[0] + Math.cos(a * Math.PI / 6) * k * r * 0.5, py = p[1] + Math.sin(a * Math.PI / 6) * k * r * 0.5, uv = toUV(px, py);
      uu = uv[0]; vv = uv[1]; if (ok(uu, vv)) best = { u: uu, v: vv };
    }
    return best || { u: u, v: v };
  }
  function hang() {
    var g = ST.ghost; if (!g) return;
    var t = curToy(), body = { dev: devId(), t: t.t, tier: ST.tier, u: +g.u.toFixed(4), v: +g.v.toFixed(4), p: t.p, c1: t.c1, c2: t.c2, ini: t.ini || '', seal: t.seal || 0 };
    var btn = placeBar.querySelector('.yk-here'); if (btn) btn.disabled = true;
    post('toy', body).then(function (d) {
      if (!d || !d.ok) { if (btn) btn.disabled = false; say(d && d.why === 'many' ? tx('many') : d && d.why === 'closed' ? tx('closed') : tx('err')); return; }
      var id = String(d.id), mine = ls('m13yolka-mine') || [];
      mine.push(id); ls('m13yolka-mine', mine.slice(-60));
      var day = ls('m13yolka-day') || {}; if (day.d !== today()) day = { d: today(), n: 0 }; day.n++; ls('m13yolka-day', day);
      body.id = id; body.at = new Date().toISOString(); delete body.dev;
      toys.push(body); hangAnim[id] = performance.now();
      ST.mode = ''; ST.ghost = null; ST.p = 1 + Math.floor(Math.random() * 999998); ST.ini = ST.ini; drawPlace(); place(); ring(2);
      ST.open = root.classList.contains('is-wide'); drawUI();
      setTimeout(function () {
        var c = showModal('<h3 class="yk-h">' + esc(tx('hung')) + '</h3><p class="yk-p">' + esc(tx('hungNote')) + '</p>' +
          '<div class="yk-cardbtns"><button type="button" class="yk-btn yk-btn--gold yk-save">' + esc(tx('saveImg')) + '</button><button type="button" class="yk-btn yk-btn--ghost yk-sh">' + esc(tx('share')) + '</button></div>');
        c.querySelector('.yk-save').onclick = saveImage; c.querySelector('.yk-sh').onclick = function () { hideModal(); shareMenu(); };
      }, 900);
      focusMine = performance.now() + 4000; kick();
    }).catch(function () { if (btn) btn.disabled = false; say(tx('err')); });
  }
  function devId() {
    var d = ls('m13yolka-dev');
    if (!d) { d = ''; var a = 'abcdefghijkmnpqrstuvwxyz23456789'; for (var i = 0; i < 16; i++) d += a[Math.floor(Math.random() * a.length)]; ls('m13yolka-dev', d); }
    return d;
  }
  function post(a, body) {
    if (PANEL || QS.local) return new Promise(function (ok) { setTimeout(function () { ok({ ok: true, id: 'local-' + Date.now() }); }, 300); });
    return fetch(SRV + 'yolka.php?a=' + a, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(body), cache: 'no-store' })
      .then(function (r) { return r.json(); });
  }

  /* ---------- Нажатия на ёлку ---------- */
  function pt(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function hit(e) {
    var p = pt(e), best = null, bd = 1e9;
    items.forEach(function (it) { var d = Math.hypot(it.x - p[0], it.y - p[1]); if (d < it.r * 1.3 && d < bd) { bd = d; best = it; } });
    return best;
  }
  function nearStar(e) { if (!G) return false; var p = pt(e); return Math.hypot(p[0] - G.tx, p[1] - G.ty) < Math.max(26, treeH() * 0.09); }
  function onTap(e) {
    if (ST.mode === 'place' || ST.mode === 'confirm') {
      var p = pt(e), uv = toUV(p[0], p[1]);
      if (uv[1] < 0 || uv[1] > 1.02 || Math.abs(uv[0]) > 1.05) return;
      ST.ghost = freeSpot(uv[0], uv[1]); ST.mode = 'confirm'; drawPlace(); kick(); return;
    }
    if (nearStar(e)) { starTap(); return; }
    var it = hit(e), p0 = pt(e);
    if (!it && onRay(p0[0], p0[1])) { ST.rayTap = true; showRayTip(true); setTimeout(function () { ST.rayTap = false; }, 6000); return; }
    if (!rayTip.hidden) hideRayTip();
    if (!it) return;
    if (it.k === 'ball') openBall(it.i);
    else if (it.k === 'mand') openMandarin(it);
    else openToy(it);
  }
  function openToy(it) {
    var t = it.t, T2 = TOY[t.t] || {}, at = String(t.at || '').slice(0, 10);
    var c = showModal('<canvas class="yk-toybig"></canvas><h3 class="yk-h">' + esc(it.mine ? tx('toyMine') : tx('toyBy')) + '</h3><p class="yk-p">' + esc(T2.name || '') +
      (t.seal ? ' · ' + esc(sealName(t.seal)) : '') + (at ? '<br><small>' + esc(dateRu(at)) + '</small>' : '') + '</p>', 'yk-card--toy');
    var cc = c.querySelector('canvas'), dpr = Math.min(2, window.devicePixelRatio || 1); cc.width = cc.height = 140 * dpr; cc.style.width = cc.style.height = '140px';
    var x = cc.getContext('2d'); x.scale(dpr, dpr); drawToy(x, t.t, 70, 70, 50, t.p, t.c1, t.c2, { mine: it.mine, ini: t.ini, seal: t.seal, sealImg: SEALIMG[t.seal] });
    ring();
  }
  function openMandarin(it) {
    var w = it.w, sign = String(w.sign || (it.her ? Y.herSign : '') || '').trim();
    showModal('<div class="yk-mand"></div><h3 class="yk-h yk-h--small">' + esc(it.her ? tx('herMark') : tx('mandarin')) + '</h3><p class="yk-wish">' + esc(w.text) + '</p>' +
      (sign ? '<p class="yk-sign">' + esc(sign) + '</p>' : ''), 'yk-card--mand');
    ring();
  }
  // Шар-зеркало: иней тает, проступает случайное пожелание; на сегодня запоминается, завтра — новое, виденные не повторяются
  function openBall(i) {
    if (!ballsOn()) { say(tx('ballBefore', { balls: dateRu(Y.balls) })); ring(); return; }
    var list = (Y.oracles || []).map(function (s) { return String(s || '').trim(); }), od = ls('m13yolka-oracle') || {}, d = today(), seen = od.seen || [];
    if (od.d === d && od.b !== i && od.i != null) {
      var c0 = showModal('<p class="yk-p">' + esc(tx('ballOther')) + '</p><div class="yk-cardbtns"><button type="button" class="yk-btn yk-btn--ghost yk-again">' + esc(tx('ballAgain')) + '</button></div>');
      c0.querySelector('.yk-again').onclick = function () { openBall(od.b); }; return;
    }
    if (od.d !== d || od.i == null) {
      var free = []; list.forEach(function (s, j) { if (s && seen.indexOf(j) < 0) free.push(j); });
      if (!free.length) { seen = []; list.forEach(function (s, j) { if (s) free.push(j); }); }
      if (!free.length) { say(tx('ballEmpty')); return; }
      var pick = free[Math.floor(Math.random() * free.length)];
      seen.push(pick); od = { d: d, i: pick, b: i, seen: seen }; ls('m13yolka-oracle', od);
    }
    var c = showModal('<div class="yk-orb"><div class="yk-orb-frost"></div><p class="yk-oracle">' + esc(list[od.i] || '') + '</p></div><h3 class="yk-h yk-h--small">' + esc(tx('ballToday')) + '</h3>', 'yk-card--orb');
    requestAnimationFrame(function () { c.classList.add('is-melt'); });
    ring(); kick();
  }

  /* ---------- Звезда: желание летит к верхушке ---------- */
  function starHTML() {
    var on = starOn();
    return '<p class="yk-q">' + esc(on ? tx('starQ') : tx('starBefore', { star: dateRu(Y.star) })) + '</p>' +
      (on ? '<textarea class="yk-wishin" maxlength="200" rows="3" placeholder="' + esc(tx('starPh')) + '">' + esc(ST.wish || '') + '</textarea><div class="yk-count"></div>' +
        '<button type="button" class="yk-btn yk-btn--gold yk-starsend">' + esc(tx('starGo')) + '</button>' : '') +
      '<div class="yk-all">' + (on ? '' : allFormHTML()) + '</div>';
  }
  function allFormHTML(text) {
    return '<p class="yk-q yk-q--small">' + esc(tx('wishAllQ')) + '</p>' +
      '<textarea class="yk-allin" maxlength="200" rows="3" placeholder="' + esc(tx('wishPh')) + '">' + esc(text || '') + '</textarea><div class="yk-count yk-count2"></div>' +
      '<input class="yk-signin" maxlength="30" placeholder="' + esc(tx('signPh')) + '">' +
      '<button type="button" class="yk-btn yk-btn--gold yk-allsend">' + esc(tx('wishSend')) + '</button>';
  }
  function counter(inp, out) { function f() { out.textContent = tx('left200', { n: 200 - inp.value.length }); } inp.addEventListener('input', f); f(); }
  function bindStar() {
    var w = box.querySelector('.yk-wishin');
    if (w) { counter(w, box.querySelector('.yk-count')); w.oninput = function () { ST.wish = w.value; }; box.querySelector('.yk-starsend').onclick = starTap; }
    bindAll();
  }
  function bindAll() {
    var a = box.querySelector('.yk-allin'); if (!a) return;
    counter(a, box.querySelector('.yk-count2'));
    box.querySelector('.yk-allsend').onclick = function () {
      var text = a.value.trim(), sign = box.querySelector('.yk-signin').value.trim();
      if (text.length < 3) { a.focus(); return; }
      var b = this; b.disabled = true;
      post('wish', { dev: devId(), text: text, sign: sign }).then(function (d) {
        b.disabled = false;
        if (!d || !d.ok) { say(d && d.why === 'many' ? tx('many') : d && d.why === 'closed' ? tx('closed') : tx('err')); return; }
        box.querySelector('.yk-all').innerHTML = '<p class="yk-done">' + esc(tx('wishDone')) + '</p><p class="yk-note">' + esc(tx('wishDoneNote')) + '</p>';
        ring();
      }).catch(function () { b.disabled = false; say(tx('err')); });
    };
  }
  function starTap() {
    if (phase() !== 'live') return;
    if (!starOn()) { say(tx('starBefore', { star: dateRu(Y.star) })); return; }
    if (ST.tab !== 'star' || !String(ST.wish || '').trim()) { ST.tab = 'star'; ST.open = true; drawUI(); var w0 = box.querySelector('.yk-wishin'); if (w0) w0.focus(); return; }
    if (flight) return;
    var text = ST.wish.trim(), rect = box.getBoundingClientRect(), sr = stage.getBoundingClientRect();
    var x0 = Math.max(10, Math.min(W - 10, rect.left - sr.left + rect.width / 2)), y0 = Math.min(H - 10, rect.top - sr.top + 40);
    if (root.classList.contains('is-wide')) { x0 = W - 20; y0 = H * 0.55; }
    if (REDUCED) { starFlash = performance.now() + 1600; afterStar(text); return; }
    flight = { t0: performance.now(), x0: x0, y0: y0, cx: (x0 + G.tx) / 2 + (x0 > G.tx ? 60 : -60), cy: Math.min(y0, G.ty) - 80, tr: [], done: function () { ring(2); afterStar(text); } };
    if (!ls('m13yolka-mute')) chime(Y.sound || 'glass', 0.05, 0.75);
    ST.wish = ''; drawBox(); kick();
  }
  function afterStar(text) {
    ST.wish = '';
    if (ST.tab !== 'star') return;
    var all = box.querySelector('.yk-all'); if (!all) return;
    box.querySelector('.yk-q').textContent = tx('starDone');
    var w = box.querySelector('.yk-wishin'); if (w) { w.value = ''; }
    all.innerHTML = '<p class="yk-note">' + esc(tx('starSecret')) + '</p><button type="button" class="yk-link yk-toall">' + esc(tx('wishAll')) + '</button>';
    all.querySelector('.yk-toall').onclick = function () { all.innerHTML = allFormHTML(text); bindAll(); stageFit(); };
  }

  /* ---------- Где мои? ---------- */
  function whereMine() {
    var mine = ls('m13yolka-mine') || [], has = toys.some(function (t) { return mine.indexOf(String(t.id)) >= 0; });
    if (!has) { say(tx('whereNone')); return; }
    if (!root.classList.contains('is-wide')) { ST.open = false; drawUI(); }
    focusMine = performance.now() + 4000; ring(); kick();
  }

  /* ---------- Поделиться и картинка ---------- */
  function shareUrl() { var u = location.href.split('#')[0].split('?')[0]; return u; }
  function shareMenu() {
    var data = { title: Y.share.title || tx('title'), text: Y.share.text || '', url: shareUrl() };
    if (navigator.share) { navigator.share(data).catch(function () {}); return; }
    var c = showModal('<h3 class="yk-h">' + esc(Y.share.title || tx('title')) + '</h3><p class="yk-p yk-url">' + esc(data.url) + '</p><div class="yk-cardbtns">' +
      '<button type="button" class="yk-btn yk-btn--gold yk-copy">Скопировать ссылку</button><button type="button" class="yk-btn yk-btn--ghost yk-save">' + esc(tx('saveImg')) + '</button></div>');
    c.querySelector('.yk-copy').onclick = function () { (navigator.clipboard ? navigator.clipboard.writeText(data.url) : Promise.reject()).then(function () { say(tx('copied')); }, function () { say(data.url, 6000); }); };
    c.querySelector('.yk-save').onclick = saveImage;
  }
  // «Сохранить картинку моей ёлки» — собирается в телефоне, никуда не уходит (для сторис: 1080×1920)
  function saveImage() {
    var CW = 1080, CH = 1920, c = document.createElement('canvas'); c.width = CW; c.height = CH;
    var x = c.getContext('2d'), keep = { W: W, H: H, G: G, DPR: DPR, items: items };
    try {
      W = CW; H = CH; DPR = 1; SPR = {};
      var pm = media; if (media) { var mw = mediaW, mh = mediaH; }
      G = (function () {
        if (pm && mw && mh) {
          var k = Math.max(CW / mw, CH / mh), ox = (CW - mw * k) / 2, oy = (CH - mh * k) / 2, m = Y.marks[fmt] || DEF.marks[fmt];
          x.drawImage(pm, ox, oy, mw * k, mh * k);
          return { tx: ox + m.tx * mw * k, ty: oy + m.ty * mh * k, lx: ox + m.lx * mw * k, ly: oy + m.ly * mh * k, rx: ox + m.rx * mw * k, ry: oy + m.ry * mh * k };
        }
        var g2 = { tx: CW / 2, ty: 430, lx: CW / 2 - 440, ly: 1560, rx: CW / 2 + 440, ry: 1560 };
        drawTree(x, CW, CH, g2); return g2;
      })();
      if (rayPower() > 0.001) { var RI = rayImage(CW, CH, G, rayColor(), rayPower()); x.save(); x.globalCompositeOperation = 'screen'; x.drawImage(RI.c, 0, 0, RI.w, RI.h); x.restore(); }
      place();
      var r = toyR();
      lights.forEach(function (L) { var p = toXY(L.u, L.v); x.save(); x.shadowColor = '#ffe2a0'; x.shadowBlur = 10; x.fillStyle = '#fff1c8'; x.beginPath(); x.arc(p[0], p[1], 3, 0, 7); x.fill(); x.restore(); });
      items.forEach(function (it) {
        if (it.k === 'ball') drawBall(x, it.x, it.y, it.r, 1, 0);
        else if (it.k === 'mand') drawMandarin(x, it.x, it.y, it.r, it.her);
        else {
          x.strokeStyle = it.mine ? '#f3dc9c' : 'rgba(200,190,170,.4)'; x.lineWidth = it.mine ? 2.5 : 1; x.beginPath(); x.moveTo(it.x, it.y - it.r * 0.95); x.lineTo(it.x, it.y - it.r * 1.75); x.stroke();
          drawToy(x, it.t.t, it.x, it.y, it.r, it.t.p, it.t.c1, it.t.c2, { mine: it.mine, ini: it.t.ini, seal: it.t.seal, sealImg: SEALIMG[it.t.seal] });
        }
      });
      star4(x, G.tx, G.ty, Math.max(30, treeH() * 0.07), 1, '#fff3cf');
      var sh = x.createLinearGradient(0, 0, 0, 380); sh.addColorStop(0, 'rgba(2,5,22,.85)'); sh.addColorStop(1, 'rgba(2,5,22,0)'); x.fillStyle = sh; x.fillRect(0, 0, CW, 380);
      x.textAlign = 'center'; x.fillStyle = '#e8d6a8'; x.shadowColor = 'rgba(232,214,168,.4)'; x.shadowBlur = 18;
      x.font = '500 40px "Cormorant Garamond",Georgia,serif'; x.fillText('13 MIRRORS', CW / 2, 140);
      x.font = '500 92px "Cormorant Garamond",Georgia,serif'; x.fillText(tx('title'), CW / 2, 240);
      x.font = 'italic 44px "Cormorant Garamond",Georgia,serif'; x.fillText(Y.share.title || 'Я наряжаю ёлку в 13 MIRRORS', CW / 2, CH - 120);
      x.font = '34px "Cormorant Garamond",Georgia,serif'; x.globalAlpha = 0.8; x.fillText('13mirrors.ru', CW / 2, CH - 64);
    } catch (e) { say(tx('err')); }
    W = keep.W; H = keep.H; G = keep.G; DPR = keep.DPR; SPR = {}; place();
    c.toBlob(function (b) {
      if (!b) { say(tx('err')); return; }
      var f; try { f = new File([b], 'yolka-13mirrors.png', { type: 'image/png' }); } catch (e) {}
      if (f && navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], title: tx('title') }).catch(function () {}); return; }
      var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'yolka-13mirrors.png'; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    }, 'image/png');
  }

  /* ---------- Запуск ---------- */
  function fetchToys() {
    if (QS.local) return Promise.resolve(null);
    return fetch(SRV + 'yolka.php?a=all', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) { return d && d.ok && d.toys ? d.toys : null; }).catch(function () { return null; });
  }
  function sanitizeToys(list) {
    return (list || []).filter(function (t) { return t && TOY[t.t] && isFinite(+t.u) && isFinite(+t.v); }).map(function (t) {
      return { id: String(t.id), t: t.t, tier: t.tier, u: +t.u, v: +t.v, p: +t.p || 1, c1: /^#[0-9a-f]{6}$/i.test(t.c1) ? t.c1 : '#1636b8', c2: /^#[0-9a-f]{6}$/i.test(t.c2) ? t.c2 : '#e8d6a8',
        ini: String(t.ini || '').slice(0, 1), seal: +t.seal || 0, at: t.at || '' };
    });
  }
  load().then(function (d) {
    d = d || {};
    settings = d.settings || {};
    Y = merge(d.yolka || d);
    if (Y.on === false && !PANEL && !QS.debug) {
      root.innerHTML = '<div class="yk-off"><p>' + esc(tx('title')) + ' — скоро ✦</p><a class="yk-btn yk-btn--ghost" href="' + esc(BASE) + '">' + esc(tx('back')) + '</a></div>';
      return;
    }
    var si = d.sealImg || {}; Object.keys(si).forEach(function (k) { if (si[k]) { var im = new Image(); im.src = img(si[k]); SEALIMG[+k] = im; } });
    BALLS = ballSpots();
    toys = sanitizeToys(Y.toys);
    ST.tab = 'roots'; ST.tier = 'roots'; pickDefault();
    build();
    if (window.M13 && window.M13.applyTypo) { root.classList.add('m13-standalone'); try { window.M13.applyTypo(root, settings); } catch (e) {} }
    if (document.fonts && document.fonts.load) document.fonts.load('40px "Marck Script"', 'Е').then(function () { SPR = {}; drawBig(); kick(); });
    fetchToys().then(function (list) { if (list) { toys = sanitizeToys(list); place(); stageFit(); kick(); } });
  });
})();
