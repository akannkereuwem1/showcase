# Personal Technical Reference — Portfolio Site

> A plain-English guide to how this project works, written for quick reference when answering technical questions.

---

## What is this project?

A personal developer portfolio built with **Next.js 16** using the **App Router**. It's a content-driven site — all your personal data (name, projects, skills, bio) lives in one file (`lib/data.ts`), and blog posts are markdown files in `content/posts/`. You fill those in; the site handles the rest.

---

## The Big Picture

```
Browser
  └── Navbar (always visible, fixed top)
  └── Page content (changes per route)
  └── Footer

Routes:
  /              → Home page (all sections stacked)
  /projects      → Projects listing
  /projects/:slug → Single project detail
  /blog          → Blog listing (filtered by tag/category)
  /blog/:slug    → Single blog post
  /resume        → Resume download cards
  /cli           → Interactive terminal page
```

---

## Tech Stack — Why Each Tool

| Tool | What it does | Why it's here |
|---|---|---|
| Next.js 16 (App Router) | React framework with file-based routing | Handles routing, server rendering, API routes, metadata |
| React 19 | UI library | Component model for building the interface |
| TypeScript 5 (strict) | Typed JavaScript | Catches bugs at compile time; all data shapes are typed |
| Tailwind CSS v4 | Utility CSS framework | Used for animations and typography; NOT for layout (see below) |
| CSS Variables | Custom design tokens | Primary styling method — colors, fonts, spacing via `var(--name)` |
| gray-matter | Markdown frontmatter parser | Reads the `---` metadata block at the top of blog `.md` files |
| react-markdown | Markdown renderer | Converts blog post markdown content to HTML |
| rehype-highlight | Syntax highlighter | Adds color to code blocks in blog posts |
| rehype-slug | Heading ID generator | Adds `id="..."` to headings so you can link to them |
| remark-gfm | GitHub Flavored Markdown | Enables tables, strikethrough, task lists in blog posts |
| date-fns | Date formatting | Formats post dates like "January 5, 2025" |
| framer-motion | Animation library | Available for page/element animations |
| Resend | Email API | Sends contact form submissions to your inbox |
| fast-check | Property-based testing | Generates hundreds of random test cases to verify correctness |

---

## Styling System

This project does NOT use Tailwind utility classes for layout and colors. Instead it uses **CSS variables** defined in `app/globals.css`.

### How it works

```tsx
// Instead of: className="text-green-400 bg-gray-900"
// You write:
style={{ color: "var(--green-bright)", background: "var(--bg-2)" }}
```

### Key CSS variables

| Variable | Meaning |
|---|---|
| `--bg` | Main page background (very dark green-black) |
| `--bg-2` | Slightly lighter background (cards, inputs) |
| `--bg-card` | Card background |
| `--green-bright` | Bright accent green (active states, highlights) |
| `--green-mid` | Mid-tone green (secondary accents) |
| `--green-glow` | Glowing green (code, special highlights) |
| `--text-bright` | Primary text (headings) |
| `--text-mid` | Secondary text |
| `--text-dim` | Muted text (descriptions) |
| `--text-muted` | Very muted text (metadata, labels) |
| `--border` | Default border color |
| `--border-mid` | Slightly more visible border |
| `--font-display` | Syne — used for headings and nav |
| `--font-body` | DM Sans — used for body text |
| `--font-mono` | DM Mono — used for code, labels, CLI |

### Tailwind IS used for:
- Animation classes: `animate-fade-up`, `animate-fade-in`, `animate-blink`
- Typography: `prose-green` class on blog article content

---

## Server vs Client Components

Next.js App Router has two types of components. This is one of the most important concepts in this project.

### Server Components (default)
- Run on the server, never in the browser
- Can read files, access databases, use environment variables
- Cannot use `useState`, `useEffect`, event handlers, or browser APIs
- Most components in this project are server components

### Client Components
- Run in the browser
- Must have `"use client"` at the very top of the file
- Can use React hooks, event handlers, browser APIs
- Cannot directly read files or access server-only env vars

### Which components are client components in this project

| File | Why it needs "use client" |
|---|---|
| `components/layout/Navbar.tsx` | Uses `usePathname()`, `useState`, scroll listener |
| `components/sections/BlogSection.tsx` | Uses `useState`, `useEffect`, fetches `/api/blog` |
| `app/blog/BlogPageClient.tsx` | Blog listing with tag/category filtering via `useState` |
| `app/cli/CLIPageClient.tsx` | Interactive terminal with `useState`, `useRef`, keyboard events |
| `components/sections/ContactForm.tsx` | Form state, submit handler, loading/error states |
| `app/resume/DownloadButton.tsx` | Mouse hover event handlers |

