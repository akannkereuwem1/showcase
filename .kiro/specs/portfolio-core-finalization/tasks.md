# Implementation Tasks — portfolio-core-finalization

## Tasks

- [x] 1. Install dependencies and set up test infrastructure
  - [x] 1.1 Install `resend` package via `pnpm add resend`
  - [x] 1.2 Install `fast-check`, `@testing-library/react`, `@testing-library/jest-dom`, `jest`, `jest-environment-jsdom`, and `ts-jest` as dev dependencies via `pnpm add -D`
  - [x] 1.3 Add `jest.config.ts` and `jest.setup.ts` with jsdom environment and `@testing-library/jest-dom` setup
  - [x] 1.4 Add `"test": "jest --runInBand"` script to `package.json`

- [x] 2. Contact API route (`app/api/contact/route.ts`)
  - [x] 2.1 Create `app/api/contact/route.ts` with POST handler that validates `name`, `email`, `message` and returns 400 on invalid input
  - [x] 2.2 Integrate Resend SDK — read `RESEND_API_KEY` from `process.env`, send email to `IDENTITY.email`, return 200 `{ ok: true }` on success and 500 on failure
  - [x] 2.3 Write unit tests for the contact API handler covering: valid input → 200, missing fields → 400, invalid email → 400, Resend throws → 500
  - [x] 2.4 Write PBT for Property 1 (arbitrary invalid inputs → 400) and Property 2 (arbitrary valid inputs → 200 with correct `to` address)

- [x] 3. ContactForm client component (`components/sections/ContactForm.tsx`)
  - [x] 3.1 Create `components/sections/ContactForm.tsx` as a `"use client"` component with `name`, `email`, `message` fields and `status: "idle" | "loading" | "success" | "error"` state
  - [x] 3.2 Implement client-side validation — show inline field errors without submitting when fields are empty or email is malformed
  - [x] 3.3 Implement submit handler — disable fields and show loading state, POST to `/api/contact`, show success message on 200, show error message and re-enable form on failure
  - [x] 3.4 Update `components/sections/ContactSection.tsx` to render `ContactForm` alongside the existing links column

- [x] 4. Resume PDF availability (`app/resume/page.tsx`)
  - [x] 4.1 Convert `app/resume/page.tsx` to an async server component; use `fs.existsSync` to compute `available: boolean` for each variant at request time
  - [x] 4.2 Update `DownloadButton` (or replace the `<a>` with a `<button disabled>`) to accept `available` prop — render disabled state with reduced opacity and "Not yet available" label when `false`
  - [x] 4.3 Write unit tests for the availability mapping logic with mocked `fs.existsSync`
  - [x] 4.4 Write PBT for Property 3 (availability flag mirrors filesystem) and Property 4 (all cards render regardless of availability)

- [x] 5. Blog syntax highlighting (`app/blog/[slug]/page.tsx`)
  - [x] 5.1 Add `remarkGfm`, `rehypeSlug`, and `rehypeHighlight` plugins to the `ReactMarkdown` call in `app/blog/[slug]/page.tsx`
  - [x] 5.2 Import a highlight.js dark theme in `app/globals.css` (e.g. `highlight.js/styles/github-dark.css`) or add equivalent CSS variable overrides
  - [x] 5.3 Write PBT for Property 5 (fenced code blocks with language → `hljs` classes), Property 6 (headings → `id` attributes), and Property 7 (GFM constructs → correct HTML elements)

- [x] 6. Error states in blog client components
  - [x] 6.1 Add `error` state to `components/sections/BlogSection.tsx` — catch fetch failures and non-2xx responses, render an error message instead of blank content
  - [x] 6.2 Add `error` state to `app/blog/page.tsx` (via `BlogListClient`) — same pattern as BlogSection
  - [x] 6.3 Write PBT for Property 8 (fetch failure → visible error message in both components)

- [x] 7. Navbar active link and mobile menu (`components/layout/Navbar.tsx`)
  - [x] 7.1 Add `"use client"` to Navbar; use `usePathname()` to apply active styles to the link matching the current route
  - [x] 7.2 Add hamburger button (visible below 768px) with `menuOpen` state; stack nav links vertically when open; add `aria-expanded` and `aria-label` for accessibility
  - [x] 7.3 Write unit tests for active link logic — render with mocked `usePathname` for each route and assert exactly one link has the active style
  - [x] 7.4 Write PBT for Property 11 (exactly one active link per pathname)

- [x] 8. Mobile responsiveness
  - [x] 8.1 Add responsive CSS (media queries or Tailwind breakpoint classes) to `HeroSection` — stack content vertically and reduce font sizes below 640px
  - [x] 8.2 Add responsive grid collapse to `ProjectsSection` (single column below 640px) and `SkillsSection` (two columns below 640px, one below 400px)
  - [x] 8.3 Add responsive single-column collapse to `AboutSection` and `ContactSection` below 768px
  - [x] 8.4 Add responsive single-column collapse to `ResumePage` card grid below 640px
  - [x] 8.5 Ensure `CLIPage` terminal input and output scroll independently on viewports below 640px
  - [x] 8.6 Ensure `BlogPage` post list metadata wraps gracefully below 640px

- [x] 9. Not-found handling verification
  - [x] 9.1 Verify `app/blog/[slug]/page.tsx` calls `notFound()` when no matching published post is found; add the call if missing
  - [x] 9.2 Verify `app/projects/[slug]/page.tsx` calls `notFound()` when no matching project is found; add the call if missing
  - [x] 9.3 Verify `app/not-found.tsx` displays a not-found message and a link back to `/`; update if missing either element
  - [x] 9.4 Write PBT for Property 12 (unknown slugs → `notFound()` called)

- [x] 10. Page metadata
  - [x] 10.1 Verify `app/layout.tsx` sets default title template as `{IDENTITY.name} — {IDENTITY.role}` and default description as `IDENTITY.tagline`; fix if incorrect
  - [x] 10.2 Wrap `app/blog/page.tsx` in a thin server component that exports `metadata: { title: "Blog" }` and renders the existing client component
  - [x] 10.3 Verify `app/blog/[slug]/page.tsx` exports dynamic metadata with `title: post.title`; add if missing
  - [x] 10.4 Verify `app/projects/page.tsx` exports `metadata: { title: "Projects" }`; add if missing
  - [x] 10.5 Verify `app/cli/page.tsx` exports `metadata: { title: "CLI" }`; add if missing
  - [x] 10.6 Write PBT for Property 10 (page title template applied correctly)

- [x] 11. Project card link suppression and empty states
  - [x] 11.1 Update project card rendering in `ProjectsSection` and `app/projects/[slug]/page.tsx` to suppress `<a>` elements when `links.github` and `links.live` are empty strings
  - [x] 11.2 Update `AboutSection` to skip rendering the principles column header and list when `PRINCIPLES` is empty
  - [x] 11.3 Write PBT for Property 9 (empty project links → no anchor elements rendered)

- [x] 12. Update technical documentation
  - [x] 12.1 Update `docs/technical-reference.md` to reflect all completed work — contact form flow, resume availability, blog rendering pipeline, mobile responsiveness, metadata setup
