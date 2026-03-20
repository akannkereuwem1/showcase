# Portfolio Template — Next.js 15

A production-ready portfolio for aspiring software engineers. Built with Next.js 15, TypeScript, and Tailwind CSS. Dark theme with deep forest green + charcoal palette.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Customising the Template

All your personal data lives in **one file**: `lib/data.ts`

Search for every `TODO:` comment — that's exactly what you need to fill in.

### Checklist

- [ ] `lib/data.ts` — Fill in IDENTITY, ABOUT, PROJECTS, SKILLS, NOW, PRINCIPLES
- [ ] `public/resumes/` — Add your four PDF files (see `public/resumes/README.md`)
- [ ] `content/posts/` — Add your blog posts as `.md` files
- [ ] `app/layout.tsx` — Add `metadataBase` once you have a domain

---

## Project Structure

```
├── app/
│   ├── page.tsx              # Homepage (Hero + Projects + Skills + About)
│   ├── projects/             # /projects and /projects/[slug]
│   ├── blog/                 # /blog and /blog/[slug]
│   ├── resume/               # /resume — 4 download cards
│   ├── cli/                  # /cli — interactive terminal
│   └── api/blog/             # Blog posts API route
├── components/
│   ├── layout/               # Navbar, Footer
│   └── sections/             # Hero, Projects, Skills, About
├── content/posts/            # Markdown blog posts (.md / .mdx)
├── lib/
│   ├── data.ts               # ← YOUR DATA GOES HERE
│   └── blog.ts               # Blog post utilities
├── types/index.ts            # TypeScript types
└── public/resumes/           # PDF files for resume downloads
```

---

## Blog Posts

Create a file in `content/posts/your-post.md`:

```markdown
---
title: "Your Post Title"
date: "2025-03-01"
description: "A short description."
tags: ["backend", "debugging"]
category: "engineering"        # or "personal"
readTime: "6 min read"
slug: "your-post"
published: true
---

Your content here in Markdown.
```

---

## Resume Downloads

1. Export your resume as PDF in four variants
2. Name them exactly:
   - `resume-academic.pdf`
   - `resume-backend.pdf`
   - `resume-fullstack.pdf`
   - `resume-ai.pdf`
3. Place them in `/public/resumes/`

---

## CLI Mode

Visit `/cli` for the interactive terminal interface. Supports:
`about` · `projects` · `project <slug>` · `skills` · `now` · `resume` · `contact` · `help` · `clear`

---

## Deploying to Vercel

```bash
npx vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com).

---

## AI Readiness

Projects support optional AI fields in `lib/data.ts`:

```ts
ai: {
  hasAI: true,
  model: "gpt-4o",
  approach: "RAG pipeline over user documents",
  limitations: "Hallucination risk on ambiguous queries",
}
```

These render automatically on the project detail page when populated.