### The key rule
> If a server component needs to pass event handlers or interactive behavior to a child, extract that child into its own `"use client"` file.

This is exactly why `DownloadButton.tsx` was extracted from `app/resume/page.tsx` — the page needs to stay a server component (to export `metadata` and check files server-side), but the button needs hover handlers.

Similarly, `app/blog/page.tsx` and `app/cli/page.tsx` are thin server wrappers that export `metadata`, while the actual interactive UI lives in `BlogPageClient.tsx` and `CLIPageClient.tsx` respectively.

---

## Mobile Responsiveness

All sections collapse gracefully on small viewports using `<style>` blocks with media queries inside the component JSX (the project's preferred pattern over Tailwind breakpoint classes).

| Component | Breakpoint | Behavior |
|---|---|---|
| `HeroSection` | 640px | CTA buttons stack vertically; "now" strip stacks vertically |
| `ProjectsSection` | 640px | Grid collapses to single column |
| `SkillsSection` | 640px / 400px | Grid goes 2-col at 640px, 1-col at 400px |
| `AboutSection` | 768px | Two-column grid collapses to single column |
| `ContactSection` | 768px | Three-column grid collapses to single column |
| `ResumePage` | 640px | Card grid collapses to single column |
| `CLIPage` | 640px | Terminal output capped at 60vh; min-height removed |
| `BlogPage` | 480px | Post row stacks vertically; date/readTime left-aligned |

---

## Data Flow

### How content gets to the page

```
lib/data.ts  ──────────────────────────────→  Any server component
  (IDENTITY, PROJECTS, SKILLS, etc.)           (imported directly)

content/posts/*.md  →  lib/blog.ts  →  getAllPosts() / getPostBySlug()
  (markdown files)     (reads files)   (returns BlogPost[] objects)
                            │
                            ↓ (server-only, uses Node.js `fs`)
                     app/api/blog/route.ts  →  GET /api/blog  →  BlogSection / BlogPage
                     (API route)               (JSON response)   (client components fetch this)
```

### Why the `/api/blog` route exists

`lib/blog.ts` uses Node.js `fs` (filesystem) to read markdown files. `fs` only works on the server. But `BlogSection` and `BlogPage` are client components (they need interactivity). Client components can't call server-only code directly — so instead, they fetch `/api/blog` which is an API route that runs on the server and returns the posts as JSON.

---

## Routing

Next.js App Router uses the file system for routing:

| File | Route |
|---|---|
| `app/page.tsx` | `/` |
| `app/blog/page.tsx` | `/blog` |
| `app/blog/[slug]/page.tsx` | `/blog/anything` |
| `app/projects/page.tsx` | `/projects` |
| `app/projects/[slug]/page.tsx` | `/projects/anything` |
| `app/resume/page.tsx` | `/resume` |
| `app/cli/page.tsx` | `/cli` |
| `app/api/blog/route.ts` | `GET /api/blog` |
| `app/api/contact/route.ts` | `POST /api/contact` |
| `app/not-found.tsx` | Any unmatched URL |

### Dynamic routes (`[slug]`)
The `[slug]` folder means the route accepts any value in that position. The page receives it via `params`:

```tsx
// Next.js 15+ — params is a Promise
export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound(); // renders app/not-found.tsx
}
```

### Static generation
`generateStaticParams()` tells Next.js which slugs to pre-render at build time:

```tsx
export async function generateStaticParams() {
  return getAllPosts().map(p => ({ slug: p.slug }));
}
```

---

## Blog System

### How a blog post works

1. Create a `.md` file in `content/posts/`
2. Add frontmatter at the top:

```markdown
---
title: "My Post Title"
date: "2025-03-20"
description: "A short summary"
tags: ["typescript", "backend"]
category: "engineering"
readTime: "5 min read"
slug: "my-post-title"
published: true
---

Your markdown content here...
```

3. `lib/blog.ts` reads all `.md` files, parses the frontmatter with `gray-matter`, and returns typed `BlogPost` objects
4. Only posts with `published: true` are shown
5. Posts are sorted newest-first by `date`

### Markdown rendering pipeline

```
post.content (raw markdown string)
  → ReactMarkdown
    → remarkGfm (enables tables, strikethrough, task lists)
    → rehypeSlug (adds id="..." to headings)
    → rehypeHighlight (adds syntax highlighting classes to code blocks)
  → HTML output inside <article className="prose-green">
```

---

## Contact Form

### How it works end-to-end

```
User fills form (ContactForm.tsx — client component)
  → Client-side validation (empty fields, invalid email)
  → POST /api/contact with { name, email, message }
  → app/api/contact/route.ts (server-side API route)
    → Validates input again (server-side)
    → Calls Resend SDK with RESEND_API_KEY from environment
    → Sends email to IDENTITY.email
    → Returns { ok: true } or { error: "..." }
  → ContactForm shows success message or error
```

### Environment variable
`RESEND_API_KEY` must be set in `.env.local` (never committed to git). The API route reads it from `process.env.RESEND_API_KEY` — it never reaches the browser.

---

## Resume Page

### How PDF availability works

`app/resume/page.tsx` is a server component. Before rendering, it checks whether each PDF file actually exists on disk:

```typescript
import fs from "fs";
import path from "path";

const available = fs.existsSync(
  path.join(process.cwd(), "public/resumes", variant.filename)
);
```

- If the file exists → download button is active
- If not → button shows "Not yet available" in a disabled state

To add a resume: drop a PDF named `resume-backend.pdf` (or whichever variant) into `public/resumes/`.

---

## Page Metadata (SEO)

Next.js handles `<title>` and `<meta description>` via `metadata` exports.

### Root layout sets the default

```typescript
// app/layout.tsx
export const metadata = {
  title: {
    default: "Your Name — Backend & Mobile Developer",
    template: "%s | Your Name",   // %s = page-specific title
  },
  description: IDENTITY.tagline,
};
```

### Pages override with their own title

```typescript
// app/blog/[slug]/page.tsx
export async function generateMetadata({ params }) {
  const post = getPostBySlug((await params).slug);
  return { title: post?.title };
  // Result: "My Post Title | Your Name"
}
```

---

## `lib/data.ts` — Your Content File

This is the single file you edit to personalize the site. It exports:

| Export | What it is |
|---|---|
| `IDENTITY` | Your name, role, tagline, email, social links |
| `ABOUT` | Your bio text and availability status |
| `PROJECTS` | Array of project case studies |
| `SKILLS` | Categorized skills with proficiency levels |
| `RESUME_VARIANTS` | The four resume card definitions |
| `NOW` | What you're currently building/learning |
| `PRINCIPLES` | Your engineering principles |

All components import from here — never hardcode content in components.

---

## `types/index.ts` — Data Shapes

All TypeScript interfaces live here. Key ones:

- `Project` — full project case study shape
- `BlogPost` — blog post with frontmatter fields + content
- `ResumeVariant` — resume card definition
- `SkillCategory` / `Skill` — skills with proficiency levels
- `NowEntry` — current focus strip
- `EngineeringPrinciple` — title + body principle

---

## Testing Infrastructure

### Setup

Tests use **Jest** with **ts-jest** for TypeScript support. The config lives in `jest.config.ts`.

```
jest.config.ts       ← Jest configuration (transform, moduleNameMapper, etc.)
jest.setup.ts        ← Global test setup (@testing-library/jest-dom matchers)
tsconfig.test.json   ← TypeScript config for tests (extends base, adds jest types)
__tests__/           ← All test files, mirroring the source structure
```

### Test environments

Jest defaults to `jsdom` (browser-like). Some tests need the Node.js environment (e.g. API route tests that use `Request`/`Response` globals). Switch with a docblock at the top of the file:

```typescript
/**
 * @jest-environment node
 */
```

API route tests (`__tests__/api/`) use `@jest-environment node`. Component tests use the default `jsdom`.

### Property-based tests (PBT)

Files ending in `.pbt.test.ts` / `.pbt.test.tsx` use **fast-check** to generate random inputs and verify invariants hold across all of them. Each PBT file corresponds to a numbered correctness property from the design spec.

```typescript
import fc from "fast-check";

it("always returns 400 for invalid email", () => {
  fc.assert(
    fc.property(fc.string(), (badEmail) => {
      // property: any non-email string → 400
    })
  );
});
```

### ESM packages and pnpm

Some packages (e.g. `unified`, `rehype-*`, `remark-*`) are ESM-only. On Windows with pnpm, the nested `node_modules` layout makes `transformIgnorePatterns` unreliable. The workaround: **don't import ESM packages directly in test files**. Instead, test the pure logic (data transformations, validation functions) without pulling in the ESM rendering pipeline.

### Running tests

```bash
pnpm test          # watch mode
pnpm test --run    # single run (CI / one-shot)
```

### Test file map

| Test file | What it covers |
|---|---|
| `__tests__/api/contact.test.ts` | Contact API unit tests (valid/invalid inputs) |
| `__tests__/api/contact.pbt.test.ts` | PBT: email validation, message length invariants |
| `__tests__/blog/rendering.pbt.test.ts` | PBT: blog post data shape invariants |
| `__tests__/blog/error-states.pbt.test.tsx` | PBT: BlogSection error/loading state rendering |
| `__tests__/navbar/active-link.test.tsx` | Navbar active link highlighting, mobile menu a11y |
| `__tests__/resume/availability.test.ts` | Resume download button available/unavailable states |
| `__tests__/not-found/not-found.pbt.test.ts` | PBT: 404 page renders for any unknown slug |
| `__tests__/metadata/metadata.pbt.test.ts` | PBT: metadata exports exist on all page routes |
| `__tests__/projects/project-links.pbt.test.tsx` | PBT: project links suppressed when URL is empty |

---

## Common Questions

**Q: Why does the blog page fetch from an API instead of reading files directly?**
A: `BlogPage` is a client component (needs tag filtering interactivity). Client components run in the browser. The browser can't access the server's filesystem. So the data goes through `/api/blog` which runs on the server.

**Q: Why can't I export `metadata` from a client component?**
A: `metadata` is a Next.js server-only feature. Client components (`"use client"`) run in the browser and Next.js can't extract metadata from them at build/request time. Solution: wrap the client component in a thin server component that exports `metadata`.

**Q: What's the difference between `var(--green-bright)` and a Tailwind class?**
A: CSS variables are defined once in `globals.css` and used everywhere via `style={{ color: "var(--green-bright)" }}`. Tailwind classes like `text-green-400` are utility classes that generate CSS. This project uses CSS variables as the primary system so the theme is centralized and consistent.

**Q: How do I add a new blog post?**
A: Create a `.md` file in `content/posts/` with the required frontmatter fields (`title`, `date`, `description`, `tags`, `category`, `readTime`, `slug`, `published: true`). No code changes needed.

**Q: How do I add a new project?**
A: Add a new object to the `PROJECTS` array in `lib/data.ts` following the `Project` interface shape.

**Q: What is `generateStaticParams`?**
A: It tells Next.js which dynamic route values to pre-render at build time. For blog posts, it returns all post slugs so Next.js builds a static HTML page for each one — faster and SEO-friendly.

**Q: What is property-based testing?**
A: Instead of writing one test with specific values, you define a *property* (a rule that should always be true) and a library (`fast-check`) generates hundreds of random inputs to try to break it. Example property: "the contact API should always return 400 for any input where the email field is not a valid email address."

**Q: Why don't test files import `rehype-*` or `remark-*` directly?**
A: Those packages are ESM-only. On Windows with pnpm's nested `node_modules` layout, Jest's `transformIgnorePatterns` can't reliably transform them. The solution is to test pure logic (data shapes, validation, rendering output) without importing the ESM pipeline directly in test files.

---

## File Quick Reference

```
lib/data.ts                        ← Edit this to personalize the site
content/posts/                     ← Add .md files here for blog posts
public/resumes/                    ← Drop PDF files here (resume-backend.pdf, etc.)
app/globals.css                    ← CSS variables and global styles
tailwind.config.ts                 ← Design tokens (colors, fonts, animations)
types/index.ts                     ← TypeScript interfaces for all data shapes
lib/blog.ts                        ← Blog file reader (don't edit unless needed)
app/layout.tsx                     ← Root layout: Navbar, Footer, default metadata
app/page.tsx                       ← Home page: composes all section components
app/blog/page.tsx                  ← Server wrapper: exports metadata, renders BlogPageClient
app/blog/BlogPageClient.tsx        ← Client component: tag/category filtering UI
app/cli/page.tsx                   ← Server wrapper: exports metadata, renders CLIPageClient
app/cli/CLIPageClient.tsx          ← Client component: interactive terminal UI
app/resume/page.tsx                ← Server component: checks PDF availability, exports metadata
app/resume/DownloadButton.tsx      ← Client component: hover handlers for download button
app/api/blog/route.ts              ← API: returns all published posts as JSON
app/api/contact/route.ts           ← API: receives form, sends email via Resend
jest.config.ts                     ← Jest configuration
jest.setup.ts                      ← Jest global setup (@testing-library/jest-dom)
tsconfig.test.json                 ← TypeScript config for test files
__tests__/                         ← All test files
```

---

*Last updated: portfolio-core-finalization — all tasks complete*
