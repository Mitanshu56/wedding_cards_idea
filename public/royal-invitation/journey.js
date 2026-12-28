/** The painted journey: six layered scenes, one scroll engine, five transitions. No libraries. */
"use strict";

/* ---------- Helpers, also used by paper.js ---------- */
const $ = id => document.getElementById(id), W = DATA.words;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const p = (cls, s) => s ? `<p class="${cls}">${esc(s)}</p>` : "";
const day = (d, o) => new Date(d + "T12:00:00").toLocaleDateString(W.locale, o);
const longDay = d => d ? day(d, { weekday: "long", day: "numeric", month: "long" }) : "";
const clock = t => t ? new Date("2000-01-01T" + t).toLocaleTimeString(W.locale, { hour: "numeric", minute: "2-digit" }) : "";
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const A = DATA.first, B = DATA.second, both = `${A.name} ${W.and} ${B.name}`;
const nameCls = Math.max(A.name.length, B.name.length) > 9 ? "names long" : "names";
const names = `<div class="couple"><div class="${nameCls} write">${esc(A.name)}</div><span class="and">${esc(W.and)}</span><div class="${nameCls} write">${esc(B.name)}</div></div>`;
Object.assign(DATA.stages.hastmelap, { date: DATA.date, time: DATA.time });
const timeAndPlace = s => [clock(s.time), s.place].filter(Boolean).join(", ");

