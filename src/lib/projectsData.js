// Verified against Somesh_Pandey_Resume.pdf and local project repositories.

export const projects = [
  {
    id: "landlogy",
    index: "01",
    title: "Landlogy",
    subtitle: "Multi-Surface Real Estate & Land Advisory Platform",
    category: "Full-Stack Monorepo",
    year: "2026",
    status: "Architecture & Live",
    previewType: "image",
    image: "/project/landogy.jpg",
    imageAlt: "Landlogy seller portal and enquiry intake interface",
    imageClassName: "object-cover object-top scale-[1.12] origin-top",
    summary:
      "Backend-first monorepo uniting a public seller intake portal, an internal admin CRM, and a PostgreSQL/Sequelize API with ACID lead-to-seller provisioning and multi-channel notifications.",
    problem:
      "Raw land and advisory deals are fragmented across calls and spreadsheets. Sellers lacked structured onboarding and status visibility, while operations teams needed one auditable CRM to qualify enquiries and curate listings.",
    architecture: [
      { label: "Seller Portal", detail: "React + Vite public intake & client status portal" },
      { label: "Admin CRM", detail: "React + TypeScript dashboard, analytics & audit logs" },
      { label: "REST API Layer", detail: "Node ESM, Express, JWT + RBAC & validation" },
      { label: "Data & Events", detail: "PostgreSQL (Sequelize), Brevo, TextBee, Web Push" },
    ],
    highlights: [
      "Enquiry-to-seller conversion executes inside a single ACID PostgreSQL transaction with idempotent checks, auto-provisioning accounts and initial property records.",
      "Public and in-portal 6-digit OTP password reset flows backed by bcrypt hashing, attempt limits, resend cooldowns, and forced first-login password rotation.",
      "Multi-channel alerts via Web Push service worker, bilingual Brevo emails (EN/HI), and TextBee SMS alongside immutable activity audit logs.",
      "Backed by 17 Sequelize schema/index migrations and 12 automated node:test suites verifying backend domain logic.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Sequelize",
      "Web Push",
      "REST APIs",
    ],
    stats: [
      { label: "Surfaces", value: "3 Apps" },
      { label: "Migrations", value: "17" },
      { label: "Tests", value: "12 Suites" },
    ],
    liveLink: "https://landlogy.vercel.app/",
    adminLink: "https://landlogy-admin.vercel.app/",
    githubLink: "https://github.com/Shiva-Singh09/Landlogy",
  },
  {
    id: "whatsapp-debate-agent",
    index: "02",
    title: "WhatsApp Multi-Agent Debate Bot",
    subtitle: "Agentic AI Decision Assistant via LangGraph.js",
    category: "Agentic AI",
    year: "2026",
    status: "Source & Architecture",
    previewType: "whatsapp-pipeline",
    summary:
      "Stateless WhatsApp bot orchestrating three AI agents (For, Against, and Judge) inside a parallel LangGraph.js StateGraph, delivering structured verdicts over Twilio webhooks.",
    problem:
      "Single-prompt chatbots tend to give one-sided answers to nuanced dilemmas. Users needed fast, balanced reasoning delivered right inside WhatsApp without managing extra apps or accounts.",
    architecture: [
      { label: "Twilio Webhook", detail: "POST /webhook with X-Twilio-Signature check" },
      { label: "Parallel Fan-Out", detail: "forNode & againstNode run concurrently" },
      { label: "Judge Synthesizer", detail: "judgeNode weighs both arguments into a verdict" },
      { label: "TwiML Dispatch", detail: "Formats structured WhatsApp reply via Express" },
    ],
    highlights: [
      "Modeled an explicit fan-out / fan-in LangGraph.js StateGraph coordinating Advocate, Critic, and Judge nodes powered by LangChain Anthropic (Claude).",
      "Hardened webhook endpoints with Twilio cryptographic signature verification, Zod startup/runtime env validation, and graceful TwiML error fallbacks.",
      "Instrumented with Pino structured JSON logging, Render health-check monitoring (/health), and zero-network Jest + Supertest unit/integration tests.",
      "Built as a stateless backend service for predictable horizontal scaling and simple ops.",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "LangGraph.js",
      "LangChain",
      "Claude API",
      "Twilio API",
      "Zod",
      "Pino",
      "Jest",
    ],
    stats: [
      { label: "Agents", value: "3 Parallel" },
      { label: "Runtime", value: "Stateless" },
      { label: "Tests", value: "Jest/Supertest" },
    ],
    liveLink: "",
    githubLink: "https://github.com/somesh5368/AI-Debate",
  },
  {
    id: "whispr",
    index: "03",
    title: "Whispr",
    subtitle: "Real-Time Messaging & Presence Platform",
    category: "Real-Time Systems",
    year: "2025 – 2026",
    status: "Live & Open Source",
    previewType: "image",
    image: "/project/Whispr.png",
    imageAlt: "Whispr real-time messaging platform interface",
    imageClassName: "object-cover object-bottom scale-[1.06] origin-bottom",
    summary:
      "Decoupled real-time chat app combining Express 5 REST APIs with Socket.io WebSockets for instant messaging, online presence, typing indicators, read receipts, and cloud media sharing.",
    problem:
      "Real-time chat requires tight synchronization between persistent history and live socket events while keeping authentication, CORS rules, and media uploads reliable on mobile.",
    architecture: [
      { label: "React 19 Client", detail: "Vite + Tailwind UI with socket.io-client" },
      { label: "API + Socket Hub", detail: "Node.js 22, Express 5 & Socket.io 4 server" },
      { label: "Auth & Validation", detail: "JWT + bcryptjs, CORS allowlist & RBAC" },
      { label: "Data & Media", detail: "MongoDB Atlas + Multer memory stream to Cloudinary" },
    ],
    highlights: [
      "Hosts REST endpoints and the Socket.io 4 WebSocket engine on a single HTTP server instance for unified auth and low-latency duplex messaging.",
      "Tracks live online/offline presence, typing indicators, and sent/delivered/read message status events in real time.",
      "Streams avatar and image attachments directly from memory buffers into Cloudinary without touching local disk.",
      "Responsive mobile-first UI with instant user search, filtering, and profile management.",
    ],
    technologies: [
      "React 19",
      "Node.js",
      "Express 5",
      "Socket.io",
      "MongoDB",
      "Cloudinary",
      "JWT",
      "Tailwind CSS",
    ],
    stats: [
      { label: "Transport", value: "REST + WS" },
      { label: "Receipts", value: "Live Sync" },
      { label: "Status", value: "Deployed" },
    ],
    liveLink: "https://whispr-nine.vercel.app",
    githubLink: "https://github.com/somesh5368/Whispr",
  },
  {
    id: "ccms",
    index: "04",
    title: "Campus Complaint Management",
    subtitle: "University Grievance Redressal Portal (Team)",
    category: "Civic / EdTech",
    year: "2024 – 2025",
    status: "Live & Open Source",
    previewType: "image",
    image: "/project/CCMS.png",
    imageAlt: "University of Lucknow Campus Grievance Redressal Portal interface",
    summary:
      "Role-based campus grievance platform built for University of Lucknow students to submit, categorize (5+ categories), locate via Mapbox, and track complaints through automated status updates.",
    problem:
      "Paper-based campus grievance workflows offered zero transparency after submission, delaying resolutions and leaving students without status updates.",
    architecture: [
      { label: "Student Portal", detail: "Issue submission, category picker & live tracker" },
      { label: "Admin Console", detail: "Role-based triage & status transition workflow" },
      { label: "REST Backend", detail: "Node.js + Express API with JWT & RBAC" },
      { label: "Geo & Storage", detail: "MongoDB persistence, Mapbox API & Cloudinary" },
    ],
    highlights: [
      "Designed and built the REST API powering 5+ complaint categories with JWT authentication and strict role-based access control.",
      "Implemented automated status tracking so students follow every ticket from submission to resolution.",
      "Integrated Mapbox API location tagging to help campus maintenance teams pinpoint reported issues quickly.",
      "Shipped as a collaborative team project with live deployment accessible to students.",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mapbox API",
      "JWT",
      "RBAC",
    ],
    stats: [
      { label: "Categories", value: "5+" },
      { label: "Security", value: "JWT + RBAC" },
      { label: "Status", value: "Live" },
    ],
    liveLink: "https://ccms-home.vercel.app/",
    githubLink:
      "https://github.com/HarshitPandey-2021/Campus-Complaint-Management-System/tree/somesh",
  },
];

