import { PROJECTS } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  return { title: project?.title ?? "Project" };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div style={{ paddingTop: "80px", minHeight: "100vh" }}>
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "64px 24px" }}>
        <Link href="/projects" style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--green-mid)", textDecoration: "none", display: "inline-block", marginBottom: "32px" }}>
          ← back to projects
        </Link>

        {/* Header */}
        <div style={{ marginBottom: "48px" }}>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
            {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: project.status === "live" ? "var(--green-bright)" : "var(--text-muted)", padding: "3px 10px" }}>● {project.status}</span>
          </div>
          <h1 style={{ fontSize: "clamp(1.8rem,5vw,3rem)", fontWeight: 800, fontFamily: "var(--font-display)", color: "var(--text-bright)", lineHeight: 1.1, marginBottom: "16px" }}>{project.title}</h1>
          <p style={{ fontSize: "1.05rem", color: "var(--text-dim)", lineHeight: 1.65 }}>{project.summary}</p>
        </div>

        {/* Links */}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "48px" }}>
          {project.links.github && <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ fontSize: "0.85rem", padding: "8px 18px" }}>GitHub ↗</a>}
          {project.links.live && <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: "0.85rem", padding: "8px 18px" }}>Live Demo ↗</a>}
          {project.links.apk && <a href={project.links.apk} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ fontSize: "0.85rem", padding: "8px 18px" }}>Download APK ↓</a>}
        </div>

        {/* Case study sections */}
        {[
          { label: "The Problem", content: project.problem },
          { label: "My Approach", content: project.approach },
          { label: "Challenges & Solutions", content: project.challenges },
          ...(project.results ? [{ label: "Results & Impact", content: project.results }] : []),
          ...(project.architectureNote ? [{ label: "Architecture Overview", content: project.architectureNote }] : []),
        ].map(({ label, content }) => (
          <div key={label} style={{ marginBottom: "36px" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "var(--green-bright)", marginBottom: "10px" }}>{label}</h2>
            <p style={{ fontSize: "0.95rem", color: "var(--text-mid)", lineHeight: 1.75 }}>{content}</p>
          </div>
        ))}

        {/* Tech stack */}
        <div style={{ marginBottom: "36px" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "var(--green-bright)", marginBottom: "12px" }}>Tech Stack</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {project.techStack.map(t => <span key={t} className="tag">{t}</span>)}
          </div>
        </div>

        {/* API endpoints */}
        {project.apiEndpoints && project.apiEndpoints.length > 0 && (
          <div style={{ marginBottom: "36px" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "var(--green-bright)", marginBottom: "16px" }}>API Showcase</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {project.apiEndpoints.map((ep, i) => (
                <div key={i} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "6px", padding: "16px" }}>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "6px" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", fontWeight: 600, color: ep.method === "GET" ? "var(--green-bright)" : ep.method === "POST" ? "#f5a623" : "#e57373", background: "var(--bg-2)", padding: "2px 8px", borderRadius: "4px" }}>{ep.method}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "var(--text-mid)" }}>{ep.path}</span>
                    {ep.authRequired && <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-muted)", border: "1px solid var(--border-mid)", padding: "1px 6px", borderRadius: "3px" }}>auth</span>}
                  </div>
                  <p style={{ fontSize: "0.83rem", color: "var(--text-dim)" }}>{ep.description}</p>
                  {ep.sampleResponse && (
                    <pre style={{ marginTop: "8px", background: "var(--bg-2)", padding: "10px", borderRadius: "4px", fontSize: "0.78rem", color: "var(--green-glow)", overflow: "auto", fontFamily: "var(--font-mono)" }}>{ep.sampleResponse}</pre>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Deployment */}
        {project.deployment && (
          <div style={{ marginBottom: "36px" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "var(--green-bright)", marginBottom: "12px" }}>Deployment</h2>
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "6px", padding: "16px", display: "flex", gap: "24px", flexWrap: "wrap" }}>
              <div><span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)" }}>Platform</span><p style={{ fontSize: "0.88rem", color: "var(--text-mid)", marginTop: "2px" }}>{project.deployment.platform}</p></div>
              {project.deployment.dockerized !== undefined && <div><span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)" }}>Docker</span><p style={{ fontSize: "0.88rem", color: "var(--text-mid)", marginTop: "2px" }}>{project.deployment.dockerized ? "Yes" : "No"}</p></div>}
              {project.deployment.cicd && <div><span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)" }}>CI/CD</span><p style={{ fontSize: "0.88rem", color: "var(--text-mid)", marginTop: "2px" }}>{project.deployment.cicd}</p></div>}
            </div>
          </div>
        )}

        {/* AI block */}
        {project.ai?.hasAI && (
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border-mid)", borderRadius: "8px", padding: "20px", marginBottom: "36px" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--green-mid)", marginBottom: "12px", textTransform: "uppercase", letterSpacing: "0.12em" }}>// AI Component</div>
            {project.ai.model && <p style={{ fontSize: "0.88rem", color: "var(--text-mid)", marginBottom: "4px" }}><strong>Model:</strong> {project.ai.model}</p>}
            {project.ai.approach && <p style={{ fontSize: "0.88rem", color: "var(--text-mid)", marginBottom: "4px" }}><strong>Approach:</strong> {project.ai.approach}</p>}
            {project.ai.limitations && <p style={{ fontSize: "0.88rem", color: "var(--text-dim)" }}><strong>Limitations:</strong> {project.ai.limitations}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
