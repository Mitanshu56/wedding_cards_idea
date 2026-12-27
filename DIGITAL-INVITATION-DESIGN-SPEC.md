# Digital Invitation Website: Design and Build Spec

Reference: https://rahul-kiran-wedding.vercel.app/ (inspected 27 December 2026)

**How to use this file.** Give the whole file to a developer or an AI coding tool, together with your filled-in content sheet (section 2). Sections 3–8 describe the design, section 9 the animation, sections 10–11 the build, and section 14 is a ready-made prompt.

**How the numbers were obtained**

- CSS values, durations and easings were read from the site's own code.
- Pixel sizes were measured in a browser at **1440×900** (desktop) and **390×844** (phone).
- Colours marked "sampled" were extracted from the artwork, so treat them as close averages.
- Notes marked **Improve** are my recommendations, not things the site does.

**Copy the approach, not the assets.** The illustrations, photos, text and code belong to their owner. Create your own artwork (section 8 has prompts) and write your own code.

---

## 1. What makes this design work

The page is a **vertical film of seven full-screen scenes**. The visitor only scrolls, and each scene has one message and one signature movement.

| # | Scene | Section id | Message | Signature movement |
|---|---|---|---|---|
| 1 | Hero | `#journey` | Who | Temple and trees rise over the names as you scroll |
| 2 | Invitation card | `#invite` | The formal invite | Lines rise one by one; oil lamps flicker |
| 3 | Celebrations | `#events` | What, when, dress code | Photo card wipes and tilts; petals fall; colours change |
| 4 | Doorway | `#doorway` | Emotion, no text | Camera pulls back through a house as a couple walks in |
| 5 | Memories | `#memories` | Photos | Photos appear under the cursor or finger, then fade |
| 6 | Closing | `#last` | Countdown and RSVP | Silk curtains move in the wind |
| 7 | Venue | `#location` | Where | Small character walks the route on a map; cranes fly |

### Design principles

1. **One scene, one idea.** Most scenes are exactly one screen tall (`100svh`).
2. **Artwork is the interface.** Backgrounds are detailed paintings with an empty paper area in the middle, where real HTML text sits. Text is never baked into the background.
3. **Physical materials, not flat UI.** Parchment, carved wood, brass, silk, carpet, banana leaf.
4. **Very few controls.** One pill button per scene, two arrows, one music button, one replay button. No menu.
5. **Warm and continuous.** Each scene has a different setting, but maroon, gold and cream run through six of the seven. The blue hero is the deliberate contrast.
6. **Always something small moving.** Flag, birds, flames, petals or cloth, usually at the edges and never over the text for long.
7. **Symmetry.** Everything is centred. Frames and decoration mirror left and right.
8. **Mobile gets its own artwork.** Phone images are separate tall paintings, not cropped desktop ones.

---

## 2. Content sheet: adapting it to your shop

The request does not say whether the site promotes your shop or is a product your shop sells, so both are covered.

**A. An invitation *from* your shop** (opening, anniversary, festival sale)

| Wedding site | Your shop version |
|---|---|
| "Rahul Weds Kiran" | Shop name + "Grand opening" or "Invites you" |
| Temple hero | Illustrated shopfront or local landmark |
| Ganesha and mantra | Keep if it suits you, or use your logo |
| Parents' names | Owners' or family names |
| Four celebrations | Opening ceremony, offers, new collection, lucky draw |
| Dress code line | Offer line, such as "First 50 customers" |
| Couple walking through the door | Customers or owners entering the shop |
| Wedding photos | Product photos |
| Countdown and RSVP | Countdown to opening and "Message us on WhatsApp" |
| Venue map | Shop address and directions |

**B. Invitations your shop *sells* to customers.** Keep the seven scenes and move everything below into one data file, so that a new order means new content and images, not new code.

```js
// content.js
export const invite = {
  title: 'NAME ONE & NAME TWO',
  heroTop: 'NAME ONE', heroLink: 'WEDS', heroBottom: 'NAME TWO',
  heroLine: 'ARE GETTING MARRIED',
  blessing: 'Opening line',
  hosts: ['Host family one', 'Host family two'],
  message: 'Two or three sentences of invitation text.',
  dateISO: '2027-02-14T19:30:00+05:30', // always include the time zone
  dateText: 'Sunday, 14 February 2027',
  venue: { name: '', street: '', city: '', mapsUrl: '' },
  schedule: ['Event at 6 PM', 'Event at 7:30 PM'],
  events: [ // 3 to 5 items
    { name: '', date: '', times: [''], note: '', theme: 'green', image: '' },
  ],
  photos: [{ src: '', alt: '' }], // the reference uses 6
  whatsapp: '91XXXXXXXXXX', // country code, digits only
}
```

---

## 3. Colour system

