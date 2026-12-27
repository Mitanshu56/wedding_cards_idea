/** Prints every saved reply. Run with: npm run rsvps */
import { openRsvpStore } from '../src/lib/rsvp-store.ts'

const store = openRsvpStore()
const replies = store.list()
store.close()
console.table(replies)
console.log(`Guests attending: ${replies.reduce((total, reply) => total + reply.guests, 0)}`)
