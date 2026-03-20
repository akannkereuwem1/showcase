# Requirements Document

## Introduction

This spec covers the finalization of the core portfolio site — a Next.js 16 App Router personal portfolio for a backend/mobile engineer. The site structure, routing, and component architecture are already in place. What remains is: wiring up functional gaps (contact form with email sending, resume PDF availability states, blog syntax highlighting), hardening UX across all pages (loading states, error states, empty states, mobile responsiveness), and ensuring the 404 and not-found flows are polished end-to-end.

All content remains placeholder/TODO-driven by design — the owner populates `lib/data.ts` and drops PDFs into `public/resumes/`. This spec does not cover content population.

---

## Glossary

- **Site**: The Next.js portfolio application as a whole
- **ContactForm**: The interactive form in the Contact section that collects name, email, and message
- **ContactAPI**: The Next.js API route (`/api/contact`) that receives form submissions and sends email via Resend
- **Resend**: The third-party transactional email service used to deliver contact form submissions
- **ResumeVariant**: A single resume card on the `/resume` page, backed by a PDF file in `public/resumes/`
- **BlogPost**: A markdown file in `content/posts/` parsed by `lib/blog.ts` with gray-matter frontmatter
- **BlogRenderer**: The `app/blog/[slug]/page.tsx` component that renders a BlogPost's markdown content
- **CodeBlock**: A fenced code block within a BlogPost's markdown content
- **Navbar**: The top navigation bar rendered in `app/layout.tsx`
- **HeroSection**: The full-viewport landing section on the home page
- **ProjectsSection**: The section/page displaying project cards from `PROJECTS` in `lib/data.ts`
- **SkillsSection**: The section displaying categorized skills from `SKILLS` in `lib/data.ts`
- **AboutSection**: The section displaying bio, engineering principles, and the NOW entry
- **ContactSection**: The section containing contact links and the ContactForm
- **CLIPage**: The interactive terminal page at `/cli`
- **NotFoundPage**: The `app/not-found.tsx` page rendered for unmatched routes

---

## Requirements

### Requirement 1: Contact Form with Email Sending

**User Story:** As a visitor, I want to send a message directly from the portfolio site, so that I can reach out without opening my email client manually.

#### Acceptance Criteria

1. THE ContactSection SHALL render a ContactForm with fields for name, email, and message.
2. THE ContactForm SHALL validate that name, email, and message fields are non-empty before submission.
3. THE ContactForm SHALL validate that the email field contains a syntactically valid email address before submission.
4. IF a required field is empty or invalid when the user attempts to submit, THEN THE ContactForm SHALL display an inline error message adjacent to the offending field without submitting the form.
5. WHEN the user submits a valid ContactForm, THE ContactForm SHALL display a loading state on the submit button and disable all form fields for the duration of the request.
6. WHEN the ContactAPI receives a valid submission, THE ContactAPI SHALL send an email via Resend to the address defined in `IDENTITY.email` in `lib/data.ts`.
7. WHEN the Resend API call succeeds, THE ContactAPI SHALL return HTTP 200 with a JSON body `{ "ok": true }`.
8. WHEN the ContactForm receives a successful response, THE ContactForm SHALL replace the form with a success confirmation message.
9. IF the Resend API call fails, THEN THE ContactAPI SHALL return HTTP 500 with a JSON body `{ "error": "Failed to send message" }`.
10. IF the ContactForm receives an error response or a network failure, THEN THE ContactForm SHALL display a non-blocking error message and re-enable the form fields so the user can retry.
11. THE ContactAPI SHALL reject submissions where any required field is missing or the email is malformed, returning HTTP 400 with a JSON body `{ "error": "Invalid input" }`.
12. THE ContactAPI SHALL read the Resend API key from the `RESEND_API_KEY` environment variable and SHALL NOT expose it to the client.

---

### Requirement 2: Resume PDF Availability State

**User Story:** As a visitor, I want to know whether a resume variant is available for download, so that I don't click a broken download link.

#### Acceptance Criteria

1. WHEN a ResumeVariant's PDF file exists in `public/resumes/`, THE ResumePage SHALL render the download button in its active, clickable state.
2. WHEN a ResumeVariant's PDF file does not exist in `public/resumes/`, THE ResumePage SHALL render the download button in a visually disabled state with reduced opacity.
3. WHEN a ResumeVariant's PDF file does not exist, THE ResumePage SHALL display a tooltip or label on the disabled button indicating the file is not yet available.
4. THE ResumePage SHALL determine PDF availability at request time on the server, without requiring a client-side fetch.
5. WHEN all ResumeVariant PDFs are missing, THE ResumePage SHALL still render all four variant cards without error.

---

### Requirement 3: Blog Post Syntax Highlighting

**User Story:** As a reader, I want code blocks in blog posts to be syntax-highlighted, so that code examples are easy to read and scan.

#### Acceptance Criteria

