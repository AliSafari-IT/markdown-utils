const GROUPS = [
  {
    name: "Content",
    badge: "badge-green",
    description: "Read structure and stats from a markdown string.",
    fns: [
      ["getFirstHeading(md)", "First heading text"],
      ["getAllHeadings(md, maxLevel = 6)", "Headings with level and anchor"],
      ["getFirstParagraph(md)", "First body paragraph"],
      ["extractLinks(md)", "[{ text, url }]"],
      ["extractImages(md)", "[{ alt, src, title? }]"],
      ["extractCodeBlocks(md)", "[{ language, content }]"],
      ["stripMarkdown(md)", "Plain text"],
      ["getWordCount(md)", "Words, formatting ignored"],
      ["getReadingTime(md, wpm = 200)", "Minutes, rounded up"],
      ["markdownToHtml(md)", "Lightweight HTML string"],
    ],
  },
  {
    name: "Paths",
    badge: "badge-blue",
    description: "Turn files and folders into URLs and ordering.",
    fns: [
      ["filenameToSlug(name)", "URL-safe slug"],
      ["filenameToTitle(name)", "Readable title, date removed"],
      ["extractDateFromPath(path)", "Date | null"],
      ["sortPathsByDate(paths, order?)", "Newest or oldest first"],
      ["groupPathsByDirectory(paths)", "Record<dir, paths[]>"],
      ["getRelativePath(path, base)", "Path below a base folder"],
      ["getDirectoryPath(path)", "Folder part of a path"],
      ["getFileNameWithoutExtension(path)", "Name without .md"],
      ["isMarkdownFile(path)", "true for .md files"],
      ["normalizePath(path)", "Forward slashes, no duplicates"],
      ["getGitHash(name)", "Trailing _<hash> of a name, or \"-\""],
    ],
  },
  {
    name: "Dates",
    badge: "badge-purple",
    description: "Find and present dates written in content.",
    fns: [
      ["getCreationDate(md)", "From Date: / Created: lines"],
      ["getUpdateDate(md)", "From Updated: / Modified: lines"],
      ["getUpdatedTimeFromContent(md)", "Date | null"],
      ["getUpdatedTimeFromPath(path)", "Date | null"],
      ["getMostRecentDate(created?, updated?)", "The later of the two"],
      ["formatDate(date, options?)", "Intl formatted string"],
      ["getTimeAgo(date)", "\"3 days ago\""],
    ],
  },
  {
    name: "Validation",
    badge: "badge-orange",
    description: "Check content before it is published.",
    fns: [
      ["validateMarkdown(md)", "{ isValid, errors, warnings, stats }"],
      ["isValidMarkdown(md)", "Quick boolean check"],
      ["validateFrontmatter(md)", "Parsed YAML-style front matter"],
      ["validateMarkdownLinks(md)", "Per-link results"],
      ["validateMarkdownImages(md)", "Per-image results"],
      ["validateMarkdownTables(md)", "Per-table results with line numbers"],
    ],
  },
];

export default function ApiReference() {
  return (
    <section id="api" className="section">
      <div className="container">
        <p className="section-label">API</p>
        <h2 className="section-title">34 typed helpers, four groups</h2>
        <p className="section-subtitle" style={{ marginBottom: 40 }}>
          Every function is a pure, synchronous helper with full TypeScript types. Import them by name or use the grouped default export.
        </p>
        <div className="grid-2">
          {GROUPS.map((g) => (
            <article key={g.name} className="card">
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span className={`badge ${g.badge}`}>{g.name}</span>
                <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>{g.fns.length} functions</span>
              </div>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: 16 }}>{g.description}</p>
              <ul className="api-list">
                {g.fns.map(([sig, desc]) => (
                  <li key={sig}>
                    <code>{sig}</code>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
