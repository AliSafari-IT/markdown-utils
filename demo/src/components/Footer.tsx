export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      borderTop: "1px solid var(--border)",
      background: "var(--bg-secondary)",
      padding: "48px 0 32px",
    }}>
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <span style={{ fontSize: "1.3rem" }}>📝</span>
              <span style={{ fontWeight: 800, color: "var(--text-primary)" }}>
                markdown<span style={{ color: "var(--accent-green)" }}>-utils</span>
              </span>
            </div>
            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: 1.6, maxWidth: 260 }}>
              Typed, dependency-free helpers to parse, analyze, slug and validate markdown in Node and the browser.
            </p>
            <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
              <span className="badge badge-green">MIT</span>
              <span className="badge badge-blue">v{__APP_VERSION__}</span>
              <span className="badge badge-purple">TypeScript</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="footer-heading">Resources</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "GitHub Repository", href: "https://github.com/AliSafari-IT/markdown-utils" },
                { label: "npm Package", href: "https://www.npmjs.com/package/@asafarim/markdown-utils" },
                { label: "Report an issue", href: "https://github.com/AliSafari-IT/markdown-utils/issues" },
                { label: "envage — encrypted .env files", href: "https://alisafari-it.github.io/envage/" },
              ].map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                  style={{ fontSize: "0.875rem", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 4 }}
                >
                  {l.label} <span style={{ fontSize: "0.7rem", opacity: 0.5 }}>↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Use cases */}
          <div>
            <h4 className="footer-heading">Built for</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Static sites", note: "Slugs, titles, dates" },
                { label: "Docs portals", note: "Headings & reading time" },
                { label: "Blogs & CMSs", note: "Excerpts & metadata" },
                { label: "CI checks", note: "Validate before publish" },
              ].map((c) => (
                <div key={c.label} style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", minWidth: 110 }}>{c.label}</span>
                  <span style={{ fontSize: "0.75rem", color: "var(--accent-green)" }}>› {c.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{
          borderTop: "1px solid var(--border-subtle)",
          paddingTop: 24,
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexWrap: "wrap", gap: 16,
        }}>
          <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            © {year} <a href="https://github.com/AliSafari-IT" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-blue)" }}>Ali Safari</a>.
            {" "}MIT License. Built with ❤️ for the open-source community.
          </p>
          <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            Zero runtime dependencies · ESM + CommonJS
          </span>
        </div>
      </div>
    </footer>
  );
}
