import { ABOUT, IDENTITY, NOW, PRINCIPLES } from "@/lib/data";

export default function AboutSection() {
  return (
    <section className="section" id="about">
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>
        <div className="section-label">// about</div>
        <h2 className="section-title" style={{ marginBottom: "48px" }}>
          The Engineer Behind the Code
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "48px",
          }}
          className="about-grid"
        >
          {/* Bio + Now */}
          <div>
            <p
              style={{
                fontSize: "1rem",
                color: "var(--text-mid)",
                lineHeight: 1.75,
                marginBottom: "32px",
                whiteSpace: "pre-line",
              }}
            >
              {ABOUT.bio.trim()}
            </p>

            {/* Now section */}
            <div
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                padding: "20px 24px",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  color: "var(--green-mid)",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  marginBottom: "16px",
                }}
              >
                // now — {NOW.lastUpdated}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--text-muted)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    Building:
                  </span>
                  <p style={{ fontSize: "0.88rem", color: "var(--text-mid)", marginTop: "2px" }}>
                    {NOW.building}
                  </p>
                </div>
                <div>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--text-muted)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    Learning:
                  </span>
                  <p style={{ fontSize: "0.88rem", color: "var(--text-mid)", marginTop: "2px" }}>
                    {NOW.learning}
                  </p>
                </div>
                {NOW.reading && (
                  <div>
                    <span
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      Reading:
                    </span>
                    <p style={{ fontSize: "0.88rem", color: "var(--text-mid)", marginTop: "2px" }}>
                      {NOW.reading}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Principles */}
          <div>
            {PRINCIPLES.length > 0 && (
              <>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    color: "var(--green-mid)",
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    marginBottom: "20px",
                  }}
                >
                  Engineering Principles
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {PRINCIPLES.map((p, i) => (
                    <div
                      key={i}
                      style={{
                        borderLeft: "2px solid var(--green-dim)",
                        paddingLeft: "16px",
                      }}
                    >
                      <h4
                        style={{
                          fontSize: "0.92rem",
                          fontWeight: 700,
                          color: "var(--text-bright)",
                          fontFamily: "var(--font-display)",
                          marginBottom: "4px",
                        }}
                      >
                        {p.title}
                      </h4>
                      <p style={{ fontSize: "0.85rem", color: "var(--text-dim)", lineHeight: 1.6 }}>
                        {p.body}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Contact */}
            <div
              style={{
                marginTop: "40px",
                padding: "20px",
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  color: "var(--green-mid)",
                  marginBottom: "12px",
                }}
              >
                // contact
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <a
                  href={`mailto:${IDENTITY.email}`}
                  style={{
                    fontSize: "0.88rem",
                    color: "var(--text-mid)",
                    textDecoration: "none",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  ✉ {IDENTITY.email}
                </a>
                {IDENTITY.github && (
                  <a
                    href={IDENTITY.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: "0.88rem",
                      color: "var(--text-mid)",
                      textDecoration: "none",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    ⌥ GitHub ↗
                  </a>
                )}
                {IDENTITY.linkedin && (
                  <a
                    href={IDENTITY.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: "0.88rem",
                      color: "var(--text-mid)",
                      textDecoration: "none",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    ⌖ LinkedIn ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