### 3.1 Core palette

| Token | Hex | Used for |
|---|---|---|
| `--maroon-page` | `#490f08` | Page background behind everything |
| `--maroon-text` | `#651810` | Default text |
| `--maroon-body` | `#661708` | Invitation text |
| `--maroon-name` | `#771108` | Names on the card |
| `--maroon-button` | `#74190e` | Pill button |
| `--maroon-rsvp` | `#81150e` → `#660504` at 110° | RSVP button gradient |
| `--maroon-map` | `#76150e`, hover `#941f10` | Map button |
| `--cream-hero` | `#fff8dd` | Hero names |
| `--cream-button` | `#fff0cd` | Pill text |
| `--cream-dialog` | `#ffe5bd` | RSVP dialog |
| `--gold-light` | `#ffda88` | Light accent |
| `--copper` | `#a25413` | Lotus divider |
| `--copper-label` | `#8c360d` | "Weds" and "and" style small labels |

### 3.2 Background per scene

| Scene | CSS base colour | Artwork colours (sampled) |
|---|---|---|
| Hero sky | `#58ade0` | `#54aee2` `#71c1ea` `#9ed6eb`, clouds `#f1eadf` |
| Temple | – | `#48291c` `#863e23` `#a2552e` `#cd7840` `#f6cfa9` |
| Foliage | – | `#31450e` `#4e6219` `#8c9420` `#b9b931` |
| Invitation | `#ffdb9f` | Paper `#de9d58`–`#e6ab67`, frame `#611407` `#8d3713` |
| Celebrations | `#f2cd8c`, phone `#f4d29a` | Paper `#f4ba72`–`#f9ca8a` |
| Doorway | `#9c4122` | `#c14d29` `#b64321` `#863c12` `#d99c53` |
| Memories | radial `#ffde9a` → `#f5af4a`, centre 50% 34% | `#fdc35b` `#fcbe50` `#f6b345` |
| Closing | `#e9b67d` | `#5f210b` `#82280e` `#300a03`, paper `#f0bb77` |
| Venue | `#f8d6a1` | `#fbcc92` `#fcd098`, greens `#73632d` |

### 3.3 Four event themes

A `data-theme` attribute changes these variables. Colours blend over **950 ms** with `cubic-bezier(.19,.76,.28,1)`.

| Variable | Green (Mehendi) | Yellow (Haldi) | Maroon (Shaadi) | Ivory (Reception) |
|---|---|---|---|---|
| `--paper` | `#dce8bc` | `#ffdc77` | `#671527` | `#fbf1e4` |
| `--ink` | `#214c37` | `#713e14` | `#771d2c` | `#774332` |
| `--heading` | `#184730` | `#753908` | `#871d2d` | `#82452d` |
| `--jewel` | `#22573e` | `#913c0b` | `#8e1d28` | `#814937` |
| `--gold` | `#b38a40` | `#c78318` | `#ac7135` | `#b17f50` |
| `--foil` | `#ffebaf` | `#ffe596` | `#ffdf8f` | `#ffe7ba` |
| `--shadow` | `#1e441e52` | `#994a0e59` | `#39031291` | `#773d3045` |

In the maroon theme the arrow buttons use `--ink:#ffdfac` and `--gold:#e0b96b`, because their background is dark.

### 3.4 Contrast (calculated against sampled backgrounds)

| Text | Ratio | Result for normal text (4.5 needed) |
|---|---|---|
| Invitation body | 5.85 | Pass |
| Pill button | 9.85 | Pass |
| Event themes | 4.60–6.07 | Pass |
| Join us / Venue headings | 6.82 / 8.14 | Pass |
| "Weds" label on paper | 3.74 | **Fails** |
| Hero names on sky | 1.88 | **Fails**, even for large text (3.0 needed) |

**Improve:** darken the "Weds" label to `#771108`. For the hero, use a deeper sky behind the names or a stronger text shadow.

---

## 4. Typography

| Role | Font | Style |
|---|---|---|
| Names, headings, body | `Georgia, serif` | Weight 400; headings in scenes 3 and 5–7 are italic |
| Small labels, buttons | `Arial, sans-serif` | Weight 600, uppercase, wide spacing |
| Sanskrit line | `"Kohinoor Devanagari","Noto Serif Devanagari",serif` | Weight 500 |

No web fonts are loaded. That is fast, but Android normally has no Georgia, so many phones will show a different serif.

**Improve:** self-host one serif as WOFF2 with `font-display: swap`. **Gelasio** is designed to match Georgia's widths. Add **Noto Serif Devanagari** if you use Hindi or Sanskrit.

### Sizes

