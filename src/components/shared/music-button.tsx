'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './music-button.module.css'

const NOTE_MS = 480
const MELODY = [262, 330, 392, 440, 523, 440, 392, 330, 294, 330, 392, 523, 440, 392, 330, 294]

function playNote(audio: AudioContext, frequency: number) {
  const oscillator = audio.createOscillator()
  const gain = audio.createGain()
  const now = audio.currentTime
  oscillator.type = 'triangle'
  oscillator.frequency.value = frequency
  gain.gain.setValueAtTime(0, now)
  gain.gain.linearRampToValueAtTime(0.06, now + 0.03)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8)
  oscillator.connect(gain).connect(audio.destination)
  oscillator.start(now)
  oscillator.stop(now + 1.8)
}

/** Soft generated melody. It never starts by itself. */
export function MusicButton() {
  const audio = useRef<AudioContext>(null)
  const [playing, setPlaying] = useState(false)
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting))
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing) return
    const context = (audio.current ??= new AudioContext())
    let step = 0
    void context.resume()
    const timer = setInterval(() => {
      if (!document.hidden) playNote(context, MELODY[step++ % MELODY.length])
    }, NOTE_MS)
    return () => {
      clearInterval(timer)
      void context.suspend()
    }
  }, [playing])

  return (
    <button type="button" className={styles.button} hidden={!pastHero && !playing} aria-label="Music" aria-pressed={playing} onClick={() => setPlaying(!playing)}>
      <span aria-hidden="true">{playing ? 'Ⅱ' : '♫'}</span>
    </button>
  )
}
