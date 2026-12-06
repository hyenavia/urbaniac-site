const STAGES = {
  kampung: {
    tier: 1,
    scale: 0.2,
    name: "Hamlet",
    era: "Village Era",
    cap: "Activity Cap: Lv 10",
    modifier: "Modifier: 1.00x",
    summary:
      "Begin with 100 Bac and 12 bag slots. Run Farming and Gathering across 2 offline slots, open your first Civic District units, build Well & Granary, and complete Headquarters Lv 1.",
    projects: "Well, Granary (Lv 1–5), District Fl 1–3, Headquarters Lv 1",
    activities: "Farming, Gathering (2 Slots)"
  },
  desa: {
    tier: 2,
    scale: 0.4,
    name: "Village",
    era: "Village Era",
    cap: "Activity Cap: Lv 20",
    modifier: "Modifier: 1.02x",
    summary:
      "Complete Headquarters Lv 1 to enter Village, unlock Fishing with a 3rd slot, enable Job Auto (Lv 10+), build Market Hall (+5% NPC sell), and apply XP overflow.",
    projects: "Market Hall, District PPOB Counter, Headquarters Lv 2",
    activities: "Farming, Gathering, Fishing (3 Slots · Job Auto)"
  },
  kota_kecil: {
    tier: 3,
    scale: 0.6,
    name: "Town",
    era: "Town Era",
    cap: "Activity Cap: Lv 30",
    modifier: "Modifier: 1.05x",
    summary:
      "Complete Headquarters Lv 2 to open Mining for stone, iron ore, amethyst, and star crystal with 4 slots, Shipyard sea routes, and Civic District Floor 4.",
    projects: "Headquarters Lv 3, Trade Port, Shipyard, District Fl 4",
    activities: "All 4 Activities (4 Slots)"
  },
  kota_dagang: {
    tier: 4,
    scale: 0.8,
    name: "Trade City",
    era: "City Era",
    cap: "Activity Cap: Lv 40",
    modifier: "Modifier: 1.10x",
    summary:
      "Construct Trade Port for Timber & Quarry exports and a 3rd Craft Slot, unlock Observatory research, City Doctrines, City Decrees, and Civic District Floor 5.",
    projects: "Observatory, Metropolis Tower, District Fl 5",
    activities: "All 4 Activities (4 Slots · Cap Lv 40)"
  },
  metropolis: {
    tier: 5,
    scale: 1.0,
    name: "Metropolis",
    era: "Metropolis Era",
    cap: "Activity Cap: Lv 50",
    modifier: "Modifier: 1.15x",
    summary:
      "Raise Metropolis Tower (+15% Speed & ⚡/📶 grid generation), unlock the Lv 50 cap, District Floor 6, and Grand Monument Legacy Ranks I–V (24/7 Utilities Auto-Refill).",
    projects: "Grand Monument (Lv 1–5 · Legacy V), District Fl 6",
    activities: "All 4 Activities (4 Slots · Cap Lv 50)"
  }
};

