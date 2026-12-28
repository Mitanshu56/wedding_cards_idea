/**
 * Six scenes for royal-invitation, drawn on a 2400 x 1200 canvas.
 * Phones show only the middle (x 920 to 1480), tablets the middle half, so everything important sits there.
 * The top third stays calm because the invitation text sits on it.
 */
import {
  arch, at, beads, bouquet, brassLamp, circle, ellipse, flame, flower, garland, gradient, lamp, leaf, line, lotus,
  marigold, palette, path, pot, radial, random, rect, strand, svg, times, vine,
} from './lib.mjs'
import { person, praying } from './guests.mjs'
import { coupleSeated } from './people.mjs'
import { palace, tree } from './scenes-story.mjs'

const W = 2400
const H = 1200
const MID = W / 2
const both = (draw) => [draw(-1), draw(1)]
const X = (side, distance) => MID + side * distance
const pink = ['#e0567a', '#f7a9bb', '#fff1dc']

/** Places a finished drawing inside another one. */
export const embed = (picture, x, y, width, height) =>
  picture.replace(/^<svg ([^>]*?)width="[\d.]+" height="[\d.]+"/, `<svg $1x="${x}" y="${y}" width="${width}" height="${height}"`)

const archway = (cx, top, width, foot, spring, fill) =>
  path(`M${cx - width / 2} ${foot}V${spring}L${arch(cx, top, width, spring, 4)}V${foot}Z`, fill)

const column = (cx, top, foot, width, fill = 'url(#stoneLight)') => [
  rect(cx - width / 2, top, width, foot - top, fill),
  rect(cx - width * 0.72, top - 8, width * 1.44, 26, 'url(#goldAcross)'),
  rect(cx - width * 0.72, foot - 34, width * 1.44, 34, 'url(#stone)'),
  path(`M${cx - width * 0.5} ${foot - 34}Q${cx} ${foot - 110} ${cx + width * 0.5} ${foot - 34}Z`, '#c98d5a'),
  line(`M${cx - width * 0.2} ${top + 30}V${foot - 90}M${cx + width * 0.2} ${top + 30}V${foot - 90}`, '#a9532f40', 4),
]

const tiles = (top, color, joint) => [
  rect(0, top, W, H - top, color),
  times(17, (i) => line(`M${MID + (i - 8) * 150} ${top}L${MID + (i - 8) * 330} ${H}`, joint, 3)),
  [0.12, 0.34, 0.66].map((f) => line(`M0 ${top + (H - top) * f}H${W}`, joint, 3)),
]

const scatter = (seed, count, top, colors) => {
  const next = random(seed)
  return times(count, () => ellipse(next() * W, top + next() * (H - top), 7 + next() * 7, 3 + next() * 3, colors[Math.floor(next() * colors.length)]))
}

/* ---------- 2. Mandap Muhurat: prayers to Ganesh ji ---------- */

