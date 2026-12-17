/* =========================================================
   CONFIG: change these two values if your details change
   ========================================================= */
const EMAIL = "nithishpriya2004@gmail.com";
// Paste your LinkedIn profile URL here, e.g. "https://www.linkedin.com/in/your-handle/"
const LINKEDIN_URL = "";

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const isTouch = matchMedia("(hover: none)").matches;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- LinkedIn link ---------- */
(() => {
  const a = $("#linkedinLink");
  a.href = LINKEDIN_URL ||
    "https://www.linkedin.com/search/results/people/?keywords=" + encodeURIComponent("Nithishwar A P");
})();
$("#year").textContent = new Date().getFullYear();

/* ---------- Preloader ---------- */
(() => {
  const lines = [
    "import torch, langchain, fastapi",
    "loading weights: nithishwar_ap.ckpt",
    "building vector index (FAISS)",
    "warming up CNN layers",
    "<b>AI Engineer online ✓</b>",
  ];
  const log = $("#loaderLog"), bar = $("#loaderBar"), pct = $("#loaderPct");
  let p = 0, shown = 0;
  const tick = () => {
    p = Math.min(100, p + Math.random() * 9 + 3);
    const want = Math.floor((p / 100) * lines.length);
    while (shown < want) log.innerHTML += (shown ? "\n" : "") + "› " + lines[shown++];
    bar.style.width = p + "%";
    pct.textContent = Math.floor(p);
    if (p < 100) setTimeout(tick, 70);
    else setTimeout(() => {
      $("#loader").classList.add("done");
      document.body.classList.add("loaded");
      startHero();
    }, 350);
  };
  tick();
})();

/* ---------- Hero: split letters + typer ---------- */
$$(".split").forEach(el => {
  el.innerHTML = [...el.textContent].map((c, i) =>
    `<span class="ch" style="transition-delay:${i * 45}ms">${c === " " ? "&nbsp;" : c}</span>`).join("");
});
function fitName() {
  const h = $(".hero-name"), avail = h.clientWidth - 4;
  h.style.fontSize = "100px";
  const w = Math.max(...$$(".hero-name .line").map(l => l.scrollWidth));
  h.style.fontSize = Math.min(190, (100 * avail) / w) + "px";
}
fitName();
document.fonts && document.fonts.ready.then(fitName);
addEventListener("resize", fitName);
function startHero() {
  $$(".split").forEach((el, i) => setTimeout(() => el.classList.add("in"), i * 250));
  typer();
}
function typer() {
  const roles = [
    "Machine Learning Engineer",
    "Data Scientist",
    "Generative AI & RAG Builder",
    "FastAPI + AWS Deployer",
    "IEEE Published Author",
  ];
  const el = $("#typer");
  let r = 0, i = 0, del = false;
  const step = () => {
    const word = roles[r];
    el.textContent = word.slice(0, i);
    if (!del && i < word.length) { i++; setTimeout(step, 55); }
    else if (!del) { del = true; setTimeout(step, 1600); }
    else if (i > 0) { i--; setTimeout(step, 28); }
    else { del = false; r = (r + 1) % roles.length; setTimeout(step, 300); }
  };
  step();
}

/* ---------- Custom cursor ---------- */
if (!isTouch) {
  const dot = $("#cursorDot"), ring = $("#cursorRing");
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  addEventListener("mousemove", e => { document.body.classList.add("has-mouse"); mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`; });
  (function loop() {
    rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener("mouseover", e => {
    ring.classList.toggle("hover", !!e.target.closest("a,button,.proj,input,textarea,.layer-hud li"));
  });
}

/* ---------- Magnetic buttons ---------- */
if (!isTouch) $$("[data-magnetic]").forEach(el => {
  el.addEventListener("mousemove", e => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * 0.3}px,${y * 0.4}px)`;
  });
  el.addEventListener("mouseleave", () => (el.style.transform = ""));
});

