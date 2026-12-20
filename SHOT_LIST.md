# Portfolio Screenshot & Loop Capture Shot List

Capture clean, frameless `16:10` screenshots (`1600×1000` or `1920×1200`) using Chrome DevTools **Capture screenshot** (or fullscreen kiosk mode `F11`) so **no Windows taskbar, Chrome tabs, URL bar, or browser extension icons** appear in the raw PNG/WebP files.

---

## Global Capture Standards

- **Resolution:** `1600×1000` (`16:10` exact ratio matching `ProjectMedia`) at `1×` or `2×` DPR, saved as optimized `.webp` or `.png` under `public/screenshots/`.
- **Optional Hover Video Loops (Tier-2 / Tier-1 cards):** `5–8s` silent `.webm` / `.mp4` (`< 2.5 MB` each) paired with a crisp `.webp` / `.png` poster (`hoverVideo` slot in `src/data/portfolio.ts`).
- **Always Hide:** Windows taskbar, Chrome bookmark/tab bars, right-edge browser extension floating buttons (e.g. AITOPIA icon), and debug terminals.
- **Theme Guidance:** Match the host app's native theme (`Dark` for QuantumViz & winSpark logs; crisp `Light` for Disaster AI, PhantomGuard dashboards, and wIoT).

---

## Project-by-Project Audit & Capture Targets

### 1. **QuantumViz** (`featured: true`)
- **Current Status:** `105553.png` and `105641.png` show the live UI cleanly, currently inset-cropped via `ProjectMedia` (`top: 4.5, bottom: 5.5`) to remove the Chrome address bar and Windows 11 taskbar.
- **Recapture Priority:** Medium.
- **Ideal Shots to Replace With:**
  1. `01-bloch-sphere.png`: **Dark theme** full 3D canvas rendering an entangled 2-qubit or 3-qubit Bell/GHZ circuit **with the Bloch spheres visibly rendered above the fold** (currently `105553.png` mostly shows the OpenQASM input form above the spheres!).
  2. `02-fidelity-chart.png`: Step-by-step gate execution + Plotly depolarization/purity chart in one clean `16:10` viewport.

---

### 2. **wIoT — Centralized IoT Device Monitoring** (`featured: true` · Live URL)
- **Current Status (Flagged Weak Crop):** `114530.png` shows the marketing landing screen (`my.wiot.app`) with Chrome tabs (`top: 8.5`), taskbar (`bottom: 5`), and a right-edge extension icon (`right: 2.5`).
- **Recapture Priority:** **High.**
- **Ideal Shots to Replace With:**
  1. `01-fleet-noc.png` (**Light mode**): Logged-in **live Edge Device Fleet Console** showing 4–8 connected devices, CPU/memory/heartbeat telemetry badges, and Online/Warning indicators.
  2. `02-cep-remote-ops.png`: CEP threshold alert rule table paired with remote OS action controls (`Restart`, `OTA Update`, `RDP`).
  3. **Optional Video Loop (`wiot-loop.webm`):** `6s` clip showing live telemetry changing when triggering a CPU alert or remote action.

---

### 3. **Satellite-Based Disaster Monitoring & Alert System** (`featured: true`)
- **Current Status (Flagged Weak Shot):** `page 1.png` is the portal **Sign-In screen**, which gives zero technical signal as a portfolio lead image (`previewScreenshotIndex: 4` temporarily surfaces `page 5.png` on the flagship card instead).
- **Recapture Priority:** **High.**
- **Ideal Shots:**
  1. Remove/demote `page 1.png` (Sign-In screen) from the deck once replaced, or capture **clean `16:10` frameless** versions (`no Chrome tabs, no taskbar`) of:
     - `page 5` (`Analyze Image` → Cyclone `96%` confidence + `SNS` alert dispatch)
     - `page 6` (`Disaster Map` across India showing Flood/Fire/Cyclone markers)
     - `page 2` (`Operations Dashboard`) and `page 8` (`DynamoDB + SNS Audit Log`).

---

### 4. **PhantomGuard — Retail Phantom Stock-Out Detection** (`Tier 2`)
- **Current Status (Flagged Tight Crop & Chrome Bar):** `110329.png` has Chrome URL bar + extension icon + zoomed typography where the right panel clips tightly (`Mail setup needed` yellow warning pill visible in header).
- **Recapture Priority:** **High.**
- **Ideal Shots to Replace With:**
  1. `01-sla-triage.png` (**Light mode**, clean `16:10` at `100%` zoom without URL bar): Replace the marketing hero with the dense **Executive Overview / SLA Triage Queue** (`111532.png` cleanly framed without taskbar) so the card proves real retail ML charts immediately.
  2. `02-divergence-roi.png`: Clean LightGBM demand-vs-POS divergence plot + interactive ROI savings calculator (`111901.png` cleanly framed).
  3. **Optional Hover Loop (`phantomguard-hover.webm`):** `5s` clip switching tabs between `SKU Risk` and `ROI Calculator`.

---

### 5. **PerformanceScale — Biometric Shoe Kiosk** (`Tier 2`)
- **Current Status:** `141144.png` shows the clean light biometric readout cleanly (`175.0 cm`, `60.0 kg`, `19.6 BMI`) after cropping top URL bar (`4.5%`) and right extension icon (`2.5%`).
- **Recapture Priority:** Low–Medium.
- **Ideal Shots:** Re-capture `141144.png`, `141158.png`, and `141220.png` (MediaPipe AR shoe try-on) cleanly without the top Chrome bar or right extension icon.

---

### 6. **winSpark — Windows Automation & AI Observation** (`Tier 2`)
- **Current Status (Flagged Near-Blank Shot):** `134759.png` shows an **empty selected-window screen** (~70% blank white pane) with Windows title bar and taskbar visible.
- **Recapture Priority:** **Critical (Highest Priority).**
- **Ideal Shots to Replace With:**
  1. `01-active-automation.png`: Active WPF desktop shell **with the left active-windows list populated**, **WhatsApp target selected**, **webhook listener status green**, and **OCR target-verification check log visible** so the UI looks dense and purposeful.
  2. `02-ocr-audit.png`: SQLite execution audit log + AI orchestration trace showing passed vs. blocked dispatch checks.
