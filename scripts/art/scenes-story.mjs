/** Hero, doorway and riverside artwork. */
import {
  arch, at, beads, brassLamp, circle, ellipse, flower, garland, gradient, leaf, line, lotus, palette,
  path, pot, radial, random, rect, strand, svg, times, vine,
} from './lib.mjs'
import { coupleSeated, coupleWalking } from './people.mjs'

/* ---------- Hero ---------- */

export function sky() {
  const next = random(11)
  const cloud = (x, y, scale) => at(x, y, [
    times(13, (i) => circle((i - 6) * 46, 22 + next() * 16, 34 + next() * 24, '#d9e3ea')),
    times(15, () => circle((next() - 0.5) * 420, -next() * 80, 42 + next() * 52, '#fff6e6')),
    times(9, () => circle((next() - 0.5) * 240, -70 - next() * 70, 36 + next() * 42, '#fffaf0')),
  ], { scale })
  return svg(2000, 1600, [
    rect(0, 0, 2000, 1600, 'url(#air)'),
    tag3(cloud(190, 330, 1.05)), tag3(cloud(1800, 520, 1.3)), tag3(cloud(330, 960, 0.8)),
    tag3(cloud(1500, 1130, 0.65)), tag3(cloud(1310, 190, 0.45)), tag3(cloud(60, 1330, 1.1)), tag3(cloud(1850, 1400, 1)),
  ], gradient('air', [[0, '#1d6da8'], [0.45, '#3f94c8'], [0.75, '#86c5df'], [1, '#f8e3c0']]))
}
const tag3 = (content) => `<g filter="url(#shade)" opacity=".94">${content.toString()}</g>`

const finial = (x, y, s) => at(x, y, [
  ellipse(0, -8, 22, 9, 'url(#goldAcross)'), circle(0, -26, 15, 'url(#goldAcross)'),
  ellipse(0, -44, 11, 6, 'url(#goldAcross)'), path('M-8-46Q0-60 0-96Q0-60 8-46Z', palette.gold),
], { scale: s })

const dome = (x, base, width, fill = 'url(#stoneLight)') => {
  const h = width * 0.72
  return at(x, base, [
    path(`M${-width / 2} 0C${-width * 0.68} ${-h * 0.55} ${-width * 0.24} ${-h * 0.8} 0 ${-h * 1.08}C${width * 0.24} ${-h * 0.8} ${width * 0.68} ${-h * 0.55} ${width / 2} 0Z`, fill),
    [-0.3, -0.12, 0.12, 0.3].map((f) => line(`M${f * width} 0C${f * width * 1.45} ${-h * 0.5} ${f * width * 0.5} ${-h * 0.8} 0 ${-h * 1.05}`, '#a9532f55', width * 0.014)),
    rect(-width * 0.54, -width * 0.05, width * 1.08, width * 0.09, 'url(#goldAcross)'),
    times(12, (i) => circle(-width * 0.5 + (i * width) / 11, width * 0.055, width * 0.035, 'url(#stone)')),
    finial(0, -h * 1.03, width / 210),
  ])
}

const chhatri = (x, base, width) => [
  rect(x - width * 0.44, base - width * 0.7, width * 0.88, width * 0.7, '#5b2315'),
  times(4, (i) => rect(x - width * 0.44 + i * width * 0.265, base - width * 0.7, width * 0.085, width * 0.7, 'url(#stoneLight)')),
  times(3, (i) => path(`M${x - width * 0.36 + i * width * 0.265} ${base - width * 0.42}L${arch(x - width * 0.266 + i * width * 0.265, base - width * 0.62, width * 0.18, base - width * 0.42, 2)}V${base - width * 0.7}H${x - width * 0.36 + i * width * 0.265}Z`, 'url(#stone)')),
  path(`M${x - width * 0.6} ${base - width * 0.62}L${x - width * 0.48} ${base - width * 0.76}H${x + width * 0.48}L${x + width * 0.6} ${base - width * 0.62}Z`, 'url(#stone)'),
  rect(x - width * 0.52, base - width * 0.08, width * 1.04, width * 0.1, 'url(#goldAcross)'),
  dome(x, base - width * 0.78, width * 0.86),
]

