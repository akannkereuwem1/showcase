"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import type { BlogPost } from "@/types";

export default function BlogPageClient() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [activeTag, setActiveTag] = useState<string>("all");
  const [activeCategory, setActiveCategory] = useState<"all"|"engineering"|"personal">("all");
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/blog")
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setPosts)
      .catch(() => { setError(true); });
  }, []);

  const allTags = Array.from(new Set(posts.flatMap(p => p.tags))).sort();

  const filtered = posts.filter(p => {
    const tagMatch = activeTag === "all" || p.tags.includes(activeTag);
    const catMatch = activeCategory === "all" || p.category === activeCategory;
    return tagMatch && catMatch;
  });

  return (
    <div style={{ paddingTop: "80px", minHeight: "100vh" }}>
      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "64px 24px" }}>
        <div className="section-label">// blog</div>
        <h1 className="section-title" style={{ marginBottom: "12px" }}>Writing</h1>
        <p style={{ color: "var(--text-dim)", marginBottom: "40px", fontSize: "0.95rem" }}>
          Engineering deep-dives, debugging stories, and personal reflections.
        </p>

        {/* Category tabs */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
          {(["all","engineering","personal"] as const).map(cat => (
            <button key={cat} className={`tag ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)} style={{ textTransform: "capitalize" }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Tag filters */}
        {allTags.length > 0 && (
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "40px" }}>
            <button className={`tag ${activeTag === "all" ? "active" : ""}`} onClick={() => setActiveTag("all")}>All</button>
            {allTags.map(tag => (
              <button key={tag} className={`tag ${activeTag === tag ? "active" : ""}`} onClick={() => setActiveTag(tag)}>{tag}</button>
            ))}
          </div>
        )}

        {/* Post list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {error ? (
            <div style={{ textAlign: "center", padding: "80px 0", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
              // Failed to load posts. Please try again later.
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0", color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
              {posts.length === 0
                ? "// No posts yet. Add .md files to content/posts/"
                : "// No posts match the selected filters."}
            </div>
          ) : (
            filtered.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
                <article
                  className="blog-post-row"
                  style={{
                    padding: "24px 0",
                    borderBottom: "1px solid var(--border)",
                    display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "20px",
                    cursor: "pointer", transition: "opacity 0.2s",
                  }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                      <span style={{
                        fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--green-mid)",
                        textTransform: "uppercase", letterSpacing: "0.1em",
                        border: "1px solid var(--border-mid)", padding: "2px 8px", borderRadius: "3px",
                      }}>{post.category}</span>
                    </div>
                    <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text-bright)", fontFamily: "var(--font-display)", marginBottom: "6px", lineHeight: 1.3 }}>
                      {post.title}
                    </h2>
                    <p style={{ fontSize: "0.85rem", color: "var(--text-dim)", lineHeight: 1.5 }}>
                      {post.description}
                    </p>
                    <div style={{ display: "flex", gap: "8px", marginTop: "10px", flexWrap: "wrap" }}>
                      {post.tags.map(tag => (
                        <span key={tag} style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)" }}>#{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0, minWidth: 0 }}>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: "4px", whiteSpace: "nowrap" }}>
                      {post.date ? new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""}
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)", whiteSpace: "nowrap" }}>
                      {post.readTime}
                    </div>
                  </div>
                </article>
              </Link>
            ))
          )}
        </div>
      </div>

    </div>
  );
}

