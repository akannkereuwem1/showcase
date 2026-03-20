# Customisation Guide

Everything you need to personalise this portfolio is in **two places**:

1. `lib/data.ts` — all your personal content (identity, projects, skills, etc.)
2. `content/posts/` — your blog posts as markdown files
3. `public/resumes/` — your PDF resume files

You do not need to touch any component files. Just fill in the data and drop in the files.

---

## Step 1 — Your Identity (`IDENTITY`)

Open `lib/data.ts`. The first export is `IDENTITY`. Replace every field:

```ts
export const IDENTITY = {
  name: "Ada Okonkwo",                              // Your full name
  role: "Backend & Mobile Developer",               // Your title/role
  tagline: "I build APIs that scale and apps that ship.", // One punchy sentence
  location: "Lagos, Nigeria",                       // City, Country
  email: "ada@example.com",                         // Your contact email
  github: "https://github.com/adaokonkwo",          // Full GitHub profile URL
  linkedin: "https://linkedin.com/in/adaokonkwo",   // Full LinkedIn URL
  whatsapp: "",                                     // Optional. Full wa.me link e.g. "https://wa.me/2348012345678". Leave "" to hide.
  positioning: "Backend engineer building intelligent systems.", // Short positioning line used in metadata
};
```

`name` appears in the navbar logo, hero heading, and browser tab title.
`email` is used by the contact form to send you messages — make sure it's correct.
`whatsapp` only shows in the contact section if it's non-empty.

---

## Step 2 — Your Bio (`ABOUT`)

```ts
export const ABOUT = {
  bio: `
    I'm a backend engineer with 4 years of experience building REST APIs,
    distributed systems, and mobile apps. I care about clean architecture,
    observable systems, and shipping things that actually work.
  `,
  availableForWork: true,   // Set to false to hide the "Available for work" badge on the hero
};
```

Keep the bio to 2–3 sentences. Write it in first person. Focus on your engineering direction, not your CV.

---

## Step 3 — Your Projects (`PROJECTS`)

This is the most important section. Each project is a case study. Replace the placeholder with your real projects. Aim for 3–5.

```ts
export const PROJECTS: Project[] = [
  {
    id: "fintrack-api",                    // Unique ID — no spaces, kebab-case
    slug: "fintrack-api",                  // URL slug: /projects/fintrack-api
    title: "FinTrack API",                 // Display title
    summary: "A multi-currency expense tracking API used by 3 fintech startups.",
    // summary: one sentence — what it is and who uses it

    problem: "Existing expense APIs didn't support multi-currency ledgers or real-time FX conversion, forcing clients to build their own fragile workarounds.",
    // problem: why did this need to exist? what pain did it solve?

    approach: "Built a RESTful API with PostgreSQL for ledger storage, a background job for FX rate syncing via an external provider, and JWT-based multi-tenant auth.",
    // approach: how did you architect it? what key decisions did you make?

    challenges: "Handling concurrent ledger writes without double-spending required row-level locking and idempotency keys on all mutation endpoints.",
    // challenges: what was technically hard? how did you solve it?

    results: "Reduced client integration time from 2 weeks to 3 days. Handles 50k requests/day with p99 < 120ms.",
    // results: metrics, impact, outcome. Leave "" if you don't have numbers yet.

    techStack: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker"],
    // techStack: array of strings — shown as tags on the card

    tags: ["backend", "api"],
    // tags: one or more of: "backend" | "mobile" | "fullstack" | "ai" | "api" | "devops"
    // these drive the filter buttons on the projects page

    architectureNote: "Monolithic API with a background worker process. PostgreSQL for persistence, Redis for job queues and rate limiting.",
    // architectureNote: shown on the project detail page

    apiEndpoints: [
      {
        method: "POST",
        path: "/api/v1/transactions",
        description: "Create a new transaction in the specified ledger.",
        authRequired: true,
        sampleResponse: `{ "id": "txn_abc123", "amount": 5000, "currency": "NGN", "status": "posted" }`,
      },
      // Add as many endpoints as you want to showcase
    ],

    deployment: {
      platform: "Railway",       // Where it's deployed: Railway, Render, AWS, GCP, Fly.io, etc.
      url: "https://fintrack-api.up.railway.app",  // Live URL. Leave "" if private.
      dockerized: true,
      cicd: "GitHub Actions",    // CI/CD tool. Leave "" if none.
    },

    links: {
      github: "https://github.com/adaokonkwo/fintrack-api",  // Leave "" to hide the GitHub link
      live: "https://fintrack-api.up.railway.app",           // Leave "" to hide the Live link
    },

    featured: true,    // true = shown on the home page projects section
    status: "live",    // "live" | "in-progress" | "archived"
  },

  // Paste another object here for your next project...
];
```

