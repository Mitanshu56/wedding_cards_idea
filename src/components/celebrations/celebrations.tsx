'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Image from 'next/image'
import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react'
import { SceneArt } from '@/components/shared/scene-art'
import { invite } from '@/content/invite'
import styles from './celebrations.module.css'
import { Petals } from './petals'

gsap.registerPlugin(useGSAP)

const SWIPE_PX = 45
const { celebrations } = invite
const twoDigits = (value: number) => String(value).padStart(2, '0')

function Arrow({ label, onClick, back = false }: { label: string; onClick: () => void; back?: boolean }) {
  return (
    <button type="button" className={styles.arrow} aria-label={label} onClick={onClick}>
      <svg viewBox="0 0 52 52" fill="none" stroke="currentColor" aria-hidden="true" transform={back ? 'scale(-1 1)' : undefined}>
        <path className={styles.engraving} d="M9 19A18 18 0 0 1 21 8M31 8A18 18 0 0 1 43 19M9 33A18 18 0 0 0 21 44M31 44A18 18 0 0 0 43 33" />
        <path d="M15 26H37M30 20Q32 25 37 26Q32 27 30 32" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

export function Celebrations() {
  const scene = useRef<HTMLElement>(null)
  const touchStart = useRef<{ x: number; y: number }>(null)
  const [{ index, previous, side }, setSlide] = useState({ index: 0, previous: 0, side: 1 })
  const current = celebrations[index]

  const move = (step: 1 | -1) =>
    setSlide((slide) => ({ index: (slide.index + step + celebrations.length) % celebrations.length, previous: slide.index, side: step }))

  useGSAP(() => {
    if (index === previous) return
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const hidden = side > 0 ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)'
      gsap.timeline({ defaults: { ease: 'power2.out' } })
        .to('figure', { rotationY: -7 * side, rotation: -3 - 1.1 * side, duration: 0.27 }, 0)
        .to('figure', { rotationY: 0, rotation: -3, duration: 0.69, ease: 'power3.out' }, 0.27)
        .fromTo('[data-picture=current]', { clipPath: hidden, xPercent: 3 * side, scale: 1.035 }, { clipPath: 'inset(0% 0% 0% 0%)', xPercent: 0, scale: 1, duration: 0.72, ease: 'power2.inOut' }, 0.1)
        .fromTo('[data-shine]', { xPercent: -140 * side }, { xPercent: 140 * side, duration: 0.82, ease: 'sine.inOut' }, 0.15)
        .from('[data-count]', { opacity: 0, y: 6, duration: 0.27 }, 0.2)
        .from('[data-letter]', { opacity: 0, y: '.32em', filter: 'blur(2px)', textShadow: '0 0 8px #ffd571', duration: 0.32, stagger: 0.045 }, 0.32)
        .from('[data-detail]', { opacity: 0, y: 10, duration: 0.33, stagger: 0.11 }, 0.7)
    })
  }, { scope: scene, dependencies: [index, previous, side], revertOnUpdate: true })

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') move(1)
    if (event.key === 'ArrowLeft') move(-1)
  }

  const onTouchStart = ({ touches }: TouchEvent) => {
    touchStart.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null
  }

  const onTouchEnd = ({ changedTouches }: TouchEvent) => {
    if (!touchStart.current) return
    const dx = touchStart.current.x - changedTouches[0].clientX
    const dy = touchStart.current.y - changedTouches[0].clientY
    touchStart.current = null
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy) * 1.3) move(dx > 0 ? 1 : -1)
  }

  const pictureState = (position: number) => (position === index ? 'current' : position === previous ? 'previous' : undefined)

  return (
    <section ref={scene} id="celebrations" className={`scene ${styles.scene}`} data-theme={current.theme} aria-label="Wedding celebrations">
      <SceneArt name="paper" />
      <Petals />
      <div className={styles.card} onKeyDown={onKeyDown} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <figure className={styles.photo}>
          {celebrations.map(({ name, image, alt }, position) => (
            <Image key={name} src={image} alt={position === index ? alt : ''} fill data-picture={pictureState(position)} sizes="(max-width: 767px) 300px, 35vw" />
          ))}
          <span className={styles.shine} data-shine aria-hidden="true" />
        </figure>
        <div className={styles.caption}>
          <div aria-live="polite" aria-atomic="true">
            <p className={styles.count} data-count>Celebration {twoDigits(index + 1)} / {twoDigits(celebrations.length)}</p>
            <h2 className={styles.title}>
              <span className="visually-hidden">{current.name}</span>
              <span aria-hidden="true">
                {Array.from(current.name, (letter, position) => <span key={`${index}-${position}`} data-letter>{letter}</span>)}
              </span>
            </h2>
            <div className={styles.details}>
              <p data-detail>
                <b>{current.date}</b>
                {current.times.map((time) => <span key={time}>{time}</span>)}
              </p>
              <p data-detail>{invite.venue.city}</p>
              <p className={styles.note} data-detail>{current.note}</p>
            </div>
          </div>
          <div className={styles.controls}>
            <Arrow label="Previous celebration" onClick={() => move(-1)} back />
            <Arrow label="Next celebration" onClick={() => move(1)} />
          </div>
        </div>
      </div>
    </section>
  )
}
