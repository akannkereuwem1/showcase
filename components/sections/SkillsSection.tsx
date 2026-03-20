import { SKILLS } from "@/lib/data";

const LEVEL_COLORS: Record<string, string> = {
  core:       "var(--green-bright)",
  proficient: "var(--green-mid)",
  exploring:  "var(--text-muted)",
};

export default function SkillsSection() {
  return (
    <section className="section" id="skills">
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>
        <div className="section-label">// skills</div>
        <h2 className="section-title" style={{ marginBottom: "48px" }}>
          Technical Toolkit
        </h2>

        <div
          className="skills-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "24px",
          }}
        >
          {SKILLS.map((category) => (
            <div key={category.label}>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  color: "var(--green-mid)",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  marginBottom: "14px",
                  paddingBottom: "8px",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                {category.label}
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "8px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.88rem",
                        color: "var(--text-mid)",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      {skill.name}
                    </span>
                    {skill.level && (
                      <span
                        style={{
                          width: "6px",
                          height: "6px",
                          borderRadius: "50%",
                          background: LEVEL_COLORS[skill.level] || "var(--text-muted)",
                          flexShrink: 0,
                          boxShadow: skill.level === "core"
                            ? "0 0 6px var(--green-bright)"
                            : "none",
                        }}
                        title={skill.level}
                      />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "40px",
            paddingTop: "24px",
            borderTop: "1px solid var(--border)",
          }}
        >
          {Object.entries(LEVEL_COLORS).map(([level, color]) => (
            <div
              key={level}
              style={{ display: "flex", alignItems: "center", gap: "6px" }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: color,
                  display: "inline-block",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  color: "var(--text-muted)",
                  textTransform: "capitalize",
                }}
              >
                {level}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