const PREVIEW_VIEWS = {
  market: {
    accentClass: "embed-economy",
    title: "Market & Broker (NPC Market)",
    pill: "Day 14 · Autumn",
    subLabel: "World Calendar & Weather",
    subValue: "Autumn · Rainy (+12% Farm) · Trending: Village Bread",
    rows: [
      { label: "Wheat (Market Surge)", value: "3.95 Bac", badge: "▲ +32%", badgeClass: "trend-up" },
      { label: "Village Bread", value: "24.50 Bac", badge: "▲ +15%", badgeClass: "trend-up" },
      { label: "River Fish", value: "9.10 Bac", badge: "▼ -8%", badgeClass: "trend-down" }
    ],
    footLabel: "Broker & Merchant Caravan",
    footValue: "3 daily Caravan offers · Buy/Sell Broker & Instant Buy"
  },
  crafting: {
    accentClass: "embed-crafting",
    title: "Batch Crafting & Auto-Manage",
    pill: "2 / 3 Active Slots",
    subLabel: "Production & Event Queue",
    subValue: "Batch ×1/×10/×50/Max · Auto-Sell & Auto-Manage (65% NPC)",
    rows: [
      { label: "Slot 1 · Village Bread ×10", value: "Ready in 4m", badge: "Auto-Manage", badgeClass: "trend-neutral" },
      { label: "Slot 2 · Holiday Cookie", value: "Stock Batch", badge: "Event Recipe", badgeClass: "trend-up" },
      { label: "Order · Harbor Supply", value: "94.50 Bac", badge: "+35% Base", badgeClass: "trend-up" }
    ],
    footLabel: "Shop Reputation & Orders",
    footValue: "Lv 04 (+9% Rep · +15% Trade Port · Seasonal +50% Order)"
  },
  district: {
    accentClass: "embed-crew",
    title: "Civic District & City Grid",
    pill: "6 Floors · 14 Units",
    subLabel: "Unified City Grid & Global Auto-Fill",
    subValue: "Auto-Fill: ON · Bulk Repair / Resolve · <40% DM Alerts",
    rows: [
      { label: "Electricity & Data Grid", value: "⚡ 88 kWh", badge: "📶 76 GB", badgeClass: "trend-up" },
      { label: "Water Supply (Well Filter)", value: "💧 92% PDAM", badge: "Legacy V Auto", badgeClass: "trend-up" },
      { label: "PPOB & Shophouse Restock", value: "2-Ledger Profit", badge: "-20% Top-Up", badgeClass: "trend-neutral" }
    ],
    footLabel: "Governance, Tax & Decrees",
    footValue: "15% Treasury Withdraw Tax · 2 Concurrent 6h City Decrees"
  },
  activity: {
    accentClass: "embed-activity",
    title: "3D Low-Poly Town & LiveOps",
    pill: "Live SSE Synced",
    subLabel: "Frosted Slate HUD + Voice Channel",
    subValue: "5 Weathers, Two-Lane Roads, Night Raids & Town Petitions",
    rows: [
      { label: "Job Auto (Lv 10+ Jobs)", value: "Yield & Luck", badge: "AUTO ON", badgeClass: "trend-up" },
      { label: "Voice Channel Boost", value: "Spd +20%", badge: "XP +15%", badgeClass: "trend-up" },
      { label: "Annual Event & Co-op", value: "Endgame Vault", badge: "Live Boards", badgeClass: "trend-neutral" }
    ],
    footLabel: "Facilities & Discord Live Hub",
    footValue: "Produce/Burn Landmarks, #bac & #market-surge Live Boards"
  }
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const menuButton = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const header = document.querySelector(".site-header");
const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));

const stageTablist = document.querySelector(".stage-tablist");
const stageTabs = Array.from(document.querySelectorAll(".stage-tab"));
const stagePanel = document.getElementById("stage-panel");
const stagePanelMain = document.getElementById("stagePanelMain");
const stageRailFill = document.getElementById("stageRailFill");
const stageVisualFrame = document.getElementById("stageVisualFrame");
const stageShots = stageVisualFrame
  ? Array.from(stageVisualFrame.querySelectorAll("[data-stage-shot]"))
  : [];

const stageEra = document.getElementById("stageEra");
const stageCap = document.getElementById("stageCap");
const stageModifier = document.getElementById("stageModifier");
const stageTitle = document.getElementById("stageTitle");
const stageSummary = document.getElementById("stageSummary");
const stageProjects = document.getElementById("stageProjects");
const stageActivities = document.getElementById("stageActivities");

const previewButtons = Array.from(document.querySelectorAll(".preview-action-btn"));
const previewDynamicEmbed = document.getElementById("previewDynamicEmbed");
const previewDynamicBody = document.getElementById("previewDynamicBody");
const previewTitle = document.getElementById("previewTitle");
const previewPill = document.getElementById("previewPill");
const previewSubLabel = document.getElementById("previewSubLabel");
const previewSubValue = document.getElementById("previewSubValue");
const previewRows = document.getElementById("previewRows");
const previewFootLabel = document.getElementById("previewFootLabel");
const previewFootValue = document.getElementById("previewFootValue");

