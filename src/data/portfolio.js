/**
 * Central Portfolio Data Configuration
 * Edit this single file to update links, media, projects, skills, problems, or timeline
 * without modifying any React components.
 */

export const profile = {
  name: 'Minhal Butt',
  firstName: 'Minhal',
  initials: 'MB',
  title: 'Software Engineer | AI/ML & Full-Stack Python Developer',
  heroHeadlineLead: 'I build the AI/ML & Python backend systems behind real-world products.',
  tagline:
    'I design and ship applied machine learning pipelines, FastAPI & Flask REST APIs, multimodal Gemini Vision workflows, and double-entry SQL software.',
  bio: `I build and ship applied AI/ML systems backed by Python APIs and clean relational data pipelines. Using FastAPI, Flask, Scikit-Learn, and Gemini Vision AI, I turn trained models and business requirements into usable software—from multimodal emergency triage (TriageIQ 3D) and double-entry financial platforms (Apex Auto Imports) to live adaptive learning tools (StudyMate AI), AQI analytics, and custom client software.`,
  location: 'Narowal, Pakistan',
  fullLocation: 'Narowal District, Punjab, Pakistan',
  availability: 'Open to work',
  availabilityDetail: 'Available for Remote AI/ML Roles & Freelance Client Builds',
  email: 'minhalbutt096@gmail.com',
  phone: '03157027099',
  photo: '/assets/images/profile.jpg',
  cvUrl: '/assets/Minhal_Butt_CV.pdf',
  cvLabel: 'Download CV (PDF)',
  // Optional: paste your Formspree endpoint (e.g., "https://formspree.io/f/xxxxxxx")
  formspreeEndpoint: '',
};

export const heroTechDots = [
  { name: 'Python', color: '#38bdf8' },
  { name: 'FastAPI', color: '#34d399' },
  { name: 'Flask', color: '#fbbf24' },
  { name: 'Scikit-Learn', color: '#fb923c' },
  { name: 'Gemini AI', color: '#a78bfa' },
  { name: 'SQL', color: '#60a5fa' },
];

export const socials = [
  {
    name: 'GitHub',
    handle: '@minhalbutt16',
    url: 'https://github.com/minhalbutt16',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    handle: 'minhal-butt-ml',
    url: 'https://www.linkedin.com/in/minhal-butt-ml',
    icon: 'linkedin',
  },
  {
    name: 'Email',
    handle: 'minhalbutt096@gmail.com',
    url: 'mailto:minhalbutt096@gmail.com',
    icon: 'mail',
  },
  {
    name: 'Phone / WhatsApp',
    handle: '+92 315 7027099',
    url: 'tel:03157027099',
    icon: 'phone',
  },
];

export const services = [
  {
    title: 'Applied AI & Multimodal MVPs',
    badge: 'AI / ML',
    description:
      'End-to-end machine learning pipelines combining Scikit-Learn models and Gemini Vision AI behind fast, documented REST APIs.',
    deliverables: ['FastAPI inference services', 'Scikit-Learn classification & clustering', 'Multimodal LLM workflows'],
  },
  {
    title: 'Python Backend & RBAC Systems',
    badge: 'Backend',
    description:
      'Clean Flask and FastAPI backends with relational schemas, role-based access control, and PWA-ready API endpoints.',
    deliverables: ['REST API architecture', 'SQLite & MySQL data modeling', 'Role-Based Access Control (RBAC)'],
  },
  {
    title: 'Financial & Operations Software',
    badge: 'FinTech',
    description:
      'Reliable internal business software with double-entry ledger logic, multi-currency FX costing, and clear executive dashboards.',
    deliverables: ['Double-entry accounting logic', 'Automated FX costing', 'Audit-ready financial reports'],
  },
  {
    title: 'Data Prep & Analytics Pipelines',
    badge: 'Data',
    description:
      'Transform messy operational spreadsheets or relational tables into clean datasets, visual dashboards, and baseline ML models.',
    deliverables: ['Pandas cleaning & feature prep', 'SQL querying & schema tuning', 'PCA, SVM, Logistic Regression, K-Means'],
  },
];

