import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createCalendar } from './calendar.ts'

test('writes UTC times and escapes commas', () => {
  const file = createCalendar({ title: 'A & B', startsAt: '2026-12-31T19:00:00+05:30', location: 'Surat, India' })
  assert.match(file, /DTSTART:20261231T133000Z\r\n/)
  assert.match(file, /DTEND:20261231T183000Z\r\n/)
  assert.match(file, /LOCATION:Surat\\, India\r\n/)
})
