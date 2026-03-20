# Project Structure

```
app/                        # Next.js App Router
  page.tsx                  # Home page — composes all section components
  layout.tsx                # Root layout — Navbar, Footer, metadata from IDENTITY
  globals.css               # Global styles, CSS variables, utility classes
  not-found.tsx             # 404 page
  blog/
    page.tsx                # Blog listing — client component, fetches /api/blog
    [slug]/page.tsx         # Blog post detail — renders markdown via react-markdown
  projects/
    page.tsx                # Projects listing
    [slug]/page.tsx         # Project detail — static params from PROJECTS array
  resume/page.tsx           # Resume variants page
  cli/page.tsx              # CLI-style interactive page
  api/blog/route.ts         # API route — returns all published posts as JSON

components/
  layout/                   # Navbar, Footer
  sections/                 # Full-page sections used in app/page.tsx
    HeroSection.tsx
    ProjectsSection.tsx
    SkillsSection.tsx
    AboutSection.tsx
    BlogSection.tsx
    ContactSection.tsx
  ui/                       # Reusable primitives
    Tag.tsx                 # Tag/badge component with active state and keyboard support
    SectionHeader.tsx
  blog/
    BlogListClient.tsx      # Client component for filtered blog list

lib/
  data.ts                   # Single source of truth for all site content (IDENTITY, PROJECTS, SKILLS, etc.)
  blog.ts                   # File-system blog reader using gray-matter

types/
  index.ts                  # All shared TypeScript interfaces (Project, BlogPost, Skill, etc.)

content/
  posts/                    # Markdown blog posts with gray-matter frontmatter

public/
  resumes/                  # PDF resume files (resume-{variant}.pdf)
```

## Key Conventions

- All personal/site content lives in `lib/data.ts` — never hardcode content in components
- Blog posts are `.md` files in `content/posts/` with frontmatter: `title`, `date`, `description`, `tags`, `category`, `readTime`, `slug`, `published`
- Types for all data shapes are defined in `types/index.ts` and imported via `@/types`
- Section components are server components by default; add `"use client"` only when interactivity is needed
- Inline styles with CSS variables are the primary styling pattern (not Tailwind utility classes in JSX), though Tailwind utility classes are used for animations and typography
- The `@/` alias resolves to the project root
- Dynamic routes use `generateStaticParams` for static generation; `params` is typed as `Promise<{slug: string}>` (Next.js 15+ async params)
- The `/api/blog` route exists because the blog listing page is a client component that can't call `lib/blog.ts` directly (Node.js `fs` is server-only)
