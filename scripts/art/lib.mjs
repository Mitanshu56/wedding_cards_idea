/** Small SVG drawing kit shared by every illustration. */

export const palette = {
  maroon: '#7a1a12',
  deep: '#4a0f0a',
  red: '#b3261e',
  gold: '#d9a03a',
  foil: '#f3cf7a',
  cream: '#fbe9c6',
  paper: '#f3cf94',
  marigold: '#f39a1e',
  yellow: '#ffc93c',
  leaf: '#4d7a2a',
  leafDark: '#2d5220',
  leafLight: '#86a83a',
  skin: '#c98a5e',
  terracotta: '#b9492a',
  wood: '#7b3f1d',
}

const round = (n) => Math.round(n * 10) / 10

/** Seeded random numbers, so the artwork is identical on every run. */
export function random(seed) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function tag(name, attributes = {}, children = '') {
  const list = Object.entries(attributes)
    .map(([key, value]) => ` ${key}="${typeof value === 'number' ? round(value) : value}"`)
    .join('')
  return `<${name}${list}>${[children].flat(Infinity).join('')}</${name}>`
}

export const path = (d, fill, extra = {}) => tag('path', { d, fill, ...extra })
export const line = (d, stroke, width, extra = {}) =>
  tag('path', { d, fill: 'none', stroke, 'stroke-width': width, 'stroke-linecap': 'round', ...extra })
export const circle = (cx, cy, r, fill, extra = {}) => tag('circle', { cx, cy, r, fill, ...extra })
export const ellipse = (cx, cy, rx, ry, fill, extra = {}) => tag('ellipse', { cx, cy, rx, ry, fill, ...extra })
export const rect = (x, y, width, height, fill, extra = {}) => tag('rect', { x, y, width, height, fill, ...extra })
export const at = (x, y, children, { scale = 1, flip = false, rotate = 0 } = {}) =>
  tag('g', { transform: `translate(${round(x)} ${round(y)}) rotate(${round(rotate)}) scale(${flip ? -scale : scale} ${scale})` }, children)
export const times = (count, draw) => Array.from({ length: count }, (_, index) => draw(index))

