# Bathakari Vishnu — Architectural Engineering Portfolio

Personal developer portfolio for **Bathakari Vishnu** (`B.Tech CSE '27 | AI-Enabled Full-Stack & Cloud Software Engineer`), built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Three.js**.

---

## Implemented Highlights

- **Daylight Editorial Theme + Dark Mode:** Default **Architectural Alabaster** light theme (`#FAFAF8`) paired with an **Obsidian Studio** dark mode toggle (`localStorage` persisted via `useTheme`).
- **Two-Stage Entry Cover Gate:** Opening cover card (`EntryCoverGate`) with return-to-cover support (`BV · 27` / `Cover` in navbar).
- **Shareable Hash Routing:** URL hash state syncing (`#workspace`, `#projects`, `#architecture`, `#experience`, `#leadership`, `#certifications`, `#contact`, and `#case/<slug>`) supporting browser Back/Forward and one-click **Share Case** links.
- **Tiered `2 + 4` Showcase & Contrast Band Rhythm:**
  - Flagship `2 + 4` project hierarchy (`ProjectsGrid`) featuring **QuantumViz** (live 3D Bloch Sphere) & **Satellite Disaster AI** in wide split showcase cards, paired with **PhantomGuard**, **wIoT**, **PerformanceScale**, and **winSpark**
  - High-contrast full-bleed **How I Design Systems** Indigo band (`EngineeringPrinciplesBand`) linking architectural decisions directly to project Case Studies
  - **Instrument Serif** editorial pairing alongside **Space Grotesk**, **Plus Jakarta Sans**, and **JetBrains Mono**
- **Visual Interactive Case Studies (`ProjectCaseStudyView`):**
  - `Gap Identified → Engineered Fix` visual split comparison
  - Interactive animated 4-stage node graph (`ArchitectureBlueprint` with **Trace Data Flow** animation)
  - Dedicated interactive mini-labs for every project (`ProjectVisualLab` + procedural Three.js `BlochSphereWidget` for QuantumViz)
  - Auto-advancing screenshot slideshows (pauses on hover and respects `prefers-reduced-motion`), miniature visual thumbnail strip, embedded Google Drive demo videos, and single conditional CTA (`Launch Live App ↗` vs. `View Source on GitHub ↗`)
- **Architecture & Experience:**
  - **Cross-Highlighted Tech Stack Matrix (`ArchitectureMatrix`):** 4 engineering layers with project cross-filtering and hover proof tracing directly to Case Studies
  - Internships showcase (`BrainyMed` featuring `winSpark` & `wIoT`, `APSSDC`, `Pantech.ai`) with click-to-inspect `ExperienceModal` and verified certificates
  - Interactive Leadership Impact Spotlight (`GSA '26`, `AQVH 2nd Prize`, `TalentAP Top 40 & Lendi Finalist`, `Eagers Coding Club & 24-Hr Hackathon`)
  - Filterable Certifications table with desktop hover previews, full-screen `CertificateLightbox`, and `"Coming Soon!"` state for upcoming credentials (`GSA 2026`)
- **Direct Contact Form (`ActionFooter`):** Inline Web3Forms email delivery straight to your inbox with pre-filled Gmail / Mail App fallback, copyable email (`bv793123@gmail.com`), phone link, and resume PDF link.

---

## Commands (`D:\My_Portfolio`)

```powershell
# 1. Navigate to workspace
cd D:\My_Portfolio

# 2. Install dependencies (first time / fresh clone)
npm install

# 3. Start local dev server (http://localhost:5173/)
npm run dev

# 4. Run TypeScript check without emitting files
npx tsc -b --noEmit

# 5. Build production bundle (dist/)
npm run build

# 6. Preview production build locally (http://localhost:4173/)
npm run preview
```

---

## Deployment Checklist (Vercel / Netlify / Root Domain)

This repository uses root-relative asset paths (`base: '/'` in `vite.config.ts`). Deploy the `dist/` directory on **Vercel** or **Netlify** (or a root domain such as `<username>.github.io`) with:

- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

### Post-Deployment Checks
1. **Web3Forms Allowed Domain:** In your [Web3Forms](https://app.web3forms.com/) form settings, update **Website URL** from `localhost` to your live production domain (or enable all domains) so production form submissions succeed without domain blocks.
2. **Test Key Flows Live:** Verify Cover Gate → Workspace → Case Study deep link (`#case/quantumviz`), Light/Dark toggle, Resume PDF (`Bathakari Vishnu resume.pdf`), Certificate Lightbox, and sending one test message from the live contact form.

---

## Updating Content & Assets

- **Central Configuration:** [`src/data/portfolio.ts`](src/data/portfolio.ts) controls `PROFILE`, `PROJECTS`, `EXPERIENCES`, `LEADERSHIP_ITEMS`, `EDUCATION`, and `CERTIFICATES`.
- **Static Assets (`public/`):**
  - Portrait photo: `public/images/vishnu-portrait.jpg`
  - Resume PDF: `public/Bathakari Vishnu resume.pdf`
  - Project screenshots: `public/screenshots/<project-folder>/`
  - Certificates: `public/certificates/`

---

## Project Structure

```text
D:\My_Portfolio
├── .gitignore
├── index.html                    # Fonts, OpenGraph/Twitter meta, BV SVG favicon, theme init
├── package.json
├── vite.config.ts
├── public/
│   ├── Bathakari Vishnu resume.pdf
│   ├── images/                   # vishnu-portrait.jpg
│   ├── screenshots/              # Per-project UI screenshots
│   └── certificates/             # Verified certificates (PNG / JPEG)
└── src/
    ├── App.tsx                   # Stage routing & URL hash synchronization
    ├── index.css                 # Tailwind v4 tokens (Light Alabaster & Dark Obsidian)
    ├── main.tsx
    ├── hooks/
    │   └── useTheme.ts
    ├── data/
    │   └── portfolio.ts          # All portfolio content, URLs, & Web3Forms key config
    └── components/
        ├── ActionFooter.tsx
        ├── ArchitectureBlueprint.tsx
        ├── ArchitectureMatrix.tsx
        ├── BlochSphereWidget.tsx
        ├── CertificateLightbox.tsx
        ├── CertificationsSection.tsx
        ├── CustomCursor.tsx
        ├── EngineeringPrinciplesBand.tsx
        ├── EntryCoverGate.tsx
        ├── ExperienceModal.tsx
        ├── ExperienceTimeline.tsx
        ├── HeroSection.tsx
        ├── LeadershipSection.tsx
        ├── Navbar.tsx
        ├── PortraitImage.tsx
        ├── ProjectCaseStudyView.tsx
        ├── ProjectVisualLab.tsx
        ├── ProjectsGrid.tsx
        ├── ScrollProgressBar.tsx
        ├── ScrollReveal.tsx
        └── ThemeToggle.tsx
```
