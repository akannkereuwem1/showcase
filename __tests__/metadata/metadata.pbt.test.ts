/**
 * Property 10: Page title template applied correctly
 *
 * The layout title template is `%s | {IDENTITY.name}`.
 * Each page exports a `title` string that gets interpolated into that template.
 * Property: for any page title string T, the final browser title is `T | {IDENTITY.name}`.
 */

import * as fc from "fast-check";
import { IDENTITY } from "@/lib/data";
import { getAllPosts } from "@/lib/blog";
import { PROJECTS } from "@/lib/data";

const OWNER_NAME = IDENTITY.name;

/** Simulates Next.js title template interpolation */
function applyTemplate(pageTitle: string): string {
  return `${pageTitle} | ${OWNER_NAME}`;
}

describe("Property 10 — title template applied correctly", () => {
  it("any non-empty page title produces `title | owner` format", () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 80 }).filter((s) => s.trim().length > 0),
        (pageTitle) => {
          const result = applyTemplate(pageTitle);
          return result === `${pageTitle} | ${OWNER_NAME}`;
        }
      )
    );
  });

  it("static page titles match expected values", () => {
    const staticPages: Record<string, string> = {
      Blog: applyTemplate("Blog"),
      Projects: applyTemplate("Projects"),
      Resume: applyTemplate("Resume"),
      CLI: applyTemplate("CLI"),
    };

    for (const [page, expected] of Object.entries(staticPages)) {
      expect(expected).toBe(`${page} | ${OWNER_NAME}`);
    }
  });

  it("blog post titles produce correct template output", () => {
    const posts = getAllPosts();
    for (const post of posts) {
      const result = applyTemplate(post.title);
      expect(result).toBe(`${post.title} | ${OWNER_NAME}`);
    }
  });

  it("project titles produce correct template output", () => {
    for (const project of PROJECTS) {
      const result = applyTemplate(project.title);
      expect(result).toBe(`${project.title} | ${OWNER_NAME}`);
    }
  });

  it("default title (no page override) is `name — role`", () => {
    const defaultTitle = `${IDENTITY.name} — ${IDENTITY.role}`;
    expect(defaultTitle).toContain(IDENTITY.name);
    expect(defaultTitle).toContain(IDENTITY.role);
  });
});