const niche = (x, y, width, height, fill = '#4c1c12') => [
  rect(x - width * 0.62, y - width * 0.16, width * 1.24, height + width * 0.16, 'url(#stoneLight)'),
  rect(x - width * 0.55, y - width * 0.1, width * 1.1, height + width * 0.1, '#c0683a'),
  path(`M${x - width / 2} ${y + height}V${y + height * 0.45}L${arch(x, y, width, y + height * 0.45, 3)}V${y + height}Z`, fill),
]

const balcony = (x, y, width) => [
  niche(x, y, width * 0.72, width * 1.15, '#3d160f'),
  path(`M${x - width * 0.62} ${y - width * 0.05}L${x - width * 0.42} ${y - width * 0.32}H${x + width * 0.42}L${x + width * 0.62} ${y - width * 0.05}Z`, 'url(#stone)'),
  dome(x, y - width * 0.34, width * 0.62),
  rect(x - width * 0.6, y + width * 0.84, width * 1.2, width * 0.36, 'url(#stoneLight)'),
  times(7, (i) => circle(x - width * 0.48 + i * width * 0.16, y + width * 1.02, width * 0.055, '#a9532f')),
  path(`M${x - width * 0.6} ${y + width * 1.2}H${x + width * 0.6}Q${x + width * 0.3} ${y + width * 1.55} ${x} ${y + width * 1.6}Q${x - width * 0.3} ${y + width * 1.55} ${x - width * 0.6} ${y + width * 1.2}Z`, 'url(#stone)'),
]

const lattice = (x, y, width, height, gap, stroke) => [
  rect(x, y, width, height, '#7d3a22'),
  times(Math.floor(width / gap) + 1, (i) => line(`M${x + i * gap} ${y}V${y + height}`, stroke, 3)),
  times(Math.floor(height / gap) + 1, (i) => line(`M${x} ${y + i * gap}H${x + width}`, stroke, 3)),
]

export function palace() {
  const next = random(5)
  const mirrored = (draw) => [draw(1), draw(-1)]
  const X = (side, d) => 1000 + side * d
  return svg(2000, 2000, [
    // rear central tower
    rect(790, 560, 420, 500, 'url(#stone)'),
    times(3, (i) => niche(870 + i * 130, 650, 74, 190)),
    rect(765, 880, 470, 34, 'url(#goldAcross)'),
    chhatri(1000, 580, 330),
    // wings
    rect(150, 1130, 1700, 870, 'url(#stone)'),
    times(230, () => rect(160 + next() * 1660, 1150 + Math.floor(next() * 33) * 26, 30 + next() * 60, 3, '#8b3f2338')),
    rect(130, 1108, 1740, 40, 'url(#goldAcross)'),
    times(44, (i) => path(`M${150 + i * 38.7} 1110V1080Q${169 + i * 38.7} 1050 ${188 + i * 38.7} 1080V1110Z`, 'url(#stoneLight)')),
    mirrored((s) => [chhatri(X(s, 545), 1085, 150), balcony(X(s, 430), 1270, 130), balcony(X(s, 620), 1270, 130)]),
    rect(150, 1545, 1700, 26, 'url(#stoneLight)'),
    beads(160, 1586, 1840, 1586, 8, 26, palette.maroon),
    mirrored((s) => times(3, (i) => [
      niche(X(s, 400 + i * 128), 1660, 86, 270, '#43170f'),
      lattice(X(s, 400 + i * 128) - 43, 1855, 86, 75, 14, '#e9b27a'),
    ])),
    // corner towers
    mirrored((s) => [
      rect(X(s, 860) - 120, 930, 240, 1070, 'url(#stoneLight)'),
      rect(X(s, 860) - 135, 1190, 270, 30, 'url(#goldAcross)'),
      rect(X(s, 860) - 135, 1560, 270, 30, 'url(#goldAcross)'),
      niche(X(s, 860), 1010, 100, 150), niche(X(s, 860), 1290, 110, 220), niche(X(s, 860), 1670, 120, 260),
      chhatri(X(s, 860), 935, 230),
    ]),
    // gate
    rect(690, 960, 620, 1040, 'url(#stoneLight)'),
    rect(665, 940, 670, 44, 'url(#goldAcross)'),
    times(17, (i) => path(`M${680 + i * 37.6} 942V908Q${699 + i * 37.6} 876 ${718 + i * 37.6} 908V942Z`, 'url(#stone)')),
    mirrored((s) => [
      rect(X(s, 262) - 58, 984, 116, 1016, 'url(#stone)'),
      times(4, (i) => niche(X(s, 262), 1040 + i * 238, 62, 160, '#6b2a18')),
      chhatri(X(s, 262), 945, 140),
    ]),
    rect(805, 1010, 390, 116, palette.maroon),
    at(822, 1068, vine(356, 34)),
    path(`M790 2000V1500L${arch(1000, 1170, 420, 1500, 5)}V2000Z`, 'url(#goldAcross)'),
    path(`M818 2000V1505L${arch(1000, 1206, 364, 1505, 5)}V2000Z`, '#2f0d08'),
    ellipse(1000, 1850, 150, 260, 'url(#glow)'),
    path('M832 1500L912 1530V2000H832ZM1168 1500L1088 1530V2000H1168Z', 'url(#woodAcross)'),
    [856, 888, 1112, 1144].map((x) => beads(x, 1560, x, 1960, 5, 44, palette.foil)),
    garland(792, 1330, 1000, 1220, 34, 15), garland(1000, 1220, 1208, 1330, 34, 15),
    strand(800, 1345, 290, 13), strand(1200, 1345, 290, 13),
    mirrored((s) => brassLamp(X(s, 165), 1996, 250)),
  ], radial('glow', [[0, '#ffd27a', 0.95], [0.5, '#e8842a', 0.5], [1, '#e8842a', 0]]))
}