/* ---------- 3D tilt ---------- */
if (!isTouch && !reduce) $$("[data-tilt]").forEach(el => {
  const max = el.classList.contains("proj") ? 10 : el.id === "portrait" ? 14 : 12;
  el.addEventListener("mouseenter", () => (el.style.transition = "transform .12s linear"));
  el.addEventListener("mousemove", e => {
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(1000px) rotateY(${(px - 0.5) * max * 2}deg) rotateX(${(0.5 - py) * max * 2}deg) scale(1.02)`;
    el.style.setProperty("--mx", px * 100 + "%");
    el.style.setProperty("--my", py * 100 + "%");
    el.style.setProperty("--hx", px * 100 + "%");
    el.style.setProperty("--hy", py * 100 + "%");
    const f = el.querySelector(".proj-face.front");
    if (f) { f.style.setProperty("--mx", px * 100 + "%"); f.style.setProperty("--my", py * 100 + "%"); }
  });
  el.addEventListener("mouseleave", () => {
    el.style.transition = "transform .7s cubic-bezier(.2,.8,.2,1)";
    el.style.transform = "";
  });
});
$$(".portrait .holo").forEach(h => {
  const p = h.closest(".portrait");
  p.addEventListener("mousemove", e => {
    const r = p.getBoundingClientRect();
    h.style.setProperty("--hx", ((e.clientX - r.left) / r.width) * 100 + "%");
    h.style.setProperty("--hy", ((e.clientY - r.top) / r.height) * 100 + "%");
  });
});

/* ---------- Project flip ---------- */
$$(".proj:not(.ieee)").forEach(p => {
  p.setAttribute("tabindex", "0");
  p.setAttribute("role", "button");
  const flip = () => p.classList.toggle("flipped");
  p.addEventListener("click", flip);
  p.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
});

/* ---------- Reveal + counters ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll("[data-count]").forEach(countUp);
    io.unobserve(en.target);
  });
}, { threshold: 0.15 });
$$(".reveal, .epochs").forEach(el => io.observe(el));
function countUp(el) {
  const end = +el.dataset.count, suf = el.dataset.suffix || "";
  const t0 = performance.now(), dur = 1600;
  const f = t => {
    const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
    el.textContent = Math.round(end * e) + suf;
    if (k < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}

/* ---------- Nav: scrolled state, active section, HUD, burger ---------- */
const nav = $(".nav"), links = $$(".nav-links a"), hudItems = $$(".layer-hud li");
const sections = ["hero", "about", "experience", "projects", "skills", "contact"].map(id => document.getElementById(id));
function onScroll() {
  nav.classList.toggle("scrolled", scrollY > 40);
  let cur = 0;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.45) cur = i; });
  hudItems.forEach((li, i) => { li.classList.toggle("active", i === cur); li.classList.toggle("passed", i < cur); });
  links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + sections[cur].id));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
hudItems.forEach(li => li.addEventListener("click", () => document.getElementById(li.dataset.target).scrollIntoView({ behavior: "smooth" })));
const burger = $("#burger"), navLinks = $("#navLinks");
burger.addEventListener("click", () => { burger.classList.toggle("open"); navLinks.classList.toggle("open"); });
links.forEach(a => a.addEventListener("click", () => { burger.classList.remove("open"); navLinks.classList.remove("open"); }));

/* ---------- Toast ---------- */
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- Copy email ---------- */
async function copyEmail() {
  try { await navigator.clipboard.writeText(EMAIL); }
  catch {
    const ta = document.createElement("textarea");
    ta.value = EMAIL; document.body.appendChild(ta); ta.select();
    document.execCommand("copy"); ta.remove();
  }
  toast("Copied " + EMAIL);
}
$("#copyMail").addEventListener("click", copyEmail);

/* ---------- Contact form → mail app (with Gmail web fallback) ---------- */
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#cName"), email = $("#cEmail"), subj = $("#cSubject"), msg = $("#cMsg"), out = $("#termOut");
  [name, email, msg].forEach(f => f.classList.remove("err"));
  const errs = [];
  if (!name.value.trim()) { errs.push("name is empty"); name.classList.add("err"); }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { errs.push("email is not valid"); email.classList.add("err"); }
  if (!msg.value.trim()) { errs.push("message is empty"); msg.classList.add("err"); }
  if (errs.length) { out.innerHTML = `<span class="e">ValueError: ${errs.join(", ")}</span>`; return; }

  const subject = subj.value.trim() || `Portfolio enquiry from ${name.value.trim()}`;
  const body = `${msg.value.trim()}\n\n--\n${name.value.trim()}\n${email.value.trim()}`;
  const q = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const mailto = `mailto:${EMAIL}?${q}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  out.innerHTML = `<span class="s">› opening your mail app with the message ready to send...</span>\n` +
    `› no mail app? <a href="${gmail}" target="_blank" rel="noopener" style="color:var(--a1)">send with Gmail in the browser</a> or <a href="#" id="termCopy" style="color:var(--a1)">copy my email</a>`;
  $("#termCopy").addEventListener("click", ev => { ev.preventDefault(); copyEmail(); });
  window.location.href = mailto;
});

/* ---------- Skill tag sphere (3D, draggable) ---------- */
(() => {
  const host = $("#tagSphere");
  const tags = ["Python", "TensorFlow", "Scikit-learn", "LangChain", "RAG", "Ollama", "FAISS", "ChromaDB", "FastAPI", "AWS",
    "SQL", "Base SAS", "Java", "CNN", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Streamlit", "Postman", "REST APIs",
    "LLMs", "Computer Vision", "NLP", "Neural Nets", "Embeddings", "DSA", "Classification"];
  const colors = ["#36f1cd", "#7b61ff", "#ff3d81", "#eef1ff"];
  const N = tags.length;
  const pts = tags.map((t, i) => {
    const phi = Math.acos(-1 + (2 * i + 1) / N), th = Math.sqrt(N * Math.PI) * phi;
    const s = document.createElement("span");
    s.textContent = t; s.style.color = colors[i % colors.length];
    host.appendChild(s);
    return { el: s, x: Math.cos(th) * Math.sin(phi), y: Math.sin(th) * Math.sin(phi), z: Math.cos(phi) };
  });
  let ax = 0.002, ay = 0.004, drag = false, lx = 0, ly = 0;
  host.addEventListener("pointerdown", e => { drag = true; lx = e.clientX; ly = e.clientY; host.setPointerCapture(e.pointerId); });
  host.addEventListener("pointermove", e => {
    if (!drag) return;
    ay = (e.clientX - lx) * 0.0025; ax = -(e.clientY - ly) * 0.0025;
    lx = e.clientX; ly = e.clientY;
  });
  host.addEventListener("pointerup", () => (drag = false));
  let visible = false;
  new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(host);
  (function loop() {
    if (visible) {
      const R = host.clientWidth * 0.4;
      if (!drag) { ax += (0.0015 - ax) * 0.02; ay += (0.004 - ay) * 0.02; }
      const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
      pts.forEach(p => {
        let y = p.y * cx - p.z * sx, z = p.y * sx + p.z * cx;
        let x = p.x * cy + z * sy; z = -p.x * sy + z * cy;
        p.x = x; p.y = y; p.z = z;
        const sc = 0.55 + (z + 1) * 0.25;
        p.el.style.transform = `translate(-50%,-50%) translate3d(${x * R}px,${y * R}px,0) scale(${sc})`;
        p.el.style.opacity = 0.25 + (z + 1) * 0.375;
        p.el.style.zIndex = Math.round((z + 1) * 100);
      });
    }
    requestAnimationFrame(loop);
  })();
})();

/* ---------- Project mini-visualizations (2D canvas) ---------- */
(() => {
  const A1 = "#36f1cd", A2 = "#7b61ff", A3 = "#ff3d81";
  const vis = {
    mri(c, t, w, h) {
      c.fillStyle = "rgba(5,6,10,.35)"; c.fillRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2;
      for (let k = 0; k < 7; k++) {
        c.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.08) {
          const r = (h * 0.38 - k * 9) * (1 + 0.06 * Math.sin(a * 5 + t * 0.001 + k) + 0.04 * Math.cos(a * 3));
          const x = cx + Math.cos(a) * r * 1.15, y = cy + Math.sin(a) * r;
          a ? c.lineTo(x, y) : c.moveTo(x, y);
        }
        c.strokeStyle = `rgba(238,241,255,${0.08 + k * 0.05})`; c.stroke();
      }
      const tx = cx + 30, ty = cy - 12, pr = 16 + 3 * Math.sin(t * 0.004);
      const g = c.createRadialGradient(tx, ty, 0, tx, ty, pr * 2);
      g.addColorStop(0, "rgba(255,61,129,.9)"); g.addColorStop(1, "rgba(255,61,129,0)");
      c.fillStyle = g; c.beginPath(); c.arc(tx, ty, pr * 2, 0, 7); c.fill();
      const sy = (t * 0.06) % h;
      c.fillStyle = "rgba(54,241,205,.5)"; c.fillRect(0, sy, w, 2);
      c.strokeStyle = A1; c.strokeRect(tx - 28, ty - 26, 56, 52);
      c.fillStyle = A1; c.font = "10px JetBrains Mono"; c.fillText("tumour: detected", tx - 28, ty - 31);
    },
    rag(c, t, w, h) {
      c.clearRect(0, 0, w, h);
      for (let i = 0; i < 3; i++) {
        const x = 20, y = 24 + i * 50;
        c.strokeStyle = "rgba(238,241,255,.4)"; c.strokeRect(x, y, 30, 38);
        for (let l = 0; l < 4; l++) { c.fillStyle = "rgba(238,241,255,.25)"; c.fillRect(x + 5, y + 7 + l * 7, 20, 2); }
      }
      const vx = w * 0.5;
      for (let i = 0; i < 24; i++) {
        const a = i * 2.39996, r = 8 + 3.2 * Math.sqrt(i) * 5;
        const x = vx + Math.cos(a + t * 0.0004) * r * 0.9, y = h / 2 + Math.sin(a + t * 0.0004) * r * 0.65;
        const hot = i % 7 === Math.floor(t / 600) % 7;
        c.fillStyle = hot ? A3 : A2; c.beginPath(); c.arc(x, y, hot ? 4 : 2.5, 0, 7); c.fill();
        if (hot) { c.strokeStyle = "rgba(255,61,129,.5)"; c.beginPath(); c.moveTo(x, y); c.lineTo(w - 40, h / 2); c.stroke(); }
      }
      const k = (t * 0.0006) % 1;
      c.fillStyle = A1; c.beginPath(); c.arc(55 + k * (vx - 80), h / 2 + Math.sin(k * 6) * 20, 3, 0, 7); c.fill();
      c.fillStyle = "rgba(54,241,205,.15)"; c.beginPath(); c.arc(w - 40, h / 2, 22, 0, 7); c.fill();
      c.strokeStyle = A1; c.stroke();
      c.fillStyle = A1; c.font = "10px JetBrains Mono"; c.fillText("LLM", w - 50, h / 2 + 4);
    },
    pulse(c, t, w, h) {
      c.clearRect(0, 0, w, h);
      const ecg = m => {
        m = ((m % 120) + 120) % 120;
        if (m > 50 && m < 56) return -(m - 50) * 7; if (m >= 56 && m < 62) return -42 + (m - 56) * 12;
        if (m >= 62 && m < 66) return 30 - (m - 62) * 7.5;
        if (m > 80 && m < 96) return -10 * Math.sin(((m - 80) / 16) * Math.PI); return 0;
      };
      const head = (t * 0.12) % w;
      c.lineWidth = 2;
      for (let x = 0; x < w; x += 1.5) {
        const age = (head - x + w) % w, a = Math.max(0, 1 - age / w);
        c.strokeStyle = `rgba(255,61,129,${a})`;
        c.beginPath(); c.moveTo(x, h / 2 + ecg(x)); c.lineTo(x + 1.5, h / 2 + ecg(x + 1.5)); c.stroke();
      }
      c.lineWidth = 1;
      c.fillStyle = A3; c.beginPath(); c.arc(head, h / 2 + ecg(head), 4, 0, 7); c.fill();
      c.strokeStyle = "rgba(238,241,255,.06)";
      for (let y = 0; y < h; y += 20) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      const lvl = ["LOW", "MID", "HIGH"][Math.floor(t / 2500) % 3];
      c.fillStyle = lvl === "HIGH" ? A3 : lvl === "MID" ? "#febc2e" : A1;
      c.font = "11px JetBrains Mono"; c.fillText("risk: " + lvl, w - 90, 23);
      c.fillStyle = "rgba(238,241,255,.5)"; c.fillText("BP · HR · glucose", 12, h - 12);
    },
    api(c, t, w, h) {
      c.clearRect(0, 0, w, h);
      const nodes = [[w * 0.14, h / 2, "client"], [w * 0.5, h / 2, "FastAPI"], [w * 0.86, h / 2, "model"]];
      c.strokeStyle = "rgba(238,241,255,.2)"; c.setLineDash([4, 4]);
      c.beginPath(); c.moveTo(nodes[0][0], h / 2); c.lineTo(nodes[2][0], h / 2); c.stroke(); c.setLineDash([]);
      nodes.forEach(([x, y, l], i) => {
        c.fillStyle = "rgba(11,13,22,1)"; c.strokeStyle = [A1, A2, A3][i];
        c.beginPath(); c.roundRect ? c.roundRect(x - 34, y - 20, 68, 40, 8) : c.rect(x - 34, y - 20, 68, 40); c.fill(); c.stroke();
        c.fillStyle = "#eef1ff"; c.font = "10px JetBrains Mono"; c.textAlign = "center"; c.fillText(l, x, y + 4);
      });
      for (let i = 0; i < 3; i++) {
        const k = ((t * 0.0005) + i / 3) % 1, fwd = k < 0.5, kk = fwd ? k * 2 : (1 - k) * 2;
        const x = nodes[0][0] + 34 + kk * (nodes[2][0] - nodes[0][0] - 68);
        c.fillStyle = fwd ? A1 : A3; c.beginPath(); c.arc(x, h / 2 + (fwd ? -8 : 8), 3.5, 0, 7); c.fill();
      }
      c.fillStyle = A1; c.textAlign = "left"; c.fillText("200 OK · AWS", 12, h - 12); c.textAlign = "start";
    },
    table(c, t, w, h) {
      c.clearRect(0, 0, w, h);
      const cols = 8, rows = 6, cw = (w - 30) / cols, rh = (h - 30) / rows;
      const done = Math.floor(t / 90) % (cols * rows + 15);
      for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
        const i = r * cols + q, x = 15 + q * cw, y = 15 + r * rh;
        const clean = i < done, bad = (i * 7) % 11 === 0;
        c.fillStyle = r === 0 ? "rgba(123,97,255,.5)" : clean ? "rgba(54,241,205,.22)" : bad ? "rgba(255,61,129,.35)" : "rgba(238,241,255,.06)";
        c.fillRect(x + 2, y + 2, cw - 4, rh - 4);
      }
      c.fillStyle = A1; c.font = "10px JetBrains Mono"; c.fillText("DATA adsl; SET raw; RUN;", 16, h - 4);
    },
  };
  $$("canvas[data-vis]").forEach(cv => {
    const ctx = cv.getContext("2d"), fn = vis[cv.dataset.vis];
    let on = false;
    const size = () => { const d = Math.min(devicePixelRatio, 2); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    size(); addEventListener("resize", size);
    new IntersectionObserver(([en]) => (on = en.isIntersecting)).observe(cv);
    const loop = t => { if (on) fn(ctx, t, cv.clientWidth, cv.clientHeight); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });
})();