| Element | CSS size | Desktop | Phone | Letter spacing |
|---|---|---|---|---|
| Hero names | `clamp(42px, min(14vw,12vh), 112px)`; phone `min(14vw,8svh)` | 108px | 54.6px | .045em |
| Hero small text | `clamp(10px,1.3vh,14px)` | 11.7px | 11px | .22em |
| Card names | `min(7svh,5.9vw,5rem)`; phone `min(6vw,3.65rem)` | 63px | 23.4px | .045em |
| Card body | `clamp(1rem, min(2.36svh,1.82vw), 1.55rem)`; phone `clamp(1rem,4.1vw,1.38rem)` | 21.2px | 16px | normal |
| Family names | 1.13em bold; phone 1.09em | 24px | 17.4px | normal |
| Date | 1.2em bold; phone 1.08em | 25.5px | 17.3px | .02em |
| Mantra | `clamp(1.18rem,2.85svh,1.8rem)` | 25.7px | – | normal |
| Event title | `min(8svh,5.4vw)`; phone `min(10.8vw, max(2rem,5.4svh), 54px)` | 72px | 42px | normal |
| Event counter | `clamp(10px,1.4svh,14px)`; phone `clamp(12px,1.5svh,14px)` | 12.6px | 12.7px | .22em; phone .16em |
| Event details | `clamp(15px, min(1.65vw,2.85svh), 21px)` | 21px | 17.4px | normal |
| Memories quote | `clamp(23px, min(6.2svh,4.4vw), 80px)` | 55.8px | 29.3px | normal |
| "Join us" | 10% of scene height; phone `clamp(2.85rem,12.5cqw,5.3rem)` | 90px | 48.8px | normal |
| Countdown numbers | 5% of scene height | 45px | 52.7px days; other units smaller | .02em |
| RSVP | `clamp(.94rem, 2% of height, 1.5rem)` | 18px | 16px | .29em |
| Venue title | `clamp(38px, min(7.3vw,8.2svh), 99px)` | 73.8px | 44px | normal |

Rules worth keeping:

- Sizes use `min(height unit, width unit)` inside `clamp()`, so text fits both short and narrow screens.
- Line height is about 1 for names, 1.05 for headings and 1.24–1.35 for body.
- `text-wrap: balance` keeps centred paragraphs even.
- Countdown digits use `font-variant-numeric: tabular-nums`, so they do not jump.

---

## 5. Layout and responsive rules

### Measured page structure

| Scene | Desktop height (1440×900) | Phone height (390×844) |
|---|---|---|
| Hero | 2486px (900 + 1586 scroll) | 1566px (844 + 722 scroll) |
| Invitation | 900 | 844 |
| Celebrations | 900 | 844 |
| Doorway | 2655px (900 + 1755 scroll) | 2490px (844 + 1646 scroll) |
| Memories | 900 | 844 |
| Closing | 900 | 844 |
| Venue | 900 | 844 |

### Breakpoints

The site checks **shape** as well as width.

| Condition | Purpose |
|---|---|
| `max-width: 767px` | Phone artwork and stacked layout |
| `max-aspect-ratio: 1/1` | Tall artwork for card, closing and venue |
| `max-aspect-ratio: 4/5` | Stack event photo above text |
| `max-width: 680px` / `640px` | Card and closing adjustments |
| `min-width: 1024px` and landscape | Full-width temple |
| `max-height: 740px`, `815px`, `660px` | Smaller photos and gaps on short phones |
| `max-height: 530px` and landscape | Phones held sideways |
| `hover: hover` and `pointer: fine` | Hover effects only for a mouse |

### Core CSS

```css
*, *::before, *::after { box-sizing: border-box }
body { margin: 0; background: #490f08; color: #651810; font: 19px Georgia, serif; text-align: center }
section { position: relative; min-height: 100svh; overflow: hidden; display: grid; place-items: center }
```

Use `svh` for scene heights, because it stays stable when a phone browser's address bar appears. Use `min-height` for text scenes so that long text can grow.

### The stretchable frame

Ornate borders fit any screen because they use **`border-image` with 9-slice scaling**: corners keep their shape while the middle stretches.

```css
.frame {
  position: absolute; inset: 0; z-index: -1; pointer-events: none;
  /* slices: top right bottom left; "fill" keeps the paper centre */
  border-image: url(invite-wide.webp) 35% 25% 25% fill /
                35svh 25vw 25svh stretch;
}
```

Reference slice values:

| Artwork | Slice (top right bottom left) |
|---|---|
| Invitation, wide (1536×1024) | 35% 25% 25% 25% |
| Invitation, phone (940×1672) | 614 72 899 72 px |
| Celebrations, wide (1672×941) | 40% 15% 44% 16% |
| Celebrations, phone (940×1672) | 26% 20% 32% 34% |
| Memories, wide / tall | 14% 0 60% / 14% 0 34% |
| Venue, wide / tall | 28% 0 32% / 18% 0 25% |

