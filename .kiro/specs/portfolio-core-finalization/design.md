# Design Document — portfolio-core-finalization

## Overview

This document describes the technical design for finalizing the core portfolio site. The site is a Next.js 16 App Router application with React 19 and TypeScript strict mode. The structure, routing, and component architecture are already in place; this spec closes the remaining functional and UX gaps.

The eight areas of work are:

1. Contact form with server-side email sending via Resend
2. Resume PDF availability — server-side `fs` check, disabled state when PDF is missing
3. Blog syntax highlighting via `rehype-highlight`, `rehype-slug`, and `remark-gfm`
4. Loading, empty, and error states across blog and projects sections
5. Mobile responsiveness for all pages and sections
6. 404 and not-found handling for unknown routes, blog slugs, and project slugs
7. Navigation integrity — active link highlighting, correct routing
8. Page metadata — `<title>` and `<meta description>` per page

No new pages or routes are introduced. All changes are additive or corrective within the existing file tree.

---

## Architecture

The application follows Next.js App Router conventions with a clear server/client boundary:

```
┌─────────────────────────────────────────────────────────────┐
│  Browser                                                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │  Navbar      │  │  Page RSC    │  │  Client sections │  │
│  │  (client)    │  │  (server)    │  │  BlogSection     │  │
│  └──────────────┘  └──────┬───────┘  │  BlogPage        │  │
│                           │          │  ContactForm      │  │
└───────────────────────────┼──────────┴──────────────────-┘  │
                            │ RSC payload / HTML
┌───────────────────────────▼─────────────────────────────────┐
│  Next.js Server                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │  app/layout  │  │  app/resume  │  │  app/blog/[slug] │  │
│  │  (metadata)  │  │  (fs check)  │  │  (rehype chain)  │  │
│  └──────────────┘  └──────────────┘  └──────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  app/api/contact  (Resend, env var, validation)      │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

Key architectural decisions:

- The contact form is a `"use client"` component that POSTs to `/api/contact`. The API route runs server-side only and reads `RESEND_API_KEY` from `process.env`. The key is never sent to the browser.
- Resume PDF availability is checked server-side in `app/resume/page.tsx` using `fs.existsSync` at request time. The result is passed as a prop to each card — no client fetch needed.
- Blog rendering is upgraded in `app/blog/[slug]/page.tsx` by adding `rehype-highlight`, `rehype-slug`, and `remark-gfm` to the existing `ReactMarkdown` call. All three packages are already installed.
- The Navbar requires `usePathname()` for active-link detection, so it must be a `"use client"` component.
- Loading and error states in `BlogSection` and `BlogPage` are handled with existing `useState`/`useEffect` patterns — an `error` state is added alongside the existing `loading` state.

---

## Components and Interfaces

### 1. ContactForm (`components/sections/ContactSection.tsx`)

The existing `ContactSection` is a server component that renders static links. It will be split:

- `ContactSection` (server) — layout wrapper, renders `ContactForm` alongside the existing links column
- `ContactForm` (client, new file `components/sections/ContactForm.tsx`) — owns form state

```
ContactForm state:
  name: string
  email: string
  message: string
  errors: { name?: string; email?: string; message?: string }
  status: "idle" | "loading" | "success" | "error"
  errorMessage: string
```

On submit:
1. Validate fields client-side → set `errors` and abort if invalid
2. Set `status = "loading"`, disable fields and button
3. `POST /api/contact` with `{ name, email, message }`
4. On 200 → `status = "success"` → replace form with success message
5. On non-200 or network error → `status = "error"` → show `errorMessage`, re-enable form

### 2. `/api/contact` route (`app/api/contact/route.ts`)

New file. Handler:

```
POST /api/contact
Body: { name: string; email: string; message: string }

Validation:
  - name, email, message must be non-empty strings
  - email must match a basic RFC-5322-like regex
  → 400 { error: "Invalid input" } on failure

