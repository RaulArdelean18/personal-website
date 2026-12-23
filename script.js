// ─────────────────────────────────────────────
//  Content — edit this object to update the site
// ─────────────────────────────────────────────
const data = {
  meta: {
    title: "Raul Ardelean",
    description: "CS student targeting Software Engineering and Machine Learning."
  },
  nav: [
    { label: "journey",  href: "#journey" },
    { label: "projects", href: "#projects" },
    { label: "stack",    href: "#stack" },
    { label: "contact",  href: "#contact" }
  ],
  hero: {
    name: ["Raul", "Ardelean"],
    // key / value lines printed by `status raul_a` (highlight: true → accent colour)
    about: [
      { key: "role",     value: "CS student @ Babeș-Bolyai, Cluj-Napoca" },
      { key: "focus",    value: "software engineering · machine learning" },
      { key: "also",     value: "problem setter · competitive programming tutor" },
      { key: "building", value: "GhostFleet — real-time ride dispatch", highlight: true }
    ],
    links: [
      { label: "say_hello()",  href: "mailto:raulardelean10@gmail.com", primary: true },
      { label: "open_cv.pdf",  href: "./Raul_Ardelean_CV.pdf" },
      { label: "github ↗",     href: "https://github.com/RaulArdelean18" },
      { label: "linkedin ↗",   href: "https://www.linkedin.com/in/raul-ardelean/" }
    ]
  },
  // tag: award | committee | tutor | national
  journey: [
    {
      years: "2025 — now",
      place: "Cluj-Napoca",
      title: "Babeș-Bolyai University",
      sub: "B.Sc. Computer Science",
      results: [
        { tag: "award",     text: "Honourable Mention — RCPC" },
        { tag: "award",     text: "11th in Cluj-Napoca & 61st globally — 41st Cloudflight Coding Contest (CCC)" },
        { tag: "committee", text: "Scientific Committee — Romanian National Olympiad in Informatics" },
        { tag: "committee", text: "Scientific Committee — International Informatics Olympiad in Teams (IIOT)" },
        { tag: "committee", text: "Scientific Committee — Grigore Moisil Inter-County Mathematics and Informatics Contest" },
        { tag: "tutor",     text: "Competitive Programming Tutor — Nouă Ne Pasă Foundation, Hai la Olimpiadă! · Cluj-Napoca" },
        { tag: "tutor",     text: "Competitive Programming Tutor — Centrul de Excelență Maramureș · Baia Mare" }
      ]
    },
    {
      years: "2021 — 2025",
      place: "Baia Mare",
      title: "Vasile Lucaciu National High School",
      sub: "Mathematics & Computer Science",
      results: [
        { tag: "national", text: "Qualified twice for the National Olympiad in Informatics" },
        { tag: "national", text: "National stage — AcadNet Software Interoperability" },
        { tag: "award",    text: "Honourable Mention — Grigore Moisil Inter-County Mathematics and Informatics Contest" }
      ]
    }
  ],
  // visual: "map" (route illustration) | "polen" (animated terminal) | "bookstack" (screenshot)
  // demo: optional second button, shown before cta
  projects: [
    {
      visual: "bookstack",
      title: "Bookstack",
      date: "2026.12",
      desc: "Two customers want the last copy of a book at the same moment. Who gets it? An online bookstore over a real catalog from Open Library, from search and filters to cart and checkout, where the last copy is only ever sold once.",
      points: [
        "stock and order saved in one transaction",
        "keyset pagination for deep pages",
        "REST and GraphQL APIs"
      ],
      stack: ["TypeScript", "Next.js", "PostgreSQL", "GraphQL", "Drizzle ORM", "Playwright"],
      demo: { label: "live demo ↗", href: "https://bookstack.raulardelean.com/" },
      cta: { label: "code on GitHub ↗", href: "https://github.com/RaulArdelean18/bookstack" }
    },
    {
      visual: "map",
      title: "GhostFleet",
      date: "2026.08",
      desc: "What happens when thousands of people in Cluj ask for a ride at the same moment? A dispatch simulator on the city's real road network: finding nearby idle cars, routing them fast, and matching the whole fleet at once instead of one rider at a time.",
      points: [
        "routing with A* and landmarks",
        "spatial grid for nearest idle cars",
        "fleet-wide matching as a min-cost flow"
      ],
      stack: ["C++17", "Python", "FastAPI", "WebSocket", "MapLibre GL JS", "MySQL"],
      cta: { label: "benchmarks on GitHub ↗", href: "https://github.com/RaulArdelean18/ghostfleet" }
    },
    {
      visual: "polen",
      title: "Polen",
      date: "ONI 2026 · 9th grade",
      desc: "An official problem I set for the Romanian National Olympiad in Informatics. Flowers bloom on a grid and spread pollen towards the diagonals, and contestants work out how much lands on every cell. I built the full contest package around it.",
      points: [],
      stack: ["C++", "Bash automation", "test generation", "validators", "problem design"],
      cta: { label: "solution on GitHub ↗", href: "https://github.com/RaulArdelean18/ONI" }
    }
  ],
  stack: [
    "C/C++", "Python", "Java", "SQL", "PostgreSQL", "Redis", "FastAPI", "Git",
    "Algorithms", "Data Structures", "Complexity Analysis", "Graph Theory"
  ],
  contact: [
    { key: "email",     label: "raulardelean10@gmail.com", href: "mailto:raulardelean10@gmail.com", highlight: true },
    { key: "github",    label: "RaulArdelean18 ↗",         href: "https://github.com/RaulArdelean18" },
    { key: "linkedin",  label: "raul-ardelean ↗",          href: "https://www.linkedin.com/in/raul-ardelean/" },
    { key: "instagram", label: "_raul_ardelean ↗",         href: "https://www.instagram.com/_raul_ardelean/" }
  ]
};

