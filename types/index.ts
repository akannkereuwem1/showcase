// ─── PROJECT ─────────────────────────────────────────────────────────────────
export interface Project {
  id: string;
  title: string;
  slug: string;
  summary: string;
  problem: string;
  approach: string;
  challenges: string;
  results?: string;
  techStack: string[];
  tags: ProjectTag[];
  architectureNote?: string;   // text description of architecture
  apiEndpoints?: ApiEndpoint[];
  deployment?: DeploymentInfo;
  links: ProjectLinks;
  screenshots?: string[];
  featured: boolean;
  status: "live" | "in-progress" | "archived";

  // AI readiness — optional, populate when relevant
  ai?: {
    hasAI: boolean;
    model?: string;
    dataset?: string;
    approach?: string;
    limitations?: string;
  };
}

export type ProjectTag = "backend" | "mobile" | "fullstack" | "ai" | "api" | "devops";

export interface ApiEndpoint {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  description: string;
  authRequired: boolean;
  sampleResponse?: string;
}

export interface DeploymentInfo {
  platform: string;
  url?: string;
  dockerized?: boolean;
  cicd?: string;
}

export interface ProjectLinks {
  github?: string;
  live?: string;
  demo?: string;
  apk?: string;
}

// ─── BLOG ─────────────────────────────────────────────────────────────────────
export interface BlogPost {
  title: string;
  date: string;
  description: string;
  tags: string[];
  category: "engineering" | "personal";
  readTime: string;
  slug: string;
  published: boolean;
  content?: string;
}

// ─── RESUME ──────────────────────────────────────────────────────────────────
export interface ResumeVariant {
  id: string;
  title: string;
  description: string;
  focus: string[];
  filename: string;          // PDF filename in /public/resumes/
  color: string;             // CSS variable or hex for card accent
  icon: string;              // emoji or icon identifier
}

// ─── SKILLS ──────────────────────────────────────────────────────────────────
export interface SkillCategory {
  label: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  context?: string;          // e.g. "3 years", "production", "learning"
  level?: "core" | "proficient" | "exploring";
}

// ─── NOW ─────────────────────────────────────────────────────────────────────
export interface NowEntry {
  building: string;
  learning: string;
  reading?: string;
  lastUpdated: string;
}

// ─── PRINCIPLES ──────────────────────────────────────────────────────────────
export interface EngineeringPrinciple {
  title: string;
  body: string;
}
