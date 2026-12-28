/** Everything guests read lives here. Edit this file to change the invitation. */

export type EventTheme = 'green' | 'yellow' | 'maroon' | 'ivory'

export interface Celebration {
  name: string
  date: string
  times: string[]
  note: string
  theme: EventTheme
  image: string
  alt: string
}

export const invite = {
  bride: 'Kashish',
  groom: 'Mihir',
  /** Ceremony start with its time zone; the countdown uses this. SAMPLE time. */
  startsAt: '2026-12-31T19:00:00+05:30',
  dateText: 'Thursday, 31 December 2026',
  blessing: '॥ શ્રી ગણેશાય નમઃ ॥',
  intro: 'Together with their families',
  message:
    'invite you to celebrate their wedding. As the year comes to a close, join them as they take their seven vows around the sacred fire and begin a new life together.',
  venue: {
    /** SAMPLE: replace with the hall name once it is booked. */
    name: 'Surat',
    lines: ['Gujarat, India'],
    city: 'Surat, Gujarat',
    mapsQuery: 'Surat, Gujarat, India',
  },
  /** SAMPLE times. */
  schedule: ['Varmala at 7 PM', 'Phere at 8:30 PM'],
  /** SAMPLE events: only the wedding date is confirmed. */
  celebrations: [
    { name: 'Mehendi', date: '29 December 2026', times: ['4 PM'], note: 'Dress code · Garden greens', theme: 'green', image: '/art/mehendi.webp', alt: 'A hand decorated with mehendi, beside marigolds' },
    { name: 'Haldi & Garba', date: '30 December 2026', times: ['Haldi at 11 AM', 'Garba at 8 PM'], note: 'Dress code · Marigold yellow, then chaniya choli', theme: 'yellow', image: '/art/garba.webp', alt: 'Dandiya sticks crossed above a bowl of haldi' },
    { name: 'Wedding', date: '31 December 2026', times: ['Varmala at 7 PM', 'Phere at 8:30 PM'], note: 'Dress code · Traditional attire', theme: 'maroon', image: '/art/mandap.webp', alt: 'A mandap with marigold garlands and the sacred fire' },
    { name: 'Reception', date: '31 December 2026', times: ['10 PM, into the new year'], note: 'Dress code · Evening elegance', theme: 'ivory', image: '/art/reception.webp', alt: 'A chandelier beneath new year fireworks' },
  ] satisfies Celebration[],
  /**
   * SAMPLE photos of models, not the couple: replace before sending to guests. Put 4:5 portraits in public/photos and change these paths.
   * Free Unsplash licence: iKshana Productions, Sabesh Photography, Dibakar Roy, @amishthakkar, @lovearya.
   */
  memories: [
    { src: '/photos/sofa.webp', alt: 'A couple with rose garlands on a sofa' },
    { src: '/photos/walking.webp', alt: 'A couple walking hand in hand' },
    { src: '/photos/dupatta.webp', alt: 'A kiss on the forehead under a flying red dupatta' },
    { src: '/photos/dancing.webp', alt: 'A couple dancing in a garden' },
    { src: '/photos/mehndi.webp', alt: 'Joined hands with mehndi and red bangles' },
    { src: '/photos/tree-road.webp', alt: 'A couple close together on a tree-lined road' },
    { src: '/photos/round-window.webp', alt: 'A groom and bride by a round window' },
    { src: '/photos/pool.webp', alt: 'A couple dancing beside a pool' },
    { src: '/photos/bride-and-groom.webp', alt: 'A bride with the groom behind' },
    { src: '/photos/embrace.webp', alt: 'A couple embracing in a garden' },
    { src: '/photos/garden-wall.webp', alt: 'A couple beside a garden wall' },
  ],
  /** Host's WhatsApp number, country code first, digits only. Leave empty to hide the button. */
  whatsapp: '',
}