export const skills = [
  {
    category: 'AI, Machine Learning & Vision',
    accent: 'amber',
    items: [
      'Scikit-Learn',
      'RandomForest',
      'SVM',
      'Logistic Regression',
      'PCA & K-Means',
      'Gemini Vision AI',
      'Anthropic Claude',
      'Computer Vision',
      'Pandas & NumPy',
    ],
  },
  {
    category: 'Backend, APIs & Apps',
    accent: 'emerald',
    items: [
      'Python',
      'FastAPI',
      'Flask',
      'Streamlit',
      'REST APIs',
      'Progressive Web Apps (PWA)',
      'Role-Based Access Control (RBAC)',
      'Three.js / 3D Web UI',
    ],
  },
  {
    category: 'Databases & Core CS',
    accent: 'sky',
    items: [
      'SQL',
      'MySQL',
      'SQLite',
      'Database Management Systems (DBMS)',
      'Double-Entry Ledger Design',
      'Data Structures & Algorithms',
      'Software Design',
      'Matplotlib & EDA',
    ],
  },
];

export const projects = [
  {
    id: 'triageiq-3d',
    title: 'TriageIQ 3D',
    subtitle: 'Live Smart Hospital Command, Emergency AI & Cross-Hospital QR',
    category: 'AI / ML',
    tags: ['AI / ML', 'FastAPI', '3D Web'],
    role: 'Full-Stack AI/ML Engineer & System Architect',
    oneLiner:
      'Multimodal emergency triage platform combining RandomForest severity routing, Gemini Vision AI, auto-QR admission, and a Doctor Mobile PWA.',
    longDescription:
      'TriageIQ 3D unifies hospital emergency command and AI-assisted patient routing inside an interactive 3D hospital network interface. It supports instant Life-First Auto-QR admission for unconscious patients, RandomForest ML severity routing across OPD, OT, and ICU cores, Gemini Vision AI workflows, dedicated Scan Room AI / Lab & Blood Bank / Bedside Kiosk portals, live mobile doctor alarms, and encrypted cross-hospital medical history.',
    architecture: 'Doctor Mobile PWA & 3D Command UI → FastAPI Inference Service → Scikit-Learn RandomForest + Gemini Vision AI',
    tech: ['Python', 'FastAPI', 'Scikit-Learn (RandomForest)', 'Gemini Vision AI', 'PWA', '3D Hologram UI'],
    images: [
      {
        src: '/assets/images/triageiq-command.jpg',
        caption: 'TriageIQ 3D — Live Hospital Command, Emergency AI & Cross-Hospital QR Login',
      },
      {
        src: '/assets/images/triageiq-network.jpg',
        caption: 'TriageIQ 3D — Live 3D Department Holograms (OPD Care Core, OT Surgical Core, ICU Telemetry Core)',
      },
    ],
    videos: [
      {
        src: '/assets/videos/demo-2026-12-16.mp4',
        title: 'TriageIQ 3D Walkthrough Demo',
        type: 'local',
      },
    ],
    githubUrl: 'https://github.com/minhalbutt16/TriageIQ-',
    githubStatus: 'View Source on GitHub',
    liveUrl: '',
  },
  {
    id: 'apex-auto-imports',
    title: 'Apex Auto Imports',
    subtitle: '3D Vehicle Showroom & Double-Entry Accounting Platform (Technova Expo 2026)',
    category: 'Backend & FinTech',
    tags: ['Flask', 'SQLite', '3D FinTech'],
    role: 'Backend & Full-Stack Python Developer',
    oneLiner:
      '3D showroom & multi-currency import accounting system where every purchase, sale, and installment updates double-entry SQLite ledgers automatically.',
    longDescription:
      'Built and showcased for Technova Expo 2026 (14 Dec), Apex Auto Imports pairs an interactive 3D car & bike showroom workspace ("Assets = Liabilities + Equity") with a full financial Daily Desk. Every vehicle purchase, sale, and installment automatically posts balanced double-entry journal entries in SQLite, automates JPY/USD/AED-to-PKR FX landed costing, and enforces Role-Based Access Control (RBAC) across Account Ledgers, Trial Balance, Financial Reports, Currency & Analytics, and Back Office.',
    architecture: '3D Showroom & Daily Desk UI → Flask Controllers & RBAC → FX Engine (JPY/USD/AED → PKR) → SQLite Double-Entry Ledger',
    tech: ['Python', 'Flask', 'SQLite', 'Double-Entry Accounting', 'Multi-Currency FX Costing', 'RBAC', '3D Web'],
    images: [
      {
        src: '/assets/images/apex-showroom-3d.jpg',
        caption: 'Apex Auto Imports — Interactive 3D Car & Bike Showroom & Balanced Books Workspace',
      },
      {
        src: '/assets/images/apex-daily-desk.jpg',
        caption: 'Apex Auto Imports — Daily Desk Dashboard (Technova Expo 2026 · Account Ledgers, Trial Balance & Profit Orbs)',
      },
    ],
    videos: [
      {
        src: '/assets/videos/demo-2026-12-12.mp4',
        title: 'Apex Auto Imports Walkthrough Demo',
        type: 'local',
      },
    ],
    githubUrl: 'https://github.com/minhalbutt16/3d-showroom-accounting-system-',
    githubStatus: 'View Source on GitHub',
    liveUrl: '',
  },
  {
    id: 'studymate-ai',
    title: 'StudyMate AI',
    subtitle: 'Live Streamlit Academic Command Center, ML Predictions & AI Study Tutor',
    category: 'AI / ML',
    tags: ['Live App', 'Streamlit', 'Gemini & Claude AI'],
    role: 'AI/ML & Python Developer',
    oneLiner:
      'Live Streamlit study platform tracking sessions, predicting exam readiness, and providing an interactive Gemini/Claude AI Study Tutor & Voice Assistant.',
    longDescription:
      'StudyMate AI is live on Streamlit Cloud and combines study tracking, ML exam readiness predictions, and conversational AI tutoring. Features include Subjects & Marks tracking, Books & Docs management, a Live Study Timer (Pomodoro 25/5), AI Predictions (Predicted vs. Target Marks & Exam Readiness alerts), an AI Study Tutor & Voice Assistant powered by Google Gemini / Anthropic Claude, a Smart Study Planner, Reminders & PWA notifications, and Analytics & Reports.',
    architecture: 'Streamlit UI → Study Logs & Marks → Pandas & Scikit-Learn Predictions → Google Gemini / Claude AI Study Tutor',
    tech: ['Python', 'Streamlit', 'Pandas', 'Scikit-Learn', 'Google Gemini AI', 'Anthropic Claude', 'PWA'],
    images: [
      {
        src: '/assets/images/studymate-workspace.jpg',
        caption: 'StudyMate AI Live — Workspace Onboarding & Academic Command Center (Streamlit Cloud)',
      },
      {
        src: '/assets/images/studymate-tutor.jpg',
        caption: 'StudyMate AI Live — AI Study Tutor & Voice Assistant (Google Gemini & Claude)',
      },
      {
        src: '/assets/images/studymate-dashboard.png',
        caption: 'StudyMate AI — ML Exam Readiness & Predicted vs Target Marks Analytics',
      },
    ],
    videos: [
      {
        src: '/assets/videos/studymate-demo.mp4',
        title: 'StudyMate AI Live Walkthrough (2026-12-20)',
        type: 'local',
      },
    ],
    githubUrl: 'https://github.com/minhalbutt16/Study-Mate-AI',
    githubStatus: 'View Source on GitHub',
    liveUrl: 'https://study-mate-ai-16.streamlit.app/',
  },
  {
    id: 'aqi-monitoring-analysis',
    title: 'AQI Prediction & Urban Air Quality System',
    subtitle: 'Exploratory Data Analysis, Statistical Profiling & Correlation Modeling',
    category: 'AI / ML',
    tags: ['Data Analysis', 'Pandas', 'Matplotlib'],
    role: 'Python & Data Analysis Developer',
    oneLiner:
      'Automated Python EDA pipeline analyzing PM2.5, Temperature, Humidity, and AQI across Residential, Commercial, and Industrial monitoring zones.',
    longDescription:
      'Built an end-to-end Python and Jupyter Notebook data analysis workflow (air_quality_analysis.py & Air_Quality_Assignment.ipynb) for Urban Air Quality Monitoring. Automated dataset ingestion, missing-value auditing, high-pollution filtering (AQI > 150), group-wise location aggregation (Industrial mean AQI 175.75 vs Residential 88.00), PM2.5 distribution binning, daily trend tracking, Pearson correlation modeling (Temperature vs AQI r = 0.98; Humidity vs AQI r = -0.990), and a 4x4 correlation heatmap.',
    architecture: 'CSV Sensor Data → Pandas Cleaning & Grouping → NumPy / Pearson Correlation → Matplotlib Visual Reports',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter Notebook', 'Pearson Correlation', 'EDA'],
    images: [
      {
        src: '/assets/images/aqi-heatmap.png',
        caption: 'AQI Correlation Heatmap — Temperature, Humidity, PM2.5 & AQI Matrix',
      },
      {
        src: '/assets/images/aqi-scatter.png',
        caption: 'Temperature vs AQI Scatter Plot (Pearson r = 0.98)',
      },
      {
        src: '/assets/images/aqi-bar.png',
        caption: 'Average AQI by Monitoring Location (Industrial 175.75 vs Commercial vs Residential 88.00)',
      },
      {
        src: '/assets/images/aqi-trend.png',
        caption: 'Daily Average AQI Trend Analysis',
      },
    ],
    videos: [],
    githubUrl: 'https://github.com/minhalbutt16/AQI-Prediction-System',
    githubStatus: 'View Source on GitHub',
    liveUrl: '',
  },
  {
    id: 'office-management-system',
    title: 'Custom Office Management System',
    subtitle: 'End-to-End Real Client Software Delivery',
    category: 'Backend & FinTech',
    tags: ['Client Delivery', 'Database', 'Full-Stack'],
    role: 'Sole Software Developer (Requirements to Delivery)',
    oneLiner:
      'Bespoke office operations system designed from scratch and delivered directly to a real client.',
    longDescription:
      'Owned the full software delivery lifecycle for a real business client—gathering requirements, designing normalized relational database structures, implementing daily administrative workflows, and handing over finished software. Demonstrates practical communication, requirement scoping, and production delivery beyond academic coursework.',
    architecture: 'Client Discovery → Relational Database Design → Custom Administrative Workflow Interface → Client Handoff',
    tech: ['Requirements Engineering', 'Relational Databases', 'SQL', 'Software Design', 'Client Delivery'],
    images: [],
    videos: [],
    githubUrl: '',
    githubStatus: 'Private client project (case study available on request)',
    liveUrl: '',
  },
];

