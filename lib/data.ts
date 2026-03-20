import type {
  Project,
  ResumeVariant,
  SkillCategory,
  NowEntry,
  EngineeringPrinciple,
} from "@/types";

// ─────────────────────────────────────────────────────────────────────────────
// IDENTITY
// TODO: Replace all placeholder values with your real information.
// ─────────────────────────────────────────────────────────────────────────────
export const IDENTITY = {
  name: "Your Name",                               // TODO: Your full name
  role: "Software & Backend Engineer",              // TODO: Your current role/title
  tagline: "I design systems, build products, and ship things that work.", // TODO
  location: "Lagos, Nigeria",                      // TODO: Your location
  email: "you@example.com",                        // TODO: Your email
  github: "https://github.com/yourusername",       // TODO: GitHub URL
  linkedin: "https://linkedin.com/in/yourusername",// TODO: LinkedIn URL
  whatsapp: "",                                    // TODO: Optional WhatsApp link
  positioning:
    "Backend & Mobile Developer exploring intelligent systems.",  // TODO
};

// ─────────────────────────────────────────────────────────────────────────────
// ABOUT
// TODO: Write your own concise engineering-focused bio (2–3 sentences max).
// Focus on direction and what you're building toward — not personal history.
// ─────────────────────────────────────────────────────────────────────────────
export const ABOUT = {
  bio: `
    TODO: Write a focused 2–3 sentence bio here. Speak to your engineering
    direction, the kinds of problems you enjoy solving, and where you're headed.
    Avoid a resume recitation — this is your engineering perspective.
  `,
  availableForWork: true,     // TODO: Set to false if not available
};

// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS
// TODO: Replace with your actual projects. Aim for 3–5 strong case studies.
// Delete the placeholder and add real entries. Each field matters.
// ─────────────────────────────────────────────────────────────────────────────
export const PROJECTS: Project[] = [
  {
    id: "project-1",
    slug: "project-one",                    // TODO: URL-friendly slug
    title: "Project Title",                 // TODO
    summary: "TODO: One sentence — what it is and who it's for.",
    problem: "TODO: What problem does this project solve? Why did it need to exist?",
    approach:
      "TODO: How did you architect/design the solution? What decisions did you make?",
    challenges:
      "TODO: What was technically difficult? How did you solve it?",
    results: "TODO: Metrics, impact, or outcome (if available).",
    techStack: ["Node.js", "PostgreSQL"],   // TODO: Real tech stack
    tags: ["backend"],                      // TODO: One or more of: backend | mobile | fullstack | ai | api | devops
    architectureNote:
      "TODO: Describe the system architecture in 1–2 sentences. What are the main components?",
    apiEndpoints: [
      {
        method: "POST",
        path: "/api/v1/example",
        description: "TODO: What does this endpoint do?",
        authRequired: true,
        sampleResponse: `{ "status": "ok", "data": {} }`,
      },
    ],
    deployment: {
      platform: "Railway",                  // TODO: Where is it deployed?
      url: "",                              // TODO: Live URL
      dockerized: false,
      cicd: "",
    },
    links: {
      github: "",                           // TODO: GitHub repo URL
      live: "",                             // TODO: Live URL (if any)
    },
    featured: true,
    status: "live",
    // ai: {                                // Uncomment when adding AI projects
    //   hasAI: true,
    //   model: "gpt-4o",
    //   approach: "...",
    //   limitations: "...",
    // },
  },
  // TODO: Add 2–4 more projects following the same structure above.
];

// ─────────────────────────────────────────────────────────────────────────────
// SKILLS
// TODO: Replace with your actual skills and honest context labels.
// ─────────────────────────────────────────────────────────────────────────────
export const SKILLS: SkillCategory[] = [
  {
    label: "Languages",
    skills: [
      { name: "TypeScript", level: "core", context: "daily use" },
      { name: "Python",     level: "proficient" },
      // TODO: Add your languages
    ],
  },
  {
    label: "Backend",
    skills: [
      { name: "Node.js / Express", level: "core" },
      { name: "REST API Design",   level: "core" },
      // TODO: Add your backend skills
    ],
  },
  {
    label: "Mobile",
    skills: [
      { name: "Flutter",       level: "proficient" },
      { name: "React Native",  level: "exploring" },
      // TODO: Add your mobile skills
    ],
  },
  {
    label: "Databases",
    skills: [
      { name: "PostgreSQL", level: "core" },
      { name: "MongoDB",    level: "proficient" },
      // TODO: Add your databases
    ],
  },
  {
    label: "Tools & Infra",
    skills: [
      { name: "Docker",  level: "proficient" },
      { name: "Git",     level: "core" },
      { name: "Linux",   level: "proficient" },
      // TODO: Add your tools
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// RESUME VARIANTS
// TODO: Add your actual PDF files to /public/resumes/
// Naming convention: resume-[variant].pdf
// ─────────────────────────────────────────────────────────────────────────────
export const RESUME_VARIANTS: ResumeVariant[] = [
  {
    id: "academic",
    title: "Academic",
    description: "Full academic record, coursework, and research.",
    focus: ["Education", "Coursework", "Certifications", "Projects"],
    filename: "resume-academic.pdf",        // TODO: Add this file to /public/resumes/
    color: "#4e9966",
    icon: "🎓",
  },
  {
    id: "backend",
    title: "Backend Engineering",
    description: "System design, APIs, databases, and infra work.",
    focus: ["APIs", "Databases", "System Design", "Deployment"],
    filename: "resume-backend.pdf",         // TODO: Add this file to /public/resumes/
    color: "#5cb87a",
    icon: "⚙️",
  },
  {
    id: "fullstack",
    title: "Full Stack Engineering",
    description: "End-to-end product engineering across the stack.",
    focus: ["Frontend", "Backend", "Mobile", "Product"],
    filename: "resume-fullstack.pdf",       // TODO: Add this file to /public/resumes/
    color: "#6fcf8c",
    icon: "🧱",
  },
  {
    id: "ai",
    title: "AI Engineering",
    description: "ML integration, intelligent systems, and data pipelines.",
    focus: ["LLM Integration", "ML Pipelines", "Embeddings", "Agents"],
    filename: "resume-ai.pdf",              // TODO: Add this file to /public/resumes/
    color: "#3d7a52",
    icon: "🤖",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// NOW SECTION
// TODO: Update this regularly to reflect what you're currently working on.
// ─────────────────────────────────────────────────────────────────────────────
export const NOW: NowEntry = {
  building: "TODO: What are you currently building or working on?",
  learning: "TODO: What are you actively learning right now?",
  reading:  "TODO: Book or resource you're currently reading (optional).",
  lastUpdated: "2025-01",                   // TODO: Keep this updated (YYYY-MM)
};

// ─────────────────────────────────────────────────────────────────────────────
// ENGINEERING PRINCIPLES
// TODO: Write 3–5 short principles that reflect how you actually work.
// These should be honest and specific — not generic platitudes.
// ─────────────────────────────────────────────────────────────────────────────
export const PRINCIPLES: EngineeringPrinciple[] = [
  {
    title: "TODO: Principle title",
    body: "TODO: 1–2 sentence explanation of this principle in your own words.",
  },
  {
    title: "TODO: Principle title",
    body: "TODO: 1–2 sentence explanation.",
  },
  {
    title: "TODO: Principle title",
    body: "TODO: 1–2 sentence explanation.",
  },
];