// ─────────────────────────────────────────────
//  Helpers
// ─────────────────────────────────────────────
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v) => Math.min(1, Math.max(0, v));
const pad = (n) => String(n).padStart(2, "0");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const ext = (href) => /^https?:\/\//.test(href) || href.endsWith(".pdf") ? ' target="_blank" rel="noreferrer"' : "";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ─────────────────────────────────────────────
//  Render
// ─────────────────────────────────────────────
document.title = data.meta.title;

$("#site-nav").innerHTML = data.nav.map(({ label, href }) => `<a href="${href}">${label}</a>`).join("");

$("#hero-name").innerHTML = data.hero.name.map(esc).join("<br>");
$("#about-list").innerHTML = data.hero.about
  .map(({ key, value, highlight }) => `<div><dt>${esc(key)}</dt><dd${highlight ? ' class="hl"' : ""}>${esc(value)}</dd></div>`)
  .join("");
// Ubuntu-style "Last login" line, stamped with the visitor's own time
(() => {
  const d = new Date();
  const day = d.toLocaleDateString("en-US", { weekday: "short" });
  const mon = d.toLocaleDateString("en-US", { month: "short" });
  const time = [d.getHours(), d.getMinutes(), d.getSeconds()].map(pad).join(":");
  $("#about-login").textContent = `Last login: ${day} ${mon} ${String(d.getDate()).padStart(2, " ")} ${time} ${d.getFullYear()}`;
})();

// type the command like a real shell, then print its output line by line,
// then a fresh prompt with the cursor waiting
(async () => {
  if (reducedMotion) return;
  const about = $(".about"), cmdEl = $("#about-cmd"), cmd = cmdEl.dataset.cmd, rows = $$("#about-list div"), next = $(".about-next");
  about.classList.add("typing");
  cmdEl.textContent = "";
  await new Promise((r) => setTimeout(r, 500));
  for (const ch of cmd) { cmdEl.textContent += ch; await new Promise((r) => setTimeout(r, 55 + Math.random() * 60)); }
  await new Promise((r) => setTimeout(r, 250));
  about.classList.remove("typing");
  [...rows, next].forEach((row, i) => { row.style.opacity = "0"; setTimeout(() => { row.style.opacity = ""; }, 90 * (i + 1) + (row === next ? 200 : 0)); });
})();

