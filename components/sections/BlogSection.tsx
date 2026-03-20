"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import type { BlogPost } from "@/types";

export default function BlogSection() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/blog")
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((data: BlogPost[]) => {
        setPosts(data.slice(0, 3));
        setLoading(false);
      })
      .catch(() => { setError(true); setLoading(false); });
  }, []);

  return (
    <section className="section" id="blog">
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>
        <div className="section-label">// writing</div>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "40px",
          }}
        >
          <h2 className="section-title">From the Blog</h2>
          <Link
            href="/blog"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.82rem",
              color: "var(--green-mid)",
              textDecoration: "none",
            }}
          >
            All posts →
          </Link>
        </div>

        {loading ? (
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.8rem",
              color: "var(--text-muted)",
              padding: "40px 0",
            }}
          >
            loading posts...
          </div>
        ) : error ? (
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.82rem",
              color: "var(--text-muted)",
              padding: "40px 0",
              borderTop: "1px solid var(--border)",
            }}
          >
            // Failed to load posts. Please try again later.
          </div>
        ) : posts.length === 0 ? (
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.82rem",
              color: "var(--text-muted)",
              padding: "48px 0",
              borderTop: "1px solid var(--border)",
            }}
          >
            // No posts published yet. Add{" "}
            <code
              style={{
                color: "var(--green-glow)",
                background: "var(--bg-card)",
                padding: "1px 6px",
                borderRadius: "3px",
              }}
            >
              .md
            </code>{" "}
            files to{" "}
            <code
              style={{
                color: "var(--green-glow)",
                background: "var(--bg-card)",
                padding: "1px 6px",
                borderRadius: "3px",
              }}
            >
              content/posts/
            </code>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column" }}>
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                style={{ textDecoration: "none" }}
              >
                <article
                  style={{
                    padding: "22px 0",
                    borderBottom: "1px solid var(--border)",
                    display: "grid",
                    gridTemplateColumns: "1fr auto",
                    gap: "20px",
                    alignItems: "start",
                    cursor: "pointer",
                    transition: "opacity 0.2s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.opacity = "0.8")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.opacity = "1")
                  }
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "5px",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.65rem",
                          color: "var(--green-mid)",
                          border: "1px solid var(--border-mid)",
                          padding: "1px 7px",
                          borderRadius: "3px",
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                        }}
                      >
                        {post.category}
                      </span>
                    </div>
                    <h3
                      style={{
                        fontSize: "0.98rem",
                        fontWeight: 700,
                        color: "var(--text-bright)",
                        fontFamily: "var(--font-display)",
                        marginBottom: "4px",
                        lineHeight: 1.3,
                      }}
                    >
                      {post.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.84rem",
                        color: "var(--text-dim)",
                        lineHeight: 1.55,
                      }}
                    >
                      {post.description}
                    </p>
                  </div>
                  <div style={{ textAlign: "right", paddingTop: "22px" }}>
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.72rem",
                        color: "var(--text-muted)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {post.date
                        ? new Date(post.date).toLocaleDateString("en-US", {
                            month: "short",
                            year: "numeric",
                          })
                        : ""}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.7rem",
                        color: "var(--text-muted)",
                        marginTop: "2px",
                      }}
                    >
                      {post.readTime}
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
