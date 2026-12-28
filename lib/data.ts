/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH — every section of the site renders from this file.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const person = {
  name: "Samad Alakbarov",
  role: "Fullstack developer — Baku, Azerbaijan",
  email: "samad.a.alakbarov@gmail.com",
  phone: "+994 50 348 02 60",
  phoneHref: "+994503480260",
  github: "https://github.com/Samad126",
  githubHandle: "github.com/Samad126",
  linkedin: "https://linkedin.com/in/samad-alakbarov",
  linkedinHandle: "in/samad-alakbarov",
  location: "Baku, Azerbaijan",
  timezone: "Baku · GMT+4",
} as const;

export const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
] as const;

/** Background-removed cut-outs live in public/. */
export const portrait = "/portrait.png";
export const portraitFull = "/portrait-full.png";

export const marquee = [
  "React", "Next.js", "TypeScript", "NestJS", "Node.js", "Redux Toolkit", "Zustand",
  "TanStack Query", "WebSockets", "Prisma", "PostgreSQL", "Tailwind", "Vitest", "Playwright",
  "Docker", "AWS",
] as const;

export const whatIDo = [
  {
    title: "Frontend",
    text: "React and Next.js interfaces with strict TypeScript, complex state and real-time data. Dashboards, forms and flows that stay fast and accessible.",
    link: "See work",
    href: "#work",
  },
  {
    title: "Backend",
    text: "NestJS and Node.js APIs with Prisma and PostgreSQL. REST and WebSockets, with JWT and role-based access.",
    link: "See skills",
    href: "#skills",
  },
  {
    title: "Quality",
    text: "Unit, integration and end-to-end testing with Vitest, Jest and Playwright, and CI/CD with GitHub Actions. AI-assisted code is reviewed before it merges.",
    link: "How I work",
    href: "#about",
  },
] as const;

export const projects = [
  {
    client: "Personal project · Live",
    title: "Nextudy",
    result: "Generates flashcards, questions and quizzes from uploaded study materials, with document-grounded chat, role-based workspaces and Google sign-in.",
    tags: ["NestJS", "Next.js", "Gemini API"],
    href: "https://nextudy.alakbaroff.com",
    image: "/project-nextudy.png",
  },
  {
    client: "Personal project · Live",
    title: "File Converter",
    result: "Converts documents, PDFs, audio and video. No account, and nothing is kept.",
    tags: ["Next.js", "Documents", "Audio & video"],
    href: "https://converter.alakbaroff.com",
    image: "/project-converter.png",
  },
  {
    client: "KODAZE LTD",
    title: "inKredo",
    result: "Fintech application with modules for HR, contracts, user administration and accounting.",
    tags: ["React", "Next.js", "TypeScript"],
  },
  {
    client: "KODAZE LTD",
    title: "Korrektor",
    result: "AI writing assistant that finds and fixes grammar errors in Azerbaijani text, in real time.",
    tags: ["React", "Redux Toolkit", "WebSockets"],
  },
  {
    client: "Bridge Spero · Live",
    title: "Bridge Spero",
    result: "Education platform connecting students and teachers, with course groups, live lessons and notifications.",
    tags: ["Next.js", "TypeScript", "Redux Toolkit"],
    href: "https://bridgespero.alakx.com",
  },
  {
    client: "OENVA LLC",
    title: "Knowledge competition app",
    result: "300+ daily active users, with authentication, scoring logic and responsive quiz screens.",
    tags: ["React", "Redux Toolkit", "Tailwind CSS"],
  },
] as const;

export const numbers = [
  { value: "2+", label: "years of professional experience" },
  { value: "300+", label: "daily active users on one app" },
  { value: "3", label: "developers led" },
] as const;

export const bio = [
  "I build the screens people use and the APIs behind them. Most of my work has been in fintech, AI and education, where the interface has to be fast, correct and safe with other people's data.",
  "My work sits between frontend craft and backend discipline. I care about types, validation and tests, and I use AI coding tools daily on the condition that I review and test what they write.",
  "I live in Baku and speak Azerbaijani and English.",
] as const;

export const statement = {
  lead: "Professional experience since 2024: a fintech application, a real-time AI writing assistant, and an education platform where I led three developers.",
  side: [
    "Fullstack with React, Next.js, NestJS and PostgreSQL — type-safe, maintainable applications from UI to API.",
    "I use AI coding tools daily (Copilot, Cursor, Claude Code) and review, test and security-check everything they produce before it merges.",
  ],
} as const;

