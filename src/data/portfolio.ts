export type RoleLens =
  | 'All Systems'
  | 'Full-Stack & Cloud'
  | 'Applied AI & Simulation';

export interface ProfileConfig {
  monogram: string;
  navMonogram: string;
  name: string;
  shortName: string;
  headline: string;
  subtitle: string;
  rolePositioning: string;
  statusPill: string;
  coordinates: string;
  cohortTag: string;
  location: string;
  coverBio: string;
  email: string;
  phone: string;
  phoneHref: string;
  web3formsAccessKey: string;
  portraitCandidates: string[];
  resumePdfUrl: string;
  links: {
    github: string;
    linkedin: string;
    codechef: string;
    codechefBadge: string;
  };
}

export interface DataFlowNode {
  stage: string;
  detail: string;
  accent: 'primary' | 'secondary' | 'tertiary';
}

export interface CropInset {
  top?: number;
  right?: number;
  bottom?: number;
  left?: number;
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
  viewLabel: string;
  focalPoint?: string;
  inset?: CropInset;
  videoSrc?: string;
  posterSrc?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  domainBadge: string;
  featured: boolean;
  previewScreenshotIndex?: number;
  hoverVideo?: {
    src: string;
    type?: 'video/webm' | 'video/mp4';
    poster: string;
  };
  lenses: Exclude<RoleLens, 'All Systems'>[];
  badges: Array<{
    label: string;
    tone: 'primary' | 'secondary' | 'tertiary';
  }>;
  valueProp: string;
  hookLine: string;
  problemStatement: string;
  summary: string;
  stack: string[];
  githubUrl: string;
  /**
   * Leave empty string '' if not yet deployed to render "View Source on GitHub ↗".
   * Populate with a live deployment URL to switch the Case Study CTA to "Launch Live App ↗".
   */
  liveUrl?: string;
  demoVideo?: {
    label: string;
    driveUrl: string;
    embedUrl: string;
  };
  screenshots: ProjectScreenshot[];
  architectureDiagram: DataFlowNode[];
  engineeringBreakdown: string[];
  telemetryMetrics: Array<{
    label: string;
    value: string;
  }>;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  featured?: boolean;
  summary: string;
  timelineHighlights?: string[];
  highlights: string[];
  stack: string[];
  linkedProjectIds?: string[];
  certificatePath?: string;
  certificateTitle?: string;
  certificateBadge?: string;
}

export interface LeadershipItem {
  title: string;
  organization: string;
  badge: string;
  tone: 'primary' | 'secondary' | 'tertiary';
  description: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  badge: string;
  scoreOrMeta: string;
  imagePath: string;
  category:
  | 'Academic & NPTEL'
  | 'Hackathon & Leadership'
  | 'Internship & Cloud'
  | 'Industry & Coding';
  description: string;
  comingSoon?: boolean;
  highlight?: boolean;
}

/**
 * Centralized Portfolio Configuration
 * -----------------------------------
 * Update profile URLs, live deployment URLs (`liveUrl`), project screenshots,
 * and certificate image paths below.
 */
/**
 * Resolve any public asset path safely across root (`/`) and subpath
 * deployments (e.g. GitHub Pages `/My_Portfolio/` via Vite `base: './'`).
 */
export function assetUrl(path: string): string {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  let decoded = cleanPath;
  try {
    decoded = decodeURI(cleanPath);
  } catch {
    decoded = cleanPath;
  }
  return encodeURI(`${normalizedBase}${decoded}`);
}

