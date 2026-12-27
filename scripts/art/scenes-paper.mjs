/** Invitation frame, celebration paper, closing arch and picture cards. */
import {
  arch, at, beads, brassLamp, circle, elephant, ellipse, flame, flower, garland, gradient, lamp, leaf, line, lotus, marigold,
  palette, path, radial, random, rect, svg, times, vine,
} from './lib.mjs'

const paperGrain = (width, height) => rect(0, 0, width, height, '#fff', { filter: 'url(#grain)', opacity: 0.55 })

export function invitationFrame(width, height) {
  const u = Math.min(width, height) / 900
  const side = 62 * u
  const crown = height > width ? 250 * u : 190 * u
  const base = 150 * u
  const inner = width - side * 2
  const mirrored = (draw) => [draw(1), draw(-1)]
  const X = (s, d) => (s > 0 ? d : width - d)
  const window = `M${side} ${height - base * 0.55}V${crown}L${arch(width / 2, crown * 0.42, inner, crown, width > height ? 8 : 6)}V${height - base * 0.55}Z`
  const tiles = Math.round((height - crown - base) / (64 * u))
  const span = width / 2 - 230 * u - side
  return svg(width, height, [
    rect(0, 0, width, height, 'url(#ground)'),
    path(window, 'url(#parchment)'),
    path(window, '#fff', { filter: 'url(#grain)', opacity: 0.55 }),
    line(window, palette.foil, 7 * u), line(window, palette.deep, 2 * u),
    // side tiles
    mirrored((s) => times(tiles, (i) => flower(X(s, side / 2 + 5 * u), crown + 30 * u + i * 64 * u, 21 * u, { fill: palette.foil, core: palette.maroon }))),
    mirrored((s) => beads(X(s, side - 9 * u), crown + 10 * u, X(s, side - 9 * u), height - base, 2.6 * u, 13 * u, palette.foil)),
    // crown: elephants, vine and lotus
    mirrored((s) => elephant(X(s, side + 82 * u), 104 * u + (height > width ? 10 * u : 0), 0.4 * u, { flip: s < 0 })),
    span > 60 * u && mirrored((s) => at(X(s, side + 180 * u), 48 * u, vine(span, 22 * u), { flip: s < 0 })),
    lotus(width / 2, 74 * u, 58 * u),
    // base medallion with birds
    path(`M0 ${height}V${height - base * 0.42}H${width / 2 - 130 * u}A${130 * u} ${130 * u} 0 0 1 ${width / 2 + 130 * u} ${height - base * 0.42}H${width}V${height}Z`, 'url(#ground)'),
    line(`M${side} ${height - base * 0.42}H${width / 2 - 130 * u}A${130 * u} ${130 * u} 0 0 1 ${width / 2 + 130 * u} ${height - base * 0.42}H${width - side}`, palette.foil, 7 * u),
    times(19, (i) => circle(width / 2 + Math.cos(Math.PI + (i * Math.PI) / 18) * 112 * u, height - base * 0.42 + Math.sin(Math.PI + (i * Math.PI) / 18) * 112 * u, 4 * u, palette.foil)),
    lotus(width / 2, height - 46 * u, 96 * u),
    mirrored((s) => at(X(s, width / 2 - 175 * u), height - 28 * u, peacock(), { scale: 0.42 * u, flip: s < 0 })),
    width / 2 - 480 * u > 40 * u && mirrored((s) => at(X(s, 200 * u), height - 34 * u, vine(width / 2 - 480 * u, 17 * u), { flip: s < 0 })),
    // border
    line(`M${8 * u} ${8 * u}H${width - 8 * u}V${height - 8 * u}H${8 * u}Z`, palette.foil, 4 * u),
    beads(18 * u, 17 * u, width - 18 * u, 17 * u, 2.6 * u, 12 * u, palette.foil),
    beads(18 * u, height - 17 * u, width - 18 * u, height - 17 * u, 2.6 * u, 12 * u, palette.foil),
    mirrored((s) => lamp(X(s, 112 * u), height - base * 0.42 - 26 * u, 92 * u)),
  ], radial('ground', [[0, '#8e2415'], [1, '#54100b']]))
}