/** Seated Ganesh ji, about 460 wide and 560 tall, base at y = 0. */
export const ganesh = (x, y, scale) => {
  const ink = '#8a4a2a'
  const skin = '#f6d3b0'
  const outline = { stroke: ink, 'stroke-width': 4, 'stroke-linejoin': 'round' }
  const bangle = (bx, by, angle) => at(bx, by, [rect(-19, -8, 38, 16, 'url(#goldAcross)', { rx: 7 }), beads(-12, 0, 12, 0, 3, 12, palette.red)], { rotate: angle })
  return at(x, y, [
    // upper arms with lotus and goad
    path('M-88-292Q-170-300-186-372L-158-386Q-140-338-76-338Z', skin, outline), bangle(-168, -362, -18),
    path('M88-292Q170-300 186-372L158-386Q140-338 76-338Z', skin, outline), bangle(168, -362, 18),
    circle(-176, -392, 19, skin, outline), circle(176, -392, 19, skin, outline),
    line('M-178-396Q-184-420-180-436', palette.leaf, 7), lotus(-180, -432, 56, '#f08aa4', '#b9375b'),
    line('M178-360V-476', '#a8742a', 9), path('M178-478Q222-486 214-444Q204-458 178-452Z', 'url(#goldAcross)', outline),
    // legs and dhoti
    path('M-216-34Q-226-96-128-122Q0-152 128-122Q226-96 216-34Q196 2 96-4Q0 14-96-4Q-196 2-216-34Z', '#f2b02e', outline),
    line('M-196-40Q-80-88 30-30M196-40Q100-92 10-62M-160-84Q-90-110-30-92M160-84Q90-110 40-92', '#c67a12', 6),
    path('M-206-30Q-110 8 24-26L30-6Q-110 30-210-14Z', palette.red), path('M206-30Q120 6 24-26L20-6Q120 26 210-14Z', '#c93a2a'),
    ellipse(-74, -14, 42, 17, skin, outline), ellipse(74, -14, 42, 17, skin, outline),
    // belly and jewels
    path('M-104-318Q-146-214-112-136Q-70-86 0-86Q70-86 112-136Q146-214 104-318Z', skin, outline),
    path('M-112-138Q0-92 112-138L108-112Q0-66-108-112Z', palette.red), beads(-100, -122, 100, -122, 5, 20, palette.foil),
    line('M-6-168q6 8 12 0', ink, 4),
    line('M-82-300Q-40-196 70-140', '#fff7e4', 7),
    line('M-74-306Q0-196 74-306', 'url(#goldAcross)', 14), beads(-46, -262, 46, -262, 0, 20, palette.red),
    [-44, -22, 0, 22, 44].map((dx) => circle(dx, -240 - Math.abs(dx) * 0.62, 7, dx % 4 ? palette.red : '#2f7d5a')),
    // lower arms: blessing hand and modak
    path('M-98-304Q-176-256-150-206Q-140-190-122-196L-104-236Z', skin, outline),
    path('M-150-212Q-162-262-152-286H-104Q-96-250-118-204Z', skin, outline),
    [-146, -134, -121, -109].map((fx, i) => path(`M${fx - 6}-280V${[-308, -318, -316, -304][i]}q6-9 12 0V-280Z`, skin, { stroke: ink, 'stroke-width': 3 })),
    flower(-128, -258, 11, { fill: palette.red, core: palette.foil }), bangle(-134, -216, 8),
    path('M98-304Q180-250 160-196Q140-166 84-172L82-204Q112-206 112-232Z', skin, outline), bangle(124, -186, -14),
    path('M42-180Q54-154 86-160Q108-168 106-190L46-196Z', skin, outline),
    path('M50-192Q46-222 76-244Q106-222 102-192Q76-180 50-192Z', '#fff3cf', outline), line('M64-198Q66-222 76-240M88-198Q86-222 76-240', '#d9a03a', 3),
    // ears
    path('M-72-470Q-150-520-190-452Q-204-374-128-338Q-92-342-70-382Z', skin, outline), path('M-86-456Q-140-490-166-444Q-172-392-124-364Q-98-372-84-396Z', '#f0a898'),
    path('M72-470Q150-520 190-452Q204-374 128-338Q92-342 70-382Z', skin, outline), path('M86-456Q140-490 166-444Q172-392 124-364Q98-372 84-396Z', '#f0a898'),
    circle(-134, -346, 11, 'url(#goldAcross)'), circle(134, -346, 11, 'url(#goldAcross)'),
    // head and trunk
    path('M-88-440Q-92-520 0-524Q92-520 88-440Q86-376 54-350Q46-318 44-296Q44-262 74-258Q96-258 98-276Q96-286 84-284Q82-270 72-274Q64-282 66-300Q100-318 116-288Q124-236 76-228Q12-228 4-290Q0-316-14-338Q-80-362-88-440Z', skin, outline),
    [-372, -352, -332, -312].map((ty, i) => line(`M${-12 + i * 7} ${ty}Q${18 + i * 3} ${ty + 8} ${46 - i * 1} ${ty - 2}`, `${ink}90`, 3)),
    path('M-52-364Q-72-344-66-318Q-50-332-34-346Z', '#fffaf0', outline), path('M52-364Q66-350 62-334Q54-338 46-346Z', '#fffaf0', outline),
    both((s) => [
      path(`M${s * 60}-430Q${s * 38}-450 ${s * 20}-428Q${s * 40}-416 ${s * 60}-430Z`, '#fffaf0', { stroke: ink, 'stroke-width': 3 }),
      circle(s * 39, -431, 8, '#3a1a10'), circle(s * 42, -434, 2.6, '#fff'),
      line(`M${s * 68}-452Q${s * 42}-474 ${s * 18}-450`, '#5b2a12', 5),
    ]),
    line('M-15-500V-458Q0-440 15-458V-500', palette.red, 6), line('M0-498V-456', palette.marigold, 6),
    // crown
    path('M-90-496Q-104-560-60-590Q-44-650 0-690Q44-650 60-590Q104-560 90-496Q0-536-90-496Z', 'url(#goldAcross)', outline),
    line('M-84-514Q0-552 84-514M-62-586Q0-610 62-586', palette.red, 9),
    flower(0, -566, 26, { fill: palette.red, core: palette.foil }), circle(0, -694, 11, palette.foil), circle(-50, -548, 8, '#2f7d5a'), circle(50, -548, 8, '#2f7d5a'),
    // garland
    garland(-86, -306, 0, -120, -12, 12), garland(86, -306, 0, -120, -12, 12), marigold(0, -112, 20),
  ], { scale })
}

const mouse = (x, y) => at(x, y, [
  line('M-34-10Q-70-8-74-36', '#b9785a', 5),
  path('M-38 0Q-44-40-4-42Q20-60 38-34Q46-26 36-20Q30 0 20 0Z', '#f7e6d6', { stroke: '#9a5c3e', 'stroke-width': 3 }),
  circle(14, -46, 10, '#f0b8a4', { stroke: '#9a5c3e', 'stroke-width': 3 }), circle(26, -34, 3, '#3a1a10'),
])

/** Temple wall behind Ganesh ji. */
export function shrine() {
  const bay = (cx, seed) => [
    archway(cx, 430, 330, 1010, 640, '#c98550'), archway(cx, 452, 292, 1010, 646, '#8f4a2c'),
    lotus(cx, 640, 60, '#e2a86b', '#8f4a2c'),
    garland(cx - 150, 470, cx + 150, 470, 34, 15),
    bouquet(cx, 880, 110, seed, pink), pot(cx, 1012, 130),
  ]
  return svg(W, H, [
    rect(0, 0, W, H, 'url(#temple)'), rect(0, 0, W, H, '#fff', { filter: 'url(#grain)', opacity: 0.5 }),
    ellipse(MID, 300, 900, 420, 'url(#dawnlight)'),
    times(16, (i) => garland(i * 150, 0, i * 150 + 150, 0, 9, 13)),
    [480, 910].map((d, i) => both((s) => bay(X(s, d), 60 + i * 2 + s))),
    both((s) => [column(X(s, 300), 400, 1010, 56), column(X(s, 690), 400, 1010, 56), column(X(s, 1120), 400, 1010, 56)]),
    rect(0, 372, W, 34, 'url(#gilt)'), beads(0, 389, W, 389, 7, 30, palette.maroon),
    // glowing niche
    archway(MID, 408, 548, 1010, 660, 'url(#gilt)'), archway(MID, 428, 510, 1010, 664, '#8e2a1b'), archway(MID, 428, 510, 1010, 664, 'url(#niche)'),
    tiles(1010, '#eac18d', '#b9784a66'),
  ], [
    gradient('temple', [[0, '#fff4df'], [0.45, '#f8dfb8'], [1, '#e2ad76']]), gradient('gilt', [[0, '#f6d889'], [0.5, '#c98a2c'], [1, '#8a4f14']]),
    radial('dawnlight', [[0, '#fffaf0', 0.95], [1, '#fffaf0', 0]]), radial('niche', [[0, '#ffcf6e', 0.95], [0.6, '#d9662a', 0.6], [1, '#7a1a12', 0.2]]),
  ].join(''))
}

