/**
 * Central Portfolio Data Configuration
 * Edit this single file to update links, media, projects, skills, or contact endpoints
 * without modifying any React components.
 */

export const profile = {
  name: 'Minhal Butt',
  initials: 'MB',
  title: 'Junior AI/ML Engineer & Python Backend Developer',
  tagline:
    'I build applied AI/ML systems, FastAPI & Flask backends, and 3D/data-driven web applications ready for real users.',
  bio: `I build and ship applied AI/ML systems backed by Python APIs and clean relational data pipelines. Using FastAPI, Flask, Scikit-Learn, and Gemini Vision AI, I turn trained models and business requirements into usable software—from multimodal emergency triage (TriageIQ 3D) and double-entry financial platforms (Apex Auto Imports) to adaptive learning tools (StudyMate AI) and custom client software.`,
  location: 'Narowal District, Punjab, Pakistan',
  availability: 'Available for Remote AI/ML Roles & Freelance Client Builds',
  email: 'minhalbutt096@gmail.com',
  phone: '03157027099',
  // Profile photo stored in public/assets/images/profile.jpg:
  photo: '/assets/images/profile.jpg',
  cvUrl: '/assets/Minhal_Butt_CV.pdf',
  cvLabel: 'Download Profile / CV',
  // Optional: paste your Formspree endpoint (e.g., "https://formspree.io/f/xxxxxxx")
  // If left empty, the Contact form automatically opens a pre-filled email draft.
  formspreeEndpoint: '',
};

export const socials = [
  {
    name: 'GitHub',
    handle: '@minhalbutt16',
    url: 'https://github.com/minhalbutt16',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    handle: 'minhal-butt-9235053aa',
    url: 'https://www.linkedin.com/in/minhal-butt-9235053aa',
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
    accent: 'cyan',
    items: [
      'Scikit-Learn',
      'RandomForest',
      'SVM',
      'Logistic Regression',
      'PCA & K-Means',
      'Gemini Vision AI',
      'Computer Vision',
      'Pandas',
    ],
  },
  {
    category: 'Backend, APIs & Frontend',
    accent: 'emerald',
    items: [
      'Python',
      'FastAPI',
      'Flask',
      'REST APIs',
      'Progressive Web Apps (PWA)',
      'Role-Based Access Control (RBAC)',
      '3D Web UI / Three.js',
    ],
  },
  {
    category: 'Databases & Core CS',
    accent: 'indigo',
    items: [
      'SQL',
      'MySQL',
      'SQLite',
      'Database Management Systems (DBMS)',
      'Double-Entry Ledger Design',
      'Data Structures & Algorithms',
      'Software Design',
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
    // Note: Both extracted screen recordings are wired into portfolio.js.
    // Swap video files between TriageIQ and Apex Auto Imports if the recording timestamps belong to the opposite project.
    videos: [
      {
        src: '/assets/videos/demo-2026-12-16.mp4',
        title: 'Screen Recording Demo (2026-12-16)',
        type: 'local',
      },
    ],
    githubUrl: 'https://github.com/minhalbutt16',
    githubStatus: 'Repo upload in progress (@minhalbutt16)',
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
        title: 'Screen Recording Demo (2026-12-12)',
        type: 'local',
      },
    ],
    githubUrl: 'https://github.com/minhalbutt16',
    githubStatus: 'Repo upload in progress (@minhalbutt16)',
    liveUrl: '',
  },
  {
    id: 'studymate-ai',
    title: 'StudyMate AI',
    subtitle: 'Adaptive Learning, Knowledge-Gap Detection & Exam Readiness System',
    category: 'AI / ML',
    tags: ['AI / ML', 'Pandas', 'EdTech'],
    role: 'ML & Python Developer',
    oneLiner:
      'Personalized academic command center tracking live study sessions, predicting exam readiness, and detecting subject knowledge gaps.',
    longDescription:
      'StudyMate AI combines study tracking with adaptive ML predictions to help students identify weak subjects before exams. Features observed in the workspace include Subjects & Marks tracking, Books & Docs management, a Live Study Timer, AI Predictions (Predicted vs. Target Marks and Exam Readiness risk alerts), an AI Study Tutor, a Smart Study Planner, Reminders & PWA notifications, and Analytics & Reports.',
    architecture: 'Study Logs & Marks → Pandas Feature Engineering → Scikit-Learn ML Predictions → Adaptive Study Planner & Tutor',
    tech: ['Python', 'Pandas', 'Scikit-Learn', 'SQL', 'PWA', 'Data Visualization'],
    images: [
      {
        src: '/assets/images/studymate-dashboard.png',
        caption: 'StudyMate AI — Academic Command Center with ML Exam Readiness & Predicted vs Target Marks',
      },
    ],
    videos: [],
    githubUrl: 'https://github.com/minhalbutt16',
    githubStatus: 'Repo upload in progress (@minhalbutt16)',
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

export const experience = [
  {
    role: 'Web Developer',
    organization: 'fex technology',
    period: 'June 2026 – September 2026 (4 months)',
    location: 'Punjab, Pakistan',
    description:
      'Completed a 4-month Web Developer role building, testing, and supporting web software deliverables in Punjab, Pakistan.',
  },
  {
    role: 'Independent Client Software Delivery',
    organization: 'Custom Office Management System',
    period: 'Delivered Project',
    location: 'Remote / Pakistan',
    description:
      'Took client requirements from initial concept through database design and finished software handoff.',
  },
  {
    role: 'Project Exhibitor — Apex Auto Imports',
    organization: 'Technova Innovation Exhibition 2026',
    period: 'December 2026',
    location: 'Exhibition Showcase',
    description:
      'Showcased Apex Auto Imports (3D showroom + double-entry SQLite accounting platform) at Technova Expo 2026.',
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
    degree: 'Intermediate in Computer Science (ICS)',
    institution: 'Gujranwala (College)',
    period: 'Completed',
    details: 'Foundational computer science and mathematics.',
  },
];

export const certificates = [
  {
    title: 'Google AI Professional Certificate',
    issuer: 'Google',
    year: 'Verified on LinkedIn Profile',
  },
  {
    title: '2026 Aspire Leaders Program',
    issuer: 'Aspire Institute',
    year: '2026',
  },
  {
    title: 'Technova Innovation Exhibition 2026',
    issuer: 'Technova Expo',
    year: '2026',
  },
];

// Add verified client or mentor quotes here anytime:
export const testimonials = [];
