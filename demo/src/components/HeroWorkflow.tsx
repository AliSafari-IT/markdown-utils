export default function HeroWorkflow() {
  return (
    <svg
      className="hero-workflow"
      viewBox="0 0 400 344"
      role="img"
      aria-labelledby="hero-workflow-title hero-workflow-description"
    >
      <title id="hero-workflow-title">From a markdown file to publish-ready metadata</title>
      <desc id="hero-workflow-description">
        markdown-utils reads a markdown file and returns its title, headings, reading time,
        slug and date, then validates it so your site can publish it safely.
      </desc>

      <rect x="1" y="1" width="398" height="342" rx="22" className="hero-workflow-panel" />
      <text x="24" y="33" className="hero-workflow-heading">MARKDOWN-UTILS PIPELINE</text>
      <path d="M24 46h352" className="hero-workflow-line" />

      <g transform="translate(24 60)" className="hero-workflow-local">
        <rect width="352" height="64" rx="12" className="hero-workflow-card" />
        <rect x="12" y="12" width="40" height="40" rx="9" className="hero-workflow-icon-bg" />
        <path d="M26 21h9l5 5v17H26z M35 21v6h5 M29 38v-6l3 3 3-3v6" className="hero-workflow-icon" />
        <text x="66" y="27" className="hero-workflow-filename">2024-03-15_hello.md</text>
        <text x="66" y="47" className="hero-workflow-label">Raw markdown with front matter</text>
      </g>

      <path d="M44 124v28m-4-4 4 4 4-4 M44 220v28m-4-4 4 4 4-4" className="hero-workflow-line" />
      <text x="60" y="144" className="hero-workflow-action">PARSE &amp; ANALYZE</text>
      <text x="60" y="240" className="hero-workflow-action">VALIDATE &amp; PUBLISH</text>

      <g transform="translate(24 156)" className="hero-workflow-encrypted">
        <rect width="352" height="64" rx="12" className="hero-workflow-card" />
        <rect x="12" y="12" width="40" height="40" rx="9" className="hero-workflow-icon-bg" />
        <path d="M24 24h16 M24 30h12 M24 36h16 M24 42h8" className="hero-workflow-icon" />
        <text x="66" y="27" className="hero-workflow-filename">{"{ title, slug, 2 min }"}</text>
        <text x="66" y="47" className="hero-workflow-label">Headings, links, dates, word count</text>
      </g>

      <g transform="translate(24 252)" className="hero-workflow-git">
        <rect width="352" height="64" rx="12" className="hero-workflow-card" />
        <rect x="12" y="12" width="40" height="40" rx="9" className="hero-workflow-icon-bg" />
        <path d="M24 33l5 5 11-12" className="hero-workflow-icon" />
        <text x="66" y="27" className="hero-workflow-filename">/blog/hello</text>
        <text x="66" y="47" className="hero-workflow-label">Clean, checked page on your site</text>
      </g>

      <circle cx="44" cy="127" r="3" className="hero-workflow-pulse" />
      <circle cx="44" cy="223" r="3" className="hero-workflow-pulse hero-workflow-pulse-second" />
    </svg>
  );
}