const bananaTree = (x, foot, height) => [
  path(`M${x - 17} ${foot}Q${x - 8} ${foot - height * 0.5} ${x - 11} ${foot - height * 0.72}H${x + 11}Q${x + 8} ${foot - height * 0.5} ${x + 17} ${foot}Z`, '#8fa84a'),
  [-104, -66, -34, -8, 30, 64, 100].map((angle, i) => leaf(x, foot - height * 0.7, height * (0.36 - Math.abs(angle) * 0.0006), angle, i % 2 ? palette.leaf : palette.leafDark)),
]
const kalash = (x, ground, size) => at(x, ground, [
  pot(0, 0, 100), [-62, -38, -14, 14, 38, 62].map((angle, i) => leaf(0, -98, 58, angle, i % 2 ? palette.leaf : palette.leafDark)),
  ellipse(0, -124, 25, 31, '#8a5a30'), path('M-9-150Q0-184 9-150Z', '#6b3f1f'), circle(0, -122, 6, palette.red), line('M-34-62Q0-48 34-62', palette.red, 5),
], { scale: size / 100 })
const havan = (x, ground, size) => at(x, ground, [
  ellipse(0, -80, 150, 130, 'url(#havanGlow)'), ellipse(0, 0, 100, 12, '#5b231540'),
  path('M-80 0L-62-34H62L80 0Z', '#8f3a24'), path('M-62-34L-50-62H50L62-34Z', '#b9492a'), rect(-66, -40, 132, 9, palette.foil), rect(-56, -70, 112, 12, '#c0562b'),
  line('M-34-74L22-92M34-74L-22-92', '#6b3f1f', 11), flame(-22, -76, 62), flame(22, -76, 58), flame(0, -74, 92),
], { scale: size })

/** Ganesh ji on the plinth, with the havan and the family praying in front. */
export const deity = () => svg(W, H, [
  both((s) => bananaTree(X(s, 312), 1050, 540)),
  ellipse(MID, 1130, 420, 34, '#5b231540'),
  path('M930 1012H1470L1490 1048H910Z', '#fff0d0'), rect(910, 1048, 580, 78, 'url(#stoneLight)'), rect(896, 1122, 608, 22, 'url(#goldAcross)'),
  at(950, 1086, vine(500, 24, { color: '#a9532f', core: '#fff0d0' })),
  ganesh(MID, 1010, 0.84),
  garland(925, 1022, 1200, 1022, 14, 13), garland(1200, 1022, 1475, 1022, 14, 13),
  mouse(1322, 1012), lotus(1078, 1012, 44, '#f08aa4', '#b9375b'),
  kalash(1096, 1172, 74), kalash(1304, 1172, 74), havan(MID, 1180, 0.86),
  person(988, 1184, { woman: true, pose: 'floor', cloth: '#c93a2a', top: '#f39a1e', scarf: '#e0567a', hands: praying, scale: 0.78 }),
  person(1412, 1184, { pose: 'floor', cloth: '#f6d889', top: '#f3c25a', scarf: '#b3261e', turban: '#c93a2a', hands: praying, scale: 0.78 }),
  both((s) => [
    brassLamp(X(s, 440), 1130, 440), bouquet(X(s, 600), 1010, 120, 90 + s, pink), pot(X(s, 600), 1160, 160), brassLamp(X(s, 1080), 1140, 430),
    person(X(s, 760), 1170, { woman: s > 0, pose: 'floor', cloth: s > 0 ? '#2f7d5a' : '#fff0d0', top: s > 0 ? '#f39a1e' : '#fff0d0', scarf: s > 0 ? '#f3c25a' : '#f39a1e', hands: praying, scale: 0.9 }),
    person(X(s, 930), 1176, { woman: s < 0, pose: 'floor', cloth: s < 0 ? '#8f1450' : '#f7c9a0', top: s < 0 ? '#e0567a' : '#f7c9a0', scarf: s < 0 ? '#f7a9bb' : '#8f1450', hands: praying, scale: 0.9 }),
  ]),
  scatter(4, 90, 1060, ['#e0567a', '#f39a1e', '#ffc93c']),
], radial('havanGlow', [[0, '#ffc04a', 0.6], [1, '#ffc04a', 0]]))

/* ---------- 3. Palace garden ---------- */

export function morningSky() {
  const next = random(77)
  const cloud = (x, y, scale) => tagSoft(at(x, y, times(16, (i) => ellipse((i - 8) * 34, (next() - 0.6) * 46, 66 + next() * 40, 26 + next() * 22, '#fffaf0')), { scale }))
  return svg(W, H, [
    rect(0, 0, W, H, 'url(#morning)'), circle(1640, 520, 330, 'url(#sun)'),
    cloud(320, 250, 1.2), cloud(840, 480, 0.8), cloud(1960, 330, 1.3), cloud(1480, 150, 0.6), cloud(2290, 560, 0.9),
  ], [gradient('morning', [[0, '#a9d3e3'], [0.35, '#e6eadb'], [0.62, '#fbe0bd'], [1, '#f6c99a']]), radial('sun', [[0, '#fff3c8', 1], [1, '#fff3c8', 0]])].join(''))
}
const tagSoft = (content) => `<g filter="url(#shade)" opacity=".85">${content}</g>`