Your slice values must match your own artwork. Keep important ornaments fully inside a corner slice.

---

## 6. Scene-by-scene specification

### Scene 1: Hero

- **Layers, back to front:** sky, birds, names, temple, left tree, right tree, hedge. The names sit *behind* the temple, so the building covers them on scroll.
- **Text:** name, small "WEDS", name, small "ARE GETTING MARRIED". Shadow `0 2px 12px #23568866`.
- **Start:** mostly sky, with only the flag at the bottom. On desktop 9% of the viewport height is reserved for this glimpse.
- **End:** full temple with trees framing both sides.
- **Desktop end sizes:** temple 100% of width, each tree 59% of width with 27% showing, hedge 34%.
- **Phone:** temple `clamp(106%, 80svh, 122%)` wide. Trees also 59% wide with 27% showing. Names start at 54% of height.
- **Music button is hidden** until this scene has passed.

### Scene 2: Invitation card

- **Order:** deity image, mantra, names on one line, blessing line, host families, message, lotus divider, date, place, times, pill button.
- **Text width:** `min(64%, 70rem)` = 922px desktop; 76% = 296px phone. Message limited to 38em.
- **Row grid, desktop:** `12fr / content / 24fr`, which places the text slightly above centre.
- **Gap between lines:** `clamp(6px, 1svh, 14px)`.
- **Deity image:** 86px desktop, 68px phone, shadow `0 3px 3px #822b0e45`.
- **Names row:** three columns, `1fr auto 1fr`, so the small word stays exactly centred.
- **Divider:** thin SVG line, small dots, lotus in the middle, 1.25 stroke.
- **Phone:** families stack on three lines and times on two; the "·" separator disappears.
- **Lamps:** two clay lamps are painted into the frame. Only their flames are animated, on small 192×192 canvases.

### Scene 3: Celebrations carousel

- **Desktop:** card 75% wide (1080px). Photo left, text right at 48%.
- **Photo:** 4:5 ratio, `min(35vw,49svh)` wide = 441×551px, **rotated −3°**.
- **Phone:** photo on top at 203×253px, then text and arrows. Card 74% wide.
- **Photo frame, inside to outside:** 2px foil line, 2px jewel line, then a 1px gold outline 5px away. Shadows `0 18px 34px var(--shadow)` and `0 5px 12px #35200633`.
- **Text order:** "CELEBRATION 01 / 04" with a small arrow line on each side, italic title, date and time, venue, dress code.
- **Arrows:** round medallions, 58px desktop and 57px phone, 16px apart. Each has an engraved ring, a progress ring and a custom arrow. Minimum size 48px.
- **Inputs:** click, left/right keys, and swipe (over 45px, and at least 1.3 times more horizontal than vertical).
- **Loops:** after item 4 it returns to item 1. It does not auto-play.
- **Petals:** red-coral, marigold and cream petals fall mostly down the sides.
- **Phone text area** reserves six lines, so buttons do not move between slides.

### Scene 4: Doorway

- **No text.** A pinned scene controlled by scrolling.
- **Start:** inside the house, close to a courtyard with a leafy tree.
- **Middle:** the camera pulls back through the corridor. The couple enters from behind the camera, very large and close.
- **End:** full view of the carved door, marigold garlands, brass lamps and terracotta walls, with the couple at the threshold.
- **Final couple height:** 43% of the screen on desktop. On phones it is 33% of the *artwork* height; the artwork is usually scaled larger than the screen, so the couple looks bigger.
- **Plays once.** It never runs backwards, and after it finishes the extra scroll space is removed.

### Scene 5: Memories

- **Background:** plain golden wall, with a seated couple and decorations along the bottom.
- **Centre text:** dotted heart trail with a cursor icon, an italic two-line quote, then a small uppercase instruction. The block sits at 34% of height, 38% in portrait.
- **Instruction changes by device:** "Move your cursor…" for a mouse, "Tap or drag…" for touch.
- **Photos:** `min(21vw,27svh,310px)` = 243×302px desktop; `min(35vw,26svh,285px)` = 137×169px phone. Cream border `#ffefce`, 2–5px.
- **Photo tilts, in order:** −6°, 5°, −4°, 7°, −7°, 3°.

### Scene 6: Closing

- **Background:** Persian carpets, gold scalloped arch, red silk left, green silk right, hibiscus flowers, and an arched paper panel in the centre.
- **Content:** rosette, "Join us", countdown, divider, venue, RSVP, divider, sign-off.
- **Desktop panel text:** 39% wide (565px). Countdown is four columns with thin dividers.
- **Phone:** the countdown moves **above** the panel, inside the arch: large days number, then hours, minutes, seconds in a row. Colours become `#fff1cb` and `#ffe5ac`.
- **RSVP button:** 152×51px desktop, 135×46px phone.
- **Replay button:** 46px circle, bottom right; scrolls to the top.
- **RSVP dialog:** native `<dialog>`, `#ffe5bd`, 3px double border, 30px padding, backdrop `#240500ac`. Name field, attendance choice, "Share via WhatsApp".

