'use client'

import { useSyncExternalStore } from 'react'
import { getTimeLeft } from '@/lib/countdown'
import styles from './countdown.module.css'

const subscribe = (update: () => void) => {
  const timer = setInterval(update, 1000)
  return () => clearInterval(timer)
}
const currentSecond = () => Math.floor(Date.now() / 1000)
/** The page is prerendered, so the server does not know the visitor's time. */
const unknownTime = () => null

export function Countdown({ startsAt }: { startsAt: string }) {
  const now = useSyncExternalStore(subscribe, currentSecond, unknownTime)
  const left = now === null ? undefined : getTimeLeft(startsAt, now * 1000)

  if (left === null) return <p className={styles.finished}>The celebrations have begun. Thank you for your blessings.</p>

  const units = [['Days', left?.days], ['Hours', left?.hours], ['Minutes', left?.minutes], ['Seconds', left?.seconds]] as const
  return (
    <dl className={styles.clock} role="timer" aria-label="Time until the wedding">
      {units.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value === undefined ? '––' : String(value).padStart(2, '0')}</dd>
        </div>
      ))}
    </dl>
  )
}
