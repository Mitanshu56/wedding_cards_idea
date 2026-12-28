/** Renders public/royal-invitation/art in every size. Run with: npm run art:royal */
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'
import * as photos from './photos.mjs'
import * as journey from './scenes-journey.mjs'
import { blossomBranch, doorLeaf, facade } from './scenes-story.mjs'

const output = new URL('../../public/royal-invitation/art/', import.meta.url).pathname
await mkdir(output, { recursive: true })

const scenes = {
  haveli: facade, shrine: journey.shrine, deity: journey.deity, sky: journey.morningSky, garden: journey.garden,
  haldi: journey.haldi, night: journey.nightSky, bhojan: journey.bhojan, mandap: journey.mandapNight,
}
/** Pieces: drawing and its final pixel width. */
const pieces = { door: [doorLeaf, 800], blossom: [blossomBranch, 1400], curtain: [journey.marigoldCurtain, 600], ring: [journey.mandalaRing, 1600],
  'photo-palace': [photos.palacePhoto, 3200], 'photo-studio': [photos.studioPhoto, 1600], 'photo-lights': [photos.lightsPhoto, 1600],
  'photo-river': [photos.riverPhoto, 2400], 'photo-kites': [photos.kitesPhoto, 2400], 'photo-swing': [photos.swingPhoto, 1600],
}

const only = process.argv.slice(2)
const wanted = ([name]) => !only.length || only.includes(name)
const save = (image, name) => image.webp({ quality: 80, alphaQuality: 90 }).toFile(`${output}${name}.webp`)

async function renderScene(name, draw) {
  const master = await sharp(Buffer.from(draw()), { density: 144, unlimited: true }).png({ compressionLevel: 1 }).toBuffer()
  await Promise.all([
    ...[2400, 3600, 4800].map((width) => save(sharp(master).resize(width), `${name}-wide-${width}`)),
    ...[1200, 2400].map((width) => save(sharp(master).extract({ left: 1200, top: 0, width: 2400, height: 2400 }).resize(width), `${name}-mid-${width}`)),
    ...[800, 1600].map((width) => save(sharp(master).extract({ left: 1600, top: 0, width: 1600, height: 2400 }).resize(width), `${name}-tall-${width}`)),
  ])
}

// Three scenes at a time: each master is 4800 x 2400 pixels, so all nine together would use too much memory.
const queue = Object.entries(scenes).filter(wanted)
const worker = async () => {
  for (let job = queue.shift(); job; job = queue.shift()) await renderScene(...job)
}
await Promise.all([worker(), worker(), worker()])
await Promise.all(Object.entries(pieces).filter(wanted).map(([name, [draw, width]]) =>
  save(sharp(Buffer.from(draw()), { density: 200, unlimited: true }).resize(width), name)))

if (!only.length || only.includes('share')) {
  const [sky, garden] = ['sky', 'garden'].map((name) => `${output}${name}-wide-2400.webp`)
  const scene = await sharp(sky).composite([{ input: garden }]).png().toBuffer()
  await sharp(scene).extract({ left: 240, top: 192, width: 1920, height: 1008 }).resize(1200, 630).jpeg({ quality: 84 }).toFile(`${output}share.jpg`)
}
