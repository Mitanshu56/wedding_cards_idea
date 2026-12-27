const DURATION_MS = 5 * 60 * 60 * 1000

const stamp = (time: number) => new Date(time).toISOString().replace(/[-:]|\.\d{3}/g, '')
const escape = (value: string) => value.replace(/[\\,;]/g, '\\$&')

/** One-event iCalendar file. */
export function createCalendar({ title, startsAt, location }: { title: string; startsAt: string; location: string }) {
  const start = Date.parse(startsAt)
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN',
    'BEGIN:VEVENT', `UID:${stamp(start)}@wedding-invitation`, `DTSTAMP:${stamp(start)}`,
    `DTSTART:${stamp(start)}`, `DTEND:${stamp(start + DURATION_MS)}`,
    `SUMMARY:${escape(title)}`, `LOCATION:${escape(location)}`,
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n')
}
