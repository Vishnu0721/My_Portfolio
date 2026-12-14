# Bathakari Vishnu — Daylight Editorial Architectural Portfolio

Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Three.js**.

## Key Features
- **Daylight Editorial ("Architectural Alabaster")** light default theme + **Obsidian Studio** dark mode toggle persisted in `localStorage`
- **Two-Stage Entry Gate** (`EntryCoverGate`) with return-to-cover support (`BV // 27` / `← Cover`)
- **Custom Context-Aware Cursor** (`Open Case →`, `View Credential`, magnetic link feedback) + top scroll-progress hairline bar
- **Interactive 3D Bloch Sphere** (`H`, `X`, `Z`, `|0⟩` gates) adapting to Light & Dark themes
- **Full-Page Split Case Studies** (`ProjectCaseStudyView`) with interactive screenshot slideshows (`01 / 03`, arrows, dots, auto-play) and conditional single primary CTA (`Launch Live App ↗` vs `View Source on GitHub ↗`)
- **Interactive Certificate Lightbox** modal (`CertificateLightbox`) for inspecting credentials in full screen

---

## Complete Commands to Run (`D:\My_Portfolio`)

### 1. Open Project Directory
```powershell
cd D:\My_Portfolio
```

### 2. Install Dependencies (First time / fresh clone)
```powershell
npm install
```

### 3. Start Local Development Server (Hot Reload)
```powershell
npm run dev
```
Open the local URL printed in the terminal (default `http://localhost:5173/`).

### 4. Type-Check Only (Without Building)
```powershell
npx tsc -b --noEmit
```

### 5. Build for Production (`dist/`)
```powershell
npm run build
```

### 6. Preview Production Build Locally
```powershell
npm run preview
```
Serves `dist/` locally (default `http://localhost:4173/`).

---

## Where to Upload Assets & Update Details

### A. Images, Resume & Certificates (`D:\My_Portfolio\public\`)

1. **Portrait Photo (`public\images\`):**
   - Already present: `public/images/vishnu-portrait.jpg.png`
   - To replace, overwrite that file or drop `vishnu-portrait.jpg` / `.png` / `.jpeg` inside `public/images/`.

2. **Resume PDF (`public\`):**
   - Already present: `public/Vishnu_resume.pdf`
   - Replace `public/Vishnu_resume.pdf` whenever you update your resume (keep the exact filename).

3. **Project Screenshots (`public\screenshots\`):**
   Drop up to 3 `.png` screenshots per project using these exact filenames:
   - **QuantumViz:** `quantumviz-1.png`, `quantumviz-2.png`, `quantumviz-3.png`
   - **Satellite Disaster Monitoring:** `disaster-monitoring-1.png`, `disaster-monitoring-2.png`, `disaster-monitoring-3.png`
   - **PhantomGuard:** `phantomguard-1.png`, `phantomguard-2.png`, `phantomguard-3.png`
   - **wIoT:** `wiot-1.png`, `wiot-2.png`, `wiot-3.png`
   - **winSpark:** `winspark-1.png`, `winspark-2.png`, `winspark-3.png`
   - **PerformanceScale:** `performancescale-1.png`, `performancescale-2.png`, `performancescale-3.png`

4. **Certificate Images (`public\certificates\`):**
   Drop certificate `.png` files using these exact filenames:
   - `nptel-iot.png` — NPTEL Internet of Things (Elite + Silver, 82%)
   - `nptel-se.png` — NPTEL Introduction to Software Engineering (Elite + Silver, 82%)
   - `nptel-oop.png` — NPTEL Object-Oriented Programming (Elite + Silver, 76%)
   - `gsa-2026.png` — Google Student Ambassador 2026 — Semester 2
   - `aqvh-2nd.png` — AQVH National Quantum Computing Hackathon — 2nd Prize
   - `infosys-java.png` — Infosys Springboard — Java
   - `gfg-js.png` — GeeksforGeeks — JavaScript
   - `codechef-python.png` — CodeChef — Python (500+ Problems Solved)
   - `coursera.png` — Coursera — Verified Specialization

---

### B. Profile Links, Project URLs & Text Content (`src\data\portfolio.ts`)

All portfolio content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts):

- **`PROFILE`** (lines ~100–138):
  - Update `links.codechef` (add your exact CodeChef handle URL)
  - Update `links.coursera` (add your public Coursera profile/credential URL if desired; currently scrolls to `#certifications`)
  - Verify `email`, `phone`, `links.github`, `links.linkedin`, `coverBio`, and `telemetryChips`.
- **`PROJECTS`** (lines ~146+):
  - For each project (`quantumviz`, `disaster-monitoring`, `phantomguard`, `wiot`, `winspark`, `performancescale`):
    - Update `githubUrl` with the project's specific repository URL (e.g. `https://github.com/Vishnu0721/<repo-name>`).
    - Set `liveUrl: 'https://...'` if deployed so the Case Study shows **`Launch Live App ↗`**. Leave `liveUrl: ''` empty to show **`View Source on GitHub ↗`**.
    - Add or remove entries in `screenshots` if a project has fewer or more than 3 screenshots.
- **`ARCHITECTURE_LAYERS`**, **`EXPERIENCES`**, **`LEADERSHIP_ITEMS`**, **`EDUCATION`**, **`CERTIFICATES`**:
  - Edit or add new internships, hackathon wins, skills, or certificates directly in those arrays.

---

## Project Structure
```text
D:\My_Portfolio
├── index.html
├── package.json
├── vite.config.ts
├── public/
│   ├── images/              # vishnu-portrait.jpg.png
│   ├── screenshots/         # Drop <project-slug>-1..3.png here
│   ├── certificates/        # Drop <certificate-id>.png here
│   └── Vishnu_resume.pdf    # Resume PDF
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── hooks/
    │   └── useTheme.ts
    ├── data/
    │   └── portfolio.ts     # All editable profile, project & certificate details
    └── components/
        ├── ActionFooter.tsx
        ├── ArchitectureBlueprint.tsx
        ├── ArchitectureMatrix.tsx
        ├── BlochSphereWidget.tsx
        ├── CertificateLightbox.tsx
        ├── CertificationsSection.tsx
        ├── CustomCursor.tsx
        ├── EntryCoverGate.tsx
        ├── ExperienceTimeline.tsx
        ├── HeroSection.tsx
        ├── LeadershipSection.tsx
        ├── Navbar.tsx
        ├── PortraitImage.tsx
        ├── ProjectCaseStudyView.tsx
        ├── ProjectsGrid.tsx
        ├── ScrollProgressBar.tsx
        ├── ScrollReveal.tsx
        └── ThemeToggle.tsx
```

## Deployment (Vercel / Netlify / GitHub Pages Root)
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
