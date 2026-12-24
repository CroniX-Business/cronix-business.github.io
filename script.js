const root = document.documentElement;

// ---------- Language (HR text lives in the HTML, EN text here) ----------
const EN = {
  title: "Petar Ruškan | Software Engineer",
  description:
    "Petar Ruškan – software engineer. C, C++, C#, .NET, web and mobile apps.",

  skip: "Skip to content",
  home: "Home",
  navLabel: "Main navigation",
  navAbout: "About",
  navSkills: "Skills",
  navProjects: "Projects",
  navContact: "Contact",
  theme: "Toggle theme",

  heroLead:
    "I write C, C++ and C#. I’m most interested in systems programming, tooling and keeping legacy code alive – and I build web and mobile apps along the way.",
  heroCta: "View projects",
  factLangs: "main languages",
  photoLabel: "Photo",
  asciiSwitch: "ASCII view",

  aboutTitle: "<span>01</span> About me",
  aboutP1:
    "Software engineer from Croatia. My background is in computer science at the Faculty of Electrical Engineering, Computer Science and Information Technology in Osijek, where I worked on everything from C console apps to computer vision and mobile development.",
  aboutP2:
    "These days I mostly work in the C/C++/C# ecosystem and .NET – I enjoy tooling, systems work and cleaning up old code so it keeps running reliably.",
  timelineLabel: "Experience and education",
  tlJobMeta: "Work",
  tlJobDesc:
    "On-Site Supervision and Manufacturing Rolling Mill Software Development",
  tlInternMeta: "Internship · 2024",
  tlInternDesc:
    "REST API for restaurant orders in C#/.NET 8 with an Angular frontend.",
  tlEduMeta: "Education",
  tlEduTitle: "Computer Science · FERIT Osijek",
  tlEduDesc:
    "Faculty of Electrical Engineering, Computer Science and Information Technology.",

  skillsTitle: "<span>02</span> Skills",
  skLangs: "Languages",
  skBackend: "Backend &amp; data",
  skFrontend: "Frontend &amp; mobile",
  skTools: "Tools &amp; ML",

  projectsTitle: "<span>03</span> Projects",
  allRepos: "All repositories →",
  codeLink: "Code on GitHub →",
  pNextrip:
    "Travel planner that generates trips based on your preferences. Trips can be saved, edited and exported straight to Google Maps.",
  pOrdersMeta: "2024 · Internship · Backend",
  pOrders:
    'REST API for restaurants, categories, items, customers and orders. Input validation, DTO mapping, logging and unit tests. Comes with an <a href="https://github.com/CroniX-Business/Praksa-Danieli-Systec-Frontend" target="_blank" rel="noopener">Angular frontend</a>.',
  pTierbnbMeta: "2024 · Mobile",
  pTierbnb:
    "Android car rental app: sign-up and login, vehicle listings and details, reservations and a map view.",
  pGasMeta: "2024 · Machine learning · ★ 3",
  pGasTitle: "Gas Meter Reader",
  pGas: "A YOLOv8 model finds the dial in a photo of a gas meter and crops it, then PaddleOCR reads the digits. It’s all wrapped in a simple Streamlit web app.",
  pTodoTitle: "Todo Web App",
  pTodo:
    "Plan tasks up to 10 days ahead. Admins have full CRUD access and can set a daily task limit per user.",
  pPerfumeMeta: "Programming 2 · FERIT",
  pPerfumeTitle: "Perfume Store",
  pPerfume:
    "Console app for managing records: add, delete and edit entries, save them to a binary file, and search and sort by parameter.",

  contactTitle: "<span>04</span> Contact",
  contactText:
    "The easiest way to reach me is GitHub or LinkedIn. Feel free to browse the code or send me a message.",
};

const textNodes = [...document.querySelectorAll("[data-i18n]")];
const ariaNodes = [...document.querySelectorAll("[data-i18n-aria]")];
const metaDesc = document.querySelector('meta[name="description"]');
const langBtn = document.querySelector(".lang-toggle");

