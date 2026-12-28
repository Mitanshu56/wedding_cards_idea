/**
 * Makes the two-page invitation PDF, and a picture of each page for the website, from royal-invitation/details.js. Run with: npm run card
 * Needs internet for the fonts, which are then embedded in the PDF.
 * shortcut: uses Google Chrome from its usual Mac location, set CHROME for any other computer.
 */
import { execFileSync } from 'node:child_process'
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { ROWS, celebrationsPage, frontPage } from './art/card.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const DATA = new Function(`${await readFile(process.env.DETAILS ?? `${root}public/royal-invitation/details.js`, 'utf8')};return DATA`)()
const output = process.argv[2] ?? `${root}public/royal-invitation/card/Kashish-Mihir-Invitation.pdf`
const work = await mkdtemp(join(tmpdir(), 'card-'))
await mkdir(join(output, '..'), { recursive: true })

const W = DATA.words
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
const p = (name, s) => (s ? `<p class="${name}">${esc(s)}</p>` : '')
const longDay = (d) => (d ? new Date(`${d}T12:00:00`).toLocaleDateString(W.locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '')
const clock = (t) => (t ? new Date(`2000-01-01T${t}`).toLocaleTimeString(W.locale, { hour: 'numeric', minute: '2-digit' }) : '')
// SAMPLE TIMES, made up to show the design. A real time in details.js replaces the sample by itself.
const SAMPLE_TIMES = { muhurat: '09:00', haldi: '11:00', bhojan: '19:30', hastmelap: '18:00' }
DATA.time ||= SAMPLE_TIMES.hastmelap
Object.assign(DATA.stages.hastmelap, { date: DATA.date, time: DATA.time })
for (const [key, stage] of Object.entries(DATA.stages)) stage.time ||= SAMPLE_TIMES[key]
const stages = Object.entries(DATA.stages)
const { first, second, venue } = DATA

const pictures = { front: frontPage(), celebrations: celebrationsPage(stages.map(([key]) => key)) }
await Promise.all(Object.entries(pictures).map(([name, art]) =>
  sharp(Buffer.from(art), { density: 144, unlimited: true }).flatten().jpeg({ quality: 93, chromaSubsampling: '4:4:4' }).toFile(join(work, `${name}.jpg`))))

const mm = (units) => `${units / 10}mm`
const row = ([, s], i) => {
  const text = ROWS.near + ROWS.window.width + 36
  return `<article style="top:${mm(ROWS.top + i * ROWS.height)};height:${mm(ROWS.window.height + 10)};${i % 2 ? `left:${mm(ROWS.near - 20)};right:${mm(text)}` : `left:${mm(text)};right:${mm(ROWS.near - 20)}`}">
    <div><h2>${esc(s.name)}</h2>${p('note', s.note)}${p('when', longDay(s.date))}${p('time', clock(s.time))}${p('note', s.place)}${p('note', s.dress && `${W.dress}: ${s.dress}`)}</div></article>`
}
await writeFile(join(work, 'card.html'), `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>${esc(first.name)} and ${esc(second.name)}, wedding invitation</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Imperial+Script&family=Lora:ital,wght@0,500;0,600;1,500&family=Rozha+One&family=Tiro+Devanagari+Hindi&display=block">
<style>
@page { size: 148mm 210mm; margin: 0 }
* { margin: 0; box-sizing: border-box }
body { font: 500 13pt/1.32 Lora; font-variant-numeric: lining-nums; color: #4b1230; -webkit-print-color-adjust: exact }
section { position: relative; width: 148mm; height: 210mm; overflow: hidden; break-after: page; text-align: center }
section:last-child { break-after: auto }
section > img { position: absolute; inset: 0; width: 100%; height: 100% }
.words { position: absolute; inset: 43.6mm 14mm auto; height: 75mm }
.shloka { font: 16pt/1.3 "Tiro Devanagari Hindi"; color: #8f1450 }
.blessing { font-size: 11.5pt }
.invite { font-size: 13.5pt; margin-top: 1.4mm }
.name { font: 63pt/.86 "Imperial Script"; color: #8f1450; padding: 0 4mm }
.and { font: italic 500 15pt/1 Lora; color: #7a4d12; margin: .4mm 0 -.6mm }
.date { font-weight: 600; font-size: 17.5pt; line-height: 1.25; margin-top: 2.2mm; color: #4b1230 }
.place { font-weight: 600; font-size: 15pt; line-height: 1.3 }
h1 { position: absolute; inset: 29.5mm 0 auto; font: 43pt/1 "Imperial Script"; color: #8f1450 }
article { position: absolute; display: flex; flex-direction: column; justify-content: center }
h2 { font: 400 23pt/1.1 "Rozha One"; color: #8f1450; white-space: nowrap; margin-bottom: .6mm }
.note { font-size: 12.5pt; text-wrap: balance }
.time { font-weight: 600; font-size: 17pt; line-height: 1.25; color: #8f1450 }
.when { font-weight: 600; font-size: 14pt; margin-top: .6mm }
</style>
<section><img src="front.jpg" alt=""><div class="words"><div>${p('shloka', DATA.shloka)}${DATA.blessings.length ? p('blessing', W.blessings) : ''}${DATA.blessings.map((b) => p('blessing', b)).join('')}${p('invite', DATA.invite)}
<p class="name">${esc(first.name)}</p>${p('blessing', first.family)}<p class="and">${esc(W.and)}</p><p class="name">${esc(second.name)}</p>${p('blessing', second.family)}
${p('date', longDay(DATA.date))}${p('place', [clock(DATA.time), venue.name, venue.address].filter(Boolean).join(', '))}</div></div></section>
<section><img src="celebrations.jpg" alt=""><h1>${esc(W.stages)}</h1>${stages.map(row).join('')}</section>
<script>
// More details make the words a little smaller, so they never touch anything. All ceremonies shrink together to stay equal.
document.fonts.ready.then(() => ['.words > div', 'article > div'].forEach((part) => {
  const parts = [...document.querySelectorAll(part)], over = (el) => el.getBoundingClientRect().height > el.parentElement.clientHeight
  for (let size = 1; size > .6 && parts.some(over); size -= .02) parts.forEach((el) => { el.style.zoom = size })
}))
</script></html>`)

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const run = (...options) => execFileSync(chrome, ['--headless=new', `--user-data-dir=${join(work, 'chrome')}`, '--virtual-time-budget=15000', ...options, `file://${join(work, 'card.html')}`], { stdio: 'ignore', timeout: 60000 })
run('--no-pdf-header-footer', `--print-to-pdf=${output}`)
// Both pages in one screenshot, then cut: a page is 148 x 210 mm at 96 dots per inch, drawn at double size.
const shot = join(work, 'pages.png'), [width, height] = [148, 210].map((size) => Math.floor((size / 25.4) * 96 * 2))
run('--hide-scrollbars', '--force-device-scale-factor=2', '--window-size=600,1700', `--screenshot=${shot}`)
await Promise.all([0, 1].map((page) => sharp(shot).extract({ left: 0, top: page * (height + 1), width, height }).webp({ quality: 86 }).toFile(join(output, '..', `page-${page + 1}.webp`))))
console.log(output)