/** Bird facing right, feet at y = 0. */
const peacock = () => [
  path('M-20-60Q-150-110-300-20Q-200-10-60-20Z', palette.foil, { stroke: palette.maroon, 'stroke-width': 4 }),
  times(6, (i) => flower(-90 - i * 34, -44 - Math.sin(i / 2) * 14, 15, { fill: palette.maroon, core: palette.foil })),
  path('M-60-20Q-70-90 0-100Q30-104 34-160Q36-196 66-190Q88-184 82-164L104-154L80-148Q84-90 66-50Q50-10 0-8Q-40-6-60-20Z', palette.foil, { stroke: palette.maroon, 'stroke-width': 4 }),
  path('M-50-34Q-30-86 34-72Q14-24-50-34Z', palette.maroon), line('M-34-42Q-16-66 18-64', palette.foil, 5),
  line('M58-190L46-224M64-191L62-230M70-190L80-224', palette.foil, 4), circle(66, -172, 4, palette.maroon),
  line('M4-8V4M28-10V4', palette.foil, 7),
]

export function celebrationPaper(width, height) {
  const next = random(77)
  const u = Math.min(width, height) / 900
  const m = 62 * u
  const top = m * 0.95
  const torn = () => {
    const points = []
    const walk = (x1, y1, x2, y2) => {
      const count = Math.round(Math.hypot(x2 - x1, y2 - y1) / (13 * u))
      times(count, (i) => points.push(`${(x1 + ((x2 - x1) * i) / count + (next() - 0.5) * 11 * u).toFixed(1)} ${(y1 + ((y2 - y1) * i) / count + (next() - 0.5) * 11 * u).toFixed(1)}`))
    }
    walk(m, top, width - m, top * 0.9); walk(width - m, top * 0.9, width - m * 0.95, height - top); walk(width - m * 0.95, height - top, m * 1.05, height - top * 0.95); walk(m * 1.05, height - top * 0.95, m, top)
    return `M${points.join('L')}Z`
  }
  const sheet = torn()
  const plate = (x, y, r, inside) => [
    circle(x + 6 * u, y + 10 * u, r, '#00000055'), circle(x, y, r, 'url(#goldAcross)'), circle(x, y, r * 0.86, '#8a5620'), circle(x, y, r * 0.8, '#b57a2c'), inside,
  ]
  return svg(width, height, [
    rect(0, 0, width, height, '#7f2416'), rect(0, 0, width, height, '#fff', { filter: 'url(#grain)', opacity: 0.9 }),
    ellipse(width / 2, height / 2, width * 0.53, height * 0.53, '#234a1c'), ellipse(width / 2, height / 2, width * 0.52, height * 0.52, '#3f6d2a'),
    line(`M0 ${height / 2}H${width}`, '#7fa04a', 8 * u),
    times(46, (i) => line(`M${(i * width) / 45} ${height / 2}Q${(i * width) / 45 + 30 * u} ${height * 0.2} ${(i * width) / 45 + 90 * u} 0M${(i * width) / 45} ${height / 2}Q${(i * width) / 45 + 30 * u} ${height * 0.8} ${(i * width) / 45 + 90 * u} ${height}`, '#2f5a20', 2 * u)),
    path(sheet, '#2a0d0466', { transform: `translate(${5 * u} ${10 * u})`, filter: 'url(#shade)' }),
    path(sheet, '#c98f4b'), path(sheet, 'url(#parchment)', { transform: `translate(${width * 0.002} ${height * 0.002}) scale(.996)` }),
    path(sheet, '#fff', { filter: 'url(#grain)', opacity: 0.6 }),
    // corners
    plate(16 * u, 22 * u, 118 * u, [marigold(-8 * u, 6 * u, 34 * u), marigold(56 * u, 12 * u, 36 * u, '#e34b2c', '#9c1c17'), marigold(16 * u, 72 * u, 34 * u, '#fff1cd', '#e6c68c')]),
    garland(width - 150 * u, -10 * u, width + 10 * u, 260 * u, 18 * u, 20 * u),
    garland(width - 100 * u, -10 * u, width + 10 * u, 170 * u, 12 * u, 17 * u),
    plate(width - 14 * u, height - 24 * u, 124 * u, [
      circle(width - 66 * u, height - 62 * u, 42 * u, '#6b3a12'), circle(width - 66 * u, height - 62 * u, 34 * u, '#f0a31c'),
      circle(width - 26 * u, height - 26 * u + 18 * u, 40 * u, '#6b3a12'), circle(width - 26 * u, height - 8 * u, 32 * u, '#b3161c'),
      circle(width - 12 * u, height - 100 * u, 26 * u, '#fff1dc'),
    ]),
    times(7, (i) => leaf(30 * u, height - 20 * u, (120 + next() * 60) * u, -10 + i * 17, i % 2 ? palette.leaf : palette.leafLight)),
    [[34, -36, 34], [92, -20, 28], [30, -98, 26]].map(([x, y, r]) => marigold(x * u, height + y * u, r * u)),
  ])
}

