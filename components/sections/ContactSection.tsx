import { IDENTITY } from "@/lib/data";
import ContactForm from "@/components/sections/ContactForm";

const LINKS = [
  {
    label: "Email",
    value: IDENTITY.email,
    href: `mailto:${IDENTITY.email}`,
    mono: true,
    desc: "Best for project inquiries and collaborations.",
  },
  {
    label: "GitHub",
    value: IDENTITY.github.replace("https://", ""),
    href: IDENTITY.github,
    mono: true,
    desc: "Browse my code, contributions, and open source work.",
    external: true,
  },
  {
    label: "LinkedIn",
    value: IDENTITY.linkedin.replace("https://", ""),
    href: IDENTITY.linkedin,
    mono: true,
    desc: "Professional background and experience.",
    external: true,
  },
];

export default function ContactSection() {
  return (
    <section className="section" id="contact">
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>
        <div className="section-label">// contact</div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "48px",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Left — headline */}
          <div>
            <h2 className="section-title" style={{ marginBottom: "20px" }}>
              Let&apos;s Build{" "}
              <span style={{ color: "var(--green-bright)" }}>Something</span>
            </h2>
            <p
              style={{
                color: "var(--text-dim)",
                fontSize: "0.95rem",
                lineHeight: 1.7,
                marginBottom: "32px",
                maxWidth: "380px",
              }}
            >
              {/* TODO: Personalise this message */}
              I&apos;m open to engineering roles, freelance projects, and
              technical collaborations. If you have something worth building,
              reach out.
            </p>

            <a
              href={`mailto:${IDENTITY.email}`}
              className="btn-primary"
              style={{ display: "inline-flex" }}
            >
              Send me an email →
            </a>
          </div>

          {/* Right — links */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                style={{ textDecoration: "none" }}
              >
                <div
                  className="card"
                  style={{
                    padding: "18px 20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.72rem",
                        color: "var(--green-mid)",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                      }}
                    >
                      {link.label}
                    </span>
                    <span
                      style={{
                        color: "var(--text-muted)",
                        fontSize: "0.8rem",
                      }}
                    >
                      ↗
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.82rem",
                      color: "var(--text-bright)",
                      wordBreak: "break-all",
                    }}
                  >
                    {link.value}
                  </div>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      marginTop: "2px",
                    }}
                  >
                    {link.desc}
                  </div>
                </div>
              </a>
            ))}

            {/* Optional WhatsApp */}
            {IDENTITY.whatsapp && (
              <a
                href={IDENTITY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
              >
                <div className="card" style={{ padding: "18px 20px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.72rem",
                        color: "var(--green-mid)",
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                      }}
                    >
                      WhatsApp
                    </span>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>↗</span>
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.82rem",
                      color: "var(--text-bright)",
                      marginTop: "4px",
                    }}
                  >
                    Message on WhatsApp
                  </div>
                </div>
              </a>
            )}
          </div>

          {/* Right — contact form */}
          <div>
            <h3
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.78rem",
                color: "var(--green-mid)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "20px",
              }}
            >
              Send a message
            </h3>
            <ContactForm />
          </div>
        </div>
      </div>

    </section>
  );
}
