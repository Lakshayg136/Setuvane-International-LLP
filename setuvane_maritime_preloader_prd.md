# Product Requirements Document (PRD)
## Project: Setuvane International LLP — Maritime Opening Preloader & Hero Curtain Reveal
**Version:** 1.0  
**Target Domain:** `setuvane.com`  
**Execution Environment:** Google Antigravity (Agentic IDE)  
**Primary Tech Stack:** React 18+, Tailwind CSS, GSAP (`gsap` core), Lucide React  

---

## 1. Executive Summary & Vision
Setuvane International LLP is an Indian export-import (EXIM) and global sourcing enterprise. The website's first impression must immediately communicate **scale, reliability, cross-border logistics mastery, and modern luxury craftsmanship**—avoiding generic corporate templates or cartoonish clip art.

This PRD specifies the first core deliverable of the website: a **3.85-second, 60fps, GPU-accelerated Maritime Opening Preloader (`MaritimePreloader`)** that choreographs a rising deep-navy ocean horizon, a warm golden dawn, gliding seabirds, a modern container cargo vessel sailing across the waterline, and a crisp brand lockup before wiping upward like a theater curtain to reveal the main landing page hero.

---

## 2. Visual Direction, Aesthetic & Design Tokens

### 2.1 Art Direction ("Modern Maritime Luxury")
* **Visual Craft:** All vector illustrations (ocean waves, container vessel, wake ripples, sun halo, seabirds) must be rendered as custom, high-precision inline SVGs with clean geometric proportions, layered depth, and subtle parallax—never flat stock clip art or heavy raster GIFs.
* **Spatial Composition:** Split-horizon layout. At rest (`t = 0.90s` onward), the top `50vh` represents the warm dawn sky and brand lockup, while the bottom `50vh` represents the deep maritime ocean body.

### 2.2 Color System (Exact Hex & CSS Variables)
Define these tokens in `src/index.css` or Tailwind theme configuration so downstream components inherit the exact palette:

| Token Name | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--sky-top` | `#F8FAFC` | Upper sky gradient start (Crisp Alabaster) |
| `--sky-mid` | `#FFF8EB` | Mid sky warm dawn transition |
| `--sky-horizon` | `rgba(253, 230, 138, 0.35)` | Lower sky warm horizon glow |
| `--ocean-deep` | `#0B192C` | Primary foreground ocean body & vessel hull |
| `--ocean-mid` | `#162D4D` | Secondary background parallax wave layer |
| `--ocean-highlight` | `#1E3A5F` | Subtle wave crest accent |
| `--gold-primary` | `#E5A93C` | Sun core, funnel accent, progress hairline |
| `--gold-amber` | `#B45309` | Eyebrow text (`BRIDGING GLOBAL TRADE`) |
| `--plimsoll-red` | `#DC2626` | Authentic cargo vessel waterline stripe |
| `--ink-primary` | `#0F172A` | Primary wordmark (`SETUVANE`) |
| `--ink-secondary` | `#475569` | Subtitle (`INTERNATIONAL LLP`) |
| `--container-1` | `#D97706` | Container block — Ochre Amber |
| `--container-2` | `#1E3A8A` | Container block — Royal Maritime Blue |
| `--container-3` | `#0F766E` | Container block — Deep Teal |
| `--container-4` | `#0369A1` | Container block — Cerulean |

### 2.3 Typography Specification
Load Google Fonts **`Plus Jakarta Sans`** (weights `400, 500, 600, 700`) and **`JetBrains Mono`** (weight `500` for technical/logistics micro-labels) in `index.html`.
* **Eyebrow Label (`BRIDGING GLOBAL TRADE`):** `11px` (mobile) / `12px` (desktop), `font-weight: 600`, `letter-spacing: 0.35em`, `text-transform: uppercase`, color `#B45309`.
* **Primary Wordmark (`SETUVANE`):** `clamp(2.25rem, 5.5vw, 4rem)`, `font-weight: 700`, `letter-spacing: -0.02em`, `line-height: 1.05`, color `#0F172A`.
* **Entity Subtitle (`INTERNATIONAL LLP`):** `12px` (mobile) / `14px` (desktop), `font-weight: 500`, `letter-spacing: 0.28em`, `text-transform: uppercase`, color `#475569`.
* **Skip Button (`SKIP INTRO →`):** `11px`, `font-family: 'JetBrains Mono'`, `letter-spacing: 0.12em`, `text-transform: uppercase`.