export const peacock = (x, y, scale, flip) => at(x, y, [
  ellipse(-30, 2, 90, 9, '#2d522050'),
  times(9, (i) => at(-34, -62, [line('M0 0L-150 0', i % 2 ? '#1f7a6b' : '#2f9a7c', 15), ellipse(-150, 0, 16, 11, palette.gold), circle(-150, 0, 7, '#1c4f8f')], { rotate: -18 + i * 5 })),
  path('M-50-58Q-20-110 34-88Q46-120 38-150Q46-172 66-158L84-150L66-144Q72-80 30-44Q-10-28-50-58Z', '#1c6fa8', { stroke: '#124a78', 'stroke-width': 3 }),
  circle(56, -154, 4, '#fff'), circle(57, -154, 2, '#111'),
  [-16, 0, 16].map((a) => at(50, -168, [line('M0 0V-22', '#124a78', 2), circle(0, -25, 4, palette.gold)], { rotate: a })),
  line('M-2-40L-6 0M16-40L18 0', '#8a5a30', 5),
], { scale, flip })

export function garden() {
  const next = random(52)
  const greens = [palette.leafDark, palette.leaf, palette.leaf, palette.leafLight]
  const hedgeRow = (x1, y1, x2, y2, size, count) => times(count, (i) => {
    const t = i / count
    return leaf(x1 + (x2 - x1) * t + (next() - 0.5) * size, y1 + (y2 - y1) * t + (next() - 0.3) * size * 0.5, size * (0.45 + t * 0.5), -75 + next() * 150, greens[Math.floor(next() * 4)])
  })
  const cypress = (x, foot, height) => [
    ellipse(x, foot, height * 0.16, height * 0.03, '#2d522060'),
    times(Math.round(height * 0.5), () => { const t = next(); return leaf(x + (next() - 0.5) * height * 0.3 * Math.sin(Math.PI * (0.12 + t * 0.8)), foot - t * height * 0.86, height * 0.13, -40 + next() * 80, greens[Math.floor(next() * 4)]) }),
  ]
  return svg(W, H, [
    path('M0 800Q300 640 620 740Q900 660 1200 730Q1500 650 1800 740Q2100 650 2400 780V900H0Z', '#c9b7b0'),
    path('M0 830Q340 730 700 790Q1200 750 1720 790Q2060 730 2400 830V900H0Z', '#a9b98a'),
    both((s) => [rect(X(s, 460) - 260, 742, 520, 118, 'url(#stoneLight)'), times(9, (i) => archway(X(s, 460) - 228 + i * 57, 766, 38, 858, 800, '#a9532f')), rect(X(s, 460) - 270, 732, 540, 14, 'url(#goldAcross)')]),
    embed(palace(), MID - 212, 436, 424, 424),
    rect(0, 856, W, 344, 'url(#lawn)'),
    // paths and water, all meeting at the palace door
    path('M1140 856H1260L1560 1200H840Z', '#f6e3c1'), path('M1168 856H1232L1390 1200H1010Z', '#d9b98c'), path('M1174 860H1226L1366 1200H1034Z', 'url(#water)'),
    times(26, () => { const t = next(); return ellipse(MID + (next() - 0.5) * (40 + t * 250), 880 + t * 310, 12 + t * 34, 1.5 + t * 2, '#ffffff80') }),
    [[900, 0.42], [975, 0.7], [1090, 1.15]].map(([y, s]) => at(MID, y, [ellipse(0, 0, 60, 13, '#ffffff70'), ellipse(0, 0, 34, 7, '#fff'), line('M0 0V-84M0-84Q-26-92-34-20M0-84Q26-92 34-20M0-70Q-12-76-16-10M0-70Q12-76 16-10', '#ffffffd0', 4)], { scale: s })),
    // beds
    both((s) => [
      [0, 1, 2, 3].map((i) => [
        hedgeRow(X(s, 118 + i * 250), 868, X(s, 430 + i * 560), 1200, 62, 150),
        times(46, () => { const t = next(); return flower(X(s, 170 + i * 250 + t * (400 + i * 300) + next() * 60), 884 + t * 300, 7 + t * 17, { petals: 6, fill: [...pink, palette.yellow][Math.floor(next() * 4)], core: palette.gold }) }),
      ]),
      cypress(X(s, 262), 905, 150), cypress(X(s, 420), 985, 240), cypress(X(s, 760), 1000, 300),
      s < 0 ? embed(tree(), -40, 330, 480, 720) : at(W + 40, 330, embed(tree(), 0, 0, 480, 720), { flip: true }),
    ]),
    peacock(1010, 1086, 0.72, false), peacock(1390, 1086, 0.72, true),
  ], [gradient('lawn', [[0, '#a9bd62'], [1, '#587a30']]), gradient('water', [[0, '#d8eef0'], [0.5, '#8cc6d6'], [1, '#4d9bb8']])].join(''))
}

/* ---------- 4. Haldi courtyard ---------- */

