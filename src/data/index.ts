export const personalInfo = {
  name: "Tran Huynh Tien",
  title: "Information Security Student\nDeveloper",
  avatar: "/images/avatar.jpg",
  intro: "An Information Security student with a strong passion for web development. I love building web applications focusing on smooth user experiences, optimal performance, and robust data management systems.",
  dob: "February 27, 2004",
  gender: "Male",
  address: "Ho Chi Minh City",
  email: "tranhuynhtien.work@gmail.com",
  phone: "(+84) 767533227",
  objective: "To become a comprehensive Developer by leveraging my knowledge of cybersecurity and software engineering to construct practical products that deliver significant value to users.",
  github: "https://github.com/Neit272",
  linkedin: "https://www.linkedin.com/in/trtieens/",
};

export const education = [
  {
    id: 1,
    school: "University of Information Technology - VNUHCM",
    major: "Information Security",
    gpa: "7.55 / 10",
    period: "Sep 2022 - Present",
  },
];

export const experience = [
  {
    id: 3,
    company: "Công ty TNHH GENX PK STORY",
    role: "Freelance Lead Developer",
    period: "May 2026 - Jul 2026",
    description: "Assumed leadership responsibilities following a successful internship. Guided frontend development architecture, delegated tasks to junior developers, and collaborated directly with clients to refine business requirements and ensure high-quality software delivery.",
  },
  {
    id: 2,
    company: "Công ty TNHH GENX PK STORY",
    role: "Frontend Developer Intern",
    period: "Mar 2026 - May 2026",
    description: "Focused exclusively on frontend development, building and maintaining responsive user interfaces. Translated UI/UX designs from Figma into high-quality, reusable components using React and Tailwind CSS. Ensured cross-browser compatibility, implemented fluid CSS animations, and contributed to optimizing client-side performance and writing clean, maintainable UI code.",
  },
  {
    id: 1,
    company: "Công ty TNHH Cơ Khí Tín Đạt",
    role: "Freelance Fullstack Developer",
    period: "Aug 2025 - Nov 2025",
    description: "Designed, developed, and deployed a B2B corporate and e-commerce platform from scratch. Architected a Headless CMS solution using Strapi v5 for dynamic content management. Developed a responsive front-end with Next.js 15, optimized for SEO and Core Web Vitals using SSR and ISR. Integrated Cloudinary for automated media optimization, improving overall site performance.",
  }
];

export const skills = {
  technical: [
    { name: "Python", category: "Language" },
    { name: "C/C++", category: "Language" },
    { name: "HTML", category: "Language" },
    { name: "CSS", category: "Language" },
    { name: "JavaScript", category: "Language" },
    { name: "TypeScript", category: "Language" },
    { name: "React", category: "Framework/Library" },
    { name: "Next.js", category: "Framework/Library" },
    { name: "Vite", category: "Framework/Library" },
    { name: "Tailwind CSS", category: "Framework/Library" },
    { name: "Shadcn UI", category: "Framework/Library" },
    { name: "MySQL", category: "Database" },
    { name: "MongoDB", category: "Database" },
    { name: "PostgreSQL", category: "Database" },
    { name: "Git", category: "Tools" },
    { name: "Wireshark", category: "Tools" },
    { name: "Burp Suite", category: "Tools" },
    { name: "Nmap", category: "Tools" },
    { name: "Networking (TCP/IP, Routing, Firewall)", category: "Knowledge" },
    { name: "Security (Penetration Testing, Malware)", category: "Knowledge" },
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
    "Ethical Mindset"
  ],
  languages: [
    { name: "English", proficiency: "TOEIC Listening & Reading: 950 / 990 (Advanced Proficiency)" },
    { name: "Vietnamese", proficiency: "Native" },
  ],
};

export const certifications = [
  {
    id: 1,
    title: "TOEIC Listening & Reading",
    score: "950 / 990",
    issuer: "Educational Testing Service (ETS)",
    description: "Demonstrated high-level English fluency and comprehension in business and academic environments.",
  },
];


export const projects = [
  {
    id: 1,
    title: "Chill Time",
    description: "Built a Single Page Application (SPA) that aggregates and normalizes movie/comic data from distributed sources to provide a seamless entertainment experience.",
    thumbnail: "/projects/movie-time.jpg",
    technologies: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "RESTful API", "Intersection Observer"],
    github: null,
    demo: "https://chill-time-for-you.vercel.app",
  },
  {
    id: 2,
    title: "TerraTrack",
    description: "Developed an intuitive B2B product showcase platform for agricultural, forestry, and off-road specialty tires, featuring dynamic catalog management via Strapi CMS, optimized image delivery via Cloudinary, and an interactive specifications comparison interface.",
    thumbnail: "/projects/terratrack.jpg",
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind v4", "Shadcn UI", "Strapi v5", "Cloudinary", "Lightbox"],
    github: null,
    demo: "https://terra-track-showcase.vercel.app/",
  },
  {
    id: 3,
    title: "Chinese Learn",
    description: "A modern mobile-first Chinese learning application. Features an interactive flashcard review session powered by the SM-2 spaced repetition algorithm, dynamic stroke order animations, dictionary search, and progress tracking statistics.",
    thumbnail: "/projects/chinese-learn.jpg",
    technologies: ["Next.js 16", "React 19", "Mantine 9", "Zustand", "Prisma", "PostgreSQL", "Tailwind CSS", "Framer Motion", "Hanzi Writer"],
    github: null,
    demo: "https://chinese-learn-hehe.vercel.app/",
  },
  {
    id: 4,
    title: "Nexus HRM",
    description: "An internal employee management and automated attendance platform. Implements location-based check-in via Geofencing GPS and network IP verification, structured request submission workflows, and a secure PDF document distribution mechanism protected by email-based 2FA.",
    thumbnail: "/projects/nexus-hrm.jpg",
    technologies: ["React 18", "Vite", "Tailwind CSS", "Express", "PostgreSQL", "Supabase", "Node.js", "JWT Auth", "Nodemailer"],
    github: null,
    demo: "https://employee-management-prj.vercel.app/",
  },
  {
    id: 5,
    title: "Arcanum Tarot",
    description: "An immersive, AI-powered Tarot card reading web application featuring fluid 3D card physics, customizable spreads, and holistic reading interpretations generated by LLM APIs based on user questions and context.",
    thumbnail: "/projects/tarot-platform.jpg",
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "Framer Motion", "Google GenAI", "OpenAI", "Zustand"],
    github: null,
    demo: "https://tinh-van-tarot.vercel.app/",
  },
];

