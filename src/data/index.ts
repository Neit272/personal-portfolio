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

export const projects = [
  {
    id: 1,
    title: "Chill Time",
    description:
      "Built a Single Page Application (SPA) that aggregates and normalizes movie/comic data from distributed sources to provide a seamless entertainment experience.",
    thumbnail: "/projects/movie-time.jpg",
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "RESTful API",
      "Intersection Observer",
    ],
    github: null,
    demo: "https://chill-time-for-you.vercel.app",
  },
  {
    id: 2,
    title: "TerraTrack",
    description:
      "Developed an intuitive B2B product showcase platform for agricultural, forestry, and off-road specialty tires, featuring dynamic catalog management via Strapi CMS, optimized image delivery via Cloudinary, and an interactive specifications comparison interface.",
    thumbnail: "/projects/terratrack.jpg",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Shadcn UI",
      "Strapi v5",
      "Cloudinary",
      "Lightbox",
    ],
    github: null,
    demo: "https://terra-track-showcase.vercel.app/",
  },
  {
    id: 3,
    title: "Chinese Learn",
    description:
      "A modern mobile-first Chinese learning application. Features an interactive flashcard review session powered by the SM-2 spaced repetition algorithm, dynamic stroke order animations, dictionary search, and progress tracking statistics.",
    thumbnail: "/projects/chinese-learn.jpg",
    technologies: [
      "Next.js 16",
      "React 19",
      "Mantine 9",
      "Zustand",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
      "Framer Motion",
      "Hanzi Writer",
    ],
    github: null,
    demo: "https://chinese-learn-hehe.vercel.app/",
  },
  {
    id: 4,
    title: "Nexus HRM",
    description:
      "An internal employee management and automated attendance platform. Implements location-based check-in via Geofencing GPS and network IP verification, structured request submission workflows, and a secure PDF document distribution mechanism protected by email-based 2FA.",
    thumbnail: "/projects/nexus-hrm.jpg",
    technologies: [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "Express",
      "PostgreSQL",
      "Supabase",
      "Node.js",
      "JWT Auth",
      "Nodemailer",
    ],
    github: null,
    demo: "https://employee-management-prj.vercel.app/",
  },
  {
    id: 5,
    title: "Arcanum Tarot",
    description:
      "An immersive, AI-powered Tarot card reading web application featuring fluid 3D card physics, customizable spreads, and holistic reading interpretations generated by LLM APIs based on user questions and context.",
    thumbnail: "/projects/tarot-platform.jpg",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind v4",
      "Framer Motion",
      "Google GenAI",
      "OpenAI",
      "Zustand",
    ],
    github: null,
    demo: "https://tinh-van-tarot.vercel.app/",
  },
];
