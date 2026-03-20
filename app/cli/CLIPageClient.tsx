"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { IDENTITY, ABOUT, PROJECTS, SKILLS, NOW, RESUME_VARIANTS } from "@/lib/data";

type Line = { type: "input" | "output" | "error" | "system"; text: string };

const HELP_TEXT = `
Available commands:

  about          — Who I am and what I do
  projects       — List all projects
  project <slug> — View a specific project
  skills         — Technical skill set
  resume         — Download resume variants
  now            — What I'm currently working on
  contact        — How to reach me
  clear          — Clear the terminal
  help           — Show this help menu

  Type any command to get started.
`.trim();

const COMMANDS: Record<string, (args: string[]) => string> = {
  help: () => HELP_TEXT,
  about: () => `
${IDENTITY.name} — ${IDENTITY.role}
${"─".repeat(44)}
${ABOUT.bio?.trim() ?? "TODO: Add your bio to lib/data.ts"}

Location : ${IDENTITY.location}
Email    : ${IDENTITY.email}
GitHub   : ${IDENTITY.github}
LinkedIn : ${IDENTITY.linkedin}
  `.trim(),
  projects: () => {
    if (PROJECTS.length === 0) return "// No projects configured yet. Add them in lib/data.ts";
    return PROJECTS.map((p, i) =>
      `[${i + 1}] ${p.title.padEnd(28)} [${p.tags.join(", ")}]  ${p.status}\n    ${p.summary}`
    ).join("\n\n");
  },
  project: (args) => {
    if (!args[0]) return "Usage: project <slug>\nRun 'projects' to see available slugs.";
    const p = PROJECTS.find((x) => x.slug === args[0] || x.id === args[0]);
    if (!p) return `Project "${args[0]}" not found. Run 'projects' to list all.`;
    return `
${p.title}
${"─".repeat(p.title.length)}
Status   : ${p.status}
Tags     : ${p.tags.join(", ")}
Stack    : ${p.techStack.join(", ")}

PROBLEM
${p.problem}

APPROACH
${p.approach}

${p.results ? `RESULTS\n${p.results}\n` : ""}
${p.links.github ? `GitHub : ${p.links.github}` : ""}
${p.links.live   ? `Live   : ${p.links.live}`   : ""}
    `.trim();
  },
  skills: () => {
    return SKILLS.map(cat =>
      `${cat.label.toUpperCase()}\n  ${cat.skills.map(s => `${s.name}${s.context ? ` (${s.context})` : ""}`).join("  ·  ")}`
    ).join("\n\n");
  },
  now: () => `
Currently Building : ${NOW.building}
Currently Learning : ${NOW.learning}
${NOW.reading ? `Currently Reading  : ${NOW.reading}` : ""}
Last Updated       : ${NOW.lastUpdated}
  `.trim(),
  resume: () => {
    return `Resume variants available at /resume:\n\n` +
      RESUME_VARIANTS.map(r => `  ${r.icon}  ${r.title.padEnd(24)} — ${r.description}`).join("\n");
  },
  contact: () => `
Email    : ${IDENTITY.email}
GitHub   : ${IDENTITY.github}
LinkedIn : ${IDENTITY.linkedin}
${IDENTITY.whatsapp ? `WhatsApp : ${IDENTITY.whatsapp}` : ""}
  `.trim(),
  clear: () => "__CLEAR__",
};

const BOOT_LINES: Line[] = [
  { type: "system", text: `portfolio.sh v1.0 — ${IDENTITY.name}` },
  { type: "system", text: `Type 'help' to see available commands.` },
  { type: "system", text: "" },
];

export default function CLIPage() {
  const [lines, setLines] = useState<Line[]>(BOOT_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [lines]);
  useEffect(() => { inputRef.current?.focus(); }, []);

  const runCommand = useCallback((raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const [cmd, ...args] = trimmed.split(" ");
    const handler = COMMANDS[cmd.toLowerCase()];

    setHistory(prev => [trimmed, ...prev.slice(0, 49)]);
    setHistoryIndex(-1);

    const inputLine: Line = { type: "input", text: `❯ ${trimmed}` };

    if (!handler) {
      setLines(prev => [...prev, inputLine, { type: "error", text: `Command not found: "${cmd}". Type 'help' for a list.` }, { type: "system", text: "" }]);
      return;
    }

    const result = handler(args);

    if (result === "__CLEAR__") {
      setLines(BOOT_LINES);
      return;
    }

    const outputLines: Line[] = result.split("\n").map(text => ({ type: "output" as const, text }));
    setLines(prev => [...prev, inputLine, ...outputLines, { type: "system", text: "" }]);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setInput(history[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(historyIndex - 1, -1);
      setHistoryIndex(next);
      setInput(next === -1 ? "" : history[next]);
    }
  };

  const lineColor: Record<Line["type"], string> = {
    input:  "var(--text-bright)",
    output: "var(--text-mid)",
    error:  "#e57373",
    system: "var(--green-mid)",
  };

  return (
    <div style={{ paddingTop: "80px", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "40px 24px", width: "100%", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
          <div className="section-label" style={{ margin: 0 }}>// interactive terminal</div>
        </div>

        {/* Terminal window */}
        <div
          className="cli-screen"
          style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: "520px" }}
          onClick={() => inputRef.current?.focus()}
        >
          {/* Title bar */}
          <div style={{
            padding: "10px 16px", borderBottom: "1px solid var(--border-mid)",
            display: "flex", alignItems: "center", gap: "8px",
          }}>
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#e57373", display: "inline-block" }} />
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#f5a623", display: "inline-block" }} />
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--green-bright)", display: "inline-block" }} />
            <span style={{ marginLeft: "8px", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)" }}>
              portfolio — bash
            </span>
          </div>

          {/* Output */}
          <div
            className="cli-output"
            style={{ flex: 1, padding: "20px", overflowY: "auto", maxHeight: "520px" }}
          >
            {lines.map((line, i) => (
              <div key={i} style={{
                fontFamily: "var(--font-mono)", fontSize: "0.82rem",
                color: lineColor[line.type], lineHeight: 1.55,
                whiteSpace: "pre-wrap", wordBreak: "break-word",
                minHeight: line.text === "" ? "1em" : "auto",
              }}>
                {line.text}
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input row */}
          <div style={{
            padding: "12px 20px", borderTop: "1px solid var(--border)",
            display: "flex", alignItems: "center", gap: "8px",
          }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.82rem", color: "var(--green-bright)", flexShrink: 0 }}>❯</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
              style={{
                flex: 1, background: "transparent", border: "none", outline: "none",
                fontFamily: "var(--font-mono)", fontSize: "0.82rem",
                color: "var(--text-bright)", caretColor: "var(--green-bright)",
              }}
              placeholder="type a command..."
            />
            <span className="cli-cursor" />
          </div>
        </div>

        <p style={{ marginTop: "12px", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)" }}>
          Tip: use ↑ ↓ arrow keys to cycle command history.
        </p>
      </div>

    </div>
  );
}