export function haldi() {
  const swag = (x1, x2, y, sag, color, dark) => [
    path(`M${x1} ${y}Q${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}V${y - 26}H${x1}Z`, color),
    times(4, (i) => line(`M${x1 + 6 + i * 4} ${y - 10}Q${(x1 + x2) / 2} ${y + sag * (0.5 + i * 0.4)} ${x2 - 6 - i * 4} ${y - 10}`, dark, 3)),
  ]
  const cushion = (x, y, width, color) => [rect(x - width / 2, y - width * 0.42, width, width * 0.46, color, { rx: width * 0.12 }), flower(x, y - width * 0.19, width * 0.17, { fill: palette.foil, core: color })]
  const bowl = (x, y, size, fill) => at(x, y, [ellipse(0, 0, 70, 12, '#5b231540'), path('M-70-46Q-60 0 0 0Q60 0 70-46Z', 'url(#goldAcross)'), ellipse(0, -46, 70, 17, '#8a4f14'), ellipse(0, -48, 60, 13, fill)], { scale: size })
  const cloth = [['#ffc93c', '#c97f14'], ['#fff0d0', '#d9a86a'], ['#f39a1e', '#b9540c'], ['#ffe08a', '#d9a03a']]
  return svg(W, H, [
    rect(0, 0, W, H, 'url(#noon)'), ellipse(MID, 180, 1100, 360, 'url(#haze)'),
    rect(0, 470, W, 560, 'url(#haldiWall)'), rect(0, 470, W, 560, '#fff', { filter: 'url(#grain)', opacity: 0.5 }),
    rect(0, 446, W, 30, 'url(#goldAcross)'), times(60, (i) => path(`M${i * 40} 448V424Q${i * 40 + 20} 396 ${i * 40 + 40} 424V448Z`, '#fbe3b4')),
    both((s) => [430, 760, 1090].map((d, i) => [
      archway(X(s, d), 560, 250, 1000, 720, '#c9803e'), archway(X(s, d), 580, 218, 1000, 724, '#7d3f1e'),
      times(5, (k) => strand(X(s, d) - 84 + k * 42, 610 + Math.abs(k - 2) * 26, 170 - Math.abs(k - 2) * 24, 9)),
      column(X(s, d - 165), 500, 1010, 48), i === 2 && column(X(s, d + 165), 500, 1010, 48),
    ])),
    archway(MID, 540, 520, 1010, 730, '#e9b45c'), archway(MID, 562, 480, 1010, 734, '#93501f'), archway(MID, 562, 480, 1010, 734, 'url(#inner)'),
    times(12, (i) => swag(i * 200, i * 200 + 200, 474, 30, ...cloth[i % 4])),
    times(13, (i) => strand(i * 200, 470, i === 6 ? 40 : 130, 13)),
    tiles(1006, '#f0c98f', '#b9784a60'),
    // swing
    ellipse(MID, 1066, 260, 20, '#5b231540'),
    both((s) => [
      path(`M${X(s, 214)} 1064L${X(s, 196)} 590H${X(s, 172)}L${X(s, 182)} 1064Z`, 'url(#woodAcross)'), rect(X(s, 198) - 36, 1050, 72, 20, '#5b2a12'),
      circle(X(s, 184), 582, 16, 'url(#goldAcross)'), line(`M${X(s, 128)} 612V930`, '#c98a2c', 7, { 'stroke-dasharray': '3 11' }),
      strand(X(s, 190), 616, 250, 12),
    ]),
    rect(980, 588, 440, 32, 'url(#woodAcross)', { rx: 10 }), garland(990, 620, 1200, 620, 24, 13), garland(1200, 620, 1410, 620, 24, 13),
    path('M1056 846Q1200 780 1344 846V930H1056Z', 'url(#woodAcross)'), path('M1074 856Q1200 802 1326 856V924H1074Z', '#c93a2a'), at(1090, 884, vine(220, 17)),
    rect(1040, 926, 320, 30, '#fff0d0', { rx: 14 }), rect(1036, 952, 328, 22, 'url(#woodAcross)', { rx: 8 }),
    // flower rangoli
    [[150, '#c93a2a'], [128, '#ffc93c'], [100, '#fff1dc'], [74, '#f39a1e'], [44, '#e0567a']].map(([r, fill]) => ellipse(MID, 1130, r * 1.5, r * 0.4, fill)),
    times(28, (i) => marigold(MID + Math.cos(i * 0.2244) * 214, 1130 + Math.sin(i * 0.2244) * 56, 13)),
    lotus(MID, 1144, 34, '#fff1dc', '#b9375b'),
    // the couple on the swing, family applying haldi
    person(1133, 1046, { woman: true, pose: 'chair', cloth: '#ffc21a', top: '#f39a1e', trim: '#e0567a', scarf: '#ffdf70', hands: [[-14, -180], [6, -178]], haldi: true, blossoms: true, scale: 0.98 }),
    person(1267, 1046, { pose: 'chair', cloth: '#fff4dc', top: '#ffd34a', scarf: '#f39a1e', hands: [[-20, -172], [20, -172]], haldi: true, blossoms: true, scale: 0.98 }),
    person(996, 1092, { woman: true, cloth: '#e0567a', top: '#f39a1e', scarf: '#f7a9bb', hands: [[-34, -170], [100, -290]], scale: 1.02 }),
    person(1404, 1092, { woman: true, cloth: '#2f9a6c', top: '#f39a1e', scarf: '#ffe08a', hands: [[-100, -290], [34, -170]], scale: 1.02 }),
    circle(1096, 795, 8, '#ffc21a'), circle(1304, 795, 8, '#ffc21a'),
    bowl(962, 1168, 0.72, '#f7b51c'), bowl(1438, 1168, 0.72, '#f7b51c'),
    both((s) => [
      bouquet(X(s, 330), 1000, 90, 120 + s, ['#ffc93c', '#fff1dc', '#f39a1e']), pot(X(s, 330), 1120, 130),
      brassLamp(X(s, 465), 1080, 340),
      person(X(s, 610), 1110, { woman: true, cloth: s > 0 ? '#f39a1e' : '#ffd34a', top: '#e0567a', scarf: s > 0 ? '#ffe08a' : '#f39a1e', hands: [[-74, -346], [74, -346]], blossoms: true, scale: 1.05 }),
      person(X(s, 770), 1090, { cloth: '#ffe08a', top: s > 0 ? '#fff0d0' : '#ffc93c', scarf: '#e0567a', hands: [[-80, -330], [56, -376]], turban: '#f39a1e', scale: 1.05 }),
      person(X(s, 930), 1110, { woman: true, cloth: s > 0 ? '#e0567a' : '#2f9a6c', top: '#ffc21a', scarf: '#ffe08a', hands: [[-60, -366], [80, -330]], scale: 1.05 }),
      bowl(X(s, 700), 1160, 1.1, '#f7b51c'), cushion(X(s, 1080), 1140, 170, '#f39a1e'),
    ]),
    scatter(9, 130, 1030, ['#f39a1e', '#ffc93c', '#e0567a']),
  ], [
    gradient('noon', [[0, '#ffeec4'], [0.4, '#fbdc9c'], [1, '#f2bd6b']]), gradient('haldiWall', [[0, '#ffe0a0'], [1, '#eeb063']]),
    radial('haze', [[0, '#fffaf0', 0.95], [1, '#fffaf0', 0]]), radial('inner', [[0, '#ffcf6e', 0.75], [1, '#5b2a12', 0.1]]),
  ].join(''))
}