// ── Interactive prompt: the last hero prompt accepts a few commands ──
(() => {
  const input = $("#shell-input"), typed = $("#shell-typed"), hint = $("#shell-hint"), out = $("#shell-out");
  const livePath = $(".about-next .ps-path");
  const cvHref = "./Raul_Ardelean_CV.pdf";
  const dirs = ["journey", "projects", "stack", "contact"];
  let cwd = "~";
  const history = [];
  let hIdx = 0;

  const prompt = (path) =>
    `<span class="ps-user">raul_a@ubb</span><span class="ps-sep">:</span><span class="ps-path">${path}</span><span class="ps-sep">$</span> `;
  const print = (cmd, html) => {
    out.insertAdjacentHTML("beforeend", `<div>${prompt(cwd)}${esc(cmd)}</div>${html ? `<div class="out">${html}</div>` : ""}`);
  };
  const setCwd = (path) => { cwd = path; livePath.textContent = path; };

  const cd = (arg = "") => {
    const target = arg.replace(/^\.\//, "").replace(/\/+$/, "").replace(/^~\//, "").replace(/^\.\.\/(?=.)/, "");
    if (target === "" || target === "~" || target === ".." || target === "/") {
      setCwd("~");
      goTo = $("#home");
      return null;
    }
    if (target === ".") return null;
    if (!dirs.includes(target)) return `<span class="err">bash: cd: ${esc(arg)}: No such file or directory</span>`;
    setCwd(`~/${target}`);
    goTo = $(`#${target}`);
    return null;
  };
  let goTo = null;

  const commands = {
    help: () => 'available: <span class="ok">cd</span> &lt;journey|projects|stack|contact&gt;  <span class="ok">open_cv.pdf</span>  ls  pwd  whoami  clear',
    ls: () => cwd === "~" ? "open_cv.pdf  journey/  projects/  stack/  contact/" : "..",
    pwd: () => cwd.replace("~", "/home/raul_a"),
    whoami: () => "raul_a",
    "open_cv.pdf": () => { window.open(cvHref, "_blank", "noopener"); return '<span class="ok">opening Raul_Ardelean_CV.pdf ↗</span>'; }
  };
  const aliases = { "./open_cv.pdf": "open_cv.pdf", "open cv": "open_cv.pdf", cv: "open_cv.pdf", "xdg-open open_cv.pdf": "open_cv.pdf" };

  const setValue = (v) => { input.value = v; typed.textContent = v; hint.classList.toggle("hidden", v.length > 0); };

  input.addEventListener("input", () => setValue(input.value));
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      if (!history.length) return;
      e.preventDefault();
      hIdx = Math.max(0, Math.min(history.length, hIdx + (e.key === "ArrowUp" ? -1 : 1)));
      setValue(history[hIdx] || "");
      return;
    }
    if (e.key === "Tab") {
      // complete "cd <dir>" and command names
      const v = input.value;
      const m = v.match(/^cd\s+(\S*)$/);
      const pool = m ? dirs.map((d) => `cd ${d}`) : [...Object.keys(commands), "cd ", "clear"];
      const hits = pool.filter((c) => c.startsWith(v));
      if (v && hits.length === 1) { e.preventDefault(); setValue(hits[0]); }
      else if (v && hits.length > 1) { e.preventDefault(); print(v, hits.map((h) => h.replace(/^cd /, "")).join("  ")); }
      return;
    }
    if (e.key !== "Enter") return;
    const raw = input.value.trim();
    setValue("");
    hint.classList.add("hidden");
    if (raw) { history.push(raw); }
    hIdx = history.length;
    if (!raw) { print("", ""); return; }
    if (raw === "clear") { out.innerHTML = ""; return; }
    const [name, ...rest] = raw.split(/\s+/);
    if (name === "cd") {
      // print with the old path (like bash), then switch
      const before = cwd;
      const res = cd(rest.join(" "));
      const after = cwd;
      cwd = before;
      print(raw, res);
      setCwd(after);
      if (goTo) {
        // drop focus first, otherwise the browser keeps the input in view and cancels the scroll
        const el = goTo;
        goTo = null;
        input.blur();
        requestAnimationFrame(() => el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" }));
      }
      return;
    }
    const run = commands[aliases[raw] || raw];
    print(raw, run ? run() : `<span class="err">bash: ${esc(name)}: command not found</span> — try <span class="ok">help</span>`);
  });
  input.addEventListener("focus", () => hint.classList.add("hidden"));
  input.addEventListener("blur", () => hint.classList.toggle("hidden", input.value.length > 0 || out.innerHTML !== ""));
})();

