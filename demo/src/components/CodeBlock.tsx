import { useState } from "react";

const COMMAND_PREFIXES = ["npx", "pnpm", "npm", "yarn"];

export default function CodeBlock({ code, lang }: { code: string; lang: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* Clipboard can be blocked; the code stays selectable. */ }
  };

  return (
    <div className="code-block">
      <div className="code-block-bar">
        <span>{lang === "bash" ? "terminal" : lang}</span>
        <button onClick={copy} style={{ color: copied ? "var(--accent-green)" : "var(--text-muted)" }}>
          {copied ? "✔ copied" : "copy"}
        </button>
      </div>
      <pre>
        {lang === "bash" ? (
          code.split("\n").map((line, i) => (
            <span key={i} style={{ display: "block" }}>
              {line.startsWith("#") ? (
                <span style={{ color: "var(--terminal-comment)" }}>{line}</span>
              ) : COMMAND_PREFIXES.some((p) => line.startsWith(p)) ? (
                <>
                  <span style={{ color: "var(--terminal-prompt)" }}>$ </span>
                  <span>{line}</span>
                </>
              ) : (
                <span style={{ color: "var(--text-secondary)" }}>{line}</span>
              )}
            </span>
          ))
        ) : (
          code.split("\n").map((line, i) => (
            <span key={i} style={{ display: "block", color: line.trimStart().startsWith("//") ? "var(--terminal-comment)" : undefined }}>
              {line || " "}
            </span>
          ))
        )}
      </pre>
    </div>
  );
}
