# Context: Module 1 — Home & About Us (`DATAWIZ-CLUB-WEBSITE`)

This document defines the scope, implemented architecture, design standards, and boundaries for **Module 1: Home & About Us** of the **DATAWIZ** (Data Science & Analytics Club of NMIT) website.

---

## 1. Module Scope & Boundaries

- **Assigned Pages & Folders:**
  - `frontend/src/pages/Home/` (`Home.jsx`, `Home.css`)
  - `frontend/src/pages/About/` (`About.jsx`, `About.css`)
- **Supporting Data & Assets (for this module only):**
  - Structured content: `frontend/src/data/homeAboutData.js`
  - Images & branding assets: `frontend/public/images/home/` and `frontend/public/images/branding/`
- **Strict Boundaries (Do Not Modify):**
  - Do **not** alter other modules: `pages/Events`, `pages/Team`, `pages/Gallery`, `pages/Seniors`, `pages/Contact`.
  - Do **not** alter shared layout, routing, or global configuration (`App.jsx`, `Navbar.jsx`, `Footer.jsx`, `index.css`, `package.json`, `vite.config.js`) without team discussion.
  - Do **not** install new dependencies without team discussion.
  - Version 1 is a static, data-driven frontend; backend services, recruitment, authentication, and admin features are out of scope.

---

## 2. Implemented Features & UI Architecture

### A. Home Page (`/`) — `frontend/src/pages/Home/Home.jsx` & `Home.css`
1. **Home-Only Loading Screen**
   - Full-viewport fixed boot-sequence overlay (`.dw-home-loader`, `z-index: 60`) rendered exclusively on `/`.
   - Displays DATAWIZ/NMIT branding, animated progress bar (`tabular-nums`), and stage status.
   - Auto-completes in ~2.4s, or **instantly reveals** the Home page with zero delay when the user double left-clicks anywhere on the overlay (`onDoubleClick`).
2. **Asymmetric 12-Column Bento Hero**
   - **Left (7 cols):** `NMIT / EST. 2021` metadata line, `DATAWIZ` display headline, official tagline (`Discover. Analyze. Conquer.`), bio (`Data Analytics Club turning data into impact — Hackathons • AI • Analytics • Innovation`), and CTAs (`/events`, `/about`).
   - **Right (5 cols):** Interactive **Club Focus Console** with tabs (`ML & Deep Learning`, `BI & Analytics`, `NLP & GenAI`) showing numbered workflow steps and tech stacks.
   - **Impact Telemetry Strip:** 4-card metrics row (`500+` members, `30+` workshops, `12+` datathons, `25+` projects).
3. **Major Events & Programs (7/5 Split)**
   - Anchors the flagship `DW HN — DataWiz HackNight` in a 7-column showcase panel, with companion programs (`Agentic AI & ML Series`, `DSA, DW ORNT & DW REQ 2.0`) stacked in 5 columns, linking to `/events`.
4. **Achievement Highlights**
   - 3-column bento cards highlighting competition podium finishes, campus-wide data literacy reach, and open-source capstone builds.
5. **Quick Navigation & Official Social Handles**
   - **Quick Navigation:** Full-width 3-column grid (`lg:grid-cols-3`) linking directly to `/about`, `/events`, `/team`, `/gallery`, `/seniors`, and `/contact`.
   - **Official Social Media Handles (Last Row Above Footer):** Dedicated 4-column row (`lg:grid-cols-4`) directly above the footer with external links (`target="_blank" rel="noopener noreferrer"`) for Instagram (`@datawiz_nmit`), LinkedIn, GitHub, and Email.

### B. About Us Page (`/about`) — `frontend/src/pages/About/About.jsx` & `About.css`
1. **Asymmetric Header & Club Profile**
   - Introduces DATAWIZ at NMIT alongside a `Club Profile` dossier card (`Chapter`, `Established`, `Core Domains`, `Location`).
2. **Vision & Mission**
   - Side-by-side accent-bordered bento cards (`border-l-brand-light` and `border-l-brand-accent`) presenting the club's Vision and Mission statements.
3. **Club History Timeline**
   - Chronological 4-milestone grid (`2021` to `Present`) with `tabular-nums` year badges and indices.
4. **Core Objectives**
   - 6 numbered (`01`–`06`) objective cards covering practical skill building, project-first learning, competitions, senior-junior mentorship, industry exposure, and ethical AI.
5. **Quick Navigation & Official Social Media**
   - 3-column **Quick Navigation** grid linking to `/`, `/events`, `/team`, `/gallery`, `/seniors`, and `/contact`, followed by a dedicated 4-column **Official Social Media** row directly above the footer.

---

## 3. Existing Tech Stack & Routes

Located in `frontend/package.json`:
- **Framework:** React `19.3.1` (`react-router-dom` `7.18.7`)
- **Build Tool:** Vite `8.4.3`
- **Styling:** Tailwind CSS `4.3.5` (`@tailwindcss/vite`)
- **Icons:** `lucide-react` `1.91.0` (plus inline SVGs for Instagram, LinkedIn, and GitHub brand icons)

### Existing Routes (`frontend/src/App.jsx` & `Navbar.jsx`)
| Section | Route | Page Component |
|---|---|---|
| Home | `/` | `pages/Home/Home.jsx` |
| About | `/about` | `pages/About/About.jsx` |
| Events | `/events` | `pages/Events/Events.jsx` |
| Team | `/team` | `pages/Team/Team.jsx` |
| Gallery | `/gallery` | `pages/Gallery/Gallery.jsx` |
| Seniors | `/seniors` | `pages/Seniors/Seniors.jsx` |
| Contact | `/contact` | `pages/Contact/Contact.jsx` |

---

## 4. Design System & UI Standards Applied

Defined in `frontend/src/index.css` and refined with `frontend-design`, `ui-design-system`, and `emil-design-eng`:
- **Theme Tokens (`@theme`):**
  - `--color-brand-primary`: `#9333ea` | `--color-brand-secondary`: `#2449db` | `--color-brand-accent`: `#38bdf8`
  - `--color-brand-light`: `#a855f7` | `--color-brand-dark`: `#5818a8`
  - `--color-page`: `#09090f` | `--color-surface`: `#15101f`
  - `--color-content`: `#ffffff` | `--color-muted`: `#b8b4c7` | `--color-line`: `#38234e`
- **Styling & Motion Rules:**
  - Scoped CSS classes only (`.dw-home-*`, `.dw-about-*`, `.dw-bento-card`); zero global selectors in page CSS.
  - Top-edge hairline highlights (`::before` radial gradient) and crisp `1px` borders for surface elevation.
  - `tabular-nums` and monospace labels for stats, metrics, and numbered indices.
  - Custom `cubic-bezier(0.23, 1, 0.32, 1)` ease-out transitions under `200ms`, `scale(0.97)` button press feedback, `focus-visible` outlines, and `@media (prefers-reduced-motion: reduce)` support.

---

## 5. Content & Data Checklist (Before Final Merge)

- [x] Official DATAWIZ tagline (`Discover. Analyze. Conquer.`), bio, and Instagram (`@datawiz_nmit`) synced
- [x] Official logo saved to `frontend/public/images/branding/datawiz-logo.png`
- [ ] Confirm/customize Club History milestones, Vision, Mission, and Objectives copy in `frontend/src/data/homeAboutData.js`
- [ ] Replace placeholder LinkedIn, GitHub, and Email URLs with verified official club links