export function closingArch(width, height) {
  const u = Math.min(width, height) / 900
  const tall = height > width
  const cx = width / 2
  const outer = tall ? width * 0.86 : width * 0.8
  const panel = tall ? width * 0.78 : Math.min(width * 0.46, 720 * u)
  const panelTop = tall ? height * 0.36 : height * 0.1
  const archPath = (w, top, foot, lobes) => `M${cx - w / 2} ${height}V${foot}L${arch(cx, top, w, foot, lobes)}V${height}Z`
  const cell = 96 * u
  const medallion = (x, y, i) => at(x, y, [
    path(`M0${-cell * 0.46}L${cell * 0.46} 0L0 ${cell * 0.46}L${-cell * 0.46} 0Z`, i % 2 ? '#7d1c14' : '#33241a', { stroke: '#c78a3a', 'stroke-width': 3 * u }),
    flower(0, 0, cell * 0.26, { petals: 8, fill: i % 2 ? '#e0a552' : '#b5402a', core: '#2a0e08' }),
  ])
  const niche = archPath(outer, height * 0.06, tall ? height * 0.24 : height * 0.3, 5)
  const card = archPath(panel, panelTop, panelTop + (tall ? height * 0.1 : height * 0.2), 4)
  return svg(width, height, [
    rect(0, 0, width, height, '#4a120c'),
    times(Math.ceil(height / cell) + 1, (row) => times(Math.ceil(width / cell) + 1, (col) => medallion(col * cell, row * cell, row + col))),
    rect(0, 0, width, height, '#1c0503', { opacity: 0.28 }),
    path(niche, 'url(#room)'),
    path(archPath(outer * 0.6, height * 0.09, tall ? height * 0.24 : height * 0.36, 4), '#8c502a', { opacity: 0.6 }),
    path(archPath(outer * 0.54, height * 0.115, tall ? height * 0.25 : height * 0.38, 4), '#3d1a0d'),
    ellipse(cx, tall ? height * 0.24 : height * 0.32, outer * 0.32, height * 0.2, 'url(#lantern)'),
    !tall && [0.2, 0.8].map((f) => [flower(width * f, height * 0.47, 70 * u, { petals: 12, fill: '#b9752f', core: '#5b2c17' }), brassLamp(width * f, height * 0.985, 380 * u)]),
    line(niche, '#6b3a12', 20 * u), line(niche, palette.gold, 13 * u), line(niche, '#fbe3a4', 3 * u),
    path(card, '#00000080', { filter: 'url(#shade)' }),
    path(card, 'url(#parchment)'), path(card, '#fff', { filter: 'url(#grain)', opacity: 0.5 }),
    line(card, '#b5762f', 5 * u),
    line(archPath(panel - 26 * u, panelTop + 20 * u, panelTop + (tall ? height * 0.1 : height * 0.2) + 8 * u, 4), '#b5762f', 1.6 * u),
  ], [gradient('room', [[0, '#5b2c17'], [0.6, '#824a27'], [1, '#3b150b']]), radial('lantern', [[0, '#ffc766', 0.55], [1, '#ffc766', 0]])].join(''))
}

