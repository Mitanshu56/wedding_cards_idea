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
  /** SAMPLE pictures: put real photos in public/photos and change these paths. */
  memories: [
    { src: '/art/memory-rings.webp', alt: 'Two wedding rings' },
    { src: '/art/memory-kites.webp', alt: 'Kites in a winter sky' },
    { src: '/art/memory-garlands.webp', alt: 'A pair of varmala garlands' },
    { src: '/art/memory-diamond.webp', alt: 'A Surat diamond' },
    { src: '/art/memory-lamps.webp', alt: 'Lit clay lamps' },
    { src: '/art/memory-lotus.webp', alt: 'A lotus at sunrise' },
  ],
  /** Host's WhatsApp number, country code first, digits only. Leave empty to hide the button. */
  whatsapp: '',
}