$("#hero-links").innerHTML = data.hero.links
  .map(({ label, href, primary }) => `<a${primary ? ' class="primary"' : ""} href="${href}"${ext(href)}>${esc(label)}</a>`)
  .join("");

$("#timeline").insertAdjacentHTML("beforeend", data.journey.map(({ years, place, title, sub, results }) => `
  <div class="school">
    <div class="school-meta"><span>${esc(years)} · ${esc(place)}</span><b>${results.length} entries</b></div>
    <h3>${esc(title)}</h3>
    <p class="school-sub">${esc(sub)}</p>
    ${results.map(({ tag, text }) => `
      <div class="result slide"><span class="tag tag-${tag}">${tag.toUpperCase()}</span><span>${esc(text)}</span></div>`).join("")}
  </div>`).join(""));

const mapSvg = `
  <svg class="map" viewBox="0 0 560 190" role="img" aria-label="Illustration of a route drawn across a road graph">
    <g stroke="#1f252d" stroke-width="1" fill="none">
      <path d="M0 45 L560 72 M0 115 L560 100 M0 168 L560 152 M60 0 L90 190 M180 0 L160 190 M300 0 L320 190 M420 0 L400 190 M510 0 L530 190 M90 115 L180 45 M320 100 L420 160"/>
    </g>
    <path class="map-route" d="M82 168 L90 115 L172 108 L180 45 L310 63 L320 100 L410 157" fill="none" stroke="#f5a524" stroke-width="2.5"/>
    <g fill="#4a5563">
      <circle cx="130" cy="47" r="3"/><circle cx="240" cy="105" r="3"/><circle cx="350" cy="155" r="3"/>
      <circle cx="470" cy="88" r="3"/><circle cx="520" cy="130" r="3"/><circle cx="40" cy="78" r="3"/><circle cx="270" cy="22" r="3"/>
    </g>
    <circle cx="82" cy="168" r="6" fill="#f5a524"/>
    <circle cx="410" cy="157" r="6" fill="none" stroke="#f5a524" stroke-width="2"/>
    <text x="14" y="22" fill="#6b7480" font-family="JetBrains Mono, monospace" font-size="11">cluj-napoca.osm</text>
  </svg>`;

const polenTerm = `
  <div class="term" id="polen-term" role="img" aria-label="Terminal compiling and running the Polen solution on a sample, then the judge accepting it">
    <div class="term-line term-dim">$ g++ -O2 -std=c++17 polen.cpp -o polen</div>
    <div class="term-line"><span class="term-dim">$</span> ./polen &lt; sample.in</div>
    <div class="term-line term-dim indent">bloom A · v=2 · signals NE SE</div>
    <div class="term-line term-dim indent">bloom B · v=3 · signals NW SW SE</div>
    <div class="term-line">
      <div class="grid-out" id="polen-grid"></div>
      <div class="grid-legend">
        <span><i style="background:#2f6f8f"></i>A</span>
        <span><i style="background:#a86b10"></i>B</span>
        <span><i style="background:#f5a524;outline:1px solid #fff"></i>overlap A+B</span>
      </div>
    </div>
    <div class="term-line" style="margin-top:8px"><span class="term-dim">$</span> ./judge --all</div>
    <div class="term-line term-tests indent" id="polen-tests"></div>
    <div class="term-line"><span class="term-badge">ACCEPTED</span> <span class="term-score">100 / 100</span> <span class="term-dim">·</span> <span class="term-cx">O(N·M + Q)</span></div>
  </div>`;