export function tree() {
  const next = random(23)
  const greens = [palette.leafDark, palette.leaf, palette.leaf, palette.leafLight]
  const clusters = [[90, 150, 190], [270, 110, 150], [430, 210, 150], [130, 360, 200], [350, 370, 170], [540, 340, 120], [650, 430, 90], [90, 580, 170], [290, 560, 140], [440, 530, 100]]
  return svg(800, 1200, [
    path('M-20 1200Q70 960 30 700Q0 520 60 330L110 340Q70 520 110 690Q150 960 110 1200Z', '#6b3f1f'),
    line('M70 690Q190 560 330 480Q470 420 640 430M70 520Q190 380 280 170M90 420Q240 330 440 250M60 800Q160 700 260 620', '#6b3f1f', 24),
    line('M60 1180Q100 960 66 700', '#8a5a30', 9),
    clusters.map(([x, y, r]) => times(Math.round(r * 0.62), (i) => {
      const angle = next() * Math.PI * 2
      const distance = r * Math.sqrt(next())
      return leaf(x + Math.cos(angle) * distance, y + Math.sin(angle) * distance * 0.8, 52 + next() * 34, 90 + next() * 180, i < r * 0.2 ? greens[0] : greens[Math.floor(next() * 4)])
    })),
    clusters.slice(3).map(([x, y]) => flower(x + 30, y + 40, 26, { petals: 5, fill: '#fff4dc', core: palette.yellow })),
  ])
}

export function hedge() {
  const next = random(31)
  return svg(1600, 420, [
    times(520, (i) => leaf(next() * 1600, 420 - next() * (i < 200 ? 130 : 200) * Math.sin(0.35 + next() * 2.4), 60 + next() * 56, -60 + next() * 120, [palette.leafDark, palette.leaf, palette.leafLight][Math.floor(next() * 3)])),
    times(46, () => flower(40 + next() * 1520, 250 + next() * 150, 15 + next() * 12, { petals: 5, fill: next() > 0.4 ? '#fff4dc' : '#f08a7c', core: palette.yellow })),
  ])
}

export const kite = (color, tailColor) => svg(200, 300, [
  path('M100 10L180 90L100 180L20 90Z', color),
  path('M100 10L180 90H20Z', '#ffffff35'),
  line('M100 10V180M20 90Q100 40 180 90', '#4a0f0a90', 3),
  circle(100, 92, 20, tailColor),
  path('M100 176L128 214H72Z', tailColor),
  line('M100 210Q70 240 104 262Q130 280 100 298', '#fff6e6', 3),
])

