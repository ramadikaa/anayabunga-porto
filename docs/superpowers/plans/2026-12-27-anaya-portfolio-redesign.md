# Anaya Bunga Kirana Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the Vue 3 + Tailwind CSS 3 portfolio into **Anaya Bunga Kirana**'s cute, feminine, animation-rich personal portfolio using the `#FAF6F0` / `#F4C8CE` / `#2D2D2D` / `#A63A50` design system with `Playfair Display` + `Plus Jakarta Sans` typography, removing all old owner assets and dead code.

**Architecture:** Centralize theme tokens (`colors`, `fontFamily`, keyframe animations, floating decorative accents) in `tailwind.config.js` and `src/assets/tailwind.css`. Update global shell (`public/index.html`, `src/router/index.js`, `src/App.vue`) and shared components (`ResumeButton.vue`, `TypeWriter.vue`), then migrate `HomeView.vue`, `AboutView.vue`, `PortfolioView.vue`, new `ServicesView.vue` (replacing `CertificateView.vue`), and `ContactView.vue`.

**Tech Stack:** Vue 3.2, Vue Router 4, Tailwind CSS 3.3, Vue CLI 5, Font Awesome 6, Google Fonts (`Playfair Display`, `Plus Jakarta Sans`).

**Spec:** `docs/superpowers/specs/2026-12-27-anaya-portfolio-redesign-design.md`

## Global Constraints
- Palette verbatim: cream `#FAF6F0`, blush `#F4C8CE`, blush-soft `#F9E4E7`, charcoal `#2D2D2D`, charcoal-muted `#5C4B4E`, maroon `#A63A50`, maroon-dark `#872D40`, border-rose `#E6CED2`, surface `#FFFFFF`.
- Fonts verbatim: `Playfair Display` (serif headings) and `Plus Jakarta Sans` (sans body).
- Language: `<html lang="id">`; narrative copy & dates in Indonesian, short editorial section titles in English.
- Zero references to old owner (`Ramadika`, `ITENAS`, `ramadikaa`, `muhamadramadika`, `/img/*` old files, `/CV M.RAMADIKA.pdf`) or old dark/blue tokens (`#121212`, `#1e1e1f`, `#add8e6`, `blue-`).
- Old files in `public/CV M.RAMADIKA.pdf` and `public/img/*` deleted per user approval.
- Mobile responsiveness (`sm:`, `md:`, `lg:` breakpoints, hamburger menu) and `prefers-reduced-motion: reduce` preserved.
- Vibe: cute, feminine, playful editorial, rich smooth CSS animations (floating blobs/petals, sparkle twinkle, gentle bob, staggered fade/slide reveals, marquee ribbon, playful card hover tilt/lift).

## Review Focus
- `ResumeButton` with `cvReady: false` must NOT trigger navigation to a missing PDF (prevents history-mode fallback downloading `index.html` as a `.pdf`).
- Route `/certificate` must redirect cleanly to `/services` with no broken route.
- Modal in `PortfolioView.vue` must trap scroll (`overflow: hidden` restored on unmount/close) and close via backdrop click, close button, and `Escape` key.
- Mobile menu in `App.vue` must auto-close on route change and toggle `aria-expanded` properly.
- Animations must pause/disable cleanly under `@media (prefers-reduced-motion: reduce)` without leaving elements stuck at `opacity: 0`.

---

### Task 1: Cleanup old assets & configure global theme tokens
**Files:**
- Delete: `public/CV M.RAMADIKA.pdf`, `public/img/**`
- Modify: `public/index.html`, `tailwind.config.js`, `src/assets/tailwind.css`
- [x] Delete old owner PDF and images in `public/` (recreate empty `public/img/` folder for future uploads).
- [ ] Update `public/index.html` with `<html lang="id">`, Anaya metadata, `theme-color="#FAF6F0"`, `Playfair Display` + `Plus Jakarta Sans` Google Fonts, remove reCAPTCHA script & old OG image path.
- [ ] Extend `tailwind.config.js` with semantic color palette (`cream`, `blush`, `blush-soft`, `charcoal`, `charcoal-muted`, `maroon`, `maroon-dark`, `border-rose`, `surface`) and `fontFamily` (`serif`/`display` → `Playfair Display`, `sans` → `Plus Jakarta Sans`).
- [ ] Define `:root` CSS variables, base body styling, custom maroon/blush scrollbar, cute reusable animations (`float-slow`, `float-reverse`, `twinkle`, `wiggle`, `marquee`, `fade-in-up`, `pop-in`, `petal-drift`, `shimmer`), utility classes (`.pill-badge`, `.editorial-card`, `.btn-maroon`), and `prefers-reduced-motion` fallbacks in `src/assets/tailwind.css`.

