'use client'

import { useEffect, useRef } from 'react'
import styles from './celebrations.module.css'

const COLORS = ['#d8443a', '#f39a1e', '#fff1cd']
const MAX_FRAME_S = 0.05

interface Petal { x: number; y: number; size: number; speed: number; phase: number; spin: number; color: string }

function createPetal(y: number): Petal {
  const fromEdge = Math.random() ** 2 * 0.42
  return {
    x: Math.random() < 0.5 ? fromEdge : 1 - fromEdge,
    y,
    size: 7 + Math.random() * 10,
    speed: 0.06 + Math.random() * 0.07,
    phase: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 3,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  }
}

/** Falling petals, mostly along the sides so they never hide the text. */
export function Petals() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    let petals: Petal[] = []
    let frame = 0
    let last = 0

    const resize = () => {
      const scale = Math.min(devicePixelRatio, 1.5)
      canvas.width = canvas.clientWidth * scale
      canvas.height = canvas.clientHeight * scale
      context.setTransform(scale, 0, 0, scale, 0, 0)
      const count = Math.min(44, Math.max(18, Math.round(canvas.clientWidth / 32)))
      petals = Array.from({ length: count }, (_, i) => petals[i] ?? createPetal(Math.random()))
    }

    const draw = (now: number) => {
      const seconds = now / 1000
      const elapsed = Math.min(seconds - last, MAX_FRAME_S)
      last = seconds
      const { clientWidth: width, clientHeight: height } = canvas
      context.clearRect(0, 0, width, height)
      petals = petals.map((petal) => {
        const next = petal.y > 1.05 ? createPetal(-0.05) : { ...petal, y: petal.y + petal.speed * elapsed }
        const sway = Math.sin(seconds + next.phase)
        context.save()
        context.translate(next.x * width + sway * 24, next.y * height)
        context.rotate(next.phase + seconds * next.spin)
        context.scale(1, 0.3 + 0.7 * Math.abs(Math.sin(seconds * 1.5 + next.phase)))
        context.globalAlpha = Math.abs(next.x - 0.5) > 0.32 ? 0.9 : 0.3
        context.fillStyle = next.color
        context.beginPath()
        context.ellipse(0, 0, next.size, next.size * 0.62, 0, 0, Math.PI * 2)
        context.fill()
        context.restore()
        return next
      })
      frame = requestAnimationFrame(draw)
    }

    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !reducedMotion.matches) frame = requestAnimationFrame(draw)
    })
    const size = new ResizeObserver(resize)
    size.observe(canvas)
    visibility.observe(canvas)
    return () => {
      cancelAnimationFrame(frame)
      size.disconnect()
      visibility.disconnect()
    }
  }, [])

  return <canvas ref={ref} className={styles.petals} aria-hidden="true" />
}