/* ---------- Doorway ---------- */

/** Wall seen from outside. The opening (x 1000-1400, y 330-1040) stays transparent. */
export function facade() {
  const mirrored = (draw) => [draw(1), draw(-1)]
  const X = (side, d) => 1200 + side * d
  const wall = `M0 0H2400V1200H0ZM1000 330V1040H1400V330Z`
  const rangoli = (x, y, s) => at(x, y, [
    line('M0 0V-300M0-60Q-60-90-70-150M0-60Q60-90 70-150M0-150Q-46-176-54-226M0-150Q46-176 54-226', '#fff1dc', 6),
    lotus(0, -300, 74, '#fff1dc', palette.terracotta),
    [[-70, -160], [70, -160], [-54, -236], [54, -236], [-50, -60], [50, -60]].map(([fx, fy]) => flower(fx, fy, 24, { fill: '#fff1dc', core: palette.terracotta })),
    path('M-34 0H34L24 60H-24Z', '#fff1dc'),
  ], { scale: s })
  return svg(2400, 1200, [
    path(wall, 'url(#wall)', { 'fill-rule': 'evenodd' }),
    path(wall, '#fff', { 'fill-rule': 'evenodd', filter: 'url(#grain)', opacity: 0.6 }),
    rect(0, 1040, 2400, 160, '#8f3a24'),
    times(10, (i) => line(`M${1200 + (i - 4.5) * 190} 1040L${1200 + (i - 4.5) * 420} 1200`, '#6d2817', 4)),
    line('M0 1100H2400', '#6d2817', 4),
    mirrored((s) => [
      rect(s > 0 ? 1510 : 0, 860, 890, 14, '#fff1dc'), rect(s > 0 ? 1510 : 0, 940, 890, 10, '#fff1dc'),
      times(24, (i) => path(`M${X(s, 326 + i * 38) - 17} 934L${X(s, 326 + i * 38)} 884L${X(s, 326 + i * 38) + 17} 934Z`, '#fff1dc')),
      rangoli(X(s, 420), 820, 1.05), rangoli(X(s, 850), 820, 1.05),
      strand(X(s, 560), 0, 330, 17), strand(X(s, 635), 0, 220, 14), strand(X(s, 710), 0, 330, 17),
      strand(X(s, 1000), 0, 300, 17), strand(X(s, 1080), 0, 200, 14),
      brassLamp(X(s, 600), 1120, 420), pot(X(s, 740), 1130, 120), brassLamp(X(s, 1010), 1120, 420),
      times(9, (i) => flower(X(s, 690 + i * 12), 1004 - Math.sin((i / 8) * Math.PI) * 24, 20, { fill: i % 2 ? palette.yellow : palette.marigold, core: palette.maroon })),
    ]),
    // carved frame
    path('M885 1040V215H1515V1040H1400V330H1000V1040Z', 'url(#woodAcross)'),
    path('M900 1040V230H1500V1040H1480V250H920V1040Z', '#d28a45'),
    path('M984 1040V314H1416V1040H1400V330H1000V1040Z', '#e2a457'),
    at(935, 290, vine(530, 26, { color: '#e0a058', core: '#6b2f12' })),
    mirrored((s) => at(X(s, 247), 1000, vine(650, 24, { color: '#e0a058', core: '#6b2f12' }), { rotate: -90 })),
    lotus(1200, 312, 60, '#e88a5a', '#6b2f12'),
    path('M860 215L890 160H1510L1540 215Z', 'url(#woodAcross)'), beads(890, 188, 1510, 188, 8, 31, palette.foil),
    times(17, (i) => leaf(885 + i * 39.4, 212, 96, 180 + (i % 2 ? 9 : -9), i % 2 ? palette.leaf : palette.leafDark)),
    times(4, (i) => garland(875 + i * 162.5, 212, 1037.5 + i * 162.5, 212, 17, 15)),
    mirrored((s) => strand(X(s, 330), 215, 370, 16)),
    rect(860, 1036, 680, 34, '#c47a3c'), beads(880, 1053, 1520, 1053, 7, 24, '#fff1dc'),
  ], radial('wall', [[0, '#d9683f'], [0.6, '#bb4b2b'], [1, '#8a3019']]))
}