---

## 3. Detailed Vector Asset Specifications (Inline SVGs)

### 3.1 Layered Ocean Waves (`.ocean-stage`)
* **Container:** Positioned at `bottom: 0`, `left: 0`, `width: 100%`, `height: 50vh` (stops cleanly at the vertical midpoint of the viewport).
* **Back Wave Layer (`.wave-back`):** SVG `viewBox="0 0 1440 80"`, `preserveAspectRatio="none"`, `width: 125%`, `left: -12.5%`, `top: -28px`, fill `#162D4D`. Smooth sinusoidal cubic Bézier curve (`M0,40 C240,70 480,10 720,40 C960,70 1200,10 1440,40 L1440,80 L0,80 Z`).
* **Front Wave Layer (`.wave-front`):** SVG `viewBox="0 0 1440 80"`, `preserveAspectRatio="none"`, `width: 125%`, `left: -12.5%`, `top: -18px`, fill `#0B192C` seamlessly joined to the solid `#0B192C` lower ocean rectangle. Offset phase curve (`M0,32 C320,4 520,60 840,32 C1120,6 1280,52 1440,32 L1440,80 L0,80 Z`).

### 3.2 Modern Container Cargo Vessel (`.cargo-vessel`)
* **Dimensions:** Responsive width `w-[260px] sm:w-[320px] md:w-[380px]`, positioned so the lower third of the hull sits *submerged behind* the front wave crest (`z-index` layered between `.wave-back` and `.wave-front` so the water naturally laps over the hull base—no floating ship gap).
* **Architectural Details (SVG `viewBox="0 0 400 125"`):**
  * **Hull:** Raked bulbous bow on the right (`x: 375`), stern transom on the left (`x: 24`), fill `#0B192C`, crisp `#DC2626` Plimsoll waterline band along the lower hull.
  * **Aft Superstructure / Bridge:** Positioned toward the stern (`x: 52` to `x: 84`), crisp `#F8FAFC` deckhouse with `#0F172A` navigation bridge windows, radar mast, and a `#E5A93C` / `#0B192C` exhaust funnel.
  * **Container Stacks:** Two-tier and three-tier interlocking ISO shipping containers (`38px × 18px` with `1.5px` gaps and subtle vertical corrugation lines) in `#D97706`, `#1E3A8A`, `#0F766E`, `#0369A1`, and `#E5A93C`.
  * **Water Wake Ripples (`.ship-wake`):** Subtle translucent white (`rgba(255,255,255,0.35)`) horizontal taper lines trailing off the stern and bow along the waterline.

### 3.3 Rising Dawn Sun (`.sun-orb`)
* **Dimensions:** `180px × 180px` (mobile) / `230px × 230px` (desktop) circle positioned centrally behind the horizon (`bottom: -65px` inside the upper sky container so the ocean rises in front of its lower arc).
* **Rendering:** Pure CSS `radial-gradient(circle, #F59E0B 0%, #FBBF24 42%, rgba(251, 191, 36, 0.18) 64%, rgba(251, 191, 36, 0) 74%)`—zero CSS `filter: blur()` for guaranteed 60fps mobile rendering.

### 3.4 Gliding Seabirds (`.bird-group`)
* **Rendering:** 3 minimalist V-wing gull silhouettes (`stroke="#334155"`, `strokeWidth="2"`, `strokeLinecap="round"`, `fill="none"`) staggered at varying scales (`1.0`, `0.78`, `0.65`) in the upper-right sky quadrant. Each bird consists of two separate `<path>` wing strokes (`.wing-left`, `.wing-right`) so they can execute a subtle, realistic slow-motion wing-flap oscillation during flight.

---

## 4. Master GSAP Choreography & Timeline (`3.85s`)

All animations must be encapsulated inside `gsap.context()` within `useLayoutEffect` / `useEffect` for React StrictMode safety and clean garbage collection.