/* ---------- 5 and 6. Night: Bhojan Samarambh and Hastmelap ---------- */

export function nightSky() {
  const next = random(99)
  return svg(W, H, [
    rect(0, 0, W, H, 'url(#night)'), rect(0, 0, W, H, '#fff', { filter: 'url(#grain)', opacity: 0.12 }),
    times(260, () => circle(next() * W, next() * 900, 0.8 + next() * 2.4, '#fff3d6', { opacity: 0.25 + next() * 0.7 })),
    times(16, () => at(next() * W, next() * 620, [path('M0-13Q1.5-1.5 13 0Q1.5 1.5 0 13Q-1.5 1.5-13 0Q-1.5-1.5 0-13Z', '#fff3d6')], { scale: 0.6 + next() * 0.7 })),
  ], gradient('night', [[0, '#1a1236'], [0.4, '#41204f'], [0.75, '#8a3a55'], [1, '#d97a4e']]))
}

export const nightDefs = [
  gradient('duskStone', [[0, '#d99a6e'], [1, '#8d4a46']]), gradient('duskFloor', [[0, '#b9725c'], [1, '#6d3444']]),
  radial('halo', [[0, '#ffe2a0', 0.9], [0.3, '#ffb84d', 0.45], [1, '#ffb84d', 0]]), radial('warm', [[0, '#ffd27a', 0.9], [1, '#a5432a', 0.2]]),
].join('')

const bulb = (x, y) => [circle(x, y, 26, 'url(#halo)'), circle(x, y, 6, '#fff3c4')]
export const lights = (x1, y1, x2, y2, sag) => {
  const count = Math.round(Math.abs(x2 - x1) / 52)
  return [
    line(`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag * 2} ${x2} ${y2}`, '#f3cf7a90', 2.5),
    times(count + 1, (i) => { const t = i / count; return bulb(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + sag * 4 * t * (1 - t) + 6) }),
  ]
}
export const lantern = (x, ground, size) => at(x, ground, [
  circle(0, -60, 130, 'url(#halo)'), rect(-34, -96, 68, 92, '#ffcf6e'), flame(0, -14, 34),
  line('M-34-96V-4M34-96V-4M0-96V-60M-34-50H34', '#8a4f14', 6), rect(-42, -8, 84, 12, 'url(#goldAcross)'),
  path('M-44-94L0-150L44-94Z', 'url(#goldAcross)'), circle(0, -158, 9, 'none', { stroke: '#d99c35', 'stroke-width': 5 }),
], { scale: size / 160 })

const terrace = (wallTop, floor) => [
  rect(0, wallTop, W, floor - wallTop, 'url(#duskStone)'), rect(0, wallTop, W, floor - wallTop, '#fff', { filter: 'url(#grain)', opacity: 0.4 }),
  rect(0, wallTop - 20, W, 26, 'url(#goldAcross)'), times(60, (i) => path(`M${i * 40} ${wallTop - 18}V${wallTop - 40}Q${i * 40 + 20} ${wallTop - 66} ${i * 40 + 40} ${wallTop - 40}V${wallTop - 18}Z`, '#d99a6e')),
  both((s) => [440, 780, 1120].map((d) => [archway(X(s, d), wallTop + 60, 240, floor, wallTop + 210, '#e9b27a'), archway(X(s, d), wallTop + 78, 210, floor, wallTop + 214, '#4a1a30'), archway(X(s, d), wallTop + 78, 210, floor, wallTop + 214, 'url(#warm)'), lantern(X(s, d), floor - 6, 170)])),
]

