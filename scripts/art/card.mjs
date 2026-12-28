/** Artwork for the two pages of the printable invitation. 10 units = 1 mm, page = A5 (1480 x 2100). All words are real text, added in make-card.mjs. */
import { at, bouquet, circle, garland, gradient, leaf, line, lotus, palette, path, radial, rect, strand, svg, tag, times } from './lib.mjs'
import * as journey from './scenes-journey.mjs'
import { blossomBranch } from './scenes-story.mjs'

export const PAGE = { width: 1480, height: 2100 }
const { width: W, height: H } = PAGE
const MID = W / 2
const both = (draw) => [draw(-1), draw(1)]
const pink = ['#e0567a', '#f7a9bb', '#fff1dc']

/** The website's palace-window outline, stretched so only its lower walls grow. */
const palaceWindow = (x, y, width, height, crown) => {
  const point = (px, py) => `${(x + (px * width) / 100).toFixed(1)} ${(y + (py * crown) / 41).toFixed(1)}`
  const curve = (...points) => `C${points.map(([px, py]) => point(px, py)).join(' ')}`
  return `M${x} ${y + height}V${y + crown}${curve([0, 31], [4, 25], [10, 24])}${curve([11, 15], [18, 9.5], [27, 10.6])}${curve([31, 5], [41, 5.6], [50, 0])}${curve([59, 5.6], [69, 5], [73, 10.6])}${curve([82, 9.5], [89, 15], [90, 24])}${curve([96, 25], [100, 31], [100, 41])}V${y + height}Z`
}
const goldEdge = (d, width) => [
  line(d, '#6b3410', width * 1.5, { 'stroke-linejoin': 'round' }), line(d, 'url(#foil)', width, { 'stroke-linejoin': 'round' }),
  line(d, '#fff0bd', width * 0.18, { 'stroke-linejoin': 'round' }),
]
const clip = (id, d) => `<clipPath id="${id}"><path d="${d}"/></clipPath>`
const crop = (picture, [vx, vy, vw, vh], x, y, width, height) => picture.replace(/^<svg [^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" x="${x}" y="${y}" width="${width}" height="${height}" viewBox="${vx} ${vy} ${vw} ${vh}" preserveAspectRatio="xMidYMid slice">`)

const PANEL = palaceWindow(88, 84, 1304, 1932, 400)
const defs = [
  gradient('silk', [[0, '#9d1758'], [0.5, '#841149'], [1, '#6a0d3b']]), `<linearGradient id="veil" x2="0" y2="1"><stop stop-color="#fff6e6" stop-opacity=".5"/><stop offset=".6" stop-color="#fff6e6" stop-opacity=".45"/><stop offset="1" stop-color="#fff6e6" stop-opacity="0"/></linearGradient>`,
  gradient('foil', [[0, '#f9e2a0'], [0.25, '#c98f2e'], [0.5, '#f6d889'], [0.75, '#b87a22'], [1, '#f3cf7a']], { x2: 1, y2: 1 }),
  radial('halo', [[0, '#fff6cf'], [0.55, '#ffe08a', 0.8], [1, '#ffe08a', 0]]), clip('panel', PANEL),
].join('')

const silk = () => [
  rect(0, 0, W, H, 'url(#silk)'),
  tag('g', { opacity: 0.34 }, times(23, (row) => times(12, (i) => lotus(i * 134 + (row % 2) * 67, 40 + row * 96, 26, 'none', palette.foil)))),
  rect(30, 30, W - 60, H - 60, 'none', { stroke: palette.foil, 'stroke-width': 3 }), rect(42, 42, W - 84, H - 84, 'none', { stroke: palette.foil, 'stroke-width': 1.2 }),
]
const inside = (children) => tag('g', { 'clip-path': 'url(#panel)' }, children)
const corners = (size) => both((s) => bouquet(MID + s * 640, 2012, size, 31 + s, pink))
const branch = (width) => { const art = blossomBranch(); const [, w, h] = art.match(/width="([\d.]+)" height="([\d.]+)"/); return [art, width, (width * h) / w] }

export function frontPage() {
  const [art, bw, bh] = branch(430)
  const garden = 1290
  return svg(W, H, [
    silk(),
    inside([
      crop(journey.morningSky(), [740, 0, 920, 1200], 88, 84, 1304, 1932),
      rect(88, 84, 1304, 1400, 'url(#veil)'),
      crop(journey.garden(), [1200 - 1304 / (garden / 600), 0, (1304 / garden) * 1200, 1200], 88, 2016 - garden, 1304, garden),
      circle(MID, 268, 210, 'url(#halo)'),
      tag('g', { opacity: 0.55 }, times(24, (i) => path('M-7-120L0-206L7-120Z', '#e9a52f', { transform: `translate(${MID} 276) rotate(${i * 15})` }))),
      journey.ganesh(MID, 402, 0.36),
      garland(MID - 150, 410, MID + 150, 410, 6, 11),
    ]),
    goldEdge(PANEL, 15),
    crop(art, [0, 0, ...art.match(/width="([\d.]+)" height="([\d.]+)"/).slice(1).map(Number)], 0, 0, bw, bh),
    at(W, 0, crop(art, [0, 0, ...art.match(/width="([\d.]+)" height="([\d.]+)"/).slice(1).map(Number)], 0, 0, bw, bh), { flip: true }),
    corners(120),
  ], defs)
}

/** Each ceremony's painting, back layer first, cropped to its people. */
const PAINTINGS = {
  muhurat: [journey.shrine, journey.deity], haldi: [journey.haldi], bhojan: [journey.nightSky, journey.bhojan], hastmelap: [journey.nightSky, journey.mandapNight],
}
/** Position of each ceremony row; make-card.mjs places the words with the same numbers. */
export const ROWS = { top: 470, height: 362, window: { width: 284, height: 346 }, near: 168 }

export function celebrationsPage(keys) {
  const { top, height, window: size, near } = ROWS
  const windows = keys.map((key, i) => {
    const x = i % 2 ? W - near - size.width : near, y = top + i * height, d = palaceWindow(x, y, size.width, size.height, 112)
    return { d, id: `w${i}`, art: PAINTINGS[key].map((draw) => crop(draw(), [800, 222, 800, 978], x, y, size.width, size.height)) }
  })
  return svg(W, H, [
    silk(),
    inside([rect(0, 0, W, H, '#fdf4e4'), rect(0, 0, W, H, '#fff', { filter: 'url(#grain)', opacity: 0.16 }), circle(MID, 330, 620, 'url(#glow)')]),
    inside([lotus(MID, 262, 74, '#f08aa4', '#b9375b'), leaf(MID - 34, 262, 88, -98), leaf(MID + 34, 262, 88, 98),
      both((s) => [0, 1, 2].map((i) => strand(MID + s * (300 + i * 110), 100, [130, 215, 275][i], 11)))]),
    goldEdge(PANEL, 15),
    line(palaceWindow(116, 122, 1248, 1866, 386), '#c98f2e', 2.4),
    windows.map(({ d, id, art }) => [tag('g', { 'clip-path': `url(#${id})` }, art), goldEdge(d, 7)]),
    corners(84),
  ], [defs, radial('glow', [[0, '#ffe3a1', 0.6], [1, '#ffe3a1', 0]]), windows.map(({ d, id }) => clip(id, d))].flat().join(''))
}
