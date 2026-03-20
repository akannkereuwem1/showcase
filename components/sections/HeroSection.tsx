"use client";
import Link from "next/link";
import { IDENTITY, NOW } from "@/lib/data";

export default function HeroSection() {
  return (
    <section
      className="grid-bg"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        paddingTop: "80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Radial glow */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(61,122,82,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto", width: "100%" }}>
        {/* Status badge */}
        {(IDENTITY as any).availableForWork !== false && (
          <div
            className="animate-fade-up"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "5px 14px",
              background: "var(--bg-card)",
              border: "1px solid var(--border-mid)",
              borderRadius: "100px",
              marginBottom: "32px",
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              color: "var(--text-dim)",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                background: "var(--green-bright)",
                borderRadius: "50%",
                display: "inline-block",
                boxShadow: "0 0 8px var(--green-bright)",
                animation: "pulse 2s ease infinite",
              }}
            />
            Available for work
          </div>
        )}

        {/* Headline */}
        <h1
          className="animate-fade-up delay-100"
          style={{
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            marginBottom: "24px",
            maxWidth: "800px",
          }}
        >
          {IDENTITY.name}
          <span
            style={{
              display: "block",
              color: "var(--green-bright)",
            }}
            className="text-glow"
          >
            {IDENTITY.role}
          </span>
        </h1>

        {/* Tagline */}
        <p
          className="animate-fade-up delay-200"
          style={{
            fontSize: "1.15rem",
            color: "var(--text-dim)",
            maxWidth: "520px",
            lineHeight: 1.65,
            marginBottom: "40px",
          }}
        >
          {IDENTITY.tagline}
        </p>

        {/* CTAs */}
        <div
          className="animate-fade-up delay-300"
          className="hero-ctas"
          style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "64px" }}
        >
          <Link href="/projects" className="btn-primary">
            View Projects →
          </Link>
          <a href={`mailto:${IDENTITY.email}`} className="btn-outline">
            Get in Touch
          </a>
          <Link href="/resume" className="btn-outline">
            Resume ↓
          </Link>
        </div>

        {/* Now strip */}
        <div
          className="animate-fade-up delay-400"
          className="hero-now"
          style={{
            display: "flex",
            gap: "32px",
            flexWrap: "wrap",
            padding: "20px 0",
            borderTop: "1px solid var(--border)",
          }}
        >
          <div>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                display: "block",
                marginBottom: "4px",
              }}
            >
              Currently building
            </span>
            <span style={{ fontSize: "0.9rem", color: "var(--text-mid)" }}>
              {NOW.building}
            </span>
          </div>
          <div>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                display: "block",
                marginBottom: "4px",
              }}
            >
              Currently learning
            </span>
            <span style={{ fontSize: "0.9rem", color: "var(--text-mid)" }}>
              {NOW.learning}
            </span>
          </div>
        </div>
      </div>

    </section>
  );
}