export function drape(color, dark, light) {
  const next = random(9)
  const outline = 'M20 0H330Q340 220 420 420Q470 560 360 640Q430 820 400 980Q470 1080 380 1200H0V0Z'
  return svg(480, 1200, [
    path(outline, 'url(#cloth)'),
    `<clipPath id="edge"><path d="${outline}"/></clipPath><g clip-path="url(#edge)">`,
    times(8, (i) => line(`M${40 + i * 40} -10Q${20 + i * 48} 360 ${60 + i * 52} 640T${20 + i * 56} 1220`, i % 2 ? dark : light, 26, { opacity: 0.4, filter: 'url(#shade)' })),
    times(64, () => { const x = 20 + next() * 380; const y = next() * 1180; return flower(x, y, 9 + next() * 9, { petals: 5, fill: palette.foil, core: palette.gold }) }),
    '</g>',
    line('M330 0Q340 220 420 420Q470 560 360 640Q430 820 400 980Q470 1080 380 1200', palette.gold, 26),
    line('M330 0Q340 220 420 420Q470 560 360 640Q430 820 400 980Q470 1080 380 1200', dark, 12, { 'stroke-dasharray': '1 22' }),
    line('M312 0Q322 220 400 420Q446 556 340 640Q408 820 380 980Q444 1080 360 1200', palette.foil, 4),
  ], gradient('cloth', [[0, dark], [0.4, color], [0.7, light], [1, color]], { x2: 1, y2: 0.1 }))
}

/* ---------- Picture cards ---------- */

function picture(width, height, washes, children, background = '#fff8ea') {
  return svg(width, height, [
    rect(0, 0, width, height, background),
    `<g filter="url(#soft)">`, washes.map(([x, y, r, color]) => circle(x, y, r, color, { opacity: 0.55 })), '</g>',
    children, paperGrain(width, height).replace('.55', '.4'),
  ])
}

const mandala = (x, y, r, ink) => at(x, y, [
  flower(0, 0, r, { petals: 12, fill: 'none', core: 'none', stroke: ink }), circle(0, 0, r, 'none', { stroke: ink, 'stroke-width': 3 }),
  flower(0, 0, r * 0.6, { petals: 8, fill: ink, core: '#d9a074' }), beads(0, 0, 0, 0, 3, 9, ink),
  times(20, (i) => circle(Math.cos(i * 0.314) * r * 1.14, Math.sin(i * 0.314) * r * 1.14, 4, ink)),
])

export const mehendi = () => {
  const ink = '#6b1f12'
  const finger = (x, y, length, angle, width = 52) => at(x, y, [
    rect(-width / 2, -length, width, length + 40, '#d9a074', { rx: width / 2 }),
    path(`M${-width * 0.28} ${-length + 34}V${-length + 24}a${width * 0.28} ${width * 0.28} 0 0 1 ${width * 0.56} 0V${-length + 34}Z`, ink),
    times(5, (i) => line(`M${-width / 2 + 5} ${-length + 62 + i * 22}Q0 ${-length + 50 + i * 22} ${width / 2 - 5} ${-length + 62 + i * 22}`, ink, i % 2 ? 7 : 3)),
  ], { rotate: angle })
  return picture(640, 800, [[120, 180, 130, '#a9c46c'], [520, 620, 170, '#f2b67a'], [540, 160, 110, '#f1c56a'], [110, 660, 140, '#7da354']], [
    times(16, (i) => leaf(60 + (i % 4) * 26, 700 - i * 8, 90, -60 + i * 16, i % 2 ? palette.leaf : palette.leafLight)),
    path('M236 800Q250 700 222 620Q186 560 200 450Q300 400 426 450Q446 570 404 630Q384 700 398 800Z', '#d9a074'),
    finger(226, 470, 200, -13), finger(286, 446, 250, -4), finger(346, 446, 238, 5), finger(402, 470, 188, 14, 46), finger(212, 610, 180, -52, 56),
    mandala(314, 540, 66, ink),
    times(3, (i) => line(`M244 ${668 + i * 26}Q314 ${690 + i * 26} 386 ${668 + i * 26}`, ink, i % 2 ? 4 : 10)),
    rect(226, 748, 184, 14, palette.gold), rect(224, 768, 188, 14, '#2c7a4f'), rect(222, 786, 192, 14, palette.gold),
    [[520, 660, 46], [580, 720, 38], [470, 730, 36], [560, 590, 28]].map(([x, y, r]) => marigold(x, y, r)),
  ])
}

