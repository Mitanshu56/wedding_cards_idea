'use client'

import Image from 'next/image'
import { useRef, useState, type PointerEvent } from 'react'
import { invite } from '@/content/invite'
import styles from './memories.module.css'

const TILTS = [-6, 5, -4, 7, -7, 3]
const PHOTO_MS = 1460
const HINT_RETURNS_MS = 1750
const MIN_GAP_MS = 70
const { memories } = invite

/** Photos appear under the pointer, then fade away. */
export function Memories() {
  const area = useRef<HTMLButtonElement>(null)
  const photos = useRef<(HTMLImageElement | null)[]>([])
  const trail = useRef({ next: 0, x: 0, y: 0, time: 0, layer: 1 })
  const hintTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [playing, setPlaying] = useState(false)
  const [announcement, setAnnouncement] = useState('')

  const show = (x: number, y: number) => {
    const position = trail.current.next
    const photo = photos.current[position]
    if (!area.current || !photo) return
    const { clientWidth, clientHeight } = area.current
    const insetX = photo.offsetWidth * 0.58
    const insetY = photo.offsetHeight * 0.56
    photo.style.left = `${Math.max(insetX, Math.min(clientWidth - insetX, x))}px`
    photo.style.top = `${Math.max(insetY, Math.min(clientHeight - insetY, y))}px`
    photo.style.zIndex = String(trail.current.layer++)
    trail.current.next = (position + 1) % memories.length

    const rest = `rotate(${TILTS[position % TILTS.length]}deg)`
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    photo.getAnimations().forEach((animation) => animation.cancel())
    photo.animate(still
      ? [{ opacity: 1, transform: rest }, { opacity: 1, transform: rest }]
      : [
          { opacity: 0, transform: `${rest} scale(.72)`, easing: 'cubic-bezier(.2,.74,.32,1)' },
          { opacity: 1, transform: `${rest} scale(1.025)`, offset: 0.13 },
          { opacity: 1, transform: rest, offset: 0.24 },
          { opacity: 1, transform: rest, offset: 0.5, easing: 'ease-in-out' },
          { opacity: 0, transform: `translateY(-8px) ${rest} scale(.94)` },
        ], { duration: still ? HINT_RETURNS_MS * 2 : PHOTO_MS })

    setPlaying(true)
    clearTimeout(hintTimer.current)
    hintTimer.current = setTimeout(() => setPlaying(false), still ? HINT_RETURNS_MS * 2 : HINT_RETURNS_MS)
    return memories[position].alt
  }

  const onPointer = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.type === 'pointermove' && matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const last = trail.current
    const now = performance.now()
    const distance = Math.hypot(event.clientX - last.x, event.clientY - last.y)
    const spacing = (photos.current[0]?.offsetWidth ?? 0) * 0.61
    const tooSoon = now - last.time < MIN_GAP_MS || distance < 24 || (distance < spacing && now - last.time < 330)
    if (event.type === 'pointermove' && tooSoon) return
    Object.assign(last, { x: event.clientX, y: event.clientY, time: now })
    const bounds = event.currentTarget.getBoundingClientRect()
    show(event.clientX - bounds.left, event.clientY - bounds.top)
  }

  const onKeyboardClick = (detail: number) => {
    if (detail !== 0 || !area.current) return // pointer clicks are handled above
    const description = show(area.current.clientWidth / 2, area.current.clientHeight * 0.36)
    if (description) setAnnouncement(description)
  }

  return (
    <section className={`scene ${styles.scene}`} aria-label="Wedding photographs">
      <Image className={styles.gathering} src="/art/gathering.webp" alt="" width={2000} height={720} sizes="(max-width: 767px) 780px, 100vw" />
      <button ref={area} type="button" className={styles.area} aria-label="Show the next photograph" onPointerDown={onPointer} onPointerMove={onPointer} onClick={(event) => onKeyboardClick(event.detail)} />
      <div className={styles.hint} data-playing={playing}>
        <svg viewBox="0 0 160 62" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path strokeDasharray="1.6 5" d="M6 48Q34 30 60 42Q90 54 80 40Q54 24 66 12Q76 4 82 18Q88 4 98 12Q110 24 84 42Q104 50 124 32" />
          <path d="M126 18L150 27L139 30L135 41Z" fill="#fff2c1" />
        </svg>
        <h2>Every picture holds<br />a little piece of our forever.</h2>
        <p className={styles.mouse}>Move your cursor to reveal our photos</p>
        <p className={styles.touch}>Tap or drag to reveal our photos</p>
      </div>
      <div className={styles.photos}>
        {memories.map(({ src }, position) => (
          <Image key={src} ref={(element) => { photos.current[position] = element }} src={src} alt="" width={624} height={780} sizes="310px" />
        ))}
      </div>
      <p className="visually-hidden" role="status">{announcement}</p>
    </section>
  )
}
