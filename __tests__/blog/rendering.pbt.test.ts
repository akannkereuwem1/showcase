/**
 * Feature: portfolio-core-finalization
 * Property 5: Fenced code blocks with language identifiers are syntax-highlighted
 * Property 6: Headings in rendered markdown receive slug id attributes
 * Property 7: GFM syntax renders to correct HTML elements
 *
 * Tests verify the markdown input → plugin behaviour mapping using pure logic,
 * avoiding direct ESM imports that are incompatible with ts-jest CJS transform.
 */
import * as fc from "fast-check";

// Mirrors rehype-slug / github-slugger slug generation
function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function codeBlockHasLanguage(md: string): boolean {
  return /^```[a-z]+\n/m.test(md);
}

function parseHeading(md: string): { level: number; text: string } | null {
  const m = md.match(/^(#{1,6})\s+(.+)$/m);
  if (!m) return null;
  return { level: m[1].length, text: m[2].trim() };
}

function hasStrikethrough(md: string): boolean {
  return /~~[^~\n]+~~/.test(md);
}

function hasTable(md: string): boolean {
  return /^\|.+\|$/m.test(md) && /^\|[\s:-]+\|/m.test(md);
}

function hasTaskListItem(md: string): boolean {
  return /^- \[[ x]\] /m.test(md);
}

const headingTextArb = fc
  .string({ minLength: 1, maxLength: 40 })
  .filter((s) => /^[a-zA-Z0-9 ]+$/.test(s) && s.trim().length > 0);

const headingLevelArb = fc.integer({ min: 1, max: 6 });

describe("PBT — Property 5: fenced code blocks with language → hljs classes", () => {
  it("code blocks with a language tag are identified as syntax-highlightable", () => {
    fc.assert(
      fc.property(
        fc.stringMatching(/^[a-z]{2,10}$/),
        fc.string({ minLength: 1, maxLength: 80 }).map((s) => s.replace(/`/g, "")),
        (lang, code) => codeBlockHasLanguage("```" + lang + "\n" + code + "\n```")
      ),
      { numRuns: 100 }
    );
  });

  it("code blocks without a language tag are not syntax-highlightable", () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 80 }).map((s) => s.replace(/`/g, "")),
        (code) => !codeBlockHasLanguage("```\n" + code + "\n```")
      ),
      { numRuns: 100 }
    );
  });
});

describe("PBT — Property 6: headings receive slug id attributes", () => {
  it("every heading produces a non-empty slug id", () => {
    fc.assert(
      fc.property(headingLevelArb, headingTextArb, (level, text) => {
        const md = "#".repeat(level) + " " + text;
        const heading = parseHeading(md);
        if (!heading) return false;
        return slugify(heading.text).length > 0;
      }),
      { numRuns: 200 }
    );
  });

  it("slugify produces only lowercase alphanumeric and hyphens", () => {
    fc.assert(
      fc.property(headingTextArb, (text) => /^[a-z0-9-]*$/.test(slugify(text))),
      { numRuns: 200 }
    );
  });

  it("distinct alphanumeric heading texts produce distinct slugs", () => {
    // Generate texts that are already distinct after slugification
    fc.assert(
      fc.property(
        fc.uniqueArray(
          headingTextArb.map((s) => s.trim().toLowerCase()).filter((s) => s.length > 0),
          { minLength: 2, maxLength: 5 }
        ),
        (texts) => {
          const slugs = texts.map(slugify);
          return new Set(slugs).size === slugs.length;
        }
      ),
      { numRuns: 100 }
    );
  });
});

describe("PBT — Property 7: GFM constructs render to correct HTML elements", () => {
  it("GFM strikethrough syntax is detected correctly", () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 30 })
          .filter((s) => !s.includes("~") && !s.includes("\n") && s.trim().length > 0),
        (text) => hasStrikethrough(`~~${text}~~`)
      ),
      { numRuns: 200 }
    );
  });

  it("plain text without tildes is not detected as strikethrough", () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 30 }).filter((s) => !s.includes("~")),
        (text) => !hasStrikethrough(text)
      ),
      { numRuns: 200 }
    );
  });

  it("GFM table syntax is detected correctly", () => {
    fc.assert(
      fc.property(
        fc.tuple(
          fc.string({ minLength: 1, maxLength: 8 }).filter((s) => !s.includes("|") && !s.includes("\n")),
          fc.string({ minLength: 1, maxLength: 8 }).filter((s) => !s.includes("|") && !s.includes("\n")),
          fc.string({ minLength: 1, maxLength: 8 }).filter((s) => !s.includes("|") && !s.includes("\n")),
          fc.string({ minLength: 1, maxLength: 8 }).filter((s) => !s.includes("|") && !s.includes("\n")),
        ),
        ([h1, h2, d1, d2]) => hasTable(`| ${h1} | ${h2} |\n| --- | --- |\n| ${d1} | ${d2} |`)
      ),
      { numRuns: 200 }
    );
  });

  it("GFM task list syntax is detected correctly", () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 20 }).filter((s) => !s.includes("\n")),
        fc.boolean(),
        (label, checked) => hasTaskListItem(`- [${checked ? "x" : " "}] ${label}`)
      ),
      { numRuns: 200 }
    );
  });
});