### Scene 7: Venue

- **Content:** "THE VENUE" label with fading lines, italic venue name, address, map, credits, map button.
- **Background:** flowering trees at the sides, palace, fountain, peacocks and sunset at the bottom.
- **Map:** a *static illustrated image*, not an embedded map. 585px wide desktop, 328px phone. Ratio 2:1 desktop, about 5:4 phone.
- **Map frame:** `#fff0cc`, 4–9px padding, border `#a8652d`, shadow `0 6px 16px #6c2d1129`.
- **The entire map block is one link** to Google Maps, made by stretching the link's `::after`.
- **Credits are required** if you use OpenStreetMap data.

---

## 7. Components

| Component | Values |
|---|---|
| Pill button | Radius 50px, padding 15×21px, `#74190e` on `#fff0cd` text, 600 Arial uppercase, minimum 44px high |
| RSVP button | Gradient, inner top highlight `inset 0 1px #fff3ab40`, shadow `0 2px 5px #6d27042b`; hover lifts 2px in 280ms |
| Map button | Radius 99px, border `#62110a`, inner ring `inset 0 0 0 2px #952d20`, pin icon, 284×53px desktop |
| Music button | Fixed, 20px from top and right, 48px circle, `#451209af`, border `#ffdfa7aa`, wheat symbol |
| Medallion hover | Gold glow `0 0 0 4px #f3c46136, 0 0 20px #efa8328c`; arrow moves 3px; button follows the cursor by 14% |
| Medallion press | Scale to .9 |
| Inputs | Padding 11px, border `#ab7146`, background `#fff6e0`, 16px Georgia (prevents iPhone zoom) |
| Focus outline | 2–3px solid, 3–4px offset |

**Shape language:** scalloped arches, circles, pills, deckled (torn) paper edges, lotus and vine ornaments. The only sharp rectangles are photos, the map and the dialog.

---

## 8. Artwork specification

### 8.1 Files to create

| Asset | Size | Transparent | Reference weight |
|---|---|---|---|
| Sky | 2048×2048 | No | 33–194 KB by size |
| Hero building | 2048×2048 | Yes | 107 KB phone AVIF, 1.06 MB largest |
| Left and right tree | 2048×2048 each | Yes | 102–776 KB |
| Hedge | 2048×700 | Yes | 79–396 KB |
| Invitation frame, wide | 1536×1024 | No | 437 KB |
| Invitation frame, phone | 940×1672 | No | 389 KB |
| Celebrations paper, wide | 1672×941 | No | 364 KB |
| Celebrations paper, phone | 940×1672 | No | 307 KB |
| Event pictures ×4 | 640×800, plus 384 and 960 wide | No | – |
| Doorway: wide, square, phone | 1817×866, 1254×1254, 941×1671 | No | 439–499 KB |
| Couple from behind | 951×1500 | Yes | 502 KB |
| Memories, wide and tall | 1672×941, 971×1619 | No | 231 / 144 KB |
| Photos ×6 | 624×780 | No | 92–136 KB |
| Closing, wide and phone | 1672×941, 941×1672 | No | 479 / 464 KB |
| Venue, wide and tall | 1672×941, 941×1672 | No | 414 / 243 KB |
| Map, wide and tall | 1740×870, 1092×870 | No | 272 / 150 KB |
| Bird sprite sheet | 1600×1600, 8×8 frames of 200px | Yes | 235 KB |
| Deity or logo | 256×256 | Yes | 34 KB |

### 8.2 Art direction

- **Rendering:** detailed, semi-realistic digital painting with warm late-afternoon light.
- **Lighting:** sun from one side, soft leaf shadows on walls.
- **Detail at the edges, calm in the centre.** Leave 55–65% of the middle as plain paper.
- **Event pictures** mix watercolour, detailed painting and cartoon.

**Improve:** use one style for all event pictures. The mix is the least consistent part of the reference.

### 8.3 Image prompts (original artwork)

Add to every prompt: *"no text, no letters, no watermark"*.