export type Role = {
  when: string;
  place: string;
  title: string;
  org: string;
  points: string[];
  tags: string[];
};

export const experience: Role[] = [
  {
    when: "Apr 2026 — Sep 2026",
    place: "Baku",
    title: "Trainee, Career Excellence Program",
    org: "EPAM Systems",
    points: [
      "Completed the JavaScript Software Engineering with AI Tools program and built a practice project with unit and integration tests in Vitest.",
      "Covered TypeScript, React, Node.js, development methodologies, code quality, CI/CD, AWS and AI-assisted engineering.",
    ],
    tags: ["TypeScript", "React", "Node.js", "Vitest", "AWS"],
  },
  {
    when: "Oct 2025 — Dec 2025",
    place: "Baku",
    title: "Frontend Developer",
    org: "Bridge Spero · Startup",
    points: [
      "Led a team of three developers building the Bridge Spero education platform with Next.js and TypeScript.",
    ],
    tags: ["Next.js", "TypeScript"],
  },
  {
    when: "Aug 2025 — Sep 2025",
    place: "Baku",
    title: "Full-Stack Developer",
    org: "KODAZE LTD",
    points: [
      "Built an application with a NestJS backend and a Next.js frontend.",
    ],
    tags: ["NestJS", "Next.js"],
  },
  {
    when: "Apr 2025 — Jul 2025",
    place: "Baku",
    title: "Frontend Developer",
    org: "KODAZE LTD",
    points: [
      "Built the inKredo fintech application with React/Next.js and TypeScript.",
    ],
    tags: ["React", "Next.js", "TypeScript"],
  },
  {
    when: "Sep 2024 — Mar 2025",
    place: "Baku",
    title: "Frontend Intern",
    org: "KODAZE LTD",
    points: [
      "Built Korrektor, an AI writing assistant with real-time corrections.",
    ],
    tags: ["React", "WebSockets"],
  },
  {
    when: "Jun 2024 — Jan 2025",
    place: "Baku · Freelance",
    title: "Frontend Developer",
    org: "OENVA LLC",
    points: [
      "Built the OENVA knowledge competition app in React.",
    ],
    tags: ["React"],
  },
];

export const skillRows = [
  { label: "Languages", value: "JavaScript (ES6+), TypeScript, SQL, HTML5, CSS3" },
  { label: "Frontend", value: "React, Next.js, Redux Toolkit, Zustand, TanStack Query, Tailwind CSS" },
  { label: "Backend", value: "Node.js, NestJS, REST APIs, WebSockets, PostgreSQL, Prisma, JWT / RBAC" },
  { label: "Testing", value: "Vitest, Jest, React Testing Library, Playwright" },
  { label: "Tools & cloud", value: "Git, GitHub Actions (CI/CD), Docker, AWS, Vercel" },
  { label: "AI-assisted development", value: "Claude Code, GitHub Copilot, Cursor" },
] as const;

export const educationItems = [
  {
    degree: "Master of Data Analysis",
    school: "Azerbaijan Technical University",
    when: "Sep 2026 — Present",
  },
  {
    degree: "Bachelor of Information Technology",
    school: "Baku Engineering University",
    when: "Sep 2022 — Jul 2026",
  },
] as const;

export const languages = [
  { name: "Azerbaijani", level: "Native" },
  { name: "English", level: "B2 Intermediate" },
] as const;

export const certificates = [
  { name: "Career Excellence Program: JavaScript Software Engineering with AI Tools", issuer: "EPAM", when: "Sep 2026" },
  { name: "EngX Bootcamp (20 hours)", issuer: "EPAM", when: "Jul 2026" },
  { name: "GitHub Actions for CI/CD: Build, Test, and Deploy", issuer: "LinkedIn Learning", when: "Jul 2026" },
  { name: "Introduction to Prompt Engineering for Generative AI", issuer: "LinkedIn Learning", when: "Apr 2026" },
] as const;

export const contactRows = [
  { label: "Phone", value: person.phone, href: `tel:${person.phoneHref}` },
  { label: "GitHub", value: person.githubHandle, href: person.github, external: true },
  { label: "LinkedIn", value: person.linkedinHandle, href: person.linkedin, external: true },
  { label: "Based in", value: person.location },
] as const;
