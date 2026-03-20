import Link from "next/link";
import { IDENTITY } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: "40px 24px",
        marginTop: "auto",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
            color: "var(--text-muted)",
          }}
        >
          © {year} {IDENTITY.name}. Built with Next.js.
        </span>

        <div style={{ display: "flex", gap: "20px" }}>
          {IDENTITY.github && (
            <a
              href={IDENTITY.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-dim)", fontSize: "0.85rem", textDecoration: "none" }}
            >
              GitHub
            </a>
          )}
          {IDENTITY.linkedin && (
            <a
              href={IDENTITY.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-dim)", fontSize: "0.85rem", textDecoration: "none" }}
            >
              LinkedIn
            </a>
          )}
          <a
            href={`mailto:${IDENTITY.email}`}
            style={{ color: "var(--text-dim)", fontSize: "0.85rem", textDecoration: "none" }}
          >
            Email
          </a>
          <Link
            href="/cli"
            style={{
              color: "var(--green-mid)",
              fontSize: "0.8rem",
              fontFamily: "var(--font-mono)",
              textDecoration: "none",
            }}
          >
            /cli_
          </Link>
        </div>
      </div>
    </footer>
  );
}
