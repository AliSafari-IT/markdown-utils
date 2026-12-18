const REPO = "https://github.com/AliSafari-IT/markdown-utils";

const items = [
  { issue: 1, title: "Front matter–aware parsing", status: "Next", description: "Parse front matter into typed data, and make every content helper skip it so excerpts and word counts stay accurate.", points: ["parseFrontmatter<T>(md) → { data, body }", "Helpers ignore the --- block", "Lists, numbers and booleans"] },
  { issue: 2, title: "Table of contents builder", status: "Planned", description: "Generate a nested table of contents from your headings, with unique anchors and depth limits.", points: ["buildToc(md, { minLevel, maxLevel })", "Unique anchors for repeated headings", "Markdown and HTML output"] },
  { issue: 3, title: "Precise link & image extraction", status: "Planned", description: "Return exactly the links a document contains and tell internal, external and anchor links apart.", points: ["Images no longer counted as links", "Reference-style links and autolinks", "#anchor checks against headings"] },
  { issue: 4, title: "Safer, richer HTML rendering", status: "Planned", description: "Make markdownToHtml safe for user content and closer to GitHub-flavored markdown.", points: ["Escaped raw HTML by default", "Blocked javascript: URLs", "Tables, task lists, strikethrough"] },
  { issue: 5, title: "MDX & content collections", status: "Planned", description: "Index a whole folder of posts in one call, including .mdx files, ready for static site generators.", points: [".mdx and .markdown support", "Path-aware slugs and titles", "buildContentIndex(files)"] },
  { issue: 6, title: "CLI for CI checks", status: "Planned", description: "Validate and index markdown from the command line, with exit codes your CI pipeline understands.", points: ["npx markdown-utils validate \"docs/**/*.md\"", "stats and index commands with --json", "GitHub Actions example"] },
];

export default function Roadmap() {
  return <section className="section" id="roadmap" aria-labelledby="roadmap-title">
    <div className="container">
      <span className="section-label">What’s next</span>
      <h1 className="section-title" id="roadmap-title">markdown-utils Roadmap</h1>
      <p className="section-subtitle">v1.5.0 — Content Pipeline. Front matter, tables of contents, precise links, safer HTML, content collections and a CLI, delivered incrementally.</p>
      <p style={{ marginBottom: 32 }}><a href={`${REPO}/milestone/1`} target="_blank" rel="noopener noreferrer">Follow the milestone on GitHub ↗</a></p>
      <div className="roadmap-grid">
        {items.map(item => <article className="card" key={item.issue} style={{ padding: 28 }}>
          <span className={`badge ${item.status === "Next" ? "badge-green" : "badge-blue"}`}>{item.status}</span>
          <span className="roadmap-num">{String(item.issue).padStart(2, "0")} / 06</span>
          <h2 style={{ fontSize: "1.25rem", margin: "18px 0 12px" }}>{item.title}</h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: 20 }}>{item.description}</p>
          <ul style={{ paddingLeft: 20, color: "var(--text-secondary)", marginBottom: 24 }}>{item.points.map(point => <li key={point}>{point}</li>)}</ul>
          <a href={`${REPO}/issues/${item.issue}`} target="_blank" rel="noopener noreferrer">Issue #{item.issue} ↗</a>
        </article>)}
      </div>
      <p style={{ marginTop: 28, color: "var(--text-muted)" }}>Planned features are proposals; scope and timing may change. GitHub tracks the latest progress.</p>
    </div>
  </section>;
}