### 4.1 Continuous Ambient Loops (Started at `t = 0.0s`)
1. **Back Wave Drift (`.wave-back`):** `xPercent: -6` $\rightarrow$ `6`, `duration: 4.2`, `repeat: -1`, `yoyo: true`, `ease: "sine.inOut"`.
2. **Front Wave Drift (`.wave-front`):** `xPercent: 6` $\rightarrow$ `-6`, `duration: 3.4`, `repeat: -1`, `yoyo: true`, `ease: "sine.inOut"`.
3. **Vessel Buoyancy Pitch (`.ship-bob`):** `y: -3.5`, `rotation: 1.1`, `transformOrigin: "50% 85%"`, `duration: 1.45`, `repeat: -1`, `yoyo: true`, `ease: "sine.inOut"`.
4. **Seabird Wing Flap (`.bird-wing`):** Subtle `scaleY: 0.72`, `rotation: -6`, `duration: 0.65`, `repeat: -1`, `yoyo: true`, `ease: "sine.inOut"`, staggered by `0.15s` across the 3 birds.

### 4.2 Sequential Timeline (`tl`)
* **`0.00s – 0.90s` | Ocean Horizon Rise (`.ocean-stage`):**
  * `fromTo`: `{ yPercent: 100 }` $\rightarrow$ `{ yPercent: 0, duration: 0.90, ease: "power3.out" }`.
  * Water body rises cleanly from bottom of screen and locks at `50vh`.
* **`0.45s – 1.35s` | Dawn Sun Ascent (`.sun-orb`):**
  * `fromTo`: `{ y: 80, opacity: 0, scale: 0.85 }` $\rightarrow$ `{ y: 0, opacity: 1, scale: 1, duration: 0.90, ease: "power2.out" }` (overlaps ocean rise at `-=0.45`).
* **`0.65s – 2.55s` | Seabirds Gliding Across Sky (`.bird-group`):**
  * `fromTo`: `{ x: -45, y: 22, opacity: 0 }` $\rightarrow$ `{ x: 40, y: -16, opacity: 0.85, duration: 1.90, ease: "power1.out" }` (starts at `-=0.70`).
* **`0.95s – 2.65s` | Cargo Vessel Sailing In (`.cargo-vessel`):**
  * `fromTo`: `{ x: "-52vw", opacity: 0 }` $\rightarrow$ `{ x: "3vw", opacity: 1, duration: 1.70, ease: "power2.out" }` (starts as soon as the ocean settles at `50vh`).
  * Simultaneously animate `.ship-wake` `scaleX: 0.2` $\rightarrow$ `1`, `opacity: 0` $\rightarrow$ `0.7` (`duration: 1.2`).
* **`2.10s – 2.90s` | Brand Identity Reveal (`.brand-reveal`):**
  * `fromTo`: `{ y: 20, opacity: 0 }` $\rightarrow$ `{ y: 0, opacity: 1, duration: 0.70, stagger: 0.12, ease: "power3.out" }`.
  * Animate hairline horizon progress bar (`.horizon-progress`) `scaleX: 0` $\rightarrow$ `1` (`transformOrigin: "left center"`, `duration: 2.8s`, `ease: "power1.inOut"`).
* **`3.10s – 3.85s` | Theater Curtain Wipe & Hero Reveal:**
  * Root preloader container animates `{ yPercent: 0 }` $\rightarrow$ `{ yPercent: -100, duration: 0.75, ease: "power4.inOut" }`.
  * Trigger `onComplete()` callback at curtain completion so the underlying Hero section fires its entrance stagger (`headline`, `subheadline`, `CTA buttons`).

---

## 5. Functional Requirements, Controls & Edge Cases

1. **Session-Once Playback (`sessionStorage`):**
   * On initial session load, run the `3.85s` sequence and store `sessionStorage.setItem("setuvane_intro_seen", "true")`.
   * On subsequent page refreshes or intra-site navigation within the same tab session, bypass the preloader immediately (`visible = false`) and call `onComplete()`.
2. **Developer Replay Triggers (Mandatory for Testing):**
   * Support URL query parameter `?intro=1` (e.g., `http://localhost:5173/?intro=1`) which overrides `sessionStorage` and forces the full animation to play.
   * Support optional component prop `forcePlay={boolean}` (default `false`).
