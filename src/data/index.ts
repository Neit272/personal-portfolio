export type ProjectCategory = "Fullstack" | "AI & ML" | "Security";

export interface ProjectItem {
  id: number;
  title: string;
  category: ProjectCategory;
  description: string;
  highlights: string[];
  thumbnail: string;
  technologies: string[];
  github: string | null;
  demo: string | null;
}

export const personalInfo = {
  name: "Tran Huynh Tien",
  title: "Fullstack Developer",
  avatar: "/images/avatar.jpg",
  intro:
    "Fullstack Developer and Information Security graduate with hands-on experience building end-to-end web platforms, integrating AI models, and engineering secure, high-performance user experiences.",
  dob: "February 27, 2004",
  gender: "Male",
  address: "Ho Chi Minh City",
  email: "tranhuynhtien.work@gmail.com",
  phone: "(+84) 767533227",
  objective:
    "To engineer scalable, secure fullstack products that bridge modern web interfaces, backend systems, and practical AI capabilities to deliver real value to users.",
  github: "https://github.com/Neit272",
  portfolioRepo: "https://github.com/Neit272/personal-portfolio",
  linkedin: "https://www.linkedin.com/in/trtieens/",
};

export const education = [
  {
    id: 1,
    school: "University of Information Technology - VNUHCM",
    major: "Bachelor of Information Security",
    gpa: "3.02 / 4.0",
    period: "2022 - 2026",
  },
];

export const experience = [
  {
    id: 3,
    company: "Microbox",
    role: "Junior Fullstack Developer",
    period: "Jul 2026 - Dec 2026",
    highlights: [
      "Developed and maintained frontend and backend components for a smart home platform, enabling seamless communication and interaction between connected IoT devices.",
      "Worked on developing, integrating, and optimizing AI models to support intelligent device interaction, automation, and smart home functionalities.",
      "Contributed to the design and implementation of end-to-end system features, connecting AI capabilities with backend services and user-facing interfaces to improve system functionality and user experience.",
    ],
  },
  {
    id: 2,
    company: "GENX PKS",
    role: "Freelance Lead Developer & Frontend Intern",
    period: "Mar 2026 - Jul 2026",
    highlights: [
      "Promoted to Freelance Lead after a successful internship; oversaw frontend architecture, task delegation, and collaborated with client stakeholders.",
      "Developed responsive, mobile-first web interfaces from Figma designs using React, TypeScript, and Tailwind CSS.",
      "Implemented interactive micro-animations with Framer Motion and optimized client-side load speed via code-splitting.",
    ],
  },
  {
    id: 1,
    company: "Euroma Tire",
    role: "Fullstack Developer Freelance",
    period: "Aug 2025 - Nov 2025",
    highlights: [
      "Designed and built a comprehensive B2B tire corporate website and product catalog showcase from scratch.",
      "Implemented a Headless CMS solution using Strapi v5 to empower non-technical clients to update catalog content dynamically.",
      "Developed the frontend using Next.js 15 (SSR/ISR) to maximize SEO capability, search visibility, and Core Web Vitals performance.",
      "Integrated Cloudinary API for automated image hosting, resizing, and delivery optimization, reducing bandwidth usage.",
    ],
  },
];

export const skills = {
  technical: [
    { name: "Python", category: "AI & Machine Learning" },
    { name: "PyTorch", category: "AI & Machine Learning" },
    { name: "Hugging Face", category: "AI & Machine Learning" },
    { name: "SLM Fine-tuning (LoRA/PEFT)", category: "AI & Machine Learning" },
    { name: "Model Quantization (GGUF)", category: "AI & Machine Learning" },
    { name: "AI Model Integration", category: "AI & Machine Learning" },
    { name: "TypeScript", category: "Web Development" },
    { name: "React.js", category: "Web Development" },
    { name: "Next.js", category: "Web Development" },
    { name: "Tailwind CSS", category: "Web Development" },
    { name: "Redux / Zustand", category: "Web Development" },
    { name: "Node.js (Express)", category: "Web Development" },
    { name: "RESTful APIs", category: "Web Development" },
    { name: "PostgreSQL", category: "Web Development" },
    { name: "Authentication & Authorization", category: "Cybersecurity" },
    { name: "Web Application Security (OWASP Top 10)", category: "Cybersecurity" },
  ],
  soft: [
    "Problem Solving",
    "Self-learning",
    "Systems Thinking",
    "Critical Thinking",
    "Attention to Detail",
    "Team Collaboration",
    "Effective Communication",
    "Adaptability",
    "Analytical Skills",
    "Ethical Mindset",
  ],
  languages: [
    { name: "English", proficiency: "Professional working proficiency (TOEIC LR 950 / 990)" },
    { name: "Vietnamese", proficiency: "Native" },
  ],
};

