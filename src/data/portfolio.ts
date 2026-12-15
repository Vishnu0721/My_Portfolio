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
  portraitCandidates: string[];
  resumePdfUrl: string;
  links: {
    github: string;
    linkedin: string;
    codechef: string;
    codechefBadge: string;
    coursera: string;
  };
  telemetryChips: Array<{
    label: string;
    tone: 'primary' | 'secondary' | 'tertiary' | 'neutral';
  }>;
}

export interface DataFlowNode {
  stage: string;
  detail: string;
  accent: 'primary' | 'secondary' | 'tertiary';
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
  viewLabel: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  domainBadge: string;
  featured: boolean;
  lenses: Exclude<RoleLens, 'All Systems'>[];
  badges: Array<{
    label: string;
    tone: 'primary' | 'secondary' | 'tertiary';
  }>;
  valueProp: string;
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

export interface ArchitectureLayer {
  code: string;
  title: string;
  subtitle: string;
  lenses: Exclude<RoleLens, 'All Systems'>[];
  accent: 'primary' | 'secondary' | 'tertiary';
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  stack: string[];
  certificatePath: string;
  certificateTitle: string;
  certificateBadge: string;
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
}

/**
 * Centralized Portfolio Configuration
 * -----------------------------------
 * Update profile URLs, live deployment URLs (`liveUrl`), project screenshots,
 * and certificate image paths below.
 */
export const PROFILE: ProfileConfig = {
  monogram: 'BV // SYS.27',
  navMonogram: 'BV // 27',
  name: 'Bathakari Vishnu',
  shortName: 'B. Vishnu',
  headline:
    'Building intelligent full-stack systems, cloud pipelines, and interactive simulations.',
  subtitle:
    'AI-Enabled Full-Stack & Cloud Software Engineer crafting resilient APIs, AWS event-driven architectures, and real-time AI/quantum interfaces.',
  rolePositioning: "B.Tech CSE '27 | AI-Enabled Full-Stack & Cloud Software Engineer",
  statusPill: 'OPEN TO SDE & APPLIED AI ROLES // CLASS OF 2027',
  coordinates: '17.6868° N, 83.2185° E // VISAKHAPATNAM',
  cohortTag: 'CLASS OF 2027 • GVPCDPGC',
  location: 'Visakhapatnam, Andhra Pradesh, India',
  coverBio:
    "Final-year Computer Science undergraduate (CGPA 8.3) engineering resilient full-stack applications, AWS event-driven cloud pipelines, and applied AI & quantum simulation tools. National Hackathon 2nd Prize winner, Google Student Ambassador '26, and 500+ DSA problem solver.",
  email: 'bv793123@gmail.com',
  phone: '+91 9848279925',
  phoneHref: 'tel:+919848279925',
  portraitCandidates: [
    '/images/vishnu-portrait.jpg.png',
    '/images/vishnu-portrait.jpg',
    '/images/vishnu-portrait.png',
    '/images/vishnu-portrait.jpeg',
  ],
  resumePdfUrl: '/Vishnu_resume.pdf',
  links: {
    github: 'https://github.com/Vishnu0721',
    linkedin: 'https://www.linkedin.com/in/bathakari-vishnu-725684294/',
    codechef: 'https://www.codechef.com',
    codechefBadge: '500+ Problems Solved',
    coursera: '#certifications',
  },
  telemetryChips: [
    { label: 'GVPCDPGC • B.Tech CSE (8.3 CGPA)', tone: 'primary' },
    { label: 'AQVH National Hackathon • 2nd Prize', tone: 'tertiary' },
    { label: "Google Student Ambassador '26", tone: 'secondary' },
    { label: '500+ CodeChef DSA Solved', tone: 'neutral' },
  ],
};

export const ROLE_LENSES: RoleLens[] = [
  'All Systems',
  'Full-Stack & Cloud',
  'Applied AI & Simulation',
];

export const PROJECTS: ProjectItem[] = [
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
    problemStatement:
      'Multi-qubit entanglement and noise effects are notoriously opaque in static textbook diagrams. Students and quantum engineers need an interactive way to inspect reduced single-qubit states and gate-by-gate fidelity loss in real time.',
    summary:
      'Quantum circuit visualizer parsing OpenQASM into 3D Bloch spheres via partial-trace statevector simulation, paired with a FastAPI + Qiskit live API streaming gate-by-gate animations with noise and fidelity analysis.',
    stack: ['React', 'Three.js', 'Qiskit', 'FastAPI', 'Plotly.js', 'NumPy'],
    githubUrl: 'https://github.com/Vishnu0721',
    liveUrl: '', // Add deployed URL here to render "Launch Live App ↗"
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
        viewLabel: '01 // 3D Bloch Viewport',
      },
      {
        src: '/screenshots/QuantumViz/Screenshot 2026-12-15 105641.png',
        caption: 'OpenQASM parser, partial-trace statevector & fidelity analysis',
        viewLabel: '02 // Circuit & Fidelity View',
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
      'Designed gate-by-gate frame interpolation allowing learners and researchers to scrub through Hadamard, CNOT, Pauli, and phase rotations.',
      'Added depolarization/noise simulation tabs comparing ideal vs. noisy state fidelity with Plotly diagnostic charts.',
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
    lenses: ['Applied AI & Simulation', 'Full-Stack & Cloud'],
    badges: [
      { label: '80–90% Classification Accuracy', tone: 'secondary' },
      { label: 'AWS Event-Driven', tone: 'primary' },
    ],
    valueProp:
      'Event-driven AWS geospatial pipeline classifying Flood, Fire, and Cyclone imagery.',
    problemStatement:
      'Emergency response teams face critical delays when raw satellite imagery requires manual triage. An automated, cloud-native ingestion pipeline is essential to classify disaster signatures and dispatch geo-located alerts within seconds.',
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
    githubUrl: 'https://github.com/Vishnu0721',
    liveUrl: '',
    screenshots: [
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/WPS Photo(1).png',
        caption: 'Satellite disaster monitoring platform overview & alert console',
        viewLabel: '01 // Command Overview',
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/WPS Photo(2).png',
        caption: 'Geospatial disaster detection & regional map telemetry',
        viewLabel: '02 // Geospatial Map',
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/WPS Photo(3).png',
        caption: 'PyTorch CLIP + MobileNetV2 ensemble disaster classification output',
        viewLabel: '03 // Model Inference',
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/WPS Photo(4).png',
        caption: 'Flood, Wildfire, Cyclone, and Normal confidence breakdown',
        viewLabel: '04 // Confidence Matrix',
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/WPS Photo(5).png',
        caption: 'AWS S3 upload & Lambda serverless inference pipeline workflow',
        viewLabel: '05 // AWS Lambda Flow',
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/WPS Photo(6).png',
        caption: 'DynamoDB event logging & historical alert audit table',
        viewLabel: '06 // DynamoDB Audit',
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/WPS Photo(7).png',
        caption: 'Amazon SNS real-time alert dispatch & notification pipeline',
        viewLabel: '07 // SNS Dispatch',
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/WPS Photo(8).png',
        caption: 'Multi-region satellite tile analysis & incident tracking',
        viewLabel: '08 // Incident Tracking',
      },
      {
        src: '/screenshots/Satellite Based Disaster Monitoring/WPS Photo(9).png',
        caption: 'System evaluation metrics & 80–90% classification accuracy summary',
        viewLabel: '09 // Accuracy Metrics',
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
      'Combined CLIP zero-shot semantic embeddings with fine-tuned MobileNetV2 spatial features, achieving 80–90% classification accuracy across disaster classes.',
      'Architected decoupled AWS S3 → Lambda → DynamoDB → SNS event orchestration to process incoming geospatial tiles asynchronously without blocking the UI.',
      'Built an interactive geospatial alert map with confidence thresholds and audit logs for rapid triage.',
    ],
    telemetryMetrics: [
      { label: 'Accuracy', value: '80–90% Classification' },
      { label: 'Classes', value: 'Flood / Fire / Cyclone / Normal' },
      { label: 'Cloud Pattern', value: 'AWS Serverless' },
    ],
  },
  {
    id: 'phantomguard',
    slug: 'phantomguard',
    title: 'PhantomGuard — Retail Phantom Stock-Out Detection System',
    shortTitle: 'PhantomGuard',
    domainBadge: 'Applied ML & Retail Ops',
    featured: false,
    lenses: ['Applied AI & Simulation', 'Full-Stack & Cloud'],
    badges: [
      { label: '79% Accuracy & Precision', tone: 'secondary' },
      { label: '6-Page Ops Console', tone: 'tertiary' },
    ],
    valueProp:
      'Hybrid anomaly & LightGBM forecasting engine eliminating silent retail shelf stock-outs.',
    problemStatement:
      'Retailers lose significant revenue to "phantom stock-outs"—SKUs showing positive inventory in ERP records while physically missing from shelves, preventing automated reorder triggers.',
    summary:
      'Hybrid anomaly detector and LightGBM demand-forecasting engine trained on injected faults and real positive cases, powering a 6-page operational dashboard with role-based access, SLA case tracking, and an ROI savings calculator.',
    stack: ['Python', 'LightGBM', 'Streamlit', 'Scikit-Learn'],
    githubUrl: 'https://github.com/Vishnu0721',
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
        viewLabel: '01 // Platform Overview',
      },
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 111532.png',
        caption: 'Executive SLA triage queue & phantom stock-out risk detection',
        viewLabel: '02 // SLA Triage Console',
      },
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 111746.png',
        caption: 'LightGBM demand-vs-POS divergence & anomaly scoring view',
        viewLabel: '03 // Demand Divergence Core',
      },
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 111807.png',
        caption: 'Store-level inventory health & injected fault evaluation',
        viewLabel: '04 // Store Inventory Health',
      },
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 111819.png',
        caption: 'SKU risk prioritization & threshold alert breakdown',
        viewLabel: '05 // SKU Risk Breakdown',
      },
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 111835.png',
        caption: 'Case lifecycle tracking & store manager audit assignment',
        viewLabel: '06 // Case Audit Tracker',
      },
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 111849.png',
        caption: 'Model precision/accuracy telemetry & diagnostic metrics',
        viewLabel: '07 // Model Diagnostics',
      },
      {
        src: '/screenshots/PhantomGuard/Screenshot 2026-12-15 111901.png',
        caption: 'Interactive annual ROI & shrinkage recovery savings calculator',
        viewLabel: '08 // ROI Savings Calculator',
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
      'Generated synthetic phantom-stock fault patterns alongside positive ground-truth cases to overcome severe class imbalance in retail inventory logs.',
      'Reached 79% accuracy and precision while surfacing actionable SLA queues and store-level revenue-at-risk projections.',
    ],
    telemetryMetrics: [
      { label: 'Precision / Acc', value: '79% Verified' },
      { label: 'Console Scope', value: '6-Page RBAC App' },
      { label: 'Core Model', value: 'LightGBM + Anomaly' },
    ],
  },
  {
    id: 'wiot',
    slug: 'wiot',
    title: 'wIoT — Centralized IoT Device Monitoring & Remote Management',
    shortTitle: 'wIoT Fleet Control',
    domainBadge: 'Real-Time Systems & Sockets',
    featured: false,
    lenses: ['Full-Stack & Cloud'],
    badges: [
      { label: 'CEP Alert Engine', tone: 'primary' },
      { label: 'Bidirectional Sockets', tone: 'secondary' },
    ],
    valueProp:
      'Bidirectional WebSocket fleet console with Complex Event Processing and remote OS dispatch.',
    problemStatement:
      'Distributed edge devices require deterministic telemetry ingestion and instant remote remediation without brittle SSH polling or manual on-site interventions.',
    summary:
      'Multi-service edge fleet monitoring platform featuring Complex Event Processing (CEP) threshold alerts and webhook-driven remote OS commands (Restart, OTA Update, RDP) over persistent bidirectional sockets.',
    stack: ['React', 'FastAPI', 'Socket.IO', 'Webhooks'],
    githubUrl: 'https://github.com/Vishnu0721',
    liveUrl: 'https://my.wiot.app/',
    screenshots: [
      {
        src: '/screenshots/wiot/Screenshot 2026-12-15 114530.png',
        caption: 'wIoT centralized edge device fleet dashboard & live telemetry status',
        viewLabel: '01 // Edge Fleet NOC',
      },
      {
        src: '/screenshots/wiot/Screenshot 2026-12-15 114544.png',
        caption: 'CEP threshold alert rules & remote OS webhook dispatch controls',
        viewLabel: '02 // Alerts & Remote Dispatch',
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
      'Engineered persistent Socket.IO rooms for low-latency device telemetry updates and deterministic command acknowledgement tracking.',
      'Decoupled CEP alerting rules from device ingestion so threshold policies can trigger automated remediation webhooks.',
    ],
    telemetryMetrics: [
      { label: 'Transport', value: 'Persistent Socket.IO' },
      { label: 'Remote Ops', value: 'Restart / OTA / RDP' },
      { label: 'Alerting', value: 'CEP Rule Engine' },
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
    problemStatement:
      'Desktop workflows in closed native apps like WhatsApp Desktop lack clean APIs and break under brittle coordinate-click macros whenever window layouts shift.',
    summary:
      'Native Windows automation engine monitoring active desktop processes and automating WhatsApp Desktop workflows via webhook polling, OCR visual verification checks, and an extensible AI-services layer for LLM orchestration.',
    stack: ['C#', '.NET 8', 'WPF', 'SQLite', 'Windows UI Automation', 'OCR'],
    githubUrl: 'https://github.com/Vishnu0721',
    liveUrl: '',
    screenshots: [
      {
        src: '/screenshots/winSpark/Screenshot 2026-12-14 134759.png',
        caption: 'winSpark .NET 8 WPF desktop observer & active workflow monitor',
        viewLabel: '01 // WPF Observer Shell',
      },
      {
        src: '/screenshots/winSpark/Screenshot 2026-12-14 134813.png',
        caption: 'Windows UI Automation inspection + OCR verification pipeline',
        viewLabel: '02 // UI Tree & OCR Gate',
      },
      {
        src: '/screenshots/winSpark/Screenshot 2026-12-14 134843.png',
        caption: 'SQLite execution audit logs & AI service orchestration panel',
        viewLabel: '03 // Audit Store & LLM Hooks',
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
      'Combined Windows UI Automation element trees with OCR fallback checks so automated WhatsApp Desktop flows remain resilient to UI shifts.',
      'Persisted execution history and state checkpoints locally in SQLite inside a low-overhead .NET 8 WPF shell.',
    ],
    telemetryMetrics: [
      { label: 'Runtime', value: 'C# / .NET 8 WPF' },
      { label: 'Verification', value: 'UI Tree + OCR Gate' },
      { label: 'Storage', value: 'Local SQLite Log' },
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
      { label: 'AAVISHKAR Showcase', tone: 'tertiary' },
      { label: 'Hardware + MediaPipe AR', tone: 'secondary' },
    ],
    valueProp:
      'Arduino biometric kiosk fused with Flask recommendation scoring & MediaPipe AR try-on.',
    problemStatement:
      'In-store footwear shoppers frequently select suboptimal sole support and sizing without gait or biometric context, leading to discomfort and high retail return rates.',
    summary:
      'Physical biometric kiosk capturing height, weight, and BMI via Arduino sensors, computing footwear matches through a Flask ranking engine, and rendering real-time AR virtual try-on via MediaPipe.',
    stack: ['Arduino', 'Python Flask', 'MediaPipe', 'JavaScript'],
    githubUrl: 'https://github.com/Vishnu0721',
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
        viewLabel: '01 // Biometric Sensor Capture',
      },
      {
        src: '/screenshots/Performance_Scale/Screenshot 2026-12-14 141158.png',
        caption: 'Flask ranking matrix matching biomechanics to footwear specs',
        viewLabel: '02 // Flask Ranking Engine',
      },
      {
        src: '/screenshots/Performance_Scale/Screenshot 2026-12-14 141220.png',
        caption: 'MediaPipe real-time AR virtual shoe try-on mirror',
        viewLabel: '03 // MediaPipe AR Overlay',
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
      'Bridged hardware sensor readings from Arduino into a Python Flask service for sub-second footwear profile ranking.',
      'Integrated MediaPipe landmark tracking in the browser for real-time AR virtual try-on during live AAVISHKAR / Infosys demonstrations.',
    ],
    telemetryMetrics: [
      { label: 'Showcase', value: 'AAVISHKAR / Infosys' },
      { label: 'Sensors', value: 'Arduino Height + Weight' },
      { label: 'Vision', value: 'MediaPipe AR Overlay' },
    ],
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    code: '01 //',
    title: 'Frontend, 3D & Desktop UI',
    subtitle: 'Interactive web interfaces, WebGL simulations & native Windows tooling',
    lenses: ['Full-Stack & Cloud', 'Applied AI & Simulation'],
    accent: 'primary',
    items: [
      'React.js',
      'Three.js',
      'Plotly.js',
      'JavaScript (ES6+)',
      'HTML5 / CSS3',
      'C# (.NET 8 / WPF)',
    ],
  },
  {
    code: '02 //',
    title: 'Backend, APIs & Distributed Systems',
    subtitle: 'Low-latency REST services, bidirectional sockets & systems programming',
    lenses: ['Full-Stack & Cloud'],
    accent: 'secondary',
    items: ['Python', 'FastAPI', 'Flask', 'Node.js', 'Socket.IO', 'REST APIs', 'C'],
  },
  {
    code: '03 //',
    title: 'AI, Machine Learning & Quantum',
    subtitle: 'Vision ensembles, gradient-boosted forecasting & quantum state simulation',
    lenses: ['Applied AI & Simulation'],
    accent: 'tertiary',
    items: [
      'PyTorch',
      'CLIP',
      'MobileNetV2',
      'LightGBM',
      'MediaPipe',
      'OCR',
      'Qiskit',
      'Cirq',
    ],
  },
  {
    code: '04 //',
    title: 'Cloud, DevOps & Data Stores',
    subtitle: 'AWS event-driven pipelines, containerized delivery & persistent data layers',
    lenses: ['Full-Stack & Cloud'],
    accent: 'primary',
    items: [
      'AWS (EC2, VPC, S3, DynamoDB, SNS, Lambda)',
      'CI/CD',
      'Containerization',
      'MongoDB',
      'SQLite',
      'Git / GitHub',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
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
  institution: 'GVPCDPGC (A), Visakhapatnam',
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
    imagePath: '/certificates/gsa-2026.png',
    category: 'Hackathon & Leadership',
    description:
      'Selected to represent Google developer & AI ecosystems on campus, mentoring peers and organizing technical workshops.',
  },
  {
    id: 'aqvh-2nd',
    title: 'AQVH National Quantum Computing Hackathon — 2nd Prize',
    issuer: 'AQVH National',
    badge: '2nd Prize Winner',
    scoreOrMeta: 'QuantumViz Build',
    imagePath: '/certificates/aqvh-2nd.png',
    category: 'Hackathon & Leadership',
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
    id: 'gfg-js',
    title: 'JavaScript Mastery Certification',
    issuer: 'GeeksforGeeks',
    badge: 'Verified Credential',
    scoreOrMeta: 'ES6+ & Async JS',
    imagePath: '/certificates/gfg-js.png',
    category: 'Industry & Coding',
    description:
      'Modern JavaScript certification covering closures, asynchronous promises, DOM architecture, and ES6+ patterns.',
  },
  {
    id: 'codechef-python',
    title: 'Python & Competitive Programming',
    issuer: 'CodeChef',
    badge: '500+ Problems Solved',
    scoreOrMeta: 'Python & DSA',
    imagePath: '/certificates/python - codechef.png',
    category: 'Industry & Coding',
    description:
      'Verified Python proficiency paired with 500+ algorithmic problem-solving milestones on CodeChef.',
  },
  {
    id: 'coursera',
    title: 'Verified Specialization',
    issuer: 'Coursera',
    badge: 'Verified Certificate',
    scoreOrMeta: 'Cloud & Full-Stack Track',
    imagePath: '/certificates/coursera.png',
    category: 'Industry & Coding',
    description:
      'Completed verified Coursera technical coursework strengthening cloud infrastructure and software engineering foundations.',
  },
];