3. **Interactive Skip Button:**
   * Fixed at `bottom: 24px`, `right: 24px`, `z-index: 60`.
   * Styled as a refined translucent pill (`border: 1px solid rgba(255,255,255,0.2)`, `background: rgba(11,25,44,0.65)`, `backdrop-filter: blur(8px)`, `color: #F8FAFC`).
   * Clicking `SKIP INTRO →` calls `tlRef.current?.progress(1)`, immediately completing the curtain wipe, setting `sessionStorage`, restoring body scroll, and unmounting the preloader.
4. **Accessibility (`prefers-reduced-motion`):**
   * Check `window.matchMedia("(prefers-reduced-motion: reduce)").matches`. If `true`, skip the multi-second motion sequence immediately and render the main hero directly.
5. **Scroll Locking:**
   * Set `document.documentElement.style.overflow = "hidden"` and `document.body.style.overflow = "hidden"` while the preloader is mounted and visible; restore both to `""` immediately in the `onComplete` / unmount cleanup.

---

## 6. Hero Landing Integration (Curtain Reveal Verification)
To verify the curtain transition end-to-end, wire `MaritimePreloader` into `src/App.jsx` above an initial **Setuvane International LLP Hero Section** featuring:
* **Top Navigation Bar:** Minimal header with `SETUVANE` wordmark on the left, placeholder links (`Products`, `Global Reach`, `Quality & Compliance`, `About`), and a primary `Request Quote` CTA button (`#0B192C` fill, `#FFFFFF` text) on the right.
* **Hero Content (`min-h-screen`):**
  * Eyebrow badge: `INDIA TO GLOBAL MARKETS • EXIM & SOURCING`
  * Headline: `Precision Sourcing & Reliable Global Trade From India.`
  * Subheadline: `Setuvane International LLP connects verified Indian manufacturers with international buyers through end-to-end quality assurance, export documentation, and seamless maritime logistics.`
  * Dual CTAs: `Explore Export Catalog` (Primary Navy) + `Partner With Us` (Secondary Outline), plus a subtle `Replay Intro` debug link in the bottom-left corner during development.
  * When `introComplete` flips to `true`, animate hero elements in with a crisp `0.6s` GSAP stagger (`y: 24` $\rightarrow$ `0`, `opacity: 0` $\rightarrow$ `1`).

---

## 7. File Structure & Deliverables
1. `index.html` — Page title (`Setuvane International LLP | Global Export-Import & Sourcing`), favicon placeholder, and `Plus Jakarta Sans` + `JetBrains Mono` Google Fonts.
2. `src/index.css` — Tailwind directives + custom CSS design tokens (`--ocean-deep`, `--gold-primary`, etc.) and `overflow-x: hidden` safeguard.
3. `src/components/MaritimePreloader.jsx` — Complete, self-contained preloader component with custom vector SVGs, GSAP timeline, `SKIP INTRO →` button, `?intro=1` override, and `prefers-reduced-motion` handling.
4. `src/App.jsx` — Root application integrating `MaritimePreloader` and the staggered Hero reveal.

---

## 8. Acceptance & Browser Verification Checklist
Antigravity must verify every item below in the live browser preview before concluding:
- [ ] **No Horizontal Overflow:** `100vw` layouts and `125%` animated SVG waves produce zero horizontal scrollbars on desktop (`1440×900`) and mobile (`390×844`).
- [ ] **Exact Midline Stop:** The ocean body rises smoothly from the bottom and stops cleanly at `50vh`.
- [ ] **Realistic Waterline Layering:** The cargo vessel's lower hull sits tucked behind the foreground wave crest (`.wave-front`), never floating above the water.
- [ ] **Smooth 60fps Motion:** Waves drift, sun rises, birds glide with subtle wing motion, ship bobs gently, and brand text reveals cleanly before the `yPercent: -100` curtain wipe.
- [ ] **Interactive Controls:** Clicking `SKIP INTRO →` dismisses the overlay immediately; visiting `/?intro=1` replays the full `3.85s` sequence on reload.