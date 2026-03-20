import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--green-mid)", marginBottom: "16px", letterSpacing: "0.12em" }}>// 404</div>
        <h1 style={{ fontSize: "clamp(2rem,6vw,4rem)", fontWeight: 800, fontFamily: "var(--font-display)", color: "var(--text-bright)", lineHeight: 1, marginBottom: "16px" }}>
          Page Not Found
        </h1>
        <p style={{ color: "var(--text-dim)", marginBottom: "32px", fontFamily: "var(--font-mono)", fontSize: "0.85rem" }}>
          This route doesn&apos;t exist. Maybe the URL is wrong.
        </p>
        <Link href="/" className="btn-primary">← Go Home</Link>
      </div>
    </div>
  );
}