### Task 2: Global shell, router & shared components
**Files:**
- Modify: `src/router/index.js`, `src/App.vue`, `src/components/ResumeButton.vue`, `src/components/TypeWriter.vue`
- [ ] Update `src/router/index.js`: `/`, `/about`, `/portfolio`, `/services` (`ServicesView.vue`), redirect `/certificate` → `/services`, `/contact`, title `<Page> — Anaya Bunga Kirana`.
- [ ] Redesign `src/App.vue`: fixed cream translucent navbar, serif brand `Anaya.` with cute sparkle/heart accent, animated desktop underline & mobile drawer menu, floating ambient background blobs & delicate drifting sparkles/petals, cute footer with email/Instagram/LinkedIn, bouncy maroon back-to-top button, smooth `<transition name="page-bloom">` around `<router-view>`.
- [ ] Update `src/components/ResumeButton.vue` with `cvReady` boolean prop (`default: false`), showing styled *"CV Segera Tersedia"* pill when `false` and real download anchor when `true`.
- [ ] Update `src/components/TypeWriter.vue` caret color to `#A63A50` and smooth styling.

### Task 3: Redesign `HomeView.vue`
**Files:**
- Modify: `src/views/HomeView.vue`
- [ ] Cute feminine hero with pill eyebrow (`Communication · Marketing · Creative`), Playfair Display heading `Anaya Bunga Kirana`, animated `TypeWriter` roles, intro paragraph, `ResumeButton` (`cvReady: false`) + shimmer `View Projects` CTA.
- [ ] Organic arch/blob soft-pink portrait frame with floating sparkle badges, gentle bobbing heart/bow icons, rotating dashed halo ring, and monogram `ABK` placeholder (ready for photo drop-in).
- [ ] Soft-pink animated marquee ribbon strip (`BRAND ACTIVATION ✦ SALES & MARKETING ✦ CONTENT CREATION ✦ COPYWRITING ✦ BEAUTY & STYLING`).
- [ ] 4-card highlight strip (`4+ thn`, `S1`, `5`, `2025`) with staggered pop-in animations & playful hover lift.

### Task 4: Redesign `AboutView.vue`
**Files:**
- Modify: `src/views/AboutView.vue`
- [ ] *About Me* card with 3 editorial narrative timeline nodes (*Who Am I*, *What I Do*, *What To Expect*) + arch portrait placeholder frame.
- [ ] *Personal Profile* soft-pink card grid (Bandung, 05 Agustus 2004, 22 Tahun, Bandung Indonesia, 153 cm, 43 kg).
- [ ] *Education Journey* vertical animated timeline (SD, SMP, SMA, USB YPKP Bandung).
- [ ] *Experience* interactive 2-tab timeline (`Reguler & Freelance`: Unilever `Juni 2022 – Jan 2026`, Freelance Content Creator, Sweet Repeats; `Event & Activation`: WSP Jul–Des 2026, SPG WSP Feb–Mar 2026, SPG Home Care 16–27 Mar 2026, SPG Pepsodent BeautyFest 5–18 Mei 2026).
- [ ] *Skills & Tools* interactive 2-tab grid (`Hard Skills` 11 items & `Soft Skills & Bahasa` 7 soft skills + 2 languages) with playful hover wiggle/pop.

### Task 5: Redesign `PortfolioView.vue`
**Files:**
- Modify: `src/views/PortfolioView.vue`
- [ ] Cute editorial header & animated category filter pills (`All`, `Campaign`, `Event`, `Creative`).
- [ ] Featured spotlight card: **Empower Her — Social Awareness Campaign** with soft-pink editorial cover placeholder & sparkle accents.
- [ ] Responsive bento grid for **Digital Content Training**, **Short Movie Production** (`Set & Property Production`), **Content Creation — FMCG & Lifestyle**, and **Sweet Repeats**.
- [ ] Feminine cream/white detail modal with smooth zoom transition, Escape-key close, scroll-lock cleanup, skill chips, and no fake external links.

### Task 6: Create `ServicesView.vue` & remove `CertificateView.vue`
**Files:**
- Create: `src/views/ServicesView.vue`
- Delete: `src/views/CertificateView.vue`
- [ ] *My Services* (3 numbered editorial cards `01`–`03`).
- [ ] *My Creative Capabilities* (4 numbered cards `01`–`04`).
- [ ] *Additional Skills* responsive styled table (6 categories from Portfolio PDF p.7).
- [ ] *My Goals* band on soft pink `#F4C8CE` with 3 animated icon pillars & floating decorative sparkles.

### Task 7: Redesign `ContactView.vue` & clean dead code
**Files:**
- Modify: `src/views/ContactView.vue`
- [ ] Centered cute editorial *Let's Connect* card with decorative heart/flower crest, warm closing copy, email card (`anayabunga.abk@gmail.com`) with animated *Copy Email* button, and social pills (Instagram `@anayabungaa`, WhatsApp `+62895703173890`, LinkedIn).
- [ ] Remove all EmailJS, SweetAlert2, and reCAPTCHA code/imports/state.

### Task 8: Verification
- [ ] Verify no leftover old references or dark/blue tokens in `src/` and `public/index.html`.
- [ ] Verify `public/` contains no old Ramadika files.
- [ ] Run `npm run lint` and fix any issues.
- [ ] Run `npm run build` and confirm clean production build.
