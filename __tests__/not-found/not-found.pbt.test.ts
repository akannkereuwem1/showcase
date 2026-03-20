/**
 * Property 12: Unknown slugs → notFound() called
 *
 * For any slug that does not exist in the known set of blog posts or projects,
 * the lookup function returns null/undefined, which is the condition that
 * triggers notFound() in the page components.
 */

import * as fc from "fast-check";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { PROJECTS } from "@/lib/data";

// Known valid slugs
const knownBlogSlugs = new Set(getAllPosts().map((p) => p.slug));
const knownProjectSlugs = new Set(PROJECTS.map((p) => p.slug));

describe("Property 12 — unknown slugs produce null lookup (triggering notFound)", () => {
  it("getPostBySlug returns null for any slug not in the published post set", () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1 }).filter((s) => !knownBlogSlugs.has(s)),
        (slug) => {
          const result = getPostBySlug(slug);
          return result === null;
        }
      )
    );
  });

  it("PROJECTS.find returns undefined for any slug not in the projects array", () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1 }).filter((s) => !knownProjectSlugs.has(s)),
        (slug) => {
          const result = PROJECTS.find((p) => p.slug === slug);
          return result === undefined;
        }
      )
    );
  });

  it("known blog slugs always resolve to a non-null post", () => {
    for (const slug of knownBlogSlugs) {
      const result = getPostBySlug(slug);
      expect(result).not.toBeNull();
      expect(result?.slug).toBe(slug);
    }
  });

  it("known project slugs always resolve to a project", () => {
    for (const slug of knownProjectSlugs) {
      const result = PROJECTS.find((p) => p.slug === slug);
      expect(result).toBeDefined();
      expect(result?.slug).toBe(slug);
    }
  });
});