export const doorLeaf = () => svg(200, 710, [
  rect(0, 0, 200, 710, 'url(#woodAcross)'), rect(12, 12, 176, 686, '#8a4a22'), rect(22, 22, 156, 666, '#6f3616'),
  times(4, (i) => [
    rect(34, 36 + i * 163, 132, 148, '#9a5628'), rect(44, 46 + i * 163, 112, 128, '#7b3f1d'),
    flower(100, 110 + i * 163, 50, { petals: 12, fill: '#c57b3d', core: '#5b2a12', stroke: '#5b2a12' }),
  ]),
  times(5, (i) => [circle(24, 28 + i * 163, 8, palette.foil), circle(176, 28 + i * 163, 8, palette.foil)]),
  line('M160 340a20 24 0 1 0 1 0', palette.foil, 7),
])

export function courtyard() {
  const next = random(8)
  return svg(1200, 1000, [
    rect(0, 0, 1200, 1000, 'url(#dawn)'),
    rect(0, 250, 1200, 560, '#f0cf9c'), rect(0, 250, 1200, 560, '#fff', { filter: 'url(#grain)', opacity: 0.5 }),
    rect(0, 130, 1200, 120, '#b5552f'),
    times(6, (row) => times(31, (i) => path(`M${i * 40 - 10 + (row % 2) * 20} ${140 + row * 20}q18 26 36 0Z`, row % 2 ? '#cf7142' : '#983f20'))),
    times(5, (i) => [
      path(`M${105 + i * 220} 800V520L${arch(190 + i * 220, 330, 170, 520, 3)}V800Z`, '#8a4527'),
      path(`M${118 + i * 220} 800V525L${arch(190 + i * 220, 348, 144, 525, 3)}V800Z`, '#4f2213'),
    ]),
    rect(0, 770, 1200, 60, '#a5432a'), beads(0, 786, 1200, 786, 6, 22, '#fff1dc'),
    rect(0, 830, 1200, 170, '#c98457'),
    times(8, (i) => line(`M${600 + (i - 3.5) * 150} 830L${600 + (i - 3.5) * 290} 1000`, '#a96238', 3)),
    // tulsi planter
    path('M500 900H700L680 760H520Z', '#f7e2bd'), path('M490 760H710V736H490Z', palette.maroon), flower(600, 830, 44, { fill: palette.maroon, core: palette.gold }),
    times(150, () => leaf(600 + (next() - 0.5) * 230, 720 - next() * 250, 42, -80 + next() * 160, next() > 0.4 ? palette.leafLight : palette.leaf)),
    times(130, () => leaf(1010 + next() * 190, 60 + next() * 300, 62, 100 + next() * 160, next() > 0.4 ? palette.leafLight : palette.leaf)),
    ellipse(480, 930, 200, 26, '#ffdf9a50'), ellipse(860, 960, 140, 18, '#ffdf9a50'),
  ], gradient('dawn', [[0, '#9fd0e6'], [0.3, '#fbe7bf']]))
}

export const couple = () => svg(900, 1500, coupleWalking())

/* ---------- Memories and venue strips ---------- */