1. **Hero building:** "[Your shopfront or landmark], front view, highly detailed semi-realistic digital painting, warm golden-hour light, carved stone and brass details, complete building visible, isolated on a transparent background, square"
2. **Sky:** "Bright blue sky with soft cream cumulus clouds on both sides, calm empty centre, painterly, square"
3. **Tree:** "Lush green tree branch entering from the left edge, detailed leaves, sunlit, isolated on a transparent background"
4. **Invitation frame:** "Symmetrical ornamental border, deep maroon and antique gold woodcut style, scalloped arch at the top, floral vines and birds, clay lamp in each bottom corner without a flame, large empty aged parchment centre, 3:2" (repeat at 9:16)
5. **Celebrations paper:** "Top-down view of a blank handmade paper sheet with torn edges on a banana leaf, brass plates, jasmine flowers and turmeric bowls at the corners, empty centre, 16:9" (repeat at 9:16)
6. **Doorway:** "Straight-on view of an open carved wooden doorway in a terracotta wall, marigold garland, view through a corridor to a sunny courtyard, no people, perfectly centred one-point perspective"
7. **People:** "Two people walking away hand in hand, seen from behind, full body, festive Indian clothing, isolated on a transparent background"
8. **Closing:** "Ornate gold scalloped arch, red embroidered silk curtain on the left, emerald silk curtain on the right, patterned carpets, blank arched parchment panel in the centre"
9. **Venue:** "[Your building] at sunset along the bottom, garden and fountain, flowering branches on both sides, large empty cream paper sky, vintage botanical illustration"

If your image tool cannot make transparent backgrounds, use a plain background and remove it afterwards.

---

## 9. Animation specification

### 9.1 Summary

| Animation | Trigger | Duration | Easing |
|---|---|---|---|
| Names settle | Page load, 80ms delay | 4.25s | `.35,0,.56,1` then `.32,0,.21,1` |
| Hero parallax | Scroll | Follows scroll; .3s smoothing on desktop | `expo` |
| Image sharpens from preview | Image loaded | 120ms or 190ms | ease-out |
| Invitation lines rise | Scrolled into view | 1.18s, 155ms apart | `.22,.61,.28,1` |
| Closing lines rise | Scrolled into view | 1.12s, 115ms apart | `.2,.7,.2,1` |
| Event change | Arrow, key, swipe | 1.6s in total | Section 9.4 |
| Theme colours | Event change | 950ms | `.19,.76,.28,1` |
| Photo reveal | Pointer or tap | 1.46s | Section 9.6 |
| Countdown | Every second | – | – |
| Flag, birds, flames, petals, silk | While visible | Continuous | – |
| Map walk | While visible | 11.4s loop | Section 9.8 |

The curve numbers are the values inside `cubic-bezier()`.

### 9.2 Names settle

The names start slightly low and tilted, dip a little further, then settle, like a hanging sign.

| Time | Down | Rotation |
|---|---|---|
| 0% | `clamp(13px, 3.4svh, 40px)` | −3.1° |
| 15% | `clamp(17px, 4.15svh, 49px)` | −3.55° |
| 100% | 0 | 0° |

If the visitor scrolls before it ends, the text eases to its final position in 720ms.

### 9.3 Hero parallax

The scene is a tall container with a `position: sticky` window. Each layer moves by `progress × its own distance`.

| Layer | Desktop movement | Phone movement |
|---|---|---|
| Sky | Up 5.5% of height | Up 4.5% of height |
| Names | **Down** 3.5–13% of height | Down, ending behind the temple |
| Building | Up by its hidden height ("rise") | Same |
| Left tree | At least 1.08 × rise | 1.08 × rise |
| Right tree | At least 1.12 × rise | 1.12 × rise |
| Hedge | 1.16 × rise | 1.16 × rise |

Closer objects move further, which creates the depth. Scroll distance is 1.85 × screen width on phones, and about 1.2–2 × screen height on desktop.

```js
const scene = document.querySelector('#hero')
const layers = [...scene.querySelectorAll('[data-rise]')] // px to travel; negative = down
let queued = false
function paint() {
  queued = false
  const distance = scene.offsetHeight - innerHeight
  const p = Math.min(1, Math.max(0, -scene.getBoundingClientRect().top / distance))
  for (const el of layers) el.style.transform = `translate3d(0,${-p * el.dataset.rise}px,0)`
}
addEventListener('scroll', () => {
  if (!queued) { queued = true; requestAnimationFrame(paint) }
}, { passive: true })
```

### 9.4 Event change timeline

| Time | What happens |
|---|---|
| 0–.27s | Card tilts: 7° in 3D plus 1.1° extra rotation. Old text fades and moves up 5px in .175s |
| 0–1.6s | Progress ring draws around the pressed button |
| .03–.75s | Old photo slides 5% away and fades to 45% |
| .16–.88s | New photo wipes in with `clip-path: inset()`, scaling 1.035 → 1 |
| .18s | Text and theme change; 13 extra petals fall (7 on phones) |
| .18–1.0s | A diagonal shine crosses the photo |
| .27–.96s | Card returns to −3° |
| .35s | Counter fades in, .27s |
| .66s | Title letters appear one by one: .32s each, 55ms apart, rising .32em with a 2px blur and gold glow |
| .89s | Date, venue and dress code rise 10px, .33s each, 110ms apart |
| 1.32s | Arrows return to full opacity |

