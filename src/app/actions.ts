'use server'

import { parseRsvp, type RsvpState } from '@/lib/rsvp'
import { openRsvpStore } from '@/lib/rsvp-store'

/** Public on purpose: guests reply without an account. */
export async function submitRsvp(_previous: RsvpState, form: FormData): Promise<RsvpState> {
  const result = parseRsvp(form)
  if ('error' in result) return { status: 'error', message: result.error, values: result.values }

  try {
    const store = openRsvpStore()
    try {
      store.save(result.rsvp)
    } finally {
      store.close()
    }
    return { status: 'saved', rsvp: result.rsvp }
  } catch (error) {
    console.error('Could not save RSVP', error)
    const { name, attending, guests } = result.rsvp
    return {
      status: 'error',
      message: 'Sorry, your reply was not saved. Please try again in a moment.',
      values: { name, attending: attending ? 'yes' : 'no', guests: String(guests || 1) },
    }
  }
}
