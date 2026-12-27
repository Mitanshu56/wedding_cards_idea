'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { useRef } from 'react'
import { invite } from '@/content/invite'
import styles from './doorway.module.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/** Distances are in world units: 1200 units equal one screen height. */
const PERSPECTIVE = 1000
const CAMERA_START = 1150
const COUPLE_START = 760
const COUPLE_END = 20
/** Closer than this, the couple would fill the whole screen, so they stay hidden. */
const NEAR_LIMIT = 130

/** A real 3D corridor built from flat pictures; scrolling pulls the camera back. */
export function Doorway() {
  const scene = useRef<HTMLElement>(null)
  const world = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const view = { camera: CAMERA_START, couple: COUPLE_START, walk: 0 }
      const paint = () => {
        const distance = PERSPECTIVE - view.camera - view.couple
        const style = world.current?.style
        style?.setProperty('--camera', String(view.camera))
        style?.setProperty('--couple', String(view.couple))
        style?.setProperty('--sway', String(Math.sin(view.walk * Math.PI * 6) * (1 - view.walk) * 6))
        style?.setProperty('--couple-opacity', String(gsap.utils.clamp(0, 1, (distance - NEAR_LIMIT) / 60)))
      }
      paint()
      gsap.timeline({
        onUpdate: paint,
        scrollTrigger: { trigger: scene.current, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
      })
        .to(view, { camera: 0, duration: 0.94, ease: 'sine.inOut' }, 0)
        .to(view, { couple: COUPLE_END, walk: 1, duration: 0.75, ease: 'sine.inOut' }, 0.2)
    })
  }, { scope: scene })

  return (
    <section ref={scene} className={`scene ${styles.scene}`} role="img" aria-label={`${invite.bride} and ${invite.groom} walk hand in hand through a carved doorway hung with marigolds`}>
      <div className={styles.stage}>
        <div ref={world} className={styles.world}>
          <Image className={styles.courtyard} src="/art/courtyard.webp" alt="" width={1200} height={1000} sizes="100vh" />
          <svg className={styles.arch} viewBox="0 0 400 710" aria-hidden="true">
            <path fillRule="evenodd" fill="#e8c18c" d="M0 0H400V710H0ZM62 710V250Q62 200 100 190Q104 140 150 136Q170 96 200 84Q230 96 250 136Q296 140 300 190Q338 200 338 250V710Z" />
            <path fill="none" stroke="#a5432a" strokeWidth="9" d="M62 710V250Q62 200 100 190Q104 140 150 136Q170 96 200 84Q230 96 250 136Q296 140 300 190Q338 200 338 250V710" />
          </svg>
          <div className={`${styles.wall} ${styles.leftWall}`} />
          <div className={`${styles.wall} ${styles.rightWall}`} />
          <div className={styles.ceiling} />
          <div className={styles.floor} />
          <Image className={`${styles.door} ${styles.leftDoor}`} src="/art/door-leaf.webp" alt="" width={200} height={710} sizes="40vh" />
          <Image className={`${styles.door} ${styles.rightDoor}`} src="/art/door-leaf.webp" alt="" width={200} height={710} sizes="40vh" />
          <Image className={styles.facade} src="/art/facade.webp" alt="" width={2400} height={1200} sizes="200vh" />
          <Image className={styles.couple} src="/art/couple.webp" alt="" width={900} height={1500} sizes="60vh" />
        </div>
      </div>
    </section>
  )
}
