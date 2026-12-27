# Kashish & Mihir: digital wedding invitation

A seven-scene, scroll-driven invitation built from `DIGITAL-INVITATION-DESIGN-SPEC.md`.

Next.js 16 (App Router), React 19, TypeScript, GSAP ScrollTrigger, CSS Modules and Node's built-in SQLite. Needs Node 24 or newer.

## Run it

```bash
npm install
npm run dev
```

## Change the invitation

Every name, date, event, photo and address is in `src/content/invite.ts`. Values marked `SAMPLE` are placeholders.

- Photos: put files in `public/` and update `image` or `src` in that file. Use 4:5 portrait pictures.
- WhatsApp: set `whatsapp` to a number with country code, digits only, to show the button after an RSVP.
- Share picture: after changing names, date or city, run `npm run art -- share`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build`, `npm start` | Production build and server |
| `npm test` | Countdown, calendar and RSVP tests |
| `npm run lint`, `npm run typecheck` | Code checks |
| `npm run rsvps` | Lists guest replies |
| `npm run art` | Redraws the artwork in `public/art` |

## Structure

- `src/app`: page, metadata, RSVP server action, calendar file
- `src/components`: one folder per scene, plus `shared`
- `src/lib`: countdown, calendar, RSVP validation and storage, with tests
- `scripts/art`: code that draws the original artwork

## Before going live

Set `SITE_URL` (for example `https://example.com`) when you build, so link previews in WhatsApp show the picture. Vercel does this by itself.

RSVPs are saved in `data/rsvps.db` (change with `RSVP_DB_PATH`). This needs a server with a permanent disk. Vercel and Netlify do not keep local files, so replace `src/lib/rsvp-store.ts` with a hosted database there. The form is public and has no rate limit.