export const certifications = [
  {
    id: 1,
    title: "TOEIC Listening & Reading",
    score: "950 / 990",
    issuer: "Educational Testing Service (ETS)",
    issued: "Issued: Aug 2026",
    description:
      "Demonstrated high-level English fluency and comprehension in business and academic environments.",
  },
];

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: "Nexus HRM",
    category: "Fullstack",
    description:
      "Internal employee management and automated attendance platform with GPS geofencing, office WiFi IP verification, approval workflows, and 2FA-protected PDF document distribution.",
    highlights: [
      "HS256 JWT auth, salted scrypt password hashing, and transparent legacy rehash",
      "Haversine GPS geofencing (<= 100m), IP allowlist, and email OTP 2FA",
      "10 automated security tests covering auth impersonation and rate limiting",
    ],
    thumbnail: "/projects/nexus-hrm.jpg",
    technologies: [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "Express",
      "PostgreSQL",
      "Supabase",
      "JWT Auth",
      "Nodemailer",
    ],
    github: "https://github.com/Neit272/HRM-project",
    demo: "https://employee-management-prj.vercel.app/",
  },
  {
    id: 2,
    title: "Chinese Learn",
    category: "Fullstack",
    description:
      "Mobile-first Mandarin learning platform featuring spaced-repetition flashcards, animated Hanzi stroke order practice, dictionary search, and progress tracking.",
    highlights: [
      "Deterministic SM-2 spaced repetition engine with Vitest coverage",
      "Constant-time SEED_SECRET guard and strict audio path traversal protection",
      "HSK 2.0/3.0 curriculum datasets backed by Prisma and PostgreSQL",
    ],
    thumbnail: "/projects/chinese-learn.jpg",
    technologies: [
      "Next.js 16",
      "React 19",
      "Mantine 9",
      "Zustand",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
      "Hanzi Writer",
    ],
    github: "https://github.com/Neit272/chinese-learn",
    demo: "https://chinese-learn-hehe.vercel.app/",
  },
  {
    id: 3,
    title: "Arcanum Tarot",
    category: "AI & ML",
    description:
      "Interactive AI-powered Tarot reading application combining 3D card physics, customizable spreads, and contextual follow-up dialogue powered by a multi-model Gemini cascade.",
    highlights: [
      "Server-only Gemini API integration with deterministic offline fallback",
      "Strict payload validation, allowlists, and sliding-window IP rate limiting",
      "Complete 78-card deck verified with Vitest across spreads and API routes",
    ],
    thumbnail: "/projects/tarot-platform.jpg",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Three.js",
      "Framer Motion",
      "Google GenAI",
      "Zustand",
    ],
    github: "https://github.com/Neit272/tarot-platform",
    demo: "https://tinh-van-tarot.vercel.app/",
  },
  {
    id: 4,
    title: "TerraTrack",
    category: "Fullstack",
    description:
      "B2B product catalog and specification comparison platform for agricultural, forestry, and off-road specialty tires powered by Next.js 15 SSR/ISR and Strapi v5 Headless CMS.",
    highlights: [
      "Cloudinary responsive transformation pipeline (q_auto, f_auto)",
      "Structured Strapi v5 schemas for tread patterns and multi-SKU specs",
      "Verified frontend typecheck, lint, Vitest suite, and static build",
    ],
    thumbnail: "/projects/terratrack.jpg",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Shadcn UI",
      "Strapi v5",
      "Cloudinary",
    ],
    github: null,
    demo: "https://terra-track-showcase.vercel.app/",
  },
  {
    id: 5,
    title: "FL-IIDS",
    category: "AI & ML",
    description:
      "Federated Learning Incremental Intrusion Detection System built with Flower and TensorFlow/Keras on UNSW-NB15, combining Dynamic Example Memory (DEM) and Label Gradient Balancing.",
    highlights: [
      "83.71% Round-3 accuracy in full mode (+2.12% over 81.58% baseline)",
      "Distributed multi-client simulation orchestrated via Flower framework",
      "Reproducible experiment logs and automated unittest validation in CI",
    ],
    thumbnail: "/projects/fl-iids.svg",
    technologies: ["Python", "TensorFlow", "Flower", "UNSW-NB15", "Federated Learning"],
    github: "https://github.com/Neit272/FL-IIDS",
    demo: null,
  },
  {
    id: 6,
    title: "Malicious Domain Detector (MADONNA)",
    category: "AI & ML",
    description:
      "Practical reimplementation of the MADONNA paper for detecting malicious domains using 13 statistical lexical/DNS/WHOIS features, served via Flask API to a Chrome Extension.",
    highlights: [
      "Compressed Keras baseline (25,108 B) to INT8 TFLite (2,456 B) — 10.22x smaller",
      "Zero-dependency RFC hostname validation hardened against malformed input",
      "Automated unittest suite covering validator rules and artifact integrity",
    ],
    thumbnail: "/projects/malicious-domain.svg",
    technologies: ["Python", "TensorFlow", "TFLite", "Flask", "Chrome Extension"],
    github: "https://github.com/Neit272/Malicious-Domain-Checker",
    demo: null,
  },
  {
    id: 7,
    title: "API Security Gateway (Kong)",
    category: "Security",
    description:
      "Defense-in-depth API security architecture combining Kong API Gateway, Express.js, JWT/API Key authentication, token revocation blacklisting, and Splunk HEC logging.",
    highlights: [
      "Fail-closed SHA-256 token blacklist check returning 503 on store errors",
      "Declarative Kong routing, rate limiting, and Helmet security headers",
      "Automated Node security tests verifying 401/503 enforcement",
    ],
    thumbnail: "/projects/api-security.svg",
    technologies: ["Kong Gateway", "Node.js", "Express", "JWT", "SQLite", "Docker", "Splunk"],
    github: "https://github.com/Neit272/API-Security-with-API-Gateway-Management",
    demo: null,
  },
  {
    id: 8,
    title: "Chill Time",
    category: "Fullstack",
    description:
      "Single Page Application aggregating multi-source entertainment catalogs with HLS streaming playback, persistent episode history, and an SSRF-hardened streaming proxy.",
    highlights: [
      "Replaced shell-spawned curl proxy with native fetch and manual redirect checks",
      "Blocks loopback, RFC1918, cloud metadata, IPv6-mapped, and CRLF header attacks",
      "Vitest adversarial security tests covering SSRF and playlist rewriting",
    ],
    thumbnail: "/projects/movie-time.jpg",
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "HLS.js",
      "RESTful API",
      "Intersection Observer",
    ],
    github: null,
    demo: "https://chill-time-for-you.vercel.app",
  },
  {
    id: 9,
    title: "Agent Office",
    category: "AI & ML",
    description:
      "Standalone 16-bit pixel-art virtual studio that visualizes live AI coding agent activity, subagents, and token cache telemetry with zero runtime dependencies and zero LLM token overhead.",
    highlights: [
      "Read-only transcript tailing and secret-redacted lifecycle hooks (0 extra LLM calls)",
      "480x270 pixel studio with BFS pathfinding, activity-reactive monitors, and Demo mode",
      "Pure Node.js SSE collector and Vanilla TS frontend verified by 10 Vitest tests",
    ],
    thumbnail: "/projects/agent-office.png",
    technologies: [
      "TypeScript",
      "Node.js",
      "Canvas 2D",
      "SSE",
      "Vite",
      "Vitest",
      "Python",
    ],
    github: "https://github.com/Neit272/agent-office",
    demo: null,
  },
];