/* Food, each drawn around its own base point. */
const steam = (x, y, size) => [-1, 0, 1].map((i) => line(`M${x + i * size * 0.4} ${y}q${size * 0.3} ${-size * 0.35} 0 ${-size * 0.7}t0 ${-size * 0.7}`, '#fff6e6', size * 0.09, { opacity: 0.55 }))
const katori = (x, y, r, fill) => [ellipse(x, y + r * 0.2, r, r * 0.52, '#8a4f14'), ellipse(x, y, r, r * 0.5, 'url(#goldAcross)'), ellipse(x, y, r * 0.8, r * 0.38, fill), ellipse(x - r * 0.25, y - r * 0.08, r * 0.2, r * 0.08, '#ffffff90')]
const laddu = (x, y, r) => [circle(x, y, r, '#f0a020'), circle(x - r * 0.3, y - r * 0.3, r * 0.45, '#ffc850'), circle(x + r * 0.2, y - r * 0.1, r * 0.12, '#7a4a1a')]
const jalebi = (x, y, r) => [line(`M${x} ${y}q${r * 0.4} ${-r * 0.3} ${r * 0.4} ${r * 0.1}q${-r * 0.4} ${r * 0.5}-${r * 0.9} 0q${r * 0.2}-${r * 0.8} ${r * 1.1}-${r * 0.4}q${r * 0.7} ${r * 0.7}-${r * 0.5} ${r * 0.9}`, '#ee7d12', r * 0.2)]
const puri = (x, y, r) => [ellipse(x, y, r, r * 0.42, '#c9822e'), ellipse(x, y - r * 0.1, r * 0.94, r * 0.38, '#eeb45c'), ellipse(x - r * 0.25, y - r * 0.18, r * 0.4, r * 0.12, '#ffd68a')]
const thali = (x, y, scale) => at(x, y, [
  ellipse(0, 14, 128, 46, '#5b231555'), ellipse(0, 6, 126, 46, '#8a4f14'), ellipse(0, 0, 126, 45, 'url(#goldAcross)'), ellipse(0, 1, 112, 38, '#f9e3ae'),
  katori(-74, -8, 25, '#e0a21c'), katori(-26, -22, 25, '#b9391c'), katori(26, -22, 25, '#5f8a2c'), katori(74, -8, 25, '#fff4dc'),
  path('M-34 14Q-28-14 0-14Q28-14 34 14Q0 26-34 14Z', '#fffaf0'), leaf(4, -4, 16, 60), circle(-8, 0, 2.5, '#5f8a2c'), circle(10, 6, 2.5, '#5f8a2c'),
  puri(-62, 18, 27), puri(-52, 12, 27), laddu(56, 15, 11), laddu(76, 12, 11),
], { scale })
const handi = (x, y, scale, fill) => at(x, y, [
  steam(0, -84, 40), ellipse(0, 0, 58, 10, '#5b231555'), path('M-40 0Q-82-24-66-62H66Q82-24 40 0Z', 'url(#goldAcross)'),
  ellipse(0, -62, 72, 19, '#8a4f14'), ellipse(0, -65, 70, 17, 'url(#goldAcross)'), ellipse(0, -64, 58, 12, fill), leaf(-8, -62, 20, 70), leaf(8, -64, 18, -60),
], { scale })
const plate = (x, y, width, children) => [ellipse(x, y + 5, width, width * 0.26, '#8a4f14'), ellipse(x, y, width, width * 0.26, 'url(#goldAcross)'), children]
const ladduTower = (x, y) => plate(x, y, 74, [4, 3, 2, 1].map((count, row) => times(count, (i) => laddu(x + (i - (count - 1) / 2) * 29, y - 14 - row * 22, 16))))
const jalebis = (x, y) => plate(x, y, 62, [[-28, -8], [24, -8], [-4, -18]].map(([dx, dy]) => jalebi(x + dx, y + dy, 24)))
const lassi = (x, y) => [path(`M${x - 13} ${y - 48}H${x + 13}L${x + 10} ${y}H${x - 10}Z`, 'url(#goldAcross)'), ellipse(x, y - 48, 14, 5, '#fff8ea'), circle(x + 2, y - 49, 2, '#5f8a2c')]

/** Bhojan Samarambh: one long table under the night sky. */
export function bhojan() {
  const eating = (side) => [[-40 * side - 20, -176], [16 * side, -262]]
  const looks = [['#8f1450', '#f39a1e', '#f7a9bb'], ['#fff0d0', '#fff0d0', '#c93a2a'], ['#2f7d5a', '#ffc93c', '#f3c25a'], ['#f7c9a0', '#f7c9a0', '#8f1450']]
  return svg(W, H, [
    terrace(560, 1000),
    archway(MID, 480, 560, 1000, 720, 'url(#goldAcross)'), archway(MID, 502, 520, 1000, 724, '#5b2038'), archway(MID, 502, 520, 1000, 724, 'url(#warm)'),
    times(9, (i) => { const d = Math.abs(i - 4); return strand(MID - 200 + i * 50, 524 + d ** 2 * 9, 116 - d * 12, 8) }),
    both((s) => [column(X(s, 288), 520, 1006, 46, 'url(#duskStone)'), bouquet(X(s, 288), 540, 80, 130 + s, pink), strand(X(s, 330), 560, 260, 12)]),
    lights(-20, 420, 620, 500, 40), lights(620, 500, 1200, 440, 36), lights(1200, 440, 1780, 500, 36), lights(1780, 500, 2420, 420, 40),
    lights(300, 380, 1200, 560, 24), lights(1200, 560, 2100, 380, 24),
    // guests behind the table, the couple in the middle
    both((s) => [470, 650, 830, 1010, 1190].map((d, i) => {
      const [cloth, top, scarf] = looks[(i + (s > 0 ? 1 : 0)) % 4]
      const woman = (i + (s > 0 ? 1 : 0)) % 2 === 0
      return person(X(s, d), 1176, { woman, cloth, top, scarf, turban: !woman && i % 3 === 0 ? '#e0567a' : undefined, hands: eating(i % 2 ? 1 : -1), scale: 1.24 })
    })),
    person(1112, 1186, { woman: true, cloth: '#a81f1c', top: '#c93a2a', scarf: '#d8382b', trim: palette.foil, hands: [[-34, -176], [78, -276]], blossoms: true, scale: 1.34 }),
    person(1288, 1186, { cloth: '#f8e6c0', top: '#f8e6c0', scarf: '#8e1a2a', turban: '#b3261e', hands: [[-24, -180], [40, -176]], scale: 1.34 }),
    laddu(1222, 812, 9),
    // table
    rect(0, 962, W, 166, '#fff0d6'), rect(0, 962, W, 10, 'url(#goldAcross)'), rect(0, 1026, W, 56, '#c93a2a'), beads(0, 1031, W, 1031, 3, 16, palette.foil), beads(0, 1077, W, 1077, 3, 16, palette.foil),
    rect(0, 1128, W, 72, '#8e1a2a'), rect(0, 1124, W, 12, 'url(#goldAcross)'),
    times(13, (i) => garland(i * 200 - 100, 1140, i * 200 + 100, 1140, 22, 11)),
    // dishes, then a thali for everyone
    ladduTower(MID, 1022), handi(1000, 1030, 0.82, '#d9771c'), handi(1400, 1030, 0.82, '#5f8a2c'),
    lassi(1096, 1022), lassi(1304, 1022),
    thali(1092, 1086, 0.8), thali(1308, 1086, 0.8), jalebis(MID, 1104), jalebis(956, 1100), jalebis(1444, 1100),
    both((s) => [
      [470, 650, 830, 1010, 1190].map((d, i) => [lassi(X(s, d + 62), 1020), thali(X(s, d), 1092, 0.66), i % 2 ? '' : handi(X(s, d + 90), 1024, 0.72, i % 4 ? '#e0a21c' : '#b9391c'), i % 2 ? ladduTower(X(s, d + 90), 1020) : '']),
    ]),
    [1010, 1105, 1200, 1295, 1390].map((x) => [lamp(x, 1180, 52), flame(x, 1177, 20)]),
  ], nightDefs)
}

