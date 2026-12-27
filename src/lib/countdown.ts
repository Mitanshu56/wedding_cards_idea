export interface TimeLeft { days: number; hours: number; minutes: number; seconds: number }

/** Time until an ISO date, or null once it has passed. */
export function getTimeLeft(startsAt: string, now: number): TimeLeft | null {
  const total = Math.floor((Date.parse(startsAt) - now) / 1000)
  if (total <= 0) return null
  return {
    days: Math.floor(total / 86_400),
    hours: Math.floor(total / 3_600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
  }
}