Email send:
  - Resend SDK: new Resend(process.env.RESEND_API_KEY)
  - resend.emails.send({ from, to: IDENTITY.email, subject, html })
  → 200 { ok: true } on success
  → 500 { error: "Failed to send message" } on Resend error
```

`RESEND_API_KEY` is read from `process.env` server-side only. The route is in `app/api/` so it never runs in the browser.

### 3. ResumePage (`app/resume/page.tsx`)

Convert to an async server component. Before rendering, check each variant's PDF:

```typescript
const availability = RESUME_VARIANTS.map(v => ({
  ...v,
  available: fs.existsSync(path.join(process.cwd(), "public/resumes", v.filename))
}));
```

Each card receives `available: boolean`. When `false`:
- Download `<a>` is replaced with a `<button disabled>`
- Opacity reduced to 0.45
- A small label "Not yet available" is shown below the button

### 4. BlogRenderer (`app/blog/[slug]/page.tsx`)

Add `rehypeHighlight`, `rehypeSlug`, and `remarkGfm` to the `ReactMarkdown` call:

```tsx
<ReactMarkdown
  remarkPlugins={[remarkGfm]}
  rehypePlugins={[rehypeSlug, rehypeHighlight]}
>
  {post.content ?? ""}
</ReactMarkdown>
```

A highlight CSS theme (e.g. `highlight.js/styles/github-dark.css` or a custom dark-green override) is imported in `app/globals.css` or scoped to the `prose-green` article wrapper.

### 5. BlogSection (`components/sections/BlogSection.tsx`)

Add `error` state:

```typescript
const [error, setError] = useState(false);

fetch("/api/blog")
  .then(r => { if (!r.ok) throw new Error(); return r.json(); })
  .then(data => { setPosts(data.slice(0, 3)); setLoading(false); })
  .catch(() => { setError(true); setLoading(false); });
```

Render: loading → spinner text; error → error message; empty → existing empty state; posts → existing list.

### 6. BlogPage (`app/blog/page.tsx`)

Same pattern as BlogSection — add `error` state and handle fetch failure with an error message instead of silently falling back to an empty array.

### 7. Navbar (`components/layout/Navbar.tsx`)

Must be `"use client"`. Uses `usePathname()` from `next/navigation` to compare each link's `href` against the current path. Active link gets a distinct style (e.g. `color: var(--green-bright)` + optional underline).

Mobile menu: a hamburger button (visible below 768px) toggles a `menuOpen: boolean` state. When open, nav links stack vertically in a dropdown/drawer. The hamburger button is keyboard-accessible (`role="button"`, `aria-expanded`, `aria-label`).

### 8. Not-Found Pages

`app/not-found.tsx` already exists and is correct. The dynamic routes already call `notFound()` when a slug is unmatched:

- `app/blog/[slug]/page.tsx` — `if (!post) notFound()` ✓
- `app/projects/[slug]/page.tsx` — `if (!project) notFound()` ✓

No changes needed here beyond verifying the existing implementation.

### 9. Page Metadata

`app/layout.tsx` already sets the default title template and description from `IDENTITY`. Per-page metadata exports need to be verified/added:

| Page | File | Metadata |
|---|---|---|
| Blog list | `app/blog/page.tsx` | `title: "Blog"` |
| Blog post | `app/blog/[slug]/page.tsx` | `title: post.title` (dynamic) |
| Projects list | `app/projects/page.tsx` | `title: "Projects"` |
| Project detail | `app/projects/[slug]/page.tsx` | `title: project.title` (already present) |
| Resume | `app/resume/page.tsx` | `title: "Resume"` (already present) |
| CLI | `app/cli/page.tsx` | `title: "CLI"` |

`app/blog/page.tsx` is currently a `"use client"` component and cannot export `metadata`. It needs a thin server wrapper that exports metadata and renders the client component.

---

## Data Models

No new types are introduced. The existing types in `types/index.ts` are sufficient. The only additions are internal to components:

```typescript
// ContactForm internal state (not exported)
type FormStatus = "idle" | "loading" | "success" | "error";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

