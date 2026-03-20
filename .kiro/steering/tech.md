# Tech Stack

## Framework & Runtime
- **Next.js 16** (App Router) with **React 19**
- **TypeScript 5** — strict mode enabled
- Target: ES2017, module resolution: bundler

## Styling
- **Tailwind CSS v4** with `@tailwindcss/typography` plugin
- Custom design tokens defined in `tailwind.config.ts`:
  - Color palette: dark green theme (`bg`, `green`, `border`, `text` scales)
  - Font families: `display` (Syne), `body` (DM Sans), `mono` (DM Mono)
  - Max container width: `1100px`
  - Custom animations: `fade-up`, `fade-in`, `blink`
- CSS variables are used extensively in inline styles (e.g. `var(--green-bright)`, `var(--font-mono)`)

## Content & Data
- **gray-matter** — parses frontmatter from markdown blog posts
- **react-markdown** + **rehype-highlight** + **rehype-slug** + **remark-gfm** — renders blog post content
- **date-fns** — date formatting
- **contentlayer** / **next-contentlayer** — installed but not actively wired up; blog uses a custom `lib/blog.ts` file-system reader instead

## Animation
- **framer-motion** — available for animations

## Linting
- ESLint 9 with `eslint-config-next`

## Common Commands
```bash
pnpm dev         # Start development server (localhost:3000)
pnpm build       # Production build
pnpm start       # Start production server
pnpm lint        # Run ESLint
```

## Path Aliases
`@/*` maps to the project root (e.g. `@/lib/data`, `@/types`, `@/components/ui/Tag`)
