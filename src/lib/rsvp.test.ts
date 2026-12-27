import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { openRsvpStore } from './rsvp-store.ts'
import { parseRsvp } from './rsvp.ts'

const form = (values: Record<string, string>) => {
  const data = new FormData()
  for (const [key, value] of Object.entries(values)) data.set(key, value)
  return data
}

test('accepts a valid reply and trims the name', () => {
  assert.deepEqual(parseRsvp(form({ name: '  Asha ', attending: 'yes', guests: '3' })), { rsvp: { name: 'Asha', attending: true, guests: 3 } })
})

test('counts no guests when someone cannot attend', () => {
  assert.deepEqual(parseRsvp(form({ name: 'Raj', attending: 'no', guests: '4' })), { rsvp: { name: 'Raj', attending: false, guests: 0 } })
})

test('rejects missing, oversized and tampered values', () => {
  const invalid = [
    { name: ' ', attending: 'yes', guests: '1' },
    { name: 'a'.repeat(81), attending: 'yes', guests: '1' },
    { name: 'Asha', attending: 'maybe', guests: '1' },
    ...['0', '11', '1.5', 'many', ''].map((guests) => ({ name: 'Asha', attending: 'yes', guests })),
  ]
  for (const values of invalid) assert.ok('error' in parseRsvp(form(values)), JSON.stringify(values))
})

test('stores replies safely, including quotes in names', () => {
  const folder = mkdtempSync(join(tmpdir(), 'rsvp-'))
  try {
    const store = openRsvpStore(join(folder, 'nested', 'rsvps.db'))
    store.save({ name: `D'Souza"); DROP TABLE rsvps;--`, attending: true, guests: 2 })
    store.save({ name: 'Raj', attending: false, guests: 0 })
    assert.deepEqual(store.list().map(({ name, attending, guests }) => ({ name, attending, guests })), [
      { name: `D'Souza"); DROP TABLE rsvps;--`, attending: true, guests: 2 },
      { name: 'Raj', attending: false, guests: 0 },
    ])
    store.close()
  } finally {
    rmSync(folder, { recursive: true })
  }
})
