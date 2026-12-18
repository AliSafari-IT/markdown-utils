import { useState } from "react";
import HeroWorkflow from "./HeroWorkflow.tsx";

const FEATURES = [
  { icon: "📝", text: "Content parsing" },
  { icon: "⏱️", text: "Reading time" },
  { icon: "🔗", text: "Slugs & paths" },
  { icon: "📅", text: "Date extraction" },
  { icon: "✅", text: "Validation" },
  { icon: "⚡", text: "Zero dependencies" },
];

const INSTALL = "pnpm add @asafarim/markdown-utils";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* Clipboard can be blocked; the command stays visible. */ }
  };

  return (
    <section className="hero" style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(63,185,80,0.07) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(88,166,255,0.05) 0%, transparent 50%)",
      }} />

      <div className="hero-layout">
        <div className="hero-copy">
          <h1 style={{ marginBottom: 24, lineHeight: 1.1 }}>
            Turn raw{" "}
            <span style={{
              background: "linear-gradient(135deg, var(--accent-green), var(--accent-blue))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              markdown
            </span>
            <br />into publish-ready data
          </h1>

          <p style={{
            fontSize: "1.2rem",
            color: "var(--text-secondary)",
            maxWidth: 560,
            margin: "0 auto",
            lineHeight: 1.7,
          }}>
            <strong style={{ color: "var(--text-primary)" }}>markdown-utils</strong> pulls titles, headings, links,{" "}
            <code style={{ background: "var(--bg-tertiary)", padding: "2px 6px", borderRadius: 4, color: "var(--accent-orange)" }}>slugs</code>{" "}
            and dates out of your{" "}
            <code style={{ background: "var(--bg-tertiary)", padding: "2px 6px", borderRadius: 4, color: "var(--accent-orange)" }}>.md</code>{" "}
            files and checks them before they ship. Typed, tree-shakable and dependency-free.
          </p>
        </div>

        <HeroWorkflow />

        <div className="hero-actions">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginBottom: 24 }}>
            <a href="#getting-started" className="btn btn-primary" style={{ fontSize: "1rem", padding: "12px 24px" }}>
              Get Started →
            </a>
            <a href="#playground" className="btn btn-secondary" style={{ fontSize: "1rem", padding: "12px 24px" }}>
              Try the playground
            </a>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <button
              onClick={copy}
              className="code-pill"
              title="Click to copy"
              style={{ fontSize: "clamp(0.75rem, 3.5vw, 0.95rem)", padding: "10px 12px", gap: 8 }}
            >
              <span style={{ color: "var(--accent-purple)" }}>$</span>
              <span>{INSTALL}</span>
              <span style={{ marginLeft: 4, fontSize: "0.85rem", color: "var(--text-muted)" }}>
                {copied ? "✔ copied!" : "⎘"}
              </span>
            </button>
          </div>
        </div>

        <div className="hero-features">
          {FEATURES.map((f) => (
            <div key={f.text} style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "6px 14px",
              background: "var(--bg-secondary)",
              border: "1px solid var(--border)",
              borderRadius: 100,
              fontSize: "0.85rem",
              color: "var(--text-secondary)",
            }}>
              <span>{f.icon}</span>
              <span>{f.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
        color: "var(--text-muted)", fontSize: "0.75rem",
        animation: "fadeIn 1s ease 1s both",
      }}>
        <span>scroll</span>
        <span style={{ animation: "blink 2s infinite" }}>↓</span>
      </div>
    </section>
  );
}
