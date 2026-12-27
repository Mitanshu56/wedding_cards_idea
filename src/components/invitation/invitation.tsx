import { Divider } from '@/components/shared/divider'
import { SceneArt } from '@/components/shared/scene-art'
import { invite } from '@/content/invite'
import styles from './invitation.module.css'

function Kalash() {
  return (
    <svg className={styles.kalash} viewBox="0 0 120 130" aria-hidden="true" data-reveal>
      <g fill="#4d7a2a" stroke="#2d5220">
        <path d="M60 56C38 50 22 34 20 16C40 18 56 34 60 56ZM60 56C82 50 98 34 100 16C80 18 64 34 60 56ZM60 56C44 40 42 20 48 6C58 16 64 36 60 56ZM60 56C76 40 78 20 72 6C62 16 56 36 60 56Z" />
      </g>
      <path d="M60 14C76 22 78 44 60 54C42 44 44 22 60 14Z" fill="#8a4a22" stroke="#5b2a12" />
      <path d="M36 54H84L78 66C108 78 106 116 74 124H46C14 116 12 78 42 66Z" fill="#d99c35" stroke="#7b4310" strokeWidth="2" />
      <path d="M22 88Q60 104 98 88M25 102Q60 118 95 102" fill="none" stroke="#a81f1c" strokeWidth="4" />
      <path d="M60 78V94M52 86H68" stroke="#a81f1c" strokeWidth="3" />
    </svg>
  )
}

export function Invitation() {
  return (
    <section id="invitation" className={`scene ${styles.scene}`} aria-label="Wedding invitation">
      <SceneArt name="invite" eager />
      <span className={styles.flame} data-loop aria-hidden="true" />
      <span className={`${styles.flame} ${styles.right}`} data-loop aria-hidden="true" />
      <div className={styles.card}>
        <Kalash />
        <p className={styles.blessing} lang="gu" data-reveal>{invite.blessing}</p>
        <h2 className={styles.names} data-reveal>
          <span>{invite.bride}</span> <small>Weds</small> <span>{invite.groom}</span>
        </h2>
        <p className={styles.message} data-reveal><b>{invite.intro}</b> {invite.message}</p>
        <div data-reveal>
          <Divider className={styles.divider} />
          <time className={styles.date} dateTime={invite.startsAt}>{invite.dateText}</time>
          <p className={styles.place}>{invite.venue.city}</p>
        </div>
        <p className={styles.schedule} data-reveal>
          {invite.schedule.map((item) => <span key={item}>{item}</span>)}
        </p>
        <a className="pill" href="#celebrations" data-reveal>The celebrations</a>
      </div>
    </section>
  )
}
