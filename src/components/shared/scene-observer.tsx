'use client'

import { useEffect } from 'react'

const STAGGER_MS = 130

/** Marks scenes that are on screen and reveals [data-reveal] lines as they arrive. */
export function SceneObserver() {
  useEffect(() => {
    const scenes = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) target.toggleAttribute('data-onscreen', isIntersecting)
    })
    const lines = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach(({ target }, order) => {
        if (target instanceof HTMLElement) target.style.animationDelay = `${order * STAGGER_MS}ms`
        target.setAttribute('data-reveal', 'in')
        lines.unobserve(target)
      })
    })
    document.querySelectorAll('.scene').forEach((scene) => scenes.observe(scene))
    document.querySelectorAll('[data-reveal]').forEach((line) => lines.observe(line))
    return () => {
      scenes.disconnect()
      lines.disconnect()
    }
  }, [])

  return null
}
