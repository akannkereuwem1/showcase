"use client";
import { useState } from "react";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";
import type { ProjectTag } from "@/types";

const ALL_TAGS: { label: string; value: ProjectTag | "all" }[] = [
  { label: "All",       value: "all"       },
  { label: "Backend",   value: "backend"   },
  { label: "Mobile",    value: "mobile"    },
  { label: "Full Stack",value: "fullstack" },
  { label: "AI",        value: "ai"        },
  { label: "API",       value: "api"       },
  { label: "DevOps",    value: "devops"    },
];

const STATUS_COLORS: Record<string, string> = {
  live:        "var(--green-bright)",
  "in-progress": "#f5a623",
  archived:    "var(--text-muted)",
};

export default function ProjectsSection({ limit }: { limit?: number }) {
  const [activeTag, setActiveTag] = useState<ProjectTag | "all">("all");

  const filtered = PROJECTS.filter(
    (p) => activeTag === "all" || p.tags.includes(activeTag as ProjectTag)
  ).slice(0, limit);

  return (
    <section className="section" id="projects">
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>
        <div className="section-label">// projects</div>
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <h2 className="section-title">What I've Built</h2>
          <Link
            href="/projects"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.82rem",
              color: "var(--green-mid)",
              textDecoration: "none",
            }}
          >
            View all →
          </Link>
        </div>

        {/* Tag filters */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "40px" }}>
          {ALL_TAGS.map((t) => (
            <button
              key={t.value}
              className={`tag ${activeTag === t.value ? "active" : ""}`}
              onClick={() => setActiveTag(t.value)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Project grid */}
        {filtered.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "64px 0",
              color: "var(--text-muted)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.85rem",
            }}
          >
            No projects tagged with &ldquo;{activeTag}&rdquo; yet.
          </div>
        ) : (
          <div
            className="projects-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "20px",
            }}
          >
            {filtered.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                style={{ textDecoration: "none" }}
              >
                <article
                  className="card"
                  style={{ padding: "24px", height: "100%", cursor: "pointer" }}
                >
                  {/* Header */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: "12px",
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "1.05rem",
                        fontWeight: 700,
                        color: "var(--text-bright)",
                        fontFamily: "var(--font-display)",
                        lineHeight: 1.2,
                      }}
                    >
                      {project.title}
                    </h3>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.68rem",
                        color: STATUS_COLORS[project.status] || "var(--text-muted)",
                        marginLeft: "12px",
                        whiteSpace: "nowrap",
                        paddingTop: "2px",
                      }}
                    >
                      ● {project.status}
                    </span>
                  </div>

                  {/* Summary */}
                  <p
                    style={{
                      fontSize: "0.88rem",
                      color: "var(--text-dim)",
                      lineHeight: 1.6,
                      marginBottom: "20px",
                    }}
                  >
                    {project.summary}
                  </p>

                  {/* Tech stack */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="tag" style={{ fontSize: "0.68rem" }}>
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span
                        style={{
                          fontSize: "0.68rem",
                          color: "var(--text-muted)",
                          fontFamily: "var(--font-mono)",
                          padding: "3px 6px",
                        }}
                      >
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div style={{ display: "flex", gap: "12px", marginTop: "auto" }}>
                    {project.links.github && (
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.75rem",
                          color: "var(--green-mid)",
                        }}
                      >
                        GitHub ↗
                      </span>
                    )}
                    {project.links.live && (
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.75rem",
                          color: "var(--green-mid)",
                        }}
                      >
                        Live ↗
                      </span>
                    )}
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