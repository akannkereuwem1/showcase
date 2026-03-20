import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { BlogPost } from "@/types";

const POSTS_DIR = path.join(process.cwd(), "content/posts");

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));
  const posts: BlogPost[] = files.map((filename) => {
    const raw = fs.readFileSync(path.join(POSTS_DIR, filename), "utf-8");
    const { data, content } = matter(raw);
    return {
      title:       data.title       ?? "Untitled",
      date:        data.date        ?? "",
      description: data.description ?? "",
      tags:        data.tags        ?? [],
      category:    data.category    ?? "engineering",
      readTime:    data.readTime    ?? "5 min read",
      slug:        data.slug        ?? filename.replace(/\.mdx?$/, ""),
      published:   data.published   !== false,
      content,
    };
  });
  return posts.filter((p) => p.published).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): BlogPost | null {
  return getAllPosts().find((p) => p.slug === slug) ?? null;
}

export function getAllTags(): string[] {
  const tagSet = new Set<string>();
  getAllPosts().forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
  return Array.from(tagSet).sort();
}