export const problemsOwned = [
  {
    id: 'triage-problem',
    label: '01 · TriageIQ 3D',
    tag: 'FASTAPI + RANDOMFOREST + GEMINI VISION',
    headline: 'Routing emergency cases so hospital teams act faster.',
    summary:
      'Unconscious admissions and mixed text/image diagnostics delay emergency department routing. TriageIQ 3D combines auto-QR intake, RandomForest severity prediction, and Gemini Vision AI in one real-time grid.',
    stats: [
      { value: '3 Cores', label: 'OPD · OT · ICU Routing' },
      { value: 'Auto-QR', label: 'Unconscious Patient Intake' },
    ],
    stack: ['Python', 'FastAPI', 'RandomForest', 'Gemini Vision AI', 'PWA'],
    steps: [
      { title: 'Life-First Intake', detail: 'Instant QR patient lookup & cross-hospital encrypted history sync.' },
      { title: 'ML Severity Routing', detail: 'Scikit-Learn RandomForest classifies urgency across OPD, OT, and ICU cores.' },
      { title: 'Multimodal Vision', detail: 'Gemini Vision AI assists Scan Room & Lab workflows with visual context.' },
      { title: 'Doctor Mobile PWA', detail: 'Live capacity telemetry and mobile alerts keep on-duty staff synchronized.' },
    ],
    projectId: 'triageiq-3d',
  },
  {
    id: 'apex-problem',
    label: '02 · Apex Auto Imports',
    tag: 'FLASK + SQLITE + DOUBLE-ENTRY FX',
    headline: 'Balancing multi-currency vehicle ledgers with zero manual math.',
    summary:
      'Cross-border auto importers tracking purchases in JPY, USD, and AED against PKR suffer landed-cost errors and unguarded edits in spreadsheets. Apex enforces double-entry SQLite rules on every transaction.',
    stats: [
      { value: '3 FX', label: 'JPY · USD · AED → PKR' },
      { value: '100%', label: 'Balanced Debit = Credit Rules' },
    ],
    stack: ['Python', 'Flask', 'SQLite', 'RBAC', '3D Showroom'],
    steps: [
      { title: '3D Showroom Entry', detail: 'Cars & bikes workspace linked directly to inventory and purchase vouchers.' },
      { title: 'FX Landed Costing', detail: 'Automated JPY, USD, and AED conversion into PKR inventory valuation.' },
      { title: 'Double-Entry Ledger', detail: 'Every purchase, sale, and installment posts balanced Account Ledgers & Trial Balance.' },
      { title: 'RBAC Guardrails', detail: 'Role-Based Access Control isolates Back Office, Currency Analytics, and Daily Desk.' },
    ],
    projectId: 'apex-auto-imports',
  },
  {
    id: 'studymate-problem',
    label: '03 · StudyMate AI',
    tag: 'STREAMLIT + PANDAS + GEMINI & CLAUDE',
    headline: 'Surfacing weak subjects before exam week arrives.',
    summary:
      'Students track hours blindly without knowing which chapters actually hurt exam readiness. StudyMate AI pairs live Pomodoro logging with ML score forecasting and a context-aware AI tutor.',
    stats: [
      { value: 'Live', label: 'Deployed on Streamlit Cloud' },
      { value: 'Dual AI', label: 'Gemini & Claude Study Tutor' },
    ],
    stack: ['Python', 'Streamlit', 'Pandas', 'Scikit-Learn', 'Gemini AI'],
    steps: [
      { title: 'Session & Marks Capture', detail: 'Logs Pomodoro focus sessions, syllabus chapters, and subject test marks.' },
      { title: 'Readiness Forecasting', detail: 'Compares Predicted vs. Target Marks to flag high-risk subjects early.' },
      { title: 'Context-Aware Tutoring', detail: 'AI Study Tutor & Voice Assistant reads topic notes and weak areas automatically.' },
      { title: 'Adaptive Planner', detail: 'Generates daily study schedules and PWA reminders for overdue topics.' },
    ],
    projectId: 'studymate-ai',
  },
  {
    id: 'aqi-problem',
    label: '04 · AQI Prediction System',
    tag: 'PANDAS + NUMPY + MATPLOTLIB',
    headline: 'Turning raw pollution sensor logs into clear risk zones.',
    summary:
      'Raw environmental readings mix Residential, Commercial, and Industrial stations without surfacing peak hazards. This automated pipeline audits data quality and quantifies pollution drivers.',
    stats: [
      { value: '175.75', label: 'Industrial Mean AQI (vs 88.00)' },
      { value: 'r = 0.98', label: 'Temp–AQI Pearson Correlation' },
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Jupyter'],
    steps: [
      { title: 'Automated Ingestion', detail: 'Audits shape, dtypes, and missing values across Date, Location, PM2.5, and AQI.' },
      { title: 'Zone Risk Profiling', detail: 'Filters AQI > 150 exceedances (80% Industrial, 20% Commercial, 0% Residential).' },
      { title: 'Distribution & Trends', detail: 'Bins PM2.5 readings and charts daily average AQI trajectories.' },
      { title: 'Correlation Matrix', detail: 'Generates 4×4 heatmap revealing strong inverse Humidity–AQI association (r = -0.990).' },
    ],
    projectId: 'aqi-monitoring-analysis',
  },
];

export const journeyNodes = [
  {
    year: '2022–24',
    title: 'ICS (Computer Science) — BISE Gujranwala',
    subtitle: 'June 2022 – May 2024 · Following Matric (2020–2022)',
    detail:
      'Completed Intermediate in Computer Science (ICS) under BISE Gujranwala, building early programming and mathematical foundations before university.',
    x: 10,
    y: 72,
  },
  {
    year: '2024 · Oct',
    title: 'Started BS CS&IT — University of Narowal',
    subtitle: 'October 2024 – July 2028',
    detail:
      'Focused on Data Structures & Algorithms, Database Management Systems (DBMS), Software Design, and Python data science.',
    x: 36,
    y: 38,
  },
  {
    year: '2026 · Jun',
    title: 'Web Developer — fex technology',
    subtitle: 'June 2026 – September 2026 · Punjab, Pakistan',
    detail:
      'Built backend modules and REST endpoints with Python, Flask, MySQL/SQLite, and frontend templates—alongside delivering a custom Client Office Management System.',
    x: 64,
    y: 62,
  },
  {
    year: 'Now',
    title: 'Technova Expo 2026 & Live AI/ML Systems',
    subtitle: 'StudyMate AI Live · TriageIQ 3D · Apex Auto Imports',
    detail:
      'Showcased Apex Auto Imports at Technova Innovation Exhibition 2026, deployed StudyMate AI on Streamlit Cloud, and published 4 open-source repos on GitHub.',
    x: 90,
    y: 26,
  },
];

export const experience = [
  {
    role: 'Web Developer',
    organization: 'fex technology',
    period: 'June 2026 – September 2026 (4 months)',
    location: 'Punjab, Pakistan',
    bullets: [
      'Built and maintained backend web modules and REST endpoints using Python, Flask, and SQL to support core application workflows.',
      'Designed relational database tables and queries in MySQL/SQLite for structured record storage, validation, and retrieval.',
      'Integrated backend APIs with frontend templates and forms, debugging data-flow and validation issues prior to release.',
      'Collaborated with team members to turn feature requirements into tested, working web deliverables across the 4-month term.',
    ],
  },
  {
    role: 'Independent Client Software Delivery',
    organization: 'Custom Office Management System',
    period: 'Delivered Project',
    location: 'Remote / Pakistan',
    bullets: [
      'Elicited business requirements directly from a real client and translated workflows into a relational database and working software handoff.',
    ],
  },
  {
    role: 'Project Exhibitor — Apex Auto Imports',
    organization: 'Technova Innovation Exhibition 2026',
    period: 'December 2026',
    location: 'Exhibition Showcase',
    bullets: [
      'Showcased Apex Auto Imports (3D car & bike showroom + Flask/SQLite double-entry FX accounting platform) at Technova Expo 2026.',
    ],
  },
];

export const education = [
  {
    degree: 'Bachelor of Science (BS) — Computer Science & IT',
    institution: 'University of Narowal',
    period: 'October 2024 – July 2028',
    details: 'Core focus: Data Structures & Algorithms, Database Management Systems (DBMS), Software Design, and Applied ML.',
  },
  {
    degree: 'ICS — Computer Science',
    institution: 'Board of Intermediate and Secondary Education (BISE), Gujranwala',
    period: 'June 2022 – May 2024',
    details: 'Intermediate studies in Computer Science and Mathematics.',
  },
  {
    degree: 'Matriculation — Biology, General',
    institution: 'Board of Intermediate and Secondary Education (BISE), Gujranwala',
    period: 'March 2020 – March 2022',
    details: 'Secondary School Certificate.',
  },
];

export const certificates = [
  {
    title: 'Google AI Professional Certificate',
    issuer: 'Google',
    year: 'Verified on LinkedIn',
  },
  {
    title: '2026 Aspire Leaders Program',
    issuer: 'Aspire Institute',
    year: '2026 Cohort',
  },
  {
    title: 'Technova Innovation Exhibition 2026',
    issuer: 'Technova Expo',
    year: 'Dec 2026',
  },
];

export const testimonials = [];
