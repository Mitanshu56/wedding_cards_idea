import Image from 'next/image'
import { invite } from '@/content/invite'
import styles from './venue.module.css'

const route = 'M70 330C150 300 170 250 250 262S360 330 430 270S520 190 560 176'
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(invite.venue.mapsQuery)}`

/** Decorative map: a groom walks beside the Tapi to the pin. */
function JourneyMap() {
  return (
    <svg className={styles.map} viewBox="0 0 720 420" role="img" aria-label={`Illustrated route to ${invite.venue.name}`}>
      <rect width="720" height="420" fill="#f5e6cc" />
      <path d="M-20 60C120 20 200 120 330 90S520 10 740 70V-20H-20Z" fill="#d5e0b4" />
      <path d="M-20 120C110 70 210 190 350 150S560 70 740 140" fill="none" stroke="#9fcbd8" strokeWidth="46" />
      <path d="M-20 120C110 70 210 190 350 150S560 70 740 140" fill="none" stroke="#c4e2e8" strokeWidth="3" strokeDasharray="26 18" />
      <g fill="none" stroke="#fffaf0" strokeWidth="16"><path d="M130 440L250 262L300 60M430 270L500 440M560 176L740 300M250 262L-20 220" /></g>
      <g fill="#e3c9a0"><path d="M60 250h50v34H60zM310 330h60v40h-60zM560 330h70v44h-70zM400 200h46v30h-46zM180 330h40v50h-40z" /></g>
      <g fill="#a9bf7c"><circle cx="630" cy="230" r="26" /><circle cx="100" cy="385" r="22" /><circle cx="470" cy="330" r="18" /></g>
      <path d={route} fill="none" stroke="#f0c56a" strokeWidth="18" strokeLinecap="round" />
      <mask id="walked" maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="420"><path className={styles.trail} data-loop d={route} pathLength="100" fill="none" stroke="#fff" strokeWidth="20" /></mask>
      <path d={route} mask="url(#walked)" fill="none" stroke="#941b11" strokeWidth="6" strokeDasharray="12 10" strokeLinecap="round" />
      <circle className={styles.pulse} data-loop cx="560" cy="176" r="22" fill="none" stroke="#a3220c" strokeWidth="4" />
      <path d="M560 176C534 142 524 128 524 110A36 36 0 0 1 596 110C596 128 586 142 560 176Z" fill="#8a150e" stroke="#fff6d9" strokeWidth="4" />
      <circle cx="560" cy="110" r="13" fill="#fff0cc" />
      <g className={styles.walker} data-loop style={{ offsetPath: `path('${route}')` }}>
        <g transform="translate(0 -2)" strokeLinecap="round">
          <path className={styles.leg} data-loop d="M-3-22V0" stroke="#f3e2c3" strokeWidth="6" />
          <path className={`${styles.leg} ${styles.otherLeg}`} data-loop d="M3-22V0" stroke="#d9b77c" strokeWidth="6" />
          <path d="M-10-52H10L13-18H-13Z" fill="#fff3d4" stroke="#793614" strokeWidth="2" />
          <path d="M-9-52L6-20" stroke="#a81510" strokeWidth="5" />
          <circle cy="-61" r="9" fill="#c98a5e" />
          <path d="M-11-62Q-11-76 0-76T11-62Q0-68-11-62Z" fill="#b3261e" />
        </g>
      </g>
      <text x="560" y="58" textAnchor="middle" fill="#6b1b10" fontSize="24" fontWeight="700" stroke="#f5e6cc" strokeWidth="5" paintOrder="stroke">{invite.venue.name}</text>
      <text x="196" y="154" textAnchor="middle" fill="#2f6373" fontSize="18" fontStyle="italic" transform="rotate(16 196 154)">Tapi</text>
    </svg>
  )
}

export function Venue() {
  return (
    <section id="venue" className={`scene ${styles.scene}`} aria-labelledby="venue-title">
      <Image className={styles.river} src="/art/riverside.webp" alt="" width={2400} height={720} sizes="(max-width: 767px) 1100px, 100vw" />
      <Image className={styles.branch} src="/art/blossom.webp" alt="" width={700} height={900} sizes="28vw" />
      <Image className={`${styles.branch} ${styles.mirrored}`} src="/art/blossom.webp" alt="" width={700} height={900} sizes="28vw" />
      <div className={styles.details}>
        <p className={styles.label} data-reveal>The venue</p>
        <h2 id="venue-title" data-reveal>{invite.venue.name}</h2>
        <address data-reveal>{invite.venue.lines.join(', ')}</address>
        <figure className={styles.frame} data-reveal>
          <JourneyMap />
          <figcaption>Illustration only. Use the button for directions.</figcaption>
        </figure>
        <a className="pill" href={mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
      </div>
    </section>
  )
}