export function gathering() {
  const banana = (x) => [
    path(`M${x - 22} 690Q${x - 8} 420 ${x - 14} 200H${x + 16}Q${x + 12} 430 ${x + 26} 690Z`, '#7b9a3a'),
    [-96, -62, -30, 28, 60, 98].map((angle, i) => leaf(x, 230, 235 - Math.abs(angle) * 0.4, angle, i % 2 ? palette.leaf : palette.leafDark)),
  ]
  const table = (x, width, height) => [
    rect(x - width / 2, 690 - height, width, 20, 'url(#woodAcross)'),
    path(`M${x - width / 2 + 10} ${712 - height}H${x - width / 2 + 30}L${x - width / 2 + 24} 690H${x - width / 2 + 8}ZM${x + width / 2 - 10} ${712 - height}H${x + width / 2 - 30}L${x + width / 2 - 24} 690H${x + width / 2 - 8}Z`, '#5b2a12'),
    rect(x - width / 2 + 16, 712 - height, width - 32, 26, '#7b3f1d'), beads(x - width / 2 + 28, 725 - height, x + width / 2 - 28, 725 - height, 5, 18, palette.foil),
  ]
  const vase = (x, ground, size, seed) => [bouquetAt(x, ground - size * 0.95, size * 0.95, seed), pot(x, ground, size)]
  const bowl = (x, y) => [times(9, (i) => marigoldDot(x - 44 + i * 11, y - 46 - Math.sin((i / 8) * Math.PI) * 24)), path(`M${x - 62} ${y - 46}Q${x} ${y - 30} ${x + 62} ${y - 46}Q${x + 44} ${y} ${x} ${y}Q${x - 44} ${y} ${x - 62} ${y - 46}Z`, 'url(#goldAcross)')]
  return svg(2000, 720, [
    ellipse(1000, 700, 1000, 26, '#8a420f2e'),
    vase(60, 660, 190, 3), table(230, 230, 220), vase(230, 470, 130, 4), vase(395, 690, 150, 5), brassLamp(520, 690, 260), bowl(625, 694),
    banana(1890), table(1690, 210, 170), vase(1690, 520, 120, 6), vase(1560, 690, 150, 7), brassLamp(1440, 690, 260), bowl(1340, 694), vase(1800, 700, 130, 9),
    path('M600 715L700 640H1300L1400 715Z', '#8e2a1b'), path('M640 706L718 650H1282L1360 706Z', '#c0562b'), beads(700, 644, 1300, 644, 5, 20, palette.foil), beads(622, 711, 1378, 711, 5, 21, palette.foil),
    coupleSeated(1000, 684, 1.02),
  ])
}
const marigoldDot = (x, y) => [circle(x, y, 13, palette.marigold), circle(x, y, 7, palette.yellow)]
function bouquetAt(x, y, radius, seed) {
  const next = random(seed)
  const colors = ['#fff4dc', '#f3a6a0', palette.yellow]
  return [
    times(24, () => leaf(x, y, radius * (0.8 + next() * 0.6), -80 + next() * 160, next() > 0.5 ? palette.leaf : palette.leafDark)),
    times(26, (i) => {
      const angle = -Math.PI * (0.1 + next() * 0.8)
      const distance = radius * (0.3 + next() * 0.85)
      return flower(x + Math.cos(angle) * distance, y + Math.sin(angle) * distance, radius * 0.14, { petals: 5, fill: colors[i % 3], core: palette.gold })
    }),
  ]
}