### Notes on `tags`

The tag filter on the projects page uses these values. Valid options:

| Tag | Use for |
|---|---|
| `backend` | APIs, servers, databases |
| `mobile` | Flutter, React Native, iOS, Android |
| `fullstack` | Projects spanning frontend + backend |
| `ai` | LLM integration, ML pipelines, agents |
| `api` | Public APIs, SDKs, integrations |
| `devops` | Infrastructure, CI/CD, Docker, Kubernetes |

A project can have multiple tags: `tags: ["backend", "api"]`

### Notes on `links`

If `github` is `""`, the GitHub link is hidden on the card. Same for `live`. You don't need to remove the key — just leave it empty.

---

## Step 4 — Your Skills (`SKILLS`)

Each entry in `SKILLS` is a category with a list of skills. Replace the placeholders with your actual stack.

```ts
export const SKILLS: SkillCategory[] = [
  {
    label: "Languages",
    skills: [
      { name: "TypeScript", level: "core",       context: "daily use" },
      { name: "Python",     level: "proficient",  context: "scripting & ML" },
      { name: "Dart",       level: "proficient" },
      { name: "Go",         level: "exploring" },
    ],
  },
  {
    label: "Backend",
    skills: [
      { name: "Node.js / Express", level: "core" },
      { name: "REST API Design",   level: "core" },
      { name: "GraphQL",           level: "proficient" },
      { name: "gRPC",              level: "exploring" },
    ],
  },
  // Add or remove categories as needed
];
```

### Proficiency levels

| Level | Meaning | Dot colour |
|---|---|---|
| `core` | You use this daily / it's your primary tool | Bright green (glowing) |
| `proficient` | Comfortable, have shipped with it | Mid green |
| `exploring` | Learning or experimenting | Muted |

`context` is optional — a short label shown next to the skill name (e.g. `"daily use"`, `"3 years"`, `"side projects"`).

You can add, remove, or rename categories freely. Common ones: Languages, Backend, Mobile, Frontend, Databases, Cloud & Infra, Tools.

---

## Step 5 — Resume Variants (`RESUME_VARIANTS`)

The resume page shows download cards for each variant. The card is always visible — the button shows "Not yet available" until you drop the actual PDF in.

```ts
export const RESUME_VARIANTS: ResumeVariant[] = [
  {
    id: "backend",
    title: "Backend Engineering",
    description: "System design, APIs, databases, and infra work.",
    focus: ["APIs", "Databases", "System Design", "Deployment"],
    filename: "resume-backend.pdf",   // Must match the filename in /public/resumes/
    color: "#5cb87a",                 // Accent colour for the card
    icon: "⚙️",
  },
  // ...
];
```

### Adding your PDFs

Drop your PDF files into `public/resumes/`. The filename must exactly match the `filename` field above.

```
public/
  resumes/
    resume-academic.pdf
    resume-backend.pdf
    resume-fullstack.pdf
    resume-ai.pdf
```

If a file doesn't exist, the button shows "Not yet available" automatically. You can remove variants you don't need by deleting the object from the array.

---

## Step 6 — What You're Doing Now (`NOW`)

This appears in the hero strip and the About section. Update it regularly.

```ts
export const NOW: NowEntry = {
  building: "A real-time logistics API for last-mile delivery in West Africa.",
  learning: "Distributed systems — reading DDIA and building toy Raft implementations.",
  reading:  "Designing Data-Intensive Applications — Martin Kleppmann.",  // Optional. Leave "" to hide.
  lastUpdated: "2025-03",   // Format: YYYY-MM. Shown as "// now — 2025-03" in the About section.
};
```

---

## Step 7 — Engineering Principles (`PRINCIPLES`)