export const garba = () => {
  const stick = (angle) => at(320, 330, [
    rect(-17, -310, 34, 600, palette.red, { rx: 17 }),
    times(12, (i) => rect(-17, -290 + i * 48, 34, 20, i % 2 ? palette.yellow : '#2c7a4f')),
    circle(0, -310, 23, palette.gold), circle(0, 290, 23, palette.gold), line('M0 300Q-24 340 6 380M0 300Q20 340-10 376', palette.marigold, 7),
  ], { rotate: angle })
  return picture(640, 800, [[320, 330, 240, '#ffd45a'], [120, 640, 150, '#f39a1e'], [540, 620, 160, '#ee6f47'], [540, 110, 100, '#ffbd3c']], [
    times(24, (i) => line(`M320 330L${320 + Math.cos(i * 0.2618) * 380} ${330 + Math.sin(i * 0.2618) * 380}`, '#f39a1e55', 7)),
    stick(38), stick(-38),
    ellipse(320, 742, 220, 24, '#7a3b1040'),
    path('M120 560Q130 730 320 736Q510 730 520 560Z', 'url(#goldAcross)'), ellipse(320, 560, 200, 42, '#8a4f14'), ellipse(320, 556, 178, 32, '#f0ac1c'),
    path('M190 554Q250 480 320 500Q400 470 452 554Q320 596 190 554Z', '#ffc62e'),
    line('M140 620Q320 690 500 620', '#7a3b10', 6), beads(170, 652, 470, 652, 6, 25, palette.maroon),
    [[88, 710, 46], [160, 756, 38], [556, 716, 46], [486, 762, 36], [40, 762, 30], [606, 768, 34]].map(([x, y, r], i) => marigold(x, y, r, i % 2 ? '#e8542c' : palette.marigold, '#b5400f')),
  ])
}

export const mandap = () => picture(640, 800, [[320, 460, 220, '#f7b267'], [90, 180, 130, '#e2725b'], [560, 200, 140, '#e2725b'], [320, 740, 200, '#c4462f']], [
  path(`M70 250L${arch(320, 60, 500, 250, 5)}Z`, palette.maroon), line(`M70 250L${arch(320, 60, 500, 250, 5)}`, palette.gold, 12),
  lotus(320, 178, 66),
  [92, 548].map((x) => [rect(x - 21, 236, 42, 490, 'url(#goldAcross)'), rect(x - 34, 712, 68, 26, palette.maroon), rect(x - 32, 226, 64, 24, palette.maroon), garland(x - 22, 270, x + 22, 700, 0, 14)]),
  garland(92, 250, 320, 236, 26, 16), garland(320, 236, 548, 250, 26, 16),
  [180, 250, 390, 460].map((x, i) => garland(x, 268, x, 390 + (i % 3 ? 0 : 60), 0, 11)),
  circle(320, 520, 150, 'url(#fireglow)'),
  flame(320, 640, 190), flame(262, 644, 110), flame(378, 644, 116),
  path('M200 640H440L410 734H230Z', '#a5432a'), rect(190, 626, 260, 26, '#c96b3c'), times(7, (i) => path(`M${222 + i * 30} 716l15-44l15 44Z`, '#fff1dc')),
  rect(0, 734, 640, 66, '#7f2416'), beads(20, 766, 620, 766, 9, 30, palette.foil),
], '#fff1d8').replace('</defs>', `${radial('fireglow', [[0, '#ffb52a', 0.8], [1, '#ffb52a', 0]])}</defs>`)