1. WHEN a BlogPost contains a fenced CodeBlock with a language identifier (e.g. ` ```typescript `), THE BlogRenderer SHALL render it with syntax highlighting applied via `rehype-highlight`.
2. WHEN a BlogPost contains a fenced CodeBlock without a language identifier, THE BlogRenderer SHALL render it as a plain preformatted block without error.
3. THE BlogRenderer SHALL apply a highlight theme consistent with the site's dark green color scheme.
4. THE BlogRenderer SHALL use `rehype-slug` to add `id` attributes to all headings in the rendered markdown.
5. THE BlogRenderer SHALL support GitHub Flavored Markdown (tables, strikethrough, task lists) via `remark-gfm`.

---

### Requirement 4: Loading and Empty States

**User Story:** As a visitor, I want clear feedback when content is loading or unavailable, so that I'm never left looking at a blank or broken section.

#### Acceptance Criteria

1. WHILE the BlogSection on the home page is fetching posts from `/api/blog`, THE BlogSection SHALL display a loading indicator.
2. IF the `/api/blog` fetch fails in the BlogSection, THEN THE BlogSection SHALL display an error message instead of a blank section.
3. WHILE the BlogPage (`/blog`) is fetching posts, THE BlogPage SHALL display a loading indicator.
4. IF the `/api/blog` fetch fails in the BlogPage, THEN THE BlogPage SHALL display an error message instead of a blank list.
5. WHEN the PROJECTS array in `lib/data.ts` contains only placeholder entries, THE ProjectsSection SHALL render the placeholder cards without visual breakage.
6. WHEN a project's `links.github` and `links.live` are both empty strings, THE ProjectsSection card SHALL not render any link elements for that project.
7. WHEN the PRINCIPLES array in `lib/data.ts` is empty, THE AboutSection SHALL not render the principles column header or any empty list items.

---

### Requirement 5: Mobile Responsiveness

**User Story:** As a visitor on a mobile device, I want all pages and sections to be fully usable, so that the portfolio looks professional regardless of screen size.

#### Acceptance Criteria

1. THE Navbar SHALL collapse navigation links into a mobile menu on viewports narrower than 768px.
2. THE HeroSection SHALL stack its content vertically and reduce font sizes appropriately on viewports narrower than 640px.
3. THE ProjectsSection grid SHALL collapse to a single column on viewports narrower than 640px.
4. THE SkillsSection grid SHALL collapse to two columns on viewports narrower than 640px and one column on viewports narrower than 400px.
5. THE AboutSection two-column grid SHALL collapse to a single column on viewports narrower than 768px.
6. THE ContactSection two-column grid SHALL collapse to a single column on viewports narrower than 768px.
7. THE ResumePage card grid SHALL collapse to a single column on viewports narrower than 640px.
8. THE CLIPage terminal SHALL remain usable on viewports narrower than 640px, with the input and output areas scrolling independently.
9. THE BlogPage post list SHALL remain readable on viewports narrower than 640px, with date/readTime metadata wrapping below the post title if needed.

---

### Requirement 6: 404 and Not-Found Handling

**User Story:** As a visitor who lands on a non-existent page, I want a clear and navigable error page, so that I can find my way back to the site.

#### Acceptance Criteria

1. WHEN a visitor navigates to a URL that does not match any route, THE NotFoundPage SHALL be rendered.
2. THE NotFoundPage SHALL display a message indicating the page was not found.
3. THE NotFoundPage SHALL provide a link back to the home page (`/`).
4. WHEN a visitor navigates to `/projects/[slug]` with a slug that does not match any entry in PROJECTS, THE Site SHALL render the NotFoundPage.
5. WHEN a visitor navigates to `/blog/[slug]` with a slug that does not match any published BlogPost, THE Site SHALL render the NotFoundPage.

---

### Requirement 7: Navigation and Routing Integrity

**User Story:** As a visitor, I want all navigation links to work correctly and reflect the current page, so that I can move through the site without confusion.

#### Acceptance Criteria

1. THE Navbar SHALL highlight the active route link to indicate the current page.
2. WHEN a visitor clicks a Navbar link, THE Site SHALL navigate to the correct route without a full page reload.
3. THE Navbar "Resume" link SHALL navigate to `/resume`.
4. THE Navbar SHALL include a link to the CLIPage at `/cli`.
5. THE HeroSection "View Projects" button SHALL navigate to `/projects`.
6. THE HeroSection "Resume" button SHALL navigate to `/resume`.
7. THE ProjectsSection "View all →" link SHALL navigate to `/projects`.
8. THE BlogSection "All posts →" link SHALL navigate to `/blog`.
9. WHEN a visitor is on a blog post detail page, THE BlogRenderer SHALL render a "← back to writing" link that navigates to `/blog`.
10. WHEN a visitor is on a project detail page, THE ProjectDetail SHALL render a "← back to projects" link that navigates to `/projects`.

---

### Requirement 8: Page Metadata

**User Story:** As a developer sharing the portfolio, I want each page to have accurate `<title>` and `<meta description>` tags, so that links shared on social media and search results look correct.

#### Acceptance Criteria

1. THE Site's root layout SHALL set the default page title to `{IDENTITY.name} — {IDENTITY.role}` using the `IDENTITY` values from `lib/data.ts`.
2. THE Site's root layout SHALL set the default meta description to `IDENTITY.tagline`.
3. WHEN a page defines its own `metadata` export, THE Site SHALL use that page's title in the format `{page title} | {IDENTITY.name}`.
4. THE BlogPostPage SHALL set its title to the BlogPost's `title` field.
5. THE ProjectDetailPage SHALL set its title to the Project's `title` field.
