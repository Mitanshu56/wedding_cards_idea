import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getTimeLeft } from './countdown.ts'

const startsAt = '2026-12-31T19:00:00+05:30'
const start = Date.parse('2026-12-31T13:30:00Z')

test('splits the remaining time and respects the time zone', () => {
  const now = start - ((((3 * 24 + 4) * 60 + 5) * 60 + 6) * 1000)
  assert.deepEqual(getTimeLeft(startsAt, now), { days: 3, hours: 4, minutes: 5, seconds: 6 })
})

test('returns null when the wedding starts and afterwards', () => {
  assert.equal(getTimeLeft(startsAt, start), null)
  assert.equal(getTimeLeft(startsAt, start + 60_000), null)
})