export const gradient = (id, stops, { x2 = 0, y2 = 1 } = {}) =>
  tag('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, stops.map(([offset, color]) => tag('stop', { offset, 'stop-color': color })))
export const radial = (id, stops, extra = {}) =>
  tag('radialGradient', { id, ...extra }, stops.map(([offset, color, opacity = 1]) =>
    `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`))

const sharedDefs = [
  gradient('goldAcross', [[0, '#9a5d17'], [0.35, '#f6d889'], [0.6, '#d99c35'], [1, '#8a4f14']], { x2: 1, y2: 0 }),
  gradient('stone', [[0, '#e9b27a'], [0.5, '#d68a52'], [1, '#a9532f']], { x2: 1, y2: 0 }),
  gradient('stoneLight', [[0, '#fff0d0'], [0.5, '#f4d3a0'], [1, '#c98d5a']], { x2: 1, y2: 0 }),
  gradient('woodAcross', [[0, '#5b2a12'], [0.4, '#a35a2a'], [1, '#5b2a12']], { x2: 1, y2: 0 }),
  radial('parchment', [[0, '#fbdca6'], [0.65, '#f2c98c'], [1, '#dba561']]),
  `<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .22  0 0 0 0 .05  .55 0 0 0 -.16"/><feComposite in2="SourceGraphic" operator="in"/></filter>`,
  `<filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28"/></filter>`,
  `<filter id="shade" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>`,
].join('')

export const svg = (width, height, children, defs = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><defs>${sharedDefs}${defs}</defs>${[children].flat(Infinity).join('')}</svg>`

/* ---------- Ornament ---------- */

const petal = (length, width) => `M0 0C${-width} ${-length * 0.35} ${-width * 0.75} ${-length * 0.8} 0 ${-length}C${width * 0.75} ${-length * 0.8} ${width} ${-length * 0.35} 0 0Z`

export const flower = (x, y, r, { petals = 8, fill = palette.foil, core = palette.maroon, stroke = 'none' } = {}) =>
  at(x, y, [
    times(petals, (i) => path(petal(r, r * 0.42), fill, { transform: `rotate(${(i * 360) / petals})`, stroke, 'stroke-width': r * 0.05 })),
    circle(0, 0, r * 0.24, core),
    circle(0, 0, r * 0.12, fill),
  ])

export const marigold = (x, y, r, fill = palette.marigold, dark = '#c8620c') =>
  at(x, y, [
    times(12, (i) => circle(Math.cos(i * 0.5236) * r * 0.72, Math.sin(i * 0.5236) * r * 0.72, r * 0.32, i % 2 ? fill : dark)),
    times(9, (i) => circle(Math.cos(i * 0.698) * r * 0.42, Math.sin(i * 0.698) * r * 0.42, r * 0.28, i % 2 ? palette.yellow : fill)),
    circle(0, 0, r * 0.26, dark),
  ])

export const leaf = (x, y, length, angle, fill = palette.leaf, vein = '#ffffff30') =>
  at(x, y, [path(petal(length, length * 0.3), fill), line(`M0 0V${round(-length * 0.85)}`, vein, length * 0.03)], { rotate: angle })

export const lotus = (x, y, size, fill = palette.foil, stroke = palette.maroon) =>
  at(x, y, [-78, 78, -54, 54, -28, 28, 0].map((angle) =>
    path(petal(size * (1 - Math.abs(angle) / 320), size * 0.3), fill, { transform: `rotate(${angle})`, stroke, 'stroke-width': size * 0.035 })))

/** Marigolds hanging in a curve between two points. */
export function garland(x1, y1, x2, y2, sag, size) {
  const count = Math.max(4, Math.round(Math.hypot(x2 - x1, y2 - y1, sag * 1.4) / (size * 1.35)))
  return times(count + 1, (i) => {
    const t = i / count
    const colors = i % 2 ? [palette.yellow, '#df9210'] : [palette.marigold, '#c8520c']
    return marigold(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + sag * 4 * t * (1 - t), size, ...colors)
  })
}

export const strand = (x, y, length, size) => [
  garland(x, y, x, y + length, 0, size),
  leaf(x, y + length + size * 0.4, size * 2.4, 180, palette.leaf),
]

/** Curling vine with leaves and blossoms, drawn along the x axis from 0. */
export function vine(length, amplitude, { color = palette.foil, core = palette.maroon } = {}) {
  const step = amplitude * 2.6
  const count = Math.max(1, Math.round(length / step))
  const width = length / count
  let d = 'M0 0'
  const extras = times(count, (i) => {
    const up = i % 2 ? 1 : -1
    d += `q${round(width / 2)} ${round(up * amplitude * 1.5)} ${round(width)} 0`
    const x = i * width + width / 2
    return [
      flower(x, up * amplitude * -0.28, amplitude * 0.52, { fill: color, core }),
      leaf(x - width * 0.33, up * amplitude * 0.42, amplitude * 0.75, up < 0 ? -35 : 215, color, core),
      leaf(x + width * 0.33, up * amplitude * 0.42, amplitude * 0.75, up < 0 ? 35 : 145, color, core),
    ]
  })
  return [line(d, color, amplitude * 0.09), extras]
}

export const beads = (x1, y1, x2, y2, r, gap, fill) => {
  const count = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / gap))
  return times(count + 1, (i) => circle(x1 + ((x2 - x1) * i) / count, y1 + ((y2 - y1) * i) / count, r, fill))
}

/** Scalloped, pointed arch outline from its left foot to its right foot. */
export function arch(cx, top, width, foot, lobes = 4) {
  const point = (t) => {
    const lift = Math.sin(t) ** 0.9
    return [cx - (width / 2) * Math.cos(t) ** 0.95, foot - (foot - top) * (0.84 * lift + 0.16 * lift ** 7)]
  }
  const left = times(lobes + 1, (i) => point((i / lobes) * (Math.PI / 2)))
  const points = [...left, ...left.slice(0, -1).reverse().map(([x, y]) => [2 * cx - x, y])]
  return points.map(([x, y], i) => {
    if (!i) return `${round(x)} ${round(y)}`
    const r = round(Math.hypot(x - points[i - 1][0], y - points[i - 1][1]) * 0.62)
    return `A${r} ${r} 0 0 1 ${round(x)} ${round(y)}`
  }).join('')
}

/* ---------- Objects ---------- */

export const lamp = (x, y, size) =>
  at(x, y, [
    ellipse(0, 42, 74, 12, '#00000030'),
    path('M-80-6Q-72 44 0 46Q72 44 80-6Q0 20-80-6Z', '#8a3d1b'),
    ellipse(0, -6, 80, 17, '#c26a34'),
    ellipse(0, -5, 62, 10, '#5a210d'),
    line('M-62 12Q0 36 62 12', palette.foil, 4, { 'stroke-dasharray': '2 11' }),
  ], { scale: size / 160 })

export const flame = (x, y, size) =>
  at(x, y, [
    circle(0, -size * 0.4, size * 1.2, '#ffb52a', { opacity: 0.18 }),
    path(petal(size, size * 0.34), '#ff9a1f'),
    path(petal(size * 0.62, size * 0.2), '#fff0b0'),
  ])

export const brassLamp = (x, ground, height) =>
  at(x, ground, [
    ellipse(0, 0, 52, 10, '#00000035'),
    path('M-46 0Q-40-18-12-24L-9-190H9L12-24Q40-18 46 0Z', 'url(#goldAcross)'),
    [-60, -110, -160].map((y) => ellipse(0, y, 17, 8, 'url(#goldAcross)')),
    path('M-62-200Q-50-176 0-174Q50-176 62-200Z', 'url(#goldAcross)'),
    path('M-10-200Q-16-226 0-250Q16-226 10-200Z', 'url(#goldAcross)'),
    [-52, -26, 26, 52].map((dx) => flame(dx, -198, 24)),
  ], { scale: height / 260 })

export const pot = (x, ground, size, fill = 'url(#goldAcross)') =>
  at(x, ground, [
    ellipse(0, 0, 60, 10, '#00000030'),
    path('M-34 0Q-88-40-62-92Q-48-116-24-122L-30-142H30L24-122Q48-116 62-92Q88-40 34 0Z', fill),
    ellipse(0, -142, 34, 8, '#6b3710'),
    line('M-68-66Q0-44 68-66M-62-88Q0-68 62-88', '#6b371080', 4),
  ], { scale: size / 142 })

export function bouquet(x, y, radius, seed, colors = [palette.red, '#f3a6a0', '#fff2dc']) {
  const next = random(seed)
  return [
    times(26, () => leaf(x, y, radius * (0.75 + next() * 0.6), -85 + next() * 170, next() > 0.5 ? palette.leaf : palette.leafDark)),
    times(17, (i) => {
      const angle = -Math.PI * (0.08 + next() * 0.84)
      const distance = radius * (0.25 + next() * 0.72)
      return flower(x + Math.cos(angle) * distance, y + Math.sin(angle) * distance, radius * 0.2, { petals: 6, fill: colors[i % colors.length], core: palette.gold })
    }),
  ]
}

/** Elephant facing right, about 300 wide and 230 tall, feet at y = 0. */
export const elephant = (x, y, scale, { flip = false, fill = palette.foil, ink = palette.maroon } = {}) =>
  at(x, y, [
    line('M-116-120Q-140-90-130-52', fill, 8),
    path('M-116-74Q-126-172-30-174Q40-178 66-152Q84-190 124-176Q160-160 152-112Q150-74 164-50Q174-30 190-42Q196-48 190-56L204-60Q214-30 188-20Q154-10 138-44Q128-68 122-84Q106-72 88-78L84 0H44L40-62Q-20-46-60-60L-64 0H-106Z', fill, { stroke: ink, 'stroke-width': 4 }),
    path('M74-152Q44-140 56-100Q72-72 96-92Q108-126 96-150Z', fill, { stroke: ink, 'stroke-width': 5 }),
    circle(126, -136, 5, ink),
    path('M126-84Q150-66 172-84Q152-60 124-70Z', '#fff6df', { stroke: ink, 'stroke-width': 2 }),
    path('M-84-172Q-22-190 34-174L28-92Q-24-78-78-94Z', ink),
    line('M-76-162Q-22-178 26-164L21-101Q-24-90-71-103Z', fill, 4),
    flower(-25, -132, 24, { fill, core: ink }),
    beads(-76, -86, 26, -84, 4, 14, fill),
  ], { scale, flip })
