import fs from "fs";
import path from "path";
import { RESUME_VARIANTS } from "@/lib/data";
import type { Metadata } from "next";
import DownloadButton from "./DownloadButton";

export const metadata: Metadata = { title: "Resume" };

export default async function ResumePage() {
  const variants = RESUME_VARIANTS.map((v) => ({
    ...v,
    available: fs.existsSync(path.join(process.cwd(), "public", "resumes", v.filename)),
  }));
  return (
    <div style={{ paddingTop: "80px", minHeight: "100vh" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "64px 24px" }}>
        <div className="section-label">// resume</div>
        <h1 className="section-title" style={{ marginBottom: "12px" }}>Download My Resume</h1>
        <p style={{ color: "var(--text-dim)", fontSize: "0.95rem", marginBottom: "56px", maxWidth: "500px", lineHeight: 1.65 }}>
          I maintain four tailored variants depending on the role. Pick the one most relevant to your context.
        </p>

        <div className="resume-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
          {variants.map((variant) => (
            <div key={variant.id} className="card" style={{ padding: "28px 24px", display: "flex", flexDirection: "column", gap: "0" }}>
              {/* Icon + accent line */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                <div style={{
                  width: "40px", height: "40px", borderRadius: "8px",
                  background: `${variant.color}18`,
                  border: `1px solid ${variant.color}40`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "1.2rem",
                }}>
                  {variant.icon}
                </div>
                <div style={{ width: "3px", height: "32px", background: variant.color, borderRadius: "2px", opacity: 0.7 }} />
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--text-bright)", lineHeight: 1.2 }}>
                  {variant.title}
                </h2>
              </div>

              <p style={{ fontSize: "0.85rem", color: "var(--text-dim)", lineHeight: 1.6, marginBottom: "16px", flex: 1 }}>
                {variant.description}
              </p>

              {/* Focus tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
                {variant.focus.map((f) => (
                  <span key={f} style={{
                    fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)",
                    border: "1px solid var(--border)", padding: "2px 8px", borderRadius: "3px",
                  }}>{f}</span>
                ))}
              </div>

              <DownloadButton href={`/resumes/${variant.filename}`} color={variant.color} available={variant.available} />
            </div>
          ))}
        </div>

        {/* Notice */}
        <div style={{
          marginTop: "48px", padding: "16px 20px",
          background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "6px",
          fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-muted)",
          display: "flex", alignItems: "center", gap: "10px",
        }}>
          <span style={{ color: "var(--green-mid)" }}>ℹ</span>
          {/* TODO: Update this notice when you've added your actual PDFs */}
          Place your PDF files in <code style={{ color: "var(--green-glow)", background: "var(--bg-2)", padding: "1px 6px", borderRadius: "3px" }}>/public/resumes/</code> matching the filenames above.
        </div>
      </div>

    </div>
  );
}
