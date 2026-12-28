/** The paper section after the journey: countdown, stages, venue, RSVP. Uses the helpers in journey.js. */
"use strict";
{
/* Song: plays only when a guest taps the button */
if (DATA.music) {
  const song = new Audio(DATA.music), b = document.createElement("button");
  song.loop = true; song.preload = "none"; b.className = "song"; b.type = "button";
  const show = () => { b.textContent = song.paused ? "♫" : "Ⅱ"; b.setAttribute("aria-label", song.paused ? "Play song" : "Pause song"); };
  b.onclick = () => song.paused ? song.play().catch(() => {}) : song.pause();
  song.onplay = song.onpause = show; show(); document.body.append(b);
}

/* Everything after the painted journey. Add new sections to this list. */
const block = (title, html, cls = "") => html ? `<section class="${cls}">${title ? `<h2>${esc(title)}</h2>` : ""}${html}</section>` : "";
const link = (cls, href, text) => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${esc(text)}</a>`;
const V = DATA.venue, wedAt = DATA.date ? new Date(`${DATA.date}T${DATA.time || "00:00"}:00${DATA.utcOffset}`) : null;
const toran = `<svg class="toran" aria-hidden="true"><defs><pattern id="toran" width="44" height="46" patternUnits="userSpaceOnUse">
  <path d="M0 5Q22 20 44 5" fill="none" stroke="#a8742a" stroke-width="1.5"/>
  <path d="M22 12C13 22 15 34 22 43C29 34 31 22 22 12Z" fill="#5f7a34"/><path d="M22 14V40" stroke="#dfe3b0"/>
  <g fill="#e98a15"><circle cy="6" r="6"/><circle cx="44" cy="6" r="6"/><circle cx="11" cy="11" r="5"/><circle cx="33" cy="11" r="5"/></g>
  <g fill="#f6c044"><circle cy="6" r="2.5"/><circle cx="44" cy="6" r="2.5"/><circle cx="11" cy="11" r="2"/><circle cx="33" cy="11" r="2"/><circle cx="22" cy="13" r="4.5"/></g>
  </pattern></defs><rect width="100%" height="46" fill="url(#toran)"/></svg>`;

const calendarUrl = () => {
  const plain = d => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const next = new Date(DATA.date + "T00:00:00Z"); next.setUTCDate(next.getUTCDate() + 1);
  const dates = DATA.time ? `${plain(wedAt)}/${plain(new Date(+wedAt + 4 * 36e5))}` : `${DATA.date.replace(/-/g, "")}/${plain(next).slice(0, 8)}`;
  return "https://calendar.google.com/calendar/render?" + new URLSearchParams({ action: "TEMPLATE", text: `${DATA.weddingTitle}: ${both}`, dates, location: [V.name, V.address].filter(Boolean).join(", ") });
};
const count = wedAt > Date.now() && `<div class="count" role="timer">${["days", "hours", "minutes", "seconds"].map(k => `<div><b id="c-${k}">0</b><span>${esc(W[k])}</span></div>`).join("")}</div>`;
/* The celebrations: each stage is a palace window whose two doors open to its own painting, back layer first. */
const VIEWS = { muhurat: ["shrine", "deity"], haldi: ["haldi"], bhojan: ["night", "bhojan"], hastmelap: ["night", "mandap"] };
const ALIVE = { muhurat: '<i class="rays"></i>', hastmelap: '<i class="fire"></i>' };
const ARCH = "M0 125V41C0 31 4 25 10 24C11 15 18 9.5 27 10.6C31 5 41 5.6 50 0C59 5.6 69 5 73 10.6C82 9.5 89 15 90 24C96 25 100 31 100 41V125Z";
const picture = name => `<img src="art/${name}-tall-800.webp" srcset="art/${name}-tall-800.webp 800w, art/${name}-tall-1600.webp 1600w" sizes="(max-width: 760px) 84vw, max(480px, 25vw)" alt="" loading="lazy" decoding="async">`;
const rite = ([key, s]) => `<li class="rite${calm ? "" : " shut"}">
  <div class="window" aria-hidden="true"><div class="view">${VIEWS[key].map(picture).join(ALIVE[key] ?? "")}${VIEWS[key].length === 1 ? ALIVE[key] ?? "" : ""}<i class="wing"></i><i class="wing right"></i></div>
    <svg viewBox="0 0 100 125"><path pathLength="1" d="${ARCH}"/><path pathLength="1" d="${ARCH}"/></svg></div>
  <div class="words"><h3>${esc(s.name)}</h3>${p("note", s.note)}${s.date ? `<p class="when"><time datetime="${esc(s.date)}">${esc(longDay(s.date))}</time></p>` : ""}${p("note", timeAndPlace(s))}${p("note", s.dress && `${W.dress}: ${s.dress}`)}</div></li>`;
const stages = `<svg width="0" height="0" aria-hidden="true"><clipPath id="cusped" clipPathUnits="objectBoundingBox"><path transform="scale(.01 .008)" d="${ARCH}"/></clipPath></svg><ol class="rites">${Object.entries(DATA.stages).map(rite).join("")}</ol>`;
const spot = V.map || (V.address && `${V.name}, ${V.address}`);
const mapsUrl = V.maps || (spot && "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(spot));
/* The map stands under a painted palace in the same arch as the ceremony windows. Google's own logo and links stay visible, as its terms ask. */
const CROWN = "M0 41C0 31 4 25 10 24C11 15 18 9.5 27 10.6C31 5 41 5.6 50 0C59 5.6 69 5 73 10.6C82 9.5 89 15 90 24C96 25 100 31 100 41";
const map = spot && `<div class="map"><div class="crown" aria-hidden="true">
  <svg width="0" height="0"><clipPath id="crown" clipPathUnits="objectBoundingBox"><path transform="scale(.01 .02439)" d="${CROWN}Z"/></clipPath></svg>
  <div class="view"><img src="art/garden-wide-2400.webp" alt="" loading="lazy" decoding="async"></div>
  <svg class="edge" viewBox="0 0 100 41" preserveAspectRatio="none"><path d="${CROWN}"/><path d="${CROWN}"/></svg></div>
  <div class="land"><iframe src="https://www.google.com/maps?output=embed&z=${V.address ? 16 : 12}&q=${encodeURIComponent(spot)}" title="${esc(W.mapTitle)}" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"></iframe><i class="tint"></i></div></div>`;
const venue = (V.name || V.address) && p("big", V.name) + p("small", V.address) + p("small gap", [longDay(DATA.date), clock(DATA.time)].filter(Boolean).join(", ")) + (map || "")
  + (mapsUrl ? link("btn", mapsUrl, W.directions) : "") + (DATA.date ? link("btn line", calendarUrl(), W.calendar) : "");
const rsvp = DATA.rsvp.whatsapp && p("small", DATA.rsvp.by && `${W.rsvpBy} ${longDay(DATA.rsvp.by)}`) + `<form id="rsvp">
  <label>${esc(W.yourName)}<input name="name" required maxlength="80" autocomplete="name"></label>
  <label>${esc(W.answer)}<select name="answer"><option>${esc(W.yes)}</option><option>${esc(W.no)}</option></select></label>
  <label id="guests">${esc(W.guests)}<input name="guests" type="number" inputmode="numeric" min="1" max="20" value="2" required></label>
  <button class="btn">${esc(W.send)}</button></form>`;

const blocks = [
  block(W.countdown, count),
  block(W.stages, stages, "fete"),
  block(W.story, p("", DATA.story)),
  block(W.venue, venue),
  block(W.notes, DATA.notes.map(n => p("gap", n)).join("")),
  block(W.rsvp, rsvp)
].filter(Boolean);

const card = DATA.card && `<section class="keep${calm ? "" : " shut"}"><h2>${esc(W.card)}</h2>${p("note", W.cardNote)}
  <a class="pages" href="${esc(DATA.card)}" target="_blank" rel="noopener" aria-label="${esc(W.openCard)}">${[2, 1].map(n => `<img src="${esc(DATA.card.replace(/[^/]*$/, `page-${n}.webp`))}" width="1118" height="1587" alt="" loading="lazy" decoding="async">`).join("")}</a>
  <a class="btn" href="${esc(DATA.card)}" download>${esc(W.download)}</a></section>`;

$("sheet").innerHTML = `<svg class="arch" viewBox="0 0 400 92" preserveAspectRatio="none" aria-hidden="true"><path fill="#fbf1e2" d="M0 92V78C34 78 58 70 66 52C92 56 112 46 122 28C152 34 184 24 200 0C216 24 248 34 278 28C288 46 308 56 334 52C342 70 366 78 400 78V92Z"/></svg>
  <div class="paper">${blocks.join(toran)}</div>
  ${card}
  ${DATA.photos.length ? '<section class="gallery" id="gallery"></section>' : ""}
  <footer class="end">${names}<div class="gap"></div>${p("big", longDay(DATA.date))}${p("small gap", DATA.closing)}${p("small gap", DATA.hashtag)}</footer>`;

/* Doors open, and the invitation fans out, once, when most of the window is on screen, or at once if a guest has already jumped past it. */
const opener = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting, boundingClientRect: r }) => {
  if (isIntersecting || r.top < 0) { target.parentElement.classList.remove("shut"); opener.unobserve(target); }
}), { threshold: .45 });
document.querySelectorAll(".shut > :is(.window, .pages)").forEach(el => opener.observe(el));

if (count) {
  const tick = () => {
    const s = Math.max(0, Math.floor((wedAt - Date.now()) / 1000));
    Object.entries({ days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 }).forEach(([k, n]) => { $("c-" + k).textContent = n; });
  };
  tick(); setInterval(tick, 1000);
}
if (rsvp) {
  const f = $("rsvp"), coming = () => f.answer.selectedIndex === 0;
  f.answer.onchange = () => { $("guests").hidden = !coming(); $("guests").style.display = coming() ? "" : "none"; f.guests.disabled = !coming(); };
  f.onsubmit = e => {
    e.preventDefault();
    const text = [both, `${W.yourName}: ${f.name.value.trim()}`, f.answer.value, coming() && `${W.guests}: ${f.guests.value}`].filter(Boolean).join("\n");
    location.href = `https://wa.me/${DATA.rsvp.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
  };
}
}