export const experience = [
  {
    period: "Jul 2026 · Paid",
    role: "Full-Stack Developer Intern",
    company: "ModelSuite AI",
    mode: "Remote",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Git / GitHub"],
    bullets: [
      "Shipped a user notification system, backend security enhancements, and UI improvements on a shared production web application.",
      "Designed and optimized MongoDB schemas for new features to improve data consistency.",
      "Authored and merged ~10 pull requests through a structured Git/GitHub code review workflow in an agile remote team.",
    ],
  },
];

export const education = [
  {
    period: "2023 – 2027 (Expected)",
    degree: "B.Tech — Computer Science & Engineering (AI)",
    school: "University of Lucknow",
    score: "CGPA 8.2 / 10",
  },
  {
    period: "2024",
    degree: "Diploma — Computer Science & Engineering",
    school: "M.M.I.T., Siddharth Nagar",
    score: "77%",
  },
  {
    period: "2021",
    degree: "High School (Class X)",
    school: "LPM Public School",
    score: "75.8%",
  },
];

export const achievements = [
  {
    label: "Hackathon · Oct 2024",
    title: "NASA Space Apps Hackathon",
    detail:
      "Built the backend of a location-aware disaster alert web app powered by NASA APIs.",
  },
  {
    label: "Problem Solving",
    title: "150+ DSA Problems on LeetCode",
    detail:
      "Consistent practice across algorithms, data structures, and interview problem patterns.",
  },
  {
    label: "Open Source",
    title: "21 Public GitHub Repositories",
    detail:
      "Earned GitHub Pull Shark & Quickdraw achievements through collaborative PR workflows.",
  },
];

