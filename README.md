# Kashish & Mihir: royal wedding invitation

A scroll-driven invitation: opening doors, four ceremonies, countdown, venue map, downloadable PDF invitation and photo gallery. Plain HTML, CSS and JavaScript in `public/royal-invitation`, with no build step.

## Run it

```bash
npm run dev
```

Then open http://localhost:3007. This needs Python 3 and nothing else.

## Change the invitation

Every name, date, time, place and photo is in `public/royal-invitation/details.js`. Then remake the PDF, which needs Google Chrome:

```bash
npm install
npm run card
```

`npm run art` redraws the artwork.

## Before going live

- The photos show models, not the couple.
- PDF event times missing from `details.js` are samples, set in `scripts/make-card.mjs`.
- The map shows only the city until the venue address is added.

Upload the `public/royal-invitation` folder to any static host.

`film-invitation/` is a separate card, and `DIGITAL-INVITATION-DESIGN-SPEC.md` holds the original design notes.
