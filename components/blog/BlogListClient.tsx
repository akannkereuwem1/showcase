"use client";
import { useState } from "react";
import Link from "next/link";
import type { BlogPost } from "@/types";

interface Props {
  posts: BlogPost[];
  tags: string[];
}

export default function BlogListClient({ posts, tags }: Props) {
  const [activeTag, setActiveTag] = useState<string>("all");
  const [activeCategory, setActiveCategory] = useState<"all" | "engineering" | "personal">("all");

  const filtered = posts.filter((p) => {
    const tagMatch = activeTag === "all" || p.tags.includes(activeTag);
    const catMatch = activeCategory === "all" || p.category === activeCategory;
    return tagMatch && catMatch;
  });

  return (
    <div>
      <div style={{ display: "flex", gap: "6px", marginBottom: "20px" }}>
        {(["all", "engineering", "personal"] as const).map((cat) => (
          <button key={cat} className={`tag ${activeCategory === cat ? "active" : ""}`} onClick={() => setActiveCategory(cat)} style={{ textTransform: "capitalize" }}>
            {cat}
          </button>
        ))}
      </div>

      {tags.length > 0 && (
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "40px" }}>
          <button className={`tag ${activeTag === "all" ? "active" : ""}`} onClick={() => setActiveTag("all")}>All tags</button>
          {tags.map((t) => (
            <button key={t} className={`tag ${activeTag === t ? "active" : ""}`} onClick={() => setActiveTag(t)}>{t}</button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "64px 0", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
          No posts match that filter yet.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column" }}>
          {filtered.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
              <article style={{ padding: "24px 0", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "flex-start", gap: "24px", cursor: "pointer" }}>
                <div style={{ flexShrink: 0, width: "80px" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)" }}>
                    {new Date(post.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                  </span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "6px", flexWrap: "wrap" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: post.category === "engineering" ? "var(--green-mid)" : "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>{post.category}</span>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.7rem", fontFamily: "var(--font-mono)" }}>· {post.readTime}</span>
                  </div>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--text-bright)", marginBottom: "6px", lineHeight: 1.3 }}>{post.title}</h2>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-dim)", lineHeight: 1.55, marginBottom: "10px" }}>{post.description}</p>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {post.tags.slice(0, 3).map((t) => (
                      <span key={t} style={{ fontFamily: "var(--font-mono)", fontSize: "0.66rem", color: "var(--text-muted)", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "3px", padding: "1px 6px" }}>{t}</span>
                    ))}
                  </div>
                </div>
                <span style={{ color: "var(--text-muted)", fontSize: "1rem", flexShrink: 0 }}>→</span>
              </article>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
