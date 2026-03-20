# Product

This is a developer portfolio template built with Next.js. It serves as a personal portfolio site for a backend/mobile engineer, showcasing projects, blog posts, skills, resume variants, and a contact section.

## Purpose
A customizable, content-driven portfolio where all personal data (identity, projects, skills, principles) is centralized in `lib/data.ts` and blog content lives as markdown files in `content/posts/`.

## Key Sections
- Hero — name, role, tagline, current focus ("now" strip)
- Projects — case studies with problem/approach/challenges/results, API showcase, deployment info
- Skills — categorized with proficiency levels (core / proficient / exploring)
- Blog — markdown posts filtered by tag and category (engineering / personal)
- Resume — multiple downloadable PDF variants (academic, backend, fullstack, AI)
- About — bio, engineering principles
- Contact — email and social links

## Customization Model
All content is placeholder/TODO-driven. The owner fills in `lib/data.ts` and drops PDF files into `public/resumes/` to personalize the site. Blog posts are added as `.md` files to `content/posts/`.
