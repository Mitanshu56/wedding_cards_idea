'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { useRef } from 'react'
import { invite } from '@/content/invite'
import styles from './hero.module.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const kites = ['red', 'gold', 'green'] as const

export function Hero() {
  const scene = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const glimpse = () => window.innerHeight * -0.1
      // `y: 0` clears the CSS first-frame offset, which GSAP would otherwise add on top.
      gsap.timeline({
        defaults: { ease: 'none', duration: 1 },
        scrollTrigger: { trigger: scene.current, start: 'top top', end: 'bottom bottom', scrub: 0.3, invalidateOnRefresh: true },
      })
        .to('[data-layer=sky]', { yPercent: -5 }, 0)
        .to('[data-layer=names]', { y: () => window.innerHeight * 0.13 }, 0)
        .fromTo('[data-layer=palace]', { yPercent: 100, y: glimpse }, { yPercent: 0, y: 0 }, 0)
        .fromTo('[data-layer=tree]', { yPercent: 125, y: 0 }, { yPercent: 0 }, 0)
        .fromTo('[data-layer=hedge]', { yPercent: 110, y: 0 }, { yPercent: 0 }, 0)
    })
  }, { scope: scene })

  return (
    <section ref={scene} id="hero" className={`scene ${styles.scene}`} aria-label="Welcome">
      <div className={styles.stage}>
        <div className={styles.sky} data-layer="sky">
          <Image src="/art/sky.webp" alt="" fill preload sizes="(orientation: portrait) 140vh, 110vw" />
        </div>
        {kites.map((color) => (
          <Image key={color} className={`${styles.kite} ${styles[color]}`} data-loop src={`/art/kite-${color}.webp`} alt="" width={200} height={300} sizes="90px" />
        ))}
        <div className={styles.names} data-layer="names">
          <div className={styles.sign}>
            <h1>
              {invite.bride} <small>Weds</small> {invite.groom}
            </h1>
            <p>Are getting married</p>
          </div>
        </div>
        <Image className={styles.palace} data-layer="palace" src="/art/palace.webp" alt="" width={2000} height={2000} preload sizes="(max-width: 767px) 122vw, 100vw" />
        <Image className={styles.tree} data-layer="tree" src="/art/tree.webp" alt="" width={800} height={1200} sizes="45vw" />
        <div className={styles.mirrored}>
          <Image className={styles.tree} data-layer="tree" src="/art/tree.webp" alt="" width={800} height={1200} sizes="45vw" />
        </div>
        <Image className={styles.hedge} data-layer="hedge" src="/art/hedge.webp" alt="" width={1600} height={420} sizes="100vw" />
      </div>
    </section>
  )
}
