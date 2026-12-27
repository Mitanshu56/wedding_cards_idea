export const MAX_NAME_LENGTH = 80
export const MAX_GUESTS = 10

export interface Rsvp { name: string; attending: boolean; guests: number }
export interface RsvpValues { name: string; attending: string; guests: string }

export type RsvpState =
  | { status: 'idle'; values?: undefined }
  | { status: 'error'; message: string; values: RsvpValues }
  | { status: 'saved'; rsvp: Rsvp; values?: undefined }

const text = (form: FormData, key: string) => {
  const value = form.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

/** Checks a submitted form. Never trust the browser's own validation. */
export function parseRsvp(form: FormData): { rsvp: Rsvp } | { error: string; values: RsvpValues } {
  const values = { name: text(form, 'name'), attending: text(form, 'attending'), guests: text(form, 'guests') }
  const guests = Number(values.guests)
  const fail = (error: string) => ({ error, values })

  if (!values.name) return fail('Please enter your name.')
  if (values.name.length > MAX_NAME_LENGTH) return fail(`Please keep your name under ${MAX_NAME_LENGTH} characters.`)
  if (values.attending === 'no') return { rsvp: { name: values.name, attending: false, guests: 0 } }
  if (values.attending !== 'yes') return fail('Please tell us if you can attend.')
  if (!Number.isInteger(guests) || guests < 1 || guests > MAX_GUESTS) return fail(`Please enter between 1 and ${MAX_GUESTS} guests.`)
  return { rsvp: { name: values.name, attending: true, guests } }
}
