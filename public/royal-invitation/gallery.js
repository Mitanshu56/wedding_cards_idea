/** Pre-wedding gallery: an opening photo, a photo wall and a full-screen viewer. Uses the helpers in journey.js. */
"use strict";
if (DATA.photos.length) {
const root = $("gallery"), list = DATA.photos.map(item => typeof item === "string" ? { src: item } : item);
/** Photos whose address contains {w} are offered in several widths, so each screen loads only what it needs. */
const sources = ({ src }) => ({ src: src.replace("{w}", 1600), srcset: src.includes("{w}") ? [640, 1080, 1600, 2400].map(w => `${src.replace("{w}", w)} ${w}w`).join(", ") : "" });
const photo = (item, i) => { const { src, srcset } = sources(item); const soft = item.src.includes("{w}") ? ` style="background:url('${esc(item.src.replace("{w}", 40))}') ${esc(item.focus ?? "50% 50%")} / cover"` : "";
  return `<button class="photo" data-i="${i}"${soft} aria-label="${esc(W.openPhoto)} ${i + 1}"><img ${srcset && `sizes="${i ? "(max-width: 600px) 95vw, 50vw" : "max(100vw, 67vh)"}" srcset="${esc(srcset)}"`} src="${esc(src)}" alt="${esc(both)}" loading="lazy" decoding="async"${item.focus ? ` style="object-position:${esc(item.focus)}"` : ""}></button>`; };
root.innerHTML = `<div class="opening"><div class="frame"><div class="title"><h2>${esc(W.photos)}</h2>${p("small", W.photosNote)}</div>
    ${photo(list[0], 0)}<div class="over">${names}</div></div></div>
  <div class="wall">${list.slice(1).map((item, i) => `<figure>${photo(item, i + 1)}</figure>`).join("")}</div>
  <dialog class="viewer${list.length < 2 ? " single" : ""}" aria-label="${esc(W.photos)}"><button class="close" aria-label="${esc(W.close)}">×</button><img alt="${esc(both)}" draggable="false">
    <button class="previous" aria-label="${esc(W.previous)}">‹</button><output></output><button class="next" aria-label="${esc(W.next)}">›</button></dialog>`;

/* Fetch the photos while guests are still watching the journey, so none is blank on arrival. */
addEventListener("load", () => setTimeout(() => root.querySelectorAll('[loading="lazy"]').forEach(img => { img.loading = "eager"; }), 2500));

/* Opening photo: a small arch that grows to fill the screen while you scroll. */
const opening = root.querySelector(".opening"), frame = opening.firstElementChild;
const between = (n, from, to) => Math.min(1, Math.max(0, (n - from) / (to - from)));
let waiting = false;
const open = () => {
  waiting = false;
  const box = opening.getBoundingClientRect(), h = frame.clientHeight, w = frame.clientWidth;
  if (box.top > h || box.bottom < 0) return;
  const n = calm ? 1 : between(-box.top / (box.height - h), 0, .72), grow = n * n * (3 - 2 * n), rest = 1 - grow;
  const arch = Math.min(w * .74, h * .5);
  const set = (name, value) => frame.style.setProperty(name, value);
  set("--side", `${(w - arch) / 2 * rest}px`); set("--top", `${h * .21 * rest}px`); set("--foot", `${h * .04 * rest}px`);
  set("--round", `${arch / 2 * rest}px`); set("--base", `${14 * rest}px`); set("--zoom", 1 + .22 * rest);
  set("--early", 1 - between(n, .05, .4)); set("--late", between(n, .72, 1));
};
const queue = () => { if (!waiting) { waiting = true; requestAnimationFrame(open); } };
addEventListener("scroll", queue, { passive: true }); addEventListener("resize", queue); open();

/* Photo wall */
const figures = [...root.querySelectorAll("figure")];
for (const figure of figures) {
  const img = figure.querySelector("img");
  const shape = () => img.naturalWidth && figure.style.setProperty("--ratio", (img.naturalWidth / img.naturalHeight).toFixed(3));
  img.complete ? shape() : img.addEventListener("load", shape);
}
if (!calm) {
  const watch = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach((e, i) => {
    e.target.style.setProperty("--wait", `${i * 140}ms`); e.target.classList.add("seen"); watch.unobserve(e.target);
  }), { threshold: .15 });
  figures.forEach(figure => { figure.classList.add("watching"); watch.observe(figure); });
}

/* Viewer: the photo grows out of the wall, and shrinks back into it on closing. */
const viewer = root.querySelector("dialog"), big = viewer.querySelector("img"), counter = viewer.querySelector("output");
const small = i => root.querySelector(`.photo[data-i="${i}"] img`);
let now = 0;
/** Shows the copy already on the page at once, then swaps in the full-size photo when it arrives. */
const load = async i => {
  const mine = now = (i + list.length) % list.length, { src, srcset } = sources(list[mine]), thumb = small(mine);
  counter.value = `${mine + 1} / ${list.length}`;
  big.src = thumb.complete && thumb.currentSrc || src;
  await big.decode().catch(() => {});
  if (big.naturalWidth) big.style.setProperty("--ratio", big.naturalWidth / big.naturalHeight);
  const full = new Image(); full.sizes = "100vw"; full.srcset = srcset; full.src = src;
  full.decode().then(() => { if (now === mine) big.src = full.currentSrc; }).catch(() => {});
};
const morph = async (from, to, change) => {
  if (calm || !document.startViewTransition) return change();
  from.style.viewTransitionName = "photo";
  const transition = document.startViewTransition(async () => { from.style.viewTransitionName = ""; await change(); to.style.viewTransitionName = "photo"; });
  await transition.finished.catch(() => {});
  to.style.viewTransitionName = "";
};
const show = i => morph(small(i), big, async () => { await load(i); viewer.showModal(); document.documentElement.style.overflow = "hidden"; });
const hide = () => {
  if (!viewer.open) return;
  const target = small(now);
  if (now) { target.closest("figure").classList.add("seen"); target.scrollIntoView({ block: "nearest", behavior: "instant" }); }
  morph(big, target, () => viewer.close());
};
const slide = async step => {
  const speed = calm ? 0 : 220, move = (from, to, easing) => big.animate([from, to], { duration: speed, easing, fill: "forwards" }).finished;
  const at = x => ({ transform: `translateX(${x}px)`, opacity: x ? 0 : 1 });
  await move({}, at(-90 * step), "ease-in"); await load(now + step); await move(at(90 * step), at(0), "ease-out");
  big.getAnimations().forEach(a => a.cancel());
};
let busy = false;
const go = async step => { if (busy || list.length < 2) return; busy = true; try { await slide(step); } finally { busy = false; } };

root.addEventListener("click", e => { const button = e.target.closest(".photo"); if (button) show(+button.dataset.i); });
viewer.querySelector(".close").onclick = hide;
viewer.querySelector(".previous").onclick = () => go(-1);
viewer.querySelector(".next").onclick = () => go(1);
viewer.addEventListener("cancel", e => { e.preventDefault(); hide(); });
viewer.addEventListener("close", () => { document.documentElement.style.overflow = ""; });
viewer.addEventListener("keydown", e => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); });
let start = null;
viewer.addEventListener("pointerdown", e => { start = e.isPrimary && !e.target.closest("button") ? { x: e.clientX, y: e.clientY } : null; });
viewer.addEventListener("pointerup", e => {
  if (!start) return;
  const x = e.clientX - start.x, y = e.clientY - start.y; start = null;
  if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) go(x < 0 ? 1 : -1);
  else if (y > 90) hide();
  else if (e.target === viewer) hide();
});
}