// ContactAPI request body
interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

// ContactAPI response
type ContactResponse =
  | { ok: true }
  | { error: string };

// ResumeVariant with availability (server-computed, not stored)
interface ResumeVariantWithAvailability extends ResumeVariant {
  available: boolean;
}
```

The `RESEND_API_KEY` environment variable must be set in `.env.local` (not committed). The Resend package (`resend`) must be added as a dependency — it is not currently in `package.json`.

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Contact API rejects all invalid input

*For any* POST body sent to `/api/contact` where at least one of `name`, `email`, or `message` is missing, empty, or where `email` is not a syntactically valid email address, the API SHALL return HTTP 400 with `{ error: "Invalid input" }`.

**Validates: Requirements 1.2, 1.3, 1.11**

---

### Property 2: Contact API accepts valid input and returns 200

*For any* POST body with a non-empty `name`, a syntactically valid `email`, and a non-empty `message`, the API SHALL return HTTP 200 with `{ ok: true }` when the Resend call succeeds, and SHALL have called Resend with the `to` address equal to `IDENTITY.email`.

**Validates: Requirements 1.6, 1.7**

---

### Property 3: Resume availability flag mirrors filesystem state

*For any* subset of resume variant PDF files that exist on disk, the server-computed availability flag for each variant SHALL be `true` if and only if its corresponding file exists at `public/resumes/{filename}`.

**Validates: Requirements 2.1, 2.2**

---

### Property 4: All resume cards render regardless of PDF availability

*For any* combination of present and absent PDF files across all resume variants, the ResumePage SHALL render exactly `RESUME_VARIANTS.length` cards without throwing.

**Validates: Requirements 2.5**

---

### Property 5: Fenced code blocks with language identifiers are syntax-highlighted

*For any* blog post markdown string containing one or more fenced code blocks with a language identifier (e.g. ` ```typescript `), the rendered HTML SHALL contain elements with `hljs` CSS class names applied by `rehype-highlight`.

**Validates: Requirements 3.1**

---

### Property 6: Headings in rendered markdown receive slug `id` attributes

*For any* blog post markdown string containing one or more headings (`#`, `##`, etc.), the rendered HTML SHALL include an `id` attribute on every heading element, derived from the heading text by `rehype-slug`.

**Validates: Requirements 3.4**

---

### Property 7: GFM syntax renders to correct HTML elements

*For any* blog post markdown string containing GitHub Flavored Markdown constructs (tables, strikethrough, task lists), the rendered HTML SHALL contain the corresponding semantic HTML elements (`<table>`, `<del>`, `<input type="checkbox">`) without error.

**Validates: Requirements 3.5**

---

### Property 8: Fetch failure in blog components always shows an error message

*For any* simulated fetch failure (network rejection or non-2xx response) from `/api/blog`, both `BlogSection` and `BlogPage` SHALL render a visible error message and SHALL NOT render a blank or empty content area.

**Validates: Requirements 4.2, 4.4**

---

### Property 9: Project cards with empty links render no anchor elements for those fields

*For any* project where both `links.github` and `links.live` are empty strings, the rendered project card HTML SHALL contain no `<a>` elements whose `href` corresponds to those fields.

**Validates: Requirements 4.6**

---

### Property 10: Page title template is applied for all pages with a metadata title

*For any* page that exports a `metadata` object with a non-empty `title` string, the resolved `<title>` tag SHALL equal `{page title} | {IDENTITY.name}`, using the title template defined in the root layout.

**Validates: Requirements 8.3, 8.4, 8.5**

---

### Property 11: Navbar active style is applied to exactly the link matching the current pathname

*For any* pathname that corresponds to a Navbar link `href`, exactly that one link SHALL receive the active visual style, and all other Navbar links SHALL not receive it.