let activeStageKey = "kampung";
let activePreviewKey = "market";
let stageSwapAnim = null;
let stageVisualAnim = null;
let previewSwapAnim = null;

function runInterruptibleSwap(el, prevAnim) {
  if (!el || prefersReducedMotion.matches || typeof el.animate !== "function") {
    return null;
  }
  if (prevAnim) {
    prevAnim.cancel();
  }
  return el.animate(
    [
      { opacity: 0.4, transform: "translateY(4px)" },
      { opacity: 1, transform: "translateY(0)" }
    ],
    { duration: 180, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
  );
}

function updateMenuLabel(isOpen) {
  if (!menuButton) return;
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
}

function setMenuOpen(isOpen, options = {}) {
  if (!menuButton || !nav) return;
  nav.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  updateMenuLabel(isOpen);

  if (isOpen && options.focusFirstLink) {
    const firstLink = nav.querySelector("a");
    if (firstLink) firstLink.focus();
  } else if (!isOpen && options.returnFocus) {
    menuButton.focus();
  }
}

function renderStage(stageKey, animate) {
  const stage = STAGES[stageKey];
  if (!stage || !stagePanel) return;

  activeStageKey = stageKey;
  const activeTab = document.getElementById(`tab-${stageKey}`);

  stageTabs.forEach(tab => {
    const selected = tab.dataset.stage === stageKey;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-selected", String(selected));
    tab.setAttribute("tabindex", selected ? "0" : "-1");
  });

  if (activeTab) {
    stagePanel.setAttribute("aria-labelledby", activeTab.id);
    if (animate && window.innerWidth <= 720) {
      activeTab.scrollIntoView({
        behavior: prefersReducedMotion.matches ? "auto" : "smooth",
        inline: "nearest",
        block: "nearest",
        container: "nearest"
      });
    }
  }

  if (stageRailFill) {
    stageRailFill.style.transform = `scaleX(${stage.scale})`;
  }

  stageShots.forEach(shot => {
    const isSelected = shot.dataset.stageShot === stageKey;
    shot.classList.toggle("is-active", isSelected);
    shot.hidden = !isSelected;
  });

  stageEra.textContent = stage.era;
  stageCap.textContent = stage.cap;
  stageModifier.textContent = stage.modifier;
  stageTitle.textContent = stage.name;
  stageSummary.textContent = stage.summary;
  stageProjects.textContent = stage.projects;
  stageActivities.textContent = stage.activities;

  if (animate) {
    stageSwapAnim = runInterruptibleSwap(stagePanelMain, stageSwapAnim);
    stageVisualAnim = runInterruptibleSwap(stageVisualFrame, stageVisualAnim);
  }
}

function renderPreview(previewKey, animate) {
  const view = PREVIEW_VIEWS[previewKey];
  if (!view || !previewDynamicEmbed) return;

  activePreviewKey = previewKey;

  previewButtons.forEach(btn => {
    const selected = btn.dataset.preview === previewKey;
    btn.classList.toggle("is-active", selected);
    btn.setAttribute("aria-pressed", String(selected));
  });

  previewDynamicEmbed.classList.remove("embed-economy", "embed-crafting", "embed-crew", "embed-activity");
  previewDynamicEmbed.classList.add(view.accentClass);

  previewTitle.textContent = view.title;
  previewPill.textContent = view.pill;
  previewSubLabel.textContent = view.subLabel;
  previewSubValue.textContent = view.subValue;
  previewFootLabel.textContent = view.footLabel;
  previewFootValue.textContent = view.footValue;

  if (previewRows) {
    previewRows.replaceChildren(
      ...view.rows.map(row => {
        const rowEl = document.createElement("div");
        rowEl.className = "market-row";

        const labelSpan = document.createElement("span");
        labelSpan.textContent = row.label;

        const rightSpan = document.createElement("span");
        rightSpan.className = "mono";
        rightSpan.textContent = `${row.value} `;

        const badgeEl = document.createElement("em");
        badgeEl.className = row.badgeClass;
        badgeEl.textContent = row.badge;

        rightSpan.appendChild(badgeEl);
        rowEl.append(labelSpan, rightSpan);
        return rowEl;
      })
    );
  }

  if (animate) {
    previewSwapAnim = runInterruptibleSwap(previewDynamicBody, previewSwapAnim);
  }
}

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const nextOpen = !nav.classList.contains("open");
    setMenuOpen(nextOpen, { focusFirstLink: nextOpen });
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenuOpen(false, { returnFocus: true });
    }
  });

  document.addEventListener("click", event => {
    if (nav.classList.contains("open") && header && !header.contains(event.target)) {
      setMenuOpen(false);
    }
  });
}

stageTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    renderStage(tab.dataset.stage, true);
  });

  tab.addEventListener("keydown", event => {
    let nextIndex = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % stageTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + stageTabs.length) % stageTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = stageTabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetTab = stageTabs[nextIndex];
      targetTab.focus();
      renderStage(targetTab.dataset.stage, false);
    }
  });
});

// Scrollability fade hints for horizontal tablist on mobile
if (stageTablist && "IntersectionObserver" in window) {
  const firstTab = stageTablist.firstElementChild;
  const lastTab = stageTablist.lastElementChild;
  if (firstTab && lastTab) {
    const tabScrollObserver = new IntersectionObserver(
      entries => {
        for (const { target, intersectionRatio } of entries) {
          stageTablist.classList.toggle(
            target === firstTab ? "more-start" : "more-end",
            intersectionRatio < 1
          );
        }
      },
      { root: stageTablist, threshold: 1, rootMargin: "1px" }
    );
    tabScrollObserver.observe(firstTab);
    tabScrollObserver.observe(lastTab);
  }
}

previewButtons.forEach(btn => {
  btn.addEventListener("click", event => {
    const isKeyboard = event.detail === 0;
    renderPreview(btn.dataset.preview, !isKeyboard);
  });
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900 && nav && nav.classList.contains("open")) {
    setMenuOpen(false);
  }
});

