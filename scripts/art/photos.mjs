/** Drawn pre-wedding pictures for the gallery, used until real photos replace them. */
import { arch, at, beads, bouquet, circle, ellipse, flower, garland, gradient, leaf, line, palette, path, pot, radial, random, rect, svg, times } from './lib.mjs'
import { person } from './guests.mjs'
import { coupleWalking } from './people.mjs'
import { embed, lantern, lights, nightDefs, peacock } from './scenes-journey.mjs'
import { blossomBranch, hedge, kite, palace, riverside, sky, tree } from './scenes-story.mjs'

const soft = ['#e0567a', '#f7a9bb', '#fff1dc']
/** The couple side by side, leaning in and holding hands. */
const duo = (x, ground, scale, bride, groom, { gap = 64, tilt = 3, pose = 'stand', handsUp = false } = {}) => at(x, ground, [
  at(gap, 0, person(0, 0, { pose, hands: [[-gap + 2, -172], handsUp ? [92, -372] : [44, -164]], ...groom }), { rotate: -tilt }),
  at(-gap, 0, person(0, 0, { woman: true, pose, hands: [handsUp ? [-92, -360] : [-44, -168], [gap - 2, -172]], ...bride, scale: 0.96 }), { rotate: tilt }),
], { scale })
const petals = (seed, count, width, height, colors = soft) => {
  const next = random(seed)
  return times(count, () => ellipse(next() * width, next() * height, 6 + next() * 9, 4 + next() * 4, colors[Math.floor(next() * colors.length)], { opacity: 0.9 }))
}

/** Palace at sunset, 2400 x 1500. Everything important is in the middle, so it also works cropped to a phone. */
export const palacePhoto = () => svg(2400, 1500, [
  rect(0, 0, 2400, 1500, 'url(#goldenHour)'), circle(1640, 470, 420, 'url(#lowSun)'), circle(1640, 470, 74, '#fff3c0'),
  path('M0 960Q400 820 800 910Q1300 840 1700 910Q2100 830 2400 930V1200H0Z', '#c98a86'),
  embed(palace(), 550, 60, 1300, 1300),
  rect(0, 1170, 2400, 330, 'url(#eveningLawn)'), path('M1010 1170H1390L1680 1500H720Z', '#f3d5a8'), path('M1010 1170H1040L790 1500H720ZM1390 1170H1360L1610 1500H1680Z', '#d9a56e'),
  embed(hedge(), -120, 1010, 1050, 276), embed(hedge(), 1470, 1010, 1050, 276),
  embed(tree(), -90, 330, 640, 960), at(2490, 330, embed(tree(), 0, 0, 640, 960), { flip: true }),
  peacock(640, 1400, 1.25, false), peacock(1760, 1400, 1.25, true),
  duo(1200, 1440, 2.05, { cloth: '#c2185b', top: '#8f1450', scarf: '#f7a9bb', blossoms: true }, { cloth: '#fff0d0', top: '#f8e6c0', scarf: '#8f1450' }),
  petals(3, 70, 2400, 1500),
], [gradient('goldenHour', [[0, '#8f6aa0'], [0.35, '#f0a08a'], [0.7, '#fbd59a']]), radial('lowSun', [[0, '#ffe9a8', 0.95], [1, '#ffe9a8', 0]]), gradient('eveningLawn', [[0, '#a9a24e'], [1, '#5a6f2c']])].join(''))

/** Photo studio with a flower ring and two lights, 1200 x 1500. */
export const studioPhoto = () => {
  const softbox = (x, flip) => at(x, 0, [
    line('M0 1330V420M0 1230L-70 1350M0 1230L70 1350', '#3a2430', 11), path('M-110 250L90 200V520L-110 470Z', '#3a2430'), path('M90 200L118 192V528L90 520Z', '#fffaf0'),
    path('M118 200L620 60V780L118 520Z', 'url(#beam)'),
  ], { flip })
  return svg(1200, 1500, [
    rect(0, 0, 1200, 1500, '#6d4152'), rect(0, 1240, 1200, 260, '#4b2a38'),
    rect(190, 60, 820, 26, '#3a2430', { rx: 13 }), path('M220 80H980V1160Q980 1290 1130 1420H70Q220 1290 220 1160Z', 'url(#paperRoll)'),
    softbox(120, false), softbox(1080, true),
    circle(600, 700, 380, 'none', { stroke: 'url(#goldAcross)', 'stroke-width': 14 }),
    bouquet(330, 520, 130, 5, soft), bouquet(870, 960, 140, 8, soft), bouquet(420, 1010, 110, 12, soft),
    times(9, (i) => { const a = -2.5 + i * 0.13; return flower(600 + Math.cos(a) * 380, 700 + Math.sin(a) * 380, 30, { petals: 6, fill: soft[i % 3], core: palette.gold }) }),
    ellipse(600, 1330, 330, 34, '#8a4f4a40'),
    duo(600, 1330, 2, { cloth: '#f7a9bb', top: '#e0567a', trim: '#fff1dc' }, { cloth: '#fff', top: '#5b2038', scarf: '#f7a9bb' }),
    pot(215, 1400, 150), bouquet(215, 1255, 100, 21, soft), petals(6, 26, 1200, 1500),
  ], [gradient('paperRoll', [[0, '#fbe3d6'], [1, '#f1bfae']]), gradient('beam', [[0, '#fff6dc66'], [1, '#fff6dc00']], { x2: 1, y2: 0 }).replace('stop-color="#fff6dc66"', 'stop-color="#fff6dc" stop-opacity=".4"').replace('stop-color="#fff6dc00"', 'stop-color="#fff6dc" stop-opacity="0"')].join(''))
}