// Remember the original Croatian text so we can switch back
const HR = {
  title: document.title,
  description: metaDesc.content,
};
textNodes.forEach((el) => (HR["t:" + el.dataset.i18n] ??= el.innerHTML));
ariaNodes.forEach(
  (el) => (HR["a:" + el.dataset.i18nAria] ??= el.getAttribute("aria-label"))
);

function setLang(lang) {
  const en = lang === "en";
  root.lang = lang;
  document.title = en ? EN.title : HR.title;
  metaDesc.content = en ? EN.description : HR.description;

  textNodes.forEach((el) => {
    const key = el.dataset.i18n;
    el.innerHTML = en && EN[key] ? EN[key] : HR["t:" + key];
  });
  ariaNodes.forEach((el) => {
    const key = el.dataset.i18nAria;
    el.setAttribute("aria-label", en && EN[key] ? EN[key] : HR["a:" + key]);
  });

  updateRepoLabel();
  updateSince();

  // The button shows the language you can switch TO
  langBtn.textContent = en ? "HR" : "EN";
  langBtn.lang = en ? "hr" : "en";
  langBtn.setAttribute(
    "aria-label",
    en ? "Prebaci na hrvatski" : "Switch to English"
  );
}

function initialLang() {
  const param = new URLSearchParams(location.search).get("lang");
  if (param === "en" || param === "hr") return param;
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "hr") return saved;
  } catch (e) {}
  // Croatian (and neighbouring languages) get HR, everyone else gets EN
  return /^(hr|bs|sr|sh)\b/i.test(navigator.language || "") ? "hr" : "en";
}

// ---------- "2024 – present" with the number of years filled in ----------
const thisYear = new Date().getFullYear();

function updateSince() {
  const en = root.lang === "en";
  document.querySelectorAll("[data-since]").forEach((el) => {
    const start = parseInt(el.dataset.since, 10);
    const years = thisYear - start;
    let text = `${start} – ${en ? "present" : "danas"}`;
    if (years >= 1) text += ` · ${years} ${en ? (years === 1 ? "yr" : "yrs") : "god."}`;
    el.textContent = text;
  });
}

// ---------- Live GitHub project count ----------
const GITHUB_USER = "CroniX-Business";
// Not counted as projects: forks, the profile README repo and this site
const SKIP_REPOS = ["cronix-business", "cronix-business.github.io"];

const repoCount = document.getElementById("repo-count");
const repoLabel = document.getElementById("repo-label");

function updateRepoLabel() {
  const n = parseInt(repoCount.textContent, 10) || 0;
  if (root.lang === "en") {
    repoLabel.textContent = (n === 1 ? "project" : "projects") + " on GitHub";
    return;
  }
  // Croatian plural: 1 projekt, 2–4 projekta, 5+ projekata (11–14 too)
  const one = n % 10 === 1 && n % 100 !== 11;
  const few = n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14);
  repoLabel.textContent =
    (one ? "projekt" : few ? "projekta" : "projekata") + " na GitHubu";
}

function showRepoCount(n) {
  repoCount.textContent = n;
  updateRepoLabel();
}

// If GitHub is unreachable (e.g. rate limit: 60 requests/hour per visitor),
// fall back to the last count this browser saw, then to the number in the HTML.
try {
  const last = localStorage.getItem("repoCount");
  if (last) showRepoCount(last);
} catch (e) {}

fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&type=owner`)
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then((repos) => {
    const n = repos.filter(
      (r) => !r.fork && !SKIP_REPOS.includes(r.name.toLowerCase())
    ).length;
    showRepoCount(n);
    try {
      localStorage.setItem("repoCount", n);
    } catch (e) {}
  })
  .catch(() => {});

setLang(initialLang());

langBtn.addEventListener("click", () => {
  const next = root.lang === "en" ? "hr" : "en";
  setLang(next);
  try {
    localStorage.setItem("lang", next);
  } catch (e) {}
});

// ---------- Theme toggle (remembers the choice when storage is available) ----------
document.querySelector(".theme-toggle").addEventListener("click", () => {
  const current =
    root.dataset.theme ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch (e) {}
});

// Header border once the page is scrolled
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Fade sections in as they enter the viewport
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("visible"));
}

// Highlight the nav link for the section in view
const links = document.querySelectorAll(".nav a");
const sections = [...links].map((a) => document.querySelector(a.hash));
if ("IntersectionObserver" in window) {
  const navIo = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          links.forEach((a) =>
            a.classList.toggle("active", a.hash === "#" + e.target.id)
          );
        }
      }
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => s && navIo.observe(s));
}

// Footer year
document.getElementById("year").textContent = thisYear;

// ---------- Hero photo as green ASCII that scatters around the cursor ----------
(() => {
  const frame = document.querySelector(".photo-frame");
  if (!frame) return;
  const canvas = frame.querySelector(".photo-ascii");
  const toggle = frame.querySelector(".view-switch");
  const ctx = canvas.getContext("2d");
  const figure = frame.closest(".hero-photo");
  // Faded copy inside the offset outline, mirrored after every draw.
  const echo = figure.querySelector(".photo-echo .photo-ascii");
  const echoCtx = echo && echo.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  // Outline of the person, in the coordinates of the original 1086×1448 photo
  // (it is scaled to the grid, so any size of the same photo works).
  const IMG_W = 1086;
  const IMG_H = 1448;
  const BODY = [
    545, 255, 470, 275, 420, 310, 385, 360, 362, 420, 352, 490, 352, 560, 340,
    568, 330, 600, 334, 650, 352, 685, 385, 695, 412, 720, 412, 800, 395, 810,
    320, 850, 220, 890, 120, 945, 40, 1010, 0, 1070, 0, 1448, 1086, 1448, 1086,
    1060, 1040, 1000, 960, 940, 860, 880, 760, 830, 700, 800, 700, 720, 718,
    698, 750, 690, 768, 650, 770, 600, 760, 575, 742, 570, 742, 500, 740, 420,
    715, 350, 670, 295, 610, 262,
  ];

  // Precomputed brightness map of assets/photo.jpg: one byte per pixel
  // (0 = black, 255 = white), row by row, MAP_W × MAP_H.
  const LUMA_SRC = "assets/photo-luma.bin?v=20261224";
  const MAP_W = 180;
  const MAP_H = 240;

  const RAMP = " .:-=+*#%@";
  const BUCKETS = 14; // brightness levels, one fillStyle each
  const FULL_IMAGE = true; // true = whole photo as ASCII, false = only the person (BODY)
  const RADIUS = 6; // scatter circle, in character heights
  const PUSH = 1.1; // how far a character under the cursor flies, × radius
  const SPRING = 0.12; // pull toward its target position
  const FRICTION = 0.8; // lower = snappier, higher = more bounce

  const colors = Array.from({ length: BUCKETS }, (_, b) => {
    const t = b / (BUCKETS - 1);
    return `rgb(${Math.round(10 + t * 170)},${Math.round(
      110 + t * 145
    )},${Math.round(55 + t * 135)})`;
  });

  // Is a point (in photo coordinates) inside the BODY outline? Ray casting.
  function inBody(px, py) {
    let inside = false;
    for (let i = 0, j = BODY.length - 2; i < BODY.length; j = i, i += 2) {
      const xi = BODY[i];
      const yi = BODY[i + 1];
      const xj = BODY[j];
      const yj = BODY[j + 1];
      if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) {
        inside = !inside;
      }
    }
    return inside;
  }

  let luma; // brightness map, filled from LUMA_SRC
  let W, H, dpr, cw, ch, font, radius, push;
  let base, cells, cellX, cellY, rnd, ang;
  let offX, offY, velX, velY, glyph, bucket, order, counts;
  let mouse = null;
  let dirty = true;
  let running = false;
  let ascii = true;
  try {
    ascii = localStorage.getItem("heroView") !== "photo";
  } catch (e) {}

  function build() {
    const box = frame.getBoundingClientRect();
    if (!box.width || !box.height) return false;
    W = box.width;
    H = box.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    if (echo) {
      echo.width = canvas.width;
      echo.height = canvas.height;
    }

    ch = Math.max(6, H / 85);
    cw = ch * 0.6;
    const cols = Math.floor(W / cw);
    const rows = Math.floor(H / ch);
    const ox = (W - cols * cw) / 2;
    const oy = (H - rows * ch) / 2;
    font = `${ch.toFixed(2)}px "JetBrains Mono", ui-monospace, Consolas, monospace`;
    radius = RADIUS * ch;
    push = PUSH * radius;

    // Brightness of each character: the average of the map pixels under it.
    // (No canvas pixel reads, so Brave Shields and similar can't skew it.)
    const n = cols * rows;
    base = new Float32Array(n);
    const list = [];
    for (let r = 0; r < rows; r++) {
      const y0 = Math.floor((r * MAP_H) / rows);
      const y1 = Math.max(y0 + 1, Math.floor(((r + 1) * MAP_H) / rows));
      for (let c = 0; c < cols; c++) {
        if (!FULL_IMAGE && !inBody(((c + 0.5) * IMG_W) / cols, ((r + 0.5) * IMG_H) / rows)) {
          continue;
        }
        const x0 = Math.floor((c * MAP_W) / cols);
        const x1 = Math.max(x0 + 1, Math.floor(((c + 1) * MAP_W) / cols));
        let sum = 0;
        for (let y = y0; y < y1; y++) {
          for (let x = x0; x < x1; x++) sum += luma[y * MAP_W + x];
        }
        const i = r * cols + c;
        base[i] = sum / ((x1 - x0) * (y1 - y0) * 255);
        list.push(i);
      }
    }

    // Stretch contrast over the drawn characters, so the whole ramp is used.
    const vals = list.map((i) => base[i]).sort((a, b) => a - b);
    const lo = vals[Math.floor(vals.length * 0.02)] || 0;
    const hi = vals[Math.floor(vals.length * 0.98)] || 1;
    for (const i of list) {
      const v = Math.min(1, Math.max(0, (base[i] - lo) / (hi - lo || 1)));
      base[i] = Math.pow(v, 0.9);
    }

    const m = list.length;
    cells = Int32Array.from(list);
    cellX = new Float32Array(m);
    cellY = new Float32Array(m);
    rnd = new Float32Array(m);
    ang = new Float32Array(m);
    for (let k = 0; k < m; k++) {
      cellX[k] = ox + (cells[k] % cols) * cw;
      cellY[k] = oy + Math.floor(cells[k] / cols) * ch;
      // Each character gets its own push and a slight sideways drift,
      // so they scatter like loose particles instead of moving as one disc.
      rnd[k] = 0.45 + Math.random() * 1.1;
      ang[k] = (Math.random() - 0.5) * 1.1;
    }
    offX = new Float32Array(m);
    offY = new Float32Array(m);
    velX = new Float32Array(m);
    velY = new Float32Array(m);
    glyph = new Uint8Array(m);
    bucket = new Uint8Array(m);
    order = new Int32Array(m);
    counts = new Int32Array(BUCKETS + 1);
    dirty = true;
    return true;
  }

  // Move every character toward where the cursor pushes it, or back home.
  // Returns how much is still moving, so the loop can stop when calm.
  function step() {
    const m = cells.length;
    const r2 = radius * radius;
    const mx = mouse ? mouse.x - cw / 2 : 0;
    const my = mouse ? mouse.y - ch / 2 : 0;
    let motion = 0;
    for (let k = 0; k < m; k++) {
      let tx = 0;
      let ty = 0;
      if (mouse) {
        const dx = cellX[k] - mx;
        const dy = cellY[k] - my;
        const d2 = dx * dx + dy * dy;
        if (d2 < r2) {
          const d = Math.sqrt(d2) || 0.001;
          const f = 1 - d / radius;
          const amt = f * f * push * rnd[k];
          const c = Math.cos(ang[k]);
          const s = Math.sin(ang[k]);
          const ux = dx / d;
          const uy = dy / d;
          tx = (ux * c - uy * s) * amt;
          ty = (ux * s + uy * c) * amt;
        }
      }
      velX[k] = (velX[k] + (tx - offX[k]) * SPRING) * FRICTION;
      velY[k] = (velY[k] + (ty - offY[k]) * SPRING) * FRICTION;
      offX[k] += velX[k];
      offY[k] += velY[k];
      const v = Math.abs(velX[k]) + Math.abs(velY[k]);
      if (v > motion) motion = v;
    }
    return motion;
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.font = font;
    ctx.textBaseline = "top";

    const m = cells.length;
    const top = RAMP.length - 1;
    counts.fill(0);
    for (let k = 0; k < m; k++) {
      const l = base[cells[k]];
      const g = Math.round(l * top);
      glyph[k] = g < 1 ? 1 : g; // dark areas stay faintly visible
      // Scattered characters light up a little.
      const moved = Math.min(1, (Math.abs(offX[k]) + Math.abs(offY[k])) / push);
      let b = Math.floor((l * 0.8 + moved * 0.6) * BUCKETS);
      b = b < 0 ? 0 : b >= BUCKETS ? BUCKETS - 1 : b;
      bucket[k] = b;
      counts[b + 1]++;
    }
    for (let b = 0; b < BUCKETS; b++) counts[b + 1] += counts[b];
    for (let k = 0; k < m; k++) order[counts[bucket[k]]++] = k;

    let start = 0;
    for (let b = 0; b < BUCKETS; b++) {
      const end = counts[b];
      if (end > start) {
        ctx.fillStyle = colors[b];
        for (let j = start; j < end; j++) {
          const k = order[j];
          ctx.fillText(RAMP[glyph[k]], cellX[k] + offX[k], cellY[k] + offY[k]);
        }
      }
      start = end;
    }

    if (echoCtx) {
      echoCtx.clearRect(0, 0, echo.width, echo.height);
      echoCtx.drawImage(canvas, 0, 0);
    }
  }

  // The page starts in ASCII mode without a fade (see .hero-boot in style.css);
  // hand over to the normal classes once there is something to show.
  function endBoot() {
    document.documentElement.classList.remove("hero-boot");
  }

  function frameLoop() {
    const motion = step();
    if (dirty || motion >= 0.01) {
      dirty = false;
      draw();
      endBoot();
    }
    if (motion >= 0.01) requestAnimationFrame(frameLoop);
    else running = false;
  }

  function kick() {
    if (running || !cells) return;
    running = true;
    requestAnimationFrame(frameLoop);
  }

  function show(asAscii) {
    ascii = asAscii;
    figure.classList.toggle("ascii", ascii);
    toggle.setAttribute("aria-checked", String(ascii));
    mouse = null; // let scattered characters settle back home
    kick();
  }

  function track(e) {
    if (!ascii || still.matches) return;
    const r = canvas.getBoundingClientRect();
    mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
    kick();
  }
  function release() {
    mouse = null;
    kick();
  }

  function start() {
    try {
      if (!build()) return endBoot();
    } catch (e) {
      return endBoot(); // something went wrong: keep the plain photo
    }
    frame.classList.add("ready");
    figure.classList.add("ready");
    show(ascii);

    toggle.addEventListener("click", () => {
      show(!ascii);
      try {
        localStorage.setItem("heroView", ascii ? "ascii" : "photo");
      } catch (e) {}
    });
    frame.addEventListener("pointermove", track);
    frame.addEventListener("pointerdown", track);
    frame.addEventListener("pointerleave", release);
    frame.addEventListener("pointercancel", release); // touch turned into a scroll
    frame.addEventListener("pointerup", (e) => {
      if (e.pointerType !== "mouse") release(); // finger lifted
    });

    // Rebuild when the card changes size; redraw once the web font arrives.
    let timer;
    new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        try {
          if (build()) kick();
        } catch (e) {}
      }, 120);
    }).observe(frame);
    if (document.fonts) {
      document.fonts.ready.then(() => {
        dirty = true;
        kick();
      });
    }
  }

  // If the map can't be loaded (e.g. the page was opened from disk), the
  // card simply keeps the plain photo.
  fetch(LUMA_SRC)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
    .then((buf) => {
      if (buf.byteLength !== MAP_W * MAP_H) return endBoot();
      luma = new Uint8Array(buf);
      start();
    })
    .catch(endBoot);
})();
