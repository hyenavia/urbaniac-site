/* ============================================================
   Urbaniac — motion layer
   Bergantung pada script.js (STAGES + renderStage sudah global).
   Semua efek transform/opacity, semuanya hormat prefers-reduced-motion.
   ============================================================ */
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  root.classList.add("js-motion");

  /* ---------- 1. scroll progress ---------- */
  const bar = document.createElement("div");
  bar.id = "scroll-progress";
  document.body.appendChild(bar);
  let rafBar = 0;
  const paintBar = () => {
    rafBar = 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
  };
  addEventListener("scroll", () => { if (!rafBar) rafBar = requestAnimationFrame(paintBar); }, { passive: true });
  addEventListener("resize", paintBar, { passive: true });
  paintBar();

  /* ---------- 2. reveal on scroll (hero tidak ikut, biar LCP stabil) ---------- */
  const selectors = [
    ".spec-item",
    ".section-head",
    ".stage-showcase",
    ".showcase-split",
    ".systems-grid > *",
    ".embeds-grid > *",
    ".steps > *",
    ".closing-row"
  ];
  const targets = [];
  for (const sel of selectors) {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add("reveal");
      el.style.setProperty("--reveal-delay", `${Math.min(i, 5) * 70}ms`);
      targets.push(el);
    });
  }

  if (reduce.matches || !("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    targets.forEach(el => io.observe(el));
  }

  /* ---------- 3. level simulator ---------- */
  const input = document.getElementById("levelSim");
  const out = document.getElementById("levelSimOut");
  const rail = document.getElementById("stageRailFill");

  if (input && out && typeof renderStage === "function") {
    const caps = [[10, "kampung"], [20, "desa"], [30, "kota_kecil"], [40, "kota_dagang"], [50, "metropolis"]];
    const paint = () => {
      const lv = Number(input.value);
      const [, key] = caps.find(([cap]) => lv <= cap) || caps[caps.length - 1];
      const stage = STAGES[key];
      renderStage(key, false);
      if (rail) rail.style.transform = `scaleX(${lv / 50})`;
      out.textContent = `Lv ${lv} · ${stage.name} · ${stage.modifier.replace("Modifier: ", "")}`;
      input.setAttribute("aria-valuetext", `Level ${lv}, ${stage.name} era`);
    };
    input.addEventListener("input", paint);
    paint();
  }

  /* ---------- 4. ticker ledger (hanya saat section terlihat) ---------- */
  const preview = document.getElementById("preview");
  const SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
  let previewVisible = false;

  if (preview && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => { previewVisible = e.isIntersecting; }, { threshold: 0.15 })
      .observe(preview);
  }

  const drift = (text) => {
    const m = text.match(/^(\d+)(\.(\d+))?\s*(.*)$/);
    if (!m) return null;
    const dec = m[3] ? m[3].length : 0;
    const base = parseFloat(m[1] + (m[3] ? "." + m[3] : ""));
    const next = Math.max(0.1, base * (1 + (Math.random() - 0.5) * 0.04));
    return { value: next.toFixed(dec), suffix: m[4] };
  };

  const tick = () => {
    if (!previewVisible || document.hidden) return;

    const pill = document.getElementById("previewPill");
    if (pill) {
      const d = pill.textContent.match(/Day (\d+) · (\w+)/);
      if (d) {
        let day = Number(d[1]) + 1;
        let season = d[2];
        if (day > 30) {
          day = 1;
          season = SEASONS[(SEASONS.indexOf(season) + 1) % SEASONS.length];
        }
        pill.textContent = `Day ${day} · ${season}`;
      }
    }

    document.querySelectorAll("#previewRows .market-row .mono").forEach(span => {
      const node = [...span.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
      if (!node) return;
      const d = drift(node.textContent);
      if (!d) return;
      node.textContent = `${d.value} ${d.suffix}`;
      span.classList.add("is-tick");
      setTimeout(() => span.classList.remove("is-tick"), 420);
    });
  };
  if (!reduce.matches) setInterval(tick, 2600);

  /* ---------- 5. spotlight kartu ---------- */
  const grid = document.querySelector(".systems-grid");
  if (grid && !reduce.matches && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let raf = 0, card = null, mx = 0, my = 0;
    grid.addEventListener("pointermove", (e) => {
      card = e.target.closest(".system-card-alt");
      if (!card) return;
      const r = card.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0;
        if (card) {
          card.style.setProperty("--mx", `${mx}px`);
          card.style.setProperty("--my", `${my}px`);
        }
      });
    }, { passive: true });
  }

  /* ---------- 6. video berhenti saat keluar layar ---------- */
  const video = document.getElementById("showcaseVideo");
  if (video && "IntersectionObserver" in window && !reduce.matches) {
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) {
        video.pause();
      } else if (video.paused) {
        video.play().catch(() => {});
      }
    }, { threshold: 0.1 }).observe(video);
  }
})();
