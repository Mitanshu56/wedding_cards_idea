/** Renders every illustration to public/art. Run with: npm run art */
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'
import { invite } from '../../src/content/invite.ts'
import * as paper from './scenes-paper.mjs'
import * as story from './scenes-story.mjs'

const output = new URL('../../public/art/', import.meta.url).pathname
await mkdir(output, { recursive: true })

const shapes = { wide: [1920, 1200], square: [1200, 1500], tall: [900, 1948] }
const pictures = {
  sky: story.sky(), palace: story.palace(), tree: story.tree(), hedge: story.hedge(),
  'kite-red': story.kite('#d8382b', '#ffc93c'), 'kite-gold': story.kite('#f7a81e', '#7a1a12'), 'kite-green': story.kite('#2c7a4f', '#fff1cd'),
  facade: story.facade(), 'door-leaf': story.doorLeaf(), courtyard: story.courtyard(), couple: story.couple(),
  gathering: story.gathering(), riverside: story.riverside(), blossom: story.blossomBranch(),
  'drape-red': paper.drape('#a81f1c', '#5f0c0c', '#d0402f'), 'drape-green': paper.drape('#14603f', '#073322', '#2b8a5c'),
  mehendi: paper.mehendi(), garba: paper.garba(), mandap: paper.mandap(), reception: paper.reception(),
  ...Object.fromEntries(Object.entries(paper.postcards()).map(([name, art]) => [`memory-${name}`, art])),
}
for (const [shape, [width, height]] of Object.entries(shapes)) {
  pictures[`invite-${shape}`] = paper.invitationFrame(width, height)
  pictures[`paper-${shape}`] = paper.celebrationPaper(width, height)
  pictures[`closing-${shape}`] = paper.closingArch(width, height)
}

const only = process.argv.slice(2)
const jobs = Object.entries(pictures).filter(([name]) => !only.length || only.some((part) => name.includes(part)))
await Promise.all(jobs.map(([name, art]) => sharp(Buffer.from(art), { unlimited: true }).webp({ quality: 82, alphaQuality: 90 }).toFile(`${output}${name}.webp`)))

if (!only.length || only.includes('share')) {
  const [first, second] = [invite.bride, invite.groom]
  const share = paper.shareImage({ first, second, date: invite.dateText, place: invite.venue.city })
  await sharp(Buffer.from(share)).jpeg({ quality: 86 }).toFile(new URL('../../src/app/opengraph-image.jpg', import.meta.url).pathname)
}
console.log(`Rendered ${jobs.length} pictures`)