// Scroll-spy for sticky navigation links
if ("IntersectionObserver" in window && navLinks.length > 0) {
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setActiveNav = id => {
    navLinks.forEach(link => {
      const match = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-current", match);
      if (match) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const observer = new IntersectionObserver(
    entries => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) {
        setActiveNav(visible.target.id);
      }
    },
    { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
  );

  sections.forEach(section => observer.observe(section));
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Background music player (Chill Lo-Fi Urban, smooth low-volume auto-play + toggle)
const bgmAudio = document.getElementById("siteBgm");
const bgmControl = document.getElementById("bgmControl");
const bgmToggle = document.getElementById("bgmToggle");

if (bgmAudio && bgmToggle) {
  const BGM_ON_KEY = "urbaniac_landing_bgm_on";
  const TARGET_BGM_VOL = 0.18;

  let fadeRaf = 0;

  const readSavedEnabled = () => {
    try {
      return localStorage.getItem(BGM_ON_KEY) !== "false";
    } catch {
      return true;
    }
  };

  const syncUi = isPlaying => {
    bgmToggle.setAttribute("aria-pressed", String(isPlaying));
    bgmToggle.setAttribute(
      "title",
      isPlaying ? "Mute background music" : "Unmute background music"
    );
  };

  const fadeVolume = (fromRatio, toRatio, durationMs, onDone) => {
    cancelAnimationFrame(fadeRaf);
    if (prefersReducedMotion.matches || durationMs <= 0) {
      bgmAudio.volume = toRatio;
      if (onDone) onDone();
      return;
    }
    const start = performance.now();
    const step = now => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      bgmAudio.volume = Math.min(1, Math.max(0, fromRatio + (toRatio - fromRatio) * eased));
      if (t < 1) {
        fadeRaf = requestAnimationFrame(step);
      } else if (onDone) {
        onDone();
      }
    };
    fadeRaf = requestAnimationFrame(step);
  };

  const startMusic = (fadeMs = 1200) => {
    bgmAudio.volume = 0;
    const playPromise = bgmAudio.play();
    if (playPromise && typeof playPromise.then === "function") {
      return playPromise
        .then(() => {
          syncUi(true);
          fadeVolume(0, TARGET_BGM_VOL, fadeMs);
          try { localStorage.setItem(BGM_ON_KEY, "true"); } catch {}
          return true;
        })
        .catch(() => {
          bgmAudio.volume = TARGET_BGM_VOL;
          syncUi(false);
          return false;
        });
    }
    syncUi(!bgmAudio.paused);
    if (!bgmAudio.paused) {
      fadeVolume(0, TARGET_BGM_VOL, fadeMs);
    }
    return Promise.resolve(!bgmAudio.paused);
  };

  const muteMusic = () => {
    try { localStorage.setItem(BGM_ON_KEY, "false"); } catch {}
    const currentVol = bgmAudio.volume;
    syncUi(false);
    fadeVolume(currentVol, 0, 220, () => {
      bgmAudio.pause();
      bgmAudio.volume = TARGET_BGM_VOL;
    });
  };

  bgmAudio.addEventListener("play", () => syncUi(true));
  bgmAudio.addEventListener("pause", () => syncUi(false));

  bgmAudio.volume = TARGET_BGM_VOL;
  syncUi(false);

  if (readSavedEnabled()) {
    const unlockAutoplay = event => {
      if (event && bgmControl && bgmControl.contains(event.target)) {
        return;
      }
      document.removeEventListener("pointerdown", unlockAutoplay);
      document.removeEventListener("keydown", unlockAutoplay);
      if (readSavedEnabled() && bgmAudio.paused) {
        startMusic(1200);
      }
    };

    startMusic(1200).then(started => {
      if (!started && readSavedEnabled()) {
        document.addEventListener("pointerdown", unlockAutoplay, { passive: true });
        document.addEventListener("keydown", unlockAutoplay, { passive: true });
      }
    });
  }

  bgmToggle.addEventListener("click", () => {
    if (bgmAudio.paused) {
      startMusic(700);
    } else {
      muteMusic();
    }
  });
}

// Showcase video: lazy-loading fallback + reduced-motion sync
const showcaseVideo = document.getElementById("showcaseVideo");

if (showcaseVideo) {
  const applyMotionPreference = shouldReduce => {
    if (shouldReduce) {
      showcaseVideo.removeAttribute("autoplay");
      showcaseVideo.pause();
    } else if (showcaseVideo.paused) {
      const p = showcaseVideo.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  };

  // Feature-detect native media lazy loading; defer offscreen preload in unsupported browsers
  const supportsLazyMedia = Object.hasOwn(HTMLMediaElement.prototype, "loading");
  if (!supportsLazyMedia && "IntersectionObserver" in window) {
    const posterUrl = showcaseVideo.getAttribute("poster");
    const savedPreload = showcaseVideo.getAttribute("preload");
    if (posterUrl) {
      showcaseVideo.dataset.poster = posterUrl;
      showcaseVideo.removeAttribute("poster");
    }
    if (savedPreload && savedPreload !== "none") {
      showcaseVideo.dataset.preload = savedPreload;
    }
    showcaseVideo.preload = "none";
    showcaseVideo.pause();

    const videoObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (showcaseVideo.dataset.poster) {
            showcaseVideo.poster = showcaseVideo.dataset.poster;
            delete showcaseVideo.dataset.poster;
          }
          if (showcaseVideo.dataset.preload) {
            showcaseVideo.preload = showcaseVideo.dataset.preload;
            delete showcaseVideo.dataset.preload;
          }
          showcaseVideo.load();
          applyMotionPreference(prefersReducedMotion.matches);
          observer.unobserve(showcaseVideo);
        }
      },
      { rootMargin: "200px 0px" }
    );
    videoObserver.observe(showcaseVideo);
  } else {
    applyMotionPreference(prefersReducedMotion.matches);
  }

  prefersReducedMotion.addEventListener("change", event => {
    applyMotionPreference(event.matches);
  });
}

updateMenuLabel(false);
renderStage(activeStageKey, false);
renderPreview(activePreviewKey, false);