const burst = (x, y, r, color) => times(20, (i) => {
  const c = Math.cos(i * 0.314); const s = Math.sin(i * 0.314)
  return [line(`M${x + c * r * 0.25} ${y + s * r * 0.25}L${x + c * r * 0.8} ${y + s * r * 0.8}`, color, 4), circle(x + c * r, y + s * r, 6, color)]
})

export const reception = () => picture(640, 800, [[320, 330, 210, '#8d5aa0'], [90, 700, 150, '#e39a4e'], [560, 700, 150, '#e39a4e']], [
  burst(130, 170, 100, '#ffd27a'), burst(520, 130, 84, '#ff9f8a'), burst(500, 330, 60, '#fff1c8'), burst(110, 390, 54, '#ff9f8a'),
  line('M320 0V190', palette.gold, 8),
  times(3, (row) => {
    const w = 110 + row * 70; const y = 210 + row * 92
    return [line(`M${320 - w} ${y}Q320 ${y + 88} ${320 + w} ${y}`, palette.gold, 11),
      times(5 + row * 2, (i) => { const t = i / (4 + row * 2); const x = 320 - w + 2 * w * t; const cy = y + 176 * t * (1 - t); return [rect(x - 6, cy - 32, 12, 32, '#fff6df'), flame(x, cy - 30, 34), beads(x, cy + 12, x, cy + 44, 5, 14, '#fff1c8')] })]
  }),
  circle(320, 470, 27, palette.gold),
  path('M0 700Q160 640 320 690T640 690V800H0Z', '#5a1226'),
  [[200, 742, 40], [280, 760, 34], [360, 748, 42], [440, 764, 34], [120, 764, 32], [520, 750, 38]].map(([x, y, r], i) => marigold(x, y, r, i % 2 ? '#fff1cd' : '#e34b2c', i % 2 ? '#e0b877' : '#9c1c17')),
], '#2a1838')