export const skillGroups = [
  {
    title: "Languages & CS Core",
    items: ["JavaScript (ES6+)", "Python", "SQL", "TypeScript", "DSA", "OS & Networks"],
  },
  {
    title: "Web, APIs & Real-Time",
    items: ["React.js", "Next.js", "Node.js", "Express.js", "Socket.io", "REST & JWT/RBAC"],
  },
  {
    title: "Databases & Cloud",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Sequelize", "AWS", "Vercel & Render"],
  },
  {
    title: "AI & Production Tooling",
    items: ["LangGraph.js", "LangChain", "Claude API", "RAG", "Jest / Supertest", "Zod & Pino"],
  },
];

export const profile = {
  name: "Somesh Pandey",
  shortName: "SP",
  role: "Software Development Engineer",
  tagline: "Full-Stack (MERN) & Agentic AI",
  location: "Lucknow, Uttar Pradesh, India",
  email: "spandey5368@gmail.com",
  phone: "+91 7880936679",
  phoneHref: "tel:+917880936679",
  availability: "Open to SDE & AI engineering roles · 2027 grad",
  resumePath: "/Somesh_Pandey_Resume.pdf",
  resumeDownloadName: "Somesh_Pandey_Resume.pdf",
  social: {
    github: "https://github.com/somesh5368",
    linkedin: "https://www.linkedin.com/in/pandeysomesh/",
    x: "https://x.com/Hey_Somesh",
  },
};