export function mandapNight() {
  const next = random(83)
  const pillar = (s) => [
    rect(X(s, 236) - 20, 640, 40, 380, 'url(#goldAcross)'), rect(X(s, 236) - 34, 1000, 68, 34, '#8e2a1b'),
    times(9, (i) => garland(X(s, 236) - 24, 670 + i * 36, X(s, 236) + 24, 686 + i * 36, 6, 9)),
    bouquet(X(s, 236), 660, 74, 140 + s, pink),
  ]
  return svg(W, H, [
    terrace(600, 1010),
    rect(0, 1006, W, 194, 'url(#duskFloor)'), times(17, (i) => line(`M${MID + (i - 8) * 150} 1006L${MID + (i - 8) * 330} 1200`, '#4a203050', 3)),
    lights(-20, 460, 940, 560, 46), lights(1460, 560, 2420, 460, 46),
    // canopy
    ellipse(MID, 800, 420, 360, 'url(#halo)', { opacity: 0.55 }),
    path('M940 640Q930 500 1110 458Q1170 440 1200 392Q1230 440 1290 458Q1470 500 1460 640Z', '#8e1a2a'),
    times(9, (i) => line(`M${960 + i * 60} 636Q${1000 + i * 50} 510 1200 410`, '#d9a03a80', 4)),
    path('M920 636H1480V672H920Z', 'url(#goldAcross)'), beads(934, 654, 1466, 654, 6, 24, palette.red),
    times(7, (i) => path(`M${920 + i * 80} 670Q${960 + i * 80} 736 ${1000 + i * 80} 670Z`, i % 2 ? '#f39a1e' : '#c93a2a')),
    times(4, (i) => garland(930 + i * 135, 676, 1065 + i * 135, 676, 28, 12)),
    times(8, (i) => i !== 3 && i !== 4 && strand(946 + i * 72.5, 680, 60 + (i % 2) * 44, 9)),
    circle(1200, 386, 13, 'url(#goldAcross)'), path('M1192 380Q1200 360 1200 334Q1200 360 1208 380Z', palette.gold), lotus(1200, 600, 52),
    both(pillar),
    // platform and sacred fire
    path('M900 1090L950 1016H1450L1500 1090Z', '#a81f1c'), rect(900, 1088, 600, 26, 'url(#goldAcross)'), beads(912, 1101, 1488, 1101, 5, 22, palette.maroon),
    ellipse(MID, 930, 190, 150, 'url(#halo)'),
    path('M1130 1000L1146 946H1254L1270 1000Z', '#8f3a24'), rect(1122, 996, 156, 16, 'url(#goldAcross)'), rect(1138, 936, 124, 14, '#c0562b'),
    flame(1172, 940, 78), flame(1230, 940, 72), flame(1200, 944, 118),
    coupleSeated(1212, 1084, 0.62),
    both((s) => [brassLamp(X(s, 262), 1160, 230), bouquet(X(s, 380), 1040, 90, 150 + s, pink), pot(X(s, 380), 1160, 130), lantern(X(s, 560), 1150, 200), bouquet(X(s, 800), 1030, 120, 160 + s, pink), pot(X(s, 800), 1160, 150), lantern(X(s, 1000), 1160, 190)]),
    [1010, 1105, 1200, 1295, 1390].map((x) => [lamp(x, 1158, 60), flame(x, 1155, 22)]),
    times(100, () => ellipse(next() * W, 1030 + next() * 165, 6 + next() * 8, 3 + next() * 3, ['#e0567a', '#ffc93c', '#f7a9bb'][Math.floor(next() * 3)])),
  ], nightDefs)
}

/* ---------- Transition pieces ---------- */

/** Repeating marigold curtain, 300 x 1200. */
export const marigoldCurtain = () => svg(300, H, [
  rect(0, 0, 300, H, '#7a1a12'),
  times(6, (i) => times(38, (k) => {
    const y = k * (H / 37.5) + (i % 2) * 16 - 8
    return (k + i * 3) % 9 === 0 ? flower(25 + i * 50, y, 22, { petals: 6, fill: '#fff1dc', core: palette.gold }) : marigold(25 + i * 50, y, 21, ...((k + i) % 2 ? [palette.yellow, '#df9210'] : [palette.marigold, '#c8520c']))
  })),
])

/** Ring that opens around the garden. The hole has a radius of 300 in a 1000 x 1000 box. */
export const mandalaRing = () => svg(1000, 1000, at(500, 500, [
  [[24, 495, 96, '#a81f1c'], [24, 440, 80, '#f39a1e'], [24, 385, 66, '#f3cf7a']].map(([count, r, size, fill], ring) => times(count, (i) =>
    path(`M0 ${-r + size}Q${-size * 0.62} ${-r + size * 0.6} 0 ${-r}Q${size * 0.62} ${-r + size * 0.6} 0 ${-r + size}Z`, fill, { transform: `rotate(${(i * 360) / count + (ring % 2) * 7.5})`, stroke: '#7a1a12', 'stroke-width': 3 }))),
  circle(0, 0, 312, 'none', { stroke: '#d9a03a', 'stroke-width': 24 }),
  times(48, (i) => circle(Math.cos(i * 0.1309) * 312, Math.sin(i * 0.1309) * 312, 6, '#7a1a12')),
]))
