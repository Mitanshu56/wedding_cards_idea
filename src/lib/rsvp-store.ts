import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import type { Rsvp } from './rsvp.ts'

export const RSVP_DB_PATH = process.env.RSVP_DB_PATH ?? 'data/rsvps.db'

// shortcut: a local SQLite file needs a server with a disk; use a hosted database on Vercel or Netlify.
export function openRsvpStore(path = RSVP_DB_PATH) {
  mkdirSync(dirname(path), { recursive: true })
  const db = new DatabaseSync(path)
  db.exec(`CREATE TABLE IF NOT EXISTS rsvps (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    attending INTEGER NOT NULL,
    guests INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) STRICT`)

  return {
    save({ name, attending, guests }: Rsvp) {
      db.prepare('INSERT INTO rsvps (name, attending, guests) VALUES (?, ?, ?)').run(name, Number(attending), guests)
    },
    list() {
      return db.prepare('SELECT name, attending, guests, created_at FROM rsvps ORDER BY id').all().map((row) => ({
        name: String(row.name),
        attending: Boolean(row.attending),
        guests: Number(row.guests),
        createdAt: String(row.created_at),
      }))
    },
    close: () => db.close(),
  }
}
