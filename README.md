# Urbaniac Website

Responsive static landing page and legal documentation for GitHub Pages.

## Included
- `index.html` — Urbaniac landing page (`Urbaniac — A Discord-Based Urban Life RPG`) with progressive 5-stage SVG city skyline showcase, `activity-preview.mp4` Discord Activity video showcase, 6 gameplay system cards (Milestones 1–16), and interactive Discord embed preview
- `terms/index.html` — Terms of Service (`/terms/`)
- `privacy/index.html` — Privacy Policy (`/privacy/`)
- `style.css` — base layout and components, `Chakra Petch` + `Plus Jakarta Sans` + `JetBrains Mono`, WCAG AA/AAA contrast, GPU-composited transitions, and `prefers-reduced-motion` support
- `theme.css` — theme layer loaded after `style.css`: Blueprint Ledger tokens (`#0E1A2E`, `#132340`, `#1B2F55`, `#6FC5DE`, `#7EA67B`), 2px radii, mono data styling, desktop layout pass (varied section rhythm, full-bleed specs strip, bento systems grid, 21:9 video band, staggered Discord embeds), plus motion-layer styles
- `motion.js` — scroll progress bar, reveal-on-scroll (IntersectionObserver), level simulator (Lv 1–50 slider drives the stage tabs), live ledger ticker in the Discord preview, card spotlight, and offscreen video pausing; all gated by `prefers-reduced-motion`
- `script.js` — accessible mobile drawer (`<= 900px`), interruptible 5-stage city progression tabs with progressive SVG skyline and GPU `scaleX` progress rail, interactive Discord embed switcher (`Market` / `Crafting` / `Crew` / `Activity`), scroll-spy navigation indicator, and dynamic footer year
- `assets/title-logo.webp` — optimized pixel-art Urbaniac wordmark logo (`360×120` WebP)
- `assets/activity-preview.mp4` — 9-second visual Discord Activity showcase video
- `assets/banner-1440.webp` & `assets/banner-720.webp` — responsive WebP key art (`1440×540` & `720×270`)
- `assets/banner.jpg` — JPEG fallback & OpenGraph / Twitter social preview (`1024×384`)
- `assets/icon-96.webp`, `assets/favicon.png`, `assets/icon.png` — optimized bot avatar (`96×96` WebP), browser favicon (`64×64` PNG), and Apple Touch icon (`180×180` PNG)

## Details already configured
- Support email: `urbaniac.support@gmail.com`
- Discord invite: `https://discord.gg/sRUcs3NZpC`
- Gameplay scope: synced with Milestones 1–16 (5 city stages from Hamlet to Metropolis, 2–4 activity slots, 2–3 craft slots, City Doctrines & Grand Monument, Shipyard expeditions & Observatory research, City Cosmetics, Visit Cities & Kudos, Server Co-op Goals, Seasonal Hall of Fame, Voice Boost `+20% Speed / +15% XP`, and `/giveaway` events)

## Publish with GitHub Pages
1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select branch `main` and folder `/docs` (or `/ (root)` if hosted in a dedicated website repo), then save.
4. Wait for the published URL shown in the Pages settings.

This is a static informational website. It does not include a player login, live game dashboard, database, or ticketing system.