**Validates: Requirements 7.1**

---

### Property 12: Unknown slugs trigger the not-found page

*For any* slug string that does not match any entry in `PROJECTS` (for `/projects/[slug]`) or any published `BlogPost` slug (for `/blog/[slug]`), the page component SHALL call `notFound()`, resulting in the NotFoundPage being rendered.

**Validates: Requirements 6.4, 6.5**

---

## Error Handling

| Scenario | Handling |
|---|---|
| Resend API key missing at runtime | `process.env.RESEND_API_KEY` is `undefined`; the Resend SDK will throw; the catch block returns HTTP 500 `{ error: "Failed to send message" }` |
| Resend API call fails (network/quota) | Caught in try/catch; returns HTTP 500 |
| `/api/contact` receives malformed JSON | Next.js returns 400 before the handler runs |
| Blog post slug not found | `notFound()` renders `app/not-found.tsx` |
| Project slug not found | `notFound()` renders `app/not-found.tsx` |
| `content/posts/` directory missing | `lib/blog.ts` already guards with `fs.existsSync` and returns `[]` |
| PDF file missing | Server-side `fs.existsSync` returns `false`; card renders in disabled state |
| `/api/blog` fetch fails in client component | `error` state set to `true`; error message rendered |
| GFM / rehype plugin throws on malformed markdown | React error boundary (or Next.js default error page) catches it; acceptable for edge case |

---

## Testing Strategy

### Unit Tests

Focus on specific examples, edge cases, and integration points:

- `ContactAPI`: test with valid body → mock Resend → assert 200; test with missing fields → assert 400; test with invalid email → assert 400; test with Resend throwing → assert 500
- `lib/blog.ts`: test `getAllPosts` with a temp directory containing valid and invalid markdown files; test `getPostBySlug` with known and unknown slugs
- Resume availability: test the `fs.existsSync` mapping logic with mocked filesystem
- Navbar active link: render with mocked `usePathname` returning each route; assert correct link has active class

### Property-Based Tests

Use **fast-check** (TypeScript-native PBT library) with a minimum of 100 runs per property.

Each test is tagged with a comment in the format:
`// Feature: portfolio-core-finalization, Property N: <property text>`

Properties to implement as PBT:

| Property | Test approach |
|---|---|
| P1: Contact API rejects all invalid input | Generate arbitrary objects with missing/empty/invalid fields; assert all return 400 |
| P2: Contact API accepts valid input | Generate valid `{ name, email, message }` triples; mock Resend; assert 200 and correct `to` address |
| P3: Resume availability flag mirrors filesystem | Generate random subsets of variants as "present"; mock `fs.existsSync`; assert availability flags match |
| P4: All resume cards render | Generate random boolean arrays for availability; assert card count equals variant count |
| P5: Code blocks with language are highlighted | Generate markdown strings with fenced blocks + language tags; render; assert `hljs` classes present |
| P6: Headings receive slug IDs | Generate markdown with random heading text; render; assert `id` attributes present on all headings |
| P7: GFM syntax renders correctly | Generate markdown with GFM constructs; render; assert correct HTML elements present |
| P8: Fetch failure shows error message | Mock `fetch` to reject or return non-2xx; render component; assert error message visible |
| P9: Empty links suppressed | Generate projects with empty `links.github`/`links.live`; render card; assert no `<a>` for those fields |
| P10: Page title template applied | Generate arbitrary page titles; assert rendered `<title>` matches `{title} \| {IDENTITY.name}` |
| P11: Active link matches pathname | Generate arbitrary pathnames matching nav routes; assert exactly one active link |
| P12: Unknown slugs trigger not-found | Generate arbitrary slug strings not in PROJECTS/posts; assert `notFound()` is called |

**Property test configuration:**
- Library: `fast-check`
- Minimum iterations: 100 per property (`numRuns: 100` in `fc.assert`)
- Each property test references its design property via the tag comment above
