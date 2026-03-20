"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IDENTITY } from "@/lib/data";

const NAV_LINKS = [
  { href: "/",          label: "Home"     },
  { href: "/projects",  label: "Projects" },
  { href: "/blog",      label: "Blog"     },
  { href: "/resume",    label: "Resume"   },
  { href: "/cli",       label: "CLI",     mono: true },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const initials = IDENTITY.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background 0.3s ease, border-color 0.3s ease",
        background: scrolled
          ? "rgba(13,20,16,0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled
          ? "1px solid var(--border)"
          : "1px solid transparent",
      }}
    >
      <nav
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 24px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                background: "var(--green)",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "0.85rem",
                color: "var(--bg)",
                letterSpacing: "-0.02em",
              }}
            >
              {initials}
            </div>
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "0.95rem",
                color: "var(--text-bright)",
                letterSpacing: "-0.01em",
              }}
            >
              {IDENTITY.name}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div
          style={{ display: "flex", alignItems: "center", gap: "4px" }}
          className="hidden-mobile"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                data-active={active ? "true" : undefined}
                style={{
                  padding: "6px 14px",
                  borderRadius: "6px",
                  fontFamily: link.mono ? "var(--font-mono)" : "var(--font-body)",
                  fontSize: link.mono ? "0.8rem" : "0.9rem",
                  fontWeight: 500,
                  color: active ? "var(--green-bright)" : "var(--text-dim)",
                  background: active ? "var(--accent-glow)" : "transparent",
                  border: active ? "1px solid var(--border-mid)" : "1px solid transparent",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
              >
                {link.label}
                {link.mono && (
                  <span style={{ color: "var(--green-mid)", marginLeft: "2px" }}>_</span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Mobile hamburger */}
        <button
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen(!mobileOpen)}
          className="mobile-only"
          style={{
            background: "transparent",
            border: "1px solid var(--border-mid)",
            borderRadius: "6px",
            padding: "6px 10px",
            cursor: "pointer",
            color: "var(--text-mid)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.85rem",
          }}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          style={{
            background: "var(--bg-2)",
            borderBottom: "1px solid var(--border)",
            padding: "16px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                padding: "10px 14px",
                borderRadius: "6px",
                fontFamily: link.mono ? "var(--font-mono)" : "var(--font-body)",
                fontSize: "0.9rem",
                color: pathname === link.href ? "var(--green-bright)" : "var(--text-mid)",
                background: pathname === link.href ? "var(--accent-glow)" : "transparent",
                textDecoration: "none",
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

    </header>
  );
}