/** Sample "photographs": illustrated postcards, to be replaced by real pictures. */
export const postcards = () => {
  const card = (background, washes, children) => picture(624, 780, washes, [
    children, line('M34 34H590V746H34Z', '#b9843f', 3), line('M44 44H580V736H44Z', '#b9843f', 1.5),
    [[34, 34], [590, 34], [34, 746], [590, 746]].map(([x, y]) => flower(x, y, 26, { fill: palette.gold, core: palette.maroon })),
  ], background)
  return {
    rings: card('#fdf0dc', [[180, 260, 150, '#f0a9a0'], [460, 560, 160, '#f4c56e']], [
      circle(248, 420, 120, 'none', { stroke: 'url(#goldAcross)', 'stroke-width': 30 }), circle(378, 420, 120, 'none', { stroke: 'url(#goldAcross)', 'stroke-width': 30 }),
      path('M378 298L332 246L352 216H404L424 246Z', '#dff3f7', { stroke: '#7fb2bf', 'stroke-width': 4 }), line('M332 246H424M352 216L366 246L378 298L392 246L404 216', '#7fb2bf', 3),
      times(9, (i) => flower(130 + i * 46, 640 + Math.sin(i) * 16, 30, { petals: 6, fill: i % 2 ? '#e0567a' : '#f7a9bb', core: palette.yellow })),
    ]),
    kites: card('#cfe7f1', [[160, 200, 160, '#ffffff'], [460, 600, 190, '#f9d79c']], [
      [[220, 280, 1.5, '#d8382b', '#ffc93c', -14], [430, 210, 1, '#f39a1e', '#7a1a12', 16], [430, 500, 1.25, '#2c7a4f', '#fff1cd', 10]].map(([x, y, s, color, core, rotate]) => at(x, y, [
        line('M0 90Q-50 220 30 330', '#7a1a12', 2), path('M0-90L80 0L0 90L-80 0Z', color), path('M0-90L80 0H-80Z', '#ffffff40'), circle(0, 0, 22, core), path('M0 86L26 124H-26Z', core),
      ], { scale: s, rotate })),
    ]),
    garlands: card('#fbe3c2', [[312, 300, 210, '#f7a35c'], [312, 640, 160, '#d9583c']], [
      [210, 414].map((x, k) => times(27, (i) => { const a = -Math.PI / 2 + 0.35 + (i / 26) * (Math.PI * 2 - 0.7); return marigold(x + Math.cos(a) * 118, 370 + Math.sin(a) * 210, 25, ...(k ? ['#e34b2c', '#9c1c17'] : [])) })),
      [210, 414].map((x) => [flower(x, 600, 48, { petals: 10, fill: '#fff1dc', core: palette.maroon }), garland(x, 640, x, 700, 0, 13)]),
    ]),
    diamond: card('#e9e4f2', [[312, 360, 200, '#a9d7e6'], [160, 640, 140, '#f0c36a']], [
      times(18, (i) => line(`M312 380L${312 + Math.cos(i * 0.349) * 270} ${380 + Math.sin(i * 0.349) * 270}`, '#ffffff', 5)),
      path('M152 320L232 220H392L472 320L312 540Z', '#bfe6ef'), path('M152 320H232L312 540ZM392 320H472L312 540Z', '#8fc9d8'), path('M232 320H392L312 540Z', '#e6f8fb'), path('M232 220L192 270 152 320H232L272 220ZM392 220L352 220 392 320H472Z', '#d6f1f6'), path('M272 220H352L392 320H232Z', '#ffffff'),
      line('M152 320L232 220H392L472 320L312 540ZM152 320H472M232 320L312 540L392 320L352 220M232 320L272 220', '#4d8fa3', 4),
      at(130, 660, vine(364, 32, { color: palette.gold, core: palette.maroon })),
    ]),
    lamps: card('#4a1230', [[312, 420, 230, '#e08a2a'], [312, 700, 160, '#8f2b45']], [
      [[312, 560, 260], [170, 640, 170], [454, 640, 170]].map(([x, y, s]) => [circle(x, y - s * 0.4, s * 0.5, '#ffc34f', { opacity: 0.22 }), lamp(x, y, s), flame(x, y - s * 0.04, s * 0.36)]),
      times(5, (i) => [line(`M${112 + i * 100} 44V${150 + (i % 2) * 70}`, palette.gold, 3), lotus(112 + i * 100, 200 + (i % 2) * 70, 48, palette.foil, palette.maroon)]),
    ]),
    lotus: card('#d9ead2', [[312, 480, 220, '#f4a9b4'], [312, 200, 150, '#ffe29a']], [
      circle(312, 230, 74, '#ffd05a'), lotus(312, 520, 250, '#f08aa2', '#b9375b'), lotus(312, 530, 160, '#fbd3da', '#d9617e'),
      [150, 312, 474].map((x) => ellipse(x, 590, 120, 27, x === 312 ? '#4d7a2a' : '#6d9a3c')),
      times(5, (i) => line(`M${110 + i * 20} ${640 + i * 18}H${514 - i * 20}`, '#7fb2a8', 5)),
    ]),
  }
}

/** Link preview shown by WhatsApp and other apps. */
export const shareImage = ({ first, second, date, place }) => svg(1200, 630, [
  invitationFrame(1200, 630).replace(/<svg[^>]*>/, '<g>').replace('</svg>', '</g>'),
  `<g text-anchor="middle" font-family="Georgia, serif" fill="#771108"><text x="600" y="262" font-size="30" font-style="italic">The wedding of</text><text x="600" y="350" font-size="78" letter-spacing="4">${first} &amp; ${second}</text><text x="600" y="412" font-size="32">${date}</text><text x="600" y="456" font-size="30" font-style="italic">${place}</text></g>`,
])
