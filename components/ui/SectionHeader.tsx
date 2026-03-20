import React from "react";

interface SectionHeaderProps {
  label: string;
  title: React.ReactNode;
  subtitle?: string;
  action?: { href: string; label: string };
  style?: React.CSSProperties;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  action,
  style,
}: SectionHeaderProps) {
  return (
    <div style={{ marginBottom: "40px", ...style }}>
      <div className="section-label">{label}</div>
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <h2 className="section-title">{title}</h2>
        {action && (
          <a
            href={action.href}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.82rem",
              color: "var(--green-mid)",
              textDecoration: "none",
            }}
          >
            {action.label} →
          </a>
        )}
      </div>
      {subtitle && (
        <p
          style={{
            color: "var(--text-dim)",
            fontSize: "0.95rem",
            marginTop: "12px",
            maxWidth: "540px",
            lineHeight: 1.6,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