- **Direction matters.** Next wipes left to right; previous does the opposite.
- **Fast clicks:** if one change is running, it plays at 4× speed and the latest request runs next.

### 9.5 Doorway camera

With `ease(x) = x²(3−2x)`, limited to 0–1, and `p` as scroll progress:

```text
camera = −0.62 + 0.755·ease(p/0.316) + 0.22·ease(p/0.94) + 0.645·ease((p−0.445)/0.495)
walk   = ease((p − 0.25) / 0.74)
depth  = camera − 0.195 + 0.39·walk
couple height = 0.513 / depth   (0.393 on phones, as a share of artwork height)
```

| Scroll | Camera | Couple |
|---|---|---|
| 0% | −.62 (deep inside) | Not visible |
| 25% | .09 | Not visible |
| 31% | – | Begins to enter, extremely close |
| 50% | .28 | 2.8 × screen height |
| 60% | .44 | 1.2 × |
| 75% | .77 | .59 × |
| 100% | 1.0 (outside) | .43 × |

- Drawn with a **WebGL shader** that treats the flat painting as a corridor with depth.
- Walking is suggested by a small sway (1.2% of the couple's width) and bob (.6% of height) over three step cycles.
- Scroll space is 195svh.

**Simpler option (recommended first):** place the door picture and the couple as two layers, scale the picture from about 2.6 to 1 and the couple from about 4 to 1. It gives most of the effect without WebGL, but the corridor walls will not show real depth.

### 9.6 Photo trail

| Point | State |
|---|---|
| 0% | Invisible, scale .72 |
| 13% | Visible, scale 1.025 |
| 24–50% | Scale 1, still |
| 100% | Invisible, 8px higher, scale .94 |

- A new photo appears after the pointer moves 61% of a photo's width, or at least 24px if 330ms have passed.
- There is always at least 70ms between photos while moving.
- Photos stay inside the scene edges. The hint text hides, then returns 1.75s after the last photo.

### 9.7 Ambient details

| Effect | Method | Settings |
|---|---|---|
| Flag | Canvas cuts the flag from the building picture and bends it in 34 strips | Continuous wave with gusts |
| Birds | 8×8 sprite sheet on canvas | 3 birds, scales 1, .84, .72; crossing cycle 9.7s desktop, 7.9s phone |
| Flames | Drawn pixel by pixel on canvas | About 31 fps, 20 fps on weak devices |
| Petals | Canvas particles | Width/30, from 22 to 58; maximum 34 on weak devices; 12–40px |
| Silk | WebGL mesh, 16×44 cells per curtain | Two curtains with delayed waves |

Petals are faint in the centre (24% strength) and strong at the edges, so they never block text.

### 9.8 Map walk (11.4s loop)

| Time | What happens |
|---|---|
| 0–.45s | Fades in |
| .5–6.95s | Character walks the SVG path, leaving a dashed maroon trail |
| Near the end | Turns around, shrinks to 40% and disappears at the pin |
| 6.67–8.27s | A ring pulses around the pin |
| 10.25–11.17s | Fades out, then repeats |

Built with `path.getPointAtLength()` and an SVG mask for the trail.

### 9.9 Sound

The music is generated in the browser, not an audio file: a 16-note loop, one note every 450ms, each fading over 2s at low volume. It starts **only when the visitor taps the button**.

---

## 10. Technology

### What the reference uses

| Area | Choice |
|---|---|
| Framework | None: one HTML file with CSS inside it and plain JavaScript |
| Animation | GSAP 3.15.1 core only, plus CSS keyframes and the Web Animations API |
| Graphics | Canvas 2D, WebGL and inline SVG |
| Scroll | Native scrolling with `position: sticky`; no ScrollTrigger or smooth-scroll library |
| Images | WebP, plus AVIF for the phone hero |
| Hosting | Vercel, static files with hashed names |
| Backend | None; RSVP opens WhatsApp with a prepared message |

Compressed code size is about 40 KB HTML and CSS, 29 KB GSAP and 25 KB of the site's own scripts. Images are the real weight.

### Recommended stack for you

- **One invitation:** plain HTML, CSS and JavaScript, hosted on Vercel or Netlify. GSAP only for the carousel.
- **Selling many invitations:** Astro, with one content file per customer producing one static page each.

```text
index.html
css/style.css
js/content.js  hero.js  events.js  memories.js  main.js
assets/hero  invite  events  doorway  memories  closing  venue
```

### Performance techniques to keep

1. Tiny blurred previews are embedded in the page and fade into the real image.
2. Hero images are preloaded, with a separate small AVIF for phones.
3. `srcset` provides several sizes of each large image.
4. Later scenes load 1–2.4 screens before they appear, using `IntersectionObserver`.
5. Carousel and silk code load only when needed.
6. Every loop **stops** when off screen or when the tab is hidden.
7. Weak devices (4 or fewer CPU cores, or 4 GB or less memory) get fewer petals and lower frame rates.
8. Data-saver mode loads smaller images.
9. Continuous motion uses `transform` and `opacity`.

---

## 11. Key code patterns

**Lines that rise in sequence**

```css
@media (prefers-reduced-motion: no-preference) {
  .js [data-reveal] { opacity: 0 }
  .js [data-reveal].in { opacity: 1; animation: rise 1.18s cubic-bezier(.22,.61,.28,1) backwards }
  @keyframes rise { from { opacity: 0; transform: translateY(26px) } }
}
```

```js
document.documentElement.classList.add('js') // text stays visible without JavaScript
const seen = new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).forEach((e, i) => {
    e.target.style.animationDelay = i * 155 + 'ms'
    e.target.classList.add('in')
    seen.unobserve(e.target)
  })
})
document.querySelectorAll('[data-reveal]').forEach(el => seen.observe(el))
```

**Countdown**

```js
const left = Math.max(0, Math.floor((Date.parse(invite.dateISO) - Date.now()) / 1000))
const parts = [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60]
```

**RSVP to your own WhatsApp number**

```js
const text = encodeURIComponent(`RSVP: ${name}, ${answer}`)
open(`https://wa.me/${invite.whatsapp}?text=${text}`, '_blank', 'noopener')
```

---

## 12. Accessibility

**Keep from the reference**

- Reduced-motion setting is respected: parallax, petals, silk and birds stop.
- Decorative images have empty `alt`; event and photo changes are announced to screen readers.
- Real `<button>`, `<a>` and `<dialog>` elements with visible focus outlines.
- Most buttons are at least 44px high.

**Improve**

- Fix the two contrast failures in section 3.4.
- Raise the smallest labels from 10–11px to at least 12px.
- Add a skip link past the two long scroll scenes.

---

## 13. Weaknesses to avoid

| Issue in the reference | Do this instead |
|---|---|
| No sharing title, description or image, so a WhatsApp link has no designed preview | Add Open Graph tags and a 1200×630 image. Important for an invitation |
| RSVP has no recipient; the guest must choose a contact | Put your number in the link |
| Replies are not saved | Add a form service or Google Sheet if you need a guest list |
| No favicon | Add your logo |
| Countdown stays at 00 after the event | Show a thank-you message |
| No calendar button | Offer an `.ics` file or Google Calendar link |
| One photo contains unrelated printed text | Check every picture before publishing |
| Building picture is over 1 MB at the largest size | Use AVIF for desktop too |

```html
<meta name="description" content="You are invited to ...">
<meta property="og:title" content="...">
<meta property="og:description" content="Date and place">
<meta property="og:image" content="https://your-domain/share.jpg">
<meta name="theme-color" content="#490f08">
```

---

## 14. Build prompt

> Build a single-page digital invitation using the attached specification and `content.js`. Use semantic HTML, CSS and plain JavaScript, with GSAP only for the events carousel. Create seven full-screen scenes in this order: hero, invitation card, celebrations, doorway, memories, closing, venue. Follow the colours, type sizes, layout and animation timings in the specification. Use separate portrait artwork below 767px. All text must be real HTML and all content must come from `content.js`. Use placeholder artwork at the listed dimensions, in clearly named files, until final images are supplied. Use the simple two-layer version of the doorway. Pause every animation when off screen, respect `prefers-reduced-motion`, and apply every item marked "Improve" and every fix in section 13. Do not copy images, text or code from the reference website. Test at 390×844, 768×1024, 1440×900 and a phone held sideways.

---

## 15. Build order and checklist

1. Fill in the content sheet and choose option A or B.
2. Create the artwork, starting with the hero and invitation frame.
3. Build all scenes without animation, phone first.
4. Add hero parallax and rising text.
5. Add the carousel, countdown, RSVP and map link.
6. Add the photo trail and doorway.
7. Add petals, birds, flames or silk only if phones still run smoothly.

**Before launch**

- [ ] Names, dates, times and phone number checked by a second person
- [ ] Countdown includes the correct time zone
- [ ] WhatsApp link opens the correct number
- [ ] Map button opens the correct place
- [ ] Shared link shows the picture and title in WhatsApp
- [ ] Longest name fits on a 360px-wide phone
- [ ] Tested on a real iPhone and a mid-range Android phone
- [ ] Readable with reduced motion enabled
- [ ] You own or have permission for every image, font and sound
