import { invite } from '@/content/invite'
import { createCalendar } from '@/lib/calendar'

export function GET() {
  const body = createCalendar({
    title: `Wedding of ${invite.bride} & ${invite.groom}`,
    startsAt: invite.startsAt,
    location: invite.venue.mapsQuery,
  })
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } })
}