const bookstackShot = `
  <picture>
    <source media="(max-width: 760px)" srcset="./assets/bookstack-mobile.webp" width="990" height="930">
    <img class="shot" src="./assets/bookstack.webp" width="1800" height="865" alt="Bookstack home page: search bar, sorting and a grid of books with covers and prices">
  </picture>`;

const visuals = { map: mapSvg, polen: polenTerm, bookstack: bookstackShot };

$("#projects-list").innerHTML = data.projects.map(({ visual, title, date, desc, points, stack, demo, cta }) => `
  <article class="project reveal"${visual === "polen" ? ' id="polen"' : ""}>
    <div class="project-visual">${visuals[visual]}</div>
    <div class="project-body">
      <div class="project-head"><h3>${esc(title)}</h3><span class="project-date">${esc(date)}</span></div>
      <p class="project-desc">${esc(desc)}</p>
      ${points.length ? `<ul class="project-points">${points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
      <div class="project-foot">
        <div>${stack.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>
        <div class="cta-group">${[demo, cta].filter(Boolean).map((l) => `<a class="cta" href="${l.href}"${ext(l.href)}>${esc(l.label)}</a>`).join("")}</div>
      </div>
    </div>
  </article>`).join("");

$("#stack-list").innerHTML = `
  <p class="skill-cmd"><span>$</span> ls skills/</p>
  <div class="skill-ls">${data.stack.map((s) => `<span class="skill slide">${esc(s)}</span>`).join("")}</div>`;

$("#contact-list").innerHTML = data.contact
  .map(({ key, label, href, highlight }) =>
    `<div class="row slide"><span>${esc(key)}</span><a${highlight ? ' class="hl"' : ""} href="${href}"${ext(href)}>${esc(label)}</a></div>`)
  .join("");

$("#footer-copy").textContent = `© ${new Date().getFullYear()} ${data.hero.name.join(" ")}`;

// ─────────────────────────────────────────────
//  Header: mobile menu + theme toggle
// ─────────────────────────────────────────────
const header = $("#site-header");
const menuToggle = $("#menu-toggle");
const closeMenu = () => {
  header.classList.remove("nav-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
};
menuToggle.addEventListener("click", () => {
  const open = header.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
});
$("#site-nav").addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });
document.addEventListener("click", (e) => { if (!header.contains(e.target)) closeMenu(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

const themeToggle = $("#theme-toggle");
const isLight = () => document.documentElement.getAttribute("data-theme") === "light";
const setTheme = (theme) => {
  if (theme === "light") document.documentElement.setAttribute("data-theme", "light");
  else document.documentElement.removeAttribute("data-theme");
  try { localStorage.setItem("theme", theme); } catch (e) {}
  themeToggle.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
  onScroll();
};
themeToggle.addEventListener("click", () => setTheme(isLight() ? "dark" : "light"));
themeToggle.setAttribute("aria-label", isLight() ? "Switch to dark theme" : "Switch to light theme");

// ─────────────────────────────────────────────
//  Reveal on scroll
// ─────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); revealObserver.unobserve(e.target); }
}), { threshold: 0.2 });
$$(".reveal, .talk").forEach((el) => revealObserver.observe(el));

const slideObserver = new IntersectionObserver((entries) => {
  let k = 0;
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.style.transitionDelay = `${k++ * 70}ms`;
      e.target.classList.add("in");
      slideObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.6 });
$$(".slide").forEach((el) => slideObserver.observe(el));
let pendingReveal = $$(".reveal, .slide, .talk");

// ─────────────────────────────────────────────
//  Polen terminal
//  Bloom = up to 4 triangular signals (NE, NW, SE, SW) of radius K.
//  A cell gets value × (number of the bloom's triangles covering it).
// ─────────────────────────────────────────────
const N = 11, K = 3, TESTS = 40;
const tri = {
  NE: (i, j, c, r) => i <= c && j >= r && (c - i) + (j - r) <= K,
  NW: (i, j, c, r) => i <= c && j <= r && (c - i) + (r - j) <= K,
  SE: (i, j, c, r) => i >= c && j >= r && (i - c) + (j - r) <= K,
  SW: (i, j, c, r) => i >= c && j <= r && (i - c) + (r - j) <= K
};
const bloomA = { c: 4, r: 6, v: 2, s: ["NE", "SE"] };
const bloomB = { c: 6, r: 4, v: 3, s: ["NW", "SW", "SE"] };
const cover = (b, i, j) => b.s.filter((s) => tri[s](i, j, b.c, b.r)).length;

const grid = $("#polen-grid");
const cells = [];
for (let i = 0; i < N; i++) {
  for (let j = 0; j < N; j++) {
    const a = cover(bloomA, i, j), b = cover(bloomB, i, j);
    const el = document.createElement("span");
    el.textContent = "·";
    grid.appendChild(el);
    cells.push({ el, i, a, b, val: a * bloomA.v + b * bloomB.v });
  }
}
const cellLook = ({ a, b }) => {
  if (a && b) return ["#f5a524", "#1a1206", "1px solid #fff"];
  if (a) return a > 1 ? ["#3f93bd", "#06141b", ""] : ["#1f4d63", "#bfe3f5", ""];
  if (b) return b > 1 ? ["#c47f12", "#1a1206", ""] : ["#5a3d10", "#f3d9a8", ""];
  return ["#11141a", "#2a2f38", ""];
};
const paintRow = (i) => cells.filter((c) => c.i === i).forEach((c) => {
  const [bg, fg, outline] = cellLook(c);
  c.el.style.background = bg;
  c.el.style.color = fg;
  c.el.style.outline = outline;
  c.el.textContent = c.val || "·";
});
const paintTests = (n) => {
  $("#polen-tests").innerHTML = '<span class="ok">✓</span>'.repeat(n) + '<span class="todo">·</span>'.repeat(TESTS - n) + ` <span class="term-dim">${n}/${TESTS}</span>`;
};
paintTests(0);

const termLines = $$("#polen-term .term-line");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function runPolen() {
  if (reducedMotion) {
    termLines.forEach((l) => l.classList.add("on"));
    for (let i = 0; i < N; i++) paintRow(i);
    paintTests(TESTS);
    return;
  }
  for (let k = 0; k < 4; k++) { termLines[k].classList.add("on"); await wait(380); }
  termLines[4].classList.add("on");
  for (let i = 0; i < N; i++) { paintRow(i); await wait(90); }
  await wait(400); termLines[5].classList.add("on");
  await wait(300); termLines[6].classList.add("on");
  for (let n = 0; n <= TESTS; n++) { paintTests(n); await wait(35); }
  await wait(250); termLines[7].classList.add("on");
}
let polenStarted = false;
const polenObserver = new IntersectionObserver((entries) => {
  if (!polenStarted && entries.some((e) => e.isIntersecting)) { polenStarted = true; polenObserver.disconnect(); runPolen(); }
}, { threshold: 0.45 });
polenObserver.observe($("#polen"));

// ─────────────────────────────────────────────
//  Scroll effects + comet rail
// ─────────────────────────────────────────────
const nameEl = $("#hero-name");
const crumb = $("#crumb");
const sections = $$("section[data-section]");
const navLinks = $$("#site-nav a");
const ghosts = $$(".ghost");
const timeline = $("#timeline");
const timelineFill = $("#timeline-fill");
const rail = $("#rail"), trail = $("#rail-trail"), head = $("#rail-head"), pct = $("#rail-pct");

// background darkens (dark) / warms (light) a little in each section
const BG = {
  dark: [[13, 13, 12], [10, 12, 16], [8, 10, 18], [6, 8, 15], [5, 6, 12]],
  light: [[244, 241, 234], [241, 238, 230], [238, 234, 225], [235, 231, 221], [232, 228, 217]]
};

// comet: the trail always sits behind the motion and grows with scroll speed
const comet = { dir: 1, len: 0, speed: 0, p: 0, raf: 0 };
let lastY = window.scrollY;

function cometTick() {
  comet.raf = 0;
  const H = rail.clientHeight, top = comet.p * H;
  const target = reducedMotion ? 0 : Math.min(H * 0.3, 18 + comet.speed * 5);
  comet.len += (target - comet.len) * 0.18;
  comet.speed *= 0.9;
  const room = comet.dir > 0 ? top : H - top;
  const len = Math.max(0, Math.min(comet.len, room));
  const rgb = getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").trim();
  trail.style.height = `${len}px`;
  trail.style.top = `${comet.dir > 0 ? top - len : top}px`;
  trail.style.background = `linear-gradient(to ${comet.dir > 0 ? "bottom" : "top"}, rgba(${rgb},0), rgba(${rgb},.25) 40%, rgb(${rgb}))`;
  head.style.top = `${top}px`;
  pct.style.top = `${top}px`;
  if (comet.speed > 0.05 || Math.abs(target - comet.len) > 0.5) comet.raf = requestAnimationFrame(cometTick);
}

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? clamp(y / max) : 0;
  const vh = window.innerHeight;

  // comet rail
  const dy = y - lastY;
  if (dy) {
    if (Math.sign(dy) !== comet.dir) { comet.dir = Math.sign(dy); comet.len = 0; }
    comet.speed = Math.abs(dy);
  }
  lastY = y;
  comet.p = p;
  pct.textContent = pad(Math.round(p * 100));
  if (!comet.raf) comet.raf = requestAnimationFrame(cometTick);

  // hero name shrinks as you leave the top
  if (!reducedMotion) {
    nameEl.style.transform = `scale(${Math.max(0.5, 1 - y / 900)})`;
    nameEl.style.opacity = Math.max(0.1, 1 - y / 700);
  }

  // header + current section
  header.classList.toggle("scrolled", y > vh * 0.55);
  let current = "";
  sections.forEach((s) => { if (s.getBoundingClientRect().top < vh * 0.4) current = s.dataset.section; });
  crumb.textContent = `/ ~${current}`;
  navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));

  // background shift
  const stops = BG[isLight() ? "light" : "dark"];
  const seg = p * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(seg)), t = seg - i;
  document.body.style.backgroundColor = `rgb(${stops[i].map((v, k) => Math.round(v + (stops[i + 1][k] - v) * t)).join(",")})`;

  // parallax section numbers
  if (!reducedMotion) {
    ghosts.forEach((g) => { g.style.transform = `translateY(${-g.parentElement.getBoundingClientRect().top * 0.25}px)`; });
  }

  // fallback: anything jumped past (nav click, fast scroll) is revealed too
  if (pendingReveal.length) {
    pendingReveal = pendingReveal.filter((el) => {
      if (el.classList.contains("in")) return false;
      if (el.getBoundingClientRect().top < vh) { el.classList.add("in"); return false; }
      return true;
    });
  }
  if (!polenStarted && $("#polen").getBoundingClientRect().top < vh * 0.5) { polenStarted = true; polenObserver.disconnect(); runPolen(); }

  // journey line draws itself
  const r = timeline.getBoundingClientRect();
  timelineFill.style.height = `${clamp((vh * 0.7 - r.top) / r.height) * 100}%`;
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();
