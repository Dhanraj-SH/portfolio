import type { IconName } from "./Icon";

export interface Project { tag: string; title: string; blurb: string; href: string; stack: string[] }
export interface Service { title: string; description: string; items: { title: string; detail: string }[] }
export interface Role { year: string; company: string; period: string; summary: string; siteHref?: string }
export interface SkillGroup { label: string; items: string }
export interface Link { label: string; href: string; icon: IconName }

export const profile = {
  email: "mail4dhanrajsh@gmail.com",
  phone: "+917795375324",
  intro: "Full-stack software engineer building fast React front ends and reliable, queue-backed Node.js services.",
  lead: ["I build dependable software,", "and I want to build it", "in Japan."],
  about: [
    "I graduated in Computer Science and Design Engineering from Alva’s Institute of Engineering and Technology in 2026 (CGPA 8.5). I’ve solved 300+ LeetCode problems and work comfortably in business-level English.",
    "My goal is to grow as an engineer in Japan, and I’m applying to the HENNGE Global Internship Program as a first step.",
    "I work with an AI-assisted workflow: AI tools help me scaffold, review and debug faster, and I check every change myself before it ships. This portfolio was built that way.",
    "I’m a core member of Google Developer Student Clubs and help organize hackathons and talks at EDWINNOVA, the Open Source Lab. I’m also working through AWS Fundamentals and an AWS and Docker DevOps cohort.",
  ],
} as const;

export const projects: Project[] = [
  { tag: "Backend", title: "QueueSkip", blurb: "Movie ticket booking with Redis seat holds, idempotent payments and BullMQ workers.", href: "https://github.com/Dhanraj-SH/queueskip", stack: ["Node.js", "Express", "MongoDB", "Redis", "BullMQ", "Docker"] },
  { tag: "Systems", title: "Luminous", blurb: "Distributed video generation platform with a Redis queue, worker service and MinIO storage.", href: "https://github.com/Dhanraj-SH/Luminous", stack: ["React", "Node.js", "PostgreSQL", "Redis", "MinIO", "Docker"] },
  { tag: "Full-stack", title: "WeebSpace", blurb: "Manga reading and tracking platform with role-based access and Cloudflare R2 media.", href: "https://github.com/Dhanraj-SH/weebspace", stack: ["React", "TypeScript", "Express", "MongoDB", "Cloudflare R2"] },
  { tag: "AI/ML", title: "FinSight", blurb: "Financial sentiment analysis with FinBERT and a multi-stage LangGraph workflow.", href: "https://github.com/Dhanraj-SH/Finsight_agent", stack: ["Python", "FastAPI", "LangGraph", "FinBERT", "Groq API"] },
];

export const services: Service[] = [
  { title: "Full-stack development", description: "React and TypeScript front ends talking to Node.js APIs that stay correct under load.", items: [
    { title: "Frontend", detail: "React, TypeScript, Tailwind CSS" },
    { title: "Backend APIs", detail: "Node.js, Express, FastAPI, JWT, RBAC" },
    { title: "Databases", detail: "MongoDB, PostgreSQL, Redis" } ] },
  { title: "Reliable backend systems", description: "Seat holds, idempotent payments and queue workers: the parts that must not fail twice.", items: [
    { title: "Concurrency control", detail: "Redis TTL holds, Lua scripts, atomic updates" },
    { title: "Async processing", detail: "BullMQ, transactional outbox, workers" },
    { title: "Object storage", detail: "MinIO, Cloudflare R2" } ] },
  { title: "Delivery and tooling", description: "Containerized, reviewed and deployed through a clean pipeline.", items: [
    { title: "Containers", detail: "Docker, Docker Compose, monorepos" },
    { title: "CI/CD", detail: "Git workflows, Vercel previews and production" },
    { title: "Quality", detail: "Testing, code reviews, root-cause analysis" } ] },
];

export const keywords = ["React", "TypeScript", "Node.js", "Redis", "PostgreSQL", "MongoDB", "Docker", "BullMQ"];

export const roles: Role[] = [
  { year: "2026", company: "Lorenta Technologies", period: "May 2026 – Now", siteHref: "https://www.lorentatechnologies.com/", summary: "Software Development Engineer, Frontend. Built the corporate website, PrintPoint app and PrintPoint Web with React, TypeScript, Tailwind and React Native. The website scores 100 SEO, 100 Best Practices and 96 mobile Accessibility on Lighthouse." },
  { year: "2025", company: "Vithsutra Technologies", period: "Sep 2025 – May 2026", summary: "Product Design Intern, AI/ML Apprenticeship. Built a Python NLP chatbot for an IoT learning platform and wrote architecture documentation." },
];

export const skills: SkillGroup[] = [
  { label: "Languages", items: "TypeScript, JavaScript, Python, Java, C++" },
  { label: "Frontend", items: "React, React Native, Tailwind CSS" },
  { label: "Backend", items: "Node.js, Express, FastAPI, REST, JWT, RBAC" },
  { label: "Data", items: "MongoDB, PostgreSQL, Redis, MinIO, Cloudflare R2" },
  { label: "Workflow", items: "AI-assisted development, code reviews, debugging, Agile" },
  { label: "Systems", items: "Concurrency control, idempotency, queues, caching, Docker, CI/CD" },
];

export const links: Link[] = [
  { label: "GitHub", href: "https://github.com/Dhanraj-SH", icon: "gh" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dhanraj-s-h-53791b251", icon: "in" },
  { label: "LeetCode", href: "https://leetcode.com/u/dhanraj-sh", icon: "code" },
  { label: "HackerRank", href: "https://www.hackerrank.com/profile/dhanrajsh", icon: "term" },
];
