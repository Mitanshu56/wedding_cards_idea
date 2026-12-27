import Image from 'next/image'
import { Divider } from '@/components/shared/divider'
import { SceneArt } from '@/components/shared/scene-art'
import { invite } from '@/content/invite'
import styles from './closing.module.css'
import { Countdown } from './countdown'
import { RsvpDialog } from './rsvp-dialog'

export function Closing() {
  return (
    <section id="rsvp" className={`scene ${styles.scene}`} aria-labelledby="join-title">
      <SceneArt name="closing" />
      <div className={styles.drape} data-loop><Image src="/art/drape-red.webp" alt="" fill sizes="27vw" /></div>
      <div className={styles.mirrored}>
        <div className={styles.drape} data-loop><Image src="/art/drape-green.webp" alt="" fill sizes="27vw" /></div>
      </div>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <h2 id="join-title" className={styles.title} data-reveal>Join us</h2>
          <div className={styles.countdown} data-reveal><Countdown startsAt={invite.startsAt} /></div>
          <Divider className={styles.divider} />
          <address data-reveal>
            <strong>{invite.venue.name}</strong>
            {invite.venue.lines.map((line) => <span key={line}>{line}</span>)}
          </address>
          <div className={styles.actions} data-reveal>
            <RsvpDialog />
            <a href="/calendar.ics" download="wedding.ics">Add to calendar</a>
          </div>
          <Divider className={styles.divider} />
          <p data-reveal>With love,<br />{invite.bride} &amp; {invite.groom}</p>
        </div>
      </div>
      <a className={styles.replay} href="#hero" aria-label="Replay the invitation">
        <svg viewBox="0 0 24 24" width="21" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 5v6h6M4 11a8.2 8.2 0 1 1 2 7" />
        </svg>
      </a>
    </section>
  )
}