/** Close-up under string lights, 1200 x 1500. */
export const lightsPhoto = () => {
  const next = random(44)
  return svg(1200, 1500, [
    rect(0, 0, 1200, 1500, 'url(#blueHour)'),
    times(46, () => circle(next() * 1200, next() * 1250, 18 + next() * 54, ['#ffcf6e', '#f39a6a', '#f7a9bb'][Math.floor(next() * 3)], { opacity: 0.1 + next() * 0.22 })),
    lights(-40, 120, 620, 250, 60), lights(560, 230, 1240, 90, 60), lights(-40, 330, 1240, 300, 90),
    duo(600, 2010, 3.9, { cloth: '#a81f1c', top: '#c93a2a', scarf: '#e0567a', blossoms: true }, { cloth: '#1f3a5f', top: '#23456f', scarf: '#f3c25a' }, { gap: 66, tilt: 3 }),
    lantern(130, 1470, 420), lantern(1070, 1470, 420), petals(9, 24, 1200, 1500),
  ], nightDefs + gradient('blueHour', [[0, '#171335'], [0.55, '#4d2558'], [1, '#a24a58']]))
}

/** Walking by the Tapi at sunset, 1800 x 1200. */
export const riverPhoto = () => svg(1800, 1200, [
  rect(0, 0, 1800, 1200, 'url(#riverSky)'), embed(riverside(), -60, 150, 3200, 960),
  rect(0, 1010, 1800, 190, '#8a4a30'), rect(0, 1000, 1800, 20, 'url(#goldAcross)'), times(13, (i) => line(`M${900 + (i - 6) * 170} 1020L${900 + (i - 6) * 300} 1200`, '#6b3520', 4)),
  ellipse(930, 1160, 260, 20, '#3a180f60'), at(690, 330, coupleWalking(), { scale: 0.575 }),
  embed(blossomBranch(), -30, -20, 460, 590), petals(12, 40, 1800, 1200),
], gradient('riverSky', [[0, '#7d5a94'], [0.35, '#f19a80'], [0.6, '#fbc27e']]))

/** Flying kites on a Surat terrace, 1800 x 1200. */
export const kitesPhoto = () => svg(1800, 1200, [
  embed(sky(), 0, -120, 1800, 1440),
  [[330, 130, 1.1, '#d8382b', '#ffc93c', -16], [1390, 90, 1.25, '#f7a81e', '#7a1a12', 14], [690, 60, 0.6, '#2c7a4f', '#fff1cd', 10], [1090, 250, 0.55, '#c2185b', '#ffc93c', -12], [140, 440, 0.5, '#23456f', '#fff1cd', 8]].map(([x, y, s, a, b, r]) => at(x, y, embed(kite(a, b), -100, -150, 200, 300), { scale: s, rotate: r })),
  line('M718 575Q520 420 330 170M1082 545Q1290 380 1390 130', '#fff6e6', 3),
  rect(0, 930, 1800, 270, 'url(#stoneLight)'), rect(0, 905, 1800, 30, 'url(#goldAcross)'),
  times(15, (i) => path(`M${i * 125 - 20} 1150V1040L${arch(i * 125 + 22, 975, 84, 1040, 3)}V1150Z`, '#b9603c')), rect(0, 1150, 1800, 50, '#a9532f'), beads(0, 1175, 1800, 1175, 6, 30, palette.foil),
  duo(900, 1190, 1.72, { cloth: '#ffc21a', top: '#e0567a', scarf: '#ffe08a' }, { cloth: '#fff', top: '#2f7d5a', scarf: '#ffc93c' }, { handsUp: true, tilt: 2, gap: 52 }),
])

/** On a swing under a flowering tree, 1200 x 1500. */
export const swingPhoto = () => {
  const next = random(71)
  return svg(1200, 1500, [
    rect(0, 0, 1200, 1500, 'url(#springSky)'), path('M0 1010Q300 900 640 970Q960 900 1200 980V1500H0Z', '#a9b96a'), rect(0, 1130, 1200, 370, 'url(#meadow)'),
    embed(tree(), -190, 20, 1000, 1500), at(1390, -120, embed(tree(), 0, 0, 860, 1290), { flip: true }),
    line('M390 230V1090M810 230V1090', '#8a5a30', 12), garland(390, 300, 390, 1040, 0, 15), garland(810, 300, 810, 1040, 0, 15),
    rect(350, 1082, 500, 34, 'url(#woodAcross)', { rx: 12 }), ellipse(600, 1330, 260, 24, '#2d522050'),
    duo(600, 1300, 1.85, { cloth: '#f7a9bb', top: '#2f9a7c', scarf: '#fff1dc', trim: '#e0567a', blossoms: true }, { cloth: '#fff', top: '#f7c9a0', scarf: '#2f9a7c' }, { pose: 'chair', gap: 58, tilt: 3 }),
    times(170, () => leaf(next() * 1200, 1530 - next() * 90, 60 + next() * 60, -40 + next() * 80, [palette.leafDark, palette.leaf, palette.leafLight][Math.floor(next() * 3)])),
    times(40, () => flower(next() * 1200, 1400 + next() * 80, 14 + next() * 14, { petals: 6, fill: soft[Math.floor(next() * 3)], core: palette.gold })), petals(18, 36, 1200, 1500),
  ], gradient('springSky', [[0, '#bfe0e6'], [0.6, '#fdeccb']]) + gradient('meadow', [[0, '#9fb556'], [1, '#55752e']]))
}
