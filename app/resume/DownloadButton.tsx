"use client";

interface DownloadButtonProps {
  href: string;
  color: string;
  available: boolean;
}

export default function DownloadButton({ href, color, available }: DownloadButtonProps) {
  if (!available) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        <button
          disabled
          style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
            padding: "10px", borderRadius: "6px",
            background: `${color}08`,
            border: `1px solid ${color}20`,
            color: "var(--text-muted)",
            fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.85rem",
            cursor: "not-allowed", opacity: 0.45, width: "100%",
          }}
        >
          ↓ Download PDF
        </button>
        <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", textAlign: "center", fontFamily: "var(--font-mono)" }}>
          Not yet available
        </span>
      </div>
    );
  }

  return (
    <a
      href={href}
      download
      style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
        padding: "10px", borderRadius: "6px",
        background: `${color}18`,
        border: `1px solid ${color}40`,
        color: color,
        fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.85rem",
        textDecoration: "none", transition: "all 0.2s ease",
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = `${color}28`; }}
      onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = `${color}18`; }}
    >
      ↓ Download PDF
    </a>
  );
}