These appear in the About section. Write 3–5 principles that reflect how you actually work. Be specific — avoid generic platitudes.

```ts
export const PRINCIPLES: EngineeringPrinciple[] = [
  {
    title: "Observability first",
    body: "A system I can't observe is a system I can't trust. I instrument everything before it goes to production — logs, metrics, traces.",
  },
  {
    title: "Boring technology wins",
    body: "I reach for proven tools before shiny ones. PostgreSQL before a distributed NoSQL cluster. The right abstraction beats the trendy one.",
  },
  {
    title: "Ship, then improve",
    body: "A working v1 in production teaches you more than a perfect v0 in your head. I bias toward shipping and iterating over planning indefinitely.",
  },
];
```

If you don't want this section, set `PRINCIPLES` to an empty array `[]` — the section will be hidden automatically.

---

## Step 8 — Blog Posts

Blog posts are markdown files in `content/posts/`. Create one file per post.

### File naming

Use the same value as your `slug` field: `content/posts/my-post-slug.md`

### Required frontmatter

Every post must start with this block:

```markdown
---
title: "How I Built a Multi-Tenant API in 48 Hours"
date: "2025-03-15"
description: "A walkthrough of the architecture decisions, tradeoffs, and shortcuts I made building a multi-tenant REST API under time pressure."
tags: ["backend", "api", "node.js"]
category: "engineering"
readTime: "8 min read"
slug: "multi-tenant-api-48-hours"
published: true
---

Your post content starts here...
```

### Field reference

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Shown on the listing and post page |
| `date` | yes | Format: `YYYY-MM-DD`. Used for sorting (newest first) |
| `description` | yes | Shown on the listing card |
| `tags` | yes | Array of strings. Used for tag filtering |
| `category` | yes | `"engineering"` or `"personal"` |
| `readTime` | yes | Free text: `"5 min read"` |
| `slug` | yes | Must match the filename (without `.md`) |
| `published` | yes | `true` to show, `false` to hide/draft |

### Markdown features supported

- GitHub Flavored Markdown (tables, strikethrough, task lists, fenced code blocks)
- Syntax highlighting on code blocks — specify the language after the triple backtick:

````markdown
```typescript
const x: number = 42;
```
````

- Headings get anchor IDs automatically (you can link to `#heading-text`)

---

## Step 9 — Contact Form (Email Setup)

The contact form sends emails via [Resend](https://resend.com). You need a free account.

1. Sign up at [resend.com](https://resend.com)
2. Create an API key
3. Create a file called `.env.local` in the project root (it's gitignored):

```
RESEND_API_KEY=re_your_api_key_here
```

4. The form will send messages to whatever email you set in `IDENTITY.email`

Without this key, the form will return an error when submitted. The rest of the site works fine without it.

---

## Step 10 — Metadata & SEO

The site title and description are derived from your `IDENTITY` automatically. The root layout in `app/layout.tsx` uses:

- `IDENTITY.name` → browser tab title (`"Ada Okonkwo — Backend & Mobile Developer"`)
- `IDENTITY.tagline` → meta description

You don't need to edit `app/layout.tsx` unless you want to change the title format.

---

## Checklist

Work through this in order:

- [ ] `IDENTITY` — name, role, tagline, email, GitHub, LinkedIn
- [ ] `ABOUT.bio` — 2–3 sentence engineering bio
- [ ] `ABOUT.availableForWork` — true or false
- [ ] `PROJECTS` — replace placeholder with 3–5 real projects
- [ ] `SKILLS` — replace with your actual stack
- [ ] `NOW` — what you're building/learning right now
- [ ] `PRINCIPLES` — 3–5 engineering principles (or `[]` to hide)
- [ ] `RESUME_VARIANTS` — update descriptions, drop PDFs into `public/resumes/`
- [ ] Blog posts — add `.md` files to `content/posts/`
- [ ] `.env.local` — add `RESEND_API_KEY` for the contact form

---

## What NOT to edit

You don't need to touch any of these unless you're changing the site's design or structure:

- `components/` — all UI components
- `app/` — all page and layout files
- `lib/blog.ts` — blog file reader
- `types/index.ts` — TypeScript interfaces
- `app/globals.css` — global styles
- `tailwind.config.ts` — design tokens