{
document.title = `${both}, wedding invitation`;
$("mono").textContent = `${[...A.name][0]} & ${[...B.name][0]}`;

/* ---------- Words for each scene ---------- */
const stageCard = (stage, before = "") => before + `<div class="fn ${stage.name.length > 11 ? "tight " : ""}write">${esc(stage.name)}</div>`
  + p("big", longDay(stage.date)) + p("small", timeAndPlace(stage) || stage.note); // the rest is in the list below, so words never cover the picture
const blessed = DATA.blessings.length ? p("small", W.blessings) + DATA.blessings.map(b => p("big gap", b)).join("") + p("small gap", DATA.invite) : "";
const couple = (blessed ? "" : p("small", DATA.invite)) + names + p("small gap", A.family) + p("small", B.family);

/* ---------- Pictures ---------- */
/** Every picture is drawn on a 2400 x 1200 canvas. Phones load only its middle third, tablets its middle half. */
const layer = (name, cls = "") => {
  const set = (shape, widths) => widths.map(w => `art/${name}-${shape}-${w}.webp ${w}w`).join(", ");
  return `<picture class="${cls}"><source media="(max-aspect-ratio: 2/3)" srcset="${set("tall", [800, 1600])}" sizes="67vh">
    <source media="(max-aspect-ratio: 1/1)" srcset="${set("mid", [1200, 2400])}" sizes="100vh">
    <img src="art/${name}-wide-2400.webp" srcset="${set("wide", [2400, 3600, 4800])}" sizes="max(100vw, 200vh)" alt="" decoding="async"></picture>`;
};
const SCENES = [
  { id: "haveli", cards: [], rest: .3, art: () => `<div class="box" id="wall"><i class="leaf"></i><i class="leaf right"></i>${layer("haveli")}</div><i class="branch"></i><i class="branch right"></i>` },
  { id: "shrine", cards: [stageCard(DATA.stages.muhurat, p("hi", DATA.shloka))], art: () => `<div class="box">${layer("shrine")}<i class="rays"></i>${layer("deity", "near")}</div>` },
  { id: "garden", cards: [blessed, couple], art: () => `<div class="box far">${layer("sky")}</div><div class="box" id="lawn">${layer("garden")}</div>` },
  { id: "haldi", cards: [stageCard(DATA.stages.haldi)], art: () => `<div class="box">${layer("haldi")}</div>` },
  { id: "bhojan", cards: [stageCard(DATA.stages.bhojan)], night: true, art: () => `<div class="box">${layer("bhojan")}</div>` },
  { id: "mandap", cards: [stageCard(DATA.stages.hastmelap)], night: true, art: () => `<div class="box">${layer("mandap")}<i class="fire"></i></div>` }
];

const stage = $("stage");
stage.innerHTML = `<div class="scene" id="stars"></div>${SCENES.map(s => `<div class="scene" id="${s.id}"></div>`).join("")}
  <i id="ring"></i><i class="curtain"></i><i class="curtain right"></i><canvas id="petals" aria-hidden="true"></canvas>
  <div class="hint" id="hint"><span>${esc(W.open)}</span><i></i></div>`;
$("stars").innerHTML = `<div class="box far">${layer("night")}</div>`;
const [curtainLeft, curtainRight] = stage.querySelectorAll(".curtain"), ring = $("ring"), hint = $("hint");

/* ---------- Timeline, measured in screens of scrolling ---------- */
const CARD = 1, QUIET = .3, MOVE = [1.7, 1.3, 1.7, 1.6, 1.3];
let end = 0;
SCENES.forEach((scene, i) => {
  scene.el = $(scene.id);
  scene.cards = scene.cards.filter(Boolean).map(html => {
    const el = document.createElement("div");
    el.className = "card" + (scene.night ? " night" : ""); el.innerHTML = html; el.inert = true;
    el.querySelectorAll("p, .write, .and").forEach((line, n) => line.style.setProperty("--n", n));
    stage.append(el);
    return el;
  });
  scene.from = end;
  scene.to = end += scene.rest ?? (scene.cards.length * CARD || QUIET);
  if (i < MOVE.length) end += MOVE[i];
});

const clamp = n => Math.min(1, Math.max(0, n));
const part = (n, from, to) => clamp((n - from) / (to - from));
const smooth = n => n * n * (3 - 2 * n);
const mix = (a, b, n) => a + (b - a) * n;
const move = (el, transform, opacity = 1) => { el.style.transform = transform; el.style.opacity = opacity; };
const show = (el, visible) => el.classList.toggle("shown", visible);

let vw = 0, vh = 0, unit = 0;

/* Each transition gets its own progress from 0 to 1. */
const TRANSITIONS = [
  function doors(n, wall, shrine) {
    const open = smooth(part(n, 0, .5)), walk = smooth(part(n, .22, 1));
    const reach = Math.max(vw / (370 * unit), 2.1); // how far to walk before the doorway fills the screen
    const [left, right] = wall.querySelectorAll(".leaf"), [b1, b2] = wall.querySelectorAll(".branch");
    left.style.transform = `rotateY(${open * 86}deg)`; right.style.transform = `rotateY(${-open * 86}deg) scaleX(-1)`;
    move($("wall"), `scale(${reach ** walk})`, 1 - part(walk, .86, 1));
    move(b1, `translate(${-walk * 70}%, ${-walk * 40}%) scale(${1 + walk * .5})`); move(b2, `translate(${walk * 70}%, ${-walk * 40}%) scale(${-1 - walk * .5}, ${1 + walk * .5})`);
    move(shrine, `scale(${mix(.78, 1, walk)})`);
  },
  function bloom(n, shrine, garden) {
    const grow = smooth(n), y = vh - 550 * unit, radius = grow * Math.hypot(vw / 2, Math.max(y, vh - y)) * 1.04;
    garden.style.clipPath = n < 1 ? `circle(${radius}px at 50% ${y}px)` : "";
    show(ring, n > 0 && n < 1);
    move(ring, `translate(${vw / 2 - 500}px, ${y - 500}px) scale(${radius / 306}) rotate(${grow * 80}deg)`, 1 - part(n, .82, 1));
    move(shrine, `scale(${1 + grow * .12})`);
    move(garden, `scale(${mix(1.18, 1, grow)})`);
  },
  function glide(n, garden, haldi) {
    const walk = smooth(n);
    move($("lawn"), `scale(${11 ** walk})`);
    garden.querySelector(".far").style.transform = `scale(${1 + walk * .35})`;
    garden.style.opacity = 1 - part(walk, .66, .98);
    move(haldi, `scale(${mix(.84, 1, part(walk, 0, .66))})`); // full size before the palace fades, so no edge shows
  },
  function curtain(n, haldi, bhojan) {
    const fall = smooth(part(n, 0, .42)), away = smooth(part(n, .54, 1)), covered = n > .48;
    [curtainLeft, curtainRight].forEach((half, i) => { show(half, n > 0 && n < 1); half.style.transform = `translate(${(i ? 1 : -1) * away * 104}%, ${(fall - 1) * 104}%) skewX(${(i ? 1 : -1) * Math.sin(away * Math.PI) * 5}deg)`; });
    show(haldi, !covered); show(bhojan, covered);
    move(bhojan, `scale(${mix(1.14, 1, away)})`);
  },
  function tilt(n, bhojan, mandap) {
    move(bhojan, `translateY(${smooth(part(n, 0, .7)) * 74}%)`);
    move(mandap, `translateY(${(1 - smooth(part(n, .3, 1))) * 74}%)`);
    $("stars").style.transform = `translateY(${Math.sin(n * Math.PI) * 7}%) scale(1.16)`;
  }
];

function render(at) {
  hint.classList.toggle("gone", at > .12);
  let near = SCENES.length - 1;
  SCENES.forEach((scene, i) => {
    const next = SCENES[i + 1];
    if (at >= scene.from && (!next || at < next.from)) near = i;
  });
  const current = SCENES[near], next = SCENES[near + 1];
  const raw = next ? part(at, current.to, next.from) : 0;
  const active = calm && raw > .5 ? near + 1 : near; // reduced motion: change scenes without any travel
  SCENES.forEach((scene, i) => {
    const visible = calm ? i === active : i === near || (i === near + 1 && raw > 0);
    show(scene.el, visible);
    if (visible) { move(scene.el, "none"); scene.el.style.clipPath = ""; }
    scene.cards.forEach((card, k) => {
      const on = at >= scene.from - .12 + k * CARD && at < scene.from + (k + 1) * CARD - (SCENES[i + 1] || k < scene.cards.length - 1 ? .12 : -99);
      card.classList.toggle("on", on); card.inert = !on;
    });
  });
  show($("stars"), SCENES[active].night || Boolean(next?.night && raw > 0));
  if (calm) return;
  $("stars").style.transform = "scale(1.16)";
  if (!raw) [ring, curtainLeft, curtainRight].forEach(el => show(el, false));
  if (near < 1) TRANSITIONS[0](raw, current.el, next.el);
  else if (next) {
    if (near === 2) { move($("lawn"), "none"); current.el.querySelector(".far").style.transform = "none"; }
    if (raw) TRANSITIONS[near](raw, current.el, next.el);
  }
}

/* ---------- Scroll: the scene follows the finger with a little weight ---------- */
let at = -1, wasWide = 0, wasTall = 0;
const measure = () => {
  vw = stage.clientWidth; vh = stage.clientHeight; unit = Math.max(vh, vw / 2) / 1200;
  $("track").style.height = `${(end + 1) * vh}px`;
  at = -1;
};
const resized = () => {
  // Phones change height when the address bar hides. Ignore that; react to real changes only.
  if (innerWidth === wasWide && Math.abs(innerHeight - wasTall) < 160) return;
  const progress = wasWide ? scrollY / ((end + 1) * vh) : 0;
  wasWide = innerWidth; wasTall = innerHeight;
  const inside = progress > 0 && progress < 1;
  measure();
  if (inside) scrollTo({ top: progress * (end + 1) * vh, behavior: "instant" }); // stay on the same scene after turning the phone
};
resized();
addEventListener("resize", resized);

const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
if (!calm && matchMedia("(hover: hover) and (pointer: fine)").matches)
  addEventListener("pointermove", e => { mouse.tx = e.clientX / innerWidth - .5; mouse.ty = e.clientY / innerHeight - .5; }, { passive: true });

let before = performance.now();
function frame(now) {
  const ms = Math.min(now - before, 60); before = now;
  requestAnimationFrame(frame);
  const target = Math.min(scrollY / vh, end);
  const covered = scrollY > (end + 1) * vh;
  stage.classList.toggle("rest", covered);
  if (covered && at === end) return; // hidden behind the paper: nothing to draw
  if (at !== target) {
    at = at < 0 || calm || Math.abs(target - at) < .0008 ? target : mix(at, target, 1 - Math.exp(-ms / 110));
    render(at);
  }
  if (Math.abs(mouse.tx - mouse.x) + Math.abs(mouse.ty - mouse.y) > .001) {
    mouse.x = mix(mouse.x, mouse.tx, .06); mouse.y = mix(mouse.y, mouse.ty, .06);
    stage.style.setProperty("--mx", mouse.x.toFixed(4)); stage.style.setProperty("--my", mouse.y.toFixed(4));
  }
  if (!calm) drawPetals(now / 1000, ms / 1000);
}

/* ---------- Petals by day, sparks by night ---------- */
const canvas = $("petals"), pen = canvas.getContext("2d");
const DAY = ["#e98a15", "#f4b63f", "#c2185b", "#f7d9c4"];
const speck = () => ({ x: Math.random(), y: Math.random(), size: 4 + Math.random() * 6, speed: .03 + Math.random() * .05, turn: Math.random() * 6.28, color: DAY[Math.floor(Math.random() * DAY.length)] });
let specks = [], cw = 0, ch = 0;
if (!calm) new ResizeObserver(() => {
  const density = Math.min(devicePixelRatio, 2); cw = canvas.clientWidth; ch = canvas.clientHeight;
  canvas.width = cw * density; canvas.height = ch * density; pen.setTransform(density, 0, 0, density, 0, 0);
  specks = Array.from({ length: Math.min(40, Math.round(14 + cw / 60)) }, (_, i) => specks[i] ?? speck());
}).observe(canvas);
function drawPetals(time, seconds) {
  const night = $("stars").classList.contains("shown");
  pen.clearRect(0, 0, cw, ch);
  for (const s of specks) {
    s.y += (night ? -1 : 1) * s.speed * seconds;
    if (s.y > 1.05) { s.y = -.05; s.x = Math.random(); }
    if (s.y < -.05) { s.y = 1.05; s.x = Math.random(); }
    const x = s.x * cw + Math.sin(time * .8 + s.turn) * 20, y = s.y * ch;
    pen.beginPath();
    if (night) {
      pen.globalAlpha = (.35 + .35 * Math.sin(time * 3 + s.turn)) * part(s.y, .1, .5); pen.fillStyle = "#ffcf7a"; pen.arc(x, y, s.size * .32, 0, 6.28);
    } else {
      pen.globalAlpha = .85; pen.fillStyle = s.color; pen.ellipse(x, y, s.size, s.size * (.2 + .4 * Math.abs(Math.sin(time + s.turn))), s.turn + time * .6, 0, 6.28);
    }
    pen.fill();
  }
}

/* ---------- Loading: the first two scenes, then the rest quietly ---------- */
const paint = async scene => {
  scene.el.innerHTML = scene.art();
  await Promise.allSettled([...scene.el.querySelectorAll("img")].map(img => img.decode()));
};
const wait = ms => new Promise(done => setTimeout(done, ms));
(async () => {
  const first = Promise.all([paint(SCENES[0]), paint(SCENES[1])]);
  await Promise.race([first, wait(12000)]); // never keep a guest waiting on a slow network
  $("load").classList.add("done");
  requestAnimationFrame(frame);
  await first;
  for (const scene of SCENES.slice(2)) { await paint(scene); at = -1; }
})();
}