/** Sunset over the Tapi, with a cable-stayed bridge and a riverside palace. */
export function riverside() {
  const next = random(17)
  const tower = (x, height, width) => [
    rect(x - width / 2, 520 - height, width, height, 'url(#stoneLight)'),
    times(Math.floor(height / 46), (row) => times(2, (i) => path(`M${x - width * 0.32 + i * width * 0.38} ${510 - height + row * 46 + 34}v-14q${width * 0.12}-18 ${width * 0.24} 0v14Z`, '#9b4a2b'))),
    dome(x, 522 - height, width * 0.9),
  ]
  const pylon = (x) => [
    times(9, (i) => line(`M${x} ${250 + i * 9}L${x - 40 - i * 34} 498M${x} ${250 + i * 9}L${x + 40 + i * 34} 498`, '#8a3b2470', 2.5)),
    path(`M${x - 13} 560L${x - 5} 220H${x + 5}L${x + 13} 560Z`, '#a34a2c'),
  ]
  return svg(2400, 720, [
    rect(0, 0, 2400, 560, 'url(#dusk)'),
    circle(430, 395, 74, '#fff0b4'), circle(430, 395, 130, '#ffd97955'),
    times(12, (i) => ellipse(180 + next() * 900, 300 + i * 15, 120 + next() * 160, 5 + next() * 4, '#f08a5a66')),
    path('M0 500Q200 410 420 470Q640 390 860 460Q1100 400 1340 470Q1600 390 1880 460Q2160 400 2400 480V560H0Z', '#d98a7a80'),
    [pylon(330), pylon(700)], rect(0, 496, 1010, 15, '#a34a2c'), times(9, (i) => rect(40 + i * 112, 510, 9, 46, '#a34a2c')),
    times(48, (i) => leaf(960 + i * 31, 524, 50 + next() * 70, -14 + next() * 28, next() > 0.5 ? '#5e7a34' : '#476429')),
    // palace
    at(320, 0, [
    rect(1130, 380, 900, 144, 'url(#stoneLight)'), times(17, (i) => path(`M${1150 + i * 51} 520V440L${arch(1168 + i * 51, 410, 36, 440, 2)}V520Z`, '#d9762c')),
    rect(1115, 366, 930, 18, 'url(#goldAcross)'), tower(1140, 220, 90), tower(2020, 220, 90), tower(1360, 180, 70), tower(1800, 180, 70),
    rect(1470, 300, 220, 224, 'url(#stoneLight)'), path(`M1525 522V430L${arch(1580, 350, 110, 430, 4)}V522Z`, '#b5501f'), rect(1455, 290, 250, 16, 'url(#goldAcross)'), dome(1580, 292, 190), dome(1488, 292, 60), dome(1672, 292, 60),
    ]),
    // river
    rect(0, 552, 2400, 168, 'url(#river)'),
    times(90, () => ellipse(next() * 2400, 566 + next() * 110, 24 + next() * 80, 2.4, next() > 0.5 ? '#fff1c880' : '#c8683c55')),
    times(6, (i) => ellipse(430, 572 + i * 17, 80 - i * 8, 4, '#fff3c4b0')),
    [[820, 612, 0.8], [1230, 652, 1.1], [1880, 622, 0.9]].map(([x, y, s]) => at(x, y, [
      ellipse(0, 6, 90, 7, '#7b3a2050'), path('M-88-22Q0 22 88-22Q66 8 0 10Q-66 8-88-22Z', '#6b2a18'), path('M-34-20Q0-62 40-20Z', '#e0a04a'), line('M-34-20Q0-62 40-20', palette.maroon, 4), circle(-56, -44, 7, '#5a2714'), path('M-68-16L-62-40H-50L-46-16Z', '#fff1dc'),
    ], { scale: s })),
    // near bank
    path('M0 690Q400 662 800 690T1600 690T2400 686V720H0Z', '#5e7a34'),
    times(420, () => { const x = next() * 2400; return leaf(x, 726 - next() * 34, 40 + next() * 66, -45 + next() * 90, [palette.leafDark, palette.leaf, palette.leafLight][Math.floor(next() * 3)]) }),
    times(80, () => flower(next() * 2400, 662 + next() * 52, 12 + next() * 14, { petals: 6, fill: ['#e0567a', '#f39ab0', '#fff1dc'][Math.floor(next() * 3)], core: palette.yellow })),
  ], [
    gradient('dusk', [[0, '#f8d6a100'], [0.45, '#fbc27e'], [1, '#ef8f5c']]).replace('stop-color="#f8d6a100"', 'stop-color="#f8d6a1" stop-opacity="0"'),
    gradient('river', [[0, '#f3a86a'], [0.5, '#dd8a63'], [1, '#a8604f']]),
  ].join(''))
}

export function blossomBranch() {
  const next = random(41)
  const points = times(74, () => { const t = next(); return [30 + t * 560 + (next() - 0.5) * 120, 40 + (1 - t) ** 1.7 * 620 * next() + next() * 130] })
  return svg(700, 900, [
    line('M-20 860Q90 560 40 300Q60 120 280 70Q440 40 640 110M40 330Q150 250 300 240M50 470Q130 430 190 440M130 130Q230 180 340 170', '#7b4a28', 17),
    points.map(([x, y]) => leaf(x, y, 44 + next() * 34, next() * 360, next() > 0.4 ? palette.leaf : palette.leafDark)),
    times(10, (i) => leaf(30 + next() * 90, 360 + i * 48, 60, next() * 360, palette.leaf)),
    points.slice(0, 34).map(([x, y]) => flower(x, y, 22 + next() * 16, { petals: 6, fill: next() > 0.45 ? '#e0567a' : '#f7a9bb', core: palette.yellow, stroke: '#b9375b' })),
    times(6, () => flower(50 + next() * 60, 380 + next() * 420, 28, { petals: 6, fill: '#e0567a', core: palette.yellow, stroke: '#b9375b' })),
  ])
}