export const PROFILE: ProfileConfig = {
  monogram: 'BV · SYS.27',
  navMonogram: 'BV · 27',
  name: 'Bathakari Vishnu',
  shortName: 'B. Vishnu',
  headline:
    'Building intelligent full-stack systems, cloud pipelines, and interactive simulations.',
  subtitle:
    'AI-Enabled Full-Stack & Cloud Software Engineer crafting resilient APIs, AWS event-driven architectures, and real-time AI/quantum interfaces.',
  rolePositioning: "B.Tech CSE '27 • AI-Enabled Full-Stack & Cloud Software Engineer",
  statusPill: 'Open to SDE & Applied AI Roles • Class of 2027',
  coordinates: 'Visakhapatnam, Andhra Pradesh, India',
  cohortTag: 'CLASS OF 2027 • GVPCDPGC',
  location: 'Visakhapatnam, Andhra Pradesh, India',
  coverBio:
    "Final-year Computer Science undergraduate (CGPA 8.3) engineering resilient full-stack applications, AWS event-driven cloud pipelines, and applied AI & quantum simulation tools. National Hackathon 2nd Prize winner, Google Student Ambassador '26, and 500+ DSA problem solver.",
  /** Single source of truth for direct contact email across footer, mailto & Web3Forms UI */
  email: 'bv793123@gmail.com',
  phone: '+91 9848279925',
  phoneHref: 'tel:+919848279925',
  /**
   * Free Web3Forms access key bound to PROFILE.email (get yours at https://web3forms.com).
   * Paste directly here or set VITE_WEB3FORMS_ACCESS_KEY in .env.
   */
  web3formsAccessKey:
    (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env
      ?.VITE_WEB3FORMS_ACCESS_KEY || 'de04f637-ca1a-43ab-aa58-b721d6146b74',
  portraitCandidates: [
    '/images/vishnu-portrait.jpg',
    '/images/vishnu-portrait.png',
    '/images/vishnu-portrait.jpeg',
  ],
  resumePdfUrl: '/Bathakari%20Vishnu%20resume.pdf',
  links: {
    github: 'https://github.com/Vishnu0721',
    linkedin: 'https://www.linkedin.com/in/bathakari-vishnu-725684294/',
    codechef: 'https://www.codechef.com/users/vishnu_3307',
    codechefBadge: '500+ Problems Solved',
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'phantomguard',
    slug: 'phantomguard',
    title: 'PhantomGuard — Retail Phantom Stock-Out Detection System',
    shortTitle: 'PhantomGuard',
    domainBadge: 'Applied ML & Retail Ops',
    featured: false,
    lenses: ['Applied AI & Simulation', 'Full-Stack & Cloud'],
    badges: [
      { label: 'Top 40 National Hackathon', tone: 'secondary' },
      { label: '79% Accuracy & Precision', tone: 'tertiary' },
    ],
    valueProp:
      'Hybrid anomaly & LightGBM forecasting engine eliminating silent retail shelf stock-outs.',
    hookLine:
      'Your inventory DB says 14 left. The shelf is empty. Flags silent retail stock-outs at 79% precision.',
    problemStatement:
      'Retailers often believe an item is in stock when it is actually missing from the shelf, which quietly loses sales and prevents automated reorder triggers.',
    summary:
      'Hybrid anomaly detector and LightGBM demand-forecasting engine trained on injected faults and real positive cases, powering a 6-page Streamlit dashboard with role-based access, SLA case tracking, and an ROI savings calculator.',
    stack: ['Python', 'LightGBM', 'Streamlit', 'Scikit-Learn'],
    githubUrl: 'https://github.com/Vishnu0721/PhantomGuard',
    liveUrl: '',
    demoVideo: {
      label: 'Concept Explanation Video',
      driveUrl:
        'https://drive.google.com/file/d/1RISzPQU2SBr_nEO9TkVGN1JHENePSzYB/view?usp=sharing',
      embedUrl: 'https://drive.google.com/file/d/1RISzPQU2SBr_nEO9TkVGN1JHENePSzYB/preview',
    },
    screenshots: [
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 110329.png',
        caption: 'PhantomGuard operational overview & role-based landing console',
        viewLabel: '01 · Platform Overview',
        focalPoint: 'left top',
        inset: { top: 5.5, right: 2, bottom: 2, left: 0 },
      },
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 111532.png',
        caption: 'Executive SLA triage queue & phantom stock-out risk detection',
        viewLabel: '02 · SLA Triage Console',
        focalPoint: 'left top',
        inset: { top: 5.5, right: 2, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 111746.png',
        caption: 'LightGBM demand-vs-POS divergence & anomaly scoring view',
        viewLabel: '03 · Demand Divergence Core',
        focalPoint: 'center top',
        inset: { top: 5.5, right: 2, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 111807.png',
        caption: 'Store-level inventory health & injected fault evaluation',
        viewLabel: '04 · Store Inventory Health',
        focalPoint: 'center top',
        inset: { top: 5.5, right: 2, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 111819.png',
        caption: 'SKU risk prioritization & threshold alert breakdown',
        viewLabel: '05 · SKU Risk Breakdown',
        focalPoint: 'center top',
        inset: { top: 5.5, right: 2, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 111835.png',
        caption: 'Case lifecycle tracking & store manager audit assignment',
        viewLabel: '06 · Case Audit Tracker',
        focalPoint: 'center top',
        inset: { top: 5.5, right: 2, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 111849.png',
        caption: 'Model precision/accuracy telemetry & diagnostic metrics',
        viewLabel: '07 · Model Diagnostics',
        focalPoint: 'center top',
        inset: { top: 5.5, right: 2, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 111901.png',
        caption: 'Interactive annual ROI & shrinkage recovery savings calculator',
        viewLabel: '08 · ROI Savings Calculator',
        focalPoint: 'center top',
        inset: { top: 5.5, right: 2, bottom: 5, left: 0 },
      },
    ],
    architectureDiagram: [
      {
        stage: 'POS & Inventory Stream',
        detail: 'Ingests SKU velocity, on-hand counts & fault injections',
        accent: 'primary',
      },
      {
        stage: 'LightGBM + Anomaly Core',
        detail: 'Detects divergence between expected demand & zero sales',
        accent: 'tertiary',
      },
      {
        stage: 'SLA Triage Engine',
        detail: 'Assigns priority scores & role-scoped store actions',
        accent: 'secondary',
      },
      {
        stage: '6-Page Ops Console',
        detail: 'RBAC views, case tracker & interactive ROI calculator',
        accent: 'primary',
      },
    ],
    engineeringBreakdown: [
      'Predicted expected SKU sales with a LightGBM model trained on historical store velocity and compared against live POS sales to flag missing shelf inventory.',
      'Added a second anomaly-detection layer trained on known fault patterns alongside the forecasting model to catch both obvious and subtle phantom stock-outs (79% accuracy & precision).',
      'Built an operational Streamlit dashboard where store staff investigate flagged items, resolve SLA cases, and track ROI; led the team to place Top 40 in a national hackathon.',
    ],
    telemetryMetrics: [
      { label: 'Precision / Acc', value: '79% Verified' },
      { label: 'Recognition', value: 'Top 40 Hackathon' },
      { label: 'Core Model', value: 'LightGBM + Anomaly' },
    ],
  },
  {
    id: 'wiot',
    slug: 'wiot',
    title: 'wIoT — Centralized IoT Device Monitoring & Remote Management',
    shortTitle: 'wIoT Fleet Control',
    domainBadge: 'Real-Time Systems & Sockets',
    featured: true,
    lenses: ['Full-Stack & Cloud'],
    badges: [
      { label: 'Live Portal', tone: 'secondary' },
      { label: 'CEP Alert Engine', tone: 'primary' },
    ],
    valueProp:
      'Bidirectional WebSocket fleet console with Complex Event Processing and remote OS dispatch.',
    hookLine:
      'Monitor an entire edge fleet on one screen—filters single CPU spikes and dispatches remote restarts over Socket.IO.',
    problemStatement:
      'Distributed edge devices require deterministic telemetry ingestion and instant remote remediation without manual screen-by-screen checks or noisy false-alarm spikes.',
    summary:
      'Multi-service edge fleet monitoring platform featuring Complex Event Processing (CEP) threshold alerts and webhook-driven remote OS commands (Restart, OTA Update, RDP) over persistent bidirectional sockets.',
    stack: ['React', 'FastAPI', 'Socket.IO', 'Webhooks'],
    githubUrl: 'https://github.com/Vishnu0721/WIOT',
    liveUrl: 'https://my.wiot.app/',
    screenshots: [
      {
        src: '/screenshots/wiot/Screenshot 2026-12-15 114530.png',
        caption: 'wIoT centralized edge device fleet dashboard & live telemetry status',
        viewLabel: '01 · Edge Fleet NOC',
        focalPoint: 'center top',
        inset: { top: 8.5, right: 2.5, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/wiot/Screenshot 2026-12-15 114544.png',
        caption: 'CEP threshold alert rules & remote OS webhook dispatch controls',
        viewLabel: '02 · Alerts & Remote Dispatch',
        focalPoint: 'center top',
        inset: { top: 8.5, right: 2.5, bottom: 5, left: 0 },
      },
    ],
    architectureDiagram: [
      {
        stage: 'Edge Telemetry Agents',
        detail: 'Streams CPU, thermal & heartbeat frames via Socket.IO',
        accent: 'primary',
      },
      {
        stage: 'CEP Threshold Engine',
        detail: 'Evaluates sliding-window anomalies & raises live alerts',
        accent: 'tertiary',
      },
      {
        stage: 'Webhook Command Bus',
        detail: 'Dispatches signed Restart, OTA Update & RDP actions',
        accent: 'secondary',
      },
      {
        stage: 'React Fleet NOC',
        detail: 'Live device topology, command logs & ACK state',
        accent: 'primary',
      },
    ],
    engineeringBreakdown: [
      'Built a centralized React fleet dashboard with persistent Socket.IO updates that refresh automatically on device state changes without manual polling.',
      'Implemented Complex Event Processing (CEP) alerts that trigger only when anomalies like high CPU usage persist across multiple checks, eliminating false alarms from single spikes.',
      'Enabled administrators to dispatch signed remote OS actions (Restart, OTA Update, RDP) directly from the console via webhook command buses.',
    ],
    telemetryMetrics: [
      { label: 'Transport', value: 'Persistent Socket.IO' },
      { label: 'Remote Ops', value: 'Restart / OTA / RDP' },
      { label: 'Alerting', value: 'CEP Rule Engine' },
    ],
  },
  {
    id: 'performancescale',
    slug: 'performancescale',
    title: 'PerformanceScale — Smart Biometric Shoe Recommendation Kiosk',
    shortTitle: 'PerformanceScale',
    domainBadge: 'Hardware IoT & AR Vision',
    featured: false,
    lenses: ['Applied AI & Simulation'],
    badges: [
      { label: 'AAVISHKAR / Infosys', tone: 'tertiary' },
      { label: 'Hardware + MediaPipe AR', tone: 'secondary' },
    ],
    valueProp:
      'Arduino biometric kiosk fused with Flask recommendation scoring & MediaPipe AR try-on.',
    hookLine:
      'Captures height, weight & BMI via Arduino sensors, ranks footwear in Flask, and overlays live MediaPipe AR try-on.',
    problemStatement:
      'In-store footwear shoppers frequently guess sizing and sole support without biometric or injury context, leading to discomfort and high retail return rates.',
    summary:
      'Physical biometric kiosk capturing height, weight, and BMI via Arduino sensors, computing footwear matches through a Flask ranking engine, and rendering real-time AR virtual try-on via MediaPipe.',
    stack: ['Arduino', 'Python Flask', 'MediaPipe', 'JavaScript'],
    githubUrl: 'https://github.com/Vishnu0721/Performance_Scale',
    liveUrl: '',
    demoVideo: {
      label: 'PerformanceScale Demo Video',
      driveUrl:
        'https://drive.google.com/file/d/1aoCqj6swHI1GLyQ2q1NVbg3SmuEWNl6R/view?usp=sharing',
      embedUrl: 'https://drive.google.com/file/d/1aoCqj6swHI1GLyQ2q1NVbg3SmuEWNl6R/preview',
    },
    screenshots: [
      {
        src: '/screenshots/Performance_Scale/Screenshot 2026-12-14 141144.png',
        caption: 'Biometric kiosk interface capturing height, weight & BMI telemetry',
        viewLabel: '01 · Biometric Sensor Capture',
        focalPoint: 'center top',
        inset: { top: 4.5, right: 2.5, bottom: 1, left: 0 },
      },
      {
        src: '/screenshots/Performance_Scale/Screenshot 2026-12-14 141158.png',
        caption: 'Flask ranking matrix matching biomechanics to footwear specs',
        viewLabel: '02 · Flask Ranking Engine',
        focalPoint: 'center top',
        inset: { top: 4.5, right: 2.5, bottom: 1, left: 0 },
      },
      {
        src: '/screenshots/Performance_Scale/Screenshot 2026-12-14 141220.png',
        caption: 'MediaPipe real-time AR virtual shoe try-on mirror',
        viewLabel: '03 · MediaPipe AR Overlay',
        focalPoint: 'center center',
        inset: { top: 4.5, right: 2.5, bottom: 1, left: 0 },
      },
    ],
    architectureDiagram: [
      {
        stage: 'Arduino Sensor Array',
        detail: 'Captures height, weight & derived BMI over serial bridge',
        accent: 'primary',
      },
      {
        stage: 'Flask Ranking Engine',
        detail: 'Matches biometric profile against footwear fit matrix',
        accent: 'tertiary',
      },
      {
        stage: 'MediaPipe Pose/Foot AR',
        detail: 'Tracks live keypoint anchors for virtual shoe overlay',
        accent: 'secondary',
      },
      {
        stage: 'Kiosk Web Display',
        detail: 'Interactive fit breakdown & real-time AR mirror',
        accent: 'primary',
      },
    ],
    engineeringBreakdown: [
      'Built an Arduino-powered biometric kiosk that automatically measures height and weight and calculates BMI.',
      'Created a Python Flask recommendation engine factoring in body measurements, sport played, and personal injury history.',
      'Integrated MediaPipe camera-based virtual try-on so shoppers preview shoes on their feet in real time; delivered for AAVISHKAR (in partnership with Infosys).',
    ],
    telemetryMetrics: [
      { label: 'Showcase', value: 'AAVISHKAR / Infosys' },
      { label: 'Sensors', value: 'Arduino Height + Weight' },
      { label: 'Vision', value: 'MediaPipe AR Overlay' },
    ],
  },
  {
    id: 'quantumviz',
    slug: 'quantumviz',
    title: 'QuantumViz — Multi-Qubit Bloch Sphere Visualizer',
    shortTitle: 'QuantumViz',
    domainBadge: 'Quantum Simulation & FastAPI',
    featured: true,
    lenses: ['Applied AI & Simulation', 'Full-Stack & Cloud'],
    badges: [
      { label: 'AQVH 2nd Prize', tone: 'tertiary' },
      { label: '3D Statevector Engine', tone: 'secondary' },
    ],
    valueProp:
      'Real-time OpenQASM circuit parser & partial-trace 3D Bloch sphere simulator.',
    hookLine:
      'Parse OpenQASM circuits into 3D Bloch spheres and watch entangled states and hardware noise evolve live.',
    problemStatement:
      'Multi-qubit entanglement and hardware noise effects are opaque in static diagrams. Students and engineers need an interactive way to inspect reduced qubit states and gate-by-gate fidelity loss.',
    summary:
      'Quantum circuit visualizer parsing OpenQASM into 3D Bloch spheres via partial-trace statevector simulation, paired with a FastAPI + Qiskit live API streaming gate-by-gate animations with noise and fidelity analysis.',
    stack: ['React', 'Three.js', 'Qiskit', 'FastAPI', 'Plotly.js', 'NumPy'],
    githubUrl: 'https://github.com/Vishnu0721/QuantumViz',
    liveUrl: '',
    demoVideo: {
      label: 'QuantumViz Demo Video',
      driveUrl:
        'https://drive.google.com/file/d/1bNfEFYgm8RGu_A50GRoUBPZnZ7qVdLBU/view?usp=sharing',
      embedUrl: 'https://drive.google.com/file/d/1bNfEFYgm8RGu_A50GRoUBPZnZ7qVdLBU/preview',
    },
    screenshots: [
      {
        src: '/screenshots/QuantumViz/Screenshot 2026-12-15 105553.png',
        caption: 'Multi-qubit 3D Bloch sphere canvas with live gate rotation & circuit controls',
        viewLabel: '01 · 3D Bloch Viewport',
        focalPoint: 'center top',
        inset: { top: 4.5, right: 0, bottom: 5.5, left: 0 },
      },
      {
        src: '/screenshots/QuantumViz/Screenshot 2026-12-15 105641.png',
        caption: 'OpenQASM parser, partial-trace statevector & fidelity analysis',
        viewLabel: '02 · Circuit & Fidelity View',
        focalPoint: 'center top',
        inset: { top: 4.5, right: 0, bottom: 5.5, left: 0 },
      },
    ],
    architectureDiagram: [
      {
        stage: 'OpenQASM Parser',
        detail: 'Validates multi-qubit gate syntax & builds circuit AST',
        accent: 'primary',
      },
      {
        stage: 'FastAPI + Qiskit Engine',
        detail: 'Computes statevectors, noise models & partial traces',
        accent: 'tertiary',
      },
      {
        stage: 'Fidelity & Density Metrics',
        detail: 'Streams step-wise Bloch coordinates + purity via Plotly',
        accent: 'secondary',
      },
      {
        stage: 'Three.js Bloch Renderer',
        detail: '60 FPS multi-qubit interactive 3D statevector canvas',
        accent: 'primary',
      },
    ],
    engineeringBreakdown: [
      'Built partial-trace density matrix reduction in NumPy/Qiskit so entangled multi-qubit circuits render per-qubit reduced Bloch vectors accurately.',
      'Designed gate-by-gate live playback allowing users to step through Hadamard, CNOT, Pauli, and phase rotations as the program executes.',
      'Added depolarization/noise simulation comparing ideal vs. noisy circuit reliability with Plotly diagnostic charts; won 2nd Prize at AQVH National Hackathon.',
    ],
    telemetryMetrics: [
      { label: 'Recognition', value: 'AQVH 2nd Prize' },
      { label: 'Simulation', value: 'Partial-Trace Statevector' },
      { label: 'Render Budget', value: '60 FPS WebGL Loop' },
    ],
  },
  {
    id: 'disaster-monitoring',
    slug: 'disaster-monitoring',
    title: 'Satellite-Based Disaster Monitoring & Alert System',
    shortTitle: 'Satellite Disaster AI',
    domainBadge: 'AWS Serverless & Vision AI',
    featured: true,
    previewScreenshotIndex: 4,
    lenses: ['Applied AI & Simulation', 'Full-Stack & Cloud'],
    badges: [
      { label: 'CLIP + MobileNetV2 Ensemble', tone: 'secondary' },
      { label: 'AWS Event-Driven', tone: 'primary' },
    ],
    valueProp:
      'Event-driven AWS geospatial pipeline classifying Flood, Fire, and Cyclone imagery.',
    hookLine:
      'Drop a satellite tile into S3; CLIP + MobileNetV2 classifies Flood, Fire, or Cyclone and triggers an SNS map alert.',
    problemStatement:
      'After a natural disaster, manual satellite image triage introduces critical delays. An automated cloud pipeline is needed to classify disaster signatures and dispatch geo-located alerts immediately.',
    summary:
      'Full-stack geospatial pipeline classifying satellite imagery into Flood, Fire, Cyclone, or Normal via a PyTorch CLIP + MobileNetV2 ensemble, triggering real-time map alerts through AWS S3, DynamoDB, SNS, and Lambda.',
    stack: [
      'React',
      'FastAPI',
      'PyTorch',
      'CLIP',
      'MobileNetV2',
      'AWS (S3, DynamoDB, SNS, Lambda)',
    ],
    githubUrl:
      'https://github.com/podruvenkatadevi/Satellite-based-disaster-monitoring-and-alert-system',
    liveUrl: '',
    screenshots: [
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/page 1.png',
        caption: 'Role-authenticated Disaster Monitoring System portal sign-in',
        viewLabel: '01 · Portal Sign-In',
        focalPoint: 'center center',
        inset: { top: 8.5, right: 0, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/page 2.png',
        caption: 'Disaster detection dashboard with severity breakdown & recent detections',
        viewLabel: '02 · Operations Dashboard',
        focalPoint: 'left top',
        inset: { top: 8.5, right: 0, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/page 3.png',
        caption: 'Satellite tile upload & live AWS inference analysis workspace',
        viewLabel: '03 · Tile Upload & Analysis',
        focalPoint: 'center top',
        inset: { top: 8.5, right: 0, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/page 4.png',
        caption: 'Multi-class confidence scoring & automated AWS S3 ingestion',
        viewLabel: '04 · Ensemble Confidence',
        focalPoint: 'center top',
        inset: { top: 8.5, right: 0, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/page 5.png',
        caption: 'PyTorch CLIP + MobileNetV2 Cyclone classification (96% confidence) & SNS dispatch',
        viewLabel: '05 · Classification & SNS Alert',
        focalPoint: 'center top',
        inset: { top: 8.5, right: 0, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/page 6.png',
        caption: 'Interactive disaster incident map across India (Flood, Fire, Cyclone)',
        viewLabel: '06 · Live Disaster Map',
        focalPoint: 'center center',
        inset: { top: 8.5, right: 0, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/page 7.png',
        caption: 'Historical incident reports table with severity filters & CSV export',
        viewLabel: '07 · Reports & Export',
        focalPoint: 'center top',
        inset: { top: 8.5, right: 0, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/page 8.png',
        caption: 'DynamoDB event log & AWS SNS real-time alert verification',
        viewLabel: '08 · AWS Event Audit',
        focalPoint: 'center top',
        inset: { top: 8.5, right: 0, bottom: 5, left: 0 },
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/page 9.png',
        caption: 'Classification metrics & model evaluation summary',
        viewLabel: '09 · Model Metrics',
        focalPoint: 'center center',
        inset: { top: 8.5, right: 0, bottom: 5, left: 0 },
      },
    ],
    architectureDiagram: [
      {
        stage: 'S3 Upload',
        detail: 'Satellite tile ingested to versioned S3 bucket trigger',
        accent: 'primary',
      },
      {
        stage: 'Lambda Inference',
        detail: 'CLIP + MobileNetV2 ensemble scores Flood/Fire/Cyclone',
        accent: 'tertiary',
      },
      {
        stage: 'DynamoDB Log',
        detail: 'Persists geo-coordinates, severity & confidence metadata',
        accent: 'primary',
      },
      {
        stage: 'SNS Alert',
        detail: 'Publishes real-time dispatch alerts & live map pins',
        accent: 'secondary',
      },
    ],
    engineeringBreakdown: [
      'Combined CLIP zero-shot semantic embeddings with fine-tuned MobileNetV2 spatial features to triage satellite imagery across Flood, Fire, Cyclone, and Normal classes.',
      'Architected decoupled AWS S3 → Lambda → DynamoDB → SNS event orchestration so critical alerts dispatch automatically without manual checks.',
      'Built an interactive map-based dashboard showing where and when disasters were detected at a glance.',
    ],
    telemetryMetrics: [
      { label: 'Inference', value: 'CLIP + MobileNetV2' },
      { label: 'Classes', value: 'Flood / Fire / Cyclone / Normal' },
      { label: 'Cloud Pattern', value: 'AWS Serverless' },
    ],
  },
  {
    id: 'winspark',
    slug: 'winspark',
    title: 'winSpark — Windows Automation & AI Observation Platform',
    shortTitle: 'winSpark',
    domainBadge: 'Desktop Systems & OCR',
    featured: false,
    lenses: ['Applied AI & Simulation', 'Full-Stack & Cloud'],
    badges: [
      { label: '.NET 8 WPF Desktop', tone: 'primary' },
      { label: 'OCR + UI Automation', tone: 'tertiary' },
    ],
    valueProp:
      'Native .NET 8 WPF desktop observer pairing Windows UI Automation with OCR & LLM hooks.',
    hookLine:
      'Automates WhatsApp Desktop via webhooks and verifies the exact open chat with OCR before pressing send.',
    problemStatement:
      'Desktop workflows in closed native apps like WhatsApp Desktop lack clean APIs and fail under brittle coordinate macros when window layouts shift.',
    summary:
      'Native Windows automation engine monitoring active desktop processes and automating WhatsApp Desktop workflows via webhook polling, OCR visual verification checks, and an extensible AI-services layer for LLM orchestration.',
    stack: ['C#', '.NET 8', 'WPF', 'SQLite', 'Windows UI Automation', 'OCR'],
    githubUrl: 'https://github.com/Vishnu0721/winspark',
    liveUrl: '',
    screenshots: [
      {
        src: '/screenshots/winSpark/Screenshot 2026-12-14 134759.png',
        caption: 'winSpark .NET 8 WPF desktop observer & active workflow monitor',
        viewLabel: '01 · WPF Observer Shell',
        focalPoint: 'center top',
        inset: { top: 3, right: 0, bottom: 7, left: 0 },
      },
      {
        src: '/screenshots/winSpark/Screenshot 2026-12-14 134813.png',
        caption: 'Windows UI Automation inspection + OCR verification pipeline',
        viewLabel: '02 · UI Tree & OCR Gate',
        focalPoint: 'center top',
        inset: { top: 3, right: 0, bottom: 7, left: 0 },
      },
      {
        src: '/screenshots/winSpark/Screenshot 2026-12-14 134843.png',
        caption: 'SQLite execution audit logs & AI service orchestration panel',
        viewLabel: '03 · Audit Store & LLM Hooks',
        focalPoint: 'center top',
        inset: { top: 3, right: 0, bottom: 7, left: 0 },
      },
    ],
    architectureDiagram: [
      {
        stage: 'Process & Webhook Poller',
        detail: 'Tracks active Windows handles & incoming task triggers',
        accent: 'primary',
      },
      {
        stage: 'UI Automation + OCR',
        detail: 'Inspects accessibility tree & verifies screen state via OCR',
        accent: 'tertiary',
      },
      {
        stage: 'AI Orchestration Layer',
        detail: 'Pluggable LLM service interface for contextual actions',
        accent: 'secondary',
      },
      {
        stage: 'SQLite Audit Store',
        detail: 'Logs execution traces, retries & WPF status telemetry',
        accent: 'primary',
      },
    ],
    engineeringBreakdown: [
      'Created an automated WhatsApp Desktop workflow triggered by external webhook requests with zero manual typing or clicking.',
      'Added OCR verification checks to confirm the exact target conversation is open before dispatching messages, preventing misdirected sends.',
      'Designed an extensible AI orchestration layer backed by SQLite audit checkpoints inside a low-overhead .NET 8 WPF desktop shell.',
    ],
    telemetryMetrics: [
      { label: 'Runtime', value: 'C# / .NET 8 WPF' },
      { label: 'Verification', value: 'UI Tree + OCR Gate' },
      { label: 'Storage', value: 'Local SQLite Log' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'brainymed-swe',
    role: 'Software Intern',
    company: 'BrainyMed',
    period: 'Jun 2026 – Present',
    location: 'Remote · Texas, USA',
    type: 'Software Engineering',
    featured: true,
    summary:
      'Contributing as a remote Software Intern for a Texas-based engineering team, architecting desktop automation tooling and real-time fleet telemetry consoles.',
    timelineHighlights: [
      'Architecting desktop automation and real-time fleet telemetry systems for production operational workflows.',
      'Delivered winSpark and wIoT end-to-end — click Inspect Role to view detailed deliverables and system links.',
    ],
    highlights: [
      'winSpark (Windows Automation & Observation): Built a .NET 8 / WPF desktop observer with webhook-triggered WhatsApp Desktop flows, UI Automation + OCR verification gates, and an extensible AI orchestration layer.',
      'wIoT (Device Fleet Control): Engineered a React + FastAPI + Socket.IO console with push state updates, sliding-window CPU spike filtering, and remote Restart / OTA dispatch.',
    ],
    stack: [
      'C# / .NET 8',
      'WPF',
      'UI Automation',
      'OCR',
      'SQLite',
      'React',
      'FastAPI',
      'Socket.IO',
    ],
    linkedProjectIds: ['winspark', 'wiot'],
    certificatePath: '',
    certificateTitle: '',
    certificateBadge: '2 Shipped Platforms',
  },
  {
    id: 'apssdc-aws',
    role: 'AWS Cloud DevOps Intern',
    company: 'APSSDC',
    period: 'May 2026 – Jul 2026',
    location: 'Andhra Pradesh, India',
    type: 'Cloud & DevOps',
    summary:
      'Completed summer online internship focused on AWS Cloud Computing & DevOps automation, containerized deployment workflows, and scalable VPC-backed hosting.',
    highlights: [
      'Engineered CI/CD deployment workflows and containerized application workloads on AWS cloud-native infrastructure.',
      'Configured and managed core AWS services (EC2, VPC, S3, DynamoDB) for secure, scalable service hosting.',
    ],
    stack: ['AWS EC2', 'VPC', 'S3', 'DynamoDB', 'CI/CD', 'Containers'],
    certificatePath: '/certificates/AWS Intern.png',
    certificateTitle: 'APSSDC — AWS Cloud Computing & DevOps Certificate',
    certificateBadge: 'Verified Internship Certificate',
  },
  {
    id: 'pantech-fullstack',
    role: 'Full Stack Developer Intern',
    company: 'Pantech.ai',
    period: 'Jul 2025 – Oct 2025',
    location: 'Remote / India',
    type: 'Full-Stack Engineering',
    summary:
      'Built production RESTful APIs and responsive React.js user interfaces for real-time data applications, optimizing backend throughput and cross-device UI responsiveness.',
    highlights: [
      'Architected RESTful backend APIs and responsive React.js interfaces for real-time data applications, improving backend response efficiency.',
      'Delivered end-to-end full-stack dashboards across desktop and mobile viewports.',
    ],
    stack: ['React.js', 'REST APIs', 'Python / Node', 'Responsive UI'],
    certificatePath: '/certificates/Full stack web development intern.png',
    certificateTitle: 'Pantech.ai — Full Stack Web Development Certificate',
    certificateBadge: 'Verified Internship Certificate',
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    title: 'Google Student Ambassador (2026, Semester 2)',
    organization: 'GVPCDPGC (A)',
    badge: 'CAMPUS AMBASSADOR',
    tone: 'secondary',
    description:
      'Representing Google developer & AI ecosystems at GVPCDPGC (A), leading campus workshops and peer enablement.',
  },
  {
    title: '2nd Prize — AQVH National Quantum Computing Hackathon',
    organization: 'National Competition',
    badge: '2ND PRIZE WINNER',
    tone: 'tertiary',
    description:
      'Built multi-qubit simulation tooling (QuantumViz) under national competition constraints with live statevector visualization.',
  },
  {
    title: 'National Hackathon Finalist & Team Lead',
    organization: 'Lendi & TalentAP',
    badge: 'TOP 40 & FINALIST',
    tone: 'primary',
    description:
      'Finalist at Lendi National Hackathon; Top 40 at TalentAP Mega Hackathon leading rapid full-stack prototyping.',
  },
  {
    title: 'Community & Event Leadership',
    organization: 'Eagers Coding Club & GVPCDPGC',
    badge: '100+ MEMBERS • 200+ HACKERS',
    tone: 'primary',
    description:
      "Lead of Eagers Coding Club (100+ members) and Core Lead for GVPCDPGC's 24-Hour Hackathon (200+ participants).",
  },
];

export const EDUCATION = {
  degree: 'B.Tech in Computer Science & Engineering',
  institution: 'Gayatri Vidya Parishad College for Degree & PG Courses (GVPCDPGC), Visakhapatnam',
  period: '2023 – 2027',
  cgpa: '8.3',
};

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'nptel-iot',
    title: 'Internet of Things',
    issuer: 'NPTEL',
    badge: 'Elite + Silver',
    scoreOrMeta: '82% Consolidated Score',
    imagePath: '/certificates/IOT-nptel.png',
    category: 'Academic & NPTEL',
    highlight: true,
    description:
      'IIT Kharagpur NPTEL certification covering IoT protocols, edge sensing architectures, and cloud telemetry integration.',
  },
  {
    id: 'nptel-se',
    title: 'Introduction to Software Engineering',
    issuer: 'NPTEL',
    badge: 'Elite + Silver',
    scoreOrMeta: '82% Consolidated Score',
    imagePath: '/certificates/Software Engineering -nptel.png',
    category: 'Academic & NPTEL',
    description:
      'Software lifecycle engineering, architectural modeling, testing methodologies, and maintainable system design.',
  },
  {
    id: 'nptel-oop',
    title: 'Fundamentals of Object-Oriented Programming',
    issuer: 'NPTEL',
    badge: 'Elite + Silver',
    scoreOrMeta: '76% Consolidated Score',
    imagePath: '/certificates/fundamentals of oops.png',
    category: 'Academic & NPTEL',
    description:
      'Object-oriented design principles, polymorphism, encapsulation, and clean software abstraction patterns.',
  },
  {
    id: 'gsa-2026',
    title: 'Google Student Ambassador 2026 — Semester 2',
    issuer: 'Google',
    badge: 'Official Cohort',
    scoreOrMeta: 'GVPCDPGC (A) Campus Lead',
    imagePath: '',
    category: 'Hackathon & Leadership',
    comingSoon: true,
    highlight: true,
    description:
      'Selected to represent Google developer & AI ecosystems on campus, mentoring peers and organizing technical workshops. Official credential certificate will be uploaded soon.',
  },
  {
    id: 'aqvh-2nd',
    title: 'AQVH National Quantum Computing Hackathon — 2nd Prize',
    issuer: 'AQVH National',
    badge: '2nd Prize Winner',
    scoreOrMeta: 'QuantumViz Build',
    imagePath: '/certificates/AQVH -2nd prize.png',
    category: 'Hackathon & Leadership',
    highlight: true,
    description:
      'National-level recognition for architecting QuantumViz, an interactive multi-qubit OpenQASM & Bloch sphere simulator.',
  },
  {
    id: 'infosys-java',
    title: 'Programming Using Java',
    issuer: 'Infosys Springboard',
    badge: 'Verified Credential',
    scoreOrMeta: 'Core Java & OOP',
    imagePath: '/certificates/programming using java.png',
    category: 'Industry & Coding',
    description:
      'Comprehensive Java language certification covering collections, concurrency fundamentals, and enterprise OOP.',
  },
  {
    id: 'geekster-js',
    title: 'Mastering JavaScript Fundamentals',
    issuer: 'Geekster',
    badge: 'Verified Credential',
    scoreOrMeta: 'ES6+ & JS Fundamentals • Nov 2024',
    imagePath: '/certificates/java Script-GFG.jpeg',
    category: 'Industry & Coding',
    description:
      'JavaScript certification covering core language syntax, closures, asynchronous execution, DOM architecture, and ES6+ fundamentals.',
  },
  {
    id: 'codechef-python',
    title: 'Python & Competitive Programming',
    issuer: 'CodeChef',
    badge: '500+ Problems Solved',
    scoreOrMeta: 'Python & DSA',
    imagePath: '/certificates/python - codechef.png',
    category: 'Industry & Coding',
    highlight: true,
    description:
      'Verified Python proficiency paired with 500+ algorithmic problem-solving milestones on CodeChef.',
  },
  {
    id: 'linkedin-genai',
    title: 'What Is Generative AI?',
    issuer: 'LinkedIn Learning',
    badge: 'Verified Credential',
    scoreOrMeta: 'Generative AI Tools • May 2026',
    imagePath: '/certificates/Introduction to Gen AI - LinkedIn Learning.jpeg',
    category: 'Industry & Coding',
    description:
      'NASBA CPE-accredited LinkedIn Learning certification covering Generative AI fundamentals, AI tools, and practical applications.',
  },
  {
    id: 'sololearn-sql-intermediate',
    title: 'SQL Intermediate',
    issuer: 'Sololearn',
    badge: 'Verified Credential',
    scoreOrMeta: 'Relational Queries • Aug 2026',
    imagePath: '/certificates/SQL Intermediate.jpeg',
    category: 'Industry & Coding',
    description:
      'Verified Sololearn credential demonstrating practical and theoretical proficiency in intermediate SQL queries, joins, and aggregations.',
  },
  {
    id: 'sololearn-sql-intro',
    title: 'Introduction to SQL',
    issuer: 'Sololearn',
    badge: 'Verified Credential',
    scoreOrMeta: 'SQL Fundamentals • Aug 2026',
    imagePath: '/certificates/Introduction to SQL.jpeg',
    category: 'Industry & Coding',
    description:
      'Verified Sololearn credential covering foundational SQL syntax, filtering, sorting, and relational database querying.',
  },
];
